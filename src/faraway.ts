import * as THREE from 'three';
import { AIRS, BEAT } from './air.ts';

// Everything far away, painted once all around you and then only looked up. Each point remembers its colour, how much of it is heartbeat, and how
// far off it is: so the city still pulses, still shifts correctly as you walk, and still hides what is behind it.
const GAIN = 1.6, NEAR = 40, T = 1.012; // T: every side is painted slightly too wide, so the seams meet
/** Where a direction lands in the painting, and how far off the painted thing there is. */
const LOOK = /* glsl */`vec2 where_(vec3 d) { vec3 a = abs(d), F, U = vec3(0., 1., 0.); float i; if (a.x >= a.y && a.x >= a.z) { F = vec3(sign(d.x), 0., 0.); i = d.x > 0. ? 0. : 1.; } else if (a.y >= a.z) { F = vec3(0., sign(d.y), 0.); U = vec3(0., 0., sign(d.y)); i = d.y > 0. ? 2. : 3.; } else { F = vec3(0., 0., sign(d.z)); i = d.z > 0. ? 4. : 5.; }
          return (vec2(mod(i, 3.), floor(i / 3.)) + vec2(dot(d, cross(F, U)), dot(d, U)) / dot(d, F) / ${T} * .5 + .5) / vec2(3., 2.); }
        float off(vec2 q) { ivec2 i = ivec2(q * vec2(textureSize(tA, 0))); float a = floor(texelFetch(tA, i, 0).a * 255. + .5); return a < .5 ? -1. : ${NEAR.toFixed(1)} * 254. / (a - 1. + texelFetch(tB, i, 0).a + 1e-4); }`;
/** Looked at by everything that moves beyond the houses, to know when it passes behind one of them. */
export const far = { tA: { value: null as THREE.Texture | null }, tB: { value: null as THREE.Texture | null }, from: { value: new THREE.Vector3() } };
/** For the fragment shader of anything that can be painted: write `vec3 shade()`, linear in `gW`, then this. */
export const PAINT = /* glsl */`
  #ifdef KEEP
    layout(location = 0) out vec4 oA; layout(location = 1) out vec4 oB;
    void main() { gW = 0.; vec3 a = shade(); gW = 1.; vec3 b = shade() - a; float q = clamp(${NEAR.toFixed(1)} / distance(vP, cameraPosition), 0., .999) * 254. + 1.;
      oA = vec4(sqrt(clamp(a / ${GAIN}, 0., 1.)), floor(q) / 255.); oB = vec4(sqrt(clamp(b / ${GAIN}, 0., 1.)), fract(q)); }
  #elif defined(HIDE)
    uniform sampler2D tA, tB; uniform vec3 from; ${LOOK}
    void main() { vec3 d = vP - from; float l = length(d), D = l > 200. ? off(where_(d)) : -1.; if (D > 0. && l > D * 1.012 + 1.5) discard; gl_FragColor = vec4(shade(), 1.); }
  #else
    void main() { gl_FragColor = vec4(shade(), 1.); }
  #endif`;
const SIDES = [[1, 0, 0, 0, 1, 0], [-1, 0, 0, 0, 1, 0], [0, 1, 0, 0, 0, 1], [0, -1, 0, 0, 0, -1], [0, 0, 1, 0, 1, 0], [0, 0, -1, 0, 1, 0]].map((a) => [new THREE.Vector3(a[0], a[1], a[2]), new THREE.Vector3(a[3], a[4], a[5])]);
export const sideOf = (d: THREE.Vector3) => { const x = Math.abs(d.x), y = Math.abs(d.y), z = Math.abs(d.z); return x >= y && x >= z ? (d.x > 0 ? 0 : 1) : y >= z ? (d.y > 0 ? 2 : 3) : d.z > 0 ? 4 : 5; };

export class Faraway {
  readonly scene = new THREE.Scene(); readonly quad: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private map: THREE.WebGLRenderTarget; private eye = new THREE.PerspectiveCamera(2 * Math.atan(T) * THREE.MathUtils.RAD2DEG, 1, 20, 3300);
  constructor(readonly size: number, readonly from: THREE.Vector3, heartAt: string) {
    far.from.value.copy(from);
    this.scene.matrixWorldAutoUpdate = false;
    this.map = new THREE.WebGLRenderTarget(size * 3, size * 2, { count: 2, generateMipmaps: false }); this.map.scissorTest = true;
    this.quad = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)), new THREE.ShaderMaterial({ uniforms: { ...AIRS(), ...far, back: { value: new THREE.Matrix4() } },
      vertexShader: 'uniform mat4 back; varying vec3 vD; void main() { vec4 p = back * vec4(position.xy, 1., 1.); vD = p.xyz / p.w - cameraPosition; gl_Position = vec4(position.xy, .999999, 1.); }',
      fragmentShader: /* glsl */`uniform sampler2D tA, tB; uniform vec3 from; uniform float uTime; varying vec3 vD; ${BEAT}
        ${LOOK}
        void main() { vec3 r = normalize(vD), o = cameraPosition - from; float t = 400., D = 0., far = 0., miss = 0.; vec2 q;
          for (int i = 0; i < 4; i++) { vec3 p = o + r * t; q = where_(p); D = off(q); far = max(far, D); miss = D - length(p); t += miss; } // walk the ray until it meets what was painted
          if (D < 0.) discard; if (abs(miss) > t * .015) t = far; // a spot nobody had seen yet: show what lies behind, never the same tower twice
          q = where_(o + r * t);
          vec3 a = texture2D(tA, q).rgb, b = texture2D(tB, q).rgb, P = cameraPosition + r * t; float w = .80 + .50 * beat(uTime - distance(P, ${heartAt}) / 760.);
          gl_FragColor = vec4((a * a + b * b * w) * ${GAIN}, 1.); }`, depthWrite: false }));
    this.quad.frustumCulled = false; this.quad.renderOrder = 9; /* last, so it is only worked out where nothing stands in front */ const u = this.quad.material.uniforms;
    this.quad.onBeforeRender = (_r, _s, cam) => { (u.back.value as THREE.Matrix4).multiplyMatrices(cam.matrixWorld, (cam as THREE.PerspectiveCamera).projectionMatrixInverse); this.quad.material.uniformsNeedUpdate = true; };
  }
  /** Paints all six sides from this spot. The terrace is small next to the distances, so one good painting serves every step on it: nothing ever has to catch up. */
  private paint(r: THREE.WebGLRenderer) {
    const to = this.map, all = this.scene.children as THREE.Mesh[], old = r.getClearColor(new THREE.Color()), alpha = r.getClearAlpha(), autoUpdate = r.shadowMap.autoUpdate, autoClear = r.autoClear;
    this.scene.updateMatrixWorld(true); r.shadowMap.autoUpdate = false; r.autoClear = false; r.setClearColor(0, 0);
    SIDES.forEach(([F, U], s) => {
      this.eye.position.copy(this.from); this.eye.up.copy(U); this.eye.lookAt(this.from.clone().add(F)); this.eye.updateMatrixWorld();
      const v = [(s % 3) * this.size, Math.floor(s / 3) * this.size, this.size, this.size] as const; to.viewport.set(...v); to.scissor.set(...v);
      for (const m of all) { const side = m.userData.side as number | undefined; m.visible = side === undefined || (side ^ 1) !== s; } // skip what stands behind the painter's back
      r.setRenderTarget(to); r.clear(); r.render(this.scene, this.eye);
    });
    r.setRenderTarget(null); r.setClearColor(old, alpha); r.shadowMap.autoUpdate = autoUpdate; r.autoClear = autoClear;
    far.tA.value = to.textures[0]; far.tB.value = to.textures[1];
  }
  update(r: THREE.WebGLRenderer) { if (!far.tA.value) this.paint(r); }
}
