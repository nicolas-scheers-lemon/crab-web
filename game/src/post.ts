import * as THREE from 'three';
import { T } from './tuning';
/** Draws the scene small, then enlarges it with ordered dithering and a vignette. */
export class Post {
  private rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  private scene = new THREE.Scene(); private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private m: THREE.ShaderMaterial; private key = '';
  constructor(private r: THREE.WebGLRenderer) {
    this.m = new THREE.ShaderMaterial({
      uniforms: { t: { value: this.rt.texture }, size: { value: new THREE.Vector2() } }, depthTest: false,
      vertexShader: 'varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `uniform sampler2D t; uniform vec2 size; varying vec2 u;
        float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);} float b8(vec2 a){return (b2(.25*a)*.25+b2(.5*a))*.25+b2(a);}
        void main(){ vec3 c=texture2D(t,u).rgb; c=c*(1.+c*.12)/(1.+c*.35);
          c=pow(clamp(c,0.,1.),vec3(1./2.2)); vec2 v=u-.5; c*=1.-dot(v,v)*.65; c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.28);
          c=floor(c*22.+b8(u*size))/22.; gl_FragColor=vec4(c,1.); }`,
    });
    this.scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.m));
  }
  render(scene: THREE.Scene, cam: THREE.PerspectiveCamera) {
    const w = Math.max(1, innerWidth), h = Math.max(1, innerHeight), key = `${w},${h},${T.pixelSize}`;
    if (key !== this.key) { this.key = key; const a = Math.ceil(w / T.pixelSize), b = Math.ceil(h / T.pixelSize); this.r.setSize(a, b, false); this.rt.setSize(a, b); this.m.uniforms.size.value.set(a, b); }
    if (cam.aspect !== w / h) { cam.aspect = w / h; cam.updateProjectionMatrix(); }
    this.r.setRenderTarget(this.rt); this.r.render(scene, cam); this.r.setRenderTarget(null); this.r.render(this.scene, this.cam);
  }
}
