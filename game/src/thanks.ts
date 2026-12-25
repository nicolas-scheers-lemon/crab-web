import * as THREE from 'three';
import type { Player } from './player';
import { Shrimp } from './shrimp';
import { chefHat } from './chef';
import { cowboyHat } from './sheriff';
import { tiara } from './guests';
import { lambert } from './tank';

const $ = (id: string) => document.getElementById(id)!;
const R = 8.6, TOP = 1.5, RIND = 0x2c9a40, STRIPE = 0x54c052, FLESH = 0xe6f7c6, HEART = 0xcdeba0, SEED = 0xfffbe2;
/** Where everyone lies. `yaw` is which way the head points. Climbers hang on the edge, the rest lie flat on top. */
interface Seat { color: number; x: number; z: number; yaw: number; size: number; climbs?: boolean; hat?: () => THREE.Object3D }
const round = (a: number, r: number) => ({ x: Math.sin(a) * r, z: Math.cos(a) * r });
const EDGE = [0xff7a1f, 0x7fe0d0, 0xc93fe0, 0xffd21f, 0x4a5cff, 0xff5fa8, 0x37c25a, 0xff9a76, 0xb98cff].map((color, i): Seat => { const a = .42 + i * .698; return { color, ...round(a, R + .5), yaw: a + Math.PI + (i % 3 - 1) * .22, size: .92 + (i % 3) * .08, climbs: true }; });
const OUTER = [0x2fb6ff, 0xf04a9a, 0x9be22d, 0xf7f2ea, 0xff6a3c, 0x18b8a6, 0x7a4df0, 0xffc23a, 0x2c2a3a, 0x3fd07a, 0xff8a3a].map((color, i): Seat => { const a = .1 + i * .571; return { color, ...round(a, 6.1), yaw: a + [Math.PI, 2.2, -2.5, 1.9][i % 4], size: .84 + (i % 4) * .07 }; });
const INNER: Seat[] = [
  { color: 0xe8141c, x: -.4, z: -.6, yaw: .85, size: 1.15, hat: () => { const h = new THREE.Group(), q = tiara(); q.position.y = 1.95; q.scale.set(.72, .8, .72); h.add(q); h.rotation.x = -.22; return h; } }, // you
  { color: 0x2f7df0, x: -3.3, z: -1.5, yaw: .75, size: 1, hat: chefHat }, { color: 0xf08a24, x: 3.3, z: -1.4, yaw: -.7, size: 1, hat: cowboyHat },
  { color: 0xa6e02c, x: -2.7, z: 2.2, yaw: 1.5, size: .8 }, { color: 0x9a5cff, x: 2.9, z: 2.3, yaw: -1.9, size: .85 }, { color: 0x22c3d6, x: .3, z: -4, yaw: -.5, size: .8 },
  { color: 0xff8fc4, x: -.6, z: 3.4, yaw: 2.7, size: .5 }, { color: 0xffe14a, x: 1.2, z: 3.7, yaw: -2.6, size: .5 }, { color: 0x5b7bff, x: -3.6, z: .5, yaw: 1.9, size: .5 }];
const SEATS = [...EDGE, ...OUTER, ...INNER];
/** From the middle of a shrimp to its mouth. */ const REACH = 1.3;
interface Eater { seat: Seat; root: THREE.Group; tilt: THREE.Group; shrimp: Shrimp; seed: number }
/** Lying flat is how it swims in a long jump. */
const LYING = { vel: new THREE.Vector3(), move: 'longjump', moveTime: 1, yaw: 0, crouching: false } as unknown as Player;

/** The last picture: a crowd of shrimp all over a slice of cucumber. It has a scene of its own, made the first time it is needed. */
export class Thanks {
  on = false; cam = new THREE.PerspectiveCamera(42, 1, .5, 200); private world: THREE.Scene | null = null;
  private clock = 0; private eaters: Eater[] = []; private weeds: THREE.Object3D[] = []; private fish = new THREE.Group(); private fin: THREE.Object3D[] = []; private bubbles!: THREE.InstancedMesh; private m = new THREE.Matrix4();
  get scene() { return this.world ??= this.build(); }
  /** A moment's rest, so a press meant for the conversation does not close it. */
  get ready() { return this.clock > 1.8; }
  open() { this.on = true; this.clock = 0; void this.scene; document.body.classList.add('thanks'); this.update(0, innerWidth / innerHeight); }
  close() { this.on = false; document.body.classList.remove('thanks'); }

  private mesh(g: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D, x = 0, y = 0, z = 0) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; into.add(o); return o; }
  private build() {
    const s = new THREE.Scene(), water = 0x7fd0b8; s.background = new THREE.Color(water); s.fog = new THREE.Fog(water, 26, 62);
    s.add(new THREE.HemisphereLight(0xf0fff4, 0xa8946a, 1.75)); const sun = new THREE.DirectionalLight(0xfff4dc, 2.6); sun.position.set(-12, 26, 16); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 5, far: 64 }); sun.shadow.bias = -.0008; sun.shadow.normalBias = .05; s.add(sun);
    const sand = new THREE.PlaneGeometry(140, 100, 46, 32).rotateX(-Math.PI / 2), p = sand.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), far = Math.max(0, Math.hypot(x, z) - 12); p.setY(i, Math.min(1, far / 8) * (Math.sin(x * .33) * Math.cos(z * .41) * .6 + .4)); } this.mesh(sand, lambert(0xe9d3a0), s).castShadow = false;
    s.add(this.slice());
    // Smooth pebbles, white, pink, sandy and grey
    const N = 150, pebbles = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), lambert(0xffffff), N), o = new THREE.Object3D(), tints = [0xffffff, 0xf4c8bc, 0xfaf4ea, 0xc8a878, 0x9a9aa2, 0xe8b0a4, 0xfff8f0]; pebbles.castShadow = pebbles.receiveShadow = true;
    for (let i = 0; i < N; i++) { const a = i * 2.39996, d = R + 1.6 + (i / N) ** .8 * 17, k = .22 + (i * 7 % 11) * .045; o.position.set(Math.sin(a) * d, .1 + Math.min(1, Math.max(0, d - 12) / 8) * .35, Math.cos(a) * d); o.rotation.set(0, i, 0); o.scale.set(k * 1.35, k * .75, k); o.updateMatrix(); pebbles.setMatrixAt(i, o.matrix); pebbles.setColorAt(i, new THREE.Color(tints[i % tints.length])); } s.add(pebbles);
    this.plants(s); this.pecker(s);
    SEATS.forEach((seat, i) => {
      const root = new THREE.Group(), tilt = new THREE.Group(), shrimp = new Shrimp(seat.color); root.rotation.y = seat.yaw; root.scale.setScalar(seat.size); tilt.position.y = .58; root.add(tilt); tilt.add(shrimp.root); shrimp.root.position.y = -1; s.add(root); shrimp.lying = true;
      if (seat.hat) { const hat = seat.hat(), up = new THREE.Group(); hat.position.y -= 1.9; up.add(hat); up.position.set(0, 1.62, -.3); up.rotation.x = -1.5; shrimp.wear(up); } // on the back of the head, which is the top now
     
      for (let k = 0; k < 30; k++) shrimp.update(.05, LYING); this.eaters.push({ seat, root, tilt, shrimp, seed: i * 1.7 });
    });
    this.bubbles = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), lambert(0xe8fbff, { emissive: 0x4a7a80 }), 40); this.bubbles.frustumCulled = false; s.add(this.bubbles); return s;
  }
  /** Broad, folded leaves on both sides, with thin grass far behind. */
  private plants(s: THREE.Scene) {
    const leaf = new THREE.BufferGeometry(); leaf.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -.55, .42, .16, 0, .5, 0, 0, 0, 0, 0, .5, 0, .55, .42, .16, -.55, .42, .16, 0, 1.25, -.1, 0, .5, 0, 0, .5, 0, 0, 1.25, -.1, .55, .42, .16], 3)); leaf.computeVertexNormals();
    const greens = [0x35b04a, 0x5fd052, 0x1f8f48, 0x82dc5a].map(c => lambert(c, { side: THREE.DoubleSide, emissive: 0x0a2a10 })), stem = lambert(0x2f7a3a);
    for (const [x, z, h, n] of [[-14, -3, 9, 15], [-12, -9, 12, 18], [-18, 2, 7, 12], [14.5, -7, 10, 15], [18, -1, 7, 12], [-19, -8, 13, 16], [20, -11, 13, 16], [4, -17, 7, 10], [-5, -18, 9, 12]]) {
      const bush = new THREE.Group(); bush.position.set(x, .2, z); s.add(bush); this.weeds.push(bush); this.mesh(new THREE.CylinderGeometry(.1, .2, h, 5).translate(0, h / 2, 0), stem, bush);
      for (let i = 0; i < n; i++) { const a = i * 2.4, q = this.mesh(leaf, greens[(i + Math.round(h)) % 4], bush, 0, .5 + i / n * h, 0); q.rotation.set(.55 + (1 - i / n) * .6, a, 0, 'YXZ'); q.scale.setScalar(2.3 + (i * 5 % 4) * .35); }
    }
    for (let i = 0; i < 9; i++) { const bush = new THREE.Group(); bush.position.set((i - 4) * 6.4, .2, -21 - i * 3 % 5); s.add(bush); this.weeds.push(bush); for (let k = 0; k < 6; k++) { const h = 5 + (i * 3 + k * 5) % 6, q = this.mesh(new THREE.ConeGeometry(.34, h, 3).scale(1, 1, .35).translate(0, h / 2, 0), greens[(i + k) % 3], bush, Math.sin(k * 2.4) * .7, 0, Math.cos(k * 2.4) * .7); q.rotation.set(Math.cos(k * 2.4) * .2, k * 1.7, -Math.sin(k * 2.4) * .2); } }
  }
  /** A fish that wants some too. It hangs nose down and pecks. */
  private pecker(s: THREE.Scene) {
    const olive = lambert(0x9aa05a, { side: THREE.DoubleSide }), pale = lambert(0xc6c78a, { side: THREE.DoubleSide }), f = this.fish; f.rotation.order = 'YXZ'; s.add(f);
    this.mesh(new THREE.IcosahedronGeometry(1, 1).scale(.62, .82, 2.1), olive, f, 0, 0, -2.1); this.mesh(new THREE.ConeGeometry(.55, 1.9, 6).rotateX(-Math.PI / 2).scale(1, 1.1, 1), olive, f, 0, .02, -4.4);
    const tail = new THREE.Group(); tail.position.set(0, 0, -4.9); f.add(tail); const fan = new THREE.BufferGeometry(); fan.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, .2, 0, 1.15, -1.7, 0, 0, -1.35, 0, 0, .2, 0, 0, -1.35, 0, -1.15, -1.7], 3)); fan.computeVertexNormals(); this.mesh(fan, pale, tail); this.fin.push(tail);
    const back = this.mesh(fan, pale, f, 0, .65, -1.9); back.scale.set(1, .6, .6); back.rotation.x = .7;
    for (const x of [-1, 1]) { const eye = this.mesh(new THREE.IcosahedronGeometry(.17, 1), new THREE.MeshBasicMaterial({ color: 0x08080a }), f, x * .4, .2, -.75); this.mesh(new THREE.IcosahedronGeometry(.055, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }), eye, x * .12, .07, .06); const side = new THREE.Group(); side.position.set(x * .5, -.15, -1.7); f.add(side); const w = this.mesh(fan, pale, side); w.scale.setScalar(.55); w.rotation.y = -x * .7; this.fin.push(side); }
  }
  /** The big slice, with a bite out of the edge at every climber. */
  private slice() {
    const pos: number[] = [], col: number[] = [], N = 180, c = new THREE.Color(), C = 4.7;
    const bite = (a: number) => Math.max(0, ...EDGE.map(q => { const d = Math.atan2(Math.sin(a - Math.atan2(q.x, q.z)), Math.cos(a - Math.atan2(q.x, q.z))) * R; return .85 * Math.sqrt(Math.max(0, 1 - (d / .8) ** 2)); })) * (1 - .14 * Math.abs(Math.sin(a * 34)));
    const quad = (color: number, ...q: number[][]) => { c.set(color); for (const i of [0, 1, 2, 0, 2, 3]) { pos.push(...q[i]); col.push(c.r, c.g, c.b); } }, at = (a: number, r: number, y: number) => [Math.sin(a) * r, y, Math.cos(a) * r];
    for (let j = 0; j < N; j++) {
      const a = j / N * Math.PI * 2, b = (j + 1) / N * Math.PI * 2, da = bite(a), db = bite(b), ra = R - da, rb = R - db, eaten = da + db > .2, skin = eaten ? FLESH : j % 10 < 3 ? STRIPE : RIND, ia = eaten ? ra : R - .26, ib = eaten ? rb : R - .26;
      quad(skin, at(a, ra, 0), at(b, rb, 0), at(b, rb, TOP - .1), at(a, ra, TOP - .1)); quad(skin, at(a, ra, TOP - .1), at(b, rb, TOP - .1), at(b, ib - .05, TOP), at(a, ia - .05, TOP));
      quad(FLESH, at(a, ia - .05, TOP), at(b, ib - .05, TOP), at(b, C, TOP), at(a, C, TOP)); quad(HEART, at(a, C, TOP), at(b, C, TOP), at(b, 0, TOP), at(a, 0, TOP));
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
    const o = new THREE.Group(); this.mesh(g, lambert(0xffffff, { vertexColors: true, side: THREE.DoubleSide }), o);
    const seed = new THREE.IcosahedronGeometry(.2, 0).scale(.6, .3, 1.5), pale = lambert(SEED); for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2, d = 4 - (i % 3) * .85; this.mesh(seed, pale, o, Math.sin(a) * d, TOP + .02, Math.cos(a) * d).rotation.y = a; }
    // Where the ones on top have been eating
    const hollow = (r: number, y: number, color: number, q: Seat, turn: number) => { const k = REACH * q.size, d = this.mesh(new THREE.CircleGeometry(r * q.size, 9).rotateX(-Math.PI / 2), lambert(color), o, q.x + Math.sin(q.yaw) * k, TOP + y, q.z + Math.cos(q.yaw) * k); d.castShadow = false; d.rotation.y = turn; };
    [...OUTER, ...INNER].forEach((q, i) => { const y = i * .0012; hollow(.66, .012 + y, 0xf6fde4, q, i); hollow(.52, .05 + y, 0xaad66c, q, i + .4); });
    return o;
  }
  update(dt: number, aspect: number) {
    this.clock += dt; const t = this.clock, { smoothstep } = THREE.MathUtils;
    for (const { seat: q, root, tilt, shrimp, seed } of this.eaters) {
      // Head down and nibble, then up again to chew
      const beat = (t * .5 + seed * .37) % 1, down = smoothstep(beat, 0, .1) * (1 - smoothstep(beat, .7, .82)), nibble = down * Math.sin(t * 19 + seed), creep = Math.sin(t * .7 + seed) * .12;
      shrimp.update(dt, LYING); tilt.rotation.x = (q.climbs ? -.62 : .08) + down * .3 + nibble * .05; tilt.rotation.z = Math.sin(t * 1.6 + seed) * .06;
      root.rotation.y = q.yaw + Math.sin(t * .9 + seed) * .07; root.position.set(q.x + Math.sin(q.yaw) * creep, (q.climbs ? TOP - .75 : TOP) + Math.max(0, Math.sin(t * 3.1 + seed)) * .06, q.z + Math.cos(q.yaw) * creep);
    }
    const peck = Math.max(0, Math.sin(t * 2.3)) ** 3; this.fish.rotation.set(.95 + Math.sin(t * 1.1) * .05, -.62, Math.sin(t * 1.7) * .08); this.fish.position.set(6.2, TOP + .75 - peck * .6, -4.6); this.fin.forEach((f, i) => { f.rotation.y = Math.sin(t * (i ? 9 : 5) + i) * .35; });
    this.weeds.forEach((w, i) => { w.rotation.z = Math.sin(t * .8 + i) * .04; });
    for (let i = 0; i < 40; i++) { const k = (t * (.05 + (i % 5) * .012) + i * .137) % 1, size = .07 + (i % 4) * .05; this.m.makeScale(size, size, size).setPosition((i * 7.3 % 40) - 20 + Math.sin(t + i) * .3, k * 22, -10 - (i * 5.1 % 12)); this.bubbles.setMatrixAt(i, this.m); } this.bubbles.instanceMatrix.needsUpdate = true;
    const far = Math.max(1, Math.min(2.4, 1.3 / aspect)), fog = this.scene.fog as THREE.Fog; fog.near = 26 * far; fog.far = 36 + 26 * far; const a = Math.sin(t * .16) * .16; this.cam.position.set(Math.sin(a) * 21 * far, 15 * far, Math.cos(a) * 21 * far); this.cam.lookAt(0, 1.6, .3);
    $('thanks-hint').style.opacity = this.ready ? '1' : '0';
  }
}
