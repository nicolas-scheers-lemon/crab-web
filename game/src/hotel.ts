import * as THREE from 'three';
import { Hose, Tank, lambert } from './tank';
import { rng, sway } from './world';
import { BubbleStream } from './bubbles';
const W = 46, D = 32, TOP = 70, BACK = -31.9; // half width, half depth, glass height
/** The ballroom floor: 10 by 6 tiles in front of the entrance. */
export const FLOOR = { x0: -12, z0: 2, nx: 10, nz: 6, size: 2.4, y: .8 };
/** Heights of the two terraces and the top of the clock tower. */
export const TERRACE = 12, ROOF = 27, TOWER = { x: 0, z: -24, r: 6.2, y: 44 };
export const FOUNTAIN = { x: -21, z: 9, r: 3.6, y: 1.5 }, STAGE = { x: 34, z: 6, r: 7.6, y: 1.5 };
/** Pillows and parasols: springy to land on. `y` is the top. */
export const SPRINGS = [{ x: -39, z: -13, y: 2.6, r: 2.7 }, { x: 37.5, z: -13, y: 4.2, r: 2.6 }, { x: 41.5, z: -19, y: 6.4, r: 2.6 }];
export const TOPIARY = { x: -39.5, z: -23, y: 10 }, KIOSK = { x: 38.5, z: -27.5, y: 12 };
const STEPS = [[-30.6, 4, 2.8], [-30.6, -2.6, 5.4], [-30.6, -9.2, 8], [-30.6, -15.8, 10.4]]; // the suitcases: x, z, height
const LEDGES = [[-1.5, 29.8], [-.75, 32.6], [0, 35.4], [.75, 38.2], [1.5, 41.2]]; // round the tower: angle, height
const floorY = (x: number, z: number) => { const e = Math.min(1, (W - 1 - Math.abs(x)) / 5, (D - 1 - Math.abs(z)) / 5); return .22 + Math.max(0, e) * (.16 + .12 * Math.sin(x * .3) * Math.cos(z * .24)); };
export const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
/** A flat star, `r` from the middle to a point. */
function star(r: number) { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, d = i % 2 ? r * .45 : r; if (i) s.lineTo(Math.sin(a) * d, Math.cos(a) * d); else s.moveTo(0, d); } s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: r * .3, bevelEnabled: false }); }

/** The Grand Hotel: a faded palace like a wedding cake, with a garden, a bandstand, a pool and a clock tower. */
export class Hotel extends Tank {
  waterY = 63; limit = 62; reach: [number, number] = [40, 190]; spawn = new THREE.Vector3(-38, 2.6, 19); spawnYaw = 2.05;
  hose = new Hose(new THREE.Vector3(-38, 2.5, 31), new THREE.Vector3(0, 0, -1), 0xd46af0);
  colors = { sky: new THREE.Color(0xfff0f4), ground: new THREE.Color(0x9a86a8), sun: new THREE.Color(0xffeccc), fog: new THREE.Color(0x7fd6dc), back: new THREE.Color(0x5a4654) };
  bubbles = [new THREE.Vector3(43, .5, 27), new THREE.Vector3(-43, .5, -28), new THREE.Vector3(FOUNTAIN.x, 5, FOUNTAIN.z)];
  /** The guest lifts. */
  columns = [{ x: 30.6, z: -11, y: .3, top: 15.2 }, { x: 23, z: -23, y: TERRACE, top: 30.2 }]; private streams: BubbleStream[] = [];
  /** Extra springy things that move about. */ springs: { x: number; z: number; y: number; r: number }[] = SPRINGS.map(s => ({ ...s }));
  private lamps: THREE.MeshBasicMaterial[] = []; private bulbs: THREE.Mesh[] = []; private stars: { mesh: THREE.Mesh; m: THREE.MeshLambertMaterial; pop: number }[] = []; private hands: THREE.Group[] = []; private clock = 0; private glow = 0;
  constructor() {
    super(); const { solids, leafs } = this;
    const cream = lambert(0xfbe6cf), rose = lambert(0xf2a0a8), blush = lambert(0xf8c4bd), mint = lambert(0x7fd0bd), teal = lambert(0x2f8f95), dark = lambert(0x5b3a5e), gold = lambert(0xffc93c, { emissive: 0x5a3e00 }), white = lambert(0xffffff, { emissive: 0x333333 });
    // Lawn
    const g = new THREE.PlaneGeometry(W * 2 - .2, D * 2 - .2, 44, 30).rotateX(-Math.PI / 2), P = g.attributes.position, r = rng(31);
    for (let i = 0; i < P.count; i++) { let x = P.getX(i), z = P.getZ(i); if (Math.abs(x) < W - 1 && Math.abs(z) < D - 1) { x += (r() - .5) * .9; z += (r() - .5) * .9; P.setX(i, x); P.setZ(i, z); } P.setY(i, floorY(x, z)); }
    this.mesh(g, lambert(0x86cf8c), solids).castShadow = false; this.mesh(box(-W + .1, W - .1, -3.4, .05, -D + .1, D - .1), lambert(0x4f7f78, { fog: false })).castShadow = false;
    const glass = box(-W, W, -3.5, TOP, -D, D); solids.push(glass);
    // A low slab with sloping sides, so you can run straight up onto it
    const slab = (x0: number, x1: number, z0: number, z1: number, y: number, m: THREE.Material, out = 1.7) => { const s = box(x0 - out, x1 + out, -.6, y, z0 - out, z1 + out), Q = s.attributes.position; for (let i = 0; i < Q.count; i++) if (Q.getY(i) > 0) { const x = Q.getX(i), z = Q.getZ(i); Q.setX(i, x < (x0 + x1) / 2 ? x0 : x1); Q.setZ(i, z < (z0 + z1) / 2 ? z0 : z1); } const flat = s.toNonIndexed(); flat.computeVertexNormals(); return this.mesh(flat, m, solids); };
    slab(-13.4, 13.4, -4, 17.8, FLOOR.y, cream);
    // The ground floor, with an open lobby in the middle
    for (const s of [-1, 1]) this.mesh(box(Math.min(s * 9, s * 26), Math.max(s * 9, s * 26), -1, TERRACE, BACK, -4), rose, solids);
    this.mesh(box(-9, 9, -1, TERRACE, BACK, -15), blush, solids); this.mesh(box(-9, 9, 10.2, TERRACE, -15, -4), rose, solids); this.mesh(box(-9, 9, -.5, .84, -15, -4), teal, solids);
    this.mesh(box(-26.5, 26.5, 11, 11.8, -4.2, -3.6), white); for (const s of [-1, 1]) this.mesh(box(Math.min(s * 26, s * 26.6), Math.max(s * 26, s * 26.6), 11, 11.8, BACK, -3.6), white);
    for (const x of [-9, -4.6, 4.6, 9]) { this.mesh(new THREE.CylinderGeometry(.62, .75, 9.4, 8).translate(x, 5.5, -4.2), white, leafs); this.mesh(box(x - 1, x + 1, 9.7, 10.4, -5, -3.4), gold); this.mesh(box(x - 1, x + 1, .8, 1.3, -5.1, -3.3), gold); }
    // Reception: a desk, a bell and a wall of keys
    this.mesh(box(-3.6, 3.6, .8, 2.15, -8.9, -7.5), dark, solids); this.mesh(box(-3.9, 3.9, 2.15, 2.4, -9.1, -7.3), gold, solids); this.mesh(new THREE.SphereGeometry(.3, 7, 4, 0, 6.3, 0, 1.6).translate(2.6, 2.4, -8.2), white);
    this.mesh(box(-5.4, 5.4, 3, 8.6, -15.05, -14.7), dark); for (let i = 0; i < 7; i++) for (let k = 0; k < 4; k++) { this.mesh(box(-4.9 + i * 1.42, -3.75 + i * 1.42, 3.4 + k * 1.3, 4.3 + k * 1.3, -14.75, -14.6), k === 3 && i === 3 ? gold : blush); if ((i * 3 + k) % 4) this.mesh(new THREE.TorusGeometry(.13, .05, 4, 6).translate(-4.3 + i * 1.42, 3.8 + k * 1.3, -14.5), gold); }
    this.mesh(box(-1.7, 1.7, .84, .9, -7.4, 1), lambert(0xe0486a)).castShadow = false;
    // Upper floor, tower and the clock
    this.mesh(box(-19, 19, TERRACE, ROOF, BACK, -14), cream, solids); this.mesh(box(-19.4, 19.4, 25.6, 26.4, BACK, -13.6), rose);
    this.mesh(new THREE.CylinderGeometry(TOWER.r, TOWER.r, TOWER.y - ROOF, 12).translate(0, (TOWER.y + ROOF) / 2, TOWER.z), blush, solids); this.mesh(new THREE.CylinderGeometry(TOWER.r + .35, TOWER.r + .35, .8, 12).translate(0, TOWER.y - .9, TOWER.z), rose);
    for (const [a, y] of LEDGES) { const x = Math.sin(a) * 7.8, z = TOWER.z + Math.cos(a) * 7.8; this.mesh(new THREE.CylinderGeometry(2.1, 1.3, .8, 8).translate(x, y - .4, z), white, leafs); this.mesh(new THREE.CylinderGeometry(2.2, 2.2, .25, 8).translate(x, y - .5, z), gold); }
    const face = new THREE.Group(); face.position.set(0, 39.8, TOWER.z + TOWER.r + .05); this.group.add(face); const put = (q: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D = face) => { const o = new THREE.Mesh(q, m); into.add(o); return o; };
    const lit = this.lamp(0xfff3c4); put(new THREE.CylinderGeometry(2.7, 2.7, .3, 14).rotateX(Math.PI / 2), gold); put(new THREE.CylinderGeometry(2.35, 2.35, .36, 14).rotateX(Math.PI / 2), lit); for (let i = 0; i < 12; i++) put(new THREE.BoxGeometry(.16, .42, .1).translate(0, 1.95, .22).rotateZ(-i * Math.PI / 6), dark);
    for (const [l, w] of [[1.25, .26], [1.85, .16]]) { const h = new THREE.Group(); h.position.z = .26; face.add(h); put(new THREE.BoxGeometry(w, l, .1).translate(0, l / 2, 0), dark, h); this.hands.push(h); }
    for (const x of [-15, -9.5, 9.5, 15]) this.window(x, 18, -14, lit, white, teal); for (const x of [-22, -16.5, 16.5, 22]) this.window(x, 5.4, -4, lit, white, teal);
    // The big window in the middle belongs to the Baroness
    this.mesh(box(-3.4, 3.4, 13.6, 14.4, -14.4, -12.9), gold); this.mesh(box(-2.6, 2.6, 14.4, 20.6, -14.1, -13.92), dark); for (const s of [-1, 1]) this.mesh(box(Math.min(s * 2.6, s * 3.4), Math.max(s * 2.6, s * 3.4), 14.4, 21, -14.1, -13.5), mint); this.mesh(new THREE.CylinderGeometry(3.4, 3.4, .5, 10, 1, false, Math.PI / 2, Math.PI).rotateX(-Math.PI / 2).translate(0, 20.8, -13.8), gold);
    // Railings: solid, but nothing the camera minds
    const rail = (x0: number, x1: number, y: number, z: number) => { this.mesh(box(x0, x1, y + .85, y + 1.1, z - .2, z + .2), white, leafs); for (let x = x0 + .4; x < x1; x += 1.3) this.mesh(new THREE.CylinderGeometry(.13, .2, .9, 5).translate(x, y + .42, z), white, leafs); };
    rail(-25.8, 25.8, TERRACE, -4.4); rail(-18.8, 18.8, ROOF, -14.5);
    // Five stars over the big window, all of them out
    const plate = this.mesh(box(-9.4, 9.4, 21.9, 25.2, -14.1, -13.7), dark); plate.castShadow = false;
    for (let i = 0; i < 5; i++) { const m = lambert(0x6d5470), mesh = new THREE.Mesh(star(1.35), m); mesh.position.set((i - 2) * 3.5, 23.5, -13.65); mesh.castShadow = true; this.group.add(mesh); this.stars.push({ mesh, m, pop: 0 }); }
    // A stair of suitcases somebody never came back for
    const LUGGAGE = [0xe2674f, 0x3f8fc4, 0xf2b63d, 0x8a5fc0]; STEPS.forEach(([x, z, h], i) => {
      let y = -.2; for (let k = 0; k <= i; k++) { const top = -.2 + (h + .2) * (k + 1) / (i + 1), m = lambert(LUGGAGE[(i + k) % 4]), n = (k % 2) * .2; this.mesh(box(x - 2.9 + n, x + 2.9 - n, y, top, z - 2.6 + n, z + 2.6 - n), m, solids); for (const s of [-1.5, 1.5]) this.mesh(box(x + s - .25, x + s + .25, y - .02, top + .05, z - 2.68, z + 2.68), dark); this.mesh(box(x - 3.05, x - 2.85, (y + top) / 2 - .2, (y + top) / 2 + .15, z - .8, z + .8), gold); y = top; } });
    // Fountain
    const bx = FOUNTAIN.x, bz = FOUNTAIN.z; this.mesh(new THREE.CylinderGeometry(FOUNTAIN.r + .6, FOUNTAIN.r + 1.2, 1.1, 12).translate(bx, .4, bz), white, solids); this.mesh(new THREE.CylinderGeometry(FOUNTAIN.r, FOUNTAIN.r, .2, 12).translate(bx, .95, bz), lambert(0x59c8e6, { emissive: 0x104858 })); this.mesh(new THREE.CylinderGeometry(1.8, 1.2, 1.2, 10).translate(bx, 1, bz), gold, solids);
    // Bandstand, with a scallop behind it
    const st = STAGE; { const s = new THREE.CylinderGeometry(st.r, st.r + 2.4, st.y + .5, 14).translate(st.x, st.y / 2 - .25, st.z); this.mesh(s, blush, solids); this.mesh(new THREE.CylinderGeometry(st.r + .1, st.r + .1, .3, 14).translate(st.x, st.y - .3, st.z), gold); }
    for (let i = 0; i < 9; i++) { const a = (i - 4) * .3, m = i % 2 ? white : rose; this.mesh(new THREE.ConeGeometry(1.35, 9.5, 5).rotateX(Math.PI).translate(0, 4.75, 0).scale(.55, 1, 1).rotateX(a).translate(42.6, 1, st.z), m); } this.mesh(box(41.8, 43.4, -.5, 2.4, st.z - 3, st.z + 3), gold, solids);
    // Pillows, topiary, parasols and the pool bar
    const pillow = (x: number, y: number, z: number, c: number, turn: number) => this.mesh(new THREE.SphereGeometry(1, 8, 5).scale(2.9, .72, 2.5).rotateY(turn).translate(x, y, z), lambert(c), leafs); const s0 = SPRINGS[0]; pillow(s0.x, .5, s0.z, 0xf3a5c0, 0); pillow(s0.x, 1.25, s0.z, 0xffffff, .5); pillow(s0.x, 1.95, s0.z, 0x9fd8f0, 1);
    const leaf = lambert(0x3fa66b), leaf2 = lambert(0x58bd74), wood = lambert(0xb87a4a); const t = TOPIARY; this.mesh(new THREE.CylinderGeometry(3.4, 3.8, 4.6, 8).translate(t.x, 2, t.z), leaf, solids); this.mesh(new THREE.CylinderGeometry(.6, .6, 2, 6).translate(t.x, 5, t.z), wood, solids); this.mesh(new THREE.CylinderGeometry(2.5, 3, 4.2, 8).translate(t.x, t.y - 2.1, t.z), leaf2, solids);
    for (const [i, c] of [[1, 0xff8a5c], [2, 0x4fc3d9]] as const) { const p = SPRINGS[i], m = lambert(c, { side: THREE.DoubleSide }); this.mesh(new THREE.CylinderGeometry(.12, .12, p.y, 5).translate(p.x, p.y / 2, p.z), white); this.mesh(new THREE.ConeGeometry(2.9, 1.1, 8, 1, true).translate(p.x, p.y - .5, p.z), m, leafs); this.mesh(new THREE.IcosahedronGeometry(.25, 0).translate(p.x, p.y + .1, p.z), gold); }
    const k = KIOSK; this.mesh(box(k.x - 4.6, k.x + 4.6, -.5, k.y - 1, BACK, k.z + 2.6), mint, solids); this.mesh(box(k.x - 5.2, k.x + 5.2, k.y - 1, k.y, BACK, k.z + 3.6), white, solids); this.mesh(box(k.x - 2.8, k.x + 2.8, 2.4, 6.2, k.z + 2.5, k.z + 2.75), dark); this.mesh(box(k.x - 3.3, k.x + 3.3, 1.7, 2.4, k.z + 2.4, k.z + 3.6), wood); for (let i = 0; i < 4; i++) this.mesh(new THREE.CylinderGeometry(.22, .16, .9, 6).translate(k.x - 2 + i * 1.3, 2.85, k.z + 3), [gold, rose, teal, white][i]);
    this.mesh(box(32.8, 36.2, .1, .5, -21.5, -15), white); this.mesh(box(33.2, 35.8, .3, .56, -21.1, -15.4), lambert(0x4ac6ea, { emissive: 0x104858 })); for (const z of [-11.5, -9]) { this.mesh(new THREE.BoxGeometry(1.4, .2, 3).translate(42.6, .9, z), white, leafs); this.mesh(new THREE.BoxGeometry(1.4, .2, 1.4).rotateZ(.7).translate(43.6, 1.4, z), rose); }
    // Round and pointed bushes, and a lamp at every corner of the dance floor
    for (const [x, z, h, kind] of [[-17, 21, 1.5, 0], [17, 24, 1.5, 0], [-17.5, -.5, 2, 1], [17.5, -.5, 2, 1], [-43, 6, 2, 1], [24, 27, 1.4, 0], [-26, 27, 1.7, 0], [43, 17, 1.8, 0], [-8, 28.5, 1.2, 0], [9, 28.5, 1.2, 0]]) this.mesh(kind ? new THREE.ConeGeometry(h, h * 3.2, 7).translate(x, h * 1.55, z) : new THREE.IcosahedronGeometry(h * 1.15, 1).translate(x, h, z), kind ? leaf2 : leaf, leafs);
    const COLORS = [0xffd76a, 0xff8fb0, 0x8fe8ff, 0xb8ff9a]; for (const [i, [x, z]] of [[-15.6, 1], [15.6, 1], [-15.6, 18.4], [15.6, 18.4]].entries()) { this.mesh(new THREE.CylinderGeometry(.16, .24, 7.4, 6).translate(x, 3.6, z), dark, leafs); this.mesh(new THREE.IcosahedronGeometry(.62, 0).translate(x, 7.6, z), this.lamp(COLORS[i])).castShadow = false; }
    // Strings of bulbs between them, for special evenings
    const ends = [[-15.6, 1], [-15.6, 18.4], [15.6, 18.4], [15.6, 1]]; for (const [a, b] of [[0, 1], [1, 2], [2, 3], [0, 2], [1, 3]]) for (let i = 1; i < 12; i++) { const q = i / 12, o = this.mesh(new THREE.IcosahedronGeometry(.24, 0), this.lamp(COLORS[i % 4])); o.castShadow = false; o.position.set(ends[a][0] + (ends[b][0] - ends[a][0]) * q, 7.4 + (a === 0 && b === 2 || a === 1 && b === 3 ? 4 * Math.sin(q * Math.PI) : -1.6 * Math.sin(q * Math.PI)), ends[a][1] + (ends[b][1] - ends[a][1]) * q); this.bulbs.push(o); }
    solids.push(this.hose.geometry); this.group.add(this.hose.group); this.bake();
    this.columns.forEach((c, i) => { const s = new BubbleStream(c.top - c.y, 1.75, 90 + i); s.points.position.set(c.x, c.y + .3, c.z); this.group.add(s.points); this.streams.push(s); this.mesh(new THREE.CylinderGeometry(1.7, 2, .35, 10).translate(c.x, c.y + .1, c.z), gold); });
    this.boxWater(glass, W, D, TOP, 0x2a8fb0, 0xb4f0e4); this.decorate(); this.setParty(0);
  }
  private lamp(color: number) { const m = new THREE.MeshBasicMaterial({ color }); m.userData.on = new THREE.Color(color); this.lamps.push(m); return m; }
  private window(x: number, y: number, z: number, lit: THREE.Material, frame: THREE.Material, shutter: THREE.Material) {
    this.mesh(box(x - 1.3, x + 1.3, y - 2, y + 2, z, z + .12), frame); this.mesh(box(x - 1, x + 1, y - 1.7, y + 1.7, z, z + .2), lit).castShadow = false; this.mesh(box(x - .1, x + .1, y - 1.7, y + 1.7, z, z + .28), frame); for (const s of [-1, 1]) this.mesh(box(x + s * 1.75 - .42, x + s * 1.75 + .42, y - 2, y + 2, z, z + .3), shutter); this.mesh(box(x - 1.7, x + 1.7, y - 2.4, y - 2, z, z + .6), frame);
  }
  private decorate() {
    const r = rng(17), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3();
    const scatter = (g: THREE.BufferGeometry, m: THREE.Material, n: number, spots: number[][] | null, size: () => number, colors: number[], tilt: number) => {
      const im = new THREE.InstancedMesh(g, m, n); let i = 0, guard = 0; while (i < n && guard++ < n * 20) {
        const c = spots?.[Math.floor(r() * spots.length)], x = c ? c[0] + (r() - .5) * 5 : (r() - .5) * (W * 2 - 3), z = c ? c[1] + (r() - .5) * 5 : (r() - .5) * (D * 2 - 3); if (Math.abs(x) > W - 1 || Math.abs(z) > D - 1) continue;
        const h = this.groundBelow(p.set(x, 60, z), 70); if (!h || h.y > .6) continue; const k = size(); im.setMatrixAt(i, M.compose(p.set(x, h.y - .05, z), q.setFromEuler(e.set((r() - .5) * tilt, r() * 6.3, (r() - .5) * tilt)), s.set(k, k, k))); im.setColorAt(i, new THREE.Color(colors[Math.floor(r() * colors.length)])); i++;
      } im.count = i; im.castShadow = im.receiveShadow = true; im.frustumCulled = false; this.group.add(im);
    };
    const tri = (v: number[]) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g; };
    const tuft: number[] = []; for (let k = 0; k < 5; k++) { const a = k * 1.26, x = Math.sin(a) * .35, z = Math.cos(a) * .35; tuft.push(-.09, 0, 0, .09, 0, 0, x, .8 + (k % 2) * .3, z); }
    scatter(tri(tuft), sway(lambert(0xffffff, { side: THREE.DoubleSide }), .06), 420, null, () => .5 + r() * .7, [0x5fb873, 0x79cf84, 0x4da468], .2);
    // Anemone flowers in beds
    const bloom: number[] = []; for (let k = 0; k < 6; k++) { const a = k * 1.047, b = a + .8, y = .75; bloom.push(0, y - .15, 0, Math.sin(a) * .42, y + .1, Math.cos(a) * .42, Math.sin(b) * .42, y + .1, Math.cos(b) * .42); } bloom.push(-.04, 0, 0, .04, 0, 0, 0, .7, 0, 0, 0, -.04, 0, 0, .04, 0, .7, 0);
    scatter(tri(bloom), sway(lambert(0xffffff, { side: THREE.DoubleSide }), .05), 170, [[-21, 2.5], [-15, 24], [18, 21], [-27, 14], [41, 25], [-41, 0], [33, 19], [2, 29], [28, -3]], () => .7 + r() * .8, [0xff7fa6, 0xffd24a, 0xffffff, 0xff9a5c, 0xb58cff], .3);
    const kelp: number[] = []; for (let y = 0; y < 16; y += 1.5) { const x = Math.sin(y * .5) * .3, x2 = Math.sin((y + 1.5) * .5) * .3, w = .5 * (1 - y / 18), w2 = .5 * (1 - (y + 1.5) / 18); kelp.push(x - w, y, 0, x + w, y, 0, x2 + w2, y + 1.5, 0, x - w, y, 0, x2 + w2, y + 1.5, 0, x2 - w2, y + 1.5, 0); }
    scatter(tri(kelp), sway(lambert(0xffffff, { side: THREE.DoubleSide, emissive: 0x0c3a28 }), .03), 40, [[-43, -29], [-33, -28], [43, 29], [31, -28]], () => .6 + r() * .8, [0x2fae7a, 0x49c98a, 0x238f74], .05);
  }
  /** Lights this many stars over the entrance. */
  setStars(n: number, quiet = false) { this.stars.forEach((s, i) => { const on = i < n; if (on && s.m.color.getHex() !== 0xffd23a) { s.m.color.set(0xffd23a); s.m.emissive.set(0xa06a00); if (!quiet) s.pop = 1; } else if (!on) { s.m.color.set(0x6d5470); s.m.emissive.set(0); } }); }
  /** 0 is an ordinary day, 1 is the night of the ball. */
  setParty(k: number) { this.glow = k; for (const b of this.bulbs) b.visible = k > .05; for (const m of this.lamps) m.color.copy(m.userData.on as THREE.Color).multiplyScalar(.72 + .28 * k); }
  lift(p: THREE.Vector3) { for (const c of this.columns) if (Math.hypot(p.x - c.x, p.z - c.z) < 2 && p.y > c.y - 1.5 && p.y < c.top + .5) return c; return null; }
  bounce(p: THREE.Vector3) { return this.springs.some(s => Math.hypot(p.x - s.x, p.z - s.z) < s.r && p.y > s.y - .9 && p.y < s.y + .35); }
  update(dt: number) {
    this.clock += dt; const t = this.clock; for (const s of this.streams) s.update(1); this.hands[0].rotation.z = -t * .02; this.hands[1].rotation.z = -t * .24;
    this.stars.forEach((s, i) => { s.pop = Math.max(0, s.pop - dt * .7); s.mesh.scale.setScalar(1 + Math.sin(s.pop * Math.PI) * 1.1); s.mesh.rotation.z = Math.sin(s.pop * 9) * .5 + Math.sin(t * 1.4 + i) * .04; });
    if (this.glow > .05) this.bulbs.forEach((b, i) => b.scale.setScalar(1 + .3 * Math.sin(t * 4 + i * 1.7)));
  }
}
