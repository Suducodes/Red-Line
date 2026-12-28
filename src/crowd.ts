import * as THREE from 'three';
import { AIR, AIRS, FAST, ROLL, air, rolled } from './air.ts';
import { type Build, COURIER, GUARDIAN, Person } from './people.ts';

// People by the dozen. One body is walked through a stride once, every corner's place is written into a picture, and the graphics chip reads it back for everybody.
export const FRAMES = 16;
export interface Body { n: number; W: number; size: number; index: number[]; at: Float32Array; col: Uint8Array; pos: THREE.DataTexture; nor: THREE.DataTexture }
let nap = performance.now();
/** Lets the page draw a frame between two pieces of work. */
const rest = async () => { if (performance.now() - nap > 7) { await new Promise((r) => setTimeout(r)); nap = performance.now(); } };
const FINE = FAST ? [0.026, 0.038, 0.075, 0.15] : [0.009, 0.012, 0.042, 0.085], made = new Map<Build, Promise<Body[]>>();
/** The same walking body at four levels of detail; the first is for people right beside you. */
export function bodies(build: Build) { let m = made.get(build); if (!m) made.set(build, (m = bake(build, build === COURIER ? FINE : FINE.map((s) => s * (FAST ? 0.95 : 1.4))))); return m; }
/** The rope team: one heave on the rope instead of a stride, and worn out instead of standing. */
let team: Promise<Body[]> | undefined; const haulers = () => (team ??= bake(GUARDIAN, FINE.slice(0, 3).map((s) => s * (FAST ? 0.95 : 1.4)), true));

async function bake(build: Build, sizes: number[], haul = false): Promise<Body[]> {
  const who = new Person(build); await who.load(); who.settle(); await rest();
  const skins: THREE.SkinnedMesh[] = []; who.root.traverse((o) => { if (o instanceof THREE.SkinnedMesh && !/jar/.test(o.userData.stuff as string)) skins.push(o); });
  // which corners each version keeps
  // the shades and the beard are his alone; what a shirt hides would only poke through it, and so would the back of a head through thinner hair
  const man = build === GUARDIAN, gone = (n: string, x: number, y: number, z: number) => (!man && /skin/.test(n) && y > 0.76 && z < 0.0) || man && (/lens/.test(n) || (/brass/.test(n) && y > 1.72) || (/knit/.test(n) && y > 0.5) || (/skin/.test(n) && Math.abs(x) < 0.19 && y > 0.85 && y < 1.5));
  // shirts have an inside and an outside: keep them apart, or they crumple into each other
  const layer = (m: THREE.SkinnedMesh, v: number) => { const N = m.geometry.attributes.normal; return N ? (N.getX(v) > 0 ? 'a' : 'b') + (N.getZ(v) > 0 ? 'c' : 'd') : ''; };
  who.root.updateMatrixWorld(true); const at0 = new THREE.Vector3();
  const rest0 = skins.map((m) => { const n = m.geometry.attributes.position.count, o = new Float32Array(n * 3); for (let i = 0; i < n; i++) m.getVertexPosition(i, at0).applyMatrix4(m.matrixWorld).toArray(o, i * 3); return o; });
  let tall = 0; for (const o of rest0) for (let i = 1; i < o.length; i += 3) tall = Math.max(tall, o[i]);
  const cuts = sizes.map((size) => { const use: { mesh: THREE.SkinnedMesh; v: number }[] = [], index: number[] = [], seen = new Map<string, number>();
    skins.forEach((mesh, s) => { const name = (mesh.userData.stuff as string); if (size > (/eye/.test(name) ? 0.1 : 0.04) && /eye|lens|brass|trim|rubber/.test(name)) return;
      const whole = size < 0.1 && size > 0.04 && /hair/.test(name) ? 0.036 : size < 0.1 && /eye|skin/.test(name) ? size * (size > 0.04 ? 0.4 : FAST ? 0.55 : 0.8) : size, P = rest0[s], I = mesh.geometry.index!, to = new Int32Array(P.length / 3).fill(-1), corner = (v: number) => { if (to[v] >= 0) return to[v]; const face = !man && size < 0.1 && P[v * 3 + 1] > 0.8 && P[v * 3 + 1] < 1.08 && P[v * 3 + 2] > 0.03 && size < 0.05, cell = face ? Math.min(whole, 0.026) : whole; // or the hat band and the fringe slide over the eyes
        const key = name + (man && /cotton|denim/.test(name) ? layer(mesh, v) : '') + (P[v * 3 + 1] < 0.45 * tall ? (P[v * 3] > 0 ? 'r' : 'l') : '') + Math.round(P[v * 3] / cell) + '/' + Math.round(P[v * 3 + 1] / cell) + '/' + Math.round(P[v * 3 + 2] / cell); let k = seen.get(key); if (k === undefined) { k = use.length; seen.set(key, k); use.push({ mesh, v }); } return (to[v] = k); };
      for (let i = 0; i < I.count; i += 3) { const v0 = I.getX(i); if (gone(name, P[v0 * 3], P[v0 * 3 + 1], P[v0 * 3 + 2])) continue;  const x = corner(I.getX(i)), y = corner(I.getX(i + 1)), z = corner(I.getX(i + 2)); if (x !== y && y !== z && x !== z) index.push(x, y, z); } });
    { const once = new Set<string>(), kept: number[] = []; for (let i = 0; i < index.length; i += 3) { const k = [index[i], index[i + 1], index[i + 2]].sort((q, w) => q - w).join(); if (!once.has(k)) { once.add(k); kept.push(index[i], index[i + 1], index[i + 2]); } } index.length = 0; for (const k of kept) index.push(k); }
    const n = use.length, W = 1024, rows = Math.ceil((n * (FRAMES + 1)) / W); return { use, index, n, W, rows, pos: new Float32Array(W * rows * 4), nor: new Float32Array(W * rows * 4) }; });
  const p = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  who.speed = 1.25; for (let i = 0; i < 40; i++) who.update(1 / 30, i / 30, () => 0);
  const heave = (f: number) => { const u = f / FRAMES, k = THREE.MathUtils.smoothstep(u, 0.02, 0.5) * (1 - THREE.MathUtils.smoothstep(u, 0.58, 0.98)); who.speed = 0; who.root.rotation.x = -0.06 - 0.32 * k; who.look.set(0, 1.2, 6);
    for (let i = 0; i < (f ? 6 : 30); i++) { who.crouch = 0.22 * k; who.hold('L', p.set(-0.16, 1.02, 0.62 - 0.30 * k), a.set(-0.5, 0, 0.8)); who.hold('R', p.set(-0.16, 1.02, 0.34 - 0.30 * k), a.set(-0.8, 0, 0.5)); who.update(1 / 20, 1, () => 0); } };
  for (let f = 0; f <= FRAMES; f++) {
    if (haul && f < FRAMES) heave(f); else if (haul) { who.root.rotation.x = 0; who.look.set(0, 0.2, 1.2); for (let i = 0; i < 40; i++) { who.crouch = 0.35; who.update(1 / 20, 1, () => 0); } }
    else if (f === FRAMES) { who.speed = 0; for (let i = 0; i < 40; i++) who.update(1 / 30, i / 30, () => 0); } else { (who as unknown as { phase: number }).phase = (f / FRAMES) * Math.PI * 2; who.update(1e-4, 1, () => 0); }
    who.root.updateMatrixWorld(true);
    for (const k of cuts) {
      for (let i = 0; i < k.n; i++) { const { mesh, v } = k.use[i]; mesh.getVertexPosition(v, p).applyMatrix4(mesh.matrixWorld); const o = (f * k.n + i) * 4; k.pos[o] = p.x; k.pos[o + 1] = p.y; k.pos[o + 2] = p.z; }
      const o = f * k.n * 4; for (let i = 0; i < k.index.length; i += 3) { const [x, y, z] = [k.index[i], k.index[i + 1], k.index[i + 2]].map((q) => o + q * 4); a.fromArray(k.pos, x); b.fromArray(k.pos, y).sub(a); c.fromArray(k.pos, z).sub(a); b.cross(c); for (const q of [x, y, z]) { k.nor[q] += b.x; k.nor[q + 1] += b.y; k.nor[q + 2] += b.z; } }
      for (let i = 0; i < k.n; i++) { const q = o + i * 4, l = Math.hypot(k.nor[q], k.nor[q + 1], k.nor[q + 2]) || 1; k.nor[q] /= l; k.nor[q + 1] /= l; k.nor[q + 2] /= l; }
      await rest();
    }
  }
  return cuts.map((k, L) => {
    const tex = (d: Float32Array) => { const h = new Uint16Array(d.length); for (let i = 0; i < d.length; i++) h[i] = THREE.DataUtils.toHalfFloat(d[i]); const t = new THREE.DataTexture(h, k.W, k.rows, THREE.RGBAFormat, THREE.HalfFloatType); t.needsUpdate = true; return t; };
    const col = new Uint8Array(k.n * 4), white = new THREE.Color(1, 1, 1);
    k.use.forEach(({ mesh, v }, i) => { const name = (mesh.userData.stuff as string), C = mesh.geometry.attributes.color, base = /flame/.test(name) ? white : name.startsWith('oxygen') ? new THREE.Color(0.5, 0.8, 1) : man && /steel/.test(name) ? new THREE.Color(0.42, 0.20, 0.08) : man && /skin/.test(name) && C.getX(v) < 0.27 ? new THREE.Color(0.29, 0.11, 0.05) : new THREE.Color(C.getX(v), C.getY(v), C.getZ(v)); col[i * 4] = Math.sqrt(base.r) * 255; col[i * 4 + 1] = Math.sqrt(base.g) * 255; col[i * 4 + 2] = Math.sqrt(base.b) * 255; col[i * 4 + 3] = /flame/.test(name) ? 255 : name.startsWith('oxygen') ? 200 : man && /hair/.test(name) ? 50 : /coat|cloth|satin|knit|fleece|cotton|denim/.test(name) ? 100 : 0; });
    return { n: k.n, W: k.W, size: sizes[L], index: k.index, at: k.pos.slice(0, k.n * 4), col, pos: tex(k.pos), nor: tex(k.nor) };
  });
}

type Vec = [number, number];
/** What a place tells its crowd: where to walk and how often each way is taken, who has stopped, what stands in the way. */
export interface Plan { height: (x: number, z: number) => number; lightAt: (x: number, z: number) => [number, number]; solid: number[][]; ways: [number, Vec[]][]; still: [number, number, number, number, number][]; wide: number; n: [number, number]; keep?: (p: { x: number; z: number }, gap: number) => void; /** In a big place only the part round this point is peopled. */ round?: () => THREE.Vector3 }
/** Everyone walks the way blood flows here: towards the heart. Out of the lanes behind you and the side street on the left; some turn off to the train. */
const WAYS: Vec[][] = [
  [[-13, 18], [-8, 16.6], [-4, 14.2], [-2, 10.5], [-1.9, 3], [-1.7, -8], [-1.5, -20], [-2.4, -32], [-4.6, -46], [-8.4, -60]],
  [[12, 19], [8, 17.4], [4, 14.4], [2.2, 10.5], [2.0, 3], [1.7, -8], [1.4, -20], [0.2, -32], [-2.6, -46], [-6.6, -60]],
  [[-16, -15.2], [-10, -14.8], [-5.6, -14.6], [-2.6, -16.5], [-1.2, -24], [-2.2, -34], [-4.4, -46], [-8.0, -60]],
  [[12, 19], [8, 17.4], [4, 14.4], [2.4, 10.5], [2.4, 0], [3.0, -9], [4.2, -13.2], [5.1, -14.75]],
  [[-13, 18], [-8, 16.6], [-4, 14.2], [-1.6, 9], [-0.4, 0], [2.2, -9], [4.1, -13.2], [5.1, -14.75]],
];
/** People who have stopped: at the repair shop, in talk, waiting by the station. x, z, which way they face, how tall. */
const STREET_STILL: [number, number, number, number, number][] = [[-3.35, -4.75, -2.15, 0, 1], [-3.55, -7.0, -1.1, 0, 0.94], [4.05, 5.5, 2.2, 0, 1.03], [4.75, 5.0, -0.95, 0, 0.95], [3.35, -15.7, 0.5, 1, 1], [-4.6, -11.2, 1.3, 0, 1.0]];

interface Citizen { x: number; z: number; a: number; way: Vec[]; leg: number; off: number; pace: number; v: number; phase: number; seed: number; tall: number; kind: number; fade: number; still: number; near: number }

/** The people of the street. */
export const streetPlan = (solid: number[][], height: Plan['height'], lightAt: Plan['lightAt']): Plan => ({ solid, height, lightAt, still: STREET_STILL, wide: 2.6, n: [44, 72], ways: WAYS.map((w, i) => [[0.3, 0.3, 0.14, 0.13, 0.13][i], w]) });
export async function loadCrowd({ height, lightAt, solid: SOLID, ways, still: STILL, wide, n, keep, round }: Plan) {
  const group = new THREE.Group(), N = n[FAST ? 0 : 1], room = FAST ? [2, 10, 60] : [10, 50, 90];
  // who stands where goes over as plain numbers: rewriting a dozen little buffers every frame made the graphics chip wait 3 ms
  const material = (k: Body, fine: boolean, max: number) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...AIRS(), uAll: { value: new Float32Array(max * 12) }, uPos: { value: k.pos }, uNor: { value: k.nor }, uGain: air.gain },
    vertexShader: `${ROLL} attribute vec4 tint; uniform vec4 uAll[${max * 3}]; uniform sampler2D uPos, uNor; uniform float uTime; varying vec3 vP, vN, vC; varying float vK, vH; varying vec2 vL; flat varying float vS, vFade;
      vec4 at(sampler2D t, float f) { int i = int(f) * ${k.n} + gl_VertexID; return texelFetch(t, ivec2(i % ${k.W}, i / ${k.W}), 0); }
      void main() { vec4 who = uAll[gl_InstanceID * 3], how = uAll[gl_InstanceID * 3 + 1]; vec2 lit = uAll[gl_InstanceID * 3 + 2].xy; float s = how.x * ${FRAMES}., w = fract(s), a = mod(floor(s), ${FRAMES}.), b = mod(a + 1., ${FRAMES}.); vec3 p = mix(at(uPos, a).xyz, at(uPos, b).xyz, w), n = at(uNor, w < .5 ? a : b).xyz;
        if (how.z > .001) { p = mix(p, at(uPos, ${FRAMES}.).xyz, how.z); n = mix(n, at(uNor, ${FRAMES}.).xyz, how.z); }
        if (tint.a > .3 && tint.a < .5) p += n * .012; // cloth stays outside the skin at every level of detail
        vS = how.y; vFade = how.w; float wide = ${fine ? '1.' : '1.02'} * (.94 + .16 * fract(vS * 7.7)), sway = how.z * .010 * sin(uTime * 1.1 + vS * 40.); vH = p.y;
        p = vec3(p.x * wide + sway * p.y, p.y, p.z * wide); float c = cos(who.w), z = sin(who.w); mat3 M = mat3(c, 0., -z, 0., 1., 0., z, 0., c); float tall = .90 + .2 * fract(vS * 3.3);
        vP = who.xyz + M * p * tall; vN = M * n; vC = tint.rgb * tint.rgb; vK = tint.a; vL = lit; gl_Position = projectionMatrix * viewMatrix * vec4(rolled(vP), 1.); }`,
    fragmentShader: `varying vec3 vP, vN, vC; varying float vK, vH; varying vec2 vL; flat varying float vS, vFade; ${AIR} uniform float uGain;
      void main() { if (vFade < 1. && fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) > vFade) discard;
        vec3 n = normalize(vN), c = vC, V = normalize(cameraPosition - vP); if (dot(n, V) < 0.) n = -n; // thin cloth keeps both its faces
        if (vK > .3 && vK < .5) { float g = max(dot(c, vec3(.4, .4, .2)), c.b * .8), h = fract(vS * 17.3); c = mix(c, g * (h < .25 ? vec3(1.15, .40, .42) : h < .45 ? vec3(1.25, .55, .80) : h < .65 ? vec3(1.75, .85, .42) : h < .85 ? vec3(1.5, 1.05, .85) : vec3(1.0, .74, .62)), .94); } // her red is hers alone
        if (vK > .15 && vK < .25) { float h = fract(vS * 5.9); c = c * .5 + (h < .4 ? vec3(.035, .014, .006) : h < .7 ? vec3(.10, .032, .012) : vec3(.16, .13, .11)); }
        float k = dot(n, uToHeart), beat_ = heartGlow(vP, uTime, uHeartAt), rim = pow(1. - max(dot(V, n), 0.), 3.), low = smoothstep(-.1, .7, vH);
        vec3 o = c * (vec3(1., .55, .32) * 1.75 * clamp(vL.y / .35, .18, 1.15) * beat_ * smoothstep(-.25, 1., k) + vec3(1., .62, .45) * (.22 + 1.15 * vL.x) * uGain * uGain * (.62 + .38 * n.y) * mix(.55, 1., low) + vec3(.16, .07, .10));
        o += rim * vec3(.42, .17, .08) * clamp(vL.y / .35, .1, 1.) * smoothstep(-.5, .5, k) * beat_;
        if (vK > .9) o = vec3(5., 2.4, .8); else if (vK > .7) o = vec3(.30, .11, .20) + .25 * pow(max(dot(reflect(-V, n), uToHeart), 0.), 12.);
        gl_FragColor = vec4(haze(o, cameraPosition, vP), 0.); }` }); // alpha 0 tells the lens: this moves by itself
  const kinds = (await Promise.all([bodies(COURIER), bodies(GUARDIAN), ...(STILL.some((s) => s[3] === 2) ? [haulers()] : [])])).map((all) => all.slice(0, 3).map((k, L) => {
    const g = new THREE.InstancedBufferGeometry(), max = room[L], m = material(k, !L, max);
    g.setAttribute('position', new THREE.BufferAttribute(k.at, 4)); g.setAttribute('tint', new THREE.BufferAttribute(k.col, 4, true)); g.setIndex(k.index);
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; group.add(mesh); return { g, mesh, all: m.uniforms.uAll.value as Float32Array, max };
  }));
  // each stands on a shadow, drawn out away from the light
  const spots = new Float32Array((N + STILL.length) * 4), disc = new THREE.InstancedBufferGeometry(), flat = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2); disc.setIndex(flat.index); disc.setAttribute('position', flat.attributes.position); disc.setAttribute('uv', flat.attributes.uv);
  const plate = new THREE.Mesh(disc, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uAll: { value: spots }, uRoll: air.roll, uHead: { value: 0 } }, transparent: true, depthWrite: false, premultipliedAlpha: true, blending: THREE.MultiplyBlending, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    // x, y, z and how far it is drawn out, 0 to 1
    vertexShader: `${ROLL} uniform vec4 uAll[${N + STILL.length}]; uniform float uHead; varying vec2 vU; varying float vD; void main() { vU = uv * 2. - 1.; vec4 s = uAll[gl_InstanceID]; float w = .58, l = w * (1.5 + 1.3 * s.w), c = cos(uHead), k = sin(uHead); vec2 q = vec2(position.x * w, position.z * l + l * .225); vec4 v = viewMatrix * vec4(rolled(vec3(s.x + c * q.x + k * q.y, s.y + .012, s.z - k * q.x + c * q.y)), 1.); vD = -v.z; gl_Position = projectionMatrix * v; }`,
    fragmentShader: 'varying vec2 vU; varying float vD; void main() { vec2 a = vU - vec2(0., -.45), b = vU; float s = .62 * exp(-dot(a * vec2(1.6, 3.2), a * vec2(1.6, 3.2)) * 2.2) + .34 * exp(-dot(b, b) * 4.) * smoothstep(1., .5, length(b)); gl_FragColor = vec4(vec3(1. - s * smoothstep(1., .75, length(vU)) * exp(-vD * .02)), 1.); }' }));
  plate.frustumCulled = false; plate.renderOrder = 1; group.add(plate);

  const rnd = Math.random, all: Citizen[] = [];
  const start = (c: Citizen) => { let w = rnd(), i = 0; while (i < ways.length - 1 && (w -= ways[i][0]) > 0) i++; c.way = ways[i][1]; c.leg = 1; c.off = (rnd() - 0.5) * wide; [c.x, c.z] = c.way[0]; c.x += rnd() * 2 - 1; c.z += rnd() * 2 - 1; c.pace = (c.kind ? 1.15 : 0.95) + rnd() * 0.5; c.fade = 0; c.a = Math.atan2(c.way[1][0] - c.x, c.way[1][1] - c.z); c.seed = rnd(); };
  const legs = ways.flatMap(([, w]) => w.slice(1).map((b, i) => ({ w, leg: i + 1, a: w[i], b, l: Math.hypot(b[0] - w[i][0], b[1] - w[i][1]) })));
  /** Somewhere along the ways, between `lo` and `hi` metres from here. */
  const settle = (c: Citizen, at: THREE.Vector3, lo: number, hi: number) => { for (let t = 0; t < 40; t++) { const q = legs[Math.floor(rnd() * legs.length)], k = rnd(), x = q.a[0] + (q.b[0] - q.a[0]) * k, z = q.a[1] + (q.b[1] - q.a[1]) * k, d = Math.hypot(x - at.x, z - at.z); if (d < lo || d > hi) continue; start(c); c.way = q.w; c.leg = q.leg; const nx = (q.b[1] - q.a[1]) / q.l, nz = -(q.b[0] - q.a[0]) / q.l; c.x = x + nx * c.off; c.z = z + nz * c.off; c.a = Math.atan2(q.b[0] - q.a[0], q.b[1] - q.a[1]); return; } };
  for (let i = 0; i < N; i++) { const c = { v: 1, phase: rnd(), kind: i % 15 === 7 ? 1 : 0, still: 0, near: 0, tall: 1 } as Citizen; start(c);
    let far = rnd() * (keep ? 62 : 74); while (c.leg < c.way.length - 1) { const [ax, az] = c.way[c.leg - 1], [bx, bz] = c.way[c.leg], d = Math.hypot(bx - ax, bz - az); if (far < d) { c.x = ax + ((bx - ax) * far) / d + c.off * 0.7; c.z = az + ((bz - az) * far) / d; break; } far -= d; c.leg++; } c.fade = 1; all.push(c); }
  for (const [x, z, a, kind, tall] of STILL) { all.push({ x, z, a, way: [], leg: 0, off: 0, pace: 0, v: 0, phase: 0, seed: rnd(), tall, kind, fade: 1, still: 1, near: 0 }); if (kind < 2) SOLID.push([x, z, 0.2]); }

  const was = new THREE.Vector3(1e6, 0, 0);
  const M = new THREE.Matrix4(), P = new THREE.Vector3(), seen = new THREE.Frustum(), ball = new THREE.Sphere();
  /** `mind`: the two you play, whom everybody steps round. */
  const update = (dt: number, mind: THREE.Vector3[]) => {
    if (dt > 0.1) dt = 0.1;
    const here = round?.(); if (here && !here.equals(was)) { const far = here.distanceTo(was) > 30; was.copy(here); for (const c of all) if (c.way.length && Math.hypot(c.x - here.x, c.z - here.z) > 46) { settle(c, here, far ? 3 : 30, 44); if (far) c.fade = 1; } }
    for (const c of all) {
      if (c.kind === 2) continue;
      if (!c.way.length) { // now and then they shift their weight and look about
        c.a += Math.sin(air.time.value * 0.4 + c.seed * 50) * 0.0012; continue; }
      let [tx, tz] = c.way[c.leg]; const [px, pz] = c.way[c.leg - 1], l = Math.hypot(tx - px, tz - pz), nx = (tz - pz) / l, nz = -(tx - px) / l, last = c.leg === c.way.length - 1, k = last && c.way.length === 8 && tz > -20 ? 0 : c.leg < 2 ? 0.3 : 1; tx += nx * c.off * k; tz += nz * c.off * k;
      let dx = tx - c.x, dz = tz - c.z; const d = Math.hypot(dx, dz) || 1; dx /= d; dz /= d;
      if (d < (last ? 0.35 : 1.1) || (dx * (tx - px) + dz * (tz - pz) < 0 && d < 3)) { if (last) { c.fade -= dt * 4; if (c.fade <= 0) { if (round) settle(c, round(), 28, 44); else start(c); } } else c.leg++; } else c.fade = Math.min(c.fade + dt * 1.5, 1);
      let slow = 1;
      const shy = (ox: number, oz: number, r: number, force: number) => { const ex = c.x - ox, ez = c.z - oz, e = Math.hypot(ex, ez) || 1e-3; if (e > r) return; const f = (1 - e / r) * force, ahead = -(ex * dx + ez * dz) / e, side = ex * dz - ez * dx >= 0 ? 1 : -1; dx += (ex / e) * f + dz * side * f * Math.max(ahead, 0) * 0.9; dz += (ez / e) * f - dx * side * f * Math.max(ahead, 0) * 0.9; if (ahead > 0.5) slow = Math.min(slow, 0.45 + 0.55 * (e / r)); };
      for (const m of mind) shy(m.x, m.z, 1.9, 1.7);
      for (const o of all) if (o !== c && Math.abs(o.z - c.z) < 1 && Math.abs(o.x - c.x) < 1) shy(o.x, o.z, 0.95, 0.9);
      for (const [sx, sz, r] of SOLID) if (Math.abs(sz - c.z) < r + 1.2 && Math.abs(sx - c.x) < r + 1.2 && !(last && sz === -16.9)) shy(sx, sz, r + 0.7, r > 1 ? 1.6 : 1.1);
      const to = Math.atan2(dx, dz), turn = Math.atan2(Math.sin(to - c.a), Math.cos(to - c.a)); c.a += turn * (1 - Math.exp(-4.5 * dt)); c.v += (c.pace * slow - c.v) * (1 - Math.exp(-4 * dt));
      const go = c.v * dt * Math.max(Math.cos(turn), 0.25); c.x += Math.sin(c.a) * go; c.z += Math.cos(c.a) * go; c.phase += go / ((c.kind ? GUARDIAN : COURIER).walk * 0.9 * (0.9 + 0.2 * ((c.seed * 3.3) % 1)));
      for (const m of mind) { const ex = c.x - m.x, ez = c.z - m.z, e = Math.hypot(ex, ez) || 1e-3; if (e < 0.55) { c.x = m.x + (ex / e) * 0.55; c.z = m.z + (ez / e) * 0.55; } }
      for (const [sx, sz, r] of SOLID) { if (last && sz === -16.9) continue; const ex = c.x - sx, ez = c.z - sz, e = Math.hypot(ex, ez) || 1e-3; if (e < r + 0.2) { c.x = sx + (ex / e) * (r + 0.2); c.z = sz + (ez / e) * (r + 0.2); } }
      if (keep && !last && c.leg > 1) keep(c, 0.3);
    }
  };
  /** Chooses how finely each is drawn. Everyone within reach of the camera, and nobody behind it. */
  const show = (cam: THREE.Camera, him?: THREE.Vector3) => {
    seen.setFromProjectionMatrix(M.multiplyMatrices((cam as THREE.PerspectiveCamera).projectionMatrix, cam.matrixWorldInverse));
    const eye = cam.position, count = kinds.map((k) => k.map(() => 0)); let n = 0;
    for (const c of all) c.near = Math.hypot(c.x - eye.x, c.z - eye.z); all.sort((a, b) => a.near - b.near);
    // whoever would stand between you and him turns to gauze
    const lx = him ? him.x - eye.x : 0, lz = him ? him.z - eye.z : 0, ll = Math.hypot(lx, lz) || 1;
    const open = (c: Citizen) => { if (!him) return 1; const f = ((c.x - eye.x) * lx + (c.z - eye.z) * lz) / ll; if (f < 0 || f > ll - 0.3) return 1; return Math.min(Math.max((Math.abs((c.x - eye.x) * lz - (c.z - eye.z) * lx) / ll - 0.3) / 0.45, 0), 1); };
    for (const c of all) {
      if (c.fade <= 0 || !seen.intersectsSphere(ball.set(rolled(P.set(c.x, height(c.x, c.z) + 0.8, c.z)), 1.1))) continue;
      const y = height(c.x, c.z), k = kinds[c.kind]; let L = c.near < (FAST ? 3.4 : 7) ? 0 : c.near < (FAST ? 7.5 : 26) ? 1 : 2; while (L < 2 && count[c.kind][L] >= k[L].max) L++; const i = count[c.kind][L]; if (i >= k[L].max) continue; count[c.kind][L]++;
      const [town, heart] = lightAt(c.x, c.z), q = k[L]; q.all.set([c.x, y, c.z, c.a, c.phase - Math.floor(c.phase), c.seed, c.still, Math.min(c.fade, 1, Math.max((c.near - 0.7) * 1.6, 0), open(c)), town, heart], i * 12);
spots.set([c.x, y, c.z, Math.min(heart / 0.35, 1)], n++ * 4);
    }
    kinds.forEach((k, t) => k.forEach((q, L) => { q.g.instanceCount = count[t][L]; q.mesh.visible = count[t][L] > 0; })); disc.instanceCount = n; plate.material.uniforms.uHead.value = Math.atan2(air.toHeart.value.x, air.toHeart.value.z) + Math.PI;
  };
  return { group, /** How many people are within earshot. */ close: (p: THREE.Vector3) => all.reduce((n, c) => n + (Math.hypot(c.x - p.x, c.z - p.z) < 11 ? 1 : 0), 0), update, show, all };
}
export type Crowd = Awaited<ReturnType<typeof loadCrowd>>;
