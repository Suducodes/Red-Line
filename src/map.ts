import * as THREE from 'three';
import { AIR, AIRS, ROLL } from './air.ts';
import { GOLD, INK, PAPER, RED, chance, paper, wide, write } from './ink.ts';

// The map in the corner, and the way it knows. One flood of numbers from the goal outwards says for every square metre how far it still is; the way is simply downhill from wherever you stand.
type Flat = { x: number; z: number };
export interface Sign { x: number; z: number; name: string }
export interface Ground { x0: number; z0: number; x1: number; z1: number; /** Metres to the nearest wall: below zero where you can walk. */ edge: (x: number, z: number) => number; signs: Sign[] }
const STEP = 1.25, PX = 3.2;

/** One place, drawn once: the streets as they really run. */
class Sheet {
  readonly w: number; readonly h: number; readonly c: HTMLCanvasElement; private deep: Float32Array; private far: Float64Array; private goal = { x: 1e9, z: 0 };
  constructor(readonly g: Ground) {
    const w = (this.w = Math.ceil((g.x1 - g.x0) / STEP)), h = (this.h = Math.ceil((g.z1 - g.z0) / STEP)); this.deep = new Float32Array(w * h); this.far = new Float64Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.deep[j * w + i] = g.edge(g.x0 + (i + 0.5) * STEP, g.z0 + (j + 0.5) * STEP);
    const W = Math.ceil((g.x1 - g.x0) * PX), H = Math.ceil((g.z1 - g.z0) * PX), c = (this.c = document.createElement('canvas')), x = c.getContext('2d')!, r = chance(5); c.width = W; c.height = H; x.fillStyle = '#7d2b2c'; x.fillRect(0, 0, W, H);
    for (let j = 0; j < H; j += 25) for (let i = 0; i < W; i += 25) { x.fillStyle = `rgba(${r() < 0.5 ? '255,190,140' : '60,8,16'},${0.05 + 0.13 * r()})`; x.save(); x.translate(i + 6 * r(), j + 6 * r()); x.rotate(r() * 0.3 - 0.15); x.fillRect(0, 0, 17 + 6 * r(), 17 + 6 * r()); x.restore(); } // the roofs
    const img = x.getImageData(0, 0, W, H), D = img.data; // ink along the walls, paper between them
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const d = g.edge(g.x0 + i / PX, g.z0 + j / PX); if (d > 1.1) continue; const k = Math.min(Math.max((1.1 - d) * 2, 0), 1), p = Math.min(Math.max(-d * 2.4, 0), 1), o = (j * W + i) * 4, col = [43 + (255 - 43) * p, 13 + (232 - 13) * p, 19 + (200 - 19) * p]; for (let q = 0; q < 3; q++) D[o + q] += (col[q] - D[o + q]) * k; }
    x.putImageData(img, 0, 0);
  }
  /** Floods the streets from the goal. Walls cost extra, so the way keeps to the middle of the road. */
  aim(to: Flat) {
    if (Math.hypot(to.x - this.goal.x, to.z - this.goal.z) < 0.5) return; this.goal = { x: to.x, z: to.z }; const { w, h, far, deep, g } = this; far.fill(1e9); const heap: [number, number][] = [];
    const push = (d: number, o: number) => { let i = heap.push([d, o]) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } }, pop = () => { const top = heap[0], last = heap.pop()!; if (heap.length) { heap[0] = last; let i = 0; for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < heap.length && heap[c][0] < heap[m][0]) m = c; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
    let best = 0, near = 1e9; for (let o = 0; o < w * h; o++) if (deep[o] < -1.2) { const d = Math.hypot(g.x0 + ((o % w) + 0.5) * STEP - to.x, g.z0 + (Math.floor(o / w) + 0.5) * STEP - to.z); if (d < near) { near = d; best = o; } } far[best] = 0; push(0, best);
    while (heap.length) { const [d, o] = pop(); if (d > far[o]) continue; const i = o % w, j = (o - i) / w; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { if (!a && !b) continue; const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= w || y >= h) continue; const q = y * w + x; if (deep[q] > -0.4) continue; const n = d + Math.hypot(a, b) * STEP * (1 + 1.6 * Math.max(0, 1 + deep[q] / 3.2)); if (n < far[q]) { far[q] = n; push(n, q); } } }
  }
  /** From here to the goal. */
  way(p: Flat): { pts: Flat[]; m: number } {
    const { w, h, far, g } = this; let i = Math.floor((p.x - g.x0) / STEP), j = Math.floor((p.z - g.z0) / STEP), best = -1, low = 1e8; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= w || y >= h) continue; const d = far[y * w + x] + Math.hypot(a, b) * STEP; if (d < low) { low = d; best = y * w + x; } } if (best < 0) return { pts: [], m: 0 };
    const raw: Flat[] = [{ x: p.x, z: p.z }]; for (let n = 0; n < 900 && far[best] > 0; n++) { i = best % w; j = (best - i) / w; let to = best; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const q = (j + b) * w + i + a; if (i + a >= 0 && i + a < w && j + b >= 0 && j + b < h && far[q] < far[to]) to = q; } if (to === best) break; best = to; raw.push({ x: g.x0 + ((best % w) + 0.5) * STEP, z: g.z0 + (Math.floor(best / w) + 0.5) * STEP }); }
    raw.push({ x: this.goal.x, z: this.goal.z }); let m = 0; const pts = raw.map((_, k) => { let x = 0, z = 0, n = 0; for (let q = Math.max(k - 3, 0); q <= Math.min(k + 3, raw.length - 1); q++) { x += raw[q].x; z += raw[q].z; n++; } return k && k < raw.length - 1 ? { x: x / n, z: z / n } : raw[k]; }); for (let k = 1; k < pts.length; k++) m += Math.hypot(pts[k].x - pts[k - 1].x, pts[k].z - pts[k - 1].z); return { pts, m };
  }
}

const SIZE = 236, MARKS = 14;
export class Guide {
  readonly el = document.createElement('div'); private disc: HTMLCanvasElement; private x: CanvasRenderingContext2D; private big = document.createElement('div'); private bc: HTMLCanvasElement | null = null;
  private sheets = new Map<string, Sheet>(); private grounds = new Map<string, () => Ground>(); private n = 0; private strip: HTMLCanvasElement | null = null; private said = ''; route: { pts: Flat[]; m: number } = { pts: [], m: 0 }; private zoom = 1;
  open = false; get metres() { return this.route.m; }
  /** Red arrows on the road, a few steps ahead of you. */
  readonly arrows: THREE.Mesh; private spots = new Float32Array(MARKS * 4); private slide = 0;
  constructor(parent: HTMLElement) {
    ({ c: this.disc, x: this.x } = paper(SIZE, SIZE)); this.el.className = 'map'; this.el.append(this.disc); this.big.className = 'bigmap'; parent.append(this.el, this.big);
    const s = new THREE.InstancedBufferGeometry(), v: number[] = []; for (const k of [-1, 1]) v.push(0, 0, 0.42, k * 0.52, 0, -0.18, k * 0.52, 0, -0.42, 0, 0, 0.42, k * 0.52, 0, -0.42, 0, 0, 0.16); s.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); s.instanceCount = MARKS;
    this.arrows = new THREE.Mesh(s, new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, uniforms: { ...AIRS(), uAll: { value: this.spots }, uY: { value: new Float32Array(MARKS) }, uTilt: { value: new Float32Array(MARKS) } },
      vertexShader: `${ROLL} uniform vec4 uAll[${MARKS}]; uniform float uY[${MARKS}], uTilt[${MARKS}]; varying float vK; varying vec3 vAt; void main() { vec4 s = uAll[gl_InstanceID]; float c = cos(s.z), k = sin(s.z); vK = s.w; vAt = vec3(s.x + c * position.x + k * position.z, uY[gl_InstanceID] + .05 + uTilt[gl_InstanceID] * position.z, s.y - k * position.x + c * position.z); gl_Position = projectionMatrix * viewMatrix * vec4(rolled(vAt), 1.); }`,
      fragmentShader: `varying float vK; varying vec3 vAt; ${AIR} void main() { gl_FragColor = vec4(haze(vec3(1.9, .10, .05) * (.8 + .4 * beat(uTime)), cameraPosition, vAt), vK * .95); }` })); this.arrows.frustumCulled = false; this.arrows.renderOrder = 2; this.arrows.visible = false;
  }
  know(place: string, ground: () => Ground) { this.grounds.set(place, ground); }
  /** Draws the sheet ahead of time, so nothing stops when it is first needed. */
  prepare(place: string) { if (!this.sheets.has(place) && this.grounds.has(place)) this.sheets.set(place, new Sheet(this.grounds.get(place)!())); }
  toggle() { this.open = !this.open; this.big.classList.toggle('out', this.open); this.bc = null; this.n = 0; return this.open; }
  /** What to do now, on a strip of paper above the map. */
  private tell(text: string) {
    const s = 14.5, m = this.route.m, t = text.toUpperCase(), far = m > 4 ? `${m < 100 ? Math.round(m / 5) * 5 : Math.round(m / 10) * 10} M` : '', key = t + far; if (key === this.said) return; this.said = key; this.strip?.remove(); this.strip = null; if (!t) return;
    const a = wide(t, s), b = far ? wide(far, s) + 24 : 0, W = a + b + 40, { c, x } = paper(W + 8, 46); x.fillStyle = 'rgba(30,6,10,.35)'; x.fillRect(6, 8, W, 34); x.fillStyle = INK; x.fillRect(2, 3, W + 1, 35); x.fillStyle = PAPER; x.fillRect(4.5, 5.5, W - 4, 30); if (b) { x.fillStyle = RED; x.fillRect(4.5 + a + 26, 5.5, W - a - 30, 30); } write(x, t, 16, 13.5, s, INK, 14.5, 0.7); if (b) write(x, far, a + 40, 13.5, s, PAPER, 15, 0.5); c.className = 'todo'; this.el.append(c); this.strip = c;
  }
  private person(x: CanvasRenderingContext2D, px: number, py: number, a: number, s: number) { x.save(); x.translate(px, py); x.rotate(a); x.beginPath(); x.moveTo(0, -s); x.lineTo(s * 0.72, s * 0.8); x.lineTo(0, s * 0.42); x.lineTo(-s * 0.72, s * 0.8); x.closePath(); x.lineJoin = 'round'; x.lineWidth = s * 0.5; x.strokeStyle = INK; x.stroke(); x.fillStyle = '#fff'; x.fill(); x.restore(); }
  private pin(x: CanvasRenderingContext2D, px: number, py: number, s: number, col: string) { x.beginPath(); x.arc(px, py - s * 1.35, s, Math.PI * 0.86, Math.PI * 0.14); x.lineTo(px, py); x.closePath(); x.lineWidth = s * 0.55; x.lineJoin = 'round'; x.strokeStyle = INK; x.stroke(); x.fillStyle = col; x.fill(); x.fillStyle = PAPER; x.beginPath(); x.arc(px, py - s * 1.35, s * 0.38, 0, 7); x.fill(); }
  /** `p`: him, facing `a`; `view`: which way the camera looks. `goal`: where to, and what for. */
  update(dt: number, place: string, p: THREE.Vector3, a: number, view: number, speed: number, goal: { at: Flat; text: string } | null, height: (x: number, z: number) => number, shown: boolean) {
    const has = this.grounds.has(place); this.el.classList.toggle('out', has && shown); if (this.open && (!has || !shown)) this.toggle(); this.arrows.visible = has && shown && !!goal; if (!has || !shown) return; this.prepare(place); const S = this.sheets.get(place)!; if (goal) S.aim(goal.at);
    if (this.n % 8 === 0) { this.route = goal ? S.way(p) : { pts: [], m: 0 }; this.tell(goal?.text ?? ''); } if (goal) this.lead(dt, p, speed, height); if (this.n++ % 2) return;
    this.zoom += ((speed > 5 ? 0.72 : 1.05) - this.zoom) * 0.06; const { x } = this, k = 1.75 * this.zoom, R = SIZE / 2 - 9, g = S.g, X = (q: Flat) => (q.x - p.x) * k, Y = (q: Flat) => (q.z - p.z) * k; x.clearRect(0, 0, SIZE, SIZE); x.save(); x.translate(SIZE / 2, SIZE / 2);
    x.fillStyle = INK; x.beginPath(); x.arc(0, 0, R + 6, 0, 7); x.fill(); x.fillStyle = GOLD; x.beginPath(); x.arc(0, 0, R + 3.4, 0, 7); x.fill(); x.beginPath(); x.arc(0, 0, R, 0, 7); x.fillStyle = '#7d2b2c'; x.fill(); x.save(); x.clip(); x.translate(0, 34); x.rotate(view); x.drawImage(S.c, (g.x0 - p.x) * k, (g.z0 - p.z) * k, (S.c.width / PX) * k, (S.c.height / PX) * k);
    x.lineJoin = x.lineCap = 'round'; for (const [w, col] of [[9, INK], [5.5, '#ff4a2e']] as const) { x.beginPath(); this.route.pts.forEach((q, i) => (i ? x.lineTo(X(q), Y(q)) : x.moveTo(X(q), Y(q)))); x.lineWidth = w; x.strokeStyle = col; x.stroke(); } x.restore();
    const put = (q: Flat, stay: boolean) => { const u = X(q), v = Y(q), c = Math.cos(view), s = Math.sin(view); let px = u * c - v * s, py = u * s + v * c + 34; const d = Math.hypot(px, py), m = R - 11; if (d > m) { if (!stay) return null; px *= m / d; py *= m / d; } return [px, py]; };
    for (const q of g.signs) { const s = put(q, false); if (s) { x.fillStyle = INK; x.beginPath(); x.arc(s[0], s[1], 5, 0, 7); x.fill(); x.fillStyle = GOLD; x.beginPath(); x.arc(s[0], s[1], 3, 0, 7); x.fill(); } } if (goal) { const s = put(goal.at, true)!; this.pin(x, s[0], s[1] + 3, 7.5, RED); } this.person(x, 0, 34, view - a + Math.PI, 11); x.restore();
    if (this.open && this.n % 6 === 1) this.whole(S, p, a, goal);
  }
  private lead(dt: number, p: THREE.Vector3, speed: number, height: (x: number, z: number) => number) {
    const P = this.route.pts, m = (this.arrows.material as THREE.ShaderMaterial).uniforms, gap = 2.6; this.slide = (this.slide + dt * 1.6) % gap; let i = 1, gone = 0; const start = speed > 4 ? 5 : 2.4;
    for (let n = 0; n < MARKS; n++) { const want = start + n * gap + this.slide; let L = 0; while (i < P.length && gone + (L = Math.hypot(P[i].x - P[i - 1].x, P[i].z - P[i - 1].z)) < want) { gone += L; i++; } if (i >= P.length || want > this.route.m - 2.5) { this.spots[n * 4 + 3] = 0; continue; }
      const q = P[i - 1], r = P[i], k = (want - gone) / (L || 1), x = q.x + (r.x - q.x) * k, z = q.z + (r.z - q.z) * k, dx = (r.x - q.x) / (L || 1), dz = (r.z - q.z) / (L || 1), y = height(x, z), edge = (want - start) / (MARKS * gap); this.spots.set([x, z, Math.atan2(dx, dz), Math.min(edge * 6, 1) * (1 - edge) ** 0.7], n * 4); m.uY.value[n] = y; m.uTilt.value[n] = height(x + dx * 0.5, z + dz * 0.5) - height(x - dx * 0.5, z - dz * 0.5); }
  }
  /** The whole district on one sheet, with the names on it. */
  private whole(S: Sheet, p: THREE.Vector3, a: number, goal: { at: Flat; text: string } | null) {
    const k = Math.min((innerHeight * 0.84) / S.c.height, (innerWidth * 0.8) / S.c.width), W = S.c.width * k, H = S.c.height * k; if (!this.bc) { const { c } = paper(W + 28, H + 28); this.bc = c; this.big.replaceChildren(c); } const x = this.bc.getContext('2d')!; x.clearRect(0, 0, W + 28, H + 28); x.fillStyle = INK; x.fillRect(4, 4, W + 20, H + 20); x.fillStyle = PAPER; x.fillRect(7, 7, W + 14, H + 14); x.drawImage(S.c, 14, 14, W, H);
    const X = (q: Flat) => 14 + (q.x - S.g.x0) * PX * k, Y = (q: Flat) => 14 + (q.z - S.g.z0) * PX * k; x.lineJoin = x.lineCap = 'round'; for (const [w, col] of [[9, INK], [5, '#ff4a2e']] as const) { x.beginPath(); this.route.pts.forEach((q, i) => (i ? x.lineTo(X(q), Y(q)) : x.moveTo(X(q), Y(q)))); x.lineWidth = w; x.strokeStyle = col; x.stroke(); }
    for (const q of S.g.signs) { const t = q.name.toUpperCase(), s = 13, w = wide(t, s), px = Math.min(Math.max(X(q) - w / 2, 22), W - w), py = Y(q) + 9; x.fillStyle = INK; x.fillRect(px - 8, py - 5, w + 14, 24); x.fillStyle = PAPER; x.fillRect(px - 6, py - 3, w + 10, 20); write(x, t, px, py + 1, s, INK, 15, 0.6); x.fillStyle = GOLD; x.beginPath(); x.arc(X(q), Y(q), 5, 0, 7); x.fill(); } if (goal) this.pin(x, X(goal.at), Y(goal.at), 10, RED); this.person(x, X(p), Y(p), Math.PI - a, 12);
  }
}
