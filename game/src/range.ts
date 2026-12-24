import * as THREE from 'three';
import { lambert, type Tank } from './tank';
import { T } from './tuning';
export const RANGE = { x: 9, z: 0, r: 4.6, seconds: 45, hard: 50, reload: .3 }; // the shooter stands here and looks towards -x
type Path = { at: number; kind: 'rise' | 'toss' | 'line' | 'peek'; a: number; d: number; h: number; to?: number; life: number; gold?: boolean; tourist?: boolean; /** Citizen Snips himself, who shoots after `fire` seconds. */ outlaw?: boolean; fire?: number };
// a: how far to the right, d: how far away, h: how high (for a toss, how hard)
const SHOW: Path[] = [], HARD: Path[] = []; let into = SHOW;
const add = (kind: Path['kind'], at: number, a: number, d: number, h: number, life: number, more: Partial<Path> = {}) => into.push({ kind, at, a, d, h, life, ...more });
[-6, 0, 6].forEach((a, i) => add('rise', i * .5, a, 13, 3, 6));
add('toss', 6.5, -9, 15, 9.5, 3.8, { to: 5 }); add('toss', 8, 9, 15, 9.5, 3.8, { to: -5 });
for (let i = 0; i < 3; i++) add('line', 11 + i * .9, -10, 17, 5, 5, { to: 10 });
[-8, 8, -3, 3].forEach((a, i) => add('rise', 16.5 + i * .5, a, 19, 3.4, 5)); add('line', 17.5, 10, 13, 5.2, 6, { to: -10, tourist: true });
add('toss', 23, -3, 14, 10, 4, { to: -7 }); add('toss', 23.4, 3, 14, 10, 4, { to: 7 }); add('toss', 25, 0, 16, 10, 4.8, { to: 0, gold: true });
for (let i = 0; i < 4; i++) add('line', 28 + i * .8, 10, 16, 6.5, 5, { to: -10 });
[-7, 0, 7].forEach((a, i) => add('rise', 33 + i * .4, a, 23, 4, 5)); add('line', 33.5, -10, 14, 4.6, 5.5, { to: 10, tourist: true });
[-8, 6, -2, 9].forEach((a, i) => add('toss', 37.2 + i * .8, a, 14 + i, 10, 4, { to: a * -.4 })); add('line', 40.5, -10, 18, 9, 4, { to: 10, gold: true });
// The second round, with Citizen Snips: quicker, busier, and he shoots back
into = HARD; const snips = (at: number, a: number, d: number, fire: number) => add('peek', at, a, d, 1.1, fire + 1.1, { outlaw: true, fire });
[-8, 3, -3, 8].forEach((a, i) => add('rise', i * .3, a, 15, 3.2, 3.2)); snips(3.4, 0, 15, 1.6);
add('toss', 7, -9, 15, 12.5, 2.9, { to: 4 }); add('toss', 7.4, 9, 15, 12.5, 2.9, { to: -4 }); add('toss', 8.4, -4, 17, 13, 2.9, { to: 7 }); add('toss', 8.8, 4, 17, 13, 2.9, { to: -7 });
for (let i = 0; i < 6; i++) add('line', 11.4 + i * .5, i % 2 ? 10 : -10, 16 + i % 2 * 2, i % 2 ? 6.4 : 3.8, 3.3, { to: i % 2 ? -10 : 10, tourist: i === 2 || i === 5 });
snips(15.8, -7, 17, 1.5); add('rise', 16, 5, 20, 4, 3); add('rise', 16.4, 8, 20, 3, 3);
[-9, -3, 3, 9].forEach((a, i) => add('rise', 19.2 + i * .25, a, 23, 4.4, 3)); add('line', 19, -9, 13, 4.4, 4, { to: 9, tourist: true });
[-8, 6, 0, -5, 9].forEach((a, i) => add('toss', 23 + i * .4, a, 15 + i, 12.5, 2.8, { to: a * -.6 })); add('toss', 25.4, 0, 16, 13, 3, { gold: true });
snips(27.6, 7, 16, 1.35); add('line', 27.8, 10, 12.5, 3.2, 3.6, { to: -4, tourist: true });
for (let i = 0; i < 8; i++) add('line', 30.6 + i * .42, i % 2 ? -10 : 10, 15 + i % 3 * 2, 3.4 + i % 4 * 1.5, 3, { to: i % 2 ? 10 : -10 });
snips(35, -4, 14, 1.25); [-9, 9, 2].forEach((a, i) => add('rise', 35.4 + i * .3, a, 21, 4, 2.6));
add('line', 38.2, -10, 18, 8, 2.8, { to: 10, gold: true }); add('line', 38.8, 10, 14, 4.4, 3.4, { to: -10, tourist: true }); add('line', 39.4, 10, 18, 6.5, 2.8, { to: -10, gold: true });
snips(41.8, 4, 14, 1.15); [-6, 0, 7, -9].forEach((a, i) => add('rise', 42 + i * .3, a, 18, 3.6, 2.6));
[-8, 8, -4, 4, 0, -7].forEach((a, i) => add('toss', 45.2 + i * .3, a, 14 + i % 3 * 2, 12.5, 2.8, { to: a * -.5, tourist: i === 3 }));
export const MOST = SHOW.reduce((n, s) => n + (s.tourist ? 0 : s.gold ? 3 : 1), 0);
const smooth = THREE.MathUtils.smoothstep;
interface Mark { path: Path; root: THREE.Group; pos: THREE.Vector3; up: boolean; claimed: boolean; popped: number; worth: number; bubble?: THREE.Mesh }
interface Shot { mesh: THREE.Mesh; from: THREE.Vector3; to: THREE.Vector3; mark: Mark | null; t: number; time: number }
/** A round of shooting: sand dollars fly about in the cave, and bubbles from the claw pop them. */
export class Range {
  group = new THREE.Group(); state: 'off' | 'ready' | 'on' | 'over' = 'off'; clock = 0; score = 0; tourists = 0; hits = 0; shotsFired = 0; aimed: Mark | null = null;
  onPop: (at: THREE.Vector3, worth: number) => void = () => {}; onMiss: (at: THREE.Vector3) => void = () => {}; onGo: () => void = () => {}; onEnd: () => void = () => {};
  /** 1 is the sheriff's round, 2 the one with his brother. */ level: 1 | 2 = 1; /** Seconds into the round. */ now = -1; private all: Mark[][] = [[], []]; private shots: Shot[] = []; private ring = new THREE.Group(); private wait = 0; private ray = new THREE.Ray(); private v = new THREE.Vector3(); private w = new THREE.Vector3(); private floor: number;
  constructor(private tank: Tank) {
    this.floor = tank.groundBelow(new THREE.Vector3(RANGE.x, 8, RANGE.z), 12)?.y ?? 1.5;
    const shell = lambert(0xfff0d0, { emissive: 0x8a7a5c }), red = lambert(0xe8503a, { emissive: 0x7a1c10 }), gold = lambert(0xffc21a, { emissive: 0xa06a00 }), white = lambert(0xffffff, { emissive: 0x8a8a8a });
    const part = (g: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; into.add(o); return o; };
    const clear = new THREE.MeshBasicMaterial({ color: 0xd8fbff, transparent: true, opacity: .35, depthWrite: false });
    for (const [n, show] of [SHOW, HARD].entries()) for (const path of show) {
      const root = new THREE.Group(); root.visible = false; this.group.add(root); const m: Mark = { path, root, pos: new THREE.Vector3(), up: false, claimed: false, popped: 0, worth: path.tourist ? -2 : path.gold || path.outlaw ? 3 : 1 }; this.all[n].push(m); if (path.outlaw) continue; // he brings his own body
      if (path.tourist) { // a yellow fish with a sun hat and a camera, swimming along +z
        const fish = lambert(0xffd83a, { emissive: 0x6a5000 }), blue = lambert(0x4aa8ff, { emissive: 0x123a66 }), black = lambert(0x15151c);
        part(new THREE.IcosahedronGeometry(.8, 1).scale(.55, .8, 1.2), fish, root); part(new THREE.ConeGeometry(.55, .8, 4).scale(.3, 1, 1).rotateX(Math.PI / 2), fish, root, 0, 0, -1.15); part(new THREE.CylinderGeometry(.62, .7, .1, 8), white, root, 0, .62, .2); part(new THREE.CylinderGeometry(.32, .38, .32, 8), blue, root, 0, .8, .2);
        for (const s of [-1, 1]) part(new THREE.IcosahedronGeometry(.13, 1), black, root, s * .4, .18, .55); part(new THREE.BoxGeometry(.5, .34, .26), black, root, 0, -.62, .5); part(new THREE.CylinderGeometry(.12, .12, .2, 6).rotateX(Math.PI / 2), white, root, 0, -.62, .68);
        m.bubble = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 1), clear); m.bubble.visible = false; root.add(m.bubble);
      } else { // a sand dollar with its five petals, facing the shooter
        const body = path.gold ? gold : shell, leaf = path.gold ? white : red; part(new THREE.CylinderGeometry(.95, 1.02, .24, 11).rotateX(Math.PI / 2), body, root);
        for (let i = 0; i < 5; i++) for (const s of [-1, 1]) part(new THREE.OctahedronGeometry(.3, 0).scale(.5, 1.05, .25).translate(0, .46, 0).rotateZ(i * 1.2566), leaf, root, 0, 0, s * .12); part(new THREE.OctahedronGeometry(.14, 0), leaf, root, 0, 0, .14); if (path.gold) root.userData.size = .85; else if (n) root.userData.size = .88;
      }
    }
    const drop = new THREE.MeshBasicMaterial({ color: 0xe6fdff, transparent: true, opacity: .85 }); for (let i = 0; i < 8; i++) { const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(.3, 1), drop); mesh.visible = false; this.group.add(mesh); this.shots.push({ mesh, from: new THREE.Vector3(), to: new THREE.Vector3(), mark: null, t: 1, time: 1 }); }
    const pearl = new THREE.MeshBasicMaterial({ color: 0xffe9a8 }); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832, x = RANGE.x + Math.sin(a) * (RANGE.r + .5), z = RANGE.z + Math.cos(a) * (RANGE.r + .5); part(new THREE.IcosahedronGeometry(.16, 0), pearl, this.ring, x, (tank.groundBelow(this.v.set(x, 8, z), 12)?.y ?? this.floor) + .1, z); } this.ring.visible = false; this.group.add(this.ring);
  }
  get marks() { return this.all[this.level - 1]; }
  get seconds() { return this.level === 2 ? RANGE.hard : RANGE.seconds; }
  get active() { return this.state !== 'off'; }
  get left() { return this.state === 'on' ? 1 - this.clock / this.seconds : this.state === 'ready' ? 1 : 0; }
  start(level: 1 | 2 = 1) { this.stop(); this.level = level; this.state = 'ready'; this.now = -1; this.clock = this.score = this.tourists = this.hits = this.shotsFired = 0; this.wait = 0; this.ring.visible = true; for (const m of this.marks) { m.up = m.claimed = m.root.visible = false; m.popped = 0; if (m.bubble) m.bubble.visible = false; } }
  stop() { this.state = 'off'; this.aimed = null; this.ring.visible = false; for (const m of this.marks) m.root.visible = m.up = false; for (const s of this.shots) { s.t = s.time; s.mesh.visible = false; } }
  /** Keeps the shooter inside the ring of pearls. */
  hold(p: THREE.Vector3, dt: number) { const dx = p.x - RANGE.x, dz = p.z - RANGE.z, d = Math.hypot(dx, dz), over = d - (this.state === 'ready' ? 1.5 : RANGE.r); // starts near the middle
    if (over > 0) { const k = Math.min(over, Math.max(14 * dt, over < .5 ? over : 0)) / d; p.x -= dx * k; p.z -= dz * k; } }
  /** What the crosshair is on. A little generous, so a near miss still counts. */
  private find(cam: THREE.Camera, shooter: THREE.Vector3) {
    this.ray.origin.setFromMatrixPosition(cam.matrixWorld); cam.getWorldDirection(this.ray.direction); let best: Mark | null = null, least = 1; const skip = this.w.subVectors(shooter, this.ray.origin).dot(this.ray.direction);
    for (const m of this.marks) { if (!m.up || m.claimed) continue; const along = this.v.subVectors(m.pos, this.ray.origin).dot(this.ray.direction); if (along < skip) continue; const off = this.ray.distanceToPoint(m.pos) / (m.path.tourist ? .85 : (m.path.gold ? .8 : 1) + T.aimHelp); if (off < least && this.tank.rayDistance(this.ray.origin, this.v.copy(m.pos).sub(this.ray.origin).normalize(), along) > along - 1) { least = off; best = m; } }
    return best;
  }
  /** Sends a bubble from the claw to whatever is under the crosshair. False while the claw is still opening again. */
  shoot(cam: THREE.Camera, shooter: THREE.Vector3, from: THREE.Vector3) {
    if (this.state !== 'on' || this.wait > 0) return false; this.wait = RANGE.reload; this.shotsFired++; const s = this.shots.find(o => o.t >= o.time); if (!s) return false;
    const m = this.find(cam, shooter); s.mark = m; s.from.copy(from); if (m) { m.claimed = true; s.to.copy(m.pos); } else s.to.copy(this.ray.origin).addScaledVector(this.ray.direction, this.tank.rayDistance(this.ray.origin, this.ray.direction, 48));
    s.t = 0; s.time = Math.max(.08, s.from.distanceTo(s.to) / 75); s.mesh.visible = true; return true;
  }
  update(dt: number, cam: THREE.Camera, shooter: THREE.Vector3) {
    if (this.state === 'off') return; this.clock += dt; this.wait -= dt;
    if (this.state === 'ready' && this.clock > 2.6) { this.state = 'on'; this.clock = 0; this.onGo(); }
    else if (this.state === 'on' && this.clock >= this.seconds) { this.state = 'over'; this.clock = 0; }
    else if (this.state === 'over' && this.clock > 1.1) { this.stop(); this.onEnd(); return; }
    const now = this.now = this.state === 'on' ? this.clock : this.state === 'over' ? this.seconds + this.clock : -1;
    for (const m of this.marks) {
      const p = m.path, t = now - p.at, r = m.root, size = r.userData.size ?? 1;
      if (m.popped > 0) { m.popped += dt; if (m.bubble) { r.position.y += dt * 5; r.rotation.y += dt * 3; r.visible = m.popped < 2.5; } else { r.scale.setScalar(size * (1 + m.popped * 5)); r.visible = m.popped < .1; } continue; }
      m.up = r.visible = t > 0 && t < p.life; if (!m.up) continue; const f = t / p.life; let y: number, a = p.a + ((p.to ?? p.a) - p.a) * f;
      if (p.kind === 'peek') y = -1.8 + (p.h + 1.8) * smooth(t, 0, .35) * (1 - smooth(t, p.life - .35, p.life)); else if (p.kind === 'rise') y = -1.6 + (p.h + 1.6) * smooth(t, 0, .45) * (1 - smooth(t, p.life - .45, p.life)) + Math.sin(t * 3 + p.a) * .12; else if (p.kind === 'toss') y = -1.2 + p.h * t * (1 - f); else y = p.h + Math.sin(t * 2.4 + p.at) * .9;
      m.pos.set(RANGE.x - p.d, this.floor + y, RANGE.z - a); r.position.copy(m.pos); r.scale.setScalar(size); if (p.tourist) r.rotation.set(0, (p.to ?? 0) > p.a ? Math.PI : 0, Math.sin(t * 5) * .12); else r.rotation.set(0, Math.PI / 2 + Math.sin(t * 2.5) * .4, p.kind === 'toss' ? t * 3 : Math.sin(t * 2) * .2, 'YXZ');
    }
    for (const s of this.shots) if (s.t < s.time) {
      s.t += dt; if (s.mark) s.to.copy(s.mark.pos); const k = Math.min(1, s.t / s.time); s.mesh.position.lerpVectors(s.from, s.to, k); s.mesh.scale.setScalar(.6 + k * .9); if (k < 1) continue; s.mesh.visible = false;
      if (!s.mark) { this.onMiss(s.to); continue; } const m = s.mark; m.popped = 1e-4; m.up = false; if (m.bubble) { m.bubble.visible = true; this.tourists++; } else this.hits++; this.score = Math.max(0, this.score + m.worth); this.onPop(m.pos, m.worth);
    }
    this.aimed = this.state === 'on' ? this.find(cam, shooter) : null;
  }
}
