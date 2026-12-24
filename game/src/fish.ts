import * as THREE from 'three';
import { rng } from './world';
type Path = (t: number, into: THREE.Vector3) => THREE.Vector3;
const loop = (x: number, y: number, z: number, rx: number, rz: number, bob: number): Path => (t, v) => v.set(x + Math.sin(t) * rx, y + Math.sin(t * 2 + 1) * bob, z + Math.cos(t) * rz);
/** Schools that follow slow loops, and one big ray cruising round the open water. They are company, not obstacles. */
export class Fish {
  group = new THREE.Group(); private a = new THREE.Vector3(); private b = new THREE.Vector3(); private o = new THREE.Object3D();
  private schools: { mesh: THREE.InstancedMesh; path: Path; pace: number; fish: { late: number; off: THREE.Vector3; size: number }[] }[] = []; private ray: THREE.Mesh; private rest: Float32Array; private round = loop(33, 21, 0, 24, 28.5, 3);
  constructor() {
    const g = new THREE.BufferGeometry(), v = [0, 0, .9, .22, 0, .15, 0, .42, .1, 0, 0, .9, 0, .42, .1, -.22, 0, .15, 0, 0, .9, 0, -.36, .1, .22, 0, .15, 0, 0, .9, -.22, 0, .15, 0, -.36, .1, .22, 0, .15, 0, 0, -.7, 0, .42, .1, -.22, 0, .15, 0, .42, .1, 0, 0, -.7, .22, 0, .15, 0, -.36, .1, 0, 0, -.7, -.22, 0, .15, 0, 0, -.7, 0, -.36, .1, 0, 0, -.55, 0, .42, -1.15, 0, -.38, -1.15];
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); const r = rng(19);
    const school = (n: number, path: Path, pace: number, colors: number[], size: number, spread: number) => { const mesh = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ flatShading: true, side: THREE.DoubleSide, emissive: 0x222222 }), n), fish = Array.from({ length: n }, (_, i) => { mesh.setColorAt(i, new THREE.Color(colors[i % colors.length])); return { late: r() * .32, off: new THREE.Vector3((r() - .5) * spread, (r() - .5) * spread * .6, (r() - .5) * spread), size: size * (.75 + r() * .5) }; }); mesh.frustumCulled = false; this.group.add(mesh); this.schools.push({ mesh, path, pace, fish }); };
    school(22, loop(-18, 50, 2, 30, 19, 1.5), .16, [0xff8a3c, 0xffffff, 0xff8a3c], .9, 5); school(16, loop(-42, 47, -4, 11, 13, 1), -.24, [0xffe04a, 0x4ac8ff], .7, 4); school(26, loop(-22, 17, 0, 32, 10, 3), -.12, [0x9ad0ff, 0xc8b8ff], .9, 6); school(18, loop(40, 34, 2, 14, 22, 4), .2, [0xff9ab8, 0xffd0a0], 1, 5);
    const w = [0, 0, 3.4, 5, 0, -.4, 0, .7, .2, 0, 0, 3.4, 0, .7, .2, -5, 0, -.4, 5, 0, -.4, 0, 0, -2.6, 0, .7, .2, -5, 0, -.4, 0, .7, .2, 0, 0, -2.6, 0, 0, 3.4, 0, -.4, 0, 5, 0, -.4, 0, 0, 3.4, -5, 0, -.4, 0, -.4, 0, 5, 0, -.4, 0, -.4, 0, 0, 0, -2.6, -5, 0, -.4, 0, 0, -2.6, 0, -.4, 0, -.14, 0, -2.4, .14, 0, -2.4, 0, 0, -7]; this.rest = new Float32Array(w);
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(w, 3)); q.computeVertexNormals(); this.ray = new THREE.Mesh(q, new THREE.MeshLambertMaterial({ color: 0x5f7fd8, emissive: 0x101c40, flatShading: true, side: THREE.DoubleSide })); this.ray.castShadow = true; this.ray.frustumCulled = false; this.group.add(this.ray);
  }
  private aim(path: Path, t: number, way: number) { path(t, this.a); path(t + .02 * way, this.b); this.o.position.copy(this.a); this.o.lookAt(this.b); }
  update(t: number) {
    const o = this.o; for (const s of this.schools) { s.fish.forEach((f, i) => { this.aim(s.path, t * s.pace - f.late * Math.sign(s.pace), Math.sign(s.pace)); o.position.add(f.off); o.position.y += Math.sin(t * 1.3 + i) * .3; o.rotateY(Math.sin(t * 9 + i * 1.3) * .18); o.scale.setScalar(f.size); o.updateMatrix(); s.mesh.setMatrixAt(i, o.matrix); }); s.mesh.instanceMatrix.needsUpdate = true; }
    this.aim(this.round, t * .16, 1); this.ray.position.copy(o.position); this.ray.quaternion.copy(o.quaternion); const P = this.ray.geometry.attributes.position; for (let i = 0; i < P.count; i++) { const x = this.rest[i * 3]; P.setY(i, this.rest[i * 3 + 1] + Math.abs(x) * .32 * Math.sin(t * 1.9 - Math.abs(x) * .2)); } P.needsUpdate = true;
  }
}
