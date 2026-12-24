import * as THREE from 'three';
import { lambert } from './tank';
export const CAPTAIN = 'Captain Olive';
export const CAPTAIN_HELLO = ['Halt! Permission to come aboard...', '...granted. You are already aboard.', 'Captain Olive, of the good ship Unsinkable.', 'Before you ask: she has NOT sunk. She is parked. Very low.', 'Eight arms and only one wheel. You can imagine the arguments.'];
const CHATS = [['The frog upstairs wanted to be my first mate.', 'He asked to bring his cousins. We do not have the parking.'], ['A captain goes down with the ship.', 'Nobody tells you what to do AFTER that. I have taken up knitting. Eight socks at a time.'], ['That treasure chest is ours. It used to be full of gold.', 'Now it is full of bubbles. Much easier to carry.'], ['Steady as she goes!', 'She has been very steady. Eleven years now.'], ['You bounce on the jellyfish? Those are my lookouts.', 'They have never once looked out.']];
export const captainChat = (n: number) => CHATS[n % CHATS.length];
const turn = (a: number, b: number, k: number) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
/** An octopus at the wheel of the wreck. Everything is built in the ship's own tilted frame. */
export class Captain {
  root = new THREE.Group(); pos = new THREE.Vector3(); state = 'out' as const; talking = false; news = false; /** Set while the first mate shouts orders: which way the wheel goes. */ helm: number | null = null;
  private me = new THREE.Group(); private head = new THREE.Group(); private wheel = new THREE.Group(); private wheelAt = new THREE.Vector3(); private arms: THREE.Group[][] = []; private lids: THREE.Mesh; private marker = new THREE.Group(); private flame: THREE.Mesh;
  private yaw = Math.PI / 2; private clock = 0; private v = new THREE.Vector3();
  constructor(deck: THREE.Matrix4, x: number, y: number, z: number) {
    deck.decompose(this.root.position, this.root.quaternion, this.root.scale); this.me.position.set(x, y, z); this.root.add(this.me); this.me.add(this.head, this.marker); this.pos.set(x, y, z).applyMatrix4(deck); this.wheelAt.set(x + 2.5, y, z).applyMatrix4(deck);
    const skin = lambert(0xb45ae0, { emissive: 0x2e0f44 }), pale = lambert(0xf3c6f5, { emissive: 0x4a2c4e }), navy = lambert(0x27336e, { emissive: 0x0c1230 }), gold = lambert(0xffce3a, { emissive: 0x6a4400 }), wood = lambert(0xa86a3e, { emissive: 0x24120a }), white = new THREE.MeshBasicMaterial({ color: 0xffffff }), black = new THREE.MeshBasicMaterial({ color: 0x08080a });
    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D, px = 0, py = 0, pz = 0) => { const o = new THREE.Mesh(g, m); o.position.set(px, py, pz); o.castShadow = true; into.add(o); return o; };
    // Big soft head, sitting on a ring of arms
    mesh(new THREE.IcosahedronGeometry(1, 1).scale(1.02, 1.15, 1), skin, this.head, 0, 2, -.12); mesh(new THREE.IcosahedronGeometry(.8, 1).scale(1.05, .8, 1), skin, this.head, 0, 1, .02);
    for (const [px, py, pz, r] of [[.6, 2.5, -.65, .2], [-.5, 2.2, -.95, .25], [.1, 1.7, -1.05, .18]]) mesh(new THREE.IcosahedronGeometry(r, 0), pale, this.head, px, py, pz);
    // One good eye, one eyepatch, and a small surprised mouth
    mesh(new THREE.IcosahedronGeometry(.3, 1), white, this.head, .4, 1.85, .78); mesh(new THREE.IcosahedronGeometry(.17, 1).scale(1, 1.15, .8), black, this.head, .43, 1.85, .99); this.lids = mesh(new THREE.IcosahedronGeometry(.33, 1), skin, this.head, .4, 1.86, .8); this.lids.visible = false;
    mesh(new THREE.CylinderGeometry(.3, .3, .1, 7).rotateX(Math.PI / 2), black, this.head, -.4, 1.85, .93).rotation.y = -.35; mesh(new THREE.TorusGeometry(1.03, .045, 4, 12), black, this.head, 0, 2.02, -.1).rotation.set(Math.PI / 2, .22, 0); mesh(new THREE.CylinderGeometry(.13, .1, .18, 6).rotateX(Math.PI / 2), pale, this.head, 0, 1.28, .84);
    // Two-cornered hat with a gold edge
    const hat = new THREE.Group(); hat.position.set(0, 2.85, -.1); hat.rotation.z = .12; this.head.add(hat); const brim = new THREE.Shape(); brim.moveTo(-1.35, .1); brim.lineTo(-.7, .75); brim.lineTo(0, 1.05); brim.lineTo(.7, .75); brim.lineTo(1.35, .1); brim.lineTo(.6, -.12); brim.lineTo(-.6, -.12); brim.closePath();
    mesh(new THREE.ExtrudeGeometry(brim, { depth: .5, bevelEnabled: false }).translate(0, 0, -.25), navy, hat); mesh(new THREE.ExtrudeGeometry(brim, { depth: .42, bevelEnabled: false }).translate(0, 0, -.21).scale(1.08, 1.1, 1), gold, hat); mesh(new THREE.OctahedronGeometry(.2, 0).scale(1, 1, .5), gold, hat, 0, .45, .3);
    for (let i = 0; i < 8; i++) {
      const base = new THREE.Group(), a = (i + .5) / 8 * 6.2832, chain: THREE.Group[] = []; base.rotation.y = a; base.position.set(Math.sin(a) * .45, .72, Math.cos(a) * .45); this.me.add(base); let into: THREE.Object3D = base;
      for (let k = 0; k < 4; k++) { const j = new THREE.Group(); j.position.y = k ? .58 : 0; into.add(j); into = j; chain.push(j); mesh(new THREE.CylinderGeometry(.24 - k * .055, .3 - k * .055, .64, 5).translate(0, .29, 0), skin, j); mesh(new THREE.BoxGeometry(.2 - k * .035, .4, .06), pale, j, 0, .3, -.23 + k * .05); } this.arms.push(chain);
    }
    // The ship's wheel, still being steered
    const post = new THREE.Group(); post.position.set(x + 2.5, y, z); post.rotation.y = Math.PI / 2; this.root.add(post); mesh(new THREE.BoxGeometry(.4, 1.7, .4), wood, post, 0, .85, .15); this.wheel.position.set(0, 1.75, -.15); post.add(this.wheel); mesh(new THREE.TorusGeometry(.75, .1, 5, 10), wood, this.wheel); mesh(new THREE.CylinderGeometry(.2, .2, .25, 6).rotateX(Math.PI / 2), gold, this.wheel); for (let i = 0; i < 4; i++) mesh(new THREE.BoxGeometry(.1, 2.2, .1), wood, this.wheel).rotation.z = i * Math.PI / 4;
    // A lantern, so somebody is clearly home
    const lamp = new THREE.Group(); lamp.position.set(x + .6, y, z - 2.6); this.root.add(lamp); mesh(new THREE.CylinderGeometry(.08, .1, 3.4, 5), wood, lamp, 0, 1.7); mesh(new THREE.CylinderGeometry(.34, .34, .1, 6), navy, lamp, 0, 3.4); mesh(new THREE.ConeGeometry(.42, .35, 6), navy, lamp, 0, 4.3); this.flame = mesh(new THREE.OctahedronGeometry(.36, 0).scale(.8, 1.1, .8), new THREE.MeshBasicMaterial({ color: 0xffd76a, fog: false }), lamp, 0, 3.8); this.flame.castShadow = false;
    const light = new THREE.PointLight(0xffb85a, 5, 11); light.position.y = 3.8; lamp.add(light);
    const yellow = new THREE.MeshBasicMaterial({ color: 0xffe23a, fog: false }); this.marker.add(new THREE.Mesh(new THREE.CylinderGeometry(.2, .1, .75, 5).translate(0, .55, 0), yellow), new THREE.Mesh(new THREE.IcosahedronGeometry(.13, 0), yellow));
  }
  push(p: THREE.Vector3) { if (p.y > this.pos.y + 3 || p.y < this.pos.y - 2.6) return; for (const [c, r] of [[this.pos, 1.75], [this.wheelAt, 1]] as const) { const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz); if (d < r && d > 1e-3) { p.x += dx * (r - d) / d; p.z += dz * (r - d) / d; } } }
  update(dt: number, player: THREE.Vector3) {
    this.clock += dt; const t = this.clock, near = this.talking || this.helm === null && this.pos.distanceTo(player) < 7; this.root.worldToLocal(this.v.copy(player)).sub(this.me.position);
    this.yaw = turn(this.yaw, near ? Math.atan2(this.v.x, this.v.z) : Math.PI / 2, 1 - Math.exp(-4 * dt)); this.me.rotation.y = this.yaw; const steer = this.helm !== null ? this.helm * 2.4 : near ? 0 : Math.sin(t * .8); this.wheel.rotation.z += (steer * .9 - this.wheel.rotation.z) * (1 - Math.exp(-3 * dt));
    const breath = Math.sin(t * 1.8) * .035 + (this.talking ? Math.sin(t * 10) * .02 : 0); this.head.scale.set(1 - breath * .6, 1 + breath, 1 - breath * .6); this.head.rotation.z = Math.sin(t * .9) * .05; this.lids.visible = t % 4.3 < .13; this.flame.scale.setScalar(1 + Math.sin(t * 9) * .06);
    this.arms.forEach((c, i) => {
      const front = i === 0 || i === 7, up = front ? (near ? (this.talking ? 1 : .35) : 1) : 0, w = Math.sin(t * 1.4 + i * .9); // the two front arms hold the wheel, or wave about while talking
      const rest = [2.05 + w * .06, -.42 + w * .1, -.45 + w * .14, -.75 + w * .25], busy = near ? [1 + Math.sin(t * 6 + i) * .25, -.5, -.4 + Math.sin(t * 6 + i + 1) * .3, -.5] : [1.05 + steer * (i ? .2 : -.2), .1, .1, .2]; c.forEach((j, k) => { j.rotation.x += (rest[k] + (busy[k] - rest[k]) * up - j.rotation.x) * (1 - Math.exp(-8 * dt)); });
    });
    this.marker.visible = this.news && !this.talking; this.marker.position.y = 4.3 + Math.sin(t * 4) * .15;
  }
}
