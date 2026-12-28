import { air, beatPhase } from './air.ts';

// Every sound in the game is worked out here when it starts: nothing to download. The music has no tempo of its own, it follows the heart.

type Ctx = BaseAudioContext;
const TAU = Math.PI * 2, rnd = Math.random, clamp = (x: number, a: number, b: number) => Math.min(Math.max(x, a), b);
/** A sound written out sample by sample. */
const make = (c: Ctx, s: number, f: (t: number, i: number) => number) => { const b = c.createBuffer(1, Math.ceil(s * c.sampleRate), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = f(i / c.sampleRate, i); const n = Math.min(400, d.length); for (let i = 0; i < n; i++) d[d.length - 1 - i] *= i / n; return b; };
/** A plucked string: a burst of noise going round and round, a little duller each time. */
const pluck = (c: Ctx, hz: number, s = 1.7) => { const n = Math.round(c.sampleRate / hz), line = Float32Array.from({ length: n }, () => rnd() * 2 - 1); for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) line[i] = (line[i] + line[(i + 1) % n]) / 2; let last = 0; return make(c, s, (t, i) => { const j = i % n, v = line[j]; line[j] = (v * 0.52 + line[(j + 1) % n] * 0.48) * 0.9965; last += (v - last) * 0.55; return last * 0.85 * Math.min(t * 500, 1); }); };
const smoothNoise = (cut: number) => { let a = 0; return () => (a += (rnd() * 2 - 1 - a) * cut); };
const VOWELS = [[760, 1200], [480, 1850], [340, 2250], [520, 950], [380, 820]];
/** One wordless syllable: a buzzing throat behind two resonances. */
const syllable = (c: Ctx, hz: number, vowel: number, size: number, rough: number) => {
  const [f1, f2] = VOWELS[vowel % 5].map((f) => f * size), sr = c.sampleRate, res = (f: number, w: number) => { const r = Math.exp((-Math.PI * w) / sr), a = 2 * r * Math.cos((TAU * f) / sr), b = -r * r; let y1 = 0, y2 = 0; return (x: number) => { const y = (1 - r) * x + a * y1 + b * y2; y2 = y1; y1 = y; return y; }; };
  const A = res(f1, 90), B = res(f2, 130); let ph = 0; const L = 0.17, breath = smoothNoise(0.5);
  return make(c, L, (t) => { const u = t / L; ph += (hz * (1.06 - 0.12 * u) * (1 + 0.012 * Math.sin(t * 38))) / sr; const p = ph % 1, src = (p < 0.42 ? Math.sin((p / 0.42) * Math.PI) ** 2 : 0) - 0.21 + breath() * rough; return (A(src) * 3.4 + B(src) * 2.2) * Math.min(u * 9, 1) * (1 - u) ** 0.7; });
};
/** Throat height, size of the head, roughness, and how fast they talk. */
const VOICES: Record<string, [number, number, number, number]> = { her: [345, 1.32, 0.10, 0.105], him: [112, 0.94, 0.16, 0.15], chief: [92, 0.88, 0.30, 0.17], baker: [136, 0.98, 0.18, 0.125], foreman: [98, 0.90, 0.24, 0.13], weaver: [238, 1.16, 0.22, 0.135], sorter: [178, 1.08, 0.12, 0.115] };
/** The scale of the market: hijaz on D. */
const NOTE = [146.83, 155.56, 185.0, 196.0, 220.0, 233.08, 261.63, 293.66, 311.13, 369.99, 392.0];
/** Eight half beats to the bar, "." = rest. */
const TUNES = ['0.234.3.', '4.5432..', '7.654.3.', '2.3210..', '0.4.3.2.', '7.8765..', '4.3.2.1.', '0...4.2.'];

function kit(c: Ctx) {
  const n1 = smoothNoise(0.25), n2 = smoothNoise(0.7), n3 = smoothNoise(0.12); let crack = 0;
  const thump = (f: number, s: number, k: number) => make(c, s, (t) => Math.sin(TAU * (f * t + 26 * k * (1 - Math.exp(-t * 34)) / 34)) * Math.exp(-t * 15) * Math.min(t * 260, 1) + 0.16 * Math.sin(TAU * f * 2.1 * t) * Math.exp(-t * 26));
  return {
    lub: thump(46, 0.42, 1.5), dub: thump(61, 0.3, 1.2),
    dum: make(c, 0.5, (t) => Math.sin(TAU * (82 * t + 1.1 * (1 - Math.exp(-t * 40)))) * Math.exp(-t * 9) + n1() * 0.7 * Math.exp(-t * 90)),
    tek: make(c, 0.14, (t) => n2() * 1.1 * Math.exp(-t * 46) + 0.5 * Math.sin(TAU * 1180 * t) * Math.exp(-t * 60)), shaker: make(c, 0.09, (t) => (rnd() * 2 - 1) * 0.5 * Math.sin(Math.min(t * 40, Math.PI)) * Math.exp(-t * 28)),
    step: make(c, 0.12, (t) => n1() * 2.0 * Math.exp(-t * 42) * Math.min(t * 500, 1) + 0.4 * Math.sin(TAU * 96 * t) * Math.exp(-t * 48)),
    clink: make(c, 0.8, (t) => [2310, 3480, 5120, 6970].reduce((a, f, i) => a + Math.sin(TAU * f * t) * Math.exp(-t * (7 + 5 * i)) / (i + 1.6), 0) * 0.5), good: make(c, 0.9, (t) => (Math.sin(TAU * 587.3 * t) * Math.exp(-t * 6) + (t > 0.09 ? Math.sin(TAU * 880 * (t - 0.09)) * Math.exp(-(t - 0.09) * 5) : 0)) * 0.42),
    no: make(c, 0.2, (t) => Math.sin(TAU * (190 - 260 * t) * t) * Math.exp(-t * 18) * 0.8), slap: make(c, 0.35, (t) => (rnd() * 2 - 1) * Math.exp(-t * 60) * 0.9 + n1() * 2.4 * Math.exp(-t * 18) + 0.8 * Math.sin(TAU * 74 * t) * Math.exp(-t * 16)),
    paper: make(c, 0.24, (t) => n2() * (0.35 + 0.65 * Math.abs(Math.sin(t * 74))) * Math.sin(Math.min(t / 0.24, 1) * Math.PI) * 0.9), punch: make(c, 0.16, (t) => (rnd() * 2 - 1) * 0.7 * (Math.exp(-t * 130) + (t > 0.05 ? 0.8 * Math.exp(-(t - 0.05) * 90) : 0)) + 0.3 * Math.sin(TAU * 900 * t) * Math.exp(-t * 70)),
    bellows: make(c, 0.7, (t) => n3() * 5 * Math.sin(Math.min(t / 0.7, 1) * Math.PI) ** 1.4 * (0.8 + 0.2 * Math.sin(t * 60))), creak: make(c, 0.5, (t) => { const p = (t * (52 + 34 * Math.sin(t * 7))) % 1; return (Math.exp(-p * 9) - 0.11) * 0.6 * Math.sin(Math.min(t / 0.5, 1) * Math.PI) * (0.7 + 0.3 * n1()); }),
    chime: make(c, 1.8, (t) => [0, 0.24, 0.48].reduce((a, d, i) => { const q = t - d; return q < 0 ? a : a + (Math.sin(TAU * [523.25, 659.25, 783.99][i] * q) + 0.3 * Math.sin(TAU * [523.25, 659.25, 783.99][i] * 2.76 * q) * Math.exp(-q * 9)) * Math.exp(-q * 3.6); }, 0) * 0.32), clack: make(c, 0.1, (t) => n1() * 2.4 * Math.exp(-t * 60) + 0.5 * Math.sin(TAU * 140 * t) * Math.exp(-t * 50)),
    glow: make(c, 2.4, (t) => [220, 233.08, 330, 466.2].reduce((a, f, i) => a + Math.sin(TAU * f * t + Math.sin(t * (3 + i)) * 0.8), 0) * 0.14 * Math.sin((t / 2.4) * Math.PI)),
    noise: make(c, 4, () => rnd() * 2 - 1), fire: make(c, 4, (t) => { if (rnd() < 0.0011) crack = 0.4 + rnd() * 0.6; crack *= 0.982; return n3() * 0.8 + (rnd() * 2 - 1) * crack * 0.8; }), strings: NOTE.map((f) => pluck(c, f)),
    say: Object.fromEntries(Object.entries(VOICES).map(([k, [hz, size, rough]]) => [k, [0, 1, 2, 3, 4].map((v) => syllable(c, hz, v, size, rough))])) as Record<string, AudioBuffer[]>,
  };
}
type Kit = ReturnType<typeof kit>;
export type Fx = Exclude<keyof Kit, 'strings' | 'say' | 'noise' | 'fire'>;
/** What the game knows and the ear needs, once a frame. */
export interface Hears { place: string; bike: number | null; steps: [number, number]; near: number; fire: number; gust: number; train: number; scene: boolean; dark: number }

export class Sound {
  private c: AudioContext | null = null; private k!: Kit; private out!: GainNode; private wet!: GainNode; private beds: Record<string, { g: GainNode; f?: BiquadFilterNode; o?: AudioScheduledSourceNode[] }> = {}; private was = 1; private half = -1; private bar = 0; private tune = 0; private walked = [0, 0]; private rail = 0; private asleep = false; private ride = 0;
  muted = false;
  /** Browsers stay silent until somebody has pressed something. */
  wake() {
    if (this.c) { if (this.c.state === 'suspended' && !document.hidden) void this.c.resume(); return; } const A = window.AudioContext; if (!A) return;
    const c = (this.c = new A({ latencyHint: 'interactive' })); this.build(c); void c.resume(); document.addEventListener('visibilitychange', () => void (document.hidden ? c.suspend() : c.resume()));
  }
  private build(c: AudioContext) {
    this.k = kit(c); const press = c.createDynamicsCompressor(); press.threshold.value = -16; press.ratio.value = 4; press.attack.value = 0.004; press.release.value = 0.2; press.connect(c.destination); this.out = c.createGain(); this.out.gain.value = 1.35; this.out.connect(press);
    const room = c.createConvolver(), tail = c.createBuffer(2, 2.4 * c.sampleRate, c.sampleRate); for (let q = 0; q < 2; q++) { const d = tail.getChannelData(q), s = smoothNoise(0.45); for (let i = 0; i < d.length; i++) d[i] = s() * (1 - i / d.length) ** 2.6; } room.buffer = tail; this.wet = c.createGain(); this.wet.gain.value = 0.5; this.wet.connect(room); room.connect(this.out);
    const bed = (name: string, b: AudioBuffer, type: BiquadFilterType, hz: number, q: number) => { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; s.loop = true; f.type = type; f.frequency.value = hz; f.Q.value = q; g.gain.value = 0; s.connect(f).connect(g).connect(this.out); s.start(0, rnd() * 3); this.beds[name] = { g, f }; };
    bed('wind', this.k.noise, 'bandpass', 420, 0.7); bed('air', this.k.noise, 'lowpass', 190, 0.3); bed('fire', this.k.fire, 'lowpass', 2600, 0.4); bed('crowd', this.crowd(c), 'lowpass', 1500, 0.3); bed('rail', this.k.noise, 'lowpass', 150, 1.4);
    { const g = c.createGain(), f = c.createBiquadFilter(), am = c.createGain(), a = c.createOscillator(), b = c.createOscillator(), l = c.createOscillator(); a.type = 'sawtooth'; b.type = 'square'; l.type = 'sawtooth'; a.frequency.value = b.frequency.value = 40; l.frequency.value = 20; f.type = 'lowpass'; f.frequency.value = 300; f.Q.value = 2; g.gain.value = 0; am.gain.value = 0.6; const d = c.createGain(); d.gain.value = 0.4; l.connect(d).connect(am.gain); a.connect(f); b.connect(f); f.connect(am).connect(g).connect(this.out); for (const o of [a, b, l]) o.start(); this.beds.engine = { g, f, o: [a, b, l] }; }
    { const g = c.createGain(), f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 520; g.gain.value = 0; const o = [73.42, 110, 146.83, 220.6].map((hz, i) => { const q = c.createOscillator(), v = c.createGain(); q.type = i < 2 ? 'triangle' : 'sine'; q.frequency.value = hz; q.detune.value = [-4, 5, 3, -6][i]; v.gain.value = [0.5, 0.34, 0.2, 0.1][i]; q.connect(v).connect(f); q.start(); return q; }); f.connect(g); g.connect(this.out); g.connect(this.wet); this.beds.pad = { g, f, o }; }
  }
  /** A market heard from the next street: many voices, no words. */
  private crowd(c: Ctx) { const n = 6 * c.sampleRate, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0), all = Object.values(this.k.say); for (let i = 0; i < 190; i++) { const s = all[Math.floor(rnd() * all.length)][Math.floor(rnd() * 5)].getChannelData(0), at = Math.floor(rnd() * n), sp = 0.75 + rnd() * 0.5, a = 0.05 + 0.13 * rnd() ** 2; for (let j = 0; j < s.length / sp - 1; j++) d[(at + j) % n] += s[Math.floor(j * sp)] * a; } return b; }
  private hit(b: AudioBuffer, vol: number, rate = 1, wet = 0.3, at = 0, pan = 0) { const c = this.c; if (!c || c.state !== 'running') return; const s = c.createBufferSource(), g = c.createGain(), p = c.createStereoPanner(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = vol; p.pan.value = pan; s.connect(g).connect(p); p.connect(this.out); if (wet) { const w = c.createGain(); w.gain.value = wet; p.connect(w).connect(this.wet); } s.start(c.currentTime + at); }
  fx(name: Fx, vol = 0.5, rate = 1, wet = 0.35) { if (this.c) this.hit(this.k[name], vol, rate, wet); }
  /** A few syllables for a sentence, rising or falling the way it ends. */
  talk(who: string, text: string, soft = false) {
    const v = VOICES[who]; if (!v || !this.c) return; const n = clamp(Math.round(text.replace(/[^a-z ]/gi, '').length / 3.6), 1, 9), up = /\?/.test(text) ? 0.22 : /!/.test(text) ? 0.05 : -0.12, set = this.k.say[who]; let at = 0.05;
    for (let i = 0; i < n; i++) { this.hit(set[Math.floor(rnd() * 5)], (soft ? 0.16 : 0.34) * (0.8 + 0.4 * rnd()), 1 + 0.07 * (rnd() - 0.5) * 2 + (up * i) / n + (i % 3 ? 0 : 0.06), 0.22, at); at += v[3] * (0.9 + 0.35 * rnd()) + (rnd() < 0.14 ? 0.09 : 0); }
  }
  /** One heartbeat, by hand: while they are looking for their pulse. */
  thump() { this.fx('lub', 1.1, 1, 0.5); if (this.c) this.hit(this.k.dub, 0.7, 1, 0.5, 0.24); }
  toggle() { this.muted = !this.muted; if (this.c) this.out.gain.setTargetAtTime(this.muted ? 0 : 1.35, this.c.currentTime, 0.05); }
  private to(name: string, vol: number, hz?: number, q = 0.12) { const b = this.beds[name], t = this.c!.currentTime; b.g.gain.setTargetAtTime(vol, t, q); if (hz && b.f) b.f.frequency.setTargetAtTime(hz, t, q); }
  /** `quiet`: no heart yet, it has not been found. */
  update(dt: number, h: Hears, quiet: boolean) {
    const c = this.c; if (!c || c.state !== 'running') return; const t = c.currentTime, on = 1 - h.dark, city = h.place === 'terrace', lanes = h.place === 'lanes', street = h.place === 'street', lungs = h.place === 'lungs', travel = h.place === 'train' || h.place === 'platform';
    // the heart itself, exactly where the light shows it
    const p = beatPhase(air.time.value), crossed = (q: number) => (this.was < q && p >= q) || (this.was > p && (this.was < q || p >= q)), loud = quiet ? 0 : (city ? 0.95 : travel ? 0.8 : street ? 0.6 : lungs ? 0.35 : 0.34) * (1 + 0.3 * air.beat.value.z) * (h.scene ? 0.8 : 1);
    if (loud && crossed(0.06)) this.hit(this.k.lub, loud, 1, 0.45); if (loud && crossed(0.33)) this.hit(this.k.dub, loud * 0.62, 1, 0.4);
    // the band: two notes to a heartbeat. Drums come in with the bike
    const half = p < 0.06 ? 1 : p < 0.56 ? 0 : 1; if (!quiet && half !== this.half) { this.half = half; const i = this.bar % 8; if (i === 0) this.tune = Math.floor(rnd() * TUNES.length); this.ride += (((h.bike ?? 0) > 3 ? 1 : 0) - this.ride) * 0.5; const vol = (lanes ? 0.26 : street ? 0.16 : city ? 0.13 : lungs ? 0.2 : 0.1) * (h.scene ? 0.45 : 1) * on, phrase = Math.floor(this.bar / 8) % 4, n = TUNES[this.tune][i];
      if (n !== '.' && (phrase < 3 || this.ride > 0.4)) this.hit(this.k.strings[+n + (lungs ? 3 : 0)], vol * (i % 4 ? 0.8 : 1), 1, 0.5, 0, 0.25 * Math.sin(this.bar)); if (phrase === 1 && i === 0) this.hit(this.k.strings[0], vol * 0.8, 0.5, 0.5);
      if (lanes && this.ride > 0.25 && !h.scene) { const v = 0.30 * this.ride * on; if ('10010010'[i] === '1') this.hit(this.k.dum, v, 1, 0.2); if ('00101101'[i] === '1') this.hit(this.k.tek, v * 0.7, 0.95 + 0.1 * rnd(), 0.25, 0, 0.2); this.hit(this.k.shaker, v * 0.5, 1, 0.1, 0, -0.3); } this.bar++; }
    this.was = p;
    // what hums and murmurs all the time
    this.to('pad', quiet ? 0.02 : (city ? 0.10 : lungs ? 0.12 : travel ? 0.08 : 0.055) * on * (h.scene ? 0.8 : 1), lungs ? 900 : city ? 620 : 420, 0.8); this.to('air', (city ? 0.10 : lungs ? 0.12 : 0.06) * on, undefined, 0.6); this.to('crowd', (lanes || street ? clamp(h.near / 14, 0.1, 1) * 0.34 : city ? 0.07 : 0) * on * (h.scene ? 0.45 : 1), undefined, 0.5);
    this.to('wind', (clamp(h.gust, 0, 1.6) * 0.42 + (h.bike ? clamp(Math.abs(h.bike) / 16, 0, 1) ** 2 * 0.10 : 0)) * on, 330 + 520 * clamp(h.gust, 0, 1.6) + 40 * Math.sin(t * 2.3)); this.to('fire', lanes ? h.fire * 0.5 * on : 0);
    this.to('rail', h.train > 0.2 && !street ? clamp(h.train / 12, 0.15, 1) * 0.6 * on : 0, 90 + 14 * h.train); if (!street && (this.rail += h.train * dt) > 6.5) { this.rail = 0; this.hit(this.k.clack, 0.24 * on); this.hit(this.k.clack, 0.18 * on, 0.9, 0.3, 0.13); }
    // the bike: one cylinder, idling and then not
    const v = h.bike, e = this.beds.engine; if (v === null) this.to('engine', 0); else { const s = Math.abs(v), gear = s < 5 ? s / 5 : s < 10 ? (s - 2.4) / 7.6 : (s - 4) / 12, hz = 24 + 44 * clamp(gear, 0, 1.05) + 0.8 * Math.sin(t * 9); (e.o![0] as OscillatorNode).frequency.setTargetAtTime(hz, t, 0.07); (e.o![1] as OscillatorNode).frequency.setTargetAtTime(hz * 1.5, t, 0.07); (e.o![2] as OscillatorNode).frequency.setTargetAtTime(hz / 2, t, 0.07); this.to('engine', (0.055 + 0.05 * clamp(s / 12, 0, 1)) * on * (h.scene ? 0.4 : 1), 170 + 46 * s); }
    // feet, his heavier than hers
    h.steps.forEach((sp, i) => { if (sp < 0.3) { this.walked[i] = 0.4; return; } this.walked[i] += sp * dt; const stride = (i ? 0.42 : 0.78) * (sp > 2.4 ? 1.5 : 1); if (this.walked[i] > stride) { this.walked[i] = 0; this.hit(this.k.step, (i ? 0.10 : 0.2) * (sp > 2.4 ? 1.3 : 1) * on, (i ? 1.5 : 1) * (0.92 + 0.16 * rnd()), 0.12); } });
  }
  /** For testing: how loud it is right now, and every recipe by name. */
  probe() { const c = this.c; if (!c) return 'asleep'; const peak = (b: AudioBuffer) => { const d = b.getChannelData(0); let m = 0, s = 0; for (const x of d) { m = Math.max(m, Math.abs(x)); s += x * x; } return [+m.toFixed(2), +Math.sqrt(s / d.length).toFixed(3)]; }; return { state: c.state, ...Object.fromEntries(Object.entries(this.k).flatMap(([k, b]) => (b instanceof AudioBuffer ? [[k, peak(b)]] : Array.isArray(b) ? [[k, peak(b[0])]] : Object.entries(b).map(([q, s]) => [q, peak((s as AudioBuffer[])[0])])))) }; }
  tap() { const c = this.c!; const a = c.createAnalyser(); a.fftSize = 8192; this.out.connect(a); return a; }
}
export const sound = new Sound();
