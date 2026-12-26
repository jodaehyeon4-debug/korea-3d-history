var Lh=0,Ol=1,Dh=2;var vr=1,Nh=2,Fs=3,ki=0,Ve=1,Le=2,es=0,Os=1,ns=2,Bl=3,zl=4,is=5;var ss=100,Uh=101,Fh=102,Oh=103,Bh=104,zh=200,_r=201,kh=202,Vh=203,kl=204,Bs=205,Gh=206,Hh=207,Wh=208,Xh=209,qh=210,Yh=211,Zh=212,$h=213,Jh=214,ya=0,Ma=1,Sa=2,Ii=3,ba=4,wa=5,Ta=6,Aa=7,Vl=0,Kh=1,jh=2,Ln=0,Gl=1,Hl=2,Wl=3,Xl=4,ql=5,Yl=6,Zl=7;var $l=300,Si=301,Vi=302,yr=303,Mr=304,xi=1e3,Cn=1001,Ea=1002,we=1003,$a=1004;var Jl=1005;var ue=1006,Qh=1007;var un=1008;var an=1009,Kl=1010,jl=1011,zs=1012,Ja=1013,_n=1014,Ke=1015,Fe=1016,Ka=1017,ja=1018,rs=1020,Ql=35902,tc=35899,ec=1021,nc=1022,je=1023,ti=1026,ii=1027,as=1028,Qa=1029,si=1030,to=1031;var eo=1033,Sr=33776,br=33777,wr=33778,Tr=33779,no=35840,io=35841,so=35842,ro=35843,ao=36196,oo=37492,lo=37496,co=37488,ho=37489,Ar=37490,uo=37491,fo=37808,po=37809,mo=37810,go=37811,xo=37812,vo=37813,_o=37814,yo=37815,Mo=37816,So=37817,bo=37818,wo=37819,To=37820,Ao=37821,Eo=36492,Ro=36494,Co=36495,Io=36283,Po=36284,Er=36285,Lo=36286;var rr=2300,Ra=2301,va=2302,Il=2303,Pl=2400,Ll=2401,Dl=2402;var tu=3200;var ic=0,eu=1,bi="",rn="srgb",Qi="srgb-linear",ar="linear",re="srgb";var _a=7680;var nu=519,iu=512,su=513,ru=514,Rr=515,au=516,ou=517,sc=518,rc=519,lu=35044,Dn=35048;var os="300 es",In=2e3,or=2001;function Ld(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Dd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dd.Float16Array=Float16Array);function Nd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cu(){let i=lr("canvas");return i.style.display="block",i}var rh={},Ps=null;function ac(...i){let t="THREE."+i.shift();Ps?Ps("log",t,...i):console.log(t,...i)}function hu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=hu(i);let t="THREE."+i.shift();if(Ps)Ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Nt(...i){i=hu(i);let t="THREE."+i.shift();if(Ps)Ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in rh||(rh[t]=!0,Ut(...i))}function uu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var du={[ya]:ya,[Sa]:Ta,[ba]:ba,[Ii]:wa,[Ma]:Ma,[Ta]:Sa,[Aa]:Aa,[wa]:Ii},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ah=1234567,ir=Math.PI/180,Ls=180/Math.PI;function ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function oc(i,t){return(i%t+t)%t}function Ud(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fd(i,t,e){return i!==t?(e-i)/(t-i):0}function sr(i,t,e){return(1-e)*i+e*t}function Od(i,t,e,n){return sr(i,t,1-Math.exp(-e*n))}function Bd(i,t=1){return t-Math.abs(oc(i,t*2)-t)}function zd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Gd(i,t){return i+Math.random()*(t-i)}function Hd(i){return i*(.5-Math.random())}function Wd(i){i!==void 0&&(ah=i);let t=ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xd(i){return i*ir}function qd(i){return i*Ls}function Yd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Zd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Cr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $d(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),h=r((t+n)/2),u=a((t+n)/2),d=r((t-n)/2),l=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*u,c*d,c*l,o*h);break;case"YZY":i.set(c*l,o*u,c*d,o*h);break;case"ZXZ":i.set(c*d,c*l,o*u,o*h);break;case"XZX":i.set(o*u,c*p,c*f,o*h);break;case"YXY":i.set(c*f,o*u,c*p,o*h);break;case"ZYZ":i.set(c*p,c*f,o*u,o*h);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var cc={DEG2RAD:ir,RAD2DEG:Ls,generateUUID:ks,clamp:Kt,euclideanModulo:oc,mapLinear:Ud,inverseLerp:Fd,lerp:sr,damp:Od,pingpong:Bd,smoothstep:zd,smootherstep:kd,randInt:Vd,randFloat:Gd,randFloatSpread:Hd,seededRandom:Wd,degToRad:Xd,radToDeg:qd,isPowerOfTwo:Yd,ceilPowerOfTwo:Zd,floorPowerOfTwo:Cr,setQuaternionFromProperEuler:$d,normalize:pu,denormalize:fu},$t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],u=n[s+2],d=n[s+3],l=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||c!==l||h!==f||u!==p){let m=c*l+h*f+u*p+d*v;m<0&&(l=-l,f=-f,p=-p,v=-v,m=-m);let x=1-o;if(m<.9995){let M=Math.acos(m),E=Math.sin(M);x=Math.sin(x*M)/E,o=Math.sin(o*M)/E,c=c*x+l*o,h=h*x+f*o,u=u*x+p*o,d=d*x+v*o}else{c=c*x+l*o,h=h*x+f*o,u=u*x+p*o,d=d*x+v*o;let M=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=M,h*=M,u*=M,d*=M}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a],l=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*d+c*f-h*l,t[e+1]=c*p+u*l+h*d-o*f,t[e+2]=h*p+u*f+o*l-c*d,t[e+3]=u*p-o*d-c*l-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),u=o(s/2),d=o(r/2),l=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=l*u*d+h*f*p,this._y=h*f*d-l*u*p,this._z=h*u*p+l*f*d,this._w=h*u*d-l*f*p;break;case"YXZ":this._x=l*u*d+h*f*p,this._y=h*f*d-l*u*p,this._z=h*u*p-l*f*d,this._w=h*u*d+l*f*p;break;case"ZXY":this._x=l*u*d-h*f*p,this._y=h*f*d+l*u*p,this._z=h*u*p+l*f*d,this._w=h*u*d-l*f*p;break;case"ZYX":this._x=l*u*d-h*f*p,this._y=h*f*d+l*u*p,this._z=h*u*p-l*f*d,this._w=h*u*d+l*f*p;break;case"YZX":this._x=l*u*d+h*f*p,this._y=h*f*d+l*u*p,this._z=h*u*p-l*f*d,this._w=h*u*d-l*f*p;break;case"XZY":this._x=l*u*d-h*f*p,this._y=h*f*d-l*u*p,this._z=h*u*p+l*f*d,this._w=h*u*d+l*f*p;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],u=e[6],d=e[10],l=n+o+d;if(l>0){let f=.5/Math.sqrt(l+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+s*h-r*c,this._y=s*u+a*c+r*o-n*h,this._z=r*u+a*h+n*c-s*o,this._w=a*u-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);c=Math.sin(c*h)/u,e=Math.sin(e*h)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*h+a*d-o*u,this.y=n+c*u+o*h-r*d,this.z=s+c*d+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cl.copy(this).projectOnVector(t),this.sub(cl)}reflect(t){return this.sub(cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new G,oh=new ni,Bt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],u=n[4],d=n[7],l=n[2],f=n[5],p=n[8],v=s[0],m=s[3],x=s[6],M=s[1],E=s[4],T=s[7],w=s[2],S=s[5],g=s[8];return r[0]=a*v+o*M+c*w,r[3]=a*m+o*E+c*S,r[6]=a*x+o*T+c*g,r[1]=h*v+u*M+d*w,r[4]=h*m+u*E+d*S,r[7]=h*x+u*T+d*g,r[2]=l*v+f*M+p*w,r[5]=l*m+f*E+p*S,r[8]=l*x+f*T+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],d=u*a-o*h,l=o*c-u*r,f=h*r-a*c,p=e*d+n*l+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*h-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=l*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*c-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hl.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hl.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hl=new Bt,lh=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){let i={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qi]:{primaries:t,whitePoint:n,transfer:ar,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:re,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var Qt=Jd();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,Ca=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xs===void 0&&(xs=lr("canvas")),xs.width=t.width,xs.height=t.height;let s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kd=0,Ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ul(s[a].image)):r.push(ul(s[a]))}else r=ul(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var jd=0,dl=new G,Je=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=ue,a=un,o=je,c=an,h=i.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=ks(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xi:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xi:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=$l;Je.DEFAULT_ANISOTROPY=1;var oe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],u=c[4],d=c[8],l=c[1],f=c[5],p=c[9],v=c[2],m=c[6],x=c[10];if(Math.abs(u-l)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+l)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(h+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(h+1)/2,T=(f+1)/2,w=(x+1)/2,S=(u+l)/4,g=(d+v)/4,b=(p+m)/4;return E>T&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=g/n):T>w?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=S/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(l-u)*(l-u));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-v)/M,this.z=(l-u)/M,this.w=Math.acos((h+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pe=class extends Ia{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pi=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ae=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,h,u,d,l,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,u,d,l,f,p,v,m)}set(t,e,n,s,r,a,o,c,h,u,d,l,f,p,v,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=h,x[6]=u,x[10]=d,x[14]=l,x[3]=f,x[7]=p,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),a=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let l=a*u,f=a*d,p=o*u,v=o*d;e[0]=c*u,e[4]=-c*d,e[8]=h,e[1]=f+p*h,e[5]=l-v*h,e[9]=-o*c,e[2]=v-l*h,e[6]=p+f*h,e[10]=a*c}else if(t.order==="YXZ"){let l=c*u,f=c*d,p=h*u,v=h*d;e[0]=l+v*o,e[4]=p*o-f,e[8]=a*h,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=v+l*o,e[10]=a*c}else if(t.order==="ZXY"){let l=c*u,f=c*d,p=h*u,v=h*d;e[0]=l-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=v-l*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let l=a*u,f=a*d,p=o*u,v=o*d;e[0]=c*u,e[4]=p*h-f,e[8]=l*h+v,e[1]=c*d,e[5]=v*h+l,e[9]=f*h-p,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let l=a*c,f=a*h,p=o*c,v=o*h;e[0]=c*u,e[4]=v-l*d,e[8]=p*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=f*d+p,e[10]=l-v*d}else if(t.order==="XZY"){let l=a*c,f=a*h,p=o*c,v=o*h;e[0]=c*u,e[4]=-d,e[8]=h*u,e[1]=l*d+v,e[5]=a*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*u,e[10]=v*d+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qd,t,tf)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ai.crossVectors(n,mn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ai.crossVectors(n,mn)),Ai.normalize(),Xr.crossVectors(mn,Ai),s[0]=Ai.x,s[4]=Xr.x,s[8]=mn.x,s[1]=Ai.y,s[5]=Xr.y,s[9]=mn.y,s[2]=Ai.z,s[6]=Xr.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],u=n[1],d=n[5],l=n[9],f=n[13],p=n[2],v=n[6],m=n[10],x=n[14],M=n[3],E=n[7],T=n[11],w=n[15],S=s[0],g=s[4],b=s[8],L=s[12],C=s[1],N=s[5],U=s[9],I=s[13],F=s[2],W=s[6],q=s[10],B=s[14],Z=s[3],O=s[7],Y=s[11],et=s[15];return r[0]=a*S+o*C+c*F+h*Z,r[4]=a*g+o*N+c*W+h*O,r[8]=a*b+o*U+c*q+h*Y,r[12]=a*L+o*I+c*B+h*et,r[1]=u*S+d*C+l*F+f*Z,r[5]=u*g+d*N+l*W+f*O,r[9]=u*b+d*U+l*q+f*Y,r[13]=u*L+d*I+l*B+f*et,r[2]=p*S+v*C+m*F+x*Z,r[6]=p*g+v*N+m*W+x*O,r[10]=p*b+v*U+m*q+x*Y,r[14]=p*L+v*I+m*B+x*et,r[3]=M*S+E*C+T*F+w*Z,r[7]=M*g+E*N+T*W+w*O,r[11]=M*b+E*U+T*q+w*Y,r[15]=M*L+E*I+T*B+w*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],u=t[2],d=t[6],l=t[10],f=t[14],p=t[3],v=t[7],m=t[11],x=t[15],M=c*f-h*l,E=o*f-h*d,T=o*l-c*d,w=a*f-h*u,S=a*l-c*u,g=a*d-o*u;return e*(v*M-m*E+x*T)-n*(p*M-m*w+x*S)+s*(p*E-v*w+x*g)-r*(p*T-v*S+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-n*(r*u-o*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],d=t[9],l=t[10],f=t[11],p=t[12],v=t[13],m=t[14],x=t[15],M=e*o-n*a,E=e*c-s*a,T=e*h-r*a,w=n*c-s*o,S=n*h-r*o,g=s*h-r*c,b=u*v-d*p,L=u*m-l*p,C=u*x-f*p,N=d*m-l*v,U=d*x-f*v,I=l*x-f*m,F=M*I-E*U+T*N+w*C-S*L+g*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/F;return t[0]=(o*I-c*U+h*N)*W,t[1]=(s*U-n*I-r*N)*W,t[2]=(v*g-m*S+x*w)*W,t[3]=(l*S-d*g-f*w)*W,t[4]=(c*C-a*I-h*L)*W,t[5]=(e*I-s*C+r*L)*W,t[6]=(m*T-p*g-x*E)*W,t[7]=(u*g-l*T+f*E)*W,t[8]=(a*U-o*C+h*b)*W,t[9]=(n*C-e*U-r*b)*W,t[10]=(p*S-v*T+x*M)*W,t[11]=(d*T-u*S-f*M)*W,t[12]=(o*L-a*N-c*b)*W,t[13]=(e*N-n*L+s*b)*W,t[14]=(v*E-p*w-m*M)*W,t[15]=(u*w-d*E+l*M)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,u*o+n,u*c-s*a,0,h*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,u=a+a,d=o+o,l=r*h,f=r*u,p=r*d,v=a*u,m=a*d,x=o*d,M=c*h,E=c*u,T=c*d,w=n.x,S=n.y,g=n.z;return s[0]=(1-(v+x))*w,s[1]=(f+T)*w,s[2]=(p-E)*w,s[3]=0,s[4]=(f-T)*S,s[5]=(1-(l+x))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(p+E)*g,s[9]=(m-M)*g,s[10]=(1-(l+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),c=vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let h=1/a,u=1/o,d=1/c;return Fn.elements[0]*=h,Fn.elements[1]*=h,Fn.elements[2]*=h,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=d,Fn.elements[9]*=d,Fn.elements[10]*=d,e.setFromRotationMatrix(Fn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=In,c=!1){let h=this.elements,u=2*r/(e-t),d=2*r/(n-s),l=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(c)p=r/(a-r),v=a*r/(a-r);else if(o===In)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===or)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=l,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=In,c=!1){let h=this.elements,u=2/(e-t),d=2/(n-s),l=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(c)p=1/(a-r),v=a/(a-r);else if(o===In)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===or)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=l,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vs=new G,Fn=new ae,Qd=new G(0,0,0),tf=new G(1,1,1),Ai=new G,Xr=new G,mn=new G,hh=new ae,uh=new ni,Li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],u=s[9],d=s[2],l=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(l,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(l,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(l,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ef=0,dh=new G,_s=new ni,ui=new ae,qr=new G,Qs=new G,nf=new G,sf=new ni,fh=new G(1,0,0),ph=new G(0,1,0),mh=new G(0,0,1),gh={type:"added"},rf={type:"removed"},ys={type:"childadded",child:null},fl={type:"childremoved",child:null},pl=!0,ml=!0,Vn=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Li,n=new ni,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Bt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=pl,this.matrixWorldAutoUpdate=ml,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qr.copy(t):qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Qs,qr,this.up):ui.lookAt(qr,Qs,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(ui),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),ys.child=t,this.dispatchEvent(ys),ys.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rf),fl.child=t,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,sf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let d=c[h];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),u=a(t.images),d=a(t.shapes),l=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),l.length>0&&(n.skeletons=l),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml=t}};Vn.DEFAULT_UP=new G(0,1,0);var $e=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},af={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),x=this._getHandJoint(h,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],l=u.position.distanceTo(d.position),f=.02,p=.005;h.inputState.pinching&&l>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&l<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(af)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Zi={h:0,s:0,l:0};function gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=oc(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=gl(a,r,t+1/3),this.g=gl(a,r,t),this.b=gl(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Qt.workingToColorSpace(Ye.copy(this),t),Math.round(Kt(Ye.r*255,0,255))*65536+Math.round(Kt(Ye.g*255,0,255))*256+Math.round(Kt(Ye.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Ye.copy(this),e);let n=Ye.r,s=Ye.g,r=Ye.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,u=(o+a)/2;if(o===a)c=0,h=0;else{let d=a-o;switch(h=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=rn){Qt.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,s=Ye.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(Zi),On.s===0&&(On.h=Zi.h),Zi.s===0&&(Zi.h=On.h);let n=sr(On.h,Zi.h,e),s=sr(On.s,Zi.s,e),r=sr(On.l,Zi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Xt;Xt.NAMES=mu;var Pn=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new G,di=new G,xl=new G,fi=new G,Ms=new G,Ss=new G,xh=new G,vl=new G,_l=new G,yl=new G,Ml=new oe,Sl=new oe,bl=new oe,hr=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),di.subVectors(n,e),xl.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(di),c=Bn.dot(xl),h=di.dot(di),u=di.dot(xl),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let l=1/d,f=(h*c-o*u)*l,p=(a*u-o*c)*l;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(a,fi.y),c.addScaledVector(o,fi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ml.setScalar(0),Sl.setScalar(0),bl.setScalar(0),Ml.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,n),bl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ml,r.x),a.addScaledVector(Sl,r.y),a.addScaledVector(bl,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),di.subVectors(t,e),Bn.cross(di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Bn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ms.subVectors(s,n),Ss.subVectors(r,n),vl.subVectors(t,n);let c=Ms.dot(vl),h=Ss.dot(vl);if(c<=0&&h<=0)return e.copy(n);_l.subVectors(t,s);let u=Ms.dot(_l),d=Ss.dot(_l);if(u>=0&&d<=u)return e.copy(s);let l=c*d-u*h;if(l<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(n).addScaledVector(Ms,a);yl.subVectors(t,r);let f=Ms.dot(yl),p=Ss.dot(yl);if(p>=0&&f<=p)return e.copy(r);let v=f*h-c*p;if(v<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(n).addScaledVector(Ss,o);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return xh.subVectors(r,s),o=(d-u)/(d-u+(f-p)),e.copy(s).addScaledVector(xh,o);let x=1/(m+v+l);return a=v*x,o=l*x,e.copy(n).addScaledVector(Ms,a).addScaledVector(Ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Di=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(tr),Zr.subVectors(this.max,tr),bs.subVectors(t.a,tr),ws.subVectors(t.b,tr),Ts.subVectors(t.c,tr),!wl(of,bs,ws,Ts,Zr)))return!1;Ei.subVectors(ws,bs),Ri.subVectors(Ts,ws),$i.subVectors(bs,Ts);let e=[0,-Ei.z,Ei.y,0,-Ri.z,Ri.y,0,-$i.z,$i.y,Ei.z,0,-Ei.x,Ri.z,0,-Ri.x,$i.z,0,-$i.x,-Ei.y,Ei.x,0,-Ri.y,Ri.x,0,-$i.y,$i.x,0];return wl(e,bs,ws,Ts,Zr)?($r.crossVectors(Ei,Ri),e=[$r.x,$r.y,$r.z],wl(e,bs,ws,Ts,Zr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pi=[new G,new G,new G,new G,new G,new G,new G,new G],zn=new G,Yr=new Di,bs=new G,ws=new G,Ts=new G,Ei=new G,Ri=new G,$i=new G,tr=new G,Zr=new G,$r=new G,Ji=new G,of=[1,0,0,0,1,0,0,0,1];function wl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),c=t.dot(Ji),h=e.dot(Ji),u=n.dot(Ji);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var Ie=new G,Jr=new $t,lf=0,be=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lu,this.updateRanges=[],this.gpuType=Ke,this.version=0,this._normalizationScale=t!==void 0?lc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jr.fromBufferAttribute(this,e),Jr.applyMatrix3(t),this.setXY(e,Jr.x,Jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pu(t,this.array)}};var ur=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var dr=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},cf=new Di,er=new G,Tl=new G,Gn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(Tl)),this.expandByPoint(er.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hf=0,Rn=new ae,Al=new Vn,As=new G,gn=new Di,nr=new Di,Kn=new G,Kr=new G,jr=new G,He=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ld(t)?dr:ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return Al.lookAt(t),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kr.addVectors(this.boundingBox.min,gn.min),jr.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Kr),this.boundingBox.expandByPoint(jr)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Kr.addVectors(gn.min,nr.min),jr.addVectors(gn.max,nr.max),gn.expandByPoint(Kr),gn.expandByPoint(jr)):(gn.expandByPoint(nr.min),gn.expandByPoint(nr.max))}gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Kn.fromBufferAttribute(o,h),c&&(As.fromBufferAttribute(t,h),Kn.add(As)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new G,c[L]=new G;let u=new G,d=new G,l=new G,f=new $t,p=new $t,v=new $t,m=new G,x=new G;function M(L,C,N){h[L]=h[C]=h[N]=1,u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,C),l.fromBufferAttribute(n,N),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,N),d.sub(u),l.sub(u),p.sub(f),v.sub(f);let U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(l,-p.y).multiplyScalar(U),x.copy(l).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(U),o[L].add(m),o[C].add(m),o[N].add(m),c[L].add(x),c[C].add(x),c[N].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,C=E.length;L<C;++L){let N=E[L],U=N.start,I=N.count;for(let F=U,W=Math.min(t.count,U+I);F<W;F+=3)M(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let T=new G,w=new G,S=new G,g=new G;function b(L){S.fromBufferAttribute(s,L),g.copy(S);let C=o[L];T.copy(C),T.sub(S.multiplyScalar(S.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(g.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(g,T).normalize()),w.crossVectors(g,C);let U=w.dot(c[L])<0?-1:1;a.setXYZW(L,T.x,T.y,T.z,U)}for(let L=0,C=n.count;L<C;++L)h[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,f=n.count;l<f;l++)n.setXYZ(l,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,h=new G,u=new G,d=new G;if(t)for(let l=0,f=t.count;l<f;l+=3){let p=t.getX(l+0),v=t.getX(l+1),m=t.getX(l+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,m),o.add(u),c.add(u),h.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let l=0,f=e.count;l<f;l+=3)s.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),a.fromBufferAttribute(e,l+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(l+0,u.x,u.y,u.z),n.setXYZ(l+1,u.x,u.y,u.z),n.setXYZ(l+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(o,c){let h=o.array,u=o.itemSize,d=o.normalized,l=new h.constructor(c.length*u),f=0,p=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*u;for(let x=0;x<u;x++)l[p++]=h[f++]}return new be(l,u,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let u=0,d=h.length;u<d;u++){let l=h[u],f=t(l,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let d=0,l=h.length;d<l;d++){let f=h[d];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],d=r[h];for(let l=0,f=d.length;l<f;l++)u.push(d[l].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var El=new G,uf=new G,df=new Bt,kn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=El.subVectors(n,e).cross(uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(El),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||df.getNormalMatrix(t),s=this.coplanarPoint(El).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ff=0,Ni=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Os,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=Bs,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var mi=new G,Rl=new G,Qr=new G,ta=new G,fr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rl.copy(t).add(e).multiplyScalar(.5),Qr.copy(e).sub(t).normalize(),ta.copy(this.origin).sub(Rl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qr),o=ta.dot(this.direction),c=-ta.dot(Qr),h=ta.lengthSq(),u=Math.abs(1-a*a),d,l,f,p;if(u>0)if(d=a*c-o,l=a*o-c,p=r*u,d>=0)if(l>=-p)if(l<=p){let v=1/u;d*=v,l*=v,f=d*(d+a*l+2*o)+l*(a*d+l+2*c)+h}else l=r,d=Math.max(0,-(a*l+o)),f=-d*d+l*(l+2*c)+h;else l=-r,d=Math.max(0,-(a*l+o)),f=-d*d+l*(l+2*c)+h;else l<=-p?(d=Math.max(0,-(-a*r+o)),l=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+l*(l+2*c)+h):l<=p?(d=0,l=Math.min(Math.max(-r,-c),r),f=l*(l+2*c)+h):(d=Math.max(0,-(a*r+o)),l=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+l*(l+2*c)+h);else l=a>0?-r:r,d=Math.max(0,-(a*l+o)),f=-d*d+l*(l+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Rl).addScaledVector(Qr,l),f}intersectSphere(t,e){if(t.radius<0)return null;mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,l=this.origin;return h>=0?(n=(t.min.x-l.x)*h,s=(t.max.x-l.x)*h):(n=(t.max.x-l.x)*h,s=(t.min.x-l.x)*h),u>=0?(r=(t.min.y-l.y)*u,a=(t.max.y-l.y)*u):(r=(t.max.y-l.y)*u,a=(t.min.y-l.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-l.z)*d,c=(t.max.z-l.z)*d):(o=(t.max.z-l.z)*d,c=(t.min.z-l.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,u=o.z,d=t.x-a.x,l=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,x=n.x-a.x,M=n.y-a.y,E=n.z-a.z,T=Math.abs(c),w=Math.abs(h),S=Math.abs(u),g,b,L,C,N,U,I,F,W,q,B,Z;if(T>=w&&T>=S?(L=c,U=d,W=p,Z=x,c>=0?(g=h,b=u,C=l,N=f,I=v,F=m,q=M,B=E):(g=u,b=h,C=f,N=l,I=m,F=v,q=E,B=M)):w>=S?(L=h,U=l,W=v,Z=M,h>=0?(g=u,b=c,C=f,N=d,I=m,F=p,q=E,B=x):(g=c,b=u,C=d,N=f,I=p,F=m,q=x,B=E)):(L=u,U=f,W=m,Z=E,u>=0?(g=c,b=h,C=d,N=l,I=p,F=v,q=x,B=M):(g=h,b=c,C=l,N=d,I=v,F=p,q=M,B=x)),L===0)return null;let O=g/L,Y=b/L,et=1/L,J=C-O*U,St=N-Y*U,H=I-O*W,nt=F-Y*W,ht=q-O*Z,Mt=B-Y*Z,at=ht*nt-Mt*H,It=J*Mt-St*ht,ne=H*St-nt*J;if(s){if(at<0||It<0||ne<0)return null}else if((at<0||It<0||ne<0)&&(at>0||It>0||ne>0))return null;let bt=at+It+ne;if(bt===0)return null;let Vt=et*(at*U+It*W+ne*Z);return(bt>0?Vt<0:Vt>0)?null:this.at(Vt/bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},La=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vh=new ae,Ki=new fr,ea=new Gn,_h=new G,na=new G,ia=new G,sa=new G,yh=new G,Mh=new G,Sh=new G,ra=new $t,aa=new $t,oa=new $t,Cl=new oe,la=new oe,bh=new G,ca=new G,ie=class extends Vn{constructor(t=new He,e=new La){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){la.setScalar(0);for(let h=0,u=a.length;h<u;h++){let d=c[h];d!==0&&(Cl.fromBufferAttribute(a[h],e),o?la.addScaledVector(Cl,d):la.addScaledVector(Cl.sub(n),d))}n.add(la)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(ea.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(ea,_h)===null||Ki.origin.distanceToSquared(_h)>(t.far-t.near)**2))&&(vh.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(vh),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,l=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=l.length;p<v;p++){let m=l[p],x=a[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let T=M,w=E;T<w;T+=3){let S=o.getX(T),g=o.getX(T+1),b=o.getX(T+2);s=ha(this,x,t,n,h,u,d,S,g,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,x=v;m<x;m+=3){let M=o.getX(m),E=o.getX(m+1),T=o.getX(m+2);s=ha(this,a,t,n,h,u,d,M,E,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=l.length;p<v;p++){let m=l[p],x=a[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let T=M,w=E;T<w;T+=3){let S=T,g=T+1,b=T+2;s=ha(this,x,t,n,h,u,d,S,g,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=p,x=v;m<x;m+=3){let M=m,E=m+1,T=m+2;s=ha(this,a,t,n,h,u,d,M,E,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function pf(i,t,e,n,s,r,a,o){let c;if(t.side===Ve?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ki,o),c===null)return null;ca.copy(o),ca.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ca);return h<e.near||h>e.far?null:{distance:h,point:ca.clone(),object:i}}function ha(i,t,e,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,na),i.getVertexAttribute("position",c,ia),i.getVertexAttribute("position",h,sa);let u=pf(i,t,e,n,na,ia,sa,bh);if(u){let d=new G;hr.getBarycoord(bh,na,ia,sa,d),s&&(i.getVertexAttribute("uv",o,ra),i.getVertexAttribute("uv",c,aa),i.getVertexAttribute("uv",h,oa),u.uv=new $t().addScaledVector(ra,d.x).addScaledVector(aa,d.y).addScaledVector(oa,d.z)),r&&(i.getVertexAttribute("uv1",o,ra),i.getVertexAttribute("uv1",c,aa),i.getVertexAttribute("uv1",h,oa),u.uv1=new $t().addScaledVector(ra,d.x).addScaledVector(aa,d.y).addScaledVector(oa,d.z)),a&&(i.getVertexAttribute("normal",o,yh),i.getVertexAttribute("normal",c,Mh),i.getVertexAttribute("normal",h,Sh),u.normal=new G().addScaledVector(yh,d.x).addScaledVector(Mh,d.y).addScaledVector(Sh,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let l={a:o,b:c,c:h,normal:new G,materialIndex:0};hr.getNormal(na,ia,sa,l.normal),u.face=l,u.barycoord=d}return u}var vi=class extends Je{constructor(t=null,e=1,n=1,s,r,a,o,c,h=we,u=we,d,l){super(null,a,o,c,h,u,s,r,d,l),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ji=new Gn,mf=new $t(.5,.5),ua=new G,_i=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],h=r[3],u=r[4],d=r[5],l=r[6],f=r[7],p=r[8],v=r[9],m=r[10],x=r[11],M=r[12],E=r[13],T=r[14],w=r[15];if(s[0].setComponents(h-a,f-u,x-p,w-M).normalize(),s[1].setComponents(h+a,f+u,x+p,w+M).normalize(),s[2].setComponents(h+o,f+d,x+v,w+E).normalize(),s[3].setComponents(h-o,f-d,x-v,w-E).normalize(),n)s[4].setComponents(c,l,m,T).normalize(),s[5].setComponents(h-c,f-l,x-m,w-T).normalize();else if(s[4].setComponents(h-c,f-l,x-m,w-T).normalize(),e===In)s[5].setComponents(h+c,f+l,x+m,w+T).normalize();else if(e===or)s[5].setComponents(c,l,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);let e=mf.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wh=new ae,Da=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _i),n[s].setFromProjectionMatrix(wh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _i),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Na=class extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Th=new ae,Nl=new fr,da=new Gn,fa=new G,ts=class extends Vn{constructor(t=new He,e=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),da.radius+=r,t.ray.intersectsSphere(da)===!1)return;Th.copy(s).invert(),Nl.copy(t.ray).applyMatrix4(Th);let o=r/s.getMaxScaleOnAxis(),c=o*o,h=n.index,d=n.attributes.position;if(h!==null){let l=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=l,v=f;p<v;p++){let m=h.getX(p);fa.fromBufferAttribute(d,m),Ah(fa,m,c,s,t,e,this)}}else{let l=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=l,v=f;p<v;p++)fa.fromBufferAttribute(d,p),Ah(fa,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ah(i,t,e,n,s,r,a){let o=Nl.distanceSqToPoint(i);if(o<e){let c=new G;Nl.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var pr=class extends Je{constructor(t=[],e=Si,n,s,r,a,o,c,h,u){super(t,e,n,s,r,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Hn=class extends Je{constructor(t,e,n=_n,s,r,a,o=we,c=we,h,u=ti,d=1){if(u!==ti&&u!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:t,height:e,depth:d};super(l,s,r,a,o,c,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mr=class extends Hn{constructor(t,e=_n,n=Si,s,r,a=we,o=we,c,h=ti){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},gr=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ui=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],u=[],d=[],l=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(d,2));function p(v,m,x,M,E,T,w,S,g,b,L){let C=T/g,N=w/b,U=T/2,I=w/2,F=S/2,W=g+1,q=b+1,B=0,Z=0,O=new G;for(let Y=0;Y<q;Y++){let et=Y*N-I;for(let J=0;J<W;J++){let St=J*C-U;O[v]=St*M,O[m]=et*E,O[x]=F,h.push(O.x,O.y,O.z),O[v]=0,O[m]=0,O[x]=S>0?1:-1,u.push(O.x,O.y,O.z),d.push(J/g),d.push(1-Y/b),B+=1}}for(let Y=0;Y<b;Y++)for(let et=0;et<g;et++){let J=l+et+W*Y,St=l+et+W*(Y+1),H=l+(et+1)+W*(Y+1),nt=l+(et+1)+W*Y;c.push(J,St,nt),c.push(St,H,nt),Z+=6}o.addGroup(f,Z,L),f+=Z,l+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yi=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,u=c+1,d=t/o,l=e/c,f=[],p=[],v=[],m=[];for(let x=0;x<u;x++){let M=x*l-a;for(let E=0;E<h;E++){let T=E*d-r;p.push(T,-M,0),v.push(0,0,1),m.push(E/o),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let M=0;M<o;M++){let E=M+h*x,T=M+h*(x+1),w=M+1+h*(x+1),S=M+1+h*x;f.push(E,T,S),f.push(T,w,S)}this.setIndex(f),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Eh(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Eh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=ls(i[e]);for(let s in n)t[s]=n[s]}return t}function Eh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var gu={clone:ls,merge:Qe},xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ua=class extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Fa=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oa=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Es(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ba=class extends Fi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ll:r=t,o=2*e-n;break;case Dl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ll:a=t,c=2*n-e;break;case Dl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=this._offsetPrev,d=this._offsetNext,l=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,x=-l*m+2*l*v-l*p,M=(1+l)*m+(-1.5-2*l)*v+(-.5+l)*p+1,E=(-1-f)*m+(1.5+f)*v+.5*p,T=f*m-f*v;for(let w=0;w!==o;++w)r[w]=x*a[u+w]+M*a[h+w]+E*a[c+w]+T*a[d+w];return r}},za=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=(n-e)/(s-e),d=1-u;for(let l=0;l!==o;++l)r[l]=a[h+l]*d+a[c+l]*u;return r}},ka=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Va=class extends Fi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[h+m]*v+a[c+m]*p;return r}let l=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[h+p],m=a[c+p],x=f*l+p*2,M=d[x],E=d[x+1],T=t*l+p*2,w=u[T],S=u[T+1],g=yf(n,e,M,w,s);r[p]=xu(g,v,E,S,m)}return r}};function xu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function _f(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function yf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=xu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=_f(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Es(e,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Es(t.times,Array),values:Es(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),pa(t.settings)&&(n.settings={inTangents:Es(t.settings.inTangents,Array),outTangents:Es(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Va(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case Ra:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break;case Il:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return va;case this.InterpolantFactoryMethodBezier:return Il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;pa(this.settings)&&(Rh(this.settings.inTangents,t),Rh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;pa(this.settings)&&(Ch(this.settings.inTangents,t),Ch(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Nt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Nt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Nd(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){Nt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===va,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)c=!0;else{let d=o*n,l=d-n,f=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[l+p]||v!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,l=a*n;for(let f=0;f!==n;++f)e[l+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ch(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Ra;var Oi=class extends xn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=rr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="color";var Ha=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="number";var Wa=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)ni.slerpFlat(r,0,a,h-o,a,h,c);return r}},xr=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends xn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=rr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="vector";var qa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,l=h.length;d<l;d+=2){let f=h[d],p=h[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vu=new qa,Ya=class{constructor(t){this.manager=t!==void 0?t:vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=new G,ga=new ni,jn=new G,Mi=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ma,ga,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ci=new G,Ih=new $t,Ph=new $t,Ze=class extends Mi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Ih,Ph),e.subVectors(Ph,Ih)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ir*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Us=class extends Mi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var vn=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Rs=-90,Cs=1,zi=class extends Vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(Rs,Cs,t,e);s.layers=this.layers,this.add(s);let r=new Ze(Rs,Cs,t,e);r.layers=this.layers,this.add(r);let a=new Ze(Rs,Cs,t,e);a.layers=this.layers,this.add(a);let o=new Ze(Rs,Cs,t,e);o.layers=this.layers,this.add(o);let c=new Ze(Rs,Cs,t,e);c.layers=this.layers,this.add(c);let h=new Ze(Rs,Cs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,u]=this.children,d=t.getRenderTarget(),l=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,l,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Za=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uc="\\[\\]\\.:\\/",Mf=new RegExp("["+uc+"]","g"),dc="[^"+uc+"]",Sf="[^"+uc.replace("\\.","")+"]",bf=/((?:WC+[\/:])*)/.source.replace("WC",dc),wf=/(WCOD+)?/.source.replace("WCOD",Sf),Tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Ef=new RegExp("^"+bf+wf+Tf+Af+"$"),Rf=["material","materials","bones","map"],xa=["__proto__","constructor","prototype"],Ul=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mf,"")}static parseTrackName(t){let e=Ef.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(xa.includes(n)||xa.includes(e.objectIndex)||xa.includes(s)||xa.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Ul;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qx=new Float32Array(1);var Fl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function fc(i,t,e,n){let s=Cf(n);switch(e){case ec:return i*t;case as:return i*t/s.components*s.byteLength;case Qa:return i*t/s.components*s.byteLength;case si:return i*t*2/s.components*s.byteLength;case to:return i*t*2/s.components*s.byteLength;case nc:return i*t*3/s.components*s.byteLength;case je:return i*t*4/s.components*s.byteLength;case eo:return i*t*4/s.components*s.byteLength;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case io:case ro:return Math.max(i,16)*Math.max(t,8)/4;case no:case so:return Math.max(i,8)*Math.max(t,8)/2;case ao:case oo:case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case Ar:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Eo:case Ro:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Io:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Er:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cf(i){switch(i){case an:case Kl:return{byteLength:1,components:1};case zs:case jl:case Fe:return{byteLength:2,components:1};case Ka:case ja:return{byteLength:2,components:4};case _n:case Ja:case Ke:return{byteLength:4,components:1};case Ql:case tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ku(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pf(i){let t=new WeakMap;function e(c,h){let u=c.array,d=c.usage,l=u.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,u,d),c.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:l}}function n(c,h,u){let d=h.array,l=h.updateRanges;if(i.bindBuffer(u,c),l.length===0)i.bufferSubData(u,0,d);else{l.sort(s);let f=0;for(let p=1;p<l.length;p++){let v=l[f],m=l[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,l[f]=m)}l.length=f+1;for(let p=0,v=l.length;p<v;p++){let m=l[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,h),u.version=c.version}}return{get:r,remove:a,update:o}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,qf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ep=`#define PI 3.141592653589793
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
} // validated`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vp=`#ifdef USE_GRADIENTMAP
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
}`,_p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bp=`#ifdef USE_ANISOTROPY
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Cp=`uniform sampler2D dfgLUT;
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
}`,Ip=`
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tm=`#ifdef USE_NORMALMAP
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
#endif`,em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gm=`float getShadowMask() {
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
}`,xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform float backgroundBlurriness;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,Zm=`#define LAMBERT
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
}`,$m=`#define MATCAP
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
}`,Jm=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,jm=`#define NORMAL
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
}`,Qm=`#define PHONG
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
}`,t0=`#define PHONG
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
}`,e0=`#define STANDARD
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
}`,n0=`#define STANDARD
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
}`,i0=`#define TOON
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
}`,s0=`#define TOON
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
}`,r0=`uniform float size;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,l0=`uniform vec3 color;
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
}`,c0=`uniform float rotation;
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
}`,h0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Lf,alphahash_pars_fragment:Df,alphamap_fragment:Nf,alphamap_pars_fragment:Uf,alphatest_fragment:Ff,alphatest_pars_fragment:Of,aomap_fragment:Bf,aomap_pars_fragment:zf,batching_pars_vertex:kf,batching_vertex:Vf,begin_vertex:Gf,beginnormal_vertex:Hf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:Zf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:Jf,color_fragment:Kf,color_pars_fragment:jf,color_pars_vertex:Qf,color_vertex:tp,common:ep,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:ap,colorspace_fragment:op,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:bp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:xp,gradientmap_pars_fragment:vp,lightmap_pars_fragment:_p,lights_lambert_fragment:yp,lights_lambert_pars_fragment:Mp,lights_pars_begin:Sp,lights_toon_fragment:wp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Ep,lights_physical_fragment:Rp,lights_physical_pars_fragment:Cp,lights_fragment_begin:Ip,lights_fragment_maps:Pp,lights_fragment_end:Lp,lightprobes_pars_fragment:Dp,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:Op,map_fragment:Bp,map_pars_fragment:zp,map_particle_fragment:kp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Wp,morphcolor_vertex:Xp,morphnormal_vertex:qp,morphtarget_pars_vertex:Yp,morphtarget_vertex:Zp,normal_fragment_begin:$p,normal_fragment_maps:Jp,normal_pars_fragment:Kp,normal_pars_vertex:jp,normal_vertex:Qp,normalmap_pars_fragment:tm,clearcoat_normal_fragment_begin:em,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:sm,opaque_fragment:rm,packing:am,premultiplied_alpha_fragment:om,project_vertex:lm,dithering_fragment:cm,dithering_pars_fragment:hm,roughnessmap_fragment:um,roughnessmap_pars_fragment:dm,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:xm,skinning_pars_vertex:vm,skinning_vertex:_m,skinnormal_vertex:ym,specularmap_fragment:Mm,specularmap_pars_fragment:Sm,tonemapping_fragment:bm,tonemapping_pars_fragment:wm,transmission_fragment:Tm,transmission_pars_fragment:Am,uv_pars_fragment:Em,uv_pars_vertex:Rm,uv_vertex:Cm,worldpos_vertex:Im,background_vert:Pm,background_frag:Lm,backgroundCube_vert:Dm,backgroundCube_frag:Nm,cube_vert:Um,cube_frag:Fm,depth_vert:Om,depth_frag:Bm,distance_vert:zm,distance_frag:km,equirect_vert:Vm,equirect_frag:Gm,linedashed_vert:Hm,linedashed_frag:Wm,meshbasic_vert:Xm,meshbasic_frag:qm,meshlambert_vert:Ym,meshlambert_frag:Zm,meshmatcap_vert:$m,meshmatcap_frag:Jm,meshnormal_vert:Km,meshnormal_frag:jm,meshphong_vert:Qm,meshphong_frag:t0,meshphysical_vert:e0,meshphysical_frag:n0,meshtoon_vert:i0,meshtoon_frag:s0,points_vert:r0,points_frag:a0,shadow_vert:o0,shadow_frag:l0,sprite_vert:c0,sprite_frag:h0},cs=class extends Pe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:es});r.uniforms.tEquirect.value=e;let a=new ie(s,r),o=e.minFilter;return e.minFilter===un&&(e.minFilter=ue),new zi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Uo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new zi(1,10,null),this._boxMesh=new ie(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Si||t.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_u(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fo(i,t,e){return new cs(i,{minFilter:un,generateMipmaps:t,type:Fe,colorSpace:Qi,depthBuffer:e})}function Gs(i,t,e){return new hn({name:i,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:Ve,blending:es,depthTest:!1,depthWrite:!1})}function _u(i){return Gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yu(i){return Gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var u0=256,Mu=256,d0=512,gc=class{constructor(t){this._cubeMapGenerator=new Uo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Cr(6/r),16),u0),o=Math.min(2*a,Mu),c=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fo(a,!1,!1),n.texture.minFilter=ue);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=f0());let l=this._blurMaterial.uniforms;return l.envMap.value=d.texture,l.falloff.value=-.5/(u*u),l.level.value=Math.log2(d.width/o),l.sourceSize.value=o,l.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Si||t.mapping===Vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Cr(s),Mu),d0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function f0(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},ai={basic:{uniforms:Qe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Qe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Qe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Qe([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Qe([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Qe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Qe([_t.points,_t.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Qe([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Qe([_t.common,_t.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Qe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Qe([_t.sprite,_t.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:Qe([_t.common,_t.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:Qe([_t.lights,_t.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};ai.physical={uniforms:Qe([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Do={r:0,b:0,g:0},p0=new ae,Vu=new Bt;Vu.set(-1,0,0,0,1,0,0,0,1);function m0(i,t,e,n,s,r){let a=new Xt(0),o=s===!0?0:1,c,h,u=null,d=0,l=null,f=new WeakMap,p=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let g=S.mapping;(g===Si||g===Vi||g===yr||g===Mr)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){let S=w.background,g=f.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(w,g));let b=w.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==b){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new gc(i)),g.renderTarget=p.fromTexture(S,b,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function x(w){let S=!1,g=v(w);g===null?E(a,o):g&&g.isColor&&(E(g,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(w,S){let g=v(S);g&&g.isCubeTexture?(h===void 0&&(h=new ie(new Ui(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:ls(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Vu),h.material.toneMapped=Qt.getTransfer(g.colorSpace)!==re,(u!==g||d!==g.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,u=g,d=g.version,l=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new ie(new yi(2,2),new hn({name:"BackgroundMaterial",uniforms:ls(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(g.colorSpace)!==re,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,l=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function E(w,S){w.getRGB(Do,hc(i)),e.buffers.color.setClear(Do.r,Do.g,Do.b,S,r)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,E(a,o)},render:x,addToRenderList:M,dispose:T}}function g0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,a=!1;function o(N,U,I,F,W){let q=!1,B=d(N,F,I,U);r!==B&&(r=B,h(r.object)),q=f(N,F,I,W),q&&p(N,F,I,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,T(N,U,I,F),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function h(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function d(N,U,I,F){let W=F.wireframe===!0,q=n[U.id];q===void 0&&(q={},n[U.id]=q);let B=N.isInstancedMesh===!0?N.id:0,Z=q[B];Z===void 0&&(Z={},q[B]=Z);let O=Z[I.id];O===void 0&&(O={},Z[I.id]=O);let Y=O[W];return Y===void 0&&(Y=l(c()),O[W]=Y),Y}function l(N){let U=[],I=[],F=[];for(let W=0;W<e;W++)U[W]=0,I[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:F,object:N,attributes:{},index:null}}function f(N,U,I,F){let W=r.attributes,q=U.attributes,B=0,Z=I.getAttributes();for(let O in Z)if(Z[O].location>=0){let et=W[O],J=q[O];if(J===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(J=N.instanceColor)),et===void 0||et.attribute!==J||J&&et.data!==J.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function p(N,U,I,F){let W={},q=U.attributes,B=0,Z=I.getAttributes();for(let O in Z)if(Z[O].location>=0){let et=q[O];et===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(et=N.instanceColor));let J={};J.attribute=et,et&&et.data&&(J.data=et.data),W[O]=J,B++}r.attributes=W,r.attributesNum=B,r.index=F}function v(){let N=r.newAttributes;for(let U=0,I=N.length;U<I;U++)N[U]=0}function m(N){x(N,0)}function x(N,U){let I=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;I[N]=1,F[N]===0&&(i.enableVertexAttribArray(N),F[N]=1),W[N]!==U&&(i.vertexAttribDivisor(N,U),W[N]=U)}function M(){let N=r.newAttributes,U=r.enabledAttributes;for(let I=0,F=U.length;I<F;I++)U[I]!==N[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function E(N,U,I,F,W,q,B){B===!0?i.vertexAttribIPointer(N,U,I,W,q):i.vertexAttribPointer(N,U,I,F,W,q)}function T(N,U,I,F){v();let W=F.attributes,q=I.getAttributes(),B=U.defaultAttributeValues;for(let Z in q){let O=q[Z];if(O.location>=0){let Y=W[Z];if(Y===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),Y!==void 0){let et=Y.normalized,J=Y.itemSize,St=t.get(Y);if(St===void 0)continue;let H=St.buffer,nt=St.type,ht=St.bytesPerElement,Mt=nt===i.INT||nt===i.UNSIGNED_INT||Y.gpuType===Ja;if(Y.isInterleavedBufferAttribute){let at=Y.data,It=at.isInterleavedBuffer===!0?at.stride:at.itemSize,ne=Y.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let bt=0;bt<O.locationSize;bt++)x(O.location+bt,at.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let bt=0;bt<O.locationSize;bt++)m(O.location+bt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let bt=0;bt<O.locationSize;bt++)E(O.location+bt,J/O.locationSize,nt,et,It*ht,(ne+J/O.locationSize*bt)*ht,Mt)}else{if(Y.isInstancedBufferAttribute){for(let at=0;at<O.locationSize;at++)x(O.location+at,Y.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let at=0;at<O.locationSize;at++)m(O.location+at);i.bindBuffer(i.ARRAY_BUFFER,H);for(let at=0;at<O.locationSize;at++)E(O.location+at,J/O.locationSize,nt,et,J*ht,J/O.locationSize*at*ht,Mt)}}else if(B!==void 0){let et=B[Z];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(O.location,et);break;case 3:i.vertexAttrib3fv(O.location,et);break;case 4:i.vertexAttrib4fv(O.location,et);break;default:i.vertexAttrib1fv(O.location,et)}}}}M()}function w(){L();for(let N in n){let U=n[N];for(let I in U){let F=U[I];for(let W in F){let q=F[W];for(let B in q)u(q[B].object),delete q[B];delete F[W]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let I in U){let F=U[I];for(let W in F){let q=F[W];for(let B in q)u(q[B].object),delete q[B];delete F[W]}}delete n[N.id]}function g(N){for(let U in n){let I=n[U];for(let F in I){let W=I[F];if(W[N.id]===void 0)continue;let q=W[N.id];for(let B in q)u(q[B].object),delete q[B];delete W[N.id]}}}function b(N){for(let U in n){let I=n[U],F=N.isInstancedMesh===!0?N.id:0,W=I[F];if(W!==void 0){for(let q in W){let B=W[q];for(let Z in B)u(B[Z].object),delete B[Z];delete W[q]}delete I[F],Object.keys(I).length===0&&delete n[U]}}}function L(){C(),a=!0,r!==s&&(r=s,h(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function x0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let l=0;for(let f=0;f<u;f++)l+=h[f];e.update(l,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function v0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==je&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===Fe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==an&&g!==Ke&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=c(h);u!==h&&(Ut("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),l=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:l,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:T,maxSamples:w,samples:S}}function _0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new kn,o=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,l){let f=d.length!==0||l||n!==0||s;return s=l,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,l){e=u(d,l,0)},this.setState=function(d,l,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,x=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):h();else{let M=r?0:n,E=M*4,T=x.clippingState||null;c.value=T,T=u(p,l,E,f);for(let w=0;w!==E;++w)T[w]=e[w];x.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,l,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,p!==!0||m===null){let x=f+v*4,M=l.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let E=0,T=f;E!==v;++E,T+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(m,T),m[T+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Su=256,y0=3,M0=20,Gu=256,Hu=16,S0=3,b0=new G,w0=new Xt,Oo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=b0}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,l=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(w0));let m=new zi(n,s,u);return m.position.copy(o),m.update(c,t),c.autoClear=d,c.autoClearColor=l,c.autoClearDepth=f,c.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Su,Cr(t))}_fromTexture(t,e){t.mapping===Si||t.mapping===Vi?this._setSize(t.image.length===0?Su:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Fo(t,!1,!1),n=Math.log2(t)-y0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=T0(),this._integrationMaterial=A0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-S0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Gu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=E0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function T0(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gu}u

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
	`)}function A0(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hu}},`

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
	`)}function E0(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M0}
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
	`)}function R0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(l,f=!1){return l==null?null:f?a(l):r(l)}function r(l){if(l&&l.isTexture){let f=l.mapping;if(f===yr||f===Mr)if(t.has(l)){let p=t.get(l).texture;return o(p,l.mapping)}else{let p=l.image;if(p&&p.height>0){let v=new cs(p.height);return v.fromEquirectangularTexture(i,l),t.set(l,v),l.addEventListener("dispose",h),o(v.texture,l.mapping)}else return null}}return l}function a(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let f=l.mapping,p=f===yr||f===Mr,v=f===Si||f===Vi;if(p||v){let m=e.get(l),x=m!==void 0?m.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==x)return n===null&&(n=new Oo(i)),m=p?n.fromEquirectangular(l,m):n.fromCubemap(l,m),m.texture.pmremVersion=l.pmremVersion,e.set(l,m),m.texture;if(m!==void 0)return m.texture;{let M=l.image;return p&&M&&M.height>0||v&&M&&c(M)?(n===null&&(n=new Oo(i)),m=p?n.fromEquirectangular(l):n.fromCubemap(l),m.texture.pmremVersion=l.pmremVersion,e.set(l,m),l.addEventListener("dispose",u),m.texture):null}}}return l}function o(l,f){return f===yr?l.mapping=Si:f===Mr&&(l.mapping=Vi),l}function c(l){let f=0,p=6;for(let v=0;v<p;v++)l[v]!==void 0&&f++;return f===p}function h(l){let f=l.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(l){let f=l.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function C0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function I0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let M=v!==null?v.count:m.count-1,E=m.count>=65535?dr:ur,T=new E(Math.ceil(M/3)*6,1),w=T.array;if(v!==null){let g=v.array;x=v.version;for(let b=0,L=0;b<M;b+=3){let C=g[b+0],N=g[b+1],U=g[b+2];w[L++]=C,w[L++]=N,w[L++]=N,w[L++]=U,w[L++]=U,w[L++]=C}}else{x=m.version;for(let g=0,b=0;g<M;g+=3){let L=g+0,C=g+1,N=g+2;w[b++]=L,w[b++]=C,w[b++]=C,w[b++]=N,w[b++]=N,w[b++]=L}}T.version=x;let S=r.get(p);S&&t.remove(S),r.set(p,T)}function l(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&c(v)}}return{get:h,update:u,getWireframeAttribute:l,dispose:f}}function P0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,l){i.drawElements(n,l,r,d*a),e.update(l,n,1)}function h(d,l,f){f!==0&&(i.drawElementsInstanced(n,l,r,d*a,f),e.update(l,n,f))}function u(d,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=l[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function L0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function D0(i,t,e){let n=new WeakMap,s=new oe;function r(a,o,c){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,l=n.get(o);if(l===void 0||l.count!==d){let L=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",L)};l!==void 0&&l.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let T=o.attributes.position.count*E,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let S=new Float32Array(T*w*4*d),g=new Pi(S,T,w,d);g.type=Ke,g.needsUpdate=!0;let b=E*4;for(let C=0;C<d;C++){let N=m[C],U=x[C],I=M[C],F=T*w*4*C;for(let W=0;W<N.count;W++){let q=W*b;f===!0&&(s.fromBufferAttribute(N,W),S[F+q+0]=s.x,S[F+q+1]=s.y,S[F+q+2]=s.z,S[F+q+3]=0),p===!0&&(s.fromBufferAttribute(U,W),S[F+q+4]=s.x,S[F+q+5]=s.y,S[F+q+6]=s.z,S[F+q+7]=0),v===!0&&(s.fromBufferAttribute(I,W),S[F+q+8]=s.x,S[F+q+9]=s.y,S[F+q+10]=s.z,S[F+q+11]=I.itemSize===4?s.w:1)}}l={count:d,texture:g,size:new $t(T,w)},n.set(o,l),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",l.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function N0(i,t,e,n,s){let r=new WeakMap;function a(h){let u=s.render.frame,d=h.geometry,l=t.get(h,d);if(r.get(l)!==u&&(t.update(l),r.set(l,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==u&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return l}function o(){r=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var U0={[Gl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function F0(i,t,e,n,s,r){let a=new Pe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,u=new He;u.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Me([0,2,0,0,2,0],2));let d=new Ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new ie(u,d),f=new Us(-1,1,1,-1,0,1),p=null,v=null,m=!1,x,M=null,E=[],T=!1,w=performance.now();this.setSize=function(S,g){a.setSize(S,g),o!==null&&o.setSize(S,g),c!==null&&c.setSize(S,g);for(let b=0;b<E.length;b++){let L=E[b];L.setSize&&L.setSize(S,g)}},this.setEffects=function(S){E=S,T=E.length>0&&E[0].isRenderPass===!0;let g=a.width,b=a.height;E.length>0&&o===null&&(o=new Pe(g,b,{type:Fe,depthBuffer:!1,stencilBuffer:!1}),c=new Pe(g,b,{type:Fe,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&E.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&h===null&&(h=new Hn(g,b),r===!0&&(h.format=ii,h.type=rs)),a.dispose(),a.depthTexture=L?h:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<E.length;C++){let N=E[C];N.setSize&&N.setSize(g,b),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(h)}},this.begin=function(S,g){if(m||S.toneMapping===Ln&&E.length===0)return!1;if(M=g,g!==null){let b=g.width,L=g.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return T===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=Ln,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=x,m=!0;let g=performance.now(),b=(g-w)/1e3;w=g;let L=a,C=o;for(let N=0;N<E.length;N++){let U=E[N];U.enabled!==!1&&(U.render(S,C,L,b),U.needsSwap!==!1&&(L=C,C=C===o?c:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,d.defines={},Qt.getTransfer(p)===re&&(d.defines.SRGB_TRANSFER="");let N=U0[v];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(M),S.render(l,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),u.dispose(),d.dispose()}}var Wu=new Je,Xu=new Hn(1,1),qu=new mr(1),Yu=new Pi,Zu=new Pa,$u=new pr,bu=[],wu=[],Tu=new Float32Array(16),Au=new Float32Array(9),Eu=new Float32Array(4);function Hs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bu[s];if(r===void 0&&(r=new Float32Array(s),bu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zo(i,t){let e=wu[t];e===void 0&&(e=new Int32Array(t),wu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function O0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function V0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Eu.set(n),i.uniformMatrix2fv(this.addr,!1,Eu),Be(e,n)}}function G0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Au.set(n),i.uniformMatrix3fv(this.addr,!1,Au),Be(e,n)}}function H0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Tu.set(n),i.uniformMatrix4fv(this.addr,!1,Tu),Be(e,n)}}function W0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function Z0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function ko(i){return i.version===0&&(i.compareFunction=rc,i.needsUpdate=!0),i}function j0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ko(Xu):r=Wu,e.setTexture2D(t||r,s)}function Q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zu,s)}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ko(qu):r=$u,e.setTextureCube(t||r,s)}function eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yu,s)}function ng(i){switch(i){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return k0;case 35674:return V0;case 35675:return G0;case 35676:return H0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return $0;case 36295:return J0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}function ig(i,t){i.uniform1fv(this.addr,t)}function sg(i,t){let e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function rg(i,t){let e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function ag(i,t){let e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function og(i,t){let e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lg(i,t){let e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cg(i,t){let e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hg(i,t){i.uniform1iv(this.addr,t)}function ug(i,t){i.uniform2iv(this.addr,t)}function dg(i,t){i.uniform3iv(this.addr,t)}function fg(i,t){i.uniform4iv(this.addr,t)}function pg(i,t){i.uniform1uiv(this.addr,t)}function mg(i,t){i.uniform2uiv(this.addr,t)}function gg(i,t){i.uniform3uiv(this.addr,t)}function xg(i,t){i.uniform4uiv(this.addr,t)}function vg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ko(Xu):a=Wu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function _g(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zu,r[a])}function yg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ko(qu):a=$u;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Mg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yu,r[a])}function Sg(i){switch(i){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Mg}}var xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ng(e.type)}},vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sg(e.type)}},_c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function Ru(i,t){i.seq.push(t),i.map[t.id]=t}function bg(i,t,e){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),a=pc.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Ru(e,h===void 0?new xc(o,i,t):new vc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new _c(o),Ru(e,d)),e=d}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);bg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wg=37297,Tg=0;function Ag(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Iu=new Bt;function Eg(i){Qt._getMatrix(Iu,Qt.workingColorSpace,i);let t=`mat3( ${Iu.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case ar:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ag(i.getShaderSource(t),o)}else return r}function Rg(i,t){let e=Eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cg={[Gl]:"Linear",[Hl]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[Yl]:"AgX",[Zl]:"Neutral",[ql]:"Custom"};function Ig(i,t){let e=Cg[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var No=new G;function Pg(){Qt.getLuminanceCoefficients(No);let i=No.x.toFixed(4),t=No.y.toFixed(4),e=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function Dg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ng(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pr(i){return i!==""}function Lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(Ug,Fg)}function Fg(i,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yc(e)}var Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(Og,Bg)}function Bg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var zg={[vr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function kg(i){return zg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vg={[Vi]:"ENVMAP_MODE_REFRACTION"};function Gg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hg={[Vl]:"ENVMAP_BLENDING_MULTIPLY",[Kh]:"ENVMAP_BLENDING_MIX",[jh]:"ENVMAP_BLENDING_ADD"};function Wg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hg[i.combine]||"ENVMAP_BLENDING_NONE"}function Xg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=kg(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Gg(e),d=Wg(e),l=Lg(e),f=Dg(r),p=s.createProgram(),v,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pr).join(`
`),m.length>0&&(m+=`
`)):(v=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),m=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?Ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Rg("linearToOutputTexel",e.outputColorSpace),Pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),a=yc(a),a=Lu(a,e),a=Du(a,e),o=yc(o),o=Lu(o,e),o=Du(o,e),a=Nu(a),o=Nu(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===os?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===os?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+v+a,E=x+m+o,T=Cu(s,s.VERTEX_SHADER,M),w=Cu(s,s.FRAGMENT_SHADER,E);s.attachShader(p,T),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(w)||"",F=N.trim(),W=U.trim(),q=I.trim(),B=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,w);else{let O=Pu(s,T,"vertex"),Y=Pu(s,w,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+O+`
`+Y)}else F!==""?Ut("WebGLProgram: Program Info Log:",F):(W===""||q==="")&&(Z=!1);Z&&(C.diagnostics={runnable:B,programLog:F,vertexShader:{log:W,prefix:v},fragmentShader:{log:q,prefix:m}})}s.deleteShader(T),s.deleteShader(w),g=new Vs(s,p),b=Ng(s,p)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,wg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=w,this}var qg=0,Mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sc(t),e.set(t,n)),n}},Sc=class{constructor(t){this.id=qg++,this.code=t,this.usedTimes=0}};function Yg(i){return i===si||i===Ar||i===Er}function Zg(i,t,e,n,s,r){let a=new cr,o=new Mc,c=new Set,h=[],u=new Map,d=n.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function p(g,b,L,C,N,U){let I=C.fog,F=N.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||W,q),Z=l[g.type],O=n.precision;g.precision!==null&&(O=n.getMaxPrecision(g.precision),O!==g.precision&&Ut("WebGLProgram.getParameters:",g.precision,"not supported, using",O,"instead."));let Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,et=Y!==void 0?Y.length:0,J=0;F.morphAttributes.position!==void 0&&(J=1),F.morphAttributes.normal!==void 0&&(J=2),F.morphAttributes.color!==void 0&&(J=3);let St,H,nt,ht;if(Z){let vt=ai[Z];St=vt.vertexShader,H=vt.fragmentShader}else{St=g.vertexShader,H=g.fragmentShader;let vt=o.getVertexShaderStage(g),Yt=o.getFragmentShaderStage(g);o.update(g,vt,Yt),nt=vt.id,ht=Yt.id}let Mt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),It=N.isInstancedMesh===!0,ne=N.isBatchedMesh===!0,bt=!!g.map,Vt=!!g.matcap,te=!!B,Ot=te&&B.isPMREMTexture===!0,ve=!!g.aoMap,me=!!g.lightMap,en=!!g.bumpMap&&g.wireframe===!1,le=!!g.normalMap,nn=!!g.displacementMap,Ge=!!g.emissiveMap,pn=!!g.metalnessMap,Tn=!!g.roughnessMap,An=g.anisotropy>0,D=g.clearcoat>0,En=g.diffuseRoughness>0,_e=g.dispersion>0,ye=g.retroreflectivity>0,dt=g.iridescence>0,Ne=g.sheen>0,Lt=g.transmission>0,kt=An&&!!g.anisotropyMap,A=D&&!!g.clearcoatMap,_=D&&!!g.clearcoatNormalMap,z=D&&!!g.clearcoatRoughnessMap,it=En&&!!g.diffuseRoughnessMap,Q=dt&&!!g.iridescenceMap,lt=dt&&!!g.iridescenceThicknessMap,ft=Ne&&!!g.sheenColorMap,K=Ne&&!!g.sheenRoughnessMap,j=!!g.specularMap,ct=!!g.specularColorMap,wt=!!g.specularIntensityMap,R=Lt&&!!g.transmissionMap,$=Lt&&!!g.thicknessMap,st=!!g.gradientMap,ot=!!g.alphaMap,gt=g.alphaTest>0,xt=!!g.alphaHash,Dt=!!g.extensions,rt=Ln;g.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Wt=Ot?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Rt={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:St,fragmentShader:H,defines:g.defines,customVertexShaderID:nt,customFragmentShaderID:ht,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:O,batching:ne,batchingColor:ne&&N._colorsTexture!==null,instancing:It,instancingColor:It&&N.instanceColor!==null,instancingMorph:It&&N.morphTexture!==null,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:bt,matcap:Vt,envMap:te,envMapMode:te&&B.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?Wt.length-1:null,envMapSize:Ot?Wt[0].width:null,aoMap:ve,lightMap:me,bumpMap:en,normalMap:le,displacementMap:nn,emissiveMap:Ge,normalMapObjectSpace:le&&g.normalMapType===eu,normalMapTangentSpace:le&&g.normalMapType===ic,packedNormalMap:le&&g.normalMapType===ic&&Yg(g.normalMap.format),metalnessMap:pn,roughnessMap:Tn,anisotropy:An,anisotropyMap:kt,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:_,clearcoatRoughnessMap:z,diffuseRoughness:En,diffuseRoughnessMap:it,dispersion:_e,retroreflection:ye,iridescence:dt,iridescenceMap:Q,iridescenceThicknessMap:lt,sheen:Ne,sheenColorMap:ft,sheenRoughnessMap:K,specularMap:j,specularColorMap:ct,specularIntensityMap:wt,transmission:Lt,transmissionMap:R,thicknessMap:$,gradientMap:st,opaque:g.transparent===!1&&g.blending===Os&&g.alphaToCoverage===!1,alphaMap:ot,alphaTest:gt,alphaHash:xt,combine:g.combine,mapUv:bt&&f(g.map.channel),aoMapUv:ve&&f(g.aoMap.channel),lightMapUv:me&&f(g.lightMap.channel),bumpMapUv:en&&f(g.bumpMap.channel),normalMapUv:le&&f(g.normalMap.channel),displacementMapUv:nn&&f(g.displacementMap.channel),emissiveMapUv:Ge&&f(g.emissiveMap.channel),metalnessMapUv:pn&&f(g.metalnessMap.channel),roughnessMapUv:Tn&&f(g.roughnessMap.channel),anisotropyMapUv:kt&&f(g.anisotropyMap.channel),clearcoatMapUv:A&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(g.sheenRoughnessMap.channel),specularMapUv:j&&f(g.specularMap.channel),specularColorMapUv:ct&&f(g.specularColorMap.channel),specularIntensityMapUv:wt&&f(g.specularIntensityMap.channel),transmissionMapUv:R&&f(g.transmissionMap.channel),thicknessMapUv:$&&f(g.thicknessMap.channel),alphaMapUv:ot&&f(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(le||An),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(bt||ot),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&le===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:at,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:J,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:bt&&g.map.isVideoTexture===!0&&Qt.getTransfer(g.map.colorSpace)===re,decodeVideoTextureEmissive:Ge&&g.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(g.emissiveMap.colorSpace)===re,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Le,flipSided:g.side===Ve,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Dt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&g.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function v(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)b.push(L),b.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(m(b,g),x(b,g)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function x(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let b=l[g.type],L;if(b){let C=ai[b];L=gu.clone(C.uniforms)}else L=g.uniforms;return L}function E(g,b){let L=u.get(b);return L!==void 0?++L.usedTimes:(L=new Xg(i,b,g,s),h.push(L),u.set(b,L)),L}function T(g){if(--g.usedTimes===0){let b=h.indexOf(g);h[b]=h[h.length-1],h.pop(),u.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:M,acquireProgram:E,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:S}}function $g(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Fu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(l){let f=0;return l.isInstancedMesh&&(f+=2),l.isSkinnedMesh&&(f+=1),f}function o(l,f,p,v,m,x){let M=i[t];return M===void 0?(M={id:l.id,object:l,geometry:f,material:p,materialVariant:a(l),groupOrder:v,renderOrder:l.renderOrder,z:m,group:x},i[t]=M):(M.id=l.id,M.object=l,M.geometry=f,M.material=p,M.materialVariant=a(l),M.groupOrder=v,M.renderOrder=l.renderOrder,M.z=m,M.group=x),t++,M}function c(l,f,p,v,m,x,M){M.reversedDepth===!0&&(m=-m);let E=o(l,f,p,v,m,x);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function h(l,f,p,v,m,x){let M=o(l,f,p,v,m,x);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function u(l,f){e.length>1&&e.sort(l||Jg),n.length>1&&n.sort(f||Fu),s.length>1&&s.sort(f||Fu)}function d(){for(let l=t,f=i.length;l<f;l++){let p=i[l];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:d,sort:u}}function Kg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ou,i.set(n,[a])):s>=r.length?(a=new Ou,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function jg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Xt};break;case"SpotLight":e={position:new G,direction:new G,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Qg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var tx=0;function ex(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nx(i){let t=new jg,e=Qg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new ae,a=new ae;function o(h){let u=0,d=0,l=0,f=0,p=0,v=0,m=0,x=0,M=0,E=0,T=0,w=0,S=0,g=0,b=0,L=0;h.sort(ex);for(let N=0,U=h.length;N<U;N++){let I=h[N],F=I.color,W=I.intensity,q=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===si?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=F.r*W,d+=F.g*W,l+=F.b*W;else if(I.isSunLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,Y=e.get(I);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=Y,n.sunShadowMap[p]=B;let et=O.getViewportCount();for(let J=0;J<et;J++)n.sunShadowMatrix[v+J]=O.getMatrix(J),n.sunShadowCascade[v+J]=O._cascadeData[J];v+=et,p++}n.sun[f]=Z,f++}else if(I.isDirectionalLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,Y=e.get(I);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=Z,m++}else if(I.isSpotLight){let Z=t.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(F).multiplyScalar(W),Z.distance=q,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,n.spot[M]=Z;let O=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,O.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[M]=O.matrix,I.castShadow){let Y=e.get(I);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,n.spotShadow[M]=Y,n.spotShadowMap[M]=B,g++}M++}else if(I.isRectAreaLight){let Z=t.get(I);Z.color.copy(F).multiplyScalar(W),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=Z,E++}else if(I.isPointLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let O=I.shadow,Y=e.get(I);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,Y.shadowCameraNear=O.camera.near,Y.shadowCameraFar=O.camera.far,n.pointShadow[x]=Y,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=I.shadow.matrix,S++}n.point[x]=Z,x++}else if(I.isHemisphereLight){let Z=t.get(I);Z.skyColor.copy(I.color).multiplyScalar(W),Z.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[T]=Z,T++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=l;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==x||C.spotLength!==M||C.rectAreaLength!==E||C.hemiLength!==T||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==S||C.numSpotShadows!==g||C.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=E,n.point.length=x,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,C.sunLength=f,C.directionalLength=m,C.pointLength=x,C.spotLength=M,C.rectAreaLength=E,C.hemiLength=T,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=S,C.numSpotShadows=g,C.numSpotMaps=b,n.version=tx++)}function c(h,u){let d=0,l=0,f=0,p=0,v=0,m=0,x=u.matrixWorldInverse;for(let M=0,E=h.length;M<E;M++){let T=h[M];if(T.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(x),d++}else if(T.isDirectionalLight){let w=n.directional[l];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),l++}else if(T.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),p++}else if(T.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(x),a.identity(),r.copy(T.matrixWorld),r.premultiply(x),a.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(x),f++}else if(T.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(x),m++}}}return{setup:o,setupView:c,state:n}}function Bu(i){let t=new nx(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,l)=>d.priority-l.priority||d.id-l.id)}function h(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function ix(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bu(i),t.set(s,[o])):r>=a.length?(o=new Bu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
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
}`,ax=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],ox=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],zu=new ae,Ir=new G,mc=new G;function lx(i,t,e){let n=new _i,s=new $t,r=new $t,a=new oe,o=new Fa,c=new Oa,h={},u=e.maxTextureSize,d={[ki]:Ve,[Ve]:ki,[Le]:Le},l=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:sx,fragmentShader:rx}),f=l.clone();f.defines.HORIZONTAL_PASS=1;let p=new He;p.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ie(p,l),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let x=this.type;this.render=function(S,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Nh&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(es),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=x!==this.type;I&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(W=>W.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,W=S.length;F<W;F++){let q=S[F],B=q.shadow;if(B===void 0){Ut("WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Z=B.getFrameExtents();s.multiply(Z),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,B.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=O,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Fs){if(q.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Pe(s.x,s.y,{format:si,type:Fe,minFilter:ue,magFilter:ue,generateMipmaps:!1}),B.map.texture.name=q.name+".shadowMap",B.map.depthTexture=new Hn(s.x,s.y,Ke),B.map.depthTexture.name=q.name+".shadowMapDepth",B.map.depthTexture.format=ti,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=we,B.map.depthTexture.magFilter=we}else q.isPointLight?(B.map=new cs(s.x),B.map.depthTexture=new mr(s.x,_n)):(B.map=new Pe(s.x,s.y),B.map.depthTexture=new Hn(s.x,s.y,_n)),B.map.depthTexture.name=q.name+".shadowMap",B.map.depthTexture.format=ti,this.type===vr?(B.map.depthTexture.compareFunction=O?sc:Rr,B.map.depthTexture.minFilter=ue,B.map.depthTexture.magFilter=ue):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=we,B.map.depthTexture.magFilter=we);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Y=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();q.isPointLight!==!0&&B.updateMatrices(q,b);let et=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let J=0;J<Y;J++){let St=B.getCamera(J);if(q.isPointLight){let H=B.camera,nt=B.matrix,ht=q.distance||H.far;ht!==H.far&&(H.far=ht,H.updateProjectionMatrix()),Ir.setFromMatrixPosition(q.matrixWorld),H.position.copy(Ir),mc.copy(H.position),mc.add(ax[J]),H.up.copy(ox[J]),H.lookAt(mc),H.updateMatrixWorld(),nt.makeTranslation(-Ir.x,-Ir.y,-Ir.z),zu.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),B._frustum.setFromProjectionMatrix(zu,H.coordinateSystem,H.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,J),i.clear();else{J===0&&(i.setRenderTarget(B.map),i.clear());let H=B.getViewport(J);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),U.viewport(a)}n=B.getFrustum(J),T(g,b,St,q,et,this.type)}B.isPointLightShadow!==!0&&this.type===Fs&&M(B,b),B.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(L,C,N)};function M(S,g){let b=t.update(v);l.defines.VSM_SAMPLES!==S.blurSamples&&(l.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,l.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Pe(s.x,s.y,{format:si,type:Fe}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),l.uniforms.shadow_pass.value=S.map.depthTexture,l.uniforms.resolution.value.set(S.map.width,S.map.height),l.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,b,l,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,b,f,v,null)}function E(S,g,b,L){let C=null,N=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=C.uuid,I=g.uuid,F=h[U];F===void 0&&(F={},h[U]=F);let W=F[I];W===void 0&&(W=C.clone(),F[I]=W,g.addEventListener("dispose",w)),C=W}if(C.visible=g.visible,C.wireframe=g.wireframe,L===Fs?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:d[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=b}return C}function T(S,g,b,L,C,N){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Fs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let F=t.update(S),W=S.material;if(Array.isArray(W)){let q=F.groups;for(let B=0,Z=q.length;B<Z;B++){let O=q[B],Y=W[O.materialIndex];if(Y&&Y.visible){let et=E(S,Y,L,N);S.onBeforeShadow(i,S,g,b,F,et,O),i.renderBufferDirect(b,null,F,et,S,O),S.onAfterShadow(i,S,g,b,F,et,O)}}}else if(W.visible){let q=E(S,W,L,N);S.onBeforeShadow(i,S,g,b,F,q,null),i.renderBufferDirect(b,null,F,q,S,null),S.onAfterShadow(i,S,g,b,F,q,null)}}let I=S.children;for(let F=0,W=I.length;F<W;F++)T(I[F],g,b,L,C,N)}function w(S){S.target.removeEventListener("dispose",w);for(let b in h){let L=h[b],C=S.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function cx(i,t){function e(){let R=!1,$=new oe,st=null,ot=new oe(0,0,0,0);return{setMask:function(gt){st!==gt&&!R&&(i.colorMask(gt,gt,gt,gt),st=gt)},setLocked:function(gt){R=gt},setClear:function(gt,xt,Dt,rt,Wt){Wt===!0&&(gt*=rt,xt*=rt,Dt*=rt),$.set(gt,xt,Dt,rt),ot.equals($)===!1&&(i.clearColor(gt,xt,Dt,rt),ot.copy($))},reset:function(){R=!1,st=null,ot.set(-1,0,0,0)}}}function n(){let R=!1,$=!1,st=null,ot=null,gt=null;return{setReversed:function(xt){if($!==xt){let Dt=t.get("EXT_clip_control");xt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),$=xt;let rt=gt;gt=null,this.setClear(rt)}},getReversed:function(){return $},setTest:function(xt){xt?at(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(xt){st!==xt&&!R&&(i.depthMask(xt),st=xt)},setFunc:function(xt){if($&&(xt=du[xt]),ot!==xt){switch(xt){case ya:i.depthFunc(i.NEVER);break;case Ma:i.depthFunc(i.ALWAYS);break;case Sa:i.depthFunc(i.LESS);break;case Ii:i.depthFunc(i.LEQUAL);break;case ba:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=xt}},setLocked:function(xt){R=xt},setClear:function(xt){gt!==xt&&(gt=xt,$&&(xt=1-xt),i.clearDepth(xt))},reset:function(){R=!1,st=null,ot=null,gt=null,$=!1}}}function s(){let R=!1,$=null,st=null,ot=null,gt=null,xt=null,Dt=null,rt=null,Wt=null;return{setTest:function(Rt){R||(Rt?at(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Rt){$!==Rt&&!R&&(i.stencilMask(Rt),$=Rt)},setFunc:function(Rt,vt,Yt){(st!==Rt||ot!==vt||gt!==Yt)&&(i.stencilFunc(Rt,vt,Yt),st=Rt,ot=vt,gt=Yt)},setOp:function(Rt,vt,Yt){(xt!==Rt||Dt!==vt||rt!==Yt)&&(i.stencilOp(Rt,vt,Yt),xt=Rt,Dt=vt,rt=Yt)},setLocked:function(Rt){R=Rt},setClear:function(Rt){Wt!==Rt&&(i.clearStencil(Rt),Wt=Rt)},reset:function(){R=!1,$=null,st=null,ot=null,gt=null,xt=null,Dt=null,rt=null,Wt=null}}}let r=new e,a=new n,o=new s,c={},h=new WeakMap,u={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,x=null,M=null,E=null,T=null,w=null,S=null,g=null,b=new Xt(0,0,0),L=0,C=!1,N=null,U=null,I=null,F=null,W=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=Z>=1):O.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=Z>=2);let Y=null,et={},J=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),H=new oe().fromArray(J),nt=new oe().fromArray(St);function ht(R,$,st,ot){let gt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(R,xt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<st;Dt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D($+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return xt}let Mt={};Mt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(Ii),le(!1),nn(Ol),at(i.CULL_FACE),me(es);function at(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function It(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function ne(R,$){return R===i.FRAMEBUFFER?l[i.DRAW_FRAMEBUFFER]===$&&l[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),l[i.DRAW_FRAMEBUFFER]=$,l[i.READ_FRAMEBUFFER]=$,!0):l[R]===$?!1:(i.bindFramebuffer(R,$),l[R]=$,!0)}function bt(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),l[R]||null}function Vt(R,$){let st=p,ot=!1;if(R){st=f.get($),st===void 0&&(st=[],f.set($,st));let gt=R.textures;if(st.length!==gt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Dt=gt.length;xt<Dt;xt++)st[xt]=i.COLOR_ATTACHMENT0+xt;st.length=gt.length,ot=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ot=!0);ot&&i.drawBuffers(st)}function te(R){return v!==R?(i.useProgram(R),v=R,!0):!1}let Ot={[ss]:i.FUNC_ADD,[Uh]:i.FUNC_SUBTRACT,[Fh]:i.FUNC_REVERSE_SUBTRACT};Ot[Oh]=i.MIN,Ot[Bh]=i.MAX;let ve={[zh]:i.ZERO,[_r]:i.ONE,[kh]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[qh]:i.SRC_ALPHA_SATURATE,[Wh]:i.DST_COLOR,[Gh]:i.DST_ALPHA,[Vh]:i.ONE_MINUS_SRC_COLOR,[Bs]:i.ONE_MINUS_SRC_ALPHA,[Xh]:i.ONE_MINUS_DST_COLOR,[Hh]:i.ONE_MINUS_DST_ALPHA,[Yh]:i.CONSTANT_COLOR,[Zh]:i.ONE_MINUS_CONSTANT_COLOR,[$h]:i.CONSTANT_ALPHA,[Jh]:i.ONE_MINUS_CONSTANT_ALPHA};function me(R,$,st,ot,gt,xt,Dt,rt,Wt,Rt){if(R===es){m===!0&&(It(i.BLEND),m=!1);return}if(m===!1&&(at(i.BLEND),m=!0),R!==is){if(R!==x||Rt!==C){if((M!==ss||w!==ss)&&(i.blendEquation(i.FUNC_ADD),M=ss,w=ss),Rt)switch(R){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ns:i.blendFunc(i.ONE,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Nt("WebGLState: Invalid blending: ",R);break}else switch(R){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bl:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",R);break}E=null,T=null,S=null,g=null,b.set(0,0,0),L=0,x=R,C=Rt}return}gt=gt||$,xt=xt||st,Dt=Dt||ot,($!==M||gt!==w)&&(i.blendEquationSeparate(Ot[$],Ot[gt]),M=$,w=gt),(st!==E||ot!==T||xt!==S||Dt!==g)&&(i.blendFuncSeparate(ve[st],ve[ot],ve[xt],ve[Dt]),E=st,T=ot,S=xt,g=Dt),(rt.equals(b)===!1||Wt!==L)&&(i.blendColor(rt.r,rt.g,rt.b,Wt),b.copy(rt),L=Wt),x=R,C=!1}function en(R,$){R.side===Le?It(i.CULL_FACE):at(i.CULL_FACE);let st=R.side===Ve;$&&(st=!st),le(st),R.blending===Os&&R.transparent===!1?me(es):me(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ot=R.stencilWrite;o.setTest(ot),ot&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),pn(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(R){N!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),N=R)}function nn(R){R!==Lh?(at(i.CULL_FACE),R!==U&&(R===Ol?i.cullFace(i.BACK):R===Dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),U=R}function Ge(R){R!==I&&(B&&i.lineWidth(R),I=R)}function pn(R,$,st){R?(at(i.POLYGON_OFFSET_FILL),(F!==$||W!==st)&&(F=$,W=st,a.getReversed()&&($=-$,st=-st),i.polygonOffset($,st))):It(i.POLYGON_OFFSET_FILL)}function Tn(R){R?at(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function An(R){R===void 0&&(R=i.TEXTURE0+q-1),Y!==R&&(i.activeTexture(R),Y=R)}function D(R,$,st){st===void 0&&(Y===null?st=i.TEXTURE0+q-1:st=Y);let ot=et[st];ot===void 0&&(ot={type:void 0,texture:void 0},et[st]=ot),(ot.type!==R||ot.texture!==$)&&(Y!==st&&(i.activeTexture(st),Y=st),i.bindTexture(R,$||Mt[R]),ot.type=R,ot.texture=$)}function En(){let R=et[Y];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}function dt(){try{i.texSubImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}function A(){try{i.texStorage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}function _(){try{i.texStorage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}function z(){try{i.texImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}function it(){try{i.texImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}function Q(R){return d[R]!==void 0?d[R]:i.getParameter(R)}function lt(R,$){d[R]!==$&&(i.pixelStorei(R,$),d[R]=$)}function ft(R){H.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),H.copy(R))}function K(R){nt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),nt.copy(R))}function j(R,$){let st=h.get($);st===void 0&&(st=new WeakMap,h.set($,st));let ot=st.get(R);ot===void 0&&(ot=i.getUniformBlockIndex($,R.name),i.uniformBlockBinding($,ot,ot),st.set(R,ot))}function ct(R,$,st){let gt=h.get($).get(R);c[gt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,st),c[gt]=st)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Y=null,et={},l={},c={},f=new WeakMap,p=[],v=null,m=!1,x=null,M=null,E=null,T=null,w=null,S=null,g=null,b=new Xt(0,0,0),L=0,C=!1,N=null,U=null,I=null,F=null,W=null,H.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:It,bindFramebuffer:ne,getBoundFramebuffer:bt,drawBuffers:Vt,useProgram:te,setBlending:me,setMaterial:en,setFlipSided:le,setCullFace:nn,setLineWidth:Ge,setPolygonOffset:pn,setScissorTest:Tn,activeTexture:An,bindTexture:D,unbindTexture:En,compressedTexImage2D:_e,compressedTexImage3D:ye,texImage2D:z,texImage3D:it,pixelStorei:lt,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:ct,texStorage2D:A,texStorage3D:_,texSubImage2D:dt,texSubImage3D:Ne,compressedTexSubImage2D:Lt,compressedTexSubImage3D:kt,scissor:ft,viewport:K,reset:wt}}function hx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new $t,u=new WeakMap,d=new Set,l,f=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,_){return m?new OffscreenCanvas(A,_):lr("canvas")}function M(A,_,z){let it=1,Q=kt(A);if((Q.width>z||Q.height>z)&&(it=z/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let lt=Math.floor(it*Q.width),ft=Math.floor(it*Q.height);l===void 0&&(l=x(lt,ft));let K=_?x(lt,ft):l;return K.width=lt,K.height=ft,K.getContext("2d").drawImage(A,0,0,lt,ft),Ut("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+lt+"x"+ft+")."),K}else return"data"in A&&Ut("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function E(A){return A.type===Ke&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,_,z,it,Q,lt=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ft;it&&(ft=t.get("EXT_texture_norm16"),ft||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=_;if(_===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8),z===i.UNSIGNED_SHORT&&ft&&(K=ft.R16_EXT),z===i.SHORT&&ft&&(K=ft.R16_SNORM_EXT)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),_===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8),z===i.UNSIGNED_SHORT&&ft&&(K=ft.RG16_EXT),z===i.SHORT&&ft&&(K=ft.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),_===i.RGB&&(z===i.UNSIGNED_SHORT&&ft&&(K=ft.RGB16_EXT),z===i.SHORT&&ft&&(K=ft.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),_===i.RGBA){let j=lt?ar:Qt.getTransfer(Q);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=j===re?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ft&&(K=ft.RGBA16_EXT),z===i.SHORT&&ft&&(K=ft.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function g(A,_){let z;return A?_===null||_===_n||_===rs?z=i.DEPTH24_STENCIL8:_===Ke?z=i.DEPTH32F_STENCIL8:_===zs&&(z=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===_n||_===rs?z=i.DEPTH_COMPONENT24:_===Ke?z=i.DEPTH_COMPONENT32F:_===zs&&(z=i.DEPTH_COMPONENT16),z}function b(A,_){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==we&&A.minFilter!==ue?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function L(A){let _=new WeakRef(A);n.get(A).__ref=_,p.add(_),v.register(A,_,_)}function C(A){let _=n.get(A).__ref;_!==void 0&&(p.delete(_),v.unregister(_))}function N(A){I(A.target)}function U(A){F(A.target)}function I(A){A.removeEventListener("dispose",N),C(A),q(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function F(A){A.removeEventListener("dispose",U),C(A),Z(A)}function W(){for(let A of p){let _=A.deref();_!==void 0&&(_.isRenderTarget===!0?F(_):I(_))}p.clear(),d.clear()}function q(A){let _=n.get(A);if(_.__webglInit===void 0)return;let z=A.source,it=f.get(z);if(it){let Q=it[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(A),Object.keys(it).length===0&&f.delete(z)}n.remove(A)}function B(A){let _=n.get(A);i.deleteTexture(_.__webglTexture);let z=A.source,it=f.get(z);delete it[_.__cacheKey],a.memory.textures--}function Z(A){let _=n.get(A);_.__depthDisposeCallback&&_.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&I(z),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let lt=0;lt<_.__webglFramebuffer[Q].length;lt++)i.deleteFramebuffer(_.__webglFramebuffer[Q][lt]);else i.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[Q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let it=A.textures;for(let Q=0,lt=it.length;Q<lt;Q++){let ft=n.get(it[Q]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(it[Q])}n.remove(A)}let O=0;function Y(){O=0}function et(){return O}function J(A){O=A}function St(){let A=O;return A>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,A}function H(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.mipmapsAutoUpdate),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function nt(A,_){let z=n.get(A);if(A.isVideoTexture&&Ne(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let it=A.image;if(it===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{me(z,A,_);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function ht(A,_){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){me(z,A,_);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function Mt(A,_){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){me(z,A,_);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function at(A,_){let z=n.get(A);if(A.version>0&&z.__version!==A.version){en(z,A,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}let It={[xi]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},ne={[we]:i.NEAREST,[$a]:i.NEAREST_MIPMAP_NEAREST,[Jl]:i.NEAREST_MIPMAP_LINEAR,[ue]:i.LINEAR,[Qh]:i.LINEAR_MIPMAP_NEAREST,[un]:i.LINEAR_MIPMAP_LINEAR},bt={[iu]:i.NEVER,[rc]:i.ALWAYS,[su]:i.LESS,[Rr]:i.LEQUAL,[ru]:i.EQUAL,[sc]:i.GEQUAL,[au]:i.GREATER,[ou]:i.NOTEQUAL};function Vt(A,_){let z=_.magFilter,it=_.minFilter;if(_.type===Ke&&_.format!==ti&&_.format!==ii&&t.has("OES_texture_float_linear")===!1&&((z!==we||it!==we&&it!==$a)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=we,it=it!==we&&it!==ue&&_.mipmaps.length>0?$a:we),i.texParameteri(A,i.TEXTURE_WRAP_S,It[_.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,It[_.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,It[_.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ne[z]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ne[it]),_.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,bt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===we||_.minFilter!==Jl&&_.minFilter!==un||_.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function te(A,_){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",N),L(_));let it=_.source,Q=f.get(it);Q===void 0&&(Q={},f.set(it,Q));let lt=H(_);if(lt!==A.__cacheKey){Q[lt]===void 0&&(Q[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[lt].usedTimes++;let ft=Q[A.__cacheKey];ft!==void 0&&(Q[A.__cacheKey].usedTimes--,ft.usedTimes===0&&B(_)),A.__cacheKey=lt,A.__webglTexture=Q[lt].texture}return z}function Ot(A,_,z){return Math.floor(Math.floor(A/z)/_)}function ve(A,_,z,it){let lt=A.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,z,it,_.data);else{lt.sort((wt,R)=>wt.start-R.start);let ft=0;for(let wt=1;wt<lt.length;wt++){let R=lt[ft],$=lt[wt],st=R.start+R.count,ot=Ot($.start,_.width,4),gt=Ot(R.start,_.width,4);$.start<=st+1&&ot===gt&&Ot($.start+$.count-1,_.width,4)===ot?R.count=Math.max(R.count,$.start+$.count-R.start):(++ft,lt[ft]=$)}lt.length=ft+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let wt=0,R=lt.length;wt<R;wt++){let $=lt[wt],st=Math.floor($.start/4),ot=Math.ceil($.count/4),gt=st%_.width,xt=Math.floor(st/_.width),Dt=ot,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,gt,xt,Dt,rt,z,it,_.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function me(A,_,z){let it=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(it=i.TEXTURE_3D);let Q=te(A,_),lt=_.source;e.bindTexture(it,A.__webglTexture,i.TEXTURE0+z);let ft=n.get(lt);if(lt.version!==ft.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let rt=Qt.getPrimaries(Qt.workingColorSpace),Wt=_.colorSpace===bi?null:Qt.getPrimaries(_.colorSpace),Rt=_.colorSpace===bi||rt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let j=M(_.image,!1,s.maxTextureSize);j=Lt(_,j);let ct=r.convert(_.format,_.colorSpace),wt=r.convert(_.type),R=S(_.internalFormat,ct,wt,_.normalized,_.colorSpace,_.isVideoTexture);Vt(it,_);let $,st=_.mipmaps,ot=_.isVideoTexture!==!0,gt=ft.__version===void 0||Q===!0,xt=lt.dataReady,Dt=b(_,j);if(_.isDepthTexture)R=g(_.format===ii,_.type),gt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,R,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,R,j.width,j.height,0,ct,wt,null));else if(_.isDataTexture)if(st.length>0){ot&&gt&&e.texStorage2D(i.TEXTURE_2D,Dt,R,st[0].width,st[0].height);for(let rt=0,Wt=st.length;rt<Wt;rt++)$=st[rt],ot?xt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,ct,wt,$.data):e.texImage2D(i.TEXTURE_2D,rt,R,$.width,$.height,0,ct,wt,$.data);_.generateMipmaps=!1}else ot?(gt&&e.texStorage2D(i.TEXTURE_2D,Dt,R,j.width,j.height),xt&&ve(_,j,ct,wt)):e.texImage2D(i.TEXTURE_2D,0,R,j.width,j.height,0,ct,wt,j.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ot&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,R,st[0].width,st[0].height,j.depth);for(let rt=0,Wt=st.length;rt<Wt;rt++)if($=st[rt],_.format!==je)if(ct!==null)if(ot){if(xt)if(_.layerUpdates.size>0){let Rt=fc($.width,$.height,_.format,_.type);for(let vt of _.layerUpdates){let Yt=$.data.subarray(vt*Rt/$.data.BYTES_PER_ELEMENT,(vt+1)*Rt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,vt,$.width,$.height,1,ct,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,j.depth,ct,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,R,$.width,$.height,j.depth,0,$.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,j.depth,ct,wt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,R,$.width,$.height,j.depth,0,ct,wt,$.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ot&&gt&&e.texStorage2D(i.TEXTURE_2D,Dt,R,st[0].width,st[0].height);for(let rt=0,Wt=st.length;rt<Wt;rt++)$=st[rt],_.format!==je?ct!==null?ot?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,ct,$.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,R,$.width,$.height,0,$.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?xt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,ct,wt,$.data):e.texImage2D(i.TEXTURE_2D,rt,R,$.width,$.height,0,ct,wt,$.data)}else if(_.isDataArrayTexture)if(ot){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,R,j.width,j.height,j.depth),xt)if(_.layerUpdates.size>0){let rt=fc(j.width,j.height,_.format,_.type);for(let Wt of _.layerUpdates){let Rt=j.data.subarray(Wt*rt/j.data.BYTES_PER_ELEMENT,(Wt+1)*rt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,j.width,j.height,1,ct,wt,Rt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ct,wt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,R,j.width,j.height,j.depth,0,ct,wt,j.data);else if(_.isData3DTexture)ot?(gt&&e.texStorage3D(i.TEXTURE_3D,Dt,R,j.width,j.height,j.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ct,wt,j.data)):e.texImage3D(i.TEXTURE_3D,0,R,j.width,j.height,j.depth,0,ct,wt,j.data);else if(_.isFramebufferTexture){if(gt)if(ot)e.texStorage2D(i.TEXTURE_2D,Dt,R,j.width,j.height);else{let rt=j.width,Wt=j.height;for(let Rt=0;Rt<Dt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,R,rt,Wt,0,ct,wt,null),rt>>=1,Wt>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==rt){rt.appendChild(j),d.add(_),rt.onpaint=Yt=>{let Ce=Yt.changedElements;for(let Nn of d)Ce.includes(Nn.image)&&(Nn.needsUpdate=!0)},rt.requestPaint();return}let Wt;try{Wt=rt.getElementImageDefaultSize(j)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;rt.requestPaint();return}let Rt=Math.ceil(Wt.width),vt=Math.ceil(Wt.height);if(Rt===0||vt===0)return;(gt||A.__width!==Rt||A.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Rt,A.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Rt,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(ot&&gt){let rt=kt(st[0]);e.texStorage2D(i.TEXTURE_2D,Dt,R,rt.width,rt.height)}for(let rt=0,Wt=st.length;rt<Wt;rt++)$=st[rt],ot?xt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ct,wt,$):e.texImage2D(i.TEXTURE_2D,rt,R,ct,wt,$);_.generateMipmaps=!1}else if(ot){if(gt){let rt=kt(j);e.texStorage2D(i.TEXTURE_2D,Dt,R,rt.width,rt.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,wt,j)}else e.texImage2D(i.TEXTURE_2D,0,R,ct,wt,j);E(_)&&_.mipmapsAutoUpdate===!0&&T(it),ft.__version=lt.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function en(A,_,z){if(_.image.length!==6)return;let it=te(A,_),Q=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);let lt=n.get(Q);if(Q.version!==lt.__version||it===!0){e.activeTexture(i.TEXTURE0+z);let ft=Qt.getPrimaries(Qt.workingColorSpace),K=_.colorSpace===bi?null:Qt.getPrimaries(_.colorSpace),j=_.colorSpace===bi||ft===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ct=_.isCompressedTexture||_.image[0].isCompressedTexture,wt=_.image[0]&&_.image[0].isDataTexture,R=[];for(let vt=0;vt<6;vt++)!ct&&!wt?R[vt]=M(_.image[vt],!0,s.maxCubemapSize):R[vt]=wt?_.image[vt].image:_.image[vt],R[vt]=Lt(_,R[vt]);let $=R[0],st=r.convert(_.format,_.colorSpace),ot=r.convert(_.type),gt=S(_.internalFormat,st,ot,_.normalized,_.colorSpace),xt=_.isVideoTexture!==!0,Dt=lt.__version===void 0||it===!0,rt=Q.dataReady,Wt=b(_,$);Vt(i.TEXTURE_CUBE_MAP,_);let Rt;if(_.isDepthTexture){if(gt=g(_.format===ii,_.type),Dt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,$.width,$.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,$.width,$.height,0,st,ot,null)}else if(ct){xt&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,gt,$.width,$.height);for(let vt=0;vt<6;vt++){Rt=R[vt].mipmaps;for(let Yt=0;Yt<Rt.length;Yt++){let Ce=Rt[Yt];_.format!==je?st!==null?xt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,0,0,Ce.width,Ce.height,st,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,gt,Ce.width,Ce.height,0,Ce.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,0,0,Ce.width,Ce.height,st,ot,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,gt,Ce.width,Ce.height,0,st,ot,Ce.data)}}}else{if(Rt=_.mipmaps,xt&&Dt){Rt.length>0&&Wt++;let vt=kt(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,gt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(wt){xt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,R[vt].width,R[vt].height,st,ot,R[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,R[vt].width,R[vt].height,0,st,ot,R[vt].data);for(let Yt=0;Yt<Rt.length;Yt++){let Nn=Rt[Yt].image[vt].image;xt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,0,0,Nn.width,Nn.height,st,ot,Nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,gt,Nn.width,Nn.height,0,st,ot,Nn.data)}}else{xt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,st,ot,R[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,st,ot,R[vt]);for(let Yt=0;Yt<Rt.length;Yt++){let Ce=Rt[Yt];xt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,0,0,st,ot,Ce.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,gt,st,ot,Ce.image[vt])}}}E(_)&&_.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),lt.__version=Q.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function le(A,_,z,it,Q,lt){let ft=r.convert(z.format,z.colorSpace),K=r.convert(z.type),j=S(z.internalFormat,ft,K,z.normalized,z.colorSpace),ct=n.get(_),wt=n.get(z);if(wt.__renderTarget=_,!ct.__hasExternalTextures){let R=Math.max(1,_.width>>lt),$=Math.max(1,_.height>>lt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,lt,j,R,$,_.depth,0,ft,K,null):e.texImage2D(Q,lt,j,R,$,0,ft,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),dt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,Q,wt.__webglTexture,0,ye(_)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,Q,wt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nn(A,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),_.depthBuffer){let it=_.depthTexture,Q=it&&it.isDepthTexture?it.type:null,lt=g(_.stencilBuffer,Q),ft=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(_),lt,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(_),lt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,lt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,A)}else{let it=_.textures;for(let Q=0;Q<it.length;Q++){let lt=it[Q],ft=r.convert(lt.format,lt.colorSpace),K=r.convert(lt.type),j=S(lt.internalFormat,ft,K,lt.normalized,lt.colorSpace);dt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(_),j,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(_),j,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,j,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(A,_,z){let it=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(_.depthTexture);Q.__renderTarget=_;let lt=it?_.depthTexture.image[0]:_.depthTexture.image;(!Q.__webglTexture||lt.width!==_.width||lt.height!==_.height)&&(lt.width=_.width,lt.height=_.height,_.depthTexture.needsUpdate=!0),it?at(_.depthTexture,0):nt(_.depthTexture,0);let ft=Q.__webglTexture,K=ye(_),j=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ct=_.depthTexture.format===ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===ti)dt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,j,ft,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ct,j,ft,0);else if(_.depthTexture.format===ii)dt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,j,ft,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ct,j,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(A){let _=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let it=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),it){let Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=it}if(A.depthTexture&&!_.__autoAllocateDepthBuffer)if(z)for(let it=0;it<6;it++)Ge(_.__webglFramebuffer[it],A,it);else A.texture.mipmaps.length>0?Ge(_.__webglFramebuffer[0],A,0):Ge(_.__webglFramebuffer,A,0);else if(z){_.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[it]),_.__webglDepthbuffer[it]===void 0)_.__webglDepthbuffer[it]=i.createRenderbuffer(),nn(_.__webglDepthbuffer[it],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=_.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),nn(_.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tn(A,_,z){let it=n.get(A);_!==void 0&&le(it.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&pn(A)}function An(A){let _=A.texture,z=n.get(A),it=n.get(_);A.addEventListener("dispose",U),L(A);let Q=A.textures,lt=A.isWebGLCubeRenderTarget===!0,ft=Q.length>1;if(ft||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=_.version,a.memory.textures++),lt){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(_.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let j=0;j<_.mipmaps.length;j++)z.__webglFramebuffer[K][j]=i.createFramebuffer()}else z.__webglFramebuffer[K]=i.createFramebuffer()}else{if(_.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<_.mipmaps.length;K++)z.__webglFramebuffer[K]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ft)for(let K=0,j=Q.length;K<j;K++){let ct=n.get(Q[K]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&dt(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];z.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let ct=r.convert(j.format,j.colorSpace),wt=r.convert(j.type),R=S(j.internalFormat,ct,wt,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),$=ye(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,R,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,z.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),nn(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,_);for(let K=0;K<6;K++)if(_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)le(z.__webglFramebuffer[K][j],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else le(z.__webglFramebuffer[K],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(_)?T(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let K=0,j=Q.length;K<j;K++){let ct=Q[K],wt=n.get(ct),R=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(R=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(R,wt.__webglTexture),Vt(R,ct),le(z.__webglFramebuffer,A,ct,i.COLOR_ATTACHMENT0+K,R,0),E(ct)&&T(R)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),Vt(K,_),_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)le(z.__webglFramebuffer[j],A,_,i.COLOR_ATTACHMENT0,K,j);else le(z.__webglFramebuffer,A,_,i.COLOR_ATTACHMENT0,K,0);E(_)?T(K):_.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&pn(A)}function D(A){let _=A.textures;for(let z=0,it=_.length;z<it;z++){let Q=_[z];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let lt=w(A),ft=n.get(Q).__webglTexture;e.bindTexture(lt,ft),T(lt),e.unbindTexture()}}}let En=[];function _e(A){if(A.samples>0){if(dt(A)===!1){let _=A.textures,z=A.width,it=A.height,Q=i.COLOR_BUFFER_BIT,lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(A),K=_.length>1;if(K)for(let ct=0;ct<_.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ct=0;ct<_.length;ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ct]);let wt=n.get(_[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,z,it,0,0,z,it,Q,i.NEAREST),c===!0&&(En.length=0,En.push(i.COLOR_ATTACHMENT0+ct),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&En.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,En))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ct=0;ct<_.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ct]);let wt=n.get(_[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let _=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ye(A){return Math.min(s.maxSamples,A.samples)}function dt(A){let _=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ne(A){let _=a.render.frame;u.get(A)!==_&&(u.set(A,_),A.update())}function Lt(A,_){let z=A.colorSpace,it=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Qi&&z!==bi&&(Qt.getTransfer(z)===re?(it!==je||Q!==an)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",z)),_}function kt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=St,this.resetTextureUnits=Y,this.getTextureUnits=et,this.setTextureUnits=J,this.setTexture2D=nt,this.setTexture2DArray=ht,this.setTexture3D=Mt,this.setTextureCube=at,this.rebindTextures=Tn,this.setupRenderTarget=An,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=le,this.useMultisampledRTT=dt,this.dispose=W}function ux(i,t){function e(n,s=bi){let r,a=Qt.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kl)return i.BYTE;if(n===jl)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===_n)return i.UNSIGNED_INT;if(n===Ke)return i.FLOAT;if(n===Fe)return i.HALF_FLOAT;if(n===ec)return i.ALPHA;if(n===nc)return i.RGB;if(n===je)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===ii)return i.DEPTH_STENCIL;if(n===as)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===si)return i.RG;if(n===to)return i.RG_INTEGER;if(n===eo)return i.RGBA_INTEGER;if(n===Sr||n===br||n===wr||n===Tr)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===no||n===io||n===so||n===ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===no)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ao||n===oo||n===lo||n===co||n===ho||n===Ar||n===uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ao||n===oo)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===co)return r.COMPRESSED_R11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return r.COMPRESSED_RG11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o||n===yo||n===Mo||n===So||n===bo||n===wo||n===To||n===Ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===po)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===go)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===So)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===To)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eo||n===Ro||n===Co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Eo)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Io||n===Po||n===Er||n===Lo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hn({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,u=null,d=null,l=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new bc,x={},M=e.getContextAttributes(),E=null,T=null,w=[],S=[],g=new $t,b=null,L=null,C=new Ze;C.viewport=new oe;let N=new Ze;N.viewport=new oe;let U=[C,N],I=new Za,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let nt=w[H];return nt===void 0&&(nt=new Ns,w[H]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(H){let nt=w[H];return nt===void 0&&(nt=new Ns,w[H]=nt),nt.getGripSpace()},this.getHand=function(H){let nt=w[H];return nt===void 0&&(nt=new Ns,w[H]=nt),nt.getHandSpace()};function q(H){let nt=S.indexOf(H.inputSource);if(nt===-1)return;let ht=w[nt];ht!==void 0&&(ht.update(H.inputSource,H.frame,h||a),ht.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Z);for(let H=0;H<w.length;H++){let nt=S[H];nt!==null&&(S[H]=null,w[H].disconnect(nt))}F=null,W=null,m.reset();for(let H in x)delete x[H];if(t.setRenderTarget(E),f=null,l=null,d=null,s=null,T=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),L!==null){let H=L.camera;H.fov=L.fov,H.zoom=L.zoom,H.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(H){h=H},this.getBaseLayer=function(){return l!==null?l:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Mt=null,at=null;M.depth&&(at=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=M.stencil?ii:ti,Mt=M.stencil?rs:_n);let It={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};d=this.getBinding(),l=d.createProjectionLayer(It),s.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),T=new Pe(l.textureWidth,l.textureHeight,{format:je,type:an,depthTexture:new Hn(l.textureWidth,l.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}else{let ht={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Pe(f.framebufferWidth,f.framebufferHeight,{format:je,type:an,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(H){for(let nt=0;nt<H.removed.length;nt++){let ht=H.removed[nt],Mt=S.indexOf(ht);Mt>=0&&(S[Mt]=null,w[Mt].disconnect(ht))}for(let nt=0;nt<H.added.length;nt++){let ht=H.added[nt],Mt=S.indexOf(ht);if(Mt===-1){for(let It=0;It<w.length;It++)if(It>=S.length){S.push(ht),Mt=It;break}else if(S[It]===null){S[It]=ht,Mt=It;break}if(Mt===-1)break}let at=w[Mt];at&&at.connect(ht)}}function O(H,nt){nt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(nt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let nt=H.near,ht=H.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),I.near=N.near=C.near=nt,I.far=N.far=C.far=ht,(F!==I.near||W!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,W=I.far),I.layers.mask=H.layers.mask|6,C.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let Mt=H.parent,at=I.cameras;O(I,Mt);for(let It=0;It<at.length;It++)O(at[It],Mt);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&H.isPerspectiveCamera&&(L={camera:H,fov:H.fov,zoom:H.zoom}),Y(H,I,Mt)};function Y(H,nt,ht){ht===null?H.matrix.copy(nt.matrixWorld):(H.matrix.copy(ht.matrixWorld),H.matrix.invert(),H.matrix.multiply(nt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(nt.projectionMatrix),H.projectionMatrixInverse.copy(nt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ls*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(l===null&&f===null))return c},this.setFoveation=function(H){c=H,l!==null&&(l.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(H){return x[H]};let et=null;function J(H,nt){if(u=nt.getViewerPose(h||a),p=nt,u!==null){let ht=u.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let Mt=!1;ht.length!==I.cameras.length&&(I.cameras.length=0,Mt=!0);for(let bt=0;bt<ht.length;bt++){let Vt=ht[bt],te=null;if(f!==null)te=f.getViewport(Vt);else{let ve=d.getViewSubImage(l,Vt);te=ve.viewport,bt===0&&(t.setRenderTargetTextures(T,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(T))}let Ot=U[bt];Ot===void 0&&(Ot=new Ze,Ot.layers.enable(bt),Ot.viewport=new oe,U[bt]=Ot),Ot.matrix.fromArray(Vt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Vt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(te.x,te.y,te.width,te.height),bt===0&&(I.matrix.copy(Ot.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Mt===!0&&I.cameras.push(Ot)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let bt=d.getDepthInformation(ht[0]);bt&&bt.isValid&&bt.texture&&m.init(bt,s.renderState)}if(at&&at.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let bt=0;bt<ht.length;bt++){let Vt=ht[bt].camera;if(Vt){let te=x[Vt];te||(te=new gr,x[Vt]=te);let Ot=d.getCameraImage(Vt);te.sourceTexture=Ot}}}}for(let ht=0;ht<w.length;ht++){let Mt=S[ht],at=w[ht];Mt!==null&&at!==void 0&&at.update(Mt,nt,h||a)}et&&et(H,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),p=null}let St=new ku;St.setAnimationLoop(J),this.setAnimationLoop=function(H){et=H},this.dispose=function(){}}},px=new ae,Ju=new Bt;Ju.set(-1,0,0,0,1,0,0,0,1);function mx(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,hc(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,M,E,T){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),l(m,x),x.isMeshPhysicalMaterial&&f(m,x,T)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?c(m,x,M,E):x.isSpriteMaterial?h(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Ve&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Ve&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=t.get(x),E=M.envMap,T=M.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ju),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,M,E){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=E*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function l(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Ve&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let M=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gx(i,t,e,n){let s={},r={};function a(M,E){let T=E.program;n.uniformBlockBinding(M,T,s[M.id])}function o(M,E){let T=s[M.id];T===void 0&&(p(M),T=c(M),s[M.id]=T,M.addEventListener("dispose",m));let w=E.program;n.updateUBOMapping(M,w);let S=t.render.frame;r[M.id]!==S&&(h(M),r[M.id]=S)}function c(M){let E=i.createBuffer(),T=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function h(M){let E=s[M.id],T=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,g=T.length;S<g;S++){let b=T[S];if(Array.isArray(b))for(let L=0,C=b.length;L<C;L++)u(b[L],S,L,w);else u(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,E,T,w){if(l(M,E,T,w)===!0){let S=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let L=0;L<g.length;L++){let C=g[L],N=v(C,!0);d(C,M.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function d(M,E,T){typeof M=="number"||typeof M=="boolean"?E[T]=M:M.isMatrix3?(E[T]=M.elements[0],E[T+1]=M.elements[1],E[T+2]=M.elements[2],E[T+3]=0,E[T+4]=M.elements[3],E[T+5]=M.elements[4],E[T+6]=M.elements[5],E[T+7]=0,E[T+8]=M.elements[6],E[T+9]=M.elements[7],E[T+10]=M.elements[8],E[T+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-T),T):M.toArray(E,T)}function l(M,E,T,w){let S=M.value,g=E+"_"+T;if(Array.isArray(S)){w[g]===void 0&&(w[g]=[]);let b=w[g],L=!1;for(let C=0;C<S.length;C++)f(S[C],b,C)===!0&&(L=!0);return L}return f(S,w,g)}function f(M,E,T){if(E[T]===void 0)return typeof M=="number"||typeof M=="boolean"?E[T]=M:ArrayBuffer.isView(M)?E[T]=M.slice():E[T]=M.clone(),!0;{let w=E[T];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return E[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function p(M){let E=M.uniforms,T=0,w=16;for(let g=0,b=E.length;g<b;g++){let L=Array.isArray(E[g])?E[g]:[E[g]];for(let C=0,N=L.length;C<N;C++){let U=L[C],I=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(E[g])||Array.isArray(U.value),W=T;for(let B=0,Z=I.length;B<Z;B++){let O=I[B],Y=v(O,F),et=T%w,J=et%Y.boundary,St=et+J;T+=J,St!==0&&w-St<Y.storage&&(T+=w-St),B===0&&(W=T),T+=Y.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((T-W)/Float32Array.BYTES_PER_ELEMENT),U.__offset=W}}let S=T%w;return S>0&&(T+=w-S),M.__size=T,M.__cache={},this}function v(M,E){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(M){let E=M.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:x}}var xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function vx(){return ri===null&&(ri=new vi(xx,16,16,si,Fe),ri.name="DFG_LUT",ri.minFilter=ue,ri.magFilter=ue,ri.wrapS=Cn,ri.wrapT=Cn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var Bo=class{constructor(t={}){let{canvas:e=cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:l=!1,outputBufferType:f=an}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,m=new Set([eo,to,Qa]),x=new Set([an,_n,zs,rs,Ka,ja]),M=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,g=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,U=null,I=null,F=null,W=null;this._outputColorSpace=rn;let q=0,B=0,Z=null,O=-1,Y=null,et=new oe,J=new oe,St=null,H=new Xt(0),nt=0,ht=e.width,Mt=e.height,at=1,It=null,ne=null,bt=new oe(0,0,ht,Mt),Vt=new oe(0,0,ht,Mt),te=!1,Ot=new _i,ve=new Da,me=!1,en=!1,le=new ae,nn=new G,Ge=new oe,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tn=!1;function An(){return Z===null?at:1}let D=n;function En(y,P){return e.getContext(y,P)}let _e,ye,dt,Ne,Lt,kt,A,_,z,it,Q,lt,ft,K,j,ct,wt,R,$,st,ot,gt,xt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),D===null){let P="webgl2";if(D=En(P,y),D===null)throw En(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(y){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Nt("WebGLRenderer: "+y.message),y}function Dt(){_e=new C0(D),_e.init(),ot=new ux(D,_e),ye=new v0(D,_e,t,ot),dt=new cx(D,_e),ye.reversedDepthBuffer&&l&&dt.buffers.depth.setReversed(!0),I=D.createFramebuffer(),F=D.createFramebuffer(),W=D.createFramebuffer(),Ne=new L0(D),Lt=new $g,kt=new hx(D,_e,dt,Lt,ye,ot,Ne),A=new R0(C),_=new Pf(D),gt=new g0(D,_),z=new I0(D,_,Ne,gt),it=new N0(D,z,_,gt,Ne),R=new D0(D,ye,kt),j=new _0(Lt),Q=new Zg(C,A,_e,ye,gt,j),lt=new mx(C,Lt),ft=new Kg,K=new ix(_e),wt=new m0(C,A,dt,it,p,c),ct=new lx(C,it,ye),xt=new gx(D,Ne,ye,dt),$=new x0(D,_e,Ne),st=new P0(D,_e,Ne),Ne.programs=Q.programs,C.capabilities=ye,C.extensions=_e,C.properties=Lt,C.renderLists=ft,C.shadowMap=ct,C.state=dt,C.info=Ne}v!==an&&(L=new F0(v,e.width,e.height,o,s,r));let rt=new wc(C,D);this.xr=rt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let y=_e.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=_e.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(y){y===void 0||y===at||(at=y,this.setSize(ht,Mt,!1))},this.getSize=function(y){return y.set(ht,Mt)},this.setSize=function(y,P,X=!0){if(rt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=y,Mt=P,e.width=Math.floor(y*at),e.height=Math.floor(P*at),X===!0&&(e.style.width=y+"px",e.style.height=P+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,P)},this.getDrawingBufferSize=function(y){return y.set(ht*at,Mt*at).floor()},this.setDrawingBufferSize=function(y,P,X){ht=y,Mt=P,at=X,e.width=Math.floor(y*X),e.height=Math.floor(P*X),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,P)},this.setEffects=function(y){if(v===an){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let P=0;P<y.length;P++)if(y[P].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(et)},this.getViewport=function(y){return y.copy(bt)},this.setViewport=function(y,P,X,k){y.isVector4?bt.set(y.x,y.y,y.z,y.w):bt.set(y,P,X,k),dt.viewport(et.copy(bt).multiplyScalar(An()).round())},this.getScissor=function(y){return y.copy(Vt)},this.setScissor=function(y,P,X,k){y.isVector4?Vt.set(y.x,y.y,y.z,y.w):Vt.set(y,P,X,k),dt.scissor(J.copy(Vt).multiplyScalar(An()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(y){dt.setScissorTest(te=y)},this.setOpaqueSort=function(y){It=y},this.setTransparentSort=function(y){ne=y},this.getClearColor=function(y){return y.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(y=!0,P=!0,X=!0){let k=0;if(y){let V=!1;if(Z!==null){let pt=Z.texture.format;V=m.has(pt)}if(V){let pt=Z.texture.type,Tt=x.has(pt),mt=wt.getClearColor(),yt=wt.getClearAlpha(),Pt=mt.r,Ft=mt.g,jt=mt.b;Tt?(M[0]=Pt,M[1]=Ft,M[2]=jt,M[3]=yt,D.clearBufferuiv(D.COLOR,0,M)):(E[0]=Pt,E[1]=Ft,E[2]=jt,E[3]=yt,D.clearBufferiv(D.COLOR,0,E))}else k|=D.COLOR_BUFFER_BIT}P&&(k|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&D.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),U=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),L!==null&&L.dispose(),wt.dispose(),ft.dispose(),K.dispose(),kt.dispose(),Lt.dispose(),A.dispose(),it.dispose(),z.dispose(),gt.dispose(),xt.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",$c),rt.removeEventListener("sessionend",Jc),Xi.stop()};function Wt(y){y.preventDefault(),ac("WebGLRenderer: Context Lost."),N=!0}function Rt(){ac("WebGLRenderer: Context Restored."),N=!1;let y=Ne.autoReset,P=ct.enabled,X=ct.autoUpdate,k=ct.needsUpdate,V=ct.type;Dt(),Ne.autoReset=y,ct.enabled=P,ct.autoUpdate=X,ct.needsUpdate=k,ct.type=V}function vt(y){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Yt(y){let P=y.target;P.removeEventListener("dispose",Yt),Ce(P)}function Ce(y){Nn(y),Lt.remove(y)}function Nn(y){let P=Lt.get(y).programs;P!==void 0&&(P.forEach(function(X){Q.releaseProgram(X)}),(y.isShaderMaterial||y.isNodeMaterial)&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,P,X,k,V,pt){P===null&&(P=pn);let Tt=V.isMesh&&V.matrixWorld.determinantAffine()<0,mt=Cd(y,P,X,k,V);dt.setMaterial(k,Tt);let yt=X.index,Pt=1;if(k.wireframe===!0){if(yt=z.getWireframeAttribute(X),yt===void 0)return;Pt=2}let Ft=X.drawRange,jt=X.attributes.position,Et=Ft.start*Pt,Jt=(Ft.start+Ft.count)*Pt;pt!==null&&(Et=Math.max(Et,pt.start*Pt),Jt=Math.min(Jt,(pt.start+pt.count)*Pt)),yt!==null?(Et=Math.max(Et,0),Jt=Math.min(Jt,yt.count)):jt!=null&&(Et=Math.max(Et,0),Jt=Math.min(Jt,jt.count));let Ee=Jt-Et;if(Ee<0||Ee===1/0)return;gt.setup(V,k,mt,X,yt);let de,he=$;if(yt!==null&&(de=_.get(yt),he=st,he.setIndex(de)),V.isMesh)k.wireframe===!0?(dt.setLineWidth(k.wireframeLinewidth*An()),he.setMode(D.LINES)):he.setMode(D.TRIANGLES);else if(V.isLine){let We=k.linewidth;We===void 0&&(We=1),dt.setLineWidth(We*An()),V.isLineSegments?he.setMode(D.LINES):V.isLineLoop?he.setMode(D.LINE_LOOP):he.setMode(D.LINE_STRIP)}else V.isPoints?he.setMode(D.POINTS):V.isSprite&&he.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))he.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let We=V._multiDrawStarts,At=V._multiDrawCounts,sn=V._multiDrawCount,se=yt?_.get(yt).bytesPerElement:1,qi=Lt.get(k).currentProgram.getUniforms();for(let Xe=0;Xe<sn;Xe++)qi.setValue(D,"_gl_DrawID",Xe),he.render(We[Xe]/se,At[Xe])}else if(V.isInstancedMesh)he.renderInstances(Et,Ee,V.count);else if(X.isInstancedBufferGeometry){let We=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,At=Math.min(X.instanceCount,We);he.renderInstances(Et,Ee,At)}else he.render(Et,Ee)};function Zc(y,P,X,k){U!==null&&y.isNodeMaterial&&U.setObject(k,y),me===!0&&j.setState(y,X,!1),y.transparent===!0&&y.side===Le&&y.forceSinglePass===!1?(y.side=Ve,y.needsUpdate=!0,js(y,P,k),y.side=ki,y.needsUpdate=!0,js(y,P,k),y.side=Le):js(y,P,k)}this.compile=function(y,P,X=null){X===null&&(X=y),U!==null&&U.renderStart(y,P,X),S=K.get(X),S.init(P),b.push(S),X.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),y!==X&&y.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),en=this.localClippingEnabled,me=j.init(this.clippingPlanes,en),me===!0&&j.setGlobalState(this.clippingPlanes,P),U!==null&&ct.render(S.state.shadowsArray,X,P);let k=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pt=V.material;if(pt)if(Array.isArray(pt))for(let Tt=0;Tt<pt.length;Tt++){let mt=pt[Tt];Zc(mt,X,P,V),k.add(mt)}else Zc(pt,X,P,V),k.add(pt)}),S=b.pop(),U!==null&&U.renderEnd(),k},this.compileAsync=function(y,P,X=null){let k=this.compile(y,P,X);return new Promise(V=>{function pt(){if(k.forEach(function(Tt){let yt=Lt.get(Tt).currentProgram;(yt===void 0||yt.isReady())&&k.delete(Tt)}),k.size===0){V(y);return}setTimeout(pt,10)}_e.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let ol=null;function Ed(y){ol&&ol(y)}function $c(){Xi.stop()}function Jc(){Xi.start()}let Xi=new ku;Xi.setAnimationLoop(Ed),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(y){ol=y,rt.setAnimationLoop(y),y===null?Xi.stop():Xi.start()},rt.addEventListener("sessionstart",$c),rt.addEventListener("sessionend",Jc),this.render=function(y,P){if(P!==void 0&&P.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(y,P);let X=rt.enabled===!0&&rt.isPresenting===!0,k=L!==null&&(Z===null||X)&&L.begin(C,Z);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(P),P=rt.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,P,Z),S=K.get(y,b.length),S.init(P),S.state.textureUnits=kt.getTextureUnits(),b.push(S),le.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?ve.setFromArrayCamera(P):Ot.setFromProjectionMatrix(le,In,P.reversedDepth),en=this.localClippingEnabled,me=j.init(this.clippingPlanes,en),w=ft.get(y,g.length),w.init(),g.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Tt=C.xr.getDepthSensingMesh();Tt!==null&&ll(Tt,P,-1/0,C.sortObjects)}ll(y,P,0,C.sortObjects),w.finish(),U!==null&&U.updateLights(S.state.lightsArray),C.sortObjects===!0&&w.sort(It,ne),Tn=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Tn&&wt.addToRenderList(w,y),this.info.autoReset===!0&&this.info.reset(),me===!0&&j.beginShadows();let V=S.state.shadowsArray;if(ct.render(V,y,P),me===!0&&j.endShadows(),(k&&L.hasRenderPass())===!1){let Tt=w.opaque,mt=w.transmissive;if(S.setupLights(),P.isArrayCamera){let yt=P.cameras;if(mt.length>0)for(let Pt=0,Ft=yt.length;Pt<Ft;Pt++){let jt=yt[Pt];jc(Tt,mt,y,jt)}Tn&&wt.render(y);for(let Pt=0,Ft=yt.length;Pt<Ft;Pt++){let jt=yt[Pt];Kc(w,y,jt,jt.viewport)}}else mt.length>0&&jc(Tt,mt,y,P),Tn&&wt.render(y),Kc(w,y,P)}Z!==null&&B===0&&(kt.updateMultisampleRenderTarget(Z),kt.updateRenderTargetMipmap(Z)),k&&L.end(C),y.isScene===!0&&y.onAfterRender(C,y,P),gt.resetDefaultState(),O=-1,Y=null,b.pop(),b.length>0?(S=b[b.length-1],kt.setTextureUnits(S.state.textureUnits),me===!0&&j.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,U!==null&&U.renderEnd()};function ll(y,P,X,k){if(y.visible===!1)return;if(y.layers.test(P.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(P);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){let Tt=P.isArrayCamera?ve:Ot;if(!y.frustumCulled||y.intersectsFrustum(Tt)){k&&Ge.setFromMatrixPosition(y.matrixWorld).applyMatrix4(le);let mt=it.update(y),yt=y.material;yt.visible&&w.push(y,mt,yt,X,Ge.z,null,P)}}else if(y.isMesh||y.isLine||y.isPoints){let Tt=P.isArrayCamera?ve:Ot;if(!y.frustumCulled||y.intersectsFrustum(Tt)){let mt=it.update(y),yt=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ge.copy(y.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ge.copy(mt.boundingSphere.center)),Ge.applyMatrix4(y.matrixWorld).applyMatrix4(le)),Array.isArray(yt)){let Pt=mt.groups;for(let Ft=0,jt=Pt.length;Ft<jt;Ft++){let Et=Pt[Ft],Jt=yt[Et.materialIndex];Jt&&Jt.visible&&w.push(y,mt,Jt,X,Ge.z,Et,P)}}else yt.visible&&w.push(y,mt,yt,X,Ge.z,null,P)}}}let pt=y.children;for(let Tt=0,mt=pt.length;Tt<mt;Tt++)ll(pt[Tt],P,X,k)}function Kc(y,P,X,k){let{opaque:V,transmissive:pt,transparent:Tt}=y;S.setupLightsView(X),me===!0&&j.setGlobalState(C.clippingPlanes,X),k&&dt.viewport(et.copy(k)),V.length>0&&Hr(V,P,X),pt.length>0&&Hr(pt,P,X),Tt.length>0&&Hr(Tt,P,X),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function jc(y,P,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[k.id]===void 0){let Et=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[k.id]=new Pe(1,1,{generateMipmaps:!0,type:Et?Fe:an,minFilter:un,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let pt=S.state.transmissionRenderTarget[k.id],Tt=k.viewport||et;pt.setSize(Tt.z*C.transmissionResolutionScale,Tt.w*C.transmissionResolutionScale);let mt=C.getRenderTarget(),yt=C.getActiveCubeFace(),Pt=C.getActiveMipmapLevel();C.setRenderTarget(pt),C.getClearColor(H),nt=C.getClearAlpha(),nt<1&&C.setClearColor(16777215,.5),C.clear(),Tn&&wt.render(X);let Ft=C.toneMapping;C.toneMapping=Ln;let jt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),S.setupLightsView(k),me===!0&&j.setGlobalState(C.clippingPlanes,k),Hr(y,X,k),kt.updateMultisampleRenderTarget(pt),kt.updateRenderTargetMipmap(pt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Jt=0,Ee=P.length;Jt<Ee;Jt++){let de=P[Jt],{object:he,geometry:We,material:At,group:sn}=de;if(At.side===Le&&he.layers.test(k.layers)){let se=At.side;At.side=Ve,At.needsUpdate=!0,Qc(he,X,k,We,At,sn),At.side=se,At.needsUpdate=!0,Et=!0}}Et===!0&&(kt.updateMultisampleRenderTarget(pt),kt.updateRenderTargetMipmap(pt))}C.setRenderTarget(mt,yt,Pt),C.setClearColor(H,nt),jt!==void 0&&(k.viewport=jt),C.toneMapping=Ft}function Hr(y,P,X){let k=P.isScene===!0?P.overrideMaterial:null;for(let V=0,pt=y.length;V<pt;V++){let Tt=y[V],{object:mt,geometry:yt,group:Pt}=Tt,Ft=Tt.material;Ft.allowOverride===!0&&k!==null&&(Ft=k),mt.layers.test(X.layers)&&Qc(mt,P,X,yt,Ft,Pt)}}function Qc(y,P,X,k,V,pt){U!==null&&V.isNodeMaterial&&U.setObject(y,V),y.onBeforeRender(C,P,X,k,V,pt),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(C,P,X,k,y,pt),V.transparent===!0&&V.side===Le&&V.forceSinglePass===!1?(V.side=Ve,V.needsUpdate=!0,C.renderBufferDirect(X,P,k,V,y,pt),V.side=ki,V.needsUpdate=!0,C.renderBufferDirect(X,P,k,V,y,pt),V.side=Le):C.renderBufferDirect(X,P,k,V,y,pt),y.onAfterRender(C,P,X,k,V,pt)}function th(y){let P=0;for(let X of y)X.texture!==null&&P++;return P}function js(y,P,X){P.isScene!==!0&&(P=pn);let k=Lt.get(y),V=S.state.lights,pt=S.state.shadowsArray,Tt=V.state.version,mt=Q.getParameters(y,V.state,pt,P,X,S.state.lightProbeGridArray),yt=Q.getProgramCacheKey(mt),Pt=k.programs;k.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,k.fog=P.fog;let Ft=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;k.envMap=A.get(y.envMap||k.environment,Ft),k.envMapRotation=k.environment!==null&&y.envMap===null?P.environmentRotation:y.envMapRotation,Pt===void 0&&(y.addEventListener("dispose",Yt),Pt=new Map,k.programs=Pt,k.programVariants=new Map);let jt=Pt.get(yt);if(jt!==void 0){if(k.currentProgram===jt&&k.lightsStateVersion===Tt)return nh(y,mt),jt}else mt.uniforms=Q.getUniforms(y),U!==null&&y.isNodeMaterial&&U.build(y,X,mt),y.onBeforeCompile(mt,C),jt=Q.acquireProgram(mt,yt),Pt.set(yt,jt),k.uniforms=mt.uniforms;let Et=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Et.clippingPlanes=j.uniform),nh(y,mt),k.needsLights=Pd(y),k.lightsStateVersion=Tt,k.needsLights&&(Et.ambientLightColor.value=V.state.ambient,Et.sunLights.value=V.state.sun,Et.sunLightShadows.value=V.state.sunShadow,Et.directionalLights.value=V.state.directional,Et.directionalLightShadows.value=V.state.directionalShadow,Et.spotLights.value=V.state.spot,Et.spotLightShadows.value=V.state.spotShadow,Et.rectAreaLights.value=V.state.rectArea,Et.ltc_1.value=V.state.rectAreaLTC1,Et.ltc_2.value=V.state.rectAreaLTC2,Et.pointLights.value=V.state.point,Et.pointLightShadows.value=V.state.pointShadow,Et.hemisphereLights.value=V.state.hemi,Et.sunShadowMatrix.value=V.state.sunShadowMatrix,Et.sunShadowCascade.value=V.state.sunShadowCascade,Et.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Et.spotLightMatrix.value=V.state.spotLightMatrix,Et.spotLightMap.value=V.state.spotLightMap,Et.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=th(S.state.lightProbeGridArray),k.currentProgram=jt,k.uniformsList=null,jt}function Rd(y,P,X,k,V){let pt=Lt.get(y),Tt=pt.currentProgram.id+","+k+","+V,mt=pt.programVariants.get(Tt);return mt===void 0?(mt=js(y,P,X),pt.programVariants.set(Tt,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=k,pt.toneMapping=V),mt}function eh(y){if(y.uniformsList===null){let P=y.currentProgram.getUniforms();y.uniformsList=Vs.seqWithValue(P.seq,y.uniforms)}return y.uniformsList}function nh(y,P){let X=Lt.get(y);X.outputColorSpace=P.outputColorSpace,X.batching=P.batching,X.batchingColor=P.batchingColor,X.instancing=P.instancing,X.instancingColor=P.instancingColor,X.instancingMorph=P.instancingMorph,X.skinning=P.skinning,X.morphTargets=P.morphTargets,X.morphNormals=P.morphNormals,X.morphColors=P.morphColors,X.morphTargetsCount=P.morphTargetsCount,X.numClippingPlanes=P.numClippingPlanes,X.numIntersection=P.numClipIntersection,X.vertexAlphas=P.vertexAlphas,X.vertexTangents=P.vertexTangents,X.toneMapping=P.toneMapping}function Cd(y,P,X,k,V){P.isScene!==!0&&(P=pn),kt.resetTextureUnits();let pt=P.fog,Tt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?P.environment:null,mt=Z===null?C.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Qt.workingColorSpace,yt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Pt=A.get(k.envMap||Tt,yt),Ft=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,jt=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Et=!!X.morphAttributes.position,Jt=!!X.morphAttributes.normal,Ee=!!X.morphAttributes.color,de=Ln;k.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(de=C.toneMapping);let he=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,We=he!==void 0?he.length:0,At=Lt.get(k),sn=S.state.lights;if(me===!0&&(en===!0||y!==Y)){let ge=y===Y&&k.id===O;j.setState(k,y,ge)}let se=!1,qi=!1;k.version===At.__version?At.needsLights&&At.lightsStateVersion!==sn.state.version||V.isBatchedMesh&&At.batching===!1||!V.isBatchedMesh&&At.batching===!0||V.isBatchedMesh&&At.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&At.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&At.instancing===!1||!V.isInstancedMesh&&At.instancing===!0||V.isSkinnedMesh&&At.skinning===!1||!V.isSkinnedMesh&&At.skinning===!0||V.isInstancedMesh&&At.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&At.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&At.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&At.instancingMorph===!1&&V.morphTexture!==null||At.envMap!==Pt||k.fog===!0&&At.fog!==pt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==j.numPlanes||At.numIntersection!==j.numIntersection)||At.vertexAlphas!==Ft||At.vertexTangents!==jt||At.morphTargets!==Et||At.morphNormals!==Jt||At.morphColors!==Ee||At.morphTargetsCount!==We||At.numLightProbeGrids!==th(S.state.lightProbeGridArray)?se=!0:(At.outputColorSpace!==mt||At.toneMapping!==de)&&(qi=!0):(se=!0,At.__version=k.version);let Xe=At.currentProgram;(se===!0||qi===!0)&&(Xe=qi===!0?Rd(k,P,V,mt,de):js(k,P,V),U&&k.isNodeMaterial&&U.onUpdateProgram(k,Xe,At));let Wr=!1,Ti=!1,Yi=!1,ee=Xe.getUniforms(),ke=At.uniforms;if(dt.useProgram(Xe.program)&&(Wr=!0,Ti=!0,Yi=!0),k.id!==O&&(O=k.id,Ti=!0),Wr||Y!==y){dt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ee.setValue(D,"projectionMatrix",y.projectionMatrix),ee.setValue(D,"viewMatrix",y.matrixWorldInverse);let Ue=ee.map.cameraPosition;Ue!==void 0&&Ue.setValue(D,nn.setFromMatrixPosition(y.matrixWorld)),ye.logarithmicDepthBuffer&&ee.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ee.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),Y!==y&&(Y=y,Ti=!0,Yi=!0)}if(At.needsLights&&(sn.state.sunShadowMap.length>0&&ee.setValue(D,"sunShadowMap",sn.state.sunShadowMap,kt),sn.state.directionalShadowMap.length>0&&ee.setValue(D,"directionalShadowMap",sn.state.directionalShadowMap,kt),sn.state.spotShadowMap.length>0&&ee.setValue(D,"spotShadowMap",sn.state.spotShadowMap,kt),sn.state.pointShadowMap.length>0&&ee.setValue(D,"pointShadowMap",sn.state.pointShadowMap,kt)),V.isSkinnedMesh){ee.setOptional(D,V,"bindMatrix"),ee.setOptional(D,V,"bindMatrixInverse");let ge=V.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),ee.setValue(D,"boneTexture",ge.boneTexture,kt))}V.isBatchedMesh&&(ee.setOptional(D,V,"batchingTexture"),ee.setValue(D,"batchingTexture",V._matricesTexture,kt),ee.setOptional(D,V,"batchingIdTexture"),ee.setValue(D,"batchingIdTexture",V._indirectTexture,kt),ee.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&ee.setValue(D,"batchingColorTexture",V._colorsTexture,kt));let Un=X.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&R.update(V,X,Xe),(Ti||At.receiveShadow!==V.receiveShadow)&&(At.receiveShadow=V.receiveShadow,ee.setValue(D,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&P.environment!==null&&(ke.envMapIntensity.value=P.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=vx()),Ti){if(ee.setValue(D,"toneMappingExposure",C.toneMappingExposure),At.needsLights&&Id(ke,Yi),pt&&k.fog===!0&&lt.refreshFogUniforms(ke,pt),lt.refreshMaterialUniforms(ke,k,at,Mt,S.state.transmissionRenderTarget[y.id]),At.needsLights&&At.numLightProbeGrids>0){let ge=T,Ue=0;for(let Jn of S.state.lightProbeGridArray)Jn.texture!==null&&(ge.textures[Ue]=Jn.texture,ge.min[Ue]=Jn.boundingBox.min,ge.max[Ue]=Jn.boundingBox.max,ge.resolution[Ue]=Jn.resolution,ge.intensity[Ue]=Jn.intensity,Ue++);for(let Jn in ge)ge[Jn].length=Ue;ke.probesSH.value=ge.textures,ke.probesMin.value=ge.min,ke.probesMax.value=ge.max,ke.probesResolution.value=ge.resolution,ke.probesIntensity.value=ge.intensity}Vs.upload(D,eh(At),ke,kt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Vs.upload(D,eh(At),ke,kt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ee.setValue(D,"center",V.center),ee.setValue(D,"modelViewMatrix",V.modelViewMatrix),ee.setValue(D,"normalMatrix",V.normalMatrix),ee.setValue(D,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let ge=k.uniformsGroups;for(let Ue=0,Jn=ge.length;Ue<Jn;Ue++){let sh=ge[Ue];xt.update(sh,Xe),xt.bind(sh,Xe)}}return Xe}function Id(y,P){y.ambientLightColor.needsUpdate=P,y.sunLights.needsUpdate=P,y.sunLightShadows.needsUpdate=P,y.directionalLights.needsUpdate=P,y.directionalLightShadows.needsUpdate=P,y.pointLights.needsUpdate=P,y.pointLightShadows.needsUpdate=P,y.spotLights.needsUpdate=P,y.spotLightShadows.needsUpdate=P,y.rectAreaLights.needsUpdate=P,y.hemisphereLights.needsUpdate=P}function Pd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(y,P,X){let k=Lt.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Lt.get(y.texture).__webglTexture=P,Lt.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,P){let X=Lt.get(y);X.__webglFramebuffer=P,X.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(y,P=0,X=0){Z=y,q=P,B=X;let k=null,V=!1,pt=!1;if(y){let mt=Lt.get(y);if(mt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(D.FRAMEBUFFER,mt.__webglFramebuffer),et.copy(y.viewport),J.copy(y.scissor),St=y.scissorTest,dt.viewport(et),dt.scissor(J),dt.setScissorTest(St),O=-1;return}else if(mt.__webglFramebuffer===void 0)kt.setupRenderTarget(y);else if(mt.__hasExternalTextures)kt.rebindTextures(y,Lt.get(y.texture).__webglTexture,Lt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ft=y.depthTexture;if(mt.__boundDepthTexture!==Ft){if(Ft!==null&&Lt.has(Ft)&&(y.width!==Ft.image.width||y.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(y)}}let yt=y.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(pt=!0);let Pt=Lt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Pt[P])?k=Pt[P][X]:k=Pt[P],V=!0):y.samples>0&&kt.useMultisampledRTT(y)===!1?k=Lt.get(y).__webglMultisampledFramebuffer:Array.isArray(Pt)?k=Pt[X]:k=Pt,et.copy(y.viewport),J.copy(y.scissor),St=y.scissorTest}else et.copy(bt).multiplyScalar(at).round(),J.copy(Vt).multiplyScalar(at).round(),St=te;if(X!==0&&(k=I),dt.bindFramebuffer(D.FRAMEBUFFER,k)&&dt.drawBuffers(y,k),dt.viewport(et),dt.scissor(J),dt.setScissorTest(St),V){let mt=Lt.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,mt.__webglTexture,X)}else if(pt){let mt=P;for(let yt=0;yt<y.textures.length;yt++){let Pt=Lt.get(y.textures[yt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+yt,Pt.__webglTexture,X,mt)}}else if(y!==null&&X!==0){let mt=Lt.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mt.__webglTexture,X)}O=-1};function ih(y){let P=Lt.get(y);return(P.__readFormat!==y.format||P.__readType!==y.type)&&(P.__readFormat=y.format,P.__readType=y.type,P.__formatReadable=ye.textureFormatReadable(y.format),P.__typeReadable=ye.textureTypeReadable(y.type)),P}this.readRenderTargetPixels=function(y,P,X,k,V,pt,Tt,mt=0){if(!(y&&y.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Lt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt){let Pt=dt.getBoundFramebuffer(D.READ_FRAMEBUFFER);dt.bindFramebuffer(D.READ_FRAMEBUFFER,yt);try{let Ft=y.textures[mt],jt=Ft.format,Et=Ft.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+mt);let Jt=ih(Ft);if(Jt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=y.width-k&&X>=0&&X<=y.height-V&&D.readPixels(P,X,k,V,ot.convert(jt),ot.convert(Et),pt)}finally{dt.bindFramebuffer(D.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(y,P,X,k,V,pt,Tt,mt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Lt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(P>=0&&P<=y.width-k&&X>=0&&X<=y.height-V){let Pt=dt.getBoundFramebuffer(D.READ_FRAMEBUFFER);dt.bindFramebuffer(D.READ_FRAMEBUFFER,yt);let Ft=y.textures[mt],jt=Ft.format,Et=Ft.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+mt);let Jt=ih(Ft);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ee),D.bufferData(D.PIXEL_PACK_BUFFER,pt.byteLength,D.STREAM_READ),D.readPixels(P,X,k,V,ot.convert(jt),ot.convert(Et),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(D.READ_FRAMEBUFFER,Pt);let de=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await uu(D,de,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ee),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ee),D.deleteSync(de),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,P=null,X=0){let k=Math.pow(2,-X),V=Math.floor(y.image.width*k),pt=Math.floor(y.image.height*k),Tt=P!==null?P.x:0,mt=P!==null?P.y:0;kt.setTexture2D(y,0),dt.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Tt,mt,V,pt),dt.unbindTexture()},this.copyTextureToTexture=function(y,P,X=null,k=null,V=0,pt=0){let Tt,mt,yt,Pt,Ft,jt,Et,Jt,Ee,de=y.isCompressedTexture?y.mipmaps[pt]:y.image;if(X!==null)Tt=X.max.x-X.min.x,mt=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Pt=X.min.x,Ft=X.min.y,jt=X.isBox3?X.min.z:0;else{let ee=Math.pow(2,-V);Tt=Math.floor(y.width*ee),mt=Math.floor(y.height*ee),y.isDataArrayTexture?yt=de.depth:y.isData3DTexture?yt=Math.floor(de.depth*ee):yt=1,Pt=0,Ft=0,jt=0}k!==null?(Et=k.x,Jt=k.y,Ee=k.z):(Et=0,Jt=0,Ee=0);let he=ot.convert(P.format),We=ot.convert(P.type),At;P.isData3DTexture?(kt.setTexture3D(P,0),At=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(kt.setTexture2DArray(P,0),At=D.TEXTURE_2D_ARRAY):(kt.setTexture2D(P,0),At=D.TEXTURE_2D),dt.activeTexture(D.TEXTURE0),dt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),dt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),dt.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let sn=dt.getParameter(D.UNPACK_ROW_LENGTH),se=dt.getParameter(D.UNPACK_IMAGE_HEIGHT),qi=dt.getParameter(D.UNPACK_SKIP_PIXELS),Xe=dt.getParameter(D.UNPACK_SKIP_ROWS),Wr=dt.getParameter(D.UNPACK_SKIP_IMAGES);dt.pixelStorei(D.UNPACK_ROW_LENGTH,de.width),dt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de.height),dt.pixelStorei(D.UNPACK_SKIP_PIXELS,Pt),dt.pixelStorei(D.UNPACK_SKIP_ROWS,Ft),dt.pixelStorei(D.UNPACK_SKIP_IMAGES,jt);let Ti=y.isDataArrayTexture||y.isData3DTexture,Yi=P.isDataArrayTexture||P.isData3DTexture;if(y.isDepthTexture){let ee=Lt.get(y),ke=Lt.get(P),Un=Lt.get(ee.__renderTarget),ge=Lt.get(ke.__renderTarget);dt.bindFramebuffer(D.READ_FRAMEBUFFER,Un.__webglFramebuffer),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ue=0;Ue<yt;Ue++)Ti&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.get(y).__webglTexture,V,jt+Ue),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.get(P).__webglTexture,pt,Ee+Ue)),D.blitFramebuffer(Pt,Ft,Pt+Tt,Ft+mt,Et,Jt,Et+Tt,Jt+mt,D.DEPTH_BUFFER_BIT,D.NEAREST);dt.bindFramebuffer(D.READ_FRAMEBUFFER,null),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||Lt.has(y)){let ee=Lt.get(y),ke=Lt.get(P);dt.bindFramebuffer(D.READ_FRAMEBUFFER,F),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,W);for(let Un=0;Un<yt;Un++)Ti?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ee.__webglTexture,V,jt+Un):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ee.__webglTexture,V),Yi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ke.__webglTexture,pt,Ee+Un):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ke.__webglTexture,pt),V!==0?D.blitFramebuffer(Pt,Ft,Pt+Tt,Ft+mt,Et,Jt,Et+Tt,Jt+mt,D.COLOR_BUFFER_BIT,D.NEAREST):Yi?D.copyTexSubImage3D(At,pt,Et,Jt,Ee+Un,Pt,Ft,Tt,mt):D.copyTexSubImage2D(At,pt,Et,Jt,Pt,Ft,Tt,mt);dt.bindFramebuffer(D.READ_FRAMEBUFFER,null),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Yi?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(At,pt,Et,Jt,Ee,Tt,mt,yt,he,We,de.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(At,pt,Et,Jt,Ee,de.width,de.height,yt,he,de.data):D.texSubImage3D(At,pt,Et,Jt,Ee,Tt,mt,yt,he,We,de):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pt,Et,Jt,Tt,mt,he,We,de.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pt,Et,Jt,de.width,de.height,he,de.data):D.texSubImage2D(D.TEXTURE_2D,pt,Et,Jt,Tt,mt,he,We,de);dt.pixelStorei(D.UNPACK_ROW_LENGTH,sn),dt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,se),dt.pixelStorei(D.UNPACK_SKIP_PIXELS,qi),dt.pixelStorei(D.UNPACK_SKIP_ROWS,Xe),dt.pixelStorei(D.UNPACK_SKIP_IMAGES,Wr),pt===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(At),dt.unbindTexture()},this.initRenderTarget=function(y){Lt.get(y).__webglFramebuffer===void 0&&kt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?kt.setTextureCube(y,0):y.isData3DTexture?kt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?kt.setTexture2DArray(y,0):kt.setTexture2D(y,0),dt.unbindTexture()},this.resetState=function(){q=0,B=0,Z=null,dt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var qt={uFl:{value:new oe(0,0,0,0)},uLC:{value:-999},uT:{value:0},uSun:{value:new G(.5,.5,.5)},uSunC:{value:new Xt(1,.9,.7)},uSkyU:{value:new Xt(.3,.5,.8)},uSkyH:{value:new Xt(.7,.75,.8)},uGnd:{value:new Xt(.12,.13,.11)},uFogC:{value:new Xt(.6,.68,.75)},uFogS:{value:new Xt(1,.8,.55)},uFogD:{value:1/5200},uSky:{value:null},uShM:{value:new ae},uSh:{value:null},uShOn:{value:1},uShP:{value:1/2048},uFlow:{value:null},uTide:{value:0},uVor:{value:Array.from({length:8},()=>new oe(0,0,1,0))},uWake:{value:null},uWakeA:{value:new oe(0,0,1024,0)},uWave:{value:null},uChop:{value:1},uExp:{value:1}},fe=`
precision highp float;precision highp int;precision highp sampler2DArray;precision highp sampler2DShadow;
uniform float uT;uniform vec3 uSun,uSunC,uSkyU,uSkyH,uGnd,uFogC,uFogS;uniform float uFogD;uniform vec4 uFl;vec3 flash(vec3 w,vec3 n){vec3 d=uFl.xyz-w;float q=dot(d,d);return vec3(1.,.50,.17)*uFl.w*max(dot(n,d/sqrt(q+.01))*.65+.35,0.)/(1.+q*.014);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}
vec3 haze(vec3 c,vec3 w){vec3 d=w-cameraPosition;float L=length(d);d/=L;float hh=max(cameraPosition.y,0.);float k=190.;
 float od=uFogD*exp(-hh/k)*(abs(d.y)<1e-3?L:(1.-exp(-d.y*L/k))*k/d.y);float f=1.-exp(-max(od,0.)-uFogD*.12*L);
 float s=max(dot(d,uSun),0.);vec3 fc=uFogC+uFogS*(pow(s,6.)*.55+pow(s,40.)*.5);return mix(c,fc,clamp(f,0.,1.));}
vec3 amb(vec3 n){float u=n.y*.5+.5;return u<.5?mix(uGnd,uSkyH*.62,u*2.):mix(uSkyH*.62,uSkyU,u*2.-1.);}
`,hs=`
uniform mat4 uShM;uniform sampler2DShadow uSh;uniform float uShOn,uShP;
float shadow(vec3 w,vec3 n){if(uShOn<.5)return 1.;vec4 q=uShM*vec4(w+n*.12,1.);vec3 p=q.xyz*.5+.5;vec2 e=abs(p.xy-.5);float ed=max(e.x,e.y);if(ed>.495||p.z>1.)return 1.;
 float s=0.,r=uShP*1.3;p.z-=.0009;s+=texture(uSh,p+vec3(-r,-r*.4,0));s+=texture(uSh,p+vec3(r*.4,-r,0));s+=texture(uSh,p+vec3(r,r*.4,0));s+=texture(uSh,p+vec3(-r*.4,r,0));return mix(s*.25,1.,smoothstep(.42,.495,ed));}
`,Ws=`
uniform sampler2D uFlow;uniform float uTide;uniform vec4 uVor[8];
vec2 flowAt(vec2 p){vec2 v=texture(uFlow,p/10240.+.5+.5/257.).xy*uTide;
 for(int i=0;i<8;i++){vec4 w=uVor[i];if(abs(w.w)<.01)continue;vec2 d=p-w.xy;float r=length(d)/w.z;if(r>3.)continue;v+=vec2(-d.y,d.x)/w.z*w.w*exp(-r*r*.9)*1.6-d/w.z*abs(w.w)*.22*exp(-r*r*.7);}return v;}
`;function De(i){return new hn({glslVersion:os,...i,uniforms:{...qt,...i.uniforms||{}}})}var Ku=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i});function ju(i){let t=document.createElement("canvas");t.width=i.width,t.height=i.height;let e=t.getContext("2d",{willReadFrequently:!0});return e.drawImage(i,0,0),e.getImageData(0,0,t.width,t.height)}function Lr(i,t,e,n=4){let s=ju(i),r=i.height/t,a=new Pi(new Uint8Array(s.data.buffer),t,t,r);return a.format=je,a.wrapS=a.wrapT=xi,a.minFilter=un,a.magFilter=ue,a.generateMipmaps=!0,a.anisotropy=n,e&&(a.colorSpace=rn),a.needsUpdate=!0,a}function Qu(i){let t=ju(i).data,e=256,n=new Uint8Array(e*e*4*32),s=i.width;for(let a=0;a<32;a++){let o=(a>>3)*e,c=(a&7)*e;for(let h=0;h<e;h++){let u=((o+h)*s+c)*4;n.set(t.subarray(u,u+e*4),(a*e+h)*e*4)}}let r=new Pi(n,e,e,32);return r.format=je,r.wrapS=r.wrapT=xi,r.minFilter=un,r.magFilter=ue,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}async function td(i){return new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}var ed="out vec3 vD;void main(){vD=position;gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.)).xyww;}",_x=fe+`in vec3 vD;out vec4 o;uniform float uCl;
float cd(vec2 q){float b=fbm(q),e=abs(fbm(q*2.3+4.)*2.-1.);return smoothstep(1.-uCl,1.-uCl+.24,b+.10-e*.17);}
void main(){vec3 d=normalize(vD);float y=max(d.y,0.),s=max(dot(d,uSun),0.),lo=1.-smoothstep(0.,.45,uSun.y);
 vec3 zen=mix(vec3(.040,.095,.175),vec3(.035,.07,.14),lo),hor=mix(vec3(.42,.52,.58),vec3(.66,.54,.44),lo*.8);
 vec3 c=mix(hor,zen,1.-exp(-y*3.1));vec2 hs=normalize(d.xz+1e-4),ss=normalize(uSun.xz+1e-4);float az=dot(hs,ss)*.5+.5;
 c*=mix(.72,1.28,az*az);c+=uSunC*(.30*pow(s,6.)+.55*pow(s,40.)+1.6*pow(s,420.))*vec3(1.,.78,.5)*.40;
 if(d.y>.003){ // \uBB49\uAC8C\uAD6C\uB984: \uD574 \uCABD\uC73C\uB85C \uB2E4\uC12F \uAC78\uC74C \uC9DA\uC5B4 \uAC00\uBA70 \uADF8\uB298\uC744 \uC148\uD568
  vec2 q=d.xz/(d.y+.10)*.62+vec2(3.4,7.9);q+=(vec2(fbm(q*1.7),fbm(q*1.7+9.))-.5)*.55;float n=cd(q);
  if(n>.004){float a=0.,st=.05;vec2 u=q;for(int i=0;i<5;i++){u+=ss*st;a+=cd(u)*st;st*=1.35;}
   float lit=exp(-a*6.5),pw=1.-exp(-n*3.);vec3 dk=mix(vec3(.105,.125,.155),vec3(.20,.175,.165),lo*.6),lt=uSunC*vec3(.40,.385,.37);
   vec3 cc=dk*(1.25-.55*n)+lt*lit*(.28+.72*pw)*(.55+.45*az)+uSunC*pow(s,8.)*exp(-n*2.6)*1.1;
   float far=smoothstep(.0,.20,d.y);c=mix(c,mix(c*1.05,cc,.35+.65*far),smoothstep(0.,.5,n)*smoothstep(.0,.05,d.y)*.96);}}
 vec3 hz=uFogC+uFogS*(pow(s,6.)*.55+pow(s,40.)*.5);c=mix(hz,c,smoothstep(-.01,.11,d.y));o=vec4(c,1.);}`,yx=fe+"in vec3 vD;out vec4 o;uniform samplerCube uSky;void main(){vec3 d=normalize(vD);vec3 c=textureLod(uSky,vec3(d.x,max(d.y,.0),d.z),0.).rgb;float s=dot(d,uSun);c+=uSunC*smoothstep(.99985,.99996,s)*26.*smoothstep(-.01,.02,d.y);o=vec4(c,1.);}",Vo=class{constructor(t,e){this.R=t;let n=new Ui(2,2,2);this.m=De({vertexShader:ed,fragmentShader:_x,side:Ve,depthTest:!1,depthWrite:!1,uniforms:{uCl:{value:.46}}}),this.s=new Pn;let s=new ie(n,this.m);s.frustumCulled=!1,this.s.add(s),this.rt=new cs(e,{type:Fe,generateMipmaps:!0,minFilter:un}),this.cc=new zi(.1,10,this.rt),qt.uSky.value=this.rt.texture,this.mesh=new ie(n,De({vertexShader:ed,fragmentShader:yx,side:Ve,depthWrite:!1,depthFunc:Ii})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.last=-9}set(t){if(Math.abs(t-this.last)<.045)return;Math.abs(t-this.last)>.3&&(this.done=0),this.last=t;let e=34.57*Math.PI/180,n=-12.4*Math.PI/180,s=(t-12.2)*15*Math.PI/180,r=Math.sin(e)*Math.sin(n)+Math.cos(e)*Math.cos(n)*Math.cos(s),a=Math.asin(r),o=Math.acos(Math.min(1,Math.max(-1,(Math.sin(n)-r*Math.sin(e))/(Math.cos(a)*Math.cos(e)))));s>0&&(o=2*Math.PI-o);let c=Math.max(.06,a*.5);qt.uSun.value.set(Math.sin(o)*Math.cos(c),Math.sin(c),-Math.cos(o)*Math.cos(c)).normalize();let h=Math.min(1,Math.max(0,(c-.05)/.42)),u=cc.smoothstep(h,0,1);qt.uSunC.value.setRGB(3.5,2.35+.75*u,1.3+1.35*u).multiplyScalar(.7+.42*u),qt.uSkyU.value.setRGB(.25+.04*u,.35+.06*u,.5+.08*u),qt.uSkyH.value.setRGB(.66-.06*u,.54+.04*u,.51+.11*u),qt.uGnd.value.setRGB(.055,.062,.06),qt.uFogC.value.setRGB(.46-.04*u,.5+.01*u,.55+.05*u),qt.uFogS.value.setRGB(1.15,.72,.38).multiplyScalar(1.2-.45*u),this.done?this.q=[0,1,2,4,5]:(this.cc.update(this.R,this.s),this.done=1,this.q=null)}tick(){if(!this.q||!this.q.length)return;let t=this.q.shift(),e=this.R,n=e.getRenderTarget();this.rt.texture.generateMipmaps=!this.q.length,this.cc.children[t].updateMatrixWorld(),e.setRenderTarget(this.rt,t),e.render(this.s,this.cc.children[t]),e.setRenderTarget(n)}};var Wn=513,yn=5120,Se=257,nd=20480,Go=class{constructor(t){let e=new Uint16Array(t.buffer,0,Wn*Wn),n=new Uint16Array(t.buffer,Wn*Wn*2,Se*Se),s=new Int16Array(t.buffer,(Wn*Wn+Se*Se)*2,Se*Se*2);this.h=Float32Array.from(e,o=>o*.02-60),this.fh=Float32Array.from(n,o=>o*.02-60),this.fl=Float32Array.from(s,o=>o/24e3),this.ex=new Float32Array(Se*Se);let r=new Float32Array(Se*Se);for(let o=0;o<Se*Se;o++)r[o]=Math.hypot(this.fl[o*2],this.fl[o*2+1]);for(let o=0;o<Se;o++)for(let c=0;c<Se;c++){let h=0;for(let u=-5;u<=5;u++)for(let d=-5;d<=5;d++){let l=Math.min(Se-1,Math.max(0,o+u))*Se+Math.min(Se-1,Math.max(0,c+d));h=Math.max(h,r[l]*(1-Math.hypot(u,d)/8))}this.ex[o*Se+c]=Math.min(1,h*3.2)}let a=new vi(this.fl,Se,Se,si,Ke);a.minFilter=a.magFilter=ue,a.needsUpdate=!0,qt.uFlow.value=this.flowTex=a}bil(t,e,n,s,r,a=1,o=0){let c=(e-1)/(2*n),h=(s+n)*c,u=(r+n)*c;h=Math.min(e-1.001,Math.max(0,h)),u=Math.min(e-1.001,Math.max(0,u));let d=h|0,l=u|0,f=h-d,p=u-l,v=(m,x)=>t[(m*e+x)*a+o];return(v(l,d)*(1-f)+v(l,d+1)*f)*(1-p)+(v(l+1,d)*(1-f)+v(l+1,d+1)*f)*p}raw(t,e){return Math.abs(t)<yn&&Math.abs(e)<yn?this.bil(this.h,Wn,yn,t,e):this.bil(this.fh,Se,nd,t,e)}cub(t,e){let n=(Wn-1)/(2*yn),s=Math.min(Wn-3,Math.max(1,(t+yn)*n)),r=Math.min(Wn-3,Math.max(1,(e+yn)*n)),a=s|0,o=r|0,c=s-a,h=r-o,u=p=>[(-p+2*p*p-p*p*p)/2,(2-5*p*p+3*p*p*p)/2,(p+4*p*p-3*p*p*p)/2,(-p*p+p*p*p)/2],d=u(c),l=u(h),f=0;for(let p=0;p<4;p++){let v=(o+p-1)*Wn+a-1,m=this.h;f+=l[p]*(d[0]*m[v]+d[1]*m[v+1]+d[2]*m[v+2]+d[3]*m[v+3])}return f}at(t,e){if(Math.abs(t)>=yn-60||Math.abs(e)>=yn-60)return this.raw(t,e);let n=this.cub(t,e),s=this.bil(this.ex,Se,yn,t,e);if(s>.02&&n>-3&&n<60){let r=us(t*.021,e*.021)*.6+us(t*.057,e*.057)*.3+us(t*.14,e*.14)*.15,a=1-Math.abs(r)*2.2,o=s*Math.min(1,Math.max(0,(n+1.2)/2.2))*Math.max(0,1-n/60);n+=o*(4.6*a+2.2*r*2+1.6)}return n}flow(t,e,n){return Math.abs(t)>yn||Math.abs(e)>yn?(n[0]=n[1]=0,n):(n[0]=this.bil(this.fl,Se,yn,t,e,2,0),n[1]=this.bil(this.fl,Se,yn,t,e,2,1),n)}wood(){if(this.wd)return;let t=this.wd=new Uint8Array(512*512);for(let e=0;e<512;e++)for(let n=0;n<512;n++){let s=(n+.5)*20-5120,r=(e+.5)*20-5120,a=this.raw(s,r);if(a<2.6)continue;let o=Math.hypot(this.raw(s+20,r)-a,this.raw(s,r+20)-a)/20,h=us(s*.0046,r*.0046)*1.1+us(s*.013+7,r*.013)*.6+us(s*.041,r*.041)*.35+Math.min(.42,a*.016)+Math.min(.45,o*1.9)-.13;t[e*512+n]=255*Math.min(1,Math.max(0,h*3.2+.5))*Math.min(1,(a-2.6)/2.5)}}wat(t,e){let n=(t+5120)/20-.5,s=(e+5120)/20-.5;return Math.abs(t)<5080&&Math.abs(e)<5080?this.bil(this.wd,512,255.5,n-255.5,s-255.5)/255:0}build(t,e,n){let s=new $e,r=[16,11,8][t],a=(l,f,p,v,m,x)=>{let M=Math.round(2*p/v)+1,E=new Float32Array(M*M*3),T=new Float32Array(M*M*3),w=new Float32Array((M+2)*(M+2));for(let b=-1;b<=M;b++)for(let L=-1;L<=M;L++)w[(b+1)*(M+2)+L+1]=this.at(l-p+L*v,f-p+b*v);for(let b=0;b<M;b++)for(let L=0;L<M;L++){let C=(b*M+L)*3,N=(b+1)*(M+2)+L+1,U=w[N],I=L==0||b==0||L==M-1||b==M-1;E[C]=l-p+L*v,E[C+1]=I&&x?U-x:U,E[C+2]=f-p+b*v;let F=(w[N-1]-w[N+1])/(2*v),W=(w[N-M-2]-w[N+M+2])/(2*v),q=Math.hypot(F,W,1);T[C]=F/q,T[C+1]=1/q,T[C+2]=W/q}let S=[];for(let b=0;b<M-1;b++)for(let L=0;L<M-1;L++){let C=l-p+(L+.5)*v,N=f-p+(b+.5)*v;if(m&&Math.abs(C-m[0])<m[2]-v&&Math.abs(N-m[1])<m[2]-v)continue;let U=b*M+L;Math.max(E[U*3+1],E[(U+1)*3+1],E[(U+M)*3+1],E[(U+M+1)*3+1])<-7||(L+b&1?S.push(U,U+M,U+1,U+1,U+M,U+M+1):S.push(U,U+M,U+M+1,U,U+M+1,U+1))}let g=new He;return g.setAttribute("position",new be(E,3)),g.setAttribute("normal",new be(T,3)),g.setIndex(S),g.computeBoundingSphere(),g};this.wood();let o=new vi(this.wd,512,512,as,an);o.minFilter=o.magFilter=ue,o.needsUpdate=!0,this.mat=De({uniforms:{tC:{value:e},tN:{value:n},tW:{value:o}},vertexShader:"out vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:fe+hs+`in vec3 vW,vN;out vec4 o;uniform sampler2DArray tC,tN;uniform sampler2D tW;
    vec3 tri(vec3 p,vec3 b,float l,out vec3 nn){vec3 x=texture(tC,vec3(p.zy,l)).rgb,y=texture(tC,vec3(p.xz,l)).rgb,z=texture(tC,vec3(p.xy,l)).rgb;vec2 a=texture(tN,vec3(p.zy,l)).xy*2.-1.,c=texture(tN,vec3(p.xz,l)).xy*2.-1.,e=texture(tN,vec3(p.xy,l)).xy*2.-1.;nn=vec3(0,a.y,a.x)*b.x+vec3(c.x,0,c.y)*b.y+vec3(e.x,e.y,0)*b.z;return x*b.x+y*b.y+z*b.z;}
    uniform float uLC;void main(){if(vW.y<uLC)discard;vec3 n=normalize(vN);float D=distance(vW,cameraPosition);vec3 b=pow(abs(n),vec3(5.));b/=b.x+b.y+b.z;float nz=fbm(vW.xz*.011),n2=vn(vW.xz*.09)*.6+vn(vW.xz*.31)*.4;
     float sl=1.-n.y;float rock=smoothstep(.16,.34,sl+(n2-.5)*.22+(nz-.5)*.1)*(1.-smoothstep(30.,90.,vW.y)*.6);rock=max(rock,(1.-smoothstep(1.2,3.8+n2*3.,vW.y))*smoothstep(.03,.1,sl));
     float mud=(1.-smoothstep(.5,1.7+n2,vW.y))*(1.-smoothstep(.02,.09,sl));vec2 wq=vW.xz/10240.+.5;float wm=max(abs(vW.x),abs(vW.z))<5060.?texture(tW,wq).r:smoothstep(.40,.54,nz+smoothstep(4.,45.,vW.y)*.24+sl*.5-.08)*smoothstep(3.,9.,vW.y);float wood=smoothstep(.38,.62,wm+(n2-.5)*.35);
     vec3 nr,nd;vec3 cr=tri(vW/9.,b,0.,nr)*.65+tri(vW/41.,b,0.,nd)*.5;nr+=nd*.8;
     vec2 g=vW.xz/7.;vec3 cg=mix(texture(tC,vec3(g,1.)).rgb,texture(tC,vec3(g*.13,1.)).rgb,.55);vec2 ng=texture(tN,vec3(g,1.)).xy*2.-1.;// \uB9C8\uB978 \uD480\uBC2D\uACFC \uCE35\uCE35\uC774 \uC313\uC740 \uBC2D\uB450\uB801
     float dry=fbm(vW.xz*.02+4.);cg=mix(vec3(dot(cg,vec3(.4,.5,.1))),cg,.62)*mix(vec3(.66,.68,.56),vec3(1.0,.86,.64),smoothstep(.3,.7,dry));
     float th=vW.y/1.7+(nz-.5)*2.,tk=floor(th),tf=fract(th),aa=fwidth(th);float fld=(1.-smoothstep(.10,.22,sl))*smoothstep(3.4,5.,vW.y)*(1.-smoothstep(26.,40.,vW.y))*smoothstep(.44,.56,fbm(vW.xz*.0052+31.))*(1.-smoothstep(.35,1.1,aa));
     vec2 fc=vec2(tk,floor((dot(vW.xz,vec2(.83,.55))+fbm(vW.xz*.01)*40.)/(26.+14.*h21(vec2(tk,3.)))));float fh=h21(fc),bd=1.-smoothstep(.07,.07+aa*1.5+.04,min(tf,1.-tf)*2.);
     vec3 fcol=fh<.42?vec3(.60,.47,.27):fh<.72?vec3(.40,.31,.20):vec3(.36,.36,.21);float row=.88+.12*sin(dot(vW.xz,vec2(-.55,.83))*3.1)*(1.-smoothstep(80.,260.,D));cg=mix(cg,(fcol*row*(.75+.5*n2))*mix(1.,.45,bd),fld*.85);
     vec3 cm=texture(tC,vec3(vW.xz/11.,2.)).rgb*.72;vec2 nm=texture(tN,vec3(vW.xz/11.,2.)).xy*2.-1.;
     vec3 cf=texture(tC,vec3(vW.xz/74.,3.)).rgb*.62+texture(tC,vec3(vW.xz/31.+.3,3.)).rgb*.38;vec2 nf=(texture(tN,vec3(vW.xz/74.,3.)).xy*2.-1.)*1.3;cf=mix(vec3(dot(cf,vec3(.3,.6,.1))),cf,.74)*mix(vec3(.52,.62,.54),vec3(.96,.80,.62),smoothstep(.42,.72,fbm(vW.xz*.006+8.)));
     vec3 c=mix(cg,cf,wood);vec2 nn=mix(ng*.7,nf,wood);c=mix(c,cm,mud);nn=mix(nn,nm*.6,mud);c=mix(c,cr*vec3(.72,.70,.68),rock);vec3 N=normalize(n+mix(vec3(nn.x,0.,nn.y),nr*1.1,rock)*mix(1.,.45,smoothstep(300.,3000.,D)));
     float wet=1.-smoothstep(.2,1.5+n2*.8,vW.y);c*=mix(1.,mix(.42,.86,smoothstep(250.,1800.,D)),wet);float dl=max(dot(N,uSun),0.)*shadow(vW,n);
     vec3 L=uSunC*dl+amb(N)*(wood*(1.-rock)>.5?.85:1.);vec3 v=normalize(cameraPosition-vW),hh=normalize(v+uSun);vec3 col=c*c*1.15*L+wet*pow(max(dot(N,hh),0.),60.)*uSunC*.35*dl;
     o=vec4(haze(col,vW),1.);}`});let c=[-420,-420],h=t?1900:1500;s.add(new ie(a(c[0],c[1],h,r,null,3),this.mat));let u=[50,40,32][t],d=Math.ceil(4700/u)*u;return s.add(new ie(a(0,0,d,u,[c[0],c[1],h],14),this.mat)),s.add(new ie(a(0,0,nd,[320,200,160][t],[0,0,d-160],0),this.mat)),s.children.forEach(l=>{l.matrixAutoUpdate=!1}),this.g=s,s}},Mn=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function us(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;return s=s*s*(3-2*s),r=r*r*(3-2*r),(Mn(e,n)*(1-s)+Mn(e+1,n)*s)*(1-r)+(Mn(e,n+1)*(1-s)+Mn(e+1,n+1)*s)*r-.5}function id(i,t,e){let n=(u,d)=>{let l=[],f=[],p=[],v=[],m=[],x=u*31+5,M=()=>(x=Math.imul(x^x>>>15,2246822519)+2654435769|0,((x^x>>>13)>>>0)/4294967296),E=d<16,T=E?3:5,w=(U,I,F,W)=>{let q=l.length/3;for(let Z=0;Z<2;Z++)for(let O=0;O<=T;O++){let Y=O/T*6.283,et=Z?I:U,J=Z?W:F;l.push(et[0]+Math.cos(Y)*J,et[1],et[2]+Math.sin(Y)*J),f.push(Math.cos(Y),.1,Math.sin(Y)),p.push(-1,0),v.push(u?.32:.46,u?.27:.3,.22)}let B=T+1;for(let Z=0;Z<T;Z++)m.push(q+Z,q+B+Z,q+Z+1,q+Z+1,q+B+Z,q+B+1+Z)},S=u?.5:.62,g=[.03,.35,.02],b=[u?0:.07,S,-.04];w([0,-.06,0],g,.03,.022),w(g,b,.022,.014),!u&&!E&&w(b,[-.02,.9,.03],.013,.005);let L=(U,I,F,W,q,B,Z,O)=>{let Y=l.length/3,et=E?[[0,1],[.92,.25],[.66,-.6]]:[[0,1],[.62,.72],[1,.05],[.72,-.55],[0,-.7]];et.forEach(([J,St],H)=>{for(let nt=0;nt<B;nt++){let ht=(nt+(H&1)*.5)/B*6.283,Mt=1+(M()-.5)*.34,at=Math.cos(ht)*J*W*Mt,It=Math.sin(ht)*J*W*Mt,ne=St*q*(1+(M()-.5)*.2);l.push(U+at,I+ne,F+It);let bt=Math.hypot(at/W,ne/q*1.2+.12,It/W)||1;f.push(at/W/bt,(ne/q*1.2+.12)/bt,It/W/bt),p.push(-2,0);let Vt=Z+(O-Z)*Math.max(0,St*.6+.4);v.push(Vt*(u?1:.4),Vt*(u?1:.49),Vt*(u?1:.32))}});for(let J=0;J<et.length-1;J++)for(let St=0;St<B;St++){let H=Y+J*B+St,nt=Y+J*B+(St+1)%B,ht=H+B,Mt=nt+B;J?m.push(H,nt,ht,nt,Mt,ht):m.push(H,Mt,ht)}};{let U=E?5:6,I=E?1:.8,F=E?.92:.62;u?(L(0,.6,0,.33*I,.34*I,U,.16*F,.8*F),L(.15,.46,.1,.22*I,.2*I,U,.14*F,.62*F),E&&L(-.14,.5,-.1,.21,.21,U,.14,.66)):(L(.02,.57,0,.33*I,.1*I,U,.2*F,.92*F),L(-.05,.71,.05,.25*I,.09*I,U,.26*F,1.05*F),L(.04,.86,-.02,.15*I,.09*I,U,.3*F,1.15*F))}for(let U=0;U<(E?0:d);U++){let I=U/d,F,W,q;if(u){let Mt=M()*6.283,at=M();F=.36+at*.52,W=.27*Math.sin(Math.min(1,at*1.05+.12)*Math.PI)**.6*Math.sqrt(M()),q=.36;var C=Mt}else{let Mt=Math.floor(M()*4);F=.5+Mt*.135+M()*.03,W=(.3-Mt*.062)*Math.sqrt(M()),q=.36-Mt*.035,C=M()*6.283}let B=Math.cos(C)*W+(u?0:.03),Z=Math.sin(C)*W,O=M()*3.1416,Y=u?(M()-.5)*1.8:(1.02+M()*.5)*(M()<.72?1:0),et=Math.cos(O),J=Math.sin(O),St=Math.cos(Y),H=Math.sin(Y),nt=l.length/3,ht=u?1:.72;for(let[Mt,at]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let It=Mt*q*.5,ne=at*q*.5*ht,bt=ne*St,Vt=ne*H,te=It*et+Vt*J,Ot=-It*J+Vt*et;l.push(B+te,F+bt,Z+Ot);let ve=B+te*.7,me=(F-(u?.55:.6))*1.3+bt*.6+.16,en=Z+Ot*.7,le=Math.hypot(ve,me,en)||1;f.push(ve/le,me/le,en/le),p.push((Mt*.47+.5)*.5+(u?.5:0),at*.47+.5);let nn=.62+.5*Math.min(1,Math.max(0,(F-.3)/.6));v.push(nn,nn,nn)}m.push(nt,nt+1,nt+2,nt,nt+2,nt+3)}let N=new vn;return N.setAttribute("position",new Me(l,3)),N.setAttribute("normal",new Me(f,3)),N.setAttribute("uv",new Me(p,2)),N.setAttribute("col",new Me(v,3)),N.setIndex(m),N},s=[[],[]],r=[[.86,.5,.27],[.9,.68,.36],[.74,.36,.24],[.66,.58,.34],[.52,.52,.32],[.45,.48,.32]],a=[5e3,13e3,24e3][t],o=0;for(let u=0;u<4e5&&o<a;u++){let d=Mn(u,1),l=Mn(u,2),f=u%4,p=f?[800,1050,1300][t]:[1500,2200,2700][t],v=-300+(d-.5)*2*p*(f==2?.75:1),m=-300+(l-.5)*2*p*(f==2?.75:1),x=i.at(v,m);if(x<3.4||x>150)continue;let M=6;if(Math.hypot(i.at(v+M,m)-x,i.at(v,m+M)-x)/M>.95||i.wat(v,m)<.42+.35*Mn(u,9)&&Mn(u,8)>.012)continue;let w=us(v*.008+9,m*.008)+Mn(u,3)*.7-.35>.24?1:0,S=(w?11.5:14)*(.62+.62*Mn(u,4)),g=w?r[Mn(u,5)*6|0]:[.8,.84,.86],b=.72+.4*Mn(u,6);s[w].push([v,x-.2,m,S,Mn(u,7)*6.283,g[0]*b,g[1]*b,g[2]*b]),o++}let c=De({uniforms:{tL:{value:e}},side:Le,vertexShader:fe+"in vec3 col;in vec4 iP;in vec4 iC;out vec2 vU;out vec3 vN,vC,vW;void main(){float c=cos(iC.w),s=sin(iC.w);mat3 r=mat3(c,0,-s,0,1,0,s,0,c);vec3 p=r*position*iP.w;p.xz+=vec2(sin(uT*1.1+iP.x),cos(uT*.9+iP.z))*position.y*position.y*.12;vW=p+iP.xyz;vN=r*normal;vU=uv;vC=uv.x<-.5&&uv.x>-1.5?col:col*iC.rgb;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:fe+hs+`in vec2 vU;in vec3 vN,vC,vW;out vec4 o;uniform sampler2D tL;void main(){vec3 c=vC;vec3 n=normalize(vN);float tr=0.;if(vU.x>-.5){vec4 t=texture(tL,vU);float w=fwidth(vU.x)*512.;if(t.a<mix(.5,.28,clamp(w-1.,0.,1.)))discard;c*=t.rgb;tr=1.;}else if(vU.x<-1.5){float k=vn(vW.xz*1.7+vW.y*2.3)*.6+vn(vW.xz*5.1-vW.y*4.)*.4;c*=.62+.76*k;n=normalize(n+(k-.5)*vec3(.7,.5,-.6));tr=.25;}
    float d=dot(n,uSun);float sh=shadow(vW,vec3(0.,1.,0.)*2.);vec3 v=normalize(vW-cameraPosition);float bk=pow(max(dot(v,uSun),0.),3.)*tr;vec3 L=uSunC*sh*(max(d*.75+.25,0.)*.85+bk*.8)+amb(n)*1.05;o=vec4(haze(c*c*.8*L,vW),1.);}`}),h=new $e;for(let u of[0,1]){let d=s[u],l=new Map;for(let p of d){let v=Math.floor(p[0]/420)+","+Math.floor(p[2]/420);(l.get(v)||l.set(v,[]).get(v)).push(p)}let f=[n(u,[26,34,44][t]),n(u,[7,8,10][t])];for(let p of l.values()){let v=new Float32Array(p.length*4),m=new Float32Array(p.length*4),x=0,M=0;p.forEach((T,w)=>{v.set([T[0],T[1],T[2],T[3]],w*4),m.set([T[5],T[6],T[7],T[4]],w*4),x+=T[0],M+=T[2]});let E=new $e;E.userData.c=[x/p.length,M/p.length];for(let T of f){let w=new vn;for(let g in T.attributes)w.setAttribute(g,T.attributes[g]);w.setIndex(T.index),w.setAttribute("iP",new cn(v,4)),w.setAttribute("iC",new cn(m,4)),w.instanceCount=p.length,w.boundingSphere=new Gn(new G(E.userData.c[0],25,E.userData.c[1]),340);let S=new ie(w,c);S.matrixAutoUpdate=!1,E.add(S)}h.add(E)}}return h.userData.n=o,h.userData.lod=(u,d)=>{for(let l of h.children){let f=Math.hypot(l.userData.c[0]-u.x,l.userData.c[1]-u.z,u.y);l.children[0].visible=f<d,l.children[1].visible=!l.children[0].visible}},h}var Mx="out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Ho=class{constructor(t,e){this.R=t,this.n=e;let n={type:Fe,format:je,minFilter:ue,magFilter:ue,depthBuffer:!1};this.a=new Pe(e,e,n),this.b=this.a.clone(),this.cam=new Mi,this.adv=De({uniforms:{tP:{value:null},uD:{value:.05}},depthTest:!1,depthWrite:!1,vertexShader:Mx,fragmentShader:fe+Ws+`in vec2 vU;out vec4 o;uniform sampler2D tP;uniform float uD;uniform vec4 uWakeA;
     void main(){vec2 w=uWakeA.xy+(vU-.5)*uWakeA.z*2.;vec2 v=flowAt(w);vec2 m=w-v*uD*.5;v=flowAt(m);vec2 q=(w-v*uD-uWakeA.xy)/(uWakeA.z*2.)+.5;vec4 c=texture(tP,q);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)c=vec4(0.);
      float e=14.;float cu=(flowAt(w+vec2(e,0.)).y-flowAt(w-vec2(e,0.)).y-flowAt(w+vec2(0.,e)).x+flowAt(w-vec2(0.,e)).x)/(2.*e);float sp=length(v);
      float src=smoothstep(.02,.13,abs(cu))*.34*smoothstep(.8,3.,sp)+smoothstep(2.5,5.,sp)*.12;src*=smoothstep(.36,.72,vn(w*.045+uT*.12)*.6+vn(w*.13-uT*.2)*.5);
      float f=c.r;f+=src*uD;f-=f*uD*(.075+.10*f);f=min(f,.8);o=vec4(max(f,0.),0.,0.,1.);}`}),this.s=new Pn;let s=new ie(new yi(2,2),this.adv);s.frustumCulled=!1,this.s.add(s),this.max=1400,this.p=new Float32Array(this.max*4),this.g=new He,this.g.setAttribute("position",new be(new Float32Array(this.max*3),3)),this.at=new be(this.p,4),this.at.setUsage(Dn),this.g.setAttribute("q",this.at),this.s2=new Pn;let r=new ts(this.g,De({depthTest:!1,depthWrite:!1,transparent:!0,blending:ns,uniforms:{uN:{value:e}},vertexShader:"in vec4 q;out float vA;uniform vec4 uWakeA;uniform float uN;void main(){gl_Position=vec4((q.xy-uWakeA.xy)/uWakeA.z,0.,1.);gl_PointSize=max(2.,q.z*uN/uWakeA.z);vA=q.w;}",fragmentShader:"precision highp float;in float vA;out vec4 o;void main(){float r=length(gl_PointCoord-.5)*2.;o=vec4(vA*(1.-r)*step(r,1.),0.,0.,1.);}"}));r.frustumCulled=!1,this.s2.add(r),this.c=0,qt.uWake.value=this.a.texture}add(t,e,n,s){this.c<this.max&&(this.p.set([t,e,n,s],this.c*4),this.c++)}clear(){for(let t of[this.a,this.b])this.R.setRenderTarget(t),this.R.setClearColor(0,1),this.R.clear();this.R.setRenderTarget(null)}step(t){let e=this.R;this.adv.uniforms.tP.value=this.a.texture,this.adv.uniforms.uD.value=Math.min(t,.5),e.autoClear=!1,e.setRenderTarget(this.b),e.render(this.s,this.cam),this.c&&(this.at.needsUpdate=!0,this.g.setDrawRange(0,this.c),e.render(this.s2,this.cam),this.c=0),e.setRenderTarget(null);let n=this.a;this.a=this.b,this.b=n,qt.uWake.value=this.a.texture}};function sd(i,t,e){let n=[110,170,230][i],s=[120,180,240][i],r=[],a=[];for(let d=0;d<=n;d++){let l=d?1.2*Math.pow(26e3,d/n):0;for(let f=0;f<s;f++){let p=f/s*6.28318;r.push(Math.cos(p)*l,0,Math.sin(p)*l)}}for(let d=0;d<n;d++)for(let l=0;l<s;l++){let f=d*s+l,p=d*s+(l+1)%s;a.push(f,p,f+s,p,p+s,f+s)}let o=new He;o.setAttribute("position",new Me(r,3)),o.setIndex(a);let h=De({uniforms:{tF:{value:t},tR:{value:e},uRM:{value:new ae},uRO:{value:e?1:0},uHgt:{value:null}},vertexShader:fe+Ws+`uniform sampler2DArray uWave;uniform float uChop;
   vec3 wv(vec2 p,float t,float l){float f=mod(t*4.,32.),a=floor(f),b=mod(a+1.,32.);return mix(textureLod(uWave,vec3(p,a),l).xyz,textureLod(uWave,vec3(p,b),l).xyz,f-a)*2.-1.;}
   float lift(vec2 w,float d,float sp){float k=(1.-smoothstep(250.,1400.,d));if(k<=0.)return 0.;return (wv(w/64.,uT,0.).z*.85+wv(w.yx/23.,uT*1.4,0.).z*.35*smoothstep(1.,4.,sp))*uChop*k*(.75+.12*sp);}
   float pit(vec2 p){float y=0.;for(int i=0;i<8;i++){vec4 v=uVor[i];if(abs(v.w)<.01)continue;float r=length(p-v.xy)/v.z;if(r<2.5)y-=min(abs(v.w),3.)*.5*v.z*.09*exp(-r*r*3.2)*(1.-.35*r);}return y;}`+"out vec3 vW;out float vL;void main(){vec3 p=position;p.xz+=cameraPosition.xz;float d=length(p-cameraPosition);vL=lift(p.xz,d,length(flowAt(p.xz)));p.y=vL+pit(p.xz);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:fe+hs+Ws+`#define Q ${i}
   uniform sampler2DArray uWave;uniform float uChop;uniform samplerCube uSky;uniform sampler2D tF,tR,uWake,uHgt;uniform mat4 uRM;uniform float uRO;uniform vec4 uWakeA;in vec3 vW;in float vL;out vec4 o;
   vec2 S(vec2 p,float t){float f=mod(t*4.,32.),a=floor(f);vec2 x=texture(uWave,vec3(p,a)).xy;
   #if Q>0
     x=mix(x,texture(uWave,vec3(p,mod(a+1.,32.))).xy,f-a);
   #endif
     return x*2.-1.;}
   void main(){vec2 w=vW.xz;vec3 V=cameraPosition-vW;float D=length(V);V/=D;vec2 fl=flowAt(w);float sp=length(fl);
    float dep=-texture(uHgt,w/10260.+.5).r;if(abs(w.x)>5100.||abs(w.y)>5100.)dep=14.;
    float T0=5.,f0=fract(uT/T0),f1=fract(uT/T0+.5),b1=abs(f0*2.-1.);vec2 o0=w-fl*f0*T0,o1=w-fl*f1*T0+31.;
    float ng=1.-smoothstep(60.,900.,D),nf=1.-smoothstep(500.,5000.,D);float ch=uChop*(.62+.28*min(sp,4.5));
    vec2 s=S(w/64.,uT)*.15*mix(.45,1.,nf);s+=mix(S(o0/19.,uT*1.3),S(o1/19.,uT*1.3),b1)*.18*mix(.35,1.,nf);
   #if Q>0
    s+=mix(S(o0.yx/5.3,uT*1.7),S(o1.yx/5.3,uT*1.7),b1).yx*.20*ng;
   #endif
    s*=ch;for(int i=0;i<8;i++){vec4 v=uVor[i];if(abs(v.w)<.01)continue;vec2 d=w-v.xy;float r=length(d)/v.z;if(r>2.6)continue;s+=d/max(length(d),.1)*r*1.5*exp(-r*r*3.)*min(abs(v.w),3.)*.4;float an=atan(d.y,d.x)*3.+log(r+.05)*7.*sign(v.w)-uT*v.w*1.4;s+=normalize(vec2(-d.y,d.x)+.01)*sin(an)*.22*exp(-r*r*1.2)*smoothstep(.0,.3,r);}
    vec3 n=normalize(vec3(-s.x,1.,-s.y));float rough=mix(.38,.12,ng);
    // \uBC18\uC0AC
    float nv=max(dot(n,V),.02);vec3 nr=normalize(mix(n,vec3(0,1,0),.25+.25*smoothstep(200.,3000.,D)));vec3 R=reflect(-V,nr);R.y=abs(R.y)*.96+.02;float F=.02+.98*pow(1.-max(dot(normalize(mix(n,vec3(0.,1.,0.),smoothstep(100.,2500.,D)*.6)),V),0.),5.)*mix(1.,.62,smoothstep(80.,1500.,D));
    vec3 rf=textureLod(uSky,R,1.5+2.*rough).rgb;
    if(uRO>.5){vec4 p=uRM*vec4(vW.x,0.,vW.z,1.);vec2 uv=p.xy/p.w*.5+.5+s*vec2(.05,.09)/(1.+D*.0035);vec4 c=texture(tR,clamp(uv,.002,.998));rf=mix(rf,c.rgb,c.a);}
    float sh=shadow(vec3(vW.x,.3,vW.z),vec3(0,1,0));vec3 am=uSkyU*.55+uSkyH*.45;
    // \uBB3C\uBE5B: \uAE4A\uC740 \uACF3\uC740 \uCCAD\uB85D, \uC595\uC740 \uAC2F\uACE8\uC740 \uBFCC\uC5F0 \uD759\uBE5B
    vec3 deep=vec3(.008,.047,.054),mid=vec3(.028,.112,.104),shal=vec3(.17,.15,.10);float k=exp(-max(dep,0.)*.13);vec3 body=mix(deep,mid,k*.8+.24*smoothstep(1.5,4.5,sp));body=mix(body,shal,exp(-max(dep,0.)*.75)*.85);
    float ss=pow(max(dot(-V,vec3(uSun.x,uSun.y*.2,uSun.z)),0.),3.)*clamp(.35+vL*.9+dot(s,normalize(uSun.xz))*.8,0.,1.6);
    vec3 col=body*(am*1.25+uSunC*sh*(.33*uSun.y+.12))+vec3(.02,.115,.085)*uSunC*ss*.55*sh;col=mix(col,rf,F);col+=flash(vec3(vW.x,0.,vW.z),n)*(.05+.35*F+.10*max(s.x+s.y,0.));
    vec3 H=normalize(V+uSun);float a2=rough*rough;a2=max(a2*a2,.0004);float nh=max(dot(n,H),0.),dn=nh*nh*(a2-1.)+1.;float vh=max(dot(V,H),0.);col+=uSunC*sh*min(a2/(3.1416*dn*dn),60.)*(.02+.98*pow(1.-vh,5.))*.32*smoothstep(0.,.12,uSun.y)/(max(nv,.12)*3.);
    // \uAC70\uD488
    vec2 wu=(w-uWakeA.xy)/(uWakeA.z*2.)+.5;vec2 we=smoothstep(vec2(0.),vec2(.04),wu)*smoothstep(vec2(0.),vec2(.04),1.-wu);float fo=texture(uWake,wu).r*we.x*we.y;
    float sw=.5+.5*sin(uT*.9+vn(w*.06)*9.);float sr=(1.-smoothstep(.1,.9+sw*1.3,dep))*.75*smoothstep(-.9,.1,dep);fo=max(fo,sr*(.35+.4*min(sp,2.)));fo+=max(0.,s.x*s.x+s.y*s.y-.10)*.9*smoothstep(2.,4.5,sp);
    float fd=1.-smoothstep(700.,3500.,D);vec3 A=mix(texture(tF,o0/17.).rgb,texture(tF,o1/17.).rgb,b1),B=mix(texture(tF,o0/5.1).rgb,texture(tF,o1/5.1).rgb,b1);float pt=mix(.42,A.r*.62+B.g*.32*ng+A.b*.30+.05,fd);
    float fm=smoothstep(1.02-fo*.95,1.42-fo*.8,pt+.28)*smoothstep(.02,.2,fo)*.94;vec3 fc=(am*1.05+uSunC*sh*(.45*max(uSun.y,0.)+.16))*vec3(.80,.85,.84);col=mix(col,fc,fm*mix(.85,1.,ng));col=mix(col,fc*.42+body*.5,smoothstep(.1,.9,fo)*.32*(1.-fm));
    float al=smoothstep(-.08,.35,dep+vL*.25);o=vec4(haze(col,vW),al);}`,transparent:!0}),u=new ie(o,h);return u.frustumCulled=!1,u.renderOrder=2,u}var rd=(i,t)=>fe+`
in vec4 pA;in vec4 aA;in vec4 nL;in vec3 tT;in vec2 uV;${i?"in vec3 pB;":""}in vec4 iR;in vec4 iP;in vec4 iA;in vec4 iB;
out vec3 vW,vN,vT;out vec2 vU;flat out float vL;out float vO,vB;flat out float vS;flat out float vD_;
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0,-s,c,0,0,0,1);}
void main(){float Q=${(32767/400).toFixed(5)};vec3 p=pA.xyz*Q,n=nL.xyz;vec3 pv=aA.yzw*Q;float k=floor(aA.x*32767.+.5);float ph=iA.x;vec3 tt=tT*1.6;
 // iR: \uBC43\uBA38\uB9AC \uBC29\uD5A5, \uC606\uAE30\uC6B8\uAE30, \uC55E\uB4A4\uAE30\uC6B8\uAE30, \uC528\uC557 | iA: \uB178 \uC704\uC0C1, \uB178 \uC138\uAE30, \uB3DB(0 \uC811\uC74C~1 \uD3C4), \uADF8\uC744\uB9BC | iB: \uC804\uD22C \uBAB8\uC9D3, \uC4F0\uB7EC\uC9C4 \uBE44\uC728, \uAE43\uBC1C\uC0C9, \uBC14\uB78C \uBC29\uD5A5(\uBC30 \uAE30\uC900)
 if(k>.5&&k<1.5){float sd=sign(pv.z);vec3 d=p-pv;float sw=sin(ph+pv.x*.05)*.42*iA.y,li=(cos(ph+pv.x*.05)*.16-.02)*iA.y+(1.-iA.y)*.10;d=ry(sw*sd)*(rx(-li*sd)*d);p=pv+d;n=ry(sw*sd)*(rx(-li*sd)*n);}
 else if(k>1.5&&k<2.5){vec2 h=p.xz-pv.xz;float r=length(h),dr=pv.y-p.y;float a=iB.w+sin(uT*1.3+iR.w*20.)*.22;float s0=sin(r*3.-uT*7.+iR.w*30.+dr*.6)*min(r,1.6)*.14+sin(r*1.3-uT*3.1+dr)*min(r,2.)*.1;vec2 u=vec2(cos(a),sin(a)),v=vec2(-u.y,u.x);p.xz=pv.xz+u*r*.96+v*s0;p.y-=r*r*.045;float sl=cos(r*3.-uT*7.+iR.w*30.+dr*.6)*.42;n=normalize(vec3(v.x-u.x*sl,.05,v.y-u.y*sl))*sign(n.z+n.x*.01+.0001);}
 else if(k>2.5&&k<3.5){float f=iA.z,y0=pv.y;float hh=p.y-y0;p.y=y0+hh*mix(.09,1.,f);p.x=mix(mix(p.x,.0+p.x*1.,.5),p.x,f);if(f<.5&&nL.w*127.>7.5||f<.5){p.x+=sin(hh*6.)*.16*(1.-f);}p.x+=sin(uT*1.7+p.z*.7+hh*.4+iR.w*9.)*.05*f*smoothstep(0.,1.,hh);tt*=mix(vec3(1.),mix(vec3(1.06,1.02,.95),vec3(.78,.72,.66),fract(iR.w*7.3)),step(8.5,nL.w*127.));}
 ${i?"float id=h21(pv.xz*3.7+iR.w*91.);if(id<iB.y){p=pv+vec3(0.,-60.,0.);}vec3 q=pB*Q;float ry_=h21(pv.zx+iR.w*17.);float cyc=uT*(.45+.35*ry_)+ry_*17.;float e=smoothstep(.1,.45,fract(cyc))-smoothstep(.72,.86,fract(cyc));e=mix(.12+.12*sin(uT*1.1+ry_*20.),e,iB.x);p=mix(p,q,e);float hgt=p.y-pv.y;p.x+=sin(uT*1.3+ry_*30.)*.02*hgt;tt*=.86+.28*h21(pv.xz*9.+iR.w);":""}
 mat3 M=ry(iR.x)*rz(iR.z)*rx(iR.y);vec3 w=M*p+iP.xyz;vW=w;vN=M*n;vT=tt;vU=uV*32.767;vL=floor(nL.w*127.+.5);vO=pA.w;vB=iA.w;vS=iR.w;vD_=iB.z;
 ${t?"gl_Position=uShV*vec4(w,1.);":"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);"}}`,Sx=fe+hs+`in vec3 vW,vN,vT;in vec2 vU;flat in float vL;in float vO,vB;flat in float vS;flat in float vD_;out vec4 o;uniform sampler2DArray tC,tN;uniform samplerCube uSky;uniform float uClip;
void main(){if(vW.y<uClip||vL>7.5&&vL<8.5&&!gl_FrontFacing)discard;vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float D=distance(vW,cameraPosition);vec3 t=texture(tC,vec3(vU,vL)).rgb,m=texture(tN,vec3(vU,vL)).xyz;
 if(D<260.){vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 a=cross(dy,n),b=cross(n,dx);vec3 tg=a*ux.x+b*uy.x,bt=a*ux.y+b*uy.y;float iv=inversesqrt(max(max(dot(tg,tg),dot(bt,bt)),1e-20));vec2 q=(m.xy*2.-1.)*(1.-smoothstep(120.,260.,D));n=normalize(n+(tg*q.x+bt*q.y)*iv*1.1);}
 vec3 c=t*vT;c*=c;if(vL<1.5||vL>4.5&&vL<6.5)c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.58)*.92*mix(vec3(.44,.375,.35),vec3(1.16,1.20,1.17),vD_);float ro=m.z;float wet=1.-smoothstep(.1,.85+vn(vW.xz*1.3)*.5,vW.y);float ch=vB*smoothstep(.15,.75,vn(vW.xz*.5+vS*50.)*.6+vn(vW.xy*1.7+vS*9.)*.5+vB*.35);c=mix(c,vec3(.012,.011,.01),ch*.92);c*=mix(1.,.34,wet);ro=mix(ro,.28,wet*.8);
 vec3 V=normalize(cameraPosition-vW),H=normalize(V+uSun);float sh=shadow(vW,normalize(vN));float nl=max(dot(n,uSun),0.);float ao=vO*vO*.55+vO*.45;float a2=ro*ro;a2*=a2;float nh=max(dot(n,H),0.),dn=nh*nh*(a2-1.)+1.;float me=vL>3.5&&vL<4.5?1.:0.;float F=mix(.04,.45,me)+.6*pow(1.-max(dot(V,H),0.),5.);
 vec3 L=uSunC*nl*sh*mix(1.,ao,.35)+amb(n)*ao*1.12+flash(vW,n);if(vL>7.5||vL>1.5&&vL<2.5){float tl=max(dot(-n,uSun),0.);L+=uSunC*tl*sh*.42*vec3(1.,.86,.62);}
 vec3 col=c*L*(1.-me*.5)+uSunC*nl*sh*min(a2/(3.1416*dn*dn),8.)*F*.22;vec3 R=reflect(-V,n);col+=textureLod(uSky,R,5.).rgb*(F*.10+me*.18+wet*.10)*ao*(1.-ro*.6);
 col+=vec3(1.7,.42,.06)*smoothstep(.45,1.,vB)*ch*smoothstep(.70,.86,vn(vW.xy*2.6+vec2(uT*.4,-uT*.7))*.65+vn(vW.zy*5.)*.35)*.8;
 o=vec4(haze(col,vW),1.);}`,bx=["panok","flag","seki","ata","small","civil"],wx={panok:"c_panok",flag:"c_panok",seki:"c_seki",ata:"c_ata",small:"c_small",civil:"c_civil"},Wo=class{constructor(t,e,n,s){let r=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(4,4+r))),o=t.byteOffset+4+r;this.q=s,this.H=a;let c={tC:{value:e},tN:{value:n},uClip:{value:-99}};this.u=c;let h={uShV:{value:new ae}};this.uv=h,this.M=[0,1].map(d=>De({uniforms:c,vertexShader:rd(d,0),fragmentShader:Sx,side:Le})),this.MS=[0,1].map(d=>De({uniforms:h,vertexShader:`uniform mat4 uShV;
`+rd(d,1),fragmentShader:"precision mediump float;out vec4 o;void main(){o=vec4(1.);}",side:Le,colorWrite:!1}));let u=d=>{let l=a[d],f=t.buffer,p=o+l.o,v=new vn,m=(M,E,T,w)=>{v.setAttribute(M,new be(new E(f,p,l.v*T),T,w)),p+=l.v*T*E.BYTES_PER_ELEMENT};m("pA",Int16Array,4,!0),m("aA",Int16Array,4,!0),m("nL",Int8Array,4,!0),m("tT",Uint8Array,4,!0),m("uV",Int16Array,2,!0),l.b&&m("pB",Int16Array,4,!0);let x=new Uint32Array(f.slice(p,p+l.i*4));return v.setIndex(new be(l.v<65536?Uint16Array.from(x):x,1)),v};this.g=new $e,this.sg=new $e,this.B={},this.max=150;for(let d of bx)for(let l=0;l<3;l++){let f=[],p=d=="seki"?150:40;for(let m=0;m<4;m++){let x=new cn(new Float32Array(p*4),4);x.setUsage(Dn),f.push(x)}let v=(m,x)=>{let M=u(m);["iR","iP","iA","iB"].forEach((w,S)=>M.setAttribute(w,f[S])),M.instanceCount=0;let E=new ie(M,this.M[x]);E.frustumCulled=!1;let T=new ie(M,this.MS[x]);return T.frustumCulled=!1,this.g.add(E),this.sg.add(T),[E,T]};this.B[d+l]={E:f,cap:p,n:0,s:v(d+l,0),c:v(wx[d]+l,1)}}this.LD=[[34,115,200],[52,210,480],[85,340,800]][s],this.fr=new _i,this.sp=new Gn(new G,22),this.pm=new ae}begin(t){this.cam=t;for(let e in this.B)this.B[e].n=0;this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.fov=t.fov/45}put(t){let e=this.cam.position,n=Math.hypot(t.x-e.x,t.z-e.z,t.y-e.y)*this.fov;if(this.sp.center.set(t.x,t.y+4,t.z),!this.fr.intersectsSphere(this.sp)&&n>260)return;let s=n<this.LD[0]?0:n<this.LD[1]?1:2,r=this.B[t.kind+s],a=r.n;if(a>=r.cap)return;r.n++;let o=r.E;o[0].array.set([t.h,t.roll,t.pitch,t.seed],a*4),o[1].array.set([t.x,t.y,t.z,0],a*4),o[2].array.set([t.ph,t.oar,t.sail,t.char],a*4),o[3].array.set([t.act,t.cas,t.kind=="seki"||t.kind=="ata"||t.kind=="small"?0:1,t.wind],a*4)}end(t=!0){for(let e in this.B){let n=this.B[e],s=+e.at(-1);for(let r of n.s)r.geometry.instanceCount=n.n,r.visible=n.n>0;for(let r of n.c)r.geometry.instanceCount=n.n,r.visible=n.n>0&&(s<2||t);if(n.n)for(let r of n.E)r.clearUpdateRanges(),r.addUpdateRange(0,n.n*4),r.needsUpdate=!0}}};var Xo=class{constructor(t,e){this.N=[1400,3200,6e3][e],this.q=e;let n=(u,d)=>{let l=new vn;l.setAttribute("position",new Me([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),l.setIndex([0,1,2,0,2,3]);let f={n:u,i:0,lo:1e9,hi:-1,A:d.map(p=>{let v=new cn(new Float32Array(u*4).fill(-1e4),4);return v.setUsage(Dn),l.setAttribute(p,v),v}),g:l};return l.instanceCount=u,f};this.g=new $e;let s=this.a=n(this.N,["iP","iV","iS","iC"]),r=De({uniforms:{tP:{value:t}},transparent:!0,depthWrite:!1,blending:is,blendSrc:_r,blendDst:Bs,vertexShader:fe+`in vec4 iP,iV,iS,iC;out vec2 vU,vQ;out vec3 vC,vW;out float vA,vK,vF;flat out float vR;
     void main(){float a=(uT-iP.w)/iV.w;if(a<0.||a>=1.){gl_Position=vec4(9.,9.,9.,1.);return;}float t=uT-iP.w;float k=iS.w;vec3 p=iP.xyz;float dr=k<.5?1.1:k<1.5?.7:k<2.5?.35:.8;p+=iV.xyz*(1.-exp(-t*dr))/dr;
      if(k<.5)p+=vec3(1.1,.42,-.35)*t;else if(k<1.5)p.y+=t*2.6;else if(k<2.5)p.y-=4.6*t*t;else if(k>3.5)p.y+=t*1.2-t*t*.5;
      float s=mix(iS.x,iS.y,k<.5?pow(a,.45):k<2.5?pow(a,.7):a);float r=iS.z+t*(fract(iS.z*7.)-.5)*(k<.5?.35:.9);vR=r;vec2 c=position.xy;vQ=c;float cr=cos(r),sr=sin(r);vec2 e=mat2(cr,sr,-sr,cr)*c*s;if(k>1.5&&k<2.5)e*=vec2(.8,1.25);
      vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec3 w=p+rt*e.x+up*e.y;vW=w;vU=vec2((c.x*.5+.5+floor(fract(iS.z*3.7)*4.))*.25,c.y*.5+.5);vC=iC.rgb;vK=k;vF=a;
      vA=iC.a*(k<.5?smoothstep(0.,.05,a)*pow(1.-a,1.5):k<1.5?smoothstep(0.,.15,a)*(1.-a):k<2.5?(1.-a*a):1.-a);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:fe+`in vec2 vU,vQ;in vec3 vC,vW;in float vA,vK,vF;flat in float vR;out vec4 o;uniform sampler2D tP;
     void main(){float fl=smoothstep(-.4,1.6,vW.y);if(vK>2.5){float r=length(vQ);float g=vK>3.5?smoothstep(1.,.2,r):exp(-r*r*5.)+.5*exp(-r*r*30.);o=vec4(vC*g*vA,0.);return;}
      vec4 t=texture(tP,vU);float c=cos(vR),s=sin(vR);vec2 n2=mat2(c,s,-s,c)*(t.xy*2.-1.);
      vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),fw=normalize(cameraPosition-vW);vec3 n=normalize(rt*n2.x+up*n2.y+fw*.75);
      if(vK<.5){/* \uC5F0\uAE30\uAC00 \uC605\uC5B4\uC9C8 \uB54C \uBB49\uCE58\uC5D0\uC11C \uAC00\uB2E5\uC73C\uB85C \uD480\uB9BC */float er=vn(vQ*2.1+vR*3.+vF*1.5)*.65+vn(vQ*5.3-vF*2.+vR*7.)*.35;er+=(vn(vQ*11.-vF*3.+vR)-.5)*.22;float th=.10+vF*.55;float a=t.a*smoothstep(th,th+.42,er+t.a*.16)*vA*fl*smoothstep(2.,26.,distance(vW,cameraPosition));n=normalize(n+(er-.5)*vec3(1.1,1.5,.8));vec3 v=-fw;float bk=pow(max(dot(v,uSun),0.),3.);vec3 L=uSunC*(max(dot(n,uSun)*.6+.4,0.)*.40+bk*.42*(1.-t.a*.6))*(.55+.75*er)+amb(n)*1.05+flash(vW,n)*.8;vec3 cl=haze(vC*L,vW);o=vec4(cl*a,a);}
      else if(vK<1.5){float a=t.a*vA;float h=clamp(t.b*1.2-vF*.55,0.,1.);vec3 cl=mix(vec3(1.1,.10,.012),vec3(3.6,1.35,.22),h)*vC;o=vec4(cl*a*1.5*fl,a*.25*fl);}
      else{float a=smoothstep(.2,.75,t.a*(.35+1.1*vn(vQ*vec2(5.5,2.6)+vR*5.-vec2(0.,vF*2.))))*vA*smoothstep(-.3,.4,vW.y);vec3 L=uSunC*(max(dot(n,uSun)*.5+.5,0.)*.45)+amb(n)*1.1;o=vec4(haze(vC*L,vW)*a,a);}}`}),a=new ie(s.g,r);a.frustumCulled=!1,a.renderOrder=5,this.g.add(a);let o=this.b=n([700,1500,2600][e],["jP","jV","jS"]),c=De({transparent:!0,depthWrite:!1,side:Le,blending:is,blendSrc:_r,blendDst:Bs,vertexShader:fe+"in vec4 jP,jV,jS;out vec2 vQ;out vec3 vW;flat out float vK;void main(){float t=uT-jP.w;if(t<0.||t>jV.w){gl_Position=vec4(9.,9.,9.,1.);return;}vec3 g=vec3(0.,-jS.z,0.);vec3 p=jP.xyz+jV.xyz*t+.5*g*t*t,v=normalize(jV.xyz+g*t);vec3 c=normalize(cameraPosition-p);vec3 s=normalize(cross(v,c));float D=distance(cameraPosition,p);float w=max(jS.y,D*.0011);vec3 q=p+v*position.x*jS.x*.5+s*position.y*w;vQ=position.xy;vW=q;vK=jS.w;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:fe+"in vec2 vQ;in vec3 vW;flat in float vK;out vec4 o;void main(){float e=1.-abs(vQ.y);if(vK<.5)o=vec4(haze(vec3(.16,.12,.08),vW),1.)*smoothstep(0.,.6,e)*.85;else if(vK<1.5){float h=smoothstep(-1.,1.,vQ.x);o=vec4(vec3(2.8,.95,.16)*h*h*e*e*2.,h*e*.25);}else if(vK<2.5){float r=length(vQ);o=vec4(haze(vec3(.02),vW),1.)*step(r,1.);}else if(vK<3.5){float f=vQ.x<-.55?1.:.32;f=vQ.x>.8?.42:f;o=vec4(haze(vQ.x>.7?vec3(.03):vec3(.15,.095,.05),vW),1.)*step(abs(vQ.y),f);}else o=vec4(vec3(2.2,1.5,.7)*e*e,0.)*smoothstep(-1.,1.,vQ.x);}"}),h=new ie(o.g,c);h.frustumCulled=!1,h.renderOrder=4,this.g.add(h),this.t=0}push(t,...e){let n=t.i;t.i=(n+1)%t.n,e.forEach((s,r)=>t.A[r].array.set(s,n*4)),t.lo=Math.min(t.lo,n),t.hi=Math.max(t.hi,n)}p(t,e,n,s,r,a,o,c,h,u,d,l,f=0){this.push(this.a,[t,e,n,this.t+f],[s,r,a,o],[c,h,Math.random()*60,u],[d[0],d[1],d[2],l])}fly(t,e,n,s,r,a,o,c,h,u,d,l=0){this.push(this.b,[t,e,n,this.t+l],[s,r,a,o],[c,h,u,d])}flush(){for(let t of[this.a,this.b])if(!(t.hi<0)){for(let e of t.A)e.addUpdateRange(t.lo*4,(t.hi-t.lo+1)*4),e.needsUpdate=!0;t.lo=1e9,t.hi=-1}}clear(){for(let t of[this.a,this.b]){for(let e of t.A)e.array.fill(-1e4),e.needsUpdate=!0;t.lo=0,t.hi=t.A[0].count-1}}muzzle(t,e,n,s,r,a,o,c,h){let u=Math.random,d=[4,7,11][this.q];this.p(t+s*1.4,e,n+r*1.4,o,0,c,.12,a?3.2:2.2,a?4.6:3.1,3,[3.4,1.6,.45],1,h),this.p(t+s*2.2,e,n+r*2.2,s*9+o,0,r*9+c,.2,.7,2.4,1,[1.6,1.4,1.1],.9,h);for(let l=0;l<d;l++){let f=3+u()*(a?26:19)*(1-l/d*.3),p=.62+u()*.14;this.p(t+s*1.2,e,n+r*1.2,s*f+o+(u()-.5)*3.4,(u()-.25)*2.2,r*f+c+(u()-.5)*3.4,6+u()*7,.7,(a?9.5:7)*(.7+u()*.6),0,[p,p*.985,p*.96],.4,h)}}splash(t,e,n,s){let r=Math.random,a=[7,14,24][this.q];for(let o=0;o<a;o++){let c=r()*6.283,h=r();this.p(t+Math.cos(c)*n*.3,.1,e+Math.sin(c)*n*.3,Math.cos(c)*n*(.4+h),n*(3.2+r()*5.6)*(1-h*.45),Math.sin(c)*n*(.4+h),1.25+r()*.75,n*.35,n*(1.2+r()),2,[.95,1,1],.72)}for(let o=0;o<a/3;o++){let c=r()*6.283;this.p(t,.3,e,Math.cos(c)*n*1.6,n*.8,Math.sin(c)*n*1.6,2.4,n*.7,n*2.8,0,[.9,.95,.97],.22)}s?.add(t,e,n*4,.9)}hit(t,e,n,s,r){let a=Math.random;for(let o=0;o<5;o++)this.p(t,e,n,s+(a()-.5)*7,a()*4,r+(a()-.5)*7,2+a()*2,.5,3,0,[.36,.31,.26],.5);for(let o=0;o<[4,8,14][this.q];o++)this.fly(t,e,n,s+(a()-.5)*15,3+a()*9,r+(a()-.5)*15,1.1+a()*.9,.5+a()*1.5,.06+a()*.08,9.8,3)}burn(t,e,n,s,r,a){let o=Math.random;if(this.p(t+(o()-.5)*s*3,e,n+(o()-.5)*s*3,r,1+o()*1.5,a,.7+o()*.5,s*.55,s*1.5,1,[1,1,1],.85),o()<.42){let c=.045+o()*.07;this.p(t+(o()-.5)*s*2,e+s,n+(o()-.5)*s*2,r,3.4+o()*2,a,9+o()*8,s*.9,s*6.5,0,[c,c*.95,c*.9],.62)}o()<.3&&this.p(t,e+1,n,r+(o()-.5)*3,3+o()*3,a+(o()-.5)*3,1.4,.08,.05,4,[5,1.7,.3],1)}};var qo=class{constructor(t,e){this.q=e,this.cv=t;let n=this.R=new Bo({canvas:t,antialias:e<1,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:!!window.__shot});n.outputColorSpace=Qi,n.toneMapping=Ln,n.info.autoReset=!1,this.cam=new Ze(42,1.6,.5,4e4),this.sc=new Pn,this.sc.matrixWorldAutoUpdate=!1,this.res=1}async load(t,e){let n=this.q,s=async w=>{let S=await Ku(await t.url(w));return e(),S},r=async w=>{let S=await td(await t.bin(w));return e(),S},[a,o,c,h,u,d,l,f,p,v]=await Promise.all([s("ship_c.webp"),s("ship_n.webp"),s("land_c.webp"),s("land_n.webp"),s("wave.webp"),s("foam.webp"),s("puff.webp"),s("leaf.webp"),r("land.bin"),r("models.bin")]),m=(w,S)=>{let g=new Je(w);return g.wrapS=g.wrapT=S?xi:Cn,g.generateMipmaps=!0,g.minFilter=un,g.anisotropy=4,g.needsUpdate=!0,g.flipY=!S,g};this.sky=new Vo(this.R,[512,768,1024][n]),this.sc.add(this.sky.mesh),this.land=new Go(p);let x=[2,4,8][n];this.sc.add(this.land.build(n,Lr(c,512,!1,x),Lr(h,512,!1,x))),this.tr=id(this.land,n,m(f,!1)),this.sc.add(this.tr);let M=new Float32Array(this.land.h);for(let w=0;w<M.length;w++)M[w]=Math.max(-30,Math.min(8,M[w]));{let w=this.land;for(let S=0;S<513;S++)for(let g=0;g<513;g++){let b=S*513+g;M[b]>-2.5&&M[b]<6&&(M[b]=Math.min(6,w.at(g*20-5120,S*20-5120)))}}let E=new vi(M,513,513,as,Ke);E.minFilter=E.magFilter=ue,E.needsUpdate=!0,qt.uWave.value=Qu(u),this.wake=new Ho(this.R,[512,1024,1536][n]),qt.uWakeA.value.set(-420,-420,1100,0),this.rr=n?new Pe(4,4,{type:Fe,generateMipmaps:!1}):null,this.wa=sd(n,m(d,!0),this.rr?.texture),this.wa.material.uniforms.uHgt.value=E,this.wa.material.uniforms.uRO.value=n?1:0,this.sc.add(this.wa),this.ships=new Wo(v,Lr(a,512,!1,x),Lr(o,512,!1,x),n),this.sc.add(this.ships.g),this.fx=new Xo(m(l,!1),n),this.sc.add(this.fx.g);let T=[1024,2048,3072][n];if(this.sh=new Pe(T,T,{depthBuffer:!0}),this.sh.depthTexture=new Hn(T,T,_n),this.sh.depthTexture.compareFunction=Rr,this.sh.depthTexture.minFilter=this.sh.depthTexture.magFilter=ue,qt.uSh.value=this.sh.depthTexture,qt.uShP.value=1/T,this.sc2=new Pn,this.sc2.add(this.ships.sg),this.oc=new Us(-1,1,1,-1,1,3e3),n)this.post();else{let w=new Set;this.sc.traverse(S=>{let g=S.material;!g||w.has(g)||!g.fragmentShader||(w.add(g),g.fragmentShader=g.fragmentShader.replace("void main(){",ad.replace(/^/,"")+"void main_(){")+`
void main(){main_();`+(g.blending==is?"float k=clamp(max(o.a,max(o.r,max(o.g,o.b))),.001,1.);o.rgb=tone(o.rgb/k)*k;}":"o.rgb=tone(o.rgb);}"),g.needsUpdate=!0)})}this.size()}post(){let t="out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",e=(s,r)=>new hn({glslVersion:os,depthTest:!1,depthWrite:!1,vertexShader:t,fragmentShader:"precision highp float;in vec2 vU;out vec4 o;"+s,uniforms:r}),n={type:Fe,depthBuffer:!1};this.hd=new Pe(4,4,{type:Fe,samples:this.q>1?4:2}),this.bl=[0,1,2,3,4].map(()=>new Pe(4,4,n)),this.pq=new ie(new yi(2,2)),this.pq.frustumCulled=!1,this.ps=new Pn,this.ps.add(this.pq),this.pc=new Mi,this.mD=e("uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);c+=texture(t,vU+px*vec2(-1.,-1.)).rgb+texture(t,vU+px*vec2(1.,-1.)).rgb+texture(t,vU+px*vec2(-1.,1.)).rgb+texture(t,vU+px*vec2(1.,1.)).rgb;c=min(c*.25,vec3(24.));float l=max(c.r,max(c.g,c.b));c*=th>0.?max(l-th,0.)/max(l,1e-3):1.;o=vec4(c,1.);}",{t:{value:null},px:{value:new $t},th:{value:0}}),this.mU=e("uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture(t,vU).rgb*4.;for(int i=0;i<4;i++){vec2 d=vec2(i<2?1.:0.,i<2?0.:1.)*(i%2==0?1.:-1.);c+=texture(t,vU+d*px).rgb*2.;c+=texture(t,vU+px*vec2(i<2?1.:-1.,i%2==0?1.:-1.)).rgb;}o=vec4(c/16.,1.);}",{t:{value:null},px:{value:new $t}}),this.mU.blending=ns,this.mU.transparent=!0,this.mF=e(ad+"uniform sampler2D t,b;uniform float uT,fade;uniform vec2 px;void main(){vec3 c=texture(t,vU).rgb;c+=texture(b,vU).rgb*.055;vec2 q=vU-.5;c*=1.-dot(q,q)*.45;c=tone(c);c+=(fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453)-.5)*.016;o=vec4(c*fade,1.);}",{t:{value:null},b:{value:null},uT:qt.uT,fade:{value:1},px:{value:new $t}})}size(){let t=this.cv.clientWidth||innerWidth,e=this.cv.clientHeight||innerHeight,n=Math.min(devicePixelRatio||1,[1,1.5,2][this.q])*this.res;this.R.setPixelRatio(n),this.R.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix();let s=Math.max(2,t*n|0),r=Math.max(2,e*n|0);this.rr&&this.rr.setSize(s>>1,r>>1),this.hd&&(this.hd.setSize(s,r),this.bl.forEach((a,o)=>a.setSize(Math.max(2,s>>o+1),Math.max(2,r>>o+1))))}render(t,e){let n=this.R,s=this.cam,r=n.getContext();n.info.reset(),s.updateMatrixWorld(),s.matrixWorldInverse.copy(s.matrixWorld).invert(),this.sc.updateMatrixWorld();let a=Math.max(46,Math.min(560,e*.95)),o=qt.uSun.value,c=this.oc,h=a*2/this.sh.width,u=Math.round(t.x/h/8)*h*8,d=Math.round(t.z/h/8)*h*8;c.left=c.bottom=-a,c.right=c.top=a,c.far=1600,c.position.set(u+o.x*800,o.y*800,d+o.z*800),c.lookAt(u,0,d),c.updateProjectionMatrix(),c.updateMatrixWorld(),qt.uShM.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),this.ships.uv.uShV.value.copy(qt.uShM.value);let l=qt.uSh.value;if(qt.uSh.value=null,n.setRenderTarget(this.sh),n.autoClear=!0,n.clear(),this.sc2.updateMatrixWorld(),n.render(this.sc2,c),qt.uSh.value=l,this.rr){let f=this.mc||(this.mc=new Ze);f.copy(s);let p=s.position,v=s.quaternion;f.position.set(p.x,-p.y,p.z),f.quaternion.set(-v.x,v.y,-v.z,v.w),f.scale.set(1,1,1),f.updateMatrixWorld(!0),f.projectionMatrix.copy(s.projectionMatrix);let m=f.projectionMatrix.elements,x=this.wa.material.uniforms;x.uRM.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse);let M=(this.over||[]).map(w=>w.visible);this.over?.forEach(w=>w.visible=!1),this.wa.visible=!1,this.sky.mesh.visible=!1,this.fx.g.visible=!0,this.ships.u.uClip.value=-.05,qt.uLC.value=-.15,n.setClearColor(0,0),n.setRenderTarget(this.rr);let E=[];for(let w of this.tr.children)E.push(w.children[0].visible),w.children[0].visible=!1,w.children[1].visible=!0;for(let w in this.ships.B)this.ships.B[w].c[0].layers.set(1);let T=x.tR.value;x.tR.value=null,n.render(this.sc,f),x.tR.value=T,this.tr.children.forEach((w,S)=>{w.children[0].visible=E[S],w.children[1].visible=!E[S]});for(let w in this.ships.B)this.ships.B[w].c[0].layers.set(0);this.wa.visible=this.sky.mesh.visible=!0,this.over?.forEach((w,S)=>w.visible=M[S]),this.ships.u.uClip.value=-99,qt.uLC.value=-999}if(n.setRenderTarget(this.hd||null),n.setClearColor(0,1),n.render(this.sc,s),this.hd){let f=(v,m)=>{this.pq.material=v,n.setRenderTarget(m),n.render(this.ps,this.pc)},p=this.hd;this.bl.forEach((v,m)=>{this.mD.uniforms.t.value=p.texture,this.mD.uniforms.px.value.set(.5/p.width*1,.5/p.height),this.mD.uniforms.th.value=m?0:1.15,f(this.mD,v),p=v}),n.autoClear=!1;for(let v=4;v>0;v--)this.mU.uniforms.t.value=this.bl[v].texture,this.mU.uniforms.px.value.set(1/this.bl[v].width,1/this.bl[v].height),f(this.mU,this.bl[v-1]);n.autoClear=!0,this.mF.uniforms.t.value=this.hd.texture,this.mF.uniforms.b.value=this.bl[0].texture,f(this.mF,null)}}},ad=`vec3 tone(vec3 x){x*=1.58;mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);x=pow(clamp(b*x,0.,1.),vec3(1./2.2));
 // \uC0C9 \uBCF4\uC815: \uC5B4\uB450\uC6B4 \uACF3\uC740 \uBA39\uBE5B \uCCAD\uB85D, \uBC1D\uC740 \uACF3\uC740 \uD55C\uC9C0\uBE5B, \uBD89\uC740\uBE5B\uC740 \uC0B4\uB9BC
 x=mix(x,x*x*(3.-2.*x),.38);float l=dot(x,vec3(.3,.59,.11)),rd=smoothstep(.06,.32,x.r-max(x.g,x.b)*1.02);x=mix(vec3(l),x,mix(.84,1.16,rd));return clamp(x*mix(vec3(.90,1.,1.035),vec3(1.03,1.,.94),smoothstep(.12,.8,l)),0.,1.);}
`;var Tx=.00980392156862745,Xs=510,Ax=.25,Dr=i=>10+i*Tx,od=.5144;function Nr(i,t="hist"){return t=="none"&&(i=Math.min(i,11.2)),t=="slack"?0:i<12.8?8.3*od*Math.sin(Math.PI*(i-6.6)/6.2):-9.9*od*Math.sin(Math.PI*(i-12.8)/6.3)}var Te={panok:{len:28,wid:10,hp:100,v:2.5,tau:7,turn:.085,crew:120,def:3.2,prot:.94},flag:{len:28,wid:10,hp:145,v:2.6,tau:7,turn:.09,crew:125,def:4.6,prot:.969},seki:{len:22,wid:5.6,hp:34,v:3.3,tau:5,turn:.062,crew:70,def:1,prot:.35},ata:{len:34,wid:11,hp:95,v:2.1,tau:10,turn:.03,crew:160,def:1.5,prot:.55},small:{len:12,wid:3.2,hp:13,v:3.7,tau:3,turn:.12,crew:26,def:.6,prot:.15},civil:{len:11,wid:3.6,hp:12,v:1.8,tau:4,turn:.1,crew:8,def:.5,prot:.1}},Ex=[[2300,1950],[1650,1660],[1e3,1090],[720,690],[370,350],[0,0],[-350,-330],[-710,-670],[-1070,-1010],[-1430,-1350],[-1900,-1780],[-2900,-2500],[-4200,-3300]],Rx=[[-1200,-1300],[-1900,-1780],[-2500,-2260],[-3100,-2650],[-3700,-3030],[-4300,-3420],[-4800,-3800]];function ld(i,t){let e=[0];for(let s=1;s<i.length;s++)e.push(e[s-1]+Math.hypot(i[s][0]-i[s-1][0],i[s][1]-i[s-1][1]));let n=e[t];return{P:i,S:e.map(s=>s-n)}}var Ec={strait:ld(Ex,5),open:ld(Rx,2)};function Xn(i,t,e=0,n=[0,0,0,0]){let{P:s,S:r}=i,a=1;for(;a<s.length-1&&r[a]<t;)a++;let o=r[a]-r[a-1],c=(t-r[a-1])/o,h=(s[a][0]-s[a-1][0])/o,u=(s[a][1]-s[a-1][1])/o;return n[0]=s[a-1][0]+h*c*o-u*e,n[1]=s[a-1][1]+u*c*o+h*e,n[2]=h,n[3]=u,n}function Tc(i,t,e){let{P:n,S:s}=i,r=1e18,a=0,o=0;for(let c=1;c<n.length;c++){let h=n[c][0]-n[c-1][0],u=n[c][1]-n[c-1][1],d=Math.hypot(h,u),l=((t-n[c-1][0])*h+(e-n[c-1][1])*u)/(d*d);l=Math.max(c==1?-9:0,Math.min(c==n.length-1?9:1,l));let f=t-n[c-1][0]-h*l,p=e-n[c-1][1]-u*l,v=f*f+p*p;v<r&&(r=v,a=s[c-1]+l*d,o=(-f*u+p*h)/d)}return[a,o]}var Ac=i=>{for(;i>Math.PI;)i-=6.283185307;for(;i<-Math.PI;)i+=6.283185307;return i},Ur=class{constructor(t,e={}){this.land=t,this.o={mode:"rule",seed:1,joseon:13,japan:133,tide:"hist",place:"strait",guns:!0,join:!0,diff:1,...e},this.R=Ec[this.o.place],this.rs=this.o.seed*7919+13|0,this.t=0,this.ev=[],this.ships=[],this.jm=100,this.done=null,this.lost=[0,0],this.brk=0,this.log={},this.f=[0,0],this.q=[0,0,0,0];let n=this.LS=this.o.place=="open"?1050:900;this.vor=this.o.place=="strait"?[[-95,-150,34,1],[-230,-150,28,-1],[-300,-420,38,-1],[-520,-430,32,1],[95,190,30,1],[250,130,26,-1],[-640,-760,42,1],[-60,60,22,-1]]:[];let s=this.o.joseon;for(let o=0;o<s;o++){let c=o==0,h=c?0:(o-s/2)*Math.min(62,760/s)+(o>=s/2?0:-0),u=this.o.mode=="hist"&&!c,d=Xn(this.R,c?n-60:u&&o==s>>1?n+185:u&&o==(s>>1)+1?n+235:n+330+o%2*26,c?0:h);this.add(c?"flag":"panok",1,d[0],d[1],Math.atan2(d[3],-d[2]),{slot:h,name:c?"\uB300\uC7A5\uC120(\uC774\uC21C\uC2E0)":o==s>>1?"\uC548\uC704\uC758 \uBC30":o==(s>>1)+1?"\uAE40\uC751\uD568\uC758 \uBC30":"\uD310\uC625\uC120",role:c?"flag":o==s>>1?"an":o==(s>>1)+1?"kim":"line",mor:c?100:35})}let r=this.o.japan,a=0;for(let o=0;o<r;o++){let c=o>=r-10?"small":o>24&&o%19==7?"ata":"seki",h=this.o.place=="open",u=h?15:5,d=a/u|0,l=a%u-(u-5)/2;a++;let f=(h||this.o.mode=="hist"?430:210)-d*47-this.r()*14,p=f>-1300?26:40,v=Xn(this.R,f,(l-2)*p+(this.r()-.5)*9);this.add(c,0,v[0],v[1],Math.atan2(-v[3],v[2]),{slot:(l-2)*p,mor:70+this.r()*25,bo:this.o.mode=="hist"?1.35:1,name:o==11?"\uB9C8\uB2E4\uC2DC\uC758 \uBC30":c=="ata"?"\uC544\uD0C0\uCF00\uBD80\uB124":c=="small"?"\uACE0\uBC14\uC57C":"\uC138\uD0A4\uBD80\uB124",role:o==11?"boss":o<30?"van":"main",agg:this.r()})}this.ships.forEach(o=>o.v=o.sd?0:2),this.tide=Nr(Dr(0),this.o.tide)*1.18*(this.o.place=="open"?.8:1)}r(){let t=this.rs+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}add(t,e,n,s,r,a){let o=Te[t];this.ships.push({id:this.ships.length,kind:t,sd:e,x:n,z:s,h:r,v:0,vx:0,vz:0,hp:o.hp,crew:1,mor:80,st:"ok",tt:0,anc:e==1,rl:[this.r()*6,this.r()*6,this.r()*4],ar:this.r()*2,fire:0,ph:this.r()*6.28,oar:0,sail:0,roll:0,grap:-1,ord:null,seed:this.r(),aim:-1,act:0,kills:0,...a})}emit(t,e){this.ev.push({type:t,t:this.t,...e})}flowAt(t,e,n){this.land.flow(t,e,n);let s=this.tide;n[0]*=s,n[1]*=s;for(let r of this.vor){let a=r[3]*this.vs,o=t-r[0],c=e-r[1],h=Math.hypot(o,c)/r[2];if(h<2.5){let u=Math.exp(-h*h*.9)*1.2*a/r[2];n[0]-=c*u,n[1]+=o*u}}return n}depth(t,e){return-this.land.raw(t,e)}get alive(){return this.ships.filter(t=>t.sd==0&&t.st=="ok").length}script(){let t=this.t,e=this.log,n=(a,o)=>t>=o&&!e[a]?(e[a]=1,!0):!1,s=this.ships.filter(a=>a.sd==1),r=this.LS;if(n("call",162)){let a=s[0];this.emit("signal",{id:a.id})}if(n("an",164)&&s.forEach(a=>{a.role=="an"&&(a.ord={s:r-95,l:-58},a.mor=90,a.anc=!1,a.bo=2.1)}),n("kim",172)&&s.forEach(a=>{a.role=="kim"&&(a.ord={s:r-70,l:78},a.mor=90,a.anc=!1,a.bo=2)}),n("ant",180)){let a=s.find(o=>o.role=="an");this.ant=this.ships.filter(o=>!o.sd&&o.st=="ok"&&o.role!="boss"&&o.kind=="seki"&&o.grap<0).sort((o,c)=>Math.hypot(o.x-a.x,o.z-a.z)-Math.hypot(c.x-a.x,c.z-a.z)).slice(0,5).map(o=>o.id);for(let[o,c]of this.ant.entries()){let h=this.ships[c];h.ap=[[-9,1],[-7,-1],[6,1],[8,-1],[-24,.1]][o],h.aim=a.id,h.agg=.05,h.grap=-1,h.bo=3}}if(n("ant1",256)&&this.felled(0),n("ant2",262)&&this.felled(1),n("ant3",268)&&this.felled(2),n("help",228)&&(s[0].ord={s:r-90,l:-18}),n("all",286)&&s.forEach((a,o)=>{a.role=="line"&&(a.ord={s:r-20+o%2*16,l:a.slot},a.mor=85,a.anc=!1)}),n("boss",276)){let a=this.ships.find(o=>o.role=="boss");a&&a.st=="ok"&&(a.hp=0,this.kill(a,s[0].id)),this.jm-=18,this.emit("boss",{x:a.x,z:a.z,id:a.id})}n("turn",300)&&this.emit("turn",{}),n("charge",352)&&(s.forEach((a,o)=>{a.ord={s:r-420-o%3*30,l:a.slot*.62},a.bo=1.5,a.anc=!1,a.mor=100}),this.emit("charge",{})),n("rout",372)&&(this.jm=0,this.ships.forEach(a=>{a.bo=a.sd?1.7:2.1+a.seed*.4}),this.emit("rout",{})),n("press",412)&&s.forEach((a,o)=>{a.ord={s:r-760-o%3*40,l:a.slot*.4}})}call(t=3){let e=this.ships.filter(r=>r.sd==1&&r.st=="ok"&&!r.join&&r.kind!="flag"),n=["an","kim"];e.sort((r,a)=>n.includes(a.role)-n.includes(r.role)||Math.abs(r.slot)-Math.abs(a.slot));let s=e.slice(0,t);return s.forEach((r,a)=>{r.join=1,r.mor=Math.max(85,r.mor),r.anc=!1,r.ord={s:this.LS-24+a%2*18,l:r.slot}}),this.emit("signal",{id:0}),s}order(t,e){let n=0,s=t.map(r=>this.ships[r]).filter(r=>r&&r.st=="ok"&&(r.join||r.kind=="flag"));s.sort((r,a)=>r.slot-a.slot);for(let r of s){let a=n-(s.length-1)/2;if(e.x!==void 0){let[o,c]=Tc(this.R,e.x,e.z);r.ord={s:o+n%2*10,l:c+a*48}}else if(e.d!==void 0){let[o,c]=Tc(this.R,r.x,r.z);r.ord={s:o-e.d,l:e.d?c*(e.d>0?.92:1):c}}else e.line!==void 0&&(r.ord={s:this.LS-e.line+n%2*14,l:a*52});r.anc=!1,n++}return s.length}felled(t){let e=this.ships[this.ant?.[t]];e&&e.st=="ok"&&(e.hp=0,this.kill(e,0))}cap(){if(this.o.mode!="hist")return!0;let t=this.t,e=t<110?3:t<160?6:t<230?10:t<300?14:t<360?18:t<450?28:31;return this.lost[0]<e}kill(t,e){if(t.st=="ok"){t.st="sink",t.tt=0,this.lost[t.sd]++,e>=0&&this.ships[e]&&this.ships[e].kills++,t.sd==0?(this.jm-=this.o.mode=="hist"?0:(t.role=="boss"?14:this.o.mode=="cmd"?1.15:1.75)*133/this.o.japan,t.role=="boss"&&this.o.mode!="hist"&&this.emit("boss",{x:t.x,z:t.z,id:t.id})):(this.ships.forEach(n=>{n.sd==1&&(n.mor-=t.kind=="flag"?45:9)}),t.kind=="flag"&&this.emit("flaglost",{})),this.emit("sink",{id:t.id,x:t.x,z:t.z});for(let n of this.ships)n.grap==t.id&&(n.grap=-1)}}step(){let t=Ax,e=Dr(this.t);this.tide=Nr(e,this.o.tide)*1.18*(this.o.place=="open"?.8:1),this.vs=Math.min(3,Math.abs(this.tide)*.62)*Math.sign(this.tide||1),this.o.mode=="hist"&&this.script();let n=this.ships,s=n.filter(l=>l.st=="ok"),r=s.filter(l=>l.sd==1),a=s.filter(l=>l.sd==0),o=this.o.mode=="hist";if(!o){for(let l of r)l.role!="flag"&&this.o.mode=="rule"&&this.o.join&&this.t>(l.role=="an"?150:l.role=="kim"?160:225+l.id%12*4)&&!l.ord&&(l.ord={s:this.LS-20+l.id%2*18,l:l.slot},l.anc=!1,l.mor=Math.max(l.mor,80)),l.mor<12&&!l.flee&&(l.flee=1,l.ord={s:this.LS+1500,l:l.slot},l.anc=!1);if(this.o.mode=="rule"&&this.jm<34&&!this.log.chg){this.log.chg=1;for(let l of r)l.ord={s:this.LS-430,l:l.slot*.6}}this.jm-=t*(this.tide<0?(this.o.place=="open"?.012:.085)*Math.min(1,-this.tide/2):-.004),this.jm<=24&&!this.log.rout&&(this.log.rout=1,this.emit("rout",{}))}let c=o?this.log.rout:this.log.rout,h=60,u=new Map;for(let l of s){let f=(l.x/h|0)*4096+(l.z/h|0);(u.get(f)||u.set(f,[]).get(f)).push(l)}let d=new Map;for(let l of a)l.aim>=0&&d.set(l.aim,(d.get(l.aim)||0)+1);for(let l of s){let f=Te[l.kind],p=0,v=0,m=0,x=null,[M,E]=Tc(this.R,l.x,l.z);if(l.ps=M,l.sd==1){let O=l.ord||{s:l.kind=="flag"?this.LS-60:this.LS+330+l.id%2*26,l:l.kind=="flag"?0:l.slot},Y=O.x!==void 0?[O.x,O.z]:Xn(this.R,O.s,O.l,this.q);p=Y[0]-l.x,v=Y[1]-l.z;let et=Math.hypot(p,v);if(et>16)m=f.v*(l.bo||1)*Math.min(1,et/40)*(l.flee?1.1:1),l.anc=!1;else{l.anc=!0,m=0;let J=null,St=330;for(let H of a){let nt=Math.hypot(H.x-l.x,H.z-l.z);nt<St&&(St=nt,J=H)}if(J){let H=Math.atan2(-(J.z-l.z),J.x-l.x);x=Ac(H-l.h)>0?H-1.35:H+1.35}else{let H=Xn(this.R,M,0,this.q);x=Math.atan2(H[3],-H[2])}}}else if(c){let O=Xn(this.R,M-130,E*.6+l.slot*.3,this.q);if(p=O[0]-l.x,v=O[1]-l.z,m=f.v*1.35,l.grap=-1,l.aim=-1,M<-1450||this.o.place=="open"&&M<-520){l.st="gone";continue}}else{let O=null,Y=1e9;if(l.aim>=0){let et=n[l.aim];(et.st!="ok"||Math.hypot(et.x-l.x,et.z-l.z)>420)&&(l.aim=-1)}if(l.aim<0&&!(this.o.place=="open"&&l.agg>.62)&&(l.id*7+Math.round(this.t*4))%8==0)for(let et of r){let J=Math.hypot(et.x-l.x,et.z-l.z)+(d.get(et.id)||0)*34;J<Y&&J<560&&(Y=J,O=et)}if(O){let et=this.o.place=="open"?15:O.kind=="flag"?13:9;(d.get(O.id)||0)<et&&(l.aim=O.id,d.set(O.id,(d.get(O.id)||0)+1))}if(l.aim>=0){let et=n[l.aim],J=et.x-l.x,St=et.z-l.z,H=Math.hypot(J,St),nt=l.agg<(o?.3:.36)*this.o.diff&&(!o||this.t<330),ht=nt?0:46+l.seed*70;if(H>ht+8||nt){let Mt=l.seed*6.283,at=nt?Math.min(11,H*.3):ht*.8;if(l.ap&&this.t<330){let It=Math.cos(et.h),ne=-Math.sin(et.h),bt=(Te[et.kind].wid+Te[l.kind].wid)*.5+.6,Vt=J+It*l.ap[0]-ne*bt*l.ap[1],te=St+ne*l.ap[0]+It*bt*l.ap[1],Ot=Math.hypot(Vt,te);p=Vt,v=te,m=Ot<2.5?0:It&&Te.seki.v*l.bo*Math.min(1,Ot/26),Ot<9&&(x=et.h+(l.ap[0]>0?Math.PI:0))}else p=J+Math.cos(Mt)*at*(nt?.6:1),v=St+Math.sin(Mt)*at*(nt?.6:1),m=f.v*(l.bo||1)*(nt?1:Math.min(1,(H-ht)/50))}else x=Math.atan2(-St,J)+(l.seed>.5?1.1:-1.1),m=.5}else{let et=M>this.LS+80,J=this.o.place=="open",St=!J&&!et&&M>this.LS-330&&r.some(nt=>Math.abs(nt.ps-M)<420),H=Xn(this.R,M+110,J?E+(l.slot>0?1:-1)*Math.max(0,620-Math.abs(E))*.25:Math.max(-150,Math.min(150,E*.75+l.slot*.4)),this.q);if(p=H[0]-l.x,v=H[1]-l.z,m=St?.6:f.v*(J?1:.8),M>this.LS+(J?520:900)){l.st="gone",this.brk++,this.jm+=2;continue}}}let T=this.flowAt(l.x,l.z,this.f),w=l.h,S=Math.hypot(p,v)||1,g=p/S*m,b=v/S*m;m>0&&!(l.sd==0&&l.aim<0)&&(g-=T[0]*.75,b-=T[1]*.75);let L=this.depth(l.x,l.z);if(L<4.5){let Y=this.depth(l.x+26,l.z)-this.depth(l.x-26,l.z),et=this.depth(l.x,l.z+26)-this.depth(l.x,l.z-26),J=Math.hypot(Y,et)||1,St=(4.5-L)*.9;g+=Y/J*St,b+=et/J*St,L<2.2&&(l.x+=Y/J*t*4,l.z+=et/J*t*4)}let C=l.x/h|0,N=l.z/h|0;for(let O=C-1;O<=C+1;O++)for(let Y=N-1;Y<=N+1;Y++){let et=u.get(O*4096+Y);if(et)for(let J of et){if(J===l)continue;let St=l.x-J.x,H=l.z-J.z,nt=Math.hypot(St,H)||.1,ht=Te[J.kind],Mt=Math.abs(Math.cos(l.h)*St-Math.sin(l.h)*H)/nt,at=Math.abs(Math.cos(J.h)*St-Math.sin(J.h)*H)/nt,It=f.wid*.5+(f.len-f.wid)*.5*Mt*Mt,ne=ht.wid*.5+(ht.len-ht.wid)*.5*at*at,bt=It+ne;if(nt<bt+15&&J.sd==l.sd&&!l.ap){let Vt=(bt+15-nt)/15*1.5;g+=St/nt*Vt,b+=H/nt*Vt}if(nt<bt){let Vt=f.len*f.wid,te=ht.len*ht.wid,Ot=(bt-nt)*te/(Vt+te)*.55;l.x+=St/nt*Ot,l.z+=H/nt*Ot;let ve=Math.hypot(l.vx-J.vx,l.vz-J.vz);J.sd!=l.sd?(l.sd==0&&l.grap<0&&l.agg<.4&&!c&&(l.grap=J.id,l.kind!="small"&&this.emit("grap",{id:l.id,to:J.id})),l.sd==0&&J.kind!="civil"&&ve>1.6&&this.r()<.05*t*ve&&(l.hp-=9,this.emit("crash",{x:(l.x+J.x)/2,z:(l.z+J.z)/2}),l.hp<=0&&this.cap()&&this.kill(l,J.id))):l.sd==0&&l.id<J.id&&ve>1.4&&this.tide<0&&Math.hypot(T[0],T[1])>1&&this.r()<.05*t&&(l.hp-=6,J.hp-=6,this.emit("crash",{x:(l.x+J.x)/2,z:(l.z+J.z)/2}),l.hp<=0&&this.cap()&&this.kill(l,-1))}}}if(l.st!="ok")continue;let U=Math.hypot(g,b);(U>.12&&x===null||U>1.2)&&(w=Math.atan2(-b,g)),x!==null&&U<=1.2&&(w=x);let I=Ac(w-l.h),F=!1;l.anc&&x===null&&(U=0);let W=f.turn*(.55+.45*Math.min(1,Math.abs(l.v)/2));l.h=Ac(l.h+Math.max(-W*t,Math.min(W*t,I*.8*t)));let q=Math.min(U,f.v*(l.bo||1)*1.12)*Math.max(-.15,Math.cos(I));if(l.anc&&(q=Math.min(q,.4)*0),l.grap>=0){let O=n[l.grap];if(O.st!="ok")l.grap=-1;else{let Y=O.x-l.x,et=O.z-l.z,J=Math.hypot(Y,et);J>34&&(l.grap=-1),l.ap||(q=J>13?1:0)}}l.v+=(q-l.v)*t/f.tau*1.8;let B=l.anc||l.grap>=0?.04:1;l.vx=Math.cos(l.h)*l.v+T[0]*B,l.vz=-Math.sin(l.h)*l.v+T[1]*B,l.x+=l.vx*t,l.z+=l.vz*t;let Z=.5+Math.abs(l.v)*.75+(l.anc?0:Math.hypot(T[0],T[1])*.2);l.oar+=((l.v>.35||!l.anc?Math.min(1,.45+l.v*.28):0)-l.oar)*t*.8,l.ph+=Z*t*(l.oar>.05?1.5:.2),l.sail+=((l.sd==0?c||l.aim<0&&this.t<60&&l.ps<this.LS-420?1:0:this.t<14||c&&l.v>1?1:0)-l.sail)*t*.22,l.roll*=1-t*1.2,l.act=Math.max(0,l.act-t*.1),l.fire>0&&(l.hp-=t*(l.sd?.25:1.25)*l.fire,l.fire+=t*(l.sd?-.12:.035),l.fire>1&&(l.fire=1),l.fire<0&&(l.fire=0),l.hp<=0&&(this.cap()?this.kill(l,l.fb??-1):(l.hp=5,l.fire=0)))}for(let l of r){if(l.st!="ok")continue;let f=this.o.guns,p=null,v=1e9;for(let w=0;w<3;w++)l.rl[w]-=t*(this.drum>this.t?1.7:1)*(o&&l.kind=="flag"&&this.t<230?1.8:1);l.ar-=t*(this.drum>this.t?1.7:1);let m=Math.cos(l.h),x=-Math.sin(l.h),M=[null,null,null],E=[1e9,1e9,1e9],T=l.foc??-1;for(let w of a){if(w.st!="ok")continue;let S=w.x-l.x,g=w.z-l.z,b=Math.hypot(S,g);if(b<v&&(v=b,p=w),b>360)continue;let L=(S*m+g*x)/b,C=(-S*x+g*m)/b,N=L>.8?2:C>.45?0:C<-.45?1:-1;if(N<0)continue;let U=b*(w.id==T?.2:1)*(w.kind=="ata"?.8:1);U<E[N]&&(E[N]=U,M[N]=w)}if(f)for(let w=0;w<3;w++){let S=M[w];if(!S||l.rl[w]>0)continue;l.rl[w]=(w==2?15:12)+this.r()*5;let g=w==2?2:6;l.act=1,l.roll+=(w==0?-1:w==1?1:0)*.035;for(let b=0;b<g;b++){let L=Math.hypot(S.x-l.x,S.z-l.z),C=this.r()<((o?.6:.44)*(1-L/400)+.04)*(S.kind=="small"?.7:1)*(c&&!o?.22:1),N=w==2?13:[-7.8,-5.5,.2,2.4,4.6,6.8][b],U=w==2?(b-.5)*3.4:w==0?5.2:-5.2,I=w==2||this.r()<.14;this.emit("shot",{id:l.id,to:S.id,dl:b*.22+this.r()*.16,lx:N,lz:U,hit:C,big:I,sx:this.r()-.5,sz:this.r()-.5,k:w}),C&&(S.hp-=(I?15:5.6)*(.7+this.r()*.6)*(S.kind=="ata"?.8:1),S.crew-=.035+this.r()*.05,S.mor-=2,this.r()<.035&&(S.fire=Math.max(S.fire,.3),S.fb=l.id))}S.hp<=0&&(this.cap()?this.kill(S,l.id):S.hp=6+this.r()*8)}if(p&&v<150&&l.ar<=0){l.ar=1.1+this.r()*1.3,l.act=1;let w=this.r()<.3;this.emit("arrow",{id:l.id,to:p.id,n:w?5:9,fire:w}),p.crew-=.012*(1-Te[p.kind].prot)*(1.2-v/190)*3,w&&this.r()<.17&&(p.fire=Math.max(p.fire,.25),p.fb=l.id,this.emit("ignite",{id:p.id})),p.crew<.12&&this.cap()?this.kill(p,l.id):p.crew=Math.max(p.crew,.1)}}for(let l of a){if(l.st!="ok"||l.aim<0)continue;let f=n[l.aim];if(f.st!="ok")continue;let p=Math.hypot(f.x-l.x,f.z-l.z);if(l.ar-=t,p<115&&l.ar<=0&&(l.ar=3.4+this.r()*3.2,l.act=1,this.emit("gun",{id:l.id,to:f.id,n:l.kind=="small"?3:8}),f.crew-=(1-Te[f.kind].prot)*.034*(1.25-p/140)*l.crew*this.o.diff*(o?.5:1.12),f.mor-=.18,f.act=Math.max(f.act,.6),this.r()<.12&&(f.hp-=1.2*this.o.diff)),l.grap==f.id){let v=l.crew*(l.kind=="ata"?2:l.kind=="small"?.4:1)*t*.0125*this.o.diff*(o?.45:1);f.crew-=v/Te[f.kind].def,f.mor-=t*.12,l.crew-=t*.0125*f.crew*Te[f.kind].def*.42,l.act=f.act=1,l.crew<.15&&(this.cap()?this.kill(l,f.id):l.crew=.3)}(f.crew<.22&&!o||f.hp<=0&&!o)&&this.kill(f,-1)}for(let l of n)l.st=="sink"&&(l.tt+=t,this.flowAt(l.x,l.z,this.f),l.vx=this.f[0]*.8,l.vz=this.f[1]*.8,l.x+=l.vx*t,l.z+=l.vz*t,l.oar*=.97,l.v*=.97,l.tt>46&&(l.st="gone"));if(this.t+=t,!this.done){let l=n.filter(v=>v.sd==1&&v.st=="ok"),f=n[0].st=="ok",p=this.alive;o?this.t>=Xs&&(this.done="win"):!f||l.length<this.o.joseon*.4?this.done="lose":this.brk>=25?this.done="break":c&&(p<8||this.t-(this.rt??=this.t)>95)?this.done="win":this.t>=Xs&&(this.done=c||this.jm<45?"win":"hold")}}snap(){return JSON.stringify({s:this.ships,t:this.t,rs:this.rs,jm:this.jm,lost:this.lost,brk:this.brk,log:this.log,rt:this.rt})}load(t){let e=JSON.parse(t);this.ships=e.s,this.t=e.t,this.rs=e.rs,this.jm=e.jm,this.lost=e.lost,this.brk=e.brk,this.log=e.log,this.rt=e.rt,this.done=null,this.ev=[],this.tide=Nr(Dr(this.t),this.o.tide)*1.18,this.vs=Math.min(3,Math.abs(this.tide)*.62)*Math.sign(this.tide||1)}};var Yo=class{constructor(){this.on=!1,this.vol=.8,this.last={}}start(){if(this.c){this.c.resume(),this.on=!0;return}let t=this.c=new(window.AudioContext||window.webkitAudioContext);this.m=t.createGain(),this.m.gain.value=this.vol;let e=t.createDynamicsCompressor();e.threshold.value=-20,e.ratio.value=6,e.attack.value=.004,e.release.value=.22;let n=t.createBiquadFilter();n.type="highpass",n.frequency.value=48;let s=t.createWaveShaper(),r=new Float32Array(1025);for(let f=0;f<1025;f++){let p=f/512-1;r[f]=Math.tanh(p*1.5)*.93/Math.tanh(1.5)}s.curve=r,this.m.connect(n).connect(e).connect(s).connect(t.destination);let a=t.sampleRate*3,o=this.nb=t.createBuffer(1,a,t.sampleRate),c=o.getChannelData(0);for(let f=0;f<a;f++)c[f]=Math.random()*2-1;let h=t.createBuffer(2,t.sampleRate*2.4,t.sampleRate);for(let f=0;f<2;f++){let p=h.getChannelData(f);for(let v=0;v<p.length;v++)p[v]=(Math.random()*2-1)*Math.pow(1-v/p.length,3.2)}this.rv=t.createConvolver(),this.rv.buffer=h;let u=t.createGain();u.gain.value=.38,this.rv.connect(u).connect(this.m);let d=(f,p,v,m="bandpass")=>{let x=t.createBufferSource();x.buffer=o,x.loop=!0,x.playbackRate.value=.7+Math.random()*.4;let M=t.createBiquadFilter();M.type=m,M.frequency.value=f,M.Q.value=p;let E=t.createGain();return E.gain.value=v,x.connect(M).connect(E).connect(this.m),x.start(0,Math.random()*2),{fl:M,a:E}};this.sea=d(420,.4,.05),this.roar=d(160,.5,0),this.hiss=d(2600,.5,.008),this.wind=d(300,2,.012);let l=[73.4,110,146.8].map((f,p)=>{let v=t.createOscillator();v.type=p?"sine":"triangle",v.frequency.value=f;let m=t.createGain();return m.gain.value=0,v.connect(m).connect(this.rv),m.connect(this.m),v.start(),m});this.dr=l,this.beat=t.currentTime+.5,this.bn=0,this.on=!0}set(t){this.vol=t,this.m&&this.m.gain.setTargetAtTime(t,this.c.currentTime,.05)}g(t,e,n,s){let r=this.c.createGain();return r.gain.setValueAtTime(0,s),r.gain.linearRampToValueAtTime(n,s+t),r.gain.exponentialRampToValueAtTime(8e-4,s+t+e),r}noise(t,e,n,s,r,a=0,o="lowpass",c=.6){let h=this.c,u=h.createBufferSource();u.buffer=this.nb;let d=h.createBiquadFilter();d.type=o,d.frequency.setValueAtTime(e,t),d.frequency.exponentialRampToValueAtTime(n,t+s);let l=this.g(.004,s,r,t),f=h.createStereoPanner();if(f.pan.value=a,u.connect(d).connect(l).connect(f).connect(this.m),c){let p=h.createGain();p.gain.value=c,f.connect(p).connect(this.rv)}u.start(t,Math.random()*2,s+.1)}tone(t,e,n,s,r,a="sine",o=.004,c=.4){let h=this.c,u=h.createOscillator();u.type=a,u.frequency.setValueAtTime(e,t),u.frequency.exponentialRampToValueAtTime(n,t+s*.6);let d=this.g(o,s,r,t);if(u.connect(d).connect(this.m),c){let l=h.createGain();l.gain.value=c,d.connect(l).connect(this.rv)}u.start(t),u.stop(t+s+o+.05)}ok(t,e){let n=this.c.currentTime;return n-(this.last[t]||-9)<e?!1:(this.last[t]=n,!0)}ev(t,e,n){if(!this.on)return;let s=this.c.currentTime+Math.min(1.2,e/340),r=1/(1+e/95),a=1/(1+e/260);if(t=="cannon"&&this.ok(t,.05)&&(this.noise(s,4200*a+500,240,1.5,1.5*r,n,"lowpass",1.1),this.noise(s+.01,900,320,.8,.9*r,n,"bandpass",.8),this.tone(s,128,42,.7,.5*r),e<200&&this.noise(s,2600,1200,.14,.8*r,n,"highpass",.3)),t=="gun"&&this.ok(t,.07))for(let o=0;o<4;o++)this.noise(s+Math.random()*.5,4200*a+500,420,.17,.55*r,n+(Math.random()-.5)*.3,"lowpass",.7);if(t=="arrow"&&e<150&&this.ok(t,.25)&&this.noise(s,3800,1300,.3,.16*r,n,"bandpass",.2),t=="splash"&&this.ok(t,.09)&&this.noise(s,1600*a+300,320,1.1,.5*r,n,"lowpass",.3),t=="crash"&&this.ok(t,.12)){this.noise(s,1300*a+200,140,.5,.8*r,n,"lowpass",.5);for(let o=0;o<4;o++)this.noise(s+.03+Math.random()*.25,2600,700,.05,.45*r,n,"bandpass",.3)}if(t=="tap"){let o=this.c.currentTime;this.tone(o,1150,760,.05,.16,"triangle",.001,.15),this.noise(o,3200,1500,.03,.14,0,"bandpass",.1)}if(t=="drum"){let o=this.c.currentTime;this.tone(o,170,84,.5,.42,"triangle",.002,.6),this.noise(o,1700,300,.12,.5,0,"lowpass",.4)}if(t=="sunk"){let o=this.c.currentTime,c=e<1e8?1/(1+e/400):.4;this.tone(o,140,58,.9,.55*c,"triangle",.003,.9),this.noise(o+.08,900,130,1.6,.5*c,0,"lowpass",.9);for(let h=0;h<6;h++)this.noise(o+.1+Math.random()*.7,2300,600,.06,.4*c,0,"bandpass",.4)}if(t=="horn")for(let[o,c,h]of[[0,196,1.5],[1.6,233,.8],[2.3,196,2.2]])this.tone(this.c.currentTime+o,c*.97,c,h,.26,"sawtooth",.12,1),this.tone(this.c.currentTime+o,c*1.5,c*1.503,h,.12,"triangle",.15,1);if(t=="gong"){let o=this.c.currentTime;for(let[c,h]of[[118,.3],[187,.18],[263,.12],[391,.07]])this.tone(o,c*1.01,c,4.5,h,"sine",.01,1)}}tick(t,e,n){if(!this.on)return;let s=this.c.currentTime,r=(o,c,h=.6)=>o.setTargetAtTime(c,s,h),a=Math.max(.12,1/(1+n/160));for(r(this.sea.a.gain,.09+.15*a),r(this.roar.a.gain,.34*a*Math.min(1,t/4.5)),r(this.hiss.a.gain,(.02+.07*Math.min(1,t/4.5))*a),r(this.roar.fl.frequency,120+t*46),r(this.dr[0].gain,.03+.03*e,2),r(this.dr[1].gain,.024*e,2),r(this.dr[2].gain,.018*e,2);this.beat<s+.15;){let o=this.beat,c=this.bn++%8;if(e>.12){let h=e>.6?[1,0,.45,.55,.9,0,.6,.35]:[1,0,0,.4,.7,0,0,0];h[c]&&(this.tone(o,150,82,.42,.2*h[c]*e,"triangle",.003,.7),this.noise(o,1500,300,.13,.34*h[c]*e,0,"lowpass",.5))}this.beat+=e>.6?.26:.4}this.beat<s&&(this.beat=s+.1)}};var qn=[{t:0,name:"\uC801\uC120 133\uCC99",cap:[[1,8,"1597\uB144 9\uC6D4 16\uC77C \uC544\uCE68, \uC77C\uBCF8 \uBC30 133\uCC99\uC774 \uC6B8\uB3CC\uBAA9\uC73C\uB85C \uB4E4\uC5B4\uC635\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[9,17,"\uC6B8\uB3CC\uBAA9\uC740 \uAC00\uC7A5 \uC881\uC740 \uACF3\uC774 300m\uCBE4 \uB418\uB294 \uBC14\uB2F7\uAE38\uC785\uB2C8\uB2E4. \uBB3C\uC774 \uC881\uC740 \uD2C8\uC73C\uB85C \uBAB0\uB824 \uAC15\uBB3C\uCC98\uB7FC \uBE60\uB974\uAC8C \uD750\uB985\uB2C8\uB2E4.","\uC2E4\uC81C \uC9C0\uD615 \uC790\uB8CC"],[18,27,"\uC9C0\uAE08 \uBB3C\uC0B4\uC740 \uBD81\uC11C\uCABD, \uACE7 \uC870\uC120 \uC218\uAD70 \uCABD\uC73C\uB85C \uD750\uB985\uB2C8\uB2E4. \uC77C\uBCF8 \uBC30\uB4E4\uC774 \uBB3C\uC0B4\uC744 \uD0C0\uACE0 \uBE60\uB974\uAC8C \uB2E4\uAC00\uC635\uB2C8\uB2E4.","\uC870\uB958 \uCD94\uC0B0 \uC5F0\uAD6C"],[28,38,"\uBB3C\uAE38\uC774 \uB05D\uB098\uB294 \uACF3\uC5D0 \uC870\uC120 \uBC30 13\uCC99\uC774 \uAE30\uB2E4\uB9BD\uB2C8\uB2E4. \uADF8\uC911 \uD55C \uCC99\uB9CC \uC55E\uC73C\uB85C \uB098\uC640 \uC788\uC2B5\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"]]},{t:40,name:"\uB300\uC7A5\uC120 \uD640\uB85C \uB098\uC11C\uB2E4",cap:[[1,9,"\uC774\uC21C\uC2E0\uC774 \uD0C4 \uB300\uC7A5\uC120\uC785\uB2C8\uB2E4. \uB2E4\uB978 \uBC30\uB4E4\uC740 \uAC81\uC744 \uBA39\uACE0 \uBA40\uB9AC \uBB3C\uB7EC\uB098 \uC788\uC2B5\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[12,20,"\u201C\uC801\uC758 \uBC30\uAC00 \uB9CE\uC544\uB3C4 \uC6B0\uB9AC \uBC30\uB97C \uBC14\uB85C \uB36E\uCE58\uC9C0\uB294 \uBABB\uD55C\uB2E4. \uD754\uB4E4\uB9AC\uC9C0 \uB9D0\uACE0 \uD798\uAECF \uC3D8\uC544\uB77C.\u201D","\uB09C\uC911\uC77C\uAE30"],[36,44,"\uD310\uC625\uC120\uC740 \uBC14\uB2E5\uC774 \uD3C9\uD3C9\uD558\uACE0 \uAC11\uD310\uC774 \uB192\uC2B5\uB2C8\uB2E4. \uC81C\uC790\uB9AC\uC5D0\uC11C \uB3CC\uBA70 \uC591\uC606\uC758 \uCD1D\uD1B5\uC744 \uBC88\uAC08\uC544 \uC3E0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","\uD568\uC120 \uC5F0\uAD6C"],[56,64,"\uC77C\uBCF8 \uBC30\uB294 \uBE60\uB974\uC9C0\uB9CC \uC587\uACE0 \uB0AE\uC2B5\uB2C8\uB2E4. \uAC00\uAE4C\uC774 \uBD99\uC5B4 \uC62C\uB77C\uD0C0\uC57C \uC774\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","\uD568\uC120 \uC5F0\uAD6C"],[84,92,"\uB300\uC7A5\uC120\uC774 \uBC84\uD2F0\uB294 \uB3D9\uC548 \uB4A4\uCABD \uBC30\uB4E4\uC740 \uC544\uC9C1 \uC6C0\uC9C1\uC774\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[104,113,"\uC881\uC740 \uBB3C\uAE38 \uD0D3\uC5D0 \uC77C\uBCF8 \uBC30\uB294 \uD55C\uAEBC\uBC88\uC5D0 \uB364\uBE44\uC9C0 \uBABB\uD558\uACE0 \uC904\uC9C0\uC5B4 \uAE30\uB2E4\uB9BD\uB2C8\uB2E4.","\uD1B5\uC124"]]},{t:160,name:"\uCD08\uC694\uAE30\uB97C \uC62C\uB9AC\uB2E4",cap:[[1,9,"\uC774\uC21C\uC2E0\uC774 \uBD80\uD558 \uC7A5\uC218\uB97C \uBD80\uB974\uB294 \uAE43\uBC1C, \uCD08\uC694\uAE30\uB97C \uC62C\uB9BD\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[11,19,"\uAC70\uC81C \uD604\uB839 \uC548\uC704\uC758 \uBC30\uAC00 \uBA3C\uC800 \uC635\uB2C8\uB2E4. \u201C\uC548\uC704\uC57C, \uAD70\uBC95\uC5D0 \uC8FD\uACE0 \uC2F6\uC73C\uB0D0? \uB3C4\uB9DD\uAC04\uB4E4 \uC5B4\uB514\uC11C \uC0B4\uACA0\uB290\uB0D0?\u201D","\uB09C\uC911\uC77C\uAE30"],[22,31,"\uC911\uAD70\uC7A5 \uAE40\uC751\uD568\uC758 \uBC30\uB3C4 \uB2E4\uAC00\uC635\uB2C8\uB2E4. \uB450 \uBC30\uAC00 \uC801\uC9C4\uC73C\uB85C \uACE7\uC7A5 \uB4E4\uC5B4\uAC11\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[42,50,"\uC774\uC81C \uC14B\uC785\uB2C8\uB2E4. \uBB3C\uC0B4\uC740 \uC870\uAE08\uC529 \uB290\uB824\uC9C0\uACE0 \uC788\uC2B5\uB2C8\uB2E4.","\uC870\uB958 \uCD94\uC0B0 \uC5F0\uAD6C"]]},{t:226,name:"\uC548\uC704\uC758 \uBC30\uB97C \uAD6C\uD558\uB2E4",cap:[[1,9,"\uC77C\uBCF8 \uBC30\uB4E4\uC774 \uC548\uC704\uC758 \uBC30\uC5D0 \uAC1C\uBBF8 \uB5BC\uCC98\uB7FC \uB2EC\uB77C\uBD99\uC5B4 \uAE30\uC5B4\uC624\uB985\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[12,20,"\uC548\uC704\uC758 \uBCD1\uC0AC\uB4E4\uC774 \uBABD\uB465\uC774\uC640 \uAE34 \uCC3D, \uB3CC\uB85C \uB9C9\uC544 \uB0C5\uB2C8\uB2E4. \uBAA8\uB450 \uC9C0\uCCD0 \uAC11\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[23,32,"\uC774\uC21C\uC2E0\uC774 \uBC43\uBA38\uB9AC\uB97C \uB3CC\uB824 \uB2EC\uB824\uAC00 \uBE57\uBC1C\uCE58\uB4EF \uC3D8\uC544 \uB311\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"]]},{t:274,name:"\uC801\uC7A5\uC774 \uC4F0\uB7EC\uC9C0\uB2E4",cap:[[2,11,"\uC77C\uBCF8 \uC7A5\uC218 \uB9C8\uB2E4\uC2DC\uAC00 \uC4F0\uB7EC\uC9D1\uB2C8\uB2E4. \uC774\uB97C \uBCF8 \uC77C\uBCF8\uAD70\uC758 \uAE30\uC138\uAC00 \uD06C\uAC8C \uAEBE\uC785\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[12,21,"\uB9C8\uB2E4\uC2DC\uB294 \uAD6C\uB8E8\uC2DC\uB9C8 \uBBF8\uCE58\uD6C4\uC0AC\uB77C\uB294 \uC758\uACAC\uC774 \uB9CE\uC9C0\uB9CC, \uB2E4\uB978 \uC758\uACAC\uB3C4 \uC788\uC2B5\uB2C8\uB2E4.","\uC758\uACAC\uC774 \uAC08\uB9BC"]]},{t:298,name:"\uBB3C\uC0B4\uC774 \uBC14\uB00C\uB2E4",cap:[[1,9,"\uB0AE 12\uC2DC 48\uBD84 \uBB34\uB835, \uBB3C\uC0B4\uC774 \uBA48\uCDA5\uB2C8\uB2E4.","\uC870\uB958 \uCD94\uC0B0 \uC5F0\uAD6C"],[11,20,"\uADF8\uB9AC\uACE0 \uBC18\uB300\uB85C \uD750\uB974\uAE30 \uC2DC\uC791\uD569\uB2C8\uB2E4. \uC774\uC81C \uBB3C\uC740 \uC77C\uBCF8 \uBC30\uB4E4\uC744 \uB4A4\uB85C \uBC00\uC5B4\uB0C5\uB2C8\uB2E4.","\uC870\uB958 \uCD94\uC0B0 \uC5F0\uAD6C"],[24,33,"133\uCC99\uC774 \uC881\uC740 \uBB3C\uAE38\uC5D0 \uC5C9\uCF1C \uC11C\uB85C \uBD80\uB52A\uCE69\uB2C8\uB2E4. \uB9CE\uC740 \uC218\uAC00 \uC624\uD788\uB824 \uC9D0\uC774 \uB429\uB2C8\uB2E4.","\uD1B5\uC124"],[38,48,"\uB4A4\uC5D0 \uC788\uB358 \uC870\uC120 \uBC30\uB4E4\uB3C4 \uBAA8\uB450 \uB098\uC640 \uB300\uC7A5\uC120 \uC606\uC5D0 \uC12D\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"]]},{t:350,name:"\uBAA8\uB450 \uB098\uC544\uAC00\uB2E4",cap:[[1,9,"\uBD81\uC744 \uC6B8\uB9AC\uBA70 13\uCC99\uC774 \uD55C\uAEBC\uBC88\uC5D0 \uB098\uC544\uAC11\uB2C8\uB2E4. \uC9C0\uC790\uCD1D\uD1B5\uACFC \uD604\uC790\uCD1D\uD1B5 \uC18C\uB9AC\uAC00 \uC0B0\uACFC \uBC14\uB2E4\uB97C \uB4A4\uD754\uB4ED\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[22,31,"\uC77C\uBCF8 \uBC30\uB4E4\uC774 \uBC43\uBA38\uB9AC\uB97C \uB3CC\uB824 \uBB3C\uB7EC\uB0A9\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[42,52,"\uC774\uB0A0 \uBD80\uC21C \uC77C\uBCF8 \uBC30\uB294 31\uCC99\uC774\uB77C\uACE0 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uC870\uC120 \uBC30\uB97C \uC783\uC5C8\uB2E4\uB294 \uB9D0\uC740 \uC77C\uAE30\uC5D0 \uC5C6\uC2B5\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"]]},{t:430,name:"\uD558\uB298\uC774 \uB3C4\uC6B4 \uC77C",cap:[[2,11,"\uC77C\uBCF8 \uC218\uAD70\uC740 \uC11C\uD574\uB85C \uB098\uAC00\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uACE1\uC2DD\uC774 \uB098\uB294 \uC804\uB77C\uB3C4\uC640 \uC11C\uC6B8\uB85C \uAC00\uB294 \uBC14\uB2F7\uAE38\uC744 \uC9C0\uCF1C \uB0C8\uC2B5\uB2C8\uB2E4.","\uD1B5\uC124"],[16,26,"\uADF8\uB0A0 \uBC24 \uC774\uC21C\uC2E0\uC740 \uC77C\uAE30\uC5D0 \uC801\uC5C8\uC2B5\uB2C8\uB2E4. \u201C\uC774\uB294 \uCC38\uC73C\uB85C \uD558\uB298\uC774 \uB3C4\uC6B4 \uC77C\uC774\uB2E4.\u201D","\uB09C\uC911\uC77C\uAE30"],[34,46,"\uBB3C\uC0B4, \uC881\uC740 \uBC14\uB2F7\uAE38, \uD2BC\uD2BC\uD55C \uBC30\uC640 \uCD1D\uD1B5, \uADF8\uB9AC\uACE0 \uBB3C\uB7EC\uC11C\uC9C0 \uC54A\uC740 \uC0AC\uB78C\uB4E4. \uBB34\uC5C7\uC774 \uAC00\uC7A5 \uD070 \uD798\uC774\uC5C8\uC744\uAE4C\uC694?","\uC0DD\uAC01\uD574 \uBCF4\uAE30"]]}],cd=[["\uB0A0\uC9DC, \uBC30 \uC218, \uC2F8\uC6C0\uC758 \uD750\uB984","\u300E\uB09C\uC911\uC77C\uAE30\u300F \uC815\uC720\uB144 9\uC6D4 16\uC77C \uAE30\uB85D. \uC870\uC120 \uC804\uC120\uC740 13\uCC99, \uC77C\uBCF8 \uBC30\uB294 133\uCC99, \uBD80\uC21C \uBC30\uB294 31\uCC99\uC73C\uB85C \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uC77C\uBCF8 \uBC30 \uC218\uB294 330\uC5EC \uCC99\uC774\uB77C\uB294 \uAE30\uB85D\uB3C4 \uC788\uC2B5\uB2C8\uB2E4."],["\uBB3C\uC0B4\uC774 \uBC14\uB010 \uC2DC\uAC01","\uC6B8\uB3CC\uBAA9 \uC870\uB958\uB97C \uAC70\uAFB8\uB85C \uACC4\uC0B0\uD55C \uC5F0\uAD6C\uC758 \uCD94\uC0B0\uAC12\uC785\uB2C8\uB2E4. \uBB3C\uC0B4\uC774 \uBA48\uCD98 \uB54C 06:36, 12:48, 19:06. \uAC00\uC7A5 \uBE60\uB978 \uB54C 09:30 \uBD81\uC11C\uCABD 8.3\uB178\uD2B8, 16:12 \uB0A8\uB3D9\uCABD 9.9\uB178\uD2B8."],["\uB545 \uBAA8\uC591","Copernicus GLO-30 \uB192\uC774 \uC790\uB8CC. \uAC04\uCC99\uC73C\uB85C \uC0DD\uAE34 \uB545\uC740 \uC595\uC740 \uAC2F\uBC8C\uB85C \uB418\uB3CC\uB838\uC2B5\uB2C8\uB2E4. \uBC14\uB2F7\uC18D \uAE4A\uC774\uC640 \uAC2F\uBC8C \uC790\uB9AC\uB294 \uCD94\uC815\uC785\uB2C8\uB2E4."],["\uBC30\uC758 \uD06C\uAE30\uC640 \uC0DD\uAE40\uC0C8","\uD310\uC625\uC120 \uAE38\uC774 28m, \uC138\uD0A4\uBD80\uB124 22m, \uC544\uD0C0\uCF00\uBD80\uB124 34m\uB294 \uBAA8\uB450 \uCD94\uC815\uAC12\uC785\uB2C8\uB2E4. \uB0A8\uC740 \uADF8\uB9BC\uACFC \uAE00\uB85C \uC9D0\uC791\uD574 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4."],["\uBC30\uAC00 \uC120 \uC790\uB9AC, \uB9DE\uC744 \uD655\uB960, \uC0AC\uAE30","\uAE30\uB85D\uC774 \uC5C6\uC5B4 \uC774 \uD504\uB85C\uADF8\uB7A8\uC774 \uC815\uD55C \uAC12\uC785\uB2C8\uB2E4. \uB9CC\uC57D\uC5D0\uC640 \uC9C0\uD718 \uACB0\uACFC\uB294 \uC5ED\uC0AC\uC801 \uC0AC\uC2E4\uC774 \uC544\uB2C8\uB77C \uACC4\uC0B0\uC785\uB2C8\uB2E4."],["\uBE5B\uAE54","\uB450 \uD3B8\uC744 \uC27D\uAC8C \uC54C\uC544\uBCF4\uB3C4\uB85D \uC870\uC120 \uBC30\uB294 \uBC1D\uC740 \uB098\uBB47\uBE5B, \uC77C\uBCF8 \uBC30\uB294 \uC5B4\uB450\uC6B4 \uB098\uBB47\uBE5B\uC73C\uB85C \uCE60\uD588\uC2B5\uB2C8\uB2E4. \uD574\uB3C4 \uC2E4\uC81C\uBCF4\uB2E4 \uB0AE\uAC8C \uB450\uC5B4 \uADF8\uB9BC\uC790\uAC00 \uC798 \uBCF4\uC774\uAC8C \uD588\uC2B5\uB2C8\uB2E4. \uB09C\uC911\uC77C\uAE30\uC5D0\uB294 \uADF8\uB0A0\uC774 \uB9D1\uC558\uB2E4\uACE0 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4."],["\uC1E0\uC0AC\uC2AC, \uAC70\uBD81\uC120, \uAC15\uAC15\uC220\uB798","\uD6C4\uB300\uC5D0 \uC804\uD574\uC9C4 \uC774\uC57C\uAE30\uC774\uAC70\uB098 \uC774 \uC2F8\uC6C0\uC5D0 \uC788\uC5C8\uB2E4\uB294 \uAE30\uB85D\uC774 \uC5C6\uC5B4 \uB123\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."],["\uC2DC\uAC04","\uC2E4\uC81C\uB85C\uB294 \uB2E4\uC12F \uC2DC\uAC04\uCBE4 \uB418\uB294 \uC2F8\uC6C0\uC744 8\uBD84 30\uCD08\uB85C \uC904\uC600\uC2B5\uB2C8\uB2E4."],["\uAE00\uAF34\uACFC \uC544\uC774\uCF58","\uC81C\uBAA9\uC740 East Sea Dokdo, \uBCF8\uBB38\uC740 \uC1A1\uBA85, \uACE0\uC6B4\uBC14\uD0D5, Noto Sans KR(\uBAA8\uB450 SIL OFL)\uC744 \uC37C\uC2B5\uB2C8\uB2E4. \uC544\uC774\uCF58\uC740 Tabler Icons(MIT)\uC785\uB2C8\uB2E4."]];var Cx={pause:'<path d="M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12"/><path d="M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12"/>',play:'<path d="M7 4v16l13 -8l-13 -8"/>',back:'<path d="M5 12l14 0"/><path d="M5 12l6 6"/><path d="M5 12l6 -6"/>',cam:'<path d="M15 10l4.553 -2.276a1 1 0 0 1 1.447 .894v6.764a1 1 0 0 1 -1.447 .894l-4.553 -2.276v-4"/><path d="M3 8a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8"/>',flow:'<path d="M3 7c3 -2 6 -2 9 0s6 2 9 0"/><path d="M3 17c3 -2 6 -2 9 0s6 2 9 0"/><path d="M3 12c3 -2 6 -2 9 0s6 2 9 0"/>',talk:'<path d="M8 9h8"/><path d="M8 13h6"/><path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12"/>',snd:'<path d="M15 8a5 5 0 0 1 0 8"/><path d="M17.7 5a9 9 0 0 1 0 14"/><path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5"/>',mute:'<path d="M15 8a5 5 0 0 1 1.912 4.934m-1.377 2.602a5 5 0 0 1 -.535 .464"/><path d="M17.7 5a9 9 0 0 1 2.362 11.086m-1.676 2.299a9 9 0 0 1 -.686 .615"/><path d="M9.069 5.054l.431 -.554a.8 .8 0 0 1 1.5 .5v2m0 4v8a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l1.294 -1.664"/><path d="M3 3l18 18"/>',full:'<path d="M4 8v-2a2 2 0 0 1 2 -2h2"/><path d="M4 16v2a2 2 0 0 0 2 2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M16 20h2a2 2 0 0 0 2 -2v-2"/>',mini:'<path d="M15 19v-2a2 2 0 0 1 2 -2h2"/><path d="M15 5v2a2 2 0 0 0 2 2h2"/><path d="M5 15h2a2 2 0 0 1 2 2v2"/><path d="M5 9h2a2 2 0 0 0 2 -2v-2"/>'},Rc=i=>`<svg class=i viewBox="0 0 24 24" aria-hidden=true>${Cx[i]}</svg>`;var tt=i=>document.querySelector(i),tl=new URLSearchParams(location.search),gd=window.__A||{url:async i=>"assets/"+i,bin:async i=>{let t=await fetch("assets/"+i+".txt");if(t.ok){let e=await t.text(),n=atob(e),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);return s.buffer}throw 0}},fn={get:i=>{try{return localStorage.getItem("mn_"+i)}catch{return null}},set:(i,t)=>{try{localStorage.setItem("mn_"+i,t)}catch{}}};function Ix(){let i=Px(),t=fn.get("aq");return t===null?i:Math.min(i,+t)}function Px(){try{let i=document.createElement("canvas").getContext("webgl2");if(!i)return-1;let t=i.getExtension("WEBGL_debug_renderer_info"),e=(t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER))+"";return i.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|basic render/i.test(e)?0:/windows/i.test(navigator.userAgent)&&/uhd|hd graphics [67]\d\d/i.test(e)?1:/mali|adreno|powervr|uhd|hd graphics|celeron|jasper|videocore/i.test(e)?0:/nvidia|geforce|rtx|gtx|radeon rx|apple m\d|arc\b/i.test(e)&&!/mobile/i.test(e)?2:1}catch{return 0}}var tn=tl.has("q")?+tl.get("q"):fn.get("q")!==null&&fn.get("q")!=="a"?+fn.get("q"):Ix();if(tn<0)throw tt("#lm").textContent="\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 3D \uD654\uBA74\uC744 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD06C\uB86C\uC774\uB098 \uC5E3\uC9C0 \uCD5C\uC2E0\uD310\uC73C\uB85C \uC5F4\uC5B4 \uC8FC\uC138\uC694.",0;var Ht=new qo(tt("#cv"),tn),ce=new Yo,hd=0;await Ht.load(gd,()=>{hd++,tt(".bar i").style.width=hd*10+"%"});var Nc=null;try{let i=await gd.bin("hist.bin");Nc=JSON.parse(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).text())}catch(i){console.warn("hist",i)}var $o=(()=>{let i=new vn;i.setAttribute("position",new Me([0,0,1.6,1,0,0,.32,0,.1,.32,0,-1.6,-.32,0,-1.6,-.32,0,.1,-1,0,0],3)),i.setIndex([0,1,2,0,2,5,0,5,6,2,3,4,2,4,5]);let t=[];for(let n=-2300;n<2300;n+=74)for(let s=-2300;s<2300;s+=74)Ht.land.raw(s+17,n)<-3.5&&t.push(s+((n/74|0)&1?37:0),n);i.setAttribute("iO",new cn(new Float32Array(t),2)),i.instanceCount=t.length/2;let e=new ie(i,De({transparent:!0,depthWrite:!1,side:Le,uniforms:{uA:{value:0}},vertexShader:fe+Ws+"in vec2 iO;out float vS,vF;out vec3 vW;void main(){float ph=fract(uT*.18+h21(iO));vec2 f=flowAt(iO);vec2 p=iO+f*(ph-.5)*13.;f=flowAt(p);float s=length(f);vec2 d=s>.01?f/s:vec2(1,0);float k=5.+s*2.4;vec2 q=p+(d*position.z+vec2(-d.y,d.x)*position.x)*k;vS=s;vF=sin(ph*3.1416);vW=vec3(q.x,1.1,q.y);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:fe+"in float vS,vF;in vec3 vW;uniform float uA;out vec4 o;void main(){vec3 c=mix(vec3(.80,.78,.70),vec3(1.,.62,.36),smoothstep(1.2,2.8,vS));c=mix(c,vec3(1.,.22,.09),smoothstep(2.6,4.6,vS));o=vec4(haze(c*1.15,vW),uA*vF*smoothstep(.1,.5,vS)*.9);}"}));return e.frustumCulled=!1,e.visible=!1,e.renderOrder=3,Ht.sc.add(e),e})(),zc=(()=>{let i=new He,t=new Float32Array(480),e=new Float32Array(320),n=new be(t,3),s=new be(e,2);n.setUsage(Dn),s.setUsage(Dn),i.setAttribute("position",n),i.setAttribute("k",s);let r=new ts(i,De({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uPx:{value:1},uG:{value:1}},vertexShader:fe+"in vec2 k;out vec2 vK;uniform float uPx;void main(){vK=k;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_PointSize=9.*uPx;}",fragmentShader:fe+"in vec2 vK;uniform float uG;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float d=vK.x>.5?length(p)-.72:max(abs(p.x)*.9+p.y*.52,-p.y)-.52;float e=fwidth(d);float f=1.-smoothstep(-e,e,d);float r=1.-smoothstep(-e,e,d-.24);vec3 c=vec3(1.,.93,.76);o=vec4(mix(vec3(.02,.03,.03),c*uG,f),max(f,r*.75)*vK.y);}"}));return r.frustumCulled=!1,r.renderOrder=6,Ht.sc.add(r),{m:r,draw(){let a=0,o=Math.min(1,Math.max(0,(zt.position.y-28)/40));for(let c of ut.ships){if(c.st!="ok"||!c.sd||c.kind=="civil")continue;let h=Zn(c.id),u=Math.hypot(h.x-zt.position.x,h.z-zt.position.z,zt.position.y),d=Math.min(1,Math.max(0,(u-150)/90))*(Gt=="title"?0:Gt=="cmd"?1:o);d<=0||a>=160||(t.set([h.x,c.sd?17:13,h.z],a*3),e.set([c.sd,d*.92],a*2),a++)}i.setDrawRange(0,a),r.visible=a>0,n.needsUpdate=s.needsUpdate=!0,r.material.uniforms.uPx.value=Ht.R.getPixelRatio()*Math.max(1,innerHeight/760)}}})(),kc=(()=>{let t=new vn;t.setAttribute("position",new Me([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),t.setIndex([0,2,1,0,3,2]);let e=new cn(new Float32Array(192),4),n=new cn(new Float32Array(96),2);e.setUsage(Dn),n.setUsage(Dn),t.setAttribute("a",e),t.setAttribute("b",n);let s=new ie(t,De({transparent:!0,depthWrite:!1,side:Le,uniforms:{uG:{value:1}},vertexShader:fe+"in vec4 a;in vec2 b;out vec2 vP;flat out vec3 vI;void main(){vec2 w;if(b.x<1.5){w=a.xy+position.xz*a.z;vP=position.xz;vI=vec3(b.x,b.y,a.z);}else{vec2 d=a.zw-a.xy;float l=max(length(d),.1);d/=l;w=a.xy+d*(position.x*.5+.5)*l+vec2(-d.y,d.x)*position.z*1.5;vP=vec2((position.x*.5+.5)*l,position.z);vI=vec3(b.x,b.y,l);}gl_Position=projectionMatrix*viewMatrix*vec4(w.x,1.7,w.y,1.);}",fragmentShader:fe+"in vec2 vP;flat in vec3 vI;uniform float uG;out vec4 o;void main(){vec3 c=vI.y>.5?vec3(1.,.28,.16):vec3(1.,.83,.42);float al;if(vI.x<1.5){float r=length(vP);float w=max(fwidth(r),.012);al=smoothstep(.93-w,.93,r)*(1.-smoothstep(1.-w,1.,r));al*=vI.y>.5?step(.5,fract(atan(vP.y,vP.x)/6.2832*8.+uT*.25)):1.;al+=(1.-smoothstep(.0,.9,r))*.10;}else{al=step(.42,fract(vP.x*.07-uT*.7))*smoothstep(0.,20.,vP.x)*.8;}o=vec4(c*uG*.8,al*.8);}"}));return s.frustumCulled=!1,s.renderOrder=4,Ht.sc.add(s),{m:s,draw(){let r=0,a=(o,c)=>{r<48&&(e.array.set(o,r*4),n.array.set(c,r*2),r++)};if(Gt=="cmd")for(let o of ze){let c=Ae(o);if(c.st!="ok")continue;let h=Zn(o);if(a([h.x,h.z,19,0],[1,0]),c.ord&&!c.anc){let d=c.ord.x!==void 0?[c.ord.x,c.ord.z]:Xn(ut.R,c.ord.s,c.ord.l);Math.hypot(d[0]-h.x,d[1]-h.z)>26&&(a([h.x,h.z,d[0],d[1]],[2,0]),a([d[0],d[1],8,0],[1,0]))}let u=c.foc>=0?Ae(c.foc):null;if(u&&u.st=="ok"){let d=Zn(u.id);a([d.x,d.z,17,0],[1,1])}}else if(ms>=0&&Ae(ms)?.st=="ok"){let o=Zn(ms);a([o.x,o.z,18,0],[1,0])}t.instanceCount=r,s.visible=r>0,e.needsUpdate=n.needsUpdate=!0}}})(),ms=-1;Ht.over=[zc.m,kc.m,$o];var Lx=tn?1.35:1;zc.m.material.uniforms.uG.value=kc.m.material.uniforms.uG.value=Lx;var Jo=0,Gt="title",ut=null,Wi=!0,oi=1,li=0,Gr=[],wn=!0,Vr=!1,ze=new Set,Js=!1,ci=0,ps=0,Zs=-1,el="",Ct={x:-420,z:-420,y:6,d:260,a:2.2,e:.32,f:-1,tx:0,tz:0},zt=Ht.cam,Dx=new Map;function $n(i,t={}){Gt=i,Js=!1,ze.clear(),al(),ut=new Ur(Ht.land,{mode:i=="hist"||i=="title"?"hist":i=="cmd"?"cmd":"rule",seed:3,...t}),i=="title"&&xd(64),Gr=ut.ships.map(s=>({x:s.x,z:s.z,h:s.h})),Ht.fx.clear(),Ht.wake.clear(),li=0,Wi=!0,oi=1,wn=!0,Jo=0,Zs=-1,el=null,Dx.clear(),ds.hold=0,pe=null;let e=ut.o.place=="open",n=e?Xn(Ec.open,700):[-420,-420];qt.uWakeA.value.set(n[0],n[1],e?1200:1100,0),qt.uVor.value.forEach((s,r)=>{let a=ut.vor[r];a?s.set(a[0],a[1],a[2],0):s.set(0,0,1,0)}),zx(),Hi=i=="cmd"&&!fn.get("hint")?0:9,tt("#title").hidden=i!="title",tt("#hud").hidden=i=="title",tt("#vig").className=i=="title"?"t":"h",document.body.classList.toggle("hud-c",i=="cmd"),tt("#tl").style.visibility=i=="hist"?"":"hidden",wi=qs=0,qt.uFl.value.w=0,tt("#fleet").hidden=tt("#cmds").hidden=tt("#obj").hidden=i!="cmd",tt("#dlg").hidden=!0,tt("#cap").className="",tt("#chap").className="",speechSynthesis?.cancel?.(),i=="cmd"&&(wn=!1,Ct.f=0,Ct.x=Ae(0).x,Ct.z=Ae(0).z,Ct.d=150,Ct.a=2.35,Ct.e=.3,ze.add(0),bd()),hi();for(let s=0;s<(tn?26:10);s++)qc(.4,!0)}function xd(i){if(!Nc)return;let t=null;for(let e of Nc)e.t<=i+.01&&(t=e);t&&ut.load(JSON.stringify(t))}function Vc(i){xd(i);let t=0;for(;ut.t<i-.01&&t++<900;)ut.step();ut.ev.length=0,Gr=ut.ships.map(e=>({x:e.x,z:e.z,h:e.h})),Ht.fx.clear(),Ht.wake.clear(),Zs=-1,el=null,pe=null,Js=!1,tt("#dlg").hidden=!0,Wi=!0,li=0;for(let e=0;e<(tn?26:10);e++)qc(.4,!0);hi()}var Ae=i=>ut.ships[i],Cc=i=>ut.ships.find(t=>t.role==i);var Fr=[[0,"fly",[1750,330,1500],[760,150,690],[-200,0,-240],[-420,0,-420],44],[17,"fly",[250,17,170],[120,20,75],[-300,8,-330],[-420,10,-440],40],[28,"fly",[-1060,26,-840],[-960,17,-790],[-420,4,-420],[-420,6,-420],36],[40,"ship","flag",62,14,.75,-.012,40],[53,"ship","flag",30,11.5,2.75,.012,52],[66,"van","",52,12,.6,.015,42],[78,"ship","flag",88,22,3.9,.01,40],[92,"ship","flag",36,8.5,.95,.02,48],[106,"fly",[-420,135,-980],[-560,105,-1010],[-560,0,-470],[-600,0,-490],42],[120,"ship","flag",46,16,5.2,.014,48],[133,"line","",70,9,0,0,30],[146,"ship","flag",58,10,1.7,-.014,42],[160,"ship","flag",30,16,2.35,.01,44],[171,"ship","an",52,10,.5,.012,42],[184,"ship","kim",60,16,-.6,.012,42],[197,"ship","an",74,20,2.7,-.012,42],[212,"fly",[-390,78,-880],[-440,62,-890],[-570,0,-400],[-590,0,-420],42],[226,"ship","an",34,13,.8,.018,50],[240,"ship","an",48,9,2.3,-.015,44],[250,"ship","flag",64,14,.4,.014,42],[262,"ship","flag",40,12,5.6,.02,48],[274,"boss","",36,10,1.1,.02,44],[287,"ship","flag",90,34,3.6,.012,42],[298,"fly",[-130,360,-60],[-160,330,-90],[-330,0,-330],[-350,0,-340],44],[318,"fly",[-240,14,-60],[-205,13,-40],[-398,5,-326],[-383,5,-322],21],[333,"van","",58,16,2.4,-.014,42],[342,"fly",[-1010,44,-650],[-930,36,-600],[-560,4,-660],[-540,4,-640],40],[350,"ship","flag",42,10,-.5,.014,48],[362,"ship","kim",66,18,.7,.014,42],[374,"fly",[-250,60,-700],[-300,52,-690],[-520,0,-520],[-480,0,-500],44],[388,"ship","an",56,12,1.4,-.015,42],[402,"van","",70,14,3.4,.014,42],[416,"ship","flag",110,40,3.1,.01,42],[430,"fly",[-900,26,-620],[-860,40,-560],[-300,8,-330],[-240,10,-260],38],[452,"ship","flag",44,13,2.6,-.012,44],[470,"fly",[-1050,210,-1150],[-1450,430,-1500],[-300,0,-300],[-200,0,-200],44]],pe=null,Re=new G,bn=new G,ud=new G;function Nx(i){let t=ut.t+li,e=Fr[0],n=0;if(Gt=="title"){let h=Math.sin(ci*.05),u=Zn(0),d=.76,l=.65,f=innerWidth/innerHeight>1.2?1:.25;return Re.set(u.x-d*44+l*(6+h*5),6.5+h,u.z-l*44-d*(6+h*5)),bn.set(u.x+d*30+l*21*f,11.5,u.z+l*30-d*21*f),zt.fov=42,80}if(Gt=="hist")for(let h=0;h<Fr.length;h++)Fr[h][0]<=t&&(e=Fr[h],n=h);else{let h=Math.floor(t/13)%6;n=100+Math.floor(t/13);let u=ut.o.place=="open",d=Xn(ut.R,ut.LS-60),l=Xn(ut.R,ut.LS+260,330);e=[Math.floor(t/13)*13,...h==1?["fly",[l[0],150,(l[2],l[1])],[l[0]+40,130,l[1]+30],[d[0],0,d[1]],[d[0],0,d[1]],44]:h==3?["van","",62,14,.7,.014,42]:["ship","flag",[60,0,44,0,92,50][h],[13,0,11,0,34,15][h],[.75,0,2.6,0,3.8,5.2][h],.014,44]]}if(!pe||pe.i!=n){if(pe={i:n,id:0},e[1]=="ship"&&(pe.id=(e[2]=="flag"?Ae(0):Cc(e[2])||Ae(0)).id),e[1]=="boss"&&(pe.id=(Cc("boss")||Ae(0)).id),e[1]=="van"){let u=Ae(0),d=null,l=1e9;for(let f of ut.ships)if(f.sd==0&&f.st=="ok"&&f.kind!="small"){let p=Math.abs(Math.hypot(f.x-u.x,f.z-u.z)-(t>330?170:200));p<l&&(l=p,d=f)}pe.id=(d||u).id}e[1]=="line"&&(pe.id=(Cc("an")||Ae(0)).id);let h=Ae(pe.id);pe.h=h.h,pe.sx=h.x,pe.sz=h.z}let s=(Fr[n+1]||[Xs])[0],r=Math.min(1,Math.max(0,(t-e[0])/((Gt=="hist"?s:e[0]+13)-e[0]))),a=r*r*(3-2*r);if(e[1]=="fly")return Re.fromArray(e[2]).lerp(ud.fromArray(e[3]),a),bn.fromArray(e[4]).lerp(ud.fromArray(e[5]),a),zt.fov=e[6],Math.min(600,Re.distanceTo(bn));let o=Zn(pe.id),c=pe.h+e[5]+(t-e[0])*e[6];if(e[1]=="line"){let h=Zn(0),u=o.x-h.x,d=o.z-h.z,l=Math.hypot(u,d)||1;return Re.set(o.x+u/l*46-d/l*16,9.5,o.z+d/l*46+u/l*16),bn.set(h.x,5,h.z),zt.fov=26+(t-e[0])*-.2,200}return pe.sx+=(o.x-pe.sx)*Math.min(1,i*2),pe.sz+=(o.z-pe.sz)*Math.min(1,i*2),Re.set(pe.sx+Math.cos(c)*e[3],e[4],pe.sz-Math.sin(c)*e[3]),bn.set(pe.sx+Math.sin(c)*e[3]*.12,5.2,pe.sz+Math.cos(c)*e[3]*.12),zt.fov=e[7],e[3]+20}function Ux(i){if(Ct.f>=0){let e=Zn(Ct.f);Ae(Ct.f).st=="gone"&&(Ct.f=-1);let n=Math.min(1,i*5);Ct.x+=(e.x-Ct.x)*n,Ct.z+=(e.z-Ct.z)*n}let t=Math.cos(Ct.e);return Re.set(Ct.x+Math.cos(Ct.a)*t*Ct.d,5+Math.sin(Ct.e)*Ct.d,Ct.z-Math.sin(Ct.a)*t*Ct.d),bn.set(Ct.x,5,Ct.z),zt.fov=45,Ct.d}var Zn=i=>{let t=Ae(i),e=Gr[i]||t,n=Math.min(1,li/.25);return{x:e.x+(t.x-e.x)*n,z:e.z+(t.z-e.z)*n}},$s=new Map,nl=0,Ko=0;var gs=tt("#cv"),rl=()=>{if(wn&&Gt!="title"){wn=!1;let i=Re.distanceTo(bn);Ct.x=bn.x,Ct.z=bn.z,Ct.d=Math.min(900,Math.max(28,i)),Ct.a=Math.atan2(-(Re.z-bn.z),Re.x-bn.x),Ct.e=Math.min(1.5,Math.max(.05,Math.asin(Math.min(1,Math.max(-1,(Re.y-5)/i))))),Ct.f=pe&&i<130?pe.id:-1,hi()}};gs.addEventListener("pointerdown",i=>{gs.setPointerCapture(i.pointerId),$s.set(i.pointerId,[i.clientX,i.clientY,i.button]),nl=0,Ko=0});gs.addEventListener("pointermove",i=>{let t=$s.get(i.pointerId);if(!t||Gt=="title")return;let e=i.clientX-t[0],n=i.clientY-t[1];if(t[0]=i.clientX,t[1]=i.clientY,nl+=Math.abs(e)+Math.abs(n),!(nl<6))if(rl(),$s.size>1){let[s,r]=[...$s.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);Ko&&(Ct.d=Math.min(2600,Math.max(24,Ct.d*Ko/a))),Ko=a,dd(e*.5,n*.5)}else t[2]==2||i.shiftKey?dd(e,n):(Ct.a-=e*.005,Ct.e=Math.min(1.5,Math.max(.03,Ct.e+n*.004)))});function dd(i,t){let e=Ct.d*.0014,n=Math.sin(Ct.a),s=Math.cos(Ct.a);Ct.x+=(-i*n-t*s)*e,Ct.z+=(-i*s+t*n)*e,Ct.x=Math.max(-5e3,Math.min(2600,Ct.x)),Ct.z=Math.max(-4600,Math.min(2600,Ct.z)),Ct.f=-1}var vd=i=>{let t=$s.get(i.pointerId);$s.delete(i.pointerId),t&&nl<8&&i.type=="pointerup"&&Gt!="title"&&Fx(i.clientX,i.clientY)};gs.addEventListener("pointerup",vd);gs.addEventListener("pointercancel",vd);gs.addEventListener("contextmenu",i=>i.preventDefault());gs.addEventListener("wheel",i=>{i.preventDefault(),Gt!="title"&&(rl(),Ct.d=Math.min(2600,Math.max(24,Ct.d*Math.exp(i.deltaY*.0011))))},{passive:!1});function Fx(i,t){let e=innerWidth,n=innerHeight,s=null,r=44,a=new G;for(let o of ut.ships){if(o.st!="ok")continue;let c=Zn(o.id);if(a.set(c.x,4,c.z).project(zt),a.z>1)continue;let h=Math.hypot((a.x*.5+.5)*e-i,(-a.y*.5+.5)*n-t);h<r&&(r=h,s=o)}if(Gt=="cmd"){if(s&&s.sd==1&&(s.join||s.kind=="flag")){ze.clear(),ze.add(s.id),bd();return}if(s&&s.sd==0){for(let o of ze)Ae(o).foc=s.id;ce.ev("drum",0,0),Hi==1&&(Hi=2),ln("\uADF8 \uBC30\uB97C \uBA3C\uC800 \uC3E9\uB2C8\uB2E4.");return}if(a.set(i/e*2-1,-(t/n)*2+1,.5).unproject(zt).sub(zt.position).normalize(),a.y<-.01){let o=-zt.position.y/a.y,c=zt.position.x+a.x*o,h=zt.position.z+a.z*o;Ht.land.raw(c,h)<-3?ut.order([...ze],{x:c,z:h})&&(Br={x:c,z:h,t:ci},ce.ev("drum",0,0),Hi==0&&(Hi=1),ln("\uADF8\uACF3\uC73C\uB85C \uAC11\uB2C8\uB2E4.")):ln("\uADF8\uACF3\uC740 \uBB3C\uC774 \uC595\uC544 \uAC08 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.")}return}s?(rl(),Ct.f=s.id,Ct.d=Math.min(Ct.d,90),_d(s.id),hi()):al()}var Ox={panok:["\uD310\uC625\uC120","\uC870\uC120 \uC218\uAD70\uC758 \uC8FC\uB825 \uBC30","\uAE38\uC774 \uC57D 28m, 120\uBA85\uCBE4(\uCD94\uC815)",["2\uCE35 \uBC30\uC785\uB2C8\uB2E4. \uB178 \uC813\uB294 \uC0AC\uB78C\uC740 \uC544\uB798\uCE35, \uC2F8\uC6B0\uB294 \uC0AC\uB78C\uC740 \uC704\uCE35\uC5D0 \uC788\uC2B5\uB2C8\uB2E4.","\uAC11\uD310\uC774 \uB192\uC544 \uC801\uC774 \uC62C\uB77C\uD0C0\uAE30 \uC5B4\uB835\uC2B5\uB2C8\uB2E4.","\uBC14\uB2E5\uC774 \uD3C9\uD3C9\uD574 \uC81C\uC790\uB9AC\uC5D0\uC11C \uC798 \uB3D5\uB2C8\uB2E4. \uD55C\uCABD \uCD1D\uD1B5\uC744 \uC3D8\uACE0 \uB3CC\uC544\uC11C \uBC18\uB300\uCABD\uC744 \uC3E9\uB2C8\uB2E4."]],flag:["\uB300\uC7A5\uC120","\uC774\uC21C\uC2E0\uC774 \uD0C4 \uD310\uC625\uC120","\uAE38\uC774 \uC57D 28m, 125\uBA85\uCBE4(\uCD94\uC815)",["\u5E25(\uC218) \uC790 \uAE43\uBC1C\uC740 \uCD1D\uB300\uC7A5\uC774 \uD0C4 \uBC30\uB77C\uB294 \uD45C\uC2DC\uC785\uB2C8\uB2E4.","\uBCC4\uC774 \uADF8\uB824\uC9C4 \uCD08\uC694\uAE30\uB97C \uC62C\uB9AC\uBA74 \uBD80\uD558 \uC7A5\uC218\uB97C \uBD80\uB978\uB2E4\uB294 \uB73B\uC785\uB2C8\uB2E4.","\uC2F8\uC6C0\uC774 \uC2DC\uC791\uB418\uACE0 \uD55C\uB3D9\uC548 \uD640\uB85C \uB9DE\uC130\uC2B5\uB2C8\uB2E4."]],seki:["\uC138\uD0A4\uBD80\uB124","\uBE60\uB974\uACE0 \uB0A0\uB835\uD55C \uC77C\uBCF8 \uBC30","\uAE38\uC774 \uC57D 22m, 70\uBA85\uCBE4(\uCD94\uC815)",["\uBC30 \uBC11\uC774 \uBFB0\uC871\uD574 \uBE60\uB974\uC9C0\uB9CC \uC81C\uC790\uB9AC\uC5D0\uC11C \uB3CC\uAE30\uB294 \uC5B4\uB835\uC2B5\uB2C8\uB2E4.","\uC870\uCD1D\uC744 \uC3D8\uBA70 \uB2E4\uAC00\uAC00 \uC0C1\uB300 \uBC30\uC5D0 \uC62C\uB77C\uD0C0 \uC2F8\uC6C1\uB2C8\uB2E4.","\uD310\uC625\uC120\uBCF4\uB2E4 \uB0AE\uACE0 \uD310\uC790\uAC00 \uC587\uC2B5\uB2C8\uB2E4."]],ata:["\uC544\uD0C0\uCF00\uBD80\uB124","\uC77C\uBCF8\uC758 \uD070 \uBC30","\uAE38\uC774 \uC57D 34m, 160\uBA85\uCBE4(\uCD94\uC815)",["\uC9D1\uCC98\uB7FC \uC0DD\uAE34 \uB2E4\uB77D\uC774 \uC788\uC5B4 \uC7A5\uC218\uAC00 \uD0D4\uC2B5\uB2C8\uB2E4.","\uD06C\uACE0 \uB290\uB824 \uC881\uC740 \uBB3C\uAE38\uC5D0\uC11C \uC6C0\uC9C1\uC774\uAE30 \uC5B4\uB835\uC2B5\uB2C8\uB2E4.","\uBA85\uB7C9\uC5D0\uB294 \uC8FC\uB85C \uC138\uD0A4\uBD80\uB124\uAC00 \uB4E4\uC5B4\uC654\uB2E4\uACE0 \uBCF4\uB294 \uC758\uACAC\uC774 \uB9CE\uC2B5\uB2C8\uB2E4. \uC5EC\uAE30 \uB098\uC628 \uC218\uB294 \uCD94\uC815\uC785\uB2C8\uB2E4."]],small:["\uACE0\uBC14\uC57C","\uC791\uACE0 \uBE60\uB978 \uC77C\uBCF8 \uBC30","\uAE38\uC774 \uC57D 12m, 26\uBA85\uCBE4(\uCD94\uC815)",["\uC18C\uC2DD\uC744 \uC804\uD558\uAC70\uB098 \uC801\uC744 \uC0B4\uD53C\uB294 \uC77C\uC744 \uD588\uC2B5\uB2C8\uB2E4."]],civil:["\uD53C\uB09C\uBBFC\uC758 \uBC30","\uBC31\uC131\uB4E4\uC774 \uD0C4 \uBC30","\uAE38\uC774 \uC57D 11m(\uCD94\uC815)",["\uC2F8\uC6C0\uD130 \uB4A4\uCABD \uBA3C\uBC14\uB2E4\uC5D0 \uC788\uC5C8\uC2B5\uB2C8\uB2E4."]]};function _d(i){let t=Ae(i),e=Ox[t.kind];ms=i;let n=t.role=="boss"?"\uB9C8\uB2E4\uC2DC\uC758 \uBC30":t.role=="an"?"\uC548\uC704\uC758 \uBC30":t.role=="kim"?"\uAE40\uC751\uD568\uC758 \uBC30":e[0];tt("#card").innerHTML=`<button id=cx aria-label="\uB2EB\uAE30">\uB2EB\uAE30</button><b>${n}</b><em>${n==e[0]?e[1]:e[0]+", "+e[1]}</em><p>${e[2]}</p><ul>${e[3].map(s=>`<li>${s}</li>`).join("")}</ul><div class=st><span>\uBC30</span><u><s id=c1></s></u><span>\uBCD1\uC0AC</span><u class=c><s id=c2></s></u></div>`,tt("#card").hidden=!1,tt("#cx").onclick=al,document.body.classList.add("cd"),tt("#card").className=t.sd?"j":"w",yd()}function al(){ms=-1,document.body.classList.remove("cd");let i=tt("#card");i&&(i.hidden=!0)}function yd(){if(ms<0)return;let i=Ae(ms);if(!i||i.st=="gone"){al();return}tt("#c1").style.width=(i.st=="ok"?Math.max(0,i.hp/Te[i.kind].hp*100):0)+"%",tt("#c2").style.width=Math.max(0,i.crew*100)+"%"}var Br=null,Hi=9,wi=0,qs=0,Md=performance.now(),Sd=matchMedia("(prefers-reduced-motion:reduce)").matches,Gc=i=>{wi=Math.min(1,Math.max(wi,i))};function Bx(i,t,e,n,s){if(n<420){let r=qt.uFl.value,a=s*(3.6+2.6*Math.random());a/(1+n*.004)>r.w&&r.set(i,t,e,a/(1+n*.004))}Gc(s*.95/(1+n/75))}for(let i of["pointermove","pointerdown","keydown","wheel"])addEventListener(i,()=>{Md=performance.now()},{passive:!0});var Sn={};function zx(){let i=t=>ut.ships.filter(e=>e.sd==t&&e.kind!="civil").length;Sn={a:i(1),b:i(0),x:0,y:0},tt("#mj").innerHTML="<u></u>".repeat(Sn.a),tt("#mw").innerHTML="<u></u>".repeat(Sn.b)}function kx(){let i=Math.max(0,Sn.a-ut.ships.filter(e=>e.sd==1&&e.st=="ok"&&e.kind!="civil").length),t=Math.max(0,Sn.b-ut.alive);if(i!=Sn.x&&([...tt("#mj").children].forEach((e,n)=>e.className=n>=Sn.a-i?"x":""),Sn.x=i),t!=Sn.y){let e=t>Sn.y&&t-Sn.y<4;if([...tt("#mw").children].forEach((n,s)=>n.className=s>=Sn.b-t?"x":""),Sn.y=t,e){tt("#cnt").classList.remove("hit"),tt("#cnt").offsetWidth,tt("#cnt").classList.add("hit");let n=1e9;for(let s of ut.ships)s.st=="sink"&&s.tt<1.2&&(n=Math.min(n,Math.hypot(s.x-zt.position.x,s.z-zt.position.z)));ce.ev("sunk",n,0),n<170&&oi<=1&&!Sd&&(qs=.42,Gc(.7))}}}addEventListener("keydown",i=>{if(!(Gt=="title"||!tt("#dlg").hidden)&&(i.code=="Space"&&i.target.tagName!="BUTTON"&&(i.preventDefault(),tt("#play").click()),i.key=="Escape"&&$n("title"),Gt=="hist"&&(i.key=="ArrowRight"||i.key=="ArrowLeft"))){let t=Math.max(0,Math.min(qn.length-1,Zs+(i.key=="ArrowRight"?1:-1)));Vc(qn[t].t)}});var ds={hold:0};function ln(i,t=""){tt("#cap p").textContent=i,tt("#cap small").textContent=t,tt("#cap").className="o",ds.hold=ci+4.5}var kr=!1;function Vx(i){if(!kr||!window.speechSynthesis)return;speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(i.replace(/[“”]/g,""));t.lang="ko-KR",t.rate=1.02,t.onstart=()=>ce.set(.32),t.onend=t.onerror=()=>ce.set(.8),speechSynthesis.speak(t)}function Gx(){let i=ut.t;if(Gt=="hist"){let t=0;qn.forEach((r,a)=>{r.t<=i+.01&&(t=a)}),t!=Zs&&(Zs=t,tt("#chap p").innerHTML=qn[t].name.replace(/\d+/g,"<s>$&</s>"),tt("#chap").className="o",clearTimeout(ds.ct),ds.ct=setTimeout(()=>tt("#chap").className="",5200),t==5&&ce.ev("gong",0,0));let e=i-qn[t].t,n=qn[t].cap.find(r=>e>=r[0]&&e<r[1]+1.2),s=n?t+":"+n[0]:"";s!=el&&(el=s,n&&(tt("#cap p").textContent=n[2],tt("#cap small").textContent=n[3],Vx(n[2])),tt("#cap").className=n?"o":"",tt("#vig").classList.toggle("c",!!n)),[...tt("#tl").children].forEach((r,a)=>{let o=qn[a].t,c=qn[a+1]?.t||Xs;r.className=a==Zs?"now":"",r.querySelector("u").style.width=Math.max(0,Math.min(1,(i-o)/(c-o)))*100+"%"})}else ds.hold&&ci>ds.hold&&(ds.hold=0,tt("#cap").className="")}qn.forEach((i,t)=>{let e=document.createElement("button");e.style.flex=(qn[t+1]?.t||Xs)-i.t,e.setAttribute("aria-label",i.name),e.innerHTML=`<i><u></u></i><em>${i.name}</em>`,e.onclick=()=>Vc(i.t),tt("#tl").append(e)});var Ic=(i,t,e)=>{let n=tt(i);n.innerHTML=(t?Rc(t):`<b>${oi}</b>`)+`<span>${e}</span>`};function hi(){Ic("#play",Wi?"pause":"play",Wi?"\uBA48\uCDA4":"\uC774\uC5B4 \uBCF4\uAE30"),tt("#play").setAttribute("aria-label",Wi?"\uBA48\uCDA4":"\uC774\uC5B4 \uBCF4\uAE30"),Ic("#spd","","\uBE60\uB974\uAE30"),tt("#camb").className="pb"+(wn?" on":""),tt("#flow").className="pb"+(Vr?" on":""),tt("#tts").className="pb"+(kr?" on":""),Ic("#snd",ce.on?"snd":"mute",ce.on?"\uC18C\uB9AC \uCF2C":"\uC18C\uB9AC \uB054"),tt("#snd").className="pb"+(ce.on?" on":""),tt("#camb").hidden=Gt=="cmd"&&!1}tt("#play").onclick=()=>{Wi=!Wi,hi()};tt("#spd").onclick=()=>{oi=oi==1?2:oi==2?4:oi==4?.5:1,hi()};tt("#camb").onclick=()=>{wn?rl():(wn=!0,pe=null),hi()};tt("#flow").onclick=()=>{Vr=!Vr,hi()};tt("#tts").onclick=()=>{kr=!kr,kr||(window.speechSynthesis?.cancel(),ce.set(.8)),hi()};tt("#snd").onclick=()=>{ce.on?(ce.on=!1,ce.c.suspend()):ce.start(),hi()};var Hx=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});document.querySelectorAll(".fs").forEach(i=>{i.hidden=!document.fullscreenEnabled,i.onclick=Hx});document.addEventListener("fullscreenchange",()=>{let i=!!document.fullscreenElement;tt(".lk.fs").textContent=i?"\uCC3D\uC73C\uB85C":"\uC804\uCCB4 \uD654\uBA74",tt("#fsb").innerHTML=Rc(i?"mini":"full")+`<span>${i?"\uCC3D\uC73C\uB85C":"\uC804\uCCB4 \uD654\uBA74"}</span>`});tt("#home").onclick=()=>$n("title");document.querySelectorAll("#title nav button").forEach(i=>i.onclick=()=>{try{ce.start()}catch{}let t=i.dataset.m;t=="what"?Wc():t=="cmd"?Xc():$n("hist")});var Ks=i=>{tt("#dlg .box").innerHTML=i,tt("#dlg").hidden=!1;let t=tt("#dlg .box");t.classList.toggle("long",t.scrollHeight>t.clientHeight+2),tt("#dlg .box").scrollTop=0,tt("#dlg .box").tabIndex=-1,tt("#dlg .box").focus({preventScroll:!0})};tt("#dlg").onclick=i=>{i.target.id=="dlg"&&(Gt=="title"||!Js)&&(tt("#dlg").hidden=!0)};tt("#src").onclick=()=>{Ks("<h2>\uC790\uB8CC\uC640 \uCD94\uC815</h2>"+cd.map(([i,t])=>`<h3>${i}</h3><p>${t}</p>`).join("")+'<div class=rw><button class="go" data-x>\uB2EB\uAE30</button></div>'),tt("[data-x]").onclick=()=>tt("#dlg").hidden=!0};tt("#opt").onclick=()=>{let i=fn.get("q")??"a";Ks("<h2>\uD654\uBA74 \uC124\uC815</h2><p>\uC6C0\uC9C1\uC784\uC774 \uB04A\uAE30\uBA74 \uD55C \uB2E8\uACC4 \uB0AE\uCDB0 \uC8FC\uC138\uC694. \uBC14\uAFB8\uBA74 \uD654\uBA74\uC744 \uB2E4\uC2DC \uC5FD\uB2C8\uB2E4.</p><div class=sg>"+[["a","\uC790\uB3D9"],["0","\uAC00\uBCCD\uAC8C"],["1","\uBCF4\uD1B5"],["2","\uAC00\uC7A5 \uC88B\uAC8C"]].map(([t,e])=>`<button data-q=${t} class="${i==t?"on":""}">${e}</button>`).join("")+'</div><p id=fps style="margin-top:16px"></p><div class=rw><button class=go data-x>\uB2EB\uAE30</button></div>'),document.querySelectorAll("[data-q]").forEach(t=>t.onclick=()=>{fn.set("q",t.dataset.q);try{localStorage.removeItem("mn_aq")}catch{}location.reload()}),tt("[data-x]").onclick=()=>tt("#dlg").hidden=!0,tt("#fps").textContent=`\uC9C0\uAE08 \uC774 \uAE30\uAE30: 1\uCD08\uC5D0 ${Math.round(1/Qo)}\uC7A5, ${["\uAC00\uBCCD\uAC8C","\uBCF4\uD1B5","\uAC00\uC7A5 \uC88B\uAC8C"][tn]} \uB2E8\uACC4`};var zr={joseon:13,place:"strait",tide:"hist",guns:!0,join:!0},il=[["joseon","\uC870\uC120 \uBC30",[[6,"6\uCC99"],[13,"13\uCC99"],[26,"26\uCC99"]]],["place","\uC2F8\uC6B0\uB294 \uACF3",[["strait","\uC6B8\uB3CC\uBAA9"],["open","\uB113\uC740 \uC55E\uBC14\uB2E4"]]],["tide","\uBB3C\uC0B4",[["hist","\uD55C\uB0AE\uC5D0 \uBC14\uB01C"],["none","\uBC14\uB00C\uC9C0 \uC54A\uC74C"]]],["guns","\uC870\uC120\uC758 \uCD1D\uD1B5",[[!0,"\uC788\uC74C"],[!1,"\uC5C6\uC74C"]]],["join","\uBD80\uD558 \uC7A5\uC218\uB4E4",[[!0,"\uB2EC\uB824\uC634"],[!1,"\uB05D\uB0B4 \uC548 \uC634"]]]],Yn=[],sl=0,Hc=i=>{let t=il.filter(([e,,n])=>i[e]!==[13,"strait","hist",!0,!0][il.findIndex(s=>s[0]==e)]).map(([e,n,s])=>n.replace("\uC870\uC120\uC758 ","")+" "+s.find(r=>r[0]===i[e])[1]);return t.length?t.join(", "):"\uADF8\uB0A0 \uADF8\uB300\uB85C"};function Wc(){Ks("<h2>\uB9CC\uC57D\uC5D0</h2><p>\uD558\uB098\uB97C \uBC14\uAFB8\uBA74 \uADF8\uB0A0\uC740 \uC5B4\uB5BB\uAC8C \uB2EC\uB77C\uC84C\uC744\uAE4C\uC694?</p>"+il.map(([i,t,e])=>`<div class=op><b>${t}</b><div class=sg>${e.map(([n,s],r)=>`<button data-k=${i} data-i=${r} class="${zr[i]===n?"on":""}">${s}</button>`).join("")}</div></div>`).join("")+'<div class=rw><button class="go r" id=run>\uC5F4 \uBC88 \uC2F8\uC6CC \uBCF4\uAE30</button><button class=go id=see>3D\uB85C \uBCF4\uAE30</button><button class="go g" id=cl>\uB2EB\uAE30</button></div><div class=res id=res></div>'),document.querySelectorAll("[data-k]").forEach(i=>i.onclick=()=>{let t=il.find(e=>e[0]==i.dataset.k);zr[t[0]]=t[2][i.dataset.i][0],i.parentNode.querySelectorAll("button").forEach(e=>e.classList.toggle("on",e==i))}),tt("#cl").onclick=()=>{sl++,$n("title")},tt("#see").onclick=()=>{sl++,$n("what",{...zr,seed:1+(Math.random()*9|0)}),ln("\uC870\uAC74: "+Hc(zr)+". \uC2E4\uC81C \uC5ED\uC0AC\uAC00 \uC544\uB2C8\uB77C \uACC4\uC0B0\uD55C \uC2F8\uC6C0\uC785\uB2C8\uB2E4.")},tt("#run").onclick=qx,Uc()}var fd=i=>i.r.filter(t=>t.d=="win"||t.d=="hold").length,pd=i=>Math.round(i.r.reduce((t,e)=>t+e.k,0)/i.r.length);function Wx(){let i=Yn.find(n=>n.n=="\uADF8\uB0A0 \uADF8\uB300\uB85C"),t=Yn.at(-1);if(!i||t==i||i.r.length<10||t.r.length<10)return"";let e=fd(i)-fd(t);return`<p class=why>${e>=3?`\uB9C9\uC544 \uB0B8 \uD69F\uC218\uAC00 ${e}\uBC88 \uC904\uC5C8\uC2B5\uB2C8\uB2E4. \uC774 \uC870\uAC74\uC774 \uADF8\uB0A0\uC758 \uC2B9\uB9AC\uC5D0 \uD070 \uBAAB\uC744 \uD588\uB2E4\uACE0 \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.`:e>0?`\uB9C9\uC544 \uB0B8 \uD69F\uC218\uAC00 ${e}\uBC88 \uC904\uC5C8\uC2B5\uB2C8\uB2E4. \uBAAB\uC740 \uC788\uC9C0\uB9CC, \uC774\uAC83\uB9CC\uC73C\uB85C \uC2B9\uD328\uAC00 \uAC08\uB9AC\uC9C0\uB294 \uC54A\uC558\uC2B5\uB2C8\uB2E4.`:e<0?`\uB9C9\uC544 \uB0B8 \uD69F\uC218\uAC00 ${-e}\uBC88 \uB298\uC5C8\uC2B5\uB2C8\uB2E4.`:`\uB9C9\uC544 \uB0B8 \uD69F\uC218\uB294 \uAC19\uC2B5\uB2C8\uB2E4. \uBD80\uC21C \uBC30\uB97C \uACAC\uC8FC\uBA74 \uADF8\uB0A0 \uADF8\uB300\uB85C ${pd(i)}\uCC99, \uC774 \uC870\uAC74 ${pd(t)}\uCC99\uC785\uB2C8\uB2E4.`} \uD55C \uBC88\uC5D0 \uD558\uB098\uC529 \uBC14\uAFD4\uC57C \uBB34\uC5C7 \uB54C\uBB38\uC778\uC9C0 \uC54C \uC218 \uC788\uC2B5\uB2C8\uB2E4.</p>`}function Uc(){let i=tt("#res");i&&(i.innerHTML=Yn.length?Yn.map(t=>`<div class=ln><b>${t.n}</b><div class=dots>${Array.from({length:10},(e,n)=>`<i class="${{win:"v",hold:"v",lose:"l",break:"b"}[t.r[n]?.d]||""}"></i>`).join("")}<span>${t.r.length<10?t.r.length+"\uBC88\uC9F8":"\uB9C9\uC544 \uB0C4 "+t.r.filter(e=>e.d=="win"||e.d=="hold").length+"\uBC88"}</span></div></div>`).join("")+Wx()+"<div class=key><span><i class=v></i>\uB9C9\uC544 \uB0C4</span><span><i class=l></i>\uB300\uC7A5\uC120\uC744 \uC783\uC74C</span><span><i class=b></i>\uB6AB\uACE0 \uC9C0\uB098\uAC10</span></div>":"",tt("#dlg .box").classList.toggle("long",tt("#dlg .box").scrollHeight>tt("#dlg .box").clientHeight+2))}var Xx={joseon:13,place:"strait",tide:"hist",guns:!0,join:!0};function qx(){let i={...zr};if(!Yn.some(t=>t.n=="\uADF8\uB0A0 \uADF8\uB300\uB85C"&&t.r.length==10)&&Hc(i)!="\uADF8\uB0A0 \uADF8\uB300\uB85C"){Pc({...Xx},()=>Pc(i));return}Pc(i)}function Pc(i,t){let e=++sl,n={n:Hc(i),r:[]};Yn=Yn.filter(a=>a.n!=n.n&&a.r.length==10),Yn.push(n),setTimeout(()=>tt("#res")?.scrollIntoView({block:"nearest",behavior:"smooth"}),60),Yn.length>5&&Yn.splice(Yn[0].n=="\uADF8\uB0A0 \uADF8\uB300\uB85C"?1:0,1);let s=null;tt("#run").disabled=!0;let r=()=>{if(e!=sl)return;let a=performance.now();for(;performance.now()-a<28;)if(s||(s=new Ur(Ht.land,{mode:"rule",seed:n.r.length+1,...i})),s.step(),s.ev.length=0,s.done&&(n.r.push({d:s.done,k:s.lost[0]}),s=null,Uc(),n.r.length==10)){if(setTimeout(()=>tt("#res")?.scrollIntoView({block:"nearest"}),60),t){t();return}tt("#run")&&(tt("#run").disabled=!1);return}setTimeout(r,0)};Uc(),r()}function Xc(){Ks('<h2>\uB0B4\uAC00 \uC9C0\uD718\uD558\uAE30</h2><p>\uB2F9\uC2E0\uC740 \uC0BC\uB3C4\uC218\uAD70\uD1B5\uC81C\uC0AC \uC774\uC21C\uC2E0\uC785\uB2C8\uB2E4. \uC9C0\uAE08 \uBA85\uB839\uC744 \uB530\uB974\uB294 \uBC30\uB294 \uB300\uC7A5\uC120 \uD55C \uCC99\uBFD0\uC785\uB2C8\uB2E4. \uBB3C\uC0B4\uC774 \uBC14\uB014 \uB54C\uAE4C\uC9C0 \uC6B8\uB3CC\uBAA9\uC744 \uC9C0\uD0A4\uC138\uC694.</p><div class=sg id=df><button data-d=1.2>\uC26C\uC6C0</button><button data-d=2.2 class=on>\uBCF4\uD1B5</button><button data-d=3.1>\uC5B4\uB824\uC6C0</button></div><div class=rw><button class="go r" id=st>\uC2F8\uC6C0\uD130\uB85C</button><button class="go g" id=cl>\uB2EB\uAE30</button></div>');let i=2.2;document.querySelectorAll("[data-d]").forEach(t=>t.onclick=()=>{i=+t.dataset.d,document.querySelectorAll("[data-d]").forEach(e=>e.classList.toggle("on",e==t))}),tt("#cl").onclick=()=>tt("#dlg").hidden=!0,tt("#st").onclick=()=>{$n("cmd",{diff:i,seed:1+(Math.random()*999|0)}),ln("\uC801\uC758 \uBC30\uAC00 \uBB3C\uC0B4\uC744 \uD0C0\uACE0 \uC635\uB2C8\uB2E4. \uB300\uC7A5\uC120\uC740 \uBB3C\uAE38 \uC5B4\uADC0\uB97C \uB9C9\uACE0 \uC788\uC2B5\uB2C8\uB2E4.")}}var fs={call:0,drum:0};function bd(){let i=ut.ships.filter(t=>t.sd==1);tt("#fleet").innerHTML=i.map(t=>`<button data-id=${t.id} aria-label="${t.kind=="flag"?"\uB300\uC7A5\uC120":t.role=="an"?"\uC548\uC704\uC758 \uBC30":t.role=="kim"?"\uAE40\uC751\uD568\uC758 \uBC30":"\uD310\uC625\uC120"}"><i class=h><s></s></i><u><s></s></u><span>${t.kind=="flag"?"\uB300\uC7A5\uC120":t.role=="an"?"\uC548\uC704":t.role=="kim"?"\uAE40\uC751\uD568":""}</span></button>`).join("")+"<button id=allb>\uBAA8\uB450 \uACE0\uB974\uAE30</button>",tt("#fleet").querySelectorAll("[data-id]").forEach(t=>t.onclick=()=>{let e=Ae(+t.dataset.id);if(e.st=="ok"){if(ce.ev("tap",0,0),!e.join&&e.kind!="flag"){ln("\uC544\uC9C1 \uAC81\uC744 \uBA39\uACE0 \uBA40\uB9AC \uC788\uC2B5\uB2C8\uB2E4. \uCD08\uC694\uAE30\uB85C \uBD88\uB7EC \uC8FC\uC138\uC694.");return}ze.has(e.id)&&ze.size==1&&(Ct.f=e.id,Ct.d=Math.min(Ct.d,120)),ze.clear(),ze.add(e.id),jo()}}),tt("#allb").onclick=()=>{ze=new Set(i.filter(t=>t.st=="ok"&&(t.join||t.kind=="flag")).map(t=>t.id)),jo()},tt("#cmds").innerHTML="<button id=ccall class=hot>\uCD08\uC694\uAE30 \uC62C\uB9AC\uAE30</button><button id=cline>\uD55C \uC904\uB85C \uB9C9\uAE30</button><button id=cfw>\uC55E\uC73C\uB85C</button><button id=cbk>\uB4A4\uB85C</button><button id=cdrum>\uBD81 \uC6B8\uB9AC\uAE30</button>",tt("#ccall").onclick=()=>{if(ut.t<fs.call)return;let t=ut.call(3);fs.call=ut.t+22,Hi<9&&(Hi=9,fn.set("hint",1)),ce.ev("drum",0,0),ln(t.length?`${t.length}\uCC99\uC774 \uB2EC\uB824\uC635\uB2C8\uB2E4.`:"\uBD80\uB97C \uBC30\uAC00 \uB354 \uC5C6\uC2B5\uB2C8\uB2E4.")},tt("#cline").onclick=()=>{ze=new Set(i.filter(t=>t.st=="ok"&&(t.join||t.kind=="flag")).map(t=>t.id)),ut.order([...ze],{line:40}),ln("\uBB3C\uAE38\uC744 \uAC00\uB85C\uC9C8\uB7EC \uD55C \uC904\uB85C \uC12D\uB2C8\uB2E4.")},tt("#cfw").onclick=()=>{ut.order([...ze],{d:110}),ln("\uC55E\uC73C\uB85C \uB098\uC544\uAC11\uB2C8\uB2E4.")},tt("#cbk").onclick=()=>{ut.order([...ze],{d:-110}),ln("\uB4A4\uB85C \uBB3C\uB7EC\uB0A9\uB2C8\uB2E4.")},tt("#cdrum").onclick=()=>{ut.t<fs.drum||(ut.drum=ut.t+18,fs.drum=ut.t+60,ln("\uBD81\uC18C\uB9AC\uC5D0 \uB9DE\uCDB0 \uB354 \uBE68\uB9AC \uC3E9\uB2C8\uB2E4."))},document.querySelectorAll("#cmds button").forEach(t=>t.addEventListener("click",()=>{t.classList.remove("go2"),t.offsetWidth,t.classList.add("go2"),t.id!="ccall"&&ce.ev("drum",0,0)})),fs={call:0,drum:0},jo()}function jo(){if(Gt!="cmd")return;tt("#fleet").querySelectorAll("[data-id]").forEach(c=>{let h=Ae(+c.dataset.id);c.className=(ze.has(h.id)?"sel ":"")+(h.st!="ok"?"x":!h.join&&h.kind!="flag"?"no":"");let u=c.querySelectorAll("s");u[0].style.width=Math.max(0,h.hp/Te[h.kind].hp*100)+"%",u[1].style.width=Math.max(0,h.crew*100)+"%"});let i=tt("#ccall"),t=tt("#cdrum");i.disabled=ut.t<fs.call,t.disabled=ut.t<fs.drum;let e=ut.tide,n=tt("#obj"),s=ut.log.rout,r=s?["\uB4A4\uCAD3\uAE30","\uC801\uC774 \uBB3C\uB7EC\uB0A9\uB2C8\uB2E4. \uC55E\uC73C\uB85C \uB098\uC544\uAC00\uC138\uC694."]:e>1?["\uBC84\uD2F0\uAE30",`\uBB3C\uC0B4\uC774 \uBC14\uB014 \uB54C\uAE4C\uC9C0 ${Math.max(0,Math.round(286-ut.t))}\uCD08`]:e>-1?["\uBB3C\uC0B4\uC774 \uBA48\uCDA4","\uACE7 \uBB3C\uC774 \uC801 \uCABD\uC73C\uB85C \uD750\uB985\uB2C8\uB2E4."]:["\uB098\uC544\uAC08 \uB54C","\uBB3C\uC0B4\uC774 \uC6B0\uB9AC \uD3B8\uC785\uB2C8\uB2E4. \uBAA8\uB450 \uC55E\uC73C\uB85C \uBCF4\uB0B4\uC138\uC694."],a=["\uBB3C \uC704\uB97C \uB20C\uB7EC \uB300\uC7A5\uC120\uC744 \uC62E\uACA8 \uBCF4\uC138\uC694.","\uB2E4\uAC00\uC624\uB294 \uC77C\uBCF8 \uBC30\uB97C \uB204\uB974\uBA74 \uADF8 \uBC30\uB97C \uBA3C\uC800 \uC3E9\uB2C8\uB2E4.","\uCD08\uC694\uAE30\uB97C \uC62C\uB824 \uB4A4\uC758 \uBC30\uB4E4\uC744 \uBD80\uB974\uC138\uC694."][Hi],o=a?`<b>\uCCAB \uBA85\uB839</b><span class=m>${a}</span>`:`<b>${r[0]}</b>${r[1]}<br>\uC801\uC758 \uAE30\uC138 ${Math.max(0,Math.round((ut.jm-24)/76*100))}%`;n.innerHTML!=o&&(n.innerHTML=o)}function wd(){Js=!0;let i=ut.lost[0],t=ut.lost[1],e=ut.done;if(Gt=="hist")Ks('<h2>\uCC9C\uD589</h2><p>\uADF8\uB0A0\uC758 \uC2F8\uC6C0\uC744 \uB05D\uAE4C\uC9C0 \uBCF4\uC558\uC2B5\uB2C8\uB2E4.</p><h3>\uC0DD\uAC01\uD574 \uBCFC \uBB3C\uC74C</h3><p>\uBB3C\uC0B4\uC774 \uBC14\uB00C\uC9C0 \uC54A\uC558\uB2E4\uBA74 \uC5B4\uB5BB\uAC8C \uB418\uC5C8\uC744\uAE4C\uC694?</p><p>\uB113\uC740 \uBC14\uB2E4\uC5D0\uC11C \uC2F8\uC6E0\uB2E4\uBA74 13\uCC99\uC774 \uBC84\uD2F8 \uC218 \uC788\uC5C8\uC744\uAE4C\uC694?</p><p>\uBD80\uD558 \uC7A5\uC218\uB4E4\uC774 \uB05D\uB0B4 \uC624\uC9C0 \uC54A\uC558\uB2E4\uBA74 \uC5B4\uB560\uC744\uAE4C\uC694?</p><div class=rw><button class="go r" id=a1>\uB9CC\uC57D\uC5D0\uB85C \uD655\uC778\uD558\uAE30</button><button class=go id=a2>\uB2E4\uC2DC \uBCF4\uAE30</button><button class="go g" id=a3>\uCC98\uC74C \uD654\uBA74</button></div>');else{let s=e=="win"||e=="hold",r=Ae(0),a=Gt=="cmd"&&s?1+(t==0)+(r.hp/Te.flag.hp>=.6):0;a&&fn.set("star",Math.max(a,+(fn.get("star")||0))),Ks(`<h2>${s?"\uBB3C\uAE38\uC744 \uC9C0\uCF1C \uB0C8\uC2B5\uB2C8\uB2E4":e=="break"?"\uC801\uC774 \uB6AB\uACE0 \uC9C0\uB098\uAC14\uC2B5\uB2C8\uB2E4":"\uB300\uC7A5\uC120\uC744 \uC783\uC5C8\uC2B5\uB2C8\uB2E4"}</h2><p>\uBD80\uC21C \uC77C\uBCF8 \uBC30 ${i}\uCC99, \uC783\uC740 \uC870\uC120 \uBC30 ${t}\uCC99. \uC9C0\uB098\uAC04 \uC77C\uBCF8 \uBC30 ${ut.brk}\uCC99.</p>${Gt=="cmd"?`<div class=stars>${[["\uBB3C\uAE38\uC744 \uC9C0\uD0B4",s],["\uC870\uC120 \uBC30\uB97C \uD55C \uCC99\uB3C4 \uC783\uC9C0 \uC54A\uC74C",s&&t==0],["\uB300\uC7A5\uC120\uC774 \uD2BC\uD2BC\uD568(60% \uC774\uC0C1)",s&&r.hp/Te.flag.hp>=.6]].map(([o,c])=>`<span class="${c?"y":""}"><i></i>${o}</span>`).join("")}</div>`:""}<p>${s?"\uAE30\uB85D\uC5D0 \uB0A8\uC740 \uADF8\uB0A0\uC740 \uBD80\uC21C \uBC30 31\uCC99\uC785\uB2C8\uB2E4.":Gt=="cmd"?"\uB300\uC7A5\uC120 \uD63C\uC790 \uC624\uB798 \uB450\uBA74 \uC704\uD5D8\uD569\uB2C8\uB2E4. \uCD08\uC694\uAE30\uB97C \uC77C\uCC0D \uC62C\uB9AC\uACE0 \uD55C \uC904\uB85C \uB9C9\uC544 \uBCF4\uC138\uC694.":"\uC774 \uACB0\uACFC\uB294 \uACC4\uC0B0\uC785\uB2C8\uB2E4. \uB2E4\uB978 \uC870\uAC74\uACFC \uACAC\uC8FC\uC5B4 \uBCF4\uC138\uC694."}</p><div class=rw><button class="go r" id=a1>${Gt=="cmd"?"\uB2E4\uC2DC \uC9C0\uD718\uD558\uAE30":"\uB2E4\uB978 \uC870\uAC74\uC73C\uB85C"}</button><button class="go g" id=a3>\uCC98\uC74C \uD654\uBA74</button></div>`)}let n=Gt;tt("#a1").onclick=()=>n=="cmd"?Xc():Wc(),tt("#a2")&&(tt("#a2").onclick=()=>$n("hist")),tt("#a3").onclick=()=>$n("title")}var Yx=[["\uC6B8\uB3CC\uBAA9",250,24,-200],["\uC9C4\uB3C4",-900,60,420],["\uD574\uB0A8",700,50,-900],["\uC591\uB3C4",-160,34,-1560],["\uC6B0\uC218\uC601 \uC55E\uBC14\uB2E4",-1150,3,-1500]],Fc=new Map,Lc=(i,t,e)=>{let n=Fc.get(i);return n||(n=document.createElement("div"),n.className=t,n.textContent=e,tt("#labels").append(n),Fc.set(i,n)),n},on=new G,Oc=[];function Dc(i,t,e,n,s){on.set(t,e,n).project(zt);let r=s&&on.z<1&&Math.abs(on.x)<.98&&on.y<.76&&on.y>-.94&&!(on.y>.5&&on.x>.72)&&!(on.y<-.8);if(r){let a=(on.x*.5+.5)*innerWidth,o=(-on.y*.5+.5)*innerHeight,c=(i.className[0]=="p"?22:16)*i.textContent.length*.5+6;Oc.some(h=>Math.abs(h[0]-a)<h[2]+c&&Math.abs(h[1]-o)<26)?r=!1:Oc.push([a,o,c])}i.style.display=r?"":"none",r&&(i.style.transform=`translate(${(on.x*.5+.5)*innerWidth}px,${(-on.y*.5+.5)*innerHeight}px) translate(-50%,-100%)`)}function Zx(){let i=Gt!="title",t=zt.position.y>90;Oc=[];for(let e of ut.ships){if(!(e.role=="flag"||e.role=="an"||e.role=="kim"||e.role=="boss")&&!ze.has(e.id)&&!(Ct.f==e.id&&!wn)){let o=Fc.get("s"+e.id);o&&(o.style.display="none");continue}let s=Zn(e.id),r=Math.hypot(s.x-zt.position.x,s.z-zt.position.z,zt.position.y),a=Lc("s"+e.id,"s",e.name);a.textContent!=e.name&&(a.textContent=e.name),a.className="s"+(ze.has(e.id)&&Gt=="cmd"?" sel":""),Dc(a,s.x,e.sd?17:13,s.z,i&&e.st=="ok"&&r<900&&r>(e.kind=="flag"?48:26)&&(e.role!="boss"||Gt=="hist"&&ut.t>235))}Yx.forEach(e=>Dc(Lc(e[0],"p",e[0]),e[1],e[2],e[3],i&&t)),Br&&Dc(Lc("mk","s","\uC5EC\uAE30\uB85C"),Br.x,1,Br.z,ci-Br.t<3&&Gt=="cmd")}function qc(i,t){let e=Ht.wake;for(let n of ut.ships){if(n.st=="gone")continue;let s=Math.cos(n.h),r=-Math.sin(n.h),a=Te[n.kind].len*.5,o=Te[n.kind].wid*.5;ut.flowAt(n.x,n.z,ut.f);let c=n.anc?Math.hypot(ut.f[0],ut.f[1]):Math.abs(n.v)*.9,h=Math.min(.5,c*.1)*i*.62;if(n.st=="ok"){if(c>.4){let u=n.anc?-Math.sign(ut.f[0]*s+ut.f[1]*r||1):1;e.add(n.x+s*a*.75*u,n.z+r*a*.75*u,o*1.9,h*1.5),e.add(n.x-s*a*.9*u,n.z-r*a*.9*u,o*2.3,h*1.5),e.add(n.x+r*o*1.05,n.z-s*o*1.05,o*1.1,h*.7),e.add(n.x-r*o*1.05,n.z+s*o*1.05,o*1.1,h*.7)}if(n.oar>.2){let u=Math.max(0,Math.sin(n.ph))*n.oar*i*.55;for(let d=-3;d<=3;d+=2)for(let l of[-1,1])e.add(n.x+s*d*a*.2+r*l*(o+4.4),n.z+r*d*a*.2-s*l*(o+4.4),2.4,u)}}else e.add(n.x,n.z,a*1.1*Math.min(1,n.tt/10),i*.5*(n.tt<34?1:0))}e.step(i)}var dn=Math.random;function $x(i){for(let t of ut.ev){let e=t.id!==void 0?Ae(t.id):null;if(!i)continue;let n=e?Math.hypot(e.x-zt.position.x,e.z-zt.position.z,zt.position.y):0,s=0;if(e&&(on.set(e.x,4,e.z).project(zt),s=Math.max(-.8,Math.min(.8,on.z<1?on.x*.7:0))),t.type=="shot"){let r=Math.cos(e.h),a=-Math.sin(e.h),o=t.k==0?-a:t.k==1?a:r,c=t.k==0?r:t.k==1?-r:a,h=e.x+r*t.lx-a*t.lz,u=e.z+a*t.lx+r*t.lz,d=Ae(t.to);n<1500&&Ht.fx.muzzle(h,4.75,u,o,c,t.big,e.vx*.5,e.vz*.5,t.dl),ps=Math.min(1,ps+.05);let l=Math.hypot(d.x-h,d.z-u),f=t.big?92:118,p=l/f+.05,v=t.hit?0:9+dn()*22,m=dn()*6.283,x=d.x+d.vx*p+(t.hit?t.sx*12*Math.cos(d.h):Math.cos(m)*v),M=d.z+d.vz*p+(t.hit?-t.sx*12*Math.sin(d.h):Math.sin(m)*v),E=t.hit?1.2+dn()*2.2:0,T=9.8;Ht.fx.fly(h,4.8,u,(x-h)/p,(E-4.8)/p+.5*T*p,(M-u)/p,p,t.big?2.3:.34,t.big?.13:.14,T,t.big?3:2,t.dl),Ys.push({t:ci+t.dl,f:()=>{ce.ev("cannon",n,s),Bx(h+o*3,5,u+c*3,n,t.big?1:.7)}}),Ys.push({t:ci+(t.dl+p)/Math.max(1,oi),f:()=>{t.hit?(Ht.fx.hit(x,E+.6,M,d.vx,d.vz),Gc(.55/(1+Math.hypot(x-zt.position.x,M-zt.position.z)/60)),ce.ev("crash",n+l*.5,s)):(Ht.fx.splash(x,M,t.big?2.5:1.7,Ht.wake),ce.ev("splash",n+l*.5,s))}})}else if(t.type=="arrow"||t.type=="gun"){let r=Ae(t.to),a=t.type=="gun";if(n<700){let o=tn?t.n:Math.ceil(t.n/2);for(let c=0;c<o;c++){let h=Te[e.kind].len*.34,u=(dn()*2-1)*h,d=e.x+Math.cos(e.h)*u,l=e.z-Math.sin(e.h)*u,f=(dn()*2-1)*Te[r.kind].len*.36,p=r.x+Math.cos(r.h)*f+(dn()-.5)*5,v=r.z-Math.sin(r.h)*f+(dn()-.5)*5,m=Math.hypot(p-d,v-l),x=e.sd?5.3:4.4,M=r.sd?4.6:3.4,E=dn()*(a?.7:.5);if(a){let T=(p-d)/m,w=(v-l)/m;Ht.fx.fly(d,x,l,T*240,(M-x)/m*240,w*240,m/240,7,.035,0,4,E),Ht.fx.p(d+T,x,l+w,0,0,0,.09,1.1,1.5,3,[4,2.2,.8],1,E);for(let S=0;S<(tn?2:1);S++)Ht.fx.p(d+T*1.5,x,l+w*1.5,T*(4+dn()*5),dn(),w*(4+dn()*5),3+dn()*3,.3,2.6+dn()*1.4,0,[.66,.65,.63],.42,E)}else{let T=m/46+.12;Ht.fx.fly(d,x,l,(p-d)/T,(M-x)/T+4.9*T,(v-l)/T,T,t.fire?1.6:1.15,t.fire?.16:.022,9.8,t.fire?1:0,E)}}}ce.ev(a?"gun":"arrow",n,s),ps=Math.min(1,ps+.012)}else if(t.type=="crash"){let r=Math.hypot(t.x-zt.position.x,t.z-zt.position.z);Ht.fx.hit(t.x,1.6,t.z,0,0),Ht.fx.splash(t.x,t.z,1.3,Ht.wake),ce.ev("crash",r,0)}else t.type=="signal"?(ce.ev("horn",0,0),Gt=="what"&&ln("\uB300\uC7A5\uC120\uC774 \uCD08\uC694\uAE30\uB97C \uC62C\uB9BD\uB2C8\uB2E4.")):t.type=="boss"&&Gt!="hist"?ln("\uC801\uC758 \uC7A5\uC218\uAC00 \uC4F0\uB7EC\uC84C\uC2B5\uB2C8\uB2E4. \uC801\uC758 \uAE30\uC138\uAC00 \uAEBE\uC785\uB2C8\uB2E4."):t.type=="rout"&&Gt!="hist"?(ln("\uC77C\uBCF8 \uBC30\uB4E4\uC774 \uBC43\uBA38\uB9AC\uB97C \uB3CC\uB824 \uBB3C\uB7EC\uB0A9\uB2C8\uB2E4."),ce.ev("gong",0,0)):(t.type=="turn"||t.type=="charge")&&ce.ev(t.type=="charge"?"horn":"gong",0,0)}ut.ev.length=0}var Ys=[],md=new Map;function Jx(i){for(let t of ut.ships){if(t.st=="gone"||!(t.fire>.05||t.st=="sink"&&t.fire>0))continue;let e=Math.hypot(t.x-zt.position.x,t.z-zt.position.z);if(e>1600)continue;let n=(t.fire*7+2)*(tn?1:.5)*(e>500?.4:1),s=(md.get(t.id)||0)+i*n;for(;s>1;){s--;let r=Te[t.kind].len*.36,a=(dn()*2-1)*r*Math.min(1,t.fire+.3),o=(t.sd?4.6:3.6)-(t.st=="sink"?Td(t):0);o>-.5&&Ht.fx.burn(t.x+Math.cos(t.h)*a,Math.max(.3,o),t.z-Math.sin(t.h)*a,1+t.fire*1.3,t.vx,t.vz)}md.set(t.id,s)}}var Td=i=>{let t=i.tt/46;return t*t*12+t*1.2};function Kx(){let i=Ht.ships;i.begin(zt);let t=qt.uT.value;for(let e of ut.ships){if(e.st=="gone")continue;let n=Gr[e.id]||e,s=Math.min(1,li/.25),r=e.h-n.h;r>3.14&&(r-=6.283),r<-3.14&&(r+=6.283);let a=e.kind=="small"?1.7:e.kind=="seki"?1.15:.72,o=e.seed*50,c=1+Math.min(3,Math.abs(ut.tide))*.12,h=(Math.sin(t*1.05+o)*.11+Math.sin(t*1.7+o*2)*.05)*c,u=(Math.sin(t*.95+o*3)*.022+Math.sin(t*1.63+o)*.011)*a*c+e.roll,d=(Math.sin(t*1.13+o*5)*.012+e.v*.0022)*a*c;if(e.st=="sink"){let l=e.tt/46;h-=Td(e),u+=(e.seed>.5?1:-1)*Math.min(1.25,l*l*2.4+l*.4),d+=(e.seed*1.6-.8)*l*.9}i.put({kind:e.kind,x:n.x+(e.x-n.x)*s,y:h,z:n.z+(e.z-n.z)*s,h:n.h+r*s,roll:u,pitch:d,seed:e.seed,ph:e.ph+(e.oar>.05?(.5+Math.abs(e.v)*.75)*1.5*li:0),oar:e.st=="sink"?0:e.oar,sail:e.sail,char:Math.min(1,e.fire*1.1+(e.st=="sink"?.15:0)+(1-Math.max(0,e.hp)/Te[e.kind].hp)*.12),act:Math.min(1,e.act*1.4),cas:e.st=="sink"?Math.min(1,.3+e.tt/12):Math.max(0,(1-e.crew)*.85),wind:.55+Math.PI-e.h-.6})}i.end(tn>0)}var Bc=performance.now(),Qo=1/60,Or=0,Zo=0,jx=i=>{let t=Math.floor(i),e=Math.floor((i-t)*60);return(t<12?"\uC624\uC804 ":"\uC624\uD6C4 ")+((t+11)%12+1)+":"+String(e).padStart(2,"0")};function Yc(i){ci+=i;let t=Wi&&tt("#dlg").hidden&&!Js||Gt=="title";qs=Math.max(0,qs-i),wi=Math.max(0,wi-i*(1.1+wi*2)),qt.uFl.value.w*=Math.exp(-i*13);let e=t?i*(Gt=="title"?1:oi)*(qs>0?.22:1):0;if(document.body.classList.toggle("idle",(Gt=="hist"||Gt=="what")&&t&&performance.now()-Md>3800),qt.uT.value+=t?i*Math.min(oi,2)*(qs>0?.3:1):0,Ht.fx.t=qt.uT.value,t){li+=e;let o=0;for(;li>=.25&&o++<8;)if(li-=.25,Gr=ut.ships.map(c=>({x:c.x,z:c.z,h:c.h})),ut.step(),$x(!0),Gt=="title"&&ut.t>118&&$n("title"),ut.done&&!Js&&Gt!="title"){wd();break}for(let c=Ys.length;c--;)Ys[c].t<=ci&&(Ys[c].f(),Ys.splice(c,1));Jx(e),Zo+=e,Zo>(tn?.033:.066)&&(qc(Math.min(Zo,.4)),Zo=0)}ps=Math.max(0,ps-i*.09);let n=Dr(ut.t+li);Ht.sky.set(Gt=="title"?9.1:n),Ht.sky.tick(),qt.uTide.value=ut.tide||0,ut.vor.forEach((o,c)=>qt.uVor.value[c].w=o[3]*(ut.vs||0)),qt.uChop.value=.92+.07*Math.abs(ut.tide||0);let s=wn||Gt=="title"?Nx(i):Ux(i),r=Ht.land.at(Re.x,Re.z);if(Re.y=Math.max(Re.y,r+4,2.4),Re.y<20)for(let o of ut.ships){if(o.st=="gone")continue;let c=Zn(o.id),h=Re.x-c.x,u=Re.z-c.z;if(h*h+u*u>1600)continue;let d=Math.cos(o.h),l=Math.sin(o.h),f=Math.max(0,Math.abs(h*d-u*l)-Te[o.kind].len*.5),p=Math.max(0,Math.abs(h*l+u*d)-Te[o.kind].wid*.5),v=1-Math.min(1,Math.max(0,Math.hypot(f,p)-3)/12);v>0&&(Re.y=Math.max(Re.y,Re.y+(20-Re.y)*v*v*(3-2*v)))}if(zt.position.copy(Re),zt.lookAt(bn),wi>.002&&!Sd){let o=wi*wi,c=ci*31;zt.rotateX((Math.sin(c*1.13)+Math.sin(c*2.3+1))*.0075*o),zt.rotateY((Math.sin(c*.97+2)+Math.sin(c*1.9))*.0065*o),zt.rotateZ(Math.sin(c*1.31+4)*.009*o)}innerWidth<innerHeight&&(zt.fov*=1.35),zt.near=s<70?.5:2,zt.updateProjectionMatrix(),zt.updateMatrixWorld(),zt.matrixWorldInverse.copy(zt.matrixWorld).invert(),Kx(),zc.draw(),kc.draw(),Ht.tr.userData.lod(zt.position,[90,190,330][tn]),Ht.fx.flush(),$o.visible=Vr||Gt=="hist"&&wn&&ut.t>298&&ut.t<318||$o.material.uniforms.uA.value>.02;{let o=$o.material.uniforms.uA,c=Vr||Gt=="hist"&&wn&&ut.t>299&&ut.t<317?1:0;o.value+=(c-o.value)*Math.min(1,i*3)}if(Ht.render(bn,Math.min(s,560)),Jo-=i,Zx(),Gt!="title"&&(Gx(),Jo<0)){Jo=.2,tt("#clk b").textContent=jx(n);let o=Math.abs(Nr(n,ut.o.tide))/.5144,c=ut.tide;tt("#tv").textContent=o<.8?"\uBB3C\uC0B4 \uBA48\uCDA4":o.toFixed(1)+"\uB178\uD2B8",tt("#tw").textContent=o<.8?"\uACE7 \uBC14\uB01D\uB2C8\uB2E4":c>0?"\uC77C\uBCF8 \uBC30\uB97C \uBC00\uC5B4 \uC90C":"\uC77C\uBCF8 \uBC30\uB97C \uBC00\uC5B4\uB0C4",tt("#tide").className=c>0?"w":"",tt("#ndl").setAttribute("transform",`rotate(${c>0?-46.6:133.4}) scale(${o<.8?.35:.55+o*.045})`),tt("#nj").textContent=ut.ships.filter(h=>h.sd==1&&h.st=="ok").length,tt("#nw").textContent=ut.alive,kx(),jo(),yd()}let a=Ae(0);ce.tick(Math.abs(ut.tide||0),ps,Math.hypot(zt.position.y,Math.min(300,s*.3)))}function Ad(i){let t=Math.min(.1,(i-Bc)/1e3);Bc=i,Qo+=(t-Qo)*.05,document.hidden||(Yc(t),Qo>1/33?(Or+=t,Or>2.5&&Ht.res>.55?(Ht.res*=.85,Ht.size(),Or=0):Or>4&&tn>0&&!tl.has("q")&&(fn.get("q")??"a")=="a"&&fn.get("aq")!==String(tn-1)&&(fn.set("aq",tn-1),Gt=="title"&&tt("#dlg").hidden&&fn.get("aq")===String(tn-1)&&location.reload())):Or=0),requestAnimationFrame(Ad)}document.addEventListener("click",i=>{i.target.closest("button")&&!i.target.closest("#cmds")&&ce.ev("tap",0,0)});addEventListener("resize",()=>Ht.size());$n("title");Yc(.016);tt("#load").className="o";setTimeout(()=>tt("#load").remove(),1e3);Object.assign(window,{__app:{v:Ht,frame:Yc,start:$n,seek:Vc,get sim(){return ut},orb:Ct,set auto(i){wn=i},get auto(){return wn},say:ln,what:Wc,brief:Xc,showCard:_d,finish:wd}});tl.has("still")||requestAnimationFrame(i=>{Bc=i,Ad(i)});window.__ready=1;export{Yc as frame};
