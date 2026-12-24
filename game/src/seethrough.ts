import * as THREE from 'three';
const ray = new THREE.Raycaster(), side = new THREE.Vector3(), at = new THREE.Vector3(), hits: THREE.Intersection[] = [];
/** Cuts a dotted window in any leaf that hides the shrimp from the camera. */
export class SeeThrough {
  private shrimp = { value: new THREE.Vector3() }; // in view space
  private leaves: { mesh: THREE.Mesh; fade: { value: number }; hold: number }[] = [];
  /** With `whole`, all of it fades to faint dots instead of only a window. Better for something big. */
  add(mesh: THREE.Mesh, whole = false) {
    const fade = { value: 0 }, m = mesh.material as THREE.Material; this.leaves.push({ mesh, fade, hold: 0 });
    m.customProgramCacheKey = () => `see${whole}`; m.onBeforeCompile = s => {
      s.uniforms.uFade = fade; s.uniforms.uShrimp = this.shrimp;
      s.fragmentShader = `uniform float uFade; uniform vec3 uShrimp;
        float d2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);} float d4(vec2 a){return d2(.5*a)*.25+d2(a);}
        ` + s.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        if (uFade > 0.) {
          float away = -uShrimp.z, off = distance(-vViewPosition.xy / vViewPosition.z, uShrimp.xy / away) * away; // distance from the shrimp as seen on screen
          float hole = ${whole ? 'uFade' : 'uFade * (1. - smoothstep(2.6, 5.2, off)) * smoothstep(.2, 1., away - vViewPosition.z)'};
          if (d4(gl_FragCoord.xy) < hole * .9) discard;
        }`);
    };
  }
  /** Call once the camera is in place. */
  update(dt: number, cam: THREE.PerspectiveCamera, feet: THREE.Vector3, on: boolean) {
    cam.updateMatrixWorld(); side.setFromMatrixColumn(cam.matrixWorld, 0);
    this.shrimp.value.copy(feet).y += 1.1; this.shrimp.value.applyMatrix4(cam.matrixWorldInverse);
    // Look from the camera to the shrimp, and a little around it so the window has no hard stripes
    const blocked = new Set<THREE.Object3D>();
    if (on) for (const [x, y] of [[0, 1.1], [0, 2.1], [-.9, 1.3], [.9, 1.3], [-2.2, 1.5], [2.2, 1.5], [0, 3.4]]) {
      at.copy(feet).addScaledVector(side, x).y += y; ray.ray.origin.copy(cam.position); ray.ray.direction.copy(at).sub(cam.position); ray.far = ray.ray.direction.length() - .5; ray.ray.direction.normalize();
      for (const l of this.leaves) { hits.length = 0; ray.intersectObject(l.mesh, false, hits); if (hits.length) blocked.add(l.mesh); }
    }
    for (const l of this.leaves) {
      l.hold = blocked.has(l.mesh) ? .25 : l.hold - dt; // linger briefly so leaves do not flicker at the edges
      const want = l.hold > 0 ? 1 : 0; l.fade.value += (want - l.fade.value) * (1 - Math.exp(-(want ? 16 : 6) * dt)); if (!want && l.fade.value < .02) l.fade.value = 0;
    }
  }
  get fades() { return this.leaves.map(l => +l.fade.value.toFixed(2)); }
}
/** For small scenery: dissolves in a dotted pattern when it is right in front of the camera. Keeps what the material already does. */
export function clearView<M extends THREE.Material>(m: M, from = 6, to = 10.5) {
  const before = m.onBeforeCompile; m.onBeforeCompile = (s, r) => {
    before.call(m, s, r); s.fragmentShader = `float c2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);} float c4(vec2 a){return c2(.5*a)*.25+c2(a);}
      ` + s.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      if (c4(gl_FragCoord.xy) >= smoothstep(${from.toFixed(1)}, ${to.toFixed(1)}, 1. / gl_FragCoord.w)) discard;`);
  }; m.customProgramCacheKey = () => `clear${from},${to}${before.toString()}`; return m;
}
