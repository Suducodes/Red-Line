import * as THREE from 'three';
import { air } from './air.ts';
import type { Person } from './people.ts';

type Moment = 'none' | 'pat' | 'shield' | 'linger' | 'wait';
const rnd = (a: number, b: number) => a + Math.random() * (b - a), v = new THREE.Vector3(), w = new THREE.Vector3();

/** What passes between the two of them. It only ever suggests: the moment you walk on, it lets go. */
export class Bond {
  now: Moment = 'none';
  /** Indoors there is no wind, and no shop window to stop at. */
  indoors = false;
  private t = 0;
  private nextPat = 5; private nextGust = 24; private nextLinger = 9;
  private touched = 0;
  /** Where she wants to be, if not simply beside him, and which way she then faces. */
  readonly goal = new THREE.Vector3(); going = false; face = 0;
  /** Something she has set her mind on: nothing else happens meanwhile. */
  task: { at: THREE.Vector3; face: number } | null = null;
  constructor(private him: Person, private her: Person) {}

  get still() { return this.now === 'linger'; }
  get busy() { return this.now === 'pat' || this.now === 'shield' || this.now === 'wait'; }
  start(m: Moment) { this.now = m; this.t = 0; this.touched = 0; }

  /** After the usual glances are set, so that a moment can overrule them. */
  update(dt: number, stood: number, side: number, ready: boolean) {
    const { him, her } = this, p = him.root.position, h = her.root.position, away = Math.hypot(h.x - p.x, h.z - p.z), moving = stood === 0;
    this.t += dt; this.going = false;
    her.joy = her.crouch = 0; him.brace = 0;
    air.gust.value += ((this.now === 'shield' && this.t > 0.5 && this.t < 4.2 ? 1 : 0) - air.gust.value) * (1 - Math.exp(-2.6 * dt));
    if (this.task) { this.now = 'none'; this.going = true; this.goal.copy(this.task.at); this.face = this.task.face; this.nextPat = Math.max(this.nextPat, 6); return; }
    if (!ready) { if (this.busy) this.now = 'none'; return; } // a scene or the bike cuts the moment short

    if (moving && this.busy) this.now = 'none';
    if (this.indoors && (this.now === 'shield' || this.now === 'linger')) this.now = 'none';
    if (this.now === 'none') {
      if (moving) { this.nextPat = Math.max(this.nextPat, 4); if (!this.indoors && him.speed > 1 && (this.nextLinger -= dt) < 0) { this.nextLinger = rnd(18, 30); this.start('linger'); } }
      else {
        this.nextPat -= dt; this.nextGust -= dt;
        if (away > 2.4) this.start('wait');
        else if (!this.indoors && this.nextGust < 0 && stood > 2.5) { this.nextGust = rnd(45, 75); this.start('shield'); }
        else if (this.nextPat < 0) { this.nextPat = rnd(24, 40); this.start('pat'); }
      }
    }

    const a = him.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a), arm = side > 0 ? 'R' : 'L', other = side > 0 ? 'L' : 'R';
    if (this.now === 'linger') { // something in a window catches her eye
      this.face = Math.atan2(Math.sign(h.x || 1), -0.35);
      her.look.set(h.x + Math.sin(this.face) * 5, h.y + 2.6, h.z + Math.cos(this.face) * 5);
      if (this.t > 2.8 || away > 6 || (!him.speed && this.t > 0.8)) this.now = 'none';
    } else if (this.now === 'wait') { // he turns round and holds a hand out until she is there
      him.heading = Math.atan2(h.x - p.x, h.z - p.z); him.look.set(h.x, h.y + 0.9, h.z); her.look.set(p.x, p.y + 1.7, p.z);
      this.going = true; this.goal.set(p.x + (h.x - p.x) / away * 0.78, 0, p.z + (h.z - p.z) / away * 0.78); this.face = him.heading + Math.PI;
      if (this.t > 0.3) him.hold('R', v.set(p.x + fx * 0.5 + fz * 0.2, p.y + 1.12, p.z + fz * 0.5 - fx * 0.2), w.set(fx, -0.15, fz));
      if (away < 0.95) { her.hop = 1; this.start('pat'); this.nextPat = rnd(24, 40); }
      else if (this.t > 7) this.now = 'none';
    } else if (this.now === 'pat') {
      this.going = true; const dx = (h.x - p.x) / away, dz = (h.z - p.z) / away;
      this.goal.set(p.x + dx * 0.76, 0, p.z + dz * 0.76); this.face = Math.atan2(-dx + fx * 0.8, -dz + fz * 0.8);
      him.look.set(h.x, h.y + 0.95, h.z); him.mood = 1; her.look.set(p.x, p.y + 1.75, p.z);
      // the nearer hand, wherever she happens to stand
      if (away < 0.92 && this.t < 5.0) {
        const near = dx * fz - dz * fx > 0 ? 'R' : 'L', k = this.t - 0.9, rub = k > 0 && this.t < 4.2 ? 1 : 0, off = THREE.MathUtils.smoothstep(this.t, 4.2, 4.9); // lifted clear of her face before the arm drops
        this.touched += dt;
        her.crown(v); v.x -= dx * (0.10 + 0.035 * rub * Math.sin(k * 7)); v.z -= dz * (0.10 + 0.035 * rub * Math.sin(k * 7)); v.y += 0.05 + (rub ? 0.012 * Math.cos(k * 14) : 0.05) + 0.16 * off; v.x -= dx * 0.34 * off; v.z -= dz * 0.34 * off;
        him.hold(near, v, w.set(dx, -0.22, dz));
        if (this.touched > 0.7 && !off) { her.joy = 1; her.pressed = 1 + 0.6 * Math.sin(k * 7); }
      }
      if (this.t > 4.2) her.joy = 1;
      if (this.t > 5.0 && this.touched > 1) { her.hop = 2; this.now = 'none'; }
      else if (this.t > 7) this.now = 'none';
    } else if (this.now === 'shield') { // a heavy beat sends a gust down the street: he turns into it, she gets behind him
      const g = air.heartAt.value, d = Math.hypot(g.x - p.x, g.z - p.z), gx = (g.x - p.x) / d, gz = (g.z - p.z) / d;
      him.heading = Math.atan2(gx, gz); him.look.copy(g); him.mood = 0;
      this.going = this.t < 5.2; this.goal.set(p.x - gx * 0.74 + gz * side * 0.12, 0, p.z - gz * 0.74 - gx * side * 0.12); this.face = him.heading;
      if (this.t > 0.35 && this.t < 4.6) {
        him.brace = 1;
        him.hold(other, v.set(p.x + fx * 0.40 - fz * side * 0.02, p.y + 1.74, p.z + fz * 0.40 + fx * side * 0.02), w.set(fz * side, 0.25, -fx * side));
        him.hold(arm, v.set(p.x + fz * side * 0.62 - fx * 0.16, p.y + 1.16, p.z - fx * side * 0.62 - fz * 0.16), w.set(fz * side * 0.8 - fx * 0.3, -0.45, -fx * side * 0.8 - fz * 0.3));
      }
      if (this.t > 0.9 && this.t < 4.8) {
        her.crouch = 1; her.look.set(h.x + gx * 2, h.y + 0.2, h.z + gz * 2);
        const r = her.root.rotation.y, cx = Math.cos(r), sz = -Math.sin(r);
        for (const s of [-1, 1] as const) { her.crown(v, 0.62); v.x += cx * s * 0.20 + Math.sin(r) * 0.03; v.z += sz * s * 0.20 + Math.cos(r) * 0.03; her.hold(s > 0 ? 'R' : 'L', v, w.set(-cx * s * 0.5, 0.8, -sz * s * 0.5)); }
      } else if (this.t >= 4.8) her.look.set(p.x, p.y + 1.75, p.z);
      if (this.t > 5.6) { this.now = 'none'; this.nextPat = Math.max(this.nextPat, 3); }
    }
  }
}
