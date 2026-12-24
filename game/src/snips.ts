import * as THREE from 'three';
import { lambert, type Tank } from './tank';
import { cowboyHat } from './sheriff';
import type { Range } from './range';
export const SNIPS = 'Citizen Snips';
/** The sheriff, once you are his deputy. */
export const WANTED = ['Deputy. Sit down. No, stand up. We have a situation.', 'My brother is out again. Citizen Snips. He cut his sentence short.', 'He is standing right over there, bold as brass, with a sack of stolen sand dollars and somebody\'s good hat.', 'Yes, he is a crab. Yes, he is my brother. We do not discuss it at family dinners.', 'He is fast, he is mean, and unlike me he starts it. Bring him in.', 'I would go myself, but he is family. Also, he is better than me. Do not write that down.'];
export const snipsHello = (need: number) => ['Well, well. My brother sent the help.', 'Citizen Snips. I cut corners. I cut class. One time I cut a ribbon, and suddenly I am a criminal.', 'You want to take me in? Fine. Same cave, my rules. Everything goes faster, and the tourists are in the way on purpose.', 'And I shoot back. When my claw glows red, I would move, if I were you. Or snap me first. That counts for three.', `${need} points and I come quietly. Ready? Too late.`];
const AGAIN = ['Back for more? I admire that. It is not smart, but I admire it.', 'You again. I was just about to cut and run.', 'Ooh, the deputy. Shaking in my boots. All ten of them.'];
export const snipsAgain = (n: number, need: number) => [`${AGAIN[n % AGAIN.length]} ${need} points.`];
const extras = (hits: number, tourists: number) => [...hits ? [hits > 1 ? `I shot that claw out of your grip ${hits} times. I counted. I cut a little notch for each.` : 'I shot the claw right out of your grip. That one is going in the scrapbook.'] : [], ...tourists ? [`You popped ${tourists > 1 ? `${tourists} tourists` : 'a tourist'}. And they call ME a criminal.`] : []];
export const snipsWins = (score: number, need: number, hits: number, tourists: number) => [`${score} points. You needed ${need}. Snip, snip, hooray.`, ...extras(hits, tourists), score < need / 2 ? 'Go practise on my brother. Everybody does.' : 'That was too close. I nearly dropped my sack.'];
export const snipsLoses = (score: number, hits: number, tourists: number) => ['...', `${score} points. All right. ALL RIGHT. I said I would come quietly.`, ...extras(hits, tourists), 'This is me, coming quietly. Aaaaaaaaaaah!'];
/** The sheriff again, with his brother in the pot. */
export const JAILED = ['Ten arrests! That is a round number. I might have it framed.', 'I put him in a lobster pot. Very secure. One of the guests at the hot tub got quite upset about it.', 'Nobody has come for the black hat he stole, so it is yours. It is also evidence, so do not lose it.'];
export const rematchLines = (score: number, best: number, hits: number, tourists: number) => [score > best ? `${score} points. Better than your ${best}. I taught you everything you know.` : `${score} points. Your best is still ${best}. I am barely even trying.`, ...extras(hits, tourists), 'Back in the pot, I suppose. The door does not even lock.'];
const POT = [['Nice pot, is it not? I cut a window in it.', 'A rematch? Hold on. Snip. There, I am out.'], ['My brother visits every day. He stands four steps away and says "still in there?"', 'Come on, one more round. I will be back before he turns around.'], ['They confiscated my claws once.', 'I grew new ones. Crabs do that.'], ['The food in here is terrible. It is bait. I think the food is bait.', 'Get me out for a minute. You know the rules.']];
export const potLines = (n: number) => POT[n % POT.length];
/** Shown on screen when his bubble hits you. */
export const TAUNTS = ['"Snip!"', '"You were supposed to MOVE."', '"Cut! Do that scene again."', '"I could do this with my claws closed."'];

const part = (g: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; into.add(o); return o; };
/** The sheriff's hat, but the bad guy's colour. */
export function blackHat() { const h = cowboyHat(), felt = lambert(0x23222e, { side: THREE.DoubleSide, emissive: 0x08080c }), band = lambert(0xd8343a, { emissive: 0x5a0c10 }); let n = 0; h.traverse(o => { if (o instanceof THREE.Mesh) o.material = n++ === 2 ? band : felt; }); return h; }
/** A crab claw on a bent arm. The fingers point along the hand's +y and snap shut. */
class Pincer {
  root = new THREE.Group(); tip = new THREE.Object3D(); private hand = new THREE.Group(); private fingers: THREE.Group[] = []; private shut = 0; private clock = 0;
  constructor(private side: number, private raised: boolean, shell: THREE.Material, pale: THREE.Material) {
    this.root.position.set(side * .74, raised ? 1.2 : 1.08, .3); const elbow = new THREE.Vector3(side * .46, raised ? .4 : -.02, .16), wrist = new THREE.Vector3(side * (raised ? .22 : .5), raised ? .95 : -.42, raised ? .34 : .4);
    const bone = (a: THREE.Vector3, b: THREE.Vector3, w: number) => { const d = b.clone().sub(a), o = part(new THREE.CylinderGeometry(w * 1.15, w * .8, d.length() + .08, 5), shell, this.root); o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
    bone(new THREE.Vector3(), elbow, .11); bone(elbow, wrist, .14); part(new THREE.IcosahedronGeometry(.15, 0), shell, this.root, elbow.x, elbow.y, elbow.z);
    this.hand.position.copy(wrist); this.root.add(this.hand); part(new THREE.IcosahedronGeometry(.3, 0).scale(1, 1.05, .72), shell, this.hand, 0, .2, 0);
    for (const s of [-1, 1]) { const g = new THREE.Group(), big = s === side; g.position.set(s * .15, .34, 0); this.hand.add(g); this.fingers.push(g); part(new THREE.ConeGeometry(big ? .24 : .17, .5, 5).scale(1, 1, .75).translate(0, .14, 0).rotateZ(-s * .35), shell, g); part(new THREE.ConeGeometry(big ? .16 : .11, .46, 5).scale(1, 1, .75).translate(0, .14, 0).rotateZ(s * .45), pale, g, s * .1, .24, 0); }
    this.tip.position.set(0, .75, .05); this.hand.add(this.tip); this.update(0);
  }
  snip() { this.shut = 1; }
  update(dt: number, open = .3) { this.clock += dt; this.shut = Math.max(0, this.shut - dt * 4); const a = open * (1 - Math.min(1, this.shut * 1.5)); this.fingers[0].rotation.z = a; this.fingers[1].rotation.z = -a; const sway = Math.sin(this.clock * 2 + this.side) * .08; this.hand.rotation.set(this.raised ? .55 : 2.1, 0, this.raised ? this.side * .35 + sway : this.side * .5 + sway); }
}
/** A brown crab: a lumpy shell with spikes round the edge, short dark eye stalks, and one claw always in the air. */
class CrabBody {
  root = new THREE.Group(); private body = new THREE.Group(); private legs: THREE.Group[] = []; private clock = 0;
  constructor(shell: THREE.Material, pale: THREE.Material) {
    this.root.add(this.body); part(new THREE.IcosahedronGeometry(.86, 1).scale(1.1, .46, .84), shell, this.body, 0, 1.12, 0); part(new THREE.IcosahedronGeometry(.62, 1).scale(1.2, .42, .9), pale, this.body, 0, .98, .06);
    for (let i = 0; i < 11; i++) { const a = -.5 + i / 10 * 4.14, o = part(new THREE.ConeGeometry(.13, .32, 4).rotateZ(-Math.PI / 2).translate(.08, 0, 0), shell, this.body, Math.cos(a) * .9, 1.16, -Math.sin(a) * .68); o.rotation.set(0, a, .25, 'YXZ'); }
    const slate = lambert(0x2c4452, { emissive: 0x0a1216 }), white = new THREE.MeshBasicMaterial({ color: 0xffffff });
    for (const s of [-1, 1]) { const stalk = part(new THREE.CylinderGeometry(.045, .06, .5, 5), slate, this.body, s * .2, 1.6, .36); stalk.rotation.set(.3, 0, -s * .22); part(new THREE.IcosahedronGeometry(.13, 1), slate, this.body, s * .26, 1.86, .44); part(new THREE.IcosahedronGeometry(.035, 0), white, this.body, s * .26 - .03, 1.91, .56); }
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const leg = new THREE.Group(); leg.position.set(s * .62, .82, .24 - i * .2); leg.rotation.y = s * (i - 1.3) * .32; this.body.add(leg); this.legs.push(leg); const up = part(new THREE.CylinderGeometry(.06, .085, .5, 4), shell, leg, s * .2, .03, 0); up.rotation.z = -s * 1.15; const down = part(new THREE.ConeGeometry(.075, .92, 4).rotateX(Math.PI), shell, leg, s * .5, -.36, 0); down.rotation.z = s * .14; }
  }
  wear(o: THREE.Object3D) { this.body.add(o); }
  update(dt: number, yaw: number, lively: boolean) { this.clock += dt * (lively ? 2.4 : 1); this.root.rotation.y = yaw; this.body.position.y = Math.sin(this.clock * 3) * .035; this.body.rotation.z = Math.sin(this.clock * 1.5) * .04; this.legs.forEach((l, i) => { l.rotation.z = Math.sin(this.clock * 5 + i * 1.7) * (lively ? .12 : .035); }); }
}
interface Shot { mesh: THREE.Mesh; dir: THREE.Vector3; left: number }
/** The sheriff's brother. He waits beside the shooting range, and during his round he pops up out of the sand and shoots back. */
export class Snips {
  root = new THREE.Group(); pos = new THREE.Vector3(); state = 'out' as const; where: 'away' | 'out' | 'caged' = 'away'; talking = false; news = false; struck = 0; /** His raised claw glows this much before he shoots, 0 to 1. */ glow = 0;
  onFire: (at: THREE.Vector3) => void = () => {}; onCock: () => void = () => {}; onStruck: (from: THREE.Vector3) => void = () => {}; onSnip: (near: boolean) => void = () => {};
  private shell = lambert(0xd27a46, { emissive: 0x34160a }); private pale = lambert(0xe8a472, { emissive: 0x3a1e0e }); private crab = new CrabBody(this.shell, this.pale); private left = new Pincer(1, false, this.shell, this.pale); private right = new Pincer(-1, true, this.shell, this.pale); private marker = new THREE.Group(); private cage = new THREE.Group(); private sack = new THREE.Group(); private ember: THREE.Mesh; private shots: Shot[] = []; private clock = 0; private wait = 2; private mark: unknown = null; private stage = 0; private v = new THREE.Vector3(); private w = new THREE.Vector3();
  private yaw = -Math.PI / 2;
  constructor(tank: Tank, x: number, z: number) {
    this.pos.set(x, tank.groundBelow(new THREE.Vector3(x, 8, z), 12)?.y ?? 1.5, z); this.root.add(this.crab.root, this.marker, this.cage, this.sack);
    this.crab.wear(this.left.root); this.crab.wear(this.right.root);
    this.ember = part(new THREE.OctahedronGeometry(.34, 1), new THREE.MeshBasicMaterial({ color: 0xff3a2a, fog: false }), this.right.tip); this.ember.castShadow = false;
    const wood = lambert(0xb98248, { emissive: 0x1e1208 }), rope = lambert(0xe8d8a8, { emissive: 0x3a3220 }); for (const y of [.12, 1.7, 3.15]) part(new THREE.TorusGeometry(1.6, .09, 4, 10).rotateX(Math.PI / 2), wood, this.cage, 0, y); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832; if (i !== 2) part(new THREE.CylinderGeometry(.05, .05, 3.1, 4), wood, this.cage, Math.cos(a) * 1.6, 1.6, Math.sin(a) * 1.6); } for (let i = 0; i < 3; i++) part(new THREE.CylinderGeometry(.045, .045, 3.2, 4).rotateZ(Math.PI / 2).rotateY(i * 1.047), rope, this.cage, 0, 3.18); this.cage.position.copy(this.pos);
    const cloth = lambert(0xc9a86a, { emissive: 0x2c2010 }), shell = lambert(0xfff0d0, { emissive: 0x6a5c40 }); part(new THREE.IcosahedronGeometry(.75, 1).scale(1, .85, .9), cloth, this.sack, 0, .55); part(new THREE.CylinderGeometry(.34, .5, .35, 7), cloth, this.sack, 0, 1.15); for (const [a, b, c] of [[0, 1.4, .3], [.24, 1.34, -.5], [-.25, 1.36, .1]]) part(new THREE.CylinderGeometry(.34, .34, .09, 9).rotateX(1.3).rotateY(c * 3), shell, this.sack, a, b, 0); const loot = blackHat(); loot.position.set(0, 1.62, 0); loot.rotation.set(.12, .5, -.16); this.sack.add(loot); this.sack.position.set(x + .5, this.pos.y, z + 2.2);
    const yellow = new THREE.MeshBasicMaterial({ color: 0xffe23a, fog: false }); this.marker.add(new THREE.Mesh(new THREE.CylinderGeometry(.2, .1, .75, 5).translate(0, .55, 0), yellow), new THREE.Mesh(new THREE.IcosahedronGeometry(.13, 0), yellow));
    for (let i = 0; i < 3; i++) { const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(.42, 1), new THREE.MeshBasicMaterial({ color: 0xff7a62, fog: false })); mesh.visible = false; this.root.add(mesh); this.shots.push({ mesh, dir: new THREE.Vector3(), left: 0 }); }
    this.root.visible = false;
  }
  push(p: THREE.Vector3) { if (this.where === 'away' || !this.crab.root.visible || p.y > this.pos.y + 3) return; const r = this.where === 'caged' ? 2.1 : 1.45, dx = p.x - this.pos.x, dz = p.z - this.pos.z, d = Math.hypot(dx, dz); if (d < r && d > 1e-3) { p.x += dx * (r - d) / d; p.z += dz * (r - d) / d; } }
  /** Clean slate for a new round. */
  ready() { this.struck = this.glow = 0; this.mark = null; for (const s of this.shots) { s.left = 0; s.mesh.visible = false; } }
  update(dt: number, player: THREE.Vector3, range: Range) {
    this.clock += dt; this.root.visible = this.where !== 'away'; if (!this.root.visible) return; const duel = range.active && range.level === 2, body = this.crab.root; this.cage.visible = this.where === 'caged' && !duel; this.sack.visible = this.where === 'out'; let open = .3 + Math.sin(this.clock * 3) * .08;
    if (duel) open = this.fight(range, player);
    else {
      body.visible = true; body.scale.setScalar(1); body.position.copy(this.pos); body.rotation.z = 0; this.glow = 0; const near = this.pos.distanceTo(player), want = (this.talking || near < 8 ? Math.atan2(player.x - this.pos.x, player.z - this.pos.z) : -Math.PI / 2 + Math.sin(this.clock * .5) * .6) - this.yaw; this.yaw += Math.atan2(Math.sin(want), Math.cos(want)) * (1 - Math.exp(-6 * dt));
      if ((this.wait -= dt) < 0) { this.wait = this.talking ? .5 + Math.random() * .7 : 1.5 + Math.random() * 3; (Math.random() < .5 ? this.left : this.right).snip(); if (!this.talking && !range.active) this.onSnip(near < 16); }
    }
    this.left.update(dt, open); this.right.update(dt, open); this.ember.visible = this.glow > .01; this.ember.scale.setScalar(this.glow * (1 + Math.sin(this.clock * 30) * .2)); const spin = body.rotation.y; this.crab.update(dt, this.yaw, this.talking || duel); if (duel && this.stage === 9) body.rotation.y = spin + dt * 16;
    this.marker.visible = this.news && !this.talking && !range.active; this.marker.position.copy(this.pos).y += 3.5 + Math.sin(this.clock * 4) * .15;
    for (const s of this.shots) if (s.left > 0) { s.left -= dt; s.mesh.position.addScaledVector(s.dir, dt * 25); s.mesh.scale.setScalar(1 + Math.sin(this.clock * 26) * .12); s.mesh.visible = s.left > 0; if (this.v.copy(player).setY(player.y + 1).distanceTo(s.mesh.position) < 1.2) { s.left = 0; s.mesh.visible = false; if (duel && range.state === 'on') { this.struck++; this.onStruck(s.mesh.position); } } }
  }
  /** Out of the sand, aim, shoot, and down again. A snap from you ends it early. */
  private fight(range: Range, player: THREE.Vector3) {
    const big = 1.35, m = range.marks.find(q => q.path.outlaw && (q.up || (q.popped > 0 && q.popped < .9))), body = this.crab.root; body.visible = !!m; this.glow = 0; if (!m) { this.mark = null; return .3; }
    if (this.mark !== m) { this.mark = m; this.stage = 0; } const t = range.now - m.path.at, fire = m.path.fire ?? 1.4; body.position.copy(m.pos).y -= 1.4; body.scale.setScalar(big); body.rotation.z = 0; this.yaw = Math.atan2(player.x - m.pos.x, player.z - m.pos.z);
    if (m.popped > 0) { this.stage = 9; body.position.y -= m.popped * 3.4; return .7; }
    if (this.stage === 0 && t > .4) { this.stage = 1; this.onCock(); }
    if (this.stage === 1) { this.glow = THREE.MathUtils.smoothstep(t, .4, fire); if (t >= fire) { this.stage = 2; this.right.snip(); const s = this.shots.find(q => q.left <= 0); if (s) { this.right.tip.getWorldPosition(s.mesh.position); s.dir.copy(this.w.copy(player).setY(player.y + 1)).sub(s.mesh.position); s.left = s.dir.length() / 25 + .35; s.dir.normalize(); s.mesh.visible = true; this.onFire(s.mesh.position); } } }
    return this.stage === 1 ? .3 + this.glow * .5 : .3;
  }
}
