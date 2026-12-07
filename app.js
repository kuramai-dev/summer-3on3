"use strict";(()=>{var ds={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cu=0,uh=1,Iu=2;var Us=1,Uu=2,Mr=3,fs=0,hn=1,dn=2,Ds=0,Sr=1,fh=2,ph=3,mh=4,Du=5;var Ls=100,Lu=101,Fu=102,Nu=103,Hu=104,Bu=200,ku=201,Ou=202,Vu=203,gh=204,xh=205,zu=206,Gu=207,Wu=208,Xu=209,$u=210,Yu=211,Qu=212,Ju=213,qu=214,Ho=0,Bo=1,ko=2,ar=3,Oo=4,Vo=5,zo=6,Go=7,bh=0,Zu=1,ju=2,Mi=0,yh=1,_h=2,vh=3,Mh=4,Sh=5,Eh=6,Th=7;var wh=300,Fs=301,Er=302,gc=303,xc=304,or=1e3,yi=1001,Wo=1002,rn=1003,Ku=1004;var Na=1005;var an=1006,bc=1007;var ki=1008;var Fn=1009,Ah=1010,Rh=1011,Tr=1012,yc=1013,Gn=1014,ei=1015,Wn=1016,_c=1017,vc=1018,Ns=1020,Ph=35902,Ch=35899,Ih=1021,Uh=1022,ui=1023,Hi=1026,Oi=1027,Mc=1028,Sc=1029,ps=1030,Ec=1031;var Tc=1033,Ha=33776,Ba=33777,ka=33778,Oa=33779,wc=35840,Ac=35841,Rc=35842,Pc=35843,Cc=36196,Ic=37492,Uc=37496,Dc=37488,Lc=37489,Va=37490,Fc=37491,Nc=37808,Hc=37809,Bc=37810,kc=37811,Oc=37812,Vc=37813,zc=37814,Gc=37815,Wc=37816,Xc=37817,$c=37818,Yc=37819,Qc=37820,Jc=37821,qc=36492,Zc=36494,jc=36495,Kc=36283,el=36284,za=36285,tl=36286;var na=2300,Xo=2301,Fo=2302,th=2303,nh=2400,ih=2401,sh=2402;var ef=3200;var nl=0,tf=1,Vi="",wn="srgb",ia="srgb-linear",sa="linear",wt="srgb";var No=7680;var nf=519,sf=512,rf=513,af=514,Dh=515,of=516,cf=517,Lh=518,Fh=519,lf=35044;var Nh="300 es",jn=2e3,cr=2001;function Bm(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function km(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ra(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hf(){let s=ra("canvas");return s.style.display="block",s}var qd={},lr=null;function Hh(...s){let e="THREE."+s.shift();lr?lr("log",e,...s):console.log(e,...s)}function df(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Je(...s){s=df(s);let e="THREE."+s.shift();if(lr)lr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function je(...s){s=df(s);let e="THREE."+s.shift();if(lr)lr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Zr(...s){let e=s.join(" ");e in qd||(qd[e]=!0,Je(...s))}function uf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ff={[Ho]:Ho,[ko]:zo,[Oo]:Oo,[ar]:Vo,[Bo]:Bo,[zo]:ko,[Go]:Go,[Vo]:ar},hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zd=1234567,jr=Math.PI/180,hr=180/Math.PI;function Hs(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ht(s,e,t){return Math.max(e,Math.min(t,s))}function Bh(s,e){return(s%e+e)%e}function Om(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Vm(s,e,t){return s!==e?(t-s)/(e-s):0}function Kr(s,e,t){return(1-t)*s+t*e}function zm(s,e,t,n){return Kr(s,e,1-Math.exp(-t*n))}function Gm(s,e=1){return e-Math.abs(Bh(s,e*2)-e)}function Wm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Xm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function $m(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ym(s,e){return s+Math.random()*(e-s)}function Qm(s){return s*(.5-Math.random())}function Jm(s){s!==void 0&&(Zd=s);let e=Zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qm(s){return s*jr}function Zm(s){return s*hr}function jm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Km(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function kh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function e0(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*p,c*d,o*l);break;case"YXY":s.set(c*d,o*h,c*p,o*l);break;case"ZYZ":s.set(c*p,c*d,o*h,o*l);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Oh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pf(s,e){if(e.constructor===Float32Array)return s;let t=Oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function mf(s,e){if(e.constructor===Float32Array)return s;let t=Oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var il={DEG2RAD:jr,RAD2DEG:hr,generateUUID:Hs,clamp:ht,euclideanModulo:Bh,mapLinear:Om,inverseLerp:Vm,lerp:Kr,damp:zm,pingpong:Gm,smoothstep:Wm,smootherstep:Xm,randInt:$m,randFloat:Ym,randFloatSpread:Qm,seededRandom:Jm,degToRad:qm,radToDeg:Zm,isPowerOfTwo:jm,ceilPowerOfTwo:Km,floorPowerOfTwo:kh,setQuaternionFromProperEuler:e0,normalize:mf,denormalize:pf},ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],p=r[a+2],b=r[a+3];if(u!==b||c!==f||l!==d||h!==p){let g=c*f+l*d+h*p+u*b;g<0&&(f=-f,d=-d,p=-p,b=-b,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),_=Math.sin(y);m=Math.sin(m*y)/_,o=Math.sin(o*y)/_,c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+b*o}else{c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+b*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-o*d,e[t+2]=l*p+h*d+o*f-c*u,e[t+3]=h*p-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),f=c(n/2),d=c(i/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new T,jd=new bt,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],b=i[0],g=i[3],m=i[6],y=i[1],_=i[4],v=i[7],w=i[2],S=i[5],x=i[8];return r[0]=a*b+o*y+c*w,r[3]=a*g+o*_+c*S,r[6]=a*m+o*v+c*x,r[1]=l*b+h*y+u*w,r[4]=l*g+h*_+u*S,r[7]=l*m+h*v+u*x,r[2]=f*b+d*y+p*w,r[5]=f*g+d*_+p*S,r[8]=f*m+d*v+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=u*b,e[1]=(i*l-h*n)*b,e[2]=(o*n-i*a)*b,e[3]=f*b,e[4]=(h*t-i*c)*b,e[5]=(i*r-o*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return Zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return Zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new it,Kd=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t0(){let s={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?sa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ia]:{primaries:e,whitePoint:n,transfer:sa,toXYZ:Kd,fromXYZ:eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Kd,fromXYZ:eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),s}var xt=t0();function Ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xs,$o=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=ra("canvas")),Xs.width=e.width,Xs.height=e.height;let i=Xs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ni(t[n]/255)*255):t[n]=Ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},n0=0,dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ll(i[a].image)):r.push(Ll(i[a]))}else r=Ll(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ll(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?$o.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var i0=0,Fl=new T,Pn=class s extends hi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=yi,i=yi,r=an,a=ki,o=ui,c=Fn,l=s.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Hs(),this.name="",this.source=new dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case Wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case Wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=wh;Pn.DEFAULT_ANISOTROPY=1;var Bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],b=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(d+1)/2,w=(m+1)/2,S=(h+f)/4,x=(u+b)/4,M=(p+g)/4;return _>v&&_>w?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=x/n):v>w?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=S/i,r=M/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=x/r,i=M/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-b)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new dr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends Pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends Pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,c,l,h,u,f,d,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,f,d,p,b,g)}set(e,t,n,i,r,a,o,c,l,h,u,f,d,p,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),a=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-b*l,t[9]=-o*c,t[2]=b-f*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,p=l*h,b=l*u;t[0]=f+b*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=b+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,p=l*h,b=l*u;t[0]=f-b*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=b-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,b=o*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+b,t[1]=c*u,t[5]=b*l+f,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,p=o*c,b=o*l;t[0]=c*h,t[4]=b-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-b*u}else if(e.order==="XZY"){let f=a*c,d=a*l,p=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+b,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,r0)}lookAt(e,t,n){let i=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Zi.crossVectors(n,kn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Zi.crossVectors(n,kn)),Zi.normalize(),uo.crossVectors(kn,Zi),i[0]=Zi.x,i[4]=uo.x,i[8]=kn.x,i[1]=Zi.y,i[5]=uo.y,i[9]=kn.y,i[2]=Zi.z,i[6]=uo.z,i[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],b=n[6],g=n[10],m=n[14],y=n[3],_=n[7],v=n[11],w=n[15],S=i[0],x=i[4],M=i[8],D=i[12],P=i[1],I=i[5],F=i[9],B=i[13],U=i[2],H=i[6],W=i[10],E=i[14],X=i[3],O=i[7],$=i[11],K=i[15];return r[0]=a*S+o*P+c*U+l*X,r[4]=a*x+o*I+c*H+l*O,r[8]=a*M+o*F+c*W+l*$,r[12]=a*D+o*B+c*E+l*K,r[1]=h*S+u*P+f*U+d*X,r[5]=h*x+u*I+f*H+d*O,r[9]=h*M+u*F+f*W+d*$,r[13]=h*D+u*B+f*E+d*K,r[2]=p*S+b*P+g*U+m*X,r[6]=p*x+b*I+g*H+m*O,r[10]=p*M+b*F+g*W+m*$,r[14]=p*D+b*B+g*E+m*K,r[3]=y*S+_*P+v*U+w*X,r[7]=y*x+_*I+v*H+w*O,r[11]=y*M+_*F+v*W+w*$,r[15]=y*D+_*B+v*E+w*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],b=e[7],g=e[11],m=e[15],y=c*d-l*f,_=o*d-l*u,v=o*f-c*u,w=a*d-l*h,S=a*f-c*h,x=a*u-o*h;return t*(b*y-g*_+m*v)-n*(p*y-g*w+m*S)+i*(p*_-b*w+m*x)-r*(p*v-b*S+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+i*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],b=e[13],g=e[14],m=e[15],y=t*o-n*a,_=t*c-i*a,v=t*l-r*a,w=n*c-i*o,S=n*l-r*o,x=i*l-r*c,M=h*b-u*p,D=h*g-f*p,P=h*m-d*p,I=u*g-f*b,F=u*m-d*b,B=f*m-d*g,U=y*B-_*F+v*I+w*P-S*D+x*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/U;return e[0]=(o*B-c*F+l*I)*H,e[1]=(i*F-n*B-r*I)*H,e[2]=(b*x-g*S+m*w)*H,e[3]=(f*S-u*x-d*w)*H,e[4]=(c*P-a*B-l*D)*H,e[5]=(t*B-i*P+r*D)*H,e[6]=(g*v-p*x-m*_)*H,e[7]=(h*x-f*v+d*_)*H,e[8]=(a*F-o*P+l*M)*H,e[9]=(n*P-t*F-r*M)*H,e[10]=(p*S-b*v+m*y)*H,e[11]=(u*v-h*S-d*y)*H,e[12]=(o*D-a*I-c*M)*H,e[13]=(t*I-n*D+i*M)*H,e[14]=(b*_-p*w-g*y)*H,e[15]=(h*w-u*_+f*y)*H,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,b=a*h,g=a*u,m=o*u,y=c*l,_=c*h,v=c*u,w=n.x,S=n.y,x=n.z;return i[0]=(1-(b+m))*w,i[1]=(d+v)*w,i[2]=(p-_)*w,i[3]=0,i[4]=(d-v)*S,i[5]=(1-(f+m))*S,i[6]=(g+y)*S,i[7]=0,i[8]=(p+_)*x,i[9]=(g-y)*x,i[10]=(1-(f+b))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=$s.set(i[0],i[1],i[2]).length(),o=$s.set(i[4],i[5],i[6]).length(),c=$s.set(i[8],i[9],i[10]).length();r<0&&(a=-a),oi.copy(this);let l=1/a,h=1/o,u=1/c;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,t.setFromRotationMatrix(oi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=jn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,b;if(c)p=r/(a-r),b=a*r/(a-r);else if(o===jn)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===cr)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=jn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,b;if(c)p=1/(a-r),b=a/(a-r);else if(o===jn)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===cr)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new T,oi=new ot,s0=new T(0,0,0),r0=new T(1,1,1),Zi=new T,uo=new T,kn=new T,tu=new ot,nu=new bt,yn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nu.setFromEuler(this),this.setFromQuaternion(nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},a0=0,iu=new T,Ys=new bt,Ii=new ot,fo=new T,Wr=new T,o0=new T,c0=new bt,su=new T(1,0,0),ru=new T(0,1,0),au=new T(0,0,1),ou={type:"added"},l0={type:"removed"},Qs={type:"childadded",child:null},Nl={type:"childremoved",child:null},_n=class s extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new T,t=new yn,n=new bt,i=new T(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ot},normalMatrix:{value:new it}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(su,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(au,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(su,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fo.copy(e):fo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Wr,fo,this.up):Ii.lookAt(fo,Wr,this.up),this.quaternion.setFromRotationMatrix(Ii),i&&(Ii.extractRotation(i.matrixWorld),Ys.setFromRotationMatrix(Ii),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ou),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l0),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ou),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,o0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,c0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_n.DEFAULT_UP=new T(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ft=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(l,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},po={h:0,s:0,l:0};function Hl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=xt.workingColorSpace){if(e=Bh(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Hl(a,r,e+1/3),this.g=Hl(a,r,e),this.b=Hl(a,r,e-1/3)}return xt.colorSpaceToWorking(this,i),this}setStyle(e,t=wn){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let n=gf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return xt.workingToColorSpace(xn.copy(this),e),Math.round(ht(xn.r*255,0,255))*65536+Math.round(ht(xn.g*255,0,255))*256+Math.round(ht(xn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(xn.copy(this),t);let n=xn.r,i=xn.g,r=xn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=wn){xt.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,i=xn.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(po);let n=Kr(ji.h,po.h,t),i=Kr(ji.s,po.s,t),r=Kr(ji.l,po.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Ke;Ke.NAMES=gf;var oa=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},As=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ci=new T,Ui=new T,Bl=new T,Di=new T,Js=new T,qs=new T,cu=new T,kl=new T,Ol=new T,Vl=new T,zl=new Bt,Gl=new Bt,Wl=new Bt,ns=class s{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ci.subVectors(e,t),i.cross(ci);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ci.subVectors(i,t),Ui.subVectors(n,t),Bl.subVectors(e,t);let a=ci.dot(ci),o=ci.dot(Ui),c=ci.dot(Bl),l=Ui.dot(Ui),h=Ui.dot(Bl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(a,Di.y),c.addScaledVector(o,Di.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return zl.setScalar(0),Gl.setScalar(0),Wl.setScalar(0),zl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,n),Wl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(zl,r.x),a.addScaledVector(Gl,r.y),a.addScaledVector(Wl,r.z),a}static isFrontFacing(e,t,n,i){return ci.subVectors(n,t),Ui.subVectors(e,t),ci.cross(Ui).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ci.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Js.subVectors(i,n),qs.subVectors(r,n),kl.subVectors(e,n);let c=Js.dot(kl),l=qs.dot(kl);if(c<=0&&l<=0)return t.copy(n);Ol.subVectors(e,i);let h=Js.dot(Ol),u=qs.dot(Ol);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Js,a);Vl.subVectors(e,r);let d=Js.dot(Vl),p=qs.dot(Vl);if(p>=0&&d<=p)return t.copy(r);let b=d*l-c*p;if(b<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(qs,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return cu.subVectors(r,i),o=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(cu,o);let m=1/(g+b+f);return a=b*m,o=f*m,t.copy(n).addScaledVector(Js,a).addScaledVector(qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vi=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),go.subVectors(this.max,Xr),Zs.subVectors(e.a,Xr),js.subVectors(e.b,Xr),Ks.subVectors(e.c,Xr),Ki.subVectors(js,Zs),es.subVectors(Ks,js),Ss.subVectors(Zs,Ks);let t=[0,-Ki.z,Ki.y,0,-es.z,es.y,0,-Ss.z,Ss.y,Ki.z,0,-Ki.x,es.z,0,-es.x,Ss.z,0,-Ss.x,-Ki.y,Ki.x,0,-es.y,es.x,0,-Ss.y,Ss.x,0];return!Xl(t,Zs,js,Ks,go)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,Zs,js,Ks,go))?!1:(xo.crossVectors(Ki,es),t=[xo.x,xo.y,xo.z],Xl(t,Zs,js,Ks,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new T,new T,new T,new T,new T,new T,new T,new T],li=new T,mo=new vi,Zs=new T,js=new T,Ks=new T,Ki=new T,es=new T,Ss=new T,Xr=new T,go=new T,xo=new T,Es=new T;function Xl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Es.fromArray(s,r);let o=i.x*Math.abs(Es.x)+i.y*Math.abs(Es.y)+i.z*Math.abs(Es.z),c=e.dot(Es),l=t.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var $t=new T,bo=new ce,d0=0,Rn=class extends hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lf,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?Oh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):mf(e,this.array)}};var ca=class extends Rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends Rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends Rn{constructor(e,t,n){super(new Float32Array(e),t,n)}},u0=new vi,$r=new T,$l=new T,is=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):u0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector($r,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add($l)),this.expandByPoint($r.copy(e.center).sub($l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},f0=0,Zn=new ot,Yl=new _n,er=new T,On=new vi,Yr=new vi,sn=new T,Gt=class s extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bm(e)?la:ca)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(On.min,Yr.min),On.expandByPoint(sn),sn.addVectors(On.max,Yr.max),On.expandByPoint(sn)):(On.expandByPoint(Yr.min),On.expandByPoint(Yr.max))}On.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)sn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)sn.fromBufferAttribute(o,l),c&&(er.fromBufferAttribute(e,l),sn.add(er)),i=Math.max(i,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new T,c[D]=new T;let h=new T,u=new T,f=new T,d=new ce,p=new ce,b=new ce,g=new T,m=new T;function y(D,P,I){l[D]=l[P]=l[I]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,P),b.fromBufferAttribute(r,I),u.sub(h),f.sub(h),p.sub(d),b.sub(d);let F=1/(p.x*b.y-b.x*p.y);isFinite(F)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(f,-p.y).multiplyScalar(F),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(F),o[D].add(g),o[P].add(g),o[I].add(g),c[D].add(m),c[P].add(m),c[I].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,P=_.length;D<P;++D){let I=_[D],F=I.start,B=I.count;for(let U=F,H=F+B;U<H;U+=3)y(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new T,w=new T,S=new T,x=new T;function M(D){S.fromBufferAttribute(i,D),x.copy(S);let P=o[D];v.copy(P),v.sub(S.multiplyScalar(S.dot(P))).normalize(),w.crossVectors(x,P);let F=w.dot(c[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,F)}for(let D=0,P=n.count;D<P;++D)l[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new T,r=new T,a=new T,o=new T,c=new T,l=new T,h=new T,u=new T;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),b=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?d=c[b]*o.data.stride+o.offset:d=c[b]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Rn(f,h,u)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ql=new T,p0=new T,m0=new it,An=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ql.subVectors(n,t).cross(p0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Ql),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||m0.getNormalMatrix(e),i=this.coplanarPoint(Ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},g0=0,ss=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Sr,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=xh,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new An().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fi=new T,Jl=new T,yo=new T,_o=new T,Rs=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Jl.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),_o.copy(this.origin).sub(Jl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(yo),o=_o.dot(this.direction),c=-_o.dot(yo),l=_o.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let b=1/h;u*=b,f*=b,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Jl).addScaledVector(yo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),i=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=n.x-a.x,y=n.y-a.y,_=n.z-a.z,v=Math.abs(c),w=Math.abs(l),S=Math.abs(h),x,M,D,P,I,F,B,U,H,W,E,X;if(v>=w&&v>=S?(D=c,F=u,H=p,X=m,c>=0?(x=l,M=h,P=f,I=d,B=b,U=g,W=y,E=_):(x=h,M=l,P=d,I=f,B=g,U=b,W=_,E=y)):w>=S?(D=l,F=f,H=b,X=y,l>=0?(x=h,M=c,P=d,I=u,B=g,U=p,W=_,E=m):(x=c,M=h,P=u,I=d,B=p,U=g,W=m,E=_)):(D=h,F=d,H=g,X=_,h>=0?(x=c,M=l,P=u,I=f,B=p,U=b,W=m,E=y):(x=l,M=c,P=f,I=u,B=b,U=p,W=y,E=m)),D===0)return null;let O=x/D,$=M/D,K=1/D,ge=P-O*F,Re=I-$*F,V=B-O*H,ne=U-$*H,de=W-O*X,ye=E-$*X,be=de*ne-ye*V,De=ge*ye-Re*de,_t=V*Re-ne*ge;if(i){if(be<0||De<0||_t<0)return null}else if((be<0||De<0||_t<0)&&(be>0||De>0||_t>0))return null;let Ie=be+De+_t;if(Ie===0)return null;let tt=K*(be*F+De*H+_t*X);return(Ie>0?tt<0:tt>0)?null:this.at(tt/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pr=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lu=new ot,Ts=new Rs,vo=new is,hu=new T,Mo=new T,So=new T,Eo=new T,ql=new T,To=new T,du=new T,wo=new T,He=class extends _n{constructor(e=new Gt,t=new pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){To.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(ql.fromBufferAttribute(u,e),a?To.addScaledVector(ql,h):To.addScaledVector(ql.sub(t),h))}t.add(To)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(vo.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(vo,hu)===null||Ts.origin.distanceToSquared(hu)>(e.far-e.near)**2))&&(lu.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(lu),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=f.length;p<b;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,w=_;v<w;v+=3){let S=o.getX(v),x=o.getX(v+1),M=o.getX(v+2);i=Ao(this,m,e,n,l,h,u,S,x,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let g=p,m=b;g<m;g+=3){let y=o.getX(g),_=o.getX(g+1),v=o.getX(g+2);i=Ao(this,a,e,n,l,h,u,y,_,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,b=f.length;p<b;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,w=_;v<w;v+=3){let S=v,x=v+1,M=v+2;i=Ao(this,m,e,n,l,h,u,S,x,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let g=p,m=b;g<m;g+=3){let y=g,_=g+1,v=g+2;i=Ao(this,a,e,n,l,h,u,y,_,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function x0(s,e,t,n,i,r,a,o){let c;if(e.side===hn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===fs,o),c===null)return null;wo.copy(o),wo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(wo);return l<t.near||l>t.far?null:{distance:l,point:wo.clone(),object:s}}function Ao(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Mo),s.getVertexPosition(c,So),s.getVertexPosition(l,Eo);let h=x0(s,e,t,n,Mo,So,Eo,du);if(h){let u=new T;ns.getBarycoord(du,Mo,So,Eo,u),i&&(h.uv=ns.getInterpolatedAttribute(i,o,c,l,u,new ce)),r&&(h.uv1=ns.getInterpolatedAttribute(r,o,c,l,u,new ce)),a&&(h.normal=ns.getInterpolatedAttribute(a,o,c,l,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new T,materialIndex:0};ns.getNormal(Mo,So,Eo,f.normal),h.face=f,h.barycoord=u}return h}var ha=class extends Pn{constructor(e=null,t=1,n=1,i,r,a,o,c,l=rn,h=rn,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mr=class extends Rn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new ot,uu=new ot,Ro=[],fu=new vi,b0=new ot,Qr=new He,Jr=new is,Bi=class extends He{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,b0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),fu.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(fu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Jr.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,tr),uu.multiplyMatrices(n,tr),Qr.matrixWorld=uu,Qr.raycast(e,Ro);for(let a=0,o=Ro.length;a<o;a++){let c=Ro[a];c.instanceId=r,c.object=this,t.push(c)}Ro.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ha(new Float32Array(i*this.count),i,this.count,Mc,ei));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ws=new is,y0=new ce(.5,.5),Po=new T,rs=class{constructor(e=new An,t=new An,n=new An,i=new An,r=new An,a=new An){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],b=r[9],g=r[10],m=r[11],y=r[12],_=r[13],v=r[14],w=r[15];if(i[0].setComponents(l-a,d-h,m-p,w-y).normalize(),i[1].setComponents(l+a,d+h,m+p,w+y).normalize(),i[2].setComponents(l+o,d+u,m+b,w+_).normalize(),i[3].setComponents(l-o,d-u,m-b,w-_).normalize(),n)i[4].setComponents(c,f,g,v).normalize(),i[5].setComponents(l-c,d-f,m-g,w-v).normalize();else if(i[4].setComponents(l-c,d-f,m-g,w-v).normalize(),t===jn)i[5].setComponents(l+c,d+f,m+g,w+v).normalize();else if(t===cr)i[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=y0.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Po.x=i.normal.x>0?e.max.x:e.min.x,Po.y=i.normal.y>0?e.max.y:e.min.y,Po.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pu=new ot,Jo=class s{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new rs),n[i].setFromProjectionMatrix(pu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new rs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var da=class extends Pn{constructor(e=[],t=Fs,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ua=class extends Pn{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends Pn{constructor(e,t,n=Gn,i,r,a,o=rn,c=rn,l,h=Hi,u=1){if(h!==Hi&&h!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fa=class extends di{constructor(e,t=Gn,n=Fs,i,r,a=rn,o=rn,c,l=Hi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pa=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ct=class s extends Gt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function p(b,g,m,y,_,v,w,S,x,M,D){let P=v/x,I=w/M,F=v/2,B=w/2,U=S/2,H=x+1,W=M+1,E=0,X=0,O=new T;for(let $=0;$<W;$++){let K=$*I-B;for(let ge=0;ge<H;ge++){let Re=ge*P-F;O[b]=Re*y,O[g]=K*_,O[m]=U,l.push(O.x,O.y,O.z),O[b]=0,O[g]=0,O[m]=S>0?1:-1,h.push(O.x,O.y,O.z),u.push(ge/x),u.push(1-$/M),E+=1}}for(let $=0;$<M;$++)for(let K=0;K<x;K++){let ge=f+K+H*$,Re=f+K+H*($+1),V=f+(K+1)+H*($+1),ne=f+(K+1)+H*$;c.push(ge,Re,ne),c.push(Re,V,ne),X+=6}o.addGroup(d,X,D),d+=X,f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ma=class s extends Gt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new T,h=new ce;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jt=class s extends Gt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,b=[],g=n/2,m=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function y(){let v=new T,w=new T,S=0,x=(t-e)/n;for(let M=0;M<=r;M++){let D=[],P=M/r,I=P*(t-e)+e;for(let F=0;F<=i;F++){let B=F/i,U=B*c+o,H=Math.sin(U),W=Math.cos(U);w.x=I*H,w.y=-P*n+g,w.z=I*W,u.push(w.x,w.y,w.z),v.set(H,x,W).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-P),D.push(p++)}b.push(D)}for(let M=0;M<i;M++)for(let D=0;D<r;D++){let P=b[D][M],I=b[D+1][M],F=b[D+1][M+1],B=b[D][M+1];(e>0||D!==0)&&(h.push(P,I,B),S+=3),(t>0||D!==r-1)&&(h.push(I,F,B),S+=3)}l.addGroup(m,S,0),m+=S}function _(v){let w=p,S=new ce,x=new T,M=0,D=v===!0?e:t,P=v===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*P,0),f.push(0,P,0),d.push(.5,.5),p++;let I=p;for(let F=0;F<=i;F++){let U=F/i*c+o,H=Math.cos(U),W=Math.sin(U);x.x=D*W,x.y=g*P,x.z=D*H,u.push(x.x,x.y,x.z),f.push(0,P,0),S.x=H*.5+.5,S.y=W*.5*P+.5,d.push(S.x,S.y),p++}for(let F=0;F<i;F++){let B=w+F,U=I+F;v===!0?h.push(U,U+1,B):h.push(U+1,U,B),M+=3}l.addGroup(m,M,v===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ga=class s extends Jt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qo=class s extends Gt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new T,v=new T,w=new T;for(let S=0;S<t.length;S+=3)d(t[S+0],_),d(t[S+1],v),d(t[S+2],w),c(_,v,w,y)}function c(y,_,v,w){let S=w+1,x=[];for(let M=0;M<=S;M++){x[M]=[];let D=y.clone().lerp(v,M/S),P=_.clone().lerp(v,M/S),I=S-M;for(let F=0;F<=I;F++)F===0&&M===S?x[M][F]=D:x[M][F]=D.clone().lerp(P,F/I)}for(let M=0;M<S;M++)for(let D=0;D<2*(S-M)-1;D++){let P=Math.floor(D/2);D%2===0?(f(x[M][P+1]),f(x[M+1][P]),f(x[M][P])):(f(x[M][P+1]),f(x[M+1][P+1]),f(x[M+1][P]))}}function l(y){let _=new T;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new T;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;a.push(v,1-w)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let _=a[y+0],v=a[y+2],w=a[y+4],S=Math.max(_,v,w),x=Math.min(_,v,w);S>.9&&x<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function p(){let y=new T,_=new T,v=new T,w=new T,S=new ce,x=new ce,M=new ce;for(let D=0,P=0;D<r.length;D+=9,P+=6){y.set(r[D+0],r[D+1],r[D+2]),_.set(r[D+3],r[D+4],r[D+5]),v.set(r[D+6],r[D+7],r[D+8]),S.set(a[P+0],a[P+1]),x.set(a[P+2],a[P+3]),M.set(a[P+4],a[P+5]),w.copy(y).add(_).add(v).divideScalar(3);let I=g(w);b(S,P+0,y,I),b(x,P+2,_,I),b(M,P+4,v,I)}}function b(y,_,v,w){w<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new ce:new T);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new T,i=[],r=[],a=[],o=new T,c=new ot;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new T)}r[0]=new T,a[0]=new T;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ht(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(ht(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends Vn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ce){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zo=class extends gr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vh(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var mu=new T,gu=new T,Zl=new Vh,jl=new Vh,Kl=new Vh,xr=class extends Vn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new T){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(gu.subVectors(i[0],i[1]).add(i[0]),l=gu);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(mu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=mu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),b=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),Zl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,b,g),jl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,b,g),Kl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,b,g)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),jl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Kl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Zl.calc(c),jl.calc(c),Kl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new T().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xu(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function _0(s,e){let t=1-s;return t*t*e}function v0(s,e){return 2*(1-s)*s*e}function M0(s,e){return s*s*e}function ea(s,e,t,n){return _0(s,e)+v0(s,t)+M0(s,n)}function S0(s,e){let t=1-s;return t*t*t*e}function E0(s,e){let t=1-s;return 3*t*t*s*e}function T0(s,e){return 3*(1-s)*s*s*e}function w0(s,e){return s*s*s*e}function ta(s,e,t,n,i){return S0(s,e)+E0(s,t)+T0(s,n)+w0(s,i)}var xa=class extends Vn{constructor(e=new ce,t=new ce,n=new ce,i=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(e,i.x,r.x,a.x,o.x),ta(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends Vn{constructor(e=new T,t=new T,n=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new T){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(e,i.x,r.x,a.x,o.x),ta(e,i.y,r.y,a.y,o.y),ta(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends Vn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Vn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Vn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ea(e,i.x,r.x,a.x),ea(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Vn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ea(e,i.x,r.x,a.x),ea(e,i.y,r.y,a.y),ea(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(xu(o,c.x,l.x,h.x,u.x),xu(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ce().fromArray(i))}return this}},ec=Object.freeze({__proto__:null,ArcCurve:Zo,CatmullRomCurve3:xr,CubicBezierCurve:xa,CubicBezierCurve3:jo,EllipseCurve:gr,LineCurve:ba,LineCurve3:Ko,QuadraticBezierCurve:ya,QuadraticBezierCurve3:_a,SplineCurve:va}),tc=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ec[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ec[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ma=class extends tc{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ba(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ya(this.currentPoint.clone(),new ce(e,t),new ce(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new xa(this.currentPoint.clone(),new ce(e,t),new ce(n,i),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new va(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new gr(e,t,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ps=class extends Ma{constructor(e){super(e),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ma().fromJSON(i))}return this}};function A0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=xf(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=U0(s,e,r,t)),s.length>80*t){o=s[0],c=s[1];let h=o,u=c;for(let f=t;f<i;f+=t){let d=s[f],p=s[f+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Sa(r,a,t,o,c,l,0),a}function xf(s,e,t,n,i){let r;if(i===G0(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=bu(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=bu(a/n|0,s[a],s[a+1],r);return r&&br(r,r.next)&&(Ta(r),r=r.next),r}function Cs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(br(t,t.next)||zt(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sa(s,e,t,n,i,r,a){if(!s)return;!a&&r&&H0(s,n,i,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?P0(s,n,i,r):R0(s)){e.push(c.i,s.i,l.i),Ta(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=C0(Cs(s),e),Sa(s,e,t,n,i,r,2)):a===2&&I0(s,e,t,n,i,r):Sa(Cs(s),e,t,n,i,r,1);break}}}function R0(s){let e=s.prev,t=s,n=s.next;if(zt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,r,a),u=Math.min(o,c,l),f=Math.max(i,r,a),d=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&qr(i,o,r,c,a,l,p.x,p.y)&&zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function P0(s,e,t,n){let i=s.prev,r=s,a=s.next;if(zt(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,c,l),p=Math.min(h,u,f),b=Math.max(o,c,l),g=Math.max(h,u,f),m=rh(d,p,e,t,n),y=rh(b,g,e,t,n),_=s.prevZ,v=s.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=d&&_.x<=b&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&qr(o,h,c,u,l,f,_.x,_.y)&&zt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=b&&v.y>=p&&v.y<=g&&v!==i&&v!==a&&qr(o,h,c,u,l,f,v.x,v.y)&&zt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=b&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&qr(o,h,c,u,l,f,_.x,_.y)&&zt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=b&&v.y>=p&&v.y<=g&&v!==i&&v!==a&&qr(o,h,c,u,l,f,v.x,v.y)&&zt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function C0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!br(n,i)&&yf(n,t,t.next,i)&&Ea(n,i)&&Ea(i,n)&&(e.push(n.i,t.i,i.i),Ta(t),Ta(t.next),t=s=i),t=t.next}while(t!==s);return Cs(t)}function I0(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&O0(a,o)){let c=_f(a,o);a=Cs(a,a.next),c=Cs(c,c.next),Sa(a,e,t,n,i,r,0),Sa(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function U0(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=xf(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(k0(l))}i.sort(D0);for(let r=0;r<i.length;r++)t=L0(i[r],t);return t}function D0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function L0(s,e){let t=F0(s,e);if(!t)return e;let n=_f(t,s);return Cs(n,n.next),Cs(t,t.next)}function F0(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(br(s,t))return t;do{if(br(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&bf(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Ea(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&N0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function N0(s,e){return zt(s.prev,s,e.prev)<0&&zt(e.next,s,s.next)<0}function H0(s,e,t,n){let i=s;do i.z===0&&(i.z=rh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,B0(i)}function B0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function rh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function k0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function bf(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function qr(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&bf(s,e,t,n,i,r,a,o)}function O0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!V0(s,e)&&(Ea(s,e)&&Ea(e,s)&&z0(s,e)&&(zt(s.prev,s,e.prev)||zt(s,e.prev,e))||br(s,e)&&zt(s.prev,s,s.next)>0&&zt(e.prev,e,e.next)>0)}function zt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function br(s,e){return s.x===e.x&&s.y===e.y}function yf(s,e,t,n){let i=Io(zt(s,e,t)),r=Io(zt(s,e,n)),a=Io(zt(t,n,s)),o=Io(zt(t,n,e));return!!(i!==r&&a!==o||i===0&&Co(s,t,e)||r===0&&Co(s,n,e)||a===0&&Co(t,s,n)||o===0&&Co(t,e,n))}function Co(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Io(s){return s>0?1:s<0?-1:0}function V0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&yf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ea(s,e){return zt(s.prev,s,s.next)<0?zt(s,e,s.next)>=0&&zt(s,s.prev,e)>=0:zt(s,e,s.prev)<0||zt(s,s.next,e)<0}function z0(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function _f(s,e){let t=ah(s.i,s.x,s.y),n=ah(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bu(s,e,t,n){let i=ah(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ta(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ah(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G0(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var oh=class{static triangulate(e,t,n=2){return A0(e,t,n)}},_i=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];yu(e),_u(n,e);let a=e.length;t.forEach(yu);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,_u(n,t[c]);let o=oh.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function yu(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function _u(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var wa=class s extends Gt{constructor(e=new Ps([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new rt(i,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:W0,_,v=!1,w,S,x,M;if(m){_=m.getSpacedPoints(h),v=!0,f=!1;let ae=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,ae),S=new T,x=new T,M=new T}f||(g=0,d=0,p=0,b=0);let D=o.extractPoints(l),P=D.shape,I=D.holes;if(!_i.isClockWise(P)){P=P.reverse();for(let ae=0,ue=I.length;ae<ue;ae++){let xe=I[ae];_i.isClockWise(xe)&&(I[ae]=xe.reverse())}}function B(ae){let xe=10000000000000001e-36,Ue=ae[0];for(let Me=1;Me<=ae.length;Me++){let Be=Me%ae.length,Pe=ae[Be],qe=Pe.x-Ue.x,dt=Pe.y-Ue.y,yt=qe*qe+dt*dt,G=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(Ue.x),Math.abs(Ue.y)),Ot=xe*G*G;if(yt<=Ot){ae.splice(Be,1),Me--;continue}Ue=Pe}}B(P),I.forEach(B);let U=I.length,H=P;for(let ae=0;ae<U;ae++){let ue=I[ae];P=P.concat(ue)}function W(ae,ue,xe){return ue||je("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(ue,xe)}let E=P.length;function X(ae,ue,xe){let Ue,Me,Be,Pe=ae.x-ue.x,qe=ae.y-ue.y,dt=xe.x-ae.x,yt=xe.y-ae.y,G=Pe*Pe+qe*qe,Ot=Pe*yt-qe*dt;if(Math.abs(Ot)>Number.EPSILON){let lt=Math.sqrt(G),Tt=Math.sqrt(dt*dt+yt*yt),Ee=ue.x-qe/lt,Dt=ue.y+Pe/lt,Ye=xe.x-yt/Tt,Ze=xe.y+dt/Tt,C=((Ye-Ee)*yt-(Ze-Dt)*dt)/(Pe*yt-qe*dt);Ue=Ee+Pe*C-ae.x,Me=Dt+qe*C-ae.y;let A=Ue*Ue+Me*Me;if(A<=2)return new ce(Ue,Me);Be=Math.sqrt(A/2)}else{let lt=!1;Pe>Number.EPSILON?dt>Number.EPSILON&&(lt=!0):Pe<-Number.EPSILON?dt<-Number.EPSILON&&(lt=!0):Math.sign(qe)===Math.sign(yt)&&(lt=!0),lt?(Ue=-qe,Me=Pe,Be=Math.sqrt(G)):(Ue=Pe,Me=qe,Be=Math.sqrt(G/2))}return new ce(Ue/Be,Me/Be)}let O=[];for(let ae=0,ue=H.length,xe=ue-1,Ue=ae+1;ae<ue;ae++,xe++,Ue++)xe===ue&&(xe=0),Ue===ue&&(Ue=0),O[ae]=X(H[ae],H[xe],H[Ue]);let $=[],K,ge=O.concat();for(let ae=0,ue=U;ae<ue;ae++){let xe=I[ae];K=[];for(let Ue=0,Me=xe.length,Be=Me-1,Pe=Ue+1;Ue<Me;Ue++,Be++,Pe++)Be===Me&&(Be=0),Pe===Me&&(Pe=0),K[Ue]=X(xe[Ue],xe[Be],xe[Pe]);$.push(K),ge=ge.concat(K)}let Re;if(g===0)Re=_i.triangulateShape(H,I);else{let ae=[],ue=[];for(let xe=0;xe<g;xe++){let Ue=xe/g,Me=d*Math.cos(Ue*Math.PI/2),Be=p*Math.sin(Ue*Math.PI/2)+b;for(let Pe=0,qe=H.length;Pe<qe;Pe++){let dt=W(H[Pe],O[Pe],Be);De(dt.x,dt.y,-Me),Ue===0&&ae.push(dt)}for(let Pe=0,qe=U;Pe<qe;Pe++){let dt=I[Pe];K=$[Pe];let yt=[];for(let G=0,Ot=dt.length;G<Ot;G++){let lt=W(dt[G],K[G],Be);De(lt.x,lt.y,-Me),Ue===0&&yt.push(lt)}Ue===0&&ue.push(yt)}}Re=_i.triangulateShape(ae,ue)}let V=Re.length,ne=p+b;for(let ae=0;ae<E;ae++){let ue=f?W(P[ae],ge[ae],ne):P[ae];v?(x.copy(w.normals[0]).multiplyScalar(ue.x),S.copy(w.binormals[0]).multiplyScalar(ue.y),M.copy(_[0]).add(x).add(S),De(M.x,M.y,M.z)):De(ue.x,ue.y,0)}for(let ae=1;ae<=h;ae++)for(let ue=0;ue<E;ue++){let xe=f?W(P[ue],ge[ue],ne):P[ue];v?(x.copy(w.normals[ae]).multiplyScalar(xe.x),S.copy(w.binormals[ae]).multiplyScalar(xe.y),M.copy(_[ae]).add(x).add(S),De(M.x,M.y,M.z)):De(xe.x,xe.y,u/h*ae)}for(let ae=g-1;ae>=0;ae--){let ue=ae/g,xe=d*Math.cos(ue*Math.PI/2),Ue=p*Math.sin(ue*Math.PI/2)+b;for(let Me=0,Be=H.length;Me<Be;Me++){let Pe=W(H[Me],O[Me],Ue);De(Pe.x,Pe.y,u+xe)}for(let Me=0,Be=I.length;Me<Be;Me++){let Pe=I[Me];K=$[Me];for(let qe=0,dt=Pe.length;qe<dt;qe++){let yt=W(Pe[qe],K[qe],Ue);v?De(yt.x,yt.y+_[h-1].y,_[h-1].x+xe):De(yt.x,yt.y,u+xe)}}}de(),ye();function de(){let ae=i.length/3;if(f){let ue=0,xe=E*ue;for(let Ue=0;Ue<V;Ue++){let Me=Re[Ue];_t(Me[2]+xe,Me[1]+xe,Me[0]+xe)}ue=h+g*2,xe=E*ue;for(let Ue=0;Ue<V;Ue++){let Me=Re[Ue];_t(Me[0]+xe,Me[1]+xe,Me[2]+xe)}}else{for(let ue=0;ue<V;ue++){let xe=Re[ue];_t(xe[2],xe[1],xe[0])}for(let ue=0;ue<V;ue++){let xe=Re[ue];_t(xe[0]+E*h,xe[1]+E*h,xe[2]+E*h)}}n.addGroup(ae,i.length/3-ae,0)}function ye(){let ae=i.length/3,ue=0;be(H,ue),ue+=H.length;for(let xe=0,Ue=I.length;xe<Ue;xe++){let Me=I[xe];be(Me,ue),ue+=Me.length}n.addGroup(ae,i.length/3-ae,1)}function be(ae,ue){let xe=ae.length;for(;--xe>=0;){let Ue=xe,Me=xe-1;Me<0&&(Me=ae.length-1);for(let Be=0,Pe=h+g*2;Be<Pe;Be++){let qe=E*Be,dt=E*(Be+1),yt=ue+Ue+qe,G=ue+Me+qe,Ot=ue+Me+dt,lt=ue+Ue+dt;Ie(yt,G,Ot,lt)}}}function De(ae,ue,xe){c.push(ae),c.push(ue),c.push(xe)}function _t(ae,ue,xe){tt(ae),tt(ue),tt(xe);let Ue=i.length/3,Me=y.generateTopUV(n,i,Ue-3,Ue-2,Ue-1);et(Me[0]),et(Me[1]),et(Me[2])}function Ie(ae,ue,xe,Ue){tt(ae),tt(ue),tt(Ue),tt(ue),tt(xe),tt(Ue);let Me=i.length/3,Be=y.generateSideWallUV(n,i,Me-6,Me-3,Me-2,Me-1);et(Be[0]),et(Be[1]),et(Be[3]),et(Be[1]),et(Be[2]),et(Be[3])}function tt(ae){i.push(c[ae*3+0]),i.push(c[ae*3+1]),i.push(c[ae*3+2])}function et(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return X0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ec[i.type]().fromJSON(i)),new s(n,e.options)}},W0={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ce(r,a),new ce(o,c),new ce(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],b=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ce(a,1-c),new ce(l,1-u),new ce(f,1-p),new ce(b,1-m)]:[new ce(o,1-c),new ce(h,1-u),new ce(d,1-p),new ce(g,1-m)]}};function X0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var as=class s extends qo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},os=class s extends Gt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ht(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new T,f=new ce,d=new T,p=new T,b=new T,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,b.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:b.normalize(),c.push(b.x,b.y,b.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),c.push(d.x,d.y,d.z),b.copy(p)}for(let y=0;y<=t;y++){let _=n+y*h*i,v=Math.sin(_),w=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*w,a.push(u.x,u.y,u.z),f.x=y/t,f.y=S/(e.length-1),o.push(f.x,f.y);let x=c[3*S+0]*v,M=c[3*S+1],D=c[3*S+0]*w;l.push(x,M,D)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let v=_+y*e.length,w=v,S=v+e.length,x=v+e.length+1,M=v+1;r.push(w,S,M),r.push(x,M,S)}this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var In=class s extends Gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,f=t/c,d=[],p=[],b=[],g=[];for(let m=0;m<h;m++){let y=m*f-a;for(let _=0;_<l;_++){let v=_*u-r;p.push(v,-y,0),b.push(0,0,1),g.push(_/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let _=y+l*m,v=y+l*(m+1),w=y+1+l*(m+1),S=y+1+l*m;d.push(_,v,S),d.push(v,w,S)}this.setIndex(d),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(b,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Aa=class s extends Gt{constructor(e=new Ps([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new rt(i,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(a,2));function l(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;_i.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let y=p[g];_i.isClockWise(y)===!0&&(p[g]=y.reverse())}let b=_i.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let y=p[g];d=d.concat(y)}for(let g=0,m=d.length;g<m;g++){let y=d[g];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,m=b.length;g<m;g++){let y=b[g],_=y[0]+u,v=y[1]+u,w=y[2]+u;n.push(_,v,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return $0(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function $0(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Pt=class s extends Gt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new T,f=new T,d=[],p=[],b=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,v=a+_*o,w=e*Math.cos(v),S=Math.sqrt(e*e-w*w),x=0;m===0&&a===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let D=M/t,P=i+D*r;u.x=-S*Math.cos(P),u.y=w,u.z=S*Math.sin(P),p.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),g.push(D+x,1-_),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=h[m][y+1],v=h[m][y],w=h[m+1][y],S=h[m+1][y+1];(m!==0||a>0)&&d.push(_,v,S),(m!==n-1||c<Math.PI)&&d.push(v,w,S)}this.setIndex(d),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(b,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kn=class s extends Gt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],u=[],f=new T,d=new T,p=new T;for(let b=0;b<=n;b++){let g=a+b/n*o;for(let m=0;m<=i;m++){let y=m/i*r;d.x=(e+t*Math.cos(g))*Math.cos(y),d.y=(e+t*Math.cos(g))*Math.sin(y),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/i),u.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=i;g++){let m=(i+1)*b+g-1,y=(i+1)*(b-1)+g-1,_=(i+1)*(b-1)+g,v=(i+1)*b+g;c.push(m,y,v),c.push(y,_,v)}this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ra=class s extends Gt{constructor(e=new _a(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new T,c=new T,l=new ce,h=new T,u=[],f=[],d=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function b(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),y(),m()}function g(_){h=e.getPointAt(_/t,h);let v=a.normals[_],w=a.binormals[_];for(let S=0;S<=i;S++){let x=S/i*Math.PI*2,M=Math.sin(x),D=-Math.cos(x);c.x=D*v.x+M*w.x,c.y=D*v.y+M*w.y,c.z=D*v.z+M*w.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=t;_++)for(let v=1;v<=i;v++){let w=(i+1)*(_-1)+(v-1),S=(i+1)*_+(v-1),x=(i+1)*_+v,M=(i+1)*(_-1)+v;p.push(w,S,M),p.push(S,x,M)}}function y(){for(let _=0;_<=t;_++)for(let v=0;v<=i;v++)l.x=_/t,l.y=v/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ec[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Bs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(vu(i))i.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(vu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function vn(s){let e={};for(let t=0;t<s.length;t++){let n=Bs(s[t]);for(let i in n)e[i]=n[i]}return e}function vu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Y0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function zh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var vf={clone:Bs,merge:vn},Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=Y0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(i.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(i.value);break;case"v3":this.uniforms[n].value=new T().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new it().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nc=class extends Un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},st=class extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var yr=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ic=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Uo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var cs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends cs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:r=e,o=2*t-n;break;case sh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ih:a=e,c=2*n-t;break;case sh:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),b=p*p,g=b*p,m=-f*g+2*f*b-f*p,y=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*b+.5*p,v=d*g-d*b;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+y*a[l+w]+_*a[c+w]+v*a[u+w];return r}},rc=class extends cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},ac=class extends cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},oc=class extends cs{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),b=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*b+a[c+g]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let b=a[l+p],g=a[c+p],m=d*f+p*2,y=u[m],_=u[m+1],v=e*f+p*2,w=h[v],S=h[v+1],x=Z0(n,t,y,w,i);r[p]=Mf(x,b,_,S,g)}return r}};function Mf(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function q0(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Z0(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Mf(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let c=q0(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var zn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nr(t,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nr(e.times,Array),values:nr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Uo(e.settings)&&(n.settings={inTangents:nr(e.settings.inTangents,Array),outTangents:nr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case na:t=this.InterpolantFactoryMethodDiscrete;break;case Xo:t=this.InterpolantFactoryMethodLinear;break;case Fo:t=this.InterpolantFactoryMethodSmooth;break;case th:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Fo;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Uo(this.settings)&&(Mu(this.settings.inTangents,e),Mu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Uo(this.settings)&&(Su(this.settings.inTangents,e),Su(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&km(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let b=t[u+p];if(b!==t[f+p]||b!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Uo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Mu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Su(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Xo;var ls=class extends zn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=na;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}};cc.prototype.ValueTypeName="color";var lc=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}};lc.prototype.ValueTypeName="number";var hc=class extends cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)bt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Pa=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends zn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=na;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}};dc.prototype.ValueTypeName="vector";var uc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sf=new uc,fc=class{constructor(e){this.manager=e!==void 0?e:Sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ca=class extends _n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ia=class extends Ca{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eh=new ot,Eu=new T,Tu=new T,pc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eu),Tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===cr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Do=new T,Lo=new bt,bi=new T,Ua=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Do,Lo,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,Lo,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Do,Lo,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,Lo,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ts=new T,wu=new ce,Au=new ce,bn=class extends Ua{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Au),t.subVectors(Au,wu)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Is=class extends Ua{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ch=class extends pc{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends Ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new ch}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ir=-90,sr=1,_r=class extends _n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new bn(ir,sr,e,t);i.layers=this.layers,this.add(i);let r=new bn(ir,sr,e,t);r.layers=this.layers,this.add(r);let a=new bn(ir,sr,e,t);a.layers=this.layers,this.add(a);let o=new bn(ir,sr,e,t);o.layers=this.layers,this.add(o);let c=new bn(ir,sr,e,t);c.layers=this.layers,this.add(c);let l=new bn(ir,sr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mc=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Gh="\\[\\]\\.:\\/",j0=new RegExp("["+Gh+"]","g"),Wh="[^"+Gh+"]",K0="[^"+Gh.replace("\\.","")+"]",eg=/((?:WC+[\/:])*)/.source.replace("WC",Wh),tg=/(WCOD+)?/.source.replace("WCOD",K0),ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),ig=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),sg=new RegExp("^"+eg+tg+ng+ig+"$"),rg=["material","materials","bones","map"],lh=class{constructor(e,t,n){let i=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(j0,"")}static parseTrackName(e){let t=sg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);rg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=lh;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ov=new Float32Array(1);var Ru=new ot,La=class{constructor(e,t,n=0,i=1/0){this.ray=new Rs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ru.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ru),this}intersectObject(e,t=!0,n=[]){return hh(e,this,n,t),n.sort(Pu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)hh(e[i],this,n,t);return n.sort(Pu),n}};function Pu(s,e){return s.distance-e.distance}function hh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)hh(r[a],e,t,!0)}}var vr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ht(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ht(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var dh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};var Fa=class extends hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Xh(s,e,t,n){let i=ag(n);switch(t){case Ih:return s*e;case Mc:return s*e/i.components*i.byteLength;case Sc:return s*e/i.components*i.byteLength;case ps:return s*e*2/i.components*i.byteLength;case Ec:return s*e*2/i.components*i.byteLength;case Uh:return s*e*3/i.components*i.byteLength;case ui:return s*e*4/i.components*i.byteLength;case Tc:return s*e*4/i.components*i.byteLength;case Ha:case Ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ka:case Oa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ac:case Pc:return Math.max(s,16)*Math.max(e,8)/4;case wc:case Rc:return Math.max(s,8)*Math.max(e,8)/2;case Cc:case Ic:case Dc:case Lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Uc:case Va:case Fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case kc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case zc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case $c:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case qc:case Zc:case jc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Kc:case el:return Math.ceil(s/4)*Math.ceil(e/4)*8;case za:case tl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ag(s){switch(s){case Fn:case Ah:return{byteLength:1,components:1};case Tr:case Rh:case Wn:return{byteLength:2,components:1};case _c:case vc:return{byteLength:2,components:4};case Gn:case yc:case ei:return{byteLength:4,components:1};case Ph:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Xf(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function fg(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],b=u[d];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++f,u[f]=b)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let b=u[d];s.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mg=`#ifdef USE_ALPHAHASH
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
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_g=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mg=`#ifdef USE_BATCHING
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
#endif`,Sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ag=`#ifdef USE_IRIDESCENCE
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
#endif`,Rg=`#ifdef USE_BUMPMAP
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hg=`#define PI 3.141592653589793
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
} // validated`,Bg=`vec3 transformedNormal = objectNormal;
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
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ex=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,rx=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ax=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hx=`PhysicalMaterial material;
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
#endif`,dx=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ux=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,px=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sx=`#if defined( USE_POINTS_UV )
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
#endif`,Ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ax=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Px=`#ifdef USE_MORPHTARGETS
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
#endif`,Cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nx=`#ifdef USE_NORMALMAP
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
#endif`,Hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jx=`float getShadowMask() {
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
}`,Kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eb=`#ifdef USE_SKINNING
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
#endif`,tb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nb=`#ifdef USE_SKINNING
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
#endif`,ib=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ab=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ob=`#ifdef USE_TRANSMISSION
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
#endif`,cb=`#ifdef USE_TRANSMISSION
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pb=`uniform sampler2D t2D;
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
}`,mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yb=`#include <common>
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
}`,_b=`#if DEPTH_PACKING == 3200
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
}`,vb=`#define DISTANCE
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
}`,Mb=`#define DISTANCE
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
}`,Sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`uniform float scale;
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
}`,wb=`uniform vec3 diffuse;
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
}`,Ab=`#include <common>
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Pb=`#define LAMBERT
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
}`,Cb=`#define LAMBERT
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
}`,Ib=`#define MATCAP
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
}`,Ub=`#define MATCAP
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
}`,Db=`#define NORMAL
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
}`,Lb=`#define NORMAL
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
}`,Fb=`#define PHONG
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
}`,Nb=`#define PHONG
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
}`,Hb=`#define STANDARD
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
}`,Bb=`#define STANDARD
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
}`,kb=`#define TOON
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
}`,Ob=`#define TOON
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
}`,Vb=`uniform float size;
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
}`,zb=`uniform vec3 diffuse;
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
}`,Gb=`#include <common>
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
}`,Wb=`uniform vec3 color;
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
}`,Xb=`uniform float rotation;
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
}`,$b=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:pg,alphahash_pars_fragment:mg,alphamap_fragment:gg,alphamap_pars_fragment:xg,alphatest_fragment:bg,alphatest_pars_fragment:yg,aomap_fragment:_g,aomap_pars_fragment:vg,batching_pars_vertex:Mg,batching_vertex:Sg,begin_vertex:Eg,beginnormal_vertex:Tg,bsdfs:wg,iridescence_fragment:Ag,bumpmap_pars_fragment:Rg,clipping_planes_fragment:Pg,clipping_planes_pars_fragment:Cg,clipping_planes_pars_vertex:Ig,clipping_planes_vertex:Ug,color_fragment:Dg,color_pars_fragment:Lg,color_pars_vertex:Fg,color_vertex:Ng,common:Hg,defaultnormal_vertex:Bg,displacementmap_pars_vertex:kg,displacementmap_vertex:Og,emissivemap_fragment:Vg,emissivemap_pars_fragment:zg,colorspace_fragment:Gg,colorspace_pars_fragment:Wg,envmap_fragment:Xg,envmap_common_pars_fragment:$g,envmap_pars_fragment:Yg,envmap_pars_vertex:Qg,envmap_physical_pars_fragment:rx,envmap_vertex:Jg,fog_vertex:qg,fog_pars_vertex:Zg,fog_fragment:jg,fog_pars_fragment:Kg,gradientmap_pars_fragment:ex,lightmap_pars_fragment:tx,lights_lambert_fragment:nx,lights_lambert_pars_fragment:ix,lights_pars_begin:sx,lights_toon_fragment:ax,lights_toon_pars_fragment:ox,lights_phong_fragment:cx,lights_phong_pars_fragment:lx,lights_physical_fragment:hx,lights_physical_pars_fragment:dx,lights_fragment_begin:ux,lights_fragment_maps:fx,lights_fragment_end:px,lightprobes_pars_fragment:mx,logdepthbuf_fragment:gx,logdepthbuf_pars_fragment:xx,logdepthbuf_pars_vertex:bx,logdepthbuf_vertex:yx,map_fragment:_x,map_pars_fragment:vx,map_particle_fragment:Mx,map_particle_pars_fragment:Sx,metalnessmap_fragment:Ex,metalnessmap_pars_fragment:Tx,morphinstance_vertex:wx,morphcolor_vertex:Ax,morphnormal_vertex:Rx,morphtarget_pars_vertex:Px,morphtarget_vertex:Cx,normal_fragment_begin:Ix,normal_fragment_maps:Ux,normal_pars_fragment:Dx,normal_pars_vertex:Lx,normal_vertex:Fx,normalmap_pars_fragment:Nx,clearcoat_normal_fragment_begin:Hx,clearcoat_normal_fragment_maps:Bx,clearcoat_pars_fragment:kx,iridescence_pars_fragment:Ox,opaque_fragment:Vx,packing:zx,premultiplied_alpha_fragment:Gx,project_vertex:Wx,dithering_fragment:Xx,dithering_pars_fragment:$x,roughnessmap_fragment:Yx,roughnessmap_pars_fragment:Qx,shadowmap_pars_fragment:Jx,shadowmap_pars_vertex:qx,shadowmap_vertex:Zx,shadowmask_pars_fragment:jx,skinbase_vertex:Kx,skinning_pars_vertex:eb,skinning_vertex:tb,skinnormal_vertex:nb,specularmap_fragment:ib,specularmap_pars_fragment:sb,tonemapping_fragment:rb,tonemapping_pars_fragment:ab,transmission_fragment:ob,transmission_pars_fragment:cb,uv_pars_fragment:lb,uv_pars_vertex:hb,uv_vertex:db,worldpos_vertex:ub,background_vert:fb,background_frag:pb,backgroundCube_vert:mb,backgroundCube_frag:gb,cube_vert:xb,cube_frag:bb,depth_vert:yb,depth_frag:_b,distance_vert:vb,distance_frag:Mb,equirect_vert:Sb,equirect_frag:Eb,linedashed_vert:Tb,linedashed_frag:wb,meshbasic_vert:Ab,meshbasic_frag:Rb,meshlambert_vert:Pb,meshlambert_frag:Cb,meshmatcap_vert:Ib,meshmatcap_frag:Ub,meshnormal_vert:Db,meshnormal_frag:Lb,meshphong_vert:Fb,meshphong_frag:Nb,meshphysical_vert:Hb,meshphysical_frag:Bb,meshtoon_vert:kb,meshtoon_frag:Ob,points_vert:Vb,points_frag:zb,shadow_vert:Gb,shadow_frag:Wb,sprite_vert:Xb,sprite_frag:$b},Le={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Ei={basic:{uniforms:vn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:vn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:vn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:vn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:vn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:vn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:vn([Le.points,Le.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:vn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:vn([Le.common,Le.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:vn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:vn([Le.sprite,Le.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:vn([Le.common,Le.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:vn([Le.lights,Le.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Ei.physical={uniforms:vn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var sl={r:0,b:0,g:0},Yb=new ot,$f=new it;$f.set(-1,0,0,0,1,0,0,0,1);function Qb(s,e,t,n,i,r){let a=new Ke(0),o=i===!0?0:1,c,l,h=null,u=0,f=null;function d(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let v=y.backgroundBlurriness>0;_=e.get(_,v)}return _}function p(y){let _=!1,v=d(y);v===null?g(a,o):v&&v.isColor&&(g(v,1),_=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(y,_){let v=d(_);v&&v.isCubeTexture?(l===void 0&&(l=new He(new Ct(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Bs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Yb.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply($f),l.material.toneMapped=xt.getTransfer(v.colorSpace)!==wt,(h!==v||u!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new He(new In(2,2),new Un({name:"BackgroundMaterial",uniforms:Bs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=xt.getTransfer(v.colorSpace)!==wt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,_){y.getRGB(sl,zh(s)),t.buffers.color.setClear(sl.r,sl.g,sl.b,_,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),o=_,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:p,addToRenderList:b,dispose:m}}function Jb(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(I,F,B,U,H){let W=!1,E=u(I,U,B,F);r!==E&&(r=E,l(r.object)),W=d(I,U,B,H),W&&p(I,U,B,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(I,F,B,U),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return s.createVertexArray()}function l(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,F,B,U){let H=U.wireframe===!0,W=n[F.id];W===void 0&&(W={},n[F.id]=W);let E=I.isInstancedMesh===!0?I.id:0,X=W[E];X===void 0&&(X={},W[E]=X);let O=X[B.id];O===void 0&&(O={},X[B.id]=O);let $=O[H];return $===void 0&&($=f(c()),O[H]=$),$}function f(I){let F=[],B=[],U=[];for(let H=0;H<t;H++)F[H]=0,B[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:U,object:I,attributes:{},index:null}}function d(I,F,B,U){let H=r.attributes,W=F.attributes,E=0,X=B.getAttributes();for(let O in X)if(X[O].location>=0){let K=H[O],ge=W[O];if(ge===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor)),K===void 0||K.attribute!==ge||ge&&K.data!==ge.data)return!0;E++}return r.attributesNum!==E||r.index!==U}function p(I,F,B,U){let H={},W=F.attributes,E=0,X=B.getAttributes();for(let O in X)if(X[O].location>=0){let K=W[O];K===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));let ge={};ge.attribute=K,K&&K.data&&(ge.data=K.data),H[O]=ge,E++}r.attributes=H,r.attributesNum=E,r.index=U}function b(){let I=r.newAttributes;for(let F=0,B=I.length;F<B;F++)I[F]=0}function g(I){m(I,0)}function m(I,F){let B=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;B[I]=1,U[I]===0&&(s.enableVertexAttribArray(I),U[I]=1),H[I]!==F&&(s.vertexAttribDivisor(I,F),H[I]=F)}function y(){let I=r.newAttributes,F=r.enabledAttributes;for(let B=0,U=F.length;B<U;B++)F[B]!==I[B]&&(s.disableVertexAttribArray(B),F[B]=0)}function _(I,F,B,U,H,W,E){E===!0?s.vertexAttribIPointer(I,F,B,H,W):s.vertexAttribPointer(I,F,B,U,H,W)}function v(I,F,B,U){b();let H=U.attributes,W=B.getAttributes(),E=F.defaultAttributeValues;for(let X in W){let O=W[X];if(O.location>=0){let $=H[X];if($===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let K=$.normalized,ge=$.itemSize,Re=e.get($);if(Re===void 0)continue;let V=Re.buffer,ne=Re.type,de=Re.bytesPerElement,ye=ne===s.INT||ne===s.UNSIGNED_INT||$.gpuType===yc;if($.isInterleavedBufferAttribute){let be=$.data,De=be.isInterleavedBuffer===!0?be.stride:be.itemSize,_t=$.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ie=0;Ie<O.locationSize;Ie++)m(O.location+Ie,be.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ie=0;Ie<O.locationSize;Ie++)g(O.location+Ie);s.bindBuffer(s.ARRAY_BUFFER,V);for(let Ie=0;Ie<O.locationSize;Ie++)_(O.location+Ie,ge/O.locationSize,ne,K,De*de,(_t+ge/O.locationSize*Ie)*de,ye)}else{if($.isInstancedBufferAttribute){for(let be=0;be<O.locationSize;be++)m(O.location+be,$.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let be=0;be<O.locationSize;be++)g(O.location+be);s.bindBuffer(s.ARRAY_BUFFER,V);for(let be=0;be<O.locationSize;be++)_(O.location+be,ge/O.locationSize,ne,K,ge*de,ge/O.locationSize*be*de,ye)}}else if(E!==void 0){let K=E[X];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(O.location,K);break;case 3:s.vertexAttrib3fv(O.location,K);break;case 4:s.vertexAttrib4fv(O.location,K);break;default:s.vertexAttrib1fv(O.location,K)}}}}y()}function w(){D();for(let I in n){let F=n[I];for(let B in F){let U=F[B];for(let H in U){let W=U[H];for(let E in W)h(W[E].object),delete W[E];delete U[H]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let B in F){let U=F[B];for(let H in U){let W=U[H];for(let E in W)h(W[E].object),delete W[E];delete U[H]}}delete n[I.id]}function x(I){for(let F in n){let B=n[F];for(let U in B){let H=B[U];if(H[I.id]===void 0)continue;let W=H[I.id];for(let E in W)h(W[E].object),delete W[E];delete H[I.id]}}}function M(I){for(let F in n){let B=n[F],U=I.isInstancedMesh===!0?I.id:0,H=B[U];if(H!==void 0){for(let W in H){let E=H[W];for(let X in E)h(E[X].object),delete E[X];delete H[W]}delete B[U],Object.keys(B).length===0&&delete n[F]}}}function D(){P(),a=!0,r!==i&&(r=i,l(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:g,disableUnusedAttributes:y}}function qb(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==ui&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Fn&&x!==ei&&!M&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Je("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,maxSamples:w,samples:S}}function jb(s){let e=this,t=null,n=0,i=!1,r=!1,a=new An,o=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,_=y*4,v=m.clippingState||null;c.value=v,v=h(p,f,_,d);for(let w=0;w!==_;++w)v[w]=t[w];m.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=c.value,p!==!0||g===null){let m=d+b*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=d;_!==b;++_,v+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var Xa=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new da(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ct(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Ds});r.uniforms.tEquirect.value=t;let a=new He(i,r),o=t.minFilter;return t.minFilter===ki&&(t.minFilter=an),new _r(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Ef=256,Kb=3,e1=20,Yf=256,Qf=16,t1=3,n1=new T,i1=new Ke,al=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _r(1,10,null),this._boxMesh=new He(new Ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=n1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(i1));let g=new _r(n,i,h);return g.position.copy(o),g.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ef,kh(e))}_fromTexture(e,t){e.mapping===Fs||e.mapping===Er?this._setSize(e.image.length===0?Ef:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tf(e,!1,!1),n=Math.log2(e)-Kb;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Fs||e.mapping===Er?(this._cubemapMaterial===null&&(this._cubemapMaterial=Af()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=s1(),this._integrationMaterial=r1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qf);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-t1)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Yf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=a1());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function Tf(s,e,t){return new Xa(s,{minFilter:ki,generateMipmaps:e,type:Wn,colorSpace:ia,depthBuffer:t})}function $a(s,e,t){return new Un({name:s,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:hn,blending:Ds,depthTest:!1,depthWrite:!1})}function s1(){return $a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yf}u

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
	`)}function r1(){return $a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function a1(){return $a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e1}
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
	`)}function wf(){return $a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Af(){return $a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function o1(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===gc||d===xc)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let b=new Xa(p.height);return b.fromEquirectangularTexture(s,f),e.set(f,b),f.addEventListener("dispose",l),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===gc||d===xc,b=d===Fs||d===Er;if(p||b){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new al(s)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return p&&y&&y.height>0||b&&y&&c(y)?(n===null&&(n=new al(s)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===gc?f.mapping=Fs:d===xc&&(f.mapping=Er),f}function c(f){let d=0,p=6;for(let b=0;b<p;b++)f[b]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function c1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Zr("WebGLRenderer: "+n+" extension not supported."),i}}}function l1(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,b){return i[b.id]!==void 0||(b.addEventListener("dispose",o),i[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let g in b)e.update(b[g],s.ARRAY_BUFFER)}function u(p){let b=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=b!==null?b.array.length:g.array.length/3-1,_=g.count>=65535?la:ca,v=new _(Math.ceil(y/3)*6,1),w=v.array;if(b!==null){let x=b.array;m=b.version;for(let M=0,D=0;M<y;M+=3){let P=x[M+0],I=x[M+1],F=x[M+2];w[D++]=P,w[D++]=I,w[D++]=I,w[D++]=F,w[D++]=F,w[D++]=P}}else{m=g.version;for(let x=0,M=0;x<y;x+=3){let D=x+0,P=x+1,I=x+2;w[M++]=D,w[M++]=P,w[M++]=P,w[M++]=I,w[M++]=I,w[M++]=D}}v.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,v)}function f(p){let b=r.get(p);if(b){let g=p.index;g!==null&&b.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in i){let b=i[p].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function h1(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){s.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let b=0;for(let g=0;g<d;g++)b+=f[g];t.update(b,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function d1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function u1(s,e,t){let n=new WeakMap,i=new Bt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let D=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),b===!0&&(_=3);let v=o.attributes.position.count*_,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*w*4*u),x=new aa(S,v,w,u);x.type=ei,x.needsUpdate=!0;let M=_*4;for(let P=0;P<u;P++){let I=g[P],F=m[P],B=y[P],U=v*w*4*P;for(let H=0;H<I.count;H++){let W=H*M;d===!0&&(i.fromBufferAttribute(I,H),S[U+W+0]=i.x,S[U+W+1]=i.y,S[U+W+2]=i.z,S[U+W+3]=0),p===!0&&(i.fromBufferAttribute(F,H),S[U+W+4]=i.x,S[U+W+5]=i.y,S[U+W+6]=i.z,S[U+W+7]=0),b===!0&&(i.fromBufferAttribute(B,H),S[U+W+8]=i.x,S[U+W+9]=i.y,S[U+W+10]=i.z,S[U+W+11]=B.itemSize===4?i.w:1)}}f={count:u,texture:x,size:new ce(v,w)},n.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function f1(s,e,t,n,i){let r=new WeakMap;function a(l){let h=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var p1={[yh]:"LINEAR_TONE_MAPPING",[_h]:"REINHARD_TONE_MAPPING",[vh]:"CINEON_TONE_MAPPING",[Mh]:"ACES_FILMIC_TONE_MAPPING",[Eh]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[Sh]:"CUSTOM_TONE_MAPPING"};function m1(s,e,t,n,i,r){let a=new Cn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Gt;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let u=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new He(h,u),d=new Is(-1,1,1,-1,0,1),p=null,b=null,g=!1,m,y=null,_=[],v=!1;this.setSize=function(w,S){a.setSize(w,S),o!==null&&o.setSize(w,S),c!==null&&c.setSize(w,S);for(let x=0;x<_.length;x++){let M=_[x];M.setSize&&M.setSize(w,S)}},this.setEffects=function(w){_=w,v=_.length>0&&_[0].isRenderPass===!0;let S=a.width,x=a.height;_.length>0&&o===null&&(o=new Cn(S,x,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),c=new Cn(S,x,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&_.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new di(S,x),r===!0&&(l.format=Oi,l.type=Ns)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<_.length;D++){let P=_[D];P.setSize&&P.setSize(S,x),M&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(w,S){if(g||w.toneMapping===Mi&&_.length===0)return!1;if(y=S,S!==null){let x=S.width,M=S.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return v===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Mi,!0},this.hasRenderPass=function(){return v},this.end=function(w,S){w.toneMapping=m,g=!0;let x=a,M=o;for(let D=0;D<_.length;D++){let P=_[D];P.enabled!==!1&&(P.render(w,M,x,S),P.needsSwap!==!1&&(x=M,M=M===o?c:o))}if(p!==w.outputColorSpace||b!==w.toneMapping){p=w.outputColorSpace,b=w.toneMapping,u.defines={},xt.getTransfer(p)===wt&&(u.defines.SRGB_TRANSFER="");let D=p1[b];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(y),w.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Jf=new Pn,qf=new di(1,1),Zf=new fa(1),jf=new aa,Kf=new Qo,ep=new da,Rf=[],Pf=[],Cf=new Float32Array(16),If=new Float32Array(9),Uf=new Float32Array(4);function Ar(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Rf[i];if(r===void 0&&(r=new Float32Array(i),Rf[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Zt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function cl(s,e){let t=Pf[e];t===void 0&&(t=new Int32Array(e),Pf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function g1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function x1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2fv(this.addr,e),Zt(t,e)}}function b1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;s.uniform3fv(this.addr,e),Zt(t,e)}}function y1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4fv(this.addr,e),Zt(t,e)}}function _1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(qt(t,n))return;Uf.set(n),s.uniformMatrix2fv(this.addr,!1,Uf),Zt(t,n)}}function v1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(qt(t,n))return;If.set(n),s.uniformMatrix3fv(this.addr,!1,If),Zt(t,n)}}function M1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(qt(t,n))return;Cf.set(n),s.uniformMatrix4fv(this.addr,!1,Cf),Zt(t,n)}}function S1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function E1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2iv(this.addr,e),Zt(t,e)}}function T1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3iv(this.addr,e),Zt(t,e)}}function w1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4iv(this.addr,e),Zt(t,e)}}function A1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function R1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2uiv(this.addr,e),Zt(t,e)}}function P1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3uiv(this.addr,e),Zt(t,e)}}function C1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4uiv(this.addr,e),Zt(t,e)}}function ll(s){return s.version===0&&(s.compareFunction=Fh,s.needsUpdate=!0),s}function I1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ll(qf):r=Jf,t.setTexture2D(e||r,i)}function U1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Kf,i)}function D1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ll(Zf):r=ep,t.setTextureCube(e||r,i)}function L1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||jf,i)}function F1(s){switch(s){case 5126:return g1;case 35664:return x1;case 35665:return b1;case 35666:return y1;case 35674:return _1;case 35675:return v1;case 35676:return M1;case 5124:case 35670:return S1;case 35667:case 35671:return E1;case 35668:case 35672:return T1;case 35669:case 35673:return w1;case 5125:return A1;case 36294:return R1;case 36295:return P1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return L1}}function N1(s,e){s.uniform1fv(this.addr,e)}function H1(s,e){let t=Ar(e,this.size,2);s.uniform2fv(this.addr,t)}function B1(s,e){let t=Ar(e,this.size,3);s.uniform3fv(this.addr,t)}function k1(s,e){let t=Ar(e,this.size,4);s.uniform4fv(this.addr,t)}function O1(s,e){let t=Ar(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function V1(s,e){let t=Ar(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function z1(s,e){let t=Ar(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function G1(s,e){s.uniform1iv(this.addr,e)}function W1(s,e){s.uniform2iv(this.addr,e)}function X1(s,e){s.uniform3iv(this.addr,e)}function $1(s,e){s.uniform4iv(this.addr,e)}function Y1(s,e){s.uniform1uiv(this.addr,e)}function Q1(s,e){s.uniform2uiv(this.addr,e)}function J1(s,e){s.uniform3uiv(this.addr,e)}function q1(s,e){s.uniform4uiv(this.addr,e)}function Z1(s,e,t){let n=this.cache,i=e.length,r=cl(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ll(qf):a=Jf;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function j1(s,e,t){let n=this.cache,i=e.length,r=cl(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Kf,r[a])}function K1(s,e,t){let n=this.cache,i=e.length,r=cl(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ll(Zf):a=ep;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function ey(s,e,t){let n=this.cache,i=e.length,r=cl(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||jf,r[a])}function ty(s){switch(s){case 5126:return N1;case 35664:return H1;case 35665:return B1;case 35666:return k1;case 35674:return O1;case 35675:return V1;case 35676:return z1;case 5124:case 35670:return G1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return $1;case 5125:return Y1;case 36294:return Q1;case 36295:return J1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return ey}}var Qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=F1(t.type)}},Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ty(t.type)}},qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},$h=/(\w+)(\])?(\[|\.)?/g;function Df(s,e){s.seq.push(e),s.map[e.id]=e}function ny(s,e,t){let n=s.name,i=n.length;for($h.lastIndex=0;;){let r=$h.exec(n),a=$h.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Df(t,l===void 0?new Qh(o,s,e):new Jh(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new qh(o),Df(t,u)),t=u}}}var wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);ny(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Lf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var iy=37297,sy=0;function ry(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ff=new it;function ay(s){xt._getMatrix(Ff,xt.workingColorSpace,s);let e=`mat3( ${Ff.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(s)){case sa:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Nf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ry(s.getShaderSource(e),o)}else return r}function oy(s,e){let t=ay(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cy={[yh]:"Linear",[_h]:"Reinhard",[vh]:"Cineon",[Mh]:"ACESFilmic",[Eh]:"AgX",[Th]:"Neutral",[Sh]:"Custom"};function ly(s,e){let t=cy[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rl=new T;function hy(){xt.getLuminanceCoefficients(rl);let s=rl.x.toFixed(4),e=rl.y.toFixed(4),t=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function uy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Wa(s){return s!==""}function Hf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var py=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(s){return s.replace(py,my)}function my(s,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zh(t)}var gy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kf(s){return s.replace(gy,xy)}function xy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Of(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var by={[Us]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function yy(s){return by[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _y={[Er]:"ENVMAP_MODE_REFRACTION"};function vy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":_y[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var My={[bh]:"ENVMAP_BLENDING_MULTIPLY",[Zu]:"ENVMAP_BLENDING_MIX",[ju]:"ENVMAP_BLENDING_ADD"};function Sy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":My[s.combine]||"ENVMAP_BLENDING_NONE"}function Ey(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=yy(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vy(t),u=Sy(t),f=dy(t),d=uy(r),p=i.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wa).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wa).join(`
`),g.length>0&&(g+=`
`)):(b=[Of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),g=[Of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?ut.tonemapping_pars_fragment:"",t.toneMapping!==Mi?ly("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,oy("linearToOutputTexel",t.outputColorSpace),hy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),a=Zh(a),a=Hf(a,t),a=Bf(a,t),o=Zh(o),o=Hf(o,t),o=Bf(o,t),a=kf(a),o=kf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+b+a,_=m+g+o,v=Lf(i,i.VERTEX_SHADER,y),w=Lf(i,i.FRAGMENT_SHADER,_);i.attachShader(p,v),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(P){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",F=i.getShaderInfoLog(v)||"",B=i.getShaderInfoLog(w)||"",U=I.trim(),H=F.trim(),W=B.trim(),E=!0,X=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(E=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,v,w);else{let O=Nf(i,v,"vertex"),$=Nf(i,w,"fragment");je("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+O+`
`+$)}else U!==""?Je("WebGLProgram: Program Info Log:",U):(H===""||W==="")&&(X=!1);X&&(P.diagnostics={runnable:E,programLog:U,vertexShader:{log:H,prefix:b},fragmentShader:{log:W,prefix:g}})}i.deleteShader(v),i.deleteShader(w),x=new wr(i,p),M=fy(i,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(p,iy)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}var Ty=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kh(e),t.set(e,n)),n}},Kh=class{constructor(e){this.id=Ty++,this.code=e,this.usedTimes=0}};function wy(s){return s===ps||s===Va||s===za}function Ay(s,e,t,n,i,r){let a=new ur,o=new jh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,M,D,P,I,F){let B=P.fog,U=I.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,E=e.get(x.envMap||H,W),X=f[x.type],O=n.precision;x.precision!==null&&(O=n.getMaxPrecision(x.precision),O!==x.precision&&Je("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let $=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,K=$!==void 0?$.length:0,ge=0;U.morphAttributes.position!==void 0&&(ge=1),U.morphAttributes.normal!==void 0&&(ge=2),U.morphAttributes.color!==void 0&&(ge=3);let Re,V,ne,de;if(X){let fe=Ei[X];Re=fe.vertexShader,V=fe.fragmentShader}else{Re=x.vertexShader,V=x.fragmentShader;let fe=o.getVertexShaderStage(x),$e=o.getFragmentShaderStage(x);o.update(x,fe,$e),ne=fe.id,de=$e.id}let ye=s.getRenderTarget(),be=s.state.buffers.depth.getReversed(),De=I.isInstancedMesh===!0,_t=I.isBatchedMesh===!0,Ie=!!x.map,tt=!!x.matcap,et=!!E,ae=et&&E.isPMREMTexture===!0,ue=!!x.aoMap,xe=!!x.lightMap,Ue=!!x.bumpMap&&x.wireframe===!1,Me=!!x.normalMap,Be=!!x.displacementMap,Pe=!!x.emissiveMap,qe=!!x.metalnessMap,dt=!!x.roughnessMap,yt=x.anisotropy>0,G=x.clearcoat>0,Ot=x.diffuseRoughness>0,lt=x.dispersion>0,Tt=x.retroreflectivity>0,Ee=x.iridescence>0,Dt=x.sheen>0,Ye=x.transmission>0,Ze=yt&&!!x.anisotropyMap,C=G&&!!x.clearcoatMap,A=G&&!!x.clearcoatNormalMap,J=G&&!!x.clearcoatRoughnessMap,pe=Ot&&!!x.diffuseRoughnessMap,le=Ee&&!!x.iridescenceMap,Se=Ee&&!!x.iridescenceThicknessMap,_e=Dt&&!!x.sheenColorMap,ie=Dt&&!!x.sheenRoughnessMap,se=!!x.specularMap,Te=!!x.specularColorMap,N=!!x.specularIntensityMap,re=Ye&&!!x.transmissionMap,te=Ye&&!!x.thicknessMap,L=!!x.gradientMap,k=!!x.alphaMap,Q=x.alphaTest>0,he=!!x.alphaHash,oe=!!x.extensions,Z=Mi;x.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Z=s.toneMapping);let me=ae?E.isCompressedCubeTexture?E.image[0].mipmaps:E.mipmaps:null,Ne={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:Re,fragmentShader:V,defines:x.defines,customVertexShaderID:ne,customFragmentShaderID:de,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:_t,batchingColor:_t&&I._colorsTexture!==null,instancing:De,instancingColor:De&&I.instanceColor!==null,instancingMorph:De&&I.morphTexture!==null,outputColorSpace:ye===null?s.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ie,matcap:tt,envMap:et,envMapMode:et&&E.mapping,envMapPMREM:ae,envMapMaxLod:ae?me.length-1:null,envMapSize:ae?me[0].width:null,aoMap:ue,lightMap:xe,bumpMap:Ue,normalMap:Me,displacementMap:Be,emissiveMap:Pe,normalMapObjectSpace:Me&&x.normalMapType===tf,normalMapTangentSpace:Me&&x.normalMapType===nl,packedNormalMap:Me&&x.normalMapType===nl&&wy(x.normalMap.format),metalnessMap:qe,roughnessMap:dt,anisotropy:yt,anisotropyMap:Ze,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:A,clearcoatRoughnessMap:J,diffuseRoughness:Ot,diffuseRoughnessMap:pe,dispersion:lt,retroreflection:Tt,iridescence:Ee,iridescenceMap:le,iridescenceThicknessMap:Se,sheen:Dt,sheenColorMap:_e,sheenRoughnessMap:ie,specularMap:se,specularColorMap:Te,specularIntensityMap:N,transmission:Ye,transmissionMap:re,thicknessMap:te,gradientMap:L,opaque:x.transparent===!1&&x.blending===Sr&&x.alphaToCoverage===!1,alphaMap:k,alphaTest:Q,alphaHash:he,combine:x.combine,mapUv:Ie&&d(x.map.channel),aoMapUv:ue&&d(x.aoMap.channel),lightMapUv:xe&&d(x.lightMap.channel),bumpMapUv:Ue&&d(x.bumpMap.channel),normalMapUv:Me&&d(x.normalMap.channel),displacementMapUv:Be&&d(x.displacementMap.channel),emissiveMapUv:Pe&&d(x.emissiveMap.channel),metalnessMapUv:qe&&d(x.metalnessMap.channel),roughnessMapUv:dt&&d(x.roughnessMap.channel),anisotropyMapUv:Ze&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(x.sheenRoughnessMap.channel),specularMapUv:se&&d(x.specularMap.channel),specularColorMapUv:Te&&d(x.specularColorMap.channel),specularIntensityMapUv:N&&d(x.specularIntensityMap.channel),transmissionMapUv:re&&d(x.transmissionMap.channel),thicknessMapUv:te&&d(x.thicknessMap.channel),alphaMapUv:k&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Me||yt),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(Ie||k),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&Me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ge,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:F.filter(fe=>fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:Z,decodeVideoTexture:Ie&&x.map.isVideoTexture===!0&&xt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:Pe&&x.emissiveMap.isVideoTexture===!0&&xt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===dn,flipSided:x.side===hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:oe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&x.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function b(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)M.push(D),M.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(g(M,x),m(M,x),M.push(s.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let M=f[x.type],D;if(M){let P=Ei[M];D=vf.clone(P.uniforms)}else D=x.uniforms;return D}function _(x,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new Ey(s,M,x,i),l.push(D),h.set(M,D)),D}function v(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:y,acquireProgram:_,releaseProgram:v,releaseShaderCache:w,programs:l,dispose:S}}function Ry(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Py(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Vf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function zf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,b,g,m){let y=s[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:g,group:m},s[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=b,y.renderOrder=f.renderOrder,y.z=g,y.group=m),e++,y}function c(f,d,p,b,g,m,y){y.reversedDepth===!0&&(g=-g);let _=o(f,d,p,b,g,m);p.transmission>0?n.push(_):p.transparent===!0?i.push(_):t.push(_)}function l(f,d,p,b,g,m){let y=o(f,d,p,b,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||Py),n.length>1&&n.sort(d||Vf),i.length>1&&i.sort(d||Vf)}function u(){for(let f=e,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:u,sort:h}}function Cy(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new zf,s.set(n,[a])):i>=r.length?(a=new zf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Iy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new T,color:new Ke};break;case"SpotLight":t={position:new T,direction:new T,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new T,halfWidth:new T,halfHeight:new T};break}return s[e.id]=t,t}}}function Uy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Dy=0;function Ly(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Fy(s){let e=new Iy,t=Uy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);let i=new T,r=new ot,a=new ot;function o(l){let h=0,u=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,p=0,b=0,g=0,m=0,y=0,_=0,v=0,w=0,S=0,x=0,M=0,D=0,P=0;l.sort(Ly);for(let F=0,B=l.length;F<B;F++){let U=l[F],H=U.color,W=U.intensity,E=U.distance,X=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ps?X=U.shadow.map.texture:X=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=H.r*W,u+=H.g*W,f+=H.b*W;else if(U.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(U.sh.coefficients[O],W);P++}else if(U.isSunLight){let O=e.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,K=t.get(U);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=X;let ge=$.getViewportCount();for(let Re=0;Re<ge;Re++)n.sunShadowMatrix[b+Re]=$.getMatrix(Re),n.sunShadowCascade[b+Re]=$._cascadeData[Re];b+=ge,p++}n.sun[d]=O,d++}else if(U.isDirectionalLight){let O=e.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,K=t.get(U);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=U.shadow.matrix,w++}n.directional[g]=O,g++}else if(U.isSpotLight){let O=e.get(U);O.position.setFromMatrixPosition(U.matrixWorld),O.color.copy(H).multiplyScalar(W),O.distance=E,O.coneCos=Math.cos(U.angle),O.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),O.decay=U.decay,n.spot[y]=O;let $=U.shadow;if(U.map&&(n.spotLightMap[M]=U.map,M++,$.updateMatrices(U),U.castShadow&&D++),n.spotLightMatrix[y]=$.matrix,U.castShadow){let K=t.get(U);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=X,x++}y++}else if(U.isRectAreaLight){let O=e.get(U);O.color.copy(H).multiplyScalar(W),O.halfWidth.set(U.width*.5,0,0),O.halfHeight.set(0,U.height*.5,0),n.rectArea[_]=O,_++}else if(U.isPointLight){let O=e.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),O.distance=U.distance,O.decay=U.decay,U.castShadow){let $=U.shadow,K=t.get(U);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,K.shadowCameraNear=$.camera.near,K.shadowCameraFar=$.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=U.shadow.matrix,S++}n.point[m]=O,m++}else if(U.isHemisphereLight){let O=e.get(U);O.skyColor.copy(U.color).multiplyScalar(W),O.groundColor.copy(U.groundColor).multiplyScalar(W),n.hemi[v]=O,v++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==y||I.rectAreaLength!==_||I.hemiLength!==v||I.numSunShadows!==p||I.numDirectionalShadows!==w||I.numPointShadows!==S||I.numSpotShadows!==x||I.numSpotMaps!==M||I.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=_,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,I.sunLength=d,I.directionalLength=g,I.pointLength=m,I.spotLength=y,I.rectAreaLength=_,I.hemiLength=v,I.numSunShadows=p,I.numDirectionalShadows=w,I.numPointShadows=S,I.numSpotShadows=x,I.numSpotMaps=M,I.numLightProbes=P,n.version=Dy++)}function c(l,h){let u=0,f=0,d=0,p=0,b=0,g=0,m=h.matrixWorldInverse;for(let y=0,_=l.length;y<_;y++){let v=l[y];if(v.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),f++}else if(v.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let w=n.rectArea[b];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),b++}else if(v.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Gf(s){let e=new Fy(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ny(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Gf(s),e.set(i,[o])):r>=a.length?(o=new Gf(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,By=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ky=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],Oy=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],Wf=new ot,Ga=new T,Yh=new T;function Vy(s,e,t){let n=new rs,i=new ce,r=new ce,a=new Bt,o=new yr,c=new ic,l={},h=t.maxTextureSize,u={[fs]:hn,[hn]:fs,[dn]:dn},f=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Hy,fragmentShader:By}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Gt;p.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new He(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let m=this.type;this.render=function(S,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Uu&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let D=s.getRenderTarget(),P=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Ds),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=m!==this.type;B&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(H=>H.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,H=S.length;U<H;U++){let W=S[U],E=W.shadow;if(E===void 0){Je("WebGLShadowMap:",W,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;i.copy(E.mapSize);let X=E.getFrameExtents();i.multiply(X),r.copy(E.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,E.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,E.mapSize.y=r.y));let O=s.state.buffers.depth.getReversed();if(E.camera._reversedDepth=O,E.map===null||B===!0){if(E.map!==null&&(E.map.depthTexture!==null&&(E.map.depthTexture.dispose(),E.map.depthTexture=null),E.map.dispose()),this.type===Mr){if(W.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new Cn(i.x,i.y,{format:ps,type:Wn,minFilter:an,magFilter:an,generateMipmaps:!1}),E.map.texture.name=W.name+".shadowMap",E.map.depthTexture=new di(i.x,i.y,ei),E.map.depthTexture.name=W.name+".shadowMapDepth",E.map.depthTexture.format=Hi,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=rn,E.map.depthTexture.magFilter=rn}else W.isPointLight?(E.map=new Xa(i.x),E.map.depthTexture=new fa(i.x,Gn)):(E.map=new Cn(i.x,i.y),E.map.depthTexture=new di(i.x,i.y,Gn)),E.map.depthTexture.name=W.name+".shadowMap",E.map.depthTexture.format=Hi,this.type===Us?(E.map.depthTexture.compareFunction=O?Lh:Dh,E.map.depthTexture.minFilter=an,E.map.depthTexture.magFilter=an):(E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=rn,E.map.depthTexture.magFilter=rn);E.camera.updateProjectionMatrix()}E.map.isWebGLCubeRenderTarget!==!0&&(E.map.width!==i.x||E.map.height!==i.y)&&E.map.setSize(i.x,i.y);let $=E.map.isWebGLCubeRenderTarget?6:E.getViewportCount();W.isPointLight!==!0&&E.updateMatrices(W,M);let K=(E.camera.layers.mask&4294967294)!==0?E.camera.layers:M.layers;for(let ge=0;ge<$;ge++){let Re=E.getCamera(ge);if(W.isPointLight){let V=E.camera,ne=E.matrix,de=W.distance||V.far;de!==V.far&&(V.far=de,V.updateProjectionMatrix()),Ga.setFromMatrixPosition(W.matrixWorld),V.position.copy(Ga),Yh.copy(V.position),Yh.add(ky[ge]),V.up.copy(Oy[ge]),V.lookAt(Yh),V.updateMatrixWorld(),ne.makeTranslation(-Ga.x,-Ga.y,-Ga.z),Wf.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),E._frustum.setFromProjectionMatrix(Wf,V.coordinateSystem,V.reversedDepth)}if(E.map.isWebGLCubeRenderTarget)s.setRenderTarget(E.map,ge),s.clear();else{ge===0&&(s.setRenderTarget(E.map),s.clear());let V=E.getViewport(ge);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),F.viewport(a)}n=E.getFrustum(ge),v(x,M,Re,W,K,this.type)}E.isPointLightShadow!==!0&&this.type===Mr&&y(E,M),E.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(D,P,I)};function y(S,x){let M=e.update(b);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Cn(i.x,i.y,{format:ps,type:Wn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,M,f,b,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,M,d,b,null)}function _(S,x,M,D){let P=null,I=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)P=I;else if(P=M.isPointLight===!0?c:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=P.uuid,B=x.uuid,U=l[F];U===void 0&&(U={},l[F]=U);let H=U[B];H===void 0&&(H=P.clone(),U[B]=H,x.addEventListener("dispose",w)),P=H}if(P.visible=x.visible,P.wireframe=x.wireframe,D===Mr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let F=s.properties.get(P);F.light=M}return P}function v(S,x,M,D,P,I){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Mr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let U=e.update(S),H=S.material;if(Array.isArray(H)){let W=U.groups;for(let E=0,X=W.length;E<X;E++){let O=W[E],$=H[O.materialIndex];if($&&$.visible){let K=_(S,$,D,I);S.onBeforeShadow(s,S,x,M,U,K,O),s.renderBufferDirect(M,null,U,K,S,O),S.onAfterShadow(s,S,x,M,U,K,O)}}}else if(H.visible){let W=_(S,H,D,I);S.onBeforeShadow(s,S,x,M,U,W,null),s.renderBufferDirect(M,null,U,W,S,null),S.onAfterShadow(s,S,x,M,U,W,null)}}let B=S.children;for(let U=0,H=B.length;U<H;U++)v(B[U],x,M,D,P,I)}function w(S){S.target.removeEventListener("dispose",w);for(let M in l){let D=l[M],P=S.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function zy(s,e){function t(){let N=!1,re=new Bt,te=null,L=new Bt(0,0,0,0);return{setMask:function(k){te!==k&&!N&&(s.colorMask(k,k,k,k),te=k)},setLocked:function(k){N=k},setClear:function(k,Q,he,oe,Z){Z===!0&&(k*=oe,Q*=oe,he*=oe),re.set(k,Q,he,oe),L.equals(re)===!1&&(s.clearColor(k,Q,he,oe),L.copy(re))},reset:function(){N=!1,te=null,L.set(-1,0,0,0)}}}function n(){let N=!1,re=!1,te=null,L=null,k=null;return{setReversed:function(Q){if(re!==Q){let he=e.get("EXT_clip_control");Q?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),re=Q;let oe=k;k=null,this.setClear(oe)}},getReversed:function(){return re},setTest:function(Q){Q?be(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(Q){te!==Q&&!N&&(s.depthMask(Q),te=Q)},setFunc:function(Q){if(re&&(Q=ff[Q]),L!==Q){switch(Q){case Ho:s.depthFunc(s.NEVER);break;case Bo:s.depthFunc(s.ALWAYS);break;case ko:s.depthFunc(s.LESS);break;case ar:s.depthFunc(s.LEQUAL);break;case Oo:s.depthFunc(s.EQUAL);break;case Vo:s.depthFunc(s.GEQUAL);break;case zo:s.depthFunc(s.GREATER);break;case Go:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}L=Q}},setLocked:function(Q){N=Q},setClear:function(Q){k!==Q&&(k=Q,re&&(Q=1-Q),s.clearDepth(Q))},reset:function(){N=!1,te=null,L=null,k=null,re=!1}}}function i(){let N=!1,re=null,te=null,L=null,k=null,Q=null,he=null,oe=null,Z=null;return{setTest:function(me){N||(me?be(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(me){re!==me&&!N&&(s.stencilMask(me),re=me)},setFunc:function(me,Ne,fe){(te!==me||L!==Ne||k!==fe)&&(s.stencilFunc(me,Ne,fe),te=me,L=Ne,k=fe)},setOp:function(me,Ne,fe){(Q!==me||he!==Ne||oe!==fe)&&(s.stencilOp(me,Ne,fe),Q=me,he=Ne,oe=fe)},setLocked:function(me){N=me},setClear:function(me){Z!==me&&(s.clearStencil(me),Z=me)},reset:function(){N=!1,re=null,te=null,L=null,k=null,Q=null,he=null,oe=null,Z=null}}}let r=new t,a=new n,o=new i,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],b=null,g=!1,m=null,y=null,_=null,v=null,w=null,S=null,x=null,M=new Ke(0,0,0),D=0,P=!1,I=null,F=null,B=null,U=null,H=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,X=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),E=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),E=X>=2);let $=null,K={},ge=s.getParameter(s.SCISSOR_BOX),Re=s.getParameter(s.VIEWPORT),V=new Bt().fromArray(ge),ne=new Bt().fromArray(Re);function de(N,re,te,L){let k=new Uint8Array(4),Q=s.createTexture();s.bindTexture(N,Q),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let he=0;he<te;he++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,L,0,s.RGBA,s.UNSIGNED_BYTE,k):s.texImage2D(re+he,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,k);return Q}let ye={};ye[s.TEXTURE_2D]=de(s.TEXTURE_2D,s.TEXTURE_2D,1),ye[s.TEXTURE_CUBE_MAP]=de(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[s.TEXTURE_2D_ARRAY]=de(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ye[s.TEXTURE_3D]=de(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(s.DEPTH_TEST),a.setFunc(ar),Ue(!1),Me(uh),be(s.CULL_FACE),ue(Ds);function be(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function De(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function _t(N,re){return f[N]!==re?(s.bindFramebuffer(N,re),f[N]=re,N===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=re),N===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=re),!0):!1}function Ie(N,re){let te=p,L=!1;if(N){te=d.get(re),te===void 0&&(te=[],d.set(re,te));let k=N.textures;if(te.length!==k.length||te[0]!==s.COLOR_ATTACHMENT0){for(let Q=0,he=k.length;Q<he;Q++)te[Q]=s.COLOR_ATTACHMENT0+Q;te.length=k.length,L=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,L=!0);L&&s.drawBuffers(te)}function tt(N){return b!==N?(s.useProgram(N),b=N,!0):!1}let et={[Ls]:s.FUNC_ADD,[Lu]:s.FUNC_SUBTRACT,[Fu]:s.FUNC_REVERSE_SUBTRACT};et[Nu]=s.MIN,et[Hu]=s.MAX;let ae={[Bu]:s.ZERO,[ku]:s.ONE,[Ou]:s.SRC_COLOR,[gh]:s.SRC_ALPHA,[$u]:s.SRC_ALPHA_SATURATE,[Wu]:s.DST_COLOR,[zu]:s.DST_ALPHA,[Vu]:s.ONE_MINUS_SRC_COLOR,[xh]:s.ONE_MINUS_SRC_ALPHA,[Xu]:s.ONE_MINUS_DST_COLOR,[Gu]:s.ONE_MINUS_DST_ALPHA,[Yu]:s.CONSTANT_COLOR,[Qu]:s.ONE_MINUS_CONSTANT_COLOR,[Ju]:s.CONSTANT_ALPHA,[qu]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(N,re,te,L,k,Q,he,oe,Z,me){if(N===Ds){g===!0&&(De(s.BLEND),g=!1);return}if(g===!1&&(be(s.BLEND),g=!0),N!==Du){if(N!==m||me!==P){if((y!==Ls||w!==Ls)&&(s.blendEquation(s.FUNC_ADD),y=Ls,w=Ls),me)switch(N){case Sr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fh:s.blendFunc(s.ONE,s.ONE);break;case ph:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:je("WebGLState: Invalid blending: ",N);break}else switch(N){case Sr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ph:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",N);break}_=null,v=null,S=null,x=null,M.set(0,0,0),D=0,m=N,P=me}return}k=k||re,Q=Q||te,he=he||L,(re!==y||k!==w)&&(s.blendEquationSeparate(et[re],et[k]),y=re,w=k),(te!==_||L!==v||Q!==S||he!==x)&&(s.blendFuncSeparate(ae[te],ae[L],ae[Q],ae[he]),_=te,v=L,S=Q,x=he),(oe.equals(M)===!1||Z!==D)&&(s.blendColor(oe.r,oe.g,oe.b,Z),M.copy(oe),D=Z),m=N,P=!1}function xe(N,re){N.side===dn?De(s.CULL_FACE):be(s.CULL_FACE);let te=N.side===hn;re&&(te=!te),Ue(te),N.blending===Sr&&N.transparent===!1?ue(Ds):ue(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let L=N.stencilWrite;o.setTest(L),L&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Pe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?be(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function Me(N){N!==Cu?(be(s.CULL_FACE),N!==F&&(N===uh?s.cullFace(s.BACK):N===Iu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),F=N}function Be(N){N!==B&&(E&&s.lineWidth(N),B=N)}function Pe(N,re,te){N?(be(s.POLYGON_OFFSET_FILL),(U!==re||H!==te)&&(U=re,H=te,a.getReversed()&&(re=-re,te=-te),s.polygonOffset(re,te))):De(s.POLYGON_OFFSET_FILL)}function qe(N){N?be(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function dt(N){N===void 0&&(N=s.TEXTURE0+W-1),$!==N&&(s.activeTexture(N),$=N)}function yt(N,re,te){te===void 0&&($===null?te=s.TEXTURE0+W-1:te=$);let L=K[te];L===void 0&&(L={type:void 0,texture:void 0},K[te]=L),(L.type!==N||L.texture!==re)&&($!==te&&(s.activeTexture(te),$=te),s.bindTexture(N,re||ye[N]),L.type=N,L.texture=re)}function G(){let N=K[$];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ot(){try{s.compressedTexImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function lt(){try{s.compressedTexImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function Tt(){try{s.texSubImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function Ee(){try{s.texSubImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function Dt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function Ye(){try{s.compressedTexSubImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function Ze(){try{s.texStorage2D(...arguments)}catch(N){je("WebGLState:",N)}}function C(){try{s.texStorage3D(...arguments)}catch(N){je("WebGLState:",N)}}function A(){try{s.texImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function J(){try{s.texImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function pe(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function le(N,re){u[N]!==re&&(s.pixelStorei(N,re),u[N]=re)}function Se(N){V.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),V.copy(N))}function _e(N){ne.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),ne.copy(N))}function ie(N,re){let te=l.get(re);te===void 0&&(te=new WeakMap,l.set(re,te));let L=te.get(N);L===void 0&&(L=s.getUniformBlockIndex(re,N.name),s.uniformBlockBinding(re,L,L),te.set(N,L))}function se(N,re,te){let k=l.get(re).get(N);c[k]!==te&&(s.bindBufferBase(s.UNIFORM_BUFFER,k,te),c[k]=te)}function Te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,K={},f={},c={},d=new WeakMap,p=[],b=null,g=!1,m=null,y=null,_=null,v=null,w=null,S=null,x=null,M=new Ke(0,0,0),D=0,P=!1,I=null,F=null,B=null,U=null,H=null,V.set(0,0,s.canvas.width,s.canvas.height),ne.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:De,bindFramebuffer:_t,drawBuffers:Ie,useProgram:tt,setBlending:ue,setMaterial:xe,setFlipSided:Ue,setCullFace:Me,setLineWidth:Be,setPolygonOffset:Pe,setScissorTest:qe,activeTexture:dt,bindTexture:yt,unbindTexture:G,compressedTexImage2D:Ot,compressedTexImage3D:lt,texImage2D:A,texImage3D:J,pixelStorei:le,getParameter:pe,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:Ze,texStorage3D:C,texSubImage2D:Tt,texSubImage3D:Ee,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Ye,scissor:Se,viewport:_e,reset:Te}}function Gy(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,b=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,A){return g?new OffscreenCanvas(C,A):ra("canvas")}function y(C,A,J){let pe=1,le=Ze(C);if((le.width>J||le.height>J)&&(pe=J/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Se=Math.floor(pe*le.width),_e=Math.floor(pe*le.height);f===void 0&&(f=m(Se,_e));let ie=A?m(Se,_e):f;return ie.width=Se,ie.height=_e,ie.getContext("2d").drawImage(C,0,0,Se,_e),Je("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Se+"x"+_e+")."),ie}else return"data"in C&&Je("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),C;return C}function _(C){return C.generateMipmaps}function v(C){s.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(C,A,J,pe,le,Se=!1){if(C!==null){if(s[C]!==void 0)return s[C];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _e;pe&&(_e=e.get("EXT_texture_norm16"),_e||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=A;if(A===s.RED&&(J===s.FLOAT&&(ie=s.R32F),J===s.HALF_FLOAT&&(ie=s.R16F),J===s.UNSIGNED_BYTE&&(ie=s.R8),J===s.UNSIGNED_SHORT&&_e&&(ie=_e.R16_EXT),J===s.SHORT&&_e&&(ie=_e.R16_SNORM_EXT)),A===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(ie=s.R8UI),J===s.UNSIGNED_SHORT&&(ie=s.R16UI),J===s.UNSIGNED_INT&&(ie=s.R32UI),J===s.BYTE&&(ie=s.R8I),J===s.SHORT&&(ie=s.R16I),J===s.INT&&(ie=s.R32I)),A===s.RG&&(J===s.FLOAT&&(ie=s.RG32F),J===s.HALF_FLOAT&&(ie=s.RG16F),J===s.UNSIGNED_BYTE&&(ie=s.RG8),J===s.UNSIGNED_SHORT&&_e&&(ie=_e.RG16_EXT),J===s.SHORT&&_e&&(ie=_e.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(ie=s.RG8UI),J===s.UNSIGNED_SHORT&&(ie=s.RG16UI),J===s.UNSIGNED_INT&&(ie=s.RG32UI),J===s.BYTE&&(ie=s.RG8I),J===s.SHORT&&(ie=s.RG16I),J===s.INT&&(ie=s.RG32I)),A===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),J===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),J===s.UNSIGNED_INT&&(ie=s.RGB32UI),J===s.BYTE&&(ie=s.RGB8I),J===s.SHORT&&(ie=s.RGB16I),J===s.INT&&(ie=s.RGB32I)),A===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),J===s.UNSIGNED_INT&&(ie=s.RGBA32UI),J===s.BYTE&&(ie=s.RGBA8I),J===s.SHORT&&(ie=s.RGBA16I),J===s.INT&&(ie=s.RGBA32I)),A===s.RGB&&(J===s.UNSIGNED_SHORT&&_e&&(ie=_e.RGB16_EXT),J===s.SHORT&&_e&&(ie=_e.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(ie=s.R11F_G11F_B10F)),A===s.RGBA){let se=Se?sa:xt.getTransfer(le);J===s.FLOAT&&(ie=s.RGBA32F),J===s.HALF_FLOAT&&(ie=s.RGBA16F),J===s.UNSIGNED_BYTE&&(ie=se===wt?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&_e&&(ie=_e.RGBA16_EXT),J===s.SHORT&&_e&&(ie=_e.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(C,A){let J;return C?A===null||A===Gn||A===Ns?J=s.DEPTH24_STENCIL8:A===ei?J=s.DEPTH32F_STENCIL8:A===Tr&&(J=s.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Gn||A===Ns?J=s.DEPTH_COMPONENT24:A===ei?J=s.DEPTH_COMPONENT32F:A===Tr&&(J=s.DEPTH_COMPONENT16),J}function M(C,A){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==rn&&C.minFilter!==an?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function D(C){let A=new WeakRef(C);n.get(C).__ref=A,p.add(A),b.register(C,A,A)}function P(C){let A=n.get(C).__ref;A!==void 0&&(p.delete(A),b.unregister(A))}function I(C){B(C.target)}function F(C){U(C.target)}function B(C){C.removeEventListener("dispose",I),P(C),W(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function U(C){C.removeEventListener("dispose",F),P(C),X(C)}function H(){for(let C of p){let A=C.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):B(A))}p.clear(),u.clear()}function W(C){let A=n.get(C);if(A.__webglInit===void 0)return;let J=C.source,pe=d.get(J);if(pe){let le=pe[A.__cacheKey];le.usedTimes--,le.usedTimes===0&&E(C),Object.keys(pe).length===0&&d.delete(J)}n.remove(C)}function E(C){let A=n.get(C);s.deleteTexture(A.__webglTexture);let J=C.source,pe=d.get(J);delete pe[A.__cacheKey],a.memory.textures--}function X(C){let A=n.get(C);A.__depthDisposeCallback&&A.__depthDisposeCallback();let J=C.depthTexture;if(J&&J.renderTarget===C&&B(J),C.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(A.__webglFramebuffer[le]))for(let Se=0;Se<A.__webglFramebuffer[le].length;Se++)s.deleteFramebuffer(A.__webglFramebuffer[le][Se]);else s.deleteFramebuffer(A.__webglFramebuffer[le]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[le])}else{if(Array.isArray(A.__webglFramebuffer))for(let le=0;le<A.__webglFramebuffer.length;le++)s.deleteFramebuffer(A.__webglFramebuffer[le]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let le=0;le<A.__webglColorRenderbuffer.length;le++)A.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[le]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let pe=C.textures;for(let le=0,Se=pe.length;le<Se;le++){let _e=n.get(pe[le]);_e.__webglTexture&&(s.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(pe[le])}n.remove(C)}let O=0;function $(){O=0}function K(){return O}function ge(C){O=C}function Re(){let C=O;return C>=i.maxTextures&&Je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,C}function V(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.mipmapsAutoUpdate),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function ne(C,A){let J=n.get(C);if(C.isVideoTexture&&Dt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&J.__version!==C.version){let pe=C.image;if(pe===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(J,C,A);return}}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+A)}function de(C,A){let J=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){xe(J,C,A);return}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+A)}function ye(C,A){let J=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){xe(J,C,A);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+A)}function be(C,A){let J=n.get(C);if(C.version>0&&J.__version!==C.version){Ue(J,C,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+A)}let De={[or]:s.REPEAT,[yi]:s.CLAMP_TO_EDGE,[Wo]:s.MIRRORED_REPEAT},_t={[rn]:s.NEAREST,[Ku]:s.NEAREST_MIPMAP_NEAREST,[Na]:s.NEAREST_MIPMAP_LINEAR,[an]:s.LINEAR,[bc]:s.LINEAR_MIPMAP_NEAREST,[ki]:s.LINEAR_MIPMAP_LINEAR},Ie={[sf]:s.NEVER,[Fh]:s.ALWAYS,[rf]:s.LESS,[Dh]:s.LEQUAL,[af]:s.EQUAL,[Lh]:s.GEQUAL,[of]:s.GREATER,[cf]:s.NOTEQUAL};function tt(C,A){if(A.type===ei&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===an||A.magFilter===bc||A.magFilter===Na||A.magFilter===ki||A.minFilter===an||A.minFilter===bc||A.minFilter===Na||A.minFilter===ki)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,De[A.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,De[A.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,De[A.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,_t[A.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,_t[A.minFilter]),A.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Ie[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===rn||A.minFilter!==Na&&A.minFilter!==ki||A.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function et(C,A){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",I),D(A));let pe=A.source,le=d.get(pe);le===void 0&&(le={},d.set(pe,le));let Se=V(A);if(Se!==C.__cacheKey){le[Se]===void 0&&(le[Se]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,J=!0),le[Se].usedTimes++;let _e=le[C.__cacheKey];_e!==void 0&&(le[C.__cacheKey].usedTimes--,_e.usedTimes===0&&E(A)),C.__cacheKey=Se,C.__webglTexture=le[Se].texture}return J}function ae(C,A,J){return Math.floor(Math.floor(C/J)/A)}function ue(C,A,J,pe){let Se=C.updateRanges;if(Se.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,J,pe,A.data);else{Se.sort((N,re)=>N.start-re.start);let _e=0;for(let N=1;N<Se.length;N++){let re=Se[_e],te=Se[N],L=re.start+re.count,k=ae(te.start,A.width,4),Q=ae(re.start,A.width,4);te.start<=L+1&&k===Q&&ae(te.start+te.count-1,A.width,4)===k?re.count=Math.max(re.count,te.start+te.count-re.start):(++_e,Se[_e]=te)}Se.length=_e+1;let ie=t.getParameter(s.UNPACK_ROW_LENGTH),se=t.getParameter(s.UNPACK_SKIP_PIXELS),Te=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let N=0,re=Se.length;N<re;N++){let te=Se[N],L=Math.floor(te.start/4),k=Math.ceil(te.count/4),Q=L%A.width,he=Math.floor(L/A.width),oe=k,Z=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(s.UNPACK_SKIP_ROWS,he),t.texSubImage2D(s.TEXTURE_2D,0,Q,he,oe,Z,J,pe,A.data)}C.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ie),t.pixelStorei(s.UNPACK_SKIP_PIXELS,se),t.pixelStorei(s.UNPACK_SKIP_ROWS,Te)}}function xe(C,A,J){let pe=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pe=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pe=s.TEXTURE_3D);let le=et(C,A),Se=A.source;t.bindTexture(pe,C.__webglTexture,s.TEXTURE0+J);let _e=n.get(Se);if(Se.version!==_e.__version||le===!0){if(t.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Z=xt.getPrimaries(xt.workingColorSpace),me=A.colorSpace===Vi?null:xt.getPrimaries(A.colorSpace),Ne=A.colorSpace===Vi||Z===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let se=y(A.image,!1,i.maxTextureSize);se=Ye(A,se);let Te=r.convert(A.format,A.colorSpace),N=r.convert(A.type),re=S(A.internalFormat,Te,N,A.normalized,A.colorSpace,A.isVideoTexture);tt(pe,A);let te,L=A.mipmaps,k=A.isVideoTexture!==!0,Q=_e.__version===void 0||le===!0,he=Se.dataReady,oe=M(A,se);if(A.isDepthTexture)re=x(A.format===Oi,A.type),Q&&(k?t.texStorage2D(s.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,re,se.width,se.height,0,Te,N,null));else if(A.isDataTexture)if(L.length>0){k&&Q&&t.texStorage2D(s.TEXTURE_2D,oe,re,L[0].width,L[0].height);for(let Z=0,me=L.length;Z<me;Z++)te=L[Z],k?he&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,te.width,te.height,Te,N,te.data):t.texImage2D(s.TEXTURE_2D,Z,re,te.width,te.height,0,Te,N,te.data);A.generateMipmaps=!1}else k?(Q&&t.texStorage2D(s.TEXTURE_2D,oe,re,se.width,se.height),he&&ue(A,se,Te,N)):t.texImage2D(s.TEXTURE_2D,0,re,se.width,se.height,0,Te,N,se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){k&&Q&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,re,L[0].width,L[0].height,se.depth);for(let Z=0,me=L.length;Z<me;Z++)if(te=L[Z],A.format!==ui)if(Te!==null)if(k){if(he)if(A.layerUpdates.size>0){let Ne=Xh(te.width,te.height,A.format,A.type);for(let fe of A.layerUpdates){let $e=te.data.subarray(fe*Ne/te.data.BYTES_PER_ELEMENT,(fe+1)*Ne/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,fe,te.width,te.height,1,Te,$e)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,te.width,te.height,se.depth,Te,te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,re,te.width,te.height,se.depth,0,te.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?he&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,te.width,te.height,se.depth,Te,N,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Z,re,te.width,te.height,se.depth,0,Te,N,te.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{k&&Q&&t.texStorage2D(s.TEXTURE_2D,oe,re,L[0].width,L[0].height);for(let Z=0,me=L.length;Z<me;Z++)te=L[Z],A.format!==ui?Te!==null?k?he&&t.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,te.width,te.height,Te,te.data):t.compressedTexImage2D(s.TEXTURE_2D,Z,re,te.width,te.height,0,te.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?he&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,te.width,te.height,Te,N,te.data):t.texImage2D(s.TEXTURE_2D,Z,re,te.width,te.height,0,Te,N,te.data)}else if(A.isDataArrayTexture)if(k){if(Q&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,re,se.width,se.height,se.depth),he)if(A.layerUpdates.size>0){let Z=Xh(se.width,se.height,A.format,A.type);for(let me of A.layerUpdates){let Ne=se.data.subarray(me*Z/se.data.BYTES_PER_ELEMENT,(me+1)*Z/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,se.width,se.height,1,Te,N,Ne)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Te,N,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,Te,N,se.data);else if(A.isData3DTexture)k?(Q&&t.texStorage3D(s.TEXTURE_3D,oe,re,se.width,se.height,se.depth),he&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Te,N,se.data)):t.texImage3D(s.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,Te,N,se.data);else if(A.isFramebufferTexture){if(Q)if(k)t.texStorage2D(s.TEXTURE_2D,oe,re,se.width,se.height);else{let Z=se.width,me=se.height;for(let Ne=0;Ne<oe;Ne++)t.texImage2D(s.TEXTURE_2D,Ne,re,Z,me,0,Te,N,null),Z>>=1,me>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in s){let Z=s.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),se.parentNode!==Z){Z.appendChild(se),u.add(A),Z.onpaint=me=>{let Ne=me.changedElements;for(let fe of u)Ne.includes(fe.image)&&(fe.needsUpdate=!0)},Z.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,se);else{let Ne=s.RGBA,fe=s.RGBA,$e=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ne,fe,$e,se)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(L.length>0){if(k&&Q){let Z=Ze(L[0]);t.texStorage2D(s.TEXTURE_2D,oe,re,Z.width,Z.height)}for(let Z=0,me=L.length;Z<me;Z++)te=L[Z],k?he&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,Te,N,te):t.texImage2D(s.TEXTURE_2D,Z,re,Te,N,te);A.generateMipmaps=!1}else if(k){if(Q){let Z=Ze(se);t.texStorage2D(s.TEXTURE_2D,oe,re,Z.width,Z.height)}he&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,N,se)}else t.texImage2D(s.TEXTURE_2D,0,re,Te,N,se);_(A)&&A.mipmapsAutoUpdate===!0&&v(pe),_e.__version=Se.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Ue(C,A,J){if(A.image.length!==6)return;let pe=et(C,A),le=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+J);let Se=n.get(le);if(le.version!==Se.__version||pe===!0){t.activeTexture(s.TEXTURE0+J);let _e=xt.getPrimaries(xt.workingColorSpace),ie=A.colorSpace===Vi?null:xt.getPrimaries(A.colorSpace),se=A.colorSpace===Vi||_e===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Te=A.isCompressedTexture||A.image[0].isCompressedTexture,N=A.image[0]&&A.image[0].isDataTexture,re=[];for(let fe=0;fe<6;fe++)!Te&&!N?re[fe]=y(A.image[fe],!0,i.maxCubemapSize):re[fe]=N?A.image[fe].image:A.image[fe],re[fe]=Ye(A,re[fe]);let te=re[0],L=r.convert(A.format,A.colorSpace),k=r.convert(A.type),Q=S(A.internalFormat,L,k,A.normalized,A.colorSpace),he=A.isVideoTexture!==!0,oe=Se.__version===void 0||pe===!0,Z=le.dataReady,me=M(A,te);tt(s.TEXTURE_CUBE_MAP,A);let Ne;if(A.isDepthTexture){if(Q=x(A.format===Oi,A.type),oe)if(he)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Q,te.width,te.height);else for(let fe=0;fe<6;fe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Q,te.width,te.height,0,L,k,null)}else if(Te){he&&oe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,me,Q,te.width,te.height);for(let fe=0;fe<6;fe++){Ne=re[fe].mipmaps;for(let $e=0;$e<Ne.length;$e++){let ke=Ne[$e];A.format!==ui?L!==null?he?Z&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,$e,0,0,ke.width,ke.height,L,ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,$e,Q,ke.width,ke.height,0,ke.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?Z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,$e,0,0,ke.width,ke.height,L,k,ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,$e,Q,ke.width,ke.height,0,L,k,ke.data)}}}else{if(Ne=A.mipmaps,he&&oe){Ne.length>0&&me++;let fe=Ze(re[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,me,Q,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(N){he?Z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,re[fe].width,re[fe].height,L,k,re[fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Q,re[fe].width,re[fe].height,0,L,k,re[fe].data);for(let $e=0;$e<Ne.length;$e++){let pt=Ne[$e].image[fe].image;he?Z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,$e+1,0,0,pt.width,pt.height,L,k,pt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,$e+1,Q,pt.width,pt.height,0,L,k,pt.data)}}else{he?Z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,L,k,re[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Q,L,k,re[fe]);for(let $e=0;$e<Ne.length;$e++){let ke=Ne[$e];he?Z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,$e+1,0,0,L,k,ke.image[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,$e+1,Q,L,k,ke.image[fe])}}}_(A)&&A.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),Se.__version=le.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Me(C,A,J,pe,le,Se){let _e=r.convert(J.format,J.colorSpace),ie=r.convert(J.type),se=S(J.internalFormat,_e,ie,J.normalized,J.colorSpace),Te=n.get(A),N=n.get(J);if(N.__renderTarget=A,!Te.__hasExternalTextures){let re=Math.max(1,A.width>>Se),te=Math.max(1,A.height>>Se);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,Se,se,re,te,A.depth,0,_e,ie,null):t.texImage2D(le,Se,se,re,te,0,_e,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),Ee(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,le,N.__webglTexture,0,Tt(A)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pe,le,N.__webglTexture,Se),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(C,A,J){if(s.bindRenderbuffer(s.RENDERBUFFER,C),A.depthBuffer){let pe=A.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,Se=x(A.stencilBuffer,le),_e=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ee(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt(A),Se,A.width,A.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt(A),Se,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Se,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,C)}else{let pe=A.textures;for(let le=0;le<pe.length;le++){let Se=pe[le],_e=r.convert(Se.format,Se.colorSpace),ie=r.convert(Se.type),se=S(Se.internalFormat,_e,ie,Se.normalized,Se.colorSpace);Ee(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt(A),se,A.width,A.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt(A),se,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,se,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(C,A,J){let pe=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(A.depthTexture);le.__renderTarget=A;let Se=pe?A.depthTexture.image[0]:A.depthTexture.image;(!le.__webglTexture||Se.width!==A.width||Se.height!==A.height)&&(Se.width=A.width,Se.height=A.height,A.depthTexture.needsUpdate=!0),pe?be(A.depthTexture,0):ne(A.depthTexture,0);let _e=le.__webglTexture,ie=Tt(A),se=pe?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,Te=A.depthTexture.format===Oi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===Hi)Ee(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,se,_e,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,Te,se,_e,0);else if(A.depthTexture.format===Oi)Ee(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,se,_e,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,Te,se,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(C){let A=n.get(C),J=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let pe=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pe){let le=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),A.__depthDisposeCallback=le}A.__boundDepthTexture=pe}if(C.depthTexture&&!A.__autoAllocateDepthBuffer)if(J)for(let pe=0;pe<6;pe++)Pe(A.__webglFramebuffer[pe],C,pe);else C.texture.mipmaps.length>0?Pe(A.__webglFramebuffer[0],C,0):Pe(A.__webglFramebuffer,C,0);else if(J){A.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[pe]),A.__webglDepthbuffer[pe]===void 0)A.__webglDepthbuffer[pe]=s.createRenderbuffer(),Be(A.__webglDepthbuffer[pe],C,!1);else{let le=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=A.__webglDepthbuffer[pe];s.bindRenderbuffer(s.RENDERBUFFER,Se),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,Se)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Be(A.__webglDepthbuffer,C,!1);else{let le=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Se),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,Se)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function dt(C,A,J){let pe=n.get(C);A!==void 0&&Me(pe.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&qe(C)}function yt(C){let A=C.texture,J=n.get(C),pe=n.get(A);C.addEventListener("dispose",F),D(C);let le=C.textures,Se=C.isWebGLCubeRenderTarget===!0,_e=le.length>1;if(_e||(pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture()),pe.__version=A.version,a.memory.textures++),Se){J.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0){J.__webglFramebuffer[ie]=[];for(let se=0;se<A.mipmaps.length;se++)J.__webglFramebuffer[ie][se]=s.createFramebuffer()}else J.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(A.mipmaps.length>0){J.__webglFramebuffer=[];for(let ie=0;ie<A.mipmaps.length;ie++)J.__webglFramebuffer[ie]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(_e)for(let ie=0,se=le.length;ie<se;ie++){let Te=n.get(le[ie]);Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&Ee(C)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ie=0;ie<le.length;ie++){let se=le[ie];J.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[ie]);let Te=r.convert(se.format,se.colorSpace),N=r.convert(se.type),re=S(se.internalFormat,Te,N,se.normalized,se.colorSpace,C.isXRRenderTarget===!0),te=Tt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,re,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,J.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),Be(J.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Se){t.bindTexture(s.TEXTURE_CUBE_MAP,pe.__webglTexture),tt(s.TEXTURE_CUBE_MAP,A);for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)Me(J.__webglFramebuffer[ie][se],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else Me(J.__webglFramebuffer[ie],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);_(A)?v(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ie=0,se=le.length;ie<se;ie++){let Te=le[ie],N=n.get(Te),re=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(re=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(re,N.__webglTexture),tt(re,Te),Me(J.__webglFramebuffer,C,Te,s.COLOR_ATTACHMENT0+ie,re,0),_(Te)&&v(re)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,pe.__webglTexture),tt(ie,A),A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)Me(J.__webglFramebuffer[se],C,A,s.COLOR_ATTACHMENT0,ie,se);else Me(J.__webglFramebuffer,C,A,s.COLOR_ATTACHMENT0,ie,0);_(A)?v(ie):A.mipmaps.length>0&&s.texParameteri(ie,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&qe(C)}function G(C){let A=C.textures;for(let J=0,pe=A.length;J<pe;J++){let le=A[J];if(_(le)&&le.mipmapsAutoUpdate===!0){let Se=w(C),_e=n.get(le).__webglTexture;t.bindTexture(Se,_e),v(Se),t.unbindTexture()}}}let Ot=[];function lt(C){if(C.samples>0){if(Ee(C)===!1){let A=C.textures,J=C.width,pe=C.height,le=s.COLOR_BUFFER_BIT,Se=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=n.get(C),ie=A.length>1;if(ie)for(let Te=0;Te<A.length;Te++)t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Te=0;Te<A.length;Te++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_e.__webglColorRenderbuffer[Te]);let N=n.get(A[Te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,J,pe,0,0,J,pe,le,s.NEAREST),c===!0&&(Ot.length=0,Ot.push(s.COLOR_ATTACHMENT0+Te),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ot.push(Se),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ot))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let Te=0;Te<A.length;Te++){t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,_e.__webglColorRenderbuffer[Te]);let N=n.get(A[Te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,N,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let A=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Tt(C){return Math.min(i.maxSamples,C.samples)}function Ee(C){let A=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Dt(C){let A=a.render.frame;h.get(C)!==A&&(h.set(C,A),C.update())}function Ye(C,A){let J=C.colorSpace,pe=C.format,le=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==ia&&J!==Vi&&(xt.getTransfer(J)===wt?(pe!==ui||le!==Fn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",J)),A}function Ze(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Re,this.resetTextureUnits=$,this.getTextureUnits=K,this.setTextureUnits=ge,this.setTexture2D=ne,this.setTexture2DArray=de,this.setTexture3D=ye,this.setTextureCube=be,this.rebindTextures=dt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Ee,this.dispose=H}function Wy(s,e){function t(n,i=Vi){let r,a=xt.getTransfer(i);if(n===Fn)return s.UNSIGNED_BYTE;if(n===_c)return s.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return s.BYTE;if(n===Rh)return s.SHORT;if(n===Tr)return s.UNSIGNED_SHORT;if(n===yc)return s.INT;if(n===Gn)return s.UNSIGNED_INT;if(n===ei)return s.FLOAT;if(n===Wn)return s.HALF_FLOAT;if(n===Ih)return s.ALPHA;if(n===Uh)return s.RGB;if(n===ui)return s.RGBA;if(n===Hi)return s.DEPTH_COMPONENT;if(n===Oi)return s.DEPTH_STENCIL;if(n===Mc)return s.RED;if(n===Sc)return s.RED_INTEGER;if(n===ps)return s.RG;if(n===Ec)return s.RG_INTEGER;if(n===Tc)return s.RGBA_INTEGER;if(n===Ha||n===Ba||n===ka||n===Oa)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Ac||n===Rc||n===Pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Ic||n===Uc||n===Dc||n===Lc||n===Va||n===Fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Ic)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dc)return r.COMPRESSED_R11_EAC;if(n===Lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Va)return r.COMPRESSED_RG11_EAC;if(n===Fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nc||n===Hc||n===Bc||n===kc||n===Oc||n===Vc||n===zc||n===Gc||n===Wc||n===Xc||n===$c||n===Yc||n===Qc||n===Jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Zc||n===jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===el||n===za||n===tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$y=`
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

}`,ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Un({vertexShader:Xy,fragmentShader:$y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},td=class extends hi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,b=typeof XRWebGLBinding<"u",g=new ed,m={},y=t.getContextAttributes(),_=null,v=null,w=[],S=[],x=new ce,M=null,D=null,P=new bn;P.viewport=new Bt;let I=new bn;I.viewport=new Bt;let F=[P,I],B=new mc,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ne=w[V];return ne===void 0&&(ne=new fr,w[V]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(V){let ne=w[V];return ne===void 0&&(ne=new fr,w[V]=ne),ne.getGripSpace()},this.getHand=function(V){let ne=w[V];return ne===void 0&&(ne=new fr,w[V]=ne),ne.getHandSpace()};function W(V){let ne=S.indexOf(V.inputSource);if(ne===-1)return;let de=w[ne];de!==void 0&&(de.update(V.inputSource,V.frame,l||a),de.dispatchEvent({type:V.type,data:V.inputSource}))}function E(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",E),i.removeEventListener("inputsourceschange",X);for(let V=0;V<w.length;V++){let ne=S[V];ne!==null&&(S[V]=null,w[V].disconnect(ne))}U=null,H=null,g.reset();for(let V in m)delete m[V];if(e.setRenderTarget(_),d=null,f=null,u=null,i=null,v=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),D!==null){let V=D.camera;V.fov=D.fov,V.zoom=D.zoom,V.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",E),i.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ye=null,be=null;y.depth&&(be=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?Oi:Hi,ye=y.stencil?Ns:Gn);let De={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(De),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Cn(f.textureWidth,f.textureHeight,{format:ui,type:Fn,depthTexture:new di(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,de),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Cn(d.framebufferWidth,d.framebufferHeight,{format:ui,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Re.setContext(i),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(V){for(let ne=0;ne<V.removed.length;ne++){let de=V.removed[ne],ye=S.indexOf(de);ye>=0&&(S[ye]=null,w[ye].disconnect(de))}for(let ne=0;ne<V.added.length;ne++){let de=V.added[ne],ye=S.indexOf(de);if(ye===-1){for(let De=0;De<w.length;De++)if(De>=S.length){S.push(de),ye=De;break}else if(S[De]===null){S[De]=de,ye=De;break}if(ye===-1)break}let be=w[ye];be&&be.connect(de)}}function O(V,ne){ne===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ne.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let ne=V.near,de=V.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(de=g.depthFar)),B.near=I.near=P.near=ne,B.far=I.far=P.far=de,(U!==B.near||H!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),U=B.near,H=B.far),B.layers.mask=V.layers.mask|6,P.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;let ye=V.parent,be=B.cameras;O(B,ye);for(let De=0;De<be.length;De++)O(be[De],ye);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&V.isPerspectiveCamera&&(D={camera:V,fov:V.fov,zoom:V.zoom}),$(V,B,ye)};function $(V,ne,de){de===null?V.matrix.copy(ne.matrixWorld):(V.matrix.copy(de.matrixWorld),V.matrix.invert(),V.matrix.multiply(ne.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ne.projectionMatrix),V.projectionMatrixInverse.copy(ne.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=hr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(V){return m[V]};let K=null;function ge(V,ne){if(h=ne.getViewerPose(l||a),p=ne,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ye=!1;de.length!==B.cameras.length&&(B.cameras.length=0,ye=!0);for(let Ie=0;Ie<de.length;Ie++){let tt=de[Ie],et=null;if(d!==null)et=d.getViewport(tt);else{let ue=u.getViewSubImage(f,tt);et=ue.viewport,Ie===0&&(e.setRenderTargetTextures(v,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(v))}let ae=F[Ie];ae===void 0&&(ae=new bn,ae.layers.enable(Ie),ae.viewport=new Bt,F[Ie]=ae),ae.matrix.fromArray(tt.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(tt.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(et.x,et.y,et.width,et.height),Ie===0&&(B.matrix.copy(ae.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ye===!0&&B.cameras.push(ae)}let be=i.enabledFeatures;if(be&&be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let Ie=u.getDepthInformation(de[0]);Ie&&Ie.isValid&&Ie.texture&&g.init(Ie,i.renderState)}if(be&&be.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let Ie=0;Ie<de.length;Ie++){let tt=de[Ie].camera;if(tt){let et=m[tt];et||(et=new pa,m[tt]=et);let ae=u.getCameraImage(tt);et.sourceTexture=ae}}}}for(let de=0;de<w.length;de++){let ye=S[de],be=w[de];ye!==null&&be!==void 0&&be.update(ye,ne,l||a)}K&&K(V,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}let Re=new Xf;Re.setAnimationLoop(ge),this.setAnimationLoop=function(V){K=V},this.dispose=function(){}}},Yy=new ot,tp=new it;tp.set(-1,0,0,0,1,0,0,0,1);function Qy(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,zh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,_,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,y,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===hn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===hn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Yy.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(tp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Jy(s,e,t,n){let i={},r={};function a(y,_){let v=_.program;n.uniformBlockBinding(y,v,i[y.id])}function o(y,_){let v=i[y.id];v===void 0&&(p(y),v=c(y),i[y.id]=v,y.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(y,w);let S=e.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let _=s.createBuffer(),v=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,v,w),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function l(y){let _=i[y.id],v=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,x=v.length;S<x;S++){let M=v[S];if(Array.isArray(M))for(let D=0,P=M.length;D<P;D++)h(M[D],S,D,w);else h(M,S,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,_,v,w){if(f(y,_,v,w)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let D=0;D<x.length;D++){let P=x[D],I=b(P,!0);u(P,y.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function u(y,_,v){typeof y=="number"||typeof y=="boolean"?_[v]=y:y.isMatrix3?(_[v]=y.elements[0],_[v+1]=y.elements[1],_[v+2]=y.elements[2],_[v+3]=0,_[v+4]=y.elements[3],_[v+5]=y.elements[4],_[v+6]=y.elements[5],_[v+7]=0,_[v+8]=y.elements[6],_[v+9]=y.elements[7],_[v+10]=y.elements[8],_[v+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-v),v):y.toArray(_,v)}function f(y,_,v,w){let S=y.value,x=_+"_"+v;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let M=w[x],D=!1;for(let P=0;P<S.length;P++)d(S[P],M,P)===!0&&(D=!0);return D}return d(S,w,x)}function d(y,_,v){if(_[v]===void 0)return typeof y=="number"||typeof y=="boolean"?_[v]=y:ArrayBuffer.isView(y)?_[v]=y.slice():_[v]=y.clone(),!0;{let w=_[v];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return _[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let _=y.uniforms,v=0,w=16;for(let x=0,M=_.length;x<M;x++){let D=Array.isArray(_[x])?_[x]:[_[x]];for(let P=0,I=D.length;P<I;P++){let F=D[P],B=Array.isArray(F.value)?F.value:[F.value],U=Array.isArray(_[x])||Array.isArray(F.value),H=v;for(let E=0,X=B.length;E<X;E++){let O=B[E],$=b(O,U),K=v%w,ge=K%$.boundary,Re=K+ge;v+=ge,Re!==0&&w-Re<$.storage&&(v+=w-Re),E===0&&(H=v),v+=$.storage}let W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((v-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let S=v%w;return S>0&&(v+=w-S),y.__size=v,y.__cache={},this}function b(y,_){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let _=y.target;_.removeEventListener("dispose",g),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:m}}var qy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function Zy(){return Si===null&&(Si=new ha(qy,16,16,ps,Wn),Si.name="DFG_LUT",Si.minFilter=an,Si.magFilter=an,Si.wrapS=yi,Si.wrapT=yi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var ol=class{constructor(e={}){let{canvas:t=hf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Fn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=d,g=new Set([Tc,Ec,Sc]),m=new Set([Fn,Gn,Tr,Ns,_c,vc]),y=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,S=null,x=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,I=!1,F=null,B=null,U=null,H=null;this._outputColorSpace=wn;let W=0,E=0,X=null,O=-1,$=null,K=new Bt,ge=new Bt,Re=null,V=new Ke(0),ne=0,de=t.width,ye=t.height,be=1,De=null,_t=null,Ie=new Bt(0,0,de,ye),tt=new Bt(0,0,de,ye),et=!1,ae=new rs,ue=new Jo,xe=!1,Ue=!1,Me=new ot,Be=new T,Pe=new Bt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function yt(){return X===null?be:1}let G=n;function Ot(R,z){return t.getContext(R,z)}let lt,Tt,Ee,Dt,Ye,Ze,C,A,J,pe,le,Se,_e,ie,se,Te,N,re,te,L,k,Q,he;try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",fe,!1),G===null){let z="webgl2";if(G=Ot(z,R),G===null)throw Ot(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(R){throw t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),je("WebGLRenderer: "+R.message),R}function oe(){lt=new c1(G),lt.init(),k=new Wy(G,lt),Tt=new Zb(G,lt,e,k),Ee=new zy(G,lt),Tt.reversedDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),B=G.createFramebuffer(),U=G.createFramebuffer(),H=G.createFramebuffer(),Dt=new d1(G),Ye=new Ry,Ze=new Gy(G,lt,Ee,Ye,Tt,k,Dt),C=new o1(P),A=new fg(G),Q=new Jb(G,A),J=new l1(G,A,Dt,Q),pe=new f1(G,J,A,Q,Dt),re=new u1(G,Tt,Ze),se=new jb(Ye),le=new Ay(P,C,lt,Tt,Q,se),Se=new Qy(P,Ye),_e=new Cy,ie=new Ny(lt),N=new Qb(P,C,Ee,pe,p,c),Te=new Vy(P,pe,Tt),he=new Jy(G,Dt,Tt,Ee),te=new qb(G,lt,Dt),L=new h1(G,lt,Dt),Dt.programs=le.programs,P.capabilities=Tt,P.extensions=lt,P.properties=Ye,P.renderLists=_e,P.shadowMap=Te,P.state=Ee,P.info=Dt}b!==Fn&&(D=new m1(b,t.width,t.height,o,i,r));let Z=new td(P,G);this.xr=Z,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(R){R!==void 0&&(be=R,this.setSize(de,ye,!1))},this.getSize=function(R){return R.set(de,ye)},this.setSize=function(R,z,ee=!0){if(Z.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}de=R,ye=z,t.width=Math.floor(R*be),t.height=Math.floor(z*be),ee===!0&&(t.style.width=R+"px",t.style.height=z+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(de*be,ye*be).floor()},this.setDrawingBufferSize=function(R,z,ee){de=R,ye=z,be=ee,t.width=Math.floor(R*ee),t.height=Math.floor(z*ee),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(b===Fn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(K)},this.getViewport=function(R){return R.copy(Ie)},this.setViewport=function(R,z,ee,q){R.isVector4?Ie.set(R.x,R.y,R.z,R.w):Ie.set(R,z,ee,q),Ee.viewport(K.copy(Ie).multiplyScalar(yt()).round())},this.getScissor=function(R){return R.copy(tt)},this.setScissor=function(R,z,ee,q){R.isVector4?tt.set(R.x,R.y,R.z,R.w):tt.set(R,z,ee,q),Ee.scissor(ge.copy(tt).multiplyScalar(yt()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(R){Ee.setScissorTest(et=R)},this.setOpaqueSort=function(R){De=R},this.setTransparentSort=function(R){_t=R},this.getClearColor=function(R){return R.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,ee=!0){let q=0;if(R){let j=!1;if(X!==null){let Ae=X.texture.format;j=g.has(Ae)}if(j){let Ae=X.texture.type,Oe=m.has(Ae),we=N.getClearColor(),Fe=N.getClearAlpha(),Ge=we.r,at=we.g,mt=we.b;Oe?(y[0]=Ge,y[1]=at,y[2]=mt,y[3]=Fe,G.clearBufferuiv(G.COLOR,0,y)):(_[0]=Ge,_[1]=at,_[2]=mt,_[3]=Fe,G.clearBufferiv(G.COLOR,0,_))}else q|=G.COLOR_BUFFER_BIT}z&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),N.dispose(),_e.dispose(),ie.dispose(),Ze.dispose(),Ye.dispose(),C.dispose(),pe.dispose(),J.dispose(),Q.dispose(),he.dispose(),le.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",ri),Z.removeEventListener("sessionend",co),Jn.stop()};function me(R){R.preventDefault(),Hh("WebGLRenderer: Context Lost."),I=!0}function Ne(){Hh("WebGLRenderer: Context Restored."),I=!1;let R=Dt.autoReset,z=Te.enabled,ee=Te.autoUpdate,q=Te.needsUpdate,j=Te.type;oe(),Dt.autoReset=R,Te.enabled=z,Te.autoUpdate=ee,Te.needsUpdate=q,Te.type=j}function fe(R){je("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $e(R){let z=R.target;z.removeEventListener("dispose",$e),ke(z)}function ke(R){pt(R),Ye.remove(R)}function pt(R){let z=Ye.get(R).programs;z!==void 0&&(z.forEach(function(ee){le.releaseProgram(ee)}),R.isShaderMaterial&&le.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,ee,q,j,Ae){z===null&&(z=qe);let Oe=j.isMesh&&j.matrixWorld.determinantAffine()<0,we=Fm(R,z,ee,q,j);Ee.setMaterial(q,Oe);let Fe=ee.index,Ge=1;if(q.wireframe===!0){if(Fe=J.getWireframeAttribute(ee),Fe===void 0)return;Ge=2}let at=ee.drawRange,mt=ee.attributes.position,Ve=at.start*Ge,gt=(at.start+at.count)*Ge;Ae!==null&&(Ve=Math.max(Ve,Ae.start*Ge),gt=Math.min(gt,(Ae.start+Ae.count)*Ge)),Fe!==null?(Ve=Math.max(Ve,0),gt=Math.min(gt,Fe.count)):mt!=null&&(Ve=Math.max(Ve,0),gt=Math.min(gt,mt.count));let Xt=gt-Ve;if(Xt<0||Xt===1/0)return;Q.setup(j,q,we,ee,Fe);let Lt,Ut=te;if(Fe!==null&&(Lt=A.get(Fe),Ut=L,Ut.setIndex(Lt)),j.isMesh)q.wireframe===!0?(Ee.setLineWidth(q.wireframeLinewidth*yt()),Ut.setMode(G.LINES)):Ut.setMode(G.TRIANGLES);else if(j.isLine){let pn=q.linewidth;pn===void 0&&(pn=1),Ee.setLineWidth(pn*yt()),j.isLineSegments?Ut.setMode(G.LINES):j.isLineLoop?Ut.setMode(G.LINE_LOOP):Ut.setMode(G.LINE_STRIP)}else j.isPoints?Ut.setMode(G.POINTS):j.isSprite&&Ut.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let pn=j._multiDrawStarts,ze=j._multiDrawCounts,Tn=j._multiDrawCount,St=Fe?A.get(Fe).bytesPerElement:1,vs=Ye.get(q).currentProgram.getUniforms();for(let mn=0;mn<Tn;mn++)vs.setValue(G,"_gl_DrawID",mn),Ut.render(pn[mn]/St,ze[mn])}else if(j.isInstancedMesh)Ut.renderInstances(Ve,Xt,j.count);else if(ee.isInstancedBufferGeometry){let pn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ze=Math.min(ee.instanceCount,pn);Ut.renderInstances(Ve,Xt,ze)}else Ut.render(Ve,Xt)};function Rt(R,z,ee,q){F!==null&&R.isNodeMaterial&&F.setObject(q,R),xe===!0&&se.setState(R,ee,!1),R.transparent===!0&&R.side===dn&&R.forceSinglePass===!1?(R.side=hn,R.needsUpdate=!0,Gr(R,z,q),R.side=fs,R.needsUpdate=!0,Gr(R,z,q),R.side=dn):Gr(R,z,q)}this.compile=function(R,z,ee=null){ee===null&&(ee=R),F!==null&&F.renderStart(R,z,ee),S=ie.get(ee),S.init(z),M.push(S),ee.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),R!==ee&&R.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Ue=this.localClippingEnabled,xe=se.init(this.clippingPlanes,Ue),xe===!0&&se.setGlobalState(this.clippingPlanes,z),F!==null&&Te.render(S.state.shadowsArray,ee,z);let q=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ae=j.material;if(Ae)if(Array.isArray(Ae))for(let Oe=0;Oe<Ae.length;Oe++){let we=Ae[Oe];Rt(we,ee,z,j),q.add(we)}else Rt(Ae,ee,z,j),q.add(Ae)}),S=M.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(R,z,ee=null){let q=this.compile(R,z,ee);return new Promise(j=>{function Ae(){if(q.forEach(function(Oe){let Fe=Ye.get(Oe).currentProgram;(Fe===void 0||Fe.isReady())&&q.delete(Oe)}),q.size===0){j(R);return}setTimeout(Ae,10)}lt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Nt=null;function En(R){Nt&&Nt(R)}function ri(){Jn.stop()}function co(){Jn.start()}let Jn=new Xf;Jn.setAnimationLoop(En),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(R){Nt=R,Z.setAnimationLoop(R),R===null?Jn.stop():Jn.start()},Z.addEventListener("sessionstart",ri),Z.addEventListener("sessionend",co),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(R,z);let ee=Z.enabled===!0&&Z.isPresenting===!0,q=D!==null&&(X===null||ee)&&D.begin(P,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(z),z=Z.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,z,X),S=ie.get(R,M.length),S.init(z),S.state.textureUnits=Ze.getTextureUnits(),M.push(S),Me.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ue.setFromArrayCamera(z):ae.setFromProjectionMatrix(Me,jn,z.reversedDepth),Ue=this.localClippingEnabled,xe=se.init(this.clippingPlanes,Ue),w=_e.get(R,x.length),w.init(),x.push(w),this.info.render.frame++,Z.enabled===!0&&Z.isPresenting===!0){let Oe=P.xr.getDepthSensingMesh();Oe!==null&&qn(Oe,z,-1/0,P.sortObjects)}qn(R,z,0,P.sortObjects),w.finish(),F!==null&&F.updateLights(S.state.lightsArray),P.sortObjects===!0&&w.sort(De,_t),dt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,dt&&N.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),xe===!0&&se.beginShadows();let j=S.state.shadowsArray;if(Te.render(j,R,z),xe===!0&&se.endShadows(),(q&&D.hasRenderPass())===!1){let Oe=w.opaque,we=w.transmissive;if(S.setupLights(),z.isArrayCamera){let Fe=z.cameras;if(we.length>0)for(let Ge=0,at=Fe.length;Ge<at;Ge++){let mt=Fe[Ge];Gd(Oe,we,R,mt)}dt&&N.render(R);for(let Ge=0,at=Fe.length;Ge<at;Ge++){let mt=Fe[Ge];zd(w,R,mt,mt.viewport)}}else we.length>0&&Gd(Oe,we,R,z),dt&&N.render(R),zd(w,R,z)}X!==null&&E===0&&(Ze.updateMultisampleRenderTarget(X),Ze.updateRenderTargetMipmap(X)),q&&D.end(P),R.isScene===!0&&R.onAfterRender(P,R,z),Q.resetDefaultState(),O=-1,$=null,M.pop(),M.length>0?(S=M[M.length-1],Ze.setTextureUnits(S.state.textureUnits),xe===!0&&se.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,F!==null&&F.renderEnd()};function qn(R,z,ee,q){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Oe=z.isArrayCamera?ue:ae;if(!R.frustumCulled||R.intersectsFrustum(Oe)){q&&Pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Me);let we=pe.update(R),Fe=R.material;Fe.visible&&w.push(R,we,Fe,ee,Pe.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Oe=z.isArrayCamera?ue:ae;if(!R.frustumCulled||R.intersectsFrustum(Oe)){let we=pe.update(R),Fe=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pe.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Pe.copy(we.boundingSphere.center)),Pe.applyMatrix4(R.matrixWorld).applyMatrix4(Me)),Array.isArray(Fe)){let Ge=we.groups;for(let at=0,mt=Ge.length;at<mt;at++){let Ve=Ge[at],gt=Fe[Ve.materialIndex];gt&&gt.visible&&w.push(R,we,gt,ee,Pe.z,Ve,z)}}else Fe.visible&&w.push(R,we,Fe,ee,Pe.z,null,z)}}}let Ae=R.children;for(let Oe=0,we=Ae.length;Oe<we;Oe++)qn(Ae[Oe],z,ee,q)}function zd(R,z,ee,q){let{opaque:j,transmissive:Ae,transparent:Oe}=R;S.setupLightsView(ee),xe===!0&&se.setGlobalState(P.clippingPlanes,ee),q&&Ee.viewport(K.copy(q)),j.length>0&&lo(j,z,ee),Ae.length>0&&lo(Ae,z,ee),Oe.length>0&&lo(Oe,z,ee),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Gd(R,z,ee,q){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Ve=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new Cn(1,1,{generateMipmaps:!0,type:Ve?Wn:Fn,minFilter:ki,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ae=S.state.transmissionRenderTarget[q.id],Oe=q.viewport||K;Ae.setSize(Oe.z*P.transmissionResolutionScale,Oe.w*P.transmissionResolutionScale);let we=P.getRenderTarget(),Fe=P.getActiveCubeFace(),Ge=P.getActiveMipmapLevel();P.setRenderTarget(Ae),P.getClearColor(V),ne=P.getClearAlpha(),ne<1&&P.setClearColor(16777215,.5),P.clear(),dt&&N.render(ee);let at=P.toneMapping;P.toneMapping=Mi;let mt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),xe===!0&&se.setGlobalState(P.clippingPlanes,q),lo(R,ee,q),Ze.updateMultisampleRenderTarget(Ae),Ze.updateRenderTargetMipmap(Ae),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let gt=0,Xt=z.length;gt<Xt;gt++){let Lt=z[gt],{object:Ut,geometry:pn,material:ze,group:Tn}=Lt;if(ze.side===dn&&Ut.layers.test(q.layers)){let St=ze.side;ze.side=hn,ze.needsUpdate=!0,Wd(Ut,ee,q,pn,ze,Tn),ze.side=St,ze.needsUpdate=!0,Ve=!0}}Ve===!0&&(Ze.updateMultisampleRenderTarget(Ae),Ze.updateRenderTargetMipmap(Ae))}P.setRenderTarget(we,Fe,Ge),P.setClearColor(V,ne),mt!==void 0&&(q.viewport=mt),P.toneMapping=at}function lo(R,z,ee){let q=z.isScene===!0?z.overrideMaterial:null;for(let j=0,Ae=R.length;j<Ae;j++){let Oe=R[j],{object:we,geometry:Fe,group:Ge}=Oe,at=Oe.material;at.allowOverride===!0&&q!==null&&(at=q),we.layers.test(ee.layers)&&Wd(we,z,ee,Fe,at,Ge)}}function Wd(R,z,ee,q,j,Ae){F!==null&&j.isNodeMaterial&&F.setObject(R,j),R.onBeforeRender(P,z,ee,q,j,Ae),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(P,z,ee,q,R,Ae),j.transparent===!0&&j.side===dn&&j.forceSinglePass===!1?(j.side=hn,j.needsUpdate=!0,P.renderBufferDirect(ee,z,q,j,R,Ae),j.side=fs,j.needsUpdate=!0,P.renderBufferDirect(ee,z,q,j,R,Ae),j.side=dn):P.renderBufferDirect(ee,z,q,j,R,Ae),R.onAfterRender(P,z,ee,q,j,Ae)}function Xd(R){let z=0;for(let ee of R)ee.texture!==null&&z++;return z}function Gr(R,z,ee){z.isScene!==!0&&(z=qe);let q=Ye.get(R),j=S.state.lights,Ae=S.state.shadowsArray,Oe=j.state.version,we=le.getParameters(R,j.state,Ae,z,ee,S.state.lightProbeGridArray),Fe=le.getProgramCacheKey(we),Ge=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let at=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=C.get(R.envMap||q.environment,at),q.envMapRotation=q.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",$e),Ge=new Map,q.programs=Ge,q.programVariants=new Map);let mt=Ge.get(Fe);if(mt!==void 0){if(q.currentProgram===mt&&q.lightsStateVersion===Oe)return Yd(R,we),mt}else we.uniforms=le.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,ee,we),R.onBeforeCompile(we,P),mt=le.acquireProgram(we,Fe),Ge.set(Fe,mt),q.uniforms=we.uniforms;let Ve=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ve.clippingPlanes=se.uniform),Yd(R,we),q.needsLights=Hm(R),q.lightsStateVersion=Oe,q.needsLights&&(Ve.ambientLightColor.value=j.state.ambient,Ve.lightProbe.value=j.state.probe,Ve.sunLights.value=j.state.sun,Ve.sunLightShadows.value=j.state.sunShadow,Ve.directionalLights.value=j.state.directional,Ve.directionalLightShadows.value=j.state.directionalShadow,Ve.spotLights.value=j.state.spot,Ve.spotLightShadows.value=j.state.spotShadow,Ve.rectAreaLights.value=j.state.rectArea,Ve.ltc_1.value=j.state.rectAreaLTC1,Ve.ltc_2.value=j.state.rectAreaLTC2,Ve.pointLights.value=j.state.point,Ve.pointLightShadows.value=j.state.pointShadow,Ve.hemisphereLights.value=j.state.hemi,Ve.sunShadowMatrix.value=j.state.sunShadowMatrix,Ve.sunShadowCascade.value=j.state.sunShadowCascade,Ve.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ve.spotLightMatrix.value=j.state.spotLightMatrix,Ve.spotLightMap.value=j.state.spotLightMap,Ve.pointShadowMatrix.value=j.state.pointShadowMatrix),q.numLightProbeGrids=Xd(S.state.lightProbeGridArray),q.currentProgram=mt,q.uniformsList=null,mt}function Lm(R,z,ee,q,j){let Ae=Ye.get(R),Oe=Ae.currentProgram.id+","+q+","+j,we=Ae.programVariants.get(Oe);return we===void 0?(we=Gr(R,z,ee),Ae.programVariants.set(Oe,we)):(Ae.currentProgram=we,Ae.uniformsList=null,Ae.outputColorSpace=q,Ae.toneMapping=j),we}function $d(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=wr.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Yd(R,z){let ee=Ye.get(R);ee.outputColorSpace=z.outputColorSpace,ee.batching=z.batching,ee.batchingColor=z.batchingColor,ee.instancing=z.instancing,ee.instancingColor=z.instancingColor,ee.instancingMorph=z.instancingMorph,ee.skinning=z.skinning,ee.morphTargets=z.morphTargets,ee.morphNormals=z.morphNormals,ee.morphColors=z.morphColors,ee.morphTargetsCount=z.morphTargetsCount,ee.numClippingPlanes=z.numClippingPlanes,ee.numIntersection=z.numClipIntersection,ee.vertexAlphas=z.vertexAlphas,ee.vertexTangents=z.vertexTangents,ee.toneMapping=z.toneMapping}function Fm(R,z,ee,q,j){z.isScene!==!0&&(z=qe),Ze.resetTextureUnits();let Ae=z.fog,Oe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,we=X===null?P.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:xt.workingColorSpace,Fe=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ge=C.get(q.envMap||Oe,Fe),at=q.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,mt=!!ee.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ve=!!ee.morphAttributes.position,gt=!!ee.morphAttributes.normal,Xt=!!ee.morphAttributes.color,Lt=Mi;q.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Lt=P.toneMapping);let Ut=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,pn=Ut!==void 0?Ut.length:0,ze=Ye.get(q),Tn=S.state.lights;if(xe===!0&&(Ue===!0||R!==$)){let Vt=R===$&&q.id===O;se.setState(q,R,Vt)}let St=!1,vs=!1;q.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Tn.state.version||j.isBatchedMesh&&ze.batching===!1||!j.isBatchedMesh&&ze.batching===!0||j.isBatchedMesh&&ze.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&ze.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&ze.instancing===!1||!j.isInstancedMesh&&ze.instancing===!0||j.isSkinnedMesh&&ze.skinning===!1||!j.isSkinnedMesh&&ze.skinning===!0||j.isInstancedMesh&&ze.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ze.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ze.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ze.instancingMorph===!1&&j.morphTexture!==null||ze.envMap!==Ge||q.fog===!0&&ze.fog!==Ae||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==se.numPlanes||ze.numIntersection!==se.numIntersection)||ze.vertexAlphas!==at||ze.vertexTangents!==mt||ze.morphTargets!==Ve||ze.morphNormals!==gt||ze.morphColors!==Xt||ze.morphTargetsCount!==pn||ze.numLightProbeGrids!==Xd(S.state.lightProbeGridArray)?St=!0:(ze.outputColorSpace!==we||ze.toneMapping!==Lt)&&(vs=!0):(St=!0,ze.__version=q.version);let mn=ze.currentProgram;(St===!0||vs===!0)&&(mn=vs===!0?Lm(q,z,j,we,Lt):Gr(q,z,j),F&&q.isNodeMaterial&&F.onUpdateProgram(q,mn,ze));let ho=!1,qi=!1,Ms=!1,vt=mn.getUniforms(),ln=ze.uniforms;if(Ee.useProgram(mn.program)&&(ho=!0,qi=!0,Ms=!0),q.id!==O&&(O=q.id,qi=!0),ho||$!==R){Ee.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),vt.setValue(G,"projectionMatrix",R.projectionMatrix),vt.setValue(G,"viewMatrix",R.matrixWorldInverse);let nn=vt.map.cameraPosition;nn!==void 0&&nn.setValue(G,Be.setFromMatrixPosition(R.matrixWorld)),Tt.logarithmicDepthBuffer&&vt.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&vt.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),$!==R&&($=R,qi=!0,Ms=!0)}if(ze.needsLights&&(Tn.state.sunShadowMap.length>0&&vt.setValue(G,"sunShadowMap",Tn.state.sunShadowMap,Ze),Tn.state.directionalShadowMap.length>0&&vt.setValue(G,"directionalShadowMap",Tn.state.directionalShadowMap,Ze),Tn.state.spotShadowMap.length>0&&vt.setValue(G,"spotShadowMap",Tn.state.spotShadowMap,Ze),Tn.state.pointShadowMap.length>0&&vt.setValue(G,"pointShadowMap",Tn.state.pointShadowMap,Ze)),j.isSkinnedMesh){vt.setOptional(G,j,"bindMatrix"),vt.setOptional(G,j,"bindMatrixInverse");let Vt=j.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),vt.setValue(G,"boneTexture",Vt.boneTexture,Ze))}j.isBatchedMesh&&(vt.setOptional(G,j,"batchingTexture"),vt.setValue(G,"batchingTexture",j._matricesTexture,Ze),vt.setOptional(G,j,"batchingIdTexture"),vt.setValue(G,"batchingIdTexture",j._indirectTexture,Ze),vt.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&vt.setValue(G,"batchingColorTexture",j._colorsTexture,Ze));let ai=ee.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&re.update(j,ee,mn),(qi||ze.receiveShadow!==j.receiveShadow)&&(ze.receiveShadow=j.receiveShadow,vt.setValue(G,"receiveShadow",j.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(ln.envMapIntensity.value=z.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Zy()),qi){if(vt.setValue(G,"toneMappingExposure",P.toneMappingExposure),ze.needsLights&&Nm(ln,Ms),Ae&&q.fog===!0&&Se.refreshFogUniforms(ln,Ae),Se.refreshMaterialUniforms(ln,q,be,ye,S.state.transmissionRenderTarget[R.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Vt=v,nn=0;for(let Ci of S.state.lightProbeGridArray)Ci.texture!==null&&(Vt.textures[nn]=Ci.texture,Vt.min[nn]=Ci.boundingBox.min,Vt.max[nn]=Ci.boundingBox.max,Vt.resolution[nn]=Ci.resolution,nn++);for(let Ci in Vt)Vt[Ci].length=nn;ln.probesSH.value=Vt.textures,ln.probesMin.value=Vt.min,ln.probesMax.value=Vt.max,ln.probesResolution.value=Vt.resolution}wr.upload(G,$d(ze),ln,Ze)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(wr.upload(G,$d(ze),ln,Ze),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&vt.setValue(G,"center",j.center),vt.setValue(G,"modelViewMatrix",j.modelViewMatrix),vt.setValue(G,"normalMatrix",j.normalMatrix),vt.setValue(G,"modelMatrix",j.matrixWorld),q.uniformsGroups!==void 0){let Vt=q.uniformsGroups;for(let nn=0,Ci=Vt.length;nn<Ci;nn++){let Jd=Vt[nn];he.update(Jd,mn),he.bind(Jd,mn)}}return mn}function Nm(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Hm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,z,ee){let q=Ye.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ye.get(R.texture).__webglTexture=z,Ye.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:ee,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let ee=Ye.get(R);ee.__webglFramebuffer=z,ee.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,ee=0){X=R,W=z,E=ee;let q=null,j=!1,Ae=!1;if(R){let we=Ye.get(R);if(we.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(G.FRAMEBUFFER,we.__webglFramebuffer),K.copy(R.viewport),ge.copy(R.scissor),Re=R.scissorTest,Ee.viewport(K),Ee.scissor(ge),Ee.setScissorTest(Re),O=-1;return}else if(we.__webglFramebuffer===void 0)Ze.setupRenderTarget(R);else if(we.__hasExternalTextures)Ze.rebindTextures(R,Ye.get(R.texture).__webglTexture,Ye.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let at=R.depthTexture;if(we.__boundDepthTexture!==at){if(at!==null&&Ye.has(at)&&(R.width!==at.image.width||R.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(R)}}let Fe=R.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ae=!0);let Ge=Ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[z])?q=Ge[z][ee]:q=Ge[z],j=!0):R.samples>0&&Ze.useMultisampledRTT(R)===!1?q=Ye.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?q=Ge[ee]:q=Ge,K.copy(R.viewport),ge.copy(R.scissor),Re=R.scissorTest}else K.copy(Ie).multiplyScalar(be).floor(),ge.copy(tt).multiplyScalar(be).floor(),Re=et;if(ee!==0&&(q=B),Ee.bindFramebuffer(G.FRAMEBUFFER,q)&&Ee.drawBuffers(R,q),Ee.viewport(K),Ee.scissor(ge),Ee.setScissorTest(Re),j){let we=Ye.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,we.__webglTexture,ee)}else if(Ae){let we=z;for(let Fe=0;Fe<R.textures.length;Fe++){let Ge=Ye.get(R.textures[Fe]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Fe,Ge.__webglTexture,ee,we)}}else if(R!==null&&ee!==0){let we=Ye.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,we.__webglTexture,ee)}O=-1};function Qd(R){let z=Ye.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=Tt.textureFormatReadable(R.format),z.__typeReadable=Tt.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,ee,q,j,Ae,Oe,we=0){if(!(R&&R.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(Fe=Fe[Oe],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Ee.bindFramebuffer(G.FRAMEBUFFER,Fe);try{let Ge=R.textures[we],at=Ge.format,mt=Ge.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+we);let Ve=Qd(Ge);if(Ve.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-q&&ee>=0&&ee<=R.height-j&&G.readPixels(z,ee,q,j,k.convert(at),k.convert(mt),Ae)}finally{let Ge=X!==null?Ye.get(X).__webglFramebuffer:null;Ee.bindFramebuffer(G.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,z,ee,q,j,Ae,Oe,we=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(Fe=Fe[Oe],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(z>=0&&z<=R.width-q&&ee>=0&&ee<=R.height-j){Ee.bindFramebuffer(G.FRAMEBUFFER,Fe);let Ge=R.textures[we],at=Ge.format,mt=Ge.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+we);let Ve=Qd(Ge);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,gt),G.bufferData(G.PIXEL_PACK_BUFFER,Ae.byteLength,G.STREAM_READ),G.readPixels(z,ee,q,j,k.convert(at),k.convert(mt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Xt=X!==null?Ye.get(X).__webglFramebuffer:null;Ee.bindFramebuffer(G.FRAMEBUFFER,Xt);let Lt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await uf(G,Lt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,gt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ae),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(gt),G.deleteSync(Lt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,ee=0){let q=Math.pow(2,-ee),j=Math.floor(R.image.width*q),Ae=Math.floor(R.image.height*q),Oe=z!==null?z.x:0,we=z!==null?z.y:0;Ze.setTexture2D(R,0),G.copyTexSubImage2D(G.TEXTURE_2D,ee,0,0,Oe,we,j,Ae),Ee.unbindTexture()},this.copyTextureToTexture=function(R,z,ee=null,q=null,j=0,Ae=0){let Oe,we,Fe,Ge,at,mt,Ve,gt,Xt,Lt=R.isCompressedTexture?R.mipmaps[Ae]:R.image;if(ee!==null)Oe=ee.max.x-ee.min.x,we=ee.max.y-ee.min.y,Fe=ee.isBox3?ee.max.z-ee.min.z:1,Ge=ee.min.x,at=ee.min.y,mt=ee.isBox3?ee.min.z:0;else{let vt=Math.pow(2,-j);Oe=Math.floor(Lt.width*vt),we=Math.floor(Lt.height*vt),R.isDataArrayTexture?Fe=Lt.depth:R.isData3DTexture?Fe=Math.floor(Lt.depth*vt):Fe=1,Ge=0,at=0,mt=0}q!==null?(Ve=q.x,gt=q.y,Xt=q.z):(Ve=0,gt=0,Xt=0);let Ut=k.convert(z.format),pn=k.convert(z.type),ze;z.isData3DTexture?(Ze.setTexture3D(z,0),ze=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ze.setTexture2DArray(z,0),ze=G.TEXTURE_2D_ARRAY):(Ze.setTexture2D(z,0),ze=G.TEXTURE_2D),Ee.activeTexture(G.TEXTURE0),Ee.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),Ee.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ee.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let Tn=Ee.getParameter(G.UNPACK_ROW_LENGTH),St=Ee.getParameter(G.UNPACK_IMAGE_HEIGHT),vs=Ee.getParameter(G.UNPACK_SKIP_PIXELS),mn=Ee.getParameter(G.UNPACK_SKIP_ROWS),ho=Ee.getParameter(G.UNPACK_SKIP_IMAGES);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,Lt.width),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Lt.height),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,Ge),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,at),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,mt);let qi=R.isDataArrayTexture||R.isData3DTexture,Ms=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let vt=Ye.get(R),ln=Ye.get(z),ai=Ye.get(vt.__renderTarget),Vt=Ye.get(ln.__renderTarget);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,ai.__webglFramebuffer),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let nn=0;nn<Fe;nn++)qi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ye.get(R).__webglTexture,j,mt+nn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ye.get(z).__webglTexture,Ae,Xt+nn)),G.blitFramebuffer(Ge,at,Ge+Oe,at+we,Ve,gt,Ve+Oe,gt+we,G.DEPTH_BUFFER_BIT,G.NEAREST);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||Ye.has(R)){let vt=Ye.get(R),ln=Ye.get(z);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,U),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,H);for(let ai=0;ai<Fe;ai++)qi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,vt.__webglTexture,j,mt+ai):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,vt.__webglTexture,j),Ms?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ln.__webglTexture,Ae,Xt+ai):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ln.__webglTexture,Ae),j!==0?G.blitFramebuffer(Ge,at,Ge+Oe,at+we,Ve,gt,Ve+Oe,gt+we,G.COLOR_BUFFER_BIT,G.NEAREST):Ms?G.copyTexSubImage3D(ze,Ae,Ve,gt,Xt+ai,Ge,at,Oe,we):G.copyTexSubImage2D(ze,Ae,Ve,gt,Ge,at,Oe,we);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ms?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(ze,Ae,Ve,gt,Xt,Oe,we,Fe,Ut,pn,Lt.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(ze,Ae,Ve,gt,Xt,Oe,we,Fe,Ut,Lt.data):G.texSubImage3D(ze,Ae,Ve,gt,Xt,Oe,we,Fe,Ut,pn,Lt):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ae,Ve,gt,Oe,we,Ut,pn,Lt.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ae,Ve,gt,Lt.width,Lt.height,Ut,Lt.data):G.texSubImage2D(G.TEXTURE_2D,Ae,Ve,gt,Oe,we,Ut,pn,Lt);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,Tn),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,St),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,vs),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,mn),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,ho),Ae===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(ze),Ee.unbindTexture()},this.initRenderTarget=function(R){Ye.get(R).__webglFramebuffer===void 0&&Ze.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ze.setTextureCube(R,0):R.isData3DTexture?Ze.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ze.setTexture2DArray(R,0):Ze.setTexture2D(R,0),Ee.unbindTexture()},this.resetState=function(){W=0,E=0,X=null,Ee.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var np={type:"change"},id={type:"start"},sp={type:"end"},hl=new Rs,ip=new An,jy=Math.cos(70*il.DEG2RAD),jt=new T,Nn=2*Math.PI,Et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nd=1e-6,dl=class extends Fa{constructor(e,t=null){super(e,t),this.state=Et.NONE,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ds.ROTATE,MIDDLE:ds.DOLLY,RIGHT:ds.PAN},this.touches={ONE:us.ROTATE,TWO:us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new bt,this._lastTargetPosition=new T,this._quat=new bt().setFromUnitVectors(e.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vr,this._sphericalDelta=new vr,this._scale=1,this._panOffset=new T,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new T,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=e_.bind(this),this._onPointerDown=Ky.bind(this),this._onPointerUp=t_.bind(this),this._onContextMenu=c_.bind(this),this._onMouseWheel=s_.bind(this),this._onKeyDown=r_.bind(this),this._onTouchStart=a_.bind(this),this._onTouchMove=o_.bind(this),this._onMouseDown=n_.bind(this),this._onMouseMove=i_.bind(this),this._interceptControlDown=l_.bind(this),this._interceptControlUp=h_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Et.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(np),this.update(),this.state=Et.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===Et.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Nn:n>Math.PI&&(n-=Nn),i<-Math.PI?i+=Nn:i>Math.PI&&(i-=Nn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=jt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new T(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new T(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(hl.origin.copy(this.object.position),hl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(hl.direction))<jy?this.object.lookAt(this.target):(ip.setFromNormalAndCoplanarPoint(this.object.up,this.target),hl.intersectPlane(ip,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>nd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nd||this._lastTargetPosition.distanceToSquared(this.target)>nd?(this.dispatchEvent(np),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Nn/60*this.autoRotateSpeed*e:Nn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;jt.copy(i).sub(this.target);let r=jt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ky(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function e_(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function t_(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sp),this.state=Et.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function n_(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ds.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Et.DOLLY;break;case ds.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Et.ROTATE}break;case ds.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Et.PAN}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(id)}function i_(s){switch(this.state){case Et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function s_(s){this.enabled===!1||this.enableZoom===!1||this.state!==Et.NONE||(s.preventDefault(),this.dispatchEvent(id),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(sp))}function r_(s){this.enabled!==!1&&this._handleKeyDown(s)}function a_(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case us.ROTATE:if(this.enableRotate===!1){this.state=Et.NONE;break}this._handleTouchStartRotate(s),this.state=Et.TOUCH_ROTATE;break;case us.PAN:if(this.enablePan===!1){this.state=Et.NONE;break}this._handleTouchStartPan(s),this.state=Et.TOUCH_PAN;break;default:this.state=Et.NONE}break;case 2:switch(this.touches.TWO){case us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Et.TOUCH_DOLLY_PAN;break;case us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Et.TOUCH_DOLLY_ROTATE;break;default:this.state=Et.NONE}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(id)}function o_(s){switch(this._trackPointer(s),this.state){case Et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Et.NONE}}function c_(s){this.enabled!==!1&&s.preventDefault()}function l_(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function h_(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var rp=()=>({focusY:.5,focusHalf:.12,focusSoft:.3,blur:1,farStart:40,farEnd:70,exposure:1,outline:1,ao:1,bloom:.25,saturation:1.12,vignette:.35,flash:0,fade:0}),ul=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,ap=`
uniform sampler2D tDepth;
uniform float cameraNear;
uniform float cameraFar;
float viewDist(vec2 uv) {
  float d = texture2D(tDepth, uv).x;
  return (cameraNear * cameraFar) / ((cameraFar - cameraNear) * d - cameraFar) * -1.0;
}
`,d_=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tColor;
uniform vec2 texel;
uniform float thickness;
uniform float outline;
uniform float aoStrength;
uniform vec2 lightDir2;
uniform float focalPx;
${ap}

void main() {
  vec3 col = texture2D(tColor, vUv).rgb;
  float zc = viewDist(vUv);
  if (zc > cameraFar * 0.98) { gl_FragColor = vec4(col, 1.0); return; }

  // 1/z \u306F\u5E73\u9762\u306E\u4E0A\u3067\u753B\u9762\u306B\u5BFE\u3057\u3066\u7DDA\u5F62\u30022\u968E\u5DEE\u5206\u304C0\u306A\u3089\u5E73\u9762\u3001\u8CA0\u306A\u3089\u624B\u524D\u5074\u306E\u8F2A\u90ED\u3002
  vec2 o = texel * thickness;
  float c = 1.0 / zc;
  float l = 1.0 / viewDist(vUv - vec2(o.x, 0.0));
  float r = 1.0 / viewDist(vUv + vec2(o.x, 0.0));
  float u = 1.0 / viewDist(vUv + vec2(0.0, o.y));
  float d = 1.0 / viewDist(vUv - vec2(0.0, o.y));
  float lap = -((l + r - 2.0 * c) + (u + d - 2.0 * c)) / c;
  float edge = smoothstep(0.03, 0.10, lap);

  // \u5965\u5074\u304C\u3069\u3061\u3089\u306B\u3042\u308B\u304B\uFF08\u5149\u306E\u6765\u308B\u5DE6\u4E0A\u306A\u3089\u7E01\u5149\u3001\u305D\u308C\u4EE5\u5916\u306F\u6697\u3044\u7E01\uFF09
  vec2 g = vec2(r - l, u - d);
  float gl = length(g);
  vec2 farDir = gl > 1e-6 ? -g / gl : vec2(0.0);
  float lit = smoothstep(0.15, 0.75, dot(farDir, lightDir2));
  vec3 inkTint = vec3(0.42, 0.40, 0.56);
  vec3 dark = col * inkTint;
  vec3 rim = col * 1.18 + vec3(0.10, 0.075, 0.03) * (0.4 + dot(col, vec3(0.33)));
  col = mix(col, mix(dark, rim, lit * 0.85), edge * outline);

  // \u63A5\u5730\u306E\u9670\u308A\uFF1A\u5BFE\u306B\u306A\u308B2\u70B9\u304C\u5E73\u9762\u306E\u4E88\u6E2C\u3088\u308A\u624B\u524D\u306B\u3042\u308C\u3070\u3001\u8FD1\u304F\u306B\u7269\u304C\u3042\u308B
  float ao = 0.0;
  float radiusM = 0.32;
  float rp = clamp(radiusM * focalPx / zc, 2.0, 48.0);
  for (int i = 0; i < 6; i++) {
    float a = float(i) * 0.5235988 + 0.26;
    vec2 dir = vec2(cos(a), sin(a));
    for (int k = 1; k <= 2; k++) {
      float rr = rp * (float(k) * 0.5);
      vec2 dv = dir * rr * texel;
      float z1 = viewDist(vUv + dv);
      float z2 = viewDist(vUv - dv);
      float dz = (zc - z1) + (zc - z2);
      float near = max(zc - z1, zc - z2);
      float w = smoothstep(0.02, 0.16, dz) * (1.0 - smoothstep(0.7, 1.6, near));
      ao += w;
    }
  }
  ao = clamp(ao / 12.0, 0.0, 1.0);
  col *= mix(vec3(1.0), vec3(0.62, 0.60, 0.74), ao * aoStrength);

  gl_FragColor = vec4(col, 1.0);
}`,u_=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 srcTexel;
void main() {
  vec3 s = texture2D(tSrc, vUv + srcTexel * vec2(-0.5, -0.5)).rgb
         + texture2D(tSrc, vUv + srcTexel * vec2( 0.5, -0.5)).rgb
         + texture2D(tSrc, vUv + srcTexel * vec2(-0.5,  0.5)).rgb
         + texture2D(tSrc, vUv + srcTexel * vec2( 0.5,  0.5)).rgb;
  gl_FragColor = vec4(s * 0.25, 1.0);
}`,f_=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 dir;
void main() {
  vec3 s = texture2D(tSrc, vUv).rgb * 0.1964825501511404;
  s += texture2D(tSrc, vUv + dir * 1.411764705882353).rgb * 0.2969069646728344;
  s += texture2D(tSrc, vUv - dir * 1.411764705882353).rgb * 0.2969069646728344;
  s += texture2D(tSrc, vUv + dir * 3.2941176470588234).rgb * 0.09447039785044732;
  s += texture2D(tSrc, vUv - dir * 3.2941176470588234).rgb * 0.09447039785044732;
  s += texture2D(tSrc, vUv + dir * 5.176470588235294).rgb * 0.010381362401148057;
  s += texture2D(tSrc, vUv - dir * 5.176470588235294).rgb * 0.010381362401148057;
  gl_FragColor = vec4(s, 1.0);
}`,p_=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tSharp;
uniform sampler2D tBlur1;
uniform sampler2D tBlur2;
uniform float focusY, focusHalf, focusSoft, blurAmt, farStart, farEnd;
uniform float exposure, bloom, saturation, vignette, flash, fade, aspect, time;
uniform vec3 paper;
${ap}

vec3 acesFilm(vec3 x) {
  // Narkowicz \u306E\u8FD1\u4F3C
  x *= 0.6;
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
vec3 toSRGB(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  float z = viewDist(vUv);
  float cocY = smoothstep(focusHalf, focusHalf + focusSoft, abs(vUv.y - focusY));
  float cocZ = smoothstep(farStart, farEnd, z);
  float coc = clamp(max(cocY, cocZ) * blurAmt, 0.0, 1.0);

  vec3 sharp = texture2D(tSharp, vUv).rgb;
  vec3 b1 = texture2D(tBlur1, vUv).rgb;
  vec3 b2 = texture2D(tBlur2, vUv).rgb;
  vec3 col = mix(sharp, b1, smoothstep(0.0, 0.45, coc));
  col = mix(col, b2, smoothstep(0.4, 1.0, coc));

  // \u590F\u306E\u5149\u306E\u306B\u3058\u307F\uFF08\u660E\u308B\u3044\u6240\u3060\u3051\uFF09
  col += max(b2 - vec3(1.1), vec3(0.0)) * bloom;

  col *= exposure;
  col = acesFilm(col);

  // \u5F71\u306F\u9752\u7D2B\u3078\u3001\u5149\u306F\u6696\u8272\u3078\uFF08\u8272\u76F8\u3092\u305A\u3089\u3057\u305F\u968E\u8ABF\uFF09
  float L = dot(col, vec3(0.2126, 0.7152, 0.0722));
  vec3 shadowTint = vec3(0.86, 0.86, 1.10);
  vec3 lightTint = vec3(1.06, 1.01, 0.90);
  col = mix(col, col * shadowTint, (1.0 - smoothstep(0.0, 0.45, L)) * 0.8);
  col = mix(col, col * lightTint, smoothstep(0.45, 1.0, L) * 0.7);
  L = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(L), col, saturation);

  // \u5468\u8FBA\u6E1B\u5149\uFF08\u5C11\u3057\u6696\u304B\u3044\u6697\u3055\uFF09
  vec2 q = (vUv - 0.5) * vec2(aspect, 1.0);
  float vig = smoothstep(0.35, 1.05, length(q) * 1.15);
  col *= mix(vec3(1.0), vec3(0.78, 0.72, 0.70), vig * vignette);

  col = mix(col, vec3(1.0, 0.98, 0.93), flash);
  col = toSRGB(col);
  col = mix(col, paper, fade);
  col += (hash(vUv * 1000.0 + time) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}`,fl=class{renderer;sceneRT;edgeRT;halfA;halfB;quarterA;quarterB;quad;quadCam=new Is(-1,1,1,-1,0,1);quadScene=new As;edgeMat;downMat;blurMat;compMat;width=1;height=1;pixelRatio=1;paper=new T(239/255,230/255,214/255);constructor(e){let t=new ol({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});t.shadowMap.enabled=!0,t.shadowMap.type=Us,t.autoClear=!0,this.renderer=t;let n=(r=0,a=!1)=>{let o=new Cn(4,4,{type:Wn,samples:r,depthBuffer:a,minFilter:an,magFilter:an});return a&&(o.depthTexture=new di(4,4),o.depthTexture.type=Gn),o};this.sceneRT=n(4,!0),this.edgeRT=n(),this.halfA=n(),this.halfB=n(),this.quarterA=n(),this.quarterB=n();let i=()=>({tDepth:{value:this.sceneRT.depthTexture},cameraNear:{value:.1},cameraFar:{value:200}});this.edgeMat=new Un({vertexShader:ul,fragmentShader:d_,uniforms:{tColor:{value:this.sceneRT.texture},texel:{value:new ce},thickness:{value:1},outline:{value:1},aoStrength:{value:1},lightDir2:{value:new ce(-.7,.7).normalize()},focalPx:{value:1e3},...i()},depthTest:!1,depthWrite:!1}),this.downMat=new Un({vertexShader:ul,fragmentShader:u_,uniforms:{tSrc:{value:null},srcTexel:{value:new ce}},depthTest:!1,depthWrite:!1}),this.blurMat=new Un({vertexShader:ul,fragmentShader:f_,uniforms:{tSrc:{value:null},dir:{value:new ce}},depthTest:!1,depthWrite:!1}),this.compMat=new Un({vertexShader:ul,fragmentShader:p_,uniforms:{tSharp:{value:this.edgeRT.texture},tBlur1:{value:this.halfA.texture},tBlur2:{value:this.quarterA.texture},focusY:{value:.5},focusHalf:{value:.1},focusSoft:{value:.3},blurAmt:{value:1},farStart:{value:40},farEnd:{value:70},exposure:{value:1},bloom:{value:.3},saturation:{value:1.1},vignette:{value:.3},flash:{value:0},fade:{value:0},aspect:{value:1},time:{value:0},paper:{value:new T},...i()},depthTest:!1,depthWrite:!1}),this.quad=new He(new In(2,2),this.edgeMat),this.quad.frustumCulled=!1,this.quadScene.add(this.quad)}setSize(e,t,n){this.width=e,this.height=t,this.pixelRatio=n,this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1);let i=Math.max(1,Math.round(e*n)),r=Math.max(1,Math.round(t*n));this.sceneRT.setSize(i,r),this.edgeRT.setSize(i,r);let a=Math.max(1,i>>1),o=Math.max(1,r>>1);this.halfA.setSize(a,o),this.halfB.setSize(a,o);let c=Math.max(1,i>>2),l=Math.max(1,r>>2);this.quarterA.setSize(c,l),this.quarterB.setSize(c,l),this.edgeMat.uniforms.texel.value.set(1/i,1/r),this.edgeMat.uniforms.thickness.value=Math.max(1,n*.9)}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.quadCam)}render(e,t,n,i){let r=this.renderer;r.setRenderTarget(this.sceneRT),r.render(e,t);let a=this.sceneRT.height;for(let u of[this.edgeMat,this.compMat])u.uniforms.cameraNear.value=t.near,u.uniforms.cameraFar.value=t.far;let o=a*.5/Math.tan(t.fov*Math.PI/360);this.edgeMat.uniforms.focalPx.value=o,this.edgeMat.uniforms.outline.value=n.outline,this.edgeMat.uniforms.aoStrength.value=n.ao,this.pass(this.edgeMat,this.edgeRT),this.downMat.uniforms.tSrc.value=this.edgeRT.texture,this.downMat.uniforms.srcTexel.value.set(1/this.edgeRT.width,1/this.edgeRT.height),this.pass(this.downMat,this.halfA);let c=(u,f,d)=>{this.blurMat.uniforms.tSrc.value=u.texture,this.blurMat.uniforms.dir.value.set(d/u.width,0),this.pass(this.blurMat,f),this.blurMat.uniforms.tSrc.value=f.texture,this.blurMat.uniforms.dir.value.set(0,d/u.height),this.pass(this.blurMat,u)},l=Math.max(.6,this.pixelRatio*.6);c(this.halfA,this.halfB,l),this.downMat.uniforms.tSrc.value=this.halfA.texture,this.downMat.uniforms.srcTexel.value.set(1/this.halfA.width,1/this.halfA.height),this.pass(this.downMat,this.quarterA),c(this.quarterA,this.quarterB,l),c(this.quarterA,this.quarterB,l*1.6);let h=this.compMat.uniforms;h.focusY.value=n.focusY,h.focusHalf.value=n.focusHalf,h.focusSoft.value=n.focusSoft,h.blurAmt.value=n.blur,h.farStart.value=n.farStart,h.farEnd.value=n.farEnd,h.exposure.value=n.exposure,h.bloom.value=n.bloom,h.saturation.value=n.saturation,h.vignette.value=n.vignette,h.flash.value=n.flash,h.fade.value=n.fade,h.aspect.value=this.width/this.height,h.time.value=i%100,h.paper.value.copy(this.paper),this.pass(this.compMat,null)}};var We=(s,e,t)=>s<e?e:s>t?t:s,Ce=(s,e,t)=>s+(e-s)*t,m_=(s,e,t)=>We((t-s)/(e-s),0,1),ve=(s,e,t)=>{let n=m_(s,e,t);return n*n*(3-2*n)};var pl=s=>(s=We(s,0,1),s*s*(3-2*s));var sd=s=>s<=0||s>=1?0:Math.sin(Math.PI*s);var op=Math.PI*2,cE=Math.PI/180,Rr=s=>(s=(s+Math.PI)%op,s<0&&(s+=op),s-Math.PI);function rd(s){let e=Math.sin(s*127.1+311.7)*43758.5453;return e-Math.floor(e)}function Dn(s,e){let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function on(s,e){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,a=i*i*(3-2*i),o=r*r*(3-2*r),c=Dn(t,n),l=Dn(t+1,n),h=Dn(t,n+1),u=Dn(t+1,n+1);return Ce(Ce(c,l,a),Ce(h,u,a),o)}function cp(s,e,t=4){let n=0,i=.5,r=1,a=0;for(let o=0;o<t;o++)n+=on(s*r,e*r)*i,a+=i,i*=.5,r*=2.03;return n/a}function fi(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var ct={x0:-9.6,x1:9.6,z0:-3.9,z1:11.2},Wt={x0:-12.6,x1:12.6,z0:-6.8,z1:13.4,r:2.6},Ya=.75,Qa=1.5,Pr=.45,ad=-(Ya+Qa),ml=-4.7,ks=-11;function lp(s,e,t=Wt){let n=(t.x0+t.x1)/2,i=(t.z0+t.z1)/2,r=(t.x1-t.x0)/2-t.r,a=(t.z1-t.z0)/2-t.r,o=Math.abs(s-n)-r,c=Math.abs(e-i)-a,l=Math.max(o,0),h=Math.max(c,0);return Math.hypot(l,h)+Math.min(Math.max(o,c),0)-t.r}function Cr(s){let e=parseInt(s.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function Kt(s,e){let t=document.createElement("canvas");t.width=s,t.height=e;let n=t.getContext("2d",{willReadFrequently:!0});return{c:t,g:n}}function Mn(s,e=!0,t=!1){let n=new ua(s);return e&&(n.colorSpace=wn),n.anisotropy=8,t&&(n.wrapS=n.wrapT=or),n.needsUpdate=!0,n}function od(s,e,t,n,i,r,a="#000",o="#fff"){let c=Math.max(4,Math.round(e/n)),l=Math.max(4,Math.round(t/n)),{c:h,g:u}=Kt(c,l),f=u.createImageData(c,l);for(let _=0;_<l;_++)for(let v=0;v<c;v++){let w=on(v*.35+r,_*.35)*.6+on(v*.9+r*2,_*.9)*.4,S=(_*c+v)*4;f.data[S]=f.data[S+1]=f.data[S+2]=w*255,f.data[S+3]=255}u.putImageData(f,0,0);let{c:d,g:p}=Kt(e,t);p.imageSmoothingEnabled=!0,p.imageSmoothingQuality="high",p.drawImage(h,0,0,e,t);let b=p.getImageData(0,0,e,t),g=s.getImageData(0,0,e,t),m=Cr(a),y=Cr(o);for(let _=0;_<b.data.length;_+=4){let v=b.data[_]/255-.5,w=Math.abs(v)*2*i,S=v<0?m:y;g.data[_]+=(S[0]-g.data[_])*w,g.data[_+1]+=(S[1]-g.data[_+1])*w,g.data[_+2]+=(S[2]-g.data[_+2])*w}s.putImageData(g,0,0)}function hp(s,e,t,n,i=0){let r=s.getImageData(0,0,e,t),a=fi(i+11);for(let o=0;o<r.data.length;o+=4){let c=(a()-.5)*n;r.data[o]=We(r.data[o]+c,0,255),r.data[o+1]=We(r.data[o+1]+c,0,255),r.data[o+2]=We(r.data[o+2]+c*.9,0,255)}s.putImageData(r,0,0)}function dp(s,e,t,n){let{c:i,g:r}=Kt(s,s),a=new Float32Array(s*s),o=fi(n),c=Math.max(2,Math.round(t)),l=new Float32Array(c*c).map(()=>o()),h=(f,d)=>l[(d%c+c)%c*c+(f%c+c)%c];for(let f=0;f<s;f++)for(let d=0;d<s;d++){let p=d/s*c,b=f/s*c,g=Math.floor(p),m=Math.floor(b),y=p-g,_=b-m,v=y*y*(3-2*y),w=_*_*(3-2*_),S=(h(g,m)*(1-v)+h(g+1,m)*v)*(1-w)+(h(g,m+1)*(1-v)+h(g+1,m+1)*v)*w;a[f*s+d]=S*.6+o()*.4}let u=r.createImageData(s,s);for(let f=0;f<s;f++)for(let d=0;d<s;d++){let p=a[f*s+(d-1+s)%s],b=a[f*s+(d+1)%s],g=a[(f-1+s)%s*s+d],m=a[(f+1)%s*s+d],y=(p-b)*e,_=(g-m)*e,v=1,w=Math.hypot(y,_,v);y/=w,_/=w,v/=w;let S=(f*s+d)*4;u.data[S]=(y*.5+.5)*255,u.data[S+1]=(_*.5+.5)*255,u.data[S+2]=(v*.5+.5)*255,u.data[S+3]=255}return r.putImageData(u,0,0),Mn(i,!1,!0)}function up(){let{c:t,g:n}=Kt(512,256),i=n.createImageData(512,256);for(let r=0;r<256;r++)for(let a=0;a<512;a++){let o=a/512*Math.PI*2,c=r/256*Math.PI-Math.PI/2,l=Math.cos(c)*Math.cos(o),h=Math.sin(c),u=Math.cos(c)*Math.sin(o),f=Math.abs(h),d=Math.min(Math.abs(l),Math.abs(u)),p=Math.abs(Math.hypot(l-.72,h)-.69),b=Math.abs(Math.hypot(l+.72,h)-.69),g=Math.min(f,d,p,b),m=g<.022?1:g<.034?(.034-g)/.012:0,y=Dn(a*1.7,r*2.3)*.12,_=.92+on(a*.05,r*.08)*.12-y*.5,v=(r*512+a)*4,w=214*_,S=102*_,x=44*_;i.data[v]=w*(1-m)+30*m,i.data[v+1]=S*(1-m)+22*m,i.data[v+2]=x*(1-m)+20*m,i.data[v+3]=255}return n.putImageData(i,0,0),Mn(t)}function fp(){let{c:e,g:t}=Kt(128,128);t.clearRect(0,0,128,128),t.strokeStyle="#ffffff",t.lineWidth=12,t.lineCap="round";for(let i of[-1,0,1])t.beginPath(),t.moveTo(i*128,0),t.lineTo(i*128+128,128),t.stroke(),t.beginPath(),t.moveTo(i*128+128,0),t.lineTo(i*128,128),t.stroke();let n=Mn(e,!0,!0);return n.anisotropy=4,n}function pp(){let{c:t,g:n}=Kt(256,512);n.fillStyle="#f4f6f7",n.fillRect(0,0,256,512),n.fillStyle="#dfe9ef",n.fillRect(18,28,220,250);let i=["#e0473c","#2d7fd0","#f1c33a","#3fae6a","#f08a2d","#8b5ac8","#ffffff","#1f2a44","#e86aa1","#4cc3c9"],r=fi(5);for(let o=0;o<4;o++)for(let c=0;c<6;c++){let l=28+c*35,h=40+o*60;n.fillStyle=i[Math.floor(r()*i.length)],n.fillRect(l,h,22,40),n.fillStyle="rgba(255,255,255,0.5)",n.fillRect(l+3,h+4,4,30),n.fillStyle=r()>.2?"#59c96b":"#e64a3b",n.fillRect(l+6,h+46,10,5)}let a=n.createLinearGradient(0,290,0,350);return a.addColorStop(0,"#2f8fe0"),a.addColorStop(1,"#1d63b5"),n.fillStyle=a,n.fillRect(18,292,220,58),n.fillStyle="#ffffff",n.font="bold 30px sans-serif",n.textAlign="center",n.fillText("\u3064\u3081\u305F\u301C\u3044",256/2,333),n.fillStyle="#c9ced2",n.fillRect(160,370,60,60),n.fillStyle="#30363c",n.fillRect(170,384,14,26),n.fillRect(28,440,200,44),n.fillStyle="#4b535b",n.fillRect(34,446,188,32),Mn(t)}function mp(s,e,t){let{c:r,g:a}=Kt(128,160);return a.fillStyle=e,a.fillRect(0,0,128,160),a.fillStyle="rgba(0,0,0,0.12)",a.fillRect(0,160/2-2,128,4),a.fillStyle=t,a.font='bold 112px "Arial Black", Arial, sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(s,128/2,160/2+6),Mn(r)}function gp(){let{c:t,g:n}=Kt(512,128),i=n.createLinearGradient(0,0,0,128);return i.addColorStop(0,"#e8c77a"),i.addColorStop(.5,"#b88d3e"),i.addColorStop(1,"#8a652a"),n.fillStyle=i,n.fillRect(0,0,512,128),n.strokeStyle="rgba(60,40,10,0.6)",n.lineWidth=4,n.strokeRect(8,8,496,112),n.fillStyle="#3d2a10",n.textAlign="center",n.font="bold 44px Georgia, serif",n.fillText("SUMMER 3on3",512/2,62),n.font="22px Georgia, serif",n.fillText("neighborhood court  \xB7  scale 1:120",512/2,98),Mn(t)}function xp(s){let{c:n,g:i}=Kt(512,256);i.fillStyle=s.base,i.fillRect(0,0,512,256),i.fillStyle="rgba(0,0,0,0.035)";for(let a=0;a<512;a+=6)i.fillRect(a,0,3,256);i.fillStyle=s.trim,i.fillRect(0,238,512,18),i.fillRect(0,0,512,13);for(let a of[512*.25,512*.75])i.fillStyle=s.trim,i.fillRect(a-13,0,26,256),i.fillStyle=s.base,i.fillRect(a-3,0,6,256);let r=(a,o,c,l,h)=>{i.font=`900 ${l}px "Arial Black", "Arial", sans-serif`,i.textAlign="center",i.textBaseline="middle",s.outline&&h>0&&(i.lineJoin="round",i.lineWidth=h,i.strokeStyle=s.outline,i.strokeText(a,o,c)),i.fillStyle=s.numColor,i.fillText(a,o,c)};s.team&&r(s.team,512*.5,256*.3,30,6),r(s.number,512*.5,256*.58,84,10),r(s.number,0,256*.5,118,12),r(s.number,512,256*.5,118,12);for(let a of[512*.25,512*.75])i.beginPath(),i.ellipse(a,58,40,84,0,0,Math.PI),i.closePath(),i.lineWidth=12,i.lineJoin="round",i.strokeStyle=s.trim,i.stroke(),i.globalCompositeOperation="destination-out",i.fill(),i.globalCompositeOperation="source-over";return Mn(n)}function cd(s,e,t=1024,n=3){let{c:i,g:r}=Kt(t,t),a=r.createImageData(t,t),o=Cr(s).map(l=>l/255),c=Cr(e).map(l=>l/255);for(let l=0;l<t;l++)for(let h=0;h<t;h++){let u=on(h*.004+n,l*.03)*6,f=Math.sin((l*.06+u)*2.2)*.5+.5,d=Dn(h*.3,l)*.15,p=We(f*.55+on(h*.01,l*.2)*.35+d,0,1),b=(l*t+h)*4;a.data[b]=(o[0]+(c[0]-o[0])*p)*255,a.data[b+1]=(o[1]+(c[1]-o[1])*p)*255,a.data[b+2]=(o[2]+(c[2]-o[2])*p)*255,a.data[b+3]=255}return r.putImageData(a,0,0),Mn(i,!0,!0)}var Dr={apron:"#cdbfa6",outer:"#4f8a72",inner:"#65a287",key:"#3d6ea6",line:"#f4f0e4"};function g_(){let s=2048/(ct.x1-ct.x0),e=2048,t=Math.round((ct.z1-ct.z0)*s),{c:n,g:i}=Kt(e,t),r=_=>(_-ct.x0)*s,a=_=>(_-ct.z0)*s,o=_=>_*s,c=fi(42);i.fillStyle=Dr.apron,i.fillRect(0,0,e,t),od(i,e,t,60,.18,3,"#9d907c","#e8dcc6"),i.strokeStyle="rgba(80,70,58,0.45)",i.lineWidth=2;for(let _=ct.x0+2.4;_<ct.x1;_+=2.4)i.beginPath(),i.moveTo(r(_),0),i.lineTo(r(_),t),i.stroke();for(let _=ct.z0+2.5;_<ct.z1;_+=2.5)i.beginPath(),i.moveTo(0,a(_)),i.lineTo(e,a(_)),i.stroke();i.strokeStyle="rgba(60,52,44,0.5)",i.lineWidth=1.5;for(let _=0;_<26;_++){let v=Ce(ct.x0,ct.x1,c()),w=Ce(ct.z0,ct.z1,c()),S=c()*Math.PI*2;i.beginPath(),i.moveTo(r(v),a(w));let x=6+Math.floor(c()*10);for(let M=0;M<x;M++)S+=(c()-.5)*1.2,v+=Math.cos(S)*.18,w+=Math.sin(S)*.18,i.lineTo(r(v),a(w));i.stroke()}let l=r(-7.5),h=r(7.5),u=a(-1.575),f=a(9.425);i.fillStyle=Dr.outer,i.fillRect(l,u,h-l,f-u);let d=Math.sqrt(6.75*6.75-6.6*6.6),p=Math.atan2(d,6.6),b=()=>{i.beginPath(),i.moveTo(r(-6.6),a(-1.575)),i.lineTo(r(-6.6),a(d)),i.arc(r(0),a(0),o(6.75),Math.PI-p,p,!0),i.lineTo(r(6.6),a(-1.575))};b(),i.closePath(),i.fillStyle=Dr.inner,i.fill(),i.fillStyle=Dr.key,i.fillRect(r(-2.45),a(-1.575),o(2.45*2),a(4.225)-a(-1.575)),i.save(),i.beginPath(),i.rect(l,u,h-l,f-u),i.clip();let g=Kt(e,t);g.g.drawImage(n,0,0),od(g.g,e,t,90,.2,9,"#1d3b38","#c8e0c8"),i.drawImage(g.c,0,0),i.restore(),i.save(),i.globalAlpha=.5,i.translate(r(0),a(8.25)),i.fillStyle="#f2d36b",i.beginPath(),i.arc(0,0,o(.42),0,Math.PI*2),i.fill();for(let _=0;_<12;_++)i.rotate(Math.PI/6),i.beginPath(),i.moveTo(-o(.07),-o(.55)),i.lineTo(0,-o(.82)),i.lineTo(o(.07),-o(.55)),i.fill();i.restore(),i.strokeStyle=Dr.line,i.lineWidth=o(.055),i.lineCap="butt",i.strokeRect(l,u,h-l,f-u),b(),i.stroke(),i.strokeRect(r(-2.45),a(-1.575),o(2.45*2),a(4.225)-a(-1.575)),i.beginPath(),i.arc(r(0),a(4.225),o(1.8),0,Math.PI,!1),i.stroke(),i.beginPath(),i.arc(r(0),a(0),o(1.25),0,Math.PI,!1),i.stroke();for(let _ of[-1,1])for(let v of[.175+.85,.175+1.85,.175+2.7])i.beginPath(),i.moveTo(r(_*2.45),a(-1.575+v)),i.lineTo(r(_*(2.45+.1)),a(-1.575+v)),i.stroke();for(let _=0;_<60;_++){let v=c()<.75,w=v?(c()-.5)*7:Ce(-7,7,c()),S=v?Ce(.5,7.5,c()):Ce(-1.575,9.425,c());i.strokeStyle=`rgba(30,32,34,${.04+c()*.06})`,i.lineWidth=o(.03+c()*.04),i.beginPath();let x=c()*Math.PI*2;i.arc(r(w),a(S),o(.15+c()*.35),x,x+.6+c()*1.2),i.stroke()}let m=i.getImageData(0,0,e,t),y=Cr(Dr.line);for(let _=0;_<m.data.length;_+=4){let v=_/4,w=v%e,S=v/e|0;if(Math.abs(m.data[_]-y[0])<20&&Math.abs(m.data[_+1]-y[1])<20&&Math.abs(m.data[_+2]-y[2])<20){let M=on(w*.08,S*.08)*.7+Dn(w,S)*.3;if(M>.62){let D=We((M-.62)*2.5,0,.45);m.data[_]*=1-D*.5,m.data[_+1]*=1-D*.45,m.data[_+2]*=1-D*.4}}}return i.putImageData(m,0,0),hp(i,e,t,14,7),n}function x_(){let{c:e,g:t}=Kt(1024,1024),n=t.createImageData(1024,1024),i=Wt.x1-Wt.x0,r=Wt.z1-Wt.z0;for(let a=0;a<1024;a++)for(let o=0;o<1024;o++){let c=Wt.x0+o/1024*i,l=Wt.z0+a/1024*r,h=cp(c*.35,l*.35,4),u=We((h-.58)*4,0,1),f=Dn(o,a)*.12,d=[Ce(84,120,h),Ce(122,150,h),Ce(58,64,h)],p=[150,124,92],b=(a*1024+o)*4;n.data[b]=Ce(d[0],p[0],u)*(.94+f),n.data[b+1]=Ce(d[1],p[1],u)*(.94+f),n.data[b+2]=Ce(d[2],p[2],u)*(.94+f),n.data[b+3]=255}return t.putImageData(n,0,0),e}function vp(s=Wt,e=.18){let t=[],{x0:n,x1:i,z0:r,z1:a,r:o}=s,c=[[i-o,a-o,0],[n+o,a-o,Math.PI/2],[n+o,r+o,Math.PI],[i-o,r+o,Math.PI*1.5]],l=(h,u,f,d)=>{let p=Math.max(1,Math.round(Math.hypot(f-h,d-u)/e));for(let b=0;b<p;b++)t.push(new ce(Ce(h,f,b/p),Ce(u,d,b/p)))};for(let h=0;h<4;h++){let[u,f,d]=c[h],p=Math.max(4,Math.round(o*Math.PI/2/e));for(let S=0;S<p;S++){let x=d+S/p*(Math.PI/2);t.push(new ce(u+Math.cos(x)*o,f+Math.sin(x)*o))}let[b,g,m]=c[(h+1)%4],y=u+Math.cos(d+Math.PI/2)*o,_=f+Math.sin(d+Math.PI/2)*o,v=b+Math.cos(m)*o,w=g+Math.sin(m)*o;l(y,_,v,w)}return t}function b_(s){let t=[],n=[],i=[],r=s.length;for(let o=0;o<=r;o++){let c=s[o%r],l=o*.18;for(let h=0;h<=14;h++){let u=h/14,f=h===0?(on(l*1.3,.5)-.5)*.05:0,d=-u*Ya+f;t.push(c.x,d,c.y);let p=u+(on(l*.6,u*3)-.5)*.18,b;p<.12?b=[70,84,46]:p<.5?b=[112,82,56]:p<.78?b=[138,104,72]:b=[166,132,96];let g=Dn(Math.floor(l*9),Math.floor(u*30))>.9?1.25:1,m=(.9+Dn(o,h)*.15)*g;n.push((b[0]*m/255)**2.2,(b[1]*m/255)**2.2,(b[2]*m/255)**2.2)}}for(let o=0;o<r;o++)for(let c=0;c<14;c++){let l=o*15+c,h=(o+1)*15+c;i.push(l,h,l+1,h,h+1,l+1)}let a=new Gt;return a.setAttribute("position",new rt(t,3)),a.setAttribute("color",new rt(n,3)),a.setIndex(i),a.computeVertexNormals(),a}function _p(s){let e=vp(s,.25);return new Ps(e.map(t=>new ce(t.x,-t.y)))}function Mp(s){let e=new ft;s.add(e);let t=Mn(x_()),n=new Aa(_p(Wt),4);n.rotateX(-Math.PI/2);{let S=n.attributes.position,x=new Float32Array(S.count*2);for(let M=0;M<S.count;M++)x[M*2]=(S.getX(M)-Wt.x0)/(Wt.x1-Wt.x0),x[M*2+1]=1-(S.getZ(M)-Wt.z0)/(Wt.z1-Wt.z0);n.setAttribute("uv",new Rn(x,2))}let i=new He(n,new st({map:t,roughness:.95}));i.receiveShadow=!0,e.add(i);let r=Mn(g_()),a=ct.x1-ct.x0,o=ct.z1-ct.z0,c=new In(a,o,1,1);c.rotateX(-Math.PI/2),c.translate((ct.x0+ct.x1)/2,.025,(ct.z0+ct.z1)/2);let l=dp(256,2.2,64,5);l.repeat.set(a/1.5,o/1.5);let h=new He(c,new st({map:r,roughness:.82,normalMap:l,normalScale:new ce(.35,.35)}));h.receiveShadow=!0,e.add(h);let u=new st({color:12168085,roughness:.9}),f=(S,x,M,D)=>{let P=Math.max(.12,M-S),I=Math.max(.12,D-x),F=new He(new Ct(P,.1,I),u);F.position.set((S+M)/2,.03,(x+D)/2),F.receiveShadow=!0,F.castShadow=!0,e.add(F)};f(ct.x0-.12,ct.z0-.12,ct.x1+.12,ct.z0),f(ct.x0-.12,ct.z1,ct.x1+.12,ct.z1+.12),f(ct.x0-.12,ct.z0,ct.x0,ct.z1),f(ct.x1,ct.z0,ct.x1+.12,ct.z1);let d=vp(Wt,.18),p=new He(b_(d),new st({vertexColors:!0,roughness:1}));p.receiveShadow=!0,p.castShadow=!0,e.add(p);let b={x0:Wt.x0-Pr,x1:Wt.x1+Pr,z0:Wt.z0-Pr,z1:Wt.z1+Pr,r:Wt.r+Pr},g=new wa(_p(b),{depth:Qa-.24,bevelEnabled:!0,bevelThickness:.12,bevelSize:.12,bevelSegments:3,curveSegments:4});g.rotateX(-Math.PI/2),g.translate(0,-Ya-Qa+.12,0);let m=cd("#6b4529","#3e2415",512,9);m.repeat.set(.08,.5);let y=new He(g,new st({map:m,roughness:.45,color:16777215}));y.castShadow=!0,y.receiveShadow=!0,e.add(y);let _=new He(new In(3.2,.8),new st({map:gp(),metalness:.6,roughness:.35}));_.position.set(0,-Ya-Qa*.5,b.z1+.125),e.add(_);let v=cd("#dcc4a0","#c9ab84",1024,2);v.repeat.set(26,26);let w=new He(new In(260,260),new st({map:v,roughness:.55}));return w.rotation.x=-Math.PI/2,w.position.y=ad,w.receiveShadow=!0,e.add(w),{group:e,courtTex:r}}function dd(s,e,t=0){return lp(s,e)<-t}function ud(s,e,t=0){return s>ct.x0-t&&s<ct.x1+t&&e>ct.z0-t&&e<ct.z1+t}function Sp(s){let{c:n,g:i}=Kt(2048,512),r=i.createLinearGradient(0,0,0,512);r.addColorStop(0,"#d9cdb8"),r.addColorStop(.7,"#ece2cf"),r.addColorStop(1,"#f2e9d8"),i.fillStyle=r,i.fillRect(0,0,2048,512);let a=(d,p)=>{let b=d-p/2,g=150,m=250,y=i.createLinearGradient(0,g,0,g+m);y.addColorStop(0,"#7fb6e6"),y.addColorStop(.55,"#c6e2f5"),y.addColorStop(1,"#eef6f3"),i.fillStyle=y,i.fillRect(b,g,p,m),i.fillStyle="rgba(255,255,255,0.9)";for(let _=0;_<6;_++)i.beginPath(),i.arc(b+p*(.2+_*.12),g+m*.5-Math.sin(_*1.3)*18,26+_%3*10,0,Math.PI*2),i.fill();i.fillStyle="#6f9e4f";for(let _=0;_<9;_++)i.beginPath(),i.arc(b+_/8*p,g+m-18+Math.sin(_*2.1)*10,34+_%3*8,0,Math.PI*2),i.fill();i.strokeStyle="#faf6ee",i.lineWidth=14,i.strokeRect(b,g,p,m),i.lineWidth=9,i.beginPath(),i.moveTo(d,g),i.lineTo(d,g+m),i.stroke(),i.fillStyle="rgba(255,255,255,0.55)",i.fillRect(b-30,g-10,60,m+30)};a(2048*.5,380),a(2048*.5-520,300),a(2048*.5+520,300);let o=Mn(n),c=85,l=26,h=new Jt(c,c,l,64,1,!0,Math.PI*1.1,Math.PI*1.1),u=new pr({map:o,side:hn,fog:!1}),f=new He(h,u);return f.position.set(0,ad+l/2-.5,2),s.add(f),f}var en=12,ms=6,y_=.44;function pd(s,e,t=new T){let n=s/ms,i=(e+s%2*.5)/en*Math.PI*2,r=.229*.97*(1-n)+.135*n-Math.sin(n*Math.PI)*.012;return t.set(Math.cos(i)*r,3.05-n*y_,Math.sin(i)*r)}var gi=(s,e)=>s*en+(e%en+en)%en;function md(){let s=[];for(let e=0;e<ms;e++)for(let t=0;t<en;t++){let n=gi(e,t);e%2===0?s.push([n,gi(e+1,t)],[n,gi(e+1,t-1)]):s.push([n,gi(e+1,t)],[n,gi(e+1,t+1)])}return s}function __(){let e=Math.round(512*1.05/1.8),{c:t,g:n}=Kt(512,e);n.fillStyle="#f6f4ee",n.fillRect(0,0,512,e);let i=512/1.8;n.strokeStyle="#1e2126",n.lineWidth=.05*i,n.strokeRect(.025*i,.025*i,512-.05*i,e-.05*i);let r=.59*i,a=.45*i,o=e-(3.05-2.9)*i;n.lineWidth=.05*i,n.strokeRect(512/2-r/2,o-a,r,a),n.fillStyle="rgba(120,110,90,0.08)";for(let c=0;c<30;c++)n.beginPath(),n.arc(512/2+(Math.random()-.5)*90,o-60+(Math.random()-.5)*50,4+Math.random()*10,0,Math.PI*2),n.fill();return Mn(t)}var xl=class{group=new ft;boardPivot=new ft;rimPivot=new ft;net;links=md();nodes;m=new ot;q=new bt;up=new T(0,1,0);a=new T;b=new T;d=new T;s=new T;constructor(){let e=this.group,t=new st({color:3426652,roughness:.5,metalness:.35}),n=new st({color:2047339,roughness:.8}),i=S=>(S.castShadow=!0,S.receiveShadow=!0,S),r=4.15,a=i(new He(new Ct(.2,r,.2),t));a.position.set(0,r/2,-2.925),e.add(a);let o=i(new He(new Ct(.42,1.9,.42),n));o.position.set(0,.95,-2.925),e.add(o);let c=i(new He(new Ct(.7,.08,.7),t));c.position.set(0,.04,-2.925),e.add(c);let l=-.375- -2.925-.12;for(let S of[3.2,3.85]){let x=i(new He(new Ct(.12,.12,l),t));x.position.set(0,S,-2.925+l/2+.05),e.add(x)}let h=i(new He(new Ct(.08,.08,Math.hypot(l,.65)),t));h.position.set(0,(3.2+3.85)/2,-2.925+l/2+.05),h.rotation.x=Math.atan2(.65,l),e.add(h),this.boardPivot.position.set(0,3.5,-.375-.1),e.add(this.boardPivot);let u=new st({map:__(),roughness:.35}),f=new st({color:15328991,roughness:.5}),d=i(new He(new Ct(1.8,1.05,.06),[f,f,f,f,u,f]));d.position.set(0,2.9+1.05/2-3.5,.07),this.boardPivot.add(d);let p=i(new He(new Ct(1.8*.7,.5,.08),t));p.position.set(0,d.position.y,0),this.boardPivot.add(p),this.rimPivot.position.set(0,3.05-3.5,.1),this.boardPivot.add(this.rimPivot);let b=new st({color:14701100,roughness:.35,metalness:.4}),g=i(new He(new Kn(.229+.017,.017,10,48),b));g.rotation.x=Math.PI/2,g.position.set(0,0,.375),this.rimPivot.add(g);let m=i(new He(new Ct(.16,.05,.375-.229),b));m.position.set(0,-.01,(.375-.229)/2),this.rimPivot.add(m);let y=i(new He(new Ct(.26,.2,.03),b));y.position.set(0,-.07,0),this.rimPivot.add(y);for(let S=0;S<en;S++){let x=S/en*Math.PI*2,M=new He(new Ct(.012,.03,.012),b);M.position.set(Math.cos(x)*(.229+.002),-.025,Math.sin(x)*(.229+.002)- -.375),this.rimPivot.add(M)}let _=new Jt(1,1,1,5,1,!0),v=new st({color:16316143,roughness:.9});this.net=new Bi(_,v,this.links.length),this.net.castShadow=!0,this.net.frustumCulled=!1,e.add(this.net),this.nodes=new Float32Array((ms+1)*en*3);let w=new T;for(let S=0;S<=ms;S++)for(let x=0;x<en;x++){pd(S,x,w);let M=gi(S,x)*3;this.nodes[M]=w.x,this.nodes[M+1]=w.y,this.nodes[M+2]=w.z}this.updateNet()}updateNet(){let e=this.nodes;for(let t=0;t<this.links.length;t++){let[n,i]=this.links[t];this.a.set(e[n*3],e[n*3+1],e[n*3+2]),this.b.set(e[i*3],e[i*3+1],e[i*3+2]),this.d.subVectors(this.b,this.a);let r=this.d.length();this.d.divideScalar(r||1),this.q.setFromUnitVectors(this.up,this.d),this.s.set(.0075,r+.008,.0075),this.a.add(this.b).multiplyScalar(.5),this.m.compose(this.a,this.q,this.s),this.net.setMatrixAt(t,this.m)}this.net.instanceMatrix.needsUpdate=!0}setMotion(e,t,n){this.boardPivot.rotation.set(e,0,t),this.rimPivot.rotation.set(n,0,0)}rimWorldMatrix(e){return this.rimPivot.updateWorldMatrix(!0,!1),e.copy(this.rimPivot.matrixWorld)}};var bl={uTime:{value:0},uGust:{value:1}},v_=`
uniform float uTime;
uniform float uGust;
vec3 windOffset(vec3 wp, vec3 origin, float bend, float kind) {
  float t = uTime;
  float ph = origin.x * 0.37 + origin.z * 0.23;
  float gust = 0.6 + 0.4 * sin(t * 0.35 + origin.x * 0.05) * uGust;
  float sx = sin(t * 1.35 + ph) + 0.45 * sin(t * 2.9 + ph * 1.7) + 0.2 * sin(t * 6.1 + ph * 3.1 + wp.y * 2.0);
  float sz = 0.6 * sin(t * 1.05 + ph * 1.3 + 1.7) + 0.25 * sin(t * 3.7 + ph * 2.3);
  // \u98A8\u306F\u5DE6\u5965\u304B\u3089\u53F3\u624B\u524D\u3078
  vec3 dir = normalize(vec3(1.0, 0.0, 0.45));
  vec3 side = vec3(-dir.z, 0.0, dir.x);
  vec3 off = (dir * (sx * 0.6 + 0.45) + side * sz * 0.5) * bend * gust;
  off.y -= abs(sx) * bend * 0.15 * kind;
  return off;
}
`;function xd(s,e,t){return s.onBeforeCompile=n=>{n.uniforms.uTime=bl.uTime,n.uniforms.uGust=bl.uGust,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+v_).replace("#include <project_vertex>",`
        vec4 mvPosition = vec4(transformed, 1.0);
        vec3 wOrigin = vec3(0.0);
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
          wOrigin = instanceMatrix[3].xyz;
        #endif
        ${e==="clump"?`float bend = ${t.toFixed(4)} * clamp(mvPosition.y / 7.0, 0.0, 1.4);`:`float hb = clamp(position.y, 0.0, 1.0); float bend = ${t.toFixed(4)} * hb * hb;`}
        mvPosition.xyz += windOffset(mvPosition.xyz, wOrigin, bend, ${e==="blade"?"1.0":"0.3"});
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;
        `)},s.customProgramCacheKey=()=>`wind-${e}-${t}`,s}function M_(s,e){let t=new yr;return xd(t,s,e),t}function S_(s){let e=new as(1,2),t=e.attributes.position,n=new T;for(let i=0;i<t.count;i++){n.fromBufferAttribute(t,i);let r=on(n.x*2.1+s,n.y*2.3+n.z*1.7)*.5+on(n.z*4.3+s,n.x*3.9)*.25;n.multiplyScalar(.82+r*.42),n.y*=.82,t.setXYZ(i,n.x,n.y,n.z)}return e.computeVertexNormals(),e}function gd(s,e,t,n=8,i=16){let r=new xr(s),a=new Ra(r,i,1,n,!1),o=a.attributes.position,c=new T,l=new T;for(let h=0;h<=i;h++){let u=h/i;r.getPointAt(u,c);let f=Ce(e,t,Math.pow(u,.8));for(let d=0;d<=n;d++){let p=h*(n+1)+d;l.fromBufferAttribute(o,p).sub(c).multiplyScalar(f).add(c),o.setXYZ(p,l.x,l.y,l.z)}}return a.computeVertexNormals(),{geo:a,curve:r}}var wp=[4160058,5213246,6265925,7646540,9223256,3828540];function yl(s){let e=new ft,t=fi(s.seed),n=new st({color:6967872,roughness:.95}),i=s.lean??0,r=s.height,a=[new T(s.x,-.1,s.z),new T(s.x+i*.3,r*.25,s.z+.05),new T(s.x+i*.7+(t()-.5)*.3,r*.5,s.z+(t()-.5)*.3),new T(s.x+i,r*.68,s.z)],o=gd(a,.36*(r/8),.16*(r/8),10,20),c=new He(o.geo,n);c.castShadow=c.receiveShadow=!0,e.add(c);for(let x=0;x<4;x++){let M=x/4*Math.PI*2+t(),D=gd([new T(s.x,.5,s.z),new T(s.x+Math.cos(M)*.35,.12,s.z+Math.sin(M)*.35),new T(s.x+Math.cos(M)*.75,-.05,s.z+Math.sin(M)*.75)],.16*(r/8),.04,6,6),P=new He(D.geo,n);P.castShadow=P.receiveShadow=!0,e.add(P)}let l=[],h=a[3],u=8;for(let x=0;x<u;x++){let M=x/u*Math.PI*2+t()*.8,D=.55+t()*.35,P=o.curve.getPointAt(D),I=s.spread*(.7+t()*.5),F=new T(P.x+Math.cos(M)*I,P.y+r*(.12+t()*.22),P.z+Math.sin(M)*I*.85),B=P.clone().lerp(F,.5);B.y+=.35;let U=gd([P,B,F],.12*(r/8),.035,6,8),H=new He(U.geo,n);H.castShadow=!0,e.add(H),l.push(F)}l.push(h.clone().add(new T(0,r*.18,0)));let f=s.clumps??170,d=S_(s.seed*.37),p=xd(new st({color:16777215,roughness:.92}),"clump",.11),b=new Bi(d,p,f);b.customDepthMaterial=M_("clump",.11),b.castShadow=!0,b.receiveShadow=!0;let g=new ot,m=new bt,y=new yn,_=new T,v=new T,w=new Ke,S=new T(h.x,r*.82,h.z);for(let x=0;x<f;x++){let M=l[x%l.length],D=t(),P=t(),I=t(),F=D*Math.PI*2,B=Math.acos(2*P-1),U=Math.cbrt(I)*s.spread*.4;v.set(Math.sin(B)*Math.cos(F)*U,Math.cos(B)*U*.6,Math.sin(B)*Math.sin(F)*U),v.add(M),v.lerp(S,.12);let H=.32+t()*.42;y.set(t()*3,t()*3,t()*3),m.setFromEuler(y),_.set(H,H*(.8+t()*.3),H),g.compose(v,m,_),b.setMatrixAt(x,g);let W=We((v.y-r*.55)/(r*.6)+(v.x-s.x)*-.03+(t()-.5)*.5,0,.999);w.setHex(wp[Math.min(wp.length-1,Math.floor(W*5))]),b.setColorAt(x,w)}return b.instanceMatrix.needsUpdate=!0,b.instanceColor&&(b.instanceColor.needsUpdate=!0),e.add(b),e}function Ap(s){let e=new Gt,t=[-.5,0,0,.5,0,0,-.32,.5,.03,.32,.5,.03,0,1,.08];e.setAttribute("position",new rt(t,3)),e.setAttribute("normal",new rt([0,.3,1,0,.3,1,0,.4,1,0,.4,1,0,.6,1],3)),e.setIndex([0,1,2,1,3,2,2,3,4]);let n=xd(new st({color:16777215,roughness:.85,side:dn}),"blade",.16),i=fi(77),r=[],a=.085;for(let b=-13;b<=13;b+=a)for(let g=-7.2;g<=13.8;g+=a){let m=b+(i()-.5)*a*1.6,y=g+(i()-.5)*a*1.6;if(!dd(m,y,.05)||ud(m,y,.08)||s(m,y))continue;let _=on(m*.6,y*.6);if(i()>.35+_*.65)continue;let v=on(m*.3+5,y*.3);r.push({x:m,z:y,h:.12+v*.3+i()*.12,w:.035+i()*.03,a:i()*Math.PI,c:i()})}let o=new Bi(e,n,r.length);o.receiveShadow=!0,o.castShadow=!1;let c=new ot,l=new bt,h=new T,u=new T,f=new yn,d=new Ke,p=[5147193,6134335,7318087,8829008,10796890,12432485];return r.forEach((b,g)=>{u.set(b.x,0,b.z),f.set((Dn(b.x,b.z)-.5)*.4,b.a,(Dn(b.z,b.x)-.5)*.4),l.setFromEuler(f),h.set(b.w,b.h,b.w),c.compose(u,l,h),o.setMatrixAt(g,c);let m=Math.min(p.length-1,Math.floor(b.c*b.c*p.length+on(b.x*.4,b.z*.4)*1.5));d.setHex(p[m]),o.setColorAt(g,d)}),o.instanceMatrix.needsUpdate=!0,o}function Rp(s){let e=fi(91),t=new as(.035,0),n=new st({color:16777215,roughness:.7}),i=[];for(let c=0;c<900&&i.length<260;c++){let l=Ce(-12.8,12.8,e()),h=Ce(-7,13.6,e());!dd(l,h,.15)||ud(l,h,.2)||s(l,h)||on(l*.5+9,h*.5)<.45||i.push(new T(l,.12+e()*.12,h))}let r=new Bi(t,n,i.length),a=new ot,o=new Ke;return i.forEach((c,l)=>{a.makeTranslation(c.x,c.y,c.z),r.setMatrixAt(l,a),o.setHex(e()>.4?16447208:15912766),r.setColorAt(l,o)}),r}function Pp(s){let e=new ft,t=[],n=new st({color:5209394,roughness:.8}),i=new st({color:6000440,roughness:.75,side:dn}),r=new st({color:16106011,roughness:.6}),a=new st({color:4861463,roughness:.95}),o=new Pt(1,8,6);o.scale(.055,.15,.018),o.translate(0,.21,.01);let c=new Pt(1,10,6);c.scale(.14,.02,.24),c.translate(0,0,.22);let l=fi(13);for(let[u,f,d]of s){let p=new He(new Jt(.03,.045,d,6),n);p.position.set(u,d/2,f),p.castShadow=!0,e.add(p);for(let _=0;_<4;_++){let v=new He(c,i);v.position.set(u,d*(.3+_*.15),f),v.rotation.set(-.5,_*2.2+l(),0),v.castShadow=!0,e.add(v)}let b=new ft;b.position.set(u,d,f);let g=new ft;g.rotation.set(-.35,Math.atan2(.4,.9)+(l()-.5)*.6,0),b.add(g);let m=new He(new Jt(.16,.14,.07,18),a);m.rotation.x=Math.PI/2,m.castShadow=!0,g.add(m);let y=16;for(let _=0;_<y;_++){let v=new He(o,r);v.rotation.set(_%2?.15:-.1,0,_/y*Math.PI*2),v.castShadow=!0,g.add(v)}e.add(b),t.push({head:b,phase:l()*6,baseTilt:0})}return{group:e,update:u=>{for(let f of t){let d=Math.sin(u*1.3+f.phase)*.07+Math.sin(u*2.7+f.phase*2)*.03;f.head.rotation.set(d*.5,0,-d)}}}}var Ja=new T;function ti(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;Ja.copy(e),Ja[n]=0,Ja.normalize();let l=.5*a/(a+o),h=1-Ja.angleTo(s)/c;return Math.sign(Ja[t])===1?h*l:o/(a+o)+l+l*(1-h)}var xi=class s extends Ct{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new T,l=new T,h=new T(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,b=new T,g=.5/a;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:b.set(1,0,0),d[y+0]=ti(b,l,"z","y",r,n),d[y+1]=1-ti(b,l,"y","z",r,t);break;case 1:b.set(-1,0,0),d[y+0]=1-ti(b,l,"z","y",r,n),d[y+1]=1-ti(b,l,"y","z",r,t);break;case 2:b.set(0,1,0),d[y+0]=1-ti(b,l,"x","z",r,e),d[y+1]=ti(b,l,"z","x",r,n);break;case 3:b.set(0,-1,0),d[y+0]=1-ti(b,l,"x","z",r,e),d[y+1]=1-ti(b,l,"z","x",r,n);break;case 4:b.set(0,0,1),d[y+0]=1-ti(b,l,"x","y",r,e),d[y+1]=1-ti(b,l,"y","x",r,t);break;case 5:b.set(0,0,-1),d[y+0]=ti(b,l,"x","y",r,e),d[y+1]=1-ti(b,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var gs=s=>(s.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),s),kt=(s,e=.7,t=0)=>new st({color:s,roughness:e,metalness:t});function Os(s,e,t,n,i=10){return new He(new Jt(s,e,t,i),n)}function Xn(s,e,t,n,i=.03){return new He(new xi(s,e,t,2,Math.min(i,s/2,e/2,t/2)),n)}function Ln(s,e,t,n,i=8){let r=s.distanceTo(e),a=Os(t,t,r,n,i);return a.position.copy(s).add(e).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new T(0,1,0),e.clone().sub(s).normalize()),a}function Cp(){let s=new ft,e=kt(3037760,.6,.3),t=fp(),n=new st({color:3960399,map:t,alphaTest:.5,alphaToCoverage:!0,side:dn,roughness:.55,metalness:.3}),i=(r,a,o,c,l)=>{let h=Math.hypot(o-r,c-a),u=Math.atan2(c-a,o-r),f=t.clone();f.needsUpdate=!0,f.repeat.set(h/.13,l/.13);let d=n.clone();d.map=f;let p=new He(new In(h,l-.08),d);p.position.set((r+o)/2,l/2+.02,(a+c)/2),p.rotation.y=-u,p.castShadow=!0,p.receiveShadow=!0,s.add(p);let b=Math.round(h/2.4);for(let g=0;g<=b;g++){let m=r+(o-r)*g/b,y=a+(c-a)*g/b,_=Os(.05,.05,l+.1,e);_.position.set(m,(l+.1)/2,y),s.add(_);let v=new He(new Pt(.065,8,6),e);v.position.set(m,l+.1,y),s.add(v)}s.add(Ln(new T(r,l,a),new T(o,l,c),.035,e)),s.add(Ln(new T(r,.1,a),new T(o,.1,c),.02,e))};return i(ks,ml,11.2,ml,3.6),i(ks,ml,ks,11.6,2.4),gs(s)}function Ip(s,e,t,n=!1){let i=new ft,r=kt(11958853,.65),a=kt(2896440,.5,.5),o=t-e;for(let c=0;c<3;c++){let l=Xn(.13,.04,o,r,.015);l.position.set(s-.15+c*.15,.45,(e+t)/2),i.add(l)}for(let c=0;c<2;c++){let l=Xn(.04,.12,o,r,.015);l.position.set(s+.27,.68+c*.17,(e+t)/2),l.rotation.z=-.12,i.add(l)}for(let c of[e+.25,t-.25]){let l=Xn(.55,.06,.06,a,.02);l.position.set(s+.02,.4,c),i.add(l),i.add(Ln(new T(s-.2,0,c),new T(s-.2,.42,c),.03,a)),i.add(Ln(new T(s+.22,0,c),new T(s+.3,.95,c),.03,a))}return n&&(i.position.x=2*s,i.scale.x=-1),gs(i)}function Up(s,e,t){let n=new ft,i=Xn(1,1.85,.75,kt(15330800,.45,.1),.04);i.position.y=.925,n.add(i);let r=new He(new In(.92,1.74),new st({map:pp(),emissive:16777215,emissiveIntensity:0,roughness:.3})),a=r.material;a.emissiveMap=a.map,a.emissiveIntensity=.55,r.position.set(0,.95,.377),n.add(r);let o=Xn(1.06,.06,.8,kt(1925038,.5),.02);o.position.y=1.88,n.add(o);let c=Os(.2,.2,.7,kt(3833796,.5,.2),14);c.position.set(.75,.35,.1),n.add(c);let l=Os(.21,.21,.06,kt(15265522,.5),14);return l.position.set(.75,.72,.1),n.add(l),n.position.set(s,0,e),n.rotation.y=t,gs(n)}function Dp(s,e,t){let n=new ft,i=kt(5223333,.45,.3),r=kt(1973794,.85),a=kt(12106944,.3,.8),o=.33;for(let b of[-.52,.52]){let g=new He(new Kn(o,.028,8,30),r);g.position.set(b,o,0),n.add(g);for(let m=0;m<8;m++){let y=m/8*Math.PI;n.add(Ln(new T(b-Math.cos(y)*o,o-Math.sin(y)*o,0),new T(b+Math.cos(y)*o,o+Math.sin(y)*o,0),.004,a,4))}}let c=(b,g)=>new T(b,g,0),l=c(-.05,o-.02),h=c(-.18,.86),u=c(.42,.88);n.add(Ln(c(-.52,o),l,.022,i)),n.add(Ln(c(-.52,o),h,.02,i)),n.add(Ln(l,h,.026,i)),n.add(Ln(l,u,.028,i)),n.add(Ln(h.clone().add(c(.02,-.06)),u.clone().add(c(0,-.04)),.024,i)),n.add(Ln(u,c(.52,o),.022,i)),n.add(Ln(u,c(.38,1),.018,a));let f=Ln(new T(.38,1,-.26),new T(.38,1,.26),.016,a);n.add(f);let d=Xn(.22,.05,.1,kt(2762018,.6),.02);d.position.set(-.2,.9,0),n.add(d);let p=Xn(.28,.2,.32,kt(10193514,.9),.02);return p.position.set(.55,.92,0),n.add(p),n.position.set(s,0,e),n.rotation.set(0,t,.08),gs(n)}function Lp(s,e){let t=new ft,n=kt(7173242,.5,.5);t.add(Ln(new T(0,0,0),new T(0,5.6,0),.08,n,10)),t.add(Ln(new T(0,5.6,0),new T(.9,6,.4),.05,n,8));let i=Xn(.6,.14,.3,kt(14672870,.4,.2),.05);return i.position.set(1.05,5.98,.45),i.rotation.y=-.4,t.add(i),t.position.set(s,0,e),gs(t)}function Fp(s,e,t){let n=new ft,i=Xn(.6,.38,.38,kt(3117016,.5),.05);i.position.y=.19,n.add(i);let r=Xn(.62,.07,.4,kt(15922421,.5),.03);r.position.y=.4,n.add(r);let a=Os(.04,.04,.24,kt(10475503,.2),10);a.position.set(.15,.55,.05),n.add(a);let o=Os(.025,.025,.04,kt(15755834,.4),8);return o.position.set(.15,.69,.05),n.add(o),n.position.set(s,0,e),n.rotation.y=t,gs(n)}function bd(s,e,t,n,i){let r=new ft,a=Xn(.62,.3,.32,kt(i,.8),.12);a.position.y=.15,r.add(a);let o=new He(new Kn(.16,.018,6,16,Math.PI),kt(2236962,.8));return o.position.y=.3,r.add(o),r.position.set(s,e,t),r.rotation.y=n,gs(r)}var _l=class{group=new ft;flipper;sunCards=[];cardCache=new Map;setSunColors(e,t){for(let n of this.sunCards)n.mat.map=this.cardTexture(n.text,e,t)}cardTexture(e,t,n){let i=`${e}|${t}|${n}`,r=this.cardCache.get(i);return r||(r=mp(e,t,n),this.cardCache.set(i,r)),r}constructor(e,t,n,i=["#c41f38","#f6f1e6"]){let r=this.group,a=Xn(1.3,.05,.6,kt(15262162,.6),.02);a.position.y=.72,r.add(a);let o=kt(9080724,.4,.6);for(let d of[-.58,.58])for(let p of[-.24,.24]){let b=Os(.02,.02,.72,o,6);b.position.set(d,.36,p),r.add(b)}let c=kt(3817285,.5,.3),l=new In(.4,.5),h=(d,p,b,g)=>{let m=new st({map:this.cardTexture(d,p,b),roughness:.6,side:dn});return g&&this.sunCards.push({mat:m,text:d}),new He(l,m)},u=[[-.3,"20","21",i[0],i[1]],[.3,"19","19","#22335c","#f4f0e4"]],f=null;for(let[d,p,b,g,m]of u){let y=Xn(.46,.6,.06,c,.02);y.position.set(d,1.05,-.06),y.rotation.x=-.18,r.add(y);let _=h(b,g,m,d<0);_.position.set(d,1.06,-.02),_.rotation.x=-.18,r.add(_);let v=new ft;v.position.set(d,1.06+.25*Math.cos(.18),-.02+.25*Math.sin(.18)+.005),v.rotation.x=-.18;let w=h(p,g,m,d<0);w.position.set(0,-.25,.006),v.add(w),r.add(v),p!==b&&(f=v);let S=new He(new Kn(.03,.006,6,12),o);S.position.copy(v.position),S.rotation.y=Math.PI/2,r.add(S)}this.flipper=f,r.position.set(e,0,t),r.rotation.y=n,gs(r)}setFlip(e){let t=e*e*(3-2*e);this.flipper.rotation.x=-.18-(Math.PI*2-.42)*t}};function Np(){let s=new ft,{c:e,g:t}=Kt(128,128);t.fillStyle="#e9f2f6",t.fillRect(0,0,128,128),t.strokeStyle="#2f7fc4",t.lineWidth=7;for(let r=0;r<3;r++){t.beginPath();for(let a=0;a<=128;a+=4)t.lineTo(a,78+r*16+Math.sin(a*.12)*5);t.stroke()}t.fillStyle="#e2483a",t.beginPath(),t.arc(64,44,20,0,Math.PI*2),t.fill();let n=new He(new ma(.12,24),new st({map:Mn(e),roughness:.7,side:dn}));n.position.y=.2,s.add(n);let i=new He(new Jt(.008,.01,.12,6),kt(12884578,.6));return i.position.y=.04,s.add(i),s}var Hp=15327180;function Bp(){let s=new As;s.background=new Ke(Hp),s.fog=new oa(Hp,70,150);let e=new Da(16773334,3.6);e.position.set(14,20,4),e.target.position.set(0,0,2.5),e.castShadow=!0,e.shadow.mapSize.set(4096,4096);let t=e.shadow.camera;t.left=-21,t.right=21,t.top=21,t.bottom=-21,t.near=2,t.far=80,e.shadow.bias=-25e-5,e.shadow.normalBias=.025,e.shadow.radius=2.2,s.add(e,e.target),s.add(new Ia(13624063,14203276,1.35)),Mp(s),Sp(s);let n=new xl;s.add(n.group),s.add(Cp()),s.add(yl({x:-11.2,z:-6,height:8.6,spread:3.4,seed:3,lean:.6,clumps:220})),s.add(yl({x:11.4,z:-5.7,height:6.8,spread:2.6,seed:8,lean:-.4,clumps:150})),s.add(yl({x:-11.6,z:11.6,height:5.2,spread:2,seed:15,lean:.3,clumps:90}));let i=(c,l)=>Math.abs(c+9.95)<.55&&l>1.2&&l<5.8||Math.abs(c+10.1)<.7&&Math.abs(l-8.6)<.7||Math.hypot(c+11.2,l+6)<.9||Math.hypot(c-11.4,l+5.7)<.8;s.add(Ap(i)),s.add(Rp(i));let r=[];for(let c=0;c<7;c++)r.push([ks+.45+c%2*.3,-4+c*.75,1.6+c*7%5*.12]);for(let c=0;c<4;c++)r.push([ks+.45+c%2*.3,10+c*.6,1.5+c*3%4*.12]);let a=Pp(r);s.add(a.group),s.add(Ip(-9.95,1.5,5.5,!0)),s.add(Up(-10.15,8.6,Math.PI/2)),s.add(Dp(-10.5,10.6,Math.PI/2+.05)),s.add(Lp(-11.7,12.4)),s.add(Fp(-10,.6,1.2)),s.add(bd(-9.92,.47,5,Math.PI/2,14242619)),s.add(bd(-10.2,0,6.1,1.3,2838406));let o=new _l(-9,6.9,Math.PI/2);return s.add(o.group),{scene:s,sun:e,hoop:n,scoreBoard:o,update(c){bl.uTime.value=c,a.update(c)}}}function Op(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new Gt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=kp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let b=0;b<a[h].length;++b)d.push(a[h][b][f]);let p=kp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function kp(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Rn(a,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let b=h.getComponent(f,p);o.setComponent(f+u,p,b)}}else a.set(h.array,c);c+=h.count*t}return i!==void 0&&(o.gpuType=i),o}var qa={neutral:{brow:0,browTilt:0,eye:1,mouth:0,smile:0},focus:{brow:-.35,browTilt:.35,eye:.85,mouth:0,smile:-.1},effort:{brow:-.5,browTilt:.65,eye:.45,mouth:.3,smile:-.25},roar:{brow:.25,browTilt:.8,eye:.3,mouth:1,smile:0},cheer:{brow:.6,browTilt:-.15,eye:.55,mouth:.75,smile:.7},smile:{brow:.2,browTilt:-.2,eye:.7,mouth:0,smile:.85},surprise:{brow:1,browTilt:-.35,eye:1.3,mouth:.55,smile:0},dismay:{brow:.35,browTilt:-.75,eye:.7,mouth:.08,smile:-.75}},Vp=()=>({...qa.neutral}),E_=(s,e,t,n)=>(n.brow=s.brow+(e.brow-s.brow)*t,n.browTilt=s.browTilt+(e.browTilt-s.browTilt)*t,n.eye=s.eye+(e.eye-s.eye)*t,n.mouth=s.mouth+(e.mouth-s.mouth)*t,n.smile=s.smile+(e.smile-s.smile)*t,n);function zp(s,e,t,n){if(!s.length)Object.assign(n,qa.neutral);else{let a=0;for(let c=0;c<s.length;c++)s[c].t<=e&&(a=c);let o=s[a];if(e<s[0].t||a===0)Object.assign(n,qa[o.e]);else{let c=o.blend??.18,l=Math.min(1,Math.max(0,(e-o.t)/c));l=l*l*(3-2*l),E_(qa[s[a-1].e],qa[o.e],l,n)}}let i=3.4+t%1.7,r=(e+t*1.31)%i;if(r<.14&&n.eye>.45){let a=Math.sin(r/.14*Math.PI);n.eye*=1-.9*a}return n}var Xe={ankleH:.085,shin:.47,thigh:.46,hipW:.095,hipDown:.05,waistUp:.1,torso:.47,shoulderY:.4,shoulderW:.205,neck:.085,headR:.128,upperArm:.3,foreArm:.275,hand:.1,footFwd:.2,footBack:.065},Za=Xe.thigh+Xe.shin,ja=Xe.ankleH+Za*.985+Xe.hipDown,nt=0,Qe=1,Mt=[1,-1],un=()=>new T,Vs=()=>new bt,Fr=class{pelvis=un();pelvisQ=Vs();waist=un();chestQ=Vs();neck=un();head=un();headQ=Vs();shoulder=[un(),un()];elbow=[un(),un()];wrist=[un(),un()];handQ=[Vs(),Vs()];hip=[un(),un()];knee=[un(),un()];ankle=[un(),un()];footQ=[Vs(),Vs()];forward=un();face=Vp()},wi=new T,zs=new T;function yd(s,e,t,n,i,r,a){wi.subVectors(e,s);let o=wi.length();o<1e-5?(wi.set(0,-1,0),o=1e-5):wi.divideScalar(o);let c=(t+n)*.9995,l=Math.abs(t-n)+.01,h=Math.min(c,Math.max(l,o)),u=(t*t-n*n+h*h)/(2*h),f=Math.sqrt(Math.max(0,t*t-u*u));return zs.copy(i).addScaledVector(wi,-i.dot(wi)),zs.lengthSq()<1e-8&&(zs.set(0,0,1).addScaledVector(wi,-wi.z),zs.lengthSq()<1e-8&&zs.set(1,0,0)),zs.normalize(),r.copy(s).addScaledVector(wi,u).addScaledVector(zs,f),a.copy(s).addScaledVector(wi,h),o<=c}var Gp=new T,Ai=new T,xs=new T;function Wp(s,e,t,n){Ai.subVectors(t,e);let i=Ai.length();return i<1e-6?Ai.set(0,1,0):Ai.divideScalar(i),xs.copy(n).addScaledVector(Ai,-n.dot(Ai)),xs.lengthSq()<1e-8&&(xs.set(0,0,1).addScaledVector(Ai,-Ai.z),xs.lengthSq()<1e-8&&xs.set(1,0,0)),xs.normalize(),Gp.crossVectors(Ai,xs),s.makeBasis(Gp,Ai,xs),s.setPosition(e),s}var VE=new ot;function Nr(s,e){return s.setFromAxisAngle(T_,e)}var T_=new T(0,1,0);function _d(s,e,t,n=12){let i=[];for(let a=0;a<=5;a++){let o=-Math.PI/2+a/5*(Math.PI/2);i.push(new ce(Math.max(1e-4,Math.cos(o)*e),Math.sin(o)*e))}for(let a=0;a<=5;a++){let o=a/5*(Math.PI/2);i.push(new ce(Math.max(1e-4,Math.cos(o)*t),s+Math.sin(o)*t))}return new os(i,n)}function vd(s,e,t=12){let n=[],i=e[0][1],r=e[e.length-1][1],a=4;for(let o=0;o<=a;o++){let c=-Math.PI/2+o/a*(Math.PI/2);n.push(new ce(Math.max(1e-4,Math.cos(c)*i),Math.sin(c)*i))}for(let[o,c]of e.slice(1,-1))n.push(new ce(c,o*s));for(let o=0;o<=a;o++){let c=o/a*(Math.PI/2);n.push(new ce(Math.max(1e-4,Math.cos(c)*r),s+Math.sin(c)*r))}return new os(n,t)}function ni(s,e,t,n,i=14){let r=new Jt(n,t,e-s,i,1,!1);return r.translate(0,(s+e)/2,0),r}function Md(s,e,t){let n=new os(s.map(([i,r])=>new ce(i,r)),e);return n.rotateY(Math.PI),n.scale(1,1,t),n.computeVertexNormals(),n}function w_(s){let e=[],t=new Pt(1,6,4),n=new bt().setFromAxisAngle(new T(1,0,0),-.35),i=new T(0,s*.03,-s*.05),r=110,a=Math.PI*.52,o=new ot,c=new T,l=new T,h=new T,u=new T,f=new T,d=b=>{let g=Math.sin(b*127.1+31.7)*43758.5453;return g-Math.floor(g)};for(let b=0;b<r;b++){let g=a*Math.sqrt((b+.5)/r),m=b*2.39996;if(c.set(Math.sin(g)*Math.cos(m),Math.cos(g),Math.sin(g)*Math.sin(m)).applyQuaternion(n),l.set(c.x*.95,c.y,c.z).multiplyScalar(s*1.06).add(i),l.z>s*.5&&l.y<s*.5)continue;u.copy(c).addScaledVector(new T(0,-1,0),.3+.55*(1-c.y)).normalize(),h.set(0,1,0).cross(u),h.lengthSq()<1e-4&&h.set(1,0,0),h.normalize();let y=.8+.4*d(b);for(let _=0;_<3;_++){let v=s*(.088-.012*_);f.copy(l).addScaledVector(u,s*(.02+.078*_)*y).addScaledVector(h,(_%2?1:-1)*s*.013),o.makeScale(v,v*1.15,v).setPosition(f),e.push(t.clone().applyMatrix4(o))}}let p=Op(e);for(let b of e)b.dispose();return t.dispose(),p}var A_=new T(1,1,1),Gs=new T,bs=new T,Xp=new Map;function $p(s){let e=JSON.stringify(s),t=Xp.get(e);return t||(t=xp(s),Xp.set(e,t)),t}var Yp=s=>s===16052972?13225170:16052972,Qp=s=>new Ke(s).lerp(new Ke(3814962),.5),vl=class{group=new ft;pelvisM;torsoM;neckM;headM;upperM=[];foreM=[];handM=[];thighM=[];shinM=[];footM=[];eyes=[];brows=[];jaw;mouth;teeth;lip;R=.128;scale;kit;constructor(e,t=1){this.scale=t;let n=t,i=e.build??1,r=(V,ne=.6)=>new st({color:V,roughness:ne}),a=r(e.skin,.55),o=r(e.hair,.85),c=e.jersey?new st({map:$p(e.jersey),roughness:.62,alphaTest:.5,alphaToCoverage:!0}):r(e.shirt,.75),l=r(e.tee?e.shirt:e.sleeve??e.skin,e.tee?.75:.55),h=r(e.shorts,.6),u=r(e.shortsTrim,.6),f=r(e.socks,.8),d=r(e.shoes,.45),p=r(e.sole,.6),b=r(Yp(e.shoes),.7),g=new st({color:Qp(e.sole),roughness:.8}),m=e.shoeAccent!==void 0?r(e.shoeAccent,.5):void 0,y=e.headband!==void 0?r(e.headband,.7):void 0,_=e.wristband!==void 0?r(e.wristband,.8):void 0,v=e.kneeSleeve!==void 0?r(e.kneeSleeve,.75):void 0,w=v?r(e.kneeSleeveTrim??e.kneeSleeve,.7):void 0;this.kit={shirt:c,shorts:h,trim:u,socks:f,shoes:d,sole:p,lace:b,outsole:g,accent:m,headband:y,wristband:_,knee:v,kneeTrim:w};let S=r(1774866,.4),x=(...V)=>{let ne=new ft;ne.matrixAutoUpdate=!1;for(let de of V)de.castShadow=!0,de.receiveShadow=!0,ne.add(de);return this.group.add(ne),ne},M=(V,ne)=>new He(V,ne),D=Md([[1e-4,-.2],[.15,-.2],[.17,-.12],[.168,0],[.155,.09],[.15,.13],[1e-4,.13]].map(([V,ne])=>[V*n*i,ne*n]),18,.74),P=M(ni(.1*n,.135*n,.152*n*i,.15*n*i,18),u);P.scale.z=.76,this.pelvisM=x(M(D,(e.longPants,h)),P);let I=e.tee?[[1e-4,0],[.15,0],[.155,.1],[.17,.25],[.19,.35],[.2,.41],[.15,.46],[.06,.48],[1e-4,.48]]:[[1e-4,0],[.148,0],[.152,.1],[.168,.24],[.188,.34],[.192,.4],[.14,.455],[.06,.475],[1e-4,.475]],F=Md(I.map(([V,ne])=>[V*n*i,ne*n]),20,.66),B=[M(F,c)];if(e.jersey){let V=I.filter(([,ne])=>ne>=.2).map(([ne,de])=>[ne*.965*n*i,Math.min(de,.468)*n]);B.push(M(Md(V,20,.66),a))}this.torsoM=x(...B);let U=_d(Xe.neck*1.3*n,.052*n,.048*n,10);this.neckM=x(M(U,a));let H=[],W=[],E=Xe.headR*n;this.R=E;let X=new Pt(E,20,16);X.scale(.93,1.06,1),H.push(M(X,a));let O=M(new Pt(E*.72,14,10),a);O.position.set(0,-E*.38,E*.18),H.push(O),this.jaw=O;let $=M(new Pt(E*.14,8,6),a);$.position.set(0,-E*.1,E*.98),H.push($);for(let V of[-1,1]){let ne=M(new Pt(E*.2,8,6),a);ne.position.set(V*E*.93,-E*.05,-E*.05),ne.scale.set(.6,1,1),H.push(ne);let de=M(new Pt(E*.085,8,6),S);de.position.set(V*E*.34,E*.08,E*.9),de.scale.set(1,1.3,.6),W.push(de),this.eyes[V>0?nt:Qe]=de;let ye=M(new xi(E*.3,E*.075,E*.07,2,E*.03),o);ye.position.set(V*E*.33,E*.34,E*.875),ye.rotation.set(0,V*.32,0),W.push(ye),this.brows[V>0?nt:Qe]=ye}let K=r(3872532,.6);this.mouth=M(new Pt(1,14,10),K),this.teeth=M(new Ct(1,1,1),r(15986662,.5)),this.lip=M(new Kn(E*.11,E*.024,6,14,Math.PI*.75),K),W.push(this.mouth,this.teeth,this.lip);let ge=new st({color:new Ke(e.skin).lerp(new Ke(15230554),.32),roughness:.6});for(let V of[-1,1]){let ne=new T(V*.5,-.15,0);ne.z=Math.sqrt(1-(ne.x/.93)**2-(ne.y/1.06)**2);let de=new T(ne.x/.93**2,ne.y/1.06**2,ne.z).normalize(),ye=M(new Pt(E*.15,12,8),ge);ye.scale.set(1,.62,.22),ye.position.copy(ne).multiplyScalar(E*.985),ye.quaternion.setFromUnitVectors(new T(0,0,1),de),W.push(ye)}let Re=(V,ne,de=0,ye=0,be=1)=>{let De=new Pt(V,20,12,0,Math.PI*2,0,ne);De.scale(.95,be,1);let _t=M(De,o);return _t.position.set(0,de,ye),_t.rotation.x=-.35,_t};switch(e.hairStyle){case"short":{H.push(Re(E*1.06,Math.PI*.5,E*.05,-E*.06,1.05));for(let V=0;V<5;V++){let ne=(V-2)/2,de=M(new Pt(E*.24,8,6),o);de.scale.set(1,.7,.75),de.position.set(ne*E*.5,E*(.5-Math.abs(ne)*.06),E*(.74-Math.abs(ne)*.12)),de.rotation.set(-.5,0,-ne*.4),H.push(de)}break}case"buzz":H.push(Re(E*1.075,Math.PI*.48,E*0,-E*.03));break;case"afro":{let V=new as(E,2),ne=V.attributes.position;for(let ye=0;ye<ne.count;ye++){bs.fromBufferAttribute(ne,ye);let be=1+Math.sin(bs.x*90)*Math.sin(bs.y*80)*Math.sin(bs.z*85)*.05;bs.multiplyScalar(be),ne.setXYZ(ye,bs.x,bs.y,bs.z)}V.scale(1.3,1.15,1.15),V.computeVertexNormals();let de=M(V,o);de.position.set(0,E*.45,-E*.35),H.push(de);break}case"twists":{H.push(Re(E*1.06,Math.PI*.5,E*.03,-E*.05)),H.push(M(w_(E),o));break}case"bun":{H.push(Re(E*1.08,Math.PI*.58,E*.03,-E*.07));let V=M(new Pt(E*.45,12,10),o);V.position.set(0,E*.95,-E*.45),H.push(V);break}case"long":{H.push(Re(E*1.09,Math.PI*.6,E*.03,-E*.08));let V=M(new Pt(E*.95,14,10),o);V.scale.set(1.05,1.35,.55),V.position.set(0,-E*.35,-E*.62),H.push(V);break}case"cap":{H.push(Re(E*1.08,Math.PI*.5,E*.02,-E*.06));let V=r(e.capColor??14240314,.7),ne=M(new Pt(E*1.1,16,10,0,Math.PI*2,0,Math.PI*.5),V);ne.position.set(0,E*.12,-E*.02),H.push(ne);let de=M(new Jt(E*.7,E*.7,E*.08,14,1,!1,-Math.PI/2,Math.PI),V);de.scale.set(1,1,1.2),de.position.set(0,E*.15,E*.75),H.push(de);break}}if(e.headband){let V=M(new Kn(E*.9,E*.1,6,28),y);V.rotation.x=Math.PI/2-.06,V.position.set(0,E*.5,-E*.02),V.scale.set(1,1.02,1.4),H.push(V)}this.headM=x(...H);for(let V of W)V.castShadow=!1,V.receiveShadow=!0,this.headM.add(V);for(let V of[nt,Qe]){let ne=M(vd(Xe.upperArm*n,[[0,.054*n*i],[.4,.058*n*i],[.8,.047*n*i],[1,.044*n*i]]),V===Qe&&e.sleeve?l:a),de=[[1e-4,-.05],[.034,-.044],[.055,-.024],[.065,.008],[.066,.045],[.061,.09],[.054,.13],[.046,.158]],ye=new os(de.map(([ae,ue])=>new ce(ae*n*i,ue*n)),14);ye.translate(-Mt[V]*.006*n*i,0,0);let be=M(ye,V===Qe&&e.sleeve||e.tee?l:a),De=[ne,be];if(e.tee){let ae=M(ni(-.02*n,.14*n,.068*n*i,.062*n*i),l);De.push(ae)}this.upperM[V]=x(...De);let Ie=[M(vd(Xe.foreArm*n,[[0,.045*n*i],[.25,.049*n*i],[.7,.038*n*i],[1,.034*n*i]]),V===Qe&&e.sleeve?l:a)];_&&V===(e.wristbandSide==="right"?Qe:nt)&&Ie.push(M(ni(Xe.foreArm*n*.78,Xe.foreArm*n*.97,.041*n,.038*n),_)),this.foreM[V]=x(...Ie);let tt=M(new xi(.075*n,Xe.hand*n,.035*n,2,.016*n),a);tt.position.y=Xe.hand*n*.48;let et=M(_d(.045*n,.014*n,.012*n,6),a);et.position.set((V===nt?1:-1)*.03*n,.02*n,.012*n),et.rotation.z=(V===nt?-1:1)*.7,this.handM[V]=x(tt,et)}for(let V of[nt,Qe]){let de=[M(_d(Xe.thigh*n,.078*n*i,.06*n*i),e.longPants?h:a)],ye=e.longPants?Xe.thigh*1.02:Xe.thigh*.74;if(de.push(M(ni(-.04*n,ye*n,.115*n*i,.108*n*i,14),h)),e.longPants||de.push(M(ni(ye*n-.025*n,ye*n,.111*n*i,.109*n*i,14),u)),!e.longPants&&e.shortsTrim!==e.shorts){let Be=M(new Ct(.024*n,ye*n*.95,.014*n),u);Be.position.set(-Mt[V]*.112*n*i,ye*n/2-.03*n,0),de.push(Be)}let be=v&&V===(e.kneeSleeveSide==="right"?Qe:nt),De=Be=>(.078+(.06-.078)*Be)*n*i;if(be){let Be=Xe.thigh*n,Pe=.84,qe=.007*n*i;de.push(M(ni(Be*Pe,Be,De(Pe)+qe,De(1)+qe,16),v)),de.push(M(ni(Be*Pe,Be*(Pe+.035),De(Pe)+qe+.002*n,De(Pe+.035)+qe+.002*n,16),w))}this.thighM[V]=x(...de);let Ie=[M(vd(Xe.shin*n,[[0,.06*n*i],[.2,.069*n*i],[.45,.056*n*i],[.75,.045*n*i],[1,.042*n*i]]),e.longPants?h:a)];if(e.longPants?Ie.push(M(ni(0,Xe.shin*n,.07*n,.06*n),h)):Ie.push(M(ni(Xe.shin*n*.6,Xe.shin*n*1,.052*n,.047*n),f)),be){let Be=Xe.shin*n,Pe=.007*n*i,qe=.24;Ie.push(M(ni(0,Be*qe,.06*n*i+Pe,.0685*n*i+Pe,16),v)),Ie.push(M(ni(Be*(qe-.03),Be*qe,.068*n*i+Pe+.002*n,.0685*n*i+Pe+.002*n,16),w)),Ie.push(M(new Pt(.06*n*i+Pe,16,12),v))}this.shinM[V]=x(...Ie);let tt=M(new xi(.105*n,.085*n,(Xe.footFwd+Xe.footBack+.03)*n,2,.035*n),d);tt.position.set(0,-.03*n,(Xe.footFwd-Xe.footBack)/2*n);let et=M(new xi(.119*n,.037*n,(Xe.footFwd+Xe.footBack+.05)*n,2,.015*n),p);et.position.set(0,-Xe.ankleH*n+.0265*n,(Xe.footFwd-Xe.footBack)/2*n);let ae=M(ni(-.02*n,.075*n,.062*n,.057*n),d),ue=M(new xi(.117*n,.014*n,(Xe.footFwd+Xe.footBack+.048)*n,2,.006*n),g);ue.position.set(0,-Xe.ankleH*n+.007*n,(Xe.footFwd-Xe.footBack)/2*n);let xe=[tt,et,ae,ue],Ue=(Xe.footFwd-Xe.footBack)/2*n,Me=M(new xi(.048*n,.012*n,.11*n,1,.005*n),b);if(Me.position.set(0,.012*n,Ue+.04*n),Me.rotation.x=.28,xe.push(Me),m)for(let Be of[-1,1]){let Pe=M(new Ct(.006*n,.024*n,.12*n),m);Pe.position.set(Be*.051*n,-.02*n,Ue-.01*n),Pe.rotation.x=-.15,xe.push(Pe)}this.footM[V]=x(...xe);for(let Be of xe.slice(3))Be.castShadow=!1}}setKit(e){let t=this.kit;e.jersey&&t.shirt.map&&(t.shirt.map=$p(e.jersey));let n=(i,r)=>{i&&r!==void 0&&i.color.setHex(r)};n(t.shorts,e.shorts),n(t.trim,e.shortsTrim),n(t.socks,e.socks),n(t.shoes,e.shoes),n(t.sole,e.sole),e.sole!==void 0&&t.outsole?.color.copy(Qp(e.sole)),e.shoes!==void 0&&n(t.lace,Yp(e.shoes)),n(t.accent,e.shoeAccent),n(t.headband,e.headband),n(t.wristband,e.wristband),n(t.knee,e.kneeSleeve),n(t.kneeTrim,e.kneeSleeveTrim??e.kneeSleeve)}applyFace(e){let t=e.face,n=this.R;for(let l of[nt,Qe]){let h=Math.min(1.4,Math.max(.08,t.eye));this.eyes[l].scale.set(1+.12*Math.max(0,h-1),1.3*h,.6),this.brows[l].position.y=(.34+.07*t.brow)*n,this.brows[l].rotation.z=Mt[l]*t.browTilt*.45}let i=Math.min(1,Math.max(0,t.mouth));this.jaw.position.y=(-.38-.09*i)*n;let r=(-.46-.06*i)*n,a=n*(.12+.13*i+.04*Math.max(0,t.smile)*i),o=n*(.02+.26*i);this.mouth.scale.set(a,o,n*.05),this.mouth.position.set(0,r,n*(.865+.012*i));let c=i<.2&&Math.abs(t.smile)>.15;if(this.mouth.visible=!c,this.lip.visible=c,c){let h=.35+.65*Math.min(1,Math.abs(t.smile));this.lip.scale.set(1,h,1),this.lip.rotation.set(0,0,t.smile>0?-Math.PI*.875:Math.PI*.125),this.lip.position.set(0,r+Math.sign(t.smile)*.1*n*h,n*.885)}this.teeth.visible=i>.35,this.teeth.visible&&(this.teeth.scale.set(a*1.3,Math.min(.05*n,o*.3),.02*n),this.teeth.position.set(0,r+o*.62,n*(.908+.012*i)))}attach(e,t){t.traverse(n=>{n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0)}),this.handM[e].add(t)}apply(e){let t=(i,r,a)=>{i.matrix.compose(r,a,A_),i.matrixWorldNeedsUpdate=!0},n=(i,r,a,o)=>{Wp(i.matrix,r,a,o),i.matrixWorldNeedsUpdate=!0};t(this.pelvisM,e.pelvis,e.pelvisQ),t(this.torsoM,e.waist,e.chestQ),n(this.neckM,e.neck,e.head,Gs.set(0,0,1).applyQuaternion(e.headQ)),t(this.headM,e.head,e.headQ),this.applyFace(e);for(let i of[nt,Qe])Gs.copy(e.forward),n(this.upperM[i],e.shoulder[i],e.elbow[i],Gs),n(this.foreM[i],e.elbow[i],e.wrist[i],Gs),t(this.handM[i],e.wrist[i],e.handQ[i]),Gs.set(0,0,1).applyQuaternion(e.footQ[i]),n(this.thighM[i],e.hip[i],e.knee[i],Gs),n(this.shinM[i],e.knee[i],e.ankle[i],Gs),t(this.footM[i],e.ankle[i],e.footQ[i])}};var Hr=class{group=new ft;members=[];byName=new Map;add(e,t){let n=new vl(t,e.scale),i={actor:e,model:n,pose:new Fr};return this.members.push(i),this.byName.set(e.name,i),this.group.add(n.group),i}precompute(e,t,n=()=>!0){for(let i of this.members)n(i.actor.name)&&i.actor.precompute(e,t)}update(e){for(let t of this.members)t.actor.solve(e,t.pose),t.model.apply(t.pose)}};var Ws=class{keys;tx=[];tz=[];constructor(e){this.keys=e.slice().sort((t,n)=>t.t-n.t),this.computeTangents()}computeTangents(){let e=this.keys,t=e.length;for(let n=0;n<t;n++){let i=e[n];if(i.stop){this.tx[n]=0,this.tz[n]=0;continue}if(i.vx!==void 0&&i.vz!==void 0){this.tx[n]=i.vx,this.tz[n]=i.vz;continue}if(n===0||n===t-1){let _=e[Math.max(0,n-1)],v=e[Math.min(t-1,n+1)],w=v.t-_.t;this.tx[n]=w>0?(v.x-_.x)/w:0,this.tz[n]=w>0?(v.z-_.z)/w:0;continue}let r=e[n-1],a=e[n+1],o=i.t-r.t,c=a.t-i.t,l=(i.x-r.x)/o,h=(i.z-r.z)/o,u=(a.x-i.x)/c,f=(a.z-i.z)/c,d=(l*c+u*o)/(o+c),p=(h*c+f*o)/(o+c),b=Math.hypot(l,h),g=Math.hypot(u,f),m=Math.hypot(d,p),y=Math.min(b,g)*1.6+.05;if(m>y&&(d*=y/m,p*=y/m),b>.01&&g>.01){let _=(l*u+h*f)/(b*g),v=We((_+.2)/1.2,.15,1);d*=v,p*=v}this.tx[n]=d,this.tz[n]=p}}seg(e){let t=this.keys;if(e<=t[0].t)return-1;if(e>=t[t.length-1].t)return t.length-1;let n=0,i=t.length-1;for(;i-n>1;){let r=n+i>>1;t[r].t<=e?n=r:i=r}return n}eval(e,t=[0,0,0,0]){let n=this.keys,i=this.seg(e);if(i<0)return t[0]=n[0].x,t[1]=n[0].z,t[2]=0,t[3]=0,t;if(i>=n.length-1){let _=n[n.length-1];return t[0]=_.x,t[1]=_.z,t[2]=0,t[3]=0,t}let r=n[i],a=n[i+1],o=a.t-r.t,c=(e-r.t)/o,l=c*c,h=l*c,u=2*h-3*l+1,f=h-2*l+c,d=-2*h+3*l,p=h-l,b=(6*l-6*c)/o,g=3*l-4*c+1,m=(-6*l+6*c)/o,y=3*l-2*c;return t[0]=u*r.x+f*o*this.tx[i]+d*a.x+p*o*this.tx[i+1],t[1]=u*r.z+f*o*this.tz[i]+d*a.z+p*o*this.tz[i+1],t[2]=b*r.x+g*this.tx[i]+m*a.x+y*this.tx[i+1],t[3]=b*r.z+g*this.tz[i]+m*a.z+y*this.tz[i+1],t}get start(){return this.keys[0].t}get end(){return this.keys[this.keys.length-1].t}},ys=class{constructor(e,t=0){this.fallback=t;this.keys=e.slice().sort((n,i)=>n.t-i.t)}fallback;keys;eval(e){let t=this.keys;if(!t.length)return this.fallback;if(e<=t[0].t)return t[0].v;if(e>=t[t.length-1].t)return t[t.length-1].v;let n=0,i=t.length-1;for(;i-n>1;){let c=n+i>>1;t[c].t<=e?n=c:i=c}let r=t[n],a=t[i],o=(e-r.t)/(a.t-r.t);return o=o*o*(3-2*o),r.v+(a.v-r.v)*o}};function Jp(s,e,t=.02){let n=s.start,i=s.end,r=Math.max(2,Math.ceil((i-n)/t)+1),a=new Float64Array(r),o=new Float64Array(r),c=[0,0,0,0];for(let m=0;m<r;m++)s.eval(n+m*t,c),a[m]=c[0],o[m]=c[1];let l=Math.ceil(e*3/t),h=[],u=0;for(let m=-l;m<=l;m++){let y=Math.exp(-.5*(m*t/e)**2);h.push(y),u+=y}let f=new Float64Array(r),d=new Float64Array(r);for(let m=0;m<r;m++){let y=0,_=0;for(let v=-l;v<=l;v++){let w=Math.min(r-1,Math.max(0,m+v));y+=a[w]*h[v+l],_+=o[w]*h[v+l]}f[m]=y/u,d[m]=_/u}let p=[],b=Math.max(1,Math.round(.04/t));for(let m=0;m<r;m+=b){let y=Math.max(0,m-1),_=Math.min(r-1,m+1),v=(f[_]-f[y])/((_-y)*t||1),w=(d[_]-d[y])/((_-y)*t||1);p.push({t:n+m*t,x:f[m],z:d[m],vx:v,vz:w})}let g=r-1;return p[p.length-1].t<n+g*t-1e-6&&p.push({t:n+g*t,x:f[g],z:d[g],vx:0,vz:0}),p}var Ed=240,Ka=1/Ed,qp=9.81,cn=new T,zi=new T,Zp=new bt,eo=new bt,Br=new yn,to=new T(1,0,0),no=Xe.footFwd+.025,R_=Xe.footBack+.025,jp=.058,Ml=.55,P_=.3,Sd=60,Kp=new T,C_=new T;function em(s,e,t,n,i,r){let a=Math.sin(t),o=Math.cos(t),c=s+a*no*i,l=e+o*no*i,h=Xe.ankleH*i,u=h*Math.cos(n)+no*i*Math.sin(n),f=h*Math.sin(n)-no*i*Math.cos(n);return r.set(c+a*f,u,l+o*f)}function tm(s,e,t){let n=1/0;for(let i of[no,-R_])for(let r of[jp,-jp])Kp.set(r*t,-Xe.ankleH*t,i*t).applyQuaternion(e),n=Math.min(n,s.y+Kp.y);n<0&&(s.y-=n)}var nm=new T(0,0,1),Gi=class{name;path;face;crouch;width;lean;stagger;sit;expr;phase;arms;look;clips;scale;energy;seatY;yawData=new Float32Array(0);simT0=0;reachFixFrom=-1/0;syncAt=void 0;simFixFrom=-1/0;debugStances;spliceStances(e,t,n){let i=this.syncAt,r=t.findIndex(h=>h.t1>i);if(r<0)return e.map(h=>({...h}));let a=t[r],o=[];for(let h of e){if(h.t0>=a.t0-.25)break;o.push({...h})}if(!o.length)return t.map(h=>({...h}));let c=o[o.length-1];Math.hypot(c.x-a.x,c.z-a.z)<.005&&Math.abs(Rr(c.yaw-a.yaw))<.02&&c.t1>=a.t0?(c.t1=a.t1,c.tp=a.tp??a.t0):(c.t1=Math.max(c.t0+.05,Math.min(c.t1,a.t0-.22)),o.push({...a}));for(let h=r+1;h<t.length;h++)o.push({...t[h]});return o}dropData=new Float32Array(0);stances=[[],[]];airIntervals=[];handProvider=null;ballProvider=null;constructor(e){this.name=e.name,this.path=new Ws(e.path);let t=e.smooth??.1;t>0&&(this.path=new Ws(Jp(this.path,t))),this.face=(e.face??[{t:0,mode:"travel"}]).slice().sort((n,i)=>n.t-i.t),this.crouch=new ys(e.crouch??[],.15),this.width=new ys(e.width??[],.12),this.lean=new ys(e.lean??[],0),this.stagger=new ys(e.stagger??[],0),this.sit=new ys(e.sit??[],0),this.expr=(e.expr??[]).slice().sort((n,i)=>n.t-i.t),this.phase=[...e.name].reduce((n,i)=>n+i.charCodeAt(0)*.37,0),this.arms=(e.arms??[{t:0,mode:"swing"}]).slice().sort((n,i)=>n.t-i.t),this.look=(e.look??[{t:0,target:"ball"}]).slice().sort((n,i)=>n.t-i.t),this.clips=(e.clips??[]).slice().sort((n,i)=>n.t0-i.t0),this.scale=e.scale??1,this.energy=e.energy??1,this.seatY=e.seatY,this.reachFixFrom=e.reachFixFrom??-1/0,this.syncAt=e.syncAt}fixOn(e){return this.syncAt!==void 0&&e<this.syncAt||e>=this.reachFixFrom}fixW(e,t){let n=ve(this.reachFixFrom,this.reachFixFrom+t,e);return this.syncAt===void 0?n:Math.max(n,1-ve(this.syncAt-t,this.syncAt,e))}precompute(e,t){this.simT0=e;let n=Math.ceil((t-e)*Ed)+2;this.yawData=new Float32Array(n),this.airIntervals=[];for(let i of this.clips)i.feet?this.airIntervals.push([i.t0,i.t1]):i.air&&this.airIntervals.push(i.air);if(this.simYaw(e,n),this.syncAt===void 0)this.simFixFrom=this.reachFixFrom,this.simGait(e,n);else{this.simFixFrom=-1/0,this.simGait(e,n);let i=this.stances;this.simFixFrom=this.reachFixFrom,this.simGait(e,n);let r=this.stances;this.stances=[this.spliceStances(i[nt],r[nt],nt),this.spliceStances(i[Qe],r[Qe],Qe)],this.debugStances={A:r,B:i}}this.simDrop(e,t)}simDrop(e,t){let n=Math.ceil((t-e)*Sd)+2,i=new Float32Array(n),r=new Fr,a;for(let f=0;f<n;f++){let d=e+f/Sd;a=this.frame(d,a),i[f]=this.placeFeet(d,a,this.clipAt(d),r)}let o=4,c=2,l=new Float32Array(n);for(let f=0;f<n;f++){let d=0;for(let p=Math.max(0,f-o);p<=Math.min(n-1,f+o);p++)d=Math.max(d,i[p]);l[f]=d}let h=[],u=0;for(let f=-3*c;f<=3*c;f++){let d=Math.exp(-.5*(f/c)**2);h.push(d),u+=d}this.dropData=new Float32Array(n);for(let f=0;f<n;f++){let d=0;for(let p=-3*c;p<=3*c;p++)d+=l[Math.min(n-1,Math.max(0,f+p))]*h[p+3*c];this.dropData[f]=d/u}}airFade(e){let t=1;for(let[n]of this.airIntervals)e<n&&(t=Math.min(t,ve(0,.1,n-e)));return t}smoothDropAt(e){let t=this.dropData.length;if(t<2)return 0;let n=(e-this.simT0)*Sd;if(n<=0||n>=t-1)return 0;let i=Math.floor(n);return Ce(this.dropData[i],this.dropData[i+1],n-i)}desiredYaw(e,t,n,i,r,a){let o=this.face[0];for(let l of this.face)if(l.t<=e)o=l;else break;let c=a;if(o.mode==="travel")i*i+r*r>.16&&(c=Math.atan2(i,r));else if(o.mode==="angle")c=o.angle??0;else if(o.target){let l=typeof o.target=="function"?o.target(e):o.target,h=l[0]-t,u=l[1]-n;h*h+u*u>.01&&(c=Math.atan2(h,u))}return{base:c,yaw:c+(o.offset??0),omega:o.omega??11}}simYaw(e,t){let n=[0,0,0,0];this.path.eval(e,n);let i=this.desiredYaw(e,n[0],n[1],n[2],n[3],0),r=i.yaw,a=0;for(let o=0;o<t;o++){let c=e+o*Ka;this.path.eval(c,n),i=this.desiredYaw(c,n[0],n[1],n[2],n[3],i.base);let l=i.yaw,h=Rr(l-r),u=i.omega,f=u*u*h-2*u*a;a+=f*Ka,a=We(a,-13,13),r+=a*Ka,this.yawData[o]=r}}yawAt(e){let t=We((e-this.simT0)*Ed,0,this.yawData.length-1.001),n=Math.floor(t);return Ce(this.yawData[n],this.yawData[n+1],t-n)}inAir(e){for(let[t,n]of this.airIntervals)if(e>=t&&e<n)return!0;return!1}clipAt(e){let t=null;for(let n of this.clips)e>=n.t0&&e<n.t1&&(t=n);return t}accel(e,t){let n=this.path.eval(e-.04,[0,0,0,0]),i=this.path.eval(e+.04,[0,0,0,0]);return t[0]=(i[2]-n[2])/.08,t[1]=(i[3]-n[3])/.08,t}widthAt(e,t){let n=t??this.path.eval(e,[0,0,0,0]),i=Math.hypot(n[2],n[3]),r=this.yawAt(e),a=i>.05?Math.abs((n[2]*Math.cos(r)-n[3]*Math.sin(r))/i):0,o=this.width.eval(e),c=ve(1.3,3,i)*(1-ve(.5,.85,a));return Ce(o,Math.min(o,.11),c)*this.scale}plantAt(e,t,n){let i=this.path.eval(t,[0,0,0,0]),r=this.yawAt(t),a=this.widthAt(t,i),o=Math.cos(r),c=-Math.sin(r),l=this.accel(t,[0,0]),h=We(-l[0]*.028,-.2,.2),u=We(-l[1]*.028,-.2,.2),f=this.stagger.eval(t)*Mt[e]*this.scale+this.sit.eval(t)*.44*this.scale;return n[0]=i[0]+o*Mt[e]*a+h+Math.sin(r)*f,n[1]=i[1]+c*Mt[e]*a+u+Math.cos(r)*f,n[2]=r+Mt[e]*.12,n}simGait(e,t){let n=[[],[]];this.stances=n;let i=[0,0,0,0],r=[0,0,0];for(let h of[nt,Qe])this.plantAt(h,e,r),n[h].push({t0:-1e9,t1:1/0,x:r[0],z:r[1],yaw:r[2],fromAir:!1});let a=.05,o=[0,.5],c=!1,l=h=>n[h][n[h].length-1].t1===1/0;for(let h=1;h<t;h++){let u=e+h*Ka;if(this.inAir(u)){for(let S of[nt,Qe])l(S)&&(n[S][n[S].length-1].t1=u);c=!0;continue}if(c){c=!1;let S=this.clips.find(x=>x.feet?Math.abs(x.t1-u)<.02:x.air&&Math.abs(x.air[1]-u)<.02);for(let x of[nt,Qe])if(S?.feet){let M={pos:new T,q:new bt},D=this.frame(u-.001);S.feet(x,u-.001,D,M),Br.setFromQuaternion(M.q,"YXZ"),n[x].push({t0:u,t1:1/0,x:M.pos.x,z:M.pos.z,yaw:Br.y,fromAir:!0})}else if(S?.landing){this.path.eval(u,i);let M=this.yawAt(u),[D,P]=S.landing[x];n[x].push({t0:u,t1:1/0,x:i[0]+Math.cos(M)*D+Math.sin(M)*P,z:i[1]-Math.sin(M)*D+Math.cos(M)*P,yaw:M+Mt[x]*.12,fromAir:!0})}else this.plantAt(x,u,r),n[x].push({t0:u,t1:1/0,x:r[0],z:r[1],yaw:r[2],fromAir:!0});a=.05;continue}this.path.eval(u,i);let d=Math.hypot(i[2],i[3]),p=this.yawAt(u),b=d>.05?Math.abs((i[2]*Math.cos(p)-i[3]*Math.sin(p))/d):0,g=this.widthAt(u,i),m=We(.95+.4*d,1,3.3)*this.scale,y=Math.max(.5,2*(2*g-.16));m=Ce(m,Math.min(m,y),ve(.4,.85,b));let _=d>.18?d/m:0,v=u>=this.simFixFrom?Ce(.62,.36,ve(1.4,3.2,d)):Ce(.62,.36,ve(1.6,5.5,d));if(_===0){let S=!1;for(let x of[nt,Qe]){if(!l(x)){S=!0;continue}let M=n[x][n[x].length-1],D=Math.cos(p),P=-Math.sin(p),I=this.stagger.eval(u)*Mt[x]*this.scale+this.sit.eval(u)*.44*this.scale,F=M.x-(i[0]+D*Mt[x]*g+Math.sin(p)*I),B=M.z-(i[1]+P*Mt[x]*g+Math.cos(p)*I);Math.hypot(F,B)>.2*this.scale&&(S=!0),Math.abs(Rr(M.yaw-Mt[x]*.12-p))>.65&&(S=!0)}S&&(_=1.7)}for(let S of[nt,Qe]){if(!l(S))continue;let x=n[S][n[S].length-1],M=Math.cos(p),D=-Math.sin(p),P=Math.hypot(x.x-(i[0]+M*Mt[S]*g),x.z-(i[1]+D*Mt[S]*g)),I=.48*this.scale;P>I&&(_=Math.max(_,2+(P-I)*8))}for(let S of this.clips){if(S.takeoffFoot===void 0||!S.air)continue;let x=S.air[0];if(u<x-.85||u>=x||u>=this.simFixFrom&&x-u<.06)continue;let M=S.takeoffFoot,D=(a+o[M])%1,P=v-D;P<0&&(P+=1);let I=Math.max(_,1.2),F=P,B=1/0;for(let U=0;U<4;U++){let H=P+U,W=Math.abs(H/(x-u)-I);W<B&&(B=W,F=H)}_=F/(x-u),u>=this.simFixFrom&&(_=Math.min(_,3.5))}let w=a+_*Ka;for(let S of[nt,Qe]){let x=a+o[S],M=w+o[S],D=Math.floor(x-v)!==Math.floor(M-v),P=Math.floor(x)!==Math.floor(M);if(D&&l(S)&&(n[S][n[S].length-1].t1=u),P&&!l(S)){let I=_>0?v/_*.5:.15,B=n[S][n[S].length-1].t1>=this.simFixFrom?P_*this.scale/Math.max(.1,d):1/0;this.plantAt(S,u+Math.min(.3,I,B),r),n[S].push({t0:u,t1:1/0,x:r[0],z:r[1],yaw:r[2],fromAir:!1})}}a=w}this.stances=n}findStance(e,t){let n=this.stances[e],i=0,r=n.length-1;if(t<n[0].t0)return 0;for(;i<r;){let a=i+r+1>>1;n[a].t0<=t?i=a:r=a-1}return i}gaitFoot(e,t,n,i,r){let a=this.stances[e],o=this.findStance(e,t),c=a[o],l=this.scale,h=Xe.ankleH*l;if(t<c.t1){let H=0;if(c.t1!==1/0){let W=We((t-(c.t1-.11))/.11,0,1);H=W*W*Ml}em(c.x,c.z,c.yaw,H,l,i),Nr(r,c.yaw),r.multiply(eo.setFromAxisAngle(to,H));return}let u=a[o+1],f=u?u.t0:c.t1+.3,d=We((t-c.t1)/Math.max(.05,f-c.t1),0,1),p=em(c.x,c.z,c.yaw,Ml,l,C_),b=p.x,g=p.z,m=p.y,y=u?u.x:c.x,_=u?u.z:c.z,v=this.inAir((c.t1+f)/2)||this.inAir(t),w=d*d*(3-2*d),S=Math.max(.05,f-c.t1),x=Math.hypot(y-b,_-g)/S,M=We(.045+.042*x,.045,.3)*l,D=c.yaw,P=u?u.yaw:c.yaw,I=D+Rr(P-D)*w;if(v){let H=this.clips.find(ge=>ge.air&&t>=ge.air[0]-.3&&t<=ge.air[1]+.05)??null,W=H?.airFoot?H.airFoot(e,t,n):[Mt[e]*.12,-(Za*.9)*l,.06];cn.set(W[0],W[1],W[2]).applyQuaternion(n.pelvisQ).add(n.pelvis),cn.y=Math.max(cn.y,h);let E=H?.air?H.air[0]:c.t1,X=H?.air?H.air[1]:f,O=ve(c.t1,Math.max(c.t1+.12,E+.08),t),$=ve(X-.16,X,t);i.set(Ce(b,cn.x,O),Ce(m,cn.y,O),Ce(g,cn.z,O)),i.set(Ce(i.x,y,$),Ce(i.y,h,$),Ce(i.z,_,$));let K=Ce(Ml,.15,O)*(1-$);Nr(r,Ce(I,n.yaw+Mt[e]*.1,O*(1-$))),r.multiply(eo.setFromAxisAngle(to,K));return}let F=Math.pow(d,Ce(1,.65,We((x-2)/4,0,1))),B=M*Math.sin(Math.PI*F);i.set(Ce(b,y,w),Ce(m,h,ve(0,.5,d))+B,Ce(g,_,w));let U=Ce(Ml,-.12*(1-We(x/4,0,1)),ve(0,.85,d));Nr(r,I),r.multiply(eo.setFromAxisAngle(to,U))}gaitPlanted(e,t){let n=this.stances[e][this.findStance(e,t)];return t>=n.t0&&t<n.t1}_fa=[0,0];_fb=[0,0];footXZ(e,t,n){let i=this.stances[e],r=this.findStance(e,t),a=i[r],o=i[r+1];if(t<a.t1||!o)return n[0]=a.x,n[1]=a.z,n;let c=We((t-a.t1)/Math.max(.05,o.t0-a.t1),0,1),l=c*c*(3-2*c);return n[0]=Ce(a.x,o.x,l),n[1]=Ce(a.z,o.z,l),n}flightProgress(e){let t=-1/0,n=1/0;for(let i of[nt,Qe]){let r=this.stances[i],a=this.findStance(i,e),o=r[a];if(e>=o.t0&&e<o.t1)return-1;t=Math.max(t,o.t1);let c=r[a+1];n=Math.min(n,c?c.t0:1/0)}return!Number.isFinite(t)||!Number.isFinite(n)||n<=t?-1:We((e-t)/(n-t),0,1)}stanceProgress(e,t){let n=this.stances[e][this.findStance(e,t)];if(!(t>=n.t0&&t<n.t1))return-1;if(n.t1===1/0)return-2;let i=n.tp??n.t0;return(t-i)/(n.t1-i)}_pv=[0,0,0,0];_acc=[0,0];frame(e,t){let n=t??{t:e,x:0,z:0,vx:0,vz:0,ax:0,az:0,speed:0,yaw:0,crouch:0,width:0,pelvis:new T,pelvisQ:new bt,waist:new T,chestQ:new bt,forward:new T,left:new T,stride:0,airborne:!1},i=this.scale;n.t=e;let r=this.path.eval(e,this._pv);n.x=r[0],n.z=r[1],n.vx=r[2],n.vz=r[3],this.accel(e,this._acc),n.ax=this._acc[0],n.az=this._acc[1],n.speed=Math.hypot(n.vx,n.vz),n.yaw=this.yawAt(e),n.crouch=this.crouch.eval(e),n.width=this.width.eval(e),n.forward.set(Math.sin(n.yaw),0,Math.cos(n.yaw)),n.left.set(Math.cos(n.yaw),0,-Math.sin(n.yaw)),n.airborne=this.inAir(e);let a=this.stanceProgress(nt,e),o=this.stanceProgress(Qe,e),c=this.stances[nt][this.findStance(nt,e)],l=this.stances[Qe][this.findStance(Qe,e)],h=(c.x-l.x)*n.forward.x+(c.z-l.z)*n.forward.z,u=this.fixW(e,.3);if(u>0){let B=this.footXZ(nt,e,this._fa),U=this.footXZ(Qe,e,this._fb);h=Ce(h,(B[0]-U[0])*n.forward.x+(B[1]-U[1])*n.forward.z,u)}let f=ve(.3,2.5,n.speed);n.stride=We(h/Math.max(.4,.35+n.speed*.25),-1,1)*f;let d=0,p=1-ve(1.6,2.8,n.speed),b=.045*ve(2,5,n.speed),g=.022*ve(.3,1.2,n.speed)*p;for(let B of[a,o])B>=0&&(d-=b*Math.sin(Math.PI*B),d+=g*Math.sin(Math.PI*B)-g*.5);a<0&&o<0&&!n.airborne&&(d+=b*.6);let m=this.fixW(e,.3);if(m>0){let B=-g*.5;for(let U of[a,o])if(U>=0){let H=Math.sin(Math.PI*U);B+=-b*H+g*H*H}if(a<0&&o<0&&!n.airborne){let U=this.flightProgress(e);B+=b*.6*(U>=0?Math.sin(Math.PI*U):1)}d=Ce(d,B,m)}let y=this.lean.eval(e),_=n.crouch*Ce(1,.55,ve(2.2,4.5,n.speed));n.width=this.widthAt(e,r)/i;let v=.06*ve(1.8,3.6,n.speed)*this.fixW(e,.3),w=ja*i-_*.4*i+d*i-v*i;this.seatY!==void 0&&(w=Ce(w,this.seatY,this.sit.eval(e)));let S=1-ve(.2,1,n.speed);w+=Math.sin(e*2.2+this.phase)*.006*i;let x=n.ax*n.forward.x+n.az*n.forward.z,M=n.ax*n.left.x+n.az*n.left.z,D=We(.05+_*.72+n.speed*.04+x/qp*.55+y,-.6,1.3),P=We(M/qp*.6,-.35,.35),I=-n.stride*.22*this.energy;n.pelvis.set(n.x,w,n.z),n.pelvis.addScaledVector(n.left,Math.sin(e*.9+this.phase)*.018*S*i),n.pelvis.addScaledVector(n.forward,-_*.2*i),Nr(n.pelvisQ,n.yaw+I),n.pelvisQ.multiply(Zp.setFromAxisAngle(to,D*.45)).multiply(eo.setFromAxisAngle(nm,-P*.5)),Nr(n.chestQ,n.yaw-I*.9),n.chestQ.multiply(Zp.setFromAxisAngle(to,D)).multiply(eo.setFromAxisAngle(nm,-P));let F=this.clipAt(e);return F?.body&&F.body(e,n,this),n.waist.set(0,Xe.waistUp*i,0).applyQuaternion(n.pelvisQ).add(n.pelvis),n}armModeTarget(e,t,n,i,r,a){let o=Mt[t],c=this.scale,l=zi.set(o*Xe.shoulderW,Xe.shoulderY,-.01).multiplyScalar(c),h=0,u=0,f=0,d=[o*.6,-.3,-.8],p=[-o,0,0],b=this.energy,g=(m,y)=>Math.sin(n*5.3*b+y+t*2.1)*m;switch(e){case"swing":{let m=ve(.4,3.5,i.speed),y=-o*i.stride*Ce(.35,.72,m)*b+.06,_=Ce(.3,1.35,m),v=Xe.upperArm*c,w=Xe.foreArm*c;h=l.x+o*.06,u=l.y-Math.cos(y)*v-Math.cos(y+_)*w,f=l.z+Math.sin(y)*v+Math.sin(y+_)*w,d=[o*.25,-.2,-1],p=[-o,0,0];break}case"down":h=o*.24,u=-.12,f=.04,d=[o*.3,0,-1];break;case"ready":h=o*.2,u=.24+g(.02,0),f=.32,d=[o*1,-.6,-.2],p=[0,0,1];break;case"catch":h=o*.13,u=.3,f=.5,d=[o*1,-.8,0],p=[-o*.4,0,1];break;case"defend":h=o*.56,u=.18+g(.05,0),f=.22+g(.04,1),d=[o*.4,-1,-.3],p=[0,0,1];break;case"defendHighL":case"defendHighR":{e==="defendHighL"==(t===nt)?(h=o*.3,u=.72+g(.04,0),f=.28,d=[o*1,-.3,0],p=[0,0,1]):(h=o*.5,u=.08+g(.05,2),f=.3,d=[o*.4,-1,-.2],p=[0,-.3,1]);break}case"screen":h=-o*.07,u=.12,f=.2,d=[o*1,-.5,0],p=[0,0,-1];break;case"boxout":h=o*.55,u=.34,f=0,d=[o*.5,-1,-.4],p=[0,0,-1];break;case"rebound":h=o*.2,u=.95,f=.25,d=[o*1,0,0],p=[-o,0,.3];break;case"reach":h=o*.15,u=.98,f=.2,d=[o*1,-.2,-.2],p=[0,0,1];break;case"hips":h=o*.17,u=0,f=.05,d=[o*1,0,-.6],p=[-o,0,0];break;case"celebrate":h=o*.45,u=.88+g(.04,0),f=.08,d=[o*1,-.3,0],p=[-o*.3,0,1];break;case"cheer":{let m=Math.sin(n*9+t*1.3)*.5+.5;h=o*Ce(.3,.42,m),u=Ce(.62,.95,m),f=.15,d=[o*1,-.2,0],p=[-o*.3,0,1];break}case"flex":h=o*.48,u=.42,f=.1,d=[o*1,-1,0],p=[-o,0,.3];break;case"shrug":h=o*.35,u=.05,f=.25,d=[o*1,-1,0],p=[0,1,.2];break;case"headHands":h=o*.15,u=.8,f=.06,d=[o*1,.4,.2],p=[-o,-.6,0];break;case"clap":{let m=Math.max(0,Math.sin(n*13+this.name.length));h=o*Ce(.02,.18,1-m),u=.3,f=.34,d=[o*1,-1,0],p=[-o,0,0];break}case"callL":case"callR":{e==="callL"==(t===nt)?(h=o*.28,u=.88,f=.2,d=[o*1,-.3,0],p=[0,0,1]):(h=o*.25,u=-.1,f=.08,d=[o*.3,0,-1]);break}case"point":{t===Qe?(h=o*.25,u=.5,f=.6,d=[o*1,-.5,0],p=[-o,-.4,0]):(h=o*.25,u=-.1,f=.08,d=[o*.3,0,-1]);break}case"fan":{let m=Math.sin(n*7+this.name.length*.7);t===Qe?(h=o*.1+m*.04,u=.42,f=.32,d=[o*1,-1,0],p=[0,0,-1]):(h=o*.2,u=-.08,f=.2,d=[o*.4,-.5,-.5]);break}case"knees":{let m=r.knee[t];cn.copy(m).addScaledVector(i.forward,.02).add(zi.set(0,.06,0)),a.wrist.copy(cn),a.palm.set(0,-1,0),a.fingers.copy(i.forward),a.pole=new T().copy(i.left).multiplyScalar(o).add(zi.set(0,.3,0));return}case"floorBack":{cn.set(i.pelvis.x,.05*c,i.pelvis.z).addScaledVector(i.forward,-.28*c).addScaledVector(i.left,o*.32*c),a.wrist.copy(cn).add(zi.set(0,.06,0)),a.palm.set(0,-1,0),a.fingers.copy(i.forward).multiplyScalar(-1),a.pole=new T().copy(i.forward).multiplyScalar(-1).addScaledVector(i.left,o);return}case"chestBump":h=o*.38,u=.2,f=-.38,d=[o*.6,-.4,-1],p=[0,0,-1];break}cn.set(h*c,u*c,f*c).applyQuaternion(i.chestQ).add(i.waist),a.wrist.copy(cn),a.palm.set(p[0],p[1],p[2]).applyQuaternion(i.chestQ).normalize(),a.fingers.set(0,0,0),a.pole=(a.pole??new T).set(d[0],d[1],d[2]).applyQuaternion(i.chestQ)}armTarget(e,t,n,i,r){let a=-1;for(let h=0;h<this.arms.length;h++)this.arms[h].t<=t&&(a=h);let o=this.arms[Math.max(0,a)],c=o.blend??.25,l=a<=0?1:ve(o.t,o.t+c,t);if(this.armModeTarget(o.mode,e,t,n,i,r),l<1&&a>0){let h={w:1,wrist:new T,palm:new T,fingers:new T,pole:new T};this.armModeTarget(this.arms[a-1].mode,e,t,n,i,h),r.wrist.lerpVectors(h.wrist,r.wrist,l),r.palm.lerpVectors(h.palm,r.palm,l).normalize(),r.pole&&h.pole&&r.pole.lerpVectors(h.pole,r.pole,l)}}lookParts(e,t,n){let i=-1;for(let c=0;c<this.look.length;c++)this.look[c].t<=e&&(i=c);let r=(c,l)=>c.target==="ball"?this.ballProvider?l.copy(this.ballProvider(e)):l.set(0,3,0):typeof c.target=="function"?l.copy(c.target(e)):l.copy(c.target),a=this.look[Math.max(0,i)];if(r(a,n),i<=0)return 1;let o=ve(a.t,a.t+(a.blend??.3),e);return o<1&&r(this.look[i-1],t),o}lookTarget(e,t){let n=-1;for(let a=0;a<this.look.length;a++)this.look[a].t<=e&&(n=a);let i=(a,o)=>a.target==="ball"?this.ballProvider?o.copy(this.ballProvider(e)):o.set(0,3,0):typeof a.target=="function"?o.copy(a.target(e)):o.copy(a.target),r=this.look[Math.max(0,n)];if(i(r,t),n>0){let a=ve(r.t,r.t+(r.blend??.3),e);if(a<1){let o=i(this.look[n-1],new T);t.lerpVectors(o,t,a)}}return t}_ht={w:0,wrist:new T,palm:new T,fingers:new T,pole:new T};_hb={w:0,wrist:new T,palm:new T,fingers:new T,pole:new T};_f;_ha=[0,0];_hb2=[0,0];placeFeet(e,t,n,i){let r=this.scale;for(let c of[nt,Qe])n?.feet?n.feet(c,e,t,{pos:i.ankle[c],q:i.footQ[c]}):this.gaitFoot(c,e,t,i.ankle[c],i.footQ[c]),tm(i.ankle[c],i.footQ[c],r),i.hip[c].set(Mt[c]*Xe.hipW*r,-Xe.hipDown*r,0).applyQuaternion(t.pelvisQ).add(t.pelvis);if(t.airborne)return 0;let a=Za*r*.995,o=0;for(let c of[nt,Qe]){if(!n?.feet&&this.fixOn(e)&&!this.gaitPlanted(c,e))continue;if(i.hip[c].distanceTo(i.ankle[c])>a){let h=i.hip[c].y-i.ankle[c].y,u=Math.hypot(i.hip[c].x-i.ankle[c].x,i.hip[c].z-i.ankle[c].z),f=Math.sqrt(Math.max(0,a*a-u*u));o=Math.max(o,h-f)}}return Math.min(o,.25*r)}fitSwingFeet(e,t,n){if(t?.feet||!this.fixOn(e))return;let i=this.scale,r=Za*i*.99;for(let a of[nt,Qe]){if(this.gaitPlanted(a,e))continue;let o=n.hip[a].distanceTo(n.ankle[a]);o>r&&(n.ankle[a].sub(n.hip[a]).multiplyScalar(r/o).add(n.hip[a]),tm(n.ankle[a],n.footQ[a],i))}}solve(e,t){let n=this.scale,i=this.frame(e,this._f);this._f=i;let r=this.clipAt(e);t.forward.copy(i.forward),zp(this.expr,e,this.phase,t.face),t.pelvis.copy(i.pelvis),t.pelvisQ.copy(i.pelvisQ),t.waist.copy(i.waist),t.chestQ.copy(i.chestQ);let a=this.placeFeet(e,i,r,t);if(!i.airborne){let d=this.fixW(e,.2);a=Math.min(.25*n,a+d*Math.max(0,this.smoothDropAt(e)-a)),this.fixOn(e)&&(a*=this.airFade(e))}if(a>0){t.pelvis.y-=a,t.waist.y-=a;for(let d of[nt,Qe])t.hip[d].y-=a}this.fitSwingFeet(e,r,t);for(let d of[nt,Qe]){let p=cn.set(0,0,1).applyQuaternion(t.footQ[d]);p.y=0;let b=r?.kneePole?.(d,e,i)??zi.copy(p).normalize().addScaledVector(i.forward,.6).addScaledVector(i.left,Mt[d]*.12);yd(t.hip[d],t.ankle[d],Xe.thigh*n,Xe.shin*n,b,t.knee[d],t.ankle[d])}t.neck.set(0,(Xe.torso-.03)*n,-.01*n).applyQuaternion(t.chestQ).add(t.waist),Br.setFromQuaternion(t.chestQ,"YXZ");let o=Br.y,c=this.fixOn(e),l=(d,p)=>{let b=d.x-t.neck.x,g=d.y-(t.neck.y+.15*n),m=d.z-t.neck.z,y=Rr(Math.atan2(b,m)-o),_=We(y,-1.35,1.35);return c&&(_*=1-ve(2.3,Math.PI,Math.abs(y))),p[0]=_,p[1]=We(-Math.atan2(g,Math.hypot(b,m)),-.6,.75),p},h=this._ha;if(c){let d=this.lookParts(e,zi,cn);if(l(cn,h),d<1){let p=l(zi,this._hb2);h[0]=Ce(p[0],h[0],d),h[1]=Ce(p[1],h[1],d)}}else l(this.lookTarget(e,cn),h);let u=o+h[0],f=h[1];Br.set(f,u,0,"YXZ"),t.headQ.setFromEuler(Br),t.head.set(0,(Xe.neck+Xe.headR*.95)*n,.012*n).applyQuaternion(t.headQ).add(t.neck);for(let d of[nt,Qe]){t.shoulder[d].set(Mt[d]*Xe.shoulderW*n,Xe.shoulderY*n,-.01*n).applyQuaternion(t.chestQ).add(t.waist);let p=this._ht;p.fingers.set(0,0,0),this.armTarget(d,e,i,t,p);let b=0;if(r?.arms&&(b=r.arms(d,e,i,this._hb),b>0&&(p.wrist.lerp(this._hb.wrist,b),p.palm.lerp(this._hb.palm,b).normalize(),p.fingers.lerp(this._hb.fingers,b),this._hb.pole&&p.pole&&p.pole.lerp(this._hb.pole,b))),this.handProvider){let S=this.handProvider(e,d,i,this._hb);S>0&&(p.wrist.lerp(this._hb.wrist,S),p.palm.lerp(this._hb.palm,S).normalize(),(S>.5||p.fingers.lengthSq()<1e-6)&&p.fingers.copy(this._hb.fingers),this._hb.pole&&p.pole&&p.pole.lerp(this._hb.pole,S))}yd(t.shoulder[d],p.wrist,Xe.upperArm*n,Xe.foreArm*n,p.pole??zi.set(0,-1,-1),t.elbow[d],t.wrist[d]);let g=zi.subVectors(t.wrist[d],t.elbow[d]).normalize(),m=p.fingers.lengthSq()>1e-6?cn.copy(p.fingers).normalize().lerp(g,.35).normalize():cn.copy(g),y=p.palm,_=y.clone().addScaledVector(m,-y.dot(m));_.lengthSq()<1e-6&&_.set(0,0,1),_.normalize();let v=new T().crossVectors(m,_),w=new ot().makeBasis(v,m,_);t.handQ[d].setFromRotationMatrix(w)}return t}footfalls(e,t){let n=[];for(let i of[nt,Qe])for(let r of this.stances[i])r.t0>=e&&r.t0<t&&n.push({t:r.t0,k:i,x:r.x,z:r.z,fromAir:r.fromAir});return n.sort((i,r)=>i.t-r.t)}centerAt(e,t=new T){let n=this.path.eval(e,[0,0,0,0]);return t.set(n[0],1.3*this.scale,n[1])}rootAt(e){let t=this.path.eval(e,[0,0,0,0]);return[t[0],t[1]]}};var At=16052972,sm=["ace","big","wing"],Td={base:"#c41f38",trim:"#f6f1e6",numColor:"#f6f1e6",outline:"#1d2230",team:"SUN"},wd=11672370,Ad={base:"#f2c230",trim:"#1d2230",numColor:"#1d2230",outline:"#fbf6ea",team:"SUN"},Rd=2303533,Ud="#e9e1cf",im="#e0661f",Pd={base:Ud,trim:im,numColor:im,outline:"#1d2230",team:"SUN"},Cd=15327695,Wi=14706207,Xi={yellow:{label:"\u9EC4",color:"#f2c230",card:["#f2c230","#1d2230"],players:{ace:{jersey:{...Ad,number:"7"},shorts:Rd,shortsTrim:15909424,socks:At,shoes:14171180,sole:At,headband:14171180,wristband:At,shoeAccent:At},big:{jersey:{...Ad,number:"23"},shorts:Rd,shortsTrim:15909424,socks:2303533,shoes:At,sole:2303533,shoeAccent:15909424},wing:{jersey:{...Ad,number:"11"},shorts:Rd,shortsTrim:15909424,socks:At,shoes:3126179,sole:At,wristband:At,shoeAccent:At,kneeSleeve:At,kneeSleeveTrim:1909296}}},red:{label:"\u8D64",color:"#c41f38",card:["#c41f38","#f6f1e6"],players:{ace:{jersey:{...Td,number:"7"},shorts:wd,shortsTrim:At,socks:At,shoes:2237739,sole:At,headband:At,wristband:At,shoeAccent:12853048},big:{jersey:{...Td,number:"23"},shorts:wd,shortsTrim:At,socks:2303533,shoes:At,sole:2303533,shoeAccent:12853048},wing:{jersey:{...Td,number:"11"},shorts:wd,shortsTrim:At,socks:At,shoes:3126179,sole:At,wristband:At,shoeAccent:At,kneeSleeve:At,kneeSleeveTrim:12853048}}},white:{label:"\u767D",color:Ud,card:[Ud,"#c9551a"],players:{ace:{jersey:{...Pd,number:"7"},shorts:Cd,shortsTrim:Wi,socks:At,shoes:2237739,sole:At,headband:Wi,wristband:Wi,shoeAccent:Wi},big:{jersey:{...Pd,number:"23"},shorts:Cd,shortsTrim:Wi,socks:2303533,shoes:At,sole:2303533,shoeAccent:Wi},wing:{jersey:{...Pd,number:"11"},shorts:Cd,shortsTrim:Wi,socks:At,shoes:3126179,sole:At,wristband:Wi,shoeAccent:At,kneeSleeve:At,kneeSleeveTrim:Wi}}}},_s=Object.keys(Xi),kr="yellow",Id={base:"#22335c",trim:"#f4f0e4",numColor:"#f4f0e4",outline:"#5d95d0",team:"WAVE"},Ri={ace:{scale:1,look:{skin:10117954,hair:1380623,hairStyle:"short",shirt:0,...Xi[kr].players.ace}},big:{scale:1.07,look:{skin:6044198,hair:1183244,hairStyle:"buzz",shirt:0,build:1.14,...Xi[kr].players.big}},wing:{scale:1.02,look:{skin:14462598,hair:2759700,hairStyle:"twists",shirt:0,wristbandSide:"right",...Xi[kr].players.wing}},d1:{scale:.99,look:{skin:15713695,hair:5913124,hairStyle:"short",jersey:{...Id,number:"3"},shirt:0,shorts:1977166,shortsTrim:16052452,socks:16052972,shoes:1909296,sole:16052972,shoeAccent:16052972}},d2:{scale:1.06,look:{skin:8079917,hair:1380365,hairStyle:"afro",jersey:{...Id,number:"34"},shirt:0,shorts:1977166,shortsTrim:16052452,socks:16052972,shoes:16052972,sole:4016746,build:1.12,shoeAccent:2241372}},d3:{scale:1.01,look:{skin:13209442,hair:2037266,hairStyle:"bun",jersey:{...Id,number:"9"},shirt:0,shorts:1977166,shortsTrim:16052452,socks:1977166,shoes:10275898,sole:16052972,headband:16052452,shoeAccent:2241372}}},rm=[{scale:.95,look:{skin:15780260,hair:2825492,hairStyle:"long",shirt:16052454,tee:!0,shorts:6983605,shortsTrim:6983605,socks:16052972,shoes:16052972,sole:14210248}},{scale:1,look:{skin:11565650,hair:1380623,hairStyle:"cap",capColor:14699066,shirt:3840634,tee:!0,shorts:13218954,shortsTrim:13218954,socks:16052972,shoes:2830134,sole:16052972}},{scale:.97,look:{skin:14857358,hair:7031342,hairStyle:"bun",shirt:15771832,tee:!0,shorts:16052454,shortsTrim:16052454,socks:16052972,shoes:16052972,sole:14736592}},{scale:1.02,look:{skin:7226928,hair:1183244,hairStyle:"short",shirt:12853048,tee:!0,shorts:2830134,shortsTrim:2830134,socks:16052972,shoes:16052972,sole:14210248}},{scale:.68,look:{skin:15911590,hair:1905938,hairStyle:"short",shirt:5943520,tee:!0,shorts:2968954,shortsTrim:2968954,socks:16052972,shoes:15909424,sole:16052972,capColor:15909424}},{scale:.98,look:{skin:14197886,hair:3811870,hairStyle:"buzz",shirt:9072576,tee:!0,shorts:4014408,shortsTrim:4014408,socks:4014408,shoes:16052972,sole:16052972,longPants:!0}}];function I_(s,e,t,n,i){return{t0:s,t1:n,air:[e,t],body(r,a){let o=0;if(r<e){let c=(r-s)/(e-s);o=-Math.sin(Math.PI*Math.min(1,c*1.25))*.22+(c>.8?(c-.8)*.4:0)}else if(r<t){let c=(r-e)/(t-e);o=4*i*c*(1-c)+.05}else{let c=(r-t)/(n-t);o=-Math.sin(Math.PI*Math.min(1,c*1.4))*.25*(1-c)}a.pelvis.y+=o,(r<e||r>t)&&(a.crouch=Math.max(a.crouch,-o*2))},airFoot(r){return[r===0?.12:-.12,-.92,.08]}}}function am(s){return s.add(new Gi({name:"ace",path:[{t:0,x:-5,z:6,stop:!0},{t:1,x:-5,z:6,stop:!0},{t:2.2,x:-1,z:4},{t:3.2,x:2.5,z:4.6},{t:4,x:3.6,z:6.4,stop:!0},{t:5,x:3.6,z:6.4,stop:!0},{t:6.4,x:-2,z:7.5},{t:7.4,x:-5,z:6,stop:!0},{t:10,x:-5,z:6,stop:!0}],face:[{t:0,mode:"travel"}],crouch:[{t:0,v:.12}],arms:[{t:0,mode:"swing"}]}),Ri.ace.look),s.add(new Gi({name:"d1",path:[{t:0,x:0,z:2.5,stop:!0},{t:1,x:0,z:2.5,stop:!0},{t:1.8,x:2.2,z:2.5,stop:!0},{t:2.3,x:2.2,z:2.5,stop:!0},{t:3.2,x:-1.5,z:2.5,stop:!0},{t:3.7,x:-1.5,z:2.5,stop:!0},{t:4.4,x:.5,z:2,stop:!0},{t:10,x:.5,z:2,stop:!0}],face:[{t:0,mode:"angle",angle:0}],crouch:[{t:0,v:.55}],width:[{t:0,v:.27}],arms:[{t:0,mode:"defend"}],scale:Ri.d1.scale}),Ri.d1.look),s.add(new Gi({name:"wing",path:[{t:0,x:5,z:1},{t:4,x:5,z:6},{t:8,x:1,z:8},{t:10,x:1,z:8,stop:!0}],crouch:[{t:0,v:.05}],arms:[{t:0,mode:"swing"}],scale:Ri.wing.scale}),Ri.wing.look),s.add(new Gi({name:"big",path:[{t:0,x:-2.5,z:1.2,stop:!0},{t:10,x:-2.5,z:1.2,stop:!0}],face:[{t:0,mode:"angle",angle:.6}],crouch:[{t:0,v:.2}],arms:[{t:0,mode:"down"},{t:1.5,mode:"rebound"},{t:3.2,mode:"down"}],clips:[I_(1.6,2,2.72,3.2,.7)],scale:Ri.big.scale}),Ri.big.look),10}var Sl=new bt,Dd=new T(1,0,0),U_=new T(0,0,1),$i=new T(0,1,0);function Yi(s,e,t=.3){s.chestQ.multiply(Sl.setFromAxisAngle(Dd,e)),s.pelvisQ.multiply(Sl.setFromAxisAngle(Dd,e*t))}function cm(s,e){s.chestQ.multiply(Sl.setFromAxisAngle(U_,e))}function $n(s){let e=s.dipDepth??.2,t=s.absorb??.22,n=s.tuck??.25;return{t0:s.dip,t1:s.end,air:[s.take,s.land],landing:s.landing,body(i,r,a){let o=0,c=0,l=a.scale;if(i<s.take){let h=(i-s.dip)/(s.take-s.dip);o=-e*Math.sin(Math.PI*Math.min(1,h*1.15))*(h<.87?1:1-(h-.87)/.13),c=.3*Math.sin(Math.PI*h)*(e/.2)}else if(i<s.land){let h=(i-s.take)/(s.land-s.take);o=4*s.height*h*(1-h)+.06*Math.sin(Math.PI*h),c=(s.arch??0)*Math.sin(Math.PI*h)}else{let h=(i-s.land)/(s.end-s.land);o=-t*Math.sin(Math.PI*Math.min(1,h*1.6))*(1-h*.5),c=.35*Math.sin(Math.PI*Math.min(1,h*1.6))*(t/.22)}i>=s.take&&i<s.land?r.pelvis.y=Math.max(r.pelvis.y,ja*l)+o*l:r.pelvis.y+=o*l,Yi(r,c)},airFoot(i,r){let a=We((r-s.take)/(s.land-s.take),0,1),o=n*Math.sin(Math.PI*a);return[Mt[i]*.13,-.93+o*.3,.05+o*.2]}}}function lm(s){return{t0:s.start,t1:s.up,body(e,t){let n=ve(s.start,s.sit,e)*(1-ve(s.rise,s.up,e)),i=sd((e-s.start)/(s.sit-s.start))*(1-ve(s.rise,s.up,e));t.pelvis.y=Ce(t.pelvis.y,.2,pl(n)),t.pelvis.addScaledVector(t.forward,-.25*n),t.pelvis.addScaledVector(t.left,s.dir*.25*i),Yi(t,-.55*n+.15*i,.5),cm(t,-s.dir*.35*i)},feet(e,t,n,i){let r=pl(ve(s.start,s.sit,t))*(1-pl(ve(s.rise,s.up,t))),a=Mt[e],o=new T(n.x,.085,n.z).addScaledVector(n.left,a*.25),c=new T(n.x,.09,n.z).addScaledVector(n.forward,.55+(e===nt?.1:-.05)).addScaledVector(n.left,a*.22),l=sd((t-s.start)/(s.sit-s.start));i.pos.lerpVectors(o,c,r).addScaledVector(n.left,-a*.18*l),i.pos.y+=.08*l*(e===Qe?1:.3);let h=n.yaw+a*.25;i.q.setFromAxisAngle($i,h).multiply(Sl.setFromAxisAngle(Dd,-.6*r))},kneePole(e,t,n){return new T().copy(n.forward).add(new T(0,.6,0)).addScaledVector(n.left,Mt[e]*.3)},arms(e,t,n,i){let r=ve(s.start+.15,s.sit,t)*(1-ve(s.rise,s.rise+.35,t));if(r<=0)return 0;let a=Mt[e];return i.wrist.set(n.pelvis.x,.08,n.pelvis.z).addScaledVector(n.forward,-.3).addScaledVector(n.left,a*.3),i.palm.set(0,-1,0),i.fingers.copy(n.forward).multiplyScalar(-1),i.pole=(i.pole??new T).copy(n.forward).multiplyScalar(-1).addScaledVector(n.left,a),r}}}var om=1;function hm(s){let n=9.81*(s.apex-s.take);return{t0:s.gather,t1:s.end,air:[s.take,s.land],takeoffFoot:nt,landing:[[.2,.05],[-.2,-.05]],body(i,r){let a=ja+.07;if(i<s.take){let c=(i-s.gather)/(s.take-s.gather);r.pelvis.y-=.16*Math.sin(Math.PI*Math.min(1,c*1.1));let l=ve(s.take-.16,s.take,i);l>0&&(r.pelvis.y=Ce(r.pelvis.y,a+n*(i-s.take),l)),Yi(r,.18*Math.sin(Math.PI*c)-.12*ve(.75,1,c));return}if(i<s.slam+.01){let c=i-s.take;r.pelvis.y=a+n*c-.5*9.81*c*c;let l=ve(s.take,s.apex-.08,i)*(1-ve(s.apex-.05,s.slam,i)),h=ve(s.apex-.03,s.slam,i);Yi(r,-.42*l+.32*h,.45),cm(r,.12*l);return}if(i<s.release){let c=(i-s.slam)/(s.release-s.slam),l=(s.gripAt?s.gripAt(i):s.grip).y-om,h=a+n*(s.slam-s.take)-.5*9.81*(s.slam-s.take)**2;r.pelvis.y=Ce(h,l,ve(0,.35,c))+Math.sin(c*Math.PI*2)*.03*(1-c),Yi(r,.32*(1-ve(0,.6,c))-.1*Math.sin(c*Math.PI*1.5),.6);return}if(i<s.land){let c=i-s.release,l=(s.gripAt?s.gripAt(s.release):s.grip).y-om;r.pelvis.y=l-.5*9.81*c*c,Yi(r,.08);return}let o=(i-s.land)/(s.end-s.land);r.pelvis.y-=.3*Math.sin(Math.PI*Math.min(1,o*1.5))*(1-o*.4),Yi(r,.4*Math.sin(Math.PI*Math.min(1,o*1.5)))},airFoot(i,r){let a=i===Qe,o=ve(s.take,s.take+.12,r),c=a?[-.13,Ce(-.93,-.5,o),Ce(.05,.42,o)]:[.13,Ce(-.93,-.88,o),Ce(.05,-.32,o)],l=a?[-.14,-.6,-.26]:[.14,-.66,-.36],h=ve(s.slam-.09,s.slam-.01,r),u=r>s.slam?Math.sin(Math.min(1,(r-s.slam)/.42)*Math.PI)*Math.exp(-(r-s.slam)*1.5):0,f=a?[-.13,-.74,.1+.2*u]:[.13,-.77,.02+.16*u],d=ve(s.slam+.03,s.slam+.16,r),p=[a?-.13:.13,-.88,.06],b=ve(s.release-.02,s.release+.14,r);return c.map((g,m)=>Ce(Ce(Ce(g,l[m],h),f[m],d),p[m],b))},kneePole(i,r,a){return new T().copy(a.forward).addScaledVector($i,.2).addScaledVector(a.left,Mt[i]*.15)},arms(i,r,a,o){if(i===nt){let l=ve(s.take-.1,s.take+.12,r)*(1-ve(s.slam,s.slam+.25,r));return l<=0?0:(o.wrist.copy(a.waist).addScaledVector(a.forward,.45).addScaledVector($i,.95).addScaledVector(a.left,.25),o.palm.copy(a.forward),o.fingers.copy($i).addScaledVector(a.forward,.4).normalize(),o.pole=(o.pole??new T).copy(a.left).addScaledVector($i,-.4),l)}let c=ve(s.slam-.03,s.slam-.002,r)*(1-ve(s.release,s.release+.08,r));if(c<=0)return 0;if(o.wrist.copy(s.gripAt?s.gripAt(r):s.grip).add(new T(0,.05,0)).addScaledVector(a.forward,-.06),o.palm.set(0,-1,0).addScaledVector(a.forward,.3).normalize(),o.fingers.copy(a.forward).addScaledVector($i,-.4).normalize(),s.slamBall){let l=ve(s.slam,s.slam+.04,r);if(l<1){let h=.121+.028,u=new T().copy(s.slamBall).addScaledVector(a.forward,-h*.95).addScaledVector($i,-h*.55).addScaledVector(a.left,-.02);o.wrist.lerpVectors(u,o.wrist,l);let f=new T().copy(a.forward).addScaledVector($i,.5).normalize(),d=new T().copy($i).addScaledVector(a.forward,.3).normalize();o.palm.lerpVectors(f,o.palm,l).normalize(),o.fingers.lerpVectors(d,o.fingers,l).normalize()}}return o.pole=(o.pole??new T).copy(a.left).multiplyScalar(-.6).addScaledVector(a.forward,-.6),c}}}var Pi=new T(0,-9.81,0),Qi=240,dm={chest:[0,.3,.3],catch:[0,.32,.42],hipR:[-.24,.02,.2],hipL:[.24,.02,.2],chin:[0,.4,.22],overhead:[0,.82,.12],shotPocket:[-.08,.32,.3],shotSet:[-.06,.72,.16],fakeUp:[-.04,.6,.26],low:[-.1,-.1,.35]},Ft=new T,ii=new T,si=new T,um=new T;function io(s,e,t,n){return n.subVectors(e,s).divideScalar(t).addScaledVector(Pi,-.5*t)}function fm(s,e,t,n,i,r,a){let o=r*r,c=o*r,l=2*c-3*o+1,h=c-2*o+r,u=-2*c+3*o,f=c-o;return a.set(0,0,0).addScaledVector(s,l).addScaledVector(e,h*i).addScaledVector(t,u).addScaledVector(n,f*i)}var pm=.12,El=class{segs=[];actors=new Map;frameCache=new Map;pos=new Float32Array(0);quat=new Float32Array(0);t0=0;freeHook=null;fixFrom=1/0;add(e){return this.segs.push(e),this.segs.sort((t,n)=>t.t0-n.t0),e}segIndex(e){let t=this.segs,n=0;for(let i=0;i<t.length;i++)t[i].t0<=e&&(n=i);return n}frame(e,t){let n=this.actors.get(e),i=this.frameCache.get(e);return i=n.frame(t,i),this.frameCache.set(e,i),i}localToWorld(e,t,n){return Ld.copy(e.chestQ),Ld.slerp(D_.setFromAxisAngle(Qt,e.yaw),.5),n.set(t[0],t[1],t[2]).applyQuaternion(Ld).add(e.waist)}holdPos(e,t,n){let i=this.segs.indexOf(e),r=this.segs[i-1];return r&&r.kind==="dribble"&&this.isGather(r,e)&&t<e.t0+pm?this.gatherPos(r,e,t,n):this.holdKeysPos(e,t,n)}isGather(e,t){return t.kind==="hold"&&t.t0>=this.fixFrom&&e.actor===t.actor&&Math.abs(e.t1-t.t0)<.001}gatherPos(e,t,n,i){let r=e.bounces[e.bounces.length-1],a=this.contactPoint(e,r.hand,n,r.h,new T);return this.holdKeysPos(t,n,i),i.lerp(a,1-ve(r.catch,t.t0+pm,n))}holdKeysPos(e,t,n){let i=this.frame(e.actor,t),r=e.keys,a=(l,h)=>{if(l.w)return h.copy(l.w);let u=typeof l.a=="string"?dm[l.a]:l.a??dm.chest;return this.localToWorld(i,u,h)};if(t<=r[0].t||r.length===1)return a(r[0],n);if(t>=r[r.length-1].t)return a(r[r.length-1],n);let o=0;for(;o<r.length-2&&r[o+1].t<=t;)o++;let c=ve(r[o].t,r[o+1].t,t);return a(r[o],si),a(r[o+1],um),n.lerpVectors(si,um,c)}contactPoint(e,t,n,i,r){let a=this.frame(e.actor,n),o=Mt[t],c=i??Math.max(.5,a.pelvis.y-.2);return r.set(a.x,c,a.z).addScaledVector(a.left,o*.3*this.actors.get(e.actor).scale).addScaledVector(a.forward,.3)}dribbleState(e,t,n,i){let r=e.bounces,a=this.segs.indexOf(e),o=this.segs[a-1],c=this.segs[a+1],l=(M,D)=>{if(M===0&&o&&o.kind!=="flight")return this.posAtSeg(o,r[0].rel,D);let P=M===0?e.startHand:r[M-1].hand;return this.contactPoint(e,P,r[M].rel,r[M-1]?.h,D)},h=(M,D)=>M===r.length-1&&c&&c.kind!=="flight"&&Math.abs(c.t0-r[M].catch)<.001?this.posAtSeg(c,r[M].catch,D):this.contactPoint(e,r[M].hand,r[M].catch,r[M].h,D),u=(M,D)=>{let P=this.frame(e.actor,r[M].floor);return D.set(P.x,.121,P.z).addScaledVector(P.left,r[M].fx).addScaledVector(P.forward,r[M].fz)},f=0;for(;f<r.length-1&&r[f+1].rel<=t;)f++;let d=r[f];if(t<d.rel)return l(0,n);if(t<d.floor){l(f,Ft),u(f,ii);let M=d.floor-d.rel;io(Ft,ii,M,si);let D=t-d.rel,P=.1;if(f===0&&e.t0>=this.fixFrom&&o&&o.kind==="hold"&&o.actor===e.actor&&D<P&&M>P+.02){let I=this.frame(e.actor,d.rel),F=new T(I.vx,0,I.vz),B=new T().copy(Ft).addScaledVector(si,P).addScaledVector(Pi,.5*P*P),U=new T().copy(si).addScaledVector(Pi,P);return fm(Ft,F,B,U,P,D/P,n),i&&i.lerpVectors(F,U,D/P),n}return n.copy(Ft).addScaledVector(si,D).addScaledVector(Pi,.5*D*D),i&&i.copy(si).addScaledVector(Pi,D),n}if(t<d.catch){u(f,Ft),h(f,ii);let M=d.catch-d.floor;io(Ft,ii,M,si);let D=t-d.floor;return n.copy(Ft).addScaledVector(si,D).addScaledVector(Pi,.5*D*D),i&&i.copy(si).addScaledVector(Pi,D),n}if(f===r.length-1)return e.t0>=this.fixFrom&&!(c&&c.kind!=="flight"&&Math.abs(c.t0-d.catch)<.001)?c&&this.isGather(e,c)?this.gatherPos(e,c,t,n):this.contactPoint(e,d.hand,t,d.h,n):h(f,n);let p=r[f+1],b=h(f,new T),g=u(f,new T),m=d.catch-d.floor,y=io(g,b,m,new T).addScaledVector(Pi,m),_=l(f+1,new T),v=u(f+1,new T),w=io(_,v,p.floor-p.rel,new T),S=p.rel-d.catch,x=We((t-d.catch)/S,0,1);return y.multiplyScalar(.6),w.multiplyScalar(.6),fm(b,y,_,w,S,x,n),n}flightEnds(e,t,n){let i=this.segs.indexOf(e);e.from?t.copy(e.from):this.posAtSeg(this.segs[i-1],e.t0,t),e.to?n.copy(e.to):this.posAtSeg(this.segs[i+1],e.t1,n)}posAtSeg(e,t,n){switch(e.kind){case"hold":return this.holdPos(e,t,n);case"dribble":return this.dribbleState(e,t,n);case"flight":{let i=new T,r=new T,a=new T;this.flightEnds(e,i,r);let o=e.t1-e.t0;io(i,r,o,a);let c=We(t-e.t0,0,o);return n.copy(i).addScaledVector(a,c).addScaledVector(Pi,.5*c*c)}case"free":return this.sampleRaw(t,n)}}precompute(e,t){this.t0=e;let n=Math.ceil((t-e)*Qi)+2;this.pos=new Float32Array(n*3),this.quat=new Float32Array(n*4);let i=new T,r=new T,a=new T,o=new bt,c=new bt,l=new T,h=null,u=null;for(let f=0;f<n;f++){let d=e+f/Qi,p=this.segs[this.segIndex(d)];if(p.kind==="free"){if(!h){let g=p.v0?p.v0.clone():a.clone();h={p:r.clone(),v:g}}let b=1/Qi;if(h.v.addScaledVector(Pi,b),h.p.addScaledVector(h.v,b),this.freeHook?.(h.p,h.v,b),h.p.y<.121)if(h.p.y=.121,h.v.y<-.6)h.v.y=-h.v.y*.72,h.v.x*=.86,h.v.z*=.86;else{h.v.y=0;let g=Math.hypot(h.v.x,h.v.z),m=Math.max(0,g-.55*b)/(g||1);h.v.x*=m,h.v.z*=m}h.p.z<-4.55&&h.v.z<0&&(h.p.z=-4.55,h.v.z*=-.4),Math.abs(h.p.x)>10.6&&(h.p.x=Math.sign(h.p.x)*10.6,h.v.x*=-.4),i.copy(h.p)}else h=null,this.posAtSeg(p,d,i);if(f>0&&a.subVectors(i,r).multiplyScalar(Qi),p.kind==="hold"){let b=this.frame(p.actor,d);u!==null&&(c.setFromAxisAngle(Qt,b.yaw-u),o.premultiply(c)),u=b.yaw}else{u=null;let b=Math.hypot(a.x,a.z);if(b>.05){l.set(a.z,0,-a.x).normalize();let g=b/.121;p.kind==="flight"&&(g=p.spin??9),p.kind==="dribble"&&(g=Math.min(g,14)),c.setFromAxisAngle(l,g/Qi),o.premultiply(c)}}o.normalize(),this.pos[f*3]=i.x,this.pos[f*3+1]=i.y,this.pos[f*3+2]=i.z,this.quat[f*4]=o.x,this.quat[f*4+1]=o.y,this.quat[f*4+2]=o.z,this.quat[f*4+3]=o.w,r.copy(i)}}sampleRaw(e,t){let n=this.pos.length/3;if(n<2)return t.set(0,1,0);let i=We((e-this.t0)*Qi,0,n-1.001),r=Math.floor(i),a=i-r,o=this.pos;return t.set(Ce(o[r*3],o[r*3+3],a),Ce(o[r*3+1],o[r*3+4],a),Ce(o[r*3+2],o[r*3+5],a))}positionAt(e,t=new T){return this.sampleRaw(e,t)}quaternionAt(e,t=new bt){let n=this.quat.length/4,i=We((e-this.t0)*Qi,0,n-1.001),r=Math.round(i),a=this.quat;return t.set(a[r*4],a[r*4+1],a[r*4+2],a[r*4+3])}floorContacts(){let e=[],t=this.pos,n=t.length/3;for(let i=2;i<n-1;i++){let r=t[i*3+1];if(r>.121+.025)continue;let a=t[(i-1)*3+1],o=t[(i+1)*3+1],c=t[(i-2)*3+1];if(!(a>r+1e-5&&o>r+1e-5))continue;let l=(c-r)*Qi/2;l<.5||e.push({t:this.t0+i/Qi,x:t[i*3],z:t[i*3+2],v:l})}return e}catches(){let e=[];for(let t=1;t<this.segs.length;t++){let n=this.segs[t],i=this.segs[t-1];(n.kind==="hold"||n.kind==="dribble")&&(i.kind==="flight"||i.kind==="free")&&e.push(n.t0)}return e}ownerAt(e){let t=this.segs[this.segIndex(e)];return t.kind==="hold"||t.kind==="dribble"?t.actor:null}handTarget(e,t,n,i,r){let a=this.segIndex(n),o=this.segs[a],c=this.segs[a+1],l=this.segs[a-1];if(c&&(c.kind==="hold"||c.kind==="dribble")&&c.actor===e&&!((o.kind==="hold"||o.kind==="dribble")&&o.actor===e)){let h=c.t0-n;if(h<.38){let u=ve(.38,.05,h);return this.posAtSeg(c,c.t0,Ft),(c.kind==="hold"?this.holdHands(c,t,Ft,i,r):this.dribbleWaitHand(c,t,Ft,i,r))*u}}if((o.kind==="hold"||o.kind==="dribble")&&o.actor===e){let h;o.kind==="hold"?(this.positionAt(n,Ft),h=this.holdHands(o,t,Ft,i,r,n)):h=this.dribbleHand(o,t,n,i,r);let u=.18;if(h===0&&l&&l.kind==="hold"&&l.actor===e&&o.t0>=this.fixFrom&&n-o.t0<u)return this.positionAt(n,Ft),this.holdHands(l,t,Ft,i,r,n)*(1-ve(0,u,n-o.t0));if(h>0&&o.kind==="dribble"&&l&&l.kind==="hold"&&l.actor===e&&o.t0>=this.fixFrom&&n-o.t0<u){let f=this._tmpHT2;this.positionAt(n,ii);let d=this.holdHands(l,t,ii,i,f,n);if(d>0){let p=ve(0,u,n-o.t0);return r.wrist.lerpVectors(f.wrist,r.wrist,p),r.palm.lerpVectors(f.palm,r.palm,p).normalize(),r.fingers.lerpVectors(f.fingers,r.fingers,p).normalize(),Ce(d,h,p)}}if(h>0&&o.kind==="hold"&&l&&l.kind==="dribble"&&this.isGather(l,o)&&n-o.t0<u){let f=this._tmpHT2,d=this.dribbleHand(l,t,n,i,f);if(d>0){let p=ve(0,u,n-o.t0);return r.wrist.lerpVectors(f.wrist,r.wrist,p),r.palm.lerpVectors(f.palm,r.palm,p).normalize(),r.fingers.lerpVectors(f.fingers,r.fingers,p).normalize(),Ce(d,h,p)}}return h===0&&c&&c.kind==="hold"&&c.actor===e&&c.t0>=this.fixFrom&&c.t0-n<u?(this.positionAt(n,Ft),this.holdHands(c,t,Ft,i,r,n)*ve(u,0,c.t0-n)):h}if(l&&l.kind==="hold"&&l.actor===e&&o.kind==="flight"){let h=n-o.t0,u=l.follow==="shot"?.75:.32;if(h<u&&l.follow!=="none"){this.positionAt(o.t0,Ft);let f=this.holdHands(l,t,Ft,this.frame(e,o.t0),r);if(f<=0)return 0;this.positionAt(o.t0+.05,ii),si.subVectors(ii,Ft).normalize();let d=l.follow==="shot"?.12:.28;return r.wrist.addScaledVector(si,d*ve(0,.12,h)),l.follow==="shot"&&(t===Qe||l.hands!=="shoot")&&(r.palm.set(0,-1,0).addScaledVector(i.forward,.6).normalize(),r.fingers.copy(i.forward).addScaledVector(Qt,-.8).normalize()),f*(1-ve(u*.55,u,h))}}return 0}holdHands(e,t,n,i,r,a){let o=this.handsConfig(e.hands,t,n,i,r);if(!e.handsTo||!e.handsBlend)return o;let c=ve(e.handsBlend[0],e.handsBlend[1],a??i.t);if(c<=0)return o;let l=this._tmpHT,h=this.handsConfig(e.handsTo,t,n,i,l);return o===0?(r.wrist.copy(l.wrist),r.palm.copy(l.palm),r.fingers.copy(l.fingers),l.pole&&(r.pole=(r.pole??new T).copy(l.pole)),h*c):h===0?o*(1-c):(r.wrist.lerp(l.wrist,c),r.palm.lerp(l.palm,c).normalize(),r.fingers.lerp(l.fingers,c).normalize(),r.pole&&l.pole&&r.pole.lerp(l.pole,c),1)}_tmpHT2={w:0,wrist:new T,palm:new T,fingers:new T,pole:new T};_tmpHT={w:0,wrist:new T,palm:new T,fingers:new T,pole:new T};handsConfig(e,t,n,i,r){let a=Mt[t],o=.121+.028;return e==="L"&&t!==nt||(e==="R"||e==="slam")&&t!==Qe?0:e==="slam"?(r.wrist.copy(n).addScaledVector(i.forward,-o*.55).addScaledVector(Qt,o*.8),r.palm.set(0,-1,0).addScaledVector(i.forward,.6).normalize(),r.fingers.copy(i.forward).addScaledVector(Qt,-.35).normalize(),r.pole=(r.pole??new T).copy(i.left).multiplyScalar(-.7).addScaledVector(Qt,-.3).addScaledVector(i.forward,-.5),1):e==="shoot"&&t===Qe?(r.wrist.copy(n).addScaledVector(i.forward,-o*.95).addScaledVector(Qt,-o*.55).addScaledVector(i.left,-.02),r.palm.copy(i.forward).addScaledVector(Qt,.5).normalize(),r.fingers.copy(Qt).addScaledVector(i.forward,.3).normalize(),r.pole=(r.pole??new T).copy(i.left).multiplyScalar(-.5).addScaledVector(Qt,-1).addScaledVector(i.forward,.2),1):e==="L"||e==="R"?(r.wrist.copy(n).addScaledVector(i.left,a*o*.75).addScaledVector(Qt,o*.55).addScaledVector(i.forward,-.05),r.palm.copy(i.left).multiplyScalar(-a).addScaledVector(Qt,-.6).normalize(),r.fingers.copy(i.forward).addScaledVector(Qt,-.3).normalize(),r.pole=(r.pole??new T).copy(i.left).multiplyScalar(a).addScaledVector(i.forward,-.8).addScaledVector(Qt,-.3),1):(r.wrist.copy(n).addScaledVector(i.left,a*o).addScaledVector(i.forward,-.06).addScaledVector(Qt,-.02),r.palm.copy(i.left).multiplyScalar(-a),r.fingers.copy(i.forward).addScaledVector(Qt,.5).normalize(),r.pole=(r.pole??new T).copy(i.left).multiplyScalar(a).addScaledVector(Qt,-1).addScaledVector(i.forward,-.3),1)}onTop(e,t,n,i){let r=Mt[t];i.wrist.copy(e).addScaledVector(Qt,.121+.03).addScaledVector(n.left,r*.045).addScaledVector(n.forward,-.055),i.palm.set(0,-1,0),i.fingers.copy(n.forward).addScaledVector(n.left,-r*.3).addScaledVector(Qt,-.25).normalize(),i.pole=(i.pole??new T).copy(n.left).multiplyScalar(r).addScaledVector(n.forward,-.9).addScaledVector(Qt,-.2)}dribbleWaitHand(e,t,n,i,r){return t!==e.startHand?0:(this.onTop(n,t,i,r),1)}dribbleHand(e,t,n,i,r){let a=e.bounces,o=0;for(;o<a.length-1&&a[o+1].rel<=n;)o++;let c=a[o],l=o===0?e.startHand:a[o-1].hand,h=c.hand;if(n<c.rel)return t!==e.startHand?0:(this.positionAt(n,Ft),this.onTop(Ft,t,i,r),1);if(n>=c.catch)return t!==h?0:(this.positionAt(n,Ft),this.onTop(Ft,t,i,r),1);let u=(n-c.rel)/(c.catch-c.rel);if(t===l){this.positionAt(c.rel,Ft),this.onTop(Ft,t,this.frameAtRel(e,c.rel),r);let f=r.wrist.clone();if(t===h){this.positionAt(c.catch,ii);let d={w:1,wrist:new T,palm:new T,fingers:new T,pole:new T};this.onTop(ii,t,i,d);let p=.14*Math.sin(Math.PI*Math.min(1,u*1.6));return r.wrist.lerpVectors(f,d.wrist,ve(.2,.95,u)),r.wrist.y-=p,r.wrist.y+=.04*ve(.6,1,u),1}return r.wrist.copy(f).addScaledVector(i.left,-Mt[t]*.12*ve(0,.4,u)),r.wrist.y-=.12*ve(0,.35,u),1-ve(.35,1,u)}return t===h?(this.positionAt(c.catch,ii),this.onTop(ii,t,i,r),r.wrist.y+=.05*(1-ve(.7,1,u)),ve(.05,.75,u)):0}frameAtRel(e,t){return this.frame(e.actor,t)}},Ld=new bt,D_=new bt,Qt=new T(0,1,0),ST=new T(0,3.05,0);var mm=[0,0],Y=(s,e,t,n=!1)=>({t:s,x:e,z:t,stop:n}),It=(s,e,t)=>new T(s,e,t),gm=11.55,L_={wing:7.7,d3:8.3,d2:8.3,big:8.6,ace:12.5,d1:14.05};function bm(s,e){let t=s.eval(e,[0,0,0,0]);return[t[0],t[1]]}function xm(s,e,t,n){let i=[],r=n.dt??.1;for(let a=e;a<=t+1e-6;a+=r){let[o,c]=bm(s,a-n.lag),l=mm[0]-o,h=mm[1]+.4-c,u=Math.hypot(l,h)||1;l/=u,h/=u,i.push({t:a,x:o+l*n.gap+(n.side??0)*-h,z:c+h*n.gap+(n.side??0)*l})}return i}function F_(s,e,t,n,i,r,a){let o=[];for(let c=0;c<e;c++){let l=s+c*t;o.push({rel:l,floor:l+t*.36,catch:l+t*.7,hand:n,fx:i,fz:r,h:a})}return o}var Hn=s=>e=>bm(s(),e);function ym(){let s=new Hr,e=new El;e.fixFrom=gm;let t=[],n=(E,X,O=1)=>t.push({s:E,label:X,weight:O}),i=[],r=new Map,a=E=>()=>r.get(E),o=E=>{let X=Ri[E.name],O={...E,look:X.look,scale:X.scale};return i.push(O),r.set(E.name,new Ws(E.path)),O},c={check:1.6,dribble:3,noLook:8.25,wingCatch:8.67,shotFake:9.2,shotRelease:10.45,rimHit:11.5,rebound:12.25,outlet:13.25,aceCatch2:13.7,screen:14.75,hesi:15.05,cross:15.28,fall:15.45,gather:16.45,take:16.85,apex:17.27,slam:17.32,resume:17.3255,release:17.7,land:18.12,bump:19.35,five:20.05,flip:19.25},l=It(-.03,3.05+.01,.229+.005),h=It(-.04,3.05+.12,.03),u=o({name:"ace",expr:[{t:-3,e:"neutral"},{t:1.4,e:"focus"},{t:8.6,e:"neutral"},{t:13.4,e:"focus"},{t:16.45,e:"effort",blend:.15},{t:17.3,e:"roar",blend:.06},{t:18.95,e:"cheer",blend:.25},{t:20.9,e:"smile",blend:.4}],path:[Y(-3,.3,8.75,!0),Y(1.9,.3,8.75,!0),Y(2.3,.28,8.6,!0),Y(2.9,.25,8.45,!0),Y(3.6,.5,8.38),Y(4.25,.12,8.32),Y(4.75,.35,8.25,!0),Y(5.35,.25,8.3),Y(5.9,.35,8.2,!0),Y(6.4,.38,8.1,!0),Y(6.82,-.55,7.8),Y(6.98,-.66,7.74,!0),Y(7.58,1,7.05),Y(7.8,1.32,6.95,!0),Y(8.1,1.85,7.7,!0),Y(8.6,1.85,7.7,!0),Y(9.4,1.2,7.8),Y(10.8,-.9,7.8),Y(11.6,-1.5,7.75,!0),Y(13.2,-1.55,7.7,!0),Y(13.7,-1.6,7.6,!0),Y(14.4,-1.6,7.55,!0),Y(14.85,-1.85,7.5),Y(15.18,-2.05,7.45,!0),Y(15.48,-1.6,6.85),Y(15.85,-1.15,5.3),Y(16.2,-.85,3.85),Y(16.5,-.6,2.78),Y(16.7,-.38,2.16),Y(c.take,-.24,1.72),Y(c.slam,-.08,.6),Y(c.release,-.06,.52),Y(c.land,-.12,.85,!0),Y(18.5,-.15,.95,!0),Y(19.05,-.4,1.95,!0),Y(19.7,-.4,1.98,!0),Y(20.05,-.3,2.05,!0),Y(21,-.35,2.1,!0),Y(23,0,3.2),Y(24.5,.3,3.8,!0),Y(40,.3,3.8,!0)],face:[{t:-3,mode:"target",target:[.3,0]},{t:8.5,mode:"travel"},{t:11.3,mode:"target",target:[-1,1.4]},{t:13.4,mode:"target",target:[-.6,2]},{t:13.9,mode:"target",target:[0,0]},{t:15.5,mode:"travel",omega:14},{t:16.55,mode:"target",target:[0,0],omega:14},{t:18.2,mode:"target",target:[4,3]},{t:18.9,mode:"target",target:Hn(a("big"))},{t:19.75,mode:"target",target:Hn(a("wing"))},{t:20.6,mode:"target",target:[-9,4]},{t:22,mode:"travel"},{t:24.4,mode:"target",target:[-9,4]}],crouch:[{t:0,v:.08},{t:2.2,v:.1},{t:2.7,v:.35},{t:3.2,v:.3},{t:4.6,v:.38},{t:5.9,v:.36},{t:6.25,v:.14},{t:6.45,v:.16},{t:6.7,v:.5},{t:7.5,v:.48},{t:7.85,v:.42},{t:8.1,v:.3},{t:8.6,v:.15},{t:11.5,v:.12},{t:13.5,v:.25},{t:13.9,v:.38},{t:14.9,v:.36},{t:15.1,v:.2},{t:15.3,v:.5},{t:15.9,v:.42},{t:16.4,v:.35},{t:18.2,v:.2},{t:18.7,v:.05},{t:21,v:.03}],width:[{t:0,v:.13},{t:2.6,v:.2},{t:6.6,v:.22},{t:8.6,v:.14},{t:13.8,v:.2},{t:18.3,v:.17},{t:21,v:.13}],stagger:[{t:0,v:0},{t:4.4,v:0},{t:4.62,v:.2},{t:5.2,v:.2},{t:5.3,v:-.2},{t:5.85,v:-.2},{t:6.1,v:0},{t:13.95,v:0},{t:14.05,v:-.3},{t:14.3,v:0},{t:15,v:0},{t:15.12,v:.24},{t:15.38,v:.24},{t:15.5,v:0}],lean:[{t:0,v:0},{t:6.2,v:0},{t:6.35,v:-.25},{t:6.5,v:-.2},{t:6.62,v:.12},{t:14.9,v:.05},{t:15.12,v:-.18},{t:15.3,v:.2},{t:16.3,v:.1},{t:18.2,v:0},{t:18.35,v:-.35},{t:18.9,v:-.25},{t:19.2,v:0}],arms:[{t:0,mode:"down"},{t:1.4,mode:"ready"},{t:8.5,mode:"swing"},{t:11.4,mode:"callL"},{t:12.9,mode:"ready"},{t:16.3,mode:"swing"},{t:18.15,mode:"flex",blend:.2},{t:18.95,mode:"chestBump",blend:.2},{t:19.55,mode:"celebrate",blend:.25},{t:19.85,mode:"callR",blend:.15},{t:20.25,mode:"celebrate"},{t:21.4,mode:"swing"},{t:24.4,mode:"hips"}],look_:[{t:0,target:It(.2,1.6,7.3)},{t:1.5,target:"ball"},{t:2.3,target:It(0,1.4,5.5)},{t:7.85,target:It(-4.5,1.4,4.2),blend:.2},{t:8.75,target:"ball"},{t:14,target:It(-1.4,1.5,4)},{t:15.6,target:It(0,3,0),blend:.2},{t:18.15,target:It(4.6,4.2,2.5),blend:.2},{t:18.9,target:E=>s.byName.get("big").actor.centerAt(E).add(It(0,.4,0))},{t:19.75,target:E=>s.byName.get("wing").actor.centerAt(E).add(It(0,.4,0))},{t:20.6,target:It(-9.5,1.2,3.5)},{t:22.2,target:"ball"}],clips:[hm({gather:c.gather,take:c.take,apex:c.apex,slam:c.slam,release:c.release,land:c.land,end:18.55,grip:l,gripAt:E=>I(E),slamBall:h,height:.86}),$n({dip:19,take:19.18,land:19.6,end:19.9,height:.32,arch:-.35,tuck:.4})],energy:1.1}),f=r.get("ace"),d=[Y(-3,.22,7.45,!0),Y(2.2,.22,7.45,!0)];d.push(...xm(f,2.4,9,{gap:1.15,lag:.2})),d.push(...xm(f,9.3,11.6,{gap:1.5,lag:.35,dt:.25})),d.push(Y(12.6,-1.5,6.55),Y(13.6,-1.6,6.5,!0)),d.push(Y(14.4,-1.6,6.45,!0),Y(14.9,-1.8,6.4),Y(15.3,-2,6.42),Y(15.5,-1.98,6.4,!0),Y(19,-1.98,6.4,!0),Y(20,-1.95,6.35,!0),Y(22.5,-4.6,5.6),Y(24.6,-7.3,4.8,!0),Y(40,-7.3,4.8,!0)),o({name:"d1",expr:[{t:-3,e:"neutral"},{t:2,e:"focus"},{t:15.42,e:"surprise",blend:.08},{t:16.3,e:"dismay",blend:.4},{t:20.5,e:"neutral",blend:.6}],path:d,face:[{t:-3,mode:"target",target:Hn(a("ace"))},{t:15.42,mode:"angle",angle:.25,omega:6},{t:19.6,mode:"target",target:[0,.5]},{t:21,mode:"travel"},{t:24.7,mode:"target",target:[0,3]}],crouch:[{t:0,v:.1},{t:2,v:.12},{t:2.6,v:.52},{t:6.3,v:.45},{t:6.6,v:.55},{t:8.6,v:.3},{t:11.6,v:.4},{t:13.7,v:.52},{t:15.2,v:.4},{t:20,v:.05}],width:[{t:0,v:.12},{t:2.3,v:.26},{t:8.8,v:.16},{t:13.7,v:.26},{t:15.3,v:.2},{t:20,v:.13}],arms:[{t:0,mode:"down"},{t:2,mode:"defend"},{t:8,mode:"defendHighR",blend:.15},{t:8.6,mode:"swing"},{t:11.6,mode:"defend"},{t:19.4,mode:"down"},{t:20.1,mode:"hips"},{t:21,mode:"swing"},{t:24,mode:"hips"}],look_:[{t:0,target:"ball"},{t:19.8,target:It(-3.5,.2,3.5)},{t:21,target:"ball"}],clips:[lm({start:15.42,sit:15.95,rise:19,up:19.9,dir:-1})]}),o({name:"big",expr:[{t:-3,e:"neutral"},{t:3.6,e:"focus"},{t:11.8,e:"effort",blend:.1},{t:12.7,e:"focus"},{t:17.45,e:"cheer",blend:.12},{t:19.05,e:"roar",blend:.1},{t:19.6,e:"cheer"},{t:21,e:"smile",blend:.4}],path:[Y(-3,-2.1,1.9,!0),Y(3.6,-2.1,1.9,!0),Y(4.4,-.6,2.35),Y(5.2,2.9,2.62),Y(5.55,4,2.75,!0),Y(6.9,4,2.75,!0),Y(7.5,3,1.6),Y(8.2,2.3,1.1,!0),Y(10.4,2.3,1.05,!0),Y(11,1.2,2.2),Y(11.75,-.45,2.45,!0),Y(12.25,-.6,2.42,!0),Y(12.7,-.6,2.42,!0),Y(13.3,-.7,2.5,!0),Y(14,-1.6,4.6),Y(14.75,-2.62,6.3,!0),Y(15.5,-2.62,6.3,!0),Y(16,-2.75,5.4),Y(16.6,-2.6,4.1),Y(17.3,-2.3,3.4,!0),Y(18.3,-2.2,3.4,!0),Y(19,-.35,2.75,!0),Y(19.7,-.35,2.75,!0),Y(20.1,-.15,2.85,!0),Y(21.6,.45,2.6,!0),Y(23.4,1.2,3.6),Y(24.6,1.45,4.25,!0),Y(40,1.45,4.25,!0)],face:[{t:-3,mode:"target",target:[0,6]},{t:3.6,mode:"travel"},{t:5.5,mode:"target",target:[4.6,1.2]},{t:6.9,mode:"travel"},{t:8.1,mode:"target",target:[4.3,5]},{t:10.5,mode:"travel"},{t:11.7,mode:"target",target:[0,.2]},{t:12.65,mode:"target",target:Hn(a("ace")),omega:8},{t:13.4,mode:"travel"},{t:14.7,mode:"target",target:Hn(a("d1"))},{t:15.6,mode:"travel"},{t:17.2,mode:"target",target:[0,0]},{t:18.3,mode:"target",target:Hn(a("ace"))},{t:20.2,mode:"target",target:[-9,4]},{t:22.3,mode:"travel"},{t:24.4,mode:"target",target:[-9,4]}],crouch:[{t:0,v:.25},{t:3.6,v:.12},{t:5.4,v:.3},{t:6.9,v:.2},{t:8.2,v:.3},{t:10.5,v:.25},{t:11.6,v:.45},{t:12.8,v:.4},{t:13.3,v:.2},{t:14.7,v:.3},{t:15.6,v:.15},{t:18,v:.1},{t:21,v:.05}],width:[{t:0,v:.2},{t:3.6,v:.14},{t:5.4,v:.3},{t:6.9,v:.15},{t:11.6,v:.3},{t:13.3,v:.16},{t:14.7,v:.3},{t:15.6,v:.15}],arms:[{t:0,mode:"down"},{t:3.6,mode:"swing"},{t:5.3,mode:"screen"},{t:6.9,mode:"swing"},{t:8.3,mode:"callR"},{t:10.5,mode:"boxout"},{t:11.75,mode:"rebound",blend:.2},{t:13.4,mode:"swing"},{t:14.6,mode:"screen"},{t:15.6,mode:"swing"},{t:16.9,mode:"callL"},{t:17.5,mode:"celebrate",blend:.2},{t:18.3,mode:"swing"},{t:18.95,mode:"chestBump",blend:.2},{t:19.6,mode:"flex",blend:.2},{t:20.5,mode:"clap"},{t:21.6,mode:"swing"},{t:24.4,mode:"down"}],look_:[{t:0,target:"ball"},{t:5.4,target:E=>s.byName.get("d3").actor.centerAt(E)},{t:7,target:"ball"},{t:18.3,target:E=>s.byName.get("ace").actor.centerAt(E).add(It(0,.3,0))},{t:20.3,target:It(-9.5,1.2,3.5)},{t:22.3,target:"ball"}],clips:[$n({dip:11.75,take:11.95,land:12.6,end:12.95,height:.62,tuck:.35}),$n({dip:19,take:19.18,land:19.6,end:19.9,height:.3,arch:-.35,tuck:.4})]}),o({name:"d2",expr:[{t:-3,e:"focus"},{t:12,e:"effort",blend:.1},{t:12.7,e:"focus"},{t:17.4,e:"surprise",blend:.1},{t:17.75,e:"dismay",blend:.3},{t:21,e:"neutral",blend:.6}],path:[Y(-3,-1.5,1.05,!0),Y(3.8,-1.5,1.05,!0),Y(4.6,-.2,1.4),Y(5.5,1.9,1.85,!0),Y(6.9,2,1.8,!0),Y(7.7,1.6,.85,!0),Y(10.6,1.55,.7,!0),Y(11.7,.1,1.25,!0),Y(12.7,-.15,1.3,!0),Y(13.6,-.15,1.35,!0),Y(14.4,-1.5,3.6),Y(14.95,-2.05,4.25,!0),Y(15.6,-2.1,4.2,!0),Y(16.2,-1.75,3.6),Y(17.2,-1.8,2.3,!0),Y(19.5,-1.8,2.3,!0),Y(21.5,-2.8,3.2),Y(23.8,-6.9,3.6,!0),Y(40,-6.9,3.6,!0)],face:[{t:-3,mode:"target",target:Hn(a("big"))},{t:10.6,mode:"target",target:[0,.5]},{t:12,mode:"target",target:Hn(a("big"))},{t:15.6,mode:"target",target:Hn(a("ace"))},{t:17.6,mode:"target",target:[0,0]},{t:21,mode:"travel"},{t:23.9,mode:"target",target:[0,3]}],crouch:[{t:0,v:.35},{t:3.8,v:.2},{t:5.5,v:.4},{t:11.6,v:.35},{t:13.5,v:.25},{t:14.6,v:.45},{t:15.6,v:.3},{t:17.6,v:.08},{t:21,v:.05}],width:[{t:0,v:.22},{t:3.8,v:.14},{t:5.5,v:.24},{t:14.6,v:.3},{t:15.6,v:.15}],arms:[{t:0,mode:"defend"},{t:3.8,mode:"swing"},{t:5.5,mode:"defend"},{t:11.85,mode:"rebound",blend:.2},{t:12.7,mode:"defend"},{t:14.5,mode:"boxout"},{t:15.7,mode:"swing"},{t:17,mode:"reach",blend:.15},{t:17.55,mode:"headHands",blend:.3},{t:19.6,mode:"hips"},{t:21,mode:"swing"},{t:23.4,mode:"hips"}],look_:[{t:0,target:"ball"},{t:17.9,target:It(0,3.6,-.5)},{t:19.6,target:It(-1.8,.4,3)},{t:21,target:"ball"}],clips:[$n({dip:11.9,take:12.06,land:12.62,end:12.95,height:.45})]}),o({name:"wing",expr:[{t:-3,e:"neutral"},{t:3.6,e:"focus"},{t:10,e:"effort",blend:.12},{t:10.8,e:"focus"},{t:11.55,e:"dismay",blend:.15},{t:12.35,e:"focus",blend:.2},{t:17.4,e:"cheer",blend:.12},{t:21.2,e:"smile",blend:.4}],path:[Y(-3,5.6,4,!0),Y(3.6,5.6,4,!0),Y(5.1,5.3,1.75),Y(5.32,5.25,1.68,!0),Y(5.82,4.95,3.3),Y(6.35,5.15,4.7),Y(6.8,5.5,5.3,!0),Y(8.67,5.5,5.3,!0),Y(9.34,5.5,5.3,!0),Y(9.92,5.75,6,!0),Y(10.15,5.75,6,!0),Y(10.75,5.78,5.95,!0),Y(11.8,5.78,5.9,!0),Y(12.8,6.1,2.6),Y(13.5,6.55,1.25,!0),Y(14.6,6.5,1.3,!0),Y(15.4,5.6,4.2),Y(15.8,5.4,4.8,!0),Y(18.4,5.4,4.8,!0),Y(19.4,2.2,2.6),Y(20,.65,2,!0),Y(21.5,.7,2.05,!0),Y(23.4,1.9,2.5),Y(24.6,2.35,2.95,!0),Y(40,2.35,2.95,!0)],face:[{t:-3,mode:"target",target:[0,0]},{t:3.6,mode:"travel"},{t:6.7,mode:"target",target:Hn(a("ace"))},{t:8.6,mode:"target",target:[0,0]},{t:12,mode:"travel"},{t:13.4,mode:"target",target:Hn(a("ace"))},{t:19.1,mode:"travel",omega:14},{t:19.9,mode:"target",target:Hn(a("ace"))},{t:20.6,mode:"target",target:[-9,4]},{t:22.3,mode:"travel"},{t:24.4,mode:"target",target:[-9,4]}],crouch:[{t:0,v:.05},{t:3.6,v:.1},{t:5.2,v:.35},{t:6.8,v:.2},{t:8.7,v:.38},{t:9.15,v:.36},{t:9.28,v:.15},{t:9.45,v:.4},{t:10,v:.35},{t:11.2,v:.1},{t:13.5,v:.25},{t:19,v:.1},{t:21,v:.05}],width:[{t:0,v:.12},{t:8.7,v:.2},{t:11.2,v:.15}],arms:[{t:0,mode:"hips"},{t:3.6,mode:"swing"},{t:6.8,mode:"ready"},{t:7.3,mode:"callR"},{t:8.2,mode:"catch",blend:.15},{t:8.9,mode:"ready"},{t:11.3,mode:"swing"},{t:13.5,mode:"ready"},{t:15.7,mode:"callR"},{t:17.4,mode:"celebrate"},{t:18.6,mode:"swing"},{t:19.75,mode:"callL",blend:.15},{t:20.25,mode:"cheer"},{t:21.4,mode:"swing"},{t:24.4,mode:"hips"}],look_:[{t:0,target:"ball"},{t:9.5,target:It(0,3.05,0)},{t:11.6,target:"ball"},{t:19.7,target:E=>s.byName.get("ace").actor.centerAt(E).add(It(0,.4,0))},{t:20.6,target:It(-9.5,1.2,3.5)},{t:22.3,target:"ball"}],clips:[$n({dip:9.95,take:10.18,land:10.72,end:11,height:.36,dipDepth:.18})]}),o({name:"d3",expr:[{t:-3,e:"focus"},{t:9.2,e:"effort",blend:.08},{t:9.9,e:"surprise",blend:.1},{t:10.25,e:"focus",blend:.2},{t:16.9,e:"effort",blend:.1},{t:17.6,e:"dismay",blend:.3},{t:21.5,e:"neutral",blend:.6}],path:[Y(-3,4.75,3.3,!0),Y(3.7,4.75,3.3,!0),Y(5.1,4.5,1.8),Y(5.35,4.45,1.78,!0),Y(5.75,4.5,2.25),Y(6.05,4.45,2.28,!0),Y(6.45,3.5,2),Y(6.85,3.2,3.2),Y(7.35,4.4,3.6),Y(7.75,4.85,3.9,!0),Y(8.67,4.9,3.95,!0),Y(9.15,5.3,4.45,!0),Y(9.3,5.31,4.47,!0),Y(9.85,5.35,4.75,!0),Y(10.3,5.5,5.15,!0),Y(10.6,5.5,5.1,!0),Y(12.8,5.4,2.3),Y(13.6,5.75,1.15,!0),Y(14.7,5.7,1.3,!0),Y(15.15,5.2,2.9),Y(15.45,4.7,3.3),Y(16.4,1.6,.55),Y(16.85,.62,-.42,!0),Y(17.6,.6,-.45,!0),Y(19,.8,-.2,!0),Y(21,.6,.4,!0),Y(22.4,-2.6,1.6),Y(24.2,-6.4,2.4,!0),Y(40,-6.4,2.4,!0)],face:[{t:-3,mode:"target",target:Hn(a("wing"))},{t:15.7,mode:"travel",omega:14},{t:16.5,mode:"target",target:Hn(a("ace")),omega:14},{t:17.8,mode:"target",target:[-2,3]},{t:21,mode:"travel"},{t:24.3,mode:"target",target:[0,3]}],crouch:[{t:0,v:.35},{t:3.7,v:.25},{t:5.3,v:.42},{t:8.7,v:.3},{t:9.1,v:.45},{t:10.6,v:.3},{t:13.6,v:.45},{t:15.6,v:.2},{t:16.7,v:.35},{t:18,v:.25},{t:21,v:.08}],width:[{t:0,v:.22},{t:3.7,v:.16},{t:5.3,v:.24},{t:9.1,v:.24},{t:15.6,v:.16},{t:16.7,v:.24},{t:18,v:.2},{t:21,v:.14}],arms:[{t:0,mode:"defend"},{t:3.7,mode:"swing"},{t:5.3,mode:"defend"},{t:5.75,mode:"shrug",blend:.1},{t:6.3,mode:"swing"},{t:7.7,mode:"defend"},{t:8.8,mode:"swing"},{t:9.1,mode:"defendHighL",blend:.12},{t:9.25,mode:"reach",blend:.1},{t:9.9,mode:"swing"},{t:10.2,mode:"defendHighL"},{t:10.8,mode:"swing"},{t:13.6,mode:"defend"},{t:15.6,mode:"swing"},{t:16.7,mode:"defend"},{t:16.88,mode:"reach",blend:.1},{t:17.6,mode:"down"},{t:18.2,mode:"knees",blend:.4},{t:21,mode:"swing"},{t:23.4,mode:"hips"}],look_:[{t:0,target:"ball"},{t:18.2,target:It(.9,0,1.6)},{t:21,target:"ball"}],clips:[$n({dip:9.15,take:9.3,land:9.85,end:10.1,height:.5,dipDepth:.15,arch:.1}),$n({dip:16.85,take:17,land:17.58,end:17.9,height:.55,dipDepth:.16}),{t0:18.1,t1:21,body(E,X){let O=Math.min(1,(E-18.1)/.5)*(1-Math.max(0,(E-20.5)/.5));Yi(X,.55*O,.4),X.pelvis.y-=.12*O}}]}),e.add({kind:"hold",t0:-4,t1:c.check,actor:"d1",keys:[{t:0,a:"chest"},{t:1.3,a:"chest"},{t:1.55,a:"catch"}],hands:"both",follow:"pass"}),n(c.check,"\u30C1\u30A7\u30C3\u30AF\uFF08\u8A66\u5408\u518D\u958B\uFF09\uFF1A\u5B88\u5099\u304B\u3089\u306E\u30D0\u30A6\u30F3\u30C9\u30D1\u30B9",1),e.add({kind:"flight",t0:c.check,t1:1.86,to:It(.27,.121,8.05),spin:6}),e.add({kind:"flight",t0:1.86,t1:2.15,from:It(.27,.121,8.05),spin:6}),e.add({kind:"hold",t0:2.15,t1:3,actor:"ace",keys:[{t:2.15,a:"catch"},{t:2.45,a:"chest"},{t:2.85,a:"hipR"}],hands:"both"}),e.add({kind:"dribble",t0:3,t1:7.98,actor:"ace",startHand:Qe,bounces:[...F_(3,3,.6,Qe,-.34,.38,.95),{rel:4.8,floor:4.94,catch:5.12,hand:nt,fx:0,fz:.02,h:.72},{rel:5.36,floor:5.49,catch:5.66,hand:Qe,fx:0,fz:.02,h:.72},{rel:5.84,floor:6.02,catch:6.22,hand:Qe,fx:-.34,fz:.36,h:.95},{rel:6.5,floor:6.6,catch:6.74,hand:nt,fx:0,fz:.42,h:.62},{rel:6.92,floor:7.02,catch:7.16,hand:Qe,fx:.05,fz:.42,h:.62},{rel:7.24,floor:7.38,catch:7.54,hand:Qe,fx:-.32,fz:.55,h:.68},{rel:7.66,floor:7.8,catch:7.98,hand:Qe,fx:-.2,fz:.3,h:.8}]}),n(3,"\u30A8\u30FC\u30B9\u306E\u30C9\u30EA\u30D6\u30EB\u958B\u59CB\uFF08\u3086\u3063\u304F\u308A\u9AD8\u304F\uFF09",1),n(4.8,"\u80A1\u4E0B\u30C9\u30EA\u30D6\u30EB\uFF08\u53F3\u2192\u5DE6\uFF09",1),n(5.36,"\u80A1\u4E0B\u30C9\u30EA\u30D6\u30EB\uFF08\u5DE6\u2192\u53F3\uFF09",1),n(6.3,"\u305F\u3081\uFF08\u30D8\u30B8\u30C6\u30FC\u30B7\u30E7\u30F3\uFF09",1),n(6.5,"\u30AF\u30ED\u30B9\u30AA\u30FC\u30D0\u30FC\uFF08\u53F3\u2192\u5DE6\uFF09",2),n(6.92,"\u5207\u308A\u8FD4\u3057\uFF08\u5DE6\u2192\u53F3\uFF09\u3067\u7A81\u9032",2),n(5.75,"\u30D3\u30C3\u30B0\u306E\u30B9\u30AF\u30EA\u30FC\u30F3\u306B#9\u304C\u3076\u3064\u304B\u308B",1),n(7.66,"\u30B9\u30C6\u30C3\u30D7\u30D0\u30C3\u30AF",2),e.add({kind:"hold",t0:7.98,t1:c.noLook,actor:"ace",keys:[{t:7.98,a:"chest"}],hands:"both",follow:"pass"}),n(c.noLook,"\u30CE\u30FC\u30EB\u30C3\u30AF\u30D1\u30B9\uFF08\u30A8\u30FC\u30B9\u2192\u30A6\u30A4\u30F3\u30B0\uFF09",2),e.add({kind:"flight",t0:c.noLook,t1:c.wingCatch,spin:7}),e.add({kind:"hold",t0:c.wingCatch,t1:9.45,actor:"wing",hands:"both",keys:[{t:c.wingCatch,a:"catch"},{t:8.95,a:"hipR"},{t:9.12,a:"hipR"},{t:9.27,a:"fakeUp"},{t:9.42,a:"hipR"}]}),n(c.shotFake,"\u30B7\u30E5\u30FC\u30C8\u30D5\u30A7\u30A4\u30AF\uFF08#9\u304C\u8DF3\u3093\u3067\u3057\u307E\u3046\uFF09",2),e.add({kind:"dribble",t0:9.45,t1:9.95,actor:"wing",startHand:Qe,bounces:[{rel:9.45,floor:9.64,catch:9.95,hand:Qe,fx:-.36,fz:.15,h:.8}]}),e.add({kind:"hold",t0:9.95,t1:c.shotRelease,actor:"wing",hands:"both",handsTo:"shoot",handsBlend:[10.05,10.25],follow:"shot",keys:[{t:9.95,a:"chest"},{t:10.12,a:"shotPocket"},{t:10.32,a:"shotSet"},{t:10.45,a:[-.05,1,.24]}]}),n(c.shotRelease,"\u30B8\u30E3\u30F3\u30D7\u30B7\u30E5\u30FC\u30C8",2);let p=new ce(-5.75,-6).normalize(),b=It(p.x*(.229+.03),3.05+.11,p.y*(.229+.03));e.add({kind:"flight",t0:c.shotRelease,t1:c.rimHit,to:b,spin:14}),n(c.rimHit,"\u30EA\u30F3\u30B0\u306B\u5F3E\u304B\u308C\u308B\uFF08\u5916\u308C\uFF09",2),e.add({kind:"flight",t0:c.rimHit,t1:c.rebound,from:b,spin:10}),e.add({kind:"hold",t0:c.rebound,t1:c.outlet,actor:"big",hands:"both",follow:"pass",keys:[{t:c.rebound,a:"overhead"},{t:12.7,a:"chin"},{t:13,a:"chin"},{t:13.2,a:"overhead"}]}),n(c.rebound,"\u30AA\u30D5\u30A7\u30F3\u30B9\u30EA\u30D0\u30A6\u30F3\u30C9\uFF08\u30D3\u30C3\u30B0\uFF09",2),n(c.outlet,"\u623B\u3057\u306E\u30D1\u30B9\uFF08\u30D3\u30C3\u30B0\u2192\u30A8\u30FC\u30B9\uFF09",1),e.add({kind:"flight",t0:c.outlet,t1:c.aceCatch2,spin:5}),e.add({kind:"hold",t0:c.aceCatch2,t1:14.4,actor:"ace",hands:"both",keys:[{t:c.aceCatch2,a:"catch"},{t:13.95,a:"hipL"}]}),e.add({kind:"dribble",t0:14.4,t1:c.gather,actor:"ace",startHand:nt,bounces:[{rel:14.4,floor:14.57,catch:14.76,hand:nt,fx:.3,fz:.4,h:.74},{rel:14.86,floor:15,catch:15.16,hand:nt,fx:.4,fz:.42,h:.72},{rel:15.22,floor:15.33,catch:15.47,hand:Qe,fx:0,fz:.08,h:.64},{rel:15.56,floor:15.72,catch:15.9,hand:Qe,fx:-.3,fz:.8,h:.74},{rel:15.98,floor:16.15,catch:16.32,hand:Qe,fx:-.32,fz:.85,h:.76}]}),n(c.screen,"\u30D3\u30C3\u30B0\u306E\u30B9\u30AF\u30EA\u30FC\u30F3\uFF08\u6700\u5F8C\u306E\u30D7\u30EC\u30FC\uFF09",1),n(c.hesi,"\u305F\u3081\uFF1A\u30B9\u30AF\u30EA\u30FC\u30F3\u3092\u4F7F\u3046\u3075\u308A",1),n(c.cross,"\u80A1\u4E0B\u3067\u9006\u3078\u5207\u308A\u8FD4\u3057\uFF08\u30B9\u30AF\u30EA\u30FC\u30F3\u62D2\u5426\uFF09",3),n(c.fall,"#3\u304C\u8DB3\u3092\u3082\u3064\u308C\u3055\u305B\u3066\u5C3B\u3082\u3061",2),n(15.6,"\u30B4\u30FC\u30EB\u3078\u30C9\u30E9\u30A4\u30D6",2),e.add({kind:"hold",t0:c.gather,t1:c.slam,actor:"ace",hands:"both",handsTo:"shoot",handsBlend:[16.88,17.02],follow:"none",keys:[{t:c.gather,a:"chest"},{t:16.8,a:[0,.45,.25]},{t:17.05,a:[-.12,.98,-.12]},{t:17.2,a:[-.12,1.12,-.22]},{t:17.27,a:[-.08,1.2,.18]},{t:c.slam,w:h}]}),n(c.gather,"\u30DC\u30FC\u30EB\u3092\u6301\u3063\u3066\u6700\u5F8C\u306E2\u6B69",2),n(c.take,"\u7247\u8DB3\u3067\u8E0F\u307F\u5207\u308A\uFF08\u30B9\u30ED\u30FC\u30E2\u30FC\u30B7\u30E7\u30F3\u958B\u59CB\uFF09",3),n(c.slam,"\u30C8\u30DE\u30DB\u30FC\u30AF\u30C0\u30F3\u30AF\u6210\u529F\uFF08\u30EA\u30F3\u30B0\u3092\u901A\u904E\uFF09",3),e.add({kind:"free",t0:c.slam,t1:60,v0:It(-.35,-4.6,-.3)}),n(c.release,"\u30EA\u30F3\u30B0\u304B\u3089\u624B\u3092\u96E2\u3059",1),n(c.land,"\u7740\u5730\u30FB\u96C4\u53EB\u3073",2),n(c.bump,"\u7A7A\u4E2D\u3067\u80F8\u3092\u3076\u3064\u3051\u5408\u3046",2),n(c.flip,"\u5F97\u70B9\u677F\u304C21\u306B\u3081\u304F\u308C\u308B\uFF08\u8A66\u5408\u7D42\u4E86\uFF09",2),n(c.five,"\u30CF\u30A4\u30BF\u30C3\u30C1",1);let g=[],m=(E,X)=>{let O=rm[E],$={...X,name:`crowd${E}`,look:O.look,scale:O.scale};return g.push($),$},y={t1:15.5,t2:17.45,t3:21.5},_=-9.95;m(0,{expr:[{t:-3,e:"smile"},{t:15.45,e:"surprise",blend:.1},{t:16.4,e:"smile",blend:.4},{t:17.45,e:"cheer",blend:.1},{t:21.5,e:"smile",blend:.5}],path:[Y(-3,_,2.1,!0),Y(40,_,2.1,!0)],seatY:.53,sit:[{t:0,v:1},{t:17.45,v:1},{t:17.75,v:0},{t:22.5,v:0},{t:23.2,v:1}],face:[{t:-3,mode:"target",target:E=>[e.positionAt(E).x,e.positionAt(E).z],omega:3}],arms:[{t:0,mode:"fan"},{t:15.5,mode:"headHands",blend:.15},{t:16.4,mode:"fan"},{t:17.5,mode:"cheer",blend:.15},{t:21.5,mode:"clap"},{t:23.2,mode:"fan"}],look_:[{t:0,target:"ball"}]}),m(1,{expr:[{t:-3,e:"neutral"},{t:15.45,e:"surprise",blend:.1},{t:16.4,e:"neutral",blend:.4},{t:17.4,e:"cheer",blend:.1},{t:21.5,e:"smile",blend:.5}],path:[Y(-3,_,3.2,!0),Y(40,_,3.2,!0)],seatY:.53,sit:[{t:0,v:1},{t:17.4,v:1},{t:17.65,v:0},{t:22.8,v:0},{t:23.5,v:1}],face:[{t:-3,mode:"target",target:E=>[e.positionAt(E).x,e.positionAt(E).z],omega:3}],arms:[{t:0,mode:"knees"},{t:15.5,mode:"point",blend:.15},{t:16.4,mode:"knees"},{t:17.45,mode:"celebrate",blend:.15},{t:18.4,mode:"cheer"},{t:21.5,mode:"clap"},{t:23.5,mode:"knees"}],look_:[{t:0,target:"ball"}],clips:[$n({dip:17.75,take:17.9,land:18.25,end:18.45,height:.25}),$n({dip:18.5,take:18.62,land:18.95,end:19.15,height:.22})]}),m(2,{expr:[{t:-3,e:"smile"},{t:15.5,e:"surprise",blend:.1},{t:16.5,e:"smile",blend:.4},{t:17.5,e:"cheer",blend:.1},{t:21.5,e:"smile",blend:.5}],path:[Y(-3,_,4.3,!0),Y(40,_,4.3,!0)],seatY:.53,sit:[{t:0,v:1},{t:17.5,v:1},{t:17.85,v:0},{t:23,v:0},{t:23.7,v:1}],face:[{t:-3,mode:"target",target:E=>[e.positionAt(E).x,e.positionAt(E).z],omega:3}],arms:[{t:0,mode:"down"},{t:15.5,mode:"headHands",blend:.12},{t:16.5,mode:"down"},{t:17.55,mode:"clap"},{t:21.5,mode:"clap"},{t:23.7,mode:"down"}],look_:[{t:0,target:"ball"}]}),m(5,{expr:[{t:-3,e:"neutral"},{t:15.5,e:"surprise",blend:.1},{t:16.5,e:"neutral",blend:.4},{t:17.5,e:"cheer",blend:.1},{t:22,e:"smile",blend:.5}],path:[Y(-3,-9.25,9.6,!0),Y(17.5,-9.25,9.6,!0),Y(18.2,-8.8,9,!0),Y(40,-8.8,9,!0)],face:[{t:-3,mode:"target",target:E=>[e.positionAt(E).x,e.positionAt(E).z],omega:2.5}],crouch:[{t:0,v:.02}],arms:[{t:0,mode:"hips"},{t:15.5,mode:"headHands",blend:.15},{t:16.5,mode:"hips"},{t:17.5,mode:"celebrate",blend:.15},{t:19.5,mode:"clap"},{t:22.5,mode:"hips"}],look_:[{t:0,target:"ball"}],clips:[$n({dip:17.6,take:17.75,land:18.1,end:18.3,height:.3})]}),m(4,{expr:[{t:-3,e:"smile"},{t:15.5,e:"surprise",blend:.1},{t:16.4,e:"neutral",blend:.4},{t:17.45,e:"cheer",blend:.1},{t:18.75,e:"smile",blend:.3},{t:19.85,e:"cheer",blend:.15},{t:21.5,e:"smile",blend:.5}],path:[Y(-3,-8.85,7.85,!0),Y(18.7,-8.85,7.85,!0),Y(19,-8.95,7.72,!0),Y(19.8,-8.95,7.72,!0),Y(20.2,-8.85,7.85,!0),Y(40,-8.85,7.85,!0)],face:[{t:-3,mode:"target",target:E=>[e.positionAt(E).x,e.positionAt(E).z],omega:4},{t:18.75,mode:"target",target:[-9,7.2],omega:8},{t:19.85,mode:"target",target:E=>[e.positionAt(E).x,e.positionAt(E).z],omega:4}],crouch:[{t:0,v:.03}],arms:[{t:0,mode:"down"},{t:15.5,mode:"headHands",blend:.12},{t:16.4,mode:"down"},{t:17.45,mode:"cheer",blend:.12},{t:18.75,mode:"down"},{t:19.85,mode:"cheer"},{t:21.5,mode:"down"}],look_:[{t:0,target:"ball"},{t:18.8,target:It(-9.05,.9,6.9)},{t:19.9,target:"ball"}],clips:[$n({dip:17.5,take:17.62,land:17.95,end:18.1,height:.25}),$n({dip:18.1,take:18.2,land:18.5,end:18.65,height:.22}),{t0:c.flip-.35,t1:c.flip+.45,arms(E,X,O,$){if(E!==Qe)return 0;let K=Math.min(1,Math.max(0,(X-(c.flip-.05))/.35)),ge=Math.min(1,(X-(c.flip-.35))/.25)*(1-Math.max(0,(X-(c.flip+.25))/.2));return $.wrist.set(-8.98,1.3-K*.32,7.3+K*.05),$.palm.set(1,-.2,0).normalize(),$.fingers.set(0,1,0),$.pole=($.pole??new T).set(0,-1,.5),Math.max(0,ge)}}]});for(let E of[...i,...g]){let X={name:E.name,path:E.path,face:E.face,crouch:E.crouch,width:E.width,lean:E.lean,stagger:E.stagger,arms:E.arms,look:E.look_,clips:E.clips,scale:E.scale,energy:E.energy,seatY:E.seatY,sit:E.sit,expr:E.expr,reachFixFrom:gm,syncAt:L_[E.name]},O=new Gi(X);s.add(O,E.look),e.actors.set(E.name,O),E.name.startsWith("crowd")||(O.handProvider=($,K,ge,Re)=>e.handTarget(E.name,K,$,ge,Re)),O.ballProvider=$=>e.positionAt($,new T)}let v=E=>{let X=0;return E>c.rimHit&&(X+=-.03*Math.exp(-(E-c.rimHit)*7)*Math.sin((E-c.rimHit)*38)),E>c.slam&&(X+=E<c.release?S(E):S(c.release)*(1-w(E-c.release,.14,36))),X};function w(E,X,O){let $=Math.sqrt(1-X*X),K=O/$;return 1-Math.exp(-X*K*E)*(Math.cos(O*E)+X/$*Math.sin(O*E))}function S(E){return .15*w(E-c.slam,.12,120)}let x=It(0,3.05,-.375),M=It(0,3.5,-.375-.1),D=It(1,0,0),P=new yn,I=E=>{let X=l.clone().sub(x).applyAxisAngle(D,v(E)).add(x),[O,$]=F(E);return X.sub(M).applyEuler(P.set(O,0,$)).add(M)},F=E=>{let X=0,O=0,$=(K,ge)=>{if(E<K)return;let Re=E-K,V=ge*Math.exp(-Re*4.2);X+=V*Math.sin(Re*29),O+=V*.6*Math.sin(Re*23+1.1)};return $(c.rimHit,.004),$(c.slam,.026),$(c.release,.012),[X,O]},B=E=>Math.min(1,Math.max(0,(E-c.flip)/.55)),U=E=>E<y.t1?0:E<y.t2?.35:E<y.t3?1:Math.max(0,1-(E-y.t3)/2),H=[{s:0,speed:1},{s:15.25,speed:1},{s:15.36,speed:.55},{s:15.6,speed:.55},{s:15.8,speed:1},{s:16.7,speed:1},{s:16.92,speed:.26},{s:17.18,speed:.26},{s:17.25,speed:.95},{s:c.slam-.004,speed:.95},{s:c.slam-5e-4,speed:.05},{s:c.resume,speed:.05},{s:c.slam+.015,speed:.3},{s:17.5,speed:.3},{s:17.85,speed:1},{s:18.12,speed:1},{s:18.3,speed:.6},{s:18.75,speed:.6},{s:18.95,speed:1}],W=[{s:-2.8,target:[.4,.4,3.2],az:122,el:41,dist:35,band:.2},{s:-.6,target:[.5,.6,4.2],az:116,el:35,dist:27,band:.17},{s:1.4,target:[.5,.85,6.6],az:109,el:27,dist:15.5,band:.14},{s:3.2,target:[.3,.95,8],az:108,el:19,dist:8.6,band:.15},{s:5.6,target:[.3,.92,7.9],az:106,el:18,dist:8,band:.15},{s:7,target:[.5,.95,7.5],az:106,el:19,dist:8.8,band:.15},{s:7.7,target:[2,.95,6],az:106,el:25,dist:14,band:.13},{s:8.9,target:[3.6,1.1,4.6],az:110,el:25,dist:14.5,band:.13},{s:10.4,target:[2.9,1.5,2.7],az:112,el:25,dist:15.5,band:.14},{s:12.2,target:[.2,1.4,2.4],az:110,el:26,dist:14.5,band:.13},{s:13.4,target:[-1.2,1,5.4],az:118,el:26,dist:13.5,band:.13},{s:14.3,target:[-1.9,1,7],az:136,el:20,dist:9.6,band:.14},{s:15.2,target:[-1.9,.95,6.7],az:128,el:17,dist:8.2,band:.15},{s:15.7,target:[-1.4,1,5.8],az:122,el:17,dist:8.8,band:.15},{s:16.25,target:[-.9,1.25,3.6],az:112,el:17,dist:9.6,band:.15},{s:16.85,target:[-.35,1.9,1.45],az:92,el:13,dist:9,band:.22},{s:17.18,target:[-.12,2.15,.62],az:92,el:10,dist:7.6,band:.24},{s:c.slam-.004,target:[-.1,2.4,.5],az:95,el:5,dist:6.6,band:.24},{s:c.resume,target:[-.06,2.55,.42],az:99,el:-1,dist:5.2,band:.26},{s:17.45,target:[-.08,2.3,.5],az:97,el:4,dist:6,band:.24},{s:17.75,target:[-.1,1.95,.65],az:92,el:12,dist:8,band:.22},{s:18.05,target:[-.12,1.45,.85],az:84,el:9,dist:6,band:.2},{s:18.45,target:[-.14,1.52,.92],az:74,el:5,dist:3.3,band:.24},{s:18.85,target:[-.2,1.48,1.1],az:78,el:7,dist:4.2,band:.22},{s:19.3,target:[-.35,1.45,2.1],az:92,el:13,dist:8.6,band:.16},{s:20.2,target:[-.3,1.2,1.9],az:104,el:25,dist:12.5,band:.13},{s:22.2,target:[0,.8,3],az:112,el:32,dist:22,band:.16},{s:25,target:[.4,.4,3.2],az:120,el:40,dist:34,band:.2},{s:26,target:[.4,.4,3.2],az:122,el:41,dist:35,band:.2}];return t.sort((E,X)=>E.s-X.s),{cast:s,ball:e,events:t,speed:H,storyStart:-2.8,storyEnd:26,marks:c,rimBend:v,boardShake:F,scoreFlip:B,excitement:U,cam:W}}var so=class{constructor(e,t){this.keys=e;this.storyEnd=t;let n=Math.ceil(t/this.step)+2;this.realOf=new Float64Array(n);let i=0;for(let r=1;r<n;r++){let a=(r-.5)*this.step;i+=this.step/Math.max(.05,this.speed(a)),this.realOf[r]=i}this.realEnd=this.realAt(t)}keys;realOf;step=1/600;storyEnd;realEnd;speed(e){let t=this.keys;if(!t.length)return 1;if(e<=t[0].s)return t[0].speed;for(let n=0;n<t.length-1;n++)if(e<t[n+1].s)return t[n].speed+(t[n+1].speed-t[n].speed)*ve(t[n].s,t[n+1].s,e);return t[t.length-1].speed}realAt(e){let t=We(e/this.step,0,this.realOf.length-1.001),n=Math.floor(t);return this.realOf[n]+(this.realOf[n+1]-this.realOf[n])*(t-n)}storyAt(e){let t=this.realOf;if(e<=0)return 0;let n=0,i=t.length-1;if(e>=t[i])return i*this.step;for(;i-n>1;){let r=n+i>>1;t[r]<=e?n=r:i=r}return(n+(e-t[n])/(t[i]-t[n]))*this.step}},Tl=class{constructor(e){this.keys=e;this.keys.sort((t,n)=>t.t-n.t)}keys;eval(e,t){let n=this.keys,i=n[0].v.length;if(e<=n[0].t){for(let m=0;m<i;m++)t[m]=n[0].v[m];return t}if(e>=n[n.length-1].t){for(let m=0;m<i;m++)t[m]=n[n.length-1].v[m];return t}let r=0;for(;r<n.length-2&&n[r+1].t<=e;)r++;let a=n[r],o=n[r+1],c=o.t-a.t,l=(e-a.t)/c,h=l*l,u=h*l,f=2*u-3*h+1,d=u-2*h+l,p=-2*u+3*h,b=u-h,g=(m,y)=>{let _=n[m];if(m===0||m===n.length-1)return 0;let v=n[m-1],w=n[m+1],S=_.t-v.t,x=w.t-_.t,M=(_.v[y]-v.v[y])/S,D=(w.v[y]-_.v[y])/x;return M*D<=0?0:(M*x+D*S)/(S+x)};for(let m=0;m<i;m++)t[m]=f*a.v[m]+d*c*g(r,m)+p*o.v[m]+b*c*g(r+1,m);return t}};var N_=16/9,H_=27*Math.PI/180;function ro(s,e){let t=Math.max(1,N_/Math.max(.2,e)),n=s*Math.PI/360,i=Math.tan(n)*t,r=Math.min(i,Math.tan(Math.max(n,H_)));return{fov:Math.atan(r)*360/Math.PI,distMul:i/r,bandMul:1/t}}var wl=class{constructor(e,t,n,i,r){this.warp=t;this.storyStart=n;this.realEnd=i;this.slamReal=r;this.track=new Tl(e.map(a=>({t:t.realAt(a.s-n),v:[a.target[0],a.target[1],a.target[2],a.az,a.el,a.dist,a.fov??30,a.band??.13,0]})))}warp;storyStart;realEnd;slamReal;track;v=new Array(9).fill(0);tmp=new T;target=new T;apply(e,t,n,i,r){let a=this.track.eval(e,this.v),[o,c,l,h,u,f,d,p]=a,b=ro(d,r),g=f*b.distMul,m=Math.sin(e*.7)*.25+Math.sin(e*1.13)*.15,y=(h+m*.6)*(Math.PI/180),_=(u+Math.sin(e*.53)*.3)*(Math.PI/180),v=e-this.slamReal,w=v>0?-Math.exp(-v*9)*Math.sin(v*44)*.011*g:0;this.target.set(o,c,l),t.position.set(o+Math.sin(y)*Math.cos(_)*g,c+w+Math.sin(_)*g,l+Math.cos(y)*Math.cos(_)*g),t.lookAt(o,c+w,l),Math.abs(t.fov-b.fov)>.001&&(t.fov=b.fov,t.updateProjectionMatrix()),t.updateMatrixWorld(),this.tmp.set(o,c,l).lerp(i,.5).project(t);let S=.2*b.bandMul,x=We(this.tmp.y*.5+.5,.5-S,.5+S);n.focusY=Ce(.5,x,.75),n.focusHalf=p*b.bandMul,n.focusSoft=Ce(.22,.32,ve(8,30,f))*Ce(1,b.bandMul,.6),n.blur=1,n.flash=v>0?.24*Math.exp(-v*9):0;let M=1-ve(0,1.1,e),D=ve(this.realEnd-1.2,this.realEnd-.05,e);return n.fade=Math.max(M,D),g}};var Fd=240,Al=class{data=new Float32Array(0);t0=0;count=(ms+1)*en;precompute(e,t,n,i){this.t0=e;let r=Math.ceil((t-e)*Fd)+2,a=this.count;this.data=new Float32Array(r*a*3);let o=new Float32Array(a*3),c=new Float32Array(a*3),l=new Float32Array(a*3),h=new T;for(let _=0;_<=ms;_++)for(let v=0;v<en;v++){pd(_,v,h);let w=gi(_,v)*3;o[w]=c[w]=h.x,o[w+1]=c[w+1]=h.y,o[w+2]=c[w+2]=h.z,l[w]=h.x,l[w+1]=h.y-3.05,l[w+2]=h.z- -.375}let u=md(),f=u.map(([_,v])=>Math.hypot(o[_*3]-o[v*3],o[_*3+1]-o[v*3+1],o[_*3+2]-o[v*3+2])),d=[];for(let _=1;_<=ms;_++)for(let v=0;v<en;v++){let w=gi(_,v),S=gi(_,v+1);d.push([w,S,Math.hypot(o[w*3]-o[S*3],o[w*3+2]-o[S*3+2])*1.6])}let p=1/Fd,b=-9.81*p*p,g=new ot,m=new T,y=new T;n(e,y);for(let _=0;_<r;_++){let v=e+_*p;n(v,m);let w=m.x-y.x,S=m.y-y.y,x=m.z-y.z;i(v,g);let M=g.elements;for(let P=en;P<a;P++){let I=P*3,F=o[I],B=o[I+1],U=o[I+2],H=.986,W=Math.sin(v*1.7+P*.3)*2e-7;o[I]+=(F-c[I])*H+W,o[I+1]+=(B-c[I+1])*H+b,o[I+2]+=(U-c[I+2])*H+W*.5,c[I]=F,c[I+1]=B,c[I+2]=U}for(let P=0;P<en;P++){let I=gi(0,P)*3,F=l[I],B=l[I+1],U=l[I+2];o[I]=M[0]*F+M[4]*B+M[8]*U+M[12],o[I+1]=M[1]*F+M[5]*B+M[9]*U+M[13],o[I+2]=M[2]*F+M[6]*B+M[10]*U+M[14],c[I]=o[I],c[I+1]=o[I+1],c[I+2]=o[I+2]}let D=Math.hypot(m.x,m.z)<.6&&m.y>3.05-.9&&m.y<3.05+.3;for(let P=0;P<8;P++){for(let I=0;I<u.length;I++){let[F,B]=u[I],U=F*3,H=B*3,W=o[H]-o[U],E=o[H+1]-o[U+1],X=o[H+2]-o[U+2],O=Math.hypot(W,E,X)||1e-6,$=f[I],K=0;if(O>$*1.1?K=(O-$*1.1)/O:O<$*.6&&(K=(O-$*.6)/O),!K)continue;let ge=F<en?0:.5,Re=B<en?0:.5,V=ge+Re||1;o[U]+=W*K*(ge/V),o[U+1]+=E*K*(ge/V),o[U+2]+=X*K*(ge/V),o[H]-=W*K*(Re/V),o[H+1]-=E*K*(Re/V),o[H+2]-=X*K*(Re/V)}for(let[I,F,B]of d){let U=I*3,H=F*3,W=o[H]-o[U],E=o[H+2]-o[U+2],X=Math.hypot(W,E)||1e-6;if(X<=B)continue;let O=(X-B)/X*.5;o[U]+=W*O,o[U+2]+=E*O,o[H]-=W*O,o[H+2]-=E*O}if(D){let I=.121+.012;for(let F=en;F<a;F++){let B=F*3,U=o[B]-m.x,H=o[B+1]-m.y,W=o[B+2]-m.z,E=Math.hypot(U,H,W);if(E>=I||E<1e-6)continue;let X=(I-E)/E;o[B]+=U*X,o[B+1]+=H*X,o[B+2]+=W*X,P===0&&(o[B]+=w*.6,o[B+1]+=S*.6,o[B+2]+=x*.6)}}}this.data.set(o,_*a*3),y.copy(m)}}sample(e,t){let n=this.count*3,i=this.data.length/n;if(i<2)return;let r=We((e-this.t0)*Fd,0,i-1.001),a=Math.floor(r),o=r-a,c=a*n,l=(a+1)*n;for(let h=0;h<n;h++)t[h]=this.data[c+h]*(1-o)+this.data[l+h]*o}};var B_="\u590F\u306E3on3 \u2014 \u30DF\u30CB\u30C1\u30E5\u30A2\u30B8\u30AA\u30E9\u30DE",k_="\u4F01\u753B\u30FB\u30C7\u30A3\u30EC\u30AF\u30B7\u30E7\u30F3\uFF1Akuramai\u3000\uFF0F\u3000\u5B9F\u88C5\uFF1AClaude Code\uFF08Claude Opus 5.5\uFF09",O_=`The MIT License

Copyright \xA9 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.`,V_=`
#help-btn {
  position: fixed; right: max(16px, env(safe-area-inset-right)); bottom: max(16px, env(safe-area-inset-bottom));
  width: 30px; height: 30px; border-radius: 50%; z-index: 20;
  border: 1px solid rgba(70, 55, 40, 0.18); background: rgba(250, 244, 232, 0.5);
  -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
  color: #6f5f4e; font: 600 15px/1 Georgia, "Hiragino Mincho ProN", "Yu Mincho", serif; cursor: pointer;
  box-shadow: 0 1px 4px rgba(60, 45, 30, 0.12); opacity: 0.62; transition: opacity .2s, background .2s;
  display: grid; place-items: center; padding: 0;
}
#help-btn:hover, #help-btn:focus-visible { opacity: 1; background: rgba(250, 244, 232, 0.9); }
#help-btn:focus-visible { outline: 2px solid #c9772f; outline-offset: 2px; }
#credits {
  position: fixed; inset: 0; z-index: 30; display: none; place-items: center; padding: 16px;
  background: rgba(40, 32, 24, 0.38); -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px);
}
#credits.open { display: grid; }
#credits .panel { -webkit-user-select: text; user-select: text; }
#credits .panel {
  position: relative; width: min(600px, 100%); max-height: min(82vh, 760px); overflow: auto;
  background: #f7f0e3; color: #2f281f; border-radius: 14px; padding: 26px 26px 22px;
  box-shadow: 0 18px 50px rgba(30, 20, 10, 0.35), inset 0 0 0 1px rgba(120, 95, 60, 0.15);
  font: 14px/1.75 "Hiragino Sans", "Yu Gothic UI", "Meiryo", system-ui, sans-serif;
}
#credits h2 { margin: 0 0 4px; font: 600 19px/1.4 Georgia, "Hiragino Mincho ProN", "Yu Mincho", serif; letter-spacing: .04em; }
#credits h3 { margin: 18px 0 4px; font-size: 13px; letter-spacing: .12em; color: #8a5a2b; }
#credits p { margin: 4px 0; }
#credits .muted { color: #6f6253; font-size: 13px; }
#credits a { color: #9a531c; }
#credits pre {
  margin: 8px 0 0; padding: 10px 12px; background: rgba(120, 95, 60, 0.08); border-radius: 8px;
  font: 11.5px/1.55 ui-monospace, "Cascadia Mono", Consolas, monospace; white-space: pre-wrap; color: #3d342a;
}
#credits .close {
  position: absolute; top: 10px; right: 12px; width: 32px; height: 32px; border: 0; border-radius: 50%;
  background: transparent; color: #6f5f4e; font-size: 22px; line-height: 1; cursor: pointer;
}
#credits .close:hover, #credits .close:focus-visible { background: rgba(120, 95, 60, 0.12); }
`;function _m(s,e,t={}){let n=document.createElement("style");n.textContent=V_,document.head.appendChild(n);let i=document.createElement("button");i.id="help-btn",i.type="button",i.textContent="?",i.title="\u30AF\u30EC\u30B8\u30C3\u30C8\u3068\u30E9\u30A4\u30BB\u30F3\u30B9",i.setAttribute("aria-label","\u30AF\u30EC\u30B8\u30C3\u30C8\u3068\u30E9\u30A4\u30BB\u30F3\u30B9\u3092\u958B\u304F"),i.setAttribute("aria-haspopup","dialog"),t.button!==!1&&document.body.appendChild(i);let r=document.createElement("div");r.id="credits",r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-labelledby","credits-title"),r.innerHTML=`
    <div class="panel">
      <button class="close" type="button" aria-label="\u9589\u3058\u308B">\xD7</button>
      <h2 id="credits-title">\u30AF\u30EC\u30B8\u30C3\u30C8\u3068\u30E9\u30A4\u30BB\u30F3\u30B9</h2>
      <p class="muted">\u8868\u793A\u4E2D\u306F\u30C7\u30E2\u3092\u4E00\u6642\u505C\u6B62\u3057\u3066\u3044\u307E\u3059\u3002Esc\u30AD\u30FC\u304B\u3001\u753B\u9762\u306E\u5916\u3092\u62BC\u3059\u3068\u9589\u3058\u307E\u3059\u3002</p>

      <h3>\u4F5C\u54C1</h3>
      <p><strong></strong></p>
      <p class="work-credit"></p>
      <p class="muted">\u590F\u306E\u5C4B\u5916\u30B3\u30FC\u30C8\u3067\u884C\u308F\u308C\u308B3on3\u3092\u3001\u673A\u306E\u4E0A\u306B\u7F6E\u304B\u308C\u305F\u5C0F\u3055\u306A\u6A21\u578B\u3068\u3057\u3066\u63CF\u3044\u305F\u9451\u8CDE\u7528\u306E\u6280\u8853\u30C7\u30E2\u3067\u3059\u3002\u4EBA\u7269\u30FB\u30B3\u30FC\u30C8\u30FB\u5EFA\u7269\u30FB\u5C0F\u7269\u30FB\u30C6\u30AF\u30B9\u30C1\u30E3\u306F\u3059\u3079\u3066\u30B3\u30FC\u30C9\u3067\u4F5C\u3063\u3066\u3044\u307E\u3059\uFF08\u5916\u90E8\u306E\u753B\u50CF\u30FB\u5199\u771F\u30FB3D\u30E2\u30C7\u30EB\u30FB\u30E2\u30FC\u30B7\u30E7\u30F3\u7D20\u6750\u306F\u4F7F\u3063\u3066\u3044\u307E\u305B\u3093\uFF09\u3002</p>

      <h3>\u53C2\u8003\u306B\u3057\u305F\u4F5C\u54C1</h3>
      <p><a href="https://github.com/amirmushichge/pixel-plays" target="_blank" rel="noopener">Pixel Plays</a>\uFF08MIT License, Copyright (c) 2026 Amir Mushich\uFF09</p>
      <p class="muted">\u30B3\u30FC\u30C9\u3067\u5C0F\u3055\u306A\u60C5\u666F\u3092\u7D44\u307F\u7ACB\u3066\u308B\u8003\u3048\u65B9\u3001\u8272\u30FB\u5149\u30FB\u5F71\u30FB\u8F2A\u90ED\u3067\u5F62\u3092\u8AAD\u307F\u3084\u3059\u304F\u3059\u308B\u5DE5\u592B\u3001\u74B0\u5883\u306E\u5C0F\u3055\u306A\u52D5\u304D\u306A\u3069\u3092\u53C2\u8003\u306B\u3057\u307E\u3057\u305F\u3002\u5143\u306E\u4F5C\u54C1\u306E\u30B3\u30FC\u30C9\u30FB\u97F3\u697D\u30FB\u753B\u50CF\u306F\u4F7F\u7528\u3057\u3066\u3044\u307E\u305B\u3093\u3002</p>

      <h3>\u4F7F\u7528\u3057\u305F\u30E9\u30A4\u30D6\u30E9\u30EA</h3>
      <p><a href="https://threejs.org/" target="_blank" rel="noopener">three.js</a> r187\uFF08MIT License\uFF09</p>
      <pre></pre>

      <h3>\u97F3\u697D\u30FB\u52B9\u679C\u97F3</h3>
      <p class="muted">BGM\u306F\u3053\u306E\u4F5C\u54C1\u306E\u305F\u3081\u306B\u4F5C\u3063\u305F\u66F2\u3067\u3059\u3002\u697D\u8B5C\u3092\u30B3\u30FC\u30C9\u3067\u66F8\u304D\u3001<a href="https://musescore.org/" target="_blank" rel="noopener">MuseScore Studio 4</a>\u306EMuse Sounds\u3067\u97F3\u306B\u3057\u307E\u3057\u305F\u3002\u52B9\u679C\u97F3\u306F\u3059\u3079\u3066\u30B3\u30FC\u30C9\u3067\u5408\u6210\u3057\u3066\u3044\u307E\u3059\uFF08\u5916\u90E8\u306E\u97F3\u6E90\u30FB\u9332\u97F3\u306F\u4F7F\u3063\u3066\u3044\u307E\u305B\u3093\uFF09\u3002\u30D5\u30A9\u30F3\u30C8\u306F\u95B2\u89A7\u74B0\u5883\u306E\u3082\u306E\u3092\u4F7F\u3063\u3066\u3044\u307E\u3059\u3002</p>
    </div>`,r.querySelector(".panel strong").textContent=B_,r.querySelector(".work-credit").textContent=k_,r.querySelector("pre").textContent=O_.split(/\n\n/).map(u=>u.replace(/\n/g," ")).join(`

`),document.body.appendChild(r);let a=r.querySelector(".close"),o=!1,c=null,l=()=>{o||(o=!0,c=document.activeElement,r.classList.add("open"),s(),a.focus())},h=()=>{o&&(o=!1,r.classList.remove("open"),e(),(t.button!==!1?i:c)?.focus?.())};return i.addEventListener("click",l),a.addEventListener("click",h),r.addEventListener("click",u=>{u.target===r&&h()}),window.addEventListener("keydown",u=>{u.key==="Escape"&&h()}),{show:l,hide:h,isOpen:()=>o}}var z_=`
.cap {
  position: fixed; left: max(22px, env(safe-area-inset-left)); top: max(18px, env(safe-area-inset-top)); z-index: 10;
  color: #3a2f24; pointer-events: none; opacity: 0; transition: none;
  text-shadow: 0 1px 0 rgba(255, 250, 240, 0.65);
}
.cap .t { font: 600 clamp(15px, 2.1vw, 22px)/1.3 Georgia, "Hiragino Mincho ProN", "Yu Mincho", serif; letter-spacing: .08em; }
.cap .s { margin-top: 4px; font: 12.5px/1.5 "Hiragino Sans", "Yu Gothic UI", "Meiryo", system-ui, sans-serif; letter-spacing: .12em; color: #5d4f40; }
.cap .score { display: inline-flex; align-items: center; gap: 8px; margin-top: 8px; font: 600 13px/1 "Hiragino Sans", "Yu Gothic UI", system-ui, sans-serif; letter-spacing: .06em; }
.cap .chip { display: inline-block; width: 10px; height: 10px; border-radius: 2px; box-shadow: inset 0 0 0 1px rgba(60, 40, 20, .25); }
`;function vm(s="#c41f38"){let e=document.createElement("style");e.textContent=z_,document.head.appendChild(e);let t=a=>{let o=document.createElement("div");return o.className="cap",o.setAttribute("aria-hidden","true"),o.innerHTML=a,document.body.appendChild(o),o},n=(a,o="")=>`<span class="chip ${o}" style="background:${a}"></span>`,i=t(`<div class="t">\u590F\u306E3on3</div><div class="s">\u771F\u590F\u306E\u5348\u5F8C\u3001\u8FD1\u6240\u306E\u516C\u5712\u306E\u30B3\u30FC\u30C8</div>
    <div class="score">${n(s,"sun")} SUN 20 <span style="opacity:.5">\u2014</span> 19 WAVE ${n("#22335c")}<span style="opacity:.7;margin-left:6px">\u30DE\u30C3\u30C1\u30DD\u30A4\u30F3\u30C8</span></div>`),r=t(`<div class="t">GAME</div>
    <div class="score">${n(s,"sun")} SUN 21 <span style="opacity:.5">\u2014</span> 19 WAVE ${n("#22335c")}</div>`);return{setSunColor(a){for(let o of[i,r])o.querySelector(".chip.sun").style.background=a},hide(){i.style.opacity="0",r.style.opacity="0"},update(a,o,c){let l=ve(.7,1.6,a)*(1-ve(4.2,5.2,a));i.style.opacity=l.toFixed(3);let h=ve(c+.8,c+1.8,a)*(1-ve(o-1.6,o-.6,a));r.style.opacity=h.toFixed(3)}}}var Or={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5.5" width="4" height="13" rx="1" fill="currentColor"/><rect x="13.5" y="5.5" width="4" height="13" rx="1" fill="currentColor"/></svg>',blur:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5 12 5l8 7.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 11v7.5h10V11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',soundOff:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9.5h3.5L13 5.5v13l-4.5-4H5z" fill="currentColor"/><path d="M16.5 9 20 12.5M20 9l-3.5 3.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',soundOn:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9.5h3.5L13 5.5v13l-4.5-4H5z" fill="currentColor"/><path d="M16 9.2a4 4 0 0 1 0 5.6M18.6 6.8a7.5 7.5 0 0 1 0 10.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'},G_=`
#bar {
  position: fixed; left: 50%; bottom: max(12px, env(safe-area-inset-bottom)); z-index: 20;
  transform: translate(-50%, 14px); opacity: 0; pointer-events: none;
  width: min(820px, calc(100% - 24px)); height: 46px; padding: 0 8px; box-sizing: border-box;
  display: flex; align-items: center; gap: 4px;
  border-radius: 23px; border: 1px solid rgba(90, 70, 45, 0.16);
  background: rgba(250, 244, 232, 0.74); -webkit-backdrop-filter: blur(10px) saturate(1.1); backdrop-filter: blur(10px) saturate(1.1);
  box-shadow: 0 6px 22px rgba(60, 42, 22, 0.16);
  color: #5a4a39; font: 12.5px/1 "Hiragino Sans", "Yu Gothic UI", "Meiryo", system-ui, sans-serif;
  transition: opacity .35s ease, transform .35s ease;
  user-select: none; -webkit-user-select: none;
}
#bar.show { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; }
#bar button {
  flex: none; height: 36px; min-width: 36px; padding: 0 9px; border: 0; border-radius: 18px;
  background: transparent; color: inherit; font: inherit; cursor: pointer; display: grid; place-items: center;
  -webkit-tap-highlight-color: transparent;
}
#bar button svg { width: 20px; height: 20px; }
#bar button:hover { background: rgba(120, 92, 58, 0.1); }
#bar button:focus-visible { outline: 2px solid #c9772f; outline-offset: -2px; }
#bar button[disabled] { opacity: .32; cursor: default; background: transparent; }
#bar button.on { color: #a85a1c; }
#bar .kit .sw {
  width: 16px; height: 16px; border-radius: 50%; display: block;
  box-shadow: inset 0 0 0 1.5px rgba(255, 250, 240, .55), 0 0 0 1px rgba(60, 40, 20, .28);
}
#bar .help { font: 600 15px/1 Georgia, "Hiragino Mincho ProN", "Yu Mincho", serif; }
#bar .tl { flex: 1 1 auto; min-width: 60px; height: 36px; position: relative; cursor: pointer; touch-action: none; margin: 0 6px; }
#bar .track { position: absolute; left: 0; right: 0; top: 50%; height: 4px; margin-top: -2px; border-radius: 2px; background: rgba(110, 85, 55, 0.2); }
#bar .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 0; border-radius: 2px; background: #b06a2e; }
#bar .knob {
  position: absolute; top: 50%; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%;
  background: #fbf5ea; border: 2px solid #b06a2e; box-shadow: 0 1px 3px rgba(60, 40, 20, .25);
}
#bar .mark {
  position: absolute; top: 50%; width: 7px; height: 7px; margin: -3.5px 0 0 -3.5px; border-radius: 50%;
  background: #8a6a45; opacity: .75; border: 0; padding: 0; min-width: 0; height: 7px;
}
#bar .mark.big { width: 11px; height: 11px; margin: -5.5px 0 0 -5.5px; background: #d8662a; opacity: 1; box-shadow: 0 0 0 2px rgba(216, 102, 42, .25); }
#bar .mark-hit { position: absolute; top: 0; bottom: 0; width: 18px; margin-left: -9px; cursor: pointer; }
#bar .tip {
  position: absolute; bottom: 30px; transform: translateX(-50%); white-space: nowrap; pointer-events: none;
  background: rgba(47, 38, 28, 0.88); color: #fbf5ea; padding: 5px 8px; border-radius: 6px; font-size: 12px; opacity: 0; transition: opacity .15s;
}
#bar .tip.on { opacity: 1; }
#bar .time { flex: none; font-variant-numeric: tabular-nums; color: #7a6650; min-width: 74px; text-align: center; }
#bar .seg { flex: none; display: flex; background: rgba(120, 92, 58, 0.1); border-radius: 18px; padding: 2px; }
#bar .seg button { height: 32px; padding: 0 12px; border-radius: 16px; }
#bar .seg button.sel { background: #fbf6ec; color: #3a2e22; box-shadow: 0 1px 3px rgba(60, 40, 20, .18); }
#bar .x-only { display: none; }
#bar.explore .x-only { display: grid; }
#bar .sep { width: 1px; height: 20px; background: rgba(110, 85, 55, 0.18); margin: 0 2px; flex: none; }
.toast {
  position: fixed; left: 50%; bottom: calc(max(12px, env(safe-area-inset-bottom)) + 58px); z-index: 21;
  transform: translate(-50%, 6px); opacity: 0; transition: opacity .35s, transform .35s; pointer-events: none;
  max-width: calc(100% - 32px); text-align: center;
  background: rgba(47, 38, 28, 0.82); color: #fbf5ea; padding: 8px 14px; border-radius: 16px;
  font: 12.5px/1.55 "Hiragino Sans", "Yu Gothic UI", "Meiryo", system-ui, sans-serif;
}
.toast.on { opacity: 1; transform: translate(-50%, 0); }
.follow-chip {
  white-space: nowrap;
  position: fixed; left: 50%; top: max(14px, env(safe-area-inset-top)); z-index: 21; transform: translateX(-50%);
  display: none; align-items: center; gap: 6px; padding: 5px 6px 5px 12px; border-radius: 16px;
  background: rgba(250, 244, 232, 0.8); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);
  border: 1px solid rgba(90, 70, 45, 0.16); color: #4a3b2c; font: 12.5px/1 "Hiragino Sans", "Yu Gothic UI", "Meiryo", system-ui, sans-serif;
}
.follow-chip.on { display: flex; }
.follow-chip button { border: 0; background: rgba(120, 92, 58, 0.12); color: inherit; width: 24px; height: 24px; border-radius: 12px; cursor: pointer; font-size: 14px; line-height: 1; }
body.idle, body.idle canvas { cursor: none; }
@media (max-width: 560px) {
  #bar { height: 50px; border-radius: 25px; gap: 1px; padding: 0 4px; width: calc(100% - 16px); }
  /* \u72ED\u3044\u753B\u9762\u3067\u306F\u3001\u6642\u523B\u30FB\u533A\u5207\u308A\u30FB\u6E96\u5099\u4E2D\u306E\u97F3\u3092\u96A0\u3057\u3066\u3001\u3064\u307E\u307F\u3092\u5E83\u304F */
  #bar .time, #bar .sep { display: none; }
  /* \u72ED\u3044\u753B\u9762\u306E\u773A\u3081\u308B\u30E2\u30FC\u30C9\u3067\u306F\u3001\u8272\u306E\u5207\u308A\u66FF\u3048\u3092\u96A0\u3057\u3066\u6642\u9593\u306E\u3064\u307E\u307F\u3092\u5E83\u304F\uFF08C \u30AD\u30FC\u3068\u9451\u8CDE\u30E2\u30FC\u30C9\u3067\u306F\u4F7F\u3048\u308B\uFF09 */
  #bar.explore .kit { display: none; }
  #bar .seg button { padding: 0 6px; }
  #bar button { min-width: 32px; padding: 0 4px; }
  #bar .tl { margin: 0 6px; min-width: 50px; }
  .follow-chip { max-width: calc(100% - 24px); }
}
`,Mm=s=>{s=Math.max(0,s);let e=Math.floor(s/60),t=Math.floor(s%60);return`${e}:${t.toString().padStart(2,"0")}`};function Sm(s){let e=document.createElement("style");e.textContent=G_,document.head.appendChild(e);let t=document.createElement("div");t.id="bar",t.setAttribute("role","toolbar"),t.setAttribute("aria-label","\u518D\u751F\u3068\u8996\u70B9\u306E\u64CD\u4F5C"),t.innerHTML=`
    <button class="play" type="button" aria-label="\u4E00\u6642\u505C\u6B62"></button>
    <div class="tl" role="slider" tabindex="0" aria-label="\u518D\u751F\u4F4D\u7F6E" aria-valuemin="0">
      <div class="track"><div class="fill"></div></div>
      <div class="marks"></div>
      <div class="knob"></div>
      <div class="tip"></div>
    </div>
    <span class="time">0:00 / 0:00</span>
    <span class="sep wide"></span>
    <div class="seg" role="group" aria-label="\u898B\u65B9">
      <button type="button" data-mode="watch" aria-pressed="true">\u9451\u8CDE</button>
      <button type="button" data-mode="explore" aria-pressed="false">\u773A\u3081\u308B</button>
    </div>
    <button class="x-only blur" type="button" aria-label="\u307C\u304B\u3057" title="\u307C\u304B\u3057\uFF08\u30C6\u30A3\u30EB\u30C8\u30B7\u30D5\u30C8\uFF09"></button>
    <button class="x-only home" type="button" aria-label="\u8996\u70B9\u3092\u623B\u3059" title="\u8996\u70B9\u3092\u5168\u4F53\u306B\u623B\u3059"></button>
    <span class="sep"></span>
    <button class="sound" type="button" aria-pressed="false"></button>
    <button class="kit" type="button"><span class="sw"></span></button>
    <button class="help" type="button" aria-label="\u30AF\u30EC\u30B8\u30C3\u30C8\u3068\u30E9\u30A4\u30BB\u30F3\u30B9" title="\u30AF\u30EC\u30B8\u30C3\u30C8\u3068\u30E9\u30A4\u30BB\u30F3\u30B9">?</button>`,document.body.appendChild(t);let n=E=>t.querySelector(E),i=n(".play"),r=n(".tl"),a=n(".fill"),o=n(".knob"),c=n(".marks"),l=n(".tip"),h=n(".time"),u=n(".blur"),f=n(".home"),d=n(".sound");s.hasSound||d.remove(),u.innerHTML=Or.blur,f.innerHTML=Or.home,r.setAttribute("aria-valuemax",s.duration.toFixed(1));let p=document.createElement("div");p.className="toast",p.setAttribute("role","status"),document.body.appendChild(p);let b=document.createElement("div");b.className="follow-chip",b.innerHTML='<span class="label"></span><button type="button" aria-label="\u8FFD\u3044\u304B\u3051\u308B\u306E\u3092\u3084\u3081\u308B">\xD7</button>',document.body.appendChild(b);for(let E of s.events){if(E.weight<2)continue;let X=E.real/s.duration*100,O=document.createElement("div");O.className="mark"+(E.weight>=3?" big":""),O.style.left=`${X}%`,c.appendChild(O);let $=document.createElement("div");$.className="mark-hit",$.style.left=`${X}%`,$.dataset.real=String(E.real),$.dataset.label=E.label,c.appendChild($)}let g=performance.now(),m=!1,y=!1,_=()=>{g=performance.now()};for(let E of["pointermove","pointerdown","wheel","keydown","touchstart"])window.addEventListener(E,_,{passive:!0});t.addEventListener("pointerenter",()=>{m=!0}),t.addEventListener("pointerleave",()=>{m=!1}),t.addEventListener("focusin",_),i.addEventListener("click",()=>s.setPaused(!s.isPaused()));let v=E=>{let X=r.getBoundingClientRect();return Math.min(1,Math.max(0,(E-X.left)/X.width))*s.duration},w=!1;r.addEventListener("pointerdown",E=>{let X=E.target.closest(".mark-hit");if(X){let O=Number(X.dataset.real);s.seek(s.isPaused()?O:Math.max(0,O-.9)),E.preventDefault();return}y=!0,w=s.isPaused(),s.setPaused(!0),r.setPointerCapture(E.pointerId),s.seek(v(E.clientX)),E.preventDefault()}),r.addEventListener("pointermove",E=>{if(y){s.seek(v(E.clientX));return}let X=E.target.closest(".mark-hit");X?(l.textContent=X.dataset.label??"",l.style.left=X.style.left,l.classList.add("on")):l.classList.remove("on")}),r.addEventListener("pointerleave",()=>l.classList.remove("on"));let S=()=>{y&&(y=!1,s.setPaused(w))};r.addEventListener("pointerup",S),r.addEventListener("pointercancel",S),r.addEventListener("keydown",E=>{E.key==="ArrowLeft"&&(s.seek(Math.max(0,s.getTime()-1)),E.preventDefault(),E.stopPropagation()),E.key==="ArrowRight"&&(s.seek(Math.min(s.duration,s.getTime()+1)),E.preventDefault(),E.stopPropagation())});for(let E of Array.from(t.querySelectorAll(".seg button")))E.addEventListener("click",()=>s.setMode(E.dataset.mode));u.addEventListener("click",()=>s.setBlur(!s.getBlur())),f.addEventListener("click",()=>s.resetView()),n(".help").addEventListener("click",()=>s.openHelp());let x=n(".kit"),M=x.querySelector(".sw"),D=()=>{s.nextKit(),F(`SUN\u306E\u30E6\u30CB\u30D5\u30A9\u30FC\u30E0\uFF1A${s.getKit().label}`,1800)};x.addEventListener("click",D);let P=()=>{if(!s.hasSound)return;let E=!s.getSound();s.setSound(E),F(E?"\u52B9\u679C\u97F3\uFF1A\u30AA\u30F3":"\u52B9\u679C\u97F3\uFF1A\u30AA\u30D5",1600)};d.addEventListener("click",P),window.addEventListener("keydown",E=>{if(s.isModalOpen()||E.ctrlKey||E.metaKey||E.altKey)return;let X=E.target?.tagName;X==="INPUT"||X==="TEXTAREA"||(E.key===" "&&!E.target?.closest?.("button")?(s.setPaused(!s.isPaused()),E.preventDefault()):E.key==="ArrowLeft"?s.seek(Math.max(0,s.getTime()-2)):E.key==="ArrowRight"?s.seek(Math.min(s.duration,s.getTime()+2)):E.key==="e"||E.key==="E"?s.setMode(s.getMode()==="watch"?"explore":"watch"):E.key==="c"||E.key==="C"?D():(E.key==="m"||E.key==="M")&&P())});let I=0,F=(E,X=4200)=>{p.textContent=E,p.classList.add("on"),clearTimeout(I),I=window.setTimeout(()=>p.classList.remove("on"),X)},B=null;b.querySelector("button").addEventListener("click",()=>B?.());let U=null,H="",W=null;return{poke:_,toast:F,setFollow(E,X){B=X??null,b.classList.toggle("on",!!E),b.querySelector(".label").textContent=E?`${E}\u3092\u8FFD\u3044\u304B\u3051\u4E2D`:""},update(){let E=s.getTime(),X=Math.min(1,Math.max(0,E/s.duration));a.style.width=`${X*100}%`,o.style.left=`${X*100}%`,h.textContent=`${Mm(E)} / ${Mm(s.duration)}`,r.setAttribute("aria-valuenow",E.toFixed(1));let O=s.isPaused();O!==U&&(i.innerHTML=O?Or.play:Or.pause,i.setAttribute("aria-label",O?"\u518D\u751F":"\u4E00\u6642\u505C\u6B62"),U=O);let $=s.getMode();t.classList.toggle("explore",$==="explore");for(let de of Array.from(t.querySelectorAll(".seg button"))){let ye=de.dataset.mode===$;de.classList.toggle("sel",ye),de.setAttribute("aria-pressed",String(ye))}let K=s.getSound();s.hasSound&&K!==W&&(W=K,d.innerHTML=K?Or.soundOn:Or.soundOff,d.classList.toggle("on",K),d.setAttribute("aria-pressed",String(K)),d.setAttribute("aria-label",K?"\u97F3\uFF08BGM\u3068\u52B9\u679C\u97F3\uFF09\u3092\u6B62\u3081\u308B":"\u97F3\uFF08BGM\u3068\u52B9\u679C\u97F3\uFF09\u3092\u9CF4\u3089\u3059"),d.title=K?"\u97F3\uFF08BGM\u3068\u52B9\u679C\u97F3\uFF09\uFF1A\u30AA\u30F3\uFF08M\u30AD\u30FC\uFF09":"\u97F3\uFF08BGM\u3068\u52B9\u679C\u97F3\uFF09\uFF1A\u30AA\u30D5\uFF08M\u30AD\u30FC\uFF09");let ge=s.getKit();ge.label!==H&&(H=ge.label,M.style.background=ge.color,x.title=`SUN\u306E\u30E6\u30CB\u30D5\u30A9\u30FC\u30E0\u306E\u8272\uFF1A${ge.label}\uFF08\u62BC\u3059\u3068${ge.next}\uFF09`,x.setAttribute("aria-label",`SUN\u306E\u30E6\u30CB\u30D5\u30A9\u30FC\u30E0\u306E\u8272\u3092${ge.next}\u306B\u3059\u308B\uFF08\u4ECA\u306F${ge.label}\uFF09`)),u.classList.toggle("on",s.getBlur()),u.setAttribute("aria-pressed",String(s.getBlur()));let Re=performance.now()-g>2600,V=m||y||O||$==="explore"||t.contains(document.activeElement),ne=!Re||V;t.classList.toggle("show",ne),document.body.classList.toggle("idle",!ne&&$==="watch")}}}function Rl(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Vr(s,e,t){let n=Math.ceil(e*s.sampleRate),i=s.createBuffer(1,n,s.sampleRate),r=i.getChannelData(0),a=Rl(t);for(let c=0;c<n;c++)r[c]=a()*2-1;let o=s.createBufferSource();return o.buffer=i,o}function Qn(s,e,t,n=.7){let i=s.createBiquadFilter();return i.type=e,i.frequency.value=t,i.Q.value=n,i}function ao(s,e,t,n,i){let r=s.createGain();return r.gain.setValueAtTime(0,0),r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(t,e+n),r.gain.setTargetAtTime(0,e+n,i),r}function Yn(s,e,t,n,i,r,a,o){let c=s.createOscillator();c.type="sine",c.frequency.setValueAtTime(n,t),c.frequency.exponentialRampToValueAtTime(i,t+r);let l=ao(s,t,a,.002,o);c.connect(l).connect(e),c.start(t)}function W_(s,e,t){let n=Math.ceil(e*s.sampleRate),i=s.createBuffer(1,n,s.sampleRate),r=i.getChannelData(0),a=Rl(t),o=1,c=0;for(let h=0;h<n;h++)h>=c&&(o=a()<.3?.6+a()*.8:.08+a()*.25,c=h+Math.round((.0015+a()*.004)*s.sampleRate)),r[h]=(a()*2-1)*o;let l=s.createBufferSource();return l.buffer=i,l}function X_(s,e){let t=s.createWaveShaper(),n=new Float32Array(1024);for(let i=0;i<1024;i++){let r=i/1023*2-1;n[i]=Math.tanh(r*e)/Math.tanh(e)}return t.curve=n,t}function fn(s,e,t,n,i,r,a,o,c,l,h=.6){let u=Vr(s,h,l),f=ao(s,t,a,o,c);u.connect(Qn(s,n,i,r)).connect(f).connect(e),u.start(t)}function Pl(s,e,t,n,i,r){n.forEach((a,o)=>{for(let c of[1,1.0035]){let l=s.createOscillator();l.type="sine",l.frequency.value=a*c;let h=ao(s,t,i[o]*.5,.002,r[o]);l.connect(h).connect(e),l.start(t)}})}function $_(s,e,t){let n=s.createGain();n.connect(e);for(let[i,r]of t){let a=s.createDelay(1);a.delayTime.value=i;let o=s.createGain();o.gain.value=r,n.connect(a).connect(Qn(s,"lowpass",2500)).connect(o).connect(e)}return n}function Y_(s,e,t,n,i,r,a,o,c,l){let h=Vr(s,n,l),u=s.createGain();u.gain.value=.5;let f=s.createOscillator();f.type="square",f.frequency.value=a;let d=s.createGain();d.gain.value=.5,f.connect(d).connect(u.gain);let p=ao(s,t,o,.003,c);h.connect(Qn(s,"bandpass",i,r)).connect(u).connect(p).connect(e),h.start(0),f.start(0)}function Q_(s,e,t){let n=Vr(s,.5,t),i=s.createGain();i.gain.setValueAtTime(0,0),i.gain.setValueAtTime(0,.05),i.gain.linearRampToValueAtTime(.3,.08),i.gain.linearRampToValueAtTime(0,.4),n.connect(Qn(s,"highpass",2e3)).connect(Qn(s,"bandpass",4500,.8)).connect(i).connect(e),n.start(0)}function J_(s,e,t={pitch:1,len:1}){fn(s,e,0,"bandpass",2600,.8,.9,5e-4,.008,18,.15),fn(s,e,0,"highpass",4500,.7,.35,5e-4,.004,32,.1);let n=s.createGain();n.gain.value=.9,n.connect(X_(s,3.2)).connect(Qn(s,"lowpass",1800)).connect(e),Yn(s,n,0,130,46,.32,1,.2),Yn(s,e,0,62,34,.5,.7,.35),fn(s,e,0,"lowpass",600,.7,.7,.001,.06,33,.5),Pl(s,e,.004,[196,311,452,698,1046,1520,2210].map(i=>i*t.pitch),[.55,.6,.5,.38,.28,.18,.1],[.9,.75,.6,.45,.32,.22,.15].map(i=>i*t.len)),Yn(s,e,.004,148*t.pitch,136*t.pitch,.6,.35,.5*t.len),Y_(s,e,.01,1.2,360,1.4,22,.55,.28,19),Em(s,e,.03,104,30,.35,.6),Q_(s,e,20)}function q_(s,e){fn(s,e,0,"bandpass",3e3,1,.5,.001,.006,15,.1),Pl(s,e,0,[523,1207,1958,2733,3540],[.5,.35,.25,.16,.1],[.38,.28,.2,.15,.1]),Yn(s,e,0,95,70,.1,.35,.05)}function Z_(s,e,t,n,i=1){Pl(s,e,t,[945,1510,2040],[n,n*.5,n*.28],[.055*i,.036*i,.024*i])}function j_(s,e,t,n,i){fn(s,e,t,"highpass",3800,.7,n,3e-4,.0022,i,.04),fn(s,e,t,"bandpass",2100,1.1,n*.8,4e-4,.0035,i+1,.05)}function Em(s,e,t,n,i,r,a){let o=s.createOscillator();o.type="triangle",o.frequency.value=n;let c=s.createOscillator();c.frequency.value=8;let l=s.createGain();l.gain.setValueAtTime(i,t),l.gain.setTargetAtTime(0,t,a),c.connect(l).connect(o.frequency);let h=ao(s,t,r,.004,a);o.connect(Qn(s,"lowpass",900)).connect(h).connect(e),o.start(t),c.start(t)}function K_(s,e,t,n,i,r,a,o){let c=Rl(a);for(let l=0;l<n;l++){let h=Vr(s,t,a*31+l),u=s.createGain();u.gain.setValueAtTime(0,0);for(let g=0;g<t;g+=.12+c()*.25){let m=o?o(g):1;u.gain.linearRampToValueAtTime(r*m*(.25+c()*.75),g)}let f=s.createStereoPanner();f.pan.value=c()*1.6-.8;let d=.85+c()*.35,p=h,b=s.createGain();b.gain.value=1;for(let g of i){let m=Qn(s,"bandpass",g*d,5);p.connect(m).connect(b)}p=b,p.connect(u).connect(f).connect(e),h.start(0)}}async function Bn(s,e,t){let n=new OfflineAudioContext(e,Math.ceil(s*44100),44100),i=n.createGain();return i.connect(n.destination),t(n,i),n.startRendering()}async function Tm(){let s=[["bounce",Bn(.3,1,(t,n)=>{Yn(t,n,0,170,85,.07,.9,.045),Yn(t,n,0,560,520,.05,.22,.03),fn(t,n,0,"bandpass",2500,1.2,.35,.001,.005,11,.1)})],["scuff",Bn(.24,1,(t,n)=>{let i=W_(t,.24,12),r=Qn(t,"bandpass",800,.8);r.frequency.setValueAtTime(850,0),r.frequency.linearRampToValueAtTime(520,.17);let a=t.createGain();a.gain.setValueAtTime(0,0),a.gain.linearRampToValueAtTime(.7,.012),a.gain.linearRampToValueAtTime(.45,.085),a.gain.linearRampToValueAtTime(0,.18),i.connect(r).connect(Qn(t,"lowpass",2200)).connect(a).connect(n),i.start(0),Yn(t,n,0,120,75,.04,.3,.02)})],["step",Bn(.12,1,(t,n)=>{fn(t,n,0,"bandpass",900,.8,.4,.002,.014,13,.12),Yn(t,n,0,110,70,.04,.25,.02)})],["catch",Bn(.2,1,(t,n)=>{fn(t,n,0,"bandpass",1800,.9,.7,.001,.013,14,.2),Yn(t,n,0,140,90,.05,.4,.02)})],["rim",Bn(1.6,1,(t,n)=>{q_(t,n),j_(t,n,0,.3,54),Z_(t,n,5e-4,.35)})],["swish",Bn(.5,1,(t,n)=>{let i=Vr(t,.5,16),r=Qn(t,"bandpass",3500,.7);r.frequency.setValueAtTime(3200,0),r.frequency.linearRampToValueAtTime(6e3,.25);let a=t.createGain();a.gain.setValueAtTime(0,0),a.gain.linearRampToValueAtTime(.55,.025),a.gain.linearRampToValueAtTime(.32,.12),a.gain.linearRampToValueAtTime(0,.42),i.connect(Qn(t,"highpass",1800)).connect(r).connect(a).connect(n),i.start(0),fn(t,n,.01,"bandpass",5e3,1.5,.25,.001,.01,17,.1)})],["slam",Bn(3.2,1,(t,n)=>{let i=$_(t,n,[[.11,.2]]);J_(t,i,{pitch:.9,len:1.1}),fn(t,i,0,"bandpass",1300,.8,.7,5e-4,.05,46,.3),Yn(t,i,0,260,120,.08,.7,.09),Yn(t,i,.002,95,50,.25,.8,.25)})],["boing",Bn(1.4,1,(t,n)=>{Em(t,n,0,140,45,.45,.38),Pl(t,n,0,[480,1150],[.18,.1],[.25,.18])})],["whoosh",Bn(.8,1,(t,n)=>{let i=Vr(t,.8,21),r=Qn(t,"bandpass",250,1.2);r.frequency.setValueAtTime(250,0),r.frequency.exponentialRampToValueAtTime(1400,.6);let a=t.createGain();a.gain.setValueAtTime(0,0),a.gain.linearRampToValueAtTime(.55,.5),a.gain.linearRampToValueAtTime(0,.68),i.connect(r).connect(a).connect(n),i.start(0)})],["thud",Bn(.4,1,(t,n)=>{Yn(t,n,0,85,45,.15,.9,.08),fn(t,n,0,"lowpass",300,.7,.35,.002,.03,22,.2)})],["clap",Bn(.25,1,(t,n)=>{for(let[i,r]of[[0,.6],[.004,.9],[.009,.5]])fn(t,n,i,"bandpass",1400,1.1,r,5e-4,.012,23+i*1e3,.15);fn(t,n,.01,"lowpass",2e3,.7,.15,.002,.05,24,.25)})],["flip",Bn(.3,1,(t,n)=>{fn(t,n,0,"bandpass",2500,1,.3,.001,.006,25,.08),fn(t,n,.09,"lowpass",1800,.7,.55,.001,.015,26,.15),Yn(t,n,.09,180,120,.04,.4,.02)})],["flap",Bn(1.8,2,(t,n)=>{let i=Rl(27);for(let r=0;r<5;r++){let a=r*.07+i()*.05,o=t.createStereoPanner();o.pan.value=i()*1.4-.7,o.connect(n);let c=9+Math.floor(i()*5);for(let l=0;l<c;l++){let h=a+l*(.085+i()*.02),u=.4*(1-l/c)*(.7+i()*.3);fn(t,o,h,"bandpass",650+i()*300,.8,u,.004,.014,100+r*20+l,.08)}}})],["ooh",Bn(1.8,2,(t,n)=>{K_(t,n,1.8,10,[480,860],.45,28,i=>Math.min(1,i/.35)*Math.max(0,1-(i-.5)/1.2))})]],e=new Map;for(let[t,n]of s)e.set(t,ev(await n,!1));return e}function ev(s,e){let t=0,n=0,i=0;for(let o=0;o<s.numberOfChannels;o++){let c=s.getChannelData(o);for(let l=0;l<c.length;l++){let h=Math.abs(c[l]);h>t&&(t=h),n+=c[l]*c[l],i++}}let r=Math.sqrt(n/Math.max(1,i)),a=e?Math.min(r>1e-6?.12/r:1,t>1e-6?.95/t:1):t>1e-6?.9/t:1;for(let o=0;o<s.numberOfChannels;o++){let c=s.getChannelData(o);for(let l=0;l<c.length;l++)c[l]=Math.max(-1,Math.min(1,c[l]*a))}return s}function Nd(s){let e=0,t=0,n=0;for(let i=0;i<s.numberOfChannels;i++){let r=s.getChannelData(i);for(let a=0;a<r.length;a++){let o=Math.abs(r[a]);o>e&&(e=o),t+=r[a]*r[a],n++}}return{sec:+s.duration.toFixed(2),peak:+e.toFixed(3),rms:+Math.sqrt(t/n).toFixed(4),loud:+tv(s).toFixed(1)}}function tv(s){let e=s.getChannelData(0),t=new Float32Array(e.length),n=[{b:[1.53512485958697,-2.69169618940638,1.19839281085285],a:[-1.69065929318241,.73248077421585]},{b:[1,-2,1],a:[-1.99004745483398,.99007225036621]}];t.set(e);for(let{b:o,a:c}of n){let l=0,h=0,u=0,f=0;for(let d=0;d<t.length;d++){let p=t[d],b=o[0]*p+o[1]*l+o[2]*h-c[0]*u-c[1]*f;h=l,l=p,f=u,u=b,t[d]=b}}let i=Math.round(.05*s.sampleRate),r=Math.round(.005*s.sampleRate),a=1e-12;for(let o=0;o+i<=t.length;o+=r){let c=0;for(let l=o;l<o+i;l++)c+=t[l]*t[l];a=Math.max(a,c/i)}return-.691+10*Math.log10(a)}var Hd={bounce:.55,scuff:.2,step:.16,catch:.4,rim:.85,swish:.5,slam:1.15,boing:.45,whoosh:.35,thud:.6,clap:.6,flip:.45,flap:.4,ooh:.45},wm=.15;function Am(s){let e=s.createConvolver(),t=Math.floor(s.sampleRate*1.4),n=s.createBuffer(2,t,s.sampleRate);for(let i=0;i<2;i++){let r=n.getChannelData(i);for(let a=0;a<t;a++)r[a]=(Math.random()*2-1)*Math.exp(-a/(s.sampleRate*.28))*(a<200?a/200:1)}return e.buffer=n,e}function nv(s){let e=s.numberOfChannels,t=s.length,n=s.sampleRate,i=new DataView(new ArrayBuffer(44+t*e*2)),r=(c,l)=>{for(let h=0;h<l.length;h++)i.setUint8(c+h,l.charCodeAt(h))};r(0,"RIFF"),i.setUint32(4,36+t*e*2,!0),r(8,"WAVE"),r(12,"fmt "),i.setUint32(16,16,!0),i.setUint16(20,1,!0),i.setUint16(22,e,!0),i.setUint32(24,n,!0),i.setUint32(28,n*e*2,!0),i.setUint16(32,e*2,!0),i.setUint16(34,16,!0),r(36,"data"),i.setUint32(40,t*e*2,!0);let a=Array.from({length:e},(c,l)=>s.getChannelData(l)),o=44;for(let c=0;c<t;c++)for(let l=0;l<e;l++){let h=Math.max(-1,Math.min(1,a[l][c]));i.setInt16(o,h<0?h*32768:h*32767,!0),o+=2}return new Blob([i.buffer],{type:"audio/wav"})}var Cl=class{constructor(e,t){this.events=e;this.music=t;this.events.sort((n,i)=>n.real-i.real)}events;music;ctx=null;buffers=null;master;fx;musicBus;musicDuck;verb;on=!1;running=!1;last=-1;_v=new T;anchor=null;next=0;musicBuf=null;musicDelay=0;musicSrc=null;musicStarted=!1;ready=null;get enabled(){return this.on}get eventList(){return this.events}setEnabled(e){this.on=e,e?(this.ctx||this.init(),this.ctx.resume(),this.running=!0,this.anchor=null):this.ctx&&(this.stopMusic(),this.ctx.suspend(),this.running=!1)}init(){try{let a=navigator;a.audioSession&&(a.audioSession.type="playback")}catch{}let e=new AudioContext({latencyHint:"interactive"});this.ctx=e;let t=e.createDynamicsCompressor();t.threshold.value=-3,t.knee.value=0,t.ratio.value=20,t.attack.value=.002,t.release.value=.12,t.connect(e.destination),this.master=e.createGain(),this.master.gain.value=0,this.master.connect(t);let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=3,n.attack.value=.004,n.release.value=.2,n.connect(this.master),this.fx=e.createGain(),this.fx.connect(n),this.musicBus=e.createGain(),this.musicBus.gain.value=this.music?.gain??1,this.musicDuck=e.createGain(),this.musicBus.connect(this.musicDuck).connect(this.master),this.verb=Am(e);let i=e.createGain();i.gain.value=.5,this.verb.connect(i).connect(n);let r=[Tm().then(a=>{this.buffers=a})];this.music&&r.push(this.loadMusic(e,this.music).catch(a=>console.warn(a))),this.ready=Promise.all(r).then(()=>{})}async loadMusic(e,t){let n=await t.load(),i=await e.decodeAudioData(n.slice(0)),r=i.getChannelData(0),a=0;for(;a<r.length&&Math.abs(r[a])<.003;)a++;this.musicDelay=Math.max(0,Math.min(.1,a/i.sampleRate-t.firstSound)),this.musicBuf=i}update(e){let t=this.last;this.last=e.time;let n=this.ctx;if(!this.on||!n||!this.buffers||(e.playing!==this.running&&(this.running=e.playing,e.playing?n.resume():(this.stopMusic(),this.anchor=null,n.suspend())),!e.playing))return;let i=n.currentTime;this.master.gain.setTargetAtTime(.85*(1-e.fade),i,.05);let r=n.outputLatency||n.baseLatency||0,a=i-r-e.time,o=t<0||e.time<t-1e-6||e.time-t>.3;if(this.anchor===null||o||Math.abs(this.anchor-a)>.05){this.anchor=a,this.stopMusic(),this.musicStarted=!1,this.scheduleDuck(i);let l=this.events,h=0,u=l.length;for(;h<u;){let f=h+u>>1;l[f].real<=e.time?h=f+1:u=f}this.next=h}let c=this.events;for(;this.next<c.length&&c[this.next].real<=e.time+wm;){let l=c[this.next++];this.play(l,e.camera,Math.max(i,this.anchor+l.real))}this.updateMusic(i)}updateMusic(e){let t=this.music,n=this.musicBuf,i=this.ctx;if(!t||!n||!i||this.musicStarted||this.anchor===null)return;let r=this.anchor+t.startReal,a=e-r;if(a<-wm||(this.musicStarted=!0,a>n.duration-this.musicDelay-.05))return;let o=i.createBufferSource();o.buffer=n,o.connect(this.musicBus),a<0?o.start(r,this.musicDelay):o.start(e,a+this.musicDelay),this.musicSrc=o}scheduleDuck(e){let t=this.musicDuck.gain,n=this.music?.duck;if(t.cancelScheduledValues(0),t.setValueAtTime(1,e),!n||this.anchor===null)return;let i=this.anchor+n.from,r=this.anchor+n.to;i<e||(t.setValueAtTime(1,i),t.linearRampToValueAtTime(n.level,i+.015),t.setValueAtTime(n.level,r-.01),t.linearRampToValueAtTime(1,r))}stopMusic(){if(this.musicSrc){try{this.musicSrc.stop()}catch{}this.musicSrc.disconnect(),this.musicSrc=null}}play(e,t,n){this.ctx&&this.playOn(this.ctx,this.fx,this.verb,e,t,n)}playOn(e,t,n,i,r,a){let o=this.buffers?.get(i.name);if(!o)return;let c=Hd[i.name]*i.gain,l=0;if(i.pos&&r){let d=r.position.distanceTo(i.pos);c*=Math.min(1.35,Math.max(.5,7/Math.max(.1,d))),this._v.copy(i.pos).project(r),l=Math.max(-.85,Math.min(.85,this._v.x*.8)),this._v.z>1&&(l=0)}let h=e.createBufferSource();h.buffer=o,h.playbackRate.value=i.rate;let u=e.createGain();u.gain.value=c;let f=e.createStereoPanner();if(f.pan.value=l,h.connect(u).connect(f).connect(t),i.wet>0){let d=e.createGain();d.gain.value=i.wet,f.connect(d).connect(n)}h.start(a??e.currentTime)}async renderClip(e,t,n,i){this.ctx||this.init(),await this.ready;let r=48e3,a=new OfflineAudioContext(2,Math.ceil(t*r),r),o=a.createDynamicsCompressor();o.threshold.value=-3,o.knee.value=0,o.ratio.value=20,o.attack.value=.002,o.release.value=.12,o.connect(a.destination);let c=a.createGain();c.gain.setValueAtTime(0,0),c.gain.linearRampToValueAtTime(.85,.5),c.gain.setValueAtTime(.85,Math.max(.5,t-.9)),c.gain.linearRampToValueAtTime(0,t),c.connect(o);let l=a.createDynamicsCompressor();l.threshold.value=-14,l.ratio.value=3,l.attack.value=.004,l.release.value=.2,l.connect(c);let h=a.createGain();h.connect(l);let u=Am(a),f=a.createGain();f.gain.value=.5,u.connect(f).connect(l);let d=a.createGain();d.gain.value=this.music?.gain??1;let p=a.createGain();d.connect(p).connect(c);let b=this.music,g=this.musicBuf,m=b?.duck;for(let y of e){let _=y.v0+(y.r1-y.r0);for(let x of this.events)x.real<y.r0||x.real>=y.r1||this.playOn(a,h,u,x,n(x.real),y.v0+(x.real-y.r0));if(!b||!g)continue;let v=y.r0-b.startReal+this.musicDelay;if(v<0||v>g.duration)continue;let w=a.createBufferSource();w.buffer=g;let S=a.createGain();if(S.gain.setValueAtTime(0,y.v0),S.gain.linearRampToValueAtTime(1,y.v0+.01),S.gain.setValueAtTime(1,Math.max(y.v0+.01,_-.03)),S.gain.linearRampToValueAtTime(0,_),w.connect(S).connect(d),w.start(y.v0,v),w.stop(_+.01),m&&m.to>y.r0&&m.from<y.r1){let x=y.v0+Math.max(0,m.from-y.r0),M=y.v0+(Math.min(m.to,y.r1)-y.r0);m.from>=y.r0?(p.gain.setValueAtTime(1,x),p.gain.linearRampToValueAtTime(m.level,x+.015)):p.gain.setValueAtTime(m.level,x),m.to<=y.r1&&(p.gain.setValueAtTime(m.level,Math.max(x,M-.01)),p.gain.linearRampToValueAtTime(1,M))}}if(i){let y=Math.max(0,i.end-i.len),_=i.end,v=a.createGain();v.gain.setValueAtTime(1e-4,y),v.gain.exponentialRampToValueAtTime(.5,_-.015),v.gain.linearRampToValueAtTime(0,_+.005),v.connect(c);let w=Math.ceil((_-y+.1)*r),S=a.createBuffer(2,w,r);for(let I=0;I<2;I++){let F=S.getChannelData(I);for(let B=0;B<w;B++)F[B]=Math.random()*2-1}let x=a.createBufferSource();x.buffer=S;let M=a.createBiquadFilter();M.type="highpass",M.frequency.setValueAtTime(1200,y),M.frequency.exponentialRampToValueAtTime(4500,_);let D=a.createBiquadFilter();D.type="lowpass",D.frequency.setValueAtTime(3500,y),D.frequency.exponentialRampToValueAtTime(14e3,_);let P=a.createGain();P.gain.value=.55,x.connect(M).connect(D).connect(P).connect(v),x.start(y);for(let[I,F]of[[3170,.05],[4290,.045],[5260,.04],[6910,.03],[8130,.025]]){let B=a.createOscillator();B.frequency.value=I;let U=a.createOscillator();U.frequency.value=5+I%7;let H=a.createGain();H.gain.value=I*.004,U.connect(H).connect(B.frequency);let W=a.createGain();W.gain.value=F,B.connect(W).connect(v),B.start(y),U.start(y),B.stop(_+.02),U.stop(_+.02)}}return nv(await a.startRendering())}stats(){let e={};return this.buffers?.forEach((t,n)=>{let i=Nd(t);e[n]={...i,vol:Hd[n],heard:+(i.loud+20*Math.log10(Hd[n])).toFixed(1)}}),this.musicBuf&&(e.bgm={...Nd(this.musicBuf),delay:+this.musicDelay.toFixed(4)}),e}};var iv=["ace","big","wing","d1","d2","d3"],Rm=(s,e=0)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Pm(s,e,t){let n=s.marks,i=[],r=(l,h,u,f,d=.04)=>{if(l<t||l>s.storyEnd)return;let p=l-t,b=e.speed(p),g=(1-.22*(1-Math.min(1,b)))*(1+(Rm(l,u)*2-1)*d);i.push({real:e.realAt(p),name:h,gain:u,rate:g,wet:.04+.28*(1-Math.min(1,b)),pos:f})},a=(l,h,u)=>new T(l,h,u);for(let l of s.ball.floorContacts())r(l.t,"bounce",Math.min(1,Math.max(.2,l.v/5.5)),a(l.x,.1,l.z));for(let l of s.ball.catches())r(l,"catch",.9,s.ball.positionAt(l,new T));for(let l of iv){let h=s.cast.byName.get(l);if(!h)continue;let u=h.actor,f=-9,d=-9;for(let p of u.footfalls(t,s.storyEnd)){let b=u.path.eval(p.t-.05,[0,0,0,0]),g=u.path.eval(p.t+.05,[0,0,0,0]),m=Math.hypot(g[2]+b[2],g[3]+b[3])/2,y=Math.hypot(g[2]-b[2],g[3]-b[3])/.1,_=a(p.x,.05,p.z);if(p.fromAir){p.t-d>.12&&!(l==="ace"&&Math.abs(p.t-n.land)<.15)&&r(p.t,"thud",.55,_),d=p.t;continue}m>.7&&r(p.t,"step",Math.min(.7,Math.max(.18,m/5)),_,.08),y>7&&m>.5&&p.t-f>.35&&Rm(p.t,p.k+7)<.8&&(r(p.t,"scuff",Math.min(1,Math.max(.35,(y-7)/8)),_,.1),f=p.t)}}let o=(l,h)=>s.cast.byName.get(l).actor.centerAt(h),c=a(0,3.05,.15);return r(n.rimHit,"rim",1,c),r(n.rimHit+.12,"ooh",.4,void 0,0),r(n.fall,"ooh",.75,void 0,0),r(n.fall+.5,"thud",.65,o("d1",n.fall+.5)),r(n.slam-.14,"whoosh",.9,o("ace",n.slam-.14),0),r(n.slam,"slam",1,c,0),r(n.slam+.05,"flap",.8,a(-11,2.6,3),0),r(n.release,"boing",.9,c,0),r(n.land,"thud",1,o("ace",n.land)),r(n.flip,"flip",1,a(-9,1.1,6.9)),r(n.bump+.08,"thud",.7,o("ace",n.bump)),r(n.five,"clap",1,o("ace",n.five)),i}var Cm="./bgm.mp3";var Ji={src:Cm,bpm:115,hitBar:11,firstSound:.0067,gain:1.05,duck:.3},Im=s=>s-(Ji.hitBar-1)*240/Ji.bpm,Bd=/\.mp3$/i.test(Ji.src),oo=null;function kd(){return oo||(oo=Bd?fetch(Ji.src).then(s=>{if(!s.ok)throw new Error(`BGM\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\uFF08${s.status}\uFF09`);return s.arrayBuffer()}):Promise.resolve().then(()=>{let s=atob(Ji.src),e=new Uint8Array(s.length);for(let t=0;t<s.length;t++)e[t]=s.charCodeAt(t);return e.buffer}),oo.catch(()=>{oo=null})),oo}var Il=class{constructor(e){this.flyAt=e;let t=new st({color:9080729,roughness:.8}),n=new st({color:5988203,roughness:.8}),i=new st({color:6258552,roughness:.5,metalness:.2}),r=new st({color:3814192,roughness:.6}),a=new st({color:13129290,roughness:.6}),o=[[-8.7,1.2,.6,.6,1],[-8.45,1.75,-.9,1.3,2],[-8.9,2.3,2.2,2,3],[-8.3,2.9,1.2,2.7,4]];for(let[c,l,h,u,f]of o){let d=new ft,p=new He(new Pt(.1,12,8),t);p.scale.set(.8,.75,1.45),p.position.y=.13,d.add(p);let b=new He(new Ct(.1,.02,.14),n);b.position.set(0,.13,-.17),b.rotation.x=-.25,d.add(b);let g=new ft;g.position.set(0,.2,.1);let m=new He(new Pt(.055,10,8),i);m.position.set(0,-.02,0),g.add(m);let y=new He(new Pt(.045,10,8),t);y.position.set(0,.04,.03),g.add(y);let _=new He(new ga(.012,.04,6),r);_.rotation.x=Math.PI/2,_.position.set(0,.035,.085),g.add(_),d.add(g);let v=x=>{let M=new ft;M.position.set(x*.06,.17,.02);let D=new He(new Ct(.2,.015,.13),n);return D.position.set(x*.1,0,-.02),M.add(D),d.add(M),M},w=v(1),S=v(-1);for(let x of[-1,1]){let M=new He(new Jt(.006,.006,.08,4),a);M.position.set(x*.03,.04,.01),d.add(M)}d.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),this.group.add(d),this.birds.push({root:d,head:g,wingL:w,wingR:S,ground:new T(c,.025,l),perch:new T(-11,2.47,u),yaw0:h,phase:rd(f)*10,fly:e+rd(f+7)*.25})}}flyAt;group=new ft;birds=[];p=new T;q=new T;update(e){for(let t of this.birds){let n=We((e-t.fly)/1.35,0,1);if(n<=0){let y=Math.max(0,Math.sin(e*5.5+t.phase))**6,_=Math.sin(e*.7+t.phase)*.6;t.root.position.copy(t.ground),t.root.position.x+=Math.sin(e*.45+t.phase)*.08,t.root.position.z+=Math.cos(e*.38+t.phase)*.06,t.root.rotation.set(y*.25,t.yaw0+_,0),t.head.position.set(0,.2-y*.09,.1+y*.05),t.head.rotation.set(y*.9,0,0),t.wingL.rotation.set(0,1.45,-.15),t.wingR.rotation.set(0,-1.45,.15);continue}let i=ve(0,1,n),r=this.p,a=this.q,o=t.ground.clone().add(new T(.3,1.6,0)),c=t.perch.clone().add(new T(.9,.9,0)),l=(y,_)=>{let v=1-y;return _.set(0,0,0).addScaledVector(t.ground,v*v*v).addScaledVector(o,3*v*v*y).addScaledVector(c,3*v*y*y).addScaledVector(t.perch,y*y*y)};l(i,r),l(Math.min(1,i+.02),a),t.root.position.copy(r);let h=a.x-r.x,u=a.z-r.z,f=a.y-r.y,d=n<1,p=d&&Math.hypot(h,u)>1e-4?Math.atan2(h,u):Math.PI/2+Math.sin(e*.8+t.phase)*.3,b=d?-Math.atan2(f,Math.hypot(h,u)+1e-4)*.6:0;t.root.rotation.set(b,p,0);let g=d?Math.sin(e*34+t.phase)*Ce(1,.5,n):0,m=ve(0,.06,n)*(1-ve(.9,1,n));t.wingL.rotation.set(0,1.45*(1-m),g*.9*m+.2*m-.15*(1-m)),t.wingR.rotation.set(0,-1.45*(1-m),-g*.9*m-.2*m+.15*(1-m)),t.head.position.set(0,.2,.1),t.head.rotation.set(0,d?0:Math.sin(e*1.3+t.phase)*.5,0)}}};var rv={ace:"#7\u30A8\u30FC\u30B9\uFF08SUN\uFF09",big:"#23\u30D3\u30C3\u30B0\uFF08SUN\uFF09",wing:"#11\u30A6\u30A4\u30F3\u30B0\uFF08SUN\uFF09",d1:"#3\uFF08WAVE\uFF09",d2:"#34\uFF08WAVE\uFF09",d3:"#9\uFF08WAVE\uFF09",crowd4:"\u5F97\u70B9\u4FC2\u306E\u5B50\u3069\u3082"},Dm=()=>new Promise(s=>requestAnimationFrame(()=>setTimeout(s,0))),Od=[],Vd="\u30D5\u30A1\u30A4\u30EB\u306E\u8AAD\u307F\u8FBC\u307F",Um=0;async function zr(s,e,t=s,n=0){let i=performance.now();Od.push([Vd,Math.round(i-Um)]),Vd=e,Um=i;let r=document.getElementById("ld-fill");r&&(r.style.animation="none",r.style.transition="none",r.style.transform=`scaleX(${s})`,r.offsetWidth,t>s&&n>0&&(r.style.transition=`transform ${Math.round(n)}ms cubic-bezier(.15, .6, .35, 1)`,r.style.transform=`scaleX(${t})`));let a=document.getElementById("ld-step");a&&(a.textContent=e),document.getElementById("loading")?.setAttribute("aria-valuenow",String(Math.round(s*100))),await Dm()}async function av(){await Dm();let s=performance.now();await zr(.12,"\u30B3\u30FC\u30C8\u3092\u6577\u3044\u3066\u3044\u307E\u3059",.5,2900);let e=new URLSearchParams(location.search),t=matchMedia("(pointer: coarse)").matches,n=document.getElementById("c"),i=new fl(n),r=Bp();t&&r.sun.shadow.mapSize.set(2048,2048);let a=new bn(30,1,.25,260),o=rp(),c=e.get("test")??"show";await zr(.5,"\u9078\u624B\u3092\u4E26\u3079\u3066\u3044\u307E\u3059",.53,250);let l=c==="show"?ym():null,h=l?l.cast:new Hr;r.scene.add(h.group);let u=10,f=new so([{s:0,speed:1}],u),d=0,p=new Al;if(l){d=l.storyStart,f=new so(l.speed.map(Q=>({s:Q.s-d,speed:Q.speed})),l.storyEnd-d),u=f.realEnd;let L=d-1,k=l.storyEnd+1;await zr(.53,"\u9078\u624B\u306E\u52D5\u304D\u3092\u632F\u308A\u4ED8\u3051\u3066\u3044\u307E\u3059",.59,450),h.precompute(L,k,Q=>!Q.startsWith("crowd")),await zr(.59,"\u30DC\u30FC\u30EB\u306E\u8ECC\u9053\u3092\u8A08\u7B97\u3057\u3066\u3044\u307E\u3059",.8,1600),l.ball.freeHook=(Q,he,oe)=>{Math.hypot(Q.x,Q.z)<.24&&Q.y<3.05+.02&&Q.y>3.05-.48&&he.multiplyScalar(1-2.5*oe)},l.ball.precompute(L,k),h.precompute(L,k,Q=>Q.startsWith("crowd")),p.precompute(L,k,(Q,he)=>l.ball.positionAt(Q,he),(Q,he)=>{let[oe,Z]=l.boardShake(Q);return r.hoop.setMotion(oe,Z,l.rimBend(Q)),r.hoop.rimWorldMatrix(he)})}else u=am(h),h.precompute(-1,u+1);for(let L of h.members)L.model.group.traverse(k=>{k.userData.member=L.actor.name});l&&l.cast.byName.get("crowd0")?.model.attach(1,Np());let b=l?vm():null,g="summer-3on3.kit2",m=L=>!!L&&_s.includes(L),y=kr;{let L=e.get("kit"),k=null;try{k=localStorage.getItem(g)}catch{}y=m(L)?L:m(k)?k:kr}function _(L,k=!0){y=L;let Q=Xi[L];for(let he of sm)h.byName.get(he)?.model.setKit(Q.players[he]);if(r.scoreBoard.setSunColors(Q.card[0],Q.card[1]),b?.setSunColor(Q.color),k)try{localStorage.setItem(g,L)}catch{}}_(y,!1);let v=l?new Il(l.marks.slam+.05):null;v&&r.scene.add(v.group);let w=l?new wl(l.cam,f,d,u,f.realAt(l.marks.slam-d)):null,S=new T,x=new He(new Pt(.121,32,20),new st({map:up(),roughness:.62}));x.castShadow=!0,x.visible=!!l,r.scene.add(x);let M=performance.now()-s,D=1,P=16/9;function I(){let L=window.visualViewport,k=Math.round(L?.width??window.innerWidth),Q=Math.round(L?.height??window.innerHeight),he=Math.sqrt((t?23e5:37e5)/Math.max(1,k*Q)),oe=Number(e.get("dpr"))||(t?1.75:2),Z=Math.max(.6,Math.min(window.devicePixelRatio||1,oe,he)*D);i.setSize(k,Q,Z),P=k/Math.max(1,Q),a.aspect=P,a.updateProjectionMatrix()}window.addEventListener("resize",I),window.visualViewport?.addEventListener("resize",I),I();let F=We(Number(e.get("t")||0),0,u),B=e.has("pause"),U=performance.now(),H=!0,W="watch",E=new dl(a,n);E.enableDamping=!0,E.dampingFactor=.085,E.minDistance=1.4,E.maxDistance=55,E.minPolarAngle=.04,E.maxPolarAngle=Math.PI*.492,E.screenSpacePanning=!1,E.zoomToCursor=!0,E.rotateSpeed=.65,E.zoomSpeed=.9,E.panSpeed=.85,E.enabled=!!w&&!e.has("free"),E.addEventListener("change",()=>{W==="watch"&&!$&&ge("explore",!0)});let X=null,O=null,$=null,K=new bn(30,1,.25,260);function ge(L,k=!1){!w||L===W||(L==="explore"?(W="explore",$=null,E.target.copy(w.target),o.fade=0,o.flash=0,b?.hide(),Ee.toast(t?"1\u672C\u6307\u3067\u56DE\u8EE2\u30012\u672C\u6307\u3067\u62E1\u5927\u30FB\u79FB\u52D5\u3002\u9078\u624B\u3092\u30BF\u30C3\u30D7\u3067\u8FFD\u3044\u304B\u3051\u3001\u30C0\u30D6\u30EB\u30BF\u30C3\u30D7\u3067\u305D\u306E\u5834\u6240\u3078\u3002":"\u30C9\u30E9\u30C3\u30B0\u3067\u56DE\u8EE2\u3001\u30DB\u30A4\u30FC\u30EB\u3067\u62E1\u5927\u3001\u53F3\u30C9\u30E9\u30C3\u30B0\u3067\u79FB\u52D5\u3002\u9078\u624B\u3092\u62BC\u3059\u3068\u8FFD\u3044\u304B\u3051\u3001\u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF\u3067\u305D\u306E\u5834\u6240\u3078\u5BC4\u308A\u307E\u3059\u3002",k?4200:5200)):(W="watch",Re(null),O=null,$={t0:performance.now(),fromP:a.position.clone(),fromT:E.target.clone(),fromFov:a.fov}))}function Re(L){X=L,Ee.setFollow(L?rv[L]??"\u89B3\u5BA2":null,()=>Re(null))}function V(){let L=ro(30,P),k=new T(.4,.5,3.2),Q=118*Math.PI/180,he=38*Math.PI/180,oe=32*L.distMul,Z=new T(k.x+Math.sin(Q)*Math.cos(he)*oe,k.y+Math.sin(he)*oe,k.z+Math.cos(Q)*Math.cos(he)*oe);Re(null),O={t0:performance.now(),dur:1100,fromT:E.target.clone(),toT:k,fromP:a.position.clone(),toP:Z}}let ne=new La,de=new ce,ye=null,be=null;n.addEventListener("pointerdown",L=>{ye={x:L.clientX,y:L.clientY,t:performance.now()}}),n.addEventListener("pointerup",L=>{if(!ye||W!=="explore")return;let k=Math.hypot(L.clientX-ye.x,L.clientY-ye.y),Q=performance.now();if(k>7||Q-ye.t>350)return;let he=n.getBoundingClientRect();de.set((L.clientX-he.left)/he.width*2-1,-((L.clientY-he.top)/he.height)*2+1),ne.setFromCamera(de,a);let oe=be&&Q-be.t<380&&Math.hypot(L.clientX-be.x,L.clientY-be.y)<30;if(be=oe?null:{x:L.clientX,y:L.clientY,t:Q},oe){let $e=ne.intersectObjects([h.group,r.hoop.group],!0)[0]?.point??null;if(!$e){let En=new T;ne.ray.intersectPlane(new An(new T(0,1,0),0),En)&&($e=En)}if(!$e)return;Re(null);let ke=$e.clone();ke.y=Math.max(.3,ke.y);let pt=a.position.clone().sub(E.target),Rt=We(pt.length(),2.4,7),Nt=ke.clone().add(pt.setLength(Rt));O={t0:Q,dur:700,fromT:E.target.clone(),toT:ke,fromP:a.position.clone(),toP:Nt};return}let me=ne.intersectObject(h.group,!0)[0]?.object??null;for(;me&&!me.userData.member;)me=me.parent;let Ne=me?.userData.member;Ne&&Re(X===Ne?null:Ne)});let De=new T;function _t(L){if(O){let oe=We((performance.now()-O.t0)/O.dur,0,1),Z=oe*oe*(3-2*oe);E.target.lerpVectors(O.fromT,O.toT,Z),a.position.lerpVectors(O.fromP,O.toP,Z),oe>=1&&(O=null)}if(X){let oe=h.byName.get(X);oe&&(De.copy(oe.pose.waist),De.y+=.3*oe.actor.scale,De.sub(E.target).multiplyScalar(Math.min(1,L/90)),E.target.add(De),a.position.add(De))}let k=ro(34,P).fov;Math.abs(a.fov-k)>.001&&(a.fov=k,a.updateProjectionMatrix()),E.update(),E.target.x=We(E.target.x,-15,15),E.target.z=We(E.target.z,-10,16),E.target.y=We(E.target.y,.2,7),a.position.y<.18&&(a.position.y=.18);let Q=ro(30,P).bandMul;De.copy(E.target).project(a),o.focusY=We(De.y*.5+.5,.2,.8);let he=a.position.distanceTo(E.target);o.focusHalf=(.12+.06*ve(3,25,he))*Q,o.focusSoft=.3*Math.max(Q,.5),o.blur=H?1:0,o.fade=0,o.flash=0}let Ie={tx:.5,ty:1,tz:3.6,az:112,el:30,dist:22,fov:30,follow:"",manual:e.has("free")};function tt(L){let k=new T(Ie.tx,Ie.ty,Ie.tz);if(Ie.follow){let oe=h.byName.get(Ie.follow);if(oe){let Z=oe.actor.rootAt(L);k.set(Z[0],1,Z[1])}}let Q=Ie.az*(Math.PI/180),he=Ie.el*(Math.PI/180);a.fov!==Ie.fov&&(a.fov=Ie.fov,a.updateProjectionMatrix()),a.position.set(k.x+Math.sin(Q)*Math.cos(he)*Ie.dist,k.y+Math.sin(he)*Ie.dist,k.z+Math.cos(Q)*Math.cos(he)*Ie.dist),a.lookAt(k)}let et=L=>f.storyAt(L)+d,ae=performance.now(),ue=l?((L,k)=>new Cl(Pm(l,f,d),{load:kd,startReal:Im(k),firstSound:Ji.firstSound,gain:Ji.gain,duck:{from:L,to:k,level:Ji.duck}}))(f.realAt(l.marks.slam-d),f.realAt(l.marks.resume-d)):null;function xe(L){let k=et(L);if(r.update(L),h.update(k),l){l.ball.positionAt(k,x.position),l.ball.quaternionAt(k,x.quaternion);let[Q,he]=l.boardShake(k);r.hoop.setMotion(Q,he,l.rimBend(k)),r.scoreBoard.setFlip(l.scoreFlip(k)),v?.update(k),p.sample(k,r.hoop.nodes),r.hoop.updateNet()}return k}function Ue(L){let k=xe(L),Q=performance.now(),he=Q-ae;if(ae=Q,!w||Ie.manual)tt(k),o.fade=0,o.flash=0;else if(W==="explore")_t(he);else{if(l.ball.positionAt(k,S),$){K.aspect=P,w.apply(L,K,o,S,P);let oe=We((Q-$.t0)/1300,0,1),Z=oe*oe*(3-2*oe);a.position.lerpVectors($.fromP,K.position,Z),De.lerpVectors($.fromT,w.target,Z),a.lookAt(De),a.fov=$.fromFov+(K.fov-$.fromFov)*Z,a.updateProjectionMatrix(),o.fade*=Z,oe>=1&&($=null)}else w.apply(L,a,o,S,P);E.target.copy(w.target),b?.update(L,u,f.realAt(l.marks.flip-d))}i.render(r.scene,a,o,L)}let Me=0,Be=0;function Pe(L){if(L>.1||B||(Me+=L,Be++,Be<90))return;let k=Me/Be;Me=0,Be=0,k>1/38&&D>.6&&(D=Math.max(.6,D-.15),I())}let qe=0,dt=performance.now(),yt=0;function G(L){qe++,L-dt>1e3&&(yt=qe*1e3/(L-dt),qe=0,dt=L)}let Ot=!1,lt=_m(()=>{Ot=B,B=!0},()=>{B=Ot,U=performance.now()},{button:!w}),Tt=l?l.events.map(L=>({real:+f.realAt(L.s-d).toFixed(2),label:L.label,weight:L.weight})):[],Ee=Sm({duration:u,events:Tt,getTime:()=>F,isPaused:()=>B,setPaused:L=>{B=L,U=performance.now()},seek:L=>{F=We(L,0,u-.001)},getMode:()=>W,setMode:L=>ge(L),getBlur:()=>H,setBlur:L=>{H=L},resetView:()=>{W==="explore"&&V()},getKit:()=>{let L=_s[(_s.indexOf(y)+1)%_s.length];return{label:Xi[y].label,color:Xi[y].color,next:Xi[L].label}},nextKit:()=>_(_s[(_s.indexOf(y)+1)%_s.length]),getSound:()=>!!ue?.enabled,setSound:L=>ue?.setEnabled(L),hasSound:!!ue,openHelp:()=>lt.show(),isModalOpen:()=>lt.isOpen()});if(w||document.getElementById("bar")?.remove(),ue&&e.has("sfx")){let L=[["bounce","\u30C9\u30EA\u30D6\u30EB"],["scuff","\u30B6\u30C3\uFF08\u64E6\u308C\uFF09"],["step","\u8DB3\u97F3"],["catch","\u53D7\u3051\u308B"],["rim","\u30EA\u30F3\u30B0\uFF08\u5916\u308C\uFF09"],["swish","\u30CD\u30C3\u30C8"],["whoosh","\u632F\u308A\u4E0B\u308D\u3057"],["slam","\u30C0\u30F3\u30AF"],["boing","\u30D3\u30E8\u30F3"],["thud","\u30C9\u30B9\u30F3"],["clap","\u30CF\u30A4\u30BF\u30C3\u30C1"],["flip","\u5F97\u70B9\u677F"],["flap","\u30CF\u30C8"],["ooh","\u304A\u304A\u30FC"]],k=document.createElement("div");k.style.cssText="position:fixed;left:12px;top:12px;z-index:40;display:flex;flex-wrap:wrap;gap:6px;max-width:360px;padding:10px;border-radius:12px;background:rgba(250,244,232,.9);font:13px system-ui,sans-serif";for(let[Q,he]of L){let oe=document.createElement("button");oe.textContent=he,oe.style.cssText="padding:6px 10px;border-radius:14px;border:1px solid #c9b79c;background:#fff;cursor:pointer",oe.addEventListener("click",async()=>{ue.enabled||ue.setEnabled(!0),await ue.ready,ue.play({real:0,name:Q,gain:1,rate:1,wet:.15})}),k.appendChild(oe)}document.body.appendChild(k)}w&&P<.9&&setTimeout(()=>Ee.toast("\u6A2A\u5411\u304D\u306B\u3059\u308B\u3068\u3001\u6A21\u578B\u3092\u5927\u304D\u304F\u898B\u3089\u308C\u307E\u3059\u3002",4e3),1600);let Dt=!1;function Ye(L){if(Dt){U=L,requestAnimationFrame(Ye);return}let k=(L-U)/1e3,Q=Math.min(.1,k);U=L,Pe(k),B||(F+=Q,F>u&&(F-=u)),Ue(F),ue&&l&&ue.update({time:F,playing:!B,fade:o.fade,camera:a}),Ee.update(),G(L),requestAnimationFrame(Ye)}await zr(.8,"\u5149\u3068\u5F71\u3092\u6E96\u5099\u3057\u3066\u3044\u307E\u3059",.99,1600);try{await i.renderer.compileAsync(r.scene,a)}catch{}Ue(F),await zr(1,"\u3067\u304D\u3042\u304C\u308A"),Od.push([Vd,0]);let Ze=performance.now()-s;requestAnimationFrame(Ye);let C=document.getElementById("loading");C&&(C.style.opacity="0",setTimeout(()=>C.remove(),900)),ue&&Bd&&setTimeout(()=>{kd().catch(()=>{})},3e3);function A(L,k=4,Q=1){let he=n.width,oe=n.height,Z=Math.round(he*Q),me=Math.round(oe*Q),Ne=Math.ceil(L.length/k),fe=document.createElement("canvas");fe.width=Z*k,fe.height=me*Ne;let $e=fe.getContext("2d");L.forEach((pt,Rt)=>{Ue(pt),$e.drawImage(n,(he-Z)/2,(oe-me)/2,Z,me,Rt%k*Z,Math.floor(Rt/k)*me,Z,me),$e.fillStyle="rgba(0,0,0,0.6)",$e.fillRect(Rt%k*Z,Math.floor(Rt/k)*me,64,20),$e.fillStyle="#fff",$e.font="14px monospace",$e.fillText(pt.toFixed(2),Rt%k*Z+4,Math.floor(Rt/k)*me+15)});let ke=document.getElementById("strip");return ke||(ke=document.createElement("img"),ke.id="strip",ke.style.cssText="position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#222;z-index:50",ke.onclick=()=>ke.remove(),document.body.appendChild(ke)),ke.src=fe.toDataURL("image/jpeg",.9),`${L.length} frames`}function J(){if(!l)return"no show";let L=h.members.filter(oe=>!oe.actor.name.startsWith("crowd")),k=[];for(let oe=l.storyStart;oe<l.storyEnd;oe+=.05)for(let Z=0;Z<L.length;Z++)for(let me=Z+1;me<L.length;me++){let Ne=L[Z].actor.rootAt(oe),fe=L[me].actor.rootAt(oe),$e=Math.hypot(Ne[0]-fe[0],Ne[1]-fe[1]);$e<.55&&k.push(oe.toFixed(2)+" "+L[Z].actor.name+"-"+L[me].actor.name+" "+$e.toFixed(2))}let Q=[];for(let oe=l.storyStart;oe<l.storyEnd;oe+=.02){let Z=l.ball.ownerAt(oe);if(!Z)continue;let me=h.byName.get(Z);me.actor.solve(oe,me.pose);let Ne=me.actor.frame(oe);for(let fe of[0,1]){let $e={w:0,wrist:new T,palm:new T,fingers:new T,pole:new T};if(l.ball.handTarget(Z,fe,oe,Ne,$e)<.95)continue;let pt=me.pose.wrist[fe].distanceTo($e.wrist);pt>.04&&Q.push(oe.toFixed(2)+" "+Z+(fe?" R ":" L ")+pt.toFixed(2))}}let he=[];for(let oe of L){let Z=0,me=0,Ne=!1;for(let fe=l.storyStart;fe<l.storyEnd;fe+=.02){let $e=oe.actor.path.eval(fe-.03,[0,0,0,0]),ke=oe.actor.path.eval(fe+.03,[0,0,0,0]),pt=Math.hypot(ke[2]-$e[2],ke[3]-$e[3])/.06;pt>9?(Ne=!0,pt>Z&&(Z=pt,me=fe)):Ne&&(he.push(oe.actor.name+" "+me.toFixed(2)+" "+Z.toFixed(1)),Ne=!1,Z=0)}}return{close:k.slice(0,60),closeCount:k.length,gaps:Q.slice(0,40),gapCount:Q.length,accel:he}}let pe=()=>{let L=l.marks,k=he=>f.realAt(he-d),Q=k(L.slam)+.035;return{start:k(L.hesi)-.6,freeze:Q,hold:9,holdIn:.5,holdOut:.6,end:k(L.five)+1,slam:k(L.slam)}};function le(L,k){let Q=k.freeze-k.start;if(L<Q)return{real:k.start+L,orbit:-1};if(L<Q+k.hold){let he=(L-Q-k.holdIn)/(k.hold-k.holdIn-k.holdOut);return{real:k.freeze,orbit:We(he,0,1)}}return{real:k.freeze+(L-Q-k.hold),orbit:-1}}let Se=L=>L.freeze-L.start+L.hold+(L.end-L.freeze),_e={pos:new T,target:new T,fov:30};function ie(L){let k=_e.target,Q=_e.pos,he=Q.distanceTo(k),oe=Math.atan2(Q.x-k.x,Q.z-k.z),Z=Math.asin((Q.y-k.y)/he),me=Te(L),Ne=oe-me*Math.PI*2,fe=En=>Math.pow(Math.max(0,-Math.cos(En)),2),$e=Math.max(0,(fe(Ne)-fe(oe))/(1-fe(oe))),ke=he+(2.1-he)*$e,pt=Math.sin(Math.PI*me)*.14*(1-$e),Rt=Z+pt-$e*(.3+Z),Nt=De.copy(k);return Nt.y+=$e*.22,a.position.set(Nt.x+Math.sin(Ne)*Math.cos(Rt)*ke,Nt.y+Math.sin(Rt)*ke,Nt.z+Math.cos(Ne)*Math.cos(Rt)*ke),a.lookAt(Nt),a.fov=_e.fov+10*$e,a.updateProjectionMatrix(),a.updateMatrixWorld(),Nt}let se=[[0,0],[.45,.64],[.66,.7],[1,1]];function Te(L){let k=se,Q=k.length,he=k.map(($e,ke)=>{if(ke===0||ke===Q-1)return 0;let pt=(k[ke][1]-k[ke-1][1])/(k[ke][0]-k[ke-1][0]),Rt=(k[ke+1][1]-k[ke][1])/(k[ke+1][0]-k[ke][0]);return pt*Rt<=0?0:2*pt*Rt/(pt+Rt)}),oe=0;for(;oe<Q-2&&L>k[oe+1][0];)oe++;let Z=k[oe+1][0]-k[oe][0],me=We((L-k[oe][0])/Z,0,1),Ne=me*me,fe=Ne*me;return(2*fe-3*Ne+1)*k[oe][1]+(fe-2*Ne+me)*Z*he[oe]+(-2*fe+3*Ne)*k[oe+1][1]+(fe-Ne)*Z*he[oe+1]}function N(L,k){let{real:Q,orbit:he}=le(L,k);if(xe(Q),l.ball.positionAt(et(Q),S),w.apply(Q,a,o,S,P),he>=0){_e.pos.copy(a.position),_e.target.copy(w.target),_e.fov=a.fov;let Ne=ie(he);re.copy(Ne).project(a),o.focusY=We(re.y*.5+.5,.3,.7)}let oe=k.freeze-k.start,Z=L<oe?k.start+L-k.slam:k.freeze-k.slam+(L-oe);o.flash=Z>0?.24*Math.exp(-Z*9):0;let me=Se(k);o.fade=Math.max(1-ve(0,.5,L),ve(me-.9,me,L)),i.render(r.scene,a,o,Q)}let re=new T;async function te(L={}){if(!l||!w)throw new Error("\u9451\u8CDE\u7528\u306E\u53F0\u672C\u304C\u3042\u308A\u307E\u305B\u3093");let k=L.fps??60,Q=L.width??1920,he=L.height??1080,oe=L.server??"http://127.0.0.1:5180",Z=pe(),me=Se(Z);Dt=!0;let Ne=P;P=Q/he,a.aspect=P,a.updateProjectionMatrix(),i.setSize(Q,he,1);try{if(L.test){let ke=document.createElement("canvas"),pt=Math.round(Q/2),Rt=Math.round(he/2),Nt=2;ke.width=pt*Nt,ke.height=Rt*Math.ceil(L.test.length/Nt);let En=ke.getContext("2d");L.test.forEach((Jn,qn)=>{N(Jn,Z),En.drawImage(n,qn%Nt*pt,Math.floor(qn/Nt)*Rt,pt,Rt),En.fillStyle="rgba(0,0,0,0.6)",En.fillRect(qn%Nt*pt,Math.floor(qn/Nt)*Rt,70,22),En.fillStyle="#fff",En.font="15px monospace",En.fillText(Jn.toFixed(2),qn%Nt*pt+5,Math.floor(qn/Nt)*Rt+16)});let ri=document.getElementById("strip");ri||(ri=document.createElement("img"),ri.id="strip",ri.style.cssText="position:fixed;left:0;top:0;width:100vw;z-index:99;background:#000",document.body.appendChild(ri)),ri.src=ke.toDataURL("image/jpeg",.85);let co=await new Promise(Jn=>ke.toBlob(qn=>Jn(qn),"image/jpeg",.9));return await fetch(`${oe}/test`,{method:"POST",body:co}).catch(()=>{}),{len:me,plan:Z}}let fe=Math.ceil(me*k);L.audioOnly||await fetch(`${oe}/start`,{method:"POST"});for(let ke=0;!L.audioOnly&&ke<fe;ke++){N(ke/k,Z);let pt=await new Promise(Rt=>n.toBlob(Nt=>Rt(Nt),"image/jpeg",L.quality??.95));await fetch(`${oe}/frame/${ke}`,{method:"POST",body:pt})}if(ue){let ke=Z.freeze-Z.start,pt=[{v0:0,r0:Z.start,r1:Z.freeze},{v0:ke+Z.hold,r0:Z.freeze,r1:Z.end}],Rt=ri=>(K.aspect=P,w.apply(ri,K,{...o},S,P),K),Nt=ke+Z.hold+(f.realAt(l.marks.resume-d)-Z.freeze),En=await ue.renderClip(pt,me,Rt,{end:Nt,len:3.2});await fetch(`${oe}/audio`,{method:"POST",body:En})}let $e=await fetch(`${oe}/done?fps=${k}&name=${encodeURIComponent(L.name??"summer-3on3-intro")}`,{method:"POST"});return{len:me,frames:fe,file:await $e.text()}}finally{P=Ne,Dt=!1,I()}}window.__demo={check:J,fps:()=>yt,bootMs:()=>Math.round(M),bootPhases:()=>({phases:Od,readyMs:Math.round(Ze)}),events:()=>Tt,duration:()=>u,bench(L=30){let k=i.renderer.getContext(),Q=new Uint8Array(4),he=performance.now();for(let Z=0;Z<L;Z++)Ue(Z/L*u),k.readPixels(0,0,1,1,k.RGBA,k.UNSIGNED_BYTE,Q);return{msPerFrame:+((performance.now()-he)/L).toFixed(2),size:[n.width,n.height]}},seek(L){F=L},seekStory(L){F=f.realAt(L-d)},story(){return et(F)},pause(){B=!0},play(){B=!1},mode:()=>W,setMode:ge,setFollow:Re,resetView:V,kit:()=>y,setKit:L=>_(L,!1),sfxEvents:()=>ue?.eventList.map(L=>[+L.real.toFixed(2),L.name,+L.gain.toFixed(2),+L.rate.toFixed(2)]),sfxPlay:L=>ue?.play({real:0,name:L,gain:1,rate:1,wet:.15}),sfxStats:()=>ue?.stats(),sfxEngine:ue,strip:A,recordClip:te,clearStrip(){document.getElementById("strip")?.remove()},post:o,cam:Ie,camera:a,controls:E,world:r,cast:h,show:l,warp:f,pipeline:i,get time(){return F}}}av();})();
