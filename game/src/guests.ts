import * as THREE from 'three';
import { lambert } from './tank';
import { FLOOR, FOUNTAIN, STAGE, TERRACE } from './hotel';
const part = (g: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; into.add(o); return o; };
const ball = (r: number, d = 1) => new THREE.IcosahedronGeometry(r, d), soft = (c: number, k = .16, o: THREE.MeshLambertMaterialParameters = {}) => lambert(c, { emissive: new THREE.Color(c).multiplyScalar(k), ...o });
const black = new THREE.MeshBasicMaterial({ color: 0x08080a }), shine = new THREE.MeshBasicMaterial({ color: 0xffffff });
const gold = soft(0xffc93c, .3), white = soft(0xffffff, .3), red = soft(0xe23a4a, .2), navy = soft(0x2b3f7a, .2);
/** The same glossy black eyes the shrimp has. */
function eye(into: THREE.Object3D, x: number, y: number, z: number, r: number) { const e = part(ball(r), black, into, x, y, z); part(ball(r * .36, 0), shine, e, -r * .2, r * .4, r * .82); return e; }
const turn = (from: number, to: number, k: number) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * k;

/** Somebody who stays at the hotel. The origin is at the feet, facing +z. */
export abstract class Guest {
  root = new THREE.Group(); pos = new THREE.Vector3(); state = 'out' as const; talking = false; news = false; /** Doing a turn round the dance floor. */ dancing = false; /** How close you have to be to talk. */ reach = 4.5;
  protected me = new THREE.Group(); protected clock = Math.random() * 9; private marker = new THREE.Group(); private yaw: number; home = new THREE.Vector3(); protected lift = 0;
  constructor(readonly name: string, x: number, y: number, z: number, private rest: number, private wide: number, private tall: number) {
    this.home.set(x, y, z); this.pos.copy(this.home); this.yaw = rest; this.root.add(this.me);
    const m = new THREE.MeshBasicMaterial({ color: 0xffe23a, fog: false }); this.marker.add(new THREE.Mesh(new THREE.CylinderGeometry(.2, .1, .75, 5).translate(0, .55, 0), m), new THREE.Mesh(ball(.13, 0), m)); this.root.add(this.marker);
  }
  push(p: THREE.Vector3) { if (p.y > this.pos.y + this.tall || p.y < this.pos.y - 2) return; const dx = p.x - this.pos.x, dz = p.z - this.pos.z, d = Math.hypot(dx, dz); if (d < this.wide && d > 1e-3) { p.x += dx * (this.wide - d) / d; p.z += dz * (this.wide - d) / d; } }
  protected abstract animate(t: number, dt: number): void;
  update(dt: number, player: THREE.Vector3) {
    this.clock += dt; const t = this.clock, near = this.talking || this.pos.distanceTo(player) < 9, k = 1 - Math.exp(-5 * dt);
    this.yaw = this.dancing && !this.talking ? this.yaw + dt * 1.7 : turn(this.yaw, near ? Math.atan2(player.x - this.pos.x, player.z - this.pos.z) : this.rest, k);
    this.root.position.copy(this.pos); this.me.rotation.y = this.yaw; this.me.position.y = this.lift + (this.dancing ? Math.abs(Math.sin(t * 4.2)) * .35 : 0); this.me.rotation.z = this.dancing ? Math.sin(t * 4.2) * .12 : 0; this.animate(t, dt);
    this.marker.visible = this.news && !this.talking; this.marker.position.y = this.tall + .5 + Math.sin(t * 4) * .15;
  }
}
/** A seahorse from the crown to the curl of the tail. Used for Bellamy and for every one of his children. */
function seahorse(m: THREE.Material, belly: THREE.Material, small: boolean) {
  const g = new THREE.Group(), d = small ? 0 : 1; const spine: [number, number, number][] = [[0, 2.45, .5], [.42, 2.05, .42], [.62, 1.62, .45], [.6, 1.2, .38], [.36, .85, .3], [.08, .6, .24], [-.1, .34, .18]]; // z, y, radius
  for (const [z, y, r] of spine.slice(1)) part(ball(r, d).scale(.85, 1, 1), m, g, 0, y, z - .35); part(ball(.42, d).scale(.75, 1, .7), belly, g, 0, 1.45, .55);
  const head = new THREE.Group(); head.position.set(0, 2.55, .1); g.add(head); part(ball(.44, d).scale(.8, .9, 1.05), m, head); part(new THREE.CylinderGeometry(.11, .2, .75, 6).rotateX(Math.PI / 2 - .2 + Math.PI), m, head, 0, -.14, .62); part(new THREE.CylinderGeometry(.17, .13, .14, 6).rotateX(Math.PI / 2 - .2 + Math.PI), belly, head, 0, -.22, 1.02);
  for (const s of [-1, 1]) eye(head, s * .33, .1, .16, small ? .15 : .13); for (let i = 0; i < 3; i++) part(new THREE.ConeGeometry(.12, .4, 4).rotateX(-.4 - i * .45), belly, head, 0, .42 - i * .13, -.12 - i * .2);
  const curl = new THREE.Group(); curl.position.set(0, .3, -.42); g.add(curl); for (let i = 0; i < 8; i++) { const a = i * .75, r = .36 * (1 - i * .09); part(ball(.17 - i * .012, 0), m, curl, 0, -.12 - Math.sin(a) * r * .7, .3 - Math.cos(a) * r); }
  const fin = part(new THREE.ConeGeometry(.42, .7, 3).scale(.15, 1, 1).rotateX(-Math.PI / 2), belly, g, 0, 1.35, -.5); return { g, head, fin };
}
export class Bellamy extends Guest {
  private b = seahorse(soft(0xffa63d), soft(0xffd98a), false);
  constructor() { super('Bellamy', 0, FLOOR.y + .05, -10.6, 0, 1.2, 4.2); this.me.add(this.b.g); this.b.g.scale.setScalar(1.12); this.reach = 5; const cap = bellhop(); cap.position.set(0, .4, -.02); cap.rotation.z = -.18; this.b.head.add(cap); for (const s of [-1, 1]) part(new THREE.ConeGeometry(.13, .26, 4).rotateZ(s * Math.PI / 2), red, this.b.g, s * .13, 2.1, .4); for (const y of [1.75, 1.45, 1.15]) part(ball(.06, 0), gold, this.b.g, 0, y, .86); }
  protected animate(t: number) { this.lift = .35 + Math.sin(t * 1.8) * .14; this.b.fin.rotation.y = Math.sin(t * 24) * .5; this.b.head.rotation.x = Math.sin(t * 1.3) * .07 + (this.talking ? Math.sin(t * 9) * .05 : 0); }
}
export const BABY_COLORS = [0xffd24a, 0xff8f6b, 0x7fd8c8, 0xf59ac4, 0xa9dc6a, 0x8fb4ff, 0xffb05c, 0xc79aff];
/** One of the eight. */
export class Baby { root = new THREE.Group(); private b: ReturnType<typeof seahorse>; constructor(i: number) { this.b = seahorse(soft(BABY_COLORS[i], .22), soft(0xfff0c8), true); this.b.g.scale.setScalar(.5); this.root.add(this.b.g); } wiggle(t: number) { this.b.fin.rotation.y = Math.sin(t * 28) * .5; this.b.g.rotation.z = Math.sin(t * 5) * .14; } }
/** A round red cap with a gold band. */
export function bellhop() { const g = new THREE.Group(); part(new THREE.CylinderGeometry(.31, .29, .3, 9), red, g, 0, .15); part(new THREE.CylinderGeometry(.31, .31, .08, 9), gold, g, 0, .05); part(ball(.07, 0), gold, g, 0, .33); return g; }

export class Dusty extends Guest {
  private head = new THREE.Group(); private duster = new THREE.Group(); private stalks: THREE.Group[] = [];
  constructor() {
    super('Dusty', 9.5, .38, 21.8, Math.PI, 1.7, 3); const skin = soft(0xc7b5dc), shell = soft(0xe0796a), swirl = soft(0xffd9a8);
    part(new THREE.CapsuleGeometry(.48, 1.9, 2, 7).rotateX(Math.PI / 2).scale(1, .62, 1), skin, this.me, 0, .3, -.1); part(new THREE.ConeGeometry(.42, 1.1, 6).rotateX(-Math.PI / 2).scale(1, .5, 1), skin, this.me, 0, .2, -1.6);
    const s = new THREE.Group(); s.position.set(0, 1.25, -.5); this.me.add(s); part(new THREE.CylinderGeometry(1.02, 1.02, .8, 10).rotateZ(Math.PI / 2), shell, s); for (const x of [-1, 1]) { part(new THREE.CylinderGeometry(.72, 1.02, .3, 10).rotateZ(-x * Math.PI / 2), shell, s, x * .55); for (let i = 0; i < 12; i++) { const a = i * .85, r = .72 - i * .055; part(ball(.13 - i * .004, 0), swirl, s, x * .7, Math.sin(a) * r, Math.cos(a) * r); } }
    this.me.add(this.head); this.head.position.set(0, .75, 1.05); part(ball(.46).scale(.95, 1.05, .9), skin, this.head); for (const x of [-1, 1]) { const g = new THREE.Group(); g.position.set(x * .2, .35, .1); g.rotation.z = -x * .22; this.head.add(g); this.stalks.push(g); part(new THREE.CylinderGeometry(.06, .08, .7, 5), skin, g, 0, .3); eye(g, 0, .72, .03, .18); }
    const cloth = soft(0x4fb7c9); part(new THREE.SphereGeometry(.48, 8, 4, 0, 6.2832, 0, 1.35), cloth, this.head, 0, .08, -.03); part(ball(.14, 0), cloth, this.head, 0, .5, .12); for (const x of [-1, 1]) part(new THREE.ConeGeometry(.11, .34, 3).rotateZ(x * 1.1), cloth, this.head, x * .22, .58, .12); part(new THREE.BoxGeometry(.6, .5, .06), white, this.me, 0, .42, 1.28).rotation.x = -.35;
    this.duster.position.set(.62, .75, .85); this.me.add(this.duster); part(new THREE.CylinderGeometry(.05, .05, 1, 5), soft(0xb87a4a), this.duster, 0, .3); for (let i = 0; i < 6; i++) part(ball(.21, 0), i % 2 ? white : soft(0xffd24a), this.duster, Math.sin(i * 1.05) * .17, .95 + (i % 3) * .1, Math.cos(i * 1.05) * .17);
  }
  protected animate(t: number) { this.duster.rotation.z = -.35 + Math.sin(t * (this.talking ? 9 : 5)) * .35; this.stalks.forEach((s, i) => { s.rotation.x = Math.sin(t * 1.7 + i) * .16; }); this.head.rotation.x = Math.sin(t * 1.2) * .06; }
}
export class Leonie extends Guest {
  private mane: THREE.Group[] = []; private fans: THREE.Group[] = []; private baton = new THREE.Group(); /** Counts down while she beats time. */ beat = 0;
  constructor() {
    super('Maestra Leonie', STAGE.x + 5, STAGE.y, STAGE.z, -Math.PI / 2, 1.7, 4.4); const coat = soft(0xd9482f), band = soft(0xfff0dc), web = soft(0xf08a4a, .2, { side: THREE.DoubleSide });
    const b = new THREE.Group(); b.position.y = 1.9; this.me.add(b); part(ball(1).scale(.72, .85, 1.2), coat, b); for (const [z, r] of [[-.75, .62], [-.25, .82], [.3, .8]]) part(new THREE.CylinderGeometry(r, r, .16, 9).rotateX(Math.PI / 2).scale(.86, 1.02, 1), band, b, 0, 0, z); part(new THREE.ConeGeometry(.4, .7, 6).rotateX(Math.PI / 2), coat, b, 0, -.12, 1.25);
    for (const s of [-1, 1]) { eye(b, s * .5, .28, .78, .18); part(new THREE.ConeGeometry(.08, .5, 4).rotateZ(-s * .4), band, b, s * .4, .85, .6); }
    // A mane of long striped spines
    for (let i = 0; i < 13; i++) { const a = (i - 6) * .27, g = new THREE.Group(); g.rotation.z = a; g.position.z = -.15; b.add(g); this.mane.push(g); const l = 1.5 + (i % 2) * .4; part(new THREE.ConeGeometry(.09, l, 4), i % 2 ? band : coat, g, 0, .75 + l / 2); part(ball(.1, 0), gold, g, 0, .78 + l); }
    for (const s of [-1, 1]) { const f = new THREE.Group(); f.position.set(s * .6, -.1, .1); b.add(f); this.fans.push(f); for (let i = 0; i < 5; i++) { const l = 1.7 - Math.abs(i - 2) * .22, q = part(new THREE.ConeGeometry(.26, l, 3).scale(1, 1, .25).translate(0, l / 2, 0), i % 2 ? band : web, f); q.rotation.z = -s * (1.05 + (i - 2) * .32); } }
    const tail = new THREE.Group(); tail.position.z = -1.25; b.add(tail); for (let i = 0; i < 5; i++) part(new THREE.ConeGeometry(.2, 1, 3).scale(.35, 1, 1).translate(0, .5, 0), i % 2 ? band : web, tail).rotation.x = -1.57 + (i - 2) * .38;
    this.fans[1].add(this.baton); this.baton.position.set(1.3, .35, .3); part(new THREE.CylinderGeometry(.035, .05, 1.2, 5), white, this.baton, 0, .6); part(ball(.11, 0), gold, this.baton);
  }
  protected animate(t: number, dt: number) { this.beat = Math.max(0, this.beat - dt * 3); this.lift = Math.sin(t * 1.6) * .16; const k = this.beat; this.fans.forEach((f, i) => { f.rotation.z = (i ? 1 : -1) * (Math.sin(t * 2.2) * .14 + k * .5); f.rotation.y = (i ? 1 : -1) * -.3; }); this.mane.forEach((m, i) => { m.rotation.x = -.35 + Math.sin(t * 2 + i * .5) * .1 - k * .25; }); this.baton.rotation.z = -.3 + Math.sin(t * 3) * .2 - k; }
}
export class Gus extends Guest {
  private lure = new THREE.Group(); private bulb: THREE.Mesh; private fins: THREE.Mesh[] = []; private jaw: THREE.Mesh;
  constructor() {
    super('Gus', -22.6, TERRACE, -9.6, 1.2, 1.6, 3.6); const hide = soft(0x34607a), pale = soft(0x6f9fb0), b = new THREE.Group(); b.position.y = 1.35; this.me.add(b);
    part(ball(1.1).scale(.95, .95, 1.05), hide, b); this.jaw = part(new THREE.SphereGeometry(.95, 9, 4, 0, 6.2832, Math.PI / 2, 1.25).scale(.95, .8, 1.05), pale, b, 0, -.12, .28); for (let i = 0; i < 6; i++) { const a = (i - 2.5) * .36; part(new THREE.ConeGeometry(.09, .32, 4), white, this.jaw, Math.sin(a) * .84, .12, Math.cos(a) * .92); }
    for (const s of [-1, 1]) { eye(b, s * .46, .42, .82, .2); part(new THREE.BoxGeometry(.5, .13, .3), hide, b, s * .46, .6, .84).rotation.z = s * -.12; this.fins.push(part(new THREE.ConeGeometry(.42, .9, 3).scale(1, 1, .2).rotateZ(-s * 1.9), pale, b, s * 1.25, -.2, -.1)); part(new THREE.ConeGeometry(.2, .5, 4).rotateX(Math.PI), pale, b, s * .4, -1.1, .1); }
    part(new THREE.ConeGeometry(.6, 1, 4).scale(.2, 1, 1).rotateX(-Math.PI / 2 + Math.PI), pale, b, 0, .1, -1.35);
    const cap = new THREE.Group(); cap.position.set(0, .92, .1); cap.rotation.z = .12; b.add(cap); part(new THREE.CylinderGeometry(.62, .56, .34, 9), navy, cap, 0, .16); part(new THREE.CylinderGeometry(.58, .58, .09, 9), gold, cap, 0, .02); part(new THREE.CylinderGeometry(.5, .5, .06, 9, 1, false, -.9, 1.8), black, cap, 0, 0, .32);
    // His own light, on a rod
    b.add(this.lure); this.lure.position.set(0, 1.15, -.15); part(new THREE.CylinderGeometry(.04, .06, 1.1, 5), hide, this.lure, 0, .5); const r = part(new THREE.CylinderGeometry(.035, .04, 1.2, 5), hide, this.lure, 0, 1.15, .52); r.rotation.x = 1.25; this.bulb = part(ball(.24), new THREE.MeshBasicMaterial({ color: 0xfff08a, fog: false }), this.lure, 0, 1.25, 1.12); this.bulb.castShadow = false;
  }
  protected animate(t: number) { this.lift = Math.sin(t * 1.5) * .12; this.lure.rotation.x = Math.sin(t * 1.9) * .1; this.lure.rotation.z = Math.sin(t * 1.3) * .12; this.bulb.scale.setScalar(1 + Math.sin(t * 6) * .12); this.fins.forEach((f, i) => { f.rotation.z = (i ? 1 : -1) * Math.sin(t * 5) * .35; }); this.jaw.position.y = -.12 - (this.talking ? Math.abs(Math.sin(t * 9)) * .1 : 0); }
}
export class Puff extends Guest {
  private b = new THREE.Group(); private spikes: THREE.Mesh[] = []; private fins: THREE.Mesh[] = []; private size = 1; /** Set to blow him up like a balloon. */ gasp = 0;
  constructor() {
    super('Inspector Puff', 20.5, .38, 16.5, -2.2, 1.6, 3.7); const skin = soft(0xf4c542), pale = soft(0xfff3d6); this.me.add(this.b); this.b.position.y = 1.5; part(ball(1), skin, this.b); part(ball(.93).scale(.98, .9, .98), pale, this.b, 0, -.16, .1);
    const spots = ball(1.02, 1).attributes.position, seen = new Set<string>(); for (let i = 0; i < spots.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(spots, i), k = v.toArray().map(n => n.toFixed(1)).join(); if (seen.has(k) || v.z > .55 || v.y > .75) continue; seen.add(k); const c = part(new THREE.ConeGeometry(.09, .42, 4).translate(0, .16, 0), v.y < -.2 ? pale : skin, this.b, v.x, v.y, v.z); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()); this.spikes.push(c); }
    for (const s of [-1, 1]) { eye(this.b, s * .42, .28, .82, .19); this.fins.push(part(new THREE.ConeGeometry(.3, .6, 3).scale(1, 1, .2).rotateZ(-s * 1.7), skin, this.b, s * 1.2, -.05, .15)); } part(new THREE.TorusGeometry(.13, .06, 5, 7), soft(0xe08a6a), this.b, 0, -.06, .99); const hat = deerstalker(); hat.position.set(0, .86, .02); hat.scale.setScalar(1.55); this.b.add(hat);
    const glass = new THREE.Group(); glass.position.set(1.35, .05, .55); this.b.add(glass); part(new THREE.TorusGeometry(.36, .06, 5, 10), gold, glass, 0, .5); part(new THREE.CircleGeometry(.34, 10), new THREE.MeshBasicMaterial({ color: 0xcdf6ff, transparent: true, opacity: .45, side: THREE.DoubleSide }), glass, 0, .5).castShadow = false; part(new THREE.CylinderGeometry(.06, .06, .6, 5), soft(0x7a4a2c), glass, 0, -.12);
  }
  protected animate(t: number, dt: number) { this.gasp = Math.max(0, this.gasp - dt * .6); const want = 1 + this.gasp * .55 + (this.talking ? .07 + Math.sin(t * 8) * .04 : Math.sin(t * 2) * .03); this.size += (want - this.size) * (1 - Math.exp(-9 * dt)); this.b.scale.setScalar(this.size); this.lift = Math.sin(t * 1.7) * .13 + this.gasp * .4; this.fins.forEach((f, i) => { f.rotation.z = (i ? 1 : -1) * Math.sin(t * 13) * .4; }); this.spikes.forEach(s => s.scale.setScalar(.55 + this.gasp * 1.2 + (this.talking ? .3 : 0))); }
}
/** A detective's checked cap with a peak at both ends. */
export function deerstalker() { const g = new THREE.Group(), a = soft(0xb58a55), b = soft(0x7a5534); part(new THREE.SphereGeometry(.36, 8, 4, 0, 6.2832, 0, 1.57), a, g); for (const s of [-1, 1]) { part(new THREE.CylinderGeometry(.3, .34, .06, 8).scale(.8, 1, .7), b, g, 0, .02, s * .34); part(new THREE.BoxGeometry(.08, .3, .3), b, g, s * .34, .14, 0); } part(ball(.08, 0), b, g, 0, .37); return g; }

/** The owner: a pearl with opinions, in an oyster shell on the fountain. */
export class DamePearl extends Guest {
  private lid = new THREE.Group(); private pearl = new THREE.Group(); private open = .9;
  constructor() {
    super('Dame Pearl', FOUNTAIN.x, FOUNTAIN.y + .12, FOUNTAIN.z, .8, 2.6, 4.2); this.reach = 7; const shell = soft(0xa58bc4, .14, { side: THREE.DoubleSide }), inside = soft(0xffe3ee, .25, { side: THREE.DoubleSide }), pearl = soft(0xfff6f0, .35);
    const half = (into: THREE.Object3D, up: number) => { const v: number[] = [], n = 9; for (let i = 0; i < n; i++) { const p = (k: number) => { const a = (k / n - .5) * 3.5, r = 2.25 * (1 + (k % 2) * .09) * (.82 + .18 * Math.cos(a)); return [Math.sin(a) * r, 0, Math.cos(a) * r]; }, a = p(i), b = p(i + 1), m = [(a[0] + b[0]) * .28, up * .62, (a[2] + b[2]) * .28]; v.push(...a, ...b, ...m, 0, up * .1, -.3, ...a, ...m, 0, up * .1, -.3, ...m, ...b); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); part(g, shell, into); part(g.clone().scale(.93, .85, .93), inside, into, 0, -up * .05, .02); };
    half(this.me, -1); this.me.add(this.lid); this.lid.position.z = -.3; const top = new THREE.Group(); top.position.z = .3; this.lid.add(top); half(top, 1); this.lift = .6;
    this.me.add(this.pearl); this.pearl.position.set(0, .62, .55); part(ball(.82, 2), pearl, this.pearl); for (const s of [-1, 1]) { eye(this.pearl, s * .32, .14, .7, .16); part(new THREE.CylinderGeometry(.17, .17, .05, 7).rotateX(Math.PI / 2), soft(0xffa9b8), this.pearl, s * .48, -.16, .63); } const crown = tiara(); crown.position.set(0, .7, .1); crown.scale.setScalar(1.35); this.pearl.add(crown); for (let i = 0; i < 11; i++) { const a = (i - 5) * .27; part(ball(.1, 0), gold, this.pearl, Math.sin(a) * .72, -.56 + Math.abs(i - 5) * .035, Math.cos(a) * .62); }
  }
  protected animate(t: number, dt: number) { const want = this.dancing ? 1.35 : this.talking ? 1.05 + Math.sin(t * 10) * .16 : .95 + Math.sin(t * 1.1) * .07; this.open += (want - this.open) * (1 - Math.exp(-14 * dt)); this.lid.rotation.x = -this.open; this.lift = .6; this.pearl.position.y = .62 + Math.sin(t * 2.1) * .05; this.pearl.rotation.z = Math.sin(t * 1.3) * .07; }
}
export function tiara() { const g = new THREE.Group(), gem = soft(0x7fe6ff, .4); for (let i = 0; i < 7; i++) { const a = (i - 3) * .36, h = .42 - Math.abs(i - 3) * .07; part(new THREE.ConeGeometry(.085, h, 4), gold, g, Math.sin(a) * .36, h / 2, Math.cos(a) * .32 - .06); part(ball(.05, 0), i % 2 ? gem : white, g, Math.sin(a) * .36, h + .03, Math.cos(a) * .32 - .06); } part(new THREE.TorusGeometry(.36, .04, 4, 12).rotateX(Math.PI / 2), gold, g, 0, .02, -.04); return g; }

/** Baroness von Moray, who sleeps with her head out of the window. */
export class Baroness extends Guest {
  /** 0 fast asleep, 1 wide awake. */ awake = 0; private shown = 0; private neck: THREE.Mesh[] = []; private head = new THREE.Group(); private lids: THREE.Mesh[] = []; private zs: THREE.Mesh[] = []; /** Where her nose is. */ nose = new THREE.Vector3(); private v = new THREE.Vector3();
  constructor() {
    super('The Baroness', 0, TERRACE, -11, 0, 0, 5.4); this.reach = 5.4; const skin = soft(0x4f9a6b), spot = soft(0xd8d06a), night = soft(0xf3a5c0);
    for (let i = 0; i < 12; i++) { const m = part(ball(1.02 - i * .022), skin, this.root); part(ball(.2, 0), spot, m, i % 2 ? .75 : -.75, .5, .2); this.neck.push(m); } this.root.add(this.head);
    part(ball(1.05).scale(.95, .8, 1.25), skin, this.head); part(ball(.7).scale(1, .65, 1.2), spot, this.head, 0, -.18, .85); for (const s of [-1, 1]) { eye(this.head, s * .5, .4, .72, .25); this.lids.push(part(new THREE.SphereGeometry(.33, 8, 5, 0, 6.2832, 0, 1.7), skin, this.head, s * .5, .4, .7)); part(ball(.08, 0), black, this.head, s * .22, .02, 1.66); }
    const cap = new THREE.Group(); cap.position.set(0, .72, -.15); cap.rotation.z = .35; this.head.add(cap); part(new THREE.CylinderGeometry(.62, .66, .2, 9), white, cap); part(new THREE.ConeGeometry(.6, 1.7, 8), night, cap, 0, .9); part(ball(.2, 0), white, cap, 0, 1.8); for (let i = 0; i < 4; i++) part(new THREE.CylinderGeometry(.15, .15, .42, 6).rotateZ(Math.PI / 2), soft(0x8fd0ff), this.head, 0, .68 - i * .18, -.55 - i * .16);
    const zed = new THREE.Shape(); [[0, 0], [.6, 0], [.6, .13], [.22, .13], [.6, .5], [.6, .63], [0, .63], [0, .5], [.38, .5], [0, .13]].forEach(([x, y], i) => i ? zed.lineTo(x, y) : zed.moveTo(x, y)); for (let i = 0; i < 3; i++) { const z = part(new THREE.ExtrudeGeometry(zed, { depth: .1, bevelEnabled: false }).translate(-.3, -.3, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }), this.root); z.castShadow = false; this.zs.push(z); }
  }
  push(p: THREE.Vector3) { const d = this.v.subVectors(p, this.nose).setY(0).length(); if (Math.abs(p.y - this.nose.y) < 2.4 && d < 1.7 && d > 1e-3) p.addScaledVector(this.v, (1.7 - d) / d); if (p.y < TERRACE + 4.5 && p.y > TERRACE - 1 && Math.abs(p.x) < 1.6 && p.z < -11.5) p.x += (Math.sign(p.x || 1) * 1.6 - p.x); }
  protected animate(t: number, dt: number) {
    this.shown += ((this.dancing || this.talking && this.awake > 0 ? 1 : this.awake) - this.shown) * (1 - Math.exp(-11 * dt)); const k = this.shown, breath = Math.sin(t * 1.6) * .12 * (1 - k), sway = this.dancing ? Math.sin(t * 2.1) * 1.4 : 0;
    const a = new THREE.Vector3(0, 4.2, -3.4), b = new THREE.Vector3(sway * .4, 5 + k * 1.2, .2), c = new THREE.Vector3(sway, 1.05 + k * 2.6 + breath, 1.6 + k * .6);
    this.neck.forEach((m, i) => { const q = i / 11; m.position.set(0, 0, 0).addScaledVector(a, (1 - q) ** 2).addScaledVector(b, 2 * q * (1 - q)).addScaledVector(c, q * q); }); this.head.position.copy(c).z += .7; this.head.rotation.set(.12 - k * .1, sway * .3, (1 - k) * .1 + breath * .3); this.lids.forEach(l => { l.rotation.x = 1.05 - k * 2.1; l.scale.setScalar(k > .75 ? .9 : 1); }); this.nose.copy(this.pos).add(this.head.position);
    this.zs.forEach((z, i) => { const q = (t * .45 + i / 3) % 1; z.visible = k < .3; z.position.copy(this.head.position); z.position.x += .9 + q * 1.2 + Math.sin(q * 7) * .25; z.position.y += .9 + q * 2.6; z.scale.setScalar(.35 + q * .9); });
  }
}
