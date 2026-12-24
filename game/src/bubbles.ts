import * as THREE from 'three';
import { T } from './tuning';
import { rng, time } from './world';
/** A loose stream of round bubbles that wobble, grow on the way up and pop at the top. */
export class BubbleStream {
  points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  constructor(height: number, radius: number, seed: number) {
    const n = Math.round(height * 8), r = rng(seed), spot: number[] = [], look: number[] = [];
    for (let i = 0; i < n; i++) {
      const a = r() * 6.283, small = r() < .72, d = Math.sqrt(r()) * radius * (small ? 1 : .7);
      spot.push(Math.sin(a) * d, height + (r() - .35) * 1.6, Math.cos(a) * d); // where it rises, and how high it gets
      look.push(r(), small ? .07 + r() * .12 : .24 + r() * .24, small ? 6.5 + r() * 3 : 4.5 + r() * 2, r() * 6.283); // start, size, speed, wobble
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(spot, 3)); g.setAttribute('look', new THREE.Float32BufferAttribute(look, 4));
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uTime: time, uPower: { value: 0 }, uTall: { value: 400 }, uHeight: { value: height } },
      vertexShader: `attribute vec4 look; uniform float uTime, uPower, uTall, uHeight; varying float vPop; varying float vBig;
        void main() {
          float way = fract(look.x + uTime * look.z / position.y), y = way * position.y; vec3 p = vec3(position.x, y, position.z);
          p.x += sin(uTime * 2.6 + look.w + y * .7) * .16; p.z += cos(uTime * 2.1 + look.w + y * .6) * .16;
          p.xz *= .45 + .55 * smoothstep(0., 3.5, y); // leaves the stone narrow, then spreads
          float left = position.y - y; vPop = 1. - smoothstep(0., .45, left); vBig = step(.2, look.y);
          float size = look.y * (.55 + .45 * smoothstep(0., uHeight * .6, y)) * (1. + vPop * .7) * smoothstep(0., .5, y) * step(y, uPower * (uHeight + 2.));
          vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = size * 2. * projectionMatrix[1][1] * uTall * .5 / max(.1, -mv.z);
          if (size <= 0.) gl_Position = vec4(2., 2., 2., 1.);
        }`,
      fragmentShader: `varying float vPop, vBig;
        void main() {
          vec2 p = (gl_PointCoord - .5) * 2.; float d = length(p); if (d > 1.) discard;
          float rim = smoothstep(.66, .8, d), shine = step(length(p - vec2(-.36, -.38)), .2) + step(length(p - vec2(.42, .44)), .1);
          if (vPop > .02) { if (d < .7 + vPop * .2 || sin(atan(p.y, p.x) * 6.) < vPop * 2. - 1.) discard; gl_FragColor = vec4(1., 1., 1., .9); return; } // breaks into a ring of dashes
          vec3 c = mix(vec3(.35, .8, .95), vec3(.85, 1., 1.), rim); float a = mix(.1 + .1 * (p.y * .5 + .5), .85, rim);
          if (vBig < .5) a = max(a, .45); gl_FragColor = vec4(mix(c, vec3(1.3), min(1., shine)), max(a, min(1., shine) * .95));
        }`,
    })); this.points.frustumCulled = false; this.points.renderOrder = 5;
  }
  update(power: number) { this.points.visible = power > 0; const u = this.points.material.uniforms; u.uPower.value = power; u.uTall.value = innerHeight / T.pixelSize; }
}
