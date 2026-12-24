import * as THREE from 'three';
import type { Tank } from './tank';
import { lambert } from './tank';
export const FROG = 'Frog';
export const FROG_HELLO = ['Ribbit.', 'Sorry. That slipped out. I am trying to be taken seriously here.', 'Yes, I am a frog. Yes, in an aquarium. No, I do not know either.', 'Up here is the nice part. Down there is the deep. I have been down once, by accident.', 'If you fall in, bounce on the jellyfish by the shipwreck. They go all the way back up. Hold jump to go higher.'];
const CHATS = [['My cousins are cars.', 'Lovely family. We do not see them much any more.', 'They parked in the wrong place, and they all got toad.'], ['Everybody asks if I will turn into a prince.', 'I looked into it. The paperwork is terrible.'], ['You call that a jump? It is good. I am just a professional.'], ['The jellyfish do not mind being bounced on.', 'I asked. They said nothing, very calmly.'], ['I used to be a tadpole. All head, no plans.', 'Now I have legs, and still no plans.'], ['Ribbit.', '...That one was on purpose.']];
export const frogChat = (n: number) => CHATS[n % CHATS.length];
export const KEYS_START = ['Ribbit. No. No ribbit today. I have been ROBBED.', 'You see that Twingo over there? That is my cousin Renée.', 'I told you my cousins are cars. Nobody ever listens to the frog.', 'She does not start without her keys. And Harold has them.', 'Harold is a sea hare. Long ears, no manners, and very fast. For a slug.', 'He runs out of breath, though. Corner him, or jump ahead of him. And bring back those keys!'];
const HINTS = [[['He is still up here with us. I can hear the jingling.', 'Do not run after him. Run to where he is GOING.'], ['When his ears drop, he is out of breath. That is your moment.']], [['Down the hole? With MY keys?', 'Jump in after him. I would come along, but I have a thing. All day.'], ['He is under the shelf. It is dark, he is purple. Follow the jingling.']], [['By the shipwreck, you say. Jump over the ship and cut him off.', 'Do not ask the captain for help. Eight arms, and he never lends a hand.'], ['Long jumps! Long jumps are faster than a slug. Write that down.']]];
export const keysHint = (grabs: number, n: number) => HINTS[grabs][n % 2];
export const KEYS_DONE = ['My keys! Ribbit! That one was on purpose.', 'Harold says sorry? Harold says that every year.', 'Right. Key in. Little turn. Come on, Renée...'];
const RENEE = [['Renée has not said thank you yet.', 'She does not say much. More of a listener.'], ['You can jump on her roof. It is canvas. Very chic in 1993.', 'She has never complained.'], ['One flat tyre, and Harold swears it was not him.', 'She is not going anywhere anyway. We are in an aquarium.']];
export const reneeChat = (n: number) => n % 2 ? frogChat(n >> 1) : RENEE[(n >> 1) % RENEE.length];
const turn = (a: number, b: number, k: number) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
/** A frog that lives in the shallows and hops about when nobody needs it. */
export class Frog {
  root = new THREE.Group(); pos = new THREE.Vector3(); state = 'out' as const; talking = false; news = false; onHop = (_near: boolean) => {};
  private body = new THREE.Group(); private legs: THREE.Group[] = []; private throat: THREE.Mesh; private lids: THREE.Mesh[] = []; private marker = new THREE.Group();
  private home: THREE.Vector3; private from = new THREE.Vector3(); private to = new THREE.Vector3(); private hop = 1; private wait = 3; private yaw = 0; private clock = 0; private v = new THREE.Vector3();
  constructor(private tank: Tank, x: number, y: number, z: number) {
    this.pos.set(x, tank.groundBelow(this.v.set(x, y, z), 12)?.y ?? y, z); this.home = this.pos.clone(); this.root.add(this.body, this.marker);
    const skin = lambert(0x5fcf3f, { emissive: 0x123a08 }), dark = lambert(0x3a9a34, { emissive: 0x0a2a08 }), pale = lambert(0xf0f2b0, { emissive: 0x3a3a18 }), white = new THREE.MeshBasicMaterial({ color: 0xffffff }), black = new THREE.MeshBasicMaterial({ color: 0x08080a });
    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D, px = 0, py = 0, pz = 0) => { const o = new THREE.Mesh(g, m); o.position.set(px, py, pz); o.castShadow = true; into.add(o); return o; };
    // Squat body with a wide head, sitting up at the front
    mesh(new THREE.IcosahedronGeometry(1, 1).scale(.95, .72, 1.1), skin, this.body, 0, .85, -.15).rotation.x = -.35; mesh(new THREE.IcosahedronGeometry(1, 1).scale(1.05, .55, .75), skin, this.body, 0, 1.4, .5);
    mesh(new THREE.IcosahedronGeometry(1, 1).scale(.78, .55, .6), pale, this.body, 0, .85, .42); this.throat = mesh(new THREE.IcosahedronGeometry(.5, 1).scale(1.15, .7, .8), pale, this.body, 0, 1.12, .82);
    for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(.06, .05, .04), black, this.body, s * .14, 1.62, 1.17); // nostrils
    for (const [px, py, pz, r] of [[.35, 1.52, -.45, .2], [-.3, 1.42, -.7, .24], [.1, 1.2, -1.05, .16]]) mesh(new THREE.IcosahedronGeometry(r, 0).scale(1, .5, 1), dark, this.body, px, py, pz);
    for (const s of [-1, 1]) {
      mesh(new THREE.IcosahedronGeometry(.36, 1), skin, this.body, s * .56, 1.86, .55); mesh(new THREE.IcosahedronGeometry(.29, 1), white, this.body, s * .6, 1.92, .7); mesh(new THREE.BoxGeometry(.3, .12, .08), black, this.body, s * .62, 1.92, .96);
      const lid = mesh(new THREE.IcosahedronGeometry(.33, 1), dark, this.body, s * .6, 1.93, .72); lid.visible = false; this.lids.push(lid);
      const back = new THREE.Group(); back.position.set(s * .75, .65, -.55); this.body.add(back); this.legs.push(back); // folded back leg
      const thigh = mesh(new THREE.IcosahedronGeometry(.5, 0).scale(.6, .75, 1.15), skin, back, s * .22, .05, .15); thigh.rotation.x = -.5; mesh(new THREE.BoxGeometry(.24, .2, 1), dark, back, s * .34, -.42, .1);
      for (const a of [-.4, 0, .4]) mesh(new THREE.ConeGeometry(.12, .6, 3).rotateX(Math.PI / 2).scale(1, .5, 1), dark, back, s * .34 + Math.sin(a) * .35, -.55, .75).rotation.y = a;
      const arm = mesh(new THREE.CylinderGeometry(.13, .1, .85, 5), skin, this.body, s * .72, .45, .72); arm.rotation.z = s * .2; for (const a of [-.5, 0, .5]) mesh(new THREE.ConeGeometry(.08, .4, 3).rotateX(Math.PI / 2).scale(1, .5, 1), dark, this.body, s * .8 + Math.sin(a) * .2, .07, .9).rotation.y = a;
    }
    const yellow = new THREE.MeshBasicMaterial({ color: 0xffe23a, fog: false }); this.marker.add(new THREE.Mesh(new THREE.CylinderGeometry(.2, .1, .75, 5).translate(0, .55, 0), yellow), new THREE.Mesh(new THREE.IcosahedronGeometry(.13, 0), yellow));
  }
  push(p: THREE.Vector3) { if (p.y > this.pos.y + 2.1 || p.y < this.pos.y - 2.3) return; const dx = p.x - this.pos.x, dz = p.z - this.pos.z, d = Math.hypot(dx, dz); if (d < 1.7 && d > 1e-3) { p.x += dx * (1.7 - d) / d; p.z += dz * (1.7 - d) / d; } }
  /** Picks a spot nearby that is level sand, and not where the shrimp is. */
  private pick(player: THREE.Vector3) {
    const a = Math.random() * 6.283, d = 2.2 + Math.random() * 1.8, x = this.pos.x + Math.sin(a) * d, z = this.pos.z + Math.cos(a) * d; if (Math.hypot(x - this.home.x, z - this.home.z) > 6 || Math.hypot(x - player.x, z - player.z) < 3) return false;
    const h = this.tank.groundBelow(this.v.set(x, this.pos.y + 4, z), 8); if (!h || Math.abs(h.y - this.pos.y) > 1) return false; this.from.copy(this.pos); this.to.set(x, h.y, z); return true;
  }
  update(dt: number, player: THREE.Vector3) {
    this.clock += dt; const near = Math.hypot(player.x - this.pos.x, player.z - this.pos.z) < 6 && Math.abs(player.y - this.pos.y) < 5; let squash = 0;
    if (this.hop < 1) {
      this.hop = Math.min(1, this.hop + dt / .55); const k = this.hop; this.pos.lerpVectors(this.from, this.to, k).y += Math.sin(k * Math.PI) * 1.9; this.yaw = turn(this.yaw, Math.atan2(this.to.x - this.from.x, this.to.z - this.from.z), 1 - Math.exp(-14 * dt)); squash = Math.cos(k * Math.PI * 2) * -.12; if (k >= 1) this.wait = 1.5 + Math.random() * 4;
    } else {
      squash = this.wait > 0 ? Math.sin(this.clock * 2.2) * .02 : 0;
      if (near || this.talking) { this.yaw = turn(this.yaw, Math.atan2(player.x - this.pos.x, player.z - this.pos.z), 1 - Math.exp(-5 * dt)); this.wait = Math.max(this.wait, 1.2); } else if ((this.wait -= dt) < 0) { if (this.pick(player)) { this.hop = 0; this.onHop(Math.hypot(player.x - this.pos.x, player.y - this.pos.y, player.z - this.pos.z) < 22); } else this.wait = .3; }
    }
    this.root.position.copy(this.pos); this.root.rotation.y = this.yaw; this.body.scale.set(1 - squash * .5, 1 + squash, 1 - squash * .5); const air = this.hop < 1 ? Math.sin(this.hop * Math.PI) : 0; this.body.rotation.x = -air * .3; this.legs.forEach(l => { l.rotation.x = air * 1.5; });
    const puff = this.talking ? .5 + .5 * Math.sin(this.clock * 11) : Math.max(0, Math.sin(this.clock * 1.7)) ** 6; this.throat.scale.setScalar(1 + puff * .45); const blink = this.clock % 3.7 < .13; this.lids.forEach(l => { l.visible = blink; });
    this.marker.visible = this.news && !this.talking; this.marker.position.y = 2.9 + Math.sin(this.clock * 4) * .15;
  }
}
