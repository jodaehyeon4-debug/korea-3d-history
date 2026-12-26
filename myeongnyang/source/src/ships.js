import * as T from 'three';import {U,COMMON,SHADOW,mat,gz} from './gl.js';
// 배와 병사. 한 종류를 한 번에(인스턴스) 그린다. 노·돛·깃발·몸짓은 꼭짓점 셰이더에서 움직인다
const VS=(crew,sh)=>COMMON+`
in vec4 pA;in vec4 aA;in vec4 nL;in vec3 tT;in vec2 uV;${crew?'in vec3 pB;':''}in vec4 iR;in vec4 iP;in vec4 iA;in vec4 iB;
out vec3 vW,vN,vT;out vec2 vU;flat out float vL;out float vO,vB;flat out float vS;flat out float vD_;
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0,-s,c,0,0,0,1);}
void main(){float Q=${(32767/400).toFixed(5)};vec3 p=pA.xyz*Q,n=nL.xyz;vec3 pv=aA.yzw*Q;float k=floor(aA.x*32767.+.5);float ph=iA.x;vec3 tt=tT*1.6;
 // iR: 뱃머리 방향, 옆기울기, 앞뒤기울기, 씨앗 | iA: 노 위상, 노 세기, 돛(0 접음~1 폄), 그을림 | iB: 전투 몸짓, 쓰러진 비율, 깃발색, 바람 방향(배 기준)
 if(k>.5&&k<1.5){float sd=sign(pv.z);vec3 d=p-pv;float sw=sin(ph+pv.x*.05)*.42*iA.y,li=(cos(ph+pv.x*.05)*.16-.02)*iA.y+(1.-iA.y)*.10;d=ry(sw*sd)*(rx(-li*sd)*d);p=pv+d;n=ry(sw*sd)*(rx(-li*sd)*n);}
 else if(k>1.5&&k<2.5){vec2 h=p.xz-pv.xz;float r=length(h),dr=pv.y-p.y;float a=iB.w+sin(uT*1.3+iR.w*20.)*.22;float s0=sin(r*3.-uT*7.+iR.w*30.+dr*.6)*min(r,1.6)*.14+sin(r*1.3-uT*3.1+dr)*min(r,2.)*.1;vec2 u=vec2(cos(a),sin(a)),v=vec2(-u.y,u.x);p.xz=pv.xz+u*r*.96+v*s0;p.y-=r*r*.045;float sl=cos(r*3.-uT*7.+iR.w*30.+dr*.6)*.42;n=normalize(vec3(v.x-u.x*sl,.05,v.y-u.y*sl))*sign(n.z+n.x*.01+.0001);}
 else if(k>2.5&&k<3.5){float f=iA.z,y0=pv.y;float hh=p.y-y0;p.y=y0+hh*mix(.09,1.,f);p.x=mix(mix(p.x,.0+p.x*1.,.5),p.x,f);if(f<.5&&nL.w*127.>7.5||f<.5){p.x+=sin(hh*6.)*.16*(1.-f);}p.x+=sin(uT*1.7+p.z*.7+hh*.4+iR.w*9.)*.05*f*smoothstep(0.,1.,hh);tt*=mix(vec3(1.),mix(vec3(1.06,1.02,.95),vec3(.78,.72,.66),fract(iR.w*7.3)),step(8.5,nL.w*127.));}
 ${crew?`float id=h21(pv.xz*3.7+iR.w*91.);if(id<iB.y){p=pv+vec3(0.,-60.,0.);}vec3 q=pB*Q;float ry_=h21(pv.zx+iR.w*17.);float cyc=uT*(.45+.35*ry_)+ry_*17.;float e=smoothstep(.1,.45,fract(cyc))-smoothstep(.72,.86,fract(cyc));e=mix(.12+.12*sin(uT*1.1+ry_*20.),e,iB.x);p=mix(p,q,e);float hgt=p.y-pv.y;p.x+=sin(uT*1.3+ry_*30.)*.02*hgt;tt*=.86+.28*h21(pv.xz*9.+iR.w);`:''}
 mat3 M=ry(iR.x)*rz(iR.z)*rx(iR.y);vec3 w=M*p+iP.xyz;vW=w;vN=M*n;vT=tt;vU=uV*32.767;vL=floor(nL.w*127.+.5);vO=pA.w;vB=iA.w;vS=iR.w;vD_=iB.z;
 ${sh?'gl_Position=uShV*vec4(w,1.);':'gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);'}}`;
const FS=COMMON+SHADOW+`in vec3 vW,vN,vT;in vec2 vU;flat in float vL;in float vO,vB;flat in float vS;flat in float vD_;out vec4 o;uniform sampler2DArray tC,tN;uniform samplerCube uSky;uniform float uClip;
void main(){if(vW.y<uClip||vL>7.5&&vL<8.5&&!gl_FrontFacing)discard;vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float D=distance(vW,cameraPosition);vec3 t=texture(tC,vec3(vU,vL)).rgb,m=texture(tN,vec3(vU,vL)).xyz;
 if(D<260.){vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 a=cross(dy,n),b=cross(n,dx);vec3 tg=a*ux.x+b*uy.x,bt=a*ux.y+b*uy.y;float iv=inversesqrt(max(max(dot(tg,tg),dot(bt,bt)),1e-20));vec2 q=(m.xy*2.-1.)*(1.-smoothstep(120.,260.,D));n=normalize(n+(tg*q.x+bt*q.y)*iv*1.1);}
 vec3 c=t*vT;c*=c;if(vL<1.5||vL>4.5&&vL<6.5)c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.58)*.92*mix(vec3(.44,.375,.35),vec3(1.16,1.20,1.17),vD_);float ro=m.z;float wet=1.-smoothstep(.1,.85+vn(vW.xz*1.3)*.5,vW.y);float ch=vB*smoothstep(.15,.75,vn(vW.xz*.5+vS*50.)*.6+vn(vW.xy*1.7+vS*9.)*.5+vB*.35);c=mix(c,vec3(.012,.011,.01),ch*.92);c*=mix(1.,.34,wet);ro=mix(ro,.28,wet*.8);
 vec3 V=normalize(cameraPosition-vW),H=normalize(V+uSun);float sh=shadow(vW,normalize(vN));float nl=max(dot(n,uSun),0.);float ao=vO*vO*.55+vO*.45;float a2=ro*ro;a2*=a2;float nh=max(dot(n,H),0.),dn=nh*nh*(a2-1.)+1.;float me=vL>3.5&&vL<4.5?1.:0.;float F=mix(.04,.45,me)+.6*pow(1.-max(dot(V,H),0.),5.);
 vec3 L=uSunC*nl*sh*mix(1.,ao,.35)+amb(n)*ao*1.12+flash(vW,n);if(vL>7.5||vL>1.5&&vL<2.5){float tl=max(dot(-n,uSun),0.);L+=uSunC*tl*sh*.42*vec3(1.,.86,.62);}
 vec3 col=c*L*(1.-me*.5)+uSunC*nl*sh*min(a2/(3.1416*dn*dn),8.)*F*.22;vec3 R=reflect(-V,n);col+=textureLod(uSky,R,5.).rgb*(F*.10+me*.18+wet*.10)*ao*(1.-ro*.6);
 col+=vec3(1.7,.42,.06)*smoothstep(.45,1.,vB)*ch*smoothstep(.70,.86,vn(vW.xy*2.6+vec2(uT*.4,-uT*.7))*.65+vn(vW.zy*5.)*.35)*.8;
 o=vec4(haze(col,vW),1.);}`;
export const KINDS=['panok','flag','seki','ata','small','civil'];
const CREW={panok:'c_panok',flag:'c_panok',seki:'c_seki',ata:'c_ata',small:'c_small',civil:'c_civil'};
export class Ships{
  constructor(u8,tC,tN,q){const n=new DataView(u8.buffer,u8.byteOffset).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(u8.subarray(4,4+n))),base=u8.byteOffset+4+n;this.q=q;this.H=H;
    const u={tC:{value:tC},tN:{value:tN},uClip:{value:-99}};this.u=u;const uv={uShV:{value:new T.Matrix4}};this.uv=uv;
    this.M=[0,1].map(c=>mat({uniforms:u,vertexShader:VS(c,0),fragmentShader:FS,side:T.DoubleSide}));
    this.MS=[0,1].map(c=>mat({uniforms:uv,vertexShader:'uniform mat4 uShV;\n'+VS(c,1),fragmentShader:'precision mediump float;out vec4 o;void main(){o=vec4(1.);}',side:T.DoubleSide,colorWrite:false}));
    const geo=k=>{const h=H[k],b=u8.buffer;let o=base+h.o;const g=new T.InstancedBufferGeometry,A=(nm,C,s,nz)=>{g.setAttribute(nm,new T.BufferAttribute(new C(b,o,h.v*s),s,nz));o+=h.v*s*C.BYTES_PER_ELEMENT;};A('pA',Int16Array,4,true);A('aA',Int16Array,4,true);A('nL',Int8Array,4,true);A('tT',Uint8Array,4,true);A('uV',Int16Array,2,true);if(h.b)A('pB',Int16Array,4,true);
      const ix=new Uint32Array(b.slice(o,o+h.i*4));g.setIndex(new T.BufferAttribute(h.v<65536?Uint16Array.from(ix):ix,1));return g;};
    this.g=new T.Group;this.sg=new T.Group;this.B={};this.max=150;
    for(const k of KINDS)for(let l=0;l<3;l++){const E=[];const cap=k=='seki'?150:40;for(let a=0;a<4;a++){const t=new T.InstancedBufferAttribute(new Float32Array(cap*4),4);t.setUsage(T.DynamicDrawUsage);E.push(t);}
      const mk=(nm,c)=>{const g=geo(nm);['iR','iP','iA','iB'].forEach((a,i)=>g.setAttribute(a,E[i]));g.instanceCount=0;const me=new T.Mesh(g,this.M[c]);me.frustumCulled=false;const ms=new T.Mesh(g,this.MS[c]);ms.frustumCulled=false;this.g.add(me);this.sg.add(ms);return [me,ms];};
      this.B[k+l]={E,cap,n:0,s:mk(k+l,0),c:mk(CREW[k]+l,1)};}
    this.LD=[[34,115,200],[52,210,480],[85,340,800]][q];this.fr=new T.Frustum;this.sp=new T.Sphere(new T.Vector3,22);this.pm=new T.Matrix4;}
  begin(cam){this.cam=cam;for(const k in this.B)this.B[k].n=0;this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));this.fov=cam.fov/45;}
  /** s: {kind,x,y,z,h(뱃머리 방향 라디안, x축 기준 시계반대),roll,pitch,seed,ph,oar,sail,char,act,cas,wind} */
  put(s){const c=this.cam.position,d=Math.hypot(s.x-c.x,s.z-c.z,s.y-c.y)*this.fov;this.sp.center.set(s.x,s.y+4,s.z);if(!this.fr.intersectsSphere(this.sp)&&d>260)return;const l=d<this.LD[0]?0:d<this.LD[1]?1:2,b=this.B[s.kind+l],i=b.n;if(i>=b.cap)return;b.n++;const E=b.E;
    E[0].array.set([s.h,s.roll,s.pitch,s.seed],i*4);E[1].array.set([s.x,s.y,s.z,0],i*4);E[2].array.set([s.ph,s.oar,s.sail,s.char],i*4);E[3].array.set([s.act,s.cas,s.kind=='seki'||s.kind=='ata'||s.kind=='small'?0:1,s.wind],i*4);}
  end(crewFar=true){for(const k in this.B){const b=this.B[k];const l=+k.at(-1);for(const m of b.s){m.geometry.instanceCount=b.n;m.visible=b.n>0;}for(const m of b.c){m.geometry.instanceCount=b.n;m.visible=b.n>0&&(l<2||crewFar);}if(b.n)for(const e of b.E){e.clearUpdateRanges();e.addUpdateRange(0,b.n*4);e.needsUpdate=true;}}}
}
