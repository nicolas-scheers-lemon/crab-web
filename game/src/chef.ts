import * as THREE from 'three';
import type { Tank } from './tank';
import type { Player } from './player';
import { Shrimp } from './shrimp';
import { lambert } from './tank';
export const CHEF = 'Chef', HEAVY = 'Heavy is the shrimp that fries the rice.';
export const RICE_START = [HEAVY, 'Heavier still when there is nothing to fry it WITH.', 'My ingredients floated off all over the castle. Look at this wok. That is just warm rice.', 'Five things: a carrot, peas, an egg, soy sauce and a spring onion.', 'Bring them to me and I will make you something worth the climb.'];
const WAITING = [[HEAVY], ['Do you hear that shouting? From the tower?', 'Somebody should help Flint. I would go, but the rice.'], ['Come back when Flint is down. I have a job for you, and I cannot think with this noise.']];
/** Before Flint has been helped. */
export const waitingLines = (talks: number) => WAITING[talks % WAITING.length];
// In the same order as FOODS
const HINTS = ['The carrot went over to the tall bricks on the right. Hop up, chop chop.', 'The peas rolled behind the castle. Peas always go where nobody looks.', 'The egg landed on a cork beside the first bubbles. Fly out of them, towards the front glass.', 'The soy sauce is balancing above the purple roof on the left. The first bubbles pass close by.', 'The spring onion drifted to a high cork on the right. Jump from the very top, and flutter.'];
export const riceHint = (missing: number[], talks: number) => [talks ? `Still ${missing.length === 1 ? 'one thing' : `${missing.length} things`} to find.` : 'No rush. The rice has been warm since Tuesday.', HINTS[missing[talks % missing.length]]];
export const RICE_COOK = ['Carrot. Peas. Egg. Soy sauce. Spring onion.', 'Stand back. This is the part I trained for.'];
const CHATS = [['You know, the recipe has one last ingredient.', 'Shrimp.', '...', 'Why are you backing away? I meant ME. I put a little of myself into every dish.', '...That came out wrong too.'], [HEAVY], ['The hat suits you. Mine is taller, of course.'], ['Flint had three bowls. Nobody has told Clay.'], ['The secret is a very hot wok.', 'The other secret is how the fire stays lit down here.']];
export const riceChat = (talks: number) => CHATS[talks % CHATS.length];
const GRAINS = 26, PLAIN = [0xffffff, 0xfff3c4], FULL = [0xffffff, 0xff8a2a, 0xffffff, 0xffc22e, 0xfff3c4, 0x7fd45a];
/** The tall white hat. Sits on any shrimp. */
export function chefHat() {
  const hat = new THREE.Group(), white = lambert(0xffffff, { emissive: 0x4a4a52 }); hat.position.set(0, 2, .03); hat.rotation.z = -.1;
  const mesh = (g: THREE.BufferGeometry, y: number, a = 0, d = 0) => { const o = new THREE.Mesh(g, white); o.position.set(Math.sin(a) * d, y, Math.cos(a) * d); o.castShadow = true; hat.add(o); };
  mesh(new THREE.CylinderGeometry(.33, .29, .42, 8), .12); for (let i = 0; i < 5; i++) mesh(new THREE.IcosahedronGeometry(.27, 0), .47, i * 1.257, .24); mesh(new THREE.IcosahedronGeometry(.31, 0), .62); return hat;
}
/** A blue shrimp in a chef's hat, forever frying rice. */
export class Chef {
  root = new THREE.Group(); pos = new THREE.Vector3(); state = 'out' as const; talking = false; news = false;
  private marker = new THREE.Group(); private bowl = new THREE.Group(); private party = 0; private shrimp = new Shrimp(0x2f7df0); private wok = new THREE.Group(); private at = new THREE.Vector3(); private flames: THREE.Mesh[] = []; private rice: THREE.InstancedMesh; private clock = 0;
  private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private E = new THREE.Euler(); private S = new THREE.Vector3(1, 1, 1); private v = new THREE.Vector3();
  // The shrimp model is animated from a player's movement, so give it one that stands still
  private still = { vel: new THREE.Vector3(), move: 'ground', moveTime: 1, yaw: 0, crouching: false };
  constructor(tank: Tank, x: number, z: number, wokX: number, wokZ: number) {
    const ground = (a: number, b: number) => tank.groundBelow(this.v.set(a, 5, b), 10)?.y ?? 0; this.pos.set(x, ground(x, z), z); this.at.set(wokX, ground(wokX, wokZ), wokZ); this.still.yaw = Math.atan2(wokX - x, wokZ - z);
    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D, px = 0, py = 0, pz = 0) => { const o = new THREE.Mesh(g, m); o.position.set(px, py, pz); o.castShadow = true; into.add(o); return o; };
    const white = lambert(0xffffff, { emissive: 0x4a4a52 }), iron = lambert(0x2c2f3a, { side: THREE.DoubleSide }); this.shrimp.wear(chefHat());
    this.shrimp.root.position.copy(this.pos); this.root.add(this.shrimp.root);
    const stove = new THREE.Group(); stove.position.copy(this.at); this.root.add(stove); for (let i = 0; i < 5; i++) mesh(new THREE.IcosahedronGeometry(.32, 0), lambert(0x6a6f86), stove, Math.sin(i * 1.257) * .75, .12, Math.cos(i * 1.257) * .75);
    for (let i = 0; i < 5; i++) { const f = mesh(new THREE.ConeGeometry(.2, .75, 4).translate(0, .37, 0), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffd23a : 0xff7a2a, fog: false }), stove, Math.sin(i * 1.257) * .32, .1, Math.cos(i * 1.257) * .32); f.castShadow = false; this.flames.push(f); }
    this.wok.position.y = .95; stove.add(this.wok); mesh(new THREE.LatheGeometry([[0, 0], [.5, .06], [.85, .28], [1.05, .55]].map(p => new THREE.Vector2(p[0], p[1])), 9), iron, this.wok);
    const handle = mesh(new THREE.BoxGeometry(.16, .12, 1), lambert(0xa8693c), this.wok, 0, .55, -1.45); handle.rotation.x = .15; this.wok.rotation.order = 'YXZ'; this.wok.rotation.y = this.still.yaw; // handle towards the chef
    this.rice = new THREE.InstancedMesh(new THREE.OctahedronGeometry(.085, 0).scale(1, .6, .6), white, GRAINS); this.rice.frustumCulled = false; this.wok.add(this.rice);
    // The finished dish, on a stone next to the chef
    const bx = x + 1.6, bz = z + 1.5; this.bowl.position.set(bx, ground(bx, bz), bz); this.root.add(this.bowl); mesh(new THREE.CylinderGeometry(.75, .9, .7, 7), lambert(0x6a6f86), this.bowl, 0, .3);
    mesh(new THREE.LatheGeometry([[0, 0], [.35, 0], [.62, .22], [.72, .5]].map(p => new THREE.Vector2(p[0], p[1])), 9), lambert(0xe8352c, { side: THREE.DoubleSide }), this.bowl, 0, .66); mesh(new THREE.IcosahedronGeometry(.62, 1).scale(1, .55, 1), lambert(0xfff3d0), this.bowl, 0, 1.12);
    for (let i = 0; i < 11; i++) { const a = i * 2.4, d = .1 + i * .042; mesh(new THREE.IcosahedronGeometry(.09, 0), lambert([0xff8a2a, 0x7fd45a, 0xffc22e][i % 3]), this.bowl, Math.sin(a) * d, 1.46 - d * d * .7, Math.cos(a) * d); }
    const yellow = new THREE.MeshBasicMaterial({ color: 0xffe23a, fog: false }); this.marker.add(new THREE.Mesh(new THREE.CylinderGeometry(.2, .1, .75, 5).translate(0, .55, 0), yellow), new THREE.Mesh(new THREE.IcosahedronGeometry(.13, 0), yellow)); this.root.add(this.marker); this.serve(false);
  }
  /** Plain rice while things are missing. Once served, the full dish, and a bowl of it. */
  serve(ready: boolean) { const c = ready ? FULL : PLAIN; for (let i = 0; i < GRAINS; i++) this.rice.setColorAt(i, new THREE.Color(c[i % c.length])); this.rice.instanceColor!.needsUpdate = true; this.bowl.visible = ready; }
  /** One enormous toss of the wok. */
  cook() { this.serve(true); this.party = 3; }
  get wokTop() { return this.at.clone().setY(this.at.y + 2); }
  push(p: THREE.Vector3) {
    if (p.y > this.pos.y + 2.2) return; for (const [c, min] of [[this.pos, 1.1], [this.at, 1.6], [this.bowl.position, 1.3]] as const) { if (c === this.bowl.position && !this.bowl.visible) continue; const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz); if (d < min && d > 1e-3) { p.x += dx * (min - d) / d; p.z += dz * (min - d) / d; } }
  }
  update(dt: number, player: THREE.Vector3) {
    this.clock += dt; this.party = Math.max(0, this.party - dt); this.marker.visible = this.news && !this.talking; this.marker.position.copy(this.pos).y += 3.3 + Math.sin(this.clock * 4) * .15; const wild = 1 + Math.min(1, this.party) * 2.2, t = this.clock, look = this.talking ? player : this.at, want = Math.atan2(look.x - this.pos.x, look.z - this.pos.z) - this.still.yaw;
    this.still.yaw += Math.atan2(Math.sin(want), Math.cos(want)) * (1 - Math.exp(-7 * dt)); this.shrimp.update(dt, this.still as unknown as Player);
    this.flames.forEach((f, i) => f.scale.set(1, .75 + .35 * Math.sin(t * 13 + i * 2.1), 1));
    const beat = t * .85 % 1, toss = Math.max(0, Math.sin(beat * Math.PI * 2)); this.wok.rotation.x = -.22 * toss; this.wok.position.y = .95 + .14 * toss;
    for (let i = 0; i < GRAINS; i++) { const a = i * 2.4, r = .12 + (i % 7) * .09, k = Math.max(0, Math.min(1, (beat - .12 - (i % 5) * .03) / .6)), h = Math.sin(k * Math.PI) * (.7 + (i % 4) * .28) * wild; this.rice.setMatrixAt(i, this.M.compose(this.v.set(Math.sin(a) * r, .22 + r * .25 + h, Math.cos(a) * r - h * .12), this.Q.setFromEuler(this.E.set(a + k * 9, a, k * 6)), this.S)); }
    this.rice.instanceMatrix.needsUpdate = true;
  }
}
