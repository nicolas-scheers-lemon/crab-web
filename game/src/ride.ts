import * as THREE from 'three';
import { lambert } from './tank';
import { rng } from './world';
import type { Lobster } from './lobster';
import type { Input } from './input';
/** Thermidor's outing: the hot tub goes down a toy water slide round the outside of the tank, and you cool it down on the way. */
export const RIDE_START = ['Look, a card from the chef! "Dinner is at eight. You are the guest of honour. Do keep the water hot."', 'Guest of honour! I shall wear the good towel.', '...You have gone very pale. Well. Pink. Is it something he wrote?', 'You want to take the tub for a SPIN? OUTSIDE? With ICE? What a marvellous idea! My drink is getting warm.', 'I shall sit. You steer.'];
export const RIDE_AGAIN = ['Another spin? Splendid. I am still far too warm, and there is no ice in my drink.', 'Do go round the rubber ducks. They were here first.'];
const need = 45; export const ICE = need;
export const rideFailed = (why: 'dry' | 'warm', ice: number) => why === 'dry' ? ['The water has all fallen out. I am a lobster in a bucket.', 'Never mind! It fills itself. Nobody knows how.', 'Shall we try that again with less bumping?'] : ['What a view! And still lovely and hot.', `We caught ${ice} ice cubes. I should like at least ${need}. It is a large drink.`];
export const RIDE_DONE = ['WHEEE! Again! No. Wait. Brrr.', 'The water is stone cold. And here is another card from the chef.', '"Cold lobster? The evening is RUINED. Dinner is cancelled."', 'How rude! And I had been marinating all day.', 'You shall have my second-best shower cap. For services to bathing.'];
export const QUIPS = ['"So this is OUTSIDE. Rather dry."', '"I can see the whole tank! It is smaller than I tell people."', '"WHEEEEEE!"', '"Does water usually go uphill? How modern."', '"The sun! It is pink. And it has a switch."', '"More ice, driver! And then home. Straight down, please."'];
// Up over the rim, once round the outside of the tank, and a plunge back in
const COURSE = [[50, 80, 6], [53, 79.5, 26], [50, 78, 48], [30, 74, 66], [0, 68, 74], [-34, 61, 76], [-70, 56, 72], [-98, 53, 50], [-108, 53, 10], [-101, 56, -34], [-76, 61, -68], [-40, 67, -82], [0, 72, -86], [42, 76, -84], [80, 79, -70], [102, 80, -44], [94, 78, -22], [74, 75.5, -16], [50, 73, -19]];
const LANE = 5.6, TABLE = -3.6, SIZE = .72, SEAT = new THREE.Vector3(1.15, .75, .75), UP = new THREE.Vector3(0, 1, 0), smooth = THREE.MathUtils.smoothstep;
interface Thing { root: THREE.Object3D; s: number; lat: number; wave: number; kind: 'duck' | 'ice'; gone: number }
export class Ride {
  group = new THREE.Group(); state: 'off' | 'rise' | 'go' | 'home' = 'off'; water = 100; ice = 0; hits = 0; s = 0; speed = 0; lat = 0; hop = 0; time = 0; length: number; things: Thing[] = []; curve: THREE.CatmullRomCurve3;
  onHit: (at: THREE.Vector3) => void = () => {}; onIce: (at: THREE.Vector3) => void = () => {}; onHop: () => void = () => {}; onQuip: (n: number) => void = () => {}; onEnd: (why: 'ok' | 'dry' | 'warm') => void = () => {};
  /** Where the shrimp sits. */ seat = new THREE.Vector3(); yaw = 0; /** 0 to 1: how much the camera follows the tub. */ view = 0;
  private home = new THREE.Vector3(); private homeYaw: number; private t = 0; private latV = 0; private hopV = 0; private spin = 0; private seen = 0; private quip = 0; private clock = 0; private bubble: THREE.Mesh; private from = new THREE.Vector3(); private fromYaw = 0;
  private p = new THREE.Vector3(); private f = new THREE.Vector3(); private side = new THREE.Vector3(); private v = new THREE.Vector3(); private camAt = new THREE.Vector3(); private camLook = new THREE.Vector3(); private stripes: THREE.InstancedMesh;
  constructor(private lobster: Lobster) {
    this.home.copy(lobster.root.position); this.homeYaw = lobster.root.rotation.y; this.curve = new THREE.CatmullRomCurve3(COURSE.map(c => new THREE.Vector3(c[0], c[1], c[2])), false, 'centripetal'); this.curve.arcLengthDivisions = 900; this.length = this.curve.getLength();
    // The slide: water in a gutter of striped plastic, on posts that stand on the table
    const plastic = (color: number) => lambert(color, { fog: false, side: THREE.DoubleSide, emissive: new THREE.Color(color).multiplyScalar(.22) }), N = 480, v: number[] = [], strips: number[][] = [[], [], [], []], P = [[-LANE - 2.6, 2.5], [-LANE - 2, 2.5], [-LANE - 1.1, 0], [LANE + 1.1, 0], [LANE + 2, 2.5], [LANE + 2.6, 2.5], [LANE + 1.4, -.8], [-LANE - 1.4, -.8]], S = P.length;
    for (let i = 0; i <= N; i++) { this.frame(i / N * this.length); for (const [l, y] of P) v.push(this.p.x + this.side.x * l, this.p.y - .1 + y, this.p.z + this.side.z * l); if (i) for (let k = 0; k < S; k++) { const a = (i - 1) * S + k, b = (i - 1) * S + (k + 1) % S; strips[k === 2 ? 0 : k > 4 ? 3 : 1 + Math.floor(i / 8) % 2].push(a, b, b + S, a, b + S, a + S); } }
    [new THREE.MeshBasicMaterial({ color: 0x4cc9ee, fog: false, side: THREE.DoubleSide }), plastic(0xff7a59), plastic(0xfff0d0), plastic(0xffc93c)].forEach((m, k) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(strips[k]); g.computeVertexNormals(); const o = new THREE.Mesh(g, m); o.frustumCulled = false; this.group.add(o); });
    for (let s = 60; s < this.length - 40; s += 46) { this.frame(s); if (Math.abs(this.p.x) < 72 && Math.abs(this.p.z) < 46) continue; const h = this.p.y - 1 - TABLE, o = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.9, h, 7), plastic(0x63c7b2)); o.position.set(this.p.x, TABLE + h / 2, this.p.z); this.group.add(o); }
    const arrow = new THREE.BufferGeometry(); arrow.setAttribute('position', new THREE.Float32BufferAttribute([0, .08, 1.1, -2.2, .08, -.6, 0, .08, .1, 0, .08, 1.1, 0, .08, .1, 2.2, .08, -.6], 3)); this.stripes = new THREE.InstancedMesh(arrow, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6, side: THREE.DoubleSide, depthWrite: false, fog: false }), Math.floor(this.length / 9)); this.stripes.renderOrder = 5; this.stripes.frustumCulled = false; this.group.add(this.stripes);
    // Rubber ducks to steer round. The ice floats in rows of three that show the way past
    const o = { fog: false }, yellow = lambert(0xffd52e, { ...o, emissive: 0x6a4c00 }), orange = lambert(0xff7a2a, { ...o, emissive: 0x5a2000 }), black = new THREE.MeshBasicMaterial({ color: 0x08080a, fog: false }), cold = lambert(0xe2f8ff, { ...o, emissive: 0x5a9ab8, transparent: true, opacity: .92 }), r = rng(77);
    const parts: [THREE.BufferGeometry, THREE.Material][] = [[new THREE.IcosahedronGeometry(1, 1).scale(1, .72, 1.25), yellow], [new THREE.IcosahedronGeometry(.68, 1).translate(0, 1.05, .55), yellow], [new THREE.ConeGeometry(.42, .9, 4).rotateX(-1).translate(0, .45, -1.3), yellow], [new THREE.ConeGeometry(.3, .6, 4).scale(1.2, 1, .7).rotateX(Math.PI / 2).translate(0, .95, 1.35), orange], ...[-1, 1].flatMap(s => [[new THREE.IcosahedronGeometry(.13, 0).translate(s * .42, 1.3, 1), black], [new THREE.IcosahedronGeometry(.5, 0).scale(.4, .7, 1.2).translate(s * .92, .1, -.1), yellow]] as [THREE.BufferGeometry, THREE.Material][])], cube = new THREE.BoxGeometry(1.2, 1.2, 1.2);
    const put = (kind: Thing['kind'], s: number, lat: number, wave = 0) => { const root = new THREE.Group(); for (const [g, m] of kind === 'ice' ? [[cube, cold]] as typeof parts : parts) root.add(new THREE.Mesh(g, m)); this.group.add(root); this.things.push({ root, s, lat, wave, kind, gone: 0 }); };
    // Starts with one duck at a time; later they sway, come in pairs and rows, and closer together
    let row = 0; for (let s = 46; s < this.length - 30; s += 22 - 7 * s / this.length, row++) {
      const way = r() < .5 ? -1 : 1, kind = row < 4 ? 0 : (row - 4) % 5; let safe = -way * 3;
      if (kind === 0) put('duck', s, way * (1.6 + r() * 1.8));
      else if (kind === 1) put('duck', s, 0, way * 3);
      else if (kind === 2) { for (const l of [1, 4.4]) put('duck', s, way * l); safe = -way * 3.4; }
      else if (kind === 3) { put('duck', s, way * 2.9); put('duck', s + 6, -way * 2.9); safe = 0; } // a slalom: straight through the middle
      else { for (const l of [4.7, 1.6, -1.5]) put('duck', s, way * l); safe = -way * 4.7; } // squeeze past, or hop
      for (const k of [-4, 0, 4]) put('ice', s + k, safe);
    }
    this.bubble = new THREE.Mesh(new THREE.IcosahedronGeometry(4.6, 2), new THREE.MeshBasicMaterial({ color: 0xd8fbff, transparent: true, opacity: .16, depthWrite: false })); this.bubble.renderOrder = 6; this.group.add(this.bubble); this.group.visible = false;
  }
  get active() { return this.state !== 'off'; }
  /** Place `p`, direction `f` and `side` (to the right) of the course at this distance. */
  private frame(s: number) { const u = THREE.MathUtils.clamp(s / this.length, 0, 1); this.curve.getPointAt(u, this.p); this.curve.getTangentAt(u, this.f); this.side.crossVectors(this.f, UP).normalize(); }
  start(input: Input) {
    this.state = 'rise'; this.t = this.s = this.lat = this.latV = this.hop = this.hopV = this.spin = this.time = this.ice = this.hits = this.quip = 0; this.water = 100; this.speed = 12; this.seen = input.presses; this.group.visible = true; for (const o of this.things) { o.gone = 0; o.root.visible = true; o.root.scale.setScalar(1); } this.pose(this.home, this.homeYaw, 0, 0, 1);
  }
  stop() { this.state = 'off'; this.view = 0; this.group.visible = false; this.pose(this.home, this.homeYaw, 0, 0, 1); }
  private pose(at: THREE.Vector3, yaw: number, pitch: number, roll: number, size: number) { const r = this.lobster.root; r.position.copy(at); r.rotation.set(pitch, yaw, roll, 'YXZ'); r.scale.setScalar(size); r.updateMatrixWorld(true); this.yaw = yaw; r.localToWorld(this.seat.copy(SEAT)); }
  update(dt: number, input: Input) {
    this.view += ((this.active ? 1 : 0) - this.view) * (1 - Math.exp(-3.5 * dt)); if (!this.active) return; this.clock += dt; this.t += dt; const root = this.lobster.root; this.bubble.visible = this.state === 'rise';
    if (this.state === 'rise') {
      const k = smooth(this.t, .3, 3), e = k * k * (3 - 2 * k); this.frame(0); const want = Math.atan2(this.f.x, this.f.z); this.v.lerpVectors(this.home, this.p, e); this.v.x += Math.sin(this.t * 2.2) * .5 * (1 - e) * k; this.pose(this.v, this.homeYaw + Math.atan2(Math.sin(want - this.homeYaw), Math.cos(want - this.homeYaw)) * e, 0, Math.sin(this.t * 3) * .05, 1 + (SIZE - 1) * k); this.bubble.position.copy(this.v).y += 1.4; this.bubble.scale.setScalar(Math.min(1, this.t * 1.6) * (1 + Math.sin(this.t * 5) * .02));
      if (this.t > 3.1) { this.state = 'go'; this.t = 0; }
    } else if (this.state === 'go') {
      this.time += dt; this.frame(this.s); const push = input.moveY * (input.moveY > 0 ? 6 : 4), want = this.hits && this.spin > 0 ? 8 : 13 + 4.5 * this.s / this.length + push - this.f.y * 7; this.speed += (want - this.speed) * (1 - Math.exp(-(this.spin > 0 ? 6 : 1.8) * dt)); this.s += this.speed * dt;
      this.latV += (input.moveX * 11.5 - this.latV) * (1 - Math.exp(-7 * dt)); this.lat += this.latV * dt; if (Math.abs(this.lat) > LANE) { this.lat = Math.sign(this.lat) * LANE; this.latV *= -.3; }
      if (input.presses !== this.seen && this.hop <= 0) { this.hopV = 10.5; this.hop = .001; this.onHop(); } this.seen = input.presses; if (this.hop > 0) { this.hop += this.hopV * dt; this.hopV -= 27 * dt; if (this.hop <= 0) this.hop = this.hopV = 0; } this.spin = Math.max(0, this.spin - dt);
      this.frame(this.s); const pitch = -Math.asin(THREE.MathUtils.clamp(this.f.y, -1, 1)) * .9, yaw = Math.atan2(this.f.x, this.f.z), e = this.spin / .9; this.v.copy(this.p).addScaledVector(this.side, this.lat).y += .55 + this.hop + Math.sin(this.clock * 6) * .06;
      this.pose(this.v, yaw - this.latV * .035 + e * e * 6.283, pitch + (this.hop ? -this.hopV * .02 : 0), this.latV * .022 + Math.sin(this.clock * 4.3) * .03, SIZE);
      const n = Math.floor(this.s / this.length * QUIPS.length + .35); if (n > this.quip && n <= QUIPS.length) { this.quip = n; this.onQuip(n - 1); }
      for (const o of this.things) {
        if (o.gone || Math.abs(o.s - this.s) > 2.4) continue; const d = Math.abs(this.sway(o) - this.lat); if (o.kind === 'ice') { if (d < 2.4) { o.gone = .001; this.ice++; this.onIce(o.root.position); } }
        else if (d < 2.1 && this.hop < 1.1 && Math.abs(o.s - this.s) < 1.6 && !this.spin) { o.gone = .001; this.hits++; this.water = Math.max(0, this.water - 15); this.spin = .9; this.onHit(root.position); }
      }
      if (!this.water && this.spin < .1) return this.leave(); if (this.s >= this.length - .5) this.leave();
    } else { const k = Math.min(1, this.t / 1.5) ** 2; this.v.lerpVectors(this.from, this.home, k); this.pose(this.v, this.fromYaw + Math.atan2(Math.sin(this.homeYaw - this.fromYaw), Math.cos(this.homeYaw - this.fromYaw)) * k, 0, 0, SIZE + (1 - SIZE) * k); if (this.t > 1.55) { this.stop(); this.onEnd(!this.water ? 'dry' : this.ice < need ? 'warm' : 'ok'); } return; }
    // Scenery of the course
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), E = new THREE.Euler(0, 0, 0, 'YXZ'); for (let i = 0; i < this.stripes.count; i++) { this.frame((i * 9 + this.clock * 7) % (this.stripes.count * 9)); this.stripes.setMatrixAt(i, M.compose(this.p, q.setFromEuler(E.set(-Math.asin(this.f.y), Math.atan2(this.f.x, this.f.z), 0)), one)); } this.stripes.instanceMatrix.needsUpdate = true;
    for (const o of this.things) { if (o.gone) { o.gone += dt; o.root.scale.setScalar(Math.max(.01, 1 + o.gone * 3)); o.root.visible = o.gone < .15; continue; } this.frame(o.s); o.root.position.copy(this.p).addScaledVector(this.side, this.sway(o)).y += o.kind === 'ice' ? 1.3 + Math.sin(this.clock * 3 + o.s) * .2 : .6 + Math.sin(this.clock * 2.4 + o.s) * .12; if (o.kind === 'ice') o.root.rotation.set(.6, this.clock * 1.8 + o.s, 0); else o.root.rotation.set(0, Math.atan2(-this.f.x, -this.f.z) + Math.sin(this.clock + o.s) * .4, Math.sin(this.clock * 2 + o.s) * .09); }
  }
  private leave() { this.state = 'home'; this.t = 0; this.from.copy(this.lobster.root.position); this.fromYaw = this.yaw; if (Math.hypot(this.from.x - this.home.x, this.from.z - this.home.z) > 8) this.from.copy(this.home).y += 66; } // tipped out halfway: it drops back in from above all the same
  private sway(o: Thing) { return o.lat + (o.wave ? Math.sin(this.clock * 1.7 + o.s) * o.wave : 0); }
  /** Follows the course itself, a little behind, so it dives and turns with the tub. */
  camera(at: THREE.Vector3, look: THREE.Vector3) {
    if (this.view < .002) return; const back = this.s - 10.5; this.frame(Math.max(0, back)); this.camAt.copy(this.p); if (back < 0) this.camAt.addScaledVector(this.f, back); this.camAt.addScaledVector(this.side, this.lat * .55).y += 7; this.frame(this.s + 5); this.camLook.copy(this.p).addScaledVector(this.side, this.lat * .7).y += 1.6;
    if (this.state !== 'go') { const r = this.lobster.root.position, k = this.state === 'rise' ? smooth(this.t, 1.4, 3.1) : 1 - smooth(this.t, 0, .5); this.camAt.lerp(this.v.set(r.x - 9, r.y + 4, r.z + 13), 1 - k); this.camLook.lerp(this.v.copy(r).setY(r.y + 2), 1 - k); } at.lerp(this.camAt, this.view); look.lerp(this.camLook, this.view);
  }
}
/** A shower cap: a puffy dome with a ruffle. */
export function showerCap() {
  const cap = new THREE.Group(), blue = lambert(0x8fdcf0, { emissive: 0x2a5562 }), white = lambert(0xffffff, { emissive: 0x555555 }), pink = lambert(0xff7ab0, { emissive: 0x5a1c38 }), add = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; cap.add(o); };
  add(new THREE.IcosahedronGeometry(.52, 1).scale(1, .82, 1), blue, 0, .22); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832; add(new THREE.IcosahedronGeometry(.13, 0), white, Math.sin(a) * .47, 0, Math.cos(a) * .47); } for (const [x, y, z] of [[.3, .42, .3], [-.32, .36, .3], [0, .6, .2], [.38, .3, -.25], [-.3, .45, -.25]]) add(new THREE.IcosahedronGeometry(.08, 0), pink, x, y, z); cap.position.set(0, 1.98, .02); cap.rotation.x = -.08; return cap;
}
