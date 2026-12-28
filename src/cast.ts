import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { COURIER, GUARDIAN, Person, type Role } from './people.ts';
import { file } from './street.ts';

export type Name = 'chief' | 'baker' | 'sorter' | 'foreman' | 'weaver';
const NAMES: Name[] = ['chief', 'baker', 'sorter', 'foreman', 'weaver'];
/** Shirt and trousers. The weaver wears the small body, so hers are coat and boots. */
const DYES: Record<Name, Record<string, number[]>> = {
  chief: { cotton: [0.30, 0.06, 0.10], denim: [0.16, 0.05, 0.07] }, baker: { cotton: [0.72, 0.50, 0.32], denim: [0.30, 0.15, 0.09] }, sorter: { cotton: [0.52, 0.20, 0.10], denim: [0.24, 0.10, 0.12] },
  foreman: { cotton: [0.70, 0.40, 0.17], denim: [0.26, 0.12, 0.07] }, weaver: { coat: [0.42, 0.13, 0.17], hair: [0.62, 0.56, 0.54] },
};
/** art/cast.py drew the tall ones' headgear and collars for a shorter neck: this puts them where this body has its head and shoulders. */
function fit(who: Name, bone: string, g: THREE.BufferGeometry) {
  g.translate(-NAMES.indexOf(who) * 3, 0, 0); if (who === 'weaver') return g; g.computeBoundingBox(); const top = g.boundingBox!.max.y;
  if (bone === 'head') return g.scale(1.0, 1.0, 1.0).translate(0, 0.42, 0); if (bone === 'chest') return g.translate(0, 0.405, 0);
  if (top > 1.13) return g.translate(0, -0.065, 0).scale(1.42, 1.36, 1.32).translate(0, 0.065, 0); return g.scale(1.08, 1, 1.08);
}
const drop: Record<Name, Role['drop']> = (() => {
  const plain = (n: string, _x: number, y: number) => /lens|charge|steel|knit|leather/.test(n) || (n === 'rubber' && y > 0.4) || n === 'brass';
  return { chief: (n, x, y, z) => plain(n, x, y) || n === 'hair', baker: (n, x, y, z) => plain(n, x, y) || (n === 'hair' && y > 1.80 && y < 3) && z < 9, sorter: (n, x, y) => plain(n, x, y) || (n === 'hair' && y > 1.80), foreman: (n, x, y) => plain(n, x, y),
    weaver: (n, _x, y) => /jar|oxygen|flame|knit|trim|brass/.test(n) || (n === 'cloth' && y > 0.9) || (n === 'leather' && y > 0.3) };
})();

export interface Player { who: Person; at: THREE.Vector3; face: number; home: 'terrace' | 'lanes'; head: number }
/** The people who have something to say. */
export async function loadCast() {
  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(file('cast.glb')), sets = new Map<string, THREE.BufferGeometry[]>(); gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((o) => { if (!(o instanceof THREE.Mesh)) return; const k = o.name.split('_').slice(0, 3).join(' '), g = o.geometry as THREE.BufferGeometry; if (!g.attributes.color) g.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(g.attributes.position.count * 4).fill(255), 4, true));
    const [who, bone] = k.split(' ') as [Name, string], id = k + (bone === 'hips' && who === 'chief' ? o.name : ''); for (const a in g.attributes) if (!/position|normal|color/.test(a)) g.deleteAttribute(a); sets.set(id, [...(sets.get(id) ?? []), g]); });
  const cast = {} as Record<Name, Player>;
  await Promise.all(NAMES.map(async (n) => {
    const wear = [...sets].filter(([k]) => k.startsWith(n + ' ')).map(([k, all]) => { const [, bone, rest] = k.split(' '), stuff = rest.replace(/chief.*/, ''); return { bone, stuff, g: fit(n, bone, mergeGeometries(all)!) }; });
    const who = new Person(n === 'weaver' ? COURIER : GUARDIAN, { drop: drop[n], dye: DYES[n], wear }); await who.load(); who.settle(); who.root.visible = false;
    cast[n] = { who, at: new THREE.Vector3(), face: 0, home: n === 'chief' ? 'terrace' : 'lanes', head: n === 'weaver' ? 0.9 : 1.84 };
  }));
  return cast;
}
export type Cast = Awaited<ReturnType<typeof loadCast>>;
