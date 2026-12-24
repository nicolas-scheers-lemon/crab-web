import * as THREE from 'three';
import { Hose, Tank, lambert } from './tank';
import { rng, sway } from './world';
import { BubbleStream } from './bubbles';
const W = 32, D = 20, TOP = 50; // half width, half depth, height of the glass
const KEEP = { x0: -6, x1: 15, z0: -14, z1: 2, y: 10 }, T1 = { x: -2, z: -10, r: 3.3, y: 26 }, T2 = { x: 10.5, z: -10, r: 3.8, y: 36 };
const floorY = (x: number, z: number) => { const e = Math.min(1, (W - 1 - Math.abs(x)) / 5, (D - 1 - Math.abs(z)) / 5); return .2 + Math.max(0, e) * (.35 + .4 * Math.sin(x * .3) * Math.cos(z * .24)); };

/** Flint's tank: a toy castle, climbed by switching on bubble columns one after another. */
export class Castle extends Tank {
  waterY = 44; spawn = new THREE.Vector3(-22, 2.5, 9.5); spawnYaw = 1.75;
  hose = new Hose(new THREE.Vector3(-22, 2.4, 19), new THREE.Vector3(0, 0, -1), 0x7fd45a);
  deepHose = new Hose(new THREE.Vector3(-13, 2.4, 19), new THREE.Vector3(0, 0, -1), 0xffc93c); // to the big tank
  colors = { sky: new THREE.Color(0xdcf6ff), ground: new THREE.Color(0x7a78a8), sun: new THREE.Color(0xfff0dc), fog: new THREE.Color(0x4fc0d8), back: new THREE.Color(0x5a4654) };
  bubbles = [new THREE.Vector3(27, .5, -15), new THREE.Vector3(-28, .5, 3)];
  flintTop = new THREE.Vector3(T2.x, T2.y, T2.z); flintDown = new THREE.Vector3(4.5, 0, 9);
  // Each tap starts the column with the same number
  taps: { at: THREE.Vector3; on: boolean; spin: number; wheel: THREE.Group; paint: THREE.MeshLambertMaterial; arrow: THREE.Mesh }[] = [];
  columns = [{ x: -9.6, z: -4, y: .3, top: 13.5 }, { x: -2, z: -3.6, y: KEEP.y, top: 30.5 }, { x: T2.x, z: -3, y: KEEP.y, top: 40.5 }].map(c => ({ ...c, power: 0, stream: null as unknown as BubbleStream }));
  private clock = 0; private v = new THREE.Vector3();
  constructor() {
    super(); const { solids, leafs } = this;
    const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    const pink = lambert(0xf0a3b8), rose = lambert(0xdc7f9d), stone = lambert(0xf7cdb8), roof = lambert(0x7b5cd6), dark = lambert(0x4b3566), wood = lambert(0xc98a55);
    // Gravel
    const g = new THREE.PlaneGeometry(W * 2 - .2, D * 2 - .2, 34, 22).rotateX(-Math.PI / 2), P = g.attributes.position, r = rng(12);
    for (let i = 0; i < P.count; i++) { let x = P.getX(i), z = P.getZ(i); if (Math.abs(x) < W - 1 && Math.abs(z) < D - 1) { x += (r() - .5) * .8; z += (r() - .5) * .8; P.setX(i, x); P.setZ(i, z); } P.setY(i, floorY(x, z)); }
    this.mesh(g, lambert(0x7f9cf0), solids).castShadow = false;
    this.mesh(box(-W + .1, W - .1, -1.4, .2, -D + .1, D - .1), lambert(0x5a74cf, { fog: false })).castShadow = false; this.mesh(box(-W + .1, W - .1, -3.3, -1.4, -D + .1, D - .1), lambert(0x2f3a78, { fog: false })).castShadow = false;
    const glass = box(-W, W, -3.5, TOP, -D, D); solids.push(glass);

    // The keep, with battlements that leave room to land from the first column
    this.mesh(box(KEEP.x0, KEEP.x1, -1, KEEP.y, KEEP.z0, KEEP.z1), pink, solids); this.mesh(box(KEEP.x0 - .35, KEEP.x1 + .35, 8.4, 9.2, KEEP.z0 - .35, KEEP.z1 + .35), rose);
    const merlon = (x: number, z: number, y: number, w = 1.3) => this.mesh(box(x - w / 2, x + w / 2, y, y + 1, z - w / 2, z + w / 2), rose, solids);
    for (let x = -2.6; x < 13; x += 3.4) merlon(x, KEEP.z1 - .65, KEEP.y); for (let z = -12.5; z < 1; z += 3.4) merlon(KEEP.x1 - .65, z, KEEP.y);
    for (const x of [KEEP.x0, KEEP.x1]) { this.mesh(new THREE.CylinderGeometry(2, 2.2, 13, 8).translate(x, 5.5, KEEP.z1), stone, solids); this.mesh(new THREE.ConeGeometry(2.7, 4.4, 8).translate(x, 14.2, KEEP.z1), roof, solids); }
    for (const t of [T1, T2]) {
      this.mesh(new THREE.CylinderGeometry(t.r, t.r, t.y - 8, 10).translate(t.x, (t.y + 8) / 2, t.z), t === T1 ? stone : pink, solids);
      this.mesh(new THREE.CylinderGeometry(t.r + .3, t.r + .3, .8, 10).translate(t.x, t.y - 1.6, t.z), rose);
      for (const a of [2.3, 3.14, 3.98]) merlon(t.x + Math.sin(a) * (t.r - .7), t.z + Math.cos(a) * (t.r - .7), t.y, 1.1);
      for (let y = 14; y < t.y - 4; y += 6) for (const a of [-.75, .75]) { const w = this.mesh(new THREE.BoxGeometry(.9, 1.8, .3), dark); w.position.set(t.x + Math.sin(a) * t.r * .97, y, t.z + Math.cos(a) * t.r * .97); w.rotation.y = a; }
    }
    this.mesh(box(2, 7, .3, 5, KEEP.z1 - .1, KEEP.z1 + .15), dark); this.mesh(new THREE.CylinderGeometry(2.5, 2.5, .25, 10).rotateX(Math.PI / 2).translate(4.5, 5, KEEP.z1 + .02), dark);
    for (const x of [-2.5, 11.5]) this.mesh(box(x - .6, x + .6, 4.5, 7, KEEP.z1 - .1, KEEP.z1 + .12), dark);
    this.mesh(new THREE.CylinderGeometry(.09, .09, 6, 5).translate(T2.x, T2.y + 3, T2.z - 3), wood); this.mesh(new THREE.ConeGeometry(.9, 2.6, 3).rotateZ(-Math.PI / 2).translate(T2.x + 1.35, T2.y + 5.1, T2.z - 3), lambert(0xffd84a));
    // Wall-jump chimney on the terrace, with the second tap on its roof
    this.mesh(box(1.25, 2.25, 9.5, 18, -13, -7), stone, solids); this.mesh(box(6.25, 7.25, 9.5, 18, -13, -7), stone, solids); this.mesh(box(2.25, 6.25, 9.5, 18, -13.6, -13), rose, solids); this.mesh(box(2.25, 6.25, 16.6, 18, -13, -10.2), rose, solids);
    // Toy bricks up to the first tap
    const brick = (x: number, z: number, w: number, d: number, h: number, c: number) => { const m = lambert(c); this.mesh(box(x - w / 2, x + w / 2, -.5, h, z - d / 2, z + d / 2), m, solids); for (const a of [-1, 1]) for (const b of [-1, 1]) this.mesh(new THREE.CylinderGeometry(.62, .62, .3, 8).translate(x + a * w / 4, h + .15, z + b * d / 4), m); };
    brick(-17, 0, 6, 4.5, 2.8, 0xffc93c); brick(-24, -5, 6, 6, 5.6, 0xf2654b); brick(22, 9, 6, 4, 2.4, 0x59c36a); brick(24, 3, 4, 4, 4.8, 0xffc93c);
    // Corks floating over to the filter box
    for (const [x, y, z] of [[-10.7, 26.6, -7.5], [-18, 27.6, -12]]) { this.mesh(new THREE.CylinderGeometry(2.5, 2.1, 1, 9).translate(x, y - .5, z), wood, leafs); this.mesh(new THREE.CylinderGeometry(.04, .04, this.waterY - y, 3).translate(x, (this.waterY + y) / 2, z), stone); }
    // Two corks off the main route, each reached by flying out of a bubble column
    for (const [x, y, z] of [[-16, 12.5, 4], [23, 28, 2]]) { this.seeThrough.add(this.mesh(new THREE.CylinderGeometry(2.6, 2.2, 1, 9).translate(x, y - .5, z), lambert(0xc98a55), leafs)); this.mesh(new THREE.CylinderGeometry(.04, .04, this.waterY - y, 3).translate(x, (this.waterY + y) / 2, z), stone); }
    const grey = lambert(0x4c5670); this.mesh(box(-W + .1, -25, 21, 28, -14, -6), grey, solids); this.mesh(box(-W + .1, -W + 1.2, 28, TOP, -11, -9), grey); for (let y = 22.2; y < 27; y += 1.2) this.mesh(box(-25.1, -24.85, y, y + .5, -13, -7), dark);
    solids.push(this.hose.geometry, this.deepHose.geometry); this.group.add(this.hose.group, this.deepHose.group);
    this.bake(); this.addTaps(); this.boxWater(glass, W, D, TOP, 0x1583b0, 0x8df0ea); this.decorate();
  }
  get on() { return this.taps.filter(t => t.on).length; }
  private addTaps() {
    const pipe = lambert(0x9aa6b8), yellow = new THREE.MeshBasicMaterial({ color: 0xffe23a, fog: false });
    for (const [x, y, z] of [[-24, 9, -5], [4.25, 22, -12], [-28.6, 32, -10]]) {
      const g = new THREE.Group(); g.position.set(x, this.groundBelow(this.v.set(x, y, z), 12)?.y ?? 0, z); this.group.add(g); const paint = lambert(0xff4d3d, { emissive: 0x5a0f08 });
      const add = (geo: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D, py = 0) => { const o = new THREE.Mesh(geo, m); o.position.y = py; o.castShadow = true; into.add(o); return o; };
      add(new THREE.CylinderGeometry(.28, .36, 1.5, 7), pipe, g, .75); add(new THREE.CylinderGeometry(.5, .5, .3, 7), pipe, g, .15); const wheel = new THREE.Group(); wheel.position.y = 1.6; g.add(wheel);
      add(new THREE.TorusGeometry(.75, .14, 5, 8).rotateX(Math.PI / 2), paint, wheel); for (let i = 0; i < 2; i++) add(new THREE.BoxGeometry(1.4, .12, .18), paint, wheel).rotation.y = i * Math.PI / 2;
      const arrow = add(new THREE.ConeGeometry(.35, .7, 4).rotateX(Math.PI), yellow, g, 3.3); arrow.castShadow = false; this.taps.push({ at: g.position.clone().setY(g.position.y + 1.2), on: false, spin: 0, wheel, paint, arrow });
    }
    // Each stream comes out of a knobbly air stone
    const stone = lambert(0x3f6fb8), knob = lambert(0x6fa2e0);
    this.columns.forEach((c, i) => {
      c.stream = new BubbleStream(c.top - c.y, 1.75, 40 + i); c.stream.points.position.set(c.x, c.y + .3, c.z); this.group.add(c.stream.points);
      this.mesh(new THREE.CylinderGeometry(.85, 1.15, .4, 9).translate(c.x, c.y + .15, c.z), stone); for (let k = 0; k < 7; k++) { const a = k * .9, d = k ? .58 : 0; this.mesh(new THREE.IcosahedronGeometry(.17, 0).translate(c.x + Math.sin(a) * d, c.y + .36, c.z + Math.cos(a) * d), knob); }
    });
  }
  private decorate() {
    const r = rng(5), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3();
    const scatter = (g: THREE.BufferGeometry, m: THREE.Material, n: number, spots: number[][] | null, size: () => number, colors: number[], tilt: number) => {
      const im = new THREE.InstancedMesh(g, m, n); let i = 0, guard = 0; while (i < n && guard++ < n * 20) {
        const c = spots?.[Math.floor(r() * spots.length)], x = c ? c[0] + (r() - .5) * 5 : (r() - .5) * (W * 2 - 3), z = c ? c[1] + (r() - .5) * 5 : (r() - .5) * (D * 2 - 3); if (Math.abs(x) > W - 1 || Math.abs(z) > D - 1) continue;
        const h = this.groundBelow(p.set(x, 30, z), 40); if (!h || h.y > 1.3) continue; const k = size(); im.setMatrixAt(i, M.compose(p.set(x, h.y - .05, z), q.setFromEuler(e.set((r() - .5) * tilt, r() * 6.3, (r() - .5) * tilt)), s.set(k, k, k))); im.setColorAt(i, new THREE.Color(colors[Math.floor(r() * colors.length)])); i++;
      } im.count = i; im.castShadow = im.receiveShadow = true; im.frustumCulled = false; this.group.add(im);
    };
    scatter(new THREE.IcosahedronGeometry(.3, 0), lambert(0xffffff), 260, null, () => .4 + r() * .8, [0xffffff, 0xff9ec0, 0x5fe0d0, 0xffe07a, 0xb49cff], 6);
    // Coral fans and kelp, kept out of the way of the climb
    const strip = (pts: number[]) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); g.computeVertexNormals(); return g; };
    const coral: number[] = []; for (let k = 0; k < 7; k++) { const a = k * .9, h = 1.6 + (k % 3) * .7, x = Math.sin(a) * .9, z = Math.cos(a) * .9, w = .22; coral.push(-w, 0, 0, w, 0, 0, x * 1.3, h, z * 1.3, 0, 0, -w, 0, 0, w, x * 1.3, h, z * 1.3); }
    scatter(strip(coral), lambert(0xffffff, { side: THREE.DoubleSide }), 46, [[26, -12], [-28, -15], [29, 15], [29, -5]], () => .7 + r() * .9, [0xff7a59, 0xffa23c, 0xff5f9a], .3);
    const kelp: number[] = []; for (let y = 0; y < 18; y += 1.5) { const x = Math.sin(y * .5) * .3, x2 = Math.sin((y + 1.5) * .5) * .3, w = .5 * (1 - y / 20), w2 = .5 * (1 - (y + 1.5) / 20); kelp.push(x - w, y, 0, x + w, y, 0, x2 + w2, y + 1.5, 0, x - w, y, 0, x2 + w2, y + 1.5, 0, x2 - w2, y + 1.5, 0); }
    scatter(strip(kelp), sway(lambert(0xffffff, { side: THREE.DoubleSide, emissive: 0x0c3a28 }), .03), 34, [[30, -17], [-28, 14], [-21, -17], [30, -3]], () => .6 + r() * .8, [0x2fae7a, 0x49c98a, 0x238f74], .05);
  }
  turnOff(i: number) { const t = this.taps[i], c = this.columns[i]; t.on = false; t.spin = 0; t.paint.color.set(0xff4d3d); t.paint.emissive.set(0x5a0f08); t.arrow.visible = true; c.power = 0; c.stream.update(0); }
  /** Returns which tap was just turned on, or -1. */
  touch(chest: THREE.Vector3) { const i = this.taps.findIndex(t => !t.on && t.at.distanceToSquared(chest) < 5.3); if (i >= 0) this.turnOn(i); return i; }
  turnOn(i: number, atOnce = false) { const t = this.taps[i]; t.on = true; t.paint.color.set(0x4be0b0); t.paint.emissive.set(0x0c5a40); t.arrow.visible = false; if (atOnce) this.columns[i].power = 1; else t.spin = 14; }
  lift(p: THREE.Vector3) { for (const c of this.columns) if (c.power > .6 && Math.hypot(p.x - c.x, p.z - c.z) < 2 && p.y > c.y - 1.5 && p.y < c.top + .5) return c; return null; }
  update(dt: number) {
    this.clock += dt; this.taps.forEach((t, i) => { t.wheel.rotation.y += t.spin * dt; t.spin *= Math.exp(-1.6 * dt); t.arrow.position.y = 3.3 + Math.sin(this.clock * 4 + i) * .2; t.arrow.rotation.y = this.clock * 2; });
    this.columns.forEach((c, i) => { if (this.taps[i].on) c.power = Math.min(1, c.power + dt * .8); c.stream.update(c.power); });
  }
}
