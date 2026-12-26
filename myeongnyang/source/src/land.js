import * as T from 'three';import {U,COMMON,SHADOW,mat} from './gl.js';
// 땅: 실제 지형(20m 격자)을 부드럽게 잇고 바위 결을 보탬. 물 밑까지 한 장
const N=513,HALF=5120,FN=257,FH=20480;
export class Land{
  constructor(buf){const u=new Uint16Array(buf.buffer,0,N*N),f=new Uint16Array(buf.buffer,N*N*2,FN*FN),v=new Int16Array(buf.buffer,(N*N+FN*FN)*2,FN*FN*2);
    this.h=Float32Array.from(u,x=>x*.02-60);this.fh=Float32Array.from(f,x=>x*.02-60);this.fl=Float32Array.from(v,x=>x/24000);
    // 바닷가 노출도(물살 센 곳일수록 바위 절벽)
    this.ex=new Float32Array(FN*FN);const t=new Float32Array(FN*FN);for(let i=0;i<FN*FN;i++)t[i]=Math.hypot(this.fl[i*2],this.fl[i*2+1]);
    for(let z=0;z<FN;z++)for(let x=0;x<FN;x++){let m=0;for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++){const i=Math.min(FN-1,Math.max(0,z+a))*FN+Math.min(FN-1,Math.max(0,x+b));m=Math.max(m,t[i]*(1-Math.hypot(a,b)/8));}this.ex[z*FN+x]=Math.min(1,m*3.2);}
    const ft=new T.DataTexture(this.fl,FN,FN,T.RGFormat,T.FloatType);ft.minFilter=ft.magFilter=T.LinearFilter;ft.needsUpdate=true;U.uFlow.value=this.flowTex=ft;}
  bil(a,n,half,x,z,c=1,k=0){const g=(n-1)/(2*half);let u=(x+half)*g,v=(z+half)*g;u=Math.min(n-1.001,Math.max(0,u));v=Math.min(n-1.001,Math.max(0,v));const i=u|0,j=v|0,p=u-i,q=v-j,s=(jj,ii)=>a[(jj*n+ii)*c+k];return (s(j,i)*(1-p)+s(j,i+1)*p)*(1-q)+(s(j+1,i)*(1-p)+s(j+1,i+1)*p)*q;}
  raw(x,z){return Math.abs(x)<HALF&&Math.abs(z)<HALF?this.bil(this.h,N,HALF,x,z):this.bil(this.fh,FN,FH,x,z);}
  cub(x,z){ // 3차 보간
    const g=(N-1)/(2*HALF),u=Math.min(N-3,Math.max(1,(x+HALF)*g)),v=Math.min(N-3,Math.max(1,(z+HALF)*g)),i=u|0,j=v|0,p=u-i,q=v-j,w=t=>[(-t+2*t*t-t*t*t)/2,(2-5*t*t+3*t*t*t)/2,(t+4*t*t-3*t*t*t)/2,(-t*t+t*t*t)/2],a=w(p),b=w(q);let s=0;
    for(let m=0;m<4;m++){const r=(j+m-1)*N+i-1,h=this.h;s+=b[m]*(a[0]*h[r]+a[1]*h[r+1]+a[2]*h[r+2]+a[3]*h[r+3]);}return s;}
  at(x,z){if(Math.abs(x)>=HALF-60||Math.abs(z)>=HALF-60)return this.raw(x,z);let h=this.cub(x,z);const e=this.bil(this.ex,FN,HALF,x,z);
    if(e>.02&&h>-3&&h<60){ // 물살 센 바닷가: 물가를 세워 바위 턱으로
      const n=ns(x*.021,z*.021)*.6+ns(x*.057,z*.057)*.3+ns(x*.14,z*.14)*.15,r=1-Math.abs(n)*2.2;const k=e*Math.min(1,Math.max(0,(h+1.2)/2.2))*Math.max(0,1-h/60);h+=k*(4.6*r+2.2*n*2+1.6);}
    return h;}
  flow(x,z,o){if(Math.abs(x)>HALF||Math.abs(z)>HALF){o[0]=o[1]=0;return o;}o[0]=this.bil(this.fl,FN,HALF,x,z,2,0);o[1]=this.bil(this.fl,FN,HALF,x,z,2,1);return o;}
  /** 숲 자리(0~255): 심는 나무와 땅빛이 같은 자리를 씀 */
  wood(){if(this.wd)return;const a=this.wd=new Uint8Array(512*512);for(let j=0;j<512;j++)for(let i=0;i<512;i++){const x=(i+.5)*20-5120,z=(j+.5)*20-5120,h=this.raw(x,z);if(h<2.6)continue;const sl=Math.hypot(this.raw(x+20,z)-h,this.raw(x,z+20)-h)/20;const n=ns(x*.0046,z*.0046)*1.1+ns(x*.013+7,z*.013)*.6+ns(x*.041,z*.041)*.35;const k=n+Math.min(.42,h*.016)+Math.min(.45,sl*1.9)-.13;a[j*512+i]=255*Math.min(1,Math.max(0,k*3.2+.5))*Math.min(1,(h-2.6)/2.5);}}
  wat(x,z){const g=(x+5120)/20-.5,k=(z+5120)/20-.5;return Math.abs(x)<5080&&Math.abs(z)<5080?this.bil(this.wd,512,255.5,g-255.5,k-255.5)/255:0;}
  build(q,tc,tn){const g=new T.Group,step=[16,11,8][q];
    const grid=(cx,cz,half,st,hole,skirt)=>{const n=Math.round(2*half/st)+1,p=new Float32Array(n*n*3),nr=new Float32Array(n*n*3),H=new Float32Array((n+2)*(n+2));
      for(let j=-1;j<=n;j++)for(let i=-1;i<=n;i++)H[(j+1)*(n+2)+i+1]=this.at(cx-half+i*st,cz-half+j*st);
      for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=(j*n+i)*3,r=(j+1)*(n+2)+i+1;let h=H[r];const ed=i==0||j==0||i==n-1||j==n-1;p[k]=cx-half+i*st;p[k+1]=ed&&skirt?h-skirt:h;p[k+2]=cz-half+j*st;const a=(H[r-1]-H[r+1])/(2*st),b=(H[r-n-2]-H[r+n+2])/(2*st),l=Math.hypot(a,b,1);nr[k]=a/l;nr[k+1]=1/l;nr[k+2]=b/l;}
      const ix=[];for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){const x=cx-half+(i+.5)*st,z=cz-half+(j+.5)*st;if(hole&&Math.abs(x-hole[0])<hole[2]-st&&Math.abs(z-hole[1])<hole[2]-st)continue;const a=j*n+i;const m=Math.max(p[a*3+1],p[(a+1)*3+1],p[(a+n)*3+1],p[(a+n+1)*3+1]);if(m<-7)continue;(i+j)&1?ix.push(a,a+n,a+1,a+1,a+n,a+n+1):ix.push(a,a+n,a+n+1,a,a+n+1,a+1);}
      const b=new T.BufferGeometry;b.setAttribute('position',new T.BufferAttribute(p,3));b.setAttribute('normal',new T.BufferAttribute(nr,3));b.setIndex(ix);b.computeBoundingSphere();return b;};
    this.wood();const wt=new T.DataTexture(this.wd,512,512,T.RedFormat,T.UnsignedByteType);wt.minFilter=wt.magFilter=T.LinearFilter;wt.needsUpdate=true;this.mat=mat({uniforms:{tC:{value:tc},tN:{value:tn},tW:{value:wt}},vertexShader:`out vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader:COMMON+SHADOW+`in vec3 vW,vN;out vec4 o;uniform sampler2DArray tC,tN;uniform sampler2D tW;
    vec3 tri(vec3 p,vec3 b,float l,out vec3 nn){vec3 x=texture(tC,vec3(p.zy,l)).rgb,y=texture(tC,vec3(p.xz,l)).rgb,z=texture(tC,vec3(p.xy,l)).rgb;vec2 a=texture(tN,vec3(p.zy,l)).xy*2.-1.,c=texture(tN,vec3(p.xz,l)).xy*2.-1.,e=texture(tN,vec3(p.xy,l)).xy*2.-1.;nn=vec3(0,a.y,a.x)*b.x+vec3(c.x,0,c.y)*b.y+vec3(e.x,e.y,0)*b.z;return x*b.x+y*b.y+z*b.z;}
    uniform float uLC;void main(){if(vW.y<uLC)discard;vec3 n=normalize(vN);float D=distance(vW,cameraPosition);vec3 b=pow(abs(n),vec3(5.));b/=b.x+b.y+b.z;float nz=fbm(vW.xz*.011),n2=vn(vW.xz*.09)*.6+vn(vW.xz*.31)*.4;
     float sl=1.-n.y;float rock=smoothstep(.16,.34,sl+(n2-.5)*.22+(nz-.5)*.1)*(1.-smoothstep(30.,90.,vW.y)*.6);rock=max(rock,(1.-smoothstep(1.2,3.8+n2*3.,vW.y))*smoothstep(.03,.1,sl));
     float mud=(1.-smoothstep(.5,1.7+n2,vW.y))*(1.-smoothstep(.02,.09,sl));vec2 wq=vW.xz/10240.+.5;float wm=max(abs(vW.x),abs(vW.z))<5060.?texture(tW,wq).r:smoothstep(.40,.54,nz+smoothstep(4.,45.,vW.y)*.24+sl*.5-.08)*smoothstep(3.,9.,vW.y);float wood=smoothstep(.38,.62,wm+(n2-.5)*.35);
     vec3 nr,nd;vec3 cr=tri(vW/9.,b,0.,nr)*.65+tri(vW/41.,b,0.,nd)*.5;nr+=nd*.8;
     vec2 g=vW.xz/7.;vec3 cg=mix(texture(tC,vec3(g,1.)).rgb,texture(tC,vec3(g*.13,1.)).rgb,.55);vec2 ng=texture(tN,vec3(g,1.)).xy*2.-1.;// 마른 풀밭과 층층이 쌓은 밭두렁
     float dry=fbm(vW.xz*.02+4.);cg=mix(vec3(dot(cg,vec3(.4,.5,.1))),cg,.62)*mix(vec3(.66,.68,.56),vec3(1.0,.86,.64),smoothstep(.3,.7,dry));
     float th=vW.y/1.7+(nz-.5)*2.,tk=floor(th),tf=fract(th),aa=fwidth(th);float fld=(1.-smoothstep(.10,.22,sl))*smoothstep(3.4,5.,vW.y)*(1.-smoothstep(26.,40.,vW.y))*smoothstep(.44,.56,fbm(vW.xz*.0052+31.))*(1.-smoothstep(.35,1.1,aa));
     vec2 fc=vec2(tk,floor((dot(vW.xz,vec2(.83,.55))+fbm(vW.xz*.01)*40.)/(26.+14.*h21(vec2(tk,3.)))));float fh=h21(fc),bd=1.-smoothstep(.07,.07+aa*1.5+.04,min(tf,1.-tf)*2.);
     vec3 fcol=fh<.42?vec3(.60,.47,.27):fh<.72?vec3(.40,.31,.20):vec3(.36,.36,.21);float row=.88+.12*sin(dot(vW.xz,vec2(-.55,.83))*3.1)*(1.-smoothstep(80.,260.,D));cg=mix(cg,(fcol*row*(.75+.5*n2))*mix(1.,.45,bd),fld*.85);
     vec3 cm=texture(tC,vec3(vW.xz/11.,2.)).rgb*.72;vec2 nm=texture(tN,vec3(vW.xz/11.,2.)).xy*2.-1.;
     vec3 cf=texture(tC,vec3(vW.xz/74.,3.)).rgb*.62+texture(tC,vec3(vW.xz/31.+.3,3.)).rgb*.38;vec2 nf=(texture(tN,vec3(vW.xz/74.,3.)).xy*2.-1.)*1.3;cf=mix(vec3(dot(cf,vec3(.3,.6,.1))),cf,.74)*mix(vec3(.52,.62,.54),vec3(.96,.80,.62),smoothstep(.42,.72,fbm(vW.xz*.006+8.)));
     vec3 c=mix(cg,cf,wood);vec2 nn=mix(ng*.7,nf,wood);c=mix(c,cm,mud);nn=mix(nn,nm*.6,mud);c=mix(c,cr*vec3(.72,.70,.68),rock);vec3 N=normalize(n+mix(vec3(nn.x,0.,nn.y),nr*1.1,rock)*mix(1.,.45,smoothstep(300.,3000.,D)));
     float wet=1.-smoothstep(.2,1.5+n2*.8,vW.y);c*=mix(1.,mix(.42,.86,smoothstep(250.,1800.,D)),wet);float dl=max(dot(N,uSun),0.)*shadow(vW,n);
     vec3 L=uSunC*dl+amb(N)*(wood*(1.-rock)>.5?.85:1.);vec3 v=normalize(cameraPosition-vW),hh=normalize(v+uSun);vec3 col=c*c*1.15*L+wet*pow(max(dot(N,hh),0.),60.)*uSunC*.35*dl;
     o=vec4(haze(col,vW),1.);}`});
    const c=[-420,-420],R=q?1900:1500;g.add(new T.Mesh(grid(c[0],c[1],R,step,null,3),this.mat));const s2=[50,40,32][q],R2=Math.ceil(4700/s2)*s2;g.add(new T.Mesh(grid(0,0,R2,s2,[c[0],c[1],R],14),this.mat));g.add(new T.Mesh(grid(0,0,FH,[320,200,160][q],[0,0,R2-160],0),this.mat));g.children.forEach(m=>{m.matrixAutoUpdate=false;});this.g=g;return g;}
}
const pr=(i,j)=>{let h=Math.imul(i,374761393)+Math.imul(j,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return ((h^h>>>16)>>>0)/4294967296;};
export function ns(x,z){const i=Math.floor(x),j=Math.floor(z);let p=x-i,q=z-j;p=p*p*(3-2*p);q=q*q*(3-2*q);return (pr(i,j)*(1-p)+pr(i+1,j)*p)*(1-q)+(pr(i,j+1)*(1-p)+pr(i+1,j+1)*p)*q-.5;}
export {pr};
/** 나무: 카드 여러 장을 겹친 소나무·활엽수. 바닷가 가까운 곳에만 심고 먼 숲은 땅 질감으로 */
export function trees(land,q,tex){
  const mk=(kind,cards)=>{const P=[],N_=[],UV=[],C=[],I=[];let s=kind*31+5;const r=()=>(s=Math.imul(s^s>>>15,2246822519)+0x9E3779B9|0,((s^s>>>13)>>>0)/4294967296);
    const far=cards<16,NS=far?3:5;const tube=(a,b,ra,rb)=>{const k=P.length/3;for(let e=0;e<2;e++)for(let i=0;i<=NS;i++){const t=i/NS*6.283,o=e?b:a,R=e?rb:ra;P.push(o[0]+Math.cos(t)*R,o[1],o[2]+Math.sin(t)*R);N_.push(Math.cos(t),.1,Math.sin(t));UV.push(-1,0);C.push(kind?.32:.46,kind?.27:.3,kind?.22:.22);}const w=NS+1;for(let i=0;i<NS;i++)I.push(k+i,k+w+i,k+i+1,k+i+1,k+w+i,k+w+1+i);};
    const top=kind?.5:.62;const m1=[.03,.35,.02],m2=[kind?0:.07,top,-.04];tube([0,-.06,0],m1,.03,.022);tube(m1,m2,.022,.014);if(!kind&&!far)tube(m2,[-.02,.9,.03],.013,.005);
    // 속이 찬 잎 덩이: 멀리서는 이것만, 가까이서는 잎 카드 안쪽을 채움
    const blob=(x,y,z,rx,ry,n,lo,hi)=>{const k=P.length/3,R=far?[[0,1],[.92,.25],[.66,-.6]]:[[0,1],[.62,.72],[1,.05],[.72,-.55],[0,-.7]];R.forEach(([a,b],j)=>{for(let i=0;i<n;i++){const t=(i+(j&1)*.5)/n*6.283,w=1+(r()-.5)*.34,X=Math.cos(t)*a*rx*w,Z=Math.sin(t)*a*rx*w,Y=b*ry*(1+(r()-.5)*.2);P.push(x+X,y+Y,z+Z);const l=Math.hypot(X/rx,Y/ry*1.2+.12,Z/rx)||1;N_.push(X/rx/l,(Y/ry*1.2+.12)/l,Z/rx/l);UV.push(-2,0);const g=lo+(hi-lo)*Math.max(0,b*.6+.4);C.push(g*(kind?1:.40),g*(kind?1:.49),g*(kind?1:.32));}});for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const a=k+j*n+i,b=k+j*n+(i+1)%n,c=a+n,d=b+n;if(j)I.push(a,b,c,b,d,c);else I.push(a,d,c);}};
    {const n=far?5:6,q=far?1:.80,h=far?.92:.62;if(kind){blob(0,.60,0,.33*q,.34*q,n,.16*h,.80*h);blob(.15,.46,.10,.22*q,.20*q,n,.14*h,.62*h);if(far)blob(-.14,.50,-.10,.21,.21,n,.14,.66);}else{blob(.02,.57,0,.33*q,.10*q,n,.20*h,.92*h);blob(-.05,.71,.05,.25*q,.09*q,n,.26*h,1.05*h);blob(.04,.86,-.02,.15*q,.09*q,n,.3*h,1.15*h);}}
    for(let c=0;c<(far?0:cards);c++){const f=c/cards;let y,rad,sz;if(kind){const a=r()*6.283,u=r();y=.36+u*.52;rad=.27*Math.sin(Math.min(1,u*1.05+.12)*Math.PI)**.6*Math.sqrt(r());sz=.36;var ax=a;}else{const L=Math.floor(r()*4);y=.5+L*.135+r()*.03;rad=(.3-L*.062)*Math.sqrt(r());sz=.36-L*.035;ax=r()*6.283;}
      const x=Math.cos(ax)*rad+(kind?0:.03),z=Math.sin(ax)*rad;const yaw=r()*3.1416,til=kind?(r()-.5)*1.8:(1.02+r()*.5)*(r()<.72?1:0),cy=Math.cos(yaw),sy=Math.sin(yaw),ct=Math.cos(til),st=Math.sin(til);const k=P.length/3,h=kind?1:.72;
      for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){let a=u*sz*.5,b=v*sz*.5*h;const py=b*ct,pz=b*st,X=a*cy+pz*sy,Z=-a*sy+pz*cy;P.push(x+X,y+py,z+Z);const nx=x+X*.7,ny=(y-(kind?.55:.6))*1.3+py*.6+.16,nz=z+Z*.7,l=Math.hypot(nx,ny,nz)||1;N_.push(nx/l,ny/l,nz/l);UV.push((u*.47+.5)*.5+(kind?.5:0),v*.47+.5);const g=.62+.5*Math.min(1,Math.max(0,(y-.3)/.6));C.push(g,g,g);}I.push(k,k+1,k+2,k,k+2,k+3);}
    const b=new T.InstancedBufferGeometry;b.setAttribute('position',new T.Float32BufferAttribute(P,3));b.setAttribute('normal',new T.Float32BufferAttribute(N_,3));b.setAttribute('uv',new T.Float32BufferAttribute(UV,2));b.setAttribute('col',new T.Float32BufferAttribute(C,3));b.setIndex(I);return b;};
  const L=[[],[]],pal=[[.86,.50,.27],[.90,.68,.36],[.74,.36,.24],[.66,.58,.34],[.52,.52,.32],[.45,.48,.32]];const max=[5000,13000,24000][q];let n=0;
  for(let k=0;k<400000&&n<max;k++){const a=pr(k,1),b=pr(k,2);const near=k%4;const R=near?[800,1050,1300][q]:[1500,2200,2700][q],x=-300+(a-.5)*2*R*(near==2?.75:1),z=-300+(b-.5)*2*R*(near==2?.75:1),h=land.at(x,z);if(h<3.4||h>150)continue;const d=6,sl=Math.hypot(land.at(x+d,z)-h,land.at(x,z+d)-h)/d;if(sl>.95)continue;
    const wd=land.wat(x,z);if(wd<.42+.35*pr(k,9)&&pr(k,8)>.012)continue;const kd=(ns(x*.008+9,z*.008)+pr(k,3)*.7-.35)>.24?1:0;const s=(kd?11.5:14)*(.62+.62*pr(k,4)),c=kd?pal[(pr(k,5)*6)|0]:[.80,.84,.86],t=.72+.4*pr(k,6);L[kd].push([x,h-.2,z,s,pr(k,7)*6.283,c[0]*t,c[1]*t,c[2]*t]);n++;}
  const M=mat({uniforms:{tL:{value:tex}},side:T.DoubleSide,vertexShader:COMMON+`in vec3 col;in vec4 iP;in vec4 iC;out vec2 vU;out vec3 vN,vC,vW;void main(){float c=cos(iC.w),s=sin(iC.w);mat3 r=mat3(c,0,-s,0,1,0,s,0,c);vec3 p=r*position*iP.w;p.xz+=vec2(sin(uT*1.1+iP.x),cos(uT*.9+iP.z))*position.y*position.y*.12;vW=p+iP.xyz;vN=r*normal;vU=uv;vC=uv.x<-.5&&uv.x>-1.5?col:col*iC.rgb;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
   fragmentShader:COMMON+SHADOW+`in vec2 vU;in vec3 vN,vC,vW;out vec4 o;uniform sampler2D tL;void main(){vec3 c=vC;vec3 n=normalize(vN);float tr=0.;if(vU.x>-.5){vec4 t=texture(tL,vU);float w=fwidth(vU.x)*512.;if(t.a<mix(.5,.28,clamp(w-1.,0.,1.)))discard;c*=t.rgb;tr=1.;}else if(vU.x<-1.5){float k=vn(vW.xz*1.7+vW.y*2.3)*.6+vn(vW.xz*5.1-vW.y*4.)*.4;c*=.62+.76*k;n=normalize(n+(k-.5)*vec3(.7,.5,-.6));tr=.25;}
    float d=dot(n,uSun);float sh=shadow(vW,vec3(0.,1.,0.)*2.);vec3 v=normalize(vW-cameraPosition);float bk=pow(max(dot(v,uSun),0.),3.)*tr;vec3 L=uSunC*sh*(max(d*.75+.25,0.)*.85+bk*.8)+amb(n)*1.05;o=vec4(haze(c*c*.8*L,vW),1.);}`});
  const g=new T.Group;for(const k of [0,1]){const A=L[k];
    // 구역별로 나눠 화면 밖은 안 그림
    const cell=new Map;for(const t of A){const key=Math.floor(t[0]/420)+','+Math.floor(t[2]/420);(cell.get(key)||cell.set(key,[]).get(key)).push(t);}
    const G=[mk(k,[26,34,44][q]),mk(k,[7,8,10][q])];for(const c of cell.values()){const p=new Float32Array(c.length*4),cc=new Float32Array(c.length*4);let mx=0,mz=0;c.forEach((t,i)=>{p.set([t[0],t[1],t[2],t[3]],i*4);cc.set([t[5],t[6],t[7],t[4]],i*4);mx+=t[0];mz+=t[2];});const o=new T.Group;o.userData.c=[mx/c.length,mz/c.length];
      for(const b of G){const ge=new T.InstancedBufferGeometry;for(const a in b.attributes)ge.setAttribute(a,b.attributes[a]);ge.setIndex(b.index);ge.setAttribute('iP',new T.InstancedBufferAttribute(p,4));ge.setAttribute('iC',new T.InstancedBufferAttribute(cc,4));ge.instanceCount=c.length;ge.boundingSphere=new T.Sphere(new T.Vector3(o.userData.c[0],25,o.userData.c[1]),340);const m=new T.Mesh(ge,M);m.matrixAutoUpdate=false;o.add(m);}g.add(o);}}
  g.userData.n=n;g.userData.lod=(cam,near)=>{for(const o of g.children){const d=Math.hypot(o.userData.c[0]-cam.x,o.userData.c[1]-cam.z,cam.y);o.children[0].visible=d<near;o.children[1].visible=!o.children[0].visible;}};return g;}
