import * as THREE from 'three';

/** Values every surface shares: the heartbeat, the light of the heart, and the air between things. */
export const air = {
  time: { value: 0 },
  toHeart: { value: new THREE.Vector3(-15, 9, -94).normalize() },
  heartAt: { value: new THREE.Vector3(-16, 8.8, -84) },
  lantern: { value: new THREE.Vector3() },
  lanternPower: { value: 1 },
  gust: { value: 0 },
  /** The heartbeat: how long one takes in seconds, when one began, and how much harder than usual it beats. The player's own, once they have tapped it in. */
  beat: { value: new THREE.Vector3(0.92, 0, 0) },
  /** The haze itself: in the shade, towards the light, right around the light; how thick; how much the beat shows; how far the eye has opened. */
  shade: { value: new THREE.Color(0.046, 0.020, 0.046) }, warm: { value: new THREE.Color(0.255, 0.098, 0.058) }, core: { value: new THREE.Color(0.26, 0.109, 0.044) },
  thick: { value: 0.0135 }, pulse: { value: 1 }, gain: { value: 1 },
  /** What falls on the train from outside: from everywhere, and from the direction of the light. */
  outside: { value: new THREE.Color(0.10, 0.05, 0.07) }, beam: { value: new THREE.Color(0.5, 0.2, 0.1) },
  /** The town lies on the inside of a tube, so its side streets climb. x: where the bottom is (always under the camera), y: the height of the ground, z: 1 / radius, 0 = flat. */
  roll: { value: new THREE.Vector3() },
  feet: { value: [0, 1, 2, 3].map(() => new THREE.Vector3(0, 9, 0)) },
};

let chip = '';
/** A modest graphics chip, or a phone, gets lighter shading and a smaller picture. ?look=full or ?look=fast decides by hand. */
export const FAST = (() => {
  const ask = new URLSearchParams(location.search).get('look'); if (ask) return ask === 'fast';
  const gl = document.createElement('canvas').getContext('webgl2', { powerPreference: 'high-performance' }), x = gl?.getExtension('WEBGL_debug_renderer_info'); chip = gl && x ? String(gl.getParameter(x.UNMASKED_RENDERER_WEBGL)) : 'unknown';
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  try { if (localStorage.getItem('slow chip') === chip) return true; } catch { /* storage switched off */ }
  return matchMedia('(pointer: coarse)').matches || /Intel(?!.*Arc)|Radeon\(TM\) Graphics|Adreno|Mali|SwiftShader|Basic Render/i.test(chip);
})();
/** The full look turned out too heavy here: remember that for this chip and start again with the light one. */
export function lighter() {
  if (FAST || location.search.includes('look=')) return;
  try { localStorage.setItem('slow chip', chip); if (localStorage.getItem('slow chip') === chip) location.reload(); } catch { /* cannot remember, so a reload would go round in circles */ }
}

/** One heartbeat: lub, then dub. The glow leaves the heart and rolls down the street. */
export const BEAT = /* glsl */`
uniform float uPulse; uniform vec3 uBeat;
float beat(float t) { float p = fract((t - uBeat.y) / uBeat.x); return (exp(-pow((p - .10) / .060, 2.)) + .62 * exp(-pow((p - .37) / .070, 2.))) * (1. + uBeat.z); }
float heartGlow(vec3 at, float t, vec3 heart) { return mix(1., .78 + .55 * beat(t - distance(at, heart) / 95.), uPulse); }`;
/** Where in a heartbeat we are, 0 to 1. The strongest moment is at 0.1. */
export const beatPhase = (t: number) => { const { x, y } = air.beat.value, p = (t - y) / x; return p - Math.floor(p); };
export const beat = (t: number) => { const p = beatPhase(t); return (Math.exp(-(((p - 0.1) / 0.06) ** 2)) + 0.62 * Math.exp(-(((p - 0.37) / 0.07) ** 2))) * (1 + air.beat.value.z); };

export const AIR = /* glsl */`
uniform float uTime, uThick; uniform vec3 uToHeart, uHeartAt, uShade, uWarm, uCore;
${BEAT}
// Plasma haze: thicker low down, plum in the shade, amber where you look towards the heart.
vec3 haze(vec3 col, vec3 from, vec3 at) {
  if (any(equal(floatBitsToUint(col) & 0x7f800000u, uvec3(0x7f800000u)))) col = vec3(.06, .025, .03); // one bad pixel would spread through the glow
  vec3 v = at - from; float d = length(v); v /= max(d, 1e-4);
  float k = .045, h = max(from.y, 0.), dy = v.y * d;
  float thick = uThick * exp(-k * h) * d * (abs(dy) < .01 ? 1. : (1. - exp(-k * dy)) / (k * dy));
  float f = 1. - exp(-max(thick, 0.));
  float s = max(dot(v, uToHeart), 0.);
  vec3 c = mix(uShade, uWarm, .55 * pow(s, 3.) + .45 * pow(s, 14.)) + uCore * pow(s, 60.);
  return mix(col, c * (.86 + .14 * heartGlow(at, uTime, uHeartAt)), f);
}`;

/** For vertex shaders: where a point ends up once the ground is bent up at the sides. Walking, light and textures all go on in the flat world. */
export const ROLL = /* glsl */`uniform vec3 uRoll; vec3 rolled(vec3 p) { if (uRoll.z == 0.) return p; float a = (p.x - uRoll.x) * uRoll.z, r = 1. / uRoll.z - p.y + uRoll.y; return vec3(uRoll.x + sin(a) * r, uRoll.y + 1. / uRoll.z - cos(a) * r, p.z); }\n`;
export function rolled(p: THREE.Vector3) { const { x, y, z } = air.roll.value; if (!z) return p; const a = (p.x - x) * z, r = 1 / z - p.y + y; return p.set(x + Math.sin(a) * r, y + 1 / z - Math.cos(a) * r, p.z); }

/** The uniforms that AIR reads. */
export const AIRS = () => ({ uTime: air.time, uToHeart: air.toHeart, uHeartAt: air.heartAt, uShade: air.shade, uWarm: air.warm, uCore: air.core, uThick: air.thick, uPulse: air.pulse, uBeat: air.beat, uRoll: air.roll });

/** Puts the shared air into any three.js material. Call from onBeforeCompile. */
export function breathe(s: THREE.WebGLProgramParametersWithUniforms) {
  Object.assign(s.uniforms, AIRS());
  s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt; ${ROLL}`)
    .replace('#include <project_vertex>', '#include <project_vertex>\nif (uRoll.z != 0.) { mvPosition = viewMatrix * vec4(rolled((modelMatrix * vec4(transformed, 1.)).xyz), 1.); gl_Position = projectionMatrix * mvPosition; }')
    .replace('#include <fog_vertex>', 'vAt = (modelMatrix * vec4(transformed, 1.)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt;\n${AIR}`)
    .replace('#include <fog_fragment>', 'gl_FragColor.rgb = haze(gl_FragColor.rgb, cameraPosition, vAt);');
}
