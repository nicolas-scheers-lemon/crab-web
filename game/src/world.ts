import * as THREE from 'three';
import { Hose, Tank, lambert } from './tank';

export const time = { value: 0 };
export function rng(seed: number) { return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/** Makes plants sway; the higher the vertex, the further it moves. */
export function sway(m: THREE.Material, amount: number) {
  m.onBeforeCompile = s => {
    s.uniforms.uTime = time;
    s.vertexShader = 'uniform float uTime;\n' + s.vertexShader.replace('#include <project_vertex>', `
      #ifdef USE_INSTANCING
        vec3 ip = instanceMatrix[3].xyz;
        transformed.x += sin(uTime*1.3 + ip.x*.6 + position.y*.5) * position.y * ${amount.toFixed(3)};
        transformed.z += cos(uTime*1.1 + ip.z*.6 + position.y*.4) * position.y * ${amount.toFixed(3)};
      #endif
      #include <project_vertex>`);
  };
  return m;
}

const N = 12; // sides of the bowl
const PROFILE: [number, number][] = [[27, -3.5], [33, 1], [40, 12], [38.5, 21], [34, 31], [30, 38]];
function bowlR(y: number) {
  for (let i = 1; i < PROFILE.length; i++) { const [r0, y0] = PROFILE[i - 1], [r1, y1] = PROFILE[i]; if (y <= y1) return r0 + (r1 - r0) * (y - y0) / (y1 - y0); }
  return 30;
}
/** Distance to the flat-sided bowl wall in a given direction. */
function polyR(a: number, r: number) { const s = Math.PI * 2 / N; a = ((a % s) + s) % s; return r * Math.cos(s / 2) / Math.cos(a - s / 2); }
const lathe = (pts: [number, number][], seg = N) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), seg);

function sandHeight(x: number, z: number) {
  const edge = Math.min(1, (32 - Math.hypot(x, z)) / 8);
  return .2 + Math.max(0, edge) * (.7 * Math.sin(x * .21 + 1) * Math.cos(z * .17) + .5 * Math.sin(x * .09 - z * .13) + .5);
}
function sandGeometry() {
  const rings = 16, seg = 48, v: number[] = [], idx: number[] = [], r = rng(4);
  v.push(0, sandHeight(0, 0), 0);
  for (let i = 1; i <= rings; i++) for (let j = 0; j < seg; j++) {
    const a = j / seg * Math.PI * 2, last = i === rings, rad = polyR(a, bowlR(.2) - .05) * i / rings, jit = last ? 0 : .5;
    const x = Math.sin(a) * rad + (r() - .5) * jit, z = Math.cos(a) * rad + (r() - .5) * jit;
    v.push(x, last ? .2 : sandHeight(x, z), z);
  }
  const id = (i: number, j: number) => 1 + (i - 1) * seg + j % seg;
  for (let j = 0; j < seg; j++) idx.push(0, id(1, j), id(1, j + 1));
  for (let i = 1; i < rings; i++) for (let j = 0; j < seg; j++) idx.push(id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j), id(i + 1, j + 1), id(i, j + 1));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
/** A chunky rock with a flat enough top to stand on. */
function rock(x: number, z: number, rb: number, rt: number, h: number, seed: number, sides = 7) {
  const r = rng(seed), v: number[] = [], idx: number[] = [], rings: [number, number][] = [[rb, -1.5], [rb * .97, h * .45], [rt, h]];
  const off = Array.from({ length: sides }, () => [r() * .5, .86 + r() * .28]);
  for (const [rad, y] of rings) for (let j = 0; j < sides; j++) {
    const a = (j + off[j][0]) / sides * Math.PI * 2, q = rad * off[j][1];
    v.push(x + Math.sin(a) * q, y + (y > 0 ? (r() - .5) * .5 : 0), z + Math.cos(a) * q);
  }
  v.push(x, h + .15, z);
  for (let i = 0; i < 2; i++) for (let j = 0; j < sides; j++) { const a = i * sides + j, b = i * sides + (j + 1) % sides; idx.push(a, b, b + sides, a, b + sides, a + sides); }
  for (let j = 0; j < sides; j++) idx.push(sides * 2 + j, sides * 2 + (j + 1) % sides, sides * 3);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
/** Upright slab. Its two broad faces stay flat so wall jumps are dependable. */
function slab(x: number, z: number, h: number, seed: number) {
  const g = new THREE.BoxGeometry(3, h + 1.5, 9, 1, 3, 3), p = g.attributes.position, r = rng(seed), m = new Map<string, number[]>();
  for (let i = 0; i < p.count; i++) {
    const k = p.getY(i).toFixed(2) + ',' + p.getZ(i).toFixed(2); if (!m.has(k)) m.set(k, [(r() - .5) * .9, (r() - .5) * 1.1]);
    const [dy, dz] = m.get(k)!; p.setY(i, p.getY(i) + dy); p.setZ(i, p.getZ(i) + dz);
  }
  g.translate(x, (h + 1.5) / 2 - 1.5, z); g.computeVertexNormals(); return g;
}
const PLANT = new THREE.Vector3(2, 0, -13);
const LEAVES: [number, number, number, number][] = [ // angle, length, height, width
  [.35, 8.5, 4.6, 2.5], [1.55, 7.5, 7.2, 2.4], [2.8, 8, 9.8, 2.4], [4.05, 8, 12.3, 2.4], [5.3, 7.5, 14.8, 2.3], [6.6, 7, 17.2, 2.3], [7.9, 6, 19.6, 2.2],
];
function leaf([ang, L, H, W]: typeof LEAVES[0]) {
  const v: number[] = [], idx: number[] = [], S = 8, s = Math.sin(ang), c = Math.cos(ang);
  for (let i = 0; i <= S; i++) {
    const t = i / S, d = .4 + L * t, y = H * (1 - (1 - t) ** 3), w = W * Math.sin(Math.PI * Math.min(1, .1 + .86 * t)) ** .7;
    for (const e of [-1, 0, 1]) v.push(PLANT.x + s * d + c * w * e, y + Math.abs(e) * w * .16, PLANT.z + c * d - s * w * e);
  }
  for (let i = 0; i < S; i++) for (const k of [0, 1]) { const a = i * 3 + k; idx.push(a, a + 1, a + 4, a, a + 4, a + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

export class World extends Tank {
  waterY = 28; spawn = new THREE.Vector3(0, 2, 19); spawnYaw = Math.PI; hose = new Hose(new THREE.Vector3(-14.5, 2.4, 26.5), new THREE.Vector3(14.5, 0, -26.5).normalize(), 0x7fd45a);
  colors = { sky: new THREE.Color(0xeaffd0), ground: new THREE.Color(0x7a6550), sun: new THREE.Color(0xfff0dc), fog: new THREE.Color(0x7fcc42), back: new THREE.Color(0x5a4654) };
  bubbles = [new THREE.Vector3(-22, .5, -12), new THREE.Vector3(24, .5, 0)];
  pot = { base: new THREE.Vector3(21, 3, 8), dir: new THREE.Vector3(-Math.cos(.5), 0, Math.sin(.5)) }; // back of the pot, and which way it opens
  flakes: { mesh: THREE.Mesh; taken: boolean; base: THREE.Vector3 }[] = [];
  constructor() {
    super(); const { solids, leafs } = this, mesh = this.mesh.bind(this);
    // Sand, with the darker layer you see through the glass
    mesh(sandGeometry(), lambert(0xf0dfb4), solids).castShadow = false;
    mesh(lathe([[26.7, -3.3], [bowlR(-1.4) - .1, -1.4]]), lambert(0x4a3038, { side: THREE.DoubleSide, fog: false })).castShadow = false;
    mesh(lathe([[bowlR(-1.4) - .1, -1.4], [bowlR(.2) - .1, .25]]), lambert(0xd99a80, { side: THREE.DoubleSide, fog: false })).castShadow = false;
    solids.push(lathe(PROFILE));

    const dark = lambert(0x4d4a52), mid = lambert(0x5d565c);
    mesh(rock(-14, -6, 8.2, 6, 8.4, 11, 8), dark, solids); mesh(rock(-13.5, 5, 5.2, 3.7, 5.3, 23), mid, solids);
    mesh(rock(-6, 5.5, 4.2, 3.1, 2.6, 5), dark, solids); mesh(rock(8, 0, 2.6, 1.9, 1.7, 9, 6), mid, solids); mesh(rock(-20, 15, 3.4, 2.4, 2.2, 31, 6), dark, solids);
    mesh(slab(13.5, -11, 13, 3), dark, solids); mesh(slab(20.5, -11, 15, 8), mid, solids);

    // Tipped-over terracotta pot
    const pot = lathe([[0, 0], [3.7, 0], [4.8, 7], [5.4, 7], [5.4, 8.4], [4.5, 8.4], [3.2, .7], [0, .7]], 10);
    pot.applyMatrix4(new THREE.Matrix4().compose(this.pot.base, new THREE.Quaternion().setFromEuler(new THREE.Euler(0, .5, Math.PI / 2 - .08, 'YXZ')), new THREE.Vector3(1, 1, 1)));
    mesh(pot, lambert(0xc96a4a, { side: THREE.DoubleSide }), solids);

    const greens = [0x6fce3a, 0x86de45, 0x5fbb38];
    LEAVES.forEach((l, i) => this.seeThrough.add(mesh(leaf(l), lambert(greens[i % 3], { side: THREE.DoubleSide, emissive: 0x1c4a08 }), leafs)));
    solids.push(this.hose.geometry); this.group.add(this.hose.group);
    this.bake();
    this.decorate(); this.addWater(); this.addFlakes();
  }
  private decorate() {
    const r = rng(77), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3();
    const scatter = (g: THREE.BufferGeometry, m: THREE.Material, count: number, place: () => [number, number, number] | null, size: () => number, tilt = .15) => {
      const im = new THREE.InstancedMesh(g, m, count); let i = 0, guard = 0;
      while (i < count && guard++ < count * 20) { const a = place(); if (!a) continue; const k = size(); im.setMatrixAt(i, M.compose(p.set(...a), q.setFromEuler(e.set((r() - .5) * tilt, r() * 6.3, (r() - .5) * tilt)), s.set(k, k, k))); im.setColorAt(i, new THREE.Color().setHSL(0, 0, .75 + r() * .25)); i++; }
      im.count = i; im.receiveShadow = true; im.frustumCulled = false; this.group.add(im);
    };
    const floor = (clump: number) => (): [number, number, number] | null => {
      const a = r() * 6.283, d = Math.sqrt(r()) * 30, x = Math.sin(a) * d, z = Math.cos(a) * d;
      if (clump && Math.sin(x * .35 + 2) + Math.cos(z * .3) < clump) return null;
      const h = this.groundBelow(p.set(x, 25, z), 40, false); return h && h.y < 2 ? [x, h.y - .03, z] : null;
    };
    // Clover: three little leaves on a stem
    const tri = (pts: number[]) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); g.computeVertexNormals(); return g; };
    const cl: number[] = [-.03, 0, 0, .03, 0, 0, 0, .7, 0];
    for (let k = 0; k < 3; k++) { const a = k * 2.09, f = (o: number, d: number, y: number) => [Math.sin(a + o) * d, y, Math.cos(a + o) * d]; cl.push(0, .65, 0, ...f(-.5, .42, .8), ...f(.5, .42, .8), ...f(-.5, .42, .8), ...f(0, .62, .72), ...f(.5, .42, .8)); }
    scatter(tri(cl), sway(lambert(0x8be04a, { side: THREE.DoubleSide, emissive: 0x23500a }), .06), 750, floor(.35), () => .6 + r() * .9);
    // Tall stems with rungs of small leaves
    const st: number[] = [-.05, 0, 0, .05, 0, 0, 0, 14, 0];
    for (let y = 1; y < 14; y += .75) { const w = .85 - y * .035; for (let k = 0; k < 3; k++) { const a = k * 2.09 + y, sx = Math.sin(a), cz = Math.cos(a); st.push(0, y, 0, sx * w + cz * .13, y + .12, cz * w - sx * .13, sx * w - cz * .13, y + .12, cz * w + sx * .13); } }
    const spots = [[-24, -13], [-5, -26], [25, -2], [-27, 4], [8, -27]];
    scatter(tri(st), sway(lambert(0x7fd63f, { side: THREE.DoubleSide, emissive: 0x1f4a08 }), .035), 42, () => { const [a, b] = spots[Math.floor(r() * 5)], x = a + (r() - .5) * 7, z = b + (r() - .5) * 7; return Math.hypot(x, z) < 30 ? [x, .1, z] : null; }, () => .65 + r() * .7, .05);
    scatter(new THREE.IcosahedronGeometry(.3, 0), lambert(0xffffff), 170, floor(0), () => .3 + r() * 1.1, 6);
    // Duckweed on the surface
    const y = this.waterY; scatter(new THREE.CircleGeometry(.5, 5).rotateX(-Math.PI / 2), lambert(0x7edb2e, { side: THREE.DoubleSide, emissive: 0x2a6a08 }), 1900,
      () => { const a = r() * 6.283, d = Math.sqrt(r()); if (r() > d * 1.15) return null; const q = polyR(a, bowlR(y) - .6) * d; return [Math.sin(a) * q, y + r() * .12, Math.cos(a) * q]; }, () => .5 + r() * .9, .2);
  }
  private addWater() {
    const clear = this.clear.bind(this);
    const inner: [number, number][] = [[bowlR(.2) - .15, .2], [bowlR(6) - .15, 6], [39.8, 12], [38.3, 21], [bowlR(this.waterY) - .15, this.waterY]];
    const g = lathe(inner), col: number[] = [], P = g.attributes.position, a = new THREE.Color(0x3fa80a), b = new THREE.Color(0x9bee48), k = new THREE.Color();
    for (let i = 0; i < P.count; i++) { k.lerpColors(a, b, P.getY(i) / this.waterY); col.push(k.r, k.g, k.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const wm = clear(0xffffff, .5, THREE.DoubleSide); wm.vertexColors = true; this.water = wm; const w = new THREE.Mesh(g, wm); w.renderOrder = 1; this.group.add(w);
    const top = new THREE.Mesh(new THREE.CircleGeometry(bowlR(this.waterY) - .2, N, Math.PI / 2).rotateX(-Math.PI / 2), clear(0x9df05a, .3, THREE.DoubleSide)); top.position.y = this.waterY; top.renderOrder = 2; this.group.add(top);
    const glass = new THREE.Mesh(lathe(PROFILE), clear(0xffe2d8, .13, THREE.DoubleSide)); glass.renderOrder = 3; this.group.add(glass);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(30, .35, 4, N).rotateX(Math.PI / 2).rotateY(Math.PI / 2), clear(0xffeee6, .45, THREE.FrontSide)); rim.position.y = 38; rim.renderOrder = 4; this.group.add(rim);
  }
  private addFlakes() {
    const g = new THREE.OctahedronGeometry(.45, 0), m = new THREE.MeshBasicMaterial({ color: 0xffe23a, fog: false });
    const tip = (i: number): [number, number] => { const [a, L] = LEAVES[i]; return [PLANT.x + Math.sin(a) * L * .8, PLANT.z + Math.cos(a) * L * .8]; };
    // The pieces of Clay's shell, one per thing worth learning (hints in clay.ts use this order). A missing height means "just above whatever is there".
    const at: [number, number, number?][] = [[-6, 5.5], [-14, -6], [17, -10, 9.5], [20.5, -11], tip(2), tip(6), [12.4, 12.7], [-20, 15], [8, 0, 6.2], [-1, -24]];
    for (const [x, z, y] of at) {
      const base = new THREE.Vector3(x, 26.5, z); base.y = y ?? (this.groundBelow(base, 40)?.y ?? 0) + 1.3;
      const mesh = new THREE.Mesh(g, m); mesh.position.copy(base); this.group.add(mesh); this.flakes.push({ mesh, taken: false, base });
    }
  }
}
