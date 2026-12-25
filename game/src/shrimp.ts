import * as THREE from 'three';
import type { Player } from './player';
import { T } from './tuning';
/** The shrimp, animated entirely in code. Its origin is at its feet and it faces +z. */
export class Shrimp {
  root = new THREE.Group(); private spin = new THREE.Group(); private body = new THREE.Group();
  private legs: THREE.Group[] = []; private arms: THREE.Group[] = []; private tail: THREE.Group[] = [];
  private phase = 0; private squash = 0; private squashV = 0; private lean = 0; private roll = 0; private lastYaw = 0; private pitch = 0;
  /** Lying down: the tail trails straight behind. */ lying = false;
  constructor(color = 0xe8141c) {
    const red = new THREE.MeshLambertMaterial({ color, emissive: new THREE.Color(color).multiplyScalar(.08), flatShading: true, side: THREE.DoubleSide });
    this.root.add(this.spin); this.spin.position.y = 1; this.spin.add(this.body); this.body.position.y = -1;
    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D) => { const o = new THREE.Mesh(g, m); o.castShadow = true; parent.add(o); return o; };
    // Pointed hull: height, half width, depth offset
    const rings = [[.42, .03, .1], [.55, .2, .05], [.95, .42, 0], [1.35, .44, 0], [1.75, .3, 0], [2.3, .015, .06]], S = 6, v: number[] = [], idx: number[] = [];
    for (const [y, w, z] of rings) for (let j = 0; j < S; j++) { const a = j / S * Math.PI * 2; v.push(Math.sin(a) * w * 1.08, y, Math.cos(a) * w * .85 + z); }
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < S; j++) { const a = i * S + j, b = i * S + (j + 1) % S; idx.push(a, b, b + S, a, b + S, a + S); }
    const hull = new THREE.BufferGeometry(); hull.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); hull.setIndex(idx); hull.computeVertexNormals(); mesh(hull, red, this.body);
    const black = new THREE.MeshBasicMaterial({ color: 0x08080a }), white = new THREE.MeshBasicMaterial({ color: 0xffffff });
    for (const s of [-1, 1]) {
      const e = mesh(new THREE.IcosahedronGeometry(.15, 1), black, this.body); e.position.set(s * .43, 1.8, .08);
      const a = mesh(new THREE.IcosahedronGeometry(.055, 0), white, e); a.position.set(-.03, .06, .125); const b = mesh(new THREE.IcosahedronGeometry(.028, 0), white, e); b.position.set(.05, -.05, .135);
      const limb = (x: number, y: number, up: number, len: number, w: number) => {
        const g = new THREE.Group(); g.position.set(s * x, y, .06); this.body.add(g);
        const bone = (l: number, r: number, parent: THREE.Object3D) => mesh(new THREE.CylinderGeometry(r * .6, r, l, 4).translate(0, l / 2, 0), red, parent);
        const a = bone(len, w, g); a.rotation.z = -s * up; const k = new THREE.Group(); k.position.set(s * Math.sin(up) * len, Math.cos(up) * len, 0); g.add(k); bone(len * 1.15, w * .8, k).rotation.z = -s * 2.65; return g;
      };
      for (let i = 0; i < 3; i++) this.arms.push(limb(.38, 1.26 - i * .16, 1.15 + i * .12, .34 - i * .03, .042));
      const leg = new THREE.Group(); leg.position.set(s * .2, .66, .02); this.body.add(leg);
      const thigh = mesh(new THREE.CylinderGeometry(.045, .055, .3, 4), red, leg); thigh.position.set(s * .06, -.13, 0); thigh.rotation.z = s * .4;
      const shin = mesh(new THREE.CylinderGeometry(.045, .02, .42, 4), red, leg); shin.position.set(s * .14, -.45, 0); shin.rotation.z = s * .1; this.legs.push(leg);
    }
    let parent: THREE.Object3D = this.body;
    for (let i = 0; i < 4; i++) {
      const g = new THREE.Group(); g.position.set(0, i ? -.05 : .85, i ? -.24 : -.24); parent.add(g); parent = g; this.tail.push(g);
      const w = .25 - i * .045;
      if (i < 3) { const m = mesh(new THREE.CylinderGeometry(w * .75, w, .3, 5), red, g); m.rotation.x = -Math.PI / 2; m.position.z = -.1; }
      else for (const s of [-1, 0, 1]) { const f = mesh(new THREE.ConeGeometry(.13, .42, 3).scale(1, 1, .3), red, g); f.rotation.set(-Math.PI / 2, 0, 0); f.rotation.z = s * .55; f.position.set(s * .13, 0, -.17); f.rotation.order = 'YXZ'; }
    }
  }
  /** Puts something on the shrimp that moves with its body. */
  wear(o: THREE.Object3D) { this.body.add(o); }
  kick(v: number) { this.squashV += v; }
  update(dt: number, p: Player) {
    const sp = Math.hypot(p.vel.x, p.vel.z), run = Math.min(1.4, sp / T.runSpeed), ground = p.move === 'ground', t = p.moveTime, damp = (r: number) => 1 - Math.exp(-r * dt);
    this.phase += dt * (ground ? 4 + sp * 2 : p.move === 'flutter' ? 42 : 7);
    this.squashV += (-this.squash * 260 - this.squashV * 17) * dt; this.squash += this.squashV * dt;
    const dy = Math.atan2(Math.sin(p.yaw - this.lastYaw), Math.cos(p.yaw - this.lastYaw)); this.lastYaw = p.yaw;
    this.roll += (THREE.MathUtils.clamp(-dy / Math.max(dt, .001) * .05 * run, -.4, .4) - this.roll) * damp(10);
    let lean = ground ? run * .38 : THREE.MathUtils.clamp(p.vel.y * -.012, -.15, .25);
    if (p.move === 'longjump') lean = 1.25; if (p.move === 'wallslide') lean = -.15; if (p.move === 'flutter') lean = .1 + Math.sin(this.phase) * .05;
    this.lean += (lean - this.lean) * damp(14);
    const turn = (d: number) => { const k = Math.min(1, t / d); return (1 - (1 - k) ** 2) * Math.PI * 2; };
    this.pitch = p.move === 'backflip' ? -turn(.75) : p.move === 'triple' ? turn(.65) : 0;
    this.root.rotation.y = p.yaw; this.spin.rotation.set(this.lean + this.pitch, p.move === 'double' ? turn(.38) : 0, this.roll);
    const crouch = p.crouching ? -.32 : 0, idle = ground && sp < 1 ? Math.sin(this.phase * .7) * .02 : 0, q = THREE.MathUtils.clamp(this.squash + crouch + idle, -.5, .5);
    this.root.scale.set(1 - q * .5, 1 + q, 1 - q * .5);
    this.body.position.y = -1 + (ground ? Math.abs(Math.sin(this.phase)) * .12 * run : 0);
    this.legs.forEach((l, i) => { const s = i ? 1 : -1; l.rotation.x = ground ? Math.sin(this.phase) * s * Math.min(1, run) * 1.05 : p.move === 'flutter' ? Math.sin(this.phase) * s * .9 : .35 + s * .3; });
    this.arms.forEach((a, i) => { const s = i < 3 ? 1 : -1, w = Math.sin(this.phase * (ground ? 1 : .8) + i * 1.1); a.rotation.y = w * (.15 + run * .3) * s; a.rotation.z = (ground ? w * .1 : .35 + w * (p.move === 'flutter' ? .4 : .12)) * s; });
    this.tail.forEach((g, i) => { const curl = p.move === 'backflip' || p.move === 'triple' ? .75 : this.lying ? .07 : p.move === 'longjump' ? -.1 : .28; g.rotation.x += ((i ? -curl : this.lying ? -1.15 : -.35 + this.lean * .5) + Math.sin(this.phase * .5 - i * .7) * (.05 + run * .1) - g.rotation.x) * damp(16); });
  }
}
