import * as THREE from 'three';
import type { World } from './world';
import type { Story } from './save';
import { T } from './tuning';
export type NightEvent = 'lit' | 'refill' | 'fading' | 'out' | 'all';
// Position, height to search down from, colour. The first is Clay's own bulb, which never goes out.
// The rest are in the same order as BULB_HINTS in clay.ts.
const SPOTS: [number, number, number, number][] = [
  [12.6, 18.6, 8, 0xffd23a], [8, 0, 8, 0xff8a3a], [-6.6, 6, 8, 0xff5f8f], [-15.5, -7.5, 20, 0xc77dff], [-2.9, -16.5, 13.4, 0x5ad1ff], [13.5, -12.5, 26, 0x5affc0], [6.2, -13.2, 26, 0xf4ff6a],
];
const REACH = 2.7;
/** Flat, faceted glow: stacked polygons, or a long-pointed star. */
function glowTexture(star: boolean) {
  const S = 96, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d')!;
  const shape = (n: number, r: number, inner: number, alpha: number) => { x.fillStyle = `rgba(255,255,255,${alpha})`; x.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / n * Math.PI, q = i % 2 ? r * inner : r; x.lineTo(S / 2 + Math.sin(a) * q, S / 2 + Math.cos(a) * q); } x.fill(); };
  if (star) { shape(4, 47, .13, .5); shape(4, 30, .2, .6); } else { shape(8, 47, .924, .13); shape(8, 32, .924, .2); shape(8, 19, .924, .4); }
  const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; return t;
}
const MOTES = 6, PETALS = 5;
/** The second quest: carry a fading spark through the dark and relight every bulb. */
export class Night {
  group = new THREE.Group(); spark = 0; dark = 0; events: NightEvent[] = [];
  bulbs: { at: THREE.Vector3; lit: boolean; glow: number; speed: number; color: THREE.Color; core: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>; petals: THREE.Mesh[]; petalMat: THREE.MeshLambertMaterial; halo: THREE.Sprite; star: THREE.Sprite; light: THREE.PointLight }[] = [];
  private orb: THREE.Group; private orbLight = new THREE.PointLight(0xffc872, 0, 15); private orbHalo: THREE.Sprite; private orbStar: THREE.Sprite; private motes: THREE.InstancedMesh;
  private white = new THREE.Color(0xffffff); private v = new THREE.Vector3(); private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private E = new THREE.Euler(); private S = new THREE.Vector3(); private clock = 0; private warned = 9; private follow = new THREE.Vector3();
  constructor(world: World, private story: Story) {
    const round = glowTexture(false), rays = glowTexture(true), glow = (map: THREE.Texture, color: THREE.ColorRepresentation) => new THREE.Sprite(new THREE.SpriteMaterial({ map, color, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    const stem = new THREE.MeshLambertMaterial({ color: 0x4f9e4a, emissive: 0x0c2a10, flatShading: true }), petal = new THREE.ConeGeometry(.3, 1.05, 4).scale(1, 1, .42).translate(0, .42, 0);
    SPOTS.forEach(([x, z, y, c], i) => {
      const g = new THREE.Group(), color = new THREE.Color(c); g.position.set(x, (world.groundBelow(new THREE.Vector3(x, y, z), 40)?.y ?? 0) - .05, z); this.group.add(g);
      const add = (geo: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D = g) => { const o = new THREE.Mesh(geo, m); into.add(o); return o; };
      add(new THREE.CylinderGeometry(.07, .15, 1.5, 5).translate(0, .75, 0), stem).castShadow = true;
      for (let k = 0; k < 4; k++) add(new THREE.ConeGeometry(.16, .75, 3).scale(1, 1, .35).translate(0, .35, 0), stem).rotation.set(.95, k * 1.57 + i, 0, 'YXZ');
      const core = add(new THREE.OctahedronGeometry(.34, 0).scale(1, 1.35, 1), new THREE.MeshBasicMaterial({ fog: false })) as (typeof this.bulbs)[0]['core']; core.position.y = 1.95;
      // Petals stay folded round the core until the bulb is lit
      const petalMat = new THREE.MeshLambertMaterial({ color, emissive: color, flatShading: true }), petals = Array.from({ length: PETALS }, (_, k) => { const p = add(petal, petalMat); p.position.y = 1.45; p.rotation.set(0, k / PETALS * 6.283, 0, 'YXZ'); p.castShadow = false; return p; });
      const h = glow(round, color), star = glow(rays, color.clone().lerp(new THREE.Color(0xffffff), .5)); h.position.y = star.position.y = 1.95; g.add(h, star);
      const light = new THREE.PointLight(color, 0, 15); light.position.y = 3; g.add(light);
      const lit = i === 0 || story.bulbs.includes(i); this.bulbs.push({ at: g.position.clone().setY(g.position.y + 1.4), lit, glow: lit ? 1 : 0, speed: 0, color, core, petals, petalMat, halo: h, star, light });
    });
    this.motes = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(.09), new THREE.MeshBasicMaterial({ fog: false }), SPOTS.length * MOTES); this.motes.frustumCulled = false; this.group.add(this.motes);
    this.bulbs.forEach((b, i) => { for (let k = 0; k < MOTES; k++) this.motes.setColorAt(i * MOTES + k, b.color.clone().lerp(new THREE.Color(0xffffff), .35)); });
    this.orb = new THREE.Group(); this.orb.add(new THREE.Mesh(new THREE.OctahedronGeometry(.3, 0).scale(1, 1.4, 1), new THREE.MeshBasicMaterial({ color: 0xffedb0, fog: false }))); this.orbHalo = glow(round, 0xffb84a); this.orbStar = glow(rays, 0xffe9a8); this.orb.add(this.orbHalo, this.orbStar); this.group.add(this.orb, this.orbLight);
    this.dark = this.isNight ? 1 : 0;
  }
  get isNight() { return this.story.night === 1 || this.story.night === 2; }
  get lit() { return this.bulbs.filter(b => b.lit).length - 1; }
  get total() { return this.bulbs.length - 1; }
  get unlit() { return this.bulbs.flatMap((b, i) => b.lit ? [] : [i]); }
  /** Puts every bulb but Clay's out again, ready to replay. */
  reset() { this.story.night = 0; this.story.bulbs = []; this.spark = 0; this.bulbs.forEach((b, i) => { b.lit = i === 0; }); }
  start() { this.story.night = 1; this.spark = T.sparkSeconds; }
  /** Movement-rate step. The spark waits while someone is talking. */
  step(dt: number, chest: THREE.Vector3) {
    if (this.story.night !== 1) { this.spark = 0; return; }
    const before = this.spark; this.spark = Math.max(0, before - dt);
    if (before > 0 && !this.spark) this.events.push('out');
    const s = Math.ceil(this.spark); if (this.spark && s <= 5 && s !== this.warned) this.events.push('fading'); this.warned = s;
    this.bulbs.forEach((b, i) => {
      if (chest.distanceToSquared(b.at) > REACH * REACH) return;
      if (b.lit) { if (this.spark < T.sparkSeconds - 1.5) this.events.push('refill'); this.spark = T.sparkSeconds; }
      else if (this.spark > 0) { b.lit = true; this.story.bulbs.push(i); this.spark = T.sparkSeconds; this.events.push('lit'); if (!this.unlit.length) { this.story.night = 2; this.events.push('all'); } }
    });
  }
  update(dt: number, feet: THREE.Vector3, camYaw: number) {
    this.clock += dt; this.dark += ((this.isNight ? 1 : 0) - this.dark) * (1 - Math.exp(-1.8 * dt)); const d = this.dark;
    this.bulbs.forEach((b, i) => {
      // A springy glow, so the petals pop open and settle
      const want = b.lit ? 1 : 0; b.speed += ((want - b.glow) * 90 - b.speed * 9) * dt; b.glow += b.speed * dt; const k = Math.max(0, b.glow), on = Math.min(1, k);
      const beat = 1 + Math.floor(Math.sin(this.clock * 1.6 + i) * 2.5) * .03, hint = this.isNight ? .3 + .2 * Math.sin(this.clock * 3 + i) : .16; // unlit bulbs pulse faintly so you can find them
      b.core.material.color.copy(b.color).lerp(this.white, .55 * on).multiplyScalar(hint + (1.1 - hint) * on); b.core.rotation.y = this.clock * .8 + i; b.core.scale.setScalar(.7 + .4 * k);
      b.petalMat.emissiveIntensity = hint * .6 + .42 * on; for (const p of b.petals) p.rotation.x = -.12 + .95 * k;
      b.halo.scale.setScalar((1.2 + 3.2 * k) * beat); b.halo.material.rotation = this.clock * .12 + i; b.halo.material.opacity = (.15 + .85 * on) * (.25 + .6 * d);
      b.star.scale.setScalar(.01 + 4.4 * k * (2 - beat)); b.star.material.rotation = -this.clock * .1 + i * .4; b.star.material.opacity = on * (.15 + .6 * d);
      b.light.intensity = on * (.5 + 5.2 * d);
      for (let m = 0; m < MOTES; m++) {
        const t = (this.clock * .16 + m / MOTES + i * .13) % 1, a = m * 2.4 + this.clock * .5 + i, w = .5 + t * .9;
        this.v.set(b.at.x + Math.sin(a) * w, b.at.y + t * 3, b.at.z + Math.cos(a) * w); this.motes.setMatrixAt(i * MOTES + m, this.M.compose(this.v, this.Q.setFromEuler(this.E.set(a * 2, a, 0)), this.S.setScalar(on * Math.sin(t * Math.PI) * (.5 + .7 * d))));
      }
    });
    this.motes.instanceMatrix.needsUpdate = true;
    // The spark hovers at the shrimp's shoulder, on the right of the screen, so it never covers the way ahead
    const left = this.spark / T.sparkSeconds, flick = left < .25 ? .65 + .35 * Math.sin(this.clock * 24) : 1; this.follow.set(feet.x + Math.cos(camYaw) * 1.35, feet.y + 1.75 + Math.sin(this.clock * 3) * .12, feet.z - Math.sin(camYaw) * 1.35);
    this.orbLight.position.copy(feet).y += 3.2; // the light itself stays centred on the shrimp
    if (this.orb.position.distanceToSquared(this.follow) > 400) this.orb.position.copy(this.follow); this.orb.position.lerp(this.follow, 1 - Math.exp(-9 * dt));
    const on = this.spark > 0, gem = this.orb.children[0]; gem.visible = this.orbHalo.visible = this.orbStar.visible = on; gem.scale.setScalar(.4 + left * .3); gem.rotation.y = this.clock * 3;
    const size = Math.ceil(left * 5) / 5; // shrinks in clear steps, like a countdown
    this.orbHalo.scale.setScalar((.5 + size * .6) * flick); this.orbHalo.material.rotation = this.clock * .4; this.orbHalo.material.opacity = .4; this.orbStar.scale.setScalar((.5 + size * .9) * flick); this.orbStar.material.rotation = -this.clock * .5; this.orbStar.material.opacity = .75;
    this.orbLight.distance = 7 + size * 8; this.orbLight.intensity = on ? 3.4 * flick * d : 0;
  }
}
