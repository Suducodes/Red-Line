import * as THREE from 'three';
import { AIRS, BEAT, FAST, air } from './air.ts';
import { COURIER, GUARDIAN } from './people.ts';
import { FRAMES, bodies } from './crowd.ts';
import { Faraway, PAINT, far as horizon, sideOf } from './faraway.ts';
import { type Data, cutPlace, fetchPlace, shape, tile } from './street.ts';

// The city inside the vein. A vessel 840 m across runs to the heart, 2.7 km away. The terrace is at the origin, 86 m above the wall beneath it.
// `u` is the way round the vessel in metres (0 = straight below), `h` the height above the wall, z the way back from the heart.
export const R = 420, DROP = 86, AXIS = R - DROP, HEART = new THREE.Vector3(0, AXIS, -2720);
const ROUND = Math.PI * 2 * R, COLS = 16, WIDE = ROUND / COLS, LONG = 300, FROM = 900, TO = -2360, RIVER = 14, BOULEVARD = 0;
const RINGS = [470, -330, -730, -1130, -1530, -1930, -2290];
/** The streets follow the edges of the vessel's own lining cells: long, along the flow, each row shifted by half. */
const wind = (i: number, z: number) => (i === BOULEVARD ? 0 : 15 * Math.cos((z / LONG) * Math.PI * 2 + i * Math.PI));
const half = (i: number) => (i === BOULEVARD ? 15 : 7.5);
const wrap = (u: number) => u - Math.round(u / ROUND) * ROUND;
const spot = (u: number, h: number, z: number, out = new THREE.Vector3()) => { const a = u / R; return out.set(Math.sin(a) * (R - h), AXIS - Math.cos(a) * (R - h), z); };
const riverAt = (z: number) => (RIVER + 0.5) * WIDE - ROUND + 16 * Math.sin(z / 190), RIVER_HALF = 44;
const curve = (p: number[][]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)));
/** The high street in the air, and the railway. */
const WALK = curve([[120, -13, 70], [66, -10, 6], [34, -9, -34], [9, -10, -84], [-6, -13, -170], [3, -18, -320], [-8, -22, -560], [6, -22, -900], [0, -20, -1400], [0, -10, -1900], [0, 30, -2380]]);
const LINE = curve([[-190, 66, 90], [-118, 48, -30], [-84, 32, -150], [-98, 20, -300], [-60, 14, -500], [44, 24, -760], [70, 38, -1150], [24, 66, -1650], [0, 130, -2420]]);

const random = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const rest = () => new Promise((r) => setTimeout(r, 6));

// --- the plan: where everything stands ---------------------------------------------------------------------------
type Info = Record<string, [number, number]>;
interface Thing { u: number; z: number; turn: number; size: number; tall: number; seed: number }
function plan(info: Info) {
  const rnd = random(20), things: Record<string, Thing[]> = {};
  const add = (k: string, u: number, z: number, turn = 0, size = 1, tall = 1) => { (things[k] ??= []).push({ u: wrap(u), z, turn, size, tall, seed: rnd() }); };
  const taken = (u: number, z: number, r: number) => (Math.abs(wrap(u)) < 27 + r && z > -34 - r && z < 60) || RINGS.some((q) => Math.abs(z - q) < 11 + r * 0.8);
  const TOWNS = [['row', 'row', 'drum', 'row', 'twin'], ['slim', 'twin', 'slim', 'drum'], ['drum', 'hive', 'row', 'grove', 'drum'], ['twin', 'row', 'slim', 'slim', 'twin', 'drum']];
  for (let i = 0; i < COLS; i++) for (let j = -3; j < 10; j++) {
    const z0 = -(j * LONG) - (i % 2 ? LONG / 2 : 0) + 40, u0 = (i + 0.5) * WIDE; if (z0 < TO - 40) continue;
    if (i === RIVER) { for (const s of [-1, 1]) for (let z = z0 + 148; z > z0 - 150; z -= 21) { const u = riverAt(z) + s * 68; if (!taken(u, z, 8) && rnd() < 0.86) add(rnd() < 0.5 ? 'drum' : rnd() < 0.6 ? 'twin' : 'slim', u, z, rnd() * 6, 0.8 + rnd() * 0.3); if (rnd() < 0.5) add('grove', riverAt(z) + s * 54, z + 9, rnd() * 6, 0.6); } continue; }
    const town = TOWNS[Math.floor(rnd() * TOWNS.length)], A = WIDE / 2 - Math.max(half(i), half((i + 1) % COLS)), B = LONG / 2 - 7, closer = THREE.MathUtils.clamp(-z0 / 2400, 0, 1);
    // the nucleus of the cell: its own landmark, in a park
    const near = i === 0 && j === 0 ? 'hall' : i === 15 && j === 1 ? 'stack' : i === 1 && j === 1 ? 'spire' : i === 0 && j === 2 ? 'stack' : i === 15 && j === 2 ? 'hall' : '', mark = near || ['hall', 'stack', 'spire', 'hive', 'stack'][Math.floor(rnd() * 5)], big = near ? 1 : 1 + 0.35 * rnd() + 0.25 * closer;
    const mr = info[mark][0] * big, uc = u0 + (near === 'hall' && i === 0 ? 6 : 0); if (!taken(uc, z0, mr)) add(mark, uc, z0, rnd() * 6, big);
    for (let k = 0; k < 16; k++) { const a = rnd() * 6.28, r = mr + 5 + rnd() * 14, u = uc + Math.cos(a) * r * 0.7, z = z0 + Math.sin(a) * r * 1.8; if (!taken(u, z, 4)) add('grove', u, z, a, 0.6 + rnd() * 0.7); }
    for (const [row, d] of [10, 27, 48, 64].entries()) {
      const a = A - d, b = B - d; if (a < 6) continue; let s = rnd() * 0.05;
      for (let guard = 0; s < 1 && guard < 400; guard++) { // walk round the block, house by house
        const kind = town[Math.floor(rnd() * town.length)], size = (0.82 + 0.34 * rnd()) * (1 + 0.15 * closer), r = info[kind][0] * size, t = s * Math.PI * 2, c = Math.cos(t), n = Math.sin(t), q = (Math.abs(c) ** 4 + Math.abs(n) ** 4) ** -0.25, x = c * q * a, y = n * q * b;
        const t2 = t + 0.01, c2 = Math.cos(t2), n2 = Math.sin(t2), q2 = (Math.abs(c2) ** 4 + Math.abs(n2) ** 4) ** -0.25, tx = c2 * q2 * a - x, ty = n2 * q2 * b - y, per = Math.hypot(tx, ty) / 0.01 * Math.PI * 2;
        s += ((kind === 'row' ? r * 2.35 : r * 2.12) + (rnd() < 0.10 ? 9 : 0)) / Math.max(per, 1);
        const z = z0 + y, side = x / (WIDE / 2), u = u0 + x + (side > 0 ? wind((i + 1) % COLS, z) : wind(i, z)) * Math.abs(side);
        if (Math.hypot(u - uc, z - z0) < mr + r + 4 || taken(u, z, r) || z < TO + 14) continue;
        add(kind, u, z, Math.atan2(ty, tx), size, kind === 'grove' ? 1 : 0.85 + 0.4 * rnd() + (row === 0 ? 0 : 0.12) + 0.3 * closer * rnd());
      }
    }
  }
  // a few giants, placed by hand to frame the view
  for (const [k, u, z, s] of [['spire', -118, -262, 1.0], ['spire', 205, -640, 1.25], ['spire', -60, -1010, 1.35], ['stack', 118, -182, 1.0], ['spire', 420, -420, 1.3], ['spire', -520, -560, 1.4]] as const) {
    for (const list of Object.values(things)) for (let i = list.length; i--;) if (Math.hypot(list[i].u - u, list[i].z - z) < info[k][0] * s + 9) list.splice(i, 1);
    add(k, u, z, 1, s);
  }
  return things;
}

// --- what the light does down there: how high the shade reaches, how near the street lamps are ---------------------
const MU = 1024, MZ = 1280, Z0 = 940, ZL = 3540;
function chart(things: Record<string, Thing[]>, info: Info) {
  const H = new Float32Array(MU * MZ), px = MU / ROUND, pz = MZ / ZL, out = new Uint8Array(MU * MZ * 4);
  for (const k in things) if (k !== 'grove') for (const t of things[k]) {
    const r = info[k][0] * t.size * 0.86, h = info[k][1] * t.size * t.tall * (k === 'spire' ? 0.55 : 0.86), cu = (t.u / ROUND + 0.5) * MU, cz = (Z0 - t.z) * pz, ru = r * px, rz = r * pz;
    for (let y = Math.ceil(cz - rz); y <= cz + rz; y++) for (let x = Math.ceil(cu - ru); x <= cu + ru; x++) if (y >= 0 && y < MZ && ((x - cu) / ru) ** 2 + ((y - cz) / rz) ** 2 <= 1) { const i = y * MU + ((x + MU) % MU); H[i] = Math.max(H[i], h); }
  }
  const blur = new Float32Array(H), tmp = new Float32Array(MU * MZ); // softened heights: how deep in a street a point lies
  for (let n = 0; n < 2; n++) { for (let y = 0; y < MZ; y++) for (let x = 0; x < MU; x++) { let s = 0; for (let d = -2; d <= 2; d++) s += blur[y * MU + ((x + d + MU) % MU)]; tmp[y * MU + x] = s / 5; } for (let y = 0; y < MZ; y++) for (let x = 0; x < MU; x++) { let s = 0; for (let d = -2; d <= 2; d++) s += tmp[Math.min(Math.max(y + d, 0), MZ - 1) * MU + x]; blur[y * MU + x] = s / 5; } }
  const shade = new Float32Array(MU);
  for (let y = MZ - 1; y >= 0; y--) {
    const z = Z0 - (y + 0.5) / pz, fall = (R / Math.max(z - HEART.z, 260)) / pz, river = riverAt(z);
    for (let x = 0; x < MU; x++) {
      const u = ((x + 0.5) / MU - 0.5) * ROUND, i = y * MU + x, col = Math.floor((((u / WIDE) % COLS) + COLS) % COLS); let d = 1e9;
      for (const b of [col, col + 1]) { const n = b % COLS; d = Math.min(d, Math.max(Math.abs(wrap(u - n * WIDE - wind(n, z))) - half(n), 0)); }
      const zc = (((z - 40 + (col % 2 ? LONG / 2 : 0) + LONG / 2) % LONG) + LONG) % LONG, cross = Math.max(Math.min(zc, LONG - zc) - 5, 0); if (col !== RIVER) d = Math.min(d, cross); else d = Math.min(d, Math.max(Math.abs(Math.abs(wrap(u - river)) - 52) - 5, 0));
      shade[x] = Math.max(H[i], shade[x] - fall);
      out[i * 4] = Math.min(shade[x] * 1.5, 255); out[i * 4 + 1] = 255 * Math.exp(-d / 7); out[i * 4 + 2] = Math.min(blur[i] * 4, 255); out[i * 4 + 3] = d < 0.5 ? 255 : 0;
    }
  }
  const t = new THREE.DataTexture(out, MU, MZ, THREE.RGBAFormat); t.wrapS = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

// --- shaders ---------------------------------------------------------------------------------------------------------
const shared = { uChart: { value: null as THREE.Texture | null }, uTile: { value: null as THREE.Texture | null }, uStone: { value: null as THREE.Texture | null }, uRender: { value: null as THREE.Texture | null }, uSlate: { value: null as THREE.Texture | null }, uPaths: { value: null as THREE.Texture | null }, uPx: { value: 1000 } };
const uniforms = () => ({ ...AIRS(), ...shared, ...horizon });
const COMMON = /* glsl */`
  uniform float uTime; uniform vec3 uToHeart, uHeartAt, uShade, uWarm, uCore; uniform sampler2D uChart, uTile, uStone, uRender, uSlate;
  ${BEAT}
  const float ROUND = ${ROUND.toFixed(3)}, AXIS = ${AXIS.toFixed(1)}, RAD = ${R.toFixed(1)};
  float h1(float n) { n = fract(n * .1031); n *= n + 33.33; n *= n + n; return fract(n); }
  float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  vec2 chartAt(vec3 p) { return vec2(atan(p.x, AXIS - p.y) * RAD / ROUND + .5, (${Z0.toFixed(1)} - p.z) / ${ZL.toFixed(1)}); }
  // every beat leaves the heart as a wave of light and rolls through the whole city
  float gW;
  float wave(vec3 p) {
    #ifdef KEEP
      return gW;
    #endif
    return .80 + .50 * beat(uTime - distance(p, uHeartAt) / 760.); }
  // air: thin overhead, thick and lit by lamps down between the houses
  vec3 far(vec3 col, vec3 p, float keep) {
    vec3 v = p - cameraPosition; float d = length(v); v /= d; float h = RAD - length(vec2(p.x, p.y - AXIS));
    float f = 1. - exp(-pow(d * .00050, 1.35) * (1. + .9 * exp(-max(h, 0.) / 34.))); float s = max(dot(v, uToHeart), 0.);
    vec3 c = mix(uShade, uWarm, .26 * pow(s, 4.) + .60 * pow(s, 22.)) + uCore * (pow(s, 90.) + .22 * pow(s, 14.)) + vec3(.060, .022, .010) * exp(-max(h, 0.) / 30.);
    return mix(col, c * (.88 + .16 * wave(cameraPosition + v * min(d, 900.))), f * .94 * keep);
  }
  vec3 lit(vec3 base, vec3 p, vec3 n, float ao, float shine) {
    vec3 up = normalize(vec3(-p.x, AXIS - p.y, 0.)), toH = normalize(uHeartAt - p); float h = RAD - length(vec2(p.x, p.y - AXIS));
    vec4 m = texture2D(uChart, chartAt(p + vec3(0., 0., -8.))); float sun = smoothstep(-5., 7., h - m.r * 170.), k = dot(n, toH);
    vec3 c = vec3(2.05, 1.12, .70) * max(k * .92 + .08, 0.) * sun * wave(p) * mix(.55, 1., ao);
    c += (mix(vec3(.130, .066, .060), vec3(.44, .270, .250), .5 + .5 * dot(n, up)) + vec3(.130, .066, .046) * (.5 + .5 * k)) * ao;          // the glow of everything on the far side
    c += vec3(1., .46, .17) * texture2D(uChart, chartAt(p + n * 3.)).g * exp(-max(h, 0.) / 8.) * .52 * (.6 - .4 * dot(n, up)) * (.4 + .6 * ao); // street lamps from below
    vec3 V = normalize(p - cameraPosition), r = reflect(V, n); c += vec3(1.15, .60, .34) * pow(1. - abs(dot(V, n)), 3.) * smoothstep(-.45, .5, k) * (.25 + .75 * sun) * wave(p);   // edges catch the light
    return base * c + shine * vec3(1., .42, .18) * pow(max(dot(r, toH), 0.), 18.) * sun * wave(p); }
  // inside the outline of an arched window? below 1 is glass. p runs from -1 to 1
  float arch(vec2 p) { return p.y > .2 ? length(vec2(p.x, (p.y - .2) / .8)) : max(abs(p.x), -p.y); }
  // a texture wrapped round a wall: t.x runs round, t.y up. The jump where the turn closes must not blur it
  vec3 wrapped(sampler2D s, vec2 t) { float o = fract(t.x + .5); return texture2D(s, vec2(fwidth(o) < fwidth(t.x) - 1e-4 ? o - .5 : t.x, t.y)).xyz; }
  // a lit room: v runs from -1 to 1 across the pane
  vec3 room(vec2 v, float id, out float on) { on = step(.50, h1(id * 91.7 + floor(uTime * .02 + h1(id * 7.) * 9.))); vec3 c = mix(vec3(1.0, .47, .16), vec3(1.0, .66, .36), h1(id * 31.)) * (.42 + 1.0 * pow(h1(id * 57.), 1.8));
    float curtain = smoothstep(.45, .75, abs(v.x) + .12 * sin(v.y * 9.) - .25 * h1(id * 13.)); return mix(vec3(.013, .012, .014), c * (.75 + .35 * h1(id * 3.)) * (1.05 - .30 * v.y) * mix(1., .55, curtain), on); }`;

/** How a thing gets where it is: it stands still, follows one of the two high roads, drifts with the blood, or sails the river. */
type Way = 'still' | 'road' | 'drift' | 'river';
const GETS: Record<Way, string> = {
  still: 'mat4 M = instanceMatrix; float seed = aSeed;',
  road: /* glsl */`float seed = go.w; mat4 M; { float s = fract(go.x + uTime * go.z), x = s * 1023., i = floor(x), row = seed < 1. ? 0. : 1.; vec3 a = texelFetch(uPaths, ivec2(int(i), int(row)), 0).xyz, b = texelFetch(uPaths, ivec2(min(int(i) + 1, 1023), int(row)), 0).xyz;
    vec3 f = normalize(b - a) * sign(go.z), r = normalize(cross(vec3(0., 1., 0.), f)), up = cross(f, r); M = mat4(vec4(f, 0.), vec4(up, 0.), vec4(-r, 0.), vec4(mix(a, b, x - i) + r * go.y, 1.)); }`,
  drift: /* glsl */`float seed = fract(go.w * 7.7); mat4 M; { float z = ${Z0.toFixed(1)} - mod(go.x + uTime * go.z, ${(Z0 - TO - 60).toFixed(1)}), a = go.w * 6.2832 + z * .0011 * (seed - .5), r = go.y; vec3 c = vec3(sin(a) * r, AXIS - cos(a) * r + 2.5 * sin(uTime * .5 + seed * 40.), z); float tip = .10 * sin(uTime * .6 + seed * 20.), t2 = uTime * .12 + seed * 9.;
    M = mat4(vec4(cos(t2), 0., sin(t2), 0.), vec4(tip, 1., tip * .6, 0.), vec4(-sin(t2), 0., cos(t2), 0.), vec4(c, 1.)); }`,
  river: /* glsl */`float seed = go.w; mat4 M; { float z = ${(Z0 - 60).toFixed(1)} - mod(go.x + uTime * go.z, 2600.), u = ${((RIVER + 0.5) * WIDE - ROUND).toFixed(2)} + 16. * sin(z / 190.) + go.y, a = u / RAD; vec3 up = vec3(-sin(a), cos(a), 0.), f = normalize(vec3(-(16. / 190.) * cos(z / 190.) * cos(a), -(16. / 190.) * cos(z / 190.) * sin(a), -1.)); vec3 r = cross(f, up);
    M = mat4(vec4(f, 0.), vec4(up, 0.), vec4(r, 0.), vec4(sin(a) * (RAD - .6), AXIS - cos(a) * (RAD - .6) + .12 * sin(uTime * .8 + seed * 9.), z, 1.)); }`,
};
/** keep: goes into the painting. hide: lives out there and passes behind what is painted. */
const paints = (keep: boolean, hide = false) => (keep ? { glslVersion: THREE.GLSL3, defines: { KEEP: 1 } } : FAST && hide ? { defines: { HIDE: 1 } } : {});
const materials = new Map<string, THREE.ShaderMaterial>();
/** Marks which house is in front, so that only that one is shaded. */
const FIRST = new THREE.ShaderMaterial({ side: THREE.DoubleSide, colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2, vertexShader: 'void main() { gl_Position = projectionMatrix * viewMatrix * (instanceMatrix * vec4(position, 1.)); }', fragmentShader: 'void main() { gl_FragColor = vec4(1.); }' });
function kitMaterial(way: Way, keep = false) {
  const id = (keep ? 'far ' : '') + way; let m = materials.get(id); if (m) return m;
  m = new THREE.ShaderMaterial({ uniforms: uniforms(), side: THREE.DoubleSide, ...paints(keep, way !== 'still'),
    vertexShader: `attribute vec4 tint, glow; attribute float kind; ${way === 'still' ? 'attribute float aSeed;' : 'attribute vec4 go; uniform sampler2D uPaths;'} uniform float uTime; const float RAD = ${R.toFixed(1)}, AXIS = ${AXIS.toFixed(1)}; varying vec3 vP, vN, vC, vG, vO, vF; varying vec2 vU; varying float vAo, vSeed; flat varying float vKind, vId; flat varying vec3 vTown; float hh(float n) { n = fract(n * .1031); n *= n + 33.33; n *= n + n; return fract(n); }
      void main() { ${GETS[way]} vec4 w = M * vec4(position, 1.); vP = w.xyz; mat3 K = mat3(M); vN = K * (normal / vec3(dot(K[0], K[0]), dot(K[1], K[1]), dot(K[2], K[2]))); vO = position; vF = normal; vC = tint.rgb * tint.rgb; vG = glow.rgb * glow.rgb * 1.6; vAo = glow.a; vU = uv; vSeed = seed; vKind = kind; vId = fract(tint.g * 13.7 + tint.b * 5.3 + seed * 3.1);
        { vec3 o = M[3].xyz; float a = atan(o.x, AXIS - o.y) * RAD, q = hh(floor(a / 165. + 40.) * 7. + floor(o.z / 210. + 90.) * 3.1) * 5.; vTown = q < 1.4 ? vec3(.62, .150, .105) : q < 2.4 ? vec3(.74, .34, .20) : q < 3.2 ? vec3(.60, .165, .185) : q < 4.2 ? vec3(.80, .52, .37) : vec3(.70, .235, .165); }
        gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `varying vec3 vP, vN, vC, vG, vO, vF; varying vec2 vU; varying float vAo, vSeed; flat varying float vKind, vId; flat varying vec3 vTown; ${COMMON}
      vec3 shade() {
        vec3 n = normalize(vN), base = vC, c; if (!gl_FrontFacing) n = -n; float d = distance(vP, cameraPosition); int k = int(vKind + .5);
        if (k == 1) { // a real window
          vec2 v = vU * 2. - 1.; float on, e = arch(v), id = vId; c = room(v, id, on);
          vec3 frame = lit(vec3(.36, .31, .25), vP, n, .8, 0.); { vec3 V = normalize(vP - cameraPosition); c += (.03 + .5 * pow(1. - abs(dot(V, n)), 4.)) * vec3(.16, .095, .085); } c = mix(c, frame, smoothstep(1.02, 1.08, e)); float bar = min(abs(v.x), min(abs(v.y - .2), abs(v.y + .4))); if (d > 60.) c = mix(c, c * .25, (1. - smoothstep(.03, .10, bar)) * smoothstep(400., 60., d));
        } else if (k == 2) c = vC * 2.6 * (.92 + .08 * sin(uTime * 5. + vSeed * 40.));
        else {
          float near = smoothstep(1100., 120., d), h = max(RAD - length(vec2(vP.x, vP.y - AXIS)), 0.), one = h1(vSeed * 19.), two = h1(vSeed * 77.); vec3 t = vec3(.5), up = normalize(vec3(-vP.x, AXIS - vP.y, 0.)), side = normalize(cross(up, n) + 1e-5); float lum = dot(vC, vec3(.4, .45, .15));
          vec2 turn = vec2(atan(vF.z, vF.x) * .159155, h); bool flat_ = abs(dot(normalize(cross(dFdx(vP), dFdy(vP))), up)) > .5;
          if (${way === 'still'} && (k == 0 || k == 3)) { // every house was built by someone: bare stone, or plaster that has come away in places. Then years of rain
            vec2 q = vec2(turn.x * 11. + one * 5., turn.y * .25 + two); bool bare = two < .42; t = flat_ ? texture2D(uStone, vP.xz * .2).xyz : bare ? wrapped(uStone, q) : wrapped(uRender, q);
            float own = h1(vSeed * 131.); vec3 town = own < .13 ? vec3(.58, .085, .065) : own < .24 ? vec3(.86, .66, .50) : own < .33 ? vec3(.80, .43, .15) : own < .42 ? vec3(.70, .27, .29) : vTown; town *= .72 + .50 * h1(vSeed * 41.);
            base = town * clamp(lum / .15, .45, 1.5) * (bare ? mix(vec3(.46, .36, .36), vec3(1.25, 1.18, 1.10), t.z) : mix(vec3(.50, .40, .34), vec3(1.12), smoothstep(.25, .75, t.z)));
            float run = texture2D(uTile, vec2(q.x * .9, h * .010 + one)).z, blot = ${FAST ? '.5 + .5 * sin(q.x * 1.7 + 2. * sin(h * .11 + one * 6.))' : 'texture2D(uTile, vec2(q.x * .13, h * .021)).z'}; base *= 1. - .30 * smoothstep(.46, .74, run) * (.4 + .6 * vAo); base *= .80 + .42 * blot; base *= mix(vec3(.55, .40, .38), vec3(1.), smoothstep(0., 7., h + 5. * blot));
          } else if (${way === 'still'} && k == 6) { // slates, patched and mossed
            t = wrapped(uSlate, vec2(turn.x * 5., h * .30)); base = mix(one < .22 ? vec3(.42, .060, .095) : vec3(.62, .120, .075), vec3(.74, .27, .13), step(.62, one)) * (.35 + 1.35 * t.z); base = mix(base, vec3(.34, .13, .07), ${FAST ? '0.' : '.5 * smoothstep(.52, .72, texture2D(uTile, vO.xz * .07 + one).z)'});
          } else { vec3 w = abs(vN); vec3 o = ${way === 'still' ? 'vP' : 'vO'}; vec2 q = w.y > .7 ? o.xz : w.x > w.z ? o.zy : o.xy;
            if (k == 7 || k == 8 || k == 0) { t = (k == 8 ? texture2D(uStone, q * .16) : texture2D(uRender, q * .21)).xyz; float old = ${FAST ? '.5' : 'texture2D(uTile, q * .035).z'}; base = mix(base, vec3(lum) * vec3(1.62, .92, .74), .60) * 1.35 * (.45 + .85 * t.z) * (.62 + .70 * old); }
            else if (k == 4) { t = texture2D(uTile, vec2(turn.x * 5., h * .03)).xyz; float rib = ${FAST ? 't.z' : 'texture2D(uTile, vec2(turn.x * 24., h * .012 + one)).z'}; base = mix(base, vec3(.80, .115, .095), .45) * .95 * (.45 + 1.0 * t.z) * (.50 + .95 * rib); }
            else { t = texture2D(uTile, q * .23).xyz; base = mix(base, vec3(lum), .25) * mix(1., .55 + .9 * t.z, near); } }
          n = normalize(n + (side * (t.x * 2. - 1.) + up * (t.y * 2. - 1.)) * (k == 4 ? .4 : k == 8 ? .45 : .95) * near);
          c = lit(base, vP, n, vAo, k == 5 ? .4 : k == 6 ? .07 : .012) + base * vG * .55;
          if (k == 4) c += base * vec3(1.2, .46, .2) * .35 * pow(max(dot(normalize(vP - cameraPosition), uToHeart), 0.), 2.) * vAo; // light through the leaf
          if (k == 3) { // far off, windows are only painted on
            vec2 f = fract(vU) - .5, id = floor(vU), w = fwidth(vU); float on, blur = max(w.x, w.y), e = arch(f / vec2(.20, .31)), hit = 1. - smoothstep(1. - blur * 1.6, 1. + blur * 1.6, e); if (id.y < -.5) hit = 0.;
            vec3 r = room(f / vec2(.20, .31), fract(h2(id + floor(vSeed * 512.)) + vSeed), on), mean = mix(c, vec3(.34, .19, .085), .10); hit *= step(.26, h2(id * 3.1 + vSeed)); c = mix(mix(c, r, hit), mean, smoothstep(.35, 1.1, blur)); }
        }
        return far(c, vP, 1.); } ${PAINT}` });
  materials.set(id, m); return m;
}

/** The wall everything stands on: streets, gardens, and the river of plasma. */
function ground(what: 'all' | 'land' | 'river') { // the painted land holds a still river too, for the moving one to lie on
  const nu = 220, nz = 150, g = new THREE.CylinderGeometry(R, R, Z0 - TO + 60, nu, nz, true); g.rotateX(Math.PI / 2); g.translate(0, AXIS, (Z0 + TO - 60) / 2);
  if (what === 'river') { const P = g.attributes.position, I = g.index!.array, keep: number[] = [], near = (i: number) => Math.abs(wrap(Math.atan2(P.getX(i), AXIS - P.getY(i)) * R - ((RIVER + 0.5) * WIDE - ROUND))) < 78; for (let i = 0; i < I.length; i += 3) if (near(I[i]) || near(I[i + 1]) || near(I[i + 2])) keep.push(I[i], I[i + 1], I[i + 2]); g.setIndex(keep); }
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: uniforms(), side: THREE.BackSide, ...paints(what === 'land', what === 'river'), vertexShader: 'varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 vP; ${COMMON}
      vec3 shade() { vec2 q = chartAt(vP); float u = (q.x - .5) * ROUND, z = vP.z; vec4 m = texture2D(uChart, q); vec3 up = normalize(vec3(-vP.x, AXIS - vP.y, 0.)); float d = distance(vP, cameraPosition);
        float across = u - (${((RIVER + 0.5) * WIDE - ROUND).toFixed(2)} + 16. * sin(z / 190.)), bank = abs(across) - ${RIVER_HALF.toFixed(1)}; vec3 c; ${what === 'river' ? 'if (bank > 0.) discard;' : ''}
        vec3 t = texture2D(uTile, vec2(u, z * .5) * .06).xyz, t2 = texture2D(uTile, vec2(u, z) * .013).xyz; float street = smoothstep(.55, .95, m.g);
        if (bank < 0.) { // it flows towards the heart, and carries the heart's light all the way back
          vec3 a = texture2D(uTile, vec2(u * .021, z * .0065 + uTime * .016)).xyz, b = texture2D(uTile, vec2(u * .05 + .3, z * .017 + uTime * .034)).xyz; vec2 s = (a.xy + b.xy - 1.) * smoothstep(1400., 200., d); vec3 V = normalize(vP - cameraPosition), side = normalize(cross(up, vec3(0., 0., 1.)));
          vec3 n = normalize(up + side * s.x * .16 + vec3(0., 0., 1.) * s.y * .10), r = reflect(V, n), toH = normalize(uHeartAt - vP); float fr = .04 + .96 * pow(1. - max(dot(-V, n), 0.), 4.), k = max(dot(r, toH), 0.);
          c = vec3(.085, .014, .016) * (.6 + .5 * wave(vP)) + fr * (vec3(.20, .085, .085) + vec3(1.5, .60, .24) * pow(k, 9.) * wave(vP) + vec3(3.2, 1.5, .6) * pow(k, 90.) * wave(vP)) + fr * vec3(.9, .42, .16) * .5 * smoothstep(-16., -1., bank) * (.4 + a.z);
        } else {
          t = texture2D(uStone, vec2(u, z) * .125).xyz; vec3 soil = mix(vec3(.130, .044, .038), vec3(.30, .125, .085), t2.z) * (.5 + texture2D(uTile, vec2(u, z) * .11).z); vec3 base = mix(soil, mix(vec3(.16, .080, .070), vec3(.56, .37, .29), t.z) * (.6 + .7 * t2.z), max(street, smoothstep(9., 0., bank) * .9));
          c = lit(base, vP, normalize(up + (vec3(t.x, 0., t.y) - vec3(.5, 0., .5)) * .5 * smoothstep(500., 90., d)), exp(-m.b * 2.2), 0.) + base * vec3(1., .47, .18) * m.g * .55; c *= mix(.55, 1., smoothstep(0., 1.4, bank)); }
        return far(c, vP, 1.); } ${PAINT}` }));
  m.frustumCulled = false; return m;
}
/** Behind you the vein goes on round a bend, into the dusk. */
function dusk(keep: boolean) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(R + 8, 48).translate(0, AXIS, Z0 - 6), new THREE.ShaderMaterial({ uniforms: uniforms(), side: THREE.DoubleSide, ...paints(keep), vertexShader: 'varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 vP; ${COMMON} vec3 shade() { return far(vec3(.045, .016, .034), vP, 1.); } ${PAINT}` })); m.frustumCulled = false; return m;
}

/** The far end: the vein opens into the right atrium. Its real wall is combed with ridges of muscle, and they draw together on every beat. */
function heart(keep = false) {
  const nu = FAST && !keep ? 168 : 260, nv = FAST && !keep ? 44 : 90, P = new Float32Array((nu + 1) * (nv + 1) * 3), U = new Float32Array((nu + 1) * (nv + 1) * 2), I: number[] = [];
  for (let v = 0; v <= nv; v++) for (let i = 0; i <= nu; i++) { const k = v * (nu + 1) + i; U[k * 2] = i / nu; U[k * 2 + 1] = v / nv; if (v < nv && i < nu) I.push(k, k + 1, k + nu + 1, k + 1, k + nu + 2, k + nu + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(I);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: uniforms(), side: THREE.DoubleSide, ...paints(keep, true),
    vertexShader: `varying vec3 vP; varying vec2 vU; varying float vR; uniform float uTime; uniform vec3 uHeartAt; ${BEAT}
      vec3 at(vec2 q) { float a = q.x * 6.28318, v = q.y, b = beat(uTime), comb = pow(.5 + .5 * sin(a * 21. + 2.2 * sin(a * 3. + v * 4.) + v * 3.), 2.) * smoothstep(.06, .30, v) * (1. - .85 * smoothstep(.42, .60, v));
        float r = mix(424., 236., smoothstep(.0, .62, v)) + 60. * smoothstep(.62, 1., v) * (v - .62) / .38 - 26. * exp(-pow((v - .60) / .07, 2.)) - 14. * exp(-pow((v - .18) / .05, 2.)) - 20. * comb - 16. * b * smoothstep(.2, .6, v) + 9. * sin(a * 3. + v * 6.) + 6. * sin(a * 7. - v * 4.);
        return vec3(sin(a) * r, ${AXIS.toFixed(1)} - cos(a) * r * (1. - .06 * smoothstep(.3, .6, v)), ${(TO + 10).toFixed(1)} - 330. * v - 20. * comb); }
      varying vec3 vN; void main() { vec3 p = at(uv); vP = p; vU = uv; vR = length(p.xy - vec2(0., ${AXIS.toFixed(1)})); vN = cross(at(uv + vec2(.002, 0.)) - p, at(uv + vec2(0., .004)) - p); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: `varying vec3 vP, vN; varying vec2 vU; varying float vR; ${COMMON}
      vec3 shade() { vec3 n = normalize(vN), V = normalize(vP - cameraPosition); if (dot(n, V) > 0.) n = -n; float b = beat(uTime), in_ = smoothstep(.35, .85, vU.y), k = dot(n, normalize(uHeartAt + vec3(0., 0., 60.) - vP));
        vec3 flesh = mix(vec3(.42, .085, .060), vec3(.72, .24, .15), .5 + .5 * sin(vU.x * 132. + vU.y * 9.)); float rim = pow(1. - max(dot(-V, n), 0.), 2.5);
        vec3 c = flesh * (vec3(1.9, .80, .40) * max(k + .25, 0.) * (.55 + .5 * b) * (.30 + .75 * in_) + vec3(.10, .055, .06)) * (.45 + 1.1 * texture2D(uTile, vec2(vU.x * 34., vU.y * 3.)).z) + rim * vec3(.55, .20, .11) * (.3 + in_) * (.6 + .5 * b);
        return far(c * 1.5, vP, .62); } ${PAINT}` }));
  const core = new THREE.Mesh(new THREE.CircleGeometry(300, 72).translate(0, AXIS, HEART.z - 20), new THREE.ShaderMaterial({ uniforms: uniforms(), ...paints(keep, true), vertexShader: 'varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 vP; ${COMMON}
      vec3 shade() { // the tricuspid valve, as it looks from the vein's side: three flaps that part between beats and close on each one
        vec2 e = (vP.xy - vec2(0., AXIS)) / 262.; float r = length(e), a = atan(e.y, e.x) - .5, b = beat(uTime), third = 2.0944, l = mod(a + third * .5 + .10 * sin(a * 2.), third) - third * .5, open = mix(.21, .035, b);
        float seam = abs(sin(l)) * r, fray = .030 * sin(r * 34. + a * 5.) + .018 * sin(r * 71. - a * 9.), gap = seam - open * (1. - smoothstep(.15, .84, r)) - fray * (1. - r) - .05 * smoothstep(.16, .0, r) * open * 4.;
        float grain = texture2D(uTile, vec2(l * 1.6 + floor((a + third * .5) / third) * .37, r * .55)).z, cords = pow(texture2D(uTile, vec2(l * 3.1 + a * .4 + .06 * sin(r * 19.), r * .16)).z, 1.6), belly = 1. - abs(l) / (third * .5);
        vec2 q = e * 3.; float f = 0.; for (int i = 0; i < 3; i++) { q = q * mat2(.8, -.6, .6, .8) * 1.7 + vec2(uTime * .05, -uTime * .03); f += abs(sin(q.x + sin(q.y * 1.3))) / float(i + 2); }
        vec3 flap = mix(vec3(.24, .020, .022), vec3(.80, .165, .115), .60 * cords + .40 * grain * grain) * (.34 + .85 * pow(1. - belly, 1.5) * (1. - r * .5) + .30 * r) ; flap += vec3(1.05, .30, .10) * exp(-max(gap, 0.) * 13.) * (.55 + .5 * b);   // light creeping round the edges, and through thin skin
        vec3 light = mix(vec3(2.5, 1.35, .62), vec3(1.25, .36, .12), clamp(f * 1.1 + r * .5, 0., 1.)) * (.85 + .5 * b);
        vec3 c = mix(light, flap, smoothstep(-.012, .012, gap)); return far(c, vP, .16); } ${PAINT}` }));
  m.frustumCulled = core.frustumCulled = false; const group = new THREE.Group(); group.add(core, m); return group;
}

/** Every street lamp, and every courier too far away to be more than the lantern in a hand. */
function lights(live: number) {
  const rnd = random(5), lamp: number[] = [], walk: number[] = [];
  for (let i = 0; i < COLS; i++) for (let z = FROM - 40; z > TO; z -= i === BOULEVARD ? 17 : 25) for (const s of [-1, 1]) { const p = spot(i * WIDE + wind(i, z) + s * (half(i) - 1), 4.5, z + (s > 0 ? 8 : 0)); lamp.push(p.x, p.y, p.z, 1); }
  for (let i = 0; i < COLS; i++) for (let j = -3; j < 10; j++) { const z = -(j * LONG) - (i % 2 ? LONG / 2 : 0) + 40 - LONG / 2; if (z < TO || z > FROM) continue; for (let u = 14; u < WIDE - 8; u += 21) if (i !== RIVER) { const p = spot(i * WIDE + u, 4.5, z); lamp.push(p.x, p.y, p.z, 0.8); } }
  for (let z = FROM - 40; z > TO; z -= 19) for (const s of [-1, 1]) { const p = spot(riverAt(z) + s * (RIVER_HALF + 3), 4.5, z); lamp.push(p.x, p.y, p.z, 1.2); }
  const N = FAST ? 5000 : 16000; for (let k = 0; k < N; k++) { const i = rnd() < 0.24 ? BOULEVARD : Math.floor(rnd() * COLS); walk.push(i, rnd() * 2660, (rnd() * 2 - 1) * (half(i) - 1.5), (0.9 + rnd() * 1.1) * (rnd() < 0.6 ? 1 : -1)); }
  const frag = `varying float a; varying vec3 vC; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vC * a * (smoothstep(1., .0, d) * .45 + smoothstep(.42, .12, d)), 1.); }`;
  const make = (data: number[], body: string, size: string, keep = false) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(data.length / 4 * 3), 3)); g.setAttribute('q', new THREE.BufferAttribute(new Float32Array(data), 4));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: uniforms(), transparent: true, depthWrite: false, ...(keep ? { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor } : { blending: THREE.AdditiveBlending }), ...paints(keep), fragmentShader: keep ? 'layout(location = 0) out vec4 oA; layout(location = 1) out vec4 oB; ' + frag.replace('gl_FragColor = vec4(', 'oB = vec4(0.); oA = vec4(.7 * sqrt(').replace('smoothstep(.42, .12, d)), 1.)', 'smoothstep(.42, .12, d))), 0.)') : frag,
      vertexShader: `attribute vec4 q; uniform float uTime, uPx; uniform vec3 uHeartAt; varying float a; varying vec3 vC; const float RAD = ${R.toFixed(1)}, AXIS = ${AXIS.toFixed(1)}; void main() { vec3 p; ${body} vec4 v = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; float s = ${size} * uPx / -v.z; gl_PointSize = clamp(s, 1.6, 40.); a *= min(s * s / 2.56, 1.) * exp(-pow(-v.z * .00085, 1.1)); }` })); m.frustumCulled = false; m.renderOrder = 4; return m; };
  const near: number[] = [], away: number[] = []; for (let i = 0; i < lamp.length; i += 4) (Math.hypot(lamp[i], lamp[i + 1], lamp[i + 2]) < live ? near : away).push(...lamp.slice(i, i + 4));
  const one = (l: number[], keep: boolean) => make(l, 'p = q.xyz; a = 1.5 * q.w; vC = vec3(1., .56, .24);', '1.5', keep);
  return [one(near, false), away.length ? one(away, true) : null,
    make(walk, `float z = ${(FROM - 30).toFixed(1)} - mod(q.y + uTime * q.w, 2660.), u = q.x * ${WIDE.toFixed(3)} + (q.x < .5 ? 0. : 15. * cos(z * ${(Math.PI * 2 / LONG).toFixed(6)} + q.x * 3.14159265)) + q.z, w = u / RAD, h = RAD - .9 - .1 * abs(sin(uTime * 6. + q.y)); p = vec3(sin(w) * h, AXIS - cos(w) * h, z); a = .95; vC = mix(vec3(1., .50, .18), vec3(1., .26, .12), fract(q.y * 7.));`, '.62')];
}

// --- the crowd: the couriers themselves, their walk written into a picture that the graphics chip can read ----------
interface Walker { geo: THREE.InstancedBufferGeometry; mesh: THREE.Mesh; go: THREE.InstancedBufferAttribute }
async function walkers(build: typeof COURIER, room: number[]): Promise<Walker[]> {
  return (await bodies(build)).slice(1).map((k, L) => {
    const geo = new THREE.InstancedBufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(k.at, 4)); geo.setAttribute('tint', new THREE.BufferAttribute(k.col, 4, true)); geo.setIndex(k.index);
    const go = new THREE.InstancedBufferAttribute(new Float32Array(room[L] * 4), 4); go.setUsage(THREE.DynamicDrawUsage); geo.setAttribute('go', go); geo.instanceCount = 0;
    const mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: { ...uniforms(), uPos: { value: k.pos }, uNor: { value: k.nor } }, side: THREE.DoubleSide,
      vertexShader: `attribute vec4 tint, go; uniform sampler2D uPos, uNor, uPaths; uniform float uTime; varying vec3 vP, vN, vC; varying float vK; flat varying float vS;
        vec4 at(sampler2D t, float f) { int i = int(f) * ${k.n} + gl_VertexID; return texelFetch(t, ivec2(i % ${k.W}, i / ${k.W}), 0); }
        void main() { vec3 p, n; mat3 M; vec3 o; vS = fract(go.w);
          if (go.w < 0.) { p = at(uPos, ${FRAMES}.).xyz; n = at(uNor, ${FRAMES}.).xyz; float c = cos(go.z), s = sin(go.z); M = mat3(c, 0., -s, 0., 1., 0., s, 0., c); o = vec3(go.x, 0., go.y); p.x += .012 * p.y * sin(uTime * .9 + vS * 30.); } // someone standing at the rail
          else { float s = fract(go.x + uTime * go.z), x = s * 1023., i = floor(x); vec3 a = texelFetch(uPaths, ivec2(int(i), 0), 0).xyz, b = texelFetch(uPaths, ivec2(min(int(i) + 1, 1023), 0), 0).xyz, f = normalize(b - a) * sign(go.z), r = normalize(cross(vec3(0., 1., 0.), f));
            M = mat3(r, cross(f, r), f); o = mix(a, b, x - i) + r * go.y; float step_ = fract((go.x + uTime * abs(go.z)) * ${(WALK.getLength() / (build.walk * 0.9)).toFixed(2)} + vS * 7.) * ${FRAMES}.; ${L < 2 ? `float w = fract(step_), n0 = floor(step_), n1 = mod(n0 + 1., ${FRAMES}.); p = mix(at(uPos, n0).xyz, at(uPos, n1).xyz, w); n = mix(at(uNor, n0).xyz, at(uNor, n1).xyz, w);` : 'p = at(uPos, floor(step_)).xyz; n = at(uNor, floor(step_)).xyz;'} }
          p += n * step(abs(tint.a - .39), .02) * ${(k.size * 0.38).toFixed(4)}; vec3 w = o + M * p; vP = w; vN = M * n; vC = tint.rgb * tint.rgb; vK = tint.a; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,
      fragmentShader: `varying vec3 vP, vN, vC; varying float vK; flat varying float vS; ${COMMON}
        void main() { vec3 n = normalize(vN), c = vC; if (!gl_FrontFacing) n = -n; float grey = dot(c, vec3(.4, .4, .2));
          if (vK > .3 && vK < .5) { float h = fract(vS * 17.3); c = mix(c, grey * (h < .4 ? vec3(2.6, .5, .4) : h < .6 ? vec3(1.6, .75, 1.5) : h < .8 ? vec3(2.4, 1.4, .7) : vec3(2.0, 1.75, 1.4)), step(.25, h) * .85); }
          vec3 toH = normalize(uHeartAt - vP); float k = dot(n, toH), rim = pow(1. - max(dot(normalize(cameraPosition - vP), n), 0.), 3.);
          vec3 o = c * (vec3(1.7, .74, .36) * max(k * .85 + .15, 0.) * wave(vP) + mix(vec3(.10, .05, .055), vec3(.22, .11, .14), .5 + .5 * n.y) + vec3(.30, .14, .055)) + rim * max(k + .4, 0.) * vec3(.30, .11, .05);
          if (vK > .9) o = vec3(5., 2.4, .8); else if (vK > .7) o = vec3(.34, .12, .22); gl_FragColor = vec4(far(o, vP, 1.), 0.); }` }));
    mesh.frustumCulled = false; return { geo, mesh, go };
  });
}

/** Things on the terrace you walk round: x, z, radius. */
const ROUND_IT: [number, number, number][] = [[-7.4, -8.6, 0.95], [7.4, -8.6, 0.95], [12.8, -3.2, 0.9], [3.4, -10, 0.5], [-12.2, -3.2, 1.45], [-11.5, -7.9, 0.2], [11.5, -7.9, 0.2], [-6.6, -1.5, 0.2], [6.6, -1.5, 0.2], [-15, -1.4, 0.5], [15, -1.2, 0.5], [3.6, -0.9, 0.45], [-3.6, -0.9, 0.45], [9.6, -0.4, 0.45]];
/** Neighbours enjoying the evening: x, z, the way they face. */
const NEIGHBOURS: [number, number, number][] = [[-9.7, -8.95, 3.3], [-10.4, -8.6, 2.6], [5.3, -10.55, 3.0], [-12.9, -5.0, 0.2], [-11.6, -5.0, -0.3], [13.7, -6.6, 2.5], [9.6, -8.9, 3.4]];
const front = (x: number) => 12.5 - 6 * (Math.abs(x) / 17) ** 2.4;

export async function loadCity(renderer: THREE.WebGLRenderer) {
  const [[data, raw], terrace] = await Promise.all([fetchPlace('city'), fetchPlace('terrace')]), group = new THREE.Group(); group.visible = false;
  const info = data.info as Info, spots = data.spots as Record<string, number[]>;
  const KIND: Record<string, number> = { window: 1, glow: 2, face: 3, leaf: 4, brass: 5, paint: 6, stone: 7, pave: 8, iron: 9, wood: 9, cloth: 9 };
  // each piece at each level of detail becomes one mesh, whatever it is made of
  const pieces = new Map<string, THREE.BufferGeometry>();
  for (const key in spots) {
    const parts = data.meshes.filter((m) => m.name.startsWith(key + '@')).map((m) => ({ k: KIND[m.name.split('@')[1]] ?? 0, g: shape(m, raw).g })), n = parts.reduce((s, p) => s + p.g.attributes.position.count, 0);
    const pos = new Float32Array(n * 3), nor = new Int8Array(n * 4), tint = new Uint8Array(n * 4), glow = new Uint8Array(n * 4), kind = new Uint8Array(n), uv = new Float32Array(n * 2), index: number[] = []; let o = 0; const at = spots[key];
    for (const { k, g } of parts) {
      const A = g.attributes, c = A.position.count; nor.set(A.normal.array as Int8Array, o * 4); tint.set(A.tint.array as Uint8Array, o * 4); if (A.uv) uv.set(key.startsWith('rib') ? (A.uv.array as Float32Array).map((q) => q * 3) : (A.uv.array as Float32Array), o * 2);
      for (let i = 0; i < c; i++) { const q = o + i; for (let a = 0; a < 3; a++) { pos[q * 3 + a] = A.position.array[i * 3 + a] - at[a]; glow[q * 4 + a] = Math.min(Math.sqrt(Math.max(A.town.array[i * 3 + a], 0) / 1.6), 1) * 255; } glow[q * 4 + 3] = Math.max(Math.min(Math.max(A.heart.array[i * 3 + 1], 0), 1) * 255, /pier|rib|span/.test(key) ? 150 : 0); kind[q] = k; }
      const I = g.index!.array; for (let i = 0; i < I.length; i++) index.push(I[i] + o); o += c;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true)); g.setAttribute('tint', new THREE.BufferAttribute(tint, 4, true)); g.setAttribute('glow', new THREE.BufferAttribute(glow, 4, true)); g.setAttribute('kind', new THREE.BufferAttribute(kind, 1)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(index); pieces.set(key, g);
    await rest();
  }
  shared.uTile.value = tile('tissue'); shared.uStone.value = tile('stones'); shared.uRender.value = tile('render'); shared.uSlate.value = tile('slates');
  const things = plan(info); await rest(); shared.uChart.value = chart(things, info); await rest();
  // the two high roads, as pictures the vertex shader can look positions up in
  const paths = new Float32Array(1024 * 2 * 4), v = new THREE.Vector3(), w = new THREE.Vector3(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3();
  [WALK, LINE].forEach((c, r) => { c.arcLengthDivisions = 2000; c.getSpacedPoints(1023).forEach((p, i) => p.toArray(paths, (r * 1024 + i) * 4)); });
  shared.uPaths.value = new THREE.DataTexture(paths, 1024, 2, THREE.RGBAFormat, THREE.FloatType); shared.uPaths.value.needsUpdate = true;

  const LIVE = FAST ? 300 : Infinity, away = FAST ? new Faraway(1792, new THREE.Vector3(0, 2.4, -6), `vec3(0., ${AXIS.toFixed(1)}, ${HEART.z.toFixed(1)})`) : null; if (away) group.add(away.quad);
  let count = 0;
  const still = (key: string, ms: THREE.Matrix4[], seeds: number[], side: number) => { if (!ms.length) return; const g = pieces.get(key)!.clone(), m = new THREE.InstancedMesh(g, kitMaterial('still', side >= 0), ms.length); ms.forEach((q, i) => m.setMatrixAt(i, q)); g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(new Float32Array(seeds), 1)); m.computeBoundingSphere(); m.name = key; if (side >= 0) { m.userData.side = side; away!.scene.add(m); } else { group.add(m); m.renderOrder = 2; const first = new THREE.InstancedMesh(g, FIRST, ms.length); first.instanceMatrix = m.instanceMatrix; first.boundingSphere = m.boundingSphere; first.name = 'first'; first.renderOrder = 1; group.add(first); } count += ms.length; };
  const NEAR = FAST ? 60 : 190, MID = FAST ? 125 : 720, eye = new THREE.Vector3(0, 2, 0);
  const sets = new Map<string, { ms: THREE.Matrix4[]; seeds: number[] }>(), stand = (name: string, m: THREE.Matrix4, at: THREE.Vector3, seed: number, reach = 1) => {
    const D = at.distanceTo(eye), d = D / reach, far = D > LIVE + (reach > 1.5 ? 40 : 0), L = d < NEAR ? 0 : d < MID || (far && d < 720) || (FAST && reach > 1.5) ? 1 : 2, // a painting costs the same however fine it is
      key = `${name}_${L}`, part = far ? 'far' + sideOf(S.subVectors(at, eye)) : FAST ? 'n' + Math.floor((Math.atan2(at.x, -at.z) / Math.PI + 1) * 3.999) : L < 2 ? '' : at.z > 40 ? 'b' : at.x > 0 ? 'r' : 'l', s = sets.get(key + '/' + part) ?? { ms: [], seeds: [] }; s.ms.push(m); s.seeds.push(seed); sets.set(key + '/' + part, s); };
  for (const k in things) for (const t of things[k]) {
    spot(t.u, 0, t.z, v); const a = t.u / R; Y.set(-Math.sin(a), Math.cos(a), 0); X.set(Math.cos(a), Math.sin(a), 0).multiplyScalar(Math.cos(t.turn)).addScaledVector(Z.set(0, 0, 1), Math.sin(t.turn)); Z.crossVectors(X, Y);
    M.makeBasis(X, Y, Z).scale(S.set(t.size, t.size * t.tall, t.size)).setPosition(v); stand(k, M.clone(), v, t.seed, k === 'spire' || k === 'stack' || k === 'hall' ? 1.7 : k === 'grove' ? 0.7 : 1);
  }
  for (const z of RINGS) for (let i = 0; i < 24; i++) { M.makeTranslation(0, AXIS, z).multiply(new THREE.Matrix4().makeRotationZ((i / 24) * Math.PI * 2)).multiply(new THREE.Matrix4().makeTranslation(0, -R, 0)); spot((i / 24) * ROUND, 0, z, v); stand('rib', M.clone(), v, 0.37 + i * 0.001, 1.6); }
  // high roads on their piers, and long bridges from wall to wall
  const road = (at: (s: number, out: THREE.Vector3) => void, length: number, up: THREE.Vector3, piers: boolean) => { const n = Math.floor(length / 24); for (let i = 0; i < n; i++) {
    at((i * 24) / length, v); at(((i + 1) * 24) / length, w); X.subVectors(w, v); const long = X.length(); X.normalize(); v.add(w).multiplyScalar(0.5); Z.crossVectors(X, up).normalize(); Y.crossVectors(Z, X); M.makeBasis(X, Y, Z).scale(S.set((long / 24) * 1.004, 1, 1)).setPosition(v); stand('span', M.clone(), v, 0.61);
    if (piers) { at((i * 24) / length, v); v.y -= 8.6; const foot = AXIS - Math.sqrt(R * R - v.x * v.x), h = v.y - foot; if (h > 4) { M.makeRotationY(Math.atan2(-X.z, X.x)).scale(S.set(1, h, 1)).setPosition(v.x, foot, v.z); stand('pier', M.clone(), v, 0.5); } } } };
  road((s, o) => WALK.getPointAt(Math.min(s, 1), o), WALK.getLength(), new THREE.Vector3(0, 1, 0), true); road((s, o) => LINE.getPointAt(Math.min(s, 1), o), LINE.getLength(), new THREE.Vector3(0, 1, 0), true);
  for (const [a1, a2, z, bow] of [[-1.25, 1.75, -610, 34], [-2.3, 0.95, -1010, 40], [1.2, -2.0, -1420, 44], [-1.0, 2.5, -1830, 40]]) { const p = spot(a1 * R, 20, z), q = spot(a2 * R, 20, z - 60), mid = p.clone().add(q).multiplyScalar(0.5), up = new THREE.Vector3(0, AXIS, mid.z).sub(mid).setZ(0).normalize(); if (up.y < 0) up.negate(); road((s, o) => { o.lerpVectors(p, q, s).addScaledVector(up, bow * 4 * s * (1 - s)); }, p.distanceTo(q), up, false); }
  for (const [k, s] of sets) { const [key, part] = k.split('/'); still(key, s.ms, s.seeds, part.startsWith('far') ? +part.slice(3) : -1); }
  await rest();

  // things that move by themselves
  const rnd = random(9);
  const moving = (key: string, way: Way, go: number[]) => { const g = pieces.get(key)!, b = new THREE.InstancedBufferGeometry(); for (const k in g.attributes) b.setAttribute(k, g.attributes[k]); b.setIndex(g.index); b.setAttribute('go', new THREE.InstancedBufferAttribute(new Float32Array(go), 4)); b.instanceCount = go.length / 4; const m = new THREE.Mesh(b, kitMaterial(way)); m.frustumCulled = false; group.add(m); };
  const many = (n: number, f: () => number[]) => Array.from({ length: n }, f).flat();
  moving(FAST ? 'ferry_1' : 'ferry_0', 'drift', [[330, 318, 7, 0.028], [470, 290, 6, 0.955], [250, 352, 6.5, 0.94], [600, 330, 7, 0.015]].flat());
  moving('ferry_1', 'drift', many(FAST ? 12 : 46, () => [rnd() * 2600, 110 + 210 * Math.sqrt(rnd()), 6 + rnd() * 5, rnd()])); moving('ferry_2', 'drift', many(FAST ? 55 : 260, () => [rnd() * 2600, 40 + 290 * Math.sqrt(rnd()), 6 + rnd() * 6, rnd()]));
  moving(FAST ? 'barge_2' : 'barge_1', 'river', many(FAST ? 30 : 54, () => [rnd() * 2600, (rnd() * 2 - 1) * 33, 2.5 + rnd() * 2.5, rnd()]));
  const L = LINE.getLength(); moving('tram_1', 'road', Array.from({ length: 6 }, (_, t) => Array.from({ length: 5 }, (_, c) => [t / 6 - (c * 11) / L * (t % 2 ? -1 : 1) + 1, t % 2 ? 2.4 : 2.4, (t % 2 ? -1 : 1) * 17 / L, 1.2 + t * 0.1])).flat(2));
  const [lamps, distant, lanterns] = lights(LIVE); group.add(ground(away ? 'river' : 'all'), heart(), lamps!, lanterns!); if (away) away.scene.add(ground('land'), ...heart(true).children, dusk(true), distant!); else group.add(dusk(false));

  group.traverse((o) => { if (!o.renderOrder) o.renderOrder = 3; }); // after the houses: they hide most of this

  // the terrace, and the tall house that carries it
  const stage = cutPlace(terrace[0] as Data, terrace[1] as ArrayBuffer); group.add(stage.group);
  const trunk = new THREE.LatheGeometry([[17.5, 0], [15.5, 6], [14, 30], [13.6, 62], [14.4, 74], [16.6, 80], [17.2, 84.2], [17.2, 84.21], [2, 84.4]].map(([a, b]) => new THREE.Vector2(a, b)), 48); { const n = trunk.attributes.position.count, P = trunk.attributes.position, uv = new Float32Array(n * 2); for (let i = 0; i < n; i++) { uv[i * 2] = trunk.attributes.uv.getX(i) * 26; uv[i * 2 + 1] = P.getY(i) > 84.205 ? -3 : (P.getY(i) - 1.5) / 4.2; } trunk.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); trunk.setAttribute('kind', new THREE.BufferAttribute(new Uint8Array(n).fill(3), 1)); trunk.setAttribute('tint', new THREE.BufferAttribute(new Uint8Array(n * 4).map((_, i) => [152, 92, 90, 255][i % 4]), 4, true)); trunk.setAttribute('glow', new THREE.BufferAttribute(new Uint8Array(n * 4).map((_, i) => (i % 4 === 3 ? 200 : 0)), 4, true)); }
  const house = new THREE.InstancedMesh(trunk, kitMaterial('still'), 1); house.setMatrixAt(0, M.makeTranslation(0, -DROP, 6)); trunk.setAttribute('aSeed', new THREE.InstancedBufferAttribute(new Float32Array([0.21]), 1)); house.frustumCulled = false; house.renderOrder = 2; group.add(house);

  // people: enough for a high street at rush hour
  const N = FAST ? 1200 : 2200, small = Math.round(N * 0.86), kinds = [{ w: await walkers(COURIER, [70, 420, small]), n: small }, { w: await walkers(GUARDIAN, [24, 90, N - small]), n: N - small }];
  const length = WALK.getLength(), crowd = kinds.map(({ w: W, n }, k) => { W.forEach((q) => { q.mesh.renderOrder = 3; group.add(q.mesh); }); return { W, all: Array.from({ length: n }, (_, i) => { const back = rnd() < 0.45, s = rnd() ** 1.7; return [s, (back ? -1 : 1) * 0 + (1.0 + rnd() * 4.6), ((back ? -1 : 1) * (0.95 + rnd() * 0.55)) / length, 0.001 + ((i * 0.618034 + k * 0.3) % 1) * 0.998]; }) }; });
  const p = new THREE.Vector3(), REACH = FAST ? [6, 26, 170] : [20, 95, 1500];
  const update = (eyes: THREE.Vector3, to?: THREE.Vector3) => { const t = air.time.value;
    crowd.forEach(({ W, all }, k) => { const n = [0, 0, 0]; const put = (L: number, q: number[]) => { while (L < 2 && n[L] * 4 >= W[L].go.array.length) L++; if (n[L] * 4 < W[L].go.array.length) (W[L].go.array as Float32Array).set(q, n[L]++ * 4); };
      NEIGHBOURS.forEach(([x, z, a], i) => { if (k === 0) put(Math.hypot(x - eyes.x, z - eyes.z) < REACH[0] * 1.8 ? 0 : 1, [x, z, a, -(0.1 + i * 0.127)]); });
      for (const q of all) { const s = (((q[0] + t * q[2]) % 1) + 1) % 1, i = Math.min(Math.round(s * 1023), 1023) * 4, d = p.fromArray(paths, i).distanceTo(eyes); if (d < REACH[2] && (!to || p.sub(eyes).dot(to) > d * 0.35 - 3)) put(d < REACH[0] ? 0 : d < REACH[1] ? 1 : 2, q); }
      W.forEach((q, L) => { q.geo.instanceCount = n[L]; q.go.needsUpdate = true; q.mesh.visible = n[L] > 0; }); }); };
  update(eye);
  /** Keeps feet off the furniture and behind the rail. */
  const keep = (q: THREE.Vector3) => { q.x = THREE.MathUtils.clamp(q.x, -16.1, 16.1); let y = Math.min(-q.z, front(q.x) - 0.85);
    for (const [x, z, r] of [...ROUND_IT, ...NEIGHBOURS.map(([a, b]) => [a, b, 0.3] as [number, number, number]), [0, 13.4, 13.55] as [number, number, number]]) { const dx = q.x - x, dy = y + z, d = Math.hypot(dx, dy) || 1, need = r + 0.28; if (d < need) { q.x = x + (dx / d) * need; y = -z + (dy / d) * need; } }
    q.x = THREE.MathUtils.clamp(q.x, -16.1, 16.1); q.z = -Math.min(Math.max(y, -0.6), front(q.x) - 0.7); };
  /** How much of the way from him to the camera is free of the house behind. */
  const clear = (a: THREE.Vector3, e: THREE.Vector3) => { const ex = e.x - a.x, ez = e.z - a.z, fx = a.x, fz = a.z - 13.4, ee = ex * ex + ez * ez, b = fx * ex + fz * ez, c = fx * fx + fz * fz - 13.7 ** 2, q = b * b - ee * c; return q > 0 && b < 0 && c > 0 ? THREE.MathUtils.clamp((-b - Math.sqrt(q)) / ee, 0.12, 1) : 1; };
  return { group, update(e: THREE.Vector3, to?: THREE.Vector3) { update(e, to); away?.update(renderer); }, away, keep, clear, count, detail: stage.detail, size(h: number) { shared.uPx.value = h; } };
}
export type City = Awaited<ReturnType<typeof loadCity>>;
