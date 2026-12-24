import * as THREE from 'three';
import type { Tank } from './tank';
import type { Player } from './player';
import type { Input } from './input';
import { T } from './tuning';
const dir = new THREE.Vector3(), goal = new THREE.Vector3(), chest = new THREE.Vector3(), back = new THREE.Vector3();
const GAP = 9; // walls closer together than this count as a wall-jump shaft
export class FollowCamera {
  yaw = 0; pitch = .32; dist = 12; target = new THREE.Vector3(); /** What the camera looks at: the target, or a point beside it while aiming. */ focus = new THREE.Vector3(); aim = false; private lean = 0; pos = new THREE.Vector3(); private idle = 9;
  private wall = false; private gap = false; private landed = 0; private axis = new THREE.Vector3(); private middle = 0; private half = 0; private rate = 14;
  constructor(public world: Tank) {}
  reset(p: Player) { this.yaw = p.yaw - Math.PI; this.pitch = .32; this.target.copy(p.pos).y += 1.8; this.dist = T.cameraDistance; this.focus.copy(this.target); this.lean = 0; this.wall = this.gap = false; this.rate = 14; }
  /** Wall mode starts on the first wall slide or wall jump and lasts until the shrimp has landed. */
  private updateWall(dt: number, at: THREE.Vector3, p: Player) {
    this.landed = p.grounded ? this.landed + dt : 0;
    if (this.landed > .25) { this.wall = this.gap = false; return; }
    if (p.move !== 'wallslide' && p.move !== 'walljump') return;
    this.wall = true; if (this.gap) return;
    chest.copy(at).y += 1; this.axis.copy(p.wallN); back.copy(p.wallN).negate();
    const ahead = this.world.rayDistance(chest, this.axis, GAP), behind = this.world.rayDistance(chest, back, GAP);
    if (ahead + behind < GAP) { this.gap = true; this.middle = chest.dot(this.axis) + (ahead - behind) / 2; this.half = (ahead + behind) / 2 - .5; }
  }
  update(dt: number, at: THREE.Vector3, p: Player, input: Input, talkTo: THREE.Vector3 | null = null, fromSide = false) {
    this.idle = input.lookX || input.lookY ? 0 : this.idle + dt;
    const k = (r: number) => 1 - Math.exp(-r * dt); this.lean += ((this.aim ? 1 : 0) - this.lean) * k(5); if (!this.aim && this.lean < .002) this.lean = 0;
    const slow = this.aim ? T.aimSpeed : 1; this.yaw -= input.lookX * slow; this.pitch = THREE.MathUtils.clamp(this.pitch + input.lookY * slow, -.35 - .5 * this.lean, 1.35);
    this.updateWall(dt, at, p);
    if (talkTo) {
      // Show both speakers, side on when there is room
      if (fromSide && this.idle > .6) {
        const a = Math.atan2(talkTo.z - at.z, at.x - talkTo.x), near = Math.cos(a - this.yaw) >= 0 ? a : a + Math.PI;
        this.yaw += Math.atan2(Math.sin(near - this.yaw), Math.cos(near - this.yaw)) * k(2.5);
      }
    } else if (this.wall) {
      // Wall jumping: never swing round after the shrimp. Between two walls, look along the gap instead.
      if (this.gap && this.idle > .6) {
        const a = Math.atan2(-this.axis.z, this.axis.x); // looks along the gap, at right angles to the walls
        const near = Math.cos(a - this.yaw) >= 0 ? a : a + Math.PI;
        this.yaw += Math.atan2(Math.sin(near - this.yaw), Math.cos(near - this.yaw)) * k(3);
      }
    } else if (this.idle > 1 && !this.aim) {
      // Drift round behind the shrimp, unless the player is steering the camera or running at it.
      const sp = Math.hypot(p.vel.x, p.vel.z);
      if (sp > 2) {
        const side = Math.sin(Math.atan2(-p.vel.x, -p.vel.z) - this.yaw);
        this.yaw += side * T.cameraFollow * dt * Math.min(1, sp / T.runSpeed);
      }
    }
    // Between two walls, hold the middle of the gap so the view does not swing with every bounce.
    goal.copy(at); if (talkTo) goal.lerp(talkTo, .5); 
    if (this.gap) {
      // Past the walls (say, over the top of a pillar) the view follows again, without a jump.
      const off = at.dot(this.axis) - this.middle; goal.addScaledVector(this.axis, -THREE.MathUtils.clamp(off, -this.half, this.half));
    }
    this.rate += ((this.wall ? 6 : talkTo ? 4 : 14) - this.rate) * k(this.wall || talkTo ? 12 : 3);
    this.target.x += (goal.x - this.target.x) * k(this.rate); this.target.z += (goal.z - this.target.z) * k(this.rate);
    // Vertical follow is lazy while airborne, so small jumps do not shake the view.
    const dy = at.y + 1.8 - this.target.y;
    this.target.y += dy * k(this.aim ? 10 : p.grounded ? 8 : this.wall ? 6 : Math.abs(dy) > 3.5 || p.vel.y < -10 ? 7 : 2);
    dir.set(Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
    // Aiming looks past the shrimp's shoulder, so it is never in front of the crosshair
    this.focus.copy(this.target); if (this.lean) { back.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw)); this.focus.addScaledVector(back, Math.max(0, Math.min(1.7 * this.lean, this.world.rayDistance(this.target, back, 3) - .6))).y += .8 * this.lean; }
    const far = T.cameraDistance + (Math.min(6.2, T.cameraDistance) - T.cameraDistance) * this.lean, hit = this.world.rayDistance(this.focus, dir, T.cameraDistance + .8);
    const want = Math.max(1, Math.min(talkTo ? Math.min(9.5, far) : far, hit - .8));
    this.dist = want < this.dist && (!talkTo || hit - .8 < this.dist) ? want : this.dist + (want - this.dist) * k(4);
    this.pos.copy(this.focus).addScaledVector(dir, this.dist);
  }
}
