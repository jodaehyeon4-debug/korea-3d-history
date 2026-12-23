var Jl=0,Oo=1,Kl=2;var Bo=1,jl=2,bn=3,Nn=0,Ge=1,Ie=2,Bn=0,ui=1,zo=2,ko=3,Ho=4,Vr=5,Jn=100,Ql=101,tc=102,ec=103,nc=104,Gr=200,Wr=201,ic=202,sc=203,yr=204,Vi=205,rc=206,ac=207,oc=208,lc=209,cc=210,hc=211,uc=212,dc=213,fc=214,Xr=0,qr=1,$r=2,di=3,Yr=4,Zr=5,Jr=6,Kr=7,Vo=0,pc=1,mc=2,zn=0,gc=1,xc=2,_c=3,vc=4,yc=5,Mc=6,Sc=7;var Go=300,_i=301,vi=302,jr=303,Qr=304,Bs=306,Gi=1e3,Zn=1001,Mr=1002,be=1003,bc=1004;var zs=1005;var Me=1006,ta=1007;var Fe=1008;var Oe=1009,Wo=1010,Xo=1011,es=1012,ea=1013,ti=1014,wn=1015,hn=1016,na=1017,ia=1018,ns=1020,qo=35902,$o=35899,Yo=1021,ks=1022,Pe=1023,Wi=1026,is=1027,yi=1028,sa=1029,Mi=1030,ra=1031;var aa=1033,Hs=33776,Vs=33777,Gs=33778,Ws=33779,oa=35840,la=35841,ca=35842,ha=35843,ua=36196,da=37492,fa=37496,pa=37808,ma=37809,ga=37810,xa=37811,_a=37812,va=37813,ya=37814,Ma=37815,Sa=37816,ba=37817,wa=37818,Ea=37819,Ta=37820,Aa=37821,Ra=36492,Ca=36494,Ia=36495,Pa=36283,La=36284,Da=36285,Ua=36286;var vs=2300,Sr=2301,_r=2302,Ro=2400,Co=2401,Io=2402;var wc=3200,Ec=3201;var Tc=0,Ac=1,gn="",Qe="srgb",He="srgb-linear",ys="linear",jt="srgb";var hi=7680;var Po=519,Rc=512,Cc=513,Ic=514,Zo=515,Pc=516,Lc=517,Dc=518,Uc=519,Lo=35044;var Ye="300 es",mn=2e3,Ms=2001;var Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var so=Math.PI/180,br=180/Math.PI;function Xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function Dh(i,t){return(i%t+t)%t}function ro(i,t,e){return(1-e)*i+e*t}function fs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==m||h!==g){let f=1-o,p=l*d+c*m+h*g+u*_,v=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let A=Math.sqrt(S),E=Math.atan2(A,p*v);f=Math.sin(f*E)/A,o=Math.sin(o*E)/A}let x=o*v;if(l=l*f+d*x,c=c*f+m*x,h=h*f+g*x,u=u*f+_*x,f===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*m-c*d,t[e+1]=l*g+h*d+c*u-o*m,t[e+2]=c*g+h*m+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Il.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Il.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ao.copy(this).projectOnVector(t),this.sub(ao)}reflect(t){return this.sub(ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ao=new k,Il=new On,Ot=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],_=s[0],f=s[3],p=s[6],v=s[1],S=s[4],x=s[7],A=s[2],E=s[5],T=s[8];return r[0]=a*_+o*v+l*A,r[3]=a*f+o*S+l*E,r[6]=a*p+o*x+l*T,r[1]=c*_+h*v+u*A,r[4]=c*f+h*S+u*E,r[7]=c*p+h*x+u*T,r[2]=d*_+m*v+g*A,r[5]=d*f+m*S+g*E,r[8]=d*p+m*x+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,m=c*r-a*l,g=e*u+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(oo.makeScale(t,e)),this}rotate(t){return this.premultiply(oo.makeRotation(-t)),this}translate(t,e){return this.premultiply(oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oo=new Ot;function Jo(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nc(){let i=Xi("canvas");return i.style.display="block",i}var Pl={};function qi(i){i in Pl||(Pl[i]=!0,console.warn(i))}function Fc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ll=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dl=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uh(){let i={enabled:!0,workingColorSpace:He,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gn?ys:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[He]:{primaries:t,whitePoint:n,transfer:ys,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:jt,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var Yt=Uh();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ri,wr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ri===void 0&&(Ri=Xi("canvas")),Ri.width=t.width,Ri.height=t.height;let s=Ri.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ri}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nh=0,$i=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lo(s[a].image)):r.push(lo(s[a]))}else r=lo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fh=0,co=new k,Ce=class i extends Fn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=Me,a=Fe,o=Pe,l=Oe,c=i.DEFAULT_ANISOTROPY,h=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=Xs(),this.name="",this.source=new $i(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(co).x}get height(){return this.source.getSize(co).y}get depth(){return this.source.getSize(co).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Go)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case Mr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case Mr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=Go;Ce.DEFAULT_ANISOTROPY=1;var Qt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],_=l[2],f=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,x=(m+1)/2,A=(p+1)/2,E=(h+d)/4,T=(u+_)/4,C=(g+f)/4;return S>x&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=T/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=C/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=C/r),this.set(n,s,r,e),this}let v=Math.sqrt((f-g)*(f-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Er=class extends Fn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Me,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ce(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Me,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $i(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Er{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ss=class extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tr=class extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),js.copy(n.boundingBox)),js.applyMatrix4(t.matrixWorld),this.union(js)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ps),Qs.subVectors(this.max,ps),Ci.subVectors(t.a,ps),Ii.subVectors(t.b,ps),Pi.subVectors(t.c,ps),Vn.subVectors(Ii,Ci),Gn.subVectors(Pi,Ii),ai.subVectors(Ci,Pi);let e=[0,-Vn.z,Vn.y,0,-Gn.z,Gn.y,0,-ai.z,ai.y,Vn.z,0,-Vn.x,Gn.z,0,-Gn.x,ai.z,0,-ai.x,-Vn.y,Vn.x,0,-Gn.y,Gn.x,0,-ai.y,ai.x,0];return!ho(e,Ci,Ii,Pi,Qs)||(e=[1,0,0,0,1,0,0,0,1],!ho(e,Ci,Ii,Pi,Qs))?!1:(tr.crossVectors(Vn,Gn),e=[tr.x,tr.y,tr.z],ho(e,Ci,Ii,Pi,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},An=[new k,new k,new k,new k,new k,new k,new k,new k],dn=new k,js=new Mn,Ci=new k,Ii=new k,Pi=new k,Vn=new k,Gn=new k,ai=new k,ps=new k,Qs=new k,tr=new k,oi=new k;function ho(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){oi.fromArray(i,r);let o=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),l=t.dot(oi),c=e.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Oh=new Mn,ms=new k,uo=new k,Yi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Oh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);let e=ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(uo)),this.expandByPoint(ms.copy(t.center).sub(uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rn=new k,fo=new k,er=new k,Wn=new k,po=new k,nr=new k,mo=new k,Ar=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fo.copy(t).add(e).multiplyScalar(.5),er.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(fo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(er),o=Wn.dot(this.direction),l=-Wn.dot(er),c=Wn.lengthSq(),h=Math.abs(1-a*a),u,d,m,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fo).addScaledVector(er,d),m}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);let n=Rn.dot(this.direction),s=Rn.dot(Rn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,n,s,r){po.subVectors(e,t),nr.subVectors(n,t),mo.crossVectors(po,nr);let a=this.direction.dot(mo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wn.subVectors(this.origin,t);let l=o*this.direction.dot(nr.crossVectors(Wn,nr));if(l<0)return null;let c=o*this.direction.dot(po.cross(Wn));if(c<0||l+c>a)return null;let h=-o*Wn.dot(mo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,m,g,_,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,m,g,_,f)}set(t,e,n,s,r,a,o,l,c,h,u,d,m,g,_,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=m,p[7]=g,p[11]=_,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),a=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,m=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,m=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,m=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,m=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-m,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bh,t,zh)}lookAt(t,e,n){let s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Xn.crossVectors(n,Ke),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Xn.crossVectors(n,Ke)),Xn.normalize(),ir.crossVectors(Ke,Xn),s[0]=Xn.x,s[4]=ir.x,s[8]=Ke.x,s[1]=Xn.y,s[5]=ir.y,s[9]=Ke.y,s[2]=Xn.z,s[6]=ir.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],_=n[6],f=n[10],p=n[14],v=n[3],S=n[7],x=n[11],A=n[15],E=s[0],T=s[4],C=s[8],y=s[12],b=s[1],I=s[5],N=s[9],O=s[13],H=s[2],X=s[6],G=s[10],j=s[14],B=s[3],st=s[7],lt=s[11],xt=s[15];return r[0]=a*E+o*b+l*H+c*B,r[4]=a*T+o*I+l*X+c*st,r[8]=a*C+o*N+l*G+c*lt,r[12]=a*y+o*O+l*j+c*xt,r[1]=h*E+u*b+d*H+m*B,r[5]=h*T+u*I+d*X+m*st,r[9]=h*C+u*N+d*G+m*lt,r[13]=h*y+u*O+d*j+m*xt,r[2]=g*E+_*b+f*H+p*B,r[6]=g*T+_*I+f*X+p*st,r[10]=g*C+_*N+f*G+p*lt,r[14]=g*y+_*O+f*j+p*xt,r[3]=v*E+S*b+x*H+A*B,r[7]=v*T+S*I+x*X+A*st,r[11]=v*C+S*N+x*G+A*lt,r[15]=v*y+S*O+x*j+A*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],_=t[7],f=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*m-n*l*m)+_*(+e*l*m-e*c*d+r*a*d-s*a*m+s*c*h-r*l*h)+f*(+e*c*u-e*o*m-r*a*u+n*a*m+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],_=t[13],f=t[14],p=t[15],v=u*f*c-_*d*c+_*l*m-o*f*m-u*l*p+o*d*p,S=g*d*c-h*f*c-g*l*m+a*f*m+h*l*p-a*d*p,x=h*_*c-g*u*c+g*o*m-a*_*m-h*o*p+a*u*p,A=g*u*l-h*_*l-g*o*d+a*_*d+h*o*f-a*u*f,E=e*v+n*S+s*x+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=v*T,t[1]=(_*d*r-u*f*r-_*s*m+n*f*m+u*s*p-n*d*p)*T,t[2]=(o*f*r-_*l*r+_*s*c-n*f*c-o*s*p+n*l*p)*T,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*m-n*l*m)*T,t[4]=S*T,t[5]=(h*f*r-g*d*r+g*s*m-e*f*m-h*s*p+e*d*p)*T,t[6]=(g*l*r-a*f*r-g*s*c+e*f*c+a*s*p-e*l*p)*T,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*m+e*l*m)*T,t[8]=x*T,t[9]=(g*u*r-h*_*r-g*n*m+e*_*m+h*n*p-e*u*p)*T,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*m-e*o*m)*T,t[12]=A*T,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*f+e*u*f)*T,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*f-e*o*f)*T,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,m=r*h,g=r*u,_=a*h,f=a*u,p=o*u,v=l*c,S=l*h,x=l*u,A=n.x,E=n.y,T=n.z;return s[0]=(1-(_+p))*A,s[1]=(m+x)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(m-x)*E,s[5]=(1-(d+p))*E,s[6]=(f+v)*E,s[7]=0,s[8]=(g+S)*T,s[9]=(f-v)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Li.set(s[0],s[1],s[2]).length(),a=Li.set(s[4],s[5],s[6]).length(),o=Li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fn.copy(this);let c=1/r,h=1/a,u=1/o;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=mn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===mn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ms)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=mn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===mn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ms)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Li=new k,fn=new fe,Bh=new k(0,0,0),zh=new k(1,1,1),Xn=new k,ir=new k,Ke=new k,Ul=new fe,Nl=new On,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ul.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ul,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kh=0,Fl=new k,Di=new On,Cn=new fe,sr=new k,gs=new k,Hh=new k,Vh=new On,Ol=new k(1,0,0),Bl=new k(0,1,0),zl=new k(0,0,1),kl={type:"added"},Gh={type:"removed"},Ui={type:"childadded",child:null},go={type:"childremoved",child:null},an=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Sn,n=new On,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Ot}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(Ol,t)}rotateY(t){return this.rotateOnAxis(Bl,t)}rotateZ(t){return this.rotateOnAxis(zl,t)}translateOnAxis(t,e){return Fl.copy(t).applyQuaternion(this.quaternion),this.position.add(Fl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ol,t)}translateY(t){return this.translateOnAxis(Bl,t)}translateZ(t){return this.translateOnAxis(zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sr.copy(t):sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(gs,sr,this.up):Cn.lookAt(sr,gs,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(Cn),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kl),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gh),go.child=t,this.dispatchEvent(go),go.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kl),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,t,Hh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Vh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};an.DEFAULT_UP=new k(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new k,In=new k,xo=new k,Pn=new k,Ni=new k,Fi=new k,Hl=new k,_o=new k,vo=new k,yo=new k,Mo=new Qt,So=new Qt,bo=new Qt,Yn=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pn.subVectors(t,e),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pn.subVectors(s,e),In.subVectors(n,e),xo.subVectors(t,e);let a=pn.dot(pn),o=pn.dot(In),l=pn.dot(xo),c=In.dot(In),h=In.dot(xo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Mo.setScalar(0),So.setScalar(0),bo.setScalar(0),Mo.fromBufferAttribute(t,e),So.fromBufferAttribute(t,n),bo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Mo,r.x),a.addScaledVector(So,r.y),a.addScaledVector(bo,r.z),a}static isFrontFacing(t,e,n,s){return pn.subVectors(n,e),In.subVectors(t,e),pn.cross(In).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),pn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ni.subVectors(s,n),Fi.subVectors(r,n),_o.subVectors(t,n);let l=Ni.dot(_o),c=Fi.dot(_o);if(l<=0&&c<=0)return e.copy(n);vo.subVectors(t,s);let h=Ni.dot(vo),u=Fi.dot(vo);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ni,a);yo.subVectors(t,r);let m=Ni.dot(yo),g=Fi.dot(yo);if(g>=0&&m<=g)return e.copy(r);let _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Fi,o);let f=h*g-m*u;if(f<=0&&u-h>=0&&m-g>=0)return Hl.subVectors(r,s),o=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(Hl,o);let p=1/(f+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Ni,a).addScaledVector(Fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},rr={h:0,s:0,l:0};function wo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=Dh(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wo(a,r,t+1/3),this.g=wo(a,r,t),this.b=wo(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=Oc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Yt.workingToColorSpace(Ue.copy(this),t),Math.round(Xt(Ue.r*255,0,255))*65536+Math.round(Xt(Ue.g*255,0,255))*256+Math.round(Xt(Ue.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Ue.copy(this),e);let n=Ue.r,s=Ue.g,r=Ue.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Qe){Yt.workingToColorSpace(Ue.copy(this),t);let e=Ue.r,n=Ue.g,s=Ue.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(rr);let n=ro(qn.h,rr.h,e),s=ro(qn.s,rr.s,e),r=ro(qn.l,rr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new kt;kt.NAMES=Oc;var Wh=0,fi=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=ui,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yr,this.blendDst=Vi,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Po,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ui&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yr&&(n.blendSrc=this.blendSrc),this.blendDst!==Vi&&(n.blendDst=this.blendDst),this.blendEquation!==Jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==di&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Po&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ws=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ln=Xh();function Xh(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function qh(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Xt(i,-65504,65504),Ln.floatView[0]=i;let t=Ln.uint32View[0],e=t>>23&511;return Ln.baseTable[e]+((t&8388607)>>Ln.shiftTable[e])}function $h(i){let t=i>>10;return Ln.uint32View[0]=Ln.mantissaTable[Ln.offsetTable[t]+(i&1023)]+Ln.exponentTable[t],Ln.floatView[0]}var Es=class{static toHalfFloat(t){return qh(t)}static fromHalfFloat(t){return $h(t)}},ye=new k,ar=new Vt,Yh=0,se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lo,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lo&&(t.usage=this.usage),t}};var Ts=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var As=class extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var yn=class extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zh=0,sn=new fe,Eo=new an,Oi=new k,je=new Mn,xs=new Mn,Re=new k,Ve=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jo(t)?As:Ts)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return Eo.lookAt(t),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(je.min,xs.min),je.expandByPoint(Re),Re.addVectors(je.max,xs.max),je.expandByPoint(Re)):(je.expandByPoint(xs.min),je.expandByPoint(xs.max))}je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Re.fromBufferAttribute(o,c),l&&(Oi.fromBufferAttribute(t,c),Re.add(Oi)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new k,l[C]=new k;let c=new k,h=new k,u=new k,d=new Vt,m=new Vt,g=new Vt,_=new k,f=new k;function p(C,y,b){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),m.sub(d),g.sub(d);let I=1/(m.x*g.y-g.x*m.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(I),f.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(I),o[C].add(_),o[y].add(_),o[b].add(_),l[C].add(f),l[y].add(f),l[b].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,y=v.length;C<y;++C){let b=v[C],I=b.start,N=b.count;for(let O=I,H=I+N;O<H;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let S=new k,x=new k,A=new k,E=new k;function T(C){A.fromBufferAttribute(s,C),E.copy(A);let y=o[C];S.copy(y),S.sub(A.multiplyScalar(A.dot(y))).normalize(),x.crossVectors(E,y);let I=x.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,I)}for(let C=0,y=v.length;C<y;++C){let b=v[C],I=b.start,N=b.count;for(let O=I,H=I+N;O<H;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),_=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[m++]}return new se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vl=new fe,li=new Ar,or=new Yi,Gl=new k,lr=new k,cr=new k,hr=new k,To=new k,ur=new k,Wl=new k,dr=new k,pe=class extends an{constructor(t=new Ve,e=new ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(To.fromBufferAttribute(u,t),a?ur.addScaledVector(To,h):ur.addScaledVector(To.sub(e),h))}e.add(ur)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(r),li.copy(t.ray).recast(t.near),!(or.containsPoint(li.origin)===!1&&(li.intersectSphere(or,Gl)===null||li.origin.distanceToSquared(Gl)>(t.far-t.near)**2))&&(Vl.copy(r).invert(),li.copy(t.ray).applyMatrix4(Vl),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let f=d[g],p=a[f.materialIndex],v=Math.max(f.start,m.start),S=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let x=v,A=S;x<A;x+=3){let E=o.getX(x),T=o.getX(x+1),C=o.getX(x+2);s=fr(this,p,t,n,c,h,u,E,T,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){let v=o.getX(f),S=o.getX(f+1),x=o.getX(f+2);s=fr(this,a,t,n,c,h,u,v,S,x),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let f=d[g],p=a[f.materialIndex],v=Math.max(f.start,m.start),S=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let x=v,A=S;x<A;x+=3){let E=x,T=x+1,C=x+2;s=fr(this,p,t,n,c,h,u,E,T,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){let v=f,S=f+1,x=f+2;s=fr(this,a,t,n,c,h,u,v,S,x),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Jh(i,t,e,n,s,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Nn,o),l===null)return null;dr.copy(o),dr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(dr);return c<e.near||c>e.far?null:{distance:c,point:dr.clone(),object:i}}function fr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,lr),i.getVertexPosition(l,cr),i.getVertexPosition(c,hr);let h=Jh(i,t,e,n,lr,cr,hr,Wl);if(h){let u=new k;Yn.getBarycoord(Wl,lr,cr,hr,u),s&&(h.uv=Yn.getInterpolatedAttribute(s,o,l,c,u,new Vt)),r&&(h.uv1=Yn.getInterpolatedAttribute(r,o,l,c,u,new Vt)),a&&(h.normal=Yn.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};Yn.getNormal(lr,cr,hr,d.normal),h.face=d,h.barycoord=u}return h}var Kn=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yn(c,3)),this.setAttribute("normal",new yn(h,3)),this.setAttribute("uv",new yn(u,2));function g(_,f,p,v,S,x,A,E,T,C,y){let b=x/T,I=A/C,N=x/2,O=A/2,H=E/2,X=T+1,G=C+1,j=0,B=0,st=new k;for(let lt=0;lt<G;lt++){let xt=lt*I-O;for(let rt=0;rt<X;rt++){let Gt=rt*b-N;st[_]=Gt*v,st[f]=xt*S,st[p]=H,c.push(st.x,st.y,st.z),st[_]=0,st[f]=0,st[p]=E>0?1:-1,h.push(st.x,st.y,st.z),u.push(rt/T),u.push(1-lt/C),j+=1}}for(let lt=0;lt<C;lt++)for(let xt=0;xt<T;xt++){let rt=d+xt+X*lt,Gt=d+xt+X*(lt+1),ee=d+(xt+1)+X*(lt+1),qt=d+(xt+1)+X*lt;l.push(rt,Gt,qt),l.push(Gt,ee,qt),B+=6}o.addGroup(m,B,y),m+=B,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Si(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){let t={};for(let e=0;e<i.length;e++){let n=Si(i[e]);for(let s in n)t[s]=n[s]}return t}function Kh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ko(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var Bc={clone:Si,merge:Be},jh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jh,this.fragmentShader=Qh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Si(t.uniforms),this.uniformsGroups=Kh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Rs=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$n=new k,Xl=new Vt,ql=new Vt,Ne=class extends Rs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return br*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,Xl,ql),e.subVectors(ql,Xl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(so*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bi=-90,zi=1,Rr=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(Bi,zi,t,e);s.layers=this.layers,this.add(s);let r=new Ne(Bi,zi,t,e);r.layers=this.layers,this.add(r);let a=new Ne(Bi,zi,t,e);a.layers=this.layers,this.add(a);let o=new Ne(Bi,zi,t,e);o.layers=this.layers,this.add(o);let l=new Ne(Bi,zi,t,e);l.layers=this.layers,this.add(l);let c=new Ne(Bi,zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Cs=class extends Ce{constructor(t=[],e=_i,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cr=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Cs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Bn});r.uniforms.tEquirect.value=e;let a=new pe(s,r),o=e.minFilter;return e.minFilter===Fe&&(e.minFilter=Me),new Rr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Dn=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},tu={type:"move"},Zi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let f=e.getJointPose(_,n),p=this._getHandJoint(c,_);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ln=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var cn=class extends Ce{constructor(t=null,e=1,n=1,s,r,a,o,l,c=be,h=be,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ji=class extends se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ao=new k,eu=new k,nu=new Ot,vn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ao.subVectors(n,e).cross(eu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ao),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||nu.getNormalMatrix(t),s=this.coplanarPoint(Ao).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ci=new Yi,iu=new Vt(.5,.5),pr=new k,pi=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],m=r[7],g=r[8],_=r[9],f=r[10],p=r[11],v=r[12],S=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-a,m-h,p-g,A-v).normalize(),s[1].setComponents(c+a,m+h,p+g,A+v).normalize(),s[2].setComponents(c+o,m+u,p+_,A+S).normalize(),s[3].setComponents(c-o,m-u,p-_,A-S).normalize(),n)s[4].setComponents(l,d,f,x).normalize(),s[5].setComponents(c-l,m-d,p-f,A-x).normalize();else if(s[4].setComponents(c-l,m-d,p-f,A-x).normalize(),e===mn)s[5].setComponents(c+l,m+d,p+f,A+x).normalize();else if(e===Ms)s[5].setComponents(l,d,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){ci.center.set(0,0,0);let e=iu.distanceTo(t.center);return ci.radius=.7071067811865476+e,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pr.x=s.normal.x>0?t.max.x:t.min.x,pr.y=s.normal.y>0?t.max.y:t.min.y,pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Is=class extends Ce{constructor(t,e,n=ti,s,r,a,o=be,l=be,c,h=Wi,u=1){if(h!==Wi&&h!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $i(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ps=class extends Ce{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};function su(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=zc(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=cu(i,t,r,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let m=i[d],g=i[d+1];m<o&&(o=m),g<l&&(l=g),m>h&&(h=m),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ls(r,a,e,o,l,c,0),a}function zc(i,t,e,n,s){let r;if(s===yu(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=$l(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=$l(a/n|0,i[a],i[a+1],r);return r&&Ki(r,r.next)&&(Us(r),r=r.next),r}function mi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ki(e,e.next)||de(e.prev,e,e.next)===0)){if(Us(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ls(i,t,e,n,s,r,a){if(!i)return;!a&&r&&pu(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?au(i,n,s,r):ru(i)){t.push(l.i,i.i,c.i),Us(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ou(mi(i),t),Ls(i,t,e,n,s,r,2)):a===2&&lu(i,t,e,n,s,r):Ls(mi(i),t,e,n,s,r,1);break}}}function ru(i){let t=i.prev,e=i,n=i.next;if(de(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),m=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&_s(s,o,r,l,a,c,g.x,g.y)&&de(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function au(i,t,e,n){let s=i.prev,r=i,a=i.next;if(de(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,m=Math.min(o,l,c),g=Math.min(h,u,d),_=Math.max(o,l,c),f=Math.max(h,u,d),p=Do(m,g,t,e,n),v=Do(_,f,t,e,n),S=i.prevZ,x=i.nextZ;for(;S&&S.z>=p&&x&&x.z<=v;){if(S.x>=m&&S.x<=_&&S.y>=g&&S.y<=f&&S!==s&&S!==a&&_s(o,h,l,u,c,d,S.x,S.y)&&de(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=m&&x.x<=_&&x.y>=g&&x.y<=f&&x!==s&&x!==a&&_s(o,h,l,u,c,d,x.x,x.y)&&de(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=p;){if(S.x>=m&&S.x<=_&&S.y>=g&&S.y<=f&&S!==s&&S!==a&&_s(o,h,l,u,c,d,S.x,S.y)&&de(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=v;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=f&&x!==s&&x!==a&&_s(o,h,l,u,c,d,x.x,x.y)&&de(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ou(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ki(n,s)&&Hc(n,e,e.next,s)&&Ds(n,s)&&Ds(s,n)&&(t.push(n.i,e.i,s.i),Us(e),Us(e.next),e=i=s),e=e.next}while(e!==i);return mi(e)}function lu(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xu(a,o)){let l=Vc(a,o);a=mi(a,a.next),l=mi(l,l.next),Ls(a,t,e,n,s,r,0),Ls(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function cu(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=zc(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(gu(c))}s.sort(hu);for(let r=0;r<s.length;r++)e=uu(s[r],e);return e}function hu(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function uu(i,t){let e=du(i,t);if(!e)return t;let n=Vc(e,i);return mi(n,n.next),mi(e,e.next)}function du(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ki(i,e))return e;do{if(Ki(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&kc(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ds(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&fu(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function fu(i,t){return de(i.prev,i,t.prev)<0&&de(t.next,i,i.next)<0}function pu(i,t,e,n){let s=i;do s.z===0&&(s.z=Do(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mu(s)}function mu(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Do(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function gu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function kc(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function _s(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&kc(i,t,e,n,s,r,a,o)}function xu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_u(i,t)&&(Ds(i,t)&&Ds(t,i)&&vu(i,t)&&(de(i.prev,i,t.prev)||de(i,t.prev,t))||Ki(i,t)&&de(i.prev,i,i.next)>0&&de(t.prev,t,t.next)>0)}function de(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ki(i,t){return i.x===t.x&&i.y===t.y}function Hc(i,t,e,n){let s=gr(de(i,t,e)),r=gr(de(i,t,n)),a=gr(de(e,n,i)),o=gr(de(e,n,t));return!!(s!==r&&a!==o||s===0&&mr(i,e,t)||r===0&&mr(i,n,t)||a===0&&mr(e,i,n)||o===0&&mr(e,t,n))}function mr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function gr(i){return i>0?1:i<0?-1:0}function _u(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Hc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ds(i,t){return de(i.prev,i,i.next)<0?de(i,t,i.next)>=0&&de(i,i.prev,t)>=0:de(i,t,i.prev)<0||de(i,i.next,t)<0}function vu(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Vc(i,t){let e=Uo(i.i,i.x,i.y),n=Uo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $l(i,t,e,n){let s=Uo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Us(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uo(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yu(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var No=class{static triangulate(t,e,n=2){return su(t,e,n)}},gi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Yl(t),Zl(n,t);let a=t.length;e.forEach(Yl);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Zl(n,e[l]);let o=No.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Yl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ns=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,m=[],g=[],_=[],f=[];for(let p=0;p<h;p++){let v=p*d-a;for(let S=0;S<c;S++){let x=S*u-r;g.push(x,-v,0),_.push(0,0,1),f.push(S/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let S=v+c*p,x=v+c*(p+1),A=v+1+c*(p+1),E=v+1+c*p;m.push(S,x,E),m.push(x,A,E)}this.setIndex(m),this.setAttribute("position",new yn(g,3)),this.setAttribute("normal",new yn(_,3)),this.setAttribute("uv",new yn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var $e=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ir=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pr=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lr=class extends xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ro,endingEnd:Ro}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Co:r=t,o=2*e-n;break;case Io:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Co:a=t,l=2*n-e;break;case Io:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),_=g*g,f=_*g,p=-d*f+2*d*_-d*g,v=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-m)*f+(1.5+m)*_+.5*g,x=m*f-m*_;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+v*a[c+A]+S*a[l+A]+x*a[u+A];return r}},Dr=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ur=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xr(e,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xr(t.times,Array),values:xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ur(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vs:e=this.InterpolantFactoryMethodDiscrete;break;case Sr:e=this.InterpolantFactoryMethodLinear;break;case _r:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return Sr;case this.InterpolantFactoryMethodSmooth:return _r}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Mu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_r,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,m=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[m+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=Sr;var jn=class extends tn{constructor(t,e,n){super(t,e,n)}};jn.prototype.ValueTypeName="bool";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=vs;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends tn{constructor(t,e,n,s){super(t,e,n,s)}};Nr.prototype.ValueTypeName="color";var Fr=class extends tn{constructor(t,e,n,s){super(t,e,n,s)}};Fr.prototype.ValueTypeName="number";var Or=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)On.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fs=class extends tn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Or(this.times,this.values,this.getValueSize(),t)}};Fs.prototype.ValueTypeName="quaternion";Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends tn{constructor(t,e,n){super(t,e,n)}};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=vs;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends tn{constructor(t,e,n,s){super(t,e,n,s)}};Br.prototype.ValueTypeName="vector";var vr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},zr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gc=new zr,ji=class{constructor(t){this.manager=t!==void 0?t:Gc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki=new WeakMap,kr=class extends ji{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=vr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=ki.get(a);u===void 0&&(u=[],ki.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Xi("img");function l(){h(),e&&e(this);let u=ki.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onLoad&&m.onLoad(this)}ki.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),vr.remove(`image:${t}`);let d=ki.get(this)||[];for(let m=0;m<d.length;m++){let g=d[m];g.onError&&g.onError(u)}ki.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vr.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var Os=class extends ji{constructor(t){super(t)}load(t,e,n,s){let r=new Ce,a=new kr(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Qi=class extends Rs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ts=class extends Ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Hr=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var jo="\\[\\]\\.:\\/",Su=new RegExp("["+jo+"]","g"),Qo="[^"+jo+"]",bu="[^"+jo.replace("\\.","")+"]",wu=/((?:WC+[\/:])*)/.source.replace("WC",Qo),Eu=/(WCOD+)?/.source.replace("WCOD",bu),Tu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qo),Au=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qo),Ru=new RegExp("^"+wu+Eu+Tu+Au+"$"),Cu=["material","materials","bones","map"],Fo=class{constructor(t,e,n){let s=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Su,"")}static parseTrackName(t){let e=Ru.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=Fo;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Og=new Float32Array(1);function tl(i,t,e,n){let s=Iu(n);switch(e){case Yo:return i*t;case yi:return i*t/s.components*s.byteLength;case sa:return i*t/s.components*s.byteLength;case Mi:return i*t*2/s.components*s.byteLength;case ra:return i*t*2/s.components*s.byteLength;case ks:return i*t*3/s.components*s.byteLength;case Pe:return i*t*4/s.components*s.byteLength;case aa:return i*t*4/s.components*s.byteLength;case Hs:case Vs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gs:case Ws:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case la:case ha:return Math.max(i,16)*Math.max(t,8)/4;case oa:case ca:return Math.max(i,8)*Math.max(t,8)/2;case ua:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ra:case Ca:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pa:case La:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Da:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Iu(i){switch(i){case Oe:case Wo:return{byteLength:1,components:1};case es:case Xo:case hn:return{byteLength:2,components:1};case na:case ia:return{byteLength:2,components:4};case ti:case ea:case wn:return{byteLength:4,components:1};case qo:case $o:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function fh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lu(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],_=u[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let _=u[m];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Du=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uu=`#ifdef USE_ALPHAHASH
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
#endif`,Nu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ou=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zu=`#ifdef USE_AOMAP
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
#endif`,ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hu=`#ifdef USE_BATCHING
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
#endif`,Vu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qu=`#ifdef USE_IRIDESCENCE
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
#endif`,$u=`#ifdef USE_BUMPMAP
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
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nd=`#define PI 3.141592653589793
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
} // validated`,id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sd=`vec3 transformedNormal = objectNormal;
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
#endif`,rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ad=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",hd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ud=`#ifdef USE_ENVMAP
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
#endif`,dd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yd=`#ifdef USE_GRADIENTMAP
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
}`,Md=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wd=`uniform bool receiveShadow;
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
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Id=`PhysicalMaterial material;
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
#endif`,Pd=`struct PhysicalMaterial {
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
}`,Ld=`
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
#endif`,Dd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ud=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vd=`#if defined( USE_POINTS_UV )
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
#endif`,Gd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$d=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yd=`#ifdef USE_MORPHTARGETS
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
#endif`,Zd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ef=`#ifdef USE_NORMALMAP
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
#endif`,nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,af=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,df=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ff=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_f=`float getShadowMask() {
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
}`,vf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yf=`#ifdef USE_SKINNING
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
#endif`,Mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sf=`#ifdef USE_SKINNING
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
#endif`,bf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ef=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Af=`#ifdef USE_TRANSMISSION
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
#endif`,Rf=`#ifdef USE_TRANSMISSION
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Df=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uf=`uniform sampler2D t2D;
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
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ff=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zf=`#include <common>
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
}`,kf=`#if DEPTH_PACKING == 3200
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
}`,Hf=`#define DISTANCE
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
}`,Vf=`#define DISTANCE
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
}`,Gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xf=`uniform float scale;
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
}`,qf=`uniform vec3 diffuse;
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
}`,$f=`#include <common>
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Zf=`#define LAMBERT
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
}`,Jf=`#define LAMBERT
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
}`,Kf=`#define MATCAP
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
}`,jf=`#define MATCAP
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
}`,Qf=`#define NORMAL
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
}`,tp=`#define NORMAL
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
}`,ep=`#define PHONG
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
}`,np=`#define PHONG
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
}`,ip=`#define STANDARD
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
}`,sp=`#define STANDARD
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
}`,rp=`#define TOON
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
}`,ap=`#define TOON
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
}`,op=`uniform float size;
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
}`,lp=`uniform vec3 diffuse;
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
}`,cp=`#include <common>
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
}`,hp=`uniform vec3 color;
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
}`,up=`uniform float rotation;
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
}`,dp=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Du,alphahash_pars_fragment:Uu,alphamap_fragment:Nu,alphamap_pars_fragment:Fu,alphatest_fragment:Ou,alphatest_pars_fragment:Bu,aomap_fragment:zu,aomap_pars_fragment:ku,batching_pars_vertex:Hu,batching_vertex:Vu,begin_vertex:Gu,beginnormal_vertex:Wu,bsdfs:Xu,iridescence_fragment:qu,bumpmap_pars_fragment:$u,clipping_planes_fragment:Yu,clipping_planes_pars_fragment:Zu,clipping_planes_pars_vertex:Ju,clipping_planes_vertex:Ku,color_fragment:ju,color_pars_fragment:Qu,color_pars_vertex:td,color_vertex:ed,common:nd,cube_uv_reflection_fragment:id,defaultnormal_vertex:sd,displacementmap_pars_vertex:rd,displacementmap_vertex:ad,emissivemap_fragment:od,emissivemap_pars_fragment:ld,colorspace_fragment:cd,colorspace_pars_fragment:hd,envmap_fragment:ud,envmap_common_pars_fragment:dd,envmap_pars_fragment:fd,envmap_pars_vertex:pd,envmap_physical_pars_fragment:Ed,envmap_vertex:md,fog_vertex:gd,fog_pars_vertex:xd,fog_fragment:_d,fog_pars_fragment:vd,gradientmap_pars_fragment:yd,lightmap_pars_fragment:Md,lights_lambert_fragment:Sd,lights_lambert_pars_fragment:bd,lights_pars_begin:wd,lights_toon_fragment:Td,lights_toon_pars_fragment:Ad,lights_phong_fragment:Rd,lights_phong_pars_fragment:Cd,lights_physical_fragment:Id,lights_physical_pars_fragment:Pd,lights_fragment_begin:Ld,lights_fragment_maps:Dd,lights_fragment_end:Ud,logdepthbuf_fragment:Nd,logdepthbuf_pars_fragment:Fd,logdepthbuf_pars_vertex:Od,logdepthbuf_vertex:Bd,map_fragment:zd,map_pars_fragment:kd,map_particle_fragment:Hd,map_particle_pars_fragment:Vd,metalnessmap_fragment:Gd,metalnessmap_pars_fragment:Wd,morphinstance_vertex:Xd,morphcolor_vertex:qd,morphnormal_vertex:$d,morphtarget_pars_vertex:Yd,morphtarget_vertex:Zd,normal_fragment_begin:Jd,normal_fragment_maps:Kd,normal_pars_fragment:jd,normal_pars_vertex:Qd,normal_vertex:tf,normalmap_pars_fragment:ef,clearcoat_normal_fragment_begin:nf,clearcoat_normal_fragment_maps:sf,clearcoat_pars_fragment:rf,iridescence_pars_fragment:af,opaque_fragment:of,packing:lf,premultiplied_alpha_fragment:cf,project_vertex:hf,dithering_fragment:uf,dithering_pars_fragment:df,roughnessmap_fragment:ff,roughnessmap_pars_fragment:pf,shadowmap_pars_fragment:mf,shadowmap_pars_vertex:gf,shadowmap_vertex:xf,shadowmask_pars_fragment:_f,skinbase_vertex:vf,skinning_pars_vertex:yf,skinning_vertex:Mf,skinnormal_vertex:Sf,specularmap_fragment:bf,specularmap_pars_fragment:wf,tonemapping_fragment:Ef,tonemapping_pars_fragment:Tf,transmission_fragment:Af,transmission_pars_fragment:Rf,uv_pars_fragment:Cf,uv_pars_vertex:If,uv_vertex:Pf,worldpos_vertex:Lf,background_vert:Df,background_frag:Uf,backgroundCube_vert:Nf,backgroundCube_frag:Ff,cube_vert:Of,cube_frag:Bf,depth_vert:zf,depth_frag:kf,distanceRGBA_vert:Hf,distanceRGBA_frag:Vf,equirect_vert:Gf,equirect_frag:Wf,linedashed_vert:Xf,linedashed_frag:qf,meshbasic_vert:$f,meshbasic_frag:Yf,meshlambert_vert:Zf,meshlambert_frag:Jf,meshmatcap_vert:Kf,meshmatcap_frag:jf,meshnormal_vert:Qf,meshnormal_frag:tp,meshphong_vert:ep,meshphong_frag:np,meshphysical_vert:ip,meshphysical_frag:sp,meshtoon_vert:rp,meshtoon_frag:ap,points_vert:op,points_frag:lp,shadow_vert:cp,shadow_frag:hp,sprite_vert:up,sprite_frag:dp},ht={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},En={basic:{uniforms:Be([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Be([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Be([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Be([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Be([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Be([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Be([ht.points,ht.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Be([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Be([ht.common,ht.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Be([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Be([ht.sprite,ht.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Be([ht.common,ht.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Be([ht.lights,ht.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};En.physical={uniforms:Be([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Na={r:0,b:0,g:0},bi=new Sn,fp=new fe;function pp(i,t,e,n,s,r,a){let o=new kt(0),l=r===!0?0:1,c,h,u=null,d=0,m=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function _(S){let x=!1,A=g(S);A===null?p(o,l):A&&A.isColor&&(p(A,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(S,x){let A=g(x);A&&(A.isCubeTexture||A.mapping===Bs)?(h===void 0&&(h=new pe(new Kn(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Si(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bi.copy(x.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fp.makeRotationFromEuler(bi)),h.material.toneMapped=Yt.getTransfer(A.colorSpace)!==jt,(u!==A||d!==A.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,m=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new pe(new Ns(2,2),new on({name:"BackgroundMaterial",uniforms:Si(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(A.colorSpace)!==jt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,m=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,x){S.getRGB(Na,Ko(i)),n.buffers.color.setClear(Na.r,Na.g,Na.b,x,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:_,addToRenderList:f,dispose:v}}function mp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(b,I,N,O,H){let X=!1,G=u(O,N,I);r!==G&&(r=G,c(r.object)),X=m(b,O,N,H),X&&g(b,O,N,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(b,I,N,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,I,N){let O=N.wireframe===!0,H=n[b.id];H===void 0&&(H={},n[b.id]=H);let X=H[I.id];X===void 0&&(X={},H[I.id]=X);let G=X[O];return G===void 0&&(G=d(l()),X[O]=G),G}function d(b){let I=[],N=[],O=[];for(let H=0;H<e;H++)I[H]=0,N[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:O,object:b,attributes:{},index:null}}function m(b,I,N,O){let H=r.attributes,X=I.attributes,G=0,j=N.getAttributes();for(let B in j)if(j[B].location>=0){let lt=H[B],xt=X[B];if(xt===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor)),lt===void 0||lt.attribute!==xt||xt&&lt.data!==xt.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function g(b,I,N,O){let H={},X=I.attributes,G=0,j=N.getAttributes();for(let B in j)if(j[B].location>=0){let lt=X[B];lt===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(lt=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(lt=b.instanceColor));let xt={};xt.attribute=lt,lt&&lt.data&&(xt.data=lt.data),H[B]=xt,G++}r.attributes=H,r.attributesNum=G,r.index=O}function _(){let b=r.newAttributes;for(let I=0,N=b.length;I<N;I++)b[I]=0}function f(b){p(b,0)}function p(b,I){let N=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;N[b]=1,O[b]===0&&(i.enableVertexAttribArray(b),O[b]=1),H[b]!==I&&(i.vertexAttribDivisor(b,I),H[b]=I)}function v(){let b=r.newAttributes,I=r.enabledAttributes;for(let N=0,O=I.length;N<O;N++)I[N]!==b[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function S(b,I,N,O,H,X,G){G===!0?i.vertexAttribIPointer(b,I,N,H,X):i.vertexAttribPointer(b,I,N,O,H,X)}function x(b,I,N,O){_();let H=O.attributes,X=N.getAttributes(),G=I.defaultAttributeValues;for(let j in X){let B=X[j];if(B.location>=0){let st=H[j];if(st===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(st=b.instanceColor)),st!==void 0){let lt=st.normalized,xt=st.itemSize,rt=t.get(st);if(rt===void 0)continue;let Gt=rt.buffer,ee=rt.type,qt=rt.bytesPerElement,Y=ee===i.INT||ee===i.UNSIGNED_INT||st.gpuType===ea;if(st.isInterleavedBufferAttribute){let J=st.data,ct=J.stride,It=st.offset;if(J.isInstancedInterleavedBuffer){for(let vt=0;vt<B.locationSize;vt++)p(B.location+vt,J.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let vt=0;vt<B.locationSize;vt++)f(B.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let vt=0;vt<B.locationSize;vt++)S(B.location+vt,xt/B.locationSize,ee,lt,ct*qt,(It+xt/B.locationSize*vt)*qt,Y)}else{if(st.isInstancedBufferAttribute){for(let J=0;J<B.locationSize;J++)p(B.location+J,st.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let J=0;J<B.locationSize;J++)f(B.location+J);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let J=0;J<B.locationSize;J++)S(B.location+J,xt/B.locationSize,ee,lt,xt*qt,xt/B.locationSize*J*qt,Y)}}else if(G!==void 0){let lt=G[j];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(B.location,lt);break;case 3:i.vertexAttrib3fv(B.location,lt);break;case 4:i.vertexAttrib4fv(B.location,lt);break;default:i.vertexAttrib1fv(B.location,lt)}}}}v()}function A(){C();for(let b in n){let I=n[b];for(let N in I){let O=I[N];for(let H in O)h(O[H].object),delete O[H];delete I[N]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let N in I){let O=I[N];for(let H in O)h(O[H].object),delete O[H];delete I[N]}delete n[b.id]}function T(b){for(let I in n){let N=n[I];if(N[b.id]===void 0)continue;let O=N[b.id];for(let H in O)h(O[H].object),delete O[H];delete N[b.id]}}function C(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:f,disableUnusedAttributes:v}}function gp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,n,1)}function l(c,h,u,d){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function xp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Pe&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let C=T===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Oe&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==wn&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:A,maxSamples:E}}function _p(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vn,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,_=u.clipIntersection,f=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let v=r?0:n,S=v*4,x=p.clippingState||null;l.value=x,x=h(g,d,S,m);for(let A=0;A!==S;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,m,g){let _=u!==null?u.length:0,f=null;if(_!==0){if(f=l.value,g!==!0||f===null){let p=m+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<p)&&(f=new Float32Array(p));for(let S=0,x=m;S!==_;++S,x+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(f,x),f[x+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function vp(i){let t=new WeakMap;function e(a,o){return o===jr?a.mapping=_i:o===Qr&&(a.mapping=vi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===jr||o===Qr)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Cr(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var rs=4,Wc=[.125,.215,.35,.446,.526,.582],Ti=20,el=new Qi,Xc=new kt,nl=null,il=0,sl=0,rl=!1,Ei=(1+Math.sqrt(5))/2,ss=1/Ei,qc=[new k(-Ei,ss,0),new k(Ei,ss,0),new k(-ss,0,Ei),new k(ss,0,Ei),new k(0,Ei,-ss),new k(0,Ei,ss),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],yp=new k,Ba=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=yp}=r;nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nl,il,sl),this._renderer.xr.enabled=rl,t.scissorTest=!1,Fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_i||t.mapping===vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Me,minFilter:Me,generateMipmaps:!1,type:hn,format:Pe,colorSpace:He,depthBuffer:!1},s=$c(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$c(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mp(r)),this._blurMaterial=Sp(r,t,e)}return s}_compileMaterial(t){let e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,el)}_sceneToCubeUV(t,e,n,s,r){let l=new Ne(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(Xc),u.toneMapping=zn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new ws({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),f=new pe(new Kn,_),p=!1,v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,p=!0):(_.color.copy(Xc),p=!0);for(let S=0;S<6;S++){let x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let A=this._cubeSize;Fa(s,x*A,S>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(f,l),u.render(t,l)}f.geometry.dispose(),f.material.dispose(),u.toneMapping=m,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===_i||t.mapping===vi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new pe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Fa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,el)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=qc[(s-r-1)%qc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new pe(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ti-1),_=r/g,f=isFinite(r)?1+Math.floor(h*_):Ti;f>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ti}`);let p=[],v=0;for(let T=0;T<Ti;++T){let C=T/_,y=Math.exp(-C*C/2);p.push(y),T===0?v+=y:T<f&&(v+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=t.texture,d.samples.value=f,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let x=this._sizeLods[s],A=3*x*(s>S-rs?s-S+rs:0),E=4*(this._cubeSize-x);Fa(e,A,E,3*x,2*x),l.setRenderTarget(e),l.render(u,el)}};function Mp(i){let t=[],e=[],n=[],s=i,r=i-rs+1+Wc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-rs?l=Wc[a-i+rs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,_=3,f=2,p=1,v=new Float32Array(_*g*m),S=new Float32Array(f*g*m),x=new Float32Array(p*g*m);for(let E=0;E<m;E++){let T=E%3*2/3-1,C=E>2?0:-1,y=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];v.set(y,_*g*E),S.set(d,f*g*E);let b=[E,E,E,E,E,E];x.set(b,p*g*E)}let A=new Ve;A.setAttribute("position",new se(v,_)),A.setAttribute("uv",new se(S,f)),A.setAttribute("faceIndex",new se(x,p)),t.push(A),s>rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $c(i,t,e){let n=new rn(i,t,e);return n.texture.mapping=Bs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sp(i,t,e){let n=new Float32Array(Ti),s=new k(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ml(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Yc(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ml(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Zc(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function ml(){return`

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
	`}function bp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===jr||l===Qr,h=l===_i||l===vi;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Ba(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Ba(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function wp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ep(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],i.ARRAY_BUFFER)}function c(u){let d=[],m=u.index,g=u.attributes.position,_=0;if(m!==null){let v=m.array;_=m.version;for(let S=0,x=v.length;S<x;S+=3){let A=v[S+0],E=v[S+1],T=v[S+2];d.push(A,E,E,T,T,A)}}else if(g!==void 0){let v=g.array;_=g.version;for(let S=0,x=v.length/3-1;S<x;S+=3){let A=S+0,E=S+1,T=S+2;d.push(A,E,E,T,T,A)}}else return;let f=new(Jo(d)?As:Ts)(d,1);f.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,f)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Tp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,m){i.drawElements(n,m,r,d*a),e.update(m,n,1)}function c(d,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,d*a,g),e.update(m,n,g))}function h(d,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let f=0;for(let p=0;p<g;p++)f+=m[p];e.update(f,n,1)}function u(d,m,g,_){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)c(d[p]/a,m[p],_[p]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=m[v]*_[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ap(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Rp(i,t,e){let n=new WeakMap,s=new Qt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let y=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let x=o.attributes.position.count*S,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*A*4*u),T=new Ss(E,x,A,u);T.type=wn,T.needsUpdate=!0;let C=S*4;for(let b=0;b<u;b++){let I=f[b],N=p[b],O=v[b],H=x*A*4*b;for(let X=0;X<I.count;X++){let G=X*C;m===!0&&(s.fromBufferAttribute(I,X),E[H+G+0]=s.x,E[H+G+1]=s.y,E[H+G+2]=s.z,E[H+G+3]=0),g===!0&&(s.fromBufferAttribute(N,X),E[H+G+4]=s.x,E[H+G+5]=s.y,E[H+G+6]=s.z,E[H+G+7]=0),_===!0&&(s.fromBufferAttribute(O,X),E[H+G+8]=s.x,E[H+G+9]=s.y,E[H+G+10]=s.z,E[H+G+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new Vt(x,A)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Cp(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ph=new Ce,Jc=new Is(1,1),mh=new Ss,gh=new Tr,xh=new Cs,Kc=[],jc=[],Qc=new Float32Array(16),th=new Float32Array(9),eh=new Float32Array(4);function os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kc[s];if(r===void 0&&(r=new Float32Array(s),Kc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ka(i,t){let e=jc[t];e===void 0&&(e=new Int32Array(t),jc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ip(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function Up(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;eh.set(n),i.uniformMatrix2fv(this.addr,!1,eh),Ee(e,n)}}function Np(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;th.set(n),i.uniformMatrix3fv(this.addr,!1,th),Ee(e,n)}}function Fp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;Qc.set(n),i.uniformMatrix4fv(this.addr,!1,Qc),Ee(e,n)}}function Op(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function Hp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function Gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function Wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function Xp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jc.compareFunction=Zo,r=Jc):r=ph,e.setTexture2D(t||r,s)}function qp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gh,s)}function $p(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xh,s)}function Yp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mh,s)}function Zp(i){switch(i){case 5126:return Ip;case 35664:return Pp;case 35665:return Lp;case 35666:return Dp;case 35674:return Up;case 35675:return Np;case 35676:return Fp;case 5124:case 35670:return Op;case 35667:case 35671:return Bp;case 35668:case 35672:return zp;case 35669:case 35673:return kp;case 5125:return Hp;case 36294:return Vp;case 36295:return Gp;case 36296:return Wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Xp;case 35679:case 36299:case 36307:return qp;case 35680:case 36300:case 36308:case 36293:return $p;case 36289:case 36303:case 36311:case 36292:return Yp}}function Jp(i,t){i.uniform1fv(this.addr,t)}function Kp(i,t){let e=os(t,this.size,2);i.uniform2fv(this.addr,e)}function jp(i,t){let e=os(t,this.size,3);i.uniform3fv(this.addr,e)}function Qp(i,t){let e=os(t,this.size,4);i.uniform4fv(this.addr,e)}function tm(i,t){let e=os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function em(i,t){let e=os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function nm(i,t){let e=os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function im(i,t){i.uniform1iv(this.addr,t)}function sm(i,t){i.uniform2iv(this.addr,t)}function rm(i,t){i.uniform3iv(this.addr,t)}function am(i,t){i.uniform4iv(this.addr,t)}function om(i,t){i.uniform1uiv(this.addr,t)}function lm(i,t){i.uniform2uiv(this.addr,t)}function cm(i,t){i.uniform3uiv(this.addr,t)}function hm(i,t){i.uniform4uiv(this.addr,t)}function um(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ph,r[a])}function dm(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gh,r[a])}function fm(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||xh,r[a])}function pm(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||mh,r[a])}function mm(i){switch(i){case 5126:return Jp;case 35664:return Kp;case 35665:return jp;case 35666:return Qp;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return am;case 5125:return om;case 36294:return lm;case 36295:return cm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return pm}}var ol=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zp(e.type)}},ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mm(e.type)}},cl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},al=/(\w+)(\])?(\[|\.)?/g;function nh(i,t){i.seq.push(t),i.map[t.id]=t}function gm(i,t,e){let n=i.name,s=n.length;for(al.lastIndex=0;;){let r=al.exec(n),a=al.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nh(e,c===void 0?new ol(o,i,t):new ll(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new cl(o),nh(e,u)),e=u}}}var as=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);gm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ih(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xm=37297,_m=0;function vm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var sh=new Ot;function ym(i){Yt._getMatrix(sh,Yt.workingColorSpace,i);let t=`mat3( ${sh.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case ys:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vm(i.getShaderSource(t),o)}else return r}function Mm(i,t){let e=ym(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sm(i,t){let e;switch(t){case gc:e="Linear";break;case xc:e="Reinhard";break;case _c:e="Cineon";break;case vc:e="ACESFilmic";break;case Mc:e="AgX";break;case Sc:e="Neutral";break;case yc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oa=new k;function bm(){Yt.getLuminanceCoefficients(Oa);let i=Oa.x.toFixed(4),t=Oa.y.toFixed(4),e=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function Em(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function qs(i){return i!==""}function ah(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function oh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Am=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(i){return i.replace(Am,Cm)}var Rm=new Map;function Cm(i,t){let e=Ht[t];if(e===void 0){let n=Rm.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hl(e)}var Im=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lh(i){return i.replace(Im,Pm)}function Pm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ch(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Lm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===jl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bn&&(t="SHADOWMAP_TYPE_VSM"),t}function Dm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _i:case vi:t="ENVMAP_TYPE_CUBE";break;case Bs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Um(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===vi&&(t="ENVMAP_MODE_REFRACTION"),t}function Nm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vo:t="ENVMAP_BLENDING_MULTIPLY";break;case pc:t="ENVMAP_BLENDING_MIX";break;case mc:t="ENVMAP_BLENDING_ADD";break}return t}function Fm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Om(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Lm(e),c=Dm(e),h=Um(e),u=Nm(e),d=Fm(e),m=wm(e),g=Em(r),_=s.createProgram(),f,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),p.length>0&&(p+=`
`)):(f=[ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),p=[ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==zn?Sm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Mm("linearToOutputTexel",e.outputColorSpace),bm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),a=hl(a),a=ah(a,e),a=oh(a,e),o=hl(o),o=ah(o,e),o=oh(o,e),a=lh(a),o=lh(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",e.glslVersion===Ye?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ye?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=v+f+a,x=v+p+o,A=ih(s,s.VERTEX_SHADER,S),E=ih(s,s.FRAGMENT_SHADER,x);s.attachShader(_,A),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(A)||"",H=s.getShaderInfoLog(E)||"",X=N.trim(),G=O.trim(),j=H.trim(),B=!0,st=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,E);else{let lt=rh(s,A,"vertex"),xt=rh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+lt+`
`+xt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(G===""||j==="")&&(st=!1);st&&(I.diagnostics={runnable:B,programLog:X,vertexShader:{log:G,prefix:f},fragmentShader:{log:j,prefix:p}})}s.deleteShader(A),s.deleteShader(E),C=new as(s,_),y=Tm(s,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,xm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_m++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}var Bm=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dl(t),e.set(t,n)),n}},dl=class{constructor(t){this.id=Bm++,this.code=t,this.usedTimes=0}};function zm(i,t,e,n,s,r,a){let o=new bs,l=new ul,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function f(y,b,I,N,O){let H=N.fog,X=O.geometry,G=y.isMeshStandardMaterial?N.environment:null,j=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),B=j&&j.mapping===Bs?j.image.height:null,st=g[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xt=lt!==void 0?lt.length:0,rt=0;X.morphAttributes.position!==void 0&&(rt=1),X.morphAttributes.normal!==void 0&&(rt=2),X.morphAttributes.color!==void 0&&(rt=3);let Gt,ee,qt,Y;if(st){let Jt=En[st];Gt=Jt.vertexShader,ee=Jt.fragmentShader}else Gt=y.vertexShader,ee=y.fragmentShader,l.update(y),qt=l.getVertexShaderID(y),Y=l.getFragmentShaderID(y);let J=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),It=O.isInstancedMesh===!0,vt=O.isBatchedMesh===!0,Tt=!!y.map,ve=!!y.matcap,P=!!j,le=!!y.aoMap,Ft=!!y.lightMap,Dt=!!y.bumpMap,Mt=!!y.normalMap,ce=!!y.displacementMap,St=!!y.emissiveMap,zt=!!y.metalnessMap,Ae=!!y.roughnessMap,_e=y.anisotropy>0,R=y.clearcoat>0,M=y.dispersion>0,z=y.iridescence>0,$=y.sheen>0,Q=y.transmission>0,q=_e&&!!y.anisotropyMap,At=R&&!!y.clearcoatMap,at=R&&!!y.clearcoatNormalMap,bt=R&&!!y.clearcoatRoughnessMap,wt=z&&!!y.iridescenceMap,nt=z&&!!y.iridescenceThicknessMap,ft=$&&!!y.sheenColorMap,Lt=$&&!!y.sheenRoughnessMap,Et=!!y.specularMap,ut=!!y.specularColorMap,Bt=!!y.specularIntensityMap,L=Q&&!!y.transmissionMap,it=Q&&!!y.thicknessMap,ot=!!y.gradientMap,gt=!!y.alphaMap,tt=y.alphaTest>0,K=!!y.alphaHash,yt=!!y.extensions,Nt=zn;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let re={shaderID:st,shaderType:y.type,shaderName:y.name,vertexShader:Gt,fragmentShader:ee,defines:y.defines,customVertexShaderID:qt,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:vt,batchingColor:vt&&O._colorsTexture!==null,instancing:It,instancingColor:It&&O.instanceColor!==null,instancingMorph:It&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:He,alphaToCoverage:!!y.alphaToCoverage,map:Tt,matcap:ve,envMap:P,envMapMode:P&&j.mapping,envMapCubeUVHeight:B,aoMap:le,lightMap:Ft,bumpMap:Dt,normalMap:Mt,displacementMap:d&&ce,emissiveMap:St,normalMapObjectSpace:Mt&&y.normalMapType===Ac,normalMapTangentSpace:Mt&&y.normalMapType===Tc,metalnessMap:zt,roughnessMap:Ae,anisotropy:_e,anisotropyMap:q,clearcoat:R,clearcoatMap:At,clearcoatNormalMap:at,clearcoatRoughnessMap:bt,dispersion:M,iridescence:z,iridescenceMap:wt,iridescenceThicknessMap:nt,sheen:$,sheenColorMap:ft,sheenRoughnessMap:Lt,specularMap:Et,specularColorMap:ut,specularIntensityMap:Bt,transmission:Q,transmissionMap:L,thicknessMap:it,gradientMap:ot,opaque:y.transparent===!1&&y.blending===ui&&y.alphaToCoverage===!1,alphaMap:gt,alphaTest:tt,alphaHash:K,combine:y.combine,mapUv:Tt&&_(y.map.channel),aoMapUv:le&&_(y.aoMap.channel),lightMapUv:Ft&&_(y.lightMap.channel),bumpMapUv:Dt&&_(y.bumpMap.channel),normalMapUv:Mt&&_(y.normalMap.channel),displacementMapUv:ce&&_(y.displacementMap.channel),emissiveMapUv:St&&_(y.emissiveMap.channel),metalnessMapUv:zt&&_(y.metalnessMap.channel),roughnessMapUv:Ae&&_(y.roughnessMap.channel),anisotropyMapUv:q&&_(y.anisotropyMap.channel),clearcoatMapUv:At&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:at&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&_(y.sheenRoughnessMap.channel),specularMapUv:Et&&_(y.specularMap.channel),specularColorMapUv:ut&&_(y.specularColorMap.channel),specularIntensityMapUv:Bt&&_(y.specularIntensityMap.channel),transmissionMapUv:L&&_(y.transmissionMap.channel),thicknessMapUv:it&&_(y.thicknessMap.channel),alphaMapUv:gt&&_(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Mt||_e),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(Tt||gt),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:rt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Tt&&y.map.isVideoTexture===!0&&Yt.getTransfer(y.map.colorSpace)===jt,decodeVideoTextureEmissive:St&&y.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(y.emissiveMap.colorSpace)===jt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ie,flipSided:y.side===Ge,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:yt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&y.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function p(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)b.push(I),b.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(v(b,y),S(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function v(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function S(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){let b=g[y.type],I;if(b){let N=En[b];I=Bc.clone(N.uniforms)}else I=y.uniforms;return I}function A(y,b){let I;for(let N=0,O=h.length;N<O;N++){let H=h[N];if(H.cacheKey===b){I=H,++I.usedTimes;break}}return I===void 0&&(I=new Om(i,b,y,r),h.push(I)),I}function E(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function T(y){l.remove(y)}function C(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:C}}function km(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function uh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,m,g,_,f){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:_,group:f},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=f),t++,p}function o(u,d,m,g,_,f){let p=a(u,d,m,g,_,f);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function l(u,d,m,g,_,f){let p=a(u,d,m,g,_,f);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Hm),n.length>1&&n.sort(d||hh),s.length>1&&s.sort(d||hh)}function h(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Vm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new uh,i.set(n,[a])):s>=r.length?(a=new uh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new kt};break;case"SpotLight":e={position:new k,direction:new k,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Wm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xm=0;function qm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $m(i){let t=new Gm,e=Wm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new fe,a=new fe;function o(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,g=0,_=0,f=0,p=0,v=0,S=0,x=0,A=0,E=0,T=0;c.sort(qm);for(let y=0,b=c.length;y<b;y++){let I=c[y],N=I.color,O=I.intensity,H=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*O,u+=N.g*O,d+=N.b*O;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],O);T++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,B=e.get(I);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=I.shadow.matrix,v++}n.directional[m]=G,m++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(N).multiplyScalar(O),G.distance=H,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[_]=G;let j=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,j.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=j.matrix,I.castShadow){let B=e.get(I);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=X,x++}_++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(N).multiplyScalar(O),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[f]=G,f++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let j=I.shadow,B=e.get(I);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,B.shadowCameraNear=j.camera.near,B.shadowCameraFar=j.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=G,g++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(O),G.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=G,p++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==m||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==f||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==S||C.numSpotShadows!==x||C.numSpotMaps!==A||C.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=f,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,C.directionalLength=m,C.pointLength=g,C.spotLength=_,C.rectAreaLength=f,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=S,C.numSpotShadows=x,C.numSpotMaps=A,C.numLightProbes=T,n.version=Xm++)}function l(c,h){let u=0,d=0,m=0,g=0,_=0,f=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let S=c[p];if(S.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(f),u++}else if(S.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(f),m++}else if(S.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(f),a.identity(),r.copy(S.matrixWorld),r.premultiply(f),a.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(f),d++}else if(S.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:n}}function dh(i){let t=new $m(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ym(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new dh(i),t.set(s,[o])):r>=a.length?(o=new dh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jm=`uniform sampler2D shadow_pass;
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
}`;function Km(i,t,e){let n=new pi,s=new Vt,r=new Vt,a=new Qt,o=new Ir({depthPacking:Ec}),l=new Pr,c={},h=e.maxTextureSize,u={[Nn]:Ge,[Ge]:Nn,[Ie]:Ie},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Zm,fragmentShader:Jm}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ve;g.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pe(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bo;let p=this.type;this.render=function(E,T,C){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;let y=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Bn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=p!==bn&&this.type===bn,H=p===bn&&this.type!==bn;for(let X=0,G=E.length;X<G;X++){let j=E[X],B=j.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let st=B.getFrameExtents();if(s.multiply(st),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,B.mapSize.y=r.y)),B.map===null||O===!0||H===!0){let xt=this.type!==bn?{minFilter:be,magFilter:be}:{};B.map!==null&&B.map.dispose(),B.map=new rn(s.x,s.y,xt),B.map.texture.name=j.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let lt=B.getViewportCount();for(let xt=0;xt<lt;xt++){let rt=B.getViewport(xt);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),N.viewport(a),B.updateMatrices(j,xt),n=B.getFrustum(),x(T,C,B.camera,j,this.type)}B.isPointLightShadow!==!0&&this.type===bn&&v(B,C),B.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(y,b,I)};function v(E,T){let C=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new rn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,C,d,_,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,C,m,_,null)}function S(E,T,C,y){let b=null,I=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)b=I;else if(b=C.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let N=b.uuid,O=T.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let X=H[O];X===void 0&&(X=b.clone(),H[O]=X,T.addEventListener("dispose",A)),b=X}if(b.visible=T.visible,b.wireframe=T.wireframe,y===bn?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=i.properties.get(b);N.light=C}return b}function x(E,T,C,y,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===bn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let O=t.update(E),H=E.material;if(Array.isArray(H)){let X=O.groups;for(let G=0,j=X.length;G<j;G++){let B=X[G],st=H[B.materialIndex];if(st&&st.visible){let lt=S(E,st,y,b);E.onBeforeShadow(i,E,T,C,O,lt,B),i.renderBufferDirect(C,null,O,lt,E,B),E.onAfterShadow(i,E,T,C,O,lt,B)}}}else if(H.visible){let X=S(E,H,y,b);E.onBeforeShadow(i,E,T,C,O,X,null),i.renderBufferDirect(C,null,O,X,E,null),E.onAfterShadow(i,E,T,C,O,X,null)}}let N=E.children;for(let O=0,H=N.length;O<H;O++)x(N[O],T,C,y,b)}function A(E){E.target.removeEventListener("dispose",A);for(let C in c){let y=c[C],b=E.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var jm={[Xr]:qr,[$r]:Jr,[Yr]:Kr,[di]:Zr,[qr]:Xr,[Jr]:$r,[Kr]:Yr,[Zr]:di};function Qm(i,t){function e(){let L=!1,it=new Qt,ot=null,gt=new Qt(0,0,0,0);return{setMask:function(tt){ot!==tt&&!L&&(i.colorMask(tt,tt,tt,tt),ot=tt)},setLocked:function(tt){L=tt},setClear:function(tt,K,yt,Nt,re){re===!0&&(tt*=Nt,K*=Nt,yt*=Nt),it.set(tt,K,yt,Nt),gt.equals(it)===!1&&(i.clearColor(tt,K,yt,Nt),gt.copy(it))},reset:function(){L=!1,ot=null,gt.set(-1,0,0,0)}}}function n(){let L=!1,it=!1,ot=null,gt=null,tt=null;return{setReversed:function(K){if(it!==K){let yt=t.get("EXT_clip_control");K?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),it=K;let Nt=tt;tt=null,this.setClear(Nt)}},getReversed:function(){return it},setTest:function(K){K?J(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(K){ot!==K&&!L&&(i.depthMask(K),ot=K)},setFunc:function(K){if(it&&(K=jm[K]),gt!==K){switch(K){case Xr:i.depthFunc(i.NEVER);break;case qr:i.depthFunc(i.ALWAYS);break;case $r:i.depthFunc(i.LESS);break;case di:i.depthFunc(i.LEQUAL);break;case Yr:i.depthFunc(i.EQUAL);break;case Zr:i.depthFunc(i.GEQUAL);break;case Jr:i.depthFunc(i.GREATER);break;case Kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=K}},setLocked:function(K){L=K},setClear:function(K){tt!==K&&(it&&(K=1-K),i.clearDepth(K),tt=K)},reset:function(){L=!1,ot=null,gt=null,tt=null,it=!1}}}function s(){let L=!1,it=null,ot=null,gt=null,tt=null,K=null,yt=null,Nt=null,re=null;return{setTest:function(Jt){L||(Jt?J(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(Jt){it!==Jt&&!L&&(i.stencilMask(Jt),it=Jt)},setFunc:function(Jt,Tn,_n){(ot!==Jt||gt!==Tn||tt!==_n)&&(i.stencilFunc(Jt,Tn,_n),ot=Jt,gt=Tn,tt=_n)},setOp:function(Jt,Tn,_n){(K!==Jt||yt!==Tn||Nt!==_n)&&(i.stencilOp(Jt,Tn,_n),K=Jt,yt=Tn,Nt=_n)},setLocked:function(Jt){L=Jt},setClear:function(Jt){re!==Jt&&(i.clearStencil(Jt),re=Jt)},reset:function(){L=!1,it=null,ot=null,gt=null,tt=null,K=null,yt=null,Nt=null,re=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,m=[],g=null,_=!1,f=null,p=null,v=null,S=null,x=null,A=null,E=null,T=new kt(0,0,0),C=0,y=!1,b=null,I=null,N=null,O=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(B)[1]),G=j>=1):B.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),G=j>=2);let st=null,lt={},xt=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),Gt=new Qt().fromArray(xt),ee=new Qt().fromArray(rt);function qt(L,it,ot,gt){let tt=new Uint8Array(4),K=i.createTexture();i.bindTexture(L,K),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<ot;yt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(it+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return K}let Y={};Y[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(di),Dt(!1),Mt(Oo),J(i.CULL_FACE),le(Bn);function J(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function ct(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function It(L,it){return u[L]!==it?(i.bindFramebuffer(L,it),u[L]=it,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=it),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=it),!0):!1}function vt(L,it){let ot=m,gt=!1;if(L){ot=d.get(it),ot===void 0&&(ot=[],d.set(it,ot));let tt=L.textures;if(ot.length!==tt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let K=0,yt=tt.length;K<yt;K++)ot[K]=i.COLOR_ATTACHMENT0+K;ot.length=tt.length,gt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ot)}function Tt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let ve={[Jn]:i.FUNC_ADD,[Ql]:i.FUNC_SUBTRACT,[tc]:i.FUNC_REVERSE_SUBTRACT};ve[ec]=i.MIN,ve[nc]=i.MAX;let P={[Gr]:i.ZERO,[Wr]:i.ONE,[ic]:i.SRC_COLOR,[yr]:i.SRC_ALPHA,[cc]:i.SRC_ALPHA_SATURATE,[oc]:i.DST_COLOR,[rc]:i.DST_ALPHA,[sc]:i.ONE_MINUS_SRC_COLOR,[Vi]:i.ONE_MINUS_SRC_ALPHA,[lc]:i.ONE_MINUS_DST_COLOR,[ac]:i.ONE_MINUS_DST_ALPHA,[hc]:i.CONSTANT_COLOR,[uc]:i.ONE_MINUS_CONSTANT_COLOR,[dc]:i.CONSTANT_ALPHA,[fc]:i.ONE_MINUS_CONSTANT_ALPHA};function le(L,it,ot,gt,tt,K,yt,Nt,re,Jt){if(L===Bn){_===!0&&(ct(i.BLEND),_=!1);return}if(_===!1&&(J(i.BLEND),_=!0),L!==Vr){if(L!==f||Jt!==y){if((p!==Jn||x!==Jn)&&(i.blendEquation(i.FUNC_ADD),p=Jn,x=Jn),Jt)switch(L){case ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zo:i.blendFunc(i.ONE,i.ONE);break;case ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ho:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ko:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ho:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}v=null,S=null,A=null,E=null,T.set(0,0,0),C=0,f=L,y=Jt}return}tt=tt||it,K=K||ot,yt=yt||gt,(it!==p||tt!==x)&&(i.blendEquationSeparate(ve[it],ve[tt]),p=it,x=tt),(ot!==v||gt!==S||K!==A||yt!==E)&&(i.blendFuncSeparate(P[ot],P[gt],P[K],P[yt]),v=ot,S=gt,A=K,E=yt),(Nt.equals(T)===!1||re!==C)&&(i.blendColor(Nt.r,Nt.g,Nt.b,re),T.copy(Nt),C=re),f=L,y=!1}function Ft(L,it){L.side===Ie?ct(i.CULL_FACE):J(i.CULL_FACE);let ot=L.side===Ge;it&&(ot=!ot),Dt(ot),L.blending===ui&&L.transparent===!1?le(Bn):le(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let gt=L.stencilWrite;o.setTest(gt),gt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),St(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(L){b!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),b=L)}function Mt(L){L!==Jl?(J(i.CULL_FACE),L!==I&&(L===Oo?i.cullFace(i.BACK):L===Kl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),I=L}function ce(L){L!==N&&(G&&i.lineWidth(L),N=L)}function St(L,it,ot){L?(J(i.POLYGON_OFFSET_FILL),(O!==it||H!==ot)&&(i.polygonOffset(it,ot),O=it,H=ot)):ct(i.POLYGON_OFFSET_FILL)}function zt(L){L?J(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function Ae(L){L===void 0&&(L=i.TEXTURE0+X-1),st!==L&&(i.activeTexture(L),st=L)}function _e(L,it,ot){ot===void 0&&(st===null?ot=i.TEXTURE0+X-1:ot=st);let gt=lt[ot];gt===void 0&&(gt={type:void 0,texture:void 0},lt[ot]=gt),(gt.type!==L||gt.texture!==it)&&(st!==ot&&(i.activeTexture(ot),st=ot),i.bindTexture(L,it||Y[L]),gt.type=L,gt.texture=it)}function R(){let L=lt[st];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function at(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function wt(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(L){Gt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Gt.copy(L))}function Lt(L){ee.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ee.copy(L))}function Et(L,it){let ot=c.get(it);ot===void 0&&(ot=new WeakMap,c.set(it,ot));let gt=ot.get(L);gt===void 0&&(gt=i.getUniformBlockIndex(it,L.name),ot.set(L,gt))}function ut(L,it){let gt=c.get(it).get(L);l.get(it)!==gt&&(i.uniformBlockBinding(it,gt,L.__bindingPointIndex),l.set(it,gt))}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,lt={},u={},d=new WeakMap,m=[],g=null,_=!1,f=null,p=null,v=null,S=null,x=null,A=null,E=null,T=new kt(0,0,0),C=0,y=!1,b=null,I=null,N=null,O=null,H=null,Gt.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:ct,bindFramebuffer:It,drawBuffers:vt,useProgram:Tt,setBlending:le,setMaterial:Ft,setFlipSided:Dt,setCullFace:Mt,setLineWidth:ce,setPolygonOffset:St,setScissorTest:zt,activeTexture:Ae,bindTexture:_e,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:z,texImage2D:wt,texImage3D:nt,updateUBOMapping:Et,uniformBlockBinding:ut,texStorage2D:at,texStorage3D:bt,texSubImage2D:$,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:At,scissor:ft,viewport:Lt,reset:Bt}}function tg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):Xi("canvas")}function _(R,M,z){let $=1,Q=_e(R);if((Q.width>z||Q.height>z)&&($=z/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let q=Math.floor($*Q.width),At=Math.floor($*Q.height);u===void 0&&(u=g(q,At));let at=M?g(q,At):u;return at.width=q,at.height=At,at.getContext("2d").drawImage(R,0,0,q,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+At+")."),at}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function f(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,M,z,$,Q=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=M;if(M===i.RED&&(z===i.FLOAT&&(q=i.R32F),z===i.HALF_FLOAT&&(q=i.R16F),z===i.UNSIGNED_BYTE&&(q=i.R8)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.R8UI),z===i.UNSIGNED_SHORT&&(q=i.R16UI),z===i.UNSIGNED_INT&&(q=i.R32UI),z===i.BYTE&&(q=i.R8I),z===i.SHORT&&(q=i.R16I),z===i.INT&&(q=i.R32I)),M===i.RG&&(z===i.FLOAT&&(q=i.RG32F),z===i.HALF_FLOAT&&(q=i.RG16F),z===i.UNSIGNED_BYTE&&(q=i.RG8)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RG8UI),z===i.UNSIGNED_SHORT&&(q=i.RG16UI),z===i.UNSIGNED_INT&&(q=i.RG32UI),z===i.BYTE&&(q=i.RG8I),z===i.SHORT&&(q=i.RG16I),z===i.INT&&(q=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGB8UI),z===i.UNSIGNED_SHORT&&(q=i.RGB16UI),z===i.UNSIGNED_INT&&(q=i.RGB32UI),z===i.BYTE&&(q=i.RGB8I),z===i.SHORT&&(q=i.RGB16I),z===i.INT&&(q=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),z===i.UNSIGNED_INT&&(q=i.RGBA32UI),z===i.BYTE&&(q=i.RGBA8I),z===i.SHORT&&(q=i.RGBA16I),z===i.INT&&(q=i.RGBA32I)),M===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),M===i.RGBA){let At=Q?ys:Yt.getTransfer($);z===i.FLOAT&&(q=i.RGBA32F),z===i.HALF_FLOAT&&(q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(q=At===jt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(R,M){let z;return R?M===null||M===ti||M===ns?z=i.DEPTH24_STENCIL8:M===wn?z=i.DEPTH32F_STENCIL8:M===es&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ti||M===ns?z=i.DEPTH_COMPONENT24:M===wn?z=i.DEPTH_COMPONENT32F:M===es&&(z=i.DEPTH_COMPONENT16),z}function A(R,M){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==be&&R.minFilter!==Me?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function E(R){let M=R.target;M.removeEventListener("dispose",E),C(M),M.isVideoTexture&&h.delete(M)}function T(R){let M=R.target;M.removeEventListener("dispose",T),b(M)}function C(R){let M=n.get(R);if(M.__webglInit===void 0)return;let z=R.source,$=d.get(z);if($){let Q=$[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(R),Object.keys($).length===0&&d.delete(z)}n.remove(R)}function y(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let z=R.source,$=d.get(z);delete $[M.__cacheKey],a.memory.textures--}function b(R){let M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let Q=0;Q<M.__webglFramebuffer[$].length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[$][Q]);else i.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)i.deleteFramebuffer(M.__webglFramebuffer[$]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let z=R.textures;for(let $=0,Q=z.length;$<Q;$++){let q=n.get(z[$]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(z[$])}n.remove(R)}let I=0;function N(){I=0}function O(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function H(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function X(R,M){let z=n.get(R);if(R.isVideoTexture&&zt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,R,M);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function G(R,M){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Y(z,R,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function j(R,M){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Y(z,R,M);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function B(R,M){let z=n.get(R);if(R.version>0&&z.__version!==R.version){J(z,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}let st={[Gi]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Mr]:i.MIRRORED_REPEAT},lt={[be]:i.NEAREST,[bc]:i.NEAREST_MIPMAP_NEAREST,[zs]:i.NEAREST_MIPMAP_LINEAR,[Me]:i.LINEAR,[ta]:i.LINEAR_MIPMAP_NEAREST,[Fe]:i.LINEAR_MIPMAP_LINEAR},xt={[Rc]:i.NEVER,[Uc]:i.ALWAYS,[Cc]:i.LESS,[Zo]:i.LEQUAL,[Ic]:i.EQUAL,[Dc]:i.GEQUAL,[Pc]:i.GREATER,[Lc]:i.NOTEQUAL};function rt(R,M){if(M.type===wn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Me||M.magFilter===ta||M.magFilter===zs||M.magFilter===Fe||M.minFilter===Me||M.minFilter===ta||M.minFilter===zs||M.minFilter===Fe)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,st[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,st[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,st[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,lt[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,lt[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,xt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===be||M.minFilter!==zs&&M.minFilter!==Fe||M.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Gt(R,M){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",E));let $=M.source,Q=d.get($);Q===void 0&&(Q={},d.set($,Q));let q=H(M);if(q!==R.__cacheKey){Q[q]===void 0&&(Q[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[q].usedTimes++;let At=Q[R.__cacheKey];At!==void 0&&(Q[R.__cacheKey].usedTimes--,At.usedTimes===0&&y(M)),R.__cacheKey=q,R.__webglTexture=Q[q].texture}return z}function ee(R,M,z){return Math.floor(Math.floor(R/z)/M)}function qt(R,M,z,$){let q=R.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,z,$,M.data);else{q.sort((nt,ft)=>nt.start-ft.start);let At=0;for(let nt=1;nt<q.length;nt++){let ft=q[At],Lt=q[nt],Et=ft.start+ft.count,ut=ee(Lt.start,M.width,4),Bt=ee(ft.start,M.width,4);Lt.start<=Et+1&&ut===Bt&&ee(Lt.start+Lt.count-1,M.width,4)===ut?ft.count=Math.max(ft.count,Lt.start+Lt.count-ft.start):(++At,q[At]=Lt)}q.length=At+1;let at=i.getParameter(i.UNPACK_ROW_LENGTH),bt=i.getParameter(i.UNPACK_SKIP_PIXELS),wt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let nt=0,ft=q.length;nt<ft;nt++){let Lt=q[nt],Et=Math.floor(Lt.start/4),ut=Math.ceil(Lt.count/4),Bt=Et%M.width,L=Math.floor(Et/M.width),it=ut,ot=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),e.texSubImage2D(i.TEXTURE_2D,0,Bt,L,it,ot,z,$,M.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function Y(R,M,z){let $=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=i.TEXTURE_3D);let Q=Gt(R,M),q=M.source;e.bindTexture($,R.__webglTexture,i.TEXTURE0+z);let At=n.get(q);if(q.version!==At.__version||Q===!0){e.activeTexture(i.TEXTURE0+z);let at=Yt.getPrimaries(Yt.workingColorSpace),bt=M.colorSpace===gn?null:Yt.getPrimaries(M.colorSpace),wt=M.colorSpace===gn||at===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let nt=_(M.image,!1,s.maxTextureSize);nt=Ae(M,nt);let ft=r.convert(M.format,M.colorSpace),Lt=r.convert(M.type),Et=S(M.internalFormat,ft,Lt,M.colorSpace,M.isVideoTexture);rt($,M);let ut,Bt=M.mipmaps,L=M.isVideoTexture!==!0,it=At.__version===void 0||Q===!0,ot=q.dataReady,gt=A(M,nt);if(M.isDepthTexture)Et=x(M.format===is,M.type),it&&(L?e.texStorage2D(i.TEXTURE_2D,1,Et,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Et,nt.width,nt.height,0,ft,Lt,null));else if(M.isDataTexture)if(Bt.length>0){L&&it&&e.texStorage2D(i.TEXTURE_2D,gt,Et,Bt[0].width,Bt[0].height);for(let tt=0,K=Bt.length;tt<K;tt++)ut=Bt[tt],L?ot&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ut.width,ut.height,ft,Lt,ut.data):e.texImage2D(i.TEXTURE_2D,tt,Et,ut.width,ut.height,0,ft,Lt,ut.data);M.generateMipmaps=!1}else L?(it&&e.texStorage2D(i.TEXTURE_2D,gt,Et,nt.width,nt.height),ot&&qt(M,nt,ft,Lt)):e.texImage2D(i.TEXTURE_2D,0,Et,nt.width,nt.height,0,ft,Lt,nt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){L&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Et,Bt[0].width,Bt[0].height,nt.depth);for(let tt=0,K=Bt.length;tt<K;tt++)if(ut=Bt[tt],M.format!==Pe)if(ft!==null)if(L){if(ot)if(M.layerUpdates.size>0){let yt=tl(ut.width,ut.height,M.format,M.type);for(let Nt of M.layerUpdates){let re=ut.data.subarray(Nt*yt/ut.data.BYTES_PER_ELEMENT,(Nt+1)*yt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Nt,ut.width,ut.height,1,ft,re)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ut.width,ut.height,nt.depth,ft,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Et,ut.width,ut.height,nt.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ut.width,ut.height,nt.depth,ft,Lt,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Et,ut.width,ut.height,nt.depth,0,ft,Lt,ut.data)}else{L&&it&&e.texStorage2D(i.TEXTURE_2D,gt,Et,Bt[0].width,Bt[0].height);for(let tt=0,K=Bt.length;tt<K;tt++)ut=Bt[tt],M.format!==Pe?ft!==null?L?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,ut.width,ut.height,ft,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Et,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ot&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ut.width,ut.height,ft,Lt,ut.data):e.texImage2D(i.TEXTURE_2D,tt,Et,ut.width,ut.height,0,ft,Lt,ut.data)}else if(M.isDataArrayTexture)if(L){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Et,nt.width,nt.height,nt.depth),ot)if(M.layerUpdates.size>0){let tt=tl(nt.width,nt.height,M.format,M.type);for(let K of M.layerUpdates){let yt=nt.data.subarray(K*tt/nt.data.BYTES_PER_ELEMENT,(K+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,ft,Lt,yt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ft,Lt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,nt.width,nt.height,nt.depth,0,ft,Lt,nt.data);else if(M.isData3DTexture)L?(it&&e.texStorage3D(i.TEXTURE_3D,gt,Et,nt.width,nt.height,nt.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ft,Lt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Et,nt.width,nt.height,nt.depth,0,ft,Lt,nt.data);else if(M.isFramebufferTexture){if(it)if(L)e.texStorage2D(i.TEXTURE_2D,gt,Et,nt.width,nt.height);else{let tt=nt.width,K=nt.height;for(let yt=0;yt<gt;yt++)e.texImage2D(i.TEXTURE_2D,yt,Et,tt,K,0,ft,Lt,null),tt>>=1,K>>=1}}else if(Bt.length>0){if(L&&it){let tt=_e(Bt[0]);e.texStorage2D(i.TEXTURE_2D,gt,Et,tt.width,tt.height)}for(let tt=0,K=Bt.length;tt<K;tt++)ut=Bt[tt],L?ot&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ft,Lt,ut):e.texImage2D(i.TEXTURE_2D,tt,Et,ft,Lt,ut);M.generateMipmaps=!1}else if(L){if(it){let tt=_e(nt);e.texStorage2D(i.TEXTURE_2D,gt,Et,tt.width,tt.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Lt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Et,ft,Lt,nt);f(M)&&p($),At.__version=q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function J(R,M,z){if(M.image.length!==6)return;let $=Gt(R,M),Q=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let q=n.get(Q);if(Q.version!==q.__version||$===!0){e.activeTexture(i.TEXTURE0+z);let At=Yt.getPrimaries(Yt.workingColorSpace),at=M.colorSpace===gn?null:Yt.getPrimaries(M.colorSpace),bt=M.colorSpace===gn||At===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let wt=M.isCompressedTexture||M.image[0].isCompressedTexture,nt=M.image[0]&&M.image[0].isDataTexture,ft=[];for(let K=0;K<6;K++)!wt&&!nt?ft[K]=_(M.image[K],!0,s.maxCubemapSize):ft[K]=nt?M.image[K].image:M.image[K],ft[K]=Ae(M,ft[K]);let Lt=ft[0],Et=r.convert(M.format,M.colorSpace),ut=r.convert(M.type),Bt=S(M.internalFormat,Et,ut,M.colorSpace),L=M.isVideoTexture!==!0,it=q.__version===void 0||$===!0,ot=Q.dataReady,gt=A(M,Lt);rt(i.TEXTURE_CUBE_MAP,M);let tt;if(wt){L&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Bt,Lt.width,Lt.height);for(let K=0;K<6;K++){tt=ft[K].mipmaps;for(let yt=0;yt<tt.length;yt++){let Nt=tt[yt];M.format!==Pe?Et!==null?L?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,0,0,Nt.width,Nt.height,Et,Nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,Bt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,0,0,Nt.width,Nt.height,Et,ut,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,Bt,Nt.width,Nt.height,0,Et,ut,Nt.data)}}}else{if(tt=M.mipmaps,L&&it){tt.length>0&&gt++;let K=_e(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Bt,K.width,K.height)}for(let K=0;K<6;K++)if(nt){L?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ft[K].width,ft[K].height,Et,ut,ft[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Bt,ft[K].width,ft[K].height,0,Et,ut,ft[K].data);for(let yt=0;yt<tt.length;yt++){let re=tt[yt].image[K].image;L?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,0,0,re.width,re.height,Et,ut,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,Bt,re.width,re.height,0,Et,ut,re.data)}}else{L?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Et,ut,ft[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Bt,Et,ut,ft[K]);for(let yt=0;yt<tt.length;yt++){let Nt=tt[yt];L?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,0,0,Et,ut,Nt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,Bt,Et,ut,Nt.image[K])}}}f(M)&&p(i.TEXTURE_CUBE_MAP),q.__version=Q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ct(R,M,z,$,Q,q){let At=r.convert(z.format,z.colorSpace),at=r.convert(z.type),bt=S(z.internalFormat,At,at,z.colorSpace),wt=n.get(M),nt=n.get(z);if(nt.__renderTarget=M,!wt.__hasExternalTextures){let ft=Math.max(1,M.width>>q),Lt=Math.max(1,M.height>>q);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,q,bt,ft,Lt,M.depth,0,At,at,null):e.texImage2D(Q,q,bt,ft,Lt,0,At,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),St(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Q,nt.__webglTexture,0,ce(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Q,nt.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(R,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let $=M.depthTexture,Q=$&&$.isDepthTexture?$.type:null,q=x(M.stencilBuffer,Q),At=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=ce(M);St(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,q,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,R)}else{let $=M.textures;for(let Q=0;Q<$.length;Q++){let q=$[Q],At=r.convert(q.format,q.colorSpace),at=r.convert(q.type),bt=S(q.internalFormat,At,at,q.colorSpace),wt=ce(M);z&&St(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,bt,M.width,M.height):St(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,bt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,bt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);let Q=$.__webglTexture,q=ce(M);if(M.depthTexture.format===Wi)St(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(M.depthTexture.format===is)St(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Tt(R){let M=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let $=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=$}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let $=R.texture.mipmaps;$&&$.length>0?vt(M.__webglFramebuffer[0],R):vt(M.__webglFramebuffer,R)}else if(z){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=i.createRenderbuffer(),It(M.__webglDepthbuffer[$],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}else{let $=R.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),It(M.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(R,M,z){let $=n.get(R);M!==void 0&&ct($.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Tt(R)}function P(R){let M=R.texture,z=n.get(R),$=n.get(M);R.addEventListener("dispose",T);let Q=R.textures,q=R.isWebGLCubeRenderTarget===!0,At=Q.length>1;if(At||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=M.version,a.memory.textures++),q){z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[at]=[];for(let bt=0;bt<M.mipmaps.length;bt++)z.__webglFramebuffer[at][bt]=i.createFramebuffer()}else z.__webglFramebuffer[at]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let at=0;at<M.mipmaps.length;at++)z.__webglFramebuffer[at]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(At)for(let at=0,bt=Q.length;at<bt;at++){let wt=n.get(Q[at]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&St(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let at=0;at<Q.length;at++){let bt=Q[at];z.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[at]);let wt=r.convert(bt.format,bt.colorSpace),nt=r.convert(bt.type),ft=S(bt.internalFormat,wt,nt,bt.colorSpace,R.isXRRenderTarget===!0),Lt=ce(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,ft,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,z.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),It(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),rt(i.TEXTURE_CUBE_MAP,M);for(let at=0;at<6;at++)if(M.mipmaps&&M.mipmaps.length>0)for(let bt=0;bt<M.mipmaps.length;bt++)ct(z.__webglFramebuffer[at][bt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,bt);else ct(z.__webglFramebuffer[at],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);f(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let at=0,bt=Q.length;at<bt;at++){let wt=Q[at],nt=n.get(wt),ft=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,nt.__webglTexture),rt(ft,wt),ct(z.__webglFramebuffer,R,wt,i.COLOR_ATTACHMENT0+at,ft,0),f(wt)&&p(ft)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,$.__webglTexture),rt(at,M),M.mipmaps&&M.mipmaps.length>0)for(let bt=0;bt<M.mipmaps.length;bt++)ct(z.__webglFramebuffer[bt],R,M,i.COLOR_ATTACHMENT0,at,bt);else ct(z.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,at,0);f(M)&&p(at),e.unbindTexture()}R.depthBuffer&&Tt(R)}function le(R){let M=R.textures;for(let z=0,$=M.length;z<$;z++){let Q=M[z];if(f(Q)){let q=v(R),At=n.get(Q).__webglTexture;e.bindTexture(q,At),p(q),e.unbindTexture()}}}let Ft=[],Dt=[];function Mt(R){if(R.samples>0){if(St(R)===!1){let M=R.textures,z=R.width,$=R.height,Q=i.COLOR_BUFFER_BIT,q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(R),at=M.length>1;if(at)for(let wt=0;wt<M.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let bt=R.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let wt=0;wt<M.length;wt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let nt=n.get(M[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,z,$,0,0,z,$,Q,i.NEAREST),l===!0&&(Ft.length=0,Dt.length=0,Ft.push(i.COLOR_ATTACHMENT0+wt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ft.push(q),Dt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let wt=0;wt<M.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let nt=n.get(M[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ce(R){return Math.min(s.maxSamples,R.samples)}function St(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function zt(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Ae(R,M){let z=R.colorSpace,$=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==He&&z!==gn&&(Yt.getTransfer(z)===jt?($!==Pe||Q!==Oe)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function _e(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=X,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=B,this.rebindTextures=ve,this.setupRenderTarget=P,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=St}function eg(i,t){function e(n,s=gn){let r,a=Yt.getTransfer(s);if(n===Oe)return i.UNSIGNED_BYTE;if(n===na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$o)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wo)return i.BYTE;if(n===Xo)return i.SHORT;if(n===es)return i.UNSIGNED_SHORT;if(n===ea)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===Yo)return i.ALPHA;if(n===ks)return i.RGB;if(n===Pe)return i.RGBA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===yi)return i.RED;if(n===sa)return i.RED_INTEGER;if(n===Mi)return i.RG;if(n===ra)return i.RG_INTEGER;if(n===aa)return i.RGBA_INTEGER;if(n===Hs||n===Vs||n===Gs||n===Ws)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oa||n===la||n===ca||n===ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ua||n===da||n===fa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ua||n===da)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pa||n===ma||n===ga||n===xa||n===_a||n===va||n===ya||n===Ma||n===Sa||n===ba||n===wa||n===Ea||n===Ta||n===Aa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_a)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ya)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ma)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ba)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ea)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ta)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Aa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===Ca||n===Ia)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ra)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pa||n===La||n===Da||n===Ua)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ig=`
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

}`,fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ps(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:ng,fragmentShader:ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pl=class extends Fn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,_=typeof XRWebGLBinding<"u",f=new fl,p={},v=e.getContextAttributes(),S=null,x=null,A=[],E=[],T=new Vt,C=null,y=new Ne;y.viewport=new Qt;let b=new Ne;b.viewport=new Qt;let I=[y,b],N=new Hr,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=A[Y];return J===void 0&&(J=new Zi,A[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=A[Y];return J===void 0&&(J=new Zi,A[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=A[Y];return J===void 0&&(J=new Zi,A[Y]=J),J.getHandSpace()};function X(Y){let J=E.indexOf(Y.inputSource);if(J===-1)return;let ct=A[J];ct!==void 0&&(ct.update(Y.inputSource,Y.frame,c||a),ct.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let Y=0;Y<A.length;Y++){let J=E[Y];J!==null&&(E[Y]=null,A[Y].disconnect(J))}O=null,H=null,f.reset();for(let Y in p)delete p[Y];t.setRenderTarget(S),m=null,d=null,u=null,s=null,x=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,It=null,vt=null;v.depth&&(vt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=v.stencil?is:Wi,It=v.stencil?ns:ti);let Tt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new rn(d.textureWidth,d.textureHeight,{format:Pe,type:Oe,depthTexture:new Is(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ct={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new rn(m.framebufferWidth,m.framebufferHeight,{format:Pe,type:Oe,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function j(Y){for(let J=0;J<Y.removed.length;J++){let ct=Y.removed[J],It=E.indexOf(ct);It>=0&&(E[It]=null,A[It].disconnect(ct))}for(let J=0;J<Y.added.length;J++){let ct=Y.added[J],It=E.indexOf(ct);if(It===-1){for(let Tt=0;Tt<A.length;Tt++)if(Tt>=E.length){E.push(ct),It=Tt;break}else if(E[Tt]===null){E[Tt]=ct,It=Tt;break}if(It===-1)break}let vt=A[It];vt&&vt.connect(ct)}}let B=new k,st=new k;function lt(Y,J,ct){B.setFromMatrixPosition(J.matrixWorld),st.setFromMatrixPosition(ct.matrixWorld);let It=B.distanceTo(st),vt=J.projectionMatrix.elements,Tt=ct.projectionMatrix.elements,ve=vt[14]/(vt[10]-1),P=vt[14]/(vt[10]+1),le=(vt[9]+1)/vt[5],Ft=(vt[9]-1)/vt[5],Dt=(vt[8]-1)/vt[0],Mt=(Tt[8]+1)/Tt[0],ce=ve*Dt,St=ve*Mt,zt=It/(-Dt+Mt),Ae=zt*-Dt;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ae),Y.translateZ(zt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),vt[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let _e=ve+zt,R=P+zt,M=ce-Ae,z=St+(It-Ae),$=le*P/R*_e,Q=Ft*P/R*_e;Y.projectionMatrix.makePerspective(M,z,$,Q,_e,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function xt(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,ct=Y.far;f.texture!==null&&(f.depthNear>0&&(J=f.depthNear),f.depthFar>0&&(ct=f.depthFar)),N.near=b.near=y.near=J,N.far=b.far=y.far=ct,(O!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,H=N.far),N.layers.mask=Y.layers.mask|6,y.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;let It=Y.parent,vt=N.cameras;xt(N,It);for(let Tt=0;Tt<vt.length;Tt++)xt(vt[Tt],It);vt.length===2?lt(N,y,b):N.projectionMatrix.copy(y.projectionMatrix),rt(Y,N,It)};function rt(Y,J,ct){ct===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(ct.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=br*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function(Y){return p[Y]};let Gt=null;function ee(Y,J){if(h=J.getViewerPose(c||a),g=J,h!==null){let ct=h.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let It=!1;ct.length!==N.cameras.length&&(N.cameras.length=0,It=!0);for(let P=0;P<ct.length;P++){let le=ct[P],Ft=null;if(m!==null)Ft=m.getViewport(le);else{let Mt=u.getViewSubImage(d,le);Ft=Mt.viewport,P===0&&(t.setRenderTargetTextures(x,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(x))}let Dt=I[P];Dt===void 0&&(Dt=new Ne,Dt.layers.enable(P),Dt.viewport=new Qt,I[P]=Dt),Dt.matrix.fromArray(le.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(le.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),P===0&&(N.matrix.copy(Dt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),It===!0&&N.cameras.push(Dt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let P=u.getDepthInformation(ct[0]);P&&P.isValid&&P.texture&&f.init(P,s.renderState)}if(vt&&vt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<ct.length;P++){let le=ct[P].camera;if(le){let Ft=p[le];Ft||(Ft=new Ps,p[le]=Ft);let Dt=u.getCameraImage(le);Ft.sourceTexture=Dt}}}}for(let ct=0;ct<A.length;ct++){let It=E[ct],vt=A[ct];It!==null&&vt!==void 0&&vt.update(It,J,c||a)}Gt&&Gt(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let qt=new fh;qt.setAnimationLoop(ee),this.setAnimationLoop=function(Y){Gt=Y},this.dispose=function(){}}},wi=new Sn,sg=new fe;function rg(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Ko(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,v,S,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(f,p):p.isMeshToonMaterial?(r(f,p),u(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,x)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),_(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,v,S):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Ge&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Ge&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let v=t.get(p),S=v.envMap,x=v.envMapRotation;S&&(f.envMap.value=S,wi.copy(x),wi.x*=-1,wi.y*=-1,wi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),f.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(wi)),f.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,v,S){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*v,f.scale.value=S*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,v){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function _(f,p){let v=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ag(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){let x=S.program;n.uniformBlockBinding(v,x)}function c(v,S){let x=s[v.id];x===void 0&&(g(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",f));let A=S.program;n.updateUBOMapping(v,A);let E=t.render.frame;r[v.id]!==E&&(d(v),r[v.id]=E)}function h(v){let S=u();v.__bindingPointIndex=S;let x=i.createBuffer(),A=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let S=s[v.id],x=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,T=x.length;E<T;E++){let C=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,b=C.length;y<b;y++){let I=C[y];if(m(I,E,y,A)===!0){let N=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],H=0;for(let X=0;X<O.length;X++){let G=O[X],j=_(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,N+H,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,H),H+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(v,S,x,A){let E=v.value,T=S+"_"+x;if(A[T]===void 0)return typeof E=="number"||typeof E=="boolean"?A[T]=E:A[T]=E.clone(),!0;{let C=A[T];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return A[T]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(v){let S=v.uniforms,x=0,A=16;for(let T=0,C=S.length;T<C;T++){let y=Array.isArray(S[T])?S[T]:[S[T]];for(let b=0,I=y.length;b<I;b++){let N=y[b],O=Array.isArray(N.value)?N.value:[N.value];for(let H=0,X=O.length;H<X;H++){let G=O[H],j=_(G),B=x%A,st=B%j.boundary,lt=B+st;x+=st,lt!==0&&A-lt<j.storage&&(x+=A-lt),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=j.storage}}}let E=x%A;return E>0&&(x+=A-E),v.__size=x,v.__cache={},this}function _(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function f(v){let S=v.target;S.removeEventListener("dispose",f);let x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var za=class{constructor(t={}){let{canvas:e=Nc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),_=new Int32Array(4),f=null,p=null,v=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=Qe;let E=0,T=0,C=null,y=-1,b=null,I=new Qt,N=new Qt,O=null,H=new kt(0),X=0,G=e.width,j=e.height,B=1,st=null,lt=null,xt=new Qt(0,0,G,j),rt=new Qt(0,0,G,j),Gt=!1,ee=new pi,qt=!1,Y=!1,J=new fe,ct=new k,It=new Qt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function ve(){return C===null?B:1}let P=n;function le(w,U){return e.getContext(w,U)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),P===null){let U="webgl2";if(P=le(U,w),P===null)throw le(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ft,Dt,Mt,ce,St,zt,Ae,_e,R,M,z,$,Q,q,At,at,bt,wt,nt,ft,Lt,Et,ut,Bt;function L(){Ft=new wp(P),Ft.init(),Et=new eg(P,Ft),Dt=new xp(P,Ft,t,Et),Mt=new Qm(P,Ft),Dt.reversedDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),ce=new Ap(P),St=new km,zt=new tg(P,Ft,Mt,St,Dt,Et,ce),Ae=new vp(x),_e=new bp(x),R=new Lu(P),ut=new mp(P,R),M=new Ep(P,R,ce,ut),z=new Cp(P,M,R,ce),nt=new Rp(P,Dt,zt),at=new _p(St),$=new zm(x,Ae,_e,Ft,Dt,ut,at),Q=new rg(x,St),q=new Vm,At=new Ym(Ft),wt=new pp(x,Ae,_e,Mt,z,m,l),bt=new Km(x,z,Dt),Bt=new ag(P,ce,Dt,Mt),ft=new gp(P,Ft,ce),Lt=new Tp(P,Ft,ce),ce.programs=$.programs,x.capabilities=Dt,x.extensions=Ft,x.properties=St,x.renderLists=q,x.shadowMap=bt,x.state=Mt,x.info=ce}L();let it=new pl(x,P);this.xr=it,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let w=Ft.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ft.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(w){w!==void 0&&(B=w,this.setSize(G,j,!1))},this.getSize=function(w){return w.set(G,j)},this.setSize=function(w,U,V=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,j=U,e.width=Math.floor(w*B),e.height=Math.floor(U*B),V===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(G*B,j*B).floor()},this.setDrawingBufferSize=function(w,U,V){G=w,j=U,B=V,e.width=Math.floor(w*V),e.height=Math.floor(U*V),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(xt)},this.setViewport=function(w,U,V,W){w.isVector4?xt.set(w.x,w.y,w.z,w.w):xt.set(w,U,V,W),Mt.viewport(I.copy(xt).multiplyScalar(B).round())},this.getScissor=function(w){return w.copy(rt)},this.setScissor=function(w,U,V,W){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,U,V,W),Mt.scissor(N.copy(rt).multiplyScalar(B).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(w){Mt.setScissorTest(Gt=w)},this.setOpaqueSort=function(w){st=w},this.setTransparentSort=function(w){lt=w},this.getClearColor=function(w){return w.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,V=!0){let W=0;if(w){let F=!1;if(C!==null){let et=C.texture.format;F=et===aa||et===ra||et===sa}if(F){let et=C.texture.type,dt=et===Oe||et===ti||et===es||et===ns||et===na||et===ia,_t=wt.getClearColor(),mt=wt.getClearAlpha(),Pt=_t.r,Ut=_t.g,Rt=_t.b;dt?(g[0]=Pt,g[1]=Ut,g[2]=Rt,g[3]=mt,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Pt,_[1]=Ut,_[2]=Rt,_[3]=mt,P.clearBufferiv(P.COLOR,0,_))}else W|=P.COLOR_BUFFER_BIT}U&&(W|=P.DEPTH_BUFFER_BIT),V&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),wt.dispose(),q.dispose(),At.dispose(),St.dispose(),Ae.dispose(),_e.dispose(),z.dispose(),ut.dispose(),Bt.dispose(),$.dispose(),it.dispose(),it.removeEventListener("sessionstart",_n),it.removeEventListener("sessionend",wl),si.stop()};function ot(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let w=ce.autoReset,U=bt.enabled,V=bt.autoUpdate,W=bt.needsUpdate,F=bt.type;L(),ce.autoReset=w,bt.enabled=U,bt.autoUpdate=V,bt.needsUpdate=W,bt.type=F}function tt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function K(w){let U=w.target;U.removeEventListener("dispose",K),yt(U)}function yt(w){Nt(w),St.remove(w)}function Nt(w){let U=St.get(w).programs;U!==void 0&&(U.forEach(function(V){$.releaseProgram(V)}),w.isShaderMaterial&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,V,W,F,et){U===null&&(U=vt);let dt=F.isMesh&&F.matrixWorld.determinant()<0,_t=Ah(w,U,V,W,F);Mt.setMaterial(W,dt);let mt=V.index,Pt=1;if(W.wireframe===!0){if(mt=M.getWireframeAttribute(V),mt===void 0)return;Pt=2}let Ut=V.drawRange,Rt=V.attributes.position,Wt=Ut.start*Pt,ne=(Ut.start+Ut.count)*Pt;et!==null&&(Wt=Math.max(Wt,et.start*Pt),ne=Math.min(ne,(et.start+et.count)*Pt)),mt!==null?(Wt=Math.max(Wt,0),ne=Math.min(ne,mt.count)):Rt!=null&&(Wt=Math.max(Wt,0),ne=Math.min(ne,Rt.count));let ge=ne-Wt;if(ge<0||ge===1/0)return;ut.setup(F,W,_t,V,mt);let ae,ie=ft;if(mt!==null&&(ae=R.get(mt),ie=Lt,ie.setIndex(ae)),F.isMesh)W.wireframe===!0?(Mt.setLineWidth(W.wireframeLinewidth*ve()),ie.setMode(P.LINES)):ie.setMode(P.TRIANGLES);else if(F.isLine){let Ct=W.linewidth;Ct===void 0&&(Ct=1),Mt.setLineWidth(Ct*ve()),F.isLineSegments?ie.setMode(P.LINES):F.isLineLoop?ie.setMode(P.LINE_LOOP):ie.setMode(P.LINE_STRIP)}else F.isPoints?ie.setMode(P.POINTS):F.isSprite&&ie.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)qi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))ie.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ct=F._multiDrawStarts,he=F._multiDrawCounts,Zt=F._multiDrawCount,Ze=mt?R.get(mt).bytesPerElement:1,Ai=St.get(W).currentProgram.getUniforms();for(let Je=0;Je<Zt;Je++)Ai.setValue(P,"_gl_DrawID",Je),ie.render(Ct[Je]/Ze,he[Je])}else if(F.isInstancedMesh)ie.renderInstances(Wt,ge,F.count);else if(V.isInstancedBufferGeometry){let Ct=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,he=Math.min(V.instanceCount,Ct);ie.renderInstances(Wt,ge,he)}else ie.render(Wt,ge)};function re(w,U,V){w.transparent===!0&&w.side===Ie&&w.forceSinglePass===!1?(w.side=Ge,w.needsUpdate=!0,Ks(w,U,V),w.side=Nn,w.needsUpdate=!0,Ks(w,U,V),w.side=Ie):Ks(w,U,V)}this.compile=function(w,U,V=null){V===null&&(V=w),p=At.get(V),p.init(U),S.push(p),V.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==V&&w.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let W=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let et=F.material;if(et)if(Array.isArray(et))for(let dt=0;dt<et.length;dt++){let _t=et[dt];re(_t,V,F),W.add(_t)}else re(et,V,F),W.add(et)}),p=S.pop(),W},this.compileAsync=function(w,U,V=null){let W=this.compile(w,U,V);return new Promise(F=>{function et(){if(W.forEach(function(dt){St.get(dt).currentProgram.isReady()&&W.delete(dt)}),W.size===0){F(w);return}setTimeout(et,10)}Ft.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Jt=null;function Tn(w){Jt&&Jt(w)}function _n(){si.stop()}function wl(){si.start()}let si=new fh;si.setAnimationLoop(Tn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(w){Jt=w,it.setAnimationLoop(w),w===null?si.stop():si.start()},it.addEventListener("sessionstart",_n),it.addEventListener("sessionend",wl),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(U),U=it.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,U,C),p=At.get(w,S.length),p.init(U),S.push(p),J.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ee.setFromProjectionMatrix(J,mn,U.reversedDepth),Y=this.localClippingEnabled,qt=at.init(this.clippingPlanes,Y),f=q.get(w,v.length),f.init(),v.push(f),it.enabled===!0&&it.isPresenting===!0){let et=x.xr.getDepthSensingMesh();et!==null&&no(et,U,-1/0,x.sortObjects)}no(w,U,0,x.sortObjects),f.finish(),x.sortObjects===!0&&f.sort(st,lt),Tt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Tt&&wt.addToRenderList(f,w),this.info.render.frame++,qt===!0&&at.beginShadows();let V=p.state.shadowsArray;bt.render(V,w,U),qt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=f.opaque,F=f.transmissive;if(p.setupLights(),U.isArrayCamera){let et=U.cameras;if(F.length>0)for(let dt=0,_t=et.length;dt<_t;dt++){let mt=et[dt];Tl(W,F,w,mt)}Tt&&wt.render(w);for(let dt=0,_t=et.length;dt<_t;dt++){let mt=et[dt];El(f,w,mt,mt.viewport)}}else F.length>0&&Tl(W,F,w,U),Tt&&wt.render(w),El(f,w,U);C!==null&&T===0&&(zt.updateMultisampleRenderTarget(C),zt.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(x,w,U),ut.resetDefaultState(),y=-1,b=null,S.pop(),S.length>0?(p=S[S.length-1],qt===!0&&at.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?f=v[v.length-1]:f=null};function no(w,U,V,W){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ee.intersectsSprite(w)){W&&It.setFromMatrixPosition(w.matrixWorld).applyMatrix4(J);let dt=z.update(w),_t=w.material;_t.visible&&f.push(w,dt,_t,V,It.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ee.intersectsObject(w))){let dt=z.update(w),_t=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),It.copy(w.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),It.copy(dt.boundingSphere.center)),It.applyMatrix4(w.matrixWorld).applyMatrix4(J)),Array.isArray(_t)){let mt=dt.groups;for(let Pt=0,Ut=mt.length;Pt<Ut;Pt++){let Rt=mt[Pt],Wt=_t[Rt.materialIndex];Wt&&Wt.visible&&f.push(w,dt,Wt,V,It.z,Rt)}}else _t.visible&&f.push(w,dt,_t,V,It.z,null)}}let et=w.children;for(let dt=0,_t=et.length;dt<_t;dt++)no(et[dt],U,V,W)}function El(w,U,V,W){let F=w.opaque,et=w.transmissive,dt=w.transparent;p.setupLightsView(V),qt===!0&&at.setGlobalState(x.clippingPlanes,V),W&&Mt.viewport(I.copy(W)),F.length>0&&Js(F,U,V),et.length>0&&Js(et,U,V),dt.length>0&&Js(dt,U,V),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Tl(w,U,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new rn(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?hn:Oe,minFilter:Fe,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let et=p.state.transmissionRenderTarget[W.id],dt=W.viewport||I;et.setSize(dt.z*x.transmissionResolutionScale,dt.w*x.transmissionResolutionScale);let _t=x.getRenderTarget(),mt=x.getActiveCubeFace(),Pt=x.getActiveMipmapLevel();x.setRenderTarget(et),x.getClearColor(H),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),Tt&&wt.render(V);let Ut=x.toneMapping;x.toneMapping=zn;let Rt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),qt===!0&&at.setGlobalState(x.clippingPlanes,W),Js(w,V,W),zt.updateMultisampleRenderTarget(et),zt.updateRenderTargetMipmap(et),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let ne=0,ge=U.length;ne<ge;ne++){let ae=U[ne],ie=ae.object,Ct=ae.geometry,he=ae.material,Zt=ae.group;if(he.side===Ie&&ie.layers.test(W.layers)){let Ze=he.side;he.side=Ge,he.needsUpdate=!0,Al(ie,V,W,Ct,he,Zt),he.side=Ze,he.needsUpdate=!0,Wt=!0}}Wt===!0&&(zt.updateMultisampleRenderTarget(et),zt.updateRenderTargetMipmap(et))}x.setRenderTarget(_t,mt,Pt),x.setClearColor(H,X),Rt!==void 0&&(W.viewport=Rt),x.toneMapping=Ut}function Js(w,U,V){let W=U.isScene===!0?U.overrideMaterial:null;for(let F=0,et=w.length;F<et;F++){let dt=w[F],_t=dt.object,mt=dt.geometry,Pt=dt.group,Ut=dt.material;Ut.allowOverride===!0&&W!==null&&(Ut=W),_t.layers.test(V.layers)&&Al(_t,U,V,mt,Ut,Pt)}}function Al(w,U,V,W,F,et){w.onBeforeRender(x,U,V,W,F,et),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(x,U,V,W,w,et),F.transparent===!0&&F.side===Ie&&F.forceSinglePass===!1?(F.side=Ge,F.needsUpdate=!0,x.renderBufferDirect(V,U,W,F,w,et),F.side=Nn,F.needsUpdate=!0,x.renderBufferDirect(V,U,W,F,w,et),F.side=Ie):x.renderBufferDirect(V,U,W,F,w,et),w.onAfterRender(x,U,V,W,F,et)}function Ks(w,U,V){U.isScene!==!0&&(U=vt);let W=St.get(w),F=p.state.lights,et=p.state.shadowsArray,dt=F.state.version,_t=$.getParameters(w,F.state,et,U,V),mt=$.getProgramCacheKey(_t),Pt=W.programs;W.environment=w.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(w.isMeshStandardMaterial?_e:Ae).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Pt===void 0&&(w.addEventListener("dispose",K),Pt=new Map,W.programs=Pt);let Ut=Pt.get(mt);if(Ut!==void 0){if(W.currentProgram===Ut&&W.lightsStateVersion===dt)return Cl(w,_t),Ut}else _t.uniforms=$.getUniforms(w),w.onBeforeCompile(_t,x),Ut=$.acquireProgram(_t,mt),Pt.set(mt,Ut),W.uniforms=_t.uniforms;let Rt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Rt.clippingPlanes=at.uniform),Cl(w,_t),W.needsLights=Ch(w),W.lightsStateVersion=dt,W.needsLights&&(Rt.ambientLightColor.value=F.state.ambient,Rt.lightProbe.value=F.state.probe,Rt.directionalLights.value=F.state.directional,Rt.directionalLightShadows.value=F.state.directionalShadow,Rt.spotLights.value=F.state.spot,Rt.spotLightShadows.value=F.state.spotShadow,Rt.rectAreaLights.value=F.state.rectArea,Rt.ltc_1.value=F.state.rectAreaLTC1,Rt.ltc_2.value=F.state.rectAreaLTC2,Rt.pointLights.value=F.state.point,Rt.pointLightShadows.value=F.state.pointShadow,Rt.hemisphereLights.value=F.state.hemi,Rt.directionalShadowMap.value=F.state.directionalShadowMap,Rt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Rt.spotShadowMap.value=F.state.spotShadowMap,Rt.spotLightMatrix.value=F.state.spotLightMatrix,Rt.spotLightMap.value=F.state.spotLightMap,Rt.pointShadowMap.value=F.state.pointShadowMap,Rt.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Ut,W.uniformsList=null,Ut}function Rl(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=as.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Cl(w,U){let V=St.get(w);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Ah(w,U,V,W,F){U.isScene!==!0&&(U=vt),zt.resetTextureUnits();let et=U.fog,dt=W.isMeshStandardMaterial?U.environment:null,_t=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:He,mt=(W.isMeshStandardMaterial?_e:Ae).get(W.envMap||dt),Pt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ut=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!V.morphAttributes.position,Wt=!!V.morphAttributes.normal,ne=!!V.morphAttributes.color,ge=zn;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ge=x.toneMapping);let ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ie=ae!==void 0?ae.length:0,Ct=St.get(W),he=p.state.lights;if(qt===!0&&(Y===!0||w!==b)){let ke=w===b&&W.id===y;at.setState(W,w,ke)}let Zt=!1;W.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==he.state.version||Ct.outputColorSpace!==_t||F.isBatchedMesh&&Ct.batching===!1||!F.isBatchedMesh&&Ct.batching===!0||F.isBatchedMesh&&Ct.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ct.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ct.instancing===!1||!F.isInstancedMesh&&Ct.instancing===!0||F.isSkinnedMesh&&Ct.skinning===!1||!F.isSkinnedMesh&&Ct.skinning===!0||F.isInstancedMesh&&Ct.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ct.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ct.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ct.instancingMorph===!1&&F.morphTexture!==null||Ct.envMap!==mt||W.fog===!0&&Ct.fog!==et||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==at.numPlanes||Ct.numIntersection!==at.numIntersection)||Ct.vertexAlphas!==Pt||Ct.vertexTangents!==Ut||Ct.morphTargets!==Rt||Ct.morphNormals!==Wt||Ct.morphColors!==ne||Ct.toneMapping!==ge||Ct.morphTargetsCount!==ie)&&(Zt=!0):(Zt=!0,Ct.__version=W.version);let Ze=Ct.currentProgram;Zt===!0&&(Ze=Ks(W,U,F));let Ai=!1,Je=!1,ds=!1,ue=Ze.getUniforms(),en=Ct.uniforms;if(Mt.useProgram(Ze.program)&&(Ai=!0,Je=!0,ds=!0),W.id!==y&&(y=W.id,Je=!0),Ai||b!==w){Mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ue.setValue(P,"projectionMatrix",w.projectionMatrix),ue.setValue(P,"viewMatrix",w.matrixWorldInverse);let Xe=ue.map.cameraPosition;Xe!==void 0&&Xe.setValue(P,ct.setFromMatrixPosition(w.matrixWorld)),Dt.logarithmicDepthBuffer&&ue.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ue.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Je=!0,ds=!0)}if(F.isSkinnedMesh){ue.setOptional(P,F,"bindMatrix"),ue.setOptional(P,F,"bindMatrixInverse");let ke=F.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),ue.setValue(P,"boneTexture",ke.boneTexture,zt))}F.isBatchedMesh&&(ue.setOptional(P,F,"batchingTexture"),ue.setValue(P,"batchingTexture",F._matricesTexture,zt),ue.setOptional(P,F,"batchingIdTexture"),ue.setValue(P,"batchingIdTexture",F._indirectTexture,zt),ue.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&ue.setValue(P,"batchingColorTexture",F._colorsTexture,zt));let nn=V.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&nt.update(F,V,Ze),(Je||Ct.receiveShadow!==F.receiveShadow)&&(Ct.receiveShadow=F.receiveShadow,ue.setValue(P,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(en.envMap.value=mt,en.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(en.envMapIntensity.value=U.environmentIntensity),Je&&(ue.setValue(P,"toneMappingExposure",x.toneMappingExposure),Ct.needsLights&&Rh(en,ds),et&&W.fog===!0&&Q.refreshFogUniforms(en,et),Q.refreshMaterialUniforms(en,W,B,j,p.state.transmissionRenderTarget[w.id]),as.upload(P,Rl(Ct),en,zt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(as.upload(P,Rl(Ct),en,zt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ue.setValue(P,"center",F.center),ue.setValue(P,"modelViewMatrix",F.modelViewMatrix),ue.setValue(P,"normalMatrix",F.normalMatrix),ue.setValue(P,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let ke=W.uniformsGroups;for(let Xe=0,io=ke.length;Xe<io;Xe++){let ri=ke[Xe];Bt.update(ri,Ze),Bt.bind(ri,Ze)}}return Ze}function Rh(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Ch(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,U,V){let W=St.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),St.get(w.texture).__webglTexture=U,St.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let V=St.get(w);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};let Ih=P.createFramebuffer();this.setRenderTarget=function(w,U=0,V=0){C=w,E=U,T=V;let W=!0,F=null,et=!1,dt=!1;if(w){let mt=St.get(w);if(mt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(mt.__webglFramebuffer===void 0)zt.setupRenderTarget(w);else if(mt.__hasExternalTextures)zt.rebindTextures(w,St.get(w.texture).__webglTexture,St.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Rt=w.depthTexture;if(mt.__boundDepthTexture!==Rt){if(Rt!==null&&St.has(Rt)&&(w.width!==Rt.image.width||w.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(w)}}let Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(dt=!0);let Ut=St.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ut[U])?F=Ut[U][V]:F=Ut[U],et=!0):w.samples>0&&zt.useMultisampledRTT(w)===!1?F=St.get(w).__webglMultisampledFramebuffer:Array.isArray(Ut)?F=Ut[V]:F=Ut,I.copy(w.viewport),N.copy(w.scissor),O=w.scissorTest}else I.copy(xt).multiplyScalar(B).floor(),N.copy(rt).multiplyScalar(B).floor(),O=Gt;if(V!==0&&(F=Ih),Mt.bindFramebuffer(P.FRAMEBUFFER,F)&&W&&Mt.drawBuffers(w,F),Mt.viewport(I),Mt.scissor(N),Mt.setScissorTest(O),et){let mt=St.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,V)}else if(dt){let mt=U;for(let Pt=0;Pt<w.textures.length;Pt++){let Ut=St.get(w.textures[Pt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Pt,Ut.__webglTexture,V,mt)}}else if(w!==null&&V!==0){let mt=St.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mt.__webglTexture,V)}y=-1},this.readRenderTargetPixels=function(w,U,V,W,F,et,dt,_t=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(mt=mt[dt]),mt){Mt.bindFramebuffer(P.FRAMEBUFFER,mt);try{let Pt=w.textures[_t],Ut=Pt.format,Rt=Pt.type;if(!Dt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-W&&V>=0&&V<=w.height-F&&(w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_t),P.readPixels(U,V,W,F,Et.convert(Ut),Et.convert(Rt),et))}finally{let Pt=C!==null?St.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(w,U,V,W,F,et,dt,_t=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(mt=mt[dt]),mt)if(U>=0&&U<=w.width-W&&V>=0&&V<=w.height-F){Mt.bindFramebuffer(P.FRAMEBUFFER,mt);let Pt=w.textures[_t],Ut=Pt.format,Rt=Pt.type;if(!Dt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Wt),P.bufferData(P.PIXEL_PACK_BUFFER,et.byteLength,P.STREAM_READ),w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_t),P.readPixels(U,V,W,F,Et.convert(Ut),Et.convert(Rt),0);let ne=C!==null?St.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,ne);let ge=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Fc(P,ge,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Wt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,et),P.deleteBuffer(Wt),P.deleteSync(ge),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,V=0){let W=Math.pow(2,-V),F=Math.floor(w.image.width*W),et=Math.floor(w.image.height*W),dt=U!==null?U.x:0,_t=U!==null?U.y:0;zt.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,dt,_t,F,et),Mt.unbindTexture()};let Ph=P.createFramebuffer(),Lh=P.createFramebuffer();this.copyTextureToTexture=function(w,U,V=null,W=null,F=0,et=null){et===null&&(F!==0?(qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=F,F=0):et=0);let dt,_t,mt,Pt,Ut,Rt,Wt,ne,ge,ae=w.isCompressedTexture?w.mipmaps[et]:w.image;if(V!==null)dt=V.max.x-V.min.x,_t=V.max.y-V.min.y,mt=V.isBox3?V.max.z-V.min.z:1,Pt=V.min.x,Ut=V.min.y,Rt=V.isBox3?V.min.z:0;else{let nn=Math.pow(2,-F);dt=Math.floor(ae.width*nn),_t=Math.floor(ae.height*nn),w.isDataArrayTexture?mt=ae.depth:w.isData3DTexture?mt=Math.floor(ae.depth*nn):mt=1,Pt=0,Ut=0,Rt=0}W!==null?(Wt=W.x,ne=W.y,ge=W.z):(Wt=0,ne=0,ge=0);let ie=Et.convert(U.format),Ct=Et.convert(U.type),he;U.isData3DTexture?(zt.setTexture3D(U,0),he=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(zt.setTexture2DArray(U,0),he=P.TEXTURE_2D_ARRAY):(zt.setTexture2D(U,0),he=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let Zt=P.getParameter(P.UNPACK_ROW_LENGTH),Ze=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ai=P.getParameter(P.UNPACK_SKIP_PIXELS),Je=P.getParameter(P.UNPACK_SKIP_ROWS),ds=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ae.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ae.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Pt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ut),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Rt);let ue=w.isDataArrayTexture||w.isData3DTexture,en=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let nn=St.get(w),ke=St.get(U),Xe=St.get(nn.__renderTarget),io=St.get(ke.__renderTarget);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,Xe.__webglFramebuffer),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,io.__webglFramebuffer);for(let ri=0;ri<mt;ri++)ue&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.get(w).__webglTexture,F,Rt+ri),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.get(U).__webglTexture,et,ge+ri)),P.blitFramebuffer(Pt,Ut,dt,_t,Wt,ne,dt,_t,P.DEPTH_BUFFER_BIT,P.NEAREST);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||St.has(w)){let nn=St.get(w),ke=St.get(U);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,Ph),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Lh);for(let Xe=0;Xe<mt;Xe++)ue?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,nn.__webglTexture,F,Rt+Xe):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,nn.__webglTexture,F),en?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ke.__webglTexture,et,ge+Xe):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ke.__webglTexture,et),F!==0?P.blitFramebuffer(Pt,Ut,dt,_t,Wt,ne,dt,_t,P.COLOR_BUFFER_BIT,P.NEAREST):en?P.copyTexSubImage3D(he,et,Wt,ne,ge+Xe,Pt,Ut,dt,_t):P.copyTexSubImage2D(he,et,Wt,ne,Pt,Ut,dt,_t);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else en?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(he,et,Wt,ne,ge,dt,_t,mt,ie,Ct,ae.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(he,et,Wt,ne,ge,dt,_t,mt,ie,ae.data):P.texSubImage3D(he,et,Wt,ne,ge,dt,_t,mt,ie,Ct,ae):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,et,Wt,ne,dt,_t,ie,Ct,ae.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,et,Wt,ne,ae.width,ae.height,ie,ae.data):P.texSubImage2D(P.TEXTURE_2D,et,Wt,ne,dt,_t,ie,Ct,ae);P.pixelStorei(P.UNPACK_ROW_LENGTH,Zt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ze),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ai),P.pixelStorei(P.UNPACK_SKIP_ROWS,Je),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ds),et===0&&U.generateMipmaps&&P.generateMipmap(he),Mt.unbindTexture()},this.initRenderTarget=function(w){St.get(w).__webglFramebuffer===void 0&&zt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?zt.setTextureCube(w,0):w.isData3DTexture?zt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?zt.setTexture2DArray(w,0):zt.setTexture2D(w,0),Mt.unbindTexture()},this.resetState=function(){E=0,T=0,C=null,Mt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var _h=new Uint16Array(131072),vh=new Float32Array(1),og=new Uint32Array(vh.buffer);function lg(i){vh[0]=i;let t=og[0],e=t>>16&32768,n=(t>>23&255)-112,s=t>>13&1023;return n<=0?e:n>=31?e|31743:e|n<<10|s}for(let i=0;i<65536;i++)_h[i]=lg(i/8-4e3);var cs=new Map;async function cg(i,t){let e=cs.get(i);e||(e=fetch(i).then(h=>{if(!h.ok)throw new Error(h.status+" "+i);return h.arrayBuffer()}),e.catch(()=>cs.delete(i)),cs.set(i,e),cs.size>5&&cs.delete(cs.keys().next().value));let n=await e,s=new DataView(n),r=12;for(;r<n.byteLength&&s.getUint32(r)!==1096043603;)r+=8+s.getUint32(r+4,!0)+(s.getUint32(r+4,!0)&1);let a=s.getUint32(r+8,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(n,r+12,a)))[t],l=r+12+a,c=(h,u)=>new Blob([new Uint8Array(n,l+h,u)],{type:"image/webp"});return[c(o[0],o[1]),c(o[2],o[3])]}async function gl({url:i,key:t,colorSize:e,cell:n}){let s={colorSpaceConversion:"none",premultiplyAlpha:"none"},[r,a]=await cg(i,t),[o,l]=await Promise.all([createImageBitmap(r,e<1024?{...s,resizeWidth:e,resizeHeight:e,resizeQuality:"high"}:s),createImageBitmap(a,s)]),c=l.width,u=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(c,c):Object.assign(document.createElement("canvas"),{width:c,height:c})).getContext("2d",{willReadFrequently:!0});u.drawImage(l,0,0);let d=u.getImageData(0,0,c,c).data;l.close();let m=c*c,g=new Uint16Array(m),_=new Uint16Array(m),f=new Uint8Array(m*4),p=new Float32Array(m),v=new Uint8Array(m*2);for(let T=0,C=0;T<m;T++,C+=4){let y=d[C]*256+d[C+1],b=d[C+2],I=b>>5;_[T]=y,g[T]=_h[y],p[T]=y/8-4e3,f[C]=I===1?255:0,f[C+1]=I===3?255:0,f[C+2]=I===4?255:0,f[C+3]=(b&31)*255/31|0}let S=new Float32Array(m),x=new Float32Array(m);for(let T=0;T<c;T++)for(let C=0;C<c;C++){let y=T*c+C,b=C?y-1:y,I=C<c-1?y+1:y;S[y]=(p[b]+2*p[y]+p[I])*.25}for(let T=0;T<c;T++)for(let C=0;C<c;C++){let y=T*c+C,b=T?y-c:y,I=T<c-1?y+c:y;x[y]=(S[b]+2*S[y]+S[I])*.25}let A=T=>{let C=T<0?-1:1;return Math.round((C*Math.sqrt(Math.min(1,Math.abs(T)))*.5+.5)*255)};for(let T=0;T<c;T++)for(let C=0;C<c;C++){let y=T*c+C,b=C?y-1:y,I=C<c-1?y+1:y,N=T?y-c:y,O=T<c-1?y+c:y,H=(x[I]-x[b])/(n*(I-b||1)),X=(x[O]-x[N])/(n*((O-N)/c||1)),G=1/Math.sqrt(1+H*H+X*X);v[y*2]=A(-H*G),v[y*2+1]=A(-X*G)}let E=[];for(let T=0;T<4;T++){let C=1e9,y=-1e9,b=1+(T&1)*256,I=1+(T>>1)*256;for(let N=0;N<=256;N+=2)for(let O=0;O<=256;O+=2){let H=p[(I+N)*c+b+O];H<C&&(C=H),H>y&&(y=H)}E.push(C,y)}return{color:o,H:g,raw:_,M:f,G:v,N:c,mm:E}}typeof window>"u"&&(self.onmessage=async i=>{let{id:t,...e}=i.data;try{let n=await gl(e);self.postMessage({id:t,r:n},[n.color,n.H.buffer,n.raw.buffer,n.M.buffer,n.G.buffer])}catch(n){self.postMessage({id:t,err:String(n)})}});var ei=-768,ni=-832,kn=1536,Hn={high:{grid:128,color:1024,cache:80,err:1.45,pr:2,win:2048,hwin:1024,shadow:40,lines:1},mid:{grid:64,color:1024,cache:44,err:1.7,pr:1.25,win:1024,hwin:768,shadow:24,lines:1},low:{grid:32,color:512,cache:30,err:2.4,pr:1,win:1024,hwin:512,shadow:0,lines:.6}},pt={uEx:{value:2},uSea:{value:0},uTime:{value:0},uSun:{value:new k(.5,.6,.5).normalize()},uCam:{value:new k},uStyle:{value:new k(0,0,1)},uMonth:{value:6},uSeason:{value:0},uContour:{value:0},uFillA:{value:1},uFillSea:{value:0},uNoise:{value:null},uNight:{value:null},uClim:{value:null},uRange:{value:new Qt(-10,30,0,0)},uHN:{value:null},uHF:{value:null},uFN:{value:null},uFF:{value:null},uSh:{value:null},uWin:{value:new Qt(0,0,800,0)},uFogC:{value:new kt("#cfd9dd")},uFogC2:{value:new kt("#9fb6c4")},uFog:{value:new Qt(400,1500,1,0)},uShOn:{value:0},uPal:{value:null},uHi:{value:-1},uWater:{value:1},uQ:{value:1}},Va=`precision highp float;precision highp int;precision highp sampler2D;
uniform float uEx,uSea,uTime;uniform vec3 uSun,uCam;uniform vec4 uWin;uniform sampler2D uHN,uHF;
vec2 winUV(vec2 p){return (p-uWin.xy)/uWin.z+.5;}
vec2 farUV(vec2 p){return (p-vec2(${ei}.,${ni}.))/${kn}.;}
float ground(vec2 p){vec2 w=winUV(p);vec2 e=abs(w-.5);float n=textureLod(uHN,w,0.).r,f=textureLod(uHF,farUV(p),0.).r;return mix(n,f,smoothstep(.46,.495,max(e.x,e.y)));}
`,$s=Va,yh=Va+`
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
}`,hg=Va+`
in vec2 vT;in vec3 vW;in float vH;out vec4 O;
uniform sampler2D uC,uM,uN,uH,uNoise,uNight,uFN,uFF,uSh;uniform sampler2D uClim;
uniform vec3 uStyle;uniform vec4 uRange,uFog;uniform vec3 uFogC,uFogC2;uniform float uMonth,uSeason,uContour,uFillA,uFillSea,uShOn,uWater,uQ;uniform vec2 uCamDist;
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
  float ex=max(1.,uEx*.85)*mix(1.,(uStyle.y==0.||uStyle.y==4.)?1.9:3.,smoothstep(120.,1300.,dist));vec3 N=normalize(vec3(nh.x*ex,ny,nh.y*ex));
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
      c*=lit*amb*1.28;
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
  vec2 ed=abs(vW.xz-vec2(0.,-64.))/768.;float rim=smoothstep(.78,.97,max(ed.x,ed.y)+(texture(uNoise,vW.xz*.0031).r-.5)*.10);c=mix(c,lin(uFogC),rim);
  c=tone(c);
  O=vec4(c+(nz2.r-.5)*.006,1.);
}`,ug=yh.replace("gl_Position=","vW.y=0.;gl_Position="),dg="precision highp float;in vec2 vT;in vec3 vW;in float vH;out vec4 O;uniform float uSea;void main(){O=vec4(vH,0.,0.,1.);}",fg="in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",pg=Va+`in vec2 v;out vec4 O;uniform float uSteps;
void main(){vec2 p=uWin.xy+(v-.5)*uWin.z;float h0=max(uSea,textureLod(uHN,v,0.).r);vec2 dir=normalize(uSun.xz);float tn=uSun.y/length(uSun.xz);float ex=uEx*.001;
  float st=uWin.z/420.,t=st*.8,s=1.;float maxT=4200.*ex/max(tn,.05);
  for(int i=0;i<64;i++){if(float(i)>=uSteps||t>maxT)break;float r=h0*ex+t*tn;float g=max(uSea,ground(p+dir*t))*ex;float pen=st*.6*tn+.02*uEx;s=min(s,clamp((r-g)/pen+.75,0.,1.));if(s<=0.)break;t+=st;st*=1.085;}
  O=vec4(s,s,s,1.);}`,Ha=class{constructor(t,e){this.r=t,this.base=e.base,this.tier=e.tier,this.onload=e.onload||(()=>{}),this.scene=new ln,this.group=new Dn,this.scene.add(this.group),this.quads=new Map,this.nodes=new Map,this.avail=new Set,this.active=0,this.frame=0,this.pending=new Map,this.fails=new Map,this.seq=0,this.vis=[],this.setGrid(),this.makeWorkers(e.workers);let n=Hn[this.tier],s=(r,a,o,l,c)=>new rn(r,r,{type:a,format:o,minFilter:l?Fe:Me,magFilter:Me,generateMipmaps:!!l,depthBuffer:!1,samples:c||0});this.hNear=s(n.hwin,hn,yi,1),this.hFar=s(1024,hn,yi,1),this.sh=s(n.hwin,Oe,Pe),this.fNear=s(n.win,Oe,Pe,1,4),this.fFar=s(2048,Oe,Pe,1),pt.uHN.value=this.hNear.texture,pt.uHF.value=this.hFar.texture,pt.uSh.value=this.sh.texture,pt.uFN.value=this.fNear.texture,pt.uFF.value=this.fFar.texture,this.fillScene=new ln,this.ortho=new Qi(-1,1,1,-1,-10,10),this.ortho.up.set(0,0,-1),this.fsq=new pe(new Ve().setAttribute("position",new se(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),new $e({glslVersion:Ye,vertexShader:fg,fragmentShader:pg,uniforms:{...pt,uSteps:{value:n.shadow}},depthTest:!1,depthWrite:!1})),this.fsq.frustumCulled=!1,this.fsScene=new ln,this.fsScene.add(this.fsq),this.hmat=new Map,this.winDirty=this.farDirty=this.fillDirty=!0,pt.uQ.value=this.tier==="low"?0:1}setGrid(){this.geoTop=this.makeGrid(32),this.gridN=Hn[this.tier].grid,this.geo=this.makeGrid(this.gridN)}makeGrid(t){let e=[],n=[];for(let o=0;o<=t;o++)for(let l=0;l<=t;l++)e.push(l/t,o/t,0);let s=(o,l)=>l*(t+1)+o;for(let o=0;o<t;o++)for(let l=0;l<t;l++){let c=s(l,o),h=s(l+1,o),u=s(l,o+1),d=s(l+1,o+1);l+o&1?n.push(c,u,h,h,u,d):n.push(c,u,d,c,d,h)}let r=[];for(let o=0;o<t;o++)r.push([o,0,o+1,0],[o+1,t,o,t],[0,o+1,0,o],[t,o,t,o+1]);for(let[o,l,c,h]of r){let u=e.length/3;e.push(o/t,l/t,0,c/t,h/t,0,o/t,l/t,1,c/t,h/t,1),n.push(u,u+1,u+2,u+1,u+3,u+2)}let a=new Ve;return a.setAttribute("position",new se(new Float32Array(e),3)),a.setIndex(n.length>65535?new se(new Uint32Array(n),1):new se(new Uint16Array(n),1)),a}makeWorkers(t){this.workers=[];let e=()=>{try{let n=new Worker(this.base+"worker.js");return n.onmessage=s=>{let r=this.pending.get(s.data.id);r&&(this.pending.delete(s.data.id),n.busy--,s.data.err?r.no(s.data.err):r.ok(s.data.r))},n.onerror=()=>{this.nowork=!0;for(let[s,r]of this.pending)r.w===n&&(this.pending.delete(s),r.no("worker"))},n.busy=0,n}catch{return this.nowork=!0,null}};for(let n=0;n<t;n++){let s=e();s&&this.workers.push(s)}}setAvail(t){for(let e of t)this.avail.add(e[0]+"_"+e[1]+"_"+e[2])}async decode(t,e){let n=Hn[this.tier],[s,r,a]=t.split("_").map(Number),o=s?s+"_"+(r>>1)+"_"+(a>>1):"0_0_0",l={url:new URL(this.base+"tiles/"+o+".webp",location.href).href,key:t,colorSize:n.color,cell:kn*1e3/2**e/512};if(!this.nowork&&this.workers.length)try{return await new Promise((c,h)=>{let u=this.workers[((r>>1)+(a>>1)+s)%this.workers.length],d=++this.seq;u.busy++,this.pending.set(d,{ok:c,no:h,w:u}),u.postMessage({id:d,...l})})}catch(c){if(c!=="worker")throw c}return gl(l)}load(t,e,n,s,r){let a=this.quads.get(t);return a?(a.used=this.frame,a):(this.active>=6||(a={k:t,l:e,x:n,y:s,ready:!1,used:this.frame,t:0},this.quads.set(t,a),this.active++,this.decode(t,e).then(o=>{let l=(h,u,d,m,g,_)=>{let f=new cn(h,o.N,o.N,u,d);return m&&(f.internalFormat=m),f.minFilter=_?be:g?Fe:Me,f.magFilter=_?be:Me,f.generateMipmaps=!!g,f.unpackAlignment=1,f.needsUpdate=!0,f},c=new Ce(o.color);c.flipY=!1,c.colorSpace=gn,c.generateMipmaps=!0,c.minFilter=Fe,c.anisotropy=this.tier==="low"?2:8,c.needsUpdate=!0,this.tier!=="high"&&(c.format=ks,c.internalFormat="RGB565"),a.C=c,a.H=l(o.H,yi,hn,"R16F"),a.M=l(o.M,Pe,Oe,null,1),a.N=l(o.G,Mi,Oe,"RG8",1),a.raw=o.raw,a.n=o.N,a.mm=o.mm,a.ready=!0,a.bitmap=o.color,a.born=performance.now(),this.active--,this.changed=!0,e<=2&&(this.farDirty=!0),this.winDirty=!0,this.onload(a)}).catch(o=>{this.active--,this.quads.delete(t);let l=(this.fails.get(t)||0)+1;this.fails.set(t,l),l>3?this.avail.delete(t):(this.avail.delete(t),setTimeout(()=>{this.avail.add(t),this.onload()},1500*l)),console.warn("tile",t,String(o))})),null)}dispose(t){for(let e of[t.C,t.H,t.M,t.N])e&&e.dispose();t.bitmap&&t.bitmap.close&&t.bitmap.close();for(let e=0;e<4;e++){let n=this.nodes.get(t.k+":"+e);n&&(this.group.remove(n),n.material.dispose(),n.hm&&n.hm.material.dispose(),this.nodes.delete(t.k+":"+e))}this.quads.delete(t.k)}mesh(t,e){let n=t.k+":"+e,s=this.nodes.get(n);if(s)return s;let r=kn/2**(t.l+1),a=t.x*2+(e&1),o=t.y*2+(e>>1),l={...pt,uC:{value:t.C},uH:{value:t.H},uM:{value:t.M},uN:{value:t.N},uTile:{value:new Qt(ei+a*r,ni+o*r,r,0)},uQd:{value:new Vt(e&1,e>>1)},uMorph:{value:1},uGrid:{value:this.gridN},uCamDist:{value:new Vt}};return s=new pe(this.geo,new $e({glslVersion:Ye,vertexShader:yh,fragmentShader:hg,uniforms:l,side:Ie})),s.frustumCulled=!1,s.matrixAutoUpdate=!1,s.visible=!1,s.u=l,s.box=[ei+a*r,ni+o*r,r,t.mm[e*2],t.mm[e*2+1]],s.hm=new pe(this.geoTop,new $e({glslVersion:Ye,vertexShader:ug,fragmentShader:dg,uniforms:{...l,uGrid:{value:32},uMorph:{value:1}},depthTest:!1,side:Ie})),s.hm.frustumCulled=!1,s.hm.matrixAutoUpdate=!1,this.nodes.set(n,s),this.group.add(s),s}update(t,e,n){this.frame++;let s=new pi().setFromProjectionMatrix(new fe().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),r=Hn[this.tier],a=e/(2*Math.tan(t.fov*Math.PI/360)),o=t.position,l=new Mn,c=pt.uEx.value*.001,h=[],u=[],d=(v,S,x,A,E)=>(l.min.set(v,Math.max(A,pt.uSea.value)*c-.5,S),l.max.set(v+x,Math.max(E,pt.uSea.value)*c+.5,S+x),s.intersectsBox(l)),m=(v,S,x,A)=>{let E=Math.max(v-o.x,0,o.x-v-x),T=Math.max(S-o.z,0,o.z-S-x),C=Math.max(0,o.y-Math.max(0,A)*c);return Math.max(.05,Math.hypot(E,T,C))},g=(v,S,x)=>{let A=v+"_"+S+"_"+x,E=this.quads.get(A);if(!E||!E.ready)return!1;E.used=this.frame;let T=kn/2**(v+1);for(let C=0;C<4;C++){let y=S*2+(C&1),b=x*2+(C>>1),I=ei+y*T,N=ni+b*T,O=E.mm[C*2],H=E.mm[C*2+1];if(!d(I,N,T,O,H))continue;let X=m(I,N,T,H),G=T/512/X*a,j=v+1+"_"+y+"_"+b;if(G>r.err&&this.avail.has(j)){let B=this.quads.get(j);if(B&&B.ready){g(v+1,y,b);continue}u.push([X/T,j,v+1,y,b])}h.push(this.mesh(E,C))}return!0};!g(0,0,0)&&!this.quads.has("0_0_0")&&this.load("0_0_0",0,0,0),u.sort((v,S)=>v[0]-S[0]);let _=0;for(let v of u)_++,this.load(v[1],v[2],v[3],v[4]);this.missing=_;let f=performance.now(),p=!1;for(let v of this.vis)v.visible=!1;for(let v of h){v.visible=!0;let S=this.quads.get(v.hmKey||"")}this.vis=h;for(let v of h){v.t0===void 0&&(v.t0=f);let S=Math.min(1,(f-v.t0)/380);v.u.uMorph.value=S*S*(3-2*S),S<1&&(p=!0),v.last=this.frame}for(let v of this.nodes.values())v.last!==this.frame&&v.t0!==void 0&&this.frame-v.last>30&&(v.t0=void 0);if(this.quads.size>r.cache){let v=[...this.quads.values()].filter(S=>S.ready&&S.l>2&&this.frame-S.used>20).sort((S,x)=>S.used-x.used);for(let S=0;S<Math.min(v.length,this.quads.size-r.cache,2);S++)this.dispose(v[S])}return this.anim=p,p||_>0||this.active>0}renderTop(t,e,n,s,r){let a=this.ortho;a.left=-s/2,a.right=s/2,a.top=-s/2,a.bottom=s/2,a.position.set(e,1,n),a.rotation.set(-Math.PI/2,0,0),a.updateMatrixWorld(),a.updateProjectionMatrix();let o=this.r,l=o.autoClear;o.setRenderTarget(t),o.setClearColor(0,0),o.clear(),o.render(r,a),o.setRenderTarget(null),o.autoClear=l}windows(t,e,n){let s=Math.min(1500,Math.max(3,e*2.7)),r=pt.uWin.value,a=!1,o=performance.now(),l=Math.hypot(t.x-r.x,t.z-r.y)/r.z,c=s/r.z;if((n||l>.09||c>1.22||c<.8)&&(r.set(t.x,t.z,s,0),this.winDirty=!0,this.fillNear=!0),this.farDirty&&this.quads.get("0_0_0")?.ready){let h=new ln;for(let d of this.quads.values())if(d.ready&&d.l<=1)for(let m=0;m<4;m++){let g=this.mesh(d,m);g.visible=this.vis.includes(g),g.hm.renderOrder=d.l,h.add(g.hm)}let u=pt.uSea.value;this.hBig(h),this.farDirty=!1,a=!0}if((this.winDirty||this.sunDirty)&&o-(this.tw||0)>(n?0:90)){if(this.winDirty){let h=new ln,u=r.z/2;for(let d of this.quads.values())if(d.ready){let m=kn/2**(d.l+1);if(m*24<r.z)continue;for(let g=0;g<4;g++){let _=ei+(d.x*2+(g&1))*m,f=ni+(d.y*2+(g>>1))*m;if(_+m<r.x-u||_>r.x+u||f+m<r.y-u||f>r.y+u)continue;let p=this.mesh(d,g);this.vis.includes(p)||(p.visible=!1),p.hm.renderOrder=d.l,h.add(p.hm)}}this.top_(h,()=>this.renderTop(this.hNear,r.x,r.y,r.z,h))}Hn[this.tier].shadow?(this.r.setRenderTarget(this.sh),this.r.render(this.fsScene,this.ortho),this.r.setRenderTarget(null),pt.uShOn.value=1):pt.uShOn.value=0,this.winDirty=this.sunDirty=!1,this.tw=o,a=!0}return this.fillDirty&&(this.renderTop(this.fFar,0,-64,kn,this.fillScene),this.fillNear=!0,this.fillDirty=!1,a=!0),this.fillNear&&(this.renderTop(this.fNear,r.x,r.y,r.z,this.fillScene),this.fillNear=!1,a=!0),a}top_(t,e){let n=[];t.children.forEach(s=>{}),e()}hBig(t){this.renderTop(this.hFar,0,-64,kn,t)}heightAt(t,e){for(let n=7;n>=0;n--){let s=kn/2**n,r=Math.floor((t-ei)/s),a=Math.floor((e-ni)/s),o=this.quads.get(n+"_"+r+"_"+a);if(!o||!o.ready)continue;let l=1+((t-ei)/s-r)*512,c=1+((e-ni)/s-a)*512,h=Math.floor(l),u=Math.floor(c),d=l-h,m=c-u,g=o.n,_=o.raw,f=u*g+h;return((_[f]*(1-d)+_[f+1]*d)*(1-m)+(_[f+g]*(1-d)+_[f+g+1]*d)*m)/8-4e3}return 0}async ensure(t,e){let n=new Set;for(let[r,a]of t)for(let o=e;o>=0;o--){let l=kn/2**o,c=o+"_"+Math.floor((r-ei)/l)+"_"+Math.floor((a-ni)/l);if(this.avail.has(c)){n.add(c);break}}let s=performance.now();for(;performance.now()-s<9e3;){let r=!0;for(let a of n){let o=this.quads.get(a);if(o)o.used=this.frame,o.ready||(r=!1);else{let l=a.split("_").map(Number);this.load(a,...l),r=!1}}if(r)return;await new Promise(a=>setTimeout(a,60))}}};var Ga=i=>i/100,mg=$s+`
in vec3 position;in vec4 aDir;in vec2 aS;uniform mat4 projectionMatrix,viewMatrix;uniform vec2 uRes;uniform float uW,uLift,uFlat,uPx;out vec2 vS;out float vA;out float vD;
void main(){float g=uFlat>0.?uSea:max(uSea,max(ground(position.xz),max(ground(position.xz+aDir.xy*.4),ground(position.xz-aDir.xy*.4))));
  vec4 v=viewMatrix*vec4(position.x,g*.001*uEx,position.z,1.);float dist=length(v.xyz);v.xyz*=1.-uLift-min(.03,.06/dist);
  vec4 q=viewMatrix*vec4(position.x+aDir.x*.05*dist*.1,g*.001*uEx,position.z+aDir.y*.05*dist*.1,1.);
  vec4 a=projectionMatrix*v,b=projectionMatrix*q;vec2 d=(b.xy/b.w-a.xy/a.w)*uRes;d=length(d)>1e-6?normalize(d):vec2(1.,0.);
  float w=uW*uPx*aDir.w;float hw=w*.5+1.*uPx;a.xy+=vec2(-d.y,d.x)*aS.x*hw*2.*aDir.z/uRes*a.w;vS=vec2(aS.x*hw,aS.y);vA=w*.5;vD=dist;gl_Position=a;}`,gg=$s+`in vec2 vS;in float vA,vD;out vec4 O;uniform vec3 uCol;uniform vec4 uDash;uniform float uAlpha,uFlow,uPx,uProg;uniform vec3 uFogC;uniform vec4 uFog;
void main(){float a=1.-smoothstep(vA-.6*uPx,vA+.6*uPx,abs(vS.x));if(vS.y>uProg)discard;
  if(uDash.x>0.){float k=max(.25,pow(2.,floor(log2(vD/uDash.z))));float p=fract(vS.y/(uDash.x*k)-uTime*uDash.w)*uDash.x*k,e=fwidth(vS.y);a*=smoothstep(0.,e*1.5,p)*(1.-smoothstep(uDash.y*k,uDash.y*k+e*1.5,p));}
  vec3 c=uCol;if(uFlow>0.){float k=pow(2.,floor(log2(max(vD,8.)/40.)));float p=fract(vS.y/(26.*k)-uTime*.10);c=mix(c,vec3(1.),smoothstep(.55,1.,p)*uFlow);}
  float hz=1.-exp(-pow(vD/uFog.x,1.6));a*=uAlpha*(1.-hz*.75*uFog.z);if(a<.01)discard;O=vec4(c,a);}`,Kt=class i extends pe{constructor(t,{color:e="#fff",width:n=2,alpha:s=1,dash:r=null,flow:a=0,lift:o=.012,step:l=1.6,flat:c=!1,taper:h=!1,smooth:u=!1}={}){let d=[],m=[],g=[],_=[],f=0;for(let S of t){let x=[];for(let C=0;C<S.length;C+=2)x.push([Ga(S[C]),-Ga(S[C+1])]);if(x.length<2)continue;let A=[x[0]];for(let C=1;C<x.length;C++){let y=x[C-1],b=x[C],I=Math.hypot(b[0]-y[0],b[1]-y[1]),N=Math.min(400,Math.max(1,Math.ceil(I/l)));for(let O=1;O<=N;O++)A.push([y[0]+(b[0]-y[0])*O/N,y[1]+(b[1]-y[1])*O/N])}if(u)for(let C=0;C<u;C++)for(let y=1;y<A.length-1;y++)A[y]=[(A[y-1][0]+2*A[y][0]+A[y+1][0])/4,(A[y-1][1]+2*A[y][1]+A[y+1][1])/4];let E=0,T=A.length;for(let C=0;C<T;C++){let y=A[Math.max(0,C-1)],b=A[C],I=A[Math.min(T-1,C+1)],N=b[0]-y[0],O=b[1]-y[1],H=I[0]-b[0],X=I[1]-b[1],G=Math.hypot(N,O),j=Math.hypot(H,X);E+=G,G?(N/=G,O/=G):(N=H/j,O=X/j),j?(H/=j,X/=j):(H=N,X=O);let B=N+H,st=O+X,lt=Math.hypot(B,st)||1;B/=lt,st/=lt;let xt=Math.min(1.8,1/Math.max(.35,B*N+st*O)),rt=h?.35+.65*Math.min(1,C/(T*.8)):1;for(let Gt of[-1,1])d.push(b[0],0,b[1]),m.push(B,st,xt,rt),g.push(Gt,E);C&&_.push(f-2,f-1,f,f-1,f+1,f),f+=2}}let p=new Ve;p.setAttribute("position",new se(new Float32Array(d),3)),p.setAttribute("aDir",new se(new Float32Array(m),4)),p.setAttribute("aS",new se(new Float32Array(g),2)),p.setIndex(_);let v={...pt,uRes:i.res,uPx:i.px,uW:{value:n},uLift:{value:o},uFlat:{value:c?1:0},uCol:{value:new kt().setStyle(e,He)},uAlpha:{value:s},uDash:{value:new Qt(...r?[r[0],r[1],r[2]||150,r[3]||0]:[0,0,1,0])},uFlow:{value:a},uProg:{value:1e9}};super(p,new $e({glslVersion:Ye,vertexShader:mg,fragmentShader:gg,uniforms:v,transparent:!0,depthWrite:!1,side:Ie})),this.u=v,this.alpha=s,this.frustumCulled=!1,this.matrixAutoUpdate=!1,this.renderOrder=10}};Kt.res={value:new Vt(1,1)};Kt.px={value:1};var xn=class extends pe{constructor(t){let e=[],n=[],s=[],r=0;t.forEach((h,u)=>{for(let d of h.r){let m=d.map(f=>{let p=[];for(let v=0;v<f.length;v+=2)p.push(new Vt(Ga(f[v]),-Ga(f[v+1])));return p.length>1&&p[0].equals(p[p.length-1])&&p.pop(),p}).filter(f=>f.length>2);if(!m.length)continue;gi.isClockWise(m[0])&&m[0].reverse();for(let f=1;f<m.length;f++)gi.isClockWise(m[f])||m[f].reverse();let g=gi.triangulateShape(m[0],m.slice(1)),_=m.flat();for(let f of _)e.push(f.x,0,f.y),n.push(u);for(let f of g)s.push(r+f[0],r+f[1],r+f[2]);r+=_.length}});let a=new Ve;a.setAttribute("position",new se(new Float32Array(e),3)),a.setAttribute("aId",new se(new Float32Array(n),1)),a.setIndex(r>65535?new se(new Uint32Array(s),1):s);let o=t.length,l=new Uint8Array(o*4),c=new cn(l,o,1);c.minFilter=c.magFilter=be,c.needsUpdate=!0,super(a,new $e({glslVersion:Ye,uniforms:{uP:{value:c}},vertexShader:"in vec3 position;in float aId;uniform mat4 projectionMatrix,viewMatrix;flat out int id;void main(){id=int(aId+.5);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;flat in int id;uniform sampler2D uP;out vec4 O;void main(){vec4 c=texelFetch(uP,ivec2(id,0),0);if(c.a==0.)discard;O=vec4(c.rgb*c.a,c.a);}",depthTest:!1,depthWrite:!1,side:Ie,transparent:!0,blending:Vr,blendSrc:Wr,blendDst:Vi})),this.tex=c,this.data=l,this.N=o,this.regions=t,this.frustumCulled=!1,this.cur=new Float32Array(o*4),this.to=new Float32Array(o*4),this.box=t.map(h=>{let u=1e9,d=1e9,m=-1e9,g=-1e9;for(let _ of h.r)for(let f=0;f<_[0].length;f+=2)u=Math.min(u,_[0][f]),m=Math.max(m,_[0][f]),d=Math.min(d,_[0][f+1]),g=Math.max(g,_[0][f+1]);return[u,d,m,g]})}set(t,e){for(let n=0;n<this.N;n++){let s=t(this.regions[n],n),r=0,a=0,o=0,l=0;if(s){let c=typeof s=="string"?[s,.62]:s,h=parseInt(c[0].slice(1),16);r=h>>16,a=h>>8&255,o=h&255,l=c[1]*255}else r=this.to[n*4],a=this.to[n*4+1],o=this.to[n*4+2];this.cur[n*4+3]<1&&(this.cur[n*4]=r,this.cur[n*4+1]=a,this.cur[n*4+2]=o),this.to.set([r,a,o,l],n*4)}this.k=e?1:0,this.moving=!0,e&&this.tick(1)}tick(t){if(!this.moving)return!1;let e=0,n=this.k>=1?1:1-Math.exp(-t*7);for(let s=0;s<this.cur.length;s++){let r=this.to[s]-this.cur[s];this.cur[s]+=r*n,Math.abs(r)>e&&(e=Math.abs(r))}e<1.5&&(this.cur.set(this.to),this.moving=!1);for(let s=0;s<this.data.length;s++)this.data[s]=this.cur[s];return this.tex.needsUpdate=!0,!0}pick(t,e){let n=t*100,s=-e*100;for(let r=0;r<this.N;r++){let a=this.box[r];if(!(n<a[0]||n>a[2]||s<a[1]||s>a[3]))for(let o of this.regions[r].r){let l=!1;for(let c of o)for(let h=0,u=c.length-2;h<c.length;u=h,h+=2)c[h+1]>s!=c[u+1]>s&&n<(c[u]-c[h])*(s-c[h+1])/(c[u+1]-c[h+1])+c[h]&&(l=!l);if(l)return r}}return-1}},xg=$s+`in vec3 position,normal;in vec4 aI;uniform mat4 projectionMatrix,viewMatrix;uniform float uGrow,uSz,uHk;out vec3 vN;out float vV,vY;
void main(){float h=pow(aI.z,1.)*uHk*clamp(uGrow*1.6-aI.w*.6,0.,1.);float g=max(uSea,ground(aI.xy))*.001*uEx;vec3 p=vec3(aI.x+position.x*uSz,g+(position.y+.5)*h-.05,aI.y+position.z*uSz);vN=normal;vV=aI.z;vY=position.y+.5;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,_g=`precision highp float;in vec3 vN;in float vV,vY;out vec4 O;uniform vec3 uSun;uniform float uMax;
void main(){float t=pow(clamp(vV/uMax,0.,1.),.42);vec3 c=t<.35?mix(vec3(.98,.86,.55),vec3(.96,.60,.27),t/.35):t<.7?mix(vec3(.96,.60,.27),vec3(.83,.22,.20),(t-.35)/.35):mix(vec3(.83,.22,.20),vec3(.42,.07,.30),(t-.7)/.3);
  float l=.62+.45*max(0.,dot(normalize(vN),normalize(uSun+vec3(0.,.3,0.))));O=vec4(c*l*mix(.72,1.05,vY),1.);}`,Wa=class extends pe{constructor(t,e){let n=t.length/3,s=new Kn(1,1,1),r=new ts;r.index=s.index,r.setAttribute("position",s.attributes.position),r.setAttribute("normal",s.attributes.normal);let a=new Float32Array(n*4),o=0;for(let c=0;c<n;c++){let h=(t[c*3]+.5)*e/1e3,u=-(t[c*3+1]+.5)*e/1e3,d=t[c*3+2];o=Math.max(o,d),a.set([h,u,d,Math.min(1,Math.hypot(h+45,u-49)/520)],c*4)}r.setAttribute("aI",new Ji(a,4)),r.instanceCount=n;let l={...pt,uGrow:{value:0},uSz:{value:e/1e3*.86},uHk:{value:32e-5},uMax:{value:o}};super(r,new $e({glslVersion:Ye,vertexShader:xg,fragmentShader:_g,uniforms:l})),this.u=l,this.frustumCulled=!1,this.matrixAutoUpdate=!1,this.renderOrder=5}},vg=$s+`in vec3 position;in vec4 aP;uniform mat4 projectionMatrix,viewMatrix;uniform vec2 uDir,uRes;uniform float uPx,uT;out float vA;out float vE;
void main(){float L=1500.;vec2 dn=normalize(uDir),sd=vec2(-dn.y,dn.x);float s=fract(aP.x+uT*aP.z*.045)*L-L*.5;float c=(aP.y-.5)*L;vec2 p=vec2(0.,-64.)+dn*(s+position.x*26.*aP.z)+sd*(c+sin(s*.008+aP.w*6.3)*22.);
  float y=max(0.,ground(p))*.001*uEx+3.5+aP.w*5.;vec4 a=projectionMatrix*viewMatrix*vec4(p.x,y,p.y,1.);vec2 q=p+dn*4.;vec4 b=projectionMatrix*viewMatrix*vec4(q.x,y,q.y,1.);vec2 d=(b.xy/b.w-a.xy/a.w)*uRes;d=normalize(d+1e-6);
  a.xy+=vec2(-d.y,d.x)*position.y*(1.1+position.x*1.5)*uPx*2./uRes*a.w;vE=position.y;vA=position.x*smoothstep(.5,.40,abs(s)/L)*smoothstep(.5,.36,abs(c)/L);gl_Position=a;}`,Xa=class extends pe{constructor(t=900){let e=new ts,n=[],s=[];for(let o=0;o<=8;o++)n.push(o/8,-1,0,o/8,1,0),o&&s.push(o*2-2,o*2-1,o*2,o*2-1,o*2+1,o*2);e.setAttribute("position",new se(new Float32Array(n),3)),e.setIndex(s);let r=new Float32Array(t*4);for(let o=0;o<t*4;o++)r[o]=Math.sin(o*127.1+3.7)*43758.5453%1;for(let o=0;o<t;o++){for(let l=0;l<4;l++)r[o*4+l]=Math.abs(r[o*4+l]);r[o*4+2]=.6+.8*r[o*4+2]}e.setAttribute("aP",new Ji(r,4)),e.instanceCount=t;let a={...pt,uRes:Kt.res,uPx:Kt.px,uDir:{value:new Vt(1,1)},uT:{value:0},uCol:{value:new kt(1,1,1)},uAl:{value:.85}};super(e,new $e({glslVersion:Ye,vertexShader:vg,fragmentShader:"precision highp float;in float vA,vE;out vec4 O;uniform vec3 uCol;uniform float uAl;void main(){O=vec4(uCol,vA*uAl*(1.-vE*vE*.6));}",uniforms:a,transparent:!0,depthWrite:!1,depthTest:!1,side:Ie})),this.u=a,this.frustumCulled=!1,this.matrixAutoUpdate=!1,this.renderOrder=20}};var qa=class{constructor(t,e){this.el=t,this.ground=e,this.cam=new Ne(36,1,1,5e3),this.t={x:20,z:-60,d:1500,h:0,p:62},this.c={...this.t},this.fly=null,this.ptr=new Map,this.v={x:0,z:0},this.moved=0,this.key=new Set,this.enabled=!0,this.bind()}lim(t){t.x=Math.max(-620,Math.min(640,t.x)),t.z=Math.max(-700,Math.min(600,t.z)),t.d=Math.max(2.2,Math.min(2300,t.d));let e=t.d>900?34:t.d>300?20:9;t.p=Math.max(e,Math.min(89.5,t.p))}apply(){let t=this.c,e=t.h*Math.PI/180,n=t.p*Math.PI/180,s=this.ground(t.x,t.z);this.gy=this.gy===void 0?s:this.gy+(s-this.gy)*.25;let r=this.cam,a=Math.cos(n);r.position.set(t.x-Math.sin(e)*a*t.d,this.gy+Math.sin(n)*t.d,t.z+Math.cos(e)*a*t.d);let o=this.ground(r.position.x,r.position.z)+Math.max(.12,t.d*.03);r.position.y<o&&(r.position.y=o),r.up.set(Math.sin(e),1e-4,-Math.cos(e)),t.p<88&&r.up.set(0,1,0),r.lookAt(t.x,this.gy,t.z),r.near=Math.max(.04,t.d*.02),r.far=t.d*4+2600,r.updateProjectionMatrix(),r.updateMatrixWorld(),this.settle=Math.abs(s-this.gy)>.002*t.d*.1}ray(t,e){let n=this.el.getBoundingClientRect();return new k((t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2,.5).unproject(this.cam).sub(this.cam.position).normalize()}hit(t,e){let n=this.ray(t,e),s=this.cam.position;if(n.y>-.004)return null;let r=0,a=(s.y+.2)/-n.y,o=0,l=160,c=Math.min(a,Math.max(0,(s.y-9*(this.exk||1))/-n.y));for(let h=0;h<=l;h++){r=c+(a-c)*h/l;let u=s.y+n.y*r,d=this.ground(s.x+n.x*r,s.z+n.z*r);if(u<=d){let m=o,g=r;for(let _=0;_<14;_++){let f=(m+g)/2;s.y+n.y*f<=this.ground(s.x+n.x*f,s.z+n.z*f)?g=f:m=f}r=g;break}o=r}return{x:s.x+n.x*r,z:s.z+n.z*r}}plane(t,e){let n=this.ray(t,e),s=this.cam.position,r=Math.min(-.03,n.y),a=(s.y-this.gy)/-r;return{x:s.x+n.x*a,z:s.z+n.z*a}}bind(){let t=this.el,e=r=>{this.enabled&&(t.setPointerCapture(r.pointerId),this.ptr.set(r.pointerId,{x:r.clientX,y:r.clientY,b:r.button}),this.ptr.size===1&&(this.moved=0,this.t0=performance.now()),this.stop(),this.g0=null,this.v={x:0,z:0})},n=r=>{let a=this.ptr.get(r.pointerId);if(!a){this.onhover&&this.onhover(r);return}let o=r.clientX-a.x,l=r.clientY-a.y;this.moved+=Math.abs(o)+Math.abs(l);let c=[...this.ptr.values()];if(c.length===1){if(a.b===2||a.b===1||r.ctrlKey||r.shiftKey)this.t.h+=o*.28,this.t.p+=l*.22,this.lim(this.t),this.c.h=this.t.h,this.c.p=this.t.p;else if(this.moved>4){let h=this.plane(a.x,a.y),u=this.plane(r.clientX,r.clientY),d=h.x-u.x,m=h.z-u.z,g=Math.hypot(d,m),_=this.c.d*.35;g>_&&(d*=_/g,m*=_/g),this.t.x+=d,this.t.z+=m,this.lim(this.t),this.c.x=this.t.x,this.c.z=this.t.z;let f=performance.now(),p=Math.max(8,f-(this.tm||f));this.tm=f,this.v={x:d/p*.6+this.v.x*.4,z:m/p*.6+this.v.z*.4}}a.x=r.clientX,a.y=r.clientY}else if(c.length===2){let h=c[0]===a?c[1]:c[0],u=[a.x-h.x,a.y-h.y],d=[r.clientX-h.x,r.clientY-h.y],m=Math.hypot(...d),g=Math.hypot(...u);if(g>10){let _={x:(r.clientX+h.x)/2,y:(r.clientY+h.y)/2};this.zoomAt(_.x,_.y,g/m,!0);let f=(Math.atan2(d[1],d[0])-Math.atan2(u[1],u[0]))*180/Math.PI;f>180&&(f-=360),f<-180&&(f+=360),this.t.h-=f,this.t.p+=l*.09,this.lim(this.t),Object.assign(this.c,this.t)}a.x=r.clientX,a.y=r.clientY}this.dirty=!0},s=r=>{let a=this.ptr.get(r.pointerId);a&&(this.ptr.delete(r.pointerId),this.ptr.size||(this.moved<8&&performance.now()-this.t0<600&&a.b!==2&&this.onclick&&this.onclick(r),performance.now()-(this.tm||0)>60&&(this.v={x:0,z:0})),this.dirty=!0)};t.addEventListener("pointerdown",e),t.addEventListener("pointermove",n),t.addEventListener("pointerup",s),t.addEventListener("pointercancel",r=>{this.ptr.delete(r.pointerId)}),t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("wheel",r=>{if(r.preventDefault(),!this.enabled)return;this.stop();let a=Math.exp(Math.max(-120,Math.min(120,r.deltaY*(r.deltaMode?30:1)))*.0016);this.zoomAt(r.clientX,r.clientY,a)},{passive:!1}),t.addEventListener("dblclick",r=>{let a=this.hit(r.clientX,r.clientY);a&&this.go({x:a.x,z:a.z,d:this.t.d*.45},900)}),addEventListener("keydown",r=>{/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)||document.querySelector("dialog[open]")||/^(Arrow|[+=\-qeQE]$|PageUp|PageDown)/.test(r.key)&&(this.key.add(r.key),this.stop(),this.dirty=!0,(document.activeElement===t||document.activeElement===document.body)&&r.preventDefault())}),addEventListener("keyup",r=>this.key.delete(r.key)),addEventListener("blur",()=>this.key.clear())}zoomAt(t,e,n,s){let r=this.plane(t,e),a=this.t,o=a.d;a.d*=n,this.lim(a);let l=a.d/o;a.x=r.x+(a.x-r.x)*l,a.z=r.z+(a.z-r.z)*l,this.lim(a),s&&Object.assign(this.c,a),this.dirty=!0}stop(){this.fly&&(this.fly=null,this.t={...this.c},this.onstop&&this.onstop())}go(t,e=1800){let n={...this.c},s={...this.c,...t};this.lim(s);let r=((s.h-n.h)%360+540)%360-180;s.h=n.h+r;let a=Math.hypot(s.x-n.x,s.z-n.z),o=Math.max(n.d,s.d,Math.min(1500,a*1.15));matchMedia("(prefers-reduced-motion: reduce)").matches&&(e=1),this.fly={a:n,b:s,t:0,ms:e*(.75+Math.min(1,a/500)*.6),peak:o,hop:o>Math.max(n.d,s.d)*1.05},this.v={x:0,z:0},this.dirty=!0}follow(t,e){this.fly={path:t,...e,s:0},this.dirty=!0}tick(t){let e=!1,n=this.fly;if(n&&n.path){n.s+=t/n.sec*(n.paused?0:1);let s=n.path.length-1,r=Math.min(1,n.s)*s,a=_=>{_=Math.max(0,Math.min(s,_));let f=Math.min(s-1,Math.floor(_)),p=_-f,v=n.path[f],S=n.path[f+1];return[v[0]+(S[0]-v[0])*p,v[1]+(S[1]-v[1])*p]},o=a(r),l=Math.max(3,s*.02),c=a(r+l),h=a(r-l*.4),d=((Math.atan2(c[0]-h[0],-(c[1]-h[1]))*180/Math.PI-this.c.h)%360+540)%360-180,m=1-Math.exp(-t*.55),g=1-Math.exp(-t*1.4);this.c.h+=d*m,this.c.x+=(o[0]-this.c.x)*g,this.c.z+=(o[1]-this.c.z)*g,this.c.d+=(n.d-this.c.d)*g*.7,this.c.p+=(n.p-this.c.p)*g*.7,this.t={...this.c},n.onstep&&n.onstep(Math.min(1,n.s),o),e=!0,n.s>=1&&(this.fly=null,n.end&&n.end())}else if(n){n.t+=t*1e3/n.ms;let s=Math.min(1,n.t),r=s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,{a,b:o}=n,l=Math.exp(Math.log(a.d)+(Math.log(o.d)-Math.log(a.d))*r);if(n.hop){let h=Math.sin(Math.PI*r);l=Math.exp(Math.log(l)*(1-h)+Math.log(n.peak)*h)}let c=n.hop||Math.abs(o.d-a.d)<.05*a.d?r:(1-Math.pow(o.d/a.d,r))/(1-o.d/a.d);Object.assign(this.c,{x:a.x+(o.x-a.x)*c,z:a.z+(o.z-a.z)*c,d:l,h:a.h+(o.h-a.h)*r,p:a.p+(o.p-a.p)*r}),e=!0,s>=1&&(this.c={...o},this.fly=null),this.t={...this.c},!this.fly&&this.onarrive&&this.onarrive()}else{let s=this.t,r=this.c;if(this.key.size){let l=r.d*t*.7,c=r.h*Math.PI/180,h=0,u=0;for(let d of this.key)d==="ArrowUp"&&(u+=1),d==="ArrowDown"&&(u-=1),d==="ArrowLeft"&&(h-=1),d==="ArrowRight"&&(h+=1),(d==="+"||d==="=")&&(s.d*=1-t*1.4),d==="-"&&(s.d*=1+t*1.4),/q/i.test(d)&&(s.h-=t*50),/e/i.test(d)&&(s.h+=t*50),d==="PageUp"&&(s.p+=t*35),d==="PageDown"&&(s.p-=t*35);s.x+=(Math.sin(c)*u+Math.cos(c)*h)*l,s.z+=(-Math.cos(c)*u+Math.sin(c)*h)*l,this.lim(s),e=!0}if(!this.ptr.size&&Math.hypot(this.v.x,this.v.z)>r.d*1e-5){let l=t*1e3;s.x+=this.v.x*l,s.z+=this.v.z*l;let c=Math.exp(-t*4.5);this.v.x*=c,this.v.z*=c,this.lim(s),e=!0}let a=1-Math.exp(-t*12),o=0;for(let l of["x","z","d","h","p"]){let c=s[l]-r[l];r[l]+=c*a,o=Math.max(o,Math.abs(c)/(l==="h"||l==="p"?20:r.d))}o>2e-4&&(e=!0)}return this.dirty&&(e=!0,this.dirty=!1),e||this.settle}};var $a={water:["italic 400",'"Gowun Batang","Noto Serif KR",serif'],serif:["700",'"Gowun Batang","Noto Serif KR",serif'],sans:["600",'"IBM Plex Sans KR","Noto Sans KR",sans-serif']},Ya=class{constructor(t,e){this.cv=t,this.g=t.getContext("2d"),this.ground=e,this.sets=new Map,this.cache=new Map,this.scale=1,this.on=!0,this.v=new k,this.shown=[],this.boxes=[]}set(t,e){e&&e.length?this.sets.set(t,e.map(n=>({a:0,...n}))):this.sets.delete(t),this.dirty=!0,e&&e.length&&this.fonts(e)}fonts(t){let e={};for(let s of t)e[s.f||"sans"]=(e[s.f||"sans"]||"")+s.t+(s.sub||"");let n=JSON.stringify(e);this.seen=this.seen||new Set,!(this.seen.has(n)||!document.fonts)&&(this.seen.add(n),Promise.all(Object.keys(e).map(s=>document.fonts.load(`${$a[s][0]} 20px ${$a[s][1].split(",")[0]}`,[...new Set(e[s]+"0123456789,.m\u2103")].join("")).catch(()=>{}))).then(()=>{this.cache.clear(),this.onfont&&this.onfont()}))}clear(){this.sets.clear(),this.dirty=!0}sprite(t){let e=this.theme||"paper",n=e!=="paper";t.badge||(t={...t,c:t.f==="water"?n?"#d3ebf6":"#1f5f86":n?t.cd||"#fffdf4":t.c||"#23282b",halo:n?e==="night"?"rgba(6,10,20,.88)":"rgba(14,26,28,.78)":t.halo,sc:n?"#ffe9b0":t.sc});let s=(t.size||16)*this.scale,r=[t.t,t.sub||"",t.f,s,t.c,t.halo,t.mark,t.mc,t.badge,this.pr].join("|"),a=this.cache.get(r);if(a)return a;let o=this.pr,l=this.g,[c,h]=$a[t.f||"sans"],u=`${c} ${s}px ${h}`,d=`500 ${s*.8}px ${$a.sans[1]}`;l.font=u;let m=t.space?t.space*s:0,g=[...t.t].reduce((E,T)=>E+l.measureText(T).width+m,0)-m;m||(g=l.measureText(t.t).width);let _=0;t.sub&&(l.font=d,_=l.measureText(t.sub).width);let f=t.mark?8:0,p=5,v=Math.max(g,_)+p*2+(t.badge?s*.7:0),S=s*1.32+(t.sub?s*1.02:0)+p*2;a=document.createElement("canvas"),a.width=Math.ceil(v*o),a.height=Math.ceil(S*o);let x=a.getContext("2d");x.scale(o,o),x.textBaseline="middle",x.lineJoin="round",t.badge&&(x.fillStyle=t.badge,x.beginPath(),x.roundRect(1,1,v-2,S-2,4),x.fill(),x.strokeStyle="rgba(255,255,255,.55)",x.lineWidth=1,x.stroke());let A=(E,T,C,y,b,I)=>{x.font=y;let N=(H,X)=>{!t.badge&&t.halo!=="none"&&(x.strokeStyle=t.halo||"rgba(255,253,245,.92)",x.lineWidth=s*.24,x.strokeText(H,X,C))},O=H=>{if(I){let X=T;for(let G of E)H(G,X),X+=x.measureText(G).width+I}else H(E,T)};O(N),x.fillStyle=b,O((H,X)=>x.fillText(H,X,C))};return A(t.t,(v-g)/2,p+s*.68,u,t.c||"#23282b",m),t.sub&&A(t.sub,(v-_)/2,p+s*1.78,d,t.sc||t.c||"#23282b",0),a.w=v,a.h=S,this.cache.size>900&&this.cache.clear(),this.cache.set(r,a),a}draw(t,e,n,s,r,a){let o=this.g;if((this.cv.width!==Math.round(e*s)||this.cv.height!==Math.round(n*s))&&(this.cv.width=Math.round(e*s),this.cv.height=Math.round(n*s)),this.pr!==s&&(this.pr=s,this.cache.clear()),o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,this.cv.width,this.cv.height),this.shown=[],!this.on)return!1;o.setTransform(s,0,0,s,0,0);let l=this.v,c=pt.uEx.value*.001,h=pt.uSea.value,u=[];for(let g of this.sets.values())for(let _ of g){let f=_.x/100,p=-_.y/100;if((r>(_.max||1e9)||r<(_.min||0))&&_.a<=0){_.vis=!1;continue}(_.gy===void 0||_.gf!==this.epoch)&&(_.gy=Math.max(this.ground(f,p),h),_.gf=this.epoch),l.set(f,_.gy*c+(_.lift||0),p);let v=l.distanceTo(t.position);if(l.applyMatrix4(t.matrixWorldInverse),l.z>-.01){_.a=0;continue}if(l.applyMatrix4(t.projectionMatrix),Math.abs(l.x)>1.12||Math.abs(l.y)>1.12){_.a=0;continue}_.sx=(l.x*.5+.5)*e,_.sy=(.5-l.y*.5)*n,_.dd=v,_.want=!(r>(_.max||1e9)||r<(_.min||0))&&v<Math.max(r*3.2,60)*(_.far||1),u.push(_)}u.sort((g,_)=>(g.r??5)-(_.r??5)||(_.w||0)-(g.w||0)||g.dd-_.dd);let d=[],m=!1;for(let g of u){let _=this.sprite(g),f=g.mark?(g.ms||4.5)*Math.min(1.35,this.scale):0,p=g.sx-_.w/2,v=g.mark?g.sy-f-_.h+2:g.sy-_.h/2,S=g.want;if(S&&!g.force){for(let A of d)if(p<A[2]&&p+_.w>A[0]&&v<A[3]&&v+_.h>A[1]){S=!1;break}}S&&d.push([p+3,v+3,p+_.w-3,g.mark?g.sy+f:v+_.h-3]);let x=S?1:0;if(g.a!==x&&(g.a+=Math.sign(x-g.a)*Math.min(Math.abs(x-g.a),a*5),m=!0),!(g.a<=0)){if(o.globalAlpha=g.a*(g.op||1)*Math.min(1,Math.max(.35,1.5-g.dd/Math.max(r*3.2,60))),g.mark){o.lineWidth=2,o.strokeStyle="rgba(255,253,245,.95)",o.fillStyle=g.mc||"#23282b",o.beginPath();let A=g.sx,E=g.sy;if(g.mark==="peak")o.moveTo(A,E-f*1.25),o.lineTo(A+f*1.15,E+f*.8),o.lineTo(A-f*1.15,E+f*.8),o.closePath();else if(g.mark==="sq")o.rect(A-f,E-f,f*2,f*2);else if(g.mark==="x")o.lineWidth=5,o.moveTo(A-f,E-f),o.lineTo(A+f,E+f),o.moveTo(A+f,E-f),o.lineTo(A-f,E+f),o.stroke(),o.lineWidth=2.6,o.strokeStyle=g.mc;else if(g.mark==="star"){for(let T=0;T<10;T++){let C=T&1?f*.62:f*1.45,y=-Math.PI/2+T*Math.PI/5;o.lineTo(A+Math.cos(y)*C,E+Math.sin(y)*C)}o.closePath()}else o.arc(A,E,f,0,7);o.stroke(),g.mark!=="x"&&o.fill()}o.drawImage(_,p,v,_.w,_.h),g.a>.5&&this.shown.push([p,v,p+_.w,g.mark?g.sy+f+4:v+_.h,g])}}return o.globalAlpha=1,m}at(t,e){for(let n=this.shown.length-1;n>=0;n--){let s=this.shown[n];if(s[4].click!==void 0&&t>=s[0]-3&&t<=s[2]+3&&e>=s[1]-3&&e<=s[3]+3)return s[4]}return null}};var yg=`precision highp float;in vec2 v;out vec4 O;uniform mat4 uInv;uniform vec3 uEye,uFogC,uFogC2,uSun;uniform float uNightK;
vec3 lin(vec3 c){return c*c*(c*.305+.682)+c*.0125;}
vec3 tone(vec3 c){c*=1.22;c=c*(1.+c*.28)/(1.+c*.52);c=pow(max(c,0.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12);return clamp(c+(c-.5)*.10*(1.-abs(c-.5)*2.)*2.,0.,1.);}
void main(){vec4 p=uInv*vec4(v,1.,1.);vec3 d=normalize(p.xyz/p.w-uEye);float h=d.y;vec3 c=lin(uFogC);if(h>-.02){float t=smoothstep(-.02,.55,h);c=mix(c,mix(lin(uFogC2),vec3(.10,.26,.50),uNightK),t);c+=vec3(1.,.85,.6)*pow(max(0.,dot(d,uSun)),220.)*1.4*uNightK;}
  O=vec4(tone(c),1.);}`;function Mg(){let t=new Uint8Array(262144),e=(s,r)=>{let a=new Float32Array(s*s),o=r;for(let l=0;l<s*s;l++)o=o*16807%2147483647,a[l]=o/2147483647;return(l,c)=>{let h=l*s/256,u=c*s/256,d=h|0,m=u|0,g=h-d,_=u-m;g=g*g*(3-2*g),_=_*_*(3-2*_);let f=(p,v)=>a[v%s*s+p%s];return(f(d,m)*(1-g)+f(d+1,m)*g)*(1-_)+(f(d,m+1)*(1-g)+f(d+1,m+1)*g)*_}};for(let s=0;s<4;s++){let r=[e(8,11+s*97),e(16,23+s*89),e(32,37+s*83),e(64,41+s*71),e(128,53+s*61)],a=[.3,.26,.2,.14,.1];for(let o=0;o<256;o++)for(let l=0;l<256;l++){let c=0;for(let h=0;h<5;h++)c+=r[h](l,o)*a[h];t[(o*256+l)*4+s]=Math.max(0,Math.min(255,(c-.5)*1.9*255+127.5))}}let n=new cn(t,256,256);return n.wrapS=n.wrapT=Gi,n.magFilter=Me,n.minFilter=Fe,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}var Za=class{constructor(t,e,n){this.el=t,this.tier=n.tier;let s=Hn[this.tier];this.r=new za({canvas:t,antialias:this.tier!=="low",powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:!!n.keep}),this.r.outputColorSpace=He,this.r.autoClear=!1,this.r.info.autoReset=!1,pt.uNoise.value=Mg();let r=new cn(new Uint8Array([0,0,0,255]),1,1);r.needsUpdate=!0,pt.uNight.value=r,pt.uClim.value=r,this.ter=new Ha(this.r,{base:n.base||"",tier:this.tier,workers:Math.min(3,Math.max(1,(navigator.hardwareConcurrency||4)-2)),onload:()=>{this.lab.epoch=(this.lab.epoch||0)+1,this.wake()}});let a=(o,l)=>Math.max(pt.uSea.value,this.ter.heightAt(o,l))*.001*pt.uEx.value;this.cam=new qa(t,a),this.lab=new Ya(e,(o,l)=>this.ter.heightAt(o,l)),this.lab.epoch=0,this.lab.onfont=()=>this.wake(),this.over=new ln,this.sky=new pe(this.ter.fsq.geometry,new $e({glslVersion:Ye,vertexShader:"in vec3 position;out vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:yg,uniforms:{uInv:{value:new fe},uEye:{value:new k},uFogC:pt.uFogC,uFogC2:pt.uFogC2,uSun:pt.uSun,uNightK:{value:1}},depthTest:!1,depthWrite:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.skyS=new ln,this.skyS.add(this.sky),this.maxPr=s.pr,this.q=1,this.fps=60,this.last=0,this.tasks=new Set,this.idleWater=this.tier!=="low",this.stopLoop=!1,this.ft=[],new ResizeObserver(()=>this.size()).observe(t.parentElement),this.size(),this.tickB=this.tick.bind(this),requestAnimationFrame(this.tickB)}size(){let t=this.el.parentElement,e=t.clientWidth||2,n=t.clientHeight||2;this.W=e,this.H=n,this.pr=Math.min(devicePixelRatio||1,this.maxPr)*this.q,this.r.setPixelRatio(this.pr),this.r.setSize(e,n,!1),this.cam.cam.aspect=e/n;let s=e*this.pr,r=n*this.pr;Kt.res.value.set(s,r),Kt.px.value=this.pr,this.wake()}wake(){this.awake=performance.now()}tick(t){if(this.stopLoop)return;requestAnimationFrame(this.tickB);let e=t-this.last,n=performance.now()-(this.awake||0)<500||this.cam.ptr.size||this.cam.fly||this.cam.key.size;if(!(!n&&e<(this.live?30:this.idleWater&&this.near?48:140))&&!document.hidden&&(this.last=t,this.frame(Math.min(.1,e/1e3)),n&&e<400&&!this.ter.active&&(this.ft.push(e),this.ft.length>45))){let s=[...this.ft].sort((a,o)=>a-o),r=s[22];this.ft=[],this.med=r,r>30&&this.q>.62?(this.q=Math.max(.6,this.q*.86),this.size()):r<18.5&&this.q<1&&(this.up=(this.up||0)+1)>4&&(this.q=Math.min(1,this.q*1.1),this.up=0,this.size())}}frame(t){let e=this.cam;e.exk=pt.uEx.value;let n=e.tick(t);e.apply(),pt.uTime.value=(pt.uTime.value+t)%3600;let s=e.cam;pt.uCam.value.copy(s.position);let r=e.c.d;pt.uFog.value.x=Math.max(150,r*3.4+110),pt.uFog.value.z=(this.haze??1)*(e.c.p>70?.25:.25+.75*(1-(e.c.p-10)/60)),this.near=r<260;for(let o of this.tasks)o(t)===!0&&(n=!0);this.r.info.reset(),this.ter.update(s,this.H*this.pr,e.c)&&(n=!0),this.ter.windows(e.c,r)&&(n=!0);let a=this.r;a.setRenderTarget(null),a.clear(),this.sky.material.uniforms.uInv.value.multiplyMatrices(s.matrixWorld,s.projectionMatrixInverse),this.sky.material.uniforms.uEye.value.copy(s.position),a.render(this.skyS,s),a.render(this.ter.scene,s),a.render(this.over,s),this.lab.draw(s,this.W,this.H,Math.min(devicePixelRatio||1,2),r,t)&&(n=!0),this.onframe&&this.onframe(r),n&&this.wake()}};var xl={\uC11C\uC6B8:"#d9534a",\uC778\uCC9C:"#5a9bb5",\uACBD\uAE30:"#e3b34c",\uAC15\uC6D0:"#7fa65a",\uCDA9\uBD81:"#d58a5b",\uCDA9\uB0A8:"#6fa3a0",\uB300\uC804:"#b0567a",\uC138\uC885:"#e0c56a",\uC804\uBD81:"#8f79b5",\uC804\uB0A8\uAD11\uC8FC:"#79a94f",\uACBD\uBD81:"#6d93c4",\uB300\uAD6C:"#cf6b52",\uC6B8\uC0B0:"#c58ab0",\uBD80\uC0B0:"#4f8f8a",\uACBD\uB0A8:"#dba04a",\uC81C\uC8FC:"#5fae8c"},Sg=["#c9b79a","#b9b6a0","#c4bca6","#b5b0a2"],me=(i,t,e)=>i.querySelectorAll(t).forEach(e),Te=(i,t)=>(i.innerHTML=t,i),te=(i,t,e,n={})=>({t:i,n:i,x:t,y:e,...n}),Ja=(i,t={})=>[...i.sido.map(e=>te(e.s==="\uC804\uB0A8\uAD11\uC8FC"?"\uC804\uB0A8\uAD11\uC8FC":e.s,...e.c,{size:21,r:1,f:"serif",w:e.a>3e3?3:1,min:120,max:e.a<1200?620:1700,click:"",...t})),...t.nk===!1?[]:i.kp.map(e=>te(e.n,...e.c,{size:17,r:3,f:"serif",min:120,max:1e3,cd:"#e9e2cf"}))],Ka=(i,t={})=>i.sgg.map(e=>te(e.n,...e.c,{size:16,r:4,w:e.a/1e3,max:e.a<60?75:e.a<200?190:e.a<450?330:520,...t})),ze=(i,t)=>i.sea.filter(e=>!t||e.r===1).map(e=>te(e.n,e.x,e.y,{f:"water",size:e.r===1?28:18,space:e.r===1?.5:.12,r:e.r===1?0:3,max:e.r===1?2600:e.r===2?800:120,min:e.r===1?160:0})),ja=i=>i.isle.map(t=>te(t.n,t.x,t.y,{size:t.r===1?18:15,r:t.r+1,max:t.r===1?1800:t.r===2?420:150,f:"serif"})),Qa=(i,t={})=>i.peak.map(e=>te(e.n,e.x,e.y,{sub:$t(e.h)+"m",mark:"peak",mc:"#7a4a2a",ms:5,size:e.r===1?18:16,r:e.r+1,w:e.h,max:e.r===1?1700:e.r===2?760:330,click:e.d,info:`\uB192\uC774 ${$t(e.h)}m`,...t})),bg=i=>i.main.map(t=>{let e=t.l.reduce((r,a)=>a.length>r.length?a:r,t.l[0]),n=(e.length>>2)*2,s=/^(압록강|두만강|대동강|한강|낙동강|금강|영산강|섬진강)$/.test(t.n);return te(t.n,e[n],e[n+1],{f:"water",size:s?19:16,r:s?2:4,max:s?1300:420})}),wg=(i,t)=>{let e=i.main.find(n=>n.n===t);return e.l.reduce((n,s)=>s.length>n.length?s:n,e.l[0])},Mh=(i,t)=>{let e=[];for(let r=0;r<i.length;r+=2)e.push([i[r]/100,-i[r+1]/100]);let n=[e[0]],s=0;for(let r=1;r<e.length;r++){let[a,o]=[e[r-1],e[r]],l=Math.hypot(o[0]-a[0],o[1]-a[1]);for(;s+l>=t;){let c=(t-s)/l;a=[a[0]+(o[0]-a[0])*c,a[1]+(o[1]-a[1])*c],n.push(a),l=Math.hypot(o[0]-a[0],o[1]-a[1]),s=0}s+=l}n.push(e[e.length-1]);for(let r=0;r<4;r++)for(let a=1;a<n.length-1;a++)n[a]=[(n[a-1][0]+2*n[a][0]+n[a+1][0])/4,(n[a-1][1]+2*n[a][1]+n[a+1][1])/4];return n};function Eg(i,{bars:t,line:e,bl:n,ll:s,color:r,cl:a,lab:o}){let l=Math.min(2,devicePixelRatio||1),c=i.clientWidth||290,h=210;i.width=c*l,i.height=h*l,i.style.height=h+"px";let u=i.getContext("2d");u.scale(l,l);let d=34,m=34,g=26,_=24,f=(c-d-m)/12,p=h-g-_,v='500 13px "IBM Plex Sans KR",sans-serif';u.font=v,u.fillStyle="#5a5f5c";let S=500,x=-20,A=30;u.strokeStyle="#d9cfb6",u.lineWidth=1;for(let E=0;E<=5;E++){let T=g+p*E/5;u.beginPath(),u.moveTo(d,T+.5),u.lineTo(c-m,T+.5),u.stroke(),u.textAlign="right",u.fillStyle=a,u.fillText(A-10*E,d-6,T+4),u.textAlign="left",u.fillStyle=r,u.fillText(S-100*E,c-m+5,T+4)}u.textAlign="left",u.fillStyle=a,u.fillText("\uAE30\uC628(\u2103)",2,13),u.textAlign="right",u.fillStyle=r,u.fillText("\uAC15\uC218\uB7C9(mm)",c-2,13),u.fillStyle=r,t.forEach((E,T)=>{let C=Math.min(1,E/S)*p;u.fillRect(d+f*T+f*.2,g+p-C,f*.6,C)}),u.strokeStyle=a,u.lineWidth=2.6,u.lineJoin="round",u.beginPath(),e.forEach((E,T)=>u.lineTo(d+f*(T+.5),g+p*(A-E)/(A-x))),u.stroke(),u.fillStyle=a,e.forEach((E,T)=>{u.beginPath(),u.arc(d+f*(T+.5),g+p*(A-E)/(A-x),3.6,0,7),u.fill()}),u.fillStyle="#5a5f5c",u.textAlign="center";for(let E=0;E<12;E++)u.fillText(E+1,d+f*(E+.5),h-7)}var _l=(i,t,e,n,s,r,a)=>`<div class="rng"><label for="${i}">${t}</label><output id="${i}O">${a(r)}</output><input id="${i}" type="range" min="${e}" max="${n}" step="${s}" value="${r}"></div>`,ii=i=>Ys.setStyle(Ys.userStyle&&["sat","land"].includes(i)&&["sat","land","relief","night"].includes(Ys.userStyle)?Ys.userStyle:i);var Zs=[{id:"land",n:"\uAD6D\uD1A0",title:"\uC6B0\uB9AC \uAD6D\uD1A0",color:"#2f6f9f",subs:[{n:"\uC704\uCE58",go:async(i,t,e)=>{ii("sat"),t.season(!0,7),t.view({x:20,z:-10,d:1900,p:72}),Te(i,'<p>\uC6B0\uB9AC \uAD6D\uD1A0\uB294 \uC544\uC2DC\uC544 \uB300\uB959\uC758 \uB3D9\uCABD \uB05D\uC5D0 \uC788\uB2E4. \uBD81\uCABD\uC740 \uB300\uB959\uACFC \uC774\uC5B4\uC9C0\uACE0, \uB3D9\uCABD\uACFC \uC11C\uCABD\uACFC \uB0A8\uCABD\uC740 \uBC14\uB2E4\uB85C \uB458\uB7EC\uC2F8\uC5EC \uC788\uB2E4.</p><p>\uC774\uB807\uAC8C \uC138 \uBA74\uC774 \uBC14\uB2E4\uC778 \uB545\uC744 <b>\uBC18\uB3C4</b>\uB77C\uACE0 \uD55C\uB2E4.</p><h2>\uAD6D\uD1A0\uC758 \uB124 \uB05D</h2><ul class="rows" id="ex"></ul><button class="act" id="fly">\uB124 \uB05D\uC744 \uCC28\uB840\uB85C \uB0A0\uC544\uAC00\uAE30</button><p class="note">\uB124 \uB05D\uC758 \uACBD\uC704\uB3C4\uB294 \uAD6D\uD1A0\uC9C0\uB9AC\uC815\uBCF4\uC6D0 \uC790\uB8CC\uB97C \uB530\uB978\uB2E4. \uC9C0\uB3C4\uB97C \uB204\uB974\uBA74 \uADF8 \uC790\uB9AC\uC758 \uB192\uC774\uC640 \uACBD\uC704\uB3C4\uAC00 \uB098\uC628\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place")]);if(!e())return;t.showLines({nation:1}),t.S.lab.set("s",[...ze(s),...ja(s).filter(o=>!/마라도|독도|비단섬/.test(o.t)),...s.peak.filter(o=>o.r===1).map(o=>te(o.n,o.x,o.y,{sub:$t(o.h)+"m",mark:"peak",mc:"#fff",size:16,r:3,max:900,click:o.d}))]),t.S.lab.set("n",[te("\uB300\uD55C\uBBFC\uAD6D",4500,-14500,{f:"serif",size:30,space:.3,r:0,min:500}),te("\uC911\uAD6D",-52e3,32e3,{f:"serif",size:24,space:.4,r:1,min:350}),te("\uC77C\uBCF8",45e3,-42e3,{f:"serif",size:24,space:.4,r:1,min:350}),te("\uB7EC\uC2DC\uC544",5e4,62e3,{f:"serif",size:22,space:.3,r:1,min:350})]),t.S.lab.set("e",s.ext.map(o=>te(o.n,o.x,o.y,{sub:o.t,mark:"dot",mc:"#e8543a",size:18,r:0,ms:6,force:1,click:o.d,info:o.t})));let r={"\uB3D9\uCABD \uB05D":{d:9,p:24,h:-30},"\uC11C\uCABD \uB05D":{d:40,p:40,h:0},"\uB0A8\uCABD \uB05D":{d:16,p:26,h:-20},"\uBD81\uCABD \uB05D":{d:60,p:40,h:10}},a=(o,l)=>{t.at(o,r[o.n].d,r[o.n].h,r[o.n].p,l),t.pop({n:o.n+", "+o.d,d:o.t,x:o.x,y:o.y})};for(let o of s.ext){let l=xe(`<li><button><i class="rd" style="--k:#e8543a"></i><b>${o.n}<br>${o.d}</b><span>${o.t.replace("\uB3D9\uACBD ","\uB3D9\uACBD ").replace("\uBD81\uC704 ","\uBD81\uC704 ")}</span></button></li>`);l.firstChild.onclick=()=>a(o),Z("#ex",i).append(l)}Z("#fly",i).onclick=()=>{let o=0,l=()=>{e()&&(o<4?(a(s.ext[o++],2600),setTimeout(l,6800)):t.view({x:20,z:-10,d:1900,p:72},2600))};l()}}},{n:"\uC601\uC5ED",go:async(i,t,e)=>{ii("sat"),t.season(!0,7),t.view({x:40,z:200,d:1050,p:64}),Te(i,'<p>\uD55C \uB098\uB77C\uC758 \uD798\uC774 \uBBF8\uCE58\uB294 \uACF3\uC744 <b>\uC601\uC5ED</b>\uC774\uB77C\uACE0 \uD55C\uB2E4. \uC601\uC5ED\uC740 \uC601\uD1A0, \uC601\uD574, \uC601\uACF5\uC73C\uB85C \uC774\uB8E8\uC5B4\uC9C4\uB2E4.</p><div class="key"><div><i style="background:#e8c04a"></i>\uC601\uD1A0: \uB545</div><div><i style="background:#58b7e8"></i>\uC601\uD574: \uB545\uC5D0 \uC787\uB2FF\uC740 \uBC14\uB2E4</div><div><i style="background:linear-gradient(#dff1fb,#9ecbe6)"></i>\uC601\uACF5: \uC601\uD1A0\uC640 \uC601\uD574 \uC704\uC758 \uD558\uB298</div></div><p>\uC601\uD574\uB294 \uBCF4\uD1B5 \uBC14\uB2F7\uAC00\uC5D0\uC11C <b>12\uD574\uB9AC</b>(\uC57D 22km)\uAE4C\uC9C0\uB2E4. \uC11C\uD574\uC548\uACFC \uB0A8\uD574\uC548\uC740 \uC12C\uC774 \uB9CE\uC544\uC11C, \uAC00\uC7A5 \uBC14\uAE65 \uC12C\uC744 \uC774\uC740 \uC120\uC5D0\uC11C\uBD80\uD130 \uC7B0\uB2E4.</p><div class="two"><button class="act alt" data-k="d">\uB3C5\uB3C4\uC758 \uC601\uD574</button><button class="act alt" data-k="w">\uC11C\uD574\uC548 \uC12C\uB4E4</button></div><p>\uB0A8\uD55C \uB545\uC740 \uC57D 10\uB9CC km\xB2, \uB0A8\uD55C\uACFC \uBD81\uD55C\uC744 \uB354\uD558\uBA74 \uC57D 22\uB9CC km\xB2\uB2E4.</p><p class="note">\uC601\uD574\uC758 \uBAA8\uC591\uC740 \uC624\uBC84\uCD94\uC5B4 \uC9C0\uB3C4(2026\uB144 12\uC6D4)\uB97C \uC37C\uB2E4. \uBD81\uD55C\uC758 \uC601\uD574\uB294 \uC5B4\uB9BC\uC774\uB2E4.</p>');let[n,s,r]=await Promise.all([t.base(),t.need("place"),t.need("nation")]);e()&&(t.fill("sea",()=>new xn([...r.sea.KR.map(a=>({r:[a],k:"KR"})),...r.sea.KP.map(a=>({r:[a],k:"KP"}))])),t.line("mari",()=>new Kt(r.mari,{color:"#a9dcf5",width:2.2,dash:[9,5.5,300],flat:!0,lift:.004})),t.to("fs",pt.uFillSea,1,3),t.showFill("sea",a=>a.k==="KR"?["#4fb4ea",.5]:["#8fb3c5",.36],"sido",a=>a.s?["#ecc04a",.5]:["#cdbf94",.36]),t.showLines({nation:1,mari:1}),t.S.lab.set("s",[...ze(s),...ja(s)]),me(i,"[data-k]",a=>a.onclick=()=>a.dataset.k==="d"?t.at(s.isle.find(o=>o.n==="\uB3C5\uB3C4"),110,0,48):t.at({x:-14e3,y:-34e3},330,0,55)))}},{n:"\uBC24 \uBD88\uBE5B",go:async(i,t,e)=>{t.setStyle("night"),t.view({x:10,z:20,d:1060,p:66}),Te(i,'<p>\uC778\uACF5\uC704\uC131\uC774 \uBC24\uC5D0 \uCC0D\uC740 \uD55C\uBC18\uB3C4\uB2E4. \uC0AC\uB78C\uC774 \uB9CE\uC774 \uC0B4\uACE0 \uACF5\uC7A5\uC774 \uB9CE\uC740 \uACF3\uC77C\uC218\uB85D \uBC1D\uB2E4.</p><p>\uC218\uB3C4\uAD8C\uACFC \uBD80\uC0B0 \uB458\uB808\uAC00 \uAC00\uC7A5 \uBC1D\uB2E4. \uD734\uC804\uC120 \uBD81\uCABD\uC740 \uD3C9\uC591\uC744 \uBE7C\uBA74 \uAC70\uC758 \uC5B4\uB461\uB2E4. \uD734\uC804\uC120\uC740 \uCCA0\uCC45\uC744 \uB530\uB77C \uCF20 \uBD88\uBE5B \uB54C\uBB38\uC5D0 \uD55C \uC904\uB85C \uC774\uC5B4\uC838 \uBCF4\uC778\uB2E4.</p><div class="two"><button class="act alt" data-k="s">\uC218\uB3C4\uAD8C</button><button class="act alt" data-k="d">\uD734\uC804\uC120</button><button class="act alt" data-k="p">\uD3C9\uC591</button><button class="act alt" data-k="b">\uBD80\uC0B0</button></div><h2>\uC0DD\uAC01\uD574 \uBCF4\uAE30</h2><p>\uB0A8\uD55C\uACFC \uBD81\uD55C\uC758 \uBC24 \uBC1D\uAE30\uB294 \uC65C \uC774\uB807\uAC8C \uB2E4\uB97C\uAE4C? \uC778\uAD6C \uB2E8\uC6D0\uC758 3D \uAE30\uB465\uACFC \uACAC\uC8FC\uC5B4 \uBCF4\uC790.</p><p class="note">\uBBF8\uAD6D \uD574\uC591\uB300\uAE30\uCCAD \uC704\uC131(VIIRS)\uC774 2025\uB144 10\uC6D4\uBD80\uD130 12\uC6D4\uAE4C\uC9C0 \uCC0D\uC740 \uC0AC\uC9C4\uC5D0\uC11C \uAD6C\uB984\uC744 \uBE7C\uACE0 \uD569\uCCE4\uB2E4. \uD55C \uC810\uC758 \uD06C\uAE30\uB294 \uC57D 1km\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place")]);if(!e())return;t.S.lab.set("s",[...ze(s,1),...n.sido.filter(a=>/서울|부산|대구|대전|제주/.test(a.s)).map(a=>te(a.s,...a.c,{f:"serif",size:18,r:1})),te("\uD3C9\uC591",-15100,11700,{f:"serif",size:18,r:1})]);let r={s:{x:-45,z:40,d:170,p:40},d:{x:20,z:-30,d:330,p:38,h:-15},p:{x:-151,z:-117,d:180,p:45},b:{x:135,z:310,d:170,p:42}};me(i,"[data-k]",a=>a.onclick=()=>t.view(r[a.dataset.k]))}}]},{id:"relief",n:"\uC9C0\uD615",title:"\uC6B0\uB9AC\uB098\uB77C\uC758 \uC9C0\uD615",color:"#567a35",subs:[{n:"\uC0B0\uB9E5",go:async(i,t,e)=>{t.setStyle("relief"),t.view({x:20,z:0,d:1650,p:66}),Te(i,'<p>\uC6B0\uB9AC\uB098\uB77C\uB294 \uB545\uC758 \uC57D 70%\uAC00 \uC0B0\uC774\uB2E4. \uB192\uC740 \uC0B0\uC740 \uBD81\uCABD\uACFC \uB3D9\uCABD\uC5D0 \uB9CE\uB2E4. \uADF8\uB798\uC11C \uB545\uC774 <b>\uB3D9\uCABD\uC740 \uB192\uACE0 \uC11C\uCABD\uC740 \uB0AE\uB2E4</b>.</p><button class="act" id="cut">\uC11C\uCABD\uC5D0\uC11C \uB3D9\uCABD\uC73C\uB85C \uC798\uB77C \uBCF4\uAE30</button><h2>\uC0B0\uB9E5</h2><ul class="rows" id="rg"></ul><p class="note">\uC0B0\uB9E5\uC740 \uC5EC\uB7EC \uC0B0\uC774 \uC904\uC9C0\uC5B4 \uC120 \uBAA8\uC591\uC744 \uD06C\uAC8C \uBB36\uC740 \uC774\uB984\uC774\uB2E4. \uAD50\uACFC\uC11C\uC5D0 \uB098\uC624\uB294 \uC774\uB984\uC744 \uB530\uB974\uACE0, \uC120\uC740 \uBD09\uC6B0\uB9AC\uC640 \uBD09\uC6B0\uB9AC \uC0AC\uC774\uC758 \uB192\uC740 \uACF3\uC744 \uCEF4\uD4E8\uD130\uB85C \uC774\uC5B4 \uADF8\uB838\uB2E4. \uC5B4\uB9BC\uD55C \uC790\uB9AC\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place"),t.rivers()]);if(!e())return;for(let a of s.range)t.line("rg"+a.n,()=>new Kt([a.l],{color:"#8c3b1f",width:a.r===1?7:5,alpha:.8,lift:.02,smooth:2}));let r=a=>t.showLines({river:.55,nation:.8,...Object.fromEntries(s.range.map(o=>["rg"+o.n,!a||o.n===a?1:.25]))});r(),t.S.lab.set("p",[...ze(s,1),...Qa(s).filter(a=>a.r<=3)]),t.S.lab.set("r",s.range.map(a=>{let o=(a.l.length>>2)*2;return te(a.n,a.l[o],a.l[o+1],{size:a.r===1?21:18,f:"serif",c:"#6d2a12",r:a.r===1?-1:1,max:1700})}));for(let a of s.range){let o=xe(`<li><button aria-pressed="false"><i style="--k:#8c3b1f"></i><b>${a.n}</b></button></li>`);o.firstChild.onclick=()=>{me(i,"#rg button",c=>c.setAttribute("aria-pressed",c===o.firstChild)),r(a.n);let l=(a.l.length>>2)*2;t.at({x:a.l[l],y:a.l[l+1]},a.r===1?520:330,0,46)},Z("#rg",i).append(o)}Z("#cut",i).onclick=()=>t.tools.profile([-150,30],[165,30],"\uC11C\uCABD \uBC14\uB2E4\uC5D0\uC11C \uB3D9\uCABD \uBC14\uB2E4\uAE4C\uC9C0")}},{n:"\uAC15\uACFC \uD3C9\uC57C",go:async(i,t,e)=>{t.setStyle(t.userStyle==="sat"?"sat":"relief"),t.view({x:10,z:90,d:1300,p:62}),Te(i,'<p>\uD070 \uAC15\uC740 \uB300\uBD80\uBD84 \uB3D9\uCABD \uC0B0\uC9C0\uC5D0\uC11C \uC2DC\uC791\uD574 \uC11C\uCABD\uACFC \uB0A8\uCABD \uBC14\uB2E4\uB85C \uD758\uB7EC\uAC04\uB2E4. \uB3D9\uD574\uB85C \uD750\uB974\uB294 \uAC15\uC740 \uC9E7\uACE0 \uBB3C\uC0B4\uC774 \uBE60\uB974\uB2E4.</p><p>\uAC15 \uD558\uB958\uC5D0\uB294 \uAC15\uBB3C\uC774 \uC2E4\uC5B4 \uC628 \uD759\uC774 \uC313\uC5EC \uB113\uC740 <b>\uD3C9\uC57C</b>\uAC00 \uC0DD\uACBC\uB2E4.</p><h2>\uD070 \uAC15</h2><ul class="rows" id="rv"></ul><h2>\uD3C9\uC57C</h2><ul class="rows" id="pl"></ul><p class="note">\uAC15\uC904\uAE30\uC640 \uC774\uB984\uC740 \uC624\uD508\uC2A4\uD2B8\uB9AC\uD2B8\uB9F5 \uC790\uB8CC\uB2E4. \uD3C9\uC57C\uC758 \uC790\uB9AC\uB294 \uC5B4\uB9BC\uC774\uB2E4.</p>');let[n,s,r]=await Promise.all([t.base(),t.need("place"),t.rivers()]);if(!e())return;t.showLines({river:1,river2:.9,river3:.6,nation:.7}),t.S.lab.set("s",[...ze(s,1),...bg(r)]),t.S.lab.set("p",s.plain.map(o=>te(o.n,o.x,o.y,{size:18,f:"serif",c:"#3f5a1c",cd:"#eaf7c8",r:2,max:1200,click:o.d})));let a={\uD55C\uAC15:"\uAC15\uC6D0\uC758 \uC0B0\uC5D0\uC11C \uC2DC\uC791\uD574 \uC11C\uC6B8\uC744 \uC9C0\uB098 \uD669\uD574\uB85C \uD750\uB978\uB2E4.",\uB099\uB3D9\uAC15:"\uC601\uB0A8 \uC9C0\uBC29\uC744 \uC9C0\uB098 \uB0A8\uD574\uB85C \uD750\uB978\uB2E4. \uB0A8\uD55C\uC5D0\uC11C \uAC00\uC7A5 \uAE34 \uAC15\uC774\uB2E4.",\uAE08\uAC15:"\uC804\uBD81 \uC7A5\uC218\uC5D0\uC11C \uC2DC\uC791\uD574 \uCDA9\uCCAD \uC9C0\uBC29\uC744 \uC9C0\uB098 \uD669\uD574\uB85C \uD750\uB978\uB2E4.",\uC601\uC0B0\uAC15:"\uC804\uB0A8\uC758 \uB4E4\uC744 \uC801\uC2DC\uACE0 \uD669\uD574\uB85C \uD750\uB978\uB2E4.",\uC12C\uC9C4\uAC15:"\uC804\uBD81\uACFC \uC804\uB0A8, \uACBD\uB0A8\uC744 \uC9C0\uB098 \uB0A8\uD574\uB85C \uD750\uB978\uB2E4.",\uC555\uB85D\uAC15:"\uBC31\uB450\uC0B0\uC5D0\uC11C \uC2DC\uC791\uD574 \uD669\uD574\uB85C \uD750\uB978\uB2E4. \uD55C\uBC18\uB3C4\uC5D0\uC11C \uAC00\uC7A5 \uAE34 \uAC15\uC774\uB2E4.",\uB450\uB9CC\uAC15:"\uBC31\uB450\uC0B0\uC5D0\uC11C \uC2DC\uC791\uD574 \uB3D9\uD574\uB85C \uD750\uB978\uB2E4.",\uB300\uB3D9\uAC15:"\uD3C9\uC591\uC744 \uC9C0\uB098 \uD669\uD574\uB85C \uD750\uB978\uB2E4."};for(let o in a){let l=xe(`<li><button><i class="rd" style="--k:#3f9fd6"></i><b>${o}</b><span>\uBB3C\uAE38 \uB530\uB77C\uAC00\uAE30</span></button></li>`);l.firstChild.onclick=()=>{t.say(o+". "+a[o],5200),t.tools.fly(Mh(wg(r,o),2.2),{d:46,p:33,sec:o==="\uC601\uC0B0\uAC15"?26:42,name:o})},Z("#rv",i).append(l)}for(let o of s.plain){let l=xe(`<li><button><i style="--k:#8fb04a"></i><b>${o.n}</b></button></li>`);l.firstChild.onclick=()=>{t.at(o,95,0,40),t.pop({n:o.n,d:o.d,x:o.x,y:o.y})},Z("#pl",i).append(l)}}},{n:"\uC0B0",go:async(i,t,e)=>{ii("sat"),t.season(!0,7),t.view({x:20,z:180,d:980,p:54}),Te(i,'<p>\uC0B0 \uC774\uB984\uC744 \uB204\uB974\uBA74 \uADF8 \uC0B0 \uC55E\uC73C\uB85C \uB0A0\uC544\uAC04\uB2E4. \uB458\uB808\uB97C \uB3CC\uBA70 \uBAA8\uC591\uC744 \uC0B4\uD3B4\uBCF4\uC790.</p><button class="act" id="bd">\uBC31\uB450\uB300\uAC04 \uB530\uB77C \uB0A0\uAE30</button><p>\uBC31\uB450\uB300\uAC04\uC740 \uBC31\uB450\uC0B0\uC5D0\uC11C \uC9C0\uB9AC\uC0B0\uAE4C\uC9C0 \uC774\uC5B4\uC9C0\uB294 \uD070 \uC0B0\uC904\uAE30\uB2E4. \uBB3C\uC744 \uAC74\uB108\uC9C0 \uC54A\uACE0 \uC0B0\uB4F1\uC131\uC774\uB85C\uB9CC \uC774\uC5B4\uC9C4\uB2E4.</p><div class="bars" id="cmp"></div><h2>\uC0B0 \uCC3E\uC544\uAC00\uAE30</h2><ul class="rows" id="pk"></ul><p class="note">\uB192\uC774\uB294 \uAD6D\uD1A0\uC9C0\uB9AC\uC815\uBCF4\uC6D0\uACFC \uC0B0\uB9BC\uCCAD\uC5D0\uC11C \uC4F0\uB294 \uAC12\uC774\uB2E4. \uB545 \uBAA8\uC591\uC740 \uC704\uC131\uC73C\uB85C \uC7B0 30m \uAC04\uACA9 \uB192\uC774 \uC790\uB8CC\uB77C\uC11C \uBFB0\uC871\uD55C \uBD09\uC6B0\uB9AC\uB294 \uC870\uAE08 \uB0AE\uAC8C \uBCF4\uC778\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place")]);if(e()){t.S.lab.set("s",[...ze(s),...Qa(s)]),t.line("bd",()=>new Kt([s.baekdu],{color:"#ffd45c",width:4.5,lift:.02,smooth:2})),t.showLines({nation:.6,bd:0});for(let r of[...s.peak].sort((a,o)=>o.h-a.h)){let a=xe(`<li><button><i style="--k:#8c6a3f"></i><b>${r.n}</b><span>${$t(r.h)}m</span></button></li>`);a.firstChild.onclick=()=>{let o=(r.x*7+r.y*3)%80-40;t.at(r,r.h>1300?20:11,o,24),t.pop({n:r.n,d:r.d,s:`\uB192\uC774 ${$t(r.h)}m`,x:r.x,y:r.y})},Z("#pk",i).append(a)}Z("#cmp",i).innerHTML=["\uBC31\uB450\uC0B0","\uD55C\uB77C\uC0B0","\uC9C0\uB9AC\uC0B0","\uC124\uC545\uC0B0"].map(r=>{let a=s.peak.find(o=>o.n===r);return`<div><b>${r}</b><u style="width:${a.h/2744*100}%"></u></div>`}).join(""),Z("#bd",i).onclick=()=>{t.showLines({nation:.6,bd:1}),t.tools.fly(Mh(s.baekdu,2.4),{d:62,p:30,sec:100,name:"\uBC31\uB450\uB300\uAC04",end:()=>t.at(s.peak.find(r=>r.n==="\uC9C0\uB9AC\uC0B0"),30,-20,24)})}}}},{n:"\uBC14\uB2F7\uAC00",go:async(i,t,e)=>{ii("sat"),t.season(!0,7),t.view({x:20,z:225,d:930,p:60}),Te(i,'<p>\uC6B0\uB9AC\uB098\uB77C \uC138 \uBC14\uB2E4\uC758 \uBC14\uB2F7\uAC00\uB294 \uBAA8\uC2B5\uC774 \uC11C\uB85C \uB2E4\uB974\uB2E4.</p><ul class="rows" id="co"></ul><p class="note">\uBC14\uB2E4 \uAE4A\uC774\uB294 \uC5EC\uB7EC \uB098\uB77C\uAC00 \uD568\uAED8 \uB9CC\uB4E0 \uBC14\uB2E4 \uBC11 \uC9C0\uD615 \uC790\uB8CC\uB97C \uC37C\uB2E4. \uC595\uC740 \uBC14\uB2E4\uB294 \uC5B4\uB9BC\uC774\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place")]);if(!e())return;t.S.lab.set("s",[...ze(s),...ja(s)]);let r=[["\uB3D9\uD574\uC548","\uBC14\uB2F7\uAC00\uAC00 \uBC0B\uBC0B\uD558\uACE0 \uBAA8\uB798\uBC2D\uC774 \uB9CE\uB2E4. \uBC14\uB2E4\uAC00 \uAC11\uC790\uAE30 \uAE4A\uC5B4\uC9C4\uB2E4.",128.93,37.85,60,-40,30],["\uC11C\uD574\uC548","\uBC14\uB2F7\uAC00\uAC00 \uAD6C\uBD88\uAD6C\uBD88\uD558\uACE0 \uAC2F\uBC8C\uC774 \uB113\uB2E4. \uBC14\uB2E4\uAC00 \uC595\uACE0 \uBC00\uBB3C\uACFC \uC370\uBB3C\uC758 \uCC28\uC774\uAC00 \uD06C\uB2E4.",126.3,36.75,95,10,40],["\uB0A8\uD574\uC548","\uC12C\uC774 \uC544\uC8FC \uB9CE\uC544 \uB2E4\uB3C4\uD574\uB77C\uACE0 \uBD80\uB978\uB2E4. \uBC14\uB2F7\uAC00\uAC00 \uAC00\uC7A5 \uBCF5\uC7A1\uD558\uB2E4.",128.25,34.8,90,0,38],["\uC21C\uCC9C\uB9CC","\uAC2F\uBC8C\uACFC \uAC08\uB300\uBC2D\uC774 \uB113\uAC8C \uD3BC\uCCD0\uC9C4 \uACF3\uC774\uB2E4.",127.5,34.84,16,0,30],["\uC0C8\uB9CC\uAE08","\uBC14\uB2E4\uB97C \uB9C9\uC544 \uB545\uC73C\uB85C \uBC14\uAFB8\uACE0 \uC788\uB294 \uACF3\uC774\uB2E4.",126.6,35.78,52,20,38],["\uB099\uB3D9\uAC15 \uD558\uAD6C","\uAC15\uC774 \uD759\uC744 \uC313\uC544 \uC0BC\uAC01\uC8FC\uB97C \uB9CC\uB4E0 \uACF3\uC774\uB2E4.",128.93,35.1,26,0,36],["\uC131\uC0B0 \uC77C\uCD9C\uBD09","\uBC14\uB2F7\uC18D\uC5D0\uC11C \uD654\uC0B0\uC774 \uD130\uC838 \uB9CC\uB4E4\uC5B4\uC9C4 \uACF3\uC774\uB2E4.",126.94,33.458,7,-40,24],["\uC6B8\uB989\uB3C4\uC640 \uB3C5\uB3C4","\uB3D9\uD574 \uAE4A\uC740 \uBC14\uB2E4\uC5D0\uC11C \uC19F\uC740 \uD654\uC0B0\uC12C\uC774\uB2E4.",130.87,37.49,26,30,26],["\uC601\uC6D4 \uB3D9\uAC15","\uAC15\uC774 \uC0B0 \uC0AC\uC774\uB97C \uAD7D\uC774\uCCD0 \uD750\uB974\uBA70 \uB9CC\uB4E0 \uACE8\uC9DC\uAE30\uB2E4.",128.5,37.2,18,0,34]];for(let[a,o,l,c,h,u,d]of r){let m=xe(`<li><button><i class="rd" style="--k:#2f8fb0"></i><b>${a}</b></button></li>`);m.firstChild.onclick=()=>{let g=t.tools.xy(l,c);t.at(g,h,u,d),t.pop({n:a,d:o,...g})},Z("#co",i).append(m)}}}]},{id:"climate",n:"\uAE30\uD6C4",title:"\uC6B0\uB9AC\uB098\uB77C\uC758 \uAE30\uD6C4",color:"#c26a21",subs:[{n:"\uAE30\uC628",go:(i,t,e)=>Sh(i,t,e,"temp")},{n:"\uAC15\uC218\uB7C9",go:(i,t,e)=>Sh(i,t,e,"rain")},{n:"\uC0AC\uACC4\uC808",go:async(i,t,e)=>{t.setStyle("sat"),t.season(!0,4),t.view({x:20,z:210,d:960,p:58}),Te(i,`<p>\uC6B0\uB9AC\uB098\uB77C\uB294 \uBD04, \uC5EC\uB984, \uAC00\uC744, \uACA8\uC6B8\uC774 \uB69C\uB837\uD558\uB2E4. \uB2EC\uC744 \uC62E\uAE30\uBA70 \uC232\uACFC \uB17C\uBC2D\uC758 \uC0C9\uC774 \uC5B4\uB5BB\uAC8C \uBC14\uB00C\uB294\uC9C0 \uBCF4\uC790.</p>${_l("mo","\uB2EC",1,12,1,4,c=>c+"\uC6D4")}<button class="act" id="pl">\uD55C \uD574\uB97C \uC774\uC5B4 \uBCF4\uAE30</button><p id="se"></p><h2>\uAC00\uAE4C\uC774 \uAC00 \uBCF4\uAE30</h2><div class="chips"><button data-k="0">\uC124\uC545\uC0B0</button><button data-k="1">\uC9C0\uB9AC\uC0B0</button><button data-k="2">\uD638\uB0A8\uD3C9\uC57C</button><button data-k="3">\uD55C\uB77C\uC0B0</button><button data-k="4">\uB300\uAD00\uB839</button></div><p class="note">\uC704\uC131\uC0AC\uC9C4 \uC704\uC5D0 \uC232, \uB17C\uBC2D, \uAE30\uC628 \uC790\uB8CC\uB85C \uC0C9\uC744 \uB2E4\uC2DC \uC785\uD78C \uADF8\uB9BC\uC774\uB2E4. \uADF8 \uB2EC\uC5D0 \uCC0D\uC740 \uC0AC\uC9C4\uC740 \uC544\uB2C8\uB2E4. \uB208\uC740 \uAE30\uC628\uC774 \uC601\uD558\uC778 \uACF3\uC5D0 \uC5B4\uB9BC\uD574\uC11C \uADF8\uB838\uB2E4.</p>`);let[n,s]=await Promise.all([t.base(),t.need("place"),t.climate()]);if(!e())return;t.S.lab.set("s",[...ze(s,1),...Qa(s).filter(c=>c.r<=3),...Ja(n,{nk:!1})]),t.showLines({nation:.6});let r=["","\uACA8\uC6B8","\uACA8\uC6B8","\uBD04","\uBD04","\uBD04","\uC5EC\uB984","\uC5EC\uB984","\uC5EC\uB984","\uAC00\uC744","\uAC00\uC744","\uAC00\uC744","\uACA8\uC6B8"],a={\uBD04:"\uC0B0 \uC544\uB798\uBD80\uD130 \uC0C8\uC78E\uC774 \uB3CB\uB294\uB2E4. \uB17C\uC5D0 \uBB3C\uC744 \uB304\uB2E4.",\uC5EC\uB984:"\uB365\uACE0 \uBE44\uAC00 \uB9CE\uC774 \uC628\uB2E4. \uC232\uACFC \uB17C\uC774 \uC9D9\uC740 \uCD08\uB85D\uC774\uB2E4.",\uAC00\uC744:"\uBD81\uCABD\uACFC \uB192\uC740 \uC0B0\uBD80\uD130 \uB2E8\uD48D\uC774 \uB4E0\uB2E4. \uB17C\uC774 \uB204\uB807\uAC8C \uC775\uB294\uB2E4.",\uACA8\uC6B8:"\uCDA5\uACE0 \uAC74\uC870\uD558\uB2E4. \uBD81\uCABD\uACFC \uB192\uC740 \uC0B0\uC5D0\uB294 \uB208\uC774 \uC313\uC778\uB2E4."},o=(c,h)=>{let u=Math.round(c)||12;Z("#mo",i).value=u,Z("#moO",i).textContent=u+"\uC6D4",Z("#se",i).textContent=r[u]+". "+a[r[u]],h||t.month(c-.5)};o(4),Z("#mo",i).oninput=c=>{t.play=null,Z("#pl",i).textContent="\uD55C \uD574\uB97C \uC774\uC5B4 \uBCF4\uAE30",o(+c.target.value)},Z("#pl",i).onclick=()=>{if(t.play){t.play=null,Z("#pl",i).textContent="\uD55C \uD574\uB97C \uC774\uC5B4 \uBCF4\uAE30";return}Z("#pl",i).textContent="\uBA48\uCD94\uAE30";let c=+Z("#mo",i).value;t.play=h=>(c+=h*.85,c>12.5&&(c-=12),pt.uMonth.value=(c-.5+12)%12,o(c,1),!0)};let l=[[128.465,38.119,24,-50,24],[127.731,35.337,28,10,24],[126.86,35.8,60,0,34],[126.529,33.361,42,0,26],[128.73,37.7,30,-60,26]];me(i,"[data-k]",c=>c.onclick=()=>{let[h,u,d,m,g]=l[c.dataset.k];t.at(t.tools.xy(h,u),d,m,g)})}},{n:"\uACC4\uC808\uD48D",go:async(i,t,e)=>{t.setStyle("sat"),t.season(!0,.5),t.view({x:10,z:-10,d:1350,p:60}),Te(i,'<p>\uC6B0\uB9AC\uB098\uB77C\uB294 \uACC4\uC808\uC5D0 \uB530\uB77C \uBC14\uB78C\uC774 \uBD80\uB294 \uCABD\uC774 \uB2EC\uB77C\uC9C4\uB2E4. \uC774\uB7F0 \uBC14\uB78C\uC744 <b>\uACC4\uC808\uD48D</b>\uC774\uB77C\uACE0 \uD55C\uB2E4.</p><div class="chips"><button data-k="w" aria-pressed="true">\uACA8\uC6B8</button><button data-k="s" aria-pressed="false">\uC5EC\uB984</button></div><p id="wt"></p><h2>\uC0DD\uAC01\uD574 \uBCF4\uAE30</h2><p>\uACA8\uC6B8\uC5D0 \uC601\uB3D9 \uC9C0\uBC29(\uAC15\uB989)\uC774 \uC601\uC11C \uC9C0\uBC29(\uCD98\uCC9C)\uBCF4\uB2E4 \uB530\uB73B\uD55C \uAE4C\uB2ED\uC740 \uBB34\uC5C7\uC77C\uAE4C? \uD0DC\uBC31\uC0B0\uB9E5\uACFC \uB3D9\uD574\uB97C \uCC3E\uC544\uBCF4\uC790.</p><p class="note">\uD770 \uC904\uC740 \uBC14\uB78C\uC758 \uBC29\uD5A5\uC744 \uC54C\uB824 \uC8FC\uB294 \uADF8\uB9BC\uC774\uB2E4. \uC2E4\uC81C\uB85C \uC7B0 \uBC14\uB78C\uC740 \uC544\uB2C8\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place")]);if(!e())return;t.S.lab.set("s",[...ze(s,1),te("\uC2DC\uBCA0\uB9AC\uC544 \uCABD",-52e3,72e3,{f:"serif",size:22,r:0,min:500}),te("\uD0DC\uD3C9\uC591 \uCABD",52e3,-58e3,{f:"serif",size:22,r:0,min:500})]),t.showLines({nation:.6});let r=a=>{me(i,"[data-k]",l=>l.setAttribute("aria-pressed",l.dataset.k===a));let o=a==="w";t.wind(!0,o?[1,.95]:[-.55,-1]),t.month(o?.5:7),Z("#wt",i).textContent=o?"\uACA8\uC6B8\uC5D0\uB294 \uBD81\uC11C\uCABD \uB300\uB959\uC5D0\uC11C \uCC28\uAC11\uACE0 \uBA54\uB9C8\uB978 \uBC14\uB78C\uC774 \uBD88\uC5B4\uC628\uB2E4. \uADF8\uB798\uC11C \uCDA5\uACE0 \uB208\uC774\uB098 \uBE44\uAC00 \uC801\uB2E4.":"\uC5EC\uB984\uC5D0\uB294 \uB0A8\uB3D9\uCABD\uACFC \uB0A8\uC11C\uCABD \uBC14\uB2E4\uC5D0\uC11C \uB365\uACE0 \uCD95\uCD95\uD55C \uBC14\uB78C\uC774 \uBD88\uC5B4\uC628\uB2E4. \uADF8\uB798\uC11C \uB365\uACE0 \uBE44\uAC00 \uB9CE\uB2E4."};r("w"),me(i,"[data-k]",a=>a.onclick=()=>r(a.dataset.k))}}]},{id:"region",n:"\uC6B0\uB9AC \uACE0\uC7A5",title:"\uD589\uC815\uAD6C\uC5ED",color:"#a23f58",subs:[{n:"\uC2DC\xB7\uB3C4",go:async(i,t,e,n)=>{ii("sat"),t.season(!0,7),t.view({x:20,z:240,d:930,p:64}),Te(i,'<p>\uC6B0\uB9AC\uB098\uB77C\uC758 \uD589\uC815\uAD6C\uC5ED\uC740 \uD2B9\uBCC4\uC2DC, \uAD11\uC5ED\uC2DC, \uB3C4\uB85C \uB098\uB25C\uB2E4. \uC9C0\uB3C4\uC5D0\uC11C \uC2DC\xB7\uB3C4\uB97C \uB204\uB974\uAC70\uB098 \uC544\uB798\uC5D0\uC11C \uACE8\uB77C \uBCF4\uC790.</p><div id="card"></div><ul class="rows" id="sd"></ul><button class="act" id="qz">\uBC31\uC9C0\uB3C4 \uD034\uC988 \uD480\uAE30</button><p class="note">2026\uB144 7\uC6D4\uC5D0 \uC0DD\uAE34 \uC804\uB0A8\uAD11\uC8FC\uD1B5\uD569\uD2B9\uBCC4\uC2DC\uB97C \uB2F4\uC558\uB2E4. \uC778\uAD6C\uB294 \uD589\uC815\uC548\uC804\uBD80 \uC8FC\uBBFC\uB4F1\uB85D \uC778\uAD6C(2026\uB144 11\uC6D4)\uB2E4. \uACBD\uACC4\uB294 \uC624\uBC84\uCD94\uC5B4 \uC9C0\uB3C4\uB97C \uC37C\uB2E4.</p>');let s=await t.base(),r=await t.need("place");if(!e())return;let a=l=>t.showFill("sido",c=>c.s?[xl[c.s],l&&c===l?.12:.5]:[Sg[c.n.length%4],.32]);a(),t.showLines({sido:1,kp:.6,nation:1,sgg:0}),t.S.lab.set("s",Ja(s)),t.S.lab.set("w",ze(r,1));let o=l=>{me(i,"#sd button",h=>h.setAttribute("aria-pressed",h.dataset.s===l.s)),a(l),t.showLines({sido:1,kp:.6,nation:1,sgg:1});let c=s.sgg.filter(h=>s.sido[h.s]===l);t.S.lab.set("g",Ka({sgg:c},{max:l.a>5e3?700:360,click:void 0})),Z("#card",i).innerHTML=`<h2 style="margin-top:4px">${l.n}</h2><span class="big">${$t(l.p)}\uBA85</span><p>\uB113\uC774 \uC57D ${$t(l.a)}km\xB2. 1km\xB2\uC5D0 \uC57D ${$t(l.p/l.a)}\uBA85\uC774 \uC0B0\uB2E4.${c.length>1?` \uC2DC\xB7\uAD70\xB7\uAD6C\uAC00 ${c.length}\uACF3 \uC788\uB2E4.`:""}</p>`,Z("#pageIn").scrollTo({top:0,behavior:"smooth"}),t.at({x:l.c[0],y:l.c[1]},Math.max(48,Math.sqrt(l.a)*2.9),0,52)};for(let l of[...s.sido].sort((c,h)=>h.p-c.p)){let c=xe(`<li><button data-s="${l.s}" aria-pressed="false"><i style="--k:${xl[l.s]}"></i><b>${l.n}</b><span>${$t(l.p/1e4)}\uB9CC \uBA85</span></button></li>`);c.firstChild.onclick=()=>o(l),Z("#sd",i).append(c)}t.onpick=(l,c)=>{let h=t.region(l,c);if(h&&h.s){let u=t.sggAt(l,c);return o(h),u&&h.s!=="\uC138\uC885"&&t.pop({n:u.n,d:`${h.n}\uC5D0 \uC788\uB2E4.`,s:`\uB113\uC774 \uC57D ${$t(u.a)}km\xB2`,x:l*100,y:-c*100}),!0}},Z("#qz",i).onclick=()=>t.open("region",2),n.sido&&o(s.sido.find(l=>l.s===n.sido))}},{n:"\uC2DC\xB7\uAD70\xB7\uAD6C",go:async(i,t,e)=>{ii("sat"),t.season(!0,7),t.view({x:-10,z:270,d:380,p:58}),Te(i,'<p>\uC2DC\xB7\uB3C4\uB294 \uB2E4\uC2DC \uC2DC, \uAD70, \uAD6C\uB85C \uB098\uB25C\uB2E4. \uB0B4\uAC00 \uC0AC\uB294 \uACE0\uC7A5\uC744 \uCC3E\uC544 \uB20C\uB7EC \uBCF4\uC790.</p><div id="card"></div><div class="chips" id="ps"></div><ul class="rows" id="gl2"></ul>');let n=await t.base(),s=await t.need("place");if(!e())return;t.fill("sgg",()=>new xn(n.sgg));let r=(h,u)=>{let d=xl[n.sido[h.s].s],m=parseInt(d.slice(1),16),g=[0,.16,-.1,.28][u%4],_=f=>Math.round(Math.max(0,Math.min(255,g>0?f+(255-f)*g:f*(1+g))));return"#"+[m>>16,m>>8&255,m&255].map(f=>_(f).toString(16).padStart(2,"0")).join("")},a=h=>t.showFill("sgg",(u,d)=>[r(u,d),h===u?.08:.46]);a(),t.showLines({sido:1,sgg:1,nation:1,river:.7}),t.rivers(),t.S.lab.set("g",Ka(n)),t.S.lab.set("sd",Ja(n,{nk:!1,min:420})),t.S.lab.set("w",[...ze(s),...Qa(s).filter(h=>h.r<4)]);let o=h=>{a(h);let u=n.sido[h.s];Z("#card",i).innerHTML=`<h2 style="margin-top:4px">${u.s==="\uC138\uC885"?u.n:h.n}</h2><p>${u.n}\uC5D0 \uC788\uB2E4. \uB113\uC774\uB294 \uC57D ${$t(h.a)}km\xB2\uB85C, \uC804\uCCB4 ${n.sgg.length}\uACF3 \uAC00\uC6B4\uB370 ${[...n.sgg].sort((d,m)=>m.a-d.a).indexOf(h)+1}\uBC88\uC9F8\uB85C \uB113\uB2E4.</p>`,t.at({x:h.c[0],y:h.c[1]},Math.max(16,Math.sqrt(h.a)*3),0,42)},l=h=>{me(i,"#ps button",u=>u.setAttribute("aria-pressed",+u.dataset.i===h)),Z("#gl2",i).innerHTML="";for(let u of n.sgg.filter(d=>d.s===h).sort((d,m)=>d.n.localeCompare(m.n,"ko"))){let d=xe(`<li><button><b>${u.n}</b><span>${$t(u.a)}km\xB2</span></button></li>`);d.firstChild.onclick=()=>o(u),Z("#gl2",i).append(d)}};n.sido.forEach((h,u)=>{let d=xe(`<button data-i="${u}" aria-pressed="false">${h.s}</button>`);d.onclick=()=>{l(u),t.at({x:h.c[0],y:h.c[1]},Math.max(60,Math.sqrt(h.a)*2.7),0,54)},Z("#ps",i).append(d)});let c=n.sido.findIndex(h=>h.s==="\uC804\uBD81");l(c),t.onpick=(h,u)=>{let d=t.sggAt(h,u);if(d)return l(d.s),o(d),!0}}},{n:"\uBC31\uC9C0\uB3C4 \uD034\uC988",go:async(i,t,e)=>{t.setStyle("blank"),t.view({x:20,z:240,d:900,p:72});let n=await t.base(),s=await t.need("place");if(!e())return;t.ink(!0),t.showLines({sido:1,nation:1});let r=o=>{t.pop(null),t.S.lab.clear();let l,c,h,u;if(o==="sido")l=n.sido,h="sido",c=E=>E.n,t.view({x:20,z:240,d:900,p:72}),t.showLines({sido:1,nation:1});else if(o==="mt")l=s.peak.filter(E=>E.r<=2),h=null,c=E=>E.n,t.view({x:20,z:20,d:1100,p:70}),t.showLines({nation:1}),t.setStyle("relief");else{let E=+o;l=n.sgg.filter(C=>C.s===E),t.fill("sgg",()=>new xn(n.sgg)),h="sgg",c=C=>C.n;let T=n.sido[E];t.at({x:T.c[0],y:T.c[1]},Math.max(60,Math.sqrt(T.a)*2.6),0,70),t.showLines({sido:1,sgg:1,nation:1})}o!=="mt"&&t.setStyle("blank");let d=Math.min(10,l.length),m=[...l].sort(()=>Math.random()-.5).slice(0,d),g=0,_=0,f=!1,p=new Map,v=()=>h?t.showFill(h,E=>p.has(E)?[p.get(E)?"#5fae6d":"#e0977f",.75]:l.includes(E)?["#fffdf4",0]:null):t.showFill(null);v();let S=()=>{let E=[];for(let[T,C]of p)E.push(te(c(T),...T.c||[T.x,T.y],{size:17,r:1,c:C?"#1f5f33":"#8f3320",...T.c?{}:{mark:"peak",mc:C?"#2f7d4a":"#b03a2e"}}));if(o==="mt")for(let T of l)p.has(T)||E.push(te(" ",T.x,T.y,{mark:"peak",mc:"#5b4a3a",ms:7,force:1,r:9,k:T,click:C=>A(C.k)}));t.S.lab.set("q",E)},x=()=>{if(S(),g>=d){i.innerHTML=`<div class="quiz"><p class="q">${d}\uBB38\uC81C \uAC00\uC6B4\uB370 ${_}\uBB38\uC81C\uB97C \uD55C \uBC88\uC5D0 \uB9DE\uD614\uB2E4.</p><p>${_===d?"\uBAA8\uB450 \uB9DE\uD614\uB2E4. \uB2E4\uB978 \uC9C0\uB3C4\uC5D0\uB3C4 \uB3C4\uC804\uD574 \uBCF4\uC790.":"\uC8FC\uD669\uC0C9\uC73C\uB85C \uCE60\uD55C \uACF3\uC740 \uD55C \uBC88 \uB354 \uCC3E\uC544\uBCF4\uC790."}</p></div>`,i.append(a("\uD55C \uBC88 \uB354")),t.onpick=null;return}i.innerHTML=`<div class="quiz"><p>${g+1}\uBC88\uC9F8 \uBB38\uC81C, \uBAA8\uB450 ${d}\uBB38\uC81C</p><p class="q">${c(m[g])}${Tg(c(m[g]))} \uC5B4\uB514\uC77C\uAE4C?</p><p id="fb" aria-live="polite">\uC9C0\uB3C4\uC5D0\uC11C ${o==="mt"?"\uC0B0 \uD45C\uC2DC\uB97C":"\uC54C\uB9DE\uC740 \uACF3\uC744"} \uB20C\uB7EC \uBCF4\uC790.</p><button class="act alt" id="hint">\uBAA8\uB974\uACA0\uB2E4, \uC54C\uB824 \uC8FC\uC790</button></div>`,Z("#hint",i).onclick=()=>{p.set(m[g],!1),f=!1,v(),g++,setTimeout(x,900),S()}},A=E=>{if(g>=d||!l.includes(E))return!0;let T=Z("#fb",i);return E===m[g]?(p.set(E,!f),f||_++,f=!1,v(),S(),T.className="ok",T.textContent="\uB9DE\uC558\uB2E4!",g++,setTimeout(()=>e()&&x(),900)):(f=!0,T.className="no",T.textContent=`\uADF8\uACF3\uC740 ${c(E)}${/[가-힣]$/.test(c(E))&&(c(E).charCodeAt(c(E).length-1)-44032)%28?"\uC774":""}\uB2E4. \uB2E4\uC2DC \uCC3E\uC544\uBCF4\uC790.`),!0};t.onpickFirst=!1,t.onpick=(E,T)=>{if(o==="mt"){let y=null,b=1e9;for(let I of l){let N=Math.hypot(I.x/100-E,-I.y/100-T);N<b&&(b=N,y=I)}return b<t.S.cam.c.d*.05?A(y):!0}let C=o==="sido"?t.region(E,T):t.sggAt(E,T);return C?A(C):!0},x()},a=o=>{let l=xe(`<div><h2>${o||"\uC9C0\uB3C4 \uACE0\uB974\uAE30"}</h2><button class="act" data-k="sido">\uC2DC\xB7\uB3C4 \uCC3E\uAE30</button><button class="act" data-k="mt">\uC0B0 \uCC3E\uAE30</button><h2>\uC2DC\xB7\uAD70\xB7\uAD6C \uCC3E\uAE30</h2><div class="chips">${n.sido.map((c,h)=>n.sgg.filter(u=>u.s===h).length>2?`<button data-k="${h}">${c.s}</button>`:"").join("")}</div></div>`);return me(l,"[data-k]",c=>c.onclick=()=>r(c.dataset.k)),l};i.innerHTML="<p>\uC774\uB984\uC774 \uC5C6\uB294 \uC9C0\uB3C4\uB2E4. \uBB38\uC81C\uB97C \uC77D\uACE0 \uC54C\uB9DE\uC740 \uACF3\uC744 \uB20C\uB7EC \uBCF4\uC790.</p>",i.append(a())}}]},{id:"people",n:"\uC778\uAD6C",title:"\uC778\uAD6C \uBD84\uD3EC",color:"#76478c",subs:[{n:"3D \uAE30\uB465",go:async(i,t,e)=>{t.setStyle(t.userStyle==="night"?"night":"blank"),t.view({x:10,z:225,d:800,p:42,h:-12}),Te(i,'<p>\uB545\uC744 \uAC00\uB85C\uC138\uB85C 3km \uCE78\uC73C\uB85C \uB098\uB204\uACE0, \uADF8 \uCE78\uC5D0 \uC0AC\uB294 \uC0AC\uB78C \uC218\uB9CC\uD07C \uAE30\uB465\uC744 \uC138\uC6E0\uB2E4. \uAE30\uB465\uC774 \uB192\uC744\uC218\uB85D \uC0AC\uB78C\uC774 \uB9CE\uC774 \uC0B0\uB2E4.</p><div class="grad" style="background:linear-gradient(90deg,#fadb8c,#f59945,#d43833,#6b124d)"></div><div class="gradT"><span>\uC801\uB2E4</span><span>\uB9CE\uB2E4</span></div><div class="two"><button class="act alt" data-k="s">\uC218\uB3C4\uAD8C</button><button class="act alt" data-k="b">\uBD80\uC0B0\uACFC \uC6B8\uC0B0</button><button class="act alt" data-k="n">\uB0A8\uC6D0\uACFC \uC9C0\uB9AC\uC0B0</button><button class="act alt" data-k="a">\uC804\uAD6D</button></div><h2>\uBC18\uC774 \uB118\uB294 \uC0AC\uB78C\uC774 \uC218\uB3C4\uAD8C\uC5D0</h2><span class="big" id="cap"></span><p>\uC11C\uC6B8, \uC778\uCC9C, \uACBD\uAE30\uC5D0 \uC0AC\uB294 \uC0AC\uB78C\uC774 \uC804\uCCB4\uC758 \uC774\uB9CC\uD07C\uC774\uB2E4. \uC218\uB3C4\uAD8C\uC758 \uB113\uC774\uB294 \uB0A8\uD55C \uB545\uC758 \uC57D 12%\uB2E4.</p><p class="note">\uC2DC\xB7\uB3C4\uB9C8\uB2E4 \uB354\uD55C \uAC12\uC740 \uD589\uC815\uC548\uC804\uBD80 \uC8FC\uBBFC\uB4F1\uB85D \uC778\uAD6C(2026\uB144 11\uC6D4)\uC5D0 \uB9DE\uCD94\uC5C8\uB2E4. \uC2DC\xB7\uB3C4 \uC548\uC5D0\uC11C \uC5B4\uB514\uC5D0 \uBAA8\uC5EC \uC0AC\uB294\uC9C0\uB294 \uBA54\uD0C0\uC758 \uC778\uAD6C \uC9C0\uB3C4(\uAC74\uBB3C \uC0AC\uC9C4\uC73C\uB85C \uC148\uD55C \uAC12)\uB97C \uB530\uB978 \uCD94\uC815\uC774\uB2E4. \uBD81\uD55C\uC740 \uC790\uB8CC\uAC00 \uC5C6\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place"),t.columns(!0)]);if(!e()){t.columns(!1);return}t.ink(!0),t.showLines({sido:.8,nation:1}),t.S.lab.set("s",n.sido.map(l=>te(l.s,...l.c,{size:19,f:"serif",r:1,max:900})));let r=n.sido.reduce((l,c)=>l+c.p,0),a=n.sido.filter(l=>/서울|인천|경기/.test(l.s)).reduce((l,c)=>l+c.p,0);Z("#cap",i).textContent=(a/r*100).toFixed(1)+"%";let o={s:{x:-45,z:40,d:150,p:32,h:-15},b:{x:130,z:290,d:170,p:32,h:20},n:{x:0,z:290,d:110,p:32},a:{x:10,z:225,d:800,p:42,h:-12}};me(i,"[data-k]",l=>l.onclick=()=>t.view(o[l.dataset.k]))}},{n:"\uC778\uAD6C \uBC00\uB3C4",go:async(i,t,e)=>{t.setStyle("blank"),t.view({x:20,z:240,d:930,p:66});let n=await t.base();if(!e())return;let s=[...n.sido].sort((o,l)=>l.p/l.a-o.p/o.a),r=[[150,"#f6e3bd"],[300,"#f2c17f"],[700,"#e5904f"],[2e3,"#c9583d"],[5e3,"#96304a"],[1e9,"#571d47"]],a=o=>r.find(l=>o.p/o.a<l[0])[1];Te(i,`<p>1km\xB2\uC5D0 \uBA87 \uC0AC\uB78C\uC774 \uC0AC\uB294\uC9C0\uB97C <b>\uC778\uAD6C \uBC00\uB3C4</b>\uB77C\uACE0 \uD55C\uB2E4. \uC0C9\uC774 \uC9D9\uC744\uC218\uB85D \uBE7D\uBE7D\uD558\uAC8C \uBAA8\uC5EC \uC0B0\uB2E4.</p><div class="key">${r.map((o,l)=>`<div><i style="background:${o[1]}"></i>${l===0?"150\uBA85\uBCF4\uB2E4 \uC801\uB2E4":l===5?"5,000\uBA85\uC774 \uB118\uB294\uB2E4":`${$t(r[l-1][0])}\uBA85\uBD80\uD130 ${$t(o[0])}\uBA85\uAE4C\uC9C0`}</div>`).join("")}</div><ul class="rows">${s.map(o=>`<li><button data-s="${o.s}"><i style="--k:${a(o)}"></i><b>${o.s}</b><span>${$t(o.p/o.a)}\uBA85</span></button></li>`).join("")}</ul><p class="note">\uD589\uC815\uC548\uC804\uBD80 \uC8FC\uBBFC\uB4F1\uB85D \uC778\uAD6C(2026\uB144 11\uC6D4)\uB97C \uC9C0\uB3C4\uC5D0\uC11C \uC7B0 \uB113\uC774\uB85C \uB098\uB208 \uAC12\uC774\uB2E4. \uAC2F\uBC8C\uC744 \uC5B4\uB514\uAE4C\uC9C0 \uB123\uB290\uB0D0\uC5D0 \uB530\uB77C \uC815\uBD80 \uBC1C\uD45C\uC640 \uC870\uAE08 \uB2E4\uB97C \uC218 \uC788\uB2E4.</p>`),t.ink(!0),t.showFill("sido",o=>o.s?[a(o),.92]:null),t.showLines({sido:1,nation:1}),t.S.lab.set("s",n.sido.map(o=>te(o.s,...o.c,{size:20,f:"serif",sub:$t(o.p/o.a)+"\uBA85",r:1,max:o.a<1200?620:1500}))),me(i,"[data-s]",o=>o.onclick=()=>{let l=n.sido.find(c=>c.s===o.dataset.s);t.at({x:l.c[0],y:l.c[1]},Math.max(70,Math.sqrt(l.a)*3.2),0,58)})}}]},{id:"industry",n:"\uC0B0\uC5C5",title:"\uB545\uC758 \uC4F0\uC784\uACFC \uC0B0\uC5C5",color:"#8a6420",subs:[{n:"\uACF5\uC5C5 \uC9C0\uC5ED",go:async(i,t,e)=>{ii("sat"),t.season(!0,7),t.view({x:20,z:235,d:930,p:60}),Te(i,'<p>\uACF5\uC7A5\uC740 \uC6D0\uB8CC\uB97C \uB4E4\uC5EC\uC624\uACE0 \uBB3C\uAC74\uC744 \uB0B4\uBCF4\uB0B4\uAE30 \uC88B\uC740 <b>\uBC14\uB2F7\uAC00</b>\uC640, \uC77C\uD560 \uC0AC\uB78C\uACFC \uAE30\uC220\uC774 \uBAA8\uC778 <b>\uD070 \uB3C4\uC2DC \uB458\uB808</b>\uC5D0 \uB9CE\uB2E4.</p><div class="chips" id="kd"></div><ul class="rows" id="in"></ul><p class="note">\uC9C0\uC5ED\uB9C8\uB2E4 \uB300\uD45C\uB85C \uAF3D\uB294 \uC0B0\uC5C5 \uD558\uB098\uB9CC \uACE8\uB77C \uC2E4\uC5C8\uB2E4. \uB354 \uB9CE\uC740 \uC0B0\uC5C5\uC774 \uD568\uAED8 \uC788\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place")]);if(!e())return;t.showLines({sido:.6,nation:.8});let r={\uCCA0\uAC15:"#5b6b78",\uC790\uB3D9\uCC28:"#c0392b",\uC870\uC120:"#2e7dae",\uC11D\uC720\uD654\uD559:"#7a4f9a",\uBC18\uB3C4\uCCB4:"#2f8f6b",\uC804\uC790:"#4aa3a0",\uAE30\uACC4:"#8a6a3a",\uC5F0\uAD6C:"#c77f1a",\uD56D\uACF5:"#c2578a"},a=[["\uD3EC\uD56D","\uCCA0\uAC15",129.4,36,"\uD070 \uC81C\uCCA0\uC18C\uAC00 \uC788\uB2E4. \uC1F3\uBB3C\uC744 \uBF51\uC544 \uCCA0\uD310\uC744 \uB9CC\uB4E0\uB2E4."],["\uAD11\uC591","\uCCA0\uAC15",127.75,34.91,"\uBC14\uB2E4\uB97C \uBA54\uC6B4 \uB545\uC5D0 \uC138\uC6B4 \uD070 \uC81C\uCCA0\uC18C\uAC00 \uC788\uB2E4."],["\uB2F9\uC9C4","\uCCA0\uAC15",126.68,36.98,"\uC11C\uD574\uC548\uC758 \uC81C\uCCA0\uC18C\uB2E4."],["\uC6B8\uC0B0","\uC790\uB3D9\uCC28",129.38,35.54,"\uC790\uB3D9\uCC28\uC640 \uBC30\uC640 \uC11D\uC720\uD654\uD559 \uACF5\uC7A5\uC774 \uBAA8\uB450 \uBAA8\uC778 \uB3C4\uC2DC\uB2E4."],["\uAD11\uC8FC","\uC790\uB3D9\uCC28",126.8,35.16,"\uC804\uB0A8\uAD11\uC8FC\uD1B5\uD569\uD2B9\uBCC4\uC2DC\uC758 \uC790\uB3D9\uCC28 \uACF5\uC7A5\uC774\uB2E4."],["\uC544\uC0B0","\uC790\uB3D9\uCC28",126.88,36.87,"\uC790\uB3D9\uCC28\uC640 \uD654\uBA74 \uBD80\uD488\uC744 \uB9CC\uB4E0\uB2E4."],["\uC804\uC8FC\xB7\uC644\uC8FC","\uC790\uB3D9\uCC28",127.1,35.93,"\uBC84\uC2A4\uC640 \uD2B8\uB7ED\uC744 \uB9CC\uB4E0\uB2E4."],["\uAC70\uC81C","\uC870\uC120",128.69,34.89,"\uC544\uC8FC \uD070 \uBC30\uB97C \uB9CC\uB4DC\uB294 \uC870\uC120\uC18C\uAC00 \uB450 \uACF3 \uC788\uB2E4."],["\uC6B8\uC0B0 \uB3D9\uAD6C","\uC870\uC120",129.43,35.51,"\uC138\uACC4\uC5D0\uC11C \uC190\uAF3D\uD788\uAC8C \uD070 \uC870\uC120\uC18C\uAC00 \uC788\uB2E4."],["\uC601\uC554","\uC870\uC120",126.37,34.75,"\uC11C\uB0A8\uCABD \uBC14\uB2F7\uAC00\uC758 \uC870\uC120\uC18C\uB2E4."],["\uC5EC\uC218","\uC11D\uC720\uD654\uD559",127.69,34.85,"\uC6D0\uC720\uB85C \uD50C\uB77C\uC2A4\uD2F1\uC758 \uC6D0\uB8CC\uB97C \uB9CC\uB4E0\uB2E4."],["\uC11C\uC0B0 \uB300\uC0B0","\uC11D\uC720\uD654\uD559",126.4,37,"\uC11C\uD574\uC548\uC758 \uC11D\uC720\uD654\uD559 \uB2E8\uC9C0\uB2E4."],["\uC6B8\uC0B0 \uC628\uC0B0","\uC11D\uC720\uD654\uD559",129.34,35.43,"\uC11D\uC720\uB97C \uB098\uB204\uACE0 \uC6D0\uB8CC\uB97C \uB9CC\uB4DC\uB294 \uB2E8\uC9C0\uB2E4."],["\uD654\uC131","\uBC18\uB3C4\uCCB4",127.05,37.22,"\uBC18\uB3C4\uCCB4\uB97C \uC5F0\uAD6C\uD558\uACE0 \uB9CC\uB4E0\uB2E4."],["\uD3C9\uD0DD","\uBC18\uB3C4\uCCB4",127.05,37.02,"\uC544\uC8FC \uD070 \uBC18\uB3C4\uCCB4 \uACF5\uC7A5\uC774 \uC788\uB2E4."],["\uC774\uCC9C","\uBC18\uB3C4\uCCB4",127.48,37.25,"\uBC18\uB3C4\uCCB4 \uACF5\uC7A5\uC774 \uC788\uB2E4."],["\uCCAD\uC8FC","\uBC18\uB3C4\uCCB4",127.43,36.65,"\uBC18\uB3C4\uCCB4\uC640 \uBC30\uD130\uB9AC\uB97C \uB9CC\uB4E0\uB2E4."],["\uAD6C\uBBF8","\uC804\uC790",128.4,36.1,"\uB099\uB3D9\uAC15 \uC606\uC5D0 \uC804\uC790 \uC81C\uD488 \uACF5\uC7A5\uC774 \uBAA8\uC5EC \uC788\uB2E4."],["\uCC3D\uC6D0","\uAE30\uACC4",128.65,35.21,"\uAE30\uACC4\uB97C \uB9CC\uB4DC\uB294 \uACF5\uC7A5\uC774 \uBAA8\uC778 \uACC4\uD68D\uB3C4\uC2DC\uB2E4."],["\uB300\uC804 \uB300\uB355","\uC5F0\uAD6C",127.37,36.38,"\uACFC\uD559 \uAE30\uC220 \uC5F0\uAD6C\uC18C\uAC00 \uBAA8\uC5EC \uC788\uB2E4."],["\uC131\uB0A8 \uD310\uAD50","\uC5F0\uAD6C",127.11,37.4,"\uC815\uBCF4 \uD1B5\uC2E0 \uD68C\uC0AC\uAC00 \uBAA8\uC5EC \uC788\uB2E4."],["\uC0AC\uCC9C","\uD56D\uACF5",128.08,35.09,"\uBE44\uD589\uAE30\uB97C \uB9CC\uB4E0\uB2E4."]].map(([c,h,u,d,m])=>({n:c,k:h,d:m,...t.tools.xy(u,d)})),o=null,l=()=>{t.S.lab.set("i",a.filter(c=>!o||c.k===o).map(c=>te(c.n,c.x,c.y,{size:17,mark:"sq",mc:r[c.k],ms:6.5,sub:c.k,r:1,max:900,click:c.d}))),Z("#in",i).innerHTML="";for(let c of a.filter(h=>!o||h.k===o)){let h=xe(`<li><button><i style="--k:${r[c.k]}"></i><b>${c.n}</b><span>${c.k}</span></button></li>`);h.firstChild.onclick=()=>{t.at(c,22,0,38),t.pop({n:c.n,d:c.d,s:c.k+" \uC0B0\uC5C5",x:c.x,y:c.y})},Z("#in",i).append(h)}me(i,"#kd button",c=>c.setAttribute("aria-pressed",(c.dataset.k||null)===o))};Z("#kd",i).innerHTML='<button data-k="">\uBAA8\uB450</button>'+Object.keys(r).map(c=>`<button data-k="${c}">${c}</button>`).join(""),me(i,"#kd button",c=>c.onclick=()=>{o=c.dataset.k||null,l()}),t.S.lab.set("w",ze(s,1)),l()}},{n:"\uB545\uC758 \uC4F0\uC784",go:async(i,t,e)=>{t.userStyle=null,t.setStyle("land"),t.season(!1),t.view({x:20,z:235,d:930,p:64}),Te(i,'<p>\uC778\uACF5\uC704\uC131\uC774 \uCC0D\uC740 \uC0AC\uC9C4\uC744 \uCEF4\uD4E8\uD130\uAC00 \uC77D\uC5B4\uC11C \uB545\uC774 \uC5B4\uB5BB\uAC8C \uC4F0\uC774\uB294\uC9C0 \uCE60\uD588\uB2E4.</p><div class="key"><div><i style="background:#5b9a5d"></i>\uC232</div><div><i style="background:#ecca68"></i>\uB17C\uACFC \uBC2D</div><div><i style="background:#cf5a52"></i>\uAC74\uBB3C\uACFC \uB3C4\uB85C</div><div><i style="background:#cdd3a5"></i>\uD480\uBC2D\uACFC \uB9E8\uB545</div><div><i style="background:#5a9dcc"></i>\uBB3C</div></div><h2>\uC11C\uB85C \uACAC\uC8FC\uC5B4 \uBCF4\uAE30</h2><div class="chips"><button data-k="0">\uD638\uB0A8\uD3C9\uC57C</button><button data-k="1">\uD0DC\uBC31 \uC0B0\uC9C0</button><button data-k="2">\uC11C\uC6B8 \uB458\uB808</button><button data-k="3">\uC81C\uC8FC\uB3C4</button><button data-k="4">\uB0A8\uC6D0</button></div><h2>\uC0DD\uAC01\uD574 \uBCF4\uAE30</h2><p>\uB17C\uACFC \uBC2D\uC740 \uC5B4\uB5A4 \uB545\uC5D0 \uB9CE\uC740\uAC00? \uB3C4\uC2DC\uB294 \uC5B4\uB5A4 \uACF3\uC5D0 \uC0DD\uACBC\uB294\uAC00? \uB545 \uB192\uC774 \uC9C0\uB3C4\uB85C \uBC14\uAFB8\uC5B4 \uACAC\uC8FC\uC5B4 \uBCF4\uC790.</p><p class="note">\uC720\uB7FD\uC6B0\uC8FC\uAD6D\uC758 \uB545 \uB36E\uAC1C \uC790\uB8CC(WorldCover 2021)\uB97C \uC37C\uB2E4. 10m \uAC04\uACA9\uC73C\uB85C \uCC0D\uC740 \uC0AC\uC9C4\uC5D0\uC11C \uC77D\uC740 \uAC83\uC774\uB77C \uC791\uC740 \uBC2D\uC774\uB098 \uC9D1\uC740 \uB2E4\uB974\uAC8C \uC77D\uD790 \uC218 \uC788\uB2E4.</p>');let[n,s]=await Promise.all([t.base(),t.need("place")]);if(!e())return;t.showLines({sido:.8,nation:.8}),t.S.lab.set("s",[...Ja(n,{nk:!1}),...Ka(n,{max:200}),...ze(s,1)]);let r=[[126.86,35.8,75,0,46],[128.8,37.3,90,0,46],[126.98,37.5,110,0,50],[126.55,33.38,95,0,46],[127.4,35.42,34,0,38]];me(i,"[data-k]",a=>a.onclick=()=>{let[o,l,c,h,u]=r[a.dataset.k];t.at(t.tools.xy(o,l),c,h,u)})}}]},{id:"traffic",n:"\uAD50\uD1B5",title:"\uAD50\uD1B5\uB9DD",color:"#2f7673",subs:[{n:"\uB3C4\uB85C\xB7\uCCA0\uB3C4",go:async(i,t,e)=>{ii("sat"),t.season(!0,7),t.view({x:20,z:235,d:930,p:60}),Te(i,'<p>\uACE0\uC18D\uAD6D\uB3C4\uC640 \uCCA0\uB3C4\uB294 \uD070 \uB3C4\uC2DC\uC640 \uD56D\uAD6C, \uACF5\uD56D\uC744 \uC774\uC5B4 \uC900\uB2E4. \uC0AC\uB78C\uACFC \uBB3C\uAC74\uC774 \uBE68\uB9AC \uC624\uAC08 \uC218 \uC788\uB2E4.</p><div class="chips" id="ly"><button data-k="road" aria-pressed="true">\uACE0\uC18D\uAD6D\uB3C4</button><button data-k="hs" aria-pressed="true">\uACE0\uC18D \uCCA0\uB3C4</button><button data-k="rail" aria-pressed="false">\uC77C\uBC18 \uCCA0\uB3C4</button><button data-k="air" aria-pressed="true">\uACF5\uD56D</button><button data-k="port" aria-pressed="true">\uD56D\uAD6C</button></div><h2>\uACE0\uC18D\uAD6D\uB3C4</h2><ul class="rows" id="rd"></ul><p class="note">\uAE38\uC758 \uC790\uB9AC\uB294 \uC624\uD508\uC2A4\uD2B8\uB9AC\uD2B8\uB9F5(2026\uB144 12\uC6D4)\uC744 \uC37C\uB2E4. \uACE0\uC18D \uCCA0\uB3C4\uB294 \uC804\uC6A9\uC73C\uB85C \uB193\uC740 \uC120\uB85C\uB9CC \uADF8\uB838\uB2E4. \uACE0\uC18D \uC5F4\uCC28\uB294 \uC77C\uBC18 \uCCA0\uB3C4\uB85C\uB3C4 \uB2E4\uB2CC\uB2E4.</p>');let[n,s,r]=await Promise.all([t.base(),t.need("place"),t.need("roads")]);if(!e())return;t.line("road",()=>new Kt(r.road.flatMap(h=>h.l),{color:"#f6b53a",width:2.8})),t.line("rail",()=>new Kt(r.rail.filter(h=>!h.h).flatMap(h=>h.l),{color:"#e9edf0",width:2,dash:[3,1.9,240]})),t.line("hs",()=>new Kt(r.rail.filter(h=>h.h).flatMap(h=>h.l),{color:"#5fd0e8",width:4}));let a={road:1,hs:1,rail:0,air:1,port:1},o=[["\uC778\uCC9C\uAD6D\uC81C\uACF5\uD56D",126.44,37.46,1],["\uAE40\uD3EC\uAD6D\uC81C\uACF5\uD56D",126.79,37.56],["\uAE40\uD574\uAD6D\uC81C\uACF5\uD56D",128.94,35.18],["\uC81C\uC8FC\uAD6D\uC81C\uACF5\uD56D",126.49,33.51,1],["\uB300\uAD6C\uAD6D\uC81C\uACF5\uD56D",128.65,35.9],["\uCCAD\uC8FC\uAD6D\uC81C\uACF5\uD56D",127.5,36.72],["\uBB34\uC548\uAD6D\uC81C\uACF5\uD56D",126.38,34.99],["\uAD11\uC8FC\uACF5\uD56D",126.81,35.13],["\uC5EC\uC218\uACF5\uD56D",127.617,34.84],["\uC6B8\uC0B0\uACF5\uD56D",129.35,35.59],["\uD3EC\uD56D\uACBD\uC8FC\uACF5\uD56D",129.42,35.99],["\uC0AC\uCC9C\uACF5\uD56D",128.07,35.09],["\uAD70\uC0B0\uACF5\uD56D",126.616,35.904],["\uC6D0\uC8FC\uACF5\uD56D",127.96,37.44],["\uC591\uC591\uAD6D\uC81C\uACF5\uD56D",128.67,38.06]],l=[["\uBD80\uC0B0\uD56D",129.05,35.1,1],["\uC778\uCC9C\uD56D",126.62,37.46,1],["\uAD11\uC591\uD56D",127.68,34.91],["\uC6B8\uC0B0\uD56D",129.38,35.5],["\uD3C9\uD0DD\xB7\uB2F9\uC9C4\uD56D",126.84,36.97],["\uD3EC\uD56D\uD56D",129.4,36.03],["\uBAA9\uD3EC\uD56D",126.38,34.78],["\uAD70\uC0B0\uD56D",126.6,35.97],["\uB3D9\uD574\uD56D",129.14,37.49],["\uC81C\uC8FC\uD56D",126.54,33.52]],c=()=>{me(i,"#ly button",h=>h.setAttribute("aria-pressed",!!a[h.dataset.k])),t.showLines({road:a.road,hs:a.hs,rail:a.rail,nation:.7,sido:.35}),t.S.lab.set("p",[...a.air?o.map(([h,u,d,m])=>te(h.replace("\uAD6D\uC81C\uACF5\uD56D","").replace("\uACF5\uD56D","")+" \uACF5\uD56D",t.tools.xy(u,d).x,t.tools.xy(u,d).y,{size:m?17:15,mark:"star",mc:"#6a4fb0",ms:7,r:m?1:3,max:m?1e3:480,n:h})):[],...a.port?l.map(([h,u,d,m])=>te(h,t.tools.xy(u,d).x,t.tools.xy(u,d).y,{size:m?17:15,mark:"dot",mc:"#1f7fb5",ms:6.5,r:m?1:3,max:m?1e3:480})):[]])};c(),me(i,"#ly button",h=>h.onclick=()=>{a[h.dataset.k]=a[h.dataset.k]?0:1,c()}),t.S.lab.set("c",Ka(n,{max:170})),t.S.lab.set("w",ze(s,1));for(let h of r.road.filter(u=>u.r&&/^\d+$/.test(u.r)&&+u.r<=65).sort((u,d)=>u.r-d.r||u.n.localeCompare(d.n))){if(/지선/.test(h.n))continue;let u=xe(`<li><button><i style="--k:#f6b53a"></i><b>${h.n}</b><span>${+h.r}\uD638\uC120</span></button></li>`);u.firstChild.onclick=()=>{t.dropLine("one"),t.line("one",()=>new Kt(h.l,{color:"#ff5a36",width:6,lift:.02})),t.showLines({road:.5,hs:a.hs,rail:a.rail,nation:.7,sido:.35,one:1});let d=1e9,m=-1e9,g=1e9,_=-1e9;for(let f of h.l)for(let p=0;p<f.length;p+=2)d=Math.min(d,f[p]),m=Math.max(m,f[p]),g=Math.min(g,f[p+1]),_=Math.max(_,f[p+1]);t.at({x:(d+m)/2,y:(g+_)/2},Math.max(80,Math.hypot(m-d,_-g)/100*1.75),0,56)},Z("#rd",i).append(u)}}}]},{id:"history",n:"\uC5ED\uC0AC",title:"\uC5ED\uC0AC \uC9C0\uB3C4",color:"#8f3b2b",subs:[{n:"\uB098\uB77C\uC758 \uBCC0\uD654",go:async(i,t,e,n)=>{t.setStyle("hanji"),t.ink(!0);let s=await t.need("history"),r=await t.base();if(!e())return;Te(i,'<div class="chips" id="er"></div><div id="et"></div>');let a=null,o=l=>{let c=s[l];t.pop(null),me(i,"#er button",(d,m)=>d.setAttribute("aria-pressed",+d.dataset.i===l)),c.reg.length?(t.fill("h_"+c.i,()=>new xn(c.reg.map(d=>({r:d.rr||d.r.map(m=>[m]),c:d.c})))),t.showFill("h_"+c.i,d=>[d.c,.56])):t.showFill(null);let h={};(c.lines||[]).forEach((d,m)=>{t.line("h_"+c.i+m,()=>new Kt([d.l],{color:d.c,width:5,lift:.02,dash:c.i==="imjin"?[7,4.5,150,.35]:null})),h["h_"+c.i+m]=1}),t.showLines(c.i==="war"?{}:h),t.S.lab.set("h",[...c.reg.map(d=>te(d.n,...d.l,{f:"serif",size:27,space:.25,r:0,c:"#3a231a"})),...c.pts.map(d=>te(d.n,d.x,d.y,{size:17,mark:{cap:"star",battle:"x",site:"sq",fort:"dot"}[d.k],mc:{cap:"#b8321f",battle:"#b8321f",site:"#2f5f3a",fort:"#4a3a6a"}[d.k],ms:d.k==="cap"?7:5.5,r:d.k==="cap"?1:2,click:d.d}))]);let u={gojoseon:{x:-150,z:-130,d:1050},nambuk:{x:50,z:-150,d:2150},goryeo:{x:-20,z:40,d:1600},joseon:{x:30,z:0,d:1800},imjin:{x:0,z:200,d:1050},war:{x:20,z:40,d:1500}}[c.i]||{x:20,z:-10,d:1800};if(t.view({p:66,...u}),Z("#et",i).innerHTML=`<h2 style="margin-top:0;font-size:24px">${c.n}</h2><p>${c.y}</p><p>${c.note}</p>${c.step?`<ul class="rows" id="st">${c.step.map((d,m)=>`<li><button data-k="${m}" aria-pressed="false"><b>${d.n}</b></button></li>`).join("")}</ul><p id="sd2"></p>`:""}<h2>\uC9C0\uB3C4\uC5D0\uC11C \uCC3E\uC544\uBCF4\uAE30</h2><ul class="rows">${c.pts.map((d,m)=>`<li><button data-p="${m}"><i class="${d.k==="site"?"":"rd"}" style="--k:${{cap:"#b8321f",battle:"#b8321f",site:"#2f5f3a",fort:"#4a3a6a"}[d.k]}"></i><b>${d.n}</b><span>${{cap:"\uB3C4\uC74D",battle:"\uC2F8\uC6C0\uD130",site:"\uC720\uC801\uACFC \uC7A5\uC18C",fort:"\uACE0\uC744"}[d.k]}</span></button></li>`).join("")}</ul><p class="note">\uC61B \uB098\uB77C\uC758 \uACBD\uACC4\uB294 \uB0A8\uC740 \uAE30\uB85D\uC774 \uC801\uC5B4 \uC5B4\uB9BC\uC73C\uB85C \uADF8\uB9B0 \uCD94\uC815\uC120\uC774\uB2E4. \uC5F0\uB3C4\uC640 \uB0B4\uC6A9\uC740 \uCD08\uB4F1 \uC0AC\uD68C \uAD50\uACFC\uC11C \uC218\uC900\uC5D0 \uB9DE\uCD94\uC5C8\uACE0, \uC758\uACAC\uC774 \uAC08\uB9AC\uB294 \uACF3\uC740 \uCD94\uC815\uC774\uB77C\uACE0 \uC801\uC5C8\uB2E4.</p>`,me(i,"[data-p]",d=>d.onclick=()=>{let m=c.pts[d.dataset.p];t.at(m,120,0,50),t.pop({n:m.n,d:m.d,x:m.x,y:m.y})}),c.step){let d=m=>{let g=c.step[m];me(i,"#st button",f=>f.setAttribute("aria-pressed",+f.dataset.k===m)),Z("#sd2",i).textContent=g.d;let _={};c.step.forEach((f,p)=>{t.line("w"+p,()=>new Kt(f.l,{color:["#4a3a6a","#b8321f","#1f6f8f","#b06a1a","#2a2320"][p],width:6,lift:.02})),_["w"+p]=p===m?1:p<m?.22:0}),t.showLines(_)};me(i,"#st button",m=>m.onclick=()=>d(+m.dataset.k)),d(0)}};s.forEach((l,c)=>{let h=xe(`<button data-i="${c}" aria-pressed="false">${l.n.replace("\uC758 \uC804\uC131\uAE30"," \uC804\uC131\uAE30")}</button>`);h.onclick=()=>o(c),Z("#er",i).append(h)}),o(n.era??2)}}]},{id:"whatif",n:"\uB9CC\uC57D\uC5D0",title:"\uB9CC\uC57D\uC5D0 \uBC14\uB2E4\uAC00 \uBC14\uB010\uB2E4\uBA74",color:"#3a5596",subs:[{n:"\uBC14\uB2F7\uBB3C \uB192\uC774",go:async(i,t,e)=>{t.setStyle("sat"),t.season(!0,7),t.view({x:-10,z:215,d:930,p:58}),Te(i,`<p>\uBC14\uB2F7\uBB3C\uC758 \uB192\uC774\uB97C \uBC14\uAFB8\uC5B4 \uBCF4\uC790. \uC6B0\uB9AC\uB098\uB77C \uC9C0\uB3C4\uAC00 \uC5B4\uB5BB\uAC8C \uB2EC\uB77C\uC9C8\uAE4C?</p>${_l("sl","\uBC14\uB2F7\uBB3C \uB192\uC774",-130,80,1,0,l=>l>0?`${l}m \uB192\uC544\uC9D0`:l<0?`${-l}m \uB0AE\uC544\uC9D0`:"\uC9C0\uAE08")}<div class="chips"><button data-v="0">\uC9C0\uAE08</button><button data-v="1">1m \uB192\uC544\uC9C0\uBA74</button><button data-v="5">5m \uB192\uC544\uC9C0\uBA74</button><button data-v="70">\uBE59\uD558\uAC00 \uBAA8\uB450 \uB179\uC73C\uBA74</button><button data-v="-120">\uBE59\uD558\uAE30 \uB54C</button></div><p id="tx"></p><button class="act" id="dry">\uBC14\uB2F7\uBB3C\uC744 \uBAA8\uB450 \uBE7C \uBCF4\uAE30</button><h2>\uAC00\uAE4C\uC774 \uBCF4\uAE30</h2><div class="chips"><button data-g="0">\uC0C8\uB9CC\uAE08\uACFC \uAD70\uC0B0</button><button data-g="1">\uC778\uCC9C\uACFC \uC11C\uC6B8</button><button data-g="2">\uBD80\uC0B0\uACFC \uAE40\uD574</button><button data-g="3">\uC6B8\uB989\uB3C4 \uBC11\uC758 \uBC14\uB2E4</button></div><p class="note">\uB545 \uB192\uC774\uB9CC \uBCF4\uACE0 \uC148\uD55C \uADF8\uB9BC\uC774\uB2E4. \uB451\uACFC \uBC29\uD30C\uC81C, \uBC00\uBB3C\uACFC \uC370\uBB3C\uC740 \uB123\uC9C0 \uC54A\uC558\uB2E4. \uC595\uC740 \uBC14\uB2E4\uC758 \uAE4A\uC774\uC640 1~2m \uB192\uC774\uB294 \uC5B4\uB9BC\uC774\uB2E4.</p>`);let n=await t.need("place");if(await t.base(),!e())return;t.S.lab.set("s",[...ze(n),...ja(n)]),t.showLines({nation:.5});let s=l=>l>=60?"\uC9C0\uAD6C\uC758 \uC5BC\uC74C\uC774 \uBAA8\uB450 \uB179\uC73C\uBA74 \uBC14\uB2E4\uAC00 \uC57D 70m \uB192\uC544\uC9C4\uB2E4\uACE0 \uACFC\uD559\uC790\uB4E4\uC740 \uC148\uD55C\uB2E4. \uC11C\uD574\uC548\uACFC \uB0A8\uD574\uC548\uC758 \uD3C9\uC57C\uC640 \uD070 \uB3C4\uC2DC\uAC00 \uB300\uBD80\uBD84 \uBB3C\uC5D0 \uC7A0\uAE34\uB2E4.":l>=3?"\uC11C\uD574\uC548\uACFC \uB099\uB3D9\uAC15 \uD558\uB958\uCC98\uB7FC \uB0AE\uC740 \uD3C9\uC57C\uBD80\uD130 \uBB3C\uC774 \uB4E4\uC5B4\uC628\uB2E4.":l>0?"\uC9C0\uAD6C\uAC00 \uB354\uC6CC\uC9C0\uBA74\uC11C \uBC14\uB2F7\uBB3C\uC758 \uB192\uC774\uB294 \uC870\uAE08\uC529 \uC62C\uB77C\uAC00\uACE0 \uC788\uB2E4. \uB0AE\uC740 \uBC14\uB2F7\uAC00\uC640 \uAC04\uCC99\uC9C0\uAC00 \uAC00\uC7A5 \uBA3C\uC800 \uC704\uD5D8\uD574\uC9C4\uB2E4.":l<=-100?"\uC57D 2\uB9CC \uB144 \uC804 \uBE59\uD558\uAE30\uC5D0\uB294 \uBC14\uB2E4\uAC00 \uC9C0\uAE08\uBCF4\uB2E4 \uC57D 120m \uB0AE\uC558\uB2E4. \uD669\uD574\uB294 \uB300\uBD80\uBD84 \uB545\uC774\uC5C8\uACE0 \uC81C\uC8FC\uB3C4\uB3C4 \uC721\uC9C0\uC640 \uC774\uC5B4\uC838 \uC788\uC5C8\uB2E4.":l<0?"\uC595\uC740 \uD669\uD574\uBD80\uD130 \uB545\uC774 \uB4DC\uB7EC\uB09C\uB2E4.":"\uC9C0\uAE08\uC758 \uBC14\uB2F7\uAC00\uB2E4.",r=l=>{Z("#sl",i).value=l,Z("#slO",i).textContent=l>0?`${l}m \uB192\uC544\uC9D0`:l<0?`${-l}m \uB0AE\uC544\uC9D0`:"\uC9C0\uAE08",Z("#tx",i).textContent=s(l),t.to("sea",pt.uSea,l,2.6),Z("#dry",i).textContent="\uBC14\uB2F7\uBB3C\uC744 \uBAA8\uB450 \uBE7C \uBCF4\uAE30",a=!1},a=!1;Z("#sl",i).oninput=l=>r(+l.target.value),me(i,"[data-v]",l=>l.onclick=()=>r(+l.dataset.v)),r(0),Z("#dry",i).onclick=()=>{if(a){r(0);return}a=!0,Z("#dry",i).textContent="\uBC14\uB2F7\uBB3C \uB2E4\uC2DC \uCC44\uC6B0\uAE30",Z("#slO",i).textContent="\uBAA8\uB450 \uBE8C",Z("#tx",i).textContent="\uB3D9\uD574\uB294 \uAE4A\uC740 \uACF3\uC774 3,000m\uAC00 \uB118\uB294\uB2E4. \uC6B8\uB989\uB3C4\uC640 \uB3C5\uB3C4\uB294 \uBC14\uB2E4 \uBC11\uC5D0\uC11C \uC19F\uC740 \uD070 \uD654\uC0B0\uC758 \uAF2D\uB300\uAE30\uB2E4. \uD669\uD574\uB294 \uC544\uC8FC \uC595\uC740 \uBC14\uB2E4\uC600\uB2E4.",t.to("sea",pt.uSea,-4200,1.1)};let o=[[126.7,35.85,85,0,36],[126.7,37.45,95,0,36],[128.95,35.18,70,0,36],[131.2,37.4,330,-20,30]];me(i,"[data-g]",l=>l.onclick=()=>{let[c,h,u,d,m]=o[l.dataset.g];t.at(t.tools.xy(c,h),u,d,m)})}}]}];function Tg(i){let t=i.charCodeAt(i.length-1)-44032;return t>=0&&t%28?"\uC740":"\uB294"}async function Sh(i,t,e,n){let s=n==="temp";t.setStyle(n),t.view({x:10,z:-10,d:1500,p:70}),t.season(!1),Te(i,`<p>${s?"\uB0A8\uCABD\uC73C\uB85C \uAC08\uC218\uB85D, \uBC14\uB2E4\uC5D0 \uAC00\uAE4C\uC6B8\uC218\uB85D \uACA8\uC6B8\uC774 \uB530\uB73B\uD558\uB2E4. \uB192\uC740 \uC0B0\uC740 \uC5EC\uB984\uC5D0\uB3C4 \uC11C\uB298\uD558\uB2E4.":"\uC6B0\uB9AC\uB098\uB77C\uB294 \uC5EC\uB984\uC5D0 \uBE44\uAC00 \uAC00\uC7A5 \uB9CE\uC774 \uC628\uB2E4. \uD55C \uD574 \uAC15\uC218\uB7C9\uC758 \uC808\uBC18 \uB118\uAC8C \uC5EC\uB984\uC5D0 \uBAB0\uB9B0\uB2E4."} \uB2EC\uC744 \uC62E\uAE30\uBA70 \uC0C9\uC774 \uBC14\uB00C\uB294 \uBAA8\uC2B5\uC744 \uBCF4\uC790.</p>${_l("mo","\uB2EC",1,12,1,s?1:7,f=>f+"\uC6D4")}<button class="act" id="pl">\uD55C \uD574\uB97C \uC774\uC5B4 \uBCF4\uAE30</button><div class="grad" style="background:linear-gradient(90deg,${s?"#334d9e,#6badd6,#f7f2c7,#f29e4d,#b82924":"#f6f1de,#b3daca,#4da8bd,#2166a8,#1f2970"})"></div><div class="gradT"><span>${s?"\uC601\uD558 25\u2103":"0mm"}</span><span>${s?"0\u2103 \uB458\uB808":"200mm"}</span><span>${s?"28\u2103":"400mm"}</span></div><h2 id="sn"></h2><canvas class="ch" id="ch" role="img" aria-label="\uC6D4\uD3C9\uADE0 \uAE30\uC628\uACFC \uAC15\uC218\uB7C9 \uADF8\uB798\uD504"></canvas><p id="st"></p><div class="chips" id="ss"></div><p class="note">1991\uB144\uBD80\uD130 2020\uB144\uAE4C\uC9C0\uC758 \uD3C9\uADE0\uC774\uB2E4. \uD55C \uD574 \uAC12\uC740 \uAE30\uC0C1\uCCAD \uAE30\uD6C4 \uD1B5\uACC4, \uB2EC\uB9C8\uB2E4\uC758 \uAC12\uC740 \uC138\uACC4 \uAE30\uC0C1 \uC790\uB8CC(GHCN)\uB97C \uC37C\uB2E4. \uAD00\uCE21\uC18C \uC0AC\uC774\uC758 \uC0C9\uC740 \uAC70\uB9AC\uC640 \uB545 \uB192\uC774\uB85C \uC148\uD55C \uCD94\uC815\uC774\uB2E4.${s?" \uAC80\uC740 \uC120\uC740 5\u2103\uB9C8\uB2E4 \uADF8\uC740 \uB4F1\uC628\uC120\uC774\uB2E4.":""}</p>`);let[r,a,o]=await Promise.all([t.climate(),t.base(),t.need("place")]);if(!e())return;pt.uRange.value.set(-25,28,0,400),t.ink(!0),t.showLines({nation:1,sido:.35});let c=(f=>r.st.find(p=>p.n===f))("\uC11C\uC6B8"),h=s?1:7,u=r.st.filter(f=>f.mt),d=()=>{let f=(Math.round(h)+11)%12;t.S.lab.set("c",r.st.map(p=>{let v=p.mt?s?p.mt[f].toFixed(1)+"\u2103":$t(p.mp[f])+"mm":"";return te(p.n,p.x,p.y,{size:16,mark:"dot",mc:p.mt?"#262b2d":"#8a8f8c",ms:4,sub:v||void 0,r:p===c?0:p.mt?1:4,max:p.mt?2e3:330,click:()=>m(p)})}))},m=f=>{c=f,Z("#sn",i).textContent=f.n,Z("#st",i).textContent=`\uD55C \uD574 \uD3C9\uADE0 \uAE30\uC628 ${f.t}\u2103, \uD55C \uD574 \uAC15\uC218\uB7C9 ${$t(f.p)}mm. \uAD00\uCE21\uC18C \uB192\uC774\uB294 ${$t(f.e)}m\uB2E4.`;let p=Z("#ch",i);p.hidden=!f.mt,f.mt&&Eg(p,{bars:f.mp,line:f.mt,color:"#3f8fc0",cl:"#c8442e"}),me(i,"#ss button",v=>v.setAttribute("aria-pressed",v.textContent===f.n)),d()};for(let f of u){let p=xe(`<button aria-pressed="false">${f.n}</button>`);p.onclick=()=>m(f),Z("#ss",i).append(p)}t.S.lab.set("w",ze(o,1)),m(c);let g=0,_=(f,p)=>{h=f;let v=Math.round(f)||12;Z("#mo",i).value=v,Z("#moO",i).textContent=v+"\uC6D4",p||t.month(v-1),g!==v&&(g=v,d())};_(h),Z("#mo",i).oninput=f=>{t.play=null,Z("#pl",i).textContent="\uD55C \uD574\uB97C \uC774\uC5B4 \uBCF4\uAE30",_(+f.target.value)},Z("#pl",i).onclick=()=>{if(t.play){t.play=null,Z("#pl",i).textContent="\uD55C \uD574\uB97C \uC774\uC5B4 \uBCF4\uAE30";return}Z("#pl",i).textContent="\uBA48\uCD94\uAE30";let f=+Z("#mo",i).value;t.play=p=>(f+=p*.9,f>12.5&&(f-=12),pt.uMonth.value=(f-1+12)%12,_(f,1),!0)}}var Ag={dist:'<path d="M4 17 17 4l5 5L9 22z"/><path d="m8 13 2 2M11 10l3 3M14 7l2 2"/>',cut:'<path d="M3 21h20"/><path d="m3 17 5-7 4 4 5-9 6 12"/>',ex:'<path d="M4 21 12 7l8 14z"/><path d="M23 6v13M20.500 8.500 23 6l2.500 2.500M20.500 16.500 23 19l2.500-2.500" transform="translate(-1 0)"/>',name:'<path d="M5 20 12 5l7 15M7.500 15h9"/>',set:'<circle cx="13" cy="13" r="3.500"/><path d="M13 3.500v3M13 19.500v3M3.500 13h3M19.500 13h3M6.300 6.300l2.100 2.100M17.600 17.600l2.100 2.100M6.300 19.700l2.100-2.100M17.600 8.400l2.100-2.100"/>',full:'<path d="M4 9V4h5M22 9V4h-5M4 17v5h5M22 17v5h-5"/>'};function bh(i){let t={},e=Z("#tools"),n=null,s=[],r=(v,S,x)=>{let A=xe(`<button aria-label="${S}" title="${S}"><svg viewBox="0 0 26 26" aria-hidden="true">${Ag[v]}</svg>${S}</button>`);return A.onclick=x,e.append(A),A};t.xy=(v,S)=>{let A=.00669437999014,E=A/(1-A),T=Math.PI/180,C=j=>6378137*((1-A/4-3*A*A/64)*j-(3*A/8+3*A*A/32)*Math.sin(2*j)+15*A*A/256*Math.sin(4*j)),y=S*T,b=Math.sin(y),I=Math.cos(y),N=Math.tan(y),O=6378137/Math.sqrt(1-A*b*b),H=E*I*I,X=(v-127.5)*T*I,G=N*N;return{x:O*(X+(1-G+H)*X**3/6)/10,y:(C(y)-C(38*T)+O*N*(X*X/2+(5-G+9*H)*X**4/24))/10}};let a=r("dist","\uAC70\uB9AC",()=>c("dist")),o=r("cut","\uB2E8\uBA74\uB3C4",()=>c("cut")),l=r("ex","\uB192\uC774",()=>{let v=Z("#sheet");if(n==="ex"){t.reset();return}t.reset(),n="ex",l.setAttribute("aria-pressed",!0),v.hidden=!1,v.innerHTML=`<header><b>\uB192\uC774 \uBD80\uD480\uB9AC\uAE30</b><button>\uB2EB\uAE30</button></header><div class="rng"><label for="exR">\uC0B0\uC744 \uC2E4\uC81C\uBCF4\uB2E4 \uB192\uAC8C \uADF8\uB9AC\uAE30</label><output id="exO">${i.exV}\uBC30</output><input id="exR" type="range" min="1" max="6" step="0.500" value="${i.exV}"></div><p style="margin:0">1\uBC30\uAC00 \uC2E4\uC81C \uBAA8\uC2B5\uC774\uB2E4. \uB098\uB77C \uC804\uCCB4\uB97C \uBCFC \uB54C\uB294 \uC0B0\uC774 \uB108\uBB34 \uB0AE\uC544 \uBCF4\uC5EC\uC11C \uBD80\uD480\uB824 \uADF8\uB9B0\uB2E4.</p>`,Z("button",v).onclick=t.reset,Z("#exR").oninput=S=>i.exag(+S.target.value)});r("name","\uC774\uB984",v=>{let S=i.S.lab;S.on=!S.on,v.currentTarget.setAttribute("aria-pressed",!S.on),i.say(S.on?"\uC774\uB984\uC744 \uBCF4\uC5EC \uC900\uB2E4.":"\uC774\uB984\uC744 \uAC10\uCD98\uB2E4."),i.S.wake()}),document.fullscreenEnabled&&r("full","\uC804\uCCB4 \uD654\uBA74",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>i.say("\uC5EC\uAE30\uC5D0\uC11C\uB294 \uC804\uCCB4 \uD654\uBA74\uC744 \uC4F8 \uC218 \uC5C6\uB2E4."))),r("set","\uC124\uC815",()=>u());function c(v){let S=n===v;t.reset(),!S&&(n=v,s=[],(v==="dist"?a:o).setAttribute("aria-pressed",!0),Z("#app").classList.add("aim"),i.say(v==="dist"?"\uC9C0\uB3C4\uC5D0\uC11C \uB450 \uACF3\uC744 \uB20C\uB7EC \uBCF4\uC790.":"\uC790\uB97C \uACF3\uC758 \uC2DC\uC791\uACFC \uB05D\uC744 \uB20C\uB7EC \uBCF4\uC790.",0))}t.reset=()=>{n=null,s=[],e.querySelectorAll("[aria-pressed]").forEach(v=>{v!==e.children[3]&&v.removeAttribute("aria-pressed")}),Z("#app").classList.remove("aim"),Z("#sheet").hidden=!0,i.say(""),i.dropLine("tool"),i.S.lab.set("tool",null),i.S.cam.fly?.path&&i.S.cam.stop()};let h=v=>{if(i.dropLine("tool"),v.length>1){let S=i.line("tool",()=>new Kt([v.flatMap(x=>[x[0]*100,-x[1]*100])],{color:"#ffd23f",width:5,lift:.03,step:3}));S.k=1,S.want=1}i.S.wake()};t.click=v=>{if(n!=="dist"&&n!=="cut")return!1;if(!v)return!0;if(s.push([v.x,v.z]),i.S.lab.set("tool",s.map((x,A)=>{let E=0;for(let T=1;T<=A;T++)E+=Math.hypot(s[T][0]-s[T-1][0],s[T][1]-s[T-1][1]);return{t:A?(E<10?E.toFixed(1):$t(E))+" km":"\uC2DC\uC791",x:x[0]*100,y:-x[1]*100,mark:"dot",mc:"#d9342b",ms:6,size:19,r:0,force:1,badge:"#fff8e0",c:"#262b2d"}})),h(s),n==="dist"){if(s.length>1){let x=s.slice(1).reduce((A,E,T)=>A+Math.hypot(E[0]-s[T][0],E[1]-s[T][1]),0);i.say(`\uACE7\uC740 \uAC70\uB9AC\uB85C ${x<10?x.toFixed(1):$t(x)}km\uB2E4. \uC774\uC5B4\uC11C \uB354 \uB20C\uB7EC\uB3C4 \uB41C\uB2E4.`,0)}}else if(s.length===2){let[x,A]=s;t.profile(x,A)}return!0},t.profile=async(v,S,x)=>{t.reset(),n="pf",o.setAttribute("aria-pressed",!0),h([v,S]);let A=Math.hypot(S[0]-v[0],S[1]-v[1]);i.say("\uB545 \uB192\uC774\uB97C \uC7AC\uB294 \uC911\uC774\uB2E4.",0);let E=480,T=[];for(let B=0;B<=E;B++)T.push([v[0]+(S[0]-v[0])*B/E,v[1]+(S[1]-v[1])*B/E]);let C=[];for(let B=0;B<=E;B+=6)C.push(T[B]);let y=-(S[1]-v[1])/A,b=(S[0]-v[0])/A;if(i.view({x:(v[0]+S[0])/2-y*0,z:(v[1]+S[1])/2+A*.1,d:A*1.45+10,p:44,h:Math.atan2(-(S[0]-v[0])*0+y*-1*0,1)*0},1400),await i.S.ter.ensure(C,A>120?3:A>40?4:5),n!=="pf")return;i.say("");let I=T.map(B=>i.S.ter.heightAt(...B)),N=Math.max(100,...I),O=Math.min(0,Math.max(-400,Math.min(...I))),H=Z("#sheet");H.hidden=!1;let X=I.indexOf(Math.max(...I));H.innerHTML=`<header><b>${x||"\uB545\uC744 \uC790\uB978 \uC606\uBAA8\uC2B5"}</b><span>\uAE38\uC774 ${A<10?A.toFixed(1):$t(A)}km, \uAC00\uC7A5 \uB192\uC740 \uACF3 \uC57D ${$t(Math.max(...I))}m</span><button>\uB2EB\uAE30</button></header><canvas></canvas>`,Z("button",H).onclick=t.reset;let G=Z("canvas",H),j=B=>{let st=Math.min(2,devicePixelRatio||1),lt=G.clientWidth,xt=G.clientHeight;if(!lt)return;G.width=lt*st,G.height=xt*st;let rt=G.getContext("2d");rt.scale(st,st);let Gt=58,ee=14,qt=16,Y=24,J=Tt=>Gt+(lt-Gt-ee)*Tt/E,ct=Tt=>qt+(xt-qt-Y)*(N-Tt)/(N-O);rt.font='500 14px "IBM Plex Sans KR",sans-serif';let It=[50,100,200,250,500,1e3].find(Tt=>(N-O)/Tt<=5)||1e3;rt.textAlign="right";for(let Tt=Math.ceil(O/It)*It;Tt<=N;Tt+=It)rt.strokeStyle="#d9cfb6",rt.lineWidth=1,rt.beginPath(),rt.moveTo(Gt,ct(Tt)+.5),rt.lineTo(lt-ee,ct(Tt)+.5),rt.stroke(),rt.fillStyle="#5a5f5c",rt.fillText($t(Tt)+"m",Gt-7,ct(Tt)+5);O<0&&(rt.fillStyle="#a9d3e6",rt.fillRect(Gt,ct(0),lt-Gt-ee,ct(O)-ct(0)));let vt=rt.createLinearGradient(0,ct(N),0,ct(0));vt.addColorStop(0,"#a5673c"),vt.addColorStop(.45,"#d9b05c"),vt.addColorStop(1,"#8fb56c"),rt.beginPath(),rt.moveTo(J(0),ct(O)),I.forEach((Tt,ve)=>rt.lineTo(J(ve),ct(Math.max(O,Tt)))),rt.lineTo(J(E),ct(O)),rt.closePath(),rt.fillStyle=vt,rt.fill(),rt.beginPath(),I.forEach((Tt,ve)=>rt.lineTo(J(ve),ct(Math.max(O,Tt)))),rt.strokeStyle="#4a3420",rt.lineWidth=1.8,rt.stroke(),rt.fillStyle="#5a5f5c",rt.textAlign="center";for(let Tt=0;Tt<=4;Tt++)rt.fillText($t(A*Tt/4)+"km",Math.min(lt-28,Math.max(Gt+10,J(E*Tt/4))),xt-6);rt.strokeStyle="#d9342b",rt.lineWidth=2,rt.beginPath(),rt.moveTo(J(B),qt),rt.lineTo(J(B),xt-Y),rt.stroke(),rt.beginPath(),rt.arc(J(B),ct(Math.max(O,I[B])),5,0,7),rt.fillStyle="#d9342b",rt.fill(),rt.font='700 15px "IBM Plex Sans KR",sans-serif',rt.textAlign=J(B)>lt-90?"right":"left",rt.fillStyle="#262b2d",rt.fillText(I[B]<0?`\uBC14\uB2E4 ${$t(-I[B])}m`:$t(I[B])+"m",J(B)+(J(B)>lt-90?-9:9),qt+6),i.S.lab.set("tool",[{t:I[B]<0?"\uBC14\uB2E4":$t(I[B])+"m",x:T[B][0]*100,y:-T[B][1]*100,mark:"dot",mc:"#d9342b",ms:7,size:18,force:1,r:0,badge:"#fff8e0",c:"#262b2d"}]),i.S.wake()};j(X),G.onpointermove=G.onpointerdown=B=>{let st=G.getBoundingClientRect();j(Math.max(0,Math.min(E,Math.round((B.clientX-st.left-58)/(st.width-72)*E))))}},t.fly=(v,S)=>{let x=Z("#sheet");t.reset(),x.hidden=!1,x.innerHTML=`<header><b>${S.name}</b><span id="flT"></span><button id="flP">\uC7A0\uAE50 \uBA48\uCDA4</button><button id="flX">\uADF8\uB9CC</button></header>`;let A={d:S.d,p:S.p,sec:S.sec,onstep:(T,C)=>{let y=Math.round(T*100);if(y!==A.q){A.q=y;let b=i.region(C[0],C[1]);Z("#flT").textContent=`${b?b.n+", ":""}${y}% \uC9C0\uB0AC\uB2E4`}},end:()=>{x.hidden=!0,S.end&&S.end()}};i.S.cam.go({x:v[0][0],z:v[0][1],d:S.d*1.4,p:S.p+8},1800);let E=i.seq;setTimeout(()=>{i.seq===E&&!x.hidden&&(i.S.cam.follow(v,A),A.live=i.S.cam.fly)},2300),Z("#flX",x).onclick=()=>{i.S.cam.stop(),x.hidden=!0},Z("#flP",x).onclick=T=>{let C=i.S.cam.fly;!C||!C.path||(C.paused=!C.paused,T.target.textContent=C.paused?"\uB2E4\uC2DC \uB0A0\uAE30":"\uC7A0\uAE50 \uBA48\uCDA4")},i.S.cam.onstop=()=>{x.hidden=!0,i.S.cam.onstop=null}};function u(){let v=Z("#dlg"),S=i.S.lab.scale,x=(E,T,C)=>`<div class="chips" id="${E}">${T.map(([y,b])=>`<button data-k="${y}" aria-pressed="${String(y)===String(C)}">${b}</button>`).join("")}</div>`;v.innerHTML=`<h2>\uC124\uC815</h2><b>\uADF8\uB9BC \uD488\uC9C8</b>${x("sT",[["auto","\uAE30\uAE30\uC5D0 \uB9DE\uCDA4"],["high","\uB192\uC74C"],["mid","\uBCF4\uD1B5"],["low","\uAC00\uBCCD\uAC8C"]],i.store.get("tier")||"auto")}<b>\uC9C0\uB3C4 \uAE00\uC790 \uD06C\uAE30</b>${x("sF",[[1,"\uBCF4\uD1B5"],[1.25,"\uD06C\uAC8C"],[1.5,"\uC544\uC8FC \uD06C\uAC8C"]],S)}<b>\uB4F1\uACE0\uC120</b>${x("sC",[[1,"\uBCF4\uAE30"],[0,"\uAC10\uCD94\uAE30"]],i.contour?1:0)}<b>\uD587\uBE5B\uC774 \uB4DC\uB294 \uCABD</b>${x("sS",[["95,22","\uC544\uCE68"],["138,38","\uD55C\uB0AE \uC55E"],["200,55","\uD55C\uB0AE"],["262,20","\uC800\uB141"]],`${i.sunAz||138},${i.sunEl||38}`)}<button class="act alt" id="sB">\uC774 \uAE30\uAE30\uC5D0\uC11C \uC5BC\uB9C8\uB098 \uB9E4\uB044\uB7EC\uC6B4\uC9C0 \uC7AC\uAE30</button><p id="sR" class="note" style="margin-top:0">\uC9C0\uAE08 \uD488\uC9C8\uC740 ${{high:"\uB192\uC74C",mid:"\uBCF4\uD1B5",low:"\uAC00\uBCCD\uAC8C"}[i.S.tier]}\uC774\uB2E4.</p><details><summary style="min-height:44px;padding-top:9px">\uC790\uB8CC \uCD9C\uCC98</summary><p style="font-size:15px">\uC704\uC131\uC0AC\uC9C4: ESA WorldCover Sentinel-2 2021 \uD569\uC131(\uCF54\uD398\uB974\uB2C8\uCFE0\uC2A4 \uC13C\uD2F0\uB110 \uC790\uB8CC\uB97C \uACE0\uCCD0 \uC500, CC BY 4.0). \uB545 \uB192\uC774: Copernicus DEM GLO-30 \xA9 DLR e.V. 2010-2014, \xA9 Airbus Defence and Space GmbH 2014-2018, \uC720\uB7FD\uC5F0\uD569\uACFC ESA \uC81C\uACF5. \uB545\uC758 \uC4F0\uC784: \xA9 ESA WorldCover 2021. \uBC14\uB2E4 \uBC11: Mapzen \uC9C0\uD615 \uD0C0\uC77C(ETOPO1, GEBCO). \uACBD\uACC4, \uAE38, \uAC15: \xA9 OpenStreetMap contributors, Overture Maps Foundation(ODbL). \uBC24 \uBD88\uBE5B: NOAA VIIRS, \uC138\uACC4\uC740\uD589 Light Every Night(CC BY 4.0). \uC778\uAD6C \uBD84\uD3EC: Meta\uC640 CIESIN\uC758 \uACE0\uD574\uC0C1\uB3C4 \uC815\uC8FC \uC9C0\uB3C4(CC BY 4.0). \uC778\uAD6C: \uD589\uC815\uC548\uC804\uBD80. \uAE30\uD6C4: \uAE30\uC0C1\uCCAD, NOAA GHCN-Daily. 3D \uC5D4\uC9C4: three.js(MIT).</p></details><button class="act" id="sX">\uB2EB\uAE30</button>`,v.showModal();let A=(E,T)=>v.querySelectorAll("#"+E+" button").forEach(C=>C.onclick=()=>{v.querySelectorAll("#"+E+" button").forEach(y=>y.setAttribute("aria-pressed",y===C)),T(C.dataset.k)});A("sT",E=>{i.store.set("tier",E==="auto"?"":E),location.reload()}),A("sF",E=>{i.S.lab.scale=+E,i.store.set("font",E),i.S.lab.cache.clear(),i.S.wake()}),A("sC",E=>{i.contour=+E,i.to("con",pt.uContour,+E)}),A("sS",E=>{[i.sunAz,i.sunEl]=E.split(",").map(Number),i.sunTo([i.sunAz,i.sunEl]),i.S.wake()}),Z("#sX",v).onclick=()=>v.close(),Z("#sB",v).onclick=()=>{v.close(),i.say("\uC9C0\uB9AC\uC0B0 \uB458\uB808\uB97C \uB3CC\uBA70 \uC7AC\uB294 \uC911\uC774\uB2E4. 8\uCD08\uCBE4 \uAC78\uB9B0\uB2E4.",0);let E=t.xy(127.73,35.337);i.S.cam.go({x:E.x/100,z:-E.y/100,d:34,p:26,h:0},900);let T=0,C=0,y=0,b=0,I=0,N=()=>{let O=performance.now();if(!C){if(i.S.cam.fly||i.S.ter.active){I=O,requestAnimationFrame(N);return}C=O,I=O}let H=O-I;if(I=O,T++,b=Math.max(b,H),i.S.cam.t.h=i.S.cam.c.h=y+=H*.03,i.S.cam.dirty=!0,i.S.wake(),O-C<6e3)requestAnimationFrame(N);else{let X=T/((O-C)/1e3);i.say(`1\uCD08\uC5D0 ${X.toFixed(0)}\uBC88 \uADF8\uB838\uB2E4. ${X>50?"\uC544\uC8FC \uB9E4\uB044\uB7FD\uB2E4.":X>28?"\uC218\uC5C5\uC5D0 \uC4F0\uAE30\uC5D0 \uB109\uB109\uD558\uB2E4.":"\uB290\uB9AC\uB2E4. \uC124\uC815\uC5D0\uC11C \uADF8\uB9BC \uD488\uC9C8\uC744 \uB0AE\uCD94\uC5B4 \uBCF4\uC790."}`,9e3)}};requestAnimationFrame(N)}}let d=null,m=Z("#q"),g=Z("#hits"),_=async()=>{let[v,S]=await Promise.all([i.need("admin"),i.need("place")]);d=[...v.sido.map(x=>({n:x.n,k:x.s,t:"\uC2DC\xB7\uB3C4",x:x.c[0],y:x.c[1],d:Math.max(60,Math.sqrt(x.a)*2.8),r:0})),...v.sgg.filter(x=>x.n!=="\uC138\uC885\uC2DC").map(x=>({n:x.n,t:v.sido[x.s].s,x:x.c[0],y:x.c[1],d:Math.max(14,Math.sqrt(x.a)*2.6),r:1})),...S.peak.map(x=>({n:x.n,t:"\uC0B0 "+$t(x.h)+"m",x:x.x,y:x.y,d:x.h>1300?20:11,r:1,q:x.d,p:25})),...S.isle.map(x=>({n:x.n,t:"\uC12C",x:x.x,y:x.y,d:x.n==="\uB3C5\uB3C4"?7:x.n==="\uC81C\uC8FC\uB3C4"?100:36,r:1,p:32})),...S.plain.map(x=>({n:x.n,t:"\uD3C9\uC57C",x:x.x,y:x.y,d:80,r:2,q:x.d})),...S.sea.map(x=>({n:x.n,t:"\uBC14\uB2E4",x:x.x,y:x.y,d:x.r===1?700:x.r===2?300:40,r:2}))]},f=v=>{g.hidden=!0,m.blur(),m.value="",i.at(v,v.d,0,v.p||44),i.pop({n:v.n,d:v.q||"",s:v.t,x:v.x,y:v.y}),innerWidth<761&&Z("#app").classList.add("shut")},p=async()=>{d||await _();let v=m.value.trim().replace(/\s/g,"");if(!v){g.hidden=!0;return}let S=d.filter(x=>x.n.replace(/\s/g,"").includes(v)||x.k&&x.k.includes(v)).sort((x,A)=>A.n.startsWith(v)-x.n.startsWith(v)||x.r-A.r||x.n.length-A.n.length).slice(0,9);if(g.innerHTML="",g.hidden=!1,!S.length){g.append(xe('<li style="padding:10px">\uCC3E\uB294 \uC774\uB984\uC774 \uC5C6\uB2E4. \uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uCC3E\uC544\uBCF4\uC790.</li>'));return}for(let x of S){let A=xe(`<li><button>${x.n}<span>${x.t}</span></button></li>`);A.firstChild.onclick=()=>f(x),g.append(A)}t.first=S[0]};return m.oninput=p,m.onfocus=()=>m.value&&p(),m.onkeydown=v=>{v.key==="Enter"&&t.first&&!g.hidden&&f(t.first),v.key==="Escape"&&(m.value="",g.hidden=!0,m.blur()),v.key==="ArrowDown"&&(g.querySelector("button")?.focus(),v.preventDefault())},document.addEventListener("pointerdown",v=>{Z("#find").contains(v.target)||(g.hidden=!0)}),t}var Z=(i,t=document)=>t.querySelector(i),xe=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild},bl={get(i){try{return localStorage.getItem("atlas."+i)}catch{return null}},set(i,t){try{localStorage.setItem("atlas."+i,t)}catch{}}},$t=i=>(Math.round(i)||0).toLocaleString("ko-KR"),Th=new URLSearchParams(location.search);function Rg(){let i=Th.get("t")||bl.get("tier");if(Hn[i])return i;let t="";try{let s=document.createElement("canvas").getContext("webgl2"),r=s.getExtension("WEBGL_debug_renderer_info");t=r?s.getParameter(r.UNMASKED_RENDERER_WEBGL):"",s.getExtension("WEBGL_lose_context")?.loseContext()}catch{}let e=navigator.deviceMemory||8,n=navigator.hardwareConcurrency||4;return/SwiftShader|llvmpipe|Basic Render/i.test(t)||e<=4||n<=2?"low":/Mali|Adreno|PowerVR|UHD|HD Graphics|Iris/i.test(t)||n<=4||matchMedia("(pointer:coarse)").matches?"mid":"high"}var D={store:bl,G:pt,Line:Kt,Fills:xn,chapters:Zs,D:{},nf:$t};window.A=D;var Ys=D,Cg=i=>fetch("data/"+i+".json").then(t=>{if(!t.ok)throw new Error(i+" "+t.status);return t.json()});D.need=async i=>D.D[i]||(D.D[i]=await Cg(i));var to=(i,t)=>{Z("#bootT").textContent=i,Z("#boot u").style.width=t+"%"};D.styles={sat:0,relief:1,hanji:2,night:3,land:4,blank:5,temp:6,rain:7};var Ig={sat:"sat",land:"sat",night:"night"},wh={sat:["#cfdde2","#8fb0c6"],land:["#dbe3dc","#a9bfc4"],night:["#0b1220","#111c33"],hanji:["#e9e0c8","#d9cdb0"],relief:["#e6ecea","#c4d6dc"],blank:["#eceae0","#dcdfdc"],temp:["#eceae0","#dcdfdc"],rain:["#eceae0","#dcdfdc"]},vl=new kt,yl=new kt,Ml=0;D.setStyle=(i,t)=>{if(t&&(D.userStyle=i),D.style===i)return;let e=pt.uStyle.value;D.style===void 0?e.set(D.styles[i],D.styles[i],1):e.set(e.z>=.5?e.y:e.x,D.styles[i],0),D.style=i;let n=Ig[i]||"paper";D.S.lab.theme!==n&&(D.S.lab.theme=n,D.S.lab.cache.clear()),vl.setStyle(wh[i][0],He),yl.setStyle(wh[i][1],He),Ml=1,D.S.sky.material.uniforms.uNightK.value=i==="sat"||i==="land"?1:0,D.sunTo(i==="relief"||i==="hanji"||i==="blank"||i==="temp"||i==="rain"?[315,42]:[D.sunAz||138,D.sunEl||38]),i==="night"&&!D.nightOn&&(D.nightOn=1,new Os().load("data/night.webp",s=>{s.flipY=!1,s.generateMipmaps=!0,s.minFilter=Fe,s.anisotropy=4,s.needsUpdate=!0,pt.uNight.value=s,D.S.wake()})),(i==="temp"||i==="rain")&&D.climate(),document.querySelectorAll("#styles button").forEach(s=>s.setAttribute("aria-checked",s.dataset.k===i)),D.S.wake()};D.sunTo=([i,t])=>{let e=i*Math.PI/180,n=t*Math.PI/180;D.sunT=new k(Math.sin(e)*Math.cos(n),Math.sin(n),-Math.cos(e)*Math.cos(n))};var eo={};D.to=(i,t,e,n=5)=>{eo[i]={u:t,v:e,sp:n},D.S.wake()};D.month=i=>{D.mon=i;let t=pt.uMonth.value;D.to("mon",pt.uMonth,i,4)};var Eh=null;D.climate=()=>Eh||(Eh=D.need("climate").then(i=>{let t=i.g,e=128,n=new Uint16Array(e*4*e*3*2),s=Es.toHalfFloat,r=l=>[-.5*l*l*l-2*-.5*l*l+-.5*l,(-.5+2)*l*l*l-(-.5+3)*l*l+1,-(-.5+2)*l*l*l+(2*-.5+3)*l*l- -.5*l,-.5*l*l- -.5*l*l*l].map((h,u)=>h),a=(l,c,h)=>{let u=Math.floor(c),d=Math.floor(h),m=r(c-u),g=r(h-d),_=0;for(let f=0;f<4;f++)for(let p=0;p<4;p++)_+=l[Math.max(0,Math.min(t-1,d-1+f))*t+Math.max(0,Math.min(t-1,u-1+p))]*m[p]*g[f];return _};for(let l=0;l<12;l++)for(let c=0;c<e;c++)for(let h=0;h<e;h++){let u=(h+.5)/e*t-.5,d=(c+.5)/e*t-.5,m=((Math.floor(l/4)*e+c)*e*4+l%4*e+h)*2;n[m]=s(a(i.m[l].t,u,d)/10),n[m+1]=s(Math.max(0,a(i.m[l].p,u,d)))}let o=new cn(n,e*4,e*3,Mi,hn);return o.minFilter=o.magFilter=Me,o.needsUpdate=!0,pt.uClim.value=o,D.S.wake(),i}));var We={};D.lines=We;D.line=(i,t)=>{if(!We[i]){let e=t();e.k=0,e.visible=!1,e.u.uAlpha.value=0,D.S.over.add(e),We[i]=e}return We[i]};var Pg=(i,t)=>i.map(e=>{let n=[e[0],e[1]];for(let s=2;s<e.length-2;s+=2)Math.hypot(e[s]-n[n.length-2],e[s+1]-n[n.length-1])>t&&n.push(e[s],e[s+1]);return n.push(e[e.length-2],e[e.length-1]),n});D.line2=(i,t,e,n=550)=>{D.line(i,()=>{let s=new Kt(t,e);return s.far=0,s}),D.line(i+"~",()=>{let s=new Kt(Pg(t,n),{...e,smooth:3});return s.far=1,s.twin=i,s})};D.showLines=i=>{for(let t in We)We[t].want=0;for(let t in i)We[t]&&(We[t].want=i[t]);D.S.wake()};D.dropLine=i=>{let t=We[i];t&&(D.S.over.remove(t),t.geometry.dispose(),t.material.dispose(),delete We[i])};var un={};D.fillsets=un;D.fill=(i,t)=>{if(!un[i]){let e=t();e.set(()=>null,!0),un[i]=e,D.S.ter.fillScene.add(e)}return un[i]};D.showFill=(i,t,e,n)=>{for(let s in un)s!==i&&s!==e&&un[s].set(()=>null);i&&un[i].set(t),e&&un[e].set(n),D.activeFill=i,D.S.wake()};D.base=async()=>{let i=await D.need("admin");D.fill("sido",()=>{let e=new xn([...i.sido,...i.kp]);return e.material.blendDst=Gr,e.renderOrder=2,e}),D.line("sido",()=>new Kt(i.ls,{color:"#fffaf0",width:2.4,smooth:1})),D.line("sgg",()=>new Kt(i.lg,{color:"#fffaf0",width:1.1,smooth:1})),D.line("kp",()=>new Kt(i.lk,{color:"#fffaf0",width:1.8,smooth:1}));let t=await D.need("nation");return D.line("nation",()=>new Kt(t.b,{color:"#e8543a",width:2.6,smooth:1})),D.line("mdl",()=>new Kt(t.b.slice(0,1),{color:"#e8543a",width:3.4,smooth:1})),i};D.ink=i=>{for(let t of["sido","sgg","kp"])We[t]&&We[t].u.uCol.value.setStyle(i?"#6b5b4a":"#fffaf0",He)};D.rivers=async(i=1)=>{let t=await D.need("rivers"),e=/^(압록강|두만강|대동강|한강|낙동강|금강|영산강|섬진강|임진강|북한강)$/;return D.line2("river",t.main.filter(n=>e.test(n.n)).flatMap(n=>n.l),{color:"#3f9fd6",width:3.4,flow:.4,lift:.008}),D.line2("river2",t.main.filter(n=>!e.test(n.n)).flatMap(n=>n.l),{color:"#4aa6d8",width:2.2,flow:.3,lift:.008}),D.line2("river3",t.etc,{color:"#5cb0dc",width:1.1,lift:.007}),t};var Le,Se;D.columns=async i=>{if(i&&!Le){let t=await D.need("pop");Le=new Wa(t.v,t.size),Le.k=0,D.S.over.add(Le)}Le&&(Le.want=i?1:0),D.S.wake()};D.wind=(i,t)=>{i&&!Se&&(Se=new Xa(D.S.tier==="low"?420:900),D.S.over.add(Se),Se.k=0),Se&&(Se.want=i?1:0,t&&(Se.dir=t)),D.S.live=i,D.S.wake()};function Lg(i){let t=!1,e=(s,r,a)=>{let o=r-s;return Math.abs(o)<a?r:s+o*Math.min(1,i*5)},n=pt.uStyle.value;n.z<1&&(n.z=Math.min(1,n.z+i*1.9),t=!0),Ml&&(pt.uFogC.value.lerp(vl,Math.min(1,i*3)),pt.uFogC2.value.lerp(yl,Math.min(1,i*3)),Math.abs(pt.uFogC.value.r-vl.r)+Math.abs(pt.uFogC2.value.b-yl.b)<.003&&(Ml=0),t=!0),D.sunT&&pt.uSun.value.distanceTo(D.sunT)>.004&&(pt.uSun.value.lerp(D.sunT,Math.min(1,i*4)).normalize(),D.S.ter.sunDirty=!0,t=!0);for(let s in eo){let r=eo[s],a=r.u.value,o=r.v-a,l=Math.max(.001,Math.abs(r.v)*.001);Math.abs(o)<l?(r.u.value=r.v,delete eo[s]):r.u.value=a+o*Math.min(1,i*r.sp),(s==="sea"||s==="ex")&&(D.S.ter.winDirty=!0,D.S.lab.epoch++),t=!0}for(let s in We){let r=We[s],a=r.want||0;r.k!==a&&(r.k=e(r.k,a,.01),t=!0);let o=1;if(r.far!==void 0){let l=D.S.cam.c.d,c=Math.max(0,Math.min(1,(l-380)/160));o=r.far?c:1-c,r.far&&(r.want=We[r.twin].want)}r.visible=r.k*o>.01,r.u.uAlpha.value=r.k*r.alpha*o,r.visible&&r.u.uFlow.value&&D.S.tier!=="low"&&D.S.cam.c.d<900&&(t=t||!1)}for(let s in un)un[s].tick(i)&&(D.S.ter.fillDirty=!0,t=!0);if(Le){let s=Le.want||0;Le.k!==s&&(Le.k=s>Le.k?Math.min(1,Le.k+i*.75):Math.max(0,Le.k-i*2),t=!0),Le.visible=Le.k>0,Le.u.uGrow.value=1-Math.pow(1-Le.k,2)}return Se&&(Se.k=e(Se.k,Se.want||0,.01),Se.visible=Se.k>.02,Se.u.uAl.value=.85*Se.k,Se.visible&&(Se.u.uT.value+=i,Se.dir&&Se.u.uDir.value.lerp(new Vt(...Se.dir),Math.min(1,i*2)),t=!0)),D.play&&(t=D.play(i)||t),t}D.view=(i,t=1700)=>{let e={x:20,z:-40,d:1420,h:0,p:60,...i},n=D.S,s=n.W>760&&!Z("#app").classList.contains("shut"),r=(n.W-(s?Z("#page").offsetWidth+92:0))/n.H;if(r<1.2&&(e.d*=Math.min(1.5,1.2/r)),e.d>250){let a=D.shiftK(),o=e.d*a,l=e.h*Math.PI/180;e.x-=Math.cos(l)*o,e.z-=Math.sin(l)*o}D.S.cam.go(e,t)};D.shiftK=()=>{let i=D.S.W;if(i<761||Z("#app").classList.contains("shut"))return 0;let t=Z("#page").offsetWidth;return 2*Math.tan(D.S.cam.cam.fov*Math.PI/360)*(i/D.S.H)*((t-92)/2)/i};D.at=(i,t,e=0,n=42,s)=>D.view({x:i.x/100,z:-i.y/100,d:t,h:e,p:n},s);D.exag=i=>{D.exV=i,D.to("ex",pt.uEx,i,4);let t=Z("#exR");t&&(t.value=i,Z("#exO").textContent=i+"\uBC30")};D.say=(i,t=2600)=>{let e=Z("#msg");e.textContent=i,e.hidden=!i,clearTimeout(D.sayT),i&&t&&(D.sayT=setTimeout(()=>e.hidden=!0,t))};var us=null;D.pop=i=>{let t=Z("#pop");us=i,t.hidden=!i,i&&(t.innerHTML=`<button class="x" aria-label="\uB2EB\uAE30">\xD7</button><b>${i.n}</b>${i.d?`<p>${i.d}</p>`:""}${i.s?`<small>${i.s}</small>`:""}`,Z(".x",t).onclick=()=>D.pop(null),D.S.wake())};var hs=new k;function Dg(){if(!us)return;let i=Z("#pop"),t=Math.max(D.S.ter.heightAt(us.x/100,-us.y/100),pt.uSea.value)*.001*pt.uEx.value;hs.set(us.x/100,t,-us.y/100).project(D.S.cam.cam);let e=hs.z>1||Math.abs(hs.x)>1.05||Math.abs(hs.y)>1.05;i.style.visibility=e?"hidden":"";let n=(hs.x*.5+.5)*D.S.W,s=(.5-hs.y*.5)*D.S.H,r=i.offsetWidth,a=i.offsetHeight;i.style.transform=`translate(${Math.round(n-r/2)}px,${Math.round(s-a-24)}px)`}D.lonlat=(i,t)=>{let n=.00669437999014,s=n/(1-n),r=Math.PI/180,a=p=>6378137*((1-n/4-3*n*n/64-5*n**3/256)*p-(3*n/8+3*n*n/32+45*n**3/1024)*Math.sin(2*p)+(15*n*n/256+45*n**3/1024)*Math.sin(4*p)-35*n**3/3072*Math.sin(6*p)),o=a(38*r)+-t*1e3,l=38*r-t*1e3/636e4;for(let p=0;p<6;p++)l-=(a(l)-o)/(6378137*(1-n)/Math.pow(1-n*Math.sin(l)**2,1.5));let c=Math.sin(l),h=Math.cos(l),u=Math.tan(l),d=u*u,m=s*h*h,g=6378137/Math.sqrt(1-n*c*c),_=6378137*(1-n)/Math.pow(1-n*c*c,1.5),f=i*1e3/g;return[127.5+(f-(1+2*d+m)*f**3/6+(5-2*m+28*d-3*m*m+8*s+24*d*d)*f**5/120)/h/r,(l-g*u/_*(f*f/2-(5+3*d+10*m-4*m*m-9*s)*f**4/24))/r]};D.dms=i=>{let t=Math.floor(i),e=Math.floor((i-t)*60);return t+"\uB3C4 "+String(e).padStart(2,"0")+"\uBD84"};D.region=(i,t)=>{let e=D.D.admin;if(!e||!un.sido)return null;let n=un.sido.pick(i,t);return n<0?null:n<e.sido.length?e.sido[n]:{...e.kp[n-e.sido.length],nk:1}};D.sggAt=(i,t)=>{let e=D.D.admin;if(!e)return null;let s=D.fill("sgg",()=>new xn(e.sgg)).pick(i,t);return s<0?null:e.sgg[s]};var Sl=[null,0];D.open=async(i,t=0,e={})=>{let n=Zs.find(c=>c.id===i)||Zs[0];t=Math.min(t,n.subs.length-1),Sl=[n.id,t];let s=D.seq=(D.seq||0)+1;D.tools&&D.tools.reset(),document.documentElement.style.setProperty("--c",n.color),document.querySelectorAll("#tabs button").forEach(c=>c.setAttribute("aria-current",c.dataset.id===n.id));let r=n.subs[t];try{history.replaceState(null,"","#"+n.id+(t?"-"+(t+1):""))}catch{}D.pop(null),D.play=null,D.wind(!1),D.columns(!1),D.S.lab.clear(),D.onpick=null,D.showFill(null),D.ink(!1),D.to("fs",pt.uFillSea,0,4),D.to("sea",pt.uSea,0,3.2),D.to("fa",pt.uFillA,1,6),D.to("con",pt.uContour,D.contour?1:0,5),D.showLines({});let a=Z("#pageIn");a.innerHTML=`<h1>${n.title}</h1><div class="sub" role="tablist">${n.subs.map((c,h)=>`<button role="tab" aria-selected="${h===t}" data-i="${h}">${c.n}</button>`).join("")}</div><div id="body"></div>`,a.scrollTop=0,n.subs.length<2&&Z(".sub",a).remove(),a.querySelectorAll("[role=tab]").forEach(c=>c.onclick=()=>D.open(n.id,+c.dataset.i));let o=Z("#body"),l=()=>D.seq===s;try{await r.go(o,D,l,e)}catch(c){console.error(c),l()&&o.append(xe("<p>\uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uB2E4. \uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uB2E8\uC6D0\uC744 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC790.</p>"))}e.keep||D.S.wake()};D.season=(i,t)=>{i&&D.climate(),D.to("season",pt.uSeason,i?1:0,3),t!==void 0&&D.month(t)};function Ug(){let i=Z("#tabs");for(let e of Zs){let n=xe(`<button data-id="${e.id}" style="--k:${e.color}">${e.n}</button>`);n.onclick=()=>{Z("#app").classList.remove("shut"),D.open(e.id)},i.append(n)}let t=Z("#styles");for(let[e,n]of[["sat","\uC704\uC131\uC0AC\uC9C4"],["relief","\uB545 \uB192\uC774"],["land","\uB545 \uC4F0\uC784"],["night","\uBC24 \uBD88\uBE5B"],["hanji","\uC61B \uC9C0\uB3C4"],["blank","\uBC31\uC9C0\uB3C4"]]){let s=xe(`<button role="radio" aria-checked="false" aria-label="${n}" title="${n}" data-k="${e}"><i style="background-image:url(data/s_${e}.webp)"></i>${n}</button>`);s.onclick=()=>D.setStyle(e,!0),t.append(s)}Z("#fold").onclick=()=>{let e=Z("#app").classList.toggle("shut");Z("#fold").setAttribute("aria-label",e?"\uC124\uBA85 \uD3B4\uAE30":"\uC124\uBA85 \uC811\uAE30"),D.S.wake()},Z("#north").onclick=()=>{let e=D.S.cam.c;D.S.cam.go({h:0,p:Math.max(e.p,50)},700)},innerWidth<761&&Z("#app").classList.add("shut")}function Ng(i){let t=D.S.cam.c;Z("#needle").style.transform=`rotate(${-t.h}deg)`,Z("#needle").style.transformOrigin="20px 20px";let e=2*Math.tan(D.S.cam.cam.fov*Math.PI/360)*i/D.S.H,n=e*110,s=Math.pow(10,Math.floor(Math.log10(n)));for(let r of[5,2])if(s*r<=n){s*=r;break}D.barN!==s+e&&(D.barN=s+e,Z("#bar i").style.width=Math.round(s/e)+"px",Z("#bar b").textContent=s>=1?s+" km":Math.round(s*1e3)+" m"),Dg()}async function Fg(){if(!document.createElement("canvas").getContext("webgl2")){to("\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 3D \uC9C0\uB3C4\uB97C \uB744\uC6B8 \uC218 \uC5C6\uB2E4. \uD06C\uB86C\uC774\uB098 \uC5E3\uC9C0\uC758 \uC0C8 \uBC84\uC804\uC73C\uB85C \uC5F4\uC5B4 \uBCF4\uC790.",0);return}let i=Rg();D.tier=i,Ug();let t=D.S=new Za(Z("#gl"),Z("#lab"),{tier:i,keep:Th.has("keep")});t.tasks.add(Lg),t.onframe=Ng,t.lab.scale=+(bl.get("font")||1),pt.uEx.value=D.exV=2.5,t.cam.c={x:20,z:-40,d:2100,h:0,p:80},t.cam.t={...t.cam.c},D.setStyle("sat"),pt.uSeason.value=0;let e=fetch("data/tiles.json").then(o=>o.json());D.tools=bh(D),t.cam.onclick=o=>{let l=t.el.getBoundingClientRect(),c=o.clientX-l.left,h=o.clientY-l.top,u=t.lab.at(c,h),d=t.cam.hit(o.clientX,o.clientY);if(!D.tools.click(d)){if(u&&!D.onpickFirst){typeof u.click=="function"?u.click(u):D.pop({n:u.n||u.t,d:u.click||"",s:u.info||"",x:u.x,y:u.y});return}d&&(D.onpick&&D.onpick(d.x,d.z)===!0||D.where(d))}},to("\uC704\uC131\uC0AC\uC9C4\uC744 \uD3B4\uB294 \uC911",30);let n=await e;t.ter.setAvail(n),t.wake(),D.climate(),await D.base().catch(o=>console.error(o)),to("\uC0B0\uACFC \uBC14\uB2E4\uB97C \uC138\uC6B0\uB294 \uC911",70);let s=performance.now();for(;!t.ter.quads.get("0_0_0")?.ready&&performance.now()-s<25e3;)await new Promise(o=>setTimeout(o,80));let[r,a]=(location.hash.slice(1)||"land").split("-");await D.open(r,(+a||1)-1),to("",100),Z("#boot").classList.add("off"),setTimeout(()=>Z("#boot").remove(),700),window.ok=1,addEventListener("hashchange",()=>{let[o,l]=location.hash.slice(1).split("-"),c=(+l||1)-1;(o!==Sl[0]||c!==Sl[1])&&D.open(o,c)}),D.need("place").catch(()=>{}),t.el.addEventListener("webglcontextlost",o=>{o.preventDefault(),D.say("\uADF8\uB798\uD53D \uC7A5\uCE58\uAC00 \uBA48\uCDC4\uB2E4. \uC0C8\uB85C \uACE0\uCE68\uC744 \uB20C\uB7EC \uC8FC\uC790.",0)})}D.where=i=>{let t=D.S.ter.heightAt(i.x,i.z),[e,n]=D.lonlat(i.x,i.z),s=D.region(i.x,i.z),r=s&&!s.nk?D.sggAt(i.x,i.z):null,a=s?r&&r.n!==s.n&&s.s!=="\uC138\uC885"?s.n+" "+r.n:s.n:t<.1?"\uBC14\uB2E4":"\uC6B0\uB9AC\uB098\uB77C \uBC16\uC758 \uB545";D.pop({n:a,d:t<.1&&!s?`\uBC14\uB2E4 \uAE4A\uC774 \uC57D ${$t(Math.max(1,-t))}m`:`\uB545 \uB192\uC774 \uC57D ${$t(Math.max(0,t))}m`,s:`\uBD81\uC704 ${D.dms(n)}, \uB3D9\uACBD ${D.dms(e)}`,x:i.x*100,y:-i.z*100})};Fg();export{Z as $,Ys as default,xe as el,$t as nf};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
