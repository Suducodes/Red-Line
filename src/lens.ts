import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { FAST, air, beat } from './air.ts';

const VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const SOUND = 'vec3 sound(vec3 c) { return any(equal(floatBitsToUint(c) & 0x7f800000u, uvec3(0x7f800000u))) ? vec3(.05, .02, .03) : c; }\n'; // one bad pixel would grow into a black blot (compilers drop isnan, so look at the bits)
const pass = (uniforms: Record<string, THREE.IUniform>, frag: string) => new FullScreenQuad(new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: 'varying vec2 vUv;\n' + SOUND + frag, depthTest: false, depthWrite: false }));
const target = (o: THREE.RenderTargetOptions = {}) => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false, ...o });

/** The camera's eye: light shafts, glow, gentle focus, film colour. */
export class Lens {
  private hdr = target({ depthBuffer: true, samples: FAST ? 0 : 4 });
  private ldr = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); // the finished picture before it is brought to the size of the screen
  private rays = [target(), target()];
  private mips = Array.from({ length: FAST ? 5 : 6 }, () => target());
  private ups = Array.from({ length: FAST ? 4 : 5 }, () => target());
  focus = 5;
  dark = 0; shafts = 1; soft = 1; plain = 0; // plain: 0 = storybook colour, 1 = colour as the eye sees it
  private mask = pass({ t: { value: null }, d: { value: null } }, 'uniform sampler2D t, d; void main() { float z = texture2D(d, vUv).x; vec3 c = texture2D(t, vUv).rgb; float far = smoothstep(.9965, .9990, z); gl_FragColor = vec4(min(c, vec3(3.5)) * far * smoothstep(.35, 1.2, max(c.r, c.g)), 1.); }');
  private shaft = pass({ t: { value: null }, at: { value: new THREE.Vector2() }, len: { value: 1 } }, `uniform sampler2D t; uniform vec2 at; uniform float len; void main() { vec2 s = (at - vUv) * len / 14.; vec2 p = vUv + s * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453); vec3 c = vec3(0.); float w = 1., n = 0.; for (int i = 0; i < 14; i++) { c += texture2D(t, clamp(p, 0., 1.)).rgb * w; n += w; w *= .955; p += s; } gl_FragColor = vec4(c / n, 1.); }`);
  private down = pass({ t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } }, `uniform sampler2D t; uniform vec2 px; uniform float first; vec3 g(vec2 o) { vec3 c = sound(texture2D(t, vUv + o * px).rgb); if (first > .5) { c = min(c, vec3(14.)); float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.75, 2.2, l); } return c; }
    void main() { vec3 c = g(vec2(0.)) * .25 + (g(vec2(1., 1.)) + g(vec2(-1., 1.)) + g(vec2(1., -1.)) + g(vec2(-1., -1.))) * .125 + (g(vec2(2., 0.)) + g(vec2(-2., 0.)) + g(vec2(0., 2.)) + g(vec2(0., -2.))) * .0625; gl_FragColor = vec4(c, 1.); }`);
  private up = pass({ t: { value: null }, lo: { value: null }, px: { value: new THREE.Vector2() } }, `uniform sampler2D t, lo; uniform vec2 px; void main() { vec3 c = vec3(0.); for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) c += texture2D(lo, vUv + vec2(x, y) * px).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); gl_FragColor = vec4(texture2D(t, vUv).rgb + c / 16. * .92, 1.); }`);
  private film = pass({ t: { value: null }, d: { value: null }, bloom: { value: null }, rays: { value: null }, soft: { value: null }, time: air.time, focus: { value: 5 }, nf: { value: new THREE.Vector2() }, shaft: { value: 1 }, dark: { value: 0 }, gentle: { value: 1 }, plain: { value: 0 } }, `
    uniform sampler2D t, d, bloom, rays, soft; uniform float time, focus, shaft, dark, gentle, plain; uniform vec2 nf;
    vec3 agx(vec3 c) { // AgX curve (Troy Sobotka), the same film response Blender uses
      c = mat3(.842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336, .0792237451477643, .0791661274605434, .879142973793104) * c;
      c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.5, 0., 1.); vec3 x2 = c * c, x4 = x2 * x2;
      c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + .4298 * x2 + .1191 * c - .00232;
      float l = dot(c, vec3(.2126, .7152, .0722)); c = pow(max(c, 0.), vec3(1.22)); c = max(l * .0 + mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, mix(1.14, 1.12, plain)), 0.); c = mix(c * vec3(.93, .97, 1.16) + vec3(.004, .003, .012), c * vec3(1.03, 1.01, .95), smoothstep(.05, .6, l));
      return clamp(mat3(1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417, -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116) * c, 0., 1.); }
    void main() {
      float z = texture2D(d, vUv).x, dist = nf.x * nf.y / (nf.y - z * (nf.y - nf.x));
      float blur = clamp((abs(dist - focus) - focus * .55) / (focus * 3.5 + 6.), 0., 1.) * .8;
      vec2 e = vUv - .5; ${FAST ? 'vec3 c = sound(texture2D(t, vUv).rgb);' : 'vec3 c = sound(texture2D(t, vUv).rgb); c.r = mix(c.r, sound(texture2D(t, vUv - e * .0022).rgb).r, .7); c.b = mix(c.b, sound(texture2D(t, vUv + e * .0022).rgb).b, .7);'}
      c = mix(c, texture2D(soft, vUv).rgb, blur * .75 * gentle);
      c += texture2D(bloom, vUv).rgb * mix(.070, .042, plain) + texture2D(rays, vUv).rgb * vec3(1., .62, .38) * .24 * shaft;
      c *= 1. - .85 * dot(e, e);
      c = agx(c * mix(1.08, 1.50, plain)); float g = fract(sin(dot(gl_FragCoord.xy + fract(time) * 61., vec2(12.9898, 78.233))) * 43758.5453) - .5; ${FAST ? '' : 'c += g * .018;'} c *= 1. - dark;
      gl_FragColor = vec4(c, texture2D(t, vUv).a); }`);
  /** Every frame looks from a hair's breadth beside the last one. Laid over each other, with everything put back to where it was, many small pictures make one sharp one. */
  private weave = pass({ t: { value: null }, d: { value: null }, old: { value: null }, shift: { value: new THREE.Vector2() }, back: { value: new THREE.Matrix4() }, was: { value: new THREE.Matrix4() }, fresh: { value: 1 }, n: { value: 0 }, who: { value: [new THREE.Vector3(), new THREE.Vector3()] }, gone: { value: [new THREE.Vector3(), new THREE.Vector3()] }, eye: { value: new THREE.Vector3() }, girth: { value: 0.55 }, along: { value: new THREE.Matrix4() }, aboard: { value: 0 } }, /* glsl */`
    uniform sampler2D t, d, old; uniform vec2 shift; uniform mat4 back, was, along; uniform float fresh, aboard, n; uniform vec3 who[2], gone[2], eye; uniform float girth;
    void main() {
      vec2 N = vec2(textureSize(old, 0)), at = gl_FragCoord.xy / N; // counted in real pixels: the screen and its stored copy can differ by a rounded-off row
      ivec2 size = textureSize(t, 0); vec2 p = at * vec2(size) + shift; ivec2 c = ivec2(floor(p)), top = size - 1; vec3 sum = vec3(0.), all = vec3(0.), lo = vec3(9.), hi = vec3(-9.); float ws = 0., wm = 0., z = 1.; vec4 soft = vec4(0.); bool stirs = false, alive = false;
      for (int i = 0; i < 5; i++) { ivec2 s2 = i == 0 ? ivec2(0) : i == 1 ? ivec2(1, 0) : i == 2 ? ivec2(-1, 0) : i == 3 ? ivec2(0, 1) : ivec2(0, -1); vec3 s = texelFetch(t, clamp(c + s2, ivec2(0), top), 0).rgb; vec2 o = vec2(c + s2) + .5 - p; float e = dot(o, o), w = max(1. - .6 * e, 0.), b = max(1. - .4 * e, 0.); w *= w * w; b *= b; soft += vec4(s, 1.) * b; all += s; sum += s * w; ws += w; if (i == 0) wm = w; lo = min(lo, s); hi = max(hi, s); z = min(z, texelFetch(d, clamp(c + s2, ivec2(0), top), 0).x); }
      // the nearest thing around decides how this spot moved, so outlines travel with whoever they belong to
      vec3 now = sum / ws, give = (hi - lo) * .12; now = clamp(now + (now - all * .2) * .6, lo, hi); lo -= give; hi += give;
      vec4 P = back * vec4(at * 2. - 1., z * 2. - 1., 1.); P /= P.w;
      if (aboard > .5 && distance(P.xyz, eye) < 11.) P = along * P;   // the carriage and all in it move together
      else for (int i = 0; i < 2; i++) { vec3 o = P.xyz - who[i]; if (dot(o.xz, o.xz) < girth && o.y > .03 && o.y < 2.3) { P.xyz -= gone[i]; alive = true; stirs = dot(gone[i], gone[i]) > 1e-6; break; } } // so do people
      if (texelFetch(t, clamp(c, ivec2(0), top), 0).a < .5) stirs = true; // the crowd marks itself
      vec4 q = was * P; vec2 u = q.xy / q.w * .5 + .5; bool lost = fresh > .5 || q.w <= 0. || any(lessThan(u, vec2(0.))) || any(greaterThan(u, vec2(1.)));
      float speed = length((u - at) * N); vec4 h;
      if (speed < .003) h = vec4(texture2D(old, u).rgb, 1.); else { // standing still, one read is exact
      vec2 g = u * N, e = floor(g - .5) + .5, f = g - e, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w = w1 + w2, mid = (e + w2 / w) / N, l = (e - 1.) / N, r = (e + 2.) / N;
      h = vec4(texture2D(old, mid).rgb, 1.) * w.x * w.y + vec4(texture2D(old, vec2(mid.x, l.y)).rgb, 1.) * w.x * w0.y + vec4(texture2D(old, vec2(l.x, mid.y)).rgb, 1.) * w0.x * w.y + vec4(texture2D(old, vec2(r.x, mid.y)).rgb, 1.) * w3.x * w.y + vec4(texture2D(old, vec2(mid.x, r.y)).rgb, 1.) * w.x * w3.y; }
      vec3 past = clamp(h.rgb / h.a, lo, hi); float k = mix(.035, .13, wm) + .10 * min(speed / 12., 1.); if (lost || stirs) { vec3 s = soft.rgb / soft.a; now = lost ? s : clamp(s + (s - all * .2) * 1.1, lo, hi); k = max(k, .3); } // legs and arms swing: little old to build on, so round off the steps, then bring back the detail
      else if (alive) k = max(k, .09); // breathing, blinking: the old picture is always a little out of date
      gl_FragColor = vec4((lost ? now : mix(past, now, k)) + (fract(52.9829 * fract(dot(gl_FragCoord.xy + n * 71., vec2(.0671, .00584)))) - .5) / 255., 1.); }`); // the last term rounds fairly, or small changes would never arrive
  private past = new THREE.FramebufferTexture(1, 1); private frame = 0; private seen = new THREE.Matrix4(); private eye = new THREE.Vector3(1e9, 0, 0); private stood = [new THREE.Vector3(), new THREE.Vector3()]; private rode = new THREE.Matrix4(); private rides = false;
  /** Who walks about, and the carriage while they ride in it: these do not stay where the last frame saw them. */
  private shift = new THREE.Vector2(); private flat = new THREE.Matrix4();
  /** How far round each of them moves with them, squared: more when they ride. */
  girth = 0.55; people: THREE.Vector3[] = []; carriage: THREE.Matrix4 | null = null;
  private half = target();
  private copy = pass({ t: { value: null }, px: { value: new THREE.Vector2() } }, `uniform sampler2D t; uniform vec2 px; void main() { vec3 c = vec3(0.); for (int i = 0; i < ${FAST ? 6 : 12}; i++) { float a = float(i) * 2.4, r = sqrt(float(i) + .5) * 1.35; c += min(sound(texture2D(t, vUv + vec2(cos(a), sin(a)) * r * px).rgb), vec3(9.)); } gl_FragColor = vec4(c / ${FAST ? 6 : 12}., 1.); }`);

  constructor() { this.hdr.depthTexture = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType); }

  /** w, h: the picture as drawn. W, H: the screen. */
  resize(w: number, h: number, W = w, H = h) {
    if (FAST && (this.past.image.width !== W || this.past.image.height !== H)) { this.past.dispose(); this.past = new THREE.FramebufferTexture(W, H); this.past.minFilter = this.past.magFilter = THREE.LinearFilter; this.eye.x = 1e9; }
    const c = FAST ? 1 : 0; this.hdr.setSize(w, h); if (FAST) this.ldr.setSize(w, h);
    this.half.setSize(w >> (1 + c), h >> (1 + c));
    this.rays.forEach((r) => r.setSize(w >> (2 + c), h >> (2 + c)));
    this.mips.forEach((m, i) => m.setSize(Math.max(w >> (i + 1 + c), 1), Math.max(h >> (i + 1 + c), 1)));
    this.ups.forEach((m, i) => m.setSize(Math.max(w >> (i + 1 + c), 1), Math.max(h >> (i + 1 + c), 1)));
  }
  private run(r: THREE.WebGLRenderer, q: FullScreenQuad, to: THREE.WebGLRenderTarget | null, u: Record<string, unknown>) {
    const m = q.material as THREE.ShaderMaterial; for (const k in u) m.uniforms[k].value = u[k]; r.setRenderTarget(to); q.render(r);
  }
  render(r: THREE.WebGLRenderer, scene: THREE.Scene, cam: THREE.PerspectiveCamera) {
    const j = this.shift.set(0, 0), n = (++this.frame % 32) + 1, flat = this.flat.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).clone(), E = cam.projectionMatrix.elements, e8 = E[8], e9 = E[9];
    if (FAST) { for (let i = n, f = 0.5; i; i >>= 1, f /= 2) j.x += (i & 1) * f; for (let i = n, f = 1 / 3; i; i = Math.floor(i / 3), f /= 3) j.y += (i % 3) * f; j.subScalar(0.5); E[8] -= (2 * j.x) / this.hdr.width; E[9] -= (2 * j.y) / this.hdr.height; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); }
    r.setRenderTarget(this.hdr); r.clear(); r.render(scene, cam);
    if (FAST) { E[8] = e8; E[9] = e9; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); }
    const T = this.hdr.texture, D = this.hdr.depthTexture, px = (t: THREE.WebGLRenderTarget) => new THREE.Vector2(1 / t.width, 1 / t.height);
    this.run(r, this.copy, this.half, { t: T, px: px(this.half) });
    const sun = air.heartAt.value.clone().project(cam), front = sun.z < 1 ? Math.max(0, 1 - Math.max(Math.abs(sun.x), Math.abs(sun.y)) * 0.55) : 0;
    this.run(r, this.mask, this.rays[0], { t: T, d: D });
    const at = new THREE.Vector2(sun.x * 0.5 + 0.5, sun.y * 0.5 + 0.5);
    this.run(r, this.shaft, this.rays[1], { t: this.rays[0].texture, at, len: 0.75 }); this.run(r, this.shaft, this.rays[0], { t: this.rays[1].texture, at, len: 0.22 });
    let src: THREE.WebGLRenderTarget = this.hdr;
    this.mips.forEach((m, i) => { this.run(r, this.down, m, { t: src.texture, px: px(src).multiplyScalar(FAST && !i ? 2 : 1), first: i ? 0 : 1 }); src = m; });
    for (let i = this.ups.length - 1; i >= 0; i--) { this.run(r, this.up, this.ups[i], { t: this.mips[i].texture, lo: src.texture, px: px(src) }); src = this.ups[i]; }
    this.run(r, this.film, FAST ? this.ldr : null, { t: T, d: D, bloom: src.texture, rays: this.rays[0].texture, soft: this.half.texture, focus: this.focus, nf: new THREE.Vector2(cam.near, cam.far), shaft: this.shafts * front * (0.8 + 0.5 * beat(air.time.value) * air.pulse.value), dark: this.dark, gentle: this.soft, plain: this.plain });
    if (!FAST) return;
    const W = this.weave.material as THREE.ShaderMaterial, u = W.uniforms, at3 = cam.position, on = !!this.carriage;
    this.people.forEach((p, i) => { u.who.value[i].copy(p); u.gone.value[i].copy(p).sub(this.stood[i]); this.stood[i].copy(p); });
    if (this.carriage) { u.along.value.copy(this.carriage).invert().premultiply(this.rode); this.rode.copy(this.carriage); }
    this.run(r, this.weave, null, { t: this.ldr.texture, d: D, old: this.past, n: n * 0.618, shift: j, back: flat.clone().invert(), was: this.seen, fresh: this.eye.distanceTo(at3) > 4 && !(on && this.rides) ? 1 : 0, eye: at3, girth: this.girth, aboard: on && this.rides ? 1 : 0 });
    this.seen.copy(flat); this.eye.copy(at3); this.rides = on; r.copyFramebufferToTexture(this.past); // what is on the screen now is what the next frame builds on
  }
}
