import * as THREE from 'three';
import { cutPlace, ember, fetchPlace, slack } from './street.ts';
import { loadCrowd } from './crowd.ts';
import type { Ground } from './map.ts';

type Vec = [number, number];
/** The market lanes inside the diaphragm. The walkable shape comes with the model as a grid of distances to its edge. */
export async function loadLanes(here: () => THREE.Vector3) {
  const [data, raw] = await fetchPlace('lanes'), stage = cutPlace(data, raw), group = stage.group;
  const E = data.edge as { x0: number; y0: number; step: number; w: number; h: number; d: number[]; z: number[] }, solid = data.solid as [number, number, number][], spots = data.spots as Record<string, number[]>, ways = data.ways as Record<string, Vec[]>;
  const WELL = data.well as number[]; // where, and how wide
  const read = (a: number[], x: number, z: number, k: number) => { const u = THREE.MathUtils.clamp((x - E.x0) / E.step, 0, E.w - 1.001), v = THREE.MathUtils.clamp((-z - E.y0) / E.step, 0, E.h - 1.001), i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, o = j * E.w + i; return ((a[o] * (1 - f) + a[o + 1] * f) * (1 - g) + (a[o + E.w] * (1 - f) + a[o + E.w + 1] * f) * g) / k; };
  /** Metres to the nearest wall: below zero inside the lanes. */
  const edge = (x: number, z: number) => read(E.d, x, z, 20), height = (x: number, z: number) => read(E.z, x, z, 200);
  const push = (p: { x: number; z: number }, gap: number) => { for (let i = 0; i < 2; i++) { const d = edge(p.x, p.z) + gap; if (d <= 0) return; const e = 0.25, gx = edge(p.x + e, p.z) - edge(p.x - e, p.z), gz = edge(p.x, p.z + e) - edge(p.x, p.z - e), l = Math.hypot(gx, gz) || 1; p.x -= (gx / l) * d; p.z -= (gz / l) * d; } };
  const keep = (p: THREE.Vector3) => { for (const [x, z, r] of solid) { const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz) || 1, R = r + 0.26; if (d < R) { p.x = x + (dx / d) * R; p.z = z + (dz / d) * R; } } push(p, 0.32); };
  const stalls = solid.filter((s) => s[2] === 0.62);
  /** How far the camera may back away before it would stand in a wall or in the well. */
  const clear = (a: THREE.Vector3, e: THREE.Vector3) => { const d = Math.hypot(e.x - a.x, e.z - a.z), n = Math.ceil(d / 0.2); for (let i = 1; i <= n; i++) { const k = i / n, x = a.x + (e.x - a.x) * k, z = a.z + (e.z - a.z) * k; if (edge(x, z) > -0.22 || Math.hypot(x - WELL[0], z - WELL[1]) < WELL[2] - 0.1 || stalls.some(([sx, sz]) => Math.hypot(x - sx, z - sz) < 0.72)) return Math.max((i - 1) / n, 0.14); } return 1; };
  // how light it is where somebody stands, gathered from the paving they stand on
  const lit = new Float32Array(E.w * E.h * 3), floor = group.children.find((m) => m.name === 'flag') as THREE.Mesh, P = floor.geometry.attributes.position, T = floor.geometry.attributes.town, H = floor.geometry.attributes.heart;
  for (let i = 0; i < P.count; i++) { const u = Math.round((P.getX(i) - E.x0) / E.step), v = Math.round((-P.getZ(i) - E.y0) / E.step); if (u < 0 || v < 0 || u >= E.w || v >= E.h) continue; const o = (v * E.w + u) * 3; lit[o] += (T.getX(i) + T.getY(i) + T.getZ(i)) / 3; lit[o + 1] += (H.getX(i) + H.getY(i) + H.getZ(i)) / 3; lit[o + 2]++; }
  const lightAt = (x: number, z: number): Vec => { const u = Math.round((x - E.x0) / E.step), v = Math.round((-z - E.y0) / E.step); let a = 0, b = 0, n = 0; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const o = ((v + j) * E.w + u + i) * 3; if (lit[o + 2] > 0) { a += lit[o]; b += lit[o + 1]; n += lit[o + 2]; } } return n ? [a / n, b / n] : [0.4, 0.1]; };

  // the haulers stand along their rope, facing the drum
  const D = spots.drum, at = (d: number): Vec => [D[0] + D[3] * d, D[2] + D[5] * d], face = Math.atan2(-D[3], -D[5]), rx = Math.cos(face), rz = -Math.sin(face), team = [2.5, 3.5, 4.5, 5.5].map((d): [number, number, number, number, number] => { const [x, z] = at(d); return [x + rx * 0.2, z + rz * 0.2, face, 2, 1]; });
  { const g0 = height(D[0] + D[3], D[2] + D[5]), end = at(6.4), pts = [new THREE.Vector3(D[0], D[1], D[2]), ...[1.6, 2.5, 3.5, 4.5, 5.5].map((d) => { const [x, z] = at(d); return new THREE.Vector3(x, g0 + 1.0, z); }), new THREE.Vector3(end[0], g0 + 0.05, end[1])], tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.04, 7), n = tube.attributes.position.count, tint = new Uint8Array(n * 4), town = new Float32Array(n * 3).fill(0.45), heart = new Float32Array(n * 3).fill(0.12);
    for (let i = 0; i < n; i++) tint.set(Math.floor(i / 8 / 2) % 2 ? [215, 90, 84, 0] : [236, 190, 160, 0], i * 4); tube.setAttribute('tint', new THREE.BufferAttribute(tint, 4, true)); tube.setAttribute('town', new THREE.BufferAttribute(town, 3)); tube.setAttribute('heart', new THREE.BufferAttribute(heart, 3));
    const m = new THREE.Mesh(tube, (group.children.find((q) => q.name === 'rope') as THREE.Mesh).material); group.add(m); for (const [x, z] of team) solid.push([x, z, 0.26]); }

  const { south, east, west, north, back, hill, end } = ways, turn = (w: Vec[]) => [...w].reverse(), way = (k: string): Vec => [spots[k][0], spots[k][2]], gate: Vec = way('gate');
  const round = (from: number, to: number): Vec[] => Array.from({ length: 5 }, (_, i) => { const a = from + ((to - from) * i) / 4; return [WELL[0] + Math.sin(a) * 9.6, WELL[1] + Math.cos(a) * 9.6]; }), Q = Math.PI / 2, S = 0, N = Math.PI; // round the well: S towards the hill, N towards the gate
  const by = (k: string, n: number, r: number, face: number, kind = 0, tall = 1): [number, number, number, number, number] => { const s = spots[k], a = Math.atan2(s[3], s[5]); return [s[0] + s[3] * n + s[5] * r, s[2] + s[5] * n - s[3] * r, a + face, kind, tall]; };
  const crowd = await loadCrowd({ height, lightAt, solid, wide: 5.4, keep: push, round: here, n: [46, 84], still: [...team, by('bakery', 3.4, 3.2, 2.6), by('bakery', 4.3, 3.5, -0.7, 1), by('weaver', 3.2, -3.4, 2.2), by('sorting', 3.6, 3.0, 2.9), by('sorting', 4.4, 2.4, 0.2, 0, 0.95), by('ropes', 4.6, 5.0, -2.2, 1), [3.6, -72.6, 2.4, 0, 1], [4.6, -73.4, -0.8, 0, 0.95], [-5.2, -82.6, 1.2, 1, 1]],
    ways: [[0.24, [...south, ...round(S, S + Q * 2), ...north, gate]], [0.20, [gate, ...turn(north), ...round(N, N + Q * 2), ...turn(south)]], [0.20, [...south, ...round(S, Q), ...east, ...back, ...turn(north), ...round(N, N + Q * 2), ...turn(south)]], [0.20, [gate, ...turn(north), ...round(-N, -Q), ...west, ...hill, ...north.slice(-3), gate]], [0.08, [gate, ...turn(back), ...turn(east), ...round(Q, 0), ...turn(south)]], [0.08, [...south, ...round(0, -Q), ...west, ...end, ...turn(end).slice(1), ...turn(west), ...round(-Q, 0), ...turn(south)]]] });
  group.add(crowd.group); const haulers = crowd.all.filter((c) => c.kind === 2);
  let work = 0, heave = 0;
  const ends = { south: spots.doorAt[2] - 2.0, gate: spots.gateAt[2] + 1.7 };
  const ground: Ground = { x0: E.x0, x1: E.x0 + E.w * E.step, z1: -E.y0, z0: -E.y0 - E.h * E.step, edge, signs: [['door', 'Head office'], ['bakery', 'Bakery'], ['weaver', 'Bead maker'], ['ropes', 'Rope yard'], ['sorting', 'Post office'], ['quiet', 'Last house'], ['gate', 'Gate to the train']].map(([k, name]) => ({ x: spots[k === 'door' ? 'doorAt' : k][0], z: spots[k === 'door' ? 'doorAt' : k][2], name })) };
  return { group, solid, ends, ground, detail: stage.detail, height, lightAt, keep, clear, edge, spots, lamps: data.lamps, crowd,
    /** 0 = hungry and slack, 1 = pulling. */
    pulling: 0, get heave() { return heave; },
    update(dt: number, fire: number) {
      const before = heave; work += (this.pulling - work) * (1 - Math.exp(-1.2 * dt)); heave = (heave + dt / 2.6) % 1; const pull = THREE.MathUtils.smoothstep(heave, 0.02, 0.5) * (1 - THREE.MathUtils.smoothstep(heave, 0.58, 0.98));
      slack.value = 1 - work * (0.45 + 0.55 * pull); ember.value += (fire - ember.value) * (1 - Math.exp(-2.5 * dt)); haulers.forEach((c, i) => { c.phase = heave + i * 0.015; c.still = 1 - work; }); return before < 0.12 && heave >= 0.12 && work > 0.5; } };
}
export type Lanes = Awaited<ReturnType<typeof loadLanes>>;
