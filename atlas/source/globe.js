import * as THREE from 'three';
import {G} from './terrain.js';
// The whole Earth under the map. The detailed sheet of Korea lies on top of it, so one zoom runs from space to a valley.
export const R=6371,HOME=[38,127.5];
const D=Math.PI/180;
export const GU={uE:{value:new THREE.Matrix3()},uMapA:G.uMapA,uSpace:{value:0},uCloud:{value:0},uGrat:{value:0},uPaper:{value:0},uPL:{value:new THREE.Color('#e9e2cf')},uPS:{value:new THREE.Color('#cfe0e6')},uNightG:{value:0},
  uGC:{value:null},uGA:{value:null},uRC:{value:null},uRA:{value:null},uRon:{value:0}};
const V=`in vec3 position;uniform mat4 projectionMatrix,viewMatrix;out vec3 n;out vec3 w;void main(){n=position;w=position*${R}.+vec3(0.,-${R}.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const F=`precision highp float;in vec3 n;in vec3 w;out vec4 O;uniform mat3 uE;uniform float uMapA,uSpace,uCloud,uGrat,uPaper,uNightG,uRon,uTime,uHaze;uniform vec3 uPL,uPS,uFogC,uFogC2,uSun,uCam;uniform vec4 uFog;uniform sampler2D uGC,uGA,uRC,uRA,uNoise;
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
  O=vec4(tone(L),1.);}`;
export class Globe{
  constructor(){const g=new THREE.SphereGeometry(1,160,110);g.deleteAttribute('uv');g.deleteAttribute('normal');
    this.mesh=new THREE.Mesh(g,new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:V,fragmentShader:F,uniforms:{...G,...GU,uHaze:{value:1}}}));this.mesh.frustumCulled=false;this.scene=new THREE.Scene();this.scene.add(this.mesh);this.c=[...HOME];this.t=[...HOME];this.v=[0,0];this.basis();
    const z=new THREE.DataTexture(new Uint8Array([28,52,58,255]),1,1);z.needsUpdate=true;for(const k of['uGC','uGA','uRC','uRA'])GU[k].value=z}
  basis(){const[la,lo]=this.c,p=la*D,l=lo*D,s=Math.sin,c=Math.cos;const E=[-s(l),c(l),0],U=[c(p)*c(l),c(p)*s(l),s(p)],N=[-s(p)*c(l),-s(p)*s(l),c(p)];GU.uE.value.set(E[0],U[0],-N[0],E[1],U[1],-N[1],E[2],U[2],-N[2]);this.B=[E,U,N]}
  pos(lon,lat,h=0,out=new THREE.Vector3()){const p=lat*D,l=lon*D,e=[Math.cos(p)*Math.cos(l),Math.cos(p)*Math.sin(l),Math.sin(p)],[E,U,N]=this.B,d=a=>a[0]*e[0]+a[1]*e[1]+a[2]*e[2];out.set(d(E),d(U),-d(N));out.multiplyScalar(R+h);out.y-=R;return out}
  async load(tier,wake){const im=async(n,w)=>{const b=await(await fetch('data/'+n+'.webp')).blob();return createImageBitmap(b,w?{resizeWidth:w,resizeHeight:w*(n[0]==='r'?.75:.5),resizeQuality:'high'}:{})};
    const tx=(i,rep)=>{const t=new THREE.Texture(i);t.flipY=false;t.colorSpace=THREE.NoColorSpace;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=tier==='low'?2:8;if(rep)t.wrapS=THREE.RepeatWrapping;t.needsUpdate=true;return t};
    const lo=tier==='low',md=tier==='mid'?3072:0;const[a,b]=await Promise.all([im('gl_c',lo?2048:md),im('gl_a')]);GU.uGC.value=tx(a,1);GU.uGA.value=tx(b,1);wake();
    this.region=Promise.all([im('rg_c',lo?2048:md),im('rg_a',lo?1024:0)]).then(([c,d])=>{GU.uRC.value=tx(c);GU.uRA.value=tx(d);this.fade=1;wake()}).catch(()=>{})}
  get home(){return Math.hypot(this.c[0]-HOME[0],this.c[1]-HOME[1])<.02}
  spin(dx,dy){this.t[1]-=dx;this.t[0]=Math.max(-80,Math.min(80,this.t[0]+dy));this.free=1}
  face(la,lo){this.t=[la,lo];this.free=1}
  tick(dt,d){let on=false;if(this.fade){GU.uRon.value=Math.min(1,GU.uRon.value+dt*1.5);if(GU.uRon.value>=1)this.fade=0;on=true}
    if(d<4200)this.free=0;if(!this.free){this.t=[...HOME]}let dl=((this.t[1]-this.c[1])%360+540)%360-180,da=this.t[0]-this.c[0];
    if(Math.abs(dl)+Math.abs(da)>1e-4){const k=1-Math.exp(-dt*(this.free?7:d<4200?5:2.4));this.c[1]+=dl*k;this.c[0]+=da*k;if(Math.abs(dl)+Math.abs(da)<.02)this.c=[this.t[0],this.c[1]+dl];if(!this.free&&this.home)this.c=[...HOME];this.basis();on=true}
    const s=(a,b)=>{const t=Math.max(0,Math.min(1,(d-a)/(b-a)));return t*t*(3-2*t)};GU.uSpace.value=s(1700,5200);GU.uCloud.value=s(2700,6500)*(this.clouds??1);GU.uMapA.value=this.home?1-s(4200,6200):0;return on}
}
