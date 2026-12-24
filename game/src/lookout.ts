import * as THREE from 'three';
import { lambert } from './tank';
import type { Jelly } from './reef';
/** Captain Olive's race: up the jellyfish, one by one, to the bell on the surface. */
export const LOOK_START = ['You bounce well. For somebody without a single sucker.', 'I need a lookout. The jellyfish have the job, but they have never once looked out.', 'There is a buoy on the surface with a bell on it. Bounce on every jellyfish on the way up, and ring that bell.', 'And no touching the ground on the way! A lookout who stands on the bottom is just a passer-by.'];
const HINTS = [['Every jellyfish, from the bottom up. The golden one is next.', 'Hold jump as you bounce and you go a lot higher.'], ['Touch the ground and you start again at the first jellyfish.', 'Falling onto a jellyfish does not count. That is called a manoeuvre.']];
export const lookHint = (n: number) => HINTS[n % HINTS.length];
export const LOOK_DONE = ['I heard the bell! What did you see? Land? Pirates?', '...A living room.', 'With a sofa? Good heavens. We are further off course than I thought.', 'Lookout first class! Take my spare hat. I have eight arms, but I only ever needed the one head.'];
export const BUOY = new THREE.Vector3(17.5, 61.2, 27.5);
const part = (g: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; into.add(o); return o; };
export class Lookout {
  group = new THREE.Group(); on = false; /** Jellyfish done. */ n = 0; private looks: { m: THREE.MeshBasicMaterial; color: THREE.Color }[];
  onJelly: (n: number, at: THREE.Vector3) => void = () => {}; onFall: () => void = () => {}; onBell: () => void = () => {};
  private buoy = new THREE.Group(); private bell = new THREE.Group(); private swing = 0; private clock = 0; private near = false; private white = new THREE.Color(0xffffff);
  constructor(private stair: Jelly[]) {
    this.looks = stair.map(j => { const m = j.bell.material as THREE.MeshBasicMaterial; return { m, color: m.color.clone() }; });
    const red = lambert(0xe8402a, { emissive: 0x4a0f08 }), white = lambert(0xffffff, { emissive: 0x555555 }), gold = lambert(0xffce3a, { emissive: 0x7a5000 }), iron = lambert(0x4a5068);
    this.buoy.position.copy(BUOY); this.group.add(this.buoy); part(new THREE.CylinderGeometry(1.5, 1.1, .9, 9), red, this.buoy); part(new THREE.CylinderGeometry(1.55, 1.55, .25, 9), white, this.buoy, 0, .1); for (const s of [-1, 1]) part(new THREE.CylinderGeometry(.08, .1, 3, 5), iron, this.buoy, s * .9, 1.9).rotation.z = s * .22;
    part(new THREE.CylinderGeometry(.08, .08, 1.4, 5).rotateZ(Math.PI / 2), iron, this.buoy, 0, 3.3); part(new THREE.IcosahedronGeometry(.25, 0), red, this.buoy, 0, 3.6); this.bell.position.y = 3.25; this.buoy.add(this.bell);
    part(new THREE.LatheGeometry([[.12, 0], [.36, -.15], [.42, -.7], [.68, -1.1]].map(p => new THREE.Vector2(p[0], p[1])), 8), lambert(0xffce3a, { emissive: 0x7a5000, side: THREE.DoubleSide }), this.bell); part(new THREE.IcosahedronGeometry(.16, 0), gold, this.bell, 0, -1.15);
  }
  begin() { this.on = true; this.n = 0; this.show(); }
  end() { this.on = false; this.show(); }
  get total() { return this.stair.length; }
  /** The next one turns gold and shines through the murk; the ones you have done fade. */
  private show() { this.looks.forEach(({ m, color }, i) => { const next = this.on && i === this.n; m.color.copy(color); if (next) m.color.setHex(0xffd23a); m.opacity = next ? 1 : this.on && i < this.n ? .35 : .78; if (m.fog === next) { m.fog = !next; m.needsUpdate = true; } }); }
  /** Somebody bounced on this one. */
  bounced(j: Jelly) { if (!this.on || j !== this.stair[this.n]) return; this.n++; this.show(); this.onJelly(this.n, j.root.position); }
  /** Movement-rate step. `held` while talking or travelling. */
  step(chest: THREE.Vector3, grounded: boolean, held: boolean) {
    const at = Math.hypot(chest.x - BUOY.x, chest.z - BUOY.z) < 2.9 && Math.abs(chest.y - BUOY.y - .8) < 3.2; if (at && !this.near) { this.swing = 1; this.onBell(); } this.near = at; if (!this.on || held) return;
    if (this.n && grounded) { this.n = 0; this.show(); return this.onFall(); }
  }
  update(dt: number) {
    this.clock += dt; const t = this.clock; this.swing = Math.max(0, this.swing - dt * .45); this.bell.rotation.z = Math.sin(t * 9) * this.swing * .8 + Math.sin(t * 1.1) * .06; this.buoy.position.y = BUOY.y + Math.sin(t * 1.2) * .15; this.buoy.rotation.set(Math.sin(t * .9) * .06, 0, Math.cos(t * .7) * .07);
    if (this.on && this.stair[this.n]) this.looks[this.n].m.color.setHex(0xffd23a).lerp(this.white, .15 + Math.sin(t * 6) * .15);
  }
}
/** A small copy of the captain's hat. */
export function bicorn() {
  const hat = new THREE.Group(), navy = lambert(0x27336e, { emissive: 0x0c1230 }), gold = lambert(0xffce3a, { emissive: 0x6a4400 }), s = new THREE.Shape(); s.moveTo(-.85, .05); s.lineTo(-.45, .5); s.lineTo(0, .7); s.lineTo(.45, .5); s.lineTo(.85, .05); s.lineTo(.38, -.1); s.lineTo(-.38, -.1); s.closePath();
  part(new THREE.ExtrudeGeometry(s, { depth: .5, bevelEnabled: false }).translate(0, 0, -.25), navy, hat); part(new THREE.ExtrudeGeometry(s, { depth: .42, bevelEnabled: false }).translate(0, 0, -.21).scale(1.09, 1.1, 1), gold, hat); part(new THREE.OctahedronGeometry(.14, 0).scale(1, 1, .5), gold, hat, 0, .3, .28); hat.position.set(0, 2.02, .02); hat.rotation.z = .08; return hat;
}
