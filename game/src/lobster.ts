import * as THREE from 'three';
import { lambert } from './tank';
import { BubbleStream } from './bubbles';
export const LOBSTER = 'Thermidor';
export const LOBSTER_HELLO = ['Ahhh. Do come in. The water is lovely.', 'Yes, it is a tub of water. Under water. People keep pointing that out.', 'Thermidor. Enchanted. It is French. I have never asked what it means.', 'A chef gave me this tub. So generous! He even writes to ask about the temperature.', 'He wanted to know if I like butter. I said I LOVE butter.'];
/** Once each: for a visitor in a chef's hat, and for one who climbs in. */
export const BUTTER = ['Oh! A chef! Is this about the butter?', 'Take your time. I am just getting tender.'];
export const SOAK = ['There we are. Shoulders under.', 'Do not stay in too long, though. You turn completely red.', '...Oh. You already have.'];
const CHATS = [['I was blue when I got in, you know.', 'Look at me now. What a tan!'], ['He sent carrots as well. And a lemon.', 'I think it is a spa thing.'], ['The sheriff says I am in hot water.', 'I said yes, Sheriff. That is the whole idea.'], ['Dinner is at eight, apparently. Nobody will tell me what we are having.', 'I do love a surprise.'], ['Some people call me shellfish.', 'I offered you half my tub, did I not?']];
/** Once dinner has been cancelled. */
const LATER = [CHATS[0], ['The chef has stopped writing. I do hope he is eating well.', 'He seemed so keen on dinner.'], CHATS[2], ['Dinner was cancelled, you know. I had already warmed up.', 'I had been warming up for DAYS.'], CHATS[4]];
export const lobsterChat = (n: number, cancelled: boolean) => (cancelled ? LATER : CHATS)[n % CHATS.length];
export const TUB = { x: 48, z: -19, r: 3.2, inner: 2.75, high: 2.1, floor: .5, yaw: -.35 };
const TAU = Math.PI * 2, WATER = 1.72;
/** A lobster in a hot tub. He has never been so relaxed. */
export class Lobster {
  root = new THREE.Group(); pos = new THREE.Vector3(); state = 'out' as const; talking = false; news = false; /** What you bump into, in tank coordinates. */ solid: THREE.BufferGeometry;
  private me = new THREE.Group(); private head = new THREE.Group(); private claws: THREE.Group[] = []; private feelers: THREE.Group[] = []; private floats: THREE.Object3D[] = []; private tail = new THREE.Group(); private shades = new THREE.Group(); private marker = new THREE.Group(); private water: THREE.Mesh; private stream = new BubbleStream(1.9, 2.1, 91); private clock = 0; private yaw = 0; private v = new THREE.Vector3();
  constructor(ground: number) {
    this.root.position.set(TUB.x, ground, TUB.z); this.root.rotation.y = TUB.yaw; this.root.add(this.me, this.marker); this.root.updateMatrixWorld(true);
    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; into.add(o); return o; };
    const red = lambert(0xe8402a, { emissive: 0x4a0f08 }), pale = lambert(0xff9a6e, { emissive: 0x552414 }), wood = lambert(0xb9824e, { side: THREE.DoubleSide, emissive: 0x1e1208 }), dark = lambert(0x7c4f30), iron = lambert(0x4a5068), white = lambert(0xffffff, { emissive: 0x666666 }), black = new THREE.MeshBasicMaterial({ color: 0x08080a });
    // The tub: a wide barrel with two hoops, and a step to climb in
    const ring = [[0, -.9], [TUB.r, -.9], [TUB.r + .12, 1], [TUB.r, TUB.high], [TUB.inner, TUB.high], [TUB.inner, TUB.floor], [0, TUB.floor]].map(p => new THREE.Vector2(p[0], p[1])), tub = new THREE.LatheGeometry(ring, 14), step = new THREE.BoxGeometry(2.4, 1.9, 1.3).translate(0, .15, TUB.r + .6);
    mesh(tub, wood, this.root); mesh(step, dark, this.root); for (const y of [.45, 1.6]) mesh(new THREE.TorusGeometry(TUB.r + .08, .09, 4, 14).rotateX(Math.PI / 2), iron, this.root, 0, y); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; mesh(new THREE.BoxGeometry(.07, 2.3, .07), dark, this.root, Math.sin(a) * (TUB.r + .06), .85, Math.cos(a) * (TUB.r + .06)); }
    const flat = (g: THREE.BufferGeometry) => { const q = g.index ? g.toNonIndexed() : g; return q.applyMatrix4(this.root.matrixWorld); }, a = flat(tub.clone()).attributes.position.array, b = flat(step.clone()).attributes.position.array, all = new Float32Array(a.length + b.length); all.set(a); all.set(b, a.length); this.solid = new THREE.BufferGeometry(); this.solid.setAttribute('position', new THREE.BufferAttribute(all, 3));
    this.water = mesh(new THREE.CircleGeometry(TUB.inner, 14).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x58dcd8, transparent: true, opacity: .72, depthWrite: false, side: THREE.DoubleSide }), this.root, 0, WATER); this.water.castShadow = this.water.receiveShadow = false; this.water.renderOrder = 4; this.stream.points.position.y = TUB.floor; this.root.add(this.stream.points);
    const light = new THREE.PointLight(0xffb070, 8, 15); light.position.y = 4; this.root.add(light);
    // Leaning back against the far side
    this.me.position.set(0, TUB.floor, -1.3); this.pos.copy(this.me.position).applyMatrix4(this.root.matrixWorld); this.me.add(this.head);
    const body = new THREE.Group(); body.rotation.x = -.28; this.me.add(body); mesh(new THREE.IcosahedronGeometry(1, 1).scale(.8, 1.15, .68), red, body, 0, 1.15); for (const y of [.75, 1.15, 1.5]) mesh(new THREE.BoxGeometry(.85 - Math.abs(y - 1.15) * .5, .16, .1), pale, body, 0, y, .66);
    this.head.position.set(0, 2.1, -.3); mesh(new THREE.IcosahedronGeometry(.72, 1).scale(1, .95, .95), red, this.head, 0, .3); mesh(new THREE.ConeGeometry(.2, .6, 4).rotateX(1.2), red, this.head, 0, .62, .72);
    for (const s of [-1, 1]) {
      mesh(new THREE.CylinderGeometry(.09, .12, .4, 5), red, this.head, s * .34, .85, .35); mesh(new THREE.IcosahedronGeometry(.2, 1), white, this.head, s * .34, 1.08, .38); mesh(new THREE.IcosahedronGeometry(.11, 1), black, this.head, s * .34, 1.09, .54); mesh(new THREE.BoxGeometry(.5, .32, .08), black, this.shades, s * .34, 0, 0);
      const f = new THREE.Group(); f.position.set(s * .22, .62, .5); f.rotation.set(-.5, 0, -s * .55); this.head.add(f); this.feelers.push(f); mesh(new THREE.CylinderGeometry(.02, .05, 1.9, 4).translate(0, .95, 0), pale, f); const end = new THREE.Group(); end.position.y = 1.9; end.rotation.set(-.4, 0, -s * .7); f.add(end); mesh(new THREE.CylinderGeometry(.008, .02, 1.6, 4).translate(0, .8, 0), pale, end);
      // Arms over the edge, with the big claws hanging outside
      const arm = new THREE.Group(); arm.position.set(s * .7, 1.55, -.1); this.me.add(arm); this.claws.push(arm); const up = mesh(new THREE.CylinderGeometry(.14, .17, 1.5, 5).rotateZ(Math.PI / 2), red, arm, s * .7, .08, .1); up.rotation.y = -s * .15;
      const hand = new THREE.Group(); hand.position.set(s * 1.5, .15, .25); hand.rotation.set(.1, s * .45, 0); arm.add(hand); mesh(new THREE.IcosahedronGeometry(.55, 0).scale(.8, .6, 1.15), red, hand, 0, 0, .35); mesh(new THREE.ConeGeometry(.27, 1.05, 5).rotateX(Math.PI / 2), red, hand, s * .17, 0, 1.15).rotation.y = -s * .12; mesh(new THREE.ConeGeometry(.17, .85, 5).rotateX(Math.PI / 2), pale, hand, -s * .24, .02, 1.05).rotation.y = s * .2;
      if (s > 0) { mesh(new THREE.CylinderGeometry(.24, .15, .5, 7), lambert(0xffc93c, { emissive: 0x6a4a00 }), hand, 0, .55, .5); mesh(new THREE.CylinderGeometry(.02, .02, .7, 4), white, hand, .08, .95, .5).rotation.z = -.25; mesh(new THREE.ConeGeometry(.34, .2, 7), lambert(0xff5f9a, { emissive: 0x501830 }), hand, .16, 1.22, .5).rotation.z = -.25; } // a drink with an umbrella
    }
    mesh(new THREE.BoxGeometry(.3, .06, .06), black, this.shades); this.shades.position.set(0, 1.1, .56); this.head.add(this.shades);
    const towel = new THREE.Group(); towel.position.set(0, .98, -.12); towel.rotation.z = .08; this.head.add(towel); mesh(new THREE.BoxGeometry(.8, .16, .6), white, towel); mesh(new THREE.BoxGeometry(.76, .14, .56), lambert(0x8fdcf0, { emissive: 0x2a4a55 }), towel, 0, .15); // folded on his head
    // The tail comes up out of the water at the other end
    this.tail.position.set(0, WATER - .45, 1.7); this.root.add(this.tail); mesh(new THREE.CylinderGeometry(.34, .5, .9, 6), red, this.tail, 0, .1); for (const k of [-2, -1, 0, 1, 2]) mesh(new THREE.IcosahedronGeometry(.42, 0).scale(.62, 1.15, .28).translate(0, .45, 0), k % 2 ? pale : red, this.tail, k * .17, .5, 0).rotation.z = -k * .42;
    // Things the chef keeps sending
    const put = (o: THREE.Object3D, x: number, z: number) => { o.position.set(x, WATER, z); this.root.add(o); this.floats.push(o); }, lemon = lambert(0xffe24a, { emissive: 0x5a4a08 }), rind = lambert(0xffc21e, { emissive: 0x4a3400 }), orange = lambert(0xff8a2a, { emissive: 0x4a2004 }), green = lambert(0x4fbf4a, { emissive: 0x123a10 });
    for (const [x, z] of [[-1.5, .7], [1.7, .2]]) { const g = new THREE.Group(); mesh(new THREE.CylinderGeometry(.4, .4, .1, 9), rind, g); mesh(new THREE.CylinderGeometry(.32, .32, .12, 9), lemon, g); put(g, x, z); }
    for (const [x, z] of [[1.3, 1.5], [-1.1, 1.8]]) { const g = new THREE.Group(), c = new THREE.Group(); c.rotation.z = 1.45; g.add(c); mesh(new THREE.ConeGeometry(.17, .9, 6), orange, c); for (const k of [-.3, .3]) mesh(new THREE.ConeGeometry(.07, .4, 3).rotateX(Math.PI), green, c, k * .3, -.6).rotation.z = k; put(g, x, z); }
    const yellow = new THREE.MeshBasicMaterial({ color: 0xffe23a, fog: false }); this.marker.add(new THREE.Mesh(new THREE.CylinderGeometry(.2, .1, .75, 5).translate(0, .55, 0), yellow), new THREE.Mesh(new THREE.IcosahedronGeometry(.13, 0), yellow));
  }
  /** Whether somebody is sitting in the tub with him. */
  soaking(p: THREE.Vector3) { return Math.hypot(p.x - TUB.x, p.z - TUB.z) < TUB.inner && p.y > this.root.position.y && p.y < this.root.position.y + 1.6; }
  push(p: THREE.Vector3) { if (p.y > this.pos.y + 3.2 || p.y < this.pos.y - 2) return; const dx = p.x - this.pos.x, dz = p.z - this.pos.z, d = Math.hypot(dx, dz); if (d < 1.3 && d > 1e-3) { p.x += dx * (1.3 - d) / d; p.z += dz * (1.3 - d) / d; } }
  update(dt: number, player: THREE.Vector3) {
    this.clock += dt; const t = this.clock, near = this.talking || this.pos.distanceTo(player) < 9; this.root.worldToLocal(this.v.copy(player)).sub(this.me.position); const want = near ? THREE.MathUtils.clamp(Math.atan2(this.v.x, this.v.z), -1.1, 1.1) : Math.sin(t * .3) * .15; this.yaw += (want - this.yaw) * (1 - Math.exp(-4 * dt));
    this.head.rotation.set(near ? .05 : -.22 + Math.sin(t * .8) * .03, this.yaw, this.talking ? Math.sin(t * 8) * .06 : Math.sin(t * .6) * .04); this.me.position.y = TUB.floor + Math.sin(t * 1.1) * .06; this.stream.update(1); this.water.position.y = WATER + Math.sin(t * 2) * .02;
    const lift = near ? .42 : 0; this.shades.position.y += (1.1 + lift - this.shades.position.y) * (1 - Math.exp(-7 * dt)); // lifts his sunglasses to look at you
    this.claws.forEach((c, i) => { c.rotation.z = Math.sin(t * .9 + i * 2) * .04 + (this.talking && !i ? -.35 + Math.sin(t * 7) * .18 : 0); }); this.feelers.forEach((f, i) => { f.rotation.x = -.5 + Math.sin(t * 1.3 + i) * .12; }); this.tail.rotation.x = -.15 + Math.sin(t * 1.7) * .18; this.floats.forEach((o, i) => { o.position.y = this.water.position.y + Math.sin(t * 2.2 + i * 1.8) * .05; o.rotation.y = t * .15 * (i % 2 ? 1 : -1) + i; o.rotation.x = Math.sin(t * 1.9 + i) * .08; });
    this.marker.visible = this.news && !this.talking; this.marker.position.set(0, 4.6 + Math.sin(t * 4) * .15, -1.3);
  }
}
