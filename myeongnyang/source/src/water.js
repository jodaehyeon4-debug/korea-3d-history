import * as T from 'three';import {U,COMMON,SHADOW,FLOW,mat} from './gl.js';
// 거품판: 물살을 따라 떠내려가는 흰 물결(항적·물기둥·소용돌이)을 매 순간 계산
const QV=`out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
export class Wake{
  constructor(R,n){this.R=R;this.n=n;const o={type:T.HalfFloatType,format:T.RGBAFormat,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false};this.a=new T.WebGLRenderTarget(n,n,o);this.b=this.a.clone();this.cam=new T.Camera;
    this.adv=mat({uniforms:{tP:{value:null},uD:{value:.05}},depthTest:false,depthWrite:false,vertexShader:QV,fragmentShader:COMMON+FLOW+`in vec2 vU;out vec4 o;uniform sampler2D tP;uniform float uD;uniform vec4 uWakeA;
     void main(){vec2 w=uWakeA.xy+(vU-.5)*uWakeA.z*2.;vec2 v=flowAt(w);vec2 m=w-v*uD*.5;v=flowAt(m);vec2 q=(w-v*uD-uWakeA.xy)/(uWakeA.z*2.)+.5;vec4 c=texture(tP,q);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)c=vec4(0.);
      float e=14.;float cu=(flowAt(w+vec2(e,0.)).y-flowAt(w-vec2(e,0.)).y-flowAt(w+vec2(0.,e)).x+flowAt(w-vec2(0.,e)).x)/(2.*e);float sp=length(v);
      float src=smoothstep(.02,.13,abs(cu))*.34*smoothstep(.8,3.,sp)+smoothstep(2.5,5.,sp)*.12;src*=smoothstep(.36,.72,vn(w*.045+uT*.12)*.6+vn(w*.13-uT*.2)*.5);
      float f=c.r;f+=src*uD;f-=f*uD*(.075+.10*f);f=min(f,.8);o=vec4(max(f,0.),0.,0.,1.);}`});
    this.s=new T.Scene;const q=new T.Mesh(new T.PlaneGeometry(2,2),this.adv);q.frustumCulled=false;this.s.add(q);
    this.max=1400;this.p=new Float32Array(this.max*4);this.g=new T.BufferGeometry;this.g.setAttribute('position',new T.BufferAttribute(new Float32Array(this.max*3),3));this.at=new T.BufferAttribute(this.p,4);this.at.setUsage(T.DynamicDrawUsage);this.g.setAttribute('q',this.at);
    this.s2=new T.Scene;const pt=new T.Points(this.g,mat({depthTest:false,depthWrite:false,transparent:true,blending:T.AdditiveBlending,uniforms:{uN:{value:n}},vertexShader:`in vec4 q;out float vA;uniform vec4 uWakeA;uniform float uN;void main(){gl_Position=vec4((q.xy-uWakeA.xy)/uWakeA.z,0.,1.);gl_PointSize=max(2.,q.z*uN/uWakeA.z);vA=q.w;}`,fragmentShader:`precision highp float;in float vA;out vec4 o;void main(){float r=length(gl_PointCoord-.5)*2.;o=vec4(vA*(1.-r)*step(r,1.),0.,0.,1.);}`}));pt.frustumCulled=false;this.s2.add(pt);this.c=0;U.uWake.value=this.a.texture;}
  add(x,z,r,a){if(this.c<this.max){this.p.set([x,z,r,a],this.c*4);this.c++;}}
  clear(){for(const t of[this.a,this.b]){this.R.setRenderTarget(t);this.R.setClearColor(0,1);this.R.clear();}this.R.setRenderTarget(null);}
  step(dt){const R=this.R;this.adv.uniforms.tP.value=this.a.texture;this.adv.uniforms.uD.value=Math.min(dt,.5);R.autoClear=false;R.setRenderTarget(this.b);R.render(this.s,this.cam);if(this.c){this.at.needsUpdate=true;this.g.setDrawRange(0,this.c);R.render(this.s2,this.cam);this.c=0;}R.setRenderTarget(null);const t=this.a;this.a=this.b;this.b=t;U.uWake.value=this.a.texture;}
}
export function water(q,foam,refl){
  const rs=[110,170,230][q],ss=[120,180,240][q],P=[],I=[];for(let i=0;i<=rs;i++){const r=i?1.2*Math.pow(26000,i/rs):0;for(let j=0;j<ss;j++){const a=j/ss*6.28318;P.push(Math.cos(a)*r,0,Math.sin(a)*r);}}
  for(let i=0;i<rs;i++)for(let j=0;j<ss;j++){const a=i*ss+j,b=i*ss+(j+1)%ss;I.push(a,b,a+ss,b,b+ss,a+ss);}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);
  const WV=`uniform sampler2DArray uWave;uniform float uChop;
   vec3 wv(vec2 p,float t,float l){float f=mod(t*4.,32.),a=floor(f),b=mod(a+1.,32.);return mix(textureLod(uWave,vec3(p,a),l).xyz,textureLod(uWave,vec3(p,b),l).xyz,f-a)*2.-1.;}
   float lift(vec2 w,float d,float sp){float k=(1.-smoothstep(250.,1400.,d));if(k<=0.)return 0.;return (wv(w/64.,uT,0.).z*.85+wv(w.yx/23.,uT*1.4,0.).z*.35*smoothstep(1.,4.,sp))*uChop*k*(.75+.12*sp);}
   float pit(vec2 p){float y=0.;for(int i=0;i<8;i++){vec4 v=uVor[i];if(abs(v.w)<.01)continue;float r=length(p-v.xy)/v.z;if(r<2.5)y-=min(abs(v.w),3.)*.5*v.z*.09*exp(-r*r*3.2)*(1.-.35*r);}return y;}`;
  const m=mat({uniforms:{tF:{value:foam},tR:{value:refl},uRM:{value:new T.Matrix4},uRO:{value:refl?1:0},uHgt:{value:null}},vertexShader:COMMON+FLOW+WV+`out vec3 vW;out float vL;void main(){vec3 p=position;p.xz+=cameraPosition.xz;float d=length(p-cameraPosition);vL=lift(p.xz,d,length(flowAt(p.xz)));p.y=vL+pit(p.xz);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
   fragmentShader:COMMON+SHADOW+FLOW+`#define Q ${q}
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
    // 반사
    float nv=max(dot(n,V),.02);vec3 nr=normalize(mix(n,vec3(0,1,0),.25+.25*smoothstep(200.,3000.,D)));vec3 R=reflect(-V,nr);R.y=abs(R.y)*.96+.02;float F=.02+.98*pow(1.-max(dot(normalize(mix(n,vec3(0.,1.,0.),smoothstep(100.,2500.,D)*.6)),V),0.),5.)*mix(1.,.62,smoothstep(80.,1500.,D));
    vec3 rf=textureLod(uSky,R,1.5+2.*rough).rgb;
    if(uRO>.5){vec4 p=uRM*vec4(vW.x,0.,vW.z,1.);vec2 uv=p.xy/p.w*.5+.5+s*vec2(.05,.09)/(1.+D*.0035);vec4 c=texture(tR,clamp(uv,.002,.998));rf=mix(rf,c.rgb,c.a);}
    float sh=shadow(vec3(vW.x,.3,vW.z),vec3(0,1,0));vec3 am=uSkyU*.55+uSkyH*.45;
    // 물빛: 깊은 곳은 청록, 얕은 갯골은 뿌연 흙빛
    vec3 deep=vec3(.008,.047,.054),mid=vec3(.028,.112,.104),shal=vec3(.17,.15,.10);float k=exp(-max(dep,0.)*.13);vec3 body=mix(deep,mid,k*.8+.24*smoothstep(1.5,4.5,sp));body=mix(body,shal,exp(-max(dep,0.)*.75)*.85);
    float ss=pow(max(dot(-V,vec3(uSun.x,uSun.y*.2,uSun.z)),0.),3.)*clamp(.35+vL*.9+dot(s,normalize(uSun.xz))*.8,0.,1.6);
    vec3 col=body*(am*1.25+uSunC*sh*(.33*uSun.y+.12))+vec3(.02,.115,.085)*uSunC*ss*.55*sh;col=mix(col,rf,F);col+=flash(vec3(vW.x,0.,vW.z),n)*(.05+.35*F+.10*max(s.x+s.y,0.));
    vec3 H=normalize(V+uSun);float a2=rough*rough;a2=max(a2*a2,.0004);float nh=max(dot(n,H),0.),dn=nh*nh*(a2-1.)+1.;float vh=max(dot(V,H),0.);col+=uSunC*sh*min(a2/(3.1416*dn*dn),60.)*(.02+.98*pow(1.-vh,5.))*.32*smoothstep(0.,.12,uSun.y)/(max(nv,.12)*3.);
    // 거품
    vec2 wu=(w-uWakeA.xy)/(uWakeA.z*2.)+.5;vec2 we=smoothstep(vec2(0.),vec2(.04),wu)*smoothstep(vec2(0.),vec2(.04),1.-wu);float fo=texture(uWake,wu).r*we.x*we.y;
    float sw=.5+.5*sin(uT*.9+vn(w*.06)*9.);float sr=(1.-smoothstep(.1,.9+sw*1.3,dep))*.75*smoothstep(-.9,.1,dep);fo=max(fo,sr*(.35+.4*min(sp,2.)));fo+=max(0.,s.x*s.x+s.y*s.y-.10)*.9*smoothstep(2.,4.5,sp);
    float fd=1.-smoothstep(700.,3500.,D);vec3 A=mix(texture(tF,o0/17.).rgb,texture(tF,o1/17.).rgb,b1),B=mix(texture(tF,o0/5.1).rgb,texture(tF,o1/5.1).rgb,b1);float pt=mix(.42,A.r*.62+B.g*.32*ng+A.b*.30+.05,fd);
    float fm=smoothstep(1.02-fo*.95,1.42-fo*.8,pt+.28)*smoothstep(.02,.2,fo)*.94;vec3 fc=(am*1.05+uSunC*sh*(.45*max(uSun.y,0.)+.16))*vec3(.80,.85,.84);col=mix(col,fc,fm*mix(.85,1.,ng));col=mix(col,fc*.42+body*.5,smoothstep(.1,.9,fo)*.32*(1.-fm));
    float al=smoothstep(-.08,.35,dep+vL*.25);o=vec4(haze(col,vW),al);}`,transparent:true});
  const me=new T.Mesh(g,m);me.frustumCulled=false;me.renderOrder=2;return me;}
