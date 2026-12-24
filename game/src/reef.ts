import * as THREE from 'three';
import { Hose, Tank, lambert } from './tank';
import { rng, sway, time } from './world';
import { BubbleStream } from './bubbles';
import { Fish } from './fish';
import { clearView } from './seethrough';
import { Twingo } from './twingo';
import { Lobster, TUB } from './lobster';
const W = 60, D = 34, TOP = 68, NX = 48, NZ = 28; // half width, half depth, glass height, grid cells
const smooth = (a: number, b: number, v: number) => THREE.MathUtils.smoothstep(v, a, b);
export const HOLE = { x: -20, z: 4, r: 9 }; const HOSE = { x: -44, z: 33 }, CAR = { x: -42, z: 2, yaw: .75 }, CHEST = { x: -23.5, z: 4 }, STACK = { x: 31, z: -14 };
export const JELLY_STAIR = [[17, 5, 28.5], [20.5, 12.5, 24], [18, 20, 19], [22, 27.5, 14], [19, 34.5, 9], [22, 42, 14.5], [18, 49.5, 19], [21.5, 56, 24]]; // the first five reach the shelf, the rest go on to the surface
export interface Jelly { root: THREE.Group; bell: THREE.Mesh; at: THREE.Vector3; drift: number; dent: number }
/** How far inside the rock shelf a point is. Negative over the open water and over the hole. */
export function inShelf(x: number, z: number) {
  const a = Math.atan2(x - HOLE.x, z - HOLE.z);
  return Math.min(13 + 4.5 * Math.sin(z * .13 + 1) + 2 * Math.sin(z * .37) - x, Math.hypot(x - HOLE.x, z - HOLE.z) - HOLE.r - Math.sin(a * 3) * 1.1);
}
const shelfTop = (x: number, z: number) => 40 + (1.5 * Math.sin(x * .12 + .6) * Math.cos(z * .14) + .6 * Math.sin(x * .3 + z * .21)) * smooth(9, 18, Math.hypot(x - HOSE.x, z - 27)) * smooth(0, 6, inShelf(x, z));
const shelfUnder = (x: number, z: number) => shelfTop(x, z) - 3 - 5 * smooth(0, 13, inShelf(x, z)) - 1.6 * (Math.sin(x * .41 + z * .2) + Math.sin(z * .53 - x * .17)) * smooth(2, 9, inShelf(x, z));
const seabed = (x: number, z: number) => .2 + Math.min(1, (W - Math.abs(x)) / 7, (D - Math.abs(z)) / 7) * (1.5 + 1.1 * Math.sin(x * .13) * Math.cos(z * .17 + .5) + .5 * Math.sin(x * .29 + z * .11));
const geo = (v: number[], idx?: number[]) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); if (idx) g.setIndex(idx); g.computeVertexNormals(); return g; };
/** An uneven rock pillar through the given [radius, height] rings, closed at both ends. */
function pillar(x: number, z: number, rings: number[][], seed: number, sides = 8) {
  const r = rng(seed), v: number[] = [], idx: number[] = [], off = Array.from({ length: sides }, () => [r() * .45, .88 + r() * .24]);
  for (const [rad, y] of rings) for (let j = 0; j < sides; j++) { const a = (j + off[j][0]) / sides * 6.2832, q = rad * off[j][1] * (.95 + r() * .1); v.push(x + Math.sin(a) * q, y, z + Math.cos(a) * q); }
  const n = rings.length; v.push(x, rings[n - 1][1], z, x, rings[0][1], z);
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < sides; j++) { const a = i * sides + j, b = i * sides + (j + 1) % sides; idx.push(a, b, b + sides, a, b + sides, a + sides); }
  for (let j = 0; j < sides; j++) { idx.push((n - 1) * sides + j, (n - 1) * sides + (j + 1) % sides, n * sides, (j + 1) % sides, j, n * sides + 1); } return geo(v, idx);
}

/** The big tank: sunny shallows on a shelf of rock, and an open deep around and underneath it. */
export class Reef extends Tank {
  waterY = 62; limit = 80; reach: [number, number] = [28, 165]; spawn = new THREE.Vector3(HOSE.x, 42.5, 20); spawnYaw = 1.9;
  hose = new Hose(new THREE.Vector3(HOSE.x, 42.2, HOSE.z), new THREE.Vector3(0, 0, -1), 0xffc93c); /** The pink hose, to the Grand Hotel. */ grandHose = new Hose(new THREE.Vector3(-54.5, 42.2, HOSE.z), new THREE.Vector3(0, 0, -1), 0xd46af0);
  colors = { sky: new THREE.Color(0xe6fbff), ground: new THREE.Color(0x8a8f9c), sun: new THREE.Color(0xfff3da), fog: new THREE.Color(0x49bdd6), back: new THREE.Color(0x5a4654) };
  abyss = { sky: new THREE.Color(0x86b4ee), ground: new THREE.Color(0x2c4a78), sun: new THREE.Color(0xb4dcff), fog: new THREE.Color(0x125a86) };
  bubbles = [new THREE.Vector3(50, 1, -26), new THREE.Vector3(-52, 1, 10), new THREE.Vector3(-34, 41, -22)];
  deck = new THREE.Matrix4(); // where the shipwreck lies, for whoever lives on it
  column = { x: CHEST.x, z: CHEST.z, y: 1.6, top: 46.5 }; private stream: BubbleStream; private lid = new THREE.Group(); private clock = 0; private fish: Fish; private shafts: THREE.MeshBasicMaterial[] = []; jellies: Jelly[] = []; /** Told which jellyfish somebody bounced on. */ onJelly: (j: Jelly) => void = () => {};
  private v = new THREE.Vector3();
  twingo: Twingo; lobster: Lobster; private carAt = new THREE.Matrix4();
  constructor() {
    super(); const { solids, leafs } = this;
    const stone = () => lambert(0x6d6a86, { side: THREE.DoubleSide }), deepRock = lambert(0x565a80, { side: THREE.DoubleSide }), sand = lambert(0xf6e2ae, { side: THREE.DoubleSide }), bed = lambert(0x8f9fd0);
    const box = (w: number, h: number, d: number, x: number, y: number, z: number) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
    // Seabed
    const g = new THREE.PlaneGeometry(W * 2 - .2, D * 2 - .2, NX, NZ).rotateX(-Math.PI / 2), P = g.attributes.position, r = rng(21);
    for (let i = 0; i < P.count; i++) { let x = P.getX(i), z = P.getZ(i); if (Math.abs(x) < W - 1 && Math.abs(z) < D - 1) { x += (r() - .5) * 1.3; z += (r() - .5) * 1.3; P.setX(i, x); P.setZ(i, z); } P.setY(i, seabed(x, z)); }
    g.computeVertexNormals(); this.mesh(g, bed, solids).castShadow = false; this.mesh(box(W * 2 - .2, 3.5, D * 2 - .2, 0, -1.65, 0), lambert(0x4a5796, { fog: false })).castShadow = false;
    const glass = box(W * 2, TOP + 3.5, D * 2, 0, (TOP - 3.5) / 2, 0); solids.push(glass);
    this.shelf(sand, stone());
    // Rock that carries the shelf: narrow in the middle, so the deep stays open between the pillars
    for (const [x, z, k, s] of [[-46, -20, 1.15, 3], [-6, -21, 1, 7], [-47, 13, .9, 11], [0, 19, .85, 15]]) this.mesh(pillar(x, z, [[8 * k, -1], [6 * k, 6], [4.2 * k, 16], [4.6 * k, 25], [8 * k, 36]], s, 9), deepRock, solids);
    // Sea stack in the open water, with a stair of ledges winding up to the shelf
    // The camera looks through it, so it never gets squashed against the rock while you climb
    this.seeThrough.add(this.mesh(pillar(STACK.x, STACK.z, [[8, -1], [6, 6], [5, 18], [4.6, 30], [5.4, 40], [4.6, 45]], 5, 9), lambert(0x565a80), leafs), true); // drawn from outside only, so it vanishes when the camera is in it
    const ledges = 10; for (let k = 0; k < ledges; k++) {
      const a = -Math.PI / 2 - (ledges - 1 - k) * .8, y = 4.2 + k * 3.85, d = 8.3 - Math.min(k, 3) * .15, x = STACK.x + Math.sin(a) * d, z = STACK.z + Math.cos(a) * d;
      this.seeThrough.add(this.mesh(pillar(x, z, [[1.3, y - 2.6], [2.8, y - .9], [3, y]], 40 + k, 8), lambert(k % 2 ? 0xe98a7a : 0xf0a66a, { side: THREE.DoubleSide }), leafs));
    }
    // Shallows: rocks to climb, and an arch at the edge that looks out over the deep
    for (const [x, z, a, b, h, s] of [[-52, -24, 9, 6.5, 5, 61], [-44, -27, 6.5, 4.5, 9, 62], [-35, -28, 5, 3.5, 13, 63], [-6, -26, 5, 3.6, 3.6, 64], [-1, 22, 4.5, 3.2, 3.2, 65], [-26, 24, 3.6, 2.6, 2.4, 66]]) { const y = shelfTop(x, z); this.mesh(pillar(x, z, [[a, y - 1.5], [a * .95, y + h * .5], [b, y + h]], s), stone(), solids); }
    const arch: number[] = [], ring = 6, N = 11, idx: number[] = [], q = rng(8); for (let i = 0; i < N; i++) { const t = i / (N - 1) * Math.PI, fat = 2.1 + .9 * Math.abs(Math.cos(t)) + q() * .35; for (let j = 0; j < ring; j++) { const b = j / ring * 6.2832, d = 8 + Math.cos(b) * fat; arch.push(6 + Math.sin(b) * fat * .95, 38.4 + Math.sin(t) * d * 1.18, -3 + Math.cos(t) * d); } }
    for (let i = 0; i < N - 1; i++) for (let j = 0; j < ring; j++) { const a = i * ring + j, b = i * ring + (j + 1) % ring; idx.push(a, b, b + ring, a, b + ring, a + ring); } this.mesh(geo(arch, idx), stone(), solids);
    this.ship();
    // A rail for the shooting range, looking into the cave under the shelf
    const plank = lambert(0xc79060), post = lambert(0x8a5638), lamp = new THREE.MeshBasicMaterial({ color: 0xffd76a, fog: false }); for (const z of [-5.4, 0, 5.4]) this.mesh(box(.45, 3, .45, 3.3, seabed(3.3, z) + .2, z), post, solids);
    for (const y of [.65, 1.35]) this.mesh(new THREE.BoxGeometry(.22, .34, 11.6).rotateX(y > 1 ? .02 : -.03).translate(3.3, seabed(3.3, 0) + y, 0), plank, solids); for (const z of [-5.4, 5.4]) this.mesh(new THREE.OctahedronGeometry(.34, 0).translate(3.3, seabed(3.3, z) + 2.15, z), lamp).castShadow = false;
    // Treasure chest: its lid claps, and its bubbles rise all the way up through the hole
    const wood = lambert(0x9a5a34), gold = lambert(0xffce3a, { emissive: 0x6a4400 }), cy = seabed(CHEST.x, CHEST.z);
    this.mesh(box(4.4, 2, 2.8, CHEST.x, cy + .8, CHEST.z), wood, solids); this.mesh(box(.5, 2.1, 2.9, CHEST.x - 1.4, cy + .8, CHEST.z), gold); this.mesh(box(.5, 2.1, 2.9, CHEST.x + 1.4, cy + .8, CHEST.z), gold); this.mesh(new THREE.IcosahedronGeometry(1.3, 0).scale(1.4, .4, .9).translate(CHEST.x, cy + 1.85, CHEST.z), gold);
    this.lid.position.set(CHEST.x, cy + 1.8, CHEST.z - 1.4); const top = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 4.4, 8, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2).translate(0, 0, 1.4), lambert(0xb06a3c, { side: THREE.DoubleSide })); top.castShadow = true; this.lid.add(top); this.group.add(this.lid);
    this.stream = new BubbleStream(this.column.top - cy - 1.6, 1.75, 77); this.stream.points.position.set(CHEST.x, cy + 1.6, CHEST.z); this.group.add(this.stream.points);
    solids.push(this.hose.geometry, this.grandHose.geometry); this.group.add(this.hose.group, this.grandHose.group);
    this.bake(); this.twingo = this.park(); this.lobster = new Lobster(seabed(TUB.x, TUB.z)); this.group.add(this.lobster.root); this.boxWater(glass, W, D, TOP, 0x0b4f8e, 0x9af4ea); this.decorate(); this.light(); this.fish = new Fish(); this.group.add(this.fish.group);
    solids.push(this.twingo.solid, this.lobster.solid); this.bake(); // once more, now with the car and the hot tub: baking them earlier would have moved every plant
  }
  /** Parks the car level with the sand under its wheels. */
  private park() {
    const s = Math.sin(CAR.yaw), c = Math.cos(CAR.yaw), at = (f: number, r: number) => new THREE.Vector3(CAR.x + s * f + c * r, shelfTop(CAR.x + s * f + c * r, CAR.z + c * f - s * r), CAR.z + c * f - s * r), a = at(2.4, 0), b = at(-2.4, 0), l = at(0, 1.7), r = at(0, -1.7);
    const z = a.clone().sub(b).normalize(), x = l.sub(r).normalize(), y = z.clone().cross(x).normalize(); x.crossVectors(y, z); this.carAt.makeBasis(x, y, z).setPosition(a.add(b).multiplyScalar(.5)); const car = new Twingo(this.carAt); this.group.add(car.root); return car;
  }
  /** The rock between the two halves: a grid of triangles, each cut exactly where the shelf ends. */
  private shelf(sand: THREE.Material, stone: THREE.Material) {
    type Node = { x: number; z: number; d: number }; const nodes: Node[] = [], r = rng(52), roof: number[] = [], rest: number[] = [], ew = W - .1, ed = D - .1;
    for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) { const x = (i / NX * 2 - 1) * ew + (i && i < NX ? (r() - .5) * 1.2 : 0), z = (j / NZ * 2 - 1) * ed + (j && j < NZ ? (r() - .5) * 1.2 : 0); nodes.push({ x, z, d: inShelf(x, z) }); }
    const wall = (a: Node, b: Node) => { const ta = shelfTop(a.x, a.z), tb = shelfTop(b.x, b.z), ua = shelfUnder(a.x, a.z), ub = shelfUnder(b.x, b.z); rest.push(a.x, ta, a.z, b.x, tb, b.z, b.x, ub, b.z, a.x, ta, a.z, b.x, ub, b.z, a.x, ua, a.z); };
    const cut = (t: Node[]) => {
      const keep: Node[] = [], rim: Node[] = [];
      for (let k = 0; k < 3; k++) { const a = t[k], b = t[(k + 1) % 3]; if (a.d > 0) keep.push(a); if (a.d > 0 !== b.d > 0) { const f = a.d / (a.d - b.d), c = { x: a.x + (b.x - a.x) * f, z: a.z + (b.z - a.z) * f, d: 0 }; keep.push(c); rim.push(c); } }
      for (let k = 2; k < keep.length; k++) { const q = [keep[0], keep[k - 1], keep[k]]; for (const n of q) roof.push(n.x, shelfTop(n.x, n.z), n.z); for (const n of q) rest.push(n.x, shelfUnder(n.x, n.z), n.z); }
      if (rim.length === 2) wall(rim[0], rim[1]);
      for (let k = 0; k < keep.length; k++) { const a = keep[k], b = keep[(k + 1) % keep.length]; if ((Math.abs(a.x) > ew - .01 && a.x === b.x) || (Math.abs(a.z) > ed - .01 && a.z === b.z)) wall(a, b); } // seen through the glass from outside
    };
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = nodes[j * (NX + 1) + i], b = nodes[j * (NX + 1) + i + 1], c = nodes[(j + 1) * (NX + 1) + i], d = nodes[(j + 1) * (NX + 1) + i + 1]; if ((i + j) % 2) { cut([a, c, b]); cut([b, c, d]); } else { cut([a, c, d]); cut([a, d, b]); } }
    this.mesh(geo(roof), sand, this.solids); this.mesh(geo(rest), stone, this.solids);
  }
  /** A toy shipwreck, leaning on the seabed. */
  private ship() {
    const at = new THREE.Matrix4().compose(new THREE.Vector3(36, 1.2, 14), new THREE.Quaternion().setFromEuler(new THREE.Euler(.2, .28, .07, 'YXZ')), new THREE.Vector3(1, 1, 1)), put = (g: THREE.BufferGeometry) => g.applyMatrix4(at); this.deck.copy(at);
    const v: number[] = [], idx: number[] = [], S = 9, wood = lambert(0x9c6440, { side: THREE.DoubleSide }), light = lambert(0xc79060, { side: THREE.DoubleSide }), dark = lambert(0x3a2a40), wide = (t: number) => 5 * Math.pow(Math.sin(Math.PI * (.14 + t * .82)), .6), rail = (t: number) => 7.4 + 3.2 * (2 * t - 1) ** 2;
    for (let i = 0; i < S; i++) { const t = i / (S - 1), x = -15 + 30 * t, w = wide(t), h = rail(t); v.push(x, h, -w, x, 3.2, -w * .85, x, -1 + (t > .9 ? 2 : 0), 0, x, 3.2, w * .85, x, h, w); }
    for (let i = 0; i < S - 1; i++) for (let j = 0; j < 4; j++) { const a = i * 5 + j; idx.push(a, a + 1, a + 6, a, a + 6, a + 5); } for (const k of [0, S - 1]) idx.push(k * 5, k * 5 + 1, k * 5 + 2, k * 5, k * 5 + 2, k * 5 + 4, k * 5 + 2, k * 5 + 3, k * 5 + 4);
    this.mesh(put(geo(v, idx)), wood, this.solids);
    const deck: number[] = [], di: number[] = []; for (let i = 0; i < S; i++) { const t = i / (S - 1), w = wide(t) * .97; deck.push(-15 + 30 * t, 6, -w, -15 + 30 * t, 6, w); if (i) di.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2); } this.mesh(put(geo(deck, di)), light, this.solids);
    this.mesh(put(new THREE.BoxGeometry(6, 3.4, 6.6).translate(-10.6, 7.6, 0)), wood, this.solids); this.mesh(put(new THREE.BoxGeometry(6.6, .4, 7.4).translate(-10.6, 9.4, 0)), light, this.solids); this.mesh(put(new THREE.BoxGeometry(.2, 2, 1.4).translate(-7.5, 7.2, 0)), dark);
    this.mesh(put(new THREE.BoxGeometry(6.6, 1.5, 5.8).translate(7.4, 6.65, 0)), light, this.solids); // raised deck for the wheel
    this.mesh(put(new THREE.CylinderGeometry(.35, .6, 20, 7).translate(1.5, 15, 0)), light, this.solids); this.mesh(put(new THREE.CylinderGeometry(2.1, 1.5, 1, 8).translate(1.5, 21, 0)), wood, this.solids); this.mesh(put(new THREE.CylinderGeometry(.22, .22, 11, 5).rotateX(Math.PI / 2).translate(1.5, 16.5, 0)), light); this.mesh(put(new THREE.CylinderGeometry(.25, .4, 9, 5).rotateZ(-1.15).translate(18, 10.6, 0)), light);
    this.mesh(put(geo([1.4, 16.4, -5, 1.4, 16.4, 4.6, 2.4, 10.5, -4.4, 1.4, 16.4, 4.6, 2.6, 12.4, 1.4, 2.4, 10.5, -4.4])), lambert(0xe9e2d0, { side: THREE.DoubleSide })); for (const x of [-5, 0, 5, 10]) for (const s of [-1, 1]) this.mesh(put(new THREE.CylinderGeometry(.6, .6, .3, 7).rotateX(Math.PI / 2).translate(x, 4.6, s * wide((x + 15) / 30) * .94)), dark);
  }
  private decorate() {
    const r = rng(31), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
    type Place = () => [number, number] | null;
    /** `high` picks the shelf; otherwise the seabed, also underneath the shelf. */
    const scatter = (g: THREE.BufferGeometry, m: THREE.Material, n: number, high: boolean, where: Place, size: () => number, colors: number[], tilt = .3) => {
      const im = new THREE.InstancedMesh(g, m, n); let i = 0, guard = 0; while (i < n && guard++ < n * 25) {
        const a = where(); if (!a || Math.abs(a[0]) > W - 1.5 || Math.abs(a[1]) > D - 1.5) continue; const [x, z] = a; if (high && inShelf(x, z) < 1.5) continue;
        const want = high ? shelfTop(x, z) : seabed(x, z), h = this.groundBelow(p.set(x, want + 3, z), 5); if (!h || Math.abs(h.y - want) > .8) continue;
        const k = (high ? Math.hypot(x - CAR.x, z - CAR.z) < 4.6 : Math.hypot(x - TUB.x, z - TUB.z) < 5.4) ? size() * 0 : size(); im.setMatrixAt(i, M.compose(p.set(x, h.y - .06, z), q.setFromEuler(e.set((r() - .5) * tilt, r() * 6.3, (r() - .5) * tilt)), s.set(k, k, k))); im.setColorAt(i, c.set(colors[Math.floor(r() * colors.length)])); i++;
      } im.count = i; im.castShadow = im.receiveShadow = true; im.frustumCulled = false; this.group.add(im);
    };
    const any: Place = () => [(r() - .5) * W * 2, (r() - .5) * D * 2], near = (spots: number[][], spread: number): Place => () => { const a = spots[Math.floor(r() * spots.length)]; return [a[0] + (r() - .5) * spread, a[1] + (r() - .5) * spread]; }, two = { side: THREE.DoubleSide };
    const blades = (count: number, height: number, width: number, lean: number) => { const v: number[] = []; for (let k = 0; k < count; k++) { const a = k * 2.4, h = height * (.65 + (k % 3) * .17), x = Math.sin(a), z = Math.cos(a); v.push(-width * z, 0, width * x, width * z, 0, -width * x, x * lean, h, z * lean); } return geo(v); };
    const pebble = new THREE.IcosahedronGeometry(.32, 0); scatter(pebble, lambert(0xffffff), 240, true, any, () => .4 + r() * .9, [0xffffff, 0xffc7b0, 0xe8d49a, 0xc7b8e8], 6); scatter(pebble, lambert(0xffffff), 300, false, any, () => .5 + r() * 1.6, [0x6f78b0, 0x8f9fd0, 0x565a90, 0x9ab8d8], 6);
    // Shallows: grass and bright coral
    scatter(blades(6, 2, .16, .5), clearView(sway(lambert(0xffffff, { ...two, emissive: 0x143c08 }), .06), 4, 8), 420, true, () => { const [x, z] = any()!; return Math.sin(x * .22) + Math.cos(z * .27 + 1) > .55 ? [x, z] : null; }, () => .6 + r() * .8, [0x7ed957, 0x9be86a, 0x5fc26a]);
    scatter(blades(9, 2.6, .24, 1.5), clearView(lambert(0xffffff, two)), 90, true, near([[-30, 22], [-6, -20], [-48, -12], [4, 26], [-12, 26], [-30, -14], [-3, 10]], 9), () => .6 + r() * .9, [0xff7a59, 0xffa23c, 0xff5f9a, 0xb06cff]);
    const brain = new THREE.IcosahedronGeometry(1, 1).scale(1, .7, 1); scatter(brain, lambert(0xffffff), 26, true, near([[-30, 22], [-8, -18], [-48, -14], [4, 26], [-32, -16]], 10), () => .6 + r() * 1, [0xffb3c9, 0xffe08a, 0x9ff0d0, 0xff9a7a]);
    // Deep: tall kelp in the open, and things that glow under the rock
    const kelp: number[] = []; for (let y = 0; y < 26; y += 2) { const f = (h: number) => Math.sin(h * .4) * .4, w = .6 * (1 - y / 29), w2 = .6 * (1 - (y + 2) / 29), a = f(y), b = f(y + 2); kelp.push(a - w, y, 0, a + w, y, 0, b + w2, y + 2, 0, a - w, y, 0, b + w2, y + 2, 0, b - w2, y + 2, 0); if (y % 4 === 0 && y) kelp.push(a, y, 0, a + (y % 8 ? 2 : -2), y + 1.4, .5, a, y + .9, 0); }
    scatter(geo(kelp), clearView(sway(lambert(0xffffff, { ...two, emissive: 0x0a3428 }), .02)), 44, false, near([[55, -26], [50, -29], [56, 28], [18, -30], [-56, 27], [55, 0]], 7), () => .7 + r() * .7, [0x2fae8a, 0x49c98a, 0x238f84], .05);
    const glow = (g: THREE.BufferGeometry, n: number, spots: number[][], spread: number, size: () => number, colors: number[]) => scatter(g, clearView(new THREE.MeshBasicMaterial({ color: 0xffffff })), n, false, near(spots, spread), size, colors, .5);
    glow(new THREE.ConeGeometry(.42, 2.8, 5).translate(0, 1.2, 0), 60, [[-46, -8], [-34, -28], [-14, -26], [-52, 24], [-8, 26], [-36, 22]], 6, () => .4 + r() * 1.1, [0x63e6ff, 0x8f8bff, 0x59ffc8]);
    // Glowing mushrooms in little groups, with rounded caps that light up from inside
    const spots = [[-38, -6], [-12, -8], [-34, 14], [-9, 13], [8, -14], [-54, 0], [17, 25], [13, -25]], stalk = clearView(lambert(0xcfd6ff, { emissive: 0x3a4a86 })), caps = [0xff7ad0, 0x4fd2f0, 0xffa94d].map(c => clearView(lambert(c, { emissive: new THREE.Color(c).multiplyScalar(.55) })));
    spots.forEach(([x, z], i) => { for (let k = 0; k < 5; k++) { const a = i + k * 1.35, d = k ? 1.3 + k * .3 : 0, X = x + Math.sin(a) * d, Z = z + Math.cos(a) * d, h = k ? .7 + (k * 7 % 4) * .35 : 2.6, y = seabed(X, Z), w = .35 + h * .32; this.mesh(new THREE.CylinderGeometry(.09 + h * .02, .13 + h * .04, h, 5).translate(X, y + h / 2, Z), stalk); this.mesh(new THREE.SphereGeometry(w, 7, 3, 0, 6.2832, 0, 1.7).scale(1, .75, 1).translate(X, y + h - w * .15, Z), caps[i % 3]).castShadow = false; } });
    // Rock teeth hanging from the shelf
    const teeth: number[] = []; for (let k = 0, guard = 0; k < 46 && guard++ < 900;) { const x = (r() - .5) * W * 2, z = (r() - .5) * D * 2; if (inShelf(x, z) < 4 || Math.abs(z) > D - 3 || Math.abs(x) > W - 3) continue; const y = shelfUnder(x, z) + 1.5, h = 3 + r() * 5, w = .6 + r() * 1.1; for (let j = 0; j < 5; j++) { const a = j * 1.2566, b = a + 1.2566; teeth.push(x + Math.sin(a) * w, y, z + Math.cos(a) * w, x, y - h, z, x + Math.sin(b) * w, y, z + Math.cos(b) * w); } k++; } this.mesh(geo(teeth), lambert(0x565a80, two));
    // Jellyfish. The first five make a stair from the seabed to the shelf and hardly drift
    for (const [x, y, z, c, drift] of [[...JELLY_STAIR[0], 0xff9ae0, .5], [...JELLY_STAIR[1], 0x8fe8ff, .5], [...JELLY_STAIR[2], 0xc3a0ff, .5], [...JELLY_STAIR[3], 0xff9ae0, .5], [...JELLY_STAIR[4], 0x8fe8ff, .5], [-34, 7, -4, 0xff9ae0, 2.5], [-8, 13, -4, 0x8fe8ff, 2.5], [-32, 15, 18, 0xc3a0ff, 2.5], [48, 24, -22, 0x8fe8ff, 3], [-50, 11, -3, 0x8fe8ff, 2], [48, 10, 27, 0xffc27a, 1.5], [...JELLY_STAIR[5], 0xffc27a, .5], [...JELLY_STAIR[6], 0xff9ae0, .5], [...JELLY_STAIR[7], 0x8fe8ff, .5]]) {
      const root = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .78, side: THREE.DoubleSide }), bell = new THREE.Mesh(new THREE.SphereGeometry(1.5, 8, 4, 0, 6.2832, 0, 1.7), m); root.add(bell); for (let k = 0; k < 6; k++) { const a = k * 1.047, t = new THREE.Mesh(new THREE.ConeGeometry(.12, 3.2 + (k % 2), 3).rotateX(Math.PI).translate(Math.sin(a) * .8, -1.6, Math.cos(a) * .8), m); root.add(t); } this.group.add(root); this.jellies.push({ root, bell, at: new THREE.Vector3(x, y, z), drift, dent: 0 });
    }
  }
  /** Soft shafts of light through the hole and over the drop. */
  private light() {
    for (const [x, z, a, b, k] of [[HOLE.x, HOLE.z, 6.5, 9, .1], [24, 8, 3, 6, .07], [44, -4, 4, 7, .07], [50, 20, 2.5, 5, .06]]) {
      const H = 58, g = new THREE.CylinderGeometry(a, b, H, 9, 6, true), P = g.attributes.position, col: number[] = []; for (let i = 0; i < P.count; i++) { const t = P.getY(i) / H + .5; P.setX(i, P.getX(i) - (1 - t) * 20); col.push(t * t, t * t, t * t); } // leans the way the sun shines
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); const m = new THREE.MeshBasicMaterial({ color: 0xcff6ff, vertexColors: true, transparent: true, opacity: k, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }), o = new THREE.Mesh(g, m); o.position.set(x + 6, H / 2 + 3, z); o.renderOrder = 4; m.userData.k = k; this.shafts.push(m); this.group.add(o);
    }
  }
  /** The jellyfish that lead up to the surface, lowest first. */
  get stair() { return JELLY_STAIR.map(([x, y, z]) => this.jellies.find(j => j.at.x === x && j.at.y === y && j.at.z === z)!); }
  lift(p: THREE.Vector3) { const c = this.column; return Math.hypot(p.x - c.x, p.z - c.z) < 2.1 && p.y > c.y - 1 && p.y < c.top + .5 ? c : null; }
  bounce(p: THREE.Vector3) { const j = this.jellies.find(o => { const y = p.y - o.root.position.y; return y > .2 && y < 1.75 && Math.hypot(p.x - o.root.position.x, p.z - o.root.position.z) < 2.7; }); if (j) { j.dent = 1; this.onJelly(j); } return !!j || this.roof(p); }
  /** Once the car runs, its canvas roof is pulled tight: a trampoline. The metal around it is not. */
  private roof(p: THREE.Vector3) { const t = this.twingo; if (!t.running) return false; t.root.worldToLocal(this.v.copy(p)); if (Math.abs(this.v.x) > 1.35 || this.v.z > .5 || this.v.z < -3.15 || this.v.y < t.roof - .3 || this.v.y > t.roof + .35) return false; t.dent = 1; return true; }
  /** The water gets thicker further down, so the room outside fades to blue. */
  murk = 0; setInside(k: number) { this.water.opacity = .27 + (.32 + .24 * this.murk) * k; }
  /** 0 in the shallows, 1 at the bottom. */
  depth(y: number) { return 1 - smooth(10, 38, y); }
  update(dt: number) {
    this.clock += dt; const t = this.clock; this.stream.update(1); const clap = t % 3.2; this.lid.rotation.x = -.35 - .55 * smooth(0, .5, clap) * (1 - smooth(1.9, 2.3, clap));
    this.shafts.forEach((m, i) => { m.opacity = m.userData.k * (.8 + .2 * Math.sin(t * .7 + i * 2)); });
    this.jellies.forEach((j, i) => {
      const b = Math.sin(t * 1.6 + i * 1.7), d = j.drift; j.dent = Math.max(0, j.dent - dt * 1.6); const hit = j.dent * Math.cos((1 - j.dent) * 14); // squashed, then wobbles
      j.root.position.copy(j.at).add(this.v.set(Math.sin(t * .17 + i) * d, Math.sin(t * .4 + i * 2) * Math.min(1, d) * .8 + b * .2 - hit * .9, Math.cos(t * .14 + i) * d)); j.bell.scale.set(1.25 * (1 - b * .1 + hit * .35), 1.1 * (1 + b * .14 - hit * .5), 1.25 * (1 - b * .1 + hit * .35));
    });
    this.fish.update(time.value); this.twingo.update(dt);
  }
}
