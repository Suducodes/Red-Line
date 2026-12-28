import * as THREE from 'three';
import { air, beatPhase, rolled } from './air.ts';

// Everything written in this world: hand-drawn comic letters, speech bubbles, captions, and the paper ticket that carries a chapter.
// The letters are pen strokes, not a font: nothing to download, sharp at any size, and no two alike.

const PEN: Record<string, [number, string]> = {
  A: [78, '6,100 40,1 74,100|18,65 63,63'], B: [66, '11,2 12,100|~9,3 46,1 57,22 44,44 13,48|~13,48 56,49 64,75 47,98 11,99'], C: [72, '~67,20 45,1 15,20 7,54 20,90 46,100 69,83'], D: [74, '12,2 13,99|~7,3 45,5 69,38 63,76 40,97 11,99'],
  E: [62, '58,2 12,4 12,98 60,97|12,50 50,48'], F: [58, '58,2 12,4 12,100|12,51 49,49'], G: [77, '~68,19 45,1 15,21 7,56 22,92 48,100 67,86 70,59|43,59 75,57'], H: [74, '12,1 12,100|63,1 62,100|12,51 62,48'],
  I: [24, '12,2 12,100'], J: [62, '~53,2 53,64 45,93 24,100 7,82'], K: [68, '12,1 12,100|61,2 14,57|27,46 64,100'], L: [57, '12,1 12,98 55,96'], M: [92, '9,100 17,2 45,64 72,2 82,100'], N: [75, '12,100 12,2 62,98 62,1'],
  O: [80, '~40,1 14,18 7,54 19,89 42,100 64,87 73,50 63,14 40,1'], P: [64, '12,2 12,100|~9,3 48,1 59,26 47,50 13,55'], Q: [82, '~40,1 14,18 7,54 19,89 42,100 64,87 73,50 63,14 40,1|47,72 78,106'], R: [68, '12,2 12,100|~9,3 48,1 58,25 46,48 13,52|32,52 65,100'],
  S: [62, '~57,14 36,1 14,17 20,41 46,54 57,76 41,99 19,98 5,83'], T: [70, '3,4 67,2|36,4 36,100'], U: [74, '~10,1 10,60 20,94 40,100 58,90 63,54 63,1'], V: [72, '5,1 36,99 67,1'], W: [100, '5,1 24,98 48,34 71,98 93,1'], X: [70, '7,2 63,100|62,1 5,100'], Y: [68, '5,1 35,50 64,1|35,50 34,100'], Z: [68, '8,4 60,2 7,97 64,95'],
  0: [68, '~34,1 11,20 7,54 17,90 35,100 54,86 61,48 52,12 34,1'], 1: [38, '8,20 24,2 24,100'], 2: [64, '~9,22 24,2 47,5 53,28 36,58 8,97 58,96'], 3: [62, '~10,10 34,1 52,18 44,42 24,47 48,52 56,76 38,99 8,88'], 4: [68, '44,100 45,2 6,68 62,66'], 5: [62, '53,3 16,4 12,45|~12,45 38,38 55,62 45,95 8,92'], 6: [64, '~48,4 20,22 8,62 22,97 47,94 54,70 36,52 12,66'], 7: [60, '7,4 54,3 24,100'], 8: [64, '~32,48 11,24 32,1 51,23 32,48 9,74 32,100 55,74 32,48'], 9: [62, '~50,34 26,48 9,28 27,2 49,14 50,50 36,100'],
  '.': [24, '10,95 13,98'], ',': [26, '14,92 8,114'], '!': [28, '14,1 13,70|12,95 14,98'], '?': [58, '~7,16 26,1 49,14 44,40 27,54 26,71|25,95 27,98'], "'": [20, '11,1 8,24'], '"': [34, '10,1 9,22|24,1 23,22'], '-': [48, '8,54 39,53'], ':': [26, '11,42 13,45|11,86 13,89'], '/': [50, '42,0 6,104'], '+': [56, '27,28 27,80|3,54 51,53'], '&': [80, '~72,98 24,44 20,14 38,1 49,18 14,62 14,88 34,100 64,62'],
};
type Stroke = { round: boolean; p: number[][] };
const SHAPES = new Map(Object.entries(PEN).map(([k, [w, s]]) => [k, { w, strokes: s.split('|').map((q): Stroke => ({ round: q[0] === '~', p: q.replace('~', '').split(' ').map((c) => c.split(',').map(Number)) })) }]));
export const chance = (seed: number) => { let s = (seed * 16807 + 11) % 2147483647; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const GAP = 9, SPACE = 38;
/** "I" standing alone wears its bars, as in every comic. */
const letter = (t: string, i: number) => { const c = t[i]; if (c === 'I' && !/[A-Z]/.test(t[i - 1] ?? '') && !/[A-Z]/.test(t[i + 1] ?? '')) return { w: 40, strokes: [{ round: false, p: [[20, 2], [20, 99]] }, { round: false, p: [[5, 3], [35, 2]] }, { round: false, p: [[5, 99], [35, 98]] }] }; return SHAPES.get(c); };
export const wide = (t: string, size: number) => { let w = 0; for (let i = 0; i < t.length; i++) w += t[i] === ' ' ? SPACE : (letter(t, i)?.w ?? 0) + GAP; return (w * size) / 100; };
/** One word or line in ink. `size` is the height of the letters. */
export function write(x: CanvasRenderingContext2D, t: string, px: number, py: number, size: number, ink: string, weight = 13.5, wild = 1, seed = 3) {
  x.strokeStyle = ink; x.lineCap = x.lineJoin = 'round'; const k = size / 100;
  for (let i = 0; i < t.length; i++) { if (t[i] === ' ') { px += SPACE * k; continue; } const g = letter(t, i); if (!g) continue;
    const r = chance(t.charCodeAt(i) * 31 + i * 17 + seed), a = (r() - 0.5) * 0.045 * wild, up = (r() - 0.5) * 4 * wild; x.lineWidth = weight * k * (0.94 + 0.14 * r());
    const at = (q: number[]) => { const u = q[0] - g.w / 2 - (q[1] - 100) * 0.05, v = q[1] - 50; return [px + (g.w / 2 + u * Math.cos(a) - v * Math.sin(a)) * k, py + (50 + up + u * Math.sin(a) + v * Math.cos(a)) * k]; };
    for (const s of g.strokes) { const p = s.p.map(at); x.beginPath(); x.moveTo(p[0][0], p[0][1]);
      if (!s.round) for (const q of p.slice(1)) x.lineTo(q[0], q[1]);
      else for (let j = 0; j < p.length - 1; j++) { const a0 = p[Math.max(j - 1, 0)], b = p[j], c = p[j + 1], d = p[Math.min(j + 2, p.length - 1)]; x.bezierCurveTo(b[0] + (c[0] - a0[0]) / 6, b[1] + (c[1] - a0[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]); }
      x.stroke(); }
    px += (g.w + GAP) * k; }
}
export const INK = '#2b0d13', PAPER = '#fff4e2', RED = '#c51f26', GOLD = '#e8b45a';
export const paper = (w: number, h: number) => { const c = document.createElement('canvas'), d = Math.min(devicePixelRatio || 1, 2); c.width = Math.ceil(w * d); c.height = Math.ceil(h * d); c.style.width = w + 'px'; c.style.height = h + 'px'; const x = c.getContext('2d')!; x.scale(d, d); return { c, x }; };

/** Breaks a sentence into lines that swell towards the middle, the way a letterer fills a balloon. */
function lay(words: { t: string; loud: boolean }[], size: number) {
  const w = words.map((q) => wide(q.t, size * (q.loud ? 1.12 : 1))), gap = SPACE * size / 100, total = w.reduce((a, b) => a + b + gap, 0), n = Math.max(1, Math.round(Math.sqrt(total / (size * 9.5))));
  let best: number[] = [], cost = 1e12;
  for (let lines = n; lines <= n + 1; lines++) { // every way to cut it would be too many: aim each line at its share
    const share = Array.from({ length: lines }, (_, i) => 1 + (lines > 2 && i > 0 && i < lines - 1 ? 0.22 : 0)), sum = share.reduce((a, b) => a + b); const cuts: number[] = []; let i = 0;
    for (let l = 0; l < lines && i < words.length; l++) { const want = (total * share[l]) / sum; let used = 0; while (i < words.length && (used === 0 || l === lines - 1 || used + w[i] / 2 < want)) used += w[i++] + gap; cuts.push(i); }
    let c = 0, from = 0, widest = 0; for (const to of cuts) { const u = w.slice(from, to).reduce((a, b) => a + b + gap, 0); widest = Math.max(widest, u); c += (u - total / cuts.length) ** 2; from = to; } c += (widest - size * 13) ** 2 * 0.25; if (c < cost) { cost = c; best = cuts; }
  }
  let from = 0; const rows = best.map((to) => { const r = { a: from, b: to, w: w.slice(from, to).reduce((a, b) => a + b + gap, -gap) }; from = to; return r; }); return { rows, w, gap };
}

export type Manner = 'say' | 'shout' | 'think' | 'whisper';
export interface Tag { name: string; col: string }
class Balloon {
  readonly el: HTMLCanvasElement; private x: CanvasRenderingContext2D; private words: { t: string; loud: boolean }[]; private set: ReturnType<typeof lay>; private count = -1; private lean = 9; private aimed = 9; private size: number;
  readonly W: number; readonly H: number; private rx: number; private ry: number; private seed: number; private back = document.createElement('canvas'); readonly cy: number;
  /** How long the pen takes to write it, in seconds: quick, and then it lies still. */
  readonly spoken = 0.34;
  constructor(text: string, private manner: Manner, scale: number, private name?: Tag) {
    this.size = 18 * scale; let loud = false; this.words = text.toUpperCase().split(/\s+/).map((w) => { if (w.startsWith('*')) loud = true; const q = { t: w.replace(/\*/g, ''), loud }; if (/\*[^*]*$/.test(w) && !(w.startsWith('*') && w.lastIndexOf('*') === 0)) loud = false; return q; });
    this.seed = text.length * 7 + text.charCodeAt(0); this.set = lay(this.words, this.size);
    const w = Math.max(...this.set.rows.map((r) => r.w)), h = this.set.rows.length * this.size * 1.52 - this.size * 0.52; this.rx = w / 2 + this.size * (this.set.rows.length < 2 ? 1.75 : 1.5); this.ry = h / 2 + this.size * (this.set.rows.length < 2 ? 1.25 : 1.35);
    this.cy = this.ry + (name ? 34 : 14); this.W = Math.ceil(this.rx * 2 + 96); this.H = Math.ceil(this.ry * 2 + 136 + this.cy - this.ry); ({ c: this.el, x: this.x } = paper(this.W, this.H)); this.el.className = 'balloon';
  }
  /** The outline: a pillow drawn by an unsteady hand, spikes for shouting, puffs for thinking. */
  private outline(grow: number, seed: number) {
    const x = this.x, r = chance(this.seed + seed), a1 = r() * 6, a2 = r() * 6, n = 72, cx = this.W / 2, cy = this.cy, m = this.manner; x.beginPath();
    for (let i = 0; i <= n; i++) { const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / 2.7; let k = 1 + 0.010 * Math.sin(t * 3 + a1) + 0.007 * Math.sin(t * 5 + a2);
      if (m === 'shout') k += (i % 4 === 0 ? 0.17 + 0.07 * Math.sin(i * 7.3) : i % 4 === 2 ? -0.02 : 0.045); if (m === 'think') k += 0.055 * Math.abs(Math.sin(t * 5.5 + 0.4));
      const px = cx + Math.sign(c) * Math.abs(c) ** e * (this.rx * k + grow), py = cy + Math.sign(s) * Math.abs(s) ** e * (this.ry * k + grow); i ? x.lineTo(px, py) : x.moveTo(px, py); }
    x.closePath();
  }
  /** dx, dy: from the balloon's middle to the speaker's mouth. t: how long it has been there. Every row is written in one stroke of the wrist; then only the gold under the word that matters moves. */
  draw(dx: number, dy: number, t: number) {
    const lean = Math.atan2(dx, Math.max(dy, 20)), { x, el } = this, moved = Math.abs(lean - this.lean) > 0.03, first = !this.back.width || this.count < 0;
    if (first || moved) { this.lean = lean; if (this.aimed > 8) this.aimed = lean; this.empty(dx, dy, lean); this.back.width = el.width; this.back.height = el.height; this.back.getContext('2d')!.drawImage(el, 0, 0); } else if (this.count === 2) return; // all said, nothing moved
    this.count = t > this.spoken + 0.4 ? 2 : 1; x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, el.width, el.height); x.drawImage(this.back, 0, 0); x.restore();
    const { size } = this, { rows, w, gap } = this.set, k = THREE.MathUtils.clamp((t - 0.06) / (this.spoken - 0.06), 0, 1), l = THREE.MathUtils.smoothstep(t, this.spoken, this.spoken + 0.35); let y = this.cy - (rows.length * size * 1.52 - size * 0.52) / 2;
    for (const r of rows) { let px = this.W / 2 - r.w / 2; x.save(); x.beginPath(); x.rect(px - 8, y - size, (r.w + 16) * k, size * 3); x.clip();
      for (let i = r.a; i < r.b; i++) { const q = this.words[i], s = q.loud ? size * 1.12 : size, u = w[i] + 6; if (q.loud && l > 0) { const a = px - 3, c = y + size / 2; x.fillStyle = 'rgba(255,190,70,.62)'; x.beginPath(); x.moveTo(a, c + s * 0.36); x.lineTo(a + u * l, c + s * 0.28); x.lineTo(a + u * l, c + s * 0.66); x.lineTo(a + 2, c + s * 0.70); x.closePath(); x.fill(); }
        write(x, q.t, px, y + (size - s) / 2, s, q.loud ? RED : INK, q.loud ? 18.5 : 14, 1, this.seed + i); px += w[i] + gap; } x.restore(); y += size * 1.52; }
  }
  /** The balloon itself, with the speaker's name on a tab. */
  private empty(dx: number, dy: number, lean: number) {
    const { x, W, H } = this, cx = W / 2, cy = this.cy; x.clearRect(0, 0, W, H);
    const base = cx + THREE.MathUtils.clamp(Math.sin(lean) * this.rx * 0.8, -this.rx * 0.62, this.rx * 0.62), side = Math.sign(dx || 1), foot = cy + this.ry * (1 - 0.35 * ((base - cx) / this.rx) ** 4), tipY = Math.min(foot + Math.min(Math.max(dy - this.ry, 26), 58), H - 6), tipX = THREE.MathUtils.clamp(cx + dx * 0.9, base - 44, base + 44);
    const tail = (g: number) => { x.beginPath(); x.moveTo(base - 13 - g, foot - 11); x.quadraticCurveTo(base - 4 * side - g, foot + (tipY - foot) * 0.45, tipX, tipY + g * 1.5); x.quadraticCurveTo(base + 13 + 2 * side + g, foot + (tipY - foot) * 0.35, base + 13 + g, foot - 11); x.closePath(); };
    const puffs = (g: number) => { x.beginPath(); for (const [t, q] of [[0.25, 8], [0.62, 5.5], [0.95, 3.5]]) { const px = base + (tipX - base) * t, py = foot + 6 + (tipY - foot - 6) * t; x.moveTo(px + q + g, py); x.ellipse(px, py, q + g, q * 0.8 + g, 0, 0, 7); } };
    const think = this.manner === 'think', soft = this.manner === 'whisper';
    x.fillStyle = 'rgba(30,6,10,.30)'; x.save(); x.translate(4, 6); this.outline(1, 0); x.fill(); (think ? puffs : tail)(1); x.fill(); x.restore(); // it lies a little above the picture
    if (soft) { x.fillStyle = PAPER; this.outline(0, 0); x.fill(); tail(0); x.fill(); x.setLineDash([7, 6]); x.strokeStyle = INK; x.lineWidth = 2.2; this.outline(0, 0); x.stroke(); x.setLineDash([]); }
    else { x.fillStyle = INK; this.outline(2.6, 0); x.fill(); (think ? puffs : tail)(2.7); x.fill(); x.fillStyle = PAPER; this.outline(-0.4, 5); x.fill(); (think ? puffs : tail)(-0.4); x.fill(); }
    x.save(); this.outline(-2.5, 5); x.clip(); x.fillStyle = 'rgba(214,92,66,.17)'; // printed dots, thicker towards the lower right
    for (let j = 0; j < H; j += 5) for (let i = (j / 5) % 2 ? 2.5 : 0; i < W; i += 5) { const u = (i - cx) / this.rx, v = (j - cy) / this.ry, q = u * 0.55 + v * 0.9 - 0.52; if (q > 0) { x.beginPath(); x.arc(i, j, Math.min(q * 3.4, 2.1), 0, 7); x.fill(); } } x.restore();
    if (this.name) { const s = this.size * 0.74, w = wide(this.name.name, s), px = cx - this.rx * 0.86, py = cy - this.ry - 17; x.save(); x.translate(px, py); x.rotate(-0.035); x.fillStyle = INK; x.beginPath(); x.moveTo(-10, -3); x.lineTo(w + 13, -5); x.lineTo(w + 11, s + 12); x.lineTo(-8, s + 14); x.closePath(); x.fill(); x.fillStyle = this.name.col; x.beginPath(); x.moveTo(-7, 0); x.lineTo(w + 10, -2); x.lineTo(w + 8, s + 9); x.lineTo(-6, s + 11); x.closePath(); x.fill(); write(x, this.name.name, 1, 4, s, PAPER, 16.5, 0.6); x.restore(); }
  }
}

/** Where something in the world is on the screen, in page pixels. */
const spot = new THREE.Vector3();
export function onScreen(p: THREE.Vector3, cam: THREE.Camera) { rolled(spot.copy(p)).project(cam); return { x: (spot.x * 0.5 + 0.5) * innerWidth, y: (-spot.y * 0.5 + 0.5) * innerHeight, front: spot.z < 1 }; }

export class Ink {
  readonly page = document.createElement('div'); private told = document.createElement('div');
  private now: { b: Balloon; who: () => THREE.Vector3; t: number; hold: number; x: number; y: number; born: boolean } | null = null; private barks: { b: Balloon; who: () => THREE.Vector3; t: number; hold: number; x: number; y: number; born: boolean }[] = [];
  private strip: HTMLElement | null = null; private key: { el: HTMLElement; at: THREE.Vector3 } | null = null; private keyLabel = ''; private more: HTMLCanvasElement;
  constructor() {
    this.page.id = 'ink'; this.told.className = 'told'; this.told.setAttribute('aria-live', 'polite'); document.body.append(this.page, this.told);
    const { c, x } = paper(92, 32), s = 11, w = wide('SPACE', s); x.fillStyle = INK; x.beginPath(); x.roundRect(1, 2, w + 22, 27, 8); x.fill(); x.fillStyle = GOLD; x.beginPath(); x.roundRect(3.5, 6, w + 17, 20.5, 6); x.fill(); x.fillStyle = PAPER; x.beginPath(); x.roundRect(3.5, 4, w + 17, 19.5, 6); x.fill(); write(x, 'SPACE', 12, 8.5, s, INK, 16, 0.4); x.fillStyle = RED; x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath(); x.moveTo(w + 28, 8); x.lineTo(w + 41, 15.5); x.lineTo(w + 28, 23); x.closePath(); x.stroke(); x.fill(); c.className = 'more'; this.more = c; this.page.append(c);
  }
  private get scale() { return THREE.MathUtils.clamp(Math.min(innerWidth / 1300, innerHeight / 700), 0.86, 1.35); }
  private make(text: string, who: () => THREE.Vector3, manner: Manner, hold: number, tag?: Tag) { const b = new Balloon(text, manner, this.scale, tag); hold += b.spoken; this.page.append(b.el); return { b, who, t: 0, hold, x: 0, y: 0, born: false }; }
  /** Someone speaks. It goes by itself, after enough time to read it twice; a press goes on at once. */
  say(text: string, who: () => THREE.Vector3, manner: Manner = 'say', tag?: Tag) { this.hush(); this.now = this.make(text, who, manner, 1.7 + 0.42 * text.split(' ').length, tag); this.told.textContent = text.replace(/\*/g, ''); }
  /** Said in passing: nobody waits for it. */
  bark(text: string, who: () => THREE.Vector3, manner: Manner = 'say', tag?: Tag) { if (this.barks.length > 1) this.drop(this.barks.shift()!); this.barks.push(this.make(text, who, manner, 1.8 + 0.42 * text.split(' ').length, tag)); }
  private drop(n: { b: Balloon }) { n.b.el.classList.add('gone'); setTimeout(() => n.b.el.remove(), 160); }
  hush() { if (this.now) this.drop(this.now); this.now = null; }
  quiet() { this.hush(); this.barks.splice(0).forEach((b) => this.drop(b)); }
  get talking() { return !!this.now; }
  /** A press: first it finishes the sentence, then it goes on. */
  next() { const n = this.now; if (!n) return false; if (n.t < n.b.spoken) n.t = n.b.spoken; else this.hush(); return true; }
  /** A strip of paper in the corner, where a comic says where we are. */
  caption(text: string | null) {
    if (this.strip) { const s = this.strip; s.classList.add('gone'); setTimeout(() => s.remove(), 500); this.strip = null; } if (!text) return;
    const k = this.scale, size = 16 * k, lines = text.toUpperCase().split('|'), w = Math.max(...lines.map((l, i) => wide(l, size * (i ? 0.86 : 1.1)))) + 50, h = lines.length * size * 1.62 + 26, { c, x } = paper(w + 14, h + 14), r = chance(text.length);
    const edge = (g: number) => { x.beginPath(); x.moveTo(5 - g, 6 - g); for (let i = 1; i <= 12; i++) x.lineTo(5 + ((w - 4) * i) / 12 + (i === 12 ? g : 0), 5 - g + r() * 2); x.lineTo(w + 1 + g + 2, h + g); for (let i = 11; i >= 0; i--) x.lineTo(5 + ((w - 4) * i) / 12 - (i ? 0 : g), h + g - r() * 2); x.closePath(); };
    x.save(); x.translate(4, 5); x.fillStyle = 'rgba(30,6,10,.3)'; edge(1); x.fill(); x.restore(); x.fillStyle = INK; edge(2.4); x.fill(); x.fillStyle = '#ffd98a'; edge(-0.4); x.fill();
    lines.forEach((l, i) => write(x, l, 24, 18 + i * size * 1.62, size * (i ? 0.86 : 1.1), i ? '#5a2320' : INK, i ? 13 : 17, 1, i)); c.className = 'caption'; this.page.append(c); this.strip = c; this.told.textContent = text.replace('|', '. ');
  }
  /** Who somebody is, and what that is in your own body. On a card at the foot of the picture. */
  card(name: string, sub: string, col: string) {
    this.shut(); const k = this.scale, big = 24 * k, s = 15 * k, words = sub.toUpperCase().split(' '), rows: string[] = ['']; for (const w of words) { const l = rows.length - 1, q = rows[l] ? rows[l] + ' ' + w : w; if (wide(q, s) > 330 * k) rows.push(w); else rows[l] = q; }
    const head = 'IN YOU:', hw = wide(head, s) + 16 * k, W = Math.max(wide(name.toUpperCase(), big) + 60, hw + wide(rows[0], s) + 56, ...rows.map((r) => wide(r, s) + 56)), H = big + 34 + rows.length * s * 1.6 + 26, { c, x } = paper(W + 14, H + 14); x.fillStyle = 'rgba(30,6,10,.32)'; x.fillRect(8, 9, W, H); x.fillStyle = INK; x.fillRect(2, 2, W + 3, H + 3); x.fillStyle = PAPER; x.fillRect(5, 5, W - 3, H - 3); x.fillStyle = col; x.fillRect(5, 5, W - 3, big + 26);
    write(x, name.toUpperCase(), 27 + 2, 18 + 2, big, INK, 17, 0.7, 4); write(x, name.toUpperCase(), 27, 18, big, PAPER, 17, 0.7, 4); rows.forEach((r, i) => { const y = big + 44 + i * s * 1.6; if (!i) write(x, head, 27, y, s, RED, 16, 0.6); write(x, r, 27 + (i ? 0 : hw), y, s, INK, 13.5, 0.8, i); });
    c.className = 'card'; this.page.append(c); this.told.textContent = `${name}. In you: ${sub}`; this.held = c;
  }
  /** Big letters over the picture, for the few things worth a pause. */
  title(text: string | null, small = '') {
    if (this.big) { const s = this.big; s.classList.add('gone'); setTimeout(() => s.remove(), 900); this.big = null; } if (!text) return; const k = this.scale, size = 58 * k, z = 21 * k, rows = small ? small.toUpperCase().split('|') : [], w = Math.max(wide(text.toUpperCase(), size), ...rows.map((r) => wide(r, z))) + 60, { c, x } = paper(w, size + 60 + rows.length * z * 1.7); const mid = (t: string, y: number, s: number, col: string, o: number, i: number) => { write(x, t, (w - wide(t, s)) / 2, y, s, INK, o + 22, 0.7, i); write(x, t, (w - wide(t, s)) / 2, y, s, col, o, 0.7, i); };
    mid(text.toUpperCase(), 20, size, PAPER, 17, 4); rows.forEach((r, i) => mid(r, size + 48 + i * z * 1.7, z, '#ffd98a', 14, i)); c.className = 'title'; this.page.append(c); this.big = c; this.told.textContent = `${text}. ${small.replace('|', ' ')}`;
  }
  private big: HTMLElement | null = null;
  private held: HTMLElement | null = null;
  shut() { const c = this.held; if (!c) return; this.held = null; c.classList.add('gone'); setTimeout(() => c.remove(), 400); }
  /** The key to press, floating at the thing it works. */
  prompt(at: THREE.Vector3 | null, label = '', ring = false) {
    if (!ring && this.ring) { this.ring.remove(); this.ring = null; } if (ring && !this.ring) { this.ring = document.createElement('div'); this.ring.className = 'ring'; this.page.append(this.ring); }
    if (!at) { this.key?.el.remove(); this.key = null; this.keyLabel = ''; return; } if (this.key && this.keyLabel === label) { this.key.at.copy(at); return; } this.key?.el.remove(); this.keyLabel = label;
    const s = 14 * this.scale, lw = wide(label.toUpperCase(), s), W = lw + 74, H = 50, { c, x } = paper(W, H), cap = (g: number, y: number) => { x.beginPath(); x.roundRect(7 - g, 7 - g + y, 32 + 2 * g, 31 + 2 * g, 8 + g); x.fill(); }; x.fillStyle = INK; cap(2.5, 4); cap(2.5, 0); x.fillStyle = '#e8b45a'; cap(0, 3); x.fillStyle = PAPER; cap(0, 0); write(x, 'E', 17.5, 14, 17, INK, 17, 0.4);
    if (label) { x.lineWidth = 7; x.lineJoin = 'round'; for (const [o, col, w] of [[0, INK, 46], [0, PAPER, 14.5]] as const) write(x, label.toUpperCase(), 52 + o, 17, s, col, w, 1, 2); }
    c.className = 'key'; this.page.append(c); this.key = { el: c, at: at.clone() };
  }
  /** A ring that closes on the key with every heartbeat: press when it touches. */
  private ring: HTMLElement | null = null;
  flash(good: boolean) { const r = this.ring; if (!r) return; r.classList.remove('good', 'late'); void r.offsetWidth; r.classList.add(good ? 'good' : 'late'); }
  private bangs: { el: HTMLCanvasElement; at: { x: number; y: number; z: number; main?: boolean } }[] = [];
  /** A brushed "!" over whoever has something for you. */
  mark(at: { x: number; y: number; z: number; main?: boolean }[]) {
    while (this.bangs.length > at.length) this.bangs.pop()!.el.remove();
    while (this.bangs.length < at.length) { const { c, x } = paper(34, 58), s = 40; for (const [ink, w] of [[INK, 44], ['#ffd98a', 20]] as const) write(x, '!', 11, 8, s, ink, w, 0, 1); c.className = 'bang'; this.page.prepend(c); this.bangs.push({ el: c, at: at[0] }); }
    at.forEach((p, i) => (this.bangs[i].at = p));
  }
  /** The "next" key, at the foot of the picture, for pages that have no balloon. */
  turn(on: boolean) { this.paging = on; if (!on) this.more.classList.remove('out'); }
  private paging = false;
  get prompted() { return !!this.key; }
  /** Once a frame: puts everything where its owner is. */
  update(dt: number, cam: THREE.Camera) {
    const place = (n: NonNullable<typeof this.now>, lift: number) => {
      n.t += dt; const m = onScreen(n.who(), cam), w = n.b.W, h = n.b.H, top = 10; let x = m.x + (m.x > innerWidth / 2 ? -1 : 1) * Math.min(w * 0.16, 60), y = m.y - lift - h * 0.62; if (!m.front) { x = innerWidth / 2; y = innerHeight * 0.2; }
      x = THREE.MathUtils.clamp(x, w / 2 - 20, innerWidth - w / 2 + 20); y = THREE.MathUtils.clamp(y, h / 2 + top - 14, innerHeight - h / 2 + 40); if (!n.born) { n.x = x; n.y = y; } const k = 1 - Math.exp(-14 * dt); n.x += (x - n.x) * k; n.y += (y - n.y) * k;
      n.b.draw(m.x - n.x, m.y - (n.y - h / 2 + n.b.cy), n.t); n.b.el.style.transform = `translate(${(n.x - w / 2).toFixed(1)}px, ${(n.y - h / 2).toFixed(1)}px)`; if (!n.born) { n.born = true; requestAnimationFrame(() => n.b.el.classList.add('out')); } };
    if (this.now) { place(this.now, 44); const n = this.now; if (n.t > n.hold) this.hush(); }
    const ready = this.now && this.now.t > this.now.b.spoken + 0.5; this.more.classList.toggle('out', !!ready || this.paging); if (this.paging) this.more.style.transform = `translate(${(innerWidth / 2 - 46).toFixed(0)}px, ${(innerHeight - 52).toFixed(0)}px)`; else if (ready) { const n = this.now!; this.more.style.transform = `translate(${(n.x + n.b.W / 2 - 134).toFixed(0)}px, ${(n.y + n.b.H / 2 - 136 - 14).toFixed(0)}px)`; }
    for (const b of [...this.barks]) { place(b, 40); if (b.t > b.hold) { this.drop(b); this.barks.splice(this.barks.indexOf(b), 1); } }
    for (const b of this.bangs) { const s = onScreen(new THREE.Vector3(b.at.x, b.at.y, b.at.z), cam), d = Math.hypot(b.at.x - cam.position.x, b.at.z - cam.position.z), k = THREE.MathUtils.clamp(6.5 / d, b.at.main ? 0.72 : 0.45, 1); b.el.classList.toggle('main', !!b.at.main); b.el.style.opacity = s.front ? '1' : '0'; b.el.style.transform = `translate(${(s.x - 17).toFixed(1)}px, ${(s.y - 50 - 4 * Math.abs(Math.sin(performance.now() / 420))).toFixed(1)}px) scale(${k.toFixed(2)})`; }
    if (this.key) { const s = onScreen(this.key.at, cam); this.key.el.style.transform = `translate(${(s.x - 22).toFixed(1)}px, ${(s.y - 60 + 3 * Math.sin(performance.now() / 260)).toFixed(1)}px)`; this.key.el.style.opacity = s.front ? '1' : '0'; if (this.ring) { const q = (1.1 - beatPhase(air.time.value)) % 1; this.ring.style.transform = `translate(${(s.x + 1 - 30).toFixed(1)}px, ${(s.y - 37 - 30 + 3 * Math.sin(performance.now() / 260)).toFixed(1)}px) scale(${(0.8 + 1.7 * q).toFixed(3)})`; this.ring.style.opacity = String(1 - 0.7 * q); } }
  }
}

// --- the ticket -------------------------------------------------------------------------------------------------------
const drop = (x: CanvasRenderingContext2D, cx: number, cy: number, r: number) => { x.beginPath(); for (let i = 0; i <= 40; i++) { const t = (i / 40) * Math.PI * 2, px = cx + r * 1.05 * Math.sin(t) * Math.sin(t / 2) ** 1.3, py = cy - r * 0.1 - r * 1.05 * Math.cos(t); i ? x.lineTo(px, py) : x.moveTo(px, py); } x.closePath(); };
function body(x: CanvasRenderingContext2D, w: number, h: number, stub: number) { // a card with bitten corners and a tear line
  const b = h * 0.055; x.beginPath(); x.moveTo(b, 0); x.lineTo(stub - b * 0.7, 0); x.arc(stub, 0, b * 0.7, Math.PI, 0, true); x.lineTo(w - b, 0); x.arc(w, 0, b, Math.PI, Math.PI / 2, true); x.lineTo(w, h - b); x.arc(w, h, b, -Math.PI / 2, Math.PI, true); x.lineTo(stub + b * 0.7, h); x.arc(stub, h, b * 0.7, 0, Math.PI, true); x.lineTo(b, h); x.arc(0, h, b, 0, -Math.PI / 2, true); x.lineTo(0, b); x.arc(0, 0, b, Math.PI / 2, 0, true); x.closePath();
}
const centre = (x: CanvasRenderingContext2D, t: string, cx: number, y: number, s: number, ink: string, w: number) => write(x, t, cx - wide(t, s) / 2, y, s, ink, w, 0.6, 5);
/** The chapter, printed as a ticket for the line. */
export function ticket(chapter: string, title: string, from: string, to: string) {
  const W = Math.min(innerWidth * 0.84, 860, innerHeight * 1.62), H = W * 0.46, stub = W * 0.79, { c, x } = paper(W + 30, H + 30), k = W / 860; x.translate(12, 10);
  x.save(); x.shadowColor = 'rgba(20,3,6,.6)'; x.shadowBlur = 26 * k; x.shadowOffsetY = 12 * k; body(x, W, H, stub); x.fillStyle = '#f7e3bf'; x.fill(); x.restore(); x.save(); body(x, W, H, stub); x.clip();
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, 'rgba(255,250,232,.9)'); g.addColorStop(1, 'rgba(226,170,116,.45)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.lineWidth = 0.7; x.strokeStyle = 'rgba(190,60,50,.20)'; for (let j = -6; j < 48; j++) { x.beginPath(); for (let i = 0; i <= W; i += 5) { const y = j * 10 * k + 12 * k * Math.sin(i * 0.013 / k + j * 0.36) * Math.sin(i * 0.004 / k + 1); i ? x.lineTo(i, y) : x.moveTo(i, y); } x.stroke(); } // engraved waves, hard to forge
  const r = chance(8); for (let i = 0; i < 1100; i++) { x.fillStyle = `rgba(120,60,30,${0.03 + 0.05 * r()})`; x.fillRect(r() * W, r() * H, 1 + 2 * r(), 1); }
  x.fillStyle = '#b81f26'; x.fillRect(0, 0, W, 62 * k); x.fillStyle = '#d9a24a'; x.fillRect(0, 62 * k, W, 5 * k); write(x, 'THE RED LINE', 78 * k, 19 * k, 26 * k, '#fff1d6', 17, 0.5); x.fillStyle = '#fff1d6'; drop(x, 46 * k, 36 * k, 17 * k); x.fill(); x.fillStyle = '#b81f26'; x.beginPath(); x.arc(46 * k, 40 * k, 6 * k, 0, 7); x.fill(); centre(x, 'NO. 120', stub + (W - stub) / 2, 22 * k, 20 * k, '#fff1d6', 16);
  x.strokeStyle = 'rgba(150,40,40,.55)'; x.lineWidth = 1.6 * k; x.strokeRect(22 * k, 84 * k, stub - 44 * k, H - 106 * k); x.lineWidth = 0.7 * k; x.strokeRect(27 * k, 89 * k, stub - 54 * k, H - 116 * k);
  const cx = stub / 2; centre(x, chapter.toUpperCase(), cx, 112 * k, 25 * k, '#a02a2a', 15); const s = Math.min(92 * k, ((stub - 100 * k) / wide(title.toUpperCase(), 100)) * 100); centre(x, title.toUpperCase(), cx + 3 * k, 162 * k + 3 * k, s, 'rgba(217,150,70,.9)', 20); centre(x, title.toUpperCase(), cx, 162 * k, s, '#8e141c', 19);
  x.strokeStyle = '#a02a2a'; x.lineWidth = 2.4 * k; x.lineJoin = 'round'; x.beginPath(); const yb = 296 * k; x.moveTo(60 * k, yb); for (let i = 0; i < 6; i++) { const a = 60 * k + (i * (stub - 120 * k)) / 6, u = ((stub - 120 * k) / 6) * 0.5; x.lineTo(a + u * 0.7, yb); x.lineTo(a + u * 0.82, yb - 7 * k); x.lineTo(a + u * 0.95, yb); x.lineTo(a + u * 1.02, yb + 6 * k); x.lineTo(a + u * 1.12, yb - 27 * k); x.lineTo(a + u * 1.23, yb + 10 * k); x.lineTo(a + u * 1.3, yb); } x.lineTo(stub - 60 * k, yb); x.stroke();
  write(x, from.toUpperCase(), 60 * k, 326 * k, 20 * k, '#5a1a1e', 15, 0.6); const tw = wide(to.toUpperCase(), 20 * k); write(x, to.toUpperCase(), stub - 60 * k - tw, 326 * k, 20 * k, '#5a1a1e', 15, 0.6); x.fillStyle = '#5a1a1e'; x.beginPath(); x.moveTo(cx - 14 * k, 328 * k); x.lineTo(cx + 14 * k, 336 * k); x.lineTo(cx - 14 * k, 344 * k); x.fill();
  x.setLineDash([5 * k, 7 * k]); x.strokeStyle = 'rgba(90,30,30,.7)'; x.lineWidth = 2 * k; x.beginPath(); x.moveTo(stub, 74 * k); x.lineTo(stub, H - 14 * k); x.stroke(); x.setLineDash([]); const sx = stub + (W - stub) / 2; centre(x, 'ONE LAP', sx, 100 * k, 19 * k, '#8e141c', 15); centre(x, 'NO RETURN', sx, H - 48 * k, 15 * k, '#a04a3a', 14); x.restore();
  const box = document.createElement('div'), turn = document.createElement('div'); box.className = 'ticket'; turn.className = 'turn'; turn.append(c); box.append(turn); box.setAttribute('role', 'heading'); box.setAttribute('aria-label', `${chapter}: ${title}`);
  /** The conductor's punch: a drop bitten clean out, and you see the world through it. */
  const punch = () => { x.save(); x.globalCompositeOperation = 'destination-out'; drop(x, sx, H * 0.56, 34 * k); x.fill(); x.restore(); x.strokeStyle = 'rgba(80,20,20,.45)'; x.lineWidth = 1.6 * k; drop(x, sx, H * 0.56, 34 * k); x.stroke(); box.classList.add('hit'); };
  return { el: box, turn, punch, face: c, W, H };
}
/** What is left of it in your pocket: four jars and five doors, each punched when it is done. */
export class Stub {
  readonly el: HTMLElement; private c: HTMLCanvasElement; private x: CanvasRenderingContext2D; private key = '';
  constructor(parent: HTMLElement) { ({ c: this.c, x: this.x } = paper(236, 104)); this.el = document.createElement('div'); this.el.className = 'stub'; this.el.append(this.c); parent.append(this.el); }
  show(jars: boolean[], cups: boolean[]) {
    const key = [...jars, 2, ...cups].join(); if (key === this.key) return; if (this.key) { this.el.classList.remove('hit'); void this.el.offsetWidth; this.el.classList.add('hit'); } this.key = key; const x = this.x; x.clearRect(0, 0, 236, 104); x.save(); x.translate(6, 5); x.save(); x.shadowColor = 'rgba(20,3,6,.55)'; x.shadowBlur = 9; x.shadowOffsetY = 4; body(x, 222, 88, 172); x.fillStyle = '#f7e3bf'; x.fill(); x.restore();
    x.save(); body(x, 222, 88, 172); x.clip(); x.fillStyle = '#b81f26'; x.fillRect(0, 0, 222, 15); x.setLineDash([3, 4]); x.strokeStyle = 'rgba(90,30,30,.7)'; x.beginPath(); x.moveTo(172, 18); x.lineTo(172, 86); x.stroke(); x.setLineDash([]); x.restore(); centre(x, 'NO. 120', 197, 3.5, 8, '#fff1d6', 15); write(x, 'FIRST SHIFT', 14, 3.5, 8, '#fff1d6', 15, 0.4);
    jars.forEach((on, i) => { const cx = 27 + i * 39, cy = 45; x.lineWidth = 1.7; x.strokeStyle = '#7a1c20'; const jar = () => { x.beginPath(); x.roundRect(cx - 10, cy - 10, 20, 25, 5); x.moveTo(cx - 7, cy - 14); x.lineTo(cx + 7, cy - 14); x.moveTo(cx - 6, cy - 10); x.lineTo(cx - 6, cy - 14); x.moveTo(cx + 6, cy - 10); x.lineTo(cx + 6, cy - 14); }; jar(); x.stroke(); if (on) { x.save(); x.globalCompositeOperation = 'destination-out'; drop(x, cx, cy + 3, 8.5); x.fill(); x.restore(); x.lineWidth = 1; drop(x, cx, cy + 3, 8.5); x.stroke(); } });
    cups.forEach((on, i) => { const cx = 21 + i * 33, cy = 77; x.strokeStyle = '#7a1c20'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(cx - 6, cy - 4); x.quadraticCurveTo(cx - 6, cy + 5, cx, cy + 5); x.quadraticCurveTo(cx + 6, cy + 5, cx + 6, cy - 4); x.stroke(); if (on) { x.fillStyle = '#c51f26'; x.beginPath(); x.arc(cx, cy - 1, 3.2, 0, 7); x.fill(); } }); x.fillStyle = '#b81f26'; drop(x, 197, 50, 15); x.fill(); x.fillStyle = '#f7e3bf'; x.beginPath(); x.arc(197, 54, 5, 0, 7); x.fill(); x.restore();
  }
}
