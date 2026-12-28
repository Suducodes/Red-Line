import * as THREE from 'three';
import { air, beat } from './air.ts';
import { type Car, type loadRide, squeeze, swing } from './street.ts';
import type { Person } from './people.ts';
import { type City, HEART } from './city.ts';
import type { Lanes } from './lanes.ts';

const ss = THREE.MathUtils.smoothstep, clamp = THREE.MathUtils.clamp, UP = new THREE.Vector3(0, 1, 0);
const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3(), m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4(), q1 = new THREE.Quaternion();
/** Above the rail heads: the carriage floor. Above the platform nothing: they are level. */
const FLOOR = 0.55, DOOR = -1; // where along the platform the doors stop

/** A track: points along it, evenly spaced, so a distance gives a place. */
class Rail {
  private p: THREE.Vector3[]; readonly length: number;
  constructor(points: THREE.Vector3[]) { const c = new THREE.CatmullRomCurve3(points); c.arcLengthDivisions = points.length * 6; this.length = c.getLength(); this.p = c.getSpacedPoints(Math.round(this.length)); }
  at(s: number, out: THREE.Vector3) { const u = clamp((s / this.length) * (this.p.length - 1), 0, this.p.length - 1.001), i = Math.floor(u); out.lerpVectors(this.p[i], this.p[i + 1], u - i); if (s < 0) out.addScaledVector(v3.subVectors(this.p[0], this.p[1]).normalize(), -s); return out; }
  /** A carriage rests on two bogies, so it cuts the corner between them. */
  pose(s: number, o: THREE.Object3D, turned: boolean) {
    this.at(s + 3.25, v1); this.at(s - 3.25, v2); o.position.addVectors(v1, v2).multiplyScalar(0.5);
    const back = v2.sub(v1).normalize(); if (turned) back.negate();
    const right = v1.crossVectors(UP, back).normalize(); o.quaternion.setFromRotationMatrix(m1.makeBasis(right, v3.crossVectors(back, right), back)); o.updateMatrixWorld(true);
  }
  /** The distance at which the track reaches a given depth. */
  find(test: (p: THREE.Vector3) => boolean) { let s = 0; while (s < this.length && !test(this.at(s, v1))) s += 0.05; return s; }
}

type Place = 'street' | 'platform' | 'train' | 'lungs' | 'terrace' | 'lanes';
/** Over the market the light of the heart comes in high, between the roofs. */
const NOON = new THREE.Vector3(-34, 82, -80).normalize();
/** Colours of the air and the light in one kind of place. */
interface Mood { shade: number[]; warm: number[]; core: number[]; thick: number; pulse: number; gain: number; outside: number[]; beam: number[]; key: number[]; power: number; env: number; shafts: number }
const MOOD: Record<'street' | 'vein' | 'heart' | 'artery' | 'lungs' | 'city' | 'lanes', Mood> = {
  lanes: { shade: [0.230, 0.090, 0.078], warm: [0.60, 0.280, 0.170], core: [0.20, 0.10, 0.05], thick: 0.0028, pulse: 0.22, gain: 1.58, outside: [0.24, 0.135, 0.140], beam: [0.85, 0.47, 0.29], key: [1, 0.74, 0.52], power: 3.6, env: 0.9, shafts: 0.25 },
  city: { shade: [0.135, 0.034, 0.040], warm: [0.46, 0.150, 0.085], core: [0.18, 0.080, 0.036], thick: 0.0012, pulse: 0.55, gain: 1, outside: [0.24, 0.135, 0.140], beam: [0.85, 0.47, 0.29], key: [1, 0.66, 0.46], power: 3.4, env: 0.9, shafts: 0.22 },
  street: { shade: [0.046, 0.020, 0.046], warm: [0.255, 0.098, 0.058], core: [0.26, 0.109, 0.044], thick: 0.0135, pulse: 1, gain: 1, outside: [0.13, 0.065, 0.085], beam: [0.75, 0.34, 0.18], key: [1, 0.55, 0.32], power: 2.4, env: 0.95, shafts: 1 },
  vein: { shade: [0.040, 0.014, 0.024], warm: [0.10, 0.034, 0.030], core: [0.05, 0.02, 0.01], thick: 0.016, pulse: 0.25, gain: 2.1, outside: [0.10, 0.042, 0.038], beam: [0.16, 0.07, 0.04], key: [1, 0.55, 0.32], power: 0.9, env: 0.7, shafts: 0 },
  heart: { shade: [0.060, 0.014, 0.018], warm: [0.30, 0.085, 0.045], core: [0.20, 0.08, 0.03], thick: 0.011, pulse: 1, gain: 1, outside: [0.22, 0.066, 0.045], beam: [0.75, 0.27, 0.13], key: [1, 0.46, 0.26], power: 2.2, env: 0.85, shafts: 0.2 },
  artery: { shade: [0.16, 0.070, 0.070], warm: [0.75, 0.47, 0.38], core: [0.5, 0.36, 0.26], thick: 0.010, pulse: 0.5, gain: 0.8, outside: [0.28, 0.14, 0.12], beam: [0.9, 0.62, 0.46], key: [1, 0.78, 0.62], power: 2.6, env: 0.9, shafts: 0.6 },
  lungs: { shade: [0.40, 0.44, 0.56], warm: [0.86, 0.68, 0.56], core: [0.5, 0.4, 0.28], thick: 0.0042, pulse: 0.12, gain: 0.30, outside: [0.36, 0.38, 0.46], beam: [1.35, 1.05, 0.78], key: [1, 0.86, 0.70], power: 4.6, env: 1.0, shafts: 0.35 },
};

export class Journey {
  where: Place = 'street';
  /** 0 = you see, 1 = black. The cut between two places happens in the dark. */
  dark = 0;
  readonly mood: Mood = structuredClone(MOOD.street);
  readonly toHeart = air.toHeart.value.clone(); readonly heartAt = air.heartAt.value.clone();
  seated = false;
  private train = { s: -60, v: 0, on: 'street' as 'street' | 'ride', doors: 0, state: 'away' as 'away' | 'passing' | 'arriving' | 'waiting' | 'closing' | 'leaving' | 'riding', t: 0 };
  private rails: { street: Rail; ride?: Rail };
  private stops = { street: 0, ride: 0 }; private ride?: Awaited<ReturnType<typeof loadRide>>;
  private next?: () => void; private nextPass = 14; private held = 0; private was = 0;
  private stations = { platform: new THREE.Matrix4().makeTranslation(0, 9.35, -18.75), lungs: new THREE.Matrix4() }; // local: x along the platform, z = -(distance from its edge)
  constructor(private cars: Car[], private him: Person, private her: Person, private street: { group: THREE.Group; height: (x: number, z: number) => number }, private streetKeep: (p: THREE.Vector3) => void) {
    const r = (x: number) => { const t = clamp((Math.abs(x - 2) - 8) / 26, 0, 1); return new THREE.Vector3(x, 8.845, -(17.2 + 6 * t * t * (3 - 2 * t))); };
    this.rails = { street: new Rail(Array.from({ length: 96 }, (_, i) => r(47 - i))) };
    this.stops.street = this.rails.street.find((p) => p.x <= DOOR);
    this.show(false);
  }
  /** The second half of the world, whenever it has finished loading. */
  add(ride: Awaited<ReturnType<typeof loadRide>>) {
    this.ride = ride; this.rails.ride = new Rail(ride.line);
    const st = ride.line.reduce((a, b) => (Math.abs(b.z + ride.stop) < Math.abs(a.z + ride.stop) ? b : a));
    // platform x runs back along the track, and its open side is to the right
    this.stations.lungs.makeBasis(v1.set(0, 0, 1), v2.set(0, 1, 0), v3.set(-1, 0, 0)).setPosition(st.x + 1.55, st.y + 0.505, -ride.stop);
    this.stops.ride = this.rails.ride.find((p) => -p.z >= ride.stop - DOOR);
  }
  private city?: City; lanes?: Lanes;
  addLanes(lanes: Lanes) { this.lanes = lanes; }
  /** The street and its trains have finished loading. */
  ready = false;
  /** Whether the market's far gate stands open. The story decides. */
  gate = () => true; /** How fast they are going on wheels. */ rolling = () => 0; leave = () => true;
  get cutting() { return !!this.next; }
  /** Through a door into another place: which one, and at which of its doors they come out. */
  go(to: 'terrace' | 'lanes' | 'street', door: 'south' | 'gate' = 'south') { this.cutTo(() => this.stand(to, door)); }
  stand(to: 'terrace' | 'lanes' | 'street', door: 'south' | 'gate' = 'south') {
    if (to === 'terrace') return this.goUp(true); if (to === 'street') return this.goUp(false);
    this.where = 'lanes'; this.folded(); const south = door === 'south', f = south ? Math.PI : 0, z = this.lanes!.ends[door];
    this.him.place(v1.set(0.35, 0, z), f); this.her.place(v1.set(-0.6, 0, z + (south ? -0.4 : 0.4)), f); this.breathe(10); this.changed?.(); this.moved?.(f);
  }
  private folded() { const T = this.train, w = this.where; if (T.on === 'street' && w !== 'street') { T.state = 'away'; T.v = 0; this.show(false); } this.street.group.visible = w === 'street'; if (this.city) this.city.group.visible = w === 'terrace'; if (this.lanes) this.lanes.group.visible = w === 'lanes'; }
  /** The city beyond the back door, whenever it has finished loading. */
  addCity(city: City) { this.city = city; }
  /** Out on the terrace, or back down into the street. */
  goUp(up: boolean) {
    this.where = up ? 'terrace' : 'street'; this.folded();
    if (up) { this.him.place(v1.set(-0.9, 0, -6.6), Math.PI - 0.22); this.her.place(v1.set(-2.1, 0, -7.0), Math.PI - 0.3); } else { this.him.place(v1.set(-1.2, 0, 11.2), Math.PI); this.her.place(v1.set(-0.2, 0, 10.8), Math.PI); }
    this.breathe(10); this.changed?.(); this.moved?.(up ? Math.PI - 0.22 : Math.PI);
  }
  get riding() { return this.where === 'train'; }
  get lead() { return this.cars[0].root; }
  /** Is he inside the carriage? */
  get aboard() { return this.riding || ((this.where === 'platform' || this.where === 'lungs') && this.local(this.stations[this.where], v3.copy(this.him.root.position)).z > 0.8); }
  get speed() { return this.train.v; }
  get inHeart() { return this.riding && this.train.on === 'ride'; }
  get outOfStreet() { return this.train.on === 'ride'; }
  /** The rail at a given distance along the ride. */
  track(y: number) { const p = this.ride!.line.reduce((a, b) => (Math.abs(b.z + y) < Math.abs(a.z + y) ? b : a)); return p.clone(); }
  /** How far along the ride, in metres. */
  get y() { return -this.cars[0].root.position.z; }
  private show(on: boolean) { for (const c of this.cars) c.root.visible = on; }
  private pose(eye?: THREE.Vector3) {
    const R = this.rails[this.train.on]!; this.cars.forEach((c, i) => R.pose(this.train.s - i * 10.82, c.root, i === 2));
    if (eye) for (const c of this.cars) c.near(eye.distanceTo(c.root.position));
    const d = ss(this.train.doors, 0, 1) * 0.70, D = this.cars[0].doors; D[0].position.z = -d; D[1].position.z = d;
  }
  detail(eye: THREE.Vector3) { for (const c of this.cars) c.near(eye.distanceTo(c.root.position)); }

  // --- where you can stand -----------------------------------------------------------------------------------
  private local(M: THREE.Matrix4, p: THREE.Vector3) { return p.applyMatrix4(m2.copy(M).invert()); }
  private keepCar(l: THREE.Vector3) { // in the carriage's own frame: x right, z back
    l.z = clamp(l.z, -4.75, 4.4); const f = -l.z, wide = Math.abs(f) < 0.72 ? 0.95 : f > 4.45 ? 0.7 : 0.40; l.x = clamp(l.x, -wide, wide);
  }
  private keepPlatform(l: THREE.Vector3) { // platform frame: x along, -z away from the track
    let y = -l.z; const open = this.train.doors > 0.8 && Math.abs(this.train.v) < 0.01, inDoor = Math.abs(l.x - DOOR) < 0.46;
    if (y < 0.35 && y > -0.55 && !(open && inDoor)) y = 0.35;
    if (y < 0.35 && y > -0.62) l.x = clamp(l.x, DOOR - 0.40, DOOR + 0.40);
    if (y >= 0.35) {
      l.x = clamp(l.x, -6.6, 5.8); y = Math.min(y, Math.abs(l.x + 2.4) < 1.15 ? 2.15 : 2.95);
      for (const [cx, cy, r] of [[4.55, 2.0, 1.34], [-5.6, 2.88, 0.36], [0.9, 2.88, 0.36]]) { const dx = l.x - cx, dy = y - cy, d = Math.hypot(dx, dy) || 1; if (d < r) { l.x = cx + (dx / d) * r; y = cy + (dy / d) * r; } }
      y = clamp(y, 0.35, 2.95);
    }
    l.z = -y;
  }
  keep = (p: THREE.Vector3) => {
    if (this.where === 'street') return this.streetKeep(p);
    if (this.where === 'terrace') return this.city!.keep(p);
    if (this.where === 'lanes') return this.lanes!.keep(p);
    const y = p.y;
    if (this.where !== 'train') {
      const M = this.stations[this.where]; this.keepPlatform(this.local(M, p)); const inside = -p.z < -0.62; p.applyMatrix4(M);
      if (!inside) { p.y = y; return; }
    }
    this.keepCar(this.local(this.lead.matrixWorld, p)); p.applyMatrix4(this.lead.matrixWorld); p.y = y;
  };
  height = (x: number, z: number) => {
    if (this.where === 'street') return this.street.height(x, z);
    if (this.where === 'terrace') return 0;
    if (this.where === 'lanes') return this.lanes!.height(x, z);
    if (this.where !== 'train') return v1.setFromMatrixPosition(this.stations[this.where]).y;
    const e = this.lead.matrixWorld.elements, dx = x - e[12], dz = z - e[14]; return e[13] + FLOOR * e[5] - (e[4] * dx + e[6] * dz) / e[5]; // the floor tilts with the track
  };
  private spot = new THREE.Vector3();
  free(x: number, z: number) { this.keep(this.spot.set(x, 0, z)); return Math.hypot(this.spot.x - x, this.spot.z - z) < 0.06; }
  /** She takes the door, not the wall: where to go first when a wall lies between them. */
  way(from: THREE.Vector3, to: THREE.Vector3, out: THREE.Vector3) {
    if (this.where !== 'platform' && this.where !== 'lungs') return false;
    const M = this.stations[this.where], a = -this.local(M, v1.copy(from)).z, ax = v1.x, b = -this.local(M, v2.copy(to)).z;
    if (b < -0.9 ? a < -0.9 : a > -0.6) return false;
    if (b < -0.9 && a < 0.6 && Math.abs(ax - DOOR) < 0.42) { out.set(DOOR + (v2.x > DOOR ? -0.95 : 0.95), 0, 1.55).applyMatrix4(M); return true; } // in, and out of the doorway
    out.set(DOOR, 0, Math.abs(ax - DOOR) > 0.3 && a > 0.3 ? -0.55 : b < a ? 1.3 : -0.9).applyMatrix4(M); return true;
  }
  /** Nothing may stand between you and him: how much of the way out to the camera is clear. */
  clear(at: THREE.Vector3, eye: THREE.Vector3) {
    if (this.where === 'street') return 1;
    if (this.where === 'terrace') return this.city!.clear(at, eye);
    if (this.where === 'lanes') return this.lanes!.clear(at, eye);
    let k = 1; const inside = this.riding || -this.local(this.stations[this.where as 'platform' | 'lungs'], v3.copy(at)).z < -0.3;
    const wall = (a: number, b: number, lo: number, hi: number) => { const d = b - a; if (b > hi) k = Math.min(k, (hi - a) / d); if (b < lo) k = Math.min(k, (lo - a) / d); };
    if (inside) { this.local(this.lead.matrixWorld, v1.copy(at)); this.local(this.lead.matrixWorld, v2.copy(eye)); wall(v1.x, v2.x, -1.12, 1.12); wall(v1.y, v2.y, 0.75, 2.86); wall(v1.z, v2.z, -5.35, 4.7); }
    else { const M = this.stations[this.where as 'platform' | 'lungs']; this.local(M, v1.copy(at)); this.local(M, v2.copy(eye)); if (this.lead.visible && this.train.v < 6) wall(v1.z, v2.z, -99, -0.12);
      const ex = v2.x - v1.x, ez = v2.z - v1.z, fx = v1.x - 4.55, fz = v1.z + 2.0, R2 = 2.5, ee = ex * ex + ez * ez, b = fx * ex + fz * ez, c = fx * fx + fz * fz - R2, q = b * b - ee * c; if (q > 0 && b < 0 && c > 0) k = Math.min(k, (-b - Math.sqrt(q)) / ee); }
    return clamp(k, 0.12, 1);
  }

  // --- moving people and things ---------------------------------------------------------------------------------
  /** Everyone on board goes where the carriage goes. */
  private carry(before: THREE.Matrix4, more: (M: THREE.Matrix4, turn: number) => void) {
    const M = new THREE.Matrix4().multiplyMatrices(this.lead.matrixWorld, m2.copy(before).invert()), turn = Math.atan2(M.elements[8], M.elements[10]);
    this.him.carry(M, turn); this.her.carry(M, turn); more(M, turn);
  }
  private cutTo(fn: () => void) { if (!this.next) this.next = fn; }
  private put(st: 'platform' | 'lungs', who: Person, x: number, y: number, face: number) {
    const M = this.stations[st], p = v1.set(x, 0, -y).applyMatrix4(M); q1.setFromRotationMatrix(M); const turn = Math.atan2(M.elements[8], M.elements[10]);
    who.place(p, face + turn);
  }
  private call(from: number) { const T = this.train; T.on = 'street'; T.s = this.stops.street - from; T.v = 11; T.state = 'arriving'; T.doors = 0; this.show(true); }
  /** Up the stairs, down the stairs. */
  private doorways() {
    const p = this.him.root.position;
    if (Math.max(this.him.speed, this.rolling()) < 0.3 || this.next) return;
    if (this.where === 'street' && Math.hypot(p.x - 5.05, p.z + 14.75) < 0.75 && Math.cos(this.him.heading - Math.atan2(0.55, -0.83)) > 0.3) this.cutTo(() => { this.where = 'platform'; this.put('platform', this.him, -1.5, 1.7, -Math.PI / 2 - 0.5); this.put('platform', this.her, -2.3, 1.1, -Math.PI / 2 - 0.4); this.call(52); this.moved?.(-Math.PI / 2 - 0.22); });
    else if (this.where === 'street' && this.lanes && Math.hypot(p.x + 1.2, p.z - 15.4) < 0.85 && Math.cos(this.him.heading) > 0.4) this.go('lanes', 'gate');
    else if (this.where === 'lanes' && this.ready && p.z < this.lanes!.ends.gate - 1.3 && Math.abs(p.x) < 2.2 && Math.cos(this.him.heading) < -0.4 && this.gate()) this.go('street');
    else if (this.where === 'lanes' && this.city && p.z > this.lanes!.ends.south + 1.4 && Math.cos(this.him.heading) > 0.5) this.go('terrace');
    else if (this.where === 'terrace' && Math.hypot(p.x, p.z + 0.6) < 0.7 && Math.cos(this.him.heading) > 0.4) { if (this.lanes && this.leave()) this.go('lanes'); }
    else if (this.where === 'platform') { this.local(this.stations.platform, v1.copy(p)); if (Math.hypot(v1.x - 3.35, -v1.z - 1.35) < 0.42 && Math.sin(this.him.heading) > 0.3) this.cutTo(() => { this.where = 'street'; this.him.place(v1.set(4.3, 0, -13.6), -0.6); this.her.place(v1.set(3.6, 0, -14.2), -0.4); this.moved?.(-0.6); if (this.train.state === 'waiting') this.train.state = 'closing'; }); }
  }
  /** Called when a cut has put them somewhere else, with the way he now faces. */
  moved?: (face: number) => void;
  /** Called when the world around them has changed as a whole. */
  changed?: () => void;

  update(dt: number, more: (M: THREE.Matrix4, turn: number) => void) {
    const T = this.train;
    // the cut: into the dark, change, and out again
    if (this.next) { this.dark = Math.min(this.dark + dt / 0.32, 1); if (this.dark === 1) { const f = this.next; this.next = undefined; f(); } } else this.dark = Math.max(this.dark - dt / 0.6, 0);
    this.doorways();
    const before = m1.copy(this.lead.matrixWorld).clone(), old = T.v, R = this.rails[T.on]!; T.t += dt;
    const go = (want: number, up = 1.5, down = 2.2) => { T.v = want > T.v ? Math.min(T.v + up * dt, want) : Math.max(T.v - down * dt, want); };
    const stopAt = (s: number, cruise: number, brake = 1.3) => { const d = s - T.s; go(Math.min(cruise, Math.sqrt(Math.max(2 * brake * d, 0)) + 0.02), 1.5, 4); if (d < 0.03) { T.s = s; T.v = 0; return true; } return false; };
    const board = () => { const M = this.stations[this.where as 'platform' | 'lungs'], a = -this.local(M, v1.copy(this.him.root.position)).z, b = -this.local(M, v1.copy(this.her.root.position)).z; return a < -0.75 && b < -0.75; };
    if (T.state === 'away') { if (this.where === 'street' && (this.nextPass -= dt) < 0) { this.nextPass = 38 + Math.random() * 20; T.on = 'street'; T.s = 6; T.v = 9; T.state = 'passing'; this.show(true); } }
    else if (T.state === 'passing') { T.v = 9; if (T.s > R.length + 22) { T.state = 'away'; this.show(false); } }
    else if (T.state === 'arriving') { if (stopAt(this.stops[T.on], T.on === 'street' ? 11 : 9)) { T.state = 'waiting'; T.t = 0; if (this.riding) this.where = 'lungs'; } }
    else if (T.state === 'waiting') {
      T.doors = Math.min(T.doors + (T.t > 0.5 ? dt / 1.1 : 0), 1);
      this.held = (this.where === 'platform' || this.where === 'lungs') && T.t > 2.5 && board() ? this.held + dt : 0;
      if (this.held > 1.1) { T.state = 'closing'; T.t = 0; this.held = 0; this.where = 'train'; }
    } else if (T.state === 'closing') { T.doors = Math.max(T.doors - dt / 1.0, 0); if (T.t > 1.6 && T.doors === 0) { T.state = 'leaving'; T.t = 0; } }
    else if (T.state === 'leaving') {
      go(12, 1.25);
      if (T.on === 'street' && !this.riding) { if (T.s > R.length + 22) { T.state = 'away'; T.v = 0; this.show(false); } }
      else if (T.on === 'street' && T.s > R.length - 14) { // into the vein: in the dark, one half of the world is folded away and the other opened
        if (!this.ride) { go(0, 1, 6); this.dark = Math.min(this.dark + dt / 0.3, 1); }
        else this.cutTo(() => { this.moveTo('ride', 34, more); T.state = 'riding'; T.v = 12; this.enter(true); });
      } else if (T.on === 'ride' && T.s > this.stops.ride + 60) this.cutTo(() => { this.enter(false); this.moveTo('street', this.stops.street - 44, more); T.state = 'arriving'; T.v = 10; this.where = 'train'; this.home = true; });
    } else if (T.state === 'riding') this.throughTheHeart(dt, go, stopAt);
    if (this.home && T.state === 'waiting') { this.where = 'platform'; this.home = false; }
    T.s += T.v * dt;
    this.pose();
    if (this.where === 'train') { const M0 = before; this.carry(this.jumped ? this.lead.matrixWorld.clone() : M0, more); }
    this.jumped = false;
    // straps, and the people holding on, answer to speed and to curves
    const a = (T.v - old) / Math.max(dt, 1e-3), turn = this.yawRate(dt), S = this.sw;
    S.vx += (-38 * S.x - 3.2 * S.vx - turn * T.v * 0.9 + Math.sin(air.time.value * 5.1) * 0.25 * Math.min(T.v / 10, 1)) * dt; S.vz += (-38 * S.z - 3.2 * S.vz + a * 0.9) * dt; S.x += S.vx * dt; S.z += S.vz * dt;
    swing.value.set(clamp(S.x, -0.14, 0.14), clamp(S.z, -0.14, 0.14));
    this.breathe(dt);
  }
  private sw = { x: 0, z: 0, vx: 0, vz: 0 }; private home = false; private jumped = false;
  private yawRate(dt: number) { const r = Math.atan2(this.lead.matrixWorld.elements[8], this.lead.matrixWorld.elements[10]); let d = r - this.was; d = Math.atan2(Math.sin(d), Math.cos(d)); this.was = r; return Math.abs(d) > 0.2 ? 0 : d / Math.max(dt, 1e-3); }
  /** From one track to the other, everyone aboard keeping their seat. */
  private moveTo(on: 'street' | 'ride', s: number, more: (M: THREE.Matrix4, turn: number) => void) { const b = this.lead.matrixWorld.clone(); this.train.on = on; this.train.s = s; this.pose(); this.carry(b, more); this.jumped = true; }
  private enter(ride: boolean) { this.street.group.visible = !ride; this.ride!.group.visible = ride; this.changed?.(); }

  private wait = 0;
  private throughTheHeart(dt: number, go: (w: number, up?: number, down?: number) => void, stopAt: (s: number, c: number, b?: number) => boolean) {
    const T = this.train, R = this.ride!, y = this.y, tri = R.gates.tri.open, pul = R.gates.pul.open, ease = (o: { value: number }, to: number, rate: number) => { o.value += (to - o.value) * (1 - Math.exp(-rate * dt)); };
    const inHall = y > R.tri - 6 && y < R.pul - 2;
    // the first gate lets you in, and falls shut the moment the pressure behind it is higher than in front
    ease(tri, y > R.tri - 34 && y < R.tri + 34 ? 1 : 0, y > R.tri ? 7 : 2.6);
    if (y < 140) go(13); else if (y < R.tri + 6) go(8, 1.5, 2.4);
    else if (inHall && this.wait < 3.1) { if (stopAt(T.s + (R.pul - 22 - y), 9, 1.7) || R.pul - 22 - y < 0.05) { T.v = 0; this.wait += dt; } }
    else if (y < R.pul + 45) go(19, 8.5); else if (y < R.mouth - 25) go(14, 2, 2.4); else { if (stopAt(this.stops.ride, 9.5)) { T.state = 'arriving'; T.t = 0; this.wait = 0; } }
    // the walls close in, the pressure climbs, and only then does the second gate give way
    const press = inHall && this.wait > 0.5 ? ss(this.wait, 0.5, 2.6) : 0; squeeze.value += (press * 2.0 - squeeze.value) * (1 - Math.exp(-(press ? 4 : 1.6) * dt));
    ease(pul, this.wait > 2.35 && y < R.pul + 36 ? 1 : 0, y < R.pul ? 8 : 4);
  }

  /** Air, light and the size of the eye's opening, for wherever they are now. */
  breathe(dt: number, y = this.y, eye = this.lead.position) {
    const t = this.mood as unknown as Record<string, number | number[]>, ride = this.train.on === 'ride' && this.outside;
    const parts: [Mood, number][] = this.where === 'terrace' ? [[MOOD.city, 1]] : this.where === 'lanes' ? [[MOOD.lanes, 1]] : !ride ? [[MOOD.street, 1]] : (() => { const h = ss(y, 140, 165), a = ss(y, 268, 300), l = ss(y, 372, 424); return [[MOOD.vein, 1 - h], [MOOD.heart, h * (1 - a)], [MOOD.artery, a * (1 - l)], [MOOD.lungs, l]] as [Mood, number][]; })();
    for (const k in t) { const now = t[k]; if (Array.isArray(now)) for (let i = 0; i < 3; i++) now[i] = parts.reduce((s, [m, w]) => s + (m as unknown as Record<string, number[]>)[k][i] * w, 0); else t[k] = parts.reduce((s, [m, w]) => s + (m as unknown as Record<string, number>)[k] * w, 0); }
    const M = this.mood; air.shade.value.fromArray(M.shade); air.warm.value.fromArray(M.warm); air.core.value.fromArray(M.core); air.thick.value = M.thick; air.pulse.value = M.pulse; air.gain.value = M.gain; air.outside.value.fromArray(M.outside); air.beam.value.fromArray(M.beam);
    if (ride) {
      const R = this.rails.ride!, l = ss(y, 385, 425); R.at(this.train.s - this.y + y + 60, v1); v1.y += 2; if (y < this.ride!.pul && y > 100) v1.set(0, 3, -(y < this.ride!.tri - 4 ? this.ride!.tri : this.ride!.pul));
      v2.subVectors(v1, eye).normalize().lerp(v3.set(0.646, 0.437, -0.625), l).normalize();
      air.toHeart.value.lerp(v2, 1 - Math.exp(-3 * dt)).normalize(); air.heartAt.value.copy(eye).addScaledVector(air.toHeart.value, l > 0.5 ? 400 : 60);
      // lamps slide past the windows
      if (y < 150 || (y > 280 && y < 345)) { const p = 0.5 + 0.5 * Math.cos(((y - 8) / 11.5) * Math.PI * 2); air.outside.value.multiplyScalar(0.55 + 1.5 * p * p); }
      if (M.pulse > 0.4) air.beam.value.multiplyScalar(0.7 + 0.7 * beat(air.time.value));
    } else if (this.where === 'terrace') { air.heartAt.value.copy(HEART); air.toHeart.value.copy(HEART).normalize(); } else if (this.where === 'lanes') { air.toHeart.value.copy(NOON); air.heartAt.value.copy(this.him.root.position).addScaledVector(NOON, 260); } else { air.toHeart.value.copy(this.toHeart); air.heartAt.value.copy(this.heartAt); }
  }
  private get outside() { return !!this.ride?.group.visible; }

  /** A film crew's view from outside. `out` gets the camera, `at` what it looks at. */
  outsideShot(t: number, out: THREE.Vector3, at: THREE.Vector3) {
    const R = this.rails[this.train.on]!, s = this.train.s, y = this.y, c = this.lead.position, on = this.train.on === 'ride';
    at.copy(c); at.y += 1.9;
    if (!on) { out.set(-3, 13.2, -27.5); at.y += 0.2; return; }
    if (y < 138) { R.at(s + 15.5, out); out.y += 2.9 + 0.2 * Math.sin(t * 0.4); out.x += 1.7; R.at(s + 3, at); at.y += 1.7; }
    else if (y < 214) { out.set(5.4, 5.6 - 0.02 * (y - 138), -(224 - 0.02 * (y - 138))); }
    else if (y < 258) { out.set(-3.6, 4.6, -(262.5 - 0.04 * (y - 214))); R.at(s + 1, at); at.y += 1.8; }
    else if (y < 372) { R.at(s - 33, out); out.y += 4.6; R.at(s + 10, at); at.y += 1.5; }
    else if (y < 470) { out.set(-5, 13, -462); at.y += 0.6; }
    else { R.at(this.stops.ride + 22, out); out.x -= 6.5; out.y += 5.2; at.y += 0.4; }
  }
}
