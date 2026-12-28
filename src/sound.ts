// The only sound in the game: a short cheerful tune while the ticket flies, and a chord when it lands on the title. Worked out here, nothing to download.

const RATE = 22050, BEAT = 0.5;
type Voice = 'wood' | 'bell' | 'bass';
/** Each voice: [times the note, how loud, how fast it dies]. */
const VOICES: Record<Voice, [number, number, number][]> = { wood: [[1, 1, 7], [3.98, 0.22, 26]], bell: [[1, 1, 3.4], [2, 0.28, 5], [3.01, 0.10, 11]], bass: [[1, 1, 4], [2, 0.30, 8]] };
const hz = (n: number) => 440 * 2 ** ((n - 69) / 12);
/** Notes as [beat, midi note, loudness, voice], written into one stretch of sound. */
function render(seconds: number, notes: [number, number, number, Voice][]) {
  const b = new AudioBuffer({ length: Math.ceil(seconds * RATE), numberOfChannels: 2, sampleRate: RATE }), L = b.getChannelData(0), R = b.getChannelData(1);
  notes.forEach(([beat, note, loud, voice], i) => { const from = Math.round(beat * BEAT * RATE), pan = voice === 'bass' ? 0 : voice === 'bell' ? 0.12 : i % 2 ? 0.35 : -0.35;
    for (const [m, a, d] of VOICES[voice]) { const w = (2 * Math.PI * hz(note) * m) / RATE, n = Math.min(Math.round((6.5 / d) * RATE), L.length - from); for (let j = 0; j < n; j++) { const v = Math.sin(w * j) * a * loud * Math.exp((-d * j) / RATE) * Math.min(j / 65, 1); L[from + j] += v * (1 - pan); R[from + j] += v * (1 + pan); } } });
  // a little room round it, and a clean end
  const e = Math.round(0.19 * RATE); for (let j = e; j < L.length; j++) { L[j] += R[j - e] * 0.20; R[j] += L[j - e] * 0.20; } const f = Math.round(0.4 * RATE); for (let j = 0; j < f; j++) { const k = j / f; L[L.length - 1 - j] *= k; R[R.length - 1 - j] *= k; } return b;
}
/** G, E minor, C, D: four bars, eight seconds, then home. */
function tune() {
  const notes: [number, number, number, Voice][] = [], bars: [number, number[]][] = [[43, [67, 71, 74]], [40, [67, 71, 76]], [48, [67, 72, 76]], [50, [66, 69, 74]]];
  bars.forEach(([root, chord], b) => { const at = b * 4; notes.push([at, root, 0.30, 'bass'], [at + 1.5, root, 0.18, 'bass'], [at + 2, root + 7, 0.24, 'bass']); for (let i = 0; i < 8; i++) notes.push([at + i / 2, chord[[0, 1, 2, 1, 0, 2, 1, 2][i]], i % 2 ? 0.085 : 0.11, 'wood']); });
  const song: [number, number][] = [[0, 74], [1, 79], [2, 83], [3, 81], [3.5, 79], [4, 76], [5, 79], [6, 83], [8, 84], [9, 83], [10, 81], [11, 79], [11.5, 76], [12, 78], [13, 81], [14, 86], [15, 81], [15.5, 86]];
  for (const [at, n] of song) notes.push([at, n, 0.20, 'bell']); return notes;
}
const HOME: [number, number, number, Voice][] = [[0, 43, 0.34, 'bass'], [0, 55, 0.16, 'wood'], [0, 67, 0.15, 'wood'], [0, 71, 0.15, 'wood'], [0, 74, 0.13, 'bell'], [0.25, 79, 0.15, 'bell'], [0.5, 83, 0.15, 'bell'], [0.75, 86, 0.15, 'bell'], [1, 91, 0.18, 'bell']];

class Jingle {
  private c: AudioContext | null = null; private out: GainNode | null = null; private parts: AudioBuffer[] = [];
  /** Works the notes out ahead of time, so that the first key press costs nothing. */
  ready() { this.parts = [render(9.5, tune()), render(3.6, HOME)]; }
  /** Browsers stay silent until somebody has pressed something. */
  wake() { if (!this.parts.length || this.c) return; this.c = new AudioContext(); void this.c.resume(); }
  private go(b: AudioBuffer) { const c = this.c!, s = c.createBufferSource(), g = c.createGain(); g.gain.value = 0.8; s.buffer = b; s.connect(g).connect(c.destination); s.start(); return g; }
  start() { if (this.c) this.out = this.go(this.parts[0]); }
  /** The ticket lands: whatever was still playing makes way for the last chord, and after it there is silence. */
  land() { const c = this.c; if (!c) return; this.out?.gain.setTargetAtTime(0, c.currentTime, 0.06); const s = this.go(this.parts[1]); setTimeout(() => { s.disconnect(); void c.close(); }, 4200); this.c = null; this.parts = []; }
  /** For testing: loudest point and average of both parts. */
  probe() { return this.parts.map((b) => { const d = b.getChannelData(0); let m = 0, q = 0; for (const x of d) { m = Math.max(m, Math.abs(x)); q += x * x; } return [b.duration, +m.toFixed(2), +Math.sqrt(q / d.length).toFixed(3)]; }); }
}
export const jingle = new Jingle();
