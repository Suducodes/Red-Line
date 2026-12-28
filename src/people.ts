import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { FAST, air, beat, breathe } from './air.ts';
import { file, tile } from './street.ts';

/** Surface of each part: texture, repeats per metre, depth, then three.js settings. */
const FEEL: Record<string, [string, number, number, THREE.MeshPhysicalMaterialParameters]> = {
  skin: ['hide', 5, 0.10, { roughness: 0.5, sheen: 0.55, sheenRoughness: 0.45, sheenColor: new THREE.Color(0.9, 0.28, 0.16) }],
  eye: ['hide', 1, 0, { roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.03 }],
  hair: ['grain', 4, 0.5, { roughness: 0.42, sheen: 0.4, sheenRoughness: 0.35, sheenColor: new THREE.Color(0.6, 0.16, 0.1) }],
  coat: ['hide', 4.5, 0.55, { roughness: 0.68, clearcoat: 0.06, clearcoatRoughness: 0.45, sheen: 0.3, sheenColor: new THREE.Color(0.7, 0.1, 0.07) }],
  cloth: ['weave', 7, 0.35, { roughness: 0.92, sheen: 0.8, sheenRoughness: 0.5, sheenColor: new THREE.Color(0.55, 0.12, 0.08) }],
  knit: ['weave', 3.4, 0.9, { roughness: 0.98, sheen: 0.9, sheenRoughness: 0.6, sheenColor: new THREE.Color(0.7, 0.55, 0.4) }],
  satin: ['hide', 5, 0.22, { roughness: 0.62, sheen: 0.45, sheenRoughness: 0.4, sheenColor: new THREE.Color(0.42, 0.28, 0.5) }],
  fleece: ['weave', 5, 0.55, { roughness: 0.97, sheen: 0.8, sheenRoughness: 0.6, sheenColor: new THREE.Color(0.6, 0.45, 0.34) }],
  cotton: ['weave', 8, 0.3, { roughness: 0.95, sheen: 0.4, sheenRoughness: 0.6, sheenColor: new THREE.Color(0.42, 0.28, 0.4) }],
  cloth2: ['weave', 8, 0.35, { roughness: 0.9, sheen: 0.3, sheenColor: new THREE.Color(0.32, 0.24, 0.42) }],
  denim: ['weave', 9, 0.5, { roughness: 0.95, sheen: 0.25, sheenRoughness: 0.6, sheenColor: new THREE.Color(0.3, 0.34, 0.26) }],
  enamel: ['hide', 3, 0.06, { roughness: 0.26, clearcoat: 0.8, clearcoatRoughness: 0.08 }],
  steel: ['hide', 2, 0.25, { roughness: 0.42, metalness: 1 }],
  trim: ['weave', 7, 0.4, { roughness: 0.85 }],
  leather: ['hide', 3.2, 0.7, { roughness: 0.55, clearcoat: 0.12, clearcoatRoughness: 0.5 }],
  brass: ['hide', 2, 0.25, { roughness: 0.4, metalness: 1 }],
  rubber: ['hide', 3, 0.5, { roughness: 0.8 }],
};
/** What is in each of the four jars: nothing, used air, or fresh oxygen. */
export type Load = 'none' | 'used' | 'fresh';
export const LOOKS = { used: { color: new THREE.Color(0.16, 0.06, 0.12), glow: new THREE.Color(0.62, 0.17, 0.34) }, fresh: { color: new THREE.Color(0.62, 0.81, 0.89), glow: new THREE.Color(0.62, 0.88, 1.0) } };

export function dress(name: string, dye?: number[]) {
  if (name === 'jar') return new THREE.MeshPhysicalMaterial({ color: 0xfff4ea, transparent: true, opacity: 0.2, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02, depthWrite: false, envMapIntensity: 1.6 });
  if (name === 'flame') return new THREE.MeshBasicMaterial({ color: new THREE.Color(7, 3.4, 1.1) });
  if (name.startsWith('oxygen')) {
    const i = +name.slice(6), m = new THREE.MeshPhysicalMaterial({ color: 0xcfe9f2, roughness: 0.15, clearcoat: 1, emissive: new THREE.Color(0.62, 0.88, 1.0), emissiveIntensity: 1.1 });
    m.userData.jar = i;
    return m;
  }
  if (name === 'lens') { // sunglasses: darker at the top, the street reflected in them
    const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, transparent: true, opacity: 0.92, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.5 });
    m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', 'diffuseColor.rgb *= vColor.rgb;'); };
    return m;
  }
  if (name === 'charge') return new THREE.MeshPhysicalMaterial({ color: 0x9fb4e8, roughness: 0.12, clearcoat: 1, emissive: new THREE.Color(0.35, 0.5, 1), emissiveIntensity: 0.12 }); // asleep until his key finds its lock
  const [tex, rep, deep, look] = FEEL[name], m = new THREE.MeshPhysicalMaterial({ vertexColors: true, ...look, ...(FAST ? { sheen: name === 'skin' ? look.sheen : 0, clearcoat: name === 'eye' ? 1 : 0 } : {}) });
  m.onBeforeCompile = (s) => {
    breathe(s);
    Object.assign(s.uniforms, { uTile: { value: tile(tex) }, uLantern: air.lantern, uLanternPower: air.lanternPower, ...(dye ? { uDye: { value: new THREE.Color(...(dye as [number, number, number])) } } : {}) });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest, vRestN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = position; vRestN = normal;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vRest, vRestN; uniform sampler2D uTile; uniform vec3 uLantern; uniform float uLanternPower; float high = .5; ${dye ? 'uniform vec3 uDye;' : ''}
        float tri(vec3 p, vec3 n) { vec3 w = pow(abs(n), vec3(5.)); w /= w.x + w.y + w.z; return texture2D(uTile, p.zy).z * w.x + texture2D(uTile, p.xz).z * w.y + texture2D(uTile, p.xy).z * w.z; }`)
      .replace('#include <color_fragment>', `high = tri(vRest * ${rep.toFixed(2)}, normalize(vRestN)); diffuseColor.rgb *= ${dye ? 'uDye * clamp(max(dot(vColor.rgb, vec3(.5, .5, .2)), vColor.b * .8) * 5., .25, 1.4)' : 'vColor.rgb'} * mix(1., .55 + .9 * high, ${Math.min(deep, 0.8).toFixed(2)});`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = clamp(roughness + (.5 - high) * ${(0.3 * Math.min(deep + 0.3, 1)).toFixed(2)}, .06, 1.);`)
      .replace('#include <normal_fragment_maps>', `
        { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), a = cross(py, normal), b = cross(normal, px); float det = dot(px, a), fade = 1. / (1. + .05 * dot(vViewPosition, vViewPosition));
          vec2 dh = vec2(dFdx(high), dFdy(high)) * ${(deep * 0.0035).toFixed(5)} * fade; normal = normalize(abs(det) * normal - sign(det) * (dh.x * a + dh.y * b)); }`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        float ao = vColor.a, soft = ao * ao * .45 + ao * .55;
        reflectedLight.indirectDiffuse *= soft; reflectedLight.indirectSpecular *= soft; reflectedLight.directSpecular *= mix(.35, 1., ao)${name === 'eye' || name === 'brass' || name === 'steel' ? '' : ' * .45; reflectedLight.indirectSpecular *= .6'};
        vec3 nW = inverseTransformDirection(normal, viewMatrix), tl = uLantern - vAt; float dl = dot(tl, tl);
        reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1., .56, .24) * uLanternPower * (.25 + .75 * max(dot(nW, normalize(tl)), 0.)) / (dl * 9. + .5) * ao;
        ${name === 'skin' ? `// light that enters skin comes back out redder, just past the edge of the shadow
        float lk = dot(nW, uToHeart); reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1.0, .22, .10) * smoothstep(-.55, .05, lk) * smoothstep(.45, -.05, lk) * .55 * ao;` : ''}`);
  };
  m.customProgramCacheKey = () => 'courier-' + name + (dye ? '-dyed' : '');
  return m;
}

const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3();
const ease = (a: number, b: number, rate: number, dt: number) => a + (b - a) * (1 - Math.exp(-rate * dt));

// --- one stride of a run, in degrees. 0 = the leg passing under the body, .33 = landing, .66 = leaving the ground ---
const D = Math.PI / 180;
function loop(keys: number[][]) { // a smooth closed curve through the keys
  const n = keys.length, K = (i: number) => { const k = keys[((i % n) + n) % n]; return [k[0] + Math.floor(i / n), k[1] * D]; };
  return (x: number) => {
    x -= Math.floor(x); let i = n - 1; while (i > 0 && keys[i][0] > x) i--;
    const [a, p] = K(i), [b, q] = K(i + 1), [a0, p0] = K(i - 1), [b1, q1_] = K(i + 2), h = b - a, u = (x - a) / h, m0 = ((q - p0) / (b - a0)) * h, m1 = ((q1_ - p) / (b1 - a)) * h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * p + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * q + (u3 - u2) * m1;
  };
}
const RUN = {
  thigh: loop([[0, 36], [0.12, 56], [0.24, 44], [0.33, 29], [0.5, 6], [0.66, -20], [0.78, -14], [0.9, 12]]), // forward
  knee: loop([[0, 104], [0.12, 78], [0.24, 30], [0.33, 18], [0.41, 33], [0.5, 37], [0.66, 14], [0.78, 66], [0.9, 108]]),
  sole: loop([[0, 58], [0.12, 30], [0.24, 2], [0.33, -7], [0.5, 2], [0.66, 46], [0.78, 80], [0.9, 88]]), // toes down
};
const WALK = {
  thigh: loop([[0, 21], [0.1, 29], [0.19, 26], [0.35, 12], [0.5, -2], [0.65, -14], [0.76, -17], [0.83, -10], [0.91, 6]]),
  knee: loop([[0, 56], [0.1, 22], [0.19, 7], [0.31, 15], [0.5, 8], [0.65, 11], [0.76, 32], [0.83, 50], [0.91, 64]]),
  sole: loop([[0, 12], [0.1, -10], [0.19, -17], [0.27, -2], [0.5, 0], [0.65, 6], [0.76, 27], [0.83, 40], [0.91, 34]]),
};
/** Stretches the stride so the foot is down for `duty` of it: the rest is swing, and the part where neither foot is down is flight. */
function gaitAt(a: number, duty: number) { let r = a / (Math.PI * 2) - 0.495; r -= Math.round(r); const h = duty / 2, m = Math.abs(r); return 0.495 + Math.sign(r) * (m < h ? (m * 0.33) / duty : 0.165 + ((m - h) * 0.335) / (0.5 - h)); }

/** Everything within one tiny cube becomes one point. Points are only shared, never moved, so the rig and the smile still fit. */
export function lighten(g: THREE.BufferGeometry, size: number) {
  const P = g.attributes.position, N = g.attributes.normal, I = g.index!, to = new Int32Array(P.count), seen = new Map<number, number>(), out: number[] = [];
  for (let i = 0; i < P.count; i++) {
    const x = N.getX(i), y = N.getY(i), z = N.getZ(i), ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z), side = ax > ay && ax > az ? (x > 0 ? 0 : 1) : ay > az ? (y > 0 ? 2 : 3) : z > 0 ? 4 : 5;
    const key = (((Math.floor(P.getX(i) / size + 0.5) + 2048) * 4096 + Math.floor(P.getY(i) / size) + 1024) * 4096 + Math.floor(P.getZ(i) / size) + 2048) * 6 + side, k = seen.get(key);
    if (k === undefined) { seen.set(key, i); to[i] = i; } else to[i] = k;
  }
  for (let i = 0; i < I.count; i += 3) { const a = to[I.getX(i)], b = to[I.getX(i + 1)], c = to[I.getX(i + 2)]; if (a !== b && b !== c && a !== c) out.push(a, b, c); }
  g.setIndex(out);
}

/** The same thing for a corner count, without touching the original. */
const lighter = (g: THREE.BufferGeometry, size: number) => { const whole = g.index!; lighten(g, size); const out = g.index!; g.setIndex(whole); return out; };
/** Somebody else in one of the two bodies: what to leave out, other colours, other clothes. */
export interface Role { drop: (stuff: string, x: number, y: number, z: number) => boolean; dye: Record<string, number[]>; wear: { bone: string; stuff: string; g: THREE.BufferGeometry }[]; lift?: number }
const own = (full: THREE.BufferGeometry) => { const g = new THREE.BufferGeometry(); for (const k in full.attributes) g.setAttribute(k, full.attributes[k]); g.morphAttributes = full.morphAttributes; g.morphTargetsRelative = full.morphTargetsRelative; g.setIndex(full.index); g.boundingSphere = full.boundingSphere; g.boundingBox = full.boundingBox; return g; };
const born = new Map<string, Promise<THREE.Group>>();
/** A solid thing to hold or hang up, in one of the materials above. */
export function thing(stuff: string, g: THREE.BufferGeometry, c: number[]) { const n = g.attributes.position.count, a = new Float32Array(n * 4); for (let i = 0; i < n; i++) a.set([...c, 1], i * 4); g.setAttribute('color', new THREE.BufferAttribute(a, 4)); return new THREE.Mesh(g, dress(stuff)); }

interface Joint { bone: THREE.Object3D; rest: THREE.Quaternion; up: THREE.Quaternion; down: THREE.Quaternion; restPos: THREE.Vector3 }

/** How one body differs from another. */
export interface Build { file: string; size: number; feet: number; arms: number; smile: number; stern?: boolean; walk: number; run: { from: number; to: number; stride: number; duty: number; hip: [number, number, number] } }
export const COURIER: Build = { file: 'courier.glb', size: 0.8, feet: 2, arms: 0.24, smile: 0.3, walk: 0.62, run: { from: 0.9, to: 1.6, stride: 1.18, duty: 0.27, hip: [0.395, 0.020, 3.08] } };
export const GUARDIAN: Build = { file: 'guardian.glb', size: 1.07, feet: 0, arms: 0.06, smile: 0, stern: true, walk: 1.4, run: { from: 1.9, to: 2.9, stride: 2.6, duty: 0.31, hip: [0.941, 0.031, 3.08] } };

/** Arms folded, as directions in the body's own space for the right arm: upper arm, forearm, then how far the wrist rolls. */
const FOLD = { R: [[0.005, -0.25, 0.085], [-0.25, 0.035, 0.095]], L: [[0.010, -0.25, 0.110], [-0.24, 0.085, 0.110]] } as const, ROLL = 1.5;

export class Person {
  private cuts: [THREE.BufferGeometry, THREE.BufferAttribute, THREE.BufferAttribute][] = []; private far = false;
  /** How far the camera is: from a few steps away nobody can tell the light version apart. */
  detail(d: number) { const far = d > (this.far ? 2.9 : 3.3); if (far !== this.far) { this.far = far; for (const [g, a, b] of this.cuts) g.setIndex(far ? b : a); } }
  readonly root = new THREE.Group();
  heading = 0;
  speed = 0;
  /** Where the eyes and head want to go, in the world. */
  readonly look = new THREE.Vector3(0, 1.2, 10);
  /** 1 = arms folded, 1 = a rare smile. */
  fold = 0;
  mood = 0;
  /** Set every frame by bond.ts: eyes shut with delight, down on her heels, leaning into the wind, a hand on her hat. */
  joy = 0; crouch = 0; brace = 0; pressed = 0;
  /** Little jumps still to do. */
  hop = 0;
  private hopAt = 0;
  private e = { joy: 0, crouch: 0, brace: 0, pressed: 0, lean: 0, was: 0 };
  private hands = { L: { at: new THREE.Vector3(), dir: new THREE.Vector3(), on: false, k: 0 }, R: { at: new THREE.Vector3(), dir: new THREE.Vector3(), on: false, k: 0 } };
  private top = new THREE.Vector3();
  private folded = 0;
  private warm = 0;
  private j: Record<string, Joint> = {};
  private phase = 0;
  private turn = 0;
  private blink = 2;
  private gaze = new THREE.Vector2();
  private head = new THREE.Vector2();
  private face?: THREE.Mesh;
  private oxygen: THREE.MeshPhysicalMaterial[] = [];
  cargo: Load[] = ['none', 'none', 'none', 'none'];
  private scarf: { p: THREE.Vector3; old: THREE.Vector3; rest: THREE.Vector3; len: number }[] = [];
  private swing = { x: 0, z: 0, vx: 0, vz: 0 };
  private lastV = new THREE.Vector3();
  private lastP = new THREE.Vector3();
  readonly lamp = new THREE.Vector3();

  constructor(private build: Build, private role?: Role) {}

  async load() {
    const f = this.build.file; if (!born.has(f)) born.set(f, new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(file(f)).then((g) => g.scene)); const first = await born.get(f)!, scene = clone(first) as THREE.Group, role = this.role;
    scene.scale.setScalar(this.build.size);
    this.root.add(scene);
    this.root.updateMatrixWorld(true);
    scene.traverse((o) => {
      if (o instanceof THREE.SkinnedMesh) {
        const name = (o.material as THREE.Material).name, m = dress(name, role?.dye[name]); o.userData.stuff = name;
        if (role) { this.borrow(o, name, m, role); return; }
        o.geometry = own(o.geometry); // the points are shared between everyone in this body, the triangles are not
        o.material = m;
        const n = o.geometry.attributes.position.count; // the packer leaves out colours that are plain white
        if (!o.geometry.attributes.color) o.geometry.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(n * 4).fill(255), 4, true));
        if (FAST && !/lens|flame|jar/.test(name)) { // two versions: for close-ups, and for walking about
          const g = o.geometry, face = o.morphTargetInfluences?.length, whole = g.index!; lighten(g, name === 'eye' ? 0.006 : name.startsWith('oxygen') ? 0.012 : face ? 0.012 : /rubber|cloth2/.test(name) ? 0.003 : name === 'hair' ? 0.009 : 0.019); const far = g.index!; g.setIndex(whole); lighten(g, name === 'eye' ? 0.002 : name.startsWith('oxygen') ? 0.003 : face ? 0.006 : /rubber|cloth2/.test(name) ? 0.002 : name === 'hair' ? 0.006 : 0.011); this.cuts.push([g, g.index!, far]);
        }
        o.frustumCulled = false;
        o.castShadow = name !== 'jar' && name !== 'flame' && !name.startsWith('oxygen');
        o.receiveShadow = o.castShadow;
        if (FAST && !/cotton|denim|coat|cloth|hair/.test(name)) o.castShadow = false;
        if (o.morphTargetInfluences?.length) this.face = o;
        if (m.userData.jar !== undefined) this.oxygen[m.userData.jar] = m as THREE.MeshPhysicalMaterial;
        if (name === 'jar') o.renderOrder = 2;
      } else if ((o as THREE.Bone).isBone) {
        const up = new THREE.Quaternion(); o.parent!.getWorldQuaternion(up);
        this.j[o.name] = { bone: o, rest: o.quaternion.clone(), up, down: up.clone().invert(), restPos: o.position.clone() };
      }
    });
    if (!this.j.scarf1) return;
    for (let i = 1; i <= 5; i++) this.scarf.push(this.point(`scarf${i}`));
    const end = this.scarf[4].p.clone().addScaledVector(v1.subVectors(this.scarf[4].p, this.scarf[3].p), 0.92);
    this.scarf.push({ p: end, old: end.clone(), rest: end.clone(), len: 0 });
    for (let i = 0; i < 5; i++) this.scarf[i].len = this.scarf[i].p.distanceTo(this.scarf[i + 1].p);
  }
  /** The shared body, minus what this person does not wear. */
  private borrow(o: THREE.SkinnedMesh, name: string, m: THREE.Material, role: Role) {
    const full = o.geometry, P = full.attributes.position; if (!full.attributes.color) full.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(P.count * 4).fill(255), 4, true));
    const cuts = (full.userData.cuts ??= [name === 'eye' ? 0.002 : 0.008, name === 'eye' ? 0.006 : /rubber|cloth2/.test(name) ? 0.003 : name === 'hair' ? 0.009 : 0.017].map((s) => lighter(full, s))) as THREE.BufferAttribute[];
    const [near, far] = cuts.map((I) => { const out: number[] = []; for (let i = 0; i < I.count; i += 3) { const v = I.getX(i); if (!role.drop(name, P.getX(v), P.getY(v), P.getZ(v))) out.push(I.getX(i), I.getX(i + 1), I.getX(i + 2)); } return new THREE.BufferAttribute(new Uint32Array(out), 1); });
    const g = own(full); g.setIndex(far); if (name === 'cotton') { const C = full.attributes.color.clone(); for (let i = 0; i < C.count; i++) C.setW(i, Math.max(C.getW(i), 0.78)); g.setAttribute('color', C); } // no strap across these shirts, so no shadow of one
    o.geometry = g; o.material = m; o.frustumCulled = false; o.visible = near.count > 0; this.far = true; this.cuts.push([g, near, far]); if (o.morphTargetInfluences?.length) this.face = o;
  }
  /** Clothes hang from the bones. Called once, still in the rest pose. */
  private put_on() { this.root.updateMatrixWorld(true); for (const { bone, stuff, g } of this.role!.wear) { const C = g.attributes.color; for (let i = 0; i < C.count; i++) C.setW(i, Math.max(C.getW(i), 0.5)); const b = this.j[bone].bone, m = new THREE.Mesh(g, dress(stuff)); m.matrixAutoUpdate = false; m.matrix.copy(b.matrixWorld).invert().multiply(this.root.children[0].matrixWorld); b.add(m); } }
  private point(n: string) { const p = this.j[n].bone.getWorldPosition(new THREE.Vector3()); return { p, old: p.clone(), rest: p.clone(), len: 0 }; }

  /** Turns a joint by angles about the body's own axes: x = nod, y = turn, z = tilt. */
  private set(name: string, x = 0, y = 0, z = 0) {
    const j = this.j[name];
    q1.setFromAxisAngle(Y, y).multiply(q2.setFromAxisAngle(X, x)).multiply(q2.setFromAxisAngle(Z, z));
    j.bone.quaternion.copy(j.down).multiply(q1).multiply(j.up).multiply(j.rest);
  }

  /** Sitting: 1 = on a seat whose top is `seat` above the floor. */
  sit = 0; seat = 0.47; /** 1 = on a motorbike: knees out, feet on the pegs. */ astride = 0; private seated = 0;
  /** Something carries them along: a train. Cloth and lantern should not notice. */
  carry(M: THREE.Matrix4, turn: number) {
    this.root.position.applyMatrix4(M); this.root.rotation.y += turn; this.heading += turn; this.lastP.applyMatrix4(M); this.look.applyMatrix4(M); this.lamp.applyMatrix4(M);
    for (const n of this.scarf) { n.p.applyMatrix4(M); n.old.applyMatrix4(M); }
    for (const h of [this.hands.L, this.hands.R]) h.at.applyMatrix4(M);
  }
  /** The wind of a ride: pulls at whatever hangs loose. */
  wind(m: THREE.Vector3) { for (const n of this.scarf) n.old.addScaledVector(m, 0.05); }
  /** Set down somewhere else, standing still. */
  place(p: THREE.Vector3, face: number) {
    const M = new THREE.Matrix4().makeRotationY(face - this.root.rotation.y).multiply(new THREE.Matrix4().makeTranslation(this.root.position.clone().negate())).premultiply(new THREE.Matrix4().makeTranslation(p));
    this.carry(M, face - this.root.rotation.y); this.heading = face; this.speed = 0;
  }

  update(dt: number, t: number, ground: (x: number, z: number) => number) {
    const v = this.speed, go = Math.min(v / 1.5, 1), run = THREE.MathUtils.smoothstep(v, this.build.run.from, this.build.run.to), R = this.build.run, E = this.e;
    const stride = THREE.MathUtils.lerp(this.build.walk * (0.6 + 0.4 * v / 1.65), R.stride * (0.8 + 0.2 * v / 3.6), run);
    this.phase += (dt * v * Math.PI * 2) / stride;
    for (const k of ['joy', 'crouch', 'brace', 'pressed'] as const) E[k] = ease(E[k], this[k], 7, dt);
    this.pressed = 0; this.seated = ease(this.seated, this.sit, 6, dt); const S = this.seated;
    // the body leans into speeding up and sits back into stopping
    E.lean = ease(E.lean, THREE.MathUtils.clamp((v - E.was) / Math.max(dt, 1e-3) * 0.022, -0.17, 0.12), 9, dt); E.was = v;
    const p = this.phase, breath = Math.sin(t * 1.9), sway = Math.sin(t * 0.55) * (1 - go);
    let d = this.heading - this.root.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d));
    const step = d * (1 - Math.exp(-13 * dt)); this.root.rotation.y += step;
    this.turn = ease(this.turn, THREE.MathUtils.clamp(step / Math.max(dt, 1e-3), -4, 4), 8, dt);

    // body: hips lead, shoulders answer
    const h = this.j.hips.bone; h.position.copy(this.j.hips.restPos);
    const tip = 0.05 * go + 0.07 * run + E.lean + 0.10 * E.brace;
    this.set('hips', tip, (0.16 + 0.04 * run) * go * Math.sin(p), 0.045 * go * Math.sin(p) + 0.035 * sway);
    this.set('spine', 0.03 * go + 0.06 * run + 0.42 * E.crouch + 0.06 * E.brace + 0.010 * breath, -0.12 * go * Math.sin(p), -0.03 * sway - 0.05 * this.turn * 0.3 * go);
    this.set('chest', 0.02 * go + 0.05 * run + 0.30 * E.crouch + 0.016 * breath + 0.02 * go * Math.cos(2 * p), -(0.16 + 0.14 * run) * go * Math.sin(p), -0.045 * go * Math.sin(p) - 0.02 * sway);
    for (const [s, k] of [['L', 0], ['R', Math.PI]] as const) {
      const a = p + k, sd = s === 'L' ? -1 : 1;
      const xw = a / (Math.PI * 2), x = gaitAt(a, R.duty), mix = (w: number, r: number) => w + (r - w) * run, sit = E.crouch * (1 - go);
      const thigh = mix(-WALK.thigh(xw) * go - tip, -RUN.thigh(x) - tip) - 1.35 * sit - (1.50 - 0.22 * this.astride) * S, knee = mix(WALK.knee(xw) * go, RUN.knee(x)) + 2.15 * sit + (1.45 + 0.35 * this.astride) * S;
      const idle = (1 - go) * 0.05 * sway * sd;
      this.set('thigh' + s, thigh - idle * 0.6, 0.30 * sd * this.astride * S, -0.02 * sd + idle * 0.4);
      this.set('shin' + s, knee + Math.max(idle, 0) * 1.4);
      const wx = xw - Math.floor(xw);
      this.set('foot' + s, mix(WALK.sole(xw) * go, RUN.sole(x)) - thigh - knee - tip);
      this.set('toe' + s, mix(-0.5 * go * Math.max(0, 1 - Math.abs(wx - 0.75) / 0.12), -0.6 * Math.max(0, 1 - Math.abs(x - 0.62) / 0.12)));
      // arms hang, then swing against the legs
      const back = Math.sin(a - 0.25);
      this.set('arm' + s, (0.40 + 0.28 * run) * go * back + 0.10 * run + 0.02 * breath, 0, sd * (-this.build.arms + 0.02 * breath + 0.05 * go + 0.07 * run));
      this.set('fore' + s, -(0.16 + 0.10 * go + 1.32 * run) - 0.24 * go * Math.max(-back, 0) + 0.22 * run * Math.max(back, 0), sd * -(0.12 + 0.22 * run), sd * -0.05);
      this.set('hand' + s, -0.10 + 0.10 * go * Math.cos(a), 0, 0);
      this.set('finger' + s, -0.25 - 0.75 * run, 0, sd * -0.22);
    }
    this.folded = ease(this.folded, this.fold, this.fold ? 3.2 : 9, dt); this.warm = ease(this.warm, this.mood, 1.8, dt);
    if (this.folded > 0.002) this.cross(THREE.MathUtils.smoothstep(this.folded, 0, 1));
    this.root.position.y = ground(this.root.position.x, this.root.position.z);
    h.position.y += 0;
    this.root.updateMatrixWorld(true);
    // stand on the ground: drop the hips until the lower boot touches it
    let low = Infinity;
    for (const s of ['L', 'R']) low = Math.min(low, this.j['foot' + s].bone.getWorldPosition(v1).y - 0.10 * this.build.size, this.j['toe' + s].bone.getWorldPosition(v2).y - 0.03 * this.build.size);
    // between one foot leaving and the other landing, both are off the ground
    if (this.hop > 0 && (this.hopAt += dt / 0.36) >= 1) { this.hopAt = 0; this.hop--; }
    const jump = this.hop > 0 ? 4 * this.hopAt * (1 - this.hopAt) * 0.10 : 0;
    this.root.position.y += this.root.position.y - low;
    if (S > 0.002) { // the seat carries them now, and short legs dangle
      const hip = h.getWorldPosition(v1).y - ground(this.root.position.x, this.root.position.z), want = this.seat + 0.085 * this.build.size; this.root.position.y += Math.max(want - hip, -0.04) * S;
    }
    // the hips of a runner travel in one smooth wave, highest while nothing touches the ground
    const wave = ground(this.root.position.x, this.root.position.z) + R.hip[0] + R.hip[1] * Math.cos(2 * p - R.hip[2]) - h.getWorldPosition(v1).y;
    this.root.position.y += (R.hip[0] ? wave * run : 0) + jump;

    if (!this.role) this.root.updateMatrixWorld(true), ['L', 'R'].forEach((s, i) => { const f = air.feet.value[i + this.build.feet]; this.j['toe' + s].bone.getWorldPosition(f); this.j['foot' + s].bone.getWorldPosition(v1); f.lerp(v1, 0.35); f.y -= 0.05; });

    this.root.updateMatrixWorld(true);
    for (const s of ['L', 'R'] as const) { const H = this.hands[s]; H.k = ease(H.k, H.on ? 1 : 0, H.on ? 6 : 5, dt); H.on = false; if (H.k > 0.004) this.reach(s, H.at, H.dir, THREE.MathUtils.smoothstep(H.k, 0, 0.97)); }

    // head and eyes: eyes go first, the head follows
    this.root.updateMatrixWorld(true);
    this.j.head.bone.getWorldPosition(v1).y += 0.13;
    v2.subVectors(this.look, v1); q1.setFromAxisAngle(Y, -this.root.rotation.y); v2.applyQuaternion(q1);
    const yaw = Math.atan2(v2.x, v2.z), pitch = -Math.atan2(v2.y, Math.hypot(v2.x, v2.z)), far = Math.abs(yaw) > 1.9;
    this.head.set(ease(this.head.x, far ? 0 : THREE.MathUtils.clamp(yaw, -1, 1) * 0.72, 5, dt), ease(this.head.y, far ? 0 : THREE.MathUtils.clamp(pitch, -0.5, 0.4) * 0.65, 5, dt));
    this.gaze.set(ease(this.gaze.x, far ? 0 : THREE.MathUtils.clamp(yaw - this.head.x, -0.34, 0.34), 22, dt), ease(this.gaze.y, far ? 0 : THREE.MathUtils.clamp(pitch - this.head.y, -0.22, 0.25), 22, dt));
    this.set('neck', this.head.y * 0.35 - 0.04 * go - 0.10 * run - E.lean * 0.6 + 0.10 * E.pressed, this.head.x * 0.35);
    this.set('head', this.head.y * 0.65 - 0.05 * go - 0.05 * run + 0.09 * E.pressed - 0.02 * go * Math.cos(2 * p) - 0.008 * breath, this.head.x * 0.65, 0.05 * sway + 0.03 * go * Math.sin(p) - 0.10 * this.head.x * 0.4);
    if ((this.blink -= dt) < -0.16) this.blink = Math.random() < 0.18 ? 0.12 : 1.6 + Math.random() * 3.4;
    const shut = Math.max(this.blink < 0 ? Math.sin((-this.blink / 0.16) * Math.PI) : 0, E.joy * 0.96);
    for (const s of ['L', 'R']) {
      this.set('eye' + s, this.gaze.y, this.gaze.x);
      this.set('lid' + s, -0.17 + this.gaze.y * 0.55 + shut * 1.02);
      this.set('brow' + s, shut * 0.03 - 0.03 + (this.build.stern ? 0.03 * (1 - this.warm) : 0));
      this.j['brow' + s].bone.position.copy(this.j['brow' + s].restPos).y += 0.004 + 0.003 * Math.sin(t * 0.7 + (s === 'L' ? 1 : 0)) - 0.006 * shut - (this.build.stern ? 0.006 - 0.008 * this.warm : 0);
    }
    if (this.face) this.face.morphTargetInfluences![0] = this.build.stern ? 0.9 * this.warm : this.build.smile + 0.25 * go + 0.15 * Math.sin(t * 0.43) + 0.45 * E.joy - 0.25 * E.crouch;

    this.root.updateMatrixWorld(true);
    this.dangle(dt, t);
    const pulse = beat(t);
    this.oxygen.forEach((m, i) => { const c = this.cargo[i]; m.visible = c !== 'none'; if (c === 'none') return; m.color.copy(LOOKS[c].color); m.emissive.copy(LOOKS[c].glow); m.emissiveIntensity = (0.95 + 0.35 * pulse + 0.12 * Math.sin(t * 2.3 + i * 1.7)); });
  }

  /** Put a hand somewhere in the world, fingers along `dir`. Say it every frame; stop saying it and the arm lets go. */
  hold(s: 'L' | 'R', at: THREE.Vector3, dir: THREE.Vector3) { const H = this.hands[s]; if (H.k < 0.05) H.at.copy(at); H.at.lerp(at, 0.5); H.dir.copy(dir).normalize(); H.on = true; }

  private slots: THREE.Vector3[] = [];
  /** Where jar `i` sits on her back, in the world. */
  slot(i: number, out: THREE.Vector3) { return this.j.chest.bone.localToWorld(out.copy(this.slots[i])); }
  /** One jar with its contents and brass, cut out of the rack, standing on its foot. Before the first update. */
  jar() {
    const parts: { name: string; g: THREE.BufferGeometry }[] = [], box = new THREE.Box3(), p = new THREE.Vector3(), all: [string, THREE.SkinnedMesh][] = []; this.root.updateMatrixWorld(true);
    this.root.traverse((o) => { if (o instanceof THREE.SkinnedMesh) all.push([o.userData.stuff as string, o]); });
    const at = (m: THREE.SkinnedMesh, i: number) => m.getVertexPosition(i, p).applyMatrix4(m.matrixWorld);
    for (let k = 0; k < 4; k++) { const m = all.find(([n]) => n === `oxygen${k}`)![1], b = new THREE.Box3(); for (let i = 0; i < m.geometry.attributes.position.count; i++) b.expandByPoint(at(m, i)); if (!k) box.copy(b); this.slots[k] = this.j.chest.bone.worldToLocal(b.getCenter(new THREE.Vector3())); }
    const c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3()), near = (q: THREE.Vector3) => Math.hypot(q.x - c.x, q.z - c.z) < Math.max(s.x, s.z) * 0.95 && Math.abs(q.y - c.y) < s.y * 1.15;
    let foot = Infinity;
    for (const [name, m] of all) { if (!/^(jar|oxygen0|brass)$/.test(name)) continue; const I = m.geometry.index!, out: number[] = [];
      for (let i = 0; i < I.count; i += 3) { const v = [0, 1, 2].map((q) => at(m, I.getX(i + q)).clone()); if (v.every(near)) for (const q of v) { out.push(q.x - c.x, q.y, q.z - c.z); foot = Math.min(foot, q.y); } }
      if (out.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(out, 3)); parts.push({ name, g }); } }
    for (const { g } of parts) { g.translate(0, -foot, 0); g.computeVertexNormals(); }
    return parts;
  }

  /** The top of the hat in the world; `up` below 1 slides down towards the ears. */
  crown(out: THREE.Vector3, up = 1) { return this.j.head.bone.localToWorld(out.copy(this.top).multiplyScalar(up)); }

  /** Turns a bone, as it stands in the world, from one direction towards another. */
  private swingTo(b: THREE.Object3D, from: THREE.Vector3, to: THREE.Vector3, k: number) {
    b.parent!.getWorldQuaternion(q2);
    q1.identity().slerp(q3.setFromUnitVectors(from.normalize(), to.normalize()), k).multiply(q2);
    b.quaternion.premultiply(q1.premultiply(q2.invert())); b.updateWorldMatrix(false, true);
  }
  private reach(s: 'L' | 'R', at: THREE.Vector3, dir: THREE.Vector3, k: number) {
    const arm = this.j['arm' + s].bone, fore = this.j['fore' + s].bone, hand = this.j['hand' + s].bone, finger = this.j['finger' + s].bone;
    const S = arm.getWorldPosition(new THREE.Vector3()), E = fore.getWorldPosition(new THREE.Vector3()), W = hand.getWorldPosition(new THREE.Vector3()), l1 = S.distanceTo(E), l2 = E.distanceTo(W);
    const to = new THREE.Vector3().subVectors(at, S), d = THREE.MathUtils.clamp(to.length(), Math.abs(l1 - l2) + 0.02, (l1 + l2) * 0.985); to.normalize();
    // the elbow hangs down and a little out
    const r = this.root.rotation.y, m = s === 'R' ? 1 : -1, pole = new THREE.Vector3(Math.cos(r) * m * 0.7, -1, -Math.sin(r) * m * 0.7); pole.addScaledVector(to, -pole.dot(to)).normalize();
    const c = THREE.MathUtils.clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), elbow = S.clone().addScaledVector(to, l1 * c).addScaledVector(pole, l1 * Math.sqrt(1 - c * c)), wrist = S.clone().addScaledVector(to, d);
    this.swingTo(arm, E.clone().sub(S), elbow.clone().sub(S), k);
    fore.getWorldPosition(E); hand.getWorldPosition(W); this.swingTo(fore, W.clone().sub(E), wrist.clone().sub(E), k);
    hand.getWorldPosition(W); finger.getWorldPosition(E); this.swingTo(hand, E.sub(W), dir.clone(), k);
  }

  /** Folds the arms by pointing each bone, then rolling the wrist so the hand lies flat on the other arm. */
  private cross(k: number) {
    for (const s of ['L', 'R'] as const) {
      const m = s === 'R' ? 1 : -1, arm = this.j['arm' + s], fore = this.j['fore' + s], hand = this.j['hand' + s], [u, f] = FOLD[s];
      const pointed = (from: Joint, to: Joint, d: readonly number[]) => new THREE.Quaternion().setFromUnitVectors(v1.copy(to.restPos).applyQuaternion(to.up).normalize(), v2.set(d[0] * m, d[1], d[2]).normalize());
      const a = pointed(arm, fore, u), b = pointed(fore, hand, f), axis = v3.set(f[0] * m, f[1], f[2]).normalize();
      b.premultiply(q1.setFromAxisAngle(axis, ROLL * 0.5 * m)); // half the roll in the forearm, half in the wrist
      const h = q2.setFromAxisAngle(axis, ROLL * 0.5 * m).multiply(b).clone().premultiply(q1.setFromAxisAngle(Y, (s === 'R' ? -0.75 : -0.45) * m)); // the hand wraps round
      const put = (j: Joint, delta: THREE.Quaternion) => j.bone.quaternion.slerp(q1.copy(j.down).multiply(delta).multiply(j.up).multiply(j.rest), k);
      put(arm, a); put(fore, a.clone().invert().multiply(b)); put(hand, b.clone().invert().multiply(h));
      q2.identity(); put(this.j['finger' + s], q2);
    }
  }

  /** Scarf and lantern: they lag behind whatever the body does. */
  private dangle(dt: number, t: number) {
    const root = this.root, vel = v3.subVectors(root.position, this.lastP).divideScalar(Math.max(dt, 1e-3));
    if (vel.length() > 12) vel.set(0, 0, 0);
    this.lastP.copy(root.position);
    q1.setFromAxisAngle(Y, -root.rotation.y);
    const acc = v2.subVectors(vel, this.lastV).divideScalar(Math.max(dt, 1e-3)).clampLength(0, 14).applyQuaternion(q1);
    this.lastV.copy(vel);
    const s = this.swing, w = 46, c = 1.5, h = Math.min(dt, 1 / 30);
    s.vx += (-w * s.x - c * s.vx + acc.z * 1.3 + 2.4 * Math.min(this.speed, 2) * Math.cos(this.phase * 2)) * h; s.vz += (-w * s.z - c * s.vz - acc.x * 1.3 - 1.6 * Math.min(this.speed, 2) * Math.sin(this.phase)) * h;
    s.x = THREE.MathUtils.clamp(s.x + s.vx * h, -0.7, 0.7); s.z = THREE.MathUtils.clamp(s.z + s.vz * h, -0.35, 0.7);
    this.set('lantern', s.x, 0, s.z);
    this.j.lantern.bone.getWorldPosition(this.lamp); this.lamp.y -= 0.11 * this.build.size;

    // The scarf tail: a short rope that rests on the coat. Simulated in the chest's own space.
    const chest = this.j.chest, frame = chest.bone.matrixWorld, wind = 0.5 + 0.5 * Math.sin(t * 0.9) + 5 * air.gust.value;
    const toWorld = (r: THREE.Vector3, o: THREE.Vector3) => { o.copy(r).sub(this.chestRest).divideScalar(this.build.size).applyQuaternion(q2.copy(this.chestQ).invert()).applyMatrix4(frame); return o; };
    const S = this.scarf;
    if (!S.length) return;
    for (let i = 0; i < S.length; i++) {
      const n = S[i]; toWorld(n.rest, v1);
      if (i === 0 || n.p.distanceToSquared(v1) > 1) { n.p.copy(v1); if (i) n.old.copy(v1); continue; }
      v2.subVectors(n.p, n.old).multiplyScalar(0.90); n.old.copy(n.p);
      n.p.add(v2); n.p.y -= 5 * h * h;
      n.p.addScaledVector(v1.sub(n.p), 1 - Math.exp(-(9 - i * 1.3) * h)); // cloth remembers its fold
      v2.set(Math.sin(t * 2.1 + i), 0.3, -1).multiplyScalar((0.5 * wind + 0.35 * this.speed) * i * 0.0011); n.p.add(v2);
    }
    for (let k = 0; k < 5; k++) for (let i = 1; i < S.length; i++) { v1.subVectors(S[i].p, S[i - 1].p); const L = v1.length() || 1; S[i].p.addScaledVector(v1, (S[i - 1].len - L) / L); }
    // keep it in front of the coat
    q2.setFromAxisAngle(Y, root.rotation.y); v3.set(0, 0, 1).applyQuaternion(q2);
    for (let i = 1; i < S.length; i++) { toWorld(S[i].rest, v1); const depth = v2.subVectors(S[i].p, v1).dot(v3); if (depth < -0.004) S[i].p.addScaledVector(v3, -0.004 - depth); }
    for (let i = 0; i < 5; i++) {
      const j = this.j[`scarf${i + 1}`], b = j.bone; b.parent!.updateWorldMatrix(false, false);
      const pq = b.parent!.getWorldQuaternion(new THREE.Quaternion());
      v1.set(0, 1, 0).applyQuaternion(j.rest).applyQuaternion(pq); v2.subVectors(S[i + 1].p, S[i].p).normalize(); // a bone points along its own y
      q1.setFromUnitVectors(v1, v2);
      b.quaternion.copy(pq).invert().multiply(q1).multiply(pq).multiply(j.rest); b.updateMatrixWorld(true);
    }
  }
  private chestRest = new THREE.Vector3(); private chestQ = new THREE.Quaternion();
  /** Call once after load, before the first update, while the body is still in its rest pose. */
  settle() {
    if (this.role) this.put_on();
    this.j.chest.bone.getWorldPosition(this.chestRest); this.j.chest.bone.getWorldQuaternion(this.chestQ);
    const head = this.j.head.bone, at = head.getWorldPosition(new THREE.Vector3()).sub(this.root.position), k = this.build.size; let top = 0; // the highest point above the middle of the head
    this.root.traverse((o) => { if (!(o instanceof THREE.SkinnedMesh)) return; const P = o.geometry.attributes.position; for (let i = 0; i < P.count; i += 3) if (Math.abs(P.getX(i) * k - at.x) < 0.05 && Math.abs(P.getZ(i) * k - at.z) < 0.05) top = Math.max(top, P.getY(i) * k); });
    this.top.copy(at).setY(top).add(this.root.position); head.worldToLocal(this.top);
  }
}
