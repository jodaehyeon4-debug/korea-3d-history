var yc=0,tl=1,Mc=2;var el=1,bc=2,Cn=3,Hn=0,Ze=1,Ee=2,Wn=0,Mi=1,nl=2,il=3,sl=4,Qr=5,si=100,Sc=101,wc=102,Ec=103,Tc=104,ta=200,ea=201,Ac=202,Rc=203,Pr=204,Ki=205,Cc=206,Ic=207,Pc=208,Lc=209,Dc=210,Uc=211,Nc=212,Fc=213,Oc=214,na=0,ia=1,sa=2,bi=3,ra=4,aa=5,oa=6,la=7,rl=0,Bc=1,zc=2,Xn=0,kc=1,Hc=2,Vc=3,Gc=4,Wc=5,Xc=6,qc=7;var al=300,Ai=301,Ri=302,ca=303,ha=304,Zs=306,ri=1e3,ii=1001,Lr=1002,Ae=1003,$c=1004;var Js=1005;var we=1006,ua=1007;var Oe=1008;var Xe=1009,ol=1010,ll=1011,cs=1012,fa=1013,ci=1014,In=1015,xn=1016,da=1017,pa=1018,hs=1020,cl=35902,hl=35899,ul=1021,Ks=1022,ze=1023,ji=1026,us=1027,Ci=1028,ma=1029,Ii=1030,ga=1031;var xa=1033,js=33776,Qs=33777,tr=33778,er=33779,va=35840,_a=35841,ya=35842,Ma=35843,ba=36196,Sa=37492,wa=37496,Ea=37808,Ta=37809,Aa=37810,Ra=37811,Ca=37812,Ia=37813,Pa=37814,La=37815,Da=37816,Ua=37817,Na=37818,Fa=37819,Oa=37820,Ba=37821,za=36492,ka=36494,Ha=36495,Va=36283,Ga=36284,Wa=36285,Xa=36286;var Cs=2300,Dr=2301,Cr=2302,Xo=2400,qo=2401,$o=2402;var Yc=3200,Zc=3201;var Jc=0,Kc=1,ln="",rn="srgb",Be="srgb-linear",Is="linear",ee="srgb";var yi=7680;var fl=7682;var dl=514;var Yo=519,jc=512,Qc=513,th=514,pl=515,eh=516,nh=517,ih=518,sh=519,Zo=35044;var Ie="300 es",bn=2e3,Ps=2001;var Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bo=Math.PI/180,Ur=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function fu(i,t){return(i%t+t)%t}function So(i,t,e){return(1-e)*i+e*t}function Ss(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),w=Math.atan2(T,p*v);m=Math.sin(m*w)/T,o=Math.sin(o*w)/T}let _=o*v;if(l=l*m+f*_,c=c*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wo.copy(this).projectOnVector(t),this.sub(wo)}reflect(t){return this.sub(wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wo=new H,tc=new Sn,Ft=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],T=s[2],w=s[5],E=s[8];return r[0]=a*x+o*v+l*T,r[3]=a*m+o*y+l*w,r[6]=a*p+o*_+l*E,r[1]=c*x+h*v+u*T,r[4]=c*m+h*y+u*w,r[7]=c*p+h*_+u*E,r[2]=f*x+d*v+g*T,r[5]=f*m+d*y+g*w,r[8]=f*p+d*_+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Eo.makeScale(t,e)),this}rotate(t){return this.premultiply(Eo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Eo=new Ft;function ml(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rh(){let i=Qi("canvas");return i.style.display="block",i}var ec={};function ts(i){i in ec||(ec[i]=!0,console.warn(i))}function ah(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nc=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function du(){let i={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ee&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ee&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ln?Is:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ts("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ts("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Be]:{primaries:t,whitePoint:n,transfer:Is,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var Zt=du();function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oi,Nr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Oi===void 0&&(Oi=Qi("canvas")),Oi.width=t.width,Oi.height=t.height;let s=Oi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Oi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=kn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kn(e[n]/255)*255):e[n]=kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pu=0,es=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(To(s[a].image)):r.push(To(s[a]))}else r=To(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function To(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mu=0,Ao=new H,Re=class i extends Vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=we,a=Oe,o=ze,l=Xe,c=i.DEFAULT_ANISOTROPY,h=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=nr(),this.name="",this.source=new es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ri:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Lr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ri:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Lr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=al;Re.DEFAULT_ANISOTROPY=1;var ne=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,T=(p+1)/2,w=(h+f)/4,E=(u+x)/4,R=(g+m)/4;return y>_&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=E/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=R/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fr=class extends Vn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:we,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Re(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:we,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new es(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Fr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ls=class extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Or=class extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cr.copy(n.boundingBox)),cr.applyMatrix4(t.matrixWorld),this.union(cr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),hr.subVectors(this.max,ws),Bi.subVectors(t.a,ws),zi.subVectors(t.b,ws),ki.subVectors(t.c,ws),Jn.subVectors(zi,Bi),Kn.subVectors(ki,zi),gi.subVectors(Bi,ki);let e=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-gi.z,gi.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,gi.z,0,-gi.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-gi.y,gi.x,0];return!Ro(e,Bi,zi,ki,hr)||(e=[1,0,0,0,1,0,0,0,1],!Ro(e,Bi,zi,ki,hr))?!1:(ur.crossVectors(Jn,Kn),e=[ur.x,ur.y,ur.z],Ro(e,Bi,zi,ki,hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Dn=[new H,new H,new H,new H,new H,new H,new H,new H],_n=new H,cr=new Rn,Bi=new H,zi=new H,ki=new H,Jn=new H,Kn=new H,gi=new H,ws=new H,hr=new H,ur=new H,xi=new H;function Ro(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xi.fromArray(i,r);let o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=t.dot(xi),c=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var gu=new Rn,Es=new H,Co=new H,ns=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Es.subVectors(t,this.center);let e=Es.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Es.copy(t.center).add(Co)),this.expandByPoint(Es.copy(t.center).sub(Co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Un=new H,Io=new H,fr=new H,jn=new H,Po=new H,dr=new H,Lo=new H,Br=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Io.copy(t).add(e).multiplyScalar(.5),fr.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(Io);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fr),o=jn.dot(this.direction),l=-jn.dot(fr),c=jn.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Io).addScaledVector(fr,f),d}intersectSphere(t,e){Un.subVectors(t.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){Po.subVectors(e,t),dr.subVectors(n,t),Lo.crossVectors(Po,dr);let a=this.direction.dot(Lo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;jn.subVectors(this.origin,t);let l=o*this.direction.dot(dr.crossVectors(jn,dr));if(l<0)return null;let c=o*this.direction.dot(Po.cross(jn));if(c<0||l+c>a)return null;let h=-o*jn.dot(Lo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Hi.setFromMatrixColumn(t,0).length(),r=1/Hi.setFromMatrixColumn(t,1).length(),a=1/Hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xu,t,vu)}lookAt(t,e,n){let s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),Qn.crossVectors(n,nn),Qn.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),Qn.crossVectors(n,nn)),Qn.normalize(),pr.crossVectors(nn,Qn),s[0]=Qn.x,s[4]=pr.x,s[8]=nn.x,s[1]=Qn.y,s[5]=pr.y,s[9]=nn.y,s[2]=Qn.z,s[6]=pr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],_=n[11],T=n[15],w=s[0],E=s[4],R=s[8],b=s[12],M=s[1],C=s[5],L=s[9],N=s[13],O=s[2],V=s[6],k=s[10],Y=s[14],F=s[3],K=s[7],ot=s[11],mt=s[15];return r[0]=a*w+o*M+l*O+c*F,r[4]=a*E+o*C+l*V+c*K,r[8]=a*R+o*L+l*k+c*ot,r[12]=a*b+o*N+l*Y+c*mt,r[1]=h*w+u*M+f*O+d*F,r[5]=h*E+u*C+f*V+d*K,r[9]=h*R+u*L+f*k+d*ot,r[13]=h*b+u*N+f*Y+d*mt,r[2]=g*w+x*M+m*O+p*F,r[6]=g*E+x*C+m*V+p*K,r[10]=g*R+x*L+m*k+p*ot,r[14]=g*b+x*N+m*Y+p*mt,r[3]=v*w+y*M+_*O+T*F,r[7]=v*E+y*C+_*V+T*K,r[11]=v*R+y*L+_*k+T*ot,r[15]=v*b+y*N+_*Y+T*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+x*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*c-x*f*c+x*l*d-o*m*d-u*l*p+o*f*p,y=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,_=h*x*c-g*u*c+g*o*d-a*x*d-h*o*p+a*u*p,T=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,w=e*v+n*y+s*_+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=v*E,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*E,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*E,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*E,t[4]=y*E,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*E,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*E,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*E,t[8]=_*E,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*E,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*E,t[12]=T*E,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*E,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*E,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,m=a*u,p=o*u,v=l*c,y=l*h,_=l*u,T=n.x,w=n.y,E=n.z;return s[0]=(1-(x+p))*T,s[1]=(d+_)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+y)*E,s[9]=(m-v)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Hi.set(s[0],s[1],s[2]).length(),a=Hi.set(s[4],s[5],s[6]).length(),o=Hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yn.copy(this);let c=1/r,h=1/a,u=1/o;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,e.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=bn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===bn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ps)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=bn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===bn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ps)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hi=new H,yn=new le,xu=new H(0,0,0),vu=new H(1,1,1),Qn=new H,pr=new H,nn=new H,sc=new le,rc=new Sn,pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rc.setFromEuler(this),this.setFromQuaternion(rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_u=0,ac=new H,Vi=new Sn,Nn=new le,mr=new H,Ts=new H,yu=new H,Mu=new Sn,oc=new H(1,0,0),lc=new H(0,1,0),cc=new H(0,0,1),hc={type:"added"},bu={type:"removed"},Gi={type:"childadded",child:null},Do={type:"childremoved",child:null},mn=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new pn,n=new Sn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Ft}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(oc,t)}rotateY(t){return this.rotateOnAxis(lc,t)}rotateZ(t){return this.rotateOnAxis(cc,t)}translateOnAxis(t,e){return ac.copy(t).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oc,t)}translateY(t){return this.translateOnAxis(lc,t)}translateZ(t){return this.translateOnAxis(cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mr.copy(t):mr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Ts,mr,this.up):Nn.lookAt(mr,Ts,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bu),Do.child=t,this.dispatchEvent(Do),Do.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,t,yu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Mu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};mn.DEFAULT_UP=new H(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new H,Fn=new H,Uo=new H,On=new H,Wi=new H,Xi=new H,uc=new H,No=new H,Fo=new H,Oo=new H,Bo=new ne,zo=new ne,ko=new ne,ni=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mn.subVectors(s,e),Fn.subVectors(n,e),Uo.subVectors(t,e);let a=Mn.dot(Mn),o=Mn.dot(Fn),l=Mn.dot(Uo),c=Fn.dot(Fn),h=Fn.dot(Uo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Bo.setScalar(0),zo.setScalar(0),ko.setScalar(0),Bo.fromBufferAttribute(t,e),zo.fromBufferAttribute(t,n),ko.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bo,r.x),a.addScaledVector(zo,r.y),a.addScaledVector(ko,r.z),a}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),Fn.subVectors(t,e),Mn.cross(Fn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),Mn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Wi.subVectors(s,n),Xi.subVectors(r,n),No.subVectors(t,n);let l=Wi.dot(No),c=Xi.dot(No);if(l<=0&&c<=0)return e.copy(n);Fo.subVectors(t,s);let h=Wi.dot(Fo),u=Xi.dot(Fo);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Wi,a);Oo.subVectors(t,r);let d=Wi.dot(Oo),g=Xi.dot(Oo);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Xi,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return uc.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(uc,o);let p=1/(m+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(Wi,a).addScaledVector(Xi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Ho(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=fu(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ho(a,r,t+1/3),this.g=Ho(a,r,t),this.b=Ho(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Zt.workingToColorSpace(Ve.copy(this),t),Math.round($t(Ve.r*255,0,255))*65536+Math.round($t(Ve.g*255,0,255))*256+Math.round($t(Ve.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=rn){Zt.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(gr);let n=So(ti.h,gr.h,e),s=So(ti.s,gr.s,e),r=So(ti.l,gr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Bt;Bt.NAMES=oh;var Su=0,Si=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=Mi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pr,this.blendDst=Ki,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ki&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Us=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bn=wu();function wu(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Eu(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=$t(i,-65504,65504),Bn.floatView[0]=i;let t=Bn.uint32View[0],e=t>>23&511;return Bn.baseTable[e]+((t&8388607)>>Bn.shiftTable[e])}function Tu(i){let t=i>>10;return Bn.uint32View[0]=Bn.mantissaTable[Bn.offsetTable[t]+(i&1023)]+Bn.exponentTable[t],Bn.floatView[0]}var Ns=class{static toHalfFloat(t){return Eu(t)}static fromHalfFloat(t){return Tu(t)}},Se=new H,xr=new Vt,Au=0,Kt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Au++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zo,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ss(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zo&&(t.usage=this.usage),t}};var Fs=class extends Kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Os=class extends Kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var an=class extends Kt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ru=0,fn=new le,Vo=new mn,qi=new H,sn=new Rn,As=new Rn,Ne=new H,Fe=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ml(t)?Os:Fs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return Vo.lookAt(t),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new an(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(sn.min,As.min),sn.expandByPoint(Ne),Ne.addVectors(sn.max,As.max),sn.expandByPoint(Ne)):(sn.expandByPoint(As.min),sn.expandByPoint(As.max))}sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ne.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(t,c),Ne.add(qi)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new H,l[R]=new H;let c=new H,h=new H,u=new H,f=new Vt,d=new Vt,g=new Vt,x=new H,m=new H;function p(R,b,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),o[R].add(x),o[b].add(x),o[M].add(x),l[R].add(m),l[b].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,b=v.length;R<b;++R){let M=v[R],C=M.start,L=M.count;for(let N=C,O=C+L;N<O;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new H,_=new H,T=new H,w=new H;function E(R){T.fromBufferAttribute(s,R),w.copy(T);let b=o[R];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),_.crossVectors(w,b);let C=_.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,b=v.length;R<b;++R){let M=v[R],C=M.start,L=M.count;for(let N=C,O=C+L;N<O;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Kt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fc=new le,vi=new Br,vr=new ns,dc=new H,_r=new H,yr=new H,Mr=new H,Go=new H,br=new H,pc=new H,Sr=new H,ie=class extends mn{constructor(t=new Fe,e=new Us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Go.fromBufferAttribute(u,t),a?br.addScaledVector(Go,h):br.addScaledVector(Go.sub(e),h))}e.add(br)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(vr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(vr,dc)===null||vi.origin.distanceToSquared(dc)>(t.far-t.near)**2))&&(fc.copy(r).invert(),vi.copy(t.ray).applyMatrix4(fc),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){let w=o.getX(_),E=o.getX(_+1),R=o.getX(_+2);s=wr(this,p,t,n,c,h,u,w,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=wr(this,a,t,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){let w=_,E=_+1,R=_+2;s=wr(this,p,t,n,c,h,u,w,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;s=wr(this,a,t,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cu(i,t,e,n,s,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Hn,o),l===null)return null;Sr.copy(o),Sr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sr);return c<e.near||c>e.far?null:{distance:c,point:Sr.clone(),object:i}}function wr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,_r),i.getVertexPosition(l,yr),i.getVertexPosition(c,Mr);let h=Cu(i,t,e,n,_r,yr,Mr,pc);if(h){let u=new H;ni.getBarycoord(pc,_r,yr,Mr,u),s&&(h.uv=ni.getInterpolatedAttribute(s,o,l,c,u,new Vt)),r&&(h.uv1=ni.getInterpolatedAttribute(r,o,l,c,u,new Vt)),a&&(h.normal=ni.getInterpolatedAttribute(a,o,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new H,materialIndex:0};ni.getNormal(_r,yr,Mr,f.normal),h.face=f,h.barycoord=u}return h}var ai=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new an(c,3)),this.setAttribute("normal",new an(h,3)),this.setAttribute("uv",new an(u,2));function g(x,m,p,v,y,_,T,w,E,R,b){let M=_/E,C=T/R,L=_/2,N=T/2,O=w/2,V=E+1,k=R+1,Y=0,F=0,K=new H;for(let ot=0;ot<k;ot++){let mt=ot*C-N;for(let et=0;et<V;et++){let Nt=et*M-L;K[x]=Nt*v,K[m]=mt*y,K[p]=O,c.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[p]=w>0?1:-1,h.push(K.x,K.y,K.z),u.push(et/E),u.push(1-ot/R),Y+=1}}for(let ot=0;ot<R;ot++)for(let mt=0;mt<E;mt++){let et=f+mt+V*ot,Nt=f+mt+V*(ot+1),jt=f+(mt+1)+V*(ot+1),Wt=f+(mt+1)+V*ot;l.push(et,Nt,Wt),l.push(Nt,jt,Wt),F+=6}o.addGroup(d,F,b),d+=F,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Pi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=Pi(i[e]);for(let s in n)t[s]=n[s]}return t}function Iu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var lh={clone:Pi,merge:qe},Pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pu,this.fragmentShader=Lu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pi(t.uniforms),this.uniformsGroups=Iu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Bs=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ei=new H,mc=new Vt,gc=new Vt,Ge=class extends Bs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,mc,gc),e.subVectors(gc,mc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$i=-90,Yi=1,zr=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge($i,Yi,t,e);s.layers=this.layers,this.add(s);let r=new Ge($i,Yi,t,e);r.layers=this.layers,this.add(r);let a=new Ge($i,Yi,t,e);a.layers=this.layers,this.add(a);let o=new Ge($i,Yi,t,e);o.layers=this.layers,this.add(o);let l=new Ge($i,Yi,t,e);l.layers=this.layers,this.add(l);let c=new Ge($i,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},zs=class extends Re{constructor(t=[],e=Ai,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kr=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Wn});r.uniforms.tEquirect.value=e;let a=new ie(s,r),o=e.minFilter;return e.minFilter===Oe&&(e.minFilter=we),new zr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},zn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Du={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Du)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var We=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Qe=class extends Re{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ae,h=Ae,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=class extends Kt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Wo=new H,Uu=new H,Nu=new Ft,An=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wo.subVectors(n,e).cross(Uu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Wo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Nu.getNormalMatrix(t),s=this.coplanarPoint(Wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new ns,Fu=new Vt(.5,.5),Er=new H,wi=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],y=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,p-g,T-v).normalize(),s[1].setComponents(c+a,d+h,p+g,T+v).normalize(),s[2].setComponents(c+o,d+u,p+x,T+y).normalize(),s[3].setComponents(c-o,d-u,p-x,T-y).normalize(),n)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,d-f,p-m,T-_).normalize();else if(s[4].setComponents(c-l,d-f,p-m,T-_).normalize(),e===bn)s[5].setComponents(c+l,d+f,p+m,T+_).normalize();else if(e===Ps)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){_i.center.set(0,0,0);let e=Fu.distanceTo(t.center);return _i.radius=.7071067811865476+e,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Er.x=s.normal.x>0?t.max.x:t.min.x,Er.y=s.normal.y>0?t.max.y:t.min.y,Er.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Er)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ks=class extends Re{constructor(t,e,n=ci,s,r,a,o=Ae,l=Ae,c,h=ji,u=1){if(h!==ji&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hs=class extends Re{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};function Ou(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ch(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Vu(i,t,r,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Vs(r,a,e,o,l,c,0),a}function ch(i,t,e,n,s){let r;if(s===Qu(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=xc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=xc(a/n|0,i[a],i[a+1],r);return r&&rs(r,r.next)&&(Ws(r),r=r.next),r}function Ei(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rs(e,e.next)||xe(e.prev,e,e.next)===0)){if(Ws(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&$u(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?zu(i,n,s,r):Bu(i)){t.push(l.i,i.i,c.i),Ws(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ku(Ei(i),t),Vs(i,t,e,n,s,r,2)):a===2&&Hu(i,t,e,n,s,r):Vs(Ei(i),t,e,n,s,r,1);break}}}function Bu(i){let t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Rs(s,o,r,l,a,c,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zu(i,t,e,n){let s=i.prev,r=i,a=i.next;if(xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),p=Jo(d,g,t,e,n),v=Jo(x,m,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Rs(o,h,l,u,c,f,y.x,y.y)&&xe(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Rs(o,h,l,u,c,f,_.x,_.y)&&xe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Rs(o,h,l,u,c,f,y.x,y.y)&&xe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Rs(o,h,l,u,c,f,_.x,_.y)&&xe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ku(i,t){let e=i;do{let n=e.prev,s=e.next.next;!rs(n,s)&&uh(n,e,e.next,s)&&Gs(n,s)&&Gs(s,n)&&(t.push(n.i,e.i,s.i),Ws(e),Ws(e.next),e=i=s),e=e.next}while(e!==i);return Ei(e)}function Hu(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ju(a,o)){let l=fh(a,o);a=Ei(a,a.next),l=Ei(l,l.next),Vs(a,t,e,n,s,r,0),Vs(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Vu(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ch(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Zu(c))}s.sort(Gu);for(let r=0;r<s.length;r++)e=Wu(s[r],e);return e}function Gu(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Wu(i,t){let e=Xu(i,t);if(!e)return t;let n=fh(e,i);return Ei(n,n.next),Ei(e,e.next)}function Xu(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(rs(i,e))return e;do{if(rs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&hh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Gs(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&qu(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function qu(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function $u(i,t,e,n){let s=i;do s.z===0&&(s.z=Jo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yu(s)}function Yu(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Jo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Rs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&hh(i,t,e,n,s,r,a,o)}function Ju(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ku(i,t)&&(Gs(i,t)&&Gs(t,i)&&ju(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||rs(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rs(i,t){return i.x===t.x&&i.y===t.y}function uh(i,t,e,n){let s=Ar(xe(i,t,e)),r=Ar(xe(i,t,n)),a=Ar(xe(e,n,i)),o=Ar(xe(e,n,t));return!!(s!==r&&a!==o||s===0&&Tr(i,e,t)||r===0&&Tr(i,n,t)||a===0&&Tr(e,i,n)||o===0&&Tr(e,t,n))}function Tr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ar(i){return i>0?1:i<0?-1:0}function Ku(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gs(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function ju(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function fh(i,t){let e=Ko(i.i,i.x,i.y),n=Ko(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xc(i,t,e,n){let s=Ko(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ko(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qu(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var jo=class{static triangulate(t,e,n=2){return Ou(t,e,n)}},Gn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];vc(t),_c(n,t);let a=t.length;e.forEach(vc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,_c(n,e[l]);let o=jo.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function vc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _c(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xs=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-a;for(let y=0;y<c;y++){let _=y*u-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let y=v+c*p,_=v+c*(p+1),T=v+1+c*(p+1),w=v+1+c*p;d.push(y,_,w),d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new an(g,3)),this.setAttribute("normal",new an(x,3)),this.setAttribute("uv",new an(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var qs=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new H,f=new H,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let w=T/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+_,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let y=h[p][v+1],_=h[p][v],T=h[p+1][v],w=h[p+1][v+1];(p!==0||a>0)&&d.push(y,_,w),(p!==n-1||l<Math.PI)&&d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new an(g,3)),this.setAttribute("normal",new an(x,3)),this.setAttribute("uv",new an(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ce=class extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Hr=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vr=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function tf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ti=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gr=class extends Ti{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xo,endingEnd:Xo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qo:r=t,o=2*e-n;break;case $o:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qo:a=t,l=2*n-e;break;case $o:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+v*a[c+T]+y*a[l+T]+_*a[u+T];return r}},Wr=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Xr=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},on=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rr(e,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rr(t.times,Array),values:Rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Cs:e=this.InterpolantFactoryMethodDiscrete;break;case Dr:e=this.InterpolantFactoryMethodLinear;break;case Cr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return Dr;case this.InterpolantFactoryMethodSmooth:return Cr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&tf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=Dr;var oi=class extends on{constructor(t,e,n){super(t,e,n)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Cs;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};qr.prototype.ValueTypeName="color";var $r=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};$r.prototype.ValueTypeName="number";var Yr=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},$s=class extends on{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yr(this.times,this.values,this.getValueSize(),t)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends on{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Cs;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};Zr.prototype.ValueTypeName="vector";var Ir={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Jr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},dh=new Jr,as=class{constructor(t){this.manager=t!==void 0?t:dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zi=new WeakMap,Kr=class extends as{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ir.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Zi.get(a);u===void 0&&(u=[],Zi.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Qi("img");function l(){h(),e&&e(this);let u=Zi.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Zi.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ir.remove(`image:${t}`);let f=Zi.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Zi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ir.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var Ys=class extends as{constructor(t){super(t)}load(t,e,n,s){let r=new Re,a=new Kr(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var os=class extends Bs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ls=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var jr=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var xl="\\[\\]\\.:\\/",ef=new RegExp("["+xl+"]","g"),vl="[^"+xl+"]",nf="[^"+xl.replace("\\.","")+"]",sf=/((?:WC+[\/:])*)/.source.replace("WC",vl),rf=/(WCOD+)?/.source.replace("WCOD",nf),af=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vl),of=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vl),lf=new RegExp("^"+sf+rf+af+of+"$"),cf=["material","materials","bones","map"],Qo=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ef,"")}static parseTrackName(t){let e=lf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Qo;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dg=new Float32Array(1);function _l(i,t,e,n){let s=hf(n);switch(e){case ul:return i*t;case Ci:return i*t/s.components*s.byteLength;case ma:return i*t/s.components*s.byteLength;case Ii:return i*t*2/s.components*s.byteLength;case ga:return i*t*2/s.components*s.byteLength;case Ks:return i*t*3/s.components*s.byteLength;case ze:return i*t*4/s.components*s.byteLength;case xa:return i*t*4/s.components*s.byteLength;case js:case Qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tr:case er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:case Ma:return Math.max(i,16)*Math.max(t,8)/4;case va:case ya:return Math.max(i,8)*Math.max(t,8)/2;case ba:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ba:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case za:case ka:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Va:case Ga:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hf(i){switch(i){case Xe:case ol:return{byteLength:1,components:1};case cs:case ll:case xn:return{byteLength:2,components:1};case da:case pa:return{byteLength:2,components:4};case ci:case fa:case In:return{byteLength:4,components:1};case cl:case hl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Oh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ff(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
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
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_f=`#ifdef USE_AOMAP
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
#endif`,yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tf=`#ifdef USE_IRIDESCENCE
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
#endif`,Af=`#ifdef USE_BUMPMAP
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ff=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Of=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Bf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,td=`#ifdef USE_GRADIENTMAP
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
}`,ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sd=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,rd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,ud=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,md=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Md=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bd=`#if defined( USE_POINTS_UV )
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
#endif`,Sd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ed=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Td=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rd=`#ifdef USE_MORPHTARGETS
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
#endif`,Cd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Id=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nd=`#ifdef USE_NORMALMAP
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
#endif`,Fd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Od=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Vd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$d=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Kd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ap=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`#include <common>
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
}`,_p=`#if DEPTH_PACKING == 3200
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
}`,yp=`#define DISTANCE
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
}`,Mp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`uniform float scale;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ip=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Up=`#define PHONG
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
}`,Np=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Fp=`#define STANDARD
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
}`,Op=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Bp=`#define TOON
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
}`,zp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,kp=`uniform float size;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Gp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Wp=`uniform float rotation;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:df,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:gf,alphatest_fragment:xf,alphatest_pars_fragment:vf,aomap_fragment:_f,aomap_pars_fragment:yf,batching_pars_vertex:Mf,batching_vertex:bf,begin_vertex:Sf,beginnormal_vertex:wf,bsdfs:Ef,iridescence_fragment:Tf,bumpmap_pars_fragment:Af,clipping_planes_fragment:Rf,clipping_planes_pars_fragment:Cf,clipping_planes_pars_vertex:If,clipping_planes_vertex:Pf,color_fragment:Lf,color_pars_fragment:Df,color_pars_vertex:Uf,color_vertex:Nf,common:Ff,cube_uv_reflection_fragment:Of,defaultnormal_vertex:Bf,displacementmap_pars_vertex:zf,displacementmap_vertex:kf,emissivemap_fragment:Hf,emissivemap_pars_fragment:Vf,colorspace_fragment:Gf,colorspace_pars_fragment:Wf,envmap_fragment:Xf,envmap_common_pars_fragment:qf,envmap_pars_fragment:$f,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:rd,envmap_vertex:Zf,fog_vertex:Jf,fog_pars_vertex:Kf,fog_fragment:jf,fog_pars_fragment:Qf,gradientmap_pars_fragment:td,lightmap_pars_fragment:ed,lights_lambert_fragment:nd,lights_lambert_pars_fragment:id,lights_pars_begin:sd,lights_toon_fragment:ad,lights_toon_pars_fragment:od,lights_phong_fragment:ld,lights_phong_pars_fragment:cd,lights_physical_fragment:hd,lights_physical_pars_fragment:ud,lights_fragment_begin:fd,lights_fragment_maps:dd,lights_fragment_end:pd,logdepthbuf_fragment:md,logdepthbuf_pars_fragment:gd,logdepthbuf_pars_vertex:xd,logdepthbuf_vertex:vd,map_fragment:_d,map_pars_fragment:yd,map_particle_fragment:Md,map_particle_pars_fragment:bd,metalnessmap_fragment:Sd,metalnessmap_pars_fragment:wd,morphinstance_vertex:Ed,morphcolor_vertex:Td,morphnormal_vertex:Ad,morphtarget_pars_vertex:Rd,morphtarget_vertex:Cd,normal_fragment_begin:Id,normal_fragment_maps:Pd,normal_pars_fragment:Ld,normal_pars_vertex:Dd,normal_vertex:Ud,normalmap_pars_fragment:Nd,clearcoat_normal_fragment_begin:Fd,clearcoat_normal_fragment_maps:Od,clearcoat_pars_fragment:Bd,iridescence_pars_fragment:zd,opaque_fragment:kd,packing:Hd,premultiplied_alpha_fragment:Vd,project_vertex:Gd,dithering_fragment:Wd,dithering_pars_fragment:Xd,roughnessmap_fragment:qd,roughnessmap_pars_fragment:$d,shadowmap_pars_fragment:Yd,shadowmap_pars_vertex:Zd,shadowmap_vertex:Jd,shadowmask_pars_fragment:Kd,skinbase_vertex:jd,skinning_pars_vertex:Qd,skinning_vertex:tp,skinnormal_vertex:ep,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:sp,tonemapping_pars_fragment:rp,transmission_fragment:ap,transmission_pars_fragment:op,uv_pars_fragment:lp,uv_pars_vertex:cp,uv_vertex:hp,worldpos_vertex:up,background_vert:fp,background_frag:dp,backgroundCube_vert:pp,backgroundCube_frag:mp,cube_vert:gp,cube_frag:xp,depth_vert:vp,depth_frag:_p,distanceRGBA_vert:yp,distanceRGBA_frag:Mp,equirect_vert:bp,equirect_frag:Sp,linedashed_vert:wp,linedashed_frag:Ep,meshbasic_vert:Tp,meshbasic_frag:Ap,meshlambert_vert:Rp,meshlambert_frag:Cp,meshmatcap_vert:Ip,meshmatcap_frag:Pp,meshnormal_vert:Lp,meshnormal_frag:Dp,meshphong_vert:Up,meshphong_frag:Np,meshphysical_vert:Fp,meshphysical_frag:Op,meshtoon_vert:Bp,meshtoon_frag:zp,points_vert:kp,points_frag:Hp,shadow_vert:Vp,shadow_frag:Gp,sprite_vert:Wp,sprite_frag:Xp},ut={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Pn={basic:{uniforms:qe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:qe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:qe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:qe([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:qe([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:qe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:qe([ut.points,ut.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:qe([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:qe([ut.common,ut.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:qe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:qe([ut.sprite,ut.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:qe([ut.common,ut.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:qe([ut.lights,ut.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Pn.physical={uniforms:qe([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var qa={r:0,b:0,g:0},Li=new pn,qp=new le;function $p(i,t,e,n,s,r,a){let o=new Bt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,T=g(y);T===null?p(o,l):T&&T.isColor&&(p(T,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===Zs)?(h===void 0&&(h=new ie(new ai(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Pi(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Li.copy(_.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(Li)),h.material.toneMapped=Zt.getTransfer(T.colorSpace)!==ee,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ie(new Xs(2,2),new gn({name:"BackgroundMaterial",uniforms:Pi(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(T.colorSpace)!==ee,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(qa,gl(i)),n.buffers.color.setClear(qa.r,qa.g,qa.b,_,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:m,dispose:v}}function Yp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(M,C,L,N,O){let V=!1,k=u(N,L,C);r!==k&&(r=k,c(r.object)),V=d(M,N,L,O),V&&g(M,N,L,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(M,C,L,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,L){let N=L.wireframe===!0,O=n[M.id];O===void 0&&(O={},n[M.id]=O);let V=O[C.id];V===void 0&&(V={},O[C.id]=V);let k=V[N];return k===void 0&&(k=f(l()),V[N]=k),k}function f(M){let C=[],L=[],N=[];for(let O=0;O<e;O++)C[O]=0,L[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:N,object:M,attributes:{},index:null}}function d(M,C,L,N){let O=r.attributes,V=C.attributes,k=0,Y=L.getAttributes();for(let F in Y)if(Y[F].location>=0){let ot=O[F],mt=V[F];if(mt===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),ot===void 0||ot.attribute!==mt||mt&&ot.data!==mt.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function g(M,C,L,N){let O={},V=C.attributes,k=0,Y=L.getAttributes();for(let F in Y)if(Y[F].location>=0){let ot=V[F];ot===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor));let mt={};mt.attribute=ot,ot&&ot.data&&(mt.data=ot.data),O[F]=mt,k++}r.attributes=O,r.attributesNum=k,r.index=N}function x(){let M=r.newAttributes;for(let C=0,L=M.length;C<L;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){let L=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;L[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),O[M]!==C&&(i.vertexAttribDivisor(M,C),O[M]=C)}function v(){let M=r.newAttributes,C=r.enabledAttributes;for(let L=0,N=C.length;L<N;L++)C[L]!==M[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function y(M,C,L,N,O,V,k){k===!0?i.vertexAttribIPointer(M,C,L,O,V):i.vertexAttribPointer(M,C,L,N,O,V)}function _(M,C,L,N){x();let O=N.attributes,V=L.getAttributes(),k=C.defaultAttributeValues;for(let Y in V){let F=V[Y];if(F.location>=0){let K=O[Y];if(K===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){let ot=K.normalized,mt=K.itemSize,et=t.get(K);if(et===void 0)continue;let Nt=et.buffer,jt=et.type,Wt=et.bytesPerElement,J=jt===i.INT||jt===i.UNSIGNED_INT||K.gpuType===fa;if(K.isInterleavedBufferAttribute){let j=K.data,ht=j.stride,It=K.offset;if(j.isInstancedInterleavedBuffer){for(let _t=0;_t<F.locationSize;_t++)p(F.location+_t,j.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _t=0;_t<F.locationSize;_t++)m(F.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let _t=0;_t<F.locationSize;_t++)y(F.location+_t,mt/F.locationSize,jt,ot,ht*Wt,(It+mt/F.locationSize*_t)*Wt,J)}else{if(K.isInstancedBufferAttribute){for(let j=0;j<F.locationSize;j++)p(F.location+j,K.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let j=0;j<F.locationSize;j++)m(F.location+j);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let j=0;j<F.locationSize;j++)y(F.location+j,mt/F.locationSize,jt,ot,mt*Wt,mt/F.locationSize*j*Wt,J)}}else if(k!==void 0){let ot=k[Y];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(F.location,ot);break;case 3:i.vertexAttrib3fv(F.location,ot);break;case 4:i.vertexAttrib4fv(F.location,ot);break;default:i.vertexAttrib1fv(F.location,ot)}}}}v()}function T(){R();for(let M in n){let C=n[M];for(let L in C){let N=C[L];for(let O in N)h(N[O].object),delete N[O];delete C[L]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let L in C){let N=C[L];for(let O in N)h(N[O].object),delete N[O];delete C[L]}delete n[M.id]}function E(M){for(let C in n){let L=n[C];if(L[M.id]===void 0)continue;let N=L[M.id];for(let O in N)h(N[O].object),delete N[O];delete L[M.id]}}function R(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Zp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==ze&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let R=E===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Xe&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==In&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:w}}function Kp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new An,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,_=p.clippingState||null;l.value=_,_=h(g,f,y,d);for(let T=0;T!==y;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function jp(i){let t=new WeakMap;function e(a,o){return o===ca?a.mapping=Ai:o===ha&&(a.mapping=Ri),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ca||o===ha)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new kr(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ds=4,ph=[.125,.215,.35,.446,.526,.582],Ni=20,yl=new os,mh=new Bt,Ml=null,bl=0,Sl=0,wl=!1,Ui=(1+Math.sqrt(5))/2,fs=1/Ui,gh=[new H(-Ui,fs,0),new H(Ui,fs,0),new H(-fs,0,Ui),new H(fs,0,Ui),new H(0,Ui,-fs),new H(0,Ui,fs),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Qp=new H,Za=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Qp}=r;Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ml,bl,Sl),this._renderer.xr.enabled=wl,t.scissorTest=!1,$a(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===Ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:we,minFilter:we,generateMipmaps:!1,type:xn,format:ze,colorSpace:Be,depthBuffer:!1},s=xh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tm(r)),this._blurMaterial=em(r,t,e)}return s}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,yl)}_sceneToCubeUV(t,e,n,s,r){let l=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(mh),u.toneMapping=Xn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Us({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),m=new ie(new ai,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(mh),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let T=this._cubeSize;$a(s,_*T,y>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ai||t.mapping===Ri;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;$a(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,yl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=gh[(s-r-1)%gh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ie(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ni-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ni;m>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);let p=[],v=0;for(let E=0;E<Ni;++E){let R=E/x,b=Math.exp(-R*R/2);p.push(b),E===0?v+=b:E<m&&(v+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[s],T=3*_*(s>y-ds?s-y+ds:0),w=4*(this._cubeSize-_);$a(e,T,w,3*_,2*_),l.setRenderTarget(e),l.render(u,yl)}};function tm(i){let t=[],e=[],n=[],s=i,r=i-ds+1+ph.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ds?l=ph[a-i+ds-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,R=w>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];v.set(b,x*g*w),y.set(f,m*g*w);let M=[w,w,w,w,w,w];_.set(M,p*g*w)}let T=new Fe;T.setAttribute("position",new Kt(v,x)),T.setAttribute("uv",new Kt(y,m)),T.setAttribute("faceIndex",new Kt(_,p)),t.push(T),s>ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xh(i,t,e){let n=new dn(i,t,e);return n.texture.mapping=Zs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $a(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function em(i,t,e){let n=new Float32Array(Ni),s=new H(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function vh(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function _h(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Ul(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function nm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ca||l===ha,h=l===Ai||l===Ri;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Za(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Za(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function im(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ts("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function sm(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let T=v[y+0],w=v[y+1],E=v[y+2];f.push(T,w,w,E,E,T)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let T=y+0,w=y+1,E=y+2;f.push(T,w,w,E,E,T)}}else return;let m=new(ml(f)?Os:Fs)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function rm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function am(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function om(i,t,e){let n=new WeakMap,s=new ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let b=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*T*4*u),E=new Ls(w,_,T,u);E.type=In,E.needsUpdate=!0;let R=y*4;for(let M=0;M<u;M++){let C=m[M],L=p[M],N=v[M],O=_*T*4*M;for(let V=0;V<C.count;V++){let k=V*R;d===!0&&(s.fromBufferAttribute(C,V),w[O+k+0]=s.x,w[O+k+1]=s.y,w[O+k+2]=s.z,w[O+k+3]=0),g===!0&&(s.fromBufferAttribute(L,V),w[O+k+4]=s.x,w[O+k+5]=s.y,w[O+k+6]=s.z,w[O+k+7]=0),x===!0&&(s.fromBufferAttribute(N,V),w[O+k+8]=s.x,w[O+k+9]=s.y,w[O+k+10]=s.z,w[O+k+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new Vt(_,T)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function lm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Bh=new Re,yh=new ks(1,1),zh=new Ls,kh=new Or,Hh=new zs,Mh=[],bh=[],Sh=new Float32Array(16),wh=new Float32Array(9),Eh=new Float32Array(4);function ms(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Mh[s];if(r===void 0&&(r=new Float32Array(s),Mh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ka(i,t){let e=bh[t];e===void 0&&(e=new Int32Array(t),bh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Eh.set(n),i.uniformMatrix2fv(this.addr,!1,Eh),Le(e,n)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;wh.set(n),i.uniformMatrix3fv(this.addr,!1,wh),Le(e,n)}}function mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Sh.set(n),i.uniformMatrix4fv(this.addr,!1,Sh),Le(e,n)}}function gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yh.compareFunction=pl,r=yh):r=Bh,e.setTexture2D(t||r,s)}function Em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kh,s)}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Hh,s)}function Am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zh,s)}function Rm(i){switch(i){case 5126:return cm;case 35664:return hm;case 35665:return um;case 35666:return fm;case 35674:return dm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return xm;case 35668:case 35672:return vm;case 35669:case 35673:return _m;case 5125:return ym;case 36294:return Mm;case 36295:return bm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Am}}function Cm(i,t){i.uniform1fv(this.addr,t)}function Im(i,t){let e=ms(t,this.size,2);i.uniform2fv(this.addr,e)}function Pm(i,t){let e=ms(t,this.size,3);i.uniform3fv(this.addr,e)}function Lm(i,t){let e=ms(t,this.size,4);i.uniform4fv(this.addr,e)}function Dm(i,t){let e=ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Um(i,t){let e=ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nm(i,t){let e=ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fm(i,t){i.uniform1iv(this.addr,t)}function Om(i,t){i.uniform2iv(this.addr,t)}function Bm(i,t){i.uniform3iv(this.addr,t)}function zm(i,t){i.uniform4iv(this.addr,t)}function km(i,t){i.uniform1uiv(this.addr,t)}function Hm(i,t){i.uniform2uiv(this.addr,t)}function Vm(i,t){i.uniform3uiv(this.addr,t)}function Gm(i,t){i.uniform4uiv(this.addr,t)}function Wm(i,t,e){let n=this.cache,s=t.length,r=Ka(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Bh,r[a])}function Xm(i,t,e){let n=this.cache,s=t.length,r=Ka(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||kh,r[a])}function qm(i,t,e){let n=this.cache,s=t.length,r=Ka(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Hh,r[a])}function $m(i,t,e){let n=this.cache,s=t.length,r=Ka(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zh,r[a])}function Ym(i){switch(i){case 5126:return Cm;case 35664:return Im;case 35665:return Pm;case 35666:return Lm;case 35674:return Dm;case 35675:return Um;case 35676:return Nm;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return km;case 36294:return Hm;case 36295:return Vm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return $m}}var Tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rm(e.type)}},Al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}},Rl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},El=/(\w+)(\])?(\[|\.)?/g;function Th(i,t){i.seq.push(t),i.map[t.id]=t}function Zm(i,t,e){let n=i.name,s=n.length;for(El.lastIndex=0;;){let r=El.exec(n),a=El.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Th(e,c===void 0?new Tl(o,i,t):new Al(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Rl(o),Th(e,u)),e=u}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Zm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ah(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jm=37297,Km=0;function jm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Rh=new Ft;function Qm(i){Zt._getMatrix(Rh,Zt.workingColorSpace,i);let t=`mat3( ${Rh.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case Is:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ch(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+jm(i.getShaderSource(t),o)}else return r}function t0(i,t){let e=Qm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function e0(i,t){let e;switch(t){case kc:e="Linear";break;case Hc:e="Reinhard";break;case Vc:e="Cineon";break;case Gc:e="ACESFilmic";break;case Xc:e="AgX";break;case qc:e="Neutral";break;case Wc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ya=new H;function n0(){Zt.getLuminanceCoefficients(Ya);let i=Ya.x.toFixed(4),t=Ya.y.toFixed(4),e=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function s0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ir(i){return i!==""}function Ih(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ph(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(i){return i.replace(a0,l0)}var o0=new Map;function l0(i,t){let e=Gt[t];if(e===void 0){let n=o0.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Cl(e)}var c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(i){return i.replace(c0,h0)}function h0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function u0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===el?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function f0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ai:case Ri:t="ENVMAP_TYPE_CUBE";break;case Zs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ri&&(t="ENVMAP_MODE_REFRACTION"),t}function p0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rl:t="ENVMAP_BLENDING_MULTIPLY";break;case Bc:t="ENVMAP_BLENDING_MIX";break;case zc:t="ENVMAP_BLENDING_ADD";break}return t}function m0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function g0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=u0(e),c=f0(e),h=d0(e),u=p0(e),f=m0(e),d=i0(e),g=s0(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ir).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ir).join(`
`),p.length>0&&(p+=`
`)):(m=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),p=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?e0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,t0("linearToOutputTexel",e.outputColorSpace),n0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ir).join(`
`)),a=Cl(a),a=Ih(a,e),a=Ph(a,e),o=Cl(o),o=Ih(o,e),o=Ph(o,e),a=Lh(a),o=Lh(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ie?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ie?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+a,_=v+p+o,T=Ah(s,s.VERTEX_SHADER,y),w=Ah(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(T)||"",O=s.getShaderInfoLog(w)||"",V=L.trim(),k=N.trim(),Y=O.trim(),F=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,w);else{let ot=Ch(s,T,"vertex"),mt=Ch(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+ot+`
`+mt)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(k===""||Y==="")&&(K=!1);K&&(C.diagnostics={runnable:F,programLog:V,vertexShader:{log:k,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(T),s.deleteShader(w),R=new ps(s,x),b=r0(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Jm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Km++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=w,this}var x0=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pl(t),e.set(t,n)),n}},Pl=class{constructor(t){this.id=x0++,this.code=t,this.usedTimes=0}};function v0(i,t,e,n,s,r,a){let o=new Ds,l=new Il,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,C,L,N){let O=L.fog,V=N.geometry,k=b.isMeshStandardMaterial?L.environment:null,Y=(b.isMeshStandardMaterial?e:t).get(b.envMap||k),F=Y&&Y.mapping===Zs?Y.image.height:null,K=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,mt=ot!==void 0?ot.length:0,et=0;V.morphAttributes.position!==void 0&&(et=1),V.morphAttributes.normal!==void 0&&(et=2),V.morphAttributes.color!==void 0&&(et=3);let Nt,jt,Wt,J;if(K){let Qt=Pn[K];Nt=Qt.vertexShader,jt=Qt.fragmentShader}else Nt=b.vertexShader,jt=b.fragmentShader,l.update(b),Wt=l.getVertexShaderID(b),J=l.getFragmentShaderID(b);let j=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),It=N.isInstancedMesh===!0,_t=N.isBatchedMesh===!0,Tt=!!b.map,be=!!b.matcap,P=!!Y,de=!!b.aoMap,zt=!!b.lightMap,Dt=!!b.bumpMap,Mt=!!b.normalMap,pe=!!b.displacementMap,bt=!!b.emissiveMap,Ht=!!b.metalnessMap,Ue=!!b.roughnessMap,Me=b.anisotropy>0,I=b.clearcoat>0,S=b.dispersion>0,G=b.iridescence>0,Z=b.sheen>0,tt=b.transmission>0,$=Me&&!!b.anisotropyMap,At=I&&!!b.clearcoatMap,lt=I&&!!b.clearcoatNormalMap,St=I&&!!b.clearcoatRoughnessMap,wt=G&&!!b.iridescenceMap,st=G&&!!b.iridescenceThicknessMap,pt=Z&&!!b.sheenColorMap,Lt=Z&&!!b.sheenRoughnessMap,Et=!!b.specularMap,ft=!!b.specularColorMap,kt=!!b.specularIntensityMap,U=tt&&!!b.transmissionMap,rt=tt&&!!b.thicknessMap,ct=!!b.gradientMap,xt=!!b.alphaMap,nt=b.alphaTest>0,Q=!!b.alphaHash,yt=!!b.extensions,Ot=Xn;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let oe={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:Nt,fragmentShader:jt,defines:b.defines,customVertexShaderID:Wt,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:_t,batchingColor:_t&&N._colorsTexture!==null,instancing:It,instancingColor:It&&N.instanceColor!==null,instancingMorph:It&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Be,alphaToCoverage:!!b.alphaToCoverage,map:Tt,matcap:be,envMap:P,envMapMode:P&&Y.mapping,envMapCubeUVHeight:F,aoMap:de,lightMap:zt,bumpMap:Dt,normalMap:Mt,displacementMap:f&&pe,emissiveMap:bt,normalMapObjectSpace:Mt&&b.normalMapType===Kc,normalMapTangentSpace:Mt&&b.normalMapType===Jc,metalnessMap:Ht,roughnessMap:Ue,anisotropy:Me,anisotropyMap:$,clearcoat:I,clearcoatMap:At,clearcoatNormalMap:lt,clearcoatRoughnessMap:St,dispersion:S,iridescence:G,iridescenceMap:wt,iridescenceThicknessMap:st,sheen:Z,sheenColorMap:pt,sheenRoughnessMap:Lt,specularMap:Et,specularColorMap:ft,specularIntensityMap:kt,transmission:tt,transmissionMap:U,thicknessMap:rt,gradientMap:ct,opaque:b.transparent===!1&&b.blending===Mi&&b.alphaToCoverage===!1,alphaMap:xt,alphaTest:nt,alphaHash:Q,combine:b.combine,mapUv:Tt&&x(b.map.channel),aoMapUv:de&&x(b.aoMap.channel),lightMapUv:zt&&x(b.lightMap.channel),bumpMapUv:Dt&&x(b.bumpMap.channel),normalMapUv:Mt&&x(b.normalMap.channel),displacementMapUv:pe&&x(b.displacementMap.channel),emissiveMapUv:bt&&x(b.emissiveMap.channel),metalnessMapUv:Ht&&x(b.metalnessMap.channel),roughnessMapUv:Ue&&x(b.roughnessMap.channel),anisotropyMapUv:$&&x(b.anisotropyMap.channel),clearcoatMapUv:At&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(b.sheenRoughnessMap.channel),specularMapUv:Et&&x(b.specularMap.channel),specularColorMapUv:ft&&x(b.specularColorMap.channel),specularIntensityMapUv:kt&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:rt&&x(b.thicknessMap.channel),alphaMapUv:xt&&x(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Mt||Me),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Tt||xt),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:et,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Tt&&b.map.isVideoTexture===!0&&Zt.getTransfer(b.map.colorSpace)===ee,decodeVideoTextureEmissive:bt&&b.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(b.emissiveMap.colorSpace)===ee,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ee,flipSided:b.side===Ze,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:yt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&b.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return oe.vertexUv1s=c.has(1),oe.vertexUv2s=c.has(2),oe.vertexUv3s=c.has(3),c.clear(),oe}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(v(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let M=g[b.type],C;if(M){let L=Pn[M];C=lh.clone(L.uniforms)}else C=b.uniforms;return C}function T(b,M){let C;for(let L=0,N=h.length;L<N;L++){let O=h[L];if(O.cacheKey===M){C=O,++C.usedTimes;break}}return C===void 0&&(C=new g0(i,M,b,r),h.push(C)),C}function w(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:R}}function _0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function y0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Uh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||y0),n.length>1&&n.sort(f||Uh),s.length>1&&s.sort(f||Uh)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function M0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Nh,i.set(n,[a])):s>=r.length?(a=new Nh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function b0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Bt};break;case"SpotLight":e={position:new H,direction:new H,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function S0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var w0=0;function E0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function T0(i){let t=new b0,e=S0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new le,a=new le;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,T=0,w=0,E=0;c.sort(E0);for(let b=0,M=c.length;b<M;b++){let C=c[b],L=C.color,N=C.intensity,O=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*N,u+=L.g*N,f+=L.b*N;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],N);E++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,F=e.get(C);F.shadowIntensity=Y.intensity,F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=C.shadow.matrix,v++}n.directional[d]=k,d++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(L).multiplyScalar(N),k.distance=O,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[x]=k;let Y=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,Y.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[x]=Y.matrix,C.castShadow){let F=e.get(C);F.shadowIntensity=Y.intensity,F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=V,_++}x++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(L).multiplyScalar(N),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=k,m++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let Y=C.shadow,F=e.get(C);F.shadowIntensity=Y.intensity,F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,F.shadowCameraNear=Y.camera.near,F.shadowCameraFar=Y.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=k,g++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(N),k.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=E,n.version=w0++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Fh(i){let t=new T0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function A0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Fh(i),t.set(s,[o])):r>=a.length?(o=new Fh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var R0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function I0(i,t,e){let n=new wi,s=new Vt,r=new Vt,a=new ne,o=new Hr({depthPacking:Zc}),l=new Vr,c={},h=e.maxTextureSize,u={[Hn]:Ze,[Ze]:Hn,[Ee]:Ee},f=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:R0,fragmentShader:C0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ie(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=el;let p=this.type;this.render=function(w,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Wn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=p!==Cn&&this.type===Cn,O=p===Cn&&this.type!==Cn;for(let V=0,k=w.length;V<k;V++){let Y=w[V],F=Y.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let K=F.getFrameExtents();if(s.multiply(K),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,F.mapSize.y=r.y)),F.map===null||N===!0||O===!0){let mt=this.type!==Cn?{minFilter:Ae,magFilter:Ae}:{};F.map!==null&&F.map.dispose(),F.map=new dn(s.x,s.y,mt),F.map.texture.name=Y.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let ot=F.getViewportCount();for(let mt=0;mt<ot;mt++){let et=F.getViewport(mt);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),L.viewport(a),F.updateMatrices(Y,mt),n=F.getFrustum(),_(E,R,F.camera,Y,this.type)}F.isPointLightShadow!==!0&&this.type===Cn&&v(F,R),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,C)};function v(w,E){let R=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new dn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,R,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,R,d,x,null)}function y(w,E,R,b){let M=null,C=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)M=C;else if(M=R.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=M.uuid,N=E.uuid,O=c[L];O===void 0&&(O={},c[L]=O);let V=O[N];V===void 0&&(V=M.clone(),O[N]=V,E.addEventListener("dispose",T)),M=V}if(M.visible=E.visible,M.wireframe=E.wireframe,b===Cn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=i.properties.get(M);L.light=R}return M}function _(w,E,R,b,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Cn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let N=t.update(w),O=w.material;if(Array.isArray(O)){let V=N.groups;for(let k=0,Y=V.length;k<Y;k++){let F=V[k],K=O[F.materialIndex];if(K&&K.visible){let ot=y(w,K,b,M);w.onBeforeShadow(i,w,E,R,N,ot,F),i.renderBufferDirect(R,null,N,ot,w,F),w.onAfterShadow(i,w,E,R,N,ot,F)}}}else if(O.visible){let V=y(w,O,b,M);w.onBeforeShadow(i,w,E,R,N,V,null),i.renderBufferDirect(R,null,N,V,w,null),w.onAfterShadow(i,w,E,R,N,V,null)}}let L=w.children;for(let N=0,O=L.length;N<O;N++)_(L[N],E,R,b,M)}function T(w){w.target.removeEventListener("dispose",T);for(let R in c){let b=c[R],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var P0={[na]:ia,[sa]:oa,[ra]:la,[bi]:aa,[ia]:na,[oa]:sa,[la]:ra,[aa]:bi};function L0(i,t){function e(){let U=!1,rt=new ne,ct=null,xt=new ne(0,0,0,0);return{setMask:function(nt){ct!==nt&&!U&&(i.colorMask(nt,nt,nt,nt),ct=nt)},setLocked:function(nt){U=nt},setClear:function(nt,Q,yt,Ot,oe){oe===!0&&(nt*=Ot,Q*=Ot,yt*=Ot),rt.set(nt,Q,yt,Ot),xt.equals(rt)===!1&&(i.clearColor(nt,Q,yt,Ot),xt.copy(rt))},reset:function(){U=!1,ct=null,xt.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,ct=null,xt=null,nt=null;return{setReversed:function(Q){if(rt!==Q){let yt=t.get("EXT_clip_control");Q?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),rt=Q;let Ot=nt;nt=null,this.setClear(Ot)}},getReversed:function(){return rt},setTest:function(Q){Q?j(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(Q){ct!==Q&&!U&&(i.depthMask(Q),ct=Q)},setFunc:function(Q){if(rt&&(Q=P0[Q]),xt!==Q){switch(Q){case na:i.depthFunc(i.NEVER);break;case ia:i.depthFunc(i.ALWAYS);break;case sa:i.depthFunc(i.LESS);break;case bi:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case aa:i.depthFunc(i.GEQUAL);break;case oa:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Q}},setLocked:function(Q){U=Q},setClear:function(Q){nt!==Q&&(rt&&(Q=1-Q),i.clearDepth(Q),nt=Q)},reset:function(){U=!1,ct=null,xt=null,nt=null,rt=!1}}}function s(){let U=!1,rt=null,ct=null,xt=null,nt=null,Q=null,yt=null,Ot=null,oe=null;return{setTest:function(Qt){U||(Qt?j(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(Qt){rt!==Qt&&!U&&(i.stencilMask(Qt),rt=Qt)},setFunc:function(Qt,Ln,Tn){(ct!==Qt||xt!==Ln||nt!==Tn)&&(i.stencilFunc(Qt,Ln,Tn),ct=Qt,xt=Ln,nt=Tn)},setOp:function(Qt,Ln,Tn){(Q!==Qt||yt!==Ln||Ot!==Tn)&&(i.stencilOp(Qt,Ln,Tn),Q=Qt,yt=Ln,Ot=Tn)},setLocked:function(Qt){U=Qt},setClear:function(Qt){oe!==Qt&&(i.clearStencil(Qt),oe=Qt)},reset:function(){U=!1,rt=null,ct=null,xt=null,nt=null,Q=null,yt=null,Ot=null,oe=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,T=null,w=null,E=new Bt(0,0,0),R=0,b=!1,M=null,C=null,L=null,N=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=Y>=1):F.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=Y>=2);let K=null,ot={},mt=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),Nt=new ne().fromArray(mt),jt=new ne().fromArray(et);function Wt(U,rt,ct,xt){let nt=new Uint8Array(4),Q=i.createTexture();i.bindTexture(U,Q),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<ct;yt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(rt+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return Q}let J={};J[i.TEXTURE_2D]=Wt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(bi),Dt(!1),Mt(tl),j(i.CULL_FACE),de(Wn);function j(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function ht(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function It(U,rt){return u[U]!==rt?(i.bindFramebuffer(U,rt),u[U]=rt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function _t(U,rt){let ct=d,xt=!1;if(U){ct=f.get(rt),ct===void 0&&(ct=[],f.set(rt,ct));let nt=U.textures;if(ct.length!==nt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,yt=nt.length;Q<yt;Q++)ct[Q]=i.COLOR_ATTACHMENT0+Q;ct.length=nt.length,xt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ct)}function Tt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let be={[si]:i.FUNC_ADD,[Sc]:i.FUNC_SUBTRACT,[wc]:i.FUNC_REVERSE_SUBTRACT};be[Ec]=i.MIN,be[Tc]=i.MAX;let P={[ta]:i.ZERO,[ea]:i.ONE,[Ac]:i.SRC_COLOR,[Pr]:i.SRC_ALPHA,[Dc]:i.SRC_ALPHA_SATURATE,[Pc]:i.DST_COLOR,[Cc]:i.DST_ALPHA,[Rc]:i.ONE_MINUS_SRC_COLOR,[Ki]:i.ONE_MINUS_SRC_ALPHA,[Lc]:i.ONE_MINUS_DST_COLOR,[Ic]:i.ONE_MINUS_DST_ALPHA,[Uc]:i.CONSTANT_COLOR,[Nc]:i.ONE_MINUS_CONSTANT_COLOR,[Fc]:i.CONSTANT_ALPHA,[Oc]:i.ONE_MINUS_CONSTANT_ALPHA};function de(U,rt,ct,xt,nt,Q,yt,Ot,oe,Qt){if(U===Wn){x===!0&&(ht(i.BLEND),x=!1);return}if(x===!1&&(j(i.BLEND),x=!0),U!==Qr){if(U!==m||Qt!==b){if((p!==si||_!==si)&&(i.blendEquation(i.FUNC_ADD),p=si,_=si),Qt)switch(U){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFunc(i.ONE,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case il:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,y=null,T=null,w=null,E.set(0,0,0),R=0,m=U,b=Qt}return}nt=nt||rt,Q=Q||ct,yt=yt||xt,(rt!==p||nt!==_)&&(i.blendEquationSeparate(be[rt],be[nt]),p=rt,_=nt),(ct!==v||xt!==y||Q!==T||yt!==w)&&(i.blendFuncSeparate(P[ct],P[xt],P[Q],P[yt]),v=ct,y=xt,T=Q,w=yt),(Ot.equals(E)===!1||oe!==R)&&(i.blendColor(Ot.r,Ot.g,Ot.b,oe),E.copy(Ot),R=oe),m=U,b=!1}function zt(U,rt){U.side===Ee?ht(i.CULL_FACE):j(i.CULL_FACE);let ct=U.side===Ze;rt&&(ct=!ct),Dt(ct),U.blending===Mi&&U.transparent===!1?de(Wn):de(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let xt=U.stencilWrite;o.setTest(xt),xt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),bt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function Mt(U){U!==yc?(j(i.CULL_FACE),U!==C&&(U===tl?i.cullFace(i.BACK):U===Mc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),C=U}function pe(U){U!==L&&(k&&i.lineWidth(U),L=U)}function bt(U,rt,ct){U?(j(i.POLYGON_OFFSET_FILL),(N!==rt||O!==ct)&&(i.polygonOffset(rt,ct),N=rt,O=ct)):ht(i.POLYGON_OFFSET_FILL)}function Ht(U){U?j(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function Ue(U){U===void 0&&(U=i.TEXTURE0+V-1),K!==U&&(i.activeTexture(U),K=U)}function Me(U,rt,ct){ct===void 0&&(K===null?ct=i.TEXTURE0+V-1:ct=K);let xt=ot[ct];xt===void 0&&(xt={type:void 0,texture:void 0},ot[ct]=xt),(xt.type!==U||xt.texture!==rt)&&(K!==ct&&(i.activeTexture(ct),K=ct),i.bindTexture(U,rt||J[U]),xt.type=U,xt.texture=rt)}function I(){let U=ot[K];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(U){Nt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Nt.copy(U))}function Lt(U){jt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),jt.copy(U))}function Et(U,rt){let ct=c.get(rt);ct===void 0&&(ct=new WeakMap,c.set(rt,ct));let xt=ct.get(U);xt===void 0&&(xt=i.getUniformBlockIndex(rt,U.name),ct.set(U,xt))}function ft(U,rt){let xt=c.get(rt).get(U);l.get(rt)!==xt&&(i.uniformBlockBinding(rt,xt,U.__bindingPointIndex),l.set(rt,xt))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,ot={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,T=null,w=null,E=new Bt(0,0,0),R=0,b=!1,M=null,C=null,L=null,N=null,O=null,Nt.set(0,0,i.canvas.width,i.canvas.height),jt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ht,bindFramebuffer:It,drawBuffers:_t,useProgram:Tt,setBlending:de,setMaterial:zt,setFlipSided:Dt,setCullFace:Mt,setLineWidth:pe,setPolygonOffset:bt,setScissorTest:Ht,activeTexture:Ue,bindTexture:Me,unbindTexture:I,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:wt,texImage3D:st,updateUBOMapping:Et,uniformBlockBinding:ft,texStorage2D:lt,texStorage3D:St,texSubImage2D:Z,texSubImage3D:tt,compressedTexSubImage2D:$,compressedTexSubImage3D:At,scissor:pt,viewport:Lt,reset:kt}}function D0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return d?new OffscreenCanvas(I,S):Qi("canvas")}function x(I,S,G){let Z=1,tt=Me(I);if((tt.width>G||tt.height>G)&&(Z=G/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let $=Math.floor(Z*tt.width),At=Math.floor(Z*tt.height);u===void 0&&(u=g($,At));let lt=S?g($,At):u;return lt.width=$,lt.height=At,lt.getContext("2d").drawImage(I,0,0,$,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+At+")."),lt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,S,G,Z,tt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=S;if(S===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),S===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),S===i.RGBA){let At=tt?Is:Zt.getTransfer(Z);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=At===ee?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(I,S){let G;return I?S===null||S===ci||S===hs?G=i.DEPTH24_STENCIL8:S===In?G=i.DEPTH32F_STENCIL8:S===cs&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ci||S===hs?G=i.DEPTH_COMPONENT24:S===In?G=i.DEPTH_COMPONENT32F:S===cs&&(G=i.DEPTH_COMPONENT16),G}function T(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ae&&I.minFilter!==we?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function w(I){let S=I.target;S.removeEventListener("dispose",w),R(S),S.isVideoTexture&&h.delete(S)}function E(I){let S=I.target;S.removeEventListener("dispose",E),M(S)}function R(I){let S=n.get(I);if(S.__webglInit===void 0)return;let G=I.source,Z=f.get(G);if(Z){let tt=Z[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(I),Object.keys(Z).length===0&&f.delete(G)}n.remove(I)}function b(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let G=I.source,Z=f.get(G);delete Z[S.__cacheKey],a.memory.textures--}function M(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let tt=0;tt<S.__webglFramebuffer[Z].length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[Z][tt]);else i.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)i.deleteFramebuffer(S.__webglFramebuffer[Z]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=I.textures;for(let Z=0,tt=G.length;Z<tt;Z++){let $=n.get(G[Z]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(G[Z])}n.remove(I)}let C=0;function L(){C=0}function N(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function O(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function V(I,S){let G=n.get(I);if(I.isVideoTexture&&Ht(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,I,S);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function k(I,S){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){J(G,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function Y(I,S){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){J(G,I,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function F(I,S){let G=n.get(I);if(I.version>0&&G.__version!==I.version){j(G,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let K={[ri]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Lr]:i.MIRRORED_REPEAT},ot={[Ae]:i.NEAREST,[$c]:i.NEAREST_MIPMAP_NEAREST,[Js]:i.NEAREST_MIPMAP_LINEAR,[we]:i.LINEAR,[ua]:i.LINEAR_MIPMAP_NEAREST,[Oe]:i.LINEAR_MIPMAP_LINEAR},mt={[jc]:i.NEVER,[sh]:i.ALWAYS,[Qc]:i.LESS,[pl]:i.LEQUAL,[th]:i.EQUAL,[ih]:i.GEQUAL,[eh]:i.GREATER,[nh]:i.NOTEQUAL};function et(I,S){if(S.type===In&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===we||S.magFilter===ua||S.magFilter===Js||S.magFilter===Oe||S.minFilter===we||S.minFilter===ua||S.minFilter===Js||S.minFilter===Oe)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,K[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,K[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,K[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ot[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ot[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,mt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ae||S.minFilter!==Js&&S.minFilter!==Oe||S.type===In&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Nt(I,S){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",w));let Z=S.source,tt=f.get(Z);tt===void 0&&(tt={},f.set(Z,tt));let $=O(S);if($!==I.__cacheKey){tt[$]===void 0&&(tt[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[$].usedTimes++;let At=tt[I.__cacheKey];At!==void 0&&(tt[I.__cacheKey].usedTimes--,At.usedTimes===0&&b(S)),I.__cacheKey=$,I.__webglTexture=tt[$].texture}return G}function jt(I,S,G){return Math.floor(Math.floor(I/G)/S)}function Wt(I,S,G,Z){let $=I.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,Z,S.data);else{$.sort((st,pt)=>st.start-pt.start);let At=0;for(let st=1;st<$.length;st++){let pt=$[At],Lt=$[st],Et=pt.start+pt.count,ft=jt(Lt.start,S.width,4),kt=jt(pt.start,S.width,4);Lt.start<=Et+1&&ft===kt&&jt(Lt.start+Lt.count-1,S.width,4)===ft?pt.count=Math.max(pt.count,Lt.start+Lt.count-pt.start):(++At,$[At]=Lt)}$.length=At+1;let lt=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),wt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let st=0,pt=$.length;st<pt;st++){let Lt=$[st],Et=Math.floor(Lt.start/4),ft=Math.ceil(Lt.count/4),kt=Et%S.width,U=Math.floor(Et/S.width),rt=ft,ct=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,kt,U,rt,ct,G,Z,S.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function J(I,S,G){let Z=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=i.TEXTURE_3D);let tt=Nt(I,S),$=S.source;e.bindTexture(Z,I.__webglTexture,i.TEXTURE0+G);let At=n.get($);if($.version!==At.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);let lt=Zt.getPrimaries(Zt.workingColorSpace),St=S.colorSpace===ln?null:Zt.getPrimaries(S.colorSpace),wt=S.colorSpace===ln||lt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let st=x(S.image,!1,s.maxTextureSize);st=Ue(S,st);let pt=r.convert(S.format,S.colorSpace),Lt=r.convert(S.type),Et=y(S.internalFormat,pt,Lt,S.colorSpace,S.isVideoTexture);et(Z,S);let ft,kt=S.mipmaps,U=S.isVideoTexture!==!0,rt=At.__version===void 0||tt===!0,ct=$.dataReady,xt=T(S,st);if(S.isDepthTexture)Et=_(S.format===us,S.type),rt&&(U?e.texStorage2D(i.TEXTURE_2D,1,Et,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Et,st.width,st.height,0,pt,Lt,null));else if(S.isDataTexture)if(kt.length>0){U&&rt&&e.texStorage2D(i.TEXTURE_2D,xt,Et,kt[0].width,kt[0].height);for(let nt=0,Q=kt.length;nt<Q;nt++)ft=kt[nt],U?ct&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ft.width,ft.height,pt,Lt,ft.data):e.texImage2D(i.TEXTURE_2D,nt,Et,ft.width,ft.height,0,pt,Lt,ft.data);S.generateMipmaps=!1}else U?(rt&&e.texStorage2D(i.TEXTURE_2D,xt,Et,st.width,st.height),ct&&Wt(S,st,pt,Lt)):e.texImage2D(i.TEXTURE_2D,0,Et,st.width,st.height,0,pt,Lt,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Et,kt[0].width,kt[0].height,st.depth);for(let nt=0,Q=kt.length;nt<Q;nt++)if(ft=kt[nt],S.format!==ze)if(pt!==null)if(U){if(ct)if(S.layerUpdates.size>0){let yt=_l(ft.width,ft.height,S.format,S.type);for(let Ot of S.layerUpdates){let oe=ft.data.subarray(Ot*yt/ft.data.BYTES_PER_ELEMENT,(Ot+1)*yt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Ot,ft.width,ft.height,1,pt,oe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,ft.width,ft.height,st.depth,pt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,Et,ft.width,ft.height,st.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,ft.width,ft.height,st.depth,pt,Lt,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,Et,ft.width,ft.height,st.depth,0,pt,Lt,ft.data)}else{U&&rt&&e.texStorage2D(i.TEXTURE_2D,xt,Et,kt[0].width,kt[0].height);for(let nt=0,Q=kt.length;nt<Q;nt++)ft=kt[nt],S.format!==ze?pt!==null?U?ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,ft.width,ft.height,pt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,Et,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ct&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ft.width,ft.height,pt,Lt,ft.data):e.texImage2D(i.TEXTURE_2D,nt,Et,ft.width,ft.height,0,pt,Lt,ft.data)}else if(S.isDataArrayTexture)if(U){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Et,st.width,st.height,st.depth),ct)if(S.layerUpdates.size>0){let nt=_l(st.width,st.height,S.format,S.type);for(let Q of S.layerUpdates){let yt=st.data.subarray(Q*nt/st.data.BYTES_PER_ELEMENT,(Q+1)*nt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,st.width,st.height,1,pt,Lt,yt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,pt,Lt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,st.width,st.height,st.depth,0,pt,Lt,st.data);else if(S.isData3DTexture)U?(rt&&e.texStorage3D(i.TEXTURE_3D,xt,Et,st.width,st.height,st.depth),ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,pt,Lt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Et,st.width,st.height,st.depth,0,pt,Lt,st.data);else if(S.isFramebufferTexture){if(rt)if(U)e.texStorage2D(i.TEXTURE_2D,xt,Et,st.width,st.height);else{let nt=st.width,Q=st.height;for(let yt=0;yt<xt;yt++)e.texImage2D(i.TEXTURE_2D,yt,Et,nt,Q,0,pt,Lt,null),nt>>=1,Q>>=1}}else if(kt.length>0){if(U&&rt){let nt=Me(kt[0]);e.texStorage2D(i.TEXTURE_2D,xt,Et,nt.width,nt.height)}for(let nt=0,Q=kt.length;nt<Q;nt++)ft=kt[nt],U?ct&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,pt,Lt,ft):e.texImage2D(i.TEXTURE_2D,nt,Et,pt,Lt,ft);S.generateMipmaps=!1}else if(U){if(rt){let nt=Me(st);e.texStorage2D(i.TEXTURE_2D,xt,Et,nt.width,nt.height)}ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Lt,st)}else e.texImage2D(i.TEXTURE_2D,0,Et,pt,Lt,st);m(S)&&p(Z),At.__version=$.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function j(I,S,G){if(S.image.length!==6)return;let Z=Nt(I,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let $=n.get(tt);if(tt.version!==$.__version||Z===!0){e.activeTexture(i.TEXTURE0+G);let At=Zt.getPrimaries(Zt.workingColorSpace),lt=S.colorSpace===ln?null:Zt.getPrimaries(S.colorSpace),St=S.colorSpace===ln||At===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let wt=S.isCompressedTexture||S.image[0].isCompressedTexture,st=S.image[0]&&S.image[0].isDataTexture,pt=[];for(let Q=0;Q<6;Q++)!wt&&!st?pt[Q]=x(S.image[Q],!0,s.maxCubemapSize):pt[Q]=st?S.image[Q].image:S.image[Q],pt[Q]=Ue(S,pt[Q]);let Lt=pt[0],Et=r.convert(S.format,S.colorSpace),ft=r.convert(S.type),kt=y(S.internalFormat,Et,ft,S.colorSpace),U=S.isVideoTexture!==!0,rt=$.__version===void 0||Z===!0,ct=tt.dataReady,xt=T(S,Lt);et(i.TEXTURE_CUBE_MAP,S);let nt;if(wt){U&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,kt,Lt.width,Lt.height);for(let Q=0;Q<6;Q++){nt=pt[Q].mipmaps;for(let yt=0;yt<nt.length;yt++){let Ot=nt[yt];S.format!==ze?Et!==null?U?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,0,0,Ot.width,Ot.height,Et,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,kt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,0,0,Ot.width,Ot.height,Et,ft,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,kt,Ot.width,Ot.height,0,Et,ft,Ot.data)}}}else{if(nt=S.mipmaps,U&&rt){nt.length>0&&xt++;let Q=Me(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,kt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(st){U?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,pt[Q].width,pt[Q].height,Et,ft,pt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,kt,pt[Q].width,pt[Q].height,0,Et,ft,pt[Q].data);for(let yt=0;yt<nt.length;yt++){let oe=nt[yt].image[Q].image;U?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,0,0,oe.width,oe.height,Et,ft,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,kt,oe.width,oe.height,0,Et,ft,oe.data)}}else{U?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Et,ft,pt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,kt,Et,ft,pt[Q]);for(let yt=0;yt<nt.length;yt++){let Ot=nt[yt];U?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,0,0,Et,ft,Ot.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,kt,Et,ft,Ot.image[Q])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),$.__version=tt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ht(I,S,G,Z,tt,$){let At=r.convert(G.format,G.colorSpace),lt=r.convert(G.type),St=y(G.internalFormat,At,lt,G.colorSpace),wt=n.get(S),st=n.get(G);if(st.__renderTarget=S,!wt.__hasExternalTextures){let pt=Math.max(1,S.width>>$),Lt=Math.max(1,S.height>>$);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,St,pt,Lt,S.depth,0,At,lt,null):e.texImage2D(tt,$,St,pt,Lt,0,At,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,tt,st.__webglTexture,0,pe(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,tt,st.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(I,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let Z=S.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,$=_(S.stencilBuffer,tt),At=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=pe(S);bt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,$,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,I)}else{let Z=S.textures;for(let tt=0;tt<Z.length;tt++){let $=Z[tt],At=r.convert($.format,$.colorSpace),lt=r.convert($.type),St=y($.internalFormat,At,lt,$.colorSpace),wt=pe(S);G&&bt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,St,S.width,S.height):bt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,St,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,St,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let tt=Z.__webglTexture,$=pe(S);if(S.depthTexture.format===ji)bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(S.depthTexture.format===us)bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Tt(I){let S=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=Z}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Z=I.texture.mipmaps;Z&&Z.length>0?_t(S.__webglFramebuffer[0],I):_t(S.__webglFramebuffer,I)}else if(G){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=i.createRenderbuffer(),It(S.__webglDepthbuffer[Z],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}else{let Z=I.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),It(S.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(I,S,G){let Z=n.get(I);S!==void 0&&ht(Z.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Tt(I)}function P(I){let S=I.texture,G=n.get(I),Z=n.get(S);I.addEventListener("dispose",E);let tt=I.textures,$=I.isWebGLCubeRenderTarget===!0,At=tt.length>1;if(At||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=S.version,a.memory.textures++),$){G.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[lt]=[];for(let St=0;St<S.mipmaps.length;St++)G.__webglFramebuffer[lt][St]=i.createFramebuffer()}else G.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let lt=0;lt<S.mipmaps.length;lt++)G.__webglFramebuffer[lt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(At)for(let lt=0,St=tt.length;lt<St;lt++){let wt=n.get(tt[lt]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&bt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){let St=tt[lt];G.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[lt]);let wt=r.convert(St.format,St.colorSpace),st=r.convert(St.type),pt=y(St.internalFormat,wt,st,St.colorSpace,I.isXRRenderTarget===!0),Lt=pe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,pt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,G.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),It(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),et(i.TEXTURE_CUBE_MAP,S);for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)ht(G.__webglFramebuffer[lt][St],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,St);else ht(G.__webglFramebuffer[lt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let lt=0,St=tt.length;lt<St;lt++){let wt=tt[lt],st=n.get(wt),pt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,st.__webglTexture),et(pt,wt),ht(G.__webglFramebuffer,I,wt,i.COLOR_ATTACHMENT0+lt,pt,0),m(wt)&&p(pt)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(lt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Z.__webglTexture),et(lt,S),S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)ht(G.__webglFramebuffer[St],I,S,i.COLOR_ATTACHMENT0,lt,St);else ht(G.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,lt,0);m(S)&&p(lt),e.unbindTexture()}I.depthBuffer&&Tt(I)}function de(I){let S=I.textures;for(let G=0,Z=S.length;G<Z;G++){let tt=S[G];if(m(tt)){let $=v(I),At=n.get(tt).__webglTexture;e.bindTexture($,At),p($),e.unbindTexture()}}}let zt=[],Dt=[];function Mt(I){if(I.samples>0){if(bt(I)===!1){let S=I.textures,G=I.width,Z=I.height,tt=i.COLOR_BUFFER_BIT,$=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(I),lt=S.length>1;if(lt)for(let wt=0;wt<S.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let St=I.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let wt=0;wt<S.length;wt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let st=n.get(S[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,G,Z,0,0,G,Z,tt,i.NEAREST),l===!0&&(zt.length=0,Dt.length=0,zt.push(i.COLOR_ATTACHMENT0+wt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(zt.push($),Dt.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let wt=0;wt<S.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let st=n.get(S[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function pe(I){return Math.min(s.maxSamples,I.samples)}function bt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ht(I){let S=a.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Ue(I,S){let G=I.colorSpace,Z=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Be&&G!==ln&&(Zt.getTransfer(G)===ee?(Z!==ze||tt!==Xe)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Me(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=Y,this.setTextureCube=F,this.rebindTextures=be,this.setupRenderTarget=P,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=bt}function U0(i,t){function e(n,s=ln){let r,a=Zt.getTransfer(s);if(n===Xe)return i.UNSIGNED_BYTE;if(n===da)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ol)return i.BYTE;if(n===ll)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===fa)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===ul)return i.ALPHA;if(n===Ks)return i.RGB;if(n===ze)return i.RGBA;if(n===ji)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===Ci)return i.RED;if(n===ma)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===ga)return i.RG_INTEGER;if(n===xa)return i.RGBA_INTEGER;if(n===js||n===Qs||n===tr||n===er)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===va||n===_a||n===ya||n===Ma)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===Sa||n===wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ba||n===Sa)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ea||n===Ta||n===Aa||n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ea)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Aa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ra)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ca)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ia)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===La)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Da)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ua)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Na)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ba)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===za||n===ka||n===Ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===za)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Va||n===Ga||n===Wa||n===Xa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var N0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F0=`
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

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Hs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gn({vertexShader:N0,fragmentShader:F0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dl=class extends Vn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ll,p={},v=e.getContextAttributes(),y=null,_=null,T=[],w=[],E=new Vt,R=null,b=new Ge;b.viewport=new ne;let M=new Ge;M.viewport=new ne;let C=[b,M],L=new jr,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let j=T[J];return j===void 0&&(j=new is,T[J]=j),j.getTargetRaySpace()},this.getControllerGrip=function(J){let j=T[J];return j===void 0&&(j=new is,T[J]=j),j.getGripSpace()},this.getHand=function(J){let j=T[J];return j===void 0&&(j=new is,T[J]=j),j.getHandSpace()};function V(J){let j=w.indexOf(J.inputSource);if(j===-1)return;let ht=T[j];ht!==void 0&&(ht.update(J.inputSource,J.frame,c||a),ht.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<T.length;J++){let j=w[J];j!==null&&(w[J]=null,T[J].disconnect(j))}N=null,O=null,m.reset();for(let J in p)delete p[J];t.setRenderTarget(y),d=null,f=null,u=null,s=null,_=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,It=null,_t=null;v.depth&&(_t=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=v.stencil?us:ji,It=v.stencil?hs:ci);let Tt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new dn(f.textureWidth,f.textureHeight,{format:ze,type:Xe,depthTexture:new ks(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ht={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new dn(d.framebufferWidth,d.framebufferHeight,{format:ze,type:Xe,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(J){for(let j=0;j<J.removed.length;j++){let ht=J.removed[j],It=w.indexOf(ht);It>=0&&(w[It]=null,T[It].disconnect(ht))}for(let j=0;j<J.added.length;j++){let ht=J.added[j],It=w.indexOf(ht);if(It===-1){for(let Tt=0;Tt<T.length;Tt++)if(Tt>=w.length){w.push(ht),It=Tt;break}else if(w[Tt]===null){w[Tt]=ht,It=Tt;break}if(It===-1)break}let _t=T[It];_t&&_t.connect(ht)}}let F=new H,K=new H;function ot(J,j,ht){F.setFromMatrixPosition(j.matrixWorld),K.setFromMatrixPosition(ht.matrixWorld);let It=F.distanceTo(K),_t=j.projectionMatrix.elements,Tt=ht.projectionMatrix.elements,be=_t[14]/(_t[10]-1),P=_t[14]/(_t[10]+1),de=(_t[9]+1)/_t[5],zt=(_t[9]-1)/_t[5],Dt=(_t[8]-1)/_t[0],Mt=(Tt[8]+1)/Tt[0],pe=be*Dt,bt=be*Mt,Ht=It/(-Dt+Mt),Ue=Ht*-Dt;if(j.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ue),J.translateZ(Ht),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),_t[10]===-1)J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Me=be+Ht,I=P+Ht,S=pe-Ue,G=bt+(It-Ue),Z=de*P/I*Me,tt=zt*P/I*Me;J.projectionMatrix.makePerspective(S,G,Z,tt,Me,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function mt(J,j){j===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(j.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let j=J.near,ht=J.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),L.near=M.near=b.near=j,L.far=M.far=b.far=ht,(N!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,O=L.far),L.layers.mask=J.layers.mask|6,b.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;let It=J.parent,_t=L.cameras;mt(L,It);for(let Tt=0;Tt<_t.length;Tt++)mt(_t[Tt],It);_t.length===2?ot(L,b,M):L.projectionMatrix.copy(b.projectionMatrix),et(J,L,It)};function et(J,j,ht){ht===null?J.matrix.copy(j.matrixWorld):(J.matrix.copy(ht.matrixWorld),J.matrix.invert(),J.matrix.multiply(j.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ur*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(J){return p[J]};let Nt=null;function jt(J,j){if(h=j.getViewerPose(c||a),g=j,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let It=!1;ht.length!==L.cameras.length&&(L.cameras.length=0,It=!0);for(let P=0;P<ht.length;P++){let de=ht[P],zt=null;if(d!==null)zt=d.getViewport(de);else{let Mt=u.getViewSubImage(f,de);zt=Mt.viewport,P===0&&(t.setRenderTargetTextures(_,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(_))}let Dt=C[P];Dt===void 0&&(Dt=new Ge,Dt.layers.enable(P),Dt.viewport=new ne,C[P]=Dt),Dt.matrix.fromArray(de.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(de.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(zt.x,zt.y,zt.width,zt.height),P===0&&(L.matrix.copy(Dt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),It===!0&&L.cameras.push(Dt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(ht[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<ht.length;P++){let de=ht[P].camera;if(de){let zt=p[de];zt||(zt=new Hs,p[de]=zt);let Dt=u.getCameraImage(de);zt.sourceTexture=Dt}}}}for(let ht=0;ht<T.length;ht++){let It=w[ht],_t=T[ht];It!==null&&_t!==void 0&&_t.update(It,j,c||a)}Nt&&Nt(J,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Wt=new Oh;Wt.setAnimationLoop(jt),this.setAnimationLoop=function(J){Nt=J},this.dispose=function(){}}},Di=new pn,O0=new le;function B0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,gl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Di.copy(_),Di.x*=-1,Di.y*=-1,Di.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4(O0.makeRotationFromEuler(Di)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z0(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(v,T);let w=t.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),T=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,E=_.length;w<E;w++){let R=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,M=R.length;b<M;b++){let C=R[b];if(d(C,w,b,T)===!0){let L=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],O=0;for(let V=0;V<N.length;V++){let k=N[V],Y=x(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,L+O,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,O),O+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,T){let w=v.value,E=y+"_"+_;if(T[E]===void 0)return typeof w=="number"||typeof w=="boolean"?T[E]=w:T[E]=w.clone(),!0;{let R=T[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(v){let y=v.uniforms,_=0,T=16;for(let E=0,R=y.length;E<R;E++){let b=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,C=b.length;M<C;M++){let L=b[M],N=Array.isArray(L.value)?L.value:[L.value];for(let O=0,V=N.length;O<V;O++){let k=N[O],Y=x(k),F=_%T,K=F%Y.boundary,ot=F+K;_+=K,ot!==0&&T-ot<Y.storage&&(_+=T-ot),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=Y.storage}}}let w=_%T;return w>0&&(_+=T-w),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ja=class{constructor(t={}){let{canvas:e=rh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=rn;let w=0,E=0,R=null,b=-1,M=null,C=new ne,L=new ne,N=null,O=new Bt(0),V=0,k=e.width,Y=e.height,F=1,K=null,ot=null,mt=new ne(0,0,k,Y),et=new ne(0,0,k,Y),Nt=!1,jt=new wi,Wt=!1,J=!1,j=new le,ht=new H,It=new ne,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function be(){return R===null?F:1}let P=n;function de(A,B){return e.getContext(A,B)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),P===null){let B="webgl2";if(P=de(B,A),P===null)throw de(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let zt,Dt,Mt,pe,bt,Ht,Ue,Me,I,S,G,Z,tt,$,At,lt,St,wt,st,pt,Lt,Et,ft,kt;function U(){zt=new im(P),zt.init(),Et=new U0(P,zt),Dt=new Jp(P,zt,t,Et),Mt=new L0(P,zt),Dt.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),pe=new am(P),bt=new _0,Ht=new D0(P,zt,Mt,bt,Dt,Et,pe),Ue=new jp(_),Me=new nm(_),I=new ff(P),ft=new Yp(P,I),S=new sm(P,I,pe,ft),G=new lm(P,S,I,pe),st=new om(P,Dt,Ht),lt=new Kp(bt),Z=new v0(_,Ue,Me,zt,Dt,ft,lt),tt=new B0(_,bt),$=new M0,At=new A0(zt),wt=new $p(_,Ue,Me,Mt,G,d,l),St=new I0(_,G,Dt),kt=new z0(P,pe,Dt,Mt),pt=new Zp(P,zt,pe),Lt=new rm(P,zt,pe),pe.programs=Z.programs,_.capabilities=Dt,_.extensions=zt,_.properties=bt,_.renderLists=$,_.shadowMap=St,_.state=Mt,_.info=pe}U();let rt=new Dl(_,P);this.xr=rt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=zt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=zt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(A){A!==void 0&&(F=A,this.setSize(k,Y,!1))},this.getSize=function(A){return A.set(k,Y)},this.setSize=function(A,B,W=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,Y=B,e.width=Math.floor(A*F),e.height=Math.floor(B*F),W===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(k*F,Y*F).floor()},this.setDrawingBufferSize=function(A,B,W){k=A,Y=B,F=W,e.width=Math.floor(A*W),e.height=Math.floor(B*W),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(mt)},this.setViewport=function(A,B,W,X){A.isVector4?mt.set(A.x,A.y,A.z,A.w):mt.set(A,B,W,X),Mt.viewport(C.copy(mt).multiplyScalar(F).round())},this.getScissor=function(A){return A.copy(et)},this.setScissor=function(A,B,W,X){A.isVector4?et.set(A.x,A.y,A.z,A.w):et.set(A,B,W,X),Mt.scissor(L.copy(et).multiplyScalar(F).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(A){Mt.setScissorTest(Nt=A)},this.setOpaqueSort=function(A){K=A},this.setTransparentSort=function(A){ot=A},this.getClearColor=function(A){return A.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,W=!0){let X=0;if(A){let z=!1;if(R!==null){let it=R.texture.format;z=it===xa||it===ga||it===ma}if(z){let it=R.texture.type,dt=it===Xe||it===ci||it===cs||it===hs||it===da||it===pa,vt=wt.getClearColor(),gt=wt.getClearAlpha(),Pt=vt.r,Ut=vt.g,Rt=vt.b;dt?(g[0]=Pt,g[1]=Ut,g[2]=Rt,g[3]=gt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Pt,x[1]=Ut,x[2]=Rt,x[3]=gt,P.clearBufferiv(P.COLOR,0,x))}else X|=P.COLOR_BUFFER_BIT}B&&(X|=P.DEPTH_BUFFER_BIT),W&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),wt.dispose(),$.dispose(),At.dispose(),bt.dispose(),Ue.dispose(),Me.dispose(),G.dispose(),ft.dispose(),kt.dispose(),Z.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Tn),rt.removeEventListener("sessionend",Yl),pi.stop()};function ct(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=pe.autoReset,B=St.enabled,W=St.autoUpdate,X=St.needsUpdate,z=St.type;U(),pe.autoReset=A,St.enabled=B,St.autoUpdate=W,St.needsUpdate=X,St.type=z}function nt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Q(A){let B=A.target;B.removeEventListener("dispose",Q),yt(B)}function yt(A){Ot(A),bt.remove(A)}function Ot(A){let B=bt.get(A).programs;B!==void 0&&(B.forEach(function(W){Z.releaseProgram(W)}),A.isShaderMaterial&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,W,X,z,it){B===null&&(B=_t);let dt=z.isMesh&&z.matrixWorld.determinant()<0,vt=au(A,B,W,X,z);Mt.setMaterial(X,dt);let gt=W.index,Pt=1;if(X.wireframe===!0){if(gt=S.getWireframeAttribute(W),gt===void 0)return;Pt=2}let Ut=W.drawRange,Rt=W.attributes.position,qt=Ut.start*Pt,re=(Ut.start+Ut.count)*Pt;it!==null&&(qt=Math.max(qt,it.start*Pt),re=Math.min(re,(it.start+it.count)*Pt)),gt!==null?(qt=Math.max(qt,0),re=Math.min(re,gt.count)):Rt!=null&&(qt=Math.max(qt,0),re=Math.min(re,Rt.count));let ye=re-qt;if(ye<0||ye===1/0)return;ft.setup(z,X,vt,W,gt);let he,ae=pt;if(gt!==null&&(he=I.get(gt),ae=Lt,ae.setIndex(he)),z.isMesh)X.wireframe===!0?(Mt.setLineWidth(X.wireframeLinewidth*be()),ae.setMode(P.LINES)):ae.setMode(P.TRIANGLES);else if(z.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),Mt.setLineWidth(Ct*be()),z.isLineSegments?ae.setMode(P.LINES):z.isLineLoop?ae.setMode(P.LINE_LOOP):ae.setMode(P.LINE_STRIP)}else z.isPoints?ae.setMode(P.POINTS):z.isSprite&&ae.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ts("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))ae.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ct=z._multiDrawStarts,me=z._multiDrawCounts,Jt=z._multiDrawCount,tn=gt?I.get(gt).bytesPerElement:1,Fi=bt.get(X).currentProgram.getUniforms();for(let en=0;en<Jt;en++)Fi.setValue(P,"_gl_DrawID",en),ae.render(Ct[en]/tn,me[en])}else if(z.isInstancedMesh)ae.renderInstances(qt,ye,z.count);else if(W.isInstancedBufferGeometry){let Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,me=Math.min(W.instanceCount,Ct);ae.renderInstances(qt,ye,me)}else ae.render(qt,ye)};function oe(A,B,W){A.transparent===!0&&A.side===Ee&&A.forceSinglePass===!1?(A.side=Ze,A.needsUpdate=!0,lr(A,B,W),A.side=Hn,A.needsUpdate=!0,lr(A,B,W),A.side=Ee):lr(A,B,W)}this.compile=function(A,B,W=null){W===null&&(W=A),p=At.get(W),p.init(B),y.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),A!==W&&A.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let X=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let it=z.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){let vt=it[dt];oe(vt,W,z),X.add(vt)}else oe(it,W,z),X.add(it)}),p=y.pop(),X},this.compileAsync=function(A,B,W=null){let X=this.compile(A,B,W);return new Promise(z=>{function it(){if(X.forEach(function(dt){bt.get(dt).currentProgram.isReady()&&X.delete(dt)}),X.size===0){z(A);return}setTimeout(it,10)}zt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Qt=null;function Ln(A){Qt&&Qt(A)}function Tn(){pi.stop()}function Yl(){pi.start()}let pi=new Oh;pi.setAnimationLoop(Ln),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(A){Qt=A,rt.setAnimationLoop(A),A===null?pi.stop():pi.start()},rt.addEventListener("sessionstart",Tn),rt.addEventListener("sessionend",Yl),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(B),B=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,B,R),p=At.get(A,y.length),p.init(B),y.push(p),j.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),jt.setFromProjectionMatrix(j,bn,B.reversedDepth),J=this.localClippingEnabled,Wt=lt.init(this.clippingPlanes,J),m=$.get(A,v.length),m.init(),v.push(m),rt.enabled===!0&&rt.isPresenting===!0){let it=_.xr.getDepthSensingMesh();it!==null&&yo(it,B,-1/0,_.sortObjects)}yo(A,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,ot),Tt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Tt&&wt.addToRenderList(m,A),this.info.render.frame++,Wt===!0&&lt.beginShadows();let W=p.state.shadowsArray;St.render(W,A,B),Wt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){let it=B.cameras;if(z.length>0)for(let dt=0,vt=it.length;dt<vt;dt++){let gt=it[dt];Jl(X,z,A,gt)}Tt&&wt.render(A);for(let dt=0,vt=it.length;dt<vt;dt++){let gt=it[dt];Zl(m,A,gt,gt.viewport)}}else z.length>0&&Jl(X,z,A,B),Tt&&wt.render(A),Zl(m,A,B);R!==null&&E===0&&(Ht.updateMultisampleRenderTarget(R),Ht.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,B),ft.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],Wt===!0&&lt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function yo(A,B,W,X){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||jt.intersectsSprite(A)){X&&It.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);let dt=G.update(A),vt=A.material;vt.visible&&m.push(A,dt,vt,W,It.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||jt.intersectsObject(A))){let dt=G.update(A),vt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),It.copy(A.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),It.copy(dt.boundingSphere.center)),It.applyMatrix4(A.matrixWorld).applyMatrix4(j)),Array.isArray(vt)){let gt=dt.groups;for(let Pt=0,Ut=gt.length;Pt<Ut;Pt++){let Rt=gt[Pt],qt=vt[Rt.materialIndex];qt&&qt.visible&&m.push(A,dt,qt,W,It.z,Rt)}}else vt.visible&&m.push(A,dt,vt,W,It.z,null)}}let it=A.children;for(let dt=0,vt=it.length;dt<vt;dt++)yo(it[dt],B,W,X)}function Zl(A,B,W,X){let z=A.opaque,it=A.transmissive,dt=A.transparent;p.setupLightsView(W),Wt===!0&&lt.setGlobalState(_.clippingPlanes,W),X&&Mt.viewport(C.copy(X)),z.length>0&&or(z,B,W),it.length>0&&or(it,B,W),dt.length>0&&or(dt,B,W),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Jl(A,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new dn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?xn:Xe,minFilter:Oe,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let it=p.state.transmissionRenderTarget[X.id],dt=X.viewport||C;it.setSize(dt.z*_.transmissionResolutionScale,dt.w*_.transmissionResolutionScale);let vt=_.getRenderTarget(),gt=_.getActiveCubeFace(),Pt=_.getActiveMipmapLevel();_.setRenderTarget(it),_.getClearColor(O),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Tt&&wt.render(W);let Ut=_.toneMapping;_.toneMapping=Xn;let Rt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Wt===!0&&lt.setGlobalState(_.clippingPlanes,X),or(A,W,X),Ht.updateMultisampleRenderTarget(it),Ht.updateRenderTargetMipmap(it),zt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let re=0,ye=B.length;re<ye;re++){let he=B[re],ae=he.object,Ct=he.geometry,me=he.material,Jt=he.group;if(me.side===Ee&&ae.layers.test(X.layers)){let tn=me.side;me.side=Ze,me.needsUpdate=!0,Kl(ae,W,X,Ct,me,Jt),me.side=tn,me.needsUpdate=!0,qt=!0}}qt===!0&&(Ht.updateMultisampleRenderTarget(it),Ht.updateRenderTargetMipmap(it))}_.setRenderTarget(vt,gt,Pt),_.setClearColor(O,V),Rt!==void 0&&(X.viewport=Rt),_.toneMapping=Ut}function or(A,B,W){let X=B.isScene===!0?B.overrideMaterial:null;for(let z=0,it=A.length;z<it;z++){let dt=A[z],vt=dt.object,gt=dt.geometry,Pt=dt.group,Ut=dt.material;Ut.allowOverride===!0&&X!==null&&(Ut=X),vt.layers.test(W.layers)&&Kl(vt,B,W,gt,Ut,Pt)}}function Kl(A,B,W,X,z,it){A.onBeforeRender(_,B,W,X,z,it),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(_,B,W,X,A,it),z.transparent===!0&&z.side===Ee&&z.forceSinglePass===!1?(z.side=Ze,z.needsUpdate=!0,_.renderBufferDirect(W,B,X,z,A,it),z.side=Hn,z.needsUpdate=!0,_.renderBufferDirect(W,B,X,z,A,it),z.side=Ee):_.renderBufferDirect(W,B,X,z,A,it),A.onAfterRender(_,B,W,X,z,it)}function lr(A,B,W){B.isScene!==!0&&(B=_t);let X=bt.get(A),z=p.state.lights,it=p.state.shadowsArray,dt=z.state.version,vt=Z.getParameters(A,z.state,it,B,W),gt=Z.getProgramCacheKey(vt),Pt=X.programs;X.environment=A.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(A.isMeshStandardMaterial?Me:Ue).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Pt===void 0&&(A.addEventListener("dispose",Q),Pt=new Map,X.programs=Pt);let Ut=Pt.get(gt);if(Ut!==void 0){if(X.currentProgram===Ut&&X.lightsStateVersion===dt)return Ql(A,vt),Ut}else vt.uniforms=Z.getUniforms(A),A.onBeforeCompile(vt,_),Ut=Z.acquireProgram(vt,gt),Pt.set(gt,Ut),X.uniforms=vt.uniforms;let Rt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Rt.clippingPlanes=lt.uniform),Ql(A,vt),X.needsLights=lu(A),X.lightsStateVersion=dt,X.needsLights&&(Rt.ambientLightColor.value=z.state.ambient,Rt.lightProbe.value=z.state.probe,Rt.directionalLights.value=z.state.directional,Rt.directionalLightShadows.value=z.state.directionalShadow,Rt.spotLights.value=z.state.spot,Rt.spotLightShadows.value=z.state.spotShadow,Rt.rectAreaLights.value=z.state.rectArea,Rt.ltc_1.value=z.state.rectAreaLTC1,Rt.ltc_2.value=z.state.rectAreaLTC2,Rt.pointLights.value=z.state.point,Rt.pointLightShadows.value=z.state.pointShadow,Rt.hemisphereLights.value=z.state.hemi,Rt.directionalShadowMap.value=z.state.directionalShadowMap,Rt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Rt.spotShadowMap.value=z.state.spotShadowMap,Rt.spotLightMatrix.value=z.state.spotLightMatrix,Rt.spotLightMap.value=z.state.spotLightMap,Rt.pointShadowMap.value=z.state.pointShadowMap,Rt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Ut,X.uniformsList=null,Ut}function jl(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=ps.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Ql(A,B){let W=bt.get(A);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function au(A,B,W,X,z){B.isScene!==!0&&(B=_t),Ht.resetTextureUnits();let it=B.fog,dt=X.isMeshStandardMaterial?B.environment:null,vt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Be,gt=(X.isMeshStandardMaterial?Me:Ue).get(X.envMap||dt),Pt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ut=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Rt=!!W.morphAttributes.position,qt=!!W.morphAttributes.normal,re=!!W.morphAttributes.color,ye=Xn;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ye=_.toneMapping);let he=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ae=he!==void 0?he.length:0,Ct=bt.get(X),me=p.state.lights;if(Wt===!0&&(J===!0||A!==M)){let Ye=A===M&&X.id===b;lt.setState(X,A,Ye)}let Jt=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==me.state.version||Ct.outputColorSpace!==vt||z.isBatchedMesh&&Ct.batching===!1||!z.isBatchedMesh&&Ct.batching===!0||z.isBatchedMesh&&Ct.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ct.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ct.instancing===!1||!z.isInstancedMesh&&Ct.instancing===!0||z.isSkinnedMesh&&Ct.skinning===!1||!z.isSkinnedMesh&&Ct.skinning===!0||z.isInstancedMesh&&Ct.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ct.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ct.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ct.instancingMorph===!1&&z.morphTexture!==null||Ct.envMap!==gt||X.fog===!0&&Ct.fog!==it||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==lt.numPlanes||Ct.numIntersection!==lt.numIntersection)||Ct.vertexAlphas!==Pt||Ct.vertexTangents!==Ut||Ct.morphTargets!==Rt||Ct.morphNormals!==qt||Ct.morphColors!==re||Ct.toneMapping!==ye||Ct.morphTargetsCount!==ae)&&(Jt=!0):(Jt=!0,Ct.__version=X.version);let tn=Ct.currentProgram;Jt===!0&&(tn=lr(X,B,z));let Fi=!1,en=!1,bs=!1,ge=tn.getUniforms(),hn=Ct.uniforms;if(Mt.useProgram(tn.program)&&(Fi=!0,en=!0,bs=!0),X.id!==b&&(b=X.id,en=!0),Fi||M!==A){Mt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ge.setValue(P,"projectionMatrix",A.projectionMatrix),ge.setValue(P,"viewMatrix",A.matrixWorldInverse);let Ke=ge.map.cameraPosition;Ke!==void 0&&Ke.setValue(P,ht.setFromMatrixPosition(A.matrixWorld)),Dt.logarithmicDepthBuffer&&ge.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ge.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,en=!0,bs=!0)}if(z.isSkinnedMesh){ge.setOptional(P,z,"bindMatrix"),ge.setOptional(P,z,"bindMatrixInverse");let Ye=z.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),ge.setValue(P,"boneTexture",Ye.boneTexture,Ht))}z.isBatchedMesh&&(ge.setOptional(P,z,"batchingTexture"),ge.setValue(P,"batchingTexture",z._matricesTexture,Ht),ge.setOptional(P,z,"batchingIdTexture"),ge.setValue(P,"batchingIdTexture",z._indirectTexture,Ht),ge.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&ge.setValue(P,"batchingColorTexture",z._colorsTexture,Ht));let un=W.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&st.update(z,W,tn),(en||Ct.receiveShadow!==z.receiveShadow)&&(Ct.receiveShadow=z.receiveShadow,ge.setValue(P,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(hn.envMap.value=gt,hn.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(hn.envMapIntensity.value=B.environmentIntensity),en&&(ge.setValue(P,"toneMappingExposure",_.toneMappingExposure),Ct.needsLights&&ou(hn,bs),it&&X.fog===!0&&tt.refreshFogUniforms(hn,it),tt.refreshMaterialUniforms(hn,X,F,Y,p.state.transmissionRenderTarget[A.id]),ps.upload(P,jl(Ct),hn,Ht)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ps.upload(P,jl(Ct),hn,Ht),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ge.setValue(P,"center",z.center),ge.setValue(P,"modelViewMatrix",z.modelViewMatrix),ge.setValue(P,"normalMatrix",z.normalMatrix),ge.setValue(P,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Ye=X.uniformsGroups;for(let Ke=0,Mo=Ye.length;Ke<Mo;Ke++){let mi=Ye[Ke];kt.update(mi,tn),kt.bind(mi,tn)}}return tn}function ou(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function lu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,B,W){let X=bt.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),bt.get(A.texture).__webglTexture=B,bt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let W=bt.get(A);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};let cu=P.createFramebuffer();this.setRenderTarget=function(A,B=0,W=0){R=A,w=B,E=W;let X=!0,z=null,it=!1,dt=!1;if(A){let gt=bt.get(A);if(gt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(gt.__webglFramebuffer===void 0)Ht.setupRenderTarget(A);else if(gt.__hasExternalTextures)Ht.rebindTextures(A,bt.get(A.texture).__webglTexture,bt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Rt=A.depthTexture;if(gt.__boundDepthTexture!==Rt){if(Rt!==null&&bt.has(Rt)&&(A.width!==Rt.image.width||A.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(A)}}let Pt=A.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(dt=!0);let Ut=bt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ut[B])?z=Ut[B][W]:z=Ut[B],it=!0):A.samples>0&&Ht.useMultisampledRTT(A)===!1?z=bt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ut)?z=Ut[W]:z=Ut,C.copy(A.viewport),L.copy(A.scissor),N=A.scissorTest}else C.copy(mt).multiplyScalar(F).floor(),L.copy(et).multiplyScalar(F).floor(),N=Nt;if(W!==0&&(z=cu),Mt.bindFramebuffer(P.FRAMEBUFFER,z)&&X&&Mt.drawBuffers(A,z),Mt.viewport(C),Mt.scissor(L),Mt.setScissorTest(N),it){let gt=bt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,gt.__webglTexture,W)}else if(dt){let gt=B;for(let Pt=0;Pt<A.textures.length;Pt++){let Ut=bt.get(A.textures[Pt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Pt,Ut.__webglTexture,W,gt)}}else if(A!==null&&W!==0){let gt=bt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,gt.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(A,B,W,X,z,it,dt,vt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&dt!==void 0&&(gt=gt[dt]),gt){Mt.bindFramebuffer(P.FRAMEBUFFER,gt);try{let Pt=A.textures[vt],Ut=Pt.format,Rt=Pt.type;if(!Dt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-X&&W>=0&&W<=A.height-z&&(A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+vt),P.readPixels(B,W,X,z,Et.convert(Ut),Et.convert(Rt),it))}finally{let Pt=R!==null?bt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(A,B,W,X,z,it,dt,vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&dt!==void 0&&(gt=gt[dt]),gt)if(B>=0&&B<=A.width-X&&W>=0&&W<=A.height-z){Mt.bindFramebuffer(P.FRAMEBUFFER,gt);let Pt=A.textures[vt],Ut=Pt.format,Rt=Pt.type;if(!Dt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,qt),P.bufferData(P.PIXEL_PACK_BUFFER,it.byteLength,P.STREAM_READ),A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+vt),P.readPixels(B,W,X,z,Et.convert(Ut),Et.convert(Rt),0);let re=R!==null?bt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,re);let ye=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ah(P,ye,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,qt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,it),P.deleteBuffer(qt),P.deleteSync(ye),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,W=0){let X=Math.pow(2,-W),z=Math.floor(A.image.width*X),it=Math.floor(A.image.height*X),dt=B!==null?B.x:0,vt=B!==null?B.y:0;Ht.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,dt,vt,z,it),Mt.unbindTexture()};let hu=P.createFramebuffer(),uu=P.createFramebuffer();this.copyTextureToTexture=function(A,B,W=null,X=null,z=0,it=null){it===null&&(z!==0?(ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=z,z=0):it=0);let dt,vt,gt,Pt,Ut,Rt,qt,re,ye,he=A.isCompressedTexture?A.mipmaps[it]:A.image;if(W!==null)dt=W.max.x-W.min.x,vt=W.max.y-W.min.y,gt=W.isBox3?W.max.z-W.min.z:1,Pt=W.min.x,Ut=W.min.y,Rt=W.isBox3?W.min.z:0;else{let un=Math.pow(2,-z);dt=Math.floor(he.width*un),vt=Math.floor(he.height*un),A.isDataArrayTexture?gt=he.depth:A.isData3DTexture?gt=Math.floor(he.depth*un):gt=1,Pt=0,Ut=0,Rt=0}X!==null?(qt=X.x,re=X.y,ye=X.z):(qt=0,re=0,ye=0);let ae=Et.convert(B.format),Ct=Et.convert(B.type),me;B.isData3DTexture?(Ht.setTexture3D(B,0),me=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ht.setTexture2DArray(B,0),me=P.TEXTURE_2D_ARRAY):(Ht.setTexture2D(B,0),me=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let Jt=P.getParameter(P.UNPACK_ROW_LENGTH),tn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Fi=P.getParameter(P.UNPACK_SKIP_PIXELS),en=P.getParameter(P.UNPACK_SKIP_ROWS),bs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,he.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,he.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Pt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ut),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Rt);let ge=A.isDataArrayTexture||A.isData3DTexture,hn=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let un=bt.get(A),Ye=bt.get(B),Ke=bt.get(un.__renderTarget),Mo=bt.get(Ye.__renderTarget);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,Ke.__webglFramebuffer),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Mo.__webglFramebuffer);for(let mi=0;mi<gt;mi++)ge&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(A).__webglTexture,z,Rt+mi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(B).__webglTexture,it,ye+mi)),P.blitFramebuffer(Pt,Ut,dt,vt,qt,re,dt,vt,P.DEPTH_BUFFER_BIT,P.NEAREST);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||A.isRenderTargetTexture||bt.has(A)){let un=bt.get(A),Ye=bt.get(B);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,hu),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,uu);for(let Ke=0;Ke<gt;Ke++)ge?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,un.__webglTexture,z,Rt+Ke):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,un.__webglTexture,z),hn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ye.__webglTexture,it,ye+Ke):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ye.__webglTexture,it),z!==0?P.blitFramebuffer(Pt,Ut,dt,vt,qt,re,dt,vt,P.COLOR_BUFFER_BIT,P.NEAREST):hn?P.copyTexSubImage3D(me,it,qt,re,ye+Ke,Pt,Ut,dt,vt):P.copyTexSubImage2D(me,it,qt,re,Pt,Ut,dt,vt);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else hn?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(me,it,qt,re,ye,dt,vt,gt,ae,Ct,he.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(me,it,qt,re,ye,dt,vt,gt,ae,he.data):P.texSubImage3D(me,it,qt,re,ye,dt,vt,gt,ae,Ct,he):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,it,qt,re,dt,vt,ae,Ct,he.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,it,qt,re,he.width,he.height,ae,he.data):P.texSubImage2D(P.TEXTURE_2D,it,qt,re,dt,vt,ae,Ct,he);P.pixelStorei(P.UNPACK_ROW_LENGTH,Jt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,tn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Fi),P.pixelStorei(P.UNPACK_SKIP_ROWS,en),P.pixelStorei(P.UNPACK_SKIP_IMAGES,bs),it===0&&B.generateMipmaps&&P.generateMipmap(me),Mt.unbindTexture()},this.initRenderTarget=function(A){bt.get(A).__webglFramebuffer===void 0&&Ht.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ht.setTextureCube(A,0):A.isData3DTexture?Ht.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ht.setTexture2DArray(A,0):Ht.setTexture2D(A,0),Mt.unbindTexture()},this.resetState=function(){w=0,E=0,R=null,Mt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var Vh=new Uint16Array(131072),Gh=new Float32Array(1),k0=new Uint32Array(Gh.buffer);function H0(i){Gh[0]=i;let t=k0[0],e=t>>16&32768,n=(t>>23&255)-112,s=t>>13&1023;return n<=0?e:n>=31?e|31743:e|n<<10|s}for(let i=0;i<65536;i++)Vh[i]=H0(i/8-4e3);var gs=new Map;async function V0(i,t){let e=gs.get(i);e||(e=fetch(i).then(h=>{if(!h.ok)throw new Error(h.status+" "+i);return h.arrayBuffer()}),e.catch(()=>gs.delete(i)),gs.set(i,e),gs.size>5&&gs.delete(gs.keys().next().value));let n=await e,s=new DataView(n),r=12;for(;r<n.byteLength&&s.getUint32(r)!==1096043603;)r+=8+s.getUint32(r+4,!0)+(s.getUint32(r+4,!0)&1);let a=s.getUint32(r+8,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(n,r+12,a)))[t],l=r+12+a,c=(h,u)=>new Blob([new Uint8Array(n,l+h,u)],{type:"image/webp"});return[c(o[0],o[1]),c(o[2],o[3])]}async function Nl({url:i,key:t,colorSize:e,cell:n}){let s={colorSpaceConversion:"none",premultiplyAlpha:"none"},[r,a]=await V0(i,t),[o,l]=await Promise.all([createImageBitmap(r,e<1024?{...s,resizeWidth:e,resizeHeight:e,resizeQuality:"high"}:s),createImageBitmap(a,s)]),c=l.width,u=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(c,c):Object.assign(document.createElement("canvas"),{width:c,height:c})).getContext("2d",{willReadFrequently:!0});u.drawImage(l,0,0);let f=u.getImageData(0,0,c,c).data;l.close();let d=c*c,g=new Uint16Array(d),x=new Uint16Array(d),m=new Uint8Array(d*4),p=new Float32Array(d),v=new Uint8Array(d*2);for(let E=0,R=0;E<d;E++,R+=4){let b=f[R]*256+f[R+1],M=f[R+2],C=M>>5;x[E]=b,g[E]=Vh[b],p[E]=b/8-4e3,m[R]=C===1?255:0,m[R+1]=C===3?255:0,m[R+2]=C===4?255:0,m[R+3]=(M&31)*255/31|0}let y=new Float32Array(d),_=new Float32Array(d);for(let E=0;E<c;E++)for(let R=0;R<c;R++){let b=E*c+R,M=R?b-1:b,C=R<c-1?b+1:b;y[b]=(p[M]+2*p[b]+p[C])*.25}for(let E=0;E<c;E++)for(let R=0;R<c;R++){let b=E*c+R,M=E?b-c:b,C=E<c-1?b+c:b;_[b]=(y[M]+2*y[b]+y[C])*.25}let T=E=>{let R=E<0?-1:1;return Math.round((R*Math.sqrt(Math.min(1,Math.abs(E)))*.5+.5)*255)};for(let E=0;E<c;E++)for(let R=0;R<c;R++){let b=E*c+R,M=R?b-1:b,C=R<c-1?b+1:b,L=E?b-c:b,N=E<c-1?b+c:b,O=(_[C]-_[M])/(n*(C-M||1)),V=(_[N]-_[L])/(n*((N-L)/c||1)),k=1/Math.sqrt(1+O*O+V*V);v[b*2]=T(-O*k),v[b*2+1]=T(-V*k)}let w=[];for(let E=0;E<4;E++){let R=1e9,b=-1e9,M=1+(E&1)*256,C=1+(E>>1)*256;for(let L=0;L<=256;L+=2)for(let N=0;N<=256;N+=2){let O=p[(C+L)*c+M+N];O<R&&(R=O),O>b&&(b=O)}w.push(R,b)}return{color:o,H:g,raw:x,M:m,G:v,N:c,mm:w}}typeof window>"u"&&(self.onmessage=async i=>{let{id:t,...e}=i.data;try{let n=await Nl(e);self.postMessage({id:t,r:n},[n.color,n.H.buffer,n.raw.buffer,n.M.buffer,n.G.buffer])}catch(n){self.postMessage({id:t,err:String(n)})}});var hi=-768,ui=-832,$n=1536,Yn={high:{grid:128,color:1024,cache:80,err:1.45,pr:2,win:2048,hwin:1024,shadow:40,lines:1},mid:{grid:64,color:1024,cache:44,err:1.7,pr:1.25,win:1024,hwin:768,shadow:24,lines:1},low:{grid:32,color:512,cache:30,err:2.4,pr:1,win:1024,hwin:512,shadow:0,lines:.6}},at={uMapA:{value:1},uEx:{value:2},uEx0:{value:2.5},uSea:{value:0},uTime:{value:0},uSun:{value:new H(.5,.6,.5).normalize()},uCam:{value:new H},uStyle:{value:new H(0,0,1)},uMonth:{value:6},uSeason:{value:0},uContour:{value:0},uFillA:{value:1},uFillSea:{value:0},uNoise:{value:null},uNight:{value:null},uClim:{value:null},uRange:{value:new ne(-10,30,0,0)},uHN:{value:null},uHF:{value:null},uFN:{value:null},uFF:{value:null},uSh:{value:null},uWin:{value:new ne(0,0,800,0)},uFogC:{value:new Bt("#cfd9dd")},uFogC2:{value:new Bt("#9fb6c4")},uFog:{value:new ne(400,1500,1,0)},uShOn:{value:0},uPal:{value:null},uHi:{value:-1},uWater:{value:1},uQ:{value:1}},Qa=`precision highp float;precision highp int;precision highp sampler2D;
uniform float uEx,uSea,uTime;uniform vec3 uSun,uCam;uniform vec4 uWin;uniform sampler2D uHN,uHF;
vec2 winUV(vec2 p){return (p-uWin.xy)/uWin.z+.5;}
vec2 farUV(vec2 p){return (p-vec2(${hi}.,${ui}.))/${$n}.;}
float ground(vec2 p){vec2 w=winUV(p);vec2 e=abs(w-.5);float n=textureLod(uHN,w,0.).r,f=textureLod(uHF,farUV(p),0.).r;return mix(n,f,smoothstep(.46,.495,max(e.x,e.y)));}
`,sr=Qa,Wh=Qa+`
in vec3 position;uniform mat4 projectionMatrix,viewMatrix;uniform vec4 uTile;uniform ivec2 uQd;uniform sampler2D uH;uniform float uMorph,uGrid;
out vec2 vT;out vec3 vW;out float vH;
float hh(ivec2 g,int st){return texelFetch(uH,ivec2(1)+uQd*256+clamp(g*st,ivec2(0),ivec2(256)),0).r;}
void main(){
  int st=int(256./uGrid);ivec2 g=ivec2(position.xy*uGrid+.5);float h=hh(g,st);
  if(uMorph<1.){ivec2 o=g&1;float c=h;if(o.x+o.y>0)c=.5*(hh(g-o,st)+hh(g+o,st));h=mix(c,h,uMorph);}
  vH=h;vT=(vec2(uQd)+position.xy)*.5;float y=max(h,uSea);
  vW=vec3(uTile.x+position.x*uTile.z,y*.001*uEx,uTile.y+position.y*uTile.z);
  vW.y-=position.z*uTile.z*.03*max(1.,uEx*.5);
  gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
}`,G0=Qa+`
in vec2 vT;in vec3 vW;in float vH;out vec4 O;
uniform sampler2D uC,uM,uN,uH,uNoise,uNight,uFN,uFF,uSh;uniform sampler2D uClim;
uniform vec3 uStyle;uniform vec4 uRange,uFog;uniform vec3 uFogC,uFogC2;uniform float uMonth,uSeason,uContour,uFillA,uFillSea,uShOn,uWater,uQ;uniform vec2 uCamDist;uniform float uEx0,uMapA;
const float PI=3.14159265;
vec3 lin(vec3 c){return c*c*(c*.305+.682)+c*.0125;}
vec3 ramp(float t,vec3 a,vec3 b,vec3 c,vec3 d,vec3 e){t=clamp(t,0.,1.)*4.;return t<1.?mix(a,b,t):t<2.?mix(b,c,t-1.):t<3.?mix(c,d,t-2.):mix(d,e,t-3.);}
vec2 clim(float m){m=mod(m,12.);float a=floor(m),b=mod(a+1.,12.);vec2 u=clamp(farUV(vW.xz),.004,.996);
  vec2 ta=textureLod(uClim,(u+vec2(mod(a,4.),floor(a/4.)))/vec2(4.,3.),0.).rg,tb=textureLod(uClim,(u+vec2(mod(b,4.),floor(b/4.)))/vec2(4.,3.),0.).rg;return mix(ta,tb,m-a);}
vec3 tone(vec3 c){c*=1.22;c=c*(1.+c*.28)/(1.+c*.52);c=pow(max(c,0.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12);return clamp(c+(c-.5)*.10*(1.-abs(c-.5)*2.)*2.,0.,1.);}
float stp(float h,float a){float w=max(fwidth(h),.5);return smoothstep(a-w*.5,a+w*.5,h);}
vec3 hyps(float h){
  vec3 c=vec3(.565,.725,.475);
  c=mix(c,vec3(.690,.795,.525),stp(h,100.));c=mix(c,vec3(.855,.860,.600),stp(h,200.));c=mix(c,vec3(.925,.810,.540),stp(h,500.));
  c=mix(c,vec3(.850,.655,.400),stp(h,1000.));c=mix(c,vec3(.725,.485,.300),stp(h,1500.));c=mix(c,vec3(.590,.350,.250),stp(h,2000.));return c;}
vec3 seaRelief(float d){vec3 c=vec3(.80,.905,.930);c=mix(c,vec3(.690,.850,.905),stp(d,50.));c=mix(c,vec3(.560,.770,.870),stp(d,200.));c=mix(c,vec3(.420,.655,.800),stp(d,1000.));c=mix(c,vec3(.310,.540,.720),stp(d,2000.));c=mix(c,vec3(.225,.440,.640),stp(d,3000.));return c;}
void main(){
  vec2 at=(vT*512.+1.5)/515.;
  float h=texture(uH,at).r;vec4 m=texture(uM,at);vec2 e=texture(uN,at).rg*2.-1.;
  vec2 nh=sign(e)*e*e;float ny=sqrt(max(.02,1.-dot(nh,nh)));
  float dist=length(uCam-vW);vec3 V=(uCam-vW)/dist;
  // slopes flatten out when seen from afar, so the drawn relief is lifted with distance
  float ex=max(1.,uEx0*.85)*mix(1.,(uStyle.y==0.||uStyle.y==4.)?3.4:3.,smoothstep(100.,(uStyle.y==0.||uStyle.y==4.)?800.:1300.,dist));vec3 N=normalize(vec3(nh.x*ex,ny,nh.y*ex));
  float d=uSea-h;float px=fwidth(d);
  float sea=clamp(d/max(px,.35)+.5,0.,1.);
  bool natural=uSea>-1.&&uSea<1.;
  if(natural)sea=max(sea*step(h,.1),smoothstep(.55,.8,m.a)*step(h,.3));
  float lake=(1.-sea)*smoothstep(.45,.75,m.a)*step(0.,h);
  float lake0=lake;
  // shadow and valley shade from the height windows
  float sh=1.;vec2 wu=winUV(vW.xz);float inN=1.-smoothstep(.44,.49,max(abs(wu.x-.5),abs(wu.y-.5)));
  if(uShOn>0.&&inN>0.)sh=mix(1.,texture(uSh,wu).r,inN*uShOn*(1.-sea));
  float cav=0.;if(uQ>.5){float a=mix(textureLod(uHF,farUV(vW.xz),3.).r,textureLod(uHN,wu,3.).r,inN);float s=mix(1.5,uWin.z/120.,inN);cav=clamp((h-a)/(s*90.+25.),-1.,1.);}
  float day=max(0.,dot(N,uSun));float flat_=max(.12,uSun.y);
  float lit=mix(.42,1.,sh)*(day/flat_);lit=mix(1.,lit,.72);float amb=.86+.16*cav;
  vec3 nz=texture(uNoise,vW.xz*.11).rgb;vec3 nz2=texture(uNoise,vW.xz*1.7).rgb;
  vec2 cl=clim(uMonth);float T=cl.x-h*.006;
  vec3 col[2];int S0=int(uStyle.x),S1=int(uStyle.y);
  float slope=1.-ny;
  vec4 fl=mix(texture(uFF,farUV(vW.xz)),texture(uFN,wu),inN);
  for(int k=0;k<2;k++){
    int S=k==0?S0:S1;vec3 c;if(k==1&&(S1==S0||uStyle.z<=0.)){col[1]=col[0];break;}
    if(k==0&&uStyle.z>=1.&&S1!=S0){col[0]=vec3(0.);continue;}
    if(S==0||S==4||S==3){                       // photographic ground
      vec3 sat=texture(uC,vT).rgb;c=lin(sat);
      if(uSeason>0.){
        float lum=dot(c,vec3(.3,.6,.1));float mo=uMonth;vec3 b=c;
        float snowT=smoothstep(-1.2,-6.,T+(nz.r-.5)*3.+(nz2.g-.5)*1.5);float win=smoothstep(10.6,11.4,mo)+1.-smoothstep(1.4,2.7,mo);win=clamp(win,0.,1.);
        float fall=smoothstep(16.5,9.,T)*smoothstep(8.2,9.2,mo)*(1.-smoothstep(10.6,11.4,mo));
        float decid=smoothstep(.38,.62,nz.g*.65+nz2.r*.35);
        vec3 aut=mix(vec3(.25,.115,.032),mix(vec3(.30,.050,.022),vec3(.34,.20,.035),nz2.b),nz.b)*(.55+lum*7.);
        b=mix(b,aut,m.r*fall*mix(.06,.74,decid));
        vec3 bare=vec3(.15,.115,.085)*(.55+lum*7.);float off=clamp(win+(1.-smoothstep(3.2,4.4,mo))*step(mo,6.)+smoothstep(10.4,11.2,mo),0.,1.);
        b=mix(b,bare,m.r*off*decid*.8);
        float spr=smoothstep(2.9,3.7,mo)*(1.-smoothstep(4.6,5.6,mo));b=mix(b,b*vec3(1.35,1.65,.9),m.r*spr*.55);
        float smr=smoothstep(4.4,5.6,mo)*(1.-smoothstep(8.4,9.4,mo));b=mix(b,mix(vec3(.040,.075,.022),vec3(.028,.062,.026),nz2.r)*(.35+lum*9.),m.r*smr*.62);b=mix(b,b*vec3(.80,1.12,.72),(1.-m.r-m.g-m.b-m.a)*smr*.6);
        vec3 crop=mo<3.4||mo>10.2?vec3(.30,.23,.135):mo<4.6?mix(vec3(.30,.23,.135),vec3(.13,.17,.15),smoothstep(3.4,4.6,mo)):mo<6.?mix(vec3(.13,.17,.15),vec3(.075,.135,.032),smoothstep(4.6,6.,mo)):mo<8.?vec3(.075,.135,.032):mix(vec3(.075,.135,.032),vec3(.40,.275,.065),smoothstep(8.,8.9,mo));
        if(mo>9.4&&mo<=10.2)crop=mix(vec3(.40,.275,.065),vec3(.30,.23,.135),smoothstep(9.4,10.2,mo));
        b=mix(b,crop*(.55+min(lum,.16)*4.),m.g*.72);
        float snow=snowT*win*smoothstep(.75,.5,slope)*(1.-m.b*.45)*smoothstep(.12,.42,(1.-m.r*.35)*(.35+nz.r*.8+max(0.,h)*.0009));
        b=mix(b,vec3(.80,.85,.92),clamp(snow*1.25,0.,.94));
        c=mix(c,b,uSeason*(1.-m.a));
      }
      if(S==4){                                   // land use from the satellite classification
        float o=clamp(1.-m.r-m.g-m.b-m.a,0.,1.);vec3 q=m.r*vec3(.095,.29,.105)+m.g*vec3(.86,.62,.13)+m.b*vec3(.70,.10,.09)+o*vec3(.60,.66,.36)+m.a*vec3(.10,.34,.60);
        c=q/max(.3,m.r+m.g+m.b+m.a+o)*(.75+.5*dot(c,vec3(1.6)));}
      c*=lit*amb*1.28;{float far=smoothstep(130.,700.,dist)*(S==0?1.:0.);float g=dot(c,vec3(.3,.59,.11));c=max(vec3(0.),mix(vec3(g),c,1.+.28*far))*mix(vec3(1.),vec3(1.42,1.40,1.30),far);}
      if(S==3){float g=dot(c,vec3(.3,.5,.2));float L=texture(uNight,farUV(vW.xz)).r;c=vec3(.012,.018,.034)+g*vec3(.05,.07,.12);
        float det=mix(.62,1.75,m.b)*(.75+.5*nz2.r);c+=pow(L,1.7)*det*mix(vec3(1.05,.42,.10),vec3(1.5,1.12,.66),smoothstep(.25,.95,L))*mix(.36,2.4,smoothstep(30.,460.,dist))*mix(clamp(.25+g*5.5+pow(nz2.g,3.)*1.6,0.,2.2),1.,smoothstep(60.,380.,dist));}
    }else if(S==1){c=lin(hyps(h));float g=mix(1.,lit,.9)*(.9+.2*cav);c*=g*1.04;}
    else if(S==2){                                // ink on mulberry paper
      float f=nz.r*.5+nz2.g*.5;c=lin(vec3(.905,.850,.720))*(.93+.12*f);
      float ink=smoothstep(.03,.50,1.-N.y)*.6+clamp(1.-lit,0.,1.)*.55+smoothstep(.15,.7,cav)*.28*smoothstep(60.,400.,h);
      ink*=.75+.5*nz2.b;c=mix(c,lin(vec3(.235,.205,.180)),clamp(ink,0.,.86));}
    else if(S==5){c=lin(vec3(.955,.945,.915))*mix(1.,lit,.55)*(.97+.06*cav);}
    else if(S==6){float t=(T-uRange.x)/(uRange.y-uRange.x);c=lin(ramp(t,vec3(.20,.30,.62),vec3(.42,.68,.84),vec3(.97,.95,.78),vec3(.95,.62,.30),vec3(.72,.16,.14)));c*=mix(1.,lit,.55);
      float iv=5.;float g=abs(fract(T/iv-.5)-.5)/fwidth(T/iv);c=mix(c,c*.45,(1.-smoothstep(.6,1.5,g))*.55);}
    else{float p=cl.y;float t=(p-uRange.z)/max(1.,uRange.w-uRange.z);c=lin(ramp(t,vec3(.965,.945,.870),vec3(.700,.855,.790),vec3(.300,.660,.740),vec3(.130,.400,.660),vec3(.120,.160,.440)));c*=mix(1.,lit,.55);}
    // tint of regions sits on the land only, so the coast stays exact
    float fa=fl.a*uFillA;float on=mix(1.-sea,1.,uFillSea);
    vec3 fc=lin(fl.rgb/max(fl.a,.001));c=mix(c,fc*mix(1.,lit,.7)*(S==0?.95:1.),fa*on);
    if(uContour>0.&&h>uSea){float iv=dist>220.?500.:dist>70.?200.:dist>25.?100.:50.;float g=h/iv,w=fwidth(g);float a=abs(fract(g-.5)-.5)/max(w,1e-4);float M=step(abs(fract(g/5.+.5)-.5)*5.,w*2.);
      c=mix(c,c*vec3(.42,.33,.26),(1.-smoothstep(.5+M*.5,1.4+M*.6,a))*uContour*(.45+.35*M)*(1.-smoothstep(.25,.6,w)));}
    // water
    float W=max(sea,lake);
    if(W>0.){vec3 w;
      if(S==0||S==4||S==3){
        float dd=max(d,0.);vec3 sat=lin(texture(uC,vT).rgb);
        vec3 deep=mix(vec3(.018,.105,.150),vec3(.006,.030,.075),smoothstep(60.,2600.,dd));
        vec3 shal=mix(sat*1.05+vec3(.0,.008,.012),vec3(.030,.185,.215),smoothstep(3.,38.,dd));
        w=mix(shal,deep,1.-exp(-dd/75.));if(!natural)w=mix(vec3(.05,.25,.29),deep,1.-exp(-dd/60.));
        w=mix(w,sat*.8,lake*(1.-sea));
        float far=smoothstep(260.,20.,dist);
        vec2 q=vW.xz;vec3 wa=texture(uNoise,q*.55+uTime*vec2(.012,.008)).rgb+texture(uNoise,q*1.3-uTime*vec2(.017,.006)).rgb-1.;
        vec3 wb=texture(uNoise,q*.035+uTime*.0012).rgb-.5;
        vec3 wn=normalize(vec3(wa.x*.16*far+wb.x*.05,1.,wa.y*.16*far+wb.y*.05));
        float fr=.02+.98*pow(1.-max(0.,dot(wn,V)),5.);vec3 sky=mix(vec3(.30,.44,.58),vec3(.62,.72,.80),fr);
        vec3 H=normalize(V+uSun);float sp=pow(max(0.,dot(wn,H)),mix(90.,420.,far))*mix(.55,2.2,far);
        w=mix(w,sky,fr*.75*uWater)+vec3(1.,.93,.80)*sp*uWater*(1.-lake*.5);w*=1.+wb.z*.12;
        if(uSea<-1.)w=w;
        float foam=sea*smoothstep(1.9,.1,dd+wa.z*.9)*smoothstep(90.,18.,dist)*smoothstep(.0,.25,1.-lake);w=mix(w,vec3(.75,.82,.84),foam*.26);
        if(S==3)w=vec3(.004,.008,.018)+fr*vec3(.02,.03,.05)+texture(uNight,farUV(vW.xz)).r*vec3(.5,.42,.25)*.35;
      }else if(S==2){w=lin(vec3(.690,.735,.690))*(.93+.12*nz.r);float r=sin((vW.x*.5+vW.z)*1.1+nz.g*9.);w=mix(w,lin(vec3(.45,.54,.54)),smoothstep(.86,1.,r)*.25*smoothstep(500.,120.,dist));
        w=mix(w,lin(vec3(.36,.47,.50)),smoothstep(30.,0.,max(d,0.))*.45);}
      else{w=lin(seaRelief(max(d,0.)));if(S==5||S>=6)w=lin(vec3(.800,.878,.905));if(lake>sea)w=lin(vec3(.62,.80,.89));}
      float fa2=fl.a*uFillA*uFillSea;w=mix(w,lin(fl.rgb/max(fl.a,.001)),fa2);
      c=mix(c,w,W);}
    if(uSea<-1.&&h<0.&&(S==0||S==4)){             // drained sea floor
      vec3 b=mix(vec3(.50,.42,.28),vec3(.37,.35,.27),smoothstep(-8.,-60.,h));b=mix(b,vec3(.25,.29,.30),smoothstep(-60.,-160.,h));b=mix(b,vec3(.15,.19,.25),smoothstep(-160.,-1800.,h));b=mix(b,vec3(.075,.10,.17),smoothstep(-1700.,-3500.,h));b*=.8+.4*texture(uNoise,vW.xz*.0073).g;vec3 f=b*lit*amb*1.1;c=mix(f,c,W);}
    col[k]=c;
  }
  vec3 c=mix(col[0],col[1],clamp(uStyle.z,0.,1.));
  // air: fades with distance, and the sheet dissolves at its edge
  float hz=1.-exp(-pow(dist/uFog.x,1.6));vec3 fogc=mix(lin(uFogC),lin(uFogC2),clamp(V.y*1.3,0.,1.));
  c=mix(c,fogc,hz*uFog.z);
  vec2 ed=abs(vW.xz-vec2(0.,-64.))/768.;float rim=smoothstep(.78,.97,max(ed.x,ed.y)+(texture(uNoise,vW.xz*.0031).r-.5)*.10);
  c=tone(c);
  O=vec4(c+(nz2.r-.5)*.006,(1.-rim)*uMapA);
}`,W0=Wh.replace("gl_Position=","vW.y=0.;gl_Position="),X0="precision highp float;in vec2 vT;in vec3 vW;in float vH;out vec4 O;uniform float uSea;void main(){O=vec4(vH,0.,0.,1.);}",q0="in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",$0=Qa+`in vec2 v;out vec4 O;uniform float uSteps;
void main(){vec2 p=uWin.xy+(v-.5)*uWin.z;float h0=max(uSea,textureLod(uHN,v,0.).r);vec2 dir=normalize(uSun.xz);float tn=uSun.y/length(uSun.xz);float ex=uEx*.001;
  float st=uWin.z/420.,t=st*.8,s=1.;float maxT=4200.*ex/max(tn,.05);
  for(int i=0;i<64;i++){if(float(i)>=uSteps||t>maxT)break;float r=h0*ex+t*tn;float g=max(uSea,ground(p+dir*t))*ex;float pen=st*.6*tn+.02*uEx;s=min(s,clamp((r-g)/pen+.75,0.,1.));if(s<=0.)break;t+=st;st*=1.085;}
  O=vec4(s,s,s,1.);}`,ja=class{constructor(t,e){this.r=t,this.base=e.base,this.tier=e.tier,this.onload=e.onload||(()=>{}),this.scene=new We,this.group=new zn,this.scene.add(this.group),this.quads=new Map,this.nodes=new Map,this.avail=new Set,this.active=0,this.frame=0,this.pending=new Map,this.fails=new Map,this.seq=0,this.vis=[],this.setGrid(),this.makeWorkers(e.workers);let n=Yn[this.tier],s=(r,a,o,l,c)=>new dn(r,r,{type:a,format:o,minFilter:l?Oe:we,magFilter:we,generateMipmaps:!!l,depthBuffer:!1,samples:c||0});this.hNear=s(n.hwin,xn,Ci,1),this.hFar=s(1024,xn,Ci,1),this.sh=s(n.hwin,Xe,ze),this.fNear=s(n.win,Xe,ze,1,4),this.fFar=s(2048,Xe,ze,1),at.uHN.value=this.hNear.texture,at.uHF.value=this.hFar.texture,at.uSh.value=this.sh.texture,at.uFN.value=this.fNear.texture,at.uFF.value=this.fFar.texture,this.fillScene=new We,this.ortho=new os(-1,1,1,-1,-10,10),this.ortho.up.set(0,0,-1),this.fsq=new ie(new Fe().setAttribute("position",new Kt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),new Ce({glslVersion:Ie,vertexShader:q0,fragmentShader:$0,uniforms:{...at,uSteps:{value:n.shadow}},depthTest:!1,depthWrite:!1})),this.fsq.frustumCulled=!1,this.fsScene=new We,this.fsScene.add(this.fsq),this.hmat=new Map,this.winDirty=this.farDirty=this.fillDirty=!0,at.uQ.value=this.tier==="low"?0:1}setGrid(){this.geoTop=this.makeGrid(32),this.gridN=Yn[this.tier].grid,this.geo=this.makeGrid(this.gridN)}makeGrid(t){let e=[],n=[];for(let o=0;o<=t;o++)for(let l=0;l<=t;l++)e.push(l/t,o/t,0);let s=(o,l)=>l*(t+1)+o;for(let o=0;o<t;o++)for(let l=0;l<t;l++){let c=s(l,o),h=s(l+1,o),u=s(l,o+1),f=s(l+1,o+1);l+o&1?n.push(c,u,h,h,u,f):n.push(c,u,f,c,f,h)}let r=[];for(let o=0;o<t;o++)r.push([o,0,o+1,0],[o+1,t,o,t],[0,o+1,0,o],[t,o,t,o+1]);for(let[o,l,c,h]of r){let u=e.length/3;e.push(o/t,l/t,0,c/t,h/t,0,o/t,l/t,1,c/t,h/t,1),n.push(u,u+1,u+2,u+1,u+3,u+2)}let a=new Fe;return a.setAttribute("position",new Kt(new Float32Array(e),3)),a.setIndex(n.length>65535?new Kt(new Uint32Array(n),1):new Kt(new Uint16Array(n),1)),a}makeWorkers(t){this.workers=[];let e=()=>{try{let n=new Worker(this.base+"worker.js");return n.onmessage=s=>{let r=this.pending.get(s.data.id);r&&(this.pending.delete(s.data.id),n.busy--,s.data.err?r.no(s.data.err):r.ok(s.data.r))},n.onerror=()=>{this.nowork=!0;for(let[s,r]of this.pending)r.w===n&&(this.pending.delete(s),r.no("worker"))},n.busy=0,n}catch{return this.nowork=!0,null}};for(let n=0;n<t;n++){let s=e();s&&this.workers.push(s)}}setAvail(t){for(let e of t)this.avail.add(e[0]+"_"+e[1]+"_"+e[2])}async decode(t,e){let n=Yn[this.tier],[s,r,a]=t.split("_").map(Number),o=s?s+"_"+(r>>1)+"_"+(a>>1):"0_0_0",l={url:new URL(this.base+"tiles/"+o+".webp",location.href).href,key:t,colorSize:n.color,cell:$n*1e3/2**e/512};if(!this.nowork&&this.workers.length)try{return await new Promise((c,h)=>{let u=this.workers[((r>>1)+(a>>1)+s)%this.workers.length],f=++this.seq;u.busy++,this.pending.set(f,{ok:c,no:h,w:u}),u.postMessage({id:f,...l})})}catch(c){if(c!=="worker")throw c}return Nl(l)}load(t,e,n,s,r){let a=this.quads.get(t);return a?(a.used=this.frame,a):(this.active>=6||(a={k:t,l:e,x:n,y:s,ready:!1,used:this.frame,t:0},this.quads.set(t,a),this.active++,this.decode(t,e).then(o=>{let l=(h,u,f,d,g,x)=>{let m=new Qe(h,o.N,o.N,u,f);return d&&(m.internalFormat=d),m.minFilter=x?Ae:g?Oe:we,m.magFilter=x?Ae:we,m.generateMipmaps=!!g,m.unpackAlignment=1,m.needsUpdate=!0,m},c=new Re(o.color);c.flipY=!1,c.colorSpace=ln,c.generateMipmaps=!0,c.minFilter=Oe,c.anisotropy=this.tier==="low"?2:8,c.needsUpdate=!0,this.tier!=="high"&&(c.format=Ks,c.internalFormat="RGB565"),a.C=c,a.H=l(o.H,Ci,xn,"R16F"),a.M=l(o.M,ze,Xe,null,1),a.N=l(o.G,Ii,Xe,"RG8",1),a.raw=o.raw,a.n=o.N,a.mm=o.mm,a.ready=!0,a.bitmap=o.color,a.born=performance.now(),this.active--,this.changed=!0,e<=2&&(this.farDirty=!0),this.winDirty=!0,this.onload(a)}).catch(o=>{this.active--,this.quads.delete(t);let l=(this.fails.get(t)||0)+1;this.fails.set(t,l),l>3?this.avail.delete(t):(this.avail.delete(t),setTimeout(()=>{this.avail.add(t),this.onload()},1500*l)),console.warn("tile",t,String(o))})),null)}dispose(t){for(let e of[t.C,t.H,t.M,t.N])e&&e.dispose();t.bitmap&&t.bitmap.close&&t.bitmap.close();for(let e=0;e<4;e++){let n=this.nodes.get(t.k+":"+e);n&&(this.group.remove(n),n.material.dispose(),n.hm&&n.hm.material.dispose(),this.nodes.delete(t.k+":"+e))}this.quads.delete(t.k)}mesh(t,e){let n=t.k+":"+e,s=this.nodes.get(n);if(s)return s;let r=$n/2**(t.l+1),a=t.x*2+(e&1),o=t.y*2+(e>>1),l={...at,uC:{value:t.C},uH:{value:t.H},uM:{value:t.M},uN:{value:t.N},uTile:{value:new ne(hi+a*r,ui+o*r,r,0)},uQd:{value:new Vt(e&1,e>>1)},uMorph:{value:1},uGrid:{value:this.gridN},uCamDist:{value:new Vt}};return s=new ie(this.geo,new Ce({glslVersion:Ie,vertexShader:Wh,fragmentShader:G0,uniforms:l,side:Ee,transparent:!0})),s.frustumCulled=!1,s.matrixAutoUpdate=!1,s.visible=!1,s.u=l,s.box=[hi+a*r,ui+o*r,r,t.mm[e*2],t.mm[e*2+1]],s.hm=new ie(this.geoTop,new Ce({glslVersion:Ie,vertexShader:W0,fragmentShader:X0,uniforms:{...l,uGrid:{value:32},uMorph:{value:1}},depthTest:!1,side:Ee})),s.hm.frustumCulled=!1,s.hm.matrixAutoUpdate=!1,this.nodes.set(n,s),this.group.add(s),s}update(t,e,n){this.frame++;let s=new wi().setFromProjectionMatrix(new le().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),r=Yn[this.tier],a=e/(2*Math.tan(t.fov*Math.PI/360)),o=t.position,l=new Rn,c=at.uEx.value*.001,h=[],u=[],f=(v,y,_,T,w)=>(l.min.set(v,Math.max(T,at.uSea.value)*c-.5,y),l.max.set(v+_,Math.max(w,at.uSea.value)*c+.5,y+_),s.intersectsBox(l)),d=(v,y,_,T)=>{let w=Math.max(v-o.x,0,o.x-v-_),E=Math.max(y-o.z,0,o.z-y-_),R=Math.max(0,o.y-Math.max(0,T)*c);return Math.max(.05,Math.hypot(w,E,R))},g=(v,y,_)=>{let T=v+"_"+y+"_"+_,w=this.quads.get(T);if(!w||!w.ready)return!1;w.used=this.frame;let E=$n/2**(v+1);for(let R=0;R<4;R++){let b=y*2+(R&1),M=_*2+(R>>1),C=hi+b*E,L=ui+M*E,N=w.mm[R*2],O=w.mm[R*2+1];if(!f(C,L,E,N,O))continue;let V=d(C,L,E,O),k=E/512/V*a,Y=v+1+"_"+b+"_"+M;if(k>r.err&&this.avail.has(Y)){let F=this.quads.get(Y);if(F&&F.ready){g(v+1,b,M);continue}u.push([V/E,Y,v+1,b,M])}h.push(this.mesh(w,R))}return!0};!g(0,0,0)&&!this.quads.has("0_0_0")&&this.load("0_0_0",0,0,0),u.sort((v,y)=>v[0]-y[0]);let x=0;for(let v of u)x++,this.load(v[1],v[2],v[3],v[4]);this.missing=x;let m=performance.now(),p=!1;for(let v of this.vis)v.visible=!1;for(let v of h){v.visible=!0;let y=this.quads.get(v.hmKey||"")}this.vis=h;for(let v of h){v.t0===void 0&&(v.t0=m);let y=Math.min(1,(m-v.t0)/380);v.u.uMorph.value=y*y*(3-2*y),y<1&&(p=!0),v.last=this.frame}for(let v of this.nodes.values())v.last!==this.frame&&v.t0!==void 0&&this.frame-v.last>30&&(v.t0=void 0);if(this.quads.size>r.cache){let v=[...this.quads.values()].filter(y=>y.ready&&y.l>2&&this.frame-y.used>20).sort((y,_)=>y.used-_.used);for(let y=0;y<Math.min(v.length,this.quads.size-r.cache,2);y++)this.dispose(v[y])}return this.anim=p,p||x>0||this.active>0}renderTop(t,e,n,s,r){let a=this.ortho;a.left=-s/2,a.right=s/2,a.top=-s/2,a.bottom=s/2,a.position.set(e,1,n),a.rotation.set(-Math.PI/2,0,0),a.updateMatrixWorld(),a.updateProjectionMatrix();let o=this.r,l=o.autoClear;o.setRenderTarget(t),o.setClearColor(0,0),o.clear(),o.render(r,a),o.setRenderTarget(null),o.autoClear=l}windows(t,e,n){let s=Math.min(1500,Math.max(3,e*2.7)),r=at.uWin.value,a=!1,o=performance.now(),l=Math.hypot(t.x-r.x,t.z-r.y)/r.z,c=s/r.z;if((n||l>.09||c>1.22||c<.8)&&(r.set(t.x,t.z,s,0),this.winDirty=!0,this.fillNear=!0),this.farDirty&&this.quads.get("0_0_0")?.ready){let h=new We;for(let f of this.quads.values())if(f.ready&&f.l<=1)for(let d=0;d<4;d++){let g=this.mesh(f,d);g.visible=this.vis.includes(g),g.hm.renderOrder=f.l,h.add(g.hm)}let u=at.uSea.value;this.hBig(h),this.farDirty=!1,a=!0}if((this.winDirty||this.sunDirty)&&o-(this.tw||0)>(n?0:90)){if(this.winDirty){let h=new We,u=r.z/2;for(let f of this.quads.values())if(f.ready){let d=$n/2**(f.l+1);if(d*24<r.z)continue;for(let g=0;g<4;g++){let x=hi+(f.x*2+(g&1))*d,m=ui+(f.y*2+(g>>1))*d;if(x+d<r.x-u||x>r.x+u||m+d<r.y-u||m>r.y+u)continue;let p=this.mesh(f,g);this.vis.includes(p)||(p.visible=!1),p.hm.renderOrder=f.l,h.add(p.hm)}}this.top_(h,()=>this.renderTop(this.hNear,r.x,r.y,r.z,h))}Yn[this.tier].shadow?(this.r.setRenderTarget(this.sh),this.r.render(this.fsScene,this.ortho),this.r.setRenderTarget(null),at.uShOn.value=1):at.uShOn.value=0,this.winDirty=this.sunDirty=!1,this.tw=o,a=!0}return this.fillDirty&&(this.renderTop(this.fFar,0,-64,$n,this.fillScene),this.fillNear=!0,this.fillDirty=!1,a=!0),this.fillNear&&(this.renderTop(this.fNear,r.x,r.y,r.z,this.fillScene),this.fillNear=!1,a=!0),a}top_(t,e){let n=[];t.children.forEach(s=>{}),e()}hBig(t){this.renderTop(this.hFar,0,-64,$n,t)}heightAt(t,e){for(let n=7;n>=0;n--){let s=$n/2**n,r=Math.floor((t-hi)/s),a=Math.floor((e-ui)/s),o=this.quads.get(n+"_"+r+"_"+a);if(!o||!o.ready)continue;let l=1+((t-hi)/s-r)*512,c=1+((e-ui)/s-a)*512,h=Math.floor(l),u=Math.floor(c),f=l-h,d=c-u,g=o.n,x=o.raw,m=u*g+h;return((x[m]*(1-f)+x[m+1]*f)*(1-d)+(x[m+g]*(1-f)+x[m+g+1]*f)*d)/8-4e3}return 0}async ensure(t,e){let n=new Set;for(let[r,a]of t)for(let o=e;o>=0;o--){let l=$n/2**o,c=o+"_"+Math.floor((r-hi)/l)+"_"+Math.floor((a-ui)/l);if(this.avail.has(c)){n.add(c);break}}let s=performance.now();for(;performance.now()-s<9e3;){let r=!0;for(let a of n){let o=this.quads.get(a);if(o)o.used=this.frame,o.ready||(r=!1);else{let l=a.split("_").map(Number);this.load(a,...l),r=!1}}if(r)return;await new Promise(a=>setTimeout(a,60))}}};var to=i=>i/100,Y0=sr+`
in vec3 position;in vec4 aDir;in vec2 aS;uniform mat4 projectionMatrix,viewMatrix;uniform vec2 uRes;uniform float uW,uLift,uFlat,uPx;out vec2 vS;out float vA;out float vD;
void main(){float g=uFlat>0.?uSea:max(uSea,max(ground(position.xz),max(ground(position.xz+aDir.xy*.4),ground(position.xz-aDir.xy*.4))));
  vec4 v=viewMatrix*vec4(position.x,g*.001*uEx,position.z,1.);float dist=length(v.xyz);v.xyz*=1.-uLift-min(.03,.06/dist);
  vec4 q=viewMatrix*vec4(position.x+aDir.x*.05*dist*.1,g*.001*uEx,position.z+aDir.y*.05*dist*.1,1.);
  vec4 a=projectionMatrix*v,b=projectionMatrix*q;vec2 d=(b.xy/b.w-a.xy/a.w)*uRes;d=length(d)>1e-6?normalize(d):vec2(1.,0.);
  float w=uW*uPx*aDir.w;float hw=w*.5+1.*uPx;a.xy+=vec2(-d.y,d.x)*aS.x*hw*2.*aDir.z/uRes*a.w;vS=vec2(aS.x*hw,aS.y);vA=w*.5;vD=dist;gl_Position=a;}`,Z0=sr+`in vec2 vS;in float vA,vD;out vec4 O;uniform vec3 uCol;uniform vec4 uDash;uniform float uAlpha,uFlow,uPx,uProg;uniform vec3 uFogC;uniform vec4 uFog;
void main(){float a=1.-smoothstep(vA-.6*uPx,vA+.6*uPx,abs(vS.x));if(vS.y>uProg)discard;
  if(uDash.x>0.){float k=max(.25,pow(2.,floor(log2(vD/uDash.z))));float p=fract(vS.y/(uDash.x*k)-uTime*uDash.w)*uDash.x*k,e=fwidth(vS.y);a*=smoothstep(0.,e*1.5,p)*(1.-smoothstep(uDash.y*k,uDash.y*k+e*1.5,p));}
  vec3 c=uCol;if(uFlow>0.){float k=pow(2.,floor(log2(max(vD,8.)/40.)));float p=fract(vS.y/(26.*k)-uTime*.10);c=mix(c,vec3(1.),smoothstep(.55,1.,p)*uFlow);}
  float hz=1.-exp(-pow(vD/uFog.x,1.6));a*=uAlpha*(1.-hz*.75*uFog.z);if(a<.01)discard;O=vec4(c,a);}`,te=class i extends ie{constructor(t,{color:e="#fff",width:n=2,alpha:s=1,dash:r=null,flow:a=0,lift:o=.012,step:l=1.6,flat:c=!1,taper:h=!1,smooth:u=!1}={}){let f=[],d=[],g=[],x=[],m=0;for(let y of t){let _=[];for(let R=0;R<y.length;R+=2)_.push([to(y[R]),-to(y[R+1])]);if(_.length<2)continue;let T=[_[0]];for(let R=1;R<_.length;R++){let b=_[R-1],M=_[R],C=Math.hypot(M[0]-b[0],M[1]-b[1]),L=Math.min(400,Math.max(1,Math.ceil(C/l)));for(let N=1;N<=L;N++)T.push([b[0]+(M[0]-b[0])*N/L,b[1]+(M[1]-b[1])*N/L])}if(u)for(let R=0;R<u;R++)for(let b=1;b<T.length-1;b++)T[b]=[(T[b-1][0]+2*T[b][0]+T[b+1][0])/4,(T[b-1][1]+2*T[b][1]+T[b+1][1])/4];let w=0,E=T.length;for(let R=0;R<E;R++){let b=T[Math.max(0,R-1)],M=T[R],C=T[Math.min(E-1,R+1)],L=M[0]-b[0],N=M[1]-b[1],O=C[0]-M[0],V=C[1]-M[1],k=Math.hypot(L,N),Y=Math.hypot(O,V);w+=k,k?(L/=k,N/=k):(L=O/Y,N=V/Y),Y?(O/=Y,V/=Y):(O=L,V=N);let F=L+O,K=N+V,ot=Math.hypot(F,K)||1;F/=ot,K/=ot;let mt=Math.min(1.8,1/Math.max(.35,F*L+K*N)),et=h?.35+.65*Math.min(1,R/(E*.8)):1;for(let Nt of[-1,1])f.push(M[0],0,M[1]),d.push(F,K,mt,et),g.push(Nt,w);R&&x.push(m-2,m-1,m,m-1,m+1,m),m+=2}}let p=new Fe;p.setAttribute("position",new Kt(new Float32Array(f),3)),p.setAttribute("aDir",new Kt(new Float32Array(d),4)),p.setAttribute("aS",new Kt(new Float32Array(g),2)),p.setIndex(x);let v={...at,uRes:i.res,uPx:i.px,uW:{value:n},uLift:{value:o},uFlat:{value:c?1:0},uCol:{value:new Bt().setStyle(e,Be)},uAlpha:{value:s},uDash:{value:new ne(...r?[r[0],r[1],r[2]||150,r[3]||0]:[0,0,1,0])},uFlow:{value:a},uProg:{value:1e9}};super(p,new Ce({glslVersion:Ie,vertexShader:Y0,fragmentShader:Z0,uniforms:v,transparent:!0,depthWrite:!1,side:Ee})),this.u=v,this.alpha=s,this.frustumCulled=!1,this.matrixAutoUpdate=!1,this.renderOrder=10}};te.res={value:new Vt(1,1)};te.px={value:1};var wn=class extends ie{constructor(t){let e=[],n=[],s=[],r=0;t.forEach((h,u)=>{for(let f of h.r){let d=f.map(m=>{let p=[];for(let v=0;v<m.length;v+=2)p.push(new Vt(to(m[v]),-to(m[v+1])));return p.length>1&&p[0].equals(p[p.length-1])&&p.pop(),p}).filter(m=>m.length>2);if(!d.length)continue;Gn.isClockWise(d[0])&&d[0].reverse();for(let m=1;m<d.length;m++)Gn.isClockWise(d[m])||d[m].reverse();let g=Gn.triangulateShape(d[0],d.slice(1)),x=d.flat();for(let m of x)e.push(m.x,0,m.y),n.push(u);for(let m of g)s.push(r+m[0],r+m[1],r+m[2]);r+=x.length}});let a=new Fe;a.setAttribute("position",new Kt(new Float32Array(e),3)),a.setAttribute("aId",new Kt(new Float32Array(n),1)),a.setIndex(r>65535?new Kt(new Uint32Array(s),1):s);let o=t.length,l=new Uint8Array(o*4),c=new Qe(l,o,1);c.minFilter=c.magFilter=Ae,c.needsUpdate=!0,super(a,new Ce({glslVersion:Ie,uniforms:{uP:{value:c}},vertexShader:"in vec3 position;in float aId;uniform mat4 projectionMatrix,viewMatrix;flat out int id;void main(){id=int(aId+.5);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;flat in int id;uniform sampler2D uP;out vec4 O;void main(){vec4 c=texelFetch(uP,ivec2(id,0),0);if(c.a==0.)discard;O=vec4(c.rgb*c.a,c.a);}",depthTest:!1,depthWrite:!1,side:Ee,transparent:!0,blending:Qr,blendSrc:ea,blendDst:Ki})),this.tex=c,this.data=l,this.N=o,this.regions=t,this.frustumCulled=!1,this.cur=new Float32Array(o*4),this.to=new Float32Array(o*4),this.box=t.map(h=>{let u=1e9,f=1e9,d=-1e9,g=-1e9;for(let x of h.r)for(let m=0;m<x[0].length;m+=2)u=Math.min(u,x[0][m]),d=Math.max(d,x[0][m]),f=Math.min(f,x[0][m+1]),g=Math.max(g,x[0][m+1]);return[u,f,d,g]})}set(t,e){for(let n=0;n<this.N;n++){let s=t(this.regions[n],n),r=0,a=0,o=0,l=0;if(s){let c=typeof s=="string"?[s,.62]:s,h=parseInt(c[0].slice(1),16);r=h>>16,a=h>>8&255,o=h&255,l=c[1]*255}else r=this.to[n*4],a=this.to[n*4+1],o=this.to[n*4+2];this.cur[n*4+3]<1&&(this.cur[n*4]=r,this.cur[n*4+1]=a,this.cur[n*4+2]=o),this.to.set([r,a,o,l],n*4)}this.k=e?1:0,this.moving=!0,e&&this.tick(1)}tick(t){if(!this.moving)return!1;let e=0,n=this.k>=1?1:1-Math.exp(-t*7);for(let s=0;s<this.cur.length;s++){let r=this.to[s]-this.cur[s];this.cur[s]+=r*n,Math.abs(r)>e&&(e=Math.abs(r))}e<1.5&&(this.cur.set(this.to),this.moving=!1);for(let s=0;s<this.data.length;s++)this.data[s]=this.cur[s];return this.tex.needsUpdate=!0,!0}pick(t,e){let n=t*100,s=-e*100;for(let r=0;r<this.N;r++){let a=this.box[r];if(!(n<a[0]||n>a[2]||s<a[1]||s>a[3]))for(let o of this.regions[r].r){let l=!1;for(let c of o)for(let h=0,u=c.length-2;h<c.length;u=h,h+=2)c[h+1]>s!=c[u+1]>s&&n<(c[u]-c[h])*(s-c[h+1])/(c[u+1]-c[h+1])+c[h]&&(l=!l);if(l)return r}}return-1}},J0=sr+`in vec3 position,normal;in vec4 aI;uniform mat4 projectionMatrix,viewMatrix;uniform float uGrow,uSz,uHk;out vec3 vN;out float vV,vY;
void main(){float h=pow(aI.z,1.)*uHk*clamp(uGrow*1.6-aI.w*.6,0.,1.);float g=max(uSea,ground(aI.xy))*.001*uEx;vec3 p=vec3(aI.x+position.x*uSz,g+(position.y+.5)*h-.05,aI.y+position.z*uSz);vN=normal;vV=aI.z;vY=position.y+.5;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,K0=`precision highp float;in vec3 vN;in float vV,vY;out vec4 O;uniform vec3 uSun;uniform float uMax;
void main(){float t=pow(clamp(vV/uMax,0.,1.),.42);vec3 c=t<.35?mix(vec3(.98,.86,.55),vec3(.96,.60,.27),t/.35):t<.7?mix(vec3(.96,.60,.27),vec3(.83,.22,.20),(t-.35)/.35):mix(vec3(.83,.22,.20),vec3(.42,.07,.30),(t-.7)/.3);
  float l=.62+.45*max(0.,dot(normalize(vN),normalize(uSun+vec3(0.,.3,0.))));O=vec4(c*l*mix(.72,1.05,vY),1.);}`,eo=class extends ie{constructor(t,e){let n=t.length/3,s=new ai(1,1,1),r=new ls;r.index=s.index,r.setAttribute("position",s.attributes.position),r.setAttribute("normal",s.attributes.normal);let a=new Float32Array(n*4),o=0;for(let c=0;c<n;c++){let h=(t[c*3]+.5)*e/1e3,u=-(t[c*3+1]+.5)*e/1e3,f=t[c*3+2];o=Math.max(o,f),a.set([h,u,f,Math.min(1,Math.hypot(h+45,u-49)/520)],c*4)}r.setAttribute("aI",new ss(a,4)),r.instanceCount=n;let l={...at,uGrow:{value:0},uSz:{value:e/1e3*.86},uHk:{value:32e-5},uMax:{value:o}};super(r,new Ce({glslVersion:Ie,vertexShader:J0,fragmentShader:K0,uniforms:l})),this.u=l,this.frustumCulled=!1,this.matrixAutoUpdate=!1,this.renderOrder=5}},j0=sr+`in vec3 position;in vec4 aP;uniform mat4 projectionMatrix,viewMatrix;uniform vec2 uDir,uRes;uniform float uPx,uT;out float vA;out float vE;
void main(){float L=1500.;vec2 dn=normalize(uDir),sd=vec2(-dn.y,dn.x);float s=fract(aP.x+uT*aP.z*.045)*L-L*.5;float c=(aP.y-.5)*L;vec2 p=vec2(0.,-64.)+dn*(s+position.x*26.*aP.z)+sd*(c+sin(s*.008+aP.w*6.3)*22.);
  float y=max(0.,ground(p))*.001*uEx+3.5+aP.w*5.;vec4 a=projectionMatrix*viewMatrix*vec4(p.x,y,p.y,1.);vec2 q=p+dn*4.;vec4 b=projectionMatrix*viewMatrix*vec4(q.x,y,q.y,1.);vec2 d=(b.xy/b.w-a.xy/a.w)*uRes;d=normalize(d+1e-6);
  a.xy+=vec2(-d.y,d.x)*position.y*(1.1+position.x*1.5)*uPx*2./uRes*a.w;vE=position.y;vA=position.x*smoothstep(.5,.40,abs(s)/L)*smoothstep(.5,.36,abs(c)/L);gl_Position=a;}`,no=class extends ie{constructor(t=900){let e=new ls,n=[],s=[];for(let o=0;o<=8;o++)n.push(o/8,-1,0,o/8,1,0),o&&s.push(o*2-2,o*2-1,o*2,o*2-1,o*2+1,o*2);e.setAttribute("position",new Kt(new Float32Array(n),3)),e.setIndex(s);let r=new Float32Array(t*4);for(let o=0;o<t*4;o++)r[o]=Math.sin(o*127.1+3.7)*43758.5453%1;for(let o=0;o<t;o++){for(let l=0;l<4;l++)r[o*4+l]=Math.abs(r[o*4+l]);r[o*4+2]=.6+.8*r[o*4+2]}e.setAttribute("aP",new ss(r,4)),e.instanceCount=t;let a={...at,uRes:te.res,uPx:te.px,uDir:{value:new Vt(1,1)},uT:{value:0},uCol:{value:new Bt(1,1,1)},uAl:{value:.85}};super(e,new Ce({glslVersion:Ie,vertexShader:j0,fragmentShader:"precision highp float;in float vA,vE;out vec4 O;uniform vec3 uCol;uniform float uAl;void main(){O=vec4(uCol,vA*uAl*(1.-vE*vE*.6));}",uniforms:a,transparent:!0,depthWrite:!1,depthTest:!1,side:Ee})),this.u=a,this.frustumCulled=!1,this.matrixAutoUpdate=!1,this.renderOrder=20}};var io=class{constructor(t,e){this.el=t,this.ground=e,this.cam=new Ge(36,1,1,5e3),this.t={x:20,z:-60,d:1500,h:0,p:62},this.c={...this.t},this.fly=null,this.ptr=new Map,this.v={x:0,z:0},this.moved=0,this.key=new Set,this.enabled=!0,this.bind()}lim(t){if(t.x=Math.max(-620,Math.min(640,t.x)),t.z=Math.max(-700,Math.min(600,t.z)),t.d=Math.max(2.2,Math.min(28e3,t.d)),t.d>2300){let n=Math.max(0,1-(t.d-2300)/3500);t.x*=n,t.z*=n}let e=t.d>900?34:t.d>300?20:9;t.p=Math.max(e,Math.min(89.5,t.p))}apply(){let t=this.c,e=t.h*Math.PI/180,n=t.p*Math.PI/180,s=this.ground(t.x,t.z);this.gy=this.gy===void 0?s:this.gy+(s-this.gy)*.25;let r=this.cam,a=Math.cos(n);r.position.set(t.x-Math.sin(e)*a*t.d,this.gy+Math.sin(n)*t.d,t.z+Math.cos(e)*a*t.d);let o=this.ground(r.position.x,r.position.z)+Math.max(.12,t.d*.03);if(r.position.y<o&&(r.position.y=o),r.up.set(Math.sin(e),1e-4,-Math.cos(e)),t.p<88&&r.up.set(0,1,0),r.lookAt(t.x,this.gy,t.z),r.near=Math.max(.04,t.d*.02),r.far=t.d*4+(t.d>700?9e3:4200),this.vw){let l=this.off||(this.off=[0,0]);Math.abs(l[0])+Math.abs(l[1])>.5?r.setViewOffset(this.vw,this.vh,l[0],l[1],this.vw,this.vh):r.view&&r.clearViewOffset()}r.updateProjectionMatrix(),r.updateMatrixWorld(),this.settle=Math.abs(s-this.gy)>.002*t.d*.1}ray(t,e){let n=this.el.getBoundingClientRect();return new H((t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2,.5).unproject(this.cam).sub(this.cam.position).normalize()}hit(t,e){let n=this.ray(t,e),s=this.cam.position;if(n.y>-.004)return null;let r=0,a=(s.y+.2)/-n.y,o=0,l=160,c=Math.min(a,Math.max(0,(s.y-9*(this.exk||1))/-n.y));for(let h=0;h<=l;h++){r=c+(a-c)*h/l;let u=s.y+n.y*r,f=this.ground(s.x+n.x*r,s.z+n.z*r);if(u<=f){let d=o,g=r;for(let x=0;x<14;x++){let m=(d+g)/2;s.y+n.y*m<=this.ground(s.x+n.x*m,s.z+n.z*m)?g=m:d=m}r=g;break}o=r}return{x:s.x+n.x*r,z:s.z+n.z*r}}plane(t,e){let n=this.ray(t,e),s=this.cam.position,r=Math.min(-.03,n.y),a=(s.y-this.gy)/-r;return{x:s.x+n.x*a,z:s.z+n.z*a}}bind(){let t=this.el,e=r=>{this.enabled&&(t.setPointerCapture(r.pointerId),this.ptr.set(r.pointerId,{x:r.clientX,y:r.clientY,b:r.button}),this.ptr.size===1&&(this.moved=0,this.t0=performance.now()),this.stop(),this.g0=null,this.v={x:0,z:0})},n=r=>{let a=this.ptr.get(r.pointerId);if(!a){this.onhover&&this.onhover(r);return}let o=r.clientX-a.x,l=r.clientY-a.y;this.moved+=Math.abs(o)+Math.abs(l);let c=[...this.ptr.values()];if(c.length===1){if(a.b===2||a.b===1||r.ctrlKey||r.shiftKey)this.t.h+=o*.28,this.t.p+=l*.22,this.lim(this.t),this.c.h=this.t.h,this.c.p=this.t.p;else if(this.moved>4&&this.c.d>4300&&this.globe){let h=this.c.d/this.el.clientHeight*.0058;this.globe.spin(o*h,l*h),a.x=r.clientX,a.y=r.clientY,this.dirty=!0;return}else if(this.moved>4){let h=this.plane(a.x,a.y),u=this.plane(r.clientX,r.clientY),f=h.x-u.x,d=h.z-u.z,g=Math.hypot(f,d),x=this.c.d*.35;g>x&&(f*=x/g,d*=x/g),this.t.x+=f,this.t.z+=d,this.lim(this.t),this.c.x=this.t.x,this.c.z=this.t.z;let m=performance.now(),p=Math.max(8,m-(this.tm||m));this.tm=m,this.v={x:f/p*.6+this.v.x*.4,z:d/p*.6+this.v.z*.4}}a.x=r.clientX,a.y=r.clientY}else if(c.length===2){let h=c[0]===a?c[1]:c[0],u=[a.x-h.x,a.y-h.y],f=[r.clientX-h.x,r.clientY-h.y],d=Math.hypot(...f),g=Math.hypot(...u);if(g>10){let x={x:(r.clientX+h.x)/2,y:(r.clientY+h.y)/2};this.zoomAt(x.x,x.y,g/d,!0);let m=(Math.atan2(f[1],f[0])-Math.atan2(u[1],u[0]))*180/Math.PI;m>180&&(m-=360),m<-180&&(m+=360),this.t.h-=m,this.t.p+=l*.09,this.lim(this.t),Object.assign(this.c,this.t)}a.x=r.clientX,a.y=r.clientY}this.dirty=!0},s=r=>{let a=this.ptr.get(r.pointerId);a&&(this.ptr.delete(r.pointerId),this.ptr.size||(this.moved<8&&performance.now()-this.t0<600&&a.b!==2&&this.onclick&&this.onclick(r),performance.now()-(this.tm||0)>60&&(this.v={x:0,z:0})),this.dirty=!0)};t.addEventListener("pointerdown",e),t.addEventListener("pointermove",n),t.addEventListener("pointerup",s),t.addEventListener("pointercancel",r=>{this.ptr.delete(r.pointerId)}),t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("wheel",r=>{if(r.preventDefault(),!this.enabled)return;this.stop();let a=Math.exp(Math.max(-120,Math.min(120,r.deltaY*(r.deltaMode?30:1)))*.0016);this.zoomAt(r.clientX,r.clientY,a)},{passive:!1}),t.addEventListener("dblclick",r=>{let a=this.hit(r.clientX,r.clientY);a&&this.go({x:a.x,z:a.z,d:this.t.d*.45},900)}),addEventListener("keydown",r=>{/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)||document.querySelector("dialog[open]")||/^(Arrow|[+=\-qeQE]$|PageUp|PageDown)/.test(r.key)&&(this.key.add(r.key),this.stop(),this.dirty=!0,(document.activeElement===t||document.activeElement===document.body)&&r.preventDefault())}),addEventListener("keyup",r=>this.key.delete(r.key)),addEventListener("blur",()=>this.key.clear())}zoomAt(t,e,n,s){let r=this.plane(t,e),a=this.t,o=a.d;a.d*=n,this.lim(a);let l=a.d/o;a.x=r.x+(a.x-r.x)*l,a.z=r.z+(a.z-r.z)*l,this.lim(a),s&&Object.assign(this.c,a),this.dirty=!0}stop(){this.fly&&(this.fly=null,this.t={...this.c},this.onstop&&this.onstop())}go(t,e=1800){let n={...this.c},s={...this.c,...t};this.lim(s);let r=((s.h-n.h)%360+540)%360-180;s.h=n.h+r;let a=Math.hypot(s.x-n.x,s.z-n.z),o=Math.max(n.d,s.d,Math.min(1500,a*1.15));matchMedia("(prefers-reduced-motion: reduce)").matches&&(e=1),this.fly={a:n,b:s,t:0,ms:e*(.75+Math.min(1,a/500)*.6),peak:o,hop:o>Math.max(n.d,s.d)*1.05},this.v={x:0,z:0},this.dirty=!0}follow(t,e){this.fly={path:t,...e,s:0},this.dirty=!0}tick(t){let e=!1;if(this.offT){let s=this.off||(this.off=[0,0]),r=1-Math.exp(-t*7),a=0;for(let o=0;o<2;o++){let l=this.offT[o]-s[o];s[o]+=Math.abs(l)<.5?l:l*r,a+=Math.abs(l)}a>.5&&(e=!0)}let n=this.fly;if(n&&n.path){n.s+=t/n.sec*(n.paused?0:1);let s=n.path.length-1,r=Math.min(1,n.s)*s,a=x=>{x=Math.max(0,Math.min(s,x));let m=Math.min(s-1,Math.floor(x)),p=x-m,v=n.path[m],y=n.path[m+1];return[v[0]+(y[0]-v[0])*p,v[1]+(y[1]-v[1])*p]},o=a(r),l=Math.max(3,s*.02),c=a(r+l),h=a(r-l*.4),f=((Math.atan2(c[0]-h[0],-(c[1]-h[1]))*180/Math.PI-this.c.h)%360+540)%360-180,d=1-Math.exp(-t*.55),g=1-Math.exp(-t*1.4);this.c.h+=f*d,this.c.x+=(o[0]-this.c.x)*g,this.c.z+=(o[1]-this.c.z)*g,this.c.d+=(n.d-this.c.d)*g*.7,this.c.p+=(n.p-this.c.p)*g*.7,this.t={...this.c},n.onstep&&n.onstep(Math.min(1,n.s),o),e=!0,n.s>=1&&(this.fly=null,n.end&&n.end())}else if(n){n.t+=t*1e3/n.ms;let s=Math.min(1,n.t),r=s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,{a,b:o}=n,l=Math.exp(Math.log(a.d)+(Math.log(o.d)-Math.log(a.d))*r);if(n.hop){let h=Math.sin(Math.PI*r);l=Math.exp(Math.log(l)*(1-h)+Math.log(n.peak)*h)}let c=n.hop||Math.abs(o.d-a.d)<.05*a.d?r:(1-Math.pow(o.d/a.d,r))/(1-o.d/a.d);Object.assign(this.c,{x:a.x+(o.x-a.x)*c,z:a.z+(o.z-a.z)*c,d:l,h:a.h+(o.h-a.h)*r,p:a.p+(o.p-a.p)*r}),e=!0,s>=1&&(this.c={...o},this.fly=null),this.t={...this.c},!this.fly&&this.onarrive&&this.onarrive()}else{let s=this.t,r=this.c;if(this.key.size){let l=r.d*t*.7,c=r.h*Math.PI/180,h=0,u=0;for(let f of this.key)f==="ArrowUp"&&(u+=1),f==="ArrowDown"&&(u-=1),f==="ArrowLeft"&&(h-=1),f==="ArrowRight"&&(h+=1),(f==="+"||f==="=")&&(s.d*=1-t*1.4),f==="-"&&(s.d*=1+t*1.4),/q/i.test(f)&&(s.h-=t*50),/e/i.test(f)&&(s.h+=t*50),f==="PageUp"&&(s.p+=t*35),f==="PageDown"&&(s.p-=t*35);s.x+=(Math.sin(c)*u+Math.cos(c)*h)*l,s.z+=(-Math.cos(c)*u+Math.sin(c)*h)*l,this.lim(s),e=!0}if(!this.ptr.size&&Math.hypot(this.v.x,this.v.z)>r.d*1e-5){let l=t*1e3;s.x+=this.v.x*l,s.z+=this.v.z*l;let c=Math.exp(-t*4.5);this.v.x*=c,this.v.z*=c,this.lim(s),e=!0}let a=1-Math.exp(-t*12),o=0;for(let l of["x","z","d","h","p"]){let c=s[l]-r[l];r[l]+=c*a,o=Math.max(o,Math.abs(c)/(l==="h"||l==="p"?20:r.d))}o>2e-4&&(e=!0)}return this.dirty&&(e=!0,this.dirty=!1),e||this.settle}};var so={water:["italic 400",'"Gowun Batang","Noto Serif KR",serif'],serif:["700",'"Gowun Batang","Noto Serif KR",serif'],sans:["600",'"IBM Plex Sans KR","Noto Sans KR",sans-serif']},ro=class{constructor(t,e){this.cv=t,this.g=t.getContext("2d"),this.ground=e,this.sets=new Map,this.cache=new Map,this.scale=1,this.on=!0,this.v=new H,this.shown=[],this.boxes=[]}set(t,e){e&&e.length?this.sets.set(t,e.map(n=>({a:0,...n}))):this.sets.delete(t),this.dirty=!0,e&&e.length&&this.fonts(e)}fonts(t){let e={};for(let s of t)e[s.f||"sans"]=(e[s.f||"sans"]||"")+s.t+(s.sub||"");let n=JSON.stringify(e);this.seen=this.seen||new Set,!(this.seen.has(n)||!document.fonts)&&(this.seen.add(n),Promise.all(Object.keys(e).map(s=>document.fonts.load(`${so[s][0]} 20px ${so[s][1].split(",")[0]}`,[...new Set(e[s]+"0123456789,.m\u2103")].join("")).catch(()=>{}))).then(()=>{this.cache.clear(),this.onfont&&this.onfont()}))}clear(){this.sets.clear(),this.arcs=null,this.dirty=!0}sprite(t){let e=this.theme||"paper",n=e!=="paper";t.badge||(t={...t,c:t.f==="water"?n?"#d3ebf6":"#1f5f86":n?t.cd||"#fffdf4":t.c||"#23282b",halo:n?e==="night"?"rgba(6,10,20,.88)":"rgba(14,26,28,.78)":t.halo,sc:n?"#ffe9b0":t.sc});let s=(t.size||16)*this.scale,r=[t.t,t.sub||"",t.f,s,t.c,t.halo,t.mark,t.mc,t.badge,this.pr].join("|"),a=this.cache.get(r);if(a)return a;let o=this.pr,l=this.g,[c,h]=so[t.f||"sans"],u=`${c} ${s}px ${h}`,f=`500 ${s*.8}px ${so.sans[1]}`;l.font=u;let d=t.space?t.space*s:0,g=[...t.t].reduce((w,E)=>w+l.measureText(E).width+d,0)-d;d||(g=l.measureText(t.t).width);let x=0;t.sub&&(l.font=f,x=l.measureText(t.sub).width);let m=t.mark?8:0,p=5,v=Math.max(g,x)+p*2+(t.badge?s*.7:0),y=s*1.32+(t.sub?s*1.02:0)+p*2;a=document.createElement("canvas"),a.width=Math.ceil(v*o),a.height=Math.ceil(y*o);let _=a.getContext("2d");_.scale(o,o),_.textBaseline="middle",_.lineJoin="round",t.badge&&(_.fillStyle=t.badge,_.beginPath(),_.roundRect(1,1,v-2,y-2,4),_.fill(),_.strokeStyle="rgba(255,255,255,.55)",_.lineWidth=1,_.stroke());let T=(w,E,R,b,M,C)=>{_.font=b;let L=(O,V)=>{!t.badge&&t.halo!=="none"&&(_.strokeStyle=t.halo||"rgba(255,253,245,.92)",_.lineWidth=s*.24,_.strokeText(O,V,R))},N=O=>{if(C){let V=E;for(let k of w)O(k,V),V+=_.measureText(k).width+C}else O(w,E)};N(L),_.fillStyle=M,N((O,V)=>_.fillText(O,V,R))};return T(t.t,(v-g)/2,p+s*.68,u,t.c||"#23282b",d),t.sub&&T(t.sub,(v-x)/2,p+s*1.78,f,t.sc||t.c||"#23282b",0),a.w=v,a.h=y,this.cache.size>900&&this.cache.clear(),this.cache.set(r,a),a}draw(t,e,n,s,r,a){let o=this.g;if((this.cv.width!==Math.round(e*s)||this.cv.height!==Math.round(n*s))&&(this.cv.width=Math.round(e*s),this.cv.height=Math.round(n*s)),this.pr!==s&&(this.pr=s,this.cache.clear()),o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,this.cv.width,this.cv.height),this.shown=[],!this.on)return!1;o.setTransform(s,0,0,s,0,0);let l=this.v,c=at.uEx.value*.001,h=at.uSea.value,u=[],f=r;r/=this.wide||1;let d=at.uMapA.value>.5;for(let m of this.sets.values())for(let p of m){if(p.g){this.globe.pos(p.g[0],p.g[1],20,l);let T=t.position,w=l.x,E=l.y+6371,R=l.z;if((T.x-l.x)*w+(T.y-l.y)*E+(T.z-l.z)*R<6371*Math.max(300,f*.1)||f<(p.min||0)){p.a=0;continue}if(p.dd=l.distanceTo(T),l.project(t),Math.abs(l.x)>1.1||Math.abs(l.y)>1.1){p.a=0;continue}p.sx=(l.x*.5+.5)*e,p.sy=(.5-l.y*.5)*n,p.want=!0,u.push(p);continue}if(!d){p.a=0;continue}let v=p.x/100,y=-p.y/100;if((r>(p.max||1e9)||r<(p.min||0))&&p.a<=0){p.vis=!1;continue}(p.gy===void 0||p.gf!==this.epoch)&&(p.gy=Math.max(this.ground(v,y),h),p.gf=this.epoch),l.set(v,p.gy*c+(p.lift||0),y);let _=l.distanceTo(t.position);if(l.applyMatrix4(t.matrixWorldInverse),l.z>-.01){p.a=0;continue}if(l.applyMatrix4(t.projectionMatrix),Math.abs(l.x)>1.12||Math.abs(l.y)>1.12){p.a=0;continue}p.sx=(l.x*.5+.5)*e,p.sy=(.5-l.y*.5)*n,p.dd=_,p.want=!(r>(p.max||1e9)||r<(p.min||0))&&_<Math.max(r*3.2,60)*(p.far||1),u.push(p)}u.sort((m,p)=>(m.r??5)-(p.r??5)||(p.w||0)-(m.w||0)||m.dd-p.dd);let g=(this.block||[]).slice(),x=!1;if(r=f,this.arcs)for(let m of this.arcs)this.arc(o,t,m,e,n);for(let m of u){let p=this.sprite(m),v=m.mark?(m.ms||4.5)*Math.min(1.35,this.scale):0,y=m.sx-p.w/2,_=m.dy?m.sy+(m.prop?m.prop.r*.3:10):m.mark?m.sy-v-p.h+2:m.sy-p.h/2,T=m.want;if(T&&!m.force){for(let E of g)if(y<E[2]&&y+p.w>E[0]&&_<E[3]&&_+p.h>E[1]){T=!1;break}}T&&g.push([y+3,_+3,y+p.w-3,m.mark?m.sy+v:_+p.h-3]);let w=T?1:0;if(m.a!==w&&(m.a+=Math.sign(w-m.a)*Math.min(Math.abs(w-m.a),a*5),x=!0),!(m.a<=0)){if(o.globalAlpha=m.a*(m.op||1)*Math.min(1,Math.max(.35,1.5-m.dd/Math.max(r*3.2,60))),m.mark){o.lineWidth=2,o.strokeStyle="rgba(255,253,245,.95)",o.fillStyle=m.mc||"#23282b",o.beginPath();let E=m.sx,R=m.sy;if(m.mark==="peak")o.moveTo(E,R-v*1.25),o.lineTo(E+v*1.15,R+v*.8),o.lineTo(E-v*1.15,R+v*.8),o.closePath();else if(m.mark==="sq")o.rect(E-v,R-v,v*2,v*2);else if(m.mark==="x")o.lineWidth=5,o.moveTo(E-v,R-v),o.lineTo(E+v,R+v),o.moveTo(E+v,R-v),o.lineTo(E-v,R+v),o.stroke(),o.lineWidth=2.6,o.strokeStyle=m.mc;else if(m.mark==="star"){for(let b=0;b<10;b++){let M=b&1?v*.62:v*1.45,C=-Math.PI/2+b*Math.PI/5;o.lineTo(E+Math.cos(C)*M,R+Math.sin(C)*M)}o.closePath()}else o.arc(E,R,v,0,7);o.stroke(),m.mark!=="x"&&o.fill()}o.drawImage(p,y,_,p.w,p.h),m.a>.5&&this.shown.push([y,_,y+p.w,m.mark?m.sy+v+4:_+p.h,m])}}return o.globalAlpha=1,x||!!(this.arcs&&this.arcs.some(m=>(m.t||0)<1))}arc(t,e,n,s,r){let a=this.globe,o=Math.PI/180,l=m=>[Math.cos(m[1]*o)*Math.cos(m[0]*o),Math.cos(m[1]*o)*Math.sin(m[0]*o),Math.sin(m[1]*o)],c=l(n.a),h=l(n.b),u=Math.acos(Math.max(-1,Math.min(1,c[0]*h[0]+c[1]*h[1]+c[2]*h[2]))),f=Math.sin(u)||1,d=this.v,g=e.position;n.t0=n.t0||performance.now(),n.t=Math.min(1,(performance.now()-n.t0)/1300);let x=[];for(let m=0;m<=72*n.t;m++){let p=m/72,v=Math.sin((1-p)*u)/f,y=Math.sin(p*u)/f,_=c.map((E,R)=>E*v+h[R]*y);a.pos(Math.atan2(_[1],_[0])/o,Math.asin(_[2])/o,40+u*900*p*(1-p)*1.6,d);let T=d.length?[d.x,d.y+6371,d.z]:0,w=(g.x-d.x)*T[0]+(g.y-d.y)*T[1]+(g.z-d.z)*T[2]>0;d.project(e),x.push([(d.x*.5+.5)*s,(.5-d.y*.5)*r,w])}t.lineCap="round";for(let[m,p]of[[7,"rgba(10,20,30,.45)"],[3.6,n.c||"#ffd23f"]])t.lineWidth=m,t.strokeStyle=p,t.beginPath(),x.forEach((v,y)=>v[2]&&(y&&x[y-1][2]?t.lineTo(v[0],v[1]):t.moveTo(v[0],v[1]))),t.stroke()}at(t,e){for(let n=this.shown.length-1;n>=0;n--){let s=this.shown[n];if(s[4].click!==void 0&&t>=s[0]-3&&t<=s[2]+3&&e>=s[1]-3&&e<=s[3]+3)return s[4]}return null}};var oo=6371,xs=[38,127.5],ao=Math.PI/180,ce={uE:{value:new Ft},uMapA:at.uMapA,uSpace:{value:0},uCloud:{value:0},uGrat:{value:0},uPaper:{value:0},uPL:{value:new Bt("#e9e2cf")},uPS:{value:new Bt("#cfe0e6")},uNightG:{value:0},uGC:{value:null},uGA:{value:null},uRC:{value:null},uRA:{value:null},uRon:{value:0}},Q0=`in vec3 position;uniform mat4 projectionMatrix,viewMatrix;out vec3 n;out vec3 w;void main(){n=position;w=position*${oo}.+vec3(0.,-${oo}.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,tg=`precision highp float;in vec3 n;in vec3 w;out vec4 O;uniform mat3 uE;uniform float uMapA,uSpace,uCloud,uGrat,uPaper,uNightG,uRon,uTime,uHaze;uniform vec3 uPL,uPS,uFogC,uFogC2,uSun,uCam;uniform vec4 uFog;uniform sampler2D uGC,uGA,uRC,uRA,uNoise;
const float PI=3.14159265;
vec3 lin(vec3 c){return c*c*(c*.305+.682)+c*.0125;}
vec3 tone(vec3 c){c*=1.22;c=c*(1.+c*.28)/(1.+c*.52);c=pow(max(c,0.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12);return clamp(c+(c-.5)*.10*(1.-abs(c-.5)*2.)*2.,0.,1.);}
float gl(float v,float s,float wd){float g=abs(fract(v/s-.5)-.5)*s,f=max(fwidth(v),1e-5);f=min(f,1.);return 1.-smoothstep(wd*.5,wd*.5+1.,g/f);}
void main(){
  vec2 ed=abs(w.xz-vec2(0.,-64.))/768.;float hole=max(ed.x,ed.y);if(uMapA>.99&&w.y>-400.&&hole<.70)discard;
  vec3 N=normalize(n),e=uE*N;float la=asin(clamp(e.z,-1.,1.))/PI*180.,lo=atan(e.y,e.x)/PI*180.;
  vec2 uv=vec2(lo/360.+.5,.5-la/180.);vec2 dx=dFdx(uv),dy=dFdy(uv);dx.x-=round(dx.x);dy.x-=round(dy.x);
  vec3 c=textureGrad(uGC,uv,dx,dy).rgb,a=textureGrad(uGA,uv,dx,dy).rgb;float cl=a.r,wt=a.g,sh=1.;
  vec2 ru=vec2((lo-94.)/64.,(60.-la)/48.);vec2 re=abs(ru-.5);float rk=(1.-smoothstep(.40,.495,max(re.x,re.y)))*uRon;
  if(rk>0.){vec2 rx=dx*vec2(360./64.,180./48.),ry=dy*vec2(360./64.,180./48.);vec3 q=textureGrad(uRC,ru,rx,ry).rgb,b=textureGrad(uRA,ru,rx,ry).rgb;c=mix(c,q,rk);wt=mix(wt,b.r,rk);sh=mix(1.,b.g*2.,rk);}
  vec3 L=lin(c);vec3 Vw=normalize(uCam-w);float nv=max(0.,dot(N,Vw));
  float day=dot(N,uSun);float lit=mix(1.,smoothstep(-.12,.45,day)*(.75+.45*max(day,0.)),uSpace*(1.-uNightG));L*=mix(1.,1.12,uSpace)*lit;
  vec3 H=normalize(Vw+uSun);L+=vec3(1.,.93,.8)*pow(max(0.,dot(N,H)),160.)*.16*wt*(1.-uPaper);
  float cd=smoothstep(.10,.85,cl)*uCloud;L=mix(L,vec3(.86,.90,.95)*(.25+.85*lit),cd*(1.-uPaper)*.92);
  vec3 ng=vec3(.006,.010,.022)+lin(c)*vec3(.05,.07,.12)*(1.-wt)+pow(a.b*1.6,1.6)*vec3(1.3,.85,.42);L=mix(L,ng,uNightG);
  vec3 P=mix(lin(uPL)*mix(.72,1.12,clamp(sh*.62,0.,1.)),lin(uPS),wt);L=mix(L,P,uPaper);
  float cw=max(.18,cos(la*PI/180.));float gr=max(gl(la,10.,1.),gl(lo,10.,1.)*step(abs(la),80.5));L=mix(L,mix(vec3(1.),vec3(.25,.3,.32),uPaper),gr*uGrat*.30);
  float eq=1.-smoothstep(1.,2.2,abs(la)/max(fwidth(la),1e-4));float pm=(1.-smoothstep(1.,2.2,abs(lo)/max(min(fwidth(lo),1.),1e-4)));L=mix(L,vec3(1.,.30,.12),max(eq,pm)*uGrat*.9);
  float dist=length(uCam-w);float hz=1.-exp(-pow(dist/uFog.x,1.6));L=mix(L,mix(lin(uFogC),lin(uFogC2),clamp(Vw.y*1.3,0.,1.)),hz*uFog.z);
  float rim=pow(1.-nv,3.2);L=mix(L,mix(vec3(.16,.42,.86),vec3(.5,.62,.75),uPaper)*(.25+.9*lit)*mix(1.,.25,uNightG),clamp(rim*1.1,0.,.85)*uSpace);
  O=vec4(tone(L),1.);}`,lo=class{constructor(){let t=new qs(1,160,110);t.deleteAttribute("uv"),t.deleteAttribute("normal"),this.mesh=new ie(t,new Ce({glslVersion:Ie,vertexShader:Q0,fragmentShader:tg,uniforms:{...at,...ce,uHaze:{value:1}}})),this.mesh.frustumCulled=!1,this.scene=new We,this.scene.add(this.mesh),this.c=[...xs],this.t=[...xs],this.v=[0,0],this.basis();let e=new Qe(new Uint8Array([28,52,58,255]),1,1);e.needsUpdate=!0;for(let n of["uGC","uGA","uRC","uRA"])ce[n].value=e}basis(){let[t,e]=this.c,n=t*ao,s=e*ao,r=Math.sin,a=Math.cos,o=[-r(s),a(s),0],l=[a(n)*a(s),a(n)*r(s),r(n)],c=[-r(n)*a(s),-r(n)*r(s),a(n)];ce.uE.value.set(o[0],l[0],-c[0],o[1],l[1],-c[1],o[2],l[2],-c[2]),this.B=[o,l,c]}pos(t,e,n=0,s=new H){let r=e*ao,a=t*ao,o=[Math.cos(r)*Math.cos(a),Math.cos(r)*Math.sin(a),Math.sin(r)],[l,c,h]=this.B,u=f=>f[0]*o[0]+f[1]*o[1]+f[2]*o[2];return s.set(u(l),u(c),-u(h)),s.multiplyScalar(oo+n),s.y-=oo,s}async load(t,e){let n=async(c,h)=>{let u=await(await fetch("data/"+c+".webp")).blob();return createImageBitmap(u,h?{resizeWidth:h,resizeHeight:h*(c[0]==="r"?.75:.5),resizeQuality:"high"}:{})},s=(c,h)=>{let u=new Re(c);return u.flipY=!1,u.colorSpace=ln,u.generateMipmaps=!0,u.minFilter=Oe,u.anisotropy=t==="low"?2:8,h&&(u.wrapS=ri),u.needsUpdate=!0,u},r=t==="low",a=t==="mid"?3072:0,[o,l]=await Promise.all([n("gl_c",r?2048:a),n("gl_a")]);ce.uGC.value=s(o,1),ce.uGA.value=s(l,1),e(),this.region=Promise.all([n("rg_c",r?2048:a),n("rg_a",r?1024:0)]).then(([c,h])=>{ce.uRC.value=s(c),ce.uRA.value=s(h),this.fade=1,e()}).catch(()=>{})}get home(){return Math.hypot(this.c[0]-xs[0],this.c[1]-xs[1])<.02}spin(t,e){this.t[1]-=t,this.t[0]=Math.max(-80,Math.min(80,this.t[0]+e)),this.free=1}face(t,e){this.t=[t,e],this.free=1}tick(t,e){let n=!1;this.fade&&(ce.uRon.value=Math.min(1,ce.uRon.value+t*1.5),ce.uRon.value>=1&&(this.fade=0),n=!0),e<4200&&(this.free=0),this.free||(this.t=[...xs]);let s=((this.t[1]-this.c[1])%360+540)%360-180,r=this.t[0]-this.c[0];if(Math.abs(s)+Math.abs(r)>1e-4){let o=1-Math.exp(-t*(this.free?7:e<4200?5:2.4));this.c[1]+=s*o,this.c[0]+=r*o,Math.abs(s)+Math.abs(r)<.02&&(this.c=[this.t[0],this.c[1]+s]),!this.free&&this.home&&(this.c=[...xs]),this.basis(),n=!0}let a=(o,l)=>{let c=Math.max(0,Math.min(1,(e-o)/(l-o)));return c*c*(3-2*c)};return ce.uSpace.value=a(1700,5200),ce.uCloud.value=a(2700,6500)*(this.clouds??1),ce.uMapA.value=this.home?1-a(4200,6200):0,n}};var eg=i=>{let t=parseInt(i.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},co=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.M=[new le],this.v=new H}push(t=0,e=0,n=0,s=0,r=1,a=0,o=0){let l=new le().compose(new H(t,e,n),new Sn().setFromEuler(new pn(o,s,a,"YXZ")),new H(r,r,r));return this.M.push(this.top.clone().multiply(l)),this}pop(){return this.M.pop(),this}get top(){return this.M[this.M.length-1]}at(t,e,n,s,r,a=1){return this.push(t,e,n,s,a),r(this),this.pop()}tri(t,e,n,s,r=0,a,o){let l=this.top,c=[t,e,n].map(d=>new H(...d).applyMatrix4(l)),h=c[1].clone().sub(c[0]).cross(c[2].clone().sub(c[0]));if(h.lengthSq()<1e-14)return;h.normalize();let u=typeof s=="string"?eg(s):s,f=o?new Ft().setFromMatrix4(l):0;for(let d=0;d<3;d++){if(this.p.push(c[d].x,c[d].y,c[d].z),o){let x=new H(...o[d]).applyMatrix3(f).normalize();this.n.push(x.x,x.y,x.z)}else this.n.push(h.x,h.y,h.z);this.c.push(...u);let g=a?a[d]:[0,0];this.m.push(r,g[0],g[1])}}quad(t,e,n,s,r,a=0,o,l){this.tri(t,e,n,r,a,o&&[o[0],o[1],o[2]],l&&[l[0],l[1],l[2]]),this.tri(t,n,s,r,a,o&&[o[0],o[2],o[3]],l&&[l[0],l[2],l[3]])}box(t,e,n,s,r,a,o,l=0,c=1,h=c){let u=t/2,f=n/2,d=u*c,g=f*h,x=[[s-u,r,a-f],[s+u,r,a-f],[s+u,r,a+f],[s-u,r,a+f],[s-d,r+e,a-g],[s+d,r+e,a-g],[s+d,r+e,a+g],[s-d,r+e,a+g]],m=(p,v,y,_,T,w)=>this.quad(x[p],x[v],x[y],x[_],o,l,[[0,0],[T,0],[T,w],[0,w]]);return m(3,2,6,7,t,e),m(1,0,4,5,t,e),m(2,1,5,6,n,e),m(0,3,7,4,n,e),m(7,6,5,4,t,n),this}turn(t,e,n,s,r,a,o=0,l=!0,c=0){for(let h=0;h<t.length-1;h++){let[u,f]=t[h],[d,g]=t[h+1],x=Math.hypot(d-u,g-f)||1,m=(u-d)/x,p=(g-f)/x;for(let v=0;v<e;v++){let y=v/e*Math.PI*2+c,_=(v+1)/e*Math.PI*2+c,T=Math.cos(y),w=Math.sin(y),E=Math.cos(_),R=Math.sin(_),b=Array.isArray(a)&&typeof a[0]=="string"?a[h%a.length]:a;this.quad([n+E*u,s+f,r+R*u],[n+T*u,s+f,r+w*u],[n+T*d,s+g,r+w*d],[n+E*d,s+g,r+R*d],b,o,[[_*u,f],[y*u,f],[y*d,g],[_*d,g]],l&&[[E*p,m,R*p],[T*p,m,w*p],[T*p,m,w*p],[E*p,m,R*p]])}}return this}cyl(t,e,n,s,r,a,o,l=0,c=12,h=!0){return this.turn(h?[[0,0],[t,0],[e,n],[0,n]]:[[t,0],[e,n]],c,s,r,a,o,l,!0),this}sweep(t,e,n,s,r=0){for(let a=0;a<t.length-1;a++){let o=t[a],l=t[a+1],c=l[0]-o[0],h=l[2]-o[2],u=Math.hypot(c,h)||1e-6,f=-h/u*e/2,d=c/u*e/2,g=(x,m,p)=>[x[0]+f*m,x[1]+p,x[2]+d*m];this.quad(g(o,1,0),g(l,1,0),g(l,1,n),g(o,1,n),s,r),this.quad(g(l,-1,0),g(o,-1,0),g(o,-1,n),g(l,-1,n),s,r),this.quad(g(o,1,n),g(l,1,n),g(l,-1,n),g(o,-1,n),s,r),a||this.quad(g(o,-1,0),g(o,1,0),g(o,1,n),g(o,-1,n),s,r),a===t.length-2&&this.quad(g(l,1,0),g(l,-1,0),g(l,-1,n),g(l,1,n),s,r)}return this}slab(t,e,n,s,r=0,a){let o=t.length;for(let c=0;c<o;c++){let h=t[c],u=t[(c+1)%o],f=Math.hypot(u[0]-h[0],u[1]-h[1]);this.quad([h[0],n,h[1]],[u[0],n,u[1]],[u[0],n+e,u[1]],[h[0],n+e,h[1]],s,r,[[0,0],[f,0],[f,e],[0,e]])}let l=Gn.triangulateShape(t.map(c=>new Vt(c[0],c[1])),[]);for(let c of l){let h=c.map(f=>[t[f][0],n+e,t[f][1]]),u=(h[1][0]-h[0][0])*(h[2][2]-h[0][2])-(h[1][2]-h[0][2])*(h[2][0]-h[0][0]);this.tri(h[0],u>0?h[2]:h[1],u>0?h[1]:h[2],a||s,r,h.map(f=>[f[0],f[2]]))}return this}roof(t,e,n,s,{tg:r=.45,cut:a=1,lift:o=.16,col:l="#4a4f55",ridge:c="#d8d5cb",under:h="#5f8a74",ov:u=0,thatch:f=!1,ends:d=!0}={}){let g=n*o*2.2,x=M=>r>=1?t-e*.98*M:r<=0?t:t-e*Math.min(M,r),m=(M,C)=>s+n*Math.pow(M,1.32)+g*Math.pow(Math.abs(C),3.2)*Math.pow(1-M,2.2),p=(M,C)=>1+.045*Math.pow(Math.abs(M),4)*(1-C),v=14,y=7,_=f?5:1,T=(M,C,L)=>[C*x(L)*(r<=0?1:p(C,L)),m(L,C),M*e*(1-L)*(1+.03*Math.pow(Math.abs(C),4)*(1-L))],w=(M,C,L)=>[M*x(L)*p(1,L),m(L,C),C*e*(1-L)*(1+.03*(1-L))],E=0,R=(M,C,L,N)=>{for(let O=0;O<v;O++)for(let V=0;V<y;V++){let k=-1+2*O/v,Y=-1+2*(O+1)/v,F=L*V/y,K=L*(V+1)/y,ot=[M(k,F),M(Y,F),M(Y,K),M(k,K)],mt=[[k*N,F],[Y*N,F],[Y*N,K],[k*N,K]];C&&(ot.reverse(),mt.reverse()),this.quad(...ot,l,_,mt)}};R((M,C)=>T(1,M,C),!1,a,t),R((M,C)=>T(-1,M,C),!0,a,t);let b=Math.min(a,Math.max(0,r));if(b>0&&(R((M,C)=>w(1,M,C),!0,b,e),R((M,C)=>w(-1,M,C),!1,b,e)),r<1&&a===1)for(let M of[1,-1]){let C=M*(x(r)-.02*t);for(let L=0;L<6;L++){let N=Math.max(0,r)+(1-Math.max(0,r))*L/6,O=Math.max(0,r)+(1-Math.max(0,r))*(L+1)/6,V=e*(1-N),k=e*(1-O),Y=m(N,0),F=m(O,0),K=[[C,Y,V],[C,Y,-V],[C,F,-k],[C,F,k]];M<0&&K.reverse(),this.quad(...K,"#8d4a3a",0)}}for(let M=0;M<v;M++){let C=-1+2*M/v,L=-1+2*(M+1)/v;for(let N of[1,-1]){let O=T(N,C,0),V=T(N,L,0),k=.74,Y=[V[0]*k,s-.02*n,V[2]*k],F=[O[0]*k,s-.02*n,O[2]*k],K=.05*n,ot=[[O[0],O[1]-K,O[2]],[F[0],F[1]-K,F[2]],[Y[0],Y[1]-K,Y[2]],[V[0],V[1]-K,V[2]]];N<0&&ot.reverse(),this.quad(...ot,h,0);let mt=[[O[0],O[1]-K,O[2]],[V[0],V[1]-K,V[2]],V,O];if(N<0&&mt.reverse(),this.quad(...mt,f?"#a98a4e":"#3c4146",0),r>0){let et=w(N,C,0),Nt=w(N,L,0),jt=[Nt[0]*k,s-.02*n-K,Nt[2]*k],Wt=[et[0]*k,s-.02*n-K,et[2]*k],J=[[et[0],et[1]-K,et[2]],[Nt[0],Nt[1]-K,Nt[2]],jt,Wt];N<0&&J.reverse(),this.quad(...J,h,0);let j=[[Nt[0],Nt[1]-K,Nt[2]],[et[0],et[1]-K,et[2]],et,Nt];N<0&&j.reverse(),this.quad(...j,f?"#a98a4e":"#3c4146",0)}}}if(!f){let M=n*.085,C=n*.1,L=(O,V=8)=>{let k=[];for(let Y=0;Y<=V;Y++)k.push(O(Y/V));this.sweep(k,M,C,c,0)},N=x(1);a===1&&L(O=>{let V=-1+2*O;return[V*N*1,m(1,0)+n*.06*V*V,0]},8);for(let O of[1,-1])for(let V of[1,-1]){let k=Math.max(0,Math.min(1,r));k>0&&L(Y=>{let F=T(V,O,k*Math.min(1,a/k)*Y);return[F[0],F[1],F[2]]},7),k<1&&a===1&&L(Y=>{let F=k+(1-k)*Y,K=T(V,O,F);return[K[0]*.985,K[1],K[2]]},5)}if(d&&a===1)for(let O of[1,-1])this.box(M*1.3,n*.24,M*1.2,O*N*.97,m(1,0)+n*.05,0,c,0,.6)}return this}hall(t,e,n,s,r,{post:a="#9c3b2c",wall:o="#3f7a66",open:l=!1,band:c=!0,sill:h=.32,doors:u=!0}={}){let f=t*n,d=e*n,g=n*.075;for(let x=0;x<=t;x++)for(let m=0;m<=e;m++)x&&x<t&&m&&m<e||this.turn([[g,0],[g*1.08,s*.35],[g*.86,s]],8,-f/2+x*n,r,-d/2+m*n,a);if(!l){let x=g*.5;for(let m of[1,-1])this.at(0,r,m*(d/2-x),m>0?0:Math.PI,p=>{for(let v=0;v<t;v++)p.box(n-g*2,s*.92,x,-f/2+(v+.5)*n,0,0,u?o:"#e9e2d0",u?3:0),p.box(n-g*2,s*h*.5,x*1.4,-f/2+(v+.5)*n,0,0,"#7c3026")}),this.at(m*(f/2-x),r,0,m*Math.PI/2,p=>{for(let v=0;v<e;v++)p.box(n-g*2,s*.92,x,-d/2+(v+.5)*n,0,0,"#e4dac2")})}if(c){this.box(f+g*3,s*.1,d+g*3,0,r+s*.9,0,"#2f6f62"),this.box(f+g*5,s*.07,d+g*5,0,r+s,0,"#b5483a");let x=(m,p,v)=>{let y=Math.round(m/n*2);this.at(0,r+s*1.07,0,v,_=>{for(let T=0;T<=y;T++)_.box(n*.16,s*.13,n*.34,-m/2+T*m/y,0,p,T&1?"#3f8f80":"#c96a48")})};x(f,d/2+g,0),x(f,d/2+g,Math.PI),x(d,f/2+g,Math.PI/2),x(d,f/2+g,-Math.PI/2),this.box(f*.985,s*.16,d*.985,0,r+s*1.05,0,"#2d5a50")}return this}steps(t,e,n,s,r,a,o,l="#c9c2b2"){for(let c=0;c<e;c++)this.box(t,n*(e-c),s,r,a,o+s*(c+.5),l,2);return this}rail(t,e,n="#d8d2c3"){for(let s=0;s<t.length-1;s++){let r=t[s],a=t[s+1],o=Math.hypot(a[0]-r[0],a[2]-r[2]),l=Math.max(1,Math.round(o/(e*2.4)));for(let c=0;c<=l;c++)this.box(e*.24,e*1.15,e*.24,r[0]+(a[0]-r[0])*c/l,r[1],r[2]+(a[2]-r[2])*c/l,n);this.sweep([[r[0],r[1]+e*.68,r[2]],[a[0],a[1]+e*.68,a[2]]],e*.16,e*.18,n)}return this}tree(t,e,n=1,s="#4d7a3c",r=0){return this.cyl(n*.07,n*.05,n*.5,t,r,e,"#6b4f36",0,5,!1),this.turn([[0,n*.35],[n*.38,n*.55],[n*.42,n*.85],[n*.25,n*1.2],[0,n*1.35]],7,t,r,e,s,4,!0),this}pine(t,e,n=1,s=0){this.cyl(n*.06,n*.04,n*.6,t,s,e,"#8a5a3c",0,5,!1);for(let[r,a]of[[.45,.44],[.75,.36],[1.02,.24]])this.turn([[0,r*n],[a*n,r*n],[0,(r+.38)*n]],7,t,s,e,"#3d6a40",4,!0);return this}geometry(){let t=new Fe;return t.setAttribute("position",new Kt(new Float32Array(this.p),3)),t.setAttribute("normal",new Kt(new Int8Array(this.n.map(e=>Math.round(e*127))),3,!0)),t.setAttribute("aC",new Kt(new Uint8Array(this.c.map(e=>Math.round(e*255))),3,!0)),t.setAttribute("aM",new Kt(new Float32Array(this.m),3)),t}};var Ol="#71884f",ng="#8a6f4e",cn="#cbc4b4",vs="#b9b2a2",ve=(i,t,e=Ol,n=ng)=>{let s=t*.1;return i.turn([[t*.97,-s],[t,-s*.3],[t*.985,0]],48,0,0,0,n,8),i.turn([[t*.985,0],[0,0]],48,0,0,0,e,e===Ol?4:8),i},Xh=(i,t,e,n,s,{y:r=0,seg:a=4,c:o="#c9c3b6",eave:l=1.42,up:c=.06,ph:h=Math.PI/4}={})=>{let u=Math.SQRT2/2*(a===4?1:.9949974589295665);for(let f=0;f<t;f++){let d=e*Math.pow(s,f),g=f?n*.42*Math.pow(.93,f):n,x=d*u,m=x*l,p=g*.1+d*.1;i.turn([[x,0],[x*.985,g]],a,0,r,0,o,2,!1,h),r+=g;for(let v=3;v>0;v--)i.turn([[x*(1+.08*(4-v)),0],[x*(1+.08*(4-v)),p*.16],[0,p*.16]],a,0,r,0,o,2,!1,h),r+=p*.16;i.turn([[x,0],[m*(1+c),p*.18],[m*(1+c),p*.42],[x*s*1.12,p*1.15],[0,p*1.15]],a,0,r,0,o,2,!1,h),r+=p*1.15}return r},Yt={};Yt.geunjeong=i=>{ve(i,34,"#cdbf9f"),i.box(46,2.6,40,0,0,1,cn,2),i.box(38,2.4,32,0,2.6,0,cn,2);let e=(n,s,r,a)=>{let o=n/2,l=s/2;for(let c of[1,-1])i.rail([[-o,r,a+c*l],[-4,r,a+c*l]],1.1),i.rail([[4,r,a+c*l],[o,r,a+c*l]],1.1),i.rail([[c*o,r,a-l],[c*o,r,a+l]],1.1)};e(45,39,2.6,1),e(37,31,5,0),i.steps(7,5,.52,.8,0,0,21),i.steps(6,5,.5,.7,0,2.6,16),i.box(28,.7,22,0,5,0,vs,2),i.hall(5,5,4.7,5.2,5.7,{}),i.at(0,0,0,0,n=>n.roof(17.5,16.5,8.5,12.1,{tg:1,cut:.42,lift:.13})),i.hall(5,4,3.75,2.2,14.7,{}),i.roof(14.2,12.4,8.6,17.5,{tg:.42,lift:.13});for(let[n,s]of[[-27,14],[-28,4],[27,12],[28,0]])i.pine(n,s,5);for(let n=0;n<5;n++)for(let s of[1,-1])i.box(.5,1.2,.5,s*(6+0*n),0,24+n*1.8,vs,2);return 34};var qh=(i,t,e,n,s,r,a)=>{let c=(h,u)=>{let f=[[-t/2,0],[-3.2,0]];for(let m=0;m<=14;m++){let p=Math.PI*(1-m/14);f.push([Math.cos(p)*3.2,3+Math.sin(p)*3.2])}f.push([3.2,0],[t/2,0],[t/2*.955,e],[-t/2*.955,e]);let d=f;for(let m=0;m<16;m++);let g=m=>e,x=[-t/2,...Array.from({length:15},(m,p)=>-3.2+2*3.2*p/14),t/2];for(let m=0;m<x.length-1;m++){let p=x[m],v=x[m+1],y=R=>Math.abs(R)>=3.2?0:3+Math.sqrt(Math.max(0,3.2*3.2-R*R)),_=m===0?0:y(p),T=m===x.length-2?0:y(v),w=R=>R*.955,E=[[p,m===0?0:_,h],[v,m===x.length-2?0:T,h],[w(v),e,h*.96],[w(p),e,h*.96]];u<0&&E.reverse(),i.quad(...E,"#bdb4a0",2,E.map(R=>[R[0],R[1]]))}};c(n/2,1),c(-n/2,-1);for(let h of[1,-1]){let u=h*t/2,f=u*.955,d=[[u,0,n/2],[u,0,-n/2],[f,e,-n/2*.96],[f,e,n/2*.96]];h<0&&d.reverse(),i.quad(...d,"#b5ac98",2,[[0,0],[n,0],[n,e],[0,e]])}i.box(t*.955,.3,n*.96,0,e-.3,0,"#a99f8a",2),i.box(t*.95,1.1,.5,0,e,n/2*.93,"#9b9180",2),i.box(t*.95,1.1,.5,0,e,-n/2*.93,"#9b9180",2);for(let h=0;h<14;h++){let u=Math.PI*h/14,f=Math.PI*(h+1)/14,d=m=>[Math.cos(m)*3.2,3+Math.sin(m)*3.2],g=d(u),x=d(f);i.quad([g[0],g[1],-n/2],[g[0],g[1],n/2],[x[0],x[1],n/2],[x[0],x[1],-n/2],"#6e6557",2)}for(let h of[1,-1]){let u=[[h*3.2,0,n/2],[h*3.2,0,-n/2],[h*3.2,3,-n/2],[h*3.2,3,n/2]];h>0&&u.reverse(),i.quad(...u,"#7a705f",2)}i.box(3.2*2,5.6,.4,0,0,0,"#5a2f22")};Yt.sungnye=i=>{ve(i,25,"#c9bfa6"),qh(i,32,8,14,5,25),i.hall(5,2,4,3.4,8,{open:!0}),i.roof(14.5,8.6,5.6,12.2,{tg:1,cut:.45,lift:.18}),i.hall(5,2,3.3,2.3,14.2,{}),i.roof(12.4,7.4,5.6,17.1,{tg:.98,lift:.18});for(let e of[1,-1])i.box(5,6.5,4,e*18,0,0,"#b8af9b",2,.95),i.box(5,.9,.5,e*18,6.5,1.7,"#9b9180",2);return 25};Yt.hwaseong=i=>{ve(i,27),i.push(0,0,-4),qh(i,30,7,13,5,27),i.hall(5,2,3.8,3,7,{open:!0}),i.roof(13.6,8.2,5.2,10.8,{tg:1,cut:.45,lift:.18}),i.hall(5,2,3.1,2.1,12.7,{}),i.roof(11.6,7,5.2,15.4,{tg:.98,lift:.18}),i.pop();let e=22;for(let n=0;n<e;n++){let s=Math.PI*n/e,r=Math.PI*(n+1)/e,a=(s+r)/2,o=14;Math.abs(a-Math.PI/2)<.17||i.at(Math.cos(a)*o,0,2.5+Math.sin(a)*o,-a+Math.PI/2,l=>{l.box(2.15,4.6,1.7,0,0,0,"#a4553f",2),l.box(1.2,1.1,.6,0,4.6,.5,"#8f4a38",2)})}for(let n of[1,-1]){i.box(9,5.4,3,n*19.5,0,-4,"#b8af9b",2,.96);for(let s=0;s<4;s++)i.box(1.5,1,.5,n*(16+s*2.3),5.4,-2.8,"#9b9180",2)}return 27};Yt.cheomseong=i=>{ve(i,7),i.box(5.9,.4,5.9,0,0,0,vs,2),i.box(5.4,.4,5.4,0,.4,0,cn,2);let e=27,n=r=>2.5-.03*Math.sin(r*3)-1*Math.pow(r,1.35)+(r>.82?.05*(r-.82)*5:0);for(let r=0;r<e;r++){let a=n(r/e),o=n((r+1)/e),l=.8+r*.29;i.turn([[a,.02],[o,.27],[o-.05,.29]],26,0,l,0,r&1?"#c7bda6":"#bdb29a",2,!0)}let s=.8+e*.29;for(let r of[0,.32])for(let a of[1,-1])r?i.box(.32,.3,3.2,a*1.05,s+r,0,cn,2):i.box(3.2,.3,.32,0,s,a*1.05,cn,2);i.box(.95,.95,.25,0,.8+12.1*.29,2.05,"#3a352d",0);for(let r of[1,-1])i.box(.16,1.2,.4,r*.55,.8+11.7*.29,2,cn,2);return 7};Yt.dabo=i=>{ve(i,8,"#cdbf9f");let e="#cfc8b8";i.box(6.4,1.5,6.4,0,0,0,e,8),i.box(6.8,.3,6.8,0,1.5,0,e,8);for(let a=0;a<4;a++)i.at(0,0,0,a*Math.PI/2,o=>{o.steps(1.7,6,.29,.42,0,0,3.3,e);for(let l of[1,-1])o.sweep([[l*1,.3,5.9],[l*1,1.9,3.3]],.22,.25,e)});for(let a of[1,-1])for(let o of[1,-1])i.box(.7,2.3,.7,a*1.9,1.8,o*1.9,e,8),i.box(1.1,.3,1.1,a*1.9,4,o*1.9,e,8);i.box(1,2.3,1,0,1.8,0,e,8),i.box(5.4,.25,5.4,0,4.3,0,e,8,1.06),i.box(5.8,.35,5.8,0,4.55,0,e,8,.92);let n=1.95;i.rail([[-n,4.9,-n],[n,4.9,-n],[n,4.9,n],[-n,4.9,n],[-n,4.9,-n]],.55,e),i.turn([[1.2,0],[1.2,.7]],8,0,4.9,0,e,8,!1);let s=8,r=Array.from({length:9},(a,o)=>{let l=o/8*Math.PI*2+Math.PI/8;return[Math.cos(l)*1.55,5.75,Math.sin(l)*1.55]});i.turn([[1.6,0],[1.75,.15],[0,.15]],8,0,5.6,0,e,8,!1,Math.PI/8),i.rail(r,.4,e),i.turn([[.75,0],[.75,.7]],8,0,5.75,0,e,8,!1),i.turn([[.8,0],[1.5,.18],[1.5,.3],[0,.3]],16,0,6.4,0,e,8);for(let a=0;a<8;a++){let o=a/8*Math.PI*2;i.box(.14,.65,.14,Math.cos(o)*1.05,6.7,Math.sin(o)*1.05,e,8)}return i.turn([[1.4,0],[2.1,.12],[2.1,.3],[.5,.72],[0,.72]],8,0,7.3,0,e,8,!1,Math.PI/8),i.turn([[.35,0],[.5,.25],[.3,.4],[.55,.6],[.3,.8],[.5,1],[.2,1.2],[.3,1.4],[.05,2.2]],10,0,8,0,e,8),8};Yt.seokga=i=>{ve(i,8,"#cdbf9f");let e="#cfc8b8";i.box(4.9,.9,4.9,0,0,0,e,8),i.box(5.2,.22,5.2,0,.9,0,e,8),i.box(3.9,1.2,3.9,0,1.12,0,e,8),i.box(4.3,.25,4.3,0,2.32,0,e,8);for(let s of[1,-1])for(let r of[1,-1])i.box(.3,1.2,.3,s*1.85,1.12,r*1.85,"#ddd6c6",2);let n=Xh(i,3,2.9,2.1,.84,{y:2.57,c:e,eave:1.38});return i.box(.55,.35,.55,0,n,0,e,8),i.turn([[.3,0],[.5,.2],[.25,.35],[.42,.55],[.2,.75],[.36,.95],[.1,1.2],[.05,2.2]],10,0,n+.35,0,e,8),8};Yt.mireuk=i=>{ve(i,11,"#cdbf9f");let e="#cdc4ae";i.box(12.5,.9,12.5,0,0,0,vs,2),i.box(9.6,.4,9.6,0,.9,0,e,2);let n=1.3,s=8.2;for(let r=0;r<6;r++){let a=r?1.05:2.7;i.box(s*.93,a,s*.93,0,n,0,"#b9ae96",2);for(let o=0;o<4;o++)i.at(0,n,0,o*Math.PI/2,l=>{for(let c=0;c<4;c++)l.box(s*.075,a,s*.075,-s*.46+c*s*.3067,0,s*.46,e,2);r||l.box(s*.2,a*.8,.1,0,0,s*.468,"#4a4236",0)});n+=a,i.box(s*1.05,.2,s*1.05,0,n,0,e,2),i.box(s*1.22,.32,s*1.22,0,n+.2,0,e,2,.93),i.box(s*1.13,.35,s*1.13,0,n+.5,0,e,2,.82),n+=.85,s*=.885}return 11};Yt.woljeong=i=>{ve(i,8,"#cdbf9f");let e="#c3c6bf";i.turn([[3.4,0],[3.4,.4],[2.9,.45],[2.9,1.1],[3.2,1.2],[3.2,1.45],[0,1.45]],8,0,0,0,e,8,!1,Math.PI/8);let n=Xh(i,9,3.1,1.5,.955,{y:1.45,seg:8,c:e,eave:1.45,up:.1,ph:Math.PI/8});return i.turn([[.4,0],[.65,.2],[.4,.4],[.55,.6],[.4,.8],[.5,1],[.15,1.2],[.22,1.6],[.03,2.6]],10,0,n,0,"#c9a24a",6),8};Yt.goindol=i=>{ve(i,6);let e="#a39a88";i.push(0,0,0,.35);for(let s of[1,-1])i.push(0,0,s*.95,0,1,0,s*-.07).slab([[-2,-.32],[2.1,-.36],[2.2,.3],[-1.9,.36]].reverse(),2.3,0,e,8).pop();let n=[[-3.4,-1.6],[-2.2,-2.35],[-.4,-2.6],[1.7,-2.4],[3.3,-1.5],[3.6,.2],[2.9,1.8],[1.2,2.5],[-.9,2.45],[-2.8,1.9],[-3.7,.4]].reverse();i.push(0,2.32,0,0,1,.045).slab(n,.75,0,"#aea592",8).slab(n.map(s=>[s[0]*.86,s[1]*.86]),.28,.75,"#b5ac99",8).pop(),i.pop();for(let[s,r,a]of[[3.8,3,.5],[-4,2.6,.4],[-3.6,-3.2,.55]])i.turn([[a,0],[a*.8,a*.5],[0,a*.7]],6,s,0,r,e,8,!1);return 6};Yt.gwanghan=i=>{ve(i,30);let e=[];for(let s=0;s<36;s++){let r=-s/36*Math.PI*2;e.push([Math.cos(r)*(21+2*Math.sin(r*3)),13+Math.sin(r)*(10+1.2*Math.cos(r*2))])}i.slab(e,.25,-.05,"#5d8f92",6,"#5f9aa3"),i.at(0,0,-9,0,s=>{s.box(27,1,17,0,0,0,cn,2),s.hall(5,4,4,2.6,1,{open:!0,band:!1,post:"#b9b0a0"}),s.box(22.5,.6,18.4,0,3.6,0,"#7c4a33"),s.rail([[-11,4.2,9],[11,4.2,9]],1.1,"#8a3b2c"),s.rail([[-11,4.2,-9],[11,4.2,-9]],1.1,"#8a3b2c");for(let r of[1,-1])s.rail([[r*11,4.2,-9],[r*11,4.2,9]],1.1,"#8a3b2c");s.hall(5,4,4,3.4,4.2,{open:!0}),s.hall(3,2,4,3.2,4.2,{band:!1,post:"#8a3b2c"}),s.roof(14.4,12,7,8.4,{tg:.42,lift:.2}),s.steps(4,7,.6,.8,0,0,9)});let n=40;i.at(6,0,13,.35,s=>{let a=o=>2.3-1*Math.pow(o/13,2);for(let o=0;o<n;o++){let l=-13+26*o/n,c=l+26/n,h=(l+c)/2,u=(h+13)/6.5%1-.5,f=Math.max(0,1.55*Math.sqrt(Math.max(0,1-Math.pow(u/.36,2))));s.box(26/n+.02,a(h)-f,3,(l+c)/2,f,0,"#b9b09c",2)}s.rail([[-13,1.3,1.4],[-6,2.1,1.4],[0,2.3,1.4],[6,2.1,1.4],[13,1.3,1.4]],.6),s.rail([[-13,1.3,-1.4],[-6,2.1,-1.4],[0,2.3,-1.4],[6,2.1,-1.4],[13,1.3,-1.4]],.6)}),i.turn([[3.6,0],[3.2,.7],[0,.9]],12,-11,.2,12,Ol,4),i.pine(-11.5,12,4,.8);for(let[s,r,a]of[[-22,-12,6],[-20,-17,7],[20,-15,7],[23,-7,5],[-25,-3,5],[17,-20,6]])i.tree(s,r,a,"#567f3f");return 30};Yt.muryangsu=i=>{ve(i,20),i.box(24,1.6,17,0,0,0,cn,2),i.steps(3.4,4,.4,.7,0,0,8.5),i.hall(5,3,3.8,3.9,1.6,{post:"#8b5a3c",wall:"#a8794f",band:!1}),i.box(20,.5,12.4,0,5.4,0,"#8b5a3c"),i.box(21.5,.8,14,0,5.9,0,"#a57650"),i.roof(13.6,9.9,5.8,6.8,{tg:.42,lift:.17,under:"#9c7350"}),i.at(0,0,14,0,e=>{e.turn([[1,0],[1,.3],[.35,.5],[.28,2],[.8,2.3],[.6,2.4],[.6,3.2],[1.1,3.4],[.3,3.9],[.1,4.4]],8,0,0,0,cn,2,!1)});for(let[e,n]of[[-15,-6],[-16,2],[15,-8],[16,0],[-9,-15],[8,-15]])i.pine(e,n,5);return 20};Yt.janggyeong=i=>{ve(i,30,"#c9b98f");for(let e of[-8.5,8.5])i.at(0,0,e,0,n=>{n.box(50,.8,9.5,0,0,0,cn,2);let s=15,r=3.2;for(let a of[1,-1])for(let o=0;o<s;o++)n.box(r*.8,1.5,.3,-24+(o+.5)*r,1.4,a*3.6,"#6b5138",3),n.box(r*.66,.8,.3,-24+(o+.5)*r,3.6,a*3.6,"#6b5138",3);n.box(48,4.4,7,0,.8,0,"#e6dcc4");for(let a=0;a<=s;a++)for(let o of[1,-1])n.cyl(.24,.22,4.4,-24+a*r,.8,o*3.65,"#7a5a3e",0,7,!1);n.box(49,.4,8,0,5.1,0,"#7a5a3e"),n.roof(27,6.6,4.4,5.5,{tg:.98,lift:.1,under:"#9c7a58"})});for(let e of[1,-1])i.at(e*27,0,0,Math.PI/2,n=>{n.box(6,2.6,3,0,.4,0,"#e6dcc4"),n.roof(4.4,2.9,2,3,{tg:0,lift:.1,under:"#9c7a58"})});return 30};Yt.muryeong=i=>{ve(i,20);let e=(n,s,r,a)=>i.turn([[r,0],[r*.93,a*.35],[r*.72,a*.72],[r*.38,a*.95],[0,a]],28,n,0,s,"#86a85a",4);e(-2,-3,9.5,6.4),e(-13,6,5,3.2),e(9.5,-9,5.6,3.6),e(12,3,4.6,3),i.at(1,0,7,0,n=>{n.box(5.4,3.7,3.4,0,0,-1,"#8d8577",2),n.box(6,.4,3.8,0,3.7,-1,cn,2);let s=10,r=1.35;for(let a=0;a<s;a++){let o=(a+.5)/s*Math.PI;n.push(Math.cos(o)*r,1.35+Math.sin(o)*r,.75,0,1,o-Math.PI/2).box(.5,.36,.3,0,-.18,0,"#6e6a66",2).pop()}n.box(2.4,1.4,.12,0,0,.72,"#2b2723"),n.turn([[1.2,0],[0,1.2]],16,0,0,0,"#2b2723");for(let a=0;a<8;a++){let o=a/8*Math.PI,l=(a+1)/8*Math.PI;n.tri([0,1.35,.74],[Math.cos(o)*1.2,1.35+Math.sin(o)*1.2,.74],[Math.cos(l)*1.2,1.35+Math.sin(l)*1.2,.74],"#2b2723")}});for(let[n,s]of[[-17,-5],[-8,-15],[16,-4],[3,-16]])i.pine(n,s,4.5);return 20};var ig=(i,t,e,n,s,r)=>i.at(t,0,e,n,a=>{a.box(s*1.06,.4,3.6,0,0,0,vs,2),a.box(s,2,3,0,.4,0,"#e3d5b4");for(let o=0;o<=3;o++)a.cyl(.12,.12,2.1,-s/2+s*o/3,.4,1.6,"#7a5a3e",0,6,!1);a.box(s*.28,1.5,.1,-s*.17,.5,1.53,"#8a6a48",3),a.box(s*.28,1.5,.1,s*.17,.5,1.53,"#8a6a48",3),r?a.roof(s/2+1,2.9,1.9,2.5,{tg:.8,lift:.02,thatch:!0,col:"#c9ab66",under:"#8a6a48"}):a.roof(s/2+1.2,3,2,2.6,{tg:.42,lift:.16,under:"#9c7350"})});Yt.hahoe=i=>{ve(i,24);let e=[];for(let r=0;r<=20;r++){let a=.15+r/20*2.8;e.push([Math.cos(a)*22.6,Math.sin(a)*22.6])}for(let r=20;r>=0;r--){let a=.15+r/20*2.8;e.push([Math.cos(a)*16.5,Math.sin(a)*16])}i.slab(e.reverse(),.22,-.05,"#5d8f92",6,"#6aa5b2");let n=[[-3,-3,.1,9,0],[4.5,-7,1.6,7,0],[-10,-7,-1.4,7,0],[-3,-11,.05,8,0],[8,2,.3,5.5,1],[-12,3,.5,5.5,1],[-4,5,-.2,5.5,1],[3,7,.15,5,1],[13,-5,1.2,5.5,1],[-15,-3,1.4,5,1],[9,-13,.5,5.5,1],[-10,-14,-.5,5.5,1],[3,-16,.1,5.5,1],[14,-11,.9,5,1],[-8,9,.4,4.6,1]];for(let r of n)ig(i,...r);let s=r=>i.sweep(r.map(a=>[a[0],0,a[1]]),.5,1.1,"#b79f77",2);s([[-8.5,1.5],[-8.5,-8],[2,-8],[2,1.5]]),s([[7,-3],[7,-11],[1,-14]]);for(let[r,a]of[[-19,-6],[-17,-11],[18,-9],[17,2],[-1,1.8],[12,9],[-15,9]])i.tree(r,a,3.4);for(let r=0;r<8;r++)i.pine(-6+r*2.6,12.2+Math.sin(r)*.5,3.2);return 24};Yt.stele=i=>{ve(i,6),i.slab([[-1.7,-1.3],[1.6,-1.4],[1.7,1.3],[-1.6,1.4]].reverse(),.35,0,vs,2);let e=[[-.98,-.72],[-.1,-.8],[.95,-.7],[1,.1],[.9,.74],[0,.78],[-.95,.7],[-1.02,0]].reverse();for(let n=0;n<8;n++){let s=1+.05*Math.sin(n*1.7),r=.98-(n>6?.12:0);i.slab(e.map(a=>[a[0]*s*r+.03*Math.sin(n*2.3),a[1]*s*r]),.8,.35+n*.8,n&1?"#8f8778":"#968e7f",8)}for(let n=0;n<5;n++)for(let s=0;s<11;s++)i.box(.16,.2,.04,-.6+n*.3,1+s*.44,.76,"#5f584c",0);return 6};Yt.turtle=i=>{ve(i,19,"#4f8ea6","#3d6f86");let e=16,n=o=>-14+28*o,s=o=>4.4*Math.pow(Math.sin(Math.PI*Math.min(1,o*.86+.09)),.55),r=1.2,a="#7a4f30";for(let o=0;o<e;o++){let l=o/e,c=(o+1)/e,h=n(l),u=n(c),f=s(l),d=s(c);for(let g of[1,-1]){(v=>{g<0&&v.reverse(),i.quad(...v,a,3,[[0,0],[1.7,0],[1.7,3],[0,3]])})([[h,.1,g*f*.72],[u,.1,g*d*.72],[u,3.1,g*d],[h,3.1,g*f]]),(v=>{g<0&&v.reverse(),i.quad(...v,"#5a4634",3,[[0,0],[1.7,0],[1.7,1],[0,1]])})([[h,3.1,g*f*1.06],[u,3.1,g*d*1.06],[u,4.9,g*d*1],[h,4.9,g*f*1]]);let p=(v,y)=>{g<0&&v.reverse(),i.quad(...v,y,0)};if(p([[h,4.9,g*f],[u,4.9,g*d],[u,6.5,g*d*.55],[h,6.5,g*f*.55]],o&1?"#4a4a48":"#53534f"),p([[h,6.5,g*f*.55],[u,6.5,g*d*.55],[u,7.1,0],[h,7.1,0]],o&1?"#53534f":"#4a4a48"),o>0&&o<e-1){for(let[v,y]of[[.8,5.5],[.42,6.75]])i.turn([[.14,0],[0,.85]],5,(h+u)/2,y,g*(f+d)/2*v,"#c9c9c4",6);i.box(.7,.7,.2,(h+u)/2,3.7,g*(f+d)/2*1.05,"#26201a")}}}for(let o=2;o<e-2;o+=1.4)for(let l of[1,-1]){let c=o/e;i.sweep([[n(c),3,l*s(c)],[n(c)-1.6,.4,l*(s(c)+5)]],.22,.22,"#a07a4e"),i.sweep([[n(c)-1.4,.7,l*(s(c)+4.4)],[n(c)-2.1,.05,l*(s(c)+6.4)]],.6,.14,"#a07a4e")}i.box(1.6,3.2,5,14.4,1.6,0,a,3),i.at(14.6,4.6,0,0,o=>{o.push(0,0,0,0,1,.5).box(1.4,3,1.5,0,0,0,"#7d8f4a").pop(),o.push(-.6,2.5,0,0,1,-.12).box(3.4,1.3,1.7,1.4,0,0,"#8a9c52",0,.85).box(2.7,.45,1.4,1.5,-.55,0,"#b5483a").box(.35,1.4,.2,-.2,1.2,.6,"#e0d4b0",0,.3).box(.35,1.4,.2,-.2,1.2,-.6,"#e0d4b0",0,.3).box(.3,.3,1.75,1.1,.95,0,"#f4e9c8").pop()});for(let[o,l]of[[-4.5,13],[4.5,14]])i.cyl(.24,.16,l,o,6.8,0,"#8a6242",0,8),i.box(.12,6.6,7,o+.35,8.4,0,"#e4d3a6",3,.92);i.box(.1,1.5,2.4,-13.5,7,0,"#b5483a"),i.cyl(.1,.1,3,-13.6,5.4,0,"#8a6242",0,5);for(let o=0;o<14;o++){let l=o*2.4,c=12+o*37%6;i.box(1.8,.05,.18,Math.cos(l)*c,.02,Math.sin(l)*c*.95,"#cfe6ec")}return 19};Yt.harubang=i=>{ve(i,3);let e="#6f6a63";i.box(1.5,.3,1.2,0,0,0,"#5c5751",8),i.turn([[.62,0],[.7,.5],[.66,1.15],[.52,1.45],[.42,1.55]],16,0,.3,0,e,8),i.turn([[.4,0],[.5,.25],[.5,.65],[.44,.85]],16,0,1.8,0,e,8),i.turn([[.62,0],[.6,.1],[.46,.16],[.44,.42],[.3,.58],[0,.62]],16,0,2.6,0,"#645f58",8);for(let n of[1,-1])i.turn([[0,-.13],[.12,-.05],[.13,.05],[0,.13]],8,n*.19,2.3,.43,"#7d776f",8),i.sweep([[n*.68,1.35,0],[n*.66,1,.42],[n*.18,.98+(n>0?.22:-.06),.7]],.24,.2,"#7a746c",8),i.box(.08,.34,.16,n*.52,2.06,0,e,8);return i.box(.2,.34,.2,0,2.02,.48,"#7d776f",8,.7),i.box(.34,.05,.08,0,1.92,.46,"#4d4944"),3};Yt.nuri=i=>{ve(i,17,"#a9aaa6"),i.box(16,.8,12,0,0,0,"#8f918e",2),i.box(6,1.4,6,0,.8,0,"#6c6f70",2),i.push(0,2.2,0);let e="#eef0ee",n="#2b5aa0";i.turn([[1.75,0],[1.75,11.5],[1.75,12],[1.55,12.8],[1.3,13.4]],24,0,0,0,e,6),i.turn([[1.3,0],[1.3,6.4]],24,0,13.4,0,e,6),i.turn([[1.31,0],[1.31,1.2]],24,0,16.8,0,n,6),i.turn([[1.3,0],[1.38,.4],[1.38,3.6],[1,5.4],[.4,6.5],[0,6.8]],24,0,19.8,0,e,6),i.turn([[1.76,0],[1.76,.9]],24,0,9.4,0,n,6),i.turn([[1.76,0],[1.76,.5]],24,0,1.2,0,"#c9ccca",6);for(let a of[1,-1])for(let o of[1,-1])i.turn([[.35,0],[.7,-1.2]].reverse(),12,a*.85,0,o*.85,"#4a4d50",6);i.pop();let s="#c86a3c",r=-5.2;for(let a of[-1,1])for(let o of[-1,1])i.box(.3,30,.3,r+a*1.2,.8,o*1.2,s);for(let a=0;a<12;a++){let o=1.5+a*2.45;i.box(2.7,.22,2.7,r,o,0,s);for(let l of[1,-1])i.push(r,o+1.2,l*1.2,0,1,l*.75).box(.14,3.3,.14,0,-1.6,0,s).pop()}for(let a of[8,16,23])i.box(3,.5,.8,r+2.6,a,0,"#d9dbd8");return i.box(2,3,3,8,.8,4,"#d9dbd8",0),i.cyl(1.2,1.2,3,9,.8,-3,"#e6e8e5",6,16),17};Yt.gyeore=i=>{ve(i,26,"#c9c3b4"),i.steps(20,4,.4,1,0,0,6,cn),i.box(20,1.6,12,0,0,0,cn,2);for(let e of[1,-1])for(let s=0;s<12;s++){let r=s/12,a=(s+1)/12,o=m=>e*(1.1+5.2*Math.pow(1-m,2.2)+2.2*Math.pow(m,3)),l=m=>4.6-3.3*m,c=44,h=o(r),u=o(a),f=1.6+c*r,d=1.6+c*a,g=.8,x=m=>{e<0&&m.reverse(),i.quad(...m,"#e3dfd4",2)};x([[h+e*g,f,l(r)],[h+e*g,f,-l(r)],[u+e*g,d,-l(a)],[u+e*g,d,l(a)]]),x([[h,f,-l(r)],[h,f,l(r)],[u,d,l(a)],[u,d,-l(a)]]),x([[h,f,l(r)],[h+e*g,f,l(r)],[u+e*g,d,l(a)],[u,d,l(a)]]),x([[h+e*g,f,-l(r)],[h,f,-l(r)],[u,d,-l(a)],[u+e*g,d,-l(a)]])}for(let e=0;e<8;e++)for(let n of[1,-1])i.cyl(.12,.1,8,n*(13+e*0),0,-14+e*4,"#d9dbd8",6,6),i.box(.06,1.7,2.4,n*13,6.1,-12.7+e*4,"#f6f6f2");return 26};Yt.tower=i=>{ve(i,30),i.turn([[29,0],[22,7],[12,13],[5,15.5],[0,16]],30,0,0,0,"#5f8646",4);for(let e=0;e<46;e++){let n=e*2.399,s=8+e*53%19;i.tree(Math.cos(n)*s,Math.sin(n)*s,4,e%3?"#4d7a3c":"#5f8a44",Math.max(0,16-Math.pow(s/29,1.35)*16-1.6))}i.push(0,15.5,0),i.turn([[5,0],[5,2.4],[0,2.4]],20,0,0,0,"#dfe1dd",0),i.turn([[1.5,0],[1.25,18]],16,0,2.4,0,"#d5d7d3",0),i.turn([[1.3,0],[3.6,1.6],[3.9,2.4],[3.9,3.1],[3.5,3.4],[3.5,4.4],[3.9,4.7],[3.7,5.8],[2.2,6.6],[0,6.6]],24,0,20,0,["#e6e7e2","#e6e7e2","#4a6578","#e6e7e2","#4a6578","#e6e7e2","#4a6578","#e6e7e2","#e6e7e2"],6),i.cyl(1.1,.9,5,0,26.4,0,"#e6e7e2",0,12);for(let e=0;e<7;e++)i.cyl(.55-.055*e,.5-.055*e,2.7,0,31.4+e*2.7,0,e&1?"#e6e7e2":"#c8412f",0,8);return i.pop(),30};var fi=(i,t)=>ve(i,t,"#a7a59c","#77736a");Yt.steel=i=>{fi(i,16),i.turn([[3.4,0],[3.4,3],[4,4.5],[4,7],[2.4,14],[2.2,17],[0,17]],18,-3,0,0,"#7b5b4a",6),i.sweep([[-3,16,0],[2,19,0],[8,3,0]],1.6,1.2,"#5b6b78");for(let t of[5,9])i.turn([[1.9,0],[1.9,10],[1.2,11.6],[0,12]],14,t,0,-5,"#8d98a0",6);i.box(13,5,6,2,0,7,"#66757f",0),i.roof;for(let t=0;t<3;t++)i.box(4.2,1.4,6.2,-2.2+t*4.2,5,7,"#8f9aa1",0,.4,1);return i.cyl(.9,.7,19,-10,0,-4,"#c9c4ba",0,12),i.cyl(.92,.86,2,-10,15,-4,"#c0392b",0,12),i.cyl(.9,.7,16,-10,0,1,"#c9c4ba",0,12),16};Yt.car=i=>(fi(i,5),i.at(0,.2,0,.5,t=>{let e="#c93a2c";t.box(6.6,1,2.7,0,.55,0,e,6,.97),t.box(3.7,.95,2.4,-.2,1.55,0,"#2c3a44",6,.72,.88),t.box(2.6,.1,2.1,-.2,2.5,0,e,6);for(let n of[-2,2.1])for(let s of[1,-1])t.push(n,.62,s*1.28,0,1,0,Math.PI/2).cyl(.64,.64,.36,0,-.18,0,"#23262a",0,16).cyl(.36,.36,.4,0,-.2,0,"#c9ccce",6,10).pop();t.box(.1,.25,.5,3.24,1.05,.9,"#fff6d8",7),t.box(.1,.25,.5,3.24,1.05,-.9,"#fff6d8",7)}),5);var sg=(i,t,e,n,s,r)=>{let o=l=>e*(l<.78?1-.25*Math.pow(1-l/.78,6):Math.sqrt(Math.max(0,1-Math.pow((l-.78)/.22,2.2))));for(let l=0;l<12;l++){let c=l/12,h=(l+1)/12,u=-t/2+t*c,f=-t/2+t*h;for(let d of[1,-1]){let g=(x,m)=>{d<0&&x.reverse(),i.quad(...x,m,6)};g([[u,0,d*o(c)*.45],[f,0,d*o(h)*.45],[f,n*.45,d*o(h)*.5],[u,n*.45,d*o(c)*.5]],r),g([[u,n*.45,d*o(c)*.5],[f,n*.45,d*o(h)*.5],[f,n,d*o(h)*.52],[u,n,d*o(c)*.52]],s)}i.quad([u,n*.96,o(c)*.5],[f,n*.96,o(h)*.5],[f,n*.96,-o(h)*.5],[u,n*.96,-o(c)*.5],"#8c6d5a")}i.quad([-t/2,0,-o(0)*.45],[-t/2,0,o(0)*.45],[-t/2,n,o(0)*.52],[-t/2,n,-o(0)*.52],s)},Bl=i=>{sg(i,24,5,3.2,"#24516f","#a3382b");let t=["#c94f3a","#3d7ea6","#e0a83e","#4f8f6a","#d9d4c6","#7a4f8a"],e=7;for(let n=0;n<7;n++)for(let s=0;s<2;s++){let r=2+(e=e*31%97)%3;for(let a=0;a<r;a++)i.box(2.2,1.15,2.1,-6.2+n*2.4,3.1+a*1.2,-1.1+s*2.2,t[(e+a*5+n+s)%6])}i.box(2.6,6.5,4.6,-9.6,3,0,"#eceae2"),i.box(2.2,.8,5.4,-9.4,8.4,0,"#3a4a55",6),i.box(1.2,2,1.4,-11,8,0,"#c94f3a")};Yt.ship=i=>(ve(i,17,"#4f8ea6","#3d6f86"),i.push(0,.1,0,.35),Bl(i),i.pop(),i.at(3,0,-9,0,t=>{let e="#e0a02c";for(let n of[1,-1])for(let s of[-2,1])t.box(1,17,1,n*8,0,s,e,0,.8);t.box(20,2,3.4,0,17,-.5,e),t.box(2.4,1.6,2.6,3,15.4,-.5,"#c0392b")}),17);Yt.oil=i=>{fi(i,15);for(let[t,e,n,s]of[[-7,5,3.4,4.6],[0,8,3,4.2],[-9,-3,2.7,4]])i.turn([[n,0],[n,s],[n*.7,s+.6],[0,s+.9]],22,t,0,e,"#e8e8e2",6),i.turn([[n*1.01,0],[n*1.01,.5]],22,t,s*.62,e,"#7a4f9a",6);for(let[t,e,n,s]of[[3,-4,17,1.1],[7,-2,13,1.4],[0,-7,14,.9],[10,3,9,1.2]]){i.turn([[s,0],[s,n],[0,n+s]],14,t,0,e,"#b9c0c2",6);for(let r=1;r<5;r++)i.turn([[s*1.5,0],[s*1.5,.25],[0,.25]],14,t,n*r/5,e,"#d08a3a",6)}return i.sweep([[3,6,-4],[7,6,-2],[10,6,3]],.5,.5,"#d9dcda",6),i.sweep([[0,4,-7],[3,4,-4]],.5,.5,"#d9dcda",6),i.cyl(.35,.3,20,-3,0,-9,"#9aa1a3",6,8),i.turn([[0,0],[.7,1],[.45,2.2],[0,3.6]],8,-3,20,-9,"#ffb13d",7),15};Yt.chip=i=>{fi(i,15),i.box(19,6,12,0,0,-1,"#eef0ee");for(let t=0;t<3;t++)i.box(19.1,.7,12.1,0,1+t*1.8,-1,"#2f8f6b",6);i.box(8,2.4,6,-3,6,-1,"#d5d9d6");for(let t=0;t<4;t++)i.cyl(.5,.5,2,4+t*1.5,6,-3,"#b9c0c2",6,8);return i.at(6,6.2,4.5,-.3,t=>{t.push(0,2.6,0,0,1,0,-1),t.box(6,.8,6,0,0,0,"#25302c"),t.box(3,.3,3,0,.8,0,"#3b4b45",6);for(let e=0;e<6;e++)for(let n=0;n<4;n++)t.at(0,0,0,n*Math.PI/2,s=>s.box(.4,.25,1.1,-2.4+e*.96,.15,3.4,"#e2b84a",6));t.pop()}),15};Yt.elec=i=>(fi(i,14),i.box(17,5,9,0,0,-3,"#dfe3e2"),i.box(17.1,1.1,9.1,0,2.4,-3,"#4aa3a0",6),i.at(0,0,5,0,t=>{t.box(11,.6,3,0,0,0,"#4b5356"),t.box(1,1.2,.8,0,.6,0,"#4b5356"),t.box(12,7,.6,0,1.6,0,"#22282c",6),t.box(11.2,6.2,.1,0,2,.32,"#3f8fd0",7),t.box(5,2.2,.12,-2.6,2.4,.33,"#7fd0b0",7),t.turn([[1,0],[0,.05]],14,0,0,0,"#fff")}),14);Yt.gear=i=>{fi(i,14),i.box(17,4.6,8,0,0,-4,"#b58f57");for(let e=0;e<4;e++)i.push(-6.4+e*4.25,4.6,-4).box(4.2,2.2,8,0,0,0,"#d9c39a",0,.02,1).pop();i.cyl(.8,.6,11,6.5,0,-6,"#c0563f",0,10),i.push(0,6.2,4,0,1,0,Math.PI/2);let t=12;i.turn([[1.6,-.9],[4.6,-.9],[4.6,.9],[1.6,.9],[1.6,-.9]],24,0,0,0,"#8f979b",6,!1);for(let e=0;e<t;e++)i.at(0,-.9,0,e/t*Math.PI*2,n=>n.box(1.3,1.8,1.6,0,0,5.1,"#8f979b",6,.8));return i.pop(),14};Yt.lab=i=>{fi(i,14),i.box(10,7,7,-4,0,-3,"#e7ebea");for(let t=0;t<3;t++)i.box(10.1,1,7.1,-4,1.2+t*2,-3,"#3f6f94",6);return i.cyl(4.2,4.2,3.4,6,0,2,"#e7ebea",0,24),i.turn([[4.3,0],[4,1.7],[2.9,3.2],[1.5,4.1],[0,4.4]],24,6,3.4,2,"#c9d3d6",6),i.push(6,5.8,2,.6,1,0,.9).box(.8,3.4,.7,0,1.2,0,"#2b3338").pop(),i.at(-5,0,6,.4,t=>{t.cyl(.4,.3,2.6,0,0,0,"#8f979b",6,8),t.push(0,3,0,0,1,0,.7).turn([[0,0],[1.6,.4],[2.6,1.2]],18,0,0,0,"#f2f2ec",6).turn([[2.6,1.2],[1.6,.5],[0,.1]],18,0,0,0,"#d5d8d6",6).pop()}),14};var $h=i=>{let t="#f4f5f2",e="#2f6fae";i.push(0,0,0,Math.PI/2,1,0,0),i.pop();let n=16,s=a=>1.25*Math.min(1,Math.pow(a/.1,.55))*(a>.68?Math.max(.12,1-Math.pow((a-.68)/.34,1.5)):1),r=[];for(let a=0;a<=n;a++)r.push([Math.max(.01,s(a/n)),20*a/n]);i.push(10,0,0,0,1,Math.PI/2).turn(r,16,0,0,0,t,6).pop();for(let a of[1,-1]){let o=(l,c)=>{a<0&&l.reverse(),i.quad(...l,c,6),i.quad(...[...l].reverse().map(h=>[h[0],h[1]-.22,h[2]]),c,6)};o([[2.6,-.4,a*1],[-1.6,-.4,a*1],[-4.4,.5,a*9.6],[-3.2,.5,a*9.6]],"#d5d9da"),o([[-7.6,.3,a*.4],[-9.4,.3,a*.4],[-10.4,.7,a*3.6],[-9.6,.7,a*3.6]],"#d5d9da"),i.push(1.4,-1.2,a*3.4,0,1,Math.PI/2).turn([[.55,0],[.65,.6],[.45,2]],12,0,0,0,e,6).pop()}i.quad([-6.8,.6,.1],[-9.5,.4,.1],[-10.9,4.2,.1],[-9.6,4.2,.1],e,6),i.quad([-9.6,4.2,-.1],[-10.9,4.2,-.1],[-9.5,.4,-.1],[-6.8,.6,-.1],e,6),i.box(1.1,.5,1.7,8.2,.35,0,"#22303a",6,.8)};Yt.air=i=>(fi(i,14),i.push(0,4.6,0,.6,1,.22),$h(i),i.pop(),14);Yt.plane=i=>($h(i),11);Yt.boat=i=>(Bl(i),13);Yt.port=i=>{ve(i,16,"#4f8ea6","#3d6f86"),i.box(26,1.4,9,0,0,-9,"#a7a59c",2),i.push(0,.1,3,0),Bl(i),i.pop();for(let e of[-5,5])i.at(e,1.4,-6,0,n=>{let s="#d8582f";for(let r of[1,-1])for(let a of[-2.4,2])n.box(.6,10,.6,r*2,0,a,s);n.box(4.8,.8,5.4,0,9.6,0,s),n.box(1,1,18,0,11,4,s),n.box(.6,5,.6,0,11.4,0,s),n.sweep([[0,16.2,0],[0,12,12]],.2,.2,s),n.box(1.6,1,1.6,0,9.8,8,"#33383b")});let t=["#c94f3a","#3d7ea6","#e0a83e","#4f8f6a"];for(let e=0;e<14;e++)i.box(2,1,1,-10+e%7*3.2,1.4+(e>6?1:0),-11.6,t[e*3%4]);return 16};Yt.train=i=>{for(let e=0;e<4;e++){let n=12-e*8.2;if(e)i.box(7.7,2.4,2.8,n-1,.4,0,"#e9edf0",6),i.box(7.7,.6,2,n-1,2.8,0,"#dfe4e6",6,1,.7),i.box(6.8,.6,2.86,n-1,1.7,0,"#22303a",6);else{for(let r=0;r<8;r++){let a=r/8,o=(r+1)/8,l=x=>[.45+2.55*Math.pow(1-x,.55),1.4*Math.min(1,.42+.62*Math.pow(1-x,.5))],[c,h]=l(a),[u,f]=l(o),d=n-1.5+5.5*a,g=n-1.5+5.5*o;for(let x of[1,-1]){let m=[[d,.4,x*h],[g,.4,x*f],[g,.4+u*.62,x*f],[d,.4+c*.62,x*h]];x<0&&m.reverse(),i.quad(...m,r<6?"#e9edf0":"#2f5f9a",6);let p=[[d,.4+c*.62,x*h],[g,.4+u*.62,x*f],[g,.4+u,x*f*.5],[d,.4+c,x*h*.5]];x<0&&p.reverse(),i.quad(...p,r>2&&r<6?"#22303a":"#e9edf0",6)}i.quad([d,.4+c,h*.5],[g,.4+u,f*.5],[g,.4+u,-f*.5],[d,.4+c,-h*.5],r>2&&r<6?"#22303a":"#dfe4e6",6)}i.box(3.2,2.4,2.8,n-3,.4,0,"#e9edf0",6),i.box(3.2,.6,1.9,n-3,2.8,0,"#dfe4e6",6,1,.7)}i.box(e?7.7:5,.35,2.86,n-1.2,.75,0,"#2f5f9a",6)}return 16};var Fl={};function zl(i){if(Fl[i])return Fl[i];let t=new co,e=Yt[i](t),n=t.geometry(),s=n.attributes.position.array,r=0;for(let a=0;a<s.length;a++)s[a]/=e,a%3===1&&(r=Math.max(r,s[a]));return n.top=r,Fl[i]=n}var rg=`in vec3 position,normal;in vec3 aC,aM;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;out vec3 vN,vC,vM,vW,vL;
void main(){vL=position;vN=mat3(modelMatrix)*normal;vC=aC;vM=aM;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,ag=`precision highp float;in vec3 vN,vC,vM,vW,vL;out vec4 O;uniform vec3 uSun,uCam,uFogC;uniform vec4 uFog;uniform float uNightG,uTime,uDim;
vec3 lin(vec3 c){return c*c*(c*.305+.682)+c*.0125;}
vec3 tone(vec3 c){c*=1.22;c=c*(1.+c*.28)/(1.+c*.52);c=pow(max(c,0.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12);return clamp(c+(c-.5)*.10*(1.-abs(c-.5)*2.)*2.,0.,1.);}
float h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 N=normalize(vN);vec3 Vw=normalize(uCam-vW);if(dot(N,Vw)<0.&&vM.x!=1.&&vM.x!=5.)N=N;vec3 c=lin(vC);float m=floor(vM.x+.5);vec2 u=vM.yz;float sp=0.;
  vec2 fw=fwidth(u);
  if(m==1.){float w=u.x/.42,f=abs(fract(w)-.5)*2.,k=1.-smoothstep(.35,1.1,fw.x/.42);c*=mix(1.,.52+.75*f*f,k);float r=u.y*26.,g=1.-smoothstep(.35,1.,fw.y*26.);c*=mix(1.,.86+.22*fract(r),g);sp=.12;}
  else if(m==2.){float g=ns(vL*46.)*.5+ns(vL*17.)*.5;c*=.80+.40*g;float ho=u.y/.62,ve=u.x/1.25+floor(ho)*.5;float kx=1.-smoothstep(.25,.8,max(fw.x,fw.y)/.62);float j=min(abs(fract(ho)-.5),abs(fract(ve)-.5)*1.9);c*=mix(1.,mix(1.,.72,smoothstep(.47,.5,max(abs(fract(ho)-.5),abs(fract(ve)-.5)))),kx*step(.001,abs(u.x)+abs(u.y)));}
  else if(m==8.){c*=.70+.36*ns(vL*40.)+.22*ns(vL*11.);}
  else if(m==3.){vec2 q=abs(fract(u/.42)-.5);float k=1.-smoothstep(.25,.8,max(fw.x,fw.y)/.42);c*=mix(1.,mix(.55,1.18,step(q.x,.36)*step(q.y,.36)),k);}
  else if(m==4.){float g=ns(vL*60.)*.55+ns(vL*13.)*.45;c*=.62+.74*g;}
  else if(m==5.){float g=ns(vec3(u.x*9.,u.y*18.,1.));c*=.72+.5*g;}
  else if(m==6.){sp=.55;}
  float d=max(0.,dot(N,uSun)),sky=.5+.5*N.y;float ao=mix(.62,1.,smoothstep(0.,.16,vL.y))*(vL.y<.004?1.:1.);
  vec3 L=c*(vec3(1.18,1.10,.98)*d+vec3(.40,.47,.56)*sky*ao+vec3(.20,.17,.13)*(1.-sky)*ao);
  L+=pow(max(0.,dot(N,normalize(uSun+Vw))),40.)*sp*vec3(1.,.95,.85);L+=pow(1.-max(0.,dot(N,Vw)),3.)*.05;
  if(m==7.)L=c*1.5;if(uNightG>0.)L=mix(L,c*vec3(.20,.22,.32)+(m==7.||m==3.?c*vec3(1.4,1.,.5):vec3(0.))+c*vec3(.55,.40,.22)*smoothstep(.5,0.,vL.y),uNightG);
  float dist=length(uCam-vW),hz=1.-exp(-pow(dist/uFog.x,1.6));L=mix(L,lin(uFogC),hz*uFog.z*.6);
  O=vec4(tone(L)*uDim,1.);}`,og="in vec3 position;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform vec3 uSunL;out vec2 q;void main(){vec3 p=position;float h=max(p.y-.006,0.);p.xz-=uSunL.xz/max(uSunL.y,.35)*h;p.y=.006+(h>0.?0.:0.);q=p.xz;if(position.y<.004)q=vec2(9.);gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p,1.);}",lg="precision highp float;in vec2 q;out vec4 O;void main(){if(dot(q,q)>.965)discard;O=vec4(.02,.04,.07,.42);}",ho=class{constructor(t){this.S=t,this.scene=new We,this.list=[],this.mv=[],this.un={...at,uDim:{value:1}},this.v=new H,this.sel=null,this.sunL={value:new H(.4,.6,.6)}}mat(){return this.m||(this.m=new Ce({glslVersion:Ie,vertexShader:rg,fragmentShader:ag,uniforms:{...this.un,uNightG:this.S.nightG},side:Ee}))}smat(){return this.sm||(this.sm=new Ce({glslVersion:Ie,vertexShader:og,fragmentShader:lg,uniforms:{uSunL:this.sunL},transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:dl,stencilZPass:fl,side:Ee}))}set(t,e){this.list=this.list.filter(n=>n.key===t?(this.scene.remove(n.mesh),!1):!0);for(let n of e||[]){let s=new ie(zl(n.m),this.mat());if(s.matrixAutoUpdate=!1,s.frustumCulled=!1,s.visible=!1,this.S.tier!=="low"){let r=new ie(s.geometry,this.smat());r.matrixAutoUpdate=!1,r.frustumCulled=!1,r.renderOrder=2,s.add(r)}this.scene.add(s),this.list.push({k:1,w:0,ry:0,...n,key:t,mesh:s,a:0,b:0})}this.sel&&!this.list.includes(this.sel)&&(this.sel=null),this.S.wake()}clear(){this.scene.clear(),this.mv=[],this.list=[],this.sel=null,this.S.lab.set("props",null),this.sig=""}move(t,e){this.mv=this.mv.filter(n=>{if(n.key===t){for(let s of n.u)this.scene.remove(s);return!1}return!0});for(let n of e||[]){let s=[0];for(let a=1;a<n.path.length;a++)s.push(s[a-1]+Math.hypot(n.path[a][0]-n.path[a-1][0],n.path[a][1]-n.path[a-1][1]));let r=[];for(let a=0;a<(n.n||1);a++){let o=new ie(zl(n.m),this.mat());o.matrixAutoUpdate=!1,o.frustumCulled=!1,this.scene.add(o),r.push(o)}this.mv.push({r:20,v:1,alt:0,...n,key:t,c:s,L:s[s.length-1],u:r,p:r.map((a,o)=>o/r.length+.13*this.mv.length%1)})}this.S.wake()}drive(t,e,n,s){let r=n/(2*Math.tan(e.fov*Math.PI/360)),a=Math.min(1,Math.max(.7,this.S.W/1100));for(let o of this.mv){let l=c=>{c=Math.max(0,Math.min(o.L-1e-4,c));let h=0,u=o.c.length-1;for(;u-h>1;){let x=h+u>>1;o.c[x]<=c?h=x:u=x}let f=(c-o.c[h])/(o.c[h+1]-o.c[h]||1),d=o.path[h],g=o.path[h+1];return[d[0]+(g[0]-d[0])*f,d[1]+(g[1]-d[1])*f]};o.u.forEach((c,h)=>{o.p[h]=(o.p[h]+t*o.v*Math.min(26,Math.max(.4,s*.028))/o.L)%2;let u=o.p[h]>1,f=u?2-o.p[h]:o.p[h],d=f*o.L,[g,x]=l(d),m=Math.max(.5,o.L*.012),p=l(d-m),v=l(d+m),y=v[0]-p[0],_=v[1]-p[1],T=Math.hypot(y,_)||1;y/=T,_/=T,u&&(y=-y,_=-_);let w=Math.max(this.S.ter.heightAt(g,x),at.uSea.value)*.001*at.uEx.value,E=w+(o.alt?o.L*o.alt*4*f*(1-f)+.01*s:0);this.v.set(g,E,x);let R=this.v.distanceTo(e.position),b=Math.min(1,f*o.L/(s*.03),(1-f)*o.L/(s*.03)),M=o.r*a/r*R*Math.max(.02,b),C=y,L=-_;c.matrix.set(C*M,0,L*M,g,0,M,0,E+M*.04,-L*M,0,C*M,x,0,0,0,1),c.matrixWorldNeedsUpdate=!0})}return this.mv.length>0}tick(t,e,n,s,r){if(this.mv.length&&this.drive(t,e,s,r),!this.list.length)return!1;let a=!1;this.sunL.value.copy(at.uSun.value);let o=[],l=s/(2*Math.tan(e.fov*Math.PI/360)),c=Math.min(1,Math.max(.62,Math.min(n,s*1.6)/1100)),h=this.list,u=this.v;for(let x of h){let m=x.x/100,p=-x.y/100;{let v=(R,b)=>Math.max(this.S.ter.heightAt(R,b),at.uSea.value),y=v(m,p),_=y,T=x.s||0;if(T)for(let R=0;R<8;R++)y=Math.max(y,v(m+Math.cos(R*.785)*T*.9,p+Math.sin(R*.785)*T*.9));let w=.001*at.uEx.value,E=Math.min(y*w,_*w+T*.42);x.gy=x.gy===void 0||Math.abs(E-x.gy)>T*2?E:x.gy+(E-x.gy)*Math.min(1,t*6)}u.set(m,x.gy,p),x.dd=u.distanceTo(e.position),u.project(e),x.sx=(u.x*.5+.5)*n,x.sy=(.5-u.y*.5)*s,x.off=u.z>1||Math.abs(u.x)>1.25||Math.abs(u.y)>1.4}let f=[...h].sort((x,m)=>(m===this.sel)-(x===this.sel)||m.w-x.w),d=[];for(let x of f){let m=53*c*x.k*(this.big||1),p=!x.off&&r<(x.max||2600);if(p&&x!==this.sel){for(let b of o)if(Math.hypot(x.sx-b[0],(x.sy-b[1])*1.25)<(m+b[2])*.86){p=!1;break}}p&&o.push([x.sx,x.sy,m]);let v=p?1:0;x.a!==v&&(x.a+=Math.sign(v-x.a)*Math.min(Math.abs(v-x.a),t*3.2),a=!0);let y=x===this.sel?1:0;if(x.b!==y&&(x.b+=Math.sign(y-x.b)*Math.min(Math.abs(y-x.b),t*1.3),a=!0),x.mesh.visible=x.a>.01,!x.mesh.visible)continue;let _=x.a*x.a*(3-2*x.a),T=x.b*x.b*(3-2*x.b),w=m/l*x.dd*(1+T*1.9);w=Math.max(w,.02)*_,x.r=m*(1+T*1.9),x.s=w;let E=Math.cos(x.ry),R=Math.sin(x.ry);x.mesh.matrix.set(E*w,0,R*w,x.x/100,0,w,0,x.gy+w*.05,-R*w,0,E*w,-x.y/100,0,0,0,1),x.mesh.matrixWorldNeedsUpdate=!0,x.n&&x.a>.6&&d.push(x)}let g=d.map(x=>x.n).join("|");if(g!==this.sig){this.sig=g;let x=d.map(p=>({t:p.n,x:p.x,y:p.y,size:p.w>5?17:16,f:"sans",r:-2,w:p.w,prop:p,dy:1,click:()=>this.onpick&&this.onpick(p)})),m=this.S.lab.sets.get("props")||[];this.S.lab.set("props",x);for(let p of this.S.lab.sets.get("props")||[]){let v=m.find(y=>y.prop===p.prop);v&&(p.a=v.a)}a=!0}return a}at(t,e){let n=null,s=1e9;for(let r of this.list)if(r.a>.5&&r.r){let a=e-(r.sy-r.r*.35),o=Math.hypot(t-r.sx,a)/r.r;o<1&&o<s&&(s=o,n=r)}return n}};var cg=`precision highp float;in vec2 v;out vec4 O;uniform mat4 uInv;uniform vec3 uEye,uFogC,uFogC2,uSun;uniform float uNightK,uSpace,uNightG;float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
vec3 lin(vec3 c){return c*c*(c*.305+.682)+c*.0125;}
vec3 tone(vec3 c){c*=1.22;c=c*(1.+c*.28)/(1.+c*.52);c=pow(max(c,0.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12);return clamp(c+(c-.5)*.10*(1.-abs(c-.5)*2.)*2.,0.,1.);}
void main(){vec4 p=uInv*vec4(v,1.,1.);vec3 d=normalize(p.xyz/p.w-uEye);float h=d.y;vec3 c=lin(uFogC);if(h>-.02){float t=smoothstep(-.02,.55,h);c=mix(c,mix(lin(uFogC2),vec3(.10,.26,.50),uNightK),t);c+=vec3(1.,.85,.6)*pow(max(0.,dot(d,uSun)),220.)*1.4*uNightK;}
  if(uSpace>0.){vec3 q=floor(d*190.);float st=hs(q);vec3 f=fract(d*190.)-.5;float s=step(.9972,st)*smoothstep(.42,.0,length(f))*(.35+1.6*fract(st*991.));vec3 sp=vec3(.0015,.003,.008)+vec3(.85,.92,1.)*s;
    vec3 o=uEye+vec3(0.,6371.,0.);float t=max(0.,-dot(o,d)),m=length(o+d*t)-6371.;float g=exp(-max(m,0.)/190.)*(.35+.65*smoothstep(-.5,.6,dot(normalize(o+d*t),uSun)));sp+=vec3(.10,.34,.95)*g*1.1*mix(1.,.3,uNightG)+vec3(.5,.75,1.)*exp(-max(m,0.)/45.)*.35*mix(1.,.2,uNightG);c=mix(c,sp,uSpace);}
  O=vec4(tone(c),1.);}`;function hg(){let t=new Uint8Array(262144),e=(s,r)=>{let a=new Float32Array(s*s),o=r;for(let l=0;l<s*s;l++)o=o*16807%2147483647,a[l]=o/2147483647;return(l,c)=>{let h=l*s/256,u=c*s/256,f=h|0,d=u|0,g=h-f,x=u-d;g=g*g*(3-2*g),x=x*x*(3-2*x);let m=(p,v)=>a[v%s*s+p%s];return(m(f,d)*(1-g)+m(f+1,d)*g)*(1-x)+(m(f,d+1)*(1-g)+m(f+1,d+1)*g)*x}};for(let s=0;s<4;s++){let r=[e(8,11+s*97),e(16,23+s*89),e(32,37+s*83),e(64,41+s*71),e(128,53+s*61)],a=[.3,.26,.2,.14,.1];for(let o=0;o<256;o++)for(let l=0;l<256;l++){let c=0;for(let h=0;h<5;h++)c+=r[h](l,o)*a[h];t[(o*256+l)*4+s]=Math.max(0,Math.min(255,(c-.5)*1.9*255+127.5))}}let n=new Qe(t,256,256);return n.wrapS=n.wrapT=ri,n.magFilter=we,n.minFilter=Oe,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}var uo=class{constructor(t,e,n){this.el=t,this.tier=n.tier;let s=Yn[this.tier];this.r=new Ja({canvas:t,antialias:this.tier!=="low",powerPreference:"high-performance",stencil:!0,preserveDrawingBuffer:!!n.keep}),this.r.outputColorSpace=Be,this.r.autoClear=!1,this.r.info.autoReset=!1,at.uNoise.value=hg();let r=new Qe(new Uint8Array([0,0,0,255]),1,1);r.needsUpdate=!0,at.uNight.value=r,at.uClim.value=r,this.ter=new ja(this.r,{base:n.base||"",tier:this.tier,workers:Math.min(3,Math.max(1,(navigator.hardwareConcurrency||4)-2)),onload:()=>{this.lab.epoch=(this.lab.epoch||0)+1,this.wake()}});let a=(o,l)=>Math.max(at.uSea.value,this.ter.heightAt(o,l))*.001*at.uEx.value;this.cam=new io(t,a),this.lab=new ro(e,(o,l)=>this.ter.heightAt(o,l)),this.lab.epoch=0,this.lab.onfont=()=>this.wake(),this.over=new We,this.sky=new ie(this.ter.fsq.geometry,new Ce({glslVersion:Ie,vertexShader:"in vec3 position;out vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:cg,uniforms:{uInv:{value:new le},uEye:{value:new H},uFogC:at.uFogC,uFogC2:at.uFogC2,uSun:at.uSun,uNightK:{value:1},uSpace:ce.uSpace,uNightG:ce.uNightG},depthTest:!1,depthWrite:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.skyS=new We,this.skyS.add(this.sky),this.globe=new lo,this.cam.globe=this.globe,this.lab.globe=this.globe,this.nightG=ce.uNightG,this.props=new ho(this),this.maxPr=s.pr,this.q=1,this.fps=60,this.last=0,this.tasks=new Set,this.idleWater=this.tier!=="low",this.stopLoop=!1,this.ft=[],new ResizeObserver(()=>this.size()).observe(t.parentElement),this.size(),this.tickB=this.tick.bind(this),requestAnimationFrame(this.tickB)}size(){let t=this.el.parentElement,e=t.clientWidth||2,n=t.clientHeight||2;this.W=e,this.H=n,this.pr=Math.min(devicePixelRatio||1,this.maxPr)*this.q,this.r.setPixelRatio(this.pr),this.r.setSize(e,n,!1),this.cam.cam.aspect=e/n,this.cam.vw=e,this.cam.vh=n;let s=e*this.pr,r=n*this.pr;te.res.value.set(s,r),te.px.value=this.pr,this.wake()}wake(){this.awake=performance.now()}tick(t){if(this.stopLoop)return;requestAnimationFrame(this.tickB);let e=t-this.last,n=performance.now()-(this.awake||0)<500||this.cam.ptr.size||this.cam.fly||this.cam.key.size;if(!(!n&&e<(this.live?30:this.idleWater&&this.near?48:140))&&!document.hidden&&(this.last=t,this.frame(Math.min(.1,e/1e3)),n&&e<400&&!this.ter.active&&(this.ft.push(e),this.ft.length>45))){let s=[...this.ft].sort((a,o)=>a-o),r=s[22];this.ft=[],this.med=r,r>30&&this.q>.62?(this.q=Math.max(.6,this.q*.86),this.size()):r<18.5&&this.q<1&&(this.up=(this.up||0)+1)>4&&(this.q=Math.min(1,this.q*1.1),this.up=0,this.size())}}frame(t){let e=this.cam,n=e.tick(t);{let o=e.c.d,l=Math.max(0,Math.min(1,(o-140)/820)),c=at.uEx0.value*(1+(this.lift??2)*l*l*(3-2*l));at.uEx.value=c,Math.abs(c/(this.exw||1)-1)>.05&&(this.exw=c,this.ter.sunDirty=!0)}e.exk=at.uEx.value,this.globe.tick(t,e.c.d)&&(n=!0),e.apply(),at.uTime.value=(at.uTime.value+t)%3600;let s=e.cam;at.uCam.value.copy(s.position);let r=e.c.d;at.uFog.value.x=Math.max(150,r*4.6+110),at.uFog.value.z=(this.haze??1)*(e.c.p>70?.25:.25+.75*(1-(e.c.p-10)/60))*Math.max(0,Math.min(1,(4200-r)/2600)),this.near=r<260;for(let o of this.tasks)o(t)===!0&&(n=!0);this.r.info.reset(),this.ter.update(s,this.H*this.pr,e.c)&&(n=!0),this.ter.windows(e.c,r)&&(n=!0);let a=this.r;a.setRenderTarget(null),a.clear(),this.sky.material.uniforms.uInv.value.multiplyMatrices(s.matrixWorld,s.projectionMatrixInverse),this.sky.material.uniforms.uEye.value.copy(s.position),a.render(this.skyS,s),(r>90||e.c.p<35)&&a.render(this.globe.scene,s),at.uMapA.value>.002&&a.render(this.ter.scene,s),at.uMapA.value>.5&&(a.render(this.over,s),this.props.tick(t,s,this.W,this.H,r)&&(n=!0),(this.props.list.length||this.props.mv.length)&&a.render(this.props.scene,s)),this.lab.draw(s,this.W,this.H,Math.min(devicePixelRatio||1,2),r,t)&&(n=!0),this.onframe&&this.onframe(r),n&&this.wake()}};var fo=(i,t,e)=>i.querySelectorAll(t).forEach(e),En=Math.PI/180,ug=(i,t)=>{let e=Math.sin((t[1]-i[1])*En/2)**2+Math.cos(i[1]*En)*Math.cos(t[1]*En)*Math.sin((t[0]-i[0])*En/2)**2;return 2*6371*Math.asin(Math.sqrt(e))},kl=[126.98,37.57],fg=[["\uC544\uC2DC\uC544",92,46,0],["\uC720\uB7FD",22,50,0],["\uC544\uD504\uB9AC\uCE74",20,8,0],["\uBD81\uC544\uBA54\uB9AC\uCE74",-102,46,0],["\uB0A8\uC544\uBA54\uB9AC\uCE74",-60,-12,0],["\uC624\uC138\uC544\uB2C8\uC544",134,-25,0],["\uB0A8\uADF9",60,-83,0]],dg=[["\uD0DC\uD3C9\uC591",165,20],["\uC778\uB3C4\uC591",78,-20],["\uB300\uC11C\uC591",-35,22],["\uBD81\uADF9\uD574",150,81]],pg=[["\uC911\uAD6D",106,33],["\uBABD\uACE8",103,47],["\uB7EC\uC2DC\uC544",110,61],["\uC77C\uBCF8",139.6,37.2],["\uC778\uB3C4",79,22]],mg=[["\uBCA0\uC774\uC9D5","\uC911\uAD6D",116.4,39.9],["\uB3C4\uCFC4","\uC77C\uBCF8",139.69,35.69],["\uD558\uB178\uC774","\uBCA0\uD2B8\uB0A8",105.85,21.03],["\uB274\uB378\uB9AC","\uC778\uB3C4",77.21,28.61],["\uC2DC\uB4DC\uB2C8","\uC624\uC2A4\uD2B8\uB808\uC77C\uB9AC\uC544",151.21,-33.87],["\uBAA8\uC2A4\uD06C\uBC14","\uB7EC\uC2DC\uC544",37.62,55.76],["\uD30C\uB9AC","\uD504\uB791\uC2A4",2.35,48.86],["\uCE74\uC774\uB85C","\uC774\uC9D1\uD2B8",31.24,30.04],["\uB274\uC695","\uBBF8\uAD6D",-74,40.71],["\uC0C1\uD30C\uC6B8\uB8E8","\uBE0C\uB77C\uC9C8",-46.63,-23.55]],Zh={n:"\uC138\uACC4 \uC18D \uC704\uCE58",go:async(i,t,e)=>{t.setStyle("sat"),t.season(!0,7),t.S.lift=2;let n=t.S;i.innerHTML='<p>\uC6B0\uB9AC\uB098\uB77C\uB294 \uC9C0\uAD6C\uC5D0\uC11C \uAC00\uC7A5 \uD070 \uB300\uB959\uC778 <b>\uC544\uC2DC\uC544</b>\uC758 \uB3D9\uCABD\uC5D0 \uC788\uB2E4. \uB3D9\uCABD\uC5D0\uB294 \uAC00\uC7A5 \uB113\uC740 \uBC14\uB2E4\uC778 <b>\uD0DC\uD3C9\uC591</b>\uC774 \uC788\uB2E4.</p><button class="act" id="dn">\uC6B0\uB9AC\uB098\uB77C\uAE4C\uC9C0 \uB0B4\uB824\uAC00 \uBCF4\uAE30</button><h2>\uC704\uB3C4\uC640 \uACBD\uB3C4</h2><p>\uC6B0\uB9AC \uAD6D\uD1A0\uB294 <b>\uBD81\uC704 33\uB3C4\uC5D0\uC11C 43\uB3C4</b>, <b>\uB3D9\uACBD 124\uB3C4\uC5D0\uC11C 132\uB3C4</b> \uC0AC\uC774\uC5D0 \uC788\uB2E4. \uC9C0\uAD6C\uC5D0\uC11C\uC758 \uC704\uCE58\uB97C \uC774\uB807\uAC8C \uC22B\uC790\uB85C \uB098\uD0C0\uB0B8\uB2E4.</p><button class="act alt" id="gr" aria-pressed="true">\uC704\uC120\uACFC \uACBD\uC120 \uAC10\uCD94\uAE30</button><h2>\uB2E4\uB978 \uB3C4\uC2DC\uAE4C\uC9C0\uC758 \uAC70\uB9AC</h2><p>\uB3C4\uC2DC\uB97C \uB204\uB974\uBA74 \uC11C\uC6B8\uC5D0\uC11C \uADF8\uACF3\uAE4C\uC9C0 \uAC00\uC7A5 \uC9E7\uC740 \uAE38\uC744 \uADF8\uB9B0\uB2E4.</p><ul class="rows" id="ct"></ul><p class="note">\uC9C0\uAD6C\uBCF8\uC740 \uB04C\uC5B4\uC11C \uB3CC\uB9B4 \uC218 \uC788\uB2E4. \uBE68\uAC04 \uC120\uC740 \uC801\uB3C4\uC640 \uBCF8\uCD08 \uC790\uC624\uC120\uC774\uB2E4. \uAC70\uB9AC\uB294 \uC9C0\uAD6C\uB97C \uACF5 \uBAA8\uC591\uC73C\uB85C \uBCF4\uACE0 \uC148\uD55C \uC5B4\uB9BC\uC774\uB2E4. \uAD6C\uB984\uC740 \uC5B4\uB290 \uB0A0\uC758 \uBAA8\uC2B5\uC774\uB2E4.</p>',t.view({x:0,z:0,d:innerWidth<761?17500:11800,p:86},2600),t.to("gra",ce.uGrat,1,3),n.lab.set("w",[...fg.map(([s,r,a])=>({t:s,n:s,g:[r,a],f:"serif",size:24,space:.2,r:0,min:3800})),...dg.map(([s,r,a])=>({t:s,n:s,g:[r,a],f:"water",size:22,space:.4,r:1,min:3800})),...pg.map(([s,r,a])=>({t:s,n:s,g:[r,a],f:"sans",size:16,r:3,min:3800})),{t:"\uB300\uD55C\uBBFC\uAD6D",n:"\uB300\uD55C\uBBFC\uAD6D",g:[127.8,36.6],f:"serif",size:22,r:-1,min:3e3,badge:"#c8342a",c:"#fff"}]);for(let[s,r,a,o]of mg){let l=Math.round(ug(kl,[a,o])/10)*10,c=fe(`<li><button aria-pressed="false"><i class="rd" style="--k:#ffd23f;box-shadow:0 0 0 2px #8a6a10"></i><b>${s}<br><small style="font-weight:400;font-size:15px">${r}</small></b><span>\uC57D ${Xt(l)}km</span></button></li>`);c.firstChild.onclick=()=>{fo(i,"#ct button",x=>x.setAttribute("aria-pressed",x===c.firstChild)),t.phoneClose&&t.phoneClose(),n.lab.arcs=[{a:kl,b:[a,o]}],n.lab.set("c",[{t:s,n:s,g:[a,o],size:19,r:-1,sub:"\uC57D "+Xt(l)+"km",badge:"#fff4c8",c:"#262b2d",mark:"dot",mc:"#ffd23f",ms:6}]);let h=x=>[Math.cos(x[1]*En)*Math.cos(x[0]*En),Math.cos(x[1]*En)*Math.sin(x[0]*En),Math.sin(x[1]*En)],u=h(kl),f=h([a,o]),d=u.map((x,m)=>x+f[m]),g=Math.hypot(...d);t.view({x:0,z:0,d:(l>7e3?14500:l>3e3?11e3:8200)*(innerWidth<761?1.3:1),p:86},1500),n.globe.face(Math.asin(d[2]/g)/En*.9,Math.atan2(d[1],d[0])/En),n.wake()},q("#ct",i).append(c)}q("#gr",i).onclick=s=>{let r=s.currentTarget.getAttribute("aria-pressed")!=="true";s.currentTarget.setAttribute("aria-pressed",r),s.currentTarget.textContent=r?"\uC704\uC120\uACFC \uACBD\uC120 \uAC10\uCD94\uAE30":"\uC704\uC120\uACFC \uACBD\uC120 \uBCF4\uAE30",t.to("gra",ce.uGrat,r?1:0,4)},q("#dn",i).onclick=()=>{t.slow=4600,t.open("land",1)},await t.base()}},gg=["\uBAA8\uB450","\uC120\uC0AC \uC2DC\uB300","\uC0BC\uAD6D\uACFC \uC2E0\uB77C","\uACE0\uB824","\uC870\uC120","\uC624\uB298\uB0A0"],_s=[["goindol","\uAC15\uD654 \uACE0\uC778\uB3CC",126.4371,37.7736,1,"\uCCAD\uB3D9\uAE30 \uC2DC\uB300","\uB3CC\uC744 \uC138\uC6B0\uACE0 \uADF8 \uC704\uC5D0 \uD070 \uB36E\uAC1C\uB3CC\uC744 \uC5B9\uC740 \uBB34\uB364\uC774\uB2E4. \uACE0\uCC3D, \uD654\uC21C\uC758 \uACE0\uC778\uB3CC\uACFC \uD568\uAED8 \uC720\uB124\uC2A4\uCF54 \uC138\uACC4 \uC720\uC0B0\uC774\uB2E4.",5],["stele","\uAD11\uAC1C\uD1A0\uB300\uC655\uB989\uBE44",126.2141,41.1447,2,"\uACE0\uAD6C\uB824, 414\uB144","\uC7A5\uC218\uC655\uC774 \uC544\uBC84\uC9C0 \uAD11\uAC1C\uD1A0\uB300\uC655\uC758 \uC5C5\uC801\uC744 \uC0C8\uACA8 \uC138\uC6B4 \uBE44\uC11D\uC774\uB2E4. \uB192\uC774\uAC00 6m\uB97C \uB118\uB294\uB2E4. \uC9C0\uAE08\uC740 \uC911\uAD6D \uC9C0\uC548\uC5D0 \uC788\uB2E4.",6],["muryeong","\uBB34\uB839\uC655\uB989",127.1125,36.4609,2,"\uBC31\uC81C","1971\uB144\uC5D0 \uC606 \uBB34\uB364\uC758 \uBB3C\uAE38 \uACF5\uC0AC\uB97C \uD558\uB2E4\uAC00 \uBC1C\uACAC\uD588\uB2E4. \uBCBD\uB3CC\uB85C \uC313\uC740 \uBB34\uB364 \uC548\uC5D0\uC11C \uAE08\uC73C\uB85C \uB9CC\uB4E0 \uAD00 \uAFB8\uBBF8\uAC1C \uAC19\uC740 \uC720\uBB3C\uC774 \uB9CE\uC774 \uB098\uC654\uB2E4.",5],["mireuk","\uC775\uC0B0 \uBBF8\uB975\uC0AC\uC9C0 \uC11D\uD0D1",127.03,36.0124,2,"\uBC31\uC81C, 639\uB144","\uC9C0\uAE08 \uB0A8\uC544 \uC788\uB294 \uC6B0\uB9AC\uB098\uB77C \uC11D\uD0D1 \uAC00\uC6B4\uB370 \uAC00\uC7A5 \uD06C\uACE0 \uC624\uB798\uB418\uC5C8\uB2E4. \uB098\uBB34\uB85C \uB9CC\uB4E0 \uD0D1\uC758 \uBAA8\uC591\uC744 \uB3CC\uB85C \uC62E\uACBC\uB2E4.",6],["cheomseong","\uACBD\uC8FC \uCCA8\uC131\uB300",129.219,35.8347,2,"\uC2E0\uB77C, \uC120\uB355\uC5EC\uC655 \uB54C","\uD558\uB298\uC758 \uBCC4\uC744 \uC0B4\uD53C\uB358 \uACF3\uC73C\uB85C \uC54C\uB824\uC838 \uC788\uB2E4. \uB192\uC774\uB294 \uC57D 9m\uB2E4.",9],["dabo","\uBD88\uAD6D\uC0AC \uB2E4\uBCF4\uD0D1",129.334,35.796,2,"\uD1B5\uC77C \uC2E0\uB77C","\uB3CC\uC744 \uB098\uBB34\uCC98\uB7FC \uAE4E\uACE0 \uC9DC \uB9DE\uCD94\uC5B4 \uB9CC\uB4E0 \uD654\uB824\uD55C \uD0D1\uC774\uB2E4. 10\uC6D0\uC9DC\uB9AC \uB3D9\uC804\uC5D0 \uADF8\uB824\uC838 \uC788\uB2E4.",4],["seokga","\uBD88\uAD6D\uC0AC \uC0BC\uCE35 \uC11D\uD0D1",129.33,35.784,2,"\uD1B5\uC77C \uC2E0\uB77C","\uC11D\uAC00\uD0D1\uC774\uB77C\uACE0\uB3C4 \uD55C\uB2E4. \uD0D1 \uC548\uC5D0\uC11C \uB098\uBB34\uD310\uC73C\uB85C \uCC0D\uC740 \uC624\uB798\uB41C \uBD88\uACBD\uC778 \uBB34\uAD6C\uC815\uAD11\uB300\uB2E4\uB77C\uB2C8\uACBD\uC774 \uB098\uC654\uB2E4.",3],["woljeong","\uC6D4\uC815\uC0AC \uD314\uAC01 \uAD6C\uCE35 \uC11D\uD0D1",128.5929,37.7319,3,"\uACE0\uB824","\uC624\uB300\uC0B0 \uC6D4\uC815\uC0AC\uC5D0 \uC788\uB294 \uC5EC\uB35F \uBAA8 \uD0D1\uC774\uB2E4. \uACE0\uB824 \uC2DC\uB300\uC5D0\uB294 \uC774\uB807\uAC8C \uC5EC\uB7EC \uCE35\uC73C\uB85C \uB192\uC774 \uC19F\uC740 \uD0D1\uC744 \uB9CE\uC774 \uC138\uC6E0\uB2E4.",5],["muryangsu","\uBD80\uC11D\uC0AC \uBB34\uB7C9\uC218\uC804",128.687,36.9989,3,"\uACE0\uB824","\uACE0\uB824 \uC2DC\uB300\uC5D0 \uC9C0\uC740 \uB098\uBB34 \uAC74\uBB3C\uC774\uB2E4. \uAC00\uC6B4\uB370\uAC00 \uBCFC\uB85D\uD55C \uBC30\uD758\uB9BC\uAE30\uB465\uC774 \uC9C0\uBD95\uC744 \uBC1B\uCE5C\uB2E4.",6],["janggyeong","\uD574\uC778\uC0AC \uC7A5\uACBD\uD310\uC804",128.0983,35.8016,4,"\uC870\uC120 \uC804\uAE30","\uACE0\uB824 \uB54C \uB9CC\uB4E0 \uD314\uB9CC\uB300\uC7A5\uACBD\uD310\uC744 \uBCF4\uAD00\uD558\uB294 \uAC74\uBB3C\uC774\uB2E4. \uBC14\uB78C\uC774 \uC798 \uD1B5\uD558\uB3C4\uB85D \uCC3D\uC758 \uD06C\uAE30\uB97C \uC704\uC544\uB798\uB85C \uB2E4\uB974\uAC8C \uB0C8\uB2E4. \uC720\uB124\uC2A4\uCF54 \uC138\uACC4 \uC720\uC0B0\uC774\uB2E4.",6],["geunjeong","\uACBD\uBCF5\uAD81 \uADFC\uC815\uC804",126.977,37.5786,4,"\uC870\uC120, 1395\uB144","\uB098\uB77C\uC758 \uD070 \uD589\uC0AC\uB97C \uC5F4\uB358 \uACBD\uBCF5\uAD81\uC758 \uC73C\uB738 \uAC74\uBB3C\uC774\uB2E4. \uC784\uC9C4\uC65C\uB780 \uB54C \uBD88\uD0D4\uACE0, \uC9C0\uAE08 \uAC74\uBB3C\uC740 1867\uB144\uC5D0 \uB2E4\uC2DC \uC9C0\uC740 \uAC83\uC774\uB2E4.",10],["sungnye","\uC22D\uB840\uBB38",126.9753,37.56,4,"\uC870\uC120, 1398\uB144","\uD55C\uC591 \uB3C4\uC131\uC758 \uB0A8\uCABD \uD070\uBB38\uC774\uB77C \uB0A8\uB300\uBB38\uC774\uB77C\uACE0\uB3C4 \uD55C\uB2E4. 2008\uB144\uC5D0 \uBD88\uC5D0 \uD0D4\uC9C0\uB9CC 2013\uB144\uC5D0 \uB418\uC0B4\uB838\uB2E4.",4],["hwaseong","\uC218\uC6D0 \uD654\uC131 \uC7A5\uC548\uBB38",127.0145,37.2888,4,"\uC870\uC120, 1796\uB144","\uC815\uC870\uAC00 \uC313\uC740 \uC131\uC758 \uBD81\uCABD \uBB38\uC774\uB2E4. \uC815\uC57D\uC6A9\uC774 \uB9CC\uB4E0 \uAC70\uC911\uAE30\uB85C \uBB34\uAC70\uC6B4 \uB3CC\uC744 \uB4E4\uC5B4 \uC62C\uB838\uB2E4. \uC720\uB124\uC2A4\uCF54 \uC138\uACC4 \uC720\uC0B0\uC774\uB2E4.",7],["gwanghan","\uB0A8\uC6D0 \uAD11\uD55C\uB8E8",127.3794,35.403,4,"\uC870\uC120","\uCD98\uD5A5\uC804\uC758 \uBC30\uACBD\uC774 \uB41C \uB204\uAC01\uC774\uB2E4. \uC815\uC720\uC7AC\uB780 \uB54C \uBD88\uD0C4 \uAC83\uC744 1626\uB144\uC5D0 \uB2E4\uC2DC \uC9C0\uC5C8\uB2E4. \uC55E \uC5F0\uBABB\uC5D0\uB294 \uC624\uC791\uAD50\uAC00 \uB193\uC5EC \uC788\uB2E4.",9],["hahoe","\uC548\uB3D9 \uD558\uD68C\uB9C8\uC744",128.5183,36.5389,4,"\uC870\uC120","\uB099\uB3D9\uAC15\uC774 \uB9C8\uC744\uC744 \uD06C\uAC8C \uAC10\uC2F8\uACE0 \uD750\uB978\uB2E4. \uAE30\uC640\uC9D1\uACFC \uCD08\uAC00\uC9D1\uC774 \uC61B \uBAA8\uC2B5\uB300\uB85C \uB0A8\uC544 \uC788\uACE0 \uC0AC\uB78C\uB4E4\uC774 \uC9C0\uAE08\uB3C4 \uC0B0\uB2E4. \uC720\uB124\uC2A4\uCF54 \uC138\uACC4 \uC720\uC0B0\uC774\uB2E4.",8],["turtle","\uAC70\uBD81\uC120\uACFC \uD55C\uC0B0\uB3C4",128.47,34.79,4,"\uC870\uC120, 1592\uB144","\uC774\uC21C\uC2E0\uC774 \uC774\uB048 \uC218\uAD70\uC774 \uD55C\uC0B0\uB3C4 \uC55E\uBC14\uB2E4\uC5D0\uC11C \uC77C\uBCF8 \uC218\uAD70\uC744 \uD06C\uAC8C \uC774\uACBC\uB2E4. \uAC70\uBD81\uC120\uC758 \uC815\uD655\uD55C \uBAA8\uC2B5\uC740 \uC804\uD558\uC9C0 \uC54A\uC544\uC11C \uC774 \uBAA8\uD615\uC740 \uCD94\uC815\uC774\uB2E4.",8],["harubang","\uC81C\uC8FC \uB3CC\uD558\uB974\uBC29",126.5215,33.5135,4,"\uC870\uC120","\uC81C\uC8FC\uC758 \uC131\uBB38 \uC55E\uC5D0 \uC138\uC6E0\uB358 \uB3CC \uC870\uAC01\uC774\uB2E4. \uAD6C\uBA4D\uC774 \uB9CE\uC740 \uD604\uBB34\uC554\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uB2E4.",8],["gyeore","\uB3C5\uB9BD\uAE30\uB150\uAD00 \uACA8\uB808\uC758 \uD0D1",127.2231,36.7836,5,"1987\uB144","\uB3C5\uB9BD\uC6B4\uB3D9\uC758 \uC5ED\uC0AC\uB97C \uC54C\uB9AC\uB294 \uB3C5\uB9BD\uAE30\uB150\uAD00 \uC55E\uC5D0 \uC11C \uC788\uB2E4. \uD558\uB298\uB85C \uB0A0\uC544\uC624\uB974\uB294 \uC0C8\uC758 \uB0A0\uAC1C\uC640 \uAE30\uB3C4\uD558\uB294 \uC190\uC744 \uB098\uD0C0\uB0B8\uB2E4.",4],["tower","\uB0A8\uC0B0\uC11C\uC6B8\uD0C0\uC6CC",126.9883,37.5512,5,"\uC624\uB298\uB0A0","\uC11C\uC6B8 \uB0A8\uC0B0 \uAF2D\uB300\uAE30\uC5D0 \uC11C \uC788\uB294 \uD0D1\uC774\uB2E4. \uD0D1\uC758 \uB192\uC774\uB294 \uC57D 237m\uC774\uACE0, \uBC29\uC1A1 \uC804\uD30C\uB97C \uBCF4\uB0B4\uBA74\uC11C \uC804\uB9DD\uB300\uB85C\uB3C4 \uC4F4\uB2E4.",3],["nuri","\uB098\uB85C\uC6B0\uC8FC\uC13C\uD130\uC640 \uB204\uB9AC\uD638",127.5351,34.4319,5,"2022\uB144 \uBC1C\uC0AC \uC131\uACF5","\uC804\uB0A8 \uACE0\uD765\uC758 \uC6B0\uC8FC\uC13C\uD130\uB2E4. \uC6B0\uB9AC \uAE30\uC220\uB85C \uB9CC\uB4E0 \uB85C\uCF13 \uB204\uB9AC\uD638\uAC00 \uC774\uACF3\uC5D0\uC11C \uC704\uC131\uC744 \uC2E3\uACE0 \uC6B0\uC8FC\uB85C \uB0A0\uC544\uC62C\uB790\uB2E4.",8]].map(([i,t,e,n,s,r,a,o])=>({m:i,n:t,lo:e,la:n,g:s,age:r,d:a,w:o,ry:-.45}));function xg(i,t){let e=t.S;e.props.sel=e.props.list.find(r=>r.n===i.n)||null,t.view({x:i.x/100,z:-i.y/100,d:13,h:-18,p:24},2300),t.pop(null);let n=t.seq,s=t.tourK=(t.tourK||0)+1;t.play=r=>{let a=e.cam;return s!==t.tourK||n!==t.seq?!1:a.fly?!0:a.ptr.size||a.key.size||a.c.d>40?(t.play=null,!1):(a.t.h+=r*7,a.c.h=a.t.h,!0)}}var Jh={id:"heritage",n:"\uBB38\uD654 \uC720\uC0B0",title:"3D \uBB38\uD654\uC720\uC0B0",color:"#a5472f",subs:[{n:"\uBB38\uD654\uC720\uC0B0",go:async(i,t,e)=>{t.setStyle("sat"),t.season(!0,7),t.view({x:15,z:205,d:900,p:54});let n=0,s=null;for(let d of _s)Object.assign(d,t.tools.xy(d.lo,d.la));i.innerHTML=`<p>\uC6B0\uB9AC \uC870\uC0C1\uC774 \uB0A8\uAE34 \uBB38\uD654\uC720\uC0B0\uC744 \uC81C\uC790\uB9AC\uC5D0 \uC138\uC6E0\uB2E4. \uBAA8\uD615\uC774\uB098 \uC774\uB984\uC744 \uB204\uB974\uBA74 \uAC00\uAE4C\uC774 \uB0A0\uC544\uAC04\uB2E4.</p><div id="card"></div><button class="act" id="tour">\uC2DC\uB300 \uC21C\uC11C\uB300\uB85C \uB458\uB7EC\uBCF4\uAE30</button><div class="chips" id="ag">${gg.map((d,g)=>`<button data-k="${g}" aria-pressed="${!g}">${d}</button>`).join("")}</div><ul class="rows" id="hl"></ul><p class="note">\uBAA8\uD615\uC740 \uC0DD\uAE40\uC0C8\uB97C \uC54C\uC544\uBCF4\uAE30 \uC27D\uAC8C \uB2E8\uC21C\uD558\uAC8C \uB9CC\uB4E4\uC5C8\uB2E4. \uC9C0\uB3C4 \uC704\uC5D0\uC11C \uC798 \uBCF4\uC774\uB3C4\uB85D \uC2E4\uC81C\uBCF4\uB2E4 \uC544\uC8FC \uD06C\uAC8C \uC138\uC6E0\uB2E4. \uC5F0\uB3C4\uC640 \uC124\uBA85\uC740 \uAD6D\uAC00\uC720\uC0B0\uCCAD \uC790\uB8CC\uC640 \uCD08\uB4F1 \uC0AC\uD68C \uAD50\uACFC\uC11C\uC5D0 \uB098\uC624\uB294 \uB0B4\uC6A9\uC5D0 \uB9DE\uCD94\uC5C8\uB2E4.</p>`;let r=()=>_s.filter(d=>!n||d.g===n),a=d=>{q("#card",i).innerHTML=d?`<h2 style="margin-top:0;font-size:24px">${d.n}</h2><p style="color:var(--c);font-weight:600;margin-bottom:4px">${d.age}</p><p>${d.d}</p><button class="act alt" id="bk">\uC804\uAD6D \uC9C0\uB3C4\uB85C \uB3CC\uC544\uAC00\uAE30</button>`:"",d&&(q("#pageIn").scrollTop=0,q("#bk",i).onclick=()=>{c(),o(null)}),fo(i,"#hl button",g=>g.setAttribute("aria-pressed",!!d&&g.dataset.n===d.n))},o=d=>{s=d,a(d),d?xg(d,t):(t.S.props.sel=null,t.play=null,t.view({x:15,z:205,d:900,p:54}))},l=0,c=()=>{clearTimeout(l),l=0,q("#tour",i)&&(q("#tour",i).textContent="\uC2DC\uB300 \uC21C\uC11C\uB300\uB85C \uB458\uB7EC\uBCF4\uAE30")},h=()=>{t.S.props.set("h",r()),q("#hl",i).innerHTML="";for(let d of r()){let g=fe(`<li><button data-n="${d.n}" aria-pressed="false"><b>${d.n}</b><span>${d.age.split(",")[0]}</span></button></li>`);g.firstChild.onclick=()=>{c(),o(d)},q("#hl",i).append(g)}fo(i,"#ag button",d=>d.setAttribute("aria-pressed",+d.dataset.k===n))};h(),t.S.props.onpick=d=>{c(),o(_s.find(g=>g.n===d.n))},fo(i,"#ag button",d=>d.onclick=()=>{c(),n=+d.dataset.k,h(),o(null)}),q("#tour",i).onclick=()=>{if(l){c();return}let d=r(),g=0;q("#tour",i).textContent="\uB458\uB7EC\uBCF4\uAE30 \uBA48\uCD94\uAE30";let x=()=>{if(e()){if(g>=d.length){c(),o(null);return}o(d[g++]),l=setTimeout(x,11e3)}};x()};let[u,f]=await Promise.all([t.base(),t.need("place")]);e()&&(t.showLines({nation:.6,sido:.35}),t.S.lab.set("s",f.sea.filter(d=>d.r===1).map(d=>({t:d.n,x:d.x,y:d.y,f:"water",size:26,space:.5,r:1,min:160}))))}}]},Kh={\uCCA0\uAC15:"steel",\uC790\uB3D9\uCC28:"car",\uC870\uC120:"ship",\uC11D\uC720\uD654\uD559:"oil",\uBC18\uB3C4\uCCB4:"chip",\uC804\uC790:"elec",\uAE30\uACC4:"gear",\uC5F0\uAD6C:"lab",\uD56D\uACF5:"air"},jh={gojoseon:["goindol"],baekje4:["stele","muryeong"],goguryeo5:["stele"],silla6:["cheomseong","mireuk"],nambuk:["dabo"],goryeo:["woljeong","muryangsu"],joseon:["geunjeong","hwaseong","janggyeong"],imjin:["turtle"],war:[]},Yh=(i,t)=>{let e=i.map(r=>{let a=[];for(let o=0;o<r.length;o+=2)a.push([r[o]/100,-r[o+1]/100]);return a}).filter(r=>r.length>5),n=[t],s=[];for(;e.length;){let r=n[n.length-1],a=0,o=1e9,l=!1;if(e.forEach((h,u)=>{let f=Math.hypot(h[0][0]-r[0],h[0][1]-r[1]),d=Math.hypot(h[h.length-1][0]-r[0],h[h.length-1][1]-r[1]);f<o&&(o=f,a=u,l=!1),d<o&&(o=d,a=u,l=!0)}),s.length&&o>25)break;let c=e.splice(a,1)[0];l&&c.reverse(),s.push(...c),n=c}return s};function Qh(i,t,e){let n=(a,o)=>{let l=i.tools.xy(a,o);return[l.x/100,-l.y/100]},s=[],r=a=>t.rail.find(o=>o.n===a);if(e.hs){let a=r("\uACBD\uBD80\uACE0\uC18D\uC120"),o=r("\uD638\uB0A8\uACE0\uC18D\uC120");s.push({m:"train",path:Yh(a.l,n(126.9,37.45)),n:4,r:25,v:1.5}),s.push({m:"train",path:Yh(o.l,n(127.3,36.6)),n:2,r:25,v:1.5})}if(e.air){let a=[[[126.79,37.56],[126.49,33.51],3],[[128.94,35.18],[126.49,33.51],1],[[126.44,37.46],[133.5,35.4],1],[[126.44,37.46],[121.5,38.6],1],[[126.79,37.56],[128.94,35.18],1],[[127.5,36.72],[126.49,33.51],1],[[126.44,37.46],[130.5,42.2],1]];for(let[o,l,c]of a)s.push({m:"plane",path:[n(...o),n(...l)],n:c,r:21,v:2.2,alt:.07})}if(e.port){let a=[[[129.08,35.05],[128.6,34.5],[127.2,33.9],[126.55,33.56]],[[126.36,34.74],[126.2,34.45],[126.45,33.56]],[[129.1,35.05],[129.9,34.6],[131.2,35.9],[133.6,36.9]],[[126.5,37.35],[125.6,37.1],[123.6,37.6],[121.8,37.9]],[[129,37.76],[130.8,37.53]],[[127.72,34.7],[127.9,34.2],[127.2,33],[125.2,32.2]]];for(let o of a)s.push({m:"boat",path:o.map(l=>n(...l)),n:1,r:22,v:.55})}i.S.props.move("t",s),i.S.live=s.length>0}var Hl={\uC11C\uC6B8:"#d9534a",\uC778\uCC9C:"#5a9bb5",\uACBD\uAE30:"#e3b34c",\uAC15\uC6D0:"#7fa65a",\uCDA9\uBD81:"#d58a5b",\uCDA9\uB0A8:"#6fa3a0",\uB300\uC804:"#b0567a",\uC138\uC885:"#e0c56a",\uC804\uBD81:"#8f79b5",\uC804\uB0A8\uAD11\uC8FC:"#79a94f",\uACBD\uBD81:"#6d93c4",\uB300\uAD6C:"#cf6b52",\uC6B8\uC0B0:"#c58ab0",\uBD80\uC0B0:"#4f8f8a",\uACBD\uB0A8:"#dba04a",\uC81C\uC8FC:"#5fae8c"},vg=["#c9b79a","#b9b6a0","#c4bca6","#b5b0a2"],_e=(i,t,e)=>i.querySelectorAll(t).forEach(e),De=(i,t)=>(i.innerHTML=t,i),se=(i,t,e,n={})=>({t:i,n:i,x:t,y:e,...n}),po=(i,t={})=>[...i.sido.map(e=>se(e.s==="\uC804\uB0A8\uAD11\uC8FC"?"\uC804\uB0A8\uAD11\uC8FC":e.s,...e.c,{size:21,r:1,f:"serif",w:e.a>3e3?3:1,min:120,max:e.a<1200?620:1700,click:"",...t})),...t.nk===!1?[]:i.kp.map(e=>se(e.n,...e.c,{size:17,r:3,f:"serif",min:120,max:1e3,cd:"#e9e2cf"}))],mo=(i,t={})=>i.sgg.map(e=>se(e.n,...e.c,{size:16,r:4,w:e.a/1e3,max:e.a<60?75:e.a<200?190:e.a<450?330:520,...t})),$e=(i,t)=>i.sea.filter(e=>!t||e.r===1).map(e=>se(e.n,e.x,e.y,{f:"water",size:e.r===1?28:18,space:e.r===1?.5:.12,r:e.r===1?0:3,max:e.r===1?2600:e.r===2?800:120,min:e.r===1?160:0})),go=i=>i.isle.map(t=>se(t.n,t.x,t.y,{size:t.r===1?18:15,r:t.r+1,max:t.r===1?1800:t.r===2?420:150,f:"serif"})),xo=(i,t={})=>i.peak.map(e=>se(e.n,e.x,e.y,{sub:Xt(e.h)+"m",mark:"peak",mc:"#7a4a2a",ms:5,size:e.r===1?18:16,r:e.r+1,w:e.h,max:e.r===1?1700:e.r===2?760:330,click:e.d,info:`\uB192\uC774 ${Xt(e.h)}m`,...t})),_g=i=>i.main.map(t=>{let e=t.l.reduce((r,a)=>a.length>r.length?a:r,t.l[0]),n=(e.length>>2)*2,s=/^(압록강|두만강|대동강|한강|낙동강|금강|영산강|섬진강)$/.test(t.n);return se(t.n,e[n],e[n+1],{f:"water",size:s?19:16,r:s?2:4,max:s?1300:420})}),yg=(i,t)=>{let e=i.main.find(n=>n.n===t);return e.l.reduce((n,s)=>s.length>n.length?s:n,e.l[0])},tu=(i,t)=>{let e=[];for(let r=0;r<i.length;r+=2)e.push([i[r]/100,-i[r+1]/100]);let n=[e[0]],s=0;for(let r=1;r<e.length;r++){let[a,o]=[e[r-1],e[r]],l=Math.hypot(o[0]-a[0],o[1]-a[1]);for(;s+l>=t;){let c=(t-s)/l;a=[a[0]+(o[0]-a[0])*c,a[1]+(o[1]-a[1])*c],n.push(a),l=Math.hypot(o[0]-a[0],o[1]-a[1]),s=0}s+=l}n.push(e[e.length-1]);for(let r=0;r<4;r++)for(let a=1;a<n.length-1;a++)n[a]=[(n[a-1][0]+2*n[a][0]+n[a+1][0])/4,(n[a-1][1]+2*n[a][1]+n[a+1][1])/4];return n};function Mg(i,{bars:t,line:e,bl:n,ll:s,color:r,cl:a,lab:o}){let l=Math.min(2,devicePixelRatio||1),c=i.clientWidth||290,h=210;i.width=c*l,i.height=h*l,i.style.height=h+"px";let u=i.getContext("2d");u.scale(l,l);let f=34,d=34,g=26,x=24,m=(c-f-d)/12,p=h-g-x,v='500 13px "IBM Plex Sans KR",sans-serif';u.font=v,u.fillStyle="#5a5f5c";let y=500,_=-20,T=30;u.strokeStyle="#d9cfb6",u.lineWidth=1;for(let w=0;w<=5;w++){let E=g+p*w/5;u.beginPath(),u.moveTo(f,E+.5),u.lineTo(c-d,E+.5),u.stroke(),u.textAlign="right",u.fillStyle=a,u.fillText(T-10*w,f-6,E+4),u.textAlign="left",u.fillStyle=r,u.fillText(y-100*w,c-d+5,E+4)}u.textAlign="left",u.fillStyle=a,u.fillText("\uAE30\uC628(\u2103)",2,13),u.textAlign="right",u.fillStyle=r,u.fillText("\uAC15\uC218\uB7C9(mm)",c-2,13),u.fillStyle=r,t.forEach((w,E)=>{let R=Math.min(1,w/y)*p;u.fillRect(f+m*E+m*.2,g+p-R,m*.6,R)}),u.strokeStyle=a,u.lineWidth=2.6,u.lineJoin="round",u.beginPath(),e.forEach((w,E)=>u.lineTo(f+m*(E+.5),g+p*(T-w)/(T-_))),u.stroke(),u.fillStyle=a,e.forEach((w,E)=>{u.beginPath(),u.arc(f+m*(E+.5),g+p*(T-w)/(T-_),3.6,0,7),u.fill()}),u.fillStyle="#5a5f5c",u.textAlign="center";for(let w=0;w<12;w++)u.fillText(w+1,f+m*(w+.5),h-7)}var Vl=(i,t,e,n,s,r,a)=>`<div class="rng"><label for="${i}">${t}</label><output id="${i}O">${a(r)}</output><input id="${i}" type="range" min="${e}" max="${n}" step="${s}" value="${r}"></div>`,di=i=>rr.setStyle(rr.userStyle&&["sat","land"].includes(i)&&["sat","land","relief","night"].includes(rr.userStyle)?rr.userStyle:i);var ar=[{id:"land",n:"\uAD6D\uD1A0",title:"\uC6B0\uB9AC \uAD6D\uD1A0",color:"#2f6f9f",subs:[Zh,{n:"\uC704\uCE58",go:async(i,t,e)=>{di("sat"),t.season(!0,7),t.view({x:20,z:10,d:1700,p:62},t.slow||1700),t.slow=0,De(i,'<p>\uC6B0\uB9AC \uAD6D\uD1A0\uB294 \uC544\uC2DC\uC544 \uB300\uB959\uC758 \uB3D9\uCABD \uB05D\uC5D0 \uC788\uB2E4. \uBD81\uCABD\uC740 \uB300\uB959\uACFC \uC774\uC5B4\uC9C0\uACE0, \uB3D9\uCABD\uACFC \uC11C\uCABD\uACFC \uB0A8\uCABD\uC740 \uBC14\uB2E4\uB85C \uB458\uB7EC\uC2F8\uC5EC \uC788\uB2E4.</p><p>\uC774\uB807\uAC8C \uC138 \uBA74\uC774 \uBC14\uB2E4\uC778 \uB545\uC744 <b>\uBC18\uB3C4</b>\uB77C\uACE0 \uD55C\uB2E4.</p><h2>\uAD6D\uD1A0\uC758 \uB124 \uB05D</h2><ul class="rows" id="ex"></ul><button class="act" id="fly">\uB124 \uB05D\uC744 \uCC28\uB840\uB85C \uB0A0\uC544\uAC00\uAE30</button><p class="note">\uB124 \uB05D\uC758 \uACBD\uC704\uB3C4\uB294 \uAD6D\uD1A0\uC9C0\uB9AC\uC815\uBCF4\uC6D0 \uC790\uB8CC\uB97C \uB530\uB978\uB2E4. \uC9C0\uB3C4\uB97C \uB204\uB974\uBA74 \uADF8 \uC790\uB9AC\uC758 \uB192\uC774\uC640 \uACBD\uC704\uB3C4\uAC00 \uB098\uC628\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place")]);if(!e())return;t.showLines({nation:1}),t.S.lab.set("s",[...$e(s),...go(s).filter(o=>!/마라도|독도|비단섬/.test(o.t)),...s.peak.filter(o=>o.r===1).map(o=>se(o.n,o.x,o.y,{sub:Xt(o.h)+"m",mark:"peak",mc:"#fff",size:16,r:3,max:900,click:o.d}))]),t.S.lab.set("n",[se("\uB300\uD55C\uBBFC\uAD6D",4500,-14500,{f:"serif",size:30,space:.3,r:0,min:500}),se("\uC911\uAD6D",-52e3,32e3,{f:"serif",size:24,space:.4,r:1,min:350}),se("\uC77C\uBCF8",45e3,-42e3,{f:"serif",size:24,space:.4,r:1,min:350}),se("\uB7EC\uC2DC\uC544",5e4,62e3,{f:"serif",size:22,space:.3,r:1,min:350})]),t.S.lab.set("e",s.ext.map(o=>se(o.n,o.x,o.y,{sub:o.t,mark:"dot",mc:"#e8543a",size:18,r:0,ms:6,force:1,click:o.d,info:o.t})));let r={"\uB3D9\uCABD \uB05D":{d:9,p:24,h:-30},"\uC11C\uCABD \uB05D":{d:40,p:40,h:0},"\uB0A8\uCABD \uB05D":{d:16,p:26,h:-20},"\uBD81\uCABD \uB05D":{d:60,p:40,h:10}},a=(o,l)=>{t.at(o,r[o.n].d,r[o.n].h,r[o.n].p,l),t.pop({n:o.n+", "+o.d,d:o.t,x:o.x,y:o.y})};for(let o of s.ext){let l=fe(`<li><button><i class="rd" style="--k:#e8543a"></i><b>${o.n}<br>${o.d}</b><span>${o.t.replace("\uB3D9\uACBD ","\uB3D9\uACBD ").replace("\uBD81\uC704 ","\uBD81\uC704 ")}</span></button></li>`);l.firstChild.onclick=()=>a(o),q("#ex",i).append(l)}q("#fly",i).onclick=()=>{let o=0,l=()=>{e()&&(o<4?(a(s.ext[o++],2600),setTimeout(l,6800)):t.view({x:20,z:-10,d:1900,p:72},2600))};l()}}},{n:"\uC601\uC5ED",go:async(i,t,e)=>{di("sat"),t.season(!0,7),t.view({x:40,z:200,d:1050,p:64}),De(i,'<p>\uD55C \uB098\uB77C\uC758 \uD798\uC774 \uBBF8\uCE58\uB294 \uACF3\uC744 <b>\uC601\uC5ED</b>\uC774\uB77C\uACE0 \uD55C\uB2E4. \uC601\uC5ED\uC740 \uC601\uD1A0, \uC601\uD574, \uC601\uACF5\uC73C\uB85C \uC774\uB8E8\uC5B4\uC9C4\uB2E4.</p><div class="key"><div><i style="background:#e8c04a"></i>\uC601\uD1A0: \uB545</div><div><i style="background:#58b7e8"></i>\uC601\uD574: \uB545\uC5D0 \uC787\uB2FF\uC740 \uBC14\uB2E4</div><div><i style="background:linear-gradient(#dff1fb,#9ecbe6)"></i>\uC601\uACF5: \uC601\uD1A0\uC640 \uC601\uD574 \uC704\uC758 \uD558\uB298</div></div><p>\uC601\uD574\uB294 \uBCF4\uD1B5 \uBC14\uB2F7\uAC00\uC5D0\uC11C <b>12\uD574\uB9AC</b>(\uC57D 22km)\uAE4C\uC9C0\uB2E4. \uC11C\uD574\uC548\uACFC \uB0A8\uD574\uC548\uC740 \uC12C\uC774 \uB9CE\uC544\uC11C, \uAC00\uC7A5 \uBC14\uAE65 \uC12C\uC744 \uC774\uC740 \uC120\uC5D0\uC11C\uBD80\uD130 \uC7B0\uB2E4.</p><div class="two"><button class="act alt" data-k="d">\uB3C5\uB3C4\uC758 \uC601\uD574</button><button class="act alt" data-k="w">\uC11C\uD574\uC548 \uC12C\uB4E4</button></div><p>\uB0A8\uD55C \uB545\uC740 \uC57D 10\uB9CC km\xB2, \uB0A8\uD55C\uACFC \uBD81\uD55C\uC744 \uB354\uD558\uBA74 \uC57D 22\uB9CC km\xB2\uB2E4.</p><p class="note">\uC601\uD574\uC758 \uBAA8\uC591\uC740 \uC624\uBC84\uCD94\uC5B4 \uC9C0\uB3C4(2026\uB144 12\uC6D4)\uB97C \uC37C\uB2E4. \uBD81\uD55C\uC758 \uC601\uD574\uB294 \uC5B4\uB9BC\uC774\uB2E4.</p>');let[n,s,r]=await Promise.all([t.base(),t.need("place"),t.need("nation")]);e()&&(t.fill("sea",()=>new wn([...r.sea.KR.map(a=>({r:[a],k:"KR"})),...r.sea.KP.map(a=>({r:[a],k:"KP"}))])),t.line("mari",()=>new te(r.mari,{color:"#a9dcf5",width:2.2,dash:[9,5.5,300],flat:!0,lift:.004})),t.to("fs",at.uFillSea,1,3),t.showFill("sea",a=>a.k==="KR"?["#4fb4ea",.5]:["#8fb3c5",.36],"sido",a=>a.s?["#ecc04a",.5]:["#cdbf94",.36]),t.showLines({nation:1,mari:1}),t.S.lab.set("s",[...$e(s),...go(s)]),_e(i,"[data-k]",a=>a.onclick=()=>a.dataset.k==="d"?t.at(s.isle.find(o=>o.n==="\uB3C5\uB3C4"),110,0,48):t.at({x:-14e3,y:-34e3},330,0,55)))}},{n:"\uBC24 \uBD88\uBE5B",go:async(i,t,e)=>{t.setStyle("night"),t.view({x:10,z:20,d:1060,p:66}),De(i,'<p>\uC778\uACF5\uC704\uC131\uC774 \uBC24\uC5D0 \uCC0D\uC740 \uD55C\uBC18\uB3C4\uB2E4. \uC0AC\uB78C\uC774 \uB9CE\uC774 \uC0B4\uACE0 \uACF5\uC7A5\uC774 \uB9CE\uC740 \uACF3\uC77C\uC218\uB85D \uBC1D\uB2E4.</p><p>\uC218\uB3C4\uAD8C\uACFC \uBD80\uC0B0 \uB458\uB808\uAC00 \uAC00\uC7A5 \uBC1D\uB2E4. \uD734\uC804\uC120 \uBD81\uCABD\uC740 \uD3C9\uC591\uC744 \uBE7C\uBA74 \uAC70\uC758 \uC5B4\uB461\uB2E4. \uD734\uC804\uC120\uC740 \uCCA0\uCC45\uC744 \uB530\uB77C \uCF20 \uBD88\uBE5B \uB54C\uBB38\uC5D0 \uD55C \uC904\uB85C \uC774\uC5B4\uC838 \uBCF4\uC778\uB2E4.</p><div class="two"><button class="act alt" data-k="s">\uC218\uB3C4\uAD8C</button><button class="act alt" data-k="d">\uD734\uC804\uC120</button><button class="act alt" data-k="p">\uD3C9\uC591</button><button class="act alt" data-k="b">\uBD80\uC0B0</button></div><h2>\uC0DD\uAC01\uD574 \uBCF4\uAE30</h2><p>\uB0A8\uD55C\uACFC \uBD81\uD55C\uC758 \uBC24 \uBC1D\uAE30\uB294 \uC65C \uC774\uB807\uAC8C \uB2E4\uB97C\uAE4C? \uC778\uAD6C \uB2E8\uC6D0\uC758 3D \uAE30\uB465\uACFC \uACAC\uC8FC\uC5B4 \uBCF4\uC790.</p><p class="note">\uBBF8\uAD6D \uD574\uC591\uB300\uAE30\uCCAD \uC704\uC131(VIIRS)\uC774 2025\uB144 10\uC6D4\uBD80\uD130 12\uC6D4\uAE4C\uC9C0 \uCC0D\uC740 \uC0AC\uC9C4\uC5D0\uC11C \uAD6C\uB984\uC744 \uBE7C\uACE0 \uD569\uCCE4\uB2E4. \uD55C \uC810\uC758 \uD06C\uAE30\uB294 \uC57D 1km\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place")]);if(!e())return;t.S.lab.set("s",[...$e(s,1),...n.sido.filter(a=>/서울|부산|대구|대전|제주/.test(a.s)).map(a=>se(a.s,...a.c,{f:"serif",size:18,r:1})),se("\uD3C9\uC591",-15100,11700,{f:"serif",size:18,r:1})]);let r={s:{x:-45,z:40,d:170,p:40},d:{x:20,z:-30,d:330,p:38,h:-15},p:{x:-151,z:-117,d:180,p:45},b:{x:135,z:310,d:170,p:42}};_e(i,"[data-k]",a=>a.onclick=()=>t.view(r[a.dataset.k]))}}]},{id:"relief",n:"\uC9C0\uD615",title:"\uC6B0\uB9AC\uB098\uB77C\uC758 \uC9C0\uD615",color:"#567a35",subs:[{n:"\uC0B0\uB9E5",go:async(i,t,e)=>{t.setStyle("relief"),t.view({x:20,z:0,d:1650,p:66}),De(i,'<p>\uC6B0\uB9AC\uB098\uB77C\uB294 \uB545\uC758 \uC57D 70%\uAC00 \uC0B0\uC774\uB2E4. \uB192\uC740 \uC0B0\uC740 \uBD81\uCABD\uACFC \uB3D9\uCABD\uC5D0 \uB9CE\uB2E4. \uADF8\uB798\uC11C \uB545\uC774 <b>\uB3D9\uCABD\uC740 \uB192\uACE0 \uC11C\uCABD\uC740 \uB0AE\uB2E4</b>.</p><button class="act" id="cut">\uC11C\uCABD\uC5D0\uC11C \uB3D9\uCABD\uC73C\uB85C \uC798\uB77C \uBCF4\uAE30</button><h2>\uC0B0\uB9E5</h2><ul class="rows" id="rg"></ul><p class="note">\uC0B0\uB9E5\uC740 \uC5EC\uB7EC \uC0B0\uC774 \uC904\uC9C0\uC5B4 \uC120 \uBAA8\uC591\uC744 \uD06C\uAC8C \uBB36\uC740 \uC774\uB984\uC774\uB2E4. \uAD50\uACFC\uC11C\uC5D0 \uB098\uC624\uB294 \uC774\uB984\uC744 \uB530\uB974\uACE0, \uC120\uC740 \uBD09\uC6B0\uB9AC\uC640 \uBD09\uC6B0\uB9AC \uC0AC\uC774\uC758 \uB192\uC740 \uACF3\uC744 \uCEF4\uD4E8\uD130\uB85C \uC774\uC5B4 \uADF8\uB838\uB2E4. \uC5B4\uB9BC\uD55C \uC790\uB9AC\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place"),t.rivers()]);if(!e())return;for(let a of s.range)t.line("rg"+a.n,()=>new te([a.l],{color:"#8c3b1f",width:a.r===1?7:5,alpha:.8,lift:.02,smooth:2}));let r=a=>t.showLines({river:.55,nation:.8,...Object.fromEntries(s.range.map(o=>["rg"+o.n,!a||o.n===a?1:.25]))});r(),t.S.lab.set("p",[...$e(s,1),...xo(s).filter(a=>a.r<=3)]),t.S.lab.set("r",s.range.map(a=>{let o=(a.l.length>>2)*2;return se(a.n,a.l[o],a.l[o+1],{size:a.r===1?21:18,f:"serif",c:"#6d2a12",r:a.r===1?-1:1,max:1700})}));for(let a of s.range){let o=fe(`<li><button aria-pressed="false"><i style="--k:#8c3b1f"></i><b>${a.n}</b></button></li>`);o.firstChild.onclick=()=>{_e(i,"#rg button",c=>c.setAttribute("aria-pressed",c===o.firstChild)),r(a.n);let l=(a.l.length>>2)*2;t.at({x:a.l[l],y:a.l[l+1]},a.r===1?520:330,0,46)},q("#rg",i).append(o)}q("#cut",i).onclick=()=>t.tools.profile([-150,30],[165,30],"\uC11C\uCABD \uBC14\uB2E4\uC5D0\uC11C \uB3D9\uCABD \uBC14\uB2E4\uAE4C\uC9C0")}},{n:"\uAC15\uACFC \uD3C9\uC57C",go:async(i,t,e)=>{t.setStyle(t.userStyle==="sat"?"sat":"relief"),t.view({x:10,z:90,d:1300,p:62}),De(i,'<p>\uD070 \uAC15\uC740 \uB300\uBD80\uBD84 \uB3D9\uCABD \uC0B0\uC9C0\uC5D0\uC11C \uC2DC\uC791\uD574 \uC11C\uCABD\uACFC \uB0A8\uCABD \uBC14\uB2E4\uB85C \uD758\uB7EC\uAC04\uB2E4. \uB3D9\uD574\uB85C \uD750\uB974\uB294 \uAC15\uC740 \uC9E7\uACE0 \uBB3C\uC0B4\uC774 \uBE60\uB974\uB2E4.</p><p>\uAC15 \uD558\uB958\uC5D0\uB294 \uAC15\uBB3C\uC774 \uC2E4\uC5B4 \uC628 \uD759\uC774 \uC313\uC5EC \uB113\uC740 <b>\uD3C9\uC57C</b>\uAC00 \uC0DD\uACBC\uB2E4.</p><h2>\uD070 \uAC15</h2><ul class="rows" id="rv"></ul><h2>\uD3C9\uC57C</h2><ul class="rows" id="pl"></ul><p class="note">\uAC15\uC904\uAE30\uC640 \uC774\uB984\uC740 \uC624\uD508\uC2A4\uD2B8\uB9AC\uD2B8\uB9F5 \uC790\uB8CC\uB2E4. \uD3C9\uC57C\uC758 \uC790\uB9AC\uB294 \uC5B4\uB9BC\uC774\uB2E4.</p>');let[n,s,r]=await Promise.all([t.base(),t.need("place"),t.rivers()]);if(!e())return;t.showLines({river:1,river2:.9,river3:.6,nation:.7}),t.S.lab.set("s",[...$e(s,1),..._g(r)]),t.S.lab.set("p",s.plain.map(o=>se(o.n,o.x,o.y,{size:18,f:"serif",c:"#3f5a1c",cd:"#eaf7c8",r:2,max:1200,click:o.d})));let a={\uD55C\uAC15:"\uAC15\uC6D0\uC758 \uC0B0\uC5D0\uC11C \uC2DC\uC791\uD574 \uC11C\uC6B8\uC744 \uC9C0\uB098 \uD669\uD574\uB85C \uD750\uB978\uB2E4.",\uB099\uB3D9\uAC15:"\uC601\uB0A8 \uC9C0\uBC29\uC744 \uC9C0\uB098 \uB0A8\uD574\uB85C \uD750\uB978\uB2E4. \uB0A8\uD55C\uC5D0\uC11C \uAC00\uC7A5 \uAE34 \uAC15\uC774\uB2E4.",\uAE08\uAC15:"\uC804\uBD81 \uC7A5\uC218\uC5D0\uC11C \uC2DC\uC791\uD574 \uCDA9\uCCAD \uC9C0\uBC29\uC744 \uC9C0\uB098 \uD669\uD574\uB85C \uD750\uB978\uB2E4.",\uC601\uC0B0\uAC15:"\uC804\uB0A8\uC758 \uB4E4\uC744 \uC801\uC2DC\uACE0 \uD669\uD574\uB85C \uD750\uB978\uB2E4.",\uC12C\uC9C4\uAC15:"\uC804\uBD81\uACFC \uC804\uB0A8, \uACBD\uB0A8\uC744 \uC9C0\uB098 \uB0A8\uD574\uB85C \uD750\uB978\uB2E4.",\uC555\uB85D\uAC15:"\uBC31\uB450\uC0B0\uC5D0\uC11C \uC2DC\uC791\uD574 \uD669\uD574\uB85C \uD750\uB978\uB2E4. \uD55C\uBC18\uB3C4\uC5D0\uC11C \uAC00\uC7A5 \uAE34 \uAC15\uC774\uB2E4.",\uB450\uB9CC\uAC15:"\uBC31\uB450\uC0B0\uC5D0\uC11C \uC2DC\uC791\uD574 \uB3D9\uD574\uB85C \uD750\uB978\uB2E4.",\uB300\uB3D9\uAC15:"\uD3C9\uC591\uC744 \uC9C0\uB098 \uD669\uD574\uB85C \uD750\uB978\uB2E4."};for(let o in a){let l=fe(`<li><button><i class="rd" style="--k:#3f9fd6"></i><b>${o}</b><span>\uBB3C\uAE38 \uB530\uB77C\uAC00\uAE30</span></button></li>`);l.firstChild.onclick=()=>{t.say(o+". "+a[o],5200),t.tools.fly(tu(yg(r,o),2.2),{d:46,p:33,sec:o==="\uC601\uC0B0\uAC15"?26:42,name:o})},q("#rv",i).append(l)}for(let o of s.plain){let l=fe(`<li><button><i style="--k:#8fb04a"></i><b>${o.n}</b></button></li>`);l.firstChild.onclick=()=>{t.at(o,95,0,40),t.pop({n:o.n,d:o.d,x:o.x,y:o.y})},q("#pl",i).append(l)}}},{n:"\uC0B0",go:async(i,t,e)=>{di("sat"),t.season(!0,7),t.view({x:20,z:180,d:980,p:54}),De(i,'<p>\uC0B0 \uC774\uB984\uC744 \uB204\uB974\uBA74 \uADF8 \uC0B0 \uC55E\uC73C\uB85C \uB0A0\uC544\uAC04\uB2E4. \uB458\uB808\uB97C \uB3CC\uBA70 \uBAA8\uC591\uC744 \uC0B4\uD3B4\uBCF4\uC790.</p><button class="act" id="bd">\uBC31\uB450\uB300\uAC04 \uB530\uB77C \uB0A0\uAE30</button><p>\uBC31\uB450\uB300\uAC04\uC740 \uBC31\uB450\uC0B0\uC5D0\uC11C \uC9C0\uB9AC\uC0B0\uAE4C\uC9C0 \uC774\uC5B4\uC9C0\uB294 \uD070 \uC0B0\uC904\uAE30\uB2E4. \uBB3C\uC744 \uAC74\uB108\uC9C0 \uC54A\uACE0 \uC0B0\uB4F1\uC131\uC774\uB85C\uB9CC \uC774\uC5B4\uC9C4\uB2E4.</p><div class="bars" id="cmp"></div><h2>\uC0B0 \uCC3E\uC544\uAC00\uAE30</h2><ul class="rows" id="pk"></ul><p class="note">\uB192\uC774\uB294 \uAD6D\uD1A0\uC9C0\uB9AC\uC815\uBCF4\uC6D0\uACFC \uC0B0\uB9BC\uCCAD\uC5D0\uC11C \uC4F0\uB294 \uAC12\uC774\uB2E4. \uB545 \uBAA8\uC591\uC740 \uC704\uC131\uC73C\uB85C \uC7B0 30m \uAC04\uACA9 \uB192\uC774 \uC790\uB8CC\uB77C\uC11C \uBFB0\uC871\uD55C \uBD09\uC6B0\uB9AC\uB294 \uC870\uAE08 \uB0AE\uAC8C \uBCF4\uC778\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place")]);if(e()){t.S.lab.set("s",[...$e(s),...xo(s)]),t.line("bd",()=>new te([s.baekdu],{color:"#ffd45c",width:4.5,lift:.02,smooth:2})),t.showLines({nation:.6,bd:0});for(let r of[...s.peak].sort((a,o)=>o.h-a.h)){let a=fe(`<li><button><i style="--k:#8c6a3f"></i><b>${r.n}</b><span>${Xt(r.h)}m</span></button></li>`);a.firstChild.onclick=()=>{let o=(r.x*7+r.y*3)%80-40;t.at(r,r.h>1300?20:11,o,24),t.pop({n:r.n,d:r.d,s:`\uB192\uC774 ${Xt(r.h)}m`,x:r.x,y:r.y})},q("#pk",i).append(a)}q("#cmp",i).innerHTML=["\uBC31\uB450\uC0B0","\uD55C\uB77C\uC0B0","\uC9C0\uB9AC\uC0B0","\uC124\uC545\uC0B0"].map(r=>{let a=s.peak.find(o=>o.n===r);return`<div><b>${r}</b><u style="width:${a.h/2744*100}%"></u></div>`}).join(""),q("#bd",i).onclick=()=>{t.showLines({nation:.6,bd:1}),t.tools.fly(tu(s.baekdu,2.4),{d:62,p:30,sec:100,name:"\uBC31\uB450\uB300\uAC04",end:()=>t.at(s.peak.find(r=>r.n==="\uC9C0\uB9AC\uC0B0"),30,-20,24)})}}}},{n:"\uBC14\uB2F7\uAC00",go:async(i,t,e)=>{di("sat"),t.season(!0,7),t.view({x:20,z:225,d:930,p:60}),De(i,'<p>\uC6B0\uB9AC\uB098\uB77C \uC138 \uBC14\uB2E4\uC758 \uBC14\uB2F7\uAC00\uB294 \uBAA8\uC2B5\uC774 \uC11C\uB85C \uB2E4\uB974\uB2E4.</p><ul class="rows" id="co"></ul><p class="note">\uBC14\uB2E4 \uAE4A\uC774\uB294 \uC5EC\uB7EC \uB098\uB77C\uAC00 \uD568\uAED8 \uB9CC\uB4E0 \uBC14\uB2E4 \uBC11 \uC9C0\uD615 \uC790\uB8CC\uB97C \uC37C\uB2E4. \uC595\uC740 \uBC14\uB2E4\uB294 \uC5B4\uB9BC\uC774\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place")]);if(!e())return;t.S.lab.set("s",[...$e(s),...go(s)]);let r=[["\uB3D9\uD574\uC548","\uBC14\uB2F7\uAC00\uAC00 \uBC0B\uBC0B\uD558\uACE0 \uBAA8\uB798\uBC2D\uC774 \uB9CE\uB2E4. \uBC14\uB2E4\uAC00 \uAC11\uC790\uAE30 \uAE4A\uC5B4\uC9C4\uB2E4.",128.93,37.85,60,-40,30],["\uC11C\uD574\uC548","\uBC14\uB2F7\uAC00\uAC00 \uAD6C\uBD88\uAD6C\uBD88\uD558\uACE0 \uAC2F\uBC8C\uC774 \uB113\uB2E4. \uBC14\uB2E4\uAC00 \uC595\uACE0 \uBC00\uBB3C\uACFC \uC370\uBB3C\uC758 \uCC28\uC774\uAC00 \uD06C\uB2E4.",126.3,36.75,95,10,40],["\uB0A8\uD574\uC548","\uC12C\uC774 \uC544\uC8FC \uB9CE\uC544 \uB2E4\uB3C4\uD574\uB77C\uACE0 \uBD80\uB978\uB2E4. \uBC14\uB2F7\uAC00\uAC00 \uAC00\uC7A5 \uBCF5\uC7A1\uD558\uB2E4.",128.25,34.8,90,0,38],["\uC21C\uCC9C\uB9CC","\uAC2F\uBC8C\uACFC \uAC08\uB300\uBC2D\uC774 \uB113\uAC8C \uD3BC\uCCD0\uC9C4 \uACF3\uC774\uB2E4.",127.5,34.84,16,0,30],["\uC0C8\uB9CC\uAE08","\uBC14\uB2E4\uB97C \uB9C9\uC544 \uB545\uC73C\uB85C \uBC14\uAFB8\uACE0 \uC788\uB294 \uACF3\uC774\uB2E4.",126.6,35.78,52,20,38],["\uB099\uB3D9\uAC15 \uD558\uAD6C","\uAC15\uC774 \uD759\uC744 \uC313\uC544 \uC0BC\uAC01\uC8FC\uB97C \uB9CC\uB4E0 \uACF3\uC774\uB2E4.",128.93,35.1,26,0,36],["\uC131\uC0B0 \uC77C\uCD9C\uBD09","\uBC14\uB2F7\uC18D\uC5D0\uC11C \uD654\uC0B0\uC774 \uD130\uC838 \uB9CC\uB4E4\uC5B4\uC9C4 \uACF3\uC774\uB2E4.",126.94,33.458,7,-40,24],["\uC6B8\uB989\uB3C4\uC640 \uB3C5\uB3C4","\uB3D9\uD574 \uAE4A\uC740 \uBC14\uB2E4\uC5D0\uC11C \uC19F\uC740 \uD654\uC0B0\uC12C\uC774\uB2E4.",130.87,37.49,26,30,26],["\uC601\uC6D4 \uB3D9\uAC15","\uAC15\uC774 \uC0B0 \uC0AC\uC774\uB97C \uAD7D\uC774\uCCD0 \uD750\uB974\uBA70 \uB9CC\uB4E0 \uACE8\uC9DC\uAE30\uB2E4.",128.5,37.2,18,0,34]];for(let[a,o,l,c,h,u,f]of r){let d=fe(`<li><button><i class="rd" style="--k:#2f8fb0"></i><b>${a}</b></button></li>`);d.firstChild.onclick=()=>{let g=t.tools.xy(l,c);t.at(g,h,u,f),t.pop({n:a,d:o,...g})},q("#co",i).append(d)}}}]},{id:"climate",n:"\uAE30\uD6C4",title:"\uC6B0\uB9AC\uB098\uB77C\uC758 \uAE30\uD6C4",color:"#c26a21",subs:[{n:"\uAE30\uC628",go:(i,t,e)=>eu(i,t,e,"temp")},{n:"\uAC15\uC218\uB7C9",go:(i,t,e)=>eu(i,t,e,"rain")},{n:"\uC0AC\uACC4\uC808",go:async(i,t,e)=>{t.setStyle("sat"),t.season(!0,4),t.view({x:20,z:210,d:960,p:58}),De(i,`<p>\uC6B0\uB9AC\uB098\uB77C\uB294 \uBD04, \uC5EC\uB984, \uAC00\uC744, \uACA8\uC6B8\uC774 \uB69C\uB837\uD558\uB2E4. \uB2EC\uC744 \uC62E\uAE30\uBA70 \uC232\uACFC \uB17C\uBC2D\uC758 \uC0C9\uC774 \uC5B4\uB5BB\uAC8C \uBC14\uB00C\uB294\uC9C0 \uBCF4\uC790.</p>${Vl("mo","\uB2EC",1,12,1,4,c=>c+"\uC6D4")}<button class="act" id="pl">\uD55C \uD574\uB97C \uC774\uC5B4 \uBCF4\uAE30</button><p id="se"></p><h2>\uAC00\uAE4C\uC774 \uAC00 \uBCF4\uAE30</h2><div class="chips"><button data-k="0">\uC124\uC545\uC0B0</button><button data-k="1">\uC9C0\uB9AC\uC0B0</button><button data-k="2">\uD638\uB0A8\uD3C9\uC57C</button><button data-k="3">\uD55C\uB77C\uC0B0</button><button data-k="4">\uB300\uAD00\uB839</button></div><p class="note">\uC704\uC131\uC0AC\uC9C4 \uC704\uC5D0 \uC232, \uB17C\uBC2D, \uAE30\uC628 \uC790\uB8CC\uB85C \uC0C9\uC744 \uB2E4\uC2DC \uC785\uD78C \uADF8\uB9BC\uC774\uB2E4. \uADF8 \uB2EC\uC5D0 \uCC0D\uC740 \uC0AC\uC9C4\uC740 \uC544\uB2C8\uB2E4. \uB208\uC740 \uAE30\uC628\uC774 \uC601\uD558\uC778 \uACF3\uC5D0 \uC5B4\uB9BC\uD574\uC11C \uADF8\uB838\uB2E4.</p>`);let[n,s]=await Promise.all([t.base(),t.need("place"),t.climate()]);if(!e())return;t.S.lab.set("s",[...$e(s,1),...xo(s).filter(c=>c.r<=3),...po(n,{nk:!1})]),t.showLines({nation:.6});let r=["","\uACA8\uC6B8","\uACA8\uC6B8","\uBD04","\uBD04","\uBD04","\uC5EC\uB984","\uC5EC\uB984","\uC5EC\uB984","\uAC00\uC744","\uAC00\uC744","\uAC00\uC744","\uACA8\uC6B8"],a={\uBD04:"\uC0B0 \uC544\uB798\uBD80\uD130 \uC0C8\uC78E\uC774 \uB3CB\uB294\uB2E4. \uB17C\uC5D0 \uBB3C\uC744 \uB304\uB2E4.",\uC5EC\uB984:"\uB365\uACE0 \uBE44\uAC00 \uB9CE\uC774 \uC628\uB2E4. \uC232\uACFC \uB17C\uC774 \uC9D9\uC740 \uCD08\uB85D\uC774\uB2E4.",\uAC00\uC744:"\uBD81\uCABD\uACFC \uB192\uC740 \uC0B0\uBD80\uD130 \uB2E8\uD48D\uC774 \uB4E0\uB2E4. \uB17C\uC774 \uB204\uB807\uAC8C \uC775\uB294\uB2E4.",\uACA8\uC6B8:"\uCDA5\uACE0 \uAC74\uC870\uD558\uB2E4. \uBD81\uCABD\uACFC \uB192\uC740 \uC0B0\uC5D0\uB294 \uB208\uC774 \uC313\uC778\uB2E4."},o=(c,h)=>{let u=Math.round(c)||12;q("#mo",i).value=u,q("#moO",i).textContent=u+"\uC6D4",q("#se",i).textContent=r[u]+". "+a[r[u]],h||t.month(c-.5)};o(4),q("#mo",i).oninput=c=>{t.play=null,q("#pl",i).textContent="\uD55C \uD574\uB97C \uC774\uC5B4 \uBCF4\uAE30",o(+c.target.value)},q("#pl",i).onclick=()=>{if(t.play){t.play=null,q("#pl",i).textContent="\uD55C \uD574\uB97C \uC774\uC5B4 \uBCF4\uAE30";return}q("#pl",i).textContent="\uBA48\uCD94\uAE30";let c=+q("#mo",i).value;t.play=h=>(c+=h*.85,c>12.5&&(c-=12),at.uMonth.value=(c-.5+12)%12,o(c,1),!0)};let l=[[128.465,38.119,24,-50,24],[127.731,35.337,28,10,24],[126.86,35.8,60,0,34],[126.529,33.361,42,0,26],[128.73,37.7,30,-60,26]];_e(i,"[data-k]",c=>c.onclick=()=>{let[h,u,f,d,g]=l[c.dataset.k];t.at(t.tools.xy(h,u),f,d,g)})}},{n:"\uACC4\uC808\uD48D",go:async(i,t,e)=>{t.setStyle("sat"),t.season(!0,.5),t.view({x:10,z:-10,d:1350,p:60}),De(i,'<p>\uC6B0\uB9AC\uB098\uB77C\uB294 \uACC4\uC808\uC5D0 \uB530\uB77C \uBC14\uB78C\uC774 \uBD80\uB294 \uCABD\uC774 \uB2EC\uB77C\uC9C4\uB2E4. \uC774\uB7F0 \uBC14\uB78C\uC744 <b>\uACC4\uC808\uD48D</b>\uC774\uB77C\uACE0 \uD55C\uB2E4.</p><div class="chips"><button data-k="w" aria-pressed="true">\uACA8\uC6B8</button><button data-k="s" aria-pressed="false">\uC5EC\uB984</button></div><p id="wt"></p><h2>\uC0DD\uAC01\uD574 \uBCF4\uAE30</h2><p>\uACA8\uC6B8\uC5D0 \uC601\uB3D9 \uC9C0\uBC29(\uAC15\uB989)\uC774 \uC601\uC11C \uC9C0\uBC29(\uCD98\uCC9C)\uBCF4\uB2E4 \uB530\uB73B\uD55C \uAE4C\uB2ED\uC740 \uBB34\uC5C7\uC77C\uAE4C? \uD0DC\uBC31\uC0B0\uB9E5\uACFC \uB3D9\uD574\uB97C \uCC3E\uC544\uBCF4\uC790.</p><p class="note">\uD770 \uC904\uC740 \uBC14\uB78C\uC758 \uBC29\uD5A5\uC744 \uC54C\uB824 \uC8FC\uB294 \uADF8\uB9BC\uC774\uB2E4. \uC2E4\uC81C\uB85C \uC7B0 \uBC14\uB78C\uC740 \uC544\uB2C8\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place")]);if(!e())return;t.S.lab.set("s",[...$e(s,1),se("\uC2DC\uBCA0\uB9AC\uC544 \uCABD",-52e3,72e3,{f:"serif",size:22,r:0,min:500}),se("\uD0DC\uD3C9\uC591 \uCABD",52e3,-58e3,{f:"serif",size:22,r:0,min:500})]),t.showLines({nation:.6});let r=a=>{_e(i,"[data-k]",l=>l.setAttribute("aria-pressed",l.dataset.k===a));let o=a==="w";t.wind(!0,o?[1,.95]:[-.55,-1]),t.month(o?.5:7),q("#wt",i).textContent=o?"\uACA8\uC6B8\uC5D0\uB294 \uBD81\uC11C\uCABD \uB300\uB959\uC5D0\uC11C \uCC28\uAC11\uACE0 \uBA54\uB9C8\uB978 \uBC14\uB78C\uC774 \uBD88\uC5B4\uC628\uB2E4. \uADF8\uB798\uC11C \uCDA5\uACE0 \uB208\uC774\uB098 \uBE44\uAC00 \uC801\uB2E4.":"\uC5EC\uB984\uC5D0\uB294 \uB0A8\uB3D9\uCABD\uACFC \uB0A8\uC11C\uCABD \uBC14\uB2E4\uC5D0\uC11C \uB365\uACE0 \uCD95\uCD95\uD55C \uBC14\uB78C\uC774 \uBD88\uC5B4\uC628\uB2E4. \uADF8\uB798\uC11C \uB365\uACE0 \uBE44\uAC00 \uB9CE\uB2E4."};r("w"),_e(i,"[data-k]",a=>a.onclick=()=>r(a.dataset.k))}}]},{id:"region",n:"\uC6B0\uB9AC \uACE0\uC7A5",title:"\uD589\uC815\uAD6C\uC5ED",color:"#a23f58",subs:[{n:"\uC2DC\xB7\uB3C4",go:async(i,t,e,n)=>{di("sat"),t.season(!0,7),t.view({x:20,z:240,d:930,p:64}),De(i,'<p>\uC6B0\uB9AC\uB098\uB77C\uC758 \uD589\uC815\uAD6C\uC5ED\uC740 \uD2B9\uBCC4\uC2DC, \uAD11\uC5ED\uC2DC, \uB3C4\uB85C \uB098\uB25C\uB2E4. \uC9C0\uB3C4\uC5D0\uC11C \uC2DC\xB7\uB3C4\uB97C \uB204\uB974\uAC70\uB098 \uC544\uB798\uC5D0\uC11C \uACE8\uB77C \uBCF4\uC790.</p><div id="card"></div><ul class="rows" id="sd"></ul><button class="act" id="qz">\uBC31\uC9C0\uB3C4 \uD034\uC988 \uD480\uAE30</button><p class="note">2026\uB144 7\uC6D4\uC5D0 \uC0DD\uAE34 \uC804\uB0A8\uAD11\uC8FC\uD1B5\uD569\uD2B9\uBCC4\uC2DC\uB97C \uB2F4\uC558\uB2E4. \uC778\uAD6C\uB294 \uD589\uC815\uC548\uC804\uBD80 \uC8FC\uBBFC\uB4F1\uB85D \uC778\uAD6C(2026\uB144 11\uC6D4)\uB2E4. \uACBD\uACC4\uB294 \uC624\uBC84\uCD94\uC5B4 \uC9C0\uB3C4\uB97C \uC37C\uB2E4.</p>');let s=await t.base(),r=await t.need("place");if(!e())return;let a=l=>t.showFill("sido",c=>c.s?[Hl[c.s],l&&c===l?.12:.5]:[vg[c.n.length%4],.32]);a(),t.showLines({sido:1,kp:.6,nation:1,sgg:0}),t.S.lab.set("s",po(s)),t.S.lab.set("w",$e(r,1));let o=l=>{_e(i,"#sd button",h=>h.setAttribute("aria-pressed",h.dataset.s===l.s)),a(l),t.showLines({sido:1,kp:.6,nation:1,sgg:1});let c=s.sgg.filter(h=>s.sido[h.s]===l);t.S.lab.set("g",mo({sgg:c},{max:l.a>5e3?700:360,click:void 0})),q("#card",i).innerHTML=`<h2 style="margin-top:4px">${l.n}</h2><span class="big">${Xt(l.p)}\uBA85</span><p>\uB113\uC774 \uC57D ${Xt(l.a)}km\xB2. 1km\xB2\uC5D0 \uC57D ${Xt(l.p/l.a)}\uBA85\uC774 \uC0B0\uB2E4.${c.length>1?` \uC2DC\xB7\uAD70\xB7\uAD6C\uAC00 ${c.length}\uACF3 \uC788\uB2E4.`:""}</p>`,q("#pageIn").scrollTo({top:0,behavior:"smooth"}),t.at({x:l.c[0],y:l.c[1]},Math.max(48,Math.sqrt(l.a)*2.9),0,52)};for(let l of[...s.sido].sort((c,h)=>h.p-c.p)){let c=fe(`<li><button data-s="${l.s}" aria-pressed="false"><i style="--k:${Hl[l.s]}"></i><b>${l.n}</b><span>${Xt(l.p/1e4)}\uB9CC \uBA85</span></button></li>`);c.firstChild.onclick=()=>o(l),q("#sd",i).append(c)}t.onpick=(l,c)=>{let h=t.region(l,c);if(h&&h.s){let u=t.sggAt(l,c);return o(h),u&&h.s!=="\uC138\uC885"&&t.pop({n:u.n,d:`${h.n}\uC5D0 \uC788\uB2E4.`,s:`\uB113\uC774 \uC57D ${Xt(u.a)}km\xB2`,x:l*100,y:-c*100}),!0}},q("#qz",i).onclick=()=>t.open("region",2),n.sido&&o(s.sido.find(l=>l.s===n.sido))}},{n:"\uC2DC\xB7\uAD70\xB7\uAD6C",go:async(i,t,e)=>{di("sat"),t.season(!0,7),t.view({x:-10,z:270,d:380,p:58}),De(i,'<p>\uC2DC\xB7\uB3C4\uB294 \uB2E4\uC2DC \uC2DC, \uAD70, \uAD6C\uB85C \uB098\uB25C\uB2E4. \uB0B4\uAC00 \uC0AC\uB294 \uACE0\uC7A5\uC744 \uCC3E\uC544 \uB20C\uB7EC \uBCF4\uC790.</p><div id="card"></div><div class="chips" id="ps"></div><ul class="rows" id="gl2"></ul>');let n=await t.base(),s=await t.need("place");if(!e())return;t.fill("sgg",()=>new wn(n.sgg));let r=(h,u)=>{let f=Hl[n.sido[h.s].s],d=parseInt(f.slice(1),16),g=[0,.16,-.1,.28][u%4],x=m=>Math.round(Math.max(0,Math.min(255,g>0?m+(255-m)*g:m*(1+g))));return"#"+[d>>16,d>>8&255,d&255].map(m=>x(m).toString(16).padStart(2,"0")).join("")},a=h=>t.showFill("sgg",(u,f)=>[r(u,f),h===u?.08:.46]);a(),t.showLines({sido:1,sgg:1,nation:1,river:.7}),t.rivers(),t.S.lab.set("g",mo(n)),t.S.lab.set("sd",po(n,{nk:!1,min:420})),t.S.lab.set("w",[...$e(s),...xo(s).filter(h=>h.r<4)]);let o=h=>{a(h);let u=n.sido[h.s];q("#card",i).innerHTML=`<h2 style="margin-top:4px">${u.s==="\uC138\uC885"?u.n:h.n}</h2><p>${u.n}\uC5D0 \uC788\uB2E4. \uB113\uC774\uB294 \uC57D ${Xt(h.a)}km\xB2\uB85C, \uC804\uCCB4 ${n.sgg.length}\uACF3 \uAC00\uC6B4\uB370 ${[...n.sgg].sort((f,d)=>d.a-f.a).indexOf(h)+1}\uBC88\uC9F8\uB85C \uB113\uB2E4.</p>`,t.at({x:h.c[0],y:h.c[1]},Math.max(16,Math.sqrt(h.a)*3),0,42)},l=h=>{_e(i,"#ps button",u=>u.setAttribute("aria-pressed",+u.dataset.i===h)),q("#gl2",i).innerHTML="";for(let u of n.sgg.filter(f=>f.s===h).sort((f,d)=>f.n.localeCompare(d.n,"ko"))){let f=fe(`<li><button><b>${u.n}</b><span>${Xt(u.a)}km\xB2</span></button></li>`);f.firstChild.onclick=()=>o(u),q("#gl2",i).append(f)}};n.sido.forEach((h,u)=>{let f=fe(`<button data-i="${u}" aria-pressed="false">${h.s}</button>`);f.onclick=()=>{l(u),t.at({x:h.c[0],y:h.c[1]},Math.max(60,Math.sqrt(h.a)*2.7),0,54)},q("#ps",i).append(f)});let c=n.sido.findIndex(h=>h.s==="\uC804\uBD81");l(c),t.onpick=(h,u)=>{let f=t.sggAt(h,u);if(f)return l(f.s),o(f),!0}}},{n:"\uBC31\uC9C0\uB3C4 \uD034\uC988",go:async(i,t,e)=>{t.setStyle("blank"),t.view({x:20,z:240,d:900,p:72});let n=await t.base(),s=await t.need("place");if(!e())return;t.ink(!0),t.showLines({sido:1,nation:1});let r=o=>{t.pop(null),t.S.lab.clear();let l,c,h,u;if(o==="sido")l=n.sido,h="sido",c=w=>w.n,t.view({x:20,z:240,d:900,p:72}),t.showLines({sido:1,nation:1});else if(o==="mt")l=s.peak.filter(w=>w.r<=2),h=null,c=w=>w.n,t.view({x:20,z:20,d:1100,p:70}),t.showLines({nation:1}),t.setStyle("relief");else{let w=+o;l=n.sgg.filter(R=>R.s===w),t.fill("sgg",()=>new wn(n.sgg)),h="sgg",c=R=>R.n;let E=n.sido[w];t.at({x:E.c[0],y:E.c[1]},Math.max(60,Math.sqrt(E.a)*2.6),0,70),t.showLines({sido:1,sgg:1,nation:1})}o!=="mt"&&t.setStyle("blank");let f=Math.min(10,l.length),d=[...l].sort(()=>Math.random()-.5).slice(0,f),g=0,x=0,m=!1,p=new Map,v=()=>h?t.showFill(h,w=>p.has(w)?[p.get(w)?"#5fae6d":"#e0977f",.75]:l.includes(w)?["#fffdf4",0]:null):t.showFill(null);v();let y=()=>{let w=[];for(let[E,R]of p)w.push(se(c(E),...E.c||[E.x,E.y],{size:17,r:1,c:R?"#1f5f33":"#8f3320",...E.c?{}:{mark:"peak",mc:R?"#2f7d4a":"#b03a2e"}}));if(o==="mt")for(let E of l)p.has(E)||w.push(se(" ",E.x,E.y,{mark:"peak",mc:"#5b4a3a",ms:7,force:1,r:9,k:E,click:R=>T(R.k)}));t.S.lab.set("q",w)},_=()=>{if(y(),g>=f){i.innerHTML=`<div class="quiz"><p class="q">${f}\uBB38\uC81C \uAC00\uC6B4\uB370 ${x}\uBB38\uC81C\uB97C \uD55C \uBC88\uC5D0 \uB9DE\uD614\uB2E4.</p><p>${x===f?"\uBAA8\uB450 \uB9DE\uD614\uB2E4. \uB2E4\uB978 \uC9C0\uB3C4\uC5D0\uB3C4 \uB3C4\uC804\uD574 \uBCF4\uC790.":"\uC8FC\uD669\uC0C9\uC73C\uB85C \uCE60\uD55C \uACF3\uC740 \uD55C \uBC88 \uB354 \uCC3E\uC544\uBCF4\uC790."}</p></div>`,i.append(a("\uD55C \uBC88 \uB354")),t.onpick=null;return}i.innerHTML=`<div class="quiz"><p>${g+1}\uBC88\uC9F8 \uBB38\uC81C, \uBAA8\uB450 ${f}\uBB38\uC81C</p><p class="q">${c(d[g])}${bg(c(d[g]))} \uC5B4\uB514\uC77C\uAE4C?</p><p id="fb" aria-live="polite">\uC9C0\uB3C4\uC5D0\uC11C ${o==="mt"?"\uC0B0 \uD45C\uC2DC\uB97C":"\uC54C\uB9DE\uC740 \uACF3\uC744"} \uB20C\uB7EC \uBCF4\uC790.</p><button class="act alt" id="hint">\uBAA8\uB974\uACA0\uB2E4, \uC54C\uB824 \uC8FC\uC790</button></div>`,q("#hint",i).onclick=()=>{p.set(d[g],!1),m=!1,v(),g++,setTimeout(_,900),y()}},T=w=>{if(g>=f||!l.includes(w))return!0;let E=q("#fb",i);return w===d[g]?(p.set(w,!m),m||x++,m=!1,v(),y(),E.className="ok",E.textContent="\uB9DE\uC558\uB2E4!",g++,setTimeout(()=>e()&&_(),900)):(m=!0,E.className="no",E.textContent=`\uADF8\uACF3\uC740 ${c(w)}${/[가-힣]$/.test(c(w))&&(c(w).charCodeAt(c(w).length-1)-44032)%28?"\uC774":""}\uB2E4. \uB2E4\uC2DC \uCC3E\uC544\uBCF4\uC790.`),!0};t.onpickFirst=!1,t.onpick=(w,E)=>{if(o==="mt"){let b=null,M=1e9;for(let C of l){let L=Math.hypot(C.x/100-w,-C.y/100-E);L<M&&(M=L,b=C)}return M<t.S.cam.c.d*.05?T(b):!0}let R=o==="sido"?t.region(w,E):t.sggAt(w,E);return R?T(R):!0},_()},a=o=>{let l=fe(`<div><h2>${o||"\uC9C0\uB3C4 \uACE0\uB974\uAE30"}</h2><button class="act" data-k="sido">\uC2DC\xB7\uB3C4 \uCC3E\uAE30</button><button class="act" data-k="mt">\uC0B0 \uCC3E\uAE30</button><h2>\uC2DC\xB7\uAD70\xB7\uAD6C \uCC3E\uAE30</h2><div class="chips">${n.sido.map((c,h)=>n.sgg.filter(u=>u.s===h).length>2?`<button data-k="${h}">${c.s}</button>`:"").join("")}</div></div>`);return _e(l,"[data-k]",c=>c.onclick=()=>r(c.dataset.k)),l};i.innerHTML="<p>\uC774\uB984\uC774 \uC5C6\uB294 \uC9C0\uB3C4\uB2E4. \uBB38\uC81C\uB97C \uC77D\uACE0 \uC54C\uB9DE\uC740 \uACF3\uC744 \uB20C\uB7EC \uBCF4\uC790.</p>",i.append(a())}}]},{id:"people",n:"\uC778\uAD6C",title:"\uC778\uAD6C \uBD84\uD3EC",color:"#76478c",subs:[{n:"3D \uAE30\uB465",go:async(i,t,e)=>{t.setStyle(t.userStyle==="night"?"night":"blank"),t.view({x:10,z:225,d:800,p:42,h:-12}),De(i,'<p>\uB545\uC744 \uAC00\uB85C\uC138\uB85C 3km \uCE78\uC73C\uB85C \uB098\uB204\uACE0, \uADF8 \uCE78\uC5D0 \uC0AC\uB294 \uC0AC\uB78C \uC218\uB9CC\uD07C \uAE30\uB465\uC744 \uC138\uC6E0\uB2E4. \uAE30\uB465\uC774 \uB192\uC744\uC218\uB85D \uC0AC\uB78C\uC774 \uB9CE\uC774 \uC0B0\uB2E4.</p><div class="grad" style="background:linear-gradient(90deg,#fadb8c,#f59945,#d43833,#6b124d)"></div><div class="gradT"><span>\uC801\uB2E4</span><span>\uB9CE\uB2E4</span></div><div class="two"><button class="act alt" data-k="s">\uC218\uB3C4\uAD8C</button><button class="act alt" data-k="b">\uBD80\uC0B0\uACFC \uC6B8\uC0B0</button><button class="act alt" data-k="n">\uB0A8\uC6D0\uACFC \uC9C0\uB9AC\uC0B0</button><button class="act alt" data-k="a">\uC804\uAD6D</button></div><h2>\uBC18\uC774 \uB118\uB294 \uC0AC\uB78C\uC774 \uC218\uB3C4\uAD8C\uC5D0</h2><span class="big" id="cap"></span><p>\uC11C\uC6B8, \uC778\uCC9C, \uACBD\uAE30\uC5D0 \uC0AC\uB294 \uC0AC\uB78C\uC774 \uC804\uCCB4\uC758 \uC774\uB9CC\uD07C\uC774\uB2E4. \uC218\uB3C4\uAD8C\uC758 \uB113\uC774\uB294 \uB0A8\uD55C \uB545\uC758 \uC57D 12%\uB2E4.</p><p class="note">\uC2DC\xB7\uB3C4\uB9C8\uB2E4 \uB354\uD55C \uAC12\uC740 \uD589\uC815\uC548\uC804\uBD80 \uC8FC\uBBFC\uB4F1\uB85D \uC778\uAD6C(2026\uB144 11\uC6D4)\uC5D0 \uB9DE\uCD94\uC5C8\uB2E4. \uC2DC\xB7\uB3C4 \uC548\uC5D0\uC11C \uC5B4\uB514\uC5D0 \uBAA8\uC5EC \uC0AC\uB294\uC9C0\uB294 \uBA54\uD0C0\uC758 \uC778\uAD6C \uC9C0\uB3C4(\uAC74\uBB3C \uC0AC\uC9C4\uC73C\uB85C \uC148\uD55C \uAC12)\uB97C \uB530\uB978 \uCD94\uC815\uC774\uB2E4. \uBD81\uD55C\uC740 \uC790\uB8CC\uAC00 \uC5C6\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place"),t.columns(!0)]);if(!e()){t.columns(!1);return}t.ink(!0),t.showLines({sido:.8,nation:1}),t.S.lab.set("s",n.sido.map(l=>se(l.s,...l.c,{size:19,f:"serif",r:1,max:900})));let r=n.sido.reduce((l,c)=>l+c.p,0),a=n.sido.filter(l=>/서울|인천|경기/.test(l.s)).reduce((l,c)=>l+c.p,0);q("#cap",i).textContent=(a/r*100).toFixed(1)+"%";let o={s:{x:-45,z:40,d:150,p:32,h:-15},b:{x:130,z:290,d:170,p:32,h:20},n:{x:0,z:290,d:110,p:32},a:{x:10,z:225,d:800,p:42,h:-12}};_e(i,"[data-k]",l=>l.onclick=()=>t.view(o[l.dataset.k]))}},{n:"\uC778\uAD6C \uBC00\uB3C4",go:async(i,t,e)=>{t.setStyle("blank"),t.view({x:20,z:240,d:930,p:66});let n=await t.base();if(!e())return;let s=[...n.sido].sort((o,l)=>l.p/l.a-o.p/o.a),r=[[150,"#f6e3bd"],[300,"#f2c17f"],[700,"#e5904f"],[2e3,"#c9583d"],[5e3,"#96304a"],[1e9,"#571d47"]],a=o=>r.find(l=>o.p/o.a<l[0])[1];De(i,`<p>1km\xB2\uC5D0 \uBA87 \uC0AC\uB78C\uC774 \uC0AC\uB294\uC9C0\uB97C <b>\uC778\uAD6C \uBC00\uB3C4</b>\uB77C\uACE0 \uD55C\uB2E4. \uC0C9\uC774 \uC9D9\uC744\uC218\uB85D \uBE7D\uBE7D\uD558\uAC8C \uBAA8\uC5EC \uC0B0\uB2E4.</p><div class="key">${r.map((o,l)=>`<div><i style="background:${o[1]}"></i>${l===0?"150\uBA85\uBCF4\uB2E4 \uC801\uB2E4":l===5?"5,000\uBA85\uC774 \uB118\uB294\uB2E4":`${Xt(r[l-1][0])}\uBA85\uBD80\uD130 ${Xt(o[0])}\uBA85\uAE4C\uC9C0`}</div>`).join("")}</div><ul class="rows">${s.map(o=>`<li><button data-s="${o.s}"><i style="--k:${a(o)}"></i><b>${o.s}</b><span>${Xt(o.p/o.a)}\uBA85</span></button></li>`).join("")}</ul><p class="note">\uD589\uC815\uC548\uC804\uBD80 \uC8FC\uBBFC\uB4F1\uB85D \uC778\uAD6C(2026\uB144 11\uC6D4)\uB97C \uC9C0\uB3C4\uC5D0\uC11C \uC7B0 \uB113\uC774\uB85C \uB098\uB208 \uAC12\uC774\uB2E4. \uAC2F\uBC8C\uC744 \uC5B4\uB514\uAE4C\uC9C0 \uB123\uB290\uB0D0\uC5D0 \uB530\uB77C \uC815\uBD80 \uBC1C\uD45C\uC640 \uC870\uAE08 \uB2E4\uB97C \uC218 \uC788\uB2E4.</p>`),t.ink(!0),t.showFill("sido",o=>o.s?[a(o),.92]:null),t.showLines({sido:1,nation:1}),t.S.lab.set("s",n.sido.map(o=>se(o.s,...o.c,{size:20,f:"serif",sub:Xt(o.p/o.a)+"\uBA85",r:1,max:o.a<1200?620:1500}))),_e(i,"[data-s]",o=>o.onclick=()=>{let l=n.sido.find(c=>c.s===o.dataset.s);t.at({x:l.c[0],y:l.c[1]},Math.max(70,Math.sqrt(l.a)*3.2),0,58)})}}]},{id:"industry",n:"\uC0B0\uC5C5",title:"\uB545\uC758 \uC4F0\uC784\uACFC \uC0B0\uC5C5",color:"#8a6420",subs:[{n:"\uACF5\uC5C5 \uC9C0\uC5ED",go:async(i,t,e)=>{di("sat"),t.season(!0,7),t.view({x:20,z:235,d:930,p:60}),De(i,'<p>\uACF5\uC7A5\uC740 \uC6D0\uB8CC\uB97C \uB4E4\uC5EC\uC624\uACE0 \uBB3C\uAC74\uC744 \uB0B4\uBCF4\uB0B4\uAE30 \uC88B\uC740 <b>\uBC14\uB2F7\uAC00</b>\uC640, \uC77C\uD560 \uC0AC\uB78C\uACFC \uAE30\uC220\uC774 \uBAA8\uC778 <b>\uD070 \uB3C4\uC2DC \uB458\uB808</b>\uC5D0 \uB9CE\uB2E4.</p><div class="chips" id="kd"></div><ul class="rows" id="in"></ul><p class="note">\uC9C0\uC5ED\uB9C8\uB2E4 \uB300\uD45C\uB85C \uAF3D\uB294 \uC0B0\uC5C5 \uD558\uB098\uB9CC \uACE8\uB77C \uC2E4\uC5C8\uB2E4. \uB354 \uB9CE\uC740 \uC0B0\uC5C5\uC774 \uD568\uAED8 \uC788\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place")]);if(!e())return;t.showLines({sido:.6,nation:.8});let r={\uCCA0\uAC15:"#5b6b78",\uC790\uB3D9\uCC28:"#c0392b",\uC870\uC120:"#2e7dae",\uC11D\uC720\uD654\uD559:"#7a4f9a",\uBC18\uB3C4\uCCB4:"#2f8f6b",\uC804\uC790:"#4aa3a0",\uAE30\uACC4:"#8a6a3a",\uC5F0\uAD6C:"#c77f1a",\uD56D\uACF5:"#c2578a"},a=[["\uD3EC\uD56D","\uCCA0\uAC15",129.4,36,"\uD070 \uC81C\uCCA0\uC18C\uAC00 \uC788\uB2E4. \uC1F3\uBB3C\uC744 \uBF51\uC544 \uCCA0\uD310\uC744 \uB9CC\uB4E0\uB2E4."],["\uAD11\uC591","\uCCA0\uAC15",127.75,34.91,"\uBC14\uB2E4\uB97C \uBA54\uC6B4 \uB545\uC5D0 \uC138\uC6B4 \uD070 \uC81C\uCCA0\uC18C\uAC00 \uC788\uB2E4."],["\uB2F9\uC9C4","\uCCA0\uAC15",126.68,36.98,"\uC11C\uD574\uC548\uC758 \uC81C\uCCA0\uC18C\uB2E4."],["\uC6B8\uC0B0","\uC790\uB3D9\uCC28",129.38,35.54,"\uC790\uB3D9\uCC28\uC640 \uBC30\uC640 \uC11D\uC720\uD654\uD559 \uACF5\uC7A5\uC774 \uBAA8\uB450 \uBAA8\uC778 \uB3C4\uC2DC\uB2E4."],["\uAD11\uC8FC","\uC790\uB3D9\uCC28",126.8,35.16,"\uC804\uB0A8\uAD11\uC8FC\uD1B5\uD569\uD2B9\uBCC4\uC2DC\uC758 \uC790\uB3D9\uCC28 \uACF5\uC7A5\uC774\uB2E4."],["\uC544\uC0B0","\uC790\uB3D9\uCC28",126.88,36.87,"\uC790\uB3D9\uCC28\uC640 \uD654\uBA74 \uBD80\uD488\uC744 \uB9CC\uB4E0\uB2E4."],["\uC804\uC8FC\xB7\uC644\uC8FC","\uC790\uB3D9\uCC28",127.1,35.93,"\uBC84\uC2A4\uC640 \uD2B8\uB7ED\uC744 \uB9CC\uB4E0\uB2E4."],["\uAC70\uC81C","\uC870\uC120",128.69,34.89,"\uC544\uC8FC \uD070 \uBC30\uB97C \uB9CC\uB4DC\uB294 \uC870\uC120\uC18C\uAC00 \uB450 \uACF3 \uC788\uB2E4."],["\uC6B8\uC0B0 \uB3D9\uAD6C","\uC870\uC120",129.43,35.51,"\uC138\uACC4\uC5D0\uC11C \uC190\uAF3D\uD788\uAC8C \uD070 \uC870\uC120\uC18C\uAC00 \uC788\uB2E4."],["\uC601\uC554","\uC870\uC120",126.37,34.75,"\uC11C\uB0A8\uCABD \uBC14\uB2F7\uAC00\uC758 \uC870\uC120\uC18C\uB2E4."],["\uC5EC\uC218","\uC11D\uC720\uD654\uD559",127.69,34.85,"\uC6D0\uC720\uB85C \uD50C\uB77C\uC2A4\uD2F1\uC758 \uC6D0\uB8CC\uB97C \uB9CC\uB4E0\uB2E4."],["\uC11C\uC0B0 \uB300\uC0B0","\uC11D\uC720\uD654\uD559",126.4,37,"\uC11C\uD574\uC548\uC758 \uC11D\uC720\uD654\uD559 \uB2E8\uC9C0\uB2E4."],["\uC6B8\uC0B0 \uC628\uC0B0","\uC11D\uC720\uD654\uD559",129.34,35.43,"\uC11D\uC720\uB97C \uB098\uB204\uACE0 \uC6D0\uB8CC\uB97C \uB9CC\uB4DC\uB294 \uB2E8\uC9C0\uB2E4."],["\uD654\uC131","\uBC18\uB3C4\uCCB4",127.05,37.22,"\uBC18\uB3C4\uCCB4\uB97C \uC5F0\uAD6C\uD558\uACE0 \uB9CC\uB4E0\uB2E4."],["\uD3C9\uD0DD","\uBC18\uB3C4\uCCB4",127.05,37.02,"\uC544\uC8FC \uD070 \uBC18\uB3C4\uCCB4 \uACF5\uC7A5\uC774 \uC788\uB2E4."],["\uC774\uCC9C","\uBC18\uB3C4\uCCB4",127.48,37.25,"\uBC18\uB3C4\uCCB4 \uACF5\uC7A5\uC774 \uC788\uB2E4."],["\uCCAD\uC8FC","\uBC18\uB3C4\uCCB4",127.43,36.65,"\uBC18\uB3C4\uCCB4\uC640 \uBC30\uD130\uB9AC\uB97C \uB9CC\uB4E0\uB2E4."],["\uAD6C\uBBF8","\uC804\uC790",128.4,36.1,"\uB099\uB3D9\uAC15 \uC606\uC5D0 \uC804\uC790 \uC81C\uD488 \uACF5\uC7A5\uC774 \uBAA8\uC5EC \uC788\uB2E4."],["\uCC3D\uC6D0","\uAE30\uACC4",128.65,35.21,"\uAE30\uACC4\uB97C \uB9CC\uB4DC\uB294 \uACF5\uC7A5\uC774 \uBAA8\uC778 \uACC4\uD68D\uB3C4\uC2DC\uB2E4."],["\uB300\uC804 \uB300\uB355","\uC5F0\uAD6C",127.37,36.38,"\uACFC\uD559 \uAE30\uC220 \uC5F0\uAD6C\uC18C\uAC00 \uBAA8\uC5EC \uC788\uB2E4."],["\uC131\uB0A8 \uD310\uAD50","\uC5F0\uAD6C",127.11,37.4,"\uC815\uBCF4 \uD1B5\uC2E0 \uD68C\uC0AC\uAC00 \uBAA8\uC5EC \uC788\uB2E4."],["\uC0AC\uCC9C","\uD56D\uACF5",128.08,35.09,"\uBE44\uD589\uAE30\uB97C \uB9CC\uB4E0\uB2E4."]].map(([h,u,f,d,g])=>({n:h,k:u,d:g,...t.tools.xy(f,d)})),o=null,l=h=>{t.at(h,30,0,34),t.pop({n:h.n,d:h.d,s:h.k+" \uC0B0\uC5C5",x:h.x,y:h.y})};t.S.props.onpick=h=>l(h.src);let c=()=>{t.S.lab.set("i",a.filter(h=>!o||h.k===o).map(h=>se(h.n,h.x,h.y,{size:17,mark:"sq",mc:r[h.k],ms:6.5,sub:h.k,r:1,max:16,click:h.d}))),t.S.props.set("i",a.filter(h=>!o||h.k===o).map((h,u)=>({m:Kh[h.k],n:h.n,x:h.x,y:h.y,w:20-u*.1+(/울산$|포항|거제|여수|화성|구미|대전/.test(h.n)?30:0),k:.86,ry:-.4,src:h}))),q("#in",i).innerHTML="";for(let h of a.filter(u=>!o||u.k===o)){let u=fe(`<li><button><i style="--k:${r[h.k]}"></i><b>${h.n}</b><span>${h.k}</span></button></li>`);u.firstChild.onclick=()=>{l(h)},q("#in",i).append(u)}_e(i,"#kd button",h=>h.setAttribute("aria-pressed",(h.dataset.k||null)===o))};q("#kd",i).innerHTML='<button data-k="">\uBAA8\uB450</button>'+Object.keys(r).map(h=>`<button data-k="${h}">${h}</button>`).join(""),_e(i,"#kd button",h=>h.onclick=()=>{o=h.dataset.k||null,c()}),t.S.lab.set("w",$e(s,1)),c()}},{n:"\uB545\uC758 \uC4F0\uC784",go:async(i,t,e)=>{t.userStyle=null,t.setStyle("land"),t.season(!1),t.view({x:20,z:235,d:930,p:64}),De(i,'<p>\uC778\uACF5\uC704\uC131\uC774 \uCC0D\uC740 \uC0AC\uC9C4\uC744 \uCEF4\uD4E8\uD130\uAC00 \uC77D\uC5B4\uC11C \uB545\uC774 \uC5B4\uB5BB\uAC8C \uC4F0\uC774\uB294\uC9C0 \uCE60\uD588\uB2E4.</p><div class="key"><div><i style="background:#5b9a5d"></i>\uC232</div><div><i style="background:#ecca68"></i>\uB17C\uACFC \uBC2D</div><div><i style="background:#cf5a52"></i>\uAC74\uBB3C\uACFC \uB3C4\uB85C</div><div><i style="background:#cdd3a5"></i>\uD480\uBC2D\uACFC \uB9E8\uB545</div><div><i style="background:#5a9dcc"></i>\uBB3C</div></div><h2>\uC11C\uB85C \uACAC\uC8FC\uC5B4 \uBCF4\uAE30</h2><div class="chips"><button data-k="0">\uD638\uB0A8\uD3C9\uC57C</button><button data-k="1">\uD0DC\uBC31 \uC0B0\uC9C0</button><button data-k="2">\uC11C\uC6B8 \uB458\uB808</button><button data-k="3">\uC81C\uC8FC\uB3C4</button><button data-k="4">\uB0A8\uC6D0</button></div><h2>\uC0DD\uAC01\uD574 \uBCF4\uAE30</h2><p>\uB17C\uACFC \uBC2D\uC740 \uC5B4\uB5A4 \uB545\uC5D0 \uB9CE\uC740\uAC00? \uB3C4\uC2DC\uB294 \uC5B4\uB5A4 \uACF3\uC5D0 \uC0DD\uACBC\uB294\uAC00? \uB545 \uB192\uC774 \uC9C0\uB3C4\uB85C \uBC14\uAFB8\uC5B4 \uACAC\uC8FC\uC5B4 \uBCF4\uC790.</p><p class="note">\uC720\uB7FD\uC6B0\uC8FC\uAD6D\uC758 \uB545 \uB36E\uAC1C \uC790\uB8CC(WorldCover 2021)\uB97C \uC37C\uB2E4. 10m \uAC04\uACA9\uC73C\uB85C \uCC0D\uC740 \uC0AC\uC9C4\uC5D0\uC11C \uC77D\uC740 \uAC83\uC774\uB77C \uC791\uC740 \uBC2D\uC774\uB098 \uC9D1\uC740 \uB2E4\uB974\uAC8C \uC77D\uD790 \uC218 \uC788\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place")]);if(!e())return;t.showLines({sido:.8,nation:.8}),t.S.lab.set("s",[...po(n,{nk:!1}),...mo(n,{max:200}),...$e(s,1)]);let r=[[126.86,35.8,75,0,46],[128.8,37.3,90,0,46],[126.98,37.5,110,0,50],[126.55,33.38,95,0,46],[127.4,35.42,34,0,38]];_e(i,"[data-k]",a=>a.onclick=()=>{let[o,l,c,h,u]=r[a.dataset.k];t.at(t.tools.xy(o,l),c,h,u)})}}]},{id:"traffic",n:"\uAD50\uD1B5",title:"\uAD50\uD1B5\uB9DD",color:"#2f7673",subs:[{n:"\uB3C4\uB85C\xB7\uCCA0\uB3C4",go:async(i,t,e)=>{di("sat"),t.season(!0,7),t.view({x:20,z:235,d:930,p:60}),De(i,'<p>\uACE0\uC18D\uAD6D\uB3C4\uC640 \uCCA0\uB3C4\uB294 \uD070 \uB3C4\uC2DC\uC640 \uD56D\uAD6C, \uACF5\uD56D\uC744 \uC774\uC5B4 \uC900\uB2E4. \uC0AC\uB78C\uACFC \uBB3C\uAC74\uC774 \uBE68\uB9AC \uC624\uAC08 \uC218 \uC788\uB2E4.</p><div class="chips" id="ly"><button data-k="road" aria-pressed="true">\uACE0\uC18D\uAD6D\uB3C4</button><button data-k="hs" aria-pressed="true">\uACE0\uC18D \uCCA0\uB3C4</button><button data-k="rail" aria-pressed="false">\uC77C\uBC18 \uCCA0\uB3C4</button><button data-k="air" aria-pressed="true">\uACF5\uD56D</button><button data-k="port" aria-pressed="true">\uD56D\uAD6C</button></div><h2>\uACE0\uC18D\uAD6D\uB3C4</h2><ul class="rows" id="rd"></ul><p class="note">\uAE38\uC758 \uC790\uB9AC\uB294 \uC624\uD508\uC2A4\uD2B8\uB9AC\uD2B8\uB9F5(2026\uB144 12\uC6D4)\uC744 \uC37C\uB2E4. \uC6C0\uC9C1\uC774\uB294 \uAE30\uCC28\uC640 \uBE44\uD589\uAE30\uC640 \uBC30\uB294 \uD06C\uAC8C \uADF8\uB9B0 \uBAA8\uD615\uC774\uACE0, \uB2E4\uB2C8\uB294 \uAE38\uC740 \uBCF4\uAE30\uB85C \uBA87 \uAC1C\uB9CC \uACE8\uB790\uB2E4. \uACE0\uC18D \uCCA0\uB3C4\uB294 \uC804\uC6A9\uC73C\uB85C \uB193\uC740 \uC120\uB85C\uB9CC \uADF8\uB838\uB2E4. \uACE0\uC18D \uC5F4\uCC28\uB294 \uC77C\uBC18 \uCCA0\uB3C4\uB85C\uB3C4 \uB2E4\uB2CC\uB2E4.</p>');let[n,s,r]=await Promise.all([t.base(),t.need("place"),t.need("roads")]);if(!e())return;t.line("road",()=>new te(r.road.flatMap(h=>h.l),{color:"#f6b53a",width:2.8,flow:.8})),t.line("rail",()=>new te(r.rail.filter(h=>!h.h).flatMap(h=>h.l),{color:"#e9edf0",width:2,dash:[3,1.9,240]})),t.line("hs",()=>new te(r.rail.filter(h=>h.h).flatMap(h=>h.l),{color:"#5fd0e8",width:4}));let a={road:1,hs:1,rail:0,air:1,port:1},o=[["\uC778\uCC9C\uAD6D\uC81C\uACF5\uD56D",126.44,37.46,1],["\uAE40\uD3EC\uAD6D\uC81C\uACF5\uD56D",126.79,37.56],["\uAE40\uD574\uAD6D\uC81C\uACF5\uD56D",128.94,35.18],["\uC81C\uC8FC\uAD6D\uC81C\uACF5\uD56D",126.49,33.51,1],["\uB300\uAD6C\uAD6D\uC81C\uACF5\uD56D",128.65,35.9],["\uCCAD\uC8FC\uAD6D\uC81C\uACF5\uD56D",127.5,36.72],["\uBB34\uC548\uAD6D\uC81C\uACF5\uD56D",126.38,34.99],["\uAD11\uC8FC\uACF5\uD56D",126.81,35.13],["\uC5EC\uC218\uACF5\uD56D",127.617,34.84],["\uC6B8\uC0B0\uACF5\uD56D",129.35,35.59],["\uD3EC\uD56D\uACBD\uC8FC\uACF5\uD56D",129.42,35.99],["\uC0AC\uCC9C\uACF5\uD56D",128.07,35.09],["\uAD70\uC0B0\uACF5\uD56D",126.616,35.904],["\uC6D0\uC8FC\uACF5\uD56D",127.96,37.44],["\uC591\uC591\uAD6D\uC81C\uACF5\uD56D",128.67,38.06]],l=[["\uBD80\uC0B0\uD56D",129.05,35.1,1],["\uC778\uCC9C\uD56D",126.62,37.46,1],["\uAD11\uC591\uD56D",127.68,34.91],["\uC6B8\uC0B0\uD56D",129.38,35.5],["\uD3C9\uD0DD\xB7\uB2F9\uC9C4\uD56D",126.84,36.97],["\uD3EC\uD56D\uD56D",129.4,36.03],["\uBAA9\uD3EC\uD56D",126.38,34.78],["\uAD70\uC0B0\uD56D",126.6,35.97],["\uB3D9\uD574\uD56D",129.14,37.49],["\uC81C\uC8FC\uD56D",126.54,33.52]],c=()=>{_e(i,"#ly button",h=>h.setAttribute("aria-pressed",!!a[h.dataset.k])),t.showLines({road:a.road,hs:a.hs,rail:a.rail,nation:.7,sido:.35}),t.S.lab.set("p",[...a.air?o.map(([h,u,f,d])=>se(h.replace("\uAD6D\uC81C\uACF5\uD56D","").replace("\uACF5\uD56D","")+" \uACF5\uD56D",t.tools.xy(u,f).x,t.tools.xy(u,f).y,{size:d?17:15,mark:"star",mc:"#6a4fb0",ms:7,r:d?1:3,max:d?1e3:480,n:h})):[],...a.port?l.map(([h,u,f,d])=>se(h,t.tools.xy(u,f).x,t.tools.xy(u,f).y,{size:d?17:15,mark:"dot",mc:"#1f7fb5",ms:6.5,r:d?1:3,max:d?1e3:480})):[]]),Qh(t,r,a)};c(),_e(i,"#ly button",h=>h.onclick=()=>{a[h.dataset.k]=a[h.dataset.k]?0:1,c()}),t.S.lab.set("c",mo(n,{max:170})),t.S.lab.set("w",$e(s,1));for(let h of r.road.filter(u=>u.r&&/^\d+$/.test(u.r)&&+u.r<=65).sort((u,f)=>u.r-f.r||u.n.localeCompare(f.n))){if(/지선/.test(h.n))continue;let u=fe(`<li><button><i style="--k:#f6b53a"></i><b>${h.n}</b><span>${+h.r}\uD638\uC120</span></button></li>`);u.firstChild.onclick=()=>{t.dropLine("one"),t.line("one",()=>new te(h.l,{color:"#ff5a36",width:6,lift:.02})),t.showLines({road:.5,hs:a.hs,rail:a.rail,nation:.7,sido:.35,one:1});let f=1e9,d=-1e9,g=1e9,x=-1e9;for(let m of h.l)for(let p=0;p<m.length;p+=2)f=Math.min(f,m[p]),d=Math.max(d,m[p]),g=Math.min(g,m[p+1]),x=Math.max(x,m[p+1]);t.at({x:(f+d)/2,y:(g+x)/2},Math.max(80,Math.hypot(d-f,x-g)/100*1.75),0,56)},q("#rd",i).append(u)}}}]},Jh,{id:"history",n:"\uC5ED\uC0AC",title:"\uC5ED\uC0AC \uC9C0\uB3C4",color:"#8f3b2b",subs:[{n:"\uB098\uB77C\uC758 \uBCC0\uD654",go:async(i,t,e,n)=>{t.setStyle("hanji"),t.ink(!0);let s=await t.need("history"),r=await t.base();if(!e())return;De(i,'<div class="chips" id="er"></div><div id="et"></div>');let a=null,o=l=>{let c=s[l];t.pop(null),_e(i,"#er button",(f,d)=>f.setAttribute("aria-pressed",+f.dataset.i===l)),c.reg.length?(t.fill("h_"+c.i,()=>new wn(c.reg.map(f=>({r:f.rr||f.r.map(d=>[d]),c:f.c})))),t.showFill("h_"+c.i,f=>[f.c,.7])):t.showFill(null);let h={};(c.lines||[]).forEach((f,d)=>{t.line("h_"+c.i+d,()=>new te([f.l],{color:f.c,width:5,lift:.02,dash:c.i==="imjin"?[7,4.5,150,.35]:null})),h["h_"+c.i+d]=1}),t.showLines(c.i==="war"?{}:h),t.S.props.set("e",(jh[c.i]||[]).map(f=>{let d=_s.find(g=>g.m===f);return{...d,...t.tools.xy(d.lo,d.la),k:.56,n:null}})),t.S.props.onpick=f=>{let d=_s.find(g=>g.m===f.m);t.pop({n:d.n,d:d.d,s:d.age,x:f.x,y:f.y})},t.S.lab.set("h",[...c.reg.map(f=>se(f.n,...f.l,{f:"serif",size:(innerWidth<761?20:29)*(f.n==="\uAC00\uC57C"?.8:1),space:innerWidth<761?.05:.25,r:-3,force:1,c:"#2a1610"})),...c.pts.map(f=>se(f.n,f.x,f.y,{size:17,mark:{cap:"star",battle:"x",site:"sq",fort:"dot"}[f.k],mc:{cap:"#b8321f",battle:"#b8321f",site:"#2f5f3a",fort:"#4a3a6a"}[f.k],ms:f.k==="cap"?7:5.5,r:f.k==="cap"?1:2,click:f.d}))]);let u={gojoseon:{x:-150,z:-130,d:1050},nambuk:{x:50,z:-150,d:2150},goryeo:{x:-20,z:40,d:1600},joseon:{x:30,z:0,d:1800},imjin:{x:0,z:200,d:1050},war:{x:20,z:40,d:1500}}[c.i]||{x:20,z:-10,d:1800};if(t.view({p:66,...u}),q("#et",i).innerHTML=`<h2 style="margin-top:0;font-size:24px">${c.n}</h2><p>${c.y}</p><p>${c.note}</p>${c.step?`<ul class="rows" id="st">${c.step.map((f,d)=>`<li><button data-k="${d}" aria-pressed="false"><b>${f.n}</b></button></li>`).join("")}</ul><p id="sd2"></p>`:""}<h2>\uC9C0\uB3C4\uC5D0\uC11C \uCC3E\uC544\uBCF4\uAE30</h2><ul class="rows">${c.pts.map((f,d)=>`<li><button data-p="${d}"><i class="${f.k==="site"?"":"rd"}" style="--k:${{cap:"#b8321f",battle:"#b8321f",site:"#2f5f3a",fort:"#4a3a6a"}[f.k]}"></i><b>${f.n}</b><span>${{cap:"\uB3C4\uC74D",battle:"\uC2F8\uC6C0\uD130",site:"\uC720\uC801\uACFC \uC7A5\uC18C",fort:"\uACE0\uC744"}[f.k]}</span></button></li>`).join("")}</ul><p class="note">\uC61B \uB098\uB77C\uC758 \uACBD\uACC4\uB294 \uB0A8\uC740 \uAE30\uB85D\uC774 \uC801\uC5B4 \uC5B4\uB9BC\uC73C\uB85C \uADF8\uB9B0 \uCD94\uC815\uC120\uC774\uB2E4. \uC5F0\uB3C4\uC640 \uB0B4\uC6A9\uC740 \uCD08\uB4F1 \uC0AC\uD68C \uAD50\uACFC\uC11C \uC218\uC900\uC5D0 \uB9DE\uCD94\uC5C8\uACE0, \uC758\uACAC\uC774 \uAC08\uB9AC\uB294 \uACF3\uC740 \uCD94\uC815\uC774\uB77C\uACE0 \uC801\uC5C8\uB2E4.</p>`,_e(i,"[data-p]",f=>f.onclick=()=>{let d=c.pts[f.dataset.p];t.at(d,120,0,50),t.pop({n:d.n,d:d.d,x:d.x,y:d.y})}),c.step){let f=d=>{let g=c.step[d];_e(i,"#st button",m=>m.setAttribute("aria-pressed",+m.dataset.k===d)),q("#sd2",i).textContent=g.d;let x={};c.step.forEach((m,p)=>{t.line("w"+p,()=>new te(m.l,{color:["#4a3a6a","#b8321f","#1f6f8f","#b06a1a","#2a2320"][p],width:6,lift:.02})),x["w"+p]=p===d?1:p<d?.22:0}),t.showLines(x)};_e(i,"#st button",d=>d.onclick=()=>f(+d.dataset.k)),f(0)}};s.forEach((l,c)=>{let h=fe(`<button data-i="${c}" aria-pressed="false">${l.n.replace("\uC758 \uC804\uC131\uAE30"," \uC804\uC131\uAE30")}</button>`);h.onclick=()=>o(c),q("#er",i).append(h)}),o(n.era??2)}}]},{id:"whatif",n:"\uB9CC\uC57D\uC5D0",title:"\uB9CC\uC57D\uC5D0 \uBC14\uB2E4\uAC00 \uBC14\uB010\uB2E4\uBA74",color:"#3a5596",subs:[{n:"\uBC14\uB2F7\uBB3C \uB192\uC774",go:async(i,t,e)=>{t.setStyle("sat"),t.season(!0,7),t.view({x:-10,z:215,d:930,p:58}),De(i,`<p>\uBC14\uB2F7\uBB3C\uC758 \uB192\uC774\uB97C \uBC14\uAFB8\uC5B4 \uBCF4\uC790. \uC6B0\uB9AC\uB098\uB77C \uC9C0\uB3C4\uAC00 \uC5B4\uB5BB\uAC8C \uB2EC\uB77C\uC9C8\uAE4C?</p>${Vl("sl","\uBC14\uB2F7\uBB3C \uB192\uC774",-130,80,1,0,l=>l>0?`${l}m \uB192\uC544\uC9D0`:l<0?`${-l}m \uB0AE\uC544\uC9D0`:"\uC9C0\uAE08")}<div class="chips"><button data-v="0">\uC9C0\uAE08</button><button data-v="1">1m \uB192\uC544\uC9C0\uBA74</button><button data-v="5">5m \uB192\uC544\uC9C0\uBA74</button><button data-v="70">\uBE59\uD558\uAC00 \uBAA8\uB450 \uB179\uC73C\uBA74</button><button data-v="-120">\uBE59\uD558\uAE30 \uB54C</button></div><p id="tx"></p><button class="act" id="dry">\uBC14\uB2F7\uBB3C\uC744 \uBAA8\uB450 \uBE7C \uBCF4\uAE30</button><h2>\uAC00\uAE4C\uC774 \uBCF4\uAE30</h2><div class="chips"><button data-g="0">\uC0C8\uB9CC\uAE08\uACFC \uAD70\uC0B0</button><button data-g="1">\uC778\uCC9C\uACFC \uC11C\uC6B8</button><button data-g="2">\uBD80\uC0B0\uACFC \uAE40\uD574</button><button data-g="3">\uC6B8\uB989\uB3C4 \uBC11\uC758 \uBC14\uB2E4</button></div><p class="note">\uB545 \uB192\uC774\uB9CC \uBCF4\uACE0 \uC148\uD55C \uADF8\uB9BC\uC774\uB2E4. \uB451\uACFC \uBC29\uD30C\uC81C, \uBC00\uBB3C\uACFC \uC370\uBB3C\uC740 \uB123\uC9C0 \uC54A\uC558\uB2E4. \uC595\uC740 \uBC14\uB2E4\uC758 \uAE4A\uC774\uC640 1~2m \uB192\uC774\uB294 \uC5B4\uB9BC\uC774\uB2E4.</p>`);let n=await t.need("place");if(await t.base(),!e())return;t.S.lab.set("s",[...$e(n),...go(n)]),t.showLines({nation:.5});let s=l=>l>=60?"\uC9C0\uAD6C\uC758 \uC5BC\uC74C\uC774 \uBAA8\uB450 \uB179\uC73C\uBA74 \uBC14\uB2E4\uAC00 \uC57D 70m \uB192\uC544\uC9C4\uB2E4\uACE0 \uACFC\uD559\uC790\uB4E4\uC740 \uC148\uD55C\uB2E4. \uC11C\uD574\uC548\uACFC \uB0A8\uD574\uC548\uC758 \uD3C9\uC57C\uC640 \uD070 \uB3C4\uC2DC\uAC00 \uB300\uBD80\uBD84 \uBB3C\uC5D0 \uC7A0\uAE34\uB2E4.":l>=3?"\uC11C\uD574\uC548\uACFC \uB099\uB3D9\uAC15 \uD558\uB958\uCC98\uB7FC \uB0AE\uC740 \uD3C9\uC57C\uBD80\uD130 \uBB3C\uC774 \uB4E4\uC5B4\uC628\uB2E4.":l>0?"\uC9C0\uAD6C\uAC00 \uB354\uC6CC\uC9C0\uBA74\uC11C \uBC14\uB2F7\uBB3C\uC758 \uB192\uC774\uB294 \uC870\uAE08\uC529 \uC62C\uB77C\uAC00\uACE0 \uC788\uB2E4. \uB0AE\uC740 \uBC14\uB2F7\uAC00\uC640 \uAC04\uCC99\uC9C0\uAC00 \uAC00\uC7A5 \uBA3C\uC800 \uC704\uD5D8\uD574\uC9C4\uB2E4.":l<=-100?"\uC57D 2\uB9CC \uB144 \uC804 \uBE59\uD558\uAE30\uC5D0\uB294 \uBC14\uB2E4\uAC00 \uC9C0\uAE08\uBCF4\uB2E4 \uC57D 120m \uB0AE\uC558\uB2E4. \uD669\uD574\uB294 \uB300\uBD80\uBD84 \uB545\uC774\uC5C8\uACE0 \uC81C\uC8FC\uB3C4\uB3C4 \uC721\uC9C0\uC640 \uC774\uC5B4\uC838 \uC788\uC5C8\uB2E4.":l<0?"\uC595\uC740 \uD669\uD574\uBD80\uD130 \uB545\uC774 \uB4DC\uB7EC\uB09C\uB2E4.":"\uC9C0\uAE08\uC758 \uBC14\uB2F7\uAC00\uB2E4.",r=l=>{q("#sl",i).value=l,q("#slO",i).textContent=l>0?`${l}m \uB192\uC544\uC9D0`:l<0?`${-l}m \uB0AE\uC544\uC9D0`:"\uC9C0\uAE08",q("#tx",i).textContent=s(l),t.to("sea",at.uSea,l,2.6),q("#dry",i).textContent="\uBC14\uB2F7\uBB3C\uC744 \uBAA8\uB450 \uBE7C \uBCF4\uAE30",a=!1},a=!1;q("#sl",i).oninput=l=>r(+l.target.value),_e(i,"[data-v]",l=>l.onclick=()=>r(+l.dataset.v)),r(0),q("#dry",i).onclick=()=>{if(a){r(0);return}a=!0,q("#dry",i).textContent="\uBC14\uB2F7\uBB3C \uB2E4\uC2DC \uCC44\uC6B0\uAE30",q("#slO",i).textContent="\uBAA8\uB450 \uBE8C",q("#tx",i).textContent="\uB3D9\uD574\uB294 \uAE4A\uC740 \uACF3\uC774 3,000m\uAC00 \uB118\uB294\uB2E4. \uC6B8\uB989\uB3C4\uC640 \uB3C5\uB3C4\uB294 \uBC14\uB2E4 \uBC11\uC5D0\uC11C \uC19F\uC740 \uD070 \uD654\uC0B0\uC758 \uAF2D\uB300\uAE30\uB2E4. \uD669\uD574\uB294 \uC544\uC8FC \uC595\uC740 \uBC14\uB2E4\uC600\uB2E4.",t.to("sea",at.uSea,-4200,1.1)};let o=[[126.7,35.85,85,0,36],[126.7,37.45,95,0,36],[128.95,35.18,70,0,36],[131.2,37.4,330,-20,30]];_e(i,"[data-g]",l=>l.onclick=()=>{let[c,h,u,f,d]=o[l.dataset.g];t.at(t.tools.xy(c,h),u,f,d)})}}]}];function bg(i){let t=i.charCodeAt(i.length-1)-44032;return t>=0&&t%28?"\uC740":"\uB294"}async function eu(i,t,e,n){let s=n==="temp";t.setStyle(n),t.view({x:10,z:-10,d:1500,p:70}),t.season(!1),De(i,`<p>${s?"\uB0A8\uCABD\uC73C\uB85C \uAC08\uC218\uB85D, \uBC14\uB2E4\uC5D0 \uAC00\uAE4C\uC6B8\uC218\uB85D \uACA8\uC6B8\uC774 \uB530\uB73B\uD558\uB2E4. \uB192\uC740 \uC0B0\uC740 \uC5EC\uB984\uC5D0\uB3C4 \uC11C\uB298\uD558\uB2E4.":"\uC6B0\uB9AC\uB098\uB77C\uB294 \uC5EC\uB984\uC5D0 \uBE44\uAC00 \uAC00\uC7A5 \uB9CE\uC774 \uC628\uB2E4. \uD55C \uD574 \uAC15\uC218\uB7C9\uC758 \uC808\uBC18 \uB118\uAC8C \uC5EC\uB984\uC5D0 \uBAB0\uB9B0\uB2E4."} \uB2EC\uC744 \uC62E\uAE30\uBA70 \uC0C9\uC774 \uBC14\uB00C\uB294 \uBAA8\uC2B5\uC744 \uBCF4\uC790.</p>${Vl("mo","\uB2EC",1,12,1,s?1:7,m=>m+"\uC6D4")}<button class="act" id="pl">\uD55C \uD574\uB97C \uC774\uC5B4 \uBCF4\uAE30</button><div class="grad" style="background:linear-gradient(90deg,${s?"#334d9e,#6badd6,#f7f2c7,#f29e4d,#b82924":"#f6f1de,#b3daca,#4da8bd,#2166a8,#1f2970"})"></div><div class="gradT"><span>${s?"\uC601\uD558 25\u2103":"0mm"}</span><span>${s?"0\u2103 \uB458\uB808":"200mm"}</span><span>${s?"28\u2103":"400mm"}</span></div><h2 id="sn"></h2><canvas class="ch" id="ch" role="img" aria-label="\uC6D4\uD3C9\uADE0 \uAE30\uC628\uACFC \uAC15\uC218\uB7C9 \uADF8\uB798\uD504"></canvas><p id="st"></p><div class="chips" id="ss"></div><p class="note">1991\uB144\uBD80\uD130 2020\uB144\uAE4C\uC9C0\uC758 \uD3C9\uADE0\uC774\uB2E4. \uD55C \uD574 \uAC12\uC740 \uAE30\uC0C1\uCCAD \uAE30\uD6C4 \uD1B5\uACC4, \uB2EC\uB9C8\uB2E4\uC758 \uAC12\uC740 \uC138\uACC4 \uAE30\uC0C1 \uC790\uB8CC(GHCN)\uB97C \uC37C\uB2E4. \uAD00\uCE21\uC18C \uC0AC\uC774\uC758 \uC0C9\uC740 \uAC70\uB9AC\uC640 \uB545 \uB192\uC774\uB85C \uC148\uD55C \uCD94\uC815\uC774\uB2E4.${s?" \uAC80\uC740 \uC120\uC740 5\u2103\uB9C8\uB2E4 \uADF8\uC740 \uB4F1\uC628\uC120\uC774\uB2E4.":""}</p>`);let[r,a,o]=await Promise.all([t.climate(),t.base(),t.need("place")]);if(!e())return;at.uRange.value.set(-25,28,0,400),t.ink(!0),t.showLines({nation:1,sido:.35});let c=(m=>r.st.find(p=>p.n===m))("\uC11C\uC6B8"),h=s?1:7,u=r.st.filter(m=>m.mt),f=()=>{let m=(Math.round(h)+11)%12;t.S.lab.set("c",r.st.map(p=>{let v=p.mt?s?p.mt[m].toFixed(1)+"\u2103":Xt(p.mp[m])+"mm":"";return se(p.n,p.x,p.y,{size:16,mark:"dot",mc:p.mt?"#262b2d":"#8a8f8c",ms:4,sub:v||void 0,r:p===c?0:p.mt?1:4,max:p.mt?2e3:330,click:()=>d(p)})}))},d=m=>{c=m,q("#sn",i).textContent=m.n,q("#st",i).textContent=`\uD55C \uD574 \uD3C9\uADE0 \uAE30\uC628 ${m.t}\u2103, \uD55C \uD574 \uAC15\uC218\uB7C9 ${Xt(m.p)}mm. \uAD00\uCE21\uC18C \uB192\uC774\uB294 ${Xt(m.e)}m\uB2E4.`;let p=q("#ch",i);p.hidden=!m.mt,m.mt&&Mg(p,{bars:m.mp,line:m.mt,color:"#3f8fc0",cl:"#c8442e"}),_e(i,"#ss button",v=>v.setAttribute("aria-pressed",v.textContent===m.n)),f()};for(let m of u){let p=fe(`<button aria-pressed="false">${m.n}</button>`);p.onclick=()=>d(m),q("#ss",i).append(p)}t.S.lab.set("w",$e(o,1)),d(c);let g=0,x=(m,p)=>{h=m;let v=Math.round(m)||12;q("#mo",i).value=v,q("#moO",i).textContent=v+"\uC6D4",p||t.month(v-1),g!==v&&(g=v,f())};x(h),q("#mo",i).oninput=m=>{t.play=null,q("#pl",i).textContent="\uD55C \uD574\uB97C \uC774\uC5B4 \uBCF4\uAE30",x(+m.target.value)},q("#pl",i).onclick=()=>{if(t.play){t.play=null,q("#pl",i).textContent="\uD55C \uD574\uB97C \uC774\uC5B4 \uBCF4\uAE30";return}q("#pl",i).textContent="\uBA48\uCD94\uAE30";let m=+q("#mo",i).value;t.play=p=>(m+=p*.9,m>12.5&&(m-=12),at.uMonth.value=(m-1+12)%12,x(m,1),!0)}}var Sg={dist:'<path d="M4 17 17 4l5 5L9 22z"/><path d="m8 13 2 2M11 10l3 3M14 7l2 2"/>',cut:'<path d="M3 21h20"/><path d="m3 17 5-7 4 4 5-9 6 12"/>',ex:'<path d="M4 21 12 7l8 14z"/><path d="M23 6v13M20.500 8.500 23 6l2.500 2.500M20.500 16.500 23 19l2.500-2.500" transform="translate(-1 0)"/>',name:'<path d="M5 20 12 5l7 15M7.500 15h9"/>',set:'<circle cx="13" cy="13" r="3.500"/><path d="M13 3.500v3M13 19.500v3M3.500 13h3M19.500 13h3M6.300 6.300l2.100 2.100M17.600 17.600l2.100 2.100M6.300 19.700l2.100-2.100M17.600 8.400l2.100-2.100"/>',full:'<path d="M4 9V4h5M22 9V4h-5M4 17v5h5M22 17v5h-5"/>'};function nu(i){let t={},e=q("#tools"),n=null,s=[],r=(v,y,_)=>{let T=fe(`<button aria-label="${y}" title="${y}"><svg viewBox="0 0 26 26" aria-hidden="true">${Sg[v]}</svg>${y}</button>`);return T.onclick=_,e.append(T),T};t.xy=(v,y)=>{let T=.00669437999014,w=T/(1-T),E=Math.PI/180,R=Y=>6378137*((1-T/4-3*T*T/64)*Y-(3*T/8+3*T*T/32)*Math.sin(2*Y)+15*T*T/256*Math.sin(4*Y)),b=y*E,M=Math.sin(b),C=Math.cos(b),L=Math.tan(b),N=6378137/Math.sqrt(1-T*M*M),O=w*C*C,V=(v-127.5)*E*C,k=L*L;return{x:N*(V+(1-k+O)*V**3/6)/10,y:(R(b)-R(38*E)+N*L*(V*V/2+(5-k+9*O)*V**4/24))/10}};let a=r("dist","\uAC70\uB9AC",()=>c("dist")),o=r("cut","\uB2E8\uBA74\uB3C4",()=>c("cut")),l=r("ex","\uB192\uC774",()=>{let v=q("#sheet");if(n==="ex"){t.reset();return}t.reset(),n="ex",l.setAttribute("aria-pressed",!0),v.hidden=!1,v.innerHTML=`<header><b>\uB192\uC774 \uBD80\uD480\uB9AC\uAE30</b><button>\uB2EB\uAE30</button></header><div class="rng"><label for="exR">\uC0B0\uC744 \uC2E4\uC81C\uBCF4\uB2E4 \uB192\uAC8C \uADF8\uB9AC\uAE30</label><output id="exO">${i.exV}\uBC30</output><input id="exR" type="range" min="1" max="6" step="0.500" value="${i.exV}"></div><p style="margin:0">1\uBC30\uAC00 \uC2E4\uC81C \uBAA8\uC2B5\uC774\uB2E4. \uB098\uB77C \uC804\uCCB4\uB97C \uBCFC \uB54C\uB294 \uC0B0\uC774 \uB108\uBB34 \uB0AE\uC544 \uBCF4\uC5EC\uC11C \uBD80\uD480\uB824 \uADF8\uB9B0\uB2E4. \uBA40\uB9AC\uC11C \uBCFC\uC218\uB85D \uC800\uC808\uB85C \uB354 \uBD80\uD480\uB9B0\uB2E4.</p>`,q("button",v).onclick=t.reset,q("#exR").oninput=y=>i.exag(+y.target.value)});r("name","\uC774\uB984",v=>{let y=i.S.lab;y.on=!y.on,v.currentTarget.setAttribute("aria-pressed",!y.on),i.say(y.on?"\uC774\uB984\uC744 \uBCF4\uC5EC \uC900\uB2E4.":"\uC774\uB984\uC744 \uAC10\uCD98\uB2E4."),i.S.wake()}),document.fullscreenEnabled&&r("full","\uC804\uCCB4 \uD654\uBA74",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>i.say("\uC5EC\uAE30\uC5D0\uC11C\uB294 \uC804\uCCB4 \uD654\uBA74\uC744 \uC4F8 \uC218 \uC5C6\uB2E4."))),r("set","\uC124\uC815",()=>u());function c(v){let y=n===v;t.reset(),!y&&(i.pop(null),n=v,s=[],(v==="dist"?a:o).setAttribute("aria-pressed",!0),q("#app").classList.add("aim"),i.say(v==="dist"?"\uC9C0\uB3C4\uC5D0\uC11C \uB450 \uACF3\uC744 \uB20C\uB7EC \uBCF4\uC790.":"\uC790\uB97C \uACF3\uC758 \uC2DC\uC791\uACFC \uB05D\uC744 \uB20C\uB7EC \uBCF4\uC790.",0))}t.reset=()=>{n=null,s=[],e.querySelectorAll("[aria-pressed]").forEach(v=>{v!==e.children[3]&&v.removeAttribute("aria-pressed")}),q("#app").classList.remove("aim"),q("#sheet").hidden=!0,i.say(""),i.dropLine("tool"),i.S.lab.set("tool",null),i.S.cam.fly?.path&&i.S.cam.stop()};let h=v=>{if(i.dropLine("tool"),v.length>1){let y=i.line("tool",()=>new te([v.flatMap(_=>[_[0]*100,-_[1]*100])],{color:"#ffd23f",width:5,lift:.03,step:3}));y.k=1,y.want=1}i.S.wake()};t.click=v=>{if(n!=="dist"&&n!=="cut")return!1;if(!v)return!0;if(s.push([v.x,v.z]),i.S.lab.set("tool",s.map((_,T)=>{let w=0;for(let E=1;E<=T;E++)w+=Math.hypot(s[E][0]-s[E-1][0],s[E][1]-s[E-1][1]);return{t:T?(w<10?w.toFixed(1):Xt(w))+" km":"\uC2DC\uC791",x:_[0]*100,y:-_[1]*100,mark:"dot",mc:"#d9342b",ms:6,size:19,r:0,force:1,badge:"#fff8e0",c:"#262b2d"}})),h(s),n==="dist"){if(s.length>1){let _=s.slice(1).reduce((T,w,E)=>T+Math.hypot(w[0]-s[E][0],w[1]-s[E][1]),0);i.say(`\uACE7\uC740 \uAC70\uB9AC\uB85C ${_<10?_.toFixed(1):Xt(_)}km\uB2E4. \uC774\uC5B4\uC11C \uB354 \uB20C\uB7EC\uB3C4 \uB41C\uB2E4.`,0)}}else if(s.length===2){let[_,T]=s;t.profile(_,T)}return!0},t.profile=async(v,y,_)=>{t.reset(),n="pf",o.setAttribute("aria-pressed",!0),h([v,y]);let T=Math.hypot(y[0]-v[0],y[1]-v[1]);i.say("\uB545 \uB192\uC774\uB97C \uC7AC\uB294 \uC911\uC774\uB2E4.",0);let w=480,E=[];for(let F=0;F<=w;F++)E.push([v[0]+(y[0]-v[0])*F/w,v[1]+(y[1]-v[1])*F/w]);let R=[];for(let F=0;F<=w;F+=6)R.push(E[F]);let b=-(y[1]-v[1])/T,M=(y[0]-v[0])/T;if(i.view({x:(v[0]+y[0])/2-b*0,z:(v[1]+y[1])/2+T*.1,d:T*1.45+10,p:44,h:Math.atan2(-(y[0]-v[0])*0+b*-1*0,1)*0},1400),await i.S.ter.ensure(R,T>120?3:T>40?4:5),n!=="pf")return;i.say("");let C=E.map(F=>i.S.ter.heightAt(...F)),L=Math.max(100,...C),N=Math.min(0,Math.max(-400,Math.min(...C))),O=q("#sheet");O.hidden=!1;let V=C.indexOf(Math.max(...C));O.innerHTML=`<header><b>${_||"\uB545\uC744 \uC790\uB978 \uC606\uBAA8\uC2B5"}</b><span>\uAE38\uC774 ${T<10?T.toFixed(1):Xt(T)}km, \uAC00\uC7A5 \uB192\uC740 \uACF3 \uC57D ${Xt(Math.max(...C))}m</span><button>\uB2EB\uAE30</button></header><canvas></canvas>`,q("button",O).onclick=t.reset;let k=q("canvas",O),Y=F=>{let K=Math.min(2,devicePixelRatio||1),ot=k.clientWidth,mt=k.clientHeight;if(!ot)return;k.width=ot*K,k.height=mt*K;let et=k.getContext("2d");et.scale(K,K);let Nt=58,jt=14,Wt=16,J=24,j=Tt=>Nt+(ot-Nt-jt)*Tt/w,ht=Tt=>Wt+(mt-Wt-J)*(L-Tt)/(L-N);et.font='500 14px "IBM Plex Sans KR",sans-serif';let It=[50,100,200,250,500,1e3].find(Tt=>(L-N)/Tt<=5)||1e3;et.textAlign="right";for(let Tt=Math.ceil(N/It)*It;Tt<=L;Tt+=It)et.strokeStyle="#d9cfb6",et.lineWidth=1,et.beginPath(),et.moveTo(Nt,ht(Tt)+.5),et.lineTo(ot-jt,ht(Tt)+.5),et.stroke(),et.fillStyle="#5a5f5c",et.fillText(Xt(Tt)+"m",Nt-7,ht(Tt)+5);N<0&&(et.fillStyle="#a9d3e6",et.fillRect(Nt,ht(0),ot-Nt-jt,ht(N)-ht(0)));let _t=et.createLinearGradient(0,ht(L),0,ht(0));_t.addColorStop(0,"#a5673c"),_t.addColorStop(.45,"#d9b05c"),_t.addColorStop(1,"#8fb56c"),et.beginPath(),et.moveTo(j(0),ht(N)),C.forEach((Tt,be)=>et.lineTo(j(be),ht(Math.max(N,Tt)))),et.lineTo(j(w),ht(N)),et.closePath(),et.fillStyle=_t,et.fill(),et.beginPath(),C.forEach((Tt,be)=>et.lineTo(j(be),ht(Math.max(N,Tt)))),et.strokeStyle="#4a3420",et.lineWidth=1.8,et.stroke(),et.fillStyle="#5a5f5c",et.textAlign="center";for(let Tt=0;Tt<=4;Tt++)et.fillText(Xt(T*Tt/4)+"km",Math.min(ot-28,Math.max(Nt+10,j(w*Tt/4))),mt-6);et.strokeStyle="#d9342b",et.lineWidth=2,et.beginPath(),et.moveTo(j(F),Wt),et.lineTo(j(F),mt-J),et.stroke(),et.beginPath(),et.arc(j(F),ht(Math.max(N,C[F])),5,0,7),et.fillStyle="#d9342b",et.fill(),et.font='700 15px "IBM Plex Sans KR",sans-serif',et.textAlign=j(F)>ot-90?"right":"left",et.fillStyle="#262b2d",et.fillText(C[F]<0?`\uBC14\uB2E4 ${Xt(-C[F])}m`:Xt(C[F])+"m",j(F)+(j(F)>ot-90?-9:9),Wt+6),i.S.lab.set("tool",[{t:C[F]<0?"\uBC14\uB2E4":Xt(C[F])+"m",x:E[F][0]*100,y:-E[F][1]*100,mark:"dot",mc:"#d9342b",ms:7,size:18,force:1,r:0,badge:"#fff8e0",c:"#262b2d"}]),i.S.wake()};Y(V),k.onpointermove=k.onpointerdown=F=>{let K=k.getBoundingClientRect();Y(Math.max(0,Math.min(w,Math.round((F.clientX-K.left-58)/(K.width-72)*w))))}},t.fly=(v,y)=>{let _=q("#sheet");t.reset(),_.hidden=!1,_.innerHTML=`<header><b>${y.name}</b><span id="flT"></span><button id="flP">\uC7A0\uAE50 \uBA48\uCDA4</button><button id="flX">\uADF8\uB9CC</button></header>`;let T={d:y.d,p:y.p,sec:y.sec,onstep:(E,R)=>{let b=Math.round(E*100);if(b!==T.q){T.q=b;let M=i.region(R[0],R[1]);q("#flT").textContent=`${M?M.n+", ":""}${b}% \uC9C0\uB0AC\uB2E4`}},end:()=>{_.hidden=!0,y.end&&y.end()}};i.S.cam.go({x:v[0][0],z:v[0][1],d:y.d*1.4,p:y.p+8},1800);let w=i.seq;setTimeout(()=>{i.seq===w&&!_.hidden&&(i.S.cam.follow(v,T),T.live=i.S.cam.fly)},2300),q("#flX",_).onclick=()=>{i.S.cam.stop(),_.hidden=!0},q("#flP",_).onclick=E=>{let R=i.S.cam.fly;!R||!R.path||(R.paused=!R.paused,E.target.textContent=R.paused?"\uB2E4\uC2DC \uB0A0\uAE30":"\uC7A0\uAE50 \uBA48\uCDA4")},i.S.cam.onstop=()=>{_.hidden=!0,i.S.cam.onstop=null}};function u(){let v=q("#dlg"),y=i.S.lab.scale,_=(w,E,R)=>`<div class="chips" id="${w}">${E.map(([b,M])=>`<button data-k="${b}" aria-pressed="${String(b)===String(R)}">${M}</button>`).join("")}</div>`;v.innerHTML=`<h2>\uC124\uC815</h2><b>\uADF8\uB9BC \uD488\uC9C8</b>${_("sT",[["auto","\uAE30\uAE30\uC5D0 \uB9DE\uCDA4"],["high","\uB192\uC74C"],["mid","\uBCF4\uD1B5"],["low","\uAC00\uBCCD\uAC8C"]],i.store.get("tier")||"auto")}<b>\uC9C0\uB3C4 \uAE00\uC790 \uD06C\uAE30</b>${_("sF",[[1,"\uBCF4\uD1B5"],[1.25,"\uD06C\uAC8C"],[1.5,"\uC544\uC8FC \uD06C\uAC8C"]],y)}<b>\uB4F1\uACE0\uC120</b>${_("sC",[[1,"\uBCF4\uAE30"],[0,"\uAC10\uCD94\uAE30"]],i.contour?1:0)}<b>\uD587\uBE5B\uC774 \uB4DC\uB294 \uCABD</b>${_("sS",[["95,22","\uC544\uCE68"],["138,38","\uD55C\uB0AE \uC55E"],["200,55","\uD55C\uB0AE"],["262,20","\uC800\uB141"]],`${i.sunAz||138},${i.sunEl||38}`)}<button class="act alt" id="sB">\uC774 \uAE30\uAE30\uC5D0\uC11C \uC5BC\uB9C8\uB098 \uB9E4\uB044\uB7EC\uC6B4\uC9C0 \uC7AC\uAE30</button><p id="sR" class="note" style="margin-top:0">\uC9C0\uAE08 \uD488\uC9C8\uC740 ${{high:"\uB192\uC74C",mid:"\uBCF4\uD1B5",low:"\uAC00\uBCCD\uAC8C"}[i.S.tier]}\uC774\uB2E4.</p><details><summary style="min-height:44px;padding-top:9px">\uC790\uB8CC \uCD9C\uCC98</summary><p style="font-size:15px">\uC704\uC131\uC0AC\uC9C4: ESA WorldCover Sentinel-2 2021 \uD569\uC131(\uCF54\uD398\uB974\uB2C8\uCFE0\uC2A4 \uC13C\uD2F0\uB110 \uC790\uB8CC\uB97C \uACE0\uCCD0 \uC500, CC BY 4.0). \uB545 \uB192\uC774: Copernicus DEM GLO-30 \xA9 DLR e.V. 2010-2014, \xA9 Airbus Defence and Space GmbH 2014-2018, \uC720\uB7FD\uC5F0\uD569\uACFC ESA \uC81C\uACF5. \uB545\uC758 \uC4F0\uC784: \xA9 ESA WorldCover 2021. \uBC14\uB2E4 \uBC11: Mapzen \uC9C0\uD615 \uD0C0\uC77C(ETOPO1, GEBCO). \uACBD\uACC4, \uAE38, \uAC15: \xA9 OpenStreetMap contributors, Overture Maps Foundation(ODbL). \uC9C0\uAD6C\uBCF8\uACFC \uB458\uB808 \uB098\uB77C: NASA Blue Marble\uACFC \uAD6C\uB984 \uC0AC\uC9C4(three-globe \uAFB8\uB7EC\uBBF8, MIT), ESA WorldCover Sentinel-2. \uBC24 \uBD88\uBE5B: NOAA VIIRS, \uC138\uACC4\uC740\uD589 Light Every Night(CC BY 4.0). \uC778\uAD6C \uBD84\uD3EC: Meta\uC640 CIESIN\uC758 \uACE0\uD574\uC0C1\uB3C4 \uC815\uC8FC \uC9C0\uB3C4(CC BY 4.0). \uC778\uAD6C: \uD589\uC815\uC548\uC804\uBD80. \uAE30\uD6C4: \uAE30\uC0C1\uCCAD, NOAA GHCN-Daily. 3D \uC5D4\uC9C4: three.js(MIT).</p></details><button class="act" id="sX">\uB2EB\uAE30</button>`,v.showModal();let T=(w,E)=>v.querySelectorAll("#"+w+" button").forEach(R=>R.onclick=()=>{v.querySelectorAll("#"+w+" button").forEach(b=>b.setAttribute("aria-pressed",b===R)),E(R.dataset.k)});T("sT",w=>{i.store.set("tier",w==="auto"?"":w),location.reload()}),T("sF",w=>{i.S.lab.scale=+w,i.store.set("font",w),i.S.lab.cache.clear(),i.S.wake()}),T("sC",w=>{i.contour=+w,i.to("con",at.uContour,+w)}),T("sS",w=>{[i.sunAz,i.sunEl]=w.split(",").map(Number),i.sunTo([i.sunAz,i.sunEl]),i.S.wake()}),q("#sX",v).onclick=()=>v.close(),q("#sB",v).onclick=()=>{v.close(),i.say("\uC9C0\uB9AC\uC0B0 \uB458\uB808\uB97C \uB3CC\uBA70 \uC7AC\uB294 \uC911\uC774\uB2E4. 8\uCD08\uCBE4 \uAC78\uB9B0\uB2E4.",0);let w=t.xy(127.73,35.337);i.S.cam.go({x:w.x/100,z:-w.y/100,d:34,p:26,h:0},900);let E=0,R=0,b=0,M=0,C=0,L=()=>{let N=performance.now();if(!R){if(i.S.cam.fly||i.S.ter.active){C=N,requestAnimationFrame(L);return}R=N,C=N}let O=N-C;if(C=N,E++,M=Math.max(M,O),i.S.cam.t.h=i.S.cam.c.h=b+=O*.03,i.S.cam.dirty=!0,i.S.wake(),N-R<6e3)requestAnimationFrame(L);else{let V=E/((N-R)/1e3);i.say(`1\uCD08\uC5D0 ${V.toFixed(0)}\uBC88 \uADF8\uB838\uB2E4. ${V>50?"\uC544\uC8FC \uB9E4\uB044\uB7FD\uB2E4.":V>28?"\uC218\uC5C5\uC5D0 \uC4F0\uAE30\uC5D0 \uB109\uB109\uD558\uB2E4.":"\uB290\uB9AC\uB2E4. \uC124\uC815\uC5D0\uC11C \uADF8\uB9BC \uD488\uC9C8\uC744 \uB0AE\uCD94\uC5B4 \uBCF4\uC790."}`,9e3)}};requestAnimationFrame(L)}}let f=null,d=q("#q"),g=q("#hits"),x=async()=>{let[v,y]=await Promise.all([i.need("admin"),i.need("place")]);f=[...v.sido.map(_=>({n:_.n,k:_.s,t:"\uC2DC\xB7\uB3C4",x:_.c[0],y:_.c[1],d:Math.max(60,Math.sqrt(_.a)*2.8),r:0})),...v.sgg.filter(_=>_.n!=="\uC138\uC885\uC2DC").map(_=>({n:_.n,t:v.sido[_.s].s,x:_.c[0],y:_.c[1],d:Math.max(14,Math.sqrt(_.a)*2.6),r:1})),...y.peak.map(_=>({n:_.n,t:"\uC0B0 "+Xt(_.h)+"m",x:_.x,y:_.y,d:_.h>1300?20:11,r:1,q:_.d,p:25})),...y.isle.map(_=>({n:_.n,t:"\uC12C",x:_.x,y:_.y,d:_.n==="\uB3C5\uB3C4"?7:_.n==="\uC81C\uC8FC\uB3C4"?100:36,r:1,p:32})),...y.plain.map(_=>({n:_.n,t:"\uD3C9\uC57C",x:_.x,y:_.y,d:80,r:2,q:_.d})),...y.sea.map(_=>({n:_.n,t:"\uBC14\uB2E4",x:_.x,y:_.y,d:_.r===1?700:_.r===2?300:40,r:2}))]},m=v=>{g.hidden=!0,d.blur(),d.value="",i.at(v,v.d,0,v.p||44),i.pop({n:v.n,d:v.q||"",s:v.t,x:v.x,y:v.y}),innerWidth<761&&q("#app").classList.add("shut")},p=async()=>{f||await x();let v=d.value.trim().replace(/\s/g,"");if(!v){g.hidden=!0;return}let y=f.filter(_=>_.n.replace(/\s/g,"").includes(v)||_.k&&_.k.includes(v)).sort((_,T)=>T.n.startsWith(v)-_.n.startsWith(v)||_.r-T.r||_.n.length-T.n.length).slice(0,9);if(g.innerHTML="",g.hidden=!1,!y.length){g.append(fe('<li style="padding:10px">\uCC3E\uB294 \uC774\uB984\uC774 \uC5C6\uB2E4. \uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uCC3E\uC544\uBCF4\uC790.</li>'));return}for(let _ of y){let T=fe(`<li><button>${_.n}<span>${_.t}</span></button></li>`);T.firstChild.onclick=()=>m(_),g.append(T)}t.first=y[0]};return d.oninput=p,d.onfocus=()=>d.value&&p(),d.onkeydown=v=>{v.key==="Enter"&&t.first&&!g.hidden&&m(t.first),v.key==="Escape"&&(d.value="",g.hidden=!0,d.blur()),v.key==="ArrowDown"&&(g.querySelector("button")?.focus(),v.preventDefault())},document.addEventListener("pointerdown",v=>{q("#find").contains(v.target)||(g.hidden=!0)}),t}var q=(i,t=document)=>t.querySelector(i),fe=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild},$l={get(i){try{return localStorage.getItem("atlas."+i)}catch{return null}},set(i,t){try{localStorage.setItem("atlas."+i,t)}catch{}}},Xt=i=>(Math.round(i)||0).toLocaleString("ko-KR"),ru=new URLSearchParams(location.search);function wg(){let i=ru.get("t")||$l.get("tier");if(Yn[i])return i;let t="";try{let s=document.createElement("canvas").getContext("webgl2"),r=s.getExtension("WEBGL_debug_renderer_info");t=r?s.getParameter(r.UNMASKED_RENDERER_WEBGL):"",s.getExtension("WEBGL_lose_context")?.loseContext()}catch{}let e=navigator.deviceMemory||8,n=navigator.hardwareConcurrency||4;return/SwiftShader|llvmpipe|Basic Render/i.test(t)||e<=4||n<=2?"low":/Mali|Adreno|PowerVR|UHD|HD Graphics|Iris/i.test(t)||n<=4||matchMedia("(pointer:coarse)").matches?"mid":"high"}var D={store:$l,G:at,Line:te,Fills:wn,chapters:ar,D:{},nf:Xt};window.A=D;var rr=D,Eg=i=>fetch("data/"+i+".json").then(t=>{if(!t.ok)throw new Error(i+" "+t.status);return t.json()});D.need=async i=>D.D[i]||(D.D[i]=await Eg(i));var vo=(i,t)=>{q("#bootT").textContent=i,q("#boot u").style.width=t+"%"};D.styles={sat:0,relief:1,hanji:2,night:3,land:4,blank:5,temp:6,rain:7};var Tg={sat:"sat",land:"sat",night:"night"},iu={sat:["#cfdde2","#8fb0c6"],land:["#dbe3dc","#a9bfc4"],night:["#0b1220","#111c33"],hanji:["#e9e0c8","#d9cdb0"],relief:["#e6ecea","#c4d6dc"],blank:["#eceae0","#dcdfdc"],temp:["#eceae0","#dcdfdc"],rain:["#eceae0","#dcdfdc"]},Gl=new Bt,Wl=new Bt,Xl=0;D.setStyle=(i,t)=>{if(t&&(D.userStyle=i),D.style===i)return;let e=at.uStyle.value;D.style===void 0?e.set(D.styles[i],D.styles[i],1):e.set(e.z>=.5?e.y:e.x,D.styles[i],0),D.style=i;let n=Tg[i]||"paper";D.S.lab.theme!==n&&(D.S.lab.theme=n,D.S.lab.cache.clear()),Gl.setStyle(iu[i][0],Be),Wl.setStyle(iu[i][1],Be),Xl=1;let s={relief:["#cfd9ae","#a9d2e4"],hanji:["#e3d6b6","#a9b5a8"],blank:["#ebe6d8","#cfe0e6"],temp:["#e4dfd0","#cfe0e6"],rain:["#e4dfd0","#cfe0e6"]}[i];s&&(ce.uPL.value.setStyle(s[0],Be),ce.uPS.value.setStyle(s[1],Be)),D.to("pap",ce.uPaper,s?1:0,4),D.to("ngt",ce.uNightG,i==="night"?1:0,4),D.S.sky.material.uniforms.uNightK.value=i==="sat"||i==="land"?1:0,D.sunTo(i==="relief"||i==="hanji"||i==="blank"||i==="temp"||i==="rain"?[315,42]:[D.sunAz||138,D.sunEl||38]),i==="night"&&!D.nightOn&&(D.nightOn=1,new Ys().load("data/night.webp",r=>{r.flipY=!1,r.generateMipmaps=!0,r.minFilter=Oe,r.anisotropy=4,r.needsUpdate=!0,at.uNight.value=r,D.S.wake()})),(i==="temp"||i==="rain")&&D.climate(),document.querySelectorAll("#styles button").forEach(r=>r.setAttribute("aria-checked",r.dataset.k===i)),D.S.wake()};D.sunTo=([i,t])=>{let e=i*Math.PI/180,n=t*Math.PI/180;D.sunT=new H(Math.sin(e)*Math.cos(n),Math.sin(n),-Math.cos(e)*Math.cos(n))};var _o={};D.to=(i,t,e,n=5)=>{_o[i]={u:t,v:e,sp:n},D.S.wake()};D.month=i=>{D.mon=i;let t=at.uMonth.value;D.to("mon",at.uMonth,i,4)};var su=null;D.climate=()=>su||(su=D.need("climate").then(i=>{let t=i.g,e=128,n=new Uint16Array(e*4*e*3*2),s=Ns.toHalfFloat,r=l=>[-.5*l*l*l-2*-.5*l*l+-.5*l,(-.5+2)*l*l*l-(-.5+3)*l*l+1,-(-.5+2)*l*l*l+(2*-.5+3)*l*l- -.5*l,-.5*l*l- -.5*l*l*l].map((h,u)=>h),a=(l,c,h)=>{let u=Math.floor(c),f=Math.floor(h),d=r(c-u),g=r(h-f),x=0;for(let m=0;m<4;m++)for(let p=0;p<4;p++)x+=l[Math.max(0,Math.min(t-1,f-1+m))*t+Math.max(0,Math.min(t-1,u-1+p))]*d[p]*g[m];return x};for(let l=0;l<12;l++)for(let c=0;c<e;c++)for(let h=0;h<e;h++){let u=(h+.5)/e*t-.5,f=(c+.5)/e*t-.5,d=((Math.floor(l/4)*e+c)*e*4+l%4*e+h)*2;n[d]=s(a(i.m[l].t,u,f)/10),n[d+1]=s(Math.max(0,a(i.m[l].p,u,f)))}let o=new Qe(n,e*4,e*3,Ii,xn);return o.minFilter=o.magFilter=we,o.needsUpdate=!0,at.uClim.value=o,D.S.wake(),i}));var Je={};D.lines=Je;D.line=(i,t)=>{if(!Je[i]){let e=t();e.k=0,e.visible=!1,e.u.uAlpha.value=0,D.S.over.add(e),Je[i]=e}return Je[i]};var Ag=(i,t)=>i.map(e=>{let n=[e[0],e[1]];for(let s=2;s<e.length-2;s+=2)Math.hypot(e[s]-n[n.length-2],e[s+1]-n[n.length-1])>t&&n.push(e[s],e[s+1]);return n.push(e[e.length-2],e[e.length-1]),n});D.line2=(i,t,e,n=550)=>{D.line(i,()=>{let s=new te(t,e);return s.far=0,s}),D.line(i+"~",()=>{let s=new te(Ag(t,n),{...e,smooth:3});return s.far=1,s.twin=i,s})};D.showLines=i=>{for(let t in Je)Je[t].want=0;for(let t in i)Je[t]&&(Je[t].want=i[t]);D.S.wake()};D.dropLine=i=>{let t=Je[i];t&&(D.S.over.remove(t),t.geometry.dispose(),t.material.dispose(),delete Je[i])};var vn={};D.fillsets=vn;D.fill=(i,t)=>{if(!vn[i]){let e=t();e.set(()=>null,!0),vn[i]=e,D.S.ter.fillScene.add(e)}return vn[i]};D.showFill=(i,t,e,n)=>{for(let s in vn)s!==i&&s!==e&&vn[s].set(()=>null);i&&vn[i].set(t),e&&vn[e].set(n),D.activeFill=i,D.S.wake()};D.base=async()=>{let i=await D.need("admin");D.fill("sido",()=>{let e=new wn([...i.sido,...i.kp]);return e.material.blendDst=ta,e.renderOrder=2,e}),D.line("sido",()=>new te(i.ls,{color:"#fffaf0",width:2.4,smooth:1})),D.line("sgg",()=>new te(i.lg,{color:"#fffaf0",width:1.1,smooth:1})),D.line("kp",()=>new te(i.lk,{color:"#fffaf0",width:1.8,smooth:1}));let t=await D.need("nation");return D.line("nation",()=>new te(t.b,{color:"#e8543a",width:2.6,smooth:1})),D.line("mdl",()=>new te(t.b.slice(0,1),{color:"#e8543a",width:3.4,smooth:1})),i};D.ink=i=>{for(let t of["sido","sgg","kp"])Je[t]&&Je[t].u.uCol.value.setStyle(i?"#6b5b4a":"#fffaf0",Be)};D.rivers=async(i=1)=>{let t=await D.need("rivers"),e=/^(압록강|두만강|대동강|한강|낙동강|금강|영산강|섬진강|임진강|북한강)$/;return D.line2("river",t.main.filter(n=>e.test(n.n)).flatMap(n=>n.l),{color:"#3f9fd6",width:3.4,flow:.4,lift:.008}),D.line2("river2",t.main.filter(n=>!e.test(n.n)).flatMap(n=>n.l),{color:"#4aa6d8",width:2.2,flow:.3,lift:.008}),D.line2("river3",t.etc,{color:"#5cb0dc",width:1.1,lift:.007}),t};var ke,Te;D.columns=async i=>{if(i&&!ke){let t=await D.need("pop");ke=new eo(t.v,t.size),ke.k=0,D.S.over.add(ke)}ke&&(ke.want=i?1:0),D.S.wake()};D.wind=(i,t)=>{i&&!Te&&(Te=new no(D.S.tier==="low"?420:900),D.S.over.add(Te),Te.k=0),Te&&(Te.want=i?1:0,t&&(Te.dir=t)),D.S.live=i,D.S.wake()};function Rg(i){let t=!1,e=(s,r,a)=>{let o=r-s;return Math.abs(o)<a?r:s+o*Math.min(1,i*5)},n=at.uStyle.value;n.z<1&&(n.z=Math.min(1,n.z+i*1.9),t=!0),Xl&&(at.uFogC.value.lerp(Gl,Math.min(1,i*3)),at.uFogC2.value.lerp(Wl,Math.min(1,i*3)),Math.abs(at.uFogC.value.r-Gl.r)+Math.abs(at.uFogC2.value.b-Wl.b)<.003&&(Xl=0),t=!0),D.sunT&&at.uSun.value.distanceTo(D.sunT)>.004&&(at.uSun.value.lerp(D.sunT,Math.min(1,i*4)).normalize(),D.S.ter.sunDirty=!0,t=!0);for(let s in _o){let r=_o[s],a=r.u.value,o=r.v-a,l=Math.max(.001,Math.abs(r.v)*.001);Math.abs(o)<l?(r.u.value=r.v,delete _o[s]):r.u.value=a+o*Math.min(1,i*r.sp),(s==="sea"||s==="ex")&&(D.S.ter.winDirty=!0,D.S.lab.epoch++),t=!0}for(let s in Je){let r=Je[s],a=r.want||0;r.k!==a&&(r.k=e(r.k,a,.01),t=!0);let o=1;if(r.far!==void 0){let l=D.S.cam.c.d,c=Math.max(0,Math.min(1,(l-380)/160));o=r.far?c:1-c,r.far&&(r.want=Je[r.twin].want)}r.visible=r.k*o>.01,r.u.uAlpha.value=r.k*r.alpha*o,r.visible&&r.u.uFlow.value&&D.S.tier!=="low"&&D.S.cam.c.d<900&&(t=t||!1)}for(let s in vn)vn[s].tick(i)&&(D.S.ter.fillDirty=!0,t=!0);if(ke){let s=ke.want||0;ke.k!==s&&(ke.k=s>ke.k?Math.min(1,ke.k+i*.75):Math.max(0,ke.k-i*2),t=!0),ke.visible=ke.k>0,ke.u.uGrow.value=1-Math.pow(1-ke.k,2)}return Te&&(Te.k=e(Te.k,Te.want||0,.01),Te.visible=Te.k>.02,Te.u.uAl.value=.85*Te.k,Te.visible&&(Te.u.uT.value+=i,Te.dir&&Te.u.uDir.value.lerp(new Vt(...Te.dir),Math.min(1,i*2)),t=!0)),D.play&&(t=D.play(i)||t),t}var Zn=()=>innerWidth<761;D.layout=()=>{let i=D.S;if(!i)return;let t=q("#app").classList,e=t.contains("shut"),n=q("#page");if(Zn()){let s=(t.contains("peek")?146:n.offsetHeight)+54;i.cam.offT=[0,(s-66)/2],D.free=[i.W,i.H-s-66]}else{let s=e?10:n.offsetWidth;i.cam.offT=[-(s-92)/2,0],D.free=[i.W-s-92,i.H]}i.lab.wide=D.fit(),i.wake(),clearTimeout(D.blk),D.blk=setTimeout(()=>{let s=i.el.getBoundingClientRect();i.lab.block=["#page","#top","#fab","#tools","#styles","#info","#tabs"].map(r=>q(r).getBoundingClientRect()).filter(r=>r.width).map(r=>[r.left-s.left,r.top-s.top,r.right-s.left,r.bottom-s.top]),i.wake()},360)};D.fit=()=>{let i=D.free||[D.S.W,D.S.H],t=i[0]/i[1];return Math.min(1.75,Math.max(1,1.2/t)*(Zn()?D.S.H/i[1]*.92:1))};D.view=(i,t=1700)=>{let e={x:20,z:-40,d:1420,h:0,p:60,...i};e.d*=D.fit(),e.d>100&&e.d<2600&&(e.p=Math.min(e.p,i.flat?90:e.p-(e.p>56&&e.p<74?7:0))),D.first&&(D.first=0,t=4200),D.S.cam.go(e,t)};D.at=(i,t,e=0,n=42,s)=>D.view({x:i.x/100,z:-i.y/100,d:t,h:e,p:n},s);D.exag=i=>{D.exV=i,D.to("ex",at.uEx0,i,4);let t=q("#exR");t&&(t.value=i,q("#exO").textContent=i+"\uBC30")};D.say=(i,t=2600)=>{let e=q("#msg");e.textContent=i,e.hidden=!i,clearTimeout(D.sayT),i&&t&&(D.sayT=setTimeout(()=>e.hidden=!0,t))};var Ms=null;D.pop=i=>{let t=q("#pop");Ms=i,t.hidden=!i,i&&(t.innerHTML=`<button class="x" aria-label="\uB2EB\uAE30">\xD7</button><b>${i.n}</b>${i.d?`<p>${i.d}</p>`:""}${i.s?`<small>${i.s}</small>`:""}`,q(".x",t).onclick=()=>D.pop(null),D.S.wake())};var ys=new H;function Cg(){if(!Ms)return;let i=q("#pop"),t=Math.max(D.S.ter.heightAt(Ms.x/100,-Ms.y/100),at.uSea.value)*.001*at.uEx.value;ys.set(Ms.x/100,t,-Ms.y/100).project(D.S.cam.cam);let e=ys.z>1||Math.abs(ys.x)>1.05||Math.abs(ys.y)>1.05;i.style.visibility=e?"hidden":"";let n=(ys.x*.5+.5)*D.S.W,s=(.5-ys.y*.5)*D.S.H,r=i.offsetWidth,a=i.offsetHeight;i.style.transform=`translate(${Math.round(n-r/2)}px,${Math.round(s-a-24)}px)`}D.lonlat=(i,t)=>{let n=.00669437999014,s=n/(1-n),r=Math.PI/180,a=p=>6378137*((1-n/4-3*n*n/64-5*n**3/256)*p-(3*n/8+3*n*n/32+45*n**3/1024)*Math.sin(2*p)+(15*n*n/256+45*n**3/1024)*Math.sin(4*p)-35*n**3/3072*Math.sin(6*p)),o=a(38*r)+-t*1e3,l=38*r-t*1e3/636e4;for(let p=0;p<6;p++)l-=(a(l)-o)/(6378137*(1-n)/Math.pow(1-n*Math.sin(l)**2,1.5));let c=Math.sin(l),h=Math.cos(l),u=Math.tan(l),f=u*u,d=s*h*h,g=6378137/Math.sqrt(1-n*c*c),x=6378137*(1-n)/Math.pow(1-n*c*c,1.5),m=i*1e3/g;return[127.5+(m-(1+2*f+d)*m**3/6+(5-2*d+28*f-3*d*d+8*s+24*f*f)*m**5/120)/h/r,(l-g*u/x*(m*m/2-(5+3*f+10*d-4*d*d-9*s)*m**4/24))/r]};D.dms=i=>{let t=Math.floor(i),e=Math.floor((i-t)*60);return t+"\uB3C4 "+String(e).padStart(2,"0")+"\uBD84"};D.region=(i,t)=>{let e=D.D.admin;if(!e||!vn.sido)return null;let n=vn.sido.pick(i,t);return n<0?null:n<e.sido.length?e.sido[n]:{...e.kp[n-e.sido.length],nk:1}};D.sggAt=(i,t)=>{let e=D.D.admin;if(!e)return null;let s=D.fill("sgg",()=>new wn(e.sgg)).pick(i,t);return s<0?null:e.sgg[s]};var ql=[null,0];D.open=async(i,t=0,e={})=>{let n=ar.find(c=>c.id===i)||ar[0];t=Math.min(t,n.subs.length-1),ql=[n.id,t];let s=D.seq=(D.seq||0)+1;D.tools&&D.tools.reset(),document.documentElement.style.setProperty("--c",n.color),document.querySelectorAll("#tabs button").forEach(c=>{let h=c.dataset.id===n.id;if(c.setAttribute("aria-current",h),h&&Zn()){let u=q("#tabs");u.scrollTo({left:c.offsetLeft-u.clientWidth/2+c.offsetWidth/2,behavior:"smooth"})}});let r=n.subs[t];try{history.replaceState(null,"","#"+n.id+(t?"-"+(t+1):""))}catch{}D.pop(null),D.play=null,D.wind(!1),D.columns(!1),D.S.lab.clear(),D.S.props.clear(),D.S.live=!1,ce.uGrat.value=0,D.S.lift=2,D.onpick=null,D.showFill(null),D.ink(!1),D.to("fs",at.uFillSea,0,4),D.to("sea",at.uSea,0,3.2),D.to("fa",at.uFillA,1,6),D.to("con",at.uContour,D.contour?1:0,5),D.showLines({});let a=q("#pageIn");a.innerHTML=`<h1>${n.title}</h1><div class="sub" role="tablist">${n.subs.map((c,h)=>`<button role="tab" aria-selected="${h===t}" data-i="${h}">${c.n}</button>`).join("")}</div><div id="body"></div>`,a.scrollTop=0,n.subs.length<2&&q(".sub",a).remove(),a.querySelectorAll("[role=tab]").forEach(c=>c.onclick=()=>D.open(n.id,+c.dataset.i));let o=q("#body"),l=()=>D.seq===s;try{await r.go(o,D,l,e)}catch(c){console.error(c),l()&&o.append(fe("<p>\uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uB2E4. \uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uB2E8\uC6D0\uC744 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC790.</p>"))}e.keep||D.S.wake()};D.season=(i,t)=>{i&&D.climate(),D.to("season",at.uSeason,i?1:0,3),t!==void 0&&D.month(t)};function Ig(){let i=q("#tabs");for(let s of ar){let r=fe(`<button data-id="${s.id}" style="--k:${s.color}">${s.n}</button>`);r.onclick=()=>{q("#app").classList.remove("shut"),Zn()&&q("#app").classList.add("peek"),D.open(s.id),D.layout()},i.append(r)}let t=q("#styles");for(let[s,r]of[["sat","\uC704\uC131\uC0AC\uC9C4"],["relief","\uB545 \uB192\uC774"],["land","\uB545 \uC4F0\uC784"],["night","\uBC24 \uBD88\uBE5B"],["hanji","\uC61B \uC9C0\uB3C4"],["blank","\uBC31\uC9C0\uB3C4"]]){let a=fe(`<button role="radio" aria-checked="false" aria-label="${r}" title="${r}" data-k="${s}"><i style="background-image:url(data/s_${s}.webp)"></i>${r}</button>`);a.onclick=()=>D.setStyle(s,!0),t.append(a)}q("#fold").onclick=()=>{let s=q("#app").classList,r=s.toggle(Zn()?"peek":"shut");q("#fold").setAttribute("aria-label",r?"\uC124\uBA85 \uD3B4\uAE30":"\uC124\uBA85 \uC811\uAE30"),D.layout()},Zn()&&q("#app").classList.add("peek");let e=Zn();addEventListener("resize",()=>{Zn()!==e&&(e=Zn(),q("#app").classList.remove("shut","peek"),e&&q("#app").classList.add("peek")),setTimeout(D.layout,60)});let n=s=>()=>{let r=q("#app").classList,a=!r.contains(s);r.remove("mt","ms"),a&&r.add(s)};q("#fT").onclick=n("mt"),q("#fS").onclick=n("ms");for(let s of["#tools","#styles"])q(s).addEventListener("click",r=>{r.target.closest("button")&&q("#app").classList.remove("mt","ms")});q("#north").onclick=()=>{let s=D.S.cam.c;D.S.cam.go({h:0,p:Math.max(s.p,50)},700)}}function Pg(i){let t=D.S.cam.c;q("#needle").style.transform=`rotate(${-t.h}deg)`,q("#needle").style.transformOrigin="20px 20px";let e=2*Math.tan(D.S.cam.cam.fov*Math.PI/360)*i/D.S.H,n=e*110,s=Math.pow(10,Math.floor(Math.log10(n)));for(let r of[5,2])if(s*r<=n){s*=r;break}D.barN!==s+e&&(D.barN=s+e,q("#bar i").style.width=Math.round(s/e)+"px",q("#bar b").textContent=s>=1?s+" km":Math.round(s*1e3)+" m"),Cg()}async function Lg(){if(!document.createElement("canvas").getContext("webgl2")){vo("\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 3D \uC9C0\uB3C4\uB97C \uB744\uC6B8 \uC218 \uC5C6\uB2E4. \uD06C\uB86C\uC774\uB098 \uC5E3\uC9C0\uC758 \uC0C8 \uBC84\uC804\uC73C\uB85C \uC5F4\uC5B4 \uBCF4\uC790.",0);return}let i=wg();D.tier=i,Ig();let t=D.S=new uo(q("#gl"),q("#lab"),{tier:i,keep:ru.has("keep")});t.tasks.add(Rg),t.onframe=Pg,t.lab.scale=+($l.get("font")||1),at.uEx0.value=D.exV=2.5,t.cam.c={x:0,z:0,d:24e3,h:0,p:80},t.cam.t={...t.cam.c},t.globe.c=[22,20],t.globe.basis(),D.first=1,D.setStyle("sat"),at.uSeason.value=0;let e=fetch("data/tiles.json").then(o=>o.json());D.tools=nu(D),t.cam.onclick=o=>{let l=t.el.getBoundingClientRect(),c=o.clientX-l.left,h=o.clientY-l.top,u=t.lab.at(c,h),f=t.cam.hit(o.clientX,o.clientY);if(D.tools.click(f))return;let d=t.props.at(c,h);if(d&&t.props.onpick){t.props.onpick(d);return}if(u&&!D.onpickFirst){typeof u.click=="function"?u.click(u):D.pop({n:u.n||u.t,d:u.click||"",s:u.info||"",x:u.x,y:u.y});return}f&&(D.onpick&&D.onpick(f.x,f.z)===!0||D.where(f))},vo("\uC704\uC131\uC0AC\uC9C4\uC744 \uD3B4\uB294 \uC911",30),D.S.globe.load(i,()=>t.wake());let n=await e;t.ter.setAvail(n),t.wake(),D.climate(),await D.base().catch(o=>console.error(o)),vo("\uC0B0\uACFC \uBC14\uB2E4\uB97C \uC138\uC6B0\uB294 \uC911",70);let s=performance.now();for(;!t.ter.quads.get("0_0_0")?.ready&&performance.now()-s<25e3;)await new Promise(o=>setTimeout(o,80));D.layout(),t.cam.off=[...t.cam.offT];let[r,a]=(location.hash.slice(1)||"land").split("-");await D.open(r,(+a||1)-1),vo("",100),q("#boot").classList.add("off"),setTimeout(()=>q("#boot").remove(),700),window.ok=1,addEventListener("hashchange",()=>{let[o,l]=location.hash.slice(1).split("-"),c=(+l||1)-1;(o!==ql[0]||c!==ql[1])&&D.open(o,c)}),D.need("place").catch(()=>{}),t.el.addEventListener("webglcontextlost",o=>{o.preventDefault(),D.say("\uADF8\uB798\uD53D \uC7A5\uCE58\uAC00 \uBA48\uCDC4\uB2E4. \uC0C8\uB85C \uACE0\uCE68\uC744 \uB20C\uB7EC \uC8FC\uC790.",0)})}D.where=i=>{let t=D.S.ter.heightAt(i.x,i.z),[e,n]=D.lonlat(i.x,i.z),s=D.region(i.x,i.z),r=s&&!s.nk?D.sggAt(i.x,i.z):null,a=s?r&&r.n!==s.n&&s.s!=="\uC138\uC885"?s.n+" "+r.n:s.n:t<.1?"\uBC14\uB2E4":"\uC6B0\uB9AC\uB098\uB77C \uBC16\uC758 \uB545";D.pop({n:a,d:t<.1&&!s?`\uBC14\uB2E4 \uAE4A\uC774 \uC57D ${Xt(Math.max(1,-t))}m`:`\uB545 \uB192\uC774 \uC57D ${Xt(Math.max(0,t))}m`,s:`\uBD81\uC704 ${D.dms(n)}, \uB3D9\uACBD ${D.dms(e)}`,x:i.x*100,y:-i.z*100})};Lg();export{q as $,rr as default,fe as el,Xt as nf};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
