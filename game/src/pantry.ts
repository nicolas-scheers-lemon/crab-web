import * as THREE from 'three';
import { lambert } from './tank';
import { time } from './world';
export const FOODS = ['carrot', 'peas', 'egg', 'soy sauce', 'spring onion'];
// In the same order. The last three need bubbles to reach
const SPOTS = [[24, 6.3, 3], [8, 1.9, -17], [-16.6, 13.9, 5], [-6, 17.7, 2], [23.6, 29.4, 3]];
/** The chef's missing ingredients, floating around the castle while the chef is waiting for them. */
export class Pantry {
  group = new THREE.Group(); items: { root: THREE.Group; base: THREE.Vector3; taken: boolean }[] = []; wanted = false;
  constructor() {
    const orange = lambert(0xff8a2a, { emissive: 0x4a1c00 }), green = lambert(0x58c948, { emissive: 0x0f3a0c }), pea = lambert(0x9be85a, { emissive: 0x1f4a0c }), white = lambert(0xfff8ea, { emissive: 0x4a463c }), yolk = lambert(0xffc22e, { emissive: 0x5a3400 }), brown = lambert(0x5a2a1c, { emissive: 0x1c0805 }), red = lambert(0xe8352c, { emissive: 0x3c0805 });
    SPOTS.forEach(([x, y, z], i) => {
      const root = new THREE.Group(), lean = new THREE.Group(); root.add(lean); root.position.set(x, y, z); this.group.add(root); this.items.push({ root, base: root.position.clone(), taken: false });
      const add = (g: THREE.BufferGeometry, m: THREE.Material, px = 0, py = 0, pz = 0) => { const o = new THREE.Mesh(g, m); o.position.set(px, py, pz); o.castShadow = true; lean.add(o); return o; };
      if (i === 0) { add(new THREE.ConeGeometry(.42, 1.7, 7).rotateX(Math.PI), orange, 0, -.2); for (let k = 0; k < 4; k++) { const l = add(new THREE.ConeGeometry(.12, .8, 4).translate(0, .4, 0), green, 0, .6); l.rotation.set(Math.cos(k * 1.57) * .4, 0, Math.sin(k * 1.57) * .4); } lean.rotation.z = .45; }
      if (i === 1) { add(new THREE.OctahedronGeometry(1, 1).scale(1.15, .42, .34), green, 0, -.12, -.1); for (let k = -2; k < 3; k++) add(new THREE.IcosahedronGeometry(k ? .25 - Math.abs(k) * .02 : .28, 0), pea, k * .39, .08 - Math.abs(k) * .03, .14); lean.rotation.z = .25; }
      if (i === 2) { const g = new THREE.IcosahedronGeometry(.72, 1), P = g.attributes.position; for (let k = 0; k < P.count; k++) { const h = P.getY(k); P.setXYZ(k, P.getX(k) * (1 - h * .22), h * 1.25, P.getZ(k) * (1 - h * .22)); } g.computeVertexNormals(); add(g, white); for (let k = 0; k < 6; k++) { const a = k * 2.4, h = -.45 + k * .19, r = .7 * Math.sqrt(Math.max(.1, 1 - (h / .9) ** 2)) * (1 - h * .2); add(new THREE.IcosahedronGeometry(.1, 0), yolk, Math.sin(a) * r, h, Math.cos(a) * r); } lean.rotation.z = -.2; }
      if (i === 3) { add(new THREE.CylinderGeometry(.42, .5, 1, 7), brown, 0, -.35); add(new THREE.CylinderGeometry(.16, .42, .45, 7), brown, 0, .37); add(new THREE.CylinderGeometry(.2, .2, .32, 7), red, 0, .74); add(new THREE.CylinderGeometry(.49, .52, .45, 7), white, 0, -.35); lean.rotation.z = -.25; }
      if (i === 4) { for (let k = 0; k < 3; k++) { const s = (k - 1) * .3; const w = add(new THREE.CylinderGeometry(.13, .17, .7, 5), white, s, -.65); w.rotation.z = -s * .4; for (const b of [-1, 1]) { const l = add(new THREE.ConeGeometry(.12, 1.5, 4).translate(0, .75, 0), green, s, -.35); l.rotation.z = -s * .8 + b * .14; } } add(new THREE.CylinderGeometry(.5, .5, .16, 7).scale(1, 1, .45), red, 0, -.45); lean.rotation.z = .3; }
      root.visible = false;
    });
  }
  get found() { return this.items.filter(f => f.taken).length; }
  get missing() { return this.items.flatMap((f, i) => f.taken ? [] : [i]); }
  /** Returns which ingredient was just picked up, or -1. */
  touch(chest: THREE.Vector3) { if (!this.wanted) return -1; const i = this.items.findIndex(f => !f.taken && f.base.distanceToSquared(chest) < 3.4); if (i >= 0) this.items[i].taken = true; return i; }
  update() { this.items.forEach((f, i) => { f.root.visible = this.wanted && !f.taken; f.root.rotation.y = time.value * 1.6 + i; f.root.position.y = f.base.y + Math.sin(time.value * 2.2 + i) * .16; }); }
}
