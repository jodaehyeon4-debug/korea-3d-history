import * as THREE from 'three';
import {G} from './terrain.js';
import {model} from './things.js';
// Models standing on the map. They keep a readable size on the screen and make room for one another.
const V=`in vec3 position,normal;in vec3 aC,aM;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;out vec3 vN,vC,vM,vW,vL;
void main(){vL=position;vN=mat3(modelMatrix)*normal;vC=aC;vM=aM;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
export const SHADE=`precision highp float;in vec3 vN,vC,vM,vW,vL;out vec4 O;uniform vec3 uSun,uCam,uFogC;uniform vec4 uFog;uniform float uNightG,uTime,uDim;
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
  O=vec4(tone(L)*uDim,1.);}`;
export const SV=`in vec3 position;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform vec3 uSunL;out vec2 q;void main(){vec3 p=position;float h=max(p.y-.006,0.);p.xz-=uSunL.xz/max(uSunL.y,.35)*h;p.y=.006+(h>0.?0.:0.);q=p.xz;if(position.y<.004)q=vec2(9.);gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p,1.);}`,
  SFR=`precision highp float;in vec2 q;out vec4 O;void main(){if(dot(q,q)>.965)discard;O=vec4(.02,.04,.07,.42);}`;
export class Props{
  constructor(stage){this.S=stage;this.scene=new THREE.Scene();this.list=[];this.mv=[];this.un={...G,uDim:{value:1}};this.v=new THREE.Vector3();this.sel=null;this.sunL={value:new THREE.Vector3(.4,.6,.6)}}
  mat(){return this.m||(this.m=new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:V,fragmentShader:SHADE,uniforms:{...this.un,uNightG:this.S.nightG},side:THREE.DoubleSide}))}
  smat(){return this.sm||(this.sm=new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:SV,fragmentShader:SFR,uniforms:{uSunL:this.sunL},transparent:true,depthWrite:false,stencilWrite:true,stencilRef:0,stencilFunc:THREE.EqualStencilFunc,stencilZPass:THREE.IncrementStencilOp,side:THREE.DoubleSide}))}
  // o: {m model, x,y (10 m), n name, w priority, k relative size, ry}
  set(key,items){this.list=this.list.filter(o=>{if(o.key===key){this.scene.remove(o.mesh);return false}return true});for(const o of items||[]){const mesh=new THREE.Mesh(model(o.m),this.mat());mesh.matrixAutoUpdate=false;mesh.frustumCulled=false;mesh.visible=false;if(this.S.tier!=='low'){const sh=new THREE.Mesh(mesh.geometry,this.smat());sh.matrixAutoUpdate=false;sh.frustumCulled=false;sh.renderOrder=2;mesh.add(sh)}this.scene.add(mesh);this.list.push({k:1,w:0,ry:0,...o,key,mesh,a:0,b:0})}if(this.sel&&!this.list.includes(this.sel))this.sel=null;this.S.wake()}
  clear(){this.scene.clear();this.mv=[];this.list=[];this.sel=null;this.S.lab.set('props',null);this.sig=''}
  // movers: {m, path [[x,z]…] km, n how many, r pixels, alt share of the length, v speed}
  move(key,items){this.mv=this.mv.filter(o=>{if(o.key===key){for(const u of o.u)this.scene.remove(u);return false}return true});for(const o of items||[]){const c=[0];for(let i=1;i<o.path.length;i++)c.push(c[i-1]+Math.hypot(o.path[i][0]-o.path[i-1][0],o.path[i][1]-o.path[i-1][1]));const u=[];for(let i=0;i<(o.n||1);i++){const m=new THREE.Mesh(model(o.m),this.mat());m.matrixAutoUpdate=false;m.frustumCulled=false;this.scene.add(m);u.push(m)}this.mv.push({r:20,v:1,alt:0,...o,key,c,L:c[c.length-1],u,p:u.map((_,i)=>i/u.length+.13*this.mv.length%1)})}this.S.wake()}
  drive(dt,cam,H,d){const px=H/(2*Math.tan(cam.fov*Math.PI/360)),sm=Math.min(1,Math.max(.7,this.S.W/1100));for(const o of this.mv){const at=s=>{s=Math.max(0,Math.min(o.L-1e-4,s));let i=0,j=o.c.length-1;while(j-i>1){const m=(i+j)>>1;o.c[m]<=s?i=m:j=m}const k=(s-o.c[i])/(o.c[i+1]-o.c[i]||1),a=o.path[i],b=o.path[i+1];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]};
      o.u.forEach((m,i)=>{o.p[i]=(o.p[i]+dt*o.v*Math.min(26,Math.max(.4,d*.028))/o.L)%2;const back=o.p[i]>1,t=back?2-o.p[i]:o.p[i],s=t*o.L,[x,z]=at(s),w=Math.max(.5,o.L*.012),a=at(s-w),b=at(s+w);let dx=b[0]-a[0],dz=b[1]-a[1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;if(back){dx=-dx;dz=-dz}const G0=Math.max(this.S.ter.heightAt(x,z),G.uSea.value)*.001*G.uEx.value,y=G0+(o.alt?o.L*o.alt*4*t*(1-t)+.01*d:0);this.v.set(x,y,z);const D=this.v.distanceTo(cam.position),e=Math.min(1,t*o.L/(d*.03),(1-t)*o.L/(d*.03)),q=o.r*sm/px*D*Math.max(.02,e);const c=dx,n=-dz;m.matrix.set(c*q,0,n*q,x,0,q,0,y+q*.04,-n*q,0,c*q,z,0,0,0,1);m.matrixWorldNeedsUpdate=true})}return this.mv.length>0}
  tick(dt,cam,W,H,d){if(this.mv.length)this.drive(dt,cam,H,d);if(!this.list.length)return false;let on=false;this.sunL.value.copy(G.uSun.value);const B=[],px=H/(2*Math.tan(cam.fov*Math.PI/360)),sm=Math.min(1,Math.max(.62,Math.min(W,H*1.6)/1100));const L=this.list,v=this.v;
    for(const o of L){const x=o.x/100,z=-o.y/100;{const h=(a,b)=>Math.max(this.S.ter.heightAt(a,b),G.uSea.value);let m=h(x,z);const g0=m,s=o.s||0;if(s)for(let i=0;i<8;i++)m=Math.max(m,h(x+Math.cos(i*.785)*s*.9,z+Math.sin(i*.785)*s*.9));const E=.001*G.uEx.value,t=Math.min(m*E,g0*E+s*.42);o.gy=o.gy===undefined||Math.abs(t-o.gy)>s*2?t:o.gy+(t-o.gy)*Math.min(1,dt*6)}v.set(x,o.gy,z);o.dd=v.distanceTo(cam.position);v.project(cam);o.sx=(v.x*.5+.5)*W;o.sy=(.5-v.y*.5)*H;o.off=v.z>1||Math.abs(v.x)>1.25||Math.abs(v.y)>1.4}
    const Q=[...L].sort((a,b)=>(b===this.sel)-(a===this.sel)||b.w-a.w);const labs=[];
    for(const o of Q){const r=53*sm*o.k*(this.big||1);let ok=!o.off&&d<(o.max||2600);if(ok&&o!==this.sel)for(const b of B)if(Math.hypot((o.sx-b[0]),(o.sy-b[1])*1.25)<(r+b[2])*.86){ok=false;break}if(ok)B.push([o.sx,o.sy,r]);const t=ok?1:0;if(o.a!==t){o.a+=Math.sign(t-o.a)*Math.min(Math.abs(t-o.a),dt*3.2);on=true}const sb=o===this.sel?1:0;if(o.b!==sb){o.b+=Math.sign(sb-o.b)*Math.min(Math.abs(sb-o.b),dt*1.3);on=true}
      o.mesh.visible=o.a>.01;if(!o.mesh.visible)continue;const e=o.a*o.a*(3-2*o.a),g=o.b*o.b*(3-2*o.b);let s=r/px*o.dd*(1+g*1.9);s=Math.max(s,.02)*e;o.r=r*(1+g*1.9);o.s=s;const c=Math.cos(o.ry),q=Math.sin(o.ry);o.mesh.matrix.set(c*s,0,q*s,o.x/100,0,s,0,o.gy+s*.05,-q*s,0,c*s,-o.y/100,0,0,0,1);o.mesh.matrixWorldNeedsUpdate=true;
      if(o.n&&o.a>.6)labs.push(o)}
    const sig=labs.map(o=>o.n).join('|');if(sig!==this.sig){this.sig=sig;const f=labs.map(o=>({t:o.n,x:o.x,y:o.y,size:o.w>5?17:16,f:'sans',r:-2,w:o.w,prop:o,dy:1,click:()=>this.onpick&&this.onpick(o)}));const old=this.S.lab.sets.get('props')||[];this.S.lab.set('props',f);for(const n of this.S.lab.sets.get('props')||[]){const p=old.find(q=>q.prop===n.prop);if(p)n.a=p.a}on=true}
    return on}
  at(px,py){let m=null,bd=1e9;for(const o of this.list)if(o.a>.5&&o.r){const dy=py-(o.sy-o.r*.35),d=Math.hypot(px-o.sx,dy)/o.r;if(d<1.0&&d<bd){bd=d;m=o}}return m}
}
