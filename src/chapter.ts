import * as THREE from 'three';
import { AIR, AIRS, air, beatPhase } from './air.ts';
import { Beads } from './beads.ts';
import { sound } from './sound.ts';
import type { Bond } from './bond.ts';
import type { Cast, Name } from './cast.ts';
import { type Ink, type Manner, Stub, type Tag, ticket } from './ink.ts';
import { Back, Loose } from './opening.ts';
import type { Bike } from './bike.ts';
import { ember } from './street.ts';
import { LOOKS, type Person, thing } from './people.ts';
import type { Lanes } from './lanes.ts';
import type { Journey } from './ride.ts';

// Chapter 1, "First shift". Head office sends him down into the diaphragm with the new courier: officially to look after her, really to read the samples on the doorsteps.
// Four workshops, four jars of used air, one door that is shut. The story is written as a script that runs a little every frame: `yield` means "until the next one".

type Scene = Generator<void, void, void>;
type Who = Name | 'him' | 'her';
type Line = [Who, string, Manner?];
const v = new THREE.Vector3(), w = new THREE.Vector3(), mid = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), smooth = THREE.MathUtils.smootherstep;
const turnTo = (a: THREE.Vector3, b: THREE.Vector3) => Math.atan2(b.x - a.x, b.z - a.z);
interface Spot { p: THREE.Vector3; n: THREE.Vector3; r: THREE.Vector3 }
/** Everybody's name and colour, and what they are in your own body. The card comes afterwards, on the road, when there is time to look at it. */
const WHO: Record<Who, Tag & { card: string; sub: string }> = {
  him: { name: 'YOU', col: '#3f4a6b', card: 'You', sub: 'a T cell. It hunts germs.' },
  her: { name: 'NO. 120', col: '#c51f26', card: 'No. 120', sub: 'a red blood cell. It carries your air.' },
  chief: { name: 'THE CHIEF', col: '#7a2a44', card: 'The Chief', sub: 'a dendritic cell. It shows T cells what to hunt.' },
  baker: { name: 'THE BAKER', col: '#b8612a', card: 'The Baker', sub: 'mitochondria. They burn air to give you energy.' },
  foreman: { name: 'THE ROPE MASTER', col: '#8a4a30', card: 'The Rope Yard', sub: 'your diaphragm. It pulls, and you breathe in.' },
  weaver: { name: 'THE BEAD MAKER', col: '#b0742a', card: 'The Bead Maker', sub: 'a ribosome. It threads you together, bead by bead.' },
  sorter: { name: 'THE POST OFFICE', col: '#a5566e', card: 'The Post Office', sub: 'the Golgi. It sends everything to the right address.' },
};
export interface View { eye: THREE.Vector3; at: THREE.Vector3; fov: number; cut: boolean }

export class FirstShift {
  readonly group = new THREE.Group();
  /** Where the camera stands while the story tells it to. */
  view: View | null = null;
  /** Where he walks by himself during a scene, and which way he then faces. */
  mark: { at: THREE.Vector3; face: number } | null = null;
  /** True while a scene plays: the keys turn pages instead of walking. */
  busy = false; finished = false;
  readonly done = { met: false, bakery: false, bread: false, ropes: false, asked: false, strip: false, weaver: false, sorting: false, quiet: false };
  cups = [false, false, false, false, false]; got = 0;
  private stub: Stub; private run: Scene | null = null; private dt = 0; private pressed = false; private t = 0; private hint = 3; private pointing = 0; private wasIn = '';
  private known = new Set<Who>(); private jars: { g: THREE.Group; look: THREE.ShaderMaterial | null; home: THREE.Vector3; n: THREE.Vector3; taken: boolean }[] = []; private spots: Record<string, Spot> = {};
  private bread = new THREE.Group(); private strip = new THREE.Group(); private scrap = new THREE.Group(); private beads = new THREE.Group(); private fire = 0.28; private key: THREE.MeshPhysicalMaterial | null = null; private lit = 0.12; private stripAt: Spot | null = null; private talker: Who | null = null; private gust = 0;

  constructor(private him: Person, private her: Person, private bond: Bond, private cast: Cast, private ink: Ink, private trip: Journey, private bike: Bike) {
    const parts = her.jar(); this.stub = new Stub(ink.page); trip.gate = () => this.may(); trip.leave = () => this.done.met && !this.busy;
    him.root.traverse((o) => { if (o instanceof THREE.SkinnedMesh && o.userData.stuff === 'charge') this.key = o.material as THREE.MeshPhysicalMaterial; });
    for (let i = 0; i < 4; i++) { const g = new THREE.Group(); let look: THREE.ShaderMaterial | null = null; for (const p of parts) { const m = new THREE.Mesh(p.g, this.jarStuff(p.name)); if (p.name === 'jar') m.renderOrder = 3; else if (p.name !== 'brass') look = m.material as THREE.ShaderMaterial; g.add(m); } g.scale.setScalar(1.45); g.visible = false; this.group.add(g); this.jars.push({ g, look, home: new THREE.Vector3(), n: new THREE.Vector3(), taken: false }); }
    if (this.jars[0].look) this.tint(0, 0);
    // bread, the weaver's message, and the piece of something that is nobody's
    const loaf = new THREE.LatheGeometry([[0.001, -0.03], [0.08, -0.03], [0.1, 0], [0.085, 0.035], [0.04, 0.055], [0.001, 0.058]].map(([a, b]) => new THREE.Vector2(a, b)), 16);
    [[-0.11, 0.05, 0.02], [0.11, 0.05, 0.03], [0, 0.05, -0.09], [0, 0.12, 0.0]].forEach(([x, y, z]) => { const m = thing('leather', loaf.clone(), [0.80, 0.42, 0.13]); m.position.set(x, y, z); this.bread.add(m); }); this.bread.add(thing('hair', new THREE.CylinderGeometry(0.24, 0.20, 0.035, 22), [0.30, 0.15, 0.07])); this.bread.visible = false;
    const ribbon = new THREE.PlaneGeometry(0.15, 1.05, 2, 24); { const P = ribbon.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i); P.setZ(i, 0.05 * Math.sin(y * 7)); P.setX(i, P.getX(i) + 0.05 * Math.sin(y * 4.3)); } ribbon.computeVertexNormals(); } const cloth = thing('cloth', ribbon, [0.86, 0.72, 0.48]); (cloth.material as THREE.Material).side = THREE.DoubleSide; this.strip.add(cloth);
    for (let i = 0; i < 12; i++) { const y = -0.47 + i * 0.085, m = thing('cloth', new THREE.BoxGeometry(0.13, 0.03, 0.012), [[0.62, 0.07, 0.07], [0.80, 0.42, 0.08], [0.36, 0.10, 0.16], [0.52, 0.24, 0.07]][(i * 7) % 4]); m.position.set(0.05 * Math.sin(y * 4.3), y, 0.05 * Math.sin(y * 7)); this.strip.add(m); }
    const bit = (path: number[][], r: number, c: number[], glow: number) => { const g = new THREE.Group(), at = path.map((p) => new THREE.Vector3(...(p as [number, number, number]))), m = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(...(c as [number, number, number])), roughness: 0.35, clearcoat: 0.6, emissive: new THREE.Color(...(c as [number, number, number])), emissiveIntensity: glow }); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(at), 40, r * 0.5, 7), m)); at.forEach((p, i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r * (0.95 + 0.3 * Math.sin(i * 2.7)), 14, 10), m); b.position.copy(p); g.add(b); }); return g; };
    this.scrap.add(bit([[-0.07, 0.01, 0], [-0.045, 0.045, 0.012], [-0.012, 0.02, 0], [0.005, 0.072, -0.008], [0.036, 0.038, 0.01], [0.044, -0.008, 0], [0.078, 0.022, 0.006]], 0.0125, [0.42, 0.78, 0.10], 0.9)); this.scrap.visible = false;
    for (let i = 0; i < 4; i++) this.beads.add(bit([[-0.066, 0.006, 0], [-0.033, 0.014 + 0.005 * i, 0], [0, 0.007, 0], [0.033, 0.016, 0], [0.066, 0.006, 0]], 0.0125, [[0.78, 0.36, 0.14], [0.70, 0.24, 0.12], [0.80, 0.50, 0.20], [0.62, 0.20, 0.20]][i], 0.12));
    this.group.add(this.bread, this.strip, this.scrap, this.beads); this.strip.visible = this.beads.visible = false;
    this.stage('chief', new THREE.Vector3(-1.3, 0, -9.9), 0.25); this.stub.show(this.jars.map((j) => j.taken), this.cups); this.play(this.opening());
  }
  private jarStuff(name: string) {
    if (name === 'jar') return new THREE.MeshPhysicalMaterial({ color: 0xfff4ea, transparent: true, opacity: 0.2, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02, depthWrite: false, envMapIntensity: 1.6 });
    const brass = name === 'brass'; return new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...AIRS(), c: { value: brass ? new THREE.Color(0.62, 0.36, 0.11) : LOOKS.used.color.clone() }, glow: { value: brass ? new THREE.Color(0, 0, 0) : LOOKS.used.glow.clone() } },
      vertexShader: 'varying vec3 vP, vN; void main() { vP = (modelMatrix * vec4(position, 1.)).xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }',
      fragmentShader: `uniform vec3 c, glow; varying vec3 vP, vN; ${AIR} void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vP); if (dot(n, V) < 0.) n = -n; float s = pow(max(dot(reflect(-V, n), normalize(uToHeart + vec3(0., .5, 0.))), 0.), 24.);
        vec3 o = c * vec3(1., .68, .48) * (.75 + .6 * max(n.y, 0.)) + s * vec3(1., .66, .4) * .7 + glow * .55 * (.85 + .3 * heartGlow(vP, uTime, uHeartAt)); gl_FragColor = vec4(haze(o, cameraPosition, vP), 1.); }` });
  }
  /** What is in jar `i`: 0 = fresh oxygen, 1 = used air. */
  private tint(i: number, k: number) { const u = this.jars[i].look!.uniforms; u.c.value.lerpColors(LOOKS.fresh.color, LOOKS.used.color, k); u.glow.value.lerpColors(LOOKS.fresh.glow, LOOKS.used.glow, k); }

  setLanes(L: Lanes) { this.trip.addLanes(L); this.open(); }
  /** The market has arrived: put its people and things where they belong. */
  private open() {
    const L = this.trip.lanes!, S = (k: string): Spot => { const q = L.spots[k], n = new THREE.Vector3(q[3], q[4], q[5]); return { p: new THREE.Vector3(q[0], q[1], q[2]), n, r: new THREE.Vector3().crossVectors(UP, n) }; };
    for (const k in L.spots) if (L.spots[k].length > 3) this.spots[k] = S(k);
    for (const [n, k] of [['baker', 'bakery'], ['weaver', 'weaver'], ['sorter', 'sorting'], ['foreman', 'ropes']] as const) { const s = this.spots[k]; this.stage(n, s.p, Math.atan2(s.n.x, s.n.z)); } this.cast.weaver.at.y += 0.34; { const s = this.spots.ropes; this.cast.foreman.at.addScaledVector(s.n, 0.35).addScaledVector(s.r, -0.5); this.cast.foreman.at.y = L.height(this.cast.foreman.at.x, this.cast.foreman.at.z); L.solid.push([this.cast.foreman.at.x, this.cast.foreman.at.z, 0.3]); }
    ['jarA', 'jarB', 'jarC', 'jarD'].forEach((k, i) => { const j = this.jars[i], s = this.spots[k]; j.home.copy(s.p); j.n.copy(s.n); j.g.position.copy(s.p); j.g.rotation.y = i * 1.9; });
    ['A', 'B', 'C', 'D', 'E'].forEach((k, i) => { const s = this.spots['sample' + k], o = i < 4 ? this.beads.children[i] : this.scrap; o.position.copy(s.p); o.rotation.y = Math.atan2(s.n.x, s.n.z); });
    this.stripAt = S('strip'); this.strip.position.copy(this.stripAt.p); this.strip.rotation.y = Math.atan2(this.stripAt.n.x, this.stripAt.n.z); this.bike.park(2.3, L.ends.south - 1.6, Math.PI + 0.18, L.height);
  }
  private stage(n: Name, at: THREE.Vector3, face: number) { const c = this.cast[n]; c.at.copy(at); c.face = face; c.who.root.position.copy(at); c.who.root.rotation.y = c.who.heading = face; }

  // --- the machinery of a scene ----------------------------------------------------------------------------------
  private play(s: Scene, by?: Spot) { if (this.bike.on) { this.bike.leave(this.him, this.her, this.trip.keep); if (by) this.aside(by); } this.run = s; this.busy = true; this.t = 0; this.ink.prompt(null); }
  private enter = false;
  /** Keys 1 to 3, for the bead maker. */
  pick(i: number) { this.picked = i; } private picked = -1;
  /** Goes on, or does the thing at hand. True if the press was ours. */
  press(code = 'KeyE') { this.struckAt = air.time.value; this.enter = code === 'Enter'; if (this.busy) { if (!this.ink.next()) this.pressed = true; return true; } if (this.ink.prompted && this.t > 0.7) { this.pressed = true; return true; } return false; }
  private *wait(s: number): Scene { for (let t = 0; t < s && !this.pressed; t += this.dt) yield; this.pressed = false; }
  private *hold(s: number, each: (k: number) => void): Scene { for (let t = 0; t < s; t += this.dt) { each(t / s); yield; } each(1); }
  /** One short sentence. Whoever is met for the first time gets a card later on. */
  private *line(who: Who, text: string, manner: Manner = 'say'): Scene { this.talker = who; this.meet(who); this.ink.say(text, this.mouth(who), manner, WHO[who]); sound.talk(who, text, manner !== 'say' && manner !== 'shout'); this.pressed = false; while (this.ink.talking) yield; this.pressed = false; }
  private bark(who: Who, text: string, manner: Manner = 'say') { this.ink.bark(text, this.mouth(who), manner, WHO[who]); sound.talk(who, text); }
  private cards: Who[] = []; private shown = 0; private calm = 0;
  private meet(who: Who) { if (!this.known.has(who)) { this.known.add(who); this.cards.push(who); } }
  /** The cards, one at a time, while nobody has anything else to do. */
  private album(dt: number) { if (this.busy) { this.calm = 0; if (this.shown) { this.shown = 0; this.ink.shut(); } return; } this.calm += dt; if (this.shown > 0) { if ((this.shown -= dt) <= 0) { this.shown = 0; this.calm = 0; this.ink.shut(); } } else if (this.cards.length && this.calm > (this.bike.on && this.bike.speed > 3 ? 2.2 : 12) && this.trip.where !== 'terrace') { const w = WHO[this.cards.shift()!]; this.ink.card(w.card, w.sub, w.col); sound.fx('paper', 0.3); this.shown = 6.5; } }
  /** A job for the hands: E until it is done, and twice as good on the heartbeat. `each`: how far along, how hard the last pull was, how long ago. */
  private *work(at: () => THREE.Vector3, label: string, need: number, each: (k: number, power: number, ago: number, struck: boolean) => void): Scene {
    this.busy = this.working = true; this.pressed = false; let score = 0, k = 0, ago = 9, power = 0; while (k < 0.985) { let struck = false; if (this.pressed && ago > 0.16 && score < need) { this.pressed = false; const p = beatPhase(this.struckAt), off = Math.abs(p - 0.1 - Math.round(p - 0.1)) * air.beat.value.x, good = off < 0.17; power = good ? 1 : 0.5; score += good ? 2 : 1; ago = 0; struck = true; this.ink.flash(good); if (good) sound.fx('good', 0.32); } ago += this.dt; k += (Math.min(score / need, 1) - k) * (1 - Math.exp(-7 * this.dt)); each(k, power, ago, struck); if (score < need) this.ink.prompt(at(), label, true); else this.ink.prompt(null); yield; } this.working = false; this.ink.prompt(null); this.pressed = false;
  }
  private working = false; private struckAt = 0;
  private body(n: Who) { return n === 'him' ? this.him : n === 'her' ? this.her : this.cast[n].who; }
  /** Just over somebody's mouth: that is where a bubble's tail points. */
  private mouth = (n: Who) => () => { const b = this.body(n).root.position; return w.set(b.x, b.y + (n === 'him' ? 1.80 : n === 'her' ? 0.90 : this.cast[n as Name].head), b.z); };
  private look(eye: THREE.Vector3, at: THREE.Vector3, fov: number, cut = true) { this.view = { eye: eye.clone(), at: at.clone(), fov, cut }; }
  /** Over the shoulder at whoever is talking. `s`: whom they came to see, and which way that one faces. */
  /** The bike waits a few steps to the side, out of the picture. */
  private aside(s: Spot) { for (const [n, r] of [[2.6, -5], [2.6, 5], [4, -6], [4, 6], [6, -4], [6, 4]]) { v.copy(s.p).addScaledVector(s.n, n).addScaledVector(s.r, r); if (this.trip.free(v.x, v.z)) { this.bike.park(v.x, v.z, Math.atan2(s.r.x, s.r.z) + (r > 0 ? Math.PI : 0), this.trip.height); return; } } }
  private shoot(who: Who, s: Spot, floor: number, first: boolean) {
    const deep = this.trip.where === 'lanes' && s !== this.spots.ropes, out = (n: number, r: number, y: number) => v.copy(s.p).addScaledVector(s.n, n).addScaledVector(s.r, r).setY(floor + y).clone();
    if (first) return this.look(out(4.3, 1.5, 1.95), out(0.8, 0, 1.25), 40);
    if (who === 'him') this.look(out(deep ? 0.55 : -0.2, -0.75, 1.62), out(2.5, 0.42, 1.62), 36); else if (who === 'her') this.look(out(deep ? 0.75 : 0.35, 0.65, 1.22), out(2.4, -0.62, 0.92), 36);
    else { const h = who === 'weaver' ? 1.18 : 1.62; this.look(out(2.75, -0.2, h + 0.08), out(0, 0.10, h + 0.06), 36); }
  }
  /** They stand before `s` and talk it through. */
  private *talk(s: Spot, lines: Line[], wide = true): Scene {
    const floor = this.trip.height(s.p.x + s.n.x * 2.3, s.p.z + s.n.z * 2.3), face = Math.atan2(-s.n.x, -s.n.z), a = v.copy(s.p).addScaledVector(s.n, 2.35).addScaledVector(s.r, 0.46).setY(floor).clone(), b = v.copy(s.p).addScaledVector(s.n, 2.25).addScaledVector(s.r, -0.62).setY(floor).clone();
    this.mark = { at: a, face }; this.beside = { at: b, face };
    if (wide) { this.shoot('him', s, floor, true); yield* this.wait(1.1); }
    for (const [who, text, manner] of lines) { this.shoot(who, s, floor, false); yield* this.line(who, text, manner); }
    this.talker = null; this.pressed = false;
  }
  private beside: { at: THREE.Vector3; face: number } | null = null;
  private end() { this.view = null; this.mark = this.beside = null; this.talker = null; this.pressed = false; }

  // --- the opening, above the city -----------------------------------------------------------------------------------
  private *opening(): Scene {
    const { him, her, ink, cast } = this, chief = cast.chief.at, rail = new THREE.Vector3(2.75, 0, -9.55); him.place(v.set(-0.5, 0, -6.2), Math.PI); her.place(rail.clone(), Math.PI + 0.9); him.mood = 0; this.mark = { at: new THREE.Vector3(-0.72, 0, -7.75), face: Math.PI - 0.25 }; this.beside = { at: rail, face: 2.5 };
    const from = new THREE.Vector3(0.4, 5.6, -13.4), to = new THREE.Vector3(0, 4.9, -15.6), at = new THREE.Vector3(0, 16, -200), card = ticket('Chapter one', 'First shift', 'The city', 'The lungs'), loose = new Loose(card.face); this.group.add(loose.mesh); him.root.visible = her.root.visible = false;
    // a ticket, loose in the wind over the city
    const LONG = 7.4; for (let t = 0; t < LONG && !this.pressed; t += this.dt) { loose.fly(smooth(t / LONG, -0.12, 1) * 0.96, t); const p = loose.mesh.position; this.look(v.lerpVectors(from, to, t / 9), w.copy(at).lerp(p, 0.10 * smooth(t, 0, 2)).clone(), 58, t === 0); yield; } this.pressed = false;
    // the gust
    const view = { eye: this.view!.eye.clone(), at: this.view!.at.clone(), fov: 58 }; yield* this.hold(0.62, (k) => { this.gust = 1.6 * k; air.gust.value = this.gust; loose.strike(k, view, card.W); }); loose.mesh.removeFromParent(); sound.fx('slap', 0.9); ink.page.append(card.el); void card.el.offsetWidth; card.el.classList.add('stuck'); let blow = 1; const calm = () => { blow = Math.max(blow - this.dt / 1.4, 0); air.gust.value = this.gust = blow; };
    for (let t = 0; t < 3.6 && !this.pressed; t += this.dt) { calm(); if (t > 1.3 && !card.el.classList.contains('hit')) { card.punch(); sound.fx('punch', 0.7); } yield; } if (!card.el.classList.contains('hit')) card.punch(); this.pressed = false;
    // and on its back: how this place works
    const back = new Back(card.W, card.H); back.draw(0); card.turn.append(back.el); card.el.classList.add('over'); for (let t = 0; t < 0.45; t += this.dt) { calm(); yield; } this.pressed = false; ink.turn(true);
    sound.fx('paper', 0.6); for (let open = true; open;) { calm(); back.draw(this.dt); if (this.pressed) { this.pressed = false; sound.fx('paper', 0.5); open = back.next(); card.el.classList.remove('flick'); void card.el.offsetWidth; card.el.classList.add('flick'); if (back.listening) break; } yield; } ink.turn(false);
    // the last card listens: from here on this city beats with the heart of whoever is playing
    this.beats = 0; for (let t = 0; back.listening && t < 45; t += this.dt) { calm(); if (this.pressed) { this.pressed = false; if (this.enter) break; sound.thump(); air.beat.value.z = 1; card.el.classList.remove('hit'); void card.el.offsetWidth; card.el.classList.add('hit'); const one = back.tap(performance.now() / 1000); if (one) { air.beat.value.set(one, this.struckAt - 0.1 * one, 2.2); this.own = Math.round(60 / one); } } air.beat.value.z = Math.max(air.beat.value.z - this.dt * 1.5, 0); back.draw(this.dt); yield; }
    this.quiet_ = false; if (this.own) { air.beat.value.z = 2.2; for (let t = 0; t < 2.4; t += this.dt) { back.draw(this.dt); yield; } }
    this.gust = 0; card.el.classList.add('away'); setTimeout(() => { card.el.remove(); }, 950); him.root.visible = her.root.visible = true;
    // the city wakes up to it
    sound.fx('paper', 0.6); air.beat.value.z = this.own ? 2.4 : 1; this.look(v.set(0, 5.6, -13.4), w.set(0, 34, -260).clone(), 60); yield* this.hold(this.own ? 4 : 1.6, () => {}); this.pressed = false;
    // his first morning
    ink.caption('Head office|High above the city.');
    const s: Spot = { p: chief, n: new THREE.Vector3(Math.sin(cast.chief.face), 0, Math.cos(cast.chief.face)), r: new THREE.Vector3(Math.cos(cast.chief.face), 0, -Math.sin(cast.chief.face)) }; const own = this.beside;
    const speak = function* (this: FirstShift, lines: Line[], first = false): Scene { yield* this.talk(s, lines, first); }.bind(this);
    this.keepHer = own; yield* speak([['chief', 'You are the new *guard?*'], ['him', 'Yes, Chief.'], ['chief', 'Then keep *her* safe.']], true); ink.caption(null);
    const T = new THREE.Vector3(3.4, 0, -10), eye = new THREE.Vector3(1.0, 1.32, -10.75); this.look(eye, v.set(2.95, 1.08, -9.62), 40); her.hop = 3; { const l = this.line('her', 'I can see the *heart!*'); while (!l.next().done) { if (!her.hop) her.hop = 1; her.look.copy(T).setY(1.3); yield; } }
    this.scrap.visible = true; this.showing = true; sound.fx('glow', 0.35); yield* speak([['chief', 'And find *this.* It does not belong here.']]);
    this.showing = false; this.scrap.visible = false;
    this.keepHer = null; this.talker = null; const near = new THREE.Vector3(0.42, 0, -8.05); this.beside = { at: near, face: turnTo(near, v.set(-0.72, 0, -7.75)) }; const his = new THREE.Vector3(-0.72, 0, -7.75); this.mark = { at: his, face: turnTo(his, near) - 0.3 }; this.pair = true; this.look(new THREE.Vector3(-0.35, 1.45, -5.0), v.set(-0.1, 1.15, -8.0), 40);
    for (let t = 0; t < 3.2 && her.root.position.distanceTo(near) > 0.25; t += this.dt) yield; her.hop = 2;
    const pair = function* (this: FirstShift, lines: Line[]): Scene { for (const [who, text, m] of lines) { if (who === 'her') this.look(v.set(-0.45, 1.36, -6.25), w.set(0.42, 0.95, -8.05).clone(), 36); else this.look(v.set(0.95, 1.38, -6.35), w.set(-0.72, 1.60, -7.75).clone(), 36); yield* this.line(who, text, m); } this.talker = null; }.bind(this);
    yield* pair([['her', "I'm *120!* You are... *Boss!*"], ['him', '...'], ['her', 'Come on, I have a *bike!*']]);
    this.look(new THREE.Vector3(-0.35, 1.5, -4.9), v.set(-0.1, 1.15, -8.0), 40); her.hop = 1; yield* this.wait(1.3);
    this.pair = false; this.done.met = true; while (!this.trip.lanes) yield; this.end(); this.seen = true; this.trip.go('lanes'); while (this.trip.cutting || this.trip.where !== 'lanes') yield; yield* this.arrive();
  }
  private keepHer: { at: THREE.Vector3; face: number } | null = null; private showing = false; private pair = false;

  /** Out of the door on the hill: the whole quarter lies below, and climbs up again on both sides. */
  private *arrive(): Scene {
    const { ink } = this, L = this.trip.lanes!, z = L.ends.south, y = L.height(0, z - 2); this.stub.el.classList.add('out'); for (const j of this.jars) j.g.visible = !j.taken; this.strip.visible = !this.done.strip; this.beads.visible = this.scrap.visible = true; this.scrap.scale.setScalar(1);
    const p = this.him.root.position, h = this.her.root.position; ink.caption('The diaphragm|The muscle that pulls in your breath.'); this.mark = { at: new THREE.Vector3(0.62, 0, z - 2.2), face: Math.PI - 0.3 }; this.beside = { at: new THREE.Vector3(-0.42, 0, z - 2.4), face: Math.PI + 0.2 };
    yield* this.hold(6.2, (k) => { const e = smooth(k, 0, 1); this.look(v.set(-9 + 9.6 * e, y + 21 - 18.2 * e, z - 14 + 16.4 * e), w.set(16 - 15 * e, y - 13 + 10 * e, z - 92).clone(), 62 - 6 * e, k === 0); });
    const at = (who: Who, x: number, to: THREE.Vector3, up: number) => this.look(v.set(x, y + 1.35, z - 4.6), w.set(to.x, to.y + up, to.z).clone(), 38);
    at('her', 0.75, h, 0.92); yield* this.line('her', 'Four shops, four *jars.* Hop on!'); void p;
    ink.caption(null); this.end();
  }

  // --- the four workshops -------------------------------------------------------------------------------------------
  private *bakery(): Scene {
    const s = this.spots.bakery; yield* this.talk(s, [['baker', 'My fire is *dying!* Pump the air!', 'shout']]);
    this.view = null; const l = this.spots.lever; this.mark = { at: v.copy(l.p).addScaledVector(l.n, 0.62).clone(), face: Math.atan2(-l.n.x, -l.n.z) }; this.talker = null; this.look(v.copy(l.p).addScaledVector(l.n, 2.6).addScaledVector(l.r, -1.7).setY(1.9), w.copy(l.p).addScaledVector(l.n, -0.9).addScaledVector(l.r, -0.6).setY(1.25).clone(), 44); yield* this.reach();
    // every pump is a breath of air for the fire, and the jar pays for it
    const r = this.him.root; yield* this.work(() => mid.copy(l.p).addScaledVector(l.n, 0.1).setY(1.62), 'Pump on the beat', 9, (k, power, ago, struck) => { const down = Math.sin(Math.min(ago / 0.5, 1) * Math.PI); if (struck) sound.fx('bellows', 0.7 + 0.4 * power, 0.9 + 0.3 * k); this.him.hold('R', v.copy(l.p).addScaledVector(l.n, 0.05).setY(1.42 - 0.34 * down), w.set(Math.sin(r.rotation.y), 0.1, Math.cos(r.rotation.y))); this.fire = 0.28 + 0.9 * k + 1.1 * power * Math.exp(-ago * 3.2); this.gust = 0.5 * power * down; this.tint(0, smooth(k, 0.1, 1)); });
    this.look(v.copy(this.jars[0].home).addScaledVector(s.n, 1.05).addScaledVector(s.r, 0.62).setY(1.30), w.copy(this.jars[0].home).addScaledVector(s.r, -0.22).setY(1.17).clone(), 40); this.fire = 1.3; sound.fx('clink', 0.4, 0.9); yield* this.hold(1.3, () => {}); this.fire = 1; this.gust = 0;
    yield* this.talk(s, [['baker', 'Look, that air is *used up.* Take it!']], false);
    this.view = null; this.mark = null; yield* this.collect(0);
    yield* this.talk(s, [['baker', 'And *bread* for the rope yard!']], false); this.done.bakery = this.done.bread = true; this.bread.visible = true; this.end();
  }
  private *ropes(): Scene {
    const s: Spot = { ...this.spots.ropes, p: this.cast.foreman.at }; if (!this.done.bread) { yield* this.talk(s, [['foreman', 'No bread, no *pull.*'], ['her', 'To the *bakery!*']]); this.end(); return; }
    yield* this.talk(s, [['foreman', '*Bread!* Everybody up! And you, *pull!*', 'shout']]); const L = this.trip.lanes!, { ink } = this; this.done.ropes = true; this.done.bread = false; this.bread.visible = false; this.talker = null;
    const D = this.spots.drum, side = D.r, c = v.copy(D.p).addScaledVector(D.n, 3.6).clone(), hook = new THREE.Vector3(c.x, L.height(c.x, c.z) + 1.5, c.z); this.look(v.copy(c).addScaledVector(side, 3.3).addScaledVector(D.n, 2.4).setY(L.height(c.x, c.z) + 1.6), w.copy(c).setY(L.height(c.x, c.z) + 0.75).clone(), 48);
    { const q = v.copy(c).addScaledVector(side, 0.52).addScaledVector(D.n, 0.35); q.y = L.height(q.x, q.z); this.mark = { at: q.clone(), face: Math.atan2(-D.n.x, -D.n.z) }; this.him.place(this.mark.at, this.mark.face); }
    yield* this.work(() => hook, 'Pull on the beat', 9, (k, power, ago, struck) => { const tug = power * Math.exp(-ago * 2.6), h = this.him.root.position; for (const [s, f] of [['R', 0.24], ['L', 0.46]] as const) this.him.hold(s, v.set(h.x, h.y + 1.0, h.z).addScaledVector(D.n, -f + 0.22 * tug).addScaledVector(side, -0.24), w.copy(D.n).multiplyScalar(-1).setY(0.1)); if (struck) { sound.fx('creak', 0.6, 0.8 + 0.3 * k); sound.talk('foreman', 'heave'); } L.pulling = Math.max(0.35 * k, power * Math.exp(-ago * 1.8)); this.gust = 0.45 * power * Math.exp(-ago * 2.4); });
    // one breath, for the whole town and for whoever is sitting in front of it
    L.pulling = 1; this.look(v.copy(D.p).addScaledVector(D.n, 13).addScaledVector(side, 5).setY(D.p.y + 1.6), w.copy(D.p).setY(D.p.y + 9).clone(), 62); const eye = this.view!.eye.clone(), at = this.view!.at.clone(); ink.title('Breathe in'); yield* this.hold(3.4, (k) => { const e = smooth(k, 0, 1); this.gust = 1.5 * Math.sin(Math.min(k * 1.15, 1) * Math.PI * 0.5); air.beat.value.z = 0.8 * k; this.look(v.copy(eye).setY(eye.y + 9 * e).addScaledVector(D.n, 6 * e), w.copy(at).setY(at.y + 3 * e).clone(), 62 + 8 * e, k === 0); });
    ink.title('And out'); const up = this.view!.eye.clone(), to = this.view!.at.clone(); yield* this.hold(3.0, (k) => { const e = smooth(k, 0, 1); this.gust = 1.5 * (1 - e) * (0.6 + 0.4 * Math.sin(k * 9)); air.beat.value.z = 0.8 * (1 - k); this.look(v.lerpVectors(up, eye, e), w.lerpVectors(to, at, e).clone(), 70 - 8 * e, false); }); ink.title(null); this.gust = 0; air.beat.value.z = 0;
    yield* this.talk(s, [['foreman', '*You* did that. One breath.'], ['her', 'Only *one?*'], ['foreman', 'Twenty thousand a *day!*']], false);
    this.view = null; this.mark = null; yield* this.collect(1); this.end();
  }
  private *weaver(): Scene {
    const s = this.spots.weaver; if (!this.done.strip) { this.done.asked = true; yield* this.talk(s, this.done.weaver ? [['weaver', 'Red and gold *stripes,* dear. Up the road!']] : [['weaver', 'The wind took my *pattern!*'], ['weaver', 'Red and gold stripes. *Find* it?']]); this.done.weaver = true; this.end(); return; }
    yield* this.talk(s, [['weaver', '*That* is it! Now, bead by bead.']]); const bench = new Beads(this.ink.page, (i) => this.pick(i)); this.picked = -1; this.working = true; this.talker = null; for (let rest = 0; !bench.full || rest < 0.9; rest += bench.full ? this.dt : 0) { if (this.picked >= 0) { const ok = bench.put(this.picked); this.picked = -1; sound.fx(ok ? 'clink' : 'no', ok ? 0.5 : 0.5, ok ? 1 + 0.08 * bench.count : 1); if (bench.full) sound.fx('good', 0.5); } bench.draw(this.dt); yield; } bench.gone(); this.working = false; this.pressed = false;
    yield* this.talk(s, [['weaver', 'There! A new bit of *eyelash.*'], ['her', 'Whose?'], ['weaver', 'The one *playing,* dear.']], false); this.view = null; this.mark = null; yield* this.collect(2); this.end();
  }
  private *sorting(): Scene {
    yield* this.talk(this.spots.sorting, [['sorter', 'This parcel has *no address.*'], ['him', 'Who sent it?'], ['sorter', 'The *last house.* Nobody opens there now.']]); this.view = null; this.mark = null; yield* this.collect(3); this.done.sorting = true; this.end();
  }
  private *quiet(): Scene {
    const s = this.spots.sampleE, floor = this.trip.height(s.p.x + s.n.x, s.p.z + s.n.z); this.mark = { at: v.copy(s.p).addScaledVector(s.n, 1.0).addScaledVector(s.r, 0.32).setY(floor).clone(), face: Math.atan2(-s.n.x, -s.n.z) }; this.beside = { at: v.copy(s.p).addScaledVector(s.n, 1.9).addScaledVector(s.r, -0.9).setY(floor).clone(), face: Math.atan2(-s.n.x, -s.n.z) };
    const wide = () => this.look(v.copy(s.p).addScaledVector(s.n, 3.9).addScaledVector(s.r, 1.5).setY(floor + 1.7), w.copy(s.p).addScaledVector(s.n, 0.8).setY(floor + 1.35).clone(), 42), close = () => this.look(v.copy(s.p).addScaledVector(s.n, 0.62).addScaledVector(s.r, 0.20).setY(s.p.y + 0.12), s.p, 34), him = () => this.look(v.copy(s.p).addScaledVector(s.n, 0.12).addScaledVector(s.r, -0.55).setY(floor + 1.55), w.copy(this.him.root.position).setY(floor + 1.66).clone(), 36), her = () => this.look(v.copy(s.p).addScaledVector(s.n, 0.35).addScaledVector(s.r, -0.72).setY(floor + 1.30), w.copy(this.beside!.at).setY(floor + 0.95).clone(), 36);
    const say = function* (this: FirstShift, who: Who, text: string, m: Manner = 'say'): Scene { yield* this.line(who, text, m); this.talker = null; }.bind(this);
    wide(); yield* say('her', 'It is so *quiet.*', 'whisper'); close(); sound.fx('glow', 0.5, 0.75, 0.8); yield* this.wait(2.2); this.lit = 3.2; this.cups[4] = true;
    her(); yield* say('her', 'Boss? Your key is *glowing!*'); him(); yield* say('him', 'The Chief\'s *shape.* It is here.', 'think'); yield* say('him', this.got === 4 ? '...Come. Our *train.*' : '...Come. More *jars.*'); this.lit = 0.9; this.done.quiet = true; this.end();
  }
  private *sample(i: number): Scene {
    const s = this.spots['sample' + 'ABCDE'[i]]; this.mark = { at: v.copy(s.p).addScaledVector(s.n, 1.3).addScaledVector(s.r, 0.45).clone(), face: Math.atan2(-s.n.x, -s.n.z) + 0.4 }; this.look(v.copy(s.p).addScaledVector(s.n, 0.75).addScaledVector(s.r, -0.24).setY(s.p.y + 0.14), s.p, 36); yield* this.wait(0.9); const first = !this.cups.some(Boolean); this.cups[i] = true;
    this.look(v.copy(s.p).addScaledVector(s.n, 0.10).addScaledVector(s.r, 0.05).setY(s.p.y + 0.14), w.copy(this.mark.at).setY(s.p.y + 0.22).clone(), 40, true); this.talker = 'him'; yield* this.line('him', ['Not *this* one.', 'Not this one *either.*', 'No.', '*Harmless.*'][i], 'think');
    if (first) { this.look(v.copy(this.her.root.position).addScaledVector(s.n, 1.5).setY(this.her.root.position.y + 1.2), w.copy(this.her.root.position).setY(this.her.root.position.y + 0.9).clone(), 38); yield* this.line('her', 'What is it?'); this.look(v.copy(s.p).addScaledVector(s.n, 0.10).addScaledVector(s.r, 0.05).setY(s.p.y + 0.14), w.copy(this.mark!.at).setY(s.p.y + 0.22).clone(), 38); yield* this.line('him', 'Nothing.'); } this.end();
  }
  private *fetch(): Scene {
    const s = this.stripAt!; this.mark = { at: v.copy(s.p).addScaledVector(s.n, 0.55).clone(), face: Math.atan2(-s.n.x, -s.n.z) }; this.look(v.copy(s.p).addScaledVector(s.n, 2.7).addScaledVector(s.r, 1.3).setY(s.p.y - 0.3), w.copy(s.p).addScaledVector(s.n, 0.3).setY(s.p.y - 0.45).clone(), 40); yield* this.reach(); const from = s.p.clone(), r = this.him.root;
    yield* this.hold(1.7, (k) => { const q = smooth(k, 0.35, 1); this.strip.position.set(from.x + s.n.x * 0.25 * q, from.y - 0.55 * q, from.z + s.n.z * 0.25 * q); this.him.hold('R', v.copy(this.strip.position).setY(this.strip.position.y + 0.02), w.set(Math.sin(r.rotation.y), 0.5, Math.cos(r.rotation.y))); }); this.strip.visible = false; this.done.strip = true; sound.fx('paper', 0.5); this.bark('her', '*Got* it!'); this.end();
  }
  /** Until he has got to his mark. */
  private *reach(): Scene { for (let t = 0; t < 2.6 && this.mark && Math.hypot(this.mark.at.x - this.him.root.position.x, this.mark.at.z - this.him.root.position.z) > 0.12; t += this.dt) yield; }

  // --- a jar, from the shelf to her back ------------------------------------------------------------------------------
  private hands(at: THREE.Vector3, wide = 0.075) { const r = this.her.root.rotation.y, cx = Math.cos(r), sz = -Math.sin(r); for (const s of [-1, 1] as const) this.her.hold(s > 0 ? 'R' : 'L', v.set(at.x + cx * s * wide, at.y, at.z + sz * s * wide), w.set(Math.sin(r), 0.25, Math.cos(r))); }
  private *collect(i: number): Scene {
    const { him, her } = this, j = this.jars[i], h = her.root.position, p = him.root.position, high = i === 1, floor = this.trip.height(j.home.x + j.n.x, j.home.z + j.n.z), face = Math.atan2(-j.n.x, -j.n.z), r = new THREE.Vector3().crossVectors(UP, j.n), at = j.g.position, home = j.home.clone();
    this.beside = { at: v.copy(home).addScaledVector(j.n, 0.62).setY(floor).clone(), face }; this.mark = { at: v.copy(home).addScaledVector(j.n, high ? 0.75 : 1.5).addScaledVector(r, high ? -0.75 : -0.95).setY(floor).clone(), face: face + 0.5 };
    if (p.distanceTo(this.mark.at) > 1.3) him.place(this.mark.at, face + 0.5); if (h.distanceTo(this.beside.at) > 2.2) her.place(v.copy(this.beside.at).addScaledVector(j.n, 1.1), face); // the picture cuts here, so nobody sees them hurry
    this.look(v.copy(home).addScaledVector(j.n, 2.9).addScaledVector(r, 1.5).setY(floor + 1.5), w.copy(home).addScaledVector(j.n, 0.5).setY(floor + 1.05).clone(), 42); for (let t = 0; t < 3 && Math.hypot(h.x - this.beside.at.x, h.z - this.beside.at.z) > 0.2; t += this.dt) { her.look.copy(home); yield; }
    if (high) { // on her toes, and two jumps, and still not
      her.hop = 3; yield* this.hold(2.0, () => { her.look.copy(home); this.hands(mid.set(h.x + Math.sin(face) * 0.26, h.y + 1.20, h.z + Math.cos(face) * 0.26)); }); { const l = this.line('her', '...*Boss?*'); while (!l.next().done) { her.look.set(p.x, p.y + 1.75, p.z); yield; } } this.talker = null; yield* this.reach(); him.fold = 0;
      yield* this.hold(2.7, (k) => { const t = k * 2.7, down = smooth(t, 1.0, 2.0), y = him.root.rotation.y; this.mark!.face = t < 1.0 ? turnTo(p, home) : turnTo(p, h); this.beside!.face = turnTo(h, p); mid.set(h.x + (p.x - h.x) * 0.36, h.y + 0.74, h.z + (p.z - h.z) * 0.36); if (t > 0.75) at.lerpVectors(home, mid, down).y += 0.10 * Math.sin(down * Math.PI);
        him.look.copy(t < 1.0 ? home : v.set(h.x, h.y + 0.9, h.z)); him.mood = t > 1.4 ? 1 : 0; her.look.copy(t < 2.2 ? at : v.set(p.x, p.y + 1.75, p.z)); if (t > 0.15 && t < 2.5) him.hold('R', mid.copy(at).setY(at.y + 0.09), w.set(Math.sin(y), 0.1, Math.cos(y))); if (t > 1.5) this.hands(mid.copy(at).setY(at.y + 0.06)); }); her.hop = 1;
    } else yield* this.hold(1.6, (k) => { const t = k * 1.6; her.look.copy(at); mid.set(h.x + Math.sin(face) * 0.27, h.y + 0.66, h.z + Math.cos(face) * 0.27); at.lerpVectors(home, mid, smooth(t, 0.75, 1.35)); if (t > 0.2) this.hands(mid.copy(at).setY(at.y + 0.07)); });
    const start = at.clone(); yield* this.hold(0.8, (k) => { const e = smooth(k, 0, 1), y = her.root.rotation.y; her.slot(this.got, mid); at.lerpVectors(start, mid, e).y += 0.42 * Math.sin(e * Math.PI); j.g.scale.setScalar(1.45 - 0.45 * e); j.g.rotation.y += this.dt * 2; if (e < 0.7) her.hold('R', v.copy(at), w.set(-Math.sin(y), 0.6, -Math.cos(y))); her.look.set(p.x, p.y + 1.75, p.z); }); // over the shoulder into the rack
    j.taken = true; j.g.visible = false; her.cargo[this.got++] = 'used'; her.hop = this.got === 4 ? 3 : 1; const joy = ['One!', '*Two!*', 'Three! *One* more!', '*Four!* All of them!'][this.got - 1]; sound.fx('clink', 0.6); sound.fx('good', 0.35); this.bark('her', joy, this.got === 4 ? 'shout' : 'say'); yield* this.hold(0.9, () => { her.joy = 1; });
  }

  // --- walking about ------------------------------------------------------------------------------------------------------
  /** The gate opens when the work is done; until then she says what is missing. */
  private refused = 0;
  private may() { const ok = this.got === 4 && this.done.quiet; if (!ok && !this.busy && this.refused <= 0) { this.refused = 5; this.bark(this.got < 4 ? 'her' : 'him', this.got < 4 ? `${['Four', 'Three', 'Two', 'One'][this.got]} more *${this.got === 3 ? 'jar' : 'jars'}* first!` : 'The *last house* first.'); } return ok && !this.busy; }
  /** Everything he could do here, in the order it makes sense. `todo`: what the strip over the map says; the first one that has it is where the map leads. */
  private jobs(): { at: THREE.Vector3; r: number; label: string; play: () => Scene; bang: boolean; todo: string; by: Spot }[] {
    const D = this.done, S = this.spots, list: ReturnType<FirstShift['jobs']> = [], add = (k: Spot | null, r: number, label: string, play: () => Scene, bang: boolean, todo = '') => { if (k) list.push({ at: k.p, r, label, play, bang, todo, by: k }); };
    const yard = { ...S.ropes, p: this.cast.foreman.at }; if (!D.bakery) add(S.bakery, 4, 'Talk', () => this.bakery(), true, 'Ride to the bakery'); if (D.asked && !D.strip) add(this.stripAt, 2.6, 'Take it down', () => this.fetch(), true, 'Find the striped pattern'); if (D.strip && !this.jars[2].taken) add(S.weaver, 4, 'Talk', () => this.weaver(), true, 'Give the pattern back');
    if (!D.ropes) add(yard, 3.6, D.bread ? 'Give the bread' : 'Talk', () => this.ropes(), D.bread || !D.bakery, D.bread ? 'Bring bread to the rope yard' : ''); if (!D.strip) add(S.weaver, 4, 'Talk', () => this.weaver(), !D.asked, D.asked ? '' : 'Visit the bead maker'); if (!D.sorting) add(S.sorting, 4, 'Talk', () => this.sorting(), true, 'Ride to the post office');
    if (!D.quiet) add(S.sampleE, 3, 'Look closer', () => this.quiet(), D.sorting, D.sorting ? 'Look at the last house' : ''); ['A', 'B', 'C', 'D'].forEach((k, i) => { if (!this.cups[i]) add(S['sample' + k], 1.7, 'Look at the sample', () => this.sample(i), false); }); return list;
  }
  /** Where to now, and what for. Null while a scene plays. */
  get goal(): { at: THREE.Vector3; text: string } | null { if (this.busy) return null; if (this.trip.where === 'street') return this.got === 4 ? { at: STATION, text: 'Up to the station' } : null; if (this.trip.where !== 'lanes') return null; const j = this.jobs().find((q) => q.todo); return j ? { at: j.at, text: j.todo } : { at: this.spots.gate.p, text: 'Ride to the train' }; }
  private bang = new Map<string, HTMLElement>();
  private point(at: THREE.Vector3) { const { her } = this, h = her.root.position, d = Math.hypot(at.x - h.x, at.z - h.z) || 1, dx = (at.x - h.x) / d, dz = (at.z - h.z) / d, r = her.root.rotation.y, right = dx * Math.cos(r) - dz * Math.sin(r) > 0 ? 'R' : 'L'; her.look.copy(at); her.hold(right, v.set(h.x + dx * 0.42, h.y + 0.80 + THREE.MathUtils.clamp((at.y - 0.8) * 0.12, -0.12, 0.2), h.z + dz * 0.42), w.set(dx, 0.05, dz)); }

  private rode = 0;
  private free(dt: number) {
    const { him, her, bond, ink, bike } = this, p = bike.on ? bike.root.position : him.root.position, where = this.trip.where; type Job = ReturnType<FirstShift['jobs']>[0]; let best = null as Job | null, near = 1e9; this.refused -= dt; const jobs = where === 'lanes' ? this.jobs() : [];
    for (const j of jobs) { const d = Math.hypot(j.at.x - p.x, j.at.z - p.z), r = j.r + (bike.on ? 1.6 : 0); const q = (d / r) * (j.todo ? 0.4 : 1); if (d < r && q < near) { near = q; best = j; } }
    const goal = this.goal; ink.mark([...(goal && best?.at !== goal.at ? [{ x: goal.at.x, y: this.trip.height(goal.at.x, goal.at.z) + 2.5, z: goal.at.z, main: true }] : []), ...jobs.filter((j) => j.bang && j !== best && j.at !== goal?.at && Math.hypot(j.at.x - p.x, j.at.z - p.z) < 30).map((j) => ({ x: j.at.x, y: this.trip.height(j.at.x, j.at.z) + 2.35, z: j.at.z }))]);
    const b = bike.root.position, saddle = !bike.on && where === 'lanes' && !best && Math.hypot(b.x - p.x, b.z - p.z) < 1.9, slow = Math.abs(bike.speed) < 7;
    if (best && slow && !bond.busy) ink.prompt(v.copy(best.at).setY(Math.max(best.at.y, this.trip.height(best.at.x, best.at.z) + 1.05)), best.label); else if (saddle && !bond.busy) ink.prompt(v.copy(b).setY(b.y + 1.05), 'Ride'); else ink.prompt(null);
    if (this.pressed) { this.pressed = false; if (best && slow) { ink.quiet(); return this.play(best.play(), best.by); } if (saddle) { bike.mount(him, her); if (!this.rode++) this.bark('her', 'Hold *W!* And *Shift* for fast!'); return; } }
    if (him.speed > 0.1 || bike.on) { this.hint = Math.min(this.hint, 3); this.pointing = 0; } if (best || bond.busy || bike.on) { this.hint = 6; return; }
    // she knows the way
    if (!goal) return; const far = Math.hypot(goal.at.x - p.x, goal.at.z - p.z) > 45 && where === 'lanes' && !saddle;
    if (him.speed < 0.1 && !this.shown && (this.hint -= dt) < 0) { this.hint = 11; this.pointing = 2.6; this.bark('her', where === 'street' ? 'Up those *stairs!*' : saddle ? '*E* to hop on!' : far ? 'Let us take the *bike!*' : '*This* way!'); }
    if ((this.pointing -= dt) > 0) { const to = far ? b : goal.at; her.heading = turnTo(her.root.position, to); this.point(to); }
  }

  update(dt: number, time: number) {
    const { him, her, bond, trip, ink, bike } = this, where = trip.where, L = trip.lanes; this.dt = dt; this.t += dt; bond.task = null;
    if (where !== this.wasIn) { const first = this.wasIn; this.wasIn = where; if (where === 'lanes' && !this.busy) { if (!this.seen) { this.seen = true; this.play(this.arrive()); } } if (where === 'street' && first === 'lanes' && this.got === 4 && !this.told) { this.told = true; ink.caption('The big vein|The way home to your heart.'); setTimeout(() => ink.caption(null), 5200); } if (where === 'lungs' && this.got === 4 && !this.finished) { this.finished = true; this.play(this.curtain()); } }
    this.group.visible = where === 'lanes' || (where === 'terrace' && !this.done.met); bike.root.visible = where === 'lanes'; this.jars.forEach((j) => { if (!j.taken && where === 'lanes') j.g.visible = Math.hypot(j.home.x - him.root.position.x, j.home.z - him.root.position.z) < 45 && (!this.view || this.view.eye.distanceTo(j.g.getWorldPosition(w)) > 0.95); });
    if (this.run) { if (this.run.next().done) { this.run = null; this.busy = false; this.t = 0; if (this.view) this.end(); this.hint = 4; } } else this.free(dt);
    if (this.busy) { if (!this.working) ink.prompt(null); ink.mark([]); const b = this.keepHer ?? this.beside; if (b) bond.task = { at: b.at, face: b.face }; }
    this.album(dt); this.beats += dt / air.beat.value.x; if (!this.busy) air.beat.value.z = Math.max(air.beat.value.z - dt * 0.7, 0); this.stub.show(this.jars.map((j) => j.taken), this.cups);
    // everyone looks at whoever is speaking, and whoever is speaking uses their hands
    const T = this.talker, focus = T ? this.mouth(T)().clone() : null; if (T && focus) { if (T !== 'him') him.look.copy(focus); if (T !== 'her') her.look.copy(focus); }
    if (this.busy) { him.fold = this.done.met || T === 'chief' ? 0 : 0; if (T === 'him' && focus) { const c = this.pair ? null : this.nearest(); him.look.copy(c ? this.mouth(c)() : this.mouth('her')()); } if (T === 'her') her.look.copy(this.mouth('him')()); }
    for (const n in this.cast) { const c = this.cast[n as Name], here = c.home === where && (n !== 'chief' || where === 'terrace'), d = Math.hypot(c.at.x - p0.copy(him.root.position).x, c.at.z - p0.z); c.who.root.visible = here && d < 26; if (!c.who.root.visible) continue;
      const me = c.who.root.position, r = c.who.root.rotation.y, on = T === n; c.who.look.copy(focus && !on ? focus : d < 5 ? v.set(him.root.position.x, him.root.position.y + 1.7, him.root.position.z) : v.set(me.x + Math.sin(c.face + 0.5 * Math.sin(time * 0.3 + c.at.x)) * 4, me.y + 1.3, me.z + Math.cos(c.face + 0.5 * Math.sin(time * 0.3 + c.at.x)) * 4)); c.who.mood = d < 5 && n !== 'chief' ? 1 : 0;
      if (n === 'chief' && this.showing) { const at = v.set(me.x + Math.sin(r) * 0.42 + Math.cos(r) * 0.16, me.y + 1.42, me.z + Math.cos(r) * 0.42 - Math.sin(r) * 0.16); this.scrap.position.copy(at).y += 0.09; this.scrap.scale.setScalar(1.5); this.scrap.rotation.y = time * 0.9; c.who.hold('R', at, w.set(Math.sin(r), 0.5, Math.cos(r))); }
      else if (on || (n !== 'chief' && n !== 'foreman')) { const small = n === 'weaver' ? 0.62 : 1, beat = on ? 1 : 0.35; for (const [s, k] of [['R', 1], ['L', -1]] as const) { if (n === 'chief' && k < 0) continue; const wave = Math.sin(time * (3.1 + 0.4 * k) + k) * beat; c.who.hold(s, v.set(me.x + Math.sin(r) * 0.40 * small + Math.cos(r) * k * 0.20 * small, me.y + (on ? 1.18 : 1.05) * small + 0.05 * wave, me.z + Math.cos(r) * 0.40 * small - Math.sin(r) * k * 0.20 * small), w.set(Math.sin(r), 0.25 + 0.3 * wave, Math.cos(r))); } }
      c.who.update(dt, time + c.at.x, () => c.at.y); }
    if (T === 'him' && !this.bread.visible && this.view) him.hold('R', v.set(him.root.position.x + Math.sin(him.root.rotation.y) * 0.38 + Math.cos(him.root.rotation.y) * 0.2, him.root.position.y + 1.12 + 0.03 * Math.sin(time * 4), him.root.position.z + Math.cos(him.root.rotation.y) * 0.38 - Math.sin(him.root.rotation.y) * 0.2), w.set(Math.sin(him.root.rotation.y), 0.25, Math.cos(him.root.rotation.y)));
    if (this.bread.visible && bike.on) { bike.spot(0, 0.88, -0.90, this.bread.position); this.bread.quaternion.copy(bike.root.quaternion); } else if (this.bread.visible) { this.bread.rotation.set(0, 0, 0); const p = him.root.position, r = him.root.rotation.y, sx = Math.sin(r), cx = Math.cos(r); him.fold = 0; this.bread.position.set(p.x + sx * 0.44, p.y + 1.10, p.z + cx * 0.44); this.bread.rotation.y = r; for (const [s, k] of [['R', 1], ['L', -1]] as const) him.hold(s, v.set(p.x + sx * 0.36 + cx * k * 0.17, p.y + 1.07, p.z + cx * 0.36 - sx * k * 0.17), w.set(sx, 0, cx)); }
    if (this.key) this.key.emissiveIntensity += (this.lit * (0.8 + 0.2 * Math.sin(time * 5)) - this.key.emissiveIntensity) * (1 - Math.exp(-2.5 * dt));
    if (L && where === 'lanes') { if (L.update(dt, this.fire) && !this.busy) { this.gust = 0; this.breath = 1; if (Math.hypot(him.root.position.x - this.cast.foreman.at.x, him.root.position.z - this.cast.foreman.at.z) < 9 && Math.random() < 0.6) this.bark('foreman', '*Pull!*', 'shout'); } this.breath = Math.max(this.breath - dt / 1.6, 0); air.gust.value = Math.max(this.gust, 0.35 * Math.sin(this.breath * Math.PI)); } else ember.value = 0.3;
    if (!this.strip.visible) return; this.strip.rotation.z = 0.12 * Math.sin(time * 1.7);
  }
  private breath = 0; private seen = false; private told = false;
  private nearest() { let n: Name | null = null, d = 3.6; for (const k in this.cast) { const c = this.cast[k as Name]; const q = Math.hypot(c.at.x - this.him.root.position.x, c.at.z - this.him.root.position.z); if (c.home === this.trip.where && q < d) { d = q; n = k as Name; } } return n; }
  /** How often the heart has beaten since the player found it, and whether it is really theirs. */
  private beats = 0; private own = 0; private quiet_ = true;
  get silent() { return this.quiet_; } /** How loud the bakery's fire is from here. */
  heatAt(p: THREE.Vector3) { const s = this.spots.bakery; return s ? this.fire * Math.max(0, 1 - Math.hypot(s.p.x - p.x, s.p.z - p.z) / 13) ** 2 : 0; }
  private *curtain(): Scene {
    const { ink, her } = this; ink.caption('The lungs|Used air out. Fresh air in.'); her.hop = 3; yield* this.wait(0.8); yield* this.line('her', 'We *made* it, Boss!'); this.talker = null; ink.caption(null); this.stub.el.classList.remove('out'); const n = Math.round(this.beats), laps = Math.max(1, Math.round((this.beats * air.beat.value.x) / 60));
    air.beat.value.z = 1.2; ink.title(`${n.toLocaleString('en').replace(/,/g, ' ')} beats`, `${this.own ? 'Your heart, since you started playing.' : 'One heart, since you started playing.'}|Your real red cells went round your body about ${laps === 1 ? 'once' : laps + ' times'}.`); sound.fx('chime', 0.5); yield* this.wait(9); ink.title('End of chapter one', 'Next: first breath'); yield* this.wait(5); ink.title(null); this.stub.el.classList.add('out');
  }

  /** For testing: jump to a point in the story. */
  skip(...names: (keyof FirstShift['done'])[]) { this.quiet_ = this.working = false; this.run = null; this.group.children.filter((c) => c instanceof THREE.Mesh && c.geometry instanceof THREE.PlaneGeometry).forEach((c) => c.removeFromParent()); this.him.root.visible = this.her.root.visible = true; this.ink.turn(false); this.busy = false; this.end(); this.ink.quiet(); this.ink.caption(null); this.ink.page.querySelectorAll('.ticket').forEach((e) => e.remove()); this.stub.el.classList.add('out'); this.showing = this.pair = false; this.scrap.scale.setScalar(1); this.keepHer = null; this.done.met = true; for (const n of names) this.done[n] = true; if (this.trip.lanes) { this.seen = true; for (const j of this.jars) j.g.visible = !j.taken; this.strip.visible = !this.done.strip; this.beads.visible = this.scrap.visible = true; } }
}
const p0 = new THREE.Vector3(), STATION = new THREE.Vector3(5.05, 1.6, -14.75);
