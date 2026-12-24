import * as THREE from 'three';
import { lambert } from './tank';
import { HOLE, inShelf, type Reef } from './reef';
import { T } from './tuning';
export const HAROLD = 'Harold';
export const CAUGHT = ['Okay! Okay. You got me.', 'I was never going to drive it. I am a slug. I cannot reach the pedals.', 'I just like how they jingle when I run.', 'Here. Tell the frog I am sorry. And his cousin has a flat tyre. That one was not me.'];
const CHATS = [['Sea hare. Not a rabbit. Not a snail either.', 'I gave up my shell for speed. Worth it.'], ['Best chase I ever had. Same time tomorrow?', 'No? Good. I am exhausted.'], ['I am getting my own bell. For the jingling.', 'I asked the captain. He says it is his ship\'s bell. We are in talks.']];
export const haroldChat = (n: number) => CHATS[n % CHATS.length];
/** Shown on screen each time he slips out of your claws. */
export const SLIPS = ['slippery! he dived down the hole', 'ink again! he is off to the shipwreck'];
export const PLACES = ['in the shallows', 'under the shelf', 'by the shipwreck'];
const SPOTS = [[-8, -14], [-14, 8], [18, 12]], SIGHT = 14, CALM = 20, TAU = Math.PI * 2;
const part = (g: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; into.add(o); return o; };
/** A ring with two keys and a frog-green tag. */
function keyRing() {
  const g = new THREE.Group(), gold = lambert(0xffd23e, { emissive: 0x7a5000 }), steel = lambert(0xe8eef4, { emissive: 0x50565c }); part(new THREE.TorusGeometry(.2, .04, 4, 8), steel, g, 0, -.18);
  for (const [s, m] of [[-1, gold], [1, steel]] as const) { const k = new THREE.Group(); k.position.y = -.34; k.rotation.z = s * .35; g.add(k); part(new THREE.CylinderGeometry(.17, .17, .07, 6).rotateX(Math.PI / 2), m, k, 0, -.12); part(new THREE.BoxGeometry(.09, .5, .06), m, k, 0, -.48); for (const y of [-.52, -.66]) part(new THREE.BoxGeometry(.14, .07, .06), m, k, .1, y); }
  part(new THREE.IcosahedronGeometry(.16, 0).scale(1, 1.1, .5), lambert(0x5fcf3f, { emissive: 0x1c4a10 }), g, 0, -.55, .06); return g;
}
type Leap = { to: THREE.Vector3; time: number; high: number };
/** Harold, a sea hare with somebody else's keys. He hops away from you, runs out of breath, and has to be grabbed three times. */
export class Thief {
  root = new THREE.Group(); pos = new THREE.Vector3(); state: 'run' | 'out' = 'run'; talking = false; on = false; /** How often he has been grabbed. */ grabs = 0; tired = false; fleeing = false;
  /** Slipping away, which nothing interrupts. */ get busy() { return this.dash > 0 || this.leaps.length > 0; }
  onGrab: (n: number) => void = () => {}; onHop: (d: number) => void = () => {}; onDive: () => void = () => {};
  private keys = keyRing(); private body = new THREE.Group(); private ears: THREE.Group[] = []; private wings: THREE.Mesh[] = []; private lids: THREE.Mesh[] = [];
  private from = new THREE.Vector3(); private to = new THREE.Vector3(); private k = 1; private time = 1; private high = 0; private leaps: Leap[] = []; private dash = 0; private breath = 1; private wait = 1; private yaw = 0; private clock = 0;
  private v = new THREE.Vector3(); private eye = new THREE.Vector3(); private guess = new THREE.Vector3(); private last = new THREE.Vector3(); private go = new THREE.Vector2();
  constructor(private reef: Reef) {
    this.root.add(this.body); this.root.visible = false;
    const skin = lambert(0x9a4fb8, { emissive: 0x2c0f3a }), pale = lambert(0xf2b8e0, { emissive: 0x4a2442 }), frill = lambert(0xd765b8, { emissive: 0x40143a, side: THREE.DoubleSide }), white = new THREE.MeshBasicMaterial({ color: 0xffffff }), black = new THREE.MeshBasicMaterial({ color: 0x08080a });
    // A fat slug: round behind, long neck in front, pale belly
    part(new THREE.IcosahedronGeometry(1, 1).scale(.78, .72, 1.1), skin, this.body, 0, .72, -.3); part(new THREE.IcosahedronGeometry(1, 1).scale(.72, .3, 1.25), pale, this.body, 0, .28, -.1); part(new THREE.ConeGeometry(.42, 1, 6).rotateX(-Math.PI / 2), skin, this.body, 0, .4, -1.6);
    part(new THREE.IcosahedronGeometry(.6, 1).scale(.95, .95, 1), skin, this.body, 0, 1.15, .75); part(new THREE.IcosahedronGeometry(.34, 1).scale(1.15, .75, .8), pale, this.body, 0, .98, 1.2);
    for (const [x, y, z, r] of [[.5, 1.15, -.3, .16], [-.45, 1.2, -.7, .2], [.2, 1.3, -1, .14], [-.55, .95, .05, .13]]) part(new THREE.IcosahedronGeometry(r, 0), pale, this.body, x, y, z);
    for (const s of [-1, 1]) {
      const ear = new THREE.Group(); ear.position.set(s * .27, 1.55, .6); this.body.add(ear); this.ears.push(ear); part(new THREE.ConeGeometry(.2, 1.35, 5).scale(1, 1, .6).translate(0, .62, 0), skin, ear); part(new THREE.ConeGeometry(.11, 1, 4).scale(1, 1, .5).translate(0, .52, .07), pale, ear); // the "hare" part
      part(new THREE.ConeGeometry(.12, .5, 5).rotateX(1.1), pale, this.body, s * .38, .95, 1.42).rotation.y = s * .5; // feelers
      part(new THREE.IcosahedronGeometry(.2, 1), white, this.body, s * .36, 1.32, 1.12); part(new THREE.IcosahedronGeometry(.11, 1), black, this.body, s * .39, 1.33, 1.27); const lid = part(new THREE.IcosahedronGeometry(.225, 1), skin, this.body, s * .36, 1.34, 1.12); lid.visible = false; this.lids.push(lid);
      const v: number[] = []; for (let i = 0; i < 5; i++) { const z0 = -1.15 + i * .36, z1 = z0 + .36, a = i % 2 ? .75 : .5, b = i % 2 ? .5 : .75; v.push(0, 0, z0, s * a, .3, z0, s * b, .3, z1, 0, 0, z0, s * b, .3, z1, 0, 0, z1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); this.wings.push(part(g, frill, this.body, s * .5, 1.02, .1)); // ruffles that flap while he runs
    }
    this.keys.position.set(0, .92, 1.45); this.body.add(this.keys);
  }
  /** Puts him where the chase has got to. */
  begin(grabs: number) {
    this.on = this.root.visible = true; this.grabs = Math.min(grabs, 2); this.state = 'run'; this.keys.visible = true; this.spot(this.grabs);
  }
  /** Caught for good: no keys, no hurry. */
  retire(put = false) { this.on = this.root.visible = true; if (put) this.spot(2); this.grabs = 3; this.state = 'out'; this.keys.visible = this.fleeing = this.tired = false; this.dash = 0; this.leaps.length = 0; }
  private spot(i: number) { const [x, z] = SPOTS[i]; this.pos.set(x, this.floor(x, i ? 3 : 41, z) ?? (i ? 1.5 : 40), z); this.k = 1; this.wait = .5; this.dash = 0; this.leaps.length = 0; this.breath = 1; this.fleeing = this.tired = false; }
  private floor(x: number, y: number, z: number) { const h = this.reef.groundBelow(this.v.set(x, y + 2.4, z), 5.2); return h && h.normalY > .72 ? h.y : null; }
  /** Each part of the chase stays in its own part of the tank. */
  private inside(x: number, z: number) {
    if (Math.abs(x) > 56 || Math.abs(z) > 30.5) return false; if (this.dash) return this.grabs === 1 ? inShelf(x, z) > 1 : true;
    return this.grabs === 0 ? inShelf(x, z) > 2.2 : this.grabs === 1 ? x < 1 && Math.hypot(x + 23.5, z - 4) > 3.6 : x > 14 && z > -1;
  }
  /** Whether he can hop from `a` over this distance, and how high he then stands. */
  private reach(a: THREE.Vector3, dx: number, dz: number, far: number) {
    const x = a.x + dx * far, z = a.z + dz * far; if (!this.inside(x, z)) return null; const y = this.floor(x, a.y, z); if (y === null || Math.abs(y - a.y) > 1.9) return null;
    this.eye.set(a.x, a.y + 1, a.z); this.v.set(dx * far, y - a.y, dz * far); const l = this.v.length(); return this.reef.rayDistance(this.eye, this.v.divideScalar(l), l + 1) > l + .9 ? y : null;
  }
  private hopTo(x: number, y: number, z: number, time: number, high: number) { this.go.set(x - this.pos.x, z - this.pos.z).normalize(); this.from.copy(this.pos); this.to.set(x, y, z); this.k = 0; this.time = time; this.high = high; }
  /** The best of sixteen ways to go, by `worth`. */
  private choose(far: number, time: number, high: number, worth: (x: number, y: number, z: number, dx: number, dz: number) => number) {
    let best = -Infinity, X = 0, Y = 0, Z = 0; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + this.clock, dx = Math.sin(a), dz = Math.cos(a), y = this.reach(this.pos, dx, dz, far); if (y === null) continue; const x = this.pos.x + dx * far, z = this.pos.z + dz * far, w = worth(x, y, z, dx, dz); if (w > best) { best = w; X = x; Y = y; Z = z; } }
    if (best === -Infinity) return false; this.hopTo(X, Y, Z, time, high); return true;
  }
  private next = new THREE.Vector3();
  /** Away from the shrimp, thinking one hop ahead, and preferring to keep going the same way. */
  private flee(speed: number) {
    const p = this.guess, time = this.tired ? .4 : .3, away = (x: number, z: number) => Math.min(24, Math.hypot(x - p.x, z - p.z));
    return this.choose(speed * time, time, this.tired ? .5 : 1, (x, y, z, dx, dz) => {
      let then = -6; this.next.set(x, y, z); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, sx = Math.sin(a), sz = Math.cos(a); if (this.reach(this.next, sx, sz, 6) !== null) then = Math.max(then, away(x + sx * 6, z + sz * 6)); }
      return away(x, z) * .6 + then + (dx * this.go.x + dz * this.go.y) * 1.6;
    });
  }
  /** About to be grabbed: over your head, or past you. It costs him a good part of his breath. */
  private dodge(player: THREE.Vector3) {
    if (this.tired || this.breath < .3) return false; const away = (x: number, z: number) => Math.hypot(x - player.x, z - player.z), px = player.x - this.pos.x, pz = player.z - this.pos.z, l = Math.hypot(px, pz) || 1;
    const ok = this.choose(9, .5, 4.2, (x, _y, z, dx, dz) => { let room = 0; this.next.set(x, _y, z); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; if (this.reach(this.next, Math.sin(a), Math.cos(a), 6) !== null) room++; } return away(x, z) * .5 + room * 1.5 + (dx * px + dz * pz) / l * 2; }); if (ok) this.breath -= T.thiefDodge; return ok;
  }
  /** Where he runs once he has slipped away. */
  private bolt(dt: number) {
    this.dash += dt; const goal = this.grabs === 1 ? HOLE : { x: SPOTS[2][0], z: SPOTS[2][1] }, d = Math.hypot(goal.x - this.pos.x, goal.z - this.pos.z), late = this.dash > 5;
    if (this.grabs === 1 && (d < 15 || late)) { const [x, z] = SPOTS[1], y = this.floor(x, 4, z) ?? 1.5; this.leaps.push({ to: new THREE.Vector3(HOLE.x + 3, 41, HOLE.z + 1), time: .7, high: 6 }, { to: new THREE.Vector3(x, y, z), time: 1.3, high: 0 }); this.dash = 0; return this.onDive(); }
    if (this.grabs === 2 && (d < 4 || late)) { if (late) this.leaps.push({ to: new THREE.Vector3(goal.x, this.floor(goal.x, 4, goal.z) ?? 1.5, goal.z), time: 1.2, high: 9 }); this.dash = 0; return; }
    if (!this.choose(5, .24, 1.2, (x, _y, z, dx, dz) => -Math.hypot(goal.x - x, goal.z - z) + (dx * this.go.x + dz * this.go.y) * 1.2)) this.dash = 9;
  }
  /** `held` stops the chase for a moment, during a conversation or a shooting round. */
  update(dt: number, player: THREE.Vector3, speed: THREE.Vector3, held: boolean) {
    if (!this.on) return; this.clock += dt; const dx = player.x - this.pos.x, dz = player.z - this.pos.z, flat = Math.hypot(dx, dz), up = player.y - this.pos.y, level = Math.abs(up) < 14, d = level ? flat : 99, running = this.state === 'run';
    if (running && !held && !this.dash && !this.leaps.length && this.k > 0 && flat < 1.75 && up > -2 && up < 2) {
      this.grabs++; if (this.grabs < 3) { this.dash = .001; this.fleeing = this.tired = false; this.breath = 1; this.k = 1; } else this.retire(); this.onGrab(this.grabs);
    }
    if (running && this.state === 'run' && !held) {
      if (this.fleeing && !this.dash) { this.breath -= dt / T.thiefBreath * (this.tired ? -T.thiefBreath / T.thiefRest : 1); if (this.breath <= 0) this.tired = true; else if (this.breath >= 1) this.tired = false; } else if (!this.fleeing) { this.breath = Math.min(1, this.breath + dt / 5); if (this.breath >= .8) this.tired = false; }
      if (!this.dash) this.fleeing = d < (this.fleeing ? CALM : SIGHT);
    }
    const leaping = this.leaps.length > 0; if (this.k >= 1 && leaping) { const l = this.leaps[0]; this.hopTo(l.to.x, l.to.y, l.to.z, l.time, l.high); }
    if (this.k < 1) {
      this.k = Math.min(1, this.k + dt / this.time); const k = this.k, drop = leaping && !this.high; this.last.copy(this.pos); this.pos.lerpVectors(this.from, this.to, k); if (drop) this.pos.y = this.from.y + (this.to.y - this.from.y) * k * k; else this.pos.y += Math.sin(k * Math.PI) * this.high;
      if (k >= 1) { if (leaping) this.leaps.shift(); this.onHop(this.pos.distanceTo(player)); this.wait = this.fleeing ? 0 : .6 + Math.random() * 1.6; }
    }
    if (this.k >= 1 && !this.leaps.length && (!held || this.dash)) {
      if (this.dash) this.bolt(dt + this.time); else if (this.fleeing) { this.guess.copy(player).addScaledVector(speed, .3); if (!(d < 4.2 && this.dodge(player)) && !this.flee(this.tired ? T.thiefSpeed * .5 : T.thiefSpeed + this.grabs * .4)) this.wait = .2; }
      else if ((this.wait -= dt) < 0 && !(this.state === 'out' && d < 7)) { const a = Math.random() * TAU; this.choose(2.2, .45, .7, (_x, _y, _z, hx, hz) => hx * Math.sin(a) + hz * Math.cos(a)); this.wait = 1; }
    }
    // Looks where he runs, and otherwise at whoever is coming
    const want = this.k < 1 && (this.fleeing || this.dash || leaping || d > 16) ? Math.atan2(this.go.x, this.go.y) : d < 24 ? Math.atan2(dx, dz) : this.yaw, turn = want - this.yaw; this.yaw += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-13 * dt));
    const air = this.k < 1 ? Math.sin(this.k * Math.PI) : 0, puff = this.tired ? Math.sin(this.clock * 13) * .07 : Math.sin(this.clock * 2.4) * .02, stretch = this.fleeing || this.dash ? air * .16 : air * .06; this.root.position.copy(this.pos); this.root.rotation.y = this.yaw; this.body.scale.set(1 - stretch * .6 + puff, 1 + (air ? .06 : -.03) + puff, 1 + stretch); this.body.rotation.x = this.k < 1 ? -Math.cos(this.k * Math.PI) * .22 : 0;
    const back = this.tired ? 1.25 : this.fleeing || this.dash || leaping ? .75 + air * .35 : .05 + Math.sin(this.clock * 1.9) * .08; this.ears.forEach((e, i) => { e.rotation.x += (-back - e.rotation.x) * (1 - Math.exp(-12 * dt)); e.rotation.z = (i ? -1 : 1) * (this.tired ? .5 : .14) + (this.talking ? Math.sin(this.clock * 9 + i) * .12 : 0); });
    this.wings.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * (.25 + (this.fleeing || this.dash ? Math.sin(this.clock * 24) * .5 : Math.sin(this.clock * 2) * .12)); }); this.keys.rotation.set(Math.sin(this.clock * 17) * (air ? .7 : .08), 0, Math.sin(this.clock * 13) * (air ? .5 : .05)); const blink = this.clock % 3.1 < .12; this.lids.forEach(l => { l.visible = blink || this.tired && this.clock % .6 < .3; });
  }
}
