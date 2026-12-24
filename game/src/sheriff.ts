import * as THREE from 'three';
import { lambert, type Tank } from './tank';
import { Shrimp } from './shrimp';
import type { Player } from './player';
export const SHERIFF = 'Sheriff Snaps';
export const helloLines = (need: number) => ['Hold it right there, stranger.', 'Sheriff Snaps. Fastest claw in the deep. Also the only claw in the deep.', 'When I snap it, out comes a bubble nearly as hot as the sun. True story. Look it up.', 'I need a deputy, and you have an honest rostrum. So: sand dollars. I throw them, you pop them.',
  'They\'re like clay pigeons. Do not tell your friend Clay.', 'Here, borrow my spare claw. Everybody should have a spare claw.', `${need} points and the badge is yours. Gold ones count for three. And do NOT pop the tourists.`];
const AGAIN = ['Claws up, stranger. Let\'s go again.', 'The sand dollars have been talking about you. Go on.', 'Breathe out. Well, bubble out. Then snap.'];
export const againLines = (n: number, need: number) => [`${AGAIN[n % AGAIN.length]} ${need} points.`];
const CHATS = [['My brother is a wanted criminal. Citizen Snips.', 'Fishing nets. Anchor ropes. The ribbon at a grand opening, before the mayor got there.', 'I have arrested him nine times. He keeps cutting his sentence short.'], ['Deputy! All quiet in the deep.', 'It is always quiet. Sound barely gets a word in, down here.'], ['I asked the captain to surrender once.', 'Eight arms went up. Took all afternoon to count them.'], ['This tank ain\'t big enough for the two of us.', 'I measured it. It is, actually. Loads of room.'], ['Been snapping since I was a larva.', 'My mother could never wear earmuffs. No ears.']];
const CAUGHT = ['My brother is in the pot. Ten times now.', 'He keeps cutting himself out for a rematch and climbing back in. I pretend not to see it.'];
export const deputyLines = (n: number, caught = false) => [...caught && n % CHATS.length === 0 ? CAUGHT : CHATS[n % CHATS.length]];
const tourist = (n: number) => n ? [n > 1 ? `Also, you popped ${n} tourists. They are fine. They are never coming back.` : 'Also, you popped a tourist. He is fine. He is leaving a bad review.'] : [];
export const lostLines = (score: number, need: number, hit: number) => [`${score} points. You need ${need}.`, score < need / 2 ? 'The sand dollars are laughing at you. They do not even have mouths.' : 'So close I nearly took my hat off. Nearly.', ...tourist(hit), 'Talk to me when your claw stops shaking.'];
export const wonLines = (score: number, hit: number) => ['...', `Well, snap my antennae. ${score} points!`, ...tourist(hit), 'I hereby name you deputy of everything below the shelf.', 'The job comes with a hat. No pay, no holidays. But look at the hat.'];
export const moreLines = (score: number, best: number, hit: number) => [score > best ? `${score} points! That beats your old best of ${best}. I may have to retire.` : `${score} points. Your best is still ${best}.`, ...tourist(hit)];
/** Shown on screen when you aim at him during a round. */
export const DRAWS = ['"Nobody outdraws Sheriff Snaps."', '"Again? The sand dollars are THAT way."', '"I can do this all day, stranger."'];
export const duelLines = (n: number) => n ? [n > 1 ? `And you drew on the sheriff ${n} times. That is my own claw you keep dropping.` : 'And you drew on the sheriff. Bold. I shot the claw clean out of your hand.'] : [];

const part = (g: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; into.add(o); return o; };
/** A cowboy hat with its sides rolled up. Sits on the same spot as the chef's hat. */
export function cowboyHat() {
  const hat = new THREE.Group(), felt = lambert(0x9a5c2c, { side: THREE.DoubleSide, emissive: 0x2a1406 }), band = lambert(0x3a2030), gold = lambert(0xffce3a, { emissive: 0x6a4400 });
  const v: number[] = [], idx: number[] = [], N = 12; for (let i = 0; i < N; i++) { const a = i / N * 6.2832, s = Math.sin(a), c = Math.cos(a); v.push(s * .3, 0, c * .34, s * .74, .34 * s * s - .06 * c * c, c * .72); } for (let i = 0; i < N; i++) { const a = i * 2, b = (i + 1) % N * 2; idx.push(a, a + 1, b + 1, a, b + 1, b); }
  const brim = new THREE.BufferGeometry(); brim.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); brim.setIndex(idx); brim.computeVertexNormals(); part(brim, felt, hat);
  part(new THREE.CylinderGeometry(.24, .35, .5, 8).scale(1, 1, 1.12).translate(0, .24, 0), felt, hat); part(new THREE.CylinderGeometry(.345, .365, .1, 8).scale(1, 1, 1.12).translate(0, .06, 0), band, hat); for (const s of [-1, 1]) part(new THREE.IcosahedronGeometry(.15, 0).scale(.8, .7, 1.5), felt, hat, s * .12, .5, 0);
  part(new THREE.OctahedronGeometry(.1, 0).scale(1, 1.2, .5), gold, hat, 0, .12, .42); hat.position.set(0, 2.02, .02); hat.rotation.x = -.06; return hat;
}
/** The oversized claw of a pistol shrimp. It points along +z, cocks open, and snaps shut. */
export class Claw {
  root = new THREE.Group(); tip = new THREE.Object3D(); private hammer = new THREE.Group(); private shut = 0; private kick = 0; private hand = new THREE.Group();
  constructor(color: number) {
    const m = lambert(color, { emissive: new THREE.Color(color).multiplyScalar(.12) }), pale = lambert(0xffe2b0, { emissive: 0x4a3418 });
    this.root.position.set(-.5, 1.25, .1); const arm = part(new THREE.CylinderGeometry(.08, .1, .5, 5).rotateX(Math.PI / 2), m, this.root, 0, 0, .2); arm.rotation.y = -.25;
    this.root.add(this.hand); this.hand.position.set(-.08, 0, .45); part(new THREE.IcosahedronGeometry(.36, 0).scale(.8, .95, 1.5), m, this.hand, 0, 0, .35); part(new THREE.ConeGeometry(.17, .62, 5).rotateX(Math.PI / 2), pale, this.hand, 0, -.12, 1.02);
    this.hammer.position.set(0, .2, .62); this.hand.add(this.hammer); part(new THREE.ConeGeometry(.15, .7, 5).rotateX(Math.PI / 2), m, this.hammer, 0, 0, .32); part(new THREE.IcosahedronGeometry(.13, 0), pale, this.hammer); this.tip.position.set(0, 0, 1.4); this.hand.add(this.tip);
  }
  snap() { this.shut = 1; this.kick = 1; }
  update(dt: number, up = 0) { this.shut = Math.max(0, this.shut - dt * 3.4); this.kick *= Math.exp(-9 * dt); this.hammer.rotation.x = -.85 * (1 - Math.min(1, this.shut * 1.6)) + .1; this.hand.position.z = .45 - this.kick * .3; this.root.rotation.x = -up - this.kick * .35; }
}
/** A pistol shrimp who runs the shooting range in the deep. */
export class Sheriff {
  root = new THREE.Group(); pos = new THREE.Vector3(); state = 'out' as const; talking = false; news = false; busy = false; /** Somebody is aiming at him. */ drawing = false; claw = new Claw(0xffa02e); onSnap: (near: boolean) => void = () => {};
  private marker = new THREE.Group(); private shrimp = new Shrimp(0xf08a24); private clock = 0; private wait = 3; private whiskers: THREE.Mesh[] = [];
  private still = { vel: new THREE.Vector3(), move: 'ground', moveTime: 1, yaw: -Math.PI / 2, crouching: false };
  constructor(tank: Tank, x: number, z: number) {
    this.pos.set(x, tank.groundBelow(new THREE.Vector3(x, 8, z), 12)?.y ?? 1.5, z); this.shrimp.root.position.copy(this.pos); this.root.add(this.shrimp.root, this.marker); this.shrimp.wear(cowboyHat()); this.shrimp.wear(this.claw.root);
    const face = new THREE.Group(), hair = lambert(0x4a2a1c, { emissive: 0x140a06 }); this.shrimp.wear(face); for (const s of [-1, 1]) { const w = part(new THREE.ConeGeometry(.12, .5, 4).rotateZ(-s * 1.95), hair, face, s * .2, 1.42, .42); w.scale.z = .7; this.whiskers.push(w); }
    part(new THREE.OctahedronGeometry(.15, 0).scale(1, 1, .4), lambert(0xffce3a, { emissive: 0x7a5000 }), face, .16, 1.08, .42);
    const yellow = new THREE.MeshBasicMaterial({ color: 0xffe23a, fog: false }); this.marker.add(new THREE.Mesh(new THREE.CylinderGeometry(.2, .1, .75, 5).translate(0, .55, 0), yellow), new THREE.Mesh(new THREE.IcosahedronGeometry(.13, 0), yellow));
  }
  push(p: THREE.Vector3) { if (p.y > this.pos.y + 2.4) return; const dx = p.x - this.pos.x, dz = p.z - this.pos.z, d = Math.hypot(dx, dz); if (d < 1.2 && d > 1e-3) { p.x += dx * (1.2 - d) / d; p.z += dz * (1.2 - d) / d; } }
  cheer() { this.shrimp.kick(5); }
  update(dt: number, player: THREE.Vector3) {
    this.clock += dt; const near = this.pos.distanceTo(player), want = (this.talking || this.drawing || (near < 8 && !this.busy) ? Math.atan2(player.x - this.pos.x, player.z - this.pos.z) : -Math.PI / 2) - this.still.yaw; this.still.yaw += Math.atan2(Math.sin(want), Math.cos(want)) * (1 - Math.exp((this.drawing ? -32 : -6) * dt));
    if ((this.wait -= dt) < 0) { this.wait = 3 + Math.random() * 4; if (!this.talking && !this.busy && near > 8) { this.claw.snap(); this.onSnap(near < 26); } }
    this.claw.update(dt); this.shrimp.update(dt, this.still as unknown as Player); this.whiskers.forEach((w, i) => { w.rotation.z = (this.talking ? Math.sin(this.clock * 14) * .12 : Math.sin(this.clock * 2) * .04) * (i ? 1 : -1); });
    this.marker.visible = this.news && !this.talking && !this.busy; this.marker.position.copy(this.pos).y += 3.3 + Math.sin(this.clock * 4) * .15;
  }
}
