import * as THREE from 'three';
/** Bubbles and sand puffs from one pool, plus the blob shadow. */
export class Fx {
  group = new THREE.Group(); shadow: THREE.Mesh; top = 27.8; bubbles: THREE.Vector3[] = []; private i = 0; private next = 0; private flat = new THREE.Vector3(0, 0, 1); private up = new THREE.Vector3();
  private mesh: THREE.InstancedMesh; private p: { pos: THREE.Vector3; vel: THREE.Vector3; life: number; max: number; size: number; bubble: boolean }[] = [];
  private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private S = new THREE.Vector3();
  constructor() {
    this.mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshLambertMaterial({ flatShading: true, emissive: 0x334422 }), 220); this.mesh.frustumCulled = false; this.group.add(this.mesh);
    for (let i = 0; i < 220; i++) { this.p.push({ pos: new THREE.Vector3(), vel: new THREE.Vector3(), life: 0, max: 1, size: 0, bubble: true }); this.mesh.setColorAt(i, new THREE.Color(0xffffff)); }
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(.62, 10), new THREE.MeshBasicMaterial({ color: 0x1a1208, transparent: true, opacity: .45, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); this.group.add(this.shadow);
  }
  emit(at: THREE.Vector3, count: number, bubble: boolean, spread = 3, color = bubble ? 0xdcffc8 : 0xe8d6a6, big = 1) {
    const r = () => Math.random() - .5;
    for (let k = 0; k < count; k++) {
      const i = this.i++ % this.p.length, p = this.p[i]; p.pos.copy(at).add(new THREE.Vector3(r() * .7, r() * .2, r() * .7)); p.vel.set(r() * spread, bubble ? 1 + Math.random() * 2 : Math.random() * 2, r() * spread);
      p.life = p.max = bubble ? .8 + Math.random() * 1.4 : .35 + Math.random() * .3; p.size = big * (bubble ? .05 + Math.random() * .1 : .12 + Math.random() * .16); p.bubble = bubble; this.mesh.setColorAt(i, new THREE.Color(color));
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
  update(dt: number) {
    if ((this.next -= dt) < 0) { this.next = .16; if (this.bubbles.length) this.emit(this.bubbles[Math.floor(Math.random() * this.bubbles.length)], 1, true, .5); this.p[(this.i - 1) % this.p.length].life = this.p[(this.i - 1) % this.p.length].max = 7; }
    this.p.forEach((p, i) => { if (p.life > 0) { p.life -= dt; p.vel.y += (p.bubble ? 2.5 : -3) * dt; p.vel.multiplyScalar(Math.exp(-(p.bubble ? .6 : 3) * dt)); p.pos.addScaledVector(p.vel, dt); if (p.pos.y > this.top) p.life = 0; } this.mesh.setMatrixAt(i, this.M.compose(p.pos, this.Q, this.S.setScalar(p.life > 0 ? p.size * Math.min(1, p.life / p.max * 3) : 0))); });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
  placeShadow(from: THREE.Vector3, hit: { y: number; normal: THREE.Vector3 } | null) {
    this.shadow.visible = !!hit; if (!hit) return; this.up.copy(hit.normal); if (this.up.y < 0) this.up.negate();
    this.shadow.position.set(from.x, hit.y + .04, from.z); this.shadow.quaternion.setFromUnitVectors(this.flat, this.up); this.shadow.scale.setScalar(Math.max(.45, 1 - (from.y - hit.y) * .035));
  }
}
