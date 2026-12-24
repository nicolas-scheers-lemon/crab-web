import * as THREE from 'three';
import type { Tank } from './tank';
import type { Input } from './input';
import { T } from './tuning';

export type Move = 'ground' | 'jump' | 'double' | 'triple' | 'fall' | 'flutter' | 'wallslide' | 'walljump' | 'longjump' | 'backflip';
export type GameEvent = 'jump' | 'double' | 'triple' | 'walljump' | 'longjump' | 'backflip' | 'land' | 'flutter' | 'skid' | 'bounce';
const R = .5, H = 2.3, WALKABLE = .6, WALL = .35;
const UP = new THREE.Vector3(0, 1, 0);
const seg = new THREE.Line3(), box = new THREE.Box3(), triP = new THREE.Vector3(), capP = new THREE.Vector3(), n = new THREE.Vector3(), foot = new THREE.Vector3();
const wish = new THREE.Vector3(), hv = new THREE.Vector3();
const toward = (a: number, b: number, d: number) => a < b ? Math.min(b, a + d) : Math.max(b, a - d);

export class Player {
  pos = new THREE.Vector3(); prev = new THREE.Vector3(); vel = new THREE.Vector3();
  yaw = Math.PI; move: Move = 'fall'; grounded = false; crouching = false; moveTime = 0; landSpeed = 0;
  /** Crouching can also start a slow walk, for sneaking. */ tiptoe = false;
  wallN = new THREE.Vector3(); events: GameEvent[] = [];
  private coyote = 0; private wallTime = 0; private buffer = 0; private lock = 0; private seen = 0;
  private lastWall = new THREE.Vector3(); private canDouble = false; private flutterLeft = 0;
  private chain = 0; private sinceLand = 9; private canCut = false; private airTime = 0;
  constructor(public world: Tank) { this.respawn(); }
  respawn() { this.pos.copy(this.world.spawn); this.prev.copy(this.pos); this.vel.set(0, 0, 0); this.yaw = this.world.spawnYaw; this.set('fall'); }
  /** Steps out somewhere else, such as another tank. */
  place(at: THREE.Vector3, yaw: number) { this.pos.copy(at); this.prev.copy(at); this.vel.set(0, 0, 0); this.yaw = yaw; this.grounded = false; this.wallTime = 0; this.set('fall'); }
  /** Forget button presses that were meant for something else, such as closing a dialogue. */
  ignorePresses(input: Input) { this.seen = input.presses; this.buffer = 0; }
  private set(m: Move) { if (this.move !== m) { this.move = m; this.moveTime = 0; } }

  step(dt: number, input: Input, camYaw: number) {
    this.prev.copy(this.pos); this.moveTime += dt;
    if (input.presses !== this.seen) { this.seen = input.presses; this.buffer = .13; }
    this.buffer -= dt; this.coyote -= dt; this.wallTime -= dt; this.lock -= dt; this.sinceLand += dt;

    const s = Math.sin(camYaw), c = Math.cos(camYaw);
    wish.set(input.moveX * c - input.moveY * s, 0, -input.moveX * s - input.moveY * c);
    const amount = Math.min(1, wish.length());
    hv.set(this.vel.x, 0, this.vel.z);
    const speed = hv.length();
    this.crouching = this.grounded && input.crouch;

    // Horizontal movement
    if (this.grounded) {
      if (amount > .05 && (this.tiptoe || !(this.crouching && speed < 2))) {
        const reversing = speed > 6 && hv.dot(wish) < -.3 * speed * amount;
        if (reversing && this.sinceLand > .1 && this.moveTime > .25) { this.events.push('skid'); this.moveTime = 0; }
        const target = T.runSpeed * amount * (this.crouching ? .35 : 1);
        // Steer the existing momentum round instead of cancelling it, so turns are curved.
        if (!reversing && speed > 1) {
          const want = Math.atan2(wish.x, wish.z), have = Math.atan2(hv.x, hv.z);
          const d = Math.atan2(Math.sin(want - have), Math.cos(want - have));
          hv.applyAxisAngle(UP, Math.sign(d) * Math.min(Math.abs(d), T.turnSpeed * dt));
        }
        const goal = wish.clone().setLength(target).sub(hv), len = goal.length();
        hv.addScaledVector(goal, Math.min(1, (reversing ? T.friction * 1.4 : T.accel) * dt / Math.max(len, 1e-5)));
      } else hv.setLength(Math.max(0, speed - T.friction * (this.crouching ? .4 : 1) * dt));
    } else if (amount > .05) {
      const top = Math.max(T.runSpeed, speed);
      hv.addScaledVector(wish, T.airAccel * dt * (this.lock > 0 ? .15 : 1));
      if (hv.length() > top) hv.setLength(top);
    } else hv.multiplyScalar(Math.exp(-(this.lock > 0 ? 0 : 1.4) * dt));
    this.vel.x = hv.x; this.vel.z = hv.z;

    // Jumps, in order of priority
    if (this.buffer > 0) {
      const go = hv.length();
      if (this.grounded || this.coyote > 0) {
        if (input.crouch && go > T.runSpeed * .3) {
          hv.setLength(T.longJumpSpeed); this.vel.set(hv.x, T.longJumpUp, hv.z); this.launch('longjump', 0);
        } else if (input.crouch) {
          this.vel.set(-Math.sin(this.yaw) * 4, T.backflipUp, -Math.cos(this.yaw) * 4); this.launch('backflip', 0);
        } else {
          this.chain = this.sinceLand < .2 && go > T.runSpeed * .6 ? this.chain + 1 : 1;
          const k = [1, 1, T.secondJump, T.tripleJump][this.chain];
          this.vel.y = T.jumpSpeed * k; const triple = this.chain === 3;
          this.launch(triple ? 'triple' : 'jump', triple ? 0 : this.chain); this.canCut = true;
        }
      } else if (this.wallTime > 0 && this.lastWall.dot(this.wallN) < .7) {
        this.vel.set(this.wallN.x * T.wallJumpOut, T.wallJumpUp, this.wallN.z * T.wallJumpOut);
        this.yaw = Math.atan2(this.wallN.x, this.wallN.z); this.lastWall.copy(this.wallN);
        this.lock = .22; this.wallTime = 0; this.canDouble = true; this.flutterLeft = T.flutterTime; this.launch('walljump', 0, false);
      } else if (T.doubleJump && this.canDouble) {
        this.vel.y = T.doubleJumpSpeed; this.canDouble = false; this.launch('double', 0, false); this.canCut = true;
      }
    }

    // Vertical movement
    const lift = this.world.lift(this.pos);
    if (lift) { // carried up by bubbles, then bobbing at the top
      const want = Math.min(11, Math.max(-6, (lift.top - this.pos.y) * 3.5)); this.vel.y = toward(this.vel.y, want, 80 * dt);
      // The bubbles catch you: they slow a sideways rush and, with no direction held, draw you to the middle
      const rush = Math.hypot(this.vel.x, this.vel.z); if (rush > 4.5) { const k = Math.max(4.5, rush - 80 * dt) / rush; this.vel.x *= k; this.vel.z *= k; }
      if (amount < .05) { this.vel.x = toward(this.vel.x, (lift.x - this.pos.x) * 2, 30 * dt); this.vel.z = toward(this.vel.z, (lift.z - this.pos.z) * 2, 30 * dt); }
      this.grounded = false; this.coyote = 0; this.canCut = false; this.canDouble = true; this.flutterLeft = T.flutterTime; this.lastWall.set(0, 0, 0); this.airTime = 0; this.chain = 0;
      if (this.move !== 'double' || this.moveTime > .4) this.set('flutter');
    } else if (!this.grounded) {
      this.airTime += dt;
      if (this.canCut && !input.jump && this.vel.y > 0) { this.vel.y *= T.jumpCut; this.canCut = false; }
      const pushing = this.wallTime > .08 && wish.dot(this.wallN) < -.3;
      const above = this.pos.y + 1 > this.world.waterY;
      if (pushing && this.vel.y < 0) {
        this.set('wallslide'); this.vel.y = Math.max(this.vel.y - T.gravity * dt, -T.wallSlideSpeed);
        this.yaw = Math.atan2(-this.wallN.x, -this.wallN.z);
      } else if (T.flutter && input.jump && this.flutterLeft > 0 && this.airTime > .12 && !above
        && (this.move === 'flutter' || this.vel.y <= 0)) {
        if (this.move !== 'flutter') this.events.push('flutter');
        this.set('flutter'); this.flutterLeft -= dt; this.vel.y = toward(this.vel.y, T.flutterLift, 45 * dt);
        // Fluttering sheds extra speed, otherwise a long jump would cross the whole tank.
        const fast = Math.hypot(this.vel.x, this.vel.z), cap = T.runSpeed * .8;
        if (fast > cap) { const k = Math.max(cap, fast - (22 + T.airAccel) * dt) / fast; this.vel.x *= k; this.vel.z *= k; }
      } else {
        const g = this.vel.y > 0 ? T.gravity : T.fallGravity;
        this.vel.y = Math.max(-T.maxFall, this.vel.y - g * (above ? 2 : 1) * dt);
        if (this.move === 'flutter' || this.move === 'wallslide' || (this.move === 'ground')) this.set('fall');
      }
    } else this.vel.y = -2;
    // Springs: holding jump goes higher, and you get your double jump and flutter back
    if (!this.grounded && this.vel.y < 0 && this.world.bounce(this.pos)) {
      this.vel.x *= .5; this.vel.z *= .5; this.vel.y = input.jump ? T.jellyHigh : T.jellyBounce; this.launch('jump', 0); this.events[this.events.length - 1] = 'bounce'; this.canDouble = true; this.flutterLeft = T.flutterTime; this.lastWall.set(0, 0, 0);
    }

    // Face where we are going
    if (amount > .05 && this.lock <= 0 && this.move !== 'wallslide' && this.move !== 'longjump' && this.move !== 'backflip') {
      const d = Math.atan2(wish.x, wish.z) - this.yaw;
      this.yaw += Math.atan2(Math.sin(d), Math.cos(d)) * (1 - Math.exp(-(this.grounded ? 16 : 7) * dt));
    }

    const was = this.grounded, fall = this.vel.y;
    this.pos.addScaledVector(this.vel, dt); this.grounded = false;
    this.collide();
    if (was && !this.grounded && this.vel.y <= 0) this.snap();
    if (this.grounded) {
      this.coyote = .1; this.canDouble = true; this.flutterLeft = T.flutterTime; this.lastWall.set(0, 0, 0); this.airTime = 0;
      if (!was) { this.landSpeed = -fall; this.sinceLand = 0; if (fall < -3) this.events.push('land'); }
      if (this.sinceLand > .2) this.chain = 0;
      this.set('ground');
    }
    if (this.pos.y < -6 || Math.hypot(this.pos.x, this.pos.z) > this.world.limit) this.respawn();
  }
  private launch(m: Move, chain: number, normal = true) {
    this.grounded = false; this.coyote = 0; this.buffer = 0; this.canCut = false; this.chain = chain; this.airTime = 0;
    if (normal) this.wallTime = 0;
    this.move = m; this.moveTime = 0; this.events.push(m as GameEvent);
  }
  private collide() {
    const p = this.pos;
    seg.start.set(p.x, p.y + R, p.z); seg.end.set(p.x, p.y + H - R, p.z);
    box.makeEmpty(); box.expandByPoint(seg.start); box.expandByPoint(seg.end); box.expandByScalar(R);
    // Leaves are paper thin, so push away from whichever side the shrimp is on.
    for (const bvh of [this.world.solid, this.world.leaves]) bvh.shapecast({
      intersectsBounds: b => b.intersectsBox(box),
      intersectsTriangle: tri => {
        const d = tri.closestPointToSegment(seg, triP, capP);
        if (d >= R || d < 1e-6) return false;
        n.subVectors(capP, triP).divideScalar(d); this.contact(R - d); return false;
      },
    });
    p.set(seg.start.x, seg.start.y - R, seg.start.z);
  }
  private contact(depth: number) {
    const v = this.vel;
    if (n.y > WALKABLE) { // ground: push straight up so slopes never make you drift
      if (v.y > .1 && v.dot(n) >= 0) return;
      seg.start.y += depth / n.y; seg.end.y += depth / n.y; if (v.y <= .1) this.grounded = true; return;
    }
    seg.start.addScaledVector(n, depth); seg.end.addScaledVector(n, depth);
    if (Math.abs(n.y) < WALL) { this.wallN.set(n.x, 0, n.z).normalize(); this.wallTime = .14; n.copy(this.wallN); }
    const vn = v.dot(n); if (vn < 0) v.addScaledVector(n, -vn);
  }
  private snap() {
    foot.copy(this.pos); foot.y += R;
    const hit = this.world.groundBelow(foot, R + .45);
    if (hit && hit.normalY > WALKABLE) { this.pos.y = hit.y; this.grounded = true; }
  }
}
