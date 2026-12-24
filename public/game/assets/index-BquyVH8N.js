(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,P=2302,lt=2303,ut=2400,dt=2401,F=2402,ft=3200,pt=`srgb`,mt=`srgb-linear`,ht=`linear`,gt=`srgb`,_t=7680,vt=35044,yt=2e3;function bt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function xt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function St(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ct(){let e=St(`canvas`);return e.style.display=`block`,e}var wt={};function Tt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Et(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function en(...e){let t=e.join(` `);t in wt||(wt[t]=!0,I(...e))}function tn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},an=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),on=1234567,sn=Math.PI/180,cn=180/Math.PI;function ln(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+`-`+an[t&255]+an[t>>8&255]+`-`+an[t>>16&15|64]+an[t>>24&255]+`-`+an[n&63|128]+an[n>>8&255]+`-`+an[n>>16&255]+an[n>>24&255]+an[r&255]+an[r>>8&255]+an[r>>16&255]+an[r>>24&255]).toLowerCase()}function R(e,t,n){return Math.max(t,Math.min(n,e))}function un(e,t){return(e%t+t)%t}function dn(e,t,n){return(1-n)*e+n*t}function fn(e){return 2**Math.floor(Math.log2(e))}function pn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function mn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function hn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var gn={DEG2RAD:sn,RAD2DEG:cn,generateUUID:ln,clamp:R,euclideanModulo:un,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:dn,damp:function(e,t,n,r){return dn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(un(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(on=e);let t=on+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*sn},radToDeg:function(e){return e*cn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:fn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:hn,denormalize:mn},z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vn.copy(this).projectOnVector(e),this.sub(vn)}reflect(e){return this.sub(vn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vn=new B,yn=new _n,bn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return en(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(xn.makeScale(e,t)),this}rotate(e){return en(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(xn.makeRotation(-e)),this}translate(e,t){return en(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(xn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xn=new bn,Sn=new bn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cn=new bn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),wn=function(){let e={enabled:!0,workingColorSpace:mt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=En(e.r),e.g=En(e.g),e.b=En(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ht:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:Sn,fromXYZ:Cn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:Sn,fromXYZ:Cn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function Tn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function En(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var er,tr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=St(`canvas`)),er.width=e.width,er.height=e.height;let t=er.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=St(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Tn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Tn(t[e]/255)*255):t[e]=Tn(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},nr=0,rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ir(r[t].image)):e.push(ir(r[t]))}else e=ir(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ir(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?tr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var ar=0,or=new B,sr=class r extends rn{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=ln(),this.name=``,this.source=new rr(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(or).x}get height(){return this.source.getSize(or).y}get depth(){return this.source.getSize(or).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sr.DEFAULT_IMAGE=null,sr.DEFAULT_MAPPING=300,sr.DEFAULT_ANISOTROPY=1;var cr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=R(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lr=class extends rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new cr(0,0,e,t),this.scissorTest=!1,this.viewport=new cr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new sr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ur=class extends lr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},dr=class extends sr{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},fr=class extends sr{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},pr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/mr.setFromMatrixColumn(e,0).length(),i=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gr,e,_r)}lookAt(e,t,n){let r=this.elements;return br.subVectors(e,t),br.lengthSq()===0&&(br.z=1),br.normalize(),vr.crossVectors(n,br),vr.lengthSq()===0&&(Math.abs(n.z)===1?br.x+=1e-4:br.z+=1e-4,br.normalize(),vr.crossVectors(n,br)),vr.normalize(),yr.crossVectors(br,vr),r[0]=vr.x,r[4]=yr.x,r[8]=br.x,r[1]=vr.y,r[5]=yr.y,r[9]=br.y,r[2]=vr.z,r[6]=yr.z,r[10]=br.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=mr.set(r[0],r[1],r[2]).length(),o=mr.set(r[4],r[5],r[6]).length(),s=mr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),hr.copy(this);let c=1/a,l=1/o,u=1/s;return hr.elements[0]*=c,hr.elements[1]*=c,hr.elements[2]*=c,hr.elements[4]*=l,hr.elements[5]*=l,hr.elements[6]*=l,hr.elements[8]*=u,hr.elements[9]*=u,hr.elements[10]*=u,t.setFromRotationMatrix(hr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mr=new B,hr=new pr,gr=new B(0,0,0),_r=new B(1,1,1),vr=new B,yr=new B,br=new B,xr=new pr,Sr=new _n,Cr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(R(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(R(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(R(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sr.setFromEuler(this),this.setFromQuaternion(Sr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cr.DEFAULT_ORDER=`XYZ`;var wr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Tr=0,Er=new B,ei=new _n,ti=new pr,ni=new B,ri=new B,ii=new B,ai=new _n,oi=new B(1,0,0),si=new B(0,1,0),ci=new B(0,0,1),li={type:`added`},ui={type:`removed`},di={type:`childadded`,child:null},fi={type:`childremoved`,child:null},pi=!0,mi=!0,hi=class e extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=ln(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Cr,r=new _n,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pr},normalMatrix:{value:new bn}}),this.matrix=new pr,this.matrixWorld=new pr,this.matrixAutoUpdate=pi,this.matrixWorldAutoUpdate=mi,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.multiply(ei),this}rotateOnWorldAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.premultiply(ei),this}rotateX(e){return this.rotateOnAxis(oi,e)}rotateY(e){return this.rotateOnAxis(si,e)}rotateZ(e){return this.rotateOnAxis(ci,e)}translateOnAxis(e,t){return Er.copy(e).applyQuaternion(this.quaternion),this.position.add(Er.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oi,e)}translateY(e){return this.translateOnAxis(si,e)}translateZ(e){return this.translateOnAxis(ci,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ni.copy(e):ni.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ri.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(ri,ni,this.up):ti.lookAt(ni,ri,this.up),this.quaternion.setFromRotationMatrix(ti),r&&(ti.extractRotation(r.matrixWorld),ei.setFromRotationMatrix(ti),this.quaternion.premultiply(ei.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(L(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,e,ii),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,ai,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return en(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){en(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return en(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),mi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){en(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),mi=e}};hi.DEFAULT_UP=new B(0,1,0);var V=class extends hi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},gi={type:`move`},_i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new V,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new V,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new V,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new V;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},yi={h:0,s:0,l:0},bi={h:0,s:0,l:0};function xi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=wn.workingColorSpace){return this.r=e,this.g=t,this.b=n,wn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=wn.workingColorSpace){if(e=un(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=xi(i,r,e+1/3),this.g=xi(i,r,e),this.b=xi(i,r,e-1/3)}return wn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=vi[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return wn.workingToColorSpace(Si.copy(this),e),Math.round(R(Si.r*255,0,255))*65536+Math.round(R(Si.g*255,0,255))*256+Math.round(R(Si.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wn.workingColorSpace){wn.workingToColorSpace(Si.copy(this),t);let n=Si.r,r=Si.g,i=Si.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=wn.workingColorSpace){return wn.workingToColorSpace(Si.copy(this),t),e.r=Si.r,e.g=Si.g,e.b=Si.b,e}getStyle(e=pt){wn.workingToColorSpace(Si.copy(this),e);let t=Si.r,n=Si.g,r=Si.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(bi),yi.s===0&&(yi.h=bi.h),bi.s===0&&(bi.h=yi.h);let n=dn(yi.h,bi.h,t),r=dn(yi.s,bi.s,t),i=dn(yi.l,bi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new H;H.NAMES=vi;var Ci=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new H(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wi=class extends hi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cr,this.environmentIntensity=1,this.environmentRotation=new Cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new B,Ei=new B,ea=new B,ta=new B,na=new B,ra=new B,ia=new B,aa=new B,oa=new B,sa=new B,ca=new cr,la=new cr,ua=new cr,da=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ti.subVectors(e,t),r.cross(Ti);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ti.subVectors(r,t),Ei.subVectors(n,t),ea.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(Ei),s=Ti.dot(ea),c=Ei.dot(Ei),l=Ei.dot(ea),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ta)!==null&&ta.x>=0&&ta.y>=0&&ta.x+ta.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ta)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ta.x),s.addScaledVector(a,ta.y),s.addScaledVector(o,ta.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ca.setScalar(0),la.setScalar(0),ua.setScalar(0),ca.fromBufferAttribute(e,t),la.fromBufferAttribute(e,n),ua.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ca,i.x),a.addScaledVector(la,i.y),a.addScaledVector(ua,i.z),a}static isFrontFacing(e,t,n,r){return Ti.subVectors(n,t),Ei.subVectors(e,t),Ti.cross(Ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Ti.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;na.subVectors(r,n),ra.subVectors(i,n),aa.subVectors(e,n);let s=na.dot(aa),c=ra.dot(aa);if(s<=0&&c<=0)return t.copy(n);oa.subVectors(e,r);let l=na.dot(oa),u=ra.dot(oa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(na,a);sa.subVectors(e,i);let f=na.dot(sa),p=ra.dot(sa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ra,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ia.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ia,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(na,a).addScaledVector(ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fa=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ma.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ma.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ma.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ma):ma.fromBufferAttribute(r,t),ma.applyMatrix4(e.matrixWorld),this.expandByPoint(ma);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ma),ma.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Sa),Ca.subVectors(this.max,Sa),ga.subVectors(e.a,Sa),_a.subVectors(e.b,Sa),va.subVectors(e.c,Sa),!eo(Ea,ga,_a,va,Ca)))return!1;ya.subVectors(_a,ga),ba.subVectors(va,_a),xa.subVectors(ga,va);let t=[0,-ya.z,ya.y,0,-ba.z,ba.y,0,-xa.z,xa.y,ya.z,0,-ya.x,ba.z,0,-ba.x,xa.z,0,-xa.x,-ya.y,ya.x,0,-ba.y,ba.x,0,-xa.y,xa.x,0];return eo(t,ga,_a,va,Ca)?(wa.crossVectors(ya,ba),t=[wa.x,wa.y,wa.z],eo(t,ga,_a,va,Ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ma).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ma).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pa=[new B,new B,new B,new B,new B,new B,new B,new B],ma=new B,ha=new fa,ga=new B,_a=new B,va=new B,ya=new B,ba=new B,xa=new B,Sa=new B,Ca=new B,wa=new B,Ta=new B,Ea=[1,0,0,0,1,0,0,0,1];function eo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ta.fromArray(e,a);let o=i.x*Math.abs(Ta.x)+i.y*Math.abs(Ta.y)+i.z*Math.abs(Ta.z),s=t.dot(Ta),c=n.dot(Ta),l=r.dot(Ta);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var to=new B,no=new z,ro=0,io=class extends rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ro++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:pn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix4(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyNormalMatrix(e),this.setXYZ(t,to.x,to.y,to.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.transformDirection(e),this.setXYZ(t,to.x,to.y,to.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.round(e*t)}},ao=class extends io{constructor(e,t,n){super(new Uint16Array(e),t,n)}},oo=class extends io{constructor(e,t,n){super(new Uint32Array(e),t,n)}},so=class extends io{constructor(e,t,n){super(new Float32Array(e),t,n)}},co=new fa,lo=new B,uo=new B,fo=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?co.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(lo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(uo)),this.expandByPoint(lo.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},po=0,mo=new pr,ho=new hi,go=new B,_o=new fa,vo=new fa,yo=new B,bo=new B,xo=new B,So=class e extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=ln(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(bt(e)?oo:ao)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new bn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mo.makeRotationFromQuaternion(e),this.applyMatrix4(mo),this}rotateX(e){return mo.makeRotationX(e),this.applyMatrix4(mo),this}rotateY(e){return mo.makeRotationY(e),this.applyMatrix4(mo),this}rotateZ(e){return mo.makeRotationZ(e),this.applyMatrix4(mo),this}translate(e,t,n){return mo.makeTranslation(e,t,n),this.applyMatrix4(mo),this}scale(e,t,n){return mo.makeScale(e,t,n),this.applyMatrix4(mo),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new so(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,_o.min),xo.addVectors(this.boundingBox.max,_o.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(xo)):(this.boundingBox.expandByPoint(_o.min),this.boundingBox.expandByPoint(_o.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(_o.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(_o.min,vo.min),xo.addVectors(_o.max,vo.max),_o.expandByPoint(bo),_o.expandByPoint(xo)):(_o.expandByPoint(vo.min),_o.expandByPoint(vo.max))}_o.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yo.fromBufferAttribute(a,t),o&&(go.fromBufferAttribute(e,t),yo.add(go)),r=Math.max(r,n.distanceToSquared(yo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new io(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new io(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yo.fromBufferAttribute(e,t),yo.normalize(),e.setXYZ(t,yo.x,yo.y,yo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new io(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Co=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=vt,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ln()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var To=new B,Eo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:pn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix4(e),this.setXYZ(t,To.x,To.y,To.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyNormalMatrix(e),this.setXYZ(t,To.x,To.y,To.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.transformDirection(e),this.setXYZ(t,To.x,To.y,To.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Tt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new io(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Tt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.data.array):Math.round(e*t)}},es=new B,ts=new B,ns=new bn,rs=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=es.subVectors(n,t).cross(ts.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(es),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ns.getNormalMatrix(e),r=this.coplanarPoint(es).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},is=0,as=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:is++}),this.uuid=ln(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_t,this.stencilZFail=_t,this.stencilZPass=_t,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},os=class extends as{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ss,cs=new B,ls=new B,us=new B,ds=new z,fs=new z,ps=new pr,ms=new B,hs=new B,gs=new B,_s=new z,vs=new z,ys=new z,bs=class extends hi{constructor(e=new os){if(super(),this.isSprite=!0,this.type=`Sprite`,ss===void 0){ss=new So;let e=new Co(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute(`position`,new Eo(e,3,0,!1)),ss.setAttribute(`uv`,new Eo(e,2,3,!1))}this.geometry=ss,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&L(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ls.setFromMatrixScale(this.matrixWorld),ps.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-us.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;xs(ms.set(-.5,-.5,0),us,a,ls,r,i),xs(hs.set(.5,-.5,0),us,a,ls,r,i),xs(gs.set(.5,.5,0),us,a,ls,r,i),_s.set(0,0),vs.set(1,0),ys.set(1,1);let o=e.ray.intersectTriangle(ms,hs,gs,!1,cs);if(o===null&&(xs(hs.set(-.5,.5,0),us,a,ls,r,i),vs.set(0,1),(o=e.ray.intersectTriangle(ms,gs,hs,!1,cs))===null))return;let s=e.ray.origin.distanceTo(cs);s<e.near||s>e.far||t.push({distance:s,point:cs.clone(),uv:da.getInterpolation(cs,ms,hs,gs,_s,vs,ys,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function xs(e,t,n,r,i,a){ds.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?fs.copy(ds):(fs.x=a*ds.x-i*ds.y,fs.y=i*ds.x+a*ds.y),e.copy(t),e.x+=fs.x,e.y+=fs.y,e.applyMatrix4(ps)}var Ss=new B,Cs=new B,ws=new B,Ts=new B,Es=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ss.copy(this.origin).addScaledVector(this.direction,t),Ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cs.copy(e).add(t).multiplyScalar(.5),ws.copy(t).sub(e).normalize(),Ts.copy(this.origin).sub(Cs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ws),o=Ts.dot(this.direction),s=-Ts.dot(ws),c=Ts.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Cs).addScaledVector(ws,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ss.subVectors(e.center,this.origin);let n=Ss.dot(this.direction),r=Ss.dot(Ss)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ss)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*te);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},U=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ec=new pr,tc=new Es,nc=new fo,rc=new B,ic=new B,ac=new B,oc=new B,sc=new B,cc=new B,lc=new B,uc=new z,dc=new z,fc=new z,pc=new cr,mc=new cr,hc=new B,gc=new B,W=class extends hi{constructor(e=new So,t=new U){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){mc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(pc.fromBufferAttribute(a[e],t),o?mc.addScaledVector(pc,r):mc.addScaledVector(pc.sub(n),r))}n.add(mc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(i),tc.copy(e.ray).recast(e.near),nc.containsPoint(tc.origin)===!1&&(tc.intersectSphere(nc,rc)===null||tc.origin.distanceToSquared(rc)>(e.far-e.near)**2)||(ec.copy(i).invert(),tc.copy(e.ray).applyMatrix4(ec),(n.boundingBox===null||tc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,tc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _c(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gc.copy(s),gc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gc);return c<n.near||c>n.far?null:{distance:c,point:gc.clone(),object:e}}function vc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ic),e.getVertexAttribute(`position`,c,ac),e.getVertexAttribute(`position`,l,oc);let u=_c(e,t,n,r,ic,ac,oc,hc);if(u){let t=new B;da.getBarycoord(hc,ic,ac,oc,t),i&&(e.getVertexAttribute(`uv`,s,uc),e.getVertexAttribute(`uv`,c,dc),e.getVertexAttribute(`uv`,l,fc),u.uv=new z().addScaledVector(uc,t.x).addScaledVector(dc,t.y).addScaledVector(fc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,uc),e.getVertexAttribute(`uv1`,c,dc),e.getVertexAttribute(`uv1`,l,fc),u.uv1=new z().addScaledVector(uc,t.x).addScaledVector(dc,t.y).addScaledVector(fc,t.z)),o&&(e.getVertexAttribute(`normal`,s,sc),e.getVertexAttribute(`normal`,c,cc),e.getVertexAttribute(`normal`,l,lc),u.normal=new B().addScaledVector(sc,t.x).addScaledVector(cc,t.y).addScaledVector(lc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};da.getNormal(ic,ac,oc,n.normal),u.face=n,u.barycoord=t}return u}var yc=class extends sr{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bc=class extends io{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xc=new pr,Sc=new pr,Cc=[],wc=new fa,Tc=new pr,Ec=new W,el=new fo,tl=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Tc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xc),wc.copy(e.boundingBox).applyMatrix4(xc),this.boundingBox.union(wc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xc),el.copy(e.boundingSphere).applyMatrix4(xc),this.boundingSphere.union(el)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ec.geometry=this.geometry,Ec.material=this.material,Ec.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),el.copy(this.boundingSphere),el.applyMatrix4(n),e.ray.intersectsSphere(el)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xc),Sc.multiplyMatrices(n,xc),Ec.matrixWorld=Sc,Ec.raycast(e,Cc);for(let e=0,n=Cc.length;e<n;e++){let n=Cc[e];n.instanceId=i,n.object=this,t.push(n)}Cc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new yc(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nl=new fo,rl=new z(.5,.5),il=new B,al=class{constructor(e=new rs,t=new rs,n=new rs,r=new rs,i=new rs,a=new rs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nl)}intersectsSprite(e){return nl.center.set(0,0,0),nl.radius=.7071067811865476+rl.distanceTo(e.center),nl.applyMatrix4(e.matrixWorld),this.intersectsSphere(nl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(il.x=r.normal.x>0?e.max.x:e.min.x,il.y=r.normal.y>0?e.max.y:e.min.y,il.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ol=new pr,sl=class e{constructor(){this.coordinateSystem=yt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ol.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new al),n[e].setFromProjectionMatrix(ol,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new al),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cl=class extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ll=new pr,ul=new Es,dl=new fo,fl=new B,pl=class extends hi{constructor(e=new So,t=new cl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),dl.radius+=i,e.ray.intersectsSphere(dl)===!1)return;ll.copy(r).invert(),ul.copy(e.ray).applyMatrix4(ll);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);fl.fromBufferAttribute(l,n),ml(fl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)fl.fromBufferAttribute(l,a),ml(fl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ml(e,t,n,r,i,a,o){let s=ul.distanceSqToPoint(e);if(s<n){let n=new B;ul.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var hl=class extends sr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gl=class extends sr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_l=class extends sr{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vl=class extends _l{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yl=class extends sr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bl=class e extends So{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new so(c,3)),this.setAttribute(`normal`,new so(l,3)),this.setAttribute(`uv`,new so(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xl=class e extends So{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new so(a,3)),this.setAttribute(`normal`,new so(o,3)),this.setAttribute(`uv`,new so(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},G=class e extends So{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new so(u,3)),this.setAttribute(`normal`,new so(d,3)),this.setAttribute(`uv`,new so(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sl=class e extends G{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cl=class e extends So{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new so(i,3)),this.setAttribute(`normal`,new so(i.slice(),3)),this.setAttribute(`uv`,new so(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},wl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new pr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(R(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(R(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Tl=class extends wl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},El=class extends Tl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function eu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var tu=new B,nu=new B,ru=new eu,iu=new eu,au=new eu,ou=class extends wl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(nu.subVectors(r[0],r[1]).add(r[0]),c=nu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(tu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=tu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ru.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),iu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),au.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ru.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),iu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),au.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ru.calc(s),iu.calc(s),au.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function su(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function cu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function lu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var uu=class extends wl{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(lu(e,r.x,i.x,a.x,o.x),lu(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},du=class extends wl{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(lu(e,r.x,i.x,a.x,o.x),lu(e,r.y,i.y,a.y,o.y),lu(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fu=class extends wl{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pu=class extends wl{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mu=class extends wl{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(cu(e,r.x,i.x,a.x),cu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hu=class extends wl{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(cu(e,r.x,i.x,a.x),cu(e,r.y,i.y,a.y),cu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gu=class extends wl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(su(o,s.x,c.x,l.x,u.x),su(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},_u=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:ou,CubicBezierCurve:uu,CubicBezierCurve3:du,EllipseCurve:Tl,LineCurve:fu,LineCurve3:pu,QuadraticBezierCurve:mu,QuadraticBezierCurve3:hu,SplineCurve:gu}),vu=class extends wl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new _u[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new _u[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},yu=class extends vu{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fu(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new mu(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new uu(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new gu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Tl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bu=class extends yu{constructor(e){super(e),this.uuid=ln(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new yu().fromJSON(n))}return this}};function xu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Su(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=nd(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return wu(a,o,n,s,c,l,0),o}function Su(e,t,n,r,i){let a;if(i===Ed(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Cd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Cd(i/r|0,e[i],e[i+1],a);return a&&hd(a,a.next)&&(wd(a),a=a.next),a}function Cu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(hd(n,n.next)||md(n.prev,n,n.next)===0)){if(wd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function wu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&sd(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Eu(e,r,i,a):Tu(e))t.push(c.i,e.i,l.i),wd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=ed(Cu(e),t),wu(e,t,n,r,i,a,2)):o===2&&td(e,t,n,r,i,a):wu(Cu(e),t,n,r,i,a,1);break}}}function Tu(e){let t=e.prev,n=e,r=e.next;if(md(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&fd(i,s,a,c,o,l,m.x,m.y)&&md(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Eu(e,t,n,r){let i=e.prev,a=e,o=e.next;if(md(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ld(p,m,t,n,r),v=ld(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&fd(s,u,c,d,l,f,y.x,y.y)&&md(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&fd(s,u,c,d,l,f,b.x,b.y)&&md(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&fd(s,u,c,d,l,f,y.x,y.y)&&md(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&fd(s,u,c,d,l,f,b.x,b.y)&&md(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ed(e,t){let n=e;do{let r=n.prev,i=n.next.next;!hd(r,i)&&gd(r,n,n.next,i)&&bd(r,i)&&bd(i,r)&&(t.push(r.i,n.i,i.i),wd(n),wd(n.next),n=e=i),n=n.next}while(n!==e);return Cu(n)}function td(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&pd(o,e)){let s=Sd(o,e);o=Cu(o,o.next),s=Cu(s,s.next),wu(o,t,n,r,i,a,0),wu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function nd(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Su(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ud(o))}i.sort(rd);for(let e=0;e<i.length;e++)n=id(i[e],n);return n}function rd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function id(e,t){let n=ad(e,t);if(!n)return t;let r=Sd(n,e);return Cu(r,r.next),Cu(n,n.next)}function ad(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(hd(e,n))return n;do{if(hd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&dd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);bd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&od(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function od(e,t){return md(e.prev,e,t.prev)<0&&md(t.next,e,e.next)<0}function sd(e,t,n,r){let i=e;do i.z===0&&(i.z=ld(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,cd(i)}function cd(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ld(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ud(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function dd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function fd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&dd(e,t,n,r,i,a,o,s)}function pd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!yd(e,t)&&(bd(e,t)&&bd(t,e)&&xd(e,t)&&(md(e.prev,e,t.prev)||md(e,t.prev,t))||hd(e,t)&&md(e.prev,e,e.next)>0&&md(t.prev,t,t.next)>0)}function md(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function hd(e,t){return e.x===t.x&&e.y===t.y}function gd(e,t,n,r){let i=vd(md(e,t,n)),a=vd(md(e,t,r)),o=vd(md(n,r,e)),s=vd(md(n,r,t));return!!(i!==a&&o!==s||i===0&&_d(e,n,t)||a===0&&_d(e,r,t)||o===0&&_d(n,e,r)||s===0&&_d(n,t,r))}function _d(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function vd(e){return e>0?1:e<0?-1:0}function yd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&gd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function bd(e,t){return md(e.prev,e,e.next)<0?md(e,t,e.next)>=0&&md(e,e.prev,t)>=0:md(e,t,e.prev)<0||md(e,e.next,t)<0}function xd(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Sd(e,t){let n=Td(e.i,e.x,e.y),r=Td(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Cd(e,t,n,r){let i=Td(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function wd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Td(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ed(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var ef=class{static triangulate(e,t,n=2){return xu(e,t,n)}},tf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];nf(e),rf(n,e);let a=e.length;t.forEach(nf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,rf(n,t[e]);let o=ef.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function nf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function rf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var af=class e extends So{constructor(e=new bu([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new so(r,3)),this.setAttribute(`uv`,new so(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?of:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;tf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];tf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||L(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],te,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];te=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),te[e]=A(t[e],t[r],t[i]);j.push(te),M=M.concat(te)}let ne;if(p===0)ne=tf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];te=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],te[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=tf.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];te=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],te[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];oe(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return sf(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new _u[i.type]().fromJSON(i)),new e(r,t.options)}},of={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}};function sf(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var K=class e extends Cl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},cf=class e extends So{constructor(e=[new z(0,-.5),new z(.5,0),new z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=R(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new z,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new so(a,3)),this.setAttribute(`uv`,new so(o,2)),this.setAttribute(`normal`,new so(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},lf=class e extends Cl{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},uf=class e extends So{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new so(p,3)),this.setAttribute(`normal`,new so(m,3)),this.setAttribute(`uv`,new so(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},df=class e extends So{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new so(p,3)),this.setAttribute(`normal`,new so(m,3)),this.setAttribute(`uv`,new so(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ff=class e extends Cl{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},pf=class e extends So{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new so(c,3)),this.setAttribute(`normal`,new so(l,3)),this.setAttribute(`uv`,new so(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function mf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(gf(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(gf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function hf(e){let t={};for(let n=0;n<e.length;n++){let r=mf(e[n]);for(let e in r)t[e]=r[e]}return t}function gf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function _f(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function vf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:wn.workingColorSpace}var yf={clone:mf,merge:hf},bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sf=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mf(e.uniforms),this.uniformsGroups=_f(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new cr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new bn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new pr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Cf=class extends Sf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},wf=class extends as{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tf=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ef=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ep(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function tp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var np=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},rp=class extends np{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case F:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case F:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ip=class extends np{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ap=class extends np{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},op=class extends np{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=lp(n,t,g,y,r);i[p]=sp(x,o,_,b,m)}return i}};function sp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function cp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function lp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=sp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=cp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var up=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ep(t,this.TimeBufferType),this.values=ep(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ep(e.times,Array),values:ep(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),tp(e.settings)&&(n.settings={inTangents:ep(e.settings.inTangents,Array),outTangents:ep(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ip(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new op(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case P:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return P;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;tp(this.settings)&&(dp(this.settings.inTangents,e),dp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;tp(this.settings)&&(fp(this.settings.inTangents,e),fp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&xt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===P,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,tp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function dp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function fp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}up.prototype.ValueTypeName=``,up.prototype.TimeBufferType=Float32Array,up.prototype.ValueBufferType=Float32Array,up.prototype.DefaultInterpolation=ct;var pp=class extends up{constructor(e,t,n){super(e,t,n)}};pp.prototype.ValueTypeName=`bool`,pp.prototype.ValueBufferType=Array,pp.prototype.DefaultInterpolation=st,pp.prototype.InterpolantFactoryMethodLinear=void 0,pp.prototype.InterpolantFactoryMethodSmooth=void 0;var mp=class extends up{constructor(e,t,n,r){super(e,t,n,r)}};mp.prototype.ValueTypeName=`color`;var hp=class extends up{constructor(e,t,n,r){super(e,t,n,r)}};hp.prototype.ValueTypeName=`number`;var gp=class extends np{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)_n.slerpFlat(i,0,a,c-o,a,c,s);return i}},_p=class extends up{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gp(this.times,this.values,this.getValueSize(),e)}};_p.prototype.ValueTypeName=`quaternion`,_p.prototype.InterpolantFactoryMethodSmooth=void 0;var vp=class extends up{constructor(e,t,n){super(e,t,n)}};vp.prototype.ValueTypeName=`string`,vp.prototype.ValueBufferType=Array,vp.prototype.DefaultInterpolation=st,vp.prototype.InterpolantFactoryMethodLinear=void 0,vp.prototype.InterpolantFactoryMethodSmooth=void 0;var yp=class extends up{constructor(e,t,n,r){super(e,t,n,r)}};yp.prototype.ValueTypeName=`vector`;var bp=class extends hi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xp=class extends bp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sp=new pr,Cp=new B,wp=new B,Tp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new pr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new al,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new cr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cp),wp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Sp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ep=new B,em=new _n,tm=new B,nm=class extends hi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new pr,this.projectionMatrix=new pr,this.projectionMatrixInverse=new pr,this.coordinateSystem=yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ep,em,tm),tm.x===1&&tm.y===1&&tm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ep,em,tm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ep,em,tm),tm.x===1&&tm.y===1&&tm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ep,em,tm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},rm=new B,im=new z,am=new z,om=class extends nm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cn*2*Math.atan(Math.tan(sn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rm.x,rm.y).multiplyScalar(-e/rm.z),rm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rm.x,rm.y).multiplyScalar(-e/rm.z)}getViewSize(e,t){return this.getViewBounds(e,im,am),t.subVectors(am,im)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sm=class extends Tp{constructor(){super(new om(90,1,.5,500)),this.isPointLightShadow=!0}},cm=class extends bp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new sm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},lm=class extends nm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},um=class extends Tp{constructor(){super(new lm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dm=class extends bp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.shadow=new um}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},fm=-90,pm=1,mm=class extends hi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new om(fm,pm,e,t);r.layers=this.layers,this.add(r);let i=new om(fm,pm,e,t);i.layers=this.layers,this.add(i);let a=new om(fm,pm,e,t);a.layers=this.layers,this.add(a);let o=new om(fm,pm,e,t);o.layers=this.layers,this.add(o);let s=new om(fm,pm,e,t);s.layers=this.layers,this.add(s);let c=new om(fm,pm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hm=class extends om{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},gm=RegExp(`[\\[\\]\\.:\\/]`,`g`),_m=`[^\\[\\]\\.:\\/]`,vm=`((?:WC+[\\/:])*)`.replace(`WC`,_m),ym=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,_m),bm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,_m),xm=RegExp(`^`+vm+`([^\\[\\]:\\/]+)?`+ym+bm+`$`),Sm=[`material`,`materials`,`bones`,`map`],Cm=[`__proto__`,`constructor`,`prototype`],wm=class{constructor(e,t,n){let r=n||Tm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(gm,``)}static parseTrackName(e){let t=xm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Sm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Cm.includes(r)||Cm.includes(n.objectIndex)||Cm.includes(i)||Cm.includes(a)){L(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){L(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tm.Composite=wm,Tm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tm.prototype.GetterByBindingType=[Tm.prototype._getValue_direct,Tm.prototype._getValue_array,Tm.prototype._getValue_arrayElement,Tm.prototype._getValue_toArray],Tm.prototype.SetterByBindingTypeAndVersioning=[[Tm.prototype._setValue_direct,Tm.prototype._setValue_direct_setNeedsUpdate,Tm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tm.prototype._setValue_array,Tm.prototype._setValue_array_setNeedsUpdate,Tm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tm.prototype._setValue_arrayElement,Tm.prototype._setValue_arrayElement_setNeedsUpdate,Tm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tm.prototype._setValue_fromArray,Tm.prototype._setValue_fromArray_setNeedsUpdate,Tm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Em=new pr,eh=class{constructor(e,t,n=0,r=1/0){this.ray=new Es(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):L(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Em.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Em),this}intersectObject(e,t=!0,n=[]){return nh(e,this,n,t),n.sort(th),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)nh(e[r],this,n,t);return n.sort(th),n}};function th(e,t){return e.distance-t.distance}function nh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)nh(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var rh=new B,ih=new B,ah=new B,oh=new B,sh=new B,ch=new B,lh=new B,uh=class{constructor(e=new B,t=new B){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){rh.subVectors(e,this.start),ih.subVectors(this.end,this.start);let n=ih.dot(ih);if(n===0)return 0;let r=ih.dot(rh)/n;return t&&(r=R(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=ch,n=lh){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;ah.subVectors(c,o),oh.subVectors(l,s),sh.subVectors(o,s);let u=ah.dot(ah),d=oh.dot(oh),f=oh.dot(sh);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=R(a,0,1);else{let e=ah.dot(sh);if(d<=r)a=0,i=R(-e/u,0,1);else{let t=ah.dot(oh),n=u*d-t*t;i=n===0?0:R((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=R(-e/u,0,1)):a>1&&(a=1,i=R((t-e)/u,0,1))}}return t.copy(o).addScaledVector(ah,i),n.copy(s).addScaledVector(oh,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function dh(e,t,n,r){let i=fh(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function fh(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ph(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function mh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var hh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},gh=class extends ur{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new bl(5,5,5),i=new Sf({name:`CubemapFromEquirect`,uniforms:mf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new mm(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_h=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new mm(1,10,null),this._boxMesh=new W(new bl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vh(e,t,n){return new gh(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:mt,depthBuffer:n})}function yh(e,t,n){return new Sf({name:e,uniforms:t,vertexShader:hh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function bh(e){return yh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xh(e){return yh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sh=256,Ch=256,wh=512,Th=class{constructor(e){this._cubeMapGenerator=new _h(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(fn(6/i),16),Sh),s=Math.min(2*a,Ch),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vh(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Eh());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fn(n),Ch),wh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Eh(){return yh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var q={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new bn},alphaMap:{value:null},alphaMapTransform:{value:new bn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bn}},envmap:{envMap:{value:null},envMapRotation:{value:new bn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bn},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bn},alphaTest:{value:0},uvTransform:{value:new bn}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bn},alphaMap:{value:null},alphaMapTransform:{value:new bn},alphaTest:{value:0}}},eg={basic:{uniforms:hf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:hh.meshbasic_vert,fragmentShader:hh.meshbasic_frag},lambert:{uniforms:hf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:hh.meshlambert_vert,fragmentShader:hh.meshlambert_frag},phong:{uniforms:hf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:hh.meshphong_vert,fragmentShader:hh.meshphong_frag},standard:{uniforms:hf([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:hh.meshphysical_vert,fragmentShader:hh.meshphysical_frag},toon:{uniforms:hf([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new H(0)}}]),vertexShader:hh.meshtoon_vert,fragmentShader:hh.meshtoon_frag},matcap:{uniforms:hf([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:hh.meshmatcap_vert,fragmentShader:hh.meshmatcap_frag},points:{uniforms:hf([q.points,q.fog]),vertexShader:hh.points_vert,fragmentShader:hh.points_frag},dashed:{uniforms:hf([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:hh.linedashed_vert,fragmentShader:hh.linedashed_frag},depth:{uniforms:hf([q.common,q.displacementmap]),vertexShader:hh.depth_vert,fragmentShader:hh.depth_frag},normal:{uniforms:hf([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:hh.meshnormal_vert,fragmentShader:hh.meshnormal_frag},sprite:{uniforms:hf([q.sprite,q.fog]),vertexShader:hh.sprite_vert,fragmentShader:hh.sprite_frag},background:{uniforms:{uvTransform:{value:new bn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:hh.background_vert,fragmentShader:hh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bn}},vertexShader:hh.backgroundCube_vert,fragmentShader:hh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:hh.cube_vert,fragmentShader:hh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:hh.equirect_vert,fragmentShader:hh.equirect_frag},distance:{uniforms:hf([q.common,q.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:hh.distance_vert,fragmentShader:hh.distance_frag},shadow:{uniforms:hf([q.lights,q.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:hh.shadow_vert,fragmentShader:hh.shadow_frag}};eg.physical={uniforms:hf([eg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bn},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bn},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bn},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bn},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bn},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bn}}]),vertexShader:hh.meshphysical_vert,fragmentShader:hh.meshphysical_frag};var tg={r:0,b:0,g:0},ng=new pr,rg=new bn;rg.set(-1,0,0,0,1,0,0,0,1);function ig(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Th(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(tg,vf(e)),n.buffers.color.setClear(tg.r,tg.g,tg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new bl(1,1,1),new Sf({name:`BackgroundCubeMaterial`,uniforms:mf(eg.backgroundCube.uniforms),vertexShader:eg.backgroundCube.vertexShader,fragmentShader:eg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rg),l.material.toneMapped=wn.getTransfer(i.colorSpace)!==gt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new uf(2,2),new Sf({name:`BackgroundMaterial`,uniforms:mf(eg.background.uniforms),vertexShader:eg.background.vertexShader,fragmentShader:eg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=wn.getTransfer(i.colorSpace)!==gt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ag(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function og(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function cg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rs,s=new bn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lg=256,ug=3,dg=20,fg=256,pg=16,mg=3,hg=new B,gg=new H,_g=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _h(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=hg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(gg));let h=new mm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lg,fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?lg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vh(e,!1,!1),n=Math.log2(e)-ug;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vg(),this._integrationMaterial=yg());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/pg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-mg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(fg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function vg(){return yh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yg(){return yh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bg(){return yh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function xg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new gh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new _g(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new _g(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Sg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&en(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Cg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?oo:ao)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function wg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Tg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function Eg(e,t,n){let r=new WeakMap,i=new cr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new dr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new z(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function e_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var t_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function n_(e,t,n,r,i,a){let o=new ur(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new So;u.setAttribute(`position`,new so([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new so([0,2,0,0,2,0],2));let d=new Cf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new W(u,d),p=new lm(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ur(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new ur(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new _l(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},wn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=t_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var r_=new sr,i_=new _l(1,1),a_=new vl(1),o_=new dr,s_=new fr,c_=new hl,l_=[],u_=[],d_=new Float32Array(16),f_=new Float32Array(9),p_=new Float32Array(4);function m_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=l_[i];if(a===void 0&&(a=new Float32Array(i),l_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function h_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function g_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function __(e,t){let n=u_[t];n===void 0&&(n=new Int32Array(t),u_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function v_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h_(n,t))return;e.uniform2fv(this.addr,t),g_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(h_(n,t))return;e.uniform3fv(this.addr,t),g_(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h_(n,t))return;e.uniform4fv(this.addr,t),g_(n,t)}}function S_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),g_(n,t)}else{if(h_(n,r))return;p_.set(r),e.uniformMatrix2fv(this.addr,!1,p_),g_(n,r)}}function C_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),g_(n,t)}else{if(h_(n,r))return;f_.set(r),e.uniformMatrix3fv(this.addr,!1,f_),g_(n,r)}}function w_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),g_(n,t)}else{if(h_(n,r))return;d_.set(r),e.uniformMatrix4fv(this.addr,!1,d_),g_(n,r)}}function T_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h_(n,t))return;e.uniform2iv(this.addr,t),g_(n,t)}}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(h_(n,t))return;e.uniform3iv(this.addr,t),g_(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h_(n,t))return;e.uniform4iv(this.addr,t),g_(n,t)}}function n1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h_(n,t))return;e.uniform2uiv(this.addr,t),g_(n,t)}}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(h_(n,t))return;e.uniform3uiv(this.addr,t),g_(n,t)}}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h_(n,t))return;e.uniform4uiv(this.addr,t),g_(n,t)}}function o1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function s1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?o1(i_):r_,n.setTexture2D(t||a,i)}function c1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||s_,i)}function l1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?o1(a_):c_,n.setTextureCube(t||a,i)}function u1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||o_,i)}function d1(e){switch(e){case 5126:return v_;case 35664:return y_;case 35665:return b_;case 35666:return x_;case 35674:return S_;case 35675:return C_;case 35676:return w_;case 5124:case 35670:return T_;case 35667:case 35671:return E_;case 35668:case 35672:return e1;case 35669:case 35673:return t1;case 5125:return n1;case 36294:return r1;case 36295:return i1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return u1}}function f1(e,t){e.uniform1fv(this.addr,t)}function p1(e,t){let n=m_(t,this.size,2);e.uniform2fv(this.addr,n)}function m1(e,t){let n=m_(t,this.size,3);e.uniform3fv(this.addr,n)}function h1(e,t){let n=m_(t,this.size,4);e.uniform4fv(this.addr,n)}function g1(e,t){let n=m_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _1(e,t){let n=m_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function v1(e,t){let n=m_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function y1(e,t){e.uniform1iv(this.addr,t)}function b1(e,t){e.uniform2iv(this.addr,t)}function x1(e,t){e.uniform3iv(this.addr,t)}function S1(e,t){e.uniform4iv(this.addr,t)}function C1(e,t){e.uniform1uiv(this.addr,t)}function w1(e,t){e.uniform2uiv(this.addr,t)}function T1(e,t){e.uniform3uiv(this.addr,t)}function E1(e,t){e.uniform4uiv(this.addr,t)}function e0(e,t,n){let r=this.cache,i=t.length,a=__(n,i),o;h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?o1(i_):r_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function t0(e,t,n){let r=this.cache,i=t.length,a=__(n,i);h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||s_,a[e])}function n0(e,t,n){let r=this.cache,i=t.length,a=__(n,i),o;h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?o1(a_):c_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function r0(e,t,n){let r=this.cache,i=t.length,a=__(n,i);h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||o_,a[e])}function i0(e){switch(e){case 5126:return f1;case 35664:return p1;case 35665:return m1;case 35666:return h1;case 35674:return g1;case 35675:return _1;case 35676:return v1;case 5124:case 35670:return y1;case 35667:case 35671:return b1;case 35668:case 35672:return x1;case 35669:case 35673:return S1;case 5125:return C1;case 36294:return w1;case 36295:return T1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return r0}}var a0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d1(t.type)}},o0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i0(t.type)}},s0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},c0=/(\w+)(\])?(\[|\.)?/g;function l0(e,t){e.seq.push(t),e.map[t.id]=t}function u0(e,t,n){let r=e.name,i=r.length;for(c0.lastIndex=0;;){let a=c0.exec(r),o=c0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){l0(n,l===void 0?new a0(s,e,t):new o0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new s0(s),l0(n,e)),n=e}}}var d0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);u0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function f0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var p0=37297,m0=0;function h0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var g0=new bn;function _0(e){wn._getMatrix(g0,wn.workingColorSpace,e);let t=`mat3( ${g0.elements.map(e=>e.toFixed(4))} )`;switch(wn.getTransfer(e)){case ht:return[t,`LinearTransferOETF`];case gt:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function v0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+h0(e.getShaderSource(t),r)}return i}var y0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},b0=new B;function x0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function S0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function C0(e){return e!==``}function w0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function T0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ev(e){return e.replace(E0,tv)}function tv(e,t){let n=hh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ev(n)}var nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rv(e){return e.replace(nv,iv)}function iv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function av(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ov={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},sv={302:`ENVMAP_MODE_REFRACTION`},cv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function lv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ov[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:sv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:cv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(C0).join(`
`),p=x0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(C0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(C0).join(`
`)).length>0&&(g+=`
`)):(h=[av(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(C0).join(`
`),g=[av(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:hh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=y0[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,hh.colorspace_pars_fragment,function(e,t){let n=_0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(wn.getLuminanceCoefficients(b0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${b0.x.toFixed(4)}, ${b0.y.toFixed(4)}, ${b0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(C0).join(`
`)),o=ev(o),o=w0(o,n),o=T0(o,n),s=ev(s),s=w0(s,n),s=T0(s,n),o=rv(o),s=rv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=f0(i,i.VERTEX_SHADER,v),x=f0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=v0(i,b,`vertex`),n=v0(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new d0(i,m),w=S0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,p0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=m0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var uv=0,dv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fv(e),t.set(e,n)),n}},fv=class{constructor(e){this.id=uv++,this.code=e,this.usedTimes=0}};function pv(e,t,n,r,i,a){let o=new wr,s=new dv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=eg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,P=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,F=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(F=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:wn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:P&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&wn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&wn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=eg[t];n=yf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new lv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function mv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function hv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _v(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||hv),r.length>1&&r.sort(t||gv),i.length>1&&i.sort(t||gv)}}}function vv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new _v,e.set(t,[i])):n>=r.length?(i=new _v,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function yv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new H};break;case`SpotLight`:n={position:new B,direction:new B,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function bv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var xv=0;function Sv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Cv(e){let t=new yv,n=bv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new pr,o=new pr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Sv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=xv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function wv(e){let t=new Cv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Tv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new wv(e),t.set(n,[a])):r>=i.length?(a=new wv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ey=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ty=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],ny=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ry=new pr,iy=new B,ay=new B;function oy(e,t,n){let i=new al,a=new z,s=new z,c=new cr,l=new Tf,u=new Ef,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Sf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:Ev,fragmentShader:ey}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new So;y.setAttribute(`position`,new io(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new W(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){I(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ur(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new _l(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new gh(a.x),p.map.depthTexture=new vl(a.x,m)):(p.map=new ur(a.x,a.y),p.map.depthTexture=new _l(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),iy.setFromMatrixPosition(d.matrixWorld),e.position.copy(iy),ay.copy(e.position),ay.add(ty[t]),e.up.copy(ny[t]),e.lookAt(ay),e.updateMatrixWorld(),n.makeTranslation(-iy.x,-iy.y,-iy.z),ry.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ry,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ur(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function sy(e,t){let n=new function(){let t=!1,n=new cr,r=null,i=new cr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let te=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new cr().fromArray(ne),ie=new cr().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+k-1:te);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function cy(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):St(`canvas`)}function O(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?ht:wn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function le(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Se(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let me={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},he={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ge={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function _e(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&en(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),l.texParameteri(e,l.TEXTURE_WRAP_S,me[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,me[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,me[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,he[n]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,he[a]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ge[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ve(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=de(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ye(r.start,t.width,4),c=ye(n.start,t.width,4);r.start<=o+1&&s===c&&ye(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function xe(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ve(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=wn.getPrimaries(wn.workingColorSpace),n=t.colorSpace===``?null:wn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let s=O(t.image,!1,p.maxTextureSize);s=rt(t,s);let c=m.convert(t.format,t.colorSpace),u=m.convert(t.type),f=j(t.internalFormat,c,u,t.normalized,t.colorSpace,t.isVideoTexture);_e(r,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=o.__version===void 0||i===!0,y=a.dataReady,x=M(t,s);if(t.isDepthTexture)f=te(t.format===E,t.type),v&&(_?d.texStorage2D(l.TEXTURE_2D,1,f,s.width,s.height):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,null));else if(t.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data);t.generateMipmaps=!1}else _?(v&&d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height),y&&be(t,s,c,u)):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,s.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,s.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(c!==null){if(_){if(y){if(t.layerUpdates.size>0){let n=dh(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,c,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,h.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,u,h.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,c,u,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data):c===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,h.data):d.compressedTexImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,s.width,s.height,s.depth),y){if(t.layerUpdates.size>0){let e=dh(s.width,s.height,t.format,t.type);for(let n of t.layerUpdates){let t=s.data.subarray(n*e/s.data.BYTES_PER_ELEMENT,(n+1)*e/s.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,s.width,s.height,1,c,u,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,f,s.width,s.height,s.depth,0,c,u,s.data)}else if(t.isData3DTexture)_?(v&&d.texStorage3D(l.TEXTURE_3D,x,f,s.width,s.height,s.depth),y&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)):d.texImage3D(l.TEXTURE_3D,0,f,s.width,s.height,s.depth,0,c,u,s.data);else if(t.isFramebufferTexture){if(v){if(_)d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height);else{let e=s.width,t=s.height;for(let n=0;n<x;n++)d.texImage2D(l.TEXTURE_2D,n,f,e,t,0,c,u,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof l.texElementSubImage2D==`function`){let n=l.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),s.hasAttribute(`drawable`)||s.setAttribute(`drawable`,``),s.parentNode!==n){n.appendChild(s),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(s)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(v||e.__width!==i||e.__height!==a)&&(d.texImage2D(l.TEXTURE_2D,0,l.RGBA8,i,a,0,l.RGBA,l.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),l.texElementSubImage2D(l.TEXTURE_2D,0,0,0,s,{width:i,height:a}),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=it(g[0]);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,c,u,h):d.texImage2D(l.TEXTURE_2D,e,f,c,u,h);t.generateMipmaps=!1}else if(_){if(v){let e=it(s);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}y&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,c,u,s)}else d.texImage2D(l.TEXTURE_2D,0,f,c,u,s);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n){if(t.image.length!==6)return;let r=ve(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=wn.getPrimaries(wn.workingColorSpace),o=t.colorSpace===``?null:wn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=rt(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h),C;if(_e(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=it(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,tt(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function we(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;nt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,tt(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,tt(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);nt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,tt(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,tt(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Te(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?pe(t.depthTexture,0):fe(t.depthTexture,0);let o=i.__webglTexture,s=tt(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Te(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Te(t.__webglFramebuffer[0],e,0):Te(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),we(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),we(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(p.maxSamples,e.samples)}function nt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(wn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ue;return e>=p.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=pe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Ce(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ee(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&nt(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=tt(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),we(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),_e(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ce(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),_e(o,r),Ce(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),_e(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Ce(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ee(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(nt(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(et.length=0,et.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&et.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,et))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function ly(e,t){return{convert:function(n,r=``){let i,a=wn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sf({vertexShader:uy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new uf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},py=class extends rn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new fy,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new z,k=null,A=null,ee=new om;ee.viewport=new cr;let j=new om;j.viewport=new cr;let te=[ee,j],M=new hm,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ur(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new _l(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ur(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=cn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new ph;le.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new om,o.layers.enable(n),o.viewport=new cr,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new yl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},my=new pr,hy=new bn;hy.set(-1,0,0,0,1,0,0,0,1);function gy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(hy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,vf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function _y(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yy=null;function by(){return yy===null&&(yy=new yc(vy,16,16,k,g),yy.name=`DFG_LUT`,yy.minFilter=o,yy.magFilter=o,yy.wrapS=t,yy.wrapT=t,yy.generateMipmaps=!1,yy.needsUpdate=!0),yy}var xy=class{constructor(e={}){let{canvas:t=Ct(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=pt;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new cr,me=new cr,he=null,ge=new H(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new cr(0,0,ve,ye),we=new cr(0,0,ve,ye),Te=!1,Ee=new al,et=new sl,tt=!1,nt=!1,rt=new pr,it=new B,at=new cr,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let P=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,F,ft,mt,ht,gt,_t,vt,bt,xt,St,wt,Et,en,nn,rn,an,on,sn,cn,ln,R;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),P===null){let t=`webgl2`;if((P=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),L(`WebGLRenderer: `+e.message),e}function un(){ut=new Sg(P),ut.init(),cn=new ly(P,ut),dt=new sg(P,ut,e,cn),F=new sy(P,ut),dt.reversedDepthBuffer&&h&&F.buffers.depth.setReversed(!0),ae=P.createFramebuffer(),oe=P.createFramebuffer(),se=P.createFramebuffer(),ft=new Tg(P),mt=new mv,ht=new cy(P,ut,F,mt,dt,cn,ft),gt=new xg(N),_t=new mh(P),ln=new ag(P,_t),vt=new Cg(P,_t,ft,ln),bt=new e_(P,vt,_t,ln,ft),an=new Eg(P,dt,ht),en=new cg(mt),xt=new pv(N,gt,ut,dt,ln,en),St=new gy(N,mt),wt=new vv,Et=new Tv(ut),rn=new ig(N,gt,F,bt,x,s),nn=new oy(N,bt,dt),R=new _y(P,ft,dt,F),on=new og(P,ut,ft),sn=new wg(P,ut,ft),ft.programs=xt.programs,N.capabilities=dt,N.extensions=ut,N.properties=mt,N.renderLists=wt,N.shadowMap=nn,N.state=F,N.info=ft}S!==1009&&(ne=new n_(S,t.width,t.height,o,r,i));let dn=new py(N,P);this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){dn.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=C.has(t)}if(e){let e=ue.texture.type,t=w.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),ne!==null&&ne.dispose(),rn.dispose(),wt.dispose(),Et.dispose(),ht.dispose(),mt.dispose(),gt.dispose(),bt.dispose(),vt.dispose(),ln.dispose(),R.dispose(),xt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,_n),dn.removeEventListener(`sessionend`,vn),yn.stop()};function fn(e){e.preventDefault(),Tt(`WebGLRenderer: Context Lost.`),re=!0}function pn(){Tt(`WebGLRenderer: Context Restored.`),re=!1;let e=ft.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;un(),ft.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function mn(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=mt.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&xt.releaseShaderCache(e)})(e),mt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ir(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ln.setup(i,r,s,n,c);let h,g=on;if(c!==null&&(h=_t.get(c),(g=sn).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ct()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ct()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=mt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gn(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),tt===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Et.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),nt=this.localClippingEnabled,(tt=en.init(this.clippingPlanes,nt))===!0&&en.setGlobalState(this.clippingPlanes,t),ie!==null&&nn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=mt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let z=null;function _n(){yn.stop()}function vn(){yn.start()}let yn=new ph;yn.setAnimationLoop(function(e){z&&z(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){z=e,dn.setAnimationLoop(e),e===null?yn.stop():yn.start()},dn.addEventListener(`sessionstart`,_n),dn.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ne!==null&&(ue===null||n)&&ne.begin(N,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ue),j=Et.get(e,M.length),j.init(t),j.state.textureUnits=ht.getTextureUnits(),M.push(j),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,yt,t.reversedDepth),nt=this.localClippingEnabled,tt=en.init(this.clippingPlanes,nt),k=wt.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,N.sortObjects)}bn(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(xe,Se),(st=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&rn.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&en.beginShadows();let i=j.state.shadowsArray;if(nn.render(i,e,t),tt===!0&&en.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);st&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(k,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),st&&rn.render(e),xn(k,e,t)}ue!==null&&le===0&&(ht.updateMultisampleRenderTarget(ue),ht.updateRenderTargetMipmap(ue)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ln.resetDefaultState(),de=-1,fe=null,M.pop(),M.length>0?(j=M[M.length-1],ht.setTextureUnits(j.state.textureUnits),tt===!0&&en.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=bt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,at.z,s,t)}}else a.visible&&k.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),tt===!0&&en.setGlobalState(N.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new ur(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ge),(_e=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),st&&rn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),tt===!0&&en.setGlobalState(N.clippingPlanes,r),Cn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=ot);let r=mt.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=xt.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e,t,n,r,i){let a=mt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=d0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=mt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e,t,n,r,i){t.isScene!==!0&&(t=ot),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:wn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=mt.get(r),y=j.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;en.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==en.numPlanes||v.numIntersection!==en.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===En(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?tr(r,t,i,s,h):er(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(T=w=C=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,ht),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,ht),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,ht),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,ht)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,ht),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,ht),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,ht));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&an.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=by()),w){if(E.setValue(P,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&ar(O,T),a&&r.fog===!0&&St.refreshFogUniforms(O,a),St.refreshMaterialUniforms(O,r,be,ye,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}d0.upload(P,nr(v),O,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(d0.upload(P,nr(v),O,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];R.update(n,S),R.bind(n,S)}}return S}function ar(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=mt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),mt.get(e.texture).__webglTexture=t,mt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=mt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=mt.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,mt.get(e.texture).__webglTexture,mt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&mt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=mt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?mt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ae),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=mt.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=mt.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=mt.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function or(e){let t=mt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=or(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await tn(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=mt.get(e),r=mt.get(t),h=mt.get(n.__renderTarget),g=mt.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mt.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mt.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||mt.has(e)){let n=mt.get(e),r=mt.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,oe),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){mt.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,F.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wn._getDrawingBufferColorSpace(e),t.unpackColorSpace=wn._getUnpackColorSpace()}},Sy=`float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );`,Cy=`distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );`,wy=hh.lights_pars_begin;wy.includes(Sy)&&wy.includes(Cy)?hh.lights_pars_begin=wy.replace(Sy,`float distanceFalloff = 1.0;`).replace(Cy,`vec2 cell = mod( floor( gl_FragCoord.xy ), 2.0 );
		float reach = lightDistance / cutoffDistance + ( mod( cell.x + cell.y, 2.0 ) - 0.5 ) * 0.035;
		distanceFalloff = reach < 0.3 ? 1.0 : reach < 0.58 ? 0.5 : reach < 1.0 ? 0.18 : 0.0;`):console.warn(`Stepped lights are off: three.js changed its light shader`);function Ty(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new So;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Ey(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Ey(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Ey(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new io(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var e2=1.25,t2=65535,n2=2**-24,r2=Symbol(`SKIP_GENERATION`),i2={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[r2]:!1};function a2(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function o2(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function s2(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function c2(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function l2(e,t){return t[e+15]===t2}function u2(e,t){return t[e+6]}function d2(e,t){return t[e+14]}function f2(e){return e+8}function p2(e,t){return e+t[e+6]*8}function m2(e,t){return t[e+7]}function h2(e){return e}function g2(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}var _2=8,v2=8,y2=new Int32Array(_2),b2=new Float32Array(48),x2=new Float32Array(48),S2=new Float32Array(6),C2=new Float32Array(6),w2=new Int32Array(v2),T2=new Float32Array(48);function E2(e,t,n,r){for(let i=0;i<3;i++){let a=t[e+2*i],o=t[e+2*i+1],s=a-o,c=a+o;s<n[r+i]&&(n[r+i]=s),c>n[r+i+3]&&(n[r+i+3]=c)}}function e4(e,t){let n=e[t+3]-e[t],r=e[t+4]-e[t+1],i=e[t+5]-e[t+2];return 2*(n*r+r*i+i*n)}function t4(e,t,n,r,i,a){let o=-1,s=0;if(a===0)(o=o2(t))!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)(o=o2(e))!==-1&&(s=n4(n,r,i,o));else if(a===2){let a=c2(e),c=e2*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/_2;if(i<v2){for(let t=0;t<i;t++){let r=u+t*6,i=n[r+2*e],a=t;for(;a>0&&n[w2[a-1]+2*e]>i;)w2[a]=w2[a-1],a--;w2[a]=r}for(let e=0;e<3;e++)S2[e]=1/0,S2[e+3]=-1/0,C2[e]=1/0,C2[e+3]=-1/0;for(let e=i-1;e>=0;e--)s2(w2[e],n,C2),T2.set(C2,e*6);for(let t=0;t<i-1;t++){s2(w2[t],n,S2);let r=n[w2[t+1]+2*e];if(n[w2[t]+2*e]===r)continue;let l=t+1,u=i-l,d=c2(S2)/a,f=e4(T2,l*6)/a,p=1+e2*(d*l+f*u);p<c&&(o=e,c=p,s=r)}}else{for(let e=0;e<_2;e++){y2[e]=0;for(let t=0;t<3;t++)b2[e*6+t]=1/0,b2[e*6+t+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=_2&&(i=7),y2[i]++,E2(t,n,b2,i*6)}for(let e=0;e<6;e++)x2[42+e]=b2[42+e];for(let e=6;e>=0;e--){let t=e*6,n=t+6;for(let e=0;e<3;e++)x2[t+e]=Math.min(b2[t+e],x2[n+e]),x2[t+e+3]=Math.max(b2[t+e+3],x2[n+e+3])}let t=0;for(let n=0;n<7;n++){let u=n*6,d=y2[n];if(d!==0)for(let e=0;e<3;e++)t===0?(S2[e]=b2[u+e],S2[e+3]=b2[u+e+3]):(S2[e]=Math.min(S2[e],b2[u+e]),S2[e+3]=Math.max(S2[e+3],b2[u+e+3]));t+=d;let f=0,p=0;t!==0&&(f=c2(S2)/a);let m=i-t;m!==0&&(p=e4(x2,u+6)/a);let h=1+e2*(f*t+p*m);h<c&&(o=e,c=h,s=r+l+n*l)}}}}else typeof a==`function`?{axis:o,pos:s}=a(e,t,n,r,i,n.offset):console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}function n4(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}function r4(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}var i4=2**32,a4=new Float32Array(6),o4=new Float32Array(6);function s4(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:f=!1}=i,p=e.primitiveBuffer,m=e.primitiveBufferStride,h=new(f?SharedArrayBuffer:ArrayBuffer)(32*Math.max(1,2*Math.ceil(r)-1)),g=new Float32Array(h),_=new Uint32Array(h),v=new Uint16Array(h),y=0,b=!1;return g2(t,n,r,a4,o4),S(n,r,0),h.slice(0,y*32);function x(e,t,n){let r=e*2;_[e+6]=t,v[r+14]=n,v[r+15]=t2,function(e){d&&d((e-a.offset)/a.count)}(t+n)}function S(e,n,r){let i=y++,a=i*8;g.set(a4,a),!b&&r>=o&&(b=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=n>l;if(n<=c&&!d||r>=o){x(a,e,n);return}let f=t4(a4,o4,t,e,n,u),h=f.axis===-1?-1:r4(p,m,t,e,n,f);if(f.axis===-1||h===e||h===e+n){if(!d){x(a,e,n);return}f.axis=Math.max(0,o2(a4)),h=e+Math.max(1,Math.floor(n/2))}_[a+7]=f.axis;let v=h-e;g2(t,e,v,a4,o4),S(e,v,r+1);let C=y-i;if(C>i4)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);_[a+6]=C;let w=n-v;g2(t,h,w,a4,o4),S(h,w,r+1)}}function c4(e,t){let n=e.getRootRanges(t.range),r=n[0],i=n[n.length-1],a={offset:r.offset,count:i.offset+i.count-r.offset},o=new Float32Array(6*a.count);o.offset=a.offset,e.computePrimitiveBounds(a.offset,a.count,o),e._roots=n.map(n=>s4(e,o,n.offset,n.count,t,a))}var l4=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},u4=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},d4,f4,p4=[],m4=new l4(()=>new fa);function h4(e,t,n,r,i,a){d4=m4.getPrimitive(),f4=m4.getPrimitive(),p4.push(d4,f4),u4.setBuffer(e._roots[t]);let o=g4(0,e.geometry,n,r,i,a);u4.clearBuffer(),m4.releasePrimitive(d4),m4.releasePrimitive(f4),p4.pop(),p4.pop();let s=p4.length;return s>0&&(f4=p4[s-1],d4=p4[s-2]),o}function g4(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=u4,u=e*2;if(l2(u,c)){let t=u2(e,l),n=d2(u,c);return a2(h2(e),s,d4),r(t,n,!1,o,a+e/8,d4)}{let u=f2(e),d=p2(e,l),f=u,p=d,m,h,g,_;if(i&&(g=d4,_=f4,a2(h2(f),s,g),a2(h2(p),s,_),m=i(g),(h=i(_))<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=d4,a2(h2(f),s,g));let v=l2(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f/8,g)}else b=y&&g4(f,t,n,r,i,a,o+1);if(b)return!0;_=f4,a2(h2(p),s,_);let x=l2(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p/8,_)}else C=S&&g4(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=u4,r=e*2;for(;!l2(r,t);)e=f2(e),r=e*2;return u2(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=u4,r=e*2;for(;!l2(r,t);)e=p2(e,n),r=e*2;return u2(e,n)+d2(r,t)}}}var _4=new u4.constructor,v4=new u4.constructor,y4=new l4(()=>new fa),b4=new fa,x4=new fa,S4=new fa,C4=new fa,w4=!1;function T4(e,t,n,r){if(w4)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);w4=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new pr().copy(n).invert();for(let e=0,t=i.length;e<t;e++){_4.setBuffer(i[e]),c=0;let t=y4.getPrimitive();a2(h2(0),_4.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(v4.setBuffer(a[e]),o=E4(0,0,n,l,r,s,c,0,0,t),v4.clearBuffer(),c+=a[e].byteLength/32,!o);e++);if(y4.releasePrimitive(t),_4.clearBuffer(),s+=i[e].byteLength/32,o)break}return w4=!1,o}function E4(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=v4,f=_4):(d=_4,f=v4);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=l2(y,h),S=l2(b,v),C=!1;if(S&&x)C=u?i(u2(t,_),d2(t*2,v),u2(e,m),d2(e*2,h),c,o+t/8,s,a+e/8):i(u2(e,m),d2(e*2,h),u2(t,_),d2(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=y4.getPrimitive();a2(h2(t),g,l),l.applyMatrix4(n);let d=f2(e),f=p2(e,m);a2(h2(d),p,b4),a2(h2(f),p,x4);let h=l.intersectsBox(b4),_=l.intersectsBox(x4);C=h&&E4(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&E4(t,f,r,n,i,o,a,c,s+1,l,!u),y4.releasePrimitive(l)}else{let d=f2(t),f=p2(t,_);a2(h2(d),g,S4),a2(h2(f),g,C4);let h=l.intersectsBox(S4),v=l.intersectsBox(C4);if(h&&v)C=E4(e,d,n,r,i,a,o,s,c+1,l,u)||E4(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=E4(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=y4.getPrimitive();t.copy(S4).applyMatrix4(n);let l=f2(e),f=p2(e,m);a2(h2(l),p,b4),a2(h2(f),p,x4);let h=t.intersectsBox(b4),g=t.intersectsBox(x4);C=h&&E4(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&E4(d,f,r,n,i,o,a,c,s+1,t,!u),y4.releasePrimitive(t)}}else if(v){if(x)C=E4(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=y4.getPrimitive();t.copy(C4).applyMatrix4(n);let l=f2(e),d=p2(e,m);a2(h2(l),p,b4),a2(h2(d),p,x4);let h=t.intersectsBox(b4),g=t.intersectsBox(x4);C=h&&E4(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&E4(f,d,r,n,i,o,a,c,s+1,t,!u),y4.releasePrimitive(t)}}}return C}var e3=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!l2(r,n);)e=f2(e),r=e*2;return u2(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!l2(r,n);)e=p2(e,t),r=e*2;return u2(e,t)+d2(r,n)};let i=(e,r,a)=>{let o=l2(r*2,n);if(!e(a,o,r)&&!o){let n=f2(r),o=p2(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=m2(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},t3=new fa,n3=new Float32Array(6);typeof window<`u`&&(window.__THREE_MESH_BVH__?console.warn(`three-mesh-bvh: Multiple instances of three-mesh-bvh being imported.`):window.__THREE_MESH_BVH__=`0.10.1`);var r3=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...i2,...e},c4(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,n3,0);let[e,t,r,u,d,f]=n3;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,n3,0);let[e,t,a,o,s,c]=n3,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*n2,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*n2,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*n2}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(t=>t+e>=2**16)){let e=t.buffer.constructor;(t=new Uint32Array(new e(4*t.length))).set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,r=t.length;n<r;n++)t[n]+=e}else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;l2(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){e3.setBVH(this,t),e3.traverse(e),e3.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(l2(n,i)){let e=u2(t,r),o=d2(n,i);this.writePrimitiveRangeBounds(e,o,n3,0),a.set(n3,t)}else{let e=f2(t),n=p2(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{a2(0,new Float32Array(t),t3),e.union(t3)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=h4(this,e,n,r,t,c))break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return T4(this,e,t,r)}};function i3(){return typeof SharedArrayBuffer<`u`}function a3(e){return e.index?e.index.count:e.attributes.position.count}function o3(e){return a3(e)/3}function s3(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function c3(e,t){if(!e.index){let n=e.attributes.position.count,r=s3(n,t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);e.setIndex(new io(r,1));for(let e=0;e<n;e++)r[e]=e}}function l3(e,t,n){let r=function(e,t,n){let r=a3(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}(e,t,n),i=function(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=a3(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}function u3(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}var d3=class extends r3{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&!i3())throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,(t={...i2,...t})[r2]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=u3(l3(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else c3(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new fa))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:l3(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},f3=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};f3.prototype.setFromBox=(function(){let e=new B;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();var p3=(function(){let e=new B,t=new B,n=new B;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),m3=(function(){let e=new z,t=new B,n=new B;return function(r,i,a,o){p3(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e,l;e=s<0?r.start:r.end,l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d)}}})(),h3=(function(){let e=new B,t=new B,n=new rs,r=new uh;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),g3=[`x`,`y`,`z`],_3=1e-15,v3=_3*_3;function y3(e){return Math.abs(e)<_3}var b3=class extends da{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new B),this.satBounds=[,,,,].fill().map(()=>new f3),this.points=[this.a,this.b,this.c],this.plane=new rs,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new uh,this.needsUpdate=!0}intersectsSphere(e){return h3(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<_3?h<_3||g<_3?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<_3?g<_3?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<_3&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};b3.prototype.closestPointToSegment=(function(){let e=new B,t=new B,n=new uh;return function(r,i=null,a=null){this.needsUpdate&&this.update();let{start:o,end:s}=r,c=this.points,l,u=1/0;if(this.plane.distanceToPoint(o)*this.plane.distanceToPoint(s)<0&&this.plane.intersectLine(r,e)!==null&&this.containsPoint(e))return i&&i.copy(e),a&&a.copy(e),0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),m3(n,r,e,t),(l=e.distanceToSquared(t))<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),(l=o.distanceToSquared(e))<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),(l=s.distanceToSquared(e))<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),b3.prototype.intersectsTriangle=(function(){let e=new b3,t=new f3,n=new f3,r=new B,i=new B,a=new B,o=new B,s=new uh,c=new uh,l=new B,u=new z,d=new z;function f(e,i,a,s){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],s=u[r];if(t.setFromPoints(s,i.points),a.isSeparated(t)||(o.copy(c).cross(s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],s=f[r];if(t.setFromPoints(s,e.points),a.isSeparated(t)||(o.crossVectors(c,s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}return a&&(s||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function p(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function m(e,t,n,r,i,a,o,s,c,l,u){if(i>0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)p(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function h(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return y3(o)?y3(s)?f(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):y3(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function g(e,t,n){let r=t.a;return y3(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function _(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<v3&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}function v(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if(y3(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:y3(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?_(e,t,n):h(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<v3&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?_(t,e,n):g(t,e,n);if(t.isDegenerateIntoPoint)return g(e,t,n);if(t.isDegenerateIntoSegment)return h(e,t,n,o)}return function(t,n=null,r=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let o=v(this,t,n,r);if(o!==void 0)return o;let p=this.plane,h=t.plane,g=h.distanceToPoint(this.a),_=h.distanceToPoint(this.b),y=h.distanceToPoint(this.c);y3(g)&&(g=0),y3(_)&&(_=0),y3(y)&&(y=0);let b=g*_,x=g*y;if(b>0&&x>0)return!1;let S=p.distanceToPoint(t.a),C=p.distanceToPoint(t.b),w=p.distanceToPoint(t.c);y3(S)&&(S=0),y3(C)&&(C=0),y3(w)&&(w=0);let T=S*C,E=S*w;if(T>0&&E>0)return!1;i.copy(p.normal),a.copy(h.normal);let D=i.cross(a),O=0,k=Math.abs(D.x),A=Math.abs(D.y);A>k&&(k=A,O=1),Math.abs(D.z)>k&&(O=2);let ee=g3[O],j=this.a[ee],te=this.b[ee],M=this.c[ee],ne=t.a[ee],N=t.b[ee],re=t.c[ee];if(m(this,j,te,M,b,x,g,_,y,u,s)||m(t,ne,N,re,T,E,S,C,w,d,c))return f(this,t,n,r);if(u.y<u.x){let e=u.y;u.y=u.x,u.x=e,l.copy(s.start),s.start.copy(s.end),s.end.copy(l)}if(d.y<d.x){let e=d.y;d.y=d.x,d.x=e,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<d.x||d.y<u.x?!1:(n&&(d.x>u.x?n.start.copy(c.start):n.start.copy(s.start),d.y<u.y?n.end.copy(c.end):n.end.copy(s.end)),!0)}})(),b3.prototype.distanceToPoint=(function(){let e=new B;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),b3.prototype.distanceToTriangle=(function(){let e=new B,t=new B,n=[`a`,`b`,`c`],r=new uh,i=new uh;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),(r=c.distanceToSquared(e))<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),(r=u.distanceToSquared(e))<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),m3(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var x3=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new B,this.max=new B,this.matrix=new pr,this.invMatrix=new pr,this.points=Array(8).fill().map(()=>new B),this.satAxes=[,,,].fill().map(()=>new B),this.satBounds=[,,,].fill().map(()=>new f3),this.alignedSatBounds=[,,,].fill().map(()=>new f3),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};x3.prototype.update=function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[+i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1},x3.prototype.intersectsBox=(function(){let e=new f3;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),x3.prototype.intersectsTriangle=(function(){let e=new b3,t=[,,,],n=new f3,r=new f3,i=new B;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),x3.prototype.closestPointToPoint=function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t},x3.prototype.distanceToPoint=(function(){let e=new B;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),x3.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new uh),n=Array(12).fill().map(()=>new uh),r=new B,i=new B;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.clampPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[v],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[v],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){m3(a,n[e],r,i);let t=r.distanceToSquared(i);if(t<p&&(p=t,s&&s.copy(r),c&&c.copy(i),t<l))return Math.sqrt(t)}}return Math.sqrt(p)}})();var S3=new class extends l4{constructor(){super(()=>new b3)}},C3=new B,w3=new B;function T3(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(C3.copy(t).clamp(e.min,e.max),C3.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,C3);let r=t.distanceToSquared(C3);return r<s&&(w3.copy(C3),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(w3):n.point=w3.clone(),n.distance=l,n.faceIndex=c,n}var E3=!0,e6=new B,t6=new B,n6=new B,r6=new z,i6=new z,a6=new z,o6=new B,s6=new B,c6=new B,l6=new B;function u6(e,t,n,r,i,a,o,s){if((a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i))===null)return null;let c=e.origin.distanceTo(i);return c<o||c>s?null:{distance:c,point:i.clone()}}function d6(e,t,n,r,i,a,o,s,c,l,u){e6.fromBufferAttribute(t,a),t6.fromBufferAttribute(t,o),n6.fromBufferAttribute(t,s);let d=u6(e,e6,t6,n6,l6,c,l,u);if(d){if(r){r6.fromBufferAttribute(r,a),i6.fromBufferAttribute(r,o),a6.fromBufferAttribute(r,s),d.uv=new z;let e=da.getInterpolation(l6,e6,t6,n6,r6,i6,a6,d.uv);E3||(d.uv=e)}if(i){r6.fromBufferAttribute(i,a),i6.fromBufferAttribute(i,o),a6.fromBufferAttribute(i,s),d.uv1=new z;let e=da.getInterpolation(l6,e6,t6,n6,r6,i6,a6,d.uv1);E3||(d.uv1=e)}if(n){o6.fromBufferAttribute(n,a),s6.fromBufferAttribute(n,o),c6.fromBufferAttribute(n,s),d.normal=new B;let t=da.getInterpolation(l6,e6,t6,n6,o6,s6,c6,d.normal);d.normal.dot(e.direction)>0&&d.normal.multiplyScalar(-1),E3||(d.normal=t)}let t={a,b:o,c:s,normal:new B,materialIndex:0};if(da.getNormal(e6,t6,n6,t.normal),d.face=t,d.faceIndex=a,E3){let e=new B;da.getBarycoord(l6,e6,t6,n6,e),d.barycoord=e}}return d}function f6(e){return e&&e.isMaterial?e.side:e}function p6(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=f6(t[v]),s=d6(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=f6(t),s=d6(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function m6(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function h6(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;(r=p6(s,t,n,e,null,a,o))&&r.distance<l&&(u=r,l=r.distance)}return u}function g6(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,m6(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function _6(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(l2(l,s)){let t=u2(e,o),n=d2(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=f2(e),i=p2(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function v6(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function y6(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;(r=p6(s,t,n,c?c[e]:e,null,a,o))&&r.distance<l&&(u=r,l=r.distance)}return u}function b6(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),m6(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function x6(e,t,n,r,i,a,o){u4.setBuffer(e._roots[t]),v6(0,u4.float32Array,r,a,o)&&S6(0,e,n,r,i,a,o),u4.clearBuffer()}function S6(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=u4,u=e*2;if(l2(u,c))(function(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,l=r+i;e<l;e++)p6(c,t,n,e,a,o,s)})(t,n,r,u2(e,l),d2(u,c),i,a,o);else{let c=f2(e);v6(c,s,r,a,o)&&S6(c,t,n,r,i,a,o);let u=p2(e,l);v6(u,s,r,a,o)&&S6(u,t,n,r,i,a,o)}}var C6=[`x`,`y`,`z`];function w6(e,t,n,r,i,a){u4.setBuffer(e._roots[t]);let o=null;return v6(0,u4.float32Array,r,i,a)&&(o=T6(0,e,n,r,i,a)),u4.clearBuffer(),o}function T6(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=u4,l=e*2;if(l2(l,s))return h6(t,n,r,u2(e,c),d2(l,s),i,a);{let s=m2(e,c),l=C6[s],u=r.direction[l]>=0,d,f;u?(d=f2(e),f=p2(e,c)):(d=p2(e,c),f=f2(e));let p=v6(d,o,r,i,a)?T6(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=v6(f,o,r,i,a)?T6(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var E6=new fa,eb=new b3,tb=new b3,nb=new pr,rb=new x3,ib=new x3;function ab(e,t,n,r){u4.setBuffer(e._roots[t]);let i=ob(0,e,n,r);return u4.clearBuffer(),i}function ob(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=u4,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),rb.set(n.boundingBox.min,n.boundingBox.max,r),i=rb),l2(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=u2(e,s),m=d2(c,o);if(nb.copy(r).invert(),n.boundsTree)return a2(h2(e),a,ib),ib.matrix.copy(nb),ib.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>ib.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(m6(tb,t,l,u),tb.needsUpdate=!0,e.intersectsTriangle(tb))return!0;return!1}});{let e=o3(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){m6(eb,t,l,u),eb.a.applyMatrix4(nb),eb.b.applyMatrix4(nb),eb.c.applyMatrix4(nb),eb.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(m6(tb,t,d,f),tb.needsUpdate=!0,eb.intersectsTriangle(tb))return!0}}}else{let o=f2(e),c=p2(e,s);return a2(h2(o),a,E6),!!(i.intersectsBox(E6)&&ob(o,t,n,r,i)||(a2(h2(c),a,E6),i.intersectsBox(E6)&&ob(c,t,n,r,i)))}}var sb=new pr,cb=new x3,lb=new x3,ub=new B,db=new B,fb=new B,pb=new B;function mb(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),cb.set(t.boundingBox.min,t.boundingBox.max,n),cb.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=S3.getPrimitive(),p=S3.getPrimitive(),m=ub,h=db,g=null,_=null;i&&(g=fb,_=pb);let v=1/0,y=null,b=null;return sb.copy(n).invert(),lb.matrix.copy(sb),e.shapecast({boundsTraverseOrder:e=>cb.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(lb.min.copy(e.min),lb.max.copy(e.max),lb.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>lb.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){m6(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){m6(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=o3(t);for(let t=0,o=i;t<o;t++){m6(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){m6(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),S3.releasePrimitive(f),S3.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(sb),h.applyMatrix4(sb),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function hb(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(l2(u,s)){let t=u2(n,o),a=d2(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=f2(n),r=p2(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function gb(e,t,n,r,i,a,o){u4.setBuffer(e._roots[t]),v6(0,u4.float32Array,r,a,o)&&_b(0,e,n,r,i,a,o),u4.clearBuffer()}function _b(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=u4,u=e*2;if(l2(u,c))(function(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,u=r+i;e<u;e++)p6(c,t,n,l?l[e]:e,a,o,s)})(t,n,r,u2(e,l),d2(u,c),i,a,o);else{let c=f2(e);v6(c,s,r,a,o)&&_b(c,t,n,r,i,a,o);let u=p2(e,l);v6(u,s,r,a,o)&&_b(u,t,n,r,i,a,o)}}var vb=[`x`,`y`,`z`];function yb(e,t,n,r,i,a){u4.setBuffer(e._roots[t]);let o=null;return v6(0,u4.float32Array,r,i,a)&&(o=bb(0,e,n,r,i,a)),u4.clearBuffer(),o}function bb(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=u4,l=e*2;if(l2(l,s))return y6(t,n,r,u2(e,c),d2(l,s),i,a);{let s=m2(e,c),l=vb[s],u=r.direction[l]>=0,d,f;u?(d=f2(e),f=p2(e,c)):(d=p2(e,c),f=f2(e));let p=v6(d,o,r,i,a)?bb(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=v6(f,o,r,i,a)?bb(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var xb=new fa,Sb=new b3,Cb=new b3,wb=new pr,Tb=new x3,Eb=new x3;function e8(e,t,n,r){u4.setBuffer(e._roots[t]);let i=t8(0,e,n,r);return u4.clearBuffer(),i}function t8(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=u4,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),Tb.set(n.boundingBox.min,n.boundingBox.max,r),i=Tb),l2(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=u2(e,s),m=d2(c,o);if(wb.copy(r).invert(),n.boundsTree)return a2(h2(e),a,Eb),Eb.matrix.copy(wb),Eb.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>Eb.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(m6(Cb,3*t.resolveTriangleIndex(n),l,u),Cb.needsUpdate=!0,e.intersectsTriangle(Cb))return!0;return!1}});{let e=o3(n);for(let n=p,r=m+p;n<r;n++){m6(Sb,3*t.resolveTriangleIndex(n),l,u),Sb.a.applyMatrix4(wb),Sb.b.applyMatrix4(wb),Sb.c.applyMatrix4(wb),Sb.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(m6(Cb,t,d,f),Cb.needsUpdate=!0,Sb.intersectsTriangle(Cb))return!0}}}else{let o=f2(e),c=p2(e,s);return a2(h2(o),a,xb),!!(i.intersectsBox(xb)&&t8(o,t,n,r,i)||(a2(h2(c),a,xb),i.intersectsBox(xb)&&t8(c,t,n,r,i)))}}var n8=new pr,r8=new x3,i8=new x3,a8=new B,o8=new B,s8=new B,c8=new B;function l8(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),r8.set(t.boundingBox.min,t.boundingBox.max,n),r8.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=S3.getPrimitive(),p=S3.getPrimitive(),m=a8,h=o8,g=null,_=null;i&&(g=s8,_=c8);let v=1/0,y=null,b=null;return n8.copy(n).invert(),i8.matrix.copy(n8),e.shapecast({boundsTraverseOrder:e=>r8.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(i8.min.copy(e.min),i8.max.copy(e.max),i8.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>i8.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);m6(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);m6(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=o3(t);for(let t=0,s=o;t<s;t++){m6(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);m6(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),S3.releasePrimitive(f),S3.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(n8),h.applyMatrix4(n8),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function u8(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}var d8=new x3,f8=new Es,p8=new B,m8=new pr,h8=new B,g8=[`getX`,`getY`,`getZ`],_8=class e extends d3{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),function(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;l2(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}(a));let s=new e(n,{...r,[r2]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new io(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[g8[e]](c),i=a[g8[e]](l),o=a[g8[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*n2}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;m8.copy(e.matrixWorld).invert(),f8.copy(t.ray).applyMatrix4(m8),h8.setFromMatrixScale(e.matrixWorld),p8.copy(f8.direction).multiply(h8);let i=p8.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst(f8,r,a,o);(i=u8(i,e,t))&&n.push(i)}else{let i=this.raycast(f8,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=u8(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?hb:_6)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?gb:x6;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?yb:w6;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?e8:ab;for(let a=0,o=r.length;a<o&&!(n=i(this,a,e,t));a++);return n}shapecast(e){let t=S3.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?b6:g6});return S3.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=S3.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=S3.getPrimitive(),u=t.geometry.index,d=t.geometry.attributes.position;if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,r,i,f,p,m,h,g)=>{for(let _=i,v=i+f;_<v;_++){let i=t.resolveTriangleIndex(_);m6(l,i*3,u,d),l.a.applyMatrix4(n),l.b.applyMatrix4(n),l.c.applyMatrix4(n),l.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){let e=this.resolveTriangleIndex(t);if(m6(o,e*3,s,c),o.needsUpdate=!0,a(o,l,e,i,p,m,h,g))return!0}}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return d8.set(e.min,e.max,t),d8.needsUpdate=!0,this.shapecast({intersectsBounds:e=>d8.intersectsBox(e),intersectsTriangle:e=>d8.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?l8:mb)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return T3(this,e,t,n,r)}},v8=new eh,y8=new B,b8=new B,x8=[],S8=class{shrimp={value:new B};leaves=[];add(e,t=!1){let n={value:0},r=e.material;this.leaves.push({mesh:e,fade:n,hold:0}),r.customProgramCacheKey=()=>`see${t}`,r.onBeforeCompile=e=>{e.uniforms.uFade=n,e.uniforms.uShrimp=this.shrimp,e.fragmentShader=`uniform float uFade; uniform vec3 uShrimp;
        float d2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);} float d4(vec2 a){return d2(.5*a)*.25+d2(a);}
        `+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
        if (uFade > 0.) {
          float away = -uShrimp.z, off = distance(-vViewPosition.xy / vViewPosition.z, uShrimp.xy / away) * away; // distance from the shrimp as seen on screen
          float hole = ${t?`uFade`:`uFade * (1. - smoothstep(2.6, 5.2, off)) * smoothstep(.2, 1., away - vViewPosition.z)`};
          if (d4(gl_FragCoord.xy) < hole * .9) discard;
        }`)}}update(e,t,n,r){t.updateMatrixWorld(),y8.setFromMatrixColumn(t.matrixWorld,0),this.shrimp.value.copy(n).y+=1.1,this.shrimp.value.applyMatrix4(t.matrixWorldInverse);let i=new Set;if(r)for(let[e,r]of[[0,1.1],[0,2.1],[-.9,1.3],[.9,1.3],[-2.2,1.5],[2.2,1.5],[0,3.4]]){b8.copy(n).addScaledVector(y8,e).y+=r,v8.ray.origin.copy(t.position),v8.ray.direction.copy(b8).sub(t.position),v8.far=v8.ray.direction.length()-.5,v8.ray.direction.normalize();for(let e of this.leaves)x8.length=0,v8.intersectObject(e.mesh,!1,x8),x8.length&&i.add(e.mesh)}for(let t of this.leaves){t.hold=i.has(t.mesh)?.25:t.hold-e;let n=+(t.hold>0);t.fade.value+=(n-t.fade.value)*(1-Math.exp(-(n?16:6)*e)),!n&&t.fade.value<.02&&(t.fade.value=0)}}get fades(){return this.leaves.map(e=>+e.fade.value.toFixed(2))}};function C8(e,t=6,n=10.5){let r=e.onBeforeCompile;return e.onBeforeCompile=(i,a)=>{r.call(e,i,a),i.fragmentShader=`float c2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);} float c4(vec2 a){return c2(.5*a)*.25+c2(a);}
      `+i.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
      if (c4(gl_FragCoord.xy) >= smoothstep(${t.toFixed(1)}, ${n.toFixed(1)}, 1. / gl_FragCoord.w)) discard;`)},e.customProgramCacheKey=()=>`clear${t},${n}${r.toString()}`,e}var J=(e,t={})=>new wf({color:e,flatShading:!0,...t}),w8=new B(0,1,0),T8=class{base;dir;open=!0;cap;v=new B;side;geometry;group=new V;constructor(e,t,n){this.base=e,this.dir=t,this.side=new B(t.z,0,-t.x);let r=[[0,-.3],[2.9,-.3],[2.9,5.6],[3.3,5.6],[3.3,7],[2.4,7],[2.4,.2],[0,.2]].map(e=>new z(e[0],e[1])),i=new _n().setFromUnitVectors(w8,t);this.geometry=new cf(r,10).applyQuaternion(i).translate(e.x,e.y,e.z);let a=new W(this.geometry,J(n,{side:2}));a.castShadow=a.receiveShadow=!0;let o=new W(new xl(2.38,10),new U({color:793124,side:2,fog:!1}));o.position.copy(e).addScaledVector(t,1.2),o.lookAt(this.v.copy(o.position).add(t)),this.cap=new W(new G(2.4,2.4,.5,10),J(0xe2533f)),this.cap.quaternion.copy(i),this.cap.position.copy(e).addScaledVector(t,6.5),this.cap.visible=!1;let s=new W(new bl(2.6,.5,.6),J(0xb53a2c));s.position.y=.4,this.cap.add(s),this.group.add(a,o,this.cap)}setOpen(e){this.open=e,this.cap.visible=!e}exit(e){return e.copy(this.base).addScaledVector(this.dir,9.5).setY(this.base.y+.1)}check(e){this.v.subVectors(e,this.base);let t=this.v.dot(this.dir);return Math.abs(this.v.dot(this.side))>2.4||t<0||t>7.3||e.y>this.base.y+2||e.y<this.base.y-5?!1:this.open?t<3.6:(e.addScaledVector(this.dir,7.3-t),!1)}},E8=class{seeThrough=new S8;group=new V;solid;leaves;limit=45;reach=[22,125];water;solids=[];leafs=[];ray=new Es;clears=[];tint=new H;dusk=new H(1331306);clear(e,t,n){let r=new U({color:e,transparent:!0,opacity:t,side:n,depthWrite:!1,fog:!1});return this.clears.push({m:r,day:r.color.clone()}),r}mesh(e,t,n){let r=new W(e,t);return r.castShadow=r.receiveShadow=!0,this.group.add(r),n?.push(e),r}bake(){let e=e=>new _8(Ty(e.map(e=>{let t=e.index?e.toNonIndexed():e.clone();for(let e of Object.keys(t.attributes))e!==`position`&&t.deleteAttribute(e);return t})));this.solid=e(this.solids),this.leaves=e(this.leafs)}boxWater(e,t,n,r,i,a){let o=new bl(t*2-.3,this.waterY-.3,n*2-.3).translate(0,this.waterY/2,0),s=[],c=o.attributes.position,l=new H(i),u=new H(a),d=new H;for(let e=0;e<c.count;e++)d.lerpColors(l,u,c.getY(e)/this.waterY),s.push(d.r,d.g,d.b);o.setAttribute(`color`,new so(s,3)),this.water=this.clear(0xffffff,.5,2),this.water.vertexColors=!0;let f=(e,t,n)=>{let r=new W(e,t);r.renderOrder=n,this.group.add(r)};f(o,this.water,2),f(e,this.clear(0xeafcff,.1,2),3);let p=this.clear(0xf4ffff,.5,0);for(let e of[-t,t])for(let t of[-n,n])f(new bl(.5,r+3.5,.5).translate(e,r/2-1.7,t),p,4);for(let e of[-n,n])f(new bl(t*2,.5,.5).translate(0,r,e),p,4);for(let e of[-t,t])f(new bl(.5,.5,n*2).translate(e,r,0),p,4)}setNight(e){for(let t of this.clears)t.m.color.copy(t.day).lerp(this.tint.copy(t.day).multiply(this.dusk),e)}setInside(e){this.water.opacity=.27+.2*e}lift(e){return null}bounce(e){return!1}groundBelow(e,t,n=!0){this.ray.origin.copy(e),this.ray.direction.set(0,-1,0);let r=this.solid.raycastFirst(this.ray,2),i=n?this.leaves.raycastFirst(this.ray,2):null,a=r&&i?r.distance<i.distance?r:i:r||i;return a&&a.distance<=t?{y:a.point.y,normalY:Math.abs(a.face.normal.y),normal:a.face.normal}:null}rayDistance(e,t,n){this.ray.origin.copy(e),this.ray.direction.copy(t);let r=this.solid.raycastFirst(this.ray,2);return r?Math.min(n,r.distance):n}},ex={value:0};function tx(e){return()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}function nx(e,t){return e.onBeforeCompile=e=>{e.uniforms.uTime=ex,e.vertexShader=`uniform float uTime;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      #ifdef USE_INSTANCING
        vec3 ip = instanceMatrix[3].xyz;
        transformed.x += sin(uTime*1.3 + ip.x*.6 + position.y*.5) * position.y * ${t.toFixed(3)};
        transformed.z += cos(uTime*1.1 + ip.z*.6 + position.y*.4) * position.y * ${t.toFixed(3)};
      #endif
      #include <project_vertex>`)},e}var rx=12,ix=[[27,-3.5],[33,1],[40,12],[38.5,21],[34,31],[30,38]];function ax(e){for(let t=1;t<ix.length;t++){let[n,r]=ix[t-1],[i,a]=ix[t];if(e<=a)return n+(i-n)*(e-r)/(a-r)}return 30}function ox(e,t){let n=Math.PI*2/rx;return e=(e%n+n)%n,t*Math.cos(n/2)/Math.cos(e-n/2)}var sx=(e,t=rx)=>new cf(e.map(e=>new z(...e)),t);function cx(e,t){let n=Math.min(1,(32-Math.hypot(e,t))/8);return .2+Math.max(0,n)*(.7*Math.sin(e*.21+1)*Math.cos(t*.17)+.5*Math.sin(e*.09-t*.13)+.5)}function lx(){let e=[],t=[],n=tx(4);e.push(0,cx(0,0),0);for(let t=1;t<=16;t++)for(let r=0;r<48;r++){let i=r/48*Math.PI*2,a=t===16,o=ox(i,ax(.2)-.05)*t/16,s=a?0:.5,c=Math.sin(i)*o+(n()-.5)*s,l=Math.cos(i)*o+(n()-.5)*s;e.push(c,a?.2:cx(c,l),l)}let r=(e,t)=>1+(e-1)*48+t%48;for(let e=0;e<48;e++)t.push(0,r(1,e),r(1,e+1));for(let e=1;e<16;e++)for(let n=0;n<48;n++)t.push(r(e,n),r(e+1,n),r(e+1,n+1),r(e,n),r(e+1,n+1),r(e,n+1));let i=new So;return i.setAttribute(`position`,new so(e,3)),i.setIndex(t),i.computeVertexNormals(),i}function ux(e,t,n,r,i,a,o=7){let s=tx(a),c=[],l=[],u=[[n,-1.5],[n*.97,i*.45],[r,i]],d=Array.from({length:o},()=>[s()*.5,.86+s()*.28]);for(let[n,r]of u)for(let i=0;i<o;i++){let a=(i+d[i][0])/o*Math.PI*2,l=n*d[i][1];c.push(e+Math.sin(a)*l,r+(r>0?(s()-.5)*.5:0),t+Math.cos(a)*l)}c.push(e,i+.15,t);for(let e=0;e<2;e++)for(let t=0;t<o;t++){let n=e*o+t,r=e*o+(t+1)%o;l.push(n,r,r+o,n,r+o,n+o)}for(let e=0;e<o;e++)l.push(o*2+e,o*2+(e+1)%o,o*3);let f=new So;return f.setAttribute(`position`,new so(c,3)),f.setIndex(l),f.computeVertexNormals(),f}function dx(e,t,n,r){let i=new bl(3,n+1.5,9,1,3,3),a=i.attributes.position,o=tx(r),s=new Map;for(let e=0;e<a.count;e++){let t=a.getY(e).toFixed(2)+`,`+a.getZ(e).toFixed(2);s.has(t)||s.set(t,[(o()-.5)*.9,(o()-.5)*1.1]);let[n,r]=s.get(t);a.setY(e,a.getY(e)+n),a.setZ(e,a.getZ(e)+r)}return i.translate(e,(n+1.5)/2-1.5,t),i.computeVertexNormals(),i}var fx=new B(2,0,-13),px=[[.35,8.5,4.6,2.5],[1.55,7.5,7.2,2.4],[2.8,8,9.8,2.4],[4.05,8,12.3,2.4],[5.3,7.5,14.8,2.3],[6.6,7,17.2,2.3],[7.9,6,19.6,2.2]];function mx([e,t,n,r]){let i=[],a=[],o=Math.sin(e),s=Math.cos(e);for(let e=0;e<=8;e++){let a=e/8,c=.4+t*a,l=n*(1-(1-a)**3),u=r*Math.sin(Math.PI*Math.min(1,.1+.86*a))**.7;for(let e of[-1,0,1])i.push(fx.x+o*c+s*u*e,l+Math.abs(e)*u*.16,fx.z+s*c-o*u*e)}for(let e=0;e<8;e++)for(let t of[0,1]){let n=e*3+t;a.push(n,n+1,n+4,n,n+4,n+3)}let c=new So;return c.setAttribute(`position`,new so(i,3)),c.setIndex(a),c.computeVertexNormals(),c}var hx=class extends E8{waterY=28;spawn=new B(0,2,19);spawnYaw=Math.PI;hose=new T8(new B(-14.5,2.4,26.5),new B(14.5,0,-26.5).normalize(),8377434);colors={sky:new H(0xeaffd0),ground:new H(8021328),sun:new H(0xfff0dc),fog:new H(8375362),back:new H(5916244)};bubbles=[new B(-22,.5,-12),new B(24,.5,0)];pot={base:new B(21,3,8),dir:new B(-Math.cos(.5),0,Math.sin(.5))};flakes=[];constructor(){super();let{solids:e,leafs:t}=this,n=this.mesh.bind(this);n(lx(),J(0xf0dfb4),e).castShadow=!1,n(sx([[26.7,-3.3],[ax(-1.4)-.1,-1.4]]),J(4862008,{side:2,fog:!1})).castShadow=!1,n(sx([[ax(-1.4)-.1,-1.4],[ax(.2)-.1,.25]]),J(0xd99a80,{side:2,fog:!1})).castShadow=!1,e.push(sx(ix));let r=J(5065298),i=J(6116956);n(ux(-14,-6,8.2,6,8.4,11,8),r,e),n(ux(-13.5,5,5.2,3.7,5.3,23),i,e),n(ux(-6,5.5,4.2,3.1,2.6,5),r,e),n(ux(8,0,2.6,1.9,1.7,9,6),i,e),n(ux(-20,15,3.4,2.4,2.2,31,6),r,e),n(dx(13.5,-11,13,3),r,e),n(dx(20.5,-11,15,8),i,e);let a=sx([[0,0],[3.7,0],[4.8,7],[5.4,7],[5.4,8.4],[4.5,8.4],[3.2,.7],[0,.7]],10);a.applyMatrix4(new pr().compose(this.pot.base,new _n().setFromEuler(new Cr(0,.5,Math.PI/2-.08,`YXZ`)),new B(1,1,1))),n(a,J(0xc96a4a,{side:2}),e);let o=[7327290,8838725,6273848];px.forEach((e,r)=>this.seeThrough.add(n(mx(e),J(o[r%3],{side:2,emissive:1853960}),t))),e.push(this.hose.geometry),this.group.add(this.hose.group),this.bake(),this.decorate(),this.addWater(),this.addFlakes()}decorate(){let e=tx(77),t=new pr,n=new _n,r=new Cr,i=new B,a=new B,o=(o,s,c,l,u,d=.15)=>{let f=new tl(o,s,c),p=0,m=0;for(;p<c&&m++<c*20;){let o=l();if(!o)continue;let s=u();f.setMatrixAt(p,t.compose(i.set(...o),n.setFromEuler(r.set((e()-.5)*d,e()*6.3,(e()-.5)*d)),a.set(s,s,s))),f.setColorAt(p,new H().setHSL(0,0,.75+e()*.25)),p++}f.count=p,f.receiveShadow=!0,f.frustumCulled=!1,this.group.add(f)},s=t=>()=>{let n=e()*6.283,r=Math.sqrt(e())*30,a=Math.sin(n)*r,o=Math.cos(n)*r;if(t&&Math.sin(a*.35+2)+Math.cos(o*.3)<t)return null;let s=this.groundBelow(i.set(a,25,o),40,!1);return s&&s.y<2?[a,s.y-.03,o]:null},c=e=>{let t=new So;return t.setAttribute(`position`,new so(e,3)),t.computeVertexNormals(),t},l=[-.03,0,0,.03,0,0,0,.7,0];for(let e=0;e<3;e++){let t=e*2.09,n=(e,n,r)=>[Math.sin(t+e)*n,r,Math.cos(t+e)*n];l.push(0,.65,0,...n(-.5,.42,.8),...n(.5,.42,.8),...n(-.5,.42,.8),...n(0,.62,.72),...n(.5,.42,.8))}o(c(l),nx(J(9166922,{side:2,emissive:2314250}),.06),750,s(.35),()=>.6+e()*.9);let u=[-.05,0,0,.05,0,0,0,14,0];for(let e=1;e<14;e+=.75){let t=.85-e*.035;for(let n=0;n<3;n++){let r=n*2.09+e,i=Math.sin(r),a=Math.cos(r);u.push(0,e,0,i*t+a*.13,e+.12,a*t-i*.13,i*t-a*.13,e+.12,a*t+i*.13)}}let d=[[-24,-13],[-5,-26],[25,-2],[-27,4],[8,-27]];o(c(u),nx(J(8377919,{side:2,emissive:2050568}),.035),42,()=>{let[t,n]=d[Math.floor(e()*5)],r=t+(e()-.5)*7,i=n+(e()-.5)*7;return Math.hypot(r,i)<30?[r,.1,i]:null},()=>.65+e()*.7,.05),o(new K(.3,0),J(0xffffff),170,s(0),()=>.3+e()*1.1,6);let f=this.waterY;o(new xl(.5,5).rotateX(-Math.PI/2),J(8313646,{side:2,emissive:2779656}),1900,()=>{let t=e()*6.283,n=Math.sqrt(e());if(e()>n*1.15)return null;let r=ox(t,ax(f)-.6)*n;return[Math.sin(t)*r,f+e()*.12,Math.cos(t)*r]},()=>.5+e()*.9,.2)}addWater(){let e=this.clear.bind(this),t=sx([[ax(.2)-.15,.2],[ax(6)-.15,6],[39.8,12],[38.3,21],[ax(this.waterY)-.15,this.waterY]]),n=[],r=t.attributes.position,i=new H(4171786),a=new H(0x9bee48),o=new H;for(let e=0;e<r.count;e++)o.lerpColors(i,a,r.getY(e)/this.waterY),n.push(o.r,o.g,o.b);t.setAttribute(`color`,new so(n,3));let s=e(0xffffff,.5,2);s.vertexColors=!0,this.water=s;let c=new W(t,s);c.renderOrder=1,this.group.add(c);let l=new W(new xl(ax(this.waterY)-.2,rx,Math.PI/2).rotateX(-Math.PI/2),e(0x9df05a,.3,2));l.position.y=this.waterY,l.renderOrder=2,this.group.add(l);let u=new W(sx(ix),e(0xffe2d8,.13,2));u.renderOrder=3,this.group.add(u);let d=new W(new pf(30,.35,4,rx).rotateX(Math.PI/2).rotateY(Math.PI/2),e(0xffeee6,.45,0));d.position.y=38,d.renderOrder=4,this.group.add(d)}addFlakes(){let e=new lf(.45,0),t=new U({color:0xffe23a,fog:!1}),n=e=>{let[t,n]=px[e];return[fx.x+Math.sin(t)*n*.8,fx.z+Math.cos(t)*n*.8]},r=[[-6,5.5],[-14,-6],[17,-10,9.5],[20.5,-11],n(2),n(6),[12.4,12.7],[-20,15],[8,0,6.2],[-1,-24]];for(let[n,i,a]of r){let r=new B(n,26.5,i);r.y=a??(this.groundBelow(r,40)?.y??0)+1.3;let o=new W(e,t);o.position.copy(r),this.group.add(o),this.flakes.push({mesh:o,taken:!1,base:r})}}},gx=class e{constructor(t,n,r,i,a=`div`){this.parent=t,this.object=n,this.property=r,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(a),this.domElement.classList.add(`lil-controller`),this.domElement.classList.add(i),this.$name=document.createElement(`div`),this.$name.classList.add(`lil-name`),e.nextNameID=e.nextNameID||0,this.$name.id=`lil-gui-name-${++e.nextNameID}`,this.$widget=document.createElement(`div`),this.$widget.classList.add(`lil-widget`),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener(`keydown`,e=>e.stopPropagation()),this.domElement.addEventListener(`keyup`,e=>e.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(r)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled||(this._disabled=e,this.domElement.classList.toggle(`lil-disabled`,e),this.$disable.toggleAttribute(`disabled`,e)),this}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}options(e){let t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);let e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}},_x=class extends gx{constructor(e,t,n){super(e,t,n,`lil-boolean`,`label`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`checkbox`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener(`change`,()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}};function vx(e){let t,n;return(t=e.match(/(#|0x)?([a-f0-9]{6})/i))?n=t[2]:(t=e.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?n=parseInt(t[1]).toString(16).padStart(2,0)+parseInt(t[2]).toString(16).padStart(2,0)+parseInt(t[3]).toString(16).padStart(2,0):(t=e.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(n=t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),n?`#`+n:!1}var yx={isPrimitive:!0,match:e=>typeof e==`string`,fromHexString:vx,toHexString:vx},bx={isPrimitive:!0,match:e=>typeof e==`number`,fromHexString:e=>parseInt(e.substring(1),16),toHexString:e=>`#`+e.toString(16).padStart(6,0)},xx=[yx,bx,{isPrimitive:!1,match:e=>Array.isArray(e)||ArrayBuffer.isView(e),fromHexString(e,t,n=1){let r=bx.fromHexString(e);t[0]=(r>>16&255)/255*n,t[1]=(r>>8&255)/255*n,t[2]=(r&255)/255*n},toHexString([e,t,n],r=1){r=255/r;let i=e*r<<16^t*r<<8^n*r;return bx.toHexString(i)}},{isPrimitive:!1,match:e=>Object(e)===e,fromHexString(e,t,n=1){let r=bx.fromHexString(e);t.r=(r>>16&255)/255*n,t.g=(r>>8&255)/255*n,t.b=(r&255)/255*n},toHexString({r:e,g:t,b:n},r=1){r=255/r;let i=e*r<<16^t*r<<8^n*r;return bx.toHexString(i)}}];function Sx(e){return xx.find(t=>t.match(e))}var Cx=class extends gx{constructor(e,t,n,r){super(e,t,n,`lil-color`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`color`),this.$input.setAttribute(`tabindex`,-1),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$text=document.createElement(`input`),this.$text.setAttribute(`type`,`text`),this.$text.setAttribute(`spellcheck`,`false`),this.$text.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=Sx(this.initialValue),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener(`input`,()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$text.addEventListener(`input`,()=>{let e=vx(this.$text.value);e&&this._setValueFromHexString(e)}),this.$text.addEventListener(`focus`,()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener(`blur`,()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){let t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}},wx=class extends gx{constructor(e,t,n){super(e,t,n,`lil-function`),this.$button=document.createElement(`button`),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener(`click`,e=>{e.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$disable=this.$button}},Tx=class extends gx{constructor(e,t,n,r,i,a){super(e,t,n,`lil-number`),this._initInput(),this.min(r),this.max(i);let o=a!==void 0;this.step(o?a:this._getImplicitStep(),o),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){let e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+`%`}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),window.matchMedia(`(pointer: coarse)`).matches&&(this.$input.setAttribute(`type`,`number`),this.$input.setAttribute(`step`,`any`)),this.$widget.appendChild(this.$input),this.$disable=this.$input;let e=()=>{let e=parseFloat(this.$input.value);isNaN(e)||(this._stepExplicit&&(e=this._snap(e)),this.setValue(this._clamp(e)))},t=e=>{let t=parseFloat(this.$input.value);isNaN(t)||(this._snapClampSetValue(t+e),this.$input.value=this.getValue())},n=e=>{e.key===`Enter`&&this.$input.blur(),e.code===`ArrowUp`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e))),e.code===`ArrowDown`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e)*-1))},r=e=>{this._inputFocused&&(e.preventDefault(),t(this._step*this._normalizeMouseWheel(e)))},i=!1,a,o,s,c,l,u=e=>{a=e.clientX,o=s=e.clientY,i=!0,c=this.getValue(),l=0,window.addEventListener(`mousemove`,d),window.addEventListener(`mouseup`,f)},d=e=>{if(i){let t=e.clientX-a,n=e.clientY-o;Math.abs(n)>5?(e.preventDefault(),this.$input.blur(),i=!1,this._setDraggingStyle(!0,`vertical`)):Math.abs(t)>5&&f()}if(!i){let t=e.clientY-s;l-=t*this._step*this._arrowKeyMultiplier(e),c+l>this._max?l=this._max-c:c+l<this._min&&(l=this._min-c),this._snapClampSetValue(c+l)}s=e.clientY},f=()=>{this._setDraggingStyle(!1,`vertical`),this._callOnFinishChange(),window.removeEventListener(`mousemove`,d),window.removeEventListener(`mouseup`,f)};this.$input.addEventListener(`input`,e),this.$input.addEventListener(`keydown`,n),this.$input.addEventListener(`wheel`,r,{passive:!1}),this.$input.addEventListener(`mousedown`,u),this.$input.addEventListener(`focus`,()=>{this._inputFocused=!0}),this.$input.addEventListener(`blur`,()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()})}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement(`div`),this.$slider.classList.add(`lil-slider`),this.$fill=document.createElement(`div`),this.$fill.classList.add(`lil-fill`),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add(`lil-has-slider`);let e=(e,t,n,r,i)=>(e-t)/(n-t)*(i-r)+r,t=t=>{let n=this.$slider.getBoundingClientRect(),r=e(t,n.left,n.right,this._min,this._max);this._snapClampSetValue(r)},n=e=>{this._setDraggingStyle(!0),t(e.clientX),window.addEventListener(`mousemove`,r),window.addEventListener(`mouseup`,i)},r=e=>{t(e.clientX)},i=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`mousemove`,r),window.removeEventListener(`mouseup`,i)},a=!1,o,s,c=e=>{e.preventDefault(),this._setDraggingStyle(!0),t(e.touches[0].clientX),a=!1},l=e=>{e.touches.length>1||(this._hasScrollBar?(o=e.touches[0].clientX,s=e.touches[0].clientY,a=!0):c(e),window.addEventListener(`touchmove`,u,{passive:!1}),window.addEventListener(`touchend`,d))},u=e=>{if(a){let t=e.touches[0].clientX-o,n=e.touches[0].clientY-s;Math.abs(t)>Math.abs(n)?c(e):(window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d))}else e.preventDefault(),t(e.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d)},f=this._callOnFinishChange.bind(this),p;this.$slider.addEventListener(`mousedown`,n),this.$slider.addEventListener(`touchstart`,l,{passive:!1}),this.$slider.addEventListener(`wheel`,e=>{if(Math.abs(e.deltaX)<Math.abs(e.deltaY)&&this._hasScrollBar)return;e.preventDefault();let t=this._normalizeMouseWheel(e)*this._step;this._snapClampSetValue(this.getValue()+t),this.$input.value=this.getValue(),clearTimeout(p),p=setTimeout(f,400)},{passive:!1})}_setDraggingStyle(e,t=`horizontal`){this.$slider&&this.$slider.classList.toggle(`lil-active`,e),document.body.classList.toggle(`lil-dragging`,e),document.body.classList.toggle(`lil-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15))}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){let e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}},Ex=class extends gx{constructor(e,t,n,r){super(e,t,n,`lil-option`),this.$select=document.createElement(`select`),this.$select.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$select.addEventListener(`change`,()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener(`focus`,()=>{this.$display.classList.add(`lil-focus`)}),this.$select.addEventListener(`blur`,()=>{this.$display.classList.remove(`lil-focus`)}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(r)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(e=>{let t=document.createElement(`option`);t.textContent=e,this.$select.appendChild(t)}),this.updateDisplay(),this}updateDisplay(){let e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}},e5=class extends gx{constructor(e,t,n){super(e,t,n,`lil-string`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`spellcheck`,`false`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$input.addEventListener(`input`,()=>{this.setValue(this.$input.value)}),this.$input.addEventListener(`keydown`,e=>{e.code===`Enter`&&this.$input.blur()}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}},t5=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.lil-root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.lil-root > .lil-children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.lil-auto-place, .lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-controller.lil-disabled {
  opacity: 0.5;
}
.lil-controller.lil-disabled, .lil-controller.lil-disabled * {
  pointer-events: none !important;
}
.lil-controller > .lil-name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-controller .lil-widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-controller.lil-string input {
  color: var(--string-color);
}
.lil-controller.lil-boolean {
  cursor: pointer;
}
.lil-controller.lil-color .lil-display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-controller.lil-color .lil-display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-controller.lil-color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-controller.lil-color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-controller.lil-option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-controller.lil-option .lil-display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-display.lil-focus {
    background: var(--focus-color);
  }
}
.lil-controller.lil-option .lil-display.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-option .lil-display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-controller.lil-option .lil-widget,
.lil-controller.lil-option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-widget:hover .lil-display {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number input {
  color: var(--number-color);
}
.lil-controller.lil-number.lil-has-slider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-controller.lil-number .lil-slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-controller.lil-number .lil-slider:hover {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number .lil-slider.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-number .lil-slider.lil-active .lil-fill {
  opacity: 0.95;
}
.lil-controller.lil-number .lil-fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-dragging * {
  cursor: ew-resize !important;
}
.lil-dragging.lil-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .lil-title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .lil-title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .lil-title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-dragging) .lil-gui .lil-title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .lil-title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.lil-root > .lil-title:focus {
  text-decoration: none !important;
}
.lil-gui.lil-closed > .lil-title:before {
  content: "▸";
}
.lil-gui.lil-closed > .lil-children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.lil-closed:not(.lil-transition) > .lil-children {
  display: none;
}
.lil-gui.lil-transition > .lil-children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .lil-children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {
  border-bottom-color: transparent;
}
.lil-gui + .lil-controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .lil-title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .lil-children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .lil-controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .lil-controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .lil-controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .lil-controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .lil-controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=") format("woff2");
}`;function n5(e){let t=document.createElement(`style`);t.innerHTML=e;let n=document.querySelector(`head link[rel=stylesheet], head style`);n?document.head.insertBefore(t,n):document.head.appendChild(t)}var r5=!1,i5=class e{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:r,title:i=`Controls`,closeFolders:a=!1,injectStyles:o=!0,touchStyles:s=!0}={}){this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement(`div`),this.domElement.classList.add(`lil-gui`),this.$title=document.createElement(`button`),this.$title.classList.add(`lil-title`),this.$title.setAttribute(`aria-expanded`,!0),this.$title.addEventListener(`click`,()=>this.openAnimated(this._closed)),this.$title.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$children=document.createElement(`div`),this.$children.classList.add(`lil-children`),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(i),this.parent?(this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement)):(this.domElement.classList.add(`lil-root`),s&&this.domElement.classList.add(`lil-allow-touch-styles`),!r5&&o&&(n5(t5),r5=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add(`lil-auto-place`,`autoPlace`),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty(`--width`,r+`px`),this._closeFolders=a)}add(e,t,n,r,i){if(Object(n)===n)return new Ex(this,e,t,n);let a=e[t];switch(typeof a){case`number`:return new Tx(this,e,t,n,r,i);case`boolean`:return new _x(this,e,t);case`string`:return new e5(this,e,t);case`function`:return new wx(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,a)}addColor(e,t,n=1){return new Cx(this,e,t,n)}addFolder(t){let n=new e({parent:this,title:t});return this.root._closeFolders&&n.close(),n}load(e,t=!0){return e.controllers&&this.controllers.forEach(t=>{t instanceof wx||t._name in e.controllers&&t.load(e.controllers[t._name])}),t&&e.folders&&this.folders.forEach(t=>{t._title in e.folders&&t.load(e.folders[t._title])}),this}save(e=!0){let t={controllers:{},folders:{}};return this.controllers.forEach(e=>{if(!(e instanceof wx)){if(e._name in t.controllers)throw Error(`Cannot save GUI with duplicate property "${e._name}"`);t.controllers[e._name]=e.save()}}),e&&this.folders.forEach(e=>{if(e._title in t.folders)throw Error(`Cannot save GUI with duplicate folder "${e._title}"`);t.folders[e._title]=e.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),this.domElement.classList.toggle(`lil-closed`,this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),requestAnimationFrame(()=>{let t=this.$children.clientHeight;this.$children.style.height=t+`px`,this.domElement.classList.add(`lil-transition`);let n=e=>{e.target===this.$children&&(this.$children.style.height=``,this.domElement.classList.remove(`lil-transition`),this.$children.removeEventListener(`transitionend`,n))};this.$children.addEventListener(`transitionend`,n);let r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle(`lil-closed`,!e),requestAnimationFrame(()=>{this.$children.style.height=r+`px`})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(e=>e.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}},a5={runSpeed:11,accel:48,friction:55,airAccel:24,turnSpeed:13,gravity:32,fallGravity:40,maxFall:22,jumpSpeed:14,jumpCut:.45,secondJump:1.1,tripleJump:1.32,doubleJump:!0,doubleJumpSpeed:12,flutter:!0,flutterTime:.7,flutterLift:1.8,wallSlideSpeed:4,wallJumpOut:10,wallJumpUp:14.5,longJumpSpeed:17,longJumpUp:10.5,backflipUp:18.5,cameraDistance:12,cameraFollow:1.6,lookSensitivity:1,invertY:!1,jellyBounce:21,jellyHigh:25,pixelSize:2.5,sparkSeconds:10,snapPoints:15,snipsPoints:40,orderPoints:20,aimHelp:.45,aimSpeed:.7,thiefSpeed:12.5,thiefBreath:8,thiefDodge:.15,thiefRest:1.8},o5=`little-tank.tuning`,Y={...a5};try{Object.assign(Y,JSON.parse(localStorage.getItem(o5)||`{}`))}catch{}var s5=class{points;constructor(e,t,n){let r=Math.round(e*8),i=tx(n),a=[],o=[];for(let n=0;n<r;n++){let n=i()*6.283,r=i()<.72,s=Math.sqrt(i())*t*(r?1:.7);a.push(Math.sin(n)*s,e+(i()-.35)*1.6,Math.cos(n)*s),o.push(i(),r?.07+i()*.12:.24+i()*.24,r?6.5+i()*3:4.5+i()*2,i()*6.283)}let s=new So;s.setAttribute(`position`,new so(a,3)),s.setAttribute(`look`,new so(o,4)),this.points=new pl(s,new Sf({transparent:!0,depthWrite:!1,uniforms:{uTime:ex,uPower:{value:0},uTall:{value:400},uHeight:{value:e}},vertexShader:`attribute vec4 look; uniform float uTime, uPower, uTall, uHeight; varying float vPop; varying float vBig;
        void main() {
          float way = fract(look.x + uTime * look.z / position.y), y = way * position.y; vec3 p = vec3(position.x, y, position.z);
          p.x += sin(uTime * 2.6 + look.w + y * .7) * .16; p.z += cos(uTime * 2.1 + look.w + y * .6) * .16;
          p.xz *= .45 + .55 * smoothstep(0., 3.5, y); // leaves the stone narrow, then spreads
          float left = position.y - y; vPop = 1. - smoothstep(0., .45, left); vBig = step(.2, look.y);
          float size = look.y * (.55 + .45 * smoothstep(0., uHeight * .6, y)) * (1. + vPop * .7) * smoothstep(0., .5, y) * step(y, uPower * (uHeight + 2.));
          vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = size * 2. * projectionMatrix[1][1] * uTall * .5 / max(.1, -mv.z);
          if (size <= 0.) gl_Position = vec4(2., 2., 2., 1.);
        }`,fragmentShader:`varying float vPop, vBig;
        void main() {
          vec2 p = (gl_PointCoord - .5) * 2.; float d = length(p); if (d > 1.) discard;
          float rim = smoothstep(.66, .8, d), shine = step(length(p - vec2(-.36, -.38)), .2) + step(length(p - vec2(.42, .44)), .1);
          if (vPop > .02) { if (d < .7 + vPop * .2 || sin(atan(p.y, p.x) * 6.) < vPop * 2. - 1.) discard; gl_FragColor = vec4(1., 1., 1., .9); return; } // breaks into a ring of dashes
          vec3 c = mix(vec3(.35, .8, .95), vec3(.85, 1., 1.), rim); float a = mix(.1 + .1 * (p.y * .5 + .5), .85, rim);
          if (vBig < .5) a = max(a, .45); gl_FragColor = vec4(mix(c, vec3(1.3), min(1., shine)), max(a, min(1., shine) * .95));
        }`})),this.points.frustumCulled=!1,this.points.renderOrder=5}update(e){this.points.visible=e>0;let t=this.points.material.uniforms;t.uPower.value=e,t.uTall.value=innerHeight/Y.pixelSize}},c5=32,l5=20,u5=50,d5={x0:-6,x1:15,z0:-14,z1:2,y:10},f5={x:-2,z:-10,r:3.3,y:26},p5={x:10.5,z:-10,r:3.8,y:36},m5=(e,t)=>{let n=Math.min(1,(31-Math.abs(e))/5,(19-Math.abs(t))/5);return .2+Math.max(0,n)*(.35+.4*Math.sin(e*.3)*Math.cos(t*.24))},h5=class extends E8{waterY=44;spawn=new B(-22,2.5,9.5);spawnYaw=1.75;hose=new T8(new B(-22,2.4,19),new B(0,0,-1),8377434);deepHose=new T8(new B(-13,2.4,19),new B(0,0,-1),0xffc93c);colors={sky:new H(0xdcf6ff),ground:new H(8026280),sun:new H(0xfff0dc),fog:new H(5226712),back:new H(5916244)};bubbles=[new B(27,.5,-15),new B(-28,.5,3)];flintTop=new B(p5.x,p5.y,p5.z);flintDown=new B(4.5,0,9);taps=[];columns=[{x:-9.6,z:-4,y:.3,top:13.5},{x:-2,z:-3.6,y:d5.y,top:30.5},{x:p5.x,z:-3,y:d5.y,top:40.5}].map(e=>({...e,power:0,stream:null}));clock=0;v=new B;constructor(){super();let{solids:e,leafs:t}=this,n=(e,t,n,r,i,a)=>new bl(t-e,r-n,a-i).translate((e+t)/2,(n+r)/2,(i+a)/2),r=J(0xf0a3b8),i=J(0xdc7f9d),a=J(0xf7cdb8),o=J(8084694),s=J(4928870),c=J(0xc98a55),l=new uf(63.8,39.8,34,22).rotateX(-Math.PI/2),u=l.attributes.position,d=tx(12);for(let e=0;e<u.count;e++){let t=u.getX(e),n=u.getZ(e);Math.abs(t)<31&&Math.abs(n)<19&&(t+=(d()-.5)*.8,n+=(d()-.5)*.8,u.setX(e,t),u.setZ(e,n)),u.setY(e,m5(t,n))}this.mesh(l,J(8363248),e).castShadow=!1,this.mesh(n(-31.9,31.9,-1.4,.2,-19.9,19.9),J(5928143,{fog:!1})).castShadow=!1,this.mesh(n(-31.9,31.9,-3.3,-1.4,-19.9,19.9),J(3095160,{fog:!1})).castShadow=!1;let f=n(-32,c5,-3.5,u5,-20,l5);e.push(f),this.mesh(n(d5.x0,d5.x1,-1,d5.y,d5.z0,d5.z1),r,e),this.mesh(n(d5.x0-.35,d5.x1+.35,8.4,9.2,d5.z0-.35,d5.z1+.35),i);let p=(t,r,a,o=1.3)=>this.mesh(n(t-o/2,t+o/2,a,a+1,r-o/2,r+o/2),i,e);for(let e=-2.6;e<13;e+=3.4)p(e,d5.z1-.65,d5.y);for(let e=-12.5;e<1;e+=3.4)p(d5.x1-.65,e,d5.y);for(let t of[d5.x0,d5.x1])this.mesh(new G(2,2.2,13,8).translate(t,5.5,d5.z1),a,e),this.mesh(new Sl(2.7,4.4,8).translate(t,14.2,d5.z1),o,e);for(let t of[f5,p5]){this.mesh(new G(t.r,t.r,t.y-8,10).translate(t.x,(t.y+8)/2,t.z),t===f5?a:r,e),this.mesh(new G(t.r+.3,t.r+.3,.8,10).translate(t.x,t.y-1.6,t.z),i);for(let e of[2.3,3.14,3.98])p(t.x+Math.sin(e)*(t.r-.7),t.z+Math.cos(e)*(t.r-.7),t.y,1.1);for(let e=14;e<t.y-4;e+=6)for(let n of[-.75,.75]){let r=this.mesh(new bl(.9,1.8,.3),s);r.position.set(t.x+Math.sin(n)*t.r*.97,e,t.z+Math.cos(n)*t.r*.97),r.rotation.y=n}}this.mesh(n(2,7,.3,5,d5.z1-.1,d5.z1+.15),s),this.mesh(new G(2.5,2.5,.25,10).rotateX(Math.PI/2).translate(4.5,5,d5.z1+.02),s);for(let e of[-2.5,11.5])this.mesh(n(e-.6,e+.6,4.5,7,d5.z1-.1,d5.z1+.12),s);this.mesh(new G(.09,.09,6,5).translate(p5.x,p5.y+3,p5.z-3),c),this.mesh(new Sl(.9,2.6,3).rotateZ(-Math.PI/2).translate(p5.x+1.35,p5.y+5.1,p5.z-3),J(0xffd84a)),this.mesh(n(1.25,2.25,9.5,18,-13,-7),a,e),this.mesh(n(6.25,7.25,9.5,18,-13,-7),a,e),this.mesh(n(2.25,6.25,9.5,18,-13.6,-13),i,e),this.mesh(n(2.25,6.25,16.6,18,-13,-10.2),i,e);let m=(t,r,i,a,o,s)=>{let c=J(s);this.mesh(n(t-i/2,t+i/2,-.5,o,r-a/2,r+a/2),c,e);for(let e of[-1,1])for(let n of[-1,1])this.mesh(new G(.62,.62,.3,8).translate(t+e*i/4,o+.15,r+n*a/4),c)};m(-17,0,6,4.5,2.8,0xffc93c),m(-24,-5,6,6,5.6,0xf2654b),m(22,9,6,4,2.4,5882730),m(24,3,4,4,4.8,0xffc93c);for(let[e,n,r]of[[-10.7,26.6,-7.5],[-18,27.6,-12]])this.mesh(new G(2.5,2.1,1,9).translate(e,n-.5,r),c,t),this.mesh(new G(.04,.04,this.waterY-n,3).translate(e,(this.waterY+n)/2,r),a);for(let[e,n,r]of[[-16,12.5,4],[23,28,2]])this.seeThrough.add(this.mesh(new G(2.6,2.2,1,9).translate(e,n-.5,r),J(0xc98a55),t)),this.mesh(new G(.04,.04,this.waterY-n,3).translate(e,(this.waterY+n)/2,r),a);let h=J(5002864);this.mesh(n(-31.9,-25,21,28,-14,-6),h,e),this.mesh(n(-31.9,-30.8,28,u5,-11,-9),h);for(let e=22.2;e<27;e+=1.2)this.mesh(n(-25.1,-24.85,e,e+.5,-13,-7),s);e.push(this.hose.geometry,this.deepHose.geometry),this.group.add(this.hose.group,this.deepHose.group),this.bake(),this.addTaps(),this.boxWater(f,c5,l5,u5,1409968,9302250),this.decorate()}get on(){return this.taps.filter(e=>e.on).length}addTaps(){let e=J(0x9aa6b8),t=new U({color:0xffe23a,fog:!1});for(let[n,r,i]of[[-24,9,-5],[4.25,22,-12],[-28.6,32,-10]]){let a=new V;a.position.set(n,this.groundBelow(this.v.set(n,r,i),12)?.y??0,i),this.group.add(a);let o=J(0xff4d3d,{emissive:5902088}),s=(e,t,n,r=0)=>{let i=new W(e,t);return i.position.y=r,i.castShadow=!0,n.add(i),i};s(new G(.28,.36,1.5,7),e,a,.75),s(new G(.5,.5,.3,7),e,a,.15);let c=new V;c.position.y=1.6,a.add(c),s(new pf(.75,.14,5,8).rotateX(Math.PI/2),o,c);for(let e=0;e<2;e++)s(new bl(1.4,.12,.18),o,c).rotation.y=e*Math.PI/2;let l=s(new Sl(.35,.7,4).rotateX(Math.PI),t,a,3.3);l.castShadow=!1,this.taps.push({at:a.position.clone().setY(a.position.y+1.2),on:!1,spin:0,wheel:c,paint:o,arrow:l})}let n=J(4157368),r=J(7316192);this.columns.forEach((e,t)=>{e.stream=new s5(e.top-e.y,1.75,40+t),e.stream.points.position.set(e.x,e.y+.3,e.z),this.group.add(e.stream.points),this.mesh(new G(.85,1.15,.4,9).translate(e.x,e.y+.15,e.z),n);for(let t=0;t<7;t++){let n=t*.9,i=t?.58:0;this.mesh(new K(.17,0).translate(e.x+Math.sin(n)*i,e.y+.36,e.z+Math.cos(n)*i),r)}})}decorate(){let e=tx(5),t=new pr,n=new _n,r=new Cr,i=new B,a=new B,o=(o,s,c,l,u,d,f)=>{let p=new tl(o,s,c),m=0,h=0;for(;m<c&&h++<c*20;){let o=l?.[Math.floor(e()*l.length)],s=o?o[0]+(e()-.5)*5:(e()-.5)*61,c=o?o[1]+(e()-.5)*5:(e()-.5)*37;if(Math.abs(s)>31||Math.abs(c)>19)continue;let h=this.groundBelow(i.set(s,30,c),40);if(!h||h.y>1.3)continue;let g=u();p.setMatrixAt(m,t.compose(i.set(s,h.y-.05,c),n.setFromEuler(r.set((e()-.5)*f,e()*6.3,(e()-.5)*f)),a.set(g,g,g))),p.setColorAt(m,new H(d[Math.floor(e()*d.length)])),m++}p.count=m,p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,this.group.add(p)};o(new K(.3,0),J(0xffffff),260,null,()=>.4+e()*.8,[0xffffff,0xff9ec0,6283472,0xffe07a,0xb49cff],6);let s=e=>{let t=new So;return t.setAttribute(`position`,new so(e,3)),t.computeVertexNormals(),t},c=[];for(let e=0;e<7;e++){let t=e*.9,n=1.6+e%3*.7,r=Math.sin(t)*.9,i=Math.cos(t)*.9,a=.22;c.push(-.22,0,0,a,0,0,r*1.3,n,i*1.3,0,0,-.22,0,0,a,r*1.3,n,i*1.3)}o(s(c),J(0xffffff,{side:2}),46,[[26,-12],[-28,-15],[29,15],[29,-5]],()=>.7+e()*.9,[0xff7a59,0xffa23c,0xff5f9a],.3);let l=[];for(let e=0;e<18;e+=1.5){let t=Math.sin(e*.5)*.3,n=Math.sin((e+1.5)*.5)*.3,r=.5*(1-e/20),i=.5*(1-(e+1.5)/20);l.push(t-r,e,0,t+r,e,0,n+i,e+1.5,0,t-r,e,0,n+i,e+1.5,0,n-i,e+1.5,0)}o(s(l),nx(J(0xffffff,{side:2,emissive:801320}),.03),34,[[30,-17],[-28,14],[-21,-17],[30,-3]],()=>.6+e()*.8,[3124858,4835722,2330484],.05)}turnOff(e){let t=this.taps[e],n=this.columns[e];t.on=!1,t.spin=0,t.paint.color.set(0xff4d3d),t.paint.emissive.set(5902088),t.arrow.visible=!0,n.power=0,n.stream.update(0)}touch(e){let t=this.taps.findIndex(t=>!t.on&&t.at.distanceToSquared(e)<5.3);return t>=0&&this.turnOn(t),t}turnOn(e,t=!1){let n=this.taps[e];n.on=!0,n.paint.color.set(4972720),n.paint.emissive.set(809536),n.arrow.visible=!1,t?this.columns[e].power=1:n.spin=14}lift(e){for(let t of this.columns)if(t.power>.6&&Math.hypot(e.x-t.x,e.z-t.z)<2&&e.y>t.y-1.5&&e.y<t.top+.5)return t;return null}update(e){this.clock+=e,this.taps.forEach((t,n)=>{t.wheel.rotation.y+=t.spin*e,t.spin*=Math.exp(-1.6*e),t.arrow.position.y=3.3+Math.sin(this.clock*4+n)*.2,t.arrow.rotation.y=this.clock*2}),this.columns.forEach((t,n)=>{this.taps[n].on&&(t.power=Math.min(1,t.power+e*.8)),t.stream.update(t.power)})}},g5=(e,t,n,r,i,a)=>(o,s)=>s.set(e+Math.sin(o)*r,t+Math.sin(o*2+1)*a,n+Math.cos(o)*i),_5=class{group=new V;a=new B;b=new B;o=new hi;schools=[];ray;rest;round=g5(33,21,0,24,28.5,3);constructor(){let e=new So;e.setAttribute(`position`,new so([0,0,.9,.22,0,.15,0,.42,.1,0,0,.9,0,.42,.1,-.22,0,.15,0,0,.9,0,-.36,.1,.22,0,.15,0,0,.9,-.22,0,.15,0,-.36,.1,.22,0,.15,0,0,-.7,0,.42,.1,-.22,0,.15,0,.42,.1,0,0,-.7,.22,0,.15,0,-.36,.1,0,0,-.7,-.22,0,.15,0,0,-.7,0,-.36,.1,0,0,-.55,0,.42,-1.15,0,-.38,-1.15],3)),e.computeVertexNormals();let t=tx(19),n=(n,r,i,a,o,s)=>{let c=new tl(e,new wf({flatShading:!0,side:2,emissive:2236962}),n),l=Array.from({length:n},(e,n)=>(c.setColorAt(n,new H(a[n%a.length])),{late:t()*.32,off:new B((t()-.5)*s,(t()-.5)*s*.6,(t()-.5)*s),size:o*(.75+t()*.5)}));c.frustumCulled=!1,this.group.add(c),this.schools.push({mesh:c,path:r,pace:i,fish:l})};n(22,g5(-18,50,2,30,19,1.5),.16,[0xff8a3c,0xffffff,0xff8a3c],.9,5),n(16,g5(-42,47,-4,11,13,1),-.24,[0xffe04a,4901119],.7,4),n(26,g5(-22,17,0,32,10,3),-.12,[0x9ad0ff,0xc8b8ff],.9,6),n(18,g5(40,34,2,14,22,4),.2,[0xff9ab8,0xffd0a0],1,5);let r=[0,0,3.4,5,0,-.4,0,.7,.2,0,0,3.4,0,.7,.2,-5,0,-.4,5,0,-.4,0,0,-2.6,0,.7,.2,-5,0,-.4,0,.7,.2,0,0,-2.6,0,0,3.4,0,-.4,0,5,0,-.4,0,0,3.4,-5,0,-.4,0,-.4,0,5,0,-.4,0,-.4,0,0,0,-2.6,-5,0,-.4,0,0,-2.6,0,-.4,0,-.14,0,-2.4,.14,0,-2.4,0,0,-7];this.rest=new Float32Array(r);let i=new So;i.setAttribute(`position`,new so(r,3)),i.computeVertexNormals(),this.ray=new W(i,new wf({color:6258648,emissive:1055808,flatShading:!0,side:2})),this.ray.castShadow=!0,this.ray.frustumCulled=!1,this.group.add(this.ray)}aim(e,t,n){e(t,this.a),e(t+.02*n,this.b),this.o.position.copy(this.a),this.o.lookAt(this.b)}update(e){let t=this.o;for(let n of this.schools)n.fish.forEach((r,i)=>{this.aim(n.path,e*n.pace-r.late*Math.sign(n.pace),Math.sign(n.pace)),t.position.add(r.off),t.position.y+=Math.sin(e*1.3+i)*.3,t.rotateY(Math.sin(e*9+i*1.3)*.18),t.scale.setScalar(r.size),t.updateMatrix(),n.mesh.setMatrixAt(i,t.matrix)}),n.mesh.instanceMatrix.needsUpdate=!0;this.aim(this.round,e*.16,1),this.ray.position.copy(t.position),this.ray.quaternion.copy(t.quaternion);let n=this.ray.geometry.attributes.position;for(let t=0;t<n.count;t++){let r=this.rest[t*3];n.setY(t,this.rest[t*3+1]+Math.abs(r)*.32*Math.sin(e*1.9-Math.abs(r)*.2))}n.needsUpdate=!0}},v5=0xd4dee0,y5=0xfffff0,b5=[[-3.62,.5,-3.42,.5],[-3.62,1.35,-3.41,1.35],[-3.55,1.95,-3.36,1.95],[-3.46,2.08,-3.28,2.08],[-3.43,2.14,-3.25,2.13],[-3.02,2.98,-2.92,2.86],[-2.98,3.04,-2.88,2.9],[-2.85,3.14,-2.8,2.96],[-2.6,3.17,-2.58,3],[-1.2,3.25,-1.2,3.05],[-.2,3.19,-.25,3],[.42,3.15,.2,2.98],[.6,3.08,.38,2.92],[.66,3.05,.43,2.9],[1.6,2.575,1.2,2.5],[2.42,2.16,1.92,2.13],[2.5,2.11,1.99,2.08],[3.1,1.91,2.7,1.84],[3.62,1.74,3.2,1.67],[3.74,1.3,3.36,1.3],[3.76,.5,3.38,.5]],x5=[-2.65,2.55],S5=.8,C5={from:8,to:11,t:.87,rows:12,cols:6},w5=(e,t)=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[r,i]=e[n-1],[a,o]=e[n];return a===r?o:i+(o-i)*(t-r)/(a-r)}return e[e.length-1][1]},T5=(e,t)=>w5([[-3.45,1.55],[-2.6,1.8],[2,1.8],[3.38,1.5]],e)*w5([[.4,.93],[1.35,1],[2.1,.93],[3,.73],[3.3,.68]],t),E5=b5.map(e=>[e[2],e[3]]),e7=e=>w5(E5,e),t7=(e,t)=>{let n=Math.min(b5.length-2,Math.floor(e)),r=e-n,[i,a,o,s]=b5[n].map((e,t)=>e+(b5[n+1][t]-e)*r);return new B(T5(o,s)*t,a+(s-a)*Math.abs(t)**3,i+(o-i)*t*t)},n7=[{lo:[[-.72,2.17],[1.64,2.11]],hi:[[-.72,2.87],[.15,2.87],[1.64,2.13]]},{lo:[[-2.86,2.3],[-2.7,2.2],[-1.1,2.19]],hi:[[-2.86,2.4],[-2.45,2.87],[-1.1,2.87]]}],r7=class{root=new V;running=!1;dent=0;body=new V;glow=new U({color:v5,side:2});clock=0;canvas=new So;sag=-1;solid;roof=3.22;constructor(e){e.decompose(this.root.position,this.root.quaternion,this.root.scale),this.root.add(this.body);let t=J(827266,{emissive:275498,side:2}),n=J(4146255,{emissive:658448,side:2}),r=J(2106155,{side:2}),i=J(6122118,{emissive:1053724}),a=J(2368554),o=J(0xdfe6ea,{emissive:3817540}),s=J(0xa8dce4,{emissive:1455164,side:2,transparent:!0,opacity:.42,depthWrite:!1}),c=J(0xe02a30,{emissive:5900812,side:2}),l=J(0xff8a1e,{emissive:6959108,side:2}),u=J(0xf4f6f4,{emissive:4868682}),d=new U({color:789520,side:2}),f=new Map,p=e=>{let t=f.get(e);return t||f.set(e,t=[]),t},m=(e,t,n)=>new B(e,t,n),h=(e,t,n,r,i)=>{for(let a of[t,n,r,t,r,i])p(e).push(a.x,a.y,a.z)},g=(e,t,n=0,r=0,i=0,a=0,o=0,s=0)=>{let c=e.index?e.toNonIndexed():e;c.applyMatrix4(new pr().compose(m(n,r,i),new _n().setFromEuler(new Cr(a,o,s)),m(1,1,1)));for(let e of c.attributes.position.array)p(t).push(e)},_=(e,t,n,r,i=r)=>{let a=t.distanceTo(n);if(a<.001)return;let o=new hi;o.position.copy(t).add(n).multiplyScalar(.5),o.lookAt(n),o.updateMatrix();let s=new bl(r,i,a+r*.6).toNonIndexed().applyMatrix4(o.matrix);for(let t of s.attributes.position.array)p(e).push(t)},v=(e,t,n,r=n)=>{for(let i=1;i<t.length;i++)_(e,t[i-1],t[i],n,r)},y=(e,t,n)=>new bl(e,t,n),b=(e,t,n)=>new df(1,6,4,0,Math.PI*2).scale(e,t,n),x=(e,t,n,r=.005)=>m(e*(T5(t,n)+r),n,t),S=[-1,-.95,-.87,-.4,.4,.87,.95,1];for(let e=0;e+1<b5.length;e++)for(let n=0;n+1<S.length;n++){let r=Math.abs(S[n]+S[n+1])/2;e>=C5.from&&e<C5.to&&r<C5.t||h([4,13,14].includes(e)&&r<.87?s:t,t7(e,S[n]),t7(e+1,S[n]),t7(e+1,S[n+1]),t7(e,S[n+1]))}let C=e=>{for(let t of x5)if(Math.abs(e-t)<S5)return .6+Math.sqrt(S5*S5-(e-t)**2)*.95;return .46},w=new Set([-2.6,2]);b5.forEach(e=>w.add(e[2]));for(let e of n7){for(let t of[...e.lo,...e.hi])w.add(t[0]);w.add(e.lo[0][0]-.002),w.add(e.lo[e.lo.length-1][0]+.002)}for(let e of x5){for(let t=0;t<=5;t++)w.add(e-Math.cos(t/5*Math.PI)*S5*.9999);w.add(e-S5-.002),w.add(e+S5+.002)}let T=[...w].filter(e=>e>=-3.42&&e<=3.38).sort((e,t)=>e-t),E=e=>{let t=e7(e),n=Math.min(C(e),t),r=e=>Math.min(t,Math.max(n,e)),i=n7.find(t=>e>=t.lo[0][0]-1e-6&&e<=t.lo[t.lo.length-1][0]+1e-6);return{open:!!i,y:[n,r(1.35),r(1.35),r(i?w5(i.lo,e):2.15),r(i?w5(i.hi,e):2.15),t]}},D=b5.map(e=>[e[2],T5(e[2],e[3])]),O=(e,t,n,r)=>m(e*(r===5||n[r]===n[5]?w5(D,t):T5(t,n[r])),n[r],t);for(let e=0;e+1<T.length;e++){let n=E(T[e]),r=E(T[e+1]);for(let i=0;i<5;i++)for(let a of[-1,1])h(i===3&&n.open&&r.open?s:t,O(a,T[e],n.y,i),O(a,T[e+1],r.y,i),O(a,T[e+1],r.y,i+1),O(a,T[e],n.y,i+1))}let k=(e,t,n)=>{let r=new bu;return e.forEach(([e,t],n)=>n?r.lineTo(e,-t):r.moveTo(e,-t)),r.closePath(),new af(r,{depth:n,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,t,0)},A=e=>[[-1.72-e,3.3],[-1.5-e,3.6+e],[-.7,3.82+e],[.7,3.82+e],[1.5+e,3.6+e],[1.72+e,3.3]],ee=e=>[[-1.78-e,-3.4],[-1.4,-3.76-e],[1.4,-3.76-e],[1.78+e,-3.4]],j=[[.7,3.82],[.84,3.782],[.84,3.64],[1.46,3.47],[1.46,3.611],[1.5,3.6],[1.72,3.3]];g(k(A(0),.96,.17),n),g(k([...j.map(([e,t])=>[-e,t]).reverse(),...j],1.13,.21),n),g(k(A(.05),.46,.5),n),g(k(ee(0),.98,.4),n),g(k(ee(.05),.5,.46),n),g(y(1.35,.1,.06),d,0,1.24,3.82),g(y(1.38,.1,.06),d,0,.8,3.86),g(y(1.38,.1,.06),d,0,.62,3.86);for(let e of[-1,1])g(new G(.11,.11,.08,6),d,e*1.13,.72,3.74,Math.PI/2,0,-e*.26);let te=(e,t,n,r)=>{let i=t.map(([e,t])=>t7(e,n*t).add(m(n*r*.5,r*.4,e>10?r:-r))),a=Array.isArray(e)?e:p(e);for(let e=1;e+1<i.length;e++)for(let t of[i[0],i[e],i[e+1]])a.push(t.x,t.y,t.z)};for(let e of[-1,1]){te(p(this.glow),Array.from({length:8},(e,t)=>[18.96-Math.sin(t/7*Math.PI)*.76,.772-Math.cos(t/7*Math.PI)*.195]),e,.045),h(l,m(e*.85,1.13,3.68),m(e*1.45,1.13,3.515),m(e*1.45,1.31,3.5),m(e*.85,1.31,3.665)),te(c,[[1.05,.72],[1.05,1],[2.2,1],[2.2,.78]],e,.03),te(l,[[1.45,.76],[1.45,.95],[1.75,.95],[1.75,.77]],e,.045),h(c,x(e,-3.42,1.37,.02),x(e,-3.12,1.37,.02),x(e,-3.12,1.85,.02),x(e,-3.34,1.97,.02)),g(b(.05,.17,.1),d,e*T5(-.98,1.9),1.9,-.99),g(b(.05,.06,.06),o,e*T5(-.8,2.02),2.02,-.8),g(y(.05,.1,.2),l,e*T5(1.98,1.42),1.42,1.98),g(b(.23,.15,.17),d,e*1.96,2.25,1.55),_(d,x(e,1.6,2.1),m(e*1.9,2.2,1.55),.13);for(let t of x5)for(let n=0;n<5;n++){let i=(n,r)=>m(e*r,.6+Math.sin(n/5*Math.PI)*S5*.95,t+Math.cos(n/5*Math.PI)*S5);h(r,i(n,1.15),i(n+1,1.15),i(n+1,1.72),i(n,1.72))}for(let t of x5)g(new xl(S5,5,0,Math.PI),r,e*1.16,.6,t,0,Math.PI/2)}g(new G(.15,.15,.05,4).scale(.72,1,1),o,0,1.54,3.71,Math.PI/2-.27),g(y(.95,.24,.05),u,0,1.68,-3.62,.12);let M=document.createElement(`canvas`);M.width=128,M.height=32;let ne=M.getContext(`2d`);ne.fillStyle=`#f6f7f2`,ne.fillRect(0,0,128,32),ne.fillStyle=`#16181c`,ne.font=`bold 25px monospace`,ne.textAlign=`center`,ne.fillText(`RENÉE`,64,26);let N=new gl(M);N.colorSpace=pt;let re=new W(new uf(1.15,.28),new wf({map:N,emissive:3355443}));re.position.set(0,1.02,3.9),this.body.add(re),g(y(1.2,.33,.1),r,0,1.02,3.84);for(let e of[-.42,-.55,-.68]){let t=t7(16.12,e),n=t7(16.72,e);t.y+=.015,n.y+=.015,_(d,t,n,.13,.04)}let ie=e=>(e.y+=.05,e.z+=.03,e);v(d,[ie(t7(15.9,.22)),ie(t7(14.95,.08))],.07),v(d,[ie(t7(15.05,.24)),ie(t7(14.9,-.2)),ie(t7(14.95,-.62))],.05),v(d,[ie(t7(3.6,0)),ie(t7(4.35,.06))].map(e=>e.setZ(e.z-.09)),.06),v(d,[ie(t7(4.3,-.05)),ie(t7(4.35,.5))].map(e=>e.setZ(e.z-.09)),.045),_(d,m(1.56,2.1,1.92),m(1.72,3.9,.95),.026),g(y(3.1,.08,5.9),r,0,.5,0),g(y(2.9,.4,.8),r,0,1.85,1.75),g(new pf(.3,.045,5,10),r,.68,2.1,1.2,-.5);for(let e of[-1,1])g(y(1,.4,1),i,e*.7,1.1,.3),g(y(.95,1.15,.28),i,e*.7,1.75,-.3,-.2),g(b(.27,.2,.12),i,e*.7,2.55,-.47),g(b(.25,.17,.12),i,e*.7,2.35,-2.35);g(y(2.7,.4,.9),i,0,1.1,-1.7),g(y(2.7,1,.28),i,0,1.65,-2.2,-.2);let ae=C5,oe=e=>Array.from({length:ae.to-ae.from+1},(t,n)=>t7(ae.from+n,e).add(m(0,.03,0)));for(let e of[-1,1])v(d,oe(e*ae.t),.08);for(let[e,t]of[[ae.to,.11],[ae.from,.13],[ae.from-.35,.11],[ae.from-.65,.09]])v(d,[-.87,-.4,.4,.87].map(t=>t7(e,t).add(m(0,.04,0))),t,.1);this.canvas.setAttribute(`position`,new io(new Float32Array(ae.rows*ae.cols*18),3)),this.stretch(.12);let se=new W(this.canvas,J(3422275,{emissive:658192,side:2}));se.frustumCulled=!1,se.castShadow=se.receiveShadow=!0,this.body.add(se);for(let[e,t]of f){let n=new So;n.setAttribute(`position`,new so(t,3)),n.computeVertexNormals();let r=new W(n,e);r.castShadow=e!==s,r.receiveShadow=!0,this.body.add(r)}let ce=()=>{let e=new cf([[0,-.21],[.45,-.21],[.67,-.21],[.67,.21],[.45,.21],[0,.21]].map(e=>new z(e[0],e[1])),12).toNonIndexed().rotateZ(Math.PI/2),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getY(e),r=Math.hypot(n,t.getZ(e))>.5?Math.max(0,-n-.2)/.46:0;t.setXYZ(e,t.getX(e)*(1+r*.5),Math.max(n,-.5),t.getZ(e)*(1+r*.4))}return e.computeVertexNormals(),e};for(let e of[-1,1])for(let t of x5){let n=e>0&&t<0,r=new V,i=(e,t)=>{let n=new W(e,t);n.castShadow=n.receiveShadow=!0,r.add(n)};r.position.set(e*1.52,n?.52:.62,t),this.root.add(r),i(n?ce():new G(.66,.66,.42,9).rotateZ(Math.PI/2),a),i(new G(.43,.43,.47,7).rotateZ(Math.PI/2),o),i(new G(.14,.17,.52,5).rotateZ(Math.PI/2),J(0xb4bcc4,{emissive:2764852}))}let le=(e,t)=>{let n=new bu;return e.forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t)),n.closePath(),new af(n,{depth:t*2,bevelEnabled:!1}).translate(0,0,-t).rotateY(-Math.PI/2)},ue=[le([[-3.8,-.4],[3.92,-.4],[3.92,1.3],[3.5,1.62],[3.05,1.92],[2.4,2.14],[-3.45,2.1],[-3.8,1.36]],1.78),le([[-3.45,2],[2.45,2],[2.42,2.14],[.5,3.18],[-2.9,3.18]],1.42)].map(t=>(t.index?t.toNonIndexed():t).applyMatrix4(e).attributes.position.array),de=new Float32Array(ue[0].length+ue[1].length);de.set(ue[0]),de.set(ue[1],ue[0].length),this.solid=new So,this.solid.setAttribute(`position`,new io(de,3))}stretch(e){if(Math.abs(e-this.sag)<1e-4)return;this.sag=e;let{from:t,to:n,t:r,rows:i,cols:a}=C5,o=this.canvas.attributes.position,s=[],c=0;for(let o=0;o<=i;o++){s.push([]);for(let c=0;c<=a;c++){let l=o/i*2-1,u=c/a*2-1,d=t7(t+(n-t)*o/i,u*r);d.y+=.03+(o%2?.03:0)-e*(1-u*u)*(1-l*l),s[o].push(d)}}for(let e=0;e<i;e++)for(let t=0;t<a;t++)for(let[n,r]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let i=s[e+n][t+r];o.setXYZ(c++,i.x,i.y,i.z)}o.needsUpdate=!0,this.canvas.computeVertexNormals()}stop(){this.running=!1,this.dent=0,this.glow.color.setHex(v5),this.glow.fog=!0,this.glow.needsUpdate=!0}start(e=!1){this.running=!0,this.dent=e?0:.6,this.glow.color.setHex(y5),this.glow.fog=!1,this.glow.needsUpdate=!0}update(e){this.clock+=e,this.dent=Math.max(0,this.dent-e*1.5);let t=this.dent*Math.cos((1-this.dent)*15),n=this.running?Math.sin(this.clock*34)*.006:0;this.stretch((this.running?0:.12)+this.dent*.85*Math.sin((1-this.dent)*12)),this.body.scale.set(1+t*.02,1-t*.05+n,1+t*.015),this.body.rotation.z=Math.sin(this.clock*20)*this.dent*.04}},i7=`Thermidor`,a7=[`Ahhh. Do come in. The water is lovely.`,`Yes, it is a tub of water. Under water. People keep pointing that out.`,`Thermidor. Enchanted. It is French. I have never asked what it means.`,`A chef gave me this tub. So generous! He even writes to ask about the temperature.`,`He wanted to know if I like butter. I said I LOVE butter.`],o7=[`Oh! A chef! Is this about the butter?`,`Take your time. I am just getting tender.`],s7=[`There we are. Shoulders under.`,`Do not stay in too long, though. You turn completely red.`,`...Oh. You already have.`],c7=[[`I was blue when I got in, you know.`,`Look at me now. What a tan!`],[`He sent carrots as well. And a lemon.`,`I think it is a spa thing.`],[`The sheriff says I am in hot water.`,`I said yes, Sheriff. That is the whole idea.`],[`Dinner is at eight, apparently. Nobody will tell me what we are having.`,`I do love a surprise.`],[`Some people call me shellfish.`,`I offered you half my tub, did I not?`]],l7=[c7[0],[`The chef has stopped writing. I do hope he is eating well.`,`He seemed so keen on dinner.`],c7[2],[`Dinner was cancelled, you know. I had already warmed up.`,`I had been warming up for DAYS.`],c7[4]],u7=(e,t)=>(t?l7:c7)[e%c7.length],d7={x:48,z:-19,r:3.2,inner:2.75,high:2.1,floor:.5,yaw:-.35},f7=Math.PI*2,p7=1.72,m7=class{root=new V;pos=new B;state=`out`;talking=!1;news=!1;solid;me=new V;head=new V;claws=[];feelers=[];floats=[];tail=new V;shades=new V;marker=new V;water;stream=new s5(1.9,2.1,91);clock=0;yaw=0;v=new B;constructor(e){this.root.position.set(d7.x,e,d7.z),this.root.rotation.y=d7.yaw,this.root.add(this.me,this.marker),this.root.updateMatrixWorld(!0);let t=(e,t,n,r=0,i=0,a=0)=>{let o=new W(e,t);return o.position.set(r,i,a),o.castShadow=o.receiveShadow=!0,n.add(o),o},n=J(0xe8402a,{emissive:4853512}),r=J(0xff9a6e,{emissive:5579796}),i=J(0xb9824e,{side:2,emissive:1970696}),a=J(8146736),o=J(4870248),s=J(0xffffff,{emissive:6710886}),c=new U({color:526346}),l=new cf([[0,-.9],[d7.r,-.9],[d7.r+.12,1],[d7.r,d7.high],[d7.inner,d7.high],[d7.inner,d7.floor],[0,d7.floor]].map(e=>new z(e[0],e[1])),14),u=new bl(2.4,1.9,1.3).translate(0,.15,d7.r+.6);t(l,i,this.root),t(u,a,this.root);for(let e of[.45,1.6])t(new pf(d7.r+.08,.09,4,14).rotateX(Math.PI/2),o,this.root,0,e);for(let e=0;e<14;e++){let n=e/14*f7;t(new bl(.07,2.3,.07),a,this.root,Math.sin(n)*(d7.r+.06),.85,Math.cos(n)*(d7.r+.06))}let d=e=>(e.index?e.toNonIndexed():e).applyMatrix4(this.root.matrixWorld),f=d(l.clone()).attributes.position.array,p=d(u.clone()).attributes.position.array,m=new Float32Array(f.length+p.length);m.set(f),m.set(p,f.length),this.solid=new So,this.solid.setAttribute(`position`,new io(m,3)),this.water=t(new xl(d7.inner,14).rotateX(-Math.PI/2),new U({color:5823704,transparent:!0,opacity:.72,depthWrite:!1,side:2}),this.root,0,p7),this.water.castShadow=this.water.receiveShadow=!1,this.water.renderOrder=4,this.stream.points.position.y=d7.floor,this.root.add(this.stream.points);let h=new cm(0xffb070,8,15);h.position.y=4,this.root.add(h),this.me.position.set(0,d7.floor,-1.3),this.pos.copy(this.me.position).applyMatrix4(this.root.matrixWorld),this.me.add(this.head);let g=new V;g.rotation.x=-.28,this.me.add(g),t(new K(1,1).scale(.8,1.15,.68),n,g,0,1.15);for(let e of[.75,1.15,1.5])t(new bl(.85-Math.abs(e-1.15)*.5,.16,.1),r,g,0,e,.66);this.head.position.set(0,2.1,-.3),t(new K(.72,1).scale(1,.95,.95),n,this.head,0,.3),t(new Sl(.2,.6,4).rotateX(1.2),n,this.head,0,.62,.72);for(let e of[-1,1]){t(new G(.09,.12,.4,5),n,this.head,e*.34,.85,.35),t(new K(.2,1),s,this.head,e*.34,1.08,.38),t(new K(.11,1),c,this.head,e*.34,1.09,.54),t(new bl(.5,.32,.08),c,this.shades,e*.34,0,0);let i=new V;i.position.set(e*.22,.62,.5),i.rotation.set(-.5,0,-e*.55),this.head.add(i),this.feelers.push(i),t(new G(.02,.05,1.9,4).translate(0,.95,0),r,i);let a=new V;a.position.y=1.9,a.rotation.set(-.4,0,-e*.7),i.add(a),t(new G(.008,.02,1.6,4).translate(0,.8,0),r,a);let o=new V;o.position.set(e*.7,1.55,-.1),this.me.add(o),this.claws.push(o);let l=t(new G(.14,.17,1.5,5).rotateZ(Math.PI/2),n,o,e*.7,.08,.1);l.rotation.y=-e*.15;let u=new V;u.position.set(e*1.5,.15,.25),u.rotation.set(.1,e*.45,0),o.add(u),t(new K(.55,0).scale(.8,.6,1.15),n,u,0,0,.35),t(new Sl(.27,1.05,5).rotateX(Math.PI/2),n,u,e*.17,0,1.15).rotation.y=-e*.12,t(new Sl(.17,.85,5).rotateX(Math.PI/2),r,u,-e*.24,.02,1.05).rotation.y=e*.2,e>0&&(t(new G(.24,.15,.5,7),J(0xffc93c,{emissive:6965760}),u,0,.55,.5),t(new G(.02,.02,.7,4),s,u,.08,.95,.5).rotation.z=-.25,t(new Sl(.34,.2,7),J(0xff5f9a,{emissive:5249072}),u,.16,1.22,.5).rotation.z=-.25)}t(new bl(.3,.06,.06),c,this.shades),this.shades.position.set(0,1.1,.56),this.head.add(this.shades);let _=new V;_.position.set(0,.98,-.12),_.rotation.z=.08,this.head.add(_),t(new bl(.8,.16,.6),s,_),t(new bl(.76,.14,.56),J(9428208,{emissive:2771541}),_,0,.15),this.tail.position.set(0,1.27,1.7),this.root.add(this.tail),t(new G(.34,.5,.9,6),n,this.tail,0,.1);for(let e of[-2,-1,0,1,2])t(new K(.42,0).scale(.62,1.15,.28).translate(0,.45,0),e%2?r:n,this.tail,e*.17,.5,0).rotation.z=-e*.42;let v=(e,t,n)=>{e.position.set(t,p7,n),this.root.add(e),this.floats.push(e)},y=J(0xffe24a,{emissive:5917192}),b=J(0xffc21e,{emissive:4862976}),x=J(0xff8a2a,{emissive:4857860}),S=J(5226314,{emissive:1194512});for(let[e,n]of[[-1.5,.7],[1.7,.2]]){let r=new V;t(new G(.4,.4,.1,9),b,r),t(new G(.32,.32,.12,9),y,r),v(r,e,n)}for(let[e,n]of[[1.3,1.5],[-1.1,1.8]]){let r=new V,i=new V;i.rotation.z=1.45,r.add(i),t(new Sl(.17,.9,6),x,i);for(let e of[-.3,.3])t(new Sl(.07,.4,3).rotateX(Math.PI),S,i,e*.3,-.6).rotation.z=e;v(r,e,n)}let C=new U({color:0xffe23a,fog:!1});this.marker.add(new W(new G(.2,.1,.75,5).translate(0,.55,0),C),new W(new K(.13,0),C))}soaking(e){return Math.hypot(e.x-d7.x,e.z-d7.z)<d7.inner&&e.y>this.root.position.y&&e.y<this.root.position.y+1.6}push(e){if(e.y>this.pos.y+3.2||e.y<this.pos.y-2)return;let t=e.x-this.pos.x,n=e.z-this.pos.z,r=Math.hypot(t,n);r<1.3&&r>.001&&(e.x+=t*(1.3-r)/r,e.z+=n*(1.3-r)/r)}update(e,t){this.clock+=e;let n=this.clock,r=this.talking||this.pos.distanceTo(t)<9;this.root.worldToLocal(this.v.copy(t)).sub(this.me.position);let i=r?gn.clamp(Math.atan2(this.v.x,this.v.z),-1.1,1.1):Math.sin(n*.3)*.15;this.yaw+=(i-this.yaw)*(1-Math.exp(-4*e)),this.head.rotation.set(r?.05:-.22+Math.sin(n*.8)*.03,this.yaw,this.talking?Math.sin(n*8)*.06:Math.sin(n*.6)*.04),this.me.position.y=d7.floor+Math.sin(n*1.1)*.06,this.stream.update(1),this.water.position.y=p7+Math.sin(n*2)*.02;let a=r?.42:0;this.shades.position.y+=(1.1+a-this.shades.position.y)*(1-Math.exp(-7*e)),this.claws.forEach((e,t)=>{e.rotation.z=Math.sin(n*.9+t*2)*.04+(this.talking&&!t?-.35+Math.sin(n*7)*.18:0)}),this.feelers.forEach((e,t)=>{e.rotation.x=-.5+Math.sin(n*1.3+t)*.12}),this.tail.rotation.x=-.15+Math.sin(n*1.7)*.18,this.floats.forEach((e,t)=>{e.position.y=this.water.position.y+Math.sin(n*2.2+t*1.8)*.05,e.rotation.y=n*.15*(t%2?1:-1)+t,e.rotation.x=Math.sin(n*1.9+t)*.08}),this.marker.visible=this.news&&!this.talking,this.marker.position.set(0,4.6+Math.sin(n*4)*.15,-1.3)}},h7=60,g7=34,_7=68,v7=48,y7=28,b7=(e,t,n)=>gn.smoothstep(n,e,t),x7={x:-20,z:4,r:9},S7={x:-44,z:33},C7={x:-42,z:2,yaw:.75},w7={x:-23.5,z:4},T7={x:31,z:-14},E7=[[17,5,28.5],[20.5,12.5,24],[18,20,19],[22,27.5,14],[19,34.5,9],[22,42,14.5],[18,49.5,19],[21.5,56,24]];function e9(e,t){let n=Math.atan2(e-x7.x,t-x7.z);return Math.min(13+4.5*Math.sin(t*.13+1)+2*Math.sin(t*.37)-e,Math.hypot(e-x7.x,t-x7.z)-x7.r-Math.sin(n*3)*1.1)}var t9=(e,t)=>40+(1.5*Math.sin(e*.12+.6)*Math.cos(t*.14)+.6*Math.sin(e*.3+t*.21))*b7(9,18,Math.hypot(e-S7.x,t-27))*b7(0,6,e9(e,t)),n9=(e,t)=>t9(e,t)-3-5*b7(0,13,e9(e,t))-1.6*(Math.sin(e*.41+t*.2)+Math.sin(t*.53-e*.17))*b7(2,9,e9(e,t)),r9=(e,t)=>.2+Math.min(1,(h7-Math.abs(e))/7,(g7-Math.abs(t))/7)*(1.5+1.1*Math.sin(e*.13)*Math.cos(t*.17+.5)+.5*Math.sin(e*.29+t*.11)),i9=(e,t)=>{let n=new So;return n.setAttribute(`position`,new so(e,3)),t&&n.setIndex(t),n.computeVertexNormals(),n};function a9(e,t,n,r,i=8){let a=tx(r),o=[],s=[],c=Array.from({length:i},()=>[a()*.45,.88+a()*.24]);for(let[r,s]of n)for(let n=0;n<i;n++){let l=(n+c[n][0])/i*6.2832,u=r*c[n][1]*(.95+a()*.1);o.push(e+Math.sin(l)*u,s,t+Math.cos(l)*u)}let l=n.length;o.push(e,n[l-1][1],t,e,n[0][1],t);for(let e=0;e<l-1;e++)for(let t=0;t<i;t++){let n=e*i+t,r=e*i+(t+1)%i;s.push(n,r,r+i,n,r+i,n+i)}for(let e=0;e<i;e++)s.push((l-1)*i+e,(l-1)*i+(e+1)%i,l*i,(e+1)%i,e,l*i+1);return i9(o,s)}var o9=class extends E8{waterY=62;limit=80;reach=[28,165];spawn=new B(S7.x,42.5,20);spawnYaw=1.9;hose=new T8(new B(S7.x,42.2,S7.z),new B(0,0,-1),0xffc93c);colors={sky:new H(0xe6fbff),ground:new H(9080732),sun:new H(0xfff3da),fog:new H(4832726),back:new H(5916244)};abyss={sky:new H(8828142),ground:new H(2902648),sun:new H(0xb4dcff),fog:new H(1202822)};bubbles=[new B(50,1,-26),new B(-52,1,10),new B(-34,41,-22)];deck=new pr;column={x:w7.x,z:w7.z,y:1.6,top:46.5};stream;lid=new V;clock=0;fish;shafts=[];jellies=[];onJelly=()=>{};v=new B;twingo;lobster;carAt=new pr;constructor(){super();let{solids:e,leafs:t}=this,n=()=>J(7170694,{side:2}),r=J(5659264,{side:2}),i=J(0xf6e2ae,{side:2}),a=J(9412560),o=(e,t,n,r,i,a)=>new bl(e,t,n).translate(r,i,a),s=new uf(119.8,67.8,v7,y7).rotateX(-Math.PI/2),c=s.attributes.position,l=tx(21);for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getZ(e);Math.abs(t)<59&&Math.abs(n)<33&&(t+=(l()-.5)*1.3,n+=(l()-.5)*1.3,c.setX(e,t),c.setZ(e,n)),c.setY(e,r9(t,n))}s.computeVertexNormals(),this.mesh(s,a,e).castShadow=!1,this.mesh(o(119.8,3.5,67.8,0,-1.65,0),J(4872086,{fog:!1})).castShadow=!1;let u=o(120,71.5,68,0,32.25,0);e.push(u),this.shelf(i,n());for(let[t,n,i,a]of[[-46,-20,1.15,3],[-6,-21,1,7],[-47,13,.9,11],[0,19,.85,15]])this.mesh(a9(t,n,[[8*i,-1],[6*i,6],[4.2*i,16],[4.6*i,25],[8*i,36]],a,9),r,e);this.seeThrough.add(this.mesh(a9(T7.x,T7.z,[[8,-1],[6,6],[5,18],[4.6,30],[5.4,40],[4.6,45]],5,9),J(5659264),t),!0);for(let e=0;e<10;e++){let n=-Math.PI/2-(9-e)*.8,r=4.2+e*3.85,i=8.3-Math.min(e,3)*.15,a=T7.x+Math.sin(n)*i,o=T7.z+Math.cos(n)*i;this.seeThrough.add(this.mesh(a9(a,o,[[1.3,r-2.6],[2.8,r-.9],[3,r]],40+e,8),J(e%2?0xe98a7a:0xf0a66a,{side:2}),t))}for(let[t,r,i,a,o,s]of[[-52,-24,9,6.5,5,61],[-44,-27,6.5,4.5,9,62],[-35,-28,5,3.5,13,63],[-6,-26,5,3.6,3.6,64],[-1,22,4.5,3.2,3.2,65],[-26,24,3.6,2.6,2.4,66]]){let c=t9(t,r);this.mesh(a9(t,r,[[i,c-1.5],[i*.95,c+o*.5],[a,c+o]],s),n(),e)}let d=[],f=[],p=tx(8);for(let e=0;e<11;e++){let t=e/10*Math.PI,n=2.1+.9*Math.abs(Math.cos(t))+p()*.35;for(let e=0;e<6;e++){let r=e/6*6.2832,i=8+Math.cos(r)*n;d.push(6+Math.sin(r)*n*.95,38.4+Math.sin(t)*i*1.18,-3+Math.cos(t)*i)}}for(let e=0;e<10;e++)for(let t=0;t<6;t++){let n=e*6+t,r=e*6+(t+1)%6;f.push(n,r,r+6,n,r+6,n+6)}this.mesh(i9(d,f),n(),e),this.ship();let m=J(0xc79060),h=J(9066040),g=new U({color:0xffd76a,fog:!1});for(let t of[-5.4,0,5.4])this.mesh(o(.45,3,.45,3.3,r9(3.3,t)+.2,t),h,e);for(let t of[.65,1.35])this.mesh(new bl(.22,.34,11.6).rotateX(t>1?.02:-.03).translate(3.3,r9(3.3,0)+t,0),m,e);for(let e of[-5.4,5.4])this.mesh(new lf(.34,0).translate(3.3,r9(3.3,e)+2.15,e),g).castShadow=!1;let _=J(0x9a5a34),v=J(0xffce3a,{emissive:6964224}),y=r9(w7.x,w7.z);this.mesh(o(4.4,2,2.8,w7.x,y+.8,w7.z),_,e),this.mesh(o(.5,2.1,2.9,w7.x-1.4,y+.8,w7.z),v),this.mesh(o(.5,2.1,2.9,w7.x+1.4,y+.8,w7.z),v),this.mesh(new K(1.3,0).scale(1.4,.4,.9).translate(w7.x,y+1.85,w7.z),v),this.lid.position.set(w7.x,y+1.8,w7.z-1.4);let b=new W(new G(1.4,1.4,4.4,8,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2).translate(0,0,1.4),J(0xb06a3c,{side:2}));b.castShadow=!0,this.lid.add(b),this.group.add(this.lid),this.stream=new s5(this.column.top-y-1.6,1.75,77),this.stream.points.position.set(w7.x,y+1.6,w7.z),this.group.add(this.stream.points),e.push(this.hose.geometry),this.group.add(this.hose.group),this.bake(),this.twingo=this.park(),this.lobster=new m7(r9(d7.x,d7.z)),this.group.add(this.lobster.root),this.boxWater(u,h7,g7,_7,741262,0x9af4ea),this.decorate(),this.light(),this.fish=new _5,this.group.add(this.fish.group),e.push(this.twingo.solid,this.lobster.solid),this.bake()}park(){let e=Math.sin(C7.yaw),t=Math.cos(C7.yaw),n=(n,r)=>new B(C7.x+e*n+t*r,t9(C7.x+e*n+t*r,C7.z+t*n-e*r),C7.z+t*n-e*r),r=n(2.4,0),i=n(-2.4,0),a=n(0,1.7),o=n(0,-1.7),s=r.clone().sub(i).normalize(),c=a.sub(o).normalize(),l=s.clone().cross(c).normalize();c.crossVectors(l,s),this.carAt.makeBasis(c,l,s).setPosition(r.add(i).multiplyScalar(.5));let u=new r7(this.carAt);return this.group.add(u.root),u}shelf(e,t){let n=[],r=tx(52),i=[],a=[];for(let e=0;e<=y7;e++)for(let t=0;t<=v7;t++){let i=(t/v7*2-1)*59.9+(t&&t<v7?(r()-.5)*1.2:0),a=(e/y7*2-1)*33.9+(e&&e<y7?(r()-.5)*1.2:0);n.push({x:i,z:a,d:e9(i,a)})}let o=(e,t)=>{let n=t9(e.x,e.z),r=t9(t.x,t.z),i=n9(e.x,e.z),o=n9(t.x,t.z);a.push(e.x,n,e.z,t.x,r,t.z,t.x,o,t.z,e.x,n,e.z,t.x,o,t.z,e.x,i,e.z)},s=e=>{let t=[],n=[];for(let r=0;r<3;r++){let i=e[r],a=e[(r+1)%3];if(i.d>0&&t.push(i),i.d>0!=a.d>0){let e=i.d/(i.d-a.d),r={x:i.x+(a.x-i.x)*e,z:i.z+(a.z-i.z)*e,d:0};t.push(r),n.push(r)}}for(let e=2;e<t.length;e++){let n=[t[0],t[e-1],t[e]];for(let e of n)i.push(e.x,t9(e.x,e.z),e.z);for(let e of n)a.push(e.x,n9(e.x,e.z),e.z)}n.length===2&&o(n[0],n[1]);for(let e=0;e<t.length;e++){let n=t[e],r=t[(e+1)%t.length];(Math.abs(n.x)>59.89&&n.x===r.x||Math.abs(n.z)>33.89&&n.z===r.z)&&o(n,r)}};for(let e=0;e<y7;e++)for(let t=0;t<v7;t++){let r=n[e*49+t],i=n[e*49+t+1],a=n[(e+1)*49+t],o=n[(e+1)*49+t+1];(t+e)%2?(s([r,a,i]),s([i,a,o])):(s([r,a,o]),s([r,o,i]))}this.mesh(i9(i),e,this.solids),this.mesh(i9(a),t,this.solids)}ship(){let e=new pr().compose(new B(36,1.2,14),new _n().setFromEuler(new Cr(.2,.28,.07,`YXZ`)),new B(1,1,1)),t=t=>t.applyMatrix4(e);this.deck.copy(e);let n=[],r=[],i=J(0x9c6440,{side:2}),a=J(0xc79060,{side:2}),o=J(3811904),s=e=>5*Math.sin(Math.PI*(.14+e*.82))**.6,c=e=>7.4+3.2*(2*e-1)**2;for(let e=0;e<9;e++){let t=e/8,r=-15+30*t,i=s(t),a=c(t);n.push(r,a,-i,r,3.2,-i*.85,r,-1+(t>.9?2:0),0,r,3.2,i*.85,r,a,i)}for(let e=0;e<8;e++)for(let t=0;t<4;t++){let n=e*5+t;r.push(n,n+1,n+6,n,n+6,n+5)}for(let e of[0,8])r.push(e*5,e*5+1,e*5+2,e*5,e*5+2,e*5+4,e*5+2,e*5+3,e*5+4);this.mesh(t(i9(n,r)),i,this.solids);let l=[],u=[];for(let e=0;e<9;e++){let t=e/8,n=s(t)*.97;l.push(-15+30*t,6,-n,-15+30*t,6,n),e&&u.push(e*2-2,e*2-1,e*2,e*2-1,e*2+1,e*2)}this.mesh(t(i9(l,u)),a,this.solids),this.mesh(t(new bl(6,3.4,6.6).translate(-10.6,7.6,0)),i,this.solids),this.mesh(t(new bl(6.6,.4,7.4).translate(-10.6,9.4,0)),a,this.solids),this.mesh(t(new bl(.2,2,1.4).translate(-7.5,7.2,0)),o),this.mesh(t(new bl(6.6,1.5,5.8).translate(7.4,6.65,0)),a,this.solids),this.mesh(t(new G(.35,.6,20,7).translate(1.5,15,0)),a,this.solids),this.mesh(t(new G(2.1,1.5,1,8).translate(1.5,21,0)),i,this.solids),this.mesh(t(new G(.22,.22,11,5).rotateX(Math.PI/2).translate(1.5,16.5,0)),a),this.mesh(t(new G(.25,.4,9,5).rotateZ(-1.15).translate(18,10.6,0)),a),this.mesh(t(i9([1.4,16.4,-5,1.4,16.4,4.6,2.4,10.5,-4.4,1.4,16.4,4.6,2.6,12.4,1.4,2.4,10.5,-4.4])),J(0xe9e2d0,{side:2}));for(let e of[-5,0,5,10])for(let n of[-1,1])this.mesh(t(new G(.6,.6,.3,7).rotateX(Math.PI/2).translate(e,4.6,n*s((e+15)/30)*.94)),o)}decorate(){let e=tx(31),t=new pr,n=new _n,r=new Cr,i=new B,a=new B,o=new H,s=(s,c,l,u,d,f,p,m=.3)=>{let h=new tl(s,c,l),g=0,_=0;for(;g<l&&_++<l*25;){let s=d();if(!s||Math.abs(s[0])>58.5||Math.abs(s[1])>32.5)continue;let[c,l]=s;if(u&&e9(c,l)<1.5)continue;let _=u?t9(c,l):r9(c,l),v=this.groundBelow(i.set(c,_+3,l),5);if(!v||Math.abs(v.y-_)>.8)continue;let y=(u?Math.hypot(c-C7.x,l-C7.z)<4.6:Math.hypot(c-d7.x,l-d7.z)<5.4)?f()*0:f();h.setMatrixAt(g,t.compose(i.set(c,v.y-.06,l),n.setFromEuler(r.set((e()-.5)*m,e()*6.3,(e()-.5)*m)),a.set(y,y,y))),h.setColorAt(g,o.set(p[Math.floor(e()*p.length)])),g++}h.count=g,h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,this.group.add(h)},c=()=>[(e()-.5)*h7*2,(e()-.5)*g7*2],l=(t,n)=>()=>{let r=t[Math.floor(e()*t.length)];return[r[0]+(e()-.5)*n,r[1]+(e()-.5)*n]},u={side:2},d=(e,t,n,r)=>{let i=[];for(let a=0;a<e;a++){let e=a*2.4,o=t*(.65+a%3*.17),s=Math.sin(e),c=Math.cos(e);i.push(-n*c,0,n*s,n*c,0,-n*s,s*r,o,c*r)}return i9(i)},f=new K(.32,0);s(f,J(0xffffff),240,!0,c,()=>.4+e()*.9,[0xffffff,0xffc7b0,0xe8d49a,13089e3],6),s(f,J(0xffffff),300,!1,c,()=>.5+e()*1.6,[7305392,9412560,5659280,0x9ab8d8],6),s(d(6,2,.16,.5),C8(nx(J(0xffffff,{...u,emissive:1326088}),.06),4,8),420,!0,()=>{let[e,t]=c();return Math.sin(e*.22)+Math.cos(t*.27+1)>.55?[e,t]:null},()=>.6+e()*.8,[8313175,0x9be86a,6275690]),s(d(9,2.6,.24,1.5),C8(J(0xffffff,u)),90,!0,l([[-30,22],[-6,-20],[-48,-12],[4,26],[-12,26],[-30,-14],[-3,10]],9),()=>.6+e()*.9,[0xff7a59,0xffa23c,0xff5f9a,0xb06cff]),s(new K(1,1).scale(1,.7,1),J(0xffffff),26,!0,l([[-30,22],[-8,-18],[-48,-14],[4,26],[-32,-16]],10),()=>.6+e()*1,[0xffb3c9,0xffe08a,0x9ff0d0,0xff9a7a]);let p=[];for(let e=0;e<26;e+=2){let t=e=>Math.sin(e*.4)*.4,n=.6*(1-e/29),r=.6*(1-(e+2)/29),i=t(e),a=t(e+2);p.push(i-n,e,0,i+n,e,0,a+r,e+2,0,i-n,e,0,a+r,e+2,0,a-r,e+2,0),e%4==0&&e&&p.push(i,e,0,i+(e%8?2:-2),e+1.4,.5,i,e+.9,0)}s(i9(p),C8(nx(J(0xffffff,{...u,emissive:668712}),.02)),44,!1,l([[55,-26],[50,-29],[56,28],[18,-30],[-56,27],[55,0]],7),()=>.7+e()*.7,[3124874,4835722,2330500],.05),((e,t,n,r,i,a)=>s(e,C8(new U({color:0xffffff})),t,!1,l(n,r),i,a,.5))(new Sl(.42,2.8,5).translate(0,1.2,0),60,[[-46,-8],[-34,-28],[-14,-26],[-52,24],[-8,26],[-36,22]],6,()=>.4+e()*1.1,[6547199,9407487,5898184]);let m=[[-38,-6],[-12,-8],[-34,14],[-9,13],[8,-14],[-54,0],[17,25],[13,-25]],h=C8(J(0xcfd6ff,{emissive:3820166})),g=[0xff7ad0,5231344,0xffa94d].map(e=>C8(J(e,{emissive:new H(e).multiplyScalar(.55)})));m.forEach(([e,t],n)=>{for(let r=0;r<5;r++){let i=n+r*1.35,a=r?1.3+r*.3:0,o=e+Math.sin(i)*a,s=t+Math.cos(i)*a,c=r?.7+r*7%4*.35:2.6,l=r9(o,s),u=.35+c*.32;this.mesh(new G(.09+c*.02,.13+c*.04,c,5).translate(o,l+c/2,s),h),this.mesh(new df(u,7,3,0,6.2832,0,1.7).scale(1,.75,1).translate(o,l+c-u*.15,s),g[n%3]).castShadow=!1}});let _=[];for(let t=0,n=0;t<46&&n++<900;){let n=(e()-.5)*h7*2,r=(e()-.5)*g7*2;if(e9(n,r)<4||Math.abs(r)>31||Math.abs(n)>57)continue;let i=n9(n,r)+1.5,a=3+e()*5,o=.6+e()*1.1;for(let e=0;e<5;e++){let t=e*1.2566,s=t+1.2566;_.push(n+Math.sin(t)*o,i,r+Math.cos(t)*o,n,i-a,r,n+Math.sin(s)*o,i,r+Math.cos(s)*o)}t++}this.mesh(i9(_),J(5659264,u));for(let[e,t,n,r,i]of[[...E7[0],0xff9ae0,.5],[...E7[1],9431295,.5],[...E7[2],0xc3a0ff,.5],[...E7[3],0xff9ae0,.5],[...E7[4],9431295,.5],[-34,7,-4,0xff9ae0,2.5],[-8,13,-4,9431295,2.5],[-32,15,18,0xc3a0ff,2.5],[48,24,-22,9431295,3],[-50,11,-3,9431295,2],[48,10,27,0xffc27a,1.5],[...E7[5],0xffc27a,.5],[...E7[6],0xff9ae0,.5],[...E7[7],9431295,.5]]){let a=new V,o=new U({color:r,transparent:!0,opacity:.78,side:2}),s=new W(new df(1.5,8,4,0,6.2832,0,1.7),o);a.add(s);for(let e=0;e<6;e++){let t=e*1.047,n=new W(new Sl(.12,3.2+e%2,3).rotateX(Math.PI).translate(Math.sin(t)*.8,-1.6,Math.cos(t)*.8),o);a.add(n)}this.group.add(a),this.jellies.push({root:a,bell:s,at:new B(e,t,n),drift:i,dent:0})}}light(){for(let[e,t,n,r,i]of[[x7.x,x7.z,6.5,9,.1],[24,8,3,6,.07],[44,-4,4,7,.07],[50,20,2.5,5,.06]]){let a=new G(n,r,58,9,6,!0),o=a.attributes.position,s=[];for(let e=0;e<o.count;e++){let t=o.getY(e)/58+.5;o.setX(e,o.getX(e)-(1-t)*20),s.push(t*t,t*t,t*t)}a.setAttribute(`color`,new so(s,3));let c=new U({color:0xcff6ff,vertexColors:!0,transparent:!0,opacity:i,blending:2,depthWrite:!1,side:2,fog:!1}),l=new W(a,c);l.position.set(e+6,32,t),l.renderOrder=4,c.userData.k=i,this.shafts.push(c),this.group.add(l)}}get stair(){return E7.map(([e,t,n])=>this.jellies.find(r=>r.at.x===e&&r.at.y===t&&r.at.z===n))}lift(e){let t=this.column;return Math.hypot(e.x-t.x,e.z-t.z)<2.1&&e.y>t.y-1&&e.y<t.top+.5?t:null}bounce(e){let t=this.jellies.find(t=>{let n=e.y-t.root.position.y;return n>.2&&n<1.75&&Math.hypot(e.x-t.root.position.x,e.z-t.root.position.z)<2.7});return t&&(t.dent=1,this.onJelly(t)),!!t||this.roof(e)}roof(e){let t=this.twingo;return!t.running||(t.root.worldToLocal(this.v.copy(e)),Math.abs(this.v.x)>1.35||this.v.z>.5||this.v.z<-3.15||this.v.y<t.roof-.3||this.v.y>t.roof+.35)?!1:(t.dent=1,!0)}murk=0;setInside(e){this.water.opacity=.27+(.32+.24*this.murk)*e}depth(e){return 1-b7(10,38,e)}update(e){this.clock+=e;let t=this.clock;this.stream.update(1);let n=t%3.2;this.lid.rotation.x=-.35-.55*b7(0,.5,n)*(1-b7(1.9,2.3,n)),this.shafts.forEach((e,n)=>{e.opacity=e.userData.k*(.8+.2*Math.sin(t*.7+n*2))}),this.jellies.forEach((n,r)=>{let i=Math.sin(t*1.6+r*1.7),a=n.drift;n.dent=Math.max(0,n.dent-e*1.6);let o=n.dent*Math.cos((1-n.dent)*14);n.root.position.copy(n.at).add(this.v.set(Math.sin(t*.17+r)*a,Math.sin(t*.4+r*2)*Math.min(1,a)*.8+i*.2-o*.9,Math.cos(t*.14+r)*a)),n.bell.scale.set(1.25*(1-i*.1+o*.35),1.1*(1+i*.14-o*.5),1.25*(1-i*.1+o*.35))}),this.fish.update(ex.value),this.twingo.update(e)}},s9=`Captain Olive`,c9=[`Halt! Permission to come aboard...`,`...granted. You are already aboard.`,`Captain Olive, of the good ship Unsinkable.`,`Before you ask: she has NOT sunk. She is parked. Very low.`,`Eight arms and only one wheel. You can imagine the arguments.`],l9=[[`The frog upstairs wanted to be my first mate.`,`He asked to bring his cousins. We do not have the parking.`],[`A captain goes down with the ship.`,`Nobody tells you what to do AFTER that. I have taken up knitting. Eight socks at a time.`],[`That treasure chest is ours. It used to be full of gold.`,`Now it is full of bubbles. Much easier to carry.`],[`Steady as she goes!`,`She has been very steady. Eleven years now.`],[`You bounce on the jellyfish? Those are my lookouts.`,`They have never once looked out.`]],u9=e=>l9[e%l9.length],d9=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,f9=class{root=new V;pos=new B;state=`out`;talking=!1;news=!1;helm=null;me=new V;head=new V;wheel=new V;wheelAt=new B;arms=[];lids;marker=new V;flame;yaw=Math.PI/2;clock=0;v=new B;constructor(e,t,n,r){e.decompose(this.root.position,this.root.quaternion,this.root.scale),this.me.position.set(t,n,r),this.root.add(this.me),this.me.add(this.head,this.marker),this.pos.set(t,n,r).applyMatrix4(e),this.wheelAt.set(t+2.5,n,r).applyMatrix4(e);let i=J(0xb45ae0,{emissive:3018564}),a=J(0xf3c6f5,{emissive:4861006}),o=J(2569070,{emissive:791088}),s=J(0xffce3a,{emissive:6964224}),c=J(0xa86a3e,{emissive:2363914}),l=new U({color:0xffffff}),u=new U({color:526346}),d=(e,t,n,r=0,i=0,a=0)=>{let o=new W(e,t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o};d(new K(1,1).scale(1.02,1.15,1),i,this.head,0,2,-.12),d(new K(.8,1).scale(1.05,.8,1),i,this.head,0,1,.02);for(let[e,t,n,r]of[[.6,2.5,-.65,.2],[-.5,2.2,-.95,.25],[.1,1.7,-1.05,.18]])d(new K(r,0),a,this.head,e,t,n);d(new K(.3,1),l,this.head,.4,1.85,.78),d(new K(.17,1).scale(1,1.15,.8),u,this.head,.43,1.85,.99),this.lids=d(new K(.33,1),i,this.head,.4,1.86,.8),this.lids.visible=!1,d(new G(.3,.3,.1,7).rotateX(Math.PI/2),u,this.head,-.4,1.85,.93).rotation.y=-.35,d(new pf(1.03,.045,4,12),u,this.head,0,2.02,-.1).rotation.set(Math.PI/2,.22,0),d(new G(.13,.1,.18,6).rotateX(Math.PI/2),a,this.head,0,1.28,.84);let f=new V;f.position.set(0,2.85,-.1),f.rotation.z=.12,this.head.add(f);let p=new bu;p.moveTo(-1.35,.1),p.lineTo(-.7,.75),p.lineTo(0,1.05),p.lineTo(.7,.75),p.lineTo(1.35,.1),p.lineTo(.6,-.12),p.lineTo(-.6,-.12),p.closePath(),d(new af(p,{depth:.5,bevelEnabled:!1}).translate(0,0,-.25),o,f),d(new af(p,{depth:.42,bevelEnabled:!1}).translate(0,0,-.21).scale(1.08,1.1,1),s,f),d(new lf(.2,0).scale(1,1,.5),s,f,0,.45,.3);for(let e=0;e<8;e++){let t=new V,n=(e+.5)/8*6.2832,r=[];t.rotation.y=n,t.position.set(Math.sin(n)*.45,.72,Math.cos(n)*.45),this.me.add(t);let o=t;for(let e=0;e<4;e++){let t=new V;t.position.y=e?.58:0,o.add(t),o=t,r.push(t),d(new G(.24-e*.055,.3-e*.055,.64,5).translate(0,.29,0),i,t),d(new bl(.2-e*.035,.4,.06),a,t,0,.3,-.23+e*.05)}this.arms.push(r)}let m=new V;m.position.set(t+2.5,n,r),m.rotation.y=Math.PI/2,this.root.add(m),d(new bl(.4,1.7,.4),c,m,0,.85,.15),this.wheel.position.set(0,1.75,-.15),m.add(this.wheel),d(new pf(.75,.1,5,10),c,this.wheel),d(new G(.2,.2,.25,6).rotateX(Math.PI/2),s,this.wheel);for(let e=0;e<4;e++)d(new bl(.1,2.2,.1),c,this.wheel).rotation.z=e*Math.PI/4;let h=new V;h.position.set(t+.6,n,r-2.6),this.root.add(h),d(new G(.08,.1,3.4,5),c,h,0,1.7),d(new G(.34,.34,.1,6),o,h,0,3.4),d(new Sl(.42,.35,6),o,h,0,4.3),this.flame=d(new lf(.36,0).scale(.8,1.1,.8),new U({color:0xffd76a,fog:!1}),h,0,3.8),this.flame.castShadow=!1;let g=new cm(0xffb85a,5,11);g.position.y=3.8,h.add(g);let _=new U({color:0xffe23a,fog:!1});this.marker.add(new W(new G(.2,.1,.75,5).translate(0,.55,0),_),new W(new K(.13,0),_))}push(e){if(!(e.y>this.pos.y+3||e.y<this.pos.y-2.6))for(let[t,n]of[[this.pos,1.75],[this.wheelAt,1]]){let r=e.x-t.x,i=e.z-t.z,a=Math.hypot(r,i);a<n&&a>.001&&(e.x+=r*(n-a)/a,e.z+=i*(n-a)/a)}}update(e,t){this.clock+=e;let n=this.clock,r=this.talking||this.helm===null&&this.pos.distanceTo(t)<7;this.root.worldToLocal(this.v.copy(t)).sub(this.me.position),this.yaw=d9(this.yaw,r?Math.atan2(this.v.x,this.v.z):Math.PI/2,1-Math.exp(-4*e)),this.me.rotation.y=this.yaw;let i=this.helm===null?r?0:Math.sin(n*.8):this.helm*2.4;this.wheel.rotation.z+=(i*.9-this.wheel.rotation.z)*(1-Math.exp(-3*e));let a=Math.sin(n*1.8)*.035+(this.talking?Math.sin(n*10)*.02:0);this.head.scale.set(1-a*.6,1+a,1-a*.6),this.head.rotation.z=Math.sin(n*.9)*.05,this.lids.visible=n%4.3<.13,this.flame.scale.setScalar(1+Math.sin(n*9)*.06),this.arms.forEach((t,a)=>{let o=a===0||a===7?r?this.talking?1:.35:1:0,s=Math.sin(n*1.4+a*.9),c=[2.05+s*.06,-.42+s*.1,-.45+s*.14,-.75+s*.25],l=r?[1+Math.sin(n*6+a)*.25,-.5,-.4+Math.sin(n*6+a+1)*.3,-.5]:[1.05+i*(a?.2:-.2),.1,.1,.2];t.forEach((t,n)=>{t.rotation.x+=(c[n]+(l[n]-c[n])*o-t.rotation.x)*(1-Math.exp(-8*e))})}),this.marker.visible=this.news&&!this.talking,this.marker.position.y=4.3+Math.sin(n*4)*.15}},p9=[`You bounce well. For somebody without a single sucker.`,`I need a lookout. The jellyfish have the job, but they have never once looked out.`,`There is a buoy on the surface with a bell on it. Bounce on every jellyfish on the way up, and ring that bell.`,`And no touching the ground on the way! A lookout who stands on the bottom is just a passer-by.`],m9=[[`Every jellyfish, from the bottom up. The golden one is next.`,`Hold jump as you bounce and you go a lot higher.`],[`Touch the ground and you start again at the first jellyfish.`,`Falling onto a jellyfish does not count. That is called a manoeuvre.`]],h9=e=>m9[e%m9.length],g9=[`I heard the bell! What did you see? Land? Pirates?`,`...A living room.`,`With a sofa? Good heavens. We are further off course than I thought.`,`Lookout first class! Take my spare hat. I have eight arms, but I only ever needed the one head.`],_9=new B(17.5,61.2,27.5),v9=(e,t,n,r=0,i=0,a=0)=>{let o=new W(e,t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o},y9=class{stair;group=new V;on=!1;n=0;looks;onJelly=()=>{};onFall=()=>{};onBell=()=>{};buoy=new V;bell=new V;swing=0;clock=0;near=!1;white=new H(0xffffff);constructor(e){this.stair=e,this.looks=e.map(e=>{let t=e.bell.material;return{m:t,color:t.color.clone()}});let t=J(0xe8402a,{emissive:4853512}),n=J(0xffffff,{emissive:5592405}),r=J(0xffce3a,{emissive:8015872}),i=J(4870248);this.buoy.position.copy(_9),this.group.add(this.buoy),v9(new G(1.5,1.1,.9,9),t,this.buoy),v9(new G(1.55,1.55,.25,9),n,this.buoy,0,.1);for(let e of[-1,1])v9(new G(.08,.1,3,5),i,this.buoy,e*.9,1.9).rotation.z=e*.22;v9(new G(.08,.08,1.4,5).rotateZ(Math.PI/2),i,this.buoy,0,3.3),v9(new K(.25,0),t,this.buoy,0,3.6),this.bell.position.y=3.25,this.buoy.add(this.bell),v9(new cf([[.12,0],[.36,-.15],[.42,-.7],[.68,-1.1]].map(e=>new z(e[0],e[1])),8),J(0xffce3a,{emissive:8015872,side:2}),this.bell),v9(new K(.16,0),r,this.bell,0,-1.15)}begin(){this.on=!0,this.n=0,this.show()}end(){this.on=!1,this.show()}get total(){return this.stair.length}show(){this.looks.forEach(({m:e,color:t},n)=>{let r=this.on&&n===this.n;e.color.copy(t),r&&e.color.setHex(0xffd23a),e.opacity=r?1:this.on&&n<this.n?.35:.78,e.fog===r&&(e.fog=!r,e.needsUpdate=!0)})}bounced(e){this.on&&e===this.stair[this.n]&&(this.n++,this.show(),this.onJelly(this.n,e.root.position))}step(e,t,n){let r=Math.hypot(e.x-_9.x,e.z-_9.z)<2.9&&Math.abs(e.y-_9.y-.8)<3.2;if(r&&!this.near&&(this.swing=1,this.onBell()),this.near=r,this.on&&!n&&this.n&&t)return this.n=0,this.show(),this.onFall()}update(e){this.clock+=e;let t=this.clock;this.swing=Math.max(0,this.swing-e*.45),this.bell.rotation.z=Math.sin(t*9)*this.swing*.8+Math.sin(t*1.1)*.06,this.buoy.position.y=_9.y+Math.sin(t*1.2)*.15,this.buoy.rotation.set(Math.sin(t*.9)*.06,0,Math.cos(t*.7)*.07),this.on&&this.stair[this.n]&&this.looks[this.n].m.color.setHex(0xffd23a).lerp(this.white,.15+Math.sin(t*6)*.15)}},b9=[`Look, a card from the chef! "Dinner is at eight. You are the guest of honour. Do keep the water hot."`,`Guest of honour! I shall wear the good towel.`,`...You have gone very pale. Well. Pink. Is it something he wrote?`,`You want to take the tub for a SPIN? OUTSIDE? With ICE? What a marvellous idea! My drink is getting warm.`,`I shall sit. You steer.`],x9=[`Another spin? Splendid. I am still far too warm, and there is no ice in my drink.`,`Do go round the rubber ducks. They were here first.`],S9=45,C9=(e,t)=>e===`dry`?[`The water has all fallen out. I am a lobster in a bucket.`,`Never mind! It fills itself. Nobody knows how.`,`Shall we try that again with less bumping?`]:[`What a view! And still lovely and hot.`,`We caught ${t} ice cubes. I should like at least ${S9}. It is a large drink.`],w9=[`WHEEE! Again! No. Wait. Brrr.`,`The water is stone cold. And here is another card from the chef.`,`"Cold lobster? The evening is RUINED. Dinner is cancelled."`,`How rude! And I had been marinating all day.`,`You shall have my second-best shower cap. For services to bathing.`],T9=[`"So this is OUTSIDE. Rather dry."`,`"I can see the whole tank! It is smaller than I tell people."`,`"WHEEEEEE!"`,`"Does water usually go uphill? How modern."`,`"The sun! It is pink. And it has a switch."`,`"More ice, driver! And then home. Straight down, please."`],E9=[[50,80,6],[53,79.5,26],[50,78,48],[30,74,66],[0,68,74],[-34,61,76],[-70,56,72],[-98,53,50],[-108,53,10],[-101,56,-34],[-76,61,-68],[-40,67,-82],[0,72,-86],[42,76,-84],[80,79,-70],[102,80,-44],[94,78,-22],[74,75.5,-16],[50,73,-19]],eS=5.6,tS=-3.6,nS=.72,rS=new B(1.15,.75,.75),iS=new B(0,1,0),aS=gn.smoothstep,oS=class{lobster;group=new V;state=`off`;water=100;ice=0;hits=0;s=0;speed=0;lat=0;hop=0;time=0;length;things=[];curve;onHit=()=>{};onIce=()=>{};onHop=()=>{};onQuip=()=>{};onEnd=()=>{};seat=new B;yaw=0;view=0;home=new B;homeYaw;t=0;latV=0;hopV=0;spin=0;seen=0;quip=0;clock=0;bubble;from=new B;fromYaw=0;p=new B;f=new B;side=new B;v=new B;camAt=new B;camLook=new B;stripes;constructor(e){this.lobster=e,this.home.copy(e.root.position),this.homeYaw=e.root.rotation.y,this.curve=new ou(E9.map(e=>new B(e[0],e[1],e[2])),!1,`centripetal`),this.curve.arcLengthDivisions=900,this.length=this.curve.getLength();let t=e=>J(e,{fog:!1,side:2,emissive:new H(e).multiplyScalar(.22)}),n=[],r=[[],[],[],[]],i=[[-8.2,2.5],[-7.6,2.5],[-5.6-1.1,0],[6.699999999999999,0],[7.6,2.5],[8.2,2.5],[7,-.8],[-7,-.8]],a=i.length;for(let e=0;e<=480;e++){this.frame(e/480*this.length);for(let[e,t]of i)n.push(this.p.x+this.side.x*e,this.p.y-.1+t,this.p.z+this.side.z*e);if(e)for(let t=0;t<a;t++){let n=(e-1)*a+t,i=(e-1)*a+(t+1)%a;r[t===2?0:t>4?3:1+Math.floor(e/8)%2].push(n,i,i+a,n,i+a,n+a)}}[new U({color:5032430,fog:!1,side:2}),t(0xff7a59),t(0xfff0d0),t(0xffc93c)].forEach((e,t)=>{let i=new So;i.setAttribute(`position`,new so(n,3)),i.setIndex(r[t]),i.computeVertexNormals();let a=new W(i,e);a.frustumCulled=!1,this.group.add(a)});for(let e=60;e<this.length-40;e+=46){if(this.frame(e),Math.abs(this.p.x)<72&&Math.abs(this.p.z)<46)continue;let n=this.p.y-1-tS,r=new W(new G(1.3,1.9,n,7),t(6539186));r.position.set(this.p.x,tS+n/2,this.p.z),this.group.add(r)}let o=new So;o.setAttribute(`position`,new so([0,.08,1.1,-2.2,.08,-.6,0,.08,.1,0,.08,1.1,0,.08,.1,2.2,.08,-.6],3)),this.stripes=new tl(o,new U({color:0xffffff,transparent:!0,opacity:.6,side:2,depthWrite:!1,fog:!1}),Math.floor(this.length/9)),this.stripes.renderOrder=5,this.stripes.frustumCulled=!1,this.group.add(this.stripes);let s={fog:!1},c=J(0xffd52e,{...s,emissive:6966272}),l=J(0xff7a2a,{...s,emissive:5906432}),u=new U({color:526346,fog:!1}),d=J(0xe2f8ff,{...s,emissive:5937848,transparent:!0,opacity:.92}),f=tx(77),p=[[new K(1,1).scale(1,.72,1.25),c],[new K(.68,1).translate(0,1.05,.55),c],[new Sl(.42,.9,4).rotateX(-1).translate(0,.45,-1.3),c],[new Sl(.3,.6,4).scale(1.2,1,.7).rotateX(Math.PI/2).translate(0,.95,1.35),l],...[-1,1].flatMap(e=>[[new K(.13,0).translate(e*.42,1.3,1),u],[new K(.5,0).scale(.4,.7,1.2).translate(e*.92,.1,-.1),c]])],m=new bl(1.2,1.2,1.2),h=(e,t,n,r=0)=>{let i=new V;for(let[t,n]of e===`ice`?[[m,d]]:p)i.add(new W(t,n));this.group.add(i),this.things.push({root:i,s:t,lat:n,wave:r,kind:e,gone:0})},g=0;for(let e=46;e<this.length-30;e+=22-7*e/this.length,g++){let t=f()<.5?-1:1,n=g<4?0:(g-4)%5,r=-t*3;if(n===0)h(`duck`,e,t*(1.6+f()*1.8));else if(n===1)h(`duck`,e,0,t*3);else if(n===2){for(let n of[1,4.4])h(`duck`,e,t*n);r=-t*3.4}else if(n===3)h(`duck`,e,t*2.9),h(`duck`,e+6,-t*2.9),r=0;else{for(let n of[4.7,1.6,-1.5])h(`duck`,e,t*n);r=-t*4.7}for(let t of[-4,0,4])h(`ice`,e+t,r)}this.bubble=new W(new K(4.6,2),new U({color:0xd8fbff,transparent:!0,opacity:.16,depthWrite:!1})),this.bubble.renderOrder=6,this.group.add(this.bubble),this.group.visible=!1}get active(){return this.state!==`off`}frame(e){let t=gn.clamp(e/this.length,0,1);this.curve.getPointAt(t,this.p),this.curve.getTangentAt(t,this.f),this.side.crossVectors(this.f,iS).normalize()}start(e){this.state=`rise`,this.t=this.s=this.lat=this.latV=this.hop=this.hopV=this.spin=this.time=this.ice=this.hits=this.quip=0,this.water=100,this.speed=12,this.seen=e.presses,this.group.visible=!0;for(let e of this.things)e.gone=0,e.root.visible=!0,e.root.scale.setScalar(1);this.pose(this.home,this.homeYaw,0,0,1)}stop(){this.state=`off`,this.view=0,this.group.visible=!1,this.pose(this.home,this.homeYaw,0,0,1)}pose(e,t,n,r,i){let a=this.lobster.root;a.position.copy(e),a.rotation.set(n,t,r,`YXZ`),a.scale.setScalar(i),a.updateMatrixWorld(!0),this.yaw=t,a.localToWorld(this.seat.copy(rS))}update(e,t){if(this.view+=(+!!this.active-this.view)*(1-Math.exp(-3.5*e)),!this.active)return;this.clock+=e,this.t+=e;let n=this.lobster.root;if(this.bubble.visible=this.state===`rise`,this.state===`rise`){let e=aS(this.t,.3,3),t=e*e*(3-2*e);this.frame(0);let n=Math.atan2(this.f.x,this.f.z);this.v.lerpVectors(this.home,this.p,t),this.v.x+=Math.sin(this.t*2.2)*.5*(1-t)*e,this.pose(this.v,this.homeYaw+Math.atan2(Math.sin(n-this.homeYaw),Math.cos(n-this.homeYaw))*t,0,Math.sin(this.t*3)*.05,1+-.28*e),this.bubble.position.copy(this.v).y+=1.4,this.bubble.scale.setScalar(Math.min(1,this.t*1.6)*(1+Math.sin(this.t*5)*.02)),this.t>3.1&&(this.state=`go`,this.t=0)}else if(this.state===`go`){this.time+=e,this.frame(this.s);let r=t.moveY*(t.moveY>0?6:4),i=this.hits&&this.spin>0?8:13+4.5*this.s/this.length+r-this.f.y*7;this.speed+=(i-this.speed)*(1-Math.exp(-(this.spin>0?6:1.8)*e)),this.s+=this.speed*e,this.latV+=(t.moveX*11.5-this.latV)*(1-Math.exp(-7*e)),this.lat+=this.latV*e,Math.abs(this.lat)>eS&&(this.lat=Math.sign(this.lat)*eS,this.latV*=-.3),t.presses!==this.seen&&this.hop<=0&&(this.hopV=10.5,this.hop=.001,this.onHop()),this.seen=t.presses,this.hop>0&&(this.hop+=this.hopV*e,this.hopV-=27*e,this.hop<=0&&(this.hop=this.hopV=0)),this.spin=Math.max(0,this.spin-e),this.frame(this.s);let a=-Math.asin(gn.clamp(this.f.y,-1,1))*.9,o=Math.atan2(this.f.x,this.f.z),s=this.spin/.9;this.v.copy(this.p).addScaledVector(this.side,this.lat).y+=.55+this.hop+Math.sin(this.clock*6)*.06,this.pose(this.v,o-this.latV*.035+s*s*6.283,a+(this.hop?-this.hopV*.02:0),this.latV*.022+Math.sin(this.clock*4.3)*.03,nS);let c=Math.floor(this.s/this.length*T9.length+.35);c>this.quip&&c<=T9.length&&(this.quip=c,this.onQuip(c-1));for(let e of this.things){if(e.gone||Math.abs(e.s-this.s)>2.4)continue;let t=Math.abs(this.sway(e)-this.lat);e.kind===`ice`?t<2.4&&(e.gone=.001,this.ice++,this.onIce(e.root.position)):t<2.1&&this.hop<1.1&&Math.abs(e.s-this.s)<1.6&&!this.spin&&(e.gone=.001,this.hits++,this.water=Math.max(0,this.water-15),this.spin=.9,this.onHit(n.position))}if(!this.water&&this.spin<.1)return this.leave();this.s>=this.length-.5&&this.leave()}else{let e=Math.min(1,this.t/1.5)**2;this.v.lerpVectors(this.from,this.home,e),this.pose(this.v,this.fromYaw+Math.atan2(Math.sin(this.homeYaw-this.fromYaw),Math.cos(this.homeYaw-this.fromYaw))*e,0,0,nS+.28*e),this.t>1.55&&(this.stop(),this.onEnd(this.water?this.ice<S9?`warm`:`ok`:`dry`));return}let r=new pr,i=new _n,a=new B(1,1,1),o=new Cr(0,0,0,`YXZ`);for(let e=0;e<this.stripes.count;e++)this.frame((e*9+this.clock*7)%(this.stripes.count*9)),this.stripes.setMatrixAt(e,r.compose(this.p,i.setFromEuler(o.set(-Math.asin(this.f.y),Math.atan2(this.f.x,this.f.z),0)),a));this.stripes.instanceMatrix.needsUpdate=!0;for(let t of this.things)t.gone?(t.gone+=e,t.root.scale.setScalar(Math.max(.01,1+t.gone*3)),t.root.visible=t.gone<.15):(this.frame(t.s),t.root.position.copy(this.p).addScaledVector(this.side,this.sway(t)).y+=t.kind===`ice`?1.3+Math.sin(this.clock*3+t.s)*.2:.6+Math.sin(this.clock*2.4+t.s)*.12,t.kind===`ice`?t.root.rotation.set(.6,this.clock*1.8+t.s,0):t.root.rotation.set(0,Math.atan2(-this.f.x,-this.f.z)+Math.sin(this.clock+t.s)*.4,Math.sin(this.clock*2+t.s)*.09))}leave(){this.state=`home`,this.t=0,this.from.copy(this.lobster.root.position),this.fromYaw=this.yaw,Math.hypot(this.from.x-this.home.x,this.from.z-this.home.z)>8&&(this.from.copy(this.home).y+=66)}sway(e){return e.lat+(e.wave?Math.sin(this.clock*1.7+e.s)*e.wave:0)}camera(e,t){if(this.view<.002)return;let n=this.s-10.5;if(this.frame(Math.max(0,n)),this.camAt.copy(this.p),n<0&&this.camAt.addScaledVector(this.f,n),this.camAt.addScaledVector(this.side,this.lat*.55).y+=7,this.frame(this.s+5),this.camLook.copy(this.p).addScaledVector(this.side,this.lat*.7).y+=1.6,this.state!==`go`){let e=this.lobster.root.position,t=this.state===`rise`?aS(this.t,1.4,3.1):1-aS(this.t,0,.5);this.camAt.lerp(this.v.set(e.x-9,e.y+4,e.z+13),1-t),this.camLook.lerp(this.v.copy(e).setY(e.y+2),1-t)}e.lerp(this.camAt,this.view),t.lerp(this.camLook,this.view)}},sS=`First Mate Polly`,cS=e=>[`Who goes there? Who goes there?`,`First Mate Polly! Parrotfish! I repeat things. I repeat things.`,`Today we set sail. At last! But the Captain has eight arms and only one wheel, and every arm wants to go somewhere else.`,`So I shout, and YOU do it. Port is left. Starboard is the other left. Duck for the boom, jump for the barrels!`,`And if I shout something that is not an order, do NOTHING. I get excited. I get excited.`,`Follow ${e} orders and we are as good as there. Three mistakes and it is back to harbour!`],lS=e=>[`Back in harbour! Ready to try again? ${e} orders!`,`Left, right, duck, jump. Or nothing, if I am just talking. I am often just talking.`],uS=(e,t)=>[`Man overboard! Man overboard! ${e} orders out of ${t}.`,`Do not feel bad. The Captain's third arm did a lot worse.`],dS=e=>[`${e} orders! Land ho! Land ho! We have ARRIVED!`,`...It looks a lot like where we left.`,`Same rocks. Same lobster. The WHOLE WORLD is like this! Who knew?`,`You have earned your bandana, sailor. Do not tell the Captain about the anchor. Do not tell the Captain about the anchor.`],fS=(e,t)=>e>t?[`${e} orders! Your old best was ${t}! Your old best was ${t}!`,`We have now sailed around the world. Every bit of it looks the same.`]:[`${e} orders! Your best is still ${t}. Still ${t}.`,`The wind was against us. I have never actually seen any wind.`],pS=[[`What a voyage! What a voyage!`,`I was seasick the entire way, and we did not even spill the tea.`],[`A parrot sits on ONE shoulder.`,`Shrimp do not have shoulders. I looked. I looked.`],[`Eight arms, one wheel.`,`Last week the left ones won. The left ones won.`],[`The anchor? What anchor?`,`What anchor?`]],mS=e=>pS[e%pS.length],hS=()=>J(0xa86a3e,{emissive:2363914}),gS=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,_S=(e,t,n,r=0,i=0,a=0)=>{let o=new W(e,t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o},vS=new B(-1.6,7.35,-3.1),yS=6,bS=-2.6,xS=class{root=new V;pos=new B;state=`out`;talking=!1;news=!1;busy=!1;shout=0;me=new V;wings=[];tail=new V;jaw;marker=new V;clock=0;yaw=0;up=0;v=new B;constructor(e){e.decompose(this.root.position,this.root.quaternion,this.root.scale),this.root.add(this.me),this.me.position.copy(vS),this.pos.copy(vS).setY(yS).applyMatrix4(e),this.root.updateMatrixWorld(!0);let t=J(1620134,{emissive:407599}),n=J(0xff6fae,{emissive:5577270}),r=J(0xffc93c,{emissive:5914112}),i=J(3832816,{emissive:794704,side:2}),a=J(0xfff0c0,{emissive:4866080}),o=J(0xe23a3a,{emissive:4852748}),s=J(0xffffff,{emissive:6710886}),c=new U({color:526346});_S(new K(1,1).scale(.62,.82,1.15),t,this.me),_S(new K(.6,1).scale(.95,.75,1.2),r,this.me,0,-.32,.3);for(let e of[-1,1])_S(new K(.26,0).scale(.4,1,1),n,this.me,e*.5,-.08,.62);_S(new Sl(.3,.62,5).rotateX(Math.PI/2+.35),a,this.me,0,.06,1.2),this.jaw=_S(new Sl(.22,.45,5).rotateX(Math.PI/2-.2),a,this.me,0,-.2,1.1);for(let e of[-1,1])_S(new K(.23,1),s,this.me,e*.42,.3,.68),_S(new K(.13,1),c,this.me,e*.52,.32,.82);let l=(e,t)=>{let n=new bu;return e.forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t)),n.closePath(),new W(new af(n,{depth:.07,bevelEnabled:!1}).translate(0,0,-.035),t)};for(let e of[-1,1]){let t=new V;t.position.set(e*.55,0,.05),this.me.add(t),this.wings.push(t),[[i,1.35,0],[n,1.05,.035],[r,.72,.07]].forEach(([n,r,i])=>{let a=l([[0,-.28],[r*e,-.5],[r*1.05*e,-.1],[r*.7*e,.3],[0,.34]],n);a.rotation.x=-Math.PI/2,a.position.y=i,a.castShadow=!0,t.add(a)})}let u=l([[-.7,.5],[-.95,1.1],[-.4,.85],[-.25,1.3],[.1,.9],[.35,1.15],[.5,.6]],n);u.rotation.y=-Math.PI/2,this.me.add(u),this.tail.position.z=-1,this.me.add(this.tail),[[i,1],[r,.7]].forEach(([e,t],n)=>{let r=l([[.15,0],[-1*t,.85*t],[-.6*t,0],[-1*t,-.85*t]],e);r.rotation.y=-Math.PI/2,r.position.x=n*.05,r.scale.z=1+n,this.tail.add(r)});let d=SS(o);d.scale.setScalar(1.05),d.position.set(0,.62,.22),d.rotation.x=.12,this.me.add(d);let f=new U({color:0xffe23a,fog:!1});this.marker.add(new W(new G(.2,.1,.75,5).translate(0,.55,0),f),new W(new K(.13,0),f)),this.root.add(this.marker)}squawk(){this.shout=1}push(e){if(this.busy||e.y>this.pos.y+3||e.y<this.pos.y-2)return;let t=e.x-this.pos.x,n=e.z-this.pos.z,r=Math.hypot(t,n);r<1.4&&r>.001&&(e.x+=t*(1.4-r)/r,e.z+=n*(1.4-r)/r)}update(e,t){this.clock+=e;let n=this.clock,r=this.busy||this.talking||this.pos.distanceTo(t)<8,i=1-Math.exp(-5*e);this.shout=Math.max(0,this.shout-e*2.2),this.up+=(+!!this.busy-this.up)*(1-Math.exp(-3*e)),this.root.worldToLocal(this.v.copy(t)).sub(vS),this.yaw=gS(this.yaw,r?Math.atan2(this.v.x,this.v.z):Math.PI/2+Math.sin(n*.4)*.8,i),this.me.rotation.set(this.up*.3,this.yaw,Math.sin(n*1.7)*.06),this.me.position.set(vS.x+this.up*.6,vS.y+this.up*3.5+Math.sin(n*2.4)*.14+this.shout*.3,vS.z),this.me.scale.setScalar(1+this.shout*.22);let a=this.talking||this.shout>.1;this.jaw.rotation.x=a?.25+Math.sin(n*22)*.25:0,this.wings.forEach((e,t)=>{e.rotation.z=(t?1:-1)*(Math.sin(n*(a?20:8))*.5+.12)}),this.tail.rotation.y=Math.sin(n*5)*.3,this.marker.visible=this.news&&!this.talking&&!this.busy,this.marker.position.set(vS.x,vS.y+2.2+Math.sin(n*4)*.15,vS.z)}};function SS(e=J(0xe23a3a,{emissive:4852748})){let t=new V,n=J(0xffffff,{emissive:5592405});_S(new df(.5,8,4,0,6.2832,0,1.55).scale(1,.72,1.08),e,t),_S(new G(.52,.52,.13,8).scale(1,1,1.08),e,t,0,.02);for(let[e,r,i]of[[.3,.2,.34],[-.24,.24,.36],[.02,.33,.26],[.42,.16,-.05],[-.42,.16,-.02]])_S(new K(.065,0),n,t,e,r,i);_S(new K(.13,0),e,t,0,.04,-.6);for(let n of[-1,1])_S(new Sl(.12,.55,3).rotateX(-2.5),e,t,n*.13,-.12,-.78).rotation.y=n*.35;return t}var CS=[`port`,`starboard`,`duck`,`jump`],wS=[`LOOK, A FISH!`,`IS IT TEA TIME?`,`PRETTY POLLY!`,`I LIKE BOATS!`,`WHO IS A GOOD BOY?`,`ARE WE THERE YET?`],TS={port:[`PORT!`,`← left`],starboard:[`STARBOARD!`,`right →`],duck:[`DUCK!`,`↓ down`],jump:[`JUMP!`,`space / (A)`]},ES=e=>Math.max(.42,1.95*.963**e),eC=class{deck;group=new V;state=`off`;score=0;misses=0;order=`wait`;word=``;left=1;lean=0;view=0;roll=0;onOrder=()=>{};onGood=()=>{};onBad=()=>{};onEnd=()=>{};random=Math.random;t=0;span=1;was={};seen=0;helm=0;boom=new V;barrel=new V;boomAt=1;boomK=1;barrelK=1;barrelWay=1;recent=[];clock=0;idle=0;v=new B;to=new B;constructor(e){this.deck=e,e.decompose(this.group.position,this.group.quaternion,this.group.scale),this.boom.position.set(1.5,8.75,0),this.group.add(this.boom,this.barrel);let t=hS(),n=J(4870248),r=J(0xe9e2d0,{side:2});_S(new G(.16,.22,6.4,6).rotateZ(Math.PI/2).translate(-3.2,0,0),t,this.boom),_S(new G(.24,.24,5,6).rotateZ(Math.PI/2).translate(-3.2,.3,0),r,this.boom),_S(new G(.5,.5,1.7,9).rotateZ(Math.PI/2),t,this.barrel),_S(new G(.62,.62,.7,9).rotateZ(Math.PI/2),t,this.barrel);for(let e of[-.5,.5])_S(new G(.6,.6,.12,9).rotateZ(Math.PI/2),n,this.barrel,e);this.pose()}get active(){return this.state!==`off`}start(e){this.state=`ready`,this.t=this.score=this.misses=this.lean=this.idle=0,this.recent=[],this.word=``,this.left=1,this.boomAt=1,this.boomK=this.barrelK=1,this.edges(e)}stop(){this.state=`off`,this.word=``,this.lean=this.helm=0,this.boomAt=1,this.boomK=this.barrelK=1,this.pose()}edges(e){let t={port:e.moveX<-.5,starboard:e.moveX>.5,duck:e.crouch||e.moveY<-.5,jump:!1},n=CS.filter(e=>t[e]&&!this.was[e]);return this.was=t,e.presses!==this.seen&&n.push(`jump`),this.seen=e.presses,n}next(){let e=this.random,t=this.score+this.misses,n;do n=t>=8&&e()<.17?`wait`:CS[Math.floor(e()*4)];while(this.recent.length>1&&this.recent.slice(-2).every(e=>e===n)||n===`wait`&&this.recent.at(-1)===`wait`);this.recent.push(n),this.order=n,this.word=n===`wait`?wS[this.idle++%wS.length]:TS[n][0],this.state=`live`,this.t=0,this.span=ES(t)+(n===`wait`?.25:0),this.left=1,n===`duck`&&(this.boomAt*=-1,this.boomK=0),n===`jump`&&(this.barrelK=0,this.barrelWay=e()<.5?-1:1),this.onOrder(n)}done(e){let t=this.order;e?(this.score++,t===`port`&&(this.lean=-1),t===`starboard`&&(this.lean=1),this.onGood(t)):(this.misses++,this.onBad(t)),this.word=``,this.state=this.misses>2?`over`:`gap`,this.t=0}update(e,t){if(this.view+=(+!!this.active-this.view)*(1-Math.exp(-3*e)),!this.active)return;this.clock+=e,this.t+=e;let n=this.edges(t),{t:r}=this;if(this.state===`ready`)r>2.2&&this.next();else if(this.state===`live`)this.left=Math.max(0,1-r/this.span),n.length?this.done(n.includes(this.order)):r>=this.span&&this.done(this.order===`wait`);else if(this.state===`gap`)r>(this.score<10?.55:.38)&&this.next();else if(r>1.3){this.stop(),this.onEnd();return}let i=this.state===`live`,a=(1-this.left)*.42,o=(t,n)=>t>=1?1:i&&this.order===n?a:Math.min(1,t+e*2.2);this.boomK=o(this.boomK,`duck`),this.barrelK=o(this.barrelK,`jump`),i||(this.lean*=Math.exp(-1.2*e)),this.helm+=(this.lean-this.helm)*(1-Math.exp(-7*e)),this.roll=this.helm*.13+Math.sin(this.clock*1.1)*.035,this.pose()}pose(){let e=this.boomK*this.boomK*(3-2*this.boomK);this.boom.rotation.y=this.boomAt*(Math.PI/2-(1-e)*Math.PI),this.barrel.visible=this.barrelK<1;let t=this.barrelWay*(this.barrelK-.5)*9;this.barrel.position.set(bS,6.62,t),this.barrel.rotation.x=t/.62}get wheel(){return this.helm}hold(e,t){this.v.set(bS,yS,this.helm*1.3).applyMatrix4(this.deck);let n=1-Math.exp(-14*t);return e.x+=(this.v.x-e.x)*n,e.z+=(this.v.z-e.z)*n,Math.atan2(this.to.set(1,0,0).transformDirection(this.deck).x,this.to.z)}spot(e){return e.set(bS,6.3,0).applyMatrix4(this.deck)}camera(e,t){this.view<.002||(e.lerp(this.v.set(-8.8,13.8,3.2).applyMatrix4(this.deck),this.view),t.lerp(this.to.set(-.1,7.5,-.3).applyMatrix4(this.deck),this.view))}},tC=class{root=new V;spin=new V;body=new V;legs=[];arms=[];tail=[];phase=0;squash=0;squashV=0;lean=0;roll=0;lastYaw=0;pitch=0;constructor(e=0xe8141c){let t=new wf({color:e,emissive:new H(e).multiplyScalar(.08),flatShading:!0,side:2});this.root.add(this.spin),this.spin.position.y=1,this.spin.add(this.body),this.body.position.y=-1;let n=(e,t,n)=>{let r=new W(e,t);return r.castShadow=!0,n.add(r),r},r=[[.42,.03,.1],[.55,.2,.05],[.95,.42,0],[1.35,.44,0],[1.75,.3,0],[2.3,.015,.06]],i=[],a=[];for(let[e,t,n]of r)for(let r=0;r<6;r++){let a=r/6*Math.PI*2;i.push(Math.sin(a)*t*1.08,e,Math.cos(a)*t*.85+n)}for(let e=0;e<r.length-1;e++)for(let t=0;t<6;t++){let n=e*6+t,r=e*6+(t+1)%6;a.push(n,r,r+6,n,r+6,n+6)}let o=new So;o.setAttribute(`position`,new so(i,3)),o.setIndex(a),o.computeVertexNormals(),n(o,t,this.body);let s=new U({color:526346}),c=new U({color:0xffffff});for(let e of[-1,1]){let r=n(new K(.15,1),s,this.body);r.position.set(e*.43,1.8,.08),n(new K(.055,0),c,r).position.set(-.03,.06,.125),n(new K(.028,0),c,r).position.set(.05,-.05,.135);let i=(r,i,a,o,s)=>{let c=new V;c.position.set(e*r,i,.06),this.body.add(c);let l=(e,r,i)=>n(new G(r*.6,r,e,4).translate(0,e/2,0),t,i),u=l(o,s,c);u.rotation.z=-e*a;let d=new V;return d.position.set(e*Math.sin(a)*o,Math.cos(a)*o,0),c.add(d),l(o*1.15,s*.8,d).rotation.z=-e*2.65,c};for(let e=0;e<3;e++)this.arms.push(i(.38,1.26-e*.16,1.15+e*.12,.34-e*.03,.042));let a=new V;a.position.set(e*.2,.66,.02),this.body.add(a);let o=n(new G(.045,.055,.3,4),t,a);o.position.set(e*.06,-.13,0),o.rotation.z=e*.4;let l=n(new G(.045,.02,.42,4),t,a);l.position.set(e*.14,-.45,0),l.rotation.z=e*.1,this.legs.push(a)}let l=this.body;for(let e=0;e<4;e++){let r=new V;r.position.set(0,e?-.05:.85,-.24),l.add(r),l=r,this.tail.push(r);let i=.25-e*.045;if(e<3){let e=n(new G(i*.75,i,.3,5),t,r);e.rotation.x=-Math.PI/2,e.position.z=-.1}else for(let e of[-1,0,1]){let i=n(new Sl(.13,.42,3).scale(1,1,.3),t,r);i.rotation.set(-Math.PI/2,0,0),i.rotation.z=e*.55,i.position.set(e*.13,0,-.17),i.rotation.order=`YXZ`}}}wear(e){this.body.add(e)}kick(e){this.squashV+=e}update(e,t){let n=Math.hypot(t.vel.x,t.vel.z),r=Math.min(1.4,n/Y.runSpeed),i=t.move===`ground`,a=t.moveTime,o=t=>1-Math.exp(-t*e);this.phase+=e*(i?4+n*2:t.move===`flutter`?42:7),this.squashV+=(-this.squash*260-this.squashV*17)*e,this.squash+=this.squashV*e;let s=Math.atan2(Math.sin(t.yaw-this.lastYaw),Math.cos(t.yaw-this.lastYaw));this.lastYaw=t.yaw,this.roll+=(gn.clamp(-s/Math.max(e,.001)*.05*r,-.4,.4)-this.roll)*o(10);let c=i?r*.38:gn.clamp(t.vel.y*-.012,-.15,.25);t.move===`longjump`&&(c=1.25),t.move===`wallslide`&&(c=-.15),t.move===`flutter`&&(c=.1+Math.sin(this.phase)*.05),this.lean+=(c-this.lean)*o(14);let l=e=>(1-(1-Math.min(1,a/e))**2)*Math.PI*2;this.pitch=t.move===`backflip`?-l(.75):t.move===`triple`?l(.65):0,this.root.rotation.y=t.yaw,this.spin.rotation.set(this.lean+this.pitch,t.move===`double`?l(.38):0,this.roll);let u=t.crouching?-.32:0,d=i&&n<1?Math.sin(this.phase*.7)*.02:0,f=gn.clamp(this.squash+u+d,-.5,.5);this.root.scale.set(1-f*.5,1+f,1-f*.5),this.body.position.y=-1+(i?Math.abs(Math.sin(this.phase))*.12*r:0),this.legs.forEach((e,n)=>{let a=n?1:-1;e.rotation.x=i?Math.sin(this.phase)*a*Math.min(1,r)*1.05:t.move===`flutter`?Math.sin(this.phase)*a*.9:.35+a*.3}),this.arms.forEach((e,n)=>{let a=n<3?1:-1,o=Math.sin(this.phase*(i?1:.8)+n*1.1);e.rotation.y=o*(.15+r*.3)*a,e.rotation.z=(i?o*.1:.35+o*(t.move===`flutter`?.4:.12))*a}),this.tail.forEach((e,n)=>{let i=t.move===`backflip`||t.move===`triple`?.75:t.move===`longjump`?-.1:.28;e.rotation.x+=((n?-i:-.35+this.lean*.5)+Math.sin(this.phase*.5-n*.7)*(.05+r*.1)-e.rotation.x)*o(16)})}},nC=`Sheriff Snaps`,rC=e=>[`Hold it right there, stranger.`,`Sheriff Snaps. Fastest claw in the deep. Also the only claw in the deep.`,`When I snap it, out comes a bubble nearly as hot as the sun. True story. Look it up.`,`I need a deputy, and you have an honest rostrum. So: sand dollars. I throw them, you pop them.`,`They're like clay pigeons. Do not tell your friend Clay.`,`Here, borrow my spare claw. Everybody should have a spare claw.`,`${e} points and the badge is yours. Gold ones count for three. And do NOT pop the tourists.`],iC=[`Claws up, stranger. Let's go again.`,`The sand dollars have been talking about you. Go on.`,`Breathe out. Well, bubble out. Then snap.`],aC=(e,t)=>[`${iC[e%iC.length]} ${t} points.`],oC=[[`My brother is a wanted criminal. Citizen Snips.`,`Fishing nets. Anchor ropes. The ribbon at a grand opening, before the mayor got there.`,`I have arrested him nine times. He keeps cutting his sentence short.`],[`Deputy! All quiet in the deep.`,`It is always quiet. Sound barely gets a word in, down here.`],[`I asked the captain to surrender once.`,`Eight arms went up. Took all afternoon to count them.`],[`This tank ain't big enough for the two of us.`,`I measured it. It is, actually. Loads of room.`],[`Been snapping since I was a larva.`,`My mother could never wear earmuffs. No ears.`]],sC=[`My brother is in the pot. Ten times now.`,`He keeps cutting himself out for a rematch and climbing back in. I pretend not to see it.`],cC=(e,t=!1)=>[...t&&e%oC.length===0?sC:oC[e%oC.length]],lC=e=>e?[e>1?`Also, you popped ${e} tourists. They are fine. They are never coming back.`:`Also, you popped a tourist. He is fine. He is leaving a bad review.`]:[],uC=(e,t,n)=>[`${e} points. You need ${t}.`,e<t/2?`The sand dollars are laughing at you. They do not even have mouths.`:`So close I nearly took my hat off. Nearly.`,...lC(n),`Talk to me when your claw stops shaking.`],dC=(e,t)=>[`...`,`Well, snap my antennae. ${e} points!`,...lC(t),`I hereby name you deputy of everything below the shelf.`,`The job comes with a hat. No pay, no holidays. But look at the hat.`],fC=(e,t,n)=>[e>t?`${e} points! That beats your old best of ${t}. I may have to retire.`:`${e} points. Your best is still ${t}.`,...lC(n)],pC=[`"Nobody outdraws Sheriff Snaps."`,`"Again? The sand dollars are THAT way."`,`"I can do this all day, stranger."`],mC=e=>e?[e>1?`And you drew on the sheriff ${e} times. That is my own claw you keep dropping.`:`And you drew on the sheriff. Bold. I shot the claw clean out of your hand.`]:[],hC=(e,t,n,r=0,i=0,a=0)=>{let o=new W(e,t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o};function gC(){let e=new V,t=J(0x9a5c2c,{side:2,emissive:2757638}),n=J(3809328),r=J(0xffce3a,{emissive:6964224}),i=[],a=[];for(let e=0;e<12;e++){let t=e/12*6.2832,n=Math.sin(t),r=Math.cos(t);i.push(n*.3,0,r*.34,n*.74,.34*n*n-.06*r*r,r*.72)}for(let e=0;e<12;e++){let t=e*2,n=(e+1)%12*2;a.push(t,t+1,n+1,t,n+1,n)}let o=new So;o.setAttribute(`position`,new so(i,3)),o.setIndex(a),o.computeVertexNormals(),hC(o,t,e),hC(new G(.24,.35,.5,8).scale(1,1,1.12).translate(0,.24,0),t,e),hC(new G(.345,.365,.1,8).scale(1,1,1.12).translate(0,.06,0),n,e);for(let n of[-1,1])hC(new K(.15,0).scale(.8,.7,1.5),t,e,n*.12,.5,0);return hC(new lf(.1,0).scale(1,1.2,.5),r,e,0,.12,.42),e.position.set(0,2.02,.02),e.rotation.x=-.06,e}var _C=class{root=new V;tip=new hi;hammer=new V;shut=0;kick=0;hand=new V;constructor(e){let t=J(e,{emissive:new H(e).multiplyScalar(.12)}),n=J(0xffe2b0,{emissive:4863e3});this.root.position.set(-.5,1.25,.1);let r=hC(new G(.08,.1,.5,5).rotateX(Math.PI/2),t,this.root,0,0,.2);r.rotation.y=-.25,this.root.add(this.hand),this.hand.position.set(-.08,0,.45),hC(new K(.36,0).scale(.8,.95,1.5),t,this.hand,0,0,.35),hC(new Sl(.17,.62,5).rotateX(Math.PI/2),n,this.hand,0,-.12,1.02),this.hammer.position.set(0,.2,.62),this.hand.add(this.hammer),hC(new Sl(.15,.7,5).rotateX(Math.PI/2),t,this.hammer,0,0,.32),hC(new K(.13,0),n,this.hammer),this.tip.position.set(0,0,1.4),this.hand.add(this.tip)}snap(){this.shut=1,this.kick=1}update(e,t=0){this.shut=Math.max(0,this.shut-e*3.4),this.kick*=Math.exp(-9*e),this.hammer.rotation.x=-.85*(1-Math.min(1,this.shut*1.6))+.1,this.hand.position.z=.45-this.kick*.3,this.root.rotation.x=-t-this.kick*.35}},vC=class{root=new V;pos=new B;state=`out`;talking=!1;news=!1;busy=!1;drawing=!1;claw=new _C(0xffa02e);onSnap=()=>{};marker=new V;shrimp=new tC(0xf08a24);clock=0;wait=3;whiskers=[];still={vel:new B,move:`ground`,moveTime:1,yaw:-Math.PI/2,crouching:!1};constructor(e,t,n){this.pos.set(t,e.groundBelow(new B(t,8,n),12)?.y??1.5,n),this.shrimp.root.position.copy(this.pos),this.root.add(this.shrimp.root,this.marker),this.shrimp.wear(gC()),this.shrimp.wear(this.claw.root);let r=new V,i=J(4860444,{emissive:1313286});this.shrimp.wear(r);for(let e of[-1,1]){let t=hC(new Sl(.12,.5,4).rotateZ(-e*1.95),i,r,e*.2,1.42,.42);t.scale.z=.7,this.whiskers.push(t)}hC(new lf(.15,0).scale(1,1,.4),J(0xffce3a,{emissive:8015872}),r,.16,1.08,.42);let a=new U({color:0xffe23a,fog:!1});this.marker.add(new W(new G(.2,.1,.75,5).translate(0,.55,0),a),new W(new K(.13,0),a))}push(e){if(e.y>this.pos.y+2.4)return;let t=e.x-this.pos.x,n=e.z-this.pos.z,r=Math.hypot(t,n);r<1.2&&r>.001&&(e.x+=t*(1.2-r)/r,e.z+=n*(1.2-r)/r)}cheer(){this.shrimp.kick(5)}update(e,t){this.clock+=e;let n=this.pos.distanceTo(t),r=(this.talking||this.drawing||n<8&&!this.busy?Math.atan2(t.x-this.pos.x,t.z-this.pos.z):-Math.PI/2)-this.still.yaw;this.still.yaw+=Math.atan2(Math.sin(r),Math.cos(r))*(1-Math.exp((this.drawing?-32:-6)*e)),(this.wait-=e)<0&&(this.wait=3+Math.random()*4,!this.talking&&!this.busy&&n>8&&(this.claw.snap(),this.onSnap(n<26))),this.claw.update(e),this.shrimp.update(e,this.still),this.whiskers.forEach((e,t)=>{e.rotation.z=(this.talking?Math.sin(this.clock*14)*.12:Math.sin(this.clock*2)*.04)*(t?1:-1)}),this.marker.visible=this.news&&!this.talking&&!this.busy,this.marker.position.copy(this.pos).y+=3.3+Math.sin(this.clock*4)*.15}},yC=`Citizen Snips`,bC=[`Deputy. Sit down. No, stand up. We have a situation.`,`My brother is out again. Citizen Snips. He cut his sentence short.`,`He is standing right over there, bold as brass, with a sack of stolen sand dollars and somebody's good hat.`,`Yes, he is a crab. Yes, he is my brother. We do not discuss it at family dinners.`,`He is fast, he is mean, and unlike me he starts it. Bring him in.`,`I would go myself, but he is family. Also, he is better than me. Do not write that down.`],xC=e=>[`Well, well. My brother sent the help.`,`Citizen Snips. I cut corners. I cut class. One time I cut a ribbon, and suddenly I am a criminal.`,`You want to take me in? Fine. Same cave, my rules. Everything goes faster, and the tourists are in the way on purpose.`,`And I shoot back. When my claw glows red, I would move, if I were you. Or snap me first. That counts for three.`,`${e} points and I come quietly. Ready? Too late.`],SC=[`Back for more? I admire that. It is not smart, but I admire it.`,`You again. I was just about to cut and run.`,`Ooh, the deputy. Shaking in my boots. All ten of them.`],CC=(e,t)=>[`${SC[e%SC.length]} ${t} points.`],wC=(e,t)=>[...e?[e>1?`I shot that claw out of your grip ${e} times. I counted. I cut a little notch for each.`:`I shot the claw right out of your grip. That one is going in the scrapbook.`]:[],...t?[`You popped ${t>1?`${t} tourists`:`a tourist`}. And they call ME a criminal.`]:[]],TC=(e,t,n,r)=>[`${e} points. You needed ${t}. Snip, snip, hooray.`,...wC(n,r),e<t/2?`Go practise on my brother. Everybody does.`:`That was too close. I nearly dropped my sack.`],EC=(e,t,n)=>[`...`,`${e} points. All right. ALL RIGHT. I said I would come quietly.`,...wC(t,n),`This is me, coming quietly. Aaaaaaaaaaah!`],ew=[`Ten arrests! That is a round number. I might have it framed.`,`I put him in a lobster pot. Very secure. One of the guests at the hot tub got quite upset about it.`,`Nobody has come for the black hat he stole, so it is yours. It is also evidence, so do not lose it.`],tw=(e,t,n,r)=>[e>t?`${e} points. Better than your ${t}. I taught you everything you know.`:`${e} points. Your best is still ${t}. I am barely even trying.`,...wC(n,r),`Back in the pot, I suppose. The door does not even lock.`],nw=[[`Nice pot, is it not? I cut a window in it.`,`A rematch? Hold on. Snip. There, I am out.`],[`My brother visits every day. He stands four steps away and says "still in there?"`,`Come on, one more round. I will be back before he turns around.`],[`They confiscated my claws once.`,`I grew new ones. Crabs do that.`],[`The food in here is terrible. It is bait. I think the food is bait.`,`Get me out for a minute. You know the rules.`]],rw=e=>nw[e%nw.length],iw=[`"Snip!"`,`"You were supposed to MOVE."`,`"Cut! Do that scene again."`,`"I could do this with my claws closed."`],aw=(e,t,n,r=0,i=0,a=0)=>{let o=new W(e,t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o};function ow(){let e=gC(),t=J(2302510,{side:2,emissive:526348}),n=J(0xd8343a,{emissive:5901328}),r=0;return e.traverse(e=>{e instanceof W&&(e.material=r++===2?n:t)}),e}var sw=class{side;raised;root=new V;tip=new hi;hand=new V;fingers=[];shut=0;clock=0;constructor(e,t,n,r){this.side=e,this.raised=t,this.root.position.set(e*.74,t?1.2:1.08,.3);let i=new B(e*.46,t?.4:-.02,.16),a=new B(e*(t?.22:.5),t?.95:-.42,t?.34:.4),o=(e,t,r)=>{let i=t.clone().sub(e),a=aw(new G(r*1.15,r*.8,i.length()+.08,5),n,this.root);a.position.copy(e).addScaledVector(i,.5),a.quaternion.setFromUnitVectors(new B(0,1,0),i.normalize())};o(new B,i,.11),o(i,a,.14),aw(new K(.15,0),n,this.root,i.x,i.y,i.z),this.hand.position.copy(a),this.root.add(this.hand),aw(new K(.3,0).scale(1,1.05,.72),n,this.hand,0,.2,0);for(let t of[-1,1]){let i=new V,a=t===e;i.position.set(t*.15,.34,0),this.hand.add(i),this.fingers.push(i),aw(new Sl(a?.24:.17,.5,5).scale(1,1,.75).translate(0,.14,0).rotateZ(-t*.35),n,i),aw(new Sl(a?.16:.11,.46,5).scale(1,1,.75).translate(0,.14,0).rotateZ(t*.45),r,i,t*.1,.24,0)}this.tip.position.set(0,.75,.05),this.hand.add(this.tip),this.update(0)}snip(){this.shut=1}update(e,t=.3){this.clock+=e,this.shut=Math.max(0,this.shut-e*4);let n=t*(1-Math.min(1,this.shut*1.5));this.fingers[0].rotation.z=n,this.fingers[1].rotation.z=-n;let r=Math.sin(this.clock*2+this.side)*.08;this.hand.rotation.set(this.raised?.55:2.1,0,this.raised?this.side*.35+r:this.side*.5+r)}},cw=class{root=new V;body=new V;legs=[];clock=0;constructor(e,t){this.root.add(this.body),aw(new K(.86,1).scale(1.1,.46,.84),e,this.body,0,1.12,0),aw(new K(.62,1).scale(1.2,.42,.9),t,this.body,0,.98,.06);for(let t=0;t<11;t++){let n=-.5+t/10*4.14;aw(new Sl(.13,.32,4).rotateZ(-Math.PI/2).translate(.08,0,0),e,this.body,Math.cos(n)*.9,1.16,-Math.sin(n)*.68).rotation.set(0,n,.25,`YXZ`)}let n=J(2901074,{emissive:659990}),r=new U({color:0xffffff});for(let e of[-1,1])aw(new G(.045,.06,.5,5),n,this.body,e*.2,1.6,.36).rotation.set(.3,0,-e*.22),aw(new K(.13,1),n,this.body,e*.26,1.86,.44),aw(new K(.035,0),r,this.body,e*.26-.03,1.91,.56);for(let t of[-1,1])for(let n=0;n<4;n++){let r=new V;r.position.set(t*.62,.82,.24-n*.2),r.rotation.y=t*(n-1.3)*.32,this.body.add(r),this.legs.push(r);let i=aw(new G(.06,.085,.5,4),e,r,t*.2,.03,0);i.rotation.z=-t*1.15;let a=aw(new Sl(.075,.92,4).rotateX(Math.PI),e,r,t*.5,-.36,0);a.rotation.z=t*.14}}wear(e){this.body.add(e)}update(e,t,n){this.clock+=e*(n?2.4:1),this.root.rotation.y=t,this.body.position.y=Math.sin(this.clock*3)*.035,this.body.rotation.z=Math.sin(this.clock*1.5)*.04,this.legs.forEach((e,t)=>{e.rotation.z=Math.sin(this.clock*5+t*1.7)*(n?.12:.035)})}},lw=class{root=new V;pos=new B;state=`out`;where=`away`;talking=!1;news=!1;struck=0;glow=0;onFire=()=>{};onCock=()=>{};onStruck=()=>{};onSnip=()=>{};shell=J(0xd27a46,{emissive:3413514});pale=J(0xe8a472,{emissive:3808782});crab=new cw(this.shell,this.pale);left=new sw(1,!1,this.shell,this.pale);right=new sw(-1,!0,this.shell,this.pale);marker=new V;cage=new V;sack=new V;ember;shots=[];clock=0;wait=2;mark=null;stage=0;v=new B;w=new B;yaw=-Math.PI/2;constructor(e,t,n){this.pos.set(t,e.groundBelow(new B(t,8,n),12)?.y??1.5,n),this.root.add(this.crab.root,this.marker,this.cage,this.sack),this.crab.wear(this.left.root),this.crab.wear(this.right.root),this.ember=aw(new lf(.34,1),new U({color:0xff3a2a,fog:!1}),this.right.tip),this.ember.castShadow=!1;let r=J(0xb98248,{emissive:1970696}),i=J(0xe8d8a8,{emissive:3813920});for(let e of[.12,1.7,3.15])aw(new pf(1.6,.09,4,10).rotateX(Math.PI/2),r,this.cage,0,e);for(let e=0;e<10;e++){let t=e/10*6.2832;e!==2&&aw(new G(.05,.05,3.1,4),r,this.cage,Math.cos(t)*1.6,1.6,Math.sin(t)*1.6)}for(let e=0;e<3;e++)aw(new G(.045,.045,3.2,4).rotateZ(Math.PI/2).rotateY(e*1.047),i,this.cage,0,3.18);this.cage.position.copy(this.pos);let a=J(0xc9a86a,{emissive:2891792}),o=J(0xfff0d0,{emissive:6970432});aw(new K(.75,1).scale(1,.85,.9),a,this.sack,0,.55),aw(new G(.34,.5,.35,7),a,this.sack,0,1.15);for(let[e,t,n]of[[0,1.4,.3],[.24,1.34,-.5],[-.25,1.36,.1]])aw(new G(.34,.34,.09,9).rotateX(1.3).rotateY(n*3),o,this.sack,e,t,0);let s=ow();s.position.set(0,1.62,0),s.rotation.set(.12,.5,-.16),this.sack.add(s),this.sack.position.set(t+.5,this.pos.y,n+2.2);let c=new U({color:0xffe23a,fog:!1});this.marker.add(new W(new G(.2,.1,.75,5).translate(0,.55,0),c),new W(new K(.13,0),c));for(let e=0;e<3;e++){let e=new W(new K(.42,1),new U({color:0xff7a62,fog:!1}));e.visible=!1,this.root.add(e),this.shots.push({mesh:e,dir:new B,left:0})}this.root.visible=!1}push(e){if(this.where===`away`||!this.crab.root.visible||e.y>this.pos.y+3)return;let t=this.where===`caged`?2.1:1.45,n=e.x-this.pos.x,r=e.z-this.pos.z,i=Math.hypot(n,r);i<t&&i>.001&&(e.x+=n*(t-i)/i,e.z+=r*(t-i)/i)}ready(){this.struck=this.glow=0,this.mark=null;for(let e of this.shots)e.left=0,e.mesh.visible=!1}update(e,t,n){if(this.clock+=e,this.root.visible=this.where!==`away`,!this.root.visible)return;let r=n.active&&n.level===2,i=this.crab.root;this.cage.visible=this.where===`caged`&&!r,this.sack.visible=this.where===`out`;let a=.3+Math.sin(this.clock*3)*.08;if(r)a=this.fight(n,t);else{i.visible=!0,i.scale.setScalar(1),i.position.copy(this.pos),i.rotation.z=0,this.glow=0;let r=this.pos.distanceTo(t),a=(this.talking||r<8?Math.atan2(t.x-this.pos.x,t.z-this.pos.z):-Math.PI/2+Math.sin(this.clock*.5)*.6)-this.yaw;this.yaw+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-6*e)),(this.wait-=e)<0&&(this.wait=this.talking?.5+Math.random()*.7:1.5+Math.random()*3,(Math.random()<.5?this.left:this.right).snip(),!this.talking&&!n.active&&this.onSnip(r<16))}this.left.update(e,a),this.right.update(e,a),this.ember.visible=this.glow>.01,this.ember.scale.setScalar(this.glow*(1+Math.sin(this.clock*30)*.2));let o=i.rotation.y;this.crab.update(e,this.yaw,this.talking||r),r&&this.stage===9&&(i.rotation.y=o+e*16),this.marker.visible=this.news&&!this.talking&&!n.active,this.marker.position.copy(this.pos).y+=3.5+Math.sin(this.clock*4)*.15;for(let i of this.shots)i.left>0&&(i.left-=e,i.mesh.position.addScaledVector(i.dir,e*25),i.mesh.scale.setScalar(1+Math.sin(this.clock*26)*.12),i.mesh.visible=i.left>0,this.v.copy(t).setY(t.y+1).distanceTo(i.mesh.position)<1.2&&(i.left=0,i.mesh.visible=!1,r&&n.state===`on`&&(this.struck++,this.onStruck(i.mesh.position))))}fight(e,t){let n=e.marks.find(e=>e.path.outlaw&&(e.up||e.popped>0&&e.popped<.9)),r=this.crab.root;if(r.visible=!!n,this.glow=0,!n)return this.mark=null,.3;this.mark!==n&&(this.mark=n,this.stage=0);let i=e.now-n.path.at,a=n.path.fire??1.4;if(r.position.copy(n.pos).y-=1.4,r.scale.setScalar(1.35),r.rotation.z=0,this.yaw=Math.atan2(t.x-n.pos.x,t.z-n.pos.z),n.popped>0)return this.stage=9,r.position.y-=n.popped*3.4,.7;if(this.stage===0&&i>.4&&(this.stage=1,this.onCock()),this.stage===1&&(this.glow=gn.smoothstep(i,.4,a),i>=a)){this.stage=2,this.right.snip();let e=this.shots.find(e=>e.left<=0);e&&(this.right.tip.getWorldPosition(e.mesh.position),e.dir.copy(this.w.copy(t).setY(t.y+1)).sub(e.mesh.position),e.left=e.dir.length()/25+.35,e.dir.normalize(),e.mesh.visible=!0,this.onFire(e.mesh.position))}return this.stage===1?.3+this.glow*.5:.3}},uw={x:9,z:0,r:4.6,seconds:45,hard:50,reload:.3},dw=[],fw=[],pw=dw,mw=(e,t,n,r,i,a,o={})=>pw.push({kind:e,at:t,a:n,d:r,h:i,life:a,...o});[-6,0,6].forEach((e,t)=>mw(`rise`,t*.5,e,13,3,6)),mw(`toss`,6.5,-9,15,9.5,3.8,{to:5}),mw(`toss`,8,9,15,9.5,3.8,{to:-5});for(let e=0;e<3;e++)mw(`line`,11+e*.9,-10,17,5,5,{to:10});[-8,8,-3,3].forEach((e,t)=>mw(`rise`,16.5+t*.5,e,19,3.4,5)),mw(`line`,17.5,10,13,5.2,6,{to:-10,tourist:!0}),mw(`toss`,23,-3,14,10,4,{to:-7}),mw(`toss`,23.4,3,14,10,4,{to:7}),mw(`toss`,25,0,16,10,4.8,{to:0,gold:!0});for(let e=0;e<4;e++)mw(`line`,28+e*.8,10,16,6.5,5,{to:-10});[-7,0,7].forEach((e,t)=>mw(`rise`,33+t*.4,e,23,4,5)),mw(`line`,33.5,-10,14,4.6,5.5,{to:10,tourist:!0}),[-8,6,-2,9].forEach((e,t)=>mw(`toss`,37.2+t*.8,e,14+t,10,4,{to:e*-.4})),mw(`line`,40.5,-10,18,9,4,{to:10,gold:!0}),pw=fw;var hw=(e,t,n,r)=>mw(`peek`,e,t,n,1.1,r+1.1,{outlaw:!0,fire:r});[-8,3,-3,8].forEach((e,t)=>mw(`rise`,t*.3,e,15,3.2,3.2)),hw(3.4,0,15,1.6),mw(`toss`,7,-9,15,12.5,2.9,{to:4}),mw(`toss`,7.4,9,15,12.5,2.9,{to:-4}),mw(`toss`,8.4,-4,17,13,2.9,{to:7}),mw(`toss`,8.8,4,17,13,2.9,{to:-7});for(let e=0;e<6;e++)mw(`line`,11.4+e*.5,e%2?10:-10,16+e%2*2,e%2?6.4:3.8,3.3,{to:e%2?-10:10,tourist:e===2||e===5});hw(15.8,-7,17,1.5),mw(`rise`,16,5,20,4,3),mw(`rise`,16.4,8,20,3,3),[-9,-3,3,9].forEach((e,t)=>mw(`rise`,19.2+t*.25,e,23,4.4,3)),mw(`line`,19,-9,13,4.4,4,{to:9,tourist:!0}),[-8,6,0,-5,9].forEach((e,t)=>mw(`toss`,23+t*.4,e,15+t,12.5,2.8,{to:e*-.6})),mw(`toss`,25.4,0,16,13,3,{gold:!0}),hw(27.6,7,16,1.35),mw(`line`,27.8,10,12.5,3.2,3.6,{to:-4,tourist:!0});for(let e=0;e<8;e++)mw(`line`,30.6+e*.42,e%2?-10:10,15+e%3*2,3.4+e%4*1.5,3,{to:e%2?10:-10});hw(35,-4,14,1.25),[-9,9,2].forEach((e,t)=>mw(`rise`,35.4+t*.3,e,21,4,2.6)),mw(`line`,38.2,-10,18,8,2.8,{to:10,gold:!0}),mw(`line`,38.8,10,14,4.4,3.4,{to:-10,tourist:!0}),mw(`line`,39.4,10,18,6.5,2.8,{to:-10,gold:!0}),hw(41.8,4,14,1.15),[-6,0,7,-9].forEach((e,t)=>mw(`rise`,42+t*.3,e,18,3.6,2.6)),[-8,8,-4,4,0,-7].forEach((e,t)=>mw(`toss`,45.2+t*.3,e,14+t%3*2,12.5,2.8,{to:e*-.5,tourist:t===3})),dw.reduce((e,t)=>e+(t.tourist?0:t.gold?3:1),0);var gw=gn.smoothstep,_w=class{tank;group=new V;state=`off`;clock=0;score=0;tourists=0;hits=0;shotsFired=0;aimed=null;onPop=()=>{};onMiss=()=>{};onGo=()=>{};onEnd=()=>{};level=1;now=-1;all=[[],[]];shots=[];ring=new V;wait=0;ray=new Es;v=new B;w=new B;floor;constructor(e){this.tank=e,this.floor=e.groundBelow(new B(uw.x,8,uw.z),12)?.y??1.5;let t=J(0xfff0d0,{emissive:9075292}),n=J(0xe8503a,{emissive:8002576}),r=J(0xffc21a,{emissive:0xa06a00}),i=J(0xffffff,{emissive:9079434}),a=(e,t,n,r=0,i=0,a=0)=>{let o=new W(e,t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o},o=new U({color:0xd8fbff,transparent:!0,opacity:.35,depthWrite:!1});for(let[e,s]of[dw,fw].entries())for(let c of s){let s=new V;s.visible=!1,this.group.add(s);let l={path:c,root:s,pos:new B,up:!1,claimed:!1,popped:0,worth:c.tourist?-2:c.gold||c.outlaw?3:1};if(this.all[e].push(l),!c.outlaw){if(c.tourist){let e=J(0xffd83a,{emissive:6967296}),t=J(4892927,{emissive:1194598}),n=J(1381660);a(new K(.8,1).scale(.55,.8,1.2),e,s),a(new Sl(.55,.8,4).scale(.3,1,1).rotateX(Math.PI/2),e,s,0,0,-1.15),a(new G(.62,.7,.1,8),i,s,0,.62,.2),a(new G(.32,.38,.32,8),t,s,0,.8,.2);for(let e of[-1,1])a(new K(.13,1),n,s,e*.4,.18,.55);a(new bl(.5,.34,.26),n,s,0,-.62,.5),a(new G(.12,.12,.2,6).rotateX(Math.PI/2),i,s,0,-.62,.68),l.bubble=new W(new K(1.6,1),o),l.bubble.visible=!1,s.add(l.bubble)}else{let o=c.gold?r:t,l=c.gold?i:n;a(new G(.95,1.02,.24,11).rotateX(Math.PI/2),o,s);for(let e=0;e<5;e++)for(let t of[-1,1])a(new lf(.3,0).scale(.5,1.05,.25).translate(0,.46,0).rotateZ(e*1.2566),l,s,0,0,t*.12);a(new lf(.14,0),l,s,0,0,.14),c.gold?s.userData.size=.85:e&&(s.userData.size=.88)}}}let s=new U({color:0xe6fdff,transparent:!0,opacity:.85});for(let e=0;e<8;e++){let e=new W(new K(.3,1),s);e.visible=!1,this.group.add(e),this.shots.push({mesh:e,from:new B,to:new B,mark:null,t:1,time:1})}let c=new U({color:0xffe9a8});for(let t=0;t<16;t++){let n=t/16*6.2832,r=uw.x+Math.sin(n)*(uw.r+.5),i=uw.z+Math.cos(n)*(uw.r+.5);a(new K(.16,0),c,this.ring,r,(e.groundBelow(this.v.set(r,8,i),12)?.y??this.floor)+.1,i)}this.ring.visible=!1,this.group.add(this.ring)}get marks(){return this.all[this.level-1]}get seconds(){return this.level===2?uw.hard:uw.seconds}get active(){return this.state!==`off`}get left(){return this.state===`on`?1-this.clock/this.seconds:+(this.state===`ready`)}start(e=1){this.stop(),this.level=e,this.state=`ready`,this.now=-1,this.clock=this.score=this.tourists=this.hits=this.shotsFired=0,this.wait=0,this.ring.visible=!0;for(let e of this.marks)e.up=e.claimed=e.root.visible=!1,e.popped=0,e.bubble&&(e.bubble.visible=!1)}stop(){this.state=`off`,this.aimed=null,this.ring.visible=!1;for(let e of this.marks)e.root.visible=e.up=!1;for(let e of this.shots)e.t=e.time,e.mesh.visible=!1}hold(e,t){let n=e.x-uw.x,r=e.z-uw.z,i=Math.hypot(n,r),a=i-(this.state===`ready`?1.5:uw.r);if(a>0){let o=Math.min(a,Math.max(14*t,a<.5?a:0))/i;e.x-=n*o,e.z-=r*o}}find(e,t){this.ray.origin.setFromMatrixPosition(e.matrixWorld),e.getWorldDirection(this.ray.direction);let n=null,r=1,i=this.w.subVectors(t,this.ray.origin).dot(this.ray.direction);for(let e of this.marks){if(!e.up||e.claimed)continue;let t=this.v.subVectors(e.pos,this.ray.origin).dot(this.ray.direction);if(t<i)continue;let a=this.ray.distanceToPoint(e.pos)/(e.path.tourist?.85:(e.path.gold?.8:1)+Y.aimHelp);a<r&&this.tank.rayDistance(this.ray.origin,this.v.copy(e.pos).sub(this.ray.origin).normalize(),t)>t-1&&(r=a,n=e)}return n}shoot(e,t,n){if(this.state!==`on`||this.wait>0)return!1;this.wait=uw.reload,this.shotsFired++;let r=this.shots.find(e=>e.t>=e.time);if(!r)return!1;let i=this.find(e,t);return r.mark=i,r.from.copy(n),i?(i.claimed=!0,r.to.copy(i.pos)):r.to.copy(this.ray.origin).addScaledVector(this.ray.direction,this.tank.rayDistance(this.ray.origin,this.ray.direction,48)),r.t=0,r.time=Math.max(.08,r.from.distanceTo(r.to)/75),r.mesh.visible=!0,!0}update(e,t,n){if(this.state===`off`)return;if(this.clock+=e,this.wait-=e,this.state===`ready`&&this.clock>2.6)this.state=`on`,this.clock=0,this.onGo();else if(this.state===`on`&&this.clock>=this.seconds)this.state=`over`,this.clock=0;else if(this.state===`over`&&this.clock>1.1){this.stop(),this.onEnd();return}let r=this.now=this.state===`on`?this.clock:this.state===`over`?this.seconds+this.clock:-1;for(let t of this.marks){let n=t.path,i=r-n.at,a=t.root,o=a.userData.size??1;if(t.popped>0){t.popped+=e,t.bubble?(a.position.y+=e*5,a.rotation.y+=e*3,a.visible=t.popped<2.5):(a.scale.setScalar(o*(1+t.popped*5)),a.visible=t.popped<.1);continue}if(t.up=a.visible=i>0&&i<n.life,!t.up)continue;let s=i/n.life,c,l=n.a+((n.to??n.a)-n.a)*s;c=n.kind===`peek`?-1.8+(n.h+1.8)*gw(i,0,.35)*(1-gw(i,n.life-.35,n.life)):n.kind===`rise`?-1.6+(n.h+1.6)*gw(i,0,.45)*(1-gw(i,n.life-.45,n.life))+Math.sin(i*3+n.a)*.12:n.kind===`toss`?-1.2+n.h*i*(1-s):n.h+Math.sin(i*2.4+n.at)*.9,t.pos.set(uw.x-n.d,this.floor+c,uw.z-l),a.position.copy(t.pos),a.scale.setScalar(o),n.tourist?a.rotation.set(0,(n.to??0)>n.a?Math.PI:0,Math.sin(i*5)*.12):a.rotation.set(0,Math.PI/2+Math.sin(i*2.5)*.4,n.kind===`toss`?i*3:Math.sin(i*2)*.2,`YXZ`)}for(let t of this.shots)if(t.t<t.time){t.t+=e,t.mark&&t.to.copy(t.mark.pos);let n=Math.min(1,t.t/t.time);if(t.mesh.position.lerpVectors(t.from,t.to,n),t.mesh.scale.setScalar(.6+n*.9),n<1)continue;if(t.mesh.visible=!1,!t.mark){this.onMiss(t.to);continue}let r=t.mark;r.popped=1e-4,r.up=!1,r.bubble?(r.bubble.visible=!0,this.tourists++):this.hits++,this.score=Math.max(0,this.score+r.worth),this.onPop(r.pos,r.worth)}this.aimed=this.state===`on`?this.find(t,n):null}},vw=.1,yw=.12,bw=.75,xw=1.6,Sw=.45,Cw=gn.smoothstep,ww=class{sheriff;spare;tank;group=new V;state=``;times=0;byOutlaw=!1;onFire=()=>{};onStruck=()=>{};onBack=()=>{};loose=new V;bubble=new W(new K(.3,1),new U({color:0xe6fdff,transparent:!0,opacity:.85}));t=0;from=new B;rest=new B;grip=new B;v=new B;dir=new B;constructor(e,t,n){this.sheriff=e,this.spare=t,this.tank=n;let r=new _C(0xffa02e);r.root.position.set(.08,0,-.95),r.update(0),this.loose.rotation.order=`YXZ`,this.loose.add(r.root),this.group.add(this.bubble,this.loose),this.reset()}get busy(){return this.state!==``}get emptyHanded(){return this.state===`fall`||this.state===`lie`||this.state===`back`}reset(){this.next(``),this.bubble.visible=this.loose.visible=this.sheriff.drawing=!1}aimedAt(e,t){let n=e.position;e.getWorldDirection(this.dir),this.v.copy(this.sheriff.pos).sub(n).y+=1.3;let r=this.v.dot(this.dir);if(r<this.from.subVectors(t,n).dot(this.dir))return!1;let i=this.v.x-this.dir.x*r,a=this.v.y-this.dir.y*r,o=this.v.z-this.dir.z*r;return Math.hypot(i,o)<1.15&&Math.abs(a)<1.75&&this.tank.rayDistance(n,this.v.normalize(),r)>r-1}drop(e,t,n){let{loose:r,from:i,rest:a}=this,o=this.v.subVectors(e,t).setY(0);o.length()<.01&&o.set(1,0,0),o.normalize(),i.copy(n),a.set(e.x-o.x*.8+o.z*2.6,e.y,e.z-o.z*.8-o.x*2.6),a.y=(this.tank.groundBelow(this.v.copy(a).setY(e.y+3),8)?.y??e.y)+.3,this.spare.root.getWorldQuaternion(r.quaternion),r.position.copy(n),r.visible=!0,this.next(`fall`),this.onStruck(i)}knock(e,t){this.busy||(this.byOutlaw=!0,this.drop(e,t,this.spare.root.localToWorld(this.grip.set(-.08,0,.95))))}start(){this.byOutlaw=!1,this.next(`draw`),this.times++,this.sheriff.drawing=!0}next(e){this.state=e,this.t=0}update(e,t){if(!this.state)return;this.t+=e;let{t:n,loose:r,bubble:i,from:a,rest:o}=this,s=this.spare.root.localToWorld(this.grip.set(-.08,0,.95));if(this.state===`draw`)n>=vw&&(this.sheriff.claw.snap(),this.sheriff.claw.tip.getWorldPosition(a),i.position.copy(a),i.visible=!0,this.next(`shot`),this.onFire(a));else if(this.state===`shot`){let e=Math.min(1,n/yw);if(i.position.lerpVectors(a,s,e),i.scale.setScalar(.8+e*.7),e<1)return;i.visible=!1,this.drop(t,this.sheriff.pos,s)}else if(this.state===`fall`){let e=Math.min(1,n/bw);r.position.lerpVectors(a,o,e).y+=Math.sin(e*Math.PI)*2.6,r.rotation.x=-e*Math.PI*4,r.rotation.z=e*1.3,e>=1&&this.next(`lie`)}else if(this.state===`lie`)n>=xw&&(a.copy(r.position),this.next(`back`));else{let e=Cw(n/Sw,0,1);r.position.lerpVectors(a,s,e).y+=Math.sin(e*Math.PI)*.8,r.rotation.z=1.3*(1-e),n>=Sw&&(this.reset(),this.onBack(s))}}},Tw=e=>document.getElementById(e),Ew=class{sound;onNewGame;onToggle;box=Tw(`menu`);asking=!1;opened=0;held=!0;constructor(e,t,n){this.sound=e,this.onNewGame=t,this.onToggle=n,Tw(`menu-button`).onclick=()=>this.show(),Tw(`menu-continue`).onclick=Tw(`menu-keep`).onclick=()=>this.back(),Tw(`menu-new`).onclick=()=>this.ask(!0),Tw(`menu-sound`).onclick=()=>{this.sound.muted=!this.sound.muted,this.label()},Tw(`menu-erase`).onclick=()=>this.onNewGame(),this.box.addEventListener(`cancel`,e=>{e.preventDefault(),performance.now()-this.opened>300&&this.back()}),this.box.addEventListener(`close`,()=>{document.activeElement?.blur(),this.onToggle(!1)})}timed=()=>!1;onStop=()=>{};get open(){return this.box.open}show(e=!1){this.open||(this.opened=performance.now(),this.held=!0,this.asking=!1,this.label(),document.exitPointerLock?.(),this.box.showModal(),this.ask(e),this.straight=e,this.onToggle(!0))}close(){this.open&&this.box.close()}straight=!1;back(){this.asking&&!this.straight?this.ask(!1):this.close()}label(){Tw(`menu-stop`).hidden=!this.timed(),Tw(`menu-stop`).onclick=()=>{this.close(),this.onStop()},Tw(`menu-sound`).textContent=`Sound: ${this.sound.muted?`off`:`on`}`}ask(e){let t=this.asking;this.asking=e,Tw(`menu-main`).hidden=e,Tw(`menu-ask`).hidden=!e,Tw(e?`menu-keep`:t?`menu-new`:`menu-continue`).focus()}update(){let e=navigator.getGamepads?.().find(e=>e?.mapping===`standard`);if(!e)return;let t=t=>e.buttons[t].pressed,n=e.axes[1],r=t(12)||n<-.5,i=t(13)||n>.5,a=r||i||t(0)||t(1);if(a&&!this.held){if(r||i){let e=[...this.box.querySelectorAll(`button`)].filter(e=>e.offsetParent);e[(e.indexOf(document.activeElement)+(i?1:e.length-1))%e.length].focus()}else t(0)?document.activeElement.click():this.back()}this.held=a}},eT=`Frog`,tT=[`Ribbit.`,`Sorry. That slipped out. I am trying to be taken seriously here.`,`Yes, I am a frog. Yes, in an aquarium. No, I do not know either.`,`Up here is the nice part. Down there is the deep. I have been down once, by accident.`,`If you fall in, bounce on the jellyfish by the shipwreck. They go all the way back up. Hold jump to go higher.`],nT=[[`My cousins are cars.`,`Lovely family. We do not see them much any more.`,`They parked in the wrong place, and they all got toad.`],[`Everybody asks if I will turn into a prince.`,`I looked into it. The paperwork is terrible.`],[`You call that a jump? It is good. I am just a professional.`],[`The jellyfish do not mind being bounced on.`,`I asked. They said nothing, very calmly.`],[`I used to be a tadpole. All head, no plans.`,`Now I have legs, and still no plans.`],[`Ribbit.`,`...That one was on purpose.`]],rT=e=>nT[e%nT.length],iT=[`Ribbit. No. No ribbit today. I have been ROBBED.`,`You see that Twingo over there? That is my cousin Renée.`,`I told you my cousins are cars. Nobody ever listens to the frog.`,`She does not start without her keys. And Harold has them.`,`Harold is a sea hare. Long ears, no manners, and very fast. For a slug.`,`He runs out of breath, though. Corner him, or jump ahead of him. And bring back those keys!`],aT=[[[`He is still up here with us. I can hear the jingling.`,`Do not run after him. Run to where he is GOING.`],[`When his ears drop, he is out of breath. That is your moment.`]],[[`Down the hole? With MY keys?`,`Jump in after him. I would come along, but I have a thing. All day.`],[`He is under the shelf. It is dark, he is purple. Follow the jingling.`]],[[`By the shipwreck, you say. Jump over the ship and cut him off.`,`Do not ask the captain for help. Eight arms, and he never lends a hand.`],[`Long jumps! Long jumps are faster than a slug. Write that down.`]]],oT=(e,t)=>aT[e][t%2],sT=[`My keys! Ribbit! That one was on purpose.`,`Harold says sorry? Harold says that every year.`,`Right. Key in. Little turn. Come on, Renée...`],cT=[[`Renée has not said thank you yet.`,`She does not say much. More of a listener.`],[`You can jump on her roof. It is canvas. Very chic in 1993.`,`She has never complained.`],[`One flat tyre, and Harold swears it was not him.`,`She is not going anywhere anyway. We are in an aquarium.`]],lT=e=>e%2?rT(e>>1):cT[(e>>1)%cT.length],uT=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,dT=class{tank;root=new V;pos=new B;state=`out`;talking=!1;news=!1;onHop=e=>{};body=new V;legs=[];throat;lids=[];marker=new V;home;from=new B;to=new B;hop=1;wait=3;yaw=0;clock=0;v=new B;constructor(e,t,n,r){this.tank=e,this.pos.set(t,e.groundBelow(this.v.set(t,n,r),12)?.y??n,r),this.home=this.pos.clone(),this.root.add(this.body,this.marker);let i=J(6278975,{emissive:1194504}),a=J(3840564,{emissive:666120}),o=J(0xf0f2b0,{emissive:3815960}),s=new U({color:0xffffff}),c=new U({color:526346}),l=(e,t,n,r=0,i=0,a=0)=>{let o=new W(e,t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o};l(new K(1,1).scale(.95,.72,1.1),i,this.body,0,.85,-.15).rotation.x=-.35,l(new K(1,1).scale(1.05,.55,.75),i,this.body,0,1.4,.5),l(new K(1,1).scale(.78,.55,.6),o,this.body,0,.85,.42),this.throat=l(new K(.5,1).scale(1.15,.7,.8),o,this.body,0,1.12,.82);for(let e of[-1,1])l(new bl(.06,.05,.04),c,this.body,e*.14,1.62,1.17);for(let[e,t,n,r]of[[.35,1.52,-.45,.2],[-.3,1.42,-.7,.24],[.1,1.2,-1.05,.16]])l(new K(r,0).scale(1,.5,1),a,this.body,e,t,n);for(let e of[-1,1]){l(new K(.36,1),i,this.body,e*.56,1.86,.55),l(new K(.29,1),s,this.body,e*.6,1.92,.7),l(new bl(.3,.12,.08),c,this.body,e*.62,1.92,.96);let t=l(new K(.33,1),a,this.body,e*.6,1.93,.72);t.visible=!1,this.lids.push(t);let n=new V;n.position.set(e*.75,.65,-.55),this.body.add(n),this.legs.push(n);let r=l(new K(.5,0).scale(.6,.75,1.15),i,n,e*.22,.05,.15);r.rotation.x=-.5,l(new bl(.24,.2,1),a,n,e*.34,-.42,.1);for(let t of[-.4,0,.4])l(new Sl(.12,.6,3).rotateX(Math.PI/2).scale(1,.5,1),a,n,e*.34+Math.sin(t)*.35,-.55,.75).rotation.y=t;let o=l(new G(.13,.1,.85,5),i,this.body,e*.72,.45,.72);o.rotation.z=e*.2;for(let t of[-.5,0,.5])l(new Sl(.08,.4,3).rotateX(Math.PI/2).scale(1,.5,1),a,this.body,e*.8+Math.sin(t)*.2,.07,.9).rotation.y=t}let u=new U({color:0xffe23a,fog:!1});this.marker.add(new W(new G(.2,.1,.75,5).translate(0,.55,0),u),new W(new K(.13,0),u))}push(e){if(e.y>this.pos.y+2.1||e.y<this.pos.y-2.3)return;let t=e.x-this.pos.x,n=e.z-this.pos.z,r=Math.hypot(t,n);r<1.7&&r>.001&&(e.x+=t*(1.7-r)/r,e.z+=n*(1.7-r)/r)}pick(e){let t=Math.random()*6.283,n=2.2+Math.random()*1.8,r=this.pos.x+Math.sin(t)*n,i=this.pos.z+Math.cos(t)*n;if(Math.hypot(r-this.home.x,i-this.home.z)>6||Math.hypot(r-e.x,i-e.z)<3)return!1;let a=this.tank.groundBelow(this.v.set(r,this.pos.y+4,i),8);return!a||Math.abs(a.y-this.pos.y)>1?!1:(this.from.copy(this.pos),this.to.set(r,a.y,i),!0)}update(e,t){this.clock+=e;let n=Math.hypot(t.x-this.pos.x,t.z-this.pos.z)<6&&Math.abs(t.y-this.pos.y)<5,r=0;if(this.hop<1){this.hop=Math.min(1,this.hop+e/.55);let t=this.hop;this.pos.lerpVectors(this.from,this.to,t).y+=Math.sin(t*Math.PI)*1.9,this.yaw=uT(this.yaw,Math.atan2(this.to.x-this.from.x,this.to.z-this.from.z),1-Math.exp(-14*e)),r=Math.cos(t*Math.PI*2)*-.12,t>=1&&(this.wait=1.5+Math.random()*4)}else r=this.wait>0?Math.sin(this.clock*2.2)*.02:0,n||this.talking?(this.yaw=uT(this.yaw,Math.atan2(t.x-this.pos.x,t.z-this.pos.z),1-Math.exp(-5*e)),this.wait=Math.max(this.wait,1.2)):(this.wait-=e)<0&&(this.pick(t)?(this.hop=0,this.onHop(Math.hypot(t.x-this.pos.x,t.y-this.pos.y,t.z-this.pos.z)<22)):this.wait=.3);this.root.position.copy(this.pos),this.root.rotation.y=this.yaw,this.body.scale.set(1-r*.5,1+r,1-r*.5);let i=this.hop<1?Math.sin(this.hop*Math.PI):0;this.body.rotation.x=-i*.3,this.legs.forEach(e=>{e.rotation.x=i*1.5});let a=this.talking?.5+.5*Math.sin(this.clock*11):Math.max(0,Math.sin(this.clock*1.7))**6;this.throat.scale.setScalar(1+a*.45);let o=this.clock%3.7<.13;this.lids.forEach(e=>{e.visible=o}),this.marker.visible=this.news&&!this.talking,this.marker.position.y=2.9+Math.sin(this.clock*4)*.15}},fT=`Harold`,pT=[`Okay! Okay. You got me.`,`I was never going to drive it. I am a slug. I cannot reach the pedals.`,`I just like how they jingle when I run.`,`Here. Tell the frog I am sorry. And his cousin has a flat tyre. That one was not me.`],mT=[[`Sea hare. Not a rabbit. Not a snail either.`,`I gave up my shell for speed. Worth it.`],[`Best chase I ever had. Same time tomorrow?`,`No? Good. I am exhausted.`],[`I am getting my own bell. For the jingling.`,`I asked the captain. He says it is his ship's bell. We are in talks.`]],hT=e=>mT[e%mT.length],gT=[`slippery! he dived down the hole`,`ink again! he is off to the shipwreck`],_T=[`in the shallows`,`under the shelf`,`by the shipwreck`],vT=[[-8,-14],[-14,8],[18,12]],yT=14,bT=20,xT=Math.PI*2,ST=(e,t,n,r=0,i=0,a=0)=>{let o=new W(e,t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o};function CT(){let e=new V,t=J(0xffd23e,{emissive:8015872}),n=J(0xe8eef4,{emissive:5264988});ST(new pf(.2,.04,4,8),n,e,0,-.18);for(let[r,i]of[[-1,t],[1,n]]){let t=new V;t.position.y=-.34,t.rotation.z=r*.35,e.add(t),ST(new G(.17,.17,.07,6).rotateX(Math.PI/2),i,t,0,-.12),ST(new bl(.09,.5,.06),i,t,0,-.48);for(let e of[-.52,-.66])ST(new bl(.14,.07,.06),i,t,.1,e)}return ST(new K(.16,0).scale(1,1.1,.5),J(6278975,{emissive:1853968}),e,0,-.55,.06),e}var wT=class{reef;root=new V;pos=new B;state=`run`;talking=!1;on=!1;grabs=0;tired=!1;fleeing=!1;get busy(){return this.dash>0||this.leaps.length>0}onGrab=()=>{};onHop=()=>{};onDive=()=>{};keys=CT();body=new V;ears=[];wings=[];lids=[];from=new B;to=new B;k=1;time=1;high=0;leaps=[];dash=0;breath=1;wait=1;yaw=0;clock=0;v=new B;eye=new B;guess=new B;last=new B;go=new z;constructor(e){this.reef=e,this.root.add(this.body),this.root.visible=!1;let t=J(0x9a4fb8,{emissive:2887482}),n=J(0xf2b8e0,{emissive:4858946}),r=J(0xd765b8,{emissive:4199482,side:2}),i=new U({color:0xffffff}),a=new U({color:526346});ST(new K(1,1).scale(.78,.72,1.1),t,this.body,0,.72,-.3),ST(new K(1,1).scale(.72,.3,1.25),n,this.body,0,.28,-.1),ST(new Sl(.42,1,6).rotateX(-Math.PI/2),t,this.body,0,.4,-1.6),ST(new K(.6,1).scale(.95,.95,1),t,this.body,0,1.15,.75),ST(new K(.34,1).scale(1.15,.75,.8),n,this.body,0,.98,1.2);for(let[e,t,r,i]of[[.5,1.15,-.3,.16],[-.45,1.2,-.7,.2],[.2,1.3,-1,.14],[-.55,.95,.05,.13]])ST(new K(i,0),n,this.body,e,t,r);for(let e of[-1,1]){let o=new V;o.position.set(e*.27,1.55,.6),this.body.add(o),this.ears.push(o),ST(new Sl(.2,1.35,5).scale(1,1,.6).translate(0,.62,0),t,o),ST(new Sl(.11,1,4).scale(1,1,.5).translate(0,.52,.07),n,o),ST(new Sl(.12,.5,5).rotateX(1.1),n,this.body,e*.38,.95,1.42).rotation.y=e*.5,ST(new K(.2,1),i,this.body,e*.36,1.32,1.12),ST(new K(.11,1),a,this.body,e*.39,1.33,1.27);let s=ST(new K(.225,1),t,this.body,e*.36,1.34,1.12);s.visible=!1,this.lids.push(s);let c=[];for(let t=0;t<5;t++){let n=-1.15+t*.36,r=n+.36,i=t%2?.75:.5,a=t%2?.5:.75;c.push(0,0,n,e*i,.3,n,e*a,.3,r,0,0,n,e*a,.3,r,0,0,r)}let l=new So;l.setAttribute(`position`,new so(c,3)),l.computeVertexNormals(),this.wings.push(ST(l,r,this.body,e*.5,1.02,.1))}this.keys.position.set(0,.92,1.45),this.body.add(this.keys)}begin(e){this.on=this.root.visible=!0,this.grabs=Math.min(e,2),this.state=`run`,this.keys.visible=!0,this.spot(this.grabs)}retire(e=!1){this.on=this.root.visible=!0,e&&this.spot(2),this.grabs=3,this.state=`out`,this.keys.visible=this.fleeing=this.tired=!1,this.dash=0,this.leaps.length=0}spot(e){let[t,n]=vT[e];this.pos.set(t,this.floor(t,e?3:41,n)??(e?1.5:40),n),this.k=1,this.wait=.5,this.dash=0,this.leaps.length=0,this.breath=1,this.fleeing=this.tired=!1}floor(e,t,n){let r=this.reef.groundBelow(this.v.set(e,t+2.4,n),5.2);return r&&r.normalY>.72?r.y:null}inside(e,t){return Math.abs(e)>56||Math.abs(t)>30.5?!1:this.dash?this.grabs!==1||e9(e,t)>1:this.grabs===0?e9(e,t)>2.2:this.grabs===1?e<1&&Math.hypot(e+23.5,t-4)>3.6:e>14&&t>-1}reach(e,t,n,r){let i=e.x+t*r,a=e.z+n*r;if(!this.inside(i,a))return null;let o=this.floor(i,e.y,a);if(o===null||Math.abs(o-e.y)>1.9)return null;this.eye.set(e.x,e.y+1,e.z),this.v.set(t*r,o-e.y,n*r);let s=this.v.length();return this.reef.rayDistance(this.eye,this.v.divideScalar(s),s+1)>s+.9?o:null}hopTo(e,t,n,r,i){this.go.set(e-this.pos.x,n-this.pos.z).normalize(),this.from.copy(this.pos),this.to.set(e,t,n),this.k=0,this.time=r,this.high=i}choose(e,t,n,r){let i=-1/0,a=0,o=0,s=0;for(let t=0;t<16;t++){let n=t/16*xT+this.clock,c=Math.sin(n),l=Math.cos(n),u=this.reach(this.pos,c,l,e);if(u===null)continue;let d=this.pos.x+c*e,f=this.pos.z+l*e,p=r(d,u,f,c,l);p>i&&(i=p,a=d,o=u,s=f)}return i!==-1/0&&(this.hopTo(a,o,s,t,n),!0)}next=new B;flee(e){let t=this.guess,n=this.tired?.4:.3,r=(e,n)=>Math.min(24,Math.hypot(e-t.x,n-t.z));return this.choose(e*n,n,this.tired?.5:1,(e,t,n,i,a)=>{let o=-6;this.next.set(e,t,n);for(let t=0;t<8;t++){let i=t/8*xT,a=Math.sin(i),s=Math.cos(i);this.reach(this.next,a,s,6)!==null&&(o=Math.max(o,r(e+a*6,n+s*6)))}return r(e,n)*.6+o+(i*this.go.x+a*this.go.y)*1.6})}dodge(e){if(this.tired||this.breath<.3)return!1;let t=(t,n)=>Math.hypot(t-e.x,n-e.z),n=e.x-this.pos.x,r=e.z-this.pos.z,i=Math.hypot(n,r)||1,a=this.choose(9,.5,4.2,(e,a,o,s,c)=>{let l=0;this.next.set(e,a,o);for(let e=0;e<6;e++){let t=e/6*xT;this.reach(this.next,Math.sin(t),Math.cos(t),6)!==null&&l++}return t(e,o)*.5+l*1.5+(s*n+c*r)/i*2});return a&&(this.breath-=Y.thiefDodge),a}bolt(e){this.dash+=e;let t=this.grabs===1?x7:{x:vT[2][0],z:vT[2][1]},n=Math.hypot(t.x-this.pos.x,t.z-this.pos.z),r=this.dash>5;if(this.grabs===1&&(n<15||r)){let[e,t]=vT[1],n=this.floor(e,4,t)??1.5;return this.leaps.push({to:new B(x7.x+3,41,x7.z+1),time:.7,high:6},{to:new B(e,n,t),time:1.3,high:0}),this.dash=0,this.onDive()}this.grabs===2&&(n<4||r)?(r&&this.leaps.push({to:new B(t.x,this.floor(t.x,4,t.z)??1.5,t.z),time:1.2,high:9}),this.dash=0):this.choose(5,.24,1.2,(e,n,r,i,a)=>-Math.hypot(t.x-e,t.z-r)+(i*this.go.x+a*this.go.y)*1.2)||(this.dash=9)}update(e,t,n,r){if(!this.on)return;this.clock+=e;let i=t.x-this.pos.x,a=t.z-this.pos.z,o=Math.hypot(i,a),s=t.y-this.pos.y,c=Math.abs(s)<14?o:99,l=this.state===`run`;l&&!r&&!this.dash&&!this.leaps.length&&this.k>0&&o<1.75&&s>-2&&s<2&&(this.grabs++,this.grabs<3?(this.dash=.001,this.fleeing=this.tired=!1,this.breath=1,this.k=1):this.retire(),this.onGrab(this.grabs)),l&&this.state===`run`&&!r&&(this.fleeing&&!this.dash?(this.breath-=e/Y.thiefBreath*(this.tired?-Y.thiefBreath/Y.thiefRest:1),this.breath<=0?this.tired=!0:this.breath>=1&&(this.tired=!1)):this.fleeing||(this.breath=Math.min(1,this.breath+e/5),this.breath>=.8&&(this.tired=!1)),this.dash||(this.fleeing=c<(this.fleeing?bT:yT)));let u=this.leaps.length>0;if(this.k>=1&&u){let e=this.leaps[0];this.hopTo(e.to.x,e.to.y,e.to.z,e.time,e.high)}if(this.k<1){this.k=Math.min(1,this.k+e/this.time);let n=this.k,r=u&&!this.high;this.last.copy(this.pos),this.pos.lerpVectors(this.from,this.to,n),r?this.pos.y=this.from.y+(this.to.y-this.from.y)*n*n:this.pos.y+=Math.sin(n*Math.PI)*this.high,n>=1&&(u&&this.leaps.shift(),this.onHop(this.pos.distanceTo(t)),this.wait=this.fleeing?0:.6+Math.random()*1.6)}if(this.k>=1&&!this.leaps.length&&(!r||this.dash)){if(this.dash)this.bolt(e+this.time);else if(this.fleeing)this.guess.copy(t).addScaledVector(n,.3),!(c<4.2&&this.dodge(t))&&!this.flee(this.tired?Y.thiefSpeed*.5:Y.thiefSpeed+this.grabs*.4)&&(this.wait=.2);else if((this.wait-=e)<0&&!(this.state===`out`&&c<7)){let e=Math.random()*xT;this.choose(2.2,.45,.7,(t,n,r,i,a)=>i*Math.sin(e)+a*Math.cos(e)),this.wait=1}}let d=(this.k<1&&(this.fleeing||this.dash||u||c>16)?Math.atan2(this.go.x,this.go.y):c<24?Math.atan2(i,a):this.yaw)-this.yaw;this.yaw+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-13*e));let f=this.k<1?Math.sin(this.k*Math.PI):0,p=this.tired?Math.sin(this.clock*13)*.07:Math.sin(this.clock*2.4)*.02,m=this.fleeing||this.dash?f*.16:f*.06;this.root.position.copy(this.pos),this.root.rotation.y=this.yaw,this.body.scale.set(1-m*.6+p,1+(f?.06:-.03)+p,1+m),this.body.rotation.x=this.k<1?-Math.cos(this.k*Math.PI)*.22:0;let h=this.tired?1.25:this.fleeing||this.dash||u?.75+f*.35:.05+Math.sin(this.clock*1.9)*.08;this.ears.forEach((t,n)=>{t.rotation.x+=(-h-t.rotation.x)*(1-Math.exp(-12*e)),t.rotation.z=(n?-1:1)*(this.tired?.5:.14)+(this.talking?Math.sin(this.clock*9+n)*.12:0)}),this.wings.forEach((e,t)=>{e.rotation.z=(t?1:-1)*(.25+(this.fleeing||this.dash?Math.sin(this.clock*24)*.5:Math.sin(this.clock*2)*.12))}),this.keys.rotation.set(Math.sin(this.clock*17)*(f?.7:.08),0,Math.sin(this.clock*13)*(f?.5:.05));let g=this.clock%3.1<.12;this.lids.forEach(e=>{e.visible=g||this.tired&&this.clock%.6<.3})}},TT=class{group=new V;fan=new V;constructor(){let e=(e,t=0)=>new wf({color:e,emissive:t,flatShading:!0,fog:!1}),t=(e,t,n=0,r=0,i=0,a=this.group)=>{let o=new W(e,t);return o.position.set(n,r,i),a.add(o),o},n=(e,t,n)=>new bl(e,t,n),r=e(0xa8879c,3811384);r.side=1,t(n(520,420,520),r,0,60,40),t(n(300,8,190),e(0xa582a0,2101790),10,-7.6,0),t(n(520,40,14),e(8086643,1314066),0,-20,-205),t(n(170,150,2),new U({color:0xe9e4ff,fog:!1}),-120,75,-214);for(let r=0;r<12;r++)t(n(15,165,1.2),e(0xb8a0ba,3943742),-202+r*15,72,-205).rotation.y=1.05;t(n(200,5,8),e(5521999),-118,157,-203),t(n(70,95,40),e(7031368,1313290),-55,25,-185);let i=e(0xe0708c,3804956);i.side=2;let a=new V;a.position.set(30,80,-8),a.rotation.set(-.62,0,-.3),this.group.add(a),t(new cf([[4.5,22],[6,12],[8,9],[19,-6],[17.5,-12]].map(e=>new z(e[0],e[1])),8),i,0,0,0,a),t(new G(4.5,4.5,1,8),i,0,22,0,a),t(new df(10.5,8,5),new U({color:0xffffff,fog:!1}),0,-4,0,a);let o=t(new G(1.4,1.4,95,5),i,84,80,-20);o.rotation.z=1.15,t(new G(1.4,1.4,95,5),i,122,20,-26).rotation.z=-.1;let s=document.createElement(`canvas`);s.width=s.height=64;let c=s.getContext(`2d`),l=c.createRadialGradient(32,32,2,32,32,32);l.addColorStop(0,`rgba(255,225,215,.75)`),l.addColorStop(.35,`rgba(255,190,190,.22)`),l.addColorStop(1,`rgba(255,170,190,0)`),c.fillStyle=l,c.fillRect(0,0,64,64);let u=new bs(new os({map:new gl(s),blending:2,depthWrite:!1,fog:!1}));u.position.set(27,74,4),u.scale.setScalar(95),this.group.add(u);let d=e(7163992,1182222);this.fan.position.set(-8,150,-60),this.group.add(this.fan),t(new G(13,9,12,8),d,0,0,0,this.fan),t(new G(3,3,120,6),d,0,62,0,this.fan);for(let e=0;e<4;e++){let r=new V;r.rotation.y=e*Math.PI/2,this.fan.add(r);let i=t(n(68,2,17),d,44,0,0,r);i.rotation.x=.25}}mats=[];setNight(e){this.mats.length||this.group.traverse(e=>{let t=e.material;t&&!this.mats.some(e=>e.m===t)&&this.mats.push({m:t,color:t.color.clone(),glow:t.emissive?.clone()})});let t=new H(3820160);for(let n of this.mats){let r=n.m instanceof os||n.m instanceof U&&n.color.r>.95;n.m.color.copy(n.color).lerp(new H().copy(n.color).multiply(t).multiplyScalar(r?.25:1.2),e),n.m instanceof os&&(n.m.opacity=1-e),n.glow&&n.m.emissive.copy(n.glow).multiplyScalar(1-e*.75)}}update(e){this.fan.rotation.y+=e*.35}},ET=.5,eE=2.3,tE=.6,nE=.35,rE=new B(0,1,0),iE=new uh,aE=new fa,oE=new B,sE=new B,cE=new B,lE=new B,uE=new B,dE=new B,fE=(e,t,n)=>e<t?Math.min(t,e+n):Math.max(t,e-n),pE=class{world;pos=new B;prev=new B;vel=new B;yaw=Math.PI;move=`fall`;grounded=!1;crouching=!1;moveTime=0;landSpeed=0;wallN=new B;events=[];coyote=0;wallTime=0;buffer=0;lock=0;seen=0;lastWall=new B;canDouble=!1;flutterLeft=0;chain=0;sinceLand=9;canCut=!1;airTime=0;constructor(e){this.world=e,this.respawn()}respawn(){this.pos.copy(this.world.spawn),this.prev.copy(this.pos),this.vel.set(0,0,0),this.yaw=this.world.spawnYaw,this.set(`fall`)}place(e,t){this.pos.copy(e),this.prev.copy(e),this.vel.set(0,0,0),this.yaw=t,this.grounded=!1,this.wallTime=0,this.set(`fall`)}ignorePresses(e){this.seen=e.presses,this.buffer=0}set(e){this.move!==e&&(this.move=e,this.moveTime=0)}step(e,t,n){this.prev.copy(this.pos),this.moveTime+=e,t.presses!==this.seen&&(this.seen=t.presses,this.buffer=.13),this.buffer-=e,this.coyote-=e,this.wallTime-=e,this.lock-=e,this.sinceLand+=e;let r=Math.sin(n),i=Math.cos(n);uE.set(t.moveX*i-t.moveY*r,0,-t.moveX*r-t.moveY*i);let a=Math.min(1,uE.length());dE.set(this.vel.x,0,this.vel.z);let o=dE.length();if(this.crouching=this.grounded&&t.crouch,this.grounded){if(a>.05&&!(this.crouching&&o<2)){let t=o>6&&dE.dot(uE)<-.3*o*a;t&&this.sinceLand>.1&&this.moveTime>.25&&(this.events.push(`skid`),this.moveTime=0);let n=Y.runSpeed*a*(this.crouching?.35:1);if(!t&&o>1){let t=Math.atan2(uE.x,uE.z),n=Math.atan2(dE.x,dE.z),r=Math.atan2(Math.sin(t-n),Math.cos(t-n));dE.applyAxisAngle(rE,Math.sign(r)*Math.min(Math.abs(r),Y.turnSpeed*e))}let r=uE.clone().setLength(n).sub(dE),i=r.length();dE.addScaledVector(r,Math.min(1,(t?Y.friction*1.4:Y.accel)*e/Math.max(i,1e-5)))}else dE.setLength(Math.max(0,o-Y.friction*(this.crouching?.4:1)*e))}else if(a>.05){let t=Math.max(Y.runSpeed,o);dE.addScaledVector(uE,Y.airAccel*e*(this.lock>0?.15:1)),dE.length()>t&&dE.setLength(t)}else dE.multiplyScalar(Math.exp(-(this.lock>0?0:1.4)*e));if(this.vel.x=dE.x,this.vel.z=dE.z,this.buffer>0){let e=dE.length();if(this.grounded||this.coyote>0){if(t.crouch&&e>Y.runSpeed*.3)dE.setLength(Y.longJumpSpeed),this.vel.set(dE.x,Y.longJumpUp,dE.z),this.launch(`longjump`,0);else if(t.crouch)this.vel.set(-Math.sin(this.yaw)*4,Y.backflipUp,-Math.cos(this.yaw)*4),this.launch(`backflip`,0);else{this.chain=this.sinceLand<.2&&e>Y.runSpeed*.6?this.chain+1:1;let t=[1,1,Y.secondJump,Y.tripleJump][this.chain];this.vel.y=Y.jumpSpeed*t;let n=this.chain===3;this.launch(n?`triple`:`jump`,n?0:this.chain),this.canCut=!0}}else this.wallTime>0&&this.lastWall.dot(this.wallN)<.7?(this.vel.set(this.wallN.x*Y.wallJumpOut,Y.wallJumpUp,this.wallN.z*Y.wallJumpOut),this.yaw=Math.atan2(this.wallN.x,this.wallN.z),this.lastWall.copy(this.wallN),this.lock=.22,this.wallTime=0,this.canDouble=!0,this.flutterLeft=Y.flutterTime,this.launch(`walljump`,0,!1)):Y.doubleJump&&this.canDouble&&(this.vel.y=Y.doubleJumpSpeed,this.canDouble=!1,this.launch(`double`,0,!1),this.canCut=!0)}let s=this.world.lift(this.pos);if(s){let t=Math.min(11,Math.max(-6,(s.top-this.pos.y)*3.5));this.vel.y=fE(this.vel.y,t,80*e);let n=Math.hypot(this.vel.x,this.vel.z);if(n>4.5){let t=Math.max(4.5,n-80*e)/n;this.vel.x*=t,this.vel.z*=t}a<.05&&(this.vel.x=fE(this.vel.x,(s.x-this.pos.x)*2,30*e),this.vel.z=fE(this.vel.z,(s.z-this.pos.z)*2,30*e)),this.grounded=!1,this.coyote=0,this.canCut=!1,this.canDouble=!0,this.flutterLeft=Y.flutterTime,this.lastWall.set(0,0,0),this.airTime=0,this.chain=0,(this.move!==`double`||this.moveTime>.4)&&this.set(`flutter`)}else if(this.grounded)this.vel.y=-2;else{this.airTime+=e,this.canCut&&!t.jump&&this.vel.y>0&&(this.vel.y*=Y.jumpCut,this.canCut=!1);let n=this.wallTime>.08&&uE.dot(this.wallN)<-.3,r=this.pos.y+1>this.world.waterY;if(n&&this.vel.y<0)this.set(`wallslide`),this.vel.y=Math.max(this.vel.y-Y.gravity*e,-Y.wallSlideSpeed),this.yaw=Math.atan2(-this.wallN.x,-this.wallN.z);else if(Y.flutter&&t.jump&&this.flutterLeft>0&&this.airTime>.12&&!r&&(this.move===`flutter`||this.vel.y<=0)){this.move!==`flutter`&&this.events.push(`flutter`),this.set(`flutter`),this.flutterLeft-=e,this.vel.y=fE(this.vel.y,Y.flutterLift,45*e);let t=Math.hypot(this.vel.x,this.vel.z),n=Y.runSpeed*.8;if(t>n){let r=Math.max(n,t-(22+Y.airAccel)*e)/t;this.vel.x*=r,this.vel.z*=r}}else{let t=this.vel.y>0?Y.gravity:Y.fallGravity;this.vel.y=Math.max(-Y.maxFall,this.vel.y-t*(r?2:1)*e),(this.move===`flutter`||this.move===`wallslide`||this.move===`ground`)&&this.set(`fall`)}}if(!this.grounded&&this.vel.y<0&&this.world.bounce(this.pos)&&(this.vel.x*=.5,this.vel.z*=.5,this.vel.y=t.jump?Y.jellyHigh:Y.jellyBounce,this.launch(`jump`,0),this.events[this.events.length-1]=`bounce`,this.canDouble=!0,this.flutterLeft=Y.flutterTime,this.lastWall.set(0,0,0)),a>.05&&this.lock<=0&&this.move!==`wallslide`&&this.move!==`longjump`&&this.move!==`backflip`){let t=Math.atan2(uE.x,uE.z)-this.yaw;this.yaw+=Math.atan2(Math.sin(t),Math.cos(t))*(1-Math.exp(-(this.grounded?16:7)*e))}let c=this.grounded,l=this.vel.y;this.pos.addScaledVector(this.vel,e),this.grounded=!1,this.collide(),c&&!this.grounded&&this.vel.y<=0&&this.snap(),this.grounded&&(this.coyote=.1,this.canDouble=!0,this.flutterLeft=Y.flutterTime,this.lastWall.set(0,0,0),this.airTime=0,c||(this.landSpeed=-l,this.sinceLand=0,l<-3&&this.events.push(`land`)),this.sinceLand>.2&&(this.chain=0),this.set(`ground`)),(this.pos.y<-6||Math.hypot(this.pos.x,this.pos.z)>this.world.limit)&&this.respawn()}launch(e,t,n=!0){this.grounded=!1,this.coyote=0,this.buffer=0,this.canCut=!1,this.chain=t,this.airTime=0,n&&(this.wallTime=0),this.move=e,this.moveTime=0,this.events.push(e)}collide(){let e=this.pos;iE.start.set(e.x,e.y+ET,e.z),iE.end.set(e.x,e.y+eE-ET,e.z),aE.makeEmpty(),aE.expandByPoint(iE.start),aE.expandByPoint(iE.end),aE.expandByScalar(ET);for(let e of[this.world.solid,this.world.leaves])e.shapecast({intersectsBounds:e=>e.intersectsBox(aE),intersectsTriangle:e=>{let t=e.closestPointToSegment(iE,oE,sE);return t>=ET||t<1e-6||(cE.subVectors(sE,oE).divideScalar(t),this.contact(ET-t)),!1}});e.set(iE.start.x,iE.start.y-ET,iE.start.z)}contact(e){let t=this.vel;if(cE.y>tE){if(t.y>.1&&t.dot(cE)>=0)return;iE.start.y+=e/cE.y,iE.end.y+=e/cE.y,t.y<=.1&&(this.grounded=!0);return}iE.start.addScaledVector(cE,e),iE.end.addScaledVector(cE,e),Math.abs(cE.y)<nE&&(this.wallN.set(cE.x,0,cE.z).normalize(),this.wallTime=.14,cE.copy(this.wallN));let n=t.dot(cE);n<0&&t.addScaledVector(cE,-n)}snap(){lE.copy(this.pos),lE.y+=ET;let e=this.world.groundBelow(lE,.95);e&&e.normalY>tE&&(this.pos.y=e.y,this.grounded=!0)}},mE=new B,hE=new B,gE=new B,_E=new B,vE=9,yE=class{world;yaw=0;pitch=.32;dist=12;target=new B;focus=new B;aim=!1;lean=0;pos=new B;idle=9;wall=!1;gap=!1;landed=0;axis=new B;middle=0;half=0;rate=14;constructor(e){this.world=e}reset(e){this.yaw=e.yaw-Math.PI,this.pitch=.32,this.target.copy(e.pos).y+=1.8,this.dist=Y.cameraDistance,this.focus.copy(this.target),this.lean=0,this.wall=this.gap=!1,this.rate=14}updateWall(e,t,n){if(this.landed=n.grounded?this.landed+e:0,this.landed>.25){this.wall=this.gap=!1;return}if(n.move!==`wallslide`&&n.move!==`walljump`||(this.wall=!0,this.gap))return;gE.copy(t).y+=1,this.axis.copy(n.wallN),_E.copy(n.wallN).negate();let r=this.world.rayDistance(gE,this.axis,vE),i=this.world.rayDistance(gE,_E,vE);r+i<vE&&(this.gap=!0,this.middle=gE.dot(this.axis)+(r-i)/2,this.half=(r+i)/2-.5)}update(e,t,n,r,i=null,a=!1){this.idle=r.lookX||r.lookY?0:this.idle+e;let o=t=>1-Math.exp(-t*e);this.lean+=(+!!this.aim-this.lean)*o(5),!this.aim&&this.lean<.002&&(this.lean=0);let s=this.aim?Y.aimSpeed:1;if(this.yaw-=r.lookX*s,this.pitch=gn.clamp(this.pitch+r.lookY*s,-.35-.5*this.lean,1.35),this.updateWall(e,t,n),i){if(a&&this.idle>.6){let e=Math.atan2(i.z-t.z,t.x-i.x),n=Math.cos(e-this.yaw)>=0?e:e+Math.PI;this.yaw+=Math.atan2(Math.sin(n-this.yaw),Math.cos(n-this.yaw))*o(2.5)}}else if(this.wall){if(this.gap&&this.idle>.6){let e=Math.atan2(-this.axis.z,this.axis.x),t=Math.cos(e-this.yaw)>=0?e:e+Math.PI;this.yaw+=Math.atan2(Math.sin(t-this.yaw),Math.cos(t-this.yaw))*o(3)}}else if(this.idle>1&&!this.aim){let t=Math.hypot(n.vel.x,n.vel.z);if(t>2){let r=Math.sin(Math.atan2(-n.vel.x,-n.vel.z)-this.yaw);this.yaw+=r*Y.cameraFollow*e*Math.min(1,t/Y.runSpeed)}}if(hE.copy(t),i&&hE.lerp(i,.5),this.gap){let e=t.dot(this.axis)-this.middle;hE.addScaledVector(this.axis,-gn.clamp(e,-this.half,this.half))}this.rate+=((this.wall?6:i?4:14)-this.rate)*o(this.wall||i?12:3),this.target.x+=(hE.x-this.target.x)*o(this.rate),this.target.z+=(hE.z-this.target.z)*o(this.rate);let c=t.y+1.8-this.target.y;this.target.y+=c*o(this.aim?10:n.grounded?8:this.wall?6:Math.abs(c)>3.5||n.vel.y<-10?7:2),mE.set(Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),Math.cos(this.yaw)*Math.cos(this.pitch)),this.focus.copy(this.target),this.lean&&(_E.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),this.focus.addScaledVector(_E,Math.max(0,Math.min(1.7*this.lean,this.world.rayDistance(this.target,_E,3)-.6))).y+=.8*this.lean);let l=Y.cameraDistance+(Math.min(6.2,Y.cameraDistance)-Y.cameraDistance)*this.lean,u=this.world.rayDistance(this.focus,mE,Y.cameraDistance+.8),d=Math.max(1,Math.min(i?Math.min(9.5,l):l,u-.8));this.dist=d<this.dist&&(!i||u-.8<this.dist)?d:this.dist+(d-this.dist)*o(4),this.pos.copy(this.focus).addScaledVector(mE,this.dist)}},bE=class{moveX=0;moveY=0;jump=!1;crouch=!1;lookX=0;lookY=0;presses=0;talks=0;shots=0;aiming=!1;anyPress=!1;override=null;onKey=()=>{};blocked=!1;padMenu=!1;keys=new Set;padJump=!1;padTalk=!1;padShot=!1;mouseX=0;mouseY=0;constructor(e){addEventListener(`keydown`,e=>{e.target.tagName===`INPUT`||this.blocked||(e.target.tagName!==`BUTTON`||e.code!==`Space`&&e.code!==`Enter`)&&([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault(),e.repeat||(this.keys.add(e.code),e.code===`Space`&&(this.presses++,this.anyPress=!0),(e.code===`KeyF`||e.code===`Enter`)&&(this.talks++,this.shots++),this.onKey(e.code)))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>this.keys.clear()),e.addEventListener(`pointerdown`,t=>{this.anyPress=!0,t.button===0&&this.shots++;try{Promise.resolve(e.requestPointerLock?.()).catch(()=>{})}catch{}}),addEventListener(`pointermove`,t=>{(document.pointerLockElement===e||t.buttons&&t.target===e)&&(this.mouseX+=t.movementX,this.mouseY+=t.movementY)})}release(){this.keys.clear(),this.mouseX=this.mouseY=0}poll(e){let t=(...e)=>+!!e.some(e=>this.keys.has(e)),n=t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`),r=t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`),i=!!t(`Space`),a=!!t(`ShiftLeft`,`ShiftRight`,`ControlLeft`),o=.0028*Y.lookSensitivity,s=this.mouseX*o+(t(`KeyE`)-t(`KeyQ`))*2.4*e,c=this.mouseY*o;this.mouseX=this.mouseY=0;let l=navigator.getGamepads?.().find(e=>e?.mapping===`standard`);if(l){let t=(e,t)=>{let n=Math.hypot(e,t);if(n<.18)return[0,0];let r=Math.min(1,(n-.18)/.75)/n;return[e*r,t*r]},[o,u]=t(l.axes[0],l.axes[1]),[d,f]=t(l.axes[2],l.axes[3]);(o||u)&&(n=o,r=-u),s+=d*2.8*e*Y.lookSensitivity,c+=f*2*e*Y.lookSensitivity;let p=l.buttons[0].pressed;p&&!this.padJump&&(this.presses++,this.anyPress=!0),this.padJump=p,i||=p;let m=l.buttons[2].pressed;m&&!this.padTalk&&(this.talks++,this.shots++),this.padTalk=m;let h=l.buttons[9].pressed;h&&!this.padMenu&&this.onKey(`Escape`),this.padMenu=h;let g=l.buttons[7].pressed;g&&!this.padShot&&this.shots++,this.padShot=g,a||=l.buttons[1].pressed||l.buttons[6].pressed||g&&!this.aiming}let u=Math.hypot(n,r);u>1&&(n/=u,r/=u),this.moveX=n,this.moveY=r,this.jump=i,this.crouch=a,this.lookX=s,this.lookY=Y.invertY?-c:c,this.override&&Object.assign(this,this.override)}},xE=class{group=new V;shadow;top=27.8;bubbles=[];i=0;next=0;flat=new B(0,0,1);up=new B;mesh;p=[];M=new pr;Q=new _n;S=new B;constructor(){this.mesh=new tl(new K(1,0),new wf({flatShading:!0,emissive:3359778}),220),this.mesh.frustumCulled=!1,this.group.add(this.mesh);for(let e=0;e<220;e++)this.p.push({pos:new B,vel:new B,life:0,max:1,size:0,bubble:!0}),this.mesh.setColorAt(e,new H(0xffffff));this.shadow=new W(new xl(.62,10),new U({color:1708552,transparent:!0,opacity:.45,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.group.add(this.shadow)}emit(e,t,n,r=3,i=n?0xdcffc8:0xe8d6a6,a=1){let o=()=>Math.random()-.5;for(let s=0;s<t;s++){let t=this.i++%this.p.length,s=this.p[t];s.pos.copy(e).add(new B(o()*.7,o()*.2,o()*.7)),s.vel.set(o()*r,n?1+Math.random()*2:Math.random()*2,o()*r),s.life=s.max=n?.8+Math.random()*1.4:.35+Math.random()*.3,s.size=a*(n?.05+Math.random()*.1:.12+Math.random()*.16),s.bubble=n,this.mesh.setColorAt(t,new H(i))}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}update(e){(this.next-=e)<0&&(this.next=.16,this.bubbles.length&&this.emit(this.bubbles[Math.floor(Math.random()*this.bubbles.length)],1,!0,.5),this.p[(this.i-1)%this.p.length].life=this.p[(this.i-1)%this.p.length].max=7),this.p.forEach((t,n)=>{t.life>0&&(t.life-=e,t.vel.y+=(t.bubble?2.5:-3)*e,t.vel.multiplyScalar(Math.exp(-(t.bubble?.6:3)*e)),t.pos.addScaledVector(t.vel,e),t.pos.y>this.top&&(t.life=0)),this.mesh.setMatrixAt(n,this.M.compose(t.pos,this.Q,this.S.setScalar(t.life>0?t.size*Math.min(1,t.life/t.max*3):0)))}),this.mesh.instanceMatrix.needsUpdate=!0}placeShadow(e,t){this.shadow.visible=!!t,t&&(this.up.copy(t.normal),this.up.y<0&&this.up.negate(),this.shadow.position.set(e.x,t.y+.04,e.z),this.shadow.quaternion.setFromUnitVectors(this.flat,this.up),this.shadow.scale.setScalar(Math.max(.45,1-(e.y-t.y)*.035)))}},SE={C:0,D:2,E:4,F:5,G:7,A:9,B:11},CE={"":[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],6:[0,4,7,9],m9:[0,3,7,14],sus:[0,5,7]},wE=e=>{let t=/^([A-G])([#b]?)(\d)$/.exec(e);return SE[t[1]]+(t[2]===`#`?1:t[2]===`b`?-1:0)+12*(+t[3]+1)},TE=(e,t)=>{let n=/^([A-G][#b]?)(.*)$/.exec(e),r=wE(n[1]+`1`)%12;return CE[n[2]].map(e=>t+((r+e-t)%12+12)%12)},EE=class{bar;notes=[];at=0;constructor(e){this.bar=e}add(e,t,n,r,i){this.notes.push([this.at+e,t,n,r,i])}tune(e,t,n,r=0){let i=0;for(let a of e.split(/[\s|]+/).filter(Boolean)){let[e,o]=a.split(`/`);e!==`-`&&this.add(i,t,wE(e)+r,o*.95,n),i+=+o}}chords(e,t){e.split(` `).forEach((e,n)=>{let r=e.split(`+`),i=this.bar/r.length;r.forEach((e,r)=>t(e,n*this.bar+r*i,i,n))})}next(e){this.at+=e*this.bar}},eD=`C5/1.5 A4/.5 F4/1 A4/1 | D5/1.5 A4/.5 F4/2 | Bb4/1 D5/.5 C5/.5 Bb4/1 G4/1 | E5/1 D5/.5 C5/.5 G4/2 | C5/1.5 A4/.5 F4/1 A4/1 | E5/1.5 C5/.5 A4/2 | D5/1 F5/.5 D5/.5 E5/1 C5/1 | F5/2 -/2`,tD=`D5/.5 F5/.5 A5/1 F5/1 D5/1 | C5/.5 E5/.5 G5/1 E5/2 | Bb4/.5 D5/.5 F5/1 E5/.5 D5/.5 C5/1 | A4/3 -/1 | D5/.5 F5/.5 A5/1 F5/1 D5/1 | E5/.5 C5/.5 A4/1 F#5/1 D5/1 | G5/1 F5/.5 D5/.5 Bb4/2 | C5/1 D5/.5 E5/.5 G5/1 E5/1`,nD=`E5/2 A5/1 G5/1 | E5/1 C5/3 | D5/.5 E5/.5 G5/1 E5/2 | D5/3 B4/1 | C5/1 E5/1 A5/2 | G5/.5 A5/.5 C6/1 A5/2 | F5/1 E5/.5 D5/.5 A5/2 | B4/1 E5/1 G#5/2`,rD=`A5/1 C6/1 E6/2 | D6/1 B5/1 G5/2 | B5/1 G5/1 E5/2 | C6/3 B5/1 | A5/1 C6/1 E6/2 | D6/1 G6/1 D6/2 | E6/2 B5/1 G5/1 | G#5/1 B5/1 E6/2`,iD=[function(){let e=new EE(4),t=`Fmaj7 Dm7 Gm7 C7 Fmaj7 Am7 Bbmaj7+C7 F6`,n=t=>{e.chords(t,(t,n,r)=>{let i=TE(t,36),a=TE(t,57);e.add(n,`bass`,i[0],1.4,.9),e.add(n+r/2,`bass`,r>2?i[2]:i[0],1,.65);for(let[t,i]of r>2?[[.5,.5],[1.5,.8],[2.5,.55],[3,.8]]:[[.5,.5],[1.5,.8]])a.sort((e,t)=>e-t).forEach((r,a)=>e.add(n+t+a*.025,`uke`,r,.5,i))});for(let t=0;t<64;t++)e.add(t/2,`shaker`,0,.1,t%4==2?1:.45)};return n(t),e.tune(eD,`marimba`,1),e.next(8),n(t),e.tune(eD,`marimba`,1),e.tune(eD,`bell`,.28,12),e.next(8),n(`Bbmaj7 Am7 Gm7+C7 Fmaj7 Bbmaj7 Am7+D7 Gm7 C7`),e.tune(tD,`flute`,.9),e.next(8),n(t),e.tune(eD,`marimba`,.9),e.tune(eD,`flute`,.55),e.next(8),n(t),e.chords(t,(t,n,r)=>{TE(t,69).slice(0,r>2?4:2).forEach((t,r)=>e.add(n+r*.5+.5,`marimba`,t,.5,.55))}),e.next(8),{name:`Little Tank`,bpm:100,beats:e.at,swing:.1,echo:.12,echoBeats:.75,room:.16,vol:.75,notes:e.notes}}(),function(){let e=new EE(3),t=`Dm Dm C C F C Dm Am Dm Dm C C G Am Dm Dm`,n=`D5/1 A4/1 D5/1 | F5/1.5 E5/.5 D5/1 | E5/1 C5/1 G4/1 | C5/2 D5/.5 E5/.5 | F5/1 A5/1 F5/1 | E5/1.5 D5/.5 C5/1 | D5/1 E5/.5 D5/.5 C5/1 | A4/3 | D5/1 A4/1 D5/1 | F5/1.5 E5/.5 D5/1 | E5/1 C5/1 G4/1 | C5/2 E5/1 | B4/1 D5/1 G5/1 | E5/1 C5/1 A4/1 | F5/.5 E5/.5 D5/1 E5/1 | D5/3`,r=`A5/1.5 G5/.5 F5/1 | G5/1.5 F5/.5 E5/1 | F5/1 D5/1 A4/1 | C5/1 E5/2 | D5/1 F5/1 Bb5/1 | A5/2 F5/1 | G5/1 D5/1 B4/1 | C#5/2 E5/1 | A5/1.5 Bb5/.5 A5/1 | G5/1.5 A5/.5 G5/1 | F5/1 E5/.5 D5/.5 A4/1 | C5/1 E5/2 | D5/.5 F5/.5 Bb5/1 A5/1 | G5/1 E5/1 C5/1 | D5/1 A5/1 F5/1 | D5/3`,i=(t,n)=>e.chords(t,(t,r,i,a)=>{let o=TE(t,38),s=TE(t,57).sort((e,t)=>e-t);e.add(r,`bass`,o[0],1.6,.85);for(let t of[1,2])s.forEach((n,i)=>e.add(r+t+i*.03,`lute`,n,.8,t===1?.5:.38));n&&(e.add(r,`drum`,0,.3,.8),e.add(r+2,`drum`,5,.2,.4),e.add(r+1,`tambourine`,0,.1,.5),a%4==3&&e.add(r+2.5,`tambourine`,0,.1,.7))});return e.chords(`Dm Dm C C Dm Am Dm Dm`,(t,n)=>{let r=TE(t,50).sort((e,t)=>e-t);e.add(n,`bass`,TE(t,38)[0],2.6,.7),[r[0],r[1],r[2],r[0]+12,r[2],r[1]].forEach((t,r)=>e.add(n+r/2,`lute`,t,1,r?.5:.75))}),e.next(8),i(t,!1),e.tune(n,`recorder`,.9),e.next(16),i(t,!0),e.tune(n,`recorder`,.85),e.tune(n,`lute`,.6,-12),e.next(16),i(`F C Dm Am Bb F G A F C Dm Am Bb C Dm Dm`,!0),e.tune(r,`lute`,1),e.tune(r,`recorder`,.4),e.next(16),i(t,!0),e.tune(n,`recorder`,.9),e.next(16),{name:`Castle Waltz`,bpm:152,beats:e.at,swing:0,echo:.06,echoBeats:1,room:.24,vol:.75,notes:e.notes}}(),function(){let e=new EE(4),t=`Am9 Fmaj7 Cmaj7 G6 Am9 Fmaj7 Dm7 Esus+E`,n=(t,n)=>e.chords(t,(t,r,i)=>{let a=TE(t,33),o=TE(t,55);if(e.add(r,`bass`,a[0],i*.95,.9),o.forEach(t=>e.add(r,`pad`,t,i*1.05,.7)),n)for(let t=0;t<i*2;t++)e.add(r+t/2,`uke`,o.slice().sort((e,t)=>e-t)[[0,2,1,3,2,1,2,1][t%8]%o.length]+12,.8,(t%4?.5:.75)*n)});return n(`Am9 Fmaj7 Am9 Fmaj7`,0),e.tune(`-/2 E6/1 B5/1 | -/2 C6/1 A5/1 | -/2 E6/1 G5/1 | -/4`,`bell`,.5),e.next(4),n(t,.7),e.tune(nD,`whistle`,1),e.next(8),n(`Fmaj7 G6 Em7 Am9 Fmaj7 G6 Cmaj7 E7`,1),e.tune(rD,`bell`,.85),e.next(8),n(t,1),e.tune(nD,`whistle`,1),e.tune(`-/3 E6/1 | -/2 A5/2 | -/3 B5/1 | -/2 G5/2 | -/3 E6/1 | -/2 E6/2 | -/3 D6/1 | -/4`,`bell`,.4),e.next(8),{name:`Big Blue`,bpm:76,beats:e.at,swing:0,echo:.3,echoBeats:.75,room:.42,vol:.6,notes:e.notes}}(),function(){let e=new EE(4),t=`Dm7 Bbmaj7 Gm7 Am7 Dm7 Am7 Bbmaj7+C7 Dm`,n=t=>e.chords(t,(t,n,r)=>{let i=TE(t,57).sort((e,t)=>e-t);e.add(n,`bass`,TE(t,38)[0],r*.9,.75),i.forEach(t=>e.add(n,`pad`,t,r*1.05,.8));for(let t=0;t<r;t++)e.add(n+t+.5,`marimba`,i[t*2%i.length],.5,.22);for(let t=0;t<r;t++)e.add(n+t,`tick`,t%2,.1,t%2?.5:.8)});return n(`Dm7 Bbmaj7`),e.next(2),n(t),e.tune(eD,`bell`,.75,12),e.next(8),n(`Bbmaj7 Am7 Gm7+C7 Dm7 Bbmaj7 Am7+D7 Gm7 A7`),e.tune(tD.replace(`C5/1 D5/.5 E5/.5 G5/1 E5/1`,`C#5/1 D5/.5 E5/.5 G5/1 E5/1`),`flute`,.75),e.next(8),n(t),e.tune(eD,`bell`,.7,12),e.tune(eD,`flute`,.35),e.next(8),{name:`Little Tank by Night`,bpm:80,beats:e.at,swing:0,echo:.28,echoBeats:1.5,room:.4,vol:.75,notes:e.notes}}(),function(){let e=new EE(4),t=`Am F C G Am F Dm E`,n=t=>e.chords(t,(t,n,r,i)=>{let a=TE(t,33),o=TE(t,52).sort((e,t)=>e-t);for(let t of[0,1,2,3]){e.add(n+t,`bass`,a[t===2?2:0],.4,t%2?.6:.9),e.add(n+t,`drum`,0,.2,t%2?.5:.85),e.add(n+t+.5,`drum`,7,.1,.28),e.add(n+t+.75,`drum`,7,.1,.4);for(let[r,i]of[[.5,.34],[.75,.46]])o.forEach((a,o)=>e.add(n+t+r+o*.012,`lute`,a,.25,i));t%2&&e.add(n+t,`tambourine`,0,.1,.9)}i%8==0&&e.add(n,`bell`,45,3,.9)});return n(`Am Am`),e.tune(`A3/.5 C4/.5 E4/1 D4/.5 C4/.5 A3/1 | G3/.5 A3/.5 C4/1 A3/2`,`twang`,1),e.next(2),n(t),e.tune(nD,`whistle`,1.05),e.next(8),n(`F G Em Am F G C E`),e.tune(rD,`twang`,.95,-24),e.next(8),n(t),e.tune(nD,`whistle`,1.05),e.tune(nD,`twang`,.5,-12),e.next(8),{name:`High Noon at the Reef`,bpm:138,beats:e.at,swing:0,echo:.16,echoBeats:.75,room:.26,vol:.62,notes:e.notes}}(),function(){let e=new EE(4),t=`Dm Dm Bb C Dm Gm A Dm`,n=`F C Gm Dm Bb F A A`,r=`F5/.25 G5/.25 A5/1.5 G5/.5 -/1.5 | E5/.25 F5/.25 G5/1.5 D5/1 -/1`,i=`-/2.5 D3/.5 C3/1 | -/3 F3/.5 D3/.5`,a=`D4/1.5 E4/.5 F4/1 D4/1 | A4/3 G4/1 | F4/1.5 G4/.5 F4/1 D4/1 | E4/2 C4/2 | D4/1.5 F4/.5 A4/1 D5/1 | Bb4/2 G4/1 A4/.5 Bb4/.5 | A4/1 C#5/1 E5/2 | D5/3 -/1`,o=(t,n)=>e.chords(t,(t,r,i,a)=>{let o=TE(t,38),s=TE(t,50).sort((e,t)=>e-t);for(let t of[0,1,2,3])if(e.add(r+t,`bass`,o[t===2?2:0],.5,t%2?.5:.9),e.add(r+t,`drum`,0,.2,t%2?.35:.9),e.add(r+t+.5,`drum`,6,.1,.25),e.add(r+t+.75,`drum`,6,.1,.4),n){for(let[n,i]of[[.5,.3],[.75,.42]])s.forEach((a,o)=>e.add(r+t+n+o*.012,`lute`,a+12,.25,i));t%2&&e.add(r+t,`snare`,0,.1,.8)}if(a%4==3)for(let t=0;t<4;t++)e.add(r+3+t/4,`snare`,0,.1,.35+t*.18)}),s=(t,n)=>e.chords(t,(t,r,i)=>{for(let a of TE(t,53))e.add(r,`choir`,a,i*.92,n)});return o(`Dm Dm Dm Dm`,!1),e.tune(r,`ocarina`,1),e.tune(i,`choir`,1.5),e.add(0,`bell`,50,3,.9),e.next(2),e.tune(r,`ocarina`,1),e.tune(i,`choir`,1.5),e.add(7,`whip`,0,.2,1),e.next(2),o(t,!0),e.tune(a,`twang`,1.1),e.add(16,`whip`,0,.2,.8),e.add(31,`whip`,0,.2,1),e.next(8),o(n,!0),e.tune(`A4/1 C5/1 F5/2 | E5/1.5 D5/.5 C5/2 | D5/1 Bb4/1 G4/2 | A4/3 F4/.5 G4/.5 | Bb4/1 D5/1 F5/2 | C5/1.5 A4/.5 F5/2 | E5/1 F5/.5 E5/.5 C#5/2 | E5/4`,`trumpet`,1),s(n,.55),e.next(8),o(t,!0),e.tune(a,`ocarina`,.8,12),e.tune(a,`twang`,.9),s(t,.5),e.add(31,`whip`,0,.2,1),e.next(8),o(`Dm C Bb A`,!0),e.tune(r,`ocarina`,.9),e.tune(i,`choir`,1.5),e.tune(`-/8 | F4/1 D5/1 Bb4/2 | C#5/1 E5/1 A4/2`,`trumpet`,.9),e.next(4),{name:`The Good, the Bad and the Crabby`,bpm:126,beats:e.at,swing:0,echo:.2,echoBeats:.75,room:.34,vol:.62,notes:e.notes}}(),function(){let e=new EE(4),t=`G G C D G Em C+D G`,n=`G5/.5 D5/.5 G5/.5 B5/.5 A5/1 G5/1 | B5/.5 A5/.5 B5/.5 D6/.5 B5/2 | C6/.5 B5/.5 A5/.5 G5/.5 E5/1 G5/1 | F#5/.5 G5/.5 A5/.5 F#5/.5 D5/2 | G5/.5 D5/.5 G5/.5 B5/.5 A5/1 G5/1 | E5/.5 F#5/.5 G5/.5 B5/.5 E6/2 | D6/.5 C6/.5 A5/.5 C6/.5 B5/.5 G5/.5 A5/.5 F#5/.5 | G5/1 B5/1 G5/2`,r=`E5/1 E5/.5 F#5/.5 G5/1 B5/1 | A5/.5 G5/.5 F#5/.5 G5/.5 E5/2 | C6/1 C6/.5 B5/.5 A5/1 G5/1 | D5/.5 G5/.5 B5/.5 G5/.5 D6/2 | E6/1 D6/.5 B5/.5 G5/1 E5/1 | C6/.5 B5/.5 A5/.5 G5/.5 E5/1 G5/1 | F#5/.5 A5/.5 D6/.5 A5/.5 F#5/1 A5/1 | C6/.5 A5/.5 F#5/.5 E5/.5 D5/2`,i=(t,n)=>e.chords(t,(t,r,i)=>{let a=TE(t,40),o=TE(t,57);for(let t=0;t<i;t+=2){e.add(r+t,`bass`,a[0],.8,.85),e.add(r+t+1,`bass`,a[2],.7,.6);for(let n of[.5,1.5])o.slice(0,3).forEach((i,a)=>e.add(r+t+n+a*.02,`uke`,i,.35,.5));n&&(e.add(r+t,`drum`,40,.4,.5),e.add(r+t+1,`tambourine`,60,.2,.4),e.add(r+t+1.5,`tambourine`,60,.2,.22))}});return i(t,!1),e.tune(n,`whistle`,.7),e.next(8),i(t,!0),e.tune(n,`whistle`,.7),e.tune(n,`marimba`,.5,-12),e.next(8),i(`Em Em C G Em C D D7`,!0),e.tune(r,`flute`,.85),e.tune(r,`lute`,.4,-12),e.next(8),i(t,!0),e.tune(n,`whistle`,.7),e.tune(n,`lute`,.5,-12),e.next(8),{name:`The Unsinkable Hornpipe`,bpm:138,beats:e.at,swing:.08,echo:.07,echoBeats:.5,room:.16,vol:.72,notes:e.notes}}()];for(let e of iD){if(e.swing)for(let t of e.notes)Math.abs(t[0]%1-.5)<.1&&(t[0]+=e.swing);e.notes.sort((e,t)=>e[0]-t[0])}var aD=class{c;song;out;dry;origin;i=0;constructor(e,t,n,r,i){this.c=e,this.song=t,this.noise=r,this.out=e.createGain(),this.out.connect(n),this.dry=e.createGain(),this.dry.gain.value=t.vol,this.dry.connect(this.out);let a=e.createDelay(2),o=e.createGain(),s=e.createBiquadFilter(),c=e.createGain();a.delayTime.value=t.echoBeats*60/t.bpm,o.gain.value=.38,s.type=`lowpass`,s.frequency.value=2200,c.gain.value=t.echo,this.dry.connect(c).connect(a).connect(s).connect(this.out),s.connect(o).connect(a);let l=e.createConvolver(),u=e.createGain();l.buffer=i,u.gain.value=t.room,this.dry.connect(u).connect(l).connect(this.out),this.origin=e.currentTime+.15}noise;plan(e){let{notes:t,beats:n,bpm:r}=this.song,i=60/r;for(;;){let r=t[this.i%t.length],a=this.origin+(r[0]+Math.floor(this.i/t.length)*n)*i;if(a>e)return;a<this.c.currentTime-.02?this.origin+=this.c.currentTime+.05-a:(this.sound(r[1],r[2],a,r[3]*i,r[4]),this.i++)}}osc(e,t,n,r,i,a=0){let o=this.c.createOscillator();return o.type=e,o.frequency.value=t,o.detune.value=a,o.connect(i),o.start(n),o.stop(r),o}env(e,t,n,r,i,a=this.dry){let o=this.c.createGain(),s=o.gain;return s.setValueAtTime(0,e),s.linearRampToValueAtTime(t,e+n),r>n&&s.setValueAtTime(t,e+r),s.exponentialRampToValueAtTime(4e-4,e+Math.max(r,n)+i),o.connect(a),o}filter(e,t,n=.7){let r=this.c.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=n,r.connect(this.dry),r}hiss(e,t,n,r){let i=this.c.createBufferSource();i.buffer=this.noise,i.connect(this.env(e,n,.004,0,t,this.filter(`highpass`,r))),i.start(e,Math.random()),i.stop(e+t+.05)}sound(e,t,n,r,i){let a=440*2**((t-69)/12),o=(e,t,i,o=1)=>{let s=this.osc(e,a*o,n,n+r+.3,t),c=this.c.createOscillator(),l=this.c.createGain();o!==1&&s.frequency.exponentialRampToValueAtTime(a,n+.07),c.frequency.value=5.2,l.gain.setValueAtTime(0,n+.12),l.gain.linearRampToValueAtTime(a*i,n+.5),c.connect(l).connect(s.frequency),c.start(n),c.stop(n+r+.3)};switch(e){case`marimba`:this.osc(`sine`,a,n,n+1,this.env(n,.11*i,.003,0,.75)),this.osc(`sine`,a*4,n,n+.2,this.env(n,.03*i,.002,0,.13));return;case`uke`:this.osc(`triangle`,a,n,n+.7,this.env(n,.028*i,.004,0,.5,this.filter(`lowpass`,1900)));return;case`lute`:this.osc(`sawtooth`,a,n,n+1,this.env(n,.042*i,.003,0,.8,this.filter(`lowpass`,Math.min(4200,a*3.2)))),this.osc(`triangle`,a*2,n,n+.4,this.env(n,.014*i,.003,0,.3));return;case`flute`:o(`sine`,this.env(n,.062*i,.05,r,.14),.006),this.osc(`sine`,a*2,n,n+r+.2,this.env(n,.009*i,.06,r,.1)),this.hiss(n,.06,.006*i,3e3);return;case`recorder`:o(`triangle`,this.env(n,.06*i,.025,r,.08),.004),this.osc(`square`,a,n,n+r+.1,this.env(n,.006*i,.03,r,.06,this.filter(`lowpass`,2400)));return;case`whistle`:o(`sine`,this.env(n,.058*i,.06,r,.22),.011,.94);return;case`bell`:{let e=this.env(n,.05*i,.003,0,1.9),t=this.osc(`sine`,a,n,n+2,e),r=this.c.createOscillator(),o=this.c.createGain();r.frequency.value=a*3.01,o.gain.setValueAtTime(a*.9,n),o.gain.exponentialRampToValueAtTime(1,n+.5),r.connect(o).connect(t.frequency),r.start(n),r.stop(n+2);return}case`pad`:{let e=this.env(n,.011*i,Math.min(1.1,r*.4),r,1.2,this.filter(`lowpass`,850));for(let t of[-7,7])this.osc(`sawtooth`,a,n,n+r+1.3,e,t);return}case`bass`:this.osc(`triangle`,a,n,n+r+.3,this.env(n,.1*i,.012,r*.5,.3+r*.4,this.filter(`lowpass`,600)));return;case`shaker`:return this.hiss(n,.05,.012*i,6e3);case`tambourine`:return this.hiss(n,.11,.013*i,7e3);case`ocarina`:o(`sine`,this.env(n,.062*i,.018,r,.1),.012,.92),this.osc(`triangle`,a,n,n+r+.1,this.env(n,.014*i,.02,r,.08)),this.hiss(n,.05,.01*i,2500);return;case`choir`:{let e=[[620,5,.5],[1050,7,.32],[2500,8,.06]].map(([e,t,n])=>{let r=this.c.createGain(),i=this.c.createBiquadFilter();return i.type=`bandpass`,i.frequency.value=e,i.Q.value=t,r.gain.value=n,i.connect(r).connect(this.dry),i}),t=this.c.createGain();t.gain.setValueAtTime(0,n),t.gain.linearRampToValueAtTime(.075*i,n+.05),t.gain.setValueAtTime(.075*i,n+Math.max(.06,r)),t.gain.exponentialRampToValueAtTime(4e-4,n+Math.max(.06,r)+.18),e.forEach(e=>t.connect(e));for(let e of[-9,2,11])this.osc(`sawtooth`,a,n,n+r+.3,t,e);return}case`trumpet`:{let e=this.filter(`lowpass`,a*1.5,1),t=this.env(n,.046*i,.03,r,.12,e);e.frequency.setValueAtTime(a*1.5,n),e.frequency.linearRampToValueAtTime(Math.min(5200,a*6),n+.09),e.frequency.linearRampToValueAtTime(a*4,n+.35),o(`sawtooth`,t,.007,.985);return}case`whip`:this.hiss(n,.035,.09*i,3500),this.hiss(n+.045,.16,.035*i,1800);return;case`snare`:this.hiss(n,.09,.03*i,1800),this.osc(`triangle`,190,n,n+.09,this.env(n,.03*i,.002,0,.07));return;case`tick`:this.osc(`sine`,t?1250:1600,n,n+.08,this.env(n,.012*i,.001,0,.045));return;case`twang`:{let e=this.osc(`sawtooth`,a*.955,n,n+r+.9,this.env(n,.06*i,.003,r*.3,.7,this.filter(`lowpass`,Math.min(3800,a*7),2)));e.frequency.exponentialRampToValueAtTime(a,n+.05);let t=this.c.createOscillator(),o=this.c.createGain();t.frequency.value=6.4,o.gain.value=a*.009,t.connect(o).connect(e.frequency),t.start(n),t.stop(n+r+.9);return}case`drum`:this.osc(`sine`,150+t*14,n,n+.3,this.env(n,.1*i,.003,0,.22)).frequency.exponentialRampToValueAtTime(62+t*9,n+.12)}}},oD=class{now=null;level=0;c=null;master;noise;room;vol=-1;open(e){this.c=e,this.master=e.createGain(),this.master.gain.value=0,this.master.connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let t=this.noise.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;this.room=e.createBuffer(2,e.sampleRate*1.8,e.sampleRate);for(let e of[0,1]){let t=this.room.getChannelData(e),n=0;for(let e=0;e<t.length;e++)n+=(Math.random()*2-1-n)*.35,t[e]=n*(1-e/t.length)**3}}update(e,t,n,r=.3){if(!e)return;this.c!==e&&this.open(e);let i=e.currentTime;if(n!==this.vol&&(this.vol=n,this.master.gain.cancelScheduledValues(i),this.master.gain.setTargetAtTime(n,i,.12)),t!==this.level){this.level=t;let n=this.now;n&&(n.out.gain.setTargetAtTime(0,i,.35),setTimeout(()=>n.out.disconnect(),4e3)),this.now=t?new aD(e,iD[t-1],this.master,this.noise,this.room):null}this.now?.plan(i+r)}},sD=class{muted=!1;c=null;get context(){return this.c}unlock(){try{this.c??=new AudioContext,this.c.resume()}catch{this.c=null}}chime(e){this.tone(440*2**(e/6),442*2**(e/6),.25,.1)}tone(e,t,n,r=.12,i=`triangle`,a=0){if(!this.c||this.muted)return;let o=this.c.currentTime+a,s=this.c.createOscillator(),c=this.c.createGain();s.type=i,s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(t,o+n),c.gain.setValueAtTime(r,o),c.gain.exponentialRampToValueAtTime(.001,o+n),s.connect(c).connect(this.c.destination),s.start(o),s.stop(o+n)}play(e){switch(e){case`jump`:return this.tone(260,520,.14);case`double`:return this.tone(420,880,.15);case`triple`:case`backflip`:return this.tone(300,760,.2),this.tone(600,1200,.2,.08,`triangle`,.1);case`walljump`:return this.tone(180,90,.06,.12,`square`),this.tone(340,700,.15,.12,`triangle`,.03);case`longjump`:return this.tone(220,640,.28);case`land`:return this.tone(130,60,.09,.16,`sine`);case`flutter`:for(let e=0;e<6;e++)this.tone(300+e*25,380+e*25,.07,.05,`triangle`,e*.11);return;case`voice`:{let e=330+Math.random()*190;return this.tone(e,e*.8,.06,.05,`square`)}case`tap`:for(let e=0;e<4;e++)this.tone(900-e*60,1200-e*60,.07,.05,`square`,e*.11);for(let e=0;e<8;e++)this.tone(200+Math.random()*200,500+Math.random()*300,.09,.06,`sine`,.45+e*.08);return;case`bounce`:return this.tone(150,620,.16,.13,`sine`),this.tone(620,380,.22,.07,`sine`,.15);case`ribbit`:return this.tone(150,230,.07,.06,`square`),this.tone(170,290,.11,.07,`square`,.1);case`snap`:return this.tone(2600,240,.045,.14,`square`),this.tone(170,45,.16,.2,`sine`,.01),this.tone(500,1500,.12,.04,`sine`,.05);case`snip`:return this.tone(3200,2300,.04,.05,`square`),this.tone(2500,3400,.06,.04,`triangle`,.05);case`cock`:for(let e=0;e<3;e++)this.tone(700+e*260,760+e*260,.06,.07,`square`,e*.16);return;case`clang`:return this.tone(1900,1250,.1,.1,`square`),this.tone(2500,1900,.3,.07,`triangle`,.02),this.tone(420,160,.14,.1,`square`);case`jingle`:for(let e=0;e<3;e++)this.tone(2300+Math.random()*900,2100+Math.random()*700,.07,.022,`triangle`,e*.045);return;case`ink`:this.tone(520,90,.22,.13,`sine`);for(let e=0;e<5;e++)this.tone(200+Math.random()*160,90,.1,.06,`sine`,.05+e*.05);return;case`honk`:for(let[e,t]of[[0,.11],[.17,.26]])this.tone(466,462,t,.08,`square`,e),this.tone(587,583,t,.06,`square`,e);return;case`splash`:for(let e=0;e<7;e++)this.tone(300+Math.random()*500,160+Math.random()*200,.09,.06,`sine`,e*.035);return;case`bell`:for(let[e,t]of[[880,.13],[1760,.06],[2637,.035]])this.tone(e,e*.998,1.3,t,`triangle`);return;case`squawk`:return this.tone(620,1150,.07,.06,`square`),this.tone(1150,700,.1,.06,`square`,.07);case`quack`:return this.tone(480,330,.09,.08,`square`),this.tone(430,290,.13,.08,`square`,.12);case`ice`:return this.tone(1500,2100,.08,.08),this.tone(2300,2900,.14,.06,`triangle`,.06);case`creak`:return this.tone(130,95,.22,.05,`square`),this.tone(100,140,.16,.04,`square`,.2);case`pop`:return this.tone(700,1500,.07,.1),this.tone(1500,1800,.12,.06,`triangle`,.05);case`oops`:return this.tone(300,200,.16,.09,`square`),this.tone(200,120,.28,.09,`square`,.15);case`sizzle`:for(let e=0;e<16;e++)this.tone(1800+Math.random()*2600,900+Math.random()*900,.05,.025,`square`,e*.055);return;case`hose`:return this.tone(500,90,.5,.13),this.tone(90,420,.4,.1,`sine`,.45);case`fading`:return this.tone(700,640,.07,.05);case`out`:return this.tone(380,90,.45,.1);case`refill`:return this.tone(520,1040,.18,.07);case`lamp`:return this.tone(120,60,.05,.14,`square`),this.tone(90,50,.06,.1,`square`,.09);case`flake`:return this.tone(880,890,.1,.1),this.tone(1320,1330,.22,.1,`triangle`,.08);case`done`:[660,830,990,1320].forEach((e,t)=>this.tone(e,e+5,.3,.1,`triangle`,t*.12))}}},cD=class{r;rt=new ur(4,4,{type:g,minFilter:r,magFilter:r});scene=new wi;cam=new lm(-1,1,1,-1,0,1);m;key=``;constructor(e){this.r=e,this.m=new Sf({uniforms:{t:{value:this.rt.texture},size:{value:new z}},depthTest:!1,vertexShader:`varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D t; uniform vec2 size; varying vec2 u;
        float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);} float b8(vec2 a){return (b2(.25*a)*.25+b2(.5*a))*.25+b2(a);}
        void main(){ vec3 c=texture2D(t,u).rgb; c=c*(1.+c*.12)/(1.+c*.35);
          c=pow(clamp(c,0.,1.),vec3(1./2.2)); vec2 v=u-.5; c*=1.-dot(v,v)*.65; c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.28);
          c=floor(c*22.+b8(u*size))/22.; gl_FragColor=vec4(c,1.); }`}),this.scene.add(new W(new uf(2,2),this.m))}render(e,t){let n=Math.max(1,innerWidth),r=Math.max(1,innerHeight),i=`${n},${r},${Y.pixelSize}`;if(i!==this.key){this.key=i;let e=Math.ceil(n/Y.pixelSize),a=Math.ceil(r/Y.pixelSize);this.r.setSize(e,a,!1),this.rt.setSize(e,a),this.m.uniforms.size.value.set(e,a),t.aspect=n/r,t.updateProjectionMatrix()}this.r.setRenderTarget(this.rt),this.r.render(e,t),this.r.setRenderTarget(null),this.r.render(this.scene,this.cam)}},lD={body:0xff9354,deep:0xe86a3c,soft:0xf6b7a4,shellA:0xffe04a,shellB:0xfff0b8,hermit:!0},uD={body:3525032,deep:2071692,soft:0xbfeede,shellA:0xff5c8a,shellB:0xffd0dc,hermit:!1},dD=10,fD=3.6,pD=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,mD=class{world;den;home;look;root=new V;state=`hiding`;pos=new B;yaw=0;onPiece=()=>{};onState=()=>{};talking=!1;radius=1.35;body=new V;eyes=[];balls=[];legs=[];claws=[];shell=[];roam=2.6;from=new B;goal=new B;t=0;clock=0;wait=2;bury=1;shy=0;walk=0;moving=0;v=new B;constructor(e,t,n,r=lD){this.world=e,this.den=t,this.home=n,this.look=r,this.pos.copy(t),this.pos.y=this.floor(t.x,t.y,t.z),this.yaw=Math.atan2(n.x-t.x,n.z-t.z),this.build()}floor(e,t,n){return this.world.groundBelow(this.v.set(e,t,n),12)?.y??0}build(){let e=e=>new wf({color:e,emissive:new H(e).multiplyScalar(.1),flatShading:!0}),t=e(this.look.body),n=e(this.look.deep),r=e(this.look.soft),i=new U({color:0xfffbe6}),a=new U({color:526346}),o=(e,t,n,r=0,i=0,a=0)=>{let o=new W(e,t);return o.castShadow=!0,o.position.set(r,i,a),n.add(o),o};this.root.add(this.body);let s=this.look.hermit,c=s?.6:1.05;if(s)o(new K(.75,1).scale(1.12,.72,.9),t,this.body,0,.95,.25);else{this.radius=1.7;let e=new K(1,1),i=e.attributes.position;for(let e=0;e<i.count;e++){let t=i.getZ(e),n=i.getY(e);i.setXYZ(e,i.getX(e)*(1.55+t*.28),n*(n>0?.62:.34),t*.98)}e.computeVertexNormals(),o(e,t,this.body,0,.98,0),o(new K(1,1).scale(1.25,.3,.8),r,this.body,0,.78,.06);for(let e of[-1,1])for(let t=0;t<3;t++){let r=o(new Sl(.13,.42,4),n,this.body,e*(1.72-t*.16),1.08,.42-t*.42);r.rotation.z=-e*1.25}}s&&o(new K(.5,0).scale(.9,.8,1.3),r,this.body,0,.95,-.55);for(let e of[-1,1]){let r=new V;r.position.set(e*.3,1.35,.6),r.rotation.z=-e*.16,this.body.add(r),this.eyes.push(r),o(new G(.05,.08,.6,5).translate(0,.3,0),t,r);let l=new V;l.position.y=.7,r.add(l),this.balls.push(l),o(new K(.21,1),i,l),o(new K(.12,1),a,l,0,.01,.13),o(new K(.04,0),i,l,-.04,.07,.235),s||(o(new bl(.42,.1,.16),a,r,0,.97,.1).rotation.z=-e*.4);for(let r=0;r<(s?3:4);r++){let i=new V;i.position.set(e*c,.85,.35-r*(s?.35:.3)),i.rotation.y=e*(r-1)*.35,this.body.add(i),this.legs.push(i),o(new G(.07,.09,.75,5),n,i,e*.3,.1,0).rotation.z=-e*1.25,o(new G(.075,.02,1.05,5),t,i,e*.78,-.33,0).rotation.z=e*.28}let u=s?e>0?1.35:.9:1.6,d=new V;d.position.set(e*(s?.6:.95),.9,.75),this.body.add(d),this.claws.push(d),o(new G(.1,.12,.6,5),n,d,e*.15,0,.2).rotation.set(1.3,0,-e*.5);let f=new V;f.position.set(e*.28,.05,.5),f.scale.setScalar(u),d.add(f),o(new K(.27,0).scale(.85,.8,1.1),t,f,0,0,.1),o(new Sl(.12,.5,4),t,f,e*.1,.05,.5).rotation.x=Math.PI/2-.1,o(new Sl(.085,.38,4),n,f,-e*.1,-.03,.44).rotation.x=Math.PI/2+.15}let l=new U({color:0xffe23a,fog:!1});this.root.add(this.marker),this.marker.add(new W(new G(.2,.1,.75,5).translate(0,.55,0),l),new W(new K(.13,0),l));let u=e(this.look.shellA),d=e(this.look.shellB);if(s)for(let e=0;e<dD;e++){let t=e/9,n=.82*(1-t)**.8+.13,r=e*1.05+2.6,i=.5*(1-t),a=new B(Math.cos(r)*i,1.3+t*1.75,-.75+Math.sin(r)*i-t*.35),s=o(new K(1,1),e%2?d:u,this.body,...a.toArray());s.visible=!1,this.shell.push({mesh:s,home:a,size:n,from:new B,done:!1})}}marker=new V;news=!1;calling=!1;set(e){this.state=e,this.t=0,this.onState(e)}comeOut(){this.state===`hiding`&&(this.goal.copy(this.home),this.set(`emerging`))}startOutside(){this.pos.copy(this.home),this.pos.y=this.floor(this.pos.x,this.home.y+4,this.pos.z),this.goal.copy(this.pos),this.bury=0,this.state=`out`;for(let e of this.shell)e.done=e.mesh.visible=!0,e.mesh.position.copy(e.home),e.mesh.scale.setScalar(e.size)}hide(){this.pos.set(this.den.x,this.floor(this.den.x,this.den.y,this.den.z),this.den.z),this.yaw=Math.atan2(this.home.x-this.den.x,this.home.z-this.den.z),this.bury=1,this.state=`hiding`,this.t=0;for(let e of this.shell)e.done=e.mesh.visible=!1}settle(e){this.home=e.clone()}glideTo(e){this.from.copy(this.pos),this.home=e.clone(),this.home.y=this.floor(e.x,e.y+6,e.z),this.set(`gliding`)}push(e){if(e.y>this.pos.y+2.2||e.y<this.pos.y-2.3)return;let t=e.x-this.pos.x,n=e.z-this.pos.z,r=Math.hypot(t,n),i=this.radius+.5;if(r<i){let a=r>.001?(i-r)/r:0;e.x+=r>.001?t*a:i,e.z+=n*a}}update(e,t){this.t+=e,this.clock+=e;let n=t=>1-Math.exp(-t*e),r=Math.hypot(t.x-this.pos.x,t.z-this.pos.z),i=Math.atan2(t.x-this.pos.x,t.z-this.pos.z),a=0,o=()=>{let t=this.goal.x-this.pos.x,o=this.goal.z-this.pos.z,s=Math.hypot(t,o);if(s<.1)return!0;let c=Math.atan2(t,o),l=c+Math.PI/2,u=c-Math.PI/2;if(this.yaw=pD(this.yaw,Math.cos(l-this.yaw)>Math.cos(u-this.yaw)?l:u,n(6)),r<this.radius+.75&&Math.cos(c-i)>.3)return!1;a=Math.min(s,fD*e),this.pos.x+=t/s*a,this.pos.z+=o/s*a;let d=this.floor(this.pos.x,this.pos.y+2,this.pos.z);return this.pos.y+=(d-this.pos.y)*n(14),!1};if(this.state===`gliding`){let t=Math.min(1,this.t/6.5),n=t*t*(3-2*t),r=1-n,i=Math.max(this.from.y,this.home.y)+9;this.pos.set(r*this.from.x+n*this.home.x,r*r*this.from.y+2*r*n*i+n*n*this.home.y,r*this.from.z+n*this.home.z),this.yaw+=e*1.6*(1-t),t>=1&&(this.goal.copy(this.pos),this.set(`out`))}else if(this.state===`hiding`)this.yaw=pD(this.yaw,i,n(3));else if(this.state===`emerging`){if(this.t>1&&o()){this.set(`rebuilding`);for(let e of this.shell)e.from.copy(t)}}else if(this.state===`rebuilding`){this.yaw=pD(this.yaw,i,n(5));let e=0;this.root.updateMatrixWorld(),this.shell.forEach((n,r)=>{let i=(this.t-.5-r*.24)/.55;if(i<0)e++,n.from.copy(t).y+=1.4;else if(i<1){e++,n.mesh.visible=!0,this.body.worldToLocal(this.v.copy(n.from));let t=i*i*(3-2*i);n.mesh.position.lerpVectors(this.v,n.home,t),n.mesh.position.y+=Math.sin(t*Math.PI)*2.2,n.mesh.scale.setScalar(.3+(n.size-.3)*t)}else n.done||(n.done=!0,this.onPiece(r)),n.mesh.position.copy(n.home),n.mesh.scale.setScalar(n.size*(1+.35*Math.max(0,1.5-i)))}),!e&&this.t>3.9&&this.set(`out`)}else if(this.talking||r<5)this.yaw=pD(this.yaw,i,n(5)),this.wait=2.5,this.goal.copy(this.pos);else if((this.wait-=e)<0&&o()){this.wait=2.5+Math.random()*4;let e=Math.random()*6.283,t=Math.random()*this.roam;this.goal.set(this.home.x+Math.sin(e)*t,0,this.home.z+Math.cos(e)*t)}this.moving+=(+(a>0)-this.moving)*n(12),this.walk+=e*(this.moving>.1?19:2),this.bury+=(+(this.state===`hiding`)-this.bury)*n(3),this.shy+=(+(this.state===`hiding`&&r<4.2&&!this.talking)-this.shy)*n(9);let s=+(this.state===`gliding`||this.state===`out`&&this.t<2.2&&this.t>0),c=this.state===`hiding`;this.marker.visible=!this.talking&&(c?this.calling:this.news&&this.state===`out`),this.marker.position.set(0,(c?10.6-this.pos.y:this.look.hermit?3.9:3.2)+Math.sin(this.clock*4)*.15,0),this.root.position.copy(this.pos),this.root.position.y-=this.bury*1.32+this.shy*.45,this.root.rotation.y=this.yaw,this.body.position.y=Math.abs(Math.sin(this.walk))*.1*this.moving+Math.sin(this.clock*2)*.025+s*Math.abs(Math.sin(this.t*9))*.5,this.body.rotation.z=Math.sin(this.walk)*.06*this.moving;let l=this.clock%3.7<.13?.1:1-this.shy*.85;this.balls.forEach(e=>{e.scale.y=l}),this.eyes.forEach((e,t)=>{e.rotation.x=Math.sin(this.clock*1.7+t)*.07}),this.legs.forEach((e,t)=>{e.rotation.z=Math.sin(this.walk+t*2.1)*.28*this.moving}),this.claws.forEach((e,t)=>{e.rotation.x=-(s*1.1)+Math.sin(this.clock*(this.talking?7:1.8)+t*2)*(this.talking?.22:.08)})}},hD=`Flint`,gD=[`HEY! Down there! Are you the shrimp Clay wrote about?`,`I'm Flint! Clay's cousin! I climbed all the way up here, and nobody else has EVER done that!`,`...`,`I can't get down.`,`There are three taps. Turn one and you get bubbles, and bubbles lift you! The first is on the toy bricks. HURRY! I mean, no rush!`],_D=[`You made it! I wasn't scared. I was guarding the flag.`,`So... those bubbles go DOWN as well, do they? Gently?`,`Right. I'll go first. To check it's safe. For you.`,`Don't tell Clay I had my eyes shut!`],vD=[`Ground! Lovely, flat ground!`,`You climbed all that just to fetch me? That's... actually very brave. Braver than me. Slightly.`,`Come and use the castle whenever you like. And say hello to Clay. Say I looked heroic.`],yD=[[`I'm thinking of climbing something else tomorrow.`,`Something shorter.`],[`Clay carries a whole house around. I don't need one. I've got CLAWS.`,`Don't tell Clay, but the house does look cosy.`],[`Ride the tall bubbles again! I'll watch from here.`,`From the ground. Where I live now.`],[`Clay hides from everything. I climb everything.`,`We both end up stuck. It runs in the family.`]],bD=e=>yD[e%yD.length],xD=[`I had a letter from my cousin Flint! Flint lives in the tank next door.`,`It says: "Climbed the castle. Everything is fine. Please send help."`,`Hmm. I don't think everything is fine.`,`I've taken the cap off the green hose, over by the glass. It goes all the way there. Would you have a look?`],SD=[`I found something bigger than the castle. MUCH bigger.`,`There's a sunny bit on top, then a hole, and then it just keeps going DOWN.`,`I looked over the edge. Once. Then I came straight home.`,`I took the cap off the yellow hose. You go first! I'll guard the castle.`],CD=[`You found Flint? Stuck on top of the castle?`,`Flint climbs, I hide. That's what you get with one regular crab and one hermit in the family.`,`Heroic, was it? Eyes shut the whole way down, I bet.`,`Thank you for looking after my family. You're part of it now, you know.`],wD=`Chef`,TD=`Heavy is the shrimp that fries the rice.`,ED=[TD,`Heavier still when there is nothing to fry it WITH.`,`My ingredients floated off all over the castle. Look at this wok. That is just warm rice.`,`Five things: a carrot, peas, an egg, soy sauce and a spring onion.`,`Bring them to me and I will make you something worth the climb.`],eO=[[TD],[`Do you hear that shouting? From the tower?`,`Somebody should help Flint. I would go, but the rice.`],[`Come back when Flint is down. I have a job for you, and I cannot think with this noise.`]],tO=e=>eO[e%eO.length],nO=[`The carrot went over to the tall bricks on the right. Hop up, chop chop.`,`The peas rolled behind the castle. Peas always go where nobody looks.`,`The egg landed on a cork beside the first bubbles. Fly out of them, towards the front glass.`,`The soy sauce is balancing above the purple roof on the left. The first bubbles pass close by.`,`The spring onion drifted to a high cork on the right. Jump from the very top, and flutter.`],rO=(e,t)=>[t?`Still ${e.length===1?`one thing`:`${e.length} things`} to find.`:`No rush. The rice has been warm since Tuesday.`,nO[e[t%e.length]]],iO=[`Carrot. Peas. Egg. Soy sauce. Spring onion.`,`Stand back. This is the part I trained for.`],aO=[[`You know, the recipe has one last ingredient.`,`Shrimp.`,`...`,`Why are you backing away? I meant ME. I put a little of myself into every dish.`,`...That came out wrong too.`],[TD],[`The hat suits you. Mine is taller, of course.`],[`Flint had three bowls. Nobody has told Clay.`],[`The secret is a very hot wok.`,`The other secret is how the fire stays lit down here.`]],oO=e=>aO[e%aO.length],sO=26,cO=[0xffffff,0xfff3c4],lO=[0xffffff,0xff8a2a,0xffffff,0xffc22e,0xfff3c4,8377434];function uO(){let e=new V,t=J(0xffffff,{emissive:4868690});e.position.set(0,2,.03),e.rotation.z=-.1;let n=(n,r,i=0,a=0)=>{let o=new W(n,t);o.position.set(Math.sin(i)*a,r,Math.cos(i)*a),o.castShadow=!0,e.add(o)};n(new G(.33,.29,.42,8),.12);for(let e=0;e<5;e++)n(new K(.27,0),.47,e*1.257,.24);return n(new K(.31,0),.62),e}var dO=class{root=new V;pos=new B;state=`out`;talking=!1;news=!1;marker=new V;bowl=new V;party=0;shrimp=new tC(3112432);wok=new V;at=new B;flames=[];rice;clock=0;M=new pr;Q=new _n;E=new Cr;S=new B(1,1,1);v=new B;still={vel:new B,move:`ground`,moveTime:1,yaw:0,crouching:!1};constructor(e,t,n,r,i){let a=(t,n)=>e.groundBelow(this.v.set(t,5,n),10)?.y??0;this.pos.set(t,a(t,n),n),this.at.set(r,a(r,i),i),this.still.yaw=Math.atan2(r-t,i-n);let o=(e,t,n,r=0,i=0,a=0)=>{let o=new W(e,t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o},s=J(0xffffff,{emissive:4868690}),c=J(2895674,{side:2});this.shrimp.wear(uO()),this.shrimp.root.position.copy(this.pos),this.root.add(this.shrimp.root);let l=new V;l.position.copy(this.at),this.root.add(l);for(let e=0;e<5;e++)o(new K(.32,0),J(6975366),l,Math.sin(e*1.257)*.75,.12,Math.cos(e*1.257)*.75);for(let e=0;e<5;e++){let t=o(new Sl(.2,.75,4).translate(0,.37,0),new U({color:e%2?0xffd23a:0xff7a2a,fog:!1}),l,Math.sin(e*1.257)*.32,.1,Math.cos(e*1.257)*.32);t.castShadow=!1,this.flames.push(t)}this.wok.position.y=.95,l.add(this.wok),o(new cf([[0,0],[.5,.06],[.85,.28],[1.05,.55]].map(e=>new z(e[0],e[1])),9),c,this.wok);let u=o(new bl(.16,.12,1),J(0xa8693c),this.wok,0,.55,-1.45);u.rotation.x=.15,this.wok.rotation.order=`YXZ`,this.wok.rotation.y=this.still.yaw,this.rice=new tl(new lf(.085,0).scale(1,.6,.6),s,sO),this.rice.frustumCulled=!1,this.wok.add(this.rice);let d=t+1.6,f=n+1.5;this.bowl.position.set(d,a(d,f),f),this.root.add(this.bowl),o(new G(.75,.9,.7,7),J(6975366),this.bowl,0,.3),o(new cf([[0,0],[.35,0],[.62,.22],[.72,.5]].map(e=>new z(e[0],e[1])),9),J(0xe8352c,{side:2}),this.bowl,0,.66),o(new K(.62,1).scale(1,.55,1),J(0xfff3d0),this.bowl,0,1.12);for(let e=0;e<11;e++){let t=e*2.4,n=.1+e*.042;o(new K(.09,0),J([0xff8a2a,8377434,0xffc22e][e%3]),this.bowl,Math.sin(t)*n,1.46-n*n*.7,Math.cos(t)*n)}let p=new U({color:0xffe23a,fog:!1});this.marker.add(new W(new G(.2,.1,.75,5).translate(0,.55,0),p),new W(new K(.13,0),p)),this.root.add(this.marker),this.serve(!1)}serve(e){let t=e?lO:cO;for(let e=0;e<sO;e++)this.rice.setColorAt(e,new H(t[e%t.length]));this.rice.instanceColor.needsUpdate=!0,this.bowl.visible=e}cook(){this.serve(!0),this.party=3}get wokTop(){return this.at.clone().setY(this.at.y+2)}push(e){if(!(e.y>this.pos.y+2.2))for(let[t,n]of[[this.pos,1.1],[this.at,1.6],[this.bowl.position,1.3]]){if(t===this.bowl.position&&!this.bowl.visible)continue;let r=e.x-t.x,i=e.z-t.z,a=Math.hypot(r,i);a<n&&a>.001&&(e.x+=r*(n-a)/a,e.z+=i*(n-a)/a)}}update(e,t){this.clock+=e,this.party=Math.max(0,this.party-e),this.marker.visible=this.news&&!this.talking,this.marker.position.copy(this.pos).y+=3.3+Math.sin(this.clock*4)*.15;let n=1+Math.min(1,this.party)*2.2,r=this.clock,i=this.talking?t:this.at,a=Math.atan2(i.x-this.pos.x,i.z-this.pos.z)-this.still.yaw;this.still.yaw+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-7*e)),this.shrimp.update(e,this.still),this.flames.forEach((e,t)=>e.scale.set(1,.75+.35*Math.sin(r*13+t*2.1),1));let o=r*.85%1,s=Math.max(0,Math.sin(o*Math.PI*2));this.wok.rotation.x=-.22*s,this.wok.position.y=.95+.14*s;for(let e=0;e<sO;e++){let t=e*2.4,r=.12+e%7*.09,i=Math.max(0,Math.min(1,(o-.12-e%5*.03)/.6)),a=Math.sin(i*Math.PI)*(.7+e%4*.28)*n;this.rice.setMatrixAt(e,this.M.compose(this.v.set(Math.sin(t)*r,.22+r*.25+a,Math.cos(t)*r-a*.12),this.Q.setFromEuler(this.E.set(t+i*9,t,i*6)),this.S))}this.rice.instanceMatrix.needsUpdate=!0}},fO=[`carrot`,`peas`,`egg`,`soy sauce`,`spring onion`],pO=[[24,6.3,3],[8,1.9,-17],[-16.6,13.9,5],[-6,17.7,2],[23.6,29.4,3]],mO=class{group=new V;items=[];wanted=!1;constructor(){let e=J(0xff8a2a,{emissive:4856832}),t=J(5818696,{emissive:997900}),n=J(0x9be85a,{emissive:2050572}),r=J(0xfff8ea,{emissive:4867644}),i=J(0xffc22e,{emissive:5911552}),a=J(5909020,{emissive:1837061}),o=J(0xe8352c,{emissive:3934213});pO.forEach(([s,c,l],u)=>{let d=new V,f=new V;d.add(f),d.position.set(s,c,l),this.group.add(d),this.items.push({root:d,base:d.position.clone(),taken:!1});let p=(e,t,n=0,r=0,i=0)=>{let a=new W(e,t);return a.position.set(n,r,i),a.castShadow=!0,f.add(a),a};if(u===0){p(new Sl(.42,1.7,7).rotateX(Math.PI),e,0,-.2);for(let e=0;e<4;e++)p(new Sl(.12,.8,4).translate(0,.4,0),t,0,.6).rotation.set(Math.cos(e*1.57)*.4,0,Math.sin(e*1.57)*.4);f.rotation.z=.45}if(u===1){p(new lf(1,1).scale(1.15,.42,.34),t,0,-.12,-.1);for(let e=-2;e<3;e++)p(new K(e?.25-Math.abs(e)*.02:.28,0),n,e*.39,.08-Math.abs(e)*.03,.14);f.rotation.z=.25}if(u===2){let e=new K(.72,1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getY(e);t.setXYZ(e,t.getX(e)*(1-n*.22),n*1.25,t.getZ(e)*(1-n*.22))}e.computeVertexNormals(),p(e,r);for(let e=0;e<6;e++){let t=e*2.4,n=-.45+e*.19,r=.7*Math.sqrt(Math.max(.1,1-(n/.9)**2))*(1-n*.2);p(new K(.1,0),i,Math.sin(t)*r,n,Math.cos(t)*r)}f.rotation.z=-.2}if(u===3&&(p(new G(.42,.5,1,7),a,0,-.35),p(new G(.16,.42,.45,7),a,0,.37),p(new G(.2,.2,.32,7),o,0,.74),p(new G(.49,.52,.45,7),r,0,-.35),f.rotation.z=-.25),u===4){for(let e=0;e<3;e++){let n=(e-1)*.3,i=p(new G(.13,.17,.7,5),r,n,-.65);i.rotation.z=-n*.4;for(let e of[-1,1]){let r=p(new Sl(.12,1.5,4).translate(0,.75,0),t,n,-.35);r.rotation.z=-n*.8+e*.14}}p(new G(.5,.5,.16,7).scale(1,1,.45),o,0,-.45),f.rotation.z=.3}d.visible=!1})}get found(){return this.items.filter(e=>e.taken).length}get missing(){return this.items.flatMap((e,t)=>e.taken?[]:[t])}touch(e){if(!this.wanted)return-1;let t=this.items.findIndex(t=>!t.taken&&t.base.distanceToSquared(e)<3.4);return t>=0&&(this.items[t].taken=!0),t}update(){this.items.forEach((e,t)=>{e.root.visible=this.wanted&&!e.taken,e.root.rotation.y=ex.value*1.6+t,e.root.position.y=e.base.y+Math.sin(ex.value*2.2+t)*.16})}},hO=class{blip;open=!1;lines=[];i=0;shown=0;done=()=>{};options=[];at=0;held=!0;box=document.getElementById(`talk`);text=document.getElementById(`talk-text`);name=document.getElementById(`talk-name`);more=document.getElementById(`talk-more`);list=document.getElementById(`talk-options`);constructor(e){this.blip=e}start(e,t,n=()=>{},r=[],i=0){this.open=!0,this.lines=t,this.i=0,this.shown=0,this.done=n,this.name.textContent=e,this.text.textContent=``,this.options=r,this.at=i,this.held=!0,this.list.hidden=!0,this.list.replaceChildren(...r.map((e,t)=>{let n=document.createElement(`button`);return n.textContent=e.label,n.tabIndex=-1,n.onpointerdown=e=>{e.preventDefault(),this.at=t,this.next()},n})),this.box.classList.add(`on`),document.body.classList.add(`talking`),this.mark()}get choosing(){return this.open&&this.options.length>0&&this.i===this.lines.length-1&&this.shown>=this.lines[this.i].length}mark(){[...this.list.children].forEach((e,t)=>e.classList.toggle(`picked`,t===this.at))}steer(e){let t=Math.abs(e)>.5;t&&!this.held&&this.choosing&&(this.at=(this.at+(e<0?1:this.options.length-1))%this.options.length,this.mark(),this.blip()),this.held=t}next(){if(!this.open)return;let e=this.lines[this.i],t=this.choosing?this.options[this.at]:null;this.shown<e.length?(this.shown=e.length,this.text.textContent=e):(this.shown=0,this.text.textContent=``,++this.i>=this.lines.length&&(this.open=!1,this.list.hidden=!0,this.box.classList.remove(`on`),document.body.classList.remove(`talking`),this.done(),t?.pick()))}update(e){if(!this.open)return;let t=this.lines[this.i],n=Math.floor(this.shown);this.shown=Math.min(t.length,this.shown+e*38);let r=Math.floor(this.shown);r!==n&&(this.text.textContent=t.slice(0,r),Math.floor(r/3)!==Math.floor(n/3)&&/\w/.test(t[r-1])&&this.blip()),this.more.style.visibility=this.shown>=t.length?`visible`:`hidden`,this.list.hidden=!this.choosing,this.more.textContent=this.choosing?`up / down, then space / (A)`:`space / (A)`}},gO=`Clay`,_O=[`One landed on a low dark rock, near the middle.`,`I saw one settle on top of the biggest rock.`,`One is stuck between the two tall pillars. You would have to bounce up there.`,`One is right on top of the tallest pillar. Of course it is.`,`One is on a leaf, about halfway up the big plant.`,`One is on the very top leaf. I get dizzy thinking about it.`,`One is just outside my pot. I can see it. I am not getting it.`,`One is on a small rock, over by the glass on the left.`,`One is floating above the little rock in the middle. Try a double jump.`,`One is on the sand, behind the big plant.`],vO=[`You found them. You found all of them!`,`And it fits! Go on, look at it from the back.`,`I'm Clay, by the way. I live in the pot.`,`You're the first neighbour I've ever had. Which is good, because I have a small favour to ask.`],yO=[`It's nearly bedtime. The big light goes off, and then it gets very, very dark.`,`There used to be glow bulbs all over the tank. Mine is the only one still going.`,`Would you carry a spark to the others? It fades quickly, so don't dawdle.`,`Touching any lit bulb makes the spark fresh again. So you can go a bit further each time.`,`Oh! There it goes. Here, take this. Good luck!`],bO=[``,`There's one on the little rock in the middle. Start there, it's close.`,`There's one on the low dark rock, on the left.`,`There's one on top of the biggest rock. Light the low one first, so you have a fresh spark.`,`There's one on a leaf, about halfway up the big plant.`,`There's one on top of the shorter pillar. Bounce fast.`,`The last sort of place you'd want to go in the dark: the very top leaf.`],xO=[`Look at that. The whole tank is glowing.`,`I used to hide in the pot when it got dark. Tonight I stayed out here the whole time.`,`Well. I closed my eyes a bit.`,`Let's leave them lit. Then I'll always know where you are. Oh, it's morning!`],SO=[[`I slept outside the pot last night. Outside!`,`Your bulbs are very good company.`],[`The big light went on this morning. It does that.`,`I think it likes us.`],[`I went for a walk today. All the way to there.`,`And then back. Lovely.`],[`Have you been to the top leaf? What's it like?`,`No, don't tell me. I'll go one day.`],[`I'm thinking of redecorating.`,`The tank could do with a few nice things, don't you think?`],[`You jump a lot.`,`I respect that.`]],CO=e=>SO[e%SO.length],wO=[[12.6,18.6,8,0xffd23a],[8,0,8,0xff8a3a],[-6.6,6,8,0xff5f8f],[-15.5,-7.5,20,0xc77dff],[-2.9,-16.5,13.4,5951999],[13.5,-12.5,26,5963712],[6.2,-13.2,26,0xf4ff6a]],TO=2.7;function EO(e){let t=document.createElement(`canvas`);t.width=t.height=96;let n=t.getContext(`2d`),i=(e,t,r,i)=>{n.fillStyle=`rgba(255,255,255,${i})`,n.beginPath();for(let i=0;i<e*2;i++){let a=i/e*Math.PI,o=i%2?t*r:t;n.lineTo(48+Math.sin(a)*o,48+Math.cos(a)*o)}n.fill()};e?(i(4,47,.13,.5),i(4,30,.2,.6)):(i(8,47,.924,.13),i(8,32,.924,.2),i(8,19,.924,.4));let a=new gl(t);return a.magFilter=a.minFilter=r,a.generateMipmaps=!1,a}var ek=6,tk=5,nk=class{story;group=new V;spark=0;dark=0;events=[];bulbs=[];orb;orbLight=new cm(0xffc872,0,15);orbHalo;orbStar;motes;white=new H(0xffffff);v=new B;M=new pr;Q=new _n;E=new Cr;S=new B;clock=0;warned=9;follow=new B;constructor(e,t){this.story=t;let n=EO(!1),r=EO(!0),i=(e,t)=>new bs(new os({map:e,color:t,blending:2,depthWrite:!1,fog:!1})),a=new wf({color:5217866,emissive:797200,flatShading:!0}),o=new Sl(.3,1.05,4).scale(1,1,.42).translate(0,.42,0);wO.forEach(([s,c,l,u],d)=>{let f=new V,p=new H(u);f.position.set(s,(e.groundBelow(new B(s,l,c),40)?.y??0)-.05,c),this.group.add(f);let m=(e,t,n=f)=>{let r=new W(e,t);return n.add(r),r};m(new G(.07,.15,1.5,5).translate(0,.75,0),a).castShadow=!0;for(let e=0;e<4;e++)m(new Sl(.16,.75,3).scale(1,1,.35).translate(0,.35,0),a).rotation.set(.95,e*1.57+d,0,`YXZ`);let h=m(new lf(.34,0).scale(1,1.35,1),new U({fog:!1}));h.position.y=1.95;let g=new wf({color:p,emissive:p,flatShading:!0}),_=Array.from({length:tk},(e,t)=>{let n=m(o,g);return n.position.y=1.45,n.rotation.set(0,t/tk*6.283,0,`YXZ`),n.castShadow=!1,n}),v=i(n,p),y=i(r,p.clone().lerp(new H(0xffffff),.5));v.position.y=y.position.y=1.95,f.add(v,y);let b=new cm(p,0,15);b.position.y=3,f.add(b);let x=d===0||t.bulbs.includes(d);this.bulbs.push({at:f.position.clone().setY(f.position.y+1.4),lit:x,glow:+!!x,speed:0,color:p,core:h,petals:_,petalMat:g,halo:v,star:y,light:b})}),this.motes=new tl(new ff(.09),new U({fog:!1}),wO.length*ek),this.motes.frustumCulled=!1,this.group.add(this.motes),this.bulbs.forEach((e,t)=>{for(let n=0;n<ek;n++)this.motes.setColorAt(t*ek+n,e.color.clone().lerp(new H(0xffffff),.35))}),this.orb=new V,this.orb.add(new W(new lf(.3,0).scale(1,1.4,1),new U({color:0xffedb0,fog:!1}))),this.orbHalo=i(n,0xffb84a),this.orbStar=i(r,0xffe9a8),this.orb.add(this.orbHalo,this.orbStar),this.group.add(this.orb,this.orbLight),this.dark=+!!this.isNight}get isNight(){return this.story.night===1||this.story.night===2}get lit(){return this.bulbs.filter(e=>e.lit).length-1}get total(){return this.bulbs.length-1}get unlit(){return this.bulbs.flatMap((e,t)=>e.lit?[]:[t])}reset(){this.story.night=0,this.story.bulbs=[],this.spark=0,this.bulbs.forEach((e,t)=>{e.lit=t===0})}start(){this.story.night=1,this.spark=Y.sparkSeconds}step(e,t){if(this.story.night!==1){this.spark=0;return}let n=this.spark;this.spark=Math.max(0,n-e),n>0&&!this.spark&&this.events.push(`out`);let r=Math.ceil(this.spark);this.spark&&r<=5&&r!==this.warned&&this.events.push(`fading`),this.warned=r,this.bulbs.forEach((e,n)=>{t.distanceToSquared(e.at)>TO*TO||(e.lit?(this.spark<Y.sparkSeconds-1.5&&this.events.push(`refill`),this.spark=Y.sparkSeconds):this.spark>0&&(e.lit=!0,this.story.bulbs.push(n),this.spark=Y.sparkSeconds,this.events.push(`lit`),this.unlit.length||(this.story.night=2,this.events.push(`all`))))})}update(e,t,n){this.clock+=e,this.dark+=(+!!this.isNight-this.dark)*(1-Math.exp(-1.8*e));let r=this.dark;this.bulbs.forEach((t,n)=>{let i=+!!t.lit;t.speed+=((i-t.glow)*90-t.speed*9)*e,t.glow+=t.speed*e;let a=Math.max(0,t.glow),o=Math.min(1,a),s=1+Math.floor(Math.sin(this.clock*1.6+n)*2.5)*.03,c=this.isNight?.3+.2*Math.sin(this.clock*3+n):.16;t.core.material.color.copy(t.color).lerp(this.white,.55*o).multiplyScalar(c+(1.1-c)*o),t.core.rotation.y=this.clock*.8+n,t.core.scale.setScalar(.7+.4*a),t.petalMat.emissiveIntensity=c*.6+.42*o;for(let e of t.petals)e.rotation.x=-.12+.95*a;t.halo.scale.setScalar((1.2+3.2*a)*s),t.halo.material.rotation=this.clock*.12+n,t.halo.material.opacity=(.15+.85*o)*(.25+.6*r),t.star.scale.setScalar(.01+4.4*a*(2-s)),t.star.material.rotation=-this.clock*.1+n*.4,t.star.material.opacity=o*(.15+.6*r),t.light.intensity=o*(.5+5.2*r);for(let e=0;e<ek;e++){let i=(this.clock*.16+e/ek+n*.13)%1,a=e*2.4+this.clock*.5+n,s=.5+i*.9;this.v.set(t.at.x+Math.sin(a)*s,t.at.y+i*3,t.at.z+Math.cos(a)*s),this.motes.setMatrixAt(n*ek+e,this.M.compose(this.v,this.Q.setFromEuler(this.E.set(a*2,a,0)),this.S.setScalar(o*Math.sin(i*Math.PI)*(.5+.7*r))))}}),this.motes.instanceMatrix.needsUpdate=!0;let i=this.spark/Y.sparkSeconds,a=i<.25?.65+.35*Math.sin(this.clock*24):1;this.follow.set(t.x+Math.cos(n)*1.35,t.y+1.75+Math.sin(this.clock*3)*.12,t.z-Math.sin(n)*1.35),this.orbLight.position.copy(t).y+=3.2,this.orb.position.distanceToSquared(this.follow)>400&&this.orb.position.copy(this.follow),this.orb.position.lerp(this.follow,1-Math.exp(-9*e));let o=this.spark>0,s=this.orb.children[0];s.visible=this.orbHalo.visible=this.orbStar.visible=o,s.scale.setScalar(.4+i*.3),s.rotation.y=this.clock*3;let c=Math.ceil(i*5)/5;this.orbHalo.scale.setScalar((.5+c*.6)*a),this.orbHalo.material.rotation=this.clock*.4,this.orbHalo.material.opacity=.4,this.orbStar.scale.setScalar((.5+c*.9)*a),this.orbStar.material.rotation=-this.clock*.5,this.orbStar.material.opacity=.75,this.orbLight.distance=7+c*8,this.orbLight.intensity=o?3.4*a*r:0}},rk=`little-tank.story`,ik=new URLSearchParams(location.search).has(`test`),ak=e=>{let t=Math.round(e*10);return`${Math.floor(t/600)}:${String(Math.floor(t/10)%60).padStart(2,`0`)}.${t%10}`},ok={pieces:`The shell pieces`,night:`The glow bulbs`,taps:`The air taps`,rice:`The ingredients`,keys:`The car keys`,race:`The jellyfish race`,tub:`The hot tub ride`},sk={clay:`Shall we do one of our adventures again? I'll count the seconds. I'm good at sitting still and counting.`,flint:`I could climb back up there. If you wanted to rescue me again. For practice. YOUR practice.`,chef:`I could cook another one. The ingredients never stay put anyway. How fast are you?`,frog:`Harold is looking at the keys again. We could let him have a head start and time you.`,captain:`Care to climb up again, lookout? Somebody may have moved the sofa.`,lobster:`Shall we take the tub out again? I have warmed right back up.`,mate:`Set sail again? Set sail again?`,sheriff:`Another round, deputy?`,snips:`So? Shall we?`},ck={pieces:[`I was hardly soft at all!`,`No hurry. I had a little nap in there.`],night:[`It was barely even dark!`,`I only closed my eyes for most of it.`],taps:[`I had only JUST started panicking!`,`I waved at you eleven times. Not that I was counting.`],rice:[`The rice is still warm. That has never happened before.`,`The rice went cold. Rice forgives. Rice waits.`],keys:[`Harold says he slipped. Harold is a slug. That is all he does.`,`Harold is telling everyone he let you win.`],race:[`Eight arms, and not one of them could follow you!`,`The jellyfish say you are heavy. They say it nicely.`],tub:[`My shades nearly came off!`,`A scenic route. I approve. I saw the frog twice.`]};function lk(e,t,n){let r=n===void 0||t<n;return[n===void 0?`${ak(t)}! Now that is a time to beat.`:r?`${ak(t)}! That beats your old best of ${ak(n)}.`:`${ak(t)}. Your best is still ${ak(n)}.`,ck[e][+!r]]}var uk=e=>document.getElementById(e),dk=uk(`game`),fk=0;uk(`title`).querySelector(`h1`).innerHTML=`A CRUSTACEAN’S LIFE`.split(` `).map(e=>`<span class="word">${[...e].map(e=>`<span style="animation-delay:${fk++*-.23}s">${e}</span>`).join(``)}</span>`).join(` `);var pk=new xy({canvas:dk,antialias:!1});pk.setPixelRatio(1),pk.shadowMap.enabled=!0,pk.shadowMap.type=1;var mk=new wi;mk.background=new H(5916244);var hk=new Ci(8375362,25,120);mk.fog=hk;var gk=new om(55,1,.15,900),_k=new xp(0xeaffd0,8021328,1.7);mk.add(_k);var vk=new dm(0xfff0dc,2.5);vk.position.set(34,90,14),vk.castShadow=!0,vk.shadow.mapSize.set(2048,2048),Object.assign(vk.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:20,far:150}),vk.shadow.bias=-8e-4,vk.shadow.normalBias=.06,mk.add(vk,vk.target);var yk=new hx,bk=new h5,xk=new o9,Sk=new TT,X=new pE(yk),Ck=new tC,wk=new yE(yk),Tk=new xE,Z=new sD,Ek=new oD,eA=new bE(dk),tA=new cD(pk),nA=yk,rA=e=>yk.pot.base.clone().addScaledVector(yk.pot.dir,e),iA=new mD(yk,rA(1.9),rA(12.5)),aA=new mD(bk,bk.flintTop.clone().setY(38),bk.flintTop.clone(),uD),oA=new dO(bk,15.2,7.2,13.2,9.2),sA=new hO(()=>Z.play(`voice`));mk.add(yk.group,bk.group,xk.group,Sk.group,Ck.root,Tk.group,iA.root,aA.root);var cA=new dT(xk,-33,45,15),lA=new f9(xk.deck,6.5,7.4,0),uA=new vC(xk,11.5,-6.6),dA=new _w(xk),fA=new _C(0xffa02e),pA=new ww(uA,fA,xk),mA=new wT(xk),hA=new lw(xk,11.5,6.8),gA=new y9(xk.stair),_A=new oS(xk.lobster),vA=new xS(xk.deck),yA=new eC(xk.deck);xk.group.add(gA.group,_A.group,vA.root,yA.group,hA.root,mA.root,pA.group,cA.root,lA.root,uA.root,dA.group);var bA=new mO,xA=uO();bk.group.add(oA.root,bA.group),Ck.wear(xA);var SA=gC();Ck.wear(SA);var CA=ow();Ck.wear(CA);var wA=function(){let e=new V,t=J(9428208,{emissive:2774370}),n=J(0xffffff,{emissive:5592405}),r=J(0xff7ab0,{emissive:5905464}),i=(t,n,r=0,i=0,a=0)=>{let o=new W(t,n);o.position.set(r,i,a),o.castShadow=!0,e.add(o)};i(new K(.52,1).scale(1,.82,1),t,0,.22);for(let e=0;e<10;e++){let t=e/10*6.2832;i(new K(.13,0),n,Math.sin(t)*.47,0,Math.cos(t)*.47)}for(let[e,t,n]of[[.3,.42,.3],[-.32,.36,.3],[0,.6,.2],[.38,.3,-.25],[-.3,.45,-.25]])i(new K(.08,0),r,e,t,n);return e.position.set(0,1.98,.02),e.rotation.x=-.08,e}(),TA=function(){let e=new V,t=J(2569070,{emissive:791088}),n=J(0xffce3a,{emissive:6964224}),r=new bu;return r.moveTo(-.85,.05),r.lineTo(-.45,.5),r.lineTo(0,.7),r.lineTo(.45,.5),r.lineTo(.85,.05),r.lineTo(.38,-.1),r.lineTo(-.38,-.1),r.closePath(),v9(new af(r,{depth:.5,bevelEnabled:!1}).translate(0,0,-.25),t,e),v9(new af(r,{depth:.42,bevelEnabled:!1}).translate(0,0,-.21).scale(1.09,1.1,1),n,e),v9(new lf(.14,0).scale(1,1,.5),n,e,0,.3,.28),e.position.set(0,2.02,.02),e.rotation.z=.08,e}(),EA=SS();EA.position.set(0,1.98,.02);for(let e of[wA,TA,EA])Ck.wear(e);Ck.wear(fA.root),fA.root.visible=!1,wk.reset(X);var ej=()=>{ik||localStorage.removeItem(rk),location.reload()},tj=new URLSearchParams(location.search).has(`tune`),nj=new Ew(Z,ej,e=>{if(eA.blocked=e,eA.release(),!e&&lj)try{Promise.resolve(dk.requestPointerLock?.()).catch(()=>{})}catch{}});document.addEventListener(`pointerlockchange`,()=>{!document.pointerLockElement&&lj&&rj._hidden&&nj.show()});var rj=function(e,t,n,r){let i=new i5({title:`Tuning (T to close)`}),a=(e,t,n,r)=>e.add(Y,t,n,r),o=i.addFolder(`Running`);a(o,`runSpeed`,4,25),a(o,`accel`,5,120),a(o,`friction`,5,120),a(o,`airAccel`,0,80),a(o,`turnSpeed`,2,30);let s=i.addFolder(`Jumping`);a(s,`jumpSpeed`,6,25),a(s,`gravity`,10,80),a(s,`fallGravity`,10,80),a(s,`maxFall`,5,50),a(s,`jumpCut`,0,1),a(s,`secondJump`,1,2),a(s,`tripleJump`,1,2);let c=i.addFolder(`In the air`);a(c,`doubleJump`),a(c,`doubleJumpSpeed`,4,25),a(c,`flutter`),a(c,`flutterTime`,0,3),a(c,`flutterLift`,0,12);let l=i.addFolder(`Jellyfish`);a(l,`jellyBounce`,8,40),a(l,`jellyHigh`,8,45);let u=i.addFolder(`Wall, long jump, backflip`);a(u,`wallSlideSpeed`,0,15),a(u,`wallJumpOut`,3,20),a(u,`wallJumpUp`,6,25),a(u,`longJumpSpeed`,8,35),a(u,`longJumpUp`,4,20),a(u,`backflipUp`,8,30);let d=i.addFolder(`Camera and look`);a(d,`cameraDistance`,5,25),a(d,`cameraFollow`,0,6),a(d,`lookSensitivity`,.2,3),a(d,`invertY`),a(d,`pixelSize`,1,6),a(i.addFolder(`Night quest`),`sparkSeconds`,5,30).step(.5);let f=i.addFolder(`Shooting`);a(f,`snapPoints`,5,30).step(1),a(f,`snipsPoints`,5,60).step(1),a(f,`orderPoints`,5,60).step(1),a(f,`aimHelp`,0,2),a(f,`aimSpeed`,.2,1.5);let p=i.addFolder(`Chasing Harold`);a(p,`thiefSpeed`,5,20),a(p,`thiefBreath`,1,12),a(p,`thiefDodge`,0,1),a(p,`thiefRest`,.5,5),i.onChange(()=>localStorage.setItem(o5,JSON.stringify(Object.fromEntries(Object.entries(Y).filter(([e,t])=>t!==a5[e])))));let m={"Copy values":()=>navigator.clipboard.writeText(JSON.stringify(Y,null,2)),"Reset to defaults":()=>{Object.assign(Y,a5),localStorage.removeItem(o5),i.controllersRecursive().forEach(e=>e.updateDisplay())}};return i.add(m,`Copy values`),i.add(m,`Reset to defaults`),i.add({"Replay the night quest":t},`Replay the night quest`),i.add({"Open the hose to Flint":n},`Open the hose to Flint`),i.add({"Open the hose to the big tank":r},`Open the hose to the big tank`),i.add({"Start the story over":e},`Start the story over`),i.hide(),i}(ej,()=>{if(!Q.thanked)return $(`meet Clay first`);sA.open||(ij&&lN(),cj.reset(),sj(),rj.hide(),$(`go and see Clay`))},()=>{Q.pipe=!0,yk.hose.setOpen(!0),sj(),rj.hide(),$(`the green hose is open`)},()=>{Q.pipe=Q.deep=!0,yk.hose.setOpen(!0),bk.deepHose.setOpen(!0),sj(),rj.hide(),$(nA===bk?`the yellow hose is open`:`the yellow hose in Flint's tank is open`)}),ij=null,aj=null,oj=()=>ij?{...Q,...ij.keep}:Q,sj=()=>function(e){if(!ik)try{localStorage.setItem(rk,JSON.stringify(e))}catch{}}(oj()),Q=function(){let e={times:{},clocks:{},pieces:[],met:!1,out:!1,thanked:!1,talks:0,night:0,bulbs:[],pipe:!1,level:1,taps:[],flint:0,told:!1,rice:0,food:[],hat:0,deep:!1,frog:!1,captain:!1,lobster:0,range:0,best:0,snips:0,snipsBest:0,look:0,ride:0,track:0,orders:0,ordersBest:0,keys:0,grabs:0};if(ik)return e;try{let t={...e,...JSON.parse(localStorage.getItem(rk)||`{}`)};return t.hat=Number(t.hat),t}catch{return e}}();Q.track!==2&&(Q.track=2,delete Q.times.tub);var cj=new nk(yk,Q);mk.add(cj.group),Q.met&&(uk(`title-hint`).textContent=`press space, click, or (A) to continue`,uk(`title-new`).hidden=!1,uk(`title-new`).onclick=()=>nj.show(!0));var lj=!1,uj=0,dj=0,fj=0,pj=e=>dA.score>e?`points ${dA.score} · new best!`:`points ${dA.score} · best ${e}`,mj=()=>{let e=_A.active?_A.state===`go`?`ice ${_A.ice}/45 · water ${_A.water}%`:`the hot tub`:yA.active?`orders ${yA.score}${Q.orders<2?`/${Y.orderPoints}`:yA.score>Q.ordersBest?` · new best!`:` · best ${Q.ordersBest}`} · mistakes ${yA.misses}/3`:gA.on?`jellyfish ${gA.n}/${gA.total}${gA.n===gA.total?` · ring the bell!`:``}`:dA.active&&dA.level===2?Q.snips<2?`points ${dA.score}/${Y.snipsPoints}`:pj(Q.snipsBest):dA.active?Q.range<2?`points ${dA.score}/${Y.snapPoints}`:pj(Q.best):nA===xk&&Q.keys===1?`Harold is ${_T[mA.grabs]} · grabs ${mA.grabs}/3`:nA===xk&&Q.keys===2?`bring the keys to the frog`:nA===xk&&Q.look===2?`tell Captain Olive what you saw`:nA===xk?X.pos.y>34?`the shallows`:`the deep`:nA===bk?[Q.flint<2&&`air taps ${bk.on}/${bk.taps.length}`,Q.rice===1&&`ingredients ${bA.found}/${fO.length}`].filter(Boolean).join(` · `)||`Flint's castle`:Q.night&&ij?.quest!==`pieces`?`glow bulbs ${cj.lit}/${cj.total}`:Q.met?`shell pieces ${dj}/${yk.flakes.length}`:`someone is in the pot...`;uk(`hud-text`).textContent!==e&&(uk(`hud-text`).textContent=e);let t=ij&&Q.times[ij.quest],n=ij?`time ${ak(ij.time)} · ${t===void 0?`no best yet`:`best ${ak(t)}`}`:aj?aj.text:``;uk(`hud-time`).textContent!==n&&(uk(`hud-time`).textContent=n),uk(`hud-time`).classList.toggle(`best`,!ij&&!!aj?.best),uk(`spark`).style.width=`${(dA.active?dA.left:cj.spark/Y.sparkSeconds)*100}%`,uk(`spark-box`).style.opacity=dA.active||Q.night===1&&nA===yk?`1`:`0`};(Q.pieces.length||Q.out)&&(Q.met=!0),yk.flakes.forEach((e,t)=>{Q.pieces.includes(t)&&(e.taken=!0,e.mesh.visible=!1,dj++)}),mj(),Q.out&&iA.startOutside(),yk.hose.setOpen(Q.pipe),bk.deepHose.setOpen(Q.deep),Q.taps.forEach(e=>bk.turnOn(e,!0)),Q.food.forEach(e=>{bA.items[e].taken=!0}),bA.wanted=Q.rice===1,oA.serve(Q.rice===2),Q.keys===1?mA.begin(Q.grabs):Q.keys>1&&mA.retire(!0),Q.keys===3&&xk.twingo.start(!0);var hj=e=>{Q.hat=e,xA.visible=e===1,SA.visible=e===2,CA.visible=e===3,wA.visible=e===4,TA.visible=e===5,EA.visible=e===6};Q.look===1&&gA.begin(),hj(Q.hat),Q.flint>=2?aA.settle(bk.flintDown):aA.roam=.6,aA.startOutside();var gj=[{from:1,to:2,hose:yk.hose,yaw:Math.atan2(-14,-2.5)},{from:2,to:1,hose:bk.hose,yaw:bk.spawnYaw-Math.PI},{from:2,to:3,hose:bk.deepHose,yaw:1.35-Math.PI},{from:3,to:2,hose:xk.hose,yaw:xk.spawnYaw-Math.PI}];function _j(e,t){nA=[yk,bk,xk][e-1],X.world=wk.world=nA,Q.level=e,yj=0,yk.group.visible=iA.root.visible=cj.group.visible=e===1,bk.group.visible=aA.root.visible=e===2,xk.group.visible=e===3;let n=e===3,r=n?74:42,i=n?4096:2048;Sk.group.scale.setScalar(n?1.5:1),Sk.group.rotation.y=e===2?Math.PI*.5:0,Sk.group.position.y=n?1.8:e===2?.3:0,vk.position.set(34,n?118:90,14),vk.target.position.y=n?28:0,vk.target.updateMatrixWorld(),Object.assign(vk.shadow.camera,{left:-r,right:r,top:r,bottom:-r,far:n?190:150}),vk.shadow.camera.updateProjectionMatrix(),vk.shadow.mapSize.x!==i&&(vk.shadow.mapSize.set(i,i),vk.shadow.map?.dispose(),vk.shadow.map=null),Tk.top=nA.waterY-.2,Tk.bubbles=nA.bubbles,bj=-1;let a=t&&(gj.find(n=>n.from===e&&n.to===t)??gj.find(t=>t.from===e));a?X.place(a.hose.exit(iM),Math.atan2(a.hose.dir.x,a.hose.dir.z)):X.respawn(),wk.reset(X),a&&(wk.yaw=a.yaw)}var $=e=>{uk(`msg`).textContent=e,uk(`msg`).style.opacity=`1`,fj=4};function vj(e=!1){if(e&&nA===yk&&!Q.met){let{base:e,dir:t}=yk.pot;tM(e.clone().addScaledVector(t,4).setY(5.6),e.clone().addScaledVector(t,25).setY(9),3.4)}lj=!0,document.body.classList.add(`playing`),Z.unlock(),X.respawn(),wk.reset(X)}eA.onKey=e=>{if(e===`Escape`&&(nj.open?nj.close():nj.show()),e===`KeyT`&&tj&&(rj._hidden?(rj.show(),document.exitPointerLock?.()):rj.hide()),e===`KeyH`&&uk(`help`).classList.toggle(`on`),e===`KeyM`&&(Z.muted=!Z.muted,$(Z.muted?`sound off`:`sound on`)),e===`KeyC`&&lj){let e=[0,+(oj().rice===2),Q.range===2?2:0,Q.snips===2?3:0,oj().ride===2?4:0,oj().look===3?5:0,Q.orders===2?6:0].filter((e,t)=>!t||e);hj(e[(e.indexOf(Q.hat)+1)%e.length]),sj()}e===`KeyR`&&dA.active?(dA.stop(),$(`round stopped`)):e===`KeyR`&&yA.active?(yA.stop(),$(`back in harbour`)):e===`KeyR`&&_A.active?ij?lN():(tN(),$(`ride stopped`)):e===`KeyR`&&lj&&!sA.open&&(X.respawn(),wk.reset(X))};var yj=0,bj=-1,xj=0,Sj=1,Cj=0,wj=0,Tj=!1,Ej=new B,eM=new B;function tM(e,t,n){eM.copy(e),Ej.copy(t),wj=n}var nM=1/120,rM=new B,iM=new B,aM=new B,oM=new B,sM=new B(0,40,0);function cM(){if(_A.active)X.pos.copy(_A.seat),X.prev.copy(_A.seat),X.vel.set(0,0,0),X.yaw=_A.yaw,X.ignorePresses(eA);else{X.step(nM,eA,wk.yaw);for(let e of X.events)Z.play(e),e===`land`?(Ck.kick(-Math.min(9,2+X.landSpeed*.35)),Tk.emit(X.pos,7,!1)):e===`skid`?Tk.emit(X.pos,6,!1):(Ck.kick(5),Tk.emit(X.pos,e===`flutter`?10:8,!0));X.events.length=0,X.move===`flutter`&&!nA.lift(X.pos)&&Math.random()<.12&&Tk.emit(X.pos,1,!0,1),nA===bk?(aA.push(X.pos),oA.push(X.pos)):nA===yk&&iA.push(X.pos);for(let e of gj)e.from===Q.level&&e.hose.check(X.pos)&&!xj&&!sA.open&&(xj=.001,Sj=e.to,Z.play(`hose`));if(nA===xk){cA.push(X.pos),uA.push(X.pos),hA.push(X.pos),lM.push(X.pos);let e=lM.soaking(X.pos);if(e!==dM&&(dM=e,e&&(Z.play(`splash`),Tk.emit(X.pos.clone().setY(X.pos.y+1.6),16,!0,5))),dA.active){dA.hold(X.pos,nM);let e=wk.yaw+Math.PI-X.yaw;X.yaw+=Math.atan2(Math.sin(e),Math.cos(e))*.15}return vA.push(X.pos),yA.active&&(X.yaw=yA.hold(X.pos,nM)),gA.step(iM.copy(X.pos).setY(X.pos.y+1),X.grounded,sA.open||!!xj||yA.active||dA.active),lA.push(X.pos)}if(iM.copy(X.pos).y+=1,nA===bk){let e=bA.touch(iM);e>=0&&(Q.food.push(e),sj(),Z.play(`flake`),Tk.emit(bA.items[e].base,14,!0),$(`you found the ${fO[e]}!`),bA.missing.length||(Z.play(`done`),$(`that's everything! back to the chef`)));let t=Q.flint?bk.touch(iM):-1;if(t<0)return;let n=bk.columns[t];Q.taps.push(t),sj(),Z.play(`tap`),Tk.emit(bk.taps[t].at,14,!0),$([`bubbles beside the castle wall!`,`bubbles up on the castle roof!`,`bubbles all the way to the top!`][t]),tM(new B(n.x,(n.y+n.top)/2-1,n.z),new B(n.x-9,n.y+7,Math.min(18,n.z+17)),2.4)}else{sA.open||cj.step(nM,iM);for(let e of cj.events)e===`lit`?(Z.chime(cj.lit*2),Tk.emit(iM,14,!0),sj(),Q.night===1&&cj.lit===1&&$(`fresh spark! on to the next`)):e===`all`?(Z.play(`done`),$(`every bulb is glowing. go and see Clay`),sj()):(Z.play(e),e===`out`&&$(`the spark went out. touch a glowing bulb`));if(cj.events.length=0,Q.met)for(let e of yk.flakes)!e.taken&&e.mesh.position.distanceToSquared(iM)<2.4&&(e.taken=!0,e.mesh.visible=!1,dj++,mj(),Q.pieces.push(yk.flakes.indexOf(e)),sj(),Tk.emit(e.base,12,!0),Z.play(`flake`),dj===yk.flakes.length&&(Z.play(`done`),$(`that's every piece! back to the pot`)))}}}iA.onPiece=e=>{Z.chime(e),Tk.emit(iA.root.position.clone().setY(iA.pos.y+1.6),4,!0)},iA.onState=e=>{e===`out`&&(Q.out=!0,sj(),Z.play(`done`))},cA.onHop=e=>{e&&Math.random()<.35&&Z.play(`ribbit`)},aA.onState=e=>{e===`out`&&(Z.play(`land`),Tk.emit(aA.pos,12,!1))};var lM=xk.lobster,uM=0,dM=!1,fM=null,pM=()=>[uA,lA,vA,...hA.where===`away`?[]:[hA]].reduce((e,t)=>X.pos.distanceTo(t.pos)<X.pos.distanceTo(e.pos)?t:e),mM=()=>fM??(nA===yk?iA:nA===xk?X.pos.y>34?cA:mA.state===`out`&&X.pos.distanceTo(mA.pos)<5?mA:X.pos.distanceTo(lM.pos)<9?lM:pM():!Tj&&X.pos.distanceTo(oA.pos)<7&&X.pos.distanceTo(oA.pos)<X.pos.distanceTo(aA.pos)?oA:aA),hM=0,gM=0,_M=new B;function vM(){if(!lj||sA.open||dA.active||_A.active||yA.active||xj||wj>0||!X.grounded)return!1;if(nA!==yk){let e=mM();return _M.subVectors(X.pos,e.pos),e.state===`out`&&Math.abs(_M.y)<2.5&&Math.hypot(_M.x,_M.z)<(e===lM?7:4.5)}if(iA.state===`emerging`||iA.state===`rebuilding`||iA.state===`hiding`&&dj===yk.flakes.length)return!1;_M.subVectors(X.pos,iA.pos);let e=Math.abs(_M.y);_M.y=0;let t=_M.length();return e<2.5&&(iA.state===`out`?t<4.5:t<9&&_M.dot(yk.pot.dir)>t*.7)}function yM(){let e,t=()=>{},n=[];Tj=Q.flint===0,Q.flint===0?(e=gD,t=()=>{Q.flint=1,Tj=!1,aN(`taps`)}):Q.flint===1&&ij?.quest===`taps`?(e=uN(`taps`),t=()=>{aA.roam=2.6,aA.glideTo(bk.flintDown),Z.play(`flutter`)}):Q.flint===1?(uN(`taps`),e=_D,t=()=>{Q.flint=2,Q.talks=0,aA.roam=2.6,aA.glideTo(bk.flintDown),Z.play(`flutter`),$(`follow Flint down!`)}):Q.flint===2?(e=vD,t=()=>{Q.flint=3,Z.play(`done`)}):Q.rice===2&&!Q.deep?(e=SD,t=()=>{Q.deep=!0,bk.deepHose.setOpen(!0),Z.play(`lamp`),$(`the yellow hose is open`),tM(new B(-13,2.5,14),new B(-6,7,0),2.4)}):[e,n]=pN(bD(Q.talks++),sk.flint,`taps`),aA.talking=!0,sA.start(hD,e,()=>{aA.talking=!1,t(),sj()},n,n.length-1)}var bM=0;function xM(){let e,t=()=>{},n=[];Q.rice===0&&Q.flint<2?e=tO(bM++):Q.rice===0?(e=ED,t=()=>{Q.rice=1,aN(`rice`),bA.wanted=!0,Z.play(`lamp`),$(`find five ingredients around the castle`)}):Q.rice===1&&bA.missing.length?e=rO(bA.missing,bM++):Q.rice===1&&ij?.quest===`rice`?(e=[iO[0],...uN(`rice`)],t=()=>{oA.cook(),Ck.kick(6),Z.play(`sizzle`),Z.play(`done`),Tk.emit(oA.wokTop,24,!0)}):Q.rice===1?(uN(`rice`),e=iO,t=()=>{Q.rice=2,hj(1),bM=0,bA.wanted=!1,oA.cook(),Ck.kick(6),Z.play(`sizzle`),Z.play(`done`),Tk.emit(oA.wokTop,24,!0),$(`fried rice! and a chef's hat of your own (C changes hats)`)}):[e,n]=pN(oO(bM++),sk.chef,`rice`),oA.talking=!0,sA.start(wD,e,()=>{oA.talking=!1,t(),sj()},n,n.length-1)}var SM=0,CM=0,wM=[];function TM(){let e,t=()=>{},n=[];Q.captain?wM.length?(e=wM,wM=[]):Q.look===0?(e=p9,t=()=>{Q.look=1,CM=0,aN(`race`),EM()}):Q.look===1?e=h9(CM++):Q.look===2?(e=g9,t=()=>{Q.look=3,CM=0,hj(5),Ck.kick(6),Z.play(`done`),Tk.emit(X.pos.clone().setY(X.pos.y+2.4),20,!0),$(`lookout first class! and a captain's hat of your own (C changes hats)`)}):[e,n]=pN(u9(CM++),sk.captain,`race`):(e=c9,t=()=>{Q.captain=!0}),lA.talking=!0,sA.start(s9,e,()=>{lA.talking=!1,t(),sj()},n,n.length-1)}function EM(){gA.begin(),Z.play(`bell`),$(`bounce on every jellyfish, then ring the bell!`);let e=xk.stair[0].at;tM(new B(18,26,21),new B(e.x+30,22,e.z-28),3)}xk.onJelly=e=>gA.bounced(e),gA.onJelly=(e,t)=>{Z.chime(e*1.5),Tk.emit(t,18,!0,6)},gA.onFall=()=>{Z.play(`out`),$(`you touched the ground! back to the first jellyfish`)},gA.onBell=()=>{if(Z.play(`bell`),Tk.emit(X.pos.clone().setY(X.pos.y+1),14,!0,4),gA.on){if(gA.n<gA.total)return $(`the bell only counts after every jellyfish`);ij?.quest===`race`?(wM=uN(`race`),$(aj.best?`ding ding! a new best time`:`ding ding!`)):(uN(`race`),gA.end(),Q.look=2,$(`ding ding! now tell Captain Olive`)),Z.play(`done`),sj()}};function eN(){xj=.001,Z.play(`hose`),sN=()=>{lM.talking=!1,_A.start(eA),Z.play(`splash`),$(`steer left and right, faster and slower, jump to hop`)}}function tN(){_A.stop();let e=lM.root.localToWorld(new B(1.2,.6,5.6));X.place(e,Math.atan2(d7.x-e.x,d7.z-e.z)),wk.reset(X)}_A.onHit=e=>{Z.play(`splash`),Z.play(`quack`),Ck.kick(7),Tk.emit(e.clone().setY(e.y+2),24,!1,9,0x9af2ff,1),$(_A.water?`splash! mind the ducks`:`the tub is empty!`)},_A.onIce=e=>{Z.play(`ice`),Tk.emit(e,10,!1,4,0xe6fbff)},_A.onHop=()=>Z.play(`jump`),_A.onQuip=e=>$(T9[e]),_A.onEnd=e=>{let t=ij?.quest===`tub`,n=Q.ride===1&&!t,r=_A.ice;t?ij.time=_A.time:Q.clocks.tub!==void 0&&(Q.clocks.tub=_A.time),tN(),Z.play(`splash`);let i=[{label:`Try again`,pick:eN},fN],a,o=()=>{},s=[];e===`ok`?n?(uN(`tub`),a=w9,o=()=>{Q.ride=2,uM=0,hj(4),Ck.kick(6),Z.play(`done`),Tk.emit(X.pos.clone().setY(X.pos.y+2.4),20,!0),$(`dinner is cancelled! and a shower cap of your own (C changes hats)`)}):a=uN(`tub`):(a=C9(e,r),s=t?[]:i,t&&(cN(!0),a[a.length-1]=`That one does not count. We shall say no more about it.`)),lM.talking=!0,sA.start(i7,a,()=>{lM.talking=!1,o(),sj()},s)};var nN=0;function rN(e,t,n=[]){fM=vA,vA.talking=!0,Z.play(`squawk`),sA.start(sS,e,()=>{fM=null,vA.talking=!1,t(),sj()},n,0)}function iN(){let e=()=>{Q.orders=Math.max(1,Q.orders),X.place(yA.spot(new B),X.yaw),yA.start(eA),Z.play(`bell`),$(`left, right, down, jump. R to stop`)};if(Q.orders===2)return rN([...mS(nN++),sk.mate],()=>{},[{label:`Set sail · best ${Q.ordersBest} orders`,pick:e},fN]);rN(Q.orders?lS(Y.orderPoints):cS(Y.orderPoints),e)}yA.onOrder=()=>{vA.squawk(),Z.play(`squawk`)},yA.onGood=e=>{Z.chime(Math.min(12,yA.score*.5)),(e===`port`||e===`starboard`)&&Z.play(`creak`),yA.score===(Q.orders<2?Y.orderPoints:0)&&$(`land ho! keep going`)},yA.onBad=e=>{Z.play(e===`jump`||e===`duck`?`clang`:`oops`),Ck.kick(-9),Tk.emit(X.pos.clone().setY(X.pos.y+1.5),14,!0,5)},yA.onEnd=()=>{let e=yA.score,t=Q.ordersBest,n=Q.orders<2&&e>=Y.orderPoints,r=Q.orders<2;Q.ordersBest=Math.max(t,e),n&&(Q.orders=2),sj(),rN(n?dS(e):r?uS(e,Y.orderPoints):fS(e,t),()=>{n&&(nN=0,hj(6),Ck.kick(6),Z.play(`done`),Tk.emit(X.pos.clone().setY(X.pos.y+2.4),20,!0),$(`welcome to the crew! and a bandana of your own (C changes hats)`))})};var aN=e=>{Q.clocks[e]=0},oN={pieces:{keep:[`pieces`,`out`],begin:()=>{Q.pieces=[],dj=0;for(let e of yk.flakes)e.taken=!1;iA.hide(),$(`find the ten shell pieces`)},tidy:e=>{dj=yk.flakes.length;for(let e of yk.flakes)e.taken=!0;e&&iA.startOutside()}},night:{keep:[`night`,`bulbs`],begin:()=>{cj.reset(),cj.start(),Z.play(`lamp`),$(`light the bulbs before your spark fades`)},tidy:()=>{cj.spark=0;for(let e of cj.bulbs)e.lit=!0}},taps:{keep:[`taps`,`flint`],begin:()=>{Q.taps=[],Q.flint=1,bk.taps.forEach((e,t)=>bk.turnOff(t)),aA.roam=.6,aA.settle(bk.flintTop.clone()),aA.startOutside(),$(`three taps, and Flint is at the top`)},tidy:e=>{bk.taps.forEach((t,n)=>{t.on||bk.turnOn(n,e)}),e&&(aA.settle(bk.flintDown),aA.startOutside(),aA.roam=2.6)}},rice:{keep:[`rice`,`food`],begin:()=>{Q.food=[],Q.rice=1,bA.items.forEach(e=>{e.taken=!1}),bA.wanted=!0,oA.serve(!1),Z.play(`lamp`),$(`find five ingredients around the castle`)},tidy:e=>{bA.items.forEach(e=>{e.taken=!0}),bA.wanted=!1,e&&oA.serve(!0)}},keys:{keep:[`keys`,`grabs`],begin:()=>{Q.keys=1,Q.grabs=0,xk.twingo.stop(),mA.begin(0),Z.play(`jingle`),$(`catch Harold!`),EN(2.2)},tidy:e=>{e&&(mA.retire(!0),xk.twingo.start(!0))}},race:{keep:[`look`],begin:EM,tidy:()=>gA.end()},tub:{keep:[`ride`],begin:()=>{_A.start(eA),Z.play(`splash`)},tidy:e=>{e&&_A.active&&tN()}}},sN=null;function cN(e){if(!ij)return;let{quest:t,keep:n}=ij;ij=null,Object.assign(Q,n),oN[t].tidy(e)}function lN(){cN(!0),$(`timed run stopped`),sj()}nj.timed=()=>!!ij&&!sA.open&&!xj,nj.onStop=()=>{ij&&!sA.open&&!xj&&lN()};function uN(e){let t=ij?.quest===e,n=t?ij.time:Q.clocks[e];if(delete Q.clocks[e],n===void 0)return[];let r=Math.round(n*10)/10,i=Q.times[e],a=i===void 0||r<i;return a&&(Q.times[e]=r),t?(cN(!1),aj={text:`time ${ak(r)} · ${a?`new best!`:`best ${ak(i)}`}`,best:a,left:12},a&&Z.chime(8),lk(e,r,i)):[]}var dN=e=>({label:`${ok[e]} · ${Q.times[e]===void 0?`no time yet`:`best ${ak(Q.times[e])}`}`,pick:()=>function(e){xj=.001,Z.play(`hose`),sN=()=>{ij={quest:e,time:0,keep:Object.fromEntries(oN[e].keep.map(e=>[e,Q[e]]))},aj=null,oN[e].begin()}}(e)}),fN={label:`Not now`,pick:()=>{}},pN=(e,t,...n)=>ij?[e,[]]:[[...e,t],[...n.map(dN),fN]],mN=0;function hN(e){if(aj&&(aj.left-=e)<=0&&(aj=null),!lj||sA.open||xj||wj>0)return;for(let[t,n]of[[`race`,gA.on&&!gA.n],[`tub`,_A.state!==`go`]])if(n){if(ij?.quest===t&&(t!==`tub`||_A.state!==`home`)){ij.time=0;return}Q.clocks[t]!==void 0&&_A.state!==`home`&&(Q.clocks[t]=-e)}ij&&(ij.time+=e);let t=Object.keys(Q.clocks);for(let n of t)Q.clocks[n]+=e;t.length&&(mN+=e)>5&&(mN=0,sj())}var gN=[],_N=0;function vN(e,t,n=[]){fM=uA,uA.talking=!0,sA.start(nC,e,()=>{fM=null,uA.talking=!1,t(),sj()},n)}Q.snips===2&&Q.snipsBest<Y.snipsPoints&&(Q.snips=1,Q.hat===3&&hj(0));var yN=0,bN=()=>{hA.where=Q.snips===2?`caged`:Q.snips?`out`:`away`};bN();function xN(e,t,n=[]){fM=hA,hA.talking=!0,sA.start(yC,e,()=>{fM=null,hA.talking=!1,t(),sj()},n)}function SN(){let e=()=>{hA.ready(),dA.start(2),pA.times=0,Z.play(`snip`),Tk.emit(hA.pos.clone().setY(hA.pos.y+1),14,!0),$(`watch for the red glow! R to stop`)};if(Q.snips===2)return xN([...rw(yN++),sk.snips],()=>{},[{label:`Rematch · best ${Q.snipsBest} points`,pick:e},fN]);xN(yN++||Q.snipsBest?CC(yN,Y.snipsPoints):xC(Y.snipsPoints),e)}hA.onCock=()=>Z.play(`cock`),hA.onSnip=e=>{e&&Z.play(`snip`)},hA.onFire=e=>{Z.play(`snap`),Tk.emit(e,8,!0,3)},hA.onStruck=e=>{dA.score=Math.max(0,dA.score-2),pA.knock(X.pos,e)};function CN(){let{score:e,tourists:t}=dA,n=Q.snipsBest,r=Q.snips<2,i=r&&e>=Y.snipsPoints;Q.snipsBest=Math.max(n,e,1),i&&(Q.snips=2),bN(),sj(),xN(i?EC(e,hA.struck,t):r?TC(e,Y.snipsPoints,hA.struck,t):tw(e,n,hA.struck,t),()=>{i&&vN(ew,()=>{hj(3),yN=0,Ck.kick(6),Z.play(`done`),Tk.emit(X.pos.clone().setY(X.pos.y+2.4),20,!0),$(`outlaw caught! and his black hat is yours (C changes hats)`)})})}function wN(){if(Q.range===2&&!Q.snips)return vN(bC,()=>{Q.snips=1,bN(),Z.play(`snip`),tM(hA.pos.clone().setY(hA.pos.y+1.4),hA.pos.clone().add(new B(-5.5,3,2.5)),2.4),$(`catch Citizen Snips!`)});let e=()=>{Q.range=Math.max(1,Q.range),dA.start(),pA.times=0,$(`click or F to snap, R to stop`)};if(Q.range===2)return vN([...cC(_N++,Q.snips===2),sk.sheriff],()=>{},[{label:`Shooting round · best ${Q.best} points`,pick:e},fN]);vN(Q.range===0?rC(Y.snapPoints):aC(_N++,Y.snapPoints),e)}dA.onGo=()=>{Z.play(`done`),$(`go!`)},dA.onPop=(e,t)=>{Z.play(t<0?`oops`:`pop`),t>1&&Z.chime(6),Tk.emit(e,t<0?8:16,!0,6);let n=uk(`aim`).querySelector(`span`);n.textContent=t>0?`+${t}`:`${t} tourist!`,n.classList.remove(`up`),n.offsetWidth,n.classList.add(`up`)},dA.onMiss=e=>Tk.emit(e,5,!0),dA.onEnd=()=>{if(dA.level===2)return CN();let{score:e,tourists:t}=dA,n=Q.best,r=Q.range<2,i=r&&e>=Y.snapPoints;Q.best=Math.max(n,e),sj();let a=i?dC(e,t):r?uC(e,Y.snapPoints,t):fC(e,n,t);a.splice(i?2:1,0,...mC(pA.times)),vN(a,()=>{i&&(Q.range=2,hj(2),_N=0,Ck.kick(6),Z.play(`done`),Tk.emit(X.pos.clone().setY(X.pos.y+2.4),20,!0),$(`deputy! and a cowboy hat of your own (C changes hats)`))})},pA.onFire=e=>{Z.play(`snap`),Tk.emit(e,6,!0,2)},pA.onBack=e=>Tk.emit(e,4,!0,1),pA.onStruck=e=>{Z.play(`clang`),Tk.emit(e,16,!0,6),Ck.kick(7),$(pA.byOutlaw?`${iw[(hA.struck-1)%iw.length]} -2`:pC[(pA.times-1)%pC.length])},uA.onSnap=e=>{e&&Z.play(`snap`),Tk.emit(uA.claw.tip.getWorldPosition(new B),3,!0,1)};function TN(){let e,t=()=>{},n=[];Q.frog?Q.keys===0?(e=iT,t=()=>{Q.keys=1,aN(`keys`),Q.grabs=SM=0,mA.begin(0),Z.play(`jingle`),$(`catch Harold!`),EN(2.2)}):Q.keys===1?e=oT(mA.grabs,SM++):Q.keys===2&&ij?.quest===`keys`?(e=uN(`keys`),t=()=>{xk.twingo.start(),Z.play(`honk`),Z.play(`done`)}):Q.keys===2?(uN(`keys`),e=sT,t=()=>{Q.keys=3,SM=0,xk.twingo.start(),Z.play(`honk`),Z.play(`done`),$(`the Twingo runs! its canvas roof is very bouncy`);let e=xk.twingo.root;tM(e.position.clone().setY(e.position.y+2),e.localToWorld(new B(4,4.2,10)),3)}):[e,n]=pN(lT(SM++),sk.frog,`keys`):(e=tT,t=()=>{Q.frog=!0}),cA.talking=!0,Z.play(`ribbit`),sA.start(eT,e,()=>{cA.talking=!1,t(),sj()},n,n.length-1)}function EN(e){let t=mA.pos.clone().setY(mA.pos.y+1),n=X.pos.clone().sub(t).setY(0).setLength(9);tM(t,t.clone().add(n).setY(t.y+5),e)}var eP=0;function tP(e=hT(eP++),t=()=>{}){mA.talking=!0,sA.start(fT,e,()=>{mA.talking=!1,t(),sj()})}mA.onHop=e=>{Q.keys===1&&e<30&&Z.play(`jingle`)},mA.onDive=()=>{nA===xk&&X.pos.y>34&&tM(new B(x7.x,40,x7.z),new B(x7.x+13,51,x7.z+13),1.7)},mA.onGrab=e=>{Q.grabs=e;let t=mA.pos.clone().setY(mA.pos.y+1);if(Tk.emit(t,30,!0,8,0xc040e6,4.5),Ck.kick(6),e<3)return Z.play(`ink`),Z.chime(e*3),$(gT[e-1]),sj();Q.keys=2,sj(),Z.play(`jingle`),tP(pT,()=>{Z.play(`done`),Tk.emit(X.pos.clone().setY(X.pos.y+2.4),20,!0),$(`you got the keys! back up to the frog`)})};function nP(){if(Q.lobster&1&&(!lM.soaking(X.pos)||Q.lobster&4)&&!ij&&Q.ride<2)return lM.talking=!0,sA.start(i7,Q.ride?x9:b9,()=>{lM.talking=!1,Q.ride=1,aN(`tub`),eN(),sj()});let e,t=0,n=[];Q.lobster&1?lM.soaking(X.pos)&&!(Q.lobster&4)?(e=s7,t=4):Q.hat===1&&!(Q.lobster&2)?(e=o7,t=2):[e,n]=pN(u7(uM++,Q.ride===2),sk.lobster,`tub`):(e=a7,t=1),lM.talking=!0,sA.start(i7,e,()=>{lM.talking=!1,Q.lobster|=t,sj()},n,n.length-1)}function rP(){if(nA===xk)return mM()===mA?tP():mM()===lM?nP():mM()===lA?TM():mM()===vA?iN():mM()===uA?wN():mM()===hA?SN():TN();if(mM()===oA)return xM();if(nA===bk)return yM();let e=yk.flakes.flatMap((e,t)=>e.taken?[]:[t]),t,n=()=>{},r=[];iA.state===`hiding`?(t=function(e,t,n){let r=t.length,i=_O.length-r,a=_O[t[n%r]];return e?[`...`,`Hello? No, wait. Don't look!`,`My shell broke. Ten pieces, all over the tank.`,`I'm not coming out without it. I'm all... soft.`,`If you find the pieces, I'd be very grateful. From in here.`,a]:[i===0?`No pieces yet? That's fine. I like the dark. Mostly.`:r===1?`Just one left? Oh dear. I'll have to be brave soon.`:r<=3?`Only ${r} left! I've started practising my walk.`:`${i} found, ${r} to go. I'll be here. Being soft.`,a]}(!Q.met,e,Q.talks),Q.talks++,Q.met||(n=()=>{Q.met=!0,aN(`pieces`),Z.play(`flake`);for(let e of yk.flakes)Tk.emit(e.base,5,!0);$(`find the ten shell pieces`)})):gN.length?(t=gN,gN=[]):Q.thanked?Q.night===0?(t=yO,n=()=>{cj.start(),aN(`night`),Q.talks=0,Z.play(`lamp`),$(`light the bulbs before your spark fades`)}):Q.night===1?t=function(e,t){let n=e.length;return[n===1?`Only one bulb left! I can nearly see my own claws.`:n===bO.length-1?`It is SO dark. Touch my bulb by the pot if you need a spark.`:`${n} bulbs to go. It's getting cosier already.`,bO[e[t%n]]]}(cj.unlit,Q.talks++):Q.night===2&&ij?.quest===`night`?(t=uN(`night`),n=()=>Z.play(`lamp`)):Q.night===2?(uN(`night`),t=xO,n=()=>{Q.night=3,Q.talks=0,Z.play(`lamp`)}):Q.pipe?Q.flint===3&&!Q.told?(t=CD,Q.told=!0):[t,r]=pN(CO(Q.talks++),sk.clay,`pieces`,`night`):(t=xD,n=()=>{Q.pipe=!0,yk.hose.setOpen(!0),Z.play(`lamp`),$(`the green hose is open`),tM(yk.hose.exit(new B).lerp(yk.hose.base,.5),new B(1,8,12),2.4)}):(t=vO,Q.thanked=!0,Q.talks=0),iA.talking=!0,sA.start(gO,t,()=>{iA.talking=!1,n(),sj()},r,r.length-1)}function iP(e){let t=eA.talks!==hM||sA.open&&(eA.presses!==gM||eA.anyPress);if(hM=eA.talks,gM=eA.presses,sA.open?(sA.steer(eA.moveY),t&&sA.next(),sA.update(e),X.ignorePresses(eA)):t&&vM()&&rP(),lj&&(eA.anyPress=!1),sA.open){eA.moveX=eA.moveY=0,eA.jump=eA.crouch=!1;let t=Math.atan2(mM().pos.x-X.pos.x,mM().pos.z-X.pos.z)-X.yaw;X.yaw+=Math.atan2(Math.sin(t),Math.cos(t))*(1-Math.exp(-9*e))}uk(`prompt`).classList.toggle(`on`,vM()),lj&&nA===bk&&Q.flint===0&&!sA.open&&!xj&&yj>2.4&&X.grounded&&yM(),lj&&nA===yk&&iA.state===`hiding`&&dj===yk.flakes.length&&X.pos.distanceTo(iA.pos)<19&&(iA.comeOut(),(gN=uN(`pieces`)).length&&$(aj.best?`that's everything! a new best time`:`that's everything!`))}var aP={sky:new H(6262736),ground:new H(1844288),sun:new H(8825087),fog:new H(732984),back:new H(1316392)};function oP(e){if(xk.murk=e,Math.abs(e-bj)<.001)return;bj<0&&Sk.setNight(0),bj=e;let t=xk.colors,n=xk.abyss;_k.color.lerpColors(t.sky,n.sky,e),_k.groundColor.lerpColors(t.ground,n.ground,e),_k.intensity=1.7-.35*e,vk.color.lerpColors(t.sun,n.sun,e),vk.intensity=2.5-.5*e,hk.color.lerpColors(t.fog,n.fog,e),mk.background.copy(t.back)}function sP(e){if(Math.abs(e-bj)<.001)return;bj=e;let t=nA.colors;_k.color.lerpColors(t.sky,aP.sky,e),_k.groundColor.lerpColors(t.ground,aP.ground,e),_k.intensity=1.7-1.15*e,vk.color.lerpColors(t.sun,aP.sun,e),vk.intensity=2.5-2.1*e,hk.color.lerpColors(t.fog,aP.fog,e),mk.background.lerpColors(t.back,aP.back,e),nA.setNight(e),Sk.setNight(e)}function cP(e){let t=xj;xj+=e,t<.55&&xj>=.55&&(sN?(sN(),sN=null):(_j(Sj,Q.level),sj()));let n=xj<.55?1-xj/.5:(xj-.65)/.6,r=Math.max(0,n)*75;uk(`wipe`).style.background=`radial-gradient(circle, transparent ${r}vmax, #0c1a24 ${r+.1}vmax)`,xj>1.25&&(xj=0,uk(`wipe`).style.background=`none`)}_j(Q.level,!1);var lP=0,uP=new B;function dP(e){if(dA.state===`ready`){let t=Math.PI/2-wk.yaw,n=1-Math.exp(-3*e);wk.yaw+=Math.atan2(Math.sin(t),Math.cos(t))*n,wk.pitch+=(.02-wk.pitch)*n}eA.shots!==lP&&!pA.busy&&dA.state===`on`&&!dA.aimed&&pA.aimedAt(gk,rM)?pA.start():eA.shots!==lP&&!pA.busy&&dA.active&&dA.shoot(gk,rM,fA.tip.getWorldPosition(uP))&&(fA.snap(),Ck.kick(2.5),Z.play(`snap`),Tk.emit(uP,4,!0,2)),lP=eA.shots,dA.update(e,gk,rM),dA.active?pA.update(e,X.pos):pA.busy&&pA.reset();let t=dA.active&&!pA.emptyHanded;fA.root.visible=t,fA.update(e,wk.pitch<0?-wk.pitch:0),uk(`aim`).classList.toggle(`on`,t),uk(`aim`).classList.toggle(`hot`,!!dA.aimed)}function fP(e){(sA.open||xj)&&_A.active||_A.update(e,eA),yA.update(e,eA),document.body.classList.toggle(`riding`,_A.active),Tk.top=_A.active?999:xk.waterY-.2,yA.active&&(eA.moveY<-.5&&(eA.crouch=!0),eA.moveX=eA.moveY=0);let t=yA.state===`live`,n=uk(`order`);if(n.classList.toggle(`on`,t),!t)return;let[r,i,a]=[n.children[0],n.children[1],n.children[2].firstElementChild];r.textContent!==yA.word&&(r.textContent=yA.word);let o=yA.score<10?yA.order===`wait`?`not an order: do nothing`:TS[yA.order][1]:``;i.textContent!==o&&(i.textContent=o),a.style.width=`${yA.left*100}%`}var pP=0,mP=0;function hP(e){let t=lj?nA===yk&&cj.dark>.5?4:nA===xk&&(_A.active||yA.active)?7:nA===xk&&dA.active?dA.level===2?6:5:Q.level:0;if(Ek.update(Z.context,t,Z.muted?0:nj.open?.35:pA.busy&&!pA.byOutlaw?.12:1),eA.poll(e),nj.open){nj.update(),X.ignorePresses(eA),hM=eA.talks,gM=eA.presses,lP=eA.shots,eA.anyPress=!1;return}if(ex.value+=e,Sk.update(e),Tk.update(e),lj&&(yj+=e),xj&&cP(e),(xj||wj>0)&&(eA.moveX=eA.moveY=0,eA.jump=eA.crouch=!1,X.ignorePresses(eA)),iP(e),hN(e),nA===xk&&fP(e),nA===yk?(iA.calling=!Q.met,iA.news=gN.length>0||!Q.thanked||Q.night===0||Q.night===2||Q.night===3&&!Q.pipe||Q.flint===3&&!Q.told,iA.update(e,X.pos)):nA===xk?(xk.update(e),cA.news=!Q.frog||Q.keys===0||Q.keys===2,cA.update(e,X.pos),mA.update(e,X.pos,X.vel,sA.open||dA.active||_A.active||yA.active||!!xj||!lj||wj>0&&!mA.busy),lM.news=!_A.active&&(!(Q.lobster&1)||Q.ride<2),gA.update(e),vA.news=Q.orders<2,vA.busy=yA.active,vA.update(e,X.pos),lA.helm=yA.active?yA.wheel:null,lM.update(e,X.pos),lA.news=!Q.captain||Q.look===0||Q.look===2||wM.length>0,lA.update(e,X.pos),uA.news=Q.range<2||!Q.snips,hA.news=Q.snips===1,hA.update(e,X.pos,dA),uA.busy=dA.active,uA.update(e,X.pos)):(bk.update(e),aA.news=Q.flint<3||Q.rice===2&&!Q.deep,aA.update(e,X.pos),oA.news=Q.rice===0&&Q.flint>=2||Q.rice===1&&!bA.missing.length,oA.update(e,X.pos),bA.update()),!lj)eA.anyPress&&vj(!0),eA.anyPress=!1,eA.presses=0;else for(pP+=e;pP>=nM;)cM(),pP-=nM;rM.lerpVectors(X.prev,X.pos,lj?pP/nM:1),Ck.root.position.copy(rM),Ck.update(e,X),iM.copy(rM).y+=1,Tk.placeShadow(iM,nA.groundBelow(iM,60)),nA===yk&&yk.flakes.forEach((e,t)=>{e.mesh.visible=Q.met&&!e.taken,e.mesh.rotation.y=ex.value*2+t,e.mesh.position.y=e.base.y+Math.sin(ex.value*2+t)*.15}),cj.update(e,rM,wk.yaw),nA===xk?oP(mP+=(xk.depth(rM.y)-mP)*(1-Math.exp(-2.5*e))):sP(nA===yk?cj.dark:0),mj(),wk.aim=eA.aiming=dA.active,lj&&wk.update(e,rM,X,eA,sA.open&&!Tj?mM().pos:null,mM().state===`out`),fj>0&&(fj-=e)<=0&&(uk(`msg`).style.opacity=`0`),uj=lj?Math.min(1,uj+e/1.6):0;let n=uj*uj*(3-2*uj),r=Math.max(1,1.05/gk.aspect),i=nA===xk?1.75:1;sM.y=40/i,aM.set(Math.sin(ex.value*.12)*14,38*i,104*r*i),gk.position.lerpVectors(aM,wk.pos,n),oM.lerpVectors(sM,wk.focus,n),nA===xk&&(_A.camera(gk.position,oM),yA.camera(gk.position,oM)),Tj&&tM(_M.copy(aA.pos).setY(aA.pos.y+1.2),oM.clone().set(aA.pos.x-4,aA.pos.y-1,aA.pos.z+11),.1),Cj+=(+(wj>0)-Cj)*(1-Math.exp(-5*e)),wj>0&&(wj-=e),Cj>.002&&(gk.position.lerp(Ej,Cj),oM.lerp(eM,Cj)),gk.lookAt(oM),nA===xk&&yA.view>.002&&gk.rotateZ(yA.roll*yA.view),nA.seeThrough.update(e,gk,rM,lj),nA===xk&&dP(e),nA.setInside(n),hk.near=230+(nA.reach[0]-230)*n,hk.far=700+(nA.reach[1]-700)*n,Ck.root.visible=n<1||wk.dist>1.6}var gP=performance.now();pk.setAnimationLoop(()=>{let e=performance.now(),t=Math.min(.05,(e-gP)/1e3);gP=e,hP(t),tA.render(mk,gk)});