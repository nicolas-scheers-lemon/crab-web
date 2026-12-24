import * as THREE from 'three';
/** The bedroom outside the bowl. It is scenery only: you see it through the glass. */
export class Room {
  group = new THREE.Group(); private fan = new THREE.Group();
  constructor() {
    const mat = (color: number, emissive = 0) => new THREE.MeshLambertMaterial({ color, emissive, flatShading: true, fog: false });
    const add = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, parent: THREE.Object3D = this.group) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); parent.add(o); return o; };
    const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
    const wall = mat(0xa8879c, 0x3a2838); wall.side = THREE.BackSide;
    add(box(520, 420, 520), wall, 0, 60, 40);
    add(box(300, 8, 190), mat(0xa582a0, 0x20121e), 10, -7.6, 0);
    add(box(520, 40, 14), mat(0x7b6473, 0x140d12), 0, -20, -205);
    // Window and vertical blinds
    add(box(170, 150, 2), new THREE.MeshBasicMaterial({ color: 0xe9e4ff, fog: false }), -120, 75, -214);
    for (let i = 0; i < 12; i++) add(box(15, 165, 1.2), mat(0xb8a0ba, 0x3c2d3e), -202 + i * 15, 72, -205).rotation.y = 1.05;
    add(box(200, 5, 8), mat(0x54424f), -118, 157, -203);
    add(box(70, 95, 40), mat(0x6b4a48, 0x140a0a), -55, 25, -185);
    // Lamp
    const pink = mat(0xe0708c, 0x3a0f1c); pink.side = THREE.DoubleSide;
    const lamp = new THREE.Group(); lamp.position.set(30, 80, -8); lamp.rotation.set(-.62, 0, -.3); this.group.add(lamp);
    const pts = [[4.5, 22], [6, 12], [8, 9], [19, -6], [17.5, -12]].map(p => new THREE.Vector2(p[0], p[1]));
    add(new THREE.LatheGeometry(pts, 8), pink, 0, 0, 0, lamp); add(new THREE.CylinderGeometry(4.5, 4.5, 1, 8), pink, 0, 22, 0, lamp);
    add(new THREE.SphereGeometry(10.5, 8, 5), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }), 0, -4, 0, lamp);
    const arm = add(new THREE.CylinderGeometry(1.4, 1.4, 95, 5), pink, 84, 80, -20); arm.rotation.z = 1.15;
    add(new THREE.CylinderGeometry(1.4, 1.4, 95, 5), pink, 122, 20, -26).rotation.z = -.1;
    const glow = document.createElement('canvas'); glow.width = glow.height = 64; const c = glow.getContext('2d')!, gr = c.createRadialGradient(32, 32, 2, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,225,215,.75)'); gr.addColorStop(.35, 'rgba(255,190,190,.22)'); gr.addColorStop(1, 'rgba(255,170,190,0)'); c.fillStyle = gr; c.fillRect(0, 0, 64, 64);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(glow), blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); halo.position.set(27, 74, 4); halo.scale.setScalar(95); this.group.add(halo);
    // Ceiling fan
    const dark = mat(0x6d5058, 0x120a0e); this.fan.position.set(-8, 150, -60); this.group.add(this.fan);
    add(new THREE.CylinderGeometry(13, 9, 12, 8), dark, 0, 0, 0, this.fan); add(new THREE.CylinderGeometry(3, 3, 120, 6), dark, 0, 62, 0, this.fan);
    for (let i = 0; i < 4; i++) { const b = new THREE.Group(); b.rotation.y = i * Math.PI / 2; this.fan.add(b); const m = add(box(68, 2, 17), dark, 44, 0, 0, b); m.rotation.x = .25; }
  }
  private mats: { m: THREE.MeshLambertMaterial | THREE.MeshBasicMaterial | THREE.SpriteMaterial; color: THREE.Color; glow?: THREE.Color }[] = [];
  /** 0 is lamp on, 1 is lamp off. */
  setNight(k: number) {
    if (!this.mats.length) this.group.traverse(o => { const m = (o as THREE.Mesh).material as THREE.MeshLambertMaterial; if (m && !this.mats.some(x => x.m === m)) this.mats.push({ m, color: m.color.clone(), glow: m.emissive?.clone() }); });
    const night = new THREE.Color(0x3a4a80); for (const x of this.mats) {
      const lamp = x.m instanceof THREE.SpriteMaterial || (x.m instanceof THREE.MeshBasicMaterial && x.color.r > .95); // the bulb and its halo go right out
      x.m.color.copy(x.color).lerp(new THREE.Color().copy(x.color).multiply(night).multiplyScalar(lamp ? .25 : 1.2), k); if (x.m instanceof THREE.SpriteMaterial) x.m.opacity = 1 - k;
      if (x.glow) (x.m as THREE.MeshLambertMaterial).emissive.copy(x.glow).multiplyScalar(1 - k * .75);
    }
  }
  update(dt: number) { this.fan.rotation.y += dt * .35; }
}
