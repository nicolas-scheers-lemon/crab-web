import * as THREE from 'three';
import type { Tank } from './tank';
import { Claw, type Sheriff } from './sheriff';
const DRAW = .1, FLY = .12, FALL = .75, LIE = 1.6, BACK = .45; // seconds: he turns, his bubble flies, the claw falls, lies on the sand, floats back
const smooth = THREE.MathUtils.smoothstep;
/** Aim at the sheriff during a round and he draws first: his bubble knocks the borrowed claw out of your grip. */
export class Showdown {
  group = new THREE.Group(); state: '' | 'draw' | 'shot' | 'fall' | 'lie' | 'back' = ''; times = 0; /** Knocked away by the sheriff's brother. */ byOutlaw = false; // times: this round
  onFire: (at: THREE.Vector3) => void = () => {}; onStruck: (at: THREE.Vector3) => void = () => {}; onBack: (at: THREE.Vector3) => void = () => {};
  /** The claw in mid-air, turning round its middle. */
  loose = new THREE.Group(); private bubble = new THREE.Mesh(new THREE.IcosahedronGeometry(.3, 1), new THREE.MeshBasicMaterial({ color: 0xe6fdff, transparent: true, opacity: .85 }));
  private t = 0; private from = new THREE.Vector3(); private rest = new THREE.Vector3(); private grip = new THREE.Vector3(); private v = new THREE.Vector3(); private dir = new THREE.Vector3();
  constructor(private sheriff: Sheriff, private spare: Claw, private tank: Tank) { const copy = new Claw(0xffa02e); copy.root.position.set(.08, 0, -.95); copy.update(0); this.loose.rotation.order = 'YXZ'; this.loose.add(copy.root); this.group.add(this.bubble, this.loose); this.reset(); }
  get busy() { return this.state !== ''; }
  /** True while there is no claw in your grip. */
  get emptyHanded() { return this.state === 'fall' || this.state === 'lie' || this.state === 'back'; }
  reset() { this.next(''); this.bubble.visible = this.loose.visible = this.sheriff.drawing = false; }
  /** Whether the crosshair is on the sheriff, with nothing solid in between. */
  aimedAt(cam: THREE.Camera, shooter: THREE.Vector3) {
    const o = cam.position; cam.getWorldDirection(this.dir); this.v.copy(this.sheriff.pos).sub(o).y += 1.3; const along = this.v.dot(this.dir); if (along < this.from.subVectors(shooter, o).dot(this.dir)) return false;
    const x = this.v.x - this.dir.x * along, y = this.v.y - this.dir.y * along, z = this.v.z - this.dir.z * along; return Math.hypot(x, z) < 1.15 && Math.abs(y) < 1.75 && this.tank.rayDistance(o, this.v.normalize(), along) > along - 1;
  }
  /** The claw flies off, whoever shot it. */
  private drop(player: THREE.Vector3, shooter: THREE.Vector3, grip: THREE.Vector3) {
    const { loose, from, rest } = this, away = this.v.subVectors(player, shooter).setY(0); if (away.length() < .01) away.set(1, 0, 0); away.normalize(); from.copy(grip);
    rest.set(player.x - away.x * .8 + away.z * 2.6, player.y, player.z - away.z * .8 - away.x * 2.6); rest.y = (this.tank.groundBelow(this.v.copy(rest).setY(player.y + 3), 8)?.y ?? player.y) + .3; // on the open side of the view
    this.spare.root.getWorldQuaternion(loose.quaternion); loose.position.copy(grip); loose.visible = true; this.next('fall'); this.onStruck(from);
  }
  /** Citizen Snips hit you. */
  knock(player: THREE.Vector3, shooter: THREE.Vector3) { if (this.busy) return; this.byOutlaw = true; this.drop(player, shooter, this.spare.root.localToWorld(this.grip.set(-.08, 0, .95))); }
  start() { this.byOutlaw = false; this.next('draw'); this.times++; this.sheriff.drawing = true; }
  private next(s: Showdown['state']) { this.state = s; this.t = 0; }
  update(dt: number, player: THREE.Vector3) {
    if (!this.state) return; this.t += dt; const { t, loose, bubble, from, rest } = this, grip = this.spare.root.localToWorld(this.grip.set(-.08, 0, .95));
    if (this.state === 'draw') { if (t >= DRAW) { this.sheriff.claw.snap(); this.sheriff.claw.tip.getWorldPosition(from); bubble.position.copy(from); bubble.visible = true; this.next('shot'); this.onFire(from); } }
    else if (this.state === 'shot') {
      const k = Math.min(1, t / FLY); bubble.position.lerpVectors(from, grip, k); bubble.scale.setScalar(.8 + k * .7); if (k < 1) return; bubble.visible = false;
      this.drop(player, this.sheriff.pos, grip);
    } else if (this.state === 'fall') { const k = Math.min(1, t / FALL); loose.position.lerpVectors(from, rest, k).y += Math.sin(k * Math.PI) * 2.6; loose.rotation.x = -k * Math.PI * 4; loose.rotation.z = k * 1.3; if (k >= 1) this.next('lie'); }
    else if (this.state === 'lie') { if (t >= LIE) { from.copy(loose.position); this.next('back'); } }
    else { const k = smooth(t / BACK, 0, 1); loose.position.lerpVectors(from, grip, k).y += Math.sin(k * Math.PI) * .8; loose.rotation.z = 1.3 * (1 - k); if (t >= BACK) { this.reset(); this.onBack(grip); } }
  }
}
