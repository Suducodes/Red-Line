import * as THREE from 'three';
import { AIR, FAST, air, beat, lighter } from './air.ts';
import { COURIER, GUARDIAN, Person } from './people.ts';
import { Bond } from './bond.ts';
import { Lens } from './lens.ts';
import { SOLID, bend, loadRide, loadStreet, loadTrain, mirror } from './street.ts';
import { Journey } from './ride.ts';
import { type City, loadCity } from './city.ts';
import { type Crowd, loadCrowd, streetPlan } from './crowd.ts';
import { type Lanes, loadLanes } from './lanes.ts';
import { loadCast } from './cast.ts';
import { Ink, paper, wide, write } from './ink.ts';
import { sound } from './sound.ts';
import { FirstShift } from './chapter.ts';
import { Bike } from './bike.ts';
import { Guide } from './map.ts';

const canvas = document.getElementById('view') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // lens.ts does the film curve and gamma itself
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.autoClear = false;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(42, 1, 0.12, 320), lens = new Lens(), him = new Person(GUARDIAN), her = new Person(COURIER);
const DARK = new THREE.Color(0.05, 0.016, 0.024), HAZE = new THREE.Color(0.50, 0.215, 0.150); scene.background = DARK;

const key = new THREE.DirectionalLight(new THREE.Color(1, 0.55, 0.32), 5);
key.castShadow = true;
key.shadow.mapSize.setScalar(FAST ? 1024 : 2048);
key.shadow.radius = 3.2;
key.shadow.bias = -0.0012;
key.shadow.normalBias = 0.012;
Object.assign(key.shadow.camera, { left: -2.5, right: 2.5, top: 2.5, bottom: -2.5, near: 1, far: 26 });
scene.add(key, key.target);
// a soft bounce from the camera's side, the way a film crew would light a face
const bounce = new THREE.DirectionalLight(new THREE.Color(1, 0.72, 0.56), 1);
scene.add(bounce, bounce.target);
const lampLight = new THREE.PointLight(new THREE.Color(1, 0.6, 0.3), 0, 9, 1.8);
scene.add(lampLight);

// the first thing you see is the city from above; the market, the street and the line follow while you listen
const street: Awaited<ReturnType<typeof loadStreet>> = { group: new THREE.Group(), detail() {}, lamps: [], height: () => 0, lightAt: () => [0.5, 0.2] };
const [cars, first_, cast] = await Promise.all([loadTrain(), loadCity(renderer), loadCast(), him.load(), her.load()]), bike = new Bike(), bikeIn = bike.load();
scene.add(street.group, him.root, her.root, bike.root, ...cars.map((c) => c.root));
him.settle(); her.settle();
const bond = new Bond(him, her);
him.root.position.set(-1.1, 0, -0.6); him.root.rotation.y = him.heading = 0.5;
let crowd: Crowd | undefined, lanes: Lanes | undefined;
/** Whom the crowd steps round: the two of them and, while a scene plays, the line of sight. */
const ahead = [0, 1, 2].map(() => new THREE.Vector3()), line = [0, 1, 2, 3, 4, 5, 6].map(() => new THREE.Vector3());
const minds = () => trip.where !== 'street' && trip.where !== 'lanes' ? [] : [him.root.position, her.root.position, ...(bike.on && bike.speed > 1 ? ahead.map((c, i) => c.copy(bike.root.position).addScaledVector(tmp2.set(Math.sin(bike.heading), 0, Math.cos(bike.heading)), 1 + (i + 1) * bike.speed * 0.32)) : []), ...(tale.view ? line.map((c, i) => c.lerpVectors(tale.view!.eye, tale.view!.at, i * 0.17)) : [])];

// drifting motes of protein, carried towards the heart
const N = 900, seed = new Float32Array(N * 3).map(() => Math.random());
const motes = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(seed, 3)), new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: air.time, uToHeart: air.toHeart, uHeartAt: air.heartAt, h: { value: 1 }, blow: { value: 0 }, uGust: air.gust },
  vertexShader: `uniform float uTime, h, blow, uGust; varying float a; varying vec3 vAt; void main() { vec3 s = position, b = vec3(22., 9., 34.); vec3 o = vec3(s.x * b.x, s.y * b.y, s.z * b.z - uTime * (.25 + .35 * s.y) + blow * (.7 + .6 * s.x)) + .35 * vec3(sin(uTime * .5 + s.y * 40.), sin(uTime * .37 + s.x * 40.), 0.);
    vec3 c = cameraPosition + vec3(0., 1.5, -10.); vec3 p = mod(o - c, b) - b * .5 + c; p.y = max(p.y, .1); vAt = p; vec4 v = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; gl_PointSize = clamp((.012 + .020 * fract(s.x * 91.)) * h / -v.z, 1., 26.); a = (1. + 2.5 * uGust) * smoothstep(.4, 1.6, -v.z) * (.5 + .5 * sin(uTime * (1. + s.z * 2.) + s.x * 50.)); }`,
  fragmentShader: `varying float a; varying vec3 vAt; ${AIR} void main() { float d = length(gl_PointCoord - .5) * 2.; float s = max(dot(normalize(vAt - cameraPosition), uToHeart), 0.); gl_FragColor = vec4(vec3(1., .55, .30) * (.10 + .9 * pow(s, 5.)) * a * smoothstep(1., .1, d) * .55, 1.); }` }));
motes.frustumCulled = false;
scene.add(motes);

// --- the place lights them: one look around from where they stand becomes their ambient light ---------------
const cube = new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
const probe = new THREE.CubeCamera(0.2, 300, cube), pmrem = new THREE.PMREMGenerator(renderer);
function lookAround(x = 0, y = 1.4, z = -4) {
  const shown = cars.map((c) => c.root.visible); cars.forEach((c) => (c.root.visible = false));
  him.root.visible = her.root.visible = motes.visible = false;
  probe.position.set(x, y, z);
  renderer.autoClear = true;
  probe.update(renderer, scene);
  renderer.autoClear = false;
  const seen = pmrem.fromCubemap(cube.texture).texture; cars.forEach((c, i) => (c.root.visible = shown[i]));
  him.root.visible = her.root.visible = motes.visible = true;
  return seen;
}

/** The great city as it stands round the terrace, kept as the sky over the market. */
const sky = new THREE.WebGLCubeRenderTarget(FAST ? 768 : 1024, { type: THREE.HalfFloatType }); let painted = false;
function paint() {
  if (painted || trip.where !== 'terrace') return; painted = true; city!.update(cam.position); // the far half of the city is itself a picture: it has to exist first
  const c = new THREE.CubeCamera(0.5, 3400, sky), hid = [him.root, her.root, motes, tale.group, ...Object.values(cast).map((q) => q.who.root)].map((o) => [o, o.visible] as const);
  hid.forEach(([o]) => (o.visible = false)); c.position.set(0, 46, -120); renderer.autoClear = true; c.update(renderer, scene); renderer.autoClear = false; hid.forEach(([o, v]) => (o.visible = v));
}

// --- wet street: the scene seen from under the ground ------------------------------------------------------
const wet = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 0 });
mirror.map.value = wet.texture;
const under = new THREE.PerspectiveCamera(), BIAS = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
function reflect() {
  const f = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), u = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), L = 0.02;
  under.position.set(cam.position.x, 2 * L - cam.position.y, cam.position.z);
  under.up.set(u.x, -u.y, u.z).negate();
  under.lookAt(under.position.x + f.x, under.position.y - f.y, under.position.z + f.z);
  under.updateMatrixWorld();
  under.projectionMatrix.copy(cam.projectionMatrix);
  under.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
  mirror.matrix.value.copy(BIAS).multiply(under.projectionMatrix).multiply(under.matrixWorldInverse);
  street.detail(cam.position, true); motes.visible = false; const people = !!crowd?.group.visible; if (FAST && crowd) crowd.group.visible = false;
  const auto = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false;
  renderer.setRenderTarget(wet); renderer.clear(); renderer.render(scene, under);
  renderer.shadowMap.autoUpdate = auto;
  street.detail(cam.position, false); motes.visible = true; if (crowd) crowd.group.visible = people;
}

let quality = 1, city: City | undefined;
const MOST = FAST ? 2_000_000 : 2_400_000; // pixels: a 4K screen costs no more than a laptop's
let full = 1, share = 0; // light look: how large the picture is drawn before it is brought to the screen, found by timing the graphics chip
function resize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(MOST / (innerWidth * innerHeight))) * quality * full);
  renderer.setSize(innerWidth, innerHeight, false);
  cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
  draw();
}
function draw() {
  if (FAST && !share) share = Math.min(Math.sqrt(620_000 / (canvas.width * canvas.height)), 1);
  const s = FAST ? share : 1, w = Math.round(canvas.width * s), h = Math.round(canvas.height * s);
  lens.resize(w, h, canvas.width, canvas.height); wet.setSize(w >> (FAST ? 2 : 1), h >> (FAST ? 2 : 1)); motes.material.uniforms.h.value = h * 1.3; city?.size(h);
}
/** Times one frame in twenty on the graphics chip itself, then trades sharpness for speed or back, seldom and in small steps. */
const clock = (() => {
  const gl = renderer.getContext() as WebGL2RenderingContext, X = FAST ? gl.getExtension('EXT_disjoint_timer_query_webgl2') : null; let q: WebGLQuery | null = null, open = false, n = 0, seen: number[] = [], calm = 0;
  return { on: !!X, ms: 0,
    start() { if (X && !q && ++n % 7 === 0) { q = gl.createQuery(); gl.beginQuery(X.TIME_ELAPSED_EXT, q!); open = true; } },
    stop() {
      if (open) { gl.endQuery(X.TIME_ELAPSED_EXT); open = false; return; } if (!q || !gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE)) return;
      if (!gl.getParameter(X.GPU_DISJOINT_EXT)) seen.push(gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6); gl.deleteQuery(q); q = null; if (seen.length < 7) return;
      const ms = (this.ms = seen.sort((a, b) => a - b)[5]); seen = []; if (calm-- > 0) return;
      const px = canvas.width * canvas.height, most = Math.min(1, Math.sqrt(1_900_000 / px)), least = Math.min(most, Math.sqrt(350_000 / px));
      const to = THREE.MathUtils.clamp(ms > 14.4 ? share * 0.88 : ms < 11.8 ? share * 1.07 : share, least, most);
      if (Math.abs(to - share) > 0.012) { share = to; redraw = true; calm = ms > 14.4 ? 0 : 2; }
      else if (ms > 15.6 && full === 1) { full = 0.86; share = Math.min(share / full, 1); dirty = true; calm = 3; } // a chip that is held back (battery, heat): a slightly smaller picture, before anything stutters
      else if (ms < 9 && full < 1) { share *= full; full = 1; dirty = true; calm = 6; }
    } };
})();
let redraw = false, paused = false, started = false;
let dirty = false;
addEventListener('resize', () => { dirty = true; });
resize();

// --- hands on -------------------------------------------------------------------------------------------------
const held = new Set<string>(), orbit = { yaw: 0.5, pitch: 0.12, dist: 1 }, want = { yaw: 0.5, pitch: 0.12 };
let taken = true, idle = 0;
addEventListener('keydown', (e) => { if (e.ctrlKey || e.metaKey) return; sound.wake(); if (/^(Digit|Numpad)[1-3]$/.test(e.code)) tale.pick(+e.code.slice(-1) - 1); if (e.code === 'KeyN' && !e.repeat) sound.toggle(); if (/^(KeyE|Space|Enter)$/.test(e.code) && !e.repeat && (e.code === 'KeyE' || tale.busy) && tale.press(e.code)) { e.preventDefault(); return; } if (e.code === 'KeyM' && !e.repeat) chart.toggle(); if (e.code === 'KeyE' && !e.repeat && bike.on) { bike.leave(him, her, keepOut); return; } held.add(e.code); if (e.code === 'KeyC' && !e.repeat) crew = !crew; if (e.code === 'KeyE' && !e.repeat && trip.riding && !trip.seated) sit(); else if (e.code === 'KeyE' && !e.repeat && him.speed < 0.3 && !bond.busy) { take(); bond.start('pat'); } if (/^(Arrow|Key[WASD])/.test(e.code)) { take(); e.preventDefault(); } });
addEventListener('keyup', (e) => held.delete(e.code));
addEventListener('blur', () => held.clear());
canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); take(); sound.wake(); if (tale.busy) tale.press('Space'); });
canvas.addEventListener('pointermove', (e) => { if (!(e.buttons & 1)) return; glide = null; want.yaw -= e.movementX * 0.0045; want.pitch = THREE.MathUtils.clamp(want.pitch + e.movementY * 0.0035, -0.16, 1.0); idle = 0; });
canvas.addEventListener('wheel', (e) => { orbit.dist = THREE.MathUtils.clamp(orbit.dist * Math.exp(e.deltaY * 0.0008), 0.5, 1.9); }, { passive: true });
const at = new THREE.Vector3(), eye = new THREE.Vector3(), aim = new THREE.Vector3(), tmp = new THREE.Vector3();
function take() { if (taken) return; taken = true; const d = tmp.subVectors(cam.position, him.root.position); want.yaw = orbit.yaw = Math.atan2(d.x, d.z); want.pitch = orbit.pitch = 0.14; }

function onStreet(p: THREE.Vector3) {
  for (const [sx, sz, sr] of SOLID) { const dx = p.x - sx, dz = p.z - sz, d = Math.hypot(dx, dz), R = sr + 0.28; if (d < R) { p.x = sx + (dx / d) * R; p.z = sz + (dz / d) * R; } }
  const b = bend(p.z); p.x = THREE.MathUtils.clamp(p.x, b - 6.8, b + 6.8); p.z = THREE.MathUtils.clamp(p.z, -40, 15.6);
}
const trip = new Journey(cars, him, her, street, onStreet), keepOut = trip.keep, ink = new Ink(), chart = new Guide(ink.page); scene.add(chart.arrows); trip.rolling = () => (bike.on ? Math.abs(bike.speed) : 0);
chart.know('street', () => ({ x0: -12, x1: 12, z0: -42, z1: 18, edge: (x, z) => Math.max(Math.abs(x - bend(z)) - 6.8, z - 15.6, -40 - z, ...SOLID.map(([sx, sz, sr]) => sr - Math.hypot(x - sx, z - sz))), signs: [{ x: 5.05, z: -14.75, name: 'Station' }] }));
/** Moves someone along the way they face, round anything solid. */
function stride(who: Person, dt: number) {
  const p = who.root.position, r = who.root.rotation.y;
  p.x += Math.sin(r) * who.speed * dt; p.z += Math.cos(r) * who.speed * dt;
  keepOut(p); if (trip.where === 'lanes') { bike.keep(p); keepOut(p); }
}
function walk(dt: number) {
  const x = +(held.has('KeyD') || held.has('ArrowRight')) - +(held.has('KeyA') || held.has('ArrowLeft')), z = +(held.has('KeyS') || held.has('ArrowDown')) - +(held.has('KeyW') || held.has('ArrowUp'));
  if (bike.on) { idle += 0; bike.drive(dt, { gas: tale.busy ? 0 : -z, turn: tale.busy ? 0 : x, boost: held.has('ShiftLeft') || held.has('ShiftRight') }, trip, him, her); return; }
  const run = held.has('ShiftLeft') || held.has('ShiftRight'); let go = !tale.busy && (x || z) ? (run ? 3.6 : 1.65) : 0; const M = tale.busy ? tale.mark : null;
  if (go && trip.seated) stand();
  if (go) him.heading = orbit.yaw + Math.atan2(x, z);
  if (M) { const p = him.root.position, dx = M.at.x - p.x, dz = M.at.z - p.z, d = Math.hypot(dx, dz); if (d > (him.speed > 0.2 ? 0.06 : 0.16)) { go = Math.min(1.7, 0.35 + d * 2.4); him.heading = Math.atan2(dx, dz); } else him.heading = M.face; } // his place in the scene
  him.speed += (go - him.speed) * (1 - Math.exp(-(go ? 12 : 14) * dt));
  if (him.speed < 0.01) him.speed = 0;
  if (trip.seated) return settleIn(dt);
  stride(him, dt);
  if (go) idle = 0;
  const r = him.root.rotation.y;
  if (go && !tale.busy && z <= 0 && idle === 0) want.yaw += Math.atan2(Math.sin(r + Math.PI - want.yaw), Math.cos(r + Math.PI - want.yaw)) * (1 - Math.exp(-0.5 * dt)) * Math.abs(x);
  guide(dt);
}

// She knows the way: beside him and half a step ahead, on whichever side she already is.
let side = 1, coming = false;
function guide(dt: number) {
  const p = him.root.position, h = her.root.position, a = him.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a);
  const across = (h.x - p.x) * fz - (h.z - p.z) * fx; // which side of him she is on
  if (Math.abs(across) > 0.35) side = Math.sign(across);
  // a wall or a lamp in her way: change to his other side
  const indoors = trip.where !== 'street', free = (s: number) => { if (indoors) return trip.free(p.x + fz * s * 0.9 + fx * 0.2, p.z - fx * s * 0.9 + fz * 0.2); const x = p.x + fz * s * 1.05 + fx * 0.9, z = p.z - fx * s * 1.05 + fz * 0.9; return Math.abs(x - bend(z)) < 6.6 && SOLID.every(([sx, sz, sr]) => Math.hypot(x - sx, z - sz) > sr + 0.35); };
  if (him.speed > 0.2 && !free(side) && free(-side)) side = -side;
  const moving = him.speed > 0.2, ahead = moving ? 0.35 : 0.2;
  // in a narrow carriage she walks ahead or behind instead of beside him, and she uses the door
  let gx = p.x + fz * side * 1.05 + fx * ahead, gz = p.z - fx * side * 1.05 + fz * ahead;
  if (indoors && !free(side)) { const s = Math.sign((h.x - p.x) * fx + (h.z - p.z) * fz) || 1, k = trip.free(p.x + fx * s * 0.85, p.z + fz * s * 0.85) ? s : -s; gx = p.x + fx * k * 0.85; gz = p.z + fz * k * 0.85; }
  const through = trip.way(h, p, tmp2); if (through) { gx = tmp2.x; gz = tmp2.z; }
  const tx = bond.going ? bond.goal.x : gx, tz = bond.going ? bond.goal.z : gz, dx = tx - h.x, dz = tz - h.z, d = Math.hypot(dx, dz), apart = Math.hypot(h.x - p.x, h.z - p.z);
  // while he stands still she only comes over if he has really left her behind
  coming = through ? true : bond.still ? false : bond.going ? d > (coming ? 0.04 : 0.14) : coming ? d > (moving ? 0.12 : 0.3) && (moving || apart > 1.3) : moving ? d > 0.45 : apart > 2.1;
  const go = coming ? Math.min(him.speed + (d - (bond.going ? 0 : 0.1)) * 3, bond.going ? 3.4 : indoors ? 2.4 + him.speed : 4.6) : 0;
  if (coming) { const lead = Math.min(him.speed * 0.45, 1.2) / (1 + d); her.heading = Math.atan2(dx + fx * lead, dz + fz * lead); }
  her.speed += (Math.max(go, 0) - her.speed) * (1 - Math.exp(-(go ? 7 : 9) * dt));
  if (!coming && (bond.going || bond.still)) her.heading = bond.face;
  else if (!coming && !moving && taken) her.heading = Math.atan2(p.x - h.x + fx * 0.9, p.z - h.z + fz * 0.9); // half to him, half to what he sees
  if (her.speed < 0.01) her.speed = 0;
  stride(her, dt);
  // two people never share one spot: she makes room, and if a wall stops her, he does
  for (const [who, other] of [[h, p], [p, h]]) {
    const gx = who.x - other.x, gz = who.z - other.z, gap = Math.max(Math.hypot(gx, gz), 1e-3), need = who === h ? 0.70 : 0.60;
    if (gap < need) { const k = ((need - gap) / gap) * (1 - Math.exp(-25 * dt)); who.x += gx * k; who.z += gz * k; keepOut(who); }
  }
}

const tmp2 = new THREE.Vector3();
/** Down on the nearest bench, she beside him. */
let bench = 1;
function sit() {
  const l = trip.lead.worldToLocal(tmp.copy(him.root.position)), f = -l.z; if (Math.abs(f) < 1.0 || f > 4.5) l.z = -Math.sign(f || 1) * (Math.abs(f) < 1 ? 1.5 : 3.9);
  bench = Math.sin(orbit.yaw - Math.atan2(trip.lead.matrixWorld.elements[8], trip.lead.matrixWorld.elements[10])) > 0 ? -1 : 1; // on the far side, so you see their faces and the window behind them
  seatAt.set(bench * 0.93, 0, THREE.MathUtils.clamp(l.z, -4.0, 4.0)); herSeat = Math.abs(l.z) > 3.2 ? -Math.sign(l.z) * 0.72 : Math.abs(l.z) < 1.9 ? Math.sign(l.z) * 0.72 : 0.72;
  glide = Math.atan2(-bench * 0.8, herSeat > 0 ? 0.6 : -0.6);
  trip.seated = true; him.sit = her.sit = 1; him.speed = her.speed = 0;
}
function stand() { glide = 0; trip.seated = false; him.sit = her.sit = 0; keepOut(him.root.position); keepOut(her.root.position); }
const seatAt = new THREE.Vector3(); let herSeat = 0.72;
function settleIn(dt: number) {
  const turn = Math.atan2(trip.lead.matrixWorld.elements[8], trip.lead.matrixWorld.elements[10]), k = 1 - Math.exp(-5 * dt);
  for (const [who, dz] of [[him, 0], [her, herSeat]] as const) { tmp.set(seatAt.x, 0, seatAt.z + dz).applyMatrix4(trip.lead.matrixWorld); const p = who.root.position; p.x += (tmp.x - p.x) * k; p.z += (tmp.z - p.z) * k; who.heading = turn - bench * Math.PI / 2; who.speed = 0; }
}
trip.moved = (face) => { if (bike.on) { bike.on = false; bike.speed = 0; for (const q of [him, her]) { q.sit = q.astride = 0; q.seat = 0.47; q.root.rotation.x = q.root.rotation.z = 0; } bike.root.position.y = lanes?.height(bike.root.position.x, bike.root.position.z) ?? 0; } orbit.yaw = want.yaw = face + Math.PI; orbit.pitch = want.pitch = 0.10; at.copy(him.root.position).setY(him.root.position.y + 1.56); idle = 0; snap = true; };
let glide: number | null = null, was = false; // where the camera turns to by itself when they step into the train
let snap = false, crew = false, watching = 0;

let stood = 0, shot = 0, look = 0, open = 1;
const shotAt = new THREE.Vector3(), shotEye = new THREE.Vector3(), glance = new THREE.Vector3(1, 1.3, 3);
function frame(dt: number) {
  shot += dt; idle += dt;
  const p = him.root.position;
  if (bike.on && idle > 0.9 && Math.abs(bike.speed) > 0.5) { const to = bike.heading + Math.PI - want.yaw + bike.turning * 0.12; want.yaw += Math.atan2(Math.sin(to), Math.cos(to)) * (1 - Math.exp(-(bike.speed < 0 ? 0 : 2.6) * dt)); want.pitch += (0.15 - want.pitch) * (1 - Math.exp(-1.5 * dt)); }
  {
    const aboard = trip.aboard, m = trip.lead.matrixWorld.elements;
    if (aboard !== was) { was = aboard; glide = aboard ? 0 : null; }
    if (glide !== null) { const to = Math.atan2(m[8], m[10]) + glide - want.yaw, off = Math.atan2(Math.sin(to), Math.cos(to)), k = 1 - Math.exp(-3 * dt); want.yaw += off * k; want.pitch += (0.03 - want.pitch) * k; if (Math.abs(off) < 0.01) glide = null; }
    orbit.yaw += Math.atan2(Math.sin(want.yaw - orbit.yaw), Math.cos(want.yaw - orbit.yaw)) * (1 - Math.exp(-26 * dt)); orbit.pitch += (want.pitch - orbit.pitch) * (1 - Math.exp(-26 * dt));
    const d = (trip.where === 'terrace' ? 5.2 : bike.on ? 5.0 + 0.03 * bike.speed : trip.where === 'lanes' ? 4.7 : 4.4) * orbit.dist, c = Math.cos(orbit.pitch);
    const inside = trip.where !== 'street'; aim.set(p.x, trip.height(p.x, p.z) + (trip.seated ? 1.12 : bike.on ? 1.45 : trip.riding ? 1.70 : 1.56), p.z); if (aboard && !trip.seated) { aim.x += Math.cos(orbit.yaw) * 0.42; aim.z -= Math.sin(orbit.yaw) * 0.42; } at.lerp(aim, snap ? 1 : 1 - Math.exp(-(bike.on ? 22 : 16) * dt));
    eye.set(at.x + Math.sin(orbit.yaw) * d * c, Math.max(at.y + Math.sin(orbit.pitch) * d + 0.1, trip.height(p.x, p.z) + 0.3), at.z + Math.cos(orbit.yaw) * d * c);
    if (trip.where === 'lanes') eye.y = Math.max(eye.y, trip.height(eye.x, eye.z) + (bike.on ? 1.35 : 0.6)); // the hill behind him must not lift the road into the picture
    // nothing may stand between you and him: come closer until the view is clear
    let clear = 1; const ex = eye.x - at.x, ez = eye.z - at.z, ee = ex * ex + ez * ez;
    for (const [sx, sz, sr] of SOLID) {
      if (sr < 1 || trip.where === 'terrace' || trip.where === 'lanes' || (inside && (trip.riding || sr < 4))) continue;
      const R = sr > 3 ? sr * 0.86 : sr, fx = at.x - sx, fz = at.z - sz, b = fx * ex + fz * ez, c2 = fx * fx + fz * fz - R * R, q = b * b - ee * c2;
      if (q > 0 && b < 0) clear = Math.min(clear, Math.max(c2 > 0 ? (-b - Math.sqrt(q)) / ee : 0.3, 0.3));
    }
    if (!inside && at.z < 14.5 && eye.z > 14.6 && Math.abs(eye.x + 1.2) < 3.5) clear = Math.min(clear, Math.max((14.6 - at.z) / ez, 0.3)); // the house with the stairs
    if (trip.outOfStreet) clear = 1;
    if (inside) clear = Math.min(clear, trip.clear(at, eye));
    if (snap) { open = clear; snap = false; cam.position.copy(eye).sub(at).multiplyScalar(open).add(at); }
    open += (clear - open) * (1 - Math.exp(-(clear < open ? 16 : 2.5) * dt));
    eye.sub(at).multiplyScalar(open).add(at); if (!inside) eye.y += (1 - open) * 0.5;
    cam.position.lerp(eye, 1 - Math.exp(-34 * dt)); cam.fov += ((trip.riding ? 62 : trip.where === 'terrace' ? 60 : trip.where === 'lanes' ? 56 : 46) + (bike.on ? 11 * Math.min(Math.abs(bike.speed) / 16, 1) ** 1.5 : 5 * Math.min(him.speed / 3.7, 1)) - cam.fov) * (1 - Math.exp(-3 * dt));
  }
  // now and then the ride is seen from outside: by itself while you only watch, or with C
  watching = trip.riding && taken && (crew || (trip.inHeart && idle > 7 && !held.size)) ? 1 : 0;
  const V = tale.view; if (V) { shotAt.lerp(V.at, V.cut ? 1 : 1 - Math.exp(-5 * dt)); shotEye.lerp(V.eye, V.cut ? 1 : 1 - Math.exp(-5 * dt)); cam.position.copy(shotEye); V.cut = false; cam.fov = V.fov; cam.lookAt(shotAt); snap = true; at.copy(aim); }
  else if (watching) { trip.outsideShot(shot, cam.position, eye); cam.fov = 46; cam.lookAt(eye); snap = true; } else cam.lookAt(at);
  cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  lens.focus = V ? cam.position.distanceTo(V.at) : watching ? 24 : cam.position.distanceTo(tmp.set(p.x, p.y + 1.7, p.z)); lens.dark = trip.dark; lens.shafts = trip.mood.shafts; lens.soft = trip.where === 'terrace' || trip.where === 'lanes' ? 0.12 : FAST ? 0 : 0.3; lens.plain = trip.where === 'terrace' ? 1 : trip.where === 'lanes' ? 0.75 : 0;

  if (trip.where === 'lanes') { const c = V ? (Math.hypot(V.at.x - p.x, V.at.z - p.z) < 12 ? p : V.eye) : p; air.roll.value.set(c.x, V && c !== p ? c.y - 3 : p.y, 1 / 190); } else air.roll.value.z = 0;
  // he keeps watch: you, the street, and always back to her. The smile is only ever for her
  if ((look -= dt) < 0) { look = 1.6 + Math.random() * 2.6; const a = him.root.rotation.y + (Math.random() - 0.5) * 2.2; glance.set(p.x + Math.sin(a) * 5, p.y + 0.6 + Math.random() * 2, p.z + Math.cos(a) * 5); }
  const atYou = him.speed < 0.1 && Math.sin(shot * 0.7) > 0.1;
  if (him.speed > 0.1 || (bike.on && bike.speed > 0.5)) him.look.set(p.x + Math.sin(him.heading - bike.turning * 0.25) * 6, p.y + 1.8, p.z + Math.cos(him.heading - bike.turning * 0.25) * 6); else him.look.copy(atYou ? cam.position : glance);
  const g = her.root.position, away = Math.hypot(g.x - p.x, g.z - p.z);
  stood = him.speed < 0.05 && !bike.on ? stood + dt : 0;
  him.fold = stood > 2.2 && !bond.busy ? 1 : 0; bond.indoors = trip.where !== 'street';
  const minding = him.speed > 0.1 ? away > 1.9 || Math.sin(shot * 0.8) > 0.9 : stood > 1 && Math.sin(stood * 0.6 - 0.9) > 0.45 && !bike.on;
  if (minding) him.look.set(g.x, g.y + 0.88, g.z);
  him.mood = minding && him.speed < 0.1 ? 1 : 0;
  // she watches where they are going, and him when they stop
  const h = her.root.position;
  if ((her.speed > 0.1 || bike.on) && Math.sin(shot * 0.9) < 0.75) her.look.set(h.x + Math.sin(her.heading) * 6, h.y + 0.98, h.z + Math.cos(her.heading) * 6);
  else if (Math.sin(shot * 0.53 + 1) > -0.45) her.look.set(p.x, p.y + 1.85, p.z);
  else her.look.copy(air.heartAt.value);
  if (trip.riding && Math.sin(shot * 0.53 + 1) > -0.1) { const e = trip.lead.matrixWorld.elements, s = trip.seated ? -bench : side || 1; her.look.set(h.x + e[0] * 6 * s - e[8] * 4, h.y + 1.5, h.z + e[2] * 6 * s - e[10] * 4); } // there is so much to see
  bond.update(dt, stood, side, !tale.busy && !bike.on); tale.update(dt, air.time.value);
  const g2 = air.gust.value; motes.material.uniforms.blow.value += dt * 16 * g2;
  if (g2 > 0.01) cam.position.add(tmp.set(Math.sin(shot * 31) + Math.sin(shot * 47), Math.sin(shot * 39), 0).multiplyScalar(0.0035 * g2));
}

const nearLamp = (all: Lanes['lamps'], p: THREE.Vector3, k: number) => { let best = 1e9; for (const l of all) { const d = (l.p[0] - p.x) ** 2 + (l.p[2] - p.z) ** 2; if (d < best) { best = d; lampLight.position.set(l.p[0], l.p[1], l.p[2]); lampLight.intensity = l.e * k; } } };
function light() {
  const p = him.root.position, M = trip.mood;
  if (trip.where !== 'street') { // on the platform and in the train: light from outside, and the lamp overhead
    const car = trip.where === 'train', b = air.beam.value; key.target.position.set(p.x, p.y + 0.95, p.z); key.position.copy(key.target.position).addScaledVector(tmp.copy(air.toHeart.value).setY(Math.max(air.toHeart.value.y, 0.38)).normalize(), 12);
    key.color.setRGB(M.key[0], M.key[1], M.key[2]); key.intensity = M.power * (car ? 0.75 : 1) * (0.75 + 0.5 * M.pulse * beat(air.time.value));
    bounce.target.position.copy(key.target.position); bounce.position.copy(cam.position).add(tmp.set(1.6, 1.4, 0).applyQuaternion(cam.quaternion)); bounce.intensity = (trip.outOfStreet ? 1.2 : 2) + 0.6 * b.g; scene.environmentIntensity = M.env;
    if (car) { tmp.set(0, 2.72, THREE.MathUtils.clamp(trip.lead.worldToLocal(tmp2.copy(p)).z + 0.5, -3.6, 3.6)).applyMatrix4(trip.lead.matrixWorld); lampLight.position.copy(tmp); lampLight.intensity = 7; }
    else { lampLight.position.set(p.x + 1.5, p.y + 3.4, p.z); lampLight.intensity = trip.outOfStreet ? 0 : 9; if (trip.where === 'lanes') { const [, heart] = lanes!.lightAt(p.x, p.z); key.intensity *= THREE.MathUtils.clamp(heart / 0.25, 0.25, 1.1); nearLamp(lanes!.lamps, p, 0.3); } }
    air.lantern.value.copy(her.lamp); air.lanternPower.value = 0.36 + 0.03 * Math.sin(air.time.value * 11); return;
  }
  key.color.setRGB(1, 0.55, 0.32);
  const [town, heart] = street.lightAt(p.x, p.z);
  key.target.position.set(p.x, p.y + 0.95, p.z);
  // aimed a little higher than the real opening, so his shadow falls where you can see it
  key.position.copy(key.target.position).addScaledVector(tmp.set(-0.30, 0.42, -0.95).normalize(), 12);
  key.intensity = 6.0 * THREE.MathUtils.clamp(heart / 0.35, 0.18, 1.15) * (0.78 + 0.55 * beat(air.time.value - him.root.position.distanceTo(air.heartAt.value) / 95));
  bounce.target.position.copy(key.target.position);
  bounce.position.copy(cam.position).add(tmp.set(1.6, 1.4, 0).applyQuaternion(cam.quaternion));
  bounce.intensity = 2.0 + 0.9 * town;
  scene.environmentIntensity = THREE.MathUtils.clamp(0.75 + town * 1.1, 0.8, 1.7);
  nearLamp(street.lamps, p, 0.32);
  air.lantern.value.copy(her.lamp); air.lanternPower.value = 0.36 + 0.03 * Math.sin(air.time.value * 11) + 0.02 * Math.sin(air.time.value * 17);
}

let pace = 1 / 60, fixed = false, trial: { pace: number; quality: number; wait: number } | null = null;
const first: number[] = []; // the opening frames show whether this chip can carry the full look
let last = performance.now(), slow = 0, frames = 0, mark = last;
const stats = { fps: 0, quality: 1, calls: 0, tris: 0 };
function tick(dt: number) {
  // on a slow frame the world still moves its full distance, in small safe steps
  for (let n = Math.max(Math.ceil(dt / 0.034), 1), h = dt / n, i = 0; i < n; i++) {
    air.time.value += h;
    trip.update(h, carried);
    walk(h);
    him.update(h, air.time.value, trip.height); her.update(h, air.time.value, trip.height);
    frame(h);
  }
  const around = trip.where === 'lanes' ? lanes!.crowd : crowd; if (crowd) crowd.group.visible = !trip.outOfStreet && trip.where !== 'terrace' && trip.where !== 'lanes'; if (around?.group.visible) { around.update(dt, minds()); around.show(cam, tale.view ? undefined : trip.where === 'street' || trip.where === 'lanes' ? him.root.position : undefined); }
  light(); if (FAST) { turn = !turn; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = !turn; } // shadows and puddles take turns
  him.detail(cam.position.distanceTo(him.root.position)); her.detail(cam.position.distanceTo(her.root.position)); for (const c of Object.values(cast)) if (c.who.root.visible) c.who.detail(cam.position.distanceTo(c.who.root.position)); ink.update(dt, cam);
  renderer.info.reset(); clock.start();
  trip.detail(cam.position);
  if (trip.outOfStreet) { ride?.detail(cam.position); const e = envs.filter((e) => trip.y >= e.from).pop(); if (e) scene.environment = e.map; }
  else if (trip.where === 'terrace') { city!.detail(cam.position); city!.update(cam.position, cam.getWorldDirection(tmp)); }
  else if (trip.where === 'lanes') lanes!.detail(cam.position);
  else if (trip.where !== 'street') street.detail(cam.position, false); // no puddles up here
  else if (!FAST || turn) reflect(); // the puddles can live with half the frames
  chart.update(dt, trip.where, bike.on ? bike.root.position : him.root.position, bike.on ? bike.heading : him.root.rotation.y, orbit.yaw, bike.on ? bike.speed : him.speed, tale.goal, trip.height, !tale.busy && trip.dark < 0.5);
  // after a scene the camera turns to where the road goes on
  if (tale.busy) after = 0.25; else if (after > 0 && (after -= dt) <= 0 && trip.where === 'lanes' && !held.size) { const q = him.root.position, to = chart.route.pts.find((o) => Math.hypot(o.x - q.x, o.z - q.z) > 7); if (to) { want.yaw = orbit.yaw = Math.atan2(q.x - to.x, q.z - to.z); want.pitch = orbit.pitch = 0.14; } }
  lens.people = bike.on ? [bike.root.position, bike.root.position] : [him.root.position, her.root.position]; lens.girth = bike.on ? 2.4 : 0.55; lens.carriage = trip.riding ? trip.lead.matrixWorld : null;
  lens.render(renderer, scene, cam); clock.stop();
}
let turn = false, after = 0;
/** The camera rides along too. */
function carried(M: THREE.Matrix4, by: number) { at.applyMatrix4(M); cam.position.applyMatrix4(M); glance.applyMatrix4(M); orbit.yaw += by; want.yaw += by; }
let ride: Awaited<ReturnType<typeof loadRide>> | undefined; const around: Record<string, THREE.Texture> = {};
const envOf = (k: string, x: number, y: number, z: number) => (around[k] ??= lookAround(x, y, z));
/** What there is to see from a few points along the ride: every place lights its own things. */
const envs: { from: number; map: THREE.Texture }[] = [];
trip.changed = () => {
  const out = trip.outOfStreet, high = trip.where === 'terrace'; motes.visible = !out; if (trip.where === 'lanes') { scene.background = painted ? sky.texture : HAZE; scene.backgroundRotation.set(0, 0.45, 0); scene.backgroundIntensity = 1.25; } else { scene.background = DARK; scene.backgroundIntensity = 1; } cam.far = high ? 3400 : out ? 900 : 320; cam.near = high ? 0.25 : 0.12; 
  if (high) { scene.environment = envOf('terrace', 0, 2.2, -6); return; } if (trip.where === 'lanes') { scene.environment = envOf('lanes', 0, 5.5, -60); return; } if (!out) scene.environment = envOf('street', 0, 1.4, -4); if (!out || envs.length) return;
  const was = scene.environmentIntensity; scene.environmentIntensity = 0.25;
  for (const [from, y] of [[0, 72], [148, 176], [208, 238], [282, 330], [396, 498]]) { const p = trip.track(y); trip.breathe(10, y, p); p.y += 3.4; ride!.detail(p); envs.push({ from, map: lookAround(p.x, p.y, p.z)! }); }
  scene.environmentIntensity = was; trip.breathe(10);
};
renderer.info.autoReset = false;
air.time.value = 0.3;
him.update(0.016, 0, trip.height); her.update(0.016, 0, trip.height);
city = first_; draw(); scene.add(city.group); trip.addCity(city); scene.environmentIntensity = 0.5; trip.stand('terrace');
const tale = new FirstShift(him, her, bond, cast, ink, trip, bike); scene.add(tale.group, ...Object.values(cast).map((c) => c.who.root));
await renderer.compileAsync(scene, cam).catch(() => {});
paint(); tick(0.016);
renderer.setAnimationLoop(() => {
  const now = performance.now(), dt = Math.min((now - last) / 1000, 0.25);
  last = now;
  if (dirty) { dirty = redraw = false; resize(); } if (redraw) { redraw = false; draw(); } // resizing empties the canvas, so only ever just before drawing
  if (!paused && started) tick(dt); if (started) sound.update(dt, { place: trip.where, bike: bike.on ? bike.speed : null, steps: [him.speed, her.speed], near: (trip.where === 'lanes' ? lanes?.crowd : crowd)?.close(him.root.position) ?? 0, fire: tale.heatAt(him.root.position), gust: air.gust.value, train: trip.speed, scene: tale.busy, dark: trip.dark }, tale.silent);
  // sharpness gives way before smoothness does, but only if that really buys smoothness
  if (first.length < 60) { first.push(dt); if (first.length === 60 && first.slice(20).sort((a, b) => a - b)[20] > 0.045) lighter(); }
  pace += (dt - pace) * 0.03;
  if (trial && --trial.wait === 0) { if (pace > trial.pace * 0.93) { quality = trial.quality; fixed = true; dirty = true; } trial = null; slow = 0; }
  slow = dt > 0.0215 ? slow + 1 : Math.max(slow - 0.5, 0);
  if (!clock.on && slow > 90 && quality > 0.7 && !trial && !fixed) { trial = { pace, quality, wait: 120 }; quality -= 0.15; dirty = true; }
  if (++frames && now - mark > 1000) { Object.assign(stats, { fps: Math.round((frames * 1000) / (now - mark)), quality, calls: renderer.info.render.calls, tris: renderer.info.render.triangles }); frames = 0; mark = now; }
});
const ask = new URLSearchParams(location.search).get('at'); // ?at=lanes, ?at=street, ?at=terrace: straight there, without the opening
const warm = async (g: THREE.Object3D) => { scene.add(g); await renderer.compileAsync(g, cam, scene).catch(() => {}); }; // still hidden: only its programs are made
const getLanes = async () => { const L = await loadLanes(() => him.root.position); L.group.visible = false; await bikeIn; await warm(L.group); lanes = L; chart.know('lanes', () => L.ground); chart.prepare('lanes'); tale.setLanes(L); };
const getStreet = async () => { const s = await loadStreet(); s.group.visible = false; Object.assign(street, { detail: s.detail, lamps: s.lamps, height: s.height, lightAt: s.lightAt }); await warm(s.group); s.group.visible = true; crowd = await loadCrowd(streetPlan(SOLID, s.height, s.lightAt)); crowd.group.visible = false; scene.add(crowd.group); street.group.add(s.group); trip.ready = true; };
const getRide = async () => { const r = await loadRide(); ride = r; await warm(r.group); r.group.visible = false; trip.add(r); };
if (ask) { if (ask === 'street') { await getStreet(); void getLanes().then(getRide); } else { await getLanes(); void getStreet().then(getRide); } tale.skip(); trip.stand(ask as 'lanes'); }
else void getLanes().then(getStreet).then(getRide);
// a page may only make a sound after somebody has touched it, and this story begins with one
const veil = document.getElementById('veil')!; if (!ask) { const t = 'Press any key', s = 22, w = wide(t.toUpperCase(), s), { c, x } = paper(w + 10, 34); write(x, t.toUpperCase(), 5, 5, s, '#f3d3b8', 15, 0.6); c.style.animation = 'slip-in .6s'; veil.append(c); veil.classList.add('ready'); veil.setAttribute('aria-label', t); await new Promise<void>((go) => { const f = (e: Event) => { if (e instanceof KeyboardEvent && (e.ctrlKey || e.metaKey || e.altKey)) return; removeEventListener('keydown', f, true); removeEventListener('pointerdown', f, true); e.stopImmediatePropagation(); e.preventDefault(); sound.wake(); go(); }; addEventListener('keydown', f, true); addEventListener('pointerdown', f, true); }); }
started = true; last = performance.now(); veil.classList.add('up');
document.documentElement.dataset.look = FAST ? 'fast' : 'full';
if (import.meta.env.DEV) Object.assign(window, { sound, want, orbit, stats, crowd: () => (trip.where === 'lanes' ? lanes?.crowd : crowd), lanes: () => lanes, cast, ink, THREE, tale, bike, chart, air, take, minds, clock, share: (s?: number) => { if (s) { share = s; draw(); } return share; }, him, her, bond, lens, trip, city: () => city, step: (n: number, dt = 1 / 60) => { paused = true; for (let i = 0; i < n; i++) { air.time.value += dt; trip.update(dt, carried); walk(dt); him.update(dt, air.time.value, trip.height); her.update(dt, air.time.value, trip.height); frame(dt); } }, cam, held, scene, renderer, stage: { yaw(a: number) { orbit.yaw = want.yaw = a; glide = null; }, pose(ex: number, ey: number, ez: number, ax: number, ay: number, az: number, fov = 46) { taken = true; paused = true; for (let i = 0; i < 40; i++) { air.time.value += 0.016; walk(0.016); him.update(0.016, air.time.value, trip.height); her.update(0.016, air.time.value, trip.height); } light(); cam.position.set(ex, ey, ez); at.set(ax, ay, az); cam.fov = fov; cam.lookAt(at); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); him.look.copy(cam.position); him.update(0.3, air.time.value, trip.height); her.update(0.3, air.time.value, trip.height); lens.focus = cam.position.distanceTo(him.root.position); reflect(); lens.render(renderer, scene, cam); }, show() { light(); trip.detail(cam.position); if (trip.outOfStreet) { ride?.detail(cam.position); const e = envs.filter((e) => trip.y >= e.from).pop(); if (e) scene.environment = e.map; } else if (trip.where === 'terrace') { city!.detail(cam.position); city!.update(cam.position); } else if (trip.where === 'street') reflect(); else if (trip.where === 'lanes') lanes!.detail(cam.position); else street.detail(cam.position, false); for (const c of Object.values(cast)) if (c.who.root.visible) c.who.detail(cam.position.distanceTo(c.who.root.position)); crowd?.show(cam); lanes?.crowd.show(cam); ink.update(1 / 60, cam); lens.render(renderer, scene, cam); }, play() { paused = false; } } });
