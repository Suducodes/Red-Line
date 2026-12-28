import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { type Person, dress } from './people.ts';
import { file } from './street.ts';
import type { Journey } from './ride.ts';

const HEAD = new THREE.Vector3(0, 0.83, 0.455), STEM = new THREE.Vector3(0, 0.125, -0.04).normalize(), AXLE = { front: new THREE.Vector3(0, 0.335, 0.70), rear: new THREE.Vector3(0, 0.335, -0.68) }, clamp = THREE.MathUtils.clamp;
const v = new THREE.Vector3(), w = new THREE.Vector3(), M = new THREE.Matrix4();
/** What the keys ask for: gas -1 to 1, turn -1 (left) to 1 (right). */
export interface Reins { gas: number; turn: number; boost: boolean }

/** The courier service's old motorbike, for the two of them. */
export class Bike {
  readonly root = new THREE.Group(); private frame = new THREE.Group(); private fork = new THREE.Group(); private wheel = { front: new THREE.Group(), rear: new THREE.Group() };
  /** Is he in the saddle? */
  on = false; speed = 0; heading = 0; turning = 0; lean = 0; private tilt = 0; private steer = 0; private spin = 0; private nose = 0; private stand = 1; readonly motion = new THREE.Vector3();
  constructor() { this.root.rotation.order = 'YXZ'; this.root.add(this.frame); this.frame.add(this.fork, this.wheel.rear); this.fork.position.copy(HEAD); this.fork.add(this.wheel.front); this.wheel.front.position.copy(AXLE.front).sub(HEAD); this.wheel.rear.position.copy(AXLE.rear); this.root.visible = false; }
  async load() {
    const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(file('bike.glb')), sets = new Map<string, THREE.BufferGeometry[]>();
    gltf.scene.traverse((o) => { if (!(o instanceof THREE.Mesh)) return; const k = o.name.split('_').slice(0, 2).join(' '), g = o.geometry as THREE.BufferGeometry; if (!g.attributes.color) g.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(g.attributes.position.count * 4).fill(255), 4, true)); for (const a in g.attributes) if (!/position|normal|color/.test(a)) g.deleteAttribute(a); sets.set(k, [...(sets.get(k) ?? []), g]); });
    for (const [k, all] of sets) { const [part, stuff] = k.split(' '), g = mergeGeometries(all)!, glow = ({ glass: [2.6, 1.9, 1.0], amber: [2.2, 0.8, 0.12], tail: [2.6, 0.16, 0.06] } as Record<string, number[]>)[stuff];
      const m = new THREE.Mesh(g, glow ? new THREE.MeshBasicMaterial({ color: new THREE.Color(...(glow as [number, number, number])) }) : dress(/paint|coat/.test(stuff) ? 'enamel' : stuff)); (m.material as THREE.Material).side = THREE.DoubleSide; m.castShadow = m.receiveShadow = !glow;
      if (part === 'fork') { g.translate(-HEAD.x, -HEAD.y, -HEAD.z); this.fork.add(m); } else if (part === 'body') this.frame.add(m); else { const a = AXLE[part as 'front']; g.translate(-a.x, -a.y, -a.z); this.wheel[part as 'front'].add(m); } }
  }
  /** Left standing somewhere. */
  park(x: number, z: number, face: number, height: (x: number, z: number) => number) { this.on = false; this.speed = this.lean = this.turning = 0; this.heading = face; this.root.position.set(x, height(x, z), z); this.root.visible = true; this.pose(height, 1); }
  /** Walkers go round it. */
  keep(p: THREE.Vector3) { if (this.on || !this.root.visible) return; const s = Math.sin(this.heading), c = Math.cos(this.heading); for (const k of [-0.62, 0, 0.62]) { const x = this.root.position.x + s * k, z = this.root.position.z + c * k, dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz) || 1; if (d < 0.52) { p.x = x + (dx / d) * 0.52; p.z = z + (dz / d) * 0.52; } } }
  mount(him: Person, her: Person) { this.on = true; this.speed = 0; him.sit = her.sit = 1; him.astride = her.astride = 1; him.seat = 0.80; her.seat = 0.835; him.speed = her.speed = 0; for (const who of [him, her]) who.root.rotation.order = 'YXZ'; }
  /** Off again, he on the left and she on the right of it. */
  leave(him: Person, her: Person, keep: (p: THREE.Vector3) => void) { if (!this.on) return; this.on = false; this.speed = 0; const s = Math.sin(this.heading), c = Math.cos(this.heading); for (const [who, k] of [[him, 0.85], [her, -0.8]] as const) { who.sit = who.astride = 0; who.root.rotation.x = who.root.rotation.z = 0; const p = v.copy(this.root.position); p.x += c * k; p.z -= s * k; keep(p); who.place(p.clone(), this.heading); who.seat = 0.47; } }
  drive(dt: number, r: Reins, trip: Journey, him: Person, her: Person) {
    const p = this.root.position, was = p.clone(), a0 = this.heading, top = r.boost ? 16 : 11;
    if (r.gas > 0) this.speed += (this.speed < 0 ? 14 : 6.2 * (1 - (this.speed / top) ** 2)) * dt; else if (r.gas < 0) this.speed = this.speed > 0.2 ? Math.max(this.speed - 15 * dt, 0) : Math.max(this.speed - 4 * dt, -2.2); else this.speed -= Math.sign(this.speed) * Math.min(Math.abs(this.speed), 3.2 * dt);
    this.steer += (r.turn - this.steer) * (1 - Math.exp(-(r.turn ? 5.5 : 8) * dt)); this.turning = -this.steer * clamp(this.speed / 2.6, -1, 1) * THREE.MathUtils.lerp(2.3, 1.15, clamp((this.speed - 3) / 11, 0, 1)); this.heading += this.turning * dt;
    const s = Math.sin(this.heading), c = Math.cos(this.heading), go = this.speed * dt; p.x += s * go; p.z += c * go;
    for (const k of [0.62, -0.55]) { v.set(p.x + s * k, 0, p.z + c * k); const x = v.x, z = v.z; trip.keep(v); const dx = v.x - x, dz = v.z - z, d = Math.hypot(dx, dz); if (d < 1e-4) continue; p.x += dx; p.z += dz; this.heading += clamp((dx * c - dz * s) * Math.sign(k) * 0.9, -0.05, 0.05); const into = -(dx * s + dz * c) / d * Math.sign(this.speed); if (into > 0) this.speed *= Math.exp(-into * into * 9 * dt - (into > 0.8 ? 9 * dt : 0)); } // along a wall it slides, against a wall it stops
    this.motion.set(p.x - was.x, 0, p.z - was.z); this.pose(trip.height, dt); const turn = this.heading - a0; M.makeRotationY(turn).premultiply(new THREE.Matrix4().makeTranslation(p)).multiply(new THREE.Matrix4().makeTranslation(-was.x, -was.y, -was.z));
    for (const who of [him, her]) { who.carry(M, turn); who.wind(this.motion); } this.riders(him, her);
  }
  private pose(height: (x: number, z: number) => number, dt: number) {
    const p = this.root.position, s = Math.sin(this.heading), c = Math.cos(this.heading), f = height(p.x + s * 0.7, p.z + c * 0.7), b = height(p.x - s * 0.68, p.z - c * 0.68), k = (r: number) => 1 - Math.exp(-r * dt); p.y = (f + b) / 2;
    this.nose += (-Math.atan2(f - b, 1.38) - this.nose) * k(14); this.stand += ((this.on ? (Math.abs(this.speed) < 0.4 ? 0.35 : 0) : 1) - this.stand) * k(7); this.lean += (clamp(-this.turning * this.speed * 0.052, -0.5, 0.5) - this.lean) * k(7); this.tilt = this.lean + this.stand * 0.13; this.spin += (this.speed * dt) / 0.335;
    this.root.rotation.set(this.nose, this.heading, this.tilt); this.fork.quaternion.setFromAxisAngle(STEM, clamp(-this.steer * THREE.MathUtils.lerp(0.5, 0.10, clamp(Math.abs(this.speed) / 8, 0, 1)), -0.5, 0.5) + (this.on ? 0 : 0.35)); this.wheel.front.rotation.x = this.wheel.rear.rotation.x = this.spin;
    if (this.on && this.speed > 0.3) this.frame.position.y = 0.004 * Math.sin(this.spin * 7) + 0.003 * Math.sin(this.spin * 2.3); this.root.updateMatrixWorld(true);
  }
  private riders(him: Person, her: Person) {
    const up = 0.34; for (const [who, z] of [[him, -0.20], [her, -0.60]] as const) { v.set(0, up, z).applyMatrix4(this.root.matrixWorld); who.root.position.x = v.x; who.root.position.z = v.z; who.heading = who.root.rotation.y = this.heading; who.root.rotation.x = this.nose; who.root.rotation.z = this.tilt; who.speed = 0; who.fold = 0; }
    for (const [s, k] of [['R', 1], ['L', -1]] as const) { v.set(k * 0.355, 1.085, 0.235).sub(HEAD).applyMatrix4(this.fork.matrixWorld); w.set(-k * 0.35, -0.25, 1).transformDirection(this.root.matrixWorld); him.hold(s, v, w); v.set(k * 0.17, 1.10, -0.20).applyMatrix4(this.root.matrixWorld); w.set(-k * 0.45, 0.05, 1).transformDirection(this.root.matrixWorld); her.hold(s, v, w); }
  }
  /** A place on it, in the world: x right, y up, z forward. */
  spot(x: number, y: number, z: number, out: THREE.Vector3) { return out.set(x, y, z).applyMatrix4(this.root.matrixWorld); }
}
