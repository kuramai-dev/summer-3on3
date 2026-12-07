"use strict";(()=>{var ds={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mu=0,dh=1,Su=2;var Us=1,Eu=2,Sr=3,fs=0,fn=1,pn=2,Ds=0,Er=1,uh=2,fh=3,ph=4,Tu=5;var Ls=100,wu=101,Au=102,Ru=103,Pu=104,Cu=200,Iu=201,Uu=202,Du=203,mh=204,gh=205,Lu=206,Fu=207,Nu=208,Hu=209,Bu=210,ku=211,Ou=212,Vu=213,zu=214,No=0,Ho=1,Bo=2,or=3,ko=4,Oo=5,Vo=6,zo=7,xh=0,Gu=1,Wu=2,Si=0,bh=1,yh=2,_h=3,vh=4,Mh=5,Sh=6,Eh=7;var Th=300,Fs=301,Tr=302,mc=303,gc=304,cr=1e3,_i=1001,Go=1002,cn=1003,Xu=1004;var Na=1005;var ln=1006,xc=1007;var Vi=1008;var Hn=1009,wh=1010,Ah=1011,wr=1012,bc=1013,$n=1014,ni=1015,Yn=1016,yc=1017,_c=1018,Ns=1020,Rh=35902,Ph=35899,Ch=1021,Ih=1022,fi=1023,ki=1026,zi=1027,vc=1028,Mc=1029,ps=1030,Sc=1031;var Ec=1033,Ha=33776,Ba=33777,ka=33778,Oa=33779,Tc=35840,wc=35841,Ac=35842,Rc=35843,Pc=36196,Cc=37492,Ic=37496,Uc=37488,Dc=37489,Va=37490,Lc=37491,Fc=37808,Nc=37809,Hc=37810,Bc=37811,kc=37812,Oc=37813,Vc=37814,zc=37815,Gc=37816,Wc=37817,Xc=37818,$c=37819,Yc=37820,Qc=37821,Jc=36492,qc=36494,Zc=36495,jc=36283,Kc=36284,za=36285,el=36286;var na=2300,Wo=2301,Lo=2302,eh=2303,th=2400,nh=2401,ih=2402;var $u=3200;var tl=0,Yu=1,Gi="",Rn="srgb",ia="srgb-linear",sa="linear",Pt="srgb";var Fo=7680;var Qu=519,Ju=512,qu=513,Zu=514,Uh=515,ju=516,Ku=517,Dh=518,Lh=519,ef=35044;var Fh="300 es",ei=2e3,lr=2001;function Rm(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Pm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ra(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tf(){let s=ra("canvas");return s.style.display="block",s}var zd={},hr=null;function Nh(...s){let e="THREE."+s.shift();hr?hr("log",e,...s):console.log(e,...s)}function nf(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Qe(...s){s=nf(s);let e="THREE."+s.shift();if(hr)hr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function tt(...s){s=nf(s);let e="THREE."+s.shift();if(hr)hr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Zr(...s){let e=s.join(" ");e in zd||(zd[e]=!0,Qe(...s))}function sf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rf={[No]:No,[Bo]:Vo,[ko]:ko,[or]:Oo,[Ho]:Ho,[Vo]:Bo,[zo]:zo,[Oo]:or},di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gd=1234567,jr=Math.PI/180,dr=180/Math.PI;function Hs(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[s&255]+yn[s>>8&255]+yn[s>>16&255]+yn[s>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ut(s,e,t){return Math.max(e,Math.min(t,s))}function Hh(s,e){return(s%e+e)%e}function Cm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Im(s,e,t){return s!==e?(t-s)/(e-s):0}function Kr(s,e,t){return(1-t)*s+t*e}function Um(s,e,t,n){return Kr(s,e,1-Math.exp(-t*n))}function Dm(s,e=1){return e-Math.abs(Hh(s,e*2)-e)}function Lm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Fm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Nm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Hm(s,e){return s+Math.random()*(e-s)}function Bm(s){return s*(.5-Math.random())}function km(s){s!==void 0&&(Gd=s);let e=Gd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Om(s){return s*jr}function Vm(s){return s*dr}function zm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Gm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Bh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Wm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*d,o*l);break;case"YXY":s.set(c*d,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*d,o*h,o*l);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function kh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(s,e){if(e.constructor===Float32Array)return s;let t=kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function of(s,e){if(e.constructor===Float32Array)return s;let t=kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var nl={DEG2RAD:jr,RAD2DEG:dr,generateUUID:Hs,clamp:ut,euclideanModulo:Hh,mapLinear:Cm,inverseLerp:Im,lerp:Kr,damp:Um,pingpong:Dm,smoothstep:Lm,smootherstep:Fm,randInt:Nm,randFloat:Hm,randFloatSpread:Bm,seededRandom:km,degToRad:Om,radToDeg:Vm,isPowerOfTwo:zm,ceilPowerOfTwo:Gm,floorPowerOfTwo:Bh,setQuaternionFromProperEuler:Wm,normalize:of,denormalize:af},le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||c!==f||l!==d||h!==m){let g=c*f+l*d+h*m+u*x;g<0&&(f=-f,d=-d,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let y=Math.acos(g),_=Math.sin(y);p=Math.sin(p*y)/_,o=Math.sin(o*y)/_,c=c*p+f*o,l=l*p+d*o,h=h*p+m*o,u=u*p+x*o}else{c=c*p+f*o,l=l*p+d*o,h=h*p+m*o,u=u*p+x*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-o*d,e[t+2]=l*m+h*d+o*f-c*u,e[t+3]=h*m-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Il.copy(this).projectOnVector(e),this.sub(Il)}reflect(e){return this.sub(Il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Il=new E,Wd=new vt,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],y=i[1],_=i[4],v=i[7],T=i[2],S=i[5],b=i[8];return r[0]=a*x+o*y+c*T,r[3]=a*g+o*_+c*S,r[6]=a*p+o*v+c*b,r[1]=l*x+h*y+u*T,r[4]=l*g+h*_+u*S,r[7]=l*p+h*v+u*b,r[2]=f*x+d*y+m*T,r[5]=f*g+d*_+m*S,r[8]=f*p+d*v+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ul.makeScale(e,t)),this}rotate(e){return Zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ul.makeRotation(-e)),this}translate(e,t){return Zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new st,Xd=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xm(){let s={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pt&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pt&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?sa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ia]:{primaries:e,whitePoint:n,transfer:sa,toXYZ:Xd,fromXYZ:$d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:Xd,fromXYZ:$d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),s}var _t=Xm();function Bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ar(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var $s,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=ra("canvas")),$s.width=e.width,$s.height=e.height;let i=$s.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$m=0,ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Dl(i[a].image)):r.push(Dl(i[a]))}else r=Dl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var Ym=0,Ll=new E,In=class s extends di{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=_i,i=_i,r=ln,a=Vi,o=fi,c=Hn,l=s.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Hs(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Th;In.DEFAULT_ANISOTROPY=1;var Ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(d+1)/2,T=(p+1)/2,S=(h+f)/4,b=(u+x)/4,M=(m+g)/4;return _>v&&_>T?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=b/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=S/i,r=M/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=b/r,i=M/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$o=class extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new In({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends $o{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,c,l,h,u,f,d,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,f,d,m,x,g)}set(e,t,n,i,r,a,o,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),a=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*c,d=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qm,e,Jm)}lookAt(e,t,n){let i=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Zi.crossVectors(n,zn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Zi.crossVectors(n,zn)),Zi.normalize(),ho.crossVectors(zn,Zi),i[0]=Zi.x,i[4]=ho.x,i[8]=zn.x,i[1]=Zi.y,i[5]=ho.y,i[9]=zn.y,i[2]=Zi.z,i[6]=ho.z,i[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],_=n[7],v=n[11],T=n[15],S=i[0],b=i[4],M=i[8],U=i[12],P=i[1],L=i[5],N=i[9],I=i[13],C=i[2],F=i[6],G=i[10],R=i[14],Z=i[3],z=i[7],q=i[11],ee=i[15];return r[0]=a*S+o*P+c*C+l*Z,r[4]=a*b+o*L+c*F+l*z,r[8]=a*M+o*N+c*G+l*q,r[12]=a*U+o*I+c*R+l*ee,r[1]=h*S+u*P+f*C+d*Z,r[5]=h*b+u*L+f*F+d*z,r[9]=h*M+u*N+f*G+d*q,r[13]=h*U+u*I+f*R+d*ee,r[2]=m*S+x*P+g*C+p*Z,r[6]=m*b+x*L+g*F+p*z,r[10]=m*M+x*N+g*G+p*q,r[14]=m*U+x*I+g*R+p*ee,r[3]=y*S+_*P+v*C+T*Z,r[7]=y*b+_*L+v*F+T*z,r[11]=y*M+_*N+v*G+T*q,r[15]=y*U+_*I+v*R+T*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15],y=c*d-l*f,_=o*d-l*u,v=o*f-c*u,T=a*d-l*h,S=a*f-c*h,b=a*u-o*h;return t*(x*y-g*_+p*v)-n*(m*y-g*T+p*S)+i*(m*_-x*T+p*b)-r*(m*v-x*S+g*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+i*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=t*o-n*a,_=t*c-i*a,v=t*l-r*a,T=n*c-i*o,S=n*l-r*o,b=i*l-r*c,M=h*x-u*m,U=h*g-f*m,P=h*p-d*m,L=u*g-f*x,N=u*p-d*x,I=f*p-d*g,C=y*I-_*N+v*L+T*P-S*U+b*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/C;return e[0]=(o*I-c*N+l*L)*F,e[1]=(i*N-n*I-r*L)*F,e[2]=(x*b-g*S+p*T)*F,e[3]=(f*S-u*b-d*T)*F,e[4]=(c*P-a*I-l*U)*F,e[5]=(t*I-i*P+r*U)*F,e[6]=(g*v-m*b-p*_)*F,e[7]=(h*b-f*v+d*_)*F,e[8]=(a*N-o*P+l*M)*F,e[9]=(n*P-t*N-r*M)*F,e[10]=(m*S-x*v+p*y)*F,e[11]=(u*v-h*S-d*y)*F,e[12]=(o*U-a*L-c*M)*F,e[13]=(t*L-n*U+i*M)*F,e[14]=(x*_-m*T-g*y)*F,e[15]=(h*T-u*_+f*y)*F,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,x=a*h,g=a*u,p=o*u,y=c*l,_=c*h,v=c*u,T=n.x,S=n.y,b=n.z;return i[0]=(1-(x+p))*T,i[1]=(d+v)*T,i[2]=(m-_)*T,i[3]=0,i[4]=(d-v)*S,i[5]=(1-(f+p))*S,i[6]=(g+y)*S,i[7]=0,i[8]=(m+_)*b,i[9]=(g-y)*b,i[10]=(1-(f+x))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ys.set(i[0],i[1],i[2]).length(),o=Ys.set(i[4],i[5],i[6]).length(),c=Ys.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ci.copy(this);let l=1/a,h=1/o,u=1/c;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,t.setFromRotationMatrix(ci),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=ei,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===ei)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===lr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ei,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===ei)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===lr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ys=new E,ci=new lt,Qm=new E(0,0,0),Jm=new E(1,1,1),Zi=new E,ho=new E,zn=new E,Yd=new lt,Qd=new vt,Mn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qd.setFromEuler(this),this.setFromQuaternion(Qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qm=0,Jd=new E,Qs=new vt,Di=new lt,uo=new E,Wr=new E,Zm=new E,jm=new vt,qd=new E(1,0,0),Zd=new E(0,1,0),jd=new E(0,0,1),Kd={type:"added"},Km={type:"removed"},Js={type:"childadded",child:null},Fl={type:"childremoved",child:null},Sn=class s extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new E,t=new Mn,n=new vt,i=new E(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lt},normalMatrix:{value:new st}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(qd,e)}rotateY(e){return this.rotateOnAxis(Zd,e)}rotateZ(e){return this.rotateOnAxis(jd,e)}translateOnAxis(e,t){return Jd.copy(e).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qd,e)}translateY(e){return this.translateOnAxis(Zd,e)}translateZ(e){return this.translateOnAxis(jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?uo.copy(e):uo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Wr,uo,this.up):Di.lookAt(uo,Wr,this.up),this.quaternion.setFromRotationMatrix(Di),i&&(Di.extractRotation(i.matrixWorld),Qs.setFromRotationMatrix(Di),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kd),Js.child=e,this.dispatchEvent(Js),Js.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Km),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kd),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Zm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Sn.DEFAULT_UP=new E(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gt=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},e0={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Nl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=_t.workingColorSpace){if(e=Hh(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Nl(a,r,e+1/3),this.g=Nl(a,r,e),this.b=Nl(a,r,e-1/3)}return _t.colorSpaceToWorking(this,i),this}setStyle(e,t=Rn){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){let n=cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return _t.workingToColorSpace(_n.copy(this),e),Math.round(ut(_n.r*255,0,255))*65536+Math.round(ut(_n.g*255,0,255))*256+Math.round(ut(_n.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(_n.copy(this),t);let n=_n.r,i=_n.g,r=_n.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Rn){_t.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,i=_n.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(fo);let n=Kr(ji.h,fo.h,t),i=Kr(ji.s,fo.s,t),r=Kr(ji.l,fo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new nt;nt.NAMES=cf;var oa=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new nt(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},As=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new E,Li=new E,Hl=new E,Fi=new E,qs=new E,Zs=new E,eu=new E,Bl=new E,kl=new E,Ol=new E,Vl=new Ot,zl=new Ot,Gl=new Ot,ns=class s{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),li.subVectors(e,t),i.cross(li);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){li.subVectors(i,t),Li.subVectors(n,t),Hl.subVectors(e,t);let a=li.dot(li),o=li.dot(Li),c=li.dot(Hl),l=Li.dot(Li),h=Li.dot(Hl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(a,Fi.y),c.addScaledVector(o,Fi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Vl.setScalar(0),zl.setScalar(0),Gl.setScalar(0),Vl.fromBufferAttribute(e,t),zl.fromBufferAttribute(e,n),Gl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Vl,r.x),a.addScaledVector(zl,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(e,t,n,i){return li.subVectors(n,t),Li.subVectors(e,t),li.cross(Li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),li.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;qs.subVectors(i,n),Zs.subVectors(r,n),Bl.subVectors(e,n);let c=qs.dot(Bl),l=Zs.dot(Bl);if(c<=0&&l<=0)return t.copy(n);kl.subVectors(e,i);let h=qs.dot(kl),u=Zs.dot(kl);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(qs,a);Ol.subVectors(e,r);let d=qs.dot(Ol),m=Zs.dot(Ol);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Zs,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return eu.subVectors(r,i),o=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(eu,o);let p=1/(g+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(qs,a).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mi=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),mo.subVectors(this.max,Xr),js.subVectors(e.a,Xr),Ks.subVectors(e.b,Xr),er.subVectors(e.c,Xr),Ki.subVectors(Ks,js),es.subVectors(er,Ks),Ss.subVectors(js,er);let t=[0,-Ki.z,Ki.y,0,-es.z,es.y,0,-Ss.z,Ss.y,Ki.z,0,-Ki.x,es.z,0,-es.x,Ss.z,0,-Ss.x,-Ki.y,Ki.x,0,-es.y,es.x,0,-Ss.y,Ss.x,0];return!Wl(t,js,Ks,er,mo)||(t=[1,0,0,0,1,0,0,0,1],!Wl(t,js,Ks,er,mo))?!1:(go.crossVectors(Ki,es),t=[go.x,go.y,go.z],Wl(t,js,Ks,er,mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new E,new E,new E,new E,new E,new E,new E,new E],hi=new E,po=new Mi,js=new E,Ks=new E,er=new E,Ki=new E,es=new E,Ss=new E,Xr=new E,mo=new E,go=new E,Es=new E;function Wl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Es.fromArray(s,r);let o=i.x*Math.abs(Es.x)+i.y*Math.abs(Es.y)+i.z*Math.abs(Es.z),c=e.dot(Es),l=t.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Jt=new E,xo=new le,t0=0,Cn=class extends di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ef,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?kh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):af(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.array)}};var ca=class extends Cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends Cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},n0=new Mi,$r=new E,Xl=new E,is=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):n0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector($r,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(Xl)),this.expandByPoint($r.copy(e.center).sub(Xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},i0=0,Kn=new lt,$l=new Sn,tr=new E,Gn=new Mi,Yr=new Mi,on=new E,Xt=class s extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rm(e)?la:ca)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(Gn.min,Yr.min),Gn.expandByPoint(on),on.addVectors(Gn.max,Yr.max),Gn.expandByPoint(on)):(Gn.expandByPoint(Yr.min),Gn.expandByPoint(Yr.max))}Gn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)on.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(on));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)on.fromBufferAttribute(o,l),c&&(tr.fromBufferAttribute(e,l),on.add(tr)),i=Math.max(i,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new E,c[U]=new E;let h=new E,u=new E,f=new E,d=new le,m=new le,x=new le,g=new E,p=new E;function y(U,P,L){l[U]=l[P]=l[L]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,U),m.fromBufferAttribute(r,P),x.fromBufferAttribute(r,L),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let N=1/(m.x*x.y-x.x*m.y);isFinite(N)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(N),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(N),o[U].add(g),o[P].add(g),o[L].add(g),c[U].add(p),c[P].add(p),c[L].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let U=0,P=_.length;U<P;++U){let L=_[U],N=L.start,I=L.count;for(let C=N,F=N+I;C<F;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let v=new E,T=new E,S=new E,b=new E;function M(U){S.fromBufferAttribute(i,U),b.copy(S);let P=o[U];v.copy(P),v.sub(S.multiplyScalar(S.dot(P))).normalize(),T.crossVectors(b,P);let N=T.dot(c[U])<0?-1:1;a.setXYZW(U,v.x,v.y,v.z,N)}for(let U=0,P=n.count;U<P;++U)l[U]&&M(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new E,r=new E,a=new E,o=new E,c=new E,l=new E,h=new E,u=new E;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Cn(f,h,u)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yl=new E,s0=new E,r0=new st,Pn=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Yl.subVectors(n,t).cross(s0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Yl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||r0.getNormalMatrix(e),i=this.coplanarPoint(Yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},a0=0,ss=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Er,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new E,Ql=new E,bo=new E,yo=new E,Rs=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ql.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),yo.copy(this.origin).sub(Ql);let r=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=yo.dot(this.direction),c=-yo.dot(bo),l=yo.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ql).addScaledVector(bo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),i=Hi.dot(Hi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,p=n.x-a.x,y=n.y-a.y,_=n.z-a.z,v=Math.abs(c),T=Math.abs(l),S=Math.abs(h),b,M,U,P,L,N,I,C,F,G,R,Z;if(v>=T&&v>=S?(U=c,N=u,F=m,Z=p,c>=0?(b=l,M=h,P=f,L=d,I=x,C=g,G=y,R=_):(b=h,M=l,P=d,L=f,I=g,C=x,G=_,R=y)):T>=S?(U=l,N=f,F=x,Z=y,l>=0?(b=h,M=c,P=d,L=u,I=g,C=m,G=_,R=p):(b=c,M=h,P=u,L=d,I=m,C=g,G=p,R=_)):(U=h,N=d,F=g,Z=_,h>=0?(b=c,M=l,P=u,L=f,I=m,C=x,G=p,R=y):(b=l,M=c,P=f,L=u,I=x,C=m,G=y,R=p)),U===0)return null;let z=b/U,q=M/U,ee=1/U,be=P-z*N,Ue=L-q*N,k=I-z*F,te=C-q*F,de=G-z*Z,fe=R-q*Z,_e=de*te-fe*k,He=be*fe-Ue*de,St=k*Ue-te*be;if(i){if(_e<0||He<0||St<0)return null}else if((_e<0||He<0||St<0)&&(_e>0||He>0||St>0))return null;let Re=_e+He+St;if(Re===0)return null;let Ze=ee*(_e*N+He*F+St*Z);return(Re>0?Ze<0:Ze>0)?null:this.at(Ze/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mr=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tu=new lt,Ts=new Rs,_o=new is,nu=new E,vo=new E,Mo=new E,So=new E,Jl=new E,Eo=new E,iu=new E,To=new E,Be=class extends Sn{constructor(e=new Xt,t=new mr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Eo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Jl.fromBufferAttribute(u,e),a?Eo.addScaledVector(Jl,h):Eo.addScaledVector(Jl.sub(t),h))}t.add(Eo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(_o.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(_o,nu)===null||Ts.origin.distanceToSquared(nu)>(e.far-e.near)**2))&&(tu.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(tu),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,T=_;v<T;v+=3){let S=o.getX(v),b=o.getX(v+1),M=o.getX(v+2);i=wo(this,p,e,n,l,h,u,S,b,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=o.getX(g),_=o.getX(g+1),v=o.getX(g+2);i=wo(this,a,e,n,l,h,u,y,_,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,T=_;v<T;v+=3){let S=v,b=v+1,M=v+2;i=wo(this,p,e,n,l,h,u,S,b,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,_=g+1,v=g+2;i=wo(this,a,e,n,l,h,u,y,_,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function o0(s,e,t,n,i,r,a,o){let c;if(e.side===fn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===fs,o),c===null)return null;To.copy(o),To.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(To);return l<t.near||l>t.far?null:{distance:l,point:To.clone(),object:s}}function wo(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,vo),s.getVertexPosition(c,Mo),s.getVertexPosition(l,So);let h=o0(s,e,t,n,vo,Mo,So,iu);if(h){let u=new E;ns.getBarycoord(iu,vo,Mo,So,u),i&&(h.uv=ns.getInterpolatedAttribute(i,o,c,l,u,new le)),r&&(h.uv1=ns.getInterpolatedAttribute(r,o,c,l,u,new le)),a&&(h.normal=ns.getInterpolatedAttribute(a,o,c,l,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new E,materialIndex:0};ns.getNormal(vo,Mo,So,f.normal),h.face=f,h.barycoord=u}return h}var ha=class extends In{constructor(e=null,t=1,n=1,i,r,a,o,c,l=cn,h=cn,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends Cn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nr=new lt,su=new lt,Ao=[],ru=new Mi,c0=new lt,Qr=new Be,Jr=new is,Oi=class extends Be{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,c0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),ru.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(ru)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Jr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,nr),su.multiplyMatrices(n,nr),Qr.matrixWorld=su,Qr.raycast(e,Ao);for(let a=0,o=Ao.length;a<o;a++){let c=Ao[a];c.instanceId=r,c.object=this,t.push(c)}Ao.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ha(new Float32Array(i*this.count),i,this.count,vc,ni));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ws=new is,l0=new le(.5,.5),Ro=new E,rs=class{constructor(e=new Pn,t=new Pn,n=new Pn,i=new Pn,r=new Pn,a=new Pn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],_=r[13],v=r[14],T=r[15];if(i[0].setComponents(l-a,d-h,p-m,T-y).normalize(),i[1].setComponents(l+a,d+h,p+m,T+y).normalize(),i[2].setComponents(l+o,d+u,p+x,T+_).normalize(),i[3].setComponents(l-o,d-u,p-x,T-_).normalize(),n)i[4].setComponents(c,f,g,v).normalize(),i[5].setComponents(l-c,d-f,p-g,T-v).normalize();else if(i[4].setComponents(l-c,d-f,p-g,T-v).normalize(),t===ei)i[5].setComponents(l+c,d+f,p+g,T+v).normalize();else if(t===lr)i[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=l0.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ro.x=i.normal.x>0?e.max.x:e.min.x,Ro.y=i.normal.y>0?e.max.y:e.min.y,Ro.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},au=new lt,Qo=class s{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new rs),n[i].setFromProjectionMatrix(au,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new rs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var da=class extends In{constructor(e=[],t=Fs,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ua=class extends In{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends In{constructor(e,t,n=$n,i,r,a,o=cn,c=cn,l,h=ki,u=1){if(h!==ki&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fa=class extends ui{constructor(e,t=$n,n=Fs,i,r,a=cn,o=cn,c,l=ki){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pa=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ut=class s extends Xt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function m(x,g,p,y,_,v,T,S,b,M,U){let P=v/b,L=T/M,N=v/2,I=T/2,C=S/2,F=b+1,G=M+1,R=0,Z=0,z=new E;for(let q=0;q<G;q++){let ee=q*L-I;for(let be=0;be<F;be++){let Ue=be*P-N;z[x]=Ue*y,z[g]=ee*_,z[p]=C,l.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[p]=S>0?1:-1,h.push(z.x,z.y,z.z),u.push(be/b),u.push(1-q/M),R+=1}}for(let q=0;q<M;q++)for(let ee=0;ee<b;ee++){let be=f+ee+F*q,Ue=f+ee+F*(q+1),k=f+(ee+1)+F*(q+1),te=f+(ee+1)+F*q;c.push(be,Ue,te),c.push(Ue,k,te),Z+=6}o.addGroup(d,Z,U),d+=Z,f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ma=class s extends Xt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new E,h=new le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},jt=class s extends Xt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function y(){let v=new E,T=new E,S=0,b=(t-e)/n;for(let M=0;M<=r;M++){let U=[],P=M/r,L=P*(t-e)+e;for(let N=0;N<=i;N++){let I=N/i,C=I*c+o,F=Math.sin(C),G=Math.cos(C);T.x=L*F,T.y=-P*n+g,T.z=L*G,u.push(T.x,T.y,T.z),v.set(F,b,G).normalize(),f.push(v.x,v.y,v.z),d.push(I,1-P),U.push(m++)}x.push(U)}for(let M=0;M<i;M++)for(let U=0;U<r;U++){let P=x[U][M],L=x[U+1][M],N=x[U+1][M+1],I=x[U][M+1];(e>0||U!==0)&&(h.push(P,L,I),S+=3),(t>0||U!==r-1)&&(h.push(L,N,I),S+=3)}l.addGroup(p,S,0),p+=S}function _(v){let T=m,S=new le,b=new E,M=0,U=v===!0?e:t,P=v===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*P,0),f.push(0,P,0),d.push(.5,.5),m++;let L=m;for(let N=0;N<=i;N++){let C=N/i*c+o,F=Math.cos(C),G=Math.sin(C);b.x=U*G,b.y=g*P,b.z=U*F,u.push(b.x,b.y,b.z),f.push(0,P,0),S.x=F*.5+.5,S.y=G*.5*P+.5,d.push(S.x,S.y),m++}for(let N=0;N<i;N++){let I=T+N,C=L+N;v===!0?h.push(C,C+1,I):h.push(C+1,C,I),M+=3}l.addGroup(p,M,v===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ga=class s extends jt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jo=class s extends Xt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new E,v=new E,T=new E;for(let S=0;S<t.length;S+=3)d(t[S+0],_),d(t[S+1],v),d(t[S+2],T),c(_,v,T,y)}function c(y,_,v,T){let S=T+1,b=[];for(let M=0;M<=S;M++){b[M]=[];let U=y.clone().lerp(v,M/S),P=_.clone().lerp(v,M/S),L=S-M;for(let N=0;N<=L;N++)N===0&&M===S?b[M][N]=U:b[M][N]=U.clone().lerp(P,N/L)}for(let M=0;M<S;M++)for(let U=0;U<2*(S-M)-1;U++){let P=Math.floor(U/2);U%2===0?(f(b[M][P+1]),f(b[M+1][P]),f(b[M][P])):(f(b[M][P+1]),f(b[M+1][P+1]),f(b[M+1][P]))}}function l(y){let _=new E;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new E;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;a.push(v,1-T)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let _=a[y+0],v=a[y+2],T=a[y+4],S=Math.max(_,v,T),b=Math.min(_,v,T);S>.9&&b<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function m(){let y=new E,_=new E,v=new E,T=new E,S=new le,b=new le,M=new le;for(let U=0,P=0;U<r.length;U+=9,P+=6){y.set(r[U+0],r[U+1],r[U+2]),_.set(r[U+3],r[U+4],r[U+5]),v.set(r[U+6],r[U+7],r[U+8]),S.set(a[P+0],a[P+1]),b.set(a[P+2],a[P+3]),M.set(a[P+4],a[P+5]),T.copy(y).add(_).add(v).divideScalar(3);let L=g(T);x(S,P+0,y,L),x(b,P+2,_,L),x(M,P+4,v,L)}}function x(y,_,v,T){T<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new le:new E);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new E,i=[],r=[],a=[],o=new E,c=new lt;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new E)}r[0]=new E,a[0]=new E;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ut(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends Wn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new le){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qo=class extends xr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oh(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var ou=new E,cu=new E,ql=new Oh,Zl=new Oh,jl=new Oh,br=class extends Wn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new E){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(cu.subVectors(i[0],i[1]).add(i[0]),l=cu);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(ou.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ou),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ql.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Zl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),jl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Zl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),jl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ql.calc(c),Zl.calc(c),jl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new E().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lu(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function h0(s,e){let t=1-s;return t*t*e}function d0(s,e){return 2*(1-s)*s*e}function u0(s,e){return s*s*e}function ea(s,e,t,n){return h0(s,e)+d0(s,t)+u0(s,n)}function f0(s,e){let t=1-s;return t*t*t*e}function p0(s,e){let t=1-s;return 3*t*t*s*e}function m0(s,e){return 3*(1-s)*s*s*e}function g0(s,e){return s*s*s*e}function ta(s,e,t,n,i){return f0(s,e)+p0(s,t)+m0(s,n)+g0(s,i)}var xa=class extends Wn{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(e,i.x,r.x,a.x,o.x),ta(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends Wn{constructor(e=new E,t=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new E){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(e,i.x,r.x,a.x,o.x),ta(e,i.y,r.y,a.y,o.y),ta(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends Wn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends Wn{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Wn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ea(e,i.x,r.x,a.x),ea(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Wn{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ea(e,i.x,r.x,a.x),ea(e,i.y,r.y,a.y),ea(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(lu(o,c.x,l.x,h.x,u.x),lu(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new le().fromArray(i))}return this}},Ko=Object.freeze({__proto__:null,ArcCurve:qo,CatmullRomCurve3:br,CubicBezierCurve:xa,CubicBezierCurve3:Zo,EllipseCurve:xr,LineCurve:ba,LineCurve3:jo,QuadraticBezierCurve:ya,QuadraticBezierCurve3:_a,SplineCurve:va}),ec=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ko[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ko[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ma=class extends ec{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ba(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ya(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new xa(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new va(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new xr(e,t,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ps=class extends Ma{constructor(e){super(e),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ma().fromJSON(i))}return this}};function x0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=lf(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=M0(s,e,r,t)),s.length>80*t){o=s[0],c=s[1];let h=o,u=c;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<o&&(o=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Sa(r,a,t,o,c,l,0),a}function lf(s,e,t,n,i){let r;if(i===D0(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=hu(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=hu(a/n|0,s[a],s[a+1],r);return r&&yr(r,r.next)&&(Ta(r),r=r.next),r}function Cs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(yr(t,t.next)||Wt(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sa(s,e,t,n,i,r,a){if(!s)return;!a&&r&&A0(s,n,i,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?y0(s,n,i,r):b0(s)){e.push(c.i,s.i,l.i),Ta(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=_0(Cs(s),e),Sa(s,e,t,n,i,r,2)):a===2&&v0(s,e,t,n,i,r):Sa(Cs(s),e,t,n,i,r,1);break}}}function b0(s){let e=s.prev,t=s,n=s.next;if(Wt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,r,a),u=Math.min(o,c,l),f=Math.max(i,r,a),d=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&qr(i,o,r,c,a,l,m.x,m.y)&&Wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function y0(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Wt(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,c,l),m=Math.min(h,u,f),x=Math.max(o,c,l),g=Math.max(h,u,f),p=sh(d,m,e,t,n),y=sh(x,g,e,t,n),_=s.prevZ,v=s.nextZ;for(;_&&_.z>=p&&v&&v.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&qr(o,h,c,u,l,f,_.x,_.y)&&Wt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&qr(o,h,c,u,l,f,v.x,v.y)&&Wt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&qr(o,h,c,u,l,f,_.x,_.y)&&Wt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&qr(o,h,c,u,l,f,v.x,v.y)&&Wt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function _0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!yr(n,i)&&df(n,t,t.next,i)&&Ea(n,i)&&Ea(i,n)&&(e.push(n.i,t.i,i.i),Ta(t),Ta(t.next),t=s=i),t=t.next}while(t!==s);return Cs(t)}function v0(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&C0(a,o)){let c=uf(a,o);a=Cs(a,a.next),c=Cs(c,c.next),Sa(a,e,t,n,i,r,0),Sa(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function M0(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=lf(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(P0(l))}i.sort(S0);for(let r=0;r<i.length;r++)t=E0(i[r],t);return t}function S0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function E0(s,e){let t=T0(s,e);if(!t)return e;let n=uf(t,s);return Cs(n,n.next),Cs(t,t.next)}function T0(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(yr(s,t))return t;do{if(yr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&hf(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Ea(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&w0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function w0(s,e){return Wt(s.prev,s,e.prev)<0&&Wt(e.next,s,s.next)<0}function A0(s,e,t,n){let i=s;do i.z===0&&(i.z=sh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,R0(i)}function R0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function sh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function P0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function hf(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function qr(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&hf(s,e,t,n,i,r,a,o)}function C0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!I0(s,e)&&(Ea(s,e)&&Ea(e,s)&&U0(s,e)&&(Wt(s.prev,s,e.prev)||Wt(s,e.prev,e))||yr(s,e)&&Wt(s.prev,s,s.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function yr(s,e){return s.x===e.x&&s.y===e.y}function df(s,e,t,n){let i=Co(Wt(s,e,t)),r=Co(Wt(s,e,n)),a=Co(Wt(t,n,s)),o=Co(Wt(t,n,e));return!!(i!==r&&a!==o||i===0&&Po(s,t,e)||r===0&&Po(s,n,e)||a===0&&Po(t,s,n)||o===0&&Po(t,e,n))}function Po(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Co(s){return s>0?1:s<0?-1:0}function I0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&df(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ea(s,e){return Wt(s.prev,s,s.next)<0?Wt(s,e,s.next)>=0&&Wt(s,s.prev,e)>=0:Wt(s,e,s.prev)<0||Wt(s,s.next,e)<0}function U0(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function uf(s,e){let t=rh(s.i,s.x,s.y),n=rh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function hu(s,e,t,n){let i=rh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ta(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function rh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function D0(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var ah=class{static triangulate(e,t,n=2){return x0(e,t,n)}},vi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];du(e),uu(n,e);let a=e.length;t.forEach(du);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,uu(n,t[c]);let o=ah.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function du(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function uu(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var wa=class s extends Xt{constructor(e=new Ps([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:L0,_,v=!1,T,S,b,M;if(p){_=p.getSpacedPoints(h),v=!0,f=!1;let ae=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(h,ae),S=new E,b=new E,M=new E}f||(g=0,d=0,m=0,x=0);let U=o.extractPoints(l),P=U.shape,L=U.holes;if(!vi.isClockWise(P)){P=P.reverse();for(let ae=0,pe=L.length;ae<pe;ae++){let me=L[ae];vi.isClockWise(me)&&(L[ae]=me.reverse())}}function I(ae){let me=10000000000000001e-36,De=ae[0];for(let ve=1;ve<=ae.length;ve++){let ke=ve%ae.length,Ce=ae[ke],Ke=Ce.x-De.x,pt=Ce.y-De.y,Mt=Ke*Ke+pt*pt,V=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(De.x),Math.abs(De.y)),zt=me*V*V;if(Mt<=zt){ae.splice(ke,1),ve--;continue}De=Ce}}I(P),L.forEach(I);let C=L.length,F=P;for(let ae=0;ae<C;ae++){let pe=L[ae];P=P.concat(pe)}function G(ae,pe,me){return pe||tt("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(pe,me)}let R=P.length;function Z(ae,pe,me){let De,ve,ke,Ce=ae.x-pe.x,Ke=ae.y-pe.y,pt=me.x-ae.x,Mt=me.y-ae.y,V=Ce*Ce+Ke*Ke,zt=Ce*Mt-Ke*pt;if(Math.abs(zt)>Number.EPSILON){let dt=Math.sqrt(V),mt=Math.sqrt(pt*pt+Mt*Mt),Te=pe.x-Ke/dt,Bt=pe.y+Ce/dt,Ye=me.x-Mt/mt,et=me.y+pt/mt,D=((Ye-Te)*Mt-(et-Bt)*pt)/(Ce*Mt-Ke*pt);De=Te+Ce*D-ae.x,ve=Bt+Ke*D-ae.y;let w=De*De+ve*ve;if(w<=2)return new le(De,ve);ke=Math.sqrt(w/2)}else{let dt=!1;Ce>Number.EPSILON?pt>Number.EPSILON&&(dt=!0):Ce<-Number.EPSILON?pt<-Number.EPSILON&&(dt=!0):Math.sign(Ke)===Math.sign(Mt)&&(dt=!0),dt?(De=-Ke,ve=Ce,ke=Math.sqrt(V)):(De=Ce,ve=Ke,ke=Math.sqrt(V/2))}return new le(De/ke,ve/ke)}let z=[];for(let ae=0,pe=F.length,me=pe-1,De=ae+1;ae<pe;ae++,me++,De++)me===pe&&(me=0),De===pe&&(De=0),z[ae]=Z(F[ae],F[me],F[De]);let q=[],ee,be=z.concat();for(let ae=0,pe=C;ae<pe;ae++){let me=L[ae];ee=[];for(let De=0,ve=me.length,ke=ve-1,Ce=De+1;De<ve;De++,ke++,Ce++)ke===ve&&(ke=0),Ce===ve&&(Ce=0),ee[De]=Z(me[De],me[ke],me[Ce]);q.push(ee),be=be.concat(ee)}let Ue;if(g===0)Ue=vi.triangulateShape(F,L);else{let ae=[],pe=[];for(let me=0;me<g;me++){let De=me/g,ve=d*Math.cos(De*Math.PI/2),ke=m*Math.sin(De*Math.PI/2)+x;for(let Ce=0,Ke=F.length;Ce<Ke;Ce++){let pt=G(F[Ce],z[Ce],ke);He(pt.x,pt.y,-ve),De===0&&ae.push(pt)}for(let Ce=0,Ke=C;Ce<Ke;Ce++){let pt=L[Ce];ee=q[Ce];let Mt=[];for(let V=0,zt=pt.length;V<zt;V++){let dt=G(pt[V],ee[V],ke);He(dt.x,dt.y,-ve),De===0&&Mt.push(dt)}De===0&&pe.push(Mt)}}Ue=vi.triangulateShape(ae,pe)}let k=Ue.length,te=m+x;for(let ae=0;ae<R;ae++){let pe=f?G(P[ae],be[ae],te):P[ae];v?(b.copy(T.normals[0]).multiplyScalar(pe.x),S.copy(T.binormals[0]).multiplyScalar(pe.y),M.copy(_[0]).add(b).add(S),He(M.x,M.y,M.z)):He(pe.x,pe.y,0)}for(let ae=1;ae<=h;ae++)for(let pe=0;pe<R;pe++){let me=f?G(P[pe],be[pe],te):P[pe];v?(b.copy(T.normals[ae]).multiplyScalar(me.x),S.copy(T.binormals[ae]).multiplyScalar(me.y),M.copy(_[ae]).add(b).add(S),He(M.x,M.y,M.z)):He(me.x,me.y,u/h*ae)}for(let ae=g-1;ae>=0;ae--){let pe=ae/g,me=d*Math.cos(pe*Math.PI/2),De=m*Math.sin(pe*Math.PI/2)+x;for(let ve=0,ke=F.length;ve<ke;ve++){let Ce=G(F[ve],z[ve],De);He(Ce.x,Ce.y,u+me)}for(let ve=0,ke=L.length;ve<ke;ve++){let Ce=L[ve];ee=q[ve];for(let Ke=0,pt=Ce.length;Ke<pt;Ke++){let Mt=G(Ce[Ke],ee[Ke],De);v?He(Mt.x,Mt.y+_[h-1].y,_[h-1].x+me):He(Mt.x,Mt.y,u+me)}}}de(),fe();function de(){let ae=i.length/3;if(f){let pe=0,me=R*pe;for(let De=0;De<k;De++){let ve=Ue[De];St(ve[2]+me,ve[1]+me,ve[0]+me)}pe=h+g*2,me=R*pe;for(let De=0;De<k;De++){let ve=Ue[De];St(ve[0]+me,ve[1]+me,ve[2]+me)}}else{for(let pe=0;pe<k;pe++){let me=Ue[pe];St(me[2],me[1],me[0])}for(let pe=0;pe<k;pe++){let me=Ue[pe];St(me[0]+R*h,me[1]+R*h,me[2]+R*h)}}n.addGroup(ae,i.length/3-ae,0)}function fe(){let ae=i.length/3,pe=0;_e(F,pe),pe+=F.length;for(let me=0,De=L.length;me<De;me++){let ve=L[me];_e(ve,pe),pe+=ve.length}n.addGroup(ae,i.length/3-ae,1)}function _e(ae,pe){let me=ae.length;for(;--me>=0;){let De=me,ve=me-1;ve<0&&(ve=ae.length-1);for(let ke=0,Ce=h+g*2;ke<Ce;ke++){let Ke=R*ke,pt=R*(ke+1),Mt=pe+De+Ke,V=pe+ve+Ke,zt=pe+ve+pt,dt=pe+De+pt;Re(Mt,V,zt,dt)}}}function He(ae,pe,me){c.push(ae),c.push(pe),c.push(me)}function St(ae,pe,me){Ze(ae),Ze(pe),Ze(me);let De=i.length/3,ve=y.generateTopUV(n,i,De-3,De-2,De-1);je(ve[0]),je(ve[1]),je(ve[2])}function Re(ae,pe,me,De){Ze(ae),Ze(pe),Ze(De),Ze(pe),Ze(me),Ze(De);let ve=i.length/3,ke=y.generateSideWallUV(n,i,ve-6,ve-3,ve-2,ve-1);je(ke[0]),je(ke[1]),je(ke[3]),je(ke[1]),je(ke[2]),je(ke[3])}function Ze(ae){i.push(c[ae*3+0]),i.push(c[ae*3+1]),i.push(c[ae*3+2])}function je(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return F0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ko[i.type]().fromJSON(i)),new s(n,e.options)}},L0={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new le(r,a),new le(o,c),new le(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new le(a,1-c),new le(l,1-u),new le(f,1-m),new le(x,1-p)]:[new le(o,1-c),new le(h,1-u),new le(d,1-m),new le(g,1-p)]}};function F0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var as=class s extends Jo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},os=class s extends Xt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ut(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new E,f=new le,d=new E,m=new E,x=new E,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=t;y++){let _=n+y*h*i,v=Math.sin(_),T=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*T,a.push(u.x,u.y,u.z),f.x=y/t,f.y=S/(e.length-1),o.push(f.x,f.y);let b=c[3*S+0]*v,M=c[3*S+1],U=c[3*S+0]*T;l.push(b,M,U)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let v=_+y*e.length,T=v,S=v+e.length,b=v+e.length+1,M=v+1;r.push(T,S,M),r.push(b,M,S)}this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(o,2)),this.setAttribute("normal",new at(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Dn=class s extends Xt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-a;for(let _=0;_<l;_++){let v=_*u-r;m.push(v,-y,0),x.push(0,0,1),g.push(_/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let _=y+l*p,v=y+l*(p+1),T=y+1+l*(p+1),S=y+1+l*p;d.push(_,v,S),d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Aa=class s extends Xt{constructor(e=new Ps([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new at(i,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(a,2));function l(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;vi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];vi.isClockWise(y)===!0&&(m[g]=y.reverse())}let x=vi.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){let y=d[g];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,p=x.length;g<p;g++){let y=x[g],_=y[0]+u,v=y[1]+u,T=y[2]+u;n.push(_,v,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return N0(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function N0(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var It=class s extends Xt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new E,f=new E,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=a+_*o,T=e*Math.cos(v),S=Math.sqrt(e*e-T*T),b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let U=M/t,P=i+U*r;u.x=-S*Math.cos(P),u.y=T,u.z=S*Math.sin(P),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(U+b,1-_),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let _=h[p][y+1],v=h[p][y],T=h[p+1][y],S=h[p+1][y+1];(p!==0||a>0)&&d.push(_,v,S),(p!==n-1||c<Math.PI)&&d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ti=class s extends Xt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],u=[],f=new E,d=new E,m=new E;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let p=0;p<=i;p++){let y=p/i*r;d.x=(e+t*Math.cos(g))*Math.cos(y),d.y=(e+t*Math.cos(g))*Math.sin(y),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(p/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let p=(i+1)*x+g-1,y=(i+1)*(x-1)+g-1,_=(i+1)*(x-1)+g,v=(i+1)*x+g;c.push(p,y,v),c.push(y,_,v)}this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ra=class s extends Xt{constructor(e=new _a(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new E,c=new E,l=new le,h=new E,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),y(),p()}function g(_){h=e.getPointAt(_/t,h);let v=a.normals[_],T=a.binormals[_];for(let S=0;S<=i;S++){let b=S/i*Math.PI*2,M=Math.sin(b),U=-Math.cos(b);c.x=U*v.x+M*T.x,c.y=U*v.y+M*T.y,c.z=U*v.z+M*T.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=i;v++){let T=(i+1)*(_-1)+(v-1),S=(i+1)*_+(v-1),b=(i+1)*_+v,M=(i+1)*(_-1)+v;m.push(T,S,M),m.push(S,b,M)}}function y(){for(let _=0;_<=t;_++)for(let v=0;v<=i;v++)l.x=_/t,l.y=v/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ko[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Bs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(fu(i))i.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(fu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function En(s){let e={};for(let t=0;t<s.length;t++){let n=Bs(s[t]);for(let i in n)e[i]=n[i]}return e}function fu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function H0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Vh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var ff={clone:Bs,merge:En},B0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B0,this.fragmentShader=k0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=H0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(i.value);break;case"v2":this.uniforms[n].value=new le().fromArray(i.value);break;case"v3":this.uniforms[n].value=new E().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(i.value);break;case"m3":this.uniforms[n].value=new st().fromArray(i.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tc=class extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rt=class extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _r=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nc=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ir(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Io(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var cs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ic=class extends cs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case nh:r=e,o=2*t-n;break;case ih:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nh:a=e,c=2*n-t;break;case ih:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+y*a[l+T]+_*a[c+T]+v*a[u+T];return r}},sc=class extends cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},rc=class extends cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ac=class extends cs{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(i-t),x=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*m;return r}let f=o*2,d=e-1;for(let m=0;m!==o;++m){let x=a[l+m],g=a[c+m],p=d*f+m*2,y=u[p],_=u[p+1],v=e*f+m*2,T=h[v],S=h[v+1],b=V0(n,t,y,T,i);r[m]=pf(b,x,_,S,g)}return r}};function pf(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function O0(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function V0(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=pf(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let c=O0(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Xn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Io(e.settings)&&(n.settings={inTangents:ir(e.settings.inTangents,Array),outTangents:ir(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ac(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case na:t=this.InterpolantFactoryMethodDiscrete;break;case Wo:t=this.InterpolantFactoryMethodLinear;break;case Lo:t=this.InterpolantFactoryMethodSmooth;break;case eh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return Lo;case this.InterpolantFactoryMethodBezier:return eh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Io(this.settings)&&(pu(this.settings.inTangents,e),pu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Io(this.settings)&&(mu(this.settings.inTangents,e),mu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){tt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){tt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Pm(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){tt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Lo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Io(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function pu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function mu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Wo;var ls=class extends Xn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=na;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Xn{constructor(e,t,n,i){super(e,t,n,i)}};oc.prototype.ValueTypeName="color";var cc=class extends Xn{constructor(e,t,n,i){super(e,t,n,i)}};cc.prototype.ValueTypeName="number";var lc=class extends cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)vt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Pa=class extends Xn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Xn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=na;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Xn{constructor(e,t,n,i){super(e,t,n,i)}};hc.prototype.ValueTypeName="vector";var dc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new dc,uc=class{constructor(e){this.manager=e!==void 0?e:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ca=class extends Sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ia=class extends Ca{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Kl=new lt,gu=new E,xu=new E,fc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(gu),xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Kl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Kl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===lr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uo=new E,Do=new vt,yi=new E,Ua=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uo,Do,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Do,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Uo,Do,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Do,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ts=new E,bu=new le,yu=new le,vn=class extends Ua{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,bu,yu),t.subVectors(yu,bu)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Is=class extends Ua{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends fc{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends Ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var sr=-90,rr=1,vr=class extends Sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new vn(sr,rr,e,t);i.layers=this.layers,this.add(i);let r=new vn(sr,rr,e,t);r.layers=this.layers,this.add(r);let a=new vn(sr,rr,e,t);a.layers=this.layers,this.add(a);let o=new vn(sr,rr,e,t);o.layers=this.layers,this.add(o);let c=new vn(sr,rr,e,t);c.layers=this.layers,this.add(c);let l=new vn(sr,rr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pc=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zh="\\[\\]\\.:\\/",z0=new RegExp("["+zh+"]","g"),Gh="[^"+zh+"]",G0="[^"+zh.replace("\\.","")+"]",W0=/((?:WC+[\/:])*)/.source.replace("WC",Gh),X0=/(WCOD+)?/.source.replace("WCOD",G0),$0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),Y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),Q0=new RegExp("^"+W0+X0+$0+Y0+"$"),J0=["material","materials","bones","map"],ch=class{constructor(e,t,n){let i=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z0,"")}static parseTrackName(e){let t=Q0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);J0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=ch;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);var _u=new lt,La=class{constructor(e,t,n=0,i=1/0){this.ray=new Rs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _u.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_u),this}intersectObject(e,t=!0,n=[]){return lh(e,this,n,t),n.sort(vu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)lh(e[i],this,n,t);return n.sort(vu),n}};function vu(s,e){return s.distance-e.distance}function lh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)lh(r[a],e,t,!0)}}var Mr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ut(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ut(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var hh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};var Fa=class extends di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Wh(s,e,t,n){let i=q0(n);switch(t){case Ch:return s*e;case vc:return s*e/i.components*i.byteLength;case Mc:return s*e/i.components*i.byteLength;case ps:return s*e*2/i.components*i.byteLength;case Sc:return s*e*2/i.components*i.byteLength;case Ih:return s*e*3/i.components*i.byteLength;case fi:return s*e*4/i.components*i.byteLength;case Ec:return s*e*4/i.components*i.byteLength;case Ha:case Ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ka:case Oa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wc:case Rc:return Math.max(s,16)*Math.max(e,8)/4;case Tc:case Ac:return Math.max(s,8)*Math.max(e,8)/2;case Pc:case Cc:case Uc:case Dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ic:case Va:case Lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case kc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case $c:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Jc:case qc:case Zc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case jc:case Kc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case za:case el:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function q0(s){switch(s){case Hn:case wh:return{byteLength:1,components:1};case wr:case Ah:case Yn:return{byteLength:2,components:1};case yc:case _c:return{byteLength:2,components:4};case $n:case bc:case ni:return{byteLength:4,components:1};case Rh:case Ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hf(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ig(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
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
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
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
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ug=`#ifdef USE_BATCHING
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
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ag=`#define PI 3.141592653589793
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
} // validated`,Rg=`vec3 transformedNormal = objectNormal;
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
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wg=`#ifdef USE_GRADIENTMAP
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
}`,Xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jg=`#ifdef USE_ENVMAP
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
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ex=`PhysicalMaterial material;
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
#endif`,tx=`uniform sampler2D dfgLUT;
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
}`,nx=`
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fx=`#if defined( USE_POINTS_UV )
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
#endif`,px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xx=`#if defined( USE_MORPHCOLORS )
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
#endif`,bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`#ifdef USE_MORPHTARGETS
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
#endif`,_x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wx=`#ifdef USE_NORMALMAP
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
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zx=`float getShadowMask() {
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
}`,Gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,Xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ib=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sb=`uniform sampler2D t2D;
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
}`,rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ab=`uniform float backgroundBlurriness;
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lb=`#include <common>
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
}`,hb=`#if DEPTH_PACKING == 3200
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
}`,db=`#define DISTANCE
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
}`,ub=`#define DISTANCE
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
}`,fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mb=`uniform float scale;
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
}`,gb=`uniform vec3 diffuse;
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
}`,xb=`#include <common>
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
}`,bb=`uniform vec3 diffuse;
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
}`,yb=`#define LAMBERT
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
}`,_b=`#define LAMBERT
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
}`,vb=`#define MATCAP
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
}`,Mb=`#define MATCAP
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
}`,Sb=`#define NORMAL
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
}`,Eb=`#define NORMAL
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
}`,Tb=`#define PHONG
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
}`,wb=`#define PHONG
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
}`,Ab=`#define STANDARD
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
}`,Rb=`#define STANDARD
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
}`,Pb=`#define TOON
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
}`,Cb=`#define TOON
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
}`,Ib=`uniform float size;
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
}`,Ub=`uniform vec3 diffuse;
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
}`,Db=`#include <common>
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
}`,Lb=`uniform vec3 color;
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
}`,Fb=`uniform float rotation;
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
}`,Nb=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:ag,alphamap_pars_fragment:og,alphatest_fragment:cg,alphatest_pars_fragment:lg,aomap_fragment:hg,aomap_pars_fragment:dg,batching_pars_vertex:ug,batching_vertex:fg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:xg,bumpmap_pars_fragment:bg,clipping_planes_fragment:yg,clipping_planes_pars_fragment:_g,clipping_planes_pars_vertex:vg,clipping_planes_vertex:Mg,color_fragment:Sg,color_pars_fragment:Eg,color_pars_vertex:Tg,color_vertex:wg,common:Ag,defaultnormal_vertex:Rg,displacementmap_pars_vertex:Pg,displacementmap_vertex:Cg,emissivemap_fragment:Ig,emissivemap_pars_fragment:Ug,colorspace_fragment:Dg,colorspace_pars_fragment:Lg,envmap_fragment:Fg,envmap_common_pars_fragment:Ng,envmap_pars_fragment:Hg,envmap_pars_vertex:Bg,envmap_physical_pars_fragment:Jg,envmap_vertex:kg,fog_vertex:Og,fog_pars_vertex:Vg,fog_fragment:zg,fog_pars_fragment:Gg,gradientmap_pars_fragment:Wg,lightmap_pars_fragment:Xg,lights_lambert_fragment:$g,lights_lambert_pars_fragment:Yg,lights_pars_begin:Qg,lights_toon_fragment:qg,lights_toon_pars_fragment:Zg,lights_phong_fragment:jg,lights_phong_pars_fragment:Kg,lights_physical_fragment:ex,lights_physical_pars_fragment:tx,lights_fragment_begin:nx,lights_fragment_maps:ix,lights_fragment_end:sx,lightprobes_pars_fragment:rx,logdepthbuf_fragment:ax,logdepthbuf_pars_fragment:ox,logdepthbuf_pars_vertex:cx,logdepthbuf_vertex:lx,map_fragment:hx,map_pars_fragment:dx,map_particle_fragment:ux,map_particle_pars_fragment:fx,metalnessmap_fragment:px,metalnessmap_pars_fragment:mx,morphinstance_vertex:gx,morphcolor_vertex:xx,morphnormal_vertex:bx,morphtarget_pars_vertex:yx,morphtarget_vertex:_x,normal_fragment_begin:vx,normal_fragment_maps:Mx,normal_pars_fragment:Sx,normal_pars_vertex:Ex,normal_vertex:Tx,normalmap_pars_fragment:wx,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:Rx,clearcoat_pars_fragment:Px,iridescence_pars_fragment:Cx,opaque_fragment:Ix,packing:Ux,premultiplied_alpha_fragment:Dx,project_vertex:Lx,dithering_fragment:Fx,dithering_pars_fragment:Nx,roughnessmap_fragment:Hx,roughnessmap_pars_fragment:Bx,shadowmap_pars_fragment:kx,shadowmap_pars_vertex:Ox,shadowmap_vertex:Vx,shadowmask_pars_fragment:zx,skinbase_vertex:Gx,skinning_pars_vertex:Wx,skinning_vertex:Xx,skinnormal_vertex:$x,specularmap_fragment:Yx,specularmap_pars_fragment:Qx,tonemapping_fragment:Jx,tonemapping_pars_fragment:qx,transmission_fragment:Zx,transmission_pars_fragment:jx,uv_pars_fragment:Kx,uv_pars_vertex:eb,uv_vertex:tb,worldpos_vertex:nb,background_vert:ib,background_frag:sb,backgroundCube_vert:rb,backgroundCube_frag:ab,cube_vert:ob,cube_frag:cb,depth_vert:lb,depth_frag:hb,distance_vert:db,distance_frag:ub,equirect_vert:fb,equirect_frag:pb,linedashed_vert:mb,linedashed_frag:gb,meshbasic_vert:xb,meshbasic_frag:bb,meshlambert_vert:yb,meshlambert_frag:_b,meshmatcap_vert:vb,meshmatcap_frag:Mb,meshnormal_vert:Sb,meshnormal_frag:Eb,meshphong_vert:Tb,meshphong_frag:wb,meshphysical_vert:Ab,meshphysical_frag:Rb,meshtoon_vert:Pb,meshtoon_frag:Cb,points_vert:Ib,points_frag:Ub,shadow_vert:Db,shadow_frag:Lb,sprite_vert:Fb,sprite_frag:Nb},Le={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ti={basic:{uniforms:En([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:En([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:En([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:En([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:En([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new nt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:En([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:En([Le.points,Le.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:En([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:En([Le.common,Le.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:En([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:En([Le.sprite,Le.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:En([Le.common,Le.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:En([Le.lights,Le.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Ti.physical={uniforms:En([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var il={r:0,b:0,g:0},Hb=new lt,Bf=new st;Bf.set(-1,0,0,0,1,0,0,0,1);function Bb(s,e,t,n,i,r){let a=new nt(0),o=i===!0?0:1,c,l,h=null,u=0,f=null;function d(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let v=y.backgroundBlurriness>0;_=e.get(_,v)}return _}function m(y){let _=!1,v=d(y);v===null?g(a,o):v&&v.isColor&&(g(v,1),_=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,_){let v=d(_);v&&v.isCubeTexture?(l===void 0&&(l=new Be(new Ut(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Bs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Hb.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Bf),l.material.toneMapped=_t.getTransfer(v.colorSpace)!==Pt,(h!==v||u!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Be(new Dn(2,2),new Ln({name:"BackgroundMaterial",uniforms:Bs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=_t.getTransfer(v.colorSpace)!==Pt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,_){y.getRGB(il,Vh(s)),t.buffers.color.setClear(il.r,il.g,il.b,_,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),o=_,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:m,addToRenderList:x,dispose:p}}function kb(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(L,N,I,C,F){let G=!1,R=u(L,C,I,N);r!==R&&(r=R,l(r.object)),G=d(L,C,I,F),G&&m(L,C,I,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(L,N,I,C),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return s.createVertexArray()}function l(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,N,I,C){let F=C.wireframe===!0,G=n[N.id];G===void 0&&(G={},n[N.id]=G);let R=L.isInstancedMesh===!0?L.id:0,Z=G[R];Z===void 0&&(Z={},G[R]=Z);let z=Z[I.id];z===void 0&&(z={},Z[I.id]=z);let q=z[F];return q===void 0&&(q=f(c()),z[F]=q),q}function f(L){let N=[],I=[],C=[];for(let F=0;F<t;F++)N[F]=0,I[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:C,object:L,attributes:{},index:null}}function d(L,N,I,C){let F=r.attributes,G=N.attributes,R=0,Z=I.getAttributes();for(let z in Z)if(Z[z].location>=0){let ee=F[z],be=G[z];if(be===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(be=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(be=L.instanceColor)),ee===void 0||ee.attribute!==be||be&&ee.data!==be.data)return!0;R++}return r.attributesNum!==R||r.index!==C}function m(L,N,I,C){let F={},G=N.attributes,R=0,Z=I.getAttributes();for(let z in Z)if(Z[z].location>=0){let ee=G[z];ee===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor));let be={};be.attribute=ee,ee&&ee.data&&(be.data=ee.data),F[z]=be,R++}r.attributes=F,r.attributesNum=R,r.index=C}function x(){let L=r.newAttributes;for(let N=0,I=L.length;N<I;N++)L[N]=0}function g(L){p(L,0)}function p(L,N){let I=r.newAttributes,C=r.enabledAttributes,F=r.attributeDivisors;I[L]=1,C[L]===0&&(s.enableVertexAttribArray(L),C[L]=1),F[L]!==N&&(s.vertexAttribDivisor(L,N),F[L]=N)}function y(){let L=r.newAttributes,N=r.enabledAttributes;for(let I=0,C=N.length;I<C;I++)N[I]!==L[I]&&(s.disableVertexAttribArray(I),N[I]=0)}function _(L,N,I,C,F,G,R){R===!0?s.vertexAttribIPointer(L,N,I,F,G):s.vertexAttribPointer(L,N,I,C,F,G)}function v(L,N,I,C){x();let F=C.attributes,G=I.getAttributes(),R=N.defaultAttributeValues;for(let Z in G){let z=G[Z];if(z.location>=0){let q=F[Z];if(q===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let ee=q.normalized,be=q.itemSize,Ue=e.get(q);if(Ue===void 0)continue;let k=Ue.buffer,te=Ue.type,de=Ue.bytesPerElement,fe=te===s.INT||te===s.UNSIGNED_INT||q.gpuType===bc;if(q.isInterleavedBufferAttribute){let _e=q.data,He=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,St=q.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Re=0;Re<z.locationSize;Re++)p(z.location+Re,_e.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Re=0;Re<z.locationSize;Re++)g(z.location+Re);s.bindBuffer(s.ARRAY_BUFFER,k);for(let Re=0;Re<z.locationSize;Re++)_(z.location+Re,be/z.locationSize,te,ee,He*de,(St+be/z.locationSize*Re)*de,fe)}else{if(q.isInstancedBufferAttribute){for(let _e=0;_e<z.locationSize;_e++)p(z.location+_e,q.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let _e=0;_e<z.locationSize;_e++)g(z.location+_e);s.bindBuffer(s.ARRAY_BUFFER,k);for(let _e=0;_e<z.locationSize;_e++)_(z.location+_e,be/z.locationSize,te,ee,be*de,be/z.locationSize*_e*de,fe)}}else if(R!==void 0){let ee=R[Z];if(ee!==void 0)switch(ee.length){case 2:s.vertexAttrib2fv(z.location,ee);break;case 3:s.vertexAttrib3fv(z.location,ee);break;case 4:s.vertexAttrib4fv(z.location,ee);break;default:s.vertexAttrib1fv(z.location,ee)}}}}y()}function T(){U();for(let L in n){let N=n[L];for(let I in N){let C=N[I];for(let F in C){let G=C[F];for(let R in G)h(G[R].object),delete G[R];delete C[F]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let I in N){let C=N[I];for(let F in C){let G=C[F];for(let R in G)h(G[R].object),delete G[R];delete C[F]}}delete n[L.id]}function b(L){for(let N in n){let I=n[N];for(let C in I){let F=I[C];if(F[L.id]===void 0)continue;let G=F[L.id];for(let R in G)h(G[R].object),delete G[R];delete F[L.id]}}}function M(L){for(let N in n){let I=n[N],C=L.isInstancedMesh===!0?L.id:0,F=I[C];if(F!==void 0){for(let G in F){let R=F[G];for(let Z in R)h(R[Z].object),delete R[Z];delete F[G]}delete I[C],Object.keys(I).length===0&&delete n[N]}}}function U(){P(),a=!0,r!==i&&(r=i,l(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:U,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Ob(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==fi&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let M=b===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Hn&&b!==ni&&!M&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Qe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,maxSamples:T,samples:S}}function zb(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Pn,o=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,_=y*4,v=p.clippingState||null;c.value=v,v=h(m,f,_,d);for(let T=0;T!==_;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Xa=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new da(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ut(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Ds});r.uniforms.tEquirect.value=t;let a=new Be(i,r),o=t.minFilter;return t.minFilter===Vi&&(t.minFilter=ln),new vr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},gf=256,Gb=3,Wb=20,kf=256,Of=16,Xb=3,$b=new E,Yb=new nt,rl=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vr(1,10,null),this._boxMesh=new Be(new Ut(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=$b}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Yb));let g=new vr(n,i,h);return g.position.copy(o),g.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gf,Bh(e))}_fromTexture(e,t){e.mapping===Fs||e.mapping===Tr?this._setSize(e.image.length===0?gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xf(e,!1,!1),n=Math.log2(e)-Gb;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Fs||e.mapping===Tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Qb(),this._integrationMaterial=Jb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Of);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Xb)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(kf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qb());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function xf(s,e,t){return new Xa(s,{minFilter:Vi,generateMipmaps:e,type:Yn,colorSpace:ia,depthBuffer:t})}function $a(s,e,t){return new Ln({name:s,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:fn,blending:Ds,depthTest:!1,depthWrite:!1})}function Qb(){return $a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kf}u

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
	`)}function Jb(){return $a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Of}},`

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
	`)}function qb(){return $a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wb}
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
	`)}function bf(){return $a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yf(){return $a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zb(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===mc||d===gc)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Xa(m.height);return x.fromEquirectangularTexture(s,f),e.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===mc||d===gc,x=d===Fs||d===Tr;if(m||x){let g=t.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new rl(s)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return m&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new rl(s)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===mc?f.mapping=Fs:d===gc&&(f.mapping=Tr),f}function c(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function jb(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Zr("WebGLRenderer: "+n+" extension not supported."),i}}}function Kb(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)e.update(x[g],s.ARRAY_BUFFER)}function u(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,_=g.count>=65535?la:ca,v=new _(Math.ceil(y/3)*6,1),T=v.array;if(x!==null){let b=x.array;p=x.version;for(let M=0,U=0;M<y;M+=3){let P=b[M+0],L=b[M+1],N=b[M+2];T[U++]=P,T[U++]=L,T[U++]=L,T[U++]=N,T[U++]=N,T[U++]=P}}else{p=g.version;for(let b=0,M=0;b<y;b+=3){let U=b+0,P=b+1,L=b+2;T[M++]=U,T[M++]=P,T[M++]=P,T[M++]=L,T[M++]=L,T[M++]=U}}v.version=p;let S=r.get(m);S&&e.remove(S),r.set(m,v)}function f(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in i){let x=i[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function e1(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){s.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function t1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function n1(s,e,t){let n=new WeakMap,i=new Ot;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let U=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*T*4*u),b=new aa(S,v,T,u);b.type=ni,b.needsUpdate=!0;let M=_*4;for(let P=0;P<u;P++){let L=g[P],N=p[P],I=y[P],C=v*T*4*P;for(let F=0;F<L.count;F++){let G=F*M;d===!0&&(i.fromBufferAttribute(L,F),S[C+G+0]=i.x,S[C+G+1]=i.y,S[C+G+2]=i.z,S[C+G+3]=0),m===!0&&(i.fromBufferAttribute(N,F),S[C+G+4]=i.x,S[C+G+5]=i.y,S[C+G+6]=i.z,S[C+G+7]=0),x===!0&&(i.fromBufferAttribute(I,F),S[C+G+8]=i.x,S[C+G+9]=i.y,S[C+G+10]=i.z,S[C+G+11]=I.itemSize===4?i.w:1)}}f={count:u,texture:b,size:new le(v,T)},n.set(o,f),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function i1(s,e,t,n,i){let r=new WeakMap;function a(l){let h=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var s1={[bh]:"LINEAR_TONE_MAPPING",[yh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[vh]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[Eh]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function r1(s,e,t,n,i,r){let a=new Un(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Xt;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));let u=new tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Be(h,u),d=new Is(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,y=null,_=[],v=!1;this.setSize=function(T,S){a.setSize(T,S),o!==null&&o.setSize(T,S),c!==null&&c.setSize(T,S);for(let b=0;b<_.length;b++){let M=_[b];M.setSize&&M.setSize(T,S)}},this.setEffects=function(T){_=T,v=_.length>0&&_[0].isRenderPass===!0;let S=a.width,b=a.height;_.length>0&&o===null&&(o=new Un(S,b,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),c=new Un(S,b,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&_.some(U=>U.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new ui(S,b),r===!0&&(l.format=zi,l.type=Ns)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let U=0;U<_.length;U++){let P=_[U];P.setSize&&P.setSize(S,b),M&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(T,S){if(g||T.toneMapping===Si&&_.length===0)return!1;if(y=S,S!==null){let b=S.width,M=S.height;(a.width!==b||a.height!==M)&&this.setSize(b,M)}return v===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Si,!0},this.hasRenderPass=function(){return v},this.end=function(T,S){T.toneMapping=p,g=!0;let b=a,M=o;for(let U=0;U<_.length;U++){let P=_[U];P.enabled!==!1&&(P.render(T,M,b,S),P.needsSwap!==!1&&(b=M,M=M===o?c:o))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,u.defines={},_t.getTransfer(m)===Pt&&(u.defines.SRGB_TRANSFER="");let U=s1[x];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,T.setRenderTarget(y),T.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Vf=new In,zf=new ui(1,1),Gf=new fa(1),Wf=new aa,Xf=new Yo,$f=new da,_f=[],vf=[],Mf=new Float32Array(16),Sf=new Float32Array(9),Ef=new Float32Array(4);function Rr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=_f[i];if(r===void 0&&(r=new Float32Array(i),_f[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Kt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function en(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ol(s,e){let t=vf[e];t===void 0&&(t=new Int32Array(e),vf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function a1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function o1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2fv(this.addr,e),en(t,e)}}function c1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;s.uniform3fv(this.addr,e),en(t,e)}}function l1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4fv(this.addr,e),en(t,e)}}function h1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Kt(t,n))return;Ef.set(n),s.uniformMatrix2fv(this.addr,!1,Ef),en(t,n)}}function d1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Kt(t,n))return;Sf.set(n),s.uniformMatrix3fv(this.addr,!1,Sf),en(t,n)}}function u1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Kt(t,n))return;Mf.set(n),s.uniformMatrix4fv(this.addr,!1,Mf),en(t,n)}}function f1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function p1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2iv(this.addr,e),en(t,e)}}function m1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3iv(this.addr,e),en(t,e)}}function g1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4iv(this.addr,e),en(t,e)}}function x1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function b1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2uiv(this.addr,e),en(t,e)}}function y1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3uiv(this.addr,e),en(t,e)}}function _1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4uiv(this.addr,e),en(t,e)}}function cl(s){return s.version===0&&(s.compareFunction=Lh,s.needsUpdate=!0),s}function v1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=cl(zf):r=Vf,t.setTexture2D(e||r,i)}function M1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Xf,i)}function S1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=cl(Gf):r=$f,t.setTextureCube(e||r,i)}function E1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Wf,i)}function T1(s){switch(s){case 5126:return a1;case 35664:return o1;case 35665:return c1;case 35666:return l1;case 35674:return h1;case 35675:return d1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return x1;case 36294:return b1;case 36295:return y1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return E1}}function w1(s,e){s.uniform1fv(this.addr,e)}function A1(s,e){let t=Rr(e,this.size,2);s.uniform2fv(this.addr,t)}function R1(s,e){let t=Rr(e,this.size,3);s.uniform3fv(this.addr,t)}function P1(s,e){let t=Rr(e,this.size,4);s.uniform4fv(this.addr,t)}function C1(s,e){let t=Rr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function I1(s,e){let t=Rr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function U1(s,e){let t=Rr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function D1(s,e){s.uniform1iv(this.addr,e)}function L1(s,e){s.uniform2iv(this.addr,e)}function F1(s,e){s.uniform3iv(this.addr,e)}function N1(s,e){s.uniform4iv(this.addr,e)}function H1(s,e){s.uniform1uiv(this.addr,e)}function B1(s,e){s.uniform2uiv(this.addr,e)}function k1(s,e){s.uniform3uiv(this.addr,e)}function O1(s,e){s.uniform4uiv(this.addr,e)}function V1(s,e,t){let n=this.cache,i=e.length,r=ol(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=cl(zf):a=Vf;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function z1(s,e,t){let n=this.cache,i=e.length,r=ol(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Xf,r[a])}function G1(s,e,t){let n=this.cache,i=e.length,r=ol(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=cl(Gf):a=$f;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function W1(s,e,t){let n=this.cache,i=e.length,r=ol(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Wf,r[a])}function X1(s){switch(s){case 5126:return w1;case 35664:return A1;case 35665:return R1;case 35666:return P1;case 35674:return C1;case 35675:return I1;case 35676:return U1;case 5124:case 35670:return D1;case 35667:case 35671:return L1;case 35668:case 35672:return F1;case 35669:case 35673:return N1;case 5125:return H1;case 36294:return B1;case 36295:return k1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return W1}}var Yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=T1(t.type)}},Qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=X1(t.type)}},Jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function Tf(s,e){s.seq.push(e),s.map[e.id]=e}function $1(s,e,t){let n=s.name,i=n.length;for(Xh.lastIndex=0;;){let r=Xh.exec(n),a=Xh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Tf(t,l===void 0?new Yh(o,s,e):new Qh(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Jh(o),Tf(t,u)),t=u}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);$1(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function wf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Y1=37297,Q1=0;function J1(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Af=new st;function q1(s){_t._getMatrix(Af,_t.workingColorSpace,s);let e=`mat3( ${Af.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(s)){case sa:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Rf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+J1(s.getShaderSource(e),o)}else return r}function Z1(s,e){let t=q1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var j1={[bh]:"Linear",[yh]:"Reinhard",[_h]:"Cineon",[vh]:"ACESFilmic",[Sh]:"AgX",[Eh]:"Neutral",[Mh]:"Custom"};function K1(s,e){let t=j1[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sl=new E;function ey(){_t.getLuminanceCoefficients(sl);let s=sl.x.toFixed(4),e=sl.y.toFixed(4),t=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ty(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function ny(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function iy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Wa(s){return s!==""}function Pf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(s){return s.replace(sy,ry)}function ry(s,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qh(t)}var ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(s){return s.replace(ay,oy)}function oy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Uf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var cy={[Us]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function ly(s){return cy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hy={[Tr]:"ENVMAP_MODE_REFRACTION"};function dy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":hy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uy={[xh]:"ENVMAP_BLENDING_MULTIPLY",[Gu]:"ENVMAP_BLENDING_MIX",[Wu]:"ENVMAP_BLENDING_ADD"};function fy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":uy[s.combine]||"ENVMAP_BLENDING_NONE"}function py(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ly(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dy(t),u=fy(t),f=ty(t),d=ny(r),m=i.createProgram(),x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wa).join(`
`),g.length>0&&(g+=`
`)):(x=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),g=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?ft.tonemapping_pars_fragment:"",t.toneMapping!==Si?K1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,Z1("linearToOutputTexel",t.outputColorSpace),ey(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),a=qh(a),a=Pf(a,t),a=Cf(a,t),o=qh(o),o=Pf(o,t),o=Cf(o,t),a=If(a),o=If(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+x+a,_=p+g+o,v=wf(i,i.VERTEX_SHADER,y),T=wf(i,i.FRAGMENT_SHADER,_);i.attachShader(m,v),i.attachShader(m,T),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function S(P){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(m)||"",N=i.getShaderInfoLog(v)||"",I=i.getShaderInfoLog(T)||"",C=L.trim(),F=N.trim(),G=I.trim(),R=!0,Z=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(R=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,v,T);else{let z=Rf(i,v,"vertex"),q=Rf(i,T,"fragment");tt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+z+`
`+q)}else C!==""?Qe("WebGLProgram: Program Info Log:",C):(F===""||G==="")&&(Z=!1);Z&&(P.diagnostics={runnable:R,programLog:C,vertexShader:{log:F,prefix:x},fragmentShader:{log:G,prefix:g}})}i.deleteShader(v),i.deleteShader(T),b=new Ar(i,m),M=iy(i,m)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(m,Y1)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=T,this}var my=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jh(e),t.set(e,n)),n}},jh=class{constructor(e){this.id=my++,this.code=e,this.usedTimes=0}};function gy(s){return s===ps||s===Va||s===za}function xy(s,e,t,n,i,r){let a=new fr,o=new Zh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,U,P,L,N){let I=P.fog,C=L.geometry,F=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?P.environment:null,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,R=e.get(b.envMap||F,G),Z=f[b.type],z=n.precision;b.precision!==null&&(z=n.getMaxPrecision(b.precision),z!==b.precision&&Qe("WebGLProgram.getParameters:",b.precision,"not supported, using",z,"instead."));let q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ee=q!==void 0?q.length:0,be=0;C.morphAttributes.position!==void 0&&(be=1),C.morphAttributes.normal!==void 0&&(be=2),C.morphAttributes.color!==void 0&&(be=3);let Ue,k,te,de;if(Z){let j=Ti[Z];Ue=j.vertexShader,k=j.fragmentShader}else{Ue=b.vertexShader,k=b.fragmentShader;let j=o.getVertexShaderStage(b),Fe=o.getFragmentShaderStage(b);o.update(b,j,Fe),te=j.id,de=Fe.id}let fe=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),He=L.isInstancedMesh===!0,St=L.isBatchedMesh===!0,Re=!!b.map,Ze=!!b.matcap,je=!!R,ae=je&&R.isPMREMTexture===!0,pe=!!b.aoMap,me=!!b.lightMap,De=!!b.bumpMap&&b.wireframe===!1,ve=!!b.normalMap,ke=!!b.displacementMap,Ce=!!b.emissiveMap,Ke=!!b.metalnessMap,pt=!!b.roughnessMap,Mt=b.anisotropy>0,V=b.clearcoat>0,zt=b.diffuseRoughness>0,dt=b.dispersion>0,mt=b.retroreflectivity>0,Te=b.iridescence>0,Bt=b.sheen>0,Ye=b.transmission>0,et=Mt&&!!b.anisotropyMap,D=V&&!!b.clearcoatMap,w=V&&!!b.clearcoatNormalMap,Y=V&&!!b.clearcoatRoughnessMap,ue=zt&&!!b.diffuseRoughnessMap,he=Te&&!!b.iridescenceMap,Me=Te&&!!b.iridescenceThicknessMap,we=Bt&&!!b.sheenColorMap,ie=Bt&&!!b.sheenRoughnessMap,re=!!b.specularMap,xe=!!b.specularColorMap,H=!!b.specularIntensityMap,oe=Ye&&!!b.transmissionMap,ne=Ye&&!!b.thicknessMap,Se=!!b.gradientMap,ge=!!b.alphaMap,Ee=b.alphaTest>0,B=!!b.alphaHash,W=!!b.extensions,X=Si;b.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(X=s.toneMapping);let ce=ae?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,se={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:Ue,fragmentShader:k,defines:b.defines,customVertexShaderID:te,customFragmentShaderID:de,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:z,batching:St,batchingColor:St&&L._colorsTexture!==null,instancing:He,instancingColor:He&&L.instanceColor!==null,instancingMorph:He&&L.morphTexture!==null,outputColorSpace:fe===null?s.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Re,matcap:Ze,envMap:je,envMapMode:je&&R.mapping,envMapPMREM:ae,envMapMaxLod:ae?ce.length-1:null,envMapSize:ae?ce[0].width:null,aoMap:pe,lightMap:me,bumpMap:De,normalMap:ve,displacementMap:ke,emissiveMap:Ce,normalMapObjectSpace:ve&&b.normalMapType===Yu,normalMapTangentSpace:ve&&b.normalMapType===tl,packedNormalMap:ve&&b.normalMapType===tl&&gy(b.normalMap.format),metalnessMap:Ke,roughnessMap:pt,anisotropy:Mt,anisotropyMap:et,clearcoat:V,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:zt,diffuseRoughnessMap:ue,dispersion:dt,retroreflection:mt,iridescence:Te,iridescenceMap:he,iridescenceThicknessMap:Me,sheen:Bt,sheenColorMap:we,sheenRoughnessMap:ie,specularMap:re,specularColorMap:xe,specularIntensityMap:H,transmission:Ye,transmissionMap:oe,thicknessMap:ne,gradientMap:Se,opaque:b.transparent===!1&&b.blending===Er&&b.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ee,alphaHash:B,combine:b.combine,mapUv:Re&&d(b.map.channel),aoMapUv:pe&&d(b.aoMap.channel),lightMapUv:me&&d(b.lightMap.channel),bumpMapUv:De&&d(b.bumpMap.channel),normalMapUv:ve&&d(b.normalMap.channel),displacementMapUv:ke&&d(b.displacementMap.channel),emissiveMapUv:Ce&&d(b.emissiveMap.channel),metalnessMapUv:Ke&&d(b.metalnessMap.channel),roughnessMapUv:pt&&d(b.roughnessMap.channel),anisotropyMapUv:et&&d(b.anisotropyMap.channel),clearcoatMapUv:D&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:he&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:we&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(b.sheenRoughnessMap.channel),specularMapUv:re&&d(b.specularMap.channel),specularColorMapUv:xe&&d(b.specularColorMap.channel),specularIntensityMapUv:H&&d(b.specularIntensityMap.channel),transmissionMapUv:oe&&d(b.transmissionMap.channel),thicknessMapUv:ne&&d(b.thicknessMap.channel),alphaMapUv:ge&&d(b.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ve||Mt),vertexNormals:!!C.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(Re||ge),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||C.attributes.normal===void 0&&ve===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:be,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:N.filter(j=>j.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:X,decodeVideoTexture:Re&&b.map.isVideoTexture===!0&&_t.getTransfer(b.map.colorSpace)===Pt,decodeVideoTextureEmissive:Ce&&b.emissiveMap.isVideoTexture===!0&&_t.getTransfer(b.emissiveMap.colorSpace)===Pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pn,flipSided:b.side===fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:W&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(W&&b.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function x(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let U in b.defines)M.push(U),M.push(b.defines[U]);return b.isRawShaderMaterial===!1&&(g(M,b),p(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function g(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapPMREM),b.push(M.envMapMaxLod),b.push(M.envMapSize),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.diffuseRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.numSunLights),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numSunLightShadows),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.numLightProbeGrids),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function p(b,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function y(b){let M=f[b.type],U;if(M){let P=Ti[M];U=ff.clone(P.uniforms)}else U=b.uniforms;return U}function _(b,M){let U=h.get(M);return U!==void 0?++U.usedTimes:(U=new py(s,M,b,i),l.push(U),h.set(M,U)),U}function v(b){if(--b.usedTimes===0){let M=l.indexOf(b);l[M]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function T(b){o.remove(b)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:v,releaseShaderCache:T,programs:l,dispose:S}}function by(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function yy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Df(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Lf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,x,g,p){let y=s[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:p},s[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=m,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=g,y.group=p),e++,y}function c(f,d,m,x,g,p,y){y.reversedDepth===!0&&(g=-g);let _=o(f,d,m,x,g,p);m.transmission>0?n.push(_):m.transparent===!0?i.push(_):t.push(_)}function l(f,d,m,x,g,p){let y=o(f,d,m,x,g,p);m.transmission>0?n.unshift(y):m.transparent===!0?i.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||yy),n.length>1&&n.sort(d||Df),i.length>1&&i.sort(d||Df)}function u(){for(let f=e,d=s.length;f<d;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:u,sort:h}}function _y(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Lf,s.set(n,[a])):i>=r.length?(a=new Lf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function vy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new E,color:new nt};break;case"SpotLight":t={position:new E,direction:new E,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new E,halfWidth:new E,halfHeight:new E};break}return s[e.id]=t,t}}}function My(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Sy=0;function Ey(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ty(s){let e=new vy,t=My(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new E);let i=new E,r=new lt,a=new lt;function o(l){let h=0,u=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,_=0,v=0,T=0,S=0,b=0,M=0,U=0,P=0;l.sort(Ey);for(let N=0,I=l.length;N<I;N++){let C=l[N],F=C.color,G=C.intensity,R=C.distance,Z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ps?Z=C.shadow.map.texture:Z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=F.r*G,u+=F.g*G,f+=F.b*G;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],G);P++}else if(C.isSunLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,ee=t.get(C);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=ee,n.sunShadowMap[m]=Z;let be=q.getViewportCount();for(let Ue=0;Ue<be;Ue++)n.sunShadowMatrix[x+Ue]=q.getMatrix(Ue),n.sunShadowCascade[x+Ue]=q._cascadeData[Ue];x+=be,m++}n.sun[d]=z,d++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,ee=t.get(C);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.directionalShadow[g]=ee,n.directionalShadowMap[g]=Z,n.directionalShadowMatrix[g]=C.shadow.matrix,T++}n.directional[g]=z,g++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(F).multiplyScalar(G),z.distance=R,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[y]=z;let q=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,q.updateMatrices(C),C.castShadow&&U++),n.spotLightMatrix[y]=q.matrix,C.castShadow){let ee=t.get(C);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.spotShadow[y]=ee,n.spotShadowMap[y]=Z,b++}y++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(F).multiplyScalar(G),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[_]=z,_++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let q=C.shadow,ee=t.get(C);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,n.pointShadow[p]=ee,n.pointShadowMap[p]=Z,n.pointShadowMatrix[p]=C.shadow.matrix,S++}n.point[p]=z,p++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(G),z.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[v]=z,v++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.sunLength!==d||L.directionalLength!==g||L.pointLength!==p||L.spotLength!==y||L.rectAreaLength!==_||L.hemiLength!==v||L.numSunShadows!==m||L.numDirectionalShadows!==T||L.numPointShadows!==S||L.numSpotShadows!==b||L.numSpotMaps!==M||L.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=_,n.point.length=p,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+M-U,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=P,L.sunLength=d,L.directionalLength=g,L.pointLength=p,L.spotLength=y,L.rectAreaLength=_,L.hemiLength=v,L.numSunShadows=m,L.numDirectionalShadows=T,L.numPointShadows=S,L.numSpotShadows=b,L.numSpotMaps=M,L.numLightProbes=P,n.version=Sy++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let y=0,_=l.length;y<_;y++){let v=l[y];if(v.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(p),f++}else if(v.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function Ff(s){let e=new Ty(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function wy(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Ff(s),e.set(i,[o])):r>=a.length?(o=new Ff(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ry=`uniform sampler2D shadow_pass;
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
}`,Py=[new E(1,0,0),new E(-1,0,0),new E(0,1,0),new E(0,-1,0),new E(0,0,1),new E(0,0,-1)],Cy=[new E(0,-1,0),new E(0,-1,0),new E(0,0,1),new E(0,0,-1),new E(0,-1,0),new E(0,-1,0)],Nf=new lt,Ga=new E,$h=new E;function Iy(s,e,t){let n=new rs,i=new le,r=new le,a=new Ot,o=new _r,c=new nc,l={},h=t.maxTextureSize,u={[fs]:fn,[fn]:fs,[pn]:pn},f=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Ay,fragmentShader:Ry}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Xt;m.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Be(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let p=this.type;this.render=function(S,b,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Eu&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let U=s.getRenderTarget(),P=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Ds),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=p!==this.type;I&&b.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=S.length;C<F;C++){let G=S[C],R=G.shadow;if(R===void 0){Qe("WebGLShadowMap:",G,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;i.copy(R.mapSize);let Z=R.getFrameExtents();i.multiply(Z),r.copy(R.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,R.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,R.mapSize.y=r.y));let z=s.state.buffers.depth.getReversed();if(R.camera._reversedDepth=z,R.map===null||I===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Sr){if(G.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Un(i.x,i.y,{format:ps,type:Yn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),R.map.texture.name=G.name+".shadowMap",R.map.depthTexture=new ui(i.x,i.y,ni),R.map.depthTexture.name=G.name+".shadowMapDepth",R.map.depthTexture.format=ki,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=cn,R.map.depthTexture.magFilter=cn}else G.isPointLight?(R.map=new Xa(i.x),R.map.depthTexture=new fa(i.x,$n)):(R.map=new Un(i.x,i.y),R.map.depthTexture=new ui(i.x,i.y,$n)),R.map.depthTexture.name=G.name+".shadowMap",R.map.depthTexture.format=ki,this.type===Us?(R.map.depthTexture.compareFunction=z?Dh:Uh,R.map.depthTexture.minFilter=ln,R.map.depthTexture.magFilter=ln):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=cn,R.map.depthTexture.magFilter=cn);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==i.x||R.map.height!==i.y)&&R.map.setSize(i.x,i.y);let q=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();G.isPointLight!==!0&&R.updateMatrices(G,M);let ee=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:M.layers;for(let be=0;be<q;be++){let Ue=R.getCamera(be);if(G.isPointLight){let k=R.camera,te=R.matrix,de=G.distance||k.far;de!==k.far&&(k.far=de,k.updateProjectionMatrix()),Ga.setFromMatrixPosition(G.matrixWorld),k.position.copy(Ga),$h.copy(k.position),$h.add(Py[be]),k.up.copy(Cy[be]),k.lookAt($h),k.updateMatrixWorld(),te.makeTranslation(-Ga.x,-Ga.y,-Ga.z),Nf.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),R._frustum.setFromProjectionMatrix(Nf,k.coordinateSystem,k.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)s.setRenderTarget(R.map,be),s.clear();else{be===0&&(s.setRenderTarget(R.map),s.clear());let k=R.getViewport(be);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),N.viewport(a)}n=R.getFrustum(be),v(b,M,Ue,G,ee,this.type)}R.isPointLightShadow!==!0&&this.type===Sr&&y(R,M),R.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(U,P,L)};function y(S,b){let M=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Un(i.x,i.y,{format:ps,type:Yn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(b,null,M,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(b,null,M,d,x,null)}function _(S,b,M,U){let P=null,L=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)P=L;else if(P=M.isPointLight===!0?c:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=P.uuid,I=b.uuid,C=l[N];C===void 0&&(C={},l[N]=C);let F=C[I];F===void 0&&(F=P.clone(),C[I]=F,b.addEventListener("dispose",T)),P=F}if(P.visible=b.visible,P.wireframe=b.wireframe,U===Sr?P.side=b.shadowSide!==null?b.shadowSide:b.side:P.side=b.shadowSide!==null?b.shadowSide:u[b.side],P.alphaMap=b.alphaMap,P.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,P.map=b.map,P.clipShadows=b.clipShadows,P.clippingPlanes=b.clippingPlanes,P.clipIntersection=b.clipIntersection,P.displacementMap=b.displacementMap,P.displacementScale=b.displacementScale,P.displacementBias=b.displacementBias,P.wireframeLinewidth=b.wireframeLinewidth,P.linewidth=b.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=s.properties.get(P);N.light=M}return P}function v(S,b,M,U,P,L){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Sr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let C=e.update(S),F=S.material;if(Array.isArray(F)){let G=C.groups;for(let R=0,Z=G.length;R<Z;R++){let z=G[R],q=F[z.materialIndex];if(q&&q.visible){let ee=_(S,q,U,L);S.onBeforeShadow(s,S,b,M,C,ee,z),s.renderBufferDirect(M,null,C,ee,S,z),S.onAfterShadow(s,S,b,M,C,ee,z)}}}else if(F.visible){let G=_(S,F,U,L);S.onBeforeShadow(s,S,b,M,C,G,null),s.renderBufferDirect(M,null,C,G,S,null),S.onAfterShadow(s,S,b,M,C,G,null)}}let I=S.children;for(let C=0,F=I.length;C<F;C++)v(I[C],b,M,U,P,L)}function T(S){S.target.removeEventListener("dispose",T);for(let M in l){let U=l[M],P=S.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function Uy(s,e){function t(){let H=!1,oe=new Ot,ne=null,Se=new Ot(0,0,0,0);return{setMask:function(ge){ne!==ge&&!H&&(s.colorMask(ge,ge,ge,ge),ne=ge)},setLocked:function(ge){H=ge},setClear:function(ge,Ee,B,W,X){X===!0&&(ge*=W,Ee*=W,B*=W),oe.set(ge,Ee,B,W),Se.equals(oe)===!1&&(s.clearColor(ge,Ee,B,W),Se.copy(oe))},reset:function(){H=!1,ne=null,Se.set(-1,0,0,0)}}}function n(){let H=!1,oe=!1,ne=null,Se=null,ge=null;return{setReversed:function(Ee){if(oe!==Ee){let B=e.get("EXT_clip_control");Ee?B.clipControlEXT(B.LOWER_LEFT_EXT,B.ZERO_TO_ONE_EXT):B.clipControlEXT(B.LOWER_LEFT_EXT,B.NEGATIVE_ONE_TO_ONE_EXT),oe=Ee;let W=ge;ge=null,this.setClear(W)}},getReversed:function(){return oe},setTest:function(Ee){Ee?_e(s.DEPTH_TEST):He(s.DEPTH_TEST)},setMask:function(Ee){ne!==Ee&&!H&&(s.depthMask(Ee),ne=Ee)},setFunc:function(Ee){if(oe&&(Ee=rf[Ee]),Se!==Ee){switch(Ee){case No:s.depthFunc(s.NEVER);break;case Ho:s.depthFunc(s.ALWAYS);break;case Bo:s.depthFunc(s.LESS);break;case or:s.depthFunc(s.LEQUAL);break;case ko:s.depthFunc(s.EQUAL);break;case Oo:s.depthFunc(s.GEQUAL);break;case Vo:s.depthFunc(s.GREATER);break;case zo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Se=Ee}},setLocked:function(Ee){H=Ee},setClear:function(Ee){ge!==Ee&&(ge=Ee,oe&&(Ee=1-Ee),s.clearDepth(Ee))},reset:function(){H=!1,ne=null,Se=null,ge=null,oe=!1}}}function i(){let H=!1,oe=null,ne=null,Se=null,ge=null,Ee=null,B=null,W=null,X=null;return{setTest:function(ce){H||(ce?_e(s.STENCIL_TEST):He(s.STENCIL_TEST))},setMask:function(ce){oe!==ce&&!H&&(s.stencilMask(ce),oe=ce)},setFunc:function(ce,se,j){(ne!==ce||Se!==se||ge!==j)&&(s.stencilFunc(ce,se,j),ne=ce,Se=se,ge=j)},setOp:function(ce,se,j){(Ee!==ce||B!==se||W!==j)&&(s.stencilOp(ce,se,j),Ee=ce,B=se,W=j)},setLocked:function(ce){H=ce},setClear:function(ce){X!==ce&&(s.clearStencil(ce),X=ce)},reset:function(){H=!1,oe=null,ne=null,Se=null,ge=null,Ee=null,B=null,W=null,X=null}}}let r=new t,a=new n,o=new i,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,g=!1,p=null,y=null,_=null,v=null,T=null,S=null,b=null,M=new nt(0,0,0),U=0,P=!1,L=null,N=null,I=null,C=null,F=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,Z=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(z)[1]),R=Z>=1):z.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),R=Z>=2);let q=null,ee={},be=s.getParameter(s.SCISSOR_BOX),Ue=s.getParameter(s.VIEWPORT),k=new Ot().fromArray(be),te=new Ot().fromArray(Ue);function de(H,oe,ne,Se){let ge=new Uint8Array(4),Ee=s.createTexture();s.bindTexture(H,Ee),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let B=0;B<ne;B++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,Se,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage2D(oe+B,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge);return Ee}let fe={};fe[s.TEXTURE_2D]=de(s.TEXTURE_2D,s.TEXTURE_2D,1),fe[s.TEXTURE_CUBE_MAP]=de(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[s.TEXTURE_2D_ARRAY]=de(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),fe[s.TEXTURE_3D]=de(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(s.DEPTH_TEST),a.setFunc(or),De(!1),ve(dh),_e(s.CULL_FACE),pe(Ds);function _e(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function He(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function St(H,oe){return f[H]!==oe?(s.bindFramebuffer(H,oe),f[H]=oe,H===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=oe),H===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=oe),!0):!1}function Re(H,oe){let ne=m,Se=!1;if(H){ne=d.get(oe),ne===void 0&&(ne=[],d.set(oe,ne));let ge=H.textures;if(ne.length!==ge.length||ne[0]!==s.COLOR_ATTACHMENT0){for(let Ee=0,B=ge.length;Ee<B;Ee++)ne[Ee]=s.COLOR_ATTACHMENT0+Ee;ne.length=ge.length,Se=!0}}else ne[0]!==s.BACK&&(ne[0]=s.BACK,Se=!0);Se&&s.drawBuffers(ne)}function Ze(H){return x!==H?(s.useProgram(H),x=H,!0):!1}let je={[Ls]:s.FUNC_ADD,[wu]:s.FUNC_SUBTRACT,[Au]:s.FUNC_REVERSE_SUBTRACT};je[Ru]=s.MIN,je[Pu]=s.MAX;let ae={[Cu]:s.ZERO,[Iu]:s.ONE,[Uu]:s.SRC_COLOR,[mh]:s.SRC_ALPHA,[Bu]:s.SRC_ALPHA_SATURATE,[Nu]:s.DST_COLOR,[Lu]:s.DST_ALPHA,[Du]:s.ONE_MINUS_SRC_COLOR,[gh]:s.ONE_MINUS_SRC_ALPHA,[Hu]:s.ONE_MINUS_DST_COLOR,[Fu]:s.ONE_MINUS_DST_ALPHA,[ku]:s.CONSTANT_COLOR,[Ou]:s.ONE_MINUS_CONSTANT_COLOR,[Vu]:s.CONSTANT_ALPHA,[zu]:s.ONE_MINUS_CONSTANT_ALPHA};function pe(H,oe,ne,Se,ge,Ee,B,W,X,ce){if(H===Ds){g===!0&&(He(s.BLEND),g=!1);return}if(g===!1&&(_e(s.BLEND),g=!0),H!==Tu){if(H!==p||ce!==P){if((y!==Ls||T!==Ls)&&(s.blendEquation(s.FUNC_ADD),y=Ls,T=Ls),ce)switch(H){case Er:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case uh:s.blendFunc(s.ONE,s.ONE);break;case fh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ph:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:tt("WebGLState: Invalid blending: ",H);break}else switch(H){case Er:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case uh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case fh:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",H);break}_=null,v=null,S=null,b=null,M.set(0,0,0),U=0,p=H,P=ce}return}ge=ge||oe,Ee=Ee||ne,B=B||Se,(oe!==y||ge!==T)&&(s.blendEquationSeparate(je[oe],je[ge]),y=oe,T=ge),(ne!==_||Se!==v||Ee!==S||B!==b)&&(s.blendFuncSeparate(ae[ne],ae[Se],ae[Ee],ae[B]),_=ne,v=Se,S=Ee,b=B),(W.equals(M)===!1||X!==U)&&(s.blendColor(W.r,W.g,W.b,X),M.copy(W),U=X),p=H,P=!1}function me(H,oe){H.side===pn?He(s.CULL_FACE):_e(s.CULL_FACE);let ne=H.side===fn;oe&&(ne=!ne),De(ne),H.blending===Er&&H.transparent===!1?pe(Ds):pe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Se=H.stencilWrite;o.setTest(Se),Se&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ce(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):He(s.SAMPLE_ALPHA_TO_COVERAGE)}function De(H){L!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),L=H)}function ve(H){H!==Mu?(_e(s.CULL_FACE),H!==N&&(H===dh?s.cullFace(s.BACK):H===Su?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):He(s.CULL_FACE),N=H}function ke(H){H!==I&&(R&&s.lineWidth(H),I=H)}function Ce(H,oe,ne){H?(_e(s.POLYGON_OFFSET_FILL),(C!==oe||F!==ne)&&(C=oe,F=ne,a.getReversed()&&(oe=-oe,ne=-ne),s.polygonOffset(oe,ne))):He(s.POLYGON_OFFSET_FILL)}function Ke(H){H?_e(s.SCISSOR_TEST):He(s.SCISSOR_TEST)}function pt(H){H===void 0&&(H=s.TEXTURE0+G-1),q!==H&&(s.activeTexture(H),q=H)}function Mt(H,oe,ne){ne===void 0&&(q===null?ne=s.TEXTURE0+G-1:ne=q);let Se=ee[ne];Se===void 0&&(Se={type:void 0,texture:void 0},ee[ne]=Se),(Se.type!==H||Se.texture!==oe)&&(q!==ne&&(s.activeTexture(ne),q=ne),s.bindTexture(H,oe||fe[H]),Se.type=H,Se.texture=oe)}function V(){let H=ee[q];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function zt(){try{s.compressedTexImage2D(...arguments)}catch(H){tt("WebGLState:",H)}}function dt(){try{s.compressedTexImage3D(...arguments)}catch(H){tt("WebGLState:",H)}}function mt(){try{s.texSubImage2D(...arguments)}catch(H){tt("WebGLState:",H)}}function Te(){try{s.texSubImage3D(...arguments)}catch(H){tt("WebGLState:",H)}}function Bt(){try{s.compressedTexSubImage2D(...arguments)}catch(H){tt("WebGLState:",H)}}function Ye(){try{s.compressedTexSubImage3D(...arguments)}catch(H){tt("WebGLState:",H)}}function et(){try{s.texStorage2D(...arguments)}catch(H){tt("WebGLState:",H)}}function D(){try{s.texStorage3D(...arguments)}catch(H){tt("WebGLState:",H)}}function w(){try{s.texImage2D(...arguments)}catch(H){tt("WebGLState:",H)}}function Y(){try{s.texImage3D(...arguments)}catch(H){tt("WebGLState:",H)}}function ue(H){return u[H]!==void 0?u[H]:s.getParameter(H)}function he(H,oe){u[H]!==oe&&(s.pixelStorei(H,oe),u[H]=oe)}function Me(H){k.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),k.copy(H))}function we(H){te.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),te.copy(H))}function ie(H,oe){let ne=l.get(oe);ne===void 0&&(ne=new WeakMap,l.set(oe,ne));let Se=ne.get(H);Se===void 0&&(Se=s.getUniformBlockIndex(oe,H.name),s.uniformBlockBinding(oe,Se,Se),ne.set(H,Se))}function re(H,oe,ne){let ge=l.get(oe).get(H);c[ge]!==ne&&(s.bindBufferBase(s.UNIFORM_BUFFER,ge,ne),c[ge]=ne)}function xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,ee={},f={},c={},d=new WeakMap,m=[],x=null,g=!1,p=null,y=null,_=null,v=null,T=null,S=null,b=null,M=new nt(0,0,0),U=0,P=!1,L=null,N=null,I=null,C=null,F=null,k.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:He,bindFramebuffer:St,drawBuffers:Re,useProgram:Ze,setBlending:pe,setMaterial:me,setFlipSided:De,setCullFace:ve,setLineWidth:ke,setPolygonOffset:Ce,setScissorTest:Ke,activeTexture:pt,bindTexture:Mt,unbindTexture:V,compressedTexImage2D:zt,compressedTexImage3D:dt,texImage2D:w,texImage3D:Y,pixelStorei:he,getParameter:ue,updateUBOMapping:ie,uniformBlockBinding:re,texStorage2D:et,texStorage3D:D,texSubImage2D:mt,texSubImage3D:Te,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Ye,scissor:Me,viewport:we,reset:xe}}function Dy(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(D=>m.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,w){return g?new OffscreenCanvas(D,w):ra("canvas")}function y(D,w,Y){let ue=1,he=et(D);if((he.width>Y||he.height>Y)&&(ue=Y/Math.max(he.width,he.height)),ue<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Me=Math.floor(ue*he.width),we=Math.floor(ue*he.height);f===void 0&&(f=p(Me,we));let ie=w?p(Me,we):f;return ie.width=Me,ie.height=we,ie.getContext("2d").drawImage(D,0,0,Me,we),Qe("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Me+"x"+we+")."),ie}else return"data"in D&&Qe("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),D;return D}function _(D){return D.generateMipmaps}function v(D){s.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(D,w,Y,ue,he,Me=!1){if(D!==null){if(s[D]!==void 0)return s[D];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let we;ue&&(we=e.get("EXT_texture_norm16"),we||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=w;if(w===s.RED&&(Y===s.FLOAT&&(ie=s.R32F),Y===s.HALF_FLOAT&&(ie=s.R16F),Y===s.UNSIGNED_BYTE&&(ie=s.R8),Y===s.UNSIGNED_SHORT&&we&&(ie=we.R16_EXT),Y===s.SHORT&&we&&(ie=we.R16_SNORM_EXT)),w===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ie=s.R8UI),Y===s.UNSIGNED_SHORT&&(ie=s.R16UI),Y===s.UNSIGNED_INT&&(ie=s.R32UI),Y===s.BYTE&&(ie=s.R8I),Y===s.SHORT&&(ie=s.R16I),Y===s.INT&&(ie=s.R32I)),w===s.RG&&(Y===s.FLOAT&&(ie=s.RG32F),Y===s.HALF_FLOAT&&(ie=s.RG16F),Y===s.UNSIGNED_BYTE&&(ie=s.RG8),Y===s.UNSIGNED_SHORT&&we&&(ie=we.RG16_EXT),Y===s.SHORT&&we&&(ie=we.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ie=s.RG8UI),Y===s.UNSIGNED_SHORT&&(ie=s.RG16UI),Y===s.UNSIGNED_INT&&(ie=s.RG32UI),Y===s.BYTE&&(ie=s.RG8I),Y===s.SHORT&&(ie=s.RG16I),Y===s.INT&&(ie=s.RG32I)),w===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),Y===s.UNSIGNED_INT&&(ie=s.RGB32UI),Y===s.BYTE&&(ie=s.RGB8I),Y===s.SHORT&&(ie=s.RGB16I),Y===s.INT&&(ie=s.RGB32I)),w===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),Y===s.UNSIGNED_INT&&(ie=s.RGBA32UI),Y===s.BYTE&&(ie=s.RGBA8I),Y===s.SHORT&&(ie=s.RGBA16I),Y===s.INT&&(ie=s.RGBA32I)),w===s.RGB&&(Y===s.UNSIGNED_SHORT&&we&&(ie=we.RGB16_EXT),Y===s.SHORT&&we&&(ie=we.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(ie=s.R11F_G11F_B10F)),w===s.RGBA){let re=Me?sa:_t.getTransfer(he);Y===s.FLOAT&&(ie=s.RGBA32F),Y===s.HALF_FLOAT&&(ie=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(ie=re===Pt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&we&&(ie=we.RGBA16_EXT),Y===s.SHORT&&we&&(ie=we.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function b(D,w){let Y;return D?w===null||w===$n||w===Ns?Y=s.DEPTH24_STENCIL8:w===ni?Y=s.DEPTH32F_STENCIL8:w===wr&&(Y=s.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===$n||w===Ns?Y=s.DEPTH_COMPONENT24:w===ni?Y=s.DEPTH_COMPONENT32F:w===wr&&(Y=s.DEPTH_COMPONENT16),Y}function M(D,w){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==cn&&D.minFilter!==ln?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function U(D){let w=new WeakRef(D);n.get(D).__ref=w,m.add(w),x.register(D,w,w)}function P(D){let w=n.get(D).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function L(D){I(D.target)}function N(D){C(D.target)}function I(D){D.removeEventListener("dispose",L),P(D),G(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function C(D){D.removeEventListener("dispose",N),P(D),Z(D)}function F(){for(let D of m){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?C(w):I(w))}m.clear(),u.clear()}function G(D){let w=n.get(D);if(w.__webglInit===void 0)return;let Y=D.source,ue=d.get(Y);if(ue){let he=ue[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&R(D),Object.keys(ue).length===0&&d.delete(Y)}n.remove(D)}function R(D){let w=n.get(D);s.deleteTexture(w.__webglTexture);let Y=D.source,ue=d.get(Y);delete ue[w.__cacheKey],a.memory.textures--}function Z(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=D.depthTexture;if(Y&&Y.renderTarget===D&&I(Y),D.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(w.__webglFramebuffer[he]))for(let Me=0;Me<w.__webglFramebuffer[he].length;Me++)s.deleteFramebuffer(w.__webglFramebuffer[he][Me]);else s.deleteFramebuffer(w.__webglFramebuffer[he]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[he])}else{if(Array.isArray(w.__webglFramebuffer))for(let he=0;he<w.__webglFramebuffer.length;he++)s.deleteFramebuffer(w.__webglFramebuffer[he]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let he=0;he<w.__webglColorRenderbuffer.length;he++)w.__webglColorRenderbuffer[he]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[he]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ue=D.textures;for(let he=0,Me=ue.length;he<Me;he++){let we=n.get(ue[he]);we.__webglTexture&&(s.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(ue[he])}n.remove(D)}let z=0;function q(){z=0}function ee(){return z}function be(D){z=D}function Ue(){let D=z;return D>=i.maxTextures&&Qe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),z+=1,D}function k(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function te(D,w){let Y=n.get(D);if(D.isVideoTexture&&Bt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){let ue=D.image;if(ue===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{me(Y,D,w);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+w)}function de(D,w){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){me(Y,D,w);return}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+w)}function fe(D,w){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){me(Y,D,w);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+w)}function _e(D,w){let Y=n.get(D);if(D.version>0&&Y.__version!==D.version){De(Y,D,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+w)}let He={[cr]:s.REPEAT,[_i]:s.CLAMP_TO_EDGE,[Go]:s.MIRRORED_REPEAT},St={[cn]:s.NEAREST,[Xu]:s.NEAREST_MIPMAP_NEAREST,[Na]:s.NEAREST_MIPMAP_LINEAR,[ln]:s.LINEAR,[xc]:s.LINEAR_MIPMAP_NEAREST,[Vi]:s.LINEAR_MIPMAP_LINEAR},Re={[Ju]:s.NEVER,[Lh]:s.ALWAYS,[qu]:s.LESS,[Uh]:s.LEQUAL,[Zu]:s.EQUAL,[Dh]:s.GEQUAL,[ju]:s.GREATER,[Ku]:s.NOTEQUAL};function Ze(D,w){if(w.type===ni&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ln||w.magFilter===xc||w.magFilter===Na||w.magFilter===Vi||w.minFilter===ln||w.minFilter===xc||w.minFilter===Na||w.minFilter===Vi)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,He[w.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,He[w.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,He[w.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,St[w.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,St[w.minFilter]),w.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Re[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==Na&&w.minFilter!==Vi||w.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function je(D,w){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",L),U(w));let ue=w.source,he=d.get(ue);he===void 0&&(he={},d.set(ue,he));let Me=k(w);if(Me!==D.__cacheKey){he[Me]===void 0&&(he[Me]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),he[Me].usedTimes++;let we=he[D.__cacheKey];we!==void 0&&(he[D.__cacheKey].usedTimes--,we.usedTimes===0&&R(w)),D.__cacheKey=Me,D.__webglTexture=he[Me].texture}return Y}function ae(D,w,Y){return Math.floor(Math.floor(D/Y)/w)}function pe(D,w,Y,ue){let Me=D.updateRanges;if(Me.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,Y,ue,w.data);else{Me.sort((H,oe)=>H.start-oe.start);let we=0;for(let H=1;H<Me.length;H++){let oe=Me[we],ne=Me[H],Se=oe.start+oe.count,ge=ae(ne.start,w.width,4),Ee=ae(oe.start,w.width,4);ne.start<=Se+1&&ge===Ee&&ae(ne.start+ne.count-1,w.width,4)===ge?oe.count=Math.max(oe.count,ne.start+ne.count-oe.start):(++we,Me[we]=ne)}Me.length=we+1;let ie=t.getParameter(s.UNPACK_ROW_LENGTH),re=t.getParameter(s.UNPACK_SKIP_PIXELS),xe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let H=0,oe=Me.length;H<oe;H++){let ne=Me[H],Se=Math.floor(ne.start/4),ge=Math.ceil(ne.count/4),Ee=Se%w.width,B=Math.floor(Se/w.width),W=ge,X=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,B),t.texSubImage2D(s.TEXTURE_2D,0,Ee,B,W,X,Y,ue,w.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ie),t.pixelStorei(s.UNPACK_SKIP_PIXELS,re),t.pixelStorei(s.UNPACK_SKIP_ROWS,xe)}}function me(D,w,Y){let ue=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=s.TEXTURE_3D);let he=je(D,w),Me=w.source;t.bindTexture(ue,D.__webglTexture,s.TEXTURE0+Y);let we=n.get(Me);if(Me.version!==we.__version||he===!0){if(t.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let X=_t.getPrimaries(_t.workingColorSpace),ce=w.colorSpace===Gi?null:_t.getPrimaries(w.colorSpace),se=w.colorSpace===Gi||X===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let re=y(w.image,!1,i.maxTextureSize);re=Ye(w,re);let xe=r.convert(w.format,w.colorSpace),H=r.convert(w.type),oe=S(w.internalFormat,xe,H,w.normalized,w.colorSpace,w.isVideoTexture);Ze(ue,w);let ne,Se=w.mipmaps,ge=w.isVideoTexture!==!0,Ee=we.__version===void 0||he===!0,B=Me.dataReady,W=M(w,re);if(w.isDepthTexture)oe=b(w.format===zi,w.type),Ee&&(ge?t.texStorage2D(s.TEXTURE_2D,1,oe,re.width,re.height):t.texImage2D(s.TEXTURE_2D,0,oe,re.width,re.height,0,xe,H,null));else if(w.isDataTexture)if(Se.length>0){ge&&Ee&&t.texStorage2D(s.TEXTURE_2D,W,oe,Se[0].width,Se[0].height);for(let X=0,ce=Se.length;X<ce;X++)ne=Se[X],ge?B&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,ne.width,ne.height,xe,H,ne.data):t.texImage2D(s.TEXTURE_2D,X,oe,ne.width,ne.height,0,xe,H,ne.data);w.generateMipmaps=!1}else ge?(Ee&&t.texStorage2D(s.TEXTURE_2D,W,oe,re.width,re.height),B&&pe(w,re,xe,H)):t.texImage2D(s.TEXTURE_2D,0,oe,re.width,re.height,0,xe,H,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ge&&Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,W,oe,Se[0].width,Se[0].height,re.depth);for(let X=0,ce=Se.length;X<ce;X++)if(ne=Se[X],w.format!==fi)if(xe!==null)if(ge){if(B)if(w.layerUpdates.size>0){let se=Wh(ne.width,ne.height,w.format,w.type);for(let j of w.layerUpdates){let Fe=ne.data.subarray(j*se/ne.data.BYTES_PER_ELEMENT,(j+1)*se/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,j,ne.width,ne.height,1,xe,Fe)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ne.width,ne.height,re.depth,xe,ne.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,oe,ne.width,ne.height,re.depth,0,ne.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?B&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ne.width,ne.height,re.depth,xe,H,ne.data):t.texImage3D(s.TEXTURE_2D_ARRAY,X,oe,ne.width,ne.height,re.depth,0,xe,H,ne.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ge&&Ee&&t.texStorage2D(s.TEXTURE_2D,W,oe,Se[0].width,Se[0].height);for(let X=0,ce=Se.length;X<ce;X++)ne=Se[X],w.format!==fi?xe!==null?ge?B&&t.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,ne.width,ne.height,xe,ne.data):t.compressedTexImage2D(s.TEXTURE_2D,X,oe,ne.width,ne.height,0,ne.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?B&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,ne.width,ne.height,xe,H,ne.data):t.texImage2D(s.TEXTURE_2D,X,oe,ne.width,ne.height,0,xe,H,ne.data)}else if(w.isDataArrayTexture)if(ge){if(Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,W,oe,re.width,re.height,re.depth),B)if(w.layerUpdates.size>0){let X=Wh(re.width,re.height,w.format,w.type);for(let ce of w.layerUpdates){let se=re.data.subarray(ce*X/re.data.BYTES_PER_ELEMENT,(ce+1)*X/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,re.width,re.height,1,xe,H,se)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,xe,H,re.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,oe,re.width,re.height,re.depth,0,xe,H,re.data);else if(w.isData3DTexture)ge?(Ee&&t.texStorage3D(s.TEXTURE_3D,W,oe,re.width,re.height,re.depth),B&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,xe,H,re.data)):t.texImage3D(s.TEXTURE_3D,0,oe,re.width,re.height,re.depth,0,xe,H,re.data);else if(w.isFramebufferTexture){if(Ee)if(ge)t.texStorage2D(s.TEXTURE_2D,W,oe,re.width,re.height);else{let X=re.width,ce=re.height;for(let se=0;se<W;se++)t.texImage2D(s.TEXTURE_2D,se,oe,X,ce,0,xe,H,null),X>>=1,ce>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let X=s.canvas;if(X.hasAttribute("layoutsubtree")||X.setAttribute("layoutsubtree","true"),re.parentNode!==X){X.appendChild(re),u.add(w),X.onpaint=ce=>{let se=ce.changedElements;for(let j of u)se.includes(j.image)&&(j.needsUpdate=!0)},X.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,re);else{let se=s.RGBA,j=s.RGBA,Fe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,se,j,Fe,re)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Se.length>0){if(ge&&Ee){let X=et(Se[0]);t.texStorage2D(s.TEXTURE_2D,W,oe,X.width,X.height)}for(let X=0,ce=Se.length;X<ce;X++)ne=Se[X],ge?B&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,xe,H,ne):t.texImage2D(s.TEXTURE_2D,X,oe,xe,H,ne);w.generateMipmaps=!1}else if(ge){if(Ee){let X=et(re);t.texStorage2D(s.TEXTURE_2D,W,oe,X.width,X.height)}B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,xe,H,re)}else t.texImage2D(s.TEXTURE_2D,0,oe,xe,H,re);_(w)&&w.mipmapsAutoUpdate===!0&&v(ue),we.__version=Me.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function De(D,w,Y){if(w.image.length!==6)return;let ue=je(D,w),he=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+Y);let Me=n.get(he);if(he.version!==Me.__version||ue===!0){t.activeTexture(s.TEXTURE0+Y);let we=_t.getPrimaries(_t.workingColorSpace),ie=w.colorSpace===Gi?null:_t.getPrimaries(w.colorSpace),re=w.colorSpace===Gi||we===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let xe=w.isCompressedTexture||w.image[0].isCompressedTexture,H=w.image[0]&&w.image[0].isDataTexture,oe=[];for(let j=0;j<6;j++)!xe&&!H?oe[j]=y(w.image[j],!0,i.maxCubemapSize):oe[j]=H?w.image[j].image:w.image[j],oe[j]=Ye(w,oe[j]);let ne=oe[0],Se=r.convert(w.format,w.colorSpace),ge=r.convert(w.type),Ee=S(w.internalFormat,Se,ge,w.normalized,w.colorSpace),B=w.isVideoTexture!==!0,W=Me.__version===void 0||ue===!0,X=he.dataReady,ce=M(w,ne);Ze(s.TEXTURE_CUBE_MAP,w);let se;if(w.isDepthTexture){if(Ee=b(w.format===zi,w.type),W)if(B)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ee,ne.width,ne.height);else for(let j=0;j<6;j++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ee,ne.width,ne.height,0,Se,ge,null)}else if(xe){B&&W&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,Ee,ne.width,ne.height);for(let j=0;j<6;j++){se=oe[j].mipmaps;for(let Fe=0;Fe<se.length;Fe++){let Je=se[Fe];w.format!==fi?Se!==null?B?X&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Fe,0,0,Je.width,Je.height,Se,Je.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Fe,Ee,Je.width,Je.height,0,Je.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Fe,0,0,Je.width,Je.height,Se,ge,Je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Fe,Ee,Je.width,Je.height,0,Se,ge,Je.data)}}}else{if(se=w.mipmaps,B&&W){se.length>0&&ce++;let j=et(oe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,Ee,j.width,j.height)}for(let j=0;j<6;j++)if(H){B?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,oe[j].width,oe[j].height,Se,ge,oe[j].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ee,oe[j].width,oe[j].height,0,Se,ge,oe[j].data);for(let Fe=0;Fe<se.length;Fe++){let ct=se[Fe].image[j].image;B?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Fe+1,0,0,ct.width,ct.height,Se,ge,ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Fe+1,Ee,ct.width,ct.height,0,Se,ge,ct.data)}}else{B?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Se,ge,oe[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ee,Se,ge,oe[j]);for(let Fe=0;Fe<se.length;Fe++){let Je=se[Fe];B?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Fe+1,0,0,Se,ge,Je.image[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Fe+1,Ee,Se,ge,Je.image[j])}}}_(w)&&w.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),Me.__version=he.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ve(D,w,Y,ue,he,Me){let we=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),re=S(Y.internalFormat,we,ie,Y.normalized,Y.colorSpace),xe=n.get(w),H=n.get(Y);if(H.__renderTarget=w,!xe.__hasExternalTextures){let oe=Math.max(1,w.width>>Me),ne=Math.max(1,w.height>>Me);he===s.TEXTURE_3D||he===s.TEXTURE_2D_ARRAY?t.texImage3D(he,Me,re,oe,ne,w.depth,0,we,ie,null):t.texImage2D(he,Me,re,oe,ne,0,we,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Te(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,he,H.__webglTexture,0,mt(w)):(he===s.TEXTURE_2D||he>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ue,he,H.__webglTexture,Me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(D,w,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,D),w.depthBuffer){let ue=w.depthTexture,he=ue&&ue.isDepthTexture?ue.type:null,Me=b(w.stencilBuffer,he),we=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Te(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt(w),Me,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt(w),Me,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Me,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,we,s.RENDERBUFFER,D)}else{let ue=w.textures;for(let he=0;he<ue.length;he++){let Me=ue[he],we=r.convert(Me.format,Me.colorSpace),ie=r.convert(Me.type),re=S(Me.internalFormat,we,ie,Me.normalized,Me.colorSpace);Te(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt(w),re,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt(w),re,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,re,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(D,w,Y){let ue=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(w.depthTexture);he.__renderTarget=w;let Me=ue?w.depthTexture.image[0]:w.depthTexture.image;(!he.__webglTexture||Me.width!==w.width||Me.height!==w.height)&&(Me.width=w.width,Me.height=w.height,w.depthTexture.needsUpdate=!0),ue?_e(w.depthTexture,0):te(w.depthTexture,0);let we=he.__webglTexture,ie=mt(w),re=ue?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,xe=w.depthTexture.format===zi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===ki)Te(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,re,we,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,xe,re,we,0);else if(w.depthTexture.format===zi)Te(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,re,we,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,xe,re,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(D){let w=n.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let ue=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ue){let he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ue.removeEventListener("dispose",he)};ue.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=ue}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let ue=0;ue<6;ue++)Ce(w.__webglFramebuffer[ue],D,ue);else D.texture.mipmaps.length>0?Ce(w.__webglFramebuffer[0],D,0):Ce(w.__webglFramebuffer,D,0);else if(Y){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]===void 0)w.__webglDepthbuffer[ue]=s.createRenderbuffer(),ke(w.__webglDepthbuffer[ue],D,!1);else{let he=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=w.__webglDepthbuffer[ue];s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,Me)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ke(w.__webglDepthbuffer,D,!1);else{let he=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,Me)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(D,w,Y){let ue=n.get(D);w!==void 0&&ve(ue.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Ke(D)}function Mt(D){let w=D.texture,Y=n.get(D),ue=n.get(w);D.addEventListener("dispose",N),U(D);let he=D.textures,Me=D.isWebGLCubeRenderTarget===!0,we=he.length>1;if(we||(ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture()),ue.__version=w.version,a.memory.textures++),Me){Y.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0){Y.__webglFramebuffer[ie]=[];for(let re=0;re<w.mipmaps.length;re++)Y.__webglFramebuffer[ie][re]=s.createFramebuffer()}else Y.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)Y.__webglFramebuffer[ie]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(we)for(let ie=0,re=he.length;ie<re;ie++){let xe=n.get(he[ie]);xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&Te(D)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ie=0;ie<he.length;ie++){let re=he[ie];Y.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[ie]);let xe=r.convert(re.format,re.colorSpace),H=r.convert(re.type),oe=S(re.internalFormat,xe,H,re.normalized,re.colorSpace,D.isXRRenderTarget===!0),ne=mt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,oe,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,Y.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),ke(Y.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Me){t.bindTexture(s.TEXTURE_CUBE_MAP,ue.__webglTexture),Ze(s.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)ve(Y.__webglFramebuffer[ie][re],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re);else ve(Y.__webglFramebuffer[ie],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);_(w)?v(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ie=0,re=he.length;ie<re;ie++){let xe=he[ie],H=n.get(xe),oe=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(oe,H.__webglTexture),Ze(oe,xe),ve(Y.__webglFramebuffer,D,xe,s.COLOR_ATTACHMENT0+ie,oe,0),_(xe)&&v(oe)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ie=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,ue.__webglTexture),Ze(ie,w),w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)ve(Y.__webglFramebuffer[re],D,w,s.COLOR_ATTACHMENT0,ie,re);else ve(Y.__webglFramebuffer,D,w,s.COLOR_ATTACHMENT0,ie,0);_(w)?v(ie):w.mipmaps.length>0&&s.texParameteri(ie,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Ke(D)}function V(D){let w=D.textures;for(let Y=0,ue=w.length;Y<ue;Y++){let he=w[Y];if(_(he)&&he.mipmapsAutoUpdate===!0){let Me=T(D),we=n.get(he).__webglTexture;t.bindTexture(Me,we),v(Me),t.unbindTexture()}}}let zt=[];function dt(D){if(D.samples>0){if(Te(D)===!1){let w=D.textures,Y=D.width,ue=D.height,he=s.COLOR_BUFFER_BIT,Me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=n.get(D),ie=w.length>1;if(ie)for(let xe=0;xe<w.length;xe++)t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let xe=0;xe<w.length;xe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(he|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(he|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,we.__webglColorRenderbuffer[xe]);let H=n.get(w[xe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,H,0)}s.blitFramebuffer(0,0,Y,ue,0,0,Y,ue,he,s.NEAREST),c===!0&&(zt.length=0,zt.push(s.COLOR_ATTACHMENT0+xe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&zt.push(Me),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let xe=0;xe<w.length;xe++){t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,we.__webglColorRenderbuffer[xe]);let H=n.get(w[xe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,H,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let w=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function mt(D){return Math.min(i.maxSamples,D.samples)}function Te(D){let w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Bt(D){let w=a.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function Ye(D,w){let Y=D.colorSpace,ue=D.format,he=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==ia&&Y!==Gi&&(_t.getTransfer(Y)===Pt?(ue!==fi||he!==Hn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",Y)),w}function et(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=Ue,this.resetTextureUnits=q,this.getTextureUnits=ee,this.setTextureUnits=be,this.setTexture2D=te,this.setTexture2DArray=de,this.setTexture3D=fe,this.setTextureCube=_e,this.rebindTextures=pt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Te,this.dispose=F}function Ly(s,e){function t(n,i=Gi){let r,a=_t.getTransfer(i);if(n===Hn)return s.UNSIGNED_BYTE;if(n===yc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===wh)return s.BYTE;if(n===Ah)return s.SHORT;if(n===wr)return s.UNSIGNED_SHORT;if(n===bc)return s.INT;if(n===$n)return s.UNSIGNED_INT;if(n===ni)return s.FLOAT;if(n===Yn)return s.HALF_FLOAT;if(n===Ch)return s.ALPHA;if(n===Ih)return s.RGB;if(n===fi)return s.RGBA;if(n===ki)return s.DEPTH_COMPONENT;if(n===zi)return s.DEPTH_STENCIL;if(n===vc)return s.RED;if(n===Mc)return s.RED_INTEGER;if(n===ps)return s.RG;if(n===Sc)return s.RG_INTEGER;if(n===Ec)return s.RGBA_INTEGER;if(n===Ha||n===Ba||n===ka||n===Oa)if(a===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===wc||n===Ac||n===Rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pc||n===Cc||n===Ic||n===Uc||n===Dc||n===Va||n===Lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pc||n===Cc)return a===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uc)return r.COMPRESSED_R11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Va)return r.COMPRESSED_RG11_EAC;if(n===Lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fc||n===Nc||n===Hc||n===Bc||n===kc||n===Oc||n===Vc||n===zc||n===Gc||n===Wc||n===Xc||n===$c||n===Yc||n===Qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jc||n===qc||n===Zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jc)return a===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Kc||n===za||n===el)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ny=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ln({vertexShader:Fy,fragmentShader:Ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends di{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Kh,p={},y=t.getContextAttributes(),_=null,v=null,T=[],S=[],b=new le,M=null,U=null,P=new vn;P.viewport=new Ot;let L=new vn;L.viewport=new Ot;let N=[P,L],I=new pc,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let te=T[k];return te===void 0&&(te=new pr,T[k]=te),te.getTargetRaySpace()},this.getControllerGrip=function(k){let te=T[k];return te===void 0&&(te=new pr,T[k]=te),te.getGripSpace()},this.getHand=function(k){let te=T[k];return te===void 0&&(te=new pr,T[k]=te),te.getHandSpace()};function G(k){let te=S.indexOf(k.inputSource);if(te===-1)return;let de=T[te];de!==void 0&&(de.update(k.inputSource,k.frame,l||a),de.dispatchEvent({type:k.type,data:k.inputSource}))}function R(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",Z);for(let k=0;k<T.length;k++){let te=S[k];te!==null&&(S[k]=null,T[k].disconnect(te))}C=null,F=null,g.reset();for(let k in p)delete p[k];if(e.setRenderTarget(_),d=null,f=null,u=null,i=null,v=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),U!==null){let k=U.camera;k.fov=U.fov,k.zoom=U.zoom,k.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",R),i.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,fe=null,_e=null;y.depth&&(_e=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?zi:ki,fe=y.stencil?Ns:$n);let He={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(He),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Un(f.textureWidth,f.textureHeight,{format:fi,type:Hn,depthTexture:new ui(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,de),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Un(d.framebufferWidth,d.framebufferHeight,{format:fi,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Ue.setContext(i),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(k){for(let te=0;te<k.removed.length;te++){let de=k.removed[te],fe=S.indexOf(de);fe>=0&&(S[fe]=null,T[fe].disconnect(de))}for(let te=0;te<k.added.length;te++){let de=k.added[te],fe=S.indexOf(de);if(fe===-1){for(let He=0;He<T.length;He++)if(He>=S.length){S.push(de),fe=He;break}else if(S[He]===null){S[He]=de,fe=He;break}if(fe===-1)break}let _e=T[fe];_e&&_e.connect(de)}}function z(k,te){te===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(te.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let te=k.near,de=k.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(de=g.depthFar)),I.near=L.near=P.near=te,I.far=L.far=P.far=de,(C!==I.near||F!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),C=I.near,F=I.far),I.layers.mask=k.layers.mask|6,P.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let fe=k.parent,_e=I.cameras;z(I,fe);for(let He=0;He<_e.length;He++)z(_e[He],fe);I.projectionMatrix.copy(P.projectionMatrix),I.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&k.isPerspectiveCamera&&(U={camera:k,fov:k.fov,zoom:k.zoom}),q(k,I,fe)};function q(k,te,de){de===null?k.matrix.copy(te.matrixWorld):(k.matrix.copy(de.matrixWorld),k.matrix.invert(),k.matrix.multiply(te.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(te.projectionMatrix),k.projectionMatrixInverse.copy(te.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=dr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(k){return p[k]};let ee=null;function be(k,te){if(h=te.getViewerPose(l||a),m=te,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let fe=!1;de.length!==I.cameras.length&&(I.cameras.length=0,fe=!0);for(let Re=0;Re<de.length;Re++){let Ze=de[Re],je=null;if(d!==null)je=d.getViewport(Ze);else{let pe=u.getViewSubImage(f,Ze);je=pe.viewport,Re===0&&(e.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(v))}let ae=N[Re];ae===void 0&&(ae=new vn,ae.layers.enable(Re),ae.viewport=new Ot,N[Re]=ae),ae.matrix.fromArray(Ze.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Ze.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(je.x,je.y,je.width,je.height),Re===0&&(I.matrix.copy(ae.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),fe===!0&&I.cameras.push(ae)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Re=u.getDepthInformation(de[0]);Re&&Re.isValid&&Re.texture&&g.init(Re,i.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Re=0;Re<de.length;Re++){let Ze=de[Re].camera;if(Ze){let je=p[Ze];je||(je=new pa,p[Ze]=je);let ae=u.getCameraImage(Ze);je.sourceTexture=ae}}}}for(let de=0;de<T.length;de++){let fe=S[de],_e=T[de];fe!==null&&_e!==void 0&&_e.update(fe,te,l||a)}ee&&ee(k,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}let Ue=new Hf;Ue.setAnimationLoop(be),this.setAnimationLoop=function(k){ee=k},this.dispose=function(){}}},Hy=new lt,Yf=new st;Yf.set(-1,0,0,0,1,0,0,0,1);function By(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Vh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,_,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,y,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===fn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===fn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Yf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ky(s,e,t,n){let i={},r={};function a(y,_){let v=_.program;n.uniformBlockBinding(y,v,i[y.id])}function o(y,_){let v=i[y.id];v===void 0&&(m(y),v=c(y),i[y.id]=v,y.addEventListener("dispose",g));let T=_.program;n.updateUBOMapping(y,T);let S=e.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let _=s.createBuffer(),v=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,v,T),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function l(y){let _=i[y.id],v=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,b=v.length;S<b;S++){let M=v[S];if(Array.isArray(M))for(let U=0,P=M.length;U<P;U++)h(M[U],S,U,T);else h(M,S,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,_,v,T){if(f(y,_,v,T)===!0){let S=y.__offset,b=y.value;if(Array.isArray(b)){let M=0;for(let U=0;U<b.length;U++){let P=b[U],L=x(P,!0);u(P,y.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function u(y,_,v){typeof y=="number"||typeof y=="boolean"?_[v]=y:y.isMatrix3?(_[v]=y.elements[0],_[v+1]=y.elements[1],_[v+2]=y.elements[2],_[v+3]=0,_[v+4]=y.elements[3],_[v+5]=y.elements[4],_[v+6]=y.elements[5],_[v+7]=0,_[v+8]=y.elements[6],_[v+9]=y.elements[7],_[v+10]=y.elements[8],_[v+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-v),v):y.toArray(_,v)}function f(y,_,v,T){let S=y.value,b=_+"_"+v;if(Array.isArray(S)){T[b]===void 0&&(T[b]=[]);let M=T[b],U=!1;for(let P=0;P<S.length;P++)d(S[P],M,P)===!0&&(U=!0);return U}return d(S,T,b)}function d(y,_,v){if(_[v]===void 0)return typeof y=="number"||typeof y=="boolean"?_[v]=y:ArrayBuffer.isView(y)?_[v]=y.slice():_[v]=y.clone(),!0;{let T=_[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return _[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){let _=y.uniforms,v=0,T=16;for(let b=0,M=_.length;b<M;b++){let U=Array.isArray(_[b])?_[b]:[_[b]];for(let P=0,L=U.length;P<L;P++){let N=U[P],I=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(_[b])||Array.isArray(N.value),F=v;for(let R=0,Z=I.length;R<Z;R++){let z=I[R],q=x(z,C),ee=v%T,be=ee%q.boundary,Ue=ee+be;v+=be,Ue!==0&&T-Ue<q.storage&&(v+=T-Ue),R===0&&(F=v),v+=q.storage}let G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((v-F)/Float32Array.BYTES_PER_ELEMENT),N.__offset=F}}let S=v%T;return S>0&&(v+=T-S),y.__size=v,y.__cache={},this}function x(y,_){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let _=y.target;_.removeEventListener("dispose",g),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:p}}var Oy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function Vy(){return Ei===null&&(Ei=new ha(Oy,16,16,ps,Yn),Ei.name="DFG_LUT",Ei.minFilter=ln,Ei.magFilter=ln,Ei.wrapS=_i,Ei.wrapT=_i,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var al=class{constructor(e={}){let{canvas:t=tf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Hn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=d,g=new Set([Ec,Sc,Mc]),p=new Set([Hn,$n,wr,Ns,yc,_c]),y=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,S=null,b=[],M=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,N=null,I=null,C=null,F=null;this._outputColorSpace=Rn;let G=0,R=0,Z=null,z=-1,q=null,ee=new Ot,be=new Ot,Ue=null,k=new nt(0),te=0,de=t.width,fe=t.height,_e=1,He=null,St=null,Re=new Ot(0,0,de,fe),Ze=new Ot(0,0,de,fe),je=!1,ae=new rs,pe=new Qo,me=!1,De=!1,ve=new lt,ke=new E,Ce=new Ot,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function Mt(){return Z===null?_e:1}let V=n;function zt(A,O){return t.getContext(A,O)}let dt,mt,Te,Bt,Ye,et,D,w,Y,ue,he,Me,we,ie,re,xe,H,oe,ne,Se,ge,Ee,B;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",se,!1),t.addEventListener("webglcontextcreationerror",j,!1),V===null){let O="webgl2";if(V=zt(O,A),V===null)throw zt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}W()}catch(A){throw t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",j,!1),tt("WebGLRenderer: "+A.message),A}function W(){dt=new jb(V),dt.init(),ge=new Ly(V,dt),mt=new Vb(V,dt,e,ge),Te=new Uy(V,dt),mt.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),I=V.createFramebuffer(),C=V.createFramebuffer(),F=V.createFramebuffer(),Bt=new t1(V),Ye=new by,et=new Dy(V,dt,Te,Ye,mt,ge,Bt),D=new Zb(P),w=new ig(V),Ee=new kb(V,w),Y=new Kb(V,w,Bt,Ee),ue=new i1(V,Y,w,Ee,Bt),oe=new n1(V,mt,et),re=new zb(Ye),he=new xy(P,D,dt,mt,Ee,re),Me=new By(P,Ye),we=new _y,ie=new wy(dt),H=new Bb(P,D,Te,ue,m,c),xe=new Iy(P,ue,mt),B=new ky(V,Bt,mt,Te),ne=new Ob(V,dt,Bt),Se=new e1(V,dt,Bt),Bt.programs=he.programs,P.capabilities=mt,P.extensions=dt,P.properties=Ye,P.renderLists=we,P.shadowMap=xe,P.state=Te,P.info=Bt}x!==Hn&&(U=new r1(x,t.width,t.height,o,i,r));let X=new ed(P,V);this.xr=X,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=dt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=dt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(A){A!==void 0&&(_e=A,this.setSize(de,fe,!1))},this.getSize=function(A){return A.set(de,fe)},this.setSize=function(A,O,K=!0){if(X.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}de=A,fe=O,t.width=Math.floor(A*_e),t.height=Math.floor(O*_e),K===!0&&(t.style.width=A+"px",t.style.height=O+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(de*_e,fe*_e).floor()},this.setDrawingBufferSize=function(A,O,K){de=A,fe=O,_e=K,t.width=Math.floor(A*K),t.height=Math.floor(O*K),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(x===Hn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ee)},this.getViewport=function(A){return A.copy(Re)},this.setViewport=function(A,O,K,Q){A.isVector4?Re.set(A.x,A.y,A.z,A.w):Re.set(A,O,K,Q),Te.viewport(ee.copy(Re).multiplyScalar(Mt()).round())},this.getScissor=function(A){return A.copy(Ze)},this.setScissor=function(A,O,K,Q){A.isVector4?Ze.set(A.x,A.y,A.z,A.w):Ze.set(A,O,K,Q),Te.scissor(be.copy(Ze).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(A){Te.setScissorTest(je=A)},this.setOpaqueSort=function(A){He=A},this.setTransparentSort=function(A){St=A},this.getClearColor=function(A){return A.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,K=!0){let Q=0;if(A){let J=!1;if(Z!==null){let Pe=Z.texture.format;J=g.has(Pe)}if(J){let Pe=Z.texture.type,Oe=p.has(Pe),Ae=H.getClearColor(),Ne=H.getClearAlpha(),We=Ae.r,ot=Ae.g,bt=Ae.b;Oe?(y[0]=We,y[1]=ot,y[2]=bt,y[3]=Ne,V.clearBufferuiv(V.COLOR,0,y)):(_[0]=We,_[1]=ot,_[2]=bt,_[3]=Ne,V.clearBufferiv(V.COLOR,0,_))}else Q|=V.COLOR_BUFFER_BIT}O&&(Q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&V.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",j,!1),H.dispose(),we.dispose(),ie.dispose(),et.dispose(),Ye.dispose(),D.dispose(),ue.dispose(),Y.dispose(),Ee.dispose(),B.dispose(),he.dispose(),X.dispose(),X.removeEventListener("sessionstart",Ct),X.removeEventListener("sessionend",kt),Yt.stop()};function ce(A){A.preventDefault(),Nh("WebGLRenderer: Context Lost."),L=!0}function se(){Nh("WebGLRenderer: Context Restored."),L=!1;let A=Bt.autoReset,O=xe.enabled,K=xe.autoUpdate,Q=xe.needsUpdate,J=xe.type;W(),Bt.autoReset=A,xe.enabled=O,xe.autoUpdate=K,xe.needsUpdate=Q,xe.type=J}function j(A){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Fe(A){let O=A.target;O.removeEventListener("dispose",Fe),Je(O)}function Je(A){ct(A),Ye.remove(A)}function ct(A){let O=Ye.get(A).programs;O!==void 0&&(O.forEach(function(K){he.releaseProgram(K)}),A.isShaderMaterial&&he.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,K,Q,J,Pe){O===null&&(O=Ke);let Oe=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ae=Tm(A,O,K,Q,J);Te.setMaterial(Q,Oe);let Ne=K.index,We=1;if(Q.wireframe===!0){if(Ne=Y.getWireframeAttribute(K),Ne===void 0)return;We=2}let ot=K.drawRange,bt=K.attributes.position,Ve=ot.start*We,yt=(ot.start+ot.count)*We;Pe!==null&&(Ve=Math.max(Ve,Pe.start*We),yt=Math.min(yt,(Pe.start+Pe.count)*We)),Ne!==null?(Ve=Math.max(Ve,0),yt=Math.min(yt,Ne.count)):bt!=null&&(Ve=Math.max(Ve,0),yt=Math.min(yt,bt.count));let Qt=yt-Ve;if(Qt<0||Qt===1/0)return;Ee.setup(J,Q,Ae,K,Ne);let Ft,Lt=ne;if(Ne!==null&&(Ft=w.get(Ne),Lt=Se,Lt.setIndex(Ft)),J.isMesh)Q.wireframe===!0?(Te.setLineWidth(Q.wireframeLinewidth*Mt()),Lt.setMode(V.LINES)):Lt.setMode(V.TRIANGLES);else if(J.isLine){let xn=Q.linewidth;xn===void 0&&(xn=1),Te.setLineWidth(xn*Mt()),J.isLineSegments?Lt.setMode(V.LINES):J.isLineLoop?Lt.setMode(V.LINE_LOOP):Lt.setMode(V.LINE_STRIP)}else J.isPoints?Lt.setMode(V.POINTS):J.isSprite&&Lt.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let xn=J._multiDrawStarts,ze=J._multiDrawCounts,An=J._multiDrawCount,wt=Ne?w.get(Ne).bytesPerElement:1,vs=Ye.get(Q).currentProgram.getUniforms();for(let bn=0;bn<An;bn++)vs.setValue(V,"_gl_DrawID",bn),Lt.render(xn[bn]/wt,ze[bn])}else if(J.isInstancedMesh)Lt.renderInstances(Ve,Qt,J.count);else if(K.isInstancedBufferGeometry){let xn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ze=Math.min(K.instanceCount,xn);Lt.renderInstances(Ve,Qt,ze)}else Lt.render(Ve,Qt)};function xt(A,O,K,Q){N!==null&&A.isNodeMaterial&&N.setObject(Q,A),me===!0&&re.setState(A,K,!1),A.transparent===!0&&A.side===pn&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,Gr(A,O,Q),A.side=fs,A.needsUpdate=!0,Gr(A,O,Q),A.side=pn):Gr(A,O,Q)}this.compile=function(A,O,K=null){K===null&&(K=A),N!==null&&N.renderStart(A,O,K),S=ie.get(K),S.init(O),M.push(S),K.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),A!==K&&A.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),De=this.localClippingEnabled,me=re.init(this.clippingPlanes,De),me===!0&&re.setGlobalState(this.clippingPlanes,O),N!==null&&xe.render(S.state.shadowsArray,K,O);let Q=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Pe=J.material;if(Pe)if(Array.isArray(Pe))for(let Oe=0;Oe<Pe.length;Oe++){let Ae=Pe[Oe];xt(Ae,K,O,J),Q.add(Ae)}else xt(Pe,K,O,J),Q.add(Pe)}),S=M.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(A,O,K=null){let Q=this.compile(A,O,K);return new Promise(J=>{function Pe(){if(Q.forEach(function(Oe){let Ne=Ye.get(Oe).currentProgram;(Ne===void 0||Ne.isReady())&&Q.delete(Oe)}),Q.size===0){J(A);return}setTimeout(Pe,10)}dt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let qe=null;function Rt(A){qe&&qe(A)}function Ct(){Yt.stop()}function kt(){Yt.start()}let Yt=new Hf;Yt.setAnimationLoop(Rt),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(A){qe=A,X.setAnimationLoop(A),A===null?Yt.stop():Yt.start()},X.addEventListener("sessionstart",Ct),X.addEventListener("sessionend",kt),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(A,O);let K=X.enabled===!0&&X.isPresenting===!0,Q=U!==null&&(Z===null||K)&&U.begin(P,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(O),O=X.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,O,Z),S=ie.get(A,M.length),S.init(O),S.state.textureUnits=et.getTextureUnits(),M.push(S),ve.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?pe.setFromArrayCamera(O):ae.setFromProjectionMatrix(ve,ei,O.reversedDepth),De=this.localClippingEnabled,me=re.init(this.clippingPlanes,De),T=we.get(A,b.length),T.init(),b.push(T),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){let Oe=P.xr.getDepthSensingMesh();Oe!==null&&jn(Oe,O,-1/0,P.sortObjects)}jn(A,O,0,P.sortObjects),T.finish(),N!==null&&N.updateLights(S.state.lightsArray),P.sortObjects===!0&&T.sort(He,St),pt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,pt&&H.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),me===!0&&re.beginShadows();let J=S.state.shadowsArray;if(xe.render(J,A,O),me===!0&&re.endShadows(),(Q&&U.hasRenderPass())===!1){let Oe=T.opaque,Ae=T.transmissive;if(S.setupLights(),O.isArrayCamera){let Ne=O.cameras;if(Ae.length>0)for(let We=0,ot=Ne.length;We<ot;We++){let bt=Ne[We];_s(Oe,Ae,A,bt)}pt&&H.render(A);for(let We=0,ot=Ne.length;We<ot;We++){let bt=Ne[We];co(T,A,bt,bt.viewport)}}else Ae.length>0&&_s(Oe,Ae,A,O),pt&&H.render(A),co(T,A,O)}Z!==null&&R===0&&(et.updateMultisampleRenderTarget(Z),et.updateRenderTargetMipmap(Z)),Q&&U.end(P),A.isScene===!0&&A.onAfterRender(P,A,O),Ee.resetDefaultState(),z=-1,q=null,M.pop(),M.length>0?(S=M[M.length-1],et.setTextureUnits(S.state.textureUnits),me===!0&&re.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?T=b[b.length-1]:T=null,N!==null&&N.renderEnd()};function jn(A,O,K,Q){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Oe=O.isArrayCamera?pe:ae;if(!A.frustumCulled||A.intersectsFrustum(Oe)){Q&&Ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ve);let Ae=ue.update(A),Ne=A.material;Ne.visible&&T.push(A,Ae,Ne,K,Ce.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Oe=O.isArrayCamera?pe:ae;if(!A.frustumCulled||A.intersectsFrustum(Oe)){let Ae=ue.update(A),Ne=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ce.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Ce.copy(Ae.boundingSphere.center)),Ce.applyMatrix4(A.matrixWorld).applyMatrix4(ve)),Array.isArray(Ne)){let We=Ae.groups;for(let ot=0,bt=We.length;ot<bt;ot++){let Ve=We[ot],yt=Ne[Ve.materialIndex];yt&&yt.visible&&T.push(A,Ae,yt,K,Ce.z,Ve,O)}}else Ne.visible&&T.push(A,Ae,Ne,K,Ce.z,null,O)}}}let Pe=A.children;for(let Oe=0,Ae=Pe.length;Oe<Ae;Oe++)jn(Pe[Oe],O,K,Q)}function co(A,O,K,Q){let{opaque:J,transmissive:Pe,transparent:Oe}=A;S.setupLightsView(K),me===!0&&re.setGlobalState(P.clippingPlanes,K),Q&&Te.viewport(ee.copy(Q)),J.length>0&&Vn(J,O,K),Pe.length>0&&Vn(Pe,O,K),Oe.length>0&&Vn(Oe,O,K),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function _s(A,O,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Q.id]===void 0){let Ve=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Q.id]=new Un(1,1,{generateMipmaps:!0,type:Ve?Yn:Hn,minFilter:Vi,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Pe=S.state.transmissionRenderTarget[Q.id],Oe=Q.viewport||ee;Pe.setSize(Oe.z*P.transmissionResolutionScale,Oe.w*P.transmissionResolutionScale);let Ae=P.getRenderTarget(),Ne=P.getActiveCubeFace(),We=P.getActiveMipmapLevel();P.setRenderTarget(Pe),P.getClearColor(k),te=P.getClearAlpha(),te<1&&P.setClearColor(16777215,.5),P.clear(),pt&&H.render(K);let ot=P.toneMapping;P.toneMapping=Si;let bt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),S.setupLightsView(Q),me===!0&&re.setGlobalState(P.clippingPlanes,Q),Vn(A,K,Q),et.updateMultisampleRenderTarget(Pe),et.updateRenderTargetMipmap(Pe),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let yt=0,Qt=O.length;yt<Qt;yt++){let Ft=O[yt],{object:Lt,geometry:xn,material:ze,group:An}=Ft;if(ze.side===pn&&Lt.layers.test(Q.layers)){let wt=ze.side;ze.side=fn,ze.needsUpdate=!0,Nd(Lt,K,Q,xn,ze,An),ze.side=wt,ze.needsUpdate=!0,Ve=!0}}Ve===!0&&(et.updateMultisampleRenderTarget(Pe),et.updateRenderTargetMipmap(Pe))}P.setRenderTarget(Ae,Ne,We),P.setClearColor(k,te),bt!==void 0&&(Q.viewport=bt),P.toneMapping=ot}function Vn(A,O,K){let Q=O.isScene===!0?O.overrideMaterial:null;for(let J=0,Pe=A.length;J<Pe;J++){let Oe=A[J],{object:Ae,geometry:Ne,group:We}=Oe,ot=Oe.material;ot.allowOverride===!0&&Q!==null&&(ot=Q),Ae.layers.test(K.layers)&&Nd(Ae,O,K,Ne,ot,We)}}function Nd(A,O,K,Q,J,Pe){N!==null&&J.isNodeMaterial&&N.setObject(A,J),A.onBeforeRender(P,O,K,Q,J,Pe),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(P,O,K,Q,A,Pe),J.transparent===!0&&J.side===pn&&J.forceSinglePass===!1?(J.side=fn,J.needsUpdate=!0,P.renderBufferDirect(K,O,Q,J,A,Pe),J.side=fs,J.needsUpdate=!0,P.renderBufferDirect(K,O,Q,J,A,Pe),J.side=pn):P.renderBufferDirect(K,O,Q,J,A,Pe),A.onAfterRender(P,O,K,Q,J,Pe)}function Hd(A){let O=0;for(let K of A)K.texture!==null&&O++;return O}function Gr(A,O,K){O.isScene!==!0&&(O=Ke);let Q=Ye.get(A),J=S.state.lights,Pe=S.state.shadowsArray,Oe=J.state.version,Ae=he.getParameters(A,J.state,Pe,O,K,S.state.lightProbeGridArray),Ne=he.getProgramCacheKey(Ae),We=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,Q.fog=O.fog;let ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=D.get(A.envMap||Q.environment,ot),Q.envMapRotation=Q.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",Fe),We=new Map,Q.programs=We,Q.programVariants=new Map);let bt=We.get(Ne);if(bt!==void 0){if(Q.currentProgram===bt&&Q.lightsStateVersion===Oe)return kd(A,Ae),bt}else Ae.uniforms=he.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,K,Ae),A.onBeforeCompile(Ae,P),bt=he.acquireProgram(Ae,Ne),We.set(Ne,bt),Q.uniforms=Ae.uniforms;let Ve=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ve.clippingPlanes=re.uniform),kd(A,Ae),Q.needsLights=Am(A),Q.lightsStateVersion=Oe,Q.needsLights&&(Ve.ambientLightColor.value=J.state.ambient,Ve.lightProbe.value=J.state.probe,Ve.sunLights.value=J.state.sun,Ve.sunLightShadows.value=J.state.sunShadow,Ve.directionalLights.value=J.state.directional,Ve.directionalLightShadows.value=J.state.directionalShadow,Ve.spotLights.value=J.state.spot,Ve.spotLightShadows.value=J.state.spotShadow,Ve.rectAreaLights.value=J.state.rectArea,Ve.ltc_1.value=J.state.rectAreaLTC1,Ve.ltc_2.value=J.state.rectAreaLTC2,Ve.pointLights.value=J.state.point,Ve.pointLightShadows.value=J.state.pointShadow,Ve.hemisphereLights.value=J.state.hemi,Ve.sunShadowMatrix.value=J.state.sunShadowMatrix,Ve.sunShadowCascade.value=J.state.sunShadowCascade,Ve.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ve.spotLightMatrix.value=J.state.spotLightMatrix,Ve.spotLightMap.value=J.state.spotLightMap,Ve.pointShadowMatrix.value=J.state.pointShadowMatrix),Q.numLightProbeGrids=Hd(S.state.lightProbeGridArray),Q.currentProgram=bt,Q.uniformsList=null,bt}function Em(A,O,K,Q,J){let Pe=Ye.get(A),Oe=Pe.currentProgram.id+","+Q+","+J,Ae=Pe.programVariants.get(Oe);return Ae===void 0?(Ae=Gr(A,O,K),Pe.programVariants.set(Oe,Ae)):(Pe.currentProgram=Ae,Pe.uniformsList=null,Pe.outputColorSpace=Q,Pe.toneMapping=J),Ae}function Bd(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Ar.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function kd(A,O){let K=Ye.get(A);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Tm(A,O,K,Q,J){O.isScene!==!0&&(O=Ke),et.resetTextureUnits();let Pe=O.fog,Oe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?O.environment:null,Ae=Z===null?P.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:_t.workingColorSpace,Ne=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,We=D.get(Q.envMap||Oe,Ne),ot=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,bt=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ve=!!K.morphAttributes.position,yt=!!K.morphAttributes.normal,Qt=!!K.morphAttributes.color,Ft=Si;Q.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ft=P.toneMapping);let Lt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,xn=Lt!==void 0?Lt.length:0,ze=Ye.get(Q),An=S.state.lights;if(me===!0&&(De===!0||A!==q)){let Gt=A===q&&Q.id===z;re.setState(Q,A,Gt)}let wt=!1,vs=!1;Q.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==An.state.version||J.isBatchedMesh&&ze.batching===!1||!J.isBatchedMesh&&ze.batching===!0||J.isBatchedMesh&&ze.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&ze.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&ze.instancing===!1||!J.isInstancedMesh&&ze.instancing===!0||J.isSkinnedMesh&&ze.skinning===!1||!J.isSkinnedMesh&&ze.skinning===!0||J.isInstancedMesh&&ze.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ze.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ze.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ze.instancingMorph===!1&&J.morphTexture!==null||ze.envMap!==We||Q.fog===!0&&ze.fog!==Pe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==re.numPlanes||ze.numIntersection!==re.numIntersection)||ze.vertexAlphas!==ot||ze.vertexTangents!==bt||ze.morphTargets!==Ve||ze.morphNormals!==yt||ze.morphColors!==Qt||ze.morphTargetsCount!==xn||ze.numLightProbeGrids!==Hd(S.state.lightProbeGridArray)?wt=!0:(ze.outputColorSpace!==Ae||ze.toneMapping!==Ft)&&(vs=!0):(wt=!0,ze.__version=Q.version);let bn=ze.currentProgram;(wt===!0||vs===!0)&&(bn=vs===!0?Em(Q,O,J,Ae,Ft):Gr(Q,O,J),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,bn,ze));let lo=!1,qi=!1,Ms=!1,Et=bn.getUniforms(),un=ze.uniforms;if(Te.useProgram(bn.program)&&(lo=!0,qi=!0,Ms=!0),Q.id!==z&&(z=Q.id,qi=!0),lo||q!==A){Te.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Et.setValue(V,"projectionMatrix",A.projectionMatrix),Et.setValue(V,"viewMatrix",A.matrixWorldInverse);let an=Et.map.cameraPosition;an!==void 0&&an.setValue(V,ke.setFromMatrixPosition(A.matrixWorld)),mt.logarithmicDepthBuffer&&Et.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Et.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,qi=!0,Ms=!0)}if(ze.needsLights&&(An.state.sunShadowMap.length>0&&Et.setValue(V,"sunShadowMap",An.state.sunShadowMap,et),An.state.directionalShadowMap.length>0&&Et.setValue(V,"directionalShadowMap",An.state.directionalShadowMap,et),An.state.spotShadowMap.length>0&&Et.setValue(V,"spotShadowMap",An.state.spotShadowMap,et),An.state.pointShadowMap.length>0&&Et.setValue(V,"pointShadowMap",An.state.pointShadowMap,et)),J.isSkinnedMesh){Et.setOptional(V,J,"bindMatrix"),Et.setOptional(V,J,"bindMatrixInverse");let Gt=J.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Et.setValue(V,"boneTexture",Gt.boneTexture,et))}J.isBatchedMesh&&(Et.setOptional(V,J,"batchingTexture"),Et.setValue(V,"batchingTexture",J._matricesTexture,et),Et.setOptional(V,J,"batchingIdTexture"),Et.setValue(V,"batchingIdTexture",J._indirectTexture,et),Et.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&Et.setValue(V,"batchingColorTexture",J._colorsTexture,et));let oi=K.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&oe.update(J,K,bn),(qi||ze.receiveShadow!==J.receiveShadow)&&(ze.receiveShadow=J.receiveShadow,Et.setValue(V,"receiveShadow",J.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&O.environment!==null&&(un.envMapIntensity.value=O.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=Vy()),qi){if(Et.setValue(V,"toneMappingExposure",P.toneMappingExposure),ze.needsLights&&wm(un,Ms),Pe&&Q.fog===!0&&Me.refreshFogUniforms(un,Pe),Me.refreshMaterialUniforms(un,Q,_e,fe,S.state.transmissionRenderTarget[A.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Gt=v,an=0;for(let Ui of S.state.lightProbeGridArray)Ui.texture!==null&&(Gt.textures[an]=Ui.texture,Gt.min[an]=Ui.boundingBox.min,Gt.max[an]=Ui.boundingBox.max,Gt.resolution[an]=Ui.resolution,an++);for(let Ui in Gt)Gt[Ui].length=an;un.probesSH.value=Gt.textures,un.probesMin.value=Gt.min,un.probesMax.value=Gt.max,un.probesResolution.value=Gt.resolution}Ar.upload(V,Bd(ze),un,et)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ar.upload(V,Bd(ze),un,et),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Et.setValue(V,"center",J.center),Et.setValue(V,"modelViewMatrix",J.modelViewMatrix),Et.setValue(V,"normalMatrix",J.normalMatrix),Et.setValue(V,"modelMatrix",J.matrixWorld),Q.uniformsGroups!==void 0){let Gt=Q.uniformsGroups;for(let an=0,Ui=Gt.length;an<Ui;an++){let Vd=Gt[an];B.update(Vd,bn),B.bind(Vd,bn)}}return bn}function wm(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Am(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,O,K){let Q=Ye.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ye.get(A.texture).__webglTexture=O,Ye.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:K,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let K=Ye.get(A);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,K=0){Z=A,G=O,R=K;let Q=null,J=!1,Pe=!1;if(A){let Ae=Ye.get(A);if(Ae.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(V.FRAMEBUFFER,Ae.__webglFramebuffer),ee.copy(A.viewport),be.copy(A.scissor),Ue=A.scissorTest,Te.viewport(ee),Te.scissor(be),Te.setScissorTest(Ue),z=-1;return}else if(Ae.__webglFramebuffer===void 0)et.setupRenderTarget(A);else if(Ae.__hasExternalTextures)et.rebindTextures(A,Ye.get(A.texture).__webglTexture,Ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ot=A.depthTexture;if(Ae.__boundDepthTexture!==ot){if(ot!==null&&Ye.has(ot)&&(A.width!==ot.image.width||A.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(A)}}let Ne=A.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Pe=!0);let We=Ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[O])?Q=We[O][K]:Q=We[O],J=!0):A.samples>0&&et.useMultisampledRTT(A)===!1?Q=Ye.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?Q=We[K]:Q=We,ee.copy(A.viewport),be.copy(A.scissor),Ue=A.scissorTest}else ee.copy(Re).multiplyScalar(_e).floor(),be.copy(Ze).multiplyScalar(_e).floor(),Ue=je;if(K!==0&&(Q=I),Te.bindFramebuffer(V.FRAMEBUFFER,Q)&&Te.drawBuffers(A,Q),Te.viewport(ee),Te.scissor(be),Te.setScissorTest(Ue),J){let Ae=Ye.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ae.__webglTexture,K)}else if(Pe){let Ae=O;for(let Ne=0;Ne<A.textures.length;Ne++){let We=Ye.get(A.textures[Ne]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ne,We.__webglTexture,K,Ae)}}else if(A!==null&&K!==0){let Ae=Ye.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ae.__webglTexture,K)}z=-1};function Od(A){let O=Ye.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=mt.textureFormatReadable(A.format),O.__typeReadable=mt.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,K,Q,J,Pe,Oe,Ae=0){if(!(A&&A.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ne=Ne[Oe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){Te.bindFramebuffer(V.FRAMEBUFFER,Ne);try{let We=A.textures[Ae],ot=We.format,bt=We.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ae);let Ve=Od(We);if(Ve.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-Q&&K>=0&&K<=A.height-J&&V.readPixels(O,K,Q,J,ge.convert(ot),ge.convert(bt),Pe)}finally{let We=Z!==null?Ye.get(Z).__webglFramebuffer:null;Te.bindFramebuffer(V.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,O,K,Q,J,Pe,Oe,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ne=Ne[Oe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(O>=0&&O<=A.width-Q&&K>=0&&K<=A.height-J){Te.bindFramebuffer(V.FRAMEBUFFER,Ne);let We=A.textures[Ae],ot=We.format,bt=We.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ae);let Ve=Od(We);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,yt),V.bufferData(V.PIXEL_PACK_BUFFER,Pe.byteLength,V.STREAM_READ),V.readPixels(O,K,Q,J,ge.convert(ot),ge.convert(bt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Qt=Z!==null?Ye.get(Z).__webglFramebuffer:null;Te.bindFramebuffer(V.FRAMEBUFFER,Qt);let Ft=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await sf(V,Ft,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,yt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Pe),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(yt),V.deleteSync(Ft),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,K=0){let Q=Math.pow(2,-K),J=Math.floor(A.image.width*Q),Pe=Math.floor(A.image.height*Q),Oe=O!==null?O.x:0,Ae=O!==null?O.y:0;et.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,K,0,0,Oe,Ae,J,Pe),Te.unbindTexture()},this.copyTextureToTexture=function(A,O,K=null,Q=null,J=0,Pe=0){let Oe,Ae,Ne,We,ot,bt,Ve,yt,Qt,Ft=A.isCompressedTexture?A.mipmaps[Pe]:A.image;if(K!==null)Oe=K.max.x-K.min.x,Ae=K.max.y-K.min.y,Ne=K.isBox3?K.max.z-K.min.z:1,We=K.min.x,ot=K.min.y,bt=K.isBox3?K.min.z:0;else{let Et=Math.pow(2,-J);Oe=Math.floor(Ft.width*Et),Ae=Math.floor(Ft.height*Et),A.isDataArrayTexture?Ne=Ft.depth:A.isData3DTexture?Ne=Math.floor(Ft.depth*Et):Ne=1,We=0,ot=0,bt=0}Q!==null?(Ve=Q.x,yt=Q.y,Qt=Q.z):(Ve=0,yt=0,Qt=0);let Lt=ge.convert(O.format),xn=ge.convert(O.type),ze;O.isData3DTexture?(et.setTexture3D(O,0),ze=V.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(et.setTexture2DArray(O,0),ze=V.TEXTURE_2D_ARRAY):(et.setTexture2D(O,0),ze=V.TEXTURE_2D),Te.activeTexture(V.TEXTURE0),Te.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,O.flipY),Te.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Te.pixelStorei(V.UNPACK_ALIGNMENT,O.unpackAlignment);let An=Te.getParameter(V.UNPACK_ROW_LENGTH),wt=Te.getParameter(V.UNPACK_IMAGE_HEIGHT),vs=Te.getParameter(V.UNPACK_SKIP_PIXELS),bn=Te.getParameter(V.UNPACK_SKIP_ROWS),lo=Te.getParameter(V.UNPACK_SKIP_IMAGES);Te.pixelStorei(V.UNPACK_ROW_LENGTH,Ft.width),Te.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ft.height),Te.pixelStorei(V.UNPACK_SKIP_PIXELS,We),Te.pixelStorei(V.UNPACK_SKIP_ROWS,ot),Te.pixelStorei(V.UNPACK_SKIP_IMAGES,bt);let qi=A.isDataArrayTexture||A.isData3DTexture,Ms=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let Et=Ye.get(A),un=Ye.get(O),oi=Ye.get(Et.__renderTarget),Gt=Ye.get(un.__renderTarget);Te.bindFramebuffer(V.READ_FRAMEBUFFER,oi.__webglFramebuffer),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let an=0;an<Ne;an++)qi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ye.get(A).__webglTexture,J,bt+an),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ye.get(O).__webglTexture,Pe,Qt+an)),V.blitFramebuffer(We,ot,We+Oe,ot+Ae,Ve,yt,Ve+Oe,yt+Ae,V.DEPTH_BUFFER_BIT,V.NEAREST);Te.bindFramebuffer(V.READ_FRAMEBUFFER,null),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||Ye.has(A)){let Et=Ye.get(A),un=Ye.get(O);Te.bindFramebuffer(V.READ_FRAMEBUFFER,C),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,F);for(let oi=0;oi<Ne;oi++)qi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Et.__webglTexture,J,bt+oi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Et.__webglTexture,J),Ms?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,un.__webglTexture,Pe,Qt+oi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,un.__webglTexture,Pe),J!==0?V.blitFramebuffer(We,ot,We+Oe,ot+Ae,Ve,yt,Ve+Oe,yt+Ae,V.COLOR_BUFFER_BIT,V.NEAREST):Ms?V.copyTexSubImage3D(ze,Pe,Ve,yt,Qt+oi,We,ot,Oe,Ae):V.copyTexSubImage2D(ze,Pe,Ve,yt,We,ot,Oe,Ae);Te.bindFramebuffer(V.READ_FRAMEBUFFER,null),Te.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ms?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(ze,Pe,Ve,yt,Qt,Oe,Ae,Ne,Lt,xn,Ft.data):O.isCompressedArrayTexture?V.compressedTexSubImage3D(ze,Pe,Ve,yt,Qt,Oe,Ae,Ne,Lt,Ft.data):V.texSubImage3D(ze,Pe,Ve,yt,Qt,Oe,Ae,Ne,Lt,xn,Ft):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Pe,Ve,yt,Oe,Ae,Lt,xn,Ft.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Pe,Ve,yt,Ft.width,Ft.height,Lt,Ft.data):V.texSubImage2D(V.TEXTURE_2D,Pe,Ve,yt,Oe,Ae,Lt,xn,Ft);Te.pixelStorei(V.UNPACK_ROW_LENGTH,An),Te.pixelStorei(V.UNPACK_IMAGE_HEIGHT,wt),Te.pixelStorei(V.UNPACK_SKIP_PIXELS,vs),Te.pixelStorei(V.UNPACK_SKIP_ROWS,bn),Te.pixelStorei(V.UNPACK_SKIP_IMAGES,lo),Pe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&V.generateMipmap(ze),Te.unbindTexture()},this.initRenderTarget=function(A){Ye.get(A).__webglFramebuffer===void 0&&et.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?et.setTextureCube(A,0):A.isData3DTexture?et.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?et.setTexture2DArray(A,0):et.setTexture2D(A,0),Te.unbindTexture()},this.resetState=function(){G=0,R=0,Z=null,Te.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var Qf={type:"change"},nd={type:"start"},qf={type:"end"},ll=new Rs,Jf=new Pn,zy=Math.cos(70*nl.DEG2RAD),tn=new E,Bn=2*Math.PI,At={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},td=1e-6,hl=class extends Fa{constructor(e,t=null){super(e,t),this.state=At.NONE,this.target=new E,this.cursor=new E,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ds.ROTATE,MIDDLE:ds.DOLLY,RIGHT:ds.PAN},this.touches={ONE:us.ROTATE,TWO:us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new E,this._lastQuaternion=new vt,this._lastTargetPosition=new E,this._quat=new vt().setFromUnitVectors(e.up,new E(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mr,this._sphericalDelta=new Mr,this._scale=1,this._panOffset=new E,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new E,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wy.bind(this),this._onPointerDown=Gy.bind(this),this._onPointerUp=Xy.bind(this),this._onContextMenu=jy.bind(this),this._onMouseWheel=Qy.bind(this),this._onKeyDown=Jy.bind(this),this._onTouchStart=qy.bind(this),this._onTouchMove=Zy.bind(this),this._onMouseDown=$y.bind(this),this._onMouseMove=Yy.bind(this),this._interceptControlDown=Ky.bind(this),this._interceptControlUp=e_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=At.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qf),this.update(),this.state=At.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===At.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Bn:n>Math.PI&&(n-=Bn),i<-Math.PI?i+=Bn:i>Math.PI&&(i-=Bn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=tn.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new E(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new E(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ll.origin.copy(this.object.position),ll.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ll.direction))<zy?this.object.lookAt(this.target):(Jf.setFromNormalAndCoplanarPoint(this.object.up,this.target),ll.intersectPlane(Jf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>td||8*(1-this._lastQuaternion.dot(this.object.quaternion))>td||this._lastTargetPosition.distanceToSquared(this.target)>td?(this.dispatchEvent(Qf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Bn/60*this.autoRotateSpeed*e:Bn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;tn.copy(i).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Gy(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Wy(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Xy(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qf),this.state=At.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function $y(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ds.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=At.DOLLY;break;case ds.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=At.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=At.ROTATE}break;case ds.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=At.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=At.PAN}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(nd)}function Yy(s){switch(this.state){case At.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case At.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case At.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Qy(s){this.enabled===!1||this.enableZoom===!1||this.state!==At.NONE||(s.preventDefault(),this.dispatchEvent(nd),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(qf))}function Jy(s){this.enabled!==!1&&this._handleKeyDown(s)}function qy(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case us.ROTATE:if(this.enableRotate===!1){this.state=At.NONE;break}this._handleTouchStartRotate(s),this.state=At.TOUCH_ROTATE;break;case us.PAN:if(this.enablePan===!1){this.state=At.NONE;break}this._handleTouchStartPan(s),this.state=At.TOUCH_PAN;break;default:this.state=At.NONE}break;case 2:switch(this.touches.TWO){case us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=At.TOUCH_DOLLY_PAN;break;case us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=At.TOUCH_DOLLY_ROTATE;break;default:this.state=At.NONE}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(nd)}function Zy(s){switch(this._trackPointer(s),this.state){case At.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case At.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case At.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case At.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=At.NONE}}function jy(s){this.enabled!==!1&&s.preventDefault()}function Ky(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function e_(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zf=()=>({focusY:.5,focusHalf:.12,focusSoft:.3,blur:1,farStart:40,farEnd:70,exposure:1,outline:1,ao:1,bloom:.25,saturation:1.12,vignette:.35,flash:0,fade:0}),dl=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,jf=`
uniform sampler2D tDepth;
uniform float cameraNear;
uniform float cameraFar;
float viewDist(vec2 uv) {
  float d = texture2D(tDepth, uv).x;
  return (cameraNear * cameraFar) / ((cameraFar - cameraNear) * d - cameraFar) * -1.0;
}
`,t_=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tColor;
uniform vec2 texel;
uniform float thickness;
uniform float outline;
uniform float aoStrength;
uniform vec2 lightDir2;
uniform float focalPx;
${jf}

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
}`,n_=`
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
}`,i_=`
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
}`,s_=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tSharp;
uniform sampler2D tBlur1;
uniform sampler2D tBlur2;
uniform float focusY, focusHalf, focusSoft, blurAmt, farStart, farEnd;
uniform float exposure, bloom, saturation, vignette, flash, fade, aspect, time;
uniform vec3 paper;
${jf}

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
}`,ul=class{renderer;sceneRT;edgeRT;halfA;halfB;quarterA;quarterB;quad;quadCam=new Is(-1,1,1,-1,0,1);quadScene=new As;edgeMat;downMat;blurMat;compMat;width=1;height=1;pixelRatio=1;paper=new E(239/255,230/255,214/255);constructor(e){let t=new al({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});t.shadowMap.enabled=!0,t.shadowMap.type=Us,t.autoClear=!0,this.renderer=t;let n=(r=0,a=!1)=>{let o=new Un(4,4,{type:Yn,samples:r,depthBuffer:a,minFilter:ln,magFilter:ln});return a&&(o.depthTexture=new ui(4,4),o.depthTexture.type=$n),o};this.sceneRT=n(4,!0),this.edgeRT=n(),this.halfA=n(),this.halfB=n(),this.quarterA=n(),this.quarterB=n();let i=()=>({tDepth:{value:this.sceneRT.depthTexture},cameraNear:{value:.1},cameraFar:{value:200}});this.edgeMat=new Ln({vertexShader:dl,fragmentShader:t_,uniforms:{tColor:{value:this.sceneRT.texture},texel:{value:new le},thickness:{value:1},outline:{value:1},aoStrength:{value:1},lightDir2:{value:new le(-.7,.7).normalize()},focalPx:{value:1e3},...i()},depthTest:!1,depthWrite:!1}),this.downMat=new Ln({vertexShader:dl,fragmentShader:n_,uniforms:{tSrc:{value:null},srcTexel:{value:new le}},depthTest:!1,depthWrite:!1}),this.blurMat=new Ln({vertexShader:dl,fragmentShader:i_,uniforms:{tSrc:{value:null},dir:{value:new le}},depthTest:!1,depthWrite:!1}),this.compMat=new Ln({vertexShader:dl,fragmentShader:s_,uniforms:{tSharp:{value:this.edgeRT.texture},tBlur1:{value:this.halfA.texture},tBlur2:{value:this.quarterA.texture},focusY:{value:.5},focusHalf:{value:.1},focusSoft:{value:.3},blurAmt:{value:1},farStart:{value:40},farEnd:{value:70},exposure:{value:1},bloom:{value:.3},saturation:{value:1.1},vignette:{value:.3},flash:{value:0},fade:{value:0},aspect:{value:1},time:{value:0},paper:{value:new E},...i()},depthTest:!1,depthWrite:!1}),this.quad=new Be(new Dn(2,2),this.edgeMat),this.quad.frustumCulled=!1,this.quadScene.add(this.quad)}setSize(e,t,n){this.width=e,this.height=t,this.pixelRatio=n,this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1);let i=Math.max(1,Math.round(e*n)),r=Math.max(1,Math.round(t*n));this.sceneRT.setSize(i,r),this.edgeRT.setSize(i,r);let a=Math.max(1,i>>1),o=Math.max(1,r>>1);this.halfA.setSize(a,o),this.halfB.setSize(a,o);let c=Math.max(1,i>>2),l=Math.max(1,r>>2);this.quarterA.setSize(c,l),this.quarterB.setSize(c,l),this.edgeMat.uniforms.texel.value.set(1/i,1/r),this.edgeMat.uniforms.thickness.value=Math.max(1,n*.9)}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.quadCam)}render(e,t,n,i){let r=this.renderer;r.setRenderTarget(this.sceneRT),r.render(e,t);let a=this.sceneRT.height;for(let u of[this.edgeMat,this.compMat])u.uniforms.cameraNear.value=t.near,u.uniforms.cameraFar.value=t.far;let o=a*.5/Math.tan(t.fov*Math.PI/360);this.edgeMat.uniforms.focalPx.value=o,this.edgeMat.uniforms.outline.value=n.outline,this.edgeMat.uniforms.aoStrength.value=n.ao,this.pass(this.edgeMat,this.edgeRT),this.downMat.uniforms.tSrc.value=this.edgeRT.texture,this.downMat.uniforms.srcTexel.value.set(1/this.edgeRT.width,1/this.edgeRT.height),this.pass(this.downMat,this.halfA);let c=(u,f,d)=>{this.blurMat.uniforms.tSrc.value=u.texture,this.blurMat.uniforms.dir.value.set(d/u.width,0),this.pass(this.blurMat,f),this.blurMat.uniforms.tSrc.value=f.texture,this.blurMat.uniforms.dir.value.set(0,d/u.height),this.pass(this.blurMat,u)},l=Math.max(.6,this.pixelRatio*.6);c(this.halfA,this.halfB,l),this.downMat.uniforms.tSrc.value=this.halfA.texture,this.downMat.uniforms.srcTexel.value.set(1/this.halfA.width,1/this.halfA.height),this.pass(this.downMat,this.quarterA),c(this.quarterA,this.quarterB,l),c(this.quarterA,this.quarterB,l*1.6);let h=this.compMat.uniforms;h.focusY.value=n.focusY,h.focusHalf.value=n.focusHalf,h.focusSoft.value=n.focusSoft,h.blurAmt.value=n.blur,h.farStart.value=n.farStart,h.farEnd.value=n.farEnd,h.exposure.value=n.exposure,h.bloom.value=n.bloom,h.saturation.value=n.saturation,h.vignette.value=n.vignette,h.flash.value=n.flash,h.fade.value=n.fade,h.aspect.value=this.width/this.height,h.time.value=i%100,h.paper.value.copy(this.paper),this.pass(this.compMat,null)}};var Ge=(s,e,t)=>s<e?e:s>t?t:s,Ie=(s,e,t)=>s+(e-s)*t,r_=(s,e,t)=>Ge((t-s)/(e-s),0,1),ye=(s,e,t)=>{let n=r_(s,e,t);return n*n*(3-2*n)};var fl=s=>(s=Ge(s,0,1),s*s*(3-2*s));var id=s=>s<=0||s>=1?0:Math.sin(Math.PI*s);var Kf=Math.PI*2,jS=Math.PI/180,Pr=s=>(s=(s+Math.PI)%Kf,s<0&&(s+=Kf),s-Math.PI);function sd(s){let e=Math.sin(s*127.1+311.7)*43758.5453;return e-Math.floor(e)}function Fn(s,e){let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function hn(s,e){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,a=i*i*(3-2*i),o=r*r*(3-2*r),c=Fn(t,n),l=Fn(t+1,n),h=Fn(t,n+1),u=Fn(t+1,n+1);return Ie(Ie(c,l,a),Ie(h,u,a),o)}function ep(s,e,t=4){let n=0,i=.5,r=1,a=0;for(let o=0;o<t;o++)n+=hn(s*r,e*r)*i,a+=i,i*=.5,r*=2.03;return n/a}function pi(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var ht={x0:-9.6,x1:9.6,z0:-3.9,z1:11.2},$t={x0:-12.6,x1:12.6,z0:-6.8,z1:13.4,r:2.6},Ya=.75,Qa=1.5,Cr=.45,rd=-(Ya+Qa),pl=-4.7,ks=-11;function tp(s,e,t=$t){let n=(t.x0+t.x1)/2,i=(t.z0+t.z1)/2,r=(t.x1-t.x0)/2-t.r,a=(t.z1-t.z0)/2-t.r,o=Math.abs(s-n)-r,c=Math.abs(e-i)-a,l=Math.max(o,0),h=Math.max(c,0);return Math.hypot(l,h)+Math.min(Math.max(o,c),0)-t.r}function Ir(s){let e=parseInt(s.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function nn(s,e){let t=document.createElement("canvas");t.width=s,t.height=e;let n=t.getContext("2d",{willReadFrequently:!0});return{c:t,g:n}}function Tn(s,e=!0,t=!1){let n=new ua(s);return e&&(n.colorSpace=Rn),n.anisotropy=8,t&&(n.wrapS=n.wrapT=cr),n.needsUpdate=!0,n}function ad(s,e,t,n,i,r,a="#000",o="#fff"){let c=Math.max(4,Math.round(e/n)),l=Math.max(4,Math.round(t/n)),{c:h,g:u}=nn(c,l),f=u.createImageData(c,l);for(let _=0;_<l;_++)for(let v=0;v<c;v++){let T=hn(v*.35+r,_*.35)*.6+hn(v*.9+r*2,_*.9)*.4,S=(_*c+v)*4;f.data[S]=f.data[S+1]=f.data[S+2]=T*255,f.data[S+3]=255}u.putImageData(f,0,0);let{c:d,g:m}=nn(e,t);m.imageSmoothingEnabled=!0,m.imageSmoothingQuality="high",m.drawImage(h,0,0,e,t);let x=m.getImageData(0,0,e,t),g=s.getImageData(0,0,e,t),p=Ir(a),y=Ir(o);for(let _=0;_<x.data.length;_+=4){let v=x.data[_]/255-.5,T=Math.abs(v)*2*i,S=v<0?p:y;g.data[_]+=(S[0]-g.data[_])*T,g.data[_+1]+=(S[1]-g.data[_+1])*T,g.data[_+2]+=(S[2]-g.data[_+2])*T}s.putImageData(g,0,0)}function np(s,e,t,n,i=0){let r=s.getImageData(0,0,e,t),a=pi(i+11);for(let o=0;o<r.data.length;o+=4){let c=(a()-.5)*n;r.data[o]=Ge(r.data[o]+c,0,255),r.data[o+1]=Ge(r.data[o+1]+c,0,255),r.data[o+2]=Ge(r.data[o+2]+c*.9,0,255)}s.putImageData(r,0,0)}function ip(s,e,t,n){let{c:i,g:r}=nn(s,s),a=new Float32Array(s*s),o=pi(n),c=Math.max(2,Math.round(t)),l=new Float32Array(c*c).map(()=>o()),h=(f,d)=>l[(d%c+c)%c*c+(f%c+c)%c];for(let f=0;f<s;f++)for(let d=0;d<s;d++){let m=d/s*c,x=f/s*c,g=Math.floor(m),p=Math.floor(x),y=m-g,_=x-p,v=y*y*(3-2*y),T=_*_*(3-2*_),S=(h(g,p)*(1-v)+h(g+1,p)*v)*(1-T)+(h(g,p+1)*(1-v)+h(g+1,p+1)*v)*T;a[f*s+d]=S*.6+o()*.4}let u=r.createImageData(s,s);for(let f=0;f<s;f++)for(let d=0;d<s;d++){let m=a[f*s+(d-1+s)%s],x=a[f*s+(d+1)%s],g=a[(f-1+s)%s*s+d],p=a[(f+1)%s*s+d],y=(m-x)*e,_=(g-p)*e,v=1,T=Math.hypot(y,_,v);y/=T,_/=T,v/=T;let S=(f*s+d)*4;u.data[S]=(y*.5+.5)*255,u.data[S+1]=(_*.5+.5)*255,u.data[S+2]=(v*.5+.5)*255,u.data[S+3]=255}return r.putImageData(u,0,0),Tn(i,!1,!0)}function sp(){let{c:t,g:n}=nn(512,256),i=n.createImageData(512,256);for(let r=0;r<256;r++)for(let a=0;a<512;a++){let o=a/512*Math.PI*2,c=r/256*Math.PI-Math.PI/2,l=Math.cos(c)*Math.cos(o),h=Math.sin(c),u=Math.cos(c)*Math.sin(o),f=Math.abs(h),d=Math.min(Math.abs(l),Math.abs(u)),m=Math.abs(Math.hypot(l-.72,h)-.69),x=Math.abs(Math.hypot(l+.72,h)-.69),g=Math.min(f,d,m,x),p=g<.022?1:g<.034?(.034-g)/.012:0,y=Fn(a*1.7,r*2.3)*.12,_=.92+hn(a*.05,r*.08)*.12-y*.5,v=(r*512+a)*4,T=214*_,S=102*_,b=44*_;i.data[v]=T*(1-p)+30*p,i.data[v+1]=S*(1-p)+22*p,i.data[v+2]=b*(1-p)+20*p,i.data[v+3]=255}return n.putImageData(i,0,0),Tn(t)}function rp(){let{c:e,g:t}=nn(128,128);t.clearRect(0,0,128,128),t.strokeStyle="#ffffff",t.lineWidth=12,t.lineCap="round";for(let i of[-1,0,1])t.beginPath(),t.moveTo(i*128,0),t.lineTo(i*128+128,128),t.stroke(),t.beginPath(),t.moveTo(i*128+128,0),t.lineTo(i*128,128),t.stroke();let n=Tn(e,!0,!0);return n.anisotropy=4,n}function ap(){let{c:t,g:n}=nn(256,512);n.fillStyle="#f4f6f7",n.fillRect(0,0,256,512),n.fillStyle="#dfe9ef",n.fillRect(18,28,220,250);let i=["#e0473c","#2d7fd0","#f1c33a","#3fae6a","#f08a2d","#8b5ac8","#ffffff","#1f2a44","#e86aa1","#4cc3c9"],r=pi(5);for(let o=0;o<4;o++)for(let c=0;c<6;c++){let l=28+c*35,h=40+o*60;n.fillStyle=i[Math.floor(r()*i.length)],n.fillRect(l,h,22,40),n.fillStyle="rgba(255,255,255,0.5)",n.fillRect(l+3,h+4,4,30),n.fillStyle=r()>.2?"#59c96b":"#e64a3b",n.fillRect(l+6,h+46,10,5)}let a=n.createLinearGradient(0,290,0,350);return a.addColorStop(0,"#2f8fe0"),a.addColorStop(1,"#1d63b5"),n.fillStyle=a,n.fillRect(18,292,220,58),n.fillStyle="#ffffff",n.font="bold 30px sans-serif",n.textAlign="center",n.fillText("\u3064\u3081\u305F\u301C\u3044",256/2,333),n.fillStyle="#c9ced2",n.fillRect(160,370,60,60),n.fillStyle="#30363c",n.fillRect(170,384,14,26),n.fillRect(28,440,200,44),n.fillStyle="#4b535b",n.fillRect(34,446,188,32),Tn(t)}function op(s,e,t){let{c:r,g:a}=nn(128,160);return a.fillStyle=e,a.fillRect(0,0,128,160),a.fillStyle="rgba(0,0,0,0.12)",a.fillRect(0,160/2-2,128,4),a.fillStyle=t,a.font='bold 112px "Arial Black", Arial, sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(s,128/2,160/2+6),Tn(r)}function cp(){let{c:t,g:n}=nn(512,128),i=n.createLinearGradient(0,0,0,128);return i.addColorStop(0,"#e8c77a"),i.addColorStop(.5,"#b88d3e"),i.addColorStop(1,"#8a652a"),n.fillStyle=i,n.fillRect(0,0,512,128),n.strokeStyle="rgba(60,40,10,0.6)",n.lineWidth=4,n.strokeRect(8,8,496,112),n.fillStyle="#3d2a10",n.textAlign="center",n.font="bold 44px Georgia, serif",n.fillText("SUMMER 3on3",512/2,62),n.font="22px Georgia, serif",n.fillText("neighborhood court  \xB7  scale 1:120",512/2,98),Tn(t)}function lp(s){let{c:n,g:i}=nn(512,256);i.fillStyle=s.base,i.fillRect(0,0,512,256),i.fillStyle="rgba(0,0,0,0.035)";for(let a=0;a<512;a+=6)i.fillRect(a,0,3,256);i.fillStyle=s.trim,i.fillRect(0,238,512,18),i.fillRect(0,0,512,13);for(let a of[512*.25,512*.75])i.fillStyle=s.trim,i.fillRect(a-13,0,26,256),i.fillStyle=s.base,i.fillRect(a-3,0,6,256);let r=(a,o,c,l,h)=>{i.font=`900 ${l}px "Arial Black", "Arial", sans-serif`,i.textAlign="center",i.textBaseline="middle",s.outline&&h>0&&(i.lineJoin="round",i.lineWidth=h,i.strokeStyle=s.outline,i.strokeText(a,o,c)),i.fillStyle=s.numColor,i.fillText(a,o,c)};s.team&&r(s.team,512*.5,256*.3,30,6),r(s.number,512*.5,256*.58,84,10),r(s.number,0,256*.5,118,12),r(s.number,512,256*.5,118,12);for(let a of[512*.25,512*.75])i.beginPath(),i.ellipse(a,58,40,84,0,0,Math.PI),i.closePath(),i.lineWidth=12,i.lineJoin="round",i.strokeStyle=s.trim,i.stroke(),i.globalCompositeOperation="destination-out",i.fill(),i.globalCompositeOperation="source-over";return Tn(n)}function od(s,e,t=1024,n=3){let{c:i,g:r}=nn(t,t),a=r.createImageData(t,t),o=Ir(s).map(l=>l/255),c=Ir(e).map(l=>l/255);for(let l=0;l<t;l++)for(let h=0;h<t;h++){let u=hn(h*.004+n,l*.03)*6,f=Math.sin((l*.06+u)*2.2)*.5+.5,d=Fn(h*.3,l)*.15,m=Ge(f*.55+hn(h*.01,l*.2)*.35+d,0,1),x=(l*t+h)*4;a.data[x]=(o[0]+(c[0]-o[0])*m)*255,a.data[x+1]=(o[1]+(c[1]-o[1])*m)*255,a.data[x+2]=(o[2]+(c[2]-o[2])*m)*255,a.data[x+3]=255}return r.putImageData(a,0,0),Tn(i,!0,!0)}var Lr={apron:"#cdbfa6",outer:"#4f8a72",inner:"#65a287",key:"#3d6ea6",line:"#f4f0e4"};function a_(){let s=2048/(ht.x1-ht.x0),e=2048,t=Math.round((ht.z1-ht.z0)*s),{c:n,g:i}=nn(e,t),r=_=>(_-ht.x0)*s,a=_=>(_-ht.z0)*s,o=_=>_*s,c=pi(42);i.fillStyle=Lr.apron,i.fillRect(0,0,e,t),ad(i,e,t,60,.18,3,"#9d907c","#e8dcc6"),i.strokeStyle="rgba(80,70,58,0.45)",i.lineWidth=2;for(let _=ht.x0+2.4;_<ht.x1;_+=2.4)i.beginPath(),i.moveTo(r(_),0),i.lineTo(r(_),t),i.stroke();for(let _=ht.z0+2.5;_<ht.z1;_+=2.5)i.beginPath(),i.moveTo(0,a(_)),i.lineTo(e,a(_)),i.stroke();i.strokeStyle="rgba(60,52,44,0.5)",i.lineWidth=1.5;for(let _=0;_<26;_++){let v=Ie(ht.x0,ht.x1,c()),T=Ie(ht.z0,ht.z1,c()),S=c()*Math.PI*2;i.beginPath(),i.moveTo(r(v),a(T));let b=6+Math.floor(c()*10);for(let M=0;M<b;M++)S+=(c()-.5)*1.2,v+=Math.cos(S)*.18,T+=Math.sin(S)*.18,i.lineTo(r(v),a(T));i.stroke()}let l=r(-7.5),h=r(7.5),u=a(-1.575),f=a(9.425);i.fillStyle=Lr.outer,i.fillRect(l,u,h-l,f-u);let d=Math.sqrt(6.75*6.75-6.6*6.6),m=Math.atan2(d,6.6),x=()=>{i.beginPath(),i.moveTo(r(-6.6),a(-1.575)),i.lineTo(r(-6.6),a(d)),i.arc(r(0),a(0),o(6.75),Math.PI-m,m,!0),i.lineTo(r(6.6),a(-1.575))};x(),i.closePath(),i.fillStyle=Lr.inner,i.fill(),i.fillStyle=Lr.key,i.fillRect(r(-2.45),a(-1.575),o(2.45*2),a(4.225)-a(-1.575)),i.save(),i.beginPath(),i.rect(l,u,h-l,f-u),i.clip();let g=nn(e,t);g.g.drawImage(n,0,0),ad(g.g,e,t,90,.2,9,"#1d3b38","#c8e0c8"),i.drawImage(g.c,0,0),i.restore(),i.save(),i.globalAlpha=.5,i.translate(r(0),a(8.25)),i.fillStyle="#f2d36b",i.beginPath(),i.arc(0,0,o(.42),0,Math.PI*2),i.fill();for(let _=0;_<12;_++)i.rotate(Math.PI/6),i.beginPath(),i.moveTo(-o(.07),-o(.55)),i.lineTo(0,-o(.82)),i.lineTo(o(.07),-o(.55)),i.fill();i.restore(),i.strokeStyle=Lr.line,i.lineWidth=o(.055),i.lineCap="butt",i.strokeRect(l,u,h-l,f-u),x(),i.stroke(),i.strokeRect(r(-2.45),a(-1.575),o(2.45*2),a(4.225)-a(-1.575)),i.beginPath(),i.arc(r(0),a(4.225),o(1.8),0,Math.PI,!1),i.stroke(),i.beginPath(),i.arc(r(0),a(0),o(1.25),0,Math.PI,!1),i.stroke();for(let _ of[-1,1])for(let v of[.175+.85,.175+1.85,.175+2.7])i.beginPath(),i.moveTo(r(_*2.45),a(-1.575+v)),i.lineTo(r(_*(2.45+.1)),a(-1.575+v)),i.stroke();for(let _=0;_<60;_++){let v=c()<.75,T=v?(c()-.5)*7:Ie(-7,7,c()),S=v?Ie(.5,7.5,c()):Ie(-1.575,9.425,c());i.strokeStyle=`rgba(30,32,34,${.04+c()*.06})`,i.lineWidth=o(.03+c()*.04),i.beginPath();let b=c()*Math.PI*2;i.arc(r(T),a(S),o(.15+c()*.35),b,b+.6+c()*1.2),i.stroke()}let p=i.getImageData(0,0,e,t),y=Ir(Lr.line);for(let _=0;_<p.data.length;_+=4){let v=_/4,T=v%e,S=v/e|0;if(Math.abs(p.data[_]-y[0])<20&&Math.abs(p.data[_+1]-y[1])<20&&Math.abs(p.data[_+2]-y[2])<20){let M=hn(T*.08,S*.08)*.7+Fn(T,S)*.3;if(M>.62){let U=Ge((M-.62)*2.5,0,.45);p.data[_]*=1-U*.5,p.data[_+1]*=1-U*.45,p.data[_+2]*=1-U*.4}}}return i.putImageData(p,0,0),np(i,e,t,14,7),n}function o_(){let{c:e,g:t}=nn(1024,1024),n=t.createImageData(1024,1024),i=$t.x1-$t.x0,r=$t.z1-$t.z0;for(let a=0;a<1024;a++)for(let o=0;o<1024;o++){let c=$t.x0+o/1024*i,l=$t.z0+a/1024*r,h=ep(c*.35,l*.35,4),u=Ge((h-.58)*4,0,1),f=Fn(o,a)*.12,d=[Ie(84,120,h),Ie(122,150,h),Ie(58,64,h)],m=[150,124,92],x=(a*1024+o)*4;n.data[x]=Ie(d[0],m[0],u)*(.94+f),n.data[x+1]=Ie(d[1],m[1],u)*(.94+f),n.data[x+2]=Ie(d[2],m[2],u)*(.94+f),n.data[x+3]=255}return t.putImageData(n,0,0),e}function fp(s=$t,e=.18){let t=[],{x0:n,x1:i,z0:r,z1:a,r:o}=s,c=[[i-o,a-o,0],[n+o,a-o,Math.PI/2],[n+o,r+o,Math.PI],[i-o,r+o,Math.PI*1.5]],l=(h,u,f,d)=>{let m=Math.max(1,Math.round(Math.hypot(f-h,d-u)/e));for(let x=0;x<m;x++)t.push(new le(Ie(h,f,x/m),Ie(u,d,x/m)))};for(let h=0;h<4;h++){let[u,f,d]=c[h],m=Math.max(4,Math.round(o*Math.PI/2/e));for(let S=0;S<m;S++){let b=d+S/m*(Math.PI/2);t.push(new le(u+Math.cos(b)*o,f+Math.sin(b)*o))}let[x,g,p]=c[(h+1)%4],y=u+Math.cos(d+Math.PI/2)*o,_=f+Math.sin(d+Math.PI/2)*o,v=x+Math.cos(p)*o,T=g+Math.sin(p)*o;l(y,_,v,T)}return t}function c_(s){let t=[],n=[],i=[],r=s.length;for(let o=0;o<=r;o++){let c=s[o%r],l=o*.18;for(let h=0;h<=14;h++){let u=h/14,f=h===0?(hn(l*1.3,.5)-.5)*.05:0,d=-u*Ya+f;t.push(c.x,d,c.y);let m=u+(hn(l*.6,u*3)-.5)*.18,x;m<.12?x=[70,84,46]:m<.5?x=[112,82,56]:m<.78?x=[138,104,72]:x=[166,132,96];let g=Fn(Math.floor(l*9),Math.floor(u*30))>.9?1.25:1,p=(.9+Fn(o,h)*.15)*g;n.push((x[0]*p/255)**2.2,(x[1]*p/255)**2.2,(x[2]*p/255)**2.2)}}for(let o=0;o<r;o++)for(let c=0;c<14;c++){let l=o*15+c,h=(o+1)*15+c;i.push(l,h,l+1,h,h+1,l+1)}let a=new Xt;return a.setAttribute("position",new at(t,3)),a.setAttribute("color",new at(n,3)),a.setIndex(i),a.computeVertexNormals(),a}function up(s){let e=fp(s,.25);return new Ps(e.map(t=>new le(t.x,-t.y)))}function pp(s){let e=new gt;s.add(e);let t=Tn(o_()),n=new Aa(up($t),4);n.rotateX(-Math.PI/2);{let S=n.attributes.position,b=new Float32Array(S.count*2);for(let M=0;M<S.count;M++)b[M*2]=(S.getX(M)-$t.x0)/($t.x1-$t.x0),b[M*2+1]=1-(S.getZ(M)-$t.z0)/($t.z1-$t.z0);n.setAttribute("uv",new Cn(b,2))}let i=new Be(n,new rt({map:t,roughness:.95}));i.receiveShadow=!0,e.add(i);let r=Tn(a_()),a=ht.x1-ht.x0,o=ht.z1-ht.z0,c=new Dn(a,o,1,1);c.rotateX(-Math.PI/2),c.translate((ht.x0+ht.x1)/2,.025,(ht.z0+ht.z1)/2);let l=ip(256,2.2,64,5);l.repeat.set(a/1.5,o/1.5);let h=new Be(c,new rt({map:r,roughness:.82,normalMap:l,normalScale:new le(.35,.35)}));h.receiveShadow=!0,e.add(h);let u=new rt({color:12168085,roughness:.9}),f=(S,b,M,U)=>{let P=Math.max(.12,M-S),L=Math.max(.12,U-b),N=new Be(new Ut(P,.1,L),u);N.position.set((S+M)/2,.03,(b+U)/2),N.receiveShadow=!0,N.castShadow=!0,e.add(N)};f(ht.x0-.12,ht.z0-.12,ht.x1+.12,ht.z0),f(ht.x0-.12,ht.z1,ht.x1+.12,ht.z1+.12),f(ht.x0-.12,ht.z0,ht.x0,ht.z1),f(ht.x1,ht.z0,ht.x1+.12,ht.z1);let d=fp($t,.18),m=new Be(c_(d),new rt({vertexColors:!0,roughness:1}));m.receiveShadow=!0,m.castShadow=!0,e.add(m);let x={x0:$t.x0-Cr,x1:$t.x1+Cr,z0:$t.z0-Cr,z1:$t.z1+Cr,r:$t.r+Cr},g=new wa(up(x),{depth:Qa-.24,bevelEnabled:!0,bevelThickness:.12,bevelSize:.12,bevelSegments:3,curveSegments:4});g.rotateX(-Math.PI/2),g.translate(0,-Ya-Qa+.12,0);let p=od("#6b4529","#3e2415",512,9);p.repeat.set(.08,.5);let y=new Be(g,new rt({map:p,roughness:.45,color:16777215}));y.castShadow=!0,y.receiveShadow=!0,e.add(y);let _=new Be(new Dn(3.2,.8),new rt({map:cp(),metalness:.6,roughness:.35}));_.position.set(0,-Ya-Qa*.5,x.z1+.125),e.add(_);let v=od("#dcc4a0","#c9ab84",1024,2);v.repeat.set(26,26);let T=new Be(new Dn(260,260),new rt({map:v,roughness:.55}));return T.rotation.x=-Math.PI/2,T.position.y=rd,T.receiveShadow=!0,e.add(T),{group:e,courtTex:r}}function hd(s,e,t=0){return tp(s,e)<-t}function dd(s,e,t=0){return s>ht.x0-t&&s<ht.x1+t&&e>ht.z0-t&&e<ht.z1+t}function mp(s){let{c:n,g:i}=nn(2048,512),r=i.createLinearGradient(0,0,0,512);r.addColorStop(0,"#d9cdb8"),r.addColorStop(.7,"#ece2cf"),r.addColorStop(1,"#f2e9d8"),i.fillStyle=r,i.fillRect(0,0,2048,512);let a=(d,m)=>{let x=d-m/2,g=150,p=250,y=i.createLinearGradient(0,g,0,g+p);y.addColorStop(0,"#7fb6e6"),y.addColorStop(.55,"#c6e2f5"),y.addColorStop(1,"#eef6f3"),i.fillStyle=y,i.fillRect(x,g,m,p),i.fillStyle="rgba(255,255,255,0.9)";for(let _=0;_<6;_++)i.beginPath(),i.arc(x+m*(.2+_*.12),g+p*.5-Math.sin(_*1.3)*18,26+_%3*10,0,Math.PI*2),i.fill();i.fillStyle="#6f9e4f";for(let _=0;_<9;_++)i.beginPath(),i.arc(x+_/8*m,g+p-18+Math.sin(_*2.1)*10,34+_%3*8,0,Math.PI*2),i.fill();i.strokeStyle="#faf6ee",i.lineWidth=14,i.strokeRect(x,g,m,p),i.lineWidth=9,i.beginPath(),i.moveTo(d,g),i.lineTo(d,g+p),i.stroke(),i.fillStyle="rgba(255,255,255,0.55)",i.fillRect(x-30,g-10,60,p+30)};a(2048*.5,380),a(2048*.5-520,300),a(2048*.5+520,300);let o=Tn(n),c=85,l=26,h=new jt(c,c,l,64,1,!0,Math.PI*1.1,Math.PI*1.1),u=new mr({map:o,side:fn,fog:!1}),f=new Be(h,u);return f.position.set(0,rd+l/2-.5,2),s.add(f),f}var sn=12,ms=6,l_=.44;function fd(s,e,t=new E){let n=s/ms,i=(e+s%2*.5)/sn*Math.PI*2,r=.229*.97*(1-n)+.135*n-Math.sin(n*Math.PI)*.012;return t.set(Math.cos(i)*r,3.05-n*l_,Math.sin(i)*r)}var xi=(s,e)=>s*sn+(e%sn+sn)%sn;function pd(){let s=[];for(let e=0;e<ms;e++)for(let t=0;t<sn;t++){let n=xi(e,t);e%2===0?s.push([n,xi(e+1,t)],[n,xi(e+1,t-1)]):s.push([n,xi(e+1,t)],[n,xi(e+1,t+1)])}return s}function h_(){let e=Math.round(512*1.05/1.8),{c:t,g:n}=nn(512,e);n.fillStyle="#f6f4ee",n.fillRect(0,0,512,e);let i=512/1.8;n.strokeStyle="#1e2126",n.lineWidth=.05*i,n.strokeRect(.025*i,.025*i,512-.05*i,e-.05*i);let r=.59*i,a=.45*i,o=e-(3.05-2.9)*i;n.lineWidth=.05*i,n.strokeRect(512/2-r/2,o-a,r,a),n.fillStyle="rgba(120,110,90,0.08)";for(let c=0;c<30;c++)n.beginPath(),n.arc(512/2+(Math.random()-.5)*90,o-60+(Math.random()-.5)*50,4+Math.random()*10,0,Math.PI*2),n.fill();return Tn(t)}var gl=class{group=new gt;boardPivot=new gt;rimPivot=new gt;net;links=pd();nodes;m=new lt;q=new vt;up=new E(0,1,0);a=new E;b=new E;d=new E;s=new E;constructor(){let e=this.group,t=new rt({color:3426652,roughness:.5,metalness:.35}),n=new rt({color:2047339,roughness:.8}),i=S=>(S.castShadow=!0,S.receiveShadow=!0,S),r=4.15,a=i(new Be(new Ut(.2,r,.2),t));a.position.set(0,r/2,-2.925),e.add(a);let o=i(new Be(new Ut(.42,1.9,.42),n));o.position.set(0,.95,-2.925),e.add(o);let c=i(new Be(new Ut(.7,.08,.7),t));c.position.set(0,.04,-2.925),e.add(c);let l=-.375- -2.925-.12;for(let S of[3.2,3.85]){let b=i(new Be(new Ut(.12,.12,l),t));b.position.set(0,S,-2.925+l/2+.05),e.add(b)}let h=i(new Be(new Ut(.08,.08,Math.hypot(l,.65)),t));h.position.set(0,(3.2+3.85)/2,-2.925+l/2+.05),h.rotation.x=Math.atan2(.65,l),e.add(h),this.boardPivot.position.set(0,3.5,-.375-.1),e.add(this.boardPivot);let u=new rt({map:h_(),roughness:.35}),f=new rt({color:15328991,roughness:.5}),d=i(new Be(new Ut(1.8,1.05,.06),[f,f,f,f,u,f]));d.position.set(0,2.9+1.05/2-3.5,.07),this.boardPivot.add(d);let m=i(new Be(new Ut(1.8*.7,.5,.08),t));m.position.set(0,d.position.y,0),this.boardPivot.add(m),this.rimPivot.position.set(0,3.05-3.5,.1),this.boardPivot.add(this.rimPivot);let x=new rt({color:14701100,roughness:.35,metalness:.4}),g=i(new Be(new ti(.229+.017,.017,10,48),x));g.rotation.x=Math.PI/2,g.position.set(0,0,.375),this.rimPivot.add(g);let p=i(new Be(new Ut(.16,.05,.375-.229),x));p.position.set(0,-.01,(.375-.229)/2),this.rimPivot.add(p);let y=i(new Be(new Ut(.26,.2,.03),x));y.position.set(0,-.07,0),this.rimPivot.add(y);for(let S=0;S<sn;S++){let b=S/sn*Math.PI*2,M=new Be(new Ut(.012,.03,.012),x);M.position.set(Math.cos(b)*(.229+.002),-.025,Math.sin(b)*(.229+.002)- -.375),this.rimPivot.add(M)}let _=new jt(1,1,1,5,1,!0),v=new rt({color:16316143,roughness:.9});this.net=new Oi(_,v,this.links.length),this.net.castShadow=!0,this.net.frustumCulled=!1,e.add(this.net),this.nodes=new Float32Array((ms+1)*sn*3);let T=new E;for(let S=0;S<=ms;S++)for(let b=0;b<sn;b++){fd(S,b,T);let M=xi(S,b)*3;this.nodes[M]=T.x,this.nodes[M+1]=T.y,this.nodes[M+2]=T.z}this.updateNet()}updateNet(){let e=this.nodes;for(let t=0;t<this.links.length;t++){let[n,i]=this.links[t];this.a.set(e[n*3],e[n*3+1],e[n*3+2]),this.b.set(e[i*3],e[i*3+1],e[i*3+2]),this.d.subVectors(this.b,this.a);let r=this.d.length();this.d.divideScalar(r||1),this.q.setFromUnitVectors(this.up,this.d),this.s.set(.0075,r+.008,.0075),this.a.add(this.b).multiplyScalar(.5),this.m.compose(this.a,this.q,this.s),this.net.setMatrixAt(t,this.m)}this.net.instanceMatrix.needsUpdate=!0}setMotion(e,t,n){this.boardPivot.rotation.set(e,0,t),this.rimPivot.rotation.set(n,0,0)}rimWorldMatrix(e){return this.rimPivot.updateWorldMatrix(!0,!1),e.copy(this.rimPivot.matrixWorld)}};var xl={uTime:{value:0},uGust:{value:1}},d_=`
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
`;function gd(s,e,t){return s.onBeforeCompile=n=>{n.uniforms.uTime=xl.uTime,n.uniforms.uGust=xl.uGust,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+d_).replace("#include <project_vertex>",`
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
        `)},s.customProgramCacheKey=()=>`wind-${e}-${t}`,s}function u_(s,e){let t=new _r;return gd(t,s,e),t}function f_(s){let e=new as(1,2),t=e.attributes.position,n=new E;for(let i=0;i<t.count;i++){n.fromBufferAttribute(t,i);let r=hn(n.x*2.1+s,n.y*2.3+n.z*1.7)*.5+hn(n.z*4.3+s,n.x*3.9)*.25;n.multiplyScalar(.82+r*.42),n.y*=.82,t.setXYZ(i,n.x,n.y,n.z)}return e.computeVertexNormals(),e}function md(s,e,t,n=8,i=16){let r=new br(s),a=new Ra(r,i,1,n,!1),o=a.attributes.position,c=new E,l=new E;for(let h=0;h<=i;h++){let u=h/i;r.getPointAt(u,c);let f=Ie(e,t,Math.pow(u,.8));for(let d=0;d<=n;d++){let m=h*(n+1)+d;l.fromBufferAttribute(o,m).sub(c).multiplyScalar(f).add(c),o.setXYZ(m,l.x,l.y,l.z)}}return a.computeVertexNormals(),{geo:a,curve:r}}var bp=[4160058,5213246,6265925,7646540,9223256,3828540];function bl(s){let e=new gt,t=pi(s.seed),n=new rt({color:6967872,roughness:.95}),i=s.lean??0,r=s.height,a=[new E(s.x,-.1,s.z),new E(s.x+i*.3,r*.25,s.z+.05),new E(s.x+i*.7+(t()-.5)*.3,r*.5,s.z+(t()-.5)*.3),new E(s.x+i,r*.68,s.z)],o=md(a,.36*(r/8),.16*(r/8),10,20),c=new Be(o.geo,n);c.castShadow=c.receiveShadow=!0,e.add(c);for(let b=0;b<4;b++){let M=b/4*Math.PI*2+t(),U=md([new E(s.x,.5,s.z),new E(s.x+Math.cos(M)*.35,.12,s.z+Math.sin(M)*.35),new E(s.x+Math.cos(M)*.75,-.05,s.z+Math.sin(M)*.75)],.16*(r/8),.04,6,6),P=new Be(U.geo,n);P.castShadow=P.receiveShadow=!0,e.add(P)}let l=[],h=a[3],u=8;for(let b=0;b<u;b++){let M=b/u*Math.PI*2+t()*.8,U=.55+t()*.35,P=o.curve.getPointAt(U),L=s.spread*(.7+t()*.5),N=new E(P.x+Math.cos(M)*L,P.y+r*(.12+t()*.22),P.z+Math.sin(M)*L*.85),I=P.clone().lerp(N,.5);I.y+=.35;let C=md([P,I,N],.12*(r/8),.035,6,8),F=new Be(C.geo,n);F.castShadow=!0,e.add(F),l.push(N)}l.push(h.clone().add(new E(0,r*.18,0)));let f=s.clumps??170,d=f_(s.seed*.37),m=gd(new rt({color:16777215,roughness:.92}),"clump",.11),x=new Oi(d,m,f);x.customDepthMaterial=u_("clump",.11),x.castShadow=!0,x.receiveShadow=!0;let g=new lt,p=new vt,y=new Mn,_=new E,v=new E,T=new nt,S=new E(h.x,r*.82,h.z);for(let b=0;b<f;b++){let M=l[b%l.length],U=t(),P=t(),L=t(),N=U*Math.PI*2,I=Math.acos(2*P-1),C=Math.cbrt(L)*s.spread*.4;v.set(Math.sin(I)*Math.cos(N)*C,Math.cos(I)*C*.6,Math.sin(I)*Math.sin(N)*C),v.add(M),v.lerp(S,.12);let F=.32+t()*.42;y.set(t()*3,t()*3,t()*3),p.setFromEuler(y),_.set(F,F*(.8+t()*.3),F),g.compose(v,p,_),x.setMatrixAt(b,g);let G=Ge((v.y-r*.55)/(r*.6)+(v.x-s.x)*-.03+(t()-.5)*.5,0,.999);T.setHex(bp[Math.min(bp.length-1,Math.floor(G*5))]),x.setColorAt(b,T)}return x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),e.add(x),e}function yp(s){let e=new Xt,t=[-.5,0,0,.5,0,0,-.32,.5,.03,.32,.5,.03,0,1,.08];e.setAttribute("position",new at(t,3)),e.setAttribute("normal",new at([0,.3,1,0,.3,1,0,.4,1,0,.4,1,0,.6,1],3)),e.setIndex([0,1,2,1,3,2,2,3,4]);let n=gd(new rt({color:16777215,roughness:.85,side:pn}),"blade",.16),i=pi(77),r=[],a=.085;for(let x=-13;x<=13;x+=a)for(let g=-7.2;g<=13.8;g+=a){let p=x+(i()-.5)*a*1.6,y=g+(i()-.5)*a*1.6;if(!hd(p,y,.05)||dd(p,y,.08)||s(p,y))continue;let _=hn(p*.6,y*.6);if(i()>.35+_*.65)continue;let v=hn(p*.3+5,y*.3);r.push({x:p,z:y,h:.12+v*.3+i()*.12,w:.035+i()*.03,a:i()*Math.PI,c:i()})}let o=new Oi(e,n,r.length);o.receiveShadow=!0,o.castShadow=!1;let c=new lt,l=new vt,h=new E,u=new E,f=new Mn,d=new nt,m=[5147193,6134335,7318087,8829008,10796890,12432485];return r.forEach((x,g)=>{u.set(x.x,0,x.z),f.set((Fn(x.x,x.z)-.5)*.4,x.a,(Fn(x.z,x.x)-.5)*.4),l.setFromEuler(f),h.set(x.w,x.h,x.w),c.compose(u,l,h),o.setMatrixAt(g,c);let p=Math.min(m.length-1,Math.floor(x.c*x.c*m.length+hn(x.x*.4,x.z*.4)*1.5));d.setHex(m[p]),o.setColorAt(g,d)}),o.instanceMatrix.needsUpdate=!0,o}function _p(s){let e=pi(91),t=new as(.035,0),n=new rt({color:16777215,roughness:.7}),i=[];for(let c=0;c<900&&i.length<260;c++){let l=Ie(-12.8,12.8,e()),h=Ie(-7,13.6,e());!hd(l,h,.15)||dd(l,h,.2)||s(l,h)||hn(l*.5+9,h*.5)<.45||i.push(new E(l,.12+e()*.12,h))}let r=new Oi(t,n,i.length),a=new lt,o=new nt;return i.forEach((c,l)=>{a.makeTranslation(c.x,c.y,c.z),r.setMatrixAt(l,a),o.setHex(e()>.4?16447208:15912766),r.setColorAt(l,o)}),r}function vp(s){let e=new gt,t=[],n=new rt({color:5209394,roughness:.8}),i=new rt({color:6000440,roughness:.75,side:pn}),r=new rt({color:16106011,roughness:.6}),a=new rt({color:4861463,roughness:.95}),o=new It(1,8,6);o.scale(.055,.15,.018),o.translate(0,.21,.01);let c=new It(1,10,6);c.scale(.14,.02,.24),c.translate(0,0,.22);let l=pi(13);for(let[u,f,d]of s){let m=new Be(new jt(.03,.045,d,6),n);m.position.set(u,d/2,f),m.castShadow=!0,e.add(m);for(let _=0;_<4;_++){let v=new Be(c,i);v.position.set(u,d*(.3+_*.15),f),v.rotation.set(-.5,_*2.2+l(),0),v.castShadow=!0,e.add(v)}let x=new gt;x.position.set(u,d,f);let g=new gt;g.rotation.set(-.35,Math.atan2(.4,.9)+(l()-.5)*.6,0),x.add(g);let p=new Be(new jt(.16,.14,.07,18),a);p.rotation.x=Math.PI/2,p.castShadow=!0,g.add(p);let y=16;for(let _=0;_<y;_++){let v=new Be(o,r);v.rotation.set(_%2?.15:-.1,0,_/y*Math.PI*2),v.castShadow=!0,g.add(v)}e.add(x),t.push({head:x,phase:l()*6,baseTilt:0})}return{group:e,update:u=>{for(let f of t){let d=Math.sin(u*1.3+f.phase)*.07+Math.sin(u*2.7+f.phase*2)*.03;f.head.rotation.set(d*.5,0,-d)}}}}var Ja=new E;function ii(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;Ja.copy(e),Ja[n]=0,Ja.normalize();let l=.5*a/(a+o),h=1-Ja.angleTo(s)/c;return Math.sign(Ja[t])===1?h*l:o/(a+o)+l+l*(1-h)}var bi=class s extends Ut{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new E,l=new E,h=new E(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new E,g=.5/a;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[y+0]=ii(x,l,"z","y",r,n),d[y+1]=1-ii(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[y+0]=1-ii(x,l,"z","y",r,n),d[y+1]=1-ii(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[y+0]=1-ii(x,l,"x","z",r,e),d[y+1]=ii(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-ii(x,l,"x","z",r,e),d[y+1]=1-ii(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-ii(x,l,"x","y",r,e),d[y+1]=1-ii(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[y+0]=ii(x,l,"x","y",r,e),d[y+1]=1-ii(x,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var gs=s=>(s.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),s),Vt=(s,e=.7,t=0)=>new rt({color:s,roughness:e,metalness:t});function Os(s,e,t,n,i=10){return new Be(new jt(s,e,t,i),n)}function Qn(s,e,t,n,i=.03){return new Be(new bi(s,e,t,2,Math.min(i,s/2,e/2,t/2)),n)}function Nn(s,e,t,n,i=8){let r=s.distanceTo(e),a=Os(t,t,r,n,i);return a.position.copy(s).add(e).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new E(0,1,0),e.clone().sub(s).normalize()),a}function Mp(){let s=new gt,e=Vt(3037760,.6,.3),t=rp(),n=new rt({color:3960399,map:t,alphaTest:.5,alphaToCoverage:!0,side:pn,roughness:.55,metalness:.3}),i=(r,a,o,c,l)=>{let h=Math.hypot(o-r,c-a),u=Math.atan2(c-a,o-r),f=t.clone();f.needsUpdate=!0,f.repeat.set(h/.13,l/.13);let d=n.clone();d.map=f;let m=new Be(new Dn(h,l-.08),d);m.position.set((r+o)/2,l/2+.02,(a+c)/2),m.rotation.y=-u,m.castShadow=!0,m.receiveShadow=!0,s.add(m);let x=Math.round(h/2.4);for(let g=0;g<=x;g++){let p=r+(o-r)*g/x,y=a+(c-a)*g/x,_=Os(.05,.05,l+.1,e);_.position.set(p,(l+.1)/2,y),s.add(_);let v=new Be(new It(.065,8,6),e);v.position.set(p,l+.1,y),s.add(v)}s.add(Nn(new E(r,l,a),new E(o,l,c),.035,e)),s.add(Nn(new E(r,.1,a),new E(o,.1,c),.02,e))};return i(ks,pl,11.2,pl,3.6),i(ks,pl,ks,11.6,2.4),gs(s)}function Sp(s,e,t,n=!1){let i=new gt,r=Vt(11958853,.65),a=Vt(2896440,.5,.5),o=t-e;for(let c=0;c<3;c++){let l=Qn(.13,.04,o,r,.015);l.position.set(s-.15+c*.15,.45,(e+t)/2),i.add(l)}for(let c=0;c<2;c++){let l=Qn(.04,.12,o,r,.015);l.position.set(s+.27,.68+c*.17,(e+t)/2),l.rotation.z=-.12,i.add(l)}for(let c of[e+.25,t-.25]){let l=Qn(.55,.06,.06,a,.02);l.position.set(s+.02,.4,c),i.add(l),i.add(Nn(new E(s-.2,0,c),new E(s-.2,.42,c),.03,a)),i.add(Nn(new E(s+.22,0,c),new E(s+.3,.95,c),.03,a))}return n&&(i.position.x=2*s,i.scale.x=-1),gs(i)}function Ep(s,e,t){let n=new gt,i=Qn(1,1.85,.75,Vt(15330800,.45,.1),.04);i.position.y=.925,n.add(i);let r=new Be(new Dn(.92,1.74),new rt({map:ap(),emissive:16777215,emissiveIntensity:0,roughness:.3})),a=r.material;a.emissiveMap=a.map,a.emissiveIntensity=.55,r.position.set(0,.95,.377),n.add(r);let o=Qn(1.06,.06,.8,Vt(1925038,.5),.02);o.position.y=1.88,n.add(o);let c=Os(.2,.2,.7,Vt(3833796,.5,.2),14);c.position.set(.75,.35,.1),n.add(c);let l=Os(.21,.21,.06,Vt(15265522,.5),14);return l.position.set(.75,.72,.1),n.add(l),n.position.set(s,0,e),n.rotation.y=t,gs(n)}function Tp(s,e,t){let n=new gt,i=Vt(5223333,.45,.3),r=Vt(1973794,.85),a=Vt(12106944,.3,.8),o=.33;for(let x of[-.52,.52]){let g=new Be(new ti(o,.028,8,30),r);g.position.set(x,o,0),n.add(g);for(let p=0;p<8;p++){let y=p/8*Math.PI;n.add(Nn(new E(x-Math.cos(y)*o,o-Math.sin(y)*o,0),new E(x+Math.cos(y)*o,o+Math.sin(y)*o,0),.004,a,4))}}let c=(x,g)=>new E(x,g,0),l=c(-.05,o-.02),h=c(-.18,.86),u=c(.42,.88);n.add(Nn(c(-.52,o),l,.022,i)),n.add(Nn(c(-.52,o),h,.02,i)),n.add(Nn(l,h,.026,i)),n.add(Nn(l,u,.028,i)),n.add(Nn(h.clone().add(c(.02,-.06)),u.clone().add(c(0,-.04)),.024,i)),n.add(Nn(u,c(.52,o),.022,i)),n.add(Nn(u,c(.38,1),.018,a));let f=Nn(new E(.38,1,-.26),new E(.38,1,.26),.016,a);n.add(f);let d=Qn(.22,.05,.1,Vt(2762018,.6),.02);d.position.set(-.2,.9,0),n.add(d);let m=Qn(.28,.2,.32,Vt(10193514,.9),.02);return m.position.set(.55,.92,0),n.add(m),n.position.set(s,0,e),n.rotation.set(0,t,.08),gs(n)}function wp(s,e){let t=new gt,n=Vt(7173242,.5,.5);t.add(Nn(new E(0,0,0),new E(0,5.6,0),.08,n,10)),t.add(Nn(new E(0,5.6,0),new E(.9,6,.4),.05,n,8));let i=Qn(.6,.14,.3,Vt(14672870,.4,.2),.05);return i.position.set(1.05,5.98,.45),i.rotation.y=-.4,t.add(i),t.position.set(s,0,e),gs(t)}function Ap(s,e,t){let n=new gt,i=Qn(.6,.38,.38,Vt(3117016,.5),.05);i.position.y=.19,n.add(i);let r=Qn(.62,.07,.4,Vt(15922421,.5),.03);r.position.y=.4,n.add(r);let a=Os(.04,.04,.24,Vt(10475503,.2),10);a.position.set(.15,.55,.05),n.add(a);let o=Os(.025,.025,.04,Vt(15755834,.4),8);return o.position.set(.15,.69,.05),n.add(o),n.position.set(s,0,e),n.rotation.y=t,gs(n)}function xd(s,e,t,n,i){let r=new gt,a=Qn(.62,.3,.32,Vt(i,.8),.12);a.position.y=.15,r.add(a);let o=new Be(new ti(.16,.018,6,16,Math.PI),Vt(2236962,.8));return o.position.y=.3,r.add(o),r.position.set(s,e,t),r.rotation.y=n,gs(r)}var yl=class{group=new gt;flipper;sunCards=[];cardCache=new Map;setSunColors(e,t){for(let n of this.sunCards)n.mat.map=this.cardTexture(n.text,e,t)}cardTexture(e,t,n){let i=`${e}|${t}|${n}`,r=this.cardCache.get(i);return r||(r=op(e,t,n),this.cardCache.set(i,r)),r}constructor(e,t,n,i=["#c41f38","#f6f1e6"]){let r=this.group,a=Qn(1.3,.05,.6,Vt(15262162,.6),.02);a.position.y=.72,r.add(a);let o=Vt(9080724,.4,.6);for(let d of[-.58,.58])for(let m of[-.24,.24]){let x=Os(.02,.02,.72,o,6);x.position.set(d,.36,m),r.add(x)}let c=Vt(3817285,.5,.3),l=new Dn(.4,.5),h=(d,m,x,g)=>{let p=new rt({map:this.cardTexture(d,m,x),roughness:.6,side:pn});return g&&this.sunCards.push({mat:p,text:d}),new Be(l,p)},u=[[-.3,"20","21",i[0],i[1]],[.3,"19","19","#22335c","#f4f0e4"]],f=null;for(let[d,m,x,g,p]of u){let y=Qn(.46,.6,.06,c,.02);y.position.set(d,1.05,-.06),y.rotation.x=-.18,r.add(y);let _=h(x,g,p,d<0);_.position.set(d,1.06,-.02),_.rotation.x=-.18,r.add(_);let v=new gt;v.position.set(d,1.06+.25*Math.cos(.18),-.02+.25*Math.sin(.18)+.005),v.rotation.x=-.18;let T=h(m,g,p,d<0);T.position.set(0,-.25,.006),v.add(T),r.add(v),m!==x&&(f=v);let S=new Be(new ti(.03,.006,6,12),o);S.position.copy(v.position),S.rotation.y=Math.PI/2,r.add(S)}this.flipper=f,r.position.set(e,0,t),r.rotation.y=n,gs(r)}setFlip(e){let t=e*e*(3-2*e);this.flipper.rotation.x=-.18-(Math.PI*2-.42)*t}};function Rp(){let s=new gt,{c:e,g:t}=nn(128,128);t.fillStyle="#e9f2f6",t.fillRect(0,0,128,128),t.strokeStyle="#2f7fc4",t.lineWidth=7;for(let r=0;r<3;r++){t.beginPath();for(let a=0;a<=128;a+=4)t.lineTo(a,78+r*16+Math.sin(a*.12)*5);t.stroke()}t.fillStyle="#e2483a",t.beginPath(),t.arc(64,44,20,0,Math.PI*2),t.fill();let n=new Be(new ma(.12,24),new rt({map:Tn(e),roughness:.7,side:pn}));n.position.y=.2,s.add(n);let i=new Be(new jt(.008,.01,.12,6),Vt(12884578,.6));return i.position.y=.04,s.add(i),s}var Pp=15327180;function Cp(){let s=new As;s.background=new nt(Pp),s.fog=new oa(Pp,70,150);let e=new Da(16773334,3.6);e.position.set(14,20,4),e.target.position.set(0,0,2.5),e.castShadow=!0,e.shadow.mapSize.set(4096,4096);let t=e.shadow.camera;t.left=-21,t.right=21,t.top=21,t.bottom=-21,t.near=2,t.far=80,e.shadow.bias=-25e-5,e.shadow.normalBias=.025,e.shadow.radius=2.2,s.add(e,e.target),s.add(new Ia(13624063,14203276,1.35)),pp(s),mp(s);let n=new gl;s.add(n.group),s.add(Mp()),s.add(bl({x:-11.2,z:-6,height:8.6,spread:3.4,seed:3,lean:.6,clumps:220})),s.add(bl({x:11.4,z:-5.7,height:6.8,spread:2.6,seed:8,lean:-.4,clumps:150})),s.add(bl({x:-11.6,z:11.6,height:5.2,spread:2,seed:15,lean:.3,clumps:90}));let i=(c,l)=>Math.abs(c+9.95)<.55&&l>1.2&&l<5.8||Math.abs(c+10.1)<.7&&Math.abs(l-8.6)<.7||Math.hypot(c+11.2,l+6)<.9||Math.hypot(c-11.4,l+5.7)<.8;s.add(yp(i)),s.add(_p(i));let r=[];for(let c=0;c<7;c++)r.push([ks+.45+c%2*.3,-4+c*.75,1.6+c*7%5*.12]);for(let c=0;c<4;c++)r.push([ks+.45+c%2*.3,10+c*.6,1.5+c*3%4*.12]);let a=vp(r);s.add(a.group),s.add(Sp(-9.95,1.5,5.5,!0)),s.add(Ep(-10.15,8.6,Math.PI/2)),s.add(Tp(-10.5,10.6,Math.PI/2+.05)),s.add(wp(-11.7,12.4)),s.add(Ap(-10,.6,1.2)),s.add(xd(-9.92,.47,5,Math.PI/2,14242619)),s.add(xd(-10.2,0,6.1,1.3,2838406));let o=new yl(-9,6.9,Math.PI/2);return s.add(o.group),{scene:s,sun:e,hoop:n,scoreBoard:o,update(c){xl.uTime.value=c,a.update(c)}}}function Up(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new Xt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Ip(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let m=Ip(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Ip(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Cn(a,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);o.setComponent(f+u,m,x)}}else a.set(h.array,c);c+=h.count*t}return i!==void 0&&(o.gpuType=i),o}var qa={neutral:{brow:0,browTilt:0,eye:1,mouth:0,smile:0},focus:{brow:-.35,browTilt:.35,eye:.85,mouth:0,smile:-.1},effort:{brow:-.5,browTilt:.65,eye:.45,mouth:.3,smile:-.25},roar:{brow:.25,browTilt:.8,eye:.3,mouth:1,smile:0},cheer:{brow:.6,browTilt:-.15,eye:.55,mouth:.75,smile:.7},smile:{brow:.2,browTilt:-.2,eye:.7,mouth:0,smile:.85},surprise:{brow:1,browTilt:-.35,eye:1.3,mouth:.55,smile:0},dismay:{brow:.35,browTilt:-.75,eye:.7,mouth:.08,smile:-.75}},Dp=()=>({...qa.neutral}),p_=(s,e,t,n)=>(n.brow=s.brow+(e.brow-s.brow)*t,n.browTilt=s.browTilt+(e.browTilt-s.browTilt)*t,n.eye=s.eye+(e.eye-s.eye)*t,n.mouth=s.mouth+(e.mouth-s.mouth)*t,n.smile=s.smile+(e.smile-s.smile)*t,n);function Lp(s,e,t,n){if(!s.length)Object.assign(n,qa.neutral);else{let a=0;for(let c=0;c<s.length;c++)s[c].t<=e&&(a=c);let o=s[a];if(e<s[0].t||a===0)Object.assign(n,qa[o.e]);else{let c=o.blend??.18,l=Math.min(1,Math.max(0,(e-o.t)/c));l=l*l*(3-2*l),p_(qa[s[a-1].e],qa[o.e],l,n)}}let i=3.4+t%1.7,r=(e+t*1.31)%i;if(r<.14&&n.eye>.45){let a=Math.sin(r/.14*Math.PI);n.eye*=1-.9*a}return n}var Xe={ankleH:.085,shin:.47,thigh:.46,hipW:.095,hipDown:.05,waistUp:.1,torso:.47,shoulderY:.4,shoulderW:.205,neck:.085,headR:.128,upperArm:.3,foreArm:.275,hand:.1,footFwd:.2,footBack:.065},Za=Xe.thigh+Xe.shin,ja=Xe.ankleH+Za*.985+Xe.hipDown,it=0,$e=1,Tt=[1,-1],mn=()=>new E,Vs=()=>new vt,Nr=class{pelvis=mn();pelvisQ=Vs();waist=mn();chestQ=Vs();neck=mn();head=mn();headQ=Vs();shoulder=[mn(),mn()];elbow=[mn(),mn()];wrist=[mn(),mn()];handQ=[Vs(),Vs()];hip=[mn(),mn()];knee=[mn(),mn()];ankle=[mn(),mn()];footQ=[Vs(),Vs()];forward=mn();face=Dp()},Ai=new E,zs=new E;function bd(s,e,t,n,i,r,a){Ai.subVectors(e,s);let o=Ai.length();o<1e-5?(Ai.set(0,-1,0),o=1e-5):Ai.divideScalar(o);let c=(t+n)*.9995,l=Math.abs(t-n)+.01,h=Math.min(c,Math.max(l,o)),u=(t*t-n*n+h*h)/(2*h),f=Math.sqrt(Math.max(0,t*t-u*u));return zs.copy(i).addScaledVector(Ai,-i.dot(Ai)),zs.lengthSq()<1e-8&&(zs.set(0,0,1).addScaledVector(Ai,-Ai.z),zs.lengthSq()<1e-8&&zs.set(1,0,0)),zs.normalize(),r.copy(s).addScaledVector(Ai,u).addScaledVector(zs,f),a.copy(s).addScaledVector(Ai,h),o<=c}var Fp=new E,Ri=new E,xs=new E;function Np(s,e,t,n){Ri.subVectors(t,e);let i=Ri.length();return i<1e-6?Ri.set(0,1,0):Ri.divideScalar(i),xs.copy(n).addScaledVector(Ri,-n.dot(Ri)),xs.lengthSq()<1e-8&&(xs.set(0,0,1).addScaledVector(Ri,-Ri.z),xs.lengthSq()<1e-8&&xs.set(1,0,0)),xs.normalize(),Fp.crossVectors(Ri,xs),s.makeBasis(Fp,Ri,xs),s.setPosition(e),s}var IE=new lt;function Hr(s,e){return s.setFromAxisAngle(m_,e)}var m_=new E(0,1,0);function yd(s,e,t,n=12){let i=[];for(let a=0;a<=5;a++){let o=-Math.PI/2+a/5*(Math.PI/2);i.push(new le(Math.max(1e-4,Math.cos(o)*e),Math.sin(o)*e))}for(let a=0;a<=5;a++){let o=a/5*(Math.PI/2);i.push(new le(Math.max(1e-4,Math.cos(o)*t),s+Math.sin(o)*t))}return new os(i,n)}function _d(s,e,t=12){let n=[],i=e[0][1],r=e[e.length-1][1],a=4;for(let o=0;o<=a;o++){let c=-Math.PI/2+o/a*(Math.PI/2);n.push(new le(Math.max(1e-4,Math.cos(c)*i),Math.sin(c)*i))}for(let[o,c]of e.slice(1,-1))n.push(new le(c,o*s));for(let o=0;o<=a;o++){let c=o/a*(Math.PI/2);n.push(new le(Math.max(1e-4,Math.cos(c)*r),s+Math.sin(c)*r))}return new os(n,t)}function si(s,e,t,n,i=14){let r=new jt(n,t,e-s,i,1,!1);return r.translate(0,(s+e)/2,0),r}function vd(s,e,t){let n=new os(s.map(([i,r])=>new le(i,r)),e);return n.rotateY(Math.PI),n.scale(1,1,t),n.computeVertexNormals(),n}function g_(s){let e=[],t=new It(1,6,4),n=new vt().setFromAxisAngle(new E(1,0,0),-.35),i=new E(0,s*.03,-s*.05),r=110,a=Math.PI*.52,o=new lt,c=new E,l=new E,h=new E,u=new E,f=new E,d=x=>{let g=Math.sin(x*127.1+31.7)*43758.5453;return g-Math.floor(g)};for(let x=0;x<r;x++){let g=a*Math.sqrt((x+.5)/r),p=x*2.39996;if(c.set(Math.sin(g)*Math.cos(p),Math.cos(g),Math.sin(g)*Math.sin(p)).applyQuaternion(n),l.set(c.x*.95,c.y,c.z).multiplyScalar(s*1.06).add(i),l.z>s*.5&&l.y<s*.5)continue;u.copy(c).addScaledVector(new E(0,-1,0),.3+.55*(1-c.y)).normalize(),h.set(0,1,0).cross(u),h.lengthSq()<1e-4&&h.set(1,0,0),h.normalize();let y=.8+.4*d(x);for(let _=0;_<3;_++){let v=s*(.088-.012*_);f.copy(l).addScaledVector(u,s*(.02+.078*_)*y).addScaledVector(h,(_%2?1:-1)*s*.013),o.makeScale(v,v*1.15,v).setPosition(f),e.push(t.clone().applyMatrix4(o))}}let m=Up(e);for(let x of e)x.dispose();return t.dispose(),m}var x_=new E(1,1,1),Gs=new E,bs=new E,Hp=new Map;function Bp(s){let e=JSON.stringify(s),t=Hp.get(e);return t||(t=lp(s),Hp.set(e,t)),t}var kp=s=>s===16052972?13225170:16052972,Op=s=>new nt(s).lerp(new nt(3814962),.5),_l=class{group=new gt;pelvisM;torsoM;neckM;headM;upperM=[];foreM=[];handM=[];thighM=[];shinM=[];footM=[];eyes=[];brows=[];jaw;mouth;teeth;lip;R=.128;scale;kit;constructor(e,t=1){this.scale=t;let n=t,i=e.build??1,r=(k,te=.6)=>new rt({color:k,roughness:te}),a=r(e.skin,.55),o=r(e.hair,.85),c=e.jersey?new rt({map:Bp(e.jersey),roughness:.62,alphaTest:.5,alphaToCoverage:!0}):r(e.shirt,.75),l=r(e.tee?e.shirt:e.sleeve??e.skin,e.tee?.75:.55),h=r(e.shorts,.6),u=r(e.shortsTrim,.6),f=r(e.socks,.8),d=r(e.shoes,.45),m=r(e.sole,.6),x=r(kp(e.shoes),.7),g=new rt({color:Op(e.sole),roughness:.8}),p=e.shoeAccent!==void 0?r(e.shoeAccent,.5):void 0,y=e.headband!==void 0?r(e.headband,.7):void 0,_=e.wristband!==void 0?r(e.wristband,.8):void 0,v=e.kneeSleeve!==void 0?r(e.kneeSleeve,.75):void 0,T=v?r(e.kneeSleeveTrim??e.kneeSleeve,.7):void 0;this.kit={shirt:c,shorts:h,trim:u,socks:f,shoes:d,sole:m,lace:x,outsole:g,accent:p,headband:y,wristband:_,knee:v,kneeTrim:T};let S=r(1774866,.4),b=(...k)=>{let te=new gt;te.matrixAutoUpdate=!1;for(let de of k)de.castShadow=!0,de.receiveShadow=!0,te.add(de);return this.group.add(te),te},M=(k,te)=>new Be(k,te),U=vd([[1e-4,-.2],[.15,-.2],[.17,-.12],[.168,0],[.155,.09],[.15,.13],[1e-4,.13]].map(([k,te])=>[k*n*i,te*n]),18,.74),P=M(si(.1*n,.135*n,.152*n*i,.15*n*i,18),u);P.scale.z=.76,this.pelvisM=b(M(U,(e.longPants,h)),P);let L=e.tee?[[1e-4,0],[.15,0],[.155,.1],[.17,.25],[.19,.35],[.2,.41],[.15,.46],[.06,.48],[1e-4,.48]]:[[1e-4,0],[.148,0],[.152,.1],[.168,.24],[.188,.34],[.192,.4],[.14,.455],[.06,.475],[1e-4,.475]],N=vd(L.map(([k,te])=>[k*n*i,te*n]),20,.66),I=[M(N,c)];if(e.jersey){let k=L.filter(([,te])=>te>=.2).map(([te,de])=>[te*.965*n*i,Math.min(de,.468)*n]);I.push(M(vd(k,20,.66),a))}this.torsoM=b(...I);let C=yd(Xe.neck*1.3*n,.052*n,.048*n,10);this.neckM=b(M(C,a));let F=[],G=[],R=Xe.headR*n;this.R=R;let Z=new It(R,20,16);Z.scale(.93,1.06,1),F.push(M(Z,a));let z=M(new It(R*.72,14,10),a);z.position.set(0,-R*.38,R*.18),F.push(z),this.jaw=z;let q=M(new It(R*.14,8,6),a);q.position.set(0,-R*.1,R*.98),F.push(q);for(let k of[-1,1]){let te=M(new It(R*.2,8,6),a);te.position.set(k*R*.93,-R*.05,-R*.05),te.scale.set(.6,1,1),F.push(te);let de=M(new It(R*.085,8,6),S);de.position.set(k*R*.34,R*.08,R*.9),de.scale.set(1,1.3,.6),G.push(de),this.eyes[k>0?it:$e]=de;let fe=M(new bi(R*.3,R*.075,R*.07,2,R*.03),o);fe.position.set(k*R*.33,R*.34,R*.875),fe.rotation.set(0,k*.32,0),G.push(fe),this.brows[k>0?it:$e]=fe}let ee=r(3872532,.6);this.mouth=M(new It(1,14,10),ee),this.teeth=M(new Ut(1,1,1),r(15986662,.5)),this.lip=M(new ti(R*.11,R*.024,6,14,Math.PI*.75),ee),G.push(this.mouth,this.teeth,this.lip);let be=new rt({color:new nt(e.skin).lerp(new nt(15230554),.32),roughness:.6});for(let k of[-1,1]){let te=new E(k*.5,-.15,0);te.z=Math.sqrt(1-(te.x/.93)**2-(te.y/1.06)**2);let de=new E(te.x/.93**2,te.y/1.06**2,te.z).normalize(),fe=M(new It(R*.15,12,8),be);fe.scale.set(1,.62,.22),fe.position.copy(te).multiplyScalar(R*.985),fe.quaternion.setFromUnitVectors(new E(0,0,1),de),G.push(fe)}let Ue=(k,te,de=0,fe=0,_e=1)=>{let He=new It(k,20,12,0,Math.PI*2,0,te);He.scale(.95,_e,1);let St=M(He,o);return St.position.set(0,de,fe),St.rotation.x=-.35,St};switch(e.hairStyle){case"short":{F.push(Ue(R*1.06,Math.PI*.5,R*.05,-R*.06,1.05));for(let k=0;k<5;k++){let te=(k-2)/2,de=M(new It(R*.24,8,6),o);de.scale.set(1,.7,.75),de.position.set(te*R*.5,R*(.5-Math.abs(te)*.06),R*(.74-Math.abs(te)*.12)),de.rotation.set(-.5,0,-te*.4),F.push(de)}break}case"buzz":F.push(Ue(R*1.075,Math.PI*.48,R*0,-R*.03));break;case"afro":{let k=new as(R,2),te=k.attributes.position;for(let fe=0;fe<te.count;fe++){bs.fromBufferAttribute(te,fe);let _e=1+Math.sin(bs.x*90)*Math.sin(bs.y*80)*Math.sin(bs.z*85)*.05;bs.multiplyScalar(_e),te.setXYZ(fe,bs.x,bs.y,bs.z)}k.scale(1.3,1.15,1.15),k.computeVertexNormals();let de=M(k,o);de.position.set(0,R*.45,-R*.35),F.push(de);break}case"twists":{F.push(Ue(R*1.06,Math.PI*.5,R*.03,-R*.05)),F.push(M(g_(R),o));break}case"bun":{F.push(Ue(R*1.08,Math.PI*.58,R*.03,-R*.07));let k=M(new It(R*.45,12,10),o);k.position.set(0,R*.95,-R*.45),F.push(k);break}case"long":{F.push(Ue(R*1.09,Math.PI*.6,R*.03,-R*.08));let k=M(new It(R*.95,14,10),o);k.scale.set(1.05,1.35,.55),k.position.set(0,-R*.35,-R*.62),F.push(k);break}case"cap":{F.push(Ue(R*1.08,Math.PI*.5,R*.02,-R*.06));let k=r(e.capColor??14240314,.7),te=M(new It(R*1.1,16,10,0,Math.PI*2,0,Math.PI*.5),k);te.position.set(0,R*.12,-R*.02),F.push(te);let de=M(new jt(R*.7,R*.7,R*.08,14,1,!1,-Math.PI/2,Math.PI),k);de.scale.set(1,1,1.2),de.position.set(0,R*.15,R*.75),F.push(de);break}}if(e.headband){let k=M(new ti(R*.9,R*.1,6,28),y);k.rotation.x=Math.PI/2-.06,k.position.set(0,R*.5,-R*.02),k.scale.set(1,1.02,1.4),F.push(k)}this.headM=b(...F);for(let k of G)k.castShadow=!1,k.receiveShadow=!0,this.headM.add(k);for(let k of[it,$e]){let te=M(_d(Xe.upperArm*n,[[0,.054*n*i],[.4,.058*n*i],[.8,.047*n*i],[1,.044*n*i]]),k===$e&&e.sleeve?l:a),de=[[1e-4,-.05],[.034,-.044],[.055,-.024],[.065,.008],[.066,.045],[.061,.09],[.054,.13],[.046,.158]],fe=new os(de.map(([ae,pe])=>new le(ae*n*i,pe*n)),14);fe.translate(-Tt[k]*.006*n*i,0,0);let _e=M(fe,k===$e&&e.sleeve||e.tee?l:a),He=[te,_e];if(e.tee){let ae=M(si(-.02*n,.14*n,.068*n*i,.062*n*i),l);He.push(ae)}this.upperM[k]=b(...He);let Re=[M(_d(Xe.foreArm*n,[[0,.045*n*i],[.25,.049*n*i],[.7,.038*n*i],[1,.034*n*i]]),k===$e&&e.sleeve?l:a)];_&&k===(e.wristbandSide==="right"?$e:it)&&Re.push(M(si(Xe.foreArm*n*.78,Xe.foreArm*n*.97,.041*n,.038*n),_)),this.foreM[k]=b(...Re);let Ze=M(new bi(.075*n,Xe.hand*n,.035*n,2,.016*n),a);Ze.position.y=Xe.hand*n*.48;let je=M(yd(.045*n,.014*n,.012*n,6),a);je.position.set((k===it?1:-1)*.03*n,.02*n,.012*n),je.rotation.z=(k===it?-1:1)*.7,this.handM[k]=b(Ze,je)}for(let k of[it,$e]){let de=[M(yd(Xe.thigh*n,.078*n*i,.06*n*i),e.longPants?h:a)],fe=e.longPants?Xe.thigh*1.02:Xe.thigh*.74;if(de.push(M(si(-.04*n,fe*n,.115*n*i,.108*n*i,14),h)),e.longPants||de.push(M(si(fe*n-.025*n,fe*n,.111*n*i,.109*n*i,14),u)),!e.longPants&&e.shortsTrim!==e.shorts){let ke=M(new Ut(.024*n,fe*n*.95,.014*n),u);ke.position.set(-Tt[k]*.112*n*i,fe*n/2-.03*n,0),de.push(ke)}let _e=v&&k===(e.kneeSleeveSide==="right"?$e:it),He=ke=>(.078+(.06-.078)*ke)*n*i;if(_e){let ke=Xe.thigh*n,Ce=.84,Ke=.007*n*i;de.push(M(si(ke*Ce,ke,He(Ce)+Ke,He(1)+Ke,16),v)),de.push(M(si(ke*Ce,ke*(Ce+.035),He(Ce)+Ke+.002*n,He(Ce+.035)+Ke+.002*n,16),T))}this.thighM[k]=b(...de);let Re=[M(_d(Xe.shin*n,[[0,.06*n*i],[.2,.069*n*i],[.45,.056*n*i],[.75,.045*n*i],[1,.042*n*i]]),e.longPants?h:a)];if(e.longPants?Re.push(M(si(0,Xe.shin*n,.07*n,.06*n),h)):Re.push(M(si(Xe.shin*n*.6,Xe.shin*n*1,.052*n,.047*n),f)),_e){let ke=Xe.shin*n,Ce=.007*n*i,Ke=.24;Re.push(M(si(0,ke*Ke,.06*n*i+Ce,.0685*n*i+Ce,16),v)),Re.push(M(si(ke*(Ke-.03),ke*Ke,.068*n*i+Ce+.002*n,.0685*n*i+Ce+.002*n,16),T)),Re.push(M(new It(.06*n*i+Ce,16,12),v))}this.shinM[k]=b(...Re);let Ze=M(new bi(.105*n,.085*n,(Xe.footFwd+Xe.footBack+.03)*n,2,.035*n),d);Ze.position.set(0,-.03*n,(Xe.footFwd-Xe.footBack)/2*n);let je=M(new bi(.119*n,.037*n,(Xe.footFwd+Xe.footBack+.05)*n,2,.015*n),m);je.position.set(0,-Xe.ankleH*n+.0265*n,(Xe.footFwd-Xe.footBack)/2*n);let ae=M(si(-.02*n,.075*n,.062*n,.057*n),d),pe=M(new bi(.117*n,.014*n,(Xe.footFwd+Xe.footBack+.048)*n,2,.006*n),g);pe.position.set(0,-Xe.ankleH*n+.007*n,(Xe.footFwd-Xe.footBack)/2*n);let me=[Ze,je,ae,pe],De=(Xe.footFwd-Xe.footBack)/2*n,ve=M(new bi(.048*n,.012*n,.11*n,1,.005*n),x);if(ve.position.set(0,.012*n,De+.04*n),ve.rotation.x=.28,me.push(ve),p)for(let ke of[-1,1]){let Ce=M(new Ut(.006*n,.024*n,.12*n),p);Ce.position.set(ke*.051*n,-.02*n,De-.01*n),Ce.rotation.x=-.15,me.push(Ce)}this.footM[k]=b(...me);for(let ke of me.slice(3))ke.castShadow=!1}}setKit(e){let t=this.kit;e.jersey&&t.shirt.map&&(t.shirt.map=Bp(e.jersey));let n=(i,r)=>{i&&r!==void 0&&i.color.setHex(r)};n(t.shorts,e.shorts),n(t.trim,e.shortsTrim),n(t.socks,e.socks),n(t.shoes,e.shoes),n(t.sole,e.sole),e.sole!==void 0&&t.outsole?.color.copy(Op(e.sole)),e.shoes!==void 0&&n(t.lace,kp(e.shoes)),n(t.accent,e.shoeAccent),n(t.headband,e.headband),n(t.wristband,e.wristband),n(t.knee,e.kneeSleeve),n(t.kneeTrim,e.kneeSleeveTrim??e.kneeSleeve)}applyFace(e){let t=e.face,n=this.R;for(let l of[it,$e]){let h=Math.min(1.4,Math.max(.08,t.eye));this.eyes[l].scale.set(1+.12*Math.max(0,h-1),1.3*h,.6),this.brows[l].position.y=(.34+.07*t.brow)*n,this.brows[l].rotation.z=Tt[l]*t.browTilt*.45}let i=Math.min(1,Math.max(0,t.mouth));this.jaw.position.y=(-.38-.09*i)*n;let r=(-.46-.06*i)*n,a=n*(.12+.13*i+.04*Math.max(0,t.smile)*i),o=n*(.02+.26*i);this.mouth.scale.set(a,o,n*.05),this.mouth.position.set(0,r,n*(.865+.012*i));let c=i<.2&&Math.abs(t.smile)>.15;if(this.mouth.visible=!c,this.lip.visible=c,c){let h=.35+.65*Math.min(1,Math.abs(t.smile));this.lip.scale.set(1,h,1),this.lip.rotation.set(0,0,t.smile>0?-Math.PI*.875:Math.PI*.125),this.lip.position.set(0,r+Math.sign(t.smile)*.1*n*h,n*.885)}this.teeth.visible=i>.35,this.teeth.visible&&(this.teeth.scale.set(a*1.3,Math.min(.05*n,o*.3),.02*n),this.teeth.position.set(0,r+o*.62,n*(.908+.012*i)))}attach(e,t){t.traverse(n=>{n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0)}),this.handM[e].add(t)}apply(e){let t=(i,r,a)=>{i.matrix.compose(r,a,x_),i.matrixWorldNeedsUpdate=!0},n=(i,r,a,o)=>{Np(i.matrix,r,a,o),i.matrixWorldNeedsUpdate=!0};t(this.pelvisM,e.pelvis,e.pelvisQ),t(this.torsoM,e.waist,e.chestQ),n(this.neckM,e.neck,e.head,Gs.set(0,0,1).applyQuaternion(e.headQ)),t(this.headM,e.head,e.headQ),this.applyFace(e);for(let i of[it,$e])Gs.copy(e.forward),n(this.upperM[i],e.shoulder[i],e.elbow[i],Gs),n(this.foreM[i],e.elbow[i],e.wrist[i],Gs),t(this.handM[i],e.wrist[i],e.handQ[i]),Gs.set(0,0,1).applyQuaternion(e.footQ[i]),n(this.thighM[i],e.hip[i],e.knee[i],Gs),n(this.shinM[i],e.knee[i],e.ankle[i],Gs),t(this.footM[i],e.ankle[i],e.footQ[i])}};var Br=class{group=new gt;members=[];byName=new Map;add(e,t){let n=new _l(t,e.scale),i={actor:e,model:n,pose:new Nr};return this.members.push(i),this.byName.set(e.name,i),this.group.add(n.group),i}precompute(e,t,n=()=>!0){for(let i of this.members)n(i.actor.name)&&i.actor.precompute(e,t)}update(e){for(let t of this.members)t.actor.solve(e,t.pose),t.model.apply(t.pose)}};var Ws=class{keys;tx=[];tz=[];constructor(e){this.keys=e.slice().sort((t,n)=>t.t-n.t),this.computeTangents()}computeTangents(){let e=this.keys,t=e.length;for(let n=0;n<t;n++){let i=e[n];if(i.stop){this.tx[n]=0,this.tz[n]=0;continue}if(i.vx!==void 0&&i.vz!==void 0){this.tx[n]=i.vx,this.tz[n]=i.vz;continue}if(n===0||n===t-1){let _=e[Math.max(0,n-1)],v=e[Math.min(t-1,n+1)],T=v.t-_.t;this.tx[n]=T>0?(v.x-_.x)/T:0,this.tz[n]=T>0?(v.z-_.z)/T:0;continue}let r=e[n-1],a=e[n+1],o=i.t-r.t,c=a.t-i.t,l=(i.x-r.x)/o,h=(i.z-r.z)/o,u=(a.x-i.x)/c,f=(a.z-i.z)/c,d=(l*c+u*o)/(o+c),m=(h*c+f*o)/(o+c),x=Math.hypot(l,h),g=Math.hypot(u,f),p=Math.hypot(d,m),y=Math.min(x,g)*1.6+.05;if(p>y&&(d*=y/p,m*=y/p),x>.01&&g>.01){let _=(l*u+h*f)/(x*g),v=Ge((_+.2)/1.2,.15,1);d*=v,m*=v}this.tx[n]=d,this.tz[n]=m}}seg(e){let t=this.keys;if(e<=t[0].t)return-1;if(e>=t[t.length-1].t)return t.length-1;let n=0,i=t.length-1;for(;i-n>1;){let r=n+i>>1;t[r].t<=e?n=r:i=r}return n}eval(e,t=[0,0,0,0]){let n=this.keys,i=this.seg(e);if(i<0)return t[0]=n[0].x,t[1]=n[0].z,t[2]=0,t[3]=0,t;if(i>=n.length-1){let _=n[n.length-1];return t[0]=_.x,t[1]=_.z,t[2]=0,t[3]=0,t}let r=n[i],a=n[i+1],o=a.t-r.t,c=(e-r.t)/o,l=c*c,h=l*c,u=2*h-3*l+1,f=h-2*l+c,d=-2*h+3*l,m=h-l,x=(6*l-6*c)/o,g=3*l-4*c+1,p=(-6*l+6*c)/o,y=3*l-2*c;return t[0]=u*r.x+f*o*this.tx[i]+d*a.x+m*o*this.tx[i+1],t[1]=u*r.z+f*o*this.tz[i]+d*a.z+m*o*this.tz[i+1],t[2]=x*r.x+g*this.tx[i]+p*a.x+y*this.tx[i+1],t[3]=x*r.z+g*this.tz[i]+p*a.z+y*this.tz[i+1],t}get start(){return this.keys[0].t}get end(){return this.keys[this.keys.length-1].t}},ys=class{constructor(e,t=0){this.fallback=t;this.keys=e.slice().sort((n,i)=>n.t-i.t)}fallback;keys;eval(e){let t=this.keys;if(!t.length)return this.fallback;if(e<=t[0].t)return t[0].v;if(e>=t[t.length-1].t)return t[t.length-1].v;let n=0,i=t.length-1;for(;i-n>1;){let c=n+i>>1;t[c].t<=e?n=c:i=c}let r=t[n],a=t[i],o=(e-r.t)/(a.t-r.t);return o=o*o*(3-2*o),r.v+(a.v-r.v)*o}};function Vp(s,e,t=.02){let n=s.start,i=s.end,r=Math.max(2,Math.ceil((i-n)/t)+1),a=new Float64Array(r),o=new Float64Array(r),c=[0,0,0,0];for(let p=0;p<r;p++)s.eval(n+p*t,c),a[p]=c[0],o[p]=c[1];let l=Math.ceil(e*3/t),h=[],u=0;for(let p=-l;p<=l;p++){let y=Math.exp(-.5*(p*t/e)**2);h.push(y),u+=y}let f=new Float64Array(r),d=new Float64Array(r);for(let p=0;p<r;p++){let y=0,_=0;for(let v=-l;v<=l;v++){let T=Math.min(r-1,Math.max(0,p+v));y+=a[T]*h[v+l],_+=o[T]*h[v+l]}f[p]=y/u,d[p]=_/u}let m=[],x=Math.max(1,Math.round(.04/t));for(let p=0;p<r;p+=x){let y=Math.max(0,p-1),_=Math.min(r-1,p+1),v=(f[_]-f[y])/((_-y)*t||1),T=(d[_]-d[y])/((_-y)*t||1);m.push({t:n+p*t,x:f[p],z:d[p],vx:v,vz:T})}let g=r-1;return m[m.length-1].t<n+g*t-1e-6&&m.push({t:n+g*t,x:f[g],z:d[g],vx:0,vz:0}),m}var Sd=240,Ka=1/Sd,zp=9.81,dn=new E,Wi=new E,Gp=new vt,eo=new vt,kr=new Mn,to=new E(1,0,0),no=Xe.footFwd+.025,b_=Xe.footBack+.025,Wp=.058,vl=.55,y_=.3,Md=60,Xp=new E,__=new E;function $p(s,e,t,n,i,r){let a=Math.sin(t),o=Math.cos(t),c=s+a*no*i,l=e+o*no*i,h=Xe.ankleH*i,u=h*Math.cos(n)+no*i*Math.sin(n),f=h*Math.sin(n)-no*i*Math.cos(n);return r.set(c+a*f,u,l+o*f)}function Yp(s,e,t){let n=1/0;for(let i of[no,-b_])for(let r of[Wp,-Wp])Xp.set(r*t,-Xe.ankleH*t,i*t).applyQuaternion(e),n=Math.min(n,s.y+Xp.y);n<0&&(s.y-=n)}var Qp=new E(0,0,1),Xi=class{name;path;face;crouch;width;lean;stagger;sit;expr;phase;arms;look;clips;scale;energy;seatY;yawData=new Float32Array(0);simT0=0;reachFixFrom=-1/0;syncAt=void 0;simFixFrom=-1/0;debugStances;spliceStances(e,t,n){let i=this.syncAt,r=t.findIndex(h=>h.t1>i);if(r<0)return e.map(h=>({...h}));let a=t[r],o=[];for(let h of e){if(h.t0>=a.t0-.25)break;o.push({...h})}if(!o.length)return t.map(h=>({...h}));let c=o[o.length-1];Math.hypot(c.x-a.x,c.z-a.z)<.005&&Math.abs(Pr(c.yaw-a.yaw))<.02&&c.t1>=a.t0?(c.t1=a.t1,c.tp=a.tp??a.t0):(c.t1=Math.max(c.t0+.05,Math.min(c.t1,a.t0-.22)),o.push({...a}));for(let h=r+1;h<t.length;h++)o.push({...t[h]});return o}dropData=new Float32Array(0);stances=[[],[]];airIntervals=[];handProvider=null;ballProvider=null;constructor(e){this.name=e.name,this.path=new Ws(e.path);let t=e.smooth??.1;t>0&&(this.path=new Ws(Vp(this.path,t))),this.face=(e.face??[{t:0,mode:"travel"}]).slice().sort((n,i)=>n.t-i.t),this.crouch=new ys(e.crouch??[],.15),this.width=new ys(e.width??[],.12),this.lean=new ys(e.lean??[],0),this.stagger=new ys(e.stagger??[],0),this.sit=new ys(e.sit??[],0),this.expr=(e.expr??[]).slice().sort((n,i)=>n.t-i.t),this.phase=[...e.name].reduce((n,i)=>n+i.charCodeAt(0)*.37,0),this.arms=(e.arms??[{t:0,mode:"swing"}]).slice().sort((n,i)=>n.t-i.t),this.look=(e.look??[{t:0,target:"ball"}]).slice().sort((n,i)=>n.t-i.t),this.clips=(e.clips??[]).slice().sort((n,i)=>n.t0-i.t0),this.scale=e.scale??1,this.energy=e.energy??1,this.seatY=e.seatY,this.reachFixFrom=e.reachFixFrom??-1/0,this.syncAt=e.syncAt}fixOn(e){return this.syncAt!==void 0&&e<this.syncAt||e>=this.reachFixFrom}fixW(e,t){let n=ye(this.reachFixFrom,this.reachFixFrom+t,e);return this.syncAt===void 0?n:Math.max(n,1-ye(this.syncAt-t,this.syncAt,e))}precompute(e,t){this.simT0=e;let n=Math.ceil((t-e)*Sd)+2;this.yawData=new Float32Array(n),this.airIntervals=[];for(let i of this.clips)i.feet?this.airIntervals.push([i.t0,i.t1]):i.air&&this.airIntervals.push(i.air);if(this.simYaw(e,n),this.syncAt===void 0)this.simFixFrom=this.reachFixFrom,this.simGait(e,n);else{this.simFixFrom=-1/0,this.simGait(e,n);let i=this.stances;this.simFixFrom=this.reachFixFrom,this.simGait(e,n);let r=this.stances;this.stances=[this.spliceStances(i[it],r[it],it),this.spliceStances(i[$e],r[$e],$e)],this.debugStances={A:r,B:i}}this.simDrop(e,t)}simDrop(e,t){let n=Math.ceil((t-e)*Md)+2,i=new Float32Array(n),r=new Nr,a;for(let f=0;f<n;f++){let d=e+f/Md;a=this.frame(d,a),i[f]=this.placeFeet(d,a,this.clipAt(d),r)}let o=4,c=2,l=new Float32Array(n);for(let f=0;f<n;f++){let d=0;for(let m=Math.max(0,f-o);m<=Math.min(n-1,f+o);m++)d=Math.max(d,i[m]);l[f]=d}let h=[],u=0;for(let f=-3*c;f<=3*c;f++){let d=Math.exp(-.5*(f/c)**2);h.push(d),u+=d}this.dropData=new Float32Array(n);for(let f=0;f<n;f++){let d=0;for(let m=-3*c;m<=3*c;m++)d+=l[Math.min(n-1,Math.max(0,f+m))]*h[m+3*c];this.dropData[f]=d/u}}airFade(e){let t=1;for(let[n]of this.airIntervals)e<n&&(t=Math.min(t,ye(0,.1,n-e)));return t}smoothDropAt(e){let t=this.dropData.length;if(t<2)return 0;let n=(e-this.simT0)*Md;if(n<=0||n>=t-1)return 0;let i=Math.floor(n);return Ie(this.dropData[i],this.dropData[i+1],n-i)}desiredYaw(e,t,n,i,r,a){let o=this.face[0];for(let l of this.face)if(l.t<=e)o=l;else break;let c=a;if(o.mode==="travel")i*i+r*r>.16&&(c=Math.atan2(i,r));else if(o.mode==="angle")c=o.angle??0;else if(o.target){let l=typeof o.target=="function"?o.target(e):o.target,h=l[0]-t,u=l[1]-n;h*h+u*u>.01&&(c=Math.atan2(h,u))}return{base:c,yaw:c+(o.offset??0),omega:o.omega??11}}simYaw(e,t){let n=[0,0,0,0];this.path.eval(e,n);let i=this.desiredYaw(e,n[0],n[1],n[2],n[3],0),r=i.yaw,a=0;for(let o=0;o<t;o++){let c=e+o*Ka;this.path.eval(c,n),i=this.desiredYaw(c,n[0],n[1],n[2],n[3],i.base);let l=i.yaw,h=Pr(l-r),u=i.omega,f=u*u*h-2*u*a;a+=f*Ka,a=Ge(a,-13,13),r+=a*Ka,this.yawData[o]=r}}yawAt(e){let t=Ge((e-this.simT0)*Sd,0,this.yawData.length-1.001),n=Math.floor(t);return Ie(this.yawData[n],this.yawData[n+1],t-n)}inAir(e){for(let[t,n]of this.airIntervals)if(e>=t&&e<n)return!0;return!1}clipAt(e){let t=null;for(let n of this.clips)e>=n.t0&&e<n.t1&&(t=n);return t}accel(e,t){let n=this.path.eval(e-.04,[0,0,0,0]),i=this.path.eval(e+.04,[0,0,0,0]);return t[0]=(i[2]-n[2])/.08,t[1]=(i[3]-n[3])/.08,t}widthAt(e,t){let n=t??this.path.eval(e,[0,0,0,0]),i=Math.hypot(n[2],n[3]),r=this.yawAt(e),a=i>.05?Math.abs((n[2]*Math.cos(r)-n[3]*Math.sin(r))/i):0,o=this.width.eval(e),c=ye(1.3,3,i)*(1-ye(.5,.85,a));return Ie(o,Math.min(o,.11),c)*this.scale}plantAt(e,t,n){let i=this.path.eval(t,[0,0,0,0]),r=this.yawAt(t),a=this.widthAt(t,i),o=Math.cos(r),c=-Math.sin(r),l=this.accel(t,[0,0]),h=Ge(-l[0]*.028,-.2,.2),u=Ge(-l[1]*.028,-.2,.2),f=this.stagger.eval(t)*Tt[e]*this.scale+this.sit.eval(t)*.44*this.scale;return n[0]=i[0]+o*Tt[e]*a+h+Math.sin(r)*f,n[1]=i[1]+c*Tt[e]*a+u+Math.cos(r)*f,n[2]=r+Tt[e]*.12,n}simGait(e,t){let n=[[],[]];this.stances=n;let i=[0,0,0,0],r=[0,0,0];for(let h of[it,$e])this.plantAt(h,e,r),n[h].push({t0:-1e9,t1:1/0,x:r[0],z:r[1],yaw:r[2],fromAir:!1});let a=.05,o=[0,.5],c=!1,l=h=>n[h][n[h].length-1].t1===1/0;for(let h=1;h<t;h++){let u=e+h*Ka;if(this.inAir(u)){for(let S of[it,$e])l(S)&&(n[S][n[S].length-1].t1=u);c=!0;continue}if(c){c=!1;let S=this.clips.find(b=>b.feet?Math.abs(b.t1-u)<.02:b.air&&Math.abs(b.air[1]-u)<.02);for(let b of[it,$e])if(S?.feet){let M={pos:new E,q:new vt},U=this.frame(u-.001);S.feet(b,u-.001,U,M),kr.setFromQuaternion(M.q,"YXZ"),n[b].push({t0:u,t1:1/0,x:M.pos.x,z:M.pos.z,yaw:kr.y,fromAir:!0})}else if(S?.landing){this.path.eval(u,i);let M=this.yawAt(u),[U,P]=S.landing[b];n[b].push({t0:u,t1:1/0,x:i[0]+Math.cos(M)*U+Math.sin(M)*P,z:i[1]-Math.sin(M)*U+Math.cos(M)*P,yaw:M+Tt[b]*.12,fromAir:!0})}else this.plantAt(b,u,r),n[b].push({t0:u,t1:1/0,x:r[0],z:r[1],yaw:r[2],fromAir:!0});a=.05;continue}this.path.eval(u,i);let d=Math.hypot(i[2],i[3]),m=this.yawAt(u),x=d>.05?Math.abs((i[2]*Math.cos(m)-i[3]*Math.sin(m))/d):0,g=this.widthAt(u,i),p=Ge(.95+.4*d,1,3.3)*this.scale,y=Math.max(.5,2*(2*g-.16));p=Ie(p,Math.min(p,y),ye(.4,.85,x));let _=d>.18?d/p:0,v=u>=this.simFixFrom?Ie(.62,.36,ye(1.4,3.2,d)):Ie(.62,.36,ye(1.6,5.5,d));if(_===0){let S=!1;for(let b of[it,$e]){if(!l(b)){S=!0;continue}let M=n[b][n[b].length-1],U=Math.cos(m),P=-Math.sin(m),L=this.stagger.eval(u)*Tt[b]*this.scale+this.sit.eval(u)*.44*this.scale,N=M.x-(i[0]+U*Tt[b]*g+Math.sin(m)*L),I=M.z-(i[1]+P*Tt[b]*g+Math.cos(m)*L);Math.hypot(N,I)>.2*this.scale&&(S=!0),Math.abs(Pr(M.yaw-Tt[b]*.12-m))>.65&&(S=!0)}S&&(_=1.7)}for(let S of[it,$e]){if(!l(S))continue;let b=n[S][n[S].length-1],M=Math.cos(m),U=-Math.sin(m),P=Math.hypot(b.x-(i[0]+M*Tt[S]*g),b.z-(i[1]+U*Tt[S]*g)),L=.48*this.scale;P>L&&(_=Math.max(_,2+(P-L)*8))}for(let S of this.clips){if(S.takeoffFoot===void 0||!S.air)continue;let b=S.air[0];if(u<b-.85||u>=b||u>=this.simFixFrom&&b-u<.06)continue;let M=S.takeoffFoot,U=(a+o[M])%1,P=v-U;P<0&&(P+=1);let L=Math.max(_,1.2),N=P,I=1/0;for(let C=0;C<4;C++){let F=P+C,G=Math.abs(F/(b-u)-L);G<I&&(I=G,N=F)}_=N/(b-u),u>=this.simFixFrom&&(_=Math.min(_,3.5))}let T=a+_*Ka;for(let S of[it,$e]){let b=a+o[S],M=T+o[S],U=Math.floor(b-v)!==Math.floor(M-v),P=Math.floor(b)!==Math.floor(M);if(U&&l(S)&&(n[S][n[S].length-1].t1=u),P&&!l(S)){let L=_>0?v/_*.5:.15,I=n[S][n[S].length-1].t1>=this.simFixFrom?y_*this.scale/Math.max(.1,d):1/0;this.plantAt(S,u+Math.min(.3,L,I),r),n[S].push({t0:u,t1:1/0,x:r[0],z:r[1],yaw:r[2],fromAir:!1})}}a=T}this.stances=n}findStance(e,t){let n=this.stances[e],i=0,r=n.length-1;if(t<n[0].t0)return 0;for(;i<r;){let a=i+r+1>>1;n[a].t0<=t?i=a:r=a-1}return i}gaitFoot(e,t,n,i,r){let a=this.stances[e],o=this.findStance(e,t),c=a[o],l=this.scale,h=Xe.ankleH*l;if(t<c.t1){let F=0;if(c.t1!==1/0){let G=Ge((t-(c.t1-.11))/.11,0,1);F=G*G*vl}$p(c.x,c.z,c.yaw,F,l,i),Hr(r,c.yaw),r.multiply(eo.setFromAxisAngle(to,F));return}let u=a[o+1],f=u?u.t0:c.t1+.3,d=Ge((t-c.t1)/Math.max(.05,f-c.t1),0,1),m=$p(c.x,c.z,c.yaw,vl,l,__),x=m.x,g=m.z,p=m.y,y=u?u.x:c.x,_=u?u.z:c.z,v=this.inAir((c.t1+f)/2)||this.inAir(t),T=d*d*(3-2*d),S=Math.max(.05,f-c.t1),b=Math.hypot(y-x,_-g)/S,M=Ge(.045+.042*b,.045,.3)*l,U=c.yaw,P=u?u.yaw:c.yaw,L=U+Pr(P-U)*T;if(v){let F=this.clips.find(be=>be.air&&t>=be.air[0]-.3&&t<=be.air[1]+.05)??null,G=F?.airFoot?F.airFoot(e,t,n):[Tt[e]*.12,-(Za*.9)*l,.06];dn.set(G[0],G[1],G[2]).applyQuaternion(n.pelvisQ).add(n.pelvis),dn.y=Math.max(dn.y,h);let R=F?.air?F.air[0]:c.t1,Z=F?.air?F.air[1]:f,z=ye(c.t1,Math.max(c.t1+.12,R+.08),t),q=ye(Z-.16,Z,t);i.set(Ie(x,dn.x,z),Ie(p,dn.y,z),Ie(g,dn.z,z)),i.set(Ie(i.x,y,q),Ie(i.y,h,q),Ie(i.z,_,q));let ee=Ie(vl,.15,z)*(1-q);Hr(r,Ie(L,n.yaw+Tt[e]*.1,z*(1-q))),r.multiply(eo.setFromAxisAngle(to,ee));return}let N=Math.pow(d,Ie(1,.65,Ge((b-2)/4,0,1))),I=M*Math.sin(Math.PI*N);i.set(Ie(x,y,T),Ie(p,h,ye(0,.5,d))+I,Ie(g,_,T));let C=Ie(vl,-.12*(1-Ge(b/4,0,1)),ye(0,.85,d));Hr(r,L),r.multiply(eo.setFromAxisAngle(to,C))}gaitPlanted(e,t){let n=this.stances[e][this.findStance(e,t)];return t>=n.t0&&t<n.t1}_fa=[0,0];_fb=[0,0];footXZ(e,t,n){let i=this.stances[e],r=this.findStance(e,t),a=i[r],o=i[r+1];if(t<a.t1||!o)return n[0]=a.x,n[1]=a.z,n;let c=Ge((t-a.t1)/Math.max(.05,o.t0-a.t1),0,1),l=c*c*(3-2*c);return n[0]=Ie(a.x,o.x,l),n[1]=Ie(a.z,o.z,l),n}flightProgress(e){let t=-1/0,n=1/0;for(let i of[it,$e]){let r=this.stances[i],a=this.findStance(i,e),o=r[a];if(e>=o.t0&&e<o.t1)return-1;t=Math.max(t,o.t1);let c=r[a+1];n=Math.min(n,c?c.t0:1/0)}return!Number.isFinite(t)||!Number.isFinite(n)||n<=t?-1:Ge((e-t)/(n-t),0,1)}stanceProgress(e,t){let n=this.stances[e][this.findStance(e,t)];if(!(t>=n.t0&&t<n.t1))return-1;if(n.t1===1/0)return-2;let i=n.tp??n.t0;return(t-i)/(n.t1-i)}_pv=[0,0,0,0];_acc=[0,0];frame(e,t){let n=t??{t:e,x:0,z:0,vx:0,vz:0,ax:0,az:0,speed:0,yaw:0,crouch:0,width:0,pelvis:new E,pelvisQ:new vt,waist:new E,chestQ:new vt,forward:new E,left:new E,stride:0,airborne:!1},i=this.scale;n.t=e;let r=this.path.eval(e,this._pv);n.x=r[0],n.z=r[1],n.vx=r[2],n.vz=r[3],this.accel(e,this._acc),n.ax=this._acc[0],n.az=this._acc[1],n.speed=Math.hypot(n.vx,n.vz),n.yaw=this.yawAt(e),n.crouch=this.crouch.eval(e),n.width=this.width.eval(e),n.forward.set(Math.sin(n.yaw),0,Math.cos(n.yaw)),n.left.set(Math.cos(n.yaw),0,-Math.sin(n.yaw)),n.airborne=this.inAir(e);let a=this.stanceProgress(it,e),o=this.stanceProgress($e,e),c=this.stances[it][this.findStance(it,e)],l=this.stances[$e][this.findStance($e,e)],h=(c.x-l.x)*n.forward.x+(c.z-l.z)*n.forward.z,u=this.fixW(e,.3);if(u>0){let I=this.footXZ(it,e,this._fa),C=this.footXZ($e,e,this._fb);h=Ie(h,(I[0]-C[0])*n.forward.x+(I[1]-C[1])*n.forward.z,u)}let f=ye(.3,2.5,n.speed);n.stride=Ge(h/Math.max(.4,.35+n.speed*.25),-1,1)*f;let d=0,m=1-ye(1.6,2.8,n.speed),x=.045*ye(2,5,n.speed),g=.022*ye(.3,1.2,n.speed)*m;for(let I of[a,o])I>=0&&(d-=x*Math.sin(Math.PI*I),d+=g*Math.sin(Math.PI*I)-g*.5);a<0&&o<0&&!n.airborne&&(d+=x*.6);let p=this.fixW(e,.3);if(p>0){let I=-g*.5;for(let C of[a,o])if(C>=0){let F=Math.sin(Math.PI*C);I+=-x*F+g*F*F}if(a<0&&o<0&&!n.airborne){let C=this.flightProgress(e);I+=x*.6*(C>=0?Math.sin(Math.PI*C):1)}d=Ie(d,I,p)}let y=this.lean.eval(e),_=n.crouch*Ie(1,.55,ye(2.2,4.5,n.speed));n.width=this.widthAt(e,r)/i;let v=.06*ye(1.8,3.6,n.speed)*this.fixW(e,.3),T=ja*i-_*.4*i+d*i-v*i;this.seatY!==void 0&&(T=Ie(T,this.seatY,this.sit.eval(e)));let S=1-ye(.2,1,n.speed);T+=Math.sin(e*2.2+this.phase)*.006*i;let b=n.ax*n.forward.x+n.az*n.forward.z,M=n.ax*n.left.x+n.az*n.left.z,U=Ge(.05+_*.72+n.speed*.04+b/zp*.55+y,-.6,1.3),P=Ge(M/zp*.6,-.35,.35),L=-n.stride*.22*this.energy;n.pelvis.set(n.x,T,n.z),n.pelvis.addScaledVector(n.left,Math.sin(e*.9+this.phase)*.018*S*i),n.pelvis.addScaledVector(n.forward,-_*.2*i),Hr(n.pelvisQ,n.yaw+L),n.pelvisQ.multiply(Gp.setFromAxisAngle(to,U*.45)).multiply(eo.setFromAxisAngle(Qp,-P*.5)),Hr(n.chestQ,n.yaw-L*.9),n.chestQ.multiply(Gp.setFromAxisAngle(to,U)).multiply(eo.setFromAxisAngle(Qp,-P));let N=this.clipAt(e);return N?.body&&N.body(e,n,this),n.waist.set(0,Xe.waistUp*i,0).applyQuaternion(n.pelvisQ).add(n.pelvis),n}armModeTarget(e,t,n,i,r,a){let o=Tt[t],c=this.scale,l=Wi.set(o*Xe.shoulderW,Xe.shoulderY,-.01).multiplyScalar(c),h=0,u=0,f=0,d=[o*.6,-.3,-.8],m=[-o,0,0],x=this.energy,g=(p,y)=>Math.sin(n*5.3*x+y+t*2.1)*p;switch(e){case"swing":{let p=ye(.4,3.5,i.speed),y=-o*i.stride*Ie(.35,.72,p)*x+.06,_=Ie(.3,1.35,p),v=Xe.upperArm*c,T=Xe.foreArm*c;h=l.x+o*.06,u=l.y-Math.cos(y)*v-Math.cos(y+_)*T,f=l.z+Math.sin(y)*v+Math.sin(y+_)*T,d=[o*.25,-.2,-1],m=[-o,0,0];break}case"down":h=o*.24,u=-.12,f=.04,d=[o*.3,0,-1];break;case"ready":h=o*.2,u=.24+g(.02,0),f=.32,d=[o*1,-.6,-.2],m=[0,0,1];break;case"catch":h=o*.13,u=.3,f=.5,d=[o*1,-.8,0],m=[-o*.4,0,1];break;case"defend":h=o*.56,u=.18+g(.05,0),f=.22+g(.04,1),d=[o*.4,-1,-.3],m=[0,0,1];break;case"defendHighL":case"defendHighR":{e==="defendHighL"==(t===it)?(h=o*.3,u=.72+g(.04,0),f=.28,d=[o*1,-.3,0],m=[0,0,1]):(h=o*.5,u=.08+g(.05,2),f=.3,d=[o*.4,-1,-.2],m=[0,-.3,1]);break}case"screen":h=-o*.07,u=.12,f=.2,d=[o*1,-.5,0],m=[0,0,-1];break;case"boxout":h=o*.55,u=.34,f=0,d=[o*.5,-1,-.4],m=[0,0,-1];break;case"rebound":h=o*.2,u=.95,f=.25,d=[o*1,0,0],m=[-o,0,.3];break;case"reach":h=o*.15,u=.98,f=.2,d=[o*1,-.2,-.2],m=[0,0,1];break;case"hips":h=o*.17,u=0,f=.05,d=[o*1,0,-.6],m=[-o,0,0];break;case"celebrate":h=o*.45,u=.88+g(.04,0),f=.08,d=[o*1,-.3,0],m=[-o*.3,0,1];break;case"cheer":{let p=Math.sin(n*9+t*1.3)*.5+.5;h=o*Ie(.3,.42,p),u=Ie(.62,.95,p),f=.15,d=[o*1,-.2,0],m=[-o*.3,0,1];break}case"flex":h=o*.48,u=.42,f=.1,d=[o*1,-1,0],m=[-o,0,.3];break;case"shrug":h=o*.35,u=.05,f=.25,d=[o*1,-1,0],m=[0,1,.2];break;case"headHands":h=o*.15,u=.8,f=.06,d=[o*1,.4,.2],m=[-o,-.6,0];break;case"clap":{let p=Math.max(0,Math.sin(n*13+this.name.length));h=o*Ie(.02,.18,1-p),u=.3,f=.34,d=[o*1,-1,0],m=[-o,0,0];break}case"callL":case"callR":{e==="callL"==(t===it)?(h=o*.28,u=.88,f=.2,d=[o*1,-.3,0],m=[0,0,1]):(h=o*.25,u=-.1,f=.08,d=[o*.3,0,-1]);break}case"point":{t===$e?(h=o*.25,u=.5,f=.6,d=[o*1,-.5,0],m=[-o,-.4,0]):(h=o*.25,u=-.1,f=.08,d=[o*.3,0,-1]);break}case"fan":{let p=Math.sin(n*7+this.name.length*.7);t===$e?(h=o*.1+p*.04,u=.42,f=.32,d=[o*1,-1,0],m=[0,0,-1]):(h=o*.2,u=-.08,f=.2,d=[o*.4,-.5,-.5]);break}case"knees":{let p=r.knee[t];dn.copy(p).addScaledVector(i.forward,.02).add(Wi.set(0,.06,0)),a.wrist.copy(dn),a.palm.set(0,-1,0),a.fingers.copy(i.forward),a.pole=new E().copy(i.left).multiplyScalar(o).add(Wi.set(0,.3,0));return}case"floorBack":{dn.set(i.pelvis.x,.05*c,i.pelvis.z).addScaledVector(i.forward,-.28*c).addScaledVector(i.left,o*.32*c),a.wrist.copy(dn).add(Wi.set(0,.06,0)),a.palm.set(0,-1,0),a.fingers.copy(i.forward).multiplyScalar(-1),a.pole=new E().copy(i.forward).multiplyScalar(-1).addScaledVector(i.left,o);return}case"chestBump":h=o*.38,u=.2,f=-.38,d=[o*.6,-.4,-1],m=[0,0,-1];break}dn.set(h*c,u*c,f*c).applyQuaternion(i.chestQ).add(i.waist),a.wrist.copy(dn),a.palm.set(m[0],m[1],m[2]).applyQuaternion(i.chestQ).normalize(),a.fingers.set(0,0,0),a.pole=(a.pole??new E).set(d[0],d[1],d[2]).applyQuaternion(i.chestQ)}armTarget(e,t,n,i,r){let a=-1;for(let h=0;h<this.arms.length;h++)this.arms[h].t<=t&&(a=h);let o=this.arms[Math.max(0,a)],c=o.blend??.25,l=a<=0?1:ye(o.t,o.t+c,t);if(this.armModeTarget(o.mode,e,t,n,i,r),l<1&&a>0){let h={w:1,wrist:new E,palm:new E,fingers:new E,pole:new E};this.armModeTarget(this.arms[a-1].mode,e,t,n,i,h),r.wrist.lerpVectors(h.wrist,r.wrist,l),r.palm.lerpVectors(h.palm,r.palm,l).normalize(),r.pole&&h.pole&&r.pole.lerpVectors(h.pole,r.pole,l)}}lookParts(e,t,n){let i=-1;for(let c=0;c<this.look.length;c++)this.look[c].t<=e&&(i=c);let r=(c,l)=>c.target==="ball"?this.ballProvider?l.copy(this.ballProvider(e)):l.set(0,3,0):typeof c.target=="function"?l.copy(c.target(e)):l.copy(c.target),a=this.look[Math.max(0,i)];if(r(a,n),i<=0)return 1;let o=ye(a.t,a.t+(a.blend??.3),e);return o<1&&r(this.look[i-1],t),o}lookTarget(e,t){let n=-1;for(let a=0;a<this.look.length;a++)this.look[a].t<=e&&(n=a);let i=(a,o)=>a.target==="ball"?this.ballProvider?o.copy(this.ballProvider(e)):o.set(0,3,0):typeof a.target=="function"?o.copy(a.target(e)):o.copy(a.target),r=this.look[Math.max(0,n)];if(i(r,t),n>0){let a=ye(r.t,r.t+(r.blend??.3),e);if(a<1){let o=i(this.look[n-1],new E);t.lerpVectors(o,t,a)}}return t}_ht={w:0,wrist:new E,palm:new E,fingers:new E,pole:new E};_hb={w:0,wrist:new E,palm:new E,fingers:new E,pole:new E};_f;_ha=[0,0];_hb2=[0,0];placeFeet(e,t,n,i){let r=this.scale;for(let c of[it,$e])n?.feet?n.feet(c,e,t,{pos:i.ankle[c],q:i.footQ[c]}):this.gaitFoot(c,e,t,i.ankle[c],i.footQ[c]),Yp(i.ankle[c],i.footQ[c],r),i.hip[c].set(Tt[c]*Xe.hipW*r,-Xe.hipDown*r,0).applyQuaternion(t.pelvisQ).add(t.pelvis);if(t.airborne)return 0;let a=Za*r*.995,o=0;for(let c of[it,$e]){if(!n?.feet&&this.fixOn(e)&&!this.gaitPlanted(c,e))continue;if(i.hip[c].distanceTo(i.ankle[c])>a){let h=i.hip[c].y-i.ankle[c].y,u=Math.hypot(i.hip[c].x-i.ankle[c].x,i.hip[c].z-i.ankle[c].z),f=Math.sqrt(Math.max(0,a*a-u*u));o=Math.max(o,h-f)}}return Math.min(o,.25*r)}fitSwingFeet(e,t,n){if(t?.feet||!this.fixOn(e))return;let i=this.scale,r=Za*i*.99;for(let a of[it,$e]){if(this.gaitPlanted(a,e))continue;let o=n.hip[a].distanceTo(n.ankle[a]);o>r&&(n.ankle[a].sub(n.hip[a]).multiplyScalar(r/o).add(n.hip[a]),Yp(n.ankle[a],n.footQ[a],i))}}solve(e,t){let n=this.scale,i=this.frame(e,this._f);this._f=i;let r=this.clipAt(e);t.forward.copy(i.forward),Lp(this.expr,e,this.phase,t.face),t.pelvis.copy(i.pelvis),t.pelvisQ.copy(i.pelvisQ),t.waist.copy(i.waist),t.chestQ.copy(i.chestQ);let a=this.placeFeet(e,i,r,t);if(!i.airborne){let d=this.fixW(e,.2);a=Math.min(.25*n,a+d*Math.max(0,this.smoothDropAt(e)-a)),this.fixOn(e)&&(a*=this.airFade(e))}if(a>0){t.pelvis.y-=a,t.waist.y-=a;for(let d of[it,$e])t.hip[d].y-=a}this.fitSwingFeet(e,r,t);for(let d of[it,$e]){let m=dn.set(0,0,1).applyQuaternion(t.footQ[d]);m.y=0;let x=r?.kneePole?.(d,e,i)??Wi.copy(m).normalize().addScaledVector(i.forward,.6).addScaledVector(i.left,Tt[d]*.12);bd(t.hip[d],t.ankle[d],Xe.thigh*n,Xe.shin*n,x,t.knee[d],t.ankle[d])}t.neck.set(0,(Xe.torso-.03)*n,-.01*n).applyQuaternion(t.chestQ).add(t.waist),kr.setFromQuaternion(t.chestQ,"YXZ");let o=kr.y,c=this.fixOn(e),l=(d,m)=>{let x=d.x-t.neck.x,g=d.y-(t.neck.y+.15*n),p=d.z-t.neck.z,y=Pr(Math.atan2(x,p)-o),_=Ge(y,-1.35,1.35);return c&&(_*=1-ye(2.3,Math.PI,Math.abs(y))),m[0]=_,m[1]=Ge(-Math.atan2(g,Math.hypot(x,p)),-.6,.75),m},h=this._ha;if(c){let d=this.lookParts(e,Wi,dn);if(l(dn,h),d<1){let m=l(Wi,this._hb2);h[0]=Ie(m[0],h[0],d),h[1]=Ie(m[1],h[1],d)}}else l(this.lookTarget(e,dn),h);let u=o+h[0],f=h[1];kr.set(f,u,0,"YXZ"),t.headQ.setFromEuler(kr),t.head.set(0,(Xe.neck+Xe.headR*.95)*n,.012*n).applyQuaternion(t.headQ).add(t.neck);for(let d of[it,$e]){t.shoulder[d].set(Tt[d]*Xe.shoulderW*n,Xe.shoulderY*n,-.01*n).applyQuaternion(t.chestQ).add(t.waist);let m=this._ht;m.fingers.set(0,0,0),this.armTarget(d,e,i,t,m);let x=0;if(r?.arms&&(x=r.arms(d,e,i,this._hb),x>0&&(m.wrist.lerp(this._hb.wrist,x),m.palm.lerp(this._hb.palm,x).normalize(),m.fingers.lerp(this._hb.fingers,x),this._hb.pole&&m.pole&&m.pole.lerp(this._hb.pole,x))),this.handProvider){let S=this.handProvider(e,d,i,this._hb);S>0&&(m.wrist.lerp(this._hb.wrist,S),m.palm.lerp(this._hb.palm,S).normalize(),(S>.5||m.fingers.lengthSq()<1e-6)&&m.fingers.copy(this._hb.fingers),this._hb.pole&&m.pole&&m.pole.lerp(this._hb.pole,S))}bd(t.shoulder[d],m.wrist,Xe.upperArm*n,Xe.foreArm*n,m.pole??Wi.set(0,-1,-1),t.elbow[d],t.wrist[d]);let g=Wi.subVectors(t.wrist[d],t.elbow[d]).normalize(),p=m.fingers.lengthSq()>1e-6?dn.copy(m.fingers).normalize().lerp(g,.35).normalize():dn.copy(g),y=m.palm,_=y.clone().addScaledVector(p,-y.dot(p));_.lengthSq()<1e-6&&_.set(0,0,1),_.normalize();let v=new E().crossVectors(p,_),T=new lt().makeBasis(v,p,_);t.handQ[d].setFromRotationMatrix(T)}return t}footfalls(e,t){let n=[];for(let i of[it,$e])for(let r of this.stances[i])r.t0>=e&&r.t0<t&&n.push({t:r.t0,k:i,x:r.x,z:r.z,fromAir:r.fromAir});return n.sort((i,r)=>i.t-r.t)}centerAt(e,t=new E){let n=this.path.eval(e,[0,0,0,0]);return t.set(n[0],1.3*this.scale,n[1])}rootAt(e){let t=this.path.eval(e,[0,0,0,0]);return[t[0],t[1]]}};var Pi=16052972;var Ed={base:"#f2c230",trim:"#1d2230",numColor:"#1d2230",outline:"#fbf6ea",team:"SUN"},Td=2303533,Xs={color:"#f2c230",card:["#f2c230","#1d2230"],players:{ace:{jersey:{...Ed,number:"7"},shorts:Td,shortsTrim:15909424,socks:Pi,shoes:14171180,sole:Pi,headband:14171180,wristband:Pi,shoeAccent:Pi},big:{jersey:{...Ed,number:"23"},shorts:Td,shortsTrim:15909424,socks:2303533,shoes:Pi,sole:2303533,shoeAccent:15909424},wing:{jersey:{...Ed,number:"11"},shorts:Td,shortsTrim:15909424,socks:Pi,shoes:3126179,sole:Pi,wristband:Pi,shoeAccent:Pi,kneeSleeve:Pi,kneeSleeveTrim:1909296}}},wd={base:"#22335c",trim:"#f4f0e4",numColor:"#f4f0e4",outline:"#5d95d0",team:"WAVE"},Ci={ace:{scale:1,look:{skin:10117954,hair:1380623,hairStyle:"short",shirt:0,...Xs.players.ace}},big:{scale:1.07,look:{skin:6044198,hair:1183244,hairStyle:"buzz",shirt:0,build:1.14,...Xs.players.big}},wing:{scale:1.02,look:{skin:14462598,hair:2759700,hairStyle:"twists",shirt:0,wristbandSide:"right",...Xs.players.wing}},d1:{scale:.99,look:{skin:15713695,hair:5913124,hairStyle:"short",jersey:{...wd,number:"3"},shirt:0,shorts:1977166,shortsTrim:16052452,socks:16052972,shoes:1909296,sole:16052972,shoeAccent:16052972}},d2:{scale:1.06,look:{skin:8079917,hair:1380365,hairStyle:"afro",jersey:{...wd,number:"34"},shirt:0,shorts:1977166,shortsTrim:16052452,socks:16052972,shoes:16052972,sole:4016746,build:1.12,shoeAccent:2241372}},d3:{scale:1.01,look:{skin:13209442,hair:2037266,hairStyle:"bun",jersey:{...wd,number:"9"},shirt:0,shorts:1977166,shortsTrim:16052452,socks:1977166,shoes:10275898,sole:16052972,headband:16052452,shoeAccent:2241372}}},Jp=[{scale:.95,look:{skin:15780260,hair:2825492,hairStyle:"long",shirt:16052454,tee:!0,shorts:6983605,shortsTrim:6983605,socks:16052972,shoes:16052972,sole:14210248}},{scale:1,look:{skin:11565650,hair:1380623,hairStyle:"cap",capColor:14699066,shirt:3840634,tee:!0,shorts:13218954,shortsTrim:13218954,socks:16052972,shoes:2830134,sole:16052972}},{scale:.97,look:{skin:14857358,hair:7031342,hairStyle:"bun",shirt:15771832,tee:!0,shorts:16052454,shortsTrim:16052454,socks:16052972,shoes:16052972,sole:14736592}},{scale:1.02,look:{skin:7226928,hair:1183244,hairStyle:"short",shirt:12853048,tee:!0,shorts:2830134,shortsTrim:2830134,socks:16052972,shoes:16052972,sole:14210248}},{scale:.68,look:{skin:15911590,hair:1905938,hairStyle:"short",shirt:5943520,tee:!0,shorts:2968954,shortsTrim:2968954,socks:16052972,shoes:15909424,sole:16052972,capColor:15909424}},{scale:.98,look:{skin:14197886,hair:3811870,hairStyle:"buzz",shirt:9072576,tee:!0,shorts:4014408,shortsTrim:4014408,socks:4014408,shoes:16052972,sole:16052972,longPants:!0}}];function v_(s,e,t,n,i){return{t0:s,t1:n,air:[e,t],body(r,a){let o=0;if(r<e){let c=(r-s)/(e-s);o=-Math.sin(Math.PI*Math.min(1,c*1.25))*.22+(c>.8?(c-.8)*.4:0)}else if(r<t){let c=(r-e)/(t-e);o=4*i*c*(1-c)+.05}else{let c=(r-t)/(n-t);o=-Math.sin(Math.PI*Math.min(1,c*1.4))*.25*(1-c)}a.pelvis.y+=o,(r<e||r>t)&&(a.crouch=Math.max(a.crouch,-o*2))},airFoot(r){return[r===0?.12:-.12,-.92,.08]}}}function qp(s){return s.add(new Xi({name:"ace",path:[{t:0,x:-5,z:6,stop:!0},{t:1,x:-5,z:6,stop:!0},{t:2.2,x:-1,z:4},{t:3.2,x:2.5,z:4.6},{t:4,x:3.6,z:6.4,stop:!0},{t:5,x:3.6,z:6.4,stop:!0},{t:6.4,x:-2,z:7.5},{t:7.4,x:-5,z:6,stop:!0},{t:10,x:-5,z:6,stop:!0}],face:[{t:0,mode:"travel"}],crouch:[{t:0,v:.12}],arms:[{t:0,mode:"swing"}]}),Ci.ace.look),s.add(new Xi({name:"d1",path:[{t:0,x:0,z:2.5,stop:!0},{t:1,x:0,z:2.5,stop:!0},{t:1.8,x:2.2,z:2.5,stop:!0},{t:2.3,x:2.2,z:2.5,stop:!0},{t:3.2,x:-1.5,z:2.5,stop:!0},{t:3.7,x:-1.5,z:2.5,stop:!0},{t:4.4,x:.5,z:2,stop:!0},{t:10,x:.5,z:2,stop:!0}],face:[{t:0,mode:"angle",angle:0}],crouch:[{t:0,v:.55}],width:[{t:0,v:.27}],arms:[{t:0,mode:"defend"}],scale:Ci.d1.scale}),Ci.d1.look),s.add(new Xi({name:"wing",path:[{t:0,x:5,z:1},{t:4,x:5,z:6},{t:8,x:1,z:8},{t:10,x:1,z:8,stop:!0}],crouch:[{t:0,v:.05}],arms:[{t:0,mode:"swing"}],scale:Ci.wing.scale}),Ci.wing.look),s.add(new Xi({name:"big",path:[{t:0,x:-2.5,z:1.2,stop:!0},{t:10,x:-2.5,z:1.2,stop:!0}],face:[{t:0,mode:"angle",angle:.6}],crouch:[{t:0,v:.2}],arms:[{t:0,mode:"down"},{t:1.5,mode:"rebound"},{t:3.2,mode:"down"}],clips:[v_(1.6,2,2.72,3.2,.7)],scale:Ci.big.scale}),Ci.big.look),10}var Ml=new vt,Ad=new E(1,0,0),M_=new E(0,0,1),$i=new E(0,1,0);function Yi(s,e,t=.3){s.chestQ.multiply(Ml.setFromAxisAngle(Ad,e)),s.pelvisQ.multiply(Ml.setFromAxisAngle(Ad,e*t))}function jp(s,e){s.chestQ.multiply(Ml.setFromAxisAngle(M_,e))}function Jn(s){let e=s.dipDepth??.2,t=s.absorb??.22,n=s.tuck??.25;return{t0:s.dip,t1:s.end,air:[s.take,s.land],landing:s.landing,body(i,r,a){let o=0,c=0,l=a.scale;if(i<s.take){let h=(i-s.dip)/(s.take-s.dip);o=-e*Math.sin(Math.PI*Math.min(1,h*1.15))*(h<.87?1:1-(h-.87)/.13),c=.3*Math.sin(Math.PI*h)*(e/.2)}else if(i<s.land){let h=(i-s.take)/(s.land-s.take);o=4*s.height*h*(1-h)+.06*Math.sin(Math.PI*h),c=(s.arch??0)*Math.sin(Math.PI*h)}else{let h=(i-s.land)/(s.end-s.land);o=-t*Math.sin(Math.PI*Math.min(1,h*1.6))*(1-h*.5),c=.35*Math.sin(Math.PI*Math.min(1,h*1.6))*(t/.22)}i>=s.take&&i<s.land?r.pelvis.y=Math.max(r.pelvis.y,ja*l)+o*l:r.pelvis.y+=o*l,Yi(r,c)},airFoot(i,r){let a=Ge((r-s.take)/(s.land-s.take),0,1),o=n*Math.sin(Math.PI*a);return[Tt[i]*.13,-.93+o*.3,.05+o*.2]}}}function Kp(s){return{t0:s.start,t1:s.up,body(e,t){let n=ye(s.start,s.sit,e)*(1-ye(s.rise,s.up,e)),i=id((e-s.start)/(s.sit-s.start))*(1-ye(s.rise,s.up,e));t.pelvis.y=Ie(t.pelvis.y,.2,fl(n)),t.pelvis.addScaledVector(t.forward,-.25*n),t.pelvis.addScaledVector(t.left,s.dir*.25*i),Yi(t,-.55*n+.15*i,.5),jp(t,-s.dir*.35*i)},feet(e,t,n,i){let r=fl(ye(s.start,s.sit,t))*(1-fl(ye(s.rise,s.up,t))),a=Tt[e],o=new E(n.x,.085,n.z).addScaledVector(n.left,a*.25),c=new E(n.x,.09,n.z).addScaledVector(n.forward,.55+(e===it?.1:-.05)).addScaledVector(n.left,a*.22),l=id((t-s.start)/(s.sit-s.start));i.pos.lerpVectors(o,c,r).addScaledVector(n.left,-a*.18*l),i.pos.y+=.08*l*(e===$e?1:.3);let h=n.yaw+a*.25;i.q.setFromAxisAngle($i,h).multiply(Ml.setFromAxisAngle(Ad,-.6*r))},kneePole(e,t,n){return new E().copy(n.forward).add(new E(0,.6,0)).addScaledVector(n.left,Tt[e]*.3)},arms(e,t,n,i){let r=ye(s.start+.15,s.sit,t)*(1-ye(s.rise,s.rise+.35,t));if(r<=0)return 0;let a=Tt[e];return i.wrist.set(n.pelvis.x,.08,n.pelvis.z).addScaledVector(n.forward,-.3).addScaledVector(n.left,a*.3),i.palm.set(0,-1,0),i.fingers.copy(n.forward).multiplyScalar(-1),i.pole=(i.pole??new E).copy(n.forward).multiplyScalar(-1).addScaledVector(n.left,a),r}}}var Zp=1;function em(s){let n=9.81*(s.apex-s.take);return{t0:s.gather,t1:s.end,air:[s.take,s.land],takeoffFoot:it,landing:[[.2,.05],[-.2,-.05]],body(i,r){let a=ja+.07;if(i<s.take){let c=(i-s.gather)/(s.take-s.gather);r.pelvis.y-=.16*Math.sin(Math.PI*Math.min(1,c*1.1));let l=ye(s.take-.16,s.take,i);l>0&&(r.pelvis.y=Ie(r.pelvis.y,a+n*(i-s.take),l)),Yi(r,.18*Math.sin(Math.PI*c)-.12*ye(.75,1,c));return}if(i<s.slam+.01){let c=i-s.take;r.pelvis.y=a+n*c-.5*9.81*c*c;let l=ye(s.take,s.apex-.08,i)*(1-ye(s.apex-.05,s.slam,i)),h=ye(s.apex-.03,s.slam,i);Yi(r,-.42*l+.32*h,.45),jp(r,.12*l);return}if(i<s.release){let c=(i-s.slam)/(s.release-s.slam),l=(s.gripAt?s.gripAt(i):s.grip).y-Zp,h=a+n*(s.slam-s.take)-.5*9.81*(s.slam-s.take)**2;r.pelvis.y=Ie(h,l,ye(0,.35,c))+Math.sin(c*Math.PI*2)*.03*(1-c),Yi(r,.32*(1-ye(0,.6,c))-.1*Math.sin(c*Math.PI*1.5),.6);return}if(i<s.land){let c=i-s.release,l=(s.gripAt?s.gripAt(s.release):s.grip).y-Zp;r.pelvis.y=l-.5*9.81*c*c,Yi(r,.08);return}let o=(i-s.land)/(s.end-s.land);r.pelvis.y-=.3*Math.sin(Math.PI*Math.min(1,o*1.5))*(1-o*.4),Yi(r,.4*Math.sin(Math.PI*Math.min(1,o*1.5)))},airFoot(i,r){let a=i===$e,o=ye(s.take,s.take+.12,r),c=a?[-.13,Ie(-.93,-.5,o),Ie(.05,.42,o)]:[.13,Ie(-.93,-.88,o),Ie(.05,-.32,o)],l=a?[-.14,-.6,-.26]:[.14,-.66,-.36],h=ye(s.slam-.09,s.slam-.01,r),u=r>s.slam?Math.sin(Math.min(1,(r-s.slam)/.42)*Math.PI)*Math.exp(-(r-s.slam)*1.5):0,f=a?[-.13,-.74,.1+.2*u]:[.13,-.77,.02+.16*u],d=ye(s.slam+.03,s.slam+.16,r),m=[a?-.13:.13,-.88,.06],x=ye(s.release-.02,s.release+.14,r);return c.map((g,p)=>Ie(Ie(Ie(g,l[p],h),f[p],d),m[p],x))},kneePole(i,r,a){return new E().copy(a.forward).addScaledVector($i,.2).addScaledVector(a.left,Tt[i]*.15)},arms(i,r,a,o){if(i===it){let l=ye(s.take-.1,s.take+.12,r)*(1-ye(s.slam,s.slam+.25,r));return l<=0?0:(o.wrist.copy(a.waist).addScaledVector(a.forward,.45).addScaledVector($i,.95).addScaledVector(a.left,.25),o.palm.copy(a.forward),o.fingers.copy($i).addScaledVector(a.forward,.4).normalize(),o.pole=(o.pole??new E).copy(a.left).addScaledVector($i,-.4),l)}let c=ye(s.slam-.03,s.slam-.002,r)*(1-ye(s.release,s.release+.08,r));if(c<=0)return 0;if(o.wrist.copy(s.gripAt?s.gripAt(r):s.grip).add(new E(0,.05,0)).addScaledVector(a.forward,-.06),o.palm.set(0,-1,0).addScaledVector(a.forward,.3).normalize(),o.fingers.copy(a.forward).addScaledVector($i,-.4).normalize(),s.slamBall){let l=ye(s.slam,s.slam+.04,r);if(l<1){let h=.121+.028,u=new E().copy(s.slamBall).addScaledVector(a.forward,-h*.95).addScaledVector($i,-h*.55).addScaledVector(a.left,-.02);o.wrist.lerpVectors(u,o.wrist,l);let f=new E().copy(a.forward).addScaledVector($i,.5).normalize(),d=new E().copy($i).addScaledVector(a.forward,.3).normalize();o.palm.lerpVectors(f,o.palm,l).normalize(),o.fingers.lerpVectors(d,o.fingers,l).normalize()}}return o.pole=(o.pole??new E).copy(a.left).multiplyScalar(-.6).addScaledVector(a.forward,-.6),c}}}var Ii=new E(0,-9.81,0),Qi=240,tm={chest:[0,.3,.3],catch:[0,.32,.42],hipR:[-.24,.02,.2],hipL:[.24,.02,.2],chin:[0,.4,.22],overhead:[0,.82,.12],shotPocket:[-.08,.32,.3],shotSet:[-.06,.72,.16],fakeUp:[-.04,.6,.26],low:[-.1,-.1,.35]},Nt=new E,ri=new E,ai=new E,nm=new E;function io(s,e,t,n){return n.subVectors(e,s).divideScalar(t).addScaledVector(Ii,-.5*t)}function im(s,e,t,n,i,r,a){let o=r*r,c=o*r,l=2*c-3*o+1,h=c-2*o+r,u=-2*c+3*o,f=c-o;return a.set(0,0,0).addScaledVector(s,l).addScaledVector(e,h*i).addScaledVector(t,u).addScaledVector(n,f*i)}var sm=.12,Sl=class{segs=[];actors=new Map;frameCache=new Map;pos=new Float32Array(0);quat=new Float32Array(0);t0=0;freeHook=null;fixFrom=1/0;add(e){return this.segs.push(e),this.segs.sort((t,n)=>t.t0-n.t0),e}segIndex(e){let t=this.segs,n=0;for(let i=0;i<t.length;i++)t[i].t0<=e&&(n=i);return n}frame(e,t){let n=this.actors.get(e),i=this.frameCache.get(e);return i=n.frame(t,i),this.frameCache.set(e,i),i}localToWorld(e,t,n){return Rd.copy(e.chestQ),Rd.slerp(S_.setFromAxisAngle(Zt,e.yaw),.5),n.set(t[0],t[1],t[2]).applyQuaternion(Rd).add(e.waist)}holdPos(e,t,n){let i=this.segs.indexOf(e),r=this.segs[i-1];return r&&r.kind==="dribble"&&this.isGather(r,e)&&t<e.t0+sm?this.gatherPos(r,e,t,n):this.holdKeysPos(e,t,n)}isGather(e,t){return t.kind==="hold"&&t.t0>=this.fixFrom&&e.actor===t.actor&&Math.abs(e.t1-t.t0)<.001}gatherPos(e,t,n,i){let r=e.bounces[e.bounces.length-1],a=this.contactPoint(e,r.hand,n,r.h,new E);return this.holdKeysPos(t,n,i),i.lerp(a,1-ye(r.catch,t.t0+sm,n))}holdKeysPos(e,t,n){let i=this.frame(e.actor,t),r=e.keys,a=(l,h)=>{if(l.w)return h.copy(l.w);let u=typeof l.a=="string"?tm[l.a]:l.a??tm.chest;return this.localToWorld(i,u,h)};if(t<=r[0].t||r.length===1)return a(r[0],n);if(t>=r[r.length-1].t)return a(r[r.length-1],n);let o=0;for(;o<r.length-2&&r[o+1].t<=t;)o++;let c=ye(r[o].t,r[o+1].t,t);return a(r[o],ai),a(r[o+1],nm),n.lerpVectors(ai,nm,c)}contactPoint(e,t,n,i,r){let a=this.frame(e.actor,n),o=Tt[t],c=i??Math.max(.5,a.pelvis.y-.2);return r.set(a.x,c,a.z).addScaledVector(a.left,o*.3*this.actors.get(e.actor).scale).addScaledVector(a.forward,.3)}dribbleState(e,t,n,i){let r=e.bounces,a=this.segs.indexOf(e),o=this.segs[a-1],c=this.segs[a+1],l=(M,U)=>{if(M===0&&o&&o.kind!=="flight")return this.posAtSeg(o,r[0].rel,U);let P=M===0?e.startHand:r[M-1].hand;return this.contactPoint(e,P,r[M].rel,r[M-1]?.h,U)},h=(M,U)=>M===r.length-1&&c&&c.kind!=="flight"&&Math.abs(c.t0-r[M].catch)<.001?this.posAtSeg(c,r[M].catch,U):this.contactPoint(e,r[M].hand,r[M].catch,r[M].h,U),u=(M,U)=>{let P=this.frame(e.actor,r[M].floor);return U.set(P.x,.121,P.z).addScaledVector(P.left,r[M].fx).addScaledVector(P.forward,r[M].fz)},f=0;for(;f<r.length-1&&r[f+1].rel<=t;)f++;let d=r[f];if(t<d.rel)return l(0,n);if(t<d.floor){l(f,Nt),u(f,ri);let M=d.floor-d.rel;io(Nt,ri,M,ai);let U=t-d.rel,P=.1;if(f===0&&e.t0>=this.fixFrom&&o&&o.kind==="hold"&&o.actor===e.actor&&U<P&&M>P+.02){let L=this.frame(e.actor,d.rel),N=new E(L.vx,0,L.vz),I=new E().copy(Nt).addScaledVector(ai,P).addScaledVector(Ii,.5*P*P),C=new E().copy(ai).addScaledVector(Ii,P);return im(Nt,N,I,C,P,U/P,n),i&&i.lerpVectors(N,C,U/P),n}return n.copy(Nt).addScaledVector(ai,U).addScaledVector(Ii,.5*U*U),i&&i.copy(ai).addScaledVector(Ii,U),n}if(t<d.catch){u(f,Nt),h(f,ri);let M=d.catch-d.floor;io(Nt,ri,M,ai);let U=t-d.floor;return n.copy(Nt).addScaledVector(ai,U).addScaledVector(Ii,.5*U*U),i&&i.copy(ai).addScaledVector(Ii,U),n}if(f===r.length-1)return e.t0>=this.fixFrom&&!(c&&c.kind!=="flight"&&Math.abs(c.t0-d.catch)<.001)?c&&this.isGather(e,c)?this.gatherPos(e,c,t,n):this.contactPoint(e,d.hand,t,d.h,n):h(f,n);let m=r[f+1],x=h(f,new E),g=u(f,new E),p=d.catch-d.floor,y=io(g,x,p,new E).addScaledVector(Ii,p),_=l(f+1,new E),v=u(f+1,new E),T=io(_,v,m.floor-m.rel,new E),S=m.rel-d.catch,b=Ge((t-d.catch)/S,0,1);return y.multiplyScalar(.6),T.multiplyScalar(.6),im(x,y,_,T,S,b,n),n}flightEnds(e,t,n){let i=this.segs.indexOf(e);e.from?t.copy(e.from):this.posAtSeg(this.segs[i-1],e.t0,t),e.to?n.copy(e.to):this.posAtSeg(this.segs[i+1],e.t1,n)}posAtSeg(e,t,n){switch(e.kind){case"hold":return this.holdPos(e,t,n);case"dribble":return this.dribbleState(e,t,n);case"flight":{let i=new E,r=new E,a=new E;this.flightEnds(e,i,r);let o=e.t1-e.t0;io(i,r,o,a);let c=Ge(t-e.t0,0,o);return n.copy(i).addScaledVector(a,c).addScaledVector(Ii,.5*c*c)}case"free":return this.sampleRaw(t,n)}}precompute(e,t){this.t0=e;let n=Math.ceil((t-e)*Qi)+2;this.pos=new Float32Array(n*3),this.quat=new Float32Array(n*4);let i=new E,r=new E,a=new E,o=new vt,c=new vt,l=new E,h=null,u=null;for(let f=0;f<n;f++){let d=e+f/Qi,m=this.segs[this.segIndex(d)];if(m.kind==="free"){if(!h){let g=m.v0?m.v0.clone():a.clone();h={p:r.clone(),v:g}}let x=1/Qi;if(h.v.addScaledVector(Ii,x),h.p.addScaledVector(h.v,x),this.freeHook?.(h.p,h.v,x),h.p.y<.121)if(h.p.y=.121,h.v.y<-.6)h.v.y=-h.v.y*.72,h.v.x*=.86,h.v.z*=.86;else{h.v.y=0;let g=Math.hypot(h.v.x,h.v.z),p=Math.max(0,g-.55*x)/(g||1);h.v.x*=p,h.v.z*=p}h.p.z<-4.55&&h.v.z<0&&(h.p.z=-4.55,h.v.z*=-.4),Math.abs(h.p.x)>10.6&&(h.p.x=Math.sign(h.p.x)*10.6,h.v.x*=-.4),i.copy(h.p)}else h=null,this.posAtSeg(m,d,i);if(f>0&&a.subVectors(i,r).multiplyScalar(Qi),m.kind==="hold"){let x=this.frame(m.actor,d);u!==null&&(c.setFromAxisAngle(Zt,x.yaw-u),o.premultiply(c)),u=x.yaw}else{u=null;let x=Math.hypot(a.x,a.z);if(x>.05){l.set(a.z,0,-a.x).normalize();let g=x/.121;m.kind==="flight"&&(g=m.spin??9),m.kind==="dribble"&&(g=Math.min(g,14)),c.setFromAxisAngle(l,g/Qi),o.premultiply(c)}}o.normalize(),this.pos[f*3]=i.x,this.pos[f*3+1]=i.y,this.pos[f*3+2]=i.z,this.quat[f*4]=o.x,this.quat[f*4+1]=o.y,this.quat[f*4+2]=o.z,this.quat[f*4+3]=o.w,r.copy(i)}}sampleRaw(e,t){let n=this.pos.length/3;if(n<2)return t.set(0,1,0);let i=Ge((e-this.t0)*Qi,0,n-1.001),r=Math.floor(i),a=i-r,o=this.pos;return t.set(Ie(o[r*3],o[r*3+3],a),Ie(o[r*3+1],o[r*3+4],a),Ie(o[r*3+2],o[r*3+5],a))}positionAt(e,t=new E){return this.sampleRaw(e,t)}quaternionAt(e,t=new vt){let n=this.quat.length/4,i=Ge((e-this.t0)*Qi,0,n-1.001),r=Math.round(i),a=this.quat;return t.set(a[r*4],a[r*4+1],a[r*4+2],a[r*4+3])}floorContacts(){let e=[],t=this.pos,n=t.length/3;for(let i=2;i<n-1;i++){let r=t[i*3+1];if(r>.121+.025)continue;let a=t[(i-1)*3+1],o=t[(i+1)*3+1],c=t[(i-2)*3+1];if(!(a>r+1e-5&&o>r+1e-5))continue;let l=(c-r)*Qi/2;l<.5||e.push({t:this.t0+i/Qi,x:t[i*3],z:t[i*3+2],v:l})}return e}catches(){let e=[];for(let t=1;t<this.segs.length;t++){let n=this.segs[t],i=this.segs[t-1];(n.kind==="hold"||n.kind==="dribble")&&(i.kind==="flight"||i.kind==="free")&&e.push(n.t0)}return e}ownerAt(e){let t=this.segs[this.segIndex(e)];return t.kind==="hold"||t.kind==="dribble"?t.actor:null}handTarget(e,t,n,i,r){let a=this.segIndex(n),o=this.segs[a],c=this.segs[a+1],l=this.segs[a-1];if(c&&(c.kind==="hold"||c.kind==="dribble")&&c.actor===e&&!((o.kind==="hold"||o.kind==="dribble")&&o.actor===e)){let h=c.t0-n;if(h<.38){let u=ye(.38,.05,h);return this.posAtSeg(c,c.t0,Nt),(c.kind==="hold"?this.holdHands(c,t,Nt,i,r):this.dribbleWaitHand(c,t,Nt,i,r))*u}}if((o.kind==="hold"||o.kind==="dribble")&&o.actor===e){let h;o.kind==="hold"?(this.positionAt(n,Nt),h=this.holdHands(o,t,Nt,i,r,n)):h=this.dribbleHand(o,t,n,i,r);let u=.18;if(h===0&&l&&l.kind==="hold"&&l.actor===e&&o.t0>=this.fixFrom&&n-o.t0<u)return this.positionAt(n,Nt),this.holdHands(l,t,Nt,i,r,n)*(1-ye(0,u,n-o.t0));if(h>0&&o.kind==="dribble"&&l&&l.kind==="hold"&&l.actor===e&&o.t0>=this.fixFrom&&n-o.t0<u){let f=this._tmpHT2;this.positionAt(n,ri);let d=this.holdHands(l,t,ri,i,f,n);if(d>0){let m=ye(0,u,n-o.t0);return r.wrist.lerpVectors(f.wrist,r.wrist,m),r.palm.lerpVectors(f.palm,r.palm,m).normalize(),r.fingers.lerpVectors(f.fingers,r.fingers,m).normalize(),Ie(d,h,m)}}if(h>0&&o.kind==="hold"&&l&&l.kind==="dribble"&&this.isGather(l,o)&&n-o.t0<u){let f=this._tmpHT2,d=this.dribbleHand(l,t,n,i,f);if(d>0){let m=ye(0,u,n-o.t0);return r.wrist.lerpVectors(f.wrist,r.wrist,m),r.palm.lerpVectors(f.palm,r.palm,m).normalize(),r.fingers.lerpVectors(f.fingers,r.fingers,m).normalize(),Ie(d,h,m)}}return h===0&&c&&c.kind==="hold"&&c.actor===e&&c.t0>=this.fixFrom&&c.t0-n<u?(this.positionAt(n,Nt),this.holdHands(c,t,Nt,i,r,n)*ye(u,0,c.t0-n)):h}if(l&&l.kind==="hold"&&l.actor===e&&o.kind==="flight"){let h=n-o.t0,u=l.follow==="shot"?.75:.32;if(h<u&&l.follow!=="none"){this.positionAt(o.t0,Nt);let f=this.holdHands(l,t,Nt,this.frame(e,o.t0),r);if(f<=0)return 0;this.positionAt(o.t0+.05,ri),ai.subVectors(ri,Nt).normalize();let d=l.follow==="shot"?.12:.28;return r.wrist.addScaledVector(ai,d*ye(0,.12,h)),l.follow==="shot"&&(t===$e||l.hands!=="shoot")&&(r.palm.set(0,-1,0).addScaledVector(i.forward,.6).normalize(),r.fingers.copy(i.forward).addScaledVector(Zt,-.8).normalize()),f*(1-ye(u*.55,u,h))}}return 0}holdHands(e,t,n,i,r,a){let o=this.handsConfig(e.hands,t,n,i,r);if(!e.handsTo||!e.handsBlend)return o;let c=ye(e.handsBlend[0],e.handsBlend[1],a??i.t);if(c<=0)return o;let l=this._tmpHT,h=this.handsConfig(e.handsTo,t,n,i,l);return o===0?(r.wrist.copy(l.wrist),r.palm.copy(l.palm),r.fingers.copy(l.fingers),l.pole&&(r.pole=(r.pole??new E).copy(l.pole)),h*c):h===0?o*(1-c):(r.wrist.lerp(l.wrist,c),r.palm.lerp(l.palm,c).normalize(),r.fingers.lerp(l.fingers,c).normalize(),r.pole&&l.pole&&r.pole.lerp(l.pole,c),1)}_tmpHT2={w:0,wrist:new E,palm:new E,fingers:new E,pole:new E};_tmpHT={w:0,wrist:new E,palm:new E,fingers:new E,pole:new E};handsConfig(e,t,n,i,r){let a=Tt[t],o=.121+.028;return e==="L"&&t!==it||(e==="R"||e==="slam")&&t!==$e?0:e==="slam"?(r.wrist.copy(n).addScaledVector(i.forward,-o*.55).addScaledVector(Zt,o*.8),r.palm.set(0,-1,0).addScaledVector(i.forward,.6).normalize(),r.fingers.copy(i.forward).addScaledVector(Zt,-.35).normalize(),r.pole=(r.pole??new E).copy(i.left).multiplyScalar(-.7).addScaledVector(Zt,-.3).addScaledVector(i.forward,-.5),1):e==="shoot"&&t===$e?(r.wrist.copy(n).addScaledVector(i.forward,-o*.95).addScaledVector(Zt,-o*.55).addScaledVector(i.left,-.02),r.palm.copy(i.forward).addScaledVector(Zt,.5).normalize(),r.fingers.copy(Zt).addScaledVector(i.forward,.3).normalize(),r.pole=(r.pole??new E).copy(i.left).multiplyScalar(-.5).addScaledVector(Zt,-1).addScaledVector(i.forward,.2),1):e==="L"||e==="R"?(r.wrist.copy(n).addScaledVector(i.left,a*o*.75).addScaledVector(Zt,o*.55).addScaledVector(i.forward,-.05),r.palm.copy(i.left).multiplyScalar(-a).addScaledVector(Zt,-.6).normalize(),r.fingers.copy(i.forward).addScaledVector(Zt,-.3).normalize(),r.pole=(r.pole??new E).copy(i.left).multiplyScalar(a).addScaledVector(i.forward,-.8).addScaledVector(Zt,-.3),1):(r.wrist.copy(n).addScaledVector(i.left,a*o).addScaledVector(i.forward,-.06).addScaledVector(Zt,-.02),r.palm.copy(i.left).multiplyScalar(-a),r.fingers.copy(i.forward).addScaledVector(Zt,.5).normalize(),r.pole=(r.pole??new E).copy(i.left).multiplyScalar(a).addScaledVector(Zt,-1).addScaledVector(i.forward,-.3),1)}onTop(e,t,n,i){let r=Tt[t];i.wrist.copy(e).addScaledVector(Zt,.121+.03).addScaledVector(n.left,r*.045).addScaledVector(n.forward,-.055),i.palm.set(0,-1,0),i.fingers.copy(n.forward).addScaledVector(n.left,-r*.3).addScaledVector(Zt,-.25).normalize(),i.pole=(i.pole??new E).copy(n.left).multiplyScalar(r).addScaledVector(n.forward,-.9).addScaledVector(Zt,-.2)}dribbleWaitHand(e,t,n,i,r){return t!==e.startHand?0:(this.onTop(n,t,i,r),1)}dribbleHand(e,t,n,i,r){let a=e.bounces,o=0;for(;o<a.length-1&&a[o+1].rel<=n;)o++;let c=a[o],l=o===0?e.startHand:a[o-1].hand,h=c.hand;if(n<c.rel)return t!==e.startHand?0:(this.positionAt(n,Nt),this.onTop(Nt,t,i,r),1);if(n>=c.catch)return t!==h?0:(this.positionAt(n,Nt),this.onTop(Nt,t,i,r),1);let u=(n-c.rel)/(c.catch-c.rel);if(t===l){this.positionAt(c.rel,Nt),this.onTop(Nt,t,this.frameAtRel(e,c.rel),r);let f=r.wrist.clone();if(t===h){this.positionAt(c.catch,ri);let d={w:1,wrist:new E,palm:new E,fingers:new E,pole:new E};this.onTop(ri,t,i,d);let m=.14*Math.sin(Math.PI*Math.min(1,u*1.6));return r.wrist.lerpVectors(f,d.wrist,ye(.2,.95,u)),r.wrist.y-=m,r.wrist.y+=.04*ye(.6,1,u),1}return r.wrist.copy(f).addScaledVector(i.left,-Tt[t]*.12*ye(0,.4,u)),r.wrist.y-=.12*ye(0,.35,u),1-ye(.35,1,u)}return t===h?(this.positionAt(c.catch,ri),this.onTop(ri,t,i,r),r.wrist.y+=.05*(1-ye(.7,1,u)),ye(.05,.75,u)):0}frameAtRel(e,t){return this.frame(e.actor,t)}},Rd=new vt,S_=new vt,Zt=new E(0,1,0),fT=new E(0,3.05,0);var rm=[0,0],$=(s,e,t,n=!1)=>({t:s,x:e,z:t,stop:n}),Dt=(s,e,t)=>new E(s,e,t),am=11.55,E_={wing:7.7,d3:8.3,d2:8.3,big:8.6,ace:12.5,d1:14.05};function cm(s,e){let t=s.eval(e,[0,0,0,0]);return[t[0],t[1]]}function om(s,e,t,n){let i=[],r=n.dt??.1;for(let a=e;a<=t+1e-6;a+=r){let[o,c]=cm(s,a-n.lag),l=rm[0]-o,h=rm[1]+.4-c,u=Math.hypot(l,h)||1;l/=u,h/=u,i.push({t:a,x:o+l*n.gap+(n.side??0)*-h,z:c+h*n.gap+(n.side??0)*l})}return i}function T_(s,e,t,n,i,r,a){let o=[];for(let c=0;c<e;c++){let l=s+c*t;o.push({rel:l,floor:l+t*.36,catch:l+t*.7,hand:n,fx:i,fz:r,h:a})}return o}var kn=s=>e=>cm(s(),e);function lm(){let s=new Br,e=new Sl;e.fixFrom=am;let t=[],n=(R,Z,z=1)=>t.push({s:R,label:Z,weight:z}),i=[],r=new Map,a=R=>()=>r.get(R),o=R=>{let Z=Ci[R.name],z={...R,look:Z.look,scale:Z.scale};return i.push(z),r.set(R.name,new Ws(R.path)),z},c={check:1.6,dribble:3,noLook:8.25,wingCatch:8.67,shotFake:9.2,shotRelease:10.45,rimHit:11.5,rebound:12.25,outlet:13.25,aceCatch2:13.7,screen:14.75,hesi:15.05,cross:15.28,fall:15.45,gather:16.45,take:16.85,apex:17.27,slam:17.32,resume:17.3255,release:17.7,land:18.12,bump:19.35,five:20.05,flip:19.25},l=Dt(-.03,3.05+.01,.229+.005),h=Dt(-.04,3.05+.12,.03),u=o({name:"ace",expr:[{t:-3,e:"neutral"},{t:1.4,e:"focus"},{t:8.6,e:"neutral"},{t:13.4,e:"focus"},{t:16.45,e:"effort",blend:.15},{t:17.3,e:"roar",blend:.06},{t:18.95,e:"cheer",blend:.25},{t:20.9,e:"smile",blend:.4}],path:[$(-3,.3,8.75,!0),$(1.9,.3,8.75,!0),$(2.3,.28,8.6,!0),$(2.9,.25,8.45,!0),$(3.6,.5,8.38),$(4.25,.12,8.32),$(4.75,.35,8.25,!0),$(5.35,.25,8.3),$(5.9,.35,8.2,!0),$(6.4,.38,8.1,!0),$(6.82,-.55,7.8),$(6.98,-.66,7.74,!0),$(7.58,1,7.05),$(7.8,1.32,6.95,!0),$(8.1,1.85,7.7,!0),$(8.6,1.85,7.7,!0),$(9.4,1.2,7.8),$(10.8,-.9,7.8),$(11.6,-1.5,7.75,!0),$(13.2,-1.55,7.7,!0),$(13.7,-1.6,7.6,!0),$(14.4,-1.6,7.55,!0),$(14.85,-1.85,7.5),$(15.18,-2.05,7.45,!0),$(15.48,-1.6,6.85),$(15.85,-1.15,5.3),$(16.2,-.85,3.85),$(16.5,-.6,2.78),$(16.7,-.38,2.16),$(c.take,-.24,1.72),$(c.slam,-.08,.6),$(c.release,-.06,.52),$(c.land,-.12,.85,!0),$(18.5,-.15,.95,!0),$(19.05,-.4,1.95,!0),$(19.7,-.4,1.98,!0),$(20.05,-.3,2.05,!0),$(21,-.35,2.1,!0),$(23,0,3.2),$(24.5,.3,3.8,!0),$(40,.3,3.8,!0)],face:[{t:-3,mode:"target",target:[.3,0]},{t:8.5,mode:"travel"},{t:11.3,mode:"target",target:[-1,1.4]},{t:13.4,mode:"target",target:[-.6,2]},{t:13.9,mode:"target",target:[0,0]},{t:15.5,mode:"travel",omega:14},{t:16.55,mode:"target",target:[0,0],omega:14},{t:18.2,mode:"target",target:[4,3]},{t:18.9,mode:"target",target:kn(a("big"))},{t:19.75,mode:"target",target:kn(a("wing"))},{t:20.6,mode:"target",target:[-9,4]},{t:22,mode:"travel"},{t:24.4,mode:"target",target:[-9,4]}],crouch:[{t:0,v:.08},{t:2.2,v:.1},{t:2.7,v:.35},{t:3.2,v:.3},{t:4.6,v:.38},{t:5.9,v:.36},{t:6.25,v:.14},{t:6.45,v:.16},{t:6.7,v:.5},{t:7.5,v:.48},{t:7.85,v:.42},{t:8.1,v:.3},{t:8.6,v:.15},{t:11.5,v:.12},{t:13.5,v:.25},{t:13.9,v:.38},{t:14.9,v:.36},{t:15.1,v:.2},{t:15.3,v:.5},{t:15.9,v:.42},{t:16.4,v:.35},{t:18.2,v:.2},{t:18.7,v:.05},{t:21,v:.03}],width:[{t:0,v:.13},{t:2.6,v:.2},{t:6.6,v:.22},{t:8.6,v:.14},{t:13.8,v:.2},{t:18.3,v:.17},{t:21,v:.13}],stagger:[{t:0,v:0},{t:4.4,v:0},{t:4.62,v:.2},{t:5.2,v:.2},{t:5.3,v:-.2},{t:5.85,v:-.2},{t:6.1,v:0},{t:13.95,v:0},{t:14.05,v:-.3},{t:14.3,v:0},{t:15,v:0},{t:15.12,v:.24},{t:15.38,v:.24},{t:15.5,v:0}],lean:[{t:0,v:0},{t:6.2,v:0},{t:6.35,v:-.25},{t:6.5,v:-.2},{t:6.62,v:.12},{t:14.9,v:.05},{t:15.12,v:-.18},{t:15.3,v:.2},{t:16.3,v:.1},{t:18.2,v:0},{t:18.35,v:-.35},{t:18.9,v:-.25},{t:19.2,v:0}],arms:[{t:0,mode:"down"},{t:1.4,mode:"ready"},{t:8.5,mode:"swing"},{t:11.4,mode:"callL"},{t:12.9,mode:"ready"},{t:16.3,mode:"swing"},{t:18.15,mode:"flex",blend:.2},{t:18.95,mode:"chestBump",blend:.2},{t:19.55,mode:"celebrate",blend:.25},{t:19.85,mode:"callR",blend:.15},{t:20.25,mode:"celebrate"},{t:21.4,mode:"swing"},{t:24.4,mode:"hips"}],look_:[{t:0,target:Dt(.2,1.6,7.3)},{t:1.5,target:"ball"},{t:2.3,target:Dt(0,1.4,5.5)},{t:7.85,target:Dt(-4.5,1.4,4.2),blend:.2},{t:8.75,target:"ball"},{t:14,target:Dt(-1.4,1.5,4)},{t:15.6,target:Dt(0,3,0),blend:.2},{t:18.15,target:Dt(4.6,4.2,2.5),blend:.2},{t:18.9,target:R=>s.byName.get("big").actor.centerAt(R).add(Dt(0,.4,0))},{t:19.75,target:R=>s.byName.get("wing").actor.centerAt(R).add(Dt(0,.4,0))},{t:20.6,target:Dt(-9.5,1.2,3.5)},{t:22.2,target:"ball"}],clips:[em({gather:c.gather,take:c.take,apex:c.apex,slam:c.slam,release:c.release,land:c.land,end:18.55,grip:l,gripAt:R=>L(R),slamBall:h,height:.86}),Jn({dip:19,take:19.18,land:19.6,end:19.9,height:.32,arch:-.35,tuck:.4})],energy:1.1}),f=r.get("ace"),d=[$(-3,.22,7.45,!0),$(2.2,.22,7.45,!0)];d.push(...om(f,2.4,9,{gap:1.15,lag:.2})),d.push(...om(f,9.3,11.6,{gap:1.5,lag:.35,dt:.25})),d.push($(12.6,-1.5,6.55),$(13.6,-1.6,6.5,!0)),d.push($(14.4,-1.6,6.45,!0),$(14.9,-1.8,6.4),$(15.3,-2,6.42),$(15.5,-1.98,6.4,!0),$(19,-1.98,6.4,!0),$(20,-1.95,6.35,!0),$(22.5,-4.6,5.6),$(24.6,-7.3,4.8,!0),$(40,-7.3,4.8,!0)),o({name:"d1",expr:[{t:-3,e:"neutral"},{t:2,e:"focus"},{t:15.42,e:"surprise",blend:.08},{t:16.3,e:"dismay",blend:.4},{t:20.5,e:"neutral",blend:.6}],path:d,face:[{t:-3,mode:"target",target:kn(a("ace"))},{t:15.42,mode:"angle",angle:.25,omega:6},{t:19.6,mode:"target",target:[0,.5]},{t:21,mode:"travel"},{t:24.7,mode:"target",target:[0,3]}],crouch:[{t:0,v:.1},{t:2,v:.12},{t:2.6,v:.52},{t:6.3,v:.45},{t:6.6,v:.55},{t:8.6,v:.3},{t:11.6,v:.4},{t:13.7,v:.52},{t:15.2,v:.4},{t:20,v:.05}],width:[{t:0,v:.12},{t:2.3,v:.26},{t:8.8,v:.16},{t:13.7,v:.26},{t:15.3,v:.2},{t:20,v:.13}],arms:[{t:0,mode:"down"},{t:2,mode:"defend"},{t:8,mode:"defendHighR",blend:.15},{t:8.6,mode:"swing"},{t:11.6,mode:"defend"},{t:19.4,mode:"down"},{t:20.1,mode:"hips"},{t:21,mode:"swing"},{t:24,mode:"hips"}],look_:[{t:0,target:"ball"},{t:19.8,target:Dt(-3.5,.2,3.5)},{t:21,target:"ball"}],clips:[Kp({start:15.42,sit:15.95,rise:19,up:19.9,dir:-1})]}),o({name:"big",expr:[{t:-3,e:"neutral"},{t:3.6,e:"focus"},{t:11.8,e:"effort",blend:.1},{t:12.7,e:"focus"},{t:17.45,e:"cheer",blend:.12},{t:19.05,e:"roar",blend:.1},{t:19.6,e:"cheer"},{t:21,e:"smile",blend:.4}],path:[$(-3,-2.1,1.9,!0),$(3.6,-2.1,1.9,!0),$(4.4,-.6,2.35),$(5.2,2.9,2.62),$(5.55,4,2.75,!0),$(6.9,4,2.75,!0),$(7.5,3,1.6),$(8.2,2.3,1.1,!0),$(10.4,2.3,1.05,!0),$(11,1.2,2.2),$(11.75,-.45,2.45,!0),$(12.25,-.6,2.42,!0),$(12.7,-.6,2.42,!0),$(13.3,-.7,2.5,!0),$(14,-1.6,4.6),$(14.75,-2.62,6.3,!0),$(15.5,-2.62,6.3,!0),$(16,-2.75,5.4),$(16.6,-2.6,4.1),$(17.3,-2.3,3.4,!0),$(18.3,-2.2,3.4,!0),$(19,-.35,2.75,!0),$(19.7,-.35,2.75,!0),$(20.1,-.15,2.85,!0),$(21.6,.45,2.6,!0),$(23.4,1.2,3.6),$(24.6,1.45,4.25,!0),$(40,1.45,4.25,!0)],face:[{t:-3,mode:"target",target:[0,6]},{t:3.6,mode:"travel"},{t:5.5,mode:"target",target:[4.6,1.2]},{t:6.9,mode:"travel"},{t:8.1,mode:"target",target:[4.3,5]},{t:10.5,mode:"travel"},{t:11.7,mode:"target",target:[0,.2]},{t:12.65,mode:"target",target:kn(a("ace")),omega:8},{t:13.4,mode:"travel"},{t:14.7,mode:"target",target:kn(a("d1"))},{t:15.6,mode:"travel"},{t:17.2,mode:"target",target:[0,0]},{t:18.3,mode:"target",target:kn(a("ace"))},{t:20.2,mode:"target",target:[-9,4]},{t:22.3,mode:"travel"},{t:24.4,mode:"target",target:[-9,4]}],crouch:[{t:0,v:.25},{t:3.6,v:.12},{t:5.4,v:.3},{t:6.9,v:.2},{t:8.2,v:.3},{t:10.5,v:.25},{t:11.6,v:.45},{t:12.8,v:.4},{t:13.3,v:.2},{t:14.7,v:.3},{t:15.6,v:.15},{t:18,v:.1},{t:21,v:.05}],width:[{t:0,v:.2},{t:3.6,v:.14},{t:5.4,v:.3},{t:6.9,v:.15},{t:11.6,v:.3},{t:13.3,v:.16},{t:14.7,v:.3},{t:15.6,v:.15}],arms:[{t:0,mode:"down"},{t:3.6,mode:"swing"},{t:5.3,mode:"screen"},{t:6.9,mode:"swing"},{t:8.3,mode:"callR"},{t:10.5,mode:"boxout"},{t:11.75,mode:"rebound",blend:.2},{t:13.4,mode:"swing"},{t:14.6,mode:"screen"},{t:15.6,mode:"swing"},{t:16.9,mode:"callL"},{t:17.5,mode:"celebrate",blend:.2},{t:18.3,mode:"swing"},{t:18.95,mode:"chestBump",blend:.2},{t:19.6,mode:"flex",blend:.2},{t:20.5,mode:"clap"},{t:21.6,mode:"swing"},{t:24.4,mode:"down"}],look_:[{t:0,target:"ball"},{t:5.4,target:R=>s.byName.get("d3").actor.centerAt(R)},{t:7,target:"ball"},{t:18.3,target:R=>s.byName.get("ace").actor.centerAt(R).add(Dt(0,.3,0))},{t:20.3,target:Dt(-9.5,1.2,3.5)},{t:22.3,target:"ball"}],clips:[Jn({dip:11.75,take:11.95,land:12.6,end:12.95,height:.62,tuck:.35}),Jn({dip:19,take:19.18,land:19.6,end:19.9,height:.3,arch:-.35,tuck:.4})]}),o({name:"d2",expr:[{t:-3,e:"focus"},{t:12,e:"effort",blend:.1},{t:12.7,e:"focus"},{t:17.4,e:"surprise",blend:.1},{t:17.75,e:"dismay",blend:.3},{t:21,e:"neutral",blend:.6}],path:[$(-3,-1.5,1.05,!0),$(3.8,-1.5,1.05,!0),$(4.6,-.2,1.4),$(5.5,1.9,1.85,!0),$(6.9,2,1.8,!0),$(7.7,1.6,.85,!0),$(10.6,1.55,.7,!0),$(11.7,.1,1.25,!0),$(12.7,-.15,1.3,!0),$(13.6,-.15,1.35,!0),$(14.4,-1.5,3.6),$(14.95,-2.05,4.25,!0),$(15.6,-2.1,4.2,!0),$(16.2,-1.75,3.6),$(17.2,-1.8,2.3,!0),$(19.5,-1.8,2.3,!0),$(21.5,-2.8,3.2),$(23.8,-6.9,3.6,!0),$(40,-6.9,3.6,!0)],face:[{t:-3,mode:"target",target:kn(a("big"))},{t:10.6,mode:"target",target:[0,.5]},{t:12,mode:"target",target:kn(a("big"))},{t:15.6,mode:"target",target:kn(a("ace"))},{t:17.6,mode:"target",target:[0,0]},{t:21,mode:"travel"},{t:23.9,mode:"target",target:[0,3]}],crouch:[{t:0,v:.35},{t:3.8,v:.2},{t:5.5,v:.4},{t:11.6,v:.35},{t:13.5,v:.25},{t:14.6,v:.45},{t:15.6,v:.3},{t:17.6,v:.08},{t:21,v:.05}],width:[{t:0,v:.22},{t:3.8,v:.14},{t:5.5,v:.24},{t:14.6,v:.3},{t:15.6,v:.15}],arms:[{t:0,mode:"defend"},{t:3.8,mode:"swing"},{t:5.5,mode:"defend"},{t:11.85,mode:"rebound",blend:.2},{t:12.7,mode:"defend"},{t:14.5,mode:"boxout"},{t:15.7,mode:"swing"},{t:17,mode:"reach",blend:.15},{t:17.55,mode:"headHands",blend:.3},{t:19.6,mode:"hips"},{t:21,mode:"swing"},{t:23.4,mode:"hips"}],look_:[{t:0,target:"ball"},{t:17.9,target:Dt(0,3.6,-.5)},{t:19.6,target:Dt(-1.8,.4,3)},{t:21,target:"ball"}],clips:[Jn({dip:11.9,take:12.06,land:12.62,end:12.95,height:.45})]}),o({name:"wing",expr:[{t:-3,e:"neutral"},{t:3.6,e:"focus"},{t:10,e:"effort",blend:.12},{t:10.8,e:"focus"},{t:11.55,e:"dismay",blend:.15},{t:12.35,e:"focus",blend:.2},{t:17.4,e:"cheer",blend:.12},{t:21.2,e:"smile",blend:.4}],path:[$(-3,5.6,4,!0),$(3.6,5.6,4,!0),$(5.1,5.3,1.75),$(5.32,5.25,1.68,!0),$(5.82,4.95,3.3),$(6.35,5.15,4.7),$(6.8,5.5,5.3,!0),$(8.67,5.5,5.3,!0),$(9.34,5.5,5.3,!0),$(9.92,5.75,6,!0),$(10.15,5.75,6,!0),$(10.75,5.78,5.95,!0),$(11.8,5.78,5.9,!0),$(12.8,6.1,2.6),$(13.5,6.55,1.25,!0),$(14.6,6.5,1.3,!0),$(15.4,5.6,4.2),$(15.8,5.4,4.8,!0),$(18.4,5.4,4.8,!0),$(19.4,2.2,2.6),$(20,.65,2,!0),$(21.5,.7,2.05,!0),$(23.4,1.9,2.5),$(24.6,2.35,2.95,!0),$(40,2.35,2.95,!0)],face:[{t:-3,mode:"target",target:[0,0]},{t:3.6,mode:"travel"},{t:6.7,mode:"target",target:kn(a("ace"))},{t:8.6,mode:"target",target:[0,0]},{t:12,mode:"travel"},{t:13.4,mode:"target",target:kn(a("ace"))},{t:19.1,mode:"travel",omega:14},{t:19.9,mode:"target",target:kn(a("ace"))},{t:20.6,mode:"target",target:[-9,4]},{t:22.3,mode:"travel"},{t:24.4,mode:"target",target:[-9,4]}],crouch:[{t:0,v:.05},{t:3.6,v:.1},{t:5.2,v:.35},{t:6.8,v:.2},{t:8.7,v:.38},{t:9.15,v:.36},{t:9.28,v:.15},{t:9.45,v:.4},{t:10,v:.35},{t:11.2,v:.1},{t:13.5,v:.25},{t:19,v:.1},{t:21,v:.05}],width:[{t:0,v:.12},{t:8.7,v:.2},{t:11.2,v:.15}],arms:[{t:0,mode:"hips"},{t:3.6,mode:"swing"},{t:6.8,mode:"ready"},{t:7.3,mode:"callR"},{t:8.2,mode:"catch",blend:.15},{t:8.9,mode:"ready"},{t:11.3,mode:"swing"},{t:13.5,mode:"ready"},{t:15.7,mode:"callR"},{t:17.4,mode:"celebrate"},{t:18.6,mode:"swing"},{t:19.75,mode:"callL",blend:.15},{t:20.25,mode:"cheer"},{t:21.4,mode:"swing"},{t:24.4,mode:"hips"}],look_:[{t:0,target:"ball"},{t:9.5,target:Dt(0,3.05,0)},{t:11.6,target:"ball"},{t:19.7,target:R=>s.byName.get("ace").actor.centerAt(R).add(Dt(0,.4,0))},{t:20.6,target:Dt(-9.5,1.2,3.5)},{t:22.3,target:"ball"}],clips:[Jn({dip:9.95,take:10.18,land:10.72,end:11,height:.36,dipDepth:.18})]}),o({name:"d3",expr:[{t:-3,e:"focus"},{t:9.2,e:"effort",blend:.08},{t:9.9,e:"surprise",blend:.1},{t:10.25,e:"focus",blend:.2},{t:16.9,e:"effort",blend:.1},{t:17.6,e:"dismay",blend:.3},{t:21.5,e:"neutral",blend:.6}],path:[$(-3,4.75,3.3,!0),$(3.7,4.75,3.3,!0),$(5.1,4.5,1.8),$(5.35,4.45,1.78,!0),$(5.75,4.5,2.25),$(6.05,4.45,2.28,!0),$(6.45,3.5,2),$(6.85,3.2,3.2),$(7.35,4.4,3.6),$(7.75,4.85,3.9,!0),$(8.67,4.9,3.95,!0),$(9.15,5.3,4.45,!0),$(9.3,5.31,4.47,!0),$(9.85,5.35,4.75,!0),$(10.3,5.5,5.15,!0),$(10.6,5.5,5.1,!0),$(12.8,5.4,2.3),$(13.6,5.75,1.15,!0),$(14.7,5.7,1.3,!0),$(15.15,5.2,2.9),$(15.45,4.7,3.3),$(16.4,1.6,.55),$(16.85,.62,-.42,!0),$(17.6,.6,-.45,!0),$(19,.8,-.2,!0),$(21,.6,.4,!0),$(22.4,-2.6,1.6),$(24.2,-6.4,2.4,!0),$(40,-6.4,2.4,!0)],face:[{t:-3,mode:"target",target:kn(a("wing"))},{t:15.7,mode:"travel",omega:14},{t:16.5,mode:"target",target:kn(a("ace")),omega:14},{t:17.8,mode:"target",target:[-2,3]},{t:21,mode:"travel"},{t:24.3,mode:"target",target:[0,3]}],crouch:[{t:0,v:.35},{t:3.7,v:.25},{t:5.3,v:.42},{t:8.7,v:.3},{t:9.1,v:.45},{t:10.6,v:.3},{t:13.6,v:.45},{t:15.6,v:.2},{t:16.7,v:.35},{t:18,v:.25},{t:21,v:.08}],width:[{t:0,v:.22},{t:3.7,v:.16},{t:5.3,v:.24},{t:9.1,v:.24},{t:15.6,v:.16},{t:16.7,v:.24},{t:18,v:.2},{t:21,v:.14}],arms:[{t:0,mode:"defend"},{t:3.7,mode:"swing"},{t:5.3,mode:"defend"},{t:5.75,mode:"shrug",blend:.1},{t:6.3,mode:"swing"},{t:7.7,mode:"defend"},{t:8.8,mode:"swing"},{t:9.1,mode:"defendHighL",blend:.12},{t:9.25,mode:"reach",blend:.1},{t:9.9,mode:"swing"},{t:10.2,mode:"defendHighL"},{t:10.8,mode:"swing"},{t:13.6,mode:"defend"},{t:15.6,mode:"swing"},{t:16.7,mode:"defend"},{t:16.88,mode:"reach",blend:.1},{t:17.6,mode:"down"},{t:18.2,mode:"knees",blend:.4},{t:21,mode:"swing"},{t:23.4,mode:"hips"}],look_:[{t:0,target:"ball"},{t:18.2,target:Dt(.9,0,1.6)},{t:21,target:"ball"}],clips:[Jn({dip:9.15,take:9.3,land:9.85,end:10.1,height:.5,dipDepth:.15,arch:.1}),Jn({dip:16.85,take:17,land:17.58,end:17.9,height:.55,dipDepth:.16}),{t0:18.1,t1:21,body(R,Z){let z=Math.min(1,(R-18.1)/.5)*(1-Math.max(0,(R-20.5)/.5));Yi(Z,.55*z,.4),Z.pelvis.y-=.12*z}}]}),e.add({kind:"hold",t0:-4,t1:c.check,actor:"d1",keys:[{t:0,a:"chest"},{t:1.3,a:"chest"},{t:1.55,a:"catch"}],hands:"both",follow:"pass"}),n(c.check,"\u30C1\u30A7\u30C3\u30AF\uFF08\u8A66\u5408\u518D\u958B\uFF09\uFF1A\u5B88\u5099\u304B\u3089\u306E\u30D0\u30A6\u30F3\u30C9\u30D1\u30B9",1),e.add({kind:"flight",t0:c.check,t1:1.86,to:Dt(.27,.121,8.05),spin:6}),e.add({kind:"flight",t0:1.86,t1:2.15,from:Dt(.27,.121,8.05),spin:6}),e.add({kind:"hold",t0:2.15,t1:3,actor:"ace",keys:[{t:2.15,a:"catch"},{t:2.45,a:"chest"},{t:2.85,a:"hipR"}],hands:"both"}),e.add({kind:"dribble",t0:3,t1:7.98,actor:"ace",startHand:$e,bounces:[...T_(3,3,.6,$e,-.34,.38,.95),{rel:4.8,floor:4.94,catch:5.12,hand:it,fx:0,fz:.02,h:.72},{rel:5.36,floor:5.49,catch:5.66,hand:$e,fx:0,fz:.02,h:.72},{rel:5.84,floor:6.02,catch:6.22,hand:$e,fx:-.34,fz:.36,h:.95},{rel:6.5,floor:6.6,catch:6.74,hand:it,fx:0,fz:.42,h:.62},{rel:6.92,floor:7.02,catch:7.16,hand:$e,fx:.05,fz:.42,h:.62},{rel:7.24,floor:7.38,catch:7.54,hand:$e,fx:-.32,fz:.55,h:.68},{rel:7.66,floor:7.8,catch:7.98,hand:$e,fx:-.2,fz:.3,h:.8}]}),n(3,"\u30A8\u30FC\u30B9\u306E\u30C9\u30EA\u30D6\u30EB\u958B\u59CB\uFF08\u3086\u3063\u304F\u308A\u9AD8\u304F\uFF09",1),n(4.8,"\u80A1\u4E0B\u30C9\u30EA\u30D6\u30EB\uFF08\u53F3\u2192\u5DE6\uFF09",1),n(5.36,"\u80A1\u4E0B\u30C9\u30EA\u30D6\u30EB\uFF08\u5DE6\u2192\u53F3\uFF09",1),n(6.3,"\u305F\u3081\uFF08\u30D8\u30B8\u30C6\u30FC\u30B7\u30E7\u30F3\uFF09",1),n(6.5,"\u30AF\u30ED\u30B9\u30AA\u30FC\u30D0\u30FC\uFF08\u53F3\u2192\u5DE6\uFF09",2),n(6.92,"\u5207\u308A\u8FD4\u3057\uFF08\u5DE6\u2192\u53F3\uFF09\u3067\u7A81\u9032",2),n(5.75,"\u30D3\u30C3\u30B0\u306E\u30B9\u30AF\u30EA\u30FC\u30F3\u306B#9\u304C\u3076\u3064\u304B\u308B",1),n(7.66,"\u30B9\u30C6\u30C3\u30D7\u30D0\u30C3\u30AF",2),e.add({kind:"hold",t0:7.98,t1:c.noLook,actor:"ace",keys:[{t:7.98,a:"chest"}],hands:"both",follow:"pass"}),n(c.noLook,"\u30CE\u30FC\u30EB\u30C3\u30AF\u30D1\u30B9\uFF08\u30A8\u30FC\u30B9\u2192\u30A6\u30A4\u30F3\u30B0\uFF09",2),e.add({kind:"flight",t0:c.noLook,t1:c.wingCatch,spin:7}),e.add({kind:"hold",t0:c.wingCatch,t1:9.45,actor:"wing",hands:"both",keys:[{t:c.wingCatch,a:"catch"},{t:8.95,a:"hipR"},{t:9.12,a:"hipR"},{t:9.27,a:"fakeUp"},{t:9.42,a:"hipR"}]}),n(c.shotFake,"\u30B7\u30E5\u30FC\u30C8\u30D5\u30A7\u30A4\u30AF\uFF08#9\u304C\u8DF3\u3093\u3067\u3057\u307E\u3046\uFF09",2),e.add({kind:"dribble",t0:9.45,t1:9.95,actor:"wing",startHand:$e,bounces:[{rel:9.45,floor:9.64,catch:9.95,hand:$e,fx:-.36,fz:.15,h:.8}]}),e.add({kind:"hold",t0:9.95,t1:c.shotRelease,actor:"wing",hands:"both",handsTo:"shoot",handsBlend:[10.05,10.25],follow:"shot",keys:[{t:9.95,a:"chest"},{t:10.12,a:"shotPocket"},{t:10.32,a:"shotSet"},{t:10.45,a:[-.05,1,.24]}]}),n(c.shotRelease,"\u30B8\u30E3\u30F3\u30D7\u30B7\u30E5\u30FC\u30C8",2);let m=new le(-5.75,-6).normalize(),x=Dt(m.x*(.229+.03),3.05+.11,m.y*(.229+.03));e.add({kind:"flight",t0:c.shotRelease,t1:c.rimHit,to:x,spin:14}),n(c.rimHit,"\u30EA\u30F3\u30B0\u306B\u5F3E\u304B\u308C\u308B\uFF08\u5916\u308C\uFF09",2),e.add({kind:"flight",t0:c.rimHit,t1:c.rebound,from:x,spin:10}),e.add({kind:"hold",t0:c.rebound,t1:c.outlet,actor:"big",hands:"both",follow:"pass",keys:[{t:c.rebound,a:"overhead"},{t:12.7,a:"chin"},{t:13,a:"chin"},{t:13.2,a:"overhead"}]}),n(c.rebound,"\u30AA\u30D5\u30A7\u30F3\u30B9\u30EA\u30D0\u30A6\u30F3\u30C9\uFF08\u30D3\u30C3\u30B0\uFF09",2),n(c.outlet,"\u623B\u3057\u306E\u30D1\u30B9\uFF08\u30D3\u30C3\u30B0\u2192\u30A8\u30FC\u30B9\uFF09",1),e.add({kind:"flight",t0:c.outlet,t1:c.aceCatch2,spin:5}),e.add({kind:"hold",t0:c.aceCatch2,t1:14.4,actor:"ace",hands:"both",keys:[{t:c.aceCatch2,a:"catch"},{t:13.95,a:"hipL"}]}),e.add({kind:"dribble",t0:14.4,t1:c.gather,actor:"ace",startHand:it,bounces:[{rel:14.4,floor:14.57,catch:14.76,hand:it,fx:.3,fz:.4,h:.74},{rel:14.86,floor:15,catch:15.16,hand:it,fx:.4,fz:.42,h:.72},{rel:15.22,floor:15.33,catch:15.47,hand:$e,fx:0,fz:.08,h:.64},{rel:15.56,floor:15.72,catch:15.9,hand:$e,fx:-.3,fz:.8,h:.74},{rel:15.98,floor:16.15,catch:16.32,hand:$e,fx:-.32,fz:.85,h:.76}]}),n(c.screen,"\u30D3\u30C3\u30B0\u306E\u30B9\u30AF\u30EA\u30FC\u30F3\uFF08\u6700\u5F8C\u306E\u30D7\u30EC\u30FC\uFF09",1),n(c.hesi,"\u305F\u3081\uFF1A\u30B9\u30AF\u30EA\u30FC\u30F3\u3092\u4F7F\u3046\u3075\u308A",1),n(c.cross,"\u80A1\u4E0B\u3067\u9006\u3078\u5207\u308A\u8FD4\u3057\uFF08\u30B9\u30AF\u30EA\u30FC\u30F3\u62D2\u5426\uFF09",3),n(c.fall,"#3\u304C\u8DB3\u3092\u3082\u3064\u308C\u3055\u305B\u3066\u5C3B\u3082\u3061",2),n(15.6,"\u30B4\u30FC\u30EB\u3078\u30C9\u30E9\u30A4\u30D6",2),e.add({kind:"hold",t0:c.gather,t1:c.slam,actor:"ace",hands:"both",handsTo:"shoot",handsBlend:[16.88,17.02],follow:"none",keys:[{t:c.gather,a:"chest"},{t:16.8,a:[0,.45,.25]},{t:17.05,a:[-.12,.98,-.12]},{t:17.2,a:[-.12,1.12,-.22]},{t:17.27,a:[-.08,1.2,.18]},{t:c.slam,w:h}]}),n(c.gather,"\u30DC\u30FC\u30EB\u3092\u6301\u3063\u3066\u6700\u5F8C\u306E2\u6B69",2),n(c.take,"\u7247\u8DB3\u3067\u8E0F\u307F\u5207\u308A\uFF08\u30B9\u30ED\u30FC\u30E2\u30FC\u30B7\u30E7\u30F3\u958B\u59CB\uFF09",3),n(c.slam,"\u30C8\u30DE\u30DB\u30FC\u30AF\u30C0\u30F3\u30AF\u6210\u529F\uFF08\u30EA\u30F3\u30B0\u3092\u901A\u904E\uFF09",3),e.add({kind:"free",t0:c.slam,t1:60,v0:Dt(-.35,-4.6,-.3)}),n(c.release,"\u30EA\u30F3\u30B0\u304B\u3089\u624B\u3092\u96E2\u3059",1),n(c.land,"\u7740\u5730\u30FB\u96C4\u53EB\u3073",2),n(c.bump,"\u7A7A\u4E2D\u3067\u80F8\u3092\u3076\u3064\u3051\u5408\u3046",2),n(c.flip,"\u5F97\u70B9\u677F\u304C21\u306B\u3081\u304F\u308C\u308B\uFF08\u8A66\u5408\u7D42\u4E86\uFF09",2),n(c.five,"\u30CF\u30A4\u30BF\u30C3\u30C1",1);let g=[],p=(R,Z)=>{let z=Jp[R],q={...Z,name:`crowd${R}`,look:z.look,scale:z.scale};return g.push(q),q},y={t1:15.5,t2:17.45,t3:21.5},_=-9.95;p(0,{expr:[{t:-3,e:"smile"},{t:15.45,e:"surprise",blend:.1},{t:16.4,e:"smile",blend:.4},{t:17.45,e:"cheer",blend:.1},{t:21.5,e:"smile",blend:.5}],path:[$(-3,_,2.1,!0),$(40,_,2.1,!0)],seatY:.53,sit:[{t:0,v:1},{t:17.45,v:1},{t:17.75,v:0},{t:22.5,v:0},{t:23.2,v:1}],face:[{t:-3,mode:"target",target:R=>[e.positionAt(R).x,e.positionAt(R).z],omega:3}],arms:[{t:0,mode:"fan"},{t:15.5,mode:"headHands",blend:.15},{t:16.4,mode:"fan"},{t:17.5,mode:"cheer",blend:.15},{t:21.5,mode:"clap"},{t:23.2,mode:"fan"}],look_:[{t:0,target:"ball"}]}),p(1,{expr:[{t:-3,e:"neutral"},{t:15.45,e:"surprise",blend:.1},{t:16.4,e:"neutral",blend:.4},{t:17.4,e:"cheer",blend:.1},{t:21.5,e:"smile",blend:.5}],path:[$(-3,_,3.2,!0),$(40,_,3.2,!0)],seatY:.53,sit:[{t:0,v:1},{t:17.4,v:1},{t:17.65,v:0},{t:22.8,v:0},{t:23.5,v:1}],face:[{t:-3,mode:"target",target:R=>[e.positionAt(R).x,e.positionAt(R).z],omega:3}],arms:[{t:0,mode:"knees"},{t:15.5,mode:"point",blend:.15},{t:16.4,mode:"knees"},{t:17.45,mode:"celebrate",blend:.15},{t:18.4,mode:"cheer"},{t:21.5,mode:"clap"},{t:23.5,mode:"knees"}],look_:[{t:0,target:"ball"}],clips:[Jn({dip:17.75,take:17.9,land:18.25,end:18.45,height:.25}),Jn({dip:18.5,take:18.62,land:18.95,end:19.15,height:.22})]}),p(2,{expr:[{t:-3,e:"smile"},{t:15.5,e:"surprise",blend:.1},{t:16.5,e:"smile",blend:.4},{t:17.5,e:"cheer",blend:.1},{t:21.5,e:"smile",blend:.5}],path:[$(-3,_,4.3,!0),$(40,_,4.3,!0)],seatY:.53,sit:[{t:0,v:1},{t:17.5,v:1},{t:17.85,v:0},{t:23,v:0},{t:23.7,v:1}],face:[{t:-3,mode:"target",target:R=>[e.positionAt(R).x,e.positionAt(R).z],omega:3}],arms:[{t:0,mode:"down"},{t:15.5,mode:"headHands",blend:.12},{t:16.5,mode:"down"},{t:17.55,mode:"clap"},{t:21.5,mode:"clap"},{t:23.7,mode:"down"}],look_:[{t:0,target:"ball"}]}),p(5,{expr:[{t:-3,e:"neutral"},{t:15.5,e:"surprise",blend:.1},{t:16.5,e:"neutral",blend:.4},{t:17.5,e:"cheer",blend:.1},{t:22,e:"smile",blend:.5}],path:[$(-3,-9.25,9.6,!0),$(17.5,-9.25,9.6,!0),$(18.2,-8.8,9,!0),$(40,-8.8,9,!0)],face:[{t:-3,mode:"target",target:R=>[e.positionAt(R).x,e.positionAt(R).z],omega:2.5}],crouch:[{t:0,v:.02}],arms:[{t:0,mode:"hips"},{t:15.5,mode:"headHands",blend:.15},{t:16.5,mode:"hips"},{t:17.5,mode:"celebrate",blend:.15},{t:19.5,mode:"clap"},{t:22.5,mode:"hips"}],look_:[{t:0,target:"ball"}],clips:[Jn({dip:17.6,take:17.75,land:18.1,end:18.3,height:.3})]}),p(4,{expr:[{t:-3,e:"smile"},{t:15.5,e:"surprise",blend:.1},{t:16.4,e:"neutral",blend:.4},{t:17.45,e:"cheer",blend:.1},{t:18.75,e:"smile",blend:.3},{t:19.85,e:"cheer",blend:.15},{t:21.5,e:"smile",blend:.5}],path:[$(-3,-8.85,7.85,!0),$(18.7,-8.85,7.85,!0),$(19,-8.95,7.72,!0),$(19.8,-8.95,7.72,!0),$(20.2,-8.85,7.85,!0),$(40,-8.85,7.85,!0)],face:[{t:-3,mode:"target",target:R=>[e.positionAt(R).x,e.positionAt(R).z],omega:4},{t:18.75,mode:"target",target:[-9,7.2],omega:8},{t:19.85,mode:"target",target:R=>[e.positionAt(R).x,e.positionAt(R).z],omega:4}],crouch:[{t:0,v:.03}],arms:[{t:0,mode:"down"},{t:15.5,mode:"headHands",blend:.12},{t:16.4,mode:"down"},{t:17.45,mode:"cheer",blend:.12},{t:18.75,mode:"down"},{t:19.85,mode:"cheer"},{t:21.5,mode:"down"}],look_:[{t:0,target:"ball"},{t:18.8,target:Dt(-9.05,.9,6.9)},{t:19.9,target:"ball"}],clips:[Jn({dip:17.5,take:17.62,land:17.95,end:18.1,height:.25}),Jn({dip:18.1,take:18.2,land:18.5,end:18.65,height:.22}),{t0:c.flip-.35,t1:c.flip+.45,arms(R,Z,z,q){if(R!==$e)return 0;let ee=Math.min(1,Math.max(0,(Z-(c.flip-.05))/.35)),be=Math.min(1,(Z-(c.flip-.35))/.25)*(1-Math.max(0,(Z-(c.flip+.25))/.2));return q.wrist.set(-8.98,1.3-ee*.32,7.3+ee*.05),q.palm.set(1,-.2,0).normalize(),q.fingers.set(0,1,0),q.pole=(q.pole??new E).set(0,-1,.5),Math.max(0,be)}}]});for(let R of[...i,...g]){let Z={name:R.name,path:R.path,face:R.face,crouch:R.crouch,width:R.width,lean:R.lean,stagger:R.stagger,arms:R.arms,look:R.look_,clips:R.clips,scale:R.scale,energy:R.energy,seatY:R.seatY,sit:R.sit,expr:R.expr,reachFixFrom:am,syncAt:E_[R.name]},z=new Xi(Z);s.add(z,R.look),e.actors.set(R.name,z),R.name.startsWith("crowd")||(z.handProvider=(q,ee,be,Ue)=>e.handTarget(R.name,ee,q,be,Ue)),z.ballProvider=q=>e.positionAt(q,new E)}let v=R=>{let Z=0;return R>c.rimHit&&(Z+=-.03*Math.exp(-(R-c.rimHit)*7)*Math.sin((R-c.rimHit)*38)),R>c.slam&&(Z+=R<c.release?S(R):S(c.release)*(1-T(R-c.release,.14,36))),Z};function T(R,Z,z){let q=Math.sqrt(1-Z*Z),ee=z/q;return 1-Math.exp(-Z*ee*R)*(Math.cos(z*R)+Z/q*Math.sin(z*R))}function S(R){return .15*T(R-c.slam,.12,120)}let b=Dt(0,3.05,-.375),M=Dt(0,3.5,-.375-.1),U=Dt(1,0,0),P=new Mn,L=R=>{let Z=l.clone().sub(b).applyAxisAngle(U,v(R)).add(b),[z,q]=N(R);return Z.sub(M).applyEuler(P.set(z,0,q)).add(M)},N=R=>{let Z=0,z=0,q=(ee,be)=>{if(R<ee)return;let Ue=R-ee,k=be*Math.exp(-Ue*4.2);Z+=k*Math.sin(Ue*29),z+=k*.6*Math.sin(Ue*23+1.1)};return q(c.rimHit,.004),q(c.slam,.026),q(c.release,.012),[Z,z]},I=R=>Math.min(1,Math.max(0,(R-c.flip)/.55)),C=R=>R<y.t1?0:R<y.t2?.35:R<y.t3?1:Math.max(0,1-(R-y.t3)/2),F=[{s:0,speed:1},{s:15.25,speed:1},{s:15.36,speed:.55},{s:15.6,speed:.55},{s:15.8,speed:1},{s:16.7,speed:1},{s:16.92,speed:.26},{s:17.18,speed:.26},{s:17.25,speed:.95},{s:c.slam-.004,speed:.95},{s:c.slam-5e-4,speed:.05},{s:c.resume,speed:.05},{s:c.slam+.015,speed:.3},{s:17.5,speed:.3},{s:17.85,speed:1},{s:18.12,speed:1},{s:18.3,speed:.6},{s:18.75,speed:.6},{s:18.95,speed:1}],G=[{s:-2.8,target:[.4,.4,3.2],az:122,el:41,dist:35,band:.2},{s:-.6,target:[.5,.6,4.2],az:116,el:35,dist:27,band:.17},{s:1.4,target:[.5,.85,6.6],az:109,el:27,dist:15.5,band:.14},{s:3.2,target:[.3,.95,8],az:108,el:19,dist:8.6,band:.15},{s:5.6,target:[.3,.92,7.9],az:106,el:18,dist:8,band:.15},{s:7,target:[.5,.95,7.5],az:106,el:19,dist:8.8,band:.15},{s:7.7,target:[2,.95,6],az:106,el:25,dist:14,band:.13},{s:8.9,target:[3.6,1.1,4.6],az:110,el:25,dist:14.5,band:.13},{s:10.4,target:[2.9,1.5,2.7],az:112,el:25,dist:15.5,band:.14},{s:12.2,target:[.2,1.4,2.4],az:110,el:26,dist:14.5,band:.13},{s:13.4,target:[-1.2,1,5.4],az:118,el:26,dist:13.5,band:.13},{s:14.3,target:[-1.9,1,7],az:136,el:20,dist:9.6,band:.14},{s:15.2,target:[-1.9,.95,6.7],az:128,el:17,dist:8.2,band:.15},{s:15.7,target:[-1.4,1,5.8],az:122,el:17,dist:8.8,band:.15},{s:16.25,target:[-.9,1.25,3.6],az:112,el:17,dist:9.6,band:.15},{s:16.85,target:[-.35,1.9,1.45],az:92,el:13,dist:9,band:.22},{s:17.18,target:[-.12,2.15,.62],az:92,el:10,dist:7.6,band:.24},{s:c.slam-.004,target:[-.1,2.4,.5],az:95,el:5,dist:6.6,band:.24},{s:c.resume,target:[-.06,2.55,.42],az:99,el:-1,dist:5.2,band:.26},{s:17.45,target:[-.08,2.3,.5],az:97,el:4,dist:6,band:.24},{s:17.75,target:[-.1,1.95,.65],az:92,el:12,dist:8,band:.22},{s:18.05,target:[-.12,1.45,.85],az:84,el:9,dist:6,band:.2},{s:18.45,target:[-.14,1.52,.92],az:74,el:5,dist:3.3,band:.24},{s:18.85,target:[-.2,1.48,1.1],az:78,el:7,dist:4.2,band:.22},{s:19.3,target:[-.35,1.45,2.1],az:92,el:13,dist:8.6,band:.16},{s:20.2,target:[-.3,1.2,1.9],az:104,el:25,dist:12.5,band:.13},{s:22.2,target:[0,.8,3],az:112,el:32,dist:22,band:.16},{s:25,target:[.4,.4,3.2],az:120,el:40,dist:34,band:.2},{s:26,target:[.4,.4,3.2],az:122,el:41,dist:35,band:.2}];return t.sort((R,Z)=>R.s-Z.s),{cast:s,ball:e,events:t,speed:F,storyStart:-2.8,storyEnd:26,marks:c,rimBend:v,boardShake:N,scoreFlip:I,excitement:C,cam:G}}var so=class{constructor(e,t){this.keys=e;this.storyEnd=t;let n=Math.ceil(t/this.step)+2;this.realOf=new Float64Array(n);let i=0;for(let r=1;r<n;r++){let a=(r-.5)*this.step;i+=this.step/Math.max(.05,this.speed(a)),this.realOf[r]=i}this.realEnd=this.realAt(t)}keys;realOf;step=1/600;storyEnd;realEnd;speed(e){let t=this.keys;if(!t.length)return 1;if(e<=t[0].s)return t[0].speed;for(let n=0;n<t.length-1;n++)if(e<t[n+1].s)return t[n].speed+(t[n+1].speed-t[n].speed)*ye(t[n].s,t[n+1].s,e);return t[t.length-1].speed}realAt(e){let t=Ge(e/this.step,0,this.realOf.length-1.001),n=Math.floor(t);return this.realOf[n]+(this.realOf[n+1]-this.realOf[n])*(t-n)}storyAt(e){let t=this.realOf;if(e<=0)return 0;let n=0,i=t.length-1;if(e>=t[i])return i*this.step;for(;i-n>1;){let r=n+i>>1;t[r]<=e?n=r:i=r}return(n+(e-t[n])/(t[i]-t[n]))*this.step}},El=class{constructor(e){this.keys=e;this.keys.sort((t,n)=>t.t-n.t)}keys;eval(e,t){let n=this.keys,i=n[0].v.length;if(e<=n[0].t){for(let p=0;p<i;p++)t[p]=n[0].v[p];return t}if(e>=n[n.length-1].t){for(let p=0;p<i;p++)t[p]=n[n.length-1].v[p];return t}let r=0;for(;r<n.length-2&&n[r+1].t<=e;)r++;let a=n[r],o=n[r+1],c=o.t-a.t,l=(e-a.t)/c,h=l*l,u=h*l,f=2*u-3*h+1,d=u-2*h+l,m=-2*u+3*h,x=u-h,g=(p,y)=>{let _=n[p];if(p===0||p===n.length-1)return 0;let v=n[p-1],T=n[p+1],S=_.t-v.t,b=T.t-_.t,M=(_.v[y]-v.v[y])/S,U=(T.v[y]-_.v[y])/b;return M*U<=0?0:(M*b+U*S)/(S+b)};for(let p=0;p<i;p++)t[p]=f*a.v[p]+d*c*g(r,p)+m*o.v[p]+x*c*g(r+1,p);return t}};var w_=16/9,A_=27*Math.PI/180;function ro(s,e){let t=Math.max(1,w_/Math.max(.2,e)),n=s*Math.PI/360,i=Math.tan(n)*t,r=Math.min(i,Math.tan(Math.max(n,A_)));return{fov:Math.atan(r)*360/Math.PI,distMul:i/r,bandMul:1/t}}var Tl=class{constructor(e,t,n,i,r){this.warp=t;this.storyStart=n;this.realEnd=i;this.slamReal=r;this.track=new El(e.map(a=>({t:t.realAt(a.s-n),v:[a.target[0],a.target[1],a.target[2],a.az,a.el,a.dist,a.fov??30,a.band??.13,0]})))}warp;storyStart;realEnd;slamReal;track;v=new Array(9).fill(0);tmp=new E;target=new E;apply(e,t,n,i,r){let a=this.track.eval(e,this.v),[o,c,l,h,u,f,d,m]=a,x=ro(d,r),g=f*x.distMul,p=Math.sin(e*.7)*.25+Math.sin(e*1.13)*.15,y=(h+p*.6)*(Math.PI/180),_=(u+Math.sin(e*.53)*.3)*(Math.PI/180),v=e-this.slamReal,T=v>0?-Math.exp(-v*9)*Math.sin(v*44)*.011*g:0;this.target.set(o,c,l),t.position.set(o+Math.sin(y)*Math.cos(_)*g,c+T+Math.sin(_)*g,l+Math.cos(y)*Math.cos(_)*g),t.lookAt(o,c+T,l),Math.abs(t.fov-x.fov)>.001&&(t.fov=x.fov,t.updateProjectionMatrix()),t.updateMatrixWorld(),this.tmp.set(o,c,l).lerp(i,.5).project(t);let S=.2*x.bandMul,b=Ge(this.tmp.y*.5+.5,.5-S,.5+S);n.focusY=Ie(.5,b,.75),n.focusHalf=m*x.bandMul,n.focusSoft=Ie(.22,.32,ye(8,30,f))*Ie(1,x.bandMul,.6),n.blur=1,n.flash=v>0?.24*Math.exp(-v*9):0;let M=1-ye(0,1.1,e),U=ye(this.realEnd-1.2,this.realEnd-.05,e);return n.fade=Math.max(M,U),g}};var Pd=240,wl=class{data=new Float32Array(0);t0=0;count=(ms+1)*sn;precompute(e,t,n,i){this.t0=e;let r=Math.ceil((t-e)*Pd)+2,a=this.count;this.data=new Float32Array(r*a*3);let o=new Float32Array(a*3),c=new Float32Array(a*3),l=new Float32Array(a*3),h=new E;for(let _=0;_<=ms;_++)for(let v=0;v<sn;v++){fd(_,v,h);let T=xi(_,v)*3;o[T]=c[T]=h.x,o[T+1]=c[T+1]=h.y,o[T+2]=c[T+2]=h.z,l[T]=h.x,l[T+1]=h.y-3.05,l[T+2]=h.z- -.375}let u=pd(),f=u.map(([_,v])=>Math.hypot(o[_*3]-o[v*3],o[_*3+1]-o[v*3+1],o[_*3+2]-o[v*3+2])),d=[];for(let _=1;_<=ms;_++)for(let v=0;v<sn;v++){let T=xi(_,v),S=xi(_,v+1);d.push([T,S,Math.hypot(o[T*3]-o[S*3],o[T*3+2]-o[S*3+2])*1.6])}let m=1/Pd,x=-9.81*m*m,g=new lt,p=new E,y=new E;n(e,y);for(let _=0;_<r;_++){let v=e+_*m;n(v,p);let T=p.x-y.x,S=p.y-y.y,b=p.z-y.z;i(v,g);let M=g.elements;for(let P=sn;P<a;P++){let L=P*3,N=o[L],I=o[L+1],C=o[L+2],F=.986,G=Math.sin(v*1.7+P*.3)*2e-7;o[L]+=(N-c[L])*F+G,o[L+1]+=(I-c[L+1])*F+x,o[L+2]+=(C-c[L+2])*F+G*.5,c[L]=N,c[L+1]=I,c[L+2]=C}for(let P=0;P<sn;P++){let L=xi(0,P)*3,N=l[L],I=l[L+1],C=l[L+2];o[L]=M[0]*N+M[4]*I+M[8]*C+M[12],o[L+1]=M[1]*N+M[5]*I+M[9]*C+M[13],o[L+2]=M[2]*N+M[6]*I+M[10]*C+M[14],c[L]=o[L],c[L+1]=o[L+1],c[L+2]=o[L+2]}let U=Math.hypot(p.x,p.z)<.6&&p.y>3.05-.9&&p.y<3.05+.3;for(let P=0;P<8;P++){for(let L=0;L<u.length;L++){let[N,I]=u[L],C=N*3,F=I*3,G=o[F]-o[C],R=o[F+1]-o[C+1],Z=o[F+2]-o[C+2],z=Math.hypot(G,R,Z)||1e-6,q=f[L],ee=0;if(z>q*1.1?ee=(z-q*1.1)/z:z<q*.6&&(ee=(z-q*.6)/z),!ee)continue;let be=N<sn?0:.5,Ue=I<sn?0:.5,k=be+Ue||1;o[C]+=G*ee*(be/k),o[C+1]+=R*ee*(be/k),o[C+2]+=Z*ee*(be/k),o[F]-=G*ee*(Ue/k),o[F+1]-=R*ee*(Ue/k),o[F+2]-=Z*ee*(Ue/k)}for(let[L,N,I]of d){let C=L*3,F=N*3,G=o[F]-o[C],R=o[F+2]-o[C+2],Z=Math.hypot(G,R)||1e-6;if(Z<=I)continue;let z=(Z-I)/Z*.5;o[C]+=G*z,o[C+2]+=R*z,o[F]-=G*z,o[F+2]-=R*z}if(U){let L=.121+.012;for(let N=sn;N<a;N++){let I=N*3,C=o[I]-p.x,F=o[I+1]-p.y,G=o[I+2]-p.z,R=Math.hypot(C,F,G);if(R>=L||R<1e-6)continue;let Z=(L-R)/R;o[I]+=C*Z,o[I+1]+=F*Z,o[I+2]+=G*Z,P===0&&(o[I]+=T*.6,o[I+1]+=S*.6,o[I+2]+=b*.6)}}}this.data.set(o,_*a*3),y.copy(p)}}sample(e,t){let n=this.count*3,i=this.data.length/n;if(i<2)return;let r=Ge((e-this.t0)*Pd,0,i-1.001),a=Math.floor(r),o=r-a,c=a*n,l=(a+1)*n;for(let h=0;h<n;h++)t[h]=this.data[c+h]*(1-o)+this.data[l+h]*o}};var R_="\u590F\u306E3on3 \u2014 \u30DF\u30CB\u30C1\u30E5\u30A2\u30B8\u30AA\u30E9\u30DE",P_="\u4F01\u753B\u30FB\u30C7\u30A3\u30EC\u30AF\u30B7\u30E7\u30F3\uFF1Akuramai\u3000\uFF0F\u3000\u5B9F\u88C5\uFF1AClaude Code\uFF08Claude Opus 5.5\uFF09",C_=`The MIT License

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
THE SOFTWARE.`,I_=`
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
`;function hm(s,e,t={}){let n=document.createElement("style");n.textContent=I_,document.head.appendChild(n);let i=document.createElement("button");i.id="help-btn",i.type="button",i.textContent="?",i.title="\u30AF\u30EC\u30B8\u30C3\u30C8\u3068\u30E9\u30A4\u30BB\u30F3\u30B9",i.setAttribute("aria-label","\u30AF\u30EC\u30B8\u30C3\u30C8\u3068\u30E9\u30A4\u30BB\u30F3\u30B9\u3092\u958B\u304F"),i.setAttribute("aria-haspopup","dialog"),t.button!==!1&&document.body.appendChild(i);let r=document.createElement("div");r.id="credits",r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-labelledby","credits-title"),r.innerHTML=`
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
    </div>`,r.querySelector(".panel strong").textContent=R_,r.querySelector(".work-credit").textContent=P_,r.querySelector("pre").textContent=C_.split(/\n\n/).map(u=>u.replace(/\n/g," ")).join(`

`),document.body.appendChild(r);let a=r.querySelector(".close"),o=!1,c=null,l=()=>{o||(o=!0,c=document.activeElement,r.classList.add("open"),s(),a.focus())},h=()=>{o&&(o=!1,r.classList.remove("open"),e(),(t.button!==!1?i:c)?.focus?.())};return i.addEventListener("click",l),a.addEventListener("click",h),r.addEventListener("click",u=>{u.target===r&&h()}),window.addEventListener("keydown",u=>{u.key==="Escape"&&h()}),{show:l,hide:h,isOpen:()=>o}}var U_=`
.cap {
  position: fixed; left: max(22px, env(safe-area-inset-left)); top: max(18px, env(safe-area-inset-top)); z-index: 10;
  color: #3a2f24; pointer-events: none; opacity: 0; transition: none;
  text-shadow: 0 1px 0 rgba(255, 250, 240, 0.65);
}
.cap .t { font: 600 clamp(15px, 2.1vw, 22px)/1.3 Georgia, "Hiragino Mincho ProN", "Yu Mincho", serif; letter-spacing: .08em; }
.cap .s { margin-top: 4px; font: 12.5px/1.5 "Hiragino Sans", "Yu Gothic UI", "Meiryo", system-ui, sans-serif; letter-spacing: .12em; color: #5d4f40; }
.cap .score { display: inline-flex; align-items: center; gap: 8px; margin-top: 8px; font: 600 13px/1 "Hiragino Sans", "Yu Gothic UI", system-ui, sans-serif; letter-spacing: .06em; }
.cap .chip { display: inline-block; width: 10px; height: 10px; border-radius: 2px; box-shadow: inset 0 0 0 1px rgba(60, 40, 20, .25); }
`;function dm(s="#c41f38"){let e=document.createElement("style");e.textContent=U_,document.head.appendChild(e);let t=a=>{let o=document.createElement("div");return o.className="cap",o.setAttribute("aria-hidden","true"),o.innerHTML=a,document.body.appendChild(o),o},n=(a,o="")=>`<span class="chip ${o}" style="background:${a}"></span>`,i=t(`<div class="t">\u590F\u306E3on3</div><div class="s">\u771F\u590F\u306E\u5348\u5F8C\u3001\u8FD1\u6240\u306E\u516C\u5712\u306E\u30B3\u30FC\u30C8</div>
    <div class="score">${n(s,"sun")} SUN 20 <span style="opacity:.5">\u2014</span> 19 WAVE ${n("#22335c")}<span style="opacity:.7;margin-left:6px">\u30DE\u30C3\u30C1\u30DD\u30A4\u30F3\u30C8</span></div>`),r=t(`<div class="t">GAME</div>
    <div class="score">${n(s,"sun")} SUN 21 <span style="opacity:.5">\u2014</span> 19 WAVE ${n("#22335c")}</div>`);return{setSunColor(a){for(let o of[i,r])o.querySelector(".chip.sun").style.background=a},hide(){i.style.opacity="0",r.style.opacity="0"},update(a,o,c){let l=ye(.7,1.6,a)*(1-ye(4.2,5.2,a));i.style.opacity=l.toFixed(3);let h=ye(c+.8,c+1.8,a)*(1-ye(o-1.6,o-.6,a));r.style.opacity=h.toFixed(3)}}}var Or={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5.5" width="4" height="13" rx="1" fill="currentColor"/><rect x="13.5" y="5.5" width="4" height="13" rx="1" fill="currentColor"/></svg>',blur:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5 12 5l8 7.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 11v7.5h10V11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',soundOff:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9.5h3.5L13 5.5v13l-4.5-4H5z" fill="currentColor"/><path d="M16.5 9 20 12.5M20 9l-3.5 3.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',soundOn:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9.5h3.5L13 5.5v13l-4.5-4H5z" fill="currentColor"/><path d="M16 9.2a4 4 0 0 1 0 5.6M18.6 6.8a7.5 7.5 0 0 1 0 10.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'},D_=`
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
  #bar .seg button { padding: 0 6px; }
  #bar button { min-width: 32px; padding: 0 4px; }
  #bar .tl { margin: 0 6px; min-width: 50px; }
  .follow-chip { max-width: calc(100% - 24px); }
}
`,um=s=>{s=Math.max(0,s);let e=Math.floor(s/60),t=Math.floor(s%60);return`${e}:${t.toString().padStart(2,"0")}`};function fm(s){let e=document.createElement("style");e.textContent=D_,document.head.appendChild(e);let t=document.createElement("div");t.id="bar",t.setAttribute("role","toolbar"),t.setAttribute("aria-label","\u518D\u751F\u3068\u8996\u70B9\u306E\u64CD\u4F5C"),t.innerHTML=`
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
    <button class="help" type="button" aria-label="\u30AF\u30EC\u30B8\u30C3\u30C8\u3068\u30E9\u30A4\u30BB\u30F3\u30B9" title="\u30AF\u30EC\u30B8\u30C3\u30C8\u3068\u30E9\u30A4\u30BB\u30F3\u30B9">?</button>`,document.body.appendChild(t);let n=I=>t.querySelector(I),i=n(".play"),r=n(".tl"),a=n(".fill"),o=n(".knob"),c=n(".marks"),l=n(".tip"),h=n(".time"),u=n(".blur"),f=n(".home"),d=n(".sound");s.hasSound||d.remove(),u.innerHTML=Or.blur,f.innerHTML=Or.home,r.setAttribute("aria-valuemax",s.duration.toFixed(1));let m=document.createElement("div");m.className="toast",m.setAttribute("role","status"),document.body.appendChild(m);let x=document.createElement("div");x.className="follow-chip",x.innerHTML='<span class="label"></span><button type="button" aria-label="\u8FFD\u3044\u304B\u3051\u308B\u306E\u3092\u3084\u3081\u308B">\xD7</button>',document.body.appendChild(x);for(let I of s.events){if(I.weight<2)continue;let C=I.real/s.duration*100,F=document.createElement("div");F.className="mark"+(I.weight>=3?" big":""),F.style.left=`${C}%`,c.appendChild(F);let G=document.createElement("div");G.className="mark-hit",G.style.left=`${C}%`,G.dataset.real=String(I.real),G.dataset.label=I.label,c.appendChild(G)}let g=performance.now(),p=!1,y=!1,_=()=>{g=performance.now()};for(let I of["pointermove","pointerdown","wheel","keydown","touchstart"])window.addEventListener(I,_,{passive:!0});t.addEventListener("pointerenter",()=>{p=!0}),t.addEventListener("pointerleave",()=>{p=!1}),t.addEventListener("focusin",_),i.addEventListener("click",()=>s.setPaused(!s.isPaused()));let v=I=>{let C=r.getBoundingClientRect();return Math.min(1,Math.max(0,(I-C.left)/C.width))*s.duration},T=!1;r.addEventListener("pointerdown",I=>{let C=I.target.closest(".mark-hit");if(C){let F=Number(C.dataset.real);s.seek(s.isPaused()?F:Math.max(0,F-.9)),I.preventDefault();return}y=!0,T=s.isPaused(),s.setPaused(!0),r.setPointerCapture(I.pointerId),s.seek(v(I.clientX)),I.preventDefault()}),r.addEventListener("pointermove",I=>{if(y){s.seek(v(I.clientX));return}let C=I.target.closest(".mark-hit");C?(l.textContent=C.dataset.label??"",l.style.left=C.style.left,l.classList.add("on")):l.classList.remove("on")}),r.addEventListener("pointerleave",()=>l.classList.remove("on"));let S=()=>{y&&(y=!1,s.setPaused(T))};r.addEventListener("pointerup",S),r.addEventListener("pointercancel",S),r.addEventListener("keydown",I=>{I.key==="ArrowLeft"&&(s.seek(Math.max(0,s.getTime()-1)),I.preventDefault(),I.stopPropagation()),I.key==="ArrowRight"&&(s.seek(Math.min(s.duration,s.getTime()+1)),I.preventDefault(),I.stopPropagation())});for(let I of Array.from(t.querySelectorAll(".seg button")))I.addEventListener("click",()=>s.setMode(I.dataset.mode));u.addEventListener("click",()=>s.setBlur(!s.getBlur())),f.addEventListener("click",()=>s.resetView()),n(".help").addEventListener("click",()=>s.openHelp());let b=()=>{if(!s.hasSound)return;let I=!s.getSound();s.setSound(I),U(I?"\u52B9\u679C\u97F3\uFF1A\u30AA\u30F3":"\u52B9\u679C\u97F3\uFF1A\u30AA\u30D5",1600)};d.addEventListener("click",b),window.addEventListener("keydown",I=>{if(s.isModalOpen()||I.ctrlKey||I.metaKey||I.altKey)return;let C=I.target?.tagName;C==="INPUT"||C==="TEXTAREA"||(I.key===" "&&!I.target?.closest?.("button")?(s.setPaused(!s.isPaused()),I.preventDefault()):I.key==="ArrowLeft"?s.seek(Math.max(0,s.getTime()-2)):I.key==="ArrowRight"?s.seek(Math.min(s.duration,s.getTime()+2)):I.key==="e"||I.key==="E"?s.setMode(s.getMode()==="watch"?"explore":"watch"):(I.key==="m"||I.key==="M")&&b())});let M=0,U=(I,C=4200)=>{m.textContent=I,m.classList.add("on"),clearTimeout(M),M=window.setTimeout(()=>m.classList.remove("on"),C)},P=null;x.querySelector("button").addEventListener("click",()=>P?.());let L=null,N=null;return{poke:_,toast:U,setFollow(I,C){P=C??null,x.classList.toggle("on",!!I),x.querySelector(".label").textContent=I?`${I}\u3092\u8FFD\u3044\u304B\u3051\u4E2D`:""},update(){let I=s.getTime(),C=Math.min(1,Math.max(0,I/s.duration));a.style.width=`${C*100}%`,o.style.left=`${C*100}%`,h.textContent=`${um(I)} / ${um(s.duration)}`,r.setAttribute("aria-valuenow",I.toFixed(1));let F=s.isPaused();F!==L&&(i.innerHTML=F?Or.play:Or.pause,i.setAttribute("aria-label",F?"\u518D\u751F":"\u4E00\u6642\u505C\u6B62"),L=F);let G=s.getMode();t.classList.toggle("explore",G==="explore");for(let ee of Array.from(t.querySelectorAll(".seg button"))){let be=ee.dataset.mode===G;ee.classList.toggle("sel",be),ee.setAttribute("aria-pressed",String(be))}let R=s.getSound();s.hasSound&&R!==N&&(N=R,d.innerHTML=R?Or.soundOn:Or.soundOff,d.classList.toggle("on",R),d.setAttribute("aria-pressed",String(R)),d.setAttribute("aria-label",R?"\u97F3\uFF08BGM\u3068\u52B9\u679C\u97F3\uFF09\u3092\u6B62\u3081\u308B":"\u97F3\uFF08BGM\u3068\u52B9\u679C\u97F3\uFF09\u3092\u9CF4\u3089\u3059"),d.title=R?"\u97F3\uFF08BGM\u3068\u52B9\u679C\u97F3\uFF09\uFF1A\u30AA\u30F3\uFF08M\u30AD\u30FC\uFF09":"\u97F3\uFF08BGM\u3068\u52B9\u679C\u97F3\uFF09\uFF1A\u30AA\u30D5\uFF08M\u30AD\u30FC\uFF09"),u.classList.toggle("on",s.getBlur()),u.setAttribute("aria-pressed",String(s.getBlur()));let Z=performance.now()-g>2600,z=p||y||F||G==="explore"||t.contains(document.activeElement),q=!Z||z;t.classList.toggle("show",q),document.body.classList.toggle("idle",!q&&G==="watch")}}}function Al(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Vr(s,e,t){let n=Math.ceil(e*s.sampleRate),i=s.createBuffer(1,n,s.sampleRate),r=i.getChannelData(0),a=Al(t);for(let c=0;c<n;c++)r[c]=a()*2-1;let o=s.createBufferSource();return o.buffer=i,o}function Zn(s,e,t,n=.7){let i=s.createBiquadFilter();return i.type=e,i.frequency.value=t,i.Q.value=n,i}function ao(s,e,t,n,i){let r=s.createGain();return r.gain.setValueAtTime(0,0),r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(t,e+n),r.gain.setTargetAtTime(0,e+n,i),r}function qn(s,e,t,n,i,r,a,o){let c=s.createOscillator();c.type="sine",c.frequency.setValueAtTime(n,t),c.frequency.exponentialRampToValueAtTime(i,t+r);let l=ao(s,t,a,.002,o);c.connect(l).connect(e),c.start(t)}function L_(s,e,t){let n=Math.ceil(e*s.sampleRate),i=s.createBuffer(1,n,s.sampleRate),r=i.getChannelData(0),a=Al(t),o=1,c=0;for(let h=0;h<n;h++)h>=c&&(o=a()<.3?.6+a()*.8:.08+a()*.25,c=h+Math.round((.0015+a()*.004)*s.sampleRate)),r[h]=(a()*2-1)*o;let l=s.createBufferSource();return l.buffer=i,l}function F_(s,e){let t=s.createWaveShaper(),n=new Float32Array(1024);for(let i=0;i<1024;i++){let r=i/1023*2-1;n[i]=Math.tanh(r*e)/Math.tanh(e)}return t.curve=n,t}function gn(s,e,t,n,i,r,a,o,c,l,h=.6){let u=Vr(s,h,l),f=ao(s,t,a,o,c);u.connect(Zn(s,n,i,r)).connect(f).connect(e),u.start(t)}function Rl(s,e,t,n,i,r){n.forEach((a,o)=>{for(let c of[1,1.0035]){let l=s.createOscillator();l.type="sine",l.frequency.value=a*c;let h=ao(s,t,i[o]*.5,.002,r[o]);l.connect(h).connect(e),l.start(t)}})}function N_(s,e,t){let n=s.createGain();n.connect(e);for(let[i,r]of t){let a=s.createDelay(1);a.delayTime.value=i;let o=s.createGain();o.gain.value=r,n.connect(a).connect(Zn(s,"lowpass",2500)).connect(o).connect(e)}return n}function H_(s,e,t,n,i,r,a,o,c,l){let h=Vr(s,n,l),u=s.createGain();u.gain.value=.5;let f=s.createOscillator();f.type="square",f.frequency.value=a;let d=s.createGain();d.gain.value=.5,f.connect(d).connect(u.gain);let m=ao(s,t,o,.003,c);h.connect(Zn(s,"bandpass",i,r)).connect(u).connect(m).connect(e),h.start(0),f.start(0)}function B_(s,e,t){let n=Vr(s,.5,t),i=s.createGain();i.gain.setValueAtTime(0,0),i.gain.setValueAtTime(0,.05),i.gain.linearRampToValueAtTime(.3,.08),i.gain.linearRampToValueAtTime(0,.4),n.connect(Zn(s,"highpass",2e3)).connect(Zn(s,"bandpass",4500,.8)).connect(i).connect(e),n.start(0)}function k_(s,e,t={pitch:1,len:1}){gn(s,e,0,"bandpass",2600,.8,.9,5e-4,.008,18,.15),gn(s,e,0,"highpass",4500,.7,.35,5e-4,.004,32,.1);let n=s.createGain();n.gain.value=.9,n.connect(F_(s,3.2)).connect(Zn(s,"lowpass",1800)).connect(e),qn(s,n,0,130,46,.32,1,.2),qn(s,e,0,62,34,.5,.7,.35),gn(s,e,0,"lowpass",600,.7,.7,.001,.06,33,.5),Rl(s,e,.004,[196,311,452,698,1046,1520,2210].map(i=>i*t.pitch),[.55,.6,.5,.38,.28,.18,.1],[.9,.75,.6,.45,.32,.22,.15].map(i=>i*t.len)),qn(s,e,.004,148*t.pitch,136*t.pitch,.6,.35,.5*t.len),H_(s,e,.01,1.2,360,1.4,22,.55,.28,19),pm(s,e,.03,104,30,.35,.6),B_(s,e,20)}function O_(s,e){gn(s,e,0,"bandpass",3e3,1,.5,.001,.006,15,.1),Rl(s,e,0,[523,1207,1958,2733,3540],[.5,.35,.25,.16,.1],[.38,.28,.2,.15,.1]),qn(s,e,0,95,70,.1,.35,.05)}function V_(s,e,t,n,i=1){Rl(s,e,t,[945,1510,2040],[n,n*.5,n*.28],[.055*i,.036*i,.024*i])}function z_(s,e,t,n,i){gn(s,e,t,"highpass",3800,.7,n,3e-4,.0022,i,.04),gn(s,e,t,"bandpass",2100,1.1,n*.8,4e-4,.0035,i+1,.05)}function pm(s,e,t,n,i,r,a){let o=s.createOscillator();o.type="triangle",o.frequency.value=n;let c=s.createOscillator();c.frequency.value=8;let l=s.createGain();l.gain.setValueAtTime(i,t),l.gain.setTargetAtTime(0,t,a),c.connect(l).connect(o.frequency);let h=ao(s,t,r,.004,a);o.connect(Zn(s,"lowpass",900)).connect(h).connect(e),o.start(t),c.start(t)}function G_(s,e,t,n,i,r,a,o){let c=Al(a);for(let l=0;l<n;l++){let h=Vr(s,t,a*31+l),u=s.createGain();u.gain.setValueAtTime(0,0);for(let g=0;g<t;g+=.12+c()*.25){let p=o?o(g):1;u.gain.linearRampToValueAtTime(r*p*(.25+c()*.75),g)}let f=s.createStereoPanner();f.pan.value=c()*1.6-.8;let d=.85+c()*.35,m=h,x=s.createGain();x.gain.value=1;for(let g of i){let p=Zn(s,"bandpass",g*d,5);m.connect(p).connect(x)}m=x,m.connect(u).connect(f).connect(e),h.start(0)}}async function On(s,e,t){let n=new OfflineAudioContext(e,Math.ceil(s*44100),44100),i=n.createGain();return i.connect(n.destination),t(n,i),n.startRendering()}async function mm(){let s=[["bounce",On(.3,1,(t,n)=>{qn(t,n,0,170,85,.07,.9,.045),qn(t,n,0,560,520,.05,.22,.03),gn(t,n,0,"bandpass",2500,1.2,.35,.001,.005,11,.1)})],["scuff",On(.24,1,(t,n)=>{let i=L_(t,.24,12),r=Zn(t,"bandpass",800,.8);r.frequency.setValueAtTime(850,0),r.frequency.linearRampToValueAtTime(520,.17);let a=t.createGain();a.gain.setValueAtTime(0,0),a.gain.linearRampToValueAtTime(.7,.012),a.gain.linearRampToValueAtTime(.45,.085),a.gain.linearRampToValueAtTime(0,.18),i.connect(r).connect(Zn(t,"lowpass",2200)).connect(a).connect(n),i.start(0),qn(t,n,0,120,75,.04,.3,.02)})],["step",On(.12,1,(t,n)=>{gn(t,n,0,"bandpass",900,.8,.4,.002,.014,13,.12),qn(t,n,0,110,70,.04,.25,.02)})],["catch",On(.2,1,(t,n)=>{gn(t,n,0,"bandpass",1800,.9,.7,.001,.013,14,.2),qn(t,n,0,140,90,.05,.4,.02)})],["rim",On(1.6,1,(t,n)=>{O_(t,n),z_(t,n,0,.3,54),V_(t,n,5e-4,.35)})],["swish",On(.5,1,(t,n)=>{let i=Vr(t,.5,16),r=Zn(t,"bandpass",3500,.7);r.frequency.setValueAtTime(3200,0),r.frequency.linearRampToValueAtTime(6e3,.25);let a=t.createGain();a.gain.setValueAtTime(0,0),a.gain.linearRampToValueAtTime(.55,.025),a.gain.linearRampToValueAtTime(.32,.12),a.gain.linearRampToValueAtTime(0,.42),i.connect(Zn(t,"highpass",1800)).connect(r).connect(a).connect(n),i.start(0),gn(t,n,.01,"bandpass",5e3,1.5,.25,.001,.01,17,.1)})],["slam",On(3.2,1,(t,n)=>{let i=N_(t,n,[[.11,.2]]);k_(t,i,{pitch:.9,len:1.1}),gn(t,i,0,"bandpass",1300,.8,.7,5e-4,.05,46,.3),qn(t,i,0,260,120,.08,.7,.09),qn(t,i,.002,95,50,.25,.8,.25)})],["boing",On(1.4,1,(t,n)=>{pm(t,n,0,140,45,.45,.38),Rl(t,n,0,[480,1150],[.18,.1],[.25,.18])})],["whoosh",On(.8,1,(t,n)=>{let i=Vr(t,.8,21),r=Zn(t,"bandpass",250,1.2);r.frequency.setValueAtTime(250,0),r.frequency.exponentialRampToValueAtTime(1400,.6);let a=t.createGain();a.gain.setValueAtTime(0,0),a.gain.linearRampToValueAtTime(.55,.5),a.gain.linearRampToValueAtTime(0,.68),i.connect(r).connect(a).connect(n),i.start(0)})],["thud",On(.4,1,(t,n)=>{qn(t,n,0,85,45,.15,.9,.08),gn(t,n,0,"lowpass",300,.7,.35,.002,.03,22,.2)})],["clap",On(.25,1,(t,n)=>{for(let[i,r]of[[0,.6],[.004,.9],[.009,.5]])gn(t,n,i,"bandpass",1400,1.1,r,5e-4,.012,23+i*1e3,.15);gn(t,n,.01,"lowpass",2e3,.7,.15,.002,.05,24,.25)})],["flip",On(.3,1,(t,n)=>{gn(t,n,0,"bandpass",2500,1,.3,.001,.006,25,.08),gn(t,n,.09,"lowpass",1800,.7,.55,.001,.015,26,.15),qn(t,n,.09,180,120,.04,.4,.02)})],["flap",On(1.8,2,(t,n)=>{let i=Al(27);for(let r=0;r<5;r++){let a=r*.07+i()*.05,o=t.createStereoPanner();o.pan.value=i()*1.4-.7,o.connect(n);let c=9+Math.floor(i()*5);for(let l=0;l<c;l++){let h=a+l*(.085+i()*.02),u=.4*(1-l/c)*(.7+i()*.3);gn(t,o,h,"bandpass",650+i()*300,.8,u,.004,.014,100+r*20+l,.08)}}})],["ooh",On(1.8,2,(t,n)=>{G_(t,n,1.8,10,[480,860],.45,28,i=>Math.min(1,i/.35)*Math.max(0,1-(i-.5)/1.2))})]],e=new Map;for(let[t,n]of s)e.set(t,W_(await n,!1));return e}function W_(s,e){let t=0,n=0,i=0;for(let o=0;o<s.numberOfChannels;o++){let c=s.getChannelData(o);for(let l=0;l<c.length;l++){let h=Math.abs(c[l]);h>t&&(t=h),n+=c[l]*c[l],i++}}let r=Math.sqrt(n/Math.max(1,i)),a=e?Math.min(r>1e-6?.12/r:1,t>1e-6?.95/t:1):t>1e-6?.9/t:1;for(let o=0;o<s.numberOfChannels;o++){let c=s.getChannelData(o);for(let l=0;l<c.length;l++)c[l]=Math.max(-1,Math.min(1,c[l]*a))}return s}function Cd(s){let e=0,t=0,n=0;for(let i=0;i<s.numberOfChannels;i++){let r=s.getChannelData(i);for(let a=0;a<r.length;a++){let o=Math.abs(r[a]);o>e&&(e=o),t+=r[a]*r[a],n++}}return{sec:+s.duration.toFixed(2),peak:+e.toFixed(3),rms:+Math.sqrt(t/n).toFixed(4),loud:+X_(s).toFixed(1)}}function X_(s){let e=s.getChannelData(0),t=new Float32Array(e.length),n=[{b:[1.53512485958697,-2.69169618940638,1.19839281085285],a:[-1.69065929318241,.73248077421585]},{b:[1,-2,1],a:[-1.99004745483398,.99007225036621]}];t.set(e);for(let{b:o,a:c}of n){let l=0,h=0,u=0,f=0;for(let d=0;d<t.length;d++){let m=t[d],x=o[0]*m+o[1]*l+o[2]*h-c[0]*u-c[1]*f;h=l,l=m,f=u,u=x,t[d]=x}}let i=Math.round(.05*s.sampleRate),r=Math.round(.005*s.sampleRate),a=1e-12;for(let o=0;o+i<=t.length;o+=r){let c=0;for(let l=o;l<o+i;l++)c+=t[l]*t[l];a=Math.max(a,c/i)}return-.691+10*Math.log10(a)}var Id={bounce:.55,scuff:.2,step:.16,catch:.4,rim:.85,swish:.5,slam:1.15,boing:.45,whoosh:.35,thud:.6,clap:.6,flip:.45,flap:.4,ooh:.45},gm=.15;function xm(s){let e=s.createConvolver(),t=Math.floor(s.sampleRate*1.4),n=s.createBuffer(2,t,s.sampleRate);for(let i=0;i<2;i++){let r=n.getChannelData(i);for(let a=0;a<t;a++)r[a]=(Math.random()*2-1)*Math.exp(-a/(s.sampleRate*.28))*(a<200?a/200:1)}return e.buffer=n,e}function $_(s){let e=s.numberOfChannels,t=s.length,n=s.sampleRate,i=new DataView(new ArrayBuffer(44+t*e*2)),r=(c,l)=>{for(let h=0;h<l.length;h++)i.setUint8(c+h,l.charCodeAt(h))};r(0,"RIFF"),i.setUint32(4,36+t*e*2,!0),r(8,"WAVE"),r(12,"fmt "),i.setUint32(16,16,!0),i.setUint16(20,1,!0),i.setUint16(22,e,!0),i.setUint32(24,n,!0),i.setUint32(28,n*e*2,!0),i.setUint16(32,e*2,!0),i.setUint16(34,16,!0),r(36,"data"),i.setUint32(40,t*e*2,!0);let a=Array.from({length:e},(c,l)=>s.getChannelData(l)),o=44;for(let c=0;c<t;c++)for(let l=0;l<e;l++){let h=Math.max(-1,Math.min(1,a[l][c]));i.setInt16(o,h<0?h*32768:h*32767,!0),o+=2}return new Blob([i.buffer],{type:"audio/wav"})}var Pl=class{constructor(e,t){this.events=e;this.music=t;this.events.sort((n,i)=>n.real-i.real)}events;music;ctx=null;buffers=null;master;fx;musicBus;musicDuck;verb;on=!1;running=!1;last=-1;_v=new E;anchor=null;next=0;musicBuf=null;musicDelay=0;musicSrc=null;musicStarted=!1;ready=null;get enabled(){return this.on}get eventList(){return this.events}setEnabled(e){this.on=e,e?(this.ctx||this.init(),this.ctx.resume(),this.running=!0,this.anchor=null):this.ctx&&(this.stopMusic(),this.ctx.suspend(),this.running=!1)}init(){try{let a=navigator;a.audioSession&&(a.audioSession.type="playback")}catch{}let e=new AudioContext({latencyHint:"interactive"});this.ctx=e;let t=e.createDynamicsCompressor();t.threshold.value=-3,t.knee.value=0,t.ratio.value=20,t.attack.value=.002,t.release.value=.12,t.connect(e.destination),this.master=e.createGain(),this.master.gain.value=0,this.master.connect(t);let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=3,n.attack.value=.004,n.release.value=.2,n.connect(this.master),this.fx=e.createGain(),this.fx.connect(n),this.musicBus=e.createGain(),this.musicBus.gain.value=this.music?.gain??1,this.musicDuck=e.createGain(),this.musicBus.connect(this.musicDuck).connect(this.master),this.verb=xm(e);let i=e.createGain();i.gain.value=.5,this.verb.connect(i).connect(n);let r=[mm().then(a=>{this.buffers=a})];this.music&&r.push(this.loadMusic(e,this.music).catch(a=>console.warn(a))),this.ready=Promise.all(r).then(()=>{})}async loadMusic(e,t){let n=await t.load(),i=await e.decodeAudioData(n.slice(0)),r=i.getChannelData(0),a=0;for(;a<r.length&&Math.abs(r[a])<.003;)a++;this.musicDelay=Math.max(0,Math.min(.1,a/i.sampleRate-t.firstSound)),this.musicBuf=i}update(e){let t=this.last;this.last=e.time;let n=this.ctx;if(!this.on||!n||!this.buffers||(e.playing!==this.running&&(this.running=e.playing,e.playing?n.resume():(this.stopMusic(),this.anchor=null,n.suspend())),!e.playing))return;let i=n.currentTime;this.master.gain.setTargetAtTime(.85*(1-e.fade),i,.05);let r=n.outputLatency||n.baseLatency||0,a=i-r-e.time,o=t<0||e.time<t-1e-6||e.time-t>.3;if(this.anchor===null||o||Math.abs(this.anchor-a)>.05){this.anchor=a,this.stopMusic(),this.musicStarted=!1,this.scheduleDuck(i);let l=this.events,h=0,u=l.length;for(;h<u;){let f=h+u>>1;l[f].real<=e.time?h=f+1:u=f}this.next=h}let c=this.events;for(;this.next<c.length&&c[this.next].real<=e.time+gm;){let l=c[this.next++];this.play(l,e.camera,Math.max(i,this.anchor+l.real))}this.updateMusic(i)}updateMusic(e){let t=this.music,n=this.musicBuf,i=this.ctx;if(!t||!n||!i||this.musicStarted||this.anchor===null)return;let r=this.anchor+t.startReal,a=e-r;if(a<-gm||(this.musicStarted=!0,a>n.duration-this.musicDelay-.05))return;let o=i.createBufferSource();o.buffer=n,o.connect(this.musicBus),a<0?o.start(r,this.musicDelay):o.start(e,a+this.musicDelay),this.musicSrc=o}scheduleDuck(e){let t=this.musicDuck.gain,n=this.music?.duck;if(t.cancelScheduledValues(0),t.setValueAtTime(1,e),!n||this.anchor===null)return;let i=this.anchor+n.from,r=this.anchor+n.to;i<e||(t.setValueAtTime(1,i),t.linearRampToValueAtTime(n.level,i+.015),t.setValueAtTime(n.level,r-.01),t.linearRampToValueAtTime(1,r))}stopMusic(){if(this.musicSrc){try{this.musicSrc.stop()}catch{}this.musicSrc.disconnect(),this.musicSrc=null}}play(e,t,n){this.ctx&&this.playOn(this.ctx,this.fx,this.verb,e,t,n)}playOn(e,t,n,i,r,a){let o=this.buffers?.get(i.name);if(!o)return;let c=Id[i.name]*i.gain,l=0;if(i.pos&&r){let d=r.position.distanceTo(i.pos);c*=Math.min(1.35,Math.max(.5,7/Math.max(.1,d))),this._v.copy(i.pos).project(r),l=Math.max(-.85,Math.min(.85,this._v.x*.8)),this._v.z>1&&(l=0)}let h=e.createBufferSource();h.buffer=o,h.playbackRate.value=i.rate;let u=e.createGain();u.gain.value=c;let f=e.createStereoPanner();if(f.pan.value=l,h.connect(u).connect(f).connect(t),i.wet>0){let d=e.createGain();d.gain.value=i.wet,f.connect(d).connect(n)}h.start(a??e.currentTime)}async renderClip(e,t,n,i){this.ctx||this.init(),await this.ready;let r=48e3,a=new OfflineAudioContext(2,Math.ceil(t*r),r),o=a.createDynamicsCompressor();o.threshold.value=-3,o.knee.value=0,o.ratio.value=20,o.attack.value=.002,o.release.value=.12,o.connect(a.destination);let c=a.createGain();c.gain.setValueAtTime(0,0),c.gain.linearRampToValueAtTime(.85,.5),c.gain.setValueAtTime(.85,Math.max(.5,t-.9)),c.gain.linearRampToValueAtTime(0,t),c.connect(o);let l=a.createDynamicsCompressor();l.threshold.value=-14,l.ratio.value=3,l.attack.value=.004,l.release.value=.2,l.connect(c);let h=a.createGain();h.connect(l);let u=xm(a),f=a.createGain();f.gain.value=.5,u.connect(f).connect(l);let d=a.createGain();d.gain.value=this.music?.gain??1;let m=a.createGain();d.connect(m).connect(c);let x=this.music,g=this.musicBuf,p=x?.duck;for(let y of e){let _=y.v0+(y.r1-y.r0);for(let b of this.events)b.real<y.r0||b.real>=y.r1||this.playOn(a,h,u,b,n(b.real),y.v0+(b.real-y.r0));if(!x||!g)continue;let v=y.r0-x.startReal+this.musicDelay;if(v<0||v>g.duration)continue;let T=a.createBufferSource();T.buffer=g;let S=a.createGain();if(S.gain.setValueAtTime(0,y.v0),S.gain.linearRampToValueAtTime(1,y.v0+.01),S.gain.setValueAtTime(1,Math.max(y.v0+.01,_-.03)),S.gain.linearRampToValueAtTime(0,_),T.connect(S).connect(d),T.start(y.v0,v),T.stop(_+.01),p&&p.to>y.r0&&p.from<y.r1){let b=y.v0+Math.max(0,p.from-y.r0),M=y.v0+(Math.min(p.to,y.r1)-y.r0);p.from>=y.r0?(m.gain.setValueAtTime(1,b),m.gain.linearRampToValueAtTime(p.level,b+.015)):m.gain.setValueAtTime(p.level,b),p.to<=y.r1&&(m.gain.setValueAtTime(p.level,Math.max(b,M-.01)),m.gain.linearRampToValueAtTime(1,M))}}if(i){let y=Math.max(0,i.end-i.len),_=i.end,v=a.createGain();v.gain.setValueAtTime(1e-4,y),v.gain.exponentialRampToValueAtTime(.5,_-.015),v.gain.linearRampToValueAtTime(0,_+.005),v.connect(c);let T=Math.ceil((_-y+.1)*r),S=a.createBuffer(2,T,r);for(let L=0;L<2;L++){let N=S.getChannelData(L);for(let I=0;I<T;I++)N[I]=Math.random()*2-1}let b=a.createBufferSource();b.buffer=S;let M=a.createBiquadFilter();M.type="highpass",M.frequency.setValueAtTime(1200,y),M.frequency.exponentialRampToValueAtTime(4500,_);let U=a.createBiquadFilter();U.type="lowpass",U.frequency.setValueAtTime(3500,y),U.frequency.exponentialRampToValueAtTime(14e3,_);let P=a.createGain();P.gain.value=.55,b.connect(M).connect(U).connect(P).connect(v),b.start(y);for(let[L,N]of[[3170,.05],[4290,.045],[5260,.04],[6910,.03],[8130,.025]]){let I=a.createOscillator();I.frequency.value=L;let C=a.createOscillator();C.frequency.value=5+L%7;let F=a.createGain();F.gain.value=L*.004,C.connect(F).connect(I.frequency);let G=a.createGain();G.gain.value=N,I.connect(G).connect(v),I.start(y),C.start(y),I.stop(_+.02),C.stop(_+.02)}}return $_(await a.startRendering())}stats(){let e={};return this.buffers?.forEach((t,n)=>{let i=Cd(t);e[n]={...i,vol:Id[n],heard:+(i.loud+20*Math.log10(Id[n])).toFixed(1)}}),this.musicBuf&&(e.bgm={...Cd(this.musicBuf),delay:+this.musicDelay.toFixed(4)}),e}};var Y_=["ace","big","wing","d1","d2","d3"],bm=(s,e=0)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function ym(s,e,t){let n=s.marks,i=[],r=(l,h,u,f,d=.04)=>{if(l<t||l>s.storyEnd)return;let m=l-t,x=e.speed(m),g=(1-.22*(1-Math.min(1,x)))*(1+(bm(l,u)*2-1)*d);i.push({real:e.realAt(m),name:h,gain:u,rate:g,wet:.04+.28*(1-Math.min(1,x)),pos:f})},a=(l,h,u)=>new E(l,h,u);for(let l of s.ball.floorContacts())r(l.t,"bounce",Math.min(1,Math.max(.2,l.v/5.5)),a(l.x,.1,l.z));for(let l of s.ball.catches())r(l,"catch",.9,s.ball.positionAt(l,new E));for(let l of Y_){let h=s.cast.byName.get(l);if(!h)continue;let u=h.actor,f=-9,d=-9;for(let m of u.footfalls(t,s.storyEnd)){let x=u.path.eval(m.t-.05,[0,0,0,0]),g=u.path.eval(m.t+.05,[0,0,0,0]),p=Math.hypot(g[2]+x[2],g[3]+x[3])/2,y=Math.hypot(g[2]-x[2],g[3]-x[3])/.1,_=a(m.x,.05,m.z);if(m.fromAir){m.t-d>.12&&!(l==="ace"&&Math.abs(m.t-n.land)<.15)&&r(m.t,"thud",.55,_),d=m.t;continue}p>.7&&r(m.t,"step",Math.min(.7,Math.max(.18,p/5)),_,.08),y>7&&p>.5&&m.t-f>.35&&bm(m.t,m.k+7)<.8&&(r(m.t,"scuff",Math.min(1,Math.max(.35,(y-7)/8)),_,.1),f=m.t)}}let o=(l,h)=>s.cast.byName.get(l).actor.centerAt(h),c=a(0,3.05,.15);return r(n.rimHit,"rim",1,c),r(n.rimHit+.12,"ooh",.4,void 0,0),r(n.fall,"ooh",.75,void 0,0),r(n.fall+.5,"thud",.65,o("d1",n.fall+.5)),r(n.slam-.14,"whoosh",.9,o("ace",n.slam-.14),0),r(n.slam,"slam",1,c,0),r(n.slam+.05,"flap",.8,a(-11,2.6,3),0),r(n.release,"boing",.9,c,0),r(n.land,"thud",1,o("ace",n.land)),r(n.flip,"flip",1,a(-9,1.1,6.9)),r(n.bump+.08,"thud",.7,o("ace",n.bump)),r(n.five,"clap",1,o("ace",n.five)),i}var _m="./bgm.mp3";var Ji={src:_m,bpm:115,hitBar:11,firstSound:.0067,gain:1.05,duck:.3},vm=s=>s-(Ji.hitBar-1)*240/Ji.bpm,Ud=/\.mp3$/i.test(Ji.src),oo=null;function Dd(){return oo||(oo=Ud?fetch(Ji.src).then(s=>{if(!s.ok)throw new Error(`BGM\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\uFF08${s.status}\uFF09`);return s.arrayBuffer()}):Promise.resolve().then(()=>{let s=atob(Ji.src),e=new Uint8Array(s.length);for(let t=0;t<s.length;t++)e[t]=s.charCodeAt(t);return e.buffer}),oo.catch(()=>{oo=null})),oo}var Cl=class{constructor(e){this.flyAt=e;let t=new rt({color:9080729,roughness:.8}),n=new rt({color:5988203,roughness:.8}),i=new rt({color:6258552,roughness:.5,metalness:.2}),r=new rt({color:3814192,roughness:.6}),a=new rt({color:13129290,roughness:.6}),o=[[-8.7,1.2,.6,.6,1],[-8.45,1.75,-.9,1.3,2],[-8.9,2.3,2.2,2,3],[-8.3,2.9,1.2,2.7,4]];for(let[c,l,h,u,f]of o){let d=new gt,m=new Be(new It(.1,12,8),t);m.scale.set(.8,.75,1.45),m.position.y=.13,d.add(m);let x=new Be(new Ut(.1,.02,.14),n);x.position.set(0,.13,-.17),x.rotation.x=-.25,d.add(x);let g=new gt;g.position.set(0,.2,.1);let p=new Be(new It(.055,10,8),i);p.position.set(0,-.02,0),g.add(p);let y=new Be(new It(.045,10,8),t);y.position.set(0,.04,.03),g.add(y);let _=new Be(new ga(.012,.04,6),r);_.rotation.x=Math.PI/2,_.position.set(0,.035,.085),g.add(_),d.add(g);let v=b=>{let M=new gt;M.position.set(b*.06,.17,.02);let U=new Be(new Ut(.2,.015,.13),n);return U.position.set(b*.1,0,-.02),M.add(U),d.add(M),M},T=v(1),S=v(-1);for(let b of[-1,1]){let M=new Be(new jt(.006,.006,.08,4),a);M.position.set(b*.03,.04,.01),d.add(M)}d.traverse(b=>{b.isMesh&&(b.castShadow=!0)}),this.group.add(d),this.birds.push({root:d,head:g,wingL:T,wingR:S,ground:new E(c,.025,l),perch:new E(-11,2.47,u),yaw0:h,phase:sd(f)*10,fly:e+sd(f+7)*.25})}}flyAt;group=new gt;birds=[];p=new E;q=new E;update(e){for(let t of this.birds){let n=Ge((e-t.fly)/1.35,0,1);if(n<=0){let y=Math.max(0,Math.sin(e*5.5+t.phase))**6,_=Math.sin(e*.7+t.phase)*.6;t.root.position.copy(t.ground),t.root.position.x+=Math.sin(e*.45+t.phase)*.08,t.root.position.z+=Math.cos(e*.38+t.phase)*.06,t.root.rotation.set(y*.25,t.yaw0+_,0),t.head.position.set(0,.2-y*.09,.1+y*.05),t.head.rotation.set(y*.9,0,0),t.wingL.rotation.set(0,1.45,-.15),t.wingR.rotation.set(0,-1.45,.15);continue}let i=ye(0,1,n),r=this.p,a=this.q,o=t.ground.clone().add(new E(.3,1.6,0)),c=t.perch.clone().add(new E(.9,.9,0)),l=(y,_)=>{let v=1-y;return _.set(0,0,0).addScaledVector(t.ground,v*v*v).addScaledVector(o,3*v*v*y).addScaledVector(c,3*v*y*y).addScaledVector(t.perch,y*y*y)};l(i,r),l(Math.min(1,i+.02),a),t.root.position.copy(r);let h=a.x-r.x,u=a.z-r.z,f=a.y-r.y,d=n<1,m=d&&Math.hypot(h,u)>1e-4?Math.atan2(h,u):Math.PI/2+Math.sin(e*.8+t.phase)*.3,x=d?-Math.atan2(f,Math.hypot(h,u)+1e-4)*.6:0;t.root.rotation.set(x,m,0);let g=d?Math.sin(e*34+t.phase)*Ie(1,.5,n):0,p=ye(0,.06,n)*(1-ye(.9,1,n));t.wingL.rotation.set(0,1.45*(1-p),g*.9*p+.2*p-.15*(1-p)),t.wingR.rotation.set(0,-1.45*(1-p),-g*.9*p-.2*p+.15*(1-p)),t.head.position.set(0,.2,.1),t.head.rotation.set(0,d?0:Math.sin(e*1.3+t.phase)*.5,0)}}};var J_={ace:"#7\u30A8\u30FC\u30B9\uFF08SUN\uFF09",big:"#23\u30D3\u30C3\u30B0\uFF08SUN\uFF09",wing:"#11\u30A6\u30A4\u30F3\u30B0\uFF08SUN\uFF09",d1:"#3\uFF08WAVE\uFF09",d2:"#34\uFF08WAVE\uFF09",d3:"#9\uFF08WAVE\uFF09",crowd4:"\u5F97\u70B9\u4FC2\u306E\u5B50\u3069\u3082"},Sm=()=>new Promise(s=>requestAnimationFrame(()=>setTimeout(s,0))),Ld=[],Fd="\u30D5\u30A1\u30A4\u30EB\u306E\u8AAD\u307F\u8FBC\u307F",Mm=0;async function zr(s,e,t=s,n=0){let i=performance.now();Ld.push([Fd,Math.round(i-Mm)]),Fd=e,Mm=i;let r=document.getElementById("ld-fill");r&&(r.style.animation="none",r.style.transition="none",r.style.transform=`scaleX(${s})`,r.offsetWidth,t>s&&n>0&&(r.style.transition=`transform ${Math.round(n)}ms cubic-bezier(.15, .6, .35, 1)`,r.style.transform=`scaleX(${t})`));let a=document.getElementById("ld-step");a&&(a.textContent=e),document.getElementById("loading")?.setAttribute("aria-valuenow",String(Math.round(s*100))),await Sm()}async function q_(){await Sm();let s=performance.now();await zr(.12,"\u30B3\u30FC\u30C8\u3092\u6577\u3044\u3066\u3044\u307E\u3059",.5,2900);let e=new URLSearchParams(location.search),t=matchMedia("(pointer: coarse)").matches,n=document.getElementById("c"),i=new ul(n),r=Cp();t&&r.sun.shadow.mapSize.set(2048,2048);let a=new vn(30,1,.25,260),o=Zf(),c=e.get("test")??"show";await zr(.5,"\u9078\u624B\u3092\u4E26\u3079\u3066\u3044\u307E\u3059",.53,250);let l=c==="show"?lm():null,h=l?l.cast:new Br;r.scene.add(h.group);let u=10,f=new so([{s:0,speed:1}],u),d=0,m=new wl;if(l){d=l.storyStart,f=new so(l.speed.map(X=>({s:X.s-d,speed:X.speed})),l.storyEnd-d),u=f.realEnd;let B=d-1,W=l.storyEnd+1;await zr(.53,"\u9078\u624B\u306E\u52D5\u304D\u3092\u632F\u308A\u4ED8\u3051\u3066\u3044\u307E\u3059",.59,450),h.precompute(B,W,X=>!X.startsWith("crowd")),await zr(.59,"\u30DC\u30FC\u30EB\u306E\u8ECC\u9053\u3092\u8A08\u7B97\u3057\u3066\u3044\u307E\u3059",.8,1600),l.ball.freeHook=(X,ce,se)=>{Math.hypot(X.x,X.z)<.24&&X.y<3.05+.02&&X.y>3.05-.48&&ce.multiplyScalar(1-2.5*se)},l.ball.precompute(B,W),h.precompute(B,W,X=>X.startsWith("crowd")),m.precompute(B,W,(X,ce)=>l.ball.positionAt(X,ce),(X,ce)=>{let[se,j]=l.boardShake(X);return r.hoop.setMotion(se,j,l.rimBend(X)),r.hoop.rimWorldMatrix(ce)})}else u=qp(h),h.precompute(-1,u+1);for(let B of h.members)B.model.group.traverse(W=>{W.userData.member=B.actor.name});l&&l.cast.byName.get("crowd0")?.model.attach(1,Rp());let x=l?dm():null;r.scoreBoard.setSunColors(Xs.card[0],Xs.card[1]),x?.setSunColor(Xs.color);let g=l?new Cl(l.marks.slam+.05):null;g&&r.scene.add(g.group);let p=l?new Tl(l.cam,f,d,u,f.realAt(l.marks.slam-d)):null,y=new E,_=new Be(new It(.121,32,20),new rt({map:sp(),roughness:.62}));_.castShadow=!0,_.visible=!!l,r.scene.add(_);let v=performance.now()-s,T=1,S=16/9;function b(){let B=window.visualViewport,W=Math.round(B?.width??window.innerWidth),X=Math.round(B?.height??window.innerHeight),ce=Math.sqrt((t?23e5:37e5)/Math.max(1,W*X)),se=Number(e.get("dpr"))||(t?1.75:2),j=Math.max(.6,Math.min(window.devicePixelRatio||1,se,ce)*T);i.setSize(W,X,j),S=W/Math.max(1,X),a.aspect=S,a.updateProjectionMatrix()}window.addEventListener("resize",b),window.visualViewport?.addEventListener("resize",b),b();let M=Ge(Number(e.get("t")||0),0,u),U=e.has("pause"),P=performance.now(),L=!0,N="watch",I=new hl(a,n);I.enableDamping=!0,I.dampingFactor=.085,I.minDistance=1.4,I.maxDistance=55,I.minPolarAngle=.04,I.maxPolarAngle=Math.PI*.492,I.screenSpacePanning=!1,I.zoomToCursor=!0,I.rotateSpeed=.65,I.zoomSpeed=.9,I.panSpeed=.85,I.enabled=!!p&&!e.has("free"),I.addEventListener("change",()=>{N==="watch"&&!G&&Z("explore",!0)});let C=null,F=null,G=null,R=new vn(30,1,.25,260);function Z(B,W=!1){!p||B===N||(B==="explore"?(N="explore",G=null,I.target.copy(p.target),o.fade=0,o.flash=0,x?.hide(),V.toast(t?"1\u672C\u6307\u3067\u56DE\u8EE2\u30012\u672C\u6307\u3067\u62E1\u5927\u30FB\u79FB\u52D5\u3002\u9078\u624B\u3092\u30BF\u30C3\u30D7\u3067\u8FFD\u3044\u304B\u3051\u3001\u30C0\u30D6\u30EB\u30BF\u30C3\u30D7\u3067\u305D\u306E\u5834\u6240\u3078\u3002":"\u30C9\u30E9\u30C3\u30B0\u3067\u56DE\u8EE2\u3001\u30DB\u30A4\u30FC\u30EB\u3067\u62E1\u5927\u3001\u53F3\u30C9\u30E9\u30C3\u30B0\u3067\u79FB\u52D5\u3002\u9078\u624B\u3092\u62BC\u3059\u3068\u8FFD\u3044\u304B\u3051\u3001\u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF\u3067\u305D\u306E\u5834\u6240\u3078\u5BC4\u308A\u307E\u3059\u3002",W?4200:5200)):(N="watch",z(null),F=null,G={t0:performance.now(),fromP:a.position.clone(),fromT:I.target.clone(),fromFov:a.fov}))}function z(B){C=B,V.setFollow(B?J_[B]??"\u89B3\u5BA2":null,()=>z(null))}function q(){let B=ro(30,S),W=new E(.4,.5,3.2),X=118*Math.PI/180,ce=38*Math.PI/180,se=32*B.distMul,j=new E(W.x+Math.sin(X)*Math.cos(ce)*se,W.y+Math.sin(ce)*se,W.z+Math.cos(X)*Math.cos(ce)*se);z(null),F={t0:performance.now(),dur:1100,fromT:I.target.clone(),toT:W,fromP:a.position.clone(),toP:j}}let ee=new La,be=new le,Ue=null,k=null;n.addEventListener("pointerdown",B=>{Ue={x:B.clientX,y:B.clientY,t:performance.now()}}),n.addEventListener("pointerup",B=>{if(!Ue||N!=="explore")return;let W=Math.hypot(B.clientX-Ue.x,B.clientY-Ue.y),X=performance.now();if(W>7||X-Ue.t>350)return;let ce=n.getBoundingClientRect();be.set((B.clientX-ce.left)/ce.width*2-1,-((B.clientY-ce.top)/ce.height)*2+1),ee.setFromCamera(be,a);let se=k&&X-k.t<380&&Math.hypot(B.clientX-k.x,B.clientY-k.y)<30;if(k=se?null:{x:B.clientX,y:B.clientY,t:X},se){let xt=ee.intersectObjects([h.group,r.hoop.group],!0)[0]?.point??null;if(!xt){let Yt=new E;ee.ray.intersectPlane(new Pn(new E(0,1,0),0),Yt)&&(xt=Yt)}if(!xt)return;z(null);let qe=xt.clone();qe.y=Math.max(.3,qe.y);let Rt=a.position.clone().sub(I.target),Ct=Ge(Rt.length(),2.4,7),kt=qe.clone().add(Rt.setLength(Ct));F={t0:X,dur:700,fromT:I.target.clone(),toT:qe,fromP:a.position.clone(),toP:kt};return}let Fe=ee.intersectObject(h.group,!0)[0]?.object??null;for(;Fe&&!Fe.userData.member;)Fe=Fe.parent;let Je=Fe?.userData.member;Je&&z(C===Je?null:Je)});let te=new E;function de(B){if(F){let se=Ge((performance.now()-F.t0)/F.dur,0,1),j=se*se*(3-2*se);I.target.lerpVectors(F.fromT,F.toT,j),a.position.lerpVectors(F.fromP,F.toP,j),se>=1&&(F=null)}if(C){let se=h.byName.get(C);se&&(te.copy(se.pose.waist),te.y+=.3*se.actor.scale,te.sub(I.target).multiplyScalar(Math.min(1,B/90)),I.target.add(te),a.position.add(te))}let W=ro(34,S).fov;Math.abs(a.fov-W)>.001&&(a.fov=W,a.updateProjectionMatrix()),I.update(),I.target.x=Ge(I.target.x,-15,15),I.target.z=Ge(I.target.z,-10,16),I.target.y=Ge(I.target.y,.2,7),a.position.y<.18&&(a.position.y=.18);let X=ro(30,S).bandMul;te.copy(I.target).project(a),o.focusY=Ge(te.y*.5+.5,.2,.8);let ce=a.position.distanceTo(I.target);o.focusHalf=(.12+.06*ye(3,25,ce))*X,o.focusSoft=.3*Math.max(X,.5),o.blur=L?1:0,o.fade=0,o.flash=0}let fe={tx:.5,ty:1,tz:3.6,az:112,el:30,dist:22,fov:30,follow:"",manual:e.has("free")};function _e(B){let W=new E(fe.tx,fe.ty,fe.tz);if(fe.follow){let se=h.byName.get(fe.follow);if(se){let j=se.actor.rootAt(B);W.set(j[0],1,j[1])}}let X=fe.az*(Math.PI/180),ce=fe.el*(Math.PI/180);a.fov!==fe.fov&&(a.fov=fe.fov,a.updateProjectionMatrix()),a.position.set(W.x+Math.sin(X)*Math.cos(ce)*fe.dist,W.y+Math.sin(ce)*fe.dist,W.z+Math.cos(X)*Math.cos(ce)*fe.dist),a.lookAt(W)}let He=B=>f.storyAt(B)+d,St=performance.now(),Re=l?((B,W)=>new Pl(ym(l,f,d),{load:Dd,startReal:vm(W),firstSound:Ji.firstSound,gain:Ji.gain,duck:{from:B,to:W,level:Ji.duck}}))(f.realAt(l.marks.slam-d),f.realAt(l.marks.resume-d)):null;Re&&Ud&&Dd().catch(()=>{});function Ze(B){let W=He(B);if(r.update(B),h.update(W),l){l.ball.positionAt(W,_.position),l.ball.quaternionAt(W,_.quaternion);let[X,ce]=l.boardShake(W);r.hoop.setMotion(X,ce,l.rimBend(W)),r.scoreBoard.setFlip(l.scoreFlip(W)),g?.update(W),m.sample(W,r.hoop.nodes),r.hoop.updateNet()}return W}function je(B){let W=Ze(B),X=performance.now(),ce=X-St;if(St=X,!p||fe.manual)_e(W),o.fade=0,o.flash=0;else if(N==="explore")de(ce);else{if(l.ball.positionAt(W,y),G){R.aspect=S,p.apply(B,R,o,y,S);let se=Ge((X-G.t0)/1300,0,1),j=se*se*(3-2*se);a.position.lerpVectors(G.fromP,R.position,j),te.lerpVectors(G.fromT,p.target,j),a.lookAt(te),a.fov=G.fromFov+(R.fov-G.fromFov)*j,a.updateProjectionMatrix(),o.fade*=j,se>=1&&(G=null)}else p.apply(B,a,o,y,S);I.target.copy(p.target),x?.update(B,u,f.realAt(l.marks.flip-d))}i.render(r.scene,a,o,B)}let ae=0,pe=0;function me(B){if(B>.1||U||(ae+=B,pe++,pe<90))return;let W=ae/pe;ae=0,pe=0,W>1/38&&T>.6&&(T=Math.max(.6,T-.15),b())}let De=0,ve=performance.now(),ke=0;function Ce(B){De++,B-ve>1e3&&(ke=De*1e3/(B-ve),De=0,ve=B)}let Ke=!1,pt=hm(()=>{Ke=U,U=!0},()=>{U=Ke,P=performance.now()},{button:!p}),Mt=l?l.events.map(B=>({real:+f.realAt(B.s-d).toFixed(2),label:B.label,weight:B.weight})):[],V=fm({duration:u,events:Mt,getTime:()=>M,isPaused:()=>U,setPaused:B=>{U=B,P=performance.now()},seek:B=>{M=Ge(B,0,u-.001)},getMode:()=>N,setMode:B=>Z(B),getBlur:()=>L,setBlur:B=>{L=B},resetView:()=>{N==="explore"&&q()},getSound:()=>!!Re?.enabled,setSound:B=>Re?.setEnabled(B),hasSound:!!Re,openHelp:()=>pt.show(),isModalOpen:()=>pt.isOpen()});if(p||document.getElementById("bar")?.remove(),Re&&e.has("sfx")){let B=[["bounce","\u30C9\u30EA\u30D6\u30EB"],["scuff","\u30B6\u30C3\uFF08\u64E6\u308C\uFF09"],["step","\u8DB3\u97F3"],["catch","\u53D7\u3051\u308B"],["rim","\u30EA\u30F3\u30B0\uFF08\u5916\u308C\uFF09"],["swish","\u30CD\u30C3\u30C8"],["whoosh","\u632F\u308A\u4E0B\u308D\u3057"],["slam","\u30C0\u30F3\u30AF"],["boing","\u30D3\u30E8\u30F3"],["thud","\u30C9\u30B9\u30F3"],["clap","\u30CF\u30A4\u30BF\u30C3\u30C1"],["flip","\u5F97\u70B9\u677F"],["flap","\u30CF\u30C8"],["ooh","\u304A\u304A\u30FC"]],W=document.createElement("div");W.style.cssText="position:fixed;left:12px;top:12px;z-index:40;display:flex;flex-wrap:wrap;gap:6px;max-width:360px;padding:10px;border-radius:12px;background:rgba(250,244,232,.9);font:13px system-ui,sans-serif";for(let[X,ce]of B){let se=document.createElement("button");se.textContent=ce,se.style.cssText="padding:6px 10px;border-radius:14px;border:1px solid #c9b79c;background:#fff;cursor:pointer",se.addEventListener("click",async()=>{Re.enabled||Re.setEnabled(!0),await Re.ready,Re.play({real:0,name:X,gain:1,rate:1,wet:.15})}),W.appendChild(se)}document.body.appendChild(W)}let zt=!!p&&!!Re&&!["t","pause","record","free"].some(B=>e.has(B)),dt=()=>{p&&S<.9&&setTimeout(()=>V.toast("\u6A2A\u5411\u304D\u306B\u3059\u308B\u3068\u3001\u6A21\u578B\u3092\u5927\u304D\u304F\u898B\u3089\u308C\u307E\u3059\u3002",4e3),1600)};zt||dt();let mt=null,Te=4,Bt=1,Ye=Math.PI*2/60;function et(B){let W=Te,X=Ze(W);l.ball.positionAt(X,y),p.apply(Bt,a,o,y,S);let ce=te.copy(p.target),se=a.position.distanceTo(ce),j=Math.atan2(a.position.x-ce.x,a.position.z-ce.z),Fe=Math.asin((a.position.y-ce.y)/se),Je=j-(B-mt.t0)/1e3*Ye,ct=Math.max(Fe,.72),xt=se*1.12;a.position.set(ce.x+Math.sin(Je)*Math.cos(ct)*xt,ce.y+Math.sin(ct)*xt,ce.z+Math.cos(Je)*Math.cos(ct)*xt),a.lookAt(ce),a.updateProjectionMatrix(),a.updateMatrixWorld(),o.flash=0,o.focusY=.5,o.fade=mt.leave?Ge((B-mt.leave)/350,0,1):0,i.render(r.scene,a,o,W)}let D=!1;function w(B){if(D){P=B,requestAnimationFrame(w);return}if(mt){if(P=B,et(B),mt.leave&&B-mt.leave>=350){mt=null,M=0,U=!1,P=performance.now();let ce=document.getElementById("bar");ce&&(ce.style.visibility=""),dt()}Ce(B),requestAnimationFrame(w);return}let W=(B-P)/1e3,X=Math.min(.1,W);P=B,me(W),U||(M+=X,M>u&&(M-=u)),je(M),Re&&l&&Re.update({time:M,playing:!U,fade:o.fade,camera:a}),V.update(),Ce(B),requestAnimationFrame(w)}await zr(.8,"\u5149\u3068\u5F71\u3092\u6E96\u5099\u3057\u3066\u3044\u307E\u3059",.99,1600);try{await i.renderer.compileAsync(r.scene,a)}catch{}je(M),await zr(1,"\u3067\u304D\u3042\u304C\u308A"),Ld.push([Fd,0]);let Y=performance.now()-s;requestAnimationFrame(w);let ue=document.getElementById("loading");if(ue&&(ue.style.opacity="0",setTimeout(()=>ue.remove(),900)),zt){U=!0,M=0,mt={t0:performance.now(),leave:0},x?.hide();let B=document.getElementById("bar");B&&(B.style.visibility="hidden");let W=document.createElement("div");W.id="gate",W.setAttribute("role","dialog"),W.setAttribute("aria-label","\u59CB\u3081\u65B9\u3092\u9078\u3076"),W.innerHTML=`
      <div class="g">
        <div class="g-title">\u590F\u306E3on3</div>
        <div class="g-sub">\u30DF\u30CB\u30C1\u30E5\u30A2\u30B8\u30AA\u30E9\u30DE</div>
        <button type="button" class="g-play">\u{1F50A} \u97F3\u3092\u51FA\u3057\u3066\u898B\u308B</button>
        <button type="button" class="g-mute">\u97F3\u306A\u3057\u3067\u898B\u308B</button>
      </div>`,document.body.appendChild(W);let X=se=>{!mt||mt.leave||(se&&Re.setEnabled(!0),mt.leave=performance.now(),W.style.opacity="0",W.style.pointerEvents="none",setTimeout(()=>W.remove(),800))},ce=W.querySelector(".g-play");ce.addEventListener("click",()=>X(!0)),W.querySelector(".g-mute").addEventListener("click",()=>X(!1)),ce.focus({preventScroll:!0})}function he(B,W=4,X=1){let ce=n.width,se=n.height,j=Math.round(ce*X),Fe=Math.round(se*X),Je=Math.ceil(B.length/W),ct=document.createElement("canvas");ct.width=j*W,ct.height=Fe*Je;let xt=ct.getContext("2d");B.forEach((Rt,Ct)=>{je(Rt),xt.drawImage(n,(ce-j)/2,(se-Fe)/2,j,Fe,Ct%W*j,Math.floor(Ct/W)*Fe,j,Fe),xt.fillStyle="rgba(0,0,0,0.6)",xt.fillRect(Ct%W*j,Math.floor(Ct/W)*Fe,64,20),xt.fillStyle="#fff",xt.font="14px monospace",xt.fillText(Rt.toFixed(2),Ct%W*j+4,Math.floor(Ct/W)*Fe+15)});let qe=document.getElementById("strip");return qe||(qe=document.createElement("img"),qe.id="strip",qe.style.cssText="position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#222;z-index:50",qe.onclick=()=>qe.remove(),document.body.appendChild(qe)),qe.src=ct.toDataURL("image/jpeg",.9),`${B.length} frames`}function Me(){if(!l)return"no show";let B=h.members.filter(se=>!se.actor.name.startsWith("crowd")),W=[];for(let se=l.storyStart;se<l.storyEnd;se+=.05)for(let j=0;j<B.length;j++)for(let Fe=j+1;Fe<B.length;Fe++){let Je=B[j].actor.rootAt(se),ct=B[Fe].actor.rootAt(se),xt=Math.hypot(Je[0]-ct[0],Je[1]-ct[1]);xt<.55&&W.push(se.toFixed(2)+" "+B[j].actor.name+"-"+B[Fe].actor.name+" "+xt.toFixed(2))}let X=[];for(let se=l.storyStart;se<l.storyEnd;se+=.02){let j=l.ball.ownerAt(se);if(!j)continue;let Fe=h.byName.get(j);Fe.actor.solve(se,Fe.pose);let Je=Fe.actor.frame(se);for(let ct of[0,1]){let xt={w:0,wrist:new E,palm:new E,fingers:new E,pole:new E};if(l.ball.handTarget(j,ct,se,Je,xt)<.95)continue;let Rt=Fe.pose.wrist[ct].distanceTo(xt.wrist);Rt>.04&&X.push(se.toFixed(2)+" "+j+(ct?" R ":" L ")+Rt.toFixed(2))}}let ce=[];for(let se of B){let j=0,Fe=0,Je=!1;for(let ct=l.storyStart;ct<l.storyEnd;ct+=.02){let xt=se.actor.path.eval(ct-.03,[0,0,0,0]),qe=se.actor.path.eval(ct+.03,[0,0,0,0]),Rt=Math.hypot(qe[2]-xt[2],qe[3]-xt[3])/.06;Rt>9?(Je=!0,Rt>j&&(j=Rt,Fe=ct)):Je&&(ce.push(se.actor.name+" "+Fe.toFixed(2)+" "+j.toFixed(1)),Je=!1,j=0)}}return{close:W.slice(0,60),closeCount:W.length,gaps:X.slice(0,40),gapCount:X.length,accel:ce}}let we=()=>{let B=l.marks,W=ce=>f.realAt(ce-d),X=W(B.slam)+.035;return{start:W(B.hesi)-.6,freeze:X,hold:9,holdIn:.5,holdOut:.6,end:W(B.five)+1,slam:W(B.slam)}};function ie(B,W){let X=W.freeze-W.start;if(B<X)return{real:W.start+B,orbit:-1};if(B<X+W.hold){let ce=(B-X-W.holdIn)/(W.hold-W.holdIn-W.holdOut);return{real:W.freeze,orbit:Ge(ce,0,1)}}return{real:W.freeze+(B-X-W.hold),orbit:-1}}let re=B=>B.freeze-B.start+B.hold+(B.end-B.freeze),xe={pos:new E,target:new E,fov:30};function H(B){let W=xe.target,X=xe.pos,ce=X.distanceTo(W),se=Math.atan2(X.x-W.x,X.z-W.z),j=Math.asin((X.y-W.y)/ce),Fe=ne(B),Je=se-Fe*Math.PI*2,ct=Yt=>Math.pow(Math.max(0,-Math.cos(Yt)),2),xt=Math.max(0,(ct(Je)-ct(se))/(1-ct(se))),qe=ce+(2.1-ce)*xt,Rt=Math.sin(Math.PI*Fe)*.14*(1-xt),Ct=j+Rt-xt*(.3+j),kt=te.copy(W);return kt.y+=xt*.22,a.position.set(kt.x+Math.sin(Je)*Math.cos(Ct)*qe,kt.y+Math.sin(Ct)*qe,kt.z+Math.cos(Je)*Math.cos(Ct)*qe),a.lookAt(kt),a.fov=xe.fov+10*xt,a.updateProjectionMatrix(),a.updateMatrixWorld(),kt}let oe=[[0,0],[.45,.64],[.66,.7],[1,1]];function ne(B){let W=oe,X=W.length,ce=W.map((xt,qe)=>{if(qe===0||qe===X-1)return 0;let Rt=(W[qe][1]-W[qe-1][1])/(W[qe][0]-W[qe-1][0]),Ct=(W[qe+1][1]-W[qe][1])/(W[qe+1][0]-W[qe][0]);return Rt*Ct<=0?0:2*Rt*Ct/(Rt+Ct)}),se=0;for(;se<X-2&&B>W[se+1][0];)se++;let j=W[se+1][0]-W[se][0],Fe=Ge((B-W[se][0])/j,0,1),Je=Fe*Fe,ct=Je*Fe;return(2*ct-3*Je+1)*W[se][1]+(ct-2*Je+Fe)*j*ce[se]+(-2*ct+3*Je)*W[se+1][1]+(ct-Je)*j*ce[se+1]}function Se(B,W){let{real:X,orbit:ce}=ie(B,W);if(Ze(X),l.ball.positionAt(He(X),y),p.apply(X,a,o,y,S),ce>=0){xe.pos.copy(a.position),xe.target.copy(p.target),xe.fov=a.fov;let Je=H(ce);ge.copy(Je).project(a),o.focusY=Ge(ge.y*.5+.5,.3,.7)}let se=W.freeze-W.start,j=B<se?W.start+B-W.slam:W.freeze-W.slam+(B-se);o.flash=j>0?.24*Math.exp(-j*9):0;let Fe=re(W);o.fade=Math.max(1-ye(0,.5,B),ye(Fe-.9,Fe,B)),i.render(r.scene,a,o,X)}let ge=new E;async function Ee(B={}){if(!l||!p)throw new Error("\u9451\u8CDE\u7528\u306E\u53F0\u672C\u304C\u3042\u308A\u307E\u305B\u3093");let W=B.fps??60,X=B.width??1920,ce=B.height??1080,se=B.server??"http://127.0.0.1:5180",j=we(),Fe=re(j);D=!0;let Je=S;S=X/ce,a.aspect=S,a.updateProjectionMatrix(),i.setSize(X,ce,1);try{if(B.test){let qe=document.createElement("canvas"),Rt=Math.round(X/2),Ct=Math.round(ce/2),kt=2;qe.width=Rt*kt,qe.height=Ct*Math.ceil(B.test.length/kt);let Yt=qe.getContext("2d");B.test.forEach((_s,Vn)=>{Se(_s,j),Yt.drawImage(n,Vn%kt*Rt,Math.floor(Vn/kt)*Ct,Rt,Ct),Yt.fillStyle="rgba(0,0,0,0.6)",Yt.fillRect(Vn%kt*Rt,Math.floor(Vn/kt)*Ct,70,22),Yt.fillStyle="#fff",Yt.font="15px monospace",Yt.fillText(_s.toFixed(2),Vn%kt*Rt+5,Math.floor(Vn/kt)*Ct+16)});let jn=document.getElementById("strip");jn||(jn=document.createElement("img"),jn.id="strip",jn.style.cssText="position:fixed;left:0;top:0;width:100vw;z-index:99;background:#000",document.body.appendChild(jn)),jn.src=qe.toDataURL("image/jpeg",.85);let co=await new Promise(_s=>qe.toBlob(Vn=>_s(Vn),"image/jpeg",.9));return await fetch(`${se}/test`,{method:"POST",body:co}).catch(()=>{}),{len:Fe,plan:j}}let ct=Math.ceil(Fe*W);B.audioOnly||await fetch(`${se}/start`,{method:"POST"});for(let qe=0;!B.audioOnly&&qe<ct;qe++){Se(qe/W,j);let Rt=await new Promise(Ct=>n.toBlob(kt=>Ct(kt),"image/jpeg",B.quality??.95));await fetch(`${se}/frame/${qe}`,{method:"POST",body:Rt})}if(Re){let qe=j.freeze-j.start,Rt=[{v0:0,r0:j.start,r1:j.freeze},{v0:qe+j.hold,r0:j.freeze,r1:j.end}],Ct=jn=>(R.aspect=S,p.apply(jn,R,{...o},y,S),R),kt=qe+j.hold+(f.realAt(l.marks.resume-d)-j.freeze),Yt=await Re.renderClip(Rt,Fe,Ct,{end:kt,len:3.2});await fetch(`${se}/audio`,{method:"POST",body:Yt})}let xt=await fetch(`${se}/done?fps=${W}&name=${encodeURIComponent(B.name??"summer-3on3-intro")}`,{method:"POST"});return{len:Fe,frames:ct,file:await xt.text()}}finally{S=Je,D=!1,b()}}window.__demo={check:Me,fps:()=>ke,bootMs:()=>Math.round(v),bootPhases:()=>({phases:Ld,readyMs:Math.round(Y)}),events:()=>Mt,duration:()=>u,bench(B=30){let W=i.renderer.getContext(),X=new Uint8Array(4),ce=performance.now();for(let j=0;j<B;j++)je(j/B*u),W.readPixels(0,0,1,1,W.RGBA,W.UNSIGNED_BYTE,X);return{msPerFrame:+((performance.now()-ce)/B).toFixed(2),size:[n.width,n.height]}},seek(B){M=B},seekStory(B){M=f.realAt(B-d)},story(){return He(M)},pause(){U=!0},play(){U=!1},mode:()=>N,setMode:Z,setFollow:z,resetView:q,sfxEvents:()=>Re?.eventList.map(B=>[+B.real.toFixed(2),B.name,+B.gain.toFixed(2),+B.rate.toFixed(2)]),sfxPlay:B=>Re?.play({real:0,name:B,gain:1,rate:1,wet:.15}),sfxStats:()=>Re?.stats(),sfxEngine:Re,strip:he,recordClip:Ee,clearStrip(){document.getElementById("strip")?.remove()},post:o,cam:fe,camera:a,controls:I,world:r,cast:h,show:l,warp:f,pipeline:i,get time(){return M}}}q_();})();
