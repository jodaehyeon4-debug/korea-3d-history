var Th=0,Dl=1,Ah=2;var dr=1,Eh=2,Is=3,Bi=0,Ve=1,Pe=2,Ki=0,Ps=1,ji=2,Nl=3,Ul=4,Qi=5;var ts=100,Rh=101,Ch=102,Ih=103,Ph=104,Lh=200,fr=201,Dh=202,Nh=203,Fl=204,Ls=205,Uh=206,Fh=207,Oh=208,Bh=209,zh=210,kh=211,Vh=212,Gh=213,Hh=214,ga=0,xa=1,va=2,Ei=3,_a=4,ya=5,Ma=6,Sa=7,Ol=0,Wh=1,Xh=2,Rn=0,Bl=1,zl=2,kl=3,Vl=4,Gl=5,Hl=6,Wl=7;var Xl=300,vi=301,zi=302,pr=303,mr=304,pi=1e3,Tn=1001,ba=1002,we=1003,Xa=1004;var ql=1005;var ue=1006,qh=1007;var ln=1008;var gn=1009,Yl=1010,Zl=1011,Ds=1012,qa=1013,xn=1014,je=1015,Fe=1016,Ya=1017,Za=1018,es=1020,$l=35902,Jl=35899,Kl=1021,jl=1022,Qe=1023,jn=1026,ei=1027,gr=1028,$a=1029,ni=1030,Ja=1031;var Ka=1033,xr=33776,vr=33777,_r=33778,yr=33779,ja=35840,Qa=35841,to=35842,eo=35843,no=36196,io=37492,so=37496,ro=37488,ao=37489,Mr=37490,oo=37491,lo=37808,co=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,xo=37816,vo=37817,_o=37818,yo=37819,Mo=37820,So=37821,bo=36492,wo=36494,To=36495,Ao=36283,Eo=36284,Sr=36285,Ro=36286;var Qs=2300,wa=2301,pa=2302,Al=2303,El=2400,Rl=2401,Cl=2402;var Yh=3200;var Ql=0,Zh=1,_i="",sn="srgb",$i="srgb-linear",tr="linear",se="srgb";var ma=7680;var $h=519,Jh=512,Kh=513,jh=514,br=515,Qh=516,tu=517,tc=518,ec=519,eu=35044,Cn=35048;var ns="300 es",An=2e3,er=2001;function bd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var wd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wd.Float16Array=Float16Array);function Td(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nu(){let i=nr("canvas");return i.style.display="block",i}var jc={},Ts=null;function nc(...i){let t="THREE."+i.shift();Ts?Ts("log",t,...i):console.log(t,...i)}function iu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=iu(i);let t="THREE."+i.shift();if(Ts)Ts("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Nt(...i){i=iu(i);let t="THREE."+i.shift();if(Ts)Ts("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Kn(...i){let t=i.join(" ");t in jc||(jc[t]=!0,Ut(...i))}function su(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ru={[ga]:ga,[va]:Ma,[_a]:_a,[Ei]:ya,[xa]:xa,[Ma]:va,[Sa]:Sa,[ya]:Ei},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qc=1234567,Ks=Math.PI/180,As=180/Math.PI;function Ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function ic(i,t){return(i%t+t)%t}function Ad(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ed(i,t,e){return i!==t?(e-i)/(t-i):0}function js(i,t,e){return(1-e)*i+e*t}function Rd(i,t,e,n){return js(i,t,1-Math.exp(-e*n))}function Cd(i,t=1){return t-Math.abs(ic(i,t*2)-t)}function Id(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Pd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ld(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Dd(i,t){return i+Math.random()*(t-i)}function Nd(i){return i*(.5-Math.random())}function Ud(i){i!==void 0&&(Qc=i);let t=Qc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fd(i){return i*Ks}function Od(i){return i*As}function Bd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function zd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function wr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function kd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),h=r((t+n)/2),u=a((t+n)/2),d=r((t-n)/2),l=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*u,c*d,c*l,o*h);break;case"YZY":i.set(c*l,o*u,c*d,o*h);break;case"ZXZ":i.set(c*d,c*l,o*u,o*h);break;case"XZX":i.set(o*u,c*p,c*f,o*h);break;case"YXY":i.set(c*f,o*u,c*p,o*h);break;case"ZYZ":i.set(c*p,c*f,o*u,o*h);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function au(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ou(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var rc={DEG2RAD:Ks,RAD2DEG:As,generateUUID:Ns,clamp:Kt,euclideanModulo:ic,mapLinear:Ad,inverseLerp:Ed,lerp:js,damp:Rd,pingpong:Cd,smoothstep:Id,smootherstep:Pd,randInt:Ld,randFloat:Dd,randFloatSpread:Nd,seededRandom:Ud,degToRad:Fd,radToDeg:Od,isPowerOfTwo:Bd,ceilPowerOfTwo:zd,floorPowerOfTwo:wr,setQuaternionFromProperEuler:kd,normalize:ou,denormalize:au},Yt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],u=n[s+2],d=n[s+3],l=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||c!==l||h!==f||u!==p){let x=c*l+h*f+u*p+d*v;x<0&&(l=-l,f=-f,p=-p,v=-v,x=-x);let m=1-o;if(x<.9995){let M=Math.acos(x),E=Math.sin(M);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E,c=c*m+l*o,h=h*m+f*o,u=u*m+p*o,d=d*m+v*o}else{c=c*m+l*o,h=h*m+f*o,u=u*m+p*o,d=d*m+v*o;let M=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=M,h*=M,u*=M,d*=M}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a],l=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*d+c*f-h*l,t[e+1]=c*p+u*l+h*d-o*f,t[e+2]=h*p+u*f+o*l-c*d,t[e+3]=u*p-o*d-c*l-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),u=o(s/2),d=o(r/2),l=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=l*u*d+h*f*p,this._y=h*f*d-l*u*p,this._z=h*u*p+l*f*d,this._w=h*u*d-l*f*p;break;case"YXZ":this._x=l*u*d+h*f*p,this._y=h*f*d-l*u*p,this._z=h*u*p-l*f*d,this._w=h*u*d+l*f*p;break;case"ZXY":this._x=l*u*d-h*f*p,this._y=h*f*d+l*u*p,this._z=h*u*p+l*f*d,this._w=h*u*d-l*f*p;break;case"ZYX":this._x=l*u*d-h*f*p,this._y=h*f*d+l*u*p,this._z=h*u*p-l*f*d,this._w=h*u*d+l*f*p;break;case"YZX":this._x=l*u*d+h*f*p,this._y=h*f*d+l*u*p,this._z=h*u*p-l*f*d,this._w=h*u*d-l*f*p;break;case"XZY":this._x=l*u*d-h*f*p,this._y=h*f*d-l*u*p,this._z=h*u*p+l*f*d,this._w=h*u*d+l*f*p;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],u=e[6],d=e[10],l=n+o+d;if(l>0){let f=.5/Math.sqrt(l+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+s*h-r*c,this._y=s*u+a*c+r*o-n*h,this._z=r*u+a*h+n*c-s*o,this._w=a*u-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);c=Math.sin(c*h)/u,e=Math.sin(e*h)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(th.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(th.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*h+a*d-o*u,this.y=n+c*u+o*h-r*d,this.z=s+c*d+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rl.copy(this).projectOnVector(t),this.sub(rl)}reflect(t){return this.sub(rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new G,th=new ti,Bt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],u=n[4],d=n[7],l=n[2],f=n[5],p=n[8],v=s[0],x=s[3],m=s[6],M=s[1],E=s[4],T=s[7],w=s[2],S=s[5],g=s[8];return r[0]=a*v+o*M+c*w,r[3]=a*x+o*E+c*S,r[6]=a*m+o*T+c*g,r[1]=h*v+u*M+d*w,r[4]=h*x+u*E+d*S,r[7]=h*m+u*T+d*g,r[2]=l*v+f*M+p*w,r[5]=l*x+f*E+p*S,r[8]=l*m+f*T+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],d=u*a-o*h,l=o*c-u*r,f=h*r-a*c,p=e*d+n*l+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*h-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=l*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*c-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(al.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(al.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},al=new Bt,eh=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){let i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:t,whitePoint:n,transfer:tr,toXYZ:eh,fromXYZ:nh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:se,toXYZ:eh,fromXYZ:nh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var Qt=Vd();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,Ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{us===void 0&&(us=nr("canvas")),us.width=t.width,us.height=t.height;let s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gd=0,Es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ol(s[a].image)):r.push(ol(s[a]))}else r=ol(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Hd=0,ll=new G,Ke=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=ue,a=ln,o=Qe,c=gn,h=i.DEFAULT_ANISOTROPY,u=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Ns(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ll).x}get height(){return this.source.getSize(ll).y}get depth(){return this.source.getSize(ll).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pi:t.x=t.x-Math.floor(t.x);break;case Tn:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pi:t.y=t.y-Math.floor(t.y);break;case Tn:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Xl;Ke.DEFAULT_ANISOTROPY=1;var le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],u=c[4],d=c[8],l=c[1],f=c[5],p=c[9],v=c[2],x=c[6],m=c[10];if(Math.abs(u-l)<.01&&Math.abs(d-v)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+l)<.1&&Math.abs(d+v)<.1&&Math.abs(p+x)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(h+1)/2,T=(f+1)/2,w=(m+1)/2,S=(u+l)/4,g=(d+v)/4,b=(p+x)/4;return E>T&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=g/n):T>w?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=S/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-p)*(x-p)+(d-v)*(d-v)+(l-u)*(l-u));return Math.abs(M)<.001&&(M=1),this.x=(x-p)/M,this.y=(d-v)/M,this.z=(l-u)/M,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Aa=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Es(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ie=class extends Aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ri=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ea=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,h,u,d,l,f,p,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,u,d,l,f,p,v,x)}set(t,e,n,s,r,a,o,c,h,u,d,l,f,p,v,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=h,m[6]=u,m[10]=d,m[14]=l,m[3]=f,m[7]=p,m[11]=v,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),a=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let l=a*u,f=a*d,p=o*u,v=o*d;e[0]=c*u,e[4]=-c*d,e[8]=h,e[1]=f+p*h,e[5]=l-v*h,e[9]=-o*c,e[2]=v-l*h,e[6]=p+f*h,e[10]=a*c}else if(t.order==="YXZ"){let l=c*u,f=c*d,p=h*u,v=h*d;e[0]=l+v*o,e[4]=p*o-f,e[8]=a*h,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=v+l*o,e[10]=a*c}else if(t.order==="ZXY"){let l=c*u,f=c*d,p=h*u,v=h*d;e[0]=l-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=v-l*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let l=a*u,f=a*d,p=o*u,v=o*d;e[0]=c*u,e[4]=p*h-f,e[8]=l*h+v,e[1]=c*d,e[5]=v*h+l,e[9]=f*h-p,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let l=a*c,f=a*h,p=o*c,v=o*h;e[0]=c*u,e[4]=v-l*d,e[8]=p*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=f*d+p,e[10]=l-v*d}else if(t.order==="XZY"){let l=a*c,f=a*h,p=o*c,v=o*h;e[0]=c*u,e[4]=-d,e[8]=h*u,e[1]=l*d+v,e[5]=a*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*u,e[10]=v*d+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wd,t,Xd)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),bi.crossVectors(n,dn),bi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),bi.crossVectors(n,dn)),bi.normalize(),Vr.crossVectors(dn,bi),s[0]=bi.x,s[4]=Vr.x,s[8]=dn.x,s[1]=bi.y,s[5]=Vr.y,s[9]=dn.y,s[2]=bi.z,s[6]=Vr.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],u=n[1],d=n[5],l=n[9],f=n[13],p=n[2],v=n[6],x=n[10],m=n[14],M=n[3],E=n[7],T=n[11],w=n[15],S=s[0],g=s[4],b=s[8],N=s[12],C=s[1],P=s[5],V=s[9],L=s[13],z=s[2],W=s[6],$=s[10],F=s[14],K=s[3],U=s[7],q=s[11],tt=s[15];return r[0]=a*S+o*C+c*z+h*K,r[4]=a*g+o*P+c*W+h*U,r[8]=a*b+o*V+c*$+h*q,r[12]=a*N+o*L+c*F+h*tt,r[1]=u*S+d*C+l*z+f*K,r[5]=u*g+d*P+l*W+f*U,r[9]=u*b+d*V+l*$+f*q,r[13]=u*N+d*L+l*F+f*tt,r[2]=p*S+v*C+x*z+m*K,r[6]=p*g+v*P+x*W+m*U,r[10]=p*b+v*V+x*$+m*q,r[14]=p*N+v*L+x*F+m*tt,r[3]=M*S+E*C+T*z+w*K,r[7]=M*g+E*P+T*W+w*U,r[11]=M*b+E*V+T*$+w*q,r[15]=M*N+E*L+T*F+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],u=t[2],d=t[6],l=t[10],f=t[14],p=t[3],v=t[7],x=t[11],m=t[15],M=c*f-h*l,E=o*f-h*d,T=o*l-c*d,w=a*f-h*u,S=a*l-c*u,g=a*d-o*u;return e*(v*M-x*E+m*T)-n*(p*M-x*w+m*S)+s*(p*E-v*w+m*g)-r*(p*T-v*S+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-n*(r*u-o*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],d=t[9],l=t[10],f=t[11],p=t[12],v=t[13],x=t[14],m=t[15],M=e*o-n*a,E=e*c-s*a,T=e*h-r*a,w=n*c-s*o,S=n*h-r*o,g=s*h-r*c,b=u*v-d*p,N=u*x-l*p,C=u*m-f*p,P=d*x-l*v,V=d*m-f*v,L=l*m-f*x,z=M*L-E*V+T*P+w*C-S*N+g*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return t[0]=(o*L-c*V+h*P)*W,t[1]=(s*V-n*L-r*P)*W,t[2]=(v*g-x*S+m*w)*W,t[3]=(l*S-d*g-f*w)*W,t[4]=(c*C-a*L-h*N)*W,t[5]=(e*L-s*C+r*N)*W,t[6]=(x*T-p*g-m*E)*W,t[7]=(u*g-l*T+f*E)*W,t[8]=(a*V-o*C+h*b)*W,t[9]=(n*C-e*V-r*b)*W,t[10]=(p*S-v*T+m*M)*W,t[11]=(d*T-u*S-f*M)*W,t[12]=(o*N-a*P-c*b)*W,t[13]=(e*P-n*N+s*b)*W,t[14]=(v*E-p*w-x*M)*W,t[15]=(u*w-d*E+l*M)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,u*o+n,u*c-s*a,0,h*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,u=a+a,d=o+o,l=r*h,f=r*u,p=r*d,v=a*u,x=a*d,m=o*d,M=c*h,E=c*u,T=c*d,w=n.x,S=n.y,g=n.z;return s[0]=(1-(v+m))*w,s[1]=(f+T)*w,s[2]=(p-E)*w,s[3]=0,s[4]=(f-T)*S,s[5]=(1-(l+m))*S,s[6]=(x+M)*S,s[7]=0,s[8]=(p+E)*g,s[9]=(x-M)*g,s[10]=(1-(l+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ds.set(s[0],s[1],s[2]).length(),o=ds.set(s[4],s[5],s[6]).length(),c=ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let h=1/a,u=1/o,d=1/c;return Nn.elements[0]*=h,Nn.elements[1]*=h,Nn.elements[2]*=h,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,e.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=An,c=!1){let h=this.elements,u=2*r/(e-t),d=2*r/(n-s),l=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(c)p=r/(a-r),v=a*r/(a-r);else if(o===An)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===er)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=l,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=An,c=!1){let h=this.elements,u=2/(e-t),d=2/(n-s),l=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(c)p=1/(a-r),v=a/(a-r);else if(o===An)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===er)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=l,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ds=new G,Nn=new re,Wd=new G(0,0,0),Xd=new G(1,1,1),bi=new G,Vr=new G,dn=new G,ih=new re,sh=new ti,Ci=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],u=s[9],d=s[2],l=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(l,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(l,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(l,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sh.setFromEuler(this),this.setFromQuaternion(sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qd=0,rh=new G,fs=new ti,li=new re,Gr=new G,Ys=new G,Yd=new G,Zd=new ti,ah=new G(1,0,0),oh=new G(0,1,0),lh=new G(0,0,1),ch={type:"added"},$d={type:"removed"},ps={type:"childadded",child:null},cl={type:"childremoved",child:null},hl=!0,ul=!0,zn=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Ci,n=new ti,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Bt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=hl,this.matrixWorldAutoUpdate=ul,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(ah,t)}rotateY(t){return this.rotateOnAxis(oh,t)}rotateZ(t){return this.rotateOnAxis(lh,t)}translateOnAxis(t,e){return rh.copy(t).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ah,t)}translateY(t){return this.translateOnAxis(oh,t)}translateZ(t){return this.translateOnAxis(lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gr.copy(t):Gr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Ys,Gr,this.up):li.lookAt(Gr,Ys,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(li),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ch),ps.child=t,this.dispatchEvent(ps),ps.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($d),cl.child=t,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ch),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,Yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let d=c[h];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),u=a(t.images),d=a(t.shapes),l=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),l.length>0&&(n.skeletons=l),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ul}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ul=t}};zn.DEFAULT_UP=new G(0,1,0);var Je=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jd={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let x=e.getJointPose(v,n),m=this._getHandJoint(h,v);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],l=u.position.distanceTo(d.position),f=.02,p=.005;h.inputState.pinching&&l>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&l<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function dl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=ic(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dl(a,r,t+1/3),this.g=dl(a,r,t),this.b=dl(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=lu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Qt.workingToColorSpace(Ze.copy(this),t),Math.round(Kt(Ze.r*255,0,255))*65536+Math.round(Kt(Ze.g*255,0,255))*256+Math.round(Kt(Ze.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,u=(o+a)/2;if(o===a)c=0,h=0;else{let d=a-o;switch(h=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=sn){Qt.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Wi),Un.s===0&&(Un.h=Wi.h),Wi.s===0&&(Wi.h=Un.h);let n=js(Un.h,Wi.h,e),s=js(Un.s,Wi.s,e),r=js(Un.l,Wi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Vt;Vt.NAMES=lu;var En=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new G,ci=new G,fl=new G,hi=new G,ms=new G,gs=new G,hh=new G,pl=new G,ml=new G,gl=new G,xl=new le,vl=new le,_l=new le,sr=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),ci.subVectors(n,e),fl.subVectors(t,e);let a=Fn.dot(Fn),o=Fn.dot(ci),c=Fn.dot(fl),h=ci.dot(ci),u=ci.dot(fl),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let l=1/d,f=(h*c-o*u)*l,p=(a*u-o*c)*l;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(a,hi.y),c.addScaledVector(o,hi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return xl.setScalar(0),vl.setScalar(0),_l.setScalar(0),xl.fromBufferAttribute(t,e),vl.fromBufferAttribute(t,n),_l.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xl,r.x),a.addScaledVector(vl,r.y),a.addScaledVector(_l,r.z),a}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ci.subVectors(t,e),Fn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Fn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ms.subVectors(s,n),gs.subVectors(r,n),pl.subVectors(t,n);let c=ms.dot(pl),h=gs.dot(pl);if(c<=0&&h<=0)return e.copy(n);ml.subVectors(t,s);let u=ms.dot(ml),d=gs.dot(ml);if(u>=0&&d<=u)return e.copy(s);let l=c*d-u*h;if(l<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(n).addScaledVector(ms,a);gl.subVectors(t,r);let f=ms.dot(gl),p=gs.dot(gl);if(p>=0&&f<=p)return e.copy(r);let v=f*h-c*p;if(v<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(n).addScaledVector(gs,o);let x=u*p-f*d;if(x<=0&&d-u>=0&&f-p>=0)return hh.subVectors(r,s),o=(d-u)/(d-u+(f-p)),e.copy(s).addScaledVector(hh,o);let m=1/(x+v+l);return a=v*m,o=l*m,e.copy(n).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(t.matrixWorld),this.union(Hr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Zs),Wr.subVectors(this.max,Zs),xs.subVectors(t.a,Zs),vs.subVectors(t.b,Zs),_s.subVectors(t.c,Zs),!yl(Kd,xs,vs,_s,Wr)))return!1;wi.subVectors(vs,xs),Ti.subVectors(_s,vs),Xi.subVectors(xs,_s);let e=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Xi.z,Xi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Xi.z,0,-Xi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Xi.y,Xi.x,0];return yl(e,xs,vs,_s,Wr)?(Xr.crossVectors(wi,Ti),e=[Xr.x,Xr.y,Xr.z],yl(e,xs,vs,_s,Wr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new G,new G,new G,new G,new G,new G,new G,new G],On=new G,Hr=new Ii,xs=new G,vs=new G,_s=new G,wi=new G,Ti=new G,Xi=new G,Zs=new G,Wr=new G,Xr=new G,qi=new G,Kd=[1,0,0,0,1,0,0,0,1];function yl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=t.dot(qi),h=e.dot(qi),u=n.dot(qi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var Ce=new G,qr=new Yt,jd=0,be=class extends Qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eu,this.updateRanges=[],this.gpuType=je,this.version=0,this._normalizationScale=t!==void 0?sc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qr.fromBufferAttribute(this,e),qr.applyMatrix3(t),this.setXY(e,qr.x,qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):au(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ou(t,this.array)}};var rr=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ar=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ye=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qd=new Ii,$s=new G,Ml=new G,kn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(Ml)),this.expandByPoint($s.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tf=0,wn=new re,Sl=new zn,ys=new G,fn=new Ii,Js=new Ii,$n=new G,Yr=new G,Zr=new G,He=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bd(t)?ar:rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Sl.lookAt(t),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yr.addVectors(this.boundingBox.min,fn.min),Zr.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Yr),this.boundingBox.expandByPoint(Zr)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(Yr.addVectors(fn.min,Js.min),Zr.addVectors(fn.max,Js.max),fn.expandByPoint(Yr),fn.expandByPoint(Zr)):(fn.expandByPoint(Js.min),fn.expandByPoint(Js.max))}fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)$n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($n));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)$n.fromBufferAttribute(o,h),c&&(ys.fromBufferAttribute(t,h),$n.add(ys)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new G,c[N]=new G;let u=new G,d=new G,l=new G,f=new Yt,p=new Yt,v=new Yt,x=new G,m=new G;function M(N,C,P){h[N]=h[C]=h[P]=1,u.fromBufferAttribute(n,N),d.fromBufferAttribute(n,C),l.fromBufferAttribute(n,P),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,P),d.sub(u),l.sub(u),p.sub(f),v.sub(f);let V=1/(p.x*v.y-v.x*p.y);isFinite(V)&&(x.copy(d).multiplyScalar(v.y).addScaledVector(l,-p.y).multiplyScalar(V),m.copy(l).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(V),o[N].add(x),o[C].add(x),o[P].add(x),c[N].add(m),c[C].add(m),c[P].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let N=0,C=E.length;N<C;++N){let P=E[N],V=P.start,L=P.count;for(let z=V,W=Math.min(t.count,V+L);z<W;z+=3)M(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let T=new G,w=new G,S=new G,g=new G;function b(N){S.fromBufferAttribute(s,N),g.copy(S);let C=o[N];T.copy(C),T.sub(S.multiplyScalar(S.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(g.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(g,T).normalize()),w.crossVectors(g,C);let V=w.dot(c[N])<0?-1:1;a.setXYZW(N,T.x,T.y,T.z,V)}for(let N=0,C=n.count;N<C;++N)h[N]&&b(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,f=n.count;l<f;l++)n.setXYZ(l,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,h=new G,u=new G,d=new G;if(t)for(let l=0,f=t.count;l<f;l+=3){let p=t.getX(l+0),v=t.getX(l+1),x=t.getX(l+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,x),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,x),o.add(u),c.add(u),h.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(x,h.x,h.y,h.z)}else for(let l=0,f=e.count;l<f;l+=3)s.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),a.fromBufferAttribute(e,l+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(l+0,u.x,u.y,u.z),n.setXYZ(l+1,u.x,u.y,u.z),n.setXYZ(l+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$n.fromBufferAttribute(t,e),$n.normalize(),t.setXYZ(e,$n.x,$n.y,$n.z)}toNonIndexed(){function t(o,c){let h=o.array,u=o.itemSize,d=o.normalized,l=new h.constructor(c.length*u),f=0,p=0;for(let v=0,x=c.length;v<x;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*u;for(let m=0;m<u;m++)l[p++]=h[f++]}return new be(l,u,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let u=0,d=h.length;u<d;u++){let l=h[u],f=t(l,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let d=0,l=h.length;d<l;d++){let f=h[d];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],d=r[h];for(let l=0,f=d.length;l<f;l++)u.push(d[l].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bl=new G,ef=new G,nf=new Bt,Bn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bl.subVectors(n,e).cross(ef.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||nf.getNormalMatrix(t),s=this.coplanarPoint(bl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sf=0,Pi=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Ps,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fl,this.blendDst=Ls,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ei,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var di=new G,wl=new G,$r=new G,Jr=new G,or=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wl.copy(t).add(e).multiplyScalar(.5),$r.copy(e).sub(t).normalize(),Jr.copy(this.origin).sub(wl);let r=t.distanceTo(e)*.5,a=-this.direction.dot($r),o=Jr.dot(this.direction),c=-Jr.dot($r),h=Jr.lengthSq(),u=Math.abs(1-a*a),d,l,f,p;if(u>0)if(d=a*c-o,l=a*o-c,p=r*u,d>=0)if(l>=-p)if(l<=p){let v=1/u;d*=v,l*=v,f=d*(d+a*l+2*o)+l*(a*d+l+2*c)+h}else l=r,d=Math.max(0,-(a*l+o)),f=-d*d+l*(l+2*c)+h;else l=-r,d=Math.max(0,-(a*l+o)),f=-d*d+l*(l+2*c)+h;else l<=-p?(d=Math.max(0,-(-a*r+o)),l=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+l*(l+2*c)+h):l<=p?(d=0,l=Math.min(Math.max(-r,-c),r),f=l*(l+2*c)+h):(d=Math.max(0,-(a*r+o)),l=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+l*(l+2*c)+h);else l=a>0?-r:r,d=Math.max(0,-(a*l+o)),f=-d*d+l*(l+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(wl).addScaledVector($r,l),f}intersectSphere(t,e){if(t.radius<0)return null;di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,l=this.origin;return h>=0?(n=(t.min.x-l.x)*h,s=(t.max.x-l.x)*h):(n=(t.max.x-l.x)*h,s=(t.min.x-l.x)*h),u>=0?(r=(t.min.y-l.y)*u,a=(t.max.y-l.y)*u):(r=(t.max.y-l.y)*u,a=(t.min.y-l.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-l.z)*d,c=(t.max.z-l.z)*d):(o=(t.max.z-l.z)*d,c=(t.min.z-l.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,u=o.z,d=t.x-a.x,l=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,x=e.z-a.z,m=n.x-a.x,M=n.y-a.y,E=n.z-a.z,T=Math.abs(c),w=Math.abs(h),S=Math.abs(u),g,b,N,C,P,V,L,z,W,$,F,K;if(T>=w&&T>=S?(N=c,V=d,W=p,K=m,c>=0?(g=h,b=u,C=l,P=f,L=v,z=x,$=M,F=E):(g=u,b=h,C=f,P=l,L=x,z=v,$=E,F=M)):w>=S?(N=h,V=l,W=v,K=M,h>=0?(g=u,b=c,C=f,P=d,L=x,z=p,$=E,F=m):(g=c,b=u,C=d,P=f,L=p,z=x,$=m,F=E)):(N=u,V=f,W=x,K=E,u>=0?(g=c,b=h,C=d,P=l,L=p,z=v,$=m,F=M):(g=h,b=c,C=l,P=d,L=v,z=p,$=M,F=m)),N===0)return null;let U=g/N,q=b/N,tt=1/N,Q=C-U*V,Rt=P-q*V,H=L-U*W,rt=z-q*W,ht=$-U*K,St=F-q*K,lt=ht*rt-St*H,Pt=Q*St-Rt*ht,ae=H*Rt-rt*Q;if(s){if(lt<0||Pt<0||ae<0)return null}else if((lt<0||Pt<0||ae<0)&&(lt>0||Pt>0||ae>0))return null;let Tt=lt+Pt+ae;if(Tt===0)return null;let Wt=tt*(lt*V+Pt*W+ae*K);return(Tt>0?Wt<0:Wt>0)?null:this.at(Wt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ra=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},uh=new re,Yi=new or,Kr=new kn,dh=new G,jr=new G,Qr=new G,ta=new G,fh=new G,ph=new G,mh=new G,ea=new Yt,na=new Yt,ia=new Yt,Tl=new le,sa=new le,gh=new G,ra=new G,ne=class extends zn{constructor(t=new He,e=new Ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){sa.setScalar(0);for(let h=0,u=a.length;h<u;h++){let d=c[h];d!==0&&(Tl.fromBufferAttribute(a[h],e),o?sa.addScaledVector(Tl,d):sa.addScaledVector(Tl.sub(n),d))}n.add(sa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(Kr.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Kr,dh)===null||Yi.origin.distanceToSquared(dh)>(t.far-t.near)**2))&&(uh.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(uh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,l=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=l.length;p<v;p++){let x=l[p],m=a[x.materialIndex],M=Math.max(x.start,f.start),E=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let T=M,w=E;T<w;T+=3){let S=o.getX(T),g=o.getX(T+1),b=o.getX(T+2);s=aa(this,m,t,n,h,u,d,S,g,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let x=p,m=v;x<m;x+=3){let M=o.getX(x),E=o.getX(x+1),T=o.getX(x+2);s=aa(this,a,t,n,h,u,d,M,E,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=l.length;p<v;p++){let x=l[p],m=a[x.materialIndex],M=Math.max(x.start,f.start),E=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let T=M,w=E;T<w;T+=3){let S=T,g=T+1,b=T+2;s=aa(this,m,t,n,h,u,d,S,g,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let x=p,m=v;x<m;x+=3){let M=x,E=x+1,T=x+2;s=aa(this,a,t,n,h,u,d,M,E,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function rf(i,t,e,n,s,r,a,o){let c;if(t.side===Ve?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Bi,o),c===null)return null;ra.copy(o),ra.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ra);return h<e.near||h>e.far?null:{distance:h,point:ra.clone(),object:i}}function aa(i,t,e,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,jr),i.getVertexAttribute("position",c,Qr),i.getVertexAttribute("position",h,ta);let u=rf(i,t,e,n,jr,Qr,ta,gh);if(u){let d=new G;sr.getBarycoord(gh,jr,Qr,ta,d),s&&(i.getVertexAttribute("uv",o,ea),i.getVertexAttribute("uv",c,na),i.getVertexAttribute("uv",h,ia),u.uv=new Yt().addScaledVector(ea,d.x).addScaledVector(na,d.y).addScaledVector(ia,d.z)),r&&(i.getVertexAttribute("uv1",o,ea),i.getVertexAttribute("uv1",c,na),i.getVertexAttribute("uv1",h,ia),u.uv1=new Yt().addScaledVector(ea,d.x).addScaledVector(na,d.y).addScaledVector(ia,d.z)),a&&(i.getVertexAttribute("normal",o,fh),i.getVertexAttribute("normal",c,ph),i.getVertexAttribute("normal",h,mh),u.normal=new G().addScaledVector(fh,d.x).addScaledVector(ph,d.y).addScaledVector(mh,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let l={a:o,b:c,c:h,normal:new G,materialIndex:0};sr.getNormal(jr,Qr,ta,l.normal),u.face=l,u.barycoord=d}return u}var Li=class extends Ke{constructor(t=null,e=1,n=1,s,r,a,o,c,h=we,u=we,d,l){super(null,a,o,c,h,u,s,r,d,l),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Zi=new kn,af=new Yt(.5,.5),oa=new G,mi=class{constructor(t=new Bn,e=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],h=r[3],u=r[4],d=r[5],l=r[6],f=r[7],p=r[8],v=r[9],x=r[10],m=r[11],M=r[12],E=r[13],T=r[14],w=r[15];if(s[0].setComponents(h-a,f-u,m-p,w-M).normalize(),s[1].setComponents(h+a,f+u,m+p,w+M).normalize(),s[2].setComponents(h+o,f+d,m+v,w+E).normalize(),s[3].setComponents(h-o,f-d,m-v,w-E).normalize(),n)s[4].setComponents(c,l,x,T).normalize(),s[5].setComponents(h-c,f-l,m-x,w-T).normalize();else if(s[4].setComponents(h-c,f-l,m-x,w-T).normalize(),e===An)s[5].setComponents(h+c,f+l,m+x,w+T).normalize();else if(e===er)s[5].setComponents(c,l,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=af.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(oa.x=s.normal.x>0?t.max.x:t.min.x,oa.y=s.normal.y>0?t.max.y:t.min.y,oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xh=new re,Ca=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new mi),n[s].setFromProjectionMatrix(xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new mi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ia=class extends Pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vh=new re,Il=new or,la=new kn,ca=new G,Ji=class extends zn{constructor(t=new He,e=new Ia){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(s),la.radius+=r,t.ray.intersectsSphere(la)===!1)return;vh.copy(s).invert(),Il.copy(t.ray).applyMatrix4(vh);let o=r/s.getMaxScaleOnAxis(),c=o*o,h=n.index,d=n.attributes.position;if(h!==null){let l=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=l,v=f;p<v;p++){let x=h.getX(p);ca.fromBufferAttribute(d,x),_h(ca,x,c,s,t,e,this)}}else{let l=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=l,v=f;p<v;p++)ca.fromBufferAttribute(d,p),_h(ca,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _h(i,t,e,n,s,r,a){let o=Il.distanceSqToPoint(i);if(o<e){let c=new G;Il.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var lr=class extends Ke{constructor(t=[],e=vi,n,s,r,a,o,c,h,u){super(t,e,n,s,r,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Vn=class extends Ke{constructor(t,e,n=xn,s,r,a,o=we,c=we,h,u=jn,d=1){if(u!==jn&&u!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:t,height:e,depth:d};super(l,s,r,a,o,c,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},cr=class extends Vn{constructor(t,e=xn,n=vi,s,r,a=we,o=we,c,h=jn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},hr=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Di=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],u=[],d=[],l=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ye(h,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(d,2));function p(v,x,m,M,E,T,w,S,g,b,N){let C=T/g,P=w/b,V=T/2,L=w/2,z=S/2,W=g+1,$=b+1,F=0,K=0,U=new G;for(let q=0;q<$;q++){let tt=q*P-L;for(let Q=0;Q<W;Q++){let Rt=Q*C-V;U[v]=Rt*M,U[x]=tt*E,U[m]=z,h.push(U.x,U.y,U.z),U[v]=0,U[x]=0,U[m]=S>0?1:-1,u.push(U.x,U.y,U.z),d.push(Q/g),d.push(1-q/b),F+=1}}for(let q=0;q<b;q++)for(let tt=0;tt<g;tt++){let Q=l+tt+W*q,Rt=l+tt+W*(q+1),H=l+(tt+1)+W*(q+1),rt=l+(tt+1)+W*q;c.push(Q,Rt,rt),c.push(Rt,H,rt),K+=6}o.addGroup(f,K,N),f+=K,l+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gi=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,u=c+1,d=t/o,l=e/c,f=[],p=[],v=[],x=[];for(let m=0;m<u;m++){let M=m*l-a;for(let E=0;E<h;E++){let T=E*d-r;p.push(T,-M,0),v.push(0,0,1),x.push(E/o),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){let E=M+h*m,T=M+h*(m+1),w=M+1+h*(m+1),S=M+1+h*m;f.push(E,T,S),f.push(T,w,S)}this.setIndex(f),this.setAttribute("position",new ye(p,3)),this.setAttribute("normal",new ye(v,3)),this.setAttribute("uv",new ye(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(yh(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=is(i[e]);for(let s in n)t[s]=n[s]}return t}function yh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function of(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ac(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var cu={clone:is,merge:tn},lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=of(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pa=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var La=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Da=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ms(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends Ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rl:r=t,o=2*e-n;break;case Cl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rl:a=t,c=2*n-e;break;case Cl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=this._offsetPrev,d=this._offsetNext,l=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,x=v*p,m=-l*x+2*l*v-l*p,M=(1+l)*x+(-1.5-2*l)*v+(-.5+l)*p+1,E=(-1-f)*x+(1.5+f)*v+.5*p,T=f*x-f*v;for(let w=0;w!==o;++w)r[w]=m*a[u+w]+M*a[h+w]+E*a[c+w]+T*a[d+w];return r}},Ua=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=(n-e)/(s-e),d=1-u;for(let l=0;l!==o;++l)r[l]=a[h+l]*d+a[c+l]*u;return r}},Fa=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oa=class extends Ni{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(s-e),v=1-p;for(let x=0;x!==o;++x)r[x]=a[h+x]*v+a[c+x]*p;return r}let l=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[h+p],x=a[c+p],m=f*l+p*2,M=d[m],E=d[m+1],T=t*l+p*2,w=u[T],S=u[T+1],g=uf(n,e,M,w,s);r[p]=hu(g,v,E,S,x)}return r}};function hu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function hf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function uf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=hu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=hf(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ha(t.settings)&&(n.settings={inTangents:Ms(t.settings.inTangents,Array),outTangents:Ms(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qs:e=this.InterpolantFactoryMethodDiscrete;break;case wa:e=this.InterpolantFactoryMethodLinear;break;case pa:e=this.InterpolantFactoryMethodSmooth;break;case Al:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return pa;case this.InterpolantFactoryMethodBezier:return Al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ha(this.settings)&&(Mh(this.settings.inTangents,t),Mh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ha(this.settings)&&(Sh(this.settings.inTangents,t),Sh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Nt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Nt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Td(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){Nt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)c=!0;else{let d=o*n,l=d-n,f=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[l+p]||v!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,l=a*n;for(let f=0;f!==n;++f)e[l+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Sh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=wa;var Ui=class extends pn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Qs;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="color";var za=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="number";var ka=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)ti.slerpFlat(r,0,a,h-o,a,h,c);return r}},ur=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}};ur.prototype.ValueTypeName="quaternion";ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends pn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Qs;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="vector";var Ga=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,l=h.length;d<l;d+=2){let f=h[d],p=h[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uu=new Ga,Ha=class{constructor(t){this.manager=t!==void 0?t:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=new G,da=new ti,Jn=new G,xi=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ua,da,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ua,da,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,Jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ai=new G,bh=new Yt,wh=new Yt,$e=class extends xi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=As*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return As*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,bh,wh),e.subVectors(wh,bh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Cs=class extends xi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var mn=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ss=-90,bs=1,Oi=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(Ss,bs,t,e);s.layers=this.layers,this.add(s);let r=new $e(Ss,bs,t,e);r.layers=this.layers,this.add(r);let a=new $e(Ss,bs,t,e);a.layers=this.layers,this.add(a);let o=new $e(Ss,bs,t,e);o.layers=this.layers,this.add(o);let c=new $e(Ss,bs,t,e);c.layers=this.layers,this.add(c);let h=new $e(Ss,bs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,u]=this.children,d=t.getRenderTarget(),l=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,l,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Wa=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var oc="\\[\\]\\.:\\/",df=new RegExp("["+oc+"]","g"),lc="[^"+oc+"]",ff="[^"+oc.replace("\\.","")+"]",pf=/((?:WC+[\/:])*)/.source.replace("WC",lc),mf=/(WCOD+)?/.source.replace("WCOD",ff),gf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),vf=new RegExp("^"+pf+mf+gf+xf+"$"),_f=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],Pl=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(df,"")}static parseTrackName(t){let e=vf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_f.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(n)||fa.includes(e.objectIndex)||fa.includes(s)||fa.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Pl;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kx=new Float32Array(1);var Ll=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function cc(i,t,e,n){let s=yf(n);switch(e){case Kl:return i*t;case gr:return i*t/s.components*s.byteLength;case $a:return i*t/s.components*s.byteLength;case ni:return i*t*2/s.components*s.byteLength;case Ja:return i*t*2/s.components*s.byteLength;case jl:return i*t*3/s.components*s.byteLength;case Qe:return i*t*4/s.components*s.byteLength;case Ka:return i*t*4/s.components*s.byteLength;case xr:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _r:case yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case eo:return Math.max(i,16)*Math.max(t,8)/4;case ja:case to:return Math.max(i,8)*Math.max(t,8)/2;case no:case io:case ro:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case Mr:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bo:case wo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ao:case Eo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sr:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yf(i){switch(i){case gn:case Yl:return{byteLength:1,components:1};case Ds:case Zl:case Fe:return{byteLength:2,components:1};case Ya:case Za:return{byteLength:2,components:4};case xn:case qa:case je:return{byteLength:4,components:1};case $l:case Jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Du(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sf(i){let t=new WeakMap;function e(c,h){let u=c.array,d=c.usage,l=u.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,u,d),c.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:l}}function n(c,h,u){let d=h.array,l=h.updateRanges;if(i.bindBuffer(u,c),l.length===0)i.bufferSubData(u,0,d);else{l.sort(s);let f=0;for(let p=1;p<l.length;p++){let v=l[f],x=l[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,l[f]=x)}l.length=f+1;for(let p=0,v=l.length;p<v;p++){let x=l[p];i.bufferSubData(u,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,h),u.version=c.version}}return{get:r,remove:a,update:o}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wf=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cf=`#ifdef USE_AOMAP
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
#endif`,If=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pf=`#ifdef USE_BATCHING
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
#endif`,Lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ff=`#ifdef USE_IRIDESCENCE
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
#endif`,Of=`#ifdef USE_BUMPMAP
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qf=`#define PI 3.141592653589793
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
} // validated`,Yf=`vec3 transformedNormal = objectNormal;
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
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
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
}`,hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pp=`#ifdef USE_ANISOTROPY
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
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,yp=`uniform sampler2D dfgLUT;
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
}`,Mp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,om=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform float backgroundBlurriness;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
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
}`,Cm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Pm=`#define DISTANCE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,km=`#define MATCAP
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
}`,Vm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Hm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,$m=`#define TOON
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
}`,Jm=`uniform float size;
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
}`,Km=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,t0=`uniform float rotation;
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
}`,e0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:bf,alphahash_pars_fragment:wf,alphamap_fragment:Tf,alphamap_pars_fragment:Af,alphatest_fragment:Ef,alphatest_pars_fragment:Rf,aomap_fragment:Cf,aomap_pars_fragment:If,batching_pars_vertex:Pf,batching_vertex:Lf,begin_vertex:Df,beginnormal_vertex:Nf,bsdfs:Uf,iridescence_fragment:Ff,bumpmap_pars_fragment:Of,clipping_planes_fragment:Bf,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:kf,clipping_planes_vertex:Vf,color_fragment:Gf,color_pars_fragment:Hf,color_pars_vertex:Wf,color_vertex:Xf,common:qf,defaultnormal_vertex:Yf,displacementmap_pars_vertex:Zf,displacementmap_vertex:$f,emissivemap_fragment:Jf,emissivemap_pars_fragment:Kf,colorspace_fragment:jf,colorspace_pars_fragment:Qf,envmap_fragment:tp,envmap_common_pars_fragment:ep,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:sp,fog_vertex:rp,fog_pars_vertex:ap,fog_fragment:op,fog_pars_fragment:lp,gradientmap_pars_fragment:cp,lightmap_pars_fragment:hp,lights_lambert_fragment:up,lights_lambert_pars_fragment:dp,lights_pars_begin:fp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:xp,lights_phong_pars_fragment:vp,lights_physical_fragment:_p,lights_physical_pars_fragment:yp,lights_fragment_begin:Mp,lights_fragment_maps:Sp,lights_fragment_end:bp,lightprobes_pars_fragment:wp,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ap,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:Rp,map_fragment:Cp,map_pars_fragment:Ip,map_particle_fragment:Pp,map_particle_pars_fragment:Lp,metalnessmap_fragment:Dp,metalnessmap_pars_fragment:Np,morphinstance_vertex:Up,morphcolor_vertex:Fp,morphnormal_vertex:Op,morphtarget_pars_vertex:Bp,morphtarget_vertex:zp,normal_fragment_begin:kp,normal_fragment_maps:Vp,normal_pars_fragment:Gp,normal_pars_vertex:Hp,normal_vertex:Wp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:qp,clearcoat_normal_fragment_maps:Yp,clearcoat_pars_fragment:Zp,iridescence_pars_fragment:$p,opaque_fragment:Jp,packing:Kp,premultiplied_alpha_fragment:jp,project_vertex:Qp,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:am,shadowmask_pars_fragment:om,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:dm,specularmap_pars_fragment:fm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:xm,uv_pars_fragment:vm,uv_pars_vertex:_m,uv_vertex:ym,worldpos_vertex:Mm,background_vert:Sm,background_frag:bm,backgroundCube_vert:wm,backgroundCube_frag:Tm,cube_vert:Am,cube_frag:Em,depth_vert:Rm,depth_frag:Cm,distance_vert:Im,distance_frag:Pm,equirect_vert:Lm,equirect_frag:Dm,linedashed_vert:Nm,linedashed_frag:Um,meshbasic_vert:Fm,meshbasic_frag:Om,meshlambert_vert:Bm,meshlambert_frag:zm,meshmatcap_vert:km,meshmatcap_frag:Vm,meshnormal_vert:Gm,meshnormal_frag:Hm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:Ym,meshtoon_vert:Zm,meshtoon_frag:$m,points_vert:Jm,points_frag:Km,shadow_vert:jm,shadow_frag:Qm,sprite_vert:t0,sprite_frag:e0},ss=class extends Ie{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Ki});r.uniforms.tEquirect.value=e;let a=new ne(s,r),o=e.minFilter;return e.minFilter===ln&&(e.minFilter=ue),new Oi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Po=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Oi(1,10,null),this._boxMesh=new ne(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===vi||t.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=du(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lo(i,t,e){return new ss(i,{minFilter:ln,generateMipmaps:t,type:Fe,colorSpace:$i,depthBuffer:e})}function Fs(i,t,e){return new on({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Ve,blending:Ki,depthTest:!1,depthWrite:!1})}function du(i){return Fs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fu(i){return Fs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var n0=256,pu=256,i0=512,dc=class{constructor(t){this._cubeMapGenerator=new Po(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wr(6/r),16),n0),o=Math.min(2*a,pu),c=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Lo(a,!1,!1),n.texture.minFilter=ue);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=s0());let l=this._blurMaterial.uniforms;return l.envMap.value=d.texture,l.falloff.value=-.5/(u*u),l.level.value=Math.log2(d.width/o),l.sourceSize.value=o,l.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===vi||t.mapping===zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wr(s),pu),i0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function s0(){return Fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},si={basic:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:tn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:tn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:tn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:tn([_t.points,_t.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:tn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:tn([_t.common,_t.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:tn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:tn([_t.sprite,_t.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:tn([_t.common,_t.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:tn([_t.lights,_t.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};si.physical={uniforms:tn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Co={r:0,b:0,g:0},r0=new re,Nu=new Bt;Nu.set(-1,0,0,0,1,0,0,0,1);function a0(i,t,e,n,s,r){let a=new Vt(0),o=s===!0?0:1,c,h,u=null,d=0,l=null,f=new WeakMap,p=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let g=S.mapping;(g===vi||g===zi||g===pr||g===mr)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=x(w):S=t.get(S)}return S}function x(w){let S=w.background,g=f.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(w,g));let b=w.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==b){let N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new dc(i)),g.renderTarget=p.fromTexture(S,b,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function m(w){let S=!1,g=v(w);g===null?E(a,o):g&&g.isColor&&(E(g,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(w,S){let g=v(S);g&&g.isCubeTexture?(h===void 0&&(h=new ne(new Di(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:is(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,N,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(r0.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Nu),h.material.toneMapped=Qt.getTransfer(g.colorSpace)!==se,(u!==g||d!==g.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,u=g,d=g.version,l=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new ne(new gi(2,2),new on({name:"BackgroundMaterial",uniforms:is(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(g.colorSpace)!==se,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,l=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function E(w,S){w.getRGB(Co,ac(i)),e.buffers.color.setClear(Co.r,Co.g,Co.b,S,r)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,E(a,o)},render:m,addToRenderList:M,dispose:T}}function o0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,a=!1;function o(P,V,L,z,W){let $=!1,F=d(P,z,L,V);r!==F&&(r=F,h(r.object)),$=f(P,z,L,W),$&&p(P,z,L,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,T(P,V,L,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function h(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function d(P,V,L,z){let W=z.wireframe===!0,$=n[V.id];$===void 0&&($={},n[V.id]=$);let F=P.isInstancedMesh===!0?P.id:0,K=$[F];K===void 0&&(K={},$[F]=K);let U=K[L.id];U===void 0&&(U={},K[L.id]=U);let q=U[W];return q===void 0&&(q=l(c()),U[W]=q),q}function l(P){let V=[],L=[],z=[];for(let W=0;W<e;W++)V[W]=0,L[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:L,attributeDivisors:z,object:P,attributes:{},index:null}}function f(P,V,L,z){let W=r.attributes,$=V.attributes,F=0,K=L.getAttributes();for(let U in K)if(K[U].location>=0){let tt=W[U],Q=$[U];if(Q===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),tt===void 0||tt.attribute!==Q||Q&&tt.data!==Q.data)return!0;F++}return r.attributesNum!==F||r.index!==z}function p(P,V,L,z){let W={},$=V.attributes,F=0,K=L.getAttributes();for(let U in K)if(K[U].location>=0){let tt=$[U];tt===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor));let Q={};Q.attribute=tt,tt&&tt.data&&(Q.data=tt.data),W[U]=Q,F++}r.attributes=W,r.attributesNum=F,r.index=z}function v(){let P=r.newAttributes;for(let V=0,L=P.length;V<L;V++)P[V]=0}function x(P){m(P,0)}function m(P,V){let L=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;L[P]=1,z[P]===0&&(i.enableVertexAttribArray(P),z[P]=1),W[P]!==V&&(i.vertexAttribDivisor(P,V),W[P]=V)}function M(){let P=r.newAttributes,V=r.enabledAttributes;for(let L=0,z=V.length;L<z;L++)V[L]!==P[L]&&(i.disableVertexAttribArray(L),V[L]=0)}function E(P,V,L,z,W,$,F){F===!0?i.vertexAttribIPointer(P,V,L,W,$):i.vertexAttribPointer(P,V,L,z,W,$)}function T(P,V,L,z){v();let W=z.attributes,$=L.getAttributes(),F=V.defaultAttributeValues;for(let K in $){let U=$[K];if(U.location>=0){let q=W[K];if(q===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){let tt=q.normalized,Q=q.itemSize,Rt=t.get(q);if(Rt===void 0)continue;let H=Rt.buffer,rt=Rt.type,ht=Rt.bytesPerElement,St=rt===i.INT||rt===i.UNSIGNED_INT||q.gpuType===qa;if(q.isInterleavedBufferAttribute){let lt=q.data,Pt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,ae=q.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Tt=0;Tt<U.locationSize;Tt++)m(U.location+Tt,lt.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Tt=0;Tt<U.locationSize;Tt++)x(U.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Tt=0;Tt<U.locationSize;Tt++)E(U.location+Tt,Q/U.locationSize,rt,tt,Pt*ht,(ae+Q/U.locationSize*Tt)*ht,St)}else{if(q.isInstancedBufferAttribute){for(let lt=0;lt<U.locationSize;lt++)m(U.location+lt,q.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let lt=0;lt<U.locationSize;lt++)x(U.location+lt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let lt=0;lt<U.locationSize;lt++)E(U.location+lt,Q/U.locationSize,rt,tt,Q*ht,Q/U.locationSize*lt*ht,St)}}else if(F!==void 0){let tt=F[K];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(U.location,tt);break;case 3:i.vertexAttrib3fv(U.location,tt);break;case 4:i.vertexAttrib4fv(U.location,tt);break;default:i.vertexAttrib1fv(U.location,tt)}}}}M()}function w(){N();for(let P in n){let V=n[P];for(let L in V){let z=V[L];for(let W in z){let $=z[W];for(let F in $)u($[F].object),delete $[F];delete z[W]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let V=n[P.id];for(let L in V){let z=V[L];for(let W in z){let $=z[W];for(let F in $)u($[F].object),delete $[F];delete z[W]}}delete n[P.id]}function g(P){for(let V in n){let L=n[V];for(let z in L){let W=L[z];if(W[P.id]===void 0)continue;let $=W[P.id];for(let F in $)u($[F].object),delete $[F];delete W[P.id]}}}function b(P){for(let V in n){let L=n[V],z=P.isInstancedMesh===!0?P.id:0,W=L[z];if(W!==void 0){for(let $ in W){let F=W[$];for(let K in F)u(F[K].object),delete F[K];delete W[$]}delete L[z],Object.keys(L).length===0&&delete n[V]}}}function N(){C(),a=!0,r!==s&&(r=s,h(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:x,disableUnusedAttributes:M}}function l0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let l=0;for(let f=0;f<u;f++)l+=h[f];e.update(l,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function c0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Qe&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===Fe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==gn&&g!==je&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=c(h);u!==h&&(Ut("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),l=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:l,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:T,maxSamples:w,samples:S}}function h0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Bn,o=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,l){let f=d.length!==0||l||n!==0||s;return s=l,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,l){e=u(d,l,0)},this.setState=function(d,l,f){let p=d.clippingPlanes,v=d.clipIntersection,x=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!x)r?u(null):h();else{let M=r?0:n,E=M*4,T=m.clippingState||null;c.value=T,T=u(p,l,E,f);for(let w=0;w!==E;++w)T[w]=e[w];m.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,l,f,p){let v=d!==null?d.length:0,x=null;if(v!==0){if(x=c.value,p!==!0||x===null){let m=f+v*4,M=l.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<m)&&(x=new Float32Array(m));for(let E=0,T=f;E!==v;++E,T+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(x,T),x[T+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}var mu=256,u0=3,d0=20,Uu=256,Fu=16,f0=3,p0=new G,m0=new Vt,Do=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Po(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=p0}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,l=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(m0));let x=new Oi(n,s,u);return x.position.copy(o),x.update(c,t),c.autoClear=d,c.autoClearColor=l,c.autoClearDepth=f,c.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mu,wr(t))}_fromTexture(t,e){t.mapping===vi||t.mapping===zi?this._setSize(t.image.length===0?mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Lo(t,!1,!1),n=Math.log2(t)-u0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g0(),this._integrationMaterial=x0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-f0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Uu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=v0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function g0(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uu}u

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
	`)}function x0(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fu}},`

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
	`)}function v0(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d0}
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
	`)}function _0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(l,f=!1){return l==null?null:f?a(l):r(l)}function r(l){if(l&&l.isTexture){let f=l.mapping;if(f===pr||f===mr)if(t.has(l)){let p=t.get(l).texture;return o(p,l.mapping)}else{let p=l.image;if(p&&p.height>0){let v=new ss(p.height);return v.fromEquirectangularTexture(i,l),t.set(l,v),l.addEventListener("dispose",h),o(v.texture,l.mapping)}else return null}}return l}function a(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let f=l.mapping,p=f===pr||f===mr,v=f===vi||f===zi;if(p||v){let x=e.get(l),m=x!==void 0?x.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==m)return n===null&&(n=new Do(i)),x=p?n.fromEquirectangular(l,x):n.fromCubemap(l,x),x.texture.pmremVersion=l.pmremVersion,e.set(l,x),x.texture;if(x!==void 0)return x.texture;{let M=l.image;return p&&M&&M.height>0||v&&M&&c(M)?(n===null&&(n=new Do(i)),x=p?n.fromEquirectangular(l):n.fromCubemap(l),x.texture.pmremVersion=l.pmremVersion,e.set(l,x),l.addEventListener("dispose",u),x.texture):null}}}return l}function o(l,f){return f===pr?l.mapping=vi:f===mr&&(l.mapping=zi),l}function c(l){let f=0,p=6;for(let v=0;v<p;v++)l[v]!==void 0&&f++;return f===p}function h(l){let f=l.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(l){let f=l.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function y0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Kn("WebGLRenderer: "+n+" extension not supported."),s}}}function M0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let x in v)t.update(v[x],i.ARRAY_BUFFER)}function d(p){let v=p.index,x=p.attributes.position,m=0;if(x===void 0)return;let M=v!==null?v.count:x.count-1,E=x.count>=65535?ar:rr,T=new E(Math.ceil(M/3)*6,1),w=T.array;if(v!==null){let g=v.array;m=v.version;for(let b=0,N=0;b<M;b+=3){let C=g[b+0],P=g[b+1],V=g[b+2];w[N++]=C,w[N++]=P,w[N++]=P,w[N++]=V,w[N++]=V,w[N++]=C}}else{m=x.version;for(let g=0,b=0;g<M;g+=3){let N=g+0,C=g+1,P=g+2;w[b++]=N,w[b++]=C,w[b++]=C,w[b++]=P,w[b++]=P,w[b++]=N}}T.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,T)}function l(p){let v=r.get(p);if(v){let x=p.index;x!==null&&v.version<x.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&c(v)}}return{get:h,update:u,getWireframeAttribute:l,dispose:f}}function S0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,l){i.drawElements(n,l,r,d*a),e.update(l,n,1)}function h(d,l,f){f!==0&&(i.drawElementsInstanced(n,l,r,d*a,f),e.update(l,n,f))}function u(d,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,d,0,f);let v=0;for(let x=0;x<f;x++)v+=l[x];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function b0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function w0(i,t,e){let n=new WeakMap,s=new le;function r(a,o,c){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,l=n.get(o);if(l===void 0||l.count!==d){let N=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",N)};l!==void 0&&l.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let T=o.attributes.position.count*E,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let S=new Float32Array(T*w*4*d),g=new Ri(S,T,w,d);g.type=je,g.needsUpdate=!0;let b=E*4;for(let C=0;C<d;C++){let P=x[C],V=m[C],L=M[C],z=T*w*4*C;for(let W=0;W<P.count;W++){let $=W*b;f===!0&&(s.fromBufferAttribute(P,W),S[z+$+0]=s.x,S[z+$+1]=s.y,S[z+$+2]=s.z,S[z+$+3]=0),p===!0&&(s.fromBufferAttribute(V,W),S[z+$+4]=s.x,S[z+$+5]=s.y,S[z+$+6]=s.z,S[z+$+7]=0),v===!0&&(s.fromBufferAttribute(L,W),S[z+$+8]=s.x,S[z+$+9]=s.y,S[z+$+10]=s.z,S[z+$+11]=L.itemSize===4?s.w:1)}}l={count:d,texture:g,size:new Yt(T,w)},n.set(o,l),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",l.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function T0(i,t,e,n,s){let r=new WeakMap;function a(h){let u=s.render.frame,d=h.geometry,l=t.get(h,d);if(r.get(l)!==u&&(t.update(l),r.set(l,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==u&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return l}function o(){r=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var A0={[Bl]:"LINEAR_TONE_MAPPING",[zl]:"REINHARD_TONE_MAPPING",[kl]:"CINEON_TONE_MAPPING",[Vl]:"ACES_FILMIC_TONE_MAPPING",[Hl]:"AGX_TONE_MAPPING",[Wl]:"NEUTRAL_TONE_MAPPING",[Gl]:"CUSTOM_TONE_MAPPING"};function E0(i,t,e,n,s,r){let a=new Ie(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,u=new He;u.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ye([0,2,0,0,2,0],2));let d=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new ne(u,d),f=new Cs(-1,1,1,-1,0,1),p=null,v=null,x=!1,m,M=null,E=[],T=!1,w=performance.now();this.setSize=function(S,g){a.setSize(S,g),o!==null&&o.setSize(S,g),c!==null&&c.setSize(S,g);for(let b=0;b<E.length;b++){let N=E[b];N.setSize&&N.setSize(S,g)}},this.setEffects=function(S){E=S,T=E.length>0&&E[0].isRenderPass===!0;let g=a.width,b=a.height;E.length>0&&o===null&&(o=new Ie(g,b,{type:Fe,depthBuffer:!1,stencilBuffer:!1}),c=new Ie(g,b,{type:Fe,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&E.some(C=>C.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&h===null&&(h=new Vn(g,b),r===!0&&(h.format=ei,h.type=es)),a.dispose(),a.depthTexture=N?h:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let C=0;C<E.length;C++){let P=E[C];P.setSize&&P.setSize(g,b),N&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(h)}},this.begin=function(S,g){if(x||S.toneMapping===Rn&&E.length===0)return!1;if(M=g,g!==null){let b=g.width,N=g.height;(a.width!==b||a.height!==N)&&this.setSize(b,N)}return T===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Rn,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=m,x=!0;let g=performance.now(),b=(g-w)/1e3;w=g;let N=a,C=o;for(let P=0;P<E.length;P++){let V=E[P];V.enabled!==!1&&(V.render(S,C,N,b),V.needsSwap!==!1&&(N=C,C=C===o?c:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,d.defines={},Qt.getTransfer(p)===se&&(d.defines.SRGB_TRANSFER="");let P=A0[v];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(M),S.render(l,f),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),u.dispose(),d.dispose()}}var Ou=new Ke,Bu=new Vn(1,1),zu=new cr(1),ku=new Ri,Vu=new Ea,Gu=new lr,gu=[],xu=[],vu=new Float32Array(16),_u=new Float32Array(9),yu=new Float32Array(4);function Os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gu[s];if(r===void 0&&(r=new Float32Array(s),gu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Uo(i,t){let e=xu[t];e===void 0&&(e=new Int32Array(t),xu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function R0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function L0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;yu.set(n),i.uniformMatrix2fv(this.addr,!1,yu),Be(e,n)}}function D0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;_u.set(n),i.uniformMatrix3fv(this.addr,!1,_u),Be(e,n)}}function N0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;vu.set(n),i.uniformMatrix4fv(this.addr,!1,vu),Be(e,n)}}function U0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function z0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Fo(i){return i.version===0&&(i.compareFunction=ec,i.needsUpdate=!0),i}function H0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fo(Bu):r=Ou,e.setTexture2D(t||r,s)}function W0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vu,s)}function X0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fo(zu):r=Gu,e.setTextureCube(t||r,s)}function q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ku,s)}function Y0(i){switch(i){case 5126:return R0;case 35664:return C0;case 35665:return I0;case 35666:return P0;case 35674:return L0;case 35675:return D0;case 35676:return N0;case 5124:case 35670:return U0;case 35667:case 35671:return F0;case 35668:case 35672:return O0;case 35669:case 35673:return B0;case 5125:return z0;case 36294:return k0;case 36295:return V0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}function Z0(i,t){i.uniform1fv(this.addr,t)}function $0(i,t){let e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function J0(i,t){let e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function K0(i,t){let e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function j0(i,t){let e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Q0(i,t){let e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tg(i,t){let e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function eg(i,t){i.uniform1iv(this.addr,t)}function ng(i,t){i.uniform2iv(this.addr,t)}function ig(i,t){i.uniform3iv(this.addr,t)}function sg(i,t){i.uniform4iv(this.addr,t)}function rg(i,t){i.uniform1uiv(this.addr,t)}function ag(i,t){i.uniform2uiv(this.addr,t)}function og(i,t){i.uniform3uiv(this.addr,t)}function lg(i,t){i.uniform4uiv(this.addr,t)}function cg(i,t,e){let n=this.cache,s=t.length,r=Uo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fo(Bu):a=Ou;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function hg(i,t,e){let n=this.cache,s=t.length,r=Uo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vu,r[a])}function ug(i,t,e){let n=this.cache,s=t.length,r=Uo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fo(zu):a=Gu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function dg(i,t,e){let n=this.cache,s=t.length,r=Uo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ku,r[a])}function fg(i){switch(i){case 5126:return Z0;case 35664:return $0;case 35665:return J0;case 35666:return K0;case 35674:return j0;case 35675:return Q0;case 35676:return tg;case 5124:case 35670:return eg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return ag;case 36295:return og;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}var fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y0(e.type)}},pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fg(e.type)}},mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},hc=/(\w+)(\])?(\[|\.)?/g;function Mu(i,t){i.seq.push(t),i.map[t.id]=t}function pg(i,t,e){let n=i.name,s=n.length;for(hc.lastIndex=0;;){let r=hc.exec(n),a=hc.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Mu(e,h===void 0?new fc(o,i,t):new pc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new mc(o),Mu(e,d)),e=d}}}var Us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);pg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Su(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var mg=37297,gg=0;function xg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bu=new Bt;function vg(i){Qt._getMatrix(bu,Qt.workingColorSpace,i);let t=`mat3( ${bu.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case tr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+xg(i.getShaderSource(t),o)}else return r}function _g(i,t){let e=vg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yg={[Bl]:"Linear",[zl]:"Reinhard",[kl]:"Cineon",[Vl]:"ACESFilmic",[Hl]:"AgX",[Wl]:"Neutral",[Gl]:"Custom"};function Mg(i,t){let e=yg[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Io=new G;function Sg(){Qt.getLuminanceCoefficients(Io);let i=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function wg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ar(i){return i!==""}function Tu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Au(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(Ag,Eg)}function Eg(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gc(e)}var Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eu(i){return i.replace(Rg,Cg)}function Cg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ru(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ig={[dr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function Pg(i){return Ig[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lg={[zi]:"ENVMAP_MODE_REFRACTION"};function Dg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ng={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[Wh]:"ENVMAP_BLENDING_MIX",[Xh]:"ENVMAP_BLENDING_ADD"};function Ug(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ng[i.combine]||"ENVMAP_BLENDING_NONE"}function Fg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Pg(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Dg(e),d=Ug(e),l=bg(e),f=wg(r),p=s.createProgram(),v,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ar).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ar).join(`
`),x.length>0&&(x+=`
`)):(v=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),x=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Rn?Mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,_g("linearToOutputTexel",e.outputColorSpace),Sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),a=gc(a),a=Tu(a,e),a=Au(a,e),o=gc(o),o=Tu(o,e),o=Au(o,e),a=Eu(a),o=Eu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",e.glslVersion===ns?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ns?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=m+v+a,E=m+x+o,T=Su(s,s.VERTEX_SHADER,M),w=Su(s,s.FRAGMENT_SHADER,E);s.attachShader(p,T),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",V=s.getShaderInfoLog(T)||"",L=s.getShaderInfoLog(w)||"",z=P.trim(),W=V.trim(),$=L.trim(),F=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,w);else{let U=wu(s,T,"vertex"),q=wu(s,w,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+U+`
`+q)}else z!==""?Ut("WebGLProgram: Program Info Log:",z):(W===""||$==="")&&(K=!1);K&&(C.diagnostics={runnable:F,programLog:z,vertexShader:{log:W,prefix:v},fragmentShader:{log:$,prefix:x}})}s.deleteShader(T),s.deleteShader(w),g=new Us(s,p),b=Tg(s,p)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,mg)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=w,this}var Og=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vc(t),e.set(t,n)),n}},vc=class{constructor(t){this.id=Og++,this.code=t,this.usedTimes=0}};function Bg(i){return i===ni||i===Mr||i===Sr}function zg(i,t,e,n,s,r){let a=new ir,o=new xc,c=new Set,h=[],u=new Map,d=n.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function p(g,b,N,C,P,V){let L=C.fog,z=P.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=t.get(g.envMap||W,$),K=l[g.type],U=n.precision;g.precision!==null&&(U=n.getMaxPrecision(g.precision),U!==g.precision&&Ut("WebGLProgram.getParameters:",g.precision,"not supported, using",U,"instead."));let q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,tt=q!==void 0?q.length:0,Q=0;z.morphAttributes.position!==void 0&&(Q=1),z.morphAttributes.normal!==void 0&&(Q=2),z.morphAttributes.color!==void 0&&(Q=3);let Rt,H,rt,ht;if(K){let vt=si[K];Rt=vt.vertexShader,H=vt.fragmentShader}else{Rt=g.vertexShader,H=g.fragmentShader;let vt=o.getVertexShaderStage(g),Xt=o.getFragmentShaderStage(g);o.update(g,vt,Xt),rt=vt.id,ht=Xt.id}let St=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Pt=P.isInstancedMesh===!0,ae=P.isBatchedMesh===!0,Tt=!!g.map,Wt=!!g.matcap,te=!!F,Ot=te&&F.isPMREMTexture===!0,xe=!!g.aoMap,pe=!!g.lightMap,We=!!g.bumpMap&&g.wireframe===!1,oe=!!g.normalMap,Pn=!!g.displacementMap,Ge=!!g.emissiveMap,un=!!g.metalnessMap,Mn=!!g.roughnessMap,Sn=g.anisotropy>0,D=g.clearcoat>0,bn=g.diffuseRoughness>0,ve=g.dispersion>0,_e=g.retroreflectivity>0,ut=g.iridescence>0,Ne=g.sheen>0,Lt=g.transmission>0,zt=Sn&&!!g.anisotropyMap,A=D&&!!g.clearcoatMap,_=D&&!!g.clearcoatNormalMap,O=D&&!!g.clearcoatRoughnessMap,nt=bn&&!!g.diffuseRoughnessMap,j=ut&&!!g.iridescenceMap,ot=ut&&!!g.iridescenceThicknessMap,dt=Ne&&!!g.sheenColorMap,Z=Ne&&!!g.sheenRoughnessMap,J=!!g.specularMap,ct=!!g.specularColorMap,Mt=!!g.specularIntensityMap,R=Lt&&!!g.transmissionMap,Y=Lt&&!!g.thicknessMap,it=!!g.gradientMap,at=!!g.alphaMap,mt=g.alphaTest>0,xt=!!g.alphaHash,Dt=!!g.extensions,st=Rn;g.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(st=i.toneMapping);let kt=Ot?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Et={shaderID:K,shaderType:g.type,shaderName:g.name,vertexShader:Rt,fragmentShader:H,defines:g.defines,customVertexShaderID:rt,customFragmentShaderID:ht,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:U,batching:ae,batchingColor:ae&&P._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&P.instanceColor!==null,instancingMorph:Pt&&P.morphTexture!==null,outputColorSpace:St===null?i.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Tt,matcap:Wt,envMap:te,envMapMode:te&&F.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?kt.length-1:null,envMapSize:Ot?kt[0].width:null,aoMap:xe,lightMap:pe,bumpMap:We,normalMap:oe,displacementMap:Pn,emissiveMap:Ge,normalMapObjectSpace:oe&&g.normalMapType===Zh,normalMapTangentSpace:oe&&g.normalMapType===Ql,packedNormalMap:oe&&g.normalMapType===Ql&&Bg(g.normalMap.format),metalnessMap:un,roughnessMap:Mn,anisotropy:Sn,anisotropyMap:zt,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:_,clearcoatRoughnessMap:O,diffuseRoughness:bn,diffuseRoughnessMap:nt,dispersion:ve,retroreflection:_e,iridescence:ut,iridescenceMap:j,iridescenceThicknessMap:ot,sheen:Ne,sheenColorMap:dt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ct,specularIntensityMap:Mt,transmission:Lt,transmissionMap:R,thicknessMap:Y,gradientMap:it,opaque:g.transparent===!1&&g.blending===Ps&&g.alphaToCoverage===!1,alphaMap:at,alphaTest:mt,alphaHash:xt,combine:g.combine,mapUv:Tt&&f(g.map.channel),aoMapUv:xe&&f(g.aoMap.channel),lightMapUv:pe&&f(g.lightMap.channel),bumpMapUv:We&&f(g.bumpMap.channel),normalMapUv:oe&&f(g.normalMap.channel),displacementMapUv:Pn&&f(g.displacementMap.channel),emissiveMapUv:Ge&&f(g.emissiveMap.channel),metalnessMapUv:un&&f(g.metalnessMap.channel),roughnessMapUv:Mn&&f(g.roughnessMap.channel),anisotropyMapUv:zt&&f(g.anisotropyMap.channel),clearcoatMapUv:A&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(g.sheenRoughnessMap.channel),specularMapUv:J&&f(g.specularMap.channel),specularColorMapUv:ct&&f(g.specularColorMap.channel),specularIntensityMapUv:Mt&&f(g.specularIntensityMap.channel),transmissionMapUv:R&&f(g.transmissionMap.channel),thicknessMapUv:Y&&f(g.thicknessMap.channel),alphaMapUv:at&&f(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(oe||Sn),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(Tt||at),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&oe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:lt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:Q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Tt&&g.map.isVideoTexture===!0&&Qt.getTransfer(g.map.colorSpace)===se,decodeVideoTextureEmissive:Ge&&g.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(g.emissiveMap.colorSpace)===se,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Pe,flipSided:g.side===Ve,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Dt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&g.extensions.multiDraw===!0||ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function v(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let N in g.defines)b.push(N),b.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(x(b,g),m(b,g)),b.push(g.customProgramCacheKey),b.join()}function x(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function m(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let b=l[g.type],N;if(b){let C=si[b];N=cu.clone(C.uniforms)}else N=g.uniforms;return N}function E(g,b){let N=u.get(b);return N!==void 0?++N.usedTimes:(N=new Fg(i,b,g,s),h.push(N),u.set(b,N)),N}function T(g){if(--g.usedTimes===0){let b=h.indexOf(g);h[b]=h[h.length-1],h.pop(),u.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:M,acquireProgram:E,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:S}}function kg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Iu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(l){let f=0;return l.isInstancedMesh&&(f+=2),l.isSkinnedMesh&&(f+=1),f}function o(l,f,p,v,x,m){let M=i[t];return M===void 0?(M={id:l.id,object:l,geometry:f,material:p,materialVariant:a(l),groupOrder:v,renderOrder:l.renderOrder,z:x,group:m},i[t]=M):(M.id=l.id,M.object=l,M.geometry=f,M.material=p,M.materialVariant=a(l),M.groupOrder=v,M.renderOrder=l.renderOrder,M.z=x,M.group=m),t++,M}function c(l,f,p,v,x,m,M){M.reversedDepth===!0&&(x=-x);let E=o(l,f,p,v,x,m);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function h(l,f,p,v,x,m){let M=o(l,f,p,v,x,m);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function u(l,f){e.length>1&&e.sort(l||Vg),n.length>1&&n.sort(f||Cu),s.length>1&&s.sort(f||Cu)}function d(){for(let l=t,f=i.length;l<f;l++){let p=i[l];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:d,sort:u}}function Gg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Iu,i.set(n,[a])):s>=r.length?(a=new Iu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Vt};break;case"SpotLight":e={position:new G,direction:new G,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xg=0;function qg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yg(i){let t=new Hg,e=Wg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new re,a=new re;function o(h){let u=0,d=0,l=0,f=0,p=0,v=0,x=0,m=0,M=0,E=0,T=0,w=0,S=0,g=0,b=0,N=0;h.sort(qg);for(let P=0,V=h.length;P<V;P++){let L=h[P],z=L.color,W=L.intensity,$=L.distance,F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ni?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=z.r*W,d+=z.g*W,l+=z.b*W;else if(L.isSunLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let U=L.shadow,q=e.get(L);q.shadowIntensity=U.intensity,q.shadowBias=U.bias,q.shadowNormalBias=U.normalBias,q.shadowRadius=U.radius,q.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=F;let tt=U.getViewportCount();for(let Q=0;Q<tt;Q++)n.sunShadowMatrix[v+Q]=U.getMatrix(Q),n.sunShadowCascade[v+Q]=U._cascadeData[Q];v+=tt,p++}n.sun[f]=K,f++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let U=L.shadow,q=e.get(L);q.shadowIntensity=U.intensity,q.shadowBias=U.bias,q.shadowNormalBias=U.normalBias,q.shadowRadius=U.radius,q.shadowMapSize=U.mapSize,n.directionalShadow[x]=q,n.directionalShadowMap[x]=F,n.directionalShadowMatrix[x]=L.shadow.matrix,w++}n.directional[x]=K,x++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(z).multiplyScalar(W),K.distance=$,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[M]=K;let U=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,U.updateMatrices(L),L.castShadow&&N++),n.spotLightMatrix[M]=U.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=U.intensity,q.shadowBias=U.bias,q.shadowNormalBias=U.normalBias,q.shadowRadius=U.radius,q.shadowMapSize=U.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=F,g++}M++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(z).multiplyScalar(W),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=K,E++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let U=L.shadow,q=e.get(L);q.shadowIntensity=U.intensity,q.shadowBias=U.bias,q.shadowNormalBias=U.normalBias,q.shadowRadius=U.radius,q.shadowMapSize=U.mapSize,q.shadowCameraNear=U.camera.near,q.shadowCameraFar=U.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=K,m++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(W),K.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[T]=K,T++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=l;let C=n.hash;(C.sunLength!==f||C.directionalLength!==x||C.pointLength!==m||C.spotLength!==M||C.rectAreaLength!==E||C.hemiLength!==T||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==S||C.numSpotShadows!==g||C.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=x,n.spot.length=M,n.rectArea.length=E,n.point.length=m,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,C.sunLength=f,C.directionalLength=x,C.pointLength=m,C.spotLength=M,C.rectAreaLength=E,C.hemiLength=T,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=S,C.numSpotShadows=g,C.numSpotMaps=b,n.version=Xg++)}function c(h,u){let d=0,l=0,f=0,p=0,v=0,x=0,m=u.matrixWorldInverse;for(let M=0,E=h.length;M<E;M++){let T=h[M];if(T.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(m),d++}else if(T.isDirectionalLight){let w=n.directional[l];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),l++}else if(T.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Pu(i){let t=new Yg(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,l)=>d.priority-l.priority||d.id-l.id)}function h(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function Zg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Pu(i),t.set(s,[o])):r>=a.length?(o=new Pu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var $g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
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
}`,Kg=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],jg=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Lu=new re,Tr=new G,uc=new G;function Qg(i,t,e){let n=new mi,s=new Yt,r=new Yt,a=new le,o=new La,c=new Da,h={},u=e.maxTextureSize,d={[Bi]:Ve,[Ve]:Bi,[Pe]:Pe},l=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:$g,fragmentShader:Jg}),f=l.clone();f.defines.HORIZONTAL_PASS=1;let p=new He;p.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ne(p,l),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let m=this.type;this.render=function(S,g,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;this.type===Eh&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let N=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Ki),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let L=m!==this.type;L&&g.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=S.length;z<W;z++){let $=S[z],F=$.shadow;if(F===void 0){Ut("WebGLShadowMap:",$,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let K=F.getFrameExtents();s.multiply(K),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,F.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=U,F.map===null||L===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Is){if($.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Ie(s.x,s.y,{format:ni,type:Fe,minFilter:ue,magFilter:ue,generateMipmaps:!1}),F.map.texture.name=$.name+".shadowMap",F.map.depthTexture=new Vn(s.x,s.y,je),F.map.depthTexture.name=$.name+".shadowMapDepth",F.map.depthTexture.format=jn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=we,F.map.depthTexture.magFilter=we}else $.isPointLight?(F.map=new ss(s.x),F.map.depthTexture=new cr(s.x,xn)):(F.map=new Ie(s.x,s.y),F.map.depthTexture=new Vn(s.x,s.y,xn)),F.map.depthTexture.name=$.name+".shadowMap",F.map.depthTexture.format=jn,this.type===dr?(F.map.depthTexture.compareFunction=U?tc:br,F.map.depthTexture.minFilter=ue,F.map.depthTexture.magFilter=ue):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=we,F.map.depthTexture.magFilter=we);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();$.isPointLight!==!0&&F.updateMatrices($,b);let tt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let Q=0;Q<q;Q++){let Rt=F.getCamera(Q);if($.isPointLight){let H=F.camera,rt=F.matrix,ht=$.distance||H.far;ht!==H.far&&(H.far=ht,H.updateProjectionMatrix()),Tr.setFromMatrixPosition($.matrixWorld),H.position.copy(Tr),uc.copy(H.position),uc.add(Kg[Q]),H.up.copy(jg[Q]),H.lookAt(uc),H.updateMatrixWorld(),rt.makeTranslation(-Tr.x,-Tr.y,-Tr.z),Lu.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Lu,H.coordinateSystem,H.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(F.map),i.clear());let H=F.getViewport(Q);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),V.viewport(a)}n=F.getFrustum(Q),T(g,b,Rt,$,tt,this.type)}F.isPointLightShadow!==!0&&this.type===Is&&M(F,b),F.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(N,C,P)};function M(S,g){let b=t.update(v);l.defines.VSM_SAMPLES!==S.blurSamples&&(l.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,l.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ie(s.x,s.y,{format:ni,type:Fe}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),l.uniforms.shadow_pass.value=S.map.depthTexture,l.uniforms.resolution.value.set(S.map.width,S.map.height),l.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,b,l,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,b,f,v,null)}function E(S,g,b,N){let C=null,P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)C=P;else if(C=b.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let V=C.uuid,L=g.uuid,z=h[V];z===void 0&&(z={},h[V]=z);let W=z[L];W===void 0&&(W=C.clone(),z[L]=W,g.addEventListener("dispose",w)),C=W}if(C.visible=g.visible,C.wireframe=g.wireframe,N===Is?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:d[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let V=i.properties.get(C);V.light=b}return C}function T(S,g,b,N,C,P){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Is)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let z=t.update(S),W=S.material;if(Array.isArray(W)){let $=z.groups;for(let F=0,K=$.length;F<K;F++){let U=$[F],q=W[U.materialIndex];if(q&&q.visible){let tt=E(S,q,N,P);S.onBeforeShadow(i,S,g,b,z,tt,U),i.renderBufferDirect(b,null,z,tt,S,U),S.onAfterShadow(i,S,g,b,z,tt,U)}}}else if(W.visible){let $=E(S,W,N,P);S.onBeforeShadow(i,S,g,b,z,$,null),i.renderBufferDirect(b,null,z,$,S,null),S.onAfterShadow(i,S,g,b,z,$,null)}}let L=S.children;for(let z=0,W=L.length;z<W;z++)T(L[z],g,b,N,C,P)}function w(S){S.target.removeEventListener("dispose",w);for(let b in h){let N=h[b],C=S.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function tx(i,t){function e(){let R=!1,Y=new le,it=null,at=new le(0,0,0,0);return{setMask:function(mt){it!==mt&&!R&&(i.colorMask(mt,mt,mt,mt),it=mt)},setLocked:function(mt){R=mt},setClear:function(mt,xt,Dt,st,kt){kt===!0&&(mt*=st,xt*=st,Dt*=st),Y.set(mt,xt,Dt,st),at.equals(Y)===!1&&(i.clearColor(mt,xt,Dt,st),at.copy(Y))},reset:function(){R=!1,it=null,at.set(-1,0,0,0)}}}function n(){let R=!1,Y=!1,it=null,at=null,mt=null;return{setReversed:function(xt){if(Y!==xt){let Dt=t.get("EXT_clip_control");xt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Y=xt;let st=mt;mt=null,this.setClear(st)}},getReversed:function(){return Y},setTest:function(xt){xt?lt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(xt){it!==xt&&!R&&(i.depthMask(xt),it=xt)},setFunc:function(xt){if(Y&&(xt=ru[xt]),at!==xt){switch(xt){case ga:i.depthFunc(i.NEVER);break;case xa:i.depthFunc(i.ALWAYS);break;case va:i.depthFunc(i.LESS);break;case Ei:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case Ma:i.depthFunc(i.GREATER);break;case Sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=xt}},setLocked:function(xt){R=xt},setClear:function(xt){mt!==xt&&(mt=xt,Y&&(xt=1-xt),i.clearDepth(xt))},reset:function(){R=!1,it=null,at=null,mt=null,Y=!1}}}function s(){let R=!1,Y=null,it=null,at=null,mt=null,xt=null,Dt=null,st=null,kt=null;return{setTest:function(Et){R||(Et?lt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(Et){Y!==Et&&!R&&(i.stencilMask(Et),Y=Et)},setFunc:function(Et,vt,Xt){(it!==Et||at!==vt||mt!==Xt)&&(i.stencilFunc(Et,vt,Xt),it=Et,at=vt,mt=Xt)},setOp:function(Et,vt,Xt){(xt!==Et||Dt!==vt||st!==Xt)&&(i.stencilOp(Et,vt,Xt),xt=Et,Dt=vt,st=Xt)},setLocked:function(Et){R=Et},setClear:function(Et){kt!==Et&&(i.clearStencil(Et),kt=Et)},reset:function(){R=!1,Y=null,it=null,at=null,mt=null,xt=null,Dt=null,st=null,kt=null}}}let r=new e,a=new n,o=new s,c={},h=new WeakMap,u={},d={},l={},f=new WeakMap,p=[],v=null,x=!1,m=null,M=null,E=null,T=null,w=null,S=null,g=null,b=new Vt(0,0,0),N=0,C=!1,P=null,V=null,L=null,z=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,K=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=K>=1):U.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=K>=2);let q=null,tt={},Q=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),H=new le().fromArray(Q),rt=new le().fromArray(Rt);function ht(R,Y,it,at){let mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(R,xt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<it;Dt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(Y+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return xt}let St={};St[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Ei),oe(!1),Pn(Dl),lt(i.CULL_FACE),pe(Ki);function lt(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function Pt(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function ae(R,Y){return R===i.FRAMEBUFFER?l[i.DRAW_FRAMEBUFFER]===Y&&l[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),l[i.DRAW_FRAMEBUFFER]=Y,l[i.READ_FRAMEBUFFER]=Y,!0):l[R]===Y?!1:(i.bindFramebuffer(R,Y),l[R]=Y,!0)}function Tt(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),l[R]||null}function Wt(R,Y){let it=p,at=!1;if(R){it=f.get(Y),it===void 0&&(it=[],f.set(Y,it));let mt=R.textures;if(it.length!==mt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Dt=mt.length;xt<Dt;xt++)it[xt]=i.COLOR_ATTACHMENT0+xt;it.length=mt.length,at=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,at=!0);at&&i.drawBuffers(it)}function te(R){return v!==R?(i.useProgram(R),v=R,!0):!1}let Ot={[ts]:i.FUNC_ADD,[Rh]:i.FUNC_SUBTRACT,[Ch]:i.FUNC_REVERSE_SUBTRACT};Ot[Ih]=i.MIN,Ot[Ph]=i.MAX;let xe={[Lh]:i.ZERO,[fr]:i.ONE,[Dh]:i.SRC_COLOR,[Fl]:i.SRC_ALPHA,[zh]:i.SRC_ALPHA_SATURATE,[Oh]:i.DST_COLOR,[Uh]:i.DST_ALPHA,[Nh]:i.ONE_MINUS_SRC_COLOR,[Ls]:i.ONE_MINUS_SRC_ALPHA,[Bh]:i.ONE_MINUS_DST_COLOR,[Fh]:i.ONE_MINUS_DST_ALPHA,[kh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[Gh]:i.CONSTANT_ALPHA,[Hh]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(R,Y,it,at,mt,xt,Dt,st,kt,Et){if(R===Ki){x===!0&&(Pt(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),R!==Qi){if(R!==m||Et!==C){if((M!==ts||w!==ts)&&(i.blendEquation(i.FUNC_ADD),M=ts,w=ts),Et)switch(R){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFunc(i.ONE,i.ONE);break;case Nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Nt("WebGLState: Invalid blending: ",R);break}else switch(R){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nl:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",R);break}E=null,T=null,S=null,g=null,b.set(0,0,0),N=0,m=R,C=Et}return}mt=mt||Y,xt=xt||it,Dt=Dt||at,(Y!==M||mt!==w)&&(i.blendEquationSeparate(Ot[Y],Ot[mt]),M=Y,w=mt),(it!==E||at!==T||xt!==S||Dt!==g)&&(i.blendFuncSeparate(xe[it],xe[at],xe[xt],xe[Dt]),E=it,T=at,S=xt,g=Dt),(st.equals(b)===!1||kt!==N)&&(i.blendColor(st.r,st.g,st.b,kt),b.copy(st),N=kt),m=R,C=!1}function We(R,Y){R.side===Pe?Pt(i.CULL_FACE):lt(i.CULL_FACE);let it=R.side===Ve;Y&&(it=!it),oe(it),R.blending===Ps&&R.transparent===!1?pe(Ki):pe(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let at=R.stencilWrite;o.setTest(at),at&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),un(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(R){P!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),P=R)}function Pn(R){R!==Th?(lt(i.CULL_FACE),R!==V&&(R===Dl?i.cullFace(i.BACK):R===Ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),V=R}function Ge(R){R!==L&&(F&&i.lineWidth(R),L=R)}function un(R,Y,it){R?(lt(i.POLYGON_OFFSET_FILL),(z!==Y||W!==it)&&(z=Y,W=it,a.getReversed()&&(Y=-Y,it=-it),i.polygonOffset(Y,it))):Pt(i.POLYGON_OFFSET_FILL)}function Mn(R){R?lt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function Sn(R){R===void 0&&(R=i.TEXTURE0+$-1),q!==R&&(i.activeTexture(R),q=R)}function D(R,Y,it){it===void 0&&(q===null?it=i.TEXTURE0+$-1:it=q);let at=tt[it];at===void 0&&(at={type:void 0,texture:void 0},tt[it]=at),(at.type!==R||at.texture!==Y)&&(q!==it&&(i.activeTexture(it),q=it),i.bindTexture(R,Y||St[R]),at.type=R,at.texture=Y)}function bn(){let R=tt[q];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}function ut(){try{i.texSubImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}function A(){try{i.texStorage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}function _(){try{i.texStorage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}function O(){try{i.texImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}function nt(){try{i.texImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}function j(R){return d[R]!==void 0?d[R]:i.getParameter(R)}function ot(R,Y){d[R]!==Y&&(i.pixelStorei(R,Y),d[R]=Y)}function dt(R){H.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),H.copy(R))}function Z(R){rt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),rt.copy(R))}function J(R,Y){let it=h.get(Y);it===void 0&&(it=new WeakMap,h.set(Y,it));let at=it.get(R);at===void 0&&(at=i.getUniformBlockIndex(Y,R.name),i.uniformBlockBinding(Y,at,at),it.set(R,at))}function ct(R,Y,it){let mt=h.get(Y).get(R);c[mt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,it),c[mt]=it)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},q=null,tt={},l={},c={},f=new WeakMap,p=[],v=null,x=!1,m=null,M=null,E=null,T=null,w=null,S=null,g=null,b=new Vt(0,0,0),N=0,C=!1,P=null,V=null,L=null,z=null,W=null,H.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Pt,bindFramebuffer:ae,getBoundFramebuffer:Tt,drawBuffers:Wt,useProgram:te,setBlending:pe,setMaterial:We,setFlipSided:oe,setCullFace:Pn,setLineWidth:Ge,setPolygonOffset:un,setScissorTest:Mn,activeTexture:Sn,bindTexture:D,unbindTexture:bn,compressedTexImage2D:ve,compressedTexImage3D:_e,texImage2D:O,texImage3D:nt,pixelStorei:ot,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ct,texStorage2D:A,texStorage3D:_,texSubImage2D:ut,texSubImage3D:Ne,compressedTexSubImage2D:Lt,compressedTexSubImage3D:zt,scissor:dt,viewport:Z,reset:Mt}}function ex(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Yt,u=new WeakMap,d=new Set,l,f=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,_){return x?new OffscreenCanvas(A,_):nr("canvas")}function M(A,_,O){let nt=1,j=zt(A);if((j.width>O||j.height>O)&&(nt=O/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(nt*j.width),dt=Math.floor(nt*j.height);l===void 0&&(l=m(ot,dt));let Z=_?m(ot,dt):l;return Z.width=ot,Z.height=dt,Z.getContext("2d").drawImage(A,0,0,ot,dt),Ut("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ot+"x"+dt+")."),Z}else return"data"in A&&Ut("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function E(A){return A.type===je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,_,O,nt,j,ot=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let dt;nt&&(dt=t.get("EXT_texture_norm16"),dt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=_;if(_===i.RED&&(O===i.FLOAT&&(Z=i.R32F),O===i.HALF_FLOAT&&(Z=i.R16F),O===i.UNSIGNED_BYTE&&(Z=i.R8),O===i.UNSIGNED_SHORT&&dt&&(Z=dt.R16_EXT),O===i.SHORT&&dt&&(Z=dt.R16_SNORM_EXT)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.R8UI),O===i.UNSIGNED_SHORT&&(Z=i.R16UI),O===i.UNSIGNED_INT&&(Z=i.R32UI),O===i.BYTE&&(Z=i.R8I),O===i.SHORT&&(Z=i.R16I),O===i.INT&&(Z=i.R32I)),_===i.RG&&(O===i.FLOAT&&(Z=i.RG32F),O===i.HALF_FLOAT&&(Z=i.RG16F),O===i.UNSIGNED_BYTE&&(Z=i.RG8),O===i.UNSIGNED_SHORT&&dt&&(Z=dt.RG16_EXT),O===i.SHORT&&dt&&(Z=dt.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RG8UI),O===i.UNSIGNED_SHORT&&(Z=i.RG16UI),O===i.UNSIGNED_INT&&(Z=i.RG32UI),O===i.BYTE&&(Z=i.RG8I),O===i.SHORT&&(Z=i.RG16I),O===i.INT&&(Z=i.RG32I)),_===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),O===i.UNSIGNED_INT&&(Z=i.RGB32UI),O===i.BYTE&&(Z=i.RGB8I),O===i.SHORT&&(Z=i.RGB16I),O===i.INT&&(Z=i.RGB32I)),_===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),O===i.UNSIGNED_INT&&(Z=i.RGBA32UI),O===i.BYTE&&(Z=i.RGBA8I),O===i.SHORT&&(Z=i.RGBA16I),O===i.INT&&(Z=i.RGBA32I)),_===i.RGB&&(O===i.UNSIGNED_SHORT&&dt&&(Z=dt.RGB16_EXT),O===i.SHORT&&dt&&(Z=dt.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),_===i.RGBA){let J=ot?tr:Qt.getTransfer(j);O===i.FLOAT&&(Z=i.RGBA32F),O===i.HALF_FLOAT&&(Z=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Z=J===se?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&dt&&(Z=dt.RGBA16_EXT),O===i.SHORT&&dt&&(Z=dt.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function g(A,_){let O;return A?_===null||_===xn||_===es?O=i.DEPTH24_STENCIL8:_===je?O=i.DEPTH32F_STENCIL8:_===Ds&&(O=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===xn||_===es?O=i.DEPTH_COMPONENT24:_===je?O=i.DEPTH_COMPONENT32F:_===Ds&&(O=i.DEPTH_COMPONENT16),O}function b(A,_){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==we&&A.minFilter!==ue?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function N(A){let _=new WeakRef(A);n.get(A).__ref=_,p.add(_),v.register(A,_,_)}function C(A){let _=n.get(A).__ref;_!==void 0&&(p.delete(_),v.unregister(_))}function P(A){L(A.target)}function V(A){z(A.target)}function L(A){A.removeEventListener("dispose",P),C(A),$(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function z(A){A.removeEventListener("dispose",V),C(A),K(A)}function W(){for(let A of p){let _=A.deref();_!==void 0&&(_.isRenderTarget===!0?z(_):L(_))}p.clear(),d.clear()}function $(A){let _=n.get(A);if(_.__webglInit===void 0)return;let O=A.source,nt=f.get(O);if(nt){let j=nt[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&F(A),Object.keys(nt).length===0&&f.delete(O)}n.remove(A)}function F(A){let _=n.get(A);i.deleteTexture(_.__webglTexture);let O=A.source,nt=f.get(O);delete nt[_.__cacheKey],a.memory.textures--}function K(A){let _=n.get(A);_.__depthDisposeCallback&&_.__depthDisposeCallback();let O=A.depthTexture;if(O&&O.renderTarget===A&&L(O),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let ot=0;ot<_.__webglFramebuffer[j].length;ot++)i.deleteFramebuffer(_.__webglFramebuffer[j][ot]);else i.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)i.deleteFramebuffer(_.__webglFramebuffer[j]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let nt=A.textures;for(let j=0,ot=nt.length;j<ot;j++){let dt=n.get(nt[j]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(nt[j])}n.remove(A)}let U=0;function q(){U=0}function tt(){return U}function Q(A){U=A}function Rt(){let A=U;return A>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,A}function H(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.mipmapsAutoUpdate),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function rt(A,_){let O=n.get(A);if(A.isVideoTexture&&Ne(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let nt=A.image;if(nt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(O,A,_);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function ht(A,_){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){pe(O,A,_);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function St(A,_){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){pe(O,A,_);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function lt(A,_){let O=n.get(A);if(A.version>0&&O.__version!==A.version){We(O,A,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}let Pt={[pi]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},ae={[we]:i.NEAREST,[Xa]:i.NEAREST_MIPMAP_NEAREST,[ql]:i.NEAREST_MIPMAP_LINEAR,[ue]:i.LINEAR,[qh]:i.LINEAR_MIPMAP_NEAREST,[ln]:i.LINEAR_MIPMAP_LINEAR},Tt={[Jh]:i.NEVER,[ec]:i.ALWAYS,[Kh]:i.LESS,[br]:i.LEQUAL,[jh]:i.EQUAL,[tc]:i.GEQUAL,[Qh]:i.GREATER,[tu]:i.NOTEQUAL};function Wt(A,_){let O=_.magFilter,nt=_.minFilter;if(_.type===je&&_.format!==jn&&_.format!==ei&&t.has("OES_texture_float_linear")===!1&&((O!==we||nt!==we&&nt!==Xa)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=we,nt=nt!==we&&nt!==ue&&_.mipmaps.length>0?Xa:we),i.texParameteri(A,i.TEXTURE_WRAP_S,Pt[_.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Pt[_.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Pt[_.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ae[O]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ae[nt]),_.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Tt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===we||_.minFilter!==ql&&_.minFilter!==ln||_.type===je&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function te(A,_){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",P),N(_));let nt=_.source,j=f.get(nt);j===void 0&&(j={},f.set(nt,j));let ot=H(_);if(ot!==A.__cacheKey){j[ot]===void 0&&(j[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),j[ot].usedTimes++;let dt=j[A.__cacheKey];dt!==void 0&&(j[A.__cacheKey].usedTimes--,dt.usedTimes===0&&F(_)),A.__cacheKey=ot,A.__webglTexture=j[ot].texture}return O}function Ot(A,_,O){return Math.floor(Math.floor(A/O)/_)}function xe(A,_,O,nt){let ot=A.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,O,nt,_.data);else{ot.sort((Mt,R)=>Mt.start-R.start);let dt=0;for(let Mt=1;Mt<ot.length;Mt++){let R=ot[dt],Y=ot[Mt],it=R.start+R.count,at=Ot(Y.start,_.width,4),mt=Ot(R.start,_.width,4);Y.start<=it+1&&at===mt&&Ot(Y.start+Y.count-1,_.width,4)===at?R.count=Math.max(R.count,Y.start+Y.count-R.start):(++dt,ot[dt]=Y)}ot.length=dt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Mt=0,R=ot.length;Mt<R;Mt++){let Y=ot[Mt],it=Math.floor(Y.start/4),at=Math.ceil(Y.count/4),mt=it%_.width,xt=Math.floor(it/_.width),Dt=at,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,mt,xt,Dt,st,O,nt,_.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function pe(A,_,O){let nt=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(nt=i.TEXTURE_3D);let j=te(A,_),ot=_.source;e.bindTexture(nt,A.__webglTexture,i.TEXTURE0+O);let dt=n.get(ot);if(ot.version!==dt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let st=Qt.getPrimaries(Qt.workingColorSpace),kt=_.colorSpace===_i?null:Qt.getPrimaries(_.colorSpace),Et=_.colorSpace===_i||st===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let J=M(_.image,!1,s.maxTextureSize);J=Lt(_,J);let ct=r.convert(_.format,_.colorSpace),Mt=r.convert(_.type),R=S(_.internalFormat,ct,Mt,_.normalized,_.colorSpace,_.isVideoTexture);Wt(nt,_);let Y,it=_.mipmaps,at=_.isVideoTexture!==!0,mt=dt.__version===void 0||j===!0,xt=ot.dataReady,Dt=b(_,J);if(_.isDepthTexture)R=g(_.format===ei,_.type),mt&&(at?e.texStorage2D(i.TEXTURE_2D,1,R,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,R,J.width,J.height,0,ct,Mt,null));else if(_.isDataTexture)if(it.length>0){at&&mt&&e.texStorage2D(i.TEXTURE_2D,Dt,R,it[0].width,it[0].height);for(let st=0,kt=it.length;st<kt;st++)Y=it[st],at?xt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ct,Mt,Y.data):e.texImage2D(i.TEXTURE_2D,st,R,Y.width,Y.height,0,ct,Mt,Y.data);_.generateMipmaps=!1}else at?(mt&&e.texStorage2D(i.TEXTURE_2D,Dt,R,J.width,J.height),xt&&xe(_,J,ct,Mt)):e.texImage2D(i.TEXTURE_2D,0,R,J.width,J.height,0,ct,Mt,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){at&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,R,it[0].width,it[0].height,J.depth);for(let st=0,kt=it.length;st<kt;st++)if(Y=it[st],_.format!==Qe)if(ct!==null)if(at){if(xt)if(_.layerUpdates.size>0){let Et=cc(Y.width,Y.height,_.format,_.type);for(let vt of _.layerUpdates){let Xt=Y.data.subarray(vt*Et/Y.data.BYTES_PER_ELEMENT,(vt+1)*Et/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,vt,Y.width,Y.height,1,ct,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ct,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,R,Y.width,Y.height,J.depth,0,Y.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ct,Mt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,R,Y.width,Y.height,J.depth,0,ct,Mt,Y.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{at&&mt&&e.texStorage2D(i.TEXTURE_2D,Dt,R,it[0].width,it[0].height);for(let st=0,kt=it.length;st<kt;st++)Y=it[st],_.format!==Qe?ct!==null?at?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ct,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,st,R,Y.width,Y.height,0,Y.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?xt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ct,Mt,Y.data):e.texImage2D(i.TEXTURE_2D,st,R,Y.width,Y.height,0,ct,Mt,Y.data)}else if(_.isDataArrayTexture)if(at){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,R,J.width,J.height,J.depth),xt)if(_.layerUpdates.size>0){let st=cc(J.width,J.height,_.format,_.type);for(let kt of _.layerUpdates){let Et=J.data.subarray(kt*st/J.data.BYTES_PER_ELEMENT,(kt+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,kt,J.width,J.height,1,ct,Mt,Et)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,Mt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,R,J.width,J.height,J.depth,0,ct,Mt,J.data);else if(_.isData3DTexture)at?(mt&&e.texStorage3D(i.TEXTURE_3D,Dt,R,J.width,J.height,J.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,Mt,J.data)):e.texImage3D(i.TEXTURE_3D,0,R,J.width,J.height,J.depth,0,ct,Mt,J.data);else if(_.isFramebufferTexture){if(mt)if(at)e.texStorage2D(i.TEXTURE_2D,Dt,R,J.width,J.height);else{let st=J.width,kt=J.height;for(let Et=0;Et<Dt;Et++)e.texImage2D(i.TEXTURE_2D,Et,R,st,kt,0,ct,Mt,null),st>>=1,kt>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==st){st.appendChild(J),d.add(_),st.onpaint=Xt=>{let Re=Xt.changedElements;for(let Ln of d)Re.includes(Ln.image)&&(Ln.needsUpdate=!0)},st.requestPaint();return}let kt;try{kt=st.getElementImageDefaultSize(J)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;st.requestPaint();return}let Et=Math.ceil(kt.width),vt=Math.ceil(kt.height);if(Et===0||vt===0)return;(mt||A.__width!==Et||A.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Et,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Et,A.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Et,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&mt){let st=zt(it[0]);e.texStorage2D(i.TEXTURE_2D,Dt,R,st.width,st.height)}for(let st=0,kt=it.length;st<kt;st++)Y=it[st],at?xt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ct,Mt,Y):e.texImage2D(i.TEXTURE_2D,st,R,ct,Mt,Y);_.generateMipmaps=!1}else if(at){if(mt){let st=zt(J);e.texStorage2D(i.TEXTURE_2D,Dt,R,st.width,st.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,Mt,J)}else e.texImage2D(i.TEXTURE_2D,0,R,ct,Mt,J);E(_)&&_.mipmapsAutoUpdate===!0&&T(nt),dt.__version=ot.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function We(A,_,O){if(_.image.length!==6)return;let nt=te(A,_),j=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);let ot=n.get(j);if(j.version!==ot.__version||nt===!0){e.activeTexture(i.TEXTURE0+O);let dt=Qt.getPrimaries(Qt.workingColorSpace),Z=_.colorSpace===_i?null:Qt.getPrimaries(_.colorSpace),J=_.colorSpace===_i||dt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ct=_.isCompressedTexture||_.image[0].isCompressedTexture,Mt=_.image[0]&&_.image[0].isDataTexture,R=[];for(let vt=0;vt<6;vt++)!ct&&!Mt?R[vt]=M(_.image[vt],!0,s.maxCubemapSize):R[vt]=Mt?_.image[vt].image:_.image[vt],R[vt]=Lt(_,R[vt]);let Y=R[0],it=r.convert(_.format,_.colorSpace),at=r.convert(_.type),mt=S(_.internalFormat,it,at,_.normalized,_.colorSpace),xt=_.isVideoTexture!==!0,Dt=ot.__version===void 0||nt===!0,st=j.dataReady,kt=b(_,Y);Wt(i.TEXTURE_CUBE_MAP,_);let Et;if(_.isDepthTexture){if(mt=g(_.format===ei,_.type),Dt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,Y.width,Y.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,Y.width,Y.height,0,it,at,null)}else if(ct){xt&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,mt,Y.width,Y.height);for(let vt=0;vt<6;vt++){Et=R[vt].mipmaps;for(let Xt=0;Xt<Et.length;Xt++){let Re=Et[Xt];_.format!==Qe?it!==null?xt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt,0,0,Re.width,Re.height,it,Re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt,mt,Re.width,Re.height,0,Re.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt,0,0,Re.width,Re.height,it,at,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt,mt,Re.width,Re.height,0,it,at,Re.data)}}}else{if(Et=_.mipmaps,xt&&Dt){Et.length>0&&kt++;let vt=zt(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,mt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Mt){xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,R[vt].width,R[vt].height,it,at,R[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,R[vt].width,R[vt].height,0,it,at,R[vt].data);for(let Xt=0;Xt<Et.length;Xt++){let Ln=Et[Xt].image[vt].image;xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt+1,0,0,Ln.width,Ln.height,it,at,Ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt+1,mt,Ln.width,Ln.height,0,it,at,Ln.data)}}else{xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,it,at,R[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,it,at,R[vt]);for(let Xt=0;Xt<Et.length;Xt++){let Re=Et[Xt];xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt+1,0,0,it,at,Re.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt+1,mt,it,at,Re.image[vt])}}}E(_)&&_.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ot.__version=j.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function oe(A,_,O,nt,j,ot){let dt=r.convert(O.format,O.colorSpace),Z=r.convert(O.type),J=S(O.internalFormat,dt,Z,O.normalized,O.colorSpace),ct=n.get(_),Mt=n.get(O);if(Mt.__renderTarget=_,!ct.__hasExternalTextures){let R=Math.max(1,_.width>>ot),Y=Math.max(1,_.height>>ot);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ot,J,R,Y,_.depth,0,dt,Z,null):e.texImage2D(j,ot,J,R,Y,0,dt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ut(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,j,Mt.__webglTexture,0,_e(_)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,j,Mt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pn(A,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),_.depthBuffer){let nt=_.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,ot=g(_.stencilBuffer,j),dt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(_),ot,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(_),ot,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ot,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,A)}else{let nt=_.textures;for(let j=0;j<nt.length;j++){let ot=nt[j],dt=r.convert(ot.format,ot.colorSpace),Z=r.convert(ot.type),J=S(ot.internalFormat,dt,Z,ot.normalized,ot.colorSpace);ut(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(_),J,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(_),J,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,J,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(A,_,O){let nt=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(_.depthTexture);j.__renderTarget=_;let ot=nt?_.depthTexture.image[0]:_.depthTexture.image;(!j.__webglTexture||ot.width!==_.width||ot.height!==_.height)&&(ot.width=_.width,ot.height=_.height,_.depthTexture.needsUpdate=!0),nt?lt(_.depthTexture,0):rt(_.depthTexture,0);let dt=j.__webglTexture,Z=_e(_),J=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ct=_.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===jn)ut(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,dt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,dt,0);else if(_.depthTexture.format===ei)ut(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,dt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(A){let _=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),nt){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=nt}if(A.depthTexture&&!_.__autoAllocateDepthBuffer)if(O)for(let nt=0;nt<6;nt++)Ge(_.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?Ge(_.__webglFramebuffer[0],A,0):Ge(_.__webglFramebuffer,A,0);else if(O){_.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[nt]),_.__webglDepthbuffer[nt]===void 0)_.__webglDepthbuffer[nt]=i.createRenderbuffer(),Pn(_.__webglDepthbuffer[nt],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=_.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ot)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Pn(_.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mn(A,_,O){let nt=n.get(A);_!==void 0&&oe(nt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&un(A)}function Sn(A){let _=A.texture,O=n.get(A),nt=n.get(_);A.addEventListener("dispose",V),N(A);let j=A.textures,ot=A.isWebGLCubeRenderTarget===!0,dt=j.length>1;if(dt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=_.version,a.memory.textures++),ot){O.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0){O.__webglFramebuffer[Z]=[];for(let J=0;J<_.mipmaps.length;J++)O.__webglFramebuffer[Z][J]=i.createFramebuffer()}else O.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(_.mipmaps.length>0){O.__webglFramebuffer=[];for(let Z=0;Z<_.mipmaps.length;Z++)O.__webglFramebuffer[Z]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(dt)for(let Z=0,J=j.length;Z<J;Z++){let ct=n.get(j[Z]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ut(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];O.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Z]);let ct=r.convert(J.format,J.colorSpace),Mt=r.convert(J.type),R=S(J.internalFormat,ct,Mt,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Y=_e(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,R,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,O.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Pn(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,_);for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)oe(O.__webglFramebuffer[Z][J],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else oe(O.__webglFramebuffer[Z],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(_)?T(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Z=0,J=j.length;Z<J;Z++){let ct=j[Z],Mt=n.get(ct),R=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(R=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(R,Mt.__webglTexture),Wt(R,ct),oe(O.__webglFramebuffer,A,ct,i.COLOR_ATTACHMENT0+Z,R,0),E(ct)&&T(R)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,nt.__webglTexture),Wt(Z,_),_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)oe(O.__webglFramebuffer[J],A,_,i.COLOR_ATTACHMENT0,Z,J);else oe(O.__webglFramebuffer,A,_,i.COLOR_ATTACHMENT0,Z,0);E(_)?T(Z):_.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&un(A)}function D(A){let _=A.textures;for(let O=0,nt=_.length;O<nt;O++){let j=_[O];if(E(j)&&j.mipmapsAutoUpdate===!0){let ot=w(A),dt=n.get(j).__webglTexture;e.bindTexture(ot,dt),T(ot),e.unbindTexture()}}}let bn=[];function ve(A){if(A.samples>0){if(ut(A)===!1){let _=A.textures,O=A.width,nt=A.height,j=i.COLOR_BUFFER_BIT,ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(A),Z=_.length>1;if(Z)for(let ct=0;ct<_.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ct=0;ct<_.length;ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let Mt=n.get(_[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,O,nt,0,0,O,nt,j,i.NEAREST),c===!0&&(bn.length=0,bn.push(i.COLOR_ATTACHMENT0+ct),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&bn.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ct=0;ct<_.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let Mt=n.get(_[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let _=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function _e(A){return Math.min(s.maxSamples,A.samples)}function ut(A){let _=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ne(A){let _=a.render.frame;u.get(A)!==_&&(u.set(A,_),A.update())}function Lt(A,_){let O=A.colorSpace,nt=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==$i&&O!==_i&&(Qt.getTransfer(O)===se?(nt!==Qe||j!==gn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",O)),_}function zt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=Rt,this.resetTextureUnits=q,this.getTextureUnits=tt,this.setTextureUnits=Q,this.setTexture2D=rt,this.setTexture2DArray=ht,this.setTexture3D=St,this.setTextureCube=lt,this.rebindTextures=Mn,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ut,this.dispose=W}function nx(i,t){function e(n,s=_i){let r,a=Qt.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yl)return i.BYTE;if(n===Zl)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===xn)return i.UNSIGNED_INT;if(n===je)return i.FLOAT;if(n===Fe)return i.HALF_FLOAT;if(n===Kl)return i.ALPHA;if(n===jl)return i.RGB;if(n===Qe)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===gr)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===ni)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===xr||n===vr||n===_r||n===yr)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Qa||n===to||n===eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===Mr||n===oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===no||n===io)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===so)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ro)return r.COMPRESSED_R11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Mr)return r.COMPRESSED_RG11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o||n===yo||n===Mo||n===So)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===co)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ho)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_o)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bo||n===wo||n===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bo)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===Eo||n===Sr||n===Ro)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`,_c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:ix,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yc=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,u=null,d=null,l=null,f=null,p=null,v=typeof XRWebGLBinding<"u",x=new _c,m={},M=e.getContextAttributes(),E=null,T=null,w=[],S=[],g=new Yt,b=null,N=null,C=new $e;C.viewport=new le;let P=new $e;P.viewport=new le;let V=[C,P],L=new Wa,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let rt=w[H];return rt===void 0&&(rt=new Rs,w[H]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(H){let rt=w[H];return rt===void 0&&(rt=new Rs,w[H]=rt),rt.getGripSpace()},this.getHand=function(H){let rt=w[H];return rt===void 0&&(rt=new Rs,w[H]=rt),rt.getHandSpace()};function $(H){let rt=S.indexOf(H.inputSource);if(rt===-1)return;let ht=w[rt];ht!==void 0&&(ht.update(H.inputSource,H.frame,h||a),ht.dispatchEvent({type:H.type,data:H.inputSource}))}function F(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",K);for(let H=0;H<w.length;H++){let rt=S[H];rt!==null&&(S[H]=null,w[H].disconnect(rt))}z=null,W=null,x.reset();for(let H in m)delete m[H];if(t.setRenderTarget(E),f=null,l=null,d=null,s=null,T=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),N!==null){let H=N.camera;H.fov=N.fov,H.zoom=N.zoom,H.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(H){h=H},this.getBaseLayer=function(){return l!==null?l:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",F),s.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,St=null,lt=null;M.depth&&(lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=M.stencil?ei:jn,St=M.stencil?es:xn);let Pt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=this.getBinding(),l=d.createProjectionLayer(Pt),s.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),T=new Ie(l.textureWidth,l.textureHeight,{format:Qe,type:gn,depthTexture:new Vn(l.textureWidth,l.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}else{let ht={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Ie(f.framebufferWidth,f.framebufferHeight,{format:Qe,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(H){for(let rt=0;rt<H.removed.length;rt++){let ht=H.removed[rt],St=S.indexOf(ht);St>=0&&(S[St]=null,w[St].disconnect(ht))}for(let rt=0;rt<H.added.length;rt++){let ht=H.added[rt],St=S.indexOf(ht);if(St===-1){for(let Pt=0;Pt<w.length;Pt++)if(Pt>=S.length){S.push(ht),St=Pt;break}else if(S[Pt]===null){S[Pt]=ht,St=Pt;break}if(St===-1)break}let lt=w[St];lt&&lt.connect(ht)}}function U(H,rt){rt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(rt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let rt=H.near,ht=H.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(ht=x.depthFar)),L.near=P.near=C.near=rt,L.far=P.far=C.far=ht,(z!==L.near||W!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,W=L.far),L.layers.mask=H.layers.mask|6,C.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let St=H.parent,lt=L.cameras;U(L,St);for(let Pt=0;Pt<lt.length;Pt++)U(lt[Pt],St);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&H.isPerspectiveCamera&&(N={camera:H,fov:H.fov,zoom:H.zoom}),q(H,L,St)};function q(H,rt,ht){ht===null?H.matrix.copy(rt.matrixWorld):(H.matrix.copy(ht.matrixWorld),H.matrix.invert(),H.matrix.multiply(rt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(rt.projectionMatrix),H.projectionMatrixInverse.copy(rt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=As*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(l===null&&f===null))return c},this.setFoveation=function(H){c=H,l!==null&&(l.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(H){return m[H]};let tt=null;function Q(H,rt){if(u=rt.getViewerPose(h||a),p=rt,u!==null){let ht=u.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let St=!1;ht.length!==L.cameras.length&&(L.cameras.length=0,St=!0);for(let Tt=0;Tt<ht.length;Tt++){let Wt=ht[Tt],te=null;if(f!==null)te=f.getViewport(Wt);else{let xe=d.getViewSubImage(l,Wt);te=xe.viewport,Tt===0&&(t.setRenderTargetTextures(T,xe.colorTexture,xe.depthStencilTexture),t.setRenderTarget(T))}let Ot=V[Tt];Ot===void 0&&(Ot=new $e,Ot.layers.enable(Tt),Ot.viewport=new le,V[Tt]=Ot),Ot.matrix.fromArray(Wt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Wt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(te.x,te.y,te.width,te.height),Tt===0&&(L.matrix.copy(Ot.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),St===!0&&L.cameras.push(Ot)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Tt=d.getDepthInformation(ht[0]);Tt&&Tt.isValid&&Tt.texture&&x.init(Tt,s.renderState)}if(lt&&lt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Tt=0;Tt<ht.length;Tt++){let Wt=ht[Tt].camera;if(Wt){let te=m[Wt];te||(te=new hr,m[Wt]=te);let Ot=d.getCameraImage(Wt);te.sourceTexture=Ot}}}}for(let ht=0;ht<w.length;ht++){let St=S[ht],lt=w[ht];St!==null&&lt!==void 0&&lt.update(St,rt,h||a)}tt&&tt(H,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),p=null}let Rt=new Du;Rt.setAnimationLoop(Q),this.setAnimationLoop=function(H){tt=H},this.dispose=function(){}}},rx=new re,Hu=new Bt;Hu.set(-1,0,0,0,1,0,0,0,1);function ax(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,ac(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,M,E,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),d(x,m)):m.isMeshPhongMaterial?(r(x,m),u(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),l(x,m),m.isMeshPhysicalMaterial&&f(x,m,T)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),v(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?c(x,m,M,E):m.isSpriteMaterial?h(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Ve&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Ve&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let M=t.get(m),E=M.envMap,T=M.envMapRotation;E&&(x.envMap.value=E,x.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Hu),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,M,E){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*M,x.scale.value=E*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function d(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function l(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function f(x,m,M){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ve&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function v(x,m){let M=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ox(i,t,e,n){let s={},r={};function a(M,E){let T=E.program;n.uniformBlockBinding(M,T,s[M.id])}function o(M,E){let T=s[M.id];T===void 0&&(p(M),T=c(M),s[M.id]=T,M.addEventListener("dispose",x));let w=E.program;n.updateUBOMapping(M,w);let S=t.render.frame;r[M.id]!==S&&(h(M),r[M.id]=S)}function c(M){let E=i.createBuffer(),T=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function h(M){let E=s[M.id],T=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,g=T.length;S<g;S++){let b=T[S];if(Array.isArray(b))for(let N=0,C=b.length;N<C;N++)u(b[N],S,N,w);else u(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,E,T,w){if(l(M,E,T,w)===!0){let S=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let N=0;N<g.length;N++){let C=g[N],P=v(C,!0);d(C,M.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function d(M,E,T){typeof M=="number"||typeof M=="boolean"?E[T]=M:M.isMatrix3?(E[T]=M.elements[0],E[T+1]=M.elements[1],E[T+2]=M.elements[2],E[T+3]=0,E[T+4]=M.elements[3],E[T+5]=M.elements[4],E[T+6]=M.elements[5],E[T+7]=0,E[T+8]=M.elements[6],E[T+9]=M.elements[7],E[T+10]=M.elements[8],E[T+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-T),T):M.toArray(E,T)}function l(M,E,T,w){let S=M.value,g=E+"_"+T;if(Array.isArray(S)){w[g]===void 0&&(w[g]=[]);let b=w[g],N=!1;for(let C=0;C<S.length;C++)f(S[C],b,C)===!0&&(N=!0);return N}return f(S,w,g)}function f(M,E,T){if(E[T]===void 0)return typeof M=="number"||typeof M=="boolean"?E[T]=M:ArrayBuffer.isView(M)?E[T]=M.slice():E[T]=M.clone(),!0;{let w=E[T];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return E[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function p(M){let E=M.uniforms,T=0,w=16;for(let g=0,b=E.length;g<b;g++){let N=Array.isArray(E[g])?E[g]:[E[g]];for(let C=0,P=N.length;C<P;C++){let V=N[C],L=Array.isArray(V.value)?V.value:[V.value],z=Array.isArray(E[g])||Array.isArray(V.value),W=T;for(let F=0,K=L.length;F<K;F++){let U=L[F],q=v(U,z),tt=T%w,Q=tt%q.boundary,Rt=tt+Q;T+=Q,Rt!==0&&w-Rt<q.storage&&(T+=w-Rt),F===0&&(W=T),T+=q.storage}let $=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new $((T-W)/Float32Array.BYTES_PER_ELEMENT),V.__offset=W}}let S=T%w;return S>0&&(T+=w-S),M.__size=T,M.__cache={},this}function v(M,E){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function x(M){let E=M.target;E.removeEventListener("dispose",x),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function cx(){return ii===null&&(ii=new Li(lx,16,16,ni,Fe),ii.name="DFG_LUT",ii.minFilter=ue,ii.magFilter=ue,ii.wrapS=Tn,ii.wrapT=Tn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var No=class{constructor(t={}){let{canvas:e=nu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:l=!1,outputBufferType:f=gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,x=new Set([Ka,Ja,$a]),m=new Set([gn,xn,Ds,es,Ya,Za]),M=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,g=[],b=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,V=null,L=null,z=null,W=null;this._outputColorSpace=sn;let $=0,F=0,K=null,U=-1,q=null,tt=new le,Q=new le,Rt=null,H=new Vt(0),rt=0,ht=e.width,St=e.height,lt=1,Pt=null,ae=null,Tt=new le(0,0,ht,St),Wt=new le(0,0,ht,St),te=!1,Ot=new mi,xe=new Ca,pe=!1,We=!1,oe=new re,Pn=new G,Ge=new le,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mn=!1;function Sn(){return K===null?lt:1}let D=n;function bn(y,I){return e.getContext(y,I)}let ve,_e,ut,Ne,Lt,zt,A,_,O,nt,j,ot,dt,Z,J,ct,Mt,R,Y,it,at,mt,xt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",vt,!1),D===null){let I="webgl2";if(D=bn(I,y),D===null)throw bn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(y){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Nt("WebGLRenderer: "+y.message),y}function Dt(){ve=new y0(D),ve.init(),at=new nx(D,ve),_e=new c0(D,ve,t,at),ut=new tx(D,ve),_e.reversedDepthBuffer&&l&&ut.buffers.depth.setReversed(!0),L=D.createFramebuffer(),z=D.createFramebuffer(),W=D.createFramebuffer(),Ne=new b0(D),Lt=new kg,zt=new ex(D,ve,ut,Lt,_e,at,Ne),A=new _0(C),_=new Sf(D),mt=new o0(D,_),O=new M0(D,_,Ne,mt),nt=new T0(D,O,_,mt,Ne),R=new w0(D,_e,zt),J=new h0(Lt),j=new zg(C,A,ve,_e,mt,J),ot=new ax(C,Lt),dt=new Gg,Z=new Zg(ve),Mt=new a0(C,A,ut,nt,p,c),ct=new Qg(C,nt,_e),xt=new ox(D,Ne,_e,ut),Y=new l0(D,ve,Ne),it=new S0(D,ve,Ne),Ne.programs=j.programs,C.capabilities=_e,C.extensions=ve,C.properties=Lt,C.renderLists=dt,C.shadowMap=ct,C.state=ut,C.info=Ne}v!==gn&&(N=new E0(v,e.width,e.height,o,s,r));let st=new yc(C,D);this.xr=st,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let y=ve.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ve.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(y){y===void 0||y===lt||(lt=y,this.setSize(ht,St,!1))},this.getSize=function(y){return y.set(ht,St)},this.setSize=function(y,I,X=!0){if(st.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=y,St=I,e.width=Math.floor(y*lt),e.height=Math.floor(I*lt),X===!0&&(e.style.width=y+"px",e.style.height=I+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(ht*lt,St*lt).floor()},this.setDrawingBufferSize=function(y,I,X){ht=y,St=I,lt=X,e.width=Math.floor(y*X),e.height=Math.floor(I*X),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(v===gn){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(tt)},this.getViewport=function(y){return y.copy(Tt)},this.setViewport=function(y,I,X,B){y.isVector4?Tt.set(y.x,y.y,y.z,y.w):Tt.set(y,I,X,B),ut.viewport(tt.copy(Tt).multiplyScalar(Sn()).round())},this.getScissor=function(y){return y.copy(Wt)},this.setScissor=function(y,I,X,B){y.isVector4?Wt.set(y.x,y.y,y.z,y.w):Wt.set(y,I,X,B),ut.scissor(Q.copy(Wt).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(y){ut.setScissorTest(te=y)},this.setOpaqueSort=function(y){Pt=y},this.setTransparentSort=function(y){ae=y},this.getClearColor=function(y){return y.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,X=!0){let B=0;if(y){let k=!1;if(K!==null){let ft=K.texture.format;k=x.has(ft)}if(k){let ft=K.texture.type,bt=m.has(ft),pt=Mt.getClearColor(),yt=Mt.getClearAlpha(),It=pt.r,Ft=pt.g,jt=pt.b;bt?(M[0]=It,M[1]=Ft,M[2]=jt,M[3]=yt,D.clearBufferuiv(D.COLOR,0,M)):(E[0]=It,E[1]=Ft,E[2]=jt,E[3]=yt,D.clearBufferiv(D.COLOR,0,E))}else B|=D.COLOR_BUFFER_BIT}I&&(B|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),V=y},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),N!==null&&N.dispose(),Mt.dispose(),dt.dispose(),Z.dispose(),zt.dispose(),Lt.dispose(),A.dispose(),nt.dispose(),O.dispose(),mt.dispose(),xt.dispose(),j.dispose(),st.dispose(),st.removeEventListener("sessionstart",Gc),st.removeEventListener("sessionend",Hc),Vi.stop()};function kt(y){y.preventDefault(),nc("WebGLRenderer: Context Lost."),P=!0}function Et(){nc("WebGLRenderer: Context Restored."),P=!1;let y=Ne.autoReset,I=ct.enabled,X=ct.autoUpdate,B=ct.needsUpdate,k=ct.type;Dt(),Ne.autoReset=y,ct.enabled=I,ct.autoUpdate=X,ct.needsUpdate=B,ct.type=k}function vt(y){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Xt(y){let I=y.target;I.removeEventListener("dispose",Xt),Re(I)}function Re(y){Ln(y),Lt.remove(y)}function Ln(y){let I=Lt.get(y).programs;I!==void 0&&(I.forEach(function(X){j.releaseProgram(X)}),(y.isShaderMaterial||y.isNodeMaterial)&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,X,B,k,ft){I===null&&(I=un);let bt=k.isMesh&&k.matrixWorld.determinantAffine()<0,pt=yd(y,I,X,B,k);ut.setMaterial(B,bt);let yt=X.index,It=1;if(B.wireframe===!0){if(yt=O.getWireframeAttribute(X),yt===void 0)return;It=2}let Ft=X.drawRange,jt=X.attributes.position,At=Ft.start*It,$t=(Ft.start+Ft.count)*It;ft!==null&&(At=Math.max(At,ft.start*It),$t=Math.min($t,(ft.start+ft.count)*It)),yt!==null?(At=Math.max(At,0),$t=Math.min($t,yt.count)):jt!=null&&(At=Math.max(At,0),$t=Math.min($t,jt.count));let Ae=$t-At;if(Ae<0||Ae===1/0)return;mt.setup(k,B,pt,X,yt);let he,ce=Y;if(yt!==null&&(he=_.get(yt),ce=it,ce.setIndex(he)),k.isMesh)B.wireframe===!0?(ut.setLineWidth(B.wireframeLinewidth*Sn()),ce.setMode(D.LINES)):ce.setMode(D.TRIANGLES);else if(k.isLine){let Xe=B.linewidth;Xe===void 0&&(Xe=1),ut.setLineWidth(Xe*Sn()),k.isLineSegments?ce.setMode(D.LINES):k.isLineLoop?ce.setMode(D.LINE_LOOP):ce.setMode(D.LINE_STRIP)}else k.isPoints?ce.setMode(D.POINTS):k.isSprite&&ce.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))ce.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Xe=k._multiDrawStarts,wt=k._multiDrawCounts,nn=k._multiDrawCount,ie=yt?_.get(yt).bytesPerElement:1,Gi=Lt.get(B).currentProgram.getUniforms();for(let qe=0;qe<nn;qe++)Gi.setValue(D,"_gl_DrawID",qe),ce.render(Xe[qe]/ie,wt[qe])}else if(k.isInstancedMesh)ce.renderInstances(At,Ae,k.count);else if(X.isInstancedBufferGeometry){let Xe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,wt=Math.min(X.instanceCount,Xe);ce.renderInstances(At,Ae,wt)}else ce.render(At,Ae)};function Vc(y,I,X,B){V!==null&&y.isNodeMaterial&&V.setObject(B,y),pe===!0&&J.setState(y,X,!1),y.transparent===!0&&y.side===Pe&&y.forceSinglePass===!1?(y.side=Ve,y.needsUpdate=!0,qs(y,I,B),y.side=Bi,y.needsUpdate=!0,qs(y,I,B),y.side=Pe):qs(y,I,B)}this.compile=function(y,I,X=null){X===null&&(X=y),V!==null&&V.renderStart(y,I,X),S=Z.get(X),S.init(I),b.push(S),X.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),y!==X&&y.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),We=this.localClippingEnabled,pe=J.init(this.clippingPlanes,We),pe===!0&&J.setGlobalState(this.clippingPlanes,I),V!==null&&ct.render(S.state.shadowsArray,X,I);let B=new Set;return y.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ft=k.material;if(ft)if(Array.isArray(ft))for(let bt=0;bt<ft.length;bt++){let pt=ft[bt];Vc(pt,X,I,k),B.add(pt)}else Vc(ft,X,I,k),B.add(ft)}),S=b.pop(),V!==null&&V.renderEnd(),B},this.compileAsync=function(y,I,X=null){let B=this.compile(y,I,X);return new Promise(k=>{function ft(){if(B.forEach(function(bt){let yt=Lt.get(bt).currentProgram;(yt===void 0||yt.isReady())&&B.delete(bt)}),B.size===0){k(y);return}setTimeout(ft,10)}ve.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let il=null;function vd(y){il&&il(y)}function Gc(){Vi.stop()}function Hc(){Vi.start()}let Vi=new Du;Vi.setAnimationLoop(vd),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(y){il=y,st.setAnimationLoop(y),y===null?Vi.stop():Vi.start()},st.addEventListener("sessionstart",Gc),st.addEventListener("sessionend",Hc),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;V!==null&&V.renderStart(y,I);let X=st.enabled===!0&&st.isPresenting===!0,B=N!==null&&(K===null||X)&&N.begin(C,K);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(I),I=st.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,I,K),S=Z.get(y,b.length),S.init(I),S.state.textureUnits=zt.getTextureUnits(),b.push(S),oe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?xe.setFromArrayCamera(I):Ot.setFromProjectionMatrix(oe,An,I.reversedDepth),We=this.localClippingEnabled,pe=J.init(this.clippingPlanes,We),w=dt.get(y,g.length),w.init(),g.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let bt=C.xr.getDepthSensingMesh();bt!==null&&sl(bt,I,-1/0,C.sortObjects)}sl(y,I,0,C.sortObjects),w.finish(),V!==null&&V.updateLights(S.state.lightsArray),C.sortObjects===!0&&w.sort(Pt,ae),Mn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Mn&&Mt.addToRenderList(w,y),this.info.autoReset===!0&&this.info.reset(),pe===!0&&J.beginShadows();let k=S.state.shadowsArray;if(ct.render(k,y,I),pe===!0&&J.endShadows(),(B&&N.hasRenderPass())===!1){let bt=w.opaque,pt=w.transmissive;if(S.setupLights(),I.isArrayCamera){let yt=I.cameras;if(pt.length>0)for(let It=0,Ft=yt.length;It<Ft;It++){let jt=yt[It];Xc(bt,pt,y,jt)}Mn&&Mt.render(y);for(let It=0,Ft=yt.length;It<Ft;It++){let jt=yt[It];Wc(w,y,jt,jt.viewport)}}else pt.length>0&&Xc(bt,pt,y,I),Mn&&Mt.render(y),Wc(w,y,I)}K!==null&&F===0&&(zt.updateMultisampleRenderTarget(K),zt.updateRenderTargetMipmap(K)),B&&N.end(C),y.isScene===!0&&y.onAfterRender(C,y,I),mt.resetDefaultState(),U=-1,q=null,b.pop(),b.length>0?(S=b[b.length-1],zt.setTextureUnits(S.state.textureUnits),pe===!0&&J.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,V!==null&&V.renderEnd()};function sl(y,I,X,B){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){let bt=I.isArrayCamera?xe:Ot;if(!y.frustumCulled||y.intersectsFrustum(bt)){B&&Ge.setFromMatrixPosition(y.matrixWorld).applyMatrix4(oe);let pt=nt.update(y),yt=y.material;yt.visible&&w.push(y,pt,yt,X,Ge.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){let bt=I.isArrayCamera?xe:Ot;if(!y.frustumCulled||y.intersectsFrustum(bt)){let pt=nt.update(y),yt=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ge.copy(y.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ge.copy(pt.boundingSphere.center)),Ge.applyMatrix4(y.matrixWorld).applyMatrix4(oe)),Array.isArray(yt)){let It=pt.groups;for(let Ft=0,jt=It.length;Ft<jt;Ft++){let At=It[Ft],$t=yt[At.materialIndex];$t&&$t.visible&&w.push(y,pt,$t,X,Ge.z,At,I)}}else yt.visible&&w.push(y,pt,yt,X,Ge.z,null,I)}}}let ft=y.children;for(let bt=0,pt=ft.length;bt<pt;bt++)sl(ft[bt],I,X,B)}function Wc(y,I,X,B){let{opaque:k,transmissive:ft,transparent:bt}=y;S.setupLightsView(X),pe===!0&&J.setGlobalState(C.clippingPlanes,X),B&&ut.viewport(tt.copy(B)),k.length>0&&zr(k,I,X),ft.length>0&&zr(ft,I,X),bt.length>0&&zr(bt,I,X),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Xc(y,I,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[B.id]===void 0){let At=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[B.id]=new Ie(1,1,{generateMipmaps:!0,type:At?Fe:gn,minFilter:ln,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let ft=S.state.transmissionRenderTarget[B.id],bt=B.viewport||tt;ft.setSize(bt.z*C.transmissionResolutionScale,bt.w*C.transmissionResolutionScale);let pt=C.getRenderTarget(),yt=C.getActiveCubeFace(),It=C.getActiveMipmapLevel();C.setRenderTarget(ft),C.getClearColor(H),rt=C.getClearAlpha(),rt<1&&C.setClearColor(16777215,.5),C.clear(),Mn&&Mt.render(X);let Ft=C.toneMapping;C.toneMapping=Rn;let jt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),S.setupLightsView(B),pe===!0&&J.setGlobalState(C.clippingPlanes,B),zr(y,X,B),zt.updateMultisampleRenderTarget(ft),zt.updateRenderTargetMipmap(ft),ve.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let $t=0,Ae=I.length;$t<Ae;$t++){let he=I[$t],{object:ce,geometry:Xe,material:wt,group:nn}=he;if(wt.side===Pe&&ce.layers.test(B.layers)){let ie=wt.side;wt.side=Ve,wt.needsUpdate=!0,qc(ce,X,B,Xe,wt,nn),wt.side=ie,wt.needsUpdate=!0,At=!0}}At===!0&&(zt.updateMultisampleRenderTarget(ft),zt.updateRenderTargetMipmap(ft))}C.setRenderTarget(pt,yt,It),C.setClearColor(H,rt),jt!==void 0&&(B.viewport=jt),C.toneMapping=Ft}function zr(y,I,X){let B=I.isScene===!0?I.overrideMaterial:null;for(let k=0,ft=y.length;k<ft;k++){let bt=y[k],{object:pt,geometry:yt,group:It}=bt,Ft=bt.material;Ft.allowOverride===!0&&B!==null&&(Ft=B),pt.layers.test(X.layers)&&qc(pt,I,X,yt,Ft,It)}}function qc(y,I,X,B,k,ft){V!==null&&k.isNodeMaterial&&V.setObject(y,k),y.onBeforeRender(C,I,X,B,k,ft),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),k.onBeforeRender(C,I,X,B,y,ft),k.transparent===!0&&k.side===Pe&&k.forceSinglePass===!1?(k.side=Ve,k.needsUpdate=!0,C.renderBufferDirect(X,I,B,k,y,ft),k.side=Bi,k.needsUpdate=!0,C.renderBufferDirect(X,I,B,k,y,ft),k.side=Pe):C.renderBufferDirect(X,I,B,k,y,ft),y.onAfterRender(C,I,X,B,k,ft)}function Yc(y){let I=0;for(let X of y)X.texture!==null&&I++;return I}function qs(y,I,X){I.isScene!==!0&&(I=un);let B=Lt.get(y),k=S.state.lights,ft=S.state.shadowsArray,bt=k.state.version,pt=j.getParameters(y,k.state,ft,I,X,S.state.lightProbeGridArray),yt=j.getProgramCacheKey(pt),It=B.programs;B.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let Ft=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;B.envMap=A.get(y.envMap||B.environment,Ft),B.envMapRotation=B.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,It===void 0&&(y.addEventListener("dispose",Xt),It=new Map,B.programs=It,B.programVariants=new Map);let jt=It.get(yt);if(jt!==void 0){if(B.currentProgram===jt&&B.lightsStateVersion===bt)return $c(y,pt),jt}else pt.uniforms=j.getUniforms(y),V!==null&&y.isNodeMaterial&&V.build(y,X,pt),y.onBeforeCompile(pt,C),jt=j.acquireProgram(pt,yt),It.set(yt,jt),B.uniforms=pt.uniforms;let At=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(At.clippingPlanes=J.uniform),$c(y,pt),B.needsLights=Sd(y),B.lightsStateVersion=bt,B.needsLights&&(At.ambientLightColor.value=k.state.ambient,At.sunLights.value=k.state.sun,At.sunLightShadows.value=k.state.sunShadow,At.directionalLights.value=k.state.directional,At.directionalLightShadows.value=k.state.directionalShadow,At.spotLights.value=k.state.spot,At.spotLightShadows.value=k.state.spotShadow,At.rectAreaLights.value=k.state.rectArea,At.ltc_1.value=k.state.rectAreaLTC1,At.ltc_2.value=k.state.rectAreaLTC2,At.pointLights.value=k.state.point,At.pointLightShadows.value=k.state.pointShadow,At.hemisphereLights.value=k.state.hemi,At.sunShadowMatrix.value=k.state.sunShadowMatrix,At.sunShadowCascade.value=k.state.sunShadowCascade,At.directionalShadowMatrix.value=k.state.directionalShadowMatrix,At.spotLightMatrix.value=k.state.spotLightMatrix,At.spotLightMap.value=k.state.spotLightMap,At.pointShadowMatrix.value=k.state.pointShadowMatrix),B.numLightProbeGrids=Yc(S.state.lightProbeGridArray),B.currentProgram=jt,B.uniformsList=null,jt}function _d(y,I,X,B,k){let ft=Lt.get(y),bt=ft.currentProgram.id+","+B+","+k,pt=ft.programVariants.get(bt);return pt===void 0?(pt=qs(y,I,X),ft.programVariants.set(bt,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=B,ft.toneMapping=k),pt}function Zc(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=Us.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function $c(y,I){let X=Lt.get(y);X.outputColorSpace=I.outputColorSpace,X.batching=I.batching,X.batchingColor=I.batchingColor,X.instancing=I.instancing,X.instancingColor=I.instancingColor,X.instancingMorph=I.instancingMorph,X.skinning=I.skinning,X.morphTargets=I.morphTargets,X.morphNormals=I.morphNormals,X.morphColors=I.morphColors,X.morphTargetsCount=I.morphTargetsCount,X.numClippingPlanes=I.numClippingPlanes,X.numIntersection=I.numClipIntersection,X.vertexAlphas=I.vertexAlphas,X.vertexTangents=I.vertexTangents,X.toneMapping=I.toneMapping}function yd(y,I,X,B,k){I.isScene!==!0&&(I=un),zt.resetTextureUnits();let ft=I.fog,bt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,pt=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Qt.workingColorSpace,yt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,It=A.get(B.envMap||bt,yt),Ft=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,jt=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),At=!!X.morphAttributes.position,$t=!!X.morphAttributes.normal,Ae=!!X.morphAttributes.color,he=Rn;B.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(he=C.toneMapping);let ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Xe=ce!==void 0?ce.length:0,wt=Lt.get(B),nn=S.state.lights;if(pe===!0&&(We===!0||y!==q)){let me=y===q&&B.id===U;J.setState(B,y,me)}let ie=!1,Gi=!1;B.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==nn.state.version||k.isBatchedMesh&&wt.batching===!1||!k.isBatchedMesh&&wt.batching===!0||k.isBatchedMesh&&wt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&wt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&wt.instancing===!1||!k.isInstancedMesh&&wt.instancing===!0||k.isSkinnedMesh&&wt.skinning===!1||!k.isSkinnedMesh&&wt.skinning===!0||k.isInstancedMesh&&wt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&wt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&wt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&wt.instancingMorph===!1&&k.morphTexture!==null||wt.envMap!==It||B.fog===!0&&wt.fog!==ft||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==Ft||wt.vertexTangents!==jt||wt.morphTargets!==At||wt.morphNormals!==$t||wt.morphColors!==Ae||wt.morphTargetsCount!==Xe||wt.numLightProbeGrids!==Yc(S.state.lightProbeGridArray)?ie=!0:(wt.outputColorSpace!==pt||wt.toneMapping!==he)&&(Gi=!0):(ie=!0,wt.__version=B.version);let qe=wt.currentProgram;(ie===!0||Gi===!0)&&(qe=Gi===!0?_d(B,I,k,pt,he):qs(B,I,k),V&&B.isNodeMaterial&&V.onUpdateProgram(B,qe,wt));let kr=!1,Si=!1,Hi=!1,ee=qe.getUniforms(),ke=wt.uniforms;if(ut.useProgram(qe.program)&&(kr=!0,Si=!0,Hi=!0),B.id!==U&&(U=B.id,Si=!0),kr||q!==y){ut.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ee.setValue(D,"projectionMatrix",y.projectionMatrix),ee.setValue(D,"viewMatrix",y.matrixWorldInverse);let Ue=ee.map.cameraPosition;Ue!==void 0&&Ue.setValue(D,Pn.setFromMatrixPosition(y.matrixWorld)),_e.logarithmicDepthBuffer&&ee.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ee.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),q!==y&&(q=y,Si=!0,Hi=!0)}if(wt.needsLights&&(nn.state.sunShadowMap.length>0&&ee.setValue(D,"sunShadowMap",nn.state.sunShadowMap,zt),nn.state.directionalShadowMap.length>0&&ee.setValue(D,"directionalShadowMap",nn.state.directionalShadowMap,zt),nn.state.spotShadowMap.length>0&&ee.setValue(D,"spotShadowMap",nn.state.spotShadowMap,zt),nn.state.pointShadowMap.length>0&&ee.setValue(D,"pointShadowMap",nn.state.pointShadowMap,zt)),k.isSkinnedMesh){ee.setOptional(D,k,"bindMatrix"),ee.setOptional(D,k,"bindMatrixInverse");let me=k.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),ee.setValue(D,"boneTexture",me.boneTexture,zt))}k.isBatchedMesh&&(ee.setOptional(D,k,"batchingTexture"),ee.setValue(D,"batchingTexture",k._matricesTexture,zt),ee.setOptional(D,k,"batchingIdTexture"),ee.setValue(D,"batchingIdTexture",k._indirectTexture,zt),ee.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&ee.setValue(D,"batchingColorTexture",k._colorsTexture,zt));let Dn=X.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&R.update(k,X,qe),(Si||wt.receiveShadow!==k.receiveShadow)&&(wt.receiveShadow=k.receiveShadow,ee.setValue(D,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(ke.envMapIntensity.value=I.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=cx()),Si){if(ee.setValue(D,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&Md(ke,Hi),ft&&B.fog===!0&&ot.refreshFogUniforms(ke,ft),ot.refreshMaterialUniforms(ke,B,lt,St,S.state.transmissionRenderTarget[y.id]),wt.needsLights&&wt.numLightProbeGrids>0){let me=T,Ue=0;for(let Zn of S.state.lightProbeGridArray)Zn.texture!==null&&(me.textures[Ue]=Zn.texture,me.min[Ue]=Zn.boundingBox.min,me.max[Ue]=Zn.boundingBox.max,me.resolution[Ue]=Zn.resolution,me.intensity[Ue]=Zn.intensity,Ue++);for(let Zn in me)me[Zn].length=Ue;ke.probesSH.value=me.textures,ke.probesMin.value=me.min,ke.probesMax.value=me.max,ke.probesResolution.value=me.resolution,ke.probesIntensity.value=me.intensity}Us.upload(D,Zc(wt),ke,zt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Us.upload(D,Zc(wt),ke,zt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ee.setValue(D,"center",k.center),ee.setValue(D,"modelViewMatrix",k.modelViewMatrix),ee.setValue(D,"normalMatrix",k.normalMatrix),ee.setValue(D,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){let me=B.uniformsGroups;for(let Ue=0,Zn=me.length;Ue<Zn;Ue++){let Kc=me[Ue];xt.update(Kc,qe),xt.bind(Kc,qe)}}return qe}function Md(y,I){y.ambientLightColor.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function Sd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(y,I,X){let B=Lt.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Lt.get(y.texture).__webglTexture=I,Lt.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:X,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let X=Lt.get(y);X.__webglFramebuffer=I,X.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,X=0){K=y,$=I,F=X;let B=null,k=!1,ft=!1;if(y){let pt=Lt.get(y);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(D.FRAMEBUFFER,pt.__webglFramebuffer),tt.copy(y.viewport),Q.copy(y.scissor),Rt=y.scissorTest,ut.viewport(tt),ut.scissor(Q),ut.setScissorTest(Rt),U=-1;return}else if(pt.__webglFramebuffer===void 0)zt.setupRenderTarget(y);else if(pt.__hasExternalTextures)zt.rebindTextures(y,Lt.get(y.texture).__webglTexture,Lt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ft=y.depthTexture;if(pt.__boundDepthTexture!==Ft){if(Ft!==null&&Lt.has(Ft)&&(y.width!==Ft.image.width||y.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(y)}}let yt=y.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ft=!0);let It=Lt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(It[I])?B=It[I][X]:B=It[I],k=!0):y.samples>0&&zt.useMultisampledRTT(y)===!1?B=Lt.get(y).__webglMultisampledFramebuffer:Array.isArray(It)?B=It[X]:B=It,tt.copy(y.viewport),Q.copy(y.scissor),Rt=y.scissorTest}else tt.copy(Tt).multiplyScalar(lt).round(),Q.copy(Wt).multiplyScalar(lt).round(),Rt=te;if(X!==0&&(B=L),ut.bindFramebuffer(D.FRAMEBUFFER,B)&&ut.drawBuffers(y,B),ut.viewport(tt),ut.scissor(Q),ut.setScissorTest(Rt),k){let pt=Lt.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,pt.__webglTexture,X)}else if(ft){let pt=I;for(let yt=0;yt<y.textures.length;yt++){let It=Lt.get(y.textures[yt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+yt,It.__webglTexture,X,pt)}}else if(y!==null&&X!==0){let pt=Lt.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pt.__webglTexture,X)}U=-1};function Jc(y){let I=Lt.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=_e.textureFormatReadable(y.format),I.__typeReadable=_e.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,X,B,k,ft,bt,pt=0){if(!(y&&y.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Lt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&bt!==void 0&&(yt=yt[bt]),Array.isArray(yt)&&(yt=yt[0]),yt){let It=ut.getBoundFramebuffer(D.READ_FRAMEBUFFER);ut.bindFramebuffer(D.READ_FRAMEBUFFER,yt);try{let Ft=y.textures[pt],jt=Ft.format,At=Ft.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+pt);let $t=Jc(Ft);if($t.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-B&&X>=0&&X<=y.height-k&&D.readPixels(I,X,B,k,at.convert(jt),at.convert(At),ft)}finally{ut.bindFramebuffer(D.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(y,I,X,B,k,ft,bt,pt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Lt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&bt!==void 0&&(yt=yt[bt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(I>=0&&I<=y.width-B&&X>=0&&X<=y.height-k){let It=ut.getBoundFramebuffer(D.READ_FRAMEBUFFER);ut.bindFramebuffer(D.READ_FRAMEBUFFER,yt);let Ft=y.textures[pt],jt=Ft.format,At=Ft.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+pt);let $t=Jc(Ft);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ae),D.bufferData(D.PIXEL_PACK_BUFFER,ft.byteLength,D.STREAM_READ),D.readPixels(I,X,B,k,at.convert(jt),at.convert(At),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(D.READ_FRAMEBUFFER,It);let he=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await su(D,he,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ae),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ft),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ae),D.deleteSync(he),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,X=0){let B=Math.pow(2,-X),k=Math.floor(y.image.width*B),ft=Math.floor(y.image.height*B),bt=I!==null?I.x:0,pt=I!==null?I.y:0;zt.setTexture2D(y,0),ut.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,bt,pt,k,ft),ut.unbindTexture()},this.copyTextureToTexture=function(y,I,X=null,B=null,k=0,ft=0){let bt,pt,yt,It,Ft,jt,At,$t,Ae,he=y.isCompressedTexture?y.mipmaps[ft]:y.image;if(X!==null)bt=X.max.x-X.min.x,pt=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,Ft=X.min.y,jt=X.isBox3?X.min.z:0;else{let ee=Math.pow(2,-k);bt=Math.floor(y.width*ee),pt=Math.floor(y.height*ee),y.isDataArrayTexture?yt=he.depth:y.isData3DTexture?yt=Math.floor(he.depth*ee):yt=1,It=0,Ft=0,jt=0}B!==null?(At=B.x,$t=B.y,Ae=B.z):(At=0,$t=0,Ae=0);let ce=at.convert(I.format),Xe=at.convert(I.type),wt;I.isData3DTexture?(zt.setTexture3D(I,0),wt=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(zt.setTexture2DArray(I,0),wt=D.TEXTURE_2D_ARRAY):(zt.setTexture2D(I,0),wt=D.TEXTURE_2D),ut.activeTexture(D.TEXTURE0),ut.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),ut.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ut.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);let nn=ut.getParameter(D.UNPACK_ROW_LENGTH),ie=ut.getParameter(D.UNPACK_IMAGE_HEIGHT),Gi=ut.getParameter(D.UNPACK_SKIP_PIXELS),qe=ut.getParameter(D.UNPACK_SKIP_ROWS),kr=ut.getParameter(D.UNPACK_SKIP_IMAGES);ut.pixelStorei(D.UNPACK_ROW_LENGTH,he.width),ut.pixelStorei(D.UNPACK_IMAGE_HEIGHT,he.height),ut.pixelStorei(D.UNPACK_SKIP_PIXELS,It),ut.pixelStorei(D.UNPACK_SKIP_ROWS,Ft),ut.pixelStorei(D.UNPACK_SKIP_IMAGES,jt);let Si=y.isDataArrayTexture||y.isData3DTexture,Hi=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let ee=Lt.get(y),ke=Lt.get(I),Dn=Lt.get(ee.__renderTarget),me=Lt.get(ke.__renderTarget);ut.bindFramebuffer(D.READ_FRAMEBUFFER,Dn.__webglFramebuffer),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ue=0;Ue<yt;Ue++)Si&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.get(y).__webglTexture,k,jt+Ue),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.get(I).__webglTexture,ft,Ae+Ue)),D.blitFramebuffer(It,Ft,It+bt,Ft+pt,At,$t,At+bt,$t+pt,D.DEPTH_BUFFER_BIT,D.NEAREST);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||y.isRenderTargetTexture||Lt.has(y)){let ee=Lt.get(y),ke=Lt.get(I);ut.bindFramebuffer(D.READ_FRAMEBUFFER,z),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,W);for(let Dn=0;Dn<yt;Dn++)Si?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ee.__webglTexture,k,jt+Dn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ee.__webglTexture,k),Hi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ke.__webglTexture,ft,Ae+Dn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ke.__webglTexture,ft),k!==0?D.blitFramebuffer(It,Ft,It+bt,Ft+pt,At,$t,At+bt,$t+pt,D.COLOR_BUFFER_BIT,D.NEAREST):Hi?D.copyTexSubImage3D(wt,ft,At,$t,Ae+Dn,It,Ft,bt,pt):D.copyTexSubImage2D(wt,ft,At,$t,It,Ft,bt,pt);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Hi?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(wt,ft,At,$t,Ae,bt,pt,yt,ce,Xe,he.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(wt,ft,At,$t,Ae,he.width,he.height,yt,ce,he.data):D.texSubImage3D(wt,ft,At,$t,Ae,bt,pt,yt,ce,Xe,he):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ft,At,$t,bt,pt,ce,Xe,he.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ft,At,$t,he.width,he.height,ce,he.data):D.texSubImage2D(D.TEXTURE_2D,ft,At,$t,bt,pt,ce,Xe,he);ut.pixelStorei(D.UNPACK_ROW_LENGTH,nn),ut.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ie),ut.pixelStorei(D.UNPACK_SKIP_PIXELS,Gi),ut.pixelStorei(D.UNPACK_SKIP_ROWS,qe),ut.pixelStorei(D.UNPACK_SKIP_IMAGES,kr),ft===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&D.generateMipmap(wt),ut.unbindTexture()},this.initRenderTarget=function(y){Lt.get(y).__webglFramebuffer===void 0&&zt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?zt.setTextureCube(y,0):y.isData3DTexture?zt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?zt.setTexture2DArray(y,0):zt.setTexture2D(y,0),ut.unbindTexture()},this.resetState=function(){$=0,F=0,K=null,ut.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Jt={uLC:{value:-999},uT:{value:0},uSun:{value:new G(.5,.5,.5)},uSunC:{value:new Vt(1,.9,.7)},uSkyU:{value:new Vt(.3,.5,.8)},uSkyH:{value:new Vt(.7,.75,.8)},uGnd:{value:new Vt(.12,.13,.11)},uFogC:{value:new Vt(.6,.68,.75)},uFogS:{value:new Vt(1,.8,.55)},uFogD:{value:1/5200},uSky:{value:null},uShM:{value:new re},uSh:{value:null},uShOn:{value:1},uShP:{value:1/2048},uFlow:{value:null},uTide:{value:0},uVor:{value:Array.from({length:8},()=>new le(0,0,1,0))},uWake:{value:null},uWakeA:{value:new le(0,0,1024,0)},uWave:{value:null},uChop:{value:1},uExp:{value:1}},de=`
precision highp float;precision highp int;precision highp sampler2DArray;precision highp sampler2DShadow;
uniform float uT;uniform vec3 uSun,uSunC,uSkyU,uSkyH,uGnd,uFogC,uFogS;uniform float uFogD;
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}
vec3 haze(vec3 c,vec3 w){vec3 d=w-cameraPosition;float L=length(d);d/=L;float hh=max(cameraPosition.y,0.);float k=190.;
 float od=uFogD*exp(-hh/k)*(abs(d.y)<1e-3?L:(1.-exp(-d.y*L/k))*k/d.y);float f=1.-exp(-max(od,0.)-uFogD*.12*L);
 float s=max(dot(d,uSun),0.);vec3 fc=uFogC+uFogS*(pow(s,6.)*.55+pow(s,40.)*.5);return mix(c,fc,clamp(f,0.,1.));}
vec3 amb(vec3 n){float u=n.y*.5+.5;return u<.5?mix(uGnd,uSkyH*.62,u*2.):mix(uSkyH*.62,uSkyU,u*2.-1.);}
`,rs=`
uniform mat4 uShM;uniform sampler2DShadow uSh;uniform float uShOn,uShP;
float shadow(vec3 w,vec3 n){if(uShOn<.5)return 1.;vec4 q=uShM*vec4(w+n*.12,1.);vec3 p=q.xyz*.5+.5;vec2 e=abs(p.xy-.5);float ed=max(e.x,e.y);if(ed>.495||p.z>1.)return 1.;
 float s=0.,r=uShP*1.3;p.z-=.0009;s+=texture(uSh,p+vec3(-r,-r*.4,0));s+=texture(uSh,p+vec3(r*.4,-r,0));s+=texture(uSh,p+vec3(r,r*.4,0));s+=texture(uSh,p+vec3(-r*.4,r,0));return mix(s*.25,1.,smoothstep(.42,.495,ed));}
`,Bs=`
uniform sampler2D uFlow;uniform float uTide;uniform vec4 uVor[8];
vec2 flowAt(vec2 p){vec2 v=texture(uFlow,p/10240.+.5+.5/257.).xy*uTide;
 for(int i=0;i<8;i++){vec4 w=uVor[i];if(abs(w.w)<.01)continue;vec2 d=p-w.xy;float r=length(d)/w.z;if(r>3.)continue;v+=vec2(-d.y,d.x)/w.z*w.w*exp(-r*r*.9)*1.6-d/w.z*abs(w.w)*.22*exp(-r*r*.7);}return v;}
`;function Le(i){return new on({glslVersion:ns,...i,uniforms:{...Jt,...i.uniforms||{}}})}var Wu=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i});function Xu(i){let t=document.createElement("canvas");t.width=i.width,t.height=i.height;let e=t.getContext("2d",{willReadFrequently:!0});return e.drawImage(i,0,0),e.getImageData(0,0,t.width,t.height)}function Er(i,t,e,n=4){let s=Xu(i),r=i.height/t,a=new Ri(new Uint8Array(s.data.buffer),t,t,r);return a.format=Qe,a.wrapS=a.wrapT=pi,a.minFilter=ln,a.magFilter=ue,a.generateMipmaps=!0,a.anisotropy=n,e&&(a.colorSpace=sn),a.needsUpdate=!0,a}function qu(i){let t=Xu(i).data,e=256,n=new Uint8Array(e*e*4*32),s=i.width;for(let a=0;a<32;a++){let o=(a>>3)*e,c=(a&7)*e;for(let h=0;h<e;h++){let u=((o+h)*s+c)*4;n.set(t.subarray(u,u+e*4),(a*e+h)*e*4)}}let r=new Ri(n,e,e,32);return r.format=Qe,r.wrapS=r.wrapT=pi,r.minFilter=ln,r.magFilter=ue,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}async function Yu(i){return new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}var Zu="out vec3 vD;void main(){vD=position;gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.)).xyww;}",hx=de+`in vec3 vD;out vec4 o;uniform float uCl;
void main(){vec3 d=normalize(vD);float y=max(d.y,0.),s=max(dot(d,uSun),0.),lo=1.-smoothstep(0.,.55,uSun.y);
 vec3 zen=mix(vec3(.12,.27,.60),vec3(.07,.14,.32),lo),hor=mix(vec3(.80,.92,1.04),vec3(1.0,.84,.68),lo*.75);
 vec3 c=mix(hor,zen,1.-exp(-y*3.4));vec2 hs=normalize(d.xz+1e-4),ss=normalize(uSun.xz+1e-4);float az=dot(hs,ss)*.5+.5;
 c+=uSunC*(.34*pow(s,5.)+.5*pow(s,36.)+1.6*pow(s,420.))*vec3(1.,.8,.55)*.42;c=mix(c,c*mix(vec3(.78,.86,1.),vec3(1.18,1.05,.9),az),exp(-y*4.)*(.4+.5*lo));
 if(d.y>.004){ // \uAD6C\uB984 \uB450 \uACB9
  vec2 p=d.xz/(d.y+.16);vec2 q=p*1.15+vec2(3.1,1.7);q+=vec2(fbm(q*1.3),fbm(q*1.3+9.))*.7;float n=fbm(q*1.05),n2=fbm(q*1.05+uSun.xz*.12);
  float cv=smoothstep(1.-uCl-.08,1.-uCl+.3,n+.12*fbm(q*5.));float lit=clamp((n-n2)*5.+.55,0.,1.);
  vec3 cc=mix(vec3(.36,.41,.5),vec3(1.12,1.04,.95)*(.75+.5*uSunC),lit*.8+.12)+uSunC*pow(s,9.)*(1.-cv*.6)*.9;cc=mix(cc,cc*vec3(1.08,.86,.68),lo*(.35+.5*az));
  c=mix(c,cc,cv*smoothstep(.0,.16,d.y)*.9);
  float ci=fbm(vec2(p.x*.5+p.y*.3,p.y*2.3-p.x*1.2)*1.5+20.);c=mix(c,vec3(1.,.96,.92)*(.85+.5*lit*.3),smoothstep(.46,.85,ci)*.42*(1.-cv)*smoothstep(.02,.25,d.y));}
 vec3 hz=uFogC+uFogS*(pow(s,6.)*.55+pow(s,40.)*.5);c=mix(hz,c,smoothstep(-.012,.15,d.y));o=vec4(c,1.);}`,ux=de+"in vec3 vD;out vec4 o;uniform samplerCube uSky;void main(){vec3 d=normalize(vD);vec3 c=textureLod(uSky,vec3(d.x,max(d.y,.0),d.z),0.).rgb;float s=dot(d,uSun);c+=uSunC*smoothstep(.99985,.99996,s)*26.*smoothstep(-.01,.02,d.y);o=vec4(c,1.);}",Oo=class{constructor(t,e){this.R=t;let n=new Di(2,2,2);this.m=Le({vertexShader:Zu,fragmentShader:hx,side:Ve,depthTest:!1,depthWrite:!1,uniforms:{uCl:{value:.46}}}),this.s=new En;let s=new ne(n,this.m);s.frustumCulled=!1,this.s.add(s),this.rt=new ss(e,{type:Fe,generateMipmaps:!0,minFilter:ln}),this.cc=new Oi(.1,10,this.rt),Jt.uSky.value=this.rt.texture,this.mesh=new ne(n,Le({vertexShader:Zu,fragmentShader:ux,side:Ve,depthWrite:!1,depthFunc:Ei})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.last=-9}set(t){if(Math.abs(t-this.last)<.045)return;this.last=t;let e=34.57*Math.PI/180,n=-12.4*Math.PI/180,s=(t-12.2)*15*Math.PI/180,r=Math.sin(e)*Math.sin(n)+Math.cos(e)*Math.cos(n)*Math.cos(s),a=Math.asin(r),o=Math.acos(Math.min(1,Math.max(-1,(Math.sin(n)-r*Math.sin(e))/(Math.cos(a)*Math.cos(e)))));s>0&&(o=2*Math.PI-o);let c=Math.max(.06,a*.82);Jt.uSun.value.set(Math.sin(o)*Math.cos(c),Math.sin(c),-Math.cos(o)*Math.cos(c)).normalize();let h=Math.min(1,Math.max(0,(c-.05)/.6)),u=rc.smoothstep(h,0,1);Jt.uSunC.value.setRGB(3.5,2.35+.75*u,1.3+1.35*u).multiplyScalar(.62+.38*u),Jt.uSkyU.value.setRGB(.34+.03*u,.45+.05*u,.62+.08*u),Jt.uSkyH.value.setRGB(.72-.04*u,.58+.05*u,.56+.12*u),Jt.uGnd.value.setRGB(.1,.105,.095),Jt.uFogC.value.setRGB(.8-.08*u,.8+.02*u,.82+.1*u),Jt.uFogS.value.setRGB(.75,.46,.24).multiplyScalar(1.1-.5*u),this.cc.update(this.R,this.s)}};var Gn=513,vn=5120,Me=257,$u=20480,Bo=class{constructor(t){let e=new Uint16Array(t.buffer,0,Gn*Gn),n=new Uint16Array(t.buffer,Gn*Gn*2,Me*Me),s=new Int16Array(t.buffer,(Gn*Gn+Me*Me)*2,Me*Me*2);this.h=Float32Array.from(e,o=>o*.02-60),this.fh=Float32Array.from(n,o=>o*.02-60),this.fl=Float32Array.from(s,o=>o/24e3),this.ex=new Float32Array(Me*Me);let r=new Float32Array(Me*Me);for(let o=0;o<Me*Me;o++)r[o]=Math.hypot(this.fl[o*2],this.fl[o*2+1]);for(let o=0;o<Me;o++)for(let c=0;c<Me;c++){let h=0;for(let u=-5;u<=5;u++)for(let d=-5;d<=5;d++){let l=Math.min(Me-1,Math.max(0,o+u))*Me+Math.min(Me-1,Math.max(0,c+d));h=Math.max(h,r[l]*(1-Math.hypot(u,d)/8))}this.ex[o*Me+c]=Math.min(1,h*3.2)}let a=new Li(this.fl,Me,Me,ni,je);a.minFilter=a.magFilter=ue,a.needsUpdate=!0,Jt.uFlow.value=this.flowTex=a}bil(t,e,n,s,r,a=1,o=0){let c=(e-1)/(2*n),h=(s+n)*c,u=(r+n)*c;h=Math.min(e-1.001,Math.max(0,h)),u=Math.min(e-1.001,Math.max(0,u));let d=h|0,l=u|0,f=h-d,p=u-l,v=(x,m)=>t[(x*e+m)*a+o];return(v(l,d)*(1-f)+v(l,d+1)*f)*(1-p)+(v(l+1,d)*(1-f)+v(l+1,d+1)*f)*p}raw(t,e){return Math.abs(t)<vn&&Math.abs(e)<vn?this.bil(this.h,Gn,vn,t,e):this.bil(this.fh,Me,$u,t,e)}cub(t,e){let n=(Gn-1)/(2*vn),s=Math.min(Gn-3,Math.max(1,(t+vn)*n)),r=Math.min(Gn-3,Math.max(1,(e+vn)*n)),a=s|0,o=r|0,c=s-a,h=r-o,u=p=>[(-p+2*p*p-p*p*p)/2,(2-5*p*p+3*p*p*p)/2,(p+4*p*p-3*p*p*p)/2,(-p*p+p*p*p)/2],d=u(c),l=u(h),f=0;for(let p=0;p<4;p++){let v=(o+p-1)*Gn+a-1,x=this.h;f+=l[p]*(d[0]*x[v]+d[1]*x[v+1]+d[2]*x[v+2]+d[3]*x[v+3])}return f}at(t,e){if(Math.abs(t)>=vn-60||Math.abs(e)>=vn-60)return this.raw(t,e);let n=this.cub(t,e),s=this.bil(this.ex,Me,vn,t,e);if(s>.02&&n>-3&&n<60){let r=zs(t*.021,e*.021)*.6+zs(t*.057,e*.057)*.3+zs(t*.14,e*.14)*.15,a=1-Math.abs(r)*2.2,o=s*Math.min(1,Math.max(0,(n+1.2)/2.2))*Math.max(0,1-n/60);n+=o*(4.6*a+2.2*r*2+1.6)}return n}flow(t,e,n){return Math.abs(t)>vn||Math.abs(e)>vn?(n[0]=n[1]=0,n):(n[0]=this.bil(this.fl,Me,vn,t,e,2,0),n[1]=this.bil(this.fl,Me,vn,t,e,2,1),n)}build(t,e,n){let s=new Je,r=[16,11,8][t],a=(d,l,f,p,v,x)=>{let m=Math.round(2*f/p)+1,M=new Float32Array(m*m*3),E=new Float32Array(m*m*3),T=new Float32Array((m+2)*(m+2));for(let g=-1;g<=m;g++)for(let b=-1;b<=m;b++)T[(g+1)*(m+2)+b+1]=this.at(d-f+b*p,l-f+g*p);for(let g=0;g<m;g++)for(let b=0;b<m;b++){let N=(g*m+b)*3,C=(g+1)*(m+2)+b+1,P=T[C],V=b==0||g==0||b==m-1||g==m-1;M[N]=d-f+b*p,M[N+1]=V&&x?P-x:P,M[N+2]=l-f+g*p;let L=(T[C-1]-T[C+1])/(2*p),z=(T[C-m-2]-T[C+m+2])/(2*p),W=Math.hypot(L,z,1);E[N]=L/W,E[N+1]=1/W,E[N+2]=z/W}let w=[];for(let g=0;g<m-1;g++)for(let b=0;b<m-1;b++){let N=d-f+(b+.5)*p,C=l-f+(g+.5)*p;if(v&&Math.abs(N-v[0])<v[2]-p&&Math.abs(C-v[1])<v[2]-p)continue;let P=g*m+b;Math.max(M[P*3+1],M[(P+1)*3+1],M[(P+m)*3+1],M[(P+m+1)*3+1])<-7||(b+g&1?w.push(P,P+m,P+1,P+1,P+m,P+m+1):w.push(P,P+m,P+m+1,P,P+m+1,P+1))}let S=new He;return S.setAttribute("position",new be(M,3)),S.setAttribute("normal",new be(E,3)),S.setIndex(w),S.computeBoundingSphere(),S};this.mat=Le({uniforms:{tC:{value:e},tN:{value:n}},vertexShader:"out vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:de+rs+`in vec3 vW,vN;out vec4 o;uniform sampler2DArray tC,tN;
    vec3 tri(vec3 p,vec3 b,float l,out vec3 nn){vec3 x=texture(tC,vec3(p.zy,l)).rgb,y=texture(tC,vec3(p.xz,l)).rgb,z=texture(tC,vec3(p.xy,l)).rgb;vec2 a=texture(tN,vec3(p.zy,l)).xy*2.-1.,c=texture(tN,vec3(p.xz,l)).xy*2.-1.,e=texture(tN,vec3(p.xy,l)).xy*2.-1.;nn=vec3(0,a.y,a.x)*b.x+vec3(c.x,0,c.y)*b.y+vec3(e.x,e.y,0)*b.z;return x*b.x+y*b.y+z*b.z;}
    uniform float uLC;void main(){if(vW.y<uLC)discard;vec3 n=normalize(vN);float D=distance(vW,cameraPosition);vec3 b=pow(abs(n),vec3(5.));b/=b.x+b.y+b.z;float nz=fbm(vW.xz*.011),n2=vn(vW.xz*.09)*.6+vn(vW.xz*.31)*.4;
     float sl=1.-n.y;float rock=smoothstep(.16,.34,sl+(n2-.5)*.22+(nz-.5)*.1)*(1.-smoothstep(30.,90.,vW.y)*.6);rock=max(rock,(1.-smoothstep(1.2,3.8+n2*3.,vW.y))*smoothstep(.03,.1,sl));
     float mud=(1.-smoothstep(.5,1.7+n2,vW.y))*(1.-smoothstep(.02,.09,sl));float wood=smoothstep(.43,.56,nz+smoothstep(4.,45.,vW.y)*.24+sl*.5-.1)*smoothstep(3.,9.,vW.y);
     vec3 nr,nd;vec3 cr=tri(vW/9.,b,0.,nr)*.65+tri(vW/41.,b,0.,nd)*.5;nr+=nd*.8;
     vec2 g=vW.xz/7.;vec3 cg=mix(texture(tC,vec3(g,1.)).rgb,texture(tC,vec3(g*.13,1.)).rgb,.55);vec2 ng=texture(tN,vec3(g,1.)).xy*2.-1.;cg*=mix(vec3(.72,.86,.55),vec3(1.12,1.,.8),smoothstep(.3,.7,fbm(vW.xz*.02+4.)));
     vec3 cm=texture(tC,vec3(vW.xz/11.,2.)).rgb*.72;vec2 nm=texture(tN,vec3(vW.xz/11.,2.)).xy*2.-1.;
     vec3 cf=texture(tC,vec3(vW.xz/74.,3.)).rgb*.62+texture(tC,vec3(vW.xz/31.+.3,3.)).rgb*.38;vec2 nf=(texture(tN,vec3(vW.xz/74.,3.)).xy*2.-1.)*1.3;cf*=mix(vec3(.62,.8,.62),vec3(1.12,.98,.78),smoothstep(.35,.68,fbm(vW.xz*.006+8.)));
     vec3 c=mix(cg,cf,wood);vec2 nn=mix(ng*.7,nf,wood);c=mix(c,cm,mud);nn=mix(nn,nm*.6,mud);c=mix(c,cr,rock);vec3 N=normalize(n+mix(vec3(nn.x,0.,nn.y),nr*1.1,rock)*mix(1.,.45,smoothstep(300.,3000.,D)));
     float wet=1.-smoothstep(.2,1.5+n2*.8,vW.y);c*=mix(1.,mix(.42,.86,smoothstep(250.,1800.,D)),wet);float dl=max(dot(N,uSun),0.)*shadow(vW,n);
     vec3 L=uSunC*dl+amb(N)*(wood*(1.-rock)>.5?.85:1.);vec3 v=normalize(cameraPosition-vW),hh=normalize(v+uSun);vec3 col=c*c*1.15*L+wet*pow(max(dot(N,hh),0.),60.)*uSunC*.35*dl;
     o=vec4(haze(col,vW),1.);}`});let o=[-420,-420],c=t?1900:1500;s.add(new ne(a(o[0],o[1],c,r,null,3),this.mat));let h=[50,40,32][t],u=Math.ceil(4700/h)*h;return s.add(new ne(a(0,0,u,h,[o[0],o[1],c],14),this.mat)),s.add(new ne(a(0,0,$u,[320,200,160][t],[0,0,u-160],0),this.mat)),s.children.forEach(d=>{d.matrixAutoUpdate=!1}),this.g=s,s}},Hn=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function zs(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;return s=s*s*(3-2*s),r=r*r*(3-2*r),(Hn(e,n)*(1-s)+Hn(e+1,n)*s)*(1-r)+(Hn(e,n+1)*(1-s)+Hn(e+1,n+1)*s)*r-.5}function Ju(i,t,e){let n=(u,d)=>{let l=[],f=[],p=[],v=[],x=[],m=u*31+5,M=()=>(m=Math.imul(m^m>>>15,2246822519)+2654435769|0,((m^m>>>13)>>>0)/4294967296),E=d<16,T=E?3:5,w=(P,V,L,z)=>{let W=l.length/3;for(let F=0;F<2;F++)for(let K=0;K<=T;K++){let U=K/T*6.283,q=F?V:P,tt=F?z:L;l.push(q[0]+Math.cos(U)*tt,q[1],q[2]+Math.sin(U)*tt),f.push(Math.cos(U),.1,Math.sin(U)),p.push(-1,0),v.push(u?.32:.46,u?.27:.3,.22)}let $=T+1;for(let F=0;F<T;F++)x.push(W+F,W+$+F,W+F+1,W+F+1,W+$+F,W+$+1+F)},S=u?.5:.62,g=[.03,.35,.02],b=[u?0:.07,S,-.04];w([0,-.06,0],g,.03,.022),w(g,b,.022,.014),!u&&!E&&w(b,[-.02,.9,.03],.013,.005);for(let P=0;P<d;P++){let V=P/d,L,z,W;if(u){let ht=M()*6.283,St=M();L=.36+St*.52,z=.27*Math.sin(Math.min(1,St*1.05+.12)*Math.PI)**.6*Math.sqrt(M()),W=.36;var N=ht}else{let ht=Math.floor(M()*4);L=.5+ht*.135+M()*.03,z=(.3-ht*.062)*Math.sqrt(M()),W=.36-ht*.035,N=M()*6.283}let $=Math.cos(N)*z+(u?0:.03),F=Math.sin(N)*z,K=M()*3.1416,U=u?(M()-.5)*1.8:(1.02+M()*.5)*(M()<.72?1:0),q=Math.cos(K),tt=Math.sin(K),Q=Math.cos(U),Rt=Math.sin(U),H=l.length/3,rt=u?1:.72;for(let[ht,St]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let lt=ht*W*.5,Pt=St*W*.5*rt,ae=Pt*Q,Tt=Pt*Rt,Wt=lt*q+Tt*tt,te=-lt*tt+Tt*q;l.push($+Wt,L+ae,F+te);let Ot=$+Wt*.7,xe=(L-(u?.55:.6))*1.3+ae*.6+.16,pe=F+te*.7,We=Math.hypot(Ot,xe,pe)||1;f.push(Ot/We,xe/We,pe/We),p.push((ht*.47+.5)*.5+(u?.5:0),St*.47+.5);let oe=.62+.5*Math.min(1,Math.max(0,(L-.3)/.6));v.push(oe,oe,oe)}x.push(H,H+1,H+2,H,H+2,H+3)}let C=new mn;return C.setAttribute("position",new ye(l,3)),C.setAttribute("normal",new ye(f,3)),C.setAttribute("uv",new ye(p,2)),C.setAttribute("col",new ye(v,3)),C.setIndex(x),C},s=[[],[]],r=[[1.02,.66,.34],[1.08,.86,.42],[.86,.48,.3],[.8,.76,.4],[.62,.68,.38],[.52,.6,.36]],a=[5e3,13e3,24e3][t],o=0;for(let u=0;u<4e5&&o<a;u++){let d=Hn(u,1),l=Hn(u,2),f=u%3,p=f?1250:2600,v=-300+(d-.5)*2*p*(f==2?.75:1),x=-300+(l-.5)*2*p*(f==2?.75:1),m=i.at(v,x);if(m<3.4||m>150)continue;let M=6,E=Math.hypot(i.at(v+M,x)-m,i.at(v,x+M)-m)/M;if(E>.95||zs(v*.011,x*.011)+zs(v*.03,x*.03)*.5+(m>14?.22:0)+(E>.15?.12:0)<.02)continue;let w=zs(v*.008+9,x*.008)+Hn(u,3)*.7-.35>.2?1:0,S=(w?9.5:12.5)*(.62+.62*Hn(u,4)),g=w?r[Hn(u,5)*6|0]:[1,1,1],b=.8+.4*Hn(u,6);s[w].push([v,m-.2,x,S,Hn(u,7)*6.283,g[0]*b,g[1]*b,g[2]*b]),o++}let c=Le({uniforms:{tL:{value:e}},side:Pe,vertexShader:de+"in vec3 col;in vec4 iP;in vec4 iC;out vec2 vU;out vec3 vN,vC,vW;void main(){float c=cos(iC.w),s=sin(iC.w);mat3 r=mat3(c,0,-s,0,1,0,s,0,c);vec3 p=r*position*iP.w;p.xz+=vec2(sin(uT*1.1+iP.x),cos(uT*.9+iP.z))*position.y*position.y*.12;vW=p+iP.xyz;vN=r*normal;vU=uv;vC=uv.x<0.?col:col*iC.rgb;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:de+rs+`in vec2 vU;in vec3 vN,vC,vW;out vec4 o;uniform sampler2D tL;void main(){vec3 c=vC;vec3 n=normalize(vN);float tr=0.;if(vU.x>-.5){vec4 t=texture(tL,vU);float w=fwidth(vU.x)*512.;if(t.a<mix(.5,.28,clamp(w-1.,0.,1.)))discard;c*=t.rgb;tr=1.;}
    float d=dot(n,uSun);float sh=shadow(vW,vec3(0.,1.,0.)*2.);vec3 v=normalize(vW-cameraPosition);float bk=pow(max(dot(v,uSun),0.),3.)*tr;vec3 L=uSunC*sh*(max(d*.75+.25,0.)*.85+bk*.8)+amb(n)*1.05;o=vec4(haze(c*c*.8*L,vW),1.);}`}),h=new Je;for(let u of[0,1]){let d=s[u],l=new Map;for(let p of d){let v=Math.floor(p[0]/420)+","+Math.floor(p[2]/420);(l.get(v)||l.set(v,[]).get(v)).push(p)}let f=[n(u,[26,34,44][t]),n(u,[7,8,10][t])];for(let p of l.values()){let v=new Float32Array(p.length*4),x=new Float32Array(p.length*4),m=0,M=0;p.forEach((T,w)=>{v.set([T[0],T[1],T[2],T[3]],w*4),x.set([T[5],T[6],T[7],T[4]],w*4),m+=T[0],M+=T[2]});let E=new Je;E.userData.c=[m/p.length,M/p.length];for(let T of f){let w=new mn;for(let g in T.attributes)w.setAttribute(g,T.attributes[g]);w.setIndex(T.index),w.setAttribute("iP",new an(v,4)),w.setAttribute("iC",new an(x,4)),w.instanceCount=p.length,w.boundingSphere=new kn(new G(E.userData.c[0],25,E.userData.c[1]),340);let S=new ne(w,c);S.matrixAutoUpdate=!1,E.add(S)}h.add(E)}}return h.userData.n=o,h.userData.lod=(u,d)=>{for(let l of h.children){let f=Math.hypot(l.userData.c[0]-u.x,l.userData.c[1]-u.z,u.y);l.children[0].visible=f<d,l.children[1].visible=!l.children[0].visible}},h}var dx="out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",zo=class{constructor(t,e){this.R=t,this.n=e;let n={type:Fe,format:Qe,minFilter:ue,magFilter:ue,depthBuffer:!1};this.a=new Ie(e,e,n),this.b=this.a.clone(),this.cam=new xi,this.adv=Le({uniforms:{tP:{value:null},uD:{value:.05}},depthTest:!1,depthWrite:!1,vertexShader:dx,fragmentShader:de+Bs+`in vec2 vU;out vec4 o;uniform sampler2D tP;uniform float uD;uniform vec4 uWakeA;
     void main(){vec2 w=uWakeA.xy+(vU-.5)*uWakeA.z*2.;vec2 v=flowAt(w);vec2 m=w-v*uD*.5;v=flowAt(m);vec2 q=(w-v*uD-uWakeA.xy)/(uWakeA.z*2.)+.5;vec4 c=texture(tP,q);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)c=vec4(0.);
      float e=14.;float cu=(flowAt(w+vec2(e,0.)).y-flowAt(w-vec2(e,0.)).y-flowAt(w+vec2(0.,e)).x+flowAt(w-vec2(0.,e)).x)/(2.*e);float sp=length(v);
      float src=smoothstep(.02,.13,abs(cu))*.34*smoothstep(.8,3.,sp)+smoothstep(2.5,5.,sp)*.12;src*=smoothstep(.36,.72,vn(w*.045+uT*.12)*.6+vn(w*.13-uT*.2)*.5);
      float f=c.r;f+=src*uD;f-=f*uD*(.075+.10*f);f=min(f,.8);o=vec4(max(f,0.),0.,0.,1.);}`}),this.s=new En;let s=new ne(new gi(2,2),this.adv);s.frustumCulled=!1,this.s.add(s),this.max=1400,this.p=new Float32Array(this.max*4),this.g=new He,this.g.setAttribute("position",new be(new Float32Array(this.max*3),3)),this.at=new be(this.p,4),this.at.setUsage(Cn),this.g.setAttribute("q",this.at),this.s2=new En;let r=new Ji(this.g,Le({depthTest:!1,depthWrite:!1,transparent:!0,blending:ji,uniforms:{uN:{value:e}},vertexShader:"in vec4 q;out float vA;uniform vec4 uWakeA;uniform float uN;void main(){gl_Position=vec4((q.xy-uWakeA.xy)/uWakeA.z,0.,1.);gl_PointSize=max(2.,q.z*uN/uWakeA.z);vA=q.w;}",fragmentShader:"precision highp float;in float vA;out vec4 o;void main(){float r=length(gl_PointCoord-.5)*2.;o=vec4(vA*(1.-r)*step(r,1.),0.,0.,1.);}"}));r.frustumCulled=!1,this.s2.add(r),this.c=0,Jt.uWake.value=this.a.texture}add(t,e,n,s){this.c<this.max&&(this.p.set([t,e,n,s],this.c*4),this.c++)}clear(){for(let t of[this.a,this.b])this.R.setRenderTarget(t),this.R.setClearColor(0,1),this.R.clear();this.R.setRenderTarget(null)}step(t){let e=this.R;this.adv.uniforms.tP.value=this.a.texture,this.adv.uniforms.uD.value=Math.min(t,.5),e.autoClear=!1,e.setRenderTarget(this.b),e.render(this.s,this.cam),this.c&&(this.at.needsUpdate=!0,this.g.setDrawRange(0,this.c),e.render(this.s2,this.cam),this.c=0),e.setRenderTarget(null);let n=this.a;this.a=this.b,this.b=n,Jt.uWake.value=this.a.texture}};function Ku(i,t,e){let n=[110,170,230][i],s=[120,180,240][i],r=[],a=[];for(let d=0;d<=n;d++){let l=d?1.2*Math.pow(26e3,d/n):0;for(let f=0;f<s;f++){let p=f/s*6.28318;r.push(Math.cos(p)*l,0,Math.sin(p)*l)}}for(let d=0;d<n;d++)for(let l=0;l<s;l++){let f=d*s+l,p=d*s+(l+1)%s;a.push(f,p,f+s,p,p+s,f+s)}let o=new He;o.setAttribute("position",new ye(r,3)),o.setIndex(a);let h=Le({uniforms:{tF:{value:t},tR:{value:e},uRM:{value:new re},uRO:{value:e?1:0},uHgt:{value:null}},vertexShader:de+Bs+`uniform sampler2DArray uWave;uniform float uChop;
   vec3 wv(vec2 p,float t,float l){float f=mod(t*4.,32.),a=floor(f),b=mod(a+1.,32.);return mix(textureLod(uWave,vec3(p,a),l).xyz,textureLod(uWave,vec3(p,b),l).xyz,f-a)*2.-1.;}
   float lift(vec2 w,float d,float sp){float k=(1.-smoothstep(250.,1400.,d));if(k<=0.)return 0.;return (wv(w/64.,uT,0.).z*.85+wv(w.yx/23.,uT*1.4,0.).z*.35*smoothstep(1.,4.,sp))*uChop*k*(.75+.12*sp);}
   float pit(vec2 p){float y=0.;for(int i=0;i<8;i++){vec4 v=uVor[i];if(abs(v.w)<.01)continue;float r=length(p-v.xy)/v.z;if(r<2.5)y-=min(abs(v.w),3.)*.5*v.z*.09*exp(-r*r*3.2)*(1.-.35*r);}return y;}`+"out vec3 vW;out float vL;void main(){vec3 p=position;p.xz+=cameraPosition.xz;float d=length(p-cameraPosition);vL=lift(p.xz,d,length(flowAt(p.xz)));p.y=vL+pit(p.xz);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:de+rs+Bs+`#define Q ${i}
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
    vec3 deep=vec3(.012,.062,.066),mid=vec3(.045,.135,.118),shal=vec3(.23,.21,.135);float k=exp(-max(dep,0.)*.13);vec3 body=mix(deep,mid,k*.8+.24*smoothstep(1.5,4.5,sp));body=mix(body,shal,exp(-max(dep,0.)*.75)*.85);
    float ss=pow(max(dot(-V,vec3(uSun.x,uSun.y*.2,uSun.z)),0.),3.)*clamp(.35+vL*.9+dot(s,normalize(uSun.xz))*.8,0.,1.6);
    vec3 col=body*(am*1.25+uSunC*sh*(.33*uSun.y+.12))+vec3(.02,.115,.085)*uSunC*ss*.55*sh;col=mix(col,rf,F);
    vec3 H=normalize(V+uSun);float a2=rough*rough;a2=max(a2*a2,.0004);float nh=max(dot(n,H),0.),dn=nh*nh*(a2-1.)+1.;float vh=max(dot(V,H),0.);col+=uSunC*sh*min(a2/(3.1416*dn*dn),60.)*(.02+.98*pow(1.-vh,5.))*.32*smoothstep(0.,.12,uSun.y)/(max(nv,.12)*3.);
    // \uAC70\uD488
    vec2 wu=(w-uWakeA.xy)/(uWakeA.z*2.)+.5;vec2 we=smoothstep(vec2(0.),vec2(.04),wu)*smoothstep(vec2(0.),vec2(.04),1.-wu);float fo=texture(uWake,wu).r*we.x*we.y;
    float sw=.5+.5*sin(uT*.9+vn(w*.06)*9.);float sr=(1.-smoothstep(.1,.9+sw*1.3,dep))*.75*smoothstep(-.9,.1,dep);fo=max(fo,sr*(.35+.4*min(sp,2.)));fo+=max(0.,s.x*s.x+s.y*s.y-.10)*.9*smoothstep(2.,4.5,sp);
    float fd=1.-smoothstep(700.,3500.,D);vec3 A=mix(texture(tF,o0/17.).rgb,texture(tF,o1/17.).rgb,b1),B=mix(texture(tF,o0/5.1).rgb,texture(tF,o1/5.1).rgb,b1);float pt=mix(.42,A.r*.62+B.g*.32*ng+A.b*.30+.05,fd);
    float fm=smoothstep(1.02-fo*.95,1.42-fo*.8,pt+.28)*smoothstep(.02,.2,fo)*.94;vec3 fc=(am*1.05+uSunC*sh*(.45*max(uSun.y,0.)+.16))*vec3(.80,.85,.84);col=mix(col,fc,fm*mix(.85,1.,ng));col=mix(col,fc*.42+body*.5,smoothstep(.1,.9,fo)*.32*(1.-fm));
    float al=smoothstep(-.08,.35,dep+vL*.25);o=vec4(haze(col,vW),al);}`,transparent:!0}),u=new ne(o,h);return u.frustumCulled=!1,u.renderOrder=2,u}var ju=(i,t)=>de+`
in vec4 pA;in vec4 aA;in vec4 nL;in vec3 tT;in vec2 uV;${i?"in vec3 pB;":""}in vec4 iR;in vec4 iP;in vec4 iA;in vec4 iB;
out vec3 vW,vN,vT;out vec2 vU;flat out float vL;out float vO,vB;flat out float vS;
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0,-s,c,0,0,0,1);}
void main(){float Q=${(32767/400).toFixed(5)};vec3 p=pA.xyz*Q,n=nL.xyz;vec3 pv=aA.yzw*Q;float k=floor(aA.x*32767.+.5);float ph=iA.x;vec3 tt=tT*1.6;
 // iR: \uBC43\uBA38\uB9AC \uBC29\uD5A5, \uC606\uAE30\uC6B8\uAE30, \uC55E\uB4A4\uAE30\uC6B8\uAE30, \uC528\uC557 | iA: \uB178 \uC704\uC0C1, \uB178 \uC138\uAE30, \uB3DB(0 \uC811\uC74C~1 \uD3C4), \uADF8\uC744\uB9BC | iB: \uC804\uD22C \uBAB8\uC9D3, \uC4F0\uB7EC\uC9C4 \uBE44\uC728, \uAE43\uBC1C\uC0C9, \uBC14\uB78C \uBC29\uD5A5(\uBC30 \uAE30\uC900)
 if(k>.5&&k<1.5){float sd=sign(pv.z);vec3 d=p-pv;float sw=sin(ph+pv.x*.05)*.42*iA.y,li=(cos(ph+pv.x*.05)*.16-.02)*iA.y+(1.-iA.y)*.10;d=ry(sw*sd)*(rx(-li*sd)*d);p=pv+d;n=ry(sw*sd)*(rx(-li*sd)*n);}
 else if(k>1.5&&k<2.5){vec2 h=p.xz-pv.xz;float r=length(h),dr=pv.y-p.y;float a=iB.w+sin(uT*1.3+iR.w*20.)*.22;float s0=sin(r*3.-uT*7.+iR.w*30.+dr*.6)*min(r,1.6)*.14+sin(r*1.3-uT*3.1+dr)*min(r,2.)*.1;vec2 u=vec2(cos(a),sin(a)),v=vec2(-u.y,u.x);p.xz=pv.xz+u*r*.96+v*s0;p.y-=r*r*.045;float sl=cos(r*3.-uT*7.+iR.w*30.+dr*.6)*.42;n=normalize(vec3(v.x-u.x*sl,.05,v.y-u.y*sl))*sign(n.z+n.x*.01+.0001);}
 else if(k>2.5&&k<3.5){float f=iA.z,y0=pv.y;float hh=p.y-y0;p.y=y0+hh*mix(.09,1.,f);p.x=mix(mix(p.x,.0+p.x*1.,.5),p.x,f);if(f<.5&&nL.w*127.>7.5||f<.5){p.x+=sin(hh*6.)*.16*(1.-f);}p.x+=sin(uT*1.7+p.z*.7+hh*.4+iR.w*9.)*.05*f*smoothstep(0.,1.,hh);tt*=mix(vec3(1.),mix(vec3(1.06,1.02,.95),vec3(.78,.72,.66),fract(iR.w*7.3)),step(8.5,nL.w*127.));}
 ${i?"float id=h21(pv.xz*3.7+iR.w*91.);if(id<iB.y){p=pv+vec3(0.,-60.,0.);}vec3 q=pB*Q;float ry_=h21(pv.zx+iR.w*17.);float cyc=uT*(.45+.35*ry_)+ry_*17.;float e=smoothstep(.1,.45,fract(cyc))-smoothstep(.72,.86,fract(cyc));e=mix(.12+.12*sin(uT*1.1+ry_*20.),e,iB.x);p=mix(p,q,e);float hgt=p.y-pv.y;p.x+=sin(uT*1.3+ry_*30.)*.02*hgt;tt*=.86+.28*h21(pv.xz*9.+iR.w);":""}
 mat3 M=ry(iR.x)*rz(iR.z)*rx(iR.y);vec3 w=M*p+iP.xyz;vW=w;vN=M*n;vT=tt;vU=uV*32.767;vL=floor(nL.w*127.+.5);vO=pA.w;vB=iA.w;vS=iR.w;
 ${t?"gl_Position=uShV*vec4(w,1.);":"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);"}}`,fx=de+rs+`in vec3 vW,vN,vT;in vec2 vU;flat in float vL;in float vO,vB;flat in float vS;out vec4 o;uniform sampler2DArray tC,tN;uniform samplerCube uSky;uniform float uClip;
void main(){if(vW.y<uClip||vL>7.5&&vL<8.5&&!gl_FrontFacing)discard;vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float D=distance(vW,cameraPosition);vec3 t=texture(tC,vec3(vU,vL)).rgb,m=texture(tN,vec3(vU,vL)).xyz;
 if(D<260.){vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 a=cross(dy,n),b=cross(n,dx);vec3 tg=a*ux.x+b*uy.x,bt=a*ux.y+b*uy.y;float iv=inversesqrt(max(max(dot(tg,tg),dot(bt,bt)),1e-20));vec2 q=(m.xy*2.-1.)*(1.-smoothstep(120.,260.,D));n=normalize(n+(tg*q.x+bt*q.y)*iv*1.1);}
 vec3 c=t*vT;c*=c;if(vL<1.5||vL>4.5&&vL<6.5)c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.68)*.92;float ro=m.z;float wet=1.-smoothstep(.1,.85+vn(vW.xz*1.3)*.5,vW.y);float ch=vB*smoothstep(.15,.75,vn(vW.xz*.5+vS*50.)*.6+vn(vW.xy*1.7+vS*9.)*.5+vB*.35);c=mix(c,vec3(.012,.011,.01),ch*.92);c*=mix(1.,.34,wet);ro=mix(ro,.28,wet*.8);
 vec3 V=normalize(cameraPosition-vW),H=normalize(V+uSun);float sh=shadow(vW,normalize(vN));float nl=max(dot(n,uSun),0.);float ao=vO*vO*.55+vO*.45;float a2=ro*ro;a2*=a2;float nh=max(dot(n,H),0.),dn=nh*nh*(a2-1.)+1.;float me=vL>3.5&&vL<4.5?1.:0.;float F=mix(.04,.45,me)+.6*pow(1.-max(dot(V,H),0.),5.);
 vec3 L=uSunC*nl*sh*mix(1.,ao,.35)+amb(n)*ao*1.12;if(vL>7.5||vL>1.5&&vL<2.5){float tl=max(dot(-n,uSun),0.);L+=uSunC*tl*sh*.42*vec3(1.,.86,.62);}
 vec3 col=c*L*(1.-me*.5)+uSunC*nl*sh*min(a2/(3.1416*dn*dn),8.)*F*.22;vec3 R=reflect(-V,n);col+=textureLod(uSky,R,5.).rgb*(F*.10+me*.18+wet*.10)*ao*(1.-ro*.6);
 col+=vec3(1.7,.42,.06)*smoothstep(.45,1.,vB)*ch*smoothstep(.70,.86,vn(vW.xy*2.6+vec2(uT*.4,-uT*.7))*.65+vn(vW.zy*5.)*.35)*.8;
 o=vec4(haze(col,vW),1.);}`,px=["panok","flag","seki","ata","small","civil"],mx={panok:"c_panok",flag:"c_panok",seki:"c_seki",ata:"c_ata",small:"c_small",civil:"c_civil"},ko=class{constructor(t,e,n,s){let r=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(4,4+r))),o=t.byteOffset+4+r;this.q=s,this.H=a;let c={tC:{value:e},tN:{value:n},uClip:{value:-99}};this.u=c;let h={uShV:{value:new re}};this.uv=h,this.M=[0,1].map(d=>Le({uniforms:c,vertexShader:ju(d,0),fragmentShader:fx,side:Pe})),this.MS=[0,1].map(d=>Le({uniforms:h,vertexShader:`uniform mat4 uShV;
`+ju(d,1),fragmentShader:"precision mediump float;out vec4 o;void main(){o=vec4(1.);}",side:Pe,colorWrite:!1}));let u=d=>{let l=a[d],f=t.buffer,p=o+l.o,v=new mn,x=(M,E,T,w)=>{v.setAttribute(M,new be(new E(f,p,l.v*T),T,w)),p+=l.v*T*E.BYTES_PER_ELEMENT};x("pA",Int16Array,4,!0),x("aA",Int16Array,4,!0),x("nL",Int8Array,4,!0),x("tT",Uint8Array,4,!0),x("uV",Int16Array,2,!0),l.b&&x("pB",Int16Array,4,!0);let m=new Uint32Array(f.slice(p,p+l.i*4));return v.setIndex(new be(l.v<65536?Uint16Array.from(m):m,1)),v};this.g=new Je,this.sg=new Je,this.B={},this.max=150;for(let d of px)for(let l=0;l<3;l++){let f=[],p=d=="seki"?150:40;for(let x=0;x<4;x++){let m=new an(new Float32Array(p*4),4);m.setUsage(Cn),f.push(m)}let v=(x,m)=>{let M=u(x);["iR","iP","iA","iB"].forEach((w,S)=>M.setAttribute(w,f[S])),M.instanceCount=0;let E=new ne(M,this.M[m]);E.frustumCulled=!1;let T=new ne(M,this.MS[m]);return T.frustumCulled=!1,this.g.add(E),this.sg.add(T),[E,T]};this.B[d+l]={E:f,cap:p,n:0,s:v(d+l,0),c:v(mx[d]+l,1)}}this.LD=[[34,115,200],[52,210,480],[85,340,800]][s],this.fr=new mi,this.sp=new kn(new G,22),this.pm=new re}begin(t){this.cam=t;for(let e in this.B)this.B[e].n=0;this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.fov=t.fov/45}put(t){let e=this.cam.position,n=Math.hypot(t.x-e.x,t.z-e.z,t.y-e.y)*this.fov;if(this.sp.center.set(t.x,t.y+4,t.z),!this.fr.intersectsSphere(this.sp)&&n>260)return;let s=n<this.LD[0]?0:n<this.LD[1]?1:2,r=this.B[t.kind+s],a=r.n;if(a>=r.cap)return;r.n++;let o=r.E;o[0].array.set([t.h,t.roll,t.pitch,t.seed],a*4),o[1].array.set([t.x,t.y,t.z,0],a*4),o[2].array.set([t.ph,t.oar,t.sail,t.char],a*4),o[3].array.set([t.act,t.cas,0,t.wind],a*4)}end(t=!0){for(let e in this.B){let n=this.B[e],s=+e.at(-1);for(let r of n.s)r.geometry.instanceCount=n.n,r.visible=n.n>0;for(let r of n.c)r.geometry.instanceCount=n.n,r.visible=n.n>0&&(s<2||t);if(n.n)for(let r of n.E)r.clearUpdateRanges(),r.addUpdateRange(0,n.n*4),r.needsUpdate=!0}}};var Vo=class{constructor(t,e){this.N=[1400,3200,6e3][e],this.q=e;let n=(u,d)=>{let l=new mn;l.setAttribute("position",new ye([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),l.setIndex([0,1,2,0,2,3]);let f={n:u,i:0,lo:1e9,hi:-1,A:d.map(p=>{let v=new an(new Float32Array(u*4).fill(-1e4),4);return v.setUsage(Cn),l.setAttribute(p,v),v}),g:l};return l.instanceCount=u,f};this.g=new Je;let s=this.a=n(this.N,["iP","iV","iS","iC"]),r=Le({uniforms:{tP:{value:t}},transparent:!0,depthWrite:!1,blending:Qi,blendSrc:fr,blendDst:Ls,vertexShader:de+`in vec4 iP,iV,iS,iC;out vec2 vU,vQ;out vec3 vC,vW;out float vA,vK,vF;flat out float vR;
     void main(){float a=(uT-iP.w)/iV.w;if(a<0.||a>=1.){gl_Position=vec4(9.,9.,9.,1.);return;}float t=uT-iP.w;float k=iS.w;vec3 p=iP.xyz;float dr=k<.5?1.1:k<1.5?.7:k<2.5?.35:.8;p+=iV.xyz*(1.-exp(-t*dr))/dr;
      if(k<.5)p+=vec3(1.1,.42,-.35)*t;else if(k<1.5)p.y+=t*2.6;else if(k<2.5)p.y-=4.6*t*t;else if(k>3.5)p.y+=t*1.2-t*t*.5;
      float s=mix(iS.x,iS.y,k<.5?pow(a,.45):k<2.5?pow(a,.7):a);float r=iS.z+t*(fract(iS.z*7.)-.5)*(k<.5?.35:.9);vR=r;vec2 c=position.xy;vQ=c;float cr=cos(r),sr=sin(r);vec2 e=mat2(cr,sr,-sr,cr)*c*s;if(k>1.5&&k<2.5)e*=vec2(.8,1.25);
      vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec3 w=p+rt*e.x+up*e.y;vW=w;vU=vec2((c.x*.5+.5+floor(fract(iS.z*3.7)*4.))*.25,c.y*.5+.5);vC=iC.rgb;vK=k;vF=a;
      vA=iC.a*(k<.5?smoothstep(0.,.05,a)*pow(1.-a,1.5):k<1.5?smoothstep(0.,.15,a)*(1.-a):k<2.5?(1.-a*a):1.-a);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:de+`in vec2 vU,vQ;in vec3 vC,vW;in float vA,vK,vF;flat in float vR;out vec4 o;uniform sampler2D tP;
     void main(){float fl=smoothstep(-.4,1.6,vW.y);if(vK>2.5){float r=length(vQ);float g=vK>3.5?smoothstep(1.,.2,r):exp(-r*r*5.)+.5*exp(-r*r*30.);o=vec4(vC*g*vA,0.);return;}
      vec4 t=texture(tP,vU);float c=cos(vR),s=sin(vR);vec2 n2=mat2(c,s,-s,c)*(t.xy*2.-1.);
      vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),fw=normalize(cameraPosition-vW);vec3 n=normalize(rt*n2.x+up*n2.y+fw*.75);
      if(vK<.5){float a=t.a*vA*fl;vec3 v=-fw;float bk=pow(max(dot(v,uSun),0.),3.);vec3 L=uSunC*(max(dot(n,uSun)*.6+.4,0.)*.62+bk*.55*(1.-t.a*.6))+amb(n)*1.1;vec3 cl=haze(vC*L,vW);o=vec4(cl*a,a);}
      else if(vK<1.5){float a=t.a*vA;float h=clamp(t.b*1.2-vF*.55,0.,1.);vec3 cl=mix(vec3(1.1,.10,.012),vec3(3.6,1.35,.22),h)*vC;o=vec4(cl*a*1.5*fl,a*.25*fl);}
      else{float a=smoothstep(.15,.9,t.a*(.6+t.b*.7))*vA*smoothstep(-.3,.4,vW.y);vec3 L=uSunC*(max(dot(n,uSun)*.5+.5,0.)*.45)+amb(n)*1.1;o=vec4(haze(vC*L,vW)*a,a);}}`}),a=new ne(s.g,r);a.frustumCulled=!1,a.renderOrder=5,this.g.add(a);let o=this.b=n([700,1500,2600][e],["jP","jV","jS"]),c=Le({transparent:!0,depthWrite:!1,side:Pe,blending:Qi,blendSrc:fr,blendDst:Ls,vertexShader:de+"in vec4 jP,jV,jS;out vec2 vQ;out vec3 vW;flat out float vK;void main(){float t=uT-jP.w;if(t<0.||t>jV.w){gl_Position=vec4(9.,9.,9.,1.);return;}vec3 g=vec3(0.,-jS.z,0.);vec3 p=jP.xyz+jV.xyz*t+.5*g*t*t,v=normalize(jV.xyz+g*t);vec3 c=normalize(cameraPosition-p);vec3 s=normalize(cross(v,c));float D=distance(cameraPosition,p);float w=max(jS.y,D*.0011);vec3 q=p+v*position.x*jS.x*.5+s*position.y*w;vQ=position.xy;vW=q;vK=jS.w;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:de+"in vec2 vQ;in vec3 vW;flat in float vK;out vec4 o;void main(){float e=1.-abs(vQ.y);if(vK<.5)o=vec4(haze(vec3(.16,.12,.08),vW),1.)*smoothstep(0.,.6,e)*.85;else if(vK<1.5){float h=smoothstep(-1.,1.,vQ.x);o=vec4(vec3(2.8,.95,.16)*h*h*e*e*2.,h*e*.25);}else if(vK<2.5){float r=length(vQ);o=vec4(haze(vec3(.02),vW),1.)*step(r,1.);}else if(vK<3.5){float f=vQ.x<-.55?1.:.32;f=vQ.x>.8?.42:f;o=vec4(haze(vQ.x>.7?vec3(.03):vec3(.15,.095,.05),vW),1.)*step(abs(vQ.y),f);}else o=vec4(vec3(2.2,1.5,.7)*e*e,0.)*smoothstep(-1.,1.,vQ.x);}"}),h=new ne(o.g,c);h.frustumCulled=!1,h.renderOrder=4,this.g.add(h),this.t=0}push(t,...e){let n=t.i;t.i=(n+1)%t.n,e.forEach((s,r)=>t.A[r].array.set(s,n*4)),t.lo=Math.min(t.lo,n),t.hi=Math.max(t.hi,n)}p(t,e,n,s,r,a,o,c,h,u,d,l,f=0){this.push(this.a,[t,e,n,this.t+f],[s,r,a,o],[c,h,Math.random()*60,u],[d[0],d[1],d[2],l])}fly(t,e,n,s,r,a,o,c,h,u,d,l=0){this.push(this.b,[t,e,n,this.t+l],[s,r,a,o],[c,h,u,d])}flush(){for(let t of[this.a,this.b])if(!(t.hi<0)){for(let e of t.A)e.addUpdateRange(t.lo*4,(t.hi-t.lo+1)*4),e.needsUpdate=!0;t.lo=1e9,t.hi=-1}}clear(){for(let t of[this.a,this.b]){for(let e of t.A)e.array.fill(-1e4),e.needsUpdate=!0;t.lo=0,t.hi=t.A[0].count-1}}muzzle(t,e,n,s,r,a,o,c,h){let u=Math.random,d=[4,7,11][this.q];this.p(t+s*1.4,e,n+r*1.4,o,0,c,.12,a?4.2:2.8,a?6:4,3,[4.5,2.4,.8],1,h),this.p(t+s*2.2,e,n+r*2.2,s*9+o,0,r*9+c,.2,.7,2.4,1,[1.6,1.4,1.1],.9,h);for(let l=0;l<d;l++){let f=3+u()*(a?26:19)*(1-l/d*.3),p=.62+u()*.14;this.p(t+s*1.2,e,n+r*1.2,s*f+o+(u()-.5)*3.4,(u()-.25)*2.2,r*f+c+(u()-.5)*3.4,6+u()*7,.7,(a?9.5:7)*(.7+u()*.6),0,[p,p*.985,p*.96],.4,h)}}splash(t,e,n,s){let r=Math.random,a=[7,14,24][this.q];for(let o=0;o<a;o++){let c=r()*6.283,h=r();this.p(t+Math.cos(c)*n*.3,.1,e+Math.sin(c)*n*.3,Math.cos(c)*n*(.4+h),n*(3.2+r()*5.6)*(1-h*.45),Math.sin(c)*n*(.4+h),1.25+r()*.75,n*.35,n*(1.2+r()),2,[.95,1,1],.72)}for(let o=0;o<a/3;o++){let c=r()*6.283;this.p(t,.3,e,Math.cos(c)*n*1.6,n*.8,Math.sin(c)*n*1.6,2.4,n*.7,n*2.8,0,[.9,.95,.97],.22)}s?.add(t,e,n*4,.9)}hit(t,e,n,s,r){let a=Math.random;for(let o=0;o<5;o++)this.p(t,e,n,s+(a()-.5)*7,a()*4,r+(a()-.5)*7,2+a()*2,.5,3,0,[.36,.31,.26],.5);for(let o=0;o<[4,8,14][this.q];o++)this.fly(t,e,n,s+(a()-.5)*15,3+a()*9,r+(a()-.5)*15,1.1+a()*.9,.5+a()*1.5,.06+a()*.08,9.8,3)}burn(t,e,n,s,r,a){let o=Math.random;if(this.p(t+(o()-.5)*s*3,e,n+(o()-.5)*s*3,r,1+o()*1.5,a,.7+o()*.5,s*.55,s*1.5,1,[1,1,1],.85),o()<.42){let c=.045+o()*.07;this.p(t+(o()-.5)*s*2,e+s,n+(o()-.5)*s*2,r,3.4+o()*2,a,9+o()*8,s*.9,s*6.5,0,[c,c*.95,c*.9],.62)}o()<.3&&this.p(t,e+1,n,r+(o()-.5)*3,3+o()*3,a+(o()-.5)*3,1.4,.08,.05,4,[5,1.7,.3],1)}};var Go=class{constructor(t,e){this.q=e,this.cv=t;let n=this.R=new No({canvas:t,antialias:e<1,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:!!window.__shot});n.outputColorSpace=$i,n.toneMapping=Rn,n.info.autoReset=!1,this.cam=new $e(42,1.6,.5,4e4),this.sc=new En,this.sc.matrixWorldAutoUpdate=!1,this.res=1}async load(t,e){let n=this.q,s=async w=>{let S=await Wu(await t.url(w));return e(),S},r=async w=>{let S=await Yu(await t.bin(w));return e(),S},[a,o,c,h,u,d,l,f,p,v]=await Promise.all([s("ship_c.webp"),s("ship_n.webp"),s("land_c.webp"),s("land_n.webp"),s("wave.webp"),s("foam.webp"),s("puff.webp"),s("leaf.webp"),r("land.bin"),r("models.bin")]),x=(w,S)=>{let g=new Ke(w);return g.wrapS=g.wrapT=S?pi:Tn,g.generateMipmaps=!0,g.minFilter=ln,g.anisotropy=4,g.needsUpdate=!0,g.flipY=!S,g};this.sky=new Oo(this.R,[512,768,1024][n]),this.sc.add(this.sky.mesh),this.land=new Bo(p);let m=[2,4,8][n];this.sc.add(this.land.build(n,Er(c,512,!1,m),Er(h,512,!1,m))),this.tr=Ju(this.land,n,x(f,!1)),this.sc.add(this.tr);let M=new Float32Array(this.land.h);for(let w=0;w<M.length;w++)M[w]=Math.max(-30,Math.min(8,M[w]));{let w=this.land;for(let S=0;S<513;S++)for(let g=0;g<513;g++){let b=S*513+g;M[b]>-2.5&&M[b]<6&&(M[b]=Math.min(6,w.at(g*20-5120,S*20-5120)))}}let E=new Li(M,513,513,gr,je);E.minFilter=E.magFilter=ue,E.needsUpdate=!0,Jt.uWave.value=qu(u),this.wake=new zo(this.R,[512,1024,1536][n]),Jt.uWakeA.value.set(-420,-420,1100,0),this.rr=n?new Ie(4,4,{type:Fe,generateMipmaps:!1}):null,this.wa=Ku(n,x(d,!0),this.rr?.texture),this.wa.material.uniforms.uHgt.value=E,this.wa.material.uniforms.uRO.value=n?1:0,this.sc.add(this.wa),this.ships=new ko(v,Er(a,512,!1,m),Er(o,512,!1,m),n),this.sc.add(this.ships.g),this.fx=new Vo(x(l,!1),n),this.sc.add(this.fx.g);let T=[1024,2048,3072][n];if(this.sh=new Ie(T,T,{depthBuffer:!0}),this.sh.depthTexture=new Vn(T,T,xn),this.sh.depthTexture.compareFunction=br,this.sh.depthTexture.minFilter=this.sh.depthTexture.magFilter=ue,Jt.uSh.value=this.sh.depthTexture,Jt.uShP.value=1/T,this.sc2=new En,this.sc2.add(this.ships.sg),this.oc=new Cs(-1,1,1,-1,1,3e3),n)this.post();else{let w=new Set;this.sc.traverse(S=>{let g=S.material;!g||w.has(g)||!g.fragmentShader||(w.add(g),g.fragmentShader=g.fragmentShader.replace("void main(){",Qu.replace(/^/,"")+"void main_(){")+`
void main(){main_();`+(g.blending==Qi?"float k=clamp(max(o.a,max(o.r,max(o.g,o.b))),.001,1.);o.rgb=tone(o.rgb/k)*k;}":"o.rgb=tone(o.rgb);}"),g.needsUpdate=!0)})}this.size()}post(){let t="out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",e=(s,r)=>new on({glslVersion:ns,depthTest:!1,depthWrite:!1,vertexShader:t,fragmentShader:"precision highp float;in vec2 vU;out vec4 o;"+s,uniforms:r}),n={type:Fe,depthBuffer:!1};this.hd=new Ie(4,4,{type:Fe,samples:this.q>1?4:2}),this.bl=[0,1,2,3,4].map(()=>new Ie(4,4,n)),this.pq=new ne(new gi(2,2)),this.pq.frustumCulled=!1,this.ps=new En,this.ps.add(this.pq),this.pc=new xi,this.mD=e("uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);c+=texture(t,vU+px*vec2(-1.,-1.)).rgb+texture(t,vU+px*vec2(1.,-1.)).rgb+texture(t,vU+px*vec2(-1.,1.)).rgb+texture(t,vU+px*vec2(1.,1.)).rgb;c=min(c*.25,vec3(24.));float l=max(c.r,max(c.g,c.b));c*=th>0.?max(l-th,0.)/max(l,1e-3):1.;o=vec4(c,1.);}",{t:{value:null},px:{value:new Yt},th:{value:0}}),this.mU=e("uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture(t,vU).rgb*4.;for(int i=0;i<4;i++){vec2 d=vec2(i<2?1.:0.,i<2?0.:1.)*(i%2==0?1.:-1.);c+=texture(t,vU+d*px).rgb*2.;c+=texture(t,vU+px*vec2(i<2?1.:-1.,i%2==0?1.:-1.)).rgb;}o=vec4(c/16.,1.);}",{t:{value:null},px:{value:new Yt}}),this.mU.blending=ji,this.mU.transparent=!0,this.mF=e(Qu+"uniform sampler2D t,b;uniform float uT,fade;uniform vec2 px;void main(){vec3 c=texture(t,vU).rgb;c+=texture(b,vU).rgb*.055;vec2 q=vU-.5;c*=1.-dot(q,q)*.62;c=tone(c);c+=(fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453)-.5)*.016;o=vec4(c*fade,1.);}",{t:{value:null},b:{value:null},uT:Jt.uT,fade:{value:1},px:{value:new Yt}})}size(){let t=this.cv.clientWidth||innerWidth,e=this.cv.clientHeight||innerHeight,n=Math.min(devicePixelRatio||1,[1,1.5,2][this.q])*this.res;this.R.setPixelRatio(n),this.R.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix();let s=Math.max(2,t*n|0),r=Math.max(2,e*n|0);this.rr&&this.rr.setSize(s>>1,r>>1),this.hd&&(this.hd.setSize(s,r),this.bl.forEach((a,o)=>a.setSize(Math.max(2,s>>o+1),Math.max(2,r>>o+1))))}render(t,e){let n=this.R,s=this.cam,r=n.getContext();n.info.reset(),s.updateMatrixWorld(),s.matrixWorldInverse.copy(s.matrixWorld).invert(),this.sc.updateMatrixWorld();let a=Math.max(46,Math.min(560,e*.95)),o=Jt.uSun.value,c=this.oc,h=a*2/this.sh.width,u=Math.round(t.x/h/8)*h*8,d=Math.round(t.z/h/8)*h*8;c.left=c.bottom=-a,c.right=c.top=a,c.far=1600,c.position.set(u+o.x*800,o.y*800,d+o.z*800),c.lookAt(u,0,d),c.updateProjectionMatrix(),c.updateMatrixWorld(),Jt.uShM.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),this.ships.uv.uShV.value.copy(Jt.uShM.value);let l=Jt.uSh.value;if(Jt.uSh.value=null,n.setRenderTarget(this.sh),n.autoClear=!0,n.clear(),this.sc2.updateMatrixWorld(),n.render(this.sc2,c),Jt.uSh.value=l,this.rr){let f=this.mc||(this.mc=new $e);f.copy(s);let p=s.position,v=s.quaternion;f.position.set(p.x,-p.y,p.z),f.quaternion.set(-v.x,v.y,-v.z,v.w),f.scale.set(1,1,1),f.updateMatrixWorld(!0),f.projectionMatrix.copy(s.projectionMatrix);let x=f.projectionMatrix.elements,m=this.wa.material.uniforms;m.uRM.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse);let M=(this.over||[]).map(w=>w.visible);this.over?.forEach(w=>w.visible=!1),this.wa.visible=!1,this.sky.mesh.visible=!1,this.fx.g.visible=!0,this.ships.u.uClip.value=-.05,Jt.uLC.value=-.15,n.setClearColor(0,0),n.setRenderTarget(this.rr);let E=[];for(let w of this.tr.children)E.push(w.children[0].visible),w.children[0].visible=!1,w.children[1].visible=!0;for(let w in this.ships.B)this.ships.B[w].c[0].layers.set(1);let T=m.tR.value;m.tR.value=null,n.render(this.sc,f),m.tR.value=T,this.tr.children.forEach((w,S)=>{w.children[0].visible=E[S],w.children[1].visible=!E[S]});for(let w in this.ships.B)this.ships.B[w].c[0].layers.set(0);this.wa.visible=this.sky.mesh.visible=!0,this.over?.forEach((w,S)=>w.visible=M[S]),this.ships.u.uClip.value=-99,Jt.uLC.value=-999}if(n.setRenderTarget(this.hd||null),n.setClearColor(0,1),n.render(this.sc,s),this.hd){let f=(v,x)=>{this.pq.material=v,n.setRenderTarget(x),n.render(this.ps,this.pc)},p=this.hd;this.bl.forEach((v,x)=>{this.mD.uniforms.t.value=p.texture,this.mD.uniforms.px.value.set(.5/p.width*1,.5/p.height),this.mD.uniforms.th.value=x?0:1.15,f(this.mD,v),p=v}),n.autoClear=!1;for(let v=4;v>0;v--)this.mU.uniforms.t.value=this.bl[v].texture,this.mU.uniforms.px.value.set(1/this.bl[v].width,1/this.bl[v].height),f(this.mU,this.bl[v-1]);n.autoClear=!0,this.mF.uniforms.t.value=this.hd.texture,this.mF.uniforms.b.value=this.bl[0].texture,f(this.mF,null)}}},Qu=`vec3 tone(vec3 x){x*=.98;mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);x=clamp(b*x,0.,1.);return pow(x,vec3(1./2.2));}
`;var gx=.00980392156862745,ks=510,xx=.25,Rr=i=>10+i*gx,td=.5144;function Cr(i,t="hist"){return t=="none"&&(i=Math.min(i,11.2)),t=="slack"?0:i<12.8?8.3*td*Math.sin(Math.PI*(i-6.6)/6.2):-9.9*td*Math.sin(Math.PI*(i-12.8)/6.3)}var Te={panok:{len:28,wid:10,hp:100,v:2.5,tau:7,turn:.085,crew:120,def:3.2,prot:.94},flag:{len:28,wid:10,hp:145,v:2.6,tau:7,turn:.09,crew:125,def:4.6,prot:.969},seki:{len:22,wid:5.6,hp:34,v:3.3,tau:5,turn:.062,crew:70,def:1,prot:.35},ata:{len:34,wid:11,hp:95,v:2.1,tau:10,turn:.03,crew:160,def:1.5,prot:.55},small:{len:12,wid:3.2,hp:13,v:3.7,tau:3,turn:.12,crew:26,def:.6,prot:.15},civil:{len:11,wid:3.6,hp:12,v:1.8,tau:4,turn:.1,crew:8,def:.5,prot:.1}},vx=[[2300,1950],[1650,1660],[1e3,1090],[720,690],[370,350],[0,0],[-350,-330],[-710,-670],[-1070,-1010],[-1430,-1350],[-1900,-1780],[-2900,-2500],[-4200,-3300]],_x=[[-1200,-1300],[-1900,-1780],[-2500,-2260],[-3100,-2650],[-3700,-3030],[-4300,-3420],[-4800,-3800]];function ed(i,t){let e=[0];for(let s=1;s<i.length;s++)e.push(e[s-1]+Math.hypot(i[s][0]-i[s-1][0],i[s][1]-i[s-1][1]));let n=e[t];return{P:i,S:e.map(s=>s-n)}}var bc={strait:ed(vx,5),open:ed(_x,2)};function Wn(i,t,e=0,n=[0,0,0,0]){let{P:s,S:r}=i,a=1;for(;a<s.length-1&&r[a]<t;)a++;let o=r[a]-r[a-1],c=(t-r[a-1])/o,h=(s[a][0]-s[a-1][0])/o,u=(s[a][1]-s[a-1][1])/o;return n[0]=s[a-1][0]+h*c*o-u*e,n[1]=s[a-1][1]+u*c*o+h*e,n[2]=h,n[3]=u,n}function Mc(i,t,e){let{P:n,S:s}=i,r=1e18,a=0,o=0;for(let c=1;c<n.length;c++){let h=n[c][0]-n[c-1][0],u=n[c][1]-n[c-1][1],d=Math.hypot(h,u),l=((t-n[c-1][0])*h+(e-n[c-1][1])*u)/(d*d);l=Math.max(c==1?-9:0,Math.min(c==n.length-1?9:1,l));let f=t-n[c-1][0]-h*l,p=e-n[c-1][1]-u*l,v=f*f+p*p;v<r&&(r=v,a=s[c-1]+l*d,o=(-f*u+p*h)/d)}return[a,o]}var Sc=i=>{for(;i>Math.PI;)i-=6.283185307;for(;i<-Math.PI;)i+=6.283185307;return i},Ir=class{constructor(t,e={}){this.land=t,this.o={mode:"rule",seed:1,joseon:13,japan:133,tide:"hist",place:"strait",guns:!0,join:!0,diff:1,...e},this.R=bc[this.o.place],this.rs=this.o.seed*7919+13|0,this.t=0,this.ev=[],this.ships=[],this.jm=100,this.done=null,this.lost=[0,0],this.brk=0,this.log={},this.f=[0,0],this.q=[0,0,0,0];let n=this.LS=this.o.place=="open"?1050:900;this.vor=this.o.place=="strait"?[[-95,-150,34,1],[-230,-150,28,-1],[-300,-420,38,-1],[-520,-430,32,1],[95,190,30,1],[250,130,26,-1],[-640,-760,42,1],[-60,60,22,-1]]:[];let s=this.o.joseon;for(let o=0;o<s;o++){let c=o==0,h=c?0:(o-s/2)*Math.min(62,760/s)+(o>=s/2?0:-0),u=this.o.mode=="hist"&&!c,d=Wn(this.R,c?n-60:u&&o==s>>1?n+185:u&&o==(s>>1)+1?n+235:n+330+o%2*26,c?0:h);this.add(c?"flag":"panok",1,d[0],d[1],Math.atan2(d[3],-d[2]),{slot:h,name:c?"\uB300\uC7A5\uC120(\uC774\uC21C\uC2E0)":o==s>>1?"\uC548\uC704\uC758 \uBC30":o==(s>>1)+1?"\uAE40\uC751\uD568\uC758 \uBC30":"\uD310\uC625\uC120",role:c?"flag":o==s>>1?"an":o==(s>>1)+1?"kim":"line",mor:c?100:35})}let r=this.o.japan,a=0;for(let o=0;o<r;o++){let c=o>=r-10?"small":o>24&&o%19==7?"ata":"seki",h=this.o.place=="open",u=h?15:5,d=a/u|0,l=a%u-(u-5)/2;a++;let f=(h||this.o.mode=="hist"?430:210)-d*47-this.r()*14,p=f>-1300?26:40,v=Wn(this.R,f,(l-2)*p+(this.r()-.5)*9);this.add(c,0,v[0],v[1],Math.atan2(-v[3],v[2]),{slot:(l-2)*p,mor:70+this.r()*25,bo:this.o.mode=="hist"?1.35:1,name:o==11?"\uB9C8\uB2E4\uC2DC\uC758 \uBC30":c=="ata"?"\uC544\uD0C0\uCF00\uBD80\uB124":c=="small"?"\uACE0\uBC14\uC57C":"\uC138\uD0A4\uBD80\uB124",role:o==11?"boss":o<30?"van":"main",agg:this.r()})}this.ships.forEach(o=>o.v=o.sd?0:2),this.tide=Cr(Rr(0),this.o.tide)*1.18*(this.o.place=="open"?.8:1)}r(){let t=this.rs+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}add(t,e,n,s,r,a){let o=Te[t];this.ships.push({id:this.ships.length,kind:t,sd:e,x:n,z:s,h:r,v:0,vx:0,vz:0,hp:o.hp,crew:1,mor:80,st:"ok",tt:0,anc:e==1,rl:[this.r()*6,this.r()*6,this.r()*4],ar:this.r()*2,fire:0,ph:this.r()*6.28,oar:0,sail:0,roll:0,grap:-1,ord:null,seed:this.r(),aim:-1,act:0,kills:0,...a})}emit(t,e){this.ev.push({type:t,t:this.t,...e})}flowAt(t,e,n){this.land.flow(t,e,n);let s=this.tide;n[0]*=s,n[1]*=s;for(let r of this.vor){let a=r[3]*this.vs,o=t-r[0],c=e-r[1],h=Math.hypot(o,c)/r[2];if(h<2.5){let u=Math.exp(-h*h*.9)*1.2*a/r[2];n[0]-=c*u,n[1]+=o*u}}return n}depth(t,e){return-this.land.raw(t,e)}get alive(){return this.ships.filter(t=>t.sd==0&&t.st=="ok").length}script(){let t=this.t,e=this.log,n=(a,o)=>t>=o&&!e[a]?(e[a]=1,!0):!1,s=this.ships.filter(a=>a.sd==1),r=this.LS;if(n("call",162)){let a=s[0];this.emit("signal",{id:a.id})}if(n("an",164)&&s.forEach(a=>{a.role=="an"&&(a.ord={s:r-95,l:-58},a.mor=90,a.anc=!1,a.bo=2.1)}),n("kim",172)&&s.forEach(a=>{a.role=="kim"&&(a.ord={s:r-70,l:78},a.mor=90,a.anc=!1,a.bo=2)}),n("ant",180)){let a=s.find(o=>o.role=="an");this.ant=this.ships.filter(o=>!o.sd&&o.st=="ok"&&o.role!="boss"&&o.kind=="seki"&&o.grap<0).sort((o,c)=>Math.hypot(o.x-a.x,o.z-a.z)-Math.hypot(c.x-a.x,c.z-a.z)).slice(0,5).map(o=>o.id);for(let[o,c]of this.ant.entries()){let h=this.ships[c];h.ap=[[-9,1],[-7,-1],[6,1],[8,-1],[-24,.1]][o],h.aim=a.id,h.agg=.05,h.grap=-1,h.bo=3}}if(n("ant1",256)&&this.felled(0),n("ant2",262)&&this.felled(1),n("ant3",268)&&this.felled(2),n("help",228)&&(s[0].ord={s:r-90,l:-18}),n("all",286)&&s.forEach((a,o)=>{a.role=="line"&&(a.ord={s:r-20+o%2*16,l:a.slot},a.mor=85,a.anc=!1)}),n("boss",276)){let a=this.ships.find(o=>o.role=="boss");a&&a.st=="ok"&&(a.hp=0,this.kill(a,s[0].id)),this.jm-=18,this.emit("boss",{x:a.x,z:a.z,id:a.id})}n("turn",300)&&this.emit("turn",{}),n("charge",352)&&(s.forEach((a,o)=>{a.ord={s:r-420-o%3*30,l:a.slot*.62},a.bo=1.5,a.anc=!1,a.mor=100}),this.emit("charge",{})),n("rout",372)&&(this.jm=0,this.ships.forEach(a=>{a.bo=a.sd?1.7:2.1+a.seed*.4}),this.emit("rout",{})),n("press",412)&&s.forEach((a,o)=>{a.ord={s:r-760-o%3*40,l:a.slot*.4}})}call(t=3){let e=this.ships.filter(r=>r.sd==1&&r.st=="ok"&&!r.join&&r.kind!="flag"),n=["an","kim"];e.sort((r,a)=>n.includes(a.role)-n.includes(r.role)||Math.abs(r.slot)-Math.abs(a.slot));let s=e.slice(0,t);return s.forEach((r,a)=>{r.join=1,r.mor=Math.max(85,r.mor),r.anc=!1,r.ord={s:this.LS-24+a%2*18,l:r.slot}}),this.emit("signal",{id:0}),s}order(t,e){let n=0,s=t.map(r=>this.ships[r]).filter(r=>r&&r.st=="ok"&&(r.join||r.kind=="flag"));s.sort((r,a)=>r.slot-a.slot);for(let r of s){let a=n-(s.length-1)/2;if(e.x!==void 0){let[o,c]=Mc(this.R,e.x,e.z);r.ord={s:o+n%2*10,l:c+a*48}}else if(e.d!==void 0){let[o,c]=Mc(this.R,r.x,r.z);r.ord={s:o-e.d,l:e.d?c*(e.d>0?.92:1):c}}else e.line!==void 0&&(r.ord={s:this.LS-e.line+n%2*14,l:a*52});r.anc=!1,n++}return s.length}felled(t){let e=this.ships[this.ant?.[t]];e&&e.st=="ok"&&(e.hp=0,this.kill(e,0))}cap(){if(this.o.mode!="hist")return!0;let t=this.t,e=t<110?3:t<160?6:t<230?10:t<300?14:t<360?18:t<450?28:31;return this.lost[0]<e}kill(t,e){if(t.st=="ok"){t.st="sink",t.tt=0,this.lost[t.sd]++,e>=0&&this.ships[e]&&this.ships[e].kills++,t.sd==0?(this.jm-=this.o.mode=="hist"?0:(t.role=="boss"?14:this.o.mode=="cmd"?1.15:1.75)*133/this.o.japan,t.role=="boss"&&this.o.mode!="hist"&&this.emit("boss",{x:t.x,z:t.z,id:t.id})):(this.ships.forEach(n=>{n.sd==1&&(n.mor-=t.kind=="flag"?45:9)}),t.kind=="flag"&&this.emit("flaglost",{})),this.emit("sink",{id:t.id,x:t.x,z:t.z});for(let n of this.ships)n.grap==t.id&&(n.grap=-1)}}step(){let t=xx,e=Rr(this.t);this.tide=Cr(e,this.o.tide)*1.18*(this.o.place=="open"?.8:1),this.vs=Math.min(3,Math.abs(this.tide)*.62)*Math.sign(this.tide||1),this.o.mode=="hist"&&this.script();let n=this.ships,s=n.filter(l=>l.st=="ok"),r=s.filter(l=>l.sd==1),a=s.filter(l=>l.sd==0),o=this.o.mode=="hist";if(!o){for(let l of r)l.role!="flag"&&this.o.mode=="rule"&&this.o.join&&this.t>(l.role=="an"?150:l.role=="kim"?160:225+l.id%12*4)&&!l.ord&&(l.ord={s:this.LS-20+l.id%2*18,l:l.slot},l.anc=!1,l.mor=Math.max(l.mor,80)),l.mor<12&&!l.flee&&(l.flee=1,l.ord={s:this.LS+1500,l:l.slot},l.anc=!1);if(this.o.mode=="rule"&&this.jm<34&&!this.log.chg){this.log.chg=1;for(let l of r)l.ord={s:this.LS-430,l:l.slot*.6}}this.jm-=t*(this.tide<0?(this.o.place=="open"?.012:.085)*Math.min(1,-this.tide/2):-.004),this.jm<=24&&!this.log.rout&&(this.log.rout=1,this.emit("rout",{}))}let c=o?this.log.rout:this.log.rout,h=60,u=new Map;for(let l of s){let f=(l.x/h|0)*4096+(l.z/h|0);(u.get(f)||u.set(f,[]).get(f)).push(l)}let d=new Map;for(let l of a)l.aim>=0&&d.set(l.aim,(d.get(l.aim)||0)+1);for(let l of s){let f=Te[l.kind],p=0,v=0,x=0,m=null,[M,E]=Mc(this.R,l.x,l.z);if(l.ps=M,l.sd==1){let U=l.ord||{s:l.kind=="flag"?this.LS-60:this.LS+330+l.id%2*26,l:l.kind=="flag"?0:l.slot},q=U.x!==void 0?[U.x,U.z]:Wn(this.R,U.s,U.l,this.q);p=q[0]-l.x,v=q[1]-l.z;let tt=Math.hypot(p,v);if(tt>16)x=f.v*(l.bo||1)*Math.min(1,tt/40)*(l.flee?1.1:1),l.anc=!1;else{l.anc=!0,x=0;let Q=null,Rt=330;for(let H of a){let rt=Math.hypot(H.x-l.x,H.z-l.z);rt<Rt&&(Rt=rt,Q=H)}if(Q){let H=Math.atan2(-(Q.z-l.z),Q.x-l.x);m=Sc(H-l.h)>0?H-1.35:H+1.35}else{let H=Wn(this.R,M,0,this.q);m=Math.atan2(H[3],-H[2])}}}else if(c){let U=Wn(this.R,M-130,E*.6+l.slot*.3,this.q);if(p=U[0]-l.x,v=U[1]-l.z,x=f.v*1.35,l.grap=-1,l.aim=-1,M<-1450||this.o.place=="open"&&M<-520){l.st="gone";continue}}else{let U=null,q=1e9;if(l.aim>=0){let tt=n[l.aim];(tt.st!="ok"||Math.hypot(tt.x-l.x,tt.z-l.z)>420)&&(l.aim=-1)}if(l.aim<0&&!(this.o.place=="open"&&l.agg>.62)&&(l.id*7+Math.round(this.t*4))%8==0)for(let tt of r){let Q=Math.hypot(tt.x-l.x,tt.z-l.z)+(d.get(tt.id)||0)*34;Q<q&&Q<560&&(q=Q,U=tt)}if(U){let tt=this.o.place=="open"?15:U.kind=="flag"?13:9;(d.get(U.id)||0)<tt&&(l.aim=U.id,d.set(U.id,(d.get(U.id)||0)+1))}if(l.aim>=0){let tt=n[l.aim],Q=tt.x-l.x,Rt=tt.z-l.z,H=Math.hypot(Q,Rt),rt=l.agg<(o?.3:.36)*this.o.diff&&(!o||this.t<330),ht=rt?0:46+l.seed*70;if(H>ht+8||rt){let St=l.seed*6.283,lt=rt?Math.min(11,H*.3):ht*.8;if(l.ap&&this.t<330){let Pt=Math.cos(tt.h),ae=-Math.sin(tt.h),Tt=(Te[tt.kind].wid+Te[l.kind].wid)*.5+.6,Wt=Q+Pt*l.ap[0]-ae*Tt*l.ap[1],te=Rt+ae*l.ap[0]+Pt*Tt*l.ap[1],Ot=Math.hypot(Wt,te);p=Wt,v=te,x=Ot<2.5?0:Pt&&Te.seki.v*l.bo*Math.min(1,Ot/26),Ot<9&&(m=tt.h+(l.ap[0]>0?Math.PI:0))}else p=Q+Math.cos(St)*lt*(rt?.6:1),v=Rt+Math.sin(St)*lt*(rt?.6:1),x=f.v*(l.bo||1)*(rt?1:Math.min(1,(H-ht)/50))}else m=Math.atan2(-Rt,Q)+(l.seed>.5?1.1:-1.1),x=.5}else{let tt=M>this.LS+80,Q=this.o.place=="open",Rt=!Q&&!tt&&M>this.LS-330&&r.some(rt=>Math.abs(rt.ps-M)<420),H=Wn(this.R,M+110,Q?E+(l.slot>0?1:-1)*Math.max(0,620-Math.abs(E))*.25:Math.max(-150,Math.min(150,E*.75+l.slot*.4)),this.q);if(p=H[0]-l.x,v=H[1]-l.z,x=Rt?.6:f.v*(Q?1:.8),M>this.LS+(Q?520:900)){l.st="gone",this.brk++,this.jm+=2;continue}}}let T=this.flowAt(l.x,l.z,this.f),w=l.h,S=Math.hypot(p,v)||1,g=p/S*x,b=v/S*x;x>0&&!(l.sd==0&&l.aim<0)&&(g-=T[0]*.75,b-=T[1]*.75);let N=this.depth(l.x,l.z);if(N<4.5){let q=this.depth(l.x+26,l.z)-this.depth(l.x-26,l.z),tt=this.depth(l.x,l.z+26)-this.depth(l.x,l.z-26),Q=Math.hypot(q,tt)||1,Rt=(4.5-N)*.9;g+=q/Q*Rt,b+=tt/Q*Rt,N<2.2&&(l.x+=q/Q*t*4,l.z+=tt/Q*t*4)}let C=l.x/h|0,P=l.z/h|0;for(let U=C-1;U<=C+1;U++)for(let q=P-1;q<=P+1;q++){let tt=u.get(U*4096+q);if(tt)for(let Q of tt){if(Q===l)continue;let Rt=l.x-Q.x,H=l.z-Q.z,rt=Math.hypot(Rt,H)||.1,ht=Te[Q.kind],St=Math.abs(Math.cos(l.h)*Rt-Math.sin(l.h)*H)/rt,lt=Math.abs(Math.cos(Q.h)*Rt-Math.sin(Q.h)*H)/rt,Pt=f.wid*.5+(f.len-f.wid)*.5*St*St,ae=ht.wid*.5+(ht.len-ht.wid)*.5*lt*lt,Tt=Pt+ae;if(rt<Tt+15&&Q.sd==l.sd&&!l.ap){let Wt=(Tt+15-rt)/15*1.5;g+=Rt/rt*Wt,b+=H/rt*Wt}if(rt<Tt){let Wt=f.len*f.wid,te=ht.len*ht.wid,Ot=(Tt-rt)*te/(Wt+te)*.55;l.x+=Rt/rt*Ot,l.z+=H/rt*Ot;let xe=Math.hypot(l.vx-Q.vx,l.vz-Q.vz);Q.sd!=l.sd?(l.sd==0&&l.grap<0&&l.agg<.4&&!c&&(l.grap=Q.id,l.kind!="small"&&this.emit("grap",{id:l.id,to:Q.id})),l.sd==0&&Q.kind!="civil"&&xe>1.6&&this.r()<.05*t*xe&&(l.hp-=9,this.emit("crash",{x:(l.x+Q.x)/2,z:(l.z+Q.z)/2}),l.hp<=0&&this.cap()&&this.kill(l,Q.id))):l.sd==0&&l.id<Q.id&&xe>1.4&&this.tide<0&&Math.hypot(T[0],T[1])>1&&this.r()<.05*t&&(l.hp-=6,Q.hp-=6,this.emit("crash",{x:(l.x+Q.x)/2,z:(l.z+Q.z)/2}),l.hp<=0&&this.cap()&&this.kill(l,-1))}}}if(l.st!="ok")continue;let V=Math.hypot(g,b);(V>.12&&m===null||V>1.2)&&(w=Math.atan2(-b,g)),m!==null&&V<=1.2&&(w=m);let L=Sc(w-l.h),z=!1;l.anc&&m===null&&(V=0);let W=f.turn*(.55+.45*Math.min(1,Math.abs(l.v)/2));l.h=Sc(l.h+Math.max(-W*t,Math.min(W*t,L*.8*t)));let $=Math.min(V,f.v*(l.bo||1)*1.12)*Math.max(-.15,Math.cos(L));if(l.anc&&($=Math.min($,.4)*0),l.grap>=0){let U=n[l.grap];if(U.st!="ok")l.grap=-1;else{let q=U.x-l.x,tt=U.z-l.z,Q=Math.hypot(q,tt);Q>34&&(l.grap=-1),l.ap||($=Q>13?1:0)}}l.v+=($-l.v)*t/f.tau*1.8;let F=l.anc||l.grap>=0?.04:1;l.vx=Math.cos(l.h)*l.v+T[0]*F,l.vz=-Math.sin(l.h)*l.v+T[1]*F,l.x+=l.vx*t,l.z+=l.vz*t;let K=.5+Math.abs(l.v)*.75+(l.anc?0:Math.hypot(T[0],T[1])*.2);l.oar+=((l.v>.35||!l.anc?Math.min(1,.45+l.v*.28):0)-l.oar)*t*.8,l.ph+=K*t*(l.oar>.05?1.5:.2),l.sail+=((l.sd==0?c||l.aim<0&&this.t<60&&l.ps<this.LS-420?1:0:this.t<14||c&&l.v>1?1:0)-l.sail)*t*.22,l.roll*=1-t*1.2,l.act=Math.max(0,l.act-t*.1),l.fire>0&&(l.hp-=t*(l.sd?.25:1.25)*l.fire,l.fire+=t*(l.sd?-.12:.035),l.fire>1&&(l.fire=1),l.fire<0&&(l.fire=0),l.hp<=0&&(this.cap()?this.kill(l,l.fb??-1):(l.hp=5,l.fire=0)))}for(let l of r){if(l.st!="ok")continue;let f=this.o.guns,p=null,v=1e9;for(let w=0;w<3;w++)l.rl[w]-=t*(this.drum>this.t?1.7:1)*(o&&l.kind=="flag"&&this.t<230?1.8:1);l.ar-=t*(this.drum>this.t?1.7:1);let x=Math.cos(l.h),m=-Math.sin(l.h),M=[null,null,null],E=[1e9,1e9,1e9],T=l.foc??-1;for(let w of a){if(w.st!="ok")continue;let S=w.x-l.x,g=w.z-l.z,b=Math.hypot(S,g);if(b<v&&(v=b,p=w),b>360)continue;let N=(S*x+g*m)/b,C=(-S*m+g*x)/b,P=N>.8?2:C>.45?0:C<-.45?1:-1;if(P<0)continue;let V=b*(w.id==T?.2:1)*(w.kind=="ata"?.8:1);V<E[P]&&(E[P]=V,M[P]=w)}if(f)for(let w=0;w<3;w++){let S=M[w];if(!S||l.rl[w]>0)continue;l.rl[w]=(w==2?15:12)+this.r()*5;let g=w==2?2:6;l.act=1,l.roll+=(w==0?-1:w==1?1:0)*.035;for(let b=0;b<g;b++){let N=Math.hypot(S.x-l.x,S.z-l.z),C=this.r()<((o?.6:.44)*(1-N/400)+.04)*(S.kind=="small"?.7:1)*(c&&!o?.22:1),P=w==2?13:[-7.8,-5.5,.2,2.4,4.6,6.8][b],V=w==2?(b-.5)*3.4:w==0?5.2:-5.2,L=w==2||this.r()<.14;this.emit("shot",{id:l.id,to:S.id,dl:b*.22+this.r()*.16,lx:P,lz:V,hit:C,big:L,sx:this.r()-.5,sz:this.r()-.5,k:w}),C&&(S.hp-=(L?15:5.6)*(.7+this.r()*.6)*(S.kind=="ata"?.8:1),S.crew-=.035+this.r()*.05,S.mor-=2,this.r()<.035&&(S.fire=Math.max(S.fire,.3),S.fb=l.id))}S.hp<=0&&(this.cap()?this.kill(S,l.id):S.hp=6+this.r()*8)}if(p&&v<150&&l.ar<=0){l.ar=1.1+this.r()*1.3,l.act=1;let w=this.r()<.3;this.emit("arrow",{id:l.id,to:p.id,n:w?5:9,fire:w}),p.crew-=.012*(1-Te[p.kind].prot)*(1.2-v/190)*3,w&&this.r()<.17&&(p.fire=Math.max(p.fire,.25),p.fb=l.id,this.emit("ignite",{id:p.id})),p.crew<.12&&this.cap()?this.kill(p,l.id):p.crew=Math.max(p.crew,.1)}}for(let l of a){if(l.st!="ok"||l.aim<0)continue;let f=n[l.aim];if(f.st!="ok")continue;let p=Math.hypot(f.x-l.x,f.z-l.z);if(l.ar-=t,p<115&&l.ar<=0&&(l.ar=3.4+this.r()*3.2,l.act=1,this.emit("gun",{id:l.id,to:f.id,n:l.kind=="small"?3:8}),f.crew-=(1-Te[f.kind].prot)*.034*(1.25-p/140)*l.crew*this.o.diff*(o?.5:1.12),f.mor-=.18,f.act=Math.max(f.act,.6),this.r()<.12&&(f.hp-=1.2*this.o.diff)),l.grap==f.id){let v=l.crew*(l.kind=="ata"?2:l.kind=="small"?.4:1)*t*.0125*this.o.diff*(o?.45:1);f.crew-=v/Te[f.kind].def,f.mor-=t*.12,l.crew-=t*.0125*f.crew*Te[f.kind].def*.42,l.act=f.act=1,l.crew<.15&&(this.cap()?this.kill(l,f.id):l.crew=.3)}(f.crew<.22&&!o||f.hp<=0&&!o)&&this.kill(f,-1)}for(let l of n)l.st=="sink"&&(l.tt+=t,this.flowAt(l.x,l.z,this.f),l.vx=this.f[0]*.8,l.vz=this.f[1]*.8,l.x+=l.vx*t,l.z+=l.vz*t,l.oar*=.97,l.v*=.97,l.tt>46&&(l.st="gone"));if(this.t+=t,!this.done){let l=n.filter(v=>v.sd==1&&v.st=="ok"),f=n[0].st=="ok",p=this.alive;o?this.t>=ks&&(this.done="win"):!f||l.length<this.o.joseon*.4?this.done="lose":this.brk>=25?this.done="break":c&&(p<8||this.t-(this.rt??=this.t)>95)?this.done="win":this.t>=ks&&(this.done=c||this.jm<45?"win":"hold")}}snap(){return JSON.stringify({s:this.ships,t:this.t,rs:this.rs,jm:this.jm,lost:this.lost,brk:this.brk,log:this.log,rt:this.rt})}load(t){let e=JSON.parse(t);this.ships=e.s,this.t=e.t,this.rs=e.rs,this.jm=e.jm,this.lost=e.lost,this.brk=e.brk,this.log=e.log,this.rt=e.rt,this.done=null,this.ev=[],this.tide=Cr(Rr(this.t),this.o.tide)*1.18,this.vs=Math.min(3,Math.abs(this.tide)*.62)*Math.sign(this.tide||1)}};var Ho=class{constructor(){this.on=!1,this.vol=.8,this.last={}}start(){if(this.c){this.c.resume(),this.on=!0;return}let t=this.c=new(window.AudioContext||window.webkitAudioContext);this.m=t.createGain(),this.m.gain.value=this.vol;let e=t.createDynamicsCompressor();e.threshold.value=-20,e.ratio.value=6,e.attack.value=.004,e.release.value=.22;let n=t.createBiquadFilter();n.type="highpass",n.frequency.value=48;let s=t.createWaveShaper(),r=new Float32Array(1025);for(let f=0;f<1025;f++){let p=f/512-1;r[f]=Math.tanh(p*1.5)*.93/Math.tanh(1.5)}s.curve=r,this.m.connect(n).connect(e).connect(s).connect(t.destination);let a=t.sampleRate*3,o=this.nb=t.createBuffer(1,a,t.sampleRate),c=o.getChannelData(0);for(let f=0;f<a;f++)c[f]=Math.random()*2-1;let h=t.createBuffer(2,t.sampleRate*2.4,t.sampleRate);for(let f=0;f<2;f++){let p=h.getChannelData(f);for(let v=0;v<p.length;v++)p[v]=(Math.random()*2-1)*Math.pow(1-v/p.length,3.2)}this.rv=t.createConvolver(),this.rv.buffer=h;let u=t.createGain();u.gain.value=.38,this.rv.connect(u).connect(this.m);let d=(f,p,v,x="bandpass")=>{let m=t.createBufferSource();m.buffer=o,m.loop=!0,m.playbackRate.value=.7+Math.random()*.4;let M=t.createBiquadFilter();M.type=x,M.frequency.value=f,M.Q.value=p;let E=t.createGain();return E.gain.value=v,m.connect(M).connect(E).connect(this.m),m.start(0,Math.random()*2),{fl:M,a:E}};this.sea=d(420,.4,.05),this.roar=d(160,.5,0),this.hiss=d(2600,.5,.008),this.wind=d(300,2,.012);let l=[73.4,110,146.8].map((f,p)=>{let v=t.createOscillator();v.type=p?"sine":"triangle",v.frequency.value=f;let x=t.createGain();return x.gain.value=0,v.connect(x).connect(this.rv),x.connect(this.m),v.start(),x});this.dr=l,this.beat=t.currentTime+.5,this.bn=0,this.on=!0}set(t){this.vol=t,this.m&&this.m.gain.setTargetAtTime(t,this.c.currentTime,.05)}g(t,e,n,s){let r=this.c.createGain();return r.gain.setValueAtTime(0,s),r.gain.linearRampToValueAtTime(n,s+t),r.gain.exponentialRampToValueAtTime(8e-4,s+t+e),r}noise(t,e,n,s,r,a=0,o="lowpass",c=.6){let h=this.c,u=h.createBufferSource();u.buffer=this.nb;let d=h.createBiquadFilter();d.type=o,d.frequency.setValueAtTime(e,t),d.frequency.exponentialRampToValueAtTime(n,t+s);let l=this.g(.004,s,r,t),f=h.createStereoPanner();if(f.pan.value=a,u.connect(d).connect(l).connect(f).connect(this.m),c){let p=h.createGain();p.gain.value=c,f.connect(p).connect(this.rv)}u.start(t,Math.random()*2,s+.1)}tone(t,e,n,s,r,a="sine",o=.004,c=.4){let h=this.c,u=h.createOscillator();u.type=a,u.frequency.setValueAtTime(e,t),u.frequency.exponentialRampToValueAtTime(n,t+s*.6);let d=this.g(o,s,r,t);if(u.connect(d).connect(this.m),c){let l=h.createGain();l.gain.value=c,d.connect(l).connect(this.rv)}u.start(t),u.stop(t+s+o+.05)}ok(t,e){let n=this.c.currentTime;return n-(this.last[t]||-9)<e?!1:(this.last[t]=n,!0)}ev(t,e,n){if(!this.on)return;let s=this.c.currentTime+Math.min(1.2,e/340),r=1/(1+e/95),a=1/(1+e/260);if(t=="cannon"&&this.ok(t,.05)&&(this.noise(s,4200*a+500,240,1.5,1.5*r,n,"lowpass",1.1),this.noise(s+.01,900,320,.8,.9*r,n,"bandpass",.8),this.tone(s,128,42,.7,.5*r),e<200&&this.noise(s,2600,1200,.14,.8*r,n,"highpass",.3)),t=="gun"&&this.ok(t,.07))for(let o=0;o<4;o++)this.noise(s+Math.random()*.5,4200*a+500,420,.17,.55*r,n+(Math.random()-.5)*.3,"lowpass",.7);if(t=="arrow"&&e<150&&this.ok(t,.25)&&this.noise(s,3800,1300,.3,.16*r,n,"bandpass",.2),t=="splash"&&this.ok(t,.09)&&this.noise(s,1600*a+300,320,1.1,.5*r,n,"lowpass",.3),t=="crash"&&this.ok(t,.12)){this.noise(s,1300*a+200,140,.5,.8*r,n,"lowpass",.5);for(let o=0;o<4;o++)this.noise(s+.03+Math.random()*.25,2600,700,.05,.45*r,n,"bandpass",.3)}if(t=="horn")for(let[o,c,h]of[[0,196,1.5],[1.6,233,.8],[2.3,196,2.2]])this.tone(this.c.currentTime+o,c*.97,c,h,.26,"sawtooth",.12,1),this.tone(this.c.currentTime+o,c*1.5,c*1.503,h,.12,"triangle",.15,1);if(t=="gong"){let o=this.c.currentTime;for(let[c,h]of[[118,.3],[187,.18],[263,.12],[391,.07]])this.tone(o,c*1.01,c,4.5,h,"sine",.01,1)}}tick(t,e,n){if(!this.on)return;let s=this.c.currentTime,r=(o,c,h=.6)=>o.setTargetAtTime(c,s,h),a=Math.max(.12,1/(1+n/160));for(r(this.sea.a.gain,.09+.15*a),r(this.roar.a.gain,.34*a*Math.min(1,t/4.5)),r(this.hiss.a.gain,(.02+.07*Math.min(1,t/4.5))*a),r(this.roar.fl.frequency,120+t*46),r(this.dr[0].gain,.03+.03*e,2),r(this.dr[1].gain,.024*e,2),r(this.dr[2].gain,.018*e,2);this.beat<s+.15;){let o=this.beat,c=this.bn++%8;if(e>.12){let h=e>.6?[1,0,.45,.55,.9,0,.6,.35]:[1,0,0,.4,.7,0,0,0];h[c]&&(this.tone(o,150,82,.42,.2*h[c]*e,"triangle",.003,.7),this.noise(o,1500,300,.13,.34*h[c]*e,0,"lowpass",.5))}this.beat+=e>.6?.26:.4}this.beat<s&&(this.beat=s+.1)}};var Xn=[{t:0,name:"\uC801\uC120 133\uCC99",cap:[[1,8,"1597\uB144 9\uC6D4 16\uC77C \uC544\uCE68, \uC77C\uBCF8 \uBC30 133\uCC99\uC774 \uC6B8\uB3CC\uBAA9\uC73C\uB85C \uB4E4\uC5B4\uC635\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[9,17,"\uC6B8\uB3CC\uBAA9\uC740 \uAC00\uC7A5 \uC881\uC740 \uACF3\uC774 300m\uCBE4 \uB418\uB294 \uBC14\uB2F7\uAE38\uC785\uB2C8\uB2E4. \uBB3C\uC774 \uC881\uC740 \uD2C8\uC73C\uB85C \uBAB0\uB824 \uAC15\uBB3C\uCC98\uB7FC \uBE60\uB974\uAC8C \uD750\uB985\uB2C8\uB2E4.","\uC2E4\uC81C \uC9C0\uD615 \uC790\uB8CC"],[18,27,"\uC9C0\uAE08 \uBB3C\uC0B4\uC740 \uBD81\uC11C\uCABD, \uACE7 \uC870\uC120 \uC218\uAD70 \uCABD\uC73C\uB85C \uD750\uB985\uB2C8\uB2E4. \uC77C\uBCF8 \uBC30\uB4E4\uC774 \uBB3C\uC0B4\uC744 \uD0C0\uACE0 \uBE60\uB974\uAC8C \uB2E4\uAC00\uC635\uB2C8\uB2E4.","\uC870\uB958 \uCD94\uC0B0 \uC5F0\uAD6C"],[28,38,"\uBB3C\uAE38\uC774 \uB05D\uB098\uB294 \uACF3\uC5D0 \uC870\uC120 \uBC30 13\uCC99\uC774 \uAE30\uB2E4\uB9BD\uB2C8\uB2E4. \uADF8\uC911 \uD55C \uCC99\uB9CC \uC55E\uC73C\uB85C \uB098\uC640 \uC788\uC2B5\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"]]},{t:40,name:"\uB300\uC7A5\uC120 \uD640\uB85C \uB098\uC11C\uB2E4",cap:[[1,9,"\uC774\uC21C\uC2E0\uC774 \uD0C4 \uB300\uC7A5\uC120\uC785\uB2C8\uB2E4. \uB2E4\uB978 \uBC30\uB4E4\uC740 \uAC81\uC744 \uBA39\uACE0 \uBA40\uB9AC \uBB3C\uB7EC\uB098 \uC788\uC2B5\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[12,20,"\u201C\uC801\uC758 \uBC30\uAC00 \uB9CE\uC544\uB3C4 \uC6B0\uB9AC \uBC30\uB97C \uBC14\uB85C \uB36E\uCE58\uC9C0\uB294 \uBABB\uD55C\uB2E4. \uD754\uB4E4\uB9AC\uC9C0 \uB9D0\uACE0 \uD798\uAECF \uC3D8\uC544\uB77C.\u201D","\uB09C\uC911\uC77C\uAE30"],[36,44,"\uD310\uC625\uC120\uC740 \uBC14\uB2E5\uC774 \uD3C9\uD3C9\uD558\uACE0 \uAC11\uD310\uC774 \uB192\uC2B5\uB2C8\uB2E4. \uC81C\uC790\uB9AC\uC5D0\uC11C \uB3CC\uBA70 \uC591\uC606\uC758 \uCD1D\uD1B5\uC744 \uBC88\uAC08\uC544 \uC3E0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","\uD568\uC120 \uC5F0\uAD6C"],[56,64,"\uC77C\uBCF8 \uBC30\uB294 \uBE60\uB974\uC9C0\uB9CC \uC587\uACE0 \uB0AE\uC2B5\uB2C8\uB2E4. \uAC00\uAE4C\uC774 \uBD99\uC5B4 \uC62C\uB77C\uD0C0\uC57C \uC774\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","\uD568\uC120 \uC5F0\uAD6C"],[84,92,"\uB300\uC7A5\uC120\uC774 \uBC84\uD2F0\uB294 \uB3D9\uC548 \uB4A4\uCABD \uBC30\uB4E4\uC740 \uC544\uC9C1 \uC6C0\uC9C1\uC774\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[104,113,"\uC881\uC740 \uBB3C\uAE38 \uD0D3\uC5D0 \uC77C\uBCF8 \uBC30\uB294 \uD55C\uAEBC\uBC88\uC5D0 \uB364\uBE44\uC9C0 \uBABB\uD558\uACE0 \uC904\uC9C0\uC5B4 \uAE30\uB2E4\uB9BD\uB2C8\uB2E4.","\uD1B5\uC124"]]},{t:160,name:"\uCD08\uC694\uAE30\uB97C \uC62C\uB9AC\uB2E4",cap:[[1,9,"\uC774\uC21C\uC2E0\uC774 \uBD80\uD558 \uC7A5\uC218\uB97C \uBD80\uB974\uB294 \uAE43\uBC1C, \uCD08\uC694\uAE30\uB97C \uC62C\uB9BD\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[11,19,"\uAC70\uC81C \uD604\uB839 \uC548\uC704\uC758 \uBC30\uAC00 \uBA3C\uC800 \uC635\uB2C8\uB2E4. \u201C\uC548\uC704\uC57C, \uAD70\uBC95\uC5D0 \uC8FD\uACE0 \uC2F6\uC73C\uB0D0? \uB3C4\uB9DD\uAC04\uB4E4 \uC5B4\uB514\uC11C \uC0B4\uACA0\uB290\uB0D0?\u201D","\uB09C\uC911\uC77C\uAE30"],[22,31,"\uC911\uAD70\uC7A5 \uAE40\uC751\uD568\uC758 \uBC30\uB3C4 \uB2E4\uAC00\uC635\uB2C8\uB2E4. \uB450 \uBC30\uAC00 \uC801\uC9C4\uC73C\uB85C \uACE7\uC7A5 \uB4E4\uC5B4\uAC11\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[42,50,"\uC774\uC81C \uC14B\uC785\uB2C8\uB2E4. \uBB3C\uC0B4\uC740 \uC870\uAE08\uC529 \uB290\uB824\uC9C0\uACE0 \uC788\uC2B5\uB2C8\uB2E4.","\uC870\uB958 \uCD94\uC0B0 \uC5F0\uAD6C"]]},{t:226,name:"\uC548\uC704\uC758 \uBC30\uB97C \uAD6C\uD558\uB2E4",cap:[[1,9,"\uC77C\uBCF8 \uBC30\uB4E4\uC774 \uC548\uC704\uC758 \uBC30\uC5D0 \uAC1C\uBBF8 \uB5BC\uCC98\uB7FC \uB2EC\uB77C\uBD99\uC5B4 \uAE30\uC5B4\uC624\uB985\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[12,20,"\uC548\uC704\uC758 \uBCD1\uC0AC\uB4E4\uC774 \uBABD\uB465\uC774\uC640 \uAE34 \uCC3D, \uB3CC\uB85C \uB9C9\uC544 \uB0C5\uB2C8\uB2E4. \uBAA8\uB450 \uC9C0\uCCD0 \uAC11\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[23,32,"\uC774\uC21C\uC2E0\uC774 \uBC43\uBA38\uB9AC\uB97C \uB3CC\uB824 \uB2EC\uB824\uAC00 \uBE57\uBC1C\uCE58\uB4EF \uC3D8\uC544 \uB311\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"]]},{t:274,name:"\uC801\uC7A5\uC774 \uC4F0\uB7EC\uC9C0\uB2E4",cap:[[2,11,"\uC77C\uBCF8 \uC7A5\uC218 \uB9C8\uB2E4\uC2DC\uAC00 \uC4F0\uB7EC\uC9D1\uB2C8\uB2E4. \uC774\uB97C \uBCF8 \uC77C\uBCF8\uAD70\uC758 \uAE30\uC138\uAC00 \uD06C\uAC8C \uAEBE\uC785\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[12,21,"\uB9C8\uB2E4\uC2DC\uB294 \uAD6C\uB8E8\uC2DC\uB9C8 \uBBF8\uCE58\uD6C4\uC0AC\uB77C\uB294 \uC758\uACAC\uC774 \uB9CE\uC9C0\uB9CC, \uB2E4\uB978 \uC758\uACAC\uB3C4 \uC788\uC2B5\uB2C8\uB2E4.","\uC758\uACAC\uC774 \uAC08\uB9BC"]]},{t:298,name:"\uBB3C\uC0B4\uC774 \uBC14\uB00C\uB2E4",cap:[[1,9,"\uB0AE 12\uC2DC 48\uBD84 \uBB34\uB835, \uBB3C\uC0B4\uC774 \uBA48\uCDA5\uB2C8\uB2E4.","\uC870\uB958 \uCD94\uC0B0 \uC5F0\uAD6C"],[11,20,"\uADF8\uB9AC\uACE0 \uBC18\uB300\uB85C \uD750\uB974\uAE30 \uC2DC\uC791\uD569\uB2C8\uB2E4. \uC774\uC81C \uBB3C\uC740 \uC77C\uBCF8 \uBC30\uB4E4\uC744 \uB4A4\uB85C \uBC00\uC5B4\uB0C5\uB2C8\uB2E4.","\uC870\uB958 \uCD94\uC0B0 \uC5F0\uAD6C"],[24,33,"133\uCC99\uC774 \uC881\uC740 \uBB3C\uAE38\uC5D0 \uC5C9\uCF1C \uC11C\uB85C \uBD80\uB52A\uCE69\uB2C8\uB2E4. \uB9CE\uC740 \uC218\uAC00 \uC624\uD788\uB824 \uC9D0\uC774 \uB429\uB2C8\uB2E4.","\uD1B5\uC124"],[38,48,"\uB4A4\uC5D0 \uC788\uB358 \uC870\uC120 \uBC30\uB4E4\uB3C4 \uBAA8\uB450 \uB098\uC640 \uB300\uC7A5\uC120 \uC606\uC5D0 \uC12D\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"]]},{t:350,name:"\uBAA8\uB450 \uB098\uC544\uAC00\uB2E4",cap:[[1,9,"\uBD81\uC744 \uC6B8\uB9AC\uBA70 13\uCC99\uC774 \uD55C\uAEBC\uBC88\uC5D0 \uB098\uC544\uAC11\uB2C8\uB2E4. \uC9C0\uC790\uCD1D\uD1B5\uACFC \uD604\uC790\uCD1D\uD1B5 \uC18C\uB9AC\uAC00 \uC0B0\uACFC \uBC14\uB2E4\uB97C \uB4A4\uD754\uB4ED\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[22,31,"\uC77C\uBCF8 \uBC30\uB4E4\uC774 \uBC43\uBA38\uB9AC\uB97C \uB3CC\uB824 \uBB3C\uB7EC\uB0A9\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"],[42,52,"\uC774\uB0A0 \uBD80\uC21C \uC77C\uBCF8 \uBC30\uB294 31\uCC99\uC774\uB77C\uACE0 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uC870\uC120 \uBC30\uB97C \uC783\uC5C8\uB2E4\uB294 \uB9D0\uC740 \uC77C\uAE30\uC5D0 \uC5C6\uC2B5\uB2C8\uB2E4.","\uB09C\uC911\uC77C\uAE30"]]},{t:430,name:"\uD558\uB298\uC774 \uB3C4\uC6B4 \uC77C",cap:[[2,11,"\uC77C\uBCF8 \uC218\uAD70\uC740 \uC11C\uD574\uB85C \uB098\uAC00\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uACE1\uC2DD\uC774 \uB098\uB294 \uC804\uB77C\uB3C4\uC640 \uC11C\uC6B8\uB85C \uAC00\uB294 \uBC14\uB2F7\uAE38\uC744 \uC9C0\uCF1C \uB0C8\uC2B5\uB2C8\uB2E4.","\uD1B5\uC124"],[16,26,"\uADF8\uB0A0 \uBC24 \uC774\uC21C\uC2E0\uC740 \uC77C\uAE30\uC5D0 \uC801\uC5C8\uC2B5\uB2C8\uB2E4. \u201C\uC774\uB294 \uCC38\uC73C\uB85C \uD558\uB298\uC774 \uB3C4\uC6B4 \uC77C\uC774\uB2E4.\u201D","\uB09C\uC911\uC77C\uAE30"],[34,46,"\uBB3C\uC0B4, \uC881\uC740 \uBC14\uB2F7\uAE38, \uD2BC\uD2BC\uD55C \uBC30\uC640 \uCD1D\uD1B5, \uADF8\uB9AC\uACE0 \uBB3C\uB7EC\uC11C\uC9C0 \uC54A\uC740 \uC0AC\uB78C\uB4E4. \uBB34\uC5C7\uC774 \uAC00\uC7A5 \uD070 \uD798\uC774\uC5C8\uC744\uAE4C\uC694?","\uC0DD\uAC01\uD574 \uBCF4\uAE30"]]}],nd=[["\uB0A0\uC9DC, \uBC30 \uC218, \uC2F8\uC6C0\uC758 \uD750\uB984","\u300E\uB09C\uC911\uC77C\uAE30\u300F \uC815\uC720\uB144 9\uC6D4 16\uC77C \uAE30\uB85D. \uC870\uC120 \uC804\uC120\uC740 13\uCC99, \uC77C\uBCF8 \uBC30\uB294 133\uCC99, \uBD80\uC21C \uBC30\uB294 31\uCC99\uC73C\uB85C \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uC77C\uBCF8 \uBC30 \uC218\uB294 330\uC5EC \uCC99\uC774\uB77C\uB294 \uAE30\uB85D\uB3C4 \uC788\uC2B5\uB2C8\uB2E4."],["\uBB3C\uC0B4\uC774 \uBC14\uB010 \uC2DC\uAC01","\uC6B8\uB3CC\uBAA9 \uC870\uB958\uB97C \uAC70\uAFB8\uB85C \uACC4\uC0B0\uD55C \uC5F0\uAD6C\uC758 \uCD94\uC0B0\uAC12\uC785\uB2C8\uB2E4. \uBB3C\uC0B4\uC774 \uBA48\uCD98 \uB54C 06:36, 12:48, 19:06. \uAC00\uC7A5 \uBE60\uB978 \uB54C 09:30 \uBD81\uC11C\uCABD 8.3\uB178\uD2B8, 16:12 \uB0A8\uB3D9\uCABD 9.9\uB178\uD2B8."],["\uB545 \uBAA8\uC591","Copernicus GLO-30 \uB192\uC774 \uC790\uB8CC. \uAC04\uCC99\uC73C\uB85C \uC0DD\uAE34 \uB545\uC740 \uC595\uC740 \uAC2F\uBC8C\uB85C \uB418\uB3CC\uB838\uC2B5\uB2C8\uB2E4. \uBC14\uB2F7\uC18D \uAE4A\uC774\uC640 \uAC2F\uBC8C \uC790\uB9AC\uB294 \uCD94\uC815\uC785\uB2C8\uB2E4."],["\uBC30\uC758 \uD06C\uAE30\uC640 \uC0DD\uAE40\uC0C8","\uD310\uC625\uC120 \uAE38\uC774 28m, \uC138\uD0A4\uBD80\uB124 22m, \uC544\uD0C0\uCF00\uBD80\uB124 34m\uB294 \uBAA8\uB450 \uCD94\uC815\uAC12\uC785\uB2C8\uB2E4. \uB0A8\uC740 \uADF8\uB9BC\uACFC \uAE00\uB85C \uC9D0\uC791\uD574 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4."],["\uBC30\uAC00 \uC120 \uC790\uB9AC, \uB9DE\uC744 \uD655\uB960, \uC0AC\uAE30","\uAE30\uB85D\uC774 \uC5C6\uC5B4 \uC774 \uD504\uB85C\uADF8\uB7A8\uC774 \uC815\uD55C \uAC12\uC785\uB2C8\uB2E4. \uB9CC\uC57D\uC5D0\uC640 \uC9C0\uD718 \uACB0\uACFC\uB294 \uC5ED\uC0AC\uC801 \uC0AC\uC2E4\uC774 \uC544\uB2C8\uB77C \uACC4\uC0B0\uC785\uB2C8\uB2E4."],["\uC1E0\uC0AC\uC2AC, \uAC70\uBD81\uC120, \uAC15\uAC15\uC220\uB798","\uD6C4\uB300\uC5D0 \uC804\uD574\uC9C4 \uC774\uC57C\uAE30\uC774\uAC70\uB098 \uC774 \uC2F8\uC6C0\uC5D0 \uC788\uC5C8\uB2E4\uB294 \uAE30\uB85D\uC774 \uC5C6\uC5B4 \uB123\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."],["\uC2DC\uAC04","\uC2E4\uC81C\uB85C\uB294 \uB2E4\uC12F \uC2DC\uAC04\uCBE4 \uB418\uB294 \uC2F8\uC6C0\uC744 8\uBD84 30\uCD08\uB85C \uC904\uC600\uC2B5\uB2C8\uB2E4."]];var et=i=>document.querySelector(i),Jo=new URLSearchParams(location.search),cd=window.__A||{url:async i=>"assets/"+i,bin:async i=>{let t=await fetch("assets/"+i+".txt");if(t.ok){let e=await t.text(),n=atob(e),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);return s.buffer}throw 0}},In={get:i=>{try{return localStorage.getItem("mn_"+i)}catch{return null}},set:(i,t)=>{try{localStorage.setItem("mn_"+i,t)}catch{}}};function yx(){let i=Mx(),t=In.get("aq");return t===null?i:Math.min(i,+t)}function Mx(){try{let i=document.createElement("canvas").getContext("webgl2");if(!i)return-1;let t=i.getExtension("WEBGL_debug_renderer_info"),e=(t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER))+"";return i.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|basic render/i.test(e)?0:/windows/i.test(navigator.userAgent)&&/uhd|hd graphics [67]\d\d/i.test(e)?1:/mali|adreno|powervr|uhd|hd graphics|celeron|jasper|videocore/i.test(e)?0:/nvidia|geforce|rtx|gtx|radeon rx|apple m\d|arc\b/i.test(e)&&!/mobile/i.test(e)?2:1}catch{return 0}}var en=Jo.has("q")?+Jo.get("q"):In.get("q")!==null&&In.get("q")!=="a"?+In.get("q"):yx();if(en<0)throw et("#lm").textContent="\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 3D \uD654\uBA74\uC744 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD06C\uB86C\uC774\uB098 \uC5E3\uC9C0 \uCD5C\uC2E0\uD310\uC73C\uB85C \uC5F4\uC5B4 \uC8FC\uC138\uC694.",0;var Gt=new Go(et("#cv"),en),De=new Ho,id=0;await Gt.load(cd,()=>{id++,et(".bar i").style.width=id*10+"%"});var Rc=null;try{let i=await cd.bin("hist.bin");Rc=JSON.parse(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).text())}catch(i){console.warn("hist",i)}var Xo=(()=>{let i=new mn;i.setAttribute("position",new ye([0,0,1.6,1,0,0,.32,0,.1,.32,0,-1.6,-.32,0,-1.6,-.32,0,.1,-1,0,0],3)),i.setIndex([0,1,2,0,2,5,0,5,6,2,3,4,2,4,5]);let t=[];for(let n=-2300;n<2300;n+=74)for(let s=-2300;s<2300;s+=74)Gt.land.raw(s+17,n)<-3.5&&t.push(s+((n/74|0)&1?37:0),n);i.setAttribute("iO",new an(new Float32Array(t),2)),i.instanceCount=t.length/2;let e=new ne(i,Le({transparent:!0,depthWrite:!1,side:Pe,uniforms:{uA:{value:0}},vertexShader:de+Bs+"in vec2 iO;out float vS,vF;out vec3 vW;void main(){float ph=fract(uT*.18+h21(iO));vec2 f=flowAt(iO);vec2 p=iO+f*(ph-.5)*13.;f=flowAt(p);float s=length(f);vec2 d=s>.01?f/s:vec2(1,0);float k=5.+s*2.4;vec2 q=p+(d*position.z+vec2(-d.y,d.x)*position.x)*k;vS=s;vF=sin(ph*3.1416);vW=vec3(q.x,1.1,q.y);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:de+"in float vS,vF;in vec3 vW;uniform float uA;out vec4 o;void main(){vec3 c=mix(vec3(.25,.85,.8),vec3(1.,.82,.25),smoothstep(.8,2.4,vS));c=mix(c,vec3(1.,.25,.12),smoothstep(2.4,4.6,vS));o=vec4(haze(c*1.15,vW),uA*vF*smoothstep(.1,.5,vS)*.9);}"}));return e.frustumCulled=!1,e.visible=!1,e.renderOrder=3,Gt.sc.add(e),e})(),Dc=(()=>{let i=new He,t=new Float32Array(480),e=new Float32Array(320),n=new be(t,3),s=new be(e,2);n.setUsage(Cn),s.setUsage(Cn),i.setAttribute("position",n),i.setAttribute("k",s);let r=new Ji(i,Le({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uPx:{value:1},uG:{value:1}},vertexShader:de+"in vec2 k;out vec2 vK;uniform float uPx;void main(){vK=k;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_PointSize=(k.x>.5?14.:11.)*uPx;}",fragmentShader:de+"in vec2 vK;uniform float uG;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float d=vK.x>.5?length(p)-.72:max(abs(p.x)*.9+p.y*.52,-p.y)-.52;float e=fwidth(d);float f=1.-smoothstep(-e,e,d);float r=1.-smoothstep(-e,e,d-.24);vec3 c=vK.x>.5?vec3(.30,.95,.78):vec3(1.,.30,.17);o=vec4(mix(vec3(.02,.03,.03),c*uG,f),max(f,r*.75)*vK.y);}"}));return r.frustumCulled=!1,r.renderOrder=6,Gt.sc.add(r),{m:r,draw(){let a=0,o=Math.min(1,Math.max(0,(Zt.position.y-28)/40));for(let c of gt.ships){if(c.st!="ok")continue;let h=ai(c.id),u=Math.hypot(h.x-Zt.position.x,h.z-Zt.position.z,Zt.position.y),d=Math.min(1,Math.max(0,(u-150)/90))*(Ht=="title"?0:Ht=="cmd"?1:o);d<=0||a>=160||(t.set([h.x,c.sd?17:13,h.z],a*3),e.set([c.sd,d*.92],a*2),a++)}i.setDrawRange(0,a),r.visible=a>0,n.needsUpdate=s.needsUpdate=!0,r.material.uniforms.uPx.value=Gt.R.getPixelRatio()*Math.max(1,innerHeight/760)}}})(),Nc=(()=>{let t=new mn;t.setAttribute("position",new ye([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),t.setIndex([0,2,1,0,3,2]);let e=new an(new Float32Array(192),4),n=new an(new Float32Array(96),2);e.setUsage(Cn),n.setUsage(Cn),t.setAttribute("a",e),t.setAttribute("b",n);let s=new ne(t,Le({transparent:!0,depthWrite:!1,side:Pe,uniforms:{uG:{value:1}},vertexShader:de+"in vec4 a;in vec2 b;out vec2 vP;flat out vec3 vI;void main(){vec2 w;if(b.x<1.5){w=a.xy+position.xz*a.z;vP=position.xz;vI=vec3(b.x,b.y,a.z);}else{vec2 d=a.zw-a.xy;float l=max(length(d),.1);d/=l;w=a.xy+d*(position.x*.5+.5)*l+vec2(-d.y,d.x)*position.z*1.5;vP=vec2((position.x*.5+.5)*l,position.z);vI=vec3(b.x,b.y,l);}gl_Position=projectionMatrix*viewMatrix*vec4(w.x,1.7,w.y,1.);}",fragmentShader:de+"in vec2 vP;flat in vec3 vI;uniform float uG;out vec4 o;void main(){vec3 c=vI.y>.5?vec3(1.,.28,.16):vec3(1.,.83,.42);float al;if(vI.x<1.5){float r=length(vP);float w=max(fwidth(r),.012);al=smoothstep(.93-w,.93,r)*(1.-smoothstep(1.-w,1.,r));al*=vI.y>.5?step(.5,fract(atan(vP.y,vP.x)/6.2832*8.+uT*.25)):1.;al+=(1.-smoothstep(.0,.9,r))*.10;}else{al=step(.42,fract(vP.x*.07-uT*.7))*smoothstep(0.,20.,vP.x)*.8;}o=vec4(c*uG*.8,al*.8);}"}));return s.frustumCulled=!1,s.renderOrder=4,Gt.sc.add(s),{m:s,draw(){let r=0,a=(o,c)=>{r<48&&(e.array.set(o,r*4),n.array.set(c,r*2),r++)};if(Ht=="cmd")for(let o of ze){let c=Se(o);if(c.st!="ok")continue;let h=ai(o);if(a([h.x,h.z,19,0],[1,0]),c.ord&&!c.anc){let d=c.ord.x!==void 0?[c.ord.x,c.ord.z]:Wn(gt.R,c.ord.s,c.ord.l);Math.hypot(d[0]-h.x,d[1]-h.z)>26&&(a([h.x,h.z,d[0],d[1]],[2,0]),a([d[0],d[1],8,0],[1,0]))}let u=c.foc>=0?Se(c.foc):null;if(u&&u.st=="ok"){let d=ai(u.id);a([d.x,d.z,17,0],[1,1])}}else if(cs>=0&&Se(cs)?.st=="ok"){let o=ai(cs);a([o.x,o.z,18,0],[1,0])}t.instanceCount=r,s.visible=r>0,e.needsUpdate=n.needsUpdate=!0}}})(),cs=-1;Gt.over=[Dc.m,Nc.m,Xo];var Sx=en?1.35:1;Dc.m.material.uniforms.uG.value=Nc.m.material.uniforms.uG.value=Sx;var qo=0,Ht="title",gt=null,Hs=!0,yi=1,ri=0,Br=[],yn=!0,Fr=!1,ze=new Set,Ws=!1,Mi=0,ls=0,Or=-1,Ko="",Ct={x:-420,z:-420,y:6,d:260,a:2.2,e:.32,f:-1,tx:0,tz:0},Zt=Gt.cam,bx=new Map;function Yn(i,t={}){Ht=i,Ws=!1,ze.clear(),nl(),gt=new Ir(Gt.land,{mode:i=="hist"||i=="title"?"hist":i=="cmd"?"cmd":"rule",seed:3,...t}),i=="title"&&hd(64),Br=gt.ships.map(s=>({x:s.x,z:s.z,h:s.h})),Gt.fx.clear(),Gt.wake.clear(),ri=0,Hs=!0,yi=1,yn=!0,qo=0,Or=-1,Ko=null,bx.clear(),as.hold=0,fe=null;let e=gt.o.place=="open",n=e?Wn(bc.open,700):[-420,-420];Jt.uWakeA.value.set(n[0],n[1],e?1200:1100,0),Jt.uVor.value.forEach((s,r)=>{let a=gt.vor[r];a?s.set(a[0],a[1],a[2],0):s.set(0,0,1,0)}),et("#title").hidden=i!="title",et("#hud").hidden=i=="title",et("#vig").className=i=="title"?"t":"h",document.body.classList.toggle("hud-c",i=="cmd"),et("#tl").style.visibility=i=="hist"?"":"hidden",et("#fleet").hidden=et("#cmds").hidden=et("#obj").hidden=i!="cmd",et("#dlg").hidden=!0,et("#cap").className="",et("#chap").className="",speechSynthesis?.cancel?.(),i=="cmd"&&(yn=!1,Ct.f=0,Ct.x=Se(0).x,Ct.z=Se(0).z,Ct.d=150,Ct.a=2.35,Ct.e=.3,ze.add(0),pd()),oi();for(let s=0;s<(en?26:10);s++)zc(.4,!0)}function hd(i){if(!Rc)return;let t=null;for(let e of Rc)e.t<=i+.01&&(t=e);t&&gt.load(JSON.stringify(t))}function Uc(i){hd(i);let t=0;for(;gt.t<i-.01&&t++<900;)gt.step();gt.ev.length=0,Br=gt.ships.map(e=>({x:e.x,z:e.z,h:e.h})),Gt.fx.clear(),Gt.wake.clear(),Or=-1,Ko=null,fe=null,Ws=!1,et("#dlg").hidden=!0,Hs=!0,ri=0;for(let e=0;e<(en?26:10);e++)zc(.4,!0);oi()}var Se=i=>gt.ships[i],wc=i=>gt.ships.find(t=>t.role==i);var Pr=[[0,"fly",[1750,330,1500],[760,150,690],[-200,0,-240],[-420,0,-420],44],[17,"fly",[250,17,170],[120,20,75],[-300,8,-330],[-420,10,-440],40],[28,"fly",[-1060,26,-840],[-960,17,-790],[-420,4,-420],[-420,6,-420],36],[40,"ship","flag",62,14,.75,-.012,40],[53,"ship","flag",30,11.5,2.75,.012,52],[66,"van","",52,12,.6,.015,42],[78,"ship","flag",88,22,3.9,.01,40],[92,"ship","flag",36,8.5,.95,.02,48],[106,"fly",[-420,150,-980],[-560,120,-1010],[-560,0,-560],[-600,0,-580],42],[120,"ship","flag",46,16,5.2,.014,48],[133,"line","",70,9,0,0,30],[146,"ship","flag",58,10,1.7,-.014,42],[160,"ship","flag",30,16,2.35,.01,44],[171,"ship","an",52,10,.5,.012,42],[184,"ship","kim",60,16,-.6,.012,42],[197,"ship","an",74,20,2.7,-.012,42],[212,"fly",[-380,95,-880],[-430,80,-900],[-600,0,-580],[-600,0,-600],42],[226,"ship","an",34,13,.8,.018,50],[240,"ship","an",48,9,2.3,-.015,44],[250,"ship","flag",64,14,.4,.014,42],[262,"ship","flag",40,12,5.6,.02,48],[274,"boss","",36,10,1.1,.02,44],[287,"ship","flag",90,34,3.6,.012,42],[298,"fly",[-130,360,-60],[-160,330,-90],[-330,0,-330],[-350,0,-340],44],[318,"fly",[-240,12,-60],[-205,11,-40],[-420,4,-300],[-420,4,-290],40],[333,"van","",58,16,2.4,-.014,42],[342,"fly",[-1010,44,-650],[-930,36,-600],[-560,4,-660],[-540,4,-640],40],[350,"ship","flag",42,10,-.5,.014,48],[362,"ship","kim",66,18,.7,.014,42],[374,"fly",[-250,60,-700],[-300,52,-690],[-520,0,-520],[-480,0,-500],44],[388,"ship","an",56,12,1.4,-.015,42],[402,"van","",70,14,3.4,.014,42],[416,"ship","flag",110,40,3.1,.01,42],[430,"fly",[-900,26,-620],[-860,40,-560],[-300,8,-330],[-240,10,-260],38],[452,"ship","flag",44,13,2.6,-.012,44],[470,"fly",[-1050,210,-1150],[-1450,430,-1500],[-300,0,-300],[-200,0,-200],44]],fe=null,Ee=new G,_n=new G,sd=new G;function wx(i){let t=gt.t+ri,e=Pr[0],n=0;if(Ht=="title"){let h=Mi*.012;Ee.set(-560+Math.cos(h+.2)*74,13+Math.sin(h)*3,-560+Math.sin(h+.2)*74);let u=Se(0);return _n.set(u.x-Math.sin(h+.2)*24,7,u.z+Math.cos(h+.2)*24),Zt.fov=40,80}if(Ht=="hist")for(let h=0;h<Pr.length;h++)Pr[h][0]<=t&&(e=Pr[h],n=h);else{let h=Math.floor(t/13)%6;n=100+Math.floor(t/13);let u=gt.o.place=="open",d=Wn(gt.R,gt.LS-60),l=Wn(gt.R,gt.LS+260,330);e=[Math.floor(t/13)*13,...h==1?["fly",[l[0],150,(l[2],l[1])],[l[0]+40,130,l[1]+30],[d[0],0,d[1]],[d[0],0,d[1]],44]:h==3?["van","",62,14,.7,.014,42]:["ship","flag",[60,0,44,0,92,50][h],[13,0,11,0,34,15][h],[.75,0,2.6,0,3.8,5.2][h],.014,44]]}if(!fe||fe.i!=n){if(fe={i:n,id:0},e[1]=="ship"&&(fe.id=(e[2]=="flag"?Se(0):wc(e[2])||Se(0)).id),e[1]=="boss"&&(fe.id=(wc("boss")||Se(0)).id),e[1]=="van"){let u=Se(0),d=null,l=1e9;for(let f of gt.ships)if(f.sd==0&&f.st=="ok"&&f.kind!="small"){let p=Math.abs(Math.hypot(f.x-u.x,f.z-u.z)-(t>330?170:200));p<l&&(l=p,d=f)}fe.id=(d||u).id}e[1]=="line"&&(fe.id=(wc("an")||Se(0)).id);let h=Se(fe.id);fe.h=h.h,fe.sx=h.x,fe.sz=h.z}let s=(Pr[n+1]||[ks])[0],r=Math.min(1,Math.max(0,(t-e[0])/((Ht=="hist"?s:e[0]+13)-e[0]))),a=r*r*(3-2*r);if(e[1]=="fly")return Ee.fromArray(e[2]).lerp(sd.fromArray(e[3]),a),_n.fromArray(e[4]).lerp(sd.fromArray(e[5]),a),Zt.fov=e[6],Math.min(600,Ee.distanceTo(_n));let o=ai(fe.id),c=fe.h+e[5]+(t-e[0])*e[6];if(e[1]=="line"){let h=ai(0),u=o.x-h.x,d=o.z-h.z,l=Math.hypot(u,d)||1;return Ee.set(o.x+u/l*46-d/l*16,9.5,o.z+d/l*46+u/l*16),_n.set(h.x,5,h.z),Zt.fov=26+(t-e[0])*-.2,200}return fe.sx+=(o.x-fe.sx)*Math.min(1,i*2),fe.sz+=(o.z-fe.sz)*Math.min(1,i*2),Ee.set(fe.sx+Math.cos(c)*e[3],e[4],fe.sz-Math.sin(c)*e[3]),_n.set(fe.sx+Math.sin(c)*e[3]*.12,5.2,fe.sz+Math.cos(c)*e[3]*.12),Zt.fov=e[7],e[3]+20}function Tx(i){if(Ct.f>=0){let e=ai(Ct.f);Se(Ct.f).st=="gone"&&(Ct.f=-1);let n=Math.min(1,i*5);Ct.x+=(e.x-Ct.x)*n,Ct.z+=(e.z-Ct.z)*n}let t=Math.cos(Ct.e);return Ee.set(Ct.x+Math.cos(Ct.a)*t*Ct.d,5+Math.sin(Ct.e)*Ct.d,Ct.z-Math.sin(Ct.a)*t*Ct.d),_n.set(Ct.x,5,Ct.z),Zt.fov=45,Ct.d}var ai=i=>{let t=Se(i),e=Br[i]||t,n=Math.min(1,ri/.25);return{x:e.x+(t.x-e.x)*n,z:e.z+(t.z-e.z)*n}},Gs=new Map,jo=0,Yo=0;var hs=et("#cv"),el=()=>{if(yn&&Ht!="title"){yn=!1;let i=Ee.distanceTo(_n);Ct.x=_n.x,Ct.z=_n.z,Ct.d=Math.min(900,Math.max(28,i)),Ct.a=Math.atan2(-(Ee.z-_n.z),Ee.x-_n.x),Ct.e=Math.min(1.5,Math.max(.05,Math.asin(Math.min(1,Math.max(-1,(Ee.y-5)/i))))),Ct.f=fe&&i<130?fe.id:-1,oi()}};hs.addEventListener("pointerdown",i=>{hs.setPointerCapture(i.pointerId),Gs.set(i.pointerId,[i.clientX,i.clientY,i.button]),jo=0,Yo=0});hs.addEventListener("pointermove",i=>{let t=Gs.get(i.pointerId);if(!t||Ht=="title")return;let e=i.clientX-t[0],n=i.clientY-t[1];if(t[0]=i.clientX,t[1]=i.clientY,jo+=Math.abs(e)+Math.abs(n),!(jo<6))if(el(),Gs.size>1){let[s,r]=[...Gs.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);Yo&&(Ct.d=Math.min(2600,Math.max(24,Ct.d*Yo/a))),Yo=a,rd(e*.5,n*.5)}else t[2]==2||i.shiftKey?rd(e,n):(Ct.a-=e*.005,Ct.e=Math.min(1.5,Math.max(.03,Ct.e+n*.004)))});function rd(i,t){let e=Ct.d*.0014,n=Math.sin(Ct.a),s=Math.cos(Ct.a);Ct.x+=(-i*n-t*s)*e,Ct.z+=(-i*s+t*n)*e,Ct.x=Math.max(-5e3,Math.min(2600,Ct.x)),Ct.z=Math.max(-4600,Math.min(2600,Ct.z)),Ct.f=-1}var ud=i=>{let t=Gs.get(i.pointerId);Gs.delete(i.pointerId),t&&jo<8&&i.type=="pointerup"&&Ht!="title"&&Ax(i.clientX,i.clientY)};hs.addEventListener("pointerup",ud);hs.addEventListener("pointercancel",ud);hs.addEventListener("contextmenu",i=>i.preventDefault());hs.addEventListener("wheel",i=>{i.preventDefault(),Ht!="title"&&(el(),Ct.d=Math.min(2600,Math.max(24,Ct.d*Math.exp(i.deltaY*.0011))))},{passive:!1});function Ax(i,t){let e=innerWidth,n=innerHeight,s=null,r=44,a=new G;for(let o of gt.ships){if(o.st!="ok")continue;let c=ai(o.id);if(a.set(c.x,4,c.z).project(Zt),a.z>1)continue;let h=Math.hypot((a.x*.5+.5)*e-i,(-a.y*.5+.5)*n-t);h<r&&(r=h,s=o)}if(Ht=="cmd"){if(s&&s.sd==1&&(s.join||s.kind=="flag")){ze.clear(),ze.add(s.id),pd();return}if(s&&s.sd==0){for(let o of ze)Se(o).foc=s.id;rn("\uADF8 \uBC30\uB97C \uBA3C\uC800 \uC3E9\uB2C8\uB2E4.");return}if(a.set(i/e*2-1,-(t/n)*2+1,.5).unproject(Zt).sub(Zt.position).normalize(),a.y<-.01){let o=-Zt.position.y/a.y,c=Zt.position.x+a.x*o,h=Zt.position.z+a.z*o;Gt.land.raw(c,h)<-3?gt.order([...ze],{x:c,z:h})&&(Dr={x:c,z:h,t:Mi},rn("\uADF8\uACF3\uC73C\uB85C \uAC11\uB2C8\uB2E4.")):rn("\uADF8\uACF3\uC740 \uBB3C\uC774 \uC595\uC544 \uAC08 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.")}return}s?(el(),Ct.f=s.id,Ct.d=Math.min(Ct.d,90),dd(s.id),oi()):nl()}var Ex={panok:["\uD310\uC625\uC120","\uC870\uC120 \uC218\uAD70\uC758 \uC8FC\uB825 \uBC30","\uAE38\uC774 \uC57D 28m, 120\uBA85\uCBE4(\uCD94\uC815)",["2\uCE35 \uBC30\uC785\uB2C8\uB2E4. \uB178 \uC813\uB294 \uC0AC\uB78C\uC740 \uC544\uB798\uCE35, \uC2F8\uC6B0\uB294 \uC0AC\uB78C\uC740 \uC704\uCE35\uC5D0 \uC788\uC2B5\uB2C8\uB2E4.","\uAC11\uD310\uC774 \uB192\uC544 \uC801\uC774 \uC62C\uB77C\uD0C0\uAE30 \uC5B4\uB835\uC2B5\uB2C8\uB2E4.","\uBC14\uB2E5\uC774 \uD3C9\uD3C9\uD574 \uC81C\uC790\uB9AC\uC5D0\uC11C \uC798 \uB3D5\uB2C8\uB2E4. \uD55C\uCABD \uCD1D\uD1B5\uC744 \uC3D8\uACE0 \uB3CC\uC544\uC11C \uBC18\uB300\uCABD\uC744 \uC3E9\uB2C8\uB2E4."]],flag:["\uB300\uC7A5\uC120","\uC774\uC21C\uC2E0\uC774 \uD0C4 \uD310\uC625\uC120","\uAE38\uC774 \uC57D 28m, 125\uBA85\uCBE4(\uCD94\uC815)",["\u5E25(\uC218) \uC790 \uAE43\uBC1C\uC740 \uCD1D\uB300\uC7A5\uC774 \uD0C4 \uBC30\uB77C\uB294 \uD45C\uC2DC\uC785\uB2C8\uB2E4.","\uBCC4\uC774 \uADF8\uB824\uC9C4 \uCD08\uC694\uAE30\uB97C \uC62C\uB9AC\uBA74 \uBD80\uD558 \uC7A5\uC218\uB97C \uBD80\uB978\uB2E4\uB294 \uB73B\uC785\uB2C8\uB2E4.","\uC2F8\uC6C0\uC774 \uC2DC\uC791\uB418\uACE0 \uD55C\uB3D9\uC548 \uD640\uB85C \uB9DE\uC130\uC2B5\uB2C8\uB2E4."]],seki:["\uC138\uD0A4\uBD80\uB124","\uBE60\uB974\uACE0 \uB0A0\uB835\uD55C \uC77C\uBCF8 \uBC30","\uAE38\uC774 \uC57D 22m, 70\uBA85\uCBE4(\uCD94\uC815)",["\uBC30 \uBC11\uC774 \uBFB0\uC871\uD574 \uBE60\uB974\uC9C0\uB9CC \uC81C\uC790\uB9AC\uC5D0\uC11C \uB3CC\uAE30\uB294 \uC5B4\uB835\uC2B5\uB2C8\uB2E4.","\uC870\uCD1D\uC744 \uC3D8\uBA70 \uB2E4\uAC00\uAC00 \uC0C1\uB300 \uBC30\uC5D0 \uC62C\uB77C\uD0C0 \uC2F8\uC6C1\uB2C8\uB2E4.","\uD310\uC625\uC120\uBCF4\uB2E4 \uB0AE\uACE0 \uD310\uC790\uAC00 \uC587\uC2B5\uB2C8\uB2E4."]],ata:["\uC544\uD0C0\uCF00\uBD80\uB124","\uC77C\uBCF8\uC758 \uD070 \uBC30","\uAE38\uC774 \uC57D 34m, 160\uBA85\uCBE4(\uCD94\uC815)",["\uC9D1\uCC98\uB7FC \uC0DD\uAE34 \uB2E4\uB77D\uC774 \uC788\uC5B4 \uC7A5\uC218\uAC00 \uD0D4\uC2B5\uB2C8\uB2E4.","\uD06C\uACE0 \uB290\uB824 \uC881\uC740 \uBB3C\uAE38\uC5D0\uC11C \uC6C0\uC9C1\uC774\uAE30 \uC5B4\uB835\uC2B5\uB2C8\uB2E4.","\uBA85\uB7C9\uC5D0\uB294 \uC8FC\uB85C \uC138\uD0A4\uBD80\uB124\uAC00 \uB4E4\uC5B4\uC654\uB2E4\uACE0 \uBCF4\uB294 \uC758\uACAC\uC774 \uB9CE\uC2B5\uB2C8\uB2E4. \uC5EC\uAE30 \uB098\uC628 \uC218\uB294 \uCD94\uC815\uC785\uB2C8\uB2E4."]],small:["\uACE0\uBC14\uC57C","\uC791\uACE0 \uBE60\uB978 \uC77C\uBCF8 \uBC30","\uAE38\uC774 \uC57D 12m, 26\uBA85\uCBE4(\uCD94\uC815)",["\uC18C\uC2DD\uC744 \uC804\uD558\uAC70\uB098 \uC801\uC744 \uC0B4\uD53C\uB294 \uC77C\uC744 \uD588\uC2B5\uB2C8\uB2E4."]],civil:["\uD53C\uB09C\uBBFC\uC758 \uBC30","\uBC31\uC131\uB4E4\uC774 \uD0C4 \uBC30","\uAE38\uC774 \uC57D 11m(\uCD94\uC815)",["\uC2F8\uC6C0\uD130 \uB4A4\uCABD \uBA3C\uBC14\uB2E4\uC5D0 \uC788\uC5C8\uC2B5\uB2C8\uB2E4."]]};function dd(i){let t=Se(i),e=Ex[t.kind];cs=i;let n=t.role=="boss"?"\uB9C8\uB2E4\uC2DC\uC758 \uBC30":t.role=="an"?"\uC548\uC704\uC758 \uBC30":t.role=="kim"?"\uAE40\uC751\uD568\uC758 \uBC30":e[0];et("#card").innerHTML=`<button id=cx aria-label="\uB2EB\uAE30">\uB2EB\uAE30</button><b>${n}</b><em>${n==e[0]?e[1]:e[0]+", "+e[1]}</em><p>${e[2]}</p><ul>${e[3].map(s=>`<li>${s}</li>`).join("")}</ul><div class=st><span>\uBC30</span><u><s id=c1></s></u><span>\uBCD1\uC0AC</span><u class=c><s id=c2></s></u></div>`,et("#card").hidden=!1,et("#cx").onclick=nl,document.body.classList.add("cd"),et("#card").className=t.sd?"j":"w",fd()}function nl(){cs=-1,document.body.classList.remove("cd");let i=et("#card");i&&(i.hidden=!0)}function fd(){if(cs<0)return;let i=Se(cs);if(!i||i.st=="gone"){nl();return}et("#c1").style.width=(i.st=="ok"?Math.max(0,i.hp/Te[i.kind].hp*100):0)+"%",et("#c2").style.width=Math.max(0,i.crew*100)+"%"}var Dr=null;addEventListener("keydown",i=>{if(!(Ht=="title"||!et("#dlg").hidden)&&(i.code=="Space"&&i.target.tagName!="BUTTON"&&(i.preventDefault(),et("#play").click()),i.key=="Escape"&&Yn("title"),Ht=="hist"&&(i.key=="ArrowRight"||i.key=="ArrowLeft"))){let t=Math.max(0,Math.min(Xn.length-1,Or+(i.key=="ArrowRight"?1:-1)));Uc(Xn[t].t)}});var as={hold:0};function rn(i,t=""){et("#cap p").textContent=i,et("#cap small").textContent=t,et("#cap").className="o",as.hold=Mi+4.5}var Ur=!1;function Rx(i){if(!Ur||!window.speechSynthesis)return;speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(i.replace(/[“”]/g,""));t.lang="ko-KR",t.rate=1.02,t.onstart=()=>De.set(.32),t.onend=t.onerror=()=>De.set(.8),speechSynthesis.speak(t)}function Cx(){let i=gt.t;if(Ht=="hist"){let t=0;Xn.forEach((r,a)=>{r.t<=i+.01&&(t=a)}),t!=Or&&(Or=t,et("#chap").textContent=Xn[t].name,et("#chap").className="o",clearTimeout(as.ct),as.ct=setTimeout(()=>et("#chap").className="",2600),t==5&&De.ev("gong",0,0));let e=i-Xn[t].t,n=Xn[t].cap.find(r=>e>=r[0]&&e<r[1]+1.2),s=n?t+":"+n[0]:"";s!=Ko&&(Ko=s,n&&(et("#cap p").textContent=n[2],et("#cap small").textContent=n[3],Rx(n[2])),et("#cap").className=n?"o":""),[...et("#tl").children].forEach((r,a)=>{let o=Xn[a].t,c=Xn[a+1]?.t||ks;r.querySelector("u").style.width=Math.max(0,Math.min(1,(i-o)/(c-o)))*100+"%"})}else as.hold&&Mi>as.hold&&(as.hold=0,et("#cap").className="")}Xn.forEach((i,t)=>{let e=document.createElement("button");e.style.flex=(Xn[t+1]?.t||ks)-i.t,e.setAttribute("aria-label",i.name),e.innerHTML=`<i><u></u></i><em>${i.name}</em>`,e.onclick=()=>Uc(i.t),et("#tl").append(e)});function oi(){et("#play").textContent=Hs?"\uBA48\uCDA4":"\uC774\uC5B4 \uBCF4\uAE30",et("#spd").textContent=yi+"\uBC30",et("#camb").className="pb"+(yn?" on":""),et("#flow").className="pb"+(Fr?" on":""),et("#tts").className="pb"+(Ur?" on":""),et("#snd").textContent=De.on?"\uC18C\uB9AC \uCF2C":"\uC18C\uB9AC \uB054",et("#snd").className="pb"+(De.on?" on":""),et("#camb").hidden=Ht=="cmd"&&!1}et("#play").onclick=()=>{Hs=!Hs,oi()};et("#spd").onclick=()=>{yi=yi==1?2:yi==2?4:yi==4?.5:1,oi()};et("#camb").onclick=()=>{yn?el():(yn=!0,fe=null),oi()};et("#flow").onclick=()=>{Fr=!Fr,oi()};et("#tts").onclick=()=>{Ur=!Ur,Ur||(window.speechSynthesis?.cancel(),De.set(.8)),oi()};et("#snd").onclick=()=>{De.on?(De.on=!1,De.c.suspend()):De.start(),oi()};var Ix=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});document.querySelectorAll(".fs").forEach(i=>{i.hidden=!document.fullscreenEnabled,i.onclick=Ix});document.addEventListener("fullscreenchange",()=>document.querySelectorAll(".fs").forEach(i=>i.textContent=document.fullscreenElement?"\uCC3D\uC73C\uB85C":"\uC804\uCCB4 \uD654\uBA74"));et("#home").onclick=()=>Yn("title");document.querySelectorAll("#title nav button").forEach(i=>i.onclick=()=>{try{De.start()}catch{}let t=i.dataset.m;t=="what"?Oc():t=="cmd"?Bc():Yn("hist")});var Xs=i=>{et("#dlg .box").innerHTML=i,et("#dlg").hidden=!1,et("#dlg .box").scrollTop=0,et("#dlg .box").tabIndex=-1,et("#dlg .box").focus({preventScroll:!0})};et("#dlg").onclick=i=>{i.target.id=="dlg"&&(Ht=="title"||!Ws)&&(et("#dlg").hidden=!0)};et("#src").onclick=()=>{Xs("<h2>\uC790\uB8CC\uC640 \uCD94\uC815</h2>"+nd.map(([i,t])=>`<h3>${i}</h3><p>${t}</p>`).join("")+'<div class=rw><button class="go" data-x>\uB2EB\uAE30</button></div>'),et("[data-x]").onclick=()=>et("#dlg").hidden=!0};et("#opt").onclick=()=>{let i=In.get("q")??"a";Xs("<h2>\uD654\uBA74 \uC124\uC815</h2><p>\uC6C0\uC9C1\uC784\uC774 \uB04A\uAE30\uBA74 \uD55C \uB2E8\uACC4 \uB0AE\uCDB0 \uC8FC\uC138\uC694. \uBC14\uAFB8\uBA74 \uD654\uBA74\uC744 \uB2E4\uC2DC \uC5FD\uB2C8\uB2E4.</p><div class=sg>"+[["a","\uC790\uB3D9"],["0","\uAC00\uBCCD\uAC8C"],["1","\uBCF4\uD1B5"],["2","\uAC00\uC7A5 \uC88B\uAC8C"]].map(([t,e])=>`<button data-q=${t} class="${i==t?"on":""}">${e}</button>`).join("")+'</div><p id=fps style="margin-top:16px"></p><div class=rw><button class=go data-x>\uB2EB\uAE30</button></div>'),document.querySelectorAll("[data-q]").forEach(t=>t.onclick=()=>{In.set("q",t.dataset.q);try{localStorage.removeItem("mn_aq")}catch{}location.reload()}),et("[data-x]").onclick=()=>et("#dlg").hidden=!0,et("#fps").textContent=`\uC9C0\uAE08 \uC774 \uAE30\uAE30: 1\uCD08\uC5D0 ${Math.round(1/$o)}\uC7A5, ${["\uAC00\uBCCD\uAC8C","\uBCF4\uD1B5","\uAC00\uC7A5 \uC88B\uAC8C"][en]} \uB2E8\uACC4`};var Nr={joseon:13,place:"strait",tide:"hist",guns:!0,join:!0},Qo=[["joseon","\uC870\uC120 \uBC30",[[6,"6\uCC99"],[13,"13\uCC99"],[26,"26\uCC99"]]],["place","\uC2F8\uC6B0\uB294 \uACF3",[["strait","\uC6B8\uB3CC\uBAA9"],["open","\uB113\uC740 \uC55E\uBC14\uB2E4"]]],["tide","\uBB3C\uC0B4",[["hist","\uD55C\uB0AE\uC5D0 \uBC14\uB01C"],["none","\uBC14\uB00C\uC9C0 \uC54A\uC74C"]]],["guns","\uC870\uC120\uC758 \uCD1D\uD1B5",[[!0,"\uC788\uC74C"],[!1,"\uC5C6\uC74C"]]],["join","\uBD80\uD558 \uC7A5\uC218\uB4E4",[[!0,"\uB2EC\uB824\uC634"],[!1,"\uB05D\uB0B4 \uC548 \uC634"]]]],qn=[],tl=0,Fc=i=>{let t=Qo.filter(([e,,n])=>i[e]!==[13,"strait","hist",!0,!0][Qo.findIndex(s=>s[0]==e)]).map(([e,n,s])=>n.replace("\uC870\uC120\uC758 ","")+" "+s.find(r=>r[0]===i[e])[1]);return t.length?t.join(", "):"\uADF8\uB0A0 \uADF8\uB300\uB85C"};function Oc(){Xs("<h2>\uB9CC\uC57D\uC5D0</h2><p>\uD55C\uB450 \uAC00\uC9C0\uB9CC \uBC14\uAFB8\uACE0 \uC5F4 \uBC88\uC529 \uC2F8\uC6CC \uBCF4\uC138\uC694. \uBB34\uC5C7\uC774 \uACB0\uACFC\uB97C \uAC00\uC7A5 \uD06C\uAC8C \uBC14\uAFC0\uAE4C\uC694?</p>"+Qo.map(([i,t,e])=>`<div class=op><b>${t}</b><div class=sg>${e.map(([n,s],r)=>`<button data-k=${i} data-i=${r} class="${Nr[i]===n?"on":""}">${s}</button>`).join("")}</div></div>`).join("")+'<div class=rw><button class="go r" id=run>\uC5F4 \uBC88 \uC2F8\uC6CC \uBCF4\uAE30</button><button class=go id=see>3D\uB85C \uBCF4\uAE30</button><button class="go g" id=cl>\uB2EB\uAE30</button></div><div class=res id=res></div>'),document.querySelectorAll("[data-k]").forEach(i=>i.onclick=()=>{let t=Qo.find(e=>e[0]==i.dataset.k);Nr[t[0]]=t[2][i.dataset.i][0],i.parentNode.querySelectorAll("button").forEach(e=>e.classList.toggle("on",e==i))}),et("#cl").onclick=()=>{tl++,Yn("title")},et("#see").onclick=()=>{tl++,Yn("what",{...Nr,seed:1+(Math.random()*9|0)}),rn("\uC870\uAC74: "+Fc(Nr)+". \uC2E4\uC81C \uC5ED\uC0AC\uAC00 \uC544\uB2C8\uB77C \uACC4\uC0B0\uD55C \uC2F8\uC6C0\uC785\uB2C8\uB2E4.")},et("#run").onclick=Dx,Cc()}var ad=i=>i.r.filter(t=>t.d=="win"||t.d=="hold").length,od=i=>Math.round(i.r.reduce((t,e)=>t+e.k,0)/i.r.length);function Px(){let i=qn.find(n=>n.n=="\uADF8\uB0A0 \uADF8\uB300\uB85C"),t=qn.at(-1);if(!i||t==i||i.r.length<10||t.r.length<10)return"";let e=ad(i)-ad(t);return`<p class=why>${e>=3?`\uB9C9\uC544 \uB0B8 \uD69F\uC218\uAC00 ${e}\uBC88 \uC904\uC5C8\uC2B5\uB2C8\uB2E4. \uC774 \uC870\uAC74\uC774 \uADF8\uB0A0\uC758 \uC2B9\uB9AC\uC5D0 \uD070 \uBAAB\uC744 \uD588\uB2E4\uACE0 \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.`:e>0?`\uB9C9\uC544 \uB0B8 \uD69F\uC218\uAC00 ${e}\uBC88 \uC904\uC5C8\uC2B5\uB2C8\uB2E4. \uBAAB\uC740 \uC788\uC9C0\uB9CC, \uC774\uAC83\uB9CC\uC73C\uB85C \uC2B9\uD328\uAC00 \uAC08\uB9AC\uC9C0\uB294 \uC54A\uC558\uC2B5\uB2C8\uB2E4.`:e<0?`\uB9C9\uC544 \uB0B8 \uD69F\uC218\uAC00 ${-e}\uBC88 \uB298\uC5C8\uC2B5\uB2C8\uB2E4.`:`\uB9C9\uC544 \uB0B8 \uD69F\uC218\uB294 \uAC19\uC2B5\uB2C8\uB2E4. \uBD80\uC21C \uBC30\uB97C \uACAC\uC8FC\uBA74 \uADF8\uB0A0 \uADF8\uB300\uB85C ${od(i)}\uCC99, \uC774 \uC870\uAC74 ${od(t)}\uCC99\uC785\uB2C8\uB2E4.`} \uD55C \uBC88\uC5D0 \uD558\uB098\uC529 \uBC14\uAFD4\uC57C \uBB34\uC5C7 \uB54C\uBB38\uC778\uC9C0 \uC54C \uC218 \uC788\uC2B5\uB2C8\uB2E4.</p>`}function Cc(){let i=et("#res");i&&(i.innerHTML=qn.length?qn.map(t=>`<div class=ln><b>${t.n}</b><div class=dots>${Array.from({length:10},(e,n)=>`<i class="${{win:"v",hold:"v",lose:"l",break:"b"}[t.r[n]?.d]||""}"></i>`).join("")}<span>${t.r.length<10?t.r.length+"\uBC88\uC9F8":"\uB9C9\uC544 \uB0C4 "+t.r.filter(e=>e.d=="win"||e.d=="hold").length+"\uBC88"}</span></div></div>`).join("")+Px()+'<div class=key><span><i style="background:#2c7a68"></i>\uB9C9\uC544 \uB0C4</span><span><i style="background:#c8452f"></i>\uB300\uC7A5\uC120\uC744 \uC783\uC74C</span><span><i style="background:#d79a3a"></i>\uB6AB\uACE0 \uC9C0\uB098\uAC10</span></div>':"<p>\uC544\uC9C1 \uD574 \uBCF8 \uC2F8\uC6C0\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.</p>")}var Lx={joseon:13,place:"strait",tide:"hist",guns:!0,join:!0};function Dx(){let i={...Nr};if(!qn.some(t=>t.n=="\uADF8\uB0A0 \uADF8\uB300\uB85C"&&t.r.length==10)&&Fc(i)!="\uADF8\uB0A0 \uADF8\uB300\uB85C"){Tc({...Lx},()=>Tc(i));return}Tc(i)}function Tc(i,t){let e=++tl,n={n:Fc(i),r:[]};qn=qn.filter(a=>a.n!=n.n&&a.r.length==10),qn.push(n),setTimeout(()=>et("#res")?.scrollIntoView({block:"nearest",behavior:"smooth"}),60),qn.length>5&&qn.splice(qn[0].n=="\uADF8\uB0A0 \uADF8\uB300\uB85C"?1:0,1);let s=null;et("#run").disabled=!0;let r=()=>{if(e!=tl)return;let a=performance.now();for(;performance.now()-a<28;)if(s||(s=new Ir(Gt.land,{mode:"rule",seed:n.r.length+1,...i})),s.step(),s.ev.length=0,s.done&&(n.r.push({d:s.done,k:s.lost[0]}),s=null,Cc(),n.r.length==10)){if(setTimeout(()=>et("#res")?.scrollIntoView({block:"nearest"}),60),t){t();return}et("#run")&&(et("#run").disabled=!1);return}setTimeout(r,0)};Cc(),r()}function Bc(){Xs('<h2>\uB0B4\uAC00 \uC9C0\uD718\uD558\uAE30</h2><p>\uB2F9\uC2E0\uC740 \uC0BC\uB3C4\uC218\uAD70\uD1B5\uC81C\uC0AC\uC785\uB2C8\uB2E4. \uCC98\uC74C\uC5D0\uB294 \uB300\uC7A5\uC120 \uD55C \uCC99\uB9CC \uBA85\uB839\uC744 \uB530\uB985\uB2C8\uB2E4.</p><h3>\uC774\uAE30\uB294 \uAE38</h3><p>\uC6B8\uB3CC\uBAA9 \uC5B4\uADC0\uB97C \uB9C9\uACE0 \uBC84\uD2F0\uC138\uC694. \uD55C\uB0AE\uC5D0 \uBB3C\uC0B4\uC774 \uBC14\uB00C\uBA74 \uC801\uC758 \uAE30\uC138\uAC00 \uAEBE\uC785\uB2C8\uB2E4. \uADF8\uB54C \uBAA8\uB450 \uB098\uC544\uAC00\uC138\uC694.</p><h3>\uBA85\uB839</h3><p>\uBB3C \uC704\uB97C \uB204\uB974\uBA74 \uACE0\uB978 \uBC30\uAC00 \uADF8\uACF3\uC73C\uB85C \uAC11\uB2C8\uB2E4. \uC801\uC120\uC744 \uB204\uB974\uBA74 \uADF8 \uBC30\uB97C \uBA3C\uC800 \uC3E9\uB2C8\uB2E4. \uCD08\uC694\uAE30\uB97C \uC62C\uB9AC\uBA74 \uB4A4\uC5D0 \uBB3C\uB7EC\uB09C \uBC30\uAC00 \uC14B\uC529 \uB2EC\uB824\uC635\uB2C8\uB2E4.</p><h3>\uC5B4\uB824\uC6C0</h3><div class=sg id=df><button data-d=1.2>\uC26C\uC6C0</button><button data-d=2.2 class=on>\uBCF4\uD1B5</button><button data-d=3.1>\uC5B4\uB824\uC6C0</button></div><div class=rw><button class="go r" id=st>\uC2F8\uC6C0\uD130\uB85C</button><button class="go g" id=cl>\uB2EB\uAE30</button></div>');let i=2.2;document.querySelectorAll("[data-d]").forEach(t=>t.onclick=()=>{i=+t.dataset.d,document.querySelectorAll("[data-d]").forEach(e=>e.classList.toggle("on",e==t))}),et("#cl").onclick=()=>et("#dlg").hidden=!0,et("#st").onclick=()=>{Yn("cmd",{diff:i,seed:1+(Math.random()*999|0)}),rn("\uC801\uC758 \uBC30\uAC00 \uBB3C\uC0B4\uC744 \uD0C0\uACE0 \uC635\uB2C8\uB2E4. \uB300\uC7A5\uC120\uC740 \uBB3C\uAE38 \uC5B4\uADC0\uB97C \uB9C9\uACE0 \uC788\uC2B5\uB2C8\uB2E4.")}}var os={call:0,drum:0};function pd(){let i=gt.ships.filter(t=>t.sd==1);et("#fleet").innerHTML=i.map(t=>`<button data-id=${t.id}><span>${t.kind=="flag"?"\uB300\uC7A5\uC120":t.role=="an"?"\uC548\uC704":t.role=="kim"?"\uAE40\uC751\uD568":"\uD310\uC625\uC120"}</span><u><s></s></u><u class=c><s></s></u></button>`).join("")+"<button id=allb><span>\uBAA8\uB450<br>\uACE0\uB974\uAE30</span></button>",et("#fleet").querySelectorAll("[data-id]").forEach(t=>t.onclick=()=>{let e=Se(+t.dataset.id);if(e.st=="ok"){if(!e.join&&e.kind!="flag"){rn("\uC544\uC9C1 \uAC81\uC744 \uBA39\uACE0 \uBA40\uB9AC \uC788\uC2B5\uB2C8\uB2E4. \uCD08\uC694\uAE30\uB85C \uBD88\uB7EC \uC8FC\uC138\uC694.");return}ze.has(e.id)&&ze.size==1&&(Ct.f=e.id,Ct.d=Math.min(Ct.d,120)),ze.clear(),ze.add(e.id),Zo()}}),et("#allb").onclick=()=>{ze=new Set(i.filter(t=>t.st=="ok"&&(t.join||t.kind=="flag")).map(t=>t.id)),Zo()},et("#cmds").innerHTML="<button id=ccall class=hot>\uCD08\uC694\uAE30 \uC62C\uB9AC\uAE30</button><button id=cline>\uD55C \uC904\uB85C \uB9C9\uAE30</button><button id=cfw>\uC55E\uC73C\uB85C</button><button id=cbk>\uB4A4\uB85C</button><button id=cdrum>\uBD81 \uC6B8\uB9AC\uAE30</button>",et("#ccall").onclick=()=>{if(gt.t<os.call)return;let t=gt.call(3);os.call=gt.t+22,rn(t.length?`${t.length}\uCC99\uC774 \uB2EC\uB824\uC635\uB2C8\uB2E4.`:"\uBD80\uB97C \uBC30\uAC00 \uB354 \uC5C6\uC2B5\uB2C8\uB2E4.")},et("#cline").onclick=()=>{ze=new Set(i.filter(t=>t.st=="ok"&&(t.join||t.kind=="flag")).map(t=>t.id)),gt.order([...ze],{line:40}),rn("\uBB3C\uAE38\uC744 \uAC00\uB85C\uC9C8\uB7EC \uD55C \uC904\uB85C \uC12D\uB2C8\uB2E4.")},et("#cfw").onclick=()=>{gt.order([...ze],{d:110}),rn("\uC55E\uC73C\uB85C \uB098\uC544\uAC11\uB2C8\uB2E4.")},et("#cbk").onclick=()=>{gt.order([...ze],{d:-110}),rn("\uB4A4\uB85C \uBB3C\uB7EC\uB0A9\uB2C8\uB2E4.")},et("#cdrum").onclick=()=>{gt.t<os.drum||(gt.drum=gt.t+18,os.drum=gt.t+60,rn("\uBD81\uC18C\uB9AC\uC5D0 \uB9DE\uCDB0 \uB354 \uBE68\uB9AC \uC3E9\uB2C8\uB2E4."))},os={call:0,drum:0},Zo()}function Zo(){if(Ht!="cmd")return;et("#fleet").querySelectorAll("[data-id]").forEach(o=>{let c=Se(+o.dataset.id);o.className=(ze.has(c.id)?"sel ":"")+(c.st!="ok"?"x":!c.join&&c.kind!="flag"?"no":"");let h=o.querySelectorAll("u s");h[0].style.width=Math.max(0,c.hp/Te[c.kind].hp*100)+"%",h[1].style.width=Math.max(0,c.crew*100)+"%"});let i=et("#ccall"),t=et("#cdrum");i.disabled=gt.t<os.call,t.disabled=gt.t<os.drum;let e=gt.tide,n=et("#obj"),s=gt.log.rout,r=s?["\uB4A4\uCAD3\uAE30","\uC801\uC774 \uBB3C\uB7EC\uB0A9\uB2C8\uB2E4. \uC55E\uC73C\uB85C \uB098\uC544\uAC00\uC138\uC694."]:e>1?["\uBC84\uD2F0\uAE30",`\uBB3C\uC0B4\uC774 \uBC14\uB014 \uB54C\uAE4C\uC9C0 ${Math.max(0,Math.round(286-gt.t))}\uCD08`]:e>-1?["\uBB3C\uC0B4\uC774 \uBA48\uCDA4","\uACE7 \uBB3C\uC774 \uC801 \uCABD\uC73C\uB85C \uD750\uB985\uB2C8\uB2E4."]:["\uB098\uC544\uAC08 \uB54C","\uBB3C\uC0B4\uC774 \uC6B0\uB9AC \uD3B8\uC785\uB2C8\uB2E4. \uBAA8\uB450 \uC55E\uC73C\uB85C \uBCF4\uB0B4\uC138\uC694."],a=`<b>${r[0]}</b>${r[1]}<br>\uC801\uC758 \uAE30\uC138 ${Math.max(0,Math.round((gt.jm-24)/76*100))}%`;n.innerHTML!=a&&(n.innerHTML=a)}function md(){Ws=!0;let i=gt.lost[0],t=gt.lost[1],e=gt.done;if(Ht=="hist")Xs('<h2>\uCC9C\uD589</h2><p>\uADF8\uB0A0\uC758 \uC2F8\uC6C0\uC744 \uB05D\uAE4C\uC9C0 \uBCF4\uC558\uC2B5\uB2C8\uB2E4.</p><h3>\uC0DD\uAC01\uD574 \uBCFC \uBB3C\uC74C</h3><p>\uBB3C\uC0B4\uC774 \uBC14\uB00C\uC9C0 \uC54A\uC558\uB2E4\uBA74 \uC5B4\uB5BB\uAC8C \uB418\uC5C8\uC744\uAE4C\uC694?</p><p>\uB113\uC740 \uBC14\uB2E4\uC5D0\uC11C \uC2F8\uC6E0\uB2E4\uBA74 13\uCC99\uC774 \uBC84\uD2F8 \uC218 \uC788\uC5C8\uC744\uAE4C\uC694?</p><p>\uBD80\uD558 \uC7A5\uC218\uB4E4\uC774 \uB05D\uB0B4 \uC624\uC9C0 \uC54A\uC558\uB2E4\uBA74 \uC5B4\uB560\uC744\uAE4C\uC694?</p><div class=rw><button class="go r" id=a1>\uB9CC\uC57D\uC5D0\uB85C \uD655\uC778\uD558\uAE30</button><button class=go id=a2>\uB2E4\uC2DC \uBCF4\uAE30</button><button class="go g" id=a3>\uCC98\uC74C \uD654\uBA74</button></div>');else{let s=e=="win"||e=="hold",r=Se(0),a=Ht=="cmd"&&s?1+(t==0)+(r.hp/Te.flag.hp>=.6):0;a&&In.set("star",Math.max(a,+(In.get("star")||0))),Xs(`<h2>${s?"\uBB3C\uAE38\uC744 \uC9C0\uCF1C \uB0C8\uC2B5\uB2C8\uB2E4":e=="break"?"\uC801\uC774 \uB6AB\uACE0 \uC9C0\uB098\uAC14\uC2B5\uB2C8\uB2E4":"\uB300\uC7A5\uC120\uC744 \uC783\uC5C8\uC2B5\uB2C8\uB2E4"}</h2><p>\uBD80\uC21C \uC77C\uBCF8 \uBC30 ${i}\uCC99, \uC783\uC740 \uC870\uC120 \uBC30 ${t}\uCC99. \uC9C0\uB098\uAC04 \uC77C\uBCF8 \uBC30 ${gt.brk}\uCC99.</p>${Ht=="cmd"?`<div class=stars>${[["\uBB3C\uAE38\uC744 \uC9C0\uD0B4",s],["\uC870\uC120 \uBC30\uB97C \uD55C \uCC99\uB3C4 \uC783\uC9C0 \uC54A\uC74C",s&&t==0],["\uB300\uC7A5\uC120\uC774 \uD2BC\uD2BC\uD568(60% \uC774\uC0C1)",s&&r.hp/Te.flag.hp>=.6]].map(([o,c])=>`<span class="${c?"y":""}"><svg viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8z"/></svg>${o}</span>`).join("")}</div>`:""}<p>${s?"\uAE30\uB85D\uC5D0 \uB0A8\uC740 \uADF8\uB0A0\uC740 \uBD80\uC21C \uBC30 31\uCC99\uC785\uB2C8\uB2E4.":Ht=="cmd"?"\uB300\uC7A5\uC120 \uD63C\uC790 \uC624\uB798 \uB450\uBA74 \uC704\uD5D8\uD569\uB2C8\uB2E4. \uCD08\uC694\uAE30\uB97C \uC77C\uCC0D \uC62C\uB9AC\uACE0 \uD55C \uC904\uB85C \uB9C9\uC544 \uBCF4\uC138\uC694.":"\uC774 \uACB0\uACFC\uB294 \uACC4\uC0B0\uC785\uB2C8\uB2E4. \uB2E4\uB978 \uC870\uAC74\uACFC \uACAC\uC8FC\uC5B4 \uBCF4\uC138\uC694."}</p><div class=rw><button class="go r" id=a1>${Ht=="cmd"?"\uB2E4\uC2DC \uC9C0\uD718\uD558\uAE30":"\uB2E4\uB978 \uC870\uAC74\uC73C\uB85C"}</button><button class="go g" id=a3>\uCC98\uC74C \uD654\uBA74</button></div>`)}let n=Ht;et("#a1").onclick=()=>n=="cmd"?Bc():Oc(),et("#a2")&&(et("#a2").onclick=()=>Yn("hist")),et("#a3").onclick=()=>Yn("title")}var Nx=[["\uC6B8\uB3CC\uBAA9",0,4,0],["\uC9C4\uB3C4",-900,60,420],["\uD574\uB0A8",700,50,-900],["\uC591\uB3C4",-160,34,-1560],["\uC6B0\uC218\uC601 \uC55E\uBC14\uB2E4",-1150,3,-1500]],Ic=new Map,Ac=(i,t,e)=>{let n=Ic.get(i);return n||(n=document.createElement("div"),n.className=t,n.textContent=e,et("#labels").append(n),Ic.set(i,n)),n},hn=new G,Pc=[];function Ec(i,t,e,n,s){hn.set(t,e,n).project(Zt);let r=s&&hn.z<1&&Math.abs(hn.x)<.98&&Math.abs(hn.y)<.94&&!(hn.y>.5&&hn.x>.72)&&!(hn.y<-.8);if(r){let a=(hn.x*.5+.5)*innerWidth,o=(-hn.y*.5+.5)*innerHeight,c=(i.className[0]=="p"?22:16)*i.textContent.length*.5+6;Pc.some(h=>Math.abs(h[0]-a)<h[2]+c&&Math.abs(h[1]-o)<26)?r=!1:Pc.push([a,o,c])}i.style.display=r?"":"none",r&&(i.style.transform=`translate(${(hn.x*.5+.5)*innerWidth}px,${(-hn.y*.5+.5)*innerHeight}px) translate(-50%,-100%)`)}function Ux(){let i=Ht!="title",t=Zt.position.y>90;Pc=[];for(let e of gt.ships){if(!(e.role=="flag"||e.role=="an"||e.role=="kim"||e.role=="boss")&&!ze.has(e.id)&&!(Ct.f==e.id&&!yn)){let o=Ic.get("s"+e.id);o&&(o.style.display="none");continue}let s=ai(e.id),r=Math.hypot(s.x-Zt.position.x,s.z-Zt.position.z,Zt.position.y),a=Ac("s"+e.id,"s",e.name);a.textContent!=e.name&&(a.textContent=e.name),a.className="s"+(ze.has(e.id)&&Ht=="cmd"?" sel":""),Ec(a,s.x,e.sd?17:13,s.z,i&&e.st=="ok"&&r<900&&r>(e.kind=="flag"?48:26)&&(e.role!="boss"||Ht=="hist"&&gt.t>235))}Nx.forEach(e=>Ec(Ac(e[0],"p",e[0]),e[1],e[2],e[3],i&&t)),Dr&&Ec(Ac("mk","s","\uC5EC\uAE30\uB85C"),Dr.x,1,Dr.z,Mi-Dr.t<3&&Ht=="cmd")}function zc(i,t){let e=Gt.wake;for(let n of gt.ships){if(n.st=="gone")continue;let s=Math.cos(n.h),r=-Math.sin(n.h),a=Te[n.kind].len*.5,o=Te[n.kind].wid*.5;gt.flowAt(n.x,n.z,gt.f);let c=n.anc?Math.hypot(gt.f[0],gt.f[1]):Math.abs(n.v)*.9,h=Math.min(.5,c*.1)*i*.62;if(n.st=="ok"){if(c>.4){let u=n.anc?-Math.sign(gt.f[0]*s+gt.f[1]*r||1):1;e.add(n.x+s*a*.75*u,n.z+r*a*.75*u,o*1.9,h*1.5),e.add(n.x-s*a*.9*u,n.z-r*a*.9*u,o*2.3,h*1.5),e.add(n.x+r*o*1.05,n.z-s*o*1.05,o*1.1,h*.7),e.add(n.x-r*o*1.05,n.z+s*o*1.05,o*1.1,h*.7)}if(n.oar>.2){let u=Math.max(0,Math.sin(n.ph))*n.oar*i*.55;for(let d=-3;d<=3;d+=2)for(let l of[-1,1])e.add(n.x+s*d*a*.2+r*l*(o+4.4),n.z+r*d*a*.2-s*l*(o+4.4),2.4,u)}}else e.add(n.x,n.z,a*1.1*Math.min(1,n.tt/10),i*.5*(n.tt<34?1:0))}e.step(i)}var cn=Math.random;function Fx(i){for(let t of gt.ev){let e=t.id!==void 0?Se(t.id):null;if(!i)continue;let n=e?Math.hypot(e.x-Zt.position.x,e.z-Zt.position.z,Zt.position.y):0,s=0;if(e&&(hn.set(e.x,4,e.z).project(Zt),s=Math.max(-.8,Math.min(.8,hn.z<1?hn.x*.7:0))),t.type=="shot"){let r=Math.cos(e.h),a=-Math.sin(e.h),o=t.k==0?-a:t.k==1?a:r,c=t.k==0?r:t.k==1?-r:a,h=e.x+r*t.lx-a*t.lz,u=e.z+a*t.lx+r*t.lz,d=Se(t.to);n<1500&&Gt.fx.muzzle(h,4.75,u,o,c,t.big,e.vx*.5,e.vz*.5,t.dl),ls=Math.min(1,ls+.05);let l=Math.hypot(d.x-h,d.z-u),f=t.big?92:118,p=l/f+.05,v=t.hit?0:9+cn()*22,x=cn()*6.283,m=d.x+d.vx*p+(t.hit?t.sx*12*Math.cos(d.h):Math.cos(x)*v),M=d.z+d.vz*p+(t.hit?-t.sx*12*Math.sin(d.h):Math.sin(x)*v),E=t.hit?1.2+cn()*2.2:0,T=9.8;Gt.fx.fly(h,4.8,u,(m-h)/p,(E-4.8)/p+.5*T*p,(M-u)/p,p,t.big?2.3:.34,t.big?.13:.14,T,t.big?3:2,t.dl),Vs.push({t:Mi+t.dl,f:()=>De.ev("cannon",n,s)}),Vs.push({t:Mi+(t.dl+p)/Math.max(1,yi),f:()=>{t.hit?(Gt.fx.hit(m,E+.6,M,d.vx,d.vz),De.ev("crash",n+l*.5,s)):(Gt.fx.splash(m,M,t.big?2.5:1.7,Gt.wake),De.ev("splash",n+l*.5,s))}})}else if(t.type=="arrow"||t.type=="gun"){let r=Se(t.to),a=t.type=="gun";if(n<700){let o=en?t.n:Math.ceil(t.n/2);for(let c=0;c<o;c++){let h=Te[e.kind].len*.34,u=(cn()*2-1)*h,d=e.x+Math.cos(e.h)*u,l=e.z-Math.sin(e.h)*u,f=(cn()*2-1)*Te[r.kind].len*.36,p=r.x+Math.cos(r.h)*f+(cn()-.5)*5,v=r.z-Math.sin(r.h)*f+(cn()-.5)*5,x=Math.hypot(p-d,v-l),m=e.sd?5.3:4.4,M=r.sd?4.6:3.4,E=cn()*(a?.7:.5);if(a){let T=(p-d)/x,w=(v-l)/x;Gt.fx.fly(d,m,l,T*240,(M-m)/x*240,w*240,x/240,7,.035,0,4,E),Gt.fx.p(d+T,m,l+w,0,0,0,.09,1.1,1.5,3,[4,2.2,.8],1,E);for(let S=0;S<(en?2:1);S++)Gt.fx.p(d+T*1.5,m,l+w*1.5,T*(4+cn()*5),cn(),w*(4+cn()*5),3+cn()*3,.3,2.6+cn()*1.4,0,[.66,.65,.63],.42,E)}else{let T=x/46+.12;Gt.fx.fly(d,m,l,(p-d)/T,(M-m)/T+4.9*T,(v-l)/T,T,t.fire?1.6:1.15,t.fire?.16:.022,9.8,t.fire?1:0,E)}}}De.ev(a?"gun":"arrow",n,s),ls=Math.min(1,ls+.012)}else if(t.type=="crash"){let r=Math.hypot(t.x-Zt.position.x,t.z-Zt.position.z);Gt.fx.hit(t.x,1.6,t.z,0,0),Gt.fx.splash(t.x,t.z,1.3,Gt.wake),De.ev("crash",r,0)}else t.type=="signal"?(De.ev("horn",0,0),Ht=="what"&&rn("\uB300\uC7A5\uC120\uC774 \uCD08\uC694\uAE30\uB97C \uC62C\uB9BD\uB2C8\uB2E4.")):t.type=="boss"&&Ht!="hist"?rn("\uC801\uC758 \uC7A5\uC218\uAC00 \uC4F0\uB7EC\uC84C\uC2B5\uB2C8\uB2E4. \uC801\uC758 \uAE30\uC138\uAC00 \uAEBE\uC785\uB2C8\uB2E4."):t.type=="rout"&&Ht!="hist"?(rn("\uC77C\uBCF8 \uBC30\uB4E4\uC774 \uBC43\uBA38\uB9AC\uB97C \uB3CC\uB824 \uBB3C\uB7EC\uB0A9\uB2C8\uB2E4."),De.ev("gong",0,0)):(t.type=="turn"||t.type=="charge")&&De.ev(t.type=="charge"?"horn":"gong",0,0)}gt.ev.length=0}var Vs=[],ld=new Map;function Ox(i){for(let t of gt.ships){if(t.st=="gone"||!(t.fire>.05||t.st=="sink"&&t.fire>0))continue;let e=Math.hypot(t.x-Zt.position.x,t.z-Zt.position.z);if(e>1600)continue;let n=(t.fire*7+2)*(en?1:.5)*(e>500?.4:1),s=(ld.get(t.id)||0)+i*n;for(;s>1;){s--;let r=Te[t.kind].len*.36,a=(cn()*2-1)*r*Math.min(1,t.fire+.3),o=(t.sd?4.6:3.6)-(t.st=="sink"?gd(t):0);o>-.5&&Gt.fx.burn(t.x+Math.cos(t.h)*a,Math.max(.3,o),t.z-Math.sin(t.h)*a,1+t.fire*1.3,t.vx,t.vz)}ld.set(t.id,s)}}var gd=i=>{let t=i.tt/46;return t*t*12+t*1.2};function Bx(){let i=Gt.ships;i.begin(Zt);let t=Jt.uT.value;for(let e of gt.ships){if(e.st=="gone")continue;let n=Br[e.id]||e,s=Math.min(1,ri/.25),r=e.h-n.h;r>3.14&&(r-=6.283),r<-3.14&&(r+=6.283);let a=e.kind=="small"?1.7:e.kind=="seki"?1.15:.72,o=e.seed*50,c=1+Math.min(3,Math.abs(gt.tide))*.12,h=(Math.sin(t*1.05+o)*.11+Math.sin(t*1.7+o*2)*.05)*c,u=(Math.sin(t*.95+o*3)*.022+Math.sin(t*1.63+o)*.011)*a*c+e.roll,d=(Math.sin(t*1.13+o*5)*.012+e.v*.0022)*a*c;if(e.st=="sink"){let l=e.tt/46;h-=gd(e),u+=(e.seed>.5?1:-1)*Math.min(1.25,l*l*2.4+l*.4),d+=(e.seed*1.6-.8)*l*.9}i.put({kind:e.kind,x:n.x+(e.x-n.x)*s,y:h,z:n.z+(e.z-n.z)*s,h:n.h+r*s,roll:u,pitch:d,seed:e.seed,ph:e.ph+(e.oar>.05?(.5+Math.abs(e.v)*.75)*1.5*ri:0),oar:e.st=="sink"?0:e.oar,sail:e.sail,char:Math.min(1,e.fire*1.1+(e.st=="sink"?.15:0)+(1-Math.max(0,e.hp)/Te[e.kind].hp)*.12),act:Math.min(1,e.act*1.4),cas:e.st=="sink"?Math.min(1,.3+e.tt/12):Math.max(0,(1-e.crew)*.85),wind:.55+Math.PI-e.h-.6})}i.end(en>0)}var Lc=performance.now(),$o=1/60,Lr=0,Wo=0,zx=i=>{let t=Math.floor(i),e=Math.floor((i-t)*60);return(t<12?"\uC624\uC804 ":"\uC624\uD6C4 ")+((t+11)%12+1)+":"+String(e).padStart(2,"0")};function kc(i){Mi+=i;let t=Hs&&et("#dlg").hidden&&!Ws||Ht=="title",e=t?i*(Ht=="title"?1:yi):0;if(Jt.uT.value+=t?i*Math.min(yi,2):0,Gt.fx.t=Jt.uT.value,t){ri+=e;let o=0;for(;ri>=.25&&o++<8;)if(ri-=.25,Br=gt.ships.map(c=>({x:c.x,z:c.z,h:c.h})),gt.step(),Fx(!0),Ht=="title"&&gt.t>118&&Yn("title"),gt.done&&!Ws&&Ht!="title"){md();break}for(let c=Vs.length;c--;)Vs[c].t<=Mi&&(Vs[c].f(),Vs.splice(c,1));Ox(e),Wo+=e,Wo>(en?.033:.066)&&(zc(Math.min(Wo,.4)),Wo=0)}ls=Math.max(0,ls-i*.09);let n=Rr(gt.t+ri);Gt.sky.set(Ht=="title"?9.1:n),Jt.uTide.value=gt.tide||0,gt.vor.forEach((o,c)=>Jt.uVor.value[c].w=o[3]*(gt.vs||0)),Jt.uChop.value=.92+.07*Math.abs(gt.tide||0);let s=yn||Ht=="title"?wx(i):Tx(i),r=Gt.land.at(Ee.x,Ee.z);if(Ee.y=Math.max(Ee.y,r+4,2.4),Ee.y<20)for(let o of gt.ships){if(o.st=="gone")continue;let c=ai(o.id),h=Ee.x-c.x,u=Ee.z-c.z;if(h*h+u*u>1600)continue;let d=Math.cos(o.h),l=Math.sin(o.h),f=Math.max(0,Math.abs(h*d-u*l)-Te[o.kind].len*.5),p=Math.max(0,Math.abs(h*l+u*d)-Te[o.kind].wid*.5),v=1-Math.min(1,Math.max(0,Math.hypot(f,p)-3)/12);v>0&&(Ee.y=Math.max(Ee.y,Ee.y+(20-Ee.y)*v*v*(3-2*v)))}Zt.position.copy(Ee),Zt.lookAt(_n),innerWidth<innerHeight&&(Zt.fov*=1.35),Zt.near=s<70?.5:2,Zt.updateProjectionMatrix(),Zt.updateMatrixWorld(),Zt.matrixWorldInverse.copy(Zt.matrixWorld).invert(),Bx(),Dc.draw(),Nc.draw(),Gt.tr.userData.lod(Zt.position,[90,190,330][en]),Gt.fx.flush(),Xo.visible=Fr||Ht=="hist"&&yn&&gt.t>298&&gt.t<318||Xo.material.uniforms.uA.value>.02;{let o=Xo.material.uniforms.uA,c=Fr||Ht=="hist"&&yn&&gt.t>299&&gt.t<317?1:0;o.value+=(c-o.value)*Math.min(1,i*3)}if(Gt.render(_n,Math.min(s,560)),qo-=i,Ux(),Ht!="title"&&(Cx(),qo<0)){qo=.2,et("#clk b").textContent=zx(n);let o=Math.abs(Cr(n,gt.o.tide))/.5144,c=gt.tide;et("#tv").textContent=o<.8?"\uBB3C\uC0B4 \uBA48\uCDA4":o.toFixed(1)+"\uB178\uD2B8",et("#tw").textContent=o<.8?"\uACE7 \uBC14\uB01D\uB2C8\uB2E4":c>0?"\uC77C\uBCF8 \uBC30\uB97C \uBC00\uC5B4 \uC90C":"\uC77C\uBCF8 \uBC30\uB97C \uBC00\uC5B4\uB0C4",et("#tide").className=c>0?"w":"",et("#ndl").setAttribute("transform",`rotate(${c>0?-46.6:133.4}) scale(${o<.8?.35:.55+o*.045})`),et("#nj").textContent=gt.ships.filter(h=>h.sd==1&&h.st=="ok").length,et("#nw").textContent=gt.alive,Zo(),fd()}let a=Se(0);De.tick(Math.abs(gt.tide||0),ls,Math.hypot(Zt.position.y,Math.min(300,s*.3)))}function xd(i){let t=Math.min(.1,(i-Lc)/1e3);Lc=i,$o+=(t-$o)*.05,document.hidden||(kc(t),$o>1/33?(Lr+=t,Lr>2.5&&Gt.res>.55?(Gt.res*=.85,Gt.size(),Lr=0):Lr>4&&en>0&&!Jo.has("q")&&(In.get("q")??"a")=="a"&&In.get("aq")!==String(en-1)&&(In.set("aq",en-1),Ht=="title"&&et("#dlg").hidden&&In.get("aq")===String(en-1)&&location.reload())):Lr=0),requestAnimationFrame(xd)}addEventListener("resize",()=>Gt.size());Yn("title");kc(.016);et("#load").className="o";setTimeout(()=>et("#load").remove(),1e3);Object.assign(window,{__app:{v:Gt,frame:kc,start:Yn,seek:Uc,get sim(){return gt},orb:Ct,set auto(i){yn=i},get auto(){return yn},say:rn,what:Oc,brief:Bc,showCard:dd,finish:md}});Jo.has("still")||requestAnimationFrame(i=>{Lc=i,xd(i)});window.__ready=1;export{kc as frame};
