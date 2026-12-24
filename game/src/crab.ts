import * as THREE from 'three';
import type { Tank } from './tank';
export type CrabState = 'hiding' | 'emerging' | 'rebuilding' | 'out' | 'gliding';
export interface CrabLook { body: number; deep: number; soft: number; shellA: number; shellB: number; hermit: boolean }
const CLAY: CrabLook = { body: 0xff9354, deep: 0xe86a3c, soft: 0xf6b7a4, shellA: 0xffe04a, shellB: 0xfff0b8, hermit: true };
export const FLINT_LOOK: CrabLook = { body: 0x35c9a8, deep: 0x1f9c8c, soft: 0xbfeede, shellA: 0xff5c8a, shellB: 0xffd0dc, hermit: false };
const PIECES = 10, SPEED = 3.6;
const toward = (yaw: number, want: number, k: number) => yaw + Math.atan2(Math.sin(want - yaw), Math.cos(want - yaw)) * k;

/** A crab neighbour: a hermit crab with a shell on its back, or a regular broad one. Origin at its feet, facing +z. */
export class Crab {
  root = new THREE.Group(); state: CrabState = 'hiding'; pos = new THREE.Vector3(); yaw = 0;
  onPiece: (i: number) => void = () => {}; onState: (s: CrabState) => void = () => {};
  talking = false; radius = 1.35;
  private body = new THREE.Group(); private eyes: THREE.Group[] = []; private balls: THREE.Group[] = []; private legs: THREE.Group[] = []; private claws: THREE.Group[] = [];
  private shell: { mesh: THREE.Mesh; home: THREE.Vector3; size: number; from: THREE.Vector3; done: boolean }[] = [];
  roam = 2.6; private from = new THREE.Vector3(); private goal = new THREE.Vector3();
  private t = 0; private clock = 0; private wait = 2; private bury = 1; private shy = 0; private walk = 0; private moving = 0; private v = new THREE.Vector3();

  /** Starts tucked away in `den`; `home` is where it potters about once it is out. */
  constructor(private world: Tank, private den: THREE.Vector3, private home: THREE.Vector3, private look = CLAY) {
    this.pos.copy(den); this.pos.y = this.floor(den.x, den.y, den.z); this.yaw = Math.atan2(home.x - den.x, home.z - den.z);
    this.build();
  }
  private floor(x: number, y: number, z: number) { return this.world.groundBelow(this.v.set(x, y, z), 12)?.y ?? 0; }
  private build() {
    const tone = (color: number) => new THREE.MeshLambertMaterial({ color, emissive: new THREE.Color(color).multiplyScalar(.1), flatShading: true });
    const coral = tone(this.look.body), deep = tone(this.look.deep), soft = tone(this.look.soft), white = new THREE.MeshBasicMaterial({ color: 0xfffbe6 }), black = new THREE.MeshBasicMaterial({ color: 0x08080a });
    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.position.set(x, y, z); parent.add(o); return o; };
    this.root.add(this.body);
    const hermit = this.look.hermit, wide = hermit ? .6 : 1.05; // how far out the legs and claws sit
    if (hermit) mesh(new THREE.IcosahedronGeometry(.75, 1).scale(1.12, .72, .9), coral, this.body, 0, .95, .25);
    else {
      this.radius = 1.7;
      const back = new THREE.IcosahedronGeometry(1, 1), P = back.attributes.position; // broad at the front, narrower behind, flat underneath
      for (let i = 0; i < P.count; i++) { const z = P.getZ(i), y = P.getY(i); P.setXYZ(i, P.getX(i) * (1.55 + z * .28), y * (y > 0 ? .62 : .34), z * .98); }
      back.computeVertexNormals(); mesh(back, coral, this.body, 0, .98, 0); mesh(new THREE.IcosahedronGeometry(1, 1).scale(1.25, .3, .8), soft, this.body, 0, .78, .06);
      for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const spike = mesh(new THREE.ConeGeometry(.13, .42, 4), deep, this.body, s * (1.72 - i * .16), 1.08, .42 - i * .42); spike.rotation.z = -s * 1.25; } // spiky edge
    }
    if (hermit) mesh(new THREE.IcosahedronGeometry(.5, 0).scale(.9, .8, 1.3), soft, this.body, 0, .95, -.55); // the soft bit it is embarrassed about
    for (const s of [-1, 1]) {
      const stalk = new THREE.Group(); stalk.position.set(s * .3, 1.35, .6); stalk.rotation.z = -s * .16; this.body.add(stalk); this.eyes.push(stalk);
      mesh(new THREE.CylinderGeometry(.05, .08, .6, 5).translate(0, .3, 0), coral, stalk);
      const ball = new THREE.Group(); ball.position.y = .7; stalk.add(ball); this.balls.push(ball);
      mesh(new THREE.IcosahedronGeometry(.21, 1), white, ball); mesh(new THREE.IcosahedronGeometry(.12, 1), black, ball, 0, .01, .13); mesh(new THREE.IcosahedronGeometry(.04, 0), white, ball, -.04, .07, .235);
      if (!hermit) mesh(new THREE.BoxGeometry(.42, .1, .16), black, stalk, 0, .97, .1).rotation.z = -s * .4;
      for (let i = 0; i < (hermit ? 3 : 4); i++) {
        const leg = new THREE.Group(); leg.position.set(s * wide, .85, .35 - i * (hermit ? .35 : .3)); leg.rotation.y = s * (i - 1) * .35; this.body.add(leg); this.legs.push(leg);
        mesh(new THREE.CylinderGeometry(.07, .09, .75, 5), deep, leg, s * .3, .1, 0).rotation.z = -s * 1.25;
        mesh(new THREE.CylinderGeometry(.075, .02, 1.05, 5), coral, leg, s * .78, -.33, 0).rotation.z = s * .28;
      }
      const big = !hermit ? 1.6 : s > 0 ? 1.35 : .9, arm = new THREE.Group(); arm.position.set(s * (hermit ? .6 : .95), .9, .75); this.body.add(arm); this.claws.push(arm);
      mesh(new THREE.CylinderGeometry(.1, .12, .6, 5), deep, arm, s * .15, 0, .2).rotation.set(1.3, 0, -s * .5);
      const hand = new THREE.Group(); hand.position.set(s * .28, .05, .5); hand.scale.setScalar(big); arm.add(hand);
      mesh(new THREE.IcosahedronGeometry(.27, 0).scale(.85, .8, 1.1), coral, hand, 0, 0, .1);
      mesh(new THREE.ConeGeometry(.12, .5, 4), coral, hand, s * .1, .05, .5).rotation.x = Math.PI / 2 - .1; mesh(new THREE.ConeGeometry(.085, .38, 4), deep, hand, -s * .1, -.03, .44).rotation.x = Math.PI / 2 + .15;
    }
    const yellow = new THREE.MeshBasicMaterial({ color: 0xffe23a, fog: false }); this.root.add(this.marker);
    this.marker.add(new THREE.Mesh(new THREE.CylinderGeometry(.2, .1, .75, 5).translate(0, .55, 0), yellow), new THREE.Mesh(new THREE.IcosahedronGeometry(.13, 0), yellow));
    // Ten chambers winding up to a point: one for each piece
    const gold = tone(this.look.shellA), cream = tone(this.look.shellB);
    if (hermit) for (let i = 0; i < PIECES; i++) {
      const q = i / (PIECES - 1), size = .82 * (1 - q) ** .8 + .13, a = i * 1.05 + 2.6, rad = .5 * (1 - q);
      const home = new THREE.Vector3(Math.cos(a) * rad, 1.3 + q * 1.75, -.75 + Math.sin(a) * rad - q * .35);
      const m = mesh(new THREE.IcosahedronGeometry(1, 1), i % 2 ? cream : gold, this.body, ...home.toArray()); m.visible = false; this.shell.push({ mesh: m, home, size, from: new THREE.Vector3(), done: false });
    }
  }
  /** Bobbing marker for when Clay has something new to say. */
  private marker = new THREE.Group(); news = false; calling = false; // calling: wants to be found while still hiding
  private set(s: CrabState) { this.state = s; this.t = 0; this.onState(s); }
  comeOut() { if (this.state === 'hiding') { this.goal.copy(this.home); this.set('emerging'); } }
  /** Restores a saved game in which Clay already has its shell. */
  startOutside() {
    this.pos.copy(this.home); this.pos.y = this.floor(this.pos.x, this.home.y + 4, this.pos.z); this.goal.copy(this.pos); this.bury = 0; this.state = 'out';
    for (const c of this.shell) { c.done = c.mesh.visible = true; c.mesh.position.copy(c.home); c.mesh.scale.setScalar(c.size); }
  }
  /** Back into the pot without a shell, for another go at finding the pieces. */
  hide() { this.pos.set(this.den.x, this.floor(this.den.x, this.den.y, this.den.z), this.den.z); this.yaw = Math.atan2(this.home.x - this.den.x, this.home.z - this.den.z); this.bury = 1; this.state = 'hiding'; this.t = 0; for (const c of this.shell) c.done = c.mesh.visible = false; }
  settle(home: THREE.Vector3) { this.home = home.clone(); }
  /** Floats down to a new home. */
  glideTo(home: THREE.Vector3) { this.from.copy(this.pos); this.home = home.clone(); this.home.y = this.floor(home.x, home.y + 6, home.z); this.set('gliding'); }
  /** Keeps the shrimp from walking through Clay. */
  push(p: THREE.Vector3) {
    if (p.y > this.pos.y + 2.2 || p.y < this.pos.y - 2.3) return; const dx = p.x - this.pos.x, dz = p.z - this.pos.z, d = Math.hypot(dx, dz), min = this.radius + .5;
    if (d < min) { const k = d > 1e-3 ? (min - d) / d : 0; p.x += d > 1e-3 ? dx * k : min; p.z += dz * k; }
  }
  update(dt: number, player: THREE.Vector3) {
    this.t += dt; this.clock += dt; const damp = (r: number) => 1 - Math.exp(-r * dt), dist = Math.hypot(player.x - this.pos.x, player.z - this.pos.z), face = Math.atan2(player.x - this.pos.x, player.z - this.pos.z);
    let step = 0;
    const go = () => {
      const dx = this.goal.x - this.pos.x, dz = this.goal.z - this.pos.z, d = Math.hypot(dx, dz); if (d < .1) return true;
      // Crabs walk sideways
      const heading = Math.atan2(dx, dz), a = heading + Math.PI / 2, b = heading - Math.PI / 2; this.yaw = toward(this.yaw, Math.cos(a - this.yaw) > Math.cos(b - this.yaw) ? a : b, damp(6));
      if (dist < this.radius + .75 && Math.cos(heading - face) > .3) return false; // the shrimp is in the way: wait
      step = Math.min(d, SPEED * dt); this.pos.x += dx / d * step; this.pos.z += dz / d * step;
      const y = this.floor(this.pos.x, this.pos.y + 2, this.pos.z); this.pos.y += (y - this.pos.y) * damp(14); return false;
    };
    if (this.state === 'gliding') {
      const k = Math.min(1, this.t / 6.5), e = k * k * (3 - 2 * k), u = 1 - e, hop = Math.max(this.from.y, this.home.y) + 9;
      this.pos.set(u * this.from.x + e * this.home.x, u * u * this.from.y + 2 * u * e * hop + e * e * this.home.y, u * this.from.z + e * this.home.z); this.yaw += dt * 1.6 * (1 - k);
      if (k >= 1) { this.goal.copy(this.pos); this.set('out'); }
    } else if (this.state === 'hiding') this.yaw = toward(this.yaw, face, damp(3));
    else if (this.state === 'emerging') { if (this.t > 1 && go()) { this.set('rebuilding'); for (const c of this.shell) c.from.copy(player); } }
    else if (this.state === 'rebuilding') {
      this.yaw = toward(this.yaw, face, damp(5)); let left = 0; this.root.updateMatrixWorld();
      this.shell.forEach((c, i) => {
        const k = (this.t - .5 - i * .24) / .55; if (k < 0) { left++; c.from.copy(player).y += 1.4; return; }
        if (k < 1) { left++; c.mesh.visible = true; this.body.worldToLocal(this.v.copy(c.from)); const e = k * k * (3 - 2 * k); c.mesh.position.lerpVectors(this.v, c.home, e); c.mesh.position.y += Math.sin(e * Math.PI) * 2.2; c.mesh.scale.setScalar(.3 + (c.size - .3) * e); }
        else { if (!c.done) { c.done = true; this.onPiece(i); } c.mesh.position.copy(c.home); c.mesh.scale.setScalar(c.size * (1 + .35 * Math.max(0, 1.5 - k))); }
      });
      if (!left && this.t > .5 + PIECES * .24 + 1) this.set('out');
    } else if (this.talking || dist < 5) { this.yaw = toward(this.yaw, face, damp(5)); this.wait = 2.5; this.goal.copy(this.pos); }
    else if ((this.wait -= dt) < 0 && go()) {
      this.wait = 2.5 + Math.random() * 4; const a = Math.random() * 6.283, r = Math.random() * this.roam; this.goal.set(this.home.x + Math.sin(a) * r, 0, this.home.z + Math.cos(a) * r);
    }
    // Animation
    this.moving += ((step > 0 ? 1 : 0) - this.moving) * damp(12); this.walk += dt * (this.moving > .1 ? 19 : 2);
    this.bury += ((this.state === 'hiding' ? 1 : 0) - this.bury) * damp(3); this.shy += ((this.state === 'hiding' && dist < 4.2 && !this.talking ? 1 : 0) - this.shy) * damp(9);
    const cheer = this.state === 'gliding' || (this.state === 'out' && this.t < 2.2 && this.t > 0) ? 1 : 0; const hidden = this.state === 'hiding'; this.marker.visible = !this.talking && (hidden ? this.calling : this.news && this.state === 'out'); this.marker.position.set(0, (hidden ? 10.6 - this.pos.y : this.look.hermit ? 3.9 : 3.2) + Math.sin(this.clock * 4) * .15, 0); // above the pot while hiding
    this.root.position.copy(this.pos); this.root.position.y -= this.bury * 1.32 + this.shy * .45; this.root.rotation.y = this.yaw;
    this.body.position.y = Math.abs(Math.sin(this.walk)) * .1 * this.moving + Math.sin(this.clock * 2) * .025 + cheer * Math.abs(Math.sin(this.t * 9)) * .5; this.body.rotation.z = Math.sin(this.walk) * .06 * this.moving;
    const blink = this.clock % 3.7 < .13 ? .1 : 1 - this.shy * .85; this.balls.forEach(b => { b.scale.y = blink; });
    this.eyes.forEach((e, i) => { e.rotation.x = Math.sin(this.clock * 1.7 + i) * .07; });
    this.legs.forEach((l, i) => { l.rotation.z = Math.sin(this.walk + i * 2.1) * .28 * this.moving; });
    this.claws.forEach((c, i) => { c.rotation.x = -(cheer * 1.1) + Math.sin(this.clock * (this.talking ? 7 : 1.8) + i * 2) * (this.talking ? .22 : .08); });
  }
}
