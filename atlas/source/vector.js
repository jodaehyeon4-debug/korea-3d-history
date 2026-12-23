import * as THREE from 'three';
import {G,GLSL_COMMON} from './terrain.js';
// All vector data comes as flat [x,y,x,y…] in 10 m steps, y to the north.
export const K=(v)=>v/100;
const LV=GLSL_COMMON+`
in vec3 position;in vec4 aDir;in vec2 aS;uniform mat4 projectionMatrix,viewMatrix;uniform vec2 uRes;uniform float uW,uLift,uFlat,uPx;out vec2 vS;out float vA;out float vD;
void main(){float g=uFlat>0.?uSea:max(uSea,max(ground(position.xz),max(ground(position.xz+aDir.xy*.4),ground(position.xz-aDir.xy*.4))));
  vec4 v=viewMatrix*vec4(position.x,g*.001*uEx,position.z,1.);float dist=length(v.xyz);v.xyz*=1.-uLift-min(.03,.06/dist);
  vec4 q=viewMatrix*vec4(position.x+aDir.x*.05*dist*.1,g*.001*uEx,position.z+aDir.y*.05*dist*.1,1.);
  vec4 a=projectionMatrix*v,b=projectionMatrix*q;vec2 d=(b.xy/b.w-a.xy/a.w)*uRes;d=length(d)>1e-6?normalize(d):vec2(1.,0.);
  float w=uW*uPx*aDir.w;float hw=w*.5+1.*uPx;a.xy+=vec2(-d.y,d.x)*aS.x*hw*2.*aDir.z/uRes*a.w;vS=vec2(aS.x*hw,aS.y);vA=w*.5;vD=dist;gl_Position=a;}`;
const LF=GLSL_COMMON+`in vec2 vS;in float vA,vD;out vec4 O;uniform vec3 uCol;uniform vec4 uDash;uniform float uAlpha,uFlow,uPx,uProg;uniform vec3 uFogC;uniform vec4 uFog;
void main(){float a=1.-smoothstep(vA-.6*uPx,vA+.6*uPx,abs(vS.x));if(vS.y>uProg)discard;
  if(uDash.x>0.){float k=max(.25,pow(2.,floor(log2(vD/uDash.z))));float p=fract(vS.y/(uDash.x*k)-uTime*uDash.w)*uDash.x*k,e=fwidth(vS.y);a*=smoothstep(0.,e*1.5,p)*(1.-smoothstep(uDash.y*k,uDash.y*k+e*1.5,p));}
  vec3 c=uCol;if(uFlow>0.){float k=pow(2.,floor(log2(max(vD,8.)/40.)));float p=fract(vS.y/(26.*k)-uTime*.10);c=mix(c,vec3(1.),smoothstep(.55,1.,p)*uFlow);}
  float hz=1.-exp(-pow(vD/uFog.x,1.6));a*=uAlpha*(1.-hz*.75*uFog.z);if(a<.01)discard;O=vec4(c,a);}`;
export class Line extends THREE.Mesh{
  constructor(lines,{color='#fff',width=2,alpha=1,dash=null,flow=0,lift=.012,step=1.6,flat=false,taper=false,smooth=false}={}){
    const P=[],D=[],S=[],I=[];let n=0;
    for(const l0 of lines){let pts=[];for(let i=0;i<l0.length;i+=2)pts.push([K(l0[i]),-K(l0[i+1])]);if(pts.length<2)continue;
      const q=[pts[0]];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.min(400,Math.max(1,Math.ceil(L/step)));for(let j=1;j<=m;j++)q.push([a[0]+(b[0]-a[0])*j/m,a[1]+(b[1]-a[1])*j/m])}
      if(smooth)for(let r=0;r<smooth;r++)for(let i=1;i<q.length-1;i++){q[i]=[(q[i-1][0]+2*q[i][0]+q[i+1][0])/4,(q[i-1][1]+2*q[i][1]+q[i+1][1])/4]}
      let s=0;const N=q.length;
      for(let i=0;i<N;i++){const a=q[Math.max(0,i-1)],b=q[i],c=q[Math.min(N-1,i+1)];let ax=b[0]-a[0],ay=b[1]-a[1],bx=c[0]-b[0],by=c[1]-b[1];const la=Math.hypot(ax,ay),lb=Math.hypot(bx,by);s+=la;if(la){ax/=la;ay/=la}else{ax=bx/lb;ay=by/lb}if(lb){bx/=lb;by/=lb}else{bx=ax;by=ay}
        let tx=ax+bx,ty=ay+by,t=Math.hypot(tx,ty)||1;tx/=t;ty/=t;const mi=Math.min(1.8,1/Math.max(.35,tx*ax+ty*ay)),w=taper?.35+.65*Math.min(1,i/(N*.8)):1;
        for(const k of[-1,1]){P.push(b[0],0,b[1]);D.push(tx,ty,mi,w);S.push(k,s)}
        if(i){I.push(n-2,n-1,n,n-1,n+1,n)}n+=2}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('aDir',new THREE.BufferAttribute(new Float32Array(D),4));g.setAttribute('aS',new THREE.BufferAttribute(new Float32Array(S),2));g.setIndex(I);
    const u={...G,uRes:Line.res,uPx:Line.px,uW:{value:width},uLift:{value:lift},uFlat:{value:flat?1:0},uCol:{value:new THREE.Color().setStyle(color,THREE.LinearSRGBColorSpace)},uAlpha:{value:alpha},uDash:{value:new THREE.Vector4(...(dash?[dash[0],dash[1],dash[2]||150,dash[3]||0]:[0,0,1,0]))},uFlow:{value:flow},uProg:{value:1e9}};
    super(g,new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:LV,fragmentShader:LF,uniforms:u,transparent:true,depthWrite:false,side:THREE.DoubleSide}));
    this.u=u;this.alpha=alpha;this.frustumCulled=false;this.matrixAutoUpdate=false;this.renderOrder=10}
}
Line.res={value:new THREE.Vector2(1,1)};Line.px={value:1};

// Tinted regions: one mesh, colours looked up by region number so a map can recolour smoothly.
export class Fills extends THREE.Mesh{
  constructor(regions){ // [{r:[[outer,hole…],…]}]
    const P=[],ID=[],I=[];let n=0;
    regions.forEach((reg,id)=>{for(const poly of reg.r){const v=poly.map(r=>{const o=[];for(let i=0;i<r.length;i+=2)o.push(new THREE.Vector2(K(r[i]),-K(r[i+1])));if(o.length>1&&o[0].equals(o[o.length-1]))o.pop();return o}).filter(o=>o.length>2);if(!v.length)continue;
      if(THREE.ShapeUtils.isClockWise(v[0]))v[0].reverse();for(let i=1;i<v.length;i++)if(!THREE.ShapeUtils.isClockWise(v[i]))v[i].reverse();
      const f=THREE.ShapeUtils.triangulateShape(v[0],v.slice(1));const all=v.flat();for(const p of all){P.push(p.x,0,p.y);ID.push(id)}for(const t of f)I.push(n+t[0],n+t[1],n+t[2]);n+=all.length}});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('aId',new THREE.BufferAttribute(new Float32Array(ID),1));g.setIndex(n>65535?new THREE.BufferAttribute(new Uint32Array(I),1):I);
    const N=regions.length,data=new Uint8Array(N*4),tex=new THREE.DataTexture(data,N,1);tex.minFilter=tex.magFilter=THREE.NearestFilter;tex.needsUpdate=true;
    super(g,new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,uniforms:{uP:{value:tex}},vertexShader:`in vec3 position;in float aId;uniform mat4 projectionMatrix,viewMatrix;flat out int id;void main(){id=int(aId+.5);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
      fragmentShader:`precision highp float;flat in int id;uniform sampler2D uP;out vec4 O;void main(){vec4 c=texelFetch(uP,ivec2(id,0),0);if(c.a==0.)discard;O=vec4(c.rgb*c.a,c.a);}`,depthTest:false,depthWrite:false,side:THREE.DoubleSide,transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor}));
    this.tex=tex;this.data=data;this.N=N;this.regions=regions;this.frustumCulled=false;this.cur=new Float32Array(N*4);this.to=new Float32Array(N*4);
    this.box=regions.map(r=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of r.r)for(let i=0;i<p[0].length;i+=2){a=Math.min(a,p[0][i]);c=Math.max(c,p[0][i]);b=Math.min(b,p[0][i+1]);d=Math.max(d,p[0][i+1])}return[a,b,c,d]})}
  set(f,now){for(let i=0;i<this.N;i++){const c=f(this.regions[i],i);let r=0,g=0,b=0,a=0;if(c){const q=typeof c==='string'?[c,.62]:c;const h=parseInt(q[0].slice(1),16);r=h>>16;g=h>>8&255;b=h&255;a=q[1]*255}else{r=this.to[i*4];g=this.to[i*4+1];b=this.to[i*4+2]}
      if(this.cur[i*4+3]<1){this.cur[i*4]=r;this.cur[i*4+1]=g;this.cur[i*4+2]=b}this.to.set([r,g,b,a],i*4)}this.k=now?1:0;this.moving=true;if(now)this.tick(1)}
  tick(dt){if(!this.moving)return false;let far=0;const k=this.k>=1?1:1-Math.exp(-dt*7);for(let i=0;i<this.cur.length;i++){const d=this.to[i]-this.cur[i];this.cur[i]+=d*k;if(Math.abs(d)>far)far=Math.abs(d)}
    if(far<1.5){this.cur.set(this.to);this.moving=false}for(let i=0;i<this.data.length;i++)this.data[i]=this.cur[i];this.tex.needsUpdate=true;return true}
  pick(x,z){const X=x*100,Y=-z*100;for(let i=0;i<this.N;i++){const b=this.box[i];if(X<b[0]||X>b[2]||Y<b[1]||Y>b[3])continue;for(const p of this.regions[i].r){let c=false;for(const r of p)for(let a=0,j=r.length-2;a<r.length;j=a,a+=2){if((r[a+1]>Y)!==(r[j+1]>Y)&&X<(r[j]-r[a])*(Y-r[a+1])/(r[j+1]-r[a+1])+r[a])c=!c}if(c)return i}}return -1}
}
const CV=GLSL_COMMON+`in vec3 position,normal;in vec4 aI;uniform mat4 projectionMatrix,viewMatrix;uniform float uGrow,uSz,uHk;out vec3 vN;out float vV,vY;
void main(){float h=pow(aI.z,1.)*uHk*clamp(uGrow*1.6-aI.w*.6,0.,1.);float g=max(uSea,ground(aI.xy))*.001*uEx;vec3 p=vec3(aI.x+position.x*uSz,g+(position.y+.5)*h-.05,aI.y+position.z*uSz);vN=normal;vV=aI.z;vY=position.y+.5;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const CF=`precision highp float;in vec3 vN;in float vV,vY;out vec4 O;uniform vec3 uSun;uniform float uMax;
void main(){float t=pow(clamp(vV/uMax,0.,1.),.42);vec3 c=t<.35?mix(vec3(.98,.86,.55),vec3(.96,.60,.27),t/.35):t<.7?mix(vec3(.96,.60,.27),vec3(.83,.22,.20),(t-.35)/.35):mix(vec3(.83,.22,.20),vec3(.42,.07,.30),(t-.7)/.3);
  float l=.62+.45*max(0.,dot(normalize(vN),normalize(uSun+vec3(0.,.3,0.))));O=vec4(c*l*mix(.72,1.05,vY),1.);}`;
export class Columns extends THREE.Mesh{
  constructor(v,size){const n=v.length/3,b=new THREE.BoxGeometry(1,1,1),g=new THREE.InstancedBufferGeometry();g.index=b.index;g.setAttribute('position',b.attributes.position);g.setAttribute('normal',b.attributes.normal);const a=new Float32Array(n*4);let mx=0;
    for(let i=0;i<n;i++){const x=(v[i*3]+.5)*size/1000,z=-(v[i*3+1]+.5)*size/1000,p=v[i*3+2];mx=Math.max(mx,p);a.set([x,z,p,Math.min(1,Math.hypot(x+45,z-49)/520)],i*4)}
    g.setAttribute('aI',new THREE.InstancedBufferAttribute(a,4));g.instanceCount=n;const u={...G,uGrow:{value:0},uSz:{value:size/1000*.86},uHk:{value:3.2e-4},uMax:{value:mx}};
    super(g,new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:CV,fragmentShader:CF,uniforms:u}));this.u=u;this.frustumCulled=false;this.matrixAutoUpdate=false;this.renderOrder=5}
}
const WV=GLSL_COMMON+`in vec3 position;in vec4 aP;uniform mat4 projectionMatrix,viewMatrix;uniform vec2 uDir,uRes;uniform float uPx,uT;out float vA;out float vE;
void main(){float L=1500.;vec2 dn=normalize(uDir),sd=vec2(-dn.y,dn.x);float s=fract(aP.x+uT*aP.z*.045)*L-L*.5;float c=(aP.y-.5)*L;vec2 p=vec2(0.,-64.)+dn*(s+position.x*26.*aP.z)+sd*(c+sin(s*.008+aP.w*6.3)*22.);
  float y=max(0.,ground(p))*.001*uEx+3.5+aP.w*5.;vec4 a=projectionMatrix*viewMatrix*vec4(p.x,y,p.y,1.);vec2 q=p+dn*4.;vec4 b=projectionMatrix*viewMatrix*vec4(q.x,y,q.y,1.);vec2 d=(b.xy/b.w-a.xy/a.w)*uRes;d=normalize(d+1e-6);
  a.xy+=vec2(-d.y,d.x)*position.y*(1.1+position.x*1.5)*uPx*2./uRes*a.w;vE=position.y;vA=position.x*smoothstep(.5,.40,abs(s)/L)*smoothstep(.5,.36,abs(c)/L);gl_Position=a;}`;
export class Wind extends THREE.Mesh{
  constructor(n=900){const g=new THREE.InstancedBufferGeometry(),p=[],ix=[];for(let i=0;i<=8;i++){p.push(i/8,-1,0,i/8,1,0);if(i)ix.push(i*2-2,i*2-1,i*2,i*2-1,i*2+1,i*2)}g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));g.setIndex(ix);
    const a=new Float32Array(n*4);for(let i=0;i<n*4;i++)a[i]=(Math.sin(i*127.1+3.7)*43758.5453)%1;for(let i=0;i<n;i++){for(let k=0;k<4;k++)a[i*4+k]=Math.abs(a[i*4+k]);a[i*4+2]=.6+.8*a[i*4+2]}g.setAttribute('aP',new THREE.InstancedBufferAttribute(a,4));g.instanceCount=n;
    const u={...G,uRes:Line.res,uPx:Line.px,uDir:{value:new THREE.Vector2(1,1)},uT:{value:0},uCol:{value:new THREE.Color(1,1,1)},uAl:{value:.85}};
    super(g,new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:WV,fragmentShader:`precision highp float;in float vA,vE;out vec4 O;uniform vec3 uCol;uniform float uAl;void main(){O=vec4(uCol,vA*uAl*(1.-vE*vE*.6));}`,uniforms:u,transparent:true,depthWrite:false,depthTest:false,side:THREE.DoubleSide}));this.u=u;this.frustumCulled=false;this.matrixAutoUpdate=false;this.renderOrder=20}
}
