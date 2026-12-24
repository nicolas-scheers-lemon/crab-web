import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { MeshBVH } from 'three-mesh-bvh';
import { SeeThrough } from './seethrough';
export const lambert = (color: number, o: THREE.MeshLambertMaterialParameters = {}) => new THREE.MeshLambertMaterial({ color, flatShading: true, ...o });
const UP = new THREE.Vector3(0, 1, 0);

/** The end of a hose that leads to another tank. `dir` points out of the opening, `base` is the middle of the closed end. */
export class Hose {
  open = true; private cap: THREE.Mesh; private v = new THREE.Vector3(); private side: THREE.Vector3;
  geometry: THREE.BufferGeometry; group = new THREE.Group();
  constructor(public base: THREE.Vector3, public dir: THREE.Vector3, color: number) {
    this.side = new THREE.Vector3(dir.z, 0, -dir.x);
    const pts = [[0, -.3], [2.9, -.3], [2.9, 5.6], [3.3, 5.6], [3.3, 7], [2.4, 7], [2.4, .2], [0, .2]].map(p => new THREE.Vector2(p[0], p[1])), q = new THREE.Quaternion().setFromUnitVectors(UP, dir);
    this.geometry = new THREE.LatheGeometry(pts, 10).applyQuaternion(q).translate(base.x, base.y, base.z);
    const m = new THREE.Mesh(this.geometry, lambert(color, { side: THREE.DoubleSide })); m.castShadow = m.receiveShadow = true;
    const dark = new THREE.Mesh(new THREE.CircleGeometry(2.38, 10), new THREE.MeshBasicMaterial({ color: 0x0c1a24, side: THREE.DoubleSide, fog: false })); dark.position.copy(base).addScaledVector(dir, 1.2); dark.lookAt(this.v.copy(dark.position).add(dir));
    this.cap = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, .5, 10), lambert(0xe2533f)); this.cap.quaternion.copy(q); this.cap.position.copy(base).addScaledVector(dir, 6.5); this.cap.visible = false;
    const knob = new THREE.Mesh(new THREE.BoxGeometry(2.6, .5, .6), lambert(0xb53a2c)); knob.position.y = .4; this.cap.add(knob); this.group.add(m, dark, this.cap);
  }
  setOpen(open: boolean) { this.open = open; this.cap.visible = !open; }
  /** Where a traveller steps out. */
  exit(into: THREE.Vector3) { return into.copy(this.base).addScaledVector(this.dir, 9.5).setY(this.base.y + .1); }
  /** Keeps the shrimp out while capped, and reports when it has gone in. */
  check(p: THREE.Vector3) {
    this.v.subVectors(p, this.base); const along = this.v.dot(this.dir), across = Math.abs(this.v.dot(this.side)); if (across > 2.4 || along < 0 || along > 7.3 || p.y > this.base.y + 2 || p.y < this.base.y - 5) return false;
    if (!this.open) { p.addScaledVector(this.dir, 7.3 - along); return false; } return along < 3.6;
  }
}

/** Shared by every tank: scenery you can stand on, and questions about it. */
export abstract class Tank {
  seeThrough = new SeeThrough(); group = new THREE.Group(); solid!: MeshBVH; leaves!: MeshBVH;
  limit = 45; reach: [number, number] = [22, 125]; // how far from the middle still counts as inside, and where the water starts to hide things
  abstract waterY: number; abstract spawn: THREE.Vector3; abstract spawnYaw: number; abstract hose: Hose;
  abstract colors: { sky: THREE.Color; ground: THREE.Color; sun: THREE.Color; fog: THREE.Color; back: THREE.Color }; abstract bubbles: THREE.Vector3[];
  protected water!: THREE.MeshBasicMaterial; protected solids: THREE.BufferGeometry[] = []; protected leafs: THREE.BufferGeometry[] = [];
  private ray = new THREE.Ray(); private clears: { m: THREE.MeshBasicMaterial; day: THREE.Color }[] = []; private tint = new THREE.Color(); private dusk = new THREE.Color(0x14506a);
  protected clear(color: number, opacity: number, side: THREE.Side) { const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side, depthWrite: false, fog: false }); this.clears.push({ m, day: m.color.clone() }); return m; }
  protected mesh(g: THREE.BufferGeometry, m: THREE.Material, into?: THREE.BufferGeometry[]) { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; this.group.add(o); into?.push(g); return o; }
  /** `leaves` are solid too, but the camera looks past them. */
  protected bake() {
    const one = (list: THREE.BufferGeometry[]) => new MeshBVH(mergeGeometries(list.map(g => { const q = g.index ? g.toNonIndexed() : g.clone(); for (const k of Object.keys(q.attributes)) if (k !== 'position') q.deleteAttribute(k); return q; })));
    this.solid = one(this.solids); this.leaves = one(this.leafs);
  }
  /** Water and glass for a box-shaped tank. */
  protected boxWater(glass: THREE.BufferGeometry, W: number, D: number, TOP: number, low: number, high: number) {
    const g = new THREE.BoxGeometry(W * 2 - .3, this.waterY - .3, D * 2 - .3).translate(0, this.waterY / 2, 0), col: number[] = [], P = g.attributes.position, a = new THREE.Color(low), b = new THREE.Color(high), k = new THREE.Color();
    for (let i = 0; i < P.count; i++) { k.lerpColors(a, b, P.getY(i) / this.waterY); col.push(k.r, k.g, k.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    this.water = this.clear(0xffffff, .5, THREE.DoubleSide); this.water.vertexColors = true; const add = (q: THREE.BufferGeometry, m: THREE.Material, o: number) => { const x = new THREE.Mesh(q, m); x.renderOrder = o; this.group.add(x); };
    add(g, this.water, 2); add(glass, this.clear(0xeafcff, .1, THREE.DoubleSide), 3); const edge = this.clear(0xf4ffff, .5, THREE.FrontSide);
    for (const x of [-W, W]) for (const z of [-D, D]) add(new THREE.BoxGeometry(.5, TOP + 3.5, .5).translate(x, TOP / 2 - 1.7, z), edge, 4); for (const z of [-D, D]) add(new THREE.BoxGeometry(W * 2, .5, .5).translate(0, TOP, z), edge, 4); for (const x of [-W, W]) add(new THREE.BoxGeometry(.5, .5, D * 2).translate(x, TOP, 0), edge, 4);
  }
  setNight(k: number) { for (const c of this.clears) c.m.color.copy(c.day).lerp(this.tint.copy(c.day).multiply(this.dusk), k); }
  /** From outside you look through two layers of water, so each has to be thinner. */
  setInside(k: number) { this.water.opacity = .27 + .2 * k; }
  /** The bubble column at this point, if there is one. */
  lift(_p: THREE.Vector3): { x: number; z: number; top: number } | null { return null; }
  /** True when something springy is right under these feet. */
  bounce(_p: THREE.Vector3) { return false; }
  groundBelow(from: THREE.Vector3, max: number, leaves = true) {
    this.ray.origin.copy(from); this.ray.direction.set(0, -1, 0);
    const a = this.solid.raycastFirst(this.ray, THREE.DoubleSide), b = leaves ? this.leaves.raycastFirst(this.ray, THREE.DoubleSide) : null;
    const h = a && b ? (a.distance < b.distance ? a : b) : a || b;
    return h && h.distance <= max ? { y: h.point.y, normalY: Math.abs(h.face!.normal.y), normal: h.face!.normal } : null;
  }
  rayDistance(from: THREE.Vector3, dir: THREE.Vector3, max: number) {
    this.ray.origin.copy(from); this.ray.direction.copy(dir);
    const h = this.solid.raycastFirst(this.ray, THREE.DoubleSide); return h ? Math.min(max, h.distance) : max;
  }
}
