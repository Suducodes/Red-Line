(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nu="188",qm=0,Ku=1,Xm=2,Er=1,Km=2,Mr=3,Ii=0,Sn=1,Bt=2,Pa=0,Ar=1,ul=2,ju=3,$c=4,tp=5,Sa=100,jm=101,Ym=102,Jm=103,$m=104,np=200,Zo=201,Zm=202,Qm=203,ip=204,sp=205,e0=206,t0=207,n0=208,i0=209,s0=210,a0=211,r0=212,o0=213,l0=214,Zc=0,Qc=1,eh=2,kr=3,th=4,nh=5,ih=6,sh=7,ap=0,c0=1,h0=2,ji=0,rp=1,op=2,lp=3,cp=4,hp=5,up=6,dp=7,Yu="attached",u0="detached",fp=300,_s=301,Ks=302,Qo=303,el=304,ys=1e3,Li=1001,dl=1002,It=1003,tl=1004,ah=1005,sn=1006,pp=1007,Qn=1008,qn=1009,mp=1010,gp=1011,zr=1012,iu=1013,pi=1014,Cn=1015,Dn=1016,su=1017,au=1018,Ua=1020,vp=35902,bp=35899,xp=1021,_p=1022,kn=1023,Qi=1026,qi=1027,ru=1028,ou=1029,js=1030,lu=1031,cu=1033,nl=33776,il=33777,sl=33778,al=33779,rh=35840,oh=35841,lh=35842,ch=35843,hh=36196,uh=37492,dh=37496,fh=37488,ph=37489,fl=37490,mh=37491,gh=37808,vh=37809,bh=37810,xh=37811,_h=37812,yh=37813,Mh=37814,wh=37815,Sh=37816,Th=37817,Eh=37818,Ah=37819,Rh=37820,Ph=37821,Ch=36492,Lh=36494,Dh=36495,Ih=36283,Nh=36284,pl=36285,Uh=36286,Or=2300,Br=2301,Jl=2302,Ju=2303,$u=2400,Zu=2401,Qu=2402,d0=2500,f0=0,yp=1,Fh=2,p0=3200,kh=0,m0=1,ps="",hn="srgb",On="srgb-linear",ml="linear",Ct="srgb",$l=7680,g0=519,v0=512,b0=513,x0=514,Mp=515,_0=516,y0=517,wp=518,Sp=519,Tp=35044,M0=35048,zh="300 es",ui=2e3,Gr=2001;function w0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function S0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function T0(){const s=Hr("canvas");return s.style.display="block",s}const ed={};function gl(...s){const e="THREE."+s.shift();console.log(e,...s)}function Ep(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Xe(...s){s=Ep(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function it(...s){s=Ep(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function di(...s){const e=s.join(" ");e in ed||(ed[e]=!0,Xe(...s))}function E0(s,e,t){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const A0={[Zc]:Zc,[eh]:ih,[th]:th,[kr]:nh,[Qc]:Qc,[ih]:eh,[sh]:sh,[nh]:kr};class na{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let td=1234567;const Rr=Math.PI/180,Fa=180/Math.PI;function Ui(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function lt(s,e,t){return Math.max(e,Math.min(t,s))}function hu(s,e){return(s%e+e)%e}function R0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function P0(s,e,t){return s!==e?(t-s)/(e-s):0}function Pr(s,e,t){return(1-t)*s+t*e}function C0(s,e,t,n){return Pr(s,e,1-Math.exp(-t*n))}function L0(s,e=1){return e-Math.abs(hu(s,e*2)-e)}function D0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function I0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function N0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function U0(s,e){return s+Math.random()*(e-s)}function F0(s){return s*(.5-Math.random())}function k0(s){s!==void 0&&(td=s);let e=td+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function z0(s){return s*Rr}function O0(s){return s*Fa}function B0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function G0(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function vl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function H0(s,e,t,n,i){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),h=r((e+n)/2),u=a((e-n)/2),d=r((e-n)/2),f=a((n-e)/2),p=r((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Dl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=Dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function du(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=Dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Je={DEG2RAD:Rr,RAD2DEG:Fa,generateUUID:Ui,clamp:lt,euclideanModulo:hu,mapLinear:R0,inverseLerp:P0,lerp:Pr,damp:C0,pingpong:L0,smoothstep:D0,smootherstep:I0,randInt:N0,randFloat:U0,randFloatSpread:F0,seededRandom:k0,degToRad:z0,radToDeg:O0,isPowerOfTwo:B0,ceilPowerOfTwo:G0,floorPowerOfTwo:vl,setQuaternionFromProperEuler:H0,normalize:du,denormalize:uu};class Re{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*i+e.x,this.y=a*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class an{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=a[r+0],f=a[r+1],p=a[r+2],b=a[r+3];if(u!==b||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*b;g<0&&(d=-d,f=-f,p=-p,b=-b,g=-g);let m=1-o;if(g<.9995){const v=Math.acos(g),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+b*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+b*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=a[r],d=a[r+1],f=a[r+2],p=a[r+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(a/2),d=l(n/2),f=l(i/2),p=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(a+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(a-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(r-i)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*i-o*n),h=2*(o*t-a*i),u=2*(a*n-r*t);return this.x=t+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=i+l*u+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zl=new A,nd=new an;class rt{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c)}set(e,t,n,i,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],b=i[0],g=i[3],m=i[6],v=i[1],y=i[4],_=i[7],M=i[2],w=i[5],x=i[8];return a[0]=r*b+o*v+l*M,a[3]=r*g+o*y+l*w,a[6]=r*m+o*_+l*x,a[1]=c*b+h*v+u*M,a[4]=c*g+h*y+u*w,a[7]=c*m+h*_+u*x,a[2]=d*b+f*v+p*M,a[5]=d*g+f*y+p*w,a[8]=d*m+f*_+p*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*r-o*c,d=o*l-h*a,f=c*a-r*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/p;return e[0]=u*b,e[1]=(i*c-h*n)*b,e[2]=(o*n-i*r)*b,e[3]=d*b,e[4]=(h*t-i*l)*b,e[5]=(i*a-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(r*t-n*a)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-i*c,i*l,-i*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(e,t)),this}rotate(e){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-e)),this}translate(e,t){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ql=new rt,id=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sd=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V0(){const s={enabled:!0,workingColorSpace:On,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Ct&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ct&&(i.r=Ca(i.r),i.g=Ca(i.g),i.b=Ca(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ps?ml:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[On]:{primaries:e,whitePoint:n,transfer:ml,toXYZ:id,fromXYZ:sd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:id,fromXYZ:sd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),s}const mt=V0();function Yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ca(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ia;class W0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ia===void 0&&(ia=Hr("canvas")),ia.width=e.width,ia.height=e.height;const i=ia.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ia}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Hr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=Yi(a[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let q0=0;class Il{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(ec(i[r].image)):a.push(ec(i[r]))}else a=ec(i);n.url=a}return t||(e.images[this.uuid]=n),n}}function ec(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?W0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let X0=0;const tc=new A;class Zt extends na{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,n=Li,i=Li,a=sn,r=Qn,o=kn,l=qn,c=Zt.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Ui(),this.name="",this.source=new Il(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ys:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ys:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=fp;Zt.DEFAULT_ANISOTROPY=1;class Dt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=lt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,M=(m+1)/2,w=(h+d)/4,x=(u+b)/4,S=(p+g)/4;return y>_&&y>M?y<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(y),i=w/n,a=x/n):_>M?_<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(_),n=w/i,a=S/i):M<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(M),n=x/a,i=S/a),this.set(n,i,a,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-b)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class K0 extends na{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];const i=n.count;for(let a=0;a<i;a++)this.textures[a]=new Zt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Il(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends K0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ap extends Zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=It,this.minFilter=It,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class j0 extends Zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=It,this.minFilter=It,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Fe{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,a,r,o,l,c,h,u,d,f,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c,h,u,d,f,p,b,g)}set(e,t,n,i,a,r,o,l,c,h,u,d,f,p,b,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/sa.setFromMatrixColumn(e,0).length(),a=1/sa.setFromMatrixColumn(e,1).length(),r=1/sa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const d=r*h,f=r*u,p=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=p+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d+b*o,t[4]=p*o-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d-b*o,t[4]=-r*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=r*h,t[9]=b-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*h,f=r*u,p=o*h,b=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-d*u,t[8]=p*u+f,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-b*u}else if(e.order==="XZY"){const d=r*l,f=r*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=r*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y0,e,J0)}lookAt(e,t,n){const i=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),is.crossVectors(n,Bn),is.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),is.crossVectors(n,Bn)),is.normalize(),oo.crossVectors(Bn,is),i[0]=is.x,i[4]=oo.x,i[8]=Bn.x,i[1]=is.y,i[5]=oo.y,i[9]=Bn.y,i[2]=is.z,i[6]=oo.z,i[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],b=n[6],g=n[10],m=n[14],v=n[3],y=n[7],_=n[11],M=n[15],w=i[0],x=i[4],S=i[8],C=i[12],R=i[1],N=i[5],F=i[9],U=i[13],L=i[2],O=i[6],B=i[10],D=i[14],K=i[3],G=i[7],V=i[11],de=i[15];return a[0]=r*w+o*R+l*L+c*K,a[4]=r*x+o*N+l*O+c*G,a[8]=r*S+o*F+l*B+c*V,a[12]=r*C+o*U+l*D+c*de,a[1]=h*w+u*R+d*L+f*K,a[5]=h*x+u*N+d*O+f*G,a[9]=h*S+u*F+d*B+f*V,a[13]=h*C+u*U+d*D+f*de,a[2]=p*w+b*R+g*L+m*K,a[6]=p*x+b*N+g*O+m*G,a[10]=p*S+b*F+g*B+m*V,a[14]=p*C+b*U+g*D+m*de,a[3]=v*w+y*R+_*L+M*K,a[7]=v*x+y*N+_*O+M*G,a[11]=v*S+y*F+_*B+M*V,a[15]=v*C+y*U+_*D+M*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],b=e[7],g=e[11],m=e[15],v=l*f-c*d,y=o*f-c*u,_=o*d-l*u,M=r*f-c*h,w=r*d-l*h,x=r*u-o*h;return t*(b*v-g*y+m*_)-n*(p*v-g*M+m*w)+i*(p*y-b*M+m*x)-a*(p*_-b*w+g*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-n*(a*h-o*l)+i*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],b=e[13],g=e[14],m=e[15],v=t*o-n*r,y=t*l-i*r,_=t*c-a*r,M=n*l-i*o,w=n*c-a*o,x=i*c-a*l,S=h*b-u*p,C=h*g-d*p,R=h*m-f*p,N=u*g-d*b,F=u*m-f*b,U=d*m-f*g,L=v*U-y*F+_*N+M*R-w*C+x*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/L;return e[0]=(o*U-l*F+c*N)*O,e[1]=(i*F-n*U-a*N)*O,e[2]=(b*x-g*w+m*M)*O,e[3]=(d*w-u*x-f*M)*O,e[4]=(l*R-r*U-c*C)*O,e[5]=(t*U-i*R+a*C)*O,e[6]=(g*_-p*x-m*y)*O,e[7]=(h*x-d*_+f*y)*O,e[8]=(r*F-o*R+c*S)*O,e[9]=(n*R-t*F-a*S)*O,e[10]=(p*w-b*_+m*v)*O,e[11]=(u*_-h*w-f*v)*O,e[12]=(o*C-r*N-l*S)*O,e[13]=(t*N-n*C+i*S)*O,e[14]=(b*y-p*M-g*v)*O,e[15]=(h*M-u*y+d*v)*O,this}scale(e){const t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,r){return this.set(1,n,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,u=o+o,d=a*c,f=a*h,p=a*u,b=r*h,g=r*u,m=o*u,v=l*c,y=l*h,_=l*u,M=n.x,w=n.y,x=n.z;return i[0]=(1-(b+m))*M,i[1]=(f+_)*M,i[2]=(p-y)*M,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(d+m))*w,i[6]=(g+v)*w,i[7]=0,i[8]=(p+y)*x,i[9]=(g-v)*x,i[10]=(1-(d+b))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=sa.set(i[0],i[1],i[2]).length();const o=sa.set(i[4],i[5],i[6]).length(),l=sa.set(i[8],i[9],i[10]).length();a<0&&(r=-r),ni.copy(this);const c=1/r,h=1/o,u=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,i,a,r,o=ui,l=!1){const c=this.elements,h=2*a/(t-e),u=2*a/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i);let p,b;if(l)p=a/(r-a),b=r*a/(r-a);else if(o===ui)p=-(r+a)/(r-a),b=-2*r*a/(r-a);else if(o===Gr)p=-r/(r-a),b=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,a,r,o=ui,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i);let p,b;if(l)p=1/(r-a),b=r/(r-a);else if(o===ui)p=-2/(r-a),b=-(r+a)/(r-a);else if(o===Gr)p=-1/(r-a),b=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const sa=new A,ni=new Fe,Y0=new A(0,0,0),J0=new A(1,1,1),is=new A,oo=new A,Bn=new A,ad=new Fe,rd=new an;class Ms{constructor(e=0,t=0,n=0,i=Ms.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rd.setFromEuler(this),this.setFromQuaternion(rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ms.DEFAULT_ORDER="XYZ";class Rp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $0=0;const od=new A,aa=new an,ki=new Fe,lo=new A,nr=new A,Z0=new A,Q0=new an,ld=new A(1,0,0),cd=new A(0,1,0),hd=new A(0,0,1),ud={type:"added"},eg={type:"removed"},ra={type:"childadded",child:null},nc={type:"childremoved",child:null};let ic=!0,sc=!0;class rn extends na{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new A,t=new Ms,n=new an,i=new A(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new rt}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=sc,this.matrixWorldNeedsUpdate=!1,this.layers=new Rp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(ld,e)}rotateY(e){return this.rotateOnAxis(cd,e)}rotateZ(e){return this.rotateOnAxis(hd,e)}translateOnAxis(e,t){return od.copy(e).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ld,e)}translateY(e){return this.translateOnAxis(cd,e)}translateZ(e){return this.translateOnAxis(hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lo.copy(e):lo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(nr,lo,this.up):ki.lookAt(lo,nr,this.up),this.quaternion.setFromRotationMatrix(ki),i&&(ki.extractRotation(i.matrixWorld),aa.setFromRotationMatrix(ki),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ud),ra.child=e,this.dispatchEvent(ra),ra.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eg),nc.child=e,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ud),ra.child=e,this.dispatchEvent(ra),ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,e,Z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,Q0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*i,a[13]+=n-a[1]*t-a[5]*n-a[9]*i,a[14]+=i-a[2]*t-a[6]*n-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(e){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc=e}}rn.DEFAULT_UP=new A(0,1,0);class Tt extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tg={type:"move"};class ac{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const b of e.hand.values()){const g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tg)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},As={h:0,s:0,l:0};function rc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=mt.workingColorSpace){if(e=hu(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=rc(r,a,e+1/3),this.g=rc(r,a,e),this.b=rc(r,a,e-1/3)}return mt.colorSpaceToWorking(this,i),this}setStyle(e,t=hn){function n(a){a!==void 0&&parseFloat(a)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){const n=Pp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return mt.workingToColorSpace(_n.copy(this),e),Math.round(lt(_n.r*255,0,255))*65536+Math.round(lt(_n.g*255,0,255))*256+Math.round(lt(_n.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(_n.copy(this),t);const n=_n.r,i=_n.g,a=_n.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=hn){mt.workingToColorSpace(_n.copy(this),e);const t=_n.r,n=_n.g,i=_n.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(As),ii.s===0&&(ii.h=As.h),As.s===0&&(As.h=ii.h);const n=Pr(ii.h,As.h,t),i=Pr(ii.s,As.s,t),a=Pr(ii.l,As.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new ye;ye.NAMES=Pp;class Cp extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ms,this.environmentIntensity=1,this.environmentRotation=new Ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const si=new A,zi=new A,oc=new A,Oi=new A,oa=new A,la=new A,dd=new A,lc=new A,cc=new A,hc=new A,uc=new Dt,dc=new Dt,fc=new Dt;class ms{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),si.subVectors(e,t),i.cross(si);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){si.subVectors(i,t),zi.subVectors(n,t),oc.subVectors(e,t);const r=si.dot(si),o=si.dot(zi),l=si.dot(oc),c=zi.dot(zi),h=zi.dot(oc),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,p=(r*h-o*l)*d;return a.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,i,a,r,o,l){return this.getBarycoord(e,t,n,i,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Oi.x),l.addScaledVector(r,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(e,t,n,i,a,r){return uc.setScalar(0),dc.setScalar(0),fc.setScalar(0),uc.fromBufferAttribute(e,t),dc.fromBufferAttribute(e,n),fc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(uc,a.x),r.addScaledVector(dc,a.y),r.addScaledVector(fc,a.z),r}static isFrontFacing(e,t,n,i){return si.subVectors(n,t),zi.subVectors(e,t),si.cross(zi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),si.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ms.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ms.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return ms.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return ms.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ms.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,a=this.c;let r,o;oa.subVectors(i,n),la.subVectors(a,n),lc.subVectors(e,n);const l=oa.dot(lc),c=la.dot(lc);if(l<=0&&c<=0)return t.copy(n);cc.subVectors(e,i);const h=oa.dot(cc),u=la.dot(cc);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(n).addScaledVector(oa,r);hc.subVectors(e,a);const f=oa.dot(hc),p=la.dot(hc);if(p>=0&&f<=p)return t.copy(a);const b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(la,o);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return dd.subVectors(a,i),o=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(dd,o);const m=1/(g+b+d);return r=b*m,o=d*m,t.copy(n).addScaledVector(oa,r).addScaledVector(la,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class mi{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ai):ai.fromBufferAttribute(a,r),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}const i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ir),ho.subVectors(this.max,ir),ca.subVectors(e.a,ir),ha.subVectors(e.b,ir),ua.subVectors(e.c,ir),!pc(ng,ca,ha,ua,ho)))return!1;ss.subVectors(ha,ca),as.subVectors(ua,ha),Rs.subVectors(ca,ua);let t=[0,-ss.z,ss.y,0,-as.z,as.y,0,-Rs.z,Rs.y,ss.z,0,-ss.x,as.z,0,-as.x,Rs.z,0,-Rs.x,-ss.y,ss.x,0,-as.y,as.x,0,-Rs.y,Rs.x,0];return pc(t,ca,ha,ua,ho)?(uo.crossVectors(ss,as),t=[uo.x,uo.y,uo.z],pc(t,ca,ha,ua,ho)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bi=[new A,new A,new A,new A,new A,new A,new A,new A],ai=new A,co=new mi,ca=new A,ha=new A,ua=new A,ss=new A,as=new A,Rs=new A,ir=new A,ho=new A,uo=new A,Ps=new A,ng=[1,0,0,0,1,0,0,0,1];function pc(s,e,t,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Ps.fromArray(s,a);const o=i.x*Math.abs(Ps.x)+i.y*Math.abs(Ps.y)+i.z*Math.abs(Ps.z),l=e.dot(Ps),c=t.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const $t=new A,fo=new Re;let ig=0;class st extends na{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ig++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tp,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?Dl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):du(e,this.array)}}class Lp extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Dp extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Rt extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}}const sg=new mi,sr=new A,mc=new A;class Kn{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):sg.setFromPoints(e).getCenter(n);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);const t=sr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(sr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(mc)),this.expandByPoint(sr.copy(e.center).sub(mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ag=0;const jn=new Fe,gc=new rn,da=new A,Gn=new mi,ar=new mi,xi=new A,po=new A,mo=new A;class Nt extends na{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(w0(e)?Dp:Lp)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new rt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,a=e.length;i<a;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Rt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const a=t[n];Gn.setFromBufferAttribute(a),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,Gn.min),mo.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){const n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(po.addVectors(Gn.min,ar.min),mo.addVectors(Gn.max,ar.max),Gn.expandByPoint(po),Gn.expandByPoint(mo)):(Gn.expandByPoint(ar.min),Gn.expandByPoint(ar.max))}Gn.getCenter(n);let i=0;for(let a=0,r=e.count;a<r;a++)xi.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(xi));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xi.fromBufferAttribute(o,c),l&&(da.fromBufferAttribute(e,c),xi.add(da)),i=Math.max(i,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new st(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new A,l[C]=new A;const h=new A,u=new A,d=new A,f=new Re,p=new Re,b=new Re,g=new A,m=new A;function v(C,R,N){c[C]=c[R]=c[N]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,N),f.fromBufferAttribute(a,C),p.fromBufferAttribute(a,R),b.fromBufferAttribute(a,N),u.sub(h),d.sub(h),p.sub(f),b.sub(f);const F=1/(p.x*b.y-b.x*p.y);isFinite(F)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(F),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(F),o[C].add(g),o[R].add(g),o[N].add(g),l[C].add(m),l[R].add(m),l[N].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,R=y.length;C<R;++C){const N=y[C],F=N.start,U=N.count;for(let L=F,O=Math.min(e.count,F+U);L<O;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const _=new A,M=new A,w=new A,x=new A;function S(C){w.fromBufferAttribute(i,C),x.copy(w);const R=o[C];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),M.crossVectors(x,R);const F=M.dot(l[C])<0?-1:1;r.setXYZW(C,_.x,_.y,_.z,F)}for(let C=0,R=n.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new A,a=new A,r=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,b),r.fromBufferAttribute(t,g),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xi.fromBufferAttribute(e,t),xi.normalize(),e.setXYZ(t,xi.x,xi.y,xi.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new st(d,h,u)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rg{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tp,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=fd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=fd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function fd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ui()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const En=new A;class fu{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Dl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=a,this}clone(e){if(e===void 0){gl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new fu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uu(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):du(e,this.data.array)}}const vc=new A,og=new A,lg=new rt;class hs{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=vc.subVectors(n,t).cross(og.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(vc),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||lg.getNormalMatrix(e),i=this.coplanarPoint(vc).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let cg=0;class Di extends na{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=Ar,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ip,this.blendDst=sp,this.blendEquation=Sa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=g0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$l,this.stencilZFail=$l,this.stencilZPass=$l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=i(e.textures),r=i(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new hs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Gi=new A,bc=new A,go=new A,vo=new A;class Nl{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){bc.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),vo.copy(this.origin).sub(bc);const a=e.distanceTo(t)*.5,r=-this.direction.dot(go),o=vo.dot(this.direction),l=-vo.dot(go),c=vo.lengthSq(),h=Math.abs(1-r*r);let u,d,f,p;if(h>0)if(u=r*l-o,d=r*o-l,p=a*h,u>=0)if(d>=-p)if(d<=p){const b=1/h;u*=b,d*=b,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(bc).addScaledVector(go,d),f}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);const n=Gi.dot(this.direction),i=Gi.dot(Gi)-n*n,a=e.radius*e.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,i,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-r.x,d=e.y-r.y,f=e.z-r.z,p=t.x-r.x,b=t.y-r.y,g=t.z-r.z,m=n.x-r.x,v=n.y-r.y,y=n.z-r.z,_=Math.abs(l),M=Math.abs(c),w=Math.abs(h);let x,S,C,R,N,F,U,L,O,B,D,K;if(_>=M&&_>=w?(C=l,F=u,O=p,K=m,l>=0?(x=c,S=h,R=d,N=f,U=b,L=g,B=v,D=y):(x=h,S=c,R=f,N=d,U=g,L=b,B=y,D=v)):M>=w?(C=c,F=d,O=b,K=v,c>=0?(x=h,S=l,R=f,N=u,U=g,L=p,B=y,D=m):(x=l,S=h,R=u,N=f,U=p,L=g,B=m,D=y)):(C=h,F=f,O=g,K=y,h>=0?(x=l,S=c,R=u,N=d,U=p,L=b,B=m,D=v):(x=c,S=l,R=d,N=u,U=b,L=p,B=v,D=m)),C===0)return null;const G=x/C,V=S/C,de=1/C,ge=R-G*F,ie=N-V*F,j=U-G*O,ae=L-V*O,ve=B-G*K,Ae=D-V*K,me=ve*ae-Ae*j,Ke=ge*Ae-ie*ve,Mt=j*ie-ae*ge;if(i){if(me<0||Ke<0||Mt<0)return null}else if((me<0||Ke<0||Mt<0)&&(me>0||Ke>0||Mt>0))return null;const ze=me+Ke+Mt;if(ze===0)return null;const te=de*(me*F+Ke*O+Mt*K);return(ze>0?te<0:te>0)?null:this.at(te/ze,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gs extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.combine=ap,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pd=new Fe,Cs=new Nl,bo=new Kn,md=new A,xo=new A,_o=new A,yo=new A,gd=new A,vd=new A,bd=new A,Mo=new Re,wo=new Re,So=new Re,xc=new Dt,To=new Dt,xd=new A,Eo=new A;class vt extends rn{constructor(e=new Nt,t=new gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const i=this.geometry,a=i.attributes[e],r=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(a,t);const l=this.morphTargetInfluences;if(r&&l){To.setScalar(0);for(let c=0,h=r.length;c<h;c++){const u=l[c];u!==0&&(xc.fromBufferAttribute(r[c],t),o?To.addScaledVector(xc,u):To.addScaledVector(xc.sub(n),u))}n.add(To)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(a),Cs.copy(e.ray).recast(e.near),!(bo.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(bo,md)===null||Cs.origin.distanceToSquared(md)>(e.far-e.near)**2))&&(pd.copy(a).invert(),Cs.copy(e.ray).applyMatrix4(pd),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,b=d.length;p<b;p++){const g=d[p],m=r[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,M=y;_<M;_+=3){const w=o.getX(_),x=o.getX(_+1),S=o.getX(_+2);i=Ao(this,m,e,n,c,h,u,w,x,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){const v=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);i=Ao(this,r,e,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,b=d.length;p<b;p++){const g=d[p],m=r[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,M=y;_<M;_+=3){const w=_,x=_+1,S=_+2;i=Ao(this,m,e,n,c,h,u,w,x,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){const v=g,y=g+1,_=g+2;i=Ao(this,r,e,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function hg(s,e,t,n,i,a,r,o){let l;if(e.side===Sn?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,e.side===Ii,o),l===null)return null;Eo.copy(o),Eo.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Eo);return c<t.near||c>t.far?null:{distance:c,point:Eo.clone(),object:s}}function Ao(s,e,t,n,i,a,r,o,l,c){s.getVertexAttribute("position",o,xo),s.getVertexAttribute("position",l,_o),s.getVertexAttribute("position",c,yo);const h=hg(s,e,t,n,xo,_o,yo,xd);if(h){const u=new A;ms.getBarycoord(xd,xo,_o,yo,u),i&&(s.getVertexAttribute("uv",o,Mo),s.getVertexAttribute("uv",l,wo),s.getVertexAttribute("uv",c,So),h.uv=new Re().addScaledVector(Mo,u.x).addScaledVector(wo,u.y).addScaledVector(So,u.z)),a&&(s.getVertexAttribute("uv1",o,Mo),s.getVertexAttribute("uv1",l,wo),s.getVertexAttribute("uv1",c,So),h.uv1=new Re().addScaledVector(Mo,u.x).addScaledVector(wo,u.y).addScaledVector(So,u.z)),r&&(s.getVertexAttribute("normal",o,gd),s.getVertexAttribute("normal",l,vd),s.getVertexAttribute("normal",c,bd),h.normal=new A().addScaledVector(gd,u.x).addScaledVector(vd,u.y).addScaledVector(bd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new A,materialIndex:0};ms.getNormal(xo,_o,yo,d.normal),h.face=d,h.barycoord=u}return h}const rr=new Dt,_d=new Dt,yd=new Dt,Md=new Dt,or=new Dt,Ro=new A,_c=new Kn,wd=new Fe,yc=new Nl;class La extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yu,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingBox.expandByPoint(Ro)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingSphere.expandByPoint(Ro)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_c.copy(this.boundingSphere),_c.applyMatrix4(i),e.ray.intersectsSphere(_c)!==!1&&(wd.copy(i).invert(),yc.copy(e.ray).applyMatrix4(wd),!(this.boundingBox!==null&&yc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(or.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,or),n.x=or.x,n.y=or.y,n.z=or.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===u0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;_d.fromBufferAttribute(i.attributes.skinIndex,e),yd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(rr.copy(t),t.set(0,0,0,0)):(rr.set(t.x,t.y,t.z,1),t.set(0,0,0)),rr.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){const r=yd.getComponent(a);if(r!==0){const o=_d.getComponent(a);Md.copy(rr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Md,r)}}return t.isVector4&&(t.w=rr.w),t.applyMatrix4(this.bindMatrixInverse)}}class Ip extends rn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Xa extends Zt{constructor(e=null,t=1,n=1,i,a,r,o,l,c=It,h=It,u,d){super(null,r,o,l,c,h,i,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Sd=new Fe,ug=new Fe;class pu{constructor(e=[],t=[]){this.uuid=Ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let a=0,r=e.length;a<r;a++){const o=e[a]?e[a].matrixWorld:ug;Sd.multiplyMatrices(o,t[a]),Sd.toArray(n,a*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new pu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Xa(t,e,e,kn,Cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const a=e.bones[n];let r=t[a];r===void 0&&(Xe("Skeleton: No bone found with UUID:",a),r=new Ip),this.bones.push(r),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,a=t.length;i<a;i++){const r=t[i];e.bones.push(r.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class bs extends st{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const fa=new Fe,Td=new Fe,Po=[],Ed=new mi,dg=new Fe,lr=new vt,cr=new Kn;class rl extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,dg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fa),Ed.copy(e.boundingBox).applyMatrix4(fa),this.boundingBox.union(Ed)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fa),cr.copy(e.boundingSphere).applyMatrix4(fa),this.boundingSphere.union(cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),e.ray.intersectsSphere(cr)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,fa),Td.multiplyMatrices(n,fa),lr.matrixWorld=Td,lr.raycast(e,Po);for(let r=0,o=Po.length;r<o;r++){const l=Po[r];l.instanceId=a,l.object=this,t.push(l)}Po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xa(new Float32Array(i*this.count),i,this.count,ru,Cn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ls=new Kn,fg=new Re(.5,.5),Co=new A;class ka{constructor(e=new hs,t=new hs,n=new hs,i=new hs,a=new hs,r=new hs){this.planes=[e,t,n,i,a,r]}set(e,t,n,i,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui,n=!1){const i=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],f=a[7],p=a[8],b=a[9],g=a[10],m=a[11],v=a[12],y=a[13],_=a[14],M=a[15];if(i[0].setComponents(c-r,f-h,m-p,M-v).normalize(),i[1].setComponents(c+r,f+h,m+p,M+v).normalize(),i[2].setComponents(c+o,f+u,m+b,M+y).normalize(),i[3].setComponents(c-o,f-u,m-b,M-y).normalize(),n)i[4].setComponents(l,d,g,_).normalize(),i[5].setComponents(c-l,f-d,m-g,M-_).normalize();else if(i[4].setComponents(c-l,f-d,m-g,M-_).normalize(),t===ui)i[5].setComponents(c+l,f+d,m+g,M+_).normalize();else if(t===Gr)i[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);const t=fg.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Co.x=i.normal.x>0?e.max.x:e.min.x,Co.y=i.normal.y>0?e.max.y:e.min.y,Co.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ad=new Fe;class mu{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const a=t[i];Ad.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[i]===void 0&&(n[i]=new ka),n[i].setFromProjectionMatrix(Ad,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ka),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new mu().copy(this)}}class Np extends Di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const bl=new A,xl=new A,Rd=new Fe,hr=new Nl,Lo=new Kn,Mc=new A,Pd=new A;class gu extends rn{constructor(e=new Nt,t=new Np){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)bl.fromBufferAttribute(t,i-1),xl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=bl.distanceTo(xl);e.setAttribute("lineDistance",new Rt(n,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(i),Lo.radius+=a,e.ray.intersectsSphere(Lo)===!1)return;Rd.copy(i).invert(),hr.copy(e.ray).applyMatrix4(Rd);const o=a/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let b=f,g=p-1;b<g;b+=c){const m=h.getX(b),v=h.getX(b+1),y=Do(this,e,hr,l,m,v,b);y&&t.push(y)}if(this.isLineLoop){const b=h.getX(p-1),g=h.getX(f),m=Do(this,e,hr,l,b,g,p-1);m&&t.push(m)}}else{const f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let b=f,g=p-1;b<g;b+=c){const m=Do(this,e,hr,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){const b=Do(this,e,hr,l,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Do(s,e,t,n,i,a,r){const o=s.geometry.attributes.position;if(bl.fromBufferAttribute(o,i),xl.fromBufferAttribute(o,a),t.distanceSqToSegment(bl,xl,Mc,Pd)>n)return;Mc.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Mc);if(!(c<e.near||c>e.far))return{distance:c,point:Pd.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const Cd=new A,Ld=new A;class pg extends gu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)Cd.fromBufferAttribute(t,i),Ld.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cd.distanceTo(Ld);e.setAttribute("lineDistance",new Rt(n,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mg extends gu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Up extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Dd=new Fe,Oh=new Nl,Io=new Kn,No=new A;class vu extends rn{constructor(e=new Nt,t=new Up){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(i),Io.radius+=a,e.ray.intersectsSphere(Io)===!1)return;Dd.copy(i).invert(),Oh.copy(e.ray).applyMatrix4(Dd);const o=a/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=d,b=f;p<b;p++){const g=c.getX(p);No.fromBufferAttribute(u,g),Id(No,g,l,i,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,b=f;p<b;p++)No.fromBufferAttribute(u,p),Id(No,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Id(s,e,t,n,i,a,r){const o=Oh.distanceSqToPoint(s);if(o<t){const l=new A;Oh.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Nd extends Zt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=It,this.minFilter=It,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Il(Object.assign({},e.image)),this}}class Fp extends Zt{constructor(e=[],t=_s,n,i,a,r,o,l,c,h){super(e,t,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kp extends Zt{constructor(e,t,n,i,a,r,o,l,c){super(e,t,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ys extends Zt{constructor(e,t,n=pi,i,a,r,o=It,l=It,c,h=Qi,u=1){if(h!==Qi&&h!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Il(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class zp extends Ys{constructor(e,t=pi,n=_s,i,a,r=It,o=It,l,c=Qi){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Op extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ka extends Nt{constructor(e=1,t=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,r,a,0),p("z","y","x",1,-1,n,t,-e,r,a,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,a,4),p("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2));function p(b,g,m,v,y,_,M,w,x,S,C){const R=_/x,N=M/S,F=_/2,U=M/2,L=w/2,O=x+1,B=S+1;let D=0,K=0;const G=new A;for(let V=0;V<B;V++){const de=V*N-U;for(let ge=0;ge<O;ge++){const ie=ge*R-F;G[b]=ie*v,G[g]=de*y,G[m]=L,c.push(G.x,G.y,G.z),G[b]=0,G[g]=0,G[m]=w>0?1:-1,h.push(G.x,G.y,G.z),u.push(ge/x),u.push(1-V/S),D+=1}}for(let V=0;V<S;V++)for(let de=0;de<x;de++){const ge=d+de+O*V,ie=d+de+O*(V+1),j=d+(de+1)+O*(V+1),ae=d+(de+1)+O*V;l.push(ge,ie,ae),l.push(ie,j,ae),K+=6}o.addGroup(f,K,C),f+=K,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ka(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ul extends Nt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new A,h=new Re;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(o,3)),this.setAttribute("uv",new Rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Fl extends Nt{constructor(e=1,t=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],u=[],d=[],f=[];let p=0;const b=[],g=n/2;let m=0;v(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function v(){const _=new A,M=new A;let w=0;const x=(t-e)/n;for(let S=0;S<=a;S++){const C=[],R=S/a,N=R*(t-e)+e;for(let F=0;F<=i;F++){const U=F/i,L=U*l+o,O=Math.sin(L),B=Math.cos(L);M.x=N*O,M.y=-R*n+g,M.z=N*B,u.push(M.x,M.y,M.z),_.set(O,x,B).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-R),C.push(p++)}b.push(C)}for(let S=0;S<i;S++)for(let C=0;C<a;C++){const R=b[C][S],N=b[C+1][S],F=b[C+1][S+1],U=b[C][S+1];(e>0||C!==0)&&(h.push(R,N,U),w+=3),(t>0||C!==a-1)&&(h.push(N,F,U),w+=3)}c.addGroup(m,w,0),m+=w}function y(_){const M=p,w=new Re,x=new A;let S=0;const C=_===!0?e:t,R=_===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;const N=p;for(let F=0;F<=i;F++){const L=F/i*l+o,O=Math.cos(L),B=Math.sin(L);x.x=C*B,x.y=g*R,x.z=C*O,u.push(x.x,x.y,x.z),d.push(0,R,0),w.x=O*.5+.5,w.y=B*.5*R+.5,f.push(w.x,w.y),p++}for(let F=0;F<i;F++){const U=M+F,L=N+F;_===!0?h.push(L,L+1,U):h.push(L+1,L,U),S+=3}c.addGroup(m,S,_===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ts{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(a-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),l=t||(r.isVector2?new Re:new A);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new A,i=[],a=[],r=[],o=new A,l=new Fe;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new A)}a[0]=new A,r[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(lt(i[f-1].dot(i[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,p))}r[f].crossVectors(i[f],a[f])}if(t===!0){let f=Math.acos(lt(a[0].dot(a[e]),-1,1));f/=e,i[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let p=1;p<=e;p++)a[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],a[p])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Bp extends ts{constructor(e=0,t=0,n=1,i=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){const n=t,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(r?a=0:a=i),this.aClockwise===!0&&!r&&(a===i?a=-i:a=a-i);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class gg extends Bp{constructor(e,t,n,i,a,r){super(e,t,n,n,i,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function bu(){let s=0,e=0,t=0,n=0;function i(a,r,o,l){s=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){i(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,u){let d=(r-a)/c-(o-a)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+u)+(l-o)/u;d*=h,f*=h,i(r,o,d,f)},calc:function(a){const r=a*a,o=r*a;return s+e*a+t*r+n*o}}}const Ud=new A,Fd=new A,wc=new bu,Sc=new bu,Tc=new bu;class ja extends ts{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new A){const n=t,i=this.points,a=i.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%a]:(Fd.subVectors(i[0],i[1]).add(i[0]),c=Fd);const u=i[o%a],d=i[(o+1)%a];if(this.closed||o+2<a?h=i[(o+2)%a]:(Ud.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=Ud),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),wc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,b,g),Sc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,b,g),Tc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,b,g)}else this.curveType==="catmullrom"&&(wc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Sc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Tc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(wc.calc(l),Sc.calc(l),Tc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new A().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function kd(s,e,t,n,i){const a=(n-e)*.5,r=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+a+r)*l+(-3*t+3*n-2*a-r)*o+a*s+t}function vg(s,e){const t=1-s;return t*t*e}function bg(s,e){return 2*(1-s)*s*e}function xg(s,e){return s*s*e}function Cr(s,e,t,n){return vg(s,e)+bg(s,t)+xg(s,n)}function _g(s,e){const t=1-s;return t*t*t*e}function yg(s,e){const t=1-s;return 3*t*t*s*e}function Mg(s,e){return 3*(1-s)*s*s*e}function wg(s,e){return s*s*s*e}function Lr(s,e,t,n,i){return _g(s,e)+yg(s,t)+Mg(s,n)+wg(s,i)}class Sg extends ts{constructor(e=new Re,t=new Re,n=new Re,i=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Re){const n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Lr(e,i.x,a.x,r.x,o.x),Lr(e,i.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tg extends ts{constructor(e=new A,t=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new A){const n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Lr(e,i.x,a.x,r.x,o.x),Lr(e,i.y,a.y,r.y,o.y),Lr(e,i.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Eg extends ts{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ag extends ts{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rg extends ts{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){const n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(Cr(e,i.x,a.x,r.x),Cr(e,i.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gp extends ts{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){const n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(Cr(e,i.x,a.x,r.x),Cr(e,i.y,a.y,r.y),Cr(e,i.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pg extends ts{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){const n=t,i=this.points,a=(i.length-1)*e,r=Math.floor(a),o=a-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(kd(o,l.x,c.x,h.x,u.x),kd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Re().fromArray(i))}return this}}var Cg=Object.freeze({__proto__:null,ArcCurve:gg,CatmullRomCurve3:ja,CubicBezierCurve:Sg,CubicBezierCurve3:Tg,EllipseCurve:Bp,LineCurve:Eg,LineCurve3:Ag,QuadraticBezierCurve:Rg,QuadraticBezierCurve3:Gp,SplineCurve:Pg});class kl extends Nt{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=lt(i,0,Math.PI*2);const a=[],r=[],o=[],l=[],c=[],h=1/t,u=new A,d=new Re,f=new A,p=new A,b=new A;let g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,b.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),l.push(f.x,f.y,f.z),b.copy(p)}for(let v=0;v<=t;v++){const y=n+v*h*i,_=Math.sin(y),M=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*_,u.y=e[w].y,u.z=e[w].x*M,r.push(u.x,u.y,u.z),d.x=v/t,d.y=w/(e.length-1),o.push(d.x,d.y);const x=l[3*w+0]*_,S=l[3*w+1],C=l[3*w+0]*M;c.push(x,S,C)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){const _=y+v*e.length,M=_,w=_+e.length,x=_+e.length+1,S=_+1;a.push(M,w,S),a.push(x,S,w)}this.setIndex(a),this.setAttribute("position",new Rt(r,3)),this.setAttribute("uv",new Rt(o,2)),this.setAttribute("normal",new Rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kl(e.points,e.segments,e.phiStart,e.phiLength)}}class ws extends Nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],b=[],g=[];for(let m=0;m<h;m++){const v=m*d-r;for(let y=0;y<c;y++){const _=y*u-a;p.push(_,-v,0),b.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const y=v+c*m,_=v+c*(m+1),M=v+1+c*(m+1),w=v+1+c*m;f.push(y,_,w),f.push(_,M,w)}this.setIndex(f),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(b,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ws(e.width,e.height,e.widthSegments,e.heightSegments)}}class zl extends Nt{constructor(e=1,t=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new A,d=new A,f=[],p=[],b=[],g=[];for(let m=0;m<=n;m++){const v=[],y=m/n,_=r+y*o,M=e*Math.cos(_),w=Math.sqrt(e*e-M*M);let x=0;m===0&&r===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const C=S/t,R=i+C*a;u.x=-w*Math.cos(R),u.y=M,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),g.push(C+x,1-y),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){const y=h[m][v+1],_=h[m][v],M=h[m+1][v],w=h[m+1][v+1];(m!==0||r>0)&&f.push(y,_,w),(m!==n-1||l<Math.PI)&&f.push(_,M,w)}this.setIndex(f),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(b,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ol extends Nt{constructor(e=new Gp(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:a};const r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new A,l=new A,c=new Re;let h=new A;const u=[],d=[],f=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function b(){for(let y=0;y<t;y++)g(y);g(a===!1?t:0),v(),m()}function g(y){h=e.getPointAt(y/t,h);const _=r.normals[y],M=r.binormals[y];for(let w=0;w<=i;w++){const x=w/i*Math.PI*2,S=Math.sin(x),C=-Math.cos(x);l.x=C*_.x+S*M.x,l.y=C*_.y+S*M.y,l.z=C*_.z+S*M.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){const M=(i+1)*(y-1)+(_-1),w=(i+1)*y+(_-1),x=(i+1)*y+_,S=(i+1)*(y-1)+_;p.push(M,w,S),p.push(w,x,S)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)c.x=y/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ol(new Cg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function za(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(zd(i))i.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(zd(i[0])){const a=[];for(let r=0,o=i.length;r<o;r++)a[r]=i[r].clone();e[t][n]=a}else e[t][n]=i.slice();else e[t][n]=i}}return e}function An(s){const e={};for(let t=0;t<s.length;t++){const n=za(s[t]);for(const i in n)e[i]=n[i]}return e}function zd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Lg(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Hp(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Dg={clone:za,merge:An};var Ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ft extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ig,this.fragmentShader=Ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=za(e.uniforms),this.uniformsGroups=Lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ye().setHex(i.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(i.value);break;case"v3":this.uniforms[n].value=new A().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ug extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qr extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kh,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class un extends Qr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Fg extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=p0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kg extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function us(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function wr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function zg(s){function e(i,a){return s[i]-s[a]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Od(s,e,t){const n=s.length,i=new s.constructor(n);for(let a=0,r=0;r!==n;++a){const o=t[a]*e;for(let l=0;l!==e;++l)i[r++]=s[o+l]}return i}function Og(s,e,t,n){let i=1,a=s[0];for(;a!==void 0&&a[n]===void 0;)a=s[i++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(e.push(a.time),t.push(...r)),a=s[i++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=s[i++];while(a!==void 0);else do r=a[n],r!==void 0&&(e.push(a.time),t.push(r)),a=s[i++];while(a!==void 0)}class Ya{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=a)){const o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(i=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i;for(let r=0;r!==i;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Bg extends Ya{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$u,endingEnd:$u}}intervalChanged_(e,t,n){const i=this.parameterPositions;let a=e-2,r=e+1,o=i[a],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Zu:a=e,o=2*t-n;break;case Qu:a=i.length-2,o=t+i[a]-i[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zu:r=e,l=2*n-t;break;case Qu:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),b=p*p,g=b*p,m=-d*g+2*d*b-d*p,v=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*b+.5*p,_=f*g-f*b;for(let M=0;M!==o;++M)a[M]=m*r[h+M]+v*r[c+M]+y*r[l+M]+_*r[u+M];return a}}class Gg extends Ya{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)a[d]=r[c+d]*u+r[l+d]*h;return a}}class Hg extends Ya{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Vg extends Ya{interpolate_(e,t,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-t)/(i-t),b=1-p;for(let g=0;g!==o;++g)a[g]=r[c+g]*b+r[l+g]*p;return a}const d=o*2,f=e-1;for(let p=0;p!==o;++p){const b=r[c+p],g=r[l+p],m=f*d+p*2,v=u[m],y=u[m+1],_=e*d+p*2,M=h[_],w=h[_+1],x=qg(n,t,v,M,i);a[p]=Vp(x,b,y,w,g)}return a}}function Vp(s,e,t,n,i){const a=1-s;return a*a*a*e+3*a*a*s*t+3*a*s*s*n+s*s*s*i}function Wg(s,e,t,n,i){const a=1-s;return 3*a*a*(t-e)+6*a*s*(n-t)+3*s*s*(i-n)}function qg(s,e,t,n,i){let a=(s-e)/(i-e);for(let r=0;r<8;r++){const o=Vp(a,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;const l=Wg(a,e,t,n,i);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}class gi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),wr(e.settings)&&(n.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Vg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case Br:t=this.InterpolantFactoryMethodLinear;break;case Jl:t=this.InterpolantFactoryMethodSmooth;break;case Ju:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return Br;case this.InterpolantFactoryMethodSmooth:return Jl;case this.InterpolantFactoryMethodBezier:return Ju}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;wr(this.settings)&&(Bd(this.settings.inTangents,e),Bd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;wr(this.settings)&&(Gd(this.settings.inTangents,e),Gd(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let a=0,r=i-1;for(;a!==i&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==i){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,a=n.length;a===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){it("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&S0(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Jl,a=e.length-1;let r=1;for(let o=1;o<a;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const b=t[u+p];if(b!==t[d+p]||b!==t[f+p]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];const u=o*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,wr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function Bd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Gd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Br;class Ja extends gi{constructor(e,t,n){super(e,t,n)}}Ja.prototype.ValueTypeName="bool";Ja.prototype.ValueBufferType=Array;Ja.prototype.DefaultInterpolation=Or;Ja.prototype.InterpolantFactoryMethodLinear=void 0;Ja.prototype.InterpolantFactoryMethodSmooth=void 0;class Wp extends gi{constructor(e,t,n,i){super(e,t,n,i)}}Wp.prototype.ValueTypeName="color";class Vr extends gi{constructor(e,t,n,i){super(e,t,n,i)}}Vr.prototype.ValueTypeName="number";class Xg extends Ya{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)an.slerpFlat(a,0,r,c-o,r,c,l);return a}}class Wr extends gi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Xg(this.times,this.values,this.getValueSize(),e)}}Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;class $a extends gi{constructor(e,t,n){super(e,t,n)}}$a.prototype.ValueTypeName="string";$a.prototype.ValueBufferType=Array;$a.prototype.DefaultInterpolation=Or;$a.prototype.InterpolantFactoryMethodLinear=void 0;$a.prototype.InterpolantFactoryMethodSmooth=void 0;class _l extends gi{constructor(e,t,n,i){super(e,t,n,i)}}_l.prototype.ValueTypeName="vector";class Kg{constructor(e="",t=-1,n=[],i=d0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(Yg(n[r]).scale(i));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,r=n.length;a!==r;++a)t.push(gi.toJSON(n[a]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const a=t.length,r=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);const h=zg(l);l=Od(l,1,h),c=Od(c,1,h),!i&&l[0]===0&&(l.push(a),c.push(c[0])),r.push(new Vr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(a);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const r=[];for(const o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return r}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function jg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vr;case"vector":case"vector2":case"vector3":case"vector4":return _l;case"color":return Wp;case"quaternion":return Wr;case"bool":case"boolean":return Ja;case"string":return $a}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Yg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=jg(s.type);if(s.times===void 0){const n=[],i=[];Og(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),wr(s.settings)&&(t.settings={inTangents:us(s.settings.inTangents,Float32Array),outTangents:us(s.settings.outTangents,Float32Array)}),t}const Ki={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Hd(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Hd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Hd(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Jg{constructor(e,t,n){const i=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,a===!1&&i.onStart!==void 0&&i.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const $g=new Jg;class Za{constructor(e){this.manager=e!==void 0?e:$g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,a){n.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Za.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hi={};class Zg extends Error{constructor(e,t){super(e),this.response=t}}class qp extends Za{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=Ki.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:n,onError:i});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:n,onError:i});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Hi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let b=0;const g=new ReadableStream({start(m){v();function v(){u.read().then(({done:y,value:_})=>{if(y)m.close();else{b+=_.byteLength;const M=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let w=0,x=h.length;w<x;w++){const S=h[w];S.onProgress&&S.onProgress(M)}m.enqueue(_),v()}},y=>{m.error(y)})}}});return new Response(g)}else throw new Zg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ki.add(`file:${e}`,c);const h=Hi[e];delete Hi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Hi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Hi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const pa=new WeakMap;class Qg extends Za{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Ki.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let u=pa.get(r);u===void 0&&(u=[],pa.set(r,u)),u.push({onLoad:t,onError:i})}return r}const o=Hr("img");function l(){h(),t&&t(this);const u=pa.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}pa.delete(this),a.manager.itemEnd(e)}function c(u){h(),i&&i(u),Ki.remove(`image:${e}`);const d=pa.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}pa.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ki.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class ev extends Za{constructor(e){super(e)}load(e,t,n,i){const a=new Zt,r=new Qg(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,i),a}}class xu extends rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Ec=new Fe,Vd=new A,Wd=new A;class _u{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ec,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=i?i.z/a.x:1,o=i?i.w/a.y:1,l=i?i.x/a.x:0,c=i?i.y/a.y:0;e.coordinateSystem===Gr||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Uo=new A,Fo=new an,_i=new A;class Xp extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uo,Fo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Uo,Fo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,_i.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}}const rs=new A,qd=new Re,Xd=new Re;class wn extends Xp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,qd,Xd),t.subVectors(Xd,qd)}setViewOffset(e,t,n,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class tv extends _u{constructor(){super(new wn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Fa*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||i!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class nv extends xu{constructor(e,t,n=0,i=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.distance=n,this.angle=i,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new tv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class iv extends _u{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}}class Kp extends xu{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new iv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Bl extends Xp{constructor(e=-1,t=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class sv extends _u{constructor(){super(new Bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yu extends xu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new sv}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Dr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class qr extends Nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Ac=new WeakMap;class av extends Za{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Ki.get(`image-bitmap:${e}`);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(c=>{Ac.has(r)===!0?(i&&i(Ac.get(r)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ki.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ac.set(l,c),Ki.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Ki.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ma=-90,ga=1;class eo extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new wn(ma,ga,e,t);i.layers=this.layers,this.add(i);const a=new wn(ma,ga,e,t);a.layers=this.layers,this.add(a);const r=new wn(ma,ga,e,t);r.layers=this.layers,this.add(r);const o=new wn(ma,ga,e,t);o.layers=this.layers,this.add(o);const l=new wn(ma,ga,e,t);l.layers=this.layers,this.add(l);const c=new wn(ma,ga,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class rv extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Mu="\\[\\]\\.:\\/",ov=new RegExp("["+Mu+"]","g"),wu="[^"+Mu+"]",lv="[^"+Mu.replace("\\.","")+"]",cv=/((?:WC+[\/:])*)/.source.replace("WC",wu),hv=/(WCOD+)?/.source.replace("WCOD",lv),uv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),fv=new RegExp("^"+cv+hv+uv+dv+"$"),pv=["material","materials","bones","map"],ko=["__proto__","constructor","prototype"];class mv{constructor(e,t,n){const i=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=n.length;i!==a;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Lt{constructor(e,t,n){this.path=t,this.parsedPath=n||Lt.parseTrackName(t),this.node=Lt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Lt.Composite(e,t,n):new Lt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ov,"")}static parseTrackName(e){const t=fv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const a=n.nodeName.substring(i+1);pv.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let a=t.propertyIndex;if(e||(e=Lt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ko.includes(n)||ko.includes(t.objectIndex)||ko.includes(i)||ko.includes(a)){it("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[i];if(r===void 0){const c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(r[a]===void 0){it("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Lt.Composite=mv;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Xi=gv();function gv(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const a=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:a,exponentTable:r,offsetTable:o}}function vv(s){Math.abs(s)>65504&&Xe("DataUtils.toHalfFloat(): Value out of range."),s=lt(s,-65504,65504),Xi.floatView[0]=s;const e=Xi.uint32View[0],t=e>>23&511;return Xi.baseTable[t]+((e&8388607)>>Xi.shiftTable[t])}function bv(s){const e=s>>10;return Xi.uint32View[0]=Xi.mantissaTable[Xi.offsetTable[e]+(s&1023)]+Xi.exponentTable[e],Xi.floatView[0]}class Su{static toHalfFloat(e){return vv(e)}static fromHalfFloat(e){return bv(e)}}function Kd(s,e,t,n){const i=xv(n);switch(t){case xp:return s*e;case ru:return s*e/i.components*i.byteLength;case ou:return s*e/i.components*i.byteLength;case js:return s*e*2/i.components*i.byteLength;case lu:return s*e*2/i.components*i.byteLength;case _p:return s*e*3/i.components*i.byteLength;case kn:return s*e*4/i.components*i.byteLength;case cu:return s*e*4/i.components*i.byteLength;case nl:case il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case sl:case al:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oh:case ch:return Math.max(s,16)*Math.max(e,8)/4;case rh:case lh:return Math.max(s,8)*Math.max(e,8)/2;case hh:case uh:case fh:case ph:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case dh:case fl:case mh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case bh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case xh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case _h:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case yh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case wh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Th:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ch:case Lh:case Dh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ih:case Nh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case pl:case Uh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xv(s){switch(s){case qn:case mp:return{byteLength:1,components:1};case zr:case gp:case Dn:return{byteLength:2,components:1};case su:case au:return{byteLength:2,components:4};case pi:case iu:case Cn:return{byteLength:4,components:1};case vp:case bp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nu}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jp(){let s=null,e=!1,t=null,n=null;function i(a,r){n=s.requestAnimationFrame(i),t(a,r)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function _v(s){const e=new WeakMap;function t(l,c){const h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){const u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){const b=d[f],g=d[p];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,b=d.length;p<b;p++){const g=d[p];s.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:a,remove:r,update:o}}var yv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mv=`#ifdef USE_ALPHAHASH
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
#endif`,wv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ev=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Av=`#ifdef USE_AOMAP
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
#endif`,Rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pv=`#ifdef USE_BATCHING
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
#endif`,Cv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Iv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nv=`#ifdef USE_IRIDESCENCE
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
#endif`,Uv=`#ifdef USE_BUMPMAP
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wv=`#define PI 3.141592653589793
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
} // validated`,qv=`vec3 transformedNormal = objectNormal;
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
#endif`,Xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jv="gl_FragColor = linearToOutputTexel( gl_FragColor );",$v=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,eb=`#ifdef USE_ENVMAP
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
#endif`,tb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nb=`#ifdef USE_ENVMAP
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
#endif`,ib=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ab=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ob=`#ifdef USE_GRADIENTMAP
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
}`,lb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ub=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,db=`#ifdef USE_ANISOTROPY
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
#endif`,fb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vb=`PhysicalMaterial material;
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
#endif`,bb=`uniform sampler2D dfgLUT;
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
}`,xb=`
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
#endif`,_b=`#if defined( RE_IndirectDiffuse )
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
#endif`,yb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ab=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cb=`#if defined( USE_POINTS_UV )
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
#endif`,Lb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Db=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ib=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ub=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fb=`#ifdef USE_MORPHTARGETS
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
#endif`,kb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ob=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vb=`#ifdef USE_NORMALMAP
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
#endif`,Wb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$b=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ax=`float getShadowMask() {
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
}`,rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yx=`uniform sampler2D t2D;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform float backgroundBlurriness;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Rx=`#define DISTANCE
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
}`,Px=`#define DISTANCE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#define LAMBERT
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
}`,kx=`#define LAMBERT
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
}`,zx=`#define MATCAP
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
}`,Ox=`#define MATCAP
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
}`,Bx=`#define NORMAL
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
}`,Gx=`#define NORMAL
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
}`,Hx=`#define PHONG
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
}`,Vx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,qx=`#define STANDARD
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
}`,Xx=`#define TOON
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
}`,Kx=`#define TOON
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
}`,jx=`uniform float size;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,$x=`uniform vec3 color;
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
}`,Zx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:yv,alphahash_pars_fragment:Mv,alphamap_fragment:wv,alphamap_pars_fragment:Sv,alphatest_fragment:Tv,alphatest_pars_fragment:Ev,aomap_fragment:Av,aomap_pars_fragment:Rv,batching_pars_vertex:Pv,batching_vertex:Cv,begin_vertex:Lv,beginnormal_vertex:Dv,bsdfs:Iv,iridescence_fragment:Nv,bumpmap_pars_fragment:Uv,clipping_planes_fragment:Fv,clipping_planes_pars_fragment:kv,clipping_planes_pars_vertex:zv,clipping_planes_vertex:Ov,color_fragment:Bv,color_pars_fragment:Gv,color_pars_vertex:Hv,color_vertex:Vv,common:Wv,defaultnormal_vertex:qv,displacementmap_pars_vertex:Xv,displacementmap_vertex:Kv,emissivemap_fragment:jv,emissivemap_pars_fragment:Yv,colorspace_fragment:Jv,colorspace_pars_fragment:$v,envmap_fragment:Zv,envmap_common_pars_fragment:Qv,envmap_pars_fragment:eb,envmap_pars_vertex:tb,envmap_physical_pars_fragment:db,envmap_vertex:nb,fog_vertex:ib,fog_pars_vertex:sb,fog_fragment:ab,fog_pars_fragment:rb,gradientmap_pars_fragment:ob,lightmap_pars_fragment:lb,lights_lambert_fragment:cb,lights_lambert_pars_fragment:hb,lights_pars_begin:ub,lights_toon_fragment:fb,lights_toon_pars_fragment:pb,lights_phong_fragment:mb,lights_phong_pars_fragment:gb,lights_physical_fragment:vb,lights_physical_pars_fragment:bb,lights_fragment_begin:xb,lights_fragment_maps:_b,lights_fragment_end:yb,lightprobes_pars_fragment:Mb,logdepthbuf_fragment:wb,logdepthbuf_pars_fragment:Sb,logdepthbuf_pars_vertex:Tb,logdepthbuf_vertex:Eb,map_fragment:Ab,map_pars_fragment:Rb,map_particle_fragment:Pb,map_particle_pars_fragment:Cb,metalnessmap_fragment:Lb,metalnessmap_pars_fragment:Db,morphinstance_vertex:Ib,morphcolor_vertex:Nb,morphnormal_vertex:Ub,morphtarget_pars_vertex:Fb,morphtarget_vertex:kb,normal_fragment_begin:zb,normal_fragment_maps:Ob,normal_pars_fragment:Bb,normal_pars_vertex:Gb,normal_vertex:Hb,normalmap_pars_fragment:Vb,clearcoat_normal_fragment_begin:Wb,clearcoat_normal_fragment_maps:qb,clearcoat_pars_fragment:Xb,iridescence_pars_fragment:Kb,opaque_fragment:jb,packing:Yb,premultiplied_alpha_fragment:Jb,project_vertex:$b,dithering_fragment:Zb,dithering_pars_fragment:Qb,roughnessmap_fragment:ex,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:ax,skinbase_vertex:rx,skinning_pars_vertex:ox,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:hx,specularmap_pars_fragment:ux,tonemapping_fragment:dx,tonemapping_pars_fragment:fx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:vx,uv_vertex:bx,worldpos_vertex:xx,background_vert:_x,background_frag:yx,backgroundCube_vert:Mx,backgroundCube_frag:wx,cube_vert:Sx,cube_frag:Tx,depth_vert:Ex,depth_frag:Ax,distance_vert:Rx,distance_frag:Px,equirect_vert:Cx,equirect_frag:Lx,linedashed_vert:Dx,linedashed_frag:Ix,meshbasic_vert:Nx,meshbasic_frag:Ux,meshlambert_vert:Fx,meshlambert_frag:kx,meshmatcap_vert:zx,meshmatcap_frag:Ox,meshnormal_vert:Bx,meshnormal_frag:Gx,meshphong_vert:Hx,meshphong_frag:Vx,meshphysical_vert:Wx,meshphysical_frag:qx,meshtoon_vert:Xx,meshtoon_frag:Kx,points_vert:jx,points_frag:Yx,shadow_vert:Jx,shadow_frag:$x,sprite_vert:Zx,sprite_frag:Qx};class to extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Fp(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ka(5,5,5),a=new Ft({name:"CubemapFromEquirect",uniforms:za(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Pa});a.uniforms.tEquirect.value=t;const r=new vt(i,a),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=sn),new eo(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(a)}}class Yp{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new eo(1,10,null),this._boxMesh=new vt(new Ka(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===_s||e.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const i=this._boxMesh,a=this._cubeCamera;i.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function yl(s,e,t){return new to(s,{minFilter:Qn,generateMipmaps:e,type:Dn,colorSpace:On,depthBuffer:t})}function Qa(s,e,t){return new Ft({name:s,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:Sn,blending:Pa,depthTest:!1,depthWrite:!1})}function jd(s){return Qa(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yd(s){return Qa(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const e1=256,Jd=256,t1=512;class n1{constructor(e){this._cubeMapGenerator=new Yp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const i=t*9-1,a=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(vl(6/a),16),e1),o=Math.min(2*r,Jd),l=2/o,c=2/r,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=yl(r,!1,!1),n.texture.minFilter=sn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=i1());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,i=e.mapping===_s||e.mapping===Ks?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(vl(i),Jd),t1);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yl(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function i1(){return Qa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const De={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Pi={basic:{uniforms:An([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:An([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:An([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:An([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:An([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new ye(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:An([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:An([De.points,De.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:An([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:An([De.common,De.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:An([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:An([De.sprite,De.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:An([De.common,De.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:An([De.lights,De.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Pi.physical={uniforms:An([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const zo={r:0,b:0,g:0},s1=new Fe,Jp=new rt;Jp.set(-1,0,0,0,1,0,0,0,1);function a1(s,e,t,n,i,a){const r=new ye(0);let o=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function b(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){const x=w.mapping;(x===_s||x===Ks||x===Qo||x===el)&&M.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(M):w=e.get(w)}return w}function g(M){const w=M.background;let x=f.get(M);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(M,x));const S=M.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){const C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new n1(s)),x.renderTarget=p.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(M){let w=!1;const x=b(M);x===null?y(r,o):x&&x.isColor&&(y(x,1),w=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(s.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(M,w){const x=b(w);x&&x.isCubeTexture?(c===void 0&&(c=new vt(new Ka(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:za(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(s1.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jp),c.material.toneMapped=mt.getTransfer(x.colorSpace)!==Ct,(h!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new vt(new ws(2,2),new Ft({name:"BackgroundMaterial",uniforms:za(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=mt.getTransfer(x.colorSpace)!==Ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function y(M,w){M.getRGB(zo,Hp(s)),t.buffers.color.setClear(zo.r,zo.g,zo.b,w,a)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(M,w=1){r.set(M),o=w,y(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,y(r,o)},render:m,addToRenderList:v,dispose:_}}function r1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let a=i,r=!1;function o(N,F,U,L,O){let B=!1;const D=u(N,L,U,F);a!==D&&(a=D,c(a.object)),B=f(N,L,U,O),B&&p(N,L,U,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,_(N,F,U,L),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function u(N,F,U,L){const O=L.wireframe===!0;let B=n[F.id];B===void 0&&(B={},n[F.id]=B);const D=N.isInstancedMesh===!0?N.id:0;let K=B[D];K===void 0&&(K={},B[D]=K);let G=K[U.id];G===void 0&&(G={},K[U.id]=G);let V=G[O];return V===void 0&&(V=d(l()),G[O]=V),V}function d(N){const F=[],U=[],L=[];for(let O=0;O<t;O++)F[O]=0,U[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:L,object:N,attributes:{},index:null}}function f(N,F,U,L){const O=a.attributes,B=F.attributes;let D=0;const K=U.getAttributes();for(const G in K)if(K[G].location>=0){const de=O[G];let ge=B[G];if(ge===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(ge=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(ge=N.instanceColor)),de===void 0||de.attribute!==ge||ge&&de.data!==ge.data)return!0;D++}return a.attributesNum!==D||a.index!==L}function p(N,F,U,L){const O={},B=F.attributes;let D=0;const K=U.getAttributes();for(const G in K)if(K[G].location>=0){let de=B[G];de===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(de=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(de=N.instanceColor));const ge={};ge.attribute=de,de&&de.data&&(ge.data=de.data),O[G]=ge,D++}a.attributes=O,a.attributesNum=D,a.index=L}function b(){const N=a.newAttributes;for(let F=0,U=N.length;F<U;F++)N[F]=0}function g(N){m(N,0)}function m(N,F){const U=a.newAttributes,L=a.enabledAttributes,O=a.attributeDivisors;U[N]=1,L[N]===0&&(s.enableVertexAttribArray(N),L[N]=1),O[N]!==F&&(s.vertexAttribDivisor(N,F),O[N]=F)}function v(){const N=a.newAttributes,F=a.enabledAttributes;for(let U=0,L=F.length;U<L;U++)F[U]!==N[U]&&(s.disableVertexAttribArray(U),F[U]=0)}function y(N,F,U,L,O,B,D){D===!0?s.vertexAttribIPointer(N,F,U,O,B):s.vertexAttribPointer(N,F,U,L,O,B)}function _(N,F,U,L){b();const O=L.attributes,B=U.getAttributes(),D=F.defaultAttributeValues;for(const K in B){const G=B[K];if(G.location>=0){let V=O[K];if(V===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(V=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(V=N.instanceColor)),V!==void 0){const de=V.normalized,ge=V.itemSize,ie=e.get(V);if(ie===void 0)continue;const j=ie.buffer,ae=ie.type,ve=ie.bytesPerElement,Ae=ae===s.INT||ae===s.UNSIGNED_INT||V.gpuType===iu;if(V.isInterleavedBufferAttribute){const me=V.data,Ke=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Mt=V.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let ze=0;ze<G.locationSize;ze++)m(G.location+ze,me.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ze=0;ze<G.locationSize;ze++)g(G.location+ze);s.bindBuffer(s.ARRAY_BUFFER,j);for(let ze=0;ze<G.locationSize;ze++)y(G.location+ze,ge/G.locationSize,ae,de,Ke*ve,(Mt+ge/G.locationSize*ze)*ve,Ae)}else{if(V.isInstancedBufferAttribute){for(let me=0;me<G.locationSize;me++)m(G.location+me,V.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let me=0;me<G.locationSize;me++)g(G.location+me);s.bindBuffer(s.ARRAY_BUFFER,j);for(let me=0;me<G.locationSize;me++)y(G.location+me,ge/G.locationSize,ae,de,ge*ve,ge/G.locationSize*me*ve,Ae)}}else if(D!==void 0){const de=D[K];if(de!==void 0)switch(de.length){case 2:s.vertexAttrib2fv(G.location,de);break;case 3:s.vertexAttrib3fv(G.location,de);break;case 4:s.vertexAttrib4fv(G.location,de);break;default:s.vertexAttrib1fv(G.location,de)}}}}v()}function M(){C();for(const N in n){const F=n[N];for(const U in F){const L=F[U];for(const O in L){const B=L[O];for(const D in B)h(B[D].object),delete B[D];delete L[O]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;const F=n[N.id];for(const U in F){const L=F[U];for(const O in L){const B=L[O];for(const D in B)h(B[D].object),delete B[D];delete L[O]}}delete n[N.id]}function x(N){for(const F in n){const U=n[F];for(const L in U){const O=U[L];if(O[N.id]===void 0)continue;const B=O[N.id];for(const D in B)h(B[D].object),delete B[D];delete O[N.id]}}}function S(N){for(const F in n){const U=n[F],L=N.isInstancedMesh===!0?N.id:0,O=U[L];if(O!==void 0){for(const B in O){const D=O[B];for(const K in D)h(D[K].object),delete D[K];delete O[B]}delete U[L],Object.keys(U).length===0&&delete n[F]}}}function C(){R(),r=!0,a!==i&&(a=i,c(a.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:g,disableUnusedAttributes:v}}function o1(s,e,t){let n;function i(l){n=l}function a(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function l1(s,e,t,n){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(x){return!(x!==kn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const S=x===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==qn&&x!==Cn&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:M,samples:w}}function c1(s){const e=this;let t=null,n=0,i=!1,a=!1;const r=new hs,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||a&&!g)a?h(null):c();else{const v=a?0:n,y=v*4;let _=m.clippingState||null;l.value=_,_=h(p,d,y,f);for(let M=0;M!==y;++M)_[M]=t[M];m.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){const b=u!==null?u.length:0;let g=null;if(b!==0){if(g=l.value,p!==!0||g===null){const m=f+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=f;y!==b;++y,_+=4)r.copy(u[y]).applyMatrix4(v,o),r.normal.toArray(g,_),g[_+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}const $d=256,h1=3,u1=20,$p=256,Zp=16,d1=3,f1=new A,p1=new ye;class Xr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yp(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,a={}){const{size:r=256,position:o=f1}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(p1));const g=new eo(n,i,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($d,vl(e))}_fromTexture(e,t){e.mapping===_s||e.mapping===Ks?this._setSize(e.image.length===0?$d:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=yl(e,!1,!1),n=Math.log2(e)-h1;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=m1(),this._integrationMaterial=g1());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Zp);for(let r=0;r<=n;r++){const o=Xr.lodToRoughness(r,n);if(r>n-d1)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/($p*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=v1());const n=this._blurMaterial,i=n.uniforms,a=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,n)}}function m1(){return Qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$p}u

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
	`)}function g1(){return Qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zp}},`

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
	`)}function v1(){return Qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u1}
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
	`)}function b1(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){const f=d.mapping;if(f===Qo||f===el)if(e.has(d)){const p=e.get(d).texture;return o(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const b=new to(p.height);return b.fromEquirectangularTexture(s,d),e.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===Qo||f===el,b=f===_s||f===Ks;if(p||b){let g=t.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Xr(s)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const v=d.image;return p&&v&&v.height>0||b&&v&&l(v)?(n===null&&(n=new Xr(s)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Qo?d.mapping=_s:f===el&&(d.mapping=Ks),d}function l(d){let f=0;const p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function x1(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&di("WebGLRenderer: "+n+" extension not supported."),i}}}function _1(s,e,t,n){const i={},a=new WeakMap,r=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],r.unregister(p);const b=a.get(p);b&&(e.remove(b),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return i[b.id]!==void 0||(b.addEventListener("dispose",o),i[b.id]=new WeakRef(b),r.register(b,b.id,b),t.memory.geometries++),b}function h(p){const b=p.attributes;for(const g in b)e.update(b[g],s.ARRAY_BUFFER)}function u(p){const b=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const v=b!==null?b.count:g.count-1,y=g.count>=65535?Dp:Lp,_=new y(Math.ceil(v/3)*6,1),M=_.array;if(b!==null){const x=b.array;m=b.version;for(let S=0,C=0;S<v;S+=3){const R=x[S+0],N=x[S+1],F=x[S+2];M[C++]=R,M[C++]=N,M[C++]=N,M[C++]=F,M[C++]=F,M[C++]=R}}else{m=g.version;for(let x=0,S=0;x<v;x+=3){const C=x+0,R=x+1,N=x+2;M[S++]=C,M[S++]=R,M[S++]=R,M[S++]=N,M[S++]=N,M[S++]=C}}_.version=m;const w=a.get(p);w&&e.remove(w),a.set(p,_)}function d(p){const b=a.get(p);if(b){const g=p.index;g!==null&&b.version<g.version&&u(p)}else u(p);return a.get(p)}function f(){for(const p in i){const b=i[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function y1(s,e,t){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){s.drawElements(n,d,a,u*r),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,a,u*r,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,f);let b=0;for(let g=0;g<f;g++)b+=d[g];t.update(b,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function M1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(a/3);break;case s.LINES:t.lines+=o*(a/2);break;case s.LINE_STRIP:t.lines+=o*(a-1);break;case s.LINE_LOOP:t.lines+=o*a;break;case s.POINTS:t.points+=o*a;break;default:it("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function w1(s,e,t){const n=new WeakMap,i=new Dt;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),p===!0&&(y=2),b===!0&&(y=3);let _=o.attributes.position.count*y,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const w=new Float32Array(_*M*4*u),x=new Ap(w,_,M,u);x.type=Cn,x.needsUpdate=!0;const S=y*4;for(let R=0;R<u;R++){const N=g[R],F=m[R],U=v[R],L=_*M*4*R;for(let O=0;O<N.count;O++){const B=O*S;f===!0&&(i.fromBufferAttribute(N,O),w[L+B+0]=i.x,w[L+B+1]=i.y,w[L+B+2]=i.z,w[L+B+3]=0),p===!0&&(i.fromBufferAttribute(F,O),w[L+B+4]=i.x,w[L+B+5]=i.y,w[L+B+6]=i.z,w[L+B+7]=0),b===!0&&(i.fromBufferAttribute(U,O),w[L+B+8]=i.x,w[L+B+9]=i.y,w[L+B+10]=i.z,w[L+B+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:x,size:new Re(_,M)},n.set(o,d),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function S1(s,e,t,n,i){let a=new WeakMap;function r(c){const h=i.render.frame,u=c.geometry,d=e.get(c,u);if(a.get(d)!==h&&(e.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}const T1={[rp]:"LINEAR_TONE_MAPPING",[op]:"REINHARD_TONE_MAPPING",[lp]:"CINEON_TONE_MAPPING",[cp]:"ACES_FILMIC_TONE_MAPPING",[up]:"AGX_TONE_MAPPING",[dp]:"NEUTRAL_TONE_MAPPING",[hp]:"CUSTOM_TONE_MAPPING"};function E1(s,e,t,n,i,a){const r=new zn(e,t,{type:s,depthBuffer:i,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Nt;h.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Rt([0,2,0,0,2,0],2));const u=new Ug({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new vt(h,u),f=new Bl(-1,1,1,-1,0,1);let p=null,b=null,g=!1,m,v=null,y=[],_=!1,M=performance.now();this.setSize=function(w,x){r.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let S=0;S<y.length;S++){const C=y[S];C.setSize&&C.setSize(w,x)}},this.setEffects=function(w){y=w,_=y.length>0&&y[0].isRenderPass===!0;const x=r.width,S=r.height;y.length>0&&o===null&&(o=new zn(x,S,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new zn(x,S,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));const C=i===!0&&y.some(R=>R.needsDepthTexture===!0);C!==(r.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ys(x,S),a===!0&&(c.format=qi,c.type=Ua)),r.dispose(),r.depthTexture=C?c:null,r.resolveDepthBuffer=C,r.storeMultisampledDepthBuffer=C);for(let R=0;R<y.length;R++){const N=y[R];N.setSize&&N.setSize(x,S),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,x){if(g||w.toneMapping===ji&&y.length===0)return!1;if(v=x,x!==null){const S=x.width,C=x.height;(r.width!==S||r.height!==C)&&this.setSize(S,C)}return _===!1&&w.setRenderTarget(r),m=w.toneMapping,w.toneMapping=ji,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=m,g=!0;const x=performance.now(),S=(x-M)/1e3;M=x;let C=r,R=o;for(let N=0;N<y.length;N++){const F=y[N];F.enabled!==!1&&(F.render(w,R,C,S),F.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(p!==w.outputColorSpace||b!==w.toneMapping){p=w.outputColorSpace,b=w.toneMapping,u.defines={},mt.getTransfer(p)===Ct&&(u.defines.SRGB_TRANSFER="");const N=T1[b];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(v),w.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Qp=new Zt,em=new Ys(1,1),tm=new zp(1),nm=new Ap,im=new j0,sm=new Fp,Zd=[],Qd=[],ef=new Float32Array(16),tf=new Float32Array(9),nf=new Float32Array(4);function er(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let a=Zd[i];if(a===void 0&&(a=new Float32Array(i),Zd[i]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(a,o)}return a}function on(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function ln(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Gl(s,e){let t=Qd[e];t===void 0&&(t=new Int32Array(e),Qd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function A1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function R1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2fv(this.addr,e),ln(t,e)}}function P1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;s.uniform3fv(this.addr,e),ln(t,e)}}function C1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4fv(this.addr,e),ln(t,e)}}function L1(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;nf.set(n),s.uniformMatrix2fv(this.addr,!1,nf),ln(t,n)}}function D1(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;tf.set(n),s.uniformMatrix3fv(this.addr,!1,tf),ln(t,n)}}function I1(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;ef.set(n),s.uniformMatrix4fv(this.addr,!1,ef),ln(t,n)}}function N1(s,e){const t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function U1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2iv(this.addr,e),ln(t,e)}}function F1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;s.uniform3iv(this.addr,e),ln(t,e)}}function k1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4iv(this.addr,e),ln(t,e)}}function z1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function O1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2uiv(this.addr,e),ln(t,e)}}function B1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;s.uniform3uiv(this.addr,e),ln(t,e)}}function G1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4uiv(this.addr,e),ln(t,e)}}function Hl(s){return s.version===0&&(s.compareFunction=Sp,s.needsUpdate=!0),s}function H1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?a=Hl(em):a=Qp,t.setTexture2D(e||a,i)}function V1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||im,i)}function W1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Hl(tm):a=sm,t.setTextureCube(e||a,i)}function q1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||nm,i)}function X1(s){switch(s){case 5126:return A1;case 35664:return R1;case 35665:return P1;case 35666:return C1;case 35674:return L1;case 35675:return D1;case 35676:return I1;case 5124:case 35670:return N1;case 35667:case 35671:return U1;case 35668:case 35672:return F1;case 35669:case 35673:return k1;case 5125:return z1;case 36294:return O1;case 36295:return B1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return q1}}function K1(s,e){s.uniform1fv(this.addr,e)}function j1(s,e){const t=er(e,this.size,2);s.uniform2fv(this.addr,t)}function Y1(s,e){const t=er(e,this.size,3);s.uniform3fv(this.addr,t)}function J1(s,e){const t=er(e,this.size,4);s.uniform4fv(this.addr,t)}function $1(s,e){const t=er(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Z1(s,e){const t=er(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Q1(s,e){const t=er(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function e_(s,e){s.uniform1iv(this.addr,e)}function t_(s,e){s.uniform2iv(this.addr,e)}function n_(s,e){s.uniform3iv(this.addr,e)}function i_(s,e){s.uniform4iv(this.addr,e)}function s_(s,e){s.uniform1uiv(this.addr,e)}function a_(s,e){s.uniform2uiv(this.addr,e)}function r_(s,e){s.uniform3uiv(this.addr,e)}function o_(s,e){s.uniform4uiv(this.addr,e)}function l_(s,e,t){const n=this.cache,i=e.length,a=Gl(t,i);on(n,a)||(s.uniform1iv(this.addr,a),ln(n,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=Hl(em):r=Qp;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||r,a[o])}function c_(s,e,t){const n=this.cache,i=e.length,a=Gl(t,i);on(n,a)||(s.uniform1iv(this.addr,a),ln(n,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||im,a[r])}function h_(s,e,t){const n=this.cache,i=e.length,a=Gl(t,i);on(n,a)||(s.uniform1iv(this.addr,a),ln(n,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Hl(tm):r=sm;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||r,a[o])}function u_(s,e,t){const n=this.cache,i=e.length,a=Gl(t,i);on(n,a)||(s.uniform1iv(this.addr,a),ln(n,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||nm,a[r])}function d_(s){switch(s){case 5126:return K1;case 35664:return j1;case 35665:return Y1;case 35666:return J1;case 35674:return $1;case 35675:return Z1;case 35676:return Q1;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return a_;case 36295:return r_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}class f_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=X1(t.type)}}class p_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d_(t.type)}}class m_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(e,t[o.id],n)}}}const Rc=/(\w+)(\])?(\[|\.)?/g;function sf(s,e){s.seq.push(e),s.map[e.id]=e}function g_(s,e,t){const n=s.name,i=n.length;for(Rc.lastIndex=0;;){const a=Rc.exec(n),r=Rc.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){sf(t,c===void 0?new f_(o,s,e):new p_(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new m_(o),sf(t,u)),t=u}}}class ol{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);g_(o,l,this)}const i=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,n,i){const a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,a=e.length;i!==a;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function af(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const v_=37297;let b_=0;function x_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const rf=new rt;function __(s){mt._getMatrix(rf,mt.workingColorSpace,s);const e=`mat3( ${rf.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(s)){case ml:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function of(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+x_(s.getShaderSource(e),o)}else return a}function y_(s,e){const t=__(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const M_={[rp]:"Linear",[op]:"Reinhard",[lp]:"Cineon",[cp]:"ACESFilmic",[up]:"AgX",[dp]:"Neutral",[hp]:"Custom"};function w_(s,e){const t=M_[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Oo=new A;function S_(){mt.getLuminanceCoefficients(Oo);const s=Oo.x.toFixed(4),e=Oo.y.toFixed(4),t=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function E_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function A_(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(e,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function Sr(s){return s!==""}function lf(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(s){return s.replace(R_,P_)}function P_(s,e){const t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bh(t)}const C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hf(s){return s.replace(C_,L_)}function L_(s,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function uf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const D_={[Er]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function I_(s){return D_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const N_={[Ks]:"ENVMAP_MODE_REFRACTION"};function U_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":N_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const F_={[ap]:"ENVMAP_BLENDING_MULTIPLY",[c0]:"ENVMAP_BLENDING_MIX",[h0]:"ENVMAP_BLENDING_ADD"};function k_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":F_[s.combine]||"ENVMAP_BLENDING_NONE"}function z_(s,e,t,n){const i=s.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=I_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=U_(t),u=k_(t),d=T_(t),f=E_(a),p=i.createProgram();let b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sr).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sr).join(`
`),g.length>0&&(g+=`
`)):(b=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),g=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?ut.tonemapping_pars_fragment:"",t.toneMapping!==ji?w_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,y_("linearToOutputTexel",t.outputColorSpace),S_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sr).join(`
`)),r=Bh(r),r=lf(r,t),r=cf(r,t),o=Bh(o),o=lf(o,t),o=cf(o,t),r=hf(r),o=hf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=m+b+r,y=m+g+o,_=af(i,i.VERTEX_SHADER,v),M=af(i,i.FRAGMENT_SHADER,y);i.attachShader(p,_),i.attachShader(p,M),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(R){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(p)||"",F=i.getShaderInfoLog(_)||"",U=i.getShaderInfoLog(M)||"",L=N.trim(),O=F.trim(),B=U.trim();let D=!0,K=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,M);else{const G=of(i,_,"vertex"),V=of(i,M,"fragment");it("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+G+`
`+V)}else L!==""?Xe("WebGLProgram: Program Info Log:",L):(O===""||B==="")&&(K=!1);K&&(R.diagnostics={runnable:D,programLog:L,vertexShader:{log:O,prefix:b},fragmentShader:{log:B,prefix:g}})}i.deleteShader(_),i.deleteShader(M),x=new ol(i,p),S=A_(i,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,v_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=M,this}let O_=0;class B_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new G_(e),t.set(e,n)),n}}class G_{constructor(e){this.id=O_++,this.code=e,this.usedTimes=0}}function H_(s){return s===js||s===fl||s===pl}function V_(s,e,t,n,i,a){const r=new Rp,o=new B_,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,C,R,N,F){const U=R.fog,L=N.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,D=e.get(x.envMap||O,B),K=d[x.type];let G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));const V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,de=V!==void 0?V.length:0;let ge=0;L.morphAttributes.position!==void 0&&(ge=1),L.morphAttributes.normal!==void 0&&(ge=2),L.morphAttributes.color!==void 0&&(ge=3);let ie,j,ae,ve;if(K){const Ce=Pi[K];ie=Ce.vertexShader,j=Ce.fragmentShader}else{ie=x.vertexShader,j=x.fragmentShader;const Ce=o.getVertexShaderStage(x),ht=o.getFragmentShaderStage(x);o.update(x,Ce,ht),ae=Ce.id,ve=ht.id}const Ae=s.getRenderTarget(),me=s.state.buffers.depth.getReversed(),Ke=N.isInstancedMesh===!0,Mt=N.isBatchedMesh===!0,ze=!!x.map,te=!!x.matcap,oe=!!D,H=oe&&D.isPMREMTexture===!0,Q=!!x.aoMap,fe=!!x.lightMap,ue=!!x.bumpMap&&x.wireframe===!1,se=!!x.normalMap,Ue=!!x.displacementMap,pe=!!x.emissiveMap,Oe=!!x.metalnessMap,at=!!x.roughnessMap,Qe=x.anisotropy>0,k=x.clearcoat>0,Gt=x.diffuseRoughness>0,Pt=x.dispersion>0,bt=x.retroreflectivity>0,xe=x.iridescence>0,Vt=x.sheen>0,He=x.transmission>0,et=Qe&&!!x.anisotropyMap,P=k&&!!x.clearcoatMap,T=k&&!!x.clearcoatNormalMap,W=k&&!!x.clearcoatRoughnessMap,le=Gt&&!!x.diffuseRoughnessMap,ee=xe&&!!x.iridescenceMap,_e=xe&&!!x.iridescenceThicknessMap,we=Vt&&!!x.sheenColorMap,$=Vt&&!!x.sheenRoughnessMap,Z=!!x.specularMap,Me=!!x.specularColorMap,ke=!!x.specularIntensityMap,I=He&&!!x.transmissionMap,J=He&&!!x.thicknessMap,ce=!!x.gradientMap,be=!!x.alphaMap,Ee=x.alphaTest>0,Pe=!!x.alphaHash,tt=!!x.extensions;let he=ji;x.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(he=s.toneMapping);const ct=H?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,qe={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:ie,fragmentShader:j,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:ve,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Mt,batchingColor:Mt&&N._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&N.instanceColor!==null,instancingMorph:Ke&&N.morphTexture!==null,outputColorSpace:Ae===null?s.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ze,matcap:te,envMap:oe,envMapMode:oe&&D.mapping,envMapPMREM:H,envMapMaxLod:H?ct.length-1:null,envMapSize:H?ct[0].width:null,aoMap:Q,lightMap:fe,bumpMap:ue,normalMap:se,displacementMap:Ue,emissiveMap:pe,normalMapObjectSpace:se&&x.normalMapType===m0,normalMapTangentSpace:se&&x.normalMapType===kh,packedNormalMap:se&&x.normalMapType===kh&&H_(x.normalMap.format),metalnessMap:Oe,roughnessMap:at,anisotropy:Qe,anisotropyMap:et,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:Gt,diffuseRoughnessMap:le,dispersion:Pt,retroreflection:bt,iridescence:xe,iridescenceMap:ee,iridescenceThicknessMap:_e,sheen:Vt,sheenColorMap:we,sheenRoughnessMap:$,specularMap:Z,specularColorMap:Me,specularIntensityMap:ke,transmission:He,transmissionMap:I,thicknessMap:J,gradientMap:ce,opaque:x.transparent===!1&&x.blending===Ar&&x.alphaToCoverage===!1,alphaMap:be,alphaTest:Ee,alphaHash:Pe,combine:x.combine,mapUv:ze&&f(x.map.channel),aoMapUv:Q&&f(x.aoMap.channel),lightMapUv:fe&&f(x.lightMap.channel),bumpMapUv:ue&&f(x.bumpMap.channel),normalMapUv:se&&f(x.normalMap.channel),displacementMapUv:Ue&&f(x.displacementMap.channel),emissiveMapUv:pe&&f(x.emissiveMap.channel),metalnessMapUv:Oe&&f(x.metalnessMap.channel),roughnessMapUv:at&&f(x.roughnessMap.channel),anisotropyMapUv:et&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:we&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:Me&&f(x.specularColorMap.channel),specularIntensityMapUv:ke&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:be&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(se||Qe),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(ze||be),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ge,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:he,decodeVideoTexture:ze&&x.map.isVideoTexture===!0&&mt.getTransfer(x.map.colorSpace)===Ct,decodeVideoTextureEmissive:pe&&x.emissiveMap.isVideoTexture===!0&&mt.getTransfer(x.emissiveMap.colorSpace)===Ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Bt,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:tt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&x.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function b(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)S.push(C),S.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function v(x){const S=d[x.type];let C;if(S){const R=Pi[S];C=Dg.clone(R.uniforms)}else C=x.uniforms;return C}function y(x,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new z_(s,S,x,i),c.push(C),h.set(S,C)),C}function _(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:w}}function W_(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:a}}function q_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function df(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ff(){const s=[];let e=0;const t=[],n=[],i=[];function a(){e=0,t.length=0,n.length=0,i.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,b,g,m){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:m},s[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=r(d),v.groupOrder=b,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function l(d,f,p,b,g,m,v){v.reversedDepth===!0&&(g=-g);const y=o(d,f,p,b,g,m);p.transmission>0?n.push(y):p.transparent===!0?i.push(y):t.push(y)}function c(d,f,p,b,g,m){const v=o(d,f,p,b,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||q_),n.length>1&&n.sort(f||df),i.length>1&&i.sort(f||df)}function u(){for(let d=e,f=s.length;d<f;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:a,push:l,unshift:c,finish:u,sort:h}}function X_(){let s=new WeakMap;function e(n,i){const a=s.get(n);let r;return a===void 0?(r=new ff,s.set(n,[r])):i>=a.length?(r=new ff,a.push(r)):r=a[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function K_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new ye};break;case"SpotLight":t={position:new A,direction:new A,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new A,halfWidth:new A,halfHeight:new A};break}return s[e.id]=t,t}}}function j_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Y_=0;function J_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function $_(s){const e=new K_,t=j_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new A,a=new Fe,r=new Fe;function o(c){let h=0,u=0,d=0,f=0,p=0,b=0,g=0,m=0,v=0,y=0,_=0,M=0,w=0,x=0,S=0,C=0;c.sort(J_);for(let N=0,F=c.length;N<F;N++){const U=c[N],L=U.color,O=U.intensity,B=U.distance;let D=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===js?D=U.shadow.map.texture:D=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=L.r*O,u+=L.g*O,d+=L.b*O;else if(U.isSunLight){const K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const G=U.shadow,V=t.get(U);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=D;const de=G.getViewportCount();for(let ge=0;ge<de;ge++)n.sunShadowMatrix[b+ge]=G.getMatrix(ge),n.sunShadowCascade[b+ge]=G._cascadeData[ge];b+=de,p++}n.sun[f]=K,f++}else if(U.isDirectionalLight){const K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const G=U.shadow,V=t.get(U);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.directionalShadow[g]=V,n.directionalShadowMap[g]=D,n.directionalShadowMatrix[g]=U.shadow.matrix,M++}n.directional[g]=K,g++}else if(U.isSpotLight){const K=e.get(U);K.position.setFromMatrixPosition(U.matrixWorld),K.color.copy(L).multiplyScalar(O),K.distance=B,K.coneCos=Math.cos(U.angle),K.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),K.decay=U.decay,n.spot[v]=K;const G=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,G.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[v]=G.matrix,U.castShadow){const V=t.get(U);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=D,x++}v++}else if(U.isRectAreaLight){const K=e.get(U);K.color.copy(L).multiplyScalar(O),K.halfWidth.set(U.width*.5,0,0),K.halfHeight.set(0,U.height*.5,0),n.rectArea[y]=K,y++}else if(U.isPointLight){const K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),K.distance=U.distance,K.decay=U.decay,U.castShadow){const G=U.shadow,V=t.get(U);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=U.shadow.matrix,w++}n.point[m]=K,m++}else if(U.isHemisphereLight){const K=e.get(U);K.skyColor.copy(U.color).multiplyScalar(O),K.groundColor.copy(U.groundColor).multiplyScalar(O),n.hemi[_]=K,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==y||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==M||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=y,n.point.length=m,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=g,R.pointLength=m,R.spotLength=v,R.rectAreaLength=y,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=M,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=S,n.version=Y_++)}function l(c,h){let u=0,d=0,f=0,p=0,b=0,g=0;const m=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const _=c[v];if(_.isSunLight){const M=n.sun[u];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),u++}else if(_.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),d++}else if(_.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const M=n.rectArea[b];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),r.identity(),a.copy(_.matrixWorld),a.premultiply(m),r.extractRotation(a),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),b++}else if(_.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function pf(s){const e=new $_(s),t=[],n=[],i=[];function a(u){h.camera=u,t.length=0,n.length=0,i.length=0}function r(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function Z_(s){let e=new WeakMap;function t(i,a=0){const r=e.get(i);let o;return r===void 0?(o=new pf(s),e.set(i,[o])):a>=r.length?(o=new pf(s),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Q_=`void main() {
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
}`,ty=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],ny=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],mf=new Fe,ur=new A,Pc=new A;function iy(s,e,t){let n=new ka;const i=new Re,a=new Re,r=new Dt,o=new Fg,l=new kg,c={},h=t.maxTextureSize,u={[Ii]:Sn,[Sn]:Ii,[Bt]:Bt},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Q_,fragmentShader:ey}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Nt;p.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new vt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let m=this.type;this.render=function(w,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Km&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);const C=s.getRenderTarget(),R=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Pa),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const U=m!==this.type;U&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=w.length;L<O;L++){const B=w[L],D=B.shadow;if(D===void 0){Xe("WebGLShadowMap:",B,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);const K=D.getFrameExtents();i.multiply(K),a.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/K.x),i.x=a.x*K.x,D.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/K.y),i.y=a.y*K.y,D.mapSize.y=a.y));const G=s.state.buffers.depth.getReversed();if(D.camera._reversedDepth=G,D.map===null||U===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Mr){if(B.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new zn(i.x,i.y,{format:js,type:Dn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),D.map.texture.name=B.name+".shadowMap",D.map.depthTexture=new Ys(i.x,i.y,Cn),D.map.depthTexture.name=B.name+".shadowMapDepth",D.map.depthTexture.format=Qi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=It,D.map.depthTexture.magFilter=It}else B.isPointLight?(D.map=new to(i.x),D.map.depthTexture=new zp(i.x,pi)):(D.map=new zn(i.x,i.y),D.map.depthTexture=new Ys(i.x,i.y,pi)),D.map.depthTexture.name=B.name+".shadowMap",D.map.depthTexture.format=Qi,this.type===Er?(D.map.depthTexture.compareFunction=G?wp:Mp,D.map.depthTexture.minFilter=sn,D.map.depthTexture.magFilter=sn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=It,D.map.depthTexture.magFilter=It);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==i.x||D.map.height!==i.y)&&D.map.setSize(i.x,i.y);const V=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();B.isPointLight!==!0&&D.updateMatrices(B,S);const de=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let ge=0;ge<V;ge++){const ie=D.getCamera(ge);if(B.isPointLight){const j=D.camera,ae=D.matrix,ve=B.distance||j.far;ve!==j.far&&(j.far=ve,j.updateProjectionMatrix()),ur.setFromMatrixPosition(B.matrixWorld),j.position.copy(ur),Pc.copy(j.position),Pc.add(ty[ge]),j.up.copy(ny[ge]),j.lookAt(Pc),j.updateMatrixWorld(),ae.makeTranslation(-ur.x,-ur.y,-ur.z),mf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),D._frustum.setFromProjectionMatrix(mf,j.coordinateSystem,j.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)s.setRenderTarget(D.map,ge),s.clear();else{ge===0&&(s.setRenderTarget(D.map),s.clear());const j=D.getViewport(ge);r.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),F.viewport(r)}n=D.getFrustum(ge),_(x,S,ie,B,de,this.type)}D.isPointLightShadow!==!0&&this.type===Mr&&v(D,S),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(C,R,N)};function v(w,x){const S=e.update(b);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new zn(i.x,i.y,{format:js,type:Dn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(x,null,S,d,b,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(x,null,S,f,b,null)}function y(w,x,S,C){let R=null;const N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const F=R.uuid,U=x.uuid;let L=c[F];L===void 0&&(L={},c[F]=L);let O=L[U];O===void 0&&(O=R.clone(),L[U]=O,x.addEventListener("dispose",M)),R=O}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Mr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=s.properties.get(R);F.light=S}return R}function _(w,x,S,C,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Mr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const L=e.update(w),O=w.material;if(Array.isArray(O)){const B=L.groups;for(let D=0,K=B.length;D<K;D++){const G=B[D],V=O[G.materialIndex];if(V&&V.visible){const de=y(w,V,C,N);w.onBeforeShadow(s,w,x,S,L,de,G),s.renderBufferDirect(S,null,L,de,w,G),w.onAfterShadow(s,w,x,S,L,de,G)}}}else if(O.visible){const B=y(w,O,C,N);w.onBeforeShadow(s,w,x,S,L,B,null),s.renderBufferDirect(S,null,L,B,w,null),w.onAfterShadow(s,w,x,S,L,B,null)}}const U=w.children;for(let L=0,O=U.length;L<O;L++)_(U[L],x,S,C,R,N)}function M(w){w.target.removeEventListener("dispose",M);for(const S in c){const C=c[S],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function sy(s,e){function t(){let I=!1;const J=new Dt;let ce=null;const be=new Dt(0,0,0,0);return{setMask:function(Ee){ce!==Ee&&!I&&(s.colorMask(Ee,Ee,Ee,Ee),ce=Ee)},setLocked:function(Ee){I=Ee},setClear:function(Ee,Pe,tt,he,ct){ct===!0&&(Ee*=he,Pe*=he,tt*=he),J.set(Ee,Pe,tt,he),be.equals(J)===!1&&(s.clearColor(Ee,Pe,tt,he),be.copy(J))},reset:function(){I=!1,ce=null,be.set(-1,0,0,0)}}}function n(){let I=!1,J=!1,ce=null,be=null,Ee=null;return{setReversed:function(Pe){if(J!==Pe){const tt=e.get("EXT_clip_control");Pe?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),J=Pe;const he=Ee;Ee=null,this.setClear(he)}},getReversed:function(){return J},setTest:function(Pe){Pe?me(s.DEPTH_TEST):Ke(s.DEPTH_TEST)},setMask:function(Pe){ce!==Pe&&!I&&(s.depthMask(Pe),ce=Pe)},setFunc:function(Pe){if(J&&(Pe=A0[Pe]),be!==Pe){switch(Pe){case Zc:s.depthFunc(s.NEVER);break;case Qc:s.depthFunc(s.ALWAYS);break;case eh:s.depthFunc(s.LESS);break;case kr:s.depthFunc(s.LEQUAL);break;case th:s.depthFunc(s.EQUAL);break;case nh:s.depthFunc(s.GEQUAL);break;case ih:s.depthFunc(s.GREATER);break;case sh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}be=Pe}},setLocked:function(Pe){I=Pe},setClear:function(Pe){Ee!==Pe&&(Ee=Pe,J&&(Pe=1-Pe),s.clearDepth(Pe))},reset:function(){I=!1,ce=null,be=null,Ee=null,J=!1}}}function i(){let I=!1,J=null,ce=null,be=null,Ee=null,Pe=null,tt=null,he=null,ct=null;return{setTest:function(qe){I||(qe?me(s.STENCIL_TEST):Ke(s.STENCIL_TEST))},setMask:function(qe){J!==qe&&!I&&(s.stencilMask(qe),J=qe)},setFunc:function(qe,Ce,ht){(ce!==qe||be!==Ce||Ee!==ht)&&(s.stencilFunc(qe,Ce,ht),ce=qe,be=Ce,Ee=ht)},setOp:function(qe,Ce,ht){(Pe!==qe||tt!==Ce||he!==ht)&&(s.stencilOp(qe,Ce,ht),Pe=qe,tt=Ce,he=ht)},setLocked:function(qe){I=qe},setClear:function(qe){ct!==qe&&(s.clearStencil(qe),ct=qe)},reset:function(){I=!1,J=null,ce=null,be=null,Ee=null,Pe=null,tt=null,he=null,ct=null}}}const a=new t,r=new n,o=new i;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,p=[],b=null,g=!1,m=null,v=null,y=null,_=null,M=null,w=null,x=null,S=new ye(0,0,0),C=0,R=!1,N=null,F=null,U=null,L=null,O=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,K=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=K>=2);let V=null,de={};const ge=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),j=new Dt().fromArray(ge),ae=new Dt().fromArray(ie);function ve(I,J,ce,be){const Ee=new Uint8Array(4),Pe=s.createTexture();s.bindTexture(I,Pe),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let tt=0;tt<ce;tt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,be,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(J+tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return Pe}const Ae={};Ae[s.TEXTURE_2D]=ve(s.TEXTURE_2D,s.TEXTURE_2D,1),Ae[s.TEXTURE_CUBE_MAP]=ve(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[s.TEXTURE_2D_ARRAY]=ve(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ae[s.TEXTURE_3D]=ve(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),me(s.DEPTH_TEST),r.setFunc(kr),se(!1),Ue(Ku),me(s.CULL_FACE),fe(Pa);function me(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Ke(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Mt(I,J){return I===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===J&&d[s.READ_FRAMEBUFFER]===J?!1:(s.bindFramebuffer(s.FRAMEBUFFER,J),d[s.DRAW_FRAMEBUFFER]=J,d[s.READ_FRAMEBUFFER]=J,!0):d[I]===J?!1:(s.bindFramebuffer(I,J),d[I]=J,!0)}function ze(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),d[I]||null}function te(I,J){let ce=p,be=!1;if(I){ce=f.get(J),ce===void 0&&(ce=[],f.set(J,ce));const Ee=I.textures;if(ce.length!==Ee.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let Pe=0,tt=Ee.length;Pe<tt;Pe++)ce[Pe]=s.COLOR_ATTACHMENT0+Pe;ce.length=Ee.length,be=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,be=!0);be&&s.drawBuffers(ce)}function oe(I){return b!==I?(s.useProgram(I),b=I,!0):!1}const H={[Sa]:s.FUNC_ADD,[jm]:s.FUNC_SUBTRACT,[Ym]:s.FUNC_REVERSE_SUBTRACT};H[Jm]=s.MIN,H[$m]=s.MAX;const Q={[np]:s.ZERO,[Zo]:s.ONE,[Zm]:s.SRC_COLOR,[ip]:s.SRC_ALPHA,[s0]:s.SRC_ALPHA_SATURATE,[n0]:s.DST_COLOR,[e0]:s.DST_ALPHA,[Qm]:s.ONE_MINUS_SRC_COLOR,[sp]:s.ONE_MINUS_SRC_ALPHA,[i0]:s.ONE_MINUS_DST_COLOR,[t0]:s.ONE_MINUS_DST_ALPHA,[a0]:s.CONSTANT_COLOR,[r0]:s.ONE_MINUS_CONSTANT_COLOR,[o0]:s.CONSTANT_ALPHA,[l0]:s.ONE_MINUS_CONSTANT_ALPHA};function fe(I,J,ce,be,Ee,Pe,tt,he,ct,qe){if(I===Pa){g===!0&&(Ke(s.BLEND),g=!1);return}if(g===!1&&(me(s.BLEND),g=!0),I!==tp){if(I!==m||qe!==R){if((v!==Sa||M!==Sa)&&(s.blendEquation(s.FUNC_ADD),v=Sa,M=Sa),qe)switch(I){case Ar:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ul:s.blendFunc(s.ONE,s.ONE);break;case ju:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $c:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:it("WebGLState: Invalid blending: ",I);break}else switch(I){case Ar:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ul:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ju:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",I);break}y=null,_=null,w=null,x=null,S.set(0,0,0),C=0,m=I,R=qe}return}Ee=Ee||J,Pe=Pe||ce,tt=tt||be,(J!==v||Ee!==M)&&(s.blendEquationSeparate(H[J],H[Ee]),v=J,M=Ee),(ce!==y||be!==_||Pe!==w||tt!==x)&&(s.blendFuncSeparate(Q[ce],Q[be],Q[Pe],Q[tt]),y=ce,_=be,w=Pe,x=tt),(he.equals(S)===!1||ct!==C)&&(s.blendColor(he.r,he.g,he.b,ct),S.copy(he),C=ct),m=I,R=!1}function ue(I,J){I.side===Bt?Ke(s.CULL_FACE):me(s.CULL_FACE);let ce=I.side===Sn;J&&(ce=!ce),se(ce),I.blending===Ar&&I.transparent===!1?fe(Pa):fe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);const be=I.stencilWrite;o.setTest(be),be&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Oe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?me(s.SAMPLE_ALPHA_TO_COVERAGE):Ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function se(I){N!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),N=I)}function Ue(I){I!==qm?(me(s.CULL_FACE),I!==F&&(I===Ku?s.cullFace(s.BACK):I===Xm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ke(s.CULL_FACE),F=I}function pe(I){I!==U&&(D&&s.lineWidth(I),U=I)}function Oe(I,J,ce){I?(me(s.POLYGON_OFFSET_FILL),(L!==J||O!==ce)&&(L=J,O=ce,r.getReversed()&&(J=-J,ce=-ce),s.polygonOffset(J,ce))):Ke(s.POLYGON_OFFSET_FILL)}function at(I){I?me(s.SCISSOR_TEST):Ke(s.SCISSOR_TEST)}function Qe(I){I===void 0&&(I=s.TEXTURE0+B-1),V!==I&&(s.activeTexture(I),V=I)}function k(I,J,ce){ce===void 0&&(V===null?ce=s.TEXTURE0+B-1:ce=V);let be=de[ce];be===void 0&&(be={type:void 0,texture:void 0},de[ce]=be),(be.type!==I||be.texture!==J)&&(V!==ce&&(s.activeTexture(ce),V=ce),s.bindTexture(I,J||Ae[I]),be.type=I,be.texture=J)}function Gt(){const I=de[V];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Pt(){try{s.compressedTexImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function bt(){try{s.compressedTexImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function xe(){try{s.texSubImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function Vt(){try{s.texSubImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function He(){try{s.compressedTexSubImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function et(){try{s.compressedTexSubImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function P(){try{s.texStorage2D(...arguments)}catch(I){it("WebGLState:",I)}}function T(){try{s.texStorage3D(...arguments)}catch(I){it("WebGLState:",I)}}function W(){try{s.texImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function le(){try{s.texImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function ee(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function _e(I,J){u[I]!==J&&(s.pixelStorei(I,J),u[I]=J)}function we(I){j.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function $(I){ae.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),ae.copy(I))}function Z(I,J){let ce=c.get(J);ce===void 0&&(ce=new WeakMap,c.set(J,ce));let be=ce.get(I);be===void 0&&(be=s.getUniformBlockIndex(J,I.name),s.uniformBlockBinding(J,be,be),ce.set(I,be))}function Me(I,J,ce){const Ee=c.get(J).get(I);l[Ee]!==ce&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ee,ce),l[Ee]=ce)}function ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,de={},d={},l={},f=new WeakMap,p=[],b=null,g=!1,m=null,v=null,y=null,_=null,M=null,w=null,x=null,S=new ye(0,0,0),C=0,R=!1,N=null,F=null,U=null,L=null,O=null,j.set(0,0,s.canvas.width,s.canvas.height),ae.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:me,disable:Ke,bindFramebuffer:Mt,getBoundFramebuffer:ze,drawBuffers:te,useProgram:oe,setBlending:fe,setMaterial:ue,setFlipSided:se,setCullFace:Ue,setLineWidth:pe,setPolygonOffset:Oe,setScissorTest:at,activeTexture:Qe,bindTexture:k,unbindTexture:Gt,compressedTexImage2D:Pt,compressedTexImage3D:bt,texImage2D:W,texImage3D:le,pixelStorei:_e,getParameter:ee,updateUBOMapping:Z,uniformBlockBinding:Me,texStorage2D:P,texStorage3D:T,texSubImage2D:xe,texSubImage3D:Vt,compressedTexSubImage2D:He,compressedTexSubImage3D:et,scissor:we,viewport:$,reset:ke}}function ay(s,e,t,n,i,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,b=new FinalizationRegistry(P=>p.delete(P));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return g?new OffscreenCanvas(P,T):Hr("canvas")}function v(P,T,W){let le=1;const ee=et(P);if((ee.width>W||ee.height>W)&&(le=W/Math.max(ee.width,ee.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const _e=Math.floor(le*ee.width),we=Math.floor(le*ee.height);d===void 0&&(d=m(_e,we));const $=T?m(_e,we):d;return $.width=_e,$.height=we,$.getContext("2d").drawImage(P,0,0,_e,we),Xe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+_e+"x"+we+")."),$}else return"data"in P&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function y(P){return P.type===Cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(P,T,W,le,ee,_e=!1){if(P!==null){if(s[P]!==void 0)return s[P];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let we;le&&(we=e.get("EXT_texture_norm16"),we||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=T;if(T===s.RED&&(W===s.FLOAT&&($=s.R32F),W===s.HALF_FLOAT&&($=s.R16F),W===s.UNSIGNED_BYTE&&($=s.R8),W===s.UNSIGNED_SHORT&&we&&($=we.R16_EXT),W===s.SHORT&&we&&($=we.R16_SNORM_EXT)),T===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&($=s.R8UI),W===s.UNSIGNED_SHORT&&($=s.R16UI),W===s.UNSIGNED_INT&&($=s.R32UI),W===s.BYTE&&($=s.R8I),W===s.SHORT&&($=s.R16I),W===s.INT&&($=s.R32I)),T===s.RG&&(W===s.FLOAT&&($=s.RG32F),W===s.HALF_FLOAT&&($=s.RG16F),W===s.UNSIGNED_BYTE&&($=s.RG8),W===s.UNSIGNED_SHORT&&we&&($=we.RG16_EXT),W===s.SHORT&&we&&($=we.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&($=s.RG8UI),W===s.UNSIGNED_SHORT&&($=s.RG16UI),W===s.UNSIGNED_INT&&($=s.RG32UI),W===s.BYTE&&($=s.RG8I),W===s.SHORT&&($=s.RG16I),W===s.INT&&($=s.RG32I)),T===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&($=s.RGB8UI),W===s.UNSIGNED_SHORT&&($=s.RGB16UI),W===s.UNSIGNED_INT&&($=s.RGB32UI),W===s.BYTE&&($=s.RGB8I),W===s.SHORT&&($=s.RGB16I),W===s.INT&&($=s.RGB32I)),T===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&($=s.RGBA8UI),W===s.UNSIGNED_SHORT&&($=s.RGBA16UI),W===s.UNSIGNED_INT&&($=s.RGBA32UI),W===s.BYTE&&($=s.RGBA8I),W===s.SHORT&&($=s.RGBA16I),W===s.INT&&($=s.RGBA32I)),T===s.RGB&&(W===s.UNSIGNED_SHORT&&we&&($=we.RGB16_EXT),W===s.SHORT&&we&&($=we.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),T===s.RGBA){const Z=_e?ml:mt.getTransfer(ee);W===s.FLOAT&&($=s.RGBA32F),W===s.HALF_FLOAT&&($=s.RGBA16F),W===s.UNSIGNED_BYTE&&($=Z===Ct?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&we&&($=we.RGBA16_EXT),W===s.SHORT&&we&&($=we.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(P,T){let W;return P?T===null||T===pi||T===Ua?W=s.DEPTH24_STENCIL8:T===Cn?W=s.DEPTH32F_STENCIL8:T===zr&&(W=s.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===pi||T===Ua?W=s.DEPTH_COMPONENT24:T===Cn?W=s.DEPTH_COMPONENT32F:T===zr&&(W=s.DEPTH_COMPONENT16),W}function S(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==It&&P.minFilter!==sn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){const T=new WeakRef(P);n.get(P).__ref=T,p.add(T),b.register(P,T,T)}function R(P){const T=n.get(P).__ref;T!==void 0&&(p.delete(T),b.unregister(T))}function N(P){U(P.target)}function F(P){L(P.target)}function U(P){P.removeEventListener("dispose",N),R(P),B(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function L(P){P.removeEventListener("dispose",F),R(P),K(P)}function O(){for(const P of p){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):U(T))}p.clear(),u.clear()}function B(P){const T=n.get(P);if(T.__webglInit===void 0)return;const W=P.source,le=f.get(W);if(le){const ee=le[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&D(P),Object.keys(le).length===0&&f.delete(W)}n.remove(P)}function D(P){const T=n.get(P);s.deleteTexture(T.__webglTexture);const W=P.source,le=f.get(W);delete le[T.__cacheKey],r.memory.textures--}function K(P){const T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const W=P.depthTexture;if(W&&W.renderTarget===P&&U(W),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let _e=0;_e<T.__webglFramebuffer[ee].length;_e++)s.deleteFramebuffer(T.__webglFramebuffer[ee][_e]);else s.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)s.deleteFramebuffer(T.__webglFramebuffer[ee]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const le=P.textures;for(let ee=0,_e=le.length;ee<_e;ee++){const we=n.get(le[ee]);we.__webglTexture&&(s.deleteTexture(we.__webglTexture),r.memory.textures--),n.remove(le[ee])}n.remove(P)}let G=0;function V(){G=0}function de(){return G}function ge(P){G=P}function ie(){const P=G;return P>=i.maxTextures&&Xe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,P}function j(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ae(P,T){const W=n.get(P);if(P.isVideoTexture&&Vt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){const le=P.image;if(le===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(W,P,T);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+T)}function ve(P,T){const W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){fe(W,P,T);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+T)}function Ae(P,T){const W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){fe(W,P,T);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+T)}function me(P,T){const W=n.get(P);if(P.version>0&&W.__version!==P.version){ue(W,P,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+T)}const Ke={[ys]:s.REPEAT,[Li]:s.CLAMP_TO_EDGE,[dl]:s.MIRRORED_REPEAT},Mt={[It]:s.NEAREST,[tl]:s.NEAREST_MIPMAP_NEAREST,[ah]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[pp]:s.LINEAR_MIPMAP_NEAREST,[Qn]:s.LINEAR_MIPMAP_LINEAR},ze={[v0]:s.NEVER,[Sp]:s.ALWAYS,[b0]:s.LESS,[Mp]:s.LEQUAL,[x0]:s.EQUAL,[wp]:s.GEQUAL,[_0]:s.GREATER,[y0]:s.NOTEQUAL};function te(P,T){let W=T.magFilter,le=T.minFilter;if(T.type===Cn&&T.format!==Qi&&T.format!==qi&&e.has("OES_texture_float_linear")===!1&&((W!==It||le!==It&&le!==tl)&&di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=It,le=le!==It&&le!==sn&&T.mipmaps.length>0?tl:It),s.texParameteri(P,s.TEXTURE_WRAP_S,Ke[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Ke[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Ke[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Mt[W]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Mt[le]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ze[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===It||T.minFilter!==ah&&T.minFilter!==Qn||T.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function oe(P,T){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",N),C(T));const le=T.source;let ee=f.get(le);ee===void 0&&(ee={},f.set(le,ee));const _e=j(T);if(_e!==P.__cacheKey){ee[_e]===void 0&&(ee[_e]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,W=!0),ee[_e].usedTimes++;const we=ee[P.__cacheKey];we!==void 0&&(ee[P.__cacheKey].usedTimes--,we.usedTimes===0&&D(T)),P.__cacheKey=_e,P.__webglTexture=ee[_e].texture}return W}function H(P,T,W){return Math.floor(Math.floor(P/W)/T)}function Q(P,T,W,le){const _e=P.updateRanges;if(_e.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,W,le,T.data);else{_e.sort((ke,I)=>ke.start-I.start);let we=0;for(let ke=1;ke<_e.length;ke++){const I=_e[we],J=_e[ke],ce=I.start+I.count,be=H(J.start,T.width,4),Ee=H(I.start,T.width,4);J.start<=ce+1&&be===Ee&&H(J.start+J.count-1,T.width,4)===be?I.count=Math.max(I.count,J.start+J.count-I.start):(++we,_e[we]=J)}_e.length=we+1;const $=t.getParameter(s.UNPACK_ROW_LENGTH),Z=t.getParameter(s.UNPACK_SKIP_PIXELS),Me=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let ke=0,I=_e.length;ke<I;ke++){const J=_e[ke],ce=Math.floor(J.start/4),be=Math.ceil(J.count/4),Ee=ce%T.width,Pe=Math.floor(ce/T.width),tt=be,he=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(s.TEXTURE_2D,0,Ee,Pe,tt,he,W,le,T.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,$),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(s.UNPACK_SKIP_ROWS,Me)}}function fe(P,T,W){let le=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=s.TEXTURE_3D);const ee=oe(P,T),_e=T.source;t.bindTexture(le,P.__webglTexture,s.TEXTURE0+W);const we=n.get(_e);if(_e.version!==we.__version||ee===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const he=mt.getPrimaries(mt.workingColorSpace),ct=T.colorSpace===ps?null:mt.getPrimaries(T.colorSpace),qe=T.colorSpace===ps||he===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let Z=v(T.image,!1,i.maxTextureSize);Z=He(T,Z);const Me=a.convert(T.format,T.colorSpace),ke=a.convert(T.type);let I=w(T.internalFormat,Me,ke,T.normalized,T.colorSpace,T.isVideoTexture);te(le,T);let J;const ce=T.mipmaps,be=T.isVideoTexture!==!0,Ee=we.__version===void 0||ee===!0,Pe=_e.dataReady,tt=S(T,Z);if(T.isDepthTexture)I=x(T.format===qi,T.type),Ee&&(be?t.texStorage2D(s.TEXTURE_2D,1,I,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,I,Z.width,Z.height,0,Me,ke,null));else if(T.isDataTexture)if(ce.length>0){be&&Ee&&t.texStorage2D(s.TEXTURE_2D,tt,I,ce[0].width,ce[0].height);for(let he=0,ct=ce.length;he<ct;he++)J=ce[he],be?Pe&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,J.width,J.height,Me,ke,J.data):t.texImage2D(s.TEXTURE_2D,he,I,J.width,J.height,0,Me,ke,J.data);T.generateMipmaps=!1}else be?(Ee&&t.texStorage2D(s.TEXTURE_2D,tt,I,Z.width,Z.height),Pe&&Q(T,Z,Me,ke)):t.texImage2D(s.TEXTURE_2D,0,I,Z.width,Z.height,0,Me,ke,Z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){be&&Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,tt,I,ce[0].width,ce[0].height,Z.depth);for(let he=0,ct=ce.length;he<ct;he++)if(J=ce[he],T.format!==kn)if(Me!==null)if(be){if(Pe)if(T.layerUpdates.size>0){const qe=Kd(J.width,J.height,T.format,T.type);for(const Ce of T.layerUpdates){const ht=J.data.subarray(Ce*qe/J.data.BYTES_PER_ELEMENT,(Ce+1)*qe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,Ce,J.width,J.height,1,Me,ht)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,Z.depth,Me,J.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,I,J.width,J.height,Z.depth,0,J.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Pe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,Z.depth,Me,ke,J.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,I,J.width,J.height,Z.depth,0,Me,ke,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{be&&Ee&&t.texStorage2D(s.TEXTURE_2D,tt,I,ce[0].width,ce[0].height);for(let he=0,ct=ce.length;he<ct;he++)J=ce[he],T.format!==kn?Me!==null?be?Pe&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,J.width,J.height,Me,J.data):t.compressedTexImage2D(s.TEXTURE_2D,he,I,J.width,J.height,0,J.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Pe&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,J.width,J.height,Me,ke,J.data):t.texImage2D(s.TEXTURE_2D,he,I,J.width,J.height,0,Me,ke,J.data)}else if(T.isDataArrayTexture)if(be){if(Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,tt,I,Z.width,Z.height,Z.depth),Pe)if(T.layerUpdates.size>0){const he=Kd(Z.width,Z.height,T.format,T.type);for(const ct of T.layerUpdates){const qe=Z.data.subarray(ct*he/Z.data.BYTES_PER_ELEMENT,(ct+1)*he/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ct,Z.width,Z.height,1,Me,ke,qe)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,Me,ke,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,Me,ke,Z.data);else if(T.isData3DTexture)be?(Ee&&t.texStorage3D(s.TEXTURE_3D,tt,I,Z.width,Z.height,Z.depth),Pe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,Me,ke,Z.data)):t.texImage3D(s.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,Me,ke,Z.data);else if(T.isFramebufferTexture){if(Ee)if(be)t.texStorage2D(s.TEXTURE_2D,tt,I,Z.width,Z.height);else{let he=Z.width,ct=Z.height;for(let qe=0;qe<tt;qe++)t.texImage2D(s.TEXTURE_2D,qe,I,he,ct,0,Me,ke,null),he>>=1,ct>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const he=s.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==he){he.appendChild(Z),u.add(T),he.onpaint=ht=>{const Jt=ht.changedElements;for(const ei of u)Jt.includes(ei.image)&&(ei.needsUpdate=!0)},he.requestPaint();return}let ct;try{ct=he.getElementImageDefaultSize(Z)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;he.requestPaint();return}const qe=Math.ceil(ct.width),Ce=Math.ceil(ct.height);if(qe===0||Ce===0)return;(Ee||P.__width!==qe||P.__height!==Ce)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,qe,Ce,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=qe,P.__height=Ce),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Z,{width:qe,height:Ce}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ce.length>0){if(be&&Ee){const he=et(ce[0]);t.texStorage2D(s.TEXTURE_2D,tt,I,he.width,he.height)}for(let he=0,ct=ce.length;he<ct;he++)J=ce[he],be?Pe&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Me,ke,J):t.texImage2D(s.TEXTURE_2D,he,I,Me,ke,J);T.generateMipmaps=!1}else if(be){if(Ee){const he=et(Z);t.texStorage2D(s.TEXTURE_2D,tt,I,he.width,he.height)}Pe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,ke,Z)}else t.texImage2D(s.TEXTURE_2D,0,I,Me,ke,Z);y(T)&&T.mipmapsAutoUpdate===!0&&_(le),we.__version=_e.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ue(P,T,W){if(T.image.length!==6)return;const le=oe(P,T),ee=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+W);const _e=n.get(ee);if(ee.version!==_e.__version||le===!0){t.activeTexture(s.TEXTURE0+W);const we=mt.getPrimaries(mt.workingColorSpace),$=T.colorSpace===ps?null:mt.getPrimaries(T.colorSpace),Z=T.colorSpace===ps||we===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const Me=T.isCompressedTexture||T.image[0].isCompressedTexture,ke=T.image[0]&&T.image[0].isDataTexture,I=[];for(let Ce=0;Ce<6;Ce++)!Me&&!ke?I[Ce]=v(T.image[Ce],!0,i.maxCubemapSize):I[Ce]=ke?T.image[Ce].image:T.image[Ce],I[Ce]=He(T,I[Ce]);const J=I[0],ce=a.convert(T.format,T.colorSpace),be=a.convert(T.type);let Ee=w(T.internalFormat,ce,be,T.normalized,T.colorSpace);const Pe=T.isVideoTexture!==!0,tt=_e.__version===void 0||le===!0,he=ee.dataReady;let ct=S(T,J);te(s.TEXTURE_CUBE_MAP,T);let qe;if(T.isDepthTexture){if(Ee=x(T.format===qi,T.type),tt)if(Pe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ee,J.width,J.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ee,J.width,J.height,0,ce,be,null)}else if(Me){Pe&&tt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Ee,J.width,J.height);for(let Ce=0;Ce<6;Ce++){qe=I[Ce].mipmaps;for(let ht=0;ht<qe.length;ht++){const Jt=qe[ht];T.format!==kn?ce!==null?Pe?he&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht,0,0,Jt.width,Jt.height,ce,Jt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht,Ee,Jt.width,Jt.height,0,Jt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht,0,0,Jt.width,Jt.height,ce,be,Jt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht,Ee,Jt.width,Jt.height,0,ce,be,Jt.data)}}}else{if(qe=T.mipmaps,Pe&&tt){qe.length>0&&ct++;const Ce=et(I[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Ee,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(ke){Pe?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,I[Ce].width,I[Ce].height,ce,be,I[Ce].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ee,I[Ce].width,I[Ce].height,0,ce,be,I[Ce].data);for(let ht=0;ht<qe.length;ht++){const ei=qe[ht].image[Ce].image;Pe?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht+1,0,0,ei.width,ei.height,ce,be,ei.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht+1,Ee,ei.width,ei.height,0,ce,be,ei.data)}}else{Pe?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ce,be,I[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ee,ce,be,I[Ce]);for(let ht=0;ht<qe.length;ht++){const Jt=qe[ht];Pe?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht+1,0,0,ce,be,Jt.image[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht+1,Ee,ce,be,Jt.image[Ce])}}}y(T)&&T.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),_e.__version=ee.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function se(P,T,W,le,ee,_e){const we=a.convert(W.format,W.colorSpace),$=a.convert(W.type),Z=w(W.internalFormat,we,$,W.normalized,W.colorSpace),Me=n.get(T),ke=n.get(W);if(ke.__renderTarget=T,!Me.__hasExternalTextures){const I=Math.max(1,T.width>>_e),J=Math.max(1,T.height>>_e);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,_e,Z,I,J,T.depth,0,we,$,null):t.texImage2D(ee,_e,Z,I,J,0,we,$,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),xe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,ee,ke.__webglTexture,0,bt(T)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,ee,ke.__webglTexture,_e),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(P,T,W){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const le=T.depthTexture,ee=le&&le.isDepthTexture?le.type:null,_e=x(T.stencilBuffer,ee),we=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xe(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,bt(T),_e,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,bt(T),_e,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,_e,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,we,s.RENDERBUFFER,P)}else{const le=T.textures;for(let ee=0;ee<le.length;ee++){const _e=le[ee],we=a.convert(_e.format,_e.colorSpace),$=a.convert(_e.type),Z=w(_e.internalFormat,we,$,_e.normalized,_e.colorSpace);xe(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,bt(T),Z,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,bt(T),Z,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Z,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function pe(P,T,W){const le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=n.get(T.depthTexture);ee.__renderTarget=T;const _e=le?T.depthTexture.image[0]:T.depthTexture.image;(!ee.__webglTexture||_e.width!==T.width||_e.height!==T.height)&&(_e.width=T.width,_e.height=T.height,T.depthTexture.needsUpdate=!0),le?me(T.depthTexture,0):ae(T.depthTexture,0);const we=ee.__webglTexture,$=bt(T),Z=le?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,Me=T.depthTexture.format===qi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Qi)xe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,Z,we,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,Me,Z,we,0);else if(T.depthTexture.format===qi)xe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,Z,we,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,Me,Z,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(P){const T=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const le=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){const ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",ee)};le.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=le}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let le=0;le<6;le++)pe(T.__webglFramebuffer[le],P,le);else P.texture.mipmaps.length>0?pe(T.__webglFramebuffer[0],P,0):pe(T.__webglFramebuffer,P,0);else if(W){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=s.createRenderbuffer(),Ue(T.__webglDepthbuffer[le],P,!1);else{const ee=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,_e)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ue(T.__webglDepthbuffer,P,!1);else{const ee=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,_e)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function at(P,T,W){const le=n.get(P);T!==void 0&&se(le.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Oe(P)}function Qe(P){const T=P.texture,W=n.get(P),le=n.get(T);P.addEventListener("dispose",F),C(P);const ee=P.textures,_e=P.isWebGLCubeRenderTarget===!0,we=ee.length>1;if(we||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=T.version,r.memory.textures++),_e){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(T.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let Z=0;Z<T.mipmaps.length;Z++)W.__webglFramebuffer[$][Z]=s.createFramebuffer()}else W.__webglFramebuffer[$]=s.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<T.mipmaps.length;$++)W.__webglFramebuffer[$]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(we)for(let $=0,Z=ee.length;$<Z;$++){const Me=n.get(ee[$]);Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture(),r.memory.textures++)}if(P.samples>0&&xe(P)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<ee.length;$++){const Z=ee[$];W.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[$]);const Me=a.convert(Z.format,Z.colorSpace),ke=a.convert(Z.type),I=w(Z.internalFormat,Me,ke,Z.normalized,Z.colorSpace,P.isXRRenderTarget===!0),J=bt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,I,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,W.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Ue(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_e){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),te(s.TEXTURE_CUBE_MAP,T);for(let $=0;$<6;$++)if(T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)se(W.__webglFramebuffer[$][Z],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else se(W.__webglFramebuffer[$],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);y(T)?_(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(we){for(let $=0,Z=ee.length;$<Z;$++){const Me=ee[$],ke=n.get(Me);let I=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(I=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(I,ke.__webglTexture),te(I,Me),se(W.__webglFramebuffer,P,Me,s.COLOR_ATTACHMENT0+$,I,0),y(Me)&&_(I)}t.unbindTexture()}else{let $=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&($=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($,le.__webglTexture),te($,T),T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)se(W.__webglFramebuffer[Z],P,T,s.COLOR_ATTACHMENT0,$,Z);else se(W.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,$,0);y(T)?_($):T.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Oe(P)}function k(P){const T=P.textures;for(let W=0,le=T.length;W<le;W++){const ee=T[W];if(y(ee)&&ee.mipmapsAutoUpdate===!0){const _e=M(P),we=n.get(ee).__webglTexture;t.bindTexture(_e,we),_(_e),t.unbindTexture()}}}const Gt=[];function Pt(P){if(P.samples>0){if(xe(P)===!1){const T=P.textures,W=P.width,le=P.height;let ee=s.COLOR_BUFFER_BIT;const _e=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=n.get(P),$=T.length>1;if($)for(let Me=0;Me<T.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Me=0;Me<T.length;Me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,we.__webglColorRenderbuffer[Me]);const ke=n.get(T[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ke,0)}s.blitFramebuffer(0,0,W,le,0,0,W,le,ee,s.NEAREST),l===!0&&(Gt.length=0,Gt.push(s.COLOR_ATTACHMENT0+Me),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Gt.push(_e),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let Me=0;Me<T.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,we.__webglColorRenderbuffer[Me]);const ke=n.get(T[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function bt(P){return Math.min(i.maxSamples,P.samples)}function xe(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Vt(P){const T=r.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function He(P,T){const W=P.colorSpace,le=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==On&&W!==ps&&(mt.getTransfer(W)===Ct?(le!==kn||ee!==qn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",W)),T}function et(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=V,this.getTextureUnits=de,this.setTextureUnits=ge,this.setTexture2D=ae,this.setTexture2DArray=ve,this.setTexture3D=Ae,this.setTextureCube=me,this.rebindTextures=at,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=xe,this.dispose=O}function ry(s,e){function t(n,i=ps){let a;const r=mt.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===su)return s.UNSIGNED_SHORT_4_4_4_4;if(n===au)return s.UNSIGNED_SHORT_5_5_5_1;if(n===vp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===bp)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===mp)return s.BYTE;if(n===gp)return s.SHORT;if(n===zr)return s.UNSIGNED_SHORT;if(n===iu)return s.INT;if(n===pi)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===Dn)return s.HALF_FLOAT;if(n===xp)return s.ALPHA;if(n===_p)return s.RGB;if(n===kn)return s.RGBA;if(n===Qi)return s.DEPTH_COMPONENT;if(n===qi)return s.DEPTH_STENCIL;if(n===ru)return s.RED;if(n===ou)return s.RED_INTEGER;if(n===js)return s.RG;if(n===lu)return s.RG_INTEGER;if(n===cu)return s.RGBA_INTEGER;if(n===nl||n===il||n===sl||n===al)if(r===Ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===nl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===il)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===al)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===nl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===il)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===al)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rh||n===oh||n===lh||n===ch)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===rh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ch)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hh||n===uh||n===dh||n===fh||n===ph||n===fl||n===mh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===hh||n===uh)return r===Ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===dh)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===fh)return a.COMPRESSED_R11_EAC;if(n===ph)return a.COMPRESSED_SIGNED_R11_EAC;if(n===fl)return a.COMPRESSED_RG11_EAC;if(n===mh)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gh||n===vh||n===bh||n===xh||n===_h||n===yh||n===Mh||n===wh||n===Sh||n===Th||n===Eh||n===Ah||n===Rh||n===Ph)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===gh)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vh)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bh)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xh)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_h)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yh)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mh)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wh)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sh)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Th)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eh)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ah)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rh)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ph)return r===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ch||n===Lh||n===Dh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Ch)return r===Ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ih||n===Nh||n===pl||n===Uh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ih)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Nh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ua?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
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

}`;class cy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Op(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ft({vertexShader:oy,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hy extends na{constructor(e,t){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const b=typeof XRWebGLBinding<"u",g=new cy,m={},v=t.getContextAttributes();let y=null,_=null;const M=[],w=[],x=new Re;let S=null,C=null;const R=new wn;R.viewport=new Dt;const N=new wn;N.viewport=new Dt;const F=[R,N],U=new rv;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ae=M[j];return ae===void 0&&(ae=new ac,M[j]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(j){let ae=M[j];return ae===void 0&&(ae=new ac,M[j]=ae),ae.getGripSpace()},this.getHand=function(j){let ae=M[j];return ae===void 0&&(ae=new ac,M[j]=ae),ae.getHandSpace()};function B(j){const ae=w.indexOf(j.inputSource);if(ae===-1)return;const ve=M[ae];ve!==void 0&&(ve.update(j.inputSource,j.frame,c||r),ve.dispatchEvent({type:j.type,data:j.inputSource}))}function D(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",K);for(let j=0;j<M.length;j++){const ae=w[j];ae!==null&&(w[j]=null,M[j].disconnect(ae))}L=null,O=null,g.reset();for(const j in m)delete m[j];if(e.setRenderTarget(y),f=null,d=null,u=null,i=null,_=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),C!==null){const j=C.camera;j.fov=C.fov,j.zoom=C.zoom,j.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",D),i.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ae=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?qi:Qi,Ae=v.stencil?Ua:pi);const Ke={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Ke),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new zn(d.textureWidth,d.textureHeight,{format:kn,type:qn,depthTexture:new Ys(d.textureWidth,d.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new zn(f.framebufferWidth,f.framebufferHeight,{format:kn,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(j){for(let ae=0;ae<j.removed.length;ae++){const ve=j.removed[ae],Ae=w.indexOf(ve);Ae>=0&&(w[Ae]=null,M[Ae].disconnect(ve))}for(let ae=0;ae<j.added.length;ae++){const ve=j.added[ae];let Ae=w.indexOf(ve);if(Ae===-1){for(let Ke=0;Ke<M.length;Ke++)if(Ke>=w.length){w.push(ve),Ae=Ke;break}else if(w[Ke]===null){w[Ke]=ve,Ae=Ke;break}if(Ae===-1)break}const me=M[Ae];me&&me.connect(ve)}}function G(j,ae){ae===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ae.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ae=j.near,ve=j.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),U.near=N.near=R.near=ae,U.far=N.far=R.far=ve,(L!==U.near||O!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,O=U.far),U.layers.mask=j.layers.mask|6,R.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;const Ae=j.parent,me=U.cameras;G(U,Ae);for(let Ke=0;Ke<me.length;Ke++)G(me[Ke],Ae);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&j.isPerspectiveCamera&&(C={camera:j,fov:j.fov,zoom:j.zoom}),V(j,U,Ae)};function V(j,ae,ve){ve===null?j.matrix.copy(ae.matrixWorld):(j.matrix.copy(ve.matrixWorld),j.matrix.invert(),j.matrix.multiply(ae.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ae.projectionMatrix),j.projectionMatrixInverse.copy(ae.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Fa*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(j){return m[j]};let de=null;function ge(j,ae){if(h=ae.getViewerPose(c||r),p=ae,h!==null){const ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ae=!1;ve.length!==U.cameras.length&&(U.cameras.length=0,Ae=!0);for(let ze=0;ze<ve.length;ze++){const te=ve[ze];let oe=null;if(f!==null)oe=f.getViewport(te);else{const Q=u.getViewSubImage(d,te);oe=Q.viewport,ze===0&&(e.setRenderTargetTextures(_,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(_))}let H=F[ze];H===void 0&&(H=new wn,H.layers.enable(ze),H.viewport=new Dt,F[ze]=H),H.matrix.fromArray(te.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(te.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(oe.x,oe.y,oe.width,oe.height),ze===0&&(U.matrix.copy(H.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ae===!0&&U.cameras.push(H)}const me=i.enabledFeatures;if(me&&me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){u=n.getBinding();const ze=u.getDepthInformation(ve[0]);ze&&ze.isValid&&ze.texture&&g.init(ze,i.renderState)}if(me&&me.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let ze=0;ze<ve.length;ze++){const te=ve[ze].camera;if(te){let oe=m[te];oe||(oe=new Op,m[te]=oe);const H=u.getCameraImage(te);oe.sourceTexture=H}}}}for(let ve=0;ve<M.length;ve++){const Ae=w[ve],me=M[ve];Ae!==null&&me!==void 0&&me.update(Ae,ae,c||r)}de&&de(j,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),p=null}const ie=new jp;ie.setAnimationLoop(ge),this.setAnimationLoop=function(j){de=j},this.dispose=function(){}}}const uy=new Fe,am=new rt;am.set(-1,0,0,0,1,0,0,0,1);function dy(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Hp(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),u(g,m)):m.isMeshPhongMaterial?(a(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),b(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=e.get(m),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(am),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){const v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fy(s,e,t,n){let i={},a={};function r(v,y){const _=y.program;n.uniformBlockBinding(v,_,i[v.id])}function o(v,y){let _=i[v.id];_===void 0&&(p(v),_=l(v),i[v.id]=_,v.addEventListener("dispose",g));const M=y.program;n.updateUBOMapping(v,M);const w=e.render.frame;a[v.id]!==w&&(c(v),a[v.id]=w)}function l(v){const y=s.createBuffer(),_=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,M),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(v){const y=i[v.id],_=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,x=_.length;w<x;w++){const S=_[w];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],w,C,M);else h(S,w,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,y,_,M){if(d(v,y,_,M)===!0){const w=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let C=0;C<x.length;C++){const R=x[C],N=b(R,!0);u(R,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function u(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function d(v,y,_,M){const w=v.value,x=y+"_"+_;if(Array.isArray(w)){M[x]===void 0&&(M[x]=[]);const S=M[x];let C=!1;for(let R=0;R<w.length;R++)f(w[R],S,R)===!0&&(C=!0);return C}return f(w,M,x)}function f(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{const M=y[_];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function p(v){const y=v.uniforms;let _=0;const M=16;for(let x=0,S=y.length;x<S;x++){const C=Array.isArray(y[x])?y[x]:[y[x]];for(let R=0,N=C.length;R<N;R++){const F=C[R],U=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(y[x])||Array.isArray(F.value);let O=_;for(let D=0,K=U.length;D<K;D++){const G=U[D],V=b(G,L),de=_%M,ge=de%V.boundary,ie=de+ge;_+=ge,ie!==0&&M-ie<V.storage&&(_+=M-ie),D===0&&(O=_),_+=V.storage}const B=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new B((_-O)/Float32Array.BYTES_PER_ELEMENT),F.__offset=O}}const w=_%M;return w>0&&(_+=M-w),v.__size=_,v.__cache={},this}function b(v,y){const _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){const y=v.target;y.removeEventListener("dispose",g),s.deleteBuffer(i[y.id]),delete i[y.id],delete a[y.id]}function m(){for(const v in i)s.deleteBuffer(i[v]);i={},a={}}return{bind:r,update:o,dispose:m}}const py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yi=null;function my(){return yi===null&&(yi=new Xa(py,16,16,js,Dn),yi.name="DFG_LUT",yi.minFilter=sn,yi.magFilter=sn,yi.wrapS=Li,yi.wrapT=Li,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}class gy{constructor(e={}){const{canvas:t=T0(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=qn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const b=f,g=new Set([cu,lu,ou]),m=new Set([qn,pi,zr,Ua,su,au]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]};let M=null,w=null;const x=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,F=null,U=null,L=null,O=null;this._outputColorSpace=hn;let B=0,D=0,K=null,G=-1,V=null;const de=new Dt,ge=new Dt;let ie=null;const j=new ye(0);let ae=0,ve=t.width,Ae=t.height,me=1,Ke=null,Mt=null;const ze=new Dt(0,0,ve,Ae),te=new Dt(0,0,ve,Ae);let oe=!1;const H=new ka,Q=new mu;let fe=!1,ue=!1;const se=new Fe,Ue=new A,pe=new Dt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function Qe(){return K===null?me:1}let k=n;function Gt(E,z){return t.getContext(E,z)}let Pt,bt,xe,Vt,He,et,P,T,W,le,ee,_e,we,$,Z,Me,ke,I,J,ce,be,Ee,Pe;try{const E={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${nu}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),k===null){const z="webgl2";if(k=Gt(z,E),k===null)throw Gt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(E){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),it("WebGLRenderer: "+E.message),E}function tt(){Pt=new x1(k),Pt.init(),be=new ry(k,Pt),bt=new l1(k,Pt,e,be),xe=new sy(k,Pt),bt.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),U=k.createFramebuffer(),L=k.createFramebuffer(),O=k.createFramebuffer(),Vt=new M1(k),He=new W_,et=new ay(k,Pt,xe,He,bt,be,Vt),P=new b1(R),T=new _v(k),Ee=new r1(k,T),W=new _1(k,T,Vt,Ee),le=new S1(k,W,T,Ee,Vt),I=new w1(k,bt,et),Z=new c1(He),ee=new V_(R,P,Pt,bt,Ee,Z),_e=new dy(R,He),we=new X_,$=new Z_(Pt),ke=new a1(R,P,xe,le,p,l),Me=new iy(R,le,bt),Pe=new fy(k,Vt,bt,xe),J=new o1(k,Pt,Vt),ce=new y1(k,Pt,Vt),Vt.programs=ee.programs,R.capabilities=bt,R.extensions=Pt,R.properties=He,R.renderLists=we,R.shadowMap=Me,R.state=xe,R.info=Vt}b!==qn&&(C=new E1(b,t.width,t.height,o,i,a));const he=new hy(R,k);this.xr=he,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=Pt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Pt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(E){E===void 0||E===me||(me=E,this.setSize(ve,Ae,!1))},this.getSize=function(E){return E.set(ve,Ae)},this.setSize=function(E,z,Y=!0){if(he.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=E,Ae=z,t.width=Math.floor(E*me),t.height=Math.floor(z*me),Y===!0&&(t.style.width=E+"px",t.style.height=z+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(ve*me,Ae*me).floor()},this.setDrawingBufferSize=function(E,z,Y){ve=E,Ae=z,me=Y,t.width=Math.floor(E*Y),t.height=Math.floor(z*Y),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(b===qn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(de)},this.getViewport=function(E){return E.copy(ze)},this.setViewport=function(E,z,Y,q){E.isVector4?ze.set(E.x,E.y,E.z,E.w):ze.set(E,z,Y,q),xe.viewport(de.copy(ze).multiplyScalar(Qe()).round())},this.getScissor=function(E){return E.copy(te)},this.setScissor=function(E,z,Y,q){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,z,Y,q),xe.scissor(ge.copy(te).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(E){xe.setScissorTest(oe=E)},this.setOpaqueSort=function(E){Ke=E},this.setTransparentSort=function(E){Mt=E},this.getClearColor=function(E){return E.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,Y=!0){let q=0;if(E){let X=!1;if(K!==null){const Se=K.texture.format;X=g.has(Se)}if(X){const Se=K.texture.type,Be=m.has(Se),Te=ke.getClearColor(),Ie=ke.getClearAlpha(),Ye=Te.r,nt=Te.g,gt=Te.b;Be?(v[0]=Ye,v[1]=nt,v[2]=gt,v[3]=Ie,k.clearBufferuiv(k.COLOR,0,v)):(y[0]=Ye,y[1]=nt,y[2]=gt,y[3]=Ie,k.clearBufferiv(k.COLOR,0,y))}else q|=k.COLOR_BUFFER_BIT}z&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),C!==null&&C.dispose(),ke.dispose(),we.dispose(),$.dispose(),et.dispose(),He.dispose(),P.dispose(),le.dispose(),W.dispose(),Ee.dispose(),Pe.dispose(),ee.dispose(),he.dispose(),he.removeEventListener("sessionstart",ku),he.removeEventListener("sessionend",zu),Ss.stop()};function ct(E){E.preventDefault(),gl("WebGLRenderer: Context Lost."),N=!0}function qe(){gl("WebGLRenderer: Context Restored."),N=!1;const E=Vt.autoReset,z=Me.enabled,Y=Me.autoUpdate,q=Me.needsUpdate,X=Me.type;tt(),Vt.autoReset=E,Me.enabled=z,Me.autoUpdate=Y,Me.needsUpdate=q,Me.type=X}function Ce(E){it("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ht(E){const z=E.target;z.removeEventListener("dispose",ht),Jt(z)}function Jt(E){ei(E),He.remove(E)}function ei(E){const z=He.get(E).programs;z!==void 0&&(z.forEach(function(Y){ee.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Y,q,X,Se){z===null&&(z=Oe);const Be=X.isMesh&&X.matrixWorld.determinantAffine()<0,Te=Hm(E,z,Y,q,X);xe.setMaterial(q,Be);let Ie=Y.index,Ye=1;if(q.wireframe===!0){if(Ie=W.getWireframeAttribute(Y),Ie===void 0)return;Ye=2}const nt=Y.drawRange,gt=Y.attributes.position;let We=nt.start*Ye,ft=(nt.start+nt.count)*Ye;Se!==null&&(We=Math.max(We,Se.start*Ye),ft=Math.min(ft,(Se.start+Se.count)*Ye)),Ie!==null?(We=Math.max(We,0),ft=Math.min(ft,Ie.count)):gt!=null&&(We=Math.max(We,0),ft=Math.min(ft,gt.count));const Wt=ft-We;if(Wt<0||Wt===1/0)return;Ee.setup(X,q,Te,Y,Ie);let kt,Ut=J;if(Ie!==null&&(kt=T.get(Ie),Ut=ce,Ut.setIndex(kt)),X.isMesh)q.wireframe===!0?(xe.setLineWidth(q.wireframeLinewidth*Qe()),Ut.setMode(k.LINES)):Ut.setMode(k.TRIANGLES);else if(X.isLine){let vn=q.linewidth;vn===void 0&&(vn=1),xe.setLineWidth(vn*Qe()),X.isLineSegments?Ut.setMode(k.LINES):X.isLineLoop?Ut.setMode(k.LINE_LOOP):Ut.setMode(k.LINE_STRIP)}else X.isPoints?Ut.setMode(k.POINTS):X.isSprite&&Ut.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const vn=X._multiDrawStarts,Ge=X._multiDrawCounts,Tn=X._multiDrawCount,St=Ie?T.get(Ie).bytesPerElement:1,Ts=He.get(q).currentProgram.getUniforms();for(let bn=0;bn<Tn;bn++)Ts.setValue(k,"_gl_DrawID",bn),Ut.render(vn[bn]/St,Ge[bn])}else if(X.isInstancedMesh)Ut.renderInstances(We,Wt,X.count);else if(Y.isInstancedBufferGeometry){const vn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ge=Math.min(Y.instanceCount,vn);Ut.renderInstances(We,Wt,Ge)}else Ut.render(We,Wt)};function Fu(E,z,Y,q){F!==null&&E.isNodeMaterial&&F.setObject(q,E),fe===!0&&Z.setState(E,Y,!1),E.transparent===!0&&E.side===Bt&&E.forceSinglePass===!1?(E.side=Sn,E.needsUpdate=!0,tr(E,z,q),E.side=Ii,E.needsUpdate=!0,tr(E,z,q),E.side=Bt):tr(E,z,q)}this.compile=function(E,z,Y=null){Y===null&&(Y=E),F!==null&&F.renderStart(E,z,Y),w=$.get(Y),w.init(z),S.push(w),Y.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),E!==Y&&E.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),ue=this.localClippingEnabled,fe=Z.init(this.clippingPlanes,ue),fe===!0&&Z.setGlobalState(this.clippingPlanes,z),F!==null&&Me.render(w.state.shadowsArray,Y,z);const q=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Se=X.material;if(Se)if(Array.isArray(Se))for(let Be=0;Be<Se.length;Be++){const Te=Se[Be];Fu(Te,Y,z,X),q.add(Te)}else Fu(Se,Y,z,X),q.add(Se)}),w=S.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(E,z,Y=null){const q=this.compile(E,z,Y);return new Promise(X=>{function Se(){if(q.forEach(function(Be){const Ie=He.get(Be).currentProgram;(Ie===void 0||Ie.isReady())&&q.delete(Be)}),q.size===0){X(E);return}setTimeout(Se,10)}Pt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let jl=null;function Bm(E){jl&&jl(E)}function ku(){Ss.stop()}function zu(){Ss.start()}const Ss=new jp;Ss.setAnimationLoop(Bm),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(E){jl=E,he.setAnimationLoop(E),E===null?Ss.stop():Ss.start()},he.addEventListener("sessionstart",ku),he.addEventListener("sessionend",zu),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(E,z);const Y=he.enabled===!0&&he.isPresenting===!0,q=C!==null&&(K===null||Y)&&C.begin(R,K);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(z),z=he.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,z,K),w=$.get(E,S.length),w.init(z),w.state.textureUnits=et.getTextureUnits(),S.push(w),se.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Q.setFromArrayCamera(z):H.setFromProjectionMatrix(se,ui,z.reversedDepth),ue=this.localClippingEnabled,fe=Z.init(this.clippingPlanes,ue),M=we.get(E,x.length),M.init(),x.push(M),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){const Be=R.xr.getDepthSensingMesh();Be!==null&&Yl(Be,z,-1/0,R.sortObjects)}Yl(E,z,0,R.sortObjects),M.finish(),F!==null&&F.updateLights(w.state.lightsArray),R.sortObjects===!0&&M.sort(Ke,Mt),at=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,at&&ke.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),fe===!0&&Z.beginShadows();const X=w.state.shadowsArray;if(Me.render(X,E,z),fe===!0&&Z.endShadows(),(q&&C.hasRenderPass())===!1){const Be=M.opaque,Te=M.transmissive;if(w.setupLights(),z.isArrayCamera){const Ie=z.cameras;if(Te.length>0)for(let Ye=0,nt=Ie.length;Ye<nt;Ye++){const gt=Ie[Ye];Bu(Be,Te,E,gt)}at&&ke.render(E);for(let Ye=0,nt=Ie.length;Ye<nt;Ye++){const gt=Ie[Ye];Ou(M,E,gt,gt.viewport)}}else Te.length>0&&Bu(Be,Te,E,z),at&&ke.render(E),Ou(M,E,z)}K!==null&&D===0&&(et.updateMultisampleRenderTarget(K),et.updateRenderTargetMipmap(K)),q&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,z),Ee.resetDefaultState(),G=-1,V=null,S.pop(),S.length>0?(w=S[S.length-1],et.setTextureUnits(w.state.textureUnits),fe===!0&&Z.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,F!==null&&F.renderEnd()};function Yl(E,z,Y,q){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){const Be=z.isArrayCamera?Q:H;if(!E.frustumCulled||E.intersectsFrustum(Be)){q&&pe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(se);const Te=le.update(E),Ie=E.material;Ie.visible&&M.push(E,Te,Ie,Y,pe.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){const Be=z.isArrayCamera?Q:H;if(!E.frustumCulled||E.intersectsFrustum(Be)){const Te=le.update(E),Ie=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),pe.copy(E.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),pe.copy(Te.boundingSphere.center)),pe.applyMatrix4(E.matrixWorld).applyMatrix4(se)),Array.isArray(Ie)){const Ye=Te.groups;for(let nt=0,gt=Ye.length;nt<gt;nt++){const We=Ye[nt],ft=Ie[We.materialIndex];ft&&ft.visible&&M.push(E,Te,ft,Y,pe.z,We,z)}}else Ie.visible&&M.push(E,Te,Ie,Y,pe.z,null,z)}}}const Se=E.children;for(let Be=0,Te=Se.length;Be<Te;Be++)Yl(Se[Be],z,Y,q)}function Ou(E,z,Y,q){const{opaque:X,transmissive:Se,transparent:Be}=E;w.setupLightsView(Y),fe===!0&&Z.setGlobalState(R.clippingPlanes,Y),q&&xe.viewport(de.copy(q)),X.length>0&&ao(X,z,Y),Se.length>0&&ao(Se,z,Y),Be.length>0&&ao(Be,z,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Bu(E,z,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){const We=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new zn(1,1,{generateMipmaps:!0,type:We?Dn:qn,minFilter:Qn,samples:Math.max(4,bt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const Se=w.state.transmissionRenderTarget[q.id],Be=q.viewport||de;Se.setSize(Be.z*R.transmissionResolutionScale,Be.w*R.transmissionResolutionScale);const Te=R.getRenderTarget(),Ie=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(Se),R.getClearColor(j),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),at&&ke.render(Y);const nt=R.toneMapping;R.toneMapping=ji;const gt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),fe===!0&&Z.setGlobalState(R.clippingPlanes,q),ao(E,Y,q),et.updateMultisampleRenderTarget(Se),et.updateRenderTargetMipmap(Se),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ft=0,Wt=z.length;ft<Wt;ft++){const kt=z[ft],{object:Ut,geometry:vn,material:Ge,group:Tn}=kt;if(Ge.side===Bt&&Ut.layers.test(q.layers)){const St=Ge.side;Ge.side=Sn,Ge.needsUpdate=!0,Gu(Ut,Y,q,vn,Ge,Tn),Ge.side=St,Ge.needsUpdate=!0,We=!0}}We===!0&&(et.updateMultisampleRenderTarget(Se),et.updateRenderTargetMipmap(Se))}R.setRenderTarget(Te,Ie,Ye),R.setClearColor(j,ae),gt!==void 0&&(q.viewport=gt),R.toneMapping=nt}function ao(E,z,Y){const q=z.isScene===!0?z.overrideMaterial:null;for(let X=0,Se=E.length;X<Se;X++){const Be=E[X],{object:Te,geometry:Ie,group:Ye}=Be;let nt=Be.material;nt.allowOverride===!0&&q!==null&&(nt=q),Te.layers.test(Y.layers)&&Gu(Te,z,Y,Ie,nt,Ye)}}function Gu(E,z,Y,q,X,Se){F!==null&&X.isNodeMaterial&&F.setObject(E,X),E.onBeforeRender(R,z,Y,q,X,Se),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(R,z,Y,q,E,Se),X.transparent===!0&&X.side===Bt&&X.forceSinglePass===!1?(X.side=Sn,X.needsUpdate=!0,R.renderBufferDirect(Y,z,q,X,E,Se),X.side=Ii,X.needsUpdate=!0,R.renderBufferDirect(Y,z,q,X,E,Se),X.side=Bt):R.renderBufferDirect(Y,z,q,X,E,Se),E.onAfterRender(R,z,Y,q,X,Se)}function Hu(E){let z=0;for(const Y of E)Y.texture!==null&&z++;return z}function tr(E,z,Y){z.isScene!==!0&&(z=Oe);const q=He.get(E),X=w.state.lights,Se=w.state.shadowsArray,Be=X.state.version,Te=ee.getParameters(E,X.state,Se,z,Y,w.state.lightProbeGridArray),Ie=ee.getProgramCacheKey(Te);let Ye=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;const nt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=P.get(E.envMap||q.environment,nt),q.envMapRotation=q.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Ye===void 0&&(E.addEventListener("dispose",ht),Ye=new Map,q.programs=Ye,q.programVariants=new Map);let gt=Ye.get(Ie);if(gt!==void 0){if(q.currentProgram===gt&&q.lightsStateVersion===Be)return Wu(E,Te),gt}else Te.uniforms=ee.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,Y,Te),E.onBeforeCompile(Te,R),gt=ee.acquireProgram(Te,Ie),Ye.set(Ie,gt),q.uniforms=Te.uniforms;const We=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(We.clippingPlanes=Z.uniform),Wu(E,Te),q.needsLights=Wm(E),q.lightsStateVersion=Be,q.needsLights&&(We.ambientLightColor.value=X.state.ambient,We.sunLights.value=X.state.sun,We.sunLightShadows.value=X.state.sunShadow,We.directionalLights.value=X.state.directional,We.directionalLightShadows.value=X.state.directionalShadow,We.spotLights.value=X.state.spot,We.spotLightShadows.value=X.state.spotShadow,We.rectAreaLights.value=X.state.rectArea,We.ltc_1.value=X.state.rectAreaLTC1,We.ltc_2.value=X.state.rectAreaLTC2,We.pointLights.value=X.state.point,We.pointLightShadows.value=X.state.pointShadow,We.hemisphereLights.value=X.state.hemi,We.sunShadowMatrix.value=X.state.sunShadowMatrix,We.sunShadowCascade.value=X.state.sunShadowCascade,We.directionalShadowMatrix.value=X.state.directionalShadowMatrix,We.spotLightMatrix.value=X.state.spotLightMatrix,We.spotLightMap.value=X.state.spotLightMap,We.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=Hu(w.state.lightProbeGridArray),q.currentProgram=gt,q.uniformsList=null,gt}function Gm(E,z,Y,q,X){const Se=He.get(E),Be=Se.currentProgram.id+","+q+","+X;let Te=Se.programVariants.get(Be);return Te===void 0?(Te=tr(E,z,Y),Se.programVariants.set(Be,Te)):(Se.currentProgram=Te,Se.uniformsList=null,Se.outputColorSpace=q,Se.toneMapping=X),Te}function Vu(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=ol.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Wu(E,z){const Y=He.get(E);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function Hm(E,z,Y,q,X){z.isScene!==!0&&(z=Oe),et.resetTextureUnits();const Se=z.fog,Be=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,Te=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:mt.workingColorSpace,Ie=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ye=P.get(q.envMap||Be,Ie),nt=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,gt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),We=!!Y.morphAttributes.position,ft=!!Y.morphAttributes.normal,Wt=!!Y.morphAttributes.color;let kt=ji;q.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(kt=R.toneMapping);const Ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,vn=Ut!==void 0?Ut.length:0,Ge=He.get(q),Tn=w.state.lights;if(fe===!0&&(ue===!0||E!==V)){const zt=E===V&&q.id===G;Z.setState(q,E,zt)}let St=!1,Ts=!1;q.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Tn.state.version||X.isBatchedMesh&&Ge.batching===!1||!X.isBatchedMesh&&Ge.batching===!0||X.isBatchedMesh&&Ge.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ge.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ge.instancing===!1||!X.isInstancedMesh&&Ge.instancing===!0||X.isSkinnedMesh&&Ge.skinning===!1||!X.isSkinnedMesh&&Ge.skinning===!0||X.isInstancedMesh&&Ge.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ge.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ge.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ge.instancingMorph===!1&&X.morphTexture!==null||Ge.envMap!==Ye||q.fog===!0&&Ge.fog!==Se||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Z.numPlanes||Ge.numIntersection!==Z.numIntersection)||Ge.vertexAlphas!==nt||Ge.vertexTangents!==gt||Ge.morphTargets!==We||Ge.morphNormals!==ft||Ge.morphColors!==Wt||Ge.morphTargetsCount!==vn||Ge.numLightProbeGrids!==Hu(w.state.lightProbeGridArray)?St=!0:(Ge.outputColorSpace!==Te||Ge.toneMapping!==kt)&&(Ts=!0):(St=!0,Ge.__version=q.version);let bn=Ge.currentProgram;(St===!0||Ts===!0)&&(bn=Ts===!0?Gm(q,z,X,Te,kt):tr(q,z,X),F&&q.isNodeMaterial&&F.onUpdateProgram(q,bn,Ge));let ro=!1,ns=!1,Es=!1;const xt=bn.getUniforms(),cn=Ge.uniforms;if(xe.useProgram(bn.program)&&(ro=!0,ns=!0,Es=!0),q.id!==G&&(G=q.id,ns=!0),ro||V!==E){xe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),xt.setValue(k,"projectionMatrix",E.projectionMatrix),xt.setValue(k,"viewMatrix",E.matrixWorldInverse);const Qt=xt.map.cameraPosition;Qt!==void 0&&Qt.setValue(k,Ue.setFromMatrixPosition(E.matrixWorld)),bt.logarithmicDepthBuffer&&xt.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&xt.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),V!==E&&(V=E,ns=!0,Es=!0)}if(Ge.needsLights&&(Tn.state.sunShadowMap.length>0&&xt.setValue(k,"sunShadowMap",Tn.state.sunShadowMap,et),Tn.state.directionalShadowMap.length>0&&xt.setValue(k,"directionalShadowMap",Tn.state.directionalShadowMap,et),Tn.state.spotShadowMap.length>0&&xt.setValue(k,"spotShadowMap",Tn.state.spotShadowMap,et),Tn.state.pointShadowMap.length>0&&xt.setValue(k,"pointShadowMap",Tn.state.pointShadowMap,et)),X.isSkinnedMesh){xt.setOptional(k,X,"bindMatrix"),xt.setOptional(k,X,"bindMatrixInverse");const zt=X.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),xt.setValue(k,"boneTexture",zt.boneTexture,et))}X.isBatchedMesh&&(xt.setOptional(k,X,"batchingTexture"),xt.setValue(k,"batchingTexture",X._matricesTexture,et),xt.setOptional(k,X,"batchingIdTexture"),xt.setValue(k,"batchingIdTexture",X._indirectTexture,et),xt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&xt.setValue(k,"batchingColorTexture",X._colorsTexture,et));const ti=Y.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&I.update(X,Y,bn),(ns||Ge.receiveShadow!==X.receiveShadow)&&(Ge.receiveShadow=X.receiveShadow,xt.setValue(k,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(cn.envMapIntensity.value=z.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=my()),ns){if(xt.setValue(k,"toneMappingExposure",R.toneMappingExposure),Ge.needsLights&&Vm(cn,Es),Se&&q.fog===!0&&_e.refreshFogUniforms(cn,Se),_e.refreshMaterialUniforms(cn,q,me,Ae,w.state.transmissionRenderTarget[E.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){const zt=_;let Qt=0;for(const bi of w.state.lightProbeGridArray)bi.texture!==null&&(zt.textures[Qt]=bi.texture,zt.min[Qt]=bi.boundingBox.min,zt.max[Qt]=bi.boundingBox.max,zt.resolution[Qt]=bi.resolution,zt.intensity[Qt]=bi.intensity,Qt++);for(const bi in zt)zt[bi].length=Qt;cn.probesSH.value=zt.textures,cn.probesMin.value=zt.min,cn.probesMax.value=zt.max,cn.probesResolution.value=zt.resolution,cn.probesIntensity.value=zt.intensity}ol.upload(k,Vu(Ge),cn,et)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ol.upload(k,Vu(Ge),cn,et),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&xt.setValue(k,"center",X.center),xt.setValue(k,"modelViewMatrix",X.modelViewMatrix),xt.setValue(k,"normalMatrix",X.normalMatrix),xt.setValue(k,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){const zt=q.uniformsGroups;for(let Qt=0,bi=zt.length;Qt<bi;Qt++){const Xu=zt[Qt];Pe.update(Xu,bn),Pe.bind(Xu,bn)}}return bn}function Vm(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Wm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(E,z,Y){const q=He.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),He.get(E.texture).__webglTexture=z,He.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const Y=He.get(E);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,Y=0){K=E,B=z,D=Y;let q=null,X=!1,Se=!1;if(E){const Te=He.get(E);if(Te.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(k.FRAMEBUFFER,Te.__webglFramebuffer),de.copy(E.viewport),ge.copy(E.scissor),ie=E.scissorTest,xe.viewport(de),xe.scissor(ge),xe.setScissorTest(ie),G=-1;return}else if(Te.__webglFramebuffer===void 0)et.setupRenderTarget(E);else if(Te.__hasExternalTextures)et.rebindTextures(E,He.get(E.texture).__webglTexture,He.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const nt=E.depthTexture;if(Te.__boundDepthTexture!==nt){if(nt!==null&&He.has(nt)&&(E.width!==nt.image.width||E.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(E)}}const Ie=E.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Se=!0);const Ye=He.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ye[z])?q=Ye[z][Y]:q=Ye[z],X=!0):E.samples>0&&et.useMultisampledRTT(E)===!1?q=He.get(E).__webglMultisampledFramebuffer:Array.isArray(Ye)?q=Ye[Y]:q=Ye,de.copy(E.viewport),ge.copy(E.scissor),ie=E.scissorTest}else de.copy(ze).multiplyScalar(me).round(),ge.copy(te).multiplyScalar(me).round(),ie=oe;if(Y!==0&&(q=U),xe.bindFramebuffer(k.FRAMEBUFFER,q)&&xe.drawBuffers(E,q),xe.viewport(de),xe.scissor(ge),xe.setScissorTest(ie),X){const Te=He.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,Te.__webglTexture,Y)}else if(Se){const Te=z;for(let Ie=0;Ie<E.textures.length;Ie++){const Ye=He.get(E.textures[Ie]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ie,Ye.__webglTexture,Y,Te)}}else if(E!==null&&Y!==0){const Te=He.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Te.__webglTexture,Y)}G=-1};function qu(E){const z=He.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=bt.textureFormatReadable(E.format),z.__typeReadable=bt.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,Y,q,X,Se,Be,Te=0){if(!(E&&E.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=He.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Be!==void 0&&(Ie=Ie[Be]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){const Ye=xe.getBoundFramebuffer(k.READ_FRAMEBUFFER);xe.bindFramebuffer(k.READ_FRAMEBUFFER,Ie);try{const nt=E.textures[Te],gt=nt.format,We=nt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Te);const ft=qu(nt);if(ft.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-q&&Y>=0&&Y<=E.height-X&&k.readPixels(z,Y,q,X,be.convert(gt),be.convert(We),Se)}finally{xe.bindFramebuffer(k.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(E,z,Y,q,X,Se,Be,Te=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=He.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Be!==void 0&&(Ie=Ie[Be]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(z>=0&&z<=E.width-q&&Y>=0&&Y<=E.height-X){const Ye=xe.getBoundFramebuffer(k.READ_FRAMEBUFFER);xe.bindFramebuffer(k.READ_FRAMEBUFFER,Ie);const nt=E.textures[Te],gt=nt.format,We=nt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Te);const ft=qu(nt);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Wt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Wt),k.bufferData(k.PIXEL_PACK_BUFFER,Se.byteLength,k.STREAM_READ),k.readPixels(z,Y,q,X,be.convert(gt),be.convert(We),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(k.READ_FRAMEBUFFER,Ye);const kt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await E0(k,kt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Wt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Se),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Wt),k.deleteSync(kt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,Y=0){const q=Math.pow(2,-Y),X=Math.floor(E.image.width*q),Se=Math.floor(E.image.height*q),Be=z!==null?z.x:0,Te=z!==null?z.y:0;et.setTexture2D(E,0),xe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Be,Te,X,Se),xe.unbindTexture()},this.copyTextureToTexture=function(E,z,Y=null,q=null,X=0,Se=0){let Be,Te,Ie,Ye,nt,gt,We,ft,Wt;const kt=E.isCompressedTexture?E.mipmaps[Se]:E.image;if(Y!==null)Be=Y.max.x-Y.min.x,Te=Y.max.y-Y.min.y,Ie=Y.isBox3?Y.max.z-Y.min.z:1,Ye=Y.min.x,nt=Y.min.y,gt=Y.isBox3?Y.min.z:0;else{const xt=Math.pow(2,-X);Be=Math.floor(E.width*xt),Te=Math.floor(E.height*xt),E.isDataArrayTexture?Ie=kt.depth:E.isData3DTexture?Ie=Math.floor(kt.depth*xt):Ie=1,Ye=0,nt=0,gt=0}q!==null?(We=q.x,ft=q.y,Wt=q.z):(We=0,ft=0,Wt=0);const Ut=be.convert(z.format),vn=be.convert(z.type);let Ge;z.isData3DTexture?(et.setTexture3D(z,0),Ge=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(et.setTexture2DArray(z,0),Ge=k.TEXTURE_2D_ARRAY):(et.setTexture2D(z,0),Ge=k.TEXTURE_2D),xe.activeTexture(k.TEXTURE0),xe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),xe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),xe.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);const Tn=xe.getParameter(k.UNPACK_ROW_LENGTH),St=xe.getParameter(k.UNPACK_IMAGE_HEIGHT),Ts=xe.getParameter(k.UNPACK_SKIP_PIXELS),bn=xe.getParameter(k.UNPACK_SKIP_ROWS),ro=xe.getParameter(k.UNPACK_SKIP_IMAGES);xe.pixelStorei(k.UNPACK_ROW_LENGTH,kt.width),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,kt.height),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,Ye),xe.pixelStorei(k.UNPACK_SKIP_ROWS,nt),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,gt);const ns=E.isDataArrayTexture||E.isData3DTexture,Es=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const xt=He.get(E),cn=He.get(z),ti=He.get(xt.__renderTarget),zt=He.get(cn.__renderTarget);xe.bindFramebuffer(k.READ_FRAMEBUFFER,ti.__webglFramebuffer),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Qt=0;Qt<Ie;Qt++)ns&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,He.get(E).__webglTexture,X,gt+Qt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,He.get(z).__webglTexture,Se,Wt+Qt)),k.blitFramebuffer(Ye,nt,Ye+Be,nt+Te,We,ft,We+Be,ft+Te,k.DEPTH_BUFFER_BIT,k.NEAREST);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||He.has(E)){const xt=He.get(E),cn=He.get(z);xe.bindFramebuffer(k.READ_FRAMEBUFFER,L),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,O);for(let ti=0;ti<Ie;ti++)ns?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xt.__webglTexture,X,gt+ti):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xt.__webglTexture,X),Es?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,cn.__webglTexture,Se,Wt+ti):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,cn.__webglTexture,Se),X!==0?k.blitFramebuffer(Ye,nt,Ye+Be,nt+Te,We,ft,We+Be,ft+Te,k.COLOR_BUFFER_BIT,k.NEAREST):Es?k.copyTexSubImage3D(Ge,Se,We,ft,Wt+ti,Ye,nt,Be,Te):k.copyTexSubImage2D(Ge,Se,We,ft,Ye,nt,Be,Te);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Es?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Ge,Se,We,ft,Wt,Be,Te,Ie,Ut,vn,kt.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Ge,Se,We,ft,Wt,kt.width,kt.height,Ie,Ut,kt.data):k.texSubImage3D(Ge,Se,We,ft,Wt,Be,Te,Ie,Ut,vn,kt):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Se,We,ft,Be,Te,Ut,vn,kt.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Se,We,ft,kt.width,kt.height,Ut,kt.data):k.texSubImage2D(k.TEXTURE_2D,Se,We,ft,Be,Te,Ut,vn,kt);xe.pixelStorei(k.UNPACK_ROW_LENGTH,Tn),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,St),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,Ts),xe.pixelStorei(k.UNPACK_SKIP_ROWS,bn),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,ro),Se===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Ge),xe.unbindTexture()},this.initRenderTarget=function(E){He.get(E).__webglFramebuffer===void 0&&et.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?et.setTextureCube(E,0):E.isData3DTexture?et.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?et.setTexture2DArray(E,0):et.setTexture2D(E,0),xe.unbindTexture()},this.resetState=function(){B=0,D=0,K=null,xe.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const ne={time:{value:0},toHeart:{value:new A(-15,9,-94).normalize()},heartAt:{value:new A(-16,8.8,-84)},lantern:{value:new A},lanternPower:{value:1},gust:{value:0},beat:{value:new A(.92,0,0)},shade:{value:new ye(.046,.02,.046)},warm:{value:new ye(.255,.098,.058)},core:{value:new ye(.26,.109,.044)},thick:{value:.0135},pulse:{value:1},gain:{value:1},outside:{value:new ye(.1,.05,.07)},beam:{value:new ye(.5,.2,.1)},roll:{value:new A},feet:{value:[0,1,2,3].map(()=>new A(0,9,0))}};let Ir="";const Le=(()=>{const s=new URLSearchParams(location.search).get("look");if(s)return s==="fast";const e=document.createElement("canvas").getContext("webgl2",{powerPreference:"high-performance"}),t=e?.getExtension("WEBGL_debug_renderer_info");Ir=e&&t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):"unknown",e?.getExtension("WEBGL_lose_context")?.loseContext();try{if(localStorage.getItem("slow chip")===Ir)return!0}catch{}return matchMedia("(pointer: coarse)").matches||/Intel(?!.*Arc)|Radeon\(TM\) Graphics|Adreno|Mali|SwiftShader|Basic Render/i.test(Ir)})();function vy(){if(!(Le||location.search.includes("look=")))try{localStorage.setItem("slow chip",Ir),localStorage.getItem("slow chip")===Ir&&location.reload()}catch{}}const Vl=`
uniform float uPulse; uniform vec3 uBeat;
float beat(float t) { float p = fract((t - uBeat.y) / uBeat.x); return (exp(-pow((p - .10) / .060, 2.)) + .62 * exp(-pow((p - .37) / .070, 2.))) * (1. + uBeat.z); }
float heartGlow(vec3 at, float t, vec3 heart) { return mix(1., .78 + .55 * beat(t - distance(at, heart) / 95.), uPulse); }`,Tu=s=>{const{x:e,y:t}=ne.beat.value,n=(s-t)/e;return n-Math.floor(n)},Kr=s=>{const e=Tu(s);return(Math.exp(-(((e-.1)/.06)**2))+.62*Math.exp(-(((e-.37)/.07)**2)))*(1+ne.beat.value.z)},Fi=`
uniform float uTime, uThick; uniform vec3 uToHeart, uHeartAt, uShade, uWarm, uCore;
${Vl}
// Plasma haze: thicker low down, plum in the shade, amber where you look towards the heart.
vec3 haze(vec3 col, vec3 from, vec3 at) {
  if (any(equal(floatBitsToUint(col) & 0x7f800000u, uvec3(0x7f800000u)))) col = vec3(.06, .025, .03); // one bad pixel would spread through the glow
  vec3 v = at - from; float d = length(v); v /= max(d, 1e-4);
  float k = .045, h = max(from.y, 0.), dy = v.y * d;
  float thick = uThick * exp(-k * h) * d * (abs(dy) < .01 ? 1. : (1. - exp(-k * dy)) / (k * dy));
  float f = 1. - exp(-max(thick, 0.));
  float s = max(dot(v, uToHeart), 0.);
  vec3 c = mix(uShade, uWarm, .55 * pow(s, 3.) + .45 * pow(s, 14.)) + uCore * pow(s, 60.);
  return mix(col, c * (.86 + .14 * heartGlow(at, uTime, uHeartAt)), f);
}`,Js=`uniform vec3 uRoll; vec3 rolled(vec3 p) { if (uRoll.z == 0.) return p; float a = (p.x - uRoll.x) * uRoll.z, r = 1. / uRoll.z - p.y + uRoll.y; return vec3(uRoll.x + sin(a) * r, uRoll.y + 1. / uRoll.z - cos(a) * r, p.z); }
`;function Eu(s){const{x:e,y:t,z:n}=ne.roll.value;if(!n)return s;const i=(s.x-e)*n,a=1/n-s.y+t;return s.set(e+Math.sin(i)*a,t+1/n-Math.cos(i)*a,s.z)}const vi=()=>({uTime:ne.time,uToHeart:ne.toHeart,uHeartAt:ne.heartAt,uShade:ne.shade,uWarm:ne.warm,uCore:ne.core,uThick:ne.thick,uPulse:ne.pulse,uBeat:ne.beat,uRoll:ne.roll});function rm(s){Object.assign(s.uniforms,vi()),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt; ${Js}`).replace("#include <project_vertex>",`#include <project_vertex>
if (uRoll.z != 0.) { mvPosition = viewMatrix * vec4(rolled((modelMatrix * vec4(transformed, 1.)).xyz), 1.); gl_Position = projectionMatrix * mvPosition; }`).replace("#include <fog_vertex>","vAt = (modelMatrix * vec4(transformed, 1.)).xyz;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt;
${Fi}`).replace("#include <fog_fragment>","gl_FragColor.rgb = haze(gl_FragColor.rgb, cameraPosition, vAt);")}function om(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,l=new Nt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in a){const u=gf(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let b=0;b<r[h].length;++b)f.push(r[h][b][d]);const p=gf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function gf(s){let e,t,n,i=-1,a=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=h.isInterleavedBufferAttribute?Cn:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}const r=new e(a),o=new st(r,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){const b=h.getComponent(d,p);o.setComponent(d+u,p,b)}}else r.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}const by=new Float64Array(1);new Int32Array(by.buffer);function vf(s,e){if(e===f0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Fh||e===yp){let t=s.getIndex();if(t===null){const a=[],r=s.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)a.push(o);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Fh)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function lm(s){const e=new Map,t=new Map,n=s.clone();return cm(s,n,function(i,a){e.set(a,i),t.set(i,a)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const a=i,r=e.get(i),o=r.skeleton.bones;a.skeleton=r.skeleton.clone(),a.bindMatrix.copy(r.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function cm(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)cm(s.children[n],e.children[n],t)}class Au extends Za{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wy(t)}),this.register(function(t){return new Sy(t)}),this.register(function(t){return new Ty(t)}),this.register(function(t){return new Ny(t)}),this.register(function(t){return new Uy(t)}),this.register(function(t){return new Fy(t)}),this.register(function(t){return new Ay(t)}),this.register(function(t){return new Ry(t)}),this.register(function(t){return new Py(t)}),this.register(function(t){return new Cy(t)}),this.register(function(t){return new My(t)}),this.register(function(t){return new Ly(t)}),this.register(function(t){return new Ey(t)}),this.register(function(t){return new Iy(t)}),this.register(function(t){return new Dy(t)}),this.register(function(t){return new _y(t)}),this.register(function(t){return new bf(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new bf(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ky(t)})}load(e,t,n,i){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Dr.extractUrlBase(e);r=Dr.resolveURL(c,this.path)}else r=Dr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new qp(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,r,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let a;const r={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===hm){try{r[dt.KHR_BINARY_GLTF]=new zy(e)}catch(u){i&&i(u);return}a=JSON.parse(r[dt.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new $y(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,r[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){const u=a.extensionsUsed[h],d=a.extensionsRequired||[];switch(u){case dt.KHR_MATERIALS_UNLIT:r[u]=new yy;break;case dt.KHR_DRACO_MESH_COMPRESSION:r[u]=new Oy(a,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:r[u]=new By;break;case dt.KHR_MESH_QUANTIZATION:r[u]=new Gy;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,a){n.parse(e,t,i,a)})}}function xy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Ht(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class _y{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let c;const h=new ye(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],On);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new yu(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Kp(h),c.distance=u;break;case"spot":c=new nv(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class yy{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return gs}extendParams(e,t,n){const i=[];e.color=new ye(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],On),e.opacity=r[3]}a.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",a.baseColorTexture,hn))}return Promise.all(i)}}class My{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Ht(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class wy{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){const n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Re(a,a)}return Promise.all(i)}}class Sy{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){const n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class Ty{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){const n=Ht(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Ey{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){const n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class Ay{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){const n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],On)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,hn)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class Ry{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){const n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class Py{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){const n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const a=n.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(a[0],a[1],a[2],On),Promise.all(i)}}class Cy{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){const n=Ht(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Ly{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){const n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const a=n.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(a[0],a[1],a[2],On),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,hn)),Promise.all(i)}}class Dy{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){const n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class Iy{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){const n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class Ny{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const a=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class Uy{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=i.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class Fy{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=i.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class bf{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class ky{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==$n.TRIANGLES&&c.mode!==$n.TRIANGLE_STRIP&&c.mode!==$n.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],l={};for(const c in r)o.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const b=new Fe,g=new A,m=new an,v=new A(1,1,1),y=new rl(p.geometry,p.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),y.setMatrixAt(M,b.compose(g,m,v));let _=null;for(const M in l)if(M==="_COLOR_0"){const w=l[M];y.instanceColor=new bs(w.array,w.itemSize,w.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(_===null){const x=y.geometry;_=new Nt,_.name=x.name;for(const S in x.attributes)_.setAttribute(S,x.attributes[S]);for(const S in x.morphAttributes)_.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&_.setIndex(x.index),_.morphTargetsRelative=x.morphTargetsRelative;for(const S of x.groups)_.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(_.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(_.boundingSphere=x.boundingSphere.clone()),_.drawRange.start=x.drawRange.start,_.drawRange.count=x.drawRange.count,_.userData=Object.assign({},x.userData),y.geometry=_}const w=l[M];_.setAttribute(M,new bs(w.array,w.itemSize,w.normalized))}rn.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const hm="glTF",dr=12,xf={JSON:1313821514,BIN:5130562};class zy{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,dr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-dr,a=new DataView(e,dr);let r=0;for(;r<i;){const o=a.getUint32(r,!0);r+=4;const l=a.getUint32(r,!0);if(r+=4,l===xf.JSON){const c=new Uint8Array(e,dr+r,o);this.content=n.decode(c)}else if(l===xf.BIN){const c=dr+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Oy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(const h in r){const u=Gh[h]||h.toLowerCase();o[u]=r[h]}for(const h in e.attributes){const u=Gh[h]||h.toLowerCase();if(r[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Da[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const b=f.attributes[p],g=l[p];g!==void 0&&(b.normalized=g)}u(f)},o,c,On,d)})})}}class By{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Gy{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}}class um extends Ya{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[a+r];return t}interpolate_(e,t,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,b=p-c,g=-2*f+3*d,m=f-d,v=1-g,y=m-d+u;for(let _=0;_!==o;_++){const M=r[b+_+o],w=r[b+_+l]*h,x=r[p+_+o],S=r[p+_]*h;a[_]=v*M+y*w+g*x+m*S}return a}}const Hy=new an;class Vy extends um{interpolate_(e,t,n,i){const a=super.interpolate_(e,t,n,i);return Hy.fromArray(a).normalize().toArray(a),a}}const $n={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Da={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_f={9728:It,9729:sn,9984:tl,9985:pp,9986:ah,9987:Qn},yf={33071:Li,33648:dl,10497:ys},Cc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Wy={CUBICSPLINE:void 0,LINEAR:Br,STEP:Or},Lc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function qy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Qr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ii})),s.DefaultMaterial}function Ds(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ai(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Xy(s,e,t){let n=!1,i=!1,a=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(a=!0),n&&i&&a)break}if(!n&&!i&&!a)return Promise.resolve(s);const r=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;r.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(a){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),a&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Ky(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jy(s){let e;const t=s.extensions&&s.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Dc(t.attributes):e=s.indices+":"+Dc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Dc(s.targets[n]);return e}function Dc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Hh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Yy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Jy=new Fe;class $y{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new xy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,a=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||a&&r<98?(this.textureLoader=new ev(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new av(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qp(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return Ds(a,o,i),Ai(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,a=t.length;i<a;i++){const r=t[i].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let i=0,a=e.length;i<a;i++){const r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),a=(r,o)=>{const l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(const[c,h]of r.children.entries())a(h,o.children[c])};return a(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const a=e(t[i]);a&&n.push(a)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(a,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(a,r){n.load(Dr.resolveURL(t.uri,i.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const r=Cc[i.type],o=Da[i.componentType],l=i.normalized===!0,c=new o(i.count*r);return Promise.resolve(new st(c,r,l))}const a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],l=Cc[i.type],c=Da[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let b,g;if(f&&f!==u){const m=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let y=t.cache.get(v);y||(b=new c(o,m*f,i.count*f/h),y=new rg(b,f/h),t.cache.add(v,y)),g=new fu(y,l,d%f/h,p)}else o===null?b=new c(i.count*l):b=new c(o,d,i.count*l),g=new st(b,l,p);if(i.sparse!==void 0){const m=Cc.SCALAR,v=Da[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,M=new v(r[1],y,i.sparse.count*m),w=new c(r[2],_,i.sparse.count*l);o!==null&&(g=new st(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,S=M.length;x<S;x++){const C=M[x];if(g.setX(C,w[x*l]),l>=2&&g.setY(C,w[x*l+1]),l>=3&&g.setZ(C,w[x*l+2]),l>=4&&g.setW(C,w[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){const i=this,a=this.json,r=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(a.samplers||{})[r.sampler]||{};return h.magFilter=_f[d.magFilter]||sn,h.minFilter=_f[d.minFilter]||Qn,h.wrapS=yf[d.wrapS]||ys,h.wrapT=yf[d.wrapT]||ys,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==It&&h.minFilter!==sn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const r=i.images[e],o=self.URL||self.webkitURL;let l=r.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)h=n.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:r.mimeType});return l=o.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(g){const m=new Zt(g);m.needsUpdate=!0,f(m)}),t.load(Dr.resolveURL(d,a.path),b,void 0,p)})})}const u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Ai(d,r),d.userData.mimeType=r.mimeType||Yy(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const a=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),a.extensions[dt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=a.associations.get(r);r=a.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Up,Di.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Np,Di.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||a||r){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Qr}loadMaterial(e){const t=this,n=this.json,i=this.extensions,a=n.materials[e];let r;const o={},l=a.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){const u=i[dt.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(o,a,t))}else{const u=a.pbrMetallicRoughness||{};if(o.color=new ye(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],On),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,hn)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=Bt);const h=a.alphaMode||Lc.OPAQUE;if(h===Lc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Lc.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==gs&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new Re(1,1),a.normalTexture.scale!==void 0)){const u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&r!==gs&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==gs){const u=a.emissiveFactor;o.emissive=new ye().setRGB(u[0],u[1],u[2],On)}return a.emissiveTexture!==void 0&&r!==gs&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,hn)),Promise.all(c).then(function(){const u=new r(o);return a.name&&(u.name=a.name),Ai(u,a),t.associations.set(u,{materials:e}),a.extensions&&Ds(i,u,a),u})}createUniqueName(e){const t=Lt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){const n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function a(o){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Mf(l,o,t)})}const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=jy(c),u=i[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?d=a(c):d=Mf(new Nt,c,t),c.mode===$n.TRIANGLE_STRIP?d=d.then(f=>vf(f,yp)):c.mode===$n.TRIANGLE_FAN&&(d=d.then(f=>vf(f,Fh))),i[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,i=this.extensions,a=n.meshes[e],r=a.primitives,o=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?qy(this.cache):this.getDependency("material",r[l].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const b=h[f],g=r[f];let m;const v=c[f];if(g.mode===$n.TRIANGLES||g.mode===$n.TRIANGLE_STRIP||g.mode===$n.TRIANGLE_FAN||g.mode===void 0){const y=a.isSkinnedMesh===!0,_=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=y&&_?new La(b,v):new vt(b,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===$n.LINES)m=new pg(b,v);else if(g.mode===$n.LINE_STRIP)m=new gu(b,v);else if(g.mode===$n.LINE_LOOP)m=new mg(b,v);else if(g.mode===$n.POINTS)m=new vu(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Ky(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),Ai(m,a),g.extensions&&Ds(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return a.extensions&&Ds(i,u[0],a),u[0];const d=new Tt;a.extensions&&Ds(i,d,a),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new wn(Je.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Bl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ai(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,a=t.joints.length;i<a;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const a=i.pop(),r=i,o=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){o.push(u);const d=new Fe;a!==null&&d.fromArray(a.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new pu(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],a=i.name?i.name:"animation_"+e,r=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],b=f.target,g=b.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;b.node!==void 0&&(r.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(b))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],b=u[3],g=u[4],m=[];for(let y=0,_=d.length;y<_;y++){const M=d[y],w=f[y],x=p[y],S=b[y],C=g[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const R=n._createAnimationTracks(M,w,x,S,C);if(R)for(let N=0;N<R.length;N++)m.push(R[N])}const v=new Kg(a,void 0,m);return Ai(v,i),v})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(a){const r=n._getNodeRef(n.meshCache,i.mesh,a);return i.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],a=n._loadNodeShallow(e),r=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)r.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([a,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Jy)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){const f=h.userData.pivot,p=u[0];h.pivot=new A().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?i.createUniqueName(a.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(i.getDependency("camera",a.camera).then(function(c){return i._getNodeRef(i.cameraCache,a.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new Ip:c.length>1?h=new Tt:c.length===1?h=c[0]:h=new rn,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=r),Ai(h,a),a.extensions&&Ds(n,h,a),a.matrix!==void 0){const u=new Fe;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(a.mesh!==void 0&&i.meshCache.refs[a.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,a=new Tt;n.name&&(a.name=i.createUniqueName(n.name)),Ai(a,n),n.extensions&&Ds(t,a,n);const r=n.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(i.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){const d=l[h];d.parent!==null?a.add(lm(d)):a.add(d)}const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Di||d instanceof Zt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(a),a})}_createAnimationTracks(e,t,n,i,a){const r=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}os[a.path]===os.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(os[a.path]){case os.weights:h=Vr;break;case os.rotation:h=Wr;break;case os.translation:case os.scale:h=_l;break;default:switch(n.itemSize){case 1:h=Vr;break;case 2:case 3:default:h=_l;break}break}const u=i.interpolation!==void 0?Wy[i.interpolation]:Br,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){const b=new h(l[f]+"."+os[a.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),r.push(b)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Hh(t.constructor),i=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)i[a]=t[a]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Wr?Vy:um;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Zy(s,e,t){const n=e.attributes,i=new mi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),o.normalized){const h=Hh(Da[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new A,l=new A;for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const b=Hh(Da[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const r=new Kn;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=r}function Mf(s,e,t){const n=e.attributes,i=[];function a(r,o){return t.getDependency("accessor",r).then(function(l){s.setAttribute(o,l)})}for(const r in n){const o=Gh[r]||r.toLowerCase();o in s.attributes||i.push(a(n[r],o))}if(e.indices!==void 0&&!s.index){const r=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(r)}return mt.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),Ai(s,e),Zy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Xy(s,e.targets,t):s})}var Ru=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),a,r=WebAssembly.instantiate(i,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),y=0;y<m.length;++y){var _=m.charCodeAt(y);v[y]=_>96?_-97:_>64?_-39:_+4}for(var M=0,y=0;y<m.length;++y)v[M++]=v[y]<60?n[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,M)}function l(m,v,y,_,M,w,x){var S=m.exports.sbrk,C=_+3&-4,R=S(C*M),N=S(w.length),F=new Uint8Array(m.exports.memory.buffer);F.set(w,N);var U=v(R,_,M,N,w.length);if(U==0&&x&&x(R,C,M),y.set(F.subarray(R,R+_*M)),S(R-S(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(y){var _=y.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function p(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),y=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(y),M=u.length;M<m;++M)u[M]=f(_);for(var M=m;M<u.length;++M)u[M].object.postMessage({});u.length=m,URL.revokeObjectURL(_)}function b(m,v,y,_,M){for(var w=u[0],x=1;x<u.length;++x)u[x].pending<w.pending&&(w=u[x]);return new Promise(function(S,C){var R=new Uint8Array(y),N=++d;w.pending+=m,w.requests[N]={resolve:S,reject:C},w.object.postMessage({id:N,count:m,size:v,source:R,mode:_,filter:M},[R.buffer])})}function g(m){var v=m.data;self.ready.then(function(y){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);l(y,y.exports[v.mode],_,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:r,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,v,y,_,M){l(a,a.exports.meshopt_decodeVertexBuffer,m,v,y,_,a.exports[c[M]])},decodeIndexBuffer:function(m,v,y,_){l(a,a.exports.meshopt_decodeIndexBuffer,m,v,y,_)},decodeIndexSequence:function(m,v,y,_){l(a,a.exports.meshopt_decodeIndexSequence,m,v,y,_)},decodeGltfBuffer:function(m,v,y,_,M,w){l(a,a.exports[h[M]],m,v,y,_,a.exports[c[w]])},decodeGltfBufferAsync:function(m,v,y,_,M){return u.length>0?b(m,v,y,h[_],c[M]):r.then(function(){var w=new Uint8Array(m*v);return l(a,a.exports[h[_]],w,m,v,y,a.exports[c[M]]),w})}}})();const Oa=s=>`./world/${s}?my7iyues`,dm=[],wf=new Map;function Gs(s){let e=wf.get(s);if(!e){const t=document.createElement("canvas"),n=t.getContext("2d",{willReadFrequently:!0}),i=e=new kp(t),a=new Image;a.src=Oa(s+".webp"),dm.push(a.decode().then(()=>{const r=t.width=a.width,o=a.height/3;t.height=a.height,n.drawImage(a,0,0);const l=n.getImageData(0,0,r,o*3).data,c=n.createImageData(r,o),h=r*o*4;for(let u=0;u<h;u+=4)c.data[u]=l[u],c.data[u+1]=l[h+u],c.data[u+2]=l[2*h+u],c.data[u+3]=255;t.height=o,n.putImageData(c,0,0),i.needsUpdate=!0})),e.wrapS=e.wrapT=ys,e.anisotropy=Le?2:8,wf.set(s,e)}return e}const Qy={ground:{tex:"paving",rep:.27,deep:1,rough:.62,vary:.9},wall:{tex:"tissue",rep:.5,deep:2.6,rough:.5,vary:1},stone:{tex:"tissue",rep:1.1,deep:1.3,rough:.6,vary:.4},wood:{tex:"grain",rep:1,deep:1.4,rough:.55,vary:.7},iron:{tex:"hide",rep:3,deep:.4,rough:.4,vary:.2},brass:{tex:"hide",rep:2,deep:.3,rough:.3,metal:1,vary:.25},cloth:{tex:"weave",rep:1.6,deep:.6,rough:.95,vary:.3},paint:{tex:"hide",rep:1.6,deep:.35,rough:.28,vary:.2},leaflet:{tex:"tissue",rep:.9,deep:.7,rough:.4,vary:.6},vein:{tex:"hide",rep:2,deep:.5,rough:.35,vary:.3},flag:{tex:"stones",rep:.3,deep:.55,rough:.8,vary:1},lime:{tex:"render",rep:.55,deep:1.5,rough:.82,vary:.8},plaster:{tex:"render",rep:.22,deep:1.8,rough:.88,vary:1},roofs:{tex:"render",rep:.22,deep:1.6,rough:.88,vary:.9},plant:{tex:"hide",rep:6,deep:.35,rough:.55,vary:.35},pave:{tex:"paving",rep:.55,deep:.9,rough:.66,vary:.85},enamel:{tex:"hide",rep:.9,deep:.1,rough:.3,vary:.12},boards:{tex:"grain",rep:1.3,deep:.7,rough:.5,vary:.5},leather:{tex:"hide",rep:4,deep:.4,rough:.6,vary:.3},ashlar:{tex:"render",rep:.45,deep:1.5,rough:.8,vary:.8},slate:{tex:"slates",rep:.5,deep:.9,rough:.6,vary:.6},rope:{tex:"grain",rep:2.4,deep:1.2,rough:.75,vary:.7},glaze:{tex:"hide",rep:.8,deep:.15,rough:.2,vary:.1},fuzz:{tex:"hide",rep:1,deep:0,rough:.8,vary:0}},Ml={map:{value:null},matrix:{value:new Fe}},fm={value:1},wl={value:.25},Vh={value:0},pm={value:new Re};function eM(s,e="street",t){const n=Qy[s],i=s==="ground",a=e==="train",r=a?"vRest":"vAt",o=i||s==="pave"||s==="flag"||s==="boards",l=new Qr({roughness:n.rough,metalness:n.metal??0,side:s==="fuzz"||s==="cloth"||s==="leaflet"||s==="wall"||s==="plaster"||s==="plant"||s==="roofs"?Bt:Ii});return l.onBeforeCompile=c=>{rm(c),Object.assign(c.uniforms,{uTile:{value:Gs(n.tex)},uFeel:{value:new A(n.rep,n.deep,n.vary??0)},uLantern:ne.lantern,uFeet:ne.feet,uLanternPower:ne.lanternPower,uMirror:Ml.map,uMirrorAt:Ml.matrix,uGain:ne.gain,uOutside:ne.outside,uBeam:ne.beam,uSqueeze:Vh,uSwing:pm,uSlack:fm,...t?{uOpen:t.open,uGate:t.at,uGateR:t.r}:{}}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 tint; attribute vec3 town; attribute vec3 heart; varying vec4 vTint; varying vec3 vTown, vHeart, vNw; varying vec4 vMir; uniform mat4 uMirrorAt; uniform float uTime, uSqueeze, uSlack; uniform vec2 uSwing;
        ${a?"varying vec3 vRest; flat varying mat3 vTurn;":""} ${t?"uniform float uOpen, uGateR; uniform vec3 uGate;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vTint = vec4(tint.rgb * tint.rgb, tint.a * tint.a); vTown = town; vHeart = heart; vNw = normal + 1e-4;
        ${s==="fuzz"?"transformed.xz += vTint.a * vTint.a * .06 * vec2(sin(uTime * 1.7 + position.z * 1.3 + position.x), cos(uTime * 1.3 + position.x * 1.7) - .8);":""}
        ${s==="cloth"?"transformed.z += step(4., position.y) * .05 * sin(uTime * 1.4 + position.x * 2. + position.y * 3.);":""}
        ${s==="rope"?"transformed.y -= vTint.a * uSlack * 1.5 + vTint.a * .05 * sin(uTime * 5. + position.x);":""}
        ${a?"vRest = position; vTurn = mat3(modelMatrix); transformed.xz += (1. - vTint.a) * uSwing;":""}
        ${e==="ride"&&s==="wall"?"transformed.xy = mix(transformed.xy, vec2(0., 2.1), uSqueeze * (1. - vTint.a) * (.13 + .03 * sin(position.z * .35 + uTime * 2.)));":""}
        ${t?`{ // swing from closed across the way to lying along the wall. uv = how far from the hinge, which way round
          float b = uv.x, turn = uOpen * (1.15 + .30 * b) + .035 * sin(uTime * 3.1 + uv.y * 2.) * b; vec3 out_ = vec3(cos(uv.y), sin(uv.y), 0.), along = vec3(0., 0., -1.); float L = b * uGateR;
          transformed += ((1. - cos(turn)) * out_ + sin(turn) * along) * L * vTint.a; vNw = mix(vNw, out_ * -sign(dot(normal, along) + 1e-3), .8 * uOpen); }`:""}
        vMir = uMirrorAt * vec4(transformed, 1.);`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
        varying vec4 vTint; varying vec3 vTown, vHeart, vNw; varying vec4 vMir; uniform sampler2D uTile, uMirror; uniform vec3 uFeel, uLantern, uFeet[4]; uniform float uLanternPower, uGain; uniform vec3 uOutside, uBeam; ${a?"varying vec3 vRest; flat varying mat3 vTurn;":""}
        float wet = 0.; vec3 slope = vec3(0.); float high = .5;
        float soft(vec2 p) { return .5 + .25 * (sin(p.x * .9 + 1.7 * sin(p.y * .53)) + sin(p.y * .71 + 1.3 * sin(p.x * .37 + 2.))); }
        vec4 tri(vec3 p, vec3 n) { // three flat projections blended by which way the surface faces: slope.xyz, height
          vec3 w = pow(abs(n), vec3(5.)); w /= w.x + w.y + w.z;
          ${Le?`// only the one that matters most here, with a dithered seam
          vec2 uv; float pick = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))); int k = pick < w.x ? 0 : pick < w.x + w.y ? 1 : 2; uv = k == 0 ? p.zy : k == 1 ? p.xz : p.xy;
          vec3 o = textureGrad(uTile, uv, k == 0 ? dFdx(p.zy) : k == 1 ? dFdx(p.xz) : dFdx(p.xy), k == 0 ? dFdy(p.zy) : k == 1 ? dFdy(p.xz) : dFdy(p.xy)).xyz; vec2 so = o.xy * 2. - 1.;
          return vec4(k == 0 ? vec3(0., so.y, so.x) : k == 1 ? vec3(so.x, 0., -so.y) : vec3(so, 0.), o.z);`:""}
          vec3 a = texture2D(uTile, p.zy).xyz, b = texture2D(uTile, p.xz).xyz, c = texture2D(uTile, p.xy).xyz;
          vec2 sa = a.xy * 2. - 1., sb = b.xy * 2. - 1., sc = c.xy * 2. - 1.;
          return vec4(vec3(0., sa.y, sa.x) * w.x + vec3(sb.x, 0., -sb.y) * w.y + vec3(sc.x, sc.y, 0.) * w.z, a.z * w.x + b.z * w.y + c.z * w.z);
        }`).replace("#include <color_fragment>",`
        vec3 nw = normalize(vNw);
        ${i?`
        // Splatting: road of lining cells, finer paving on the kerbside, and plasma film pooling in the dips.
        vec2 q = vAt.xz * uFeel.x; vec3 r = texture2D(uTile, vec2(q.x, -q.y)).xyz, pv = texture2D(uTile, vec2(-q.y, q.x) * 1.9 + .3).xyz;
        float side = smoothstep(.4, .6, vTint.a); vec3 g = mix(r, pv, side); high = g.z; slope = vec3(g.x * 2. - 1., 0., 1. - g.y * 2.);
        float pool = soft(vAt.xz * .8) * .75 + .25 * soft(vAt.zx * 2.9 + 4.);
        wet = .8 * smoothstep(.02, .24, pool - .33 - high * .30 - side * .14);
        slope *= mix(1., .10, wet);
        vec3 road = mix(vec3(.050, .022, .030), vec3(.260, .125, .120), pow(high, 1.4)), walk = mix(vec3(.080, .042, .042), vec3(.44, .275, .215), pow(high, 1.3));
        float age = soft(vAt.xz * 1.7 + 9.) * soft(vAt.zx * .31);
        diffuseColor.rgb = mix(road, walk, side) * (.72 + .55 * age); diffuseColor.rgb *= mix(1., .34, wet);`:`
        vec4 t = tri(${r} * uFeel.x, nw), t2 = ${Le?"t":`tri(${r} * uFeel.x * 3.7 + .3, nw)`}; slope = t.xyz + .5 * t2.xyz; high = t.w * .7 + t2.w * .3;
        diffuseColor.rgb = vTint.rgb * mix(1., .45 + 1.1 * high, uFeel.z);`}`).replace("#include <roughnessmap_fragment>",`float roughnessFactor = clamp(roughness + (.5 - high) * .35, .05, 1.); ${i?"roughnessFactor = mix(roughnessFactor + .16, .16, wet);":""}`).replace("#include <normal_fragment_maps>",`
        { float fade = 1. / (1. + .0025 * dot(vViewPosition, vViewPosition)); vec3 b = normalize(vNw * (gl_FrontFacing ? 1. : -1.)); vec3 k = slope * uFeel.y * fade; k -= b * dot(k, b);
          normal = normalize((viewMatrix * vec4(${a?"vTurn * ":""}normalize(b + k), 0.)).xyz); }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        float sh = 1.;
        #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
          sh = receiveShadow ? getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, directionalLightShadows[0].shadowIntensity, directionalLightShadows[0].shadowBias, directionalLightShadows[0].shadowRadius, vDirectionalShadowCoord[0]) : 1.;
        #endif
        vec3 nBent = inverseTransformDirection(normal, viewMatrix);
        float lean = clamp(1. + 1.1 * dot(nBent - normalize(${a?"vTurn * ":""}vNw), normalize(uToHeart + vec3(0., .4, 0.))), .35, 1.9);
        vec3 baked = ${a?"vTown + vHeart * (uOutside * (.75 + .35 * nBent.y) + uBeam * (.18 + max(dot(nBent, uToHeart), 0.)) * mix(.25, 1., sh))":"vTown * uGain * (.86 + .14 * lean) + 1.9 * vHeart * lean * heartGlow(vAt, uTime, uHeartAt) * mix(.30, 1., sh)"};
        vec3 tl = uLantern - vAt; float dl = dot(tl, tl); baked += vec3(1., .56, .24) * uLanternPower * max(dot(nBent, normalize(tl)), 0.) / (dl * 3. + .22);
        ${o?"for (int i = 0; i < 4; i++) { vec3 f = vAt - uFeet[i]; float up = max(uFeet[i].y - vAt.y, 0.); baked *= 1. - .78 * exp(-dot(f.xz, f.xz) / (.012 + up * .12)) / (1. + up * 9.); } for (int i = 0; i < 4; i += 2) { vec2 mid = vAt.xz - .5 * (uFeet[i].xz + uFeet[i + 1].xz); baked *= 1. - .38 * exp(-dot(mid, mid) / .13); }":""}
        reflectedLight.directDiffuse = vec3(0.);
        reflectedLight.indirectDiffuse = diffuseColor.rgb * baked;
        float seen = dot(vTown + vHeart, vec3(.33));
        reflectedLight.directSpecular *= smoothstep(.0, .25, dot(vHeart, vec3(.33)) * 1.4) * heartGlow(vAt, uTime, uHeartAt);
        reflectedLight.indirectSpecular *= smoothstep(-.02, .35, seen);
        ${n.metal?"":"reflectedLight.directSpecular *= .4; reflectedLight.indirectSpecular *= .5; // matte, like dry clay and cloth"}
        ${i?`
        vec2 mu = vMir.xy / vMir.w + (nBent.xz) * vec2(.10, .16) * mix(1., .35, wet);
        float fr = .03 + .97 * pow(1. - clamp(dot(normalize(cameraPosition - vAt), nBent), 0., 1.), 4.2);
        vec3 mir = textureLod(uMirror, mu, mix(3.6, .6, wet)).rgb;
        reflectedLight.indirectSpecular = mir * min(1., 1.3 / max(max(mir.r, mir.g), 1e-3)) * fr * mix(.10, .62, wet); reflectedLight.directSpecular = min(reflectedLight.directSpecular * .08, vec3(.35));`:""}
        ${s==="cloth"||s==="leaflet"||s==="fuzz"||s==="plant"?"reflectedLight.indirectDiffuse += diffuseColor.rgb * vHeart * .5 * heartGlow(vAt, uTime, uHeartAt);":""}`),Le&&(c.fragmentShader=c.fragmentShader.replace("#include <lights_physical_fragment>","").replace("#include <lights_fragment_begin>","").replace("#include <lights_fragment_end>","").replace("#include <lights_fragment_maps>",`
        { vec3 nS = inverseTransformDirection(normal, viewMatrix), vS = normalize(vAt - cameraPosition), rS = reflect(vS, nS); float gl = 1. - roughnessFactor * .75;
          reflectedLight.indirectSpecular = mix(vec3(.10, .035, .05), vec3(1.1, .42, .20), pow(max(dot(rS, uToHeart), 0.), 5.)) * gl * (.05 + .5 * pow(1. - max(dot(-vS, nS), 0.), 4.)) ${n.metal?"* diffuseColor.rgb * 9.":""}; }`))},l.customProgramCacheKey=()=>[e,s,Le,!!t].join(),l}const tM=()=>new Ft({uniforms:vi(),vertexShader:`${Js}attribute vec4 tint; varying vec3 vAt, vN; varying vec2 vUv2; varying vec3 vRoom;
    void main() { vAt = position; vN = normal; vUv2 = uv; vRoom = tint.rgb * tint.rgb; gl_Position = projectionMatrix * viewMatrix * vec4(rolled(position), 1.); }`,fragmentShader:`varying vec3 vAt, vN; varying vec2 vUv2; varying vec3 vRoom; ${Fi}
    float h1(float n) { n = fract(floor(n * 512. + .5) / 512. * .1031 + .137); n *= n + 33.33; n *= n + n; return fract(n); }
    float box2(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }
    // someone small in a round hat, going about their evening
    float sm(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
    float limb(vec2 p, vec2 a, vec2 b, float r0, float r1) { vec2 e = b - a; float h = clamp(dot(p - a, e) / dot(e, e), 0., 1.); return length(p - a - e * h) - mix(r0, r1, h); }
    float body(vec2 p, float k, float sway) { // k: who it is
      float f = k < .5 ? 1. : -1.; p.x *= f; p.x += .05 * p.y * sway;
      float head = length((p - vec2(.012, .315)) * vec2(1.05, .95)) - .078; head = min(head, length(p - vec2(.090, .300)) - .014);
      float hair = k > .35 && k < .7 ? length(p - vec2(-.062, .368)) - .042 : length((p - vec2(-.030, .325)) * vec2(1., .85)) - .072;
      vec2 h = p - vec2(-.012, .385); h = vec2(h.x * .96 + h.y * .28, h.y * .96 - h.x * .28); float hat = k > .7 ? length(h * vec2(.55, 1.7)) - .066 : 1.;
      float w = mix(.150, .068, smoothstep(-.20, .22, p.y)); float coat = max(abs(p.x) - w, abs(p.y) - .215) * .8 - .012;
      float d = sm(min(head, hair), limb(p, vec2(0., .20), vec2(0., .28), .040, .036), .03); d = min(d, hat); d = sm(d, coat, .05);
      vec2 el = vec2(.150, .055 + .02 * sway), ha = vec2(.205, .140 + .05 * sway);
      d = sm(d, min(limb(p, vec2(.060, .185), el, .036, .030), limb(p, el, ha, .028, .022)), .02); d = sm(d, limb(p, vec2(-.060, .185), vec2(-.120, .015), .036, .026), .02);
      d = min(d, min(limb(p, vec2(-.05, -.2), vec2(-.05, -.34), .034, .028), limb(p, vec2(.05, -.2), vec2(.055, -.34), .034, .028)));
      return min(d, box2(p - ha - vec2(.012, .040), vec2(.022, .030)) - .008); } // a cup or a jar in hand
    void main() {
      vec3 N = normalize(vN), R = normalize(cross(vec3(0., 1., 0.), N)), U = cross(N, R), V = normalize(vAt - cameraPosition);
      float lit = vRoom.r, seed = vRoom.g, style = vRoom.b; bool shop = style > .982, hall = style > .955 && !shop;
      vec3 size = shop ? vec3(4.3, 1.67, 2.4) : hall ? vec3(1.6, 2.4, 3.2) : vec3(1.25, 1.75, 1.5);
      vec3 p = vec3(vUv2, 0.), d = vec3(dot(V, R), dot(V, U), -dot(V, N)) / size;
      vec3 t3 = (step(0., d) - p) / (d + 1e-5 * sign(d)); float t = min(min(t3.x, t3.y), t3.z); vec3 q = clamp(p + d * t, 0., 1.);
      vec3 paper = mix(vec3(.62, .30, .20), mix(vec3(.55, .42, .24), vec3(.42, .20, .24), h1(seed * 7.)), h1(seed * 3.));
      vec3 c; vec3 lamp = vec3(shop ? .5 : .3 + .4 * h1(seed * 5.), .80, .55);
      if (t == t3.z) { // back wall
        c = paper * (.80 + .20 * step(.5, fract(q.x * size.x * 5.)));
        vec2 g = vec2(q.x * size.x * (shop ? 2.6 : 2.2), q.y * size.y * 2.6); vec2 cell = floor(g), f = fract(g);
        if (shop || h1(seed * 13.) > .5) { // shelves with jars and parcels
          float has = step(.22, h1(dot(cell, vec2(7., 31.)) + seed)) * step(.9, cell.y + .5) * step(cell.y, 3.5);
          vec2 jb = vec2(.17 + .10 * h1(cell.x + cell.y * 9.), .17 + .1 * h1(cell.x * 3. + cell.y)); float j = min(box2(f - vec2(.5, .10 + jb.y), jb - .06) - .06, box2(f - vec2(.5, .14 + 2. * jb.y), vec2(jb.x * .55, .035)));
          vec3 jc = mix(vec3(.80, .52, .28), mix(vec3(.62, .16, .12), vec3(.85, .74, .55), h1(cell.x * 5. + cell.y)), h1(cell.y * 3. + cell.x));
          c = mix(c * .55, jc, has * smoothstep(.02, -.02, j)); c = mix(c, vec3(.20, .09, .06), smoothstep(.09, .05, f.y) * step(.9, cell.y + .5));
        }
        if (hall) c = mix(vec3(.70, .52, .36), vec3(.30, .15, .12), smoothstep(.45, .55, fract(q.y * 14.))) * (1. - .4 * q.y);
      } else if (t == t3.y) c = q.y < .5 ? vec3(.22, .10, .07) * (.7 + .3 * step(.5, fract(q.x * size.x * 4.))) : vec3(.50, .32, .24);
      else { c = paper * (.62 + .14 * step(.5, fract(q.z * size.z * 5.))); vec2 g = vec2(q.z * size.z * 1.6, q.y * 2.); float pic = box2(fract(g) - .5, vec2(.26, .30)); if (floor(g.y) == 1.) c = mix(c, mix(vec3(.75, .60, .42), vec3(.45, .18, .14), smoothstep(-.05, -.07, pic)), smoothstep(.02, -.01, pic)); }
      vec3 toL = (lamp - q) * size; c *= .30 + 1.7 / (1. + 1.8 * dot(toL, toL));
      float tb = (.62 - p.z) / max(d.z, 1e-4); vec2 b = (p + d * tb).xy;                                   // the resident, two thirds back
      for (int i = 0; i < (shop ? 2 : 1); i++) {
        float s = seed * 50. + float(i) * 17.; if (!shop && h1(s + 2.) > .45) break;
        float w = uTime * (.10 + .10 * h1(s)) + s, mv = sin(w) + .3 * sin(w * 2.7), x = (shop ? .28 + .44 * float(i) : .5) + mv * (shop ? .13 : .22);
        float y = .012 * abs(sin(w * 14.)) * smoothstep(.15, .6, abs(cos(w)));
        c = mix(c, vec3(.055, .014, .016) + .05 * c, smoothstep(.016, -.016, body(vec2((b.x - x) * size.x, (b.y - y) * size.y - (shop ? .34 : .52)) / 1.5, h1(s + 5.), sin(w * 3.))));
      }
      float ta = .07 / max(d.z, 1e-4); vec2 cu = (p + d * ta).xy;                                          // curtains just inside
      if (!shop && !hall) { float open = .13 + .25 * h1(seed * 23.), e = min(cu.x, 1. - cu.x); vec3 cc = mix(vec3(.62, .22, .16), vec3(.72, .52, .34), step(.5, h1(seed * 29.))) * (.55 + .35 * sin(cu.x * 60.) * .5 + .2); c = mix(c, cc * .8, smoothstep(open + .02 * sin(cu.y * 6.), open - .02, e)); }
      float on = lit; vec3 col = c * vec3(1., .66, .36) * (on > .05 ? .55 + 2.1 * on : .035);
      float fr = .04 + .96 * pow(1. - max(dot(-V, N), 0.), 5.); vec3 rf = reflect(V, N);
      col += fr * (mix(vec3(.10, .035, .05), vec3(1.5, .55, .24), pow(max(dot(rf, uToHeart), 0.), 6.)) + .05) * heartGlow(vAt, uTime, uHeartAt);
      gl_FragColor = vec4(haze(col, cameraPosition, vAt), 1.);
    }`}),fr=s=>new Ft({uniforms:vi(),side:Bt,vertexShader:Js+"attribute vec4 tint; varying vec3 vAt, vN, vC; varying float vA; void main() { vAt = (modelMatrix * vec4(position, 1.)).xyz; vN = mat3(modelMatrix) * normal + 1e-4; vC = tint.rgb * tint.rgb; vA = tint.a * tint.a; gl_Position = projectionMatrix * viewMatrix * vec4(rolled(vAt), 1.); }",fragmentShader:`varying vec3 vAt, vN, vC; varying float vA; ${Fi}
    void main() { vec3 V = normalize(cameraPosition - vAt); vec3 c; ${s} gl_FragColor = vec4(c, 1.); }`}),Xs=Le?[9,22,42]:[24,60,1e9],mm=(s,e,t=1)=>s[Math.min(e>Xs[2]*t?3:e>Xs[1]*t?2:e>Xs[0]*t?1:0,s.length-1)],nM=s=>new Ft({uniforms:{...vi(),uOutside:ne.outside,uBeam:ne.beam},transparent:!0,depthWrite:!1,side:s?Ii:Bt,vertexShader:Js+"attribute vec4 tint; varying vec3 vAt, vN, vC; void main() { vAt = (modelMatrix * vec4(position, 1.)).xyz; vN = mat3(modelMatrix) * normal + 1e-4; vC = tint.rgb * tint.rgb; gl_Position = projectionMatrix * viewMatrix * vec4(rolled(vAt), 1.); }",fragmentShader:`varying vec3 vAt, vN, vC; uniform vec3 uOutside, uBeam; ${Fi}
    void main() { vec3 V = normalize(vAt - cameraPosition), N = normalize(vN); if (dot(N, V) > 0.) N = -N; float fr = pow(1. - max(dot(-V, N), 0.), ${s?"2.6":"4."}), g = max(dot(reflect(V, N), uToHeart), 0.); vec3 sky = uOutside * 1.4 + uBeam * (.25 * pow(g, 4.) + ${s?"2.6 * pow(g, 220.)":".9 * pow(g, 60.)"});
      ${s?"float thru = pow(max(dot(V, uToHeart), 0.), 3.); vec3 c = vC * (uOutside * .8 + uBeam * (.22 + .30 * max(dot(N, uToHeart), 0.) + .45 * thru)); float a = .20 + .22 * thru + .55 * fr; gl_FragColor = vec4(haze(mix(c, sky, .35 * fr) + uBeam * 2. * pow(g, 220.), cameraPosition, vAt), clamp(a + pow(g, 220.), 0., 1.));":"gl_FragColor = vec4(haze(sky, cameraPosition, vAt), .035 + .5 * fr);"} }`});async function Ba(s){return Promise.all([fetch(Oa(s+".json")).then(e=>e.json()),fetch(Oa(s+".bin.gz")).then(async e=>{const t=new Uint8Array(await e.arrayBuffer());return t[0]!==31||t[1]!==139?t.buffer:new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()})])}function no(s,e){const t=new Nt,n=pr(e,s.at.position,4,new Uint16Array(s.at.position[1])),i=new Float32Array(s.count*3);for(let r=0;r<s.count;r++)for(let o=0;o<3;o++)i[r*3+o]=s.lo[o]+n[r*4+o]/65535*s.size[o];t.setAttribute("position",new st(i,3)),t.setAttribute("normal",new st(pr(e,s.at.normal,4,new Int8Array(s.at.normal[1])),4,!0)),t.setAttribute("tint",new st(pr(e,s.at.color,4,new Uint8Array(s.at.color[1])),4,!0));const a=pr(e,s.at.light,6,new Uint16Array(s.at.light[1])).map(r=>r<<4);return t.setAttribute("town",Ic(a,3,6)),t.setAttribute("heart",Ic(a,3,6,3)),s.at.uv&&t.setAttribute("uv",Ic(pr(e,s.at.uv,2,new Uint16Array(s.at.uv[1])),2)),t.setIndex(new st(sM(e,s.at.index),1)),{g:t,pos:i,L:a}}function Wl(s,e,t){if(s==="window")return tM();if(s==="pane"||s==="glass")return nM(s==="glass");if(s==="glow")return fr("c = vC * (1.2 + 2.6 * pow(max(dot(V, normalize(vN)), 0.), 2.)) * vA * (.94 + .06 * sin(uTime * 9. + vAt.x * 5.)); c += vec3(1., .8, .5) * .9 * vA * pow(max(dot(V, normalize(vN)), 0.), 8.); c = haze(c, cameraPosition, vAt);");if(s==="ember"){const n=fr("vec3 fq = vAt * vec3(5., 3.2, 5.) - vec3(0., uTime * 2.6, 0.); fq += .7 * vec3(fn(fq * 1.7), fn(fq.zxy * 1.3 + 4.), fn(fq * 1.1 + 9.)); float lick = .62 * fn(fq) + .38 * fn(fq * 2.7 + 3.); lick = smoothstep(.22, .82, lick); c = mix(vec3(.34, .012, .004), mix(vec3(1.1, .06, .003), vec3(2.1, .34, .02), lick * lick), lick) * (.28 + .8 * uFire) * (.6 + .5 * vC.r); c = haze(c, cameraPosition, vAt);");return n.uniforms.uFire=wl,n.fragmentShader="uniform float uFire; float fh(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); } float fn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(fh(i), fh(i + vec3(1, 0, 0)), f.x), mix(fh(i + vec3(0, 1, 0)), fh(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(fh(i + vec3(0, 0, 1)), fh(i + vec3(1, 0, 1)), f.x), mix(fh(i + vec3(0, 1, 1)), fh(i + vec3(1, 1, 1)), f.x), f.y), f.z); } "+n.fragmentShader,n}return s==="beacon"?fr("float b = beat(uTime); c = vC * (.7 + 5. * b) * (.6 + .6 * max(dot(V, normalize(vN)), 0.)); c = haze(c, cameraPosition, vAt);"):s==="sun"?fr("float g = heartGlow(vAt, uTime, uHeartAt); vec2 e = (vAt.xy - uHeartAt.xy) / 21.; float r = length(e); float w = sin(atan(e.y, e.x) * 9. + r * 5. + uTime * .2) * .5 + .5; c = mix(vec3(1.75, .80, .34), vec3(1.15, .34, .15), smoothstep(.0, .95, r + .10 * w)) * g;"):s==="sign"?fr("c = vC * (1.1 + 1.3 * pow(max(dot(V, normalize(vN)), 0.), 1.5)); c = haze(c, cameraPosition, vAt);"):eM(s,e,t)}const Sl=(s,{ball:{center:e},half:[t,n,i]})=>Math.hypot(Math.max(Math.abs(s.x-e.x)-t,0),Math.max(Math.abs(s.y-e.y)-n,0),Math.max(Math.abs(s.z-e.z)-i,0));function jr(s,e,t,n,i,a=.25){for(const r of s.cells){const o=new Nt;for(const c in e.attributes)o.setAttribute(c,e.attributes[c]);o.setIndex(e.index),o.boundingSphere=new Kn(new A(...r.at),r.r+a),o.setDrawRange(...r.lod[0]);const l=new vt(o,t);l.name=s.name,l.receiveShadow=t instanceof Qr,l.matrixAutoUpdate=!1,i.push({mesh:l,lod:r.lod,ball:o.boundingSphere,half:r.half??[r.r,r.r,r.r]}),n.add(l)}}async function iM(){for(const o of["paving","tissue","weave","hide","grain"])Gs(o);const[s,e]=await Ba("street");await Promise.all(dm);const t=new Tt,n=[];let i,a;for(const o of s.meshes){const{g:l,pos:c,L:h}=no(o,e);if(jr(o,l,Wl(o.name,"street"),t,n),o.name==="ground"){const{xs:u,ys:d}=s.ground,f=u.length,p=(m,v)=>{let y=0,_=m.length-1;for(;_-y>1;){const M=y+_>>1;m[M]>v?_=M:y=M}return y},b=(m,v)=>p(d,-v)*f+p(u,m-ql(v));i=(m,v)=>{const y=b(m,v);return(c[y*3+1]+c[(y+1)*3+1]+c[(y+f)*3+1])/3};const g=Su.fromHalfFloat;a=(m,v)=>{const y=b(m,v)*6;return[(g(h[y])+g(h[y+1])+g(h[y+2]))/3,(g(h[y+3])+g(h[y+4])+g(h[y+5]))/3]}}}return{group:t,detail:(o,l)=>{for(const c of n){const{mesh:h,lod:u}=c,d=l?Math.max(Sl(o,c)*2.5,Le?Xs[1]+1:0):Sl(o,c);h.geometry.setDrawRange(...mm(u,d)),l?h.visible=!/ground|fuzz|iron|brass|cloth|paint/.test(h.name):h.visible=!0}},lamps:s.lamps,height:i,lightAt:a}}function gm(s,e){const t=new Tt,n=[];for(const a of s.meshes)jr(a,no(a,e).g,Wl(a.name,"street"),t,n);const i=n.map(a=>(a.mesh.geometry.boundingSphere=new Kn(a.ball.center.clone(),a.ball.radius),a.mesh.geometry.boundingSphere));return{group:t,detail(a){const r=ne.roll.value.z;n.forEach((o,l)=>{const{mesh:c,lod:h,ball:u}=o,d=Sl(a,o);r&&(Eu(i[l].center.copy(u.center)),i[l].radius=u.radius+u.radius**2*r*.5),c.visible=!r||d<(/brass|iron|cloth|paint|plant/.test(c.name)?Le?58:120:/wood|lime|window/.test(c.name)?Le?85:170:1e9),c.geometry.setDrawRange(...mm(h,/ashlar|wood/.test(c.name)&&d<30?0:/cloth/.test(c.name)?Math.min(d,Xs[0]+.1):d,Le?.45:1))})}}}function pr(s,[e,t],n,i){const a=new Uint8Array(s,e,t*i.BYTES_PER_ELEMENT),r=t/n,o=i.BYTES_PER_ELEMENT===2;for(let l=0,c=0;l<n;l++)for(let h=0,u=0;h<r;h++,c++){const d=o?a[c]|a[c+t]<<8:a[c];i[h*n+l]=u+=d>>>1^-(d&1)}return i}function sM(s,[e,t]){const n=new Uint8Array(s,e,t*4),i=new Uint32Array(t);for(let a=0,r=-1;a<t;a++){const o=n[a]|n[a+t]<<8|n[a+2*t]<<16|n[a+3*t]<<24,l=i[a]=r+1-(o>>>1^-(o&1));l>r&&(r=l)}return i}async function aM(){const[s,e]=await Ba("train"),t=new Map,n=s.meshes.map(i=>{const[a,r]=i.name.split("@");return t.has(r)||t.set(r,Wl(r,"train")),{p:i,piece:a,g:no(i,e).g,m:t.get(r)}});return[0,1,2].map(i=>{const a=new Tt,r=[new Tt,new Tt],o=[];a.add(...r);for(const{p:l,piece:c,g:h,m:u}of n){if(c==="nose"&&i===1)continue;const d=c==="doorF"?r[0]:c==="doorB"?r[1]:a;if(jr(l,h,u,d,o),c==="end"&&i===1){const f=new Tt;f.rotation.y=Math.PI,a.add(f),jr(l,h,u,f,o)}}for(const l of o)l.mesh.matrixAutoUpdate=!0,l.mesh.name.endsWith("pane")&&(l.mesh.renderOrder=6);return{root:a,doors:r,near(l){for(const{mesh:c,lod:h}of o)c.geometry.setDrawRange(...h[l>(Le?7.5:45)?2:l>25?1:0])}}})}async function rM(){const[s,e]=await Ba("ride"),t=new Tt,n=[],i={};for(const[o,l]of Object.entries(s.gates))i[o]={open:{value:0},at:{value:new A(...l.at)},r:{value:l.r}};for(const o of s.meshes){const[l,c]=o.name.split("@"),h=c??l;jr(o,no(o,e).g,Wl(h,"ride",c?i[l]:void 0),t,n,c?6:1.8),await new Promise(u=>setTimeout(u,12))}for(const{mesh:o}of n)o.name!=="glass"&&(o.renderOrder=1);const a=oM();return t.add(a),t.visible=!1,{group:t,detail:o=>{a.visible=o.z<-310;for(const l of n){const{mesh:c,lod:h}=l,u=Sl(o,l),d=/brass|fuzz|iron|glow|window|wood|boards/.test(c.name);c.visible=u<(d?Le?45:140:Le?260:900),c.geometry.setDrawRange(...h[u>Xs[1]*(Le?1.1:1.5)?2:u>Xs[0]*(Le?.7:1.5)?1:0])}},gates:i,line:s.line.map(o=>new A(...o)),tri:s.tri,pul:s.pul,mouth:s.mouth,stop:s.stop}}function oM(){const s=new vt(new zl(1,32,20),new Ft({side:Sn,depthWrite:!1,uniforms:vi(),vertexShader:"varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position * 500., 1.); gl_Position = p.xyww * vec4(1., 1., .99999, 1.); }",fragmentShader:`varying vec3 vD; ${Fi}
      float h2(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + 1.), f.x), f.y); }
      void main() {
        vec3 d = normalize(vD); float up = max(d.y, 0.), mu = dot(d, uToHeart), sunUp = uToHeart.y;
        const vec3 bR = vec3(5.8, 13.5, 33.1) * 1e-3; const float bM = 6.5e-3;                                   // per kilometre
        float path = 1. / (up + .15 * pow(max(93.885 - degrees(acos(up)), 3.), -1.253)), sunPath = 1. / (sunUp + .05);
        vec3 lost = exp(-(bR * 8.4 + bM * 1.25) * path), sun = exp(-(bR * 8.4 + bM * 1.25) * sunPath);
        float pR = .0597 * (1. + mu * mu), g = .78, pM = .1194 * (1. - g * g) / pow(1. + g * g - 2. * g * mu, 1.5) * (1. + mu * mu) / (2. + g * g);
        vec3 c = 15. * sun * (bR * pR + bM * pM) / (bR + bM) * (1. - lost) + sun * lost * 30. * smoothstep(.99985, .99995, mu);
        vec2 q = d.xz / (up + .22) * 1.6 + vec2(uTime * .012, 0.); float cl = vn(q) * .5 + vn(q * 2.3 + 4.) * .3 + vn(q * 5.1) * .2; cl = smoothstep(.48, .86, cl) * smoothstep(.02, .22, d.y); // breath, drifting
        c = mix(c, vec3(.92, .84, .80) * (.55 + .9 * pow(max(mu, 0.), 6.)), cl * .55);
        vec3 low = mix(uShade, uWarm, .55 * pow(max(mu, 0.), 3.) + .45 * pow(max(mu, 0.), 14.)); c = mix(low, c, smoothstep(-.03, .20, d.y));
        gl_FragColor = vec4(c, 1.); }`}));return s.frustumCulled=!1,s.name="sky",s.renderOrder=5,s}function Ic(s,e,t=e,n=0){const i=s.length/t,a=new Float32Array(i*e);for(let r=0;r<i;r++)for(let o=0;o<e;o++)a[r*e+o]=Su.fromHalfFloat(s[r*t+n+o]);return new st(a,e)}const ql=s=>-.004*Math.max(-s-14,0)**2,io=[[-9.4,-8.2,5.7],[9.9,-5.2,5.45],[10.6,-24,6],[-10,-26,6],[8.4,-38,5.7],[-14.5,-40,6.5],[-9.5,9,6.2],[10,10,6.2],[-13.6,.4,5.2],[14.2,2.6,5.4],[-1.2,23,6.8],[6.35,-16.9,1.95],[-5.6,-17,1.6],[-5.25,-5.7,1.5],[-6.2,-3.9,1.4],[4.95,-1,.75],[5.5,-7.2,.7],[-4.45,.4,.35],[-4.25,-2,.2],[4.35,-9.2,.2],[4.35,3.5,.2],[-4.35,8.6,.2],[3.9,14.5,.2]],lM={skin:["hide",5,.1,{roughness:.5,sheen:.55,sheenRoughness:.45,sheenColor:new ye(.9,.28,.16)}],eye:["hide",1,0,{roughness:.25,clearcoat:1,clearcoatRoughness:.03}],hair:["grain",4,.5,{roughness:.42,sheen:.4,sheenRoughness:.35,sheenColor:new ye(.6,.16,.1)}],coat:["hide",4.5,.55,{roughness:.68,clearcoat:.06,clearcoatRoughness:.45,sheen:.3,sheenColor:new ye(.7,.1,.07)}],cloth:["weave",7,.35,{roughness:.92,sheen:.8,sheenRoughness:.5,sheenColor:new ye(.55,.12,.08)}],knit:["weave",3.4,.9,{roughness:.98,sheen:.9,sheenRoughness:.6,sheenColor:new ye(.7,.55,.4)}],satin:["hide",5,.22,{roughness:.62,sheen:.45,sheenRoughness:.4,sheenColor:new ye(.42,.28,.5)}],fleece:["weave",5,.55,{roughness:.97,sheen:.8,sheenRoughness:.6,sheenColor:new ye(.6,.45,.34)}],cotton:["weave",8,.3,{roughness:.95,sheen:.4,sheenRoughness:.6,sheenColor:new ye(.42,.28,.4)}],cloth2:["weave",8,.35,{roughness:.9,sheen:.3,sheenColor:new ye(.32,.24,.42)}],denim:["weave",9,.5,{roughness:.95,sheen:.25,sheenRoughness:.6,sheenColor:new ye(.3,.34,.26)}],enamel:["hide",3,.06,{roughness:.26,clearcoat:.8,clearcoatRoughness:.08}],steel:["hide",2,.25,{roughness:.42,metalness:1}],trim:["weave",7,.4,{roughness:.85}],leather:["hide",3.2,.7,{roughness:.55,clearcoat:.12,clearcoatRoughness:.5}],brass:["hide",2,.25,{roughness:.4,metalness:1}],rubber:["hide",3,.5,{roughness:.8}]},ds={used:{color:new ye(.16,.06,.12),glow:new ye(.62,.17,.34)},fresh:{color:new ye(.62,.81,.89),glow:new ye(.62,.88,1)}};function Tl(s,e){if(s==="jar")return new un({color:16774378,transparent:!0,opacity:.2,roughness:.03,clearcoat:1,clearcoatRoughness:.02,depthWrite:!1,envMapIntensity:1.6});if(s==="flame")return new gs({color:new ye(7,3.4,1.1)});if(s.startsWith("oxygen")){const o=+s.slice(6),l=new un({color:13625842,roughness:.15,clearcoat:1,emissive:new ye(.62,.88,1),emissiveIntensity:1.1});return l.userData.jar=o,l}if(s==="lens"){const o=new un({vertexColors:!0,transparent:!0,opacity:.92,roughness:.04,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.5});return o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb *= vColor.rgb;")},o}if(s==="charge")return new un({color:10466536,roughness:.12,clearcoat:1,emissive:new ye(.35,.5,1),emissiveIntensity:.12});const[t,n,i,a]=lM[s],r=new un({vertexColors:!0,...a,...Le?{sheen:s==="skin"?a.sheen:0,clearcoat:s==="eye"?1:0}:{}});return r.onBeforeCompile=o=>{rm(o),Object.assign(o.uniforms,{uTile:{value:Gs(t)},uLantern:ne.lantern,uLanternPower:ne.lanternPower,...e?{uDye:{value:new ye(...e)}}:{}}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRest, vRestN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position; vRestN = normal;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vRest, vRestN; uniform sampler2D uTile; uniform vec3 uLantern; uniform float uLanternPower; float high = .5; ${e?"uniform vec3 uDye;":""}
        float tri(vec3 p, vec3 n) { vec3 w = pow(abs(n), vec3(5.)); w /= w.x + w.y + w.z; return texture2D(uTile, p.zy).z * w.x + texture2D(uTile, p.xz).z * w.y + texture2D(uTile, p.xy).z * w.z; }`).replace("#include <color_fragment>",`high = tri(vRest * ${n.toFixed(2)}, normalize(vRestN)); diffuseColor.rgb *= ${e?"uDye * clamp(max(dot(vColor.rgb, vec3(.5, .5, .2)), vColor.b * .8) * 5., .25, 1.4)":"vColor.rgb"} * mix(1., .55 + .9 * high, ${Math.min(i,.8).toFixed(2)});`).replace("#include <roughnessmap_fragment>",`float roughnessFactor = clamp(roughness + (.5 - high) * ${(.3*Math.min(i+.3,1)).toFixed(2)}, .06, 1.);`).replace("#include <normal_fragment_maps>",`
        { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), a = cross(py, normal), b = cross(normal, px); float det = dot(px, a), fade = 1. / (1. + .05 * dot(vViewPosition, vViewPosition));
          vec2 dh = vec2(dFdx(high), dFdy(high)) * ${(i*.0035).toFixed(5)} * fade; normal = normalize(abs(det) * normal - sign(det) * (dh.x * a + dh.y * b)); }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        float ao = vColor.a, soft = ao * ao * .45 + ao * .55;
        reflectedLight.indirectDiffuse *= soft; reflectedLight.indirectSpecular *= soft; reflectedLight.directSpecular *= mix(.35, 1., ao)${s==="eye"||s==="brass"||s==="steel"?"":" * .45; reflectedLight.indirectSpecular *= .6"};
        vec3 nW = inverseTransformDirection(normal, viewMatrix), tl = uLantern - vAt; float dl = dot(tl, tl);
        reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1., .56, .24) * uLanternPower * (.25 + .75 * max(dot(nW, normalize(tl)), 0.)) / (dl * 9. + .5) * ao;
        ${s==="skin"?`// light that enters skin comes back out redder, just past the edge of the shadow
        float lk = dot(nW, uToHeart); reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1.0, .22, .10) * smoothstep(-.55, .05, lk) * smoothstep(.45, -.05, lk) * .55 * ao;`:""}`)},r.customProgramCacheKey=()=>"courier-"+s+(e?"-dyed":""),r}const cM=new A(1,0,0),mr=new A(0,1,0),hM=new A(0,0,1),Hn=new an,ri=new an,uM=new an,Kt=new A,dn=new A,gr=new A,oi=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),dM=Math.PI/180;function Ia(s){const e=s.length,t=n=>{const i=s[(n%e+e)%e];return[i[0]+Math.floor(n/e),i[1]*dM]};return n=>{n-=Math.floor(n);let i=e-1;for(;i>0&&s[i][0]>n;)i--;const[a,r]=t(i),[o,l]=t(i+1),[c,h]=t(i-1),[u,d]=t(i+2),f=o-a,p=(n-a)/f,b=(l-h)/(o-c)*f,g=(d-r)/(u-a)*f,m=p*p,v=m*p;return(2*v-3*m+1)*r+(v-2*m+p)*b+(3*m-2*v)*l+(v-m)*g}}const Nc={thigh:Ia([[0,36],[.12,56],[.24,44],[.33,29],[.5,6],[.66,-20],[.78,-14],[.9,12]]),knee:Ia([[0,104],[.12,78],[.24,30],[.33,18],[.41,33],[.5,37],[.66,14],[.78,66],[.9,108]]),sole:Ia([[0,58],[.12,30],[.24,2],[.33,-7],[.5,2],[.66,46],[.78,80],[.9,88]])},Uc={thigh:Ia([[0,21],[.1,29],[.19,26],[.35,12],[.5,-2],[.65,-14],[.76,-17],[.83,-10],[.91,6]]),knee:Ia([[0,56],[.1,22],[.19,7],[.31,15],[.5,8],[.65,11],[.76,32],[.83,50],[.91,64]]),sole:Ia([[0,12],[.1,-10],[.19,-17],[.27,-2],[.5,0],[.65,6],[.76,27],[.83,40],[.91,34]])};function fM(s,e){let t=s/(Math.PI*2)-.495;t-=Math.round(t);const n=e/2,i=Math.abs(t);return .495+Math.sign(t)*(i<n?i*.33/e:.165+(i-n)*.335/(.5-n))}function Wh(s,e){const t=s.attributes.position,n=s.attributes.normal,i=s.index,a=new Int32Array(t.count),r=new Map,o=[];for(let l=0;l<t.count;l++){const c=n.getX(l),h=n.getY(l),u=n.getZ(l),d=Math.abs(c),f=Math.abs(h),p=Math.abs(u),b=d>f&&d>p?c>0?0:1:f>p?h>0?2:3:u>0?4:5,g=(((Math.floor(t.getX(l)/e+.5)+2048)*4096+Math.floor(t.getY(l)/e)+1024)*4096+Math.floor(t.getZ(l)/e)+2048)*6+b,m=r.get(g);m===void 0?(r.set(g,l),a[l]=l):a[l]=m}for(let l=0;l<i.count;l+=3){const c=a[i.getX(l)],h=a[i.getX(l+1)],u=a[i.getX(l+2)];c!==h&&h!==u&&c!==u&&o.push(c,h,u)}s.setIndex(o)}const pM=(s,e)=>{const t=s.index;Wh(s,e);const n=s.index;return s.setIndex(t),n},Sf=s=>{const e=new Nt;for(const t in s.attributes)e.setAttribute(t,s.attributes[t]);return e.morphAttributes=s.morphAttributes,e.morphTargetsRelative=s.morphTargetsRelative,e.setIndex(s.index),e.boundingSphere=s.boundingSphere,e.boundingBox=s.boundingBox,e},Fc=new Map;function Bo(s,e,t){const n=e.attributes.position.count,i=new Float32Array(n*4);for(let a=0;a<n;a++)i.set([...t,1],a*4);return e.setAttribute("color",new st(i,4)),new vt(e,Tl(s))}const Ga={file:"courier.glb",size:.8,feet:2,arms:.24,smile:.3,walk:.62,run:{from:.9,to:1.6,stride:1.18,duty:.27,hip:[.395,.02,3.08]}},$s={file:"guardian.glb",size:1.07,feet:0,arms:.06,smile:0,stern:!0,walk:1.4,run:{from:1.9,to:2.9,stride:2.6,duty:.31,hip:[.941,.031,3.08]}},mM={R:[[.005,-.25,.085],[-.25,.035,.095]],L:[[.01,-.25,.11],[-.24,.085,.11]]},Tf=1.5;class Xl{constructor(e,t){this.build=e,this.role=t}cuts=[];far=!1;detail(e){const t=e>(this.far?2.9:3.3);if(t!==this.far){this.far=t;for(const[n,i,a]of this.cuts)n.setIndex(t?a:i)}}root=new Tt;heading=0;speed=0;look=new A(0,1.2,10);fold=0;mood=0;joy=0;crouch=0;brace=0;pressed=0;hop=0;hopAt=0;e={joy:0,crouch:0,brace:0,pressed:0,lean:0,was:0};hands={L:{at:new A,dir:new A,on:!1,k:0},R:{at:new A,dir:new A,on:!1,k:0}};top=new A;folded=0;warm=0;j={};phase=0;turn=0;blink=2;gaze=new Re;head=new Re;face;oxygen=[];cargo=["none","none","none","none"];scarf=[];swing={x:0,z:0,vx:0,vz:0};lastV=new A;lastP=new A;lamp=new A;async load(){const e=this.build.file;Fc.has(e)||Fc.set(e,new Au().setMeshoptDecoder(Ru).loadAsync(Oa(e)).then(r=>r.scene));const t=await Fc.get(e),n=lm(t),i=this.role;if(n.scale.setScalar(this.build.size),this.root.add(n),this.root.updateMatrixWorld(!0),n.traverse(r=>{if(r instanceof La){const o=r.material.name,l=Tl(o,i?.dye[o]);if(r.userData.stuff=o,i){this.borrow(r,o,l,i);return}r.geometry=Sf(r.geometry),r.material=l;const c=r.geometry.attributes.position.count;if(r.geometry.attributes.color||r.geometry.setAttribute("color",new st(new Uint8Array(c*4).fill(255),4,!0)),Le&&!/lens|flame|jar/.test(o)){const h=r.geometry,u=r.morphTargetInfluences?.length,d=h.index;Wh(h,o==="eye"?.006:o.startsWith("oxygen")||u?.012:/rubber|cloth2/.test(o)?.003:o==="hair"?.009:.019);const f=h.index;h.setIndex(d),Wh(h,o==="eye"?.002:o.startsWith("oxygen")?.003:u?.006:/rubber|cloth2/.test(o)?.002:o==="hair"?.006:.011),this.cuts.push([h,h.index,f])}r.frustumCulled=!1,r.castShadow=o!=="jar"&&o!=="flame"&&!o.startsWith("oxygen"),r.receiveShadow=r.castShadow,Le&&!/cotton|denim|coat|cloth|hair/.test(o)&&(r.castShadow=!1),r.morphTargetInfluences?.length&&(this.face=r),l.userData.jar!==void 0&&(this.oxygen[l.userData.jar]=l),o==="jar"&&(r.renderOrder=2)}else if(r.isBone){const o=new an;r.parent.getWorldQuaternion(o),this.j[r.name]={bone:r,rest:r.quaternion.clone(),up:o,down:o.clone().invert(),restPos:r.position.clone()}}}),!this.j.scarf1)return;for(let r=1;r<=5;r++)this.scarf.push(this.point(`scarf${r}`));const a=this.scarf[4].p.clone().addScaledVector(Kt.subVectors(this.scarf[4].p,this.scarf[3].p),.92);this.scarf.push({p:a,old:a.clone(),rest:a.clone(),len:0});for(let r=0;r<5;r++)this.scarf[r].len=this.scarf[r].p.distanceTo(this.scarf[r+1].p)}borrow(e,t,n,i){const a=e.geometry,r=a.attributes.position;a.attributes.color||a.setAttribute("color",new st(new Uint8Array(r.count*4).fill(255),4,!0));const o=a.userData.cuts??=[t==="eye"?.002:.008,t==="eye"?.006:/rubber|cloth2/.test(t)?.003:t==="hair"?.009:.017].map(u=>pM(a,u)),[l,c]=o.map(u=>{const d=[];for(let f=0;f<u.count;f+=3){const p=u.getX(f);i.drop(t,r.getX(p),r.getY(p),r.getZ(p))||d.push(u.getX(f),u.getX(f+1),u.getX(f+2))}return new st(new Uint32Array(d),1)}),h=Sf(a);if(h.setIndex(c),t==="cotton"){const u=a.attributes.color.clone();for(let d=0;d<u.count;d++)u.setW(d,Math.max(u.getW(d),.78));h.setAttribute("color",u)}e.geometry=h,e.material=n,e.frustumCulled=!1,e.visible=l.count>0,this.far=!0,this.cuts.push([h,l,c]),e.morphTargetInfluences?.length&&(this.face=e)}put_on(){this.root.updateMatrixWorld(!0);for(const{bone:e,stuff:t,g:n}of this.role.wear){const i=n.attributes.color;for(let o=0;o<i.count;o++)i.setW(o,Math.max(i.getW(o),.5));const a=this.j[e].bone,r=new vt(n,Tl(t));r.matrixAutoUpdate=!1,r.matrix.copy(a.matrixWorld).invert().multiply(this.root.children[0].matrixWorld),a.add(r)}}point(e){const t=this.j[e].bone.getWorldPosition(new A);return{p:t,old:t.clone(),rest:t.clone(),len:0}}set(e,t=0,n=0,i=0){const a=this.j[e];Hn.setFromAxisAngle(mr,n).multiply(ri.setFromAxisAngle(cM,t)).multiply(ri.setFromAxisAngle(hM,i)),a.bone.quaternion.copy(a.down).multiply(Hn).multiply(a.up).multiply(a.rest)}sit=0;seat=.47;astride=0;seated=0;carry(e,t){this.root.position.applyMatrix4(e),this.root.rotation.y+=t,this.heading+=t,this.lastP.applyMatrix4(e),this.look.applyMatrix4(e),this.lamp.applyMatrix4(e);for(const n of this.scarf)n.p.applyMatrix4(e),n.old.applyMatrix4(e);for(const n of[this.hands.L,this.hands.R])n.at.applyMatrix4(e)}wind(e){for(const t of this.scarf)t.old.addScaledVector(e,.05)}place(e,t){const n=new Fe().makeRotationY(t-this.root.rotation.y).multiply(new Fe().makeTranslation(this.root.position.clone().negate())).premultiply(new Fe().makeTranslation(e));this.carry(n,t-this.root.rotation.y),this.heading=t,this.speed=0}update(e,t,n){const i=this.speed,a=Math.min(i/1.5,1),r=Je.smoothstep(i,this.build.run.from,this.build.run.to),o=this.build.run,l=this.e,c=Je.lerp(this.build.walk*(.6+.4*i/1.65),o.stride*(.8+.2*i/3.6),r);this.phase+=e*i*Math.PI*2/c;for(const R of["joy","crouch","brace","pressed"])l[R]=oi(l[R],this[R],7,e);this.pressed=0,this.seated=oi(this.seated,this.sit,6,e);const h=this.seated;l.lean=oi(l.lean,Je.clamp((i-l.was)/Math.max(e,.001)*.022,-.17,.12),9,e),l.was=i;const u=this.phase,d=Math.sin(t*1.9),f=Math.sin(t*.55)*(1-a);let p=this.heading-this.root.rotation.y;p=Math.atan2(Math.sin(p),Math.cos(p));const b=p*(1-Math.exp(-13*e));this.root.rotation.y+=b,this.turn=oi(this.turn,Je.clamp(b/Math.max(e,.001),-4,4),8,e);const g=this.j.hips.bone;g.position.copy(this.j.hips.restPos);const m=.05*a+.07*r+l.lean+.1*l.brace;this.set("hips",m,(.16+.04*r)*a*Math.sin(u),.045*a*Math.sin(u)+.035*f),this.set("spine",.03*a+.06*r+.42*l.crouch+.06*l.brace+.01*d,-.12*a*Math.sin(u),-.03*f-.05*this.turn*.3*a),this.set("chest",.02*a+.05*r+.3*l.crouch+.016*d+.02*a*Math.cos(2*u),-(.16+.14*r)*a*Math.sin(u),-.045*a*Math.sin(u)-.02*f);for(const[R,N]of[["L",0],["R",Math.PI]]){const F=u+N,U=R==="L"?-1:1,L=F/(Math.PI*2),O=fM(F,o.duty),B=(ie,j)=>ie+(j-ie)*r,D=l.crouch*(1-a),K=B(-Uc.thigh(L)*a-m,-Nc.thigh(O)-m)-1.35*D-(1.5-.22*this.astride)*h,G=B(Uc.knee(L)*a,Nc.knee(O))+2.15*D+(1.45+.35*this.astride)*h,V=(1-a)*.05*f*U;this.set("thigh"+R,K-V*.6,.3*U*this.astride*h,-.02*U+V*.4),this.set("shin"+R,G+Math.max(V,0)*1.4);const de=L-Math.floor(L);this.set("foot"+R,B(Uc.sole(L)*a,Nc.sole(O))-K-G-m),this.set("toe"+R,B(-.5*a*Math.max(0,1-Math.abs(de-.75)/.12),-.6*Math.max(0,1-Math.abs(O-.62)/.12)));const ge=Math.sin(F-.25);this.set("arm"+R,(.4+.28*r)*a*ge+.1*r+.02*d,0,U*(-this.build.arms+.02*d+.05*a+.07*r)),this.set("fore"+R,-(.16+.1*a+1.32*r)-.24*a*Math.max(-ge,0)+.22*r*Math.max(ge,0),U*-(.12+.22*r),U*-.05),this.set("hand"+R,-.1+.1*a*Math.cos(F),0,0),this.set("finger"+R,-.25-.75*r,0,U*-.22)}this.folded=oi(this.folded,this.fold,this.fold?3.2:9,e),this.warm=oi(this.warm,this.mood,1.8,e),this.folded>.002&&this.cross(Je.smoothstep(this.folded,0,1)),this.root.position.y=n(this.root.position.x,this.root.position.z),g.position.y+=0,this.root.updateMatrixWorld(!0);let v=1/0;for(const R of["L","R"])v=Math.min(v,this.j["foot"+R].bone.getWorldPosition(Kt).y-.1*this.build.size,this.j["toe"+R].bone.getWorldPosition(dn).y-.03*this.build.size);this.hop>0&&(this.hopAt+=e/.36)>=1&&(this.hopAt=0,this.hop--);const y=this.hop>0?4*this.hopAt*(1-this.hopAt)*.1:0;if(this.root.position.y+=this.root.position.y-v,h>.002){const R=g.getWorldPosition(Kt).y-n(this.root.position.x,this.root.position.z),N=this.seat+.085*this.build.size;this.root.position.y+=Math.max(N-R,-.04)*h}const _=n(this.root.position.x,this.root.position.z)+o.hip[0]+o.hip[1]*Math.cos(2*u-o.hip[2])-g.getWorldPosition(Kt).y;this.root.position.y+=(o.hip[0]?_*r:0)+y,this.role||(this.root.updateMatrixWorld(!0),["L","R"].forEach((R,N)=>{const F=ne.feet.value[N+this.build.feet];this.j["toe"+R].bone.getWorldPosition(F),this.j["foot"+R].bone.getWorldPosition(Kt),F.lerp(Kt,.35),F.y-=.05})),this.root.updateMatrixWorld(!0);for(const R of["L","R"]){const N=this.hands[R];N.k=oi(N.k,N.on?1:0,N.on?6:5,e),N.on=!1,N.k>.004&&this.reach(R,N.at,N.dir,Je.smoothstep(N.k,0,.97))}this.root.updateMatrixWorld(!0),this.j.head.bone.getWorldPosition(Kt).y+=.13,dn.subVectors(this.look,Kt),Hn.setFromAxisAngle(mr,-this.root.rotation.y),dn.applyQuaternion(Hn);const M=Math.atan2(dn.x,dn.z),w=-Math.atan2(dn.y,Math.hypot(dn.x,dn.z)),x=Math.abs(M)>1.9;this.head.set(oi(this.head.x,x?0:Je.clamp(M,-1,1)*.72,5,e),oi(this.head.y,x?0:Je.clamp(w,-.5,.4)*.65,5,e)),this.gaze.set(oi(this.gaze.x,x?0:Je.clamp(M-this.head.x,-.34,.34),22,e),oi(this.gaze.y,x?0:Je.clamp(w-this.head.y,-.22,.25),22,e)),this.set("neck",this.head.y*.35-.04*a-.1*r-l.lean*.6+.1*l.pressed,this.head.x*.35),this.set("head",this.head.y*.65-.05*a-.05*r+.09*l.pressed-.02*a*Math.cos(2*u)-.008*d,this.head.x*.65,.05*f+.03*a*Math.sin(u)-.1*this.head.x*.4),(this.blink-=e)<-.16&&(this.blink=Math.random()<.18?.12:1.6+Math.random()*3.4);const S=Math.max(this.blink<0?Math.sin(-this.blink/.16*Math.PI):0,l.joy*.96);for(const R of["L","R"])this.set("eye"+R,this.gaze.y,this.gaze.x),this.set("lid"+R,-.17+this.gaze.y*.55+S*1.02),this.set("brow"+R,S*.03-.03+(this.build.stern?.03*(1-this.warm):0)),this.j["brow"+R].bone.position.copy(this.j["brow"+R].restPos).y+=.004+.003*Math.sin(t*.7+(R==="L"?1:0))-.006*S-(this.build.stern?.006-.008*this.warm:0);this.face&&(this.face.morphTargetInfluences[0]=this.build.stern?.9*this.warm:this.build.smile+.25*a+.15*Math.sin(t*.43)+.45*l.joy-.25*l.crouch),this.root.updateMatrixWorld(!0),this.dangle(e,t);const C=Kr(t);this.oxygen.forEach((R,N)=>{const F=this.cargo[N];R.visible=F!=="none",F!=="none"&&(R.color.copy(ds[F].color),R.emissive.copy(ds[F].glow),R.emissiveIntensity=.95+.35*C+.12*Math.sin(t*2.3+N*1.7))})}hold(e,t,n){const i=this.hands[e];i.k<.05&&i.at.copy(t),i.at.lerp(t,.5),i.dir.copy(n).normalize(),i.on=!0}slots=[];slot(e,t){return this.j.chest.bone.localToWorld(t.copy(this.slots[e]))}jar(){const e=[],t=new mi,n=new A,i=[];this.root.updateMatrixWorld(!0),this.root.traverse(h=>{h instanceof La&&i.push([h.userData.stuff,h])});const a=(h,u)=>h.getVertexPosition(u,n).applyMatrix4(h.matrixWorld);for(let h=0;h<4;h++){const u=i.find(([f])=>f===`oxygen${h}`)[1],d=new mi;for(let f=0;f<u.geometry.attributes.position.count;f++)d.expandByPoint(a(u,f));h||t.copy(d),this.slots[h]=this.j.chest.bone.worldToLocal(d.getCenter(new A))}const r=t.getCenter(new A),o=t.getSize(new A),l=h=>Math.hypot(h.x-r.x,h.z-r.z)<Math.max(o.x,o.z)*.95&&Math.abs(h.y-r.y)<o.y*1.15;let c=1/0;for(const[h,u]of i){if(!/^(jar|oxygen0|brass)$/.test(h))continue;const d=u.geometry.index,f=[];for(let p=0;p<d.count;p+=3){const b=[0,1,2].map(g=>a(u,d.getX(p+g)).clone());if(b.every(l))for(const g of b)f.push(g.x-r.x,g.y,g.z-r.z),c=Math.min(c,g.y)}if(f.length){const p=new Nt;p.setAttribute("position",new Rt(f,3)),e.push({name:h,g:p})}}for(const{g:h}of e)h.translate(0,-c,0),h.computeVertexNormals();return e}crown(e,t=1){return this.j.head.bone.localToWorld(e.copy(this.top).multiplyScalar(t))}swingTo(e,t,n,i){e.parent.getWorldQuaternion(ri),Hn.identity().slerp(uM.setFromUnitVectors(t.normalize(),n.normalize()),i).multiply(ri),e.quaternion.premultiply(Hn.premultiply(ri.invert())),e.updateWorldMatrix(!1,!0)}reach(e,t,n,i){const a=this.j["arm"+e].bone,r=this.j["fore"+e].bone,o=this.j["hand"+e].bone,l=this.j["finger"+e].bone,c=a.getWorldPosition(new A),h=r.getWorldPosition(new A),u=o.getWorldPosition(new A),d=c.distanceTo(h),f=h.distanceTo(u),p=new A().subVectors(t,c),b=Je.clamp(p.length(),Math.abs(d-f)+.02,(d+f)*.985);p.normalize();const g=this.root.rotation.y,m=e==="R"?1:-1,v=new A(Math.cos(g)*m*.7,-1,-Math.sin(g)*m*.7);v.addScaledVector(p,-v.dot(p)).normalize();const y=Je.clamp((d*d+b*b-f*f)/(2*d*b),-1,1),_=c.clone().addScaledVector(p,d*y).addScaledVector(v,d*Math.sqrt(1-y*y)),M=c.clone().addScaledVector(p,b);this.swingTo(a,h.clone().sub(c),_.clone().sub(c),i),r.getWorldPosition(h),o.getWorldPosition(u),this.swingTo(r,u.clone().sub(h),M.clone().sub(h),i),o.getWorldPosition(u),l.getWorldPosition(h),this.swingTo(o,h.sub(u),n.clone(),i)}cross(e){for(const t of["L","R"]){const n=t==="R"?1:-1,i=this.j["arm"+t],a=this.j["fore"+t],r=this.j["hand"+t],[o,l]=mM[t],c=(b,g,m)=>new an().setFromUnitVectors(Kt.copy(g.restPos).applyQuaternion(g.up).normalize(),dn.set(m[0]*n,m[1],m[2]).normalize()),h=c(i,a,o),u=c(a,r,l),d=gr.set(l[0]*n,l[1],l[2]).normalize();u.premultiply(Hn.setFromAxisAngle(d,Tf*.5*n));const f=ri.setFromAxisAngle(d,Tf*.5*n).multiply(u).clone().premultiply(Hn.setFromAxisAngle(mr,(t==="R"?-.75:-.45)*n)),p=(b,g)=>b.bone.quaternion.slerp(Hn.copy(b.down).multiply(g).multiply(b.up).multiply(b.rest),e);p(i,h),p(a,h.clone().invert().multiply(u)),p(r,u.clone().invert().multiply(f)),ri.identity(),p(this.j["finger"+t],ri)}}dangle(e,t){const n=this.root,i=gr.subVectors(n.position,this.lastP).divideScalar(Math.max(e,.001));i.length()>12&&i.set(0,0,0),this.lastP.copy(n.position),Hn.setFromAxisAngle(mr,-n.rotation.y);const a=dn.subVectors(i,this.lastV).divideScalar(Math.max(e,.001)).clampLength(0,14).applyQuaternion(Hn);this.lastV.copy(i);const r=this.swing,o=1.5,l=Math.min(e,1/30);r.vx+=(-46*r.x-o*r.vx+a.z*1.3+2.4*Math.min(this.speed,2)*Math.cos(this.phase*2))*l,r.vz+=(-46*r.z-o*r.vz-a.x*1.3-1.6*Math.min(this.speed,2)*Math.sin(this.phase))*l,r.x=Je.clamp(r.x+r.vx*l,-.7,.7),r.z=Je.clamp(r.z+r.vz*l,-.35,.7),this.set("lantern",r.x,0,r.z),this.j.lantern.bone.getWorldPosition(this.lamp),this.lamp.y-=.11*this.build.size;const c=this.j.chest,h=c.bone.matrixWorld,u=.5+.5*Math.sin(t*.9)+5*ne.gust.value,d=(p,b)=>(b.copy(p).sub(this.chestRest).divideScalar(this.build.size).applyQuaternion(ri.copy(this.chestQ).invert()).applyMatrix4(h),b),f=this.scarf;if(f.length){for(let p=0;p<f.length;p++){const b=f[p];if(d(b.rest,Kt),p===0||b.p.distanceToSquared(Kt)>1){b.p.copy(Kt),p&&b.old.copy(Kt);continue}dn.subVectors(b.p,b.old).multiplyScalar(.9),b.old.copy(b.p),b.p.add(dn),b.p.y-=5*l*l,b.p.addScaledVector(Kt.sub(b.p),1-Math.exp(-(9-p*1.3)*l)),dn.set(Math.sin(t*2.1+p),.3,-1).multiplyScalar((.5*u+.35*this.speed)*p*.0011),b.p.add(dn)}for(let p=0;p<5;p++)for(let b=1;b<f.length;b++){Kt.subVectors(f[b].p,f[b-1].p);const g=Kt.length()||1;f[b].p.addScaledVector(Kt,(f[b-1].len-g)/g)}ri.setFromAxisAngle(mr,n.rotation.y),gr.set(0,0,1).applyQuaternion(ri);for(let p=1;p<f.length;p++){d(f[p].rest,Kt);const b=dn.subVectors(f[p].p,Kt).dot(gr);b<-.004&&f[p].p.addScaledVector(gr,-.004-b)}for(let p=0;p<5;p++){const b=this.j[`scarf${p+1}`],g=b.bone;g.parent.updateWorldMatrix(!1,!1);const m=g.parent.getWorldQuaternion(new an);Kt.set(0,1,0).applyQuaternion(b.rest).applyQuaternion(m),dn.subVectors(f[p+1].p,f[p].p).normalize(),Hn.setFromUnitVectors(Kt,dn),g.quaternion.copy(m).invert().multiply(Hn).multiply(m).multiply(b.rest),g.updateMatrixWorld(!0)}}}chestRest=new A;chestQ=new an;settle(){this.role&&this.put_on(),this.j.chest.bone.getWorldPosition(this.chestRest),this.j.chest.bone.getWorldQuaternion(this.chestQ);const e=this.j.head.bone,t=e.getWorldPosition(new A).sub(this.root.position),n=this.build.size;let i=0;this.root.traverse(a=>{if(!(a instanceof La))return;const r=a.geometry.attributes.position;for(let o=0;o<r.count;o+=3)Math.abs(r.getX(o)*n-t.x)<.05&&Math.abs(r.getZ(o)*n-t.z)<.05&&(i=Math.max(i,r.getY(o)*n))}),this.top.copy(t).setY(i).add(this.root.position),e.worldToLocal(this.top)}}const Go=(s,e)=>s+Math.random()*(e-s),In=new A,vr=new A;class gM{constructor(e,t){this.him=e,this.her=t}now="none";indoors=!1;t=0;nextPat=5;nextGust=24;nextLinger=9;touched=0;goal=new A;going=!1;face=0;task=null;get still(){return this.now==="linger"}get busy(){return this.now==="pat"||this.now==="shield"||this.now==="wait"}start(e){this.now=e,this.t=0,this.touched=0}update(e,t,n,i){const{him:a,her:r}=this,o=a.root.position,l=r.root.position,c=Math.hypot(l.x-o.x,l.z-o.z),h=t===0;if(this.t+=e,this.going=!1,r.joy=r.crouch=0,a.brace=0,ne.gust.value+=((this.now==="shield"&&this.t>.5&&this.t<4.2?1:0)-ne.gust.value)*(1-Math.exp(-2.6*e)),this.task){this.now="none",this.going=!0,this.goal.copy(this.task.at),this.face=this.task.face,this.nextPat=Math.max(this.nextPat,6);return}if(!i){this.busy&&(this.now="none");return}h&&this.busy&&(this.now="none"),this.indoors&&(this.now==="shield"||this.now==="linger")&&(this.now="none"),this.now==="none"&&(h?(this.nextPat=Math.max(this.nextPat,4),!this.indoors&&a.speed>1&&(this.nextLinger-=e)<0&&(this.nextLinger=Go(18,30),this.start("linger"))):(this.nextPat-=e,this.nextGust-=e,c>2.4?this.start("wait"):!this.indoors&&this.nextGust<0&&t>2.5?(this.nextGust=Go(45,75),this.start("shield")):this.nextPat<0&&(this.nextPat=Go(24,40),this.start("pat"))));const u=a.root.rotation.y,d=Math.sin(u),f=Math.cos(u),p=n>0?"R":"L",b=n>0?"L":"R";if(this.now==="linger")this.face=Math.atan2(Math.sign(l.x||1),-.35),r.look.set(l.x+Math.sin(this.face)*5,l.y+2.6,l.z+Math.cos(this.face)*5),(this.t>2.8||c>6||!a.speed&&this.t>.8)&&(this.now="none");else if(this.now==="wait")a.heading=Math.atan2(l.x-o.x,l.z-o.z),a.look.set(l.x,l.y+.9,l.z),r.look.set(o.x,o.y+1.7,o.z),this.going=!0,this.goal.set(o.x+(l.x-o.x)/c*.78,0,o.z+(l.z-o.z)/c*.78),this.face=a.heading+Math.PI,this.t>.3&&a.hold("R",In.set(o.x+d*.5+f*.2,o.y+1.12,o.z+f*.5-d*.2),vr.set(d,-.15,f)),c<.95?(r.hop=1,this.start("pat"),this.nextPat=Go(24,40)):this.t>7&&(this.now="none");else if(this.now==="pat"){this.going=!0;const g=(l.x-o.x)/c,m=(l.z-o.z)/c;if(this.goal.set(o.x+g*.76,0,o.z+m*.76),this.face=Math.atan2(-g+d*.8,-m+f*.8),a.look.set(l.x,l.y+.95,l.z),a.mood=1,r.look.set(o.x,o.y+1.75,o.z),c<.92&&this.t<5){const v=g*f-m*d>0?"R":"L",y=this.t-.9,_=y>0&&this.t<4.2?1:0,M=Je.smoothstep(this.t,4.2,4.9);this.touched+=e,r.crown(In),In.x-=g*(.1+.035*_*Math.sin(y*7)),In.z-=m*(.1+.035*_*Math.sin(y*7)),In.y+=.05+(_?.012*Math.cos(y*14):.05)+.16*M,In.x-=g*.34*M,In.z-=m*.34*M,a.hold(v,In,vr.set(g,-.22,m)),this.touched>.7&&!M&&(r.joy=1,r.pressed=1+.6*Math.sin(y*7))}this.t>4.2&&(r.joy=1),this.t>5&&this.touched>1?(r.hop=2,this.now="none"):this.t>7&&(this.now="none")}else if(this.now==="shield"){const g=ne.heartAt.value,m=Math.hypot(g.x-o.x,g.z-o.z),v=(g.x-o.x)/m,y=(g.z-o.z)/m;if(a.heading=Math.atan2(v,y),a.look.copy(g),a.mood=0,this.going=this.t<5.2,this.goal.set(o.x-v*.74+y*n*.12,0,o.z-y*.74-v*n*.12),this.face=a.heading,this.t>.35&&this.t<4.6&&(a.brace=1,a.hold(b,In.set(o.x+d*.4-f*n*.02,o.y+1.74,o.z+f*.4+d*n*.02),vr.set(f*n,.25,-d*n)),a.hold(p,In.set(o.x+f*n*.62-d*.16,o.y+1.16,o.z-d*n*.62-f*.16),vr.set(f*n*.8-d*.3,-.45,-d*n*.8-f*.3))),this.t>.9&&this.t<4.8){r.crouch=1,r.look.set(l.x+v*2,l.y+.2,l.z+y*2);const _=r.root.rotation.y,M=Math.cos(_),w=-Math.sin(_);for(const x of[-1,1])r.crown(In,.62),In.x+=M*x*.2+Math.sin(_)*.03,In.z+=w*x*.2+Math.cos(_)*.03,r.hold(x>0?"R":"L",In,vr.set(-M*x*.5,.8,-w*x*.5))}else this.t>=4.8&&r.look.set(o.x,o.y+1.75,o.z);this.t>5.6&&(this.now="none",this.nextPat=Math.max(this.nextPat,3))}}}const vM=new Bl(-1,1,1,-1,0,1);class bM extends Nt{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}}const xM=new bM;class _M{constructor(e){this._mesh=new vt(xM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const yM="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",MM=`vec3 sound(vec3 c) { return any(equal(floatBitsToUint(c) & 0x7f800000u, uvec3(0x7f800000u))) ? vec3(.05, .02, .03) : c; }
`,Is=(s,e)=>new _M(new Ft({uniforms:s,vertexShader:yM,fragmentShader:`varying vec2 vUv;
`+MM+e,depthTest:!1,depthWrite:!1})),va=(s={})=>new zn(1,1,{type:Dn,depthBuffer:!1,...s});class wM{hdr=va({depthBuffer:!0,samples:Le?0:4});ldr=new zn(1,1,{depthBuffer:!1,minFilter:It,magFilter:It});rays=[va(),va()];mips=Array.from({length:Le?5:6},()=>va());ups=Array.from({length:Le?4:5},()=>va());focus=5;dark=0;shafts=1;soft=1;plain=0;mask=Is({t:{value:null},d:{value:null}},"uniform sampler2D t, d; void main() { float z = texture2D(d, vUv).x; vec3 c = texture2D(t, vUv).rgb; float far = smoothstep(.9965, .9990, z); gl_FragColor = vec4(min(c, vec3(3.5)) * far * smoothstep(.35, 1.2, max(c.r, c.g)), 1.); }");shaft=Is({t:{value:null},at:{value:new Re},len:{value:1}},"uniform sampler2D t; uniform vec2 at; uniform float len; void main() { vec2 s = (at - vUv) * len / 14.; vec2 p = vUv + s * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453); vec3 c = vec3(0.); float w = 1., n = 0.; for (int i = 0; i < 14; i++) { c += texture2D(t, clamp(p, 0., 1.)).rgb * w; n += w; w *= .955; p += s; } gl_FragColor = vec4(c / n, 1.); }");down=Is({t:{value:null},px:{value:new Re},first:{value:0}},`uniform sampler2D t; uniform vec2 px; uniform float first; vec3 g(vec2 o) { vec3 c = sound(texture2D(t, vUv + o * px).rgb); if (first > .5) { c = min(c, vec3(14.)); float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.75, 2.2, l); } return c; }
    void main() { vec3 c = g(vec2(0.)) * .25 + (g(vec2(1., 1.)) + g(vec2(-1., 1.)) + g(vec2(1., -1.)) + g(vec2(-1., -1.))) * .125 + (g(vec2(2., 0.)) + g(vec2(-2., 0.)) + g(vec2(0., 2.)) + g(vec2(0., -2.))) * .0625; gl_FragColor = vec4(c, 1.); }`);up=Is({t:{value:null},lo:{value:null},px:{value:new Re}},"uniform sampler2D t, lo; uniform vec2 px; void main() { vec3 c = vec3(0.); for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) c += texture2D(lo, vUv + vec2(x, y) * px).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); gl_FragColor = vec4(texture2D(t, vUv).rgb + c / 16. * .92, 1.); }");film=Is({t:{value:null},d:{value:null},bloom:{value:null},rays:{value:null},soft:{value:null},time:ne.time,focus:{value:5},nf:{value:new Re},shaft:{value:1},dark:{value:0},gentle:{value:1},plain:{value:0}},`
    uniform sampler2D t, d, bloom, rays, soft; uniform float time, focus, shaft, dark, gentle, plain; uniform vec2 nf;
    vec3 agx(vec3 c) { // AgX curve (Troy Sobotka), the same film response Blender uses
      c = mat3(.842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336, .0792237451477643, .0791661274605434, .879142973793104) * c;
      c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.5, 0., 1.); vec3 x2 = c * c, x4 = x2 * x2;
      c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + .4298 * x2 + .1191 * c - .00232;
      float l = dot(c, vec3(.2126, .7152, .0722)); c = pow(max(c, 0.), vec3(1.22)); c = max(l * .0 + mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, mix(1.14, 1.12, plain)), 0.); c = mix(c * vec3(.93, .97, 1.16) + vec3(.004, .003, .012), c * vec3(1.03, 1.01, .95), smoothstep(.05, .6, l));
      return clamp(mat3(1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417, -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116) * c, 0., 1.); }
    void main() {
      float z = texture2D(d, vUv).x, dist = nf.x * nf.y / (nf.y - z * (nf.y - nf.x));
      float blur = clamp((abs(dist - focus) - focus * .55) / (focus * 3.5 + 6.), 0., 1.) * .8;
      vec2 e = vUv - .5; ${Le?"vec3 c = sound(texture2D(t, vUv).rgb);":"vec3 c = sound(texture2D(t, vUv).rgb); c.r = mix(c.r, sound(texture2D(t, vUv - e * .0022).rgb).r, .7); c.b = mix(c.b, sound(texture2D(t, vUv + e * .0022).rgb).b, .7);"}
      c = mix(c, texture2D(soft, vUv).rgb, blur * .75 * gentle);
      c += texture2D(bloom, vUv).rgb * mix(.070, .042, plain) + texture2D(rays, vUv).rgb * vec3(1., .62, .38) * .24 * shaft;
      c *= 1. - .85 * dot(e, e);
      c = agx(c * mix(1.08, 1.50, plain)); float g = fract(sin(dot(gl_FragCoord.xy + fract(time) * 61., vec2(12.9898, 78.233))) * 43758.5453) - .5; ${Le?"":"c += g * .018;"} c *= 1. - dark;
      gl_FragColor = vec4(c, texture2D(t, vUv).a); }`);weave=Is({t:{value:null},d:{value:null},old:{value:null},shift:{value:new Re},back:{value:new Fe},was:{value:new Fe},fresh:{value:1},n:{value:0},who:{value:[new A,new A]},gone:{value:[new A,new A]},eye:{value:new A},girth:{value:.55},along:{value:new Fe},aboard:{value:0}},`
    uniform sampler2D t, d, old; uniform vec2 shift; uniform mat4 back, was, along; uniform float fresh, aboard, n; uniform vec3 who[2], gone[2], eye; uniform float girth;
    void main() {
      vec2 N = vec2(textureSize(old, 0)), at = gl_FragCoord.xy / N; // counted in real pixels: the screen and its stored copy can differ by a rounded-off row
      ivec2 size = textureSize(t, 0); vec2 p = at * vec2(size) + shift; ivec2 c = ivec2(floor(p)), top = size - 1; vec3 sum = vec3(0.), all = vec3(0.), lo = vec3(9.), hi = vec3(-9.); float ws = 0., wm = 0., z = 1.; vec4 soft = vec4(0.); bool stirs = false, alive = false;
      for (int i = 0; i < 5; i++) { ivec2 s2 = i == 0 ? ivec2(0) : i == 1 ? ivec2(1, 0) : i == 2 ? ivec2(-1, 0) : i == 3 ? ivec2(0, 1) : ivec2(0, -1); vec3 s = texelFetch(t, clamp(c + s2, ivec2(0), top), 0).rgb; vec2 o = vec2(c + s2) + .5 - p; float e = dot(o, o), w = max(1. - .6 * e, 0.), b = max(1. - .4 * e, 0.); w *= w * w; b *= b; soft += vec4(s, 1.) * b; all += s; sum += s * w; ws += w; if (i == 0) wm = w; lo = min(lo, s); hi = max(hi, s); z = min(z, texelFetch(d, clamp(c + s2, ivec2(0), top), 0).x); }
      // the nearest thing around decides how this spot moved, so outlines travel with whoever they belong to
      vec3 now = sum / ws, give = (hi - lo) * .12; now = clamp(now + (now - all * .2) * .6, lo, hi); lo -= give; hi += give;
      vec4 P = back * vec4(at * 2. - 1., z * 2. - 1., 1.); P /= P.w;
      if (aboard > .5 && distance(P.xyz, eye) < 11.) P = along * P;   // the carriage and all in it move together
      else for (int i = 0; i < 2; i++) { vec3 o = P.xyz - who[i]; if (dot(o.xz, o.xz) < girth && o.y > .03 && o.y < 2.3) { P.xyz -= gone[i]; alive = true; stirs = dot(gone[i], gone[i]) > 1e-6; break; } } // so do people
      if (texelFetch(t, clamp(c, ivec2(0), top), 0).a < .5) stirs = true; // the crowd marks itself
      vec4 q = was * P; vec2 u = q.xy / q.w * .5 + .5; bool lost = fresh > .5 || q.w <= 0. || any(lessThan(u, vec2(0.))) || any(greaterThan(u, vec2(1.)));
      float speed = length((u - at) * N); vec4 h;
      if (speed < .003) h = vec4(texture2D(old, u).rgb, 1.); else { // standing still, one read is exact
      vec2 g = u * N, e = floor(g - .5) + .5, f = g - e, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w = w1 + w2, mid = (e + w2 / w) / N, l = (e - 1.) / N, r = (e + 2.) / N;
      h = vec4(texture2D(old, mid).rgb, 1.) * w.x * w.y + vec4(texture2D(old, vec2(mid.x, l.y)).rgb, 1.) * w.x * w0.y + vec4(texture2D(old, vec2(l.x, mid.y)).rgb, 1.) * w0.x * w.y + vec4(texture2D(old, vec2(r.x, mid.y)).rgb, 1.) * w3.x * w.y + vec4(texture2D(old, vec2(mid.x, r.y)).rgb, 1.) * w.x * w3.y; }
      vec3 past = clamp(h.rgb / h.a, lo, hi); float k = mix(.035, .13, wm) + .10 * min(speed / 12., 1.); if (lost || stirs) { vec3 s = soft.rgb / soft.a; now = lost ? s : clamp(s + (s - all * .2) * 1.1, lo, hi); k = max(k, .3); } // legs and arms swing: little old to build on, so round off the steps, then bring back the detail
      else if (alive) k = max(k, .09); // breathing, blinking: the old picture is always a little out of date
      gl_FragColor = vec4((lost ? now : mix(past, now, k)) + (fract(52.9829 * fract(dot(gl_FragCoord.xy + n * 71., vec2(.0671, .00584)))) - .5) / 255., 1.); }`);past=new Nd(1,1);frame=0;seen=new Fe;eye=new A(1e9,0,0);stood=[new A,new A];rode=new Fe;rides=!1;shift=new Re;flat=new Fe;girth=.55;people=[];carriage=null;half=va();copy=Is({t:{value:null},px:{value:new Re}},`uniform sampler2D t; uniform vec2 px; void main() { vec3 c = vec3(0.); for (int i = 0; i < ${Le?6:12}; i++) { float a = float(i) * 2.4, r = sqrt(float(i) + .5) * 1.35; c += min(sound(texture2D(t, vUv + vec2(cos(a), sin(a)) * r * px).rgb), vec3(9.)); } gl_FragColor = vec4(c / ${Le?6:12}., 1.); }`);constructor(){this.hdr.depthTexture=new Ys(1,1,pi)}resize(e,t,n=e,i=t){Le&&(this.past.image.width!==n||this.past.image.height!==i)&&(this.past.dispose(),this.past=new Nd(n,i),this.past.minFilter=this.past.magFilter=sn,this.eye.x=1e9);const a=Le?1:0;this.hdr.setSize(e,t),Le&&this.ldr.setSize(e,t),this.half.setSize(e>>1+a,t>>1+a),this.rays.forEach(r=>r.setSize(e>>2+a,t>>2+a)),this.mips.forEach((r,o)=>r.setSize(Math.max(e>>o+1+a,1),Math.max(t>>o+1+a,1))),this.ups.forEach((r,o)=>r.setSize(Math.max(e>>o+1+a,1),Math.max(t>>o+1+a,1)))}run(e,t,n,i){const a=t.material;for(const r in i)a.uniforms[r].value=i[r];e.setRenderTarget(n),t.render(e)}render(e,t,n){const i=this.shift.set(0,0),a=++this.frame%32+1,r=this.flat.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).clone(),o=n.projectionMatrix.elements,l=o[8],c=o[9];if(Le){for(let M=a,w=.5;M;M>>=1,w/=2)i.x+=(M&1)*w;for(let M=a,w=1/3;M;M=Math.floor(M/3),w/=3)i.y+=M%3*w;i.subScalar(.5),o[8]-=2*i.x/this.hdr.width,o[9]-=2*i.y/this.hdr.height,n.projectionMatrixInverse.copy(n.projectionMatrix).invert()}e.setRenderTarget(this.hdr),e.clear(),e.render(t,n),Le&&(o[8]=l,o[9]=c,n.projectionMatrixInverse.copy(n.projectionMatrix).invert());const h=this.hdr.texture,u=this.hdr.depthTexture,d=M=>new Re(1/M.width,1/M.height);this.run(e,this.copy,this.half,{t:h,px:d(this.half)});const f=ne.heartAt.value.clone().project(n),p=f.z<1?Math.max(0,1-Math.max(Math.abs(f.x),Math.abs(f.y))*.55):0;this.run(e,this.mask,this.rays[0],{t:h,d:u});const b=new Re(f.x*.5+.5,f.y*.5+.5);this.run(e,this.shaft,this.rays[1],{t:this.rays[0].texture,at:b,len:.75}),this.run(e,this.shaft,this.rays[0],{t:this.rays[1].texture,at:b,len:.22});let g=this.hdr;this.mips.forEach((M,w)=>{this.run(e,this.down,M,{t:g.texture,px:d(g).multiplyScalar(Le&&!w?2:1),first:w?0:1}),g=M});for(let M=this.ups.length-1;M>=0;M--)this.run(e,this.up,this.ups[M],{t:this.mips[M].texture,lo:g.texture,px:d(g)}),g=this.ups[M];if(this.run(e,this.film,Le?this.ldr:null,{t:h,d:u,bloom:g.texture,rays:this.rays[0].texture,soft:this.half.texture,focus:this.focus,nf:new Re(n.near,n.far),shaft:this.shafts*p*(.8+.5*Kr(ne.time.value)*ne.pulse.value),dark:this.dark,gentle:this.soft,plain:this.plain}),!Le)return;const m=this.weave.material,v=m.uniforms,y=n.position,_=!!this.carriage;this.people.forEach((M,w)=>{v.who.value[w].copy(M),v.gone.value[w].copy(M).sub(this.stood[w]),this.stood[w].copy(M)}),this.carriage&&(v.along.value.copy(this.carriage).invert().premultiply(this.rode),this.rode.copy(this.carriage)),this.run(e,this.weave,null,{t:this.ldr.texture,d:u,old:this.past,n:a*.618,shift:i,back:r.clone().invert(),was:this.seen,fresh:this.eye.distanceTo(y)>4&&!(_&&this.rides)?1:0,eye:y,girth:this.girth,aboard:_&&this.rides?1:0}),this.seen.copy(r),this.eye.copy(y),this.rides=_,e.copyFramebufferToTexture(this.past)}}const Rn=16;let Ef=performance.now();const Af=async()=>{performance.now()-Ef>7&&(await new Promise(s=>setTimeout(s)),Ef=performance.now())},qh=Le?[.026,.038,.075,.15]:[.009,.012,.042,.085],Rf=new Map;function Xh(s){let e=Rf.get(s);return e||Rf.set(s,e=vm(s,s===Ga?qh:qh.map(t=>t*(Le?.95:1.4)))),e}let SM;const TM=()=>SM??=vm($s,qh.slice(0,3).map(s=>s*(Le?.95:1.4)),!0);async function vm(s,e,t=!1){const n=new Xl(s);await n.load(),n.settle(),await Af();const i=[];n.root.traverse(m=>{m instanceof La&&!/jar/.test(m.userData.stuff)&&i.push(m)});const a=s===$s,r=(m,v,y,_)=>!a&&/skin/.test(m)&&y>.76&&_<0||a&&(/lens/.test(m)||/brass/.test(m)&&y>1.72||/knit/.test(m)&&y>.5||/skin/.test(m)&&Math.abs(v)<.19&&y>.85&&y<1.5),o=(m,v)=>{const y=m.geometry.attributes.normal;return y?(y.getX(v)>0?"a":"b")+(y.getZ(v)>0?"c":"d"):""};n.root.updateMatrixWorld(!0);const l=new A,c=i.map(m=>{const v=m.geometry.attributes.position.count,y=new Float32Array(v*3);for(let _=0;_<v;_++)m.getVertexPosition(_,l).applyMatrix4(m.matrixWorld).toArray(y,_*3);return y});let h=0;for(const m of c)for(let v=1;v<m.length;v+=3)h=Math.max(h,m[v]);const u=e.map(m=>{const v=[],y=[],_=new Map;i.forEach((S,C)=>{const R=S.userData.stuff;if(m>(/eye/.test(R)?.1:.04)&&/eye|lens|brass|trim|rubber/.test(R))return;const N=m<.1&&m>.04&&/hair/.test(R)?.036:m<.1&&/eye|skin/.test(R)?m*(m>.04?.4:Le?.55:.8):m,F=c[C],U=S.geometry.index,L=new Int32Array(F.length/3).fill(-1),O=B=>{if(L[B]>=0)return L[B];const D=!a&&m<.1&&F[B*3+1]>.8&&F[B*3+1]<1.08&&F[B*3+2]>.03&&m<.05,K=D?Math.min(N,.026):N,G=R+(a&&/cotton|denim/.test(R)?o(S,B):"")+(F[B*3+1]<.45*h?F[B*3]>0?"r":"l":"")+Math.round(F[B*3]/K)+"/"+Math.round(F[B*3+1]/K)+"/"+Math.round(F[B*3+2]/K);let V=_.get(G);return V===void 0&&(V=v.length,_.set(G,V),v.push({mesh:S,v:B})),L[B]=V};for(let B=0;B<U.count;B+=3){const D=U.getX(B);if(r(R,F[D*3],F[D*3+1],F[D*3+2]))continue;const K=O(U.getX(B)),G=O(U.getX(B+1)),V=O(U.getX(B+2));K!==G&&G!==V&&K!==V&&y.push(K,G,V)}});{const S=new Set,C=[];for(let R=0;R<y.length;R+=3){const N=[y[R],y[R+1],y[R+2]].sort((F,U)=>F-U).join();S.has(N)||(S.add(N),C.push(y[R],y[R+1],y[R+2]))}y.length=0;for(const R of C)y.push(R)}const M=v.length,w=1024,x=Math.ceil(M*(Rn+1)/w);return{use:v,index:y,n:M,W:w,rows:x,pos:new Float32Array(w*x*4),nor:new Float32Array(w*x*4)}}),d=new A,f=new A,p=new A,b=new A;n.speed=1.25;for(let m=0;m<40;m++)n.update(1/30,m/30,()=>0);const g=m=>{const v=m/Rn,y=Je.smoothstep(v,.02,.5)*(1-Je.smoothstep(v,.58,.98));n.speed=0,n.root.rotation.x=-.06-.32*y,n.look.set(0,1.2,6);for(let _=0;_<(m?6:30);_++)n.crouch=.22*y,n.hold("L",d.set(-.16,1.02,.62-.3*y),f.set(-.5,0,.8)),n.hold("R",d.set(-.16,1.02,.34-.3*y),f.set(-.8,0,.5)),n.update(1/20,1,()=>0)};for(let m=0;m<=Rn;m++){if(t&&m<Rn)g(m);else if(t){n.root.rotation.x=0,n.look.set(0,.2,1.2);for(let v=0;v<40;v++)n.crouch=.35,n.update(1/20,1,()=>0)}else if(m===Rn){n.speed=0;for(let v=0;v<40;v++)n.update(1/30,v/30,()=>0)}else n.phase=m/Rn*Math.PI*2,n.update(1e-4,1,()=>0);n.root.updateMatrixWorld(!0);for(const v of u){for(let _=0;_<v.n;_++){const{mesh:M,v:w}=v.use[_];M.getVertexPosition(w,d).applyMatrix4(M.matrixWorld);const x=(m*v.n+_)*4;v.pos[x]=d.x,v.pos[x+1]=d.y,v.pos[x+2]=d.z}const y=m*v.n*4;for(let _=0;_<v.index.length;_+=3){const[M,w,x]=[v.index[_],v.index[_+1],v.index[_+2]].map(S=>y+S*4);f.fromArray(v.pos,M),p.fromArray(v.pos,w).sub(f),b.fromArray(v.pos,x).sub(f),p.cross(b);for(const S of[M,w,x])v.nor[S]+=p.x,v.nor[S+1]+=p.y,v.nor[S+2]+=p.z}for(let _=0;_<v.n;_++){const M=y+_*4,w=Math.hypot(v.nor[M],v.nor[M+1],v.nor[M+2])||1;v.nor[M]/=w,v.nor[M+1]/=w,v.nor[M+2]/=w}await Af()}}return u.map((m,v)=>{const y=w=>{const x=new Uint16Array(w.length);for(let C=0;C<w.length;C++)x[C]=Su.toHalfFloat(w[C]);const S=new Xa(x,m.W,m.rows,kn,Dn);return S.needsUpdate=!0,S},_=new Uint8Array(m.n*4),M=new ye(1,1,1);return m.use.forEach(({mesh:w,v:x},S)=>{const C=w.userData.stuff,R=w.geometry.attributes.color,N=/flame/.test(C)?M:C.startsWith("oxygen")?new ye(.5,.8,1):a&&/steel/.test(C)?new ye(.42,.2,.08):a&&/skin/.test(C)&&R.getX(x)<.27?new ye(.29,.11,.05):new ye(R.getX(x),R.getY(x),R.getZ(x));_[S*4]=Math.sqrt(N.r)*255,_[S*4+1]=Math.sqrt(N.g)*255,_[S*4+2]=Math.sqrt(N.b)*255,_[S*4+3]=/flame/.test(C)?255:C.startsWith("oxygen")?200:a&&/hair/.test(C)?50:/coat|cloth|satin|knit|fleece|cotton|denim/.test(C)?100:0}),{n:m.n,W:m.W,size:e[v],index:m.index,at:m.pos.slice(0,m.n*4),col:_,pos:y(m.pos),nor:y(m.nor)}})}const EM=[[[-13,18],[-8,16.6],[-4,14.2],[-2,10.5],[-1.9,3],[-1.7,-8],[-1.5,-20],[-2.4,-32],[-4.6,-46],[-8.4,-60]],[[12,19],[8,17.4],[4,14.4],[2.2,10.5],[2,3],[1.7,-8],[1.4,-20],[.2,-32],[-2.6,-46],[-6.6,-60]],[[-16,-15.2],[-10,-14.8],[-5.6,-14.6],[-2.6,-16.5],[-1.2,-24],[-2.2,-34],[-4.4,-46],[-8,-60]],[[12,19],[8,17.4],[4,14.4],[2.4,10.5],[2.4,0],[3,-9],[4.2,-13.2],[5.1,-14.75]],[[-13,18],[-8,16.6],[-4,14.2],[-1.6,9],[-.4,0],[2.2,-9],[4.1,-13.2],[5.1,-14.75]]],AM=[[-3.35,-4.75,-2.15,0,1],[-3.55,-7,-1.1,0,.94],[4.05,5.5,2.2,0,1.03],[4.75,5,-.95,0,.95],[3.35,-15.7,.5,1,1],[-4.6,-11.2,1.3,0,1]],RM=(s,e,t)=>({solid:s,height:e,lightAt:t,still:AM,wide:2.6,n:[44,72],ways:EM.map((n,i)=>[[.3,.3,.14,.13,.13][i],n])});async function bm({height:s,lightAt:e,solid:t,ways:n,still:i,wide:a,n:r,keep:o,round:l}){const c=new Tt,h=r[Le?0:1],u=Le?[2,10,60]:[10,50,90],d=(L,O,B)=>new Ft({side:Bt,uniforms:{...vi(),uAll:{value:new Float32Array(B*12)},uPos:{value:L.pos},uNor:{value:L.nor},uGain:ne.gain},vertexShader:`${Js} attribute vec4 tint; uniform vec4 uAll[${B*3}]; uniform sampler2D uPos, uNor; uniform float uTime; varying vec3 vP, vN, vC; varying float vK, vH; varying vec2 vL; flat varying float vS, vFade;
      vec4 at(sampler2D t, float f) { int i = int(f) * ${L.n} + gl_VertexID; return texelFetch(t, ivec2(i % ${L.W}, i / ${L.W}), 0); }
      void main() { vec4 who = uAll[gl_InstanceID * 3], how = uAll[gl_InstanceID * 3 + 1]; vec2 lit = uAll[gl_InstanceID * 3 + 2].xy; float s = how.x * ${Rn}., w = fract(s), a = mod(floor(s), ${Rn}.), b = mod(a + 1., ${Rn}.); vec3 p = mix(at(uPos, a).xyz, at(uPos, b).xyz, w), n = at(uNor, w < .5 ? a : b).xyz;
        if (how.z > .001) { p = mix(p, at(uPos, ${Rn}.).xyz, how.z); n = mix(n, at(uNor, ${Rn}.).xyz, how.z); }
        if (tint.a > .3 && tint.a < .5) p += n * .012; // cloth stays outside the skin at every level of detail
        vS = how.y; vFade = how.w; float wide = ${O?"1.":"1.02"} * (.94 + .16 * fract(vS * 7.7)), sway = how.z * .010 * sin(uTime * 1.1 + vS * 40.); vH = p.y;
        p = vec3(p.x * wide + sway * p.y, p.y, p.z * wide); float c = cos(who.w), z = sin(who.w); mat3 M = mat3(c, 0., -z, 0., 1., 0., z, 0., c); float tall = .90 + .2 * fract(vS * 3.3);
        vP = who.xyz + M * p * tall; vN = M * n; vC = tint.rgb * tint.rgb; vK = tint.a; vL = lit; gl_Position = projectionMatrix * viewMatrix * vec4(rolled(vP), 1.); }`,fragmentShader:`varying vec3 vP, vN, vC; varying float vK, vH; varying vec2 vL; flat varying float vS, vFade; ${Fi} uniform float uGain;
      void main() { if (vFade < 1. && fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) > vFade) discard;
        vec3 n = normalize(vN), c = vC, V = normalize(cameraPosition - vP); if (dot(n, V) < 0.) n = -n; // thin cloth keeps both its faces
        if (vK > .3 && vK < .5) { float g = max(dot(c, vec3(.4, .4, .2)), c.b * .8), h = fract(vS * 17.3); c = mix(c, g * (h < .25 ? vec3(1.15, .40, .42) : h < .45 ? vec3(1.25, .55, .80) : h < .65 ? vec3(1.75, .85, .42) : h < .85 ? vec3(1.5, 1.05, .85) : vec3(1.0, .74, .62)), .94); } // her red is hers alone
        if (vK > .15 && vK < .25) { float h = fract(vS * 5.9); c = c * .5 + (h < .4 ? vec3(.035, .014, .006) : h < .7 ? vec3(.10, .032, .012) : vec3(.16, .13, .11)); }
        float k = dot(n, uToHeart), beat_ = heartGlow(vP, uTime, uHeartAt), rim = pow(1. - max(dot(V, n), 0.), 3.), low = smoothstep(-.1, .7, vH);
        vec3 o = c * (vec3(1., .55, .32) * 1.75 * clamp(vL.y / .35, .18, 1.15) * beat_ * smoothstep(-.25, 1., k) + vec3(1., .62, .45) * (.22 + 1.15 * vL.x) * uGain * uGain * (.62 + .38 * n.y) * mix(.55, 1., low) + vec3(.16, .07, .10));
        o += rim * vec3(.42, .17, .08) * clamp(vL.y / .35, .1, 1.) * smoothstep(-.5, .5, k) * beat_;
        if (vK > .9) o = vec3(5., 2.4, .8); else if (vK > .7) o = vec3(.30, .11, .20) + .25 * pow(max(dot(reflect(-V, n), uToHeart), 0.), 12.);
        gl_FragColor = vec4(haze(o, cameraPosition, vP), 0.); }`}),f=(await Promise.all([Xh(Ga),Xh($s),...i.some(L=>L[3]===2)?[TM()]:[]])).map(L=>L.slice(0,3).map((O,B)=>{const D=new qr,K=u[B],G=d(O,!B,K);D.setAttribute("position",new st(O.at,4)),D.setAttribute("tint",new st(O.col,4,!0)),D.setIndex(O.index);const V=new vt(D,G);return V.frustumCulled=!1,c.add(V),{g:D,mesh:V,all:G.uniforms.uAll.value,max:K}})),p=new Float32Array((h+i.length)*4),b=new qr,g=new ws(1,1).rotateX(-Math.PI/2);b.setIndex(g.index),b.setAttribute("position",g.attributes.position),b.setAttribute("uv",g.attributes.uv);const m=new vt(b,new Ft({side:Bt,uniforms:{uAll:{value:p},uRoll:ne.roll,uHead:{value:0}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:$c,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`${Js} uniform vec4 uAll[${h+i.length}]; uniform float uHead; varying vec2 vU; varying float vD; void main() { vU = uv * 2. - 1.; vec4 s = uAll[gl_InstanceID]; float w = .58, l = w * (1.5 + 1.3 * s.w), c = cos(uHead), k = sin(uHead); vec2 q = vec2(position.x * w, position.z * l + l * .225); vec4 v = viewMatrix * vec4(rolled(vec3(s.x + c * q.x + k * q.y, s.y + .012, s.z - k * q.x + c * q.y)), 1.); vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:"varying vec2 vU; varying float vD; void main() { vec2 a = vU - vec2(0., -.45), b = vU; float s = .62 * exp(-dot(a * vec2(1.6, 3.2), a * vec2(1.6, 3.2)) * 2.2) + .34 * exp(-dot(b, b) * 4.) * smoothstep(1., .5, length(b)); gl_FragColor = vec4(vec3(1. - s * smoothstep(1., .75, length(vU)) * exp(-vD * .02)), 1.); }"}));m.frustumCulled=!1,m.renderOrder=1,c.add(m);const v=Math.random,y=[],_=L=>{let O=v(),B=0;for(;B<n.length-1&&(O-=n[B][0])>0;)B++;L.way=n[B][1],L.leg=1,L.off=(v()-.5)*a,[L.x,L.z]=L.way[0],L.x+=v()*2-1,L.z+=v()*2-1,L.pace=(L.kind?1.15:.95)+v()*.5,L.fade=0,L.a=Math.atan2(L.way[1][0]-L.x,L.way[1][1]-L.z),L.seed=v()},M=n.flatMap(([,L])=>L.slice(1).map((O,B)=>({w:L,leg:B+1,a:L[B],b:O,l:Math.hypot(O[0]-L[B][0],O[1]-L[B][1])}))),w=(L,O,B,D)=>{for(let K=0;K<40;K++){const G=M[Math.floor(v()*M.length)],V=v(),de=G.a[0]+(G.b[0]-G.a[0])*V,ge=G.a[1]+(G.b[1]-G.a[1])*V,ie=Math.hypot(de-O.x,ge-O.z);if(ie<B||ie>D)continue;_(L),L.way=G.w,L.leg=G.leg;const j=(G.b[1]-G.a[1])/G.l,ae=-(G.b[0]-G.a[0])/G.l;L.x=de+j*L.off,L.z=ge+ae*L.off,L.a=Math.atan2(G.b[0]-G.a[0],G.b[1]-G.a[1]);return}};for(let L=0;L<h;L++){const O={v:1,phase:v(),kind:L%15===7?1:0,still:0,near:0,tall:1};_(O);let B=v()*(o?62:74);for(;O.leg<O.way.length-1;){const[D,K]=O.way[O.leg-1],[G,V]=O.way[O.leg],de=Math.hypot(G-D,V-K);if(B<de){O.x=D+(G-D)*B/de+O.off*.7,O.z=K+(V-K)*B/de;break}B-=de,O.leg++}O.fade=1,y.push(O)}for(const[L,O,B,D,K]of i)y.push({x:L,z:O,a:B,way:[],leg:0,off:0,pace:0,v:0,phase:0,seed:v(),tall:K,kind:D,fade:1,still:1,near:0}),D<2&&t.push([L,O,.2]);const x=new A(1e6,0,0),S=new Fe,C=new A,R=new ka,N=new Kn;return{group:c,update:(L,O)=>{L>.1&&(L=.1);const B=l?.();if(B&&!B.equals(x)){const D=B.distanceTo(x)>30;x.copy(B);for(const K of y)K.way.length&&Math.hypot(K.x-B.x,K.z-B.z)>46&&(w(K,B,D?3:30,44),D&&(K.fade=1))}for(const D of y){if(D.kind===2)continue;if(!D.way.length){D.a+=Math.sin(ne.time.value*.4+D.seed*50)*.0012;continue}let[K,G]=D.way[D.leg];const[V,de]=D.way[D.leg-1],ge=Math.hypot(K-V,G-de),ie=(G-de)/ge,j=-(K-V)/ge,ae=D.leg===D.way.length-1,ve=ae&&D.way.length===8&&G>-20?0:D.leg<2?.3:1;K+=ie*D.off*ve,G+=j*D.off*ve;let Ae=K-D.x,me=G-D.z;const Ke=Math.hypot(Ae,me)||1;Ae/=Ke,me/=Ke,Ke<(ae?.35:1.1)||Ae*(K-V)+me*(G-de)<0&&Ke<3?ae?(D.fade-=L*4,D.fade<=0&&(l?w(D,l(),28,44):_(D))):D.leg++:D.fade=Math.min(D.fade+L*1.5,1);let Mt=1;const ze=(Q,fe,ue,se)=>{const Ue=D.x-Q,pe=D.z-fe,Oe=Math.hypot(Ue,pe)||.001;if(Oe>ue)return;const at=(1-Oe/ue)*se,Qe=-(Ue*Ae+pe*me)/Oe,k=Ue*me-pe*Ae>=0?1:-1;Ae+=Ue/Oe*at+me*k*at*Math.max(Qe,0)*.9,me+=pe/Oe*at-Ae*k*at*Math.max(Qe,0)*.9,Qe>.5&&(Mt=Math.min(Mt,.45+.55*(Oe/ue)))};for(const Q of O)ze(Q.x,Q.z,1.9,1.7);for(const Q of y)Q!==D&&Math.abs(Q.z-D.z)<1&&Math.abs(Q.x-D.x)<1&&ze(Q.x,Q.z,.95,.9);for(const[Q,fe,ue]of t)Math.abs(fe-D.z)<ue+1.2&&Math.abs(Q-D.x)<ue+1.2&&!(ae&&fe===-16.9)&&ze(Q,fe,ue+.7,ue>1?1.6:1.1);const te=Math.atan2(Ae,me),oe=Math.atan2(Math.sin(te-D.a),Math.cos(te-D.a));D.a+=oe*(1-Math.exp(-4.5*L)),D.v+=(D.pace*Mt-D.v)*(1-Math.exp(-4*L));const H=D.v*L*Math.max(Math.cos(oe),.25);D.x+=Math.sin(D.a)*H,D.z+=Math.cos(D.a)*H,D.phase+=H/((D.kind?$s:Ga).walk*.9*(.9+.2*(D.seed*3.3%1)));for(const Q of O){const fe=D.x-Q.x,ue=D.z-Q.z,se=Math.hypot(fe,ue)||.001;se<.55&&(D.x=Q.x+fe/se*.55,D.z=Q.z+ue/se*.55)}for(const[Q,fe,ue]of t){if(ae&&fe===-16.9)continue;const se=D.x-Q,Ue=D.z-fe,pe=Math.hypot(se,Ue)||.001;pe<ue+.2&&(D.x=Q+se/pe*(ue+.2),D.z=fe+Ue/pe*(ue+.2))}o&&!ae&&D.leg>1&&o(D,.3)}},show:(L,O)=>{R.setFromProjectionMatrix(S.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));const B=L.position,D=f.map(ie=>ie.map(()=>0));let K=0;for(const ie of y)ie.near=Math.hypot(ie.x-B.x,ie.z-B.z);y.sort((ie,j)=>ie.near-j.near);const G=O?O.x-B.x:0,V=O?O.z-B.z:0,de=Math.hypot(G,V)||1,ge=ie=>{if(!O)return 1;const j=((ie.x-B.x)*G+(ie.z-B.z)*V)/de;return j<0||j>de-.3?1:Math.min(Math.max((Math.abs((ie.x-B.x)*V-(ie.z-B.z)*G)/de-.3)/.45,0),1)};for(const ie of y){if(ie.fade<=0||!R.intersectsSphere(N.set(Eu(C.set(ie.x,s(ie.x,ie.z)+.8,ie.z)),1.1)))continue;const j=s(ie.x,ie.z),ae=f[ie.kind];let ve=ie.near<(Le?3.4:7)?0:ie.near<(Le?7.5:26)?1:2;for(;ve<2&&D[ie.kind][ve]>=ae[ve].max;)ve++;const Ae=D[ie.kind][ve];if(Ae>=ae[ve].max)continue;D[ie.kind][ve]++;const[me,Ke]=e(ie.x,ie.z);ae[ve].all.set([ie.x,j,ie.z,ie.a,ie.phase-Math.floor(ie.phase),ie.seed,ie.still,Math.min(ie.fade,1,Math.max((ie.near-.7)*1.6,0),ge(ie)),me,Ke],Ae*12),p.set([ie.x,j,ie.z,Math.min(Ke/.35,1)],K++*4)}f.forEach((ie,j)=>ie.forEach((ae,ve)=>{ae.g.instanceCount=D[j][ve],ae.mesh.visible=D[j][ve]>0})),b.instanceCount=K,m.material.uniforms.uHead.value=Math.atan2(ne.toHeart.value.x,ne.toHeart.value.z)+Math.PI},all:y}}const Kh=1.6,xm=40,_m=1.012,ym=`vec2 where_(vec3 d) { vec3 a = abs(d), F, U = vec3(0., 1., 0.); float i; if (a.x >= a.y && a.x >= a.z) { F = vec3(sign(d.x), 0., 0.); i = d.x > 0. ? 0. : 1.; } else if (a.y >= a.z) { F = vec3(0., sign(d.y), 0.); U = vec3(0., 0., sign(d.y)); i = d.y > 0. ? 2. : 3.; } else { F = vec3(0., 0., sign(d.z)); i = d.z > 0. ? 4. : 5.; }
          return (vec2(mod(i, 3.), floor(i / 3.)) + vec2(dot(d, cross(F, U)), dot(d, U)) / dot(d, F) / ${_m} * .5 + .5) / vec2(3., 2.); }
        float off(vec2 q) { ivec2 i = ivec2(q * vec2(textureSize(tA, 0))); float a = floor(texelFetch(tA, i, 0).a * 255. + .5); return a < .5 ? -1. : ${xm.toFixed(1)} * 254. / (a - 1. + texelFetch(tB, i, 0).a + 1e-4); }`,Ta={tA:{value:null},tB:{value:null},from:{value:new A}},Yr=`
  #ifdef KEEP
    layout(location = 0) out vec4 oA; layout(location = 1) out vec4 oB;
    void main() { gW = 0.; vec3 a = shade(); gW = 1.; vec3 b = shade() - a; float q = clamp(${xm.toFixed(1)} / distance(vP, cameraPosition), 0., .999) * 254. + 1.;
      oA = vec4(sqrt(clamp(a / ${Kh}, 0., 1.)), floor(q) / 255.); oB = vec4(sqrt(clamp(b / ${Kh}, 0., 1.)), fract(q)); }
  #elif defined(HIDE)
    uniform sampler2D tA, tB; uniform vec3 from; ${ym}
    void main() { vec3 d = vP - from; float l = length(d), D = l > 200. ? off(where_(d)) : -1.; if (D > 0. && l > D * 1.012 + 1.5) discard; gl_FragColor = vec4(shade(), 1.); }
  #else
    void main() { gl_FragColor = vec4(shade(), 1.); }
  #endif`,PM=[[1,0,0,0,1,0],[-1,0,0,0,1,0],[0,1,0,0,0,1],[0,-1,0,0,0,-1],[0,0,1,0,1,0],[0,0,-1,0,1,0]].map(s=>[new A(s[0],s[1],s[2]),new A(s[3],s[4],s[5])]),CM=s=>{const e=Math.abs(s.x),t=Math.abs(s.y),n=Math.abs(s.z);return e>=t&&e>=n?s.x>0?0:1:t>=n?s.y>0?2:3:s.z>0?4:5};class LM{constructor(e,t,n){this.size=e,this.from=t,Ta.from.value.copy(t),this.scene.matrixWorldAutoUpdate=!1,this.map=new zn(e*3,e*2,{count:2,generateMipmaps:!1}),this.map.scissorTest=!0,this.quad=new vt(new Nt().setAttribute("position",new st(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),new Ft({uniforms:{...vi(),...Ta,back:{value:new Fe}},vertexShader:"uniform mat4 back; varying vec3 vD; void main() { vec4 p = back * vec4(position.xy, 1., 1.); vD = p.xyz / p.w - cameraPosition; gl_Position = vec4(position.xy, .999999, 1.); }",fragmentShader:`uniform sampler2D tA, tB; uniform vec3 from; uniform float uTime; varying vec3 vD; ${Vl}
        ${ym}
        void main() { vec3 r = normalize(vD), o = cameraPosition - from; float t = 400., D = 0., far = 0., miss = 0.; vec2 q;
          for (int i = 0; i < 4; i++) { vec3 p = o + r * t; q = where_(p); D = off(q); far = max(far, D); miss = D - length(p); t += miss; } // walk the ray until it meets what was painted
          if (D < 0.) discard; if (abs(miss) > t * .015) t = far; // a spot nobody had seen yet: show what lies behind, never the same tower twice
          q = where_(o + r * t);
          vec3 a = texture2D(tA, q).rgb, b = texture2D(tB, q).rgb, P = cameraPosition + r * t; float w = .80 + .50 * beat(uTime - distance(P, ${n}) / 760.);
          gl_FragColor = vec4((a * a + b * b * w) * ${Kh}, 1.); }`,depthWrite:!1})),this.quad.frustumCulled=!1,this.quad.renderOrder=9;const i=this.quad.material.uniforms;this.quad.onBeforeRender=(a,r,o)=>{i.back.value.multiplyMatrices(o.matrixWorld,o.projectionMatrixInverse),this.quad.material.uniformsNeedUpdate=!0}}scene=new Cp;quad;map;eye=new wn(2*Math.atan(_m)*Je.RAD2DEG,1,20,3300);paint(e){const t=this.map,n=this.scene.children,i=e.getClearColor(new ye),a=e.getClearAlpha(),r=e.shadowMap.autoUpdate,o=e.autoClear;this.scene.updateMatrixWorld(!0),e.shadowMap.autoUpdate=!1,e.autoClear=!1,e.setClearColor(0,0),PM.forEach(([l,c],h)=>{this.eye.position.copy(this.from),this.eye.up.copy(c),this.eye.lookAt(this.from.clone().add(l)),this.eye.updateMatrixWorld();const u=[h%3*this.size,Math.floor(h/3)*this.size,this.size,this.size];t.viewport.set(...u),t.scissor.set(...u);for(const d of n){const f=d.userData.side;d.visible=f===void 0||(f^1)!==h}e.setRenderTarget(t),e.clear(),e.render(this.scene,this.eye)}),e.setRenderTarget(null),e.setClearColor(i,a),e.shadowMap.autoUpdate=r,e.autoClear=o,Ta.tA.value=t.textures[0],Ta.tB.value=t.textures[1]}update(e){Ta.tA.value||this.paint(e)}}const nn=420,Mm=86,Ln=nn-Mm,Jr=new A(0,Ln,-2720),Zn=Math.PI*2*nn,fi=16,Xn=Zn/fi,Fn=300,Ho=900,Ji=-2360,Zs=14,El=0,wm=[470,-330,-730,-1130,-1530,-1930,-2290],Al=(s,e)=>s===El?0:15*Math.cos(e/Fn*Math.PI*2+s*Math.PI),$r=s=>s===El?15:7.5,Zr=s=>s-Math.round(s/Zn)*Zn,Hs=(s,e,t,n=new A)=>{const i=s/nn;return n.set(Math.sin(i)*(nn-e),Ln-Math.cos(i)*(nn-e),t)},Rl=s=>(Zs+.5)*Xn-Zn+16*Math.sin(s/190),Sm=44,Tm=s=>new ja(s.map(e=>new A(...e))),Tr=Tm([[120,-13,70],[66,-10,6],[34,-9,-34],[9,-10,-84],[-6,-13,-170],[3,-18,-320],[-8,-22,-560],[6,-22,-900],[0,-20,-1400],[0,-10,-1900],[0,30,-2380]]),Vo=Tm([[-190,66,90],[-118,48,-30],[-84,32,-150],[-98,20,-300],[-60,14,-500],[44,24,-760],[70,38,-1150],[24,66,-1650],[0,130,-2420]]),Pu=s=>()=>{s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Wo=()=>new Promise(s=>setTimeout(s,6));function DM(s){const e=Pu(20),t={},n=(r,o,l,c=0,h=1,u=1)=>{(t[r]??=[]).push({u:Zr(o),z:l,turn:c,size:h,tall:u,seed:e()})},i=(r,o,l)=>Math.abs(Zr(r))<27+l&&o>-34-l&&o<60||wm.some(c=>Math.abs(o-c)<11+l*.8),a=[["row","row","drum","row","twin"],["slim","twin","slim","drum"],["drum","hive","row","grove","drum"],["twin","row","slim","slim","twin","drum"]];for(let r=0;r<fi;r++)for(let o=-3;o<10;o++){const l=-(o*Fn)-(r%2?Fn/2:0)+40,c=(r+.5)*Xn;if(l<Ji-40)continue;if(r===Zs){for(const y of[-1,1])for(let _=l+148;_>l-150;_-=21){const M=Rl(_)+y*68;!i(M,_,8)&&e()<.86&&n(e()<.5?"drum":e()<.6?"twin":"slim",M,_,e()*6,.8+e()*.3),e()<.5&&n("grove",Rl(_)+y*54,_+9,e()*6,.6)}continue}const h=a[Math.floor(e()*a.length)],u=Xn/2-Math.max($r(r),$r((r+1)%fi)),d=Fn/2-7,f=Je.clamp(-l/2400,0,1),p=r===0&&o===0?"hall":r===15&&o===1?"stack":r===1&&o===1?"spire":r===0&&o===2?"stack":r===15&&o===2?"hall":"",b=p||["hall","stack","spire","hive","stack"][Math.floor(e()*5)],g=p?1:1+.35*e()+.25*f,m=s[b][0]*g,v=c+(p==="hall"&&r===0?6:0);i(v,l,m)||n(b,v,l,e()*6,g);for(let y=0;y<16;y++){const _=e()*6.28,M=m+5+e()*14,w=v+Math.cos(_)*M*.7,x=l+Math.sin(_)*M*1.8;i(w,x,4)||n("grove",w,x,_,.6+e()*.7)}for(const[y,_]of[10,27,48,64].entries()){const M=u-_,w=d-_;if(M<6)continue;let x=e()*.05;for(let S=0;x<1&&S<400;S++){const C=h[Math.floor(e()*h.length)],R=(.82+.34*e())*(1+.15*f),N=s[C][0]*R,F=x*Math.PI*2,U=Math.cos(F),L=Math.sin(F),O=(Math.abs(U)**4+Math.abs(L)**4)**-.25,B=U*O*M,D=L*O*w,K=F+.01,G=Math.cos(K),V=Math.sin(K),de=(Math.abs(G)**4+Math.abs(V)**4)**-.25,ge=G*de*M-B,ie=V*de*w-D,j=Math.hypot(ge,ie)/.01*Math.PI*2;x+=((C==="row"?N*2.35:N*2.12)+(e()<.1?9:0))/Math.max(j,1);const ae=l+D,ve=B/(Xn/2),Ae=c+B+(ve>0?Al((r+1)%fi,ae):Al(r,ae))*Math.abs(ve);Math.hypot(Ae-v,ae-l)<m+N+4||i(Ae,ae,N)||ae<Ji+14||n(C,Ae,ae,Math.atan2(ie,ge),R,C==="grove"?1:.85+.4*e()+(y===0?0:.12)+.3*f*e())}}}for(const[r,o,l,c]of[["spire",-118,-262,1],["spire",205,-640,1.25],["spire",-60,-1010,1.35],["stack",118,-182,1],["spire",420,-420,1.3],["spire",-520,-560,1.4]]){for(const h of Object.values(t))for(let u=h.length;u--;)Math.hypot(h[u].u-o,h[u].z-l)<s[r][0]*c+9&&h.splice(u,1);n(r,o,l,1,c)}return t}const jt=1024,Mi=1280,$i=940,Em=3540;function IM(s,e){const t=new Float32Array(jt*Mi),n=jt/Zn,i=Mi/Em,a=new Uint8Array(jt*Mi*4);for(const h in s)if(h!=="grove")for(const u of s[h]){const d=e[h][0]*u.size*.86,f=e[h][1]*u.size*u.tall*(h==="spire"?.55:.86),p=(u.u/Zn+.5)*jt,b=($i-u.z)*i,g=d*n,m=d*i;for(let v=Math.ceil(b-m);v<=b+m;v++)for(let y=Math.ceil(p-g);y<=p+g;y++)if(v>=0&&v<Mi&&((y-p)/g)**2+((v-b)/m)**2<=1){const _=v*jt+(y+jt)%jt;t[_]=Math.max(t[_],f)}}const r=new Float32Array(t),o=new Float32Array(jt*Mi);for(let h=0;h<2;h++){for(let u=0;u<Mi;u++)for(let d=0;d<jt;d++){let f=0;for(let p=-2;p<=2;p++)f+=r[u*jt+(d+p+jt)%jt];o[u*jt+d]=f/5}for(let u=0;u<Mi;u++)for(let d=0;d<jt;d++){let f=0;for(let p=-2;p<=2;p++)f+=o[Math.min(Math.max(u+p,0),Mi-1)*jt+d];r[u*jt+d]=f/5}}const l=new Float32Array(jt);for(let h=Mi-1;h>=0;h--){const u=$i-(h+.5)/i,d=nn/Math.max(u-Jr.z,260)/i,f=Rl(u);for(let p=0;p<jt;p++){const b=((p+.5)/jt-.5)*Zn,g=h*jt+p,m=Math.floor((b/Xn%fi+fi)%fi);let v=1e9;for(const M of[m,m+1]){const w=M%fi;v=Math.min(v,Math.max(Math.abs(Zr(b-w*Xn-Al(w,u)))-$r(w),0))}const y=((u-40+(m%2?Fn/2:0)+Fn/2)%Fn+Fn)%Fn,_=Math.max(Math.min(y,Fn-y)-5,0);m!==Zs?v=Math.min(v,_):v=Math.min(v,Math.max(Math.abs(Math.abs(Zr(b-f))-52)-5,0)),l[p]=Math.max(t[g],l[p]-d),a[g*4]=Math.min(l[p]*1.5,255),a[g*4+1]=255*Math.exp(-v/7),a[g*4+2]=Math.min(r[g]*4,255),a[g*4+3]=v<.5?255:0}}const c=new Xa(a,jt,Mi,kn);return c.wrapS=ys,c.magFilter=sn,c.minFilter=Qn,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c}const Wi={uChart:{value:null},uTile:{value:null},uStone:{value:null},uRender:{value:null},uSlate:{value:null},uPaths:{value:null},uPx:{value:1e3}},Qs=()=>({...vi(),...Wi,...Ta}),Ha=`
  uniform float uTime; uniform vec3 uToHeart, uHeartAt, uShade, uWarm, uCore; uniform sampler2D uChart, uTile, uStone, uRender, uSlate;
  ${Vl}
  const float ROUND = ${Zn.toFixed(3)}, AXIS = ${Ln.toFixed(1)}, RAD = ${nn.toFixed(1)};
  float h1(float n) { n = fract(n * .1031); n *= n + 33.33; n *= n + n; return fract(n); }
  float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  vec2 chartAt(vec3 p) { return vec2(atan(p.x, AXIS - p.y) * RAD / ROUND + .5, (${$i.toFixed(1)} - p.z) / ${Em.toFixed(1)}); }
  // every beat leaves the heart as a wave of light and rolls through the whole city
  float gW;
  float wave(vec3 p) {
    #ifdef KEEP
      return gW;
    #endif
    return .80 + .50 * beat(uTime - distance(p, uHeartAt) / 760.); }
  // air: thin overhead, thick and lit by lamps down between the houses
  vec3 far(vec3 col, vec3 p, float keep) {
    vec3 v = p - cameraPosition; float d = length(v); v /= d; float h = RAD - length(vec2(p.x, p.y - AXIS));
    float f = 1. - exp(-pow(d * .00050, 1.35) * (1. + .9 * exp(-max(h, 0.) / 34.))); float s = max(dot(v, uToHeart), 0.);
    vec3 c = mix(uShade, uWarm, .26 * pow(s, 4.) + .60 * pow(s, 22.)) + uCore * (pow(s, 90.) + .22 * pow(s, 14.)) + vec3(.060, .022, .010) * exp(-max(h, 0.) / 30.);
    return mix(col, c * (.88 + .16 * wave(cameraPosition + v * min(d, 900.))), f * .94 * keep);
  }
  vec3 lit(vec3 base, vec3 p, vec3 n, float ao, float shine) {
    vec3 up = normalize(vec3(-p.x, AXIS - p.y, 0.)), toH = normalize(uHeartAt - p); float h = RAD - length(vec2(p.x, p.y - AXIS));
    vec4 m = texture2D(uChart, chartAt(p + vec3(0., 0., -8.))); float sun = smoothstep(-5., 7., h - m.r * 170.), k = dot(n, toH);
    vec3 c = vec3(2.05, 1.12, .70) * max(k * .92 + .08, 0.) * sun * wave(p) * mix(.55, 1., ao);
    c += (mix(vec3(.130, .066, .060), vec3(.44, .270, .250), .5 + .5 * dot(n, up)) + vec3(.130, .066, .046) * (.5 + .5 * k)) * ao;          // the glow of everything on the far side
    c += vec3(1., .46, .17) * texture2D(uChart, chartAt(p + n * 3.)).g * exp(-max(h, 0.) / 8.) * .52 * (.6 - .4 * dot(n, up)) * (.4 + .6 * ao); // street lamps from below
    vec3 V = normalize(p - cameraPosition), r = reflect(V, n); c += vec3(1.15, .60, .34) * pow(1. - abs(dot(V, n)), 3.) * smoothstep(-.45, .5, k) * (.25 + .75 * sun) * wave(p);   // edges catch the light
    return base * c + shine * vec3(1., .42, .18) * pow(max(dot(r, toH), 0.), 18.) * sun * wave(p); }
  // inside the outline of an arched window? below 1 is glass. p runs from -1 to 1
  float arch(vec2 p) { return p.y > .2 ? length(vec2(p.x, (p.y - .2) / .8)) : max(abs(p.x), -p.y); }
  // a texture wrapped round a wall: t.x runs round, t.y up. The jump where the turn closes must not blur it
  vec3 wrapped(sampler2D s, vec2 t) { float o = fract(t.x + .5); return texture2D(s, vec2(fwidth(o) < fwidth(t.x) - 1e-4 ? o - .5 : t.x, t.y)).xyz; }
  // a lit room: v runs from -1 to 1 across the pane
  vec3 room(vec2 v, float id, out float on) { on = step(.50, h1(id * 91.7 + floor(uTime * .02 + h1(id * 7.) * 9.))); vec3 c = mix(vec3(1.0, .47, .16), vec3(1.0, .66, .36), h1(id * 31.)) * (.42 + 1.0 * pow(h1(id * 57.), 1.8));
    float curtain = smoothstep(.45, .75, abs(v.x) + .12 * sin(v.y * 9.) - .25 * h1(id * 13.)); return mix(vec3(.013, .012, .014), c * (.75 + .35 * h1(id * 3.)) * (1.05 - .30 * v.y) * mix(1., .55, curtain), on); }`,NM={still:"mat4 M = instanceMatrix; float seed = aSeed;",road:`float seed = go.w; mat4 M; { float s = fract(go.x + uTime * go.z), x = s * 1023., i = floor(x), row = seed < 1. ? 0. : 1.; vec3 a = texelFetch(uPaths, ivec2(int(i), int(row)), 0).xyz, b = texelFetch(uPaths, ivec2(min(int(i) + 1, 1023), int(row)), 0).xyz;
    vec3 f = normalize(b - a) * sign(go.z), r = normalize(cross(vec3(0., 1., 0.), f)), up = cross(f, r); M = mat4(vec4(f, 0.), vec4(up, 0.), vec4(-r, 0.), vec4(mix(a, b, x - i) + r * go.y, 1.)); }`,drift:`float seed = fract(go.w * 7.7); mat4 M; { float z = ${$i.toFixed(1)} - mod(go.x + uTime * go.z, ${($i-Ji-60).toFixed(1)}), a = go.w * 6.2832 + z * .0011 * (seed - .5), r = go.y; vec3 c = vec3(sin(a) * r, AXIS - cos(a) * r + 2.5 * sin(uTime * .5 + seed * 40.), z); float tip = .10 * sin(uTime * .6 + seed * 20.), t2 = uTime * .12 + seed * 9.;
    M = mat4(vec4(cos(t2), 0., sin(t2), 0.), vec4(tip, 1., tip * .6, 0.), vec4(-sin(t2), 0., cos(t2), 0.), vec4(c, 1.)); }`,river:`float seed = go.w; mat4 M; { float z = ${($i-60).toFixed(1)} - mod(go.x + uTime * go.z, 2600.), u = ${((Zs+.5)*Xn-Zn).toFixed(2)} + 16. * sin(z / 190.) + go.y, a = u / RAD; vec3 up = vec3(-sin(a), cos(a), 0.), f = normalize(vec3(-(16. / 190.) * cos(z / 190.) * cos(a), -(16. / 190.) * cos(z / 190.) * sin(a), -1.)); vec3 r = cross(f, up);
    M = mat4(vec4(f, 0.), vec4(up, 0.), vec4(r, 0.), vec4(sin(a) * (RAD - .6), AXIS - cos(a) * (RAD - .6) + .12 * sin(uTime * .8 + seed * 9.), z, 1.)); }`},Va=(s,e=!1)=>s?{glslVersion:zh,defines:{KEEP:1}}:Le&&e?{defines:{HIDE:1}}:{},Pf=new Map,UM=new Ft({side:Bt,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,vertexShader:"void main() { gl_Position = projectionMatrix * viewMatrix * (instanceMatrix * vec4(position, 1.)); }",fragmentShader:"void main() { gl_FragColor = vec4(1.); }"});function kc(s,e=!1){const t=(e?"far ":"")+s;let n=Pf.get(t);return n||(n=new Ft({uniforms:Qs(),side:Bt,...Va(e,s!=="still"),vertexShader:`attribute vec4 tint, glow; attribute float kind; ${s==="still"?"attribute float aSeed;":"attribute vec4 go; uniform sampler2D uPaths;"} uniform float uTime; const float RAD = ${nn.toFixed(1)}, AXIS = ${Ln.toFixed(1)}; varying vec3 vP, vN, vC, vG, vO, vF; varying vec2 vU; varying float vAo, vSeed; flat varying float vKind, vId; flat varying vec3 vTown; float hh(float n) { n = fract(n * .1031); n *= n + 33.33; n *= n + n; return fract(n); }
      void main() { ${NM[s]} vec4 w = M * vec4(position, 1.); vP = w.xyz; mat3 K = mat3(M); vN = K * (normal / vec3(dot(K[0], K[0]), dot(K[1], K[1]), dot(K[2], K[2]))); vO = position; vF = normal; vC = tint.rgb * tint.rgb; vG = glow.rgb * glow.rgb * 1.6; vAo = glow.a; vU = uv; vSeed = seed; vKind = kind; vId = fract(tint.g * 13.7 + tint.b * 5.3 + seed * 3.1);
        { vec3 o = M[3].xyz; float a = atan(o.x, AXIS - o.y) * RAD, q = hh(floor(a / 165. + 40.) * 7. + floor(o.z / 210. + 90.) * 3.1) * 5.; vTown = q < 1.4 ? vec3(.62, .150, .105) : q < 2.4 ? vec3(.74, .34, .20) : q < 3.2 ? vec3(.60, .165, .185) : q < 4.2 ? vec3(.80, .52, .37) : vec3(.70, .235, .165); }
        gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 vP, vN, vC, vG, vO, vF; varying vec2 vU; varying float vAo, vSeed; flat varying float vKind, vId; flat varying vec3 vTown; ${Ha}
      vec3 shade() {
        vec3 n = normalize(vN), base = vC, c; if (!gl_FrontFacing) n = -n; float d = distance(vP, cameraPosition); int k = int(vKind + .5);
        if (k == 1) { // a real window
          vec2 v = vU * 2. - 1.; float on, e = arch(v), id = vId; c = room(v, id, on);
          vec3 frame = lit(vec3(.36, .31, .25), vP, n, .8, 0.); { vec3 V = normalize(vP - cameraPosition); c += (.03 + .5 * pow(1. - abs(dot(V, n)), 4.)) * vec3(.16, .095, .085); } c = mix(c, frame, smoothstep(1.02, 1.08, e)); float bar = min(abs(v.x), min(abs(v.y - .2), abs(v.y + .4))); if (d > 60.) c = mix(c, c * .25, (1. - smoothstep(.03, .10, bar)) * smoothstep(400., 60., d));
        } else if (k == 2) c = vC * 2.6 * (.92 + .08 * sin(uTime * 5. + vSeed * 40.));
        else {
          float near = smoothstep(1100., 120., d), h = max(RAD - length(vec2(vP.x, vP.y - AXIS)), 0.), one = h1(vSeed * 19.), two = h1(vSeed * 77.); vec3 t = vec3(.5), up = normalize(vec3(-vP.x, AXIS - vP.y, 0.)), side = normalize(cross(up, n) + 1e-5); float lum = dot(vC, vec3(.4, .45, .15));
          vec2 turn = vec2(atan(vF.z, vF.x) * .159155, h); bool flat_ = abs(dot(normalize(cross(dFdx(vP), dFdy(vP))), up)) > .5;
          if (${s==="still"} && (k == 0 || k == 3)) { // every house was built by someone: bare stone, or plaster that has come away in places. Then years of rain
            vec2 q = vec2(turn.x * 11. + one * 5., turn.y * .25 + two); bool bare = two < .42; t = flat_ ? texture2D(uStone, vP.xz * .2).xyz : bare ? wrapped(uStone, q) : wrapped(uRender, q);
            float own = h1(vSeed * 131.); vec3 town = own < .13 ? vec3(.58, .085, .065) : own < .24 ? vec3(.86, .66, .50) : own < .33 ? vec3(.80, .43, .15) : own < .42 ? vec3(.70, .27, .29) : vTown; town *= .72 + .50 * h1(vSeed * 41.);
            base = town * clamp(lum / .15, .45, 1.5) * (bare ? mix(vec3(.46, .36, .36), vec3(1.25, 1.18, 1.10), t.z) : mix(vec3(.50, .40, .34), vec3(1.12), smoothstep(.25, .75, t.z)));
            float run = texture2D(uTile, vec2(q.x * .9, h * .010 + one)).z, blot = ${Le?".5 + .5 * sin(q.x * 1.7 + 2. * sin(h * .11 + one * 6.))":"texture2D(uTile, vec2(q.x * .13, h * .021)).z"}; base *= 1. - .30 * smoothstep(.46, .74, run) * (.4 + .6 * vAo); base *= .80 + .42 * blot; base *= mix(vec3(.55, .40, .38), vec3(1.), smoothstep(0., 7., h + 5. * blot));
          } else if (${s==="still"} && k == 6) { // slates, patched and mossed
            t = wrapped(uSlate, vec2(turn.x * 5., h * .30)); base = mix(one < .22 ? vec3(.42, .060, .095) : vec3(.62, .120, .075), vec3(.74, .27, .13), step(.62, one)) * (.35 + 1.35 * t.z); base = mix(base, vec3(.34, .13, .07), ${Le?"0.":".5 * smoothstep(.52, .72, texture2D(uTile, vO.xz * .07 + one).z)"});
          } else { vec3 w = abs(vN); vec3 o = ${s==="still"?"vP":"vO"}; vec2 q = w.y > .7 ? o.xz : w.x > w.z ? o.zy : o.xy;
            if (k == 7 || k == 8 || k == 0) { t = (k == 8 ? texture2D(uStone, q * .16) : texture2D(uRender, q * .21)).xyz; float old = ${Le?".5":"texture2D(uTile, q * .035).z"}; base = mix(base, vec3(lum) * vec3(1.62, .92, .74), .60) * 1.35 * (.45 + .85 * t.z) * (.62 + .70 * old); }
            else if (k == 4) { t = texture2D(uTile, vec2(turn.x * 5., h * .03)).xyz; float rib = ${Le?"t.z":"texture2D(uTile, vec2(turn.x * 24., h * .012 + one)).z"}; base = mix(base, vec3(.80, .115, .095), .45) * .95 * (.45 + 1.0 * t.z) * (.50 + .95 * rib); }
            else { t = texture2D(uTile, q * .23).xyz; base = mix(base, vec3(lum), .25) * mix(1., .55 + .9 * t.z, near); } }
          n = normalize(n + (side * (t.x * 2. - 1.) + up * (t.y * 2. - 1.)) * (k == 4 ? .4 : k == 8 ? .45 : .95) * near);
          c = lit(base, vP, n, vAo, k == 5 ? .4 : k == 6 ? .07 : .012) + base * vG * .55;
          if (k == 4) c += base * vec3(1.2, .46, .2) * .35 * pow(max(dot(normalize(vP - cameraPosition), uToHeart), 0.), 2.) * vAo; // light through the leaf
          if (k == 3) { // far off, windows are only painted on
            vec2 f = fract(vU) - .5, id = floor(vU), w = fwidth(vU); float on, blur = max(w.x, w.y), e = arch(f / vec2(.20, .31)), hit = 1. - smoothstep(1. - blur * 1.6, 1. + blur * 1.6, e); if (id.y < -.5) hit = 0.;
            vec3 r = room(f / vec2(.20, .31), fract(h2(id + floor(vSeed * 512.)) + vSeed), on), mean = mix(c, vec3(.34, .19, .085), .10); hit *= step(.26, h2(id * 3.1 + vSeed)); c = mix(mix(c, r, hit), mean, smoothstep(.35, 1.1, blur)); }
        }
        return far(c, vP, 1.); } ${Yr}`}),Pf.set(t,n),n)}function Cf(s){const n=new Fl(nn,nn,$i-Ji+60,220,150,!0);if(n.rotateX(Math.PI/2),n.translate(0,Ln,($i+Ji-60)/2),s==="river"){const a=n.attributes.position,r=n.index.array,o=[],l=c=>Math.abs(Zr(Math.atan2(a.getX(c),Ln-a.getY(c))*nn-((Zs+.5)*Xn-Zn)))<78;for(let c=0;c<r.length;c+=3)(l(r[c])||l(r[c+1])||l(r[c+2]))&&o.push(r[c],r[c+1],r[c+2]);n.setIndex(o)}const i=new vt(n,new Ft({uniforms:Qs(),side:Sn,...Va(s==="land",s==="river"),vertexShader:"varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vP; ${Ha}
      vec3 shade() { vec2 q = chartAt(vP); float u = (q.x - .5) * ROUND, z = vP.z; vec4 m = texture2D(uChart, q); vec3 up = normalize(vec3(-vP.x, AXIS - vP.y, 0.)); float d = distance(vP, cameraPosition);
        float across = u - (${((Zs+.5)*Xn-Zn).toFixed(2)} + 16. * sin(z / 190.)), bank = abs(across) - ${Sm.toFixed(1)}; vec3 c; ${s==="river"?"if (bank > 0.) discard;":""}
        vec3 t = texture2D(uTile, vec2(u, z * .5) * .06).xyz, t2 = texture2D(uTile, vec2(u, z) * .013).xyz; float street = smoothstep(.55, .95, m.g);
        if (bank < 0.) { // it flows towards the heart, and carries the heart's light all the way back
          vec3 a = texture2D(uTile, vec2(u * .021, z * .0065 + uTime * .016)).xyz, b = texture2D(uTile, vec2(u * .05 + .3, z * .017 + uTime * .034)).xyz; vec2 s = (a.xy + b.xy - 1.) * smoothstep(1400., 200., d); vec3 V = normalize(vP - cameraPosition), side = normalize(cross(up, vec3(0., 0., 1.)));
          vec3 n = normalize(up + side * s.x * .16 + vec3(0., 0., 1.) * s.y * .10), r = reflect(V, n), toH = normalize(uHeartAt - vP); float fr = .04 + .96 * pow(1. - max(dot(-V, n), 0.), 4.), k = max(dot(r, toH), 0.);
          c = vec3(.085, .014, .016) * (.6 + .5 * wave(vP)) + fr * (vec3(.20, .085, .085) + vec3(1.5, .60, .24) * pow(k, 9.) * wave(vP) + vec3(3.2, 1.5, .6) * pow(k, 90.) * wave(vP)) + fr * vec3(.9, .42, .16) * .5 * smoothstep(-16., -1., bank) * (.4 + a.z);
        } else {
          t = texture2D(uStone, vec2(u, z) * .125).xyz; vec3 soil = mix(vec3(.130, .044, .038), vec3(.30, .125, .085), t2.z) * (.5 + texture2D(uTile, vec2(u, z) * .11).z); vec3 base = mix(soil, mix(vec3(.16, .080, .070), vec3(.56, .37, .29), t.z) * (.6 + .7 * t2.z), max(street, smoothstep(9., 0., bank) * .9));
          c = lit(base, vP, normalize(up + (vec3(t.x, 0., t.y) - vec3(.5, 0., .5)) * .5 * smoothstep(500., 90., d)), exp(-m.b * 2.2), 0.) + base * vec3(1., .47, .18) * m.g * .55; c *= mix(.55, 1., smoothstep(0., 1.4, bank)); }
        return far(c, vP, 1.); } ${Yr}`}));return i.frustumCulled=!1,i}function Lf(s){const e=new vt(new Ul(nn+8,48).translate(0,Ln,$i-6),new Ft({uniforms:Qs(),side:Bt,...Va(s),vertexShader:"varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vP; ${Ha} vec3 shade() { return far(vec3(.045, .016, .034), vP, 1.); } ${Yr}`}));return e.frustumCulled=!1,e}function Df(s=!1){const e=Le&&!s?168:260,t=Le&&!s?44:90,n=new Float32Array((e+1)*(t+1)*3),i=new Float32Array((e+1)*(t+1)*2),a=[];for(let h=0;h<=t;h++)for(let u=0;u<=e;u++){const d=h*(e+1)+u;i[d*2]=u/e,i[d*2+1]=h/t,h<t&&u<e&&a.push(d,d+1,d+e+1,d+1,d+e+2,d+e+1)}const r=new Nt;r.setAttribute("position",new st(n,3)),r.setAttribute("uv",new st(i,2)),r.setIndex(a);const o=new vt(r,new Ft({uniforms:Qs(),side:Bt,...Va(s,!0),vertexShader:`varying vec3 vP; varying vec2 vU; varying float vR; uniform float uTime; uniform vec3 uHeartAt; ${Vl}
      vec3 at(vec2 q) { float a = q.x * 6.28318, v = q.y, b = beat(uTime), comb = pow(.5 + .5 * sin(a * 21. + 2.2 * sin(a * 3. + v * 4.) + v * 3.), 2.) * smoothstep(.06, .30, v) * (1. - .85 * smoothstep(.42, .60, v));
        float r = mix(424., 236., smoothstep(.0, .62, v)) + 60. * smoothstep(.62, 1., v) * (v - .62) / .38 - 26. * exp(-pow((v - .60) / .07, 2.)) - 14. * exp(-pow((v - .18) / .05, 2.)) - 20. * comb - 16. * b * smoothstep(.2, .6, v) + 9. * sin(a * 3. + v * 6.) + 6. * sin(a * 7. - v * 4.);
        return vec3(sin(a) * r, ${Ln.toFixed(1)} - cos(a) * r * (1. - .06 * smoothstep(.3, .6, v)), ${(Ji+10).toFixed(1)} - 330. * v - 20. * comb); }
      varying vec3 vN; void main() { vec3 p = at(uv); vP = p; vU = uv; vR = length(p.xy - vec2(0., ${Ln.toFixed(1)})); vN = cross(at(uv + vec2(.002, 0.)) - p, at(uv + vec2(0., .004)) - p); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying vec3 vP, vN; varying vec2 vU; varying float vR; ${Ha}
      vec3 shade() { vec3 n = normalize(vN), V = normalize(vP - cameraPosition); if (dot(n, V) > 0.) n = -n; float b = beat(uTime), in_ = smoothstep(.35, .85, vU.y), k = dot(n, normalize(uHeartAt + vec3(0., 0., 60.) - vP));
        vec3 flesh = mix(vec3(.42, .085, .060), vec3(.72, .24, .15), .5 + .5 * sin(vU.x * 132. + vU.y * 9.)); float rim = pow(1. - max(dot(-V, n), 0.), 2.5);
        vec3 c = flesh * (vec3(1.9, .80, .40) * max(k + .25, 0.) * (.55 + .5 * b) * (.30 + .75 * in_) + vec3(.10, .055, .06)) * (.45 + 1.1 * texture2D(uTile, vec2(vU.x * 34., vU.y * 3.)).z) + rim * vec3(.55, .20, .11) * (.3 + in_) * (.6 + .5 * b);
        return far(c * 1.5, vP, .62); } ${Yr}`})),l=new vt(new Ul(300,72).translate(0,Ln,Jr.z-20),new Ft({uniforms:Qs(),...Va(s,!0),vertexShader:"varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vP; ${Ha}
      vec3 shade() { // the tricuspid valve, as it looks from the vein's side: three flaps that part between beats and close on each one
        vec2 e = (vP.xy - vec2(0., AXIS)) / 262.; float r = length(e), a = atan(e.y, e.x) - .5, b = beat(uTime), third = 2.0944, l = mod(a + third * .5 + .10 * sin(a * 2.), third) - third * .5, open = mix(.21, .035, b);
        float seam = abs(sin(l)) * r, fray = .030 * sin(r * 34. + a * 5.) + .018 * sin(r * 71. - a * 9.), gap = seam - open * (1. - smoothstep(.15, .84, r)) - fray * (1. - r) - .05 * smoothstep(.16, .0, r) * open * 4.;
        float grain = texture2D(uTile, vec2(l * 1.6 + floor((a + third * .5) / third) * .37, r * .55)).z, cords = pow(texture2D(uTile, vec2(l * 3.1 + a * .4 + .06 * sin(r * 19.), r * .16)).z, 1.6), belly = 1. - abs(l) / (third * .5);
        vec2 q = e * 3.; float f = 0.; for (int i = 0; i < 3; i++) { q = q * mat2(.8, -.6, .6, .8) * 1.7 + vec2(uTime * .05, -uTime * .03); f += abs(sin(q.x + sin(q.y * 1.3))) / float(i + 2); }
        vec3 flap = mix(vec3(.24, .020, .022), vec3(.80, .165, .115), .60 * cords + .40 * grain * grain) * (.34 + .85 * pow(1. - belly, 1.5) * (1. - r * .5) + .30 * r) ; flap += vec3(1.05, .30, .10) * exp(-max(gap, 0.) * 13.) * (.55 + .5 * b);   // light creeping round the edges, and through thin skin
        vec3 light = mix(vec3(2.5, 1.35, .62), vec3(1.25, .36, .12), clamp(f * 1.1 + r * .5, 0., 1.)) * (.85 + .5 * b);
        vec3 c = mix(light, flap, smoothstep(-.012, .012, gap)); return far(c, vP, .16); } ${Yr}`}));o.frustumCulled=l.frustumCulled=!1;const c=new Tt;return c.add(l,o),c}function FM(s){const e=Pu(5),t=[],n=[];for(let h=0;h<fi;h++)for(let u=Ho-40;u>Ji;u-=h===El?17:25)for(const d of[-1,1]){const f=Hs(h*Xn+Al(h,u)+d*($r(h)-1),4.5,u+(d>0?8:0));t.push(f.x,f.y,f.z,1)}for(let h=0;h<fi;h++)for(let u=-3;u<10;u++){const d=-(u*Fn)-(h%2?Fn/2:0)+40-Fn/2;if(!(d<Ji||d>Ho)){for(let f=14;f<Xn-8;f+=21)if(h!==Zs){const p=Hs(h*Xn+f,4.5,d);t.push(p.x,p.y,p.z,.8)}}}for(let h=Ho-40;h>Ji;h-=19)for(const u of[-1,1]){const d=Hs(Rl(h)+u*(Sm+3),4.5,h);t.push(d.x,d.y,d.z,1.2)}const i=Le?5e3:16e3;for(let h=0;h<i;h++){const u=e()<.24?El:Math.floor(e()*fi);n.push(u,e()*2660,(e()*2-1)*($r(u)-1.5),(.9+e()*1.1)*(e()<.6?1:-1))}const a="varying float a; varying vec3 vC; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vC * a * (smoothstep(1., .0, d) * .45 + smoothstep(.42, .12, d)), 1.); }",r=(h,u,d,f=!1)=>{const p=new Nt;p.setAttribute("position",new st(new Float32Array(h.length/4*3),3)),p.setAttribute("q",new st(new Float32Array(h),4));const b=new vu(p,new Ft({uniforms:Qs(),transparent:!0,depthWrite:!1,...f?{blending:tp,blendSrc:Zo,blendDst:Zo,blendSrcAlpha:np,blendDstAlpha:Zo}:{blending:ul},...Va(f),fragmentShader:f?"layout(location = 0) out vec4 oA; layout(location = 1) out vec4 oB; "+a.replace("gl_FragColor = vec4(","oB = vec4(0.); oA = vec4(.7 * sqrt(").replace("smoothstep(.42, .12, d)), 1.)","smoothstep(.42, .12, d))), 0.)"):a,vertexShader:`attribute vec4 q; uniform float uTime, uPx; uniform vec3 uHeartAt; varying float a; varying vec3 vC; const float RAD = ${nn.toFixed(1)}, AXIS = ${Ln.toFixed(1)}; void main() { vec3 p; ${u} vec4 v = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; float s = ${d} * uPx / -v.z; gl_PointSize = clamp(s, 1.6, 40.); a *= min(s * s / 2.56, 1.) * exp(-pow(-v.z * .00085, 1.1)); }`}));return b.frustumCulled=!1,b.renderOrder=4,b},o=[],l=[];for(let h=0;h<t.length;h+=4)(Math.hypot(t[h],t[h+1],t[h+2])<s?o:l).push(...t.slice(h,h+4));const c=(h,u)=>r(h,"p = q.xyz; a = 1.5 * q.w; vC = vec3(1., .56, .24);","1.5",u);return[c(o,!1),l.length?c(l,!0):null,r(n,`float z = ${(Ho-30).toFixed(1)} - mod(q.y + uTime * q.w, 2660.), u = q.x * ${Xn.toFixed(3)} + (q.x < .5 ? 0. : 15. * cos(z * ${(Math.PI*2/Fn).toFixed(6)} + q.x * 3.14159265)) + q.z, w = u / RAD, h = RAD - .9 - .1 * abs(sin(uTime * 6. + q.y)); p = vec3(sin(w) * h, AXIS - cos(w) * h, z); a = .95; vC = mix(vec3(1., .50, .18), vec3(1., .26, .12), fract(q.y * 7.));`,".62")]}async function If(s,e){return(await Xh(s)).slice(1).map((t,n)=>{const i=new qr;i.setAttribute("position",new st(t.at,4)),i.setAttribute("tint",new st(t.col,4,!0)),i.setIndex(t.index);const a=new bs(new Float32Array(e[n]*4),4);a.setUsage(M0),i.setAttribute("go",a),i.instanceCount=0;const r=new vt(i,new Ft({uniforms:{...Qs(),uPos:{value:t.pos},uNor:{value:t.nor}},side:Bt,vertexShader:`attribute vec4 tint, go; uniform sampler2D uPos, uNor, uPaths; uniform float uTime; varying vec3 vP, vN, vC; varying float vK; flat varying float vS;
        vec4 at(sampler2D t, float f) { int i = int(f) * ${t.n} + gl_VertexID; return texelFetch(t, ivec2(i % ${t.W}, i / ${t.W}), 0); }
        void main() { vec3 p, n; mat3 M; vec3 o; vS = fract(go.w);
          if (go.w < 0.) { p = at(uPos, ${Rn}.).xyz; n = at(uNor, ${Rn}.).xyz; float c = cos(go.z), s = sin(go.z); M = mat3(c, 0., -s, 0., 1., 0., s, 0., c); o = vec3(go.x, 0., go.y); p.x += .012 * p.y * sin(uTime * .9 + vS * 30.); } // someone standing at the rail
          else { float s = fract(go.x + uTime * go.z), x = s * 1023., i = floor(x); vec3 a = texelFetch(uPaths, ivec2(int(i), 0), 0).xyz, b = texelFetch(uPaths, ivec2(min(int(i) + 1, 1023), 0), 0).xyz, f = normalize(b - a) * sign(go.z), r = normalize(cross(vec3(0., 1., 0.), f));
            M = mat3(r, cross(f, r), f); o = mix(a, b, x - i) + r * go.y; float step_ = fract((go.x + uTime * abs(go.z)) * ${(Tr.getLength()/(s.walk*.9)).toFixed(2)} + vS * 7.) * ${Rn}.; ${n<2?`float w = fract(step_), n0 = floor(step_), n1 = mod(n0 + 1., ${Rn}.); p = mix(at(uPos, n0).xyz, at(uPos, n1).xyz, w); n = mix(at(uNor, n0).xyz, at(uNor, n1).xyz, w);`:"p = at(uPos, floor(step_)).xyz; n = at(uNor, floor(step_)).xyz;"} }
          p += n * step(abs(tint.a - .39), .02) * ${(t.size*.38).toFixed(4)}; vec3 w = o + M * p; vP = w; vN = M * n; vC = tint.rgb * tint.rgb; vK = tint.a; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,fragmentShader:`varying vec3 vP, vN, vC; varying float vK; flat varying float vS; ${Ha}
        void main() { vec3 n = normalize(vN), c = vC; if (!gl_FrontFacing) n = -n; float grey = dot(c, vec3(.4, .4, .2));
          if (vK > .3 && vK < .5) { float h = fract(vS * 17.3); c = mix(c, grey * (h < .4 ? vec3(2.6, .5, .4) : h < .6 ? vec3(1.6, .75, 1.5) : h < .8 ? vec3(2.4, 1.4, .7) : vec3(2.0, 1.75, 1.4)), step(.25, h) * .85); }
          vec3 toH = normalize(uHeartAt - vP); float k = dot(n, toH), rim = pow(1. - max(dot(normalize(cameraPosition - vP), n), 0.), 3.);
          vec3 o = c * (vec3(1.7, .74, .36) * max(k * .85 + .15, 0.) * wave(vP) + mix(vec3(.10, .05, .055), vec3(.22, .11, .14), .5 + .5 * n.y) + vec3(.30, .14, .055)) + rim * max(k + .4, 0.) * vec3(.30, .11, .05);
          if (vK > .9) o = vec3(5., 2.4, .8); else if (vK > .7) o = vec3(.34, .12, .22); gl_FragColor = vec4(far(o, vP, 1.), 0.); }`}));return r.frustumCulled=!1,{geo:i,mesh:r,go:a}})}const kM=[[-7.4,-8.6,.95],[7.4,-8.6,.95],[12.8,-3.2,.9],[3.4,-10,.5],[-12.2,-3.2,1.45],[-11.5,-7.9,.2],[11.5,-7.9,.2],[-6.6,-1.5,.2],[6.6,-1.5,.2],[-15,-1.4,.5],[15,-1.2,.5],[3.6,-.9,.45],[-3.6,-.9,.45],[9.6,-.4,.45]],Nf=[[-9.7,-8.95,3.3],[-10.4,-8.6,2.6],[5.3,-10.55,3],[-12.9,-5,.2],[-11.6,-5,-.3],[13.7,-6.6,2.5],[9.6,-8.9,3.4]],Uf=s=>12.5-6*(Math.abs(s)/17)**2.4;async function zM(s){const[[e,t],n]=await Promise.all([Ba("city"),Ba("terrace")]),i=new Tt;i.visible=!1;const a=e.info,r=e.spots,o={window:1,glow:2,face:3,leaf:4,brass:5,paint:6,stone:7,pave:8,iron:9,wood:9,cloth:9},l=new Map;for(const te in r){const oe=e.meshes.filter(Gt=>Gt.name.startsWith(te+"@")).map(Gt=>({k:o[Gt.name.split("@")[1]]??0,g:no(Gt,t).g})),H=oe.reduce((Gt,Pt)=>Gt+Pt.g.attributes.position.count,0),Q=new Float32Array(H*3),fe=new Int8Array(H*4),ue=new Uint8Array(H*4),se=new Uint8Array(H*4),Ue=new Uint8Array(H),pe=new Float32Array(H*2),Oe=[];let at=0;const Qe=r[te];for(const{k:Gt,g:Pt}of oe){const bt=Pt.attributes,xe=bt.position.count;fe.set(bt.normal.array,at*4),ue.set(bt.tint.array,at*4),bt.uv&&pe.set(te.startsWith("rib")?bt.uv.array.map(He=>He*3):bt.uv.array,at*2);for(let He=0;He<xe;He++){const et=at+He;for(let P=0;P<3;P++)Q[et*3+P]=bt.position.array[He*3+P]-Qe[P],se[et*4+P]=Math.min(Math.sqrt(Math.max(bt.town.array[He*3+P],0)/1.6),1)*255;se[et*4+3]=Math.max(Math.min(Math.max(bt.heart.array[He*3+1],0),1)*255,/pier|rib|span/.test(te)?150:0),Ue[et]=Gt}const Vt=Pt.index.array;for(let He=0;He<Vt.length;He++)Oe.push(Vt[He]+at);at+=xe}const k=new Nt;k.setAttribute("position",new st(Q,3)),k.setAttribute("normal",new st(fe,4,!0)),k.setAttribute("tint",new st(ue,4,!0)),k.setAttribute("glow",new st(se,4,!0)),k.setAttribute("kind",new st(Ue,1)),k.setAttribute("uv",new st(pe,2)),k.setIndex(Oe),l.set(te,k),await Wo()}Wi.uTile.value=Gs("tissue"),Wi.uStone.value=Gs("stones"),Wi.uRender.value=Gs("render"),Wi.uSlate.value=Gs("slates");const c=DM(a);await Wo(),Wi.uChart.value=IM(c,a),await Wo();const h=new Float32Array(1024*2*4),u=new A,d=new A,f=new Fe,p=new A,b=new A,g=new A,m=new A;[Tr,Vo].forEach((te,oe)=>{te.arcLengthDivisions=2e3,te.getSpacedPoints(1023).forEach((H,Q)=>H.toArray(h,(oe*1024+Q)*4))}),Wi.uPaths.value=new Xa(h,1024,2,kn,Cn),Wi.uPaths.value.needsUpdate=!0;const v=Le?300:1/0,y=Le?new LM(1792,new A(0,2.4,-6),`vec3(0., ${Ln.toFixed(1)}, ${Jr.z.toFixed(1)})`):null;y&&i.add(y.quad);let _=0;const M=(te,oe,H,Q)=>{if(!oe.length)return;const fe=l.get(te).clone(),ue=new rl(fe,kc("still",Q>=0),oe.length);if(oe.forEach((se,Ue)=>ue.setMatrixAt(Ue,se)),fe.setAttribute("aSeed",new bs(new Float32Array(H),1)),ue.computeBoundingSphere(),ue.name=te,Q>=0)ue.userData.side=Q,y.scene.add(ue);else{i.add(ue),ue.renderOrder=2;const se=new rl(fe,UM,oe.length);se.instanceMatrix=ue.instanceMatrix,se.boundingSphere=ue.boundingSphere,se.name="first",se.renderOrder=1,i.add(se)}_+=oe.length},w=Le?60:190,x=Le?125:720,S=new A(0,2,0),C=new Map,R=(te,oe,H,Q,fe=1)=>{const ue=H.distanceTo(S),se=ue/fe,Ue=ue>v+(fe>1.5?40:0),pe=se<w?0:se<x||Ue&&se<720||Le&&fe>1.5?1:2,Oe=`${te}_${pe}`,at=Ue?"far"+CM(p.subVectors(H,S)):Le?"n"+Math.floor((Math.atan2(H.x,-H.z)/Math.PI+1)*3.999):pe<2?"":H.z>40?"b":H.x>0?"r":"l",Qe=C.get(Oe+"/"+at)??{ms:[],seeds:[]};Qe.ms.push(oe),Qe.seeds.push(Q),C.set(Oe+"/"+at,Qe)};for(const te in c)for(const oe of c[te]){Hs(oe.u,0,oe.z,u);const H=oe.u/nn;g.set(-Math.sin(H),Math.cos(H),0),b.set(Math.cos(H),Math.sin(H),0).multiplyScalar(Math.cos(oe.turn)).addScaledVector(m.set(0,0,1),Math.sin(oe.turn)),m.crossVectors(b,g),f.makeBasis(b,g,m).scale(p.set(oe.size,oe.size*oe.tall,oe.size)).setPosition(u),R(te,f.clone(),u,oe.seed,te==="spire"||te==="stack"||te==="hall"?1.7:te==="grove"?.7:1)}for(const te of wm)for(let oe=0;oe<24;oe++)f.makeTranslation(0,Ln,te).multiply(new Fe().makeRotationZ(oe/24*Math.PI*2)).multiply(new Fe().makeTranslation(0,-nn,0)),Hs(oe/24*Zn,0,te,u),R("rib",f.clone(),u,.37+oe*.001,1.6);const N=(te,oe,H,Q)=>{const fe=Math.floor(oe/24);for(let ue=0;ue<fe;ue++){te(ue*24/oe,u),te((ue+1)*24/oe,d),b.subVectors(d,u);const se=b.length();if(b.normalize(),u.add(d).multiplyScalar(.5),m.crossVectors(b,H).normalize(),g.crossVectors(m,b),f.makeBasis(b,g,m).scale(p.set(se/24*1.004,1,1)).setPosition(u),R("span",f.clone(),u,.61),Q){te(ue*24/oe,u),u.y-=8.6;const Ue=Ln-Math.sqrt(nn*nn-u.x*u.x),pe=u.y-Ue;pe>4&&(f.makeRotationY(Math.atan2(-b.z,b.x)).scale(p.set(1,pe,1)).setPosition(u.x,Ue,u.z),R("pier",f.clone(),u,.5))}}};N((te,oe)=>Tr.getPointAt(Math.min(te,1),oe),Tr.getLength(),new A(0,1,0),!0),N((te,oe)=>Vo.getPointAt(Math.min(te,1),oe),Vo.getLength(),new A(0,1,0),!0);for(const[te,oe,H,Q]of[[-1.25,1.75,-610,34],[-2.3,.95,-1010,40],[1.2,-2,-1420,44],[-1,2.5,-1830,40]]){const fe=Hs(te*nn,20,H),ue=Hs(oe*nn,20,H-60),se=fe.clone().add(ue).multiplyScalar(.5),Ue=new A(0,Ln,se.z).sub(se).setZ(0).normalize();Ue.y<0&&Ue.negate(),N((pe,Oe)=>{Oe.lerpVectors(fe,ue,pe).addScaledVector(Ue,Q*4*pe*(1-pe))},fe.distanceTo(ue),Ue,!1)}for(const[te,oe]of C){const[H,Q]=te.split("/");M(H,oe.ms,oe.seeds,Q.startsWith("far")?+Q.slice(3):-1)}await Wo();const F=Pu(9),U=(te,oe,H)=>{const Q=l.get(te),fe=new qr;for(const se in Q.attributes)fe.setAttribute(se,Q.attributes[se]);fe.setIndex(Q.index),fe.setAttribute("go",new bs(new Float32Array(H),4)),fe.instanceCount=H.length/4;const ue=new vt(fe,kc(oe));ue.frustumCulled=!1,i.add(ue)},L=(te,oe)=>Array.from({length:te},oe).flat();U(Le?"ferry_1":"ferry_0","drift",[[330,318,7,.028],[470,290,6,.955],[250,352,6.5,.94],[600,330,7,.015]].flat()),U("ferry_1","drift",L(Le?12:46,()=>[F()*2600,110+210*Math.sqrt(F()),6+F()*5,F()])),U("ferry_2","drift",L(Le?55:260,()=>[F()*2600,40+290*Math.sqrt(F()),6+F()*6,F()])),U(Le?"barge_2":"barge_1","river",L(Le?30:54,()=>[F()*2600,(F()*2-1)*33,2.5+F()*2.5,F()]));const O=Vo.getLength();U("tram_1","road",Array.from({length:6},(te,oe)=>Array.from({length:5},(H,Q)=>[oe/6-Q*11/O*(oe%2?-1:1)+1,(oe%2,2.4),(oe%2?-1:1)*17/O,1.2+oe*.1])).flat(2));const[B,D,K]=FM(v);i.add(Cf(y?"river":"all"),Df(),B,K),y?y.scene.add(Cf("land"),...Df(!0).children,Lf(!0),D):i.add(Lf(!1)),i.traverse(te=>{te.renderOrder||(te.renderOrder=3)});const G=gm(n[0],n[1]);i.add(G.group);const V=new kl([[17.5,0],[15.5,6],[14,30],[13.6,62],[14.4,74],[16.6,80],[17.2,84.2],[17.2,84.21],[2,84.4]].map(([te,oe])=>new Re(te,oe)),48);{const te=V.attributes.position.count,oe=V.attributes.position,H=new Float32Array(te*2);for(let Q=0;Q<te;Q++)H[Q*2]=V.attributes.uv.getX(Q)*26,H[Q*2+1]=oe.getY(Q)>84.205?-3:(oe.getY(Q)-1.5)/4.2;V.setAttribute("uv",new st(H,2)),V.setAttribute("kind",new st(new Uint8Array(te).fill(3),1)),V.setAttribute("tint",new st(new Uint8Array(te*4).map((Q,fe)=>[152,92,90,255][fe%4]),4,!0)),V.setAttribute("glow",new st(new Uint8Array(te*4).map((Q,fe)=>fe%4===3?200:0),4,!0))}const de=new rl(V,kc("still"),1);de.setMatrixAt(0,f.makeTranslation(0,-Mm,6)),V.setAttribute("aSeed",new bs(new Float32Array([.21]),1)),de.frustumCulled=!1,de.renderOrder=2,i.add(de);const ge=Le?1200:2200,ie=Math.round(ge*.86),j=[{w:await If(Ga,[70,420,ie]),n:ie},{w:await If($s,[24,90,ge-ie]),n:ge-ie}],ae=Tr.getLength(),ve=j.map(({w:te,n:oe},H)=>(te.forEach(Q=>{Q.mesh.renderOrder=3,i.add(Q.mesh)}),{W:te,all:Array.from({length:oe},(Q,fe)=>{const ue=F()<.45;return[F()**1.7,(ue?-1:1)*0+(1+F()*4.6),(ue?-1:1)*(.95+F()*.55)/ae,.001+(fe*.618034+H*.3)%1*.998]})})),Ae=new A,me=Le?[6,26,170]:[20,95,1500],Ke=(te,oe)=>{const H=ne.time.value;ve.forEach(({W:Q,all:fe},ue)=>{const se=[0,0,0],Ue=(pe,Oe)=>{for(;pe<2&&se[pe]*4>=Q[pe].go.array.length;)pe++;se[pe]*4<Q[pe].go.array.length&&Q[pe].go.array.set(Oe,se[pe]++*4)};Nf.forEach(([pe,Oe,at],Qe)=>{ue===0&&Ue(Math.hypot(pe-te.x,Oe-te.z)<me[0]*1.8?0:1,[pe,Oe,at,-(.1+Qe*.127)])});for(const pe of fe){const Oe=((pe[0]+H*pe[2])%1+1)%1,at=Math.min(Math.round(Oe*1023),1023)*4,Qe=Ae.fromArray(h,at).distanceTo(te);Qe<me[2]&&(!oe||Ae.sub(te).dot(oe)>Qe*.35-3)&&Ue(Qe<me[0]?0:Qe<me[1]?1:2,pe)}Q.forEach((pe,Oe)=>{pe.geo.instanceCount=se[Oe],pe.go.needsUpdate=!0,pe.mesh.visible=se[Oe]>0})})};return Ke(S),{group:i,update(te,oe){Ke(te,oe),y?.update(s)},away:y,keep:te=>{te.x=Je.clamp(te.x,-16.1,16.1);let oe=Math.min(-te.z,Uf(te.x)-.85);for(const[H,Q,fe]of[...kM,...Nf.map(([ue,se])=>[ue,se,.3]),[0,13.4,13.55]]){const ue=te.x-H,se=oe+Q,Ue=Math.hypot(ue,se)||1,pe=fe+.28;Ue<pe&&(te.x=H+ue/Ue*pe,oe=-Q+se/Ue*pe)}te.x=Je.clamp(te.x,-16.1,16.1),te.z=-Math.min(Math.max(oe,-.6),Uf(te.x)-.7)},clear:(te,oe)=>{const H=oe.x-te.x,Q=oe.z-te.z,fe=te.x,ue=te.z-13.4,se=H*H+Q*Q,Ue=fe*H+ue*Q,pe=fe*fe+ue*ue-13.7**2,Oe=Ue*Ue-se*pe;return Oe>0&&Ue<0&&pe>0?Je.clamp((-Ue-Math.sqrt(Oe))/se,.12,1):1},count:_,detail:G.detail,size(te){Wi.uPx.value=te}}}const ba=Je.smoothstep,Ei=Je.clamp,OM=new A(0,1,0),pt=new A,Mn=new A,Ra=new A,Am=new Fe,Ff=new Fe,BM=new an,GM=.55,wi=-1;class kf{p;length;constructor(e){const t=new ja(e);t.arcLengthDivisions=e.length*6,this.length=t.getLength(),this.p=t.getSpacedPoints(Math.round(this.length))}at(e,t){const n=Ei(e/this.length*(this.p.length-1),0,this.p.length-1.001),i=Math.floor(n);return t.lerpVectors(this.p[i],this.p[i+1],n-i),e<0&&t.addScaledVector(Ra.subVectors(this.p[0],this.p[1]).normalize(),-e),t}pose(e,t,n){this.at(e+3.25,pt),this.at(e-3.25,Mn),t.position.addVectors(pt,Mn).multiplyScalar(.5);const i=Mn.sub(pt).normalize();n&&i.negate();const a=pt.crossVectors(OM,i).normalize();t.quaternion.setFromRotationMatrix(Am.makeBasis(a,Ra.crossVectors(i,a),i)),t.updateMatrixWorld(!0)}find(e){let t=0;for(;t<this.length&&!e(this.at(t,pt));)t+=.05;return t}}const zf=new A(-34,82,-80).normalize(),ls={lanes:{shade:[.23,.09,.078],warm:[.6,.28,.17],core:[.2,.1,.05],thick:.0028,pulse:.22,gain:1.58,outside:[.24,.135,.14],beam:[.85,.47,.29],key:[1,.74,.52],power:3.6,env:.9,shafts:.25},city:{shade:[.135,.034,.04],warm:[.46,.15,.085],core:[.18,.08,.036],thick:.0012,pulse:.55,gain:1,outside:[.24,.135,.14],beam:[.85,.47,.29],key:[1,.66,.46],power:3.4,env:.9,shafts:.22},street:{shade:[.046,.02,.046],warm:[.255,.098,.058],core:[.26,.109,.044],thick:.0135,pulse:1,gain:1,outside:[.13,.065,.085],beam:[.75,.34,.18],key:[1,.55,.32],power:2.4,env:.95,shafts:1},vein:{shade:[.04,.014,.024],warm:[.1,.034,.03],core:[.05,.02,.01],thick:.016,pulse:.25,gain:2.1,outside:[.1,.042,.038],beam:[.16,.07,.04],key:[1,.55,.32],power:.9,env:.7,shafts:0},heart:{shade:[.06,.014,.018],warm:[.3,.085,.045],core:[.2,.08,.03],thick:.011,pulse:1,gain:1,outside:[.22,.066,.045],beam:[.75,.27,.13],key:[1,.46,.26],power:2.2,env:.85,shafts:.2},artery:{shade:[.16,.07,.07],warm:[.75,.47,.38],core:[.5,.36,.26],thick:.01,pulse:.5,gain:.8,outside:[.28,.14,.12],beam:[.9,.62,.46],key:[1,.78,.62],power:2.6,env:.9,shafts:.6},lungs:{shade:[.4,.44,.56],warm:[.86,.68,.56],core:[.5,.4,.28],thick:.0042,pulse:.12,gain:.3,outside:[.36,.38,.46],beam:[1.35,1.05,.78],key:[1,.86,.7],power:4.6,env:1,shafts:.35}};class HM{constructor(e,t,n,i,a){this.cars=e,this.him=t,this.her=n,this.street=i,this.streetKeep=a;const r=o=>{const l=Ei((Math.abs(o-2)-8)/26,0,1);return new A(o,8.845,-(17.2+6*l*l*(3-2*l)))};this.rails={street:new kf(Array.from({length:96},(o,l)=>r(47-l)))},this.stops.street=this.rails.street.find(o=>o.x<=wi),this.show(!1)}where="street";dark=0;mood=structuredClone(ls.street);toHeart=ne.toHeart.value.clone();heartAt=ne.heartAt.value.clone();seated=!1;train={s:-60,v:0,on:"street",doors:0,state:"away",t:0};rails;stops={street:0,ride:0};ride;next;nextPass=14;held=0;was=0;stations={platform:new Fe().makeTranslation(0,9.35,-18.75),lungs:new Fe};add(e){this.ride=e,this.rails.ride=new kf(e.line);const t=e.line.reduce((n,i)=>Math.abs(i.z+e.stop)<Math.abs(n.z+e.stop)?i:n);this.stations.lungs.makeBasis(pt.set(0,0,1),Mn.set(0,1,0),Ra.set(-1,0,0)).setPosition(t.x+1.55,t.y+.505,-e.stop),this.stops.ride=this.rails.ride.find(n=>-n.z>=e.stop-wi)}city;lanes;addLanes(e){this.lanes=e}ready=!1;gate=()=>!0;rolling=()=>0;leave=()=>!0;get cutting(){return!!this.next}go(e,t="south"){this.cutTo(()=>this.stand(e,t))}stand(e,t="south"){if(e==="terrace")return this.goUp(!0);if(e==="street")return this.goUp(!1);this.where="lanes",this.folded();const n=t==="south",i=n?Math.PI:0,a=this.lanes.ends[t];this.him.place(pt.set(.35,0,a),i),this.her.place(pt.set(-.6,0,a+(n?-.4:.4)),i),this.breathe(10),this.changed?.(),this.moved?.(i)}folded(){const e=this.train,t=this.where;e.on==="street"&&t!=="street"&&(e.state="away",e.v=0,this.show(!1)),this.street.group.visible=t==="street",this.city&&(this.city.group.visible=t==="terrace"),this.lanes&&(this.lanes.group.visible=t==="lanes")}addCity(e){this.city=e}goUp(e){this.where=e?"terrace":"street",this.folded(),e?(this.him.place(pt.set(-.9,0,-6.6),Math.PI-.22),this.her.place(pt.set(-2.1,0,-7),Math.PI-.3)):(this.him.place(pt.set(-1.2,0,11.2),Math.PI),this.her.place(pt.set(-.2,0,10.8),Math.PI)),this.breathe(10),this.changed?.(),this.moved?.(e?Math.PI-.22:Math.PI)}get riding(){return this.where==="train"}get lead(){return this.cars[0].root}get aboard(){return this.riding||(this.where==="platform"||this.where==="lungs")&&this.local(this.stations[this.where],Ra.copy(this.him.root.position)).z>.8}get speed(){return this.train.v}get inHeart(){return this.riding&&this.train.on==="ride"}get outOfStreet(){return this.train.on==="ride"}track(e){return this.ride.line.reduce((n,i)=>Math.abs(i.z+e)<Math.abs(n.z+e)?i:n).clone()}get y(){return-this.cars[0].root.position.z}show(e){for(const t of this.cars)t.root.visible=e}pose(e){const t=this.rails[this.train.on];if(this.cars.forEach((a,r)=>t.pose(this.train.s-r*10.82,a.root,r===2)),e)for(const a of this.cars)a.near(e.distanceTo(a.root.position));const n=ba(this.train.doors,0,1)*.7,i=this.cars[0].doors;i[0].position.z=-n,i[1].position.z=n}detail(e){for(const t of this.cars)t.near(e.distanceTo(t.root.position))}local(e,t){return t.applyMatrix4(Ff.copy(e).invert())}keepCar(e){e.z=Ei(e.z,-4.75,4.4);const t=-e.z,n=Math.abs(t)<.72?.95:t>4.45?.7:.4;e.x=Ei(e.x,-n,n)}keepPlatform(e){let t=-e.z;const n=this.train.doors>.8&&Math.abs(this.train.v)<.01,i=Math.abs(e.x-wi)<.46;if(t<.35&&t>-.55&&!(n&&i)&&(t=.35),t<.35&&t>-.62&&(e.x=Ei(e.x,wi-.4,wi+.4)),t>=.35){e.x=Ei(e.x,-6.6,5.8),t=Math.min(t,Math.abs(e.x+2.4)<1.15?2.15:2.95);for(const[a,r,o]of[[4.55,2,1.34],[-5.6,2.88,.36],[.9,2.88,.36]]){const l=e.x-a,c=t-r,h=Math.hypot(l,c)||1;h<o&&(e.x=a+l/h*o,t=r+c/h*o)}t=Ei(t,.35,2.95)}e.z=-t}keep=e=>{if(this.where==="street")return this.streetKeep(e);if(this.where==="terrace")return this.city.keep(e);if(this.where==="lanes")return this.lanes.keep(e);const t=e.y;if(this.where!=="train"){const n=this.stations[this.where];this.keepPlatform(this.local(n,e));const i=-e.z<-.62;if(e.applyMatrix4(n),!i){e.y=t;return}}this.keepCar(this.local(this.lead.matrixWorld,e)),e.applyMatrix4(this.lead.matrixWorld),e.y=t};height=(e,t)=>{if(this.where==="street")return this.street.height(e,t);if(this.where==="terrace")return 0;if(this.where==="lanes")return this.lanes.height(e,t);if(this.where!=="train")return pt.setFromMatrixPosition(this.stations[this.where]).y;const n=this.lead.matrixWorld.elements,i=e-n[12],a=t-n[14];return n[13]+GM*n[5]-(n[4]*i+n[6]*a)/n[5]};spot=new A;free(e,t){return this.keep(this.spot.set(e,0,t)),Math.hypot(this.spot.x-e,this.spot.z-t)<.06}way(e,t,n){if(this.where!=="platform"&&this.where!=="lungs")return!1;const i=this.stations[this.where],a=-this.local(i,pt.copy(e)).z,r=pt.x,o=-this.local(i,Mn.copy(t)).z;return(o<-.9?a<-.9:a>-.6)?!1:o<-.9&&a<.6&&Math.abs(r-wi)<.42?(n.set(wi+(Mn.x>wi?-.95:.95),0,1.55).applyMatrix4(i),!0):(n.set(wi,0,Math.abs(r-wi)>.3&&a>.3?-.55:o<a?1.3:-.9).applyMatrix4(i),!0)}clear(e,t){if(this.where==="street")return 1;if(this.where==="terrace")return this.city.clear(e,t);if(this.where==="lanes")return this.lanes.clear(e,t);let n=1;const i=this.riding||-this.local(this.stations[this.where],Ra.copy(e)).z<-.3,a=(r,o,l,c)=>{const h=o-r;o>c&&(n=Math.min(n,(c-r)/h)),o<l&&(n=Math.min(n,(l-r)/h))};if(i)this.local(this.lead.matrixWorld,pt.copy(e)),this.local(this.lead.matrixWorld,Mn.copy(t)),a(pt.x,Mn.x,-1.12,1.12),a(pt.y,Mn.y,.75,2.86),a(pt.z,Mn.z,-5.35,4.7);else{const r=this.stations[this.where];this.local(r,pt.copy(e)),this.local(r,Mn.copy(t)),this.lead.visible&&this.train.v<6&&a(pt.z,Mn.z,-99,-.12);const o=Mn.x-pt.x,l=Mn.z-pt.z,c=pt.x-4.55,h=pt.z+2,u=2.5,d=o*o+l*l,f=c*o+h*l,p=c*c+h*h-u,b=f*f-d*p;b>0&&f<0&&p>0&&(n=Math.min(n,(-f-Math.sqrt(b))/d))}return Ei(n,.12,1)}carry(e,t){const n=new Fe().multiplyMatrices(this.lead.matrixWorld,Ff.copy(e).invert()),i=Math.atan2(n.elements[8],n.elements[10]);this.him.carry(n,i),this.her.carry(n,i),t(n,i)}cutTo(e){this.next||(this.next=e)}put(e,t,n,i,a){const r=this.stations[e],o=pt.set(n,0,-i).applyMatrix4(r);BM.setFromRotationMatrix(r);const l=Math.atan2(r.elements[8],r.elements[10]);t.place(o,a+l)}call(e){const t=this.train;t.on="street",t.s=this.stops.street-e,t.v=11,t.state="arriving",t.doors=0,this.show(!0)}doorways(){const e=this.him.root.position;Math.max(this.him.speed,this.rolling())<.3||this.next||(this.where==="street"&&Math.hypot(e.x-5.05,e.z+14.75)<.75&&Math.cos(this.him.heading-Math.atan2(.55,-.83))>.3?this.cutTo(()=>{this.where="platform",this.put("platform",this.him,-1.5,1.7,-Math.PI/2-.5),this.put("platform",this.her,-2.3,1.1,-Math.PI/2-.4),this.call(52),this.moved?.(-Math.PI/2-.22)}):this.where==="street"&&this.lanes&&Math.hypot(e.x+1.2,e.z-15.4)<.85&&Math.cos(this.him.heading)>.4?this.go("lanes","gate"):this.where==="lanes"&&this.ready&&e.z<this.lanes.ends.gate-1.3&&Math.abs(e.x)<2.2&&Math.cos(this.him.heading)<-.4&&this.gate()?this.go("street"):this.where==="lanes"&&this.city&&e.z>this.lanes.ends.south+1.4&&Math.cos(this.him.heading)>.5?this.go("terrace"):this.where==="terrace"&&Math.hypot(e.x,e.z+.6)<.7&&Math.cos(this.him.heading)>.4?this.lanes&&this.leave()&&this.go("lanes"):this.where==="platform"&&(this.local(this.stations.platform,pt.copy(e)),Math.hypot(pt.x-3.35,-pt.z-1.35)<.42&&Math.sin(this.him.heading)>.3&&this.cutTo(()=>{this.where="street",this.him.place(pt.set(4.3,0,-13.6),-.6),this.her.place(pt.set(3.6,0,-14.2),-.4),this.moved?.(-.6),this.train.state==="waiting"&&(this.train.state="closing")})))}moved;changed;update(e,t){const n=this.train;if(this.next){if(this.dark=Math.min(this.dark+e/.32,1),this.dark===1){const f=this.next;this.next=void 0,f()}}else this.dark=Math.max(this.dark-e/.6,0);this.doorways();const i=Am.copy(this.lead.matrixWorld).clone(),a=n.v,r=this.rails[n.on];n.t+=e;const o=(f,p=1.5,b=2.2)=>{n.v=f>n.v?Math.min(n.v+p*e,f):Math.max(n.v-b*e,f)},l=(f,p,b=1.3)=>{const g=f-n.s;return o(Math.min(p,Math.sqrt(Math.max(2*b*g,0))+.02),1.5,4),g<.03?(n.s=f,n.v=0,!0):!1},c=()=>{const f=this.stations[this.where],p=-this.local(f,pt.copy(this.him.root.position)).z,b=-this.local(f,pt.copy(this.her.root.position)).z;return p<-.75&&b<-.75};if(n.state==="away"?this.where==="street"&&(this.nextPass-=e)<0&&(this.nextPass=38+Math.random()*20,n.on="street",n.s=6,n.v=9,n.state="passing",this.show(!0)):n.state==="passing"?(n.v=9,n.s>r.length+22&&(n.state="away",this.show(!1))):n.state==="arriving"?l(this.stops[n.on],n.on==="street"?11:9)&&(n.state="waiting",n.t=0,this.riding&&(this.where="lungs")):n.state==="waiting"?(n.doors=Math.min(n.doors+(n.t>.5?e/1.1:0),1),this.held=(this.where==="platform"||this.where==="lungs")&&n.t>2.5&&c()?this.held+e:0,this.held>1.1&&(n.state="closing",n.t=0,this.held=0,this.where="train")):n.state==="closing"?(n.doors=Math.max(n.doors-e/1,0),n.t>1.6&&n.doors===0&&(n.state="leaving",n.t=0)):n.state==="leaving"?(o(12,1.25),n.on==="street"&&!this.riding?n.s>r.length+22&&(n.state="away",n.v=0,this.show(!1)):n.on==="street"&&n.s>r.length-14?this.ride?this.cutTo(()=>{this.moveTo("ride",34,t),n.state="riding",n.v=12,this.enter(!0)}):(o(0,1,6),this.dark=Math.min(this.dark+e/.3,1)):n.on==="ride"&&n.s>this.stops.ride+60&&this.cutTo(()=>{this.enter(!1),this.moveTo("street",this.stops.street-44,t),n.state="arriving",n.v=10,this.where="train",this.home=!0})):n.state==="riding"&&this.throughTheHeart(e,o,l),this.home&&n.state==="waiting"&&(this.where="platform",this.home=!1),n.s+=n.v*e,this.pose(),this.where==="train"){const f=i;this.carry(this.jumped?this.lead.matrixWorld.clone():f,t)}this.jumped=!1;const h=(n.v-a)/Math.max(e,.001),u=this.yawRate(e),d=this.sw;d.vx+=(-38*d.x-3.2*d.vx-u*n.v*.9+Math.sin(ne.time.value*5.1)*.25*Math.min(n.v/10,1))*e,d.vz+=(-38*d.z-3.2*d.vz+h*.9)*e,d.x+=d.vx*e,d.z+=d.vz*e,pm.value.set(Ei(d.x,-.14,.14),Ei(d.z,-.14,.14)),this.breathe(e)}sw={x:0,z:0,vx:0,vz:0};home=!1;jumped=!1;yawRate(e){const t=Math.atan2(this.lead.matrixWorld.elements[8],this.lead.matrixWorld.elements[10]);let n=t-this.was;return n=Math.atan2(Math.sin(n),Math.cos(n)),this.was=t,Math.abs(n)>.2?0:n/Math.max(e,.001)}moveTo(e,t,n){const i=this.lead.matrixWorld.clone();this.train.on=e,this.train.s=t,this.pose(),this.carry(i,n),this.jumped=!0}enter(e){this.street.group.visible=!e,this.ride.group.visible=e,this.changed?.()}wait=0;throughTheHeart(e,t,n){const i=this.train,a=this.ride,r=this.y,o=a.gates.tri.open,l=a.gates.pul.open,c=(d,f,p)=>{d.value+=(f-d.value)*(1-Math.exp(-p*e))},h=r>a.tri-6&&r<a.pul-2;c(o,r>a.tri-34&&r<a.tri+34?1:0,r>a.tri?7:2.6),r<140?t(13):r<a.tri+6?t(8,1.5,2.4):h&&this.wait<3.1?(n(i.s+(a.pul-22-r),9,1.7)||a.pul-22-r<.05)&&(i.v=0,this.wait+=e):r<a.pul+45?t(19,8.5):r<a.mouth-25?t(14,2,2.4):n(this.stops.ride,9.5)&&(i.state="arriving",i.t=0,this.wait=0);const u=h&&this.wait>.5?ba(this.wait,.5,2.6):0;Vh.value+=(u*2-Vh.value)*(1-Math.exp(-(u?4:1.6)*e)),c(l,this.wait>2.35&&r<a.pul+36?1:0,r<a.pul?8:4)}breathe(e,t=this.y,n=this.lead.position){const i=this.mood,a=this.train.on==="ride"&&this.outside,r=this.where==="terrace"?[[ls.city,1]]:this.where==="lanes"?[[ls.lanes,1]]:a?(()=>{const l=ba(t,140,165),c=ba(t,268,300),h=ba(t,372,424);return[[ls.vein,1-l],[ls.heart,l*(1-c)],[ls.artery,c*(1-h)],[ls.lungs,h]]})():[[ls.street,1]];for(const l in i){const c=i[l];if(Array.isArray(c))for(let h=0;h<3;h++)c[h]=r.reduce((u,[d,f])=>u+d[l][h]*f,0);else i[l]=r.reduce((h,[u,d])=>h+u[l]*d,0)}const o=this.mood;if(ne.shade.value.fromArray(o.shade),ne.warm.value.fromArray(o.warm),ne.core.value.fromArray(o.core),ne.thick.value=o.thick,ne.pulse.value=o.pulse,ne.gain.value=o.gain,ne.outside.value.fromArray(o.outside),ne.beam.value.fromArray(o.beam),a){const l=this.rails.ride,c=ba(t,385,425);if(l.at(this.train.s-this.y+t+60,pt),pt.y+=2,t<this.ride.pul&&t>100&&pt.set(0,3,-(t<this.ride.tri-4?this.ride.tri:this.ride.pul)),Mn.subVectors(pt,n).normalize().lerp(Ra.set(.646,.437,-.625),c).normalize(),ne.toHeart.value.lerp(Mn,1-Math.exp(-3*e)).normalize(),ne.heartAt.value.copy(n).addScaledVector(ne.toHeart.value,c>.5?400:60),t<150||t>280&&t<345){const h=.5+.5*Math.cos((t-8)/11.5*Math.PI*2);ne.outside.value.multiplyScalar(.55+1.5*h*h)}o.pulse>.4&&ne.beam.value.multiplyScalar(.7+.7*Kr(ne.time.value))}else this.where==="terrace"?(ne.heartAt.value.copy(Jr),ne.toHeart.value.copy(Jr).normalize()):this.where==="lanes"?(ne.toHeart.value.copy(zf),ne.heartAt.value.copy(this.him.root.position).addScaledVector(zf,260)):(ne.toHeart.value.copy(this.toHeart),ne.heartAt.value.copy(this.heartAt))}get outside(){return!!this.ride?.group.visible}outsideShot(e,t,n){const i=this.rails[this.train.on],a=this.train.s,r=this.y,o=this.lead.position,l=this.train.on==="ride";if(n.copy(o),n.y+=1.9,!l){t.set(-3,13.2,-27.5),n.y+=.2;return}r<138?(i.at(a+15.5,t),t.y+=2.9+.2*Math.sin(e*.4),t.x+=1.7,i.at(a+3,n),n.y+=1.7):r<214?t.set(5.4,5.6-.02*(r-138),-(224-.02*(r-138))):r<258?(t.set(-3.6,4.6,-(262.5-.04*(r-214))),i.at(a+1,n),n.y+=1.8):r<372?(i.at(a-33,t),t.y+=4.6,i.at(a+10,n),n.y+=1.5):r<470?(t.set(-5,13,-462),n.y+=.6):(i.at(this.stops.ride+22,t),t.x-=6.5,t.y+=5.2,n.y+=.4)}}async function VM(s){const[e,t]=await Ba("lanes"),n=gm(e,t),i=n.group,a=e.edge,r=e.solid,o=e.spots,l=e.ways,c=e.well,h=(H,Q,fe,ue)=>{const se=Je.clamp((Q-a.x0)/a.step,0,a.w-1.001),Ue=Je.clamp((-fe-a.y0)/a.step,0,a.h-1.001),pe=Math.floor(se),Oe=Math.floor(Ue),at=se-pe,Qe=Ue-Oe,k=Oe*a.w+pe;return((H[k]*(1-at)+H[k+1]*at)*(1-Qe)+(H[k+a.w]*(1-at)+H[k+a.w+1]*at)*Qe)/ue},u=(H,Q)=>h(a.d,H,Q,20),d=(H,Q)=>h(a.z,H,Q,200),f=(H,Q)=>{for(let fe=0;fe<2;fe++){const ue=u(H.x,H.z)+Q;if(ue<=0)return;const se=.25,Ue=u(H.x+se,H.z)-u(H.x-se,H.z),pe=u(H.x,H.z+se)-u(H.x,H.z-se),Oe=Math.hypot(Ue,pe)||1;H.x-=Ue/Oe*ue,H.z-=pe/Oe*ue}},p=H=>{for(const[Q,fe,ue]of r){const se=H.x-Q,Ue=H.z-fe,pe=Math.hypot(se,Ue)||1,Oe=ue+.26;pe<Oe&&(H.x=Q+se/pe*Oe,H.z=fe+Ue/pe*Oe)}f(H,.32)},b=r.filter(H=>H[2]===.62),g=(H,Q)=>{const fe=Math.hypot(Q.x-H.x,Q.z-H.z),ue=Math.ceil(fe/.2);for(let se=1;se<=ue;se++){const Ue=se/ue,pe=H.x+(Q.x-H.x)*Ue,Oe=H.z+(Q.z-H.z)*Ue;if(u(pe,Oe)>-.22||Math.hypot(pe-c[0],Oe-c[1])<c[2]-.1||b.some(([at,Qe])=>Math.hypot(pe-at,Oe-Qe)<.72))return Math.max((se-1)/ue,.14)}return 1},m=new Float32Array(a.w*a.h*3),v=i.children.find(H=>H.name==="flag"),y=v.geometry.attributes.position,_=v.geometry.attributes.town,M=v.geometry.attributes.heart;for(let H=0;H<y.count;H++){const Q=Math.round((y.getX(H)-a.x0)/a.step),fe=Math.round((-y.getZ(H)-a.y0)/a.step);if(Q<0||fe<0||Q>=a.w||fe>=a.h)continue;const ue=(fe*a.w+Q)*3;m[ue]+=(_.getX(H)+_.getY(H)+_.getZ(H))/3,m[ue+1]+=(M.getX(H)+M.getY(H)+M.getZ(H))/3,m[ue+2]++}const w=(H,Q)=>{const fe=Math.round((H-a.x0)/a.step),ue=Math.round((-Q-a.y0)/a.step);let se=0,Ue=0,pe=0;for(let Oe=-1;Oe<=1;Oe++)for(let at=-1;at<=1;at++){const Qe=((ue+at)*a.w+fe+Oe)*3;m[Qe+2]>0&&(se+=m[Qe],Ue+=m[Qe+1],pe+=m[Qe+2])}return pe?[se/pe,Ue/pe]:[.4,.1]},x=o.drum,S=H=>[x[0]+x[3]*H,x[2]+x[5]*H],C=Math.atan2(-x[3],-x[5]),R=Math.cos(C),N=-Math.sin(C),F=[2.5,3.5,4.5,5.5].map(H=>{const[Q,fe]=S(H);return[Q+R*.2,fe+N*.2,C,2,1]});{const H=d(x[0]+x[3],x[2]+x[5]),Q=S(6.4),fe=[new A(x[0],x[1],x[2]),...[1.6,2.5,3.5,4.5,5.5].map(Qe=>{const[k,Gt]=S(Qe);return new A(k,H+1,Gt)}),new A(Q[0],H+.05,Q[1])],ue=new Ol(new ja(fe),60,.04,7),se=ue.attributes.position.count,Ue=new Uint8Array(se*4),pe=new Float32Array(se*3).fill(.45),Oe=new Float32Array(se*3).fill(.12);for(let Qe=0;Qe<se;Qe++)Ue.set(Math.floor(Qe/8/2)%2?[215,90,84,0]:[236,190,160,0],Qe*4);ue.setAttribute("tint",new st(Ue,4,!0)),ue.setAttribute("town",new st(pe,3)),ue.setAttribute("heart",new st(Oe,3));const at=new vt(ue,i.children.find(Qe=>Qe.name==="rope").material);i.add(at);for(const[Qe,k]of F)r.push([Qe,k,.26])}const{south:U,east:L,west:O,north:B,back:D,hill:K,end:G}=l,V=H=>[...H].reverse(),de=H=>[o[H][0],o[H][2]],ge=de("gate"),ie=(H,Q)=>Array.from({length:5},(fe,ue)=>{const se=H+(Q-H)*ue/4;return[c[0]+Math.sin(se)*9.6,c[1]+Math.cos(se)*9.6]}),j=Math.PI/2,ae=0,ve=Math.PI,Ae=(H,Q,fe,ue,se=0,Ue=1)=>{const pe=o[H],Oe=Math.atan2(pe[3],pe[5]);return[pe[0]+pe[3]*Q+pe[5]*fe,pe[2]+pe[5]*Q-pe[3]*fe,Oe+ue,se,Ue]},me=await bm({height:d,lightAt:w,solid:r,wide:5.4,keep:f,round:s,n:[46,84],still:[...F,Ae("bakery",3.4,3.2,2.6),Ae("bakery",4.3,3.5,-.7,1),Ae("weaver",3.2,-3.4,2.2),Ae("sorting",3.6,3,2.9),Ae("sorting",4.4,2.4,.2,0,.95),Ae("ropes",4.6,5,-2.2,1),[3.6,-72.6,2.4,0,1],[4.6,-73.4,-.8,0,.95],[-5.2,-82.6,1.2,1,1]],ways:[[.24,[...U,...ie(ae,ae+j*2),...B,ge]],[.2,[ge,...V(B),...ie(ve,ve+j*2),...V(U)]],[.2,[...U,...ie(ae,j),...L,...D,...V(B),...ie(ve,ve+j*2),...V(U)]],[.2,[ge,...V(B),...ie(-ve,-j),...O,...K,...B.slice(-3),ge]],[.08,[ge,...V(D),...V(L),...ie(j,0),...V(U)]],[.08,[...U,...ie(0,-j),...O,...G,...V(G).slice(1),...V(O),...ie(-j,0),...V(U)]]]});i.add(me.group);const Ke=me.all.filter(H=>H.kind===2);let Mt=0,ze=0;const te={south:o.doorAt[2]-2,gate:o.gateAt[2]+1.7},oe={x0:a.x0,x1:a.x0+a.w*a.step,z1:-a.y0,z0:-a.y0-a.h*a.step,edge:u,signs:[["door","Head office"],["bakery","Bakery"],["weaver","Bead maker"],["ropes","Rope yard"],["sorting","Post office"],["quiet","Last house"],["gate","Gate to the train"]].map(([H,Q])=>({x:o[H==="door"?"doorAt":H][0],z:o[H==="door"?"doorAt":H][2],name:Q}))};return{group:i,solid:r,ends:te,ground:oe,detail:n.detail,height:d,lightAt:w,keep:p,clear:g,edge:u,spots:o,lamps:e.lamps,crowd:me,pulling:0,get heave(){return ze},update(H,Q){const fe=ze;Mt+=(this.pulling-Mt)*(1-Math.exp(-1.2*H)),ze=(ze+H/2.6)%1;const ue=Je.smoothstep(ze,.02,.5)*(1-Je.smoothstep(ze,.58,.98));return fm.value=1-Mt*(.45+.55*ue),wl.value+=(Q-wl.value)*(1-Math.exp(-2.5*H)),Ke.forEach((se,Ue)=>{se.phase=ze+Ue*.015,se.still=1-Mt}),fe<.12&&ze>=.12&&Mt>.5}}}const Rm=["chief","baker","sorter","foreman","weaver"],WM={chief:{cotton:[.3,.06,.1],denim:[.16,.05,.07]},baker:{cotton:[.72,.5,.32],denim:[.3,.15,.09]},sorter:{cotton:[.52,.2,.1],denim:[.24,.1,.12]},foreman:{cotton:[.7,.4,.17],denim:[.26,.12,.07]},weaver:{coat:[.42,.13,.17],hair:[.62,.56,.54]}};function qM(s,e,t){if(t.translate(-Rm.indexOf(s)*3,0,0),s==="weaver")return t;t.computeBoundingBox();const n=t.boundingBox.max.y;return e==="head"?t.scale(1,1,1).translate(0,.42,0):e==="chest"?t.translate(0,.405,0):n>1.13?t.translate(0,-.065,0).scale(1.42,1.36,1.32).translate(0,.065,0):t.scale(1.08,1,1.08)}const XM=(()=>{const s=(e,t,n)=>/lens|charge|steel|knit|leather/.test(e)||e==="rubber"&&n>.4||e==="brass";return{chief:(e,t,n,i)=>s(e,t,n)||e==="hair",baker:(e,t,n,i)=>s(e,t,n)||e==="hair"&&n>1.8&&n<3&&i<9,sorter:(e,t,n)=>s(e,t,n)||e==="hair"&&n>1.8,foreman:(e,t,n)=>s(e,t,n),weaver:(e,t,n)=>/jar|oxygen|flame|knit|trim|brass/.test(e)||e==="cloth"&&n>.9||e==="leather"&&n>.3}})();async function KM(){const s=await new Au().setMeshoptDecoder(Ru).loadAsync(Oa("cast.glb")),e=new Map;s.scene.updateMatrixWorld(!0),s.scene.traverse(n=>{if(!(n instanceof vt))return;const i=n.name.split("_").slice(0,3).join(" "),a=n.geometry;a.attributes.color||a.setAttribute("color",new st(new Uint8Array(a.attributes.position.count*4).fill(255),4,!0));const[r,o]=i.split(" "),l=i+(o==="hips"&&r==="chief"?n.name:"");for(const c in a.attributes)/position|normal|color/.test(c)||a.deleteAttribute(c);e.set(l,[...e.get(l)??[],a])});const t={};return await Promise.all(Rm.map(async n=>{const i=[...e].filter(([r])=>r.startsWith(n+" ")).map(([r,o])=>{const[,l,c]=r.split(" "),h=c.replace(/chief.*/,"");return{bone:l,stuff:h,g:qM(n,l,om(o))}}),a=new Xl(n==="weaver"?Ga:$s,{drop:XM[n],dye:WM[n],wear:i});await a.load(),a.settle(),a.root.visible=!1,t[n]={who:a,at:new A,face:0,home:n==="chief"?"terrace":"lanes",head:n==="weaver"?.9:1.84}})),t}const jM={A:[78,"6,100 40,1 74,100|18,65 63,63"],B:[66,"11,2 12,100|~9,3 46,1 57,22 44,44 13,48|~13,48 56,49 64,75 47,98 11,99"],C:[72,"~67,20 45,1 15,20 7,54 20,90 46,100 69,83"],D:[74,"12,2 13,99|~7,3 45,5 69,38 63,76 40,97 11,99"],E:[62,"58,2 12,4 12,98 60,97|12,50 50,48"],F:[58,"58,2 12,4 12,100|12,51 49,49"],G:[77,"~68,19 45,1 15,21 7,56 22,92 48,100 67,86 70,59|43,59 75,57"],H:[74,"12,1 12,100|63,1 62,100|12,51 62,48"],I:[24,"12,2 12,100"],J:[62,"~53,2 53,64 45,93 24,100 7,82"],K:[68,"12,1 12,100|61,2 14,57|27,46 64,100"],L:[57,"12,1 12,98 55,96"],M:[92,"9,100 17,2 45,64 72,2 82,100"],N:[75,"12,100 12,2 62,98 62,1"],O:[80,"~40,1 14,18 7,54 19,89 42,100 64,87 73,50 63,14 40,1"],P:[64,"12,2 12,100|~9,3 48,1 59,26 47,50 13,55"],Q:[82,"~40,1 14,18 7,54 19,89 42,100 64,87 73,50 63,14 40,1|47,72 78,106"],R:[68,"12,2 12,100|~9,3 48,1 58,25 46,48 13,52|32,52 65,100"],S:[62,"~57,14 36,1 14,17 20,41 46,54 57,76 41,99 19,98 5,83"],T:[70,"3,4 67,2|36,4 36,100"],U:[74,"~10,1 10,60 20,94 40,100 58,90 63,54 63,1"],V:[72,"5,1 36,99 67,1"],W:[100,"5,1 24,98 48,34 71,98 93,1"],X:[70,"7,2 63,100|62,1 5,100"],Y:[68,"5,1 35,50 64,1|35,50 34,100"],Z:[68,"8,4 60,2 7,97 64,95"],0:[68,"~34,1 11,20 7,54 17,90 35,100 54,86 61,48 52,12 34,1"],1:[38,"8,20 24,2 24,100"],2:[64,"~9,22 24,2 47,5 53,28 36,58 8,97 58,96"],3:[62,"~10,10 34,1 52,18 44,42 24,47 48,52 56,76 38,99 8,88"],4:[68,"44,100 45,2 6,68 62,66"],5:[62,"53,3 16,4 12,45|~12,45 38,38 55,62 45,95 8,92"],6:[64,"~48,4 20,22 8,62 22,97 47,94 54,70 36,52 12,66"],7:[60,"7,4 54,3 24,100"],8:[64,"~32,48 11,24 32,1 51,23 32,48 9,74 32,100 55,74 32,48"],9:[62,"~50,34 26,48 9,28 27,2 49,14 50,50 36,100"],".":[24,"10,95 13,98"],",":[26,"14,92 8,114"],"!":[28,"14,1 13,70|12,95 14,98"],"?":[58,"~7,16 26,1 49,14 44,40 27,54 26,71|25,95 27,98"],"'":[20,"11,1 8,24"],'"':[34,"10,1 9,22|24,1 23,22"],"-":[48,"8,54 39,53"],":":[26,"11,42 13,45|11,86 13,89"],"/":[50,"42,0 6,104"],"+":[56,"27,28 27,80|3,54 51,53"],"&":[80,"~72,98 24,44 20,14 38,1 49,18 14,62 14,88 34,100 64,62"]},YM=new Map(Object.entries(jM).map(([s,[e,t]])=>[s,{w:e,strokes:t.split("|").map(n=>({round:n[0]==="~",p:n.replace("~","").split(" ").map(i=>i.split(",").map(Number))}))}])),so=s=>{let e=(s*16807+11)%2147483647;return()=>(e=e*16807%2147483647)/2147483647},Pm=9,Cu=38,Cm=(s,e)=>{const t=s[e];return t==="I"&&!/[A-Z]/.test(s[e-1]??"")&&!/[A-Z]/.test(s[e+1]??"")?{w:40,strokes:[{round:!1,p:[[20,2],[20,99]]},{round:!1,p:[[5,3],[35,2]]},{round:!1,p:[[5,99],[35,98]]}]}:YM.get(t)},At=(s,e)=>{let t=0;for(let n=0;n<s.length;n++)t+=s[n]===" "?Cu:(Cm(s,n)?.w??0)+Pm;return t*e/100};function yt(s,e,t,n,i,a,r=13.5,o=1,l=3){s.strokeStyle=a,s.lineCap=s.lineJoin="round";const c=i/100;for(let h=0;h<e.length;h++){if(e[h]===" "){t+=Cu*c;continue}const u=Cm(e,h);if(!u)continue;const d=so(e.charCodeAt(h)*31+h*17+l),f=(d()-.5)*.045*o,p=(d()-.5)*4*o;s.lineWidth=r*c*(.94+.14*d());const b=g=>{const m=g[0]-u.w/2-(g[1]-100)*.05,v=g[1]-50;return[t+(u.w/2+m*Math.cos(f)-v*Math.sin(f))*c,n+(50+p+m*Math.sin(f)+v*Math.cos(f))*c]};for(const g of u.strokes){const m=g.p.map(b);if(s.beginPath(),s.moveTo(m[0][0],m[0][1]),g.round)for(let v=0;v<m.length-1;v++){const y=m[Math.max(v-1,0)],_=m[v],M=m[v+1],w=m[Math.min(v+2,m.length-1)];s.bezierCurveTo(_[0]+(M[0]-y[0])/6,_[1]+(M[1]-y[1])/6,M[0]-(w[0]-_[0])/6,M[1]-(w[1]-_[1])/6,M[0],M[1])}else for(const v of m.slice(1))s.lineTo(v[0],v[1]);s.stroke()}t+=(u.w+Pm)*c}}const je="#2b0d13",gn="#fff4e2",tn="#c51f26",Zi="#e8b45a",Pn=(s,e)=>{const t=document.createElement("canvas"),n=Math.min(devicePixelRatio||1,2);t.width=Math.ceil(s*n),t.height=Math.ceil(e*n),t.style.width=s+"px",t.style.height=e+"px";const i=t.getContext("2d");return i.scale(n,n),{c:t,x:i}};function JM(s,e){const t=s.map(h=>At(h.t,e*(h.loud?1.12:1))),n=Cu*e/100,i=t.reduce((h,u)=>h+u+n,0),a=Math.max(1,Math.round(Math.sqrt(i/(e*9.5))));let r=[],o=1e12;for(let h=a;h<=a+1;h++){const u=Array.from({length:h},(v,y)=>1+(h>2&&y>0&&y<h-1?.22:0)),d=u.reduce((v,y)=>v+y),f=[];let p=0;for(let v=0;v<h&&p<s.length;v++){const y=i*u[v]/d;let _=0;for(;p<s.length&&(_===0||v===h-1||_+t[p]/2<y);)_+=t[p++]+n;f.push(p)}let b=0,g=0,m=0;for(const v of f){const y=t.slice(g,v).reduce((_,M)=>_+M+n,0);m=Math.max(m,y),b+=(y-i/f.length)**2,g=v}b+=(m-e*13)**2*.25,b<o&&(o=b,r=f)}let l=0;return{rows:r.map(h=>{const u={a:l,b:h,w:t.slice(l,h).reduce((d,f)=>d+f+n,-n)};return l=h,u}),w:t,gap:n}}class $M{constructor(e,t,n,i){this.manner=t,this.name=i,this.size=18*n;let a=!1;this.words=e.toUpperCase().split(/\s+/).map(l=>{l.startsWith("*")&&(a=!0);const c={t:l.replace(/\*/g,""),loud:a};return/\*[^*]*$/.test(l)&&!(l.startsWith("*")&&l.lastIndexOf("*")===0)&&(a=!1),c}),this.seed=e.length*7+e.charCodeAt(0),this.set=JM(this.words,this.size);const r=Math.max(...this.set.rows.map(l=>l.w)),o=this.set.rows.length*this.size*1.52-this.size*.52;this.rx=r/2+this.size*(this.set.rows.length<2?1.75:1.5),this.ry=o/2+this.size*(this.set.rows.length<2?1.25:1.35),this.cy=this.ry+(i?34:14),this.W=Math.ceil(this.rx*2+96),this.H=Math.ceil(this.ry*2+136+this.cy-this.ry),{c:this.el,x:this.x}=Pn(this.W,this.H),this.el.className="balloon"}el;x;words;set;count=-1;lean=9;aimed=9;size;W;H;rx;ry;seed;back=document.createElement("canvas");cy;spoken=.34;outline(e,t){const n=this.x,i=so(this.seed+t),a=i()*6,r=i()*6,o=72,l=this.W/2,c=this.cy,h=this.manner;n.beginPath();for(let u=0;u<=o;u++){const d=u/o*Math.PI*2,f=Math.cos(d),p=Math.sin(d),b=2/2.7;let g=1+.01*Math.sin(d*3+a)+.007*Math.sin(d*5+r);h==="shout"&&(g+=u%4===0?.17+.07*Math.sin(u*7.3):u%4===2?-.02:.045),h==="think"&&(g+=.055*Math.abs(Math.sin(d*5.5+.4)));const m=l+Math.sign(f)*Math.abs(f)**b*(this.rx*g+e),v=c+Math.sign(p)*Math.abs(p)**b*(this.ry*g+e);u?n.lineTo(m,v):n.moveTo(m,v)}n.closePath()}draw(e,t,n){const i=Math.atan2(e,Math.max(t,20)),{x:a,el:r}=this,o=Math.abs(i-this.lean)>.03;if(!this.back.width||this.count<0||o)this.lean=i,this.aimed>8&&(this.aimed=i),this.empty(e,t,i),this.back.width=r.width,this.back.height=r.height,this.back.getContext("2d").drawImage(r,0,0);else if(this.count===2)return;this.count=n>this.spoken+.4?2:1,a.save(),a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,r.width,r.height),a.drawImage(this.back,0,0),a.restore();const{size:c}=this,{rows:h,w:u,gap:d}=this.set,f=Je.clamp((n-.06)/(this.spoken-.06),0,1),p=Je.smoothstep(n,this.spoken,this.spoken+.35);let b=this.cy-(h.length*c*1.52-c*.52)/2;for(const g of h){let m=this.W/2-g.w/2;a.save(),a.beginPath(),a.rect(m-8,b-c,(g.w+16)*f,c*3),a.clip();for(let v=g.a;v<g.b;v++){const y=this.words[v],_=y.loud?c*1.12:c,M=u[v]+6;if(y.loud&&p>0){const w=m-3,x=b+c/2;a.fillStyle="rgba(255,190,70,.62)",a.beginPath(),a.moveTo(w,x+_*.36),a.lineTo(w+M*p,x+_*.28),a.lineTo(w+M*p,x+_*.66),a.lineTo(w+2,x+_*.7),a.closePath(),a.fill()}yt(a,y.t,m,b+(c-_)/2,_,y.loud?tn:je,y.loud?18.5:14,1,this.seed+v),m+=u[v]+d}a.restore(),b+=c*1.52}}empty(e,t,n){const{x:i,W:a,H:r}=this,o=a/2,l=this.cy;i.clearRect(0,0,a,r);const c=o+Je.clamp(Math.sin(n)*this.rx*.8,-this.rx*.62,this.rx*.62),h=Math.sign(e||1),u=l+this.ry*(1-.35*((c-o)/this.rx)**4),d=Math.min(u+Math.min(Math.max(t-this.ry,26),58),r-6),f=Je.clamp(o+e*.9,c-44,c+44),p=v=>{i.beginPath(),i.moveTo(c-13-v,u-11),i.quadraticCurveTo(c-4*h-v,u+(d-u)*.45,f,d+v*1.5),i.quadraticCurveTo(c+13+2*h+v,u+(d-u)*.35,c+13+v,u-11),i.closePath()},b=v=>{i.beginPath();for(const[y,_]of[[.25,8],[.62,5.5],[.95,3.5]]){const M=c+(f-c)*y,w=u+6+(d-u-6)*y;i.moveTo(M+_+v,w),i.ellipse(M,w,_+v,_*.8+v,0,0,7)}},g=this.manner==="think",m=this.manner==="whisper";i.fillStyle="rgba(30,6,10,.30)",i.save(),i.translate(4,6),this.outline(1,0),i.fill(),(g?b:p)(1),i.fill(),i.restore(),m?(i.fillStyle=gn,this.outline(0,0),i.fill(),p(0),i.fill(),i.setLineDash([7,6]),i.strokeStyle=je,i.lineWidth=2.2,this.outline(0,0),i.stroke(),i.setLineDash([])):(i.fillStyle=je,this.outline(2.6,0),i.fill(),(g?b:p)(2.7),i.fill(),i.fillStyle=gn,this.outline(-.4,5),i.fill(),(g?b:p)(-.4),i.fill()),i.save(),this.outline(-2.5,5),i.clip(),i.fillStyle="rgba(214,92,66,.17)";for(let v=0;v<r;v+=5)for(let y=v/5%2?2.5:0;y<a;y+=5){const _=(y-o)/this.rx,M=(v-l)/this.ry,w=_*.55+M*.9-.52;w>0&&(i.beginPath(),i.arc(y,v,Math.min(w*3.4,2.1),0,7),i.fill())}if(i.restore(),this.name){const v=this.size*.74,y=At(this.name.name,v),_=o-this.rx*.86,M=l-this.ry-17;i.save(),i.translate(_,M),i.rotate(-.035),i.fillStyle=je,i.beginPath(),i.moveTo(-10,-3),i.lineTo(y+13,-5),i.lineTo(y+11,v+12),i.lineTo(-8,v+14),i.closePath(),i.fill(),i.fillStyle=this.name.col,i.beginPath(),i.moveTo(-7,0),i.lineTo(y+10,-2),i.lineTo(y+8,v+9),i.lineTo(-6,v+11),i.closePath(),i.fill(),yt(i,this.name.name,1,4,v,gn,16.5,.6),i.restore()}}}const qo=new A;function zc(s,e){return Eu(qo.copy(s)).project(e),{x:(qo.x*.5+.5)*innerWidth,y:(-qo.y*.5+.5)*innerHeight,front:qo.z<1}}class ZM{page=document.createElement("div");told=document.createElement("div");now=null;barks=[];strip=null;key=null;keyLabel="";more;constructor(){this.page.id="ink",this.told.className="told",this.told.setAttribute("aria-live","polite"),document.body.append(this.page,this.told);const{c:e,x:t}=Pn(92,32),n=11,i=At("SPACE",n);t.fillStyle=je,t.beginPath(),t.roundRect(1,2,i+22,27,8),t.fill(),t.fillStyle=Zi,t.beginPath(),t.roundRect(3.5,6,i+17,20.5,6),t.fill(),t.fillStyle=gn,t.beginPath(),t.roundRect(3.5,4,i+17,19.5,6),t.fill(),yt(t,"SPACE",12,8.5,n,je,16,.4),t.fillStyle=tn,t.strokeStyle=je,t.lineWidth=2.5,t.beginPath(),t.moveTo(i+28,8),t.lineTo(i+41,15.5),t.lineTo(i+28,23),t.closePath(),t.stroke(),t.fill(),e.className="more",this.more=e,this.page.append(e)}get scale(){return Je.clamp(Math.min(innerWidth/1300,innerHeight/700),.86,1.35)}make(e,t,n,i,a){const r=new $M(e,n,this.scale,a);return i+=r.spoken,this.page.append(r.el),{b:r,who:t,t:0,hold:i,x:0,y:0,born:!1}}say(e,t,n="say",i){this.hush(),this.now=this.make(e,t,n,1.7+.42*e.split(" ").length,i),this.told.textContent=e.replace(/\*/g,"")}bark(e,t,n="say",i){this.barks.length>1&&this.drop(this.barks.shift()),this.barks.push(this.make(e,t,n,1.8+.42*e.split(" ").length,i))}drop(e){e.b.el.classList.add("gone"),setTimeout(()=>e.b.el.remove(),160)}hush(){this.now&&this.drop(this.now),this.now=null}quiet(){this.hush(),this.barks.splice(0).forEach(e=>this.drop(e))}get talking(){return!!this.now}next(){const e=this.now;return e?(e.t<e.b.spoken?e.t=e.b.spoken:this.hush(),!0):!1}caption(e){if(this.strip){const u=this.strip;u.classList.add("gone"),setTimeout(()=>u.remove(),500),this.strip=null}if(!e)return;const t=this.scale,n=16*t,i=e.toUpperCase().split("|"),a=Math.max(...i.map((u,d)=>At(u,n*(d?.86:1.1))))+50,r=i.length*n*1.62+26,{c:o,x:l}=Pn(a+14,r+14),c=so(e.length),h=u=>{l.beginPath(),l.moveTo(5-u,6-u);for(let d=1;d<=12;d++)l.lineTo(5+(a-4)*d/12+(d===12?u:0),5-u+c()*2);l.lineTo(a+1+u+2,r+u);for(let d=11;d>=0;d--)l.lineTo(5+(a-4)*d/12-(d?0:u),r+u-c()*2);l.closePath()};l.save(),l.translate(4,5),l.fillStyle="rgba(30,6,10,.3)",h(1),l.fill(),l.restore(),l.fillStyle=je,h(2.4),l.fill(),l.fillStyle="#ffd98a",h(-.4),l.fill(),i.forEach((u,d)=>yt(l,u,24,18+d*n*1.62,n*(d?.86:1.1),d?"#5a2320":je,d?13:17,1,d)),o.className="caption",this.page.append(o),this.strip=o,this.told.textContent=e.replace("|",". ")}card(e,t,n){this.shut();const i=this.scale,a=24*i,r=15*i,o=t.toUpperCase().split(" "),l=[""];for(const b of o){const g=l.length-1,m=l[g]?l[g]+" "+b:b;At(m,r)>330*i?l.push(b):l[g]=m}const c="IN YOU:",h=At(c,r)+16*i,u=Math.max(At(e.toUpperCase(),a)+60,h+At(l[0],r)+56,...l.map(b=>At(b,r)+56)),d=a+34+l.length*r*1.6+26,{c:f,x:p}=Pn(u+14,d+14);p.fillStyle="rgba(30,6,10,.32)",p.fillRect(8,9,u,d),p.fillStyle=je,p.fillRect(2,2,u+3,d+3),p.fillStyle=gn,p.fillRect(5,5,u-3,d-3),p.fillStyle=n,p.fillRect(5,5,u-3,a+26),yt(p,e.toUpperCase(),29,20,a,je,17,.7,4),yt(p,e.toUpperCase(),27,18,a,gn,17,.7,4),l.forEach((b,g)=>{const m=a+44+g*r*1.6;g||yt(p,c,27,m,r,tn,16,.6),yt(p,b,27+(g?0:h),m,r,je,13.5,.8,g)}),f.className="card",this.page.append(f),this.told.textContent=`${e}. In you: ${t}`,this.held=f}title(e,t=""){if(this.big){const u=this.big;u.classList.add("gone"),setTimeout(()=>u.remove(),900),this.big=null}if(!e)return;const n=this.scale,i=58*n,a=21*n,r=t?t.toUpperCase().split("|"):[],o=Math.max(At(e.toUpperCase(),i),...r.map(u=>At(u,a)))+60,{c:l,x:c}=Pn(o,i+60+r.length*a*1.7),h=(u,d,f,p,b,g)=>{yt(c,u,(o-At(u,f))/2,d,f,je,b+22,.7,g),yt(c,u,(o-At(u,f))/2,d,f,p,b,.7,g)};h(e.toUpperCase(),20,i,gn,17,4),r.forEach((u,d)=>h(u,i+48+d*a*1.7,a,"#ffd98a",14,d)),l.className="title",this.page.append(l),this.big=l,this.told.textContent=`${e}. ${t.replace("|"," ")}`}big=null;held=null;shut(){const e=this.held;e&&(this.held=null,e.classList.add("gone"),setTimeout(()=>e.remove(),400))}prompt(e,t="",n=!1){if(!n&&this.ring&&(this.ring.remove(),this.ring=null),n&&!this.ring&&(this.ring=document.createElement("div"),this.ring.className="ring",this.page.append(this.ring)),!e){this.key?.el.remove(),this.key=null,this.keyLabel="";return}if(this.key&&this.keyLabel===t){this.key.at.copy(e);return}this.key?.el.remove(),this.keyLabel=t;const i=14*this.scale,a=At(t.toUpperCase(),i),r=a+74,o=50,{c:l,x:c}=Pn(r,o),h=(u,d)=>{c.beginPath(),c.roundRect(7-u,7-u+d,32+2*u,31+2*u,8+u),c.fill()};if(c.fillStyle=je,h(2.5,4),h(2.5,0),c.fillStyle="#e8b45a",h(0,3),c.fillStyle=gn,h(0,0),yt(c,"E",17.5,14,17,je,17,.4),t){c.lineWidth=7,c.lineJoin="round";for(const[u,d,f]of[[0,je,46],[0,gn,14.5]])yt(c,t.toUpperCase(),52+u,17,i,d,f,1,2)}l.className="key",this.page.append(l),this.key={el:l,at:e.clone()}}ring=null;flash(e){const t=this.ring;t&&(t.classList.remove("good","late"),t.offsetWidth,t.classList.add(e?"good":"late"))}bangs=[];mark(e){for(;this.bangs.length>e.length;)this.bangs.pop().el.remove();for(;this.bangs.length<e.length;){const{c:t,x:n}=Pn(34,58),i=40;for(const[a,r]of[[je,44],["#ffd98a",20]])yt(n,"!",11,8,i,a,r,0,1);t.className="bang",this.page.prepend(t),this.bangs.push({el:t,at:e[0]})}e.forEach((t,n)=>this.bangs[n].at=t)}turn(e){this.paging=e,e||this.more.classList.remove("out")}paging=!1;get prompted(){return!!this.key}update(e,t){const n=(a,r)=>{a.t+=e;const o=zc(a.who(),t),l=a.b.W,c=a.b.H,h=10;let u=o.x+(o.x>innerWidth/2?-1:1)*Math.min(l*.16,60),d=o.y-r-c*.62;o.front||(u=innerWidth/2,d=innerHeight*.2),u=Je.clamp(u,l/2-20,innerWidth-l/2+20),d=Je.clamp(d,c/2+h-14,innerHeight-c/2+40),a.born||(a.x=u,a.y=d);const f=1-Math.exp(-14*e);a.x+=(u-a.x)*f,a.y+=(d-a.y)*f,a.b.draw(o.x-a.x,o.y-(a.y-c/2+a.b.cy),a.t),a.b.el.style.transform=`translate(${(a.x-l/2).toFixed(1)}px, ${(a.y-c/2).toFixed(1)}px)`,a.born||(a.born=!0,requestAnimationFrame(()=>a.b.el.classList.add("out")))};if(this.now){n(this.now,44);const a=this.now;a.t>a.hold&&this.hush()}const i=this.now&&this.now.t>this.now.b.spoken+.5;if(this.more.classList.toggle("out",!!i||this.paging),this.paging)this.more.style.transform=`translate(${(innerWidth/2-46).toFixed(0)}px, ${(innerHeight-52).toFixed(0)}px)`;else if(i){const a=this.now;this.more.style.transform=`translate(${(a.x+a.b.W/2-134).toFixed(0)}px, ${(a.y+a.b.H/2-136-14).toFixed(0)}px)`}for(const a of[...this.barks])n(a,40),a.t>a.hold&&(this.drop(a),this.barks.splice(this.barks.indexOf(a),1));for(const a of this.bangs){const r=zc(new A(a.at.x,a.at.y,a.at.z),t),o=Math.hypot(a.at.x-t.position.x,a.at.z-t.position.z),l=Je.clamp(6.5/o,a.at.main?.72:.45,1);a.el.classList.toggle("main",!!a.at.main),a.el.style.opacity=r.front?"1":"0",a.el.style.transform=`translate(${(r.x-17).toFixed(1)}px, ${(r.y-50-4*Math.abs(Math.sin(performance.now()/420))).toFixed(1)}px) scale(${l.toFixed(2)})`}if(this.key){const a=zc(this.key.at,t);if(this.key.el.style.transform=`translate(${(a.x-22).toFixed(1)}px, ${(a.y-60+3*Math.sin(performance.now()/260)).toFixed(1)}px)`,this.key.el.style.opacity=a.front?"1":"0",this.ring){const r=(1.1-Tu(ne.time.value))%1;this.ring.style.transform=`translate(${(a.x+1-30).toFixed(1)}px, ${(a.y-37-30+3*Math.sin(performance.now()/260)).toFixed(1)}px) scale(${(.8+1.7*r).toFixed(3)})`,this.ring.style.opacity=String(1-.7*r)}}}}const Na=(s,e,t,n)=>{s.beginPath();for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,r=e+n*1.05*Math.sin(a)*Math.sin(a/2)**1.3,o=t-n*.1-n*1.05*Math.cos(a);i?s.lineTo(r,o):s.moveTo(r,o)}s.closePath()};function Pl(s,e,t,n){const i=t*.055;s.beginPath(),s.moveTo(i,0),s.lineTo(n-i*.7,0),s.arc(n,0,i*.7,Math.PI,0,!0),s.lineTo(e-i,0),s.arc(e,0,i,Math.PI,Math.PI/2,!0),s.lineTo(e,t-i),s.arc(e,t,i,-Math.PI/2,Math.PI,!0),s.lineTo(n+i*.7,t),s.arc(n,t,i*.7,0,Math.PI,!0),s.lineTo(i,t),s.arc(0,t,i,0,-Math.PI/2,!0),s.lineTo(0,i),s.arc(0,0,i,Math.PI/2,0,!0),s.closePath()}const zs=(s,e,t,n,i,a,r)=>yt(s,e,t-At(e,i)/2,n,i,a,r,.6,5);function QM(s,e,t,n){const i=Math.min(innerWidth*.84,860,innerHeight*1.62),a=i*.46,r=i*.79,{c:o,x:l}=Pn(i+30,a+30),c=i/860;l.translate(12,10),l.save(),l.shadowColor="rgba(20,3,6,.6)",l.shadowBlur=26*c,l.shadowOffsetY=12*c,Pl(l,i,a,r),l.fillStyle="#f7e3bf",l.fill(),l.restore(),l.save(),Pl(l,i,a,r),l.clip();const h=l.createLinearGradient(0,0,i,a);h.addColorStop(0,"rgba(255,250,232,.9)"),h.addColorStop(1,"rgba(226,170,116,.45)"),l.fillStyle=h,l.fillRect(0,0,i,a),l.lineWidth=.7,l.strokeStyle="rgba(190,60,50,.20)";for(let _=-6;_<48;_++){l.beginPath();for(let M=0;M<=i;M+=5){const w=_*10*c+12*c*Math.sin(M*.013/c+_*.36)*Math.sin(M*.004/c+1);M?l.lineTo(M,w):l.moveTo(M,w)}l.stroke()}const u=so(8);for(let _=0;_<1100;_++)l.fillStyle=`rgba(120,60,30,${.03+.05*u()})`,l.fillRect(u()*i,u()*a,1+2*u(),1);l.fillStyle="#b81f26",l.fillRect(0,0,i,62*c),l.fillStyle="#d9a24a",l.fillRect(0,62*c,i,5*c),yt(l,"THE RED LINE",78*c,19*c,26*c,"#fff1d6",17,.5),l.fillStyle="#fff1d6",Na(l,46*c,36*c,17*c),l.fill(),l.fillStyle="#b81f26",l.beginPath(),l.arc(46*c,40*c,6*c,0,7),l.fill(),zs(l,"NO. 120",r+(i-r)/2,22*c,20*c,"#fff1d6",16),l.strokeStyle="rgba(150,40,40,.55)",l.lineWidth=1.6*c,l.strokeRect(22*c,84*c,r-44*c,a-106*c),l.lineWidth=.7*c,l.strokeRect(27*c,89*c,r-54*c,a-116*c);const d=r/2;zs(l,s.toUpperCase(),d,112*c,25*c,"#a02a2a",15);const f=Math.min(92*c,(r-100*c)/At(e.toUpperCase(),100)*100);zs(l,e.toUpperCase(),d+3*c,162*c+3*c,f,"rgba(217,150,70,.9)",20),zs(l,e.toUpperCase(),d,162*c,f,"#8e141c",19),l.strokeStyle="#a02a2a",l.lineWidth=2.4*c,l.lineJoin="round",l.beginPath();const p=296*c;l.moveTo(60*c,p);for(let _=0;_<6;_++){const M=60*c+_*(r-120*c)/6,w=(r-120*c)/6*.5;l.lineTo(M+w*.7,p),l.lineTo(M+w*.82,p-7*c),l.lineTo(M+w*.95,p),l.lineTo(M+w*1.02,p+6*c),l.lineTo(M+w*1.12,p-27*c),l.lineTo(M+w*1.23,p+10*c),l.lineTo(M+w*1.3,p)}l.lineTo(r-60*c,p),l.stroke(),yt(l,t.toUpperCase(),60*c,326*c,20*c,"#5a1a1e",15,.6);const b=At(n.toUpperCase(),20*c);yt(l,n.toUpperCase(),r-60*c-b,326*c,20*c,"#5a1a1e",15,.6),l.fillStyle="#5a1a1e",l.beginPath(),l.moveTo(d-14*c,328*c),l.lineTo(d+14*c,336*c),l.lineTo(d-14*c,344*c),l.fill(),l.setLineDash([5*c,7*c]),l.strokeStyle="rgba(90,30,30,.7)",l.lineWidth=2*c,l.beginPath(),l.moveTo(r,74*c),l.lineTo(r,a-14*c),l.stroke(),l.setLineDash([]);const g=r+(i-r)/2;zs(l,"ONE LAP",g,100*c,19*c,"#8e141c",15),zs(l,"NO RETURN",g,a-48*c,15*c,"#a04a3a",14),l.restore();const m=document.createElement("div"),v=document.createElement("div");return m.className="ticket",v.className="turn",v.append(o),m.append(v),m.setAttribute("role","heading"),m.setAttribute("aria-label",`${s}: ${e}`),{el:m,turn:v,punch:()=>{l.save(),l.globalCompositeOperation="destination-out",Na(l,g,a*.56,34*c),l.fill(),l.restore(),l.strokeStyle="rgba(80,20,20,.45)",l.lineWidth=1.6*c,Na(l,g,a*.56,34*c),l.stroke(),m.classList.add("hit")},face:o,W:i,H:a}}class ew{el;c;x;key="";constructor(e){({c:this.c,x:this.x}=Pn(236,104)),this.el=document.createElement("div"),this.el.className="stub",this.el.append(this.c),e.append(this.el)}show(e,t){const n=[...e,2,...t].join();if(n===this.key)return;this.key&&(this.el.classList.remove("hit"),this.el.offsetWidth,this.el.classList.add("hit")),this.key=n;const i=this.x;i.clearRect(0,0,236,104),i.save(),i.translate(6,5),i.save(),i.shadowColor="rgba(20,3,6,.55)",i.shadowBlur=9,i.shadowOffsetY=4,Pl(i,222,88,172),i.fillStyle="#f7e3bf",i.fill(),i.restore(),i.save(),Pl(i,222,88,172),i.clip(),i.fillStyle="#b81f26",i.fillRect(0,0,222,15),i.setLineDash([3,4]),i.strokeStyle="rgba(90,30,30,.7)",i.beginPath(),i.moveTo(172,18),i.lineTo(172,86),i.stroke(),i.setLineDash([]),i.restore(),zs(i,"NO. 120",197,3.5,8,"#fff1d6",15),yt(i,"FIRST SHIFT",14,3.5,8,"#fff1d6",15,.4),e.forEach((a,r)=>{const o=27+r*39,l=45;i.lineWidth=1.7,i.strokeStyle="#7a1c20",(()=>{i.beginPath(),i.roundRect(o-10,l-10,20,25,5),i.moveTo(o-7,l-14),i.lineTo(o+7,l-14),i.moveTo(o-6,l-10),i.lineTo(o-6,l-14),i.moveTo(o+6,l-10),i.lineTo(o+6,l-14)})(),i.stroke(),a&&(i.save(),i.globalCompositeOperation="destination-out",Na(i,o,l+3,8.5),i.fill(),i.restore(),i.lineWidth=1,Na(i,o,l+3,8.5),i.stroke())}),t.forEach((a,r)=>{const o=21+r*33,l=77;i.strokeStyle="#7a1c20",i.lineWidth=1.5,i.beginPath(),i.moveTo(o-6,l-4),i.quadraticCurveTo(o-6,l+5,o,l+5),i.quadraticCurveTo(o+6,l+5,o+6,l-4),i.stroke(),a&&(i.fillStyle="#c51f26",i.beginPath(),i.arc(o,l-1,3.2,0,7),i.fill())}),i.fillStyle="#b81f26",Na(i,197,50,15),i.fill(),i.fillStyle="#f7e3bf",i.beginPath(),i.arc(197,54,5,0,7),i.fill(),i.restore()}}const cs=22050,tw=.5,nw={wood:[[1,1,7],[3.98,.22,26]],bell:[[1,1,3.4],[2,.28,5],[3.01,.1,11]],bass:[[1,1,4],[2,.3,8]]},iw=s=>440*2**((s-69)/12);function Of(s,e){const t=new AudioBuffer({length:Math.ceil(s*cs),numberOfChannels:2,sampleRate:cs}),n=t.getChannelData(0),i=t.getChannelData(1);e.forEach(([o,l,c,h],u)=>{const d=Math.round(o*tw*cs),f=h==="bass"?0:h==="bell"?.12:u%2?.35:-.35;for(const[p,b,g]of nw[h]){const m=2*Math.PI*iw(l)*p/cs,v=Math.min(Math.round(6.5/g*cs),n.length-d);for(let y=0;y<v;y++){const _=Math.sin(m*y)*b*c*Math.exp(-g*y/cs)*Math.min(y/65,1);n[d+y]+=_*(1-f),i[d+y]+=_*(1+f)}}});const a=Math.round(.19*cs);for(let o=a;o<n.length;o++)n[o]+=i[o-a]*.2,i[o]+=n[o-a]*.2;const r=Math.round(.4*cs);for(let o=0;o<r;o++){const l=o/r;n[n.length-1-o]*=l,i[i.length-1-o]*=l}return t}function sw(){const s=[];[[43,[67,71,74]],[40,[67,71,76]],[48,[67,72,76]],[50,[66,69,74]]].forEach(([n,i],a)=>{const r=a*4;s.push([r,n,.3,"bass"],[r+1.5,n,.18,"bass"],[r+2,n+7,.24,"bass"]);for(let o=0;o<8;o++)s.push([r+o/2,i[[0,1,2,1,0,2,1,2][o]],o%2?.085:.11,"wood"])});const t=[[0,74],[1,79],[2,83],[3,81],[3.5,79],[4,76],[5,79],[6,83],[8,84],[9,83],[10,81],[11,79],[11.5,76],[12,78],[13,81],[14,86],[15,81],[15.5,86]];for(const[n,i]of t)s.push([n,i,.2,"bell"]);return s}const aw=[[0,43,.34,"bass"],[0,55,.16,"wood"],[0,67,.15,"wood"],[0,71,.15,"wood"],[0,74,.13,"bell"],[.25,79,.15,"bell"],[.5,83,.15,"bell"],[.75,86,.15,"bell"],[1,91,.18,"bell"]];class rw{c=null;out=null;parts=[];ready(){this.parts=[Of(9.5,sw()),Of(3.6,aw)]}wake(){!this.parts.length||this.c||(this.c=new AudioContext,this.c.resume())}go(e){const t=this.c,n=t.createBufferSource(),i=t.createGain();return i.gain.value=.8,n.buffer=e,n.connect(i).connect(t.destination),n.start(),i}start(){this.c&&(this.out=this.go(this.parts[0]))}land(){const e=this.c;if(!e)return;this.out?.gain.setTargetAtTime(0,e.currentTime,.06);const t=this.go(this.parts[1]);setTimeout(()=>{t.disconnect(),e.close()},4200),this.c=null,this.parts=[]}probe(){return this.parts.map(e=>{const t=e.getChannelData(0);let n=0,i=0;for(const a of t)n=Math.max(n,Math.abs(a)),i+=a*a;return[e.duration,+n.toFixed(2),+Math.sqrt(i/t.length).toFixed(3)]})}}const Cl=new rw,Xo=[["#c51f26",0],["#f0a52a",1],["#6a2c5c",2]],xa=520,br=236;class ow{el;x;order=[0,1,1,2,0,2];at=0;since=9;wrong=-1;miss=9;constructor(e,t){({c:this.el,x:this.x}=Pn(xa,br)),this.el.className="beads",this.el.setAttribute("role","group"),this.el.setAttribute("aria-label","Match the beads to the stripes. Keys 1, 2 and 3."),this.el.addEventListener("pointerdown",n=>{const i=this.el.getBoundingClientRect(),a=Math.floor(((n.clientX-i.left)/i.width*xa-128)/88);n.stopPropagation(),a>=0&&a<3&&t(a)}),e.append(this.el)}get count(){return this.at}get full(){return this.at>=this.order.length}put(e){return this.full?!1:this.order[this.at]===e?(this.at++,this.since=0,!0):(this.wrong=e,this.miss=0,!1)}bead(e,t,n,i){const a=this.x,[r,o]=Xo[n];a.beginPath(),o===0?a.arc(e,t,i,0,7):o===1?a.roundRect(e-i*.86,t-i*.86,i*1.72,i*1.72,i*.3):(a.moveTo(e,t-i*1.15),a.lineTo(e+i*1.15,t),a.lineTo(e,t+i*1.15),a.lineTo(e-i*1.15,t),a.closePath()),a.fillStyle=r,a.fill(),a.lineWidth=3,a.strokeStyle=je,a.stroke(),a.beginPath(),a.ellipse(e-i*.3,t-i*.38,i*.26,i*.15,-.6,0,7),a.fillStyle="rgba(255,255,255,.6)",a.fill()}draw(e){const{x:t}=this;if(this.since+=e,this.miss+=e,t.clearRect(0,0,xa,br),t.fillStyle="rgba(30,6,10,.32)",t.fillRect(12,13,xa-20,br-20),t.fillStyle=je,t.fillRect(5,5,xa-18,br-18),t.fillStyle=gn,t.fillRect(8,8,xa-24,br-24),this.order.forEach((n,i)=>{const a=77+i*60;t.fillStyle=Xo[n][0],t.fillRect(a,26,60,34),i<this.at&&(t.fillStyle="rgba(255,244,226,.55)",t.fillRect(a,26,60,34)),this.mark(a+30,43,Xo[n][1])}),t.strokeStyle=je,t.lineWidth=3,t.strokeRect(77,26,360,34),!this.full){const n=77+this.at*60;t.lineWidth=5,t.strokeStyle=Zi,t.strokeRect(n-1,22,62,42),t.fillStyle=je,t.beginPath(),t.moveTo(n+22,68),t.lineTo(n+38,68),t.lineTo(n+30,78),t.fill()}this.at>1&&(t.beginPath(),t.moveTo(107,100),t.lineTo(107+(this.at-1)*60,100),t.strokeStyle=je,t.lineWidth=4,t.stroke());for(let n=0;n<this.at;n++)this.bead(107+n*60,100-(n===this.at-1?60*Math.max(0,1-this.since*6)**2*-1:0),this.order[n],15);Xo.forEach((n,i)=>{const a=172+i*88,r=i===this.wrong&&this.miss<.3?Math.sin(this.miss*60)*6:0;this.bead(a+14+r,172,i,19),t.fillStyle=je,t.beginPath(),t.roundRect(a-40,159,26,28,6),t.fill(),t.fillStyle=Zi,t.beginPath(),t.roundRect(a-38,161,22,24,5),t.fill(),t.fillStyle=gn,t.beginPath(),t.roundRect(a-38,161,22,21,5),t.fill();const o=String(i+1);yt(t,o,a-27-At(o,13)/2+1,165,13,i===this.wrong&&this.miss<.3?tn:je,17,.3)})}mark(e,t,n){const i=this.x;i.beginPath(),n===0?i.arc(e,t,7,0,7):n===1?i.rect(e-6,t-6,12,12):(i.moveTo(e,t-9),i.lineTo(e+9,t),i.lineTo(e,t+9),i.lineTo(e-9,t),i.closePath()),i.strokeStyle="rgba(255,244,226,.85)",i.lineWidth=2.5,i.stroke()}gone(){this.el.classList.add("gone"),setTimeout(()=>this.el.remove(),400)}}class lw{mesh;path=new ja([[-30,44,-150],[24,30,-112],[-20,13,-78],[15,17,-58],[-7,9.5,-40],[6.5,5.2,-29],[-1.6,6.3,-23.6]].map(e=>new A(...e)),!1,"centripetal");from=new an;last=new A;constructor(e){const t=new kp(e);t.colorSpace=hn,t.generateMipmaps=!0,t.minFilter=Qn,t.anisotropy=4,this.mesh=new vt(new ws(1,.46*860/860,30,10),new Ft({side:Bt,uniforms:{...vi(),t:{value:t},flap:{value:1}},vertexShader:"uniform float uTime, flap; varying vec2 vU; varying vec3 vP, vN; void main() { vU = uv; vec3 p = position; float a = p.x * 5. + p.y * 2. - uTime * 13.; p.z += flap * (.055 * sin(a) + .05 * sin(p.x * 3. + uTime * 5.)); vec3 n = normalize(vec3(-flap * (.275 * cos(a) + .15 * cos(p.x * 3. + uTime * 5.)), -flap * .11 * cos(a), 1.)); vP = (modelMatrix * vec4(p, 1.)).xyz; vN = mat3(modelMatrix) * n; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`uniform sampler2D t; varying vec2 vU; varying vec3 vP, vN; ${Fi} void main() { vec4 c = texture2D(t, vU); if (c.a < .5) discard; vec3 n = normalize(vN), V = normalize(cameraPosition - vP); if (!gl_FrontFacing) c.rgb = vec3(.80, .58, .36); if (dot(n, V) < 0.) n = -n; float k = dot(n, uToHeart); gl_FragColor = vec4(haze(c.rgb * (vec3(.62, .50, .46) + vec3(1.05, .80, .55) * max(k, 0.) + vec3(.5, .25, .14) * max(-k, 0.)), cameraPosition, vP), 0.); }`})),this.mesh.scale.setScalar(3.4),this.mesh.frustumCulled=!1}fly(e,t){const n=this.mesh;this.last.copy(n.position),this.path.getPointAt(Math.min(e,1),n.position),n.position.y+=.5*Math.sin(t*2.3),n.rotation.set(.7*Math.sin(t*2.1)+t*1.5,.9*Math.sin(t*1.7),.6*Math.sin(t*1.3+1))}strike(e,t,n){const i=this.mesh;e===0&&(this.last.copy(i.position),this.from.copy(i.quaternion));const a=t.at.clone().sub(t.eye).normalize(),r=1.6,o=2*r*Math.tan(t.fov*Math.PI/360)*n/innerHeight,l=t.eye.clone().addScaledVector(a,r),c=new Fe().lookAt(t.eye,t.at,new A(0,1,0)),h=e*e*e;i.position.lerpVectors(this.last,l,h),i.quaternion.copy(this.from).slerp(new an().setFromRotationMatrix(c),Math.min(e*1.25,1)**2),e<.8&&i.rotateX((1-e/.8)*e*14),i.scale.setScalar(3.4+(o-3.4)*h),i.material.uniforms.flap.value=1-.8*h}}const Oc=s=>(s=Math.min(Math.max(s,0),1),s*s*(3-2*s)),Bs=(s,e,t=!1)=>{const n=t?[e[e.length-1],...e,e[0],e[1]]:[e[0],...e,e[e.length-1]];s.beginPath(),s.moveTo(n[1][0],n[1][1]);for(let i=1;i<n.length-2;i++){const[a,r,o,l]=[n[i-1],n[i],n[i+1],n[i+2]];s.bezierCurveTo(r[0]+(o[0]-a[0])/6,r[1]+(o[1]-a[1])/6,o[0]-(l[0]-r[0])/6,o[1]-(l[1]-r[1])/6,o[0],o[1])}t&&s.closePath()},Un=(s,e,t,n,i)=>{e<=0||(s.save(),s.strokeStyle=n,s.lineWidth=i,s.lineCap=s.lineJoin="round",s.setLineDash([t*Math.min(e,1),t*2]),s.stroke(),s.restore())},mn=(s,e,t=1)=>{s.save(),s.globalAlpha*=t,s.fillStyle=e,s.fill(),s.restore()},Bc="#7a3a66",Bf="#ff5a34",Gf="#c98a5c",Ko=(()=>{const s=[[0,-150],[17,-146],[24,-128],[19,-108],[11,-98],[14,-86],[40,-76],[52,-58],[60,-20],[69,22],[71,34],[62,36],[54,12],[40,-28],[35,-34],[33,4],[37,34],[33,92],[31,142],[36,152],[14,152],[12,92],[5,42]];return[...s,[0,38],...s.slice(1).reverse().map(([e,t])=>[-e,t])]})(),Hf=(s,e,t,n,i,a=0)=>{s.save(),s.translate(e,t),s.scale(n,n),s.beginPath(),s.roundRect(-12,-12,24,32,6),mn(s,gn),s.beginPath(),s.roundRect(-9.5,-5+Math.sin(a*3),19,22,5),mn(s,i),s.beginPath(),s.roundRect(-12,-12,24,32,6),s.strokeStyle=je,s.lineWidth=2.6,s.stroke(),s.beginPath(),s.roundRect(-9,-20,18,8,2),mn(s,Zi),s.stroke(),s.restore()},Vf=(s,e,t,n,i,a,r=7)=>{const o=[(e[0]+t[0])/2-(t[1]-e[1])*n,(e[1]+t[1])/2+(t[0]-e[0])*n],l=c=>[(1-c)**2*e[0]+2*c*(1-c)*o[0]+c*c*t[0],(1-c)**2*e[1]+2*c*(1-c)*o[1]+c*c*t[1]];if(!(i<=0)){i=Math.min(i,1);for(const[c,h]of[[je,r+5],[a,r]]){s.beginPath();for(let p=0;p<=24;p++){const b=l(p/24*i);p?s.lineTo(b[0],b[1]):s.moveTo(b[0],b[1])}const u=l(i),d=l(Math.max(i-.06,0)),f=Math.atan2(u[1]-d[1],u[0]-d[0]);s.moveTo(u[0]-Math.cos(f-.6)*20,u[1]-Math.sin(f-.6)*20),s.lineTo(u[0],u[1]),s.lineTo(u[0]-Math.cos(f+.6)*20,u[1]-Math.sin(f+.6)*20),s.strokeStyle=c,s.lineWidth=h,s.lineCap=s.lineJoin="round",s.stroke()}return l}},Wf=(s,e,t,n,i,a,r)=>{s.lineWidth=3,s.strokeStyle=je,s.lineJoin="round",r&&(Bs(s,[[e-n*.44,t-i],[e-n*.46,t-i-n*.34],[e,t-i-n*.86],[e+n*.46,t-i-n*.34],[e+n*.44,t-i]]),mn(s,r),s.stroke()),s.beginPath(),s.rect(e-n/2,t-i,n,i),mn(s,a),s.stroke(),s.beginPath(),s.arc(e,t-i*.55,n*.15,Math.PI,0),s.lineTo(e+n*.15,t-i*.3),s.lineTo(e-n*.15,t-i*.3),s.closePath(),mn(s,"#ffd98a"),s.stroke()},cw=(s,e,t,n,i=1,a=0)=>{const r=1+.05*Math.sin(a*1.8);s.beginPath(),s.roundRect(e-6*n,t-78*n,12*n,52*n,5),mn(s,"#ffd9c0"),Un(s,i,400,je,3);for(const o of[-1,1]){Bs(s,[[e+o*9*n,t-32*n],[e+o*30*n*r,t-62*n],[e+o*62*n*r,t-14*n],[e+o*66*n*r,t+46*n],[e+o*36*n*r,t+48*n],[e+o*11*n,t+28*n]],!0),mn(s,"#ff9d86",i),Un(s,i,460*n,je,3.4);for(const[l,c]of[[34,-22],[44,8],[36,32]])s.beginPath(),s.moveTo(e+o*9*n,t-26*n),s.quadraticCurveTo(e+o*16*n,t+c*n*.4,e+o*l*n,t+c*n),Un(s,i*2-1,140*n,"#c8443a",3)}},jh=6,xr=[{say:["This city is *inside you.*","The streets are your blood vessels. The people are your cells."],draw(s,e){Bs(s,Ko.map(([i,a])=>[214+i*.93,206+a*.93]),!0),mn(s,"#f3b78c",Oc(e-.5)),Un(s,e/1.3,1500,je,4),s.save(),Bs(s,Ko.map(([i,a])=>[214+i*.93,206+a*.93]),!0),s.clip();for(const i of[[[214,158],[214,250],[196,340]],[[214,240],[234,340]],[[214,158],[182,150],[160,215]],[[214,158],[246,150],[268,215]],[[214,158],[213,108],[214,76]]])Bs(s,i),Un(s,(e-1.1)/1.1,260,tn,5);s.restore();const t=1+.18*Math.max(0,Math.sin(e*6.8));e>1.2&&(s.beginPath(),s.arc(218,158,9*t,0,7),mn(s,tn),Un(s,1,99,je,3));const n=Oc((e-1.8)/.7);if(!(n<=0)){s.beginPath(),s.moveTo(222,188),s.lineTo(430,112),s.moveTo(222,192),s.lineTo(430,316),Un(s,n,260,je,2.5),s.save(),s.beginPath(),s.arc(548,214,130*n,0,7),mn(s,"#ffcf9e"),s.clip();for(let i=0;i<9;i++)Wf(s,424+i*32,282+34*Math.cos((i-4)*.5)*-1+30,34,60+34*(i*7%4)/2,["#d8694a","#efc196","#b8505a","#e89a58"][i%4],i%3===1?tn:i%3===2?Zi:null);s.restore(),s.beginPath(),s.arc(548,214,130*n,0,7),Un(s,1,1e4,je,4.5)}}},{say:["*Air* in, *used air* out.","Red blood cells carry it, day and night. Today you guard one."],draw(s,e){for(let i=0;i<4;i++)Wf(s,104+i*46,296,46,70+30*(i*5%3),["#d8694a","#efc196","#b8505a","#e89a58"][i],i===1?tn:i===3?Zi:null);yt(s,"THE CITY",122,312,17,je,15),cw(s,668,226,1.32,Oc(e),e),yt(s,"THE LUNGS",612,312,17,je,15);const t=Vf(s,[280,270],[560,270],.13,(e-.6)/.8,Bc,8),n=Vf(s,[560,176],[280,176],.13,(e-1.7)/.8,Bf,8);if(t&&e>1.4){const i=t(e*.32%1);Hf(s,i[0],i[1]-6,1.05,Bc,e)}if(n&&e>2.5){const i=n(e*.32%1);Hf(s,i[0],i[1]-6,1.05,Bf,e)}e>1&&yt(s,"USED AIR OUT",346,230,15,Bc,16),e>2.1&&yt(s,"FRESH AIR IN",348,194,15,"#c03a1c",16)}},{say:["Find your *heartbeat.*","Two fingers on the side of your neck. Tap SPACE with every beat."],draw(s,e,t){s.save(),s.translate(236,470),s.scale(2.5,2.5),Bs(s,Ko.map(([r,o])=>[r,o]),!0),mn(s,"#f3b78c"),s.restore(),s.save(),s.translate(236,470),s.scale(2.5,2.5),Bs(s,Ko,!0),s.restore(),Un(s,1,4e3,je,4.5);const n=Math.max(0,1-t.since*3.2);for(let r=0;r<2;r++){const o=12+34*((e*.9+r/2)%1);s.beginPath(),s.arc(262,212,o,0,7),s.save(),s.globalAlpha=1-(e*.9+r/2)%1,Un(s,1,1e3,tn,3.5),s.restore()}s.beginPath(),s.arc(262,212,9+9*n,0,7),mn(s,tn),Un(s,1,999,je,3);const i=5*n;for(const[r,o]of[[0,104],[1,92]])s.save(),s.translate(276-i+r*3,206+r*23),s.rotate(.16),s.beginPath(),s.roundRect(0,-11,o+30,22,11),mn(s,Gf),Un(s,1,999,je,3.4),s.beginPath(),s.roundRect(5,-6,13,11,5),mn(s,"#f0c4a0"),s.restore();s.beginPath(),s.roundRect(386-i,196,62,74,24),mn(s,Gf),Un(s,1,999,je,3.4),s.save(),s.beginPath(),s.rect(480,96,316,92),s.clip(),s.beginPath();for(let r=0;r<=316;r+=2){const o=(316-r)/110;let l=156;for(const c of t.taps){const h=t.now-c-o;h>-.09&&h<.09&&(l-=62*(1-Math.abs(h)/.045)*(Math.abs(h)<.045?1:.28))}r?s.lineTo(480+r,l):s.moveTo(480,l)}s.strokeStyle=tn,s.lineWidth=4,s.lineJoin="round",s.stroke(),s.restore();const a=t.bpm?String(t.bpm):"";if(a)yt(s,a,640-At(a,70)/2,206,70,t.set?tn:je,17,.5),yt(s,"BEATS A MINUTE",640-At("BEATS A MINUTE",15)/2,292,15,je,15);else for(let r=0;r<jh;r++)s.beginPath(),s.arc(640+(r-(jh-1)/2)*30,240,9,0,7),r<t.taps.length&&mn(s,tn),Un(s,1,99,je,3);if(t.set){s.fillStyle="#f7e3bf",s.fillRect(470,316,340,26);const r="THE CITY RUNS ON IT NOW.";yt(s,r,640-At(r,16)/2,320,16,tn,16)}else if(e>5){const r="CAN'T FIND IT? PRESS ENTER";yt(s,r,640-At(r,12)/2,324,12,"#8a4a3a",15)}}}];class hw{constructor(e,t){this.W=e,this.H=t,{c:this.el,x:this.x}=Pn(e+30,t+30),this.el.className="back",this.k=e/860}el;x;i=0;t=0;k;count=xr.length;pulse={taps:[],now:0,since:9,bpm:0,set:!1};get listening(){return this.i===xr.length-1&&!this.pulse.set}tap(e){const t=this.pulse,n=t.taps.length,i=n?e-t.taps[n-1]:1;if(i<.3)return 0;if(i>1.7&&(t.taps.length=0),t.taps.push(e),t.since=0,t.taps.length<4)return t.bpm=0,0;const a=t.taps.slice(1).map((o,l)=>o-t.taps[l]).sort((o,l)=>o-l),r=a[a.length>>1];return t.bpm=Math.round(60/r),t.taps.length<jh?0:(t.set=!0,Je.clamp(r,.38,1.4))}next(){return this.i+1>=xr.length?!1:(this.i++,this.t=0,!0)}draw(e){this.t+=e,this.pulse.since+=e,this.pulse.now=performance.now()/1e3;const{x:t,k:n,W:i,H:a,t:r}=this,o=xr[this.i];t.save(),t.clearRect(0,0,i+30,a+30),t.translate(12,10),t.beginPath(),t.roundRect(0,0,i,a,9*n),t.fillStyle="#f7e3bf",t.fill(),t.strokeStyle="rgba(150,40,40,.55)",t.lineWidth=2*n,t.strokeRect(12*n,12*n,i-24*n,a-24*n),t.scale(n,n);const l=o.say[0].toUpperCase().split(/(\*[^*]+\*)/).filter(Boolean),c=33;let u=430-l.reduce((g,m)=>g+At(m.replace(/\*/g,""),c),0)/2;for(const g of l){const m=g.replace(/\*/g,"");yt(t,m,u,30,c,g[0]==="*"?tn:je,17,.7),u+=At(m,c)}t.save(),t.translate(0,6),t.beginPath(),t.rect(16,66,828,282),t.clip(),o.draw(t,r,this.pulse),t.restore();const d=o.say[1].toUpperCase().split(" "),f=14.5,p=[""];for(const g of d){const m=p.length-1,v=p[m]?p[m]+" "+g:g;At(v,f)>700?p.push(g):p[m]=v}const b=364-(p.length-1)*21;t.fillStyle="rgba(247,227,191,.88)",t.fillRect(18,b-9,824,p.length*21+8),p.forEach((g,m)=>yt(t,g,430-At(g,f)/2,b-3+m*21,f,je,14.5,.7,m));for(let g=0;g<xr.length;g++)t.beginPath(),t.arc(834,170+g*12,g===this.i?4:2.6,0,7),t.fillStyle=g===this.i?tn:"rgba(43,13,19,.4)",t.fill();t.restore()}}const Ve=new A,_t=new A,li=new A,qf=new A(0,1,0),Si=Je.smootherstep,_a=(s,e)=>Math.atan2(e.x-s.x,e.z-s.z),Gc={him:{name:"YOU",col:"#3f4a6b",card:"You",sub:"a T cell. It hunts germs."},her:{name:"NO. 120",col:"#c51f26",card:"No. 120",sub:"a red blood cell. It carries your air."},chief:{name:"THE CHIEF",col:"#7a2a44",card:"The Chief",sub:"a dendritic cell. It shows T cells what to hunt."},baker:{name:"THE BAKER",col:"#b8612a",card:"The Baker",sub:"mitochondria. They burn air to give you energy."},foreman:{name:"THE ROPE MASTER",col:"#8a4a30",card:"The Rope Yard",sub:"your diaphragm. It pulls, and you breathe in."},weaver:{name:"THE BEAD MAKER",col:"#b0742a",card:"The Bead Maker",sub:"a ribosome. It threads you together, bead by bead."},sorter:{name:"THE POST OFFICE",col:"#a5566e",card:"The Post Office",sub:"the Golgi. It sends everything to the right address."}};class uw{constructor(e,t,n,i,a,r,o){this.him=e,this.her=t,this.bond=n,this.cast=i,this.ink=a,this.trip=r,this.bike=o;const l=t.jar();this.stub=new ew(a.page),r.gate=()=>this.may(),r.leave=()=>this.done.met&&!this.busy,e.root.traverse(f=>{f instanceof La&&f.userData.stuff==="charge"&&(this.key=f.material)});for(let f=0;f<4;f++){const p=new Tt;let b=null;for(const g of l){const m=new vt(g.g,this.jarStuff(g.name));g.name==="jar"?m.renderOrder=3:g.name!=="brass"&&(b=m.material),p.add(m)}p.scale.setScalar(1.45),p.visible=!1,this.group.add(p),this.jars.push({g:p,look:b,home:new A,n:new A,taken:!1})}this.jars[0].look&&this.tint(0,0);const c=new kl([[.001,-.03],[.08,-.03],[.1,0],[.085,.035],[.04,.055],[.001,.058]].map(([f,p])=>new Re(f,p)),16);[[-.11,.05,.02],[.11,.05,.03],[0,.05,-.09],[0,.12,0]].forEach(([f,p,b])=>{const g=Bo("leather",c.clone(),[.8,.42,.13]);g.position.set(f,p,b),this.bread.add(g)}),this.bread.add(Bo("hair",new Fl(.24,.2,.035,22),[.3,.15,.07])),this.bread.visible=!1;const h=new ws(.15,1.05,2,24);{const f=h.attributes.position;for(let p=0;p<f.count;p++){const b=f.getY(p);f.setZ(p,.05*Math.sin(b*7)),f.setX(p,f.getX(p)+.05*Math.sin(b*4.3))}h.computeVertexNormals()}const u=Bo("cloth",h,[.86,.72,.48]);u.material.side=Bt,this.strip.add(u);for(let f=0;f<12;f++){const p=-.47+f*.085,b=Bo("cloth",new Ka(.13,.03,.012),[[.62,.07,.07],[.8,.42,.08],[.36,.1,.16],[.52,.24,.07]][f*7%4]);b.position.set(.05*Math.sin(p*4.3),p,.05*Math.sin(p*7)),this.strip.add(b)}const d=(f,p,b,g)=>{const m=new Tt,v=f.map(_=>new A(..._)),y=new un({color:new ye(...b),roughness:.35,clearcoat:.6,emissive:new ye(...b),emissiveIntensity:g});return m.add(new vt(new Ol(new ja(v),40,p*.5,7),y)),v.forEach((_,M)=>{const w=new vt(new zl(p*(.95+.3*Math.sin(M*2.7)),14,10),y);w.position.copy(_),m.add(w)}),m};this.scrap.add(d([[-.07,.01,0],[-.045,.045,.012],[-.012,.02,0],[.005,.072,-.008],[.036,.038,.01],[.044,-.008,0],[.078,.022,.006]],.0125,[.42,.78,.1],.9)),this.scrap.visible=!1;for(let f=0;f<4;f++)this.beads.add(d([[-.066,.006,0],[-.033,.014+.005*f,0],[0,.007,0],[.033,.016,0],[.066,.006,0]],.0125,[[.78,.36,.14],[.7,.24,.12],[.8,.5,.2],[.62,.2,.2]][f],.12));this.group.add(this.bread,this.strip,this.scrap,this.beads),this.strip.visible=this.beads.visible=!1,this.stage("chief",new A(-1.3,0,-9.9),.25),this.stub.show(this.jars.map(f=>f.taken),this.cups),this.play(this.opening())}group=new Tt;view=null;mark=null;busy=!1;finished=!1;done={met:!1,bakery:!1,bread:!1,ropes:!1,asked:!1,strip:!1,weaver:!1,sorting:!1,quiet:!1};cups=[!1,!1,!1,!1,!1];got=0;stub;run=null;dt=0;pressed=!1;t=0;hint=3;pointing=0;wasIn="";known=new Set;jars=[];spots={};bread=new Tt;strip=new Tt;scrap=new Tt;beads=new Tt;fire=.28;key=null;lit=.12;stripAt=null;talker=null;gust=0;jarStuff(e){if(e==="jar")return new un({color:16774378,transparent:!0,opacity:.2,roughness:.03,clearcoat:1,clearcoatRoughness:.02,depthWrite:!1,envMapIntensity:1.6});const t=e==="brass";return new Ft({side:Bt,uniforms:{...vi(),c:{value:t?new ye(.62,.36,.11):ds.used.color.clone()},glow:{value:t?new ye(0,0,0):ds.used.glow.clone()}},vertexShader:"varying vec3 vP, vN; void main() { vP = (modelMatrix * vec4(position, 1.)).xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`uniform vec3 c, glow; varying vec3 vP, vN; ${Fi} void main() { vec3 n = normalize(vN), V = normalize(cameraPosition - vP); if (dot(n, V) < 0.) n = -n; float s = pow(max(dot(reflect(-V, n), normalize(uToHeart + vec3(0., .5, 0.))), 0.), 24.);
        vec3 o = c * vec3(1., .68, .48) * (.75 + .6 * max(n.y, 0.)) + s * vec3(1., .66, .4) * .7 + glow * .55 * (.85 + .3 * heartGlow(vP, uTime, uHeartAt)); gl_FragColor = vec4(haze(o, cameraPosition, vP), 1.); }`})}tint(e,t){const n=this.jars[e].look.uniforms;n.c.value.lerpColors(ds.fresh.color,ds.used.color,t),n.glow.value.lerpColors(ds.fresh.glow,ds.used.glow,t)}setLanes(e){this.trip.addLanes(e),this.open()}open(){const e=this.trip.lanes,t=n=>{const i=e.spots[n],a=new A(i[3],i[4],i[5]);return{p:new A(i[0],i[1],i[2]),n:a,r:new A().crossVectors(qf,a)}};for(const n in e.spots)e.spots[n].length>3&&(this.spots[n]=t(n));for(const[n,i]of[["baker","bakery"],["weaver","weaver"],["sorter","sorting"],["foreman","ropes"]]){const a=this.spots[i];this.stage(n,a.p,Math.atan2(a.n.x,a.n.z))}this.cast.weaver.at.y+=.34;{const n=this.spots.ropes;this.cast.foreman.at.addScaledVector(n.n,.35).addScaledVector(n.r,-.5),this.cast.foreman.at.y=e.height(this.cast.foreman.at.x,this.cast.foreman.at.z),e.solid.push([this.cast.foreman.at.x,this.cast.foreman.at.z,.3])}["jarA","jarB","jarC","jarD"].forEach((n,i)=>{const a=this.jars[i],r=this.spots[n];a.home.copy(r.p),a.n.copy(r.n),a.g.position.copy(r.p),a.g.rotation.y=i*1.9}),["A","B","C","D","E"].forEach((n,i)=>{const a=this.spots["sample"+n],r=i<4?this.beads.children[i]:this.scrap;r.position.copy(a.p),r.rotation.y=Math.atan2(a.n.x,a.n.z)}),this.stripAt=t("strip"),this.strip.position.copy(this.stripAt.p),this.strip.rotation.y=Math.atan2(this.stripAt.n.x,this.stripAt.n.z),this.bike.park(2.3,e.ends.south-1.6,Math.PI+.18,e.height)}stage(e,t,n){const i=this.cast[e];i.at.copy(t),i.face=n,i.who.root.position.copy(t),i.who.root.rotation.y=i.who.heading=n}play(e,t){this.bike.on&&(this.bike.leave(this.him,this.her,this.trip.keep),t&&this.aside(t)),this.run=e,this.busy=!0,this.t=0,this.ink.prompt(null)}enter=!1;pick(e){this.picked=e}picked=-1;press(e="KeyE"){return this.struckAt=ne.time.value,this.enter=e==="Enter",this.busy?(this.ink.next()||(this.pressed=!0),!0):this.ink.prompted&&this.t>.7?(this.pressed=!0,!0):!1}*wait(e){for(let t=0;t<e&&!this.pressed;t+=this.dt)yield;this.pressed=!1}*hold(e,t){for(let n=0;n<e;n+=this.dt)t(n/e),yield;t(1)}*line(e,t,n="say"){for(this.talker=e,this.meet(e),this.ink.say(t,this.mouth(e),n,Gc[e]),this.pressed=!1;this.ink.talking;)yield;this.pressed=!1}bark(e,t,n="say"){this.ink.bark(t,this.mouth(e),n,Gc[e])}cards=[];shown=0;calm=0;meet(e){this.known.has(e)||(this.known.add(e),this.cards.push(e))}album(e){if(this.busy){this.calm=0,this.shown&&(this.shown=0,this.ink.shut());return}if(this.calm+=e,this.shown>0)(this.shown-=e)<=0&&(this.shown=0,this.calm=0,this.ink.shut());else if(this.cards.length&&this.calm>(this.bike.on&&this.bike.speed>3?2.2:12)&&this.trip.where!=="terrace"){const t=Gc[this.cards.shift()];this.ink.card(t.card,t.sub,t.col),this.shown=6.5}}*work(e,t,n,i){this.busy=this.working=!0,this.pressed=!1;let a=0,r=0,o=9,l=0;for(;r<.985;){let c=!1;if(this.pressed&&o>.16&&a<n){this.pressed=!1;const h=Tu(this.struckAt),u=Math.abs(h-.1-Math.round(h-.1))*ne.beat.value.x,d=u<.17;l=d?1:.5,a+=d?2:1,o=0,c=!0,this.ink.flash(d)}o+=this.dt,r+=(Math.min(a/n,1)-r)*(1-Math.exp(-7*this.dt)),i(r,l,o,c),a<n?this.ink.prompt(e(),t,!0):this.ink.prompt(null),yield}this.working=!1,this.ink.prompt(null),this.pressed=!1}working=!1;struckAt=0;body(e){return e==="him"?this.him:e==="her"?this.her:this.cast[e].who}mouth=e=>()=>{const t=this.body(e).root.position;return _t.set(t.x,t.y+(e==="him"?1.8:e==="her"?.9:this.cast[e].head),t.z)};look(e,t,n,i=!0){this.view={eye:e.clone(),at:t.clone(),fov:n,cut:i}}aside(e){for(const[t,n]of[[2.6,-5],[2.6,5],[4,-6],[4,6],[6,-4],[6,4]])if(Ve.copy(e.p).addScaledVector(e.n,t).addScaledVector(e.r,n),this.trip.free(Ve.x,Ve.z)){this.bike.park(Ve.x,Ve.z,Math.atan2(e.r.x,e.r.z)+(n>0?Math.PI:0),this.trip.height);return}}shoot(e,t,n,i){const a=this.trip.where==="lanes"&&t!==this.spots.ropes,r=(o,l,c)=>Ve.copy(t.p).addScaledVector(t.n,o).addScaledVector(t.r,l).setY(n+c).clone();if(i)return this.look(r(4.3,1.5,1.95),r(.8,0,1.25),40);if(e==="him")this.look(r(a?.55:-.2,-.75,1.62),r(2.5,.42,1.62),36);else if(e==="her")this.look(r(a?.75:.35,.65,1.22),r(2.4,-.62,.92),36);else{const o=e==="weaver"?1.18:1.62;this.look(r(2.75,-.2,o+.08),r(0,.1,o+.06),36)}}*talk(e,t,n=!0){const i=this.trip.height(e.p.x+e.n.x*2.3,e.p.z+e.n.z*2.3),a=Math.atan2(-e.n.x,-e.n.z),r=Ve.copy(e.p).addScaledVector(e.n,2.35).addScaledVector(e.r,.46).setY(i).clone(),o=Ve.copy(e.p).addScaledVector(e.n,2.25).addScaledVector(e.r,-.62).setY(i).clone();this.mark={at:r,face:a},this.beside={at:o,face:a},n&&(this.shoot("him",e,i,!0),yield*this.wait(1.1));for(const[l,c,h]of t)this.shoot(l,e,i,!1),yield*this.line(l,c,h);this.talker=null,this.pressed=!1}beside=null;end(){this.view=null,this.mark=this.beside=null,this.talker=null,this.pressed=!1}*opening(){const{him:e,her:t,ink:n,cast:i}=this,a=i.chief.at,r=new A(2.75,0,-9.55);e.place(Ve.set(-.5,0,-6.2),Math.PI),t.place(r.clone(),Math.PI+.9),e.mood=0,this.mark={at:new A(-.72,0,-7.75),face:Math.PI-.25},this.beside={at:r,face:2.5};const o=new A(.4,5.6,-13.4),l=new A(0,4.9,-15.6),c=new A(0,16,-200),h=QM("Chapter one","First shift","The city","The lungs"),u=new lw(h.face);this.group.add(u.mesh),e.root.visible=t.root.visible=!1,Cl.start();const d=7.4;for(let C=0;C<d&&!this.pressed;C+=this.dt){u.fly(Si(C/d,-.12,1)*.96,C);const R=u.mesh.position;this.look(Ve.lerpVectors(o,l,C/9),_t.copy(c).lerp(R,.1*Si(C,0,2)).clone(),58,C===0),yield}this.pressed=!1;const f={eye:this.view.eye.clone(),at:this.view.at.clone(),fov:58};yield*this.hold(.62,C=>{this.gust=1.6*C,ne.gust.value=this.gust,u.strike(C,f,h.W)}),u.mesh.removeFromParent(),Cl.land(),n.page.append(h.el),h.el.offsetWidth,h.el.classList.add("stuck");let p=1;const b=()=>{p=Math.max(p-this.dt/1.4,0),ne.gust.value=this.gust=p};for(let C=0;C<3.6&&!this.pressed;C+=this.dt)b(),C>1.3&&!h.el.classList.contains("hit")&&h.punch(),yield;h.el.classList.contains("hit")||h.punch(),this.pressed=!1;const g=new hw(h.W,h.H);g.draw(0),h.turn.append(g.el),h.el.classList.add("over");for(let C=0;C<.45;C+=this.dt)b(),yield;this.pressed=!1,n.turn(!0);for(let C=!0;C&&(b(),g.draw(this.dt),!(this.pressed&&(this.pressed=!1,C=g.next(),h.el.classList.remove("flick"),h.el.offsetWidth,h.el.classList.add("flick"),g.listening)));)yield;n.turn(!1),this.beats=0;for(let C=0;g.listening&&C<45;C+=this.dt){if(b(),this.pressed){if(this.pressed=!1,this.enter)break;ne.beat.value.z=1,h.el.classList.remove("hit"),h.el.offsetWidth,h.el.classList.add("hit");const R=g.tap(performance.now()/1e3);R&&(ne.beat.value.set(R,this.struckAt-.1*R,2.2),this.own=Math.round(60/R))}ne.beat.value.z=Math.max(ne.beat.value.z-this.dt*1.5,0),g.draw(this.dt),yield}if(this.own){ne.beat.value.z=2.2;for(let C=0;C<2.4;C+=this.dt)g.draw(this.dt),yield}this.gust=0,h.el.classList.add("away"),setTimeout(()=>{h.el.remove()},950),e.root.visible=t.root.visible=!0,ne.beat.value.z=this.own?2.4:1,this.look(Ve.set(0,5.6,-13.4),_t.set(0,34,-260).clone(),60),yield*this.hold(this.own?4:1.6,()=>{}),this.pressed=!1,n.caption("Head office|High above the city.");const m={p:a,n:new A(Math.sin(i.chief.face),0,Math.cos(i.chief.face)),r:new A(Math.cos(i.chief.face),0,-Math.sin(i.chief.face))},v=this.beside,y=function*(C,R=!1){yield*this.talk(m,C,R)}.bind(this);this.keepHer=v,yield*y([["chief","You are the new *guard?*"],["him","Yes, Chief."],["chief","Then keep *her* safe."]],!0),n.caption(null);const _=new A(3.4,0,-10),M=new A(1,1.32,-10.75);this.look(M,Ve.set(2.95,1.08,-9.62),40),t.hop=3;{const C=this.line("her","I can see the *heart!*");for(;!C.next().done;)t.hop||(t.hop=1),t.look.copy(_).setY(1.3),yield}this.scrap.visible=!0,this.showing=!0,yield*y([["chief","And find *this.* It does not belong here."]]),this.showing=!1,this.scrap.visible=!1,this.keepHer=null,this.talker=null;const w=new A(.42,0,-8.05);this.beside={at:w,face:_a(w,Ve.set(-.72,0,-7.75))};const x=new A(-.72,0,-7.75);this.mark={at:x,face:_a(x,w)-.3},this.pair=!0,this.look(new A(-.35,1.45,-5),Ve.set(-.1,1.15,-8),40);for(let C=0;C<3.2&&t.root.position.distanceTo(w)>.25;C+=this.dt)yield;for(t.hop=2,yield*function*(C){for(const[R,N,F]of C)R==="her"?this.look(Ve.set(-.45,1.36,-6.25),_t.set(.42,.95,-8.05).clone(),36):this.look(Ve.set(.95,1.38,-6.35),_t.set(-.72,1.6,-7.75).clone(),36),yield*this.line(R,N,F);this.talker=null}.bind(this)([["her","I'm *120!* You are... *Boss!*"],["him","..."],["her","Come on, I have a *bike!*"]]),this.look(new A(-.35,1.5,-4.9),Ve.set(-.1,1.15,-8),40),t.hop=1,yield*this.wait(1.3),this.pair=!1,this.done.met=!0;!this.trip.lanes;)yield;for(this.end(),this.seen=!0,this.trip.go("lanes");this.trip.cutting||this.trip.where!=="lanes";)yield;yield*this.arrive()}keepHer=null;showing=!1;pair=!1;*arrive(){const{ink:e}=this,t=this.trip.lanes,n=t.ends.south,i=t.height(0,n-2);this.stub.el.classList.add("out");for(const o of this.jars)o.g.visible=!o.taken;this.strip.visible=!this.done.strip,this.beads.visible=this.scrap.visible=!0,this.scrap.scale.setScalar(1),this.him.root.position;const a=this.her.root.position;e.caption("The diaphragm|The muscle that pulls in your breath."),this.mark={at:new A(.62,0,n-2.2),face:Math.PI-.3},this.beside={at:new A(-.42,0,n-2.4),face:Math.PI+.2},yield*this.hold(6.2,o=>{const l=Si(o,0,1);this.look(Ve.set(-9+9.6*l,i+21-18.2*l,n-14+16.4*l),_t.set(16-15*l,i-13+10*l,n-92).clone(),62-6*l,o===0)}),((o,l,c,h)=>this.look(Ve.set(l,i+1.35,n-4.6),_t.set(c.x,c.y+h,c.z).clone(),38))("her",.75,a,.92),yield*this.line("her","Four shops, four *jars.* Hop on!"),e.caption(null),this.end()}*bakery(){const e=this.spots.bakery;yield*this.talk(e,[["baker","My fire is *dying!* Pump the air!","shout"]]),this.view=null;const t=this.spots.lever;this.mark={at:Ve.copy(t.p).addScaledVector(t.n,.62).clone(),face:Math.atan2(-t.n.x,-t.n.z)},this.talker=null,this.look(Ve.copy(t.p).addScaledVector(t.n,2.6).addScaledVector(t.r,-1.7).setY(1.9),_t.copy(t.p).addScaledVector(t.n,-.9).addScaledVector(t.r,-.6).setY(1.25).clone(),44),yield*this.reach();const n=this.him.root;yield*this.work(()=>li.copy(t.p).addScaledVector(t.n,.1).setY(1.62),"Pump on the beat",9,(i,a,r,o)=>{const l=Math.sin(Math.min(r/.5,1)*Math.PI);this.him.hold("R",Ve.copy(t.p).addScaledVector(t.n,.05).setY(1.42-.34*l),_t.set(Math.sin(n.rotation.y),.1,Math.cos(n.rotation.y))),this.fire=.28+.9*i+1.1*a*Math.exp(-r*3.2),this.gust=.5*a*l,this.tint(0,Si(i,.1,1))}),this.look(Ve.copy(this.jars[0].home).addScaledVector(e.n,1.05).addScaledVector(e.r,.62).setY(1.3),_t.copy(this.jars[0].home).addScaledVector(e.r,-.22).setY(1.17).clone(),40),this.fire=1.3,yield*this.hold(1.3,()=>{}),this.fire=1,this.gust=0,yield*this.talk(e,[["baker","Look, that air is *used up.* Take it!"]],!1),this.view=null,this.mark=null,yield*this.collect(0),yield*this.talk(e,[["baker","And *bread* for the rope yard!"]],!1),this.done.bakery=this.done.bread=!0,this.bread.visible=!0,this.end()}*ropes(){const e={...this.spots.ropes,p:this.cast.foreman.at};if(!this.done.bread){yield*this.talk(e,[["foreman","No bread, no *pull.*"],["her","To the *bakery!*"]]),this.end();return}yield*this.talk(e,[["foreman","*Bread!* Everybody up! And you, *pull!*","shout"]]);const t=this.trip.lanes,{ink:n}=this;this.done.ropes=!0,this.done.bread=!1,this.bread.visible=!1,this.talker=null;const i=this.spots.drum,a=i.r,r=Ve.copy(i.p).addScaledVector(i.n,3.6).clone(),o=new A(r.x,t.height(r.x,r.z)+1.5,r.z);this.look(Ve.copy(r).addScaledVector(a,3.3).addScaledVector(i.n,2.4).setY(t.height(r.x,r.z)+1.6),_t.copy(r).setY(t.height(r.x,r.z)+.75).clone(),48);{const d=Ve.copy(r).addScaledVector(a,.52).addScaledVector(i.n,.35);d.y=t.height(d.x,d.z),this.mark={at:d.clone(),face:Math.atan2(-i.n.x,-i.n.z)},this.him.place(this.mark.at,this.mark.face)}yield*this.work(()=>o,"Pull on the beat",9,(d,f,p,b)=>{const g=f*Math.exp(-p*2.6),m=this.him.root.position;for(const[v,y]of[["R",.24],["L",.46]])this.him.hold(v,Ve.set(m.x,m.y+1,m.z).addScaledVector(i.n,-y+.22*g).addScaledVector(a,-.24),_t.copy(i.n).multiplyScalar(-1).setY(.1));t.pulling=Math.max(.35*d,f*Math.exp(-p*1.8)),this.gust=.45*f*Math.exp(-p*2.4)}),t.pulling=1,this.look(Ve.copy(i.p).addScaledVector(i.n,13).addScaledVector(a,5).setY(i.p.y+1.6),_t.copy(i.p).setY(i.p.y+9).clone(),62);const l=this.view.eye.clone(),c=this.view.at.clone();n.title("Breathe in"),yield*this.hold(3.4,d=>{const f=Si(d,0,1);this.gust=1.5*Math.sin(Math.min(d*1.15,1)*Math.PI*.5),ne.beat.value.z=.8*d,this.look(Ve.copy(l).setY(l.y+9*f).addScaledVector(i.n,6*f),_t.copy(c).setY(c.y+3*f).clone(),62+8*f,d===0)}),n.title("And out");const h=this.view.eye.clone(),u=this.view.at.clone();yield*this.hold(3,d=>{const f=Si(d,0,1);this.gust=1.5*(1-f)*(.6+.4*Math.sin(d*9)),ne.beat.value.z=.8*(1-d),this.look(Ve.lerpVectors(h,l,f),_t.lerpVectors(u,c,f).clone(),70-8*f,!1)}),n.title(null),this.gust=0,ne.beat.value.z=0,yield*this.talk(e,[["foreman","*You* did that. One breath."],["her","Only *one?*"],["foreman","Twenty thousand a *day!*"]],!1),this.view=null,this.mark=null,yield*this.collect(1),this.end()}*weaver(){const e=this.spots.weaver;if(!this.done.strip){this.done.asked=!0,yield*this.talk(e,this.done.weaver?[["weaver","Red and gold *stripes,* dear. Up the road!"]]:[["weaver","The wind took my *pattern!*"],["weaver","Red and gold stripes. *Find* it?"]]),this.done.weaver=!0,this.end();return}yield*this.talk(e,[["weaver","*That* is it! Now, bead by bead."]]);const t=new ow(this.ink.page,n=>this.pick(n));this.picked=-1,this.working=!0,this.talker=null;for(let n=0;!t.full||n<.9;n+=t.full?this.dt:0)this.picked>=0&&(t.put(this.picked),this.picked=-1),t.draw(this.dt),yield;t.gone(),this.working=!1,this.pressed=!1,yield*this.talk(e,[["weaver","There! A new bit of *eyelash.*"],["her","Whose?"],["weaver","The one *playing,* dear."]],!1),this.view=null,this.mark=null,yield*this.collect(2),this.end()}*sorting(){yield*this.talk(this.spots.sorting,[["sorter","This parcel has *no address.*"],["him","Who sent it?"],["sorter","The *last house.* Nobody opens there now."]]),this.view=null,this.mark=null,yield*this.collect(3),this.done.sorting=!0,this.end()}*quiet(){const e=this.spots.sampleE,t=this.trip.height(e.p.x+e.n.x,e.p.z+e.n.z);this.mark={at:Ve.copy(e.p).addScaledVector(e.n,1).addScaledVector(e.r,.32).setY(t).clone(),face:Math.atan2(-e.n.x,-e.n.z)},this.beside={at:Ve.copy(e.p).addScaledVector(e.n,1.9).addScaledVector(e.r,-.9).setY(t).clone(),face:Math.atan2(-e.n.x,-e.n.z)};const n=()=>this.look(Ve.copy(e.p).addScaledVector(e.n,3.9).addScaledVector(e.r,1.5).setY(t+1.7),_t.copy(e.p).addScaledVector(e.n,.8).setY(t+1.35).clone(),42),i=()=>this.look(Ve.copy(e.p).addScaledVector(e.n,.62).addScaledVector(e.r,.2).setY(e.p.y+.12),e.p,34),a=()=>this.look(Ve.copy(e.p).addScaledVector(e.n,.12).addScaledVector(e.r,-.55).setY(t+1.55),_t.copy(this.him.root.position).setY(t+1.66).clone(),36),r=()=>this.look(Ve.copy(e.p).addScaledVector(e.n,.35).addScaledVector(e.r,-.72).setY(t+1.3),_t.copy(this.beside.at).setY(t+.95).clone(),36),o=function*(l,c,h="say"){yield*this.line(l,c,h),this.talker=null}.bind(this);n(),yield*o("her","It is so *quiet.*","whisper"),i(),yield*this.wait(2.2),this.lit=3.2,this.cups[4]=!0,r(),yield*o("her","Boss? Your key is *glowing!*"),a(),yield*o("him","The Chief's *shape.* It is here.","think"),yield*o("him",this.got===4?"...Come. Our *train.*":"...Come. More *jars.*"),this.lit=.9,this.done.quiet=!0,this.end()}*sample(e){const t=this.spots["sample"+"ABCDE"[e]];this.mark={at:Ve.copy(t.p).addScaledVector(t.n,1.3).addScaledVector(t.r,.45).clone(),face:Math.atan2(-t.n.x,-t.n.z)+.4},this.look(Ve.copy(t.p).addScaledVector(t.n,.75).addScaledVector(t.r,-.24).setY(t.p.y+.14),t.p,36),yield*this.wait(.9);const n=!this.cups.some(Boolean);this.cups[e]=!0,this.look(Ve.copy(t.p).addScaledVector(t.n,.1).addScaledVector(t.r,.05).setY(t.p.y+.14),_t.copy(this.mark.at).setY(t.p.y+.22).clone(),40,!0),this.talker="him",yield*this.line("him",["Not *this* one.","Not this one *either.*","No.","*Harmless.*"][e],"think"),n&&(this.look(Ve.copy(this.her.root.position).addScaledVector(t.n,1.5).setY(this.her.root.position.y+1.2),_t.copy(this.her.root.position).setY(this.her.root.position.y+.9).clone(),38),yield*this.line("her","What is it?"),this.look(Ve.copy(t.p).addScaledVector(t.n,.1).addScaledVector(t.r,.05).setY(t.p.y+.14),_t.copy(this.mark.at).setY(t.p.y+.22).clone(),38),yield*this.line("him","Nothing.")),this.end()}*fetch(){const e=this.stripAt;this.mark={at:Ve.copy(e.p).addScaledVector(e.n,.55).clone(),face:Math.atan2(-e.n.x,-e.n.z)},this.look(Ve.copy(e.p).addScaledVector(e.n,2.7).addScaledVector(e.r,1.3).setY(e.p.y-.3),_t.copy(e.p).addScaledVector(e.n,.3).setY(e.p.y-.45).clone(),40),yield*this.reach();const t=e.p.clone(),n=this.him.root;yield*this.hold(1.7,i=>{const a=Si(i,.35,1);this.strip.position.set(t.x+e.n.x*.25*a,t.y-.55*a,t.z+e.n.z*.25*a),this.him.hold("R",Ve.copy(this.strip.position).setY(this.strip.position.y+.02),_t.set(Math.sin(n.rotation.y),.5,Math.cos(n.rotation.y)))}),this.strip.visible=!1,this.done.strip=!0,this.bark("her","*Got* it!"),this.end()}*reach(){for(let e=0;e<2.6&&this.mark&&Math.hypot(this.mark.at.x-this.him.root.position.x,this.mark.at.z-this.him.root.position.z)>.12;e+=this.dt)yield}hands(e,t=.075){const n=this.her.root.rotation.y,i=Math.cos(n),a=-Math.sin(n);for(const r of[-1,1])this.her.hold(r>0?"R":"L",Ve.set(e.x+i*r*t,e.y,e.z+a*r*t),_t.set(Math.sin(n),.25,Math.cos(n)))}*collect(e){const{him:t,her:n}=this,i=this.jars[e],a=n.root.position,r=t.root.position,o=e===1,l=this.trip.height(i.home.x+i.n.x,i.home.z+i.n.z),c=Math.atan2(-i.n.x,-i.n.z),h=new A().crossVectors(qf,i.n),u=i.g.position,d=i.home.clone();this.beside={at:Ve.copy(d).addScaledVector(i.n,.62).setY(l).clone(),face:c},this.mark={at:Ve.copy(d).addScaledVector(i.n,o?.75:1.5).addScaledVector(h,o?-.75:-.95).setY(l).clone(),face:c+.5},r.distanceTo(this.mark.at)>1.3&&t.place(this.mark.at,c+.5),a.distanceTo(this.beside.at)>2.2&&n.place(Ve.copy(this.beside.at).addScaledVector(i.n,1.1),c),this.look(Ve.copy(d).addScaledVector(i.n,2.9).addScaledVector(h,1.5).setY(l+1.5),_t.copy(d).addScaledVector(i.n,.5).setY(l+1.05).clone(),42);for(let b=0;b<3&&Math.hypot(a.x-this.beside.at.x,a.z-this.beside.at.z)>.2;b+=this.dt)n.look.copy(d),yield;if(o){n.hop=3,yield*this.hold(2,()=>{n.look.copy(d),this.hands(li.set(a.x+Math.sin(c)*.26,a.y+1.2,a.z+Math.cos(c)*.26))});{const b=this.line("her","...*Boss?*");for(;!b.next().done;)n.look.set(r.x,r.y+1.75,r.z),yield}this.talker=null,yield*this.reach(),t.fold=0,yield*this.hold(2.7,b=>{const g=b*2.7,m=Si(g,1,2),v=t.root.rotation.y;this.mark.face=g<1?_a(r,d):_a(r,a),this.beside.face=_a(a,r),li.set(a.x+(r.x-a.x)*.36,a.y+.74,a.z+(r.z-a.z)*.36),g>.75&&(u.lerpVectors(d,li,m).y+=.1*Math.sin(m*Math.PI)),t.look.copy(g<1?d:Ve.set(a.x,a.y+.9,a.z)),t.mood=g>1.4?1:0,n.look.copy(g<2.2?u:Ve.set(r.x,r.y+1.75,r.z)),g>.15&&g<2.5&&t.hold("R",li.copy(u).setY(u.y+.09),_t.set(Math.sin(v),.1,Math.cos(v))),g>1.5&&this.hands(li.copy(u).setY(u.y+.06))}),n.hop=1}else yield*this.hold(1.6,b=>{const g=b*1.6;n.look.copy(u),li.set(a.x+Math.sin(c)*.27,a.y+.66,a.z+Math.cos(c)*.27),u.lerpVectors(d,li,Si(g,.75,1.35)),g>.2&&this.hands(li.copy(u).setY(u.y+.07))});const f=u.clone();yield*this.hold(.8,b=>{const g=Si(b,0,1),m=n.root.rotation.y;n.slot(this.got,li),u.lerpVectors(f,li,g).y+=.42*Math.sin(g*Math.PI),i.g.scale.setScalar(1.45-.45*g),i.g.rotation.y+=this.dt*2,g<.7&&n.hold("R",Ve.copy(u),_t.set(-Math.sin(m),.6,-Math.cos(m))),n.look.set(r.x,r.y+1.75,r.z)}),i.taken=!0,i.g.visible=!1,n.cargo[this.got++]="used",n.hop=this.got===4?3:1;const p=["One!","*Two!*","Three! *One* more!","*Four!* All of them!"][this.got-1];this.bark("her",p,this.got===4?"shout":"say"),yield*this.hold(.9,()=>{n.joy=1})}refused=0;may(){const e=this.got===4&&this.done.quiet;return!e&&!this.busy&&this.refused<=0&&(this.refused=5,this.bark(this.got<4?"her":"him",this.got<4?`${["Four","Three","Two","One"][this.got]} more *${this.got===3?"jar":"jars"}* first!`:"The *last house* first.")),e&&!this.busy}jobs(){const e=this.done,t=this.spots,n=[],i=(r,o,l,c,h,u="")=>{r&&n.push({at:r.p,r:o,label:l,play:c,bang:h,todo:u,by:r})},a={...t.ropes,p:this.cast.foreman.at};return e.bakery||i(t.bakery,4,"Talk",()=>this.bakery(),!0,"Ride to the bakery"),e.asked&&!e.strip&&i(this.stripAt,2.6,"Take it down",()=>this.fetch(),!0,"Find the striped pattern"),e.strip&&!this.jars[2].taken&&i(t.weaver,4,"Talk",()=>this.weaver(),!0,"Give the pattern back"),e.ropes||i(a,3.6,e.bread?"Give the bread":"Talk",()=>this.ropes(),e.bread||!e.bakery,e.bread?"Bring bread to the rope yard":""),e.strip||i(t.weaver,4,"Talk",()=>this.weaver(),!e.asked,e.asked?"":"Visit the bead maker"),e.sorting||i(t.sorting,4,"Talk",()=>this.sorting(),!0,"Ride to the post office"),e.quiet||i(t.sampleE,3,"Look closer",()=>this.quiet(),e.sorting,e.sorting?"Look at the last house":""),["A","B","C","D"].forEach((r,o)=>{this.cups[o]||i(t["sample"+r],1.7,"Look at the sample",()=>this.sample(o),!1)}),n}get goal(){if(this.busy)return null;if(this.trip.where==="street")return this.got===4?{at:dw,text:"Up to the station"}:null;if(this.trip.where!=="lanes")return null;const e=this.jobs().find(t=>t.todo);return e?{at:e.at,text:e.todo}:{at:this.spots.gate.p,text:"Ride to the train"}}bang=new Map;point(e){const{her:t}=this,n=t.root.position,i=Math.hypot(e.x-n.x,e.z-n.z)||1,a=(e.x-n.x)/i,r=(e.z-n.z)/i,o=t.root.rotation.y,l=a*Math.cos(o)-r*Math.sin(o)>0?"R":"L";t.look.copy(e),t.hold(l,Ve.set(n.x+a*.42,n.y+.8+Je.clamp((e.y-.8)*.12,-.12,.2),n.z+r*.42),_t.set(a,.05,r))}rode=0;free(e){const{him:t,her:n,bond:i,ink:a,bike:r}=this,o=r.on?r.root.position:t.root.position,l=this.trip.where;let c=null,h=1e9;this.refused-=e;const u=l==="lanes"?this.jobs():[];for(const m of u){const v=Math.hypot(m.at.x-o.x,m.at.z-o.z),y=m.r+(r.on?1.6:0),_=v/y*(m.todo?.4:1);v<y&&_<h&&(h=_,c=m)}const d=this.goal;a.mark([...d&&c?.at!==d.at?[{x:d.at.x,y:this.trip.height(d.at.x,d.at.z)+2.5,z:d.at.z,main:!0}]:[],...u.filter(m=>m.bang&&m!==c&&m.at!==d?.at&&Math.hypot(m.at.x-o.x,m.at.z-o.z)<30).map(m=>({x:m.at.x,y:this.trip.height(m.at.x,m.at.z)+2.35,z:m.at.z}))]);const f=r.root.position,p=!r.on&&l==="lanes"&&!c&&Math.hypot(f.x-o.x,f.z-o.z)<1.9,b=Math.abs(r.speed)<7;if(c&&b&&!i.busy?a.prompt(Ve.copy(c.at).setY(Math.max(c.at.y,this.trip.height(c.at.x,c.at.z)+1.05)),c.label):p&&!i.busy?a.prompt(Ve.copy(f).setY(f.y+1.05),"Ride"):a.prompt(null),this.pressed){if(this.pressed=!1,c&&b)return a.quiet(),this.play(c.play(),c.by);if(p){r.mount(t,n),this.rode++||this.bark("her","Hold *W!* And *Shift* for fast!");return}}if((t.speed>.1||r.on)&&(this.hint=Math.min(this.hint,3),this.pointing=0),c||i.busy||r.on){this.hint=6;return}if(!d)return;const g=Math.hypot(d.at.x-o.x,d.at.z-o.z)>45&&l==="lanes"&&!p;if(t.speed<.1&&!this.shown&&(this.hint-=e)<0&&(this.hint=11,this.pointing=2.6,this.bark("her",l==="street"?"Up those *stairs!*":p?"*E* to hop on!":g?"Let us take the *bike!*":"*This* way!")),(this.pointing-=e)>0){const m=g?f:d.at;n.heading=_a(n.root.position,m),this.point(m)}}update(e,t){const{him:n,her:i,bond:a,trip:r,ink:o,bike:l}=this,c=r.where,h=r.lanes;if(this.dt=e,this.t+=e,a.task=null,c!==this.wasIn){const f=this.wasIn;this.wasIn=c,c==="lanes"&&!this.busy&&(this.seen||(this.seen=!0,this.play(this.arrive()))),c==="street"&&f==="lanes"&&this.got===4&&!this.told&&(this.told=!0,o.caption("The big vein|The way home to your heart."),setTimeout(()=>o.caption(null),5200)),c==="lungs"&&this.got===4&&!this.finished&&(this.finished=!0,this.play(this.curtain()))}if(this.group.visible=c==="lanes"||c==="terrace"&&!this.done.met,l.root.visible=c==="lanes",this.jars.forEach(f=>{!f.taken&&c==="lanes"&&(f.g.visible=Math.hypot(f.home.x-n.root.position.x,f.home.z-n.root.position.z)<45&&(!this.view||this.view.eye.distanceTo(f.g.getWorldPosition(_t))>.95))}),this.run?this.run.next().done&&(this.run=null,this.busy=!1,this.t=0,this.view&&this.end(),this.hint=4):this.free(e),this.busy){this.working||o.prompt(null),o.mark([]);const f=this.keepHer??this.beside;f&&(a.task={at:f.at,face:f.face})}this.album(e),this.beats+=e/ne.beat.value.x,this.busy||(ne.beat.value.z=Math.max(ne.beat.value.z-e*.7,0)),this.stub.show(this.jars.map(f=>f.taken),this.cups);const u=this.talker,d=u?this.mouth(u)().clone():null;if(u&&d&&(u!=="him"&&n.look.copy(d),u!=="her"&&i.look.copy(d)),this.busy){if(n.fold=(this.done.met||u==="chief",0),u==="him"&&d){const f=this.pair?null:this.nearest();n.look.copy(f?this.mouth(f)():this.mouth("her")())}u==="her"&&i.look.copy(this.mouth("him")())}for(const f in this.cast){const p=this.cast[f],b=p.home===c&&(f!=="chief"||c==="terrace"),g=Math.hypot(p.at.x-Xf.copy(n.root.position).x,p.at.z-Xf.z);if(p.who.root.visible=b&&g<26,!p.who.root.visible)continue;const m=p.who.root.position,v=p.who.root.rotation.y,y=u===f;if(p.who.look.copy(d&&!y?d:g<5?Ve.set(n.root.position.x,n.root.position.y+1.7,n.root.position.z):Ve.set(m.x+Math.sin(p.face+.5*Math.sin(t*.3+p.at.x))*4,m.y+1.3,m.z+Math.cos(p.face+.5*Math.sin(t*.3+p.at.x))*4)),p.who.mood=g<5&&f!=="chief"?1:0,f==="chief"&&this.showing){const _=Ve.set(m.x+Math.sin(v)*.42+Math.cos(v)*.16,m.y+1.42,m.z+Math.cos(v)*.42-Math.sin(v)*.16);this.scrap.position.copy(_).y+=.09,this.scrap.scale.setScalar(1.5),this.scrap.rotation.y=t*.9,p.who.hold("R",_,_t.set(Math.sin(v),.5,Math.cos(v)))}else if(y||f!=="chief"&&f!=="foreman"){const _=f==="weaver"?.62:1,M=y?1:.35;for(const[w,x]of[["R",1],["L",-1]]){if(f==="chief"&&x<0)continue;const S=Math.sin(t*(3.1+.4*x)+x)*M;p.who.hold(w,Ve.set(m.x+Math.sin(v)*.4*_+Math.cos(v)*x*.2*_,m.y+(y?1.18:1.05)*_+.05*S,m.z+Math.cos(v)*.4*_-Math.sin(v)*x*.2*_),_t.set(Math.sin(v),.25+.3*S,Math.cos(v)))}}p.who.update(e,t+p.at.x,()=>p.at.y)}if(u==="him"&&!this.bread.visible&&this.view&&n.hold("R",Ve.set(n.root.position.x+Math.sin(n.root.rotation.y)*.38+Math.cos(n.root.rotation.y)*.2,n.root.position.y+1.12+.03*Math.sin(t*4),n.root.position.z+Math.cos(n.root.rotation.y)*.38-Math.sin(n.root.rotation.y)*.2),_t.set(Math.sin(n.root.rotation.y),.25,Math.cos(n.root.rotation.y))),this.bread.visible&&l.on)l.spot(0,.88,-.9,this.bread.position),this.bread.quaternion.copy(l.root.quaternion);else if(this.bread.visible){this.bread.rotation.set(0,0,0);const f=n.root.position,p=n.root.rotation.y,b=Math.sin(p),g=Math.cos(p);n.fold=0,this.bread.position.set(f.x+b*.44,f.y+1.1,f.z+g*.44),this.bread.rotation.y=p;for(const[m,v]of[["R",1],["L",-1]])n.hold(m,Ve.set(f.x+b*.36+g*v*.17,f.y+1.07,f.z+g*.36-b*v*.17),_t.set(b,0,g))}this.key&&(this.key.emissiveIntensity+=(this.lit*(.8+.2*Math.sin(t*5))-this.key.emissiveIntensity)*(1-Math.exp(-2.5*e))),h&&c==="lanes"?(h.update(e,this.fire)&&!this.busy&&(this.gust=0,this.breath=1,Math.hypot(n.root.position.x-this.cast.foreman.at.x,n.root.position.z-this.cast.foreman.at.z)<9&&Math.random()<.6&&this.bark("foreman","*Pull!*","shout")),this.breath=Math.max(this.breath-e/1.6,0),ne.gust.value=Math.max(this.gust,.35*Math.sin(this.breath*Math.PI))):wl.value=.3,this.strip.visible&&(this.strip.rotation.z=.12*Math.sin(t*1.7))}breath=0;seen=!1;told=!1;nearest(){let e=null,t=3.6;for(const n in this.cast){const i=this.cast[n],a=Math.hypot(i.at.x-this.him.root.position.x,i.at.z-this.him.root.position.z);i.home===this.trip.where&&a<t&&(t=a,e=n)}return e}beats=0;own=0;*curtain(){const{ink:e,her:t}=this;e.caption("The lungs|Used air out. Fresh air in."),t.hop=3,yield*this.wait(.8),yield*this.line("her","We *made* it, Boss!"),this.talker=null,e.caption(null),this.stub.el.classList.remove("out");const n=Math.round(this.beats),i=Math.max(1,Math.round(this.beats*ne.beat.value.x/60));ne.beat.value.z=1.2,e.title(`${n.toLocaleString("en").replace(/,/g," ")} beats`,`${this.own?"Your heart, since you started playing.":"One heart, since you started playing."}|Your real red cells went round your body about ${i===1?"once":i+" times"}.`),yield*this.wait(9),e.title("End of chapter one","Next: first breath"),yield*this.wait(5),e.title(null),this.stub.el.classList.add("out")}skip(...e){this.working=!1,this.run=null,this.group.children.filter(t=>t instanceof vt&&t.geometry instanceof ws).forEach(t=>t.removeFromParent()),this.him.root.visible=this.her.root.visible=!0,this.ink.turn(!1),this.busy=!1,this.end(),this.ink.quiet(),this.ink.caption(null),this.ink.page.querySelectorAll(".ticket").forEach(t=>t.remove()),this.stub.el.classList.add("out"),this.showing=this.pair=!1,this.scrap.scale.setScalar(1),this.keepHer=null,this.done.met=!0;for(const t of e)this.done[t]=!0;if(this.trip.lanes){this.seen=!0;for(const t of this.jars)t.g.visible=!t.taken;this.strip.visible=!this.done.strip,this.beads.visible=this.scrap.visible=!0}}}const Xf=new A,dw=new A(5.05,1.6,-14.75),ya=new A(0,.83,.455),fw=new A(0,.125,-.04).normalize(),Hc={front:new A(0,.335,.7),rear:new A(0,.335,-.68)},Ma=Je.clamp,Nn=new A,jo=new A,Kf=new Fe;class pw{root=new Tt;frame=new Tt;fork=new Tt;wheel={front:new Tt,rear:new Tt};on=!1;speed=0;heading=0;turning=0;lean=0;tilt=0;steer=0;spin=0;nose=0;stand=1;motion=new A;constructor(){this.root.rotation.order="YXZ",this.root.add(this.frame),this.frame.add(this.fork,this.wheel.rear),this.fork.position.copy(ya),this.fork.add(this.wheel.front),this.wheel.front.position.copy(Hc.front).sub(ya),this.wheel.rear.position.copy(Hc.rear),this.root.visible=!1}async load(){const e=await new Au().setMeshoptDecoder(Ru).loadAsync(Oa("bike.glb")),t=new Map;e.scene.traverse(n=>{if(!(n instanceof vt))return;const i=n.name.split("_").slice(0,2).join(" "),a=n.geometry;a.attributes.color||a.setAttribute("color",new st(new Uint8Array(a.attributes.position.count*4).fill(255),4,!0));for(const r in a.attributes)/position|normal|color/.test(r)||a.deleteAttribute(r);t.set(i,[...t.get(i)??[],a])});for(const[n,i]of t){const[a,r]=n.split(" "),o=om(i),l={glass:[2.6,1.9,1],amber:[2.2,.8,.12],tail:[2.6,.16,.06]}[r],c=new vt(o,l?new gs({color:new ye(...l)}):Tl(/paint|coat/.test(r)?"enamel":r));if(c.material.side=Bt,c.castShadow=c.receiveShadow=!l,a==="fork")o.translate(-ya.x,-ya.y,-ya.z),this.fork.add(c);else if(a==="body")this.frame.add(c);else{const h=Hc[a];o.translate(-h.x,-h.y,-h.z),this.wheel[a].add(c)}}}park(e,t,n,i){this.on=!1,this.speed=this.lean=this.turning=0,this.heading=n,this.root.position.set(e,i(e,t),t),this.root.visible=!0,this.pose(i,1)}keep(e){if(this.on||!this.root.visible)return;const t=Math.sin(this.heading),n=Math.cos(this.heading);for(const i of[-.62,0,.62]){const a=this.root.position.x+t*i,r=this.root.position.z+n*i,o=e.x-a,l=e.z-r,c=Math.hypot(o,l)||1;c<.52&&(e.x=a+o/c*.52,e.z=r+l/c*.52)}}mount(e,t){this.on=!0,this.speed=0,e.sit=t.sit=1,e.astride=t.astride=1,e.seat=.8,t.seat=.835,e.speed=t.speed=0;for(const n of[e,t])n.root.rotation.order="YXZ"}leave(e,t,n){if(!this.on)return;this.on=!1,this.speed=0;const i=Math.sin(this.heading),a=Math.cos(this.heading);for(const[r,o]of[[e,.85],[t,-.8]]){r.sit=r.astride=0,r.root.rotation.x=r.root.rotation.z=0;const l=Nn.copy(this.root.position);l.x+=a*o,l.z-=i*o,n(l),r.place(l.clone(),this.heading),r.seat=.47}}drive(e,t,n,i,a){const r=this.root.position,o=r.clone(),l=this.heading,c=t.boost?16:11;t.gas>0?this.speed+=(this.speed<0?14:6.2*(1-(this.speed/c)**2))*e:t.gas<0?this.speed=this.speed>.2?Math.max(this.speed-15*e,0):Math.max(this.speed-4*e,-2.2):this.speed-=Math.sign(this.speed)*Math.min(Math.abs(this.speed),3.2*e),this.steer+=(t.turn-this.steer)*(1-Math.exp(-(t.turn?5.5:8)*e)),this.turning=-this.steer*Ma(this.speed/2.6,-1,1)*Je.lerp(2.3,1.15,Ma((this.speed-3)/11,0,1)),this.heading+=this.turning*e;const h=Math.sin(this.heading),u=Math.cos(this.heading),d=this.speed*e;r.x+=h*d,r.z+=u*d;for(const p of[.62,-.55]){Nn.set(r.x+h*p,0,r.z+u*p);const b=Nn.x,g=Nn.z;n.keep(Nn);const m=Nn.x-b,v=Nn.z-g,y=Math.hypot(m,v);if(y<1e-4)continue;r.x+=m,r.z+=v,this.heading+=Ma((m*u-v*h)*Math.sign(p)*.9,-.05,.05);const _=-(m*h+v*u)/y*Math.sign(this.speed);_>0&&(this.speed*=Math.exp(-_*_*9*e-(_>.8?9*e:0)))}this.motion.set(r.x-o.x,0,r.z-o.z),this.pose(n.height,e);const f=this.heading-l;Kf.makeRotationY(f).premultiply(new Fe().makeTranslation(r)).multiply(new Fe().makeTranslation(-o.x,-o.y,-o.z));for(const p of[i,a])p.carry(Kf,f),p.wind(this.motion);this.riders(i,a)}pose(e,t){const n=this.root.position,i=Math.sin(this.heading),a=Math.cos(this.heading),r=e(n.x+i*.7,n.z+a*.7),o=e(n.x-i*.68,n.z-a*.68),l=c=>1-Math.exp(-c*t);n.y=(r+o)/2,this.nose+=(-Math.atan2(r-o,1.38)-this.nose)*l(14),this.stand+=((this.on?Math.abs(this.speed)<.4?.35:0:1)-this.stand)*l(7),this.lean+=(Ma(-this.turning*this.speed*.052,-.5,.5)-this.lean)*l(7),this.tilt=this.lean+this.stand*.13,this.spin+=this.speed*t/.335,this.root.rotation.set(this.nose,this.heading,this.tilt),this.fork.quaternion.setFromAxisAngle(fw,Ma(-this.steer*Je.lerp(.5,.1,Ma(Math.abs(this.speed)/8,0,1)),-.5,.5)+(this.on?0:.35)),this.wheel.front.rotation.x=this.wheel.rear.rotation.x=this.spin,this.on&&this.speed>.3&&(this.frame.position.y=.004*Math.sin(this.spin*7)+.003*Math.sin(this.spin*2.3)),this.root.updateMatrixWorld(!0)}riders(e,t){for(const[i,a]of[[e,-.2],[t,-.6]])Nn.set(0,.34,a).applyMatrix4(this.root.matrixWorld),i.root.position.x=Nn.x,i.root.position.z=Nn.z,i.heading=i.root.rotation.y=this.heading,i.root.rotation.x=this.nose,i.root.rotation.z=this.tilt,i.speed=0,i.fold=0;for(const[i,a]of[["R",1],["L",-1]])Nn.set(a*.355,1.085,.235).sub(ya).applyMatrix4(this.fork.matrixWorld),jo.set(-a*.35,-.25,1).transformDirection(this.root.matrixWorld),e.hold(i,Nn,jo),Nn.set(a*.17,1.1,-.2).applyMatrix4(this.root.matrixWorld),jo.set(-a*.45,.05,1).transformDirection(this.root.matrixWorld),t.hold(i,Nn,jo)}spot(e,t,n,i){return i.set(e,t,n).applyMatrix4(this.root.matrixWorld)}}const Yn=1.25,vs=3.2;class mw{constructor(e){this.g=e;const t=this.w=Math.ceil((e.x1-e.x0)/Yn),n=this.h=Math.ceil((e.z1-e.z0)/Yn);this.deep=new Float32Array(t*n),this.far=new Float64Array(t*n);for(let u=0;u<n;u++)for(let d=0;d<t;d++)this.deep[u*t+d]=e.edge(e.x0+(d+.5)*Yn,e.z0+(u+.5)*Yn);const i=Math.ceil((e.x1-e.x0)*vs),a=Math.ceil((e.z1-e.z0)*vs),r=this.c=document.createElement("canvas"),o=r.getContext("2d"),l=so(5);r.width=i,r.height=a,o.fillStyle="#7d2b2c",o.fillRect(0,0,i,a);for(let u=0;u<a;u+=25)for(let d=0;d<i;d+=25)o.fillStyle=`rgba(${l()<.5?"255,190,140":"60,8,16"},${.05+.13*l()})`,o.save(),o.translate(d+6*l(),u+6*l()),o.rotate(l()*.3-.15),o.fillRect(0,0,17+6*l(),17+6*l()),o.restore();const c=o.getImageData(0,0,i,a),h=c.data;for(let u=0;u<a;u++)for(let d=0;d<i;d++){const f=e.edge(e.x0+d/vs,e.z0+u/vs);if(f>1.1)continue;const p=Math.min(Math.max((1.1-f)*2,0),1),b=Math.min(Math.max(-f*2.4,0),1),g=(u*i+d)*4,m=[43+212*b,13+219*b,19+181*b];for(let v=0;v<3;v++)h[g+v]+=(m[v]-h[g+v])*p}o.putImageData(c,0,0)}w;h;c;deep;far;goal={x:1e9,z:0};aim(e){if(Math.hypot(e.x-this.goal.x,e.z-this.goal.z)<.5)return;this.goal={x:e.x,z:e.z};const{w:t,h:n,far:i,deep:a,g:r}=this;i.fill(1e9);const o=[],l=(d,f)=>{let p=o.push([d,f])-1;for(;p;){const b=p-1>>1;if(o[b][0]<=o[p][0])break;[o[b],o[p]]=[o[p],o[b]],p=b}},c=()=>{const d=o[0],f=o.pop();if(o.length){o[0]=f;let p=0;for(;;){let b=p;for(const g of[2*p+1,2*p+2])g<o.length&&o[g][0]<o[b][0]&&(b=g);if(b===p)break;[o[b],o[p]]=[o[p],o[b]],p=b}}return d};let h=0,u=1e9;for(let d=0;d<t*n;d++)if(a[d]<-1.2){const f=Math.hypot(r.x0+(d%t+.5)*Yn-e.x,r.z0+(Math.floor(d/t)+.5)*Yn-e.z);f<u&&(u=f,h=d)}for(i[h]=0,l(0,h);o.length;){const[d,f]=c();if(d>i[f])continue;const p=f%t,b=(f-p)/t;for(let g=-1;g<=1;g++)for(let m=-1;m<=1;m++){if(!m&&!g)continue;const v=p+m,y=b+g;if(v<0||y<0||v>=t||y>=n)continue;const _=y*t+v;if(a[_]>-.4)continue;const M=d+Math.hypot(m,g)*Yn*(1+1.6*Math.max(0,1+a[_]/3.2));M<i[_]&&(i[_]=M,l(M,_))}}}way(e){const{w:t,h:n,far:i,g:a}=this;let r=Math.floor((e.x-a.x0)/Yn),o=Math.floor((e.z-a.z0)/Yn),l=-1,c=1e8;for(let f=-2;f<=2;f++)for(let p=-2;p<=2;p++){const b=r+p,g=o+f;if(b<0||g<0||b>=t||g>=n)continue;const m=i[g*t+b]+Math.hypot(p,f)*Yn;m<c&&(c=m,l=g*t+b)}if(l<0)return{pts:[],m:0};const h=[{x:e.x,z:e.z}];for(let f=0;f<900&&i[l]>0;f++){r=l%t,o=(l-r)/t;let p=l;for(let b=-1;b<=1;b++)for(let g=-1;g<=1;g++){const m=(o+b)*t+r+g;r+g>=0&&r+g<t&&o+b>=0&&o+b<n&&i[m]<i[p]&&(p=m)}if(p===l)break;l=p,h.push({x:a.x0+(l%t+.5)*Yn,z:a.z0+(Math.floor(l/t)+.5)*Yn})}h.push({x:this.goal.x,z:this.goal.z});let u=0;const d=h.map((f,p)=>{let b=0,g=0,m=0;for(let v=Math.max(p-3,0);v<=Math.min(p+3,h.length-1);v++)b+=h[v].x,g+=h[v].z,m++;return p&&p<h.length-1?{x:b/m,z:g/m}:h[p]});for(let f=1;f<d.length;f++)u+=Math.hypot(d[f].x-d[f-1].x,d[f].z-d[f-1].z);return{pts:d,m:u}}}const Ns=236,Vi=14;class gw{el=document.createElement("div");disc;x;big=document.createElement("div");bc=null;sheets=new Map;grounds=new Map;n=0;strip=null;said="";route={pts:[],m:0};zoom=1;open=!1;get metres(){return this.route.m}arrows;spots=new Float32Array(Vi*4);slide=0;constructor(e){({c:this.disc,x:this.x}=Pn(Ns,Ns)),this.el.className="map",this.el.append(this.disc),this.big.className="bigmap",e.append(this.el,this.big);const t=new qr,n=[];for(const i of[-1,1])n.push(0,0,.42,i*.52,0,-.18,i*.52,0,-.42,0,0,.42,i*.52,0,-.42,0,0,.16);t.setAttribute("position",new Rt(n,3)),t.instanceCount=Vi,this.arrows=new vt(t,new Ft({side:Bt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{...vi(),uAll:{value:this.spots},uY:{value:new Float32Array(Vi)},uTilt:{value:new Float32Array(Vi)}},vertexShader:`${Js} uniform vec4 uAll[${Vi}]; uniform float uY[${Vi}], uTilt[${Vi}]; varying float vK; varying vec3 vAt; void main() { vec4 s = uAll[gl_InstanceID]; float c = cos(s.z), k = sin(s.z); vK = s.w; vAt = vec3(s.x + c * position.x + k * position.z, uY[gl_InstanceID] + .05 + uTilt[gl_InstanceID] * position.z, s.y - k * position.x + c * position.z); gl_Position = projectionMatrix * viewMatrix * vec4(rolled(vAt), 1.); }`,fragmentShader:`varying float vK; varying vec3 vAt; ${Fi} void main() { gl_FragColor = vec4(haze(vec3(1.9, .10, .05) * (.8 + .4 * beat(uTime)), cameraPosition, vAt), vK * .95); }`})),this.arrows.frustumCulled=!1,this.arrows.renderOrder=2,this.arrows.visible=!1}know(e,t){this.grounds.set(e,t)}prepare(e){!this.sheets.has(e)&&this.grounds.has(e)&&this.sheets.set(e,new mw(this.grounds.get(e)()))}toggle(){return this.open=!this.open,this.big.classList.toggle("out",this.open),this.bc=null,this.n=0,this.open}tell(e){const n=this.route.m,i=e.toUpperCase(),a=n>4?`${n<100?Math.round(n/5)*5:Math.round(n/10)*10} M`:"",r=i+a;if(r===this.said||(this.said=r,this.strip?.remove(),this.strip=null,!i))return;const o=At(i,14.5),l=a?At(a,14.5)+24:0,c=o+l+40,{c:h,x:u}=Pn(c+8,46);u.fillStyle="rgba(30,6,10,.35)",u.fillRect(6,8,c,34),u.fillStyle=je,u.fillRect(2,3,c+1,35),u.fillStyle=gn,u.fillRect(4.5,5.5,c-4,30),l&&(u.fillStyle=tn,u.fillRect(4.5+o+26,5.5,c-o-30,30)),yt(u,i,16,13.5,14.5,je,14.5,.7),l&&yt(u,a,o+40,13.5,14.5,gn,15,.5),h.className="todo",this.el.append(h),this.strip=h}person(e,t,n,i,a){e.save(),e.translate(t,n),e.rotate(i),e.beginPath(),e.moveTo(0,-a),e.lineTo(a*.72,a*.8),e.lineTo(0,a*.42),e.lineTo(-a*.72,a*.8),e.closePath(),e.lineJoin="round",e.lineWidth=a*.5,e.strokeStyle=je,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}pin(e,t,n,i,a){e.beginPath(),e.arc(t,n-i*1.35,i,Math.PI*.86,Math.PI*.14),e.lineTo(t,n),e.closePath(),e.lineWidth=i*.55,e.lineJoin="round",e.strokeStyle=je,e.stroke(),e.fillStyle=a,e.fill(),e.fillStyle=gn,e.beginPath(),e.arc(t,n-i*1.35,i*.38,0,7),e.fill()}update(e,t,n,i,a,r,o,l,c){const h=this.grounds.has(t);if(this.el.classList.toggle("out",h&&c),this.open&&(!h||!c)&&this.toggle(),this.arrows.visible=h&&c&&!!o,!h||!c)return;this.prepare(t);const u=this.sheets.get(t);if(o&&u.aim(o.at),this.n%8===0&&(this.route=o?u.way(n):{pts:[],m:0},this.tell(o?.text??"")),o&&this.lead(e,n,r,l),this.n++%2)return;this.zoom+=((r>5?.72:1.05)-this.zoom)*.06;const{x:d}=this,f=1.75*this.zoom,p=Ns/2-9,b=u.g,g=y=>(y.x-n.x)*f,m=y=>(y.z-n.z)*f;d.clearRect(0,0,Ns,Ns),d.save(),d.translate(Ns/2,Ns/2),d.fillStyle=je,d.beginPath(),d.arc(0,0,p+6,0,7),d.fill(),d.fillStyle=Zi,d.beginPath(),d.arc(0,0,p+3.4,0,7),d.fill(),d.beginPath(),d.arc(0,0,p,0,7),d.fillStyle="#7d2b2c",d.fill(),d.save(),d.clip(),d.translate(0,34),d.rotate(a),d.drawImage(u.c,(b.x0-n.x)*f,(b.z0-n.z)*f,u.c.width/vs*f,u.c.height/vs*f),d.lineJoin=d.lineCap="round";for(const[y,_]of[[9,je],[5.5,"#ff4a2e"]])d.beginPath(),this.route.pts.forEach((M,w)=>w?d.lineTo(g(M),m(M)):d.moveTo(g(M),m(M))),d.lineWidth=y,d.strokeStyle=_,d.stroke();d.restore();const v=(y,_)=>{const M=g(y),w=m(y),x=Math.cos(a),S=Math.sin(a);let C=M*x-w*S,R=M*S+w*x+34;const N=Math.hypot(C,R),F=p-11;if(N>F){if(!_)return null;C*=F/N,R*=F/N}return[C,R]};for(const y of b.signs){const _=v(y,!1);_&&(d.fillStyle=je,d.beginPath(),d.arc(_[0],_[1],5,0,7),d.fill(),d.fillStyle=Zi,d.beginPath(),d.arc(_[0],_[1],3,0,7),d.fill())}if(o){const y=v(o.at,!0);this.pin(d,y[0],y[1]+3,7.5,tn)}this.person(d,0,34,a-i+Math.PI,11),d.restore(),this.open&&this.n%6===1&&this.whole(u,n,i,o)}lead(e,t,n,i){const a=this.route.pts,r=this.arrows.material.uniforms,o=2.6;this.slide=(this.slide+e*1.6)%o;let l=1,c=0;const h=n>4?5:2.4;for(let u=0;u<Vi;u++){const d=h+u*o+this.slide;let f=0;for(;l<a.length&&c+(f=Math.hypot(a[l].x-a[l-1].x,a[l].z-a[l-1].z))<d;)c+=f,l++;if(l>=a.length||d>this.route.m-2.5){this.spots[u*4+3]=0;continue}const p=a[l-1],b=a[l],g=(d-c)/(f||1),m=p.x+(b.x-p.x)*g,v=p.z+(b.z-p.z)*g,y=(b.x-p.x)/(f||1),_=(b.z-p.z)/(f||1),M=i(m,v),w=(d-h)/(Vi*o);this.spots.set([m,v,Math.atan2(y,_),Math.min(w*6,1)*(1-w)**.7],u*4),r.uY.value[u]=M,r.uTilt.value[u]=i(m+y*.5,v+_*.5)-i(m-y*.5,v-_*.5)}}whole(e,t,n,i){const a=Math.min(innerHeight*.84/e.c.height,innerWidth*.8/e.c.width),r=e.c.width*a,o=e.c.height*a;if(!this.bc){const{c:u}=Pn(r+28,o+28);this.bc=u,this.big.replaceChildren(u)}const l=this.bc.getContext("2d");l.clearRect(0,0,r+28,o+28),l.fillStyle=je,l.fillRect(4,4,r+20,o+20),l.fillStyle=gn,l.fillRect(7,7,r+14,o+14),l.drawImage(e.c,14,14,r,o);const c=u=>14+(u.x-e.g.x0)*vs*a,h=u=>14+(u.z-e.g.z0)*vs*a;l.lineJoin=l.lineCap="round";for(const[u,d]of[[9,je],[5,"#ff4a2e"]])l.beginPath(),this.route.pts.forEach((f,p)=>p?l.lineTo(c(f),h(f)):l.moveTo(c(f),h(f))),l.lineWidth=u,l.strokeStyle=d,l.stroke();for(const u of e.g.signs){const d=u.name.toUpperCase(),f=13,p=At(d,f),b=Math.min(Math.max(c(u)-p/2,22),r-p),g=h(u)+9;l.fillStyle=je,l.fillRect(b-8,g-5,p+14,24),l.fillStyle=gn,l.fillRect(b-6,g-3,p+10,20),yt(l,d,b,g+1,f,je,15,.6),l.fillStyle=Zi,l.beginPath(),l.arc(c(u),h(u),5,0,7),l.fill()}i&&this.pin(l,c(i.at),h(i.at),10,tn),this.person(l,c(t),h(t),Math.PI-n,12)}}const Vn=document.getElementById("view"),Et=new gy({canvas:Vn,antialias:!1,powerPreference:"high-performance"});Et.outputColorSpace=On;Et.shadowMap.enabled=!0;Et.shadowMap.type=Er;Et.autoClear=!1;const wt=new Cp,Ze=new wn(42,1,.12,320),Ci=new wM,Ne=new Xl($s),ot=new Xl(Ga),Lm=new ye(.05,.016,.024),vw=new ye(.5,.215,.15);wt.background=Lm;const Yt=new yu(new ye(1,.55,.32),5);Yt.castShadow=!0;Yt.shadow.mapSize.setScalar(Le?1024:2048);Yt.shadow.radius=3.2;Yt.shadow.bias=-.0012;Yt.shadow.normalBias=.012;Object.assign(Yt.shadow.camera,{left:-2.5,right:2.5,top:2.5,bottom:-2.5,near:1,far:26});wt.add(Yt,Yt.target);const fs=new yu(new ye(1,.72,.56),1);wt.add(fs,fs.target);const Vs=new Kp(new ye(1,.6,.3),0,9,1.8);wt.add(Vs);const es={group:new Tt,detail(){},lamps:[],height:()=>0,lightAt:()=>[.5,.2]},[Nr,bw,Kl]=await Promise.all([aM(),zM(Et),KM(),Ne.load(),ot.load()]),$e=new pw,xw=$e.load();wt.add(es.group,Ne.root,ot.root,$e.root,...Nr.map(s=>s.root));Ne.settle();ot.settle();const pn=new gM(Ne,ot);Ne.root.position.set(-1.1,0,-.6);Ne.root.rotation.y=Ne.heading=.5;let hi,Wa;const _w=[0,1,2].map(()=>new A),yw=[0,1,2,3,4,5,6].map(()=>new A),Mw=()=>re.where!=="street"&&re.where!=="lanes"?[]:[Ne.root.position,ot.root.position,...$e.on&&$e.speed>1?_w.map((s,e)=>s.copy($e.root.position).addScaledVector(Ur.set(Math.sin($e.heading),0,Math.cos($e.heading)),1+(e+1)*$e.speed*.32)):[],...Ot.view?yw.map((s,e)=>s.lerpVectors(Ot.view.eye,Ot.view.at,e*.17)):[]],ww=900,Sw=new Float32Array(ww*3).map(()=>Math.random()),Ni=new vu(new Nt().setAttribute("position",new st(Sw,3)),new Ft({transparent:!0,depthWrite:!1,blending:ul,uniforms:{uTime:ne.time,uToHeart:ne.toHeart,uHeartAt:ne.heartAt,h:{value:1},blow:{value:0},uGust:ne.gust},vertexShader:`uniform float uTime, h, blow, uGust; varying float a; varying vec3 vAt; void main() { vec3 s = position, b = vec3(22., 9., 34.); vec3 o = vec3(s.x * b.x, s.y * b.y, s.z * b.z - uTime * (.25 + .35 * s.y) + blow * (.7 + .6 * s.x)) + .35 * vec3(sin(uTime * .5 + s.y * 40.), sin(uTime * .37 + s.x * 40.), 0.);
    vec3 c = cameraPosition + vec3(0., 1.5, -10.); vec3 p = mod(o - c, b) - b * .5 + c; p.y = max(p.y, .1); vAt = p; vec4 v = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; gl_PointSize = clamp((.012 + .020 * fract(s.x * 91.)) * h / -v.z, 1., 26.); a = (1. + 2.5 * uGust) * smoothstep(.4, 1.6, -v.z) * (.5 + .5 * sin(uTime * (1. + s.z * 2.) + s.x * 50.)); }`,fragmentShader:`varying float a; varying vec3 vAt; ${Fi} void main() { float d = length(gl_PointCoord - .5) * 2.; float s = max(dot(normalize(vAt - cameraPosition), uToHeart), 0.); gl_FragColor = vec4(vec3(1., .55, .30) * (.10 + .9 * pow(s, 5.)) * a * smoothstep(1., .1, d) * .55, 1.); }`}));Ni.frustumCulled=!1;wt.add(Ni);const Dm=new to(128,{type:Dn,generateMipmaps:!0,minFilter:Qn}),jf=new eo(.2,300,Dm),Tw=new Xr(Et);function Im(s=0,e=1.4,t=-4){const n=Nr.map(a=>a.root.visible);Nr.forEach(a=>a.root.visible=!1),Ne.root.visible=ot.root.visible=Ni.visible=!1,jf.position.set(s,e,t),Et.autoClear=!0,jf.update(Et,wt),Et.autoClear=!1;const i=Tw.fromCubemap(Dm.texture).texture;return Nr.forEach((a,r)=>a.root.visible=n[r]),Ne.root.visible=ot.root.visible=Ni.visible=!0,i}const Nm=new to(Le?768:1024,{type:Dn});let Yh=!1;function Ew(){if(Yh||re.where!=="terrace")return;Yh=!0,ea.update(Ze.position);const s=new eo(.5,3400,Nm),e=[Ne.root,ot.root,Ni,Ot.group,...Object.values(Kl).map(t=>t.who.root)].map(t=>[t,t.visible]);e.forEach(([t])=>t.visible=!1),s.position.set(0,46,-120),Et.autoClear=!0,s.update(Et,wt),Et.autoClear=!1,e.forEach(([t,n])=>t.visible=n)}const Lu=new zn(1,1,{type:Dn,generateMipmaps:!0,minFilter:Qn,samples:0});Ml.map.value=Lu.texture;const Jn=new wn,Aw=new Fe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function Rw(){const s=new A(0,0,-1).applyQuaternion(Ze.quaternion),e=new A(0,1,0).applyQuaternion(Ze.quaternion);Jn.position.set(Ze.position.x,2*.02-Ze.position.y,Ze.position.z),Jn.up.set(e.x,-e.y,e.z).negate(),Jn.lookAt(Jn.position.x+s.x,Jn.position.y-s.y,Jn.position.z+s.z),Jn.updateMatrixWorld(),Jn.projectionMatrix.copy(Ze.projectionMatrix),Jn.projectionMatrixInverse.copy(Ze.projectionMatrixInverse),Ml.matrix.value.copy(Aw).multiply(Jn.projectionMatrix).multiply(Jn.matrixWorldInverse),es.detail(Ze.position,!0),Ni.visible=!1;const n=!!hi?.group.visible;Le&&hi&&(hi.group.visible=!1);const i=Et.shadowMap.autoUpdate;Et.shadowMap.autoUpdate=!1,Et.setRenderTarget(Lu),Et.clear(),Et.render(wt,Jn),Et.shadowMap.autoUpdate=i,es.detail(Ze.position,!1),Ni.visible=!0,hi&&(hi.group.visible=n)}let Ea=1,ea;const Pw=Le?2e6:24e5;let Os=1,ci=0;function Um(){Et.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(Pw/(innerWidth*innerHeight)))*Ea*Os),Et.setSize(innerWidth,innerHeight,!1),Ze.aspect=innerWidth/innerHeight,Ze.updateProjectionMatrix(),Du()}function Du(){Le&&!ci&&(ci=Math.min(Math.sqrt(62e4/(Vn.width*Vn.height)),1));const s=Le?ci:1,e=Math.round(Vn.width*s),t=Math.round(Vn.height*s);Ci.resize(e,t,Vn.width,Vn.height),Lu.setSize(e>>(Le?2:1),t>>(Le?2:1)),Ni.material.uniforms.h.value=t*1.3,ea?.size(t)}const Jh=(()=>{const s=Et.getContext(),e=Le?s.getExtension("EXT_disjoint_timer_query_webgl2"):null;let t=null,n=!1,i=0,a=[],r=0;return{on:!!e,ms:0,start(){e&&!t&&++i%7===0&&(t=s.createQuery(),s.beginQuery(e.TIME_ELAPSED_EXT,t),n=!0)},stop(){if(n){s.endQuery(e.TIME_ELAPSED_EXT),n=!1;return}if(!t||!s.getQueryParameter(t,s.QUERY_RESULT_AVAILABLE)||(s.getParameter(e.GPU_DISJOINT_EXT)||a.push(s.getQueryParameter(t,s.QUERY_RESULT)/1e6),s.deleteQuery(t),t=null,a.length<7))return;const o=this.ms=a.sort((d,f)=>d-f)[5];if(a=[],r-- >0)return;const l=Vn.width*Vn.height,c=Math.min(1,Math.sqrt(19e5/l)),h=Math.min(c,Math.sqrt(35e4/l)),u=Je.clamp(o>14.4?ci*.88:o<11.8?ci*1.07:ci,h,c);Math.abs(u-ci)>.012?(ci=u,ll=!0,r=o>14.4?0:2):o>15.6&&Os===1?(Os=.86,ci=Math.min(ci/Os,1),Ws=!0,r=3):o<9&&Os<1&&(ci*=Os,Os=1,Ws=!0,r=6)}}})();let ll=!1,Fm=!1,Ws=!1;addEventListener("resize",()=>{Ws=!0});Um();const fn=new Set,qt={yaw:.5,pitch:.12,dist:1},Xt={yaw:.5,pitch:.12};let km=!0,xs=0;addEventListener("keydown",s=>{if(!(s.ctrlKey||s.metaKey)){if(/^(Digit|Numpad)[1-3]$/.test(s.code)&&Ot.pick(+s.code.slice(-1)-1),/^(KeyE|Space|Enter)$/.test(s.code)&&!s.repeat&&(s.code==="KeyE"||Ot.busy)&&Ot.press(s.code)){s.preventDefault();return}if(s.code==="KeyM"&&!s.repeat&&ta.toggle(),s.code==="KeyE"&&!s.repeat&&$e.on){$e.leave(Ne,ot,qa);return}fn.add(s.code),s.code==="KeyC"&&!s.repeat&&(Qh=!Qh),s.code==="KeyE"&&!s.repeat&&re.riding&&!re.seated?Iw():s.code==="KeyE"&&!s.repeat&&Ne.speed<.3&&!pn.busy&&pn.start("pat"),/^(Arrow|Key[WASD])/.test(s.code)&&s.preventDefault()}});addEventListener("keyup",s=>fn.delete(s.code));addEventListener("blur",()=>fn.clear());Vn.addEventListener("pointerdown",s=>{Vn.setPointerCapture(s.pointerId),Ot.busy&&Ot.press("Space")});Vn.addEventListener("pointermove",s=>{s.buttons&1&&(qs=null,Xt.yaw-=s.movementX*.0045,Xt.pitch=Je.clamp(Xt.pitch+s.movementY*.0035,-.16,1),xs=0)});Vn.addEventListener("wheel",s=>{qt.dist=Je.clamp(qt.dist*Math.exp(s.deltaY*8e-4),.5,1.9)},{passive:!0});const en=new A,yn=new A,_r=new A,Wn=new A;function Cw(s){for(const[t,n,i]of io){const a=s.x-t,r=s.z-n,o=Math.hypot(a,r),l=i+.28;o<l&&(s.x=t+a/o*l,s.z=n+r/o*l)}const e=ql(s.z);s.x=Je.clamp(s.x,e-6.8,e+6.8),s.z=Je.clamp(s.z,-40,15.6)}const re=new HM(Nr,Ne,ot,es,Cw),qa=re.keep,Iu=new ZM,ta=new gw(Iu.page);wt.add(ta.arrows);re.rolling=()=>$e.on?Math.abs($e.speed):0;ta.know("street",()=>({x0:-12,x1:12,z0:-42,z1:18,edge:(s,e)=>Math.max(Math.abs(s-ql(e))-6.8,e-15.6,-40-e,...io.map(([t,n,i])=>i-Math.hypot(s-t,e-n))),signs:[{x:5.05,z:-14.75,name:"Station"}]}));function zm(s,e){const t=s.root.position,n=s.root.rotation.y;t.x+=Math.sin(n)*s.speed*e,t.z+=Math.cos(n)*s.speed*e,qa(t),re.where==="lanes"&&($e.keep(t),qa(t))}function Lw(s){const e=+(fn.has("KeyD")||fn.has("ArrowRight"))-+(fn.has("KeyA")||fn.has("ArrowLeft")),t=+(fn.has("KeyS")||fn.has("ArrowDown"))-+(fn.has("KeyW")||fn.has("ArrowUp"));if($e.on){xs+=0,$e.drive(s,{gas:Ot.busy?0:-t,turn:Ot.busy?0:e,boost:fn.has("ShiftLeft")||fn.has("ShiftRight")},re,Ne,ot);return}const n=fn.has("ShiftLeft")||fn.has("ShiftRight");let i=!Ot.busy&&(e||t)?n?3.6:1.65:0;const a=Ot.busy?Ot.mark:null;if(i&&re.seated&&Nw(),i&&(Ne.heading=qt.yaw+Math.atan2(e,t)),a){const o=Ne.root.position,l=a.at.x-o.x,c=a.at.z-o.z,h=Math.hypot(l,c);h>(Ne.speed>.2?.06:.16)?(i=Math.min(1.7,.35+h*2.4),Ne.heading=Math.atan2(l,c)):Ne.heading=a.face}if(Ne.speed+=(i-Ne.speed)*(1-Math.exp(-(i?12:14)*s)),Ne.speed<.01&&(Ne.speed=0),re.seated)return Uw(s);zm(Ne,s),i&&(xs=0);const r=Ne.root.rotation.y;i&&!Ot.busy&&t<=0&&xs===0&&(Xt.yaw+=Math.atan2(Math.sin(r+Math.PI-Xt.yaw),Math.cos(r+Math.PI-Xt.yaw))*(1-Math.exp(-.5*s))*Math.abs(e)),Dw(s)}let Ri=1,Us=!1;function Dw(s){const e=Ne.root.position,t=ot.root.position,n=Ne.root.rotation.y,i=Math.sin(n),a=Math.cos(n),r=(t.x-e.x)*a-(t.z-e.z)*i;Math.abs(r)>.35&&(Ri=Math.sign(r));const o=re.where!=="street",l=M=>{if(o)return re.free(e.x+a*M*.9+i*.2,e.z-i*M*.9+a*.2);const w=e.x+a*M*1.05+i*.9,x=e.z-i*M*1.05+a*.9;return Math.abs(w-ql(x))<6.6&&io.every(([S,C,R])=>Math.hypot(w-S,x-C)>R+.35)};Ne.speed>.2&&!l(Ri)&&l(-Ri)&&(Ri=-Ri);const c=Ne.speed>.2,h=c?.35:.2;let u=e.x+a*Ri*1.05+i*h,d=e.z-i*Ri*1.05+a*h;if(o&&!l(Ri)){const M=Math.sign((t.x-e.x)*i+(t.z-e.z)*a)||1,w=re.free(e.x+i*M*.85,e.z+a*M*.85)?M:-M;u=e.x+i*w*.85,d=e.z+a*w*.85}const f=re.way(t,e,Ur);f&&(u=Ur.x,d=Ur.z);const p=pn.going?pn.goal.x:u,b=pn.going?pn.goal.z:d,g=p-t.x,m=b-t.z,v=Math.hypot(g,m),y=Math.hypot(t.x-e.x,t.z-e.z);Us=f?!0:pn.still?!1:pn.going?v>(Us?.04:.14):Us?v>(c?.12:.3)&&(c||y>1.3):c?v>.45:y>2.1;const _=Us?Math.min(Ne.speed+(v-(pn.going?0:.1))*3,pn.going?3.4:o?2.4+Ne.speed:4.6):0;if(Us){const M=Math.min(Ne.speed*.45,1.2)/(1+v);ot.heading=Math.atan2(g+i*M,m+a*M)}ot.speed+=(Math.max(_,0)-ot.speed)*(1-Math.exp(-(_?7:9)*s)),!Us&&(pn.going||pn.still)?ot.heading=pn.face:!Us&&!c&&km&&(ot.heading=Math.atan2(e.x-t.x+i*.9,e.z-t.z+a*.9)),ot.speed<.01&&(ot.speed=0),zm(ot,s);for(const[M,w]of[[t,e],[e,t]]){const x=M.x-w.x,S=M.z-w.z,C=Math.max(Math.hypot(x,S),.001),R=M===t?.7:.6;if(C<R){const N=(R-C)/C*(1-Math.exp(-25*s));M.x+=x*N,M.z+=S*N,qa(M)}}}const Ur=new A;let Fr=1;function Iw(){const s=re.lead.worldToLocal(Wn.copy(Ne.root.position)),e=-s.z;(Math.abs(e)<1||e>4.5)&&(s.z=-Math.sign(e||1)*(Math.abs(e)<1?1.5:3.9)),Fr=Math.sin(qt.yaw-Math.atan2(re.lead.matrixWorld.elements[8],re.lead.matrixWorld.elements[10]))>0?-1:1,$h.set(Fr*.93,0,Je.clamp(s.z,-4,4)),Zh=Math.abs(s.z)>3.2?-Math.sign(s.z)*.72:Math.abs(s.z)<1.9?Math.sign(s.z)*.72:.72,qs=Math.atan2(-Fr*.8,Zh>0?.6:-.6),re.seated=!0,Ne.sit=ot.sit=1,Ne.speed=ot.speed=0}function Nw(){qs=0,re.seated=!1,Ne.sit=ot.sit=0,qa(Ne.root.position),qa(ot.root.position)}const $h=new A;let Zh=.72;function Uw(s){const e=Math.atan2(re.lead.matrixWorld.elements[8],re.lead.matrixWorld.elements[10]),t=1-Math.exp(-5*s);for(const[n,i]of[[Ne,0],[ot,Zh]]){Wn.set($h.x,0,$h.z+i).applyMatrix4(re.lead.matrixWorld);const a=n.root.position;a.x+=(Wn.x-a.x)*t,a.z+=(Wn.z-a.z)*t,n.heading=e-Fr*Math.PI/2,n.speed=0}}re.moved=s=>{if($e.on){$e.on=!1,$e.speed=0;for(const e of[Ne,ot])e.sit=e.astride=0,e.seat=.47,e.root.rotation.x=e.root.rotation.z=0;$e.root.position.y=Wa?.height($e.root.position.x,$e.root.position.z)??0}qt.yaw=Xt.yaw=s+Math.PI,qt.pitch=Xt.pitch=.1,en.copy(Ne.root.position).setY(Ne.root.position.y+1.56),xs=0,Aa=!0};let qs=null,Yf=!1,Aa=!1,Qh=!1,Vc=0,wa=0,Ti=0,Jf=0,Fs=1;const $f=new A,Zf=new A,eu=new A(1,1.3,3);function Fw(s){Ti+=s,xs+=s;const e=Ne.root.position;if($e.on&&xs>.9&&Math.abs($e.speed)>.5){const c=$e.heading+Math.PI-Xt.yaw+$e.turning*.12;Xt.yaw+=Math.atan2(Math.sin(c),Math.cos(c))*(1-Math.exp(-($e.speed<0?0:2.6)*s)),Xt.pitch+=(.15-Xt.pitch)*(1-Math.exp(-1.5*s))}{const c=re.aboard,h=re.lead.matrixWorld.elements;if(c!==Yf&&(Yf=c,qs=c?0:null),qs!==null){const v=Math.atan2(h[8],h[10])+qs-Xt.yaw,y=Math.atan2(Math.sin(v),Math.cos(v)),_=1-Math.exp(-3*s);Xt.yaw+=y*_,Xt.pitch+=(.03-Xt.pitch)*_,Math.abs(y)<.01&&(qs=null)}qt.yaw+=Math.atan2(Math.sin(Xt.yaw-qt.yaw),Math.cos(Xt.yaw-qt.yaw))*(1-Math.exp(-26*s)),qt.pitch+=(Xt.pitch-qt.pitch)*(1-Math.exp(-26*s));const u=(re.where==="terrace"?5.2:$e.on?5+.03*$e.speed:re.where==="lanes"?4.7:4.4)*qt.dist,d=Math.cos(qt.pitch),f=re.where!=="street";_r.set(e.x,re.height(e.x,e.z)+(re.seated?1.12:$e.on?1.45:re.riding?1.7:1.56),e.z),c&&!re.seated&&(_r.x+=Math.cos(qt.yaw)*.42,_r.z-=Math.sin(qt.yaw)*.42),en.lerp(_r,Aa?1:1-Math.exp(-($e.on?22:16)*s)),yn.set(en.x+Math.sin(qt.yaw)*u*d,Math.max(en.y+Math.sin(qt.pitch)*u+.1,re.height(e.x,e.z)+.3),en.z+Math.cos(qt.yaw)*u*d),re.where==="lanes"&&(yn.y=Math.max(yn.y,re.height(yn.x,yn.z)+($e.on?1.35:.6)));let p=1;const b=yn.x-en.x,g=yn.z-en.z,m=b*b+g*g;for(const[v,y,_]of io){if(_<1||re.where==="terrace"||re.where==="lanes"||f&&(re.riding||_<4))continue;const M=_>3?_*.86:_,w=en.x-v,x=en.z-y,S=w*b+x*g,C=w*w+x*x-M*M,R=S*S-m*C;R>0&&S<0&&(p=Math.min(p,Math.max(C>0?(-S-Math.sqrt(R))/m:.3,.3)))}!f&&en.z<14.5&&yn.z>14.6&&Math.abs(yn.x+1.2)<3.5&&(p=Math.min(p,Math.max((14.6-en.z)/g,.3))),re.outOfStreet&&(p=1),f&&(p=Math.min(p,re.clear(en,yn))),Aa&&(Fs=p,Aa=!1,Ze.position.copy(yn).sub(en).multiplyScalar(Fs).add(en)),Fs+=(p-Fs)*(1-Math.exp(-(p<Fs?16:2.5)*s)),yn.sub(en).multiplyScalar(Fs).add(en),f||(yn.y+=(1-Fs)*.5),Ze.position.lerp(yn,1-Math.exp(-34*s)),Ze.fov+=((re.riding?62:re.where==="terrace"?60:re.where==="lanes"?56:46)+($e.on?11*Math.min(Math.abs($e.speed)/16,1)**1.5:5*Math.min(Ne.speed/3.7,1))-Ze.fov)*(1-Math.exp(-3*s))}Vc=re.riding&&km&&(Qh||re.inHeart&&xs>7&&!fn.size)?1:0;const t=Ot.view;if(t?($f.lerp(t.at,t.cut?1:1-Math.exp(-5*s)),Zf.lerp(t.eye,t.cut?1:1-Math.exp(-5*s)),Ze.position.copy(Zf),t.cut=!1,Ze.fov=t.fov,Ze.lookAt($f),Aa=!0,en.copy(_r)):Vc?(re.outsideShot(Ti,Ze.position,yn),Ze.fov=46,Ze.lookAt(yn),Aa=!0):Ze.lookAt(en),Ze.updateProjectionMatrix(),Ze.updateMatrixWorld(),Ci.focus=t?Ze.position.distanceTo(t.at):Vc?24:Ze.position.distanceTo(Wn.set(e.x,e.y+1.7,e.z)),Ci.dark=re.dark,Ci.shafts=re.mood.shafts,Ci.soft=re.where==="terrace"||re.where==="lanes"?.12:Le?0:.3,Ci.plain=re.where==="terrace"?1:re.where==="lanes"?.75:0,re.where==="lanes"){const c=t?Math.hypot(t.at.x-e.x,t.at.z-e.z)<12?e:t.eye:e;ne.roll.value.set(c.x,t&&c!==e?c.y-3:e.y,1/190)}else ne.roll.value.z=0;if((Jf-=s)<0){Jf=1.6+Math.random()*2.6;const c=Ne.root.rotation.y+(Math.random()-.5)*2.2;eu.set(e.x+Math.sin(c)*5,e.y+.6+Math.random()*2,e.z+Math.cos(c)*5)}const n=Ne.speed<.1&&Math.sin(Ti*.7)>.1;Ne.speed>.1||$e.on&&$e.speed>.5?Ne.look.set(e.x+Math.sin(Ne.heading-$e.turning*.25)*6,e.y+1.8,e.z+Math.cos(Ne.heading-$e.turning*.25)*6):Ne.look.copy(n?Ze.position:eu);const i=ot.root.position,a=Math.hypot(i.x-e.x,i.z-e.z);wa=Ne.speed<.05&&!$e.on?wa+s:0,Ne.fold=wa>2.2&&!pn.busy?1:0,pn.indoors=re.where!=="street";const r=Ne.speed>.1?a>1.9||Math.sin(Ti*.8)>.9:wa>1&&Math.sin(wa*.6-.9)>.45&&!$e.on;r&&Ne.look.set(i.x,i.y+.88,i.z),Ne.mood=r&&Ne.speed<.1?1:0;const o=ot.root.position;if((ot.speed>.1||$e.on)&&Math.sin(Ti*.9)<.75?ot.look.set(o.x+Math.sin(ot.heading)*6,o.y+.98,o.z+Math.cos(ot.heading)*6):Math.sin(Ti*.53+1)>-.45?ot.look.set(e.x,e.y+1.85,e.z):ot.look.copy(ne.heartAt.value),re.riding&&Math.sin(Ti*.53+1)>-.1){const c=re.lead.matrixWorld.elements,h=re.seated?-Fr:Ri||1;ot.look.set(o.x+c[0]*6*h-c[8]*4,o.y+1.5,o.z+c[2]*6*h-c[10]*4)}pn.update(s,wa,Ri,!Ot.busy&&!$e.on),Ot.update(s,ne.time.value);const l=ne.gust.value;Ni.material.uniforms.blow.value+=s*16*l,l>.01&&Ze.position.add(Wn.set(Math.sin(Ti*31)+Math.sin(Ti*47),Math.sin(Ti*39),0).multiplyScalar(.0035*l))}const Qf=(s,e,t)=>{let n=1e9;for(const i of s){const a=(i.p[0]-e.x)**2+(i.p[2]-e.z)**2;a<n&&(n=a,Vs.position.set(i.p[0],i.p[1],i.p[2]),Vs.intensity=i.e*t)}};function kw(){const s=Ne.root.position,e=re.mood;if(re.where!=="street"){const i=re.where==="train",a=ne.beam.value;if(Yt.target.position.set(s.x,s.y+.95,s.z),Yt.position.copy(Yt.target.position).addScaledVector(Wn.copy(ne.toHeart.value).setY(Math.max(ne.toHeart.value.y,.38)).normalize(),12),Yt.color.setRGB(e.key[0],e.key[1],e.key[2]),Yt.intensity=e.power*(i?.75:1)*(.75+.5*e.pulse*Kr(ne.time.value)),fs.target.position.copy(Yt.target.position),fs.position.copy(Ze.position).add(Wn.set(1.6,1.4,0).applyQuaternion(Ze.quaternion)),fs.intensity=(re.outOfStreet?1.2:2)+.6*a.g,wt.environmentIntensity=e.env,i)Wn.set(0,2.72,Je.clamp(re.lead.worldToLocal(Ur.copy(s)).z+.5,-3.6,3.6)).applyMatrix4(re.lead.matrixWorld),Vs.position.copy(Wn),Vs.intensity=7;else if(Vs.position.set(s.x+1.5,s.y+3.4,s.z),Vs.intensity=re.outOfStreet?0:9,re.where==="lanes"){const[,r]=Wa.lightAt(s.x,s.z);Yt.intensity*=Je.clamp(r/.25,.25,1.1),Qf(Wa.lamps,s,.3)}ne.lantern.value.copy(ot.lamp),ne.lanternPower.value=.36+.03*Math.sin(ne.time.value*11);return}Yt.color.setRGB(1,.55,.32);const[t,n]=es.lightAt(s.x,s.z);Yt.target.position.set(s.x,s.y+.95,s.z),Yt.position.copy(Yt.target.position).addScaledVector(Wn.set(-.3,.42,-.95).normalize(),12),Yt.intensity=6*Je.clamp(n/.35,.18,1.15)*(.78+.55*Kr(ne.time.value-Ne.root.position.distanceTo(ne.heartAt.value)/95)),fs.target.position.copy(Yt.target.position),fs.position.copy(Ze.position).add(Wn.set(1.6,1.4,0).applyQuaternion(Ze.quaternion)),fs.intensity=2+.9*t,wt.environmentIntensity=Je.clamp(.75+t*1.1,.8,1.7),Qf(es.lamps,s,.32),ne.lantern.value.copy(ot.lamp),ne.lanternPower.value=.36+.03*Math.sin(ne.time.value*11)+.02*Math.sin(ne.time.value*17)}let Yo=1/60,ep=!1,ks=null;const Jo=[];let Ll=performance.now(),yr=0,Wc=0,qc=Ll;const zw={fps:0,quality:1,calls:0,tris:0};function Om(s){for(let t=Math.max(Math.ceil(s/.034),1),n=s/t,i=0;i<t;i++)ne.time.value+=n,re.update(n,Ow),Lw(n),Ne.update(n,ne.time.value,re.height),ot.update(n,ne.time.value,re.height),Fw(n);const e=re.where==="lanes"?Wa.crowd:hi;hi&&(hi.group.visible=!re.outOfStreet&&re.where!=="terrace"&&re.where!=="lanes"),e?.group.visible&&(e.update(s,Mw()),e.show(Ze,Ot.view?void 0:re.where==="street"||re.where==="lanes"?Ne.root.position:void 0)),kw(),Le&&($o=!$o,Et.shadowMap.autoUpdate=!1,Et.shadowMap.needsUpdate=!$o),Ne.detail(Ze.position.distanceTo(Ne.root.position)),ot.detail(Ze.position.distanceTo(ot.root.position));for(const t of Object.values(Kl))t.who.root.visible&&t.who.detail(Ze.position.distanceTo(t.who.root.position));if(Iu.update(s,Ze),Et.info.reset(),Jh.start(),re.detail(Ze.position),re.outOfStreet){Nu?.detail(Ze.position);const t=tu.filter(n=>re.y>=n.from).pop();t&&(wt.environment=t.map)}else re.where==="terrace"?(ea.detail(Ze.position),ea.update(Ze.position,Ze.getWorldDirection(Wn))):re.where==="lanes"?Wa.detail(Ze.position):re.where!=="street"?es.detail(Ze.position,!1):(!Le||$o)&&Rw();if(ta.update(s,re.where,$e.on?$e.root.position:Ne.root.position,$e.on?$e.heading:Ne.root.rotation.y,qt.yaw,$e.on?$e.speed:Ne.speed,Ot.goal,re.height,!Ot.busy&&re.dark<.5),Ot.busy)Xc=.25;else if(Xc>0&&(Xc-=s)<=0&&re.where==="lanes"&&!fn.size){const t=Ne.root.position,n=ta.route.pts.find(i=>Math.hypot(i.x-t.x,i.z-t.z)>7);n&&(Xt.yaw=qt.yaw=Math.atan2(t.x-n.x,t.z-n.z),Xt.pitch=qt.pitch=.14)}Ci.people=$e.on?[$e.root.position,$e.root.position]:[Ne.root.position,ot.root.position],Ci.girth=$e.on?2.4:.55,Ci.carriage=re.riding?re.lead.matrixWorld:null,Ci.render(Et,wt,Ze),Jh.stop()}let $o=!1,Xc=0;function Ow(s,e){en.applyMatrix4(s),Ze.position.applyMatrix4(s),eu.applyMatrix4(s),qt.yaw+=e,Xt.yaw+=e}let Nu;const Bw={},Kc=(s,e,t,n)=>Bw[s]??=Im(e,t,n),tu=[];re.changed=()=>{const s=re.outOfStreet,e=re.where==="terrace";if(Ni.visible=!s,re.where==="lanes"?(wt.background=Yh?Nm.texture:vw,wt.backgroundRotation.set(0,.45,0),wt.backgroundIntensity=1.25):(wt.background=Lm,wt.backgroundIntensity=1),Ze.far=e?3400:s?900:320,Ze.near=e?.25:.12,e){wt.environment=Kc("terrace",0,2.2,-6);return}if(re.where==="lanes"){wt.environment=Kc("lanes",0,5.5,-60);return}if(s||(wt.environment=Kc("street",0,1.4,-4)),!s||tu.length)return;const t=wt.environmentIntensity;wt.environmentIntensity=.25;for(const[n,i]of[[0,72],[148,176],[208,238],[282,330],[396,498]]){const a=re.track(i);re.breathe(10,i,a),a.y+=3.4,Nu.detail(a),tu.push({from:n,map:Im(a.x,a.y,a.z)})}wt.environmentIntensity=t,re.breathe(10)};Et.info.autoReset=!1;ne.time.value=.3;Ne.update(.016,0,re.height);ot.update(.016,0,re.height);ea=bw;Du();wt.add(ea.group);re.addCity(ea);wt.environmentIntensity=.5;re.stand("terrace");const Ot=new uw(Ne,ot,pn,Kl,Iu,re,$e);wt.add(Ot.group,...Object.values(Kl).map(s=>s.who.root));await Et.compileAsync(wt,Ze).catch(()=>{});Ew();Om(.016);Et.setAnimationLoop(()=>{const s=performance.now(),e=Math.min((s-Ll)/1e3,.25);Ll=s,Ws&&(Ws=ll=!1,Um()),ll&&(ll=!1,Du()),Fm&&Om(e),Jo.length<60&&(Jo.push(e),Jo.length===60&&Jo.slice(20).sort((t,n)=>t-n)[20]>.045&&vy()),Yo+=(e-Yo)*.03,ks&&--ks.wait===0&&(Yo>ks.pace*.93&&(Ea=ks.quality,ep=!0,Ws=!0),ks=null,yr=0),yr=e>.0215?yr+1:Math.max(yr-.5,0),!Jh.on&&yr>90&&Ea>.7&&!ks&&!ep&&(ks={pace:Yo,quality:Ea,wait:120},Ea-=.15,Ws=!0),++Wc&&s-qc>1e3&&(Object.assign(zw,{fps:Math.round(Wc*1e3/(s-qc)),quality:Ea,calls:Et.info.render.calls,tris:Et.info.render.triangles}),Wc=0,qc=s)});const cl=new URLSearchParams(location.search).get("at"),Uu=async s=>{wt.add(s),await Et.compileAsync(s,Ze,wt).catch(()=>{})},jc=async()=>{const s=await VM(()=>Ne.root.position);s.group.visible=!1,await xw,await Uu(s.group),Wa=s,ta.know("lanes",()=>s.ground),ta.prepare("lanes"),Ot.setLanes(s)},Yc=async()=>{const s=await iM();s.group.visible=!1,Object.assign(es,{detail:s.detail,lamps:s.lamps,height:s.height,lightAt:s.lightAt}),await Uu(s.group),s.group.visible=!0,hi=await bm(RM(io,s.height,s.lightAt)),hi.group.visible=!1,wt.add(hi.group),es.group.add(s.group),re.ready=!0},Jc=async()=>{const s=await rM();Nu=s,await Uu(s.group),s.group.visible=!1,re.add(s)};cl?(cl==="street"?(await Yc(),jc().then(Jc)):(await jc(),Yc().then(Jc)),Ot.skip(),re.stand(cl)):jc().then(Yc).then(Jc);const hl=document.getElementById("veil");if(!cl){Cl.ready();const s="Press any key",e=22,t=At(s.toUpperCase(),e),{c:n,x:i}=Pn(t+10,34);yt(i,s.toUpperCase(),5,5,e,"#f3d3b8",15,.6),n.style.animation="slip-in .6s",hl.append(n),hl.classList.add("ready"),hl.setAttribute("aria-label",s),await new Promise(a=>{const r=o=>{o instanceof KeyboardEvent&&(o.ctrlKey||o.metaKey||o.altKey)||(removeEventListener("keydown",r,!0),removeEventListener("pointerdown",r,!0),o.stopImmediatePropagation(),o.preventDefault(),Cl.wake(),a())};addEventListener("keydown",r,!0),addEventListener("pointerdown",r,!0)})}Fm=!0;Ll=performance.now();hl.classList.add("up");document.documentElement.dataset.look=Le?"fast":"full";
