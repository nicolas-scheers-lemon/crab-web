import * as THREE from 'three';
// Point lights fall off in three flat steps with a dotted edge, instead of a smooth gradient.
const smooth = 'float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );', window_ = 'distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );';
const chunk = THREE.ShaderChunk.lights_pars_begin;
if (chunk.includes(smooth) && chunk.includes(window_)) THREE.ShaderChunk.lights_pars_begin = chunk
  .replace(smooth, 'float distanceFalloff = 1.0;')
  .replace(window_, `vec2 cell = mod( floor( gl_FragCoord.xy ), 2.0 );
		float reach = lightDistance / cutoffDistance + ( mod( cell.x + cell.y, 2.0 ) - 0.5 ) * 0.035;
		distanceFalloff = reach < 0.3 ? 1.0 : reach < 0.58 ? 0.5 : reach < 1.0 ? 0.18 : 0.0;`);
else console.warn('Stepped lights are off: three.js changed its light shader');
