import * as THREE from 'three';
import { AIR, AIRS, FAST, ROLL, air, breathe, rolled } from './air.ts';

interface Piece { name: string; count: number; lo: number[]; size: number[]; at: Record<string, [number, number]>; cells: { at: number[]; r: number; half?: number[]; lod: [number, number][] }[] }
export interface Data { [extra: string]: unknown; meshes: Piece[]; lamps: { p: number[]; e: number; c: number[] }[]; ground: { xs: number[]; ys: number[] } }

/** Where a world file lives. The stamp changes with every build, so a visitor never mixes old and new files. */
export const file = (name: string) => `${import.meta.env.BASE_URL}world/${name}?${__STAMP__}`;
const pending: Promise<unknown>[] = [];
const tiles = new Map<string, THREE.Texture>();
export function tile(name: string) {
  let t = tiles.get(name);
  if (!t) {
    const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true })!, into = t = new THREE.CanvasTexture(c), pic = new Image();
    pic.src = file(name + '.webp');
    pending.push(pic.decode().then(() => { // three grey pictures, one under the other: slope across, slope up, height
      const w = c.width = pic.width, h = pic.height / 3; c.height = pic.height; x.drawImage(pic, 0, 0);
      const s = x.getImageData(0, 0, w, h * 3).data, o = x.createImageData(w, h), n = w * h * 4;
      for (let i = 0; i < n; i += 4) { o.data[i] = s[i]; o.data[i + 1] = s[n + i]; o.data[i + 2] = s[2 * n + i]; o.data[i + 3] = 255; }
      c.height = h; x.putImageData(o, 0, 0); into.needsUpdate = true;
    }));
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = FAST ? 2 : 8;
    tiles.set(name, t);
  }
  return t;
}

/** How each material feels: texture, its repeats per metre, how deep it is, roughness, metal. */
const FEEL: Record<string, { tex: string; rep: number; deep: number; rough: number; metal?: number; vary?: number }> = {
  ground: { tex: 'paving', rep: 0.27, deep: 1.0, rough: 0.62, vary: 0.9 },
  wall: { tex: 'tissue', rep: 0.5, deep: 2.6, rough: 0.5, vary: 1.0 },
  stone: { tex: 'tissue', rep: 1.1, deep: 1.3, rough: 0.6, vary: 0.4 },
  wood: { tex: 'grain', rep: 1.0, deep: 1.4, rough: 0.55, vary: 0.7 },
  iron: { tex: 'hide', rep: 3, deep: 0.4, rough: 0.4, vary: 0.2 },
  brass: { tex: 'hide', rep: 2, deep: 0.3, rough: 0.3, metal: 1, vary: 0.25 },
  cloth: { tex: 'weave', rep: 1.6, deep: 0.6, rough: 0.95, vary: 0.3 },
  paint: { tex: 'hide', rep: 1.6, deep: 0.35, rough: 0.28, vary: 0.2 },
  leaflet: { tex: 'tissue', rep: 0.9, deep: 0.7, rough: 0.4, vary: 0.6 },
  vein: { tex: 'hide', rep: 2, deep: 0.5, rough: 0.35, vary: 0.3 },
  flag: { tex: 'stones', rep: 0.30, deep: 0.55, rough: 0.80, vary: 1.0 },
  lime: { tex: 'render', rep: 0.55, deep: 1.5, rough: 0.82, vary: 0.8 },
  plaster: { tex: 'render', rep: 0.22, deep: 1.8, rough: 0.88, vary: 1.0 },
  roofs: { tex: 'render', rep: 0.22, deep: 1.6, rough: 0.88, vary: 0.9 },
  plant: { tex: 'hide', rep: 6, deep: 0.35, rough: 0.55, vary: 0.35 },
  pave: { tex: 'paving', rep: 0.55, deep: 0.9, rough: 0.66, vary: 0.85 },
  enamel: { tex: 'hide', rep: 0.9, deep: 0.10, rough: 0.3, vary: 0.12 },
  boards: { tex: 'grain', rep: 1.3, deep: 0.7, rough: 0.5, vary: 0.5 },
  leather: { tex: 'hide', rep: 4, deep: 0.4, rough: 0.6, vary: 0.3 },
  ashlar: { tex: 'render', rep: 0.45, deep: 1.5, rough: 0.8, vary: 0.8 },
  slate: { tex: 'slates', rep: 0.5, deep: 0.9, rough: 0.6, vary: 0.6 },
  rope: { tex: 'grain', rep: 2.4, deep: 1.2, rough: 0.75, vary: 0.7 },
  glaze: { tex: 'hide', rep: 0.8, deep: 0.15, rough: 0.2, vary: 0.1 },
  fuzz: { tex: 'hide', rep: 1, deep: 0, rough: 0.8, vary: 0 },
};
export const mirror = { map: { value: null as THREE.Texture | null }, matrix: { value: new THREE.Matrix4() } };

/** One of the heart's gates. `open` runs from 0 to 1; every leaf swings on its own hinge. */
export interface Gate { open: { value: number }; at: { value: THREE.Vector3 }; r: { value: number } }
/** slack: how loosely the muscle's fibres hang. ember: how hot the oven burns. */
export const slack = { value: 1 }, ember = { value: 0.25 };
export const squeeze = { value: 0 }, swing = { value: new THREE.Vector2() };
/** kind: the street stands still; the ride has walls that press in; the train carries its own light and textures along. */
function surface(name: string, kind: 'street' | 'ride' | 'train' = 'street', gate?: Gate) {
  const f = FEEL[name], ground = name === 'ground', train = kind === 'train', at = train ? 'vRest' : 'vAt', feet = ground || name === 'pave' || name === 'flag' || name === 'boards';
  const m = new THREE.MeshStandardMaterial({ roughness: f.rough, metalness: f.metal ?? 0, side: name === 'fuzz' || name === 'cloth' || name === 'leaflet' || name === 'wall' || name === 'plaster' || name === 'plant' || name === 'roofs' ? THREE.DoubleSide : THREE.FrontSide });
  m.onBeforeCompile = (s) => {
    breathe(s);
    Object.assign(s.uniforms, { uTile: { value: tile(f.tex) }, uFeel: { value: new THREE.Vector3(f.rep, f.deep, f.vary ?? 0) }, uLantern: air.lantern, uFeet: air.feet, uLanternPower: air.lanternPower, uMirror: mirror.map, uMirrorAt: mirror.matrix, uGain: air.gain, uOutside: air.outside, uBeam: air.beam, uSqueeze: squeeze, uSwing: swing, uSlack: slack, ...(gate ? { uOpen: gate.open, uGate: gate.at, uGateR: gate.r } : {}) });
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec4 tint; attribute vec3 town; attribute vec3 heart; varying vec4 vTint; varying vec3 vTown, vHeart, vNw; varying vec4 vMir; uniform mat4 uMirrorAt; uniform float uTime, uSqueeze, uSlack; uniform vec2 uSwing;
        ${train ? 'varying vec3 vRest; flat varying mat3 vTurn;' : ''} ${gate ? 'uniform float uOpen, uGateR; uniform vec3 uGate;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vTint = vec4(tint.rgb * tint.rgb, tint.a * tint.a); vTown = town; vHeart = heart; vNw = normal + 1e-4;
        ${name === 'fuzz' ? 'transformed.xz += vTint.a * vTint.a * .06 * vec2(sin(uTime * 1.7 + position.z * 1.3 + position.x), cos(uTime * 1.3 + position.x * 1.7) - .8);' : ''}
        ${name === 'cloth' ? 'transformed.z += step(4., position.y) * .05 * sin(uTime * 1.4 + position.x * 2. + position.y * 3.);' : ''}
        ${name === 'rope' ? 'transformed.y -= vTint.a * uSlack * 1.5 + vTint.a * .05 * sin(uTime * 5. + position.x);' : ''}
        ${train ? 'vRest = position; vTurn = mat3(modelMatrix); transformed.xz += (1. - vTint.a) * uSwing;' : ''}
        ${kind === 'ride' && name === 'wall' ? 'transformed.xy = mix(transformed.xy, vec2(0., 2.1), uSqueeze * (1. - vTint.a) * (.13 + .03 * sin(position.z * .35 + uTime * 2.)));' : ''}
        ${gate ? `{ // swing from closed across the way to lying along the wall. uv = how far from the hinge, which way round
          float b = uv.x, turn = uOpen * (1.15 + .30 * b) + .035 * sin(uTime * 3.1 + uv.y * 2.) * b; vec3 out_ = vec3(cos(uv.y), sin(uv.y), 0.), along = vec3(0., 0., -1.); float L = b * uGateR;
          transformed += ((1. - cos(turn)) * out_ + sin(turn) * along) * L * vTint.a; vNw = mix(vNw, out_ * -sign(dot(normal, along) + 1e-3), .8 * uOpen); }` : ''}
        vMir = uMirrorAt * vec4(transformed, 1.);`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec4 vTint; varying vec3 vTown, vHeart, vNw; varying vec4 vMir; uniform sampler2D uTile, uMirror; uniform vec3 uFeel, uLantern, uFeet[4]; uniform float uLanternPower, uGain; uniform vec3 uOutside, uBeam; ${train ? 'varying vec3 vRest; flat varying mat3 vTurn;' : ''}
        float wet = 0.; vec3 slope = vec3(0.); float high = .5;
        float soft(vec2 p) { return .5 + .25 * (sin(p.x * .9 + 1.7 * sin(p.y * .53)) + sin(p.y * .71 + 1.3 * sin(p.x * .37 + 2.))); }
        vec4 tri(vec3 p, vec3 n) { // three flat projections blended by which way the surface faces: slope.xyz, height
          vec3 w = pow(abs(n), vec3(5.)); w /= w.x + w.y + w.z;
          ${FAST ? `// only the one that matters most here, with a dithered seam
          vec2 uv; float pick = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))); int k = pick < w.x ? 0 : pick < w.x + w.y ? 1 : 2; uv = k == 0 ? p.zy : k == 1 ? p.xz : p.xy;
          vec3 o = textureGrad(uTile, uv, k == 0 ? dFdx(p.zy) : k == 1 ? dFdx(p.xz) : dFdx(p.xy), k == 0 ? dFdy(p.zy) : k == 1 ? dFdy(p.xz) : dFdy(p.xy)).xyz; vec2 so = o.xy * 2. - 1.;
          return vec4(k == 0 ? vec3(0., so.y, so.x) : k == 1 ? vec3(so.x, 0., -so.y) : vec3(so, 0.), o.z);` : ''}
          vec3 a = texture2D(uTile, p.zy).xyz, b = texture2D(uTile, p.xz).xyz, c = texture2D(uTile, p.xy).xyz;
          vec2 sa = a.xy * 2. - 1., sb = b.xy * 2. - 1., sc = c.xy * 2. - 1.;
          return vec4(vec3(0., sa.y, sa.x) * w.x + vec3(sb.x, 0., -sb.y) * w.y + vec3(sc.x, sc.y, 0.) * w.z, a.z * w.x + b.z * w.y + c.z * w.z);
        }`)
      .replace('#include <color_fragment>', `
        vec3 nw = normalize(vNw);
        ${ground ? `
        // Splatting: road of lining cells, finer paving on the kerbside, and plasma film pooling in the dips.
        vec2 q = vAt.xz * uFeel.x; vec3 r = texture2D(uTile, vec2(q.x, -q.y)).xyz, pv = texture2D(uTile, vec2(-q.y, q.x) * 1.9 + .3).xyz;
        float side = smoothstep(.4, .6, vTint.a); vec3 g = mix(r, pv, side); high = g.z; slope = vec3(g.x * 2. - 1., 0., 1. - g.y * 2.);
        float pool = soft(vAt.xz * .8) * .75 + .25 * soft(vAt.zx * 2.9 + 4.);
        wet = .8 * smoothstep(.02, .24, pool - .33 - high * .30 - side * .14);
        slope *= mix(1., .10, wet);
        vec3 road = mix(vec3(.050, .022, .030), vec3(.260, .125, .120), pow(high, 1.4)), walk = mix(vec3(.080, .042, .042), vec3(.44, .275, .215), pow(high, 1.3));
        float age = soft(vAt.xz * 1.7 + 9.) * soft(vAt.zx * .31);
        diffuseColor.rgb = mix(road, walk, side) * (.72 + .55 * age); diffuseColor.rgb *= mix(1., .34, wet);`
      : `
        vec4 t = tri(${at} * uFeel.x, nw), t2 = ${FAST ? 't' : `tri(${at} * uFeel.x * 3.7 + .3, nw)`}; slope = t.xyz + .5 * t2.xyz; high = t.w * .7 + t2.w * .3;
        diffuseColor.rgb = vTint.rgb * mix(1., .45 + 1.1 * high, uFeel.z);`}`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = clamp(roughness + (.5 - high) * .35, .05, 1.); ${ground ? 'roughnessFactor = mix(roughnessFactor + .16, .16, wet);' : ''}`)
      .replace('#include <normal_fragment_maps>', `
        { float fade = 1. / (1. + .0025 * dot(vViewPosition, vViewPosition)); vec3 b = normalize(vNw * (gl_FrontFacing ? 1. : -1.)); vec3 k = slope * uFeel.y * fade; k -= b * dot(k, b);
          normal = normalize((viewMatrix * vec4(${train ? 'vTurn * ' : ''}normalize(b + k), 0.)).xyz); }`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        float sh = 1.;
        #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
          sh = receiveShadow ? getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, directionalLightShadows[0].shadowIntensity, directionalLightShadows[0].shadowBias, directionalLightShadows[0].shadowRadius, vDirectionalShadowCoord[0]) : 1.;
        #endif
        vec3 nBent = inverseTransformDirection(normal, viewMatrix);
        float lean = clamp(1. + 1.1 * dot(nBent - normalize(${train ? 'vTurn * ' : ''}vNw), normalize(uToHeart + vec3(0., .4, 0.))), .35, 1.9);
        vec3 baked = ${train ? 'vTown + vHeart * (uOutside * (.75 + .35 * nBent.y) + uBeam * (.18 + max(dot(nBent, uToHeart), 0.)) * mix(.25, 1., sh))'
          : 'vTown * uGain * (.86 + .14 * lean) + 1.9 * vHeart * lean * heartGlow(vAt, uTime, uHeartAt) * mix(.30, 1., sh)'};
        vec3 tl = uLantern - vAt; float dl = dot(tl, tl); baked += vec3(1., .56, .24) * uLanternPower * max(dot(nBent, normalize(tl)), 0.) / (dl * 3. + .22);
        ${feet ? 'for (int i = 0; i < 4; i++) { vec3 f = vAt - uFeet[i]; float up = max(uFeet[i].y - vAt.y, 0.); baked *= 1. - .78 * exp(-dot(f.xz, f.xz) / (.012 + up * .12)) / (1. + up * 9.); } for (int i = 0; i < 4; i += 2) { vec2 mid = vAt.xz - .5 * (uFeet[i].xz + uFeet[i + 1].xz); baked *= 1. - .38 * exp(-dot(mid, mid) / .13); }' : ''}
        reflectedLight.directDiffuse = vec3(0.);
        reflectedLight.indirectDiffuse = diffuseColor.rgb * baked;
        float seen = dot(vTown + vHeart, vec3(.33));
        reflectedLight.directSpecular *= smoothstep(.0, .25, dot(vHeart, vec3(.33)) * 1.4) * heartGlow(vAt, uTime, uHeartAt);
        reflectedLight.indirectSpecular *= smoothstep(-.02, .35, seen);
        ${f.metal ? '' : 'reflectedLight.directSpecular *= .4; reflectedLight.indirectSpecular *= .5; // matte, like dry clay and cloth'}
        ${ground ? `
        vec2 mu = vMir.xy / vMir.w + (nBent.xz) * vec2(.10, .16) * mix(1., .35, wet);
        float fr = .03 + .97 * pow(1. - clamp(dot(normalize(cameraPosition - vAt), nBent), 0., 1.), 4.2);
        vec3 mir = textureLod(uMirror, mu, mix(3.6, .6, wet)).rgb;
        reflectedLight.indirectSpecular = mir * min(1., 1.3 / max(max(mir.r, mir.g), 1e-3)) * fr * mix(.10, .62, wet); reflectedLight.directSpecular = min(reflectedLight.directSpecular * .08, vec3(.35));` : ''}
        ${name === 'cloth' || name === 'leaflet' || name === 'fuzz' || name === 'plant' ? 'reflectedLight.indirectDiffuse += diffuseColor.rgb * vHeart * .5 * heartGlow(vAt, uTime, uHeartAt);' : ''}`);
    if (FAST) s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_fragment>', '').replace('#include <lights_fragment_begin>', '').replace('#include <lights_fragment_end>', '').replace('#include <lights_fragment_maps>', `
        { vec3 nS = inverseTransformDirection(normal, viewMatrix), vS = normalize(vAt - cameraPosition), rS = reflect(vS, nS); float gl = 1. - roughnessFactor * .75;
          reflectedLight.indirectSpecular = mix(vec3(.10, .035, .05), vec3(1.1, .42, .20), pow(max(dot(rS, uToHeart), 0.), 5.)) * gl * (.05 + .5 * pow(1. - max(dot(-vS, nS), 0.), 4.)) ${f.metal ? '* diffuseColor.rgb * 9.' : ''}; }`);
  };
  m.customProgramCacheKey = () => [kind, name, FAST, !!gate].join();
  return m;
}

/** Rooms behind glass: each pixel looks into a box that is not really there. */
const windows = () => new THREE.ShaderMaterial({
  uniforms: AIRS(),
  vertexShader: `${ROLL}attribute vec4 tint; varying vec3 vAt, vN; varying vec2 vUv2; varying vec3 vRoom;
    void main() { vAt = position; vN = normal; vUv2 = uv; vRoom = tint.rgb * tint.rgb; gl_Position = projectionMatrix * viewMatrix * vec4(rolled(position), 1.); }`,
  fragmentShader: `varying vec3 vAt, vN; varying vec2 vUv2; varying vec3 vRoom; ${AIR}
    float h1(float n) { n = fract(floor(n * 512. + .5) / 512. * .1031 + .137); n *= n + 33.33; n *= n + n; return fract(n); }
    float box2(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }
    // someone small in a round hat, going about their evening
    float sm(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
    float limb(vec2 p, vec2 a, vec2 b, float r0, float r1) { vec2 e = b - a; float h = clamp(dot(p - a, e) / dot(e, e), 0., 1.); return length(p - a - e * h) - mix(r0, r1, h); }
    float body(vec2 p, float k, float sway) { // k: who it is
      float f = k < .5 ? 1. : -1.; p.x *= f; p.x += .05 * p.y * sway;
      float head = length((p - vec2(.012, .315)) * vec2(1.05, .95)) - .078; head = min(head, length(p - vec2(.090, .300)) - .014);
      float hair = k > .35 && k < .7 ? length(p - vec2(-.062, .368)) - .042 : length((p - vec2(-.030, .325)) * vec2(1., .85)) - .072;
      vec2 h = p - vec2(-.012, .385); h = vec2(h.x * .96 + h.y * .28, h.y * .96 - h.x * .28); float hat = k > .7 ? length(h * vec2(.55, 1.7)) - .066 : 1.;
      float w = mix(.150, .068, smoothstep(-.20, .22, p.y)); float coat = max(abs(p.x) - w, abs(p.y) - .215) * .8 - .012;
      float d = sm(min(head, hair), limb(p, vec2(0., .20), vec2(0., .28), .040, .036), .03); d = min(d, hat); d = sm(d, coat, .05);
      vec2 el = vec2(.150, .055 + .02 * sway), ha = vec2(.205, .140 + .05 * sway);
      d = sm(d, min(limb(p, vec2(.060, .185), el, .036, .030), limb(p, el, ha, .028, .022)), .02); d = sm(d, limb(p, vec2(-.060, .185), vec2(-.120, .015), .036, .026), .02);
      d = min(d, min(limb(p, vec2(-.05, -.2), vec2(-.05, -.34), .034, .028), limb(p, vec2(.05, -.2), vec2(.055, -.34), .034, .028)));
      return min(d, box2(p - ha - vec2(.012, .040), vec2(.022, .030)) - .008); } // a cup or a jar in hand
    void main() {
      vec3 N = normalize(vN), R = normalize(cross(vec3(0., 1., 0.), N)), U = cross(N, R), V = normalize(vAt - cameraPosition);
      float lit = vRoom.r, seed = vRoom.g, style = vRoom.b; bool shop = style > .982, hall = style > .955 && !shop;
      vec3 size = shop ? vec3(4.3, 1.67, 2.4) : hall ? vec3(1.6, 2.4, 3.2) : vec3(1.25, 1.75, 1.5);
      vec3 p = vec3(vUv2, 0.), d = vec3(dot(V, R), dot(V, U), -dot(V, N)) / size;
      vec3 t3 = (step(0., d) - p) / (d + 1e-5 * sign(d)); float t = min(min(t3.x, t3.y), t3.z); vec3 q = clamp(p + d * t, 0., 1.);
      vec3 paper = mix(vec3(.62, .30, .20), mix(vec3(.55, .42, .24), vec3(.42, .20, .24), h1(seed * 7.)), h1(seed * 3.));
      vec3 c; vec3 lamp = vec3(shop ? .5 : .3 + .4 * h1(seed * 5.), .80, .55);
      if (t == t3.z) { // back wall
        c = paper * (.80 + .20 * step(.5, fract(q.x * size.x * 5.)));
        vec2 g = vec2(q.x * size.x * (shop ? 2.6 : 2.2), q.y * size.y * 2.6); vec2 cell = floor(g), f = fract(g);
        if (shop || h1(seed * 13.) > .5) { // shelves with jars and parcels
          float has = step(.22, h1(dot(cell, vec2(7., 31.)) + seed)) * step(.9, cell.y + .5) * step(cell.y, 3.5);
          vec2 jb = vec2(.17 + .10 * h1(cell.x + cell.y * 9.), .17 + .1 * h1(cell.x * 3. + cell.y)); float j = min(box2(f - vec2(.5, .10 + jb.y), jb - .06) - .06, box2(f - vec2(.5, .14 + 2. * jb.y), vec2(jb.x * .55, .035)));
          vec3 jc = mix(vec3(.80, .52, .28), mix(vec3(.62, .16, .12), vec3(.85, .74, .55), h1(cell.x * 5. + cell.y)), h1(cell.y * 3. + cell.x));
          c = mix(c * .55, jc, has * smoothstep(.02, -.02, j)); c = mix(c, vec3(.20, .09, .06), smoothstep(.09, .05, f.y) * step(.9, cell.y + .5));
        }
        if (hall) c = mix(vec3(.70, .52, .36), vec3(.30, .15, .12), smoothstep(.45, .55, fract(q.y * 14.))) * (1. - .4 * q.y);
      } else if (t == t3.y) c = q.y < .5 ? vec3(.22, .10, .07) * (.7 + .3 * step(.5, fract(q.x * size.x * 4.))) : vec3(.50, .32, .24);
      else { c = paper * (.62 + .14 * step(.5, fract(q.z * size.z * 5.))); vec2 g = vec2(q.z * size.z * 1.6, q.y * 2.); float pic = box2(fract(g) - .5, vec2(.26, .30)); if (floor(g.y) == 1.) c = mix(c, mix(vec3(.75, .60, .42), vec3(.45, .18, .14), smoothstep(-.05, -.07, pic)), smoothstep(.02, -.01, pic)); }
      vec3 toL = (lamp - q) * size; c *= .30 + 1.7 / (1. + 1.8 * dot(toL, toL));
      float tb = (.62 - p.z) / max(d.z, 1e-4); vec2 b = (p + d * tb).xy;                                   // the resident, two thirds back
      for (int i = 0; i < (shop ? 2 : 1); i++) {
        float s = seed * 50. + float(i) * 17.; if (!shop && h1(s + 2.) > .45) break;
        float w = uTime * (.10 + .10 * h1(s)) + s, mv = sin(w) + .3 * sin(w * 2.7), x = (shop ? .28 + .44 * float(i) : .5) + mv * (shop ? .13 : .22);
        float y = .012 * abs(sin(w * 14.)) * smoothstep(.15, .6, abs(cos(w)));
        c = mix(c, vec3(.055, .014, .016) + .05 * c, smoothstep(.016, -.016, body(vec2((b.x - x) * size.x, (b.y - y) * size.y - (shop ? .34 : .52)) / 1.5, h1(s + 5.), sin(w * 3.))));
      }
      float ta = .07 / max(d.z, 1e-4); vec2 cu = (p + d * ta).xy;                                          // curtains just inside
      if (!shop && !hall) { float open = .13 + .25 * h1(seed * 23.), e = min(cu.x, 1. - cu.x); vec3 cc = mix(vec3(.62, .22, .16), vec3(.72, .52, .34), step(.5, h1(seed * 29.))) * (.55 + .35 * sin(cu.x * 60.) * .5 + .2); c = mix(c, cc * .8, smoothstep(open + .02 * sin(cu.y * 6.), open - .02, e)); }
      float on = lit; vec3 col = c * vec3(1., .66, .36) * (on > .05 ? .55 + 2.1 * on : .035);
      float fr = .04 + .96 * pow(1. - max(dot(-V, N), 0.), 5.); vec3 rf = reflect(V, N);
      col += fr * (mix(vec3(.10, .035, .05), vec3(1.5, .55, .24), pow(max(dot(rf, uToHeart), 0.), 6.)) + .05) * heartGlow(vAt, uTime, uHeartAt);
      gl_FragColor = vec4(haze(col, cameraPosition, vAt), 1.);
    }`,
});

const glowing = (body: string) => new THREE.ShaderMaterial({
  uniforms: AIRS(), side: THREE.DoubleSide,
  vertexShader: ROLL + 'attribute vec4 tint; varying vec3 vAt, vN, vC; varying float vA; void main() { vAt = (modelMatrix * vec4(position, 1.)).xyz; vN = mat3(modelMatrix) * normal + 1e-4; vC = tint.rgb * tint.rgb; vA = tint.a * tint.a; gl_Position = projectionMatrix * viewMatrix * vec4(rolled(vAt), 1.); }',
  fragmentShader: `varying vec3 vAt, vN, vC; varying float vA; ${AIR}
    void main() { vec3 V = normalize(cameraPosition - vAt); vec3 c; ${body} gl_FragColor = vec4(c, 1.); }`,
});

const FAR = FAST ? [9, 22, 42] : [24, 60, 1e9];
/** Which version of a block to draw from this far away. */
const level = (lod: Block['lod'], d: number, k = 1) => lod[Math.min(d > FAR[2] * k ? 3 : d > FAR[1] * k ? 2 : d > FAR[0] * k ? 1 : 0, lod.length - 1)];
/** Glass that mostly lets you look through it. `sac` is the living glass of the lungs. */
const clear = (sac: boolean) => new THREE.ShaderMaterial({
  uniforms: { ...AIRS(), uOutside: air.outside, uBeam: air.beam }, transparent: true, depthWrite: false, side: sac ? THREE.FrontSide : THREE.DoubleSide,
  vertexShader: ROLL + 'attribute vec4 tint; varying vec3 vAt, vN, vC; void main() { vAt = (modelMatrix * vec4(position, 1.)).xyz; vN = mat3(modelMatrix) * normal + 1e-4; vC = tint.rgb * tint.rgb; gl_Position = projectionMatrix * viewMatrix * vec4(rolled(vAt), 1.); }',
  fragmentShader: `varying vec3 vAt, vN, vC; uniform vec3 uOutside, uBeam; ${AIR}
    void main() { vec3 V = normalize(vAt - cameraPosition), N = normalize(vN); if (dot(N, V) > 0.) N = -N; float fr = pow(1. - max(dot(-V, N), 0.), ${sac ? '2.6' : '4.'}), g = max(dot(reflect(V, N), uToHeart), 0.); vec3 sky = uOutside * 1.4 + uBeam * (.25 * pow(g, 4.) + ${sac ? '2.6 * pow(g, 220.)' : '.9 * pow(g, 60.)'});
      ${sac ? 'float thru = pow(max(dot(V, uToHeart), 0.), 3.); vec3 c = vC * (uOutside * .8 + uBeam * (.22 + .30 * max(dot(N, uToHeart), 0.) + .45 * thru)); float a = .20 + .22 * thru + .55 * fr; gl_FragColor = vec4(haze(mix(c, sky, .35 * fr) + uBeam * 2. * pow(g, 220.), cameraPosition, vAt), clamp(a + pow(g, 220.), 0., 1.));'
        : 'gl_FragColor = vec4(haze(sky, cameraPosition, vAt), .035 + .5 * fr);'} }`,
});

export async function fetchPlace(name: string) {
  return Promise.all([
    fetch(file(name + '.json')).then((r) => r.json() as Promise<Data>),
    fetch(file(name + '.bin.gz')).then(async (r) => {
      const b = new Uint8Array(await r.arrayBuffer()); // some servers unpack .gz themselves
      if (b[0] !== 0x1f || b[1] !== 0x8b) return b.buffer;
      return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    }),
  ]);
}
export function shape(p: Piece, raw: ArrayBuffer) {
  const g = new THREE.BufferGeometry(), q = unpack(raw, p.at.position, 4, new Uint16Array(p.at.position[1])), pos = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = p.lo[k] + (q[i * 4 + k] / 65535) * p.size[k];
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(unpack(raw, p.at.normal, 4, new Int8Array(p.at.normal[1])), 4, true));
  g.setAttribute('tint', new THREE.BufferAttribute(unpack(raw, p.at.color, 4, new Uint8Array(p.at.color[1])), 4, true));
  const L = unpack(raw, p.at.light, 6, new Uint16Array(p.at.light[1])).map((v) => v << 4);
  g.setAttribute('town', floats(L, 3, 6)); g.setAttribute('heart', floats(L, 3, 6, 3));
  if (p.at.uv) g.setAttribute('uv', floats(unpack(raw, p.at.uv, 2, new Uint16Array(p.at.uv[1])), 2));
  g.setIndex(new THREE.BufferAttribute(corners(raw, p.at.index), 1));
  return { g, pos, L };
}
function dress(name: string, kind: 'street' | 'ride' | 'train', gate?: Gate): THREE.Material {
  if (name === 'window') return windows();
  if (name === 'pane' || name === 'glass') return clear(name === 'glass');
  if (name === 'glow') return glowing('c = vC * (1.2 + 2.6 * pow(max(dot(V, normalize(vN)), 0.), 2.)) * vA * (.94 + .06 * sin(uTime * 9. + vAt.x * 5.)); c += vec3(1., .8, .5) * .9 * vA * pow(max(dot(V, normalize(vN)), 0.), 8.); c = haze(c, cameraPosition, vAt);');
  if (name === 'ember') { const m = glowing('vec3 fq = vAt * vec3(5., 3.2, 5.) - vec3(0., uTime * 2.6, 0.); fq += .7 * vec3(fn(fq * 1.7), fn(fq.zxy * 1.3 + 4.), fn(fq * 1.1 + 9.)); float lick = .62 * fn(fq) + .38 * fn(fq * 2.7 + 3.); lick = smoothstep(.22, .82, lick); c = mix(vec3(.34, .012, .004), mix(vec3(1.1, .06, .003), vec3(2.1, .34, .02), lick * lick), lick) * (.28 + .8 * uFire) * (.6 + .5 * vC.r); c = haze(c, cameraPosition, vAt);'); m.uniforms.uFire = ember; m.fragmentShader = `uniform float uFire; float fh(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); } float fn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(fh(i), fh(i + vec3(1, 0, 0)), f.x), mix(fh(i + vec3(0, 1, 0)), fh(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(fh(i + vec3(0, 0, 1)), fh(i + vec3(1, 0, 1)), f.x), mix(fh(i + vec3(0, 1, 1)), fh(i + vec3(1, 1, 1)), f.x), f.y), f.z); } ` + m.fragmentShader; return m; }
  if (name === 'beacon') return glowing('float b = beat(uTime); c = vC * (.7 + 5. * b) * (.6 + .6 * max(dot(V, normalize(vN)), 0.)); c = haze(c, cameraPosition, vAt);');
  if (name === 'sun') return glowing('float g = heartGlow(vAt, uTime, uHeartAt); vec2 e = (vAt.xy - uHeartAt.xy) / 21.; float r = length(e); float w = sin(atan(e.y, e.x) * 9. + r * 5. + uTime * .2) * .5 + .5; c = mix(vec3(1.75, .80, .34), vec3(1.15, .34, .15), smoothstep(.0, .95, r + .10 * w)) * g;');
  if (name === 'sign') return glowing('c = vC * (1.1 + 1.3 * pow(max(dot(V, normalize(vN)), 0.), 1.5)); c = haze(c, cameraPosition, vAt);');
  return surface(name, kind, gate);
}
type Block = { mesh: THREE.Mesh; lod: [number, number][]; ball: THREE.Sphere; half: number[] };
/** From the eye to the nearest side of a block. */
const reach = (e: THREE.Vector3, { ball: { center: c }, half: [x, y, z] }: Block) => Math.hypot(Math.max(Math.abs(e.x - c.x) - x, 0), Math.max(Math.abs(e.y - c.y) - y, 0), Math.max(Math.abs(e.z - c.z) - z, 0));
function cut(p: Piece, g: THREE.BufferGeometry, m: THREE.Material, group: THREE.Group, blocks: Block[], slack = 0.25) {
  for (const c of p.cells) { // the blocks share all their points; each only knows which triangles are its own
    const b = new THREE.BufferGeometry(); for (const k in g.attributes) b.setAttribute(k, g.attributes[k]); b.setIndex(g.index);
    b.boundingSphere = new THREE.Sphere(new THREE.Vector3(...c.at), c.r + slack); b.setDrawRange(...c.lod[0]);
    const mesh = new THREE.Mesh(b, m);
    mesh.name = p.name; mesh.receiveShadow = m instanceof THREE.MeshStandardMaterial; mesh.matrixAutoUpdate = false;
    blocks.push({ mesh, lod: c.lod, ball: b.boundingSphere, half: c.half ?? [c.r, c.r, c.r] }); group.add(mesh);
  }
}

export async function loadStreet() {
  for (const n of ['paving', 'tissue', 'weave', 'hide', 'grain']) tile(n); // ask now: the first look around needs them
  const [data, raw] = await fetchPlace('street');
  await Promise.all(pending);
  const group = new THREE.Group(), blocks: Block[] = [];
  let height: ((x: number, z: number) => number) | undefined, lightAt: ((x: number, z: number) => [number, number]) | undefined;
  for (const p of data.meshes) {
    const { g, pos, L } = shape(p, raw);
    cut(p, g, dress(p.name, 'street'), group, blocks);
    if (p.name === 'ground') { // the walkable surface and the light on it, read straight from the grid
      const { xs, ys } = data.ground, nx = xs.length;
      const find = (a: number[], v: number) => { let lo = 0, hi = a.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (a[m] > v) hi = m; else lo = m; } return lo; };
      const at = (x: number, z: number) => find(ys, -z) * nx + find(xs, x - bend(z));
      height = (x, z) => { const i = at(x, z); return (pos[i * 3 + 1] + pos[(i + 1) * 3 + 1] + pos[(i + nx) * 3 + 1]) / 3; };
      const h = THREE.DataUtils.fromHalfFloat;
      lightAt = (x, z) => { const i = at(x, z) * 6; return [(h(L[i]) + h(L[i + 1]) + h(L[i + 2])) / 3, (h(L[i + 3]) + h(L[i + 4]) + h(L[i + 5])) / 3]; };
    }
  }
  /** Far blocks are drawn with fewer triangles. `coarse` is for the blurry picture in the puddles. */
  const detail = (eye: THREE.Vector3, coarse: boolean) => { for (const block of blocks) { const { mesh, lod } = block, d = coarse ? Math.max(reach(eye, block) * 2.5, FAST ? FAR[1] + 1 : 0) : reach(eye, block); mesh.geometry.setDrawRange(...level(lod, d)); if (coarse) mesh.visible = !/ground|fuzz|iron|brass|cloth|paint/.test(mesh.name); else mesh.visible = true; } };
  return { group, detail, lamps: data.lamps, height: height!, lightAt: lightAt! };
}
/** A small place that stands still, in one piece. */
export function cutPlace(data: Data, raw: ArrayBuffer) {
  const group = new THREE.Group(), blocks: Block[] = []; for (const p of data.meshes) cut(p, shape(p, raw).g, dress(p.name, 'street'), group, blocks);
  const seen = blocks.map((b) => { b.mesh.geometry.boundingSphere = new THREE.Sphere(b.ball.center.clone(), b.ball.radius); return b.mesh.geometry.boundingSphere; }); // where it is drawn, once the ground is bent
  return { group, detail(eye: THREE.Vector3) { const bent = air.roll.value.z; blocks.forEach((block, i) => { const { mesh, lod, ball } = block, d = reach(eye, block); if (bent) { rolled(seen[i].center.copy(ball.center)); seen[i].radius = ball.radius + ball.radius ** 2 * bent * 0.5; }
    mesh.visible = !bent || d < (/brass|iron|cloth|paint|plant/.test(mesh.name) ? (FAST ? 58 : 120) : /wood|lime|window/.test(mesh.name) ? (FAST ? 85 : 170) : 1e9);
    mesh.geometry.setDrawRange(...level(lod, /ashlar|wood/.test(mesh.name) && d < 30 ? 0 : /cloth/.test(mesh.name) ? Math.min(d, FAR[0] + 0.1) : d, FAST ? 0.45 : 1)); }); } }; // stripes and lattices fall apart when simplified
}
/** Undoes `put` in art/pack.py: each number was stored as its change from the one before. */
function unpack<T extends Uint8Array | Int8Array | Uint16Array>(raw: ArrayBuffer, [at, size]: [number, number], wide: number, out: T): T {
  const b = new Uint8Array(raw, at, size * out.BYTES_PER_ELEMENT), n = size / wide, two = out.BYTES_PER_ELEMENT === 2;
  for (let k = 0, j = 0; k < wide; k++) for (let i = 0, v = 0; i < n; i++, j++) { const z = two ? b[j] | (b[j + size] << 8) : b[j]; out[i * wide + k] = v += (z >>> 1) ^ -(z & 1); }
  return out;
}
/** The same for triangle corners, which count back from the newest point used so far. */
function corners(raw: ArrayBuffer, [at, n]: [number, number]) {
  const b = new Uint8Array(raw, at, n * 4), out = new Uint32Array(n);
  for (let i = 0, top = -1; i < n; i++) { const z = b[i] | (b[i + n] << 8) | (b[i + 2 * n] << 16) | (b[i + 3 * n] << 24), v = out[i] = top + 1 - ((z >>> 1) ^ -(z & 1)); if (v > top) top = v; }
  return out;
}
export interface Car { root: THREE.Group; doors: [THREE.Object3D, THREE.Object3D]; near: (d: number) => void }
/** Three carriages: a nose at either end, and one between. */
export async function loadTrain(): Promise<Car[]> {
  const [data, raw] = await fetchPlace('train'), dresses = new Map<string, THREE.Material>(), made = data.meshes.map((p) => { const [piece, mat] = p.name.split('@'); if (!dresses.has(mat)) dresses.set(mat, dress(mat, 'train')); return { p, piece, g: shape(p, raw).g, m: dresses.get(mat)! }; });
  return [0, 1, 2].map((n) => {
    const root = new THREE.Group(), doors: [THREE.Group, THREE.Group] = [new THREE.Group(), new THREE.Group()], blocks: Block[] = [];
    root.add(...doors);
    for (const { p, piece, g, m } of made) {
      if ((piece === 'nose' && n === 1)) continue;
      const into = piece === 'doorF' ? doors[0] : piece === 'doorB' ? doors[1] : root;
      cut(p, g, m, into, blocks);
      if (piece === 'end' && n === 1) { const back = new THREE.Group(); back.rotation.y = Math.PI; root.add(back); cut(p, g, m, back, blocks); }
    }
    for (const b of blocks) { b.mesh.matrixAutoUpdate = true; if (b.mesh.name.endsWith('pane')) b.mesh.renderOrder = 6; }
    return { root, doors, near(d) { for (const { mesh, lod } of blocks) mesh.geometry.setDrawRange(...lod[d > (FAST ? 7.5 : 45) ? 2 : d > 25 ? 1 : 0]); } };
  });
}

/** The vessels, the heart and the lungs, in one piece. Built a little at a time so the street keeps moving meanwhile. */
export async function loadRide() {
  const [data, raw] = await fetchPlace('ride'), group = new THREE.Group(), blocks: Block[] = [], gates: Record<string, Gate> = {};
  for (const [k, g] of Object.entries(data.gates as Record<string, { at: [number, number, number]; r: number }>)) gates[k] = { open: { value: 0 }, at: { value: new THREE.Vector3(...g.at) }, r: { value: g.r } };
  for (const p of data.meshes) {
    const [a, b] = p.name.split('@'), mat = b ?? a;
    cut(p, shape(p, raw).g, dress(mat, 'ride', b ? gates[a] : undefined), group, blocks, b ? 6 : 1.8);
    await new Promise((r) => setTimeout(r, 12));
  }
  for (const { mesh } of blocks) if (mesh.name !== 'glass') mesh.renderOrder = 1; // the train is nearer: draw it first, and skip what it hides
  const dome = sky(); group.add(dome); group.visible = false;
  const detail = (eye: THREE.Vector3) => { dome.visible = eye.z < -310; for (const block of blocks) { const { mesh, lod } = block, d = reach(eye, block), small = /brass|fuzz|iron|glow|window|wood|boards/.test(mesh.name); mesh.visible = d < (small ? (FAST ? 45 : 140) : FAST ? 260 : 900); mesh.geometry.setDrawRange(...lod[d > FAR[1] * (FAST ? 1.1 : 1.5) ? 2 : d > FAR[0] * (FAST ? 0.7 : 1.5) ? 1 : 0]); } };
  return { group, detail, gates, line: (data.line as [number, number, number][]).map((p) => new THREE.Vector3(...p)), tri: data.tri as number, pul: data.pul as number, mouth: data.mouth as number, stop: data.stop as number };
}
/** The only open sky in the body: air scattering sunlight, blue light more than red (Rayleigh), haze around the sun (Mie). */
function sky() {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: AIRS(),
    vertexShader: 'varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position * 500., 1.); gl_Position = p.xyww * vec4(1., 1., .99999, 1.); }',
    fragmentShader: `varying vec3 vD; ${AIR}
      float h2(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + 1.), f.x), f.y); }
      void main() {
        vec3 d = normalize(vD); float up = max(d.y, 0.), mu = dot(d, uToHeart), sunUp = uToHeart.y;
        const vec3 bR = vec3(5.8, 13.5, 33.1) * 1e-3; const float bM = 6.5e-3;                                   // per kilometre
        float path = 1. / (up + .15 * pow(max(93.885 - degrees(acos(up)), 3.), -1.253)), sunPath = 1. / (sunUp + .05);
        vec3 lost = exp(-(bR * 8.4 + bM * 1.25) * path), sun = exp(-(bR * 8.4 + bM * 1.25) * sunPath);
        float pR = .0597 * (1. + mu * mu), g = .78, pM = .1194 * (1. - g * g) / pow(1. + g * g - 2. * g * mu, 1.5) * (1. + mu * mu) / (2. + g * g);
        vec3 c = 15. * sun * (bR * pR + bM * pM) / (bR + bM) * (1. - lost) + sun * lost * 30. * smoothstep(.99985, .99995, mu);
        vec2 q = d.xz / (up + .22) * 1.6 + vec2(uTime * .012, 0.); float cl = vn(q) * .5 + vn(q * 2.3 + 4.) * .3 + vn(q * 5.1) * .2; cl = smoothstep(.48, .86, cl) * smoothstep(.02, .22, d.y); // breath, drifting
        c = mix(c, vec3(.92, .84, .80) * (.55 + .9 * pow(max(mu, 0.), 6.)), cl * .55);
        vec3 low = mix(uShade, uWarm, .55 * pow(max(mu, 0.), 3.) + .45 * pow(max(mu, 0.), 14.)); c = mix(low, c, smoothstep(-.03, .20, d.y));
        gl_FragColor = vec4(c, 1.); }` }));
  m.frustumCulled = false; m.name = 'sky'; m.renderOrder = 5; return m;
}
/** Half-precision numbers from the file, as ordinary floats. */
function floats(raw: Uint16Array, size: number, stride = size, from = 0) {
  const n = raw.length / stride, r = new Float32Array(n * size);
  for (let i = 0; i < n; i++) for (let k = 0; k < size; k++) r[i * size + k] = THREE.DataUtils.fromHalfFloat(raw[i * stride + from + k]);
  return new THREE.BufferAttribute(r, size);
}

/** How far the street has swung left at this depth. */
export const bend = (z: number) => -0.004 * Math.max(-z - 14, 0) ** 2;
/** Things you cannot walk through: x, z, radius. */
export const SOLID = [ // x, z, radius at the foot
  [-9.4, -8.2, 5.7], [9.9, -5.2, 5.45], [10.6, -24, 6], [-10, -26, 6], [8.4, -38, 5.7], [-14.5, -40, 6.5], [-9.5, 9, 6.2], [10, 10, 6.2], [-13.6, 0.4, 5.2], [14.2, 2.6, 5.4], [-1.2, 23, 6.8], // towers
  [6.35, -16.9, 1.95], [-5.6, -17, 1.6], [-5.25, -5.7, 1.5], [-6.2, -3.9, 1.4], [4.95, -1, 0.75], [5.5, -7.2, 0.7], [-4.45, 0.4, 0.35],
  [-4.25, -2, 0.2], [4.35, -9.2, 0.2], [4.35, 3.5, 0.2], [-4.35, 8.6, 0.2], [3.9, 14.5, 0.2]];
