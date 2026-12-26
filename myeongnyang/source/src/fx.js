import * as T from 'three';import {U,COMMON,mat} from './gl.js';
// 연기·불·물보라·화살. 한 번 뿌리면 움직임은 그래픽 카드가 계산
export class FX{
  constructor(puff,q){this.N=[1400,3200,6000][q];this.q=q;const mk=(n,names)=>{const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);const o={n,i:0,lo:1e9,hi:-1,A:names.map(m=>{const a=new T.InstancedBufferAttribute(new Float32Array(n*4).fill(-1e4),4);a.setUsage(T.DynamicDrawUsage);g.setAttribute(m,a);return a;}),g};g.instanceCount=n;return o;};
    this.g=new T.Group;const a=this.a=mk(this.N,['iP','iV','iS','iC']);
    // iP: 위치,태어난 때 iV: 속도,수명 iS: 처음크기,끝크기,돌기,종류(0연기 1불 2물보라 3섬광 4불티) iC: 빛깔,짙기
    const m=mat({uniforms:{tP:{value:puff}},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:COMMON+`in vec4 iP,iV,iS,iC;out vec2 vU,vQ;out vec3 vC,vW;out float vA,vK,vF;flat out float vR;
     void main(){float a=(uT-iP.w)/iV.w;if(a<0.||a>=1.){gl_Position=vec4(9.,9.,9.,1.);return;}float t=uT-iP.w;float k=iS.w;vec3 p=iP.xyz;float dr=k<.5?1.1:k<1.5?.7:k<2.5?.35:.8;p+=iV.xyz*(1.-exp(-t*dr))/dr;
      if(k<.5)p+=vec3(1.1,.42,-.35)*t;else if(k<1.5)p.y+=t*2.6;else if(k<2.5)p.y-=4.6*t*t;else if(k>3.5)p.y+=t*1.2-t*t*.5;
      float s=mix(iS.x,iS.y,k<.5?pow(a,.45):k<2.5?pow(a,.7):a);float r=iS.z+t*(fract(iS.z*7.)-.5)*(k<.5?.35:.9);vR=r;vec2 c=position.xy;vQ=c;float cr=cos(r),sr=sin(r);vec2 e=mat2(cr,sr,-sr,cr)*c*s;if(k>1.5&&k<2.5)e*=vec2(.8,1.25);
      vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec3 w=p+rt*e.x+up*e.y;vW=w;vU=vec2((c.x*.5+.5+floor(fract(iS.z*3.7)*4.))*.25,c.y*.5+.5);vC=iC.rgb;vK=k;vF=a;
      vA=iC.a*(k<.5?smoothstep(0.,.05,a)*pow(1.-a,1.5):k<1.5?smoothstep(0.,.15,a)*(1.-a):k<2.5?(1.-a*a):1.-a);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
     fragmentShader:COMMON+`in vec2 vU,vQ;in vec3 vC,vW;in float vA,vK,vF;flat in float vR;out vec4 o;uniform sampler2D tP;
     void main(){float fl=smoothstep(-.4,1.6,vW.y);if(vK>2.5){float r=length(vQ);float g=vK>3.5?smoothstep(1.,.2,r):exp(-r*r*5.)+.5*exp(-r*r*30.);o=vec4(vC*g*vA,0.);return;}
      vec4 t=texture(tP,vU);float c=cos(vR),s=sin(vR);vec2 n2=mat2(c,s,-s,c)*(t.xy*2.-1.);
      vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),fw=normalize(cameraPosition-vW);vec3 n=normalize(rt*n2.x+up*n2.y+fw*.75);
      if(vK<.5){/* 연기가 옅어질 때 뭉치에서 가닥으로 풀림 */float er=vn(vQ*2.1+vR*3.+vF*1.5)*.65+vn(vQ*5.3-vF*2.+vR*7.)*.35;er+=(vn(vQ*11.-vF*3.+vR)-.5)*.22;float th=.10+vF*.55;float a=t.a*smoothstep(th,th+.42,er+t.a*.16)*vA*fl*smoothstep(2.,26.,distance(vW,cameraPosition));n=normalize(n+(er-.5)*vec3(1.1,1.5,.8));vec3 v=-fw;float bk=pow(max(dot(v,uSun),0.),3.);vec3 L=uSunC*(max(dot(n,uSun)*.6+.4,0.)*.40+bk*.42*(1.-t.a*.6))*(.55+.75*er)+amb(n)*1.05+flash(vW,n)*.8;vec3 cl=haze(vC*L,vW);o=vec4(cl*a,a);}
      else if(vK<1.5){float a=t.a*vA;float h=clamp(t.b*1.2-vF*.55,0.,1.);vec3 cl=mix(vec3(1.1,.10,.012),vec3(3.6,1.35,.22),h)*vC;o=vec4(cl*a*1.5*fl,a*.25*fl);}
      else{float a=smoothstep(.2,.75,t.a*(.35+1.1*vn(vQ*vec2(5.5,2.6)+vR*5.-vec2(0.,vF*2.))))*vA*smoothstep(-.3,.4,vW.y);vec3 L=uSunC*(max(dot(n,uSun)*.5+.5,0.)*.45)+amb(n)*1.1;o=vec4(haze(vC*L,vW)*a,a);}}`});
    const me=new T.Mesh(a.g,m);me.frustumCulled=false;me.renderOrder=5;this.g.add(me);
    // 날아가는 것: jP 시작점,때 jV 속도,날아가는 시간 jS 길이,굵기,중력,종류(0화살 1불화살 2쇠공 3대장군전 4총알빛)
    const b=this.b=mk([700,1500,2600][q],['jP','jV','jS']);const m2=mat({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:COMMON+`in vec4 jP,jV,jS;out vec2 vQ;out vec3 vW;flat out float vK;void main(){float t=uT-jP.w;if(t<0.||t>jV.w){gl_Position=vec4(9.,9.,9.,1.);return;}vec3 g=vec3(0.,-jS.z,0.);vec3 p=jP.xyz+jV.xyz*t+.5*g*t*t,v=normalize(jV.xyz+g*t);vec3 c=normalize(cameraPosition-p);vec3 s=normalize(cross(v,c));float D=distance(cameraPosition,p);float w=max(jS.y,D*.0011);vec3 q=p+v*position.x*jS.x*.5+s*position.y*w;vQ=position.xy;vW=q;vK=jS.w;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
     fragmentShader:COMMON+`in vec2 vQ;in vec3 vW;flat in float vK;out vec4 o;void main(){float e=1.-abs(vQ.y);if(vK<.5)o=vec4(haze(vec3(.16,.12,.08),vW),1.)*smoothstep(0.,.6,e)*.85;else if(vK<1.5){float h=smoothstep(-1.,1.,vQ.x);o=vec4(vec3(2.8,.95,.16)*h*h*e*e*2.,h*e*.25);}else if(vK<2.5){float r=length(vQ);o=vec4(haze(vec3(.02),vW),1.)*step(r,1.);}else if(vK<3.5){float f=vQ.x<-.55?1.:.32;f=vQ.x>.8?.42:f;o=vec4(haze(vQ.x>.7?vec3(.03):vec3(.15,.095,.05),vW),1.)*step(abs(vQ.y),f);}else o=vec4(vec3(2.2,1.5,.7)*e*e,0.)*smoothstep(-1.,1.,vQ.x);}`});
    const me2=new T.Mesh(b.g,m2);me2.frustumCulled=false;me2.renderOrder=4;this.g.add(me2);this.t=0;}
  push(o,...v){const i=o.i;o.i=(i+1)%o.n;v.forEach((q,k)=>o.A[k].array.set(q,i*4));o.lo=Math.min(o.lo,i);o.hi=Math.max(o.hi,i);}
  p(x,y,z,vx,vy,vz,life,s0,s1,k,c,a,dl=0){this.push(this.a,[x,y,z,this.t+dl],[vx,vy,vz,life],[s0,s1,Math.random()*60,k],[c[0],c[1],c[2],a]);}
  fly(x,y,z,vx,vy,vz,T_,len,w,g,k,dl=0){this.push(this.b,[x,y,z,this.t+dl],[vx,vy,vz,T_],[len,w,g,k]);}
  flush(){for(const o of[this.a,this.b]){if(o.hi<0)continue;for(const a of o.A){a.addUpdateRange(o.lo*4,(o.hi-o.lo+1)*4);a.needsUpdate=true;}o.lo=1e9;o.hi=-1;}}
  clear(){for(const o of[this.a,this.b]){for(const a of o.A){a.array.fill(-1e4);a.needsUpdate=true;}o.lo=0;o.hi=o.A[0].count-1;}}
  // ---- 묶음 효과 ----
  muzzle(x,y,z,dx,dz,big,vx,vz,dl){const R=Math.random,n=[4,7,11][this.q];this.p(x+dx*1.4,y,z+dz*1.4,vx,0,vz,.12,big?3.2:2.2,big?4.6:3.1,3,[3.4,1.6,.45],1,dl);this.p(x+dx*2.2,y,z+dz*2.2,dx*9+vx,0,dz*9+vz,.2,.7,2.4,1,[1.6,1.4,1.1],.9,dl);
    for(let i=0;i<n;i++){const s=3+R()*(big?26:19)*(1-i/n*.3),g=.62+R()*.14;this.p(x+dx*1.2,y,z+dz*1.2,dx*s+vx+(R()-.5)*3.4,(R()-.25)*2.2,dz*s+vz+(R()-.5)*3.4,6+R()*7,.7,(big?9.5:7)*(.7+R()*.6),0,[g,g*.985,g*.96],.40,dl);}}
  splash(x,z,s,wake){const R=Math.random,n=[7,14,24][this.q];for(let i=0;i<n;i++){const a=R()*6.283,q=R();this.p(x+Math.cos(a)*s*.3,.1,z+Math.sin(a)*s*.3,Math.cos(a)*s*(.4+q),s*(3.2+R()*5.6)*(1-q*.45),Math.sin(a)*s*(.4+q),1.25+R()*.75,s*.35,s*(1.2+R()),2,[.95,1,1],.72);}
    for(let i=0;i<n/3;i++){const a=R()*6.283;this.p(x,.3,z,Math.cos(a)*s*1.6,s*.8,Math.sin(a)*s*1.6,2.4,s*.7,s*2.8,0,[.9,.95,.97],.22);}wake?.add(x,z,s*4,.9);}
  hit(x,y,z,vx,vz){const R=Math.random;for(let i=0;i<5;i++)this.p(x,y,z,vx+(R()-.5)*7,R()*4,vz+(R()-.5)*7,2.+R()*2,.5,3,0,[.36,.31,.26],.5);for(let i=0;i<[4,8,14][this.q];i++)this.fly(x,y,z,vx+(R()-.5)*15,3+R()*9,vz+(R()-.5)*15,1.1+R()*.9,.5+R()*1.5,.06+R()*.08,9.8,3);}
  burn(x,y,z,s,vx,vz){const R=Math.random;this.p(x+(R()-.5)*s*3,y,z+(R()-.5)*s*3,vx,1+R()*1.5,vz,.7+R()*.5,s*.55,s*1.5,1,[1,1,1],.85);if(R()<.42){const g=.045+R()*.07;this.p(x+(R()-.5)*s*2,y+s,z+(R()-.5)*s*2,vx,3.4+R()*2,vz,9+R()*8,s*.9,s*6.5,0,[g,g*.95,g*.9],.62);}if(R()<.3)this.p(x,y+1,z,vx+(R()-.5)*3,3+R()*3,vz+(R()-.5)*3,1.4,.08,.05,4,[5,1.7,.3],1);}
}
