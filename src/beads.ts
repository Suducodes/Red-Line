import { GOLD, INK, PAPER, RED, paper, wide, write } from './ink.ts';

// The bead maker's bench: a striped pattern, and the bead each stripe asks for. The player does what a ribosome does, a few thousand times slower.

const KINDS = [['#c51f26', 0], ['#f0a52a', 1], ['#6a2c5c', 2]] as const, W = 520, H = 236;
export class Beads {
  readonly el: HTMLCanvasElement; private x: CanvasRenderingContext2D; private order = [0, 1, 1, 2, 0, 2]; private at = 0; private since = 9; private wrong = -1; private miss = 9;
  constructor(page: HTMLElement, pick: (i: number) => void) { ({ c: this.el, x: this.x } = paper(W, H)); this.el.className = 'beads'; this.el.setAttribute('role', 'group'); this.el.setAttribute('aria-label', 'Match the beads to the stripes. Keys 1, 2 and 3.'); this.el.addEventListener('pointerdown', (e) => { const r = this.el.getBoundingClientRect(), i = Math.floor((((e.clientX - r.left) / r.width) * W - 128) / 88); e.stopPropagation(); if (i >= 0 && i < 3) pick(i); }); page.append(this.el); }
  get count() { return this.at; }
  get full() { return this.at >= this.order.length; }
  /** True if it was the right one. */
  put(i: number) { if (this.full) return false; if (this.order[this.at] === i) { this.at++; this.since = 0; return true; } this.wrong = i; this.miss = 0; return false; }
  private bead(cx: number, cy: number, k: number, r: number) { const x = this.x, [col, shape] = KINDS[k]; x.beginPath(); if (shape === 0) x.arc(cx, cy, r, 0, 7); else if (shape === 1) x.roundRect(cx - r * 0.86, cy - r * 0.86, r * 1.72, r * 1.72, r * 0.3); else { x.moveTo(cx, cy - r * 1.15); x.lineTo(cx + r * 1.15, cy); x.lineTo(cx, cy + r * 1.15); x.lineTo(cx - r * 1.15, cy); x.closePath(); } x.fillStyle = col; x.fill(); x.lineWidth = 3; x.strokeStyle = INK; x.stroke(); x.beginPath(); x.ellipse(cx - r * 0.3, cy - r * 0.38, r * 0.26, r * 0.15, -0.6, 0, 7); x.fillStyle = 'rgba(255,255,255,.6)'; x.fill(); }
  draw(dt: number) {
    const { x } = this; this.since += dt; this.miss += dt; x.clearRect(0, 0, W, H); x.fillStyle = 'rgba(30,6,10,.32)'; x.fillRect(12, 13, W - 20, H - 20); x.fillStyle = INK; x.fillRect(5, 5, W - 18, H - 18); x.fillStyle = PAPER; x.fillRect(8, 8, W - 24, H - 24);
    this.order.forEach((k, i) => { const a = 77 + i * 60; x.fillStyle = KINDS[k][0]; x.fillRect(a, 26, 60, 34); if (i < this.at) { x.fillStyle = 'rgba(255,244,226,.55)'; x.fillRect(a, 26, 60, 34); } this.mark(a + 30, 43, KINDS[k][1]); }); x.strokeStyle = INK; x.lineWidth = 3; x.strokeRect(77, 26, 360, 34);
    if (!this.full) { const a = 77 + this.at * 60; x.lineWidth = 5; x.strokeStyle = GOLD; x.strokeRect(a - 1, 22, 62, 42); x.fillStyle = INK; x.beginPath(); x.moveTo(a + 22, 68); x.lineTo(a + 38, 68); x.lineTo(a + 30, 78); x.fill(); }
    if (this.at > 1) { x.beginPath(); x.moveTo(107, 100); x.lineTo(107 + (this.at - 1) * 60, 100); x.strokeStyle = INK; x.lineWidth = 4; x.stroke(); }
    for (let i = 0; i < this.at; i++) this.bead(107 + i * 60, 100 - (i === this.at - 1 ? 60 * Math.max(0, 1 - this.since * 6) ** 2 * -1 : 0), this.order[i], 15);
    KINDS.forEach((_, i) => { const cx = 172 + i * 88, no = i === this.wrong && this.miss < 0.3 ? Math.sin(this.miss * 60) * 6 : 0; this.bead(cx + 14 + no, 172, i, 19); x.fillStyle = INK; x.beginPath(); x.roundRect(cx - 40, 159, 26, 28, 6); x.fill(); x.fillStyle = GOLD; x.beginPath(); x.roundRect(cx - 38, 161, 22, 24, 5); x.fill(); x.fillStyle = PAPER; x.beginPath(); x.roundRect(cx - 38, 161, 22, 21, 5); x.fill(); const t = String(i + 1); write(x, t, cx - 27 - wide(t, 13) / 2 + 1, 165, 13, i === this.wrong && this.miss < 0.3 ? RED : INK, 17, 0.3); });
  }
  private mark(cx: number, cy: number, s: number) { const x = this.x; x.beginPath(); if (s === 0) x.arc(cx, cy, 7, 0, 7); else if (s === 1) x.rect(cx - 6, cy - 6, 12, 12); else { x.moveTo(cx, cy - 9); x.lineTo(cx + 9, cy); x.lineTo(cx, cy + 9); x.lineTo(cx - 9, cy); x.closePath(); } x.strokeStyle = 'rgba(255,244,226,.85)'; x.lineWidth = 2.5; x.stroke(); }
  gone() { this.el.classList.add('gone'); setTimeout(() => this.el.remove(), 400); }
}
