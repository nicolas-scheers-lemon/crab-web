import * as THREE from 'three';
import { lambert } from './tank';
import type { Input } from './input';
/** The first mate of the Unsinkable: a parrotfish, so everything gets said twice. */
export const MATE = 'First Mate Polly';
export const mateHello = (goal: number) => ['Who goes there? Who goes there?', 'First Mate Polly! Parrotfish! I repeat things. I repeat things.', 'Today we set sail. At last! But the Captain has eight arms and only one wheel, and every arm wants to go somewhere else.', 'So I shout, and YOU do it. Port is left. Starboard is the other left. Duck for the boom, jump for the barrels!', 'And if I shout something that is not an order, do NOTHING. I get excited. I get excited.', `Follow ${goal} orders and we are as good as there. Three mistakes and it is back to harbour!`];
export const mateAgain = (goal: number) => [`Back in harbour! Ready to try again? ${goal} orders!`, 'Left, right, duck, jump. Or nothing, if I am just talking. I am often just talking.'];
export const mateLoses = (n: number, goal: number) => [`Man overboard! Man overboard! ${n} orders out of ${goal}.`, 'Do not feel bad. The Captain\'s third arm did a lot worse.'];
export const mateWins = (n: number) => [`${n} orders! Land ho! Land ho! We have ARRIVED!`, '...It looks a lot like where we left.', 'Same rocks. Same lobster. The WHOLE WORLD is like this! Who knew?', 'You have earned your bandana, sailor. Do not tell the Captain about the anchor. Do not tell the Captain about the anchor.'];
export const mateScore = (n: number, old: number) => n > old ? [`${n} orders! Your old best was ${old}! Your old best was ${old}!`, 'We have now sailed around the world. Every bit of it looks the same.'] : [`${n} orders! Your best is still ${old}. Still ${old}.`, 'The wind was against us. I have never actually seen any wind.'];
const CHATS = [['What a voyage! What a voyage!', 'I was seasick the entire way, and we did not even spill the tea.'], ['A parrot sits on ONE shoulder.', 'Shrimp do not have shoulders. I looked. I looked.'], ['Eight arms, one wheel.', 'Last week the left ones won. The left ones won.'], ['The anchor? What anchor?', 'What anchor?']];
export const mateChat = (n: number) => CHATS[n % CHATS.length];
const wood = () => lambert(0xa86a3e, { emissive: 0x24120a }), turn = (a: number, b: number, k: number) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
const part = (g: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; into.add(o); return o; };
const HOME = new THREE.Vector3(-1.6, 7.35, -3.1), DECK = 6, SPOT = -2.6; // in the ship's own frame

/** A parrotfish that hovers over the deck, flapping fins like wings. */
export class Mate {
  root = new THREE.Group(); pos = new THREE.Vector3(); state = 'out' as const; talking = false; news = false; /** During a round: up out of the way of the boom. */ busy = false; private shout = 0;
  private me = new THREE.Group(); private wings: THREE.Group[] = []; private tail = new THREE.Group(); private jaw: THREE.Mesh; private marker = new THREE.Group(); private clock = 0; private yaw = 0; private up = 0; private v = new THREE.Vector3();
  constructor(deck: THREE.Matrix4) {
    deck.decompose(this.root.position, this.root.quaternion, this.root.scale); this.root.add(this.me); this.me.position.copy(HOME); this.pos.copy(HOME).setY(DECK).applyMatrix4(deck); this.root.updateMatrixWorld(true);
    const teal = lambert(0x18b8a6, { emissive: 0x06382f }), pink = lambert(0xff6fae, { emissive: 0x551a36 }), yellow = lambert(0xffc93c, { emissive: 0x5a3e00 }), blue = lambert(0x3a7bf0, { emissive: 0x0c2050, side: THREE.DoubleSide }), beak = lambert(0xfff0c0, { emissive: 0x4a4020 }), red = lambert(0xe23a3a, { emissive: 0x4a0c0c }), white = lambert(0xffffff, { emissive: 0x666666 }), black = new THREE.MeshBasicMaterial({ color: 0x08080a });
    part(new THREE.IcosahedronGeometry(1, 1).scale(.62, .82, 1.15), teal, this.me); part(new THREE.IcosahedronGeometry(.6, 1).scale(.95, .75, 1.2), yellow, this.me, 0, -.32, .3); for (const s of [-1, 1]) part(new THREE.IcosahedronGeometry(.26, 0).scale(.4, 1, 1), pink, this.me, s * .5, -.08, .62);
    part(new THREE.ConeGeometry(.3, .62, 5).rotateX(Math.PI / 2 + .35), beak, this.me, 0, .06, 1.2); this.jaw = part(new THREE.ConeGeometry(.22, .45, 5).rotateX(Math.PI / 2 - .2), beak, this.me, 0, -.2, 1.1);
    for (const s of [-1, 1]) { part(new THREE.IcosahedronGeometry(.23, 1), white, this.me, s * .42, .3, .68); part(new THREE.IcosahedronGeometry(.13, 1), black, this.me, s * .52, .32, .82); }
    const fin = (pts: number[][], m: THREE.Material) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .07, bevelEnabled: false }).translate(0, 0, -.035), m); };
    for (const s of [-1, 1]) { const w = new THREE.Group(); w.position.set(s * .55, 0, .05); this.me.add(w); this.wings.push(w); [[blue, 1.35, 0], [pink, 1.05, .035], [yellow, .72, .07]].forEach(([m, l, y]) => { const f = fin([[0, -.28], [(l as number) * s, -.5], [(l as number) * 1.05 * s, -.1], [(l as number) * .7 * s, .3], [0, .34]], m as THREE.Material); f.rotation.x = -Math.PI / 2; f.position.y = y as number; f.castShadow = true; w.add(f); }); }
    const crest = fin([[-.7, .5], [-.95, 1.1], [-.4, .85], [-.25, 1.3], [.1, .9], [.35, 1.15], [.5, .6]], pink); crest.rotation.y = -Math.PI / 2; this.me.add(crest); this.tail.position.z = -1; this.me.add(this.tail); [[blue, 1], [yellow, .7]].forEach(([m, k], i) => { const f = fin([[.15, 0], [-1 * (k as number), .85 * (k as number)], [-.6 * (k as number), 0], [-1 * (k as number), -.85 * (k as number)]], m as THREE.Material); f.rotation.y = -Math.PI / 2; f.position.x = i * .05; f.scale.z = 1 + i; this.tail.add(f); });
    const scarf = bandana(red); scarf.scale.setScalar(1.05); scarf.position.set(0, .62, .22); scarf.rotation.x = .12; this.me.add(scarf);
    const gold = new THREE.MeshBasicMaterial({ color: 0xffe23a, fog: false }); this.marker.add(new THREE.Mesh(new THREE.CylinderGeometry(.2, .1, .75, 5).translate(0, .55, 0), gold), new THREE.Mesh(new THREE.IcosahedronGeometry(.13, 0), gold)); this.root.add(this.marker);
  }
  squawk() { this.shout = 1; }
  push(p: THREE.Vector3) { if (this.busy || p.y > this.pos.y + 3 || p.y < this.pos.y - 2) return; const dx = p.x - this.pos.x, dz = p.z - this.pos.z, d = Math.hypot(dx, dz); if (d < 1.4 && d > 1e-3) { p.x += dx * (1.4 - d) / d; p.z += dz * (1.4 - d) / d; } }
  update(dt: number, player: THREE.Vector3) {
    this.clock += dt; const t = this.clock, near = this.busy || this.talking || this.pos.distanceTo(player) < 8, k = 1 - Math.exp(-5 * dt); this.shout = Math.max(0, this.shout - dt * 2.2); this.up += ((this.busy ? 1 : 0) - this.up) * (1 - Math.exp(-3 * dt));
    this.root.worldToLocal(this.v.copy(player)).sub(HOME); this.yaw = turn(this.yaw, near ? Math.atan2(this.v.x, this.v.z) : Math.PI / 2 + Math.sin(t * .4) * .8, k); this.me.rotation.set(this.up * .3, this.yaw, Math.sin(t * 1.7) * .06);
    this.me.position.set(HOME.x + this.up * .6, HOME.y + this.up * 3.5 + Math.sin(t * 2.4) * .14 + this.shout * .3, HOME.z); this.me.scale.setScalar(1 + this.shout * .22); const loud = this.talking || this.shout > .1; this.jaw.rotation.x = loud ? .25 + Math.sin(t * 22) * .25 : 0;
    this.wings.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * (Math.sin(t * (loud ? 20 : 8)) * .5 + .12); }); this.tail.rotation.y = Math.sin(t * 5) * .3; this.marker.visible = this.news && !this.talking && !this.busy; this.marker.position.set(HOME.x, HOME.y + 2.2 + Math.sin(t * 4) * .15, HOME.z);
  }
}
/** Origin at the forehead: a tight cap, a knot and two tails. */
export function bandana(m: THREE.Material = lambert(0xe23a3a, { emissive: 0x4a0c0c })) {
  const g = new THREE.Group(), dot = lambert(0xffffff, { emissive: 0x555555 }); part(new THREE.SphereGeometry(.5, 8, 4, 0, 6.2832, 0, 1.55).scale(1, .72, 1.08), m, g); part(new THREE.CylinderGeometry(.52, .52, .13, 8).scale(1, 1, 1.08), m, g, 0, .02);
  for (const [x, y, z] of [[.3, .2, .34], [-.24, .24, .36], [.02, .33, .26], [.42, .16, -.05], [-.42, .16, -.02]]) part(new THREE.IcosahedronGeometry(.065, 0), dot, g, x, y, z); part(new THREE.IcosahedronGeometry(.13, 0), m, g, 0, .04, -.6); for (const s of [-1, 1]) part(new THREE.ConeGeometry(.12, .55, 3).rotateX(-2.5), m, g, s * .13, -.12, -.78).rotation.y = s * .35; return g;
}

export type Order = 'port' | 'starboard' | 'duck' | 'jump' | 'wait';
const REAL: Order[] = ['port', 'starboard', 'duck', 'jump'], IDLE = ['LOOK, A FISH!', 'IS IT TEA TIME?', 'PRETTY POLLY!', 'I LIKE BOATS!', 'WHO IS A GOOD BOY?', 'ARE WE THERE YET?'];
export const orderText: Record<Exclude<Order, 'wait'>, [word: string, key: string]> = { port: ['PORT!', '← left'], starboard: ['STARBOARD!', 'right →'], duck: ['DUCK!', '↓ down'], jump: ['JUMP!', 'space / (A)'] };
/** Seconds to obey the nth order. */
export const patience = (n: number) => Math.max(.42, 1.95 * Math.pow(.963, n));
/** "Eight arms, one wheel": do what is shouted, faster and faster. Three mistakes and the round is over. */
export class Orders {
  group = new THREE.Group(); state: 'off' | 'ready' | 'gap' | 'live' | 'over' = 'off'; score = 0; misses = 0; order: Order = 'wait'; word = ''; left = 1; /** -1 to port, 1 to starboard. */ lean = 0; view = 0; roll = 0;
  onOrder: (o: Order) => void = () => {}; onGood: (o: Order) => void = () => {}; onBad: (o: Order) => void = () => {}; onEnd: () => void = () => {}; random = Math.random;
  private t = 0; private span = 1; private was: Record<string, boolean> = {}; private seen = 0; private helm = 0; private boom = new THREE.Group(); private barrel = new THREE.Group(); private boomAt = 1; private boomK = 1; private barrelK = 1; private barrelWay = 1; private recent: Order[] = []; private clock = 0; private idle = 0; private v = new THREE.Vector3(); private to = new THREE.Vector3();
  constructor(private deck: THREE.Matrix4) {
    deck.decompose(this.group.position, this.group.quaternion, this.group.scale); this.boom.position.set(1.5, DECK + 2.75, 0); this.group.add(this.boom, this.barrel); const plank = wood(), iron = lambert(0x4a5068), sail = lambert(0xe9e2d0, { side: THREE.DoubleSide });
    part(new THREE.CylinderGeometry(.16, .22, 6.4, 6).rotateZ(Math.PI / 2).translate(-3.2, 0, 0), plank, this.boom); part(new THREE.CylinderGeometry(.24, .24, 5, 6).rotateZ(Math.PI / 2).translate(-3.2, .3, 0), sail, this.boom);
    part(new THREE.CylinderGeometry(.5, .5, 1.7, 9).rotateZ(Math.PI / 2), plank, this.barrel); part(new THREE.CylinderGeometry(.62, .62, .7, 9).rotateZ(Math.PI / 2), plank, this.barrel); for (const x of [-.5, .5]) part(new THREE.CylinderGeometry(.6, .6, .12, 9).rotateZ(Math.PI / 2), iron, this.barrel, x); this.pose();
  }
  get active() { return this.state !== 'off'; }
  start(input: Input) { this.state = 'ready'; this.t = this.score = this.misses = this.lean = this.idle = 0; this.recent = []; this.word = ''; this.left = 1; this.boomAt = 1; this.boomK = this.barrelK = 1; this.edges(input); }
  stop() { this.state = 'off'; this.word = ''; this.lean = this.helm = 0; this.boomAt = 1; this.boomK = this.barrelK = 1; this.pose(); }
  /** Which moves were started since last time. */
  private edges(i: Input): Order[] { const now: Record<string, boolean> = { port: i.moveX < -.5, starboard: i.moveX > .5, duck: i.crouch || i.moveY < -.5, jump: false }, out = REAL.filter(o => now[o] && !this.was[o]); this.was = now; if (i.presses !== this.seen) out.push('jump'); this.seen = i.presses; return out; }
  private next() {
    const r = this.random, n = this.score + this.misses; let o: Order; do o = n >= 8 && r() < .17 ? 'wait' : REAL[Math.floor(r() * 4)]; while (this.recent.length > 1 && this.recent.slice(-2).every(q => q === o) || o === 'wait' && this.recent.at(-1) === 'wait'); this.recent.push(o);
    this.order = o; this.word = o === 'wait' ? IDLE[this.idle++ % IDLE.length] : orderText[o][0]; this.state = 'live'; this.t = 0; this.span = patience(n) + (o === 'wait' ? .25 : 0); this.left = 1; if (o === 'duck') { this.boomAt *= -1; this.boomK = 0; } if (o === 'jump') { this.barrelK = 0; this.barrelWay = r() < .5 ? -1 : 1; } this.onOrder(o);
  }
  private done(ok: boolean) { const o = this.order; if (ok) { this.score++; if (o === 'port') this.lean = -1; if (o === 'starboard') this.lean = 1; this.onGood(o); } else { this.misses++; this.onBad(o); } this.word = ''; this.state = this.misses > 2 ? 'over' : 'gap'; this.t = 0; }
  /** Once per frame, before the shrimp moves. */
  update(dt: number, input: Input) {
    this.view += ((this.active ? 1 : 0) - this.view) * (1 - Math.exp(-3 * dt)); if (!this.active) return; this.clock += dt; this.t += dt; const did = this.edges(input), { t } = this;
    if (this.state === 'ready') { if (t > 2.2) this.next(); }
    else if (this.state === 'live') { this.left = Math.max(0, 1 - t / this.span); if (did.length) this.done(did.includes(this.order)); else if (t >= this.span) this.done(this.order === 'wait'); }
    else if (this.state === 'gap') { if (t > (this.score < 10 ? .55 : .38)) this.next(); }
    else if (t > 1.3) { this.stop(); this.onEnd(); return; }
    // The boom and the barrel arrive as the time runs out, and rush past once it is settled
    const live = this.state === 'live', half = (1 - this.left) * .42, go = (k: number, mine: Order) => k >= 1 ? 1 : live && this.order === mine ? half : Math.min(1, k + dt * 2.2); this.boomK = go(this.boomK, 'duck'); this.barrelK = go(this.barrelK, 'jump');
    if (!live) this.lean *= Math.exp(-1.2 * dt); this.helm += (this.lean - this.helm) * (1 - Math.exp(-7 * dt)); this.roll = this.helm * .13 + Math.sin(this.clock * 1.1) * .035; this.pose();
  }
  private pose() { const b = this.boomK * this.boomK * (3 - 2 * this.boomK); this.boom.rotation.y = this.boomAt * (Math.PI / 2 - (1 - b) * Math.PI); this.barrel.visible = this.barrelK < 1; const z = this.barrelWay * (this.barrelK - .5) * 9; this.barrel.position.set(SPOT, DECK + .62, z); this.barrel.rotation.x = z / .62; }
  get wheel() { return this.helm; }
  /** Keeps the shrimp on its spot, a step to the side after a turn. */
  hold(p: THREE.Vector3, dt: number) { this.v.set(SPOT, DECK, this.helm * 1.3).applyMatrix4(this.deck); const k = 1 - Math.exp(-14 * dt); p.x += (this.v.x - p.x) * k; p.z += (this.v.z - p.z) * k; return Math.atan2(this.to.set(1, 0, 0).transformDirection(this.deck).x, this.to.z); }
  spot(into: THREE.Vector3) { return into.set(SPOT, DECK + .3, 0).applyMatrix4(this.deck); }
  camera(at: THREE.Vector3, look: THREE.Vector3) { if (this.view < .002) return; at.lerp(this.v.set(-8.8, 13.8, 3.2).applyMatrix4(this.deck), this.view); look.lerp(this.to.set(-.1, 7.5, -.3).applyMatrix4(this.deck), this.view); }
}
