import * as THREE from 'three';
import {decode} from './worker.js';
export const X0=-768,Z0=-832,SIZE=1536;           // km; x east, z south (z = -north)
export const TIERS={
  high:{grid:128,color:1024,cache:80,err:1.45,pr:2,win:2048,hwin:1024,shadow:40,lines:1},
  mid:{grid:64,color:1024,cache:44,err:1.7,pr:1.25,win:1024,hwin:768,shadow:24,lines:1},
  low:{grid:32,color:512,cache:30,err:2.4,pr:1,win:1024,hwin:512,shadow:0,lines:.6}};
export const G={uMapA:{value:1},                                     // uniforms shared by everything that touches the ground
  uEx:{value:2},uEx0:{value:2.5},uSea:{value:0},uTime:{value:0},uSun:{value:new THREE.Vector3(.5,.6,.5).normalize()},uCam:{value:new THREE.Vector3()},
  uStyle:{value:new THREE.Vector3(0,0,1)},uMonth:{value:6},uSeason:{value:0},uContour:{value:0},uFillA:{value:1},uFillSea:{value:0},
  uNoise:{value:null},uNight:{value:null},uClim:{value:null},uRange:{value:new THREE.Vector4(-10,30,0,0)},
  uHN:{value:null},uHF:{value:null},uFN:{value:null},uFF:{value:null},uSh:{value:null},uWin:{value:new THREE.Vector4(0,0,800,0)},
  uFogC:{value:new THREE.Color('#cfd9dd')},uFogC2:{value:new THREE.Color('#9fb6c4')},uFog:{value:new THREE.Vector4(400,1500,1,0)},uShOn:{value:0},uPal:{value:null},uHi:{value:-1},uWater:{value:1},uQ:{value:1}
};
const COMMON=`precision highp float;precision highp int;precision highp sampler2D;
uniform float uEx,uSea,uTime;uniform vec3 uSun,uCam;uniform vec4 uWin;uniform sampler2D uHN,uHF;
vec2 winUV(vec2 p){return (p-uWin.xy)/uWin.z+.5;}
vec2 farUV(vec2 p){return (p-vec2(${X0}.,${Z0}.))/${SIZE}.;}
float ground(vec2 p){vec2 w=winUV(p);vec2 e=abs(w-.5);float n=textureLod(uHN,w,0.).r,f=textureLod(uHF,farUV(p),0.).r;return mix(n,f,smoothstep(.46,.495,max(e.x,e.y)));}
`;
export const GLSL_COMMON=COMMON;
const TV=COMMON+`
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
}`;
const TF=COMMON+`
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
}`;
// top-down passes used to build the height window and the shadow window
const HV=TV.replace('gl_Position=','vW.y=0.;gl_Position=');
const HF=`precision highp float;in vec2 vT;in vec3 vW;in float vH;out vec4 O;uniform float uSea;void main(){O=vec4(vH,0.,0.,1.);}`;
const FV=`in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
const SF=COMMON+`in vec2 v;out vec4 O;uniform float uSteps;
void main(){vec2 p=uWin.xy+(v-.5)*uWin.z;float h0=max(uSea,textureLod(uHN,v,0.).r);vec2 dir=normalize(uSun.xz);float tn=uSun.y/length(uSun.xz);float ex=uEx*.001;
  float st=uWin.z/420.,t=st*.8,s=1.;float maxT=4200.*ex/max(tn,.05);
  for(int i=0;i<64;i++){if(float(i)>=uSteps||t>maxT)break;float r=h0*ex+t*tn;float g=max(uSea,ground(p+dir*t))*ex;float pen=st*.6*tn+.02*uEx;s=min(s,clamp((r-g)/pen+.75,0.,1.));if(s<=0.)break;t+=st;st*=1.085;}
  O=vec4(s,s,s,1.);}`;

export class Terrain{
  constructor(renderer,opt){
    this.r=renderer;this.base=opt.base;this.tier=opt.tier;this.onload=opt.onload||(()=>{});
    this.scene=new THREE.Scene();this.group=new THREE.Group();this.scene.add(this.group);
    this.quads=new Map();this.nodes=new Map();this.avail=new Set();this.active=0;this.frame=0;this.pending=new Map();this.fails=new Map();this.seq=0;this.vis=[];
    this.setGrid();this.makeWorkers(opt.workers);
    const T=TIERS[this.tier];
    const rt=(w,type,fmt,mip,ms)=>new THREE.WebGLRenderTarget(w,w,{type,format:fmt,minFilter:mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:!!mip,depthBuffer:false,samples:ms||0});
    this.hNear=rt(T.hwin,THREE.HalfFloatType,THREE.RedFormat,1);this.hFar=rt(1024,THREE.HalfFloatType,THREE.RedFormat,1);
    this.sh=rt(T.hwin,THREE.UnsignedByteType,THREE.RGBAFormat);
    this.fNear=rt(T.win,THREE.UnsignedByteType,THREE.RGBAFormat,1,4);this.fFar=rt(2048,THREE.UnsignedByteType,THREE.RGBAFormat,1);
    G.uHN.value=this.hNear.texture;G.uHF.value=this.hFar.texture;G.uSh.value=this.sh.texture;G.uFN.value=this.fNear.texture;G.uFF.value=this.fFar.texture;
    this.fillScene=new THREE.Scene();this.ortho=new THREE.OrthographicCamera(-1,1,1,-1,-10,10);this.ortho.up.set(0,0,-1);
    this.fsq=new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:FV,fragmentShader:SF,uniforms:{...G,uSteps:{value:T.shadow}},depthTest:false,depthWrite:false}));this.fsq.frustumCulled=false;
    this.fsScene=new THREE.Scene();this.fsScene.add(this.fsq);
    this.hmat=new Map();this.winDirty=this.farDirty=this.fillDirty=true;
    G.uQ.value=this.tier==='low'?0:1;
  }
  setGrid(){this.geoTop=this.makeGrid(32);this.gridN=TIERS[this.tier].grid;this.geo=this.makeGrid(this.gridN)}
  makeGrid(n){const p=[],ix=[];
    for(let y=0;y<=n;y++)for(let x=0;x<=n;x++)p.push(x/n,y/n,0);
    const id=(x,y)=>y*(n+1)+x;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=id(x,y),b=id(x+1,y),c=id(x,y+1),d=id(x+1,y+1);((x+y)&1)?ix.push(a,c,b,b,c,d):ix.push(a,c,d,a,d,b)}
    const edge=[];for(let i=0;i<n;i++){edge.push([i,0,i+1,0],[i+1,n,i,n],[0,i+1,0,i],[n,i,n,i+1])}
    for(const[a,b,c,d]of edge){const k=p.length/3;p.push(a/n,b/n,0,c/n,d/n,0,a/n,b/n,1,c/n,d/n,1);ix.push(k,k+1,k+2,k+1,k+3,k+2)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));g.setIndex(ix.length>65535?new THREE.BufferAttribute(new Uint32Array(ix),1):new THREE.BufferAttribute(new Uint16Array(ix),1));return g}
  makeWorkers(n){this.workers=[];const mk=()=>{try{const w=new Worker(this.base+'worker.js');w.onmessage=e=>{const c=this.pending.get(e.data.id);if(!c)return;this.pending.delete(e.data.id);w.busy--;e.data.err?c.no(e.data.err):c.ok(e.data.r)};
      w.onerror=()=>{this.nowork=true;for(const[i,c]of this.pending)if(c.w===w){this.pending.delete(i);c.no('worker')}};w.busy=0;return w}catch(e){this.nowork=true;return null}};
    for(let i=0;i<n;i++){const w=mk();if(w)this.workers.push(w)}}
  setAvail(list){for(const t of list)this.avail.add(t[0]+'_'+t[1]+'_'+t[2])}
  async decode(k,l){
    const T=TIERS[this.tier],[L,x,y]=k.split('_').map(Number),pk=L?L+'_'+(x>>1)+'_'+(y>>1):'0_0_0',a={url:new URL(this.base+'tiles/'+pk+'.webp',location.href).href,key:k,colorSize:T.color,cell:SIZE*1000/2**l/512};
    if(!this.nowork&&this.workers.length){try{return await new Promise((ok,no)=>{const w=this.workers[((x>>1)+(y>>1)+L)%this.workers.length],id=++this.seq;w.busy++;this.pending.set(id,{ok,no,w});w.postMessage({id,...a})})}catch(e){if(e!=='worker')throw e}}
    return decode(a)}
  load(k,l,x,y,pri){
    let q=this.quads.get(k);if(q){q.used=this.frame;return q}
    if(this.active>=6)return null;
    q={k,l,x,y,ready:false,used:this.frame,t:0};this.quads.set(k,q);this.active++;
    this.decode(k,l).then(r=>{
      const tx=(d,f,t,int,mip,near)=>{const o=new THREE.DataTexture(d,r.N,r.N,f,t);if(int)o.internalFormat=int;o.minFilter=near?THREE.NearestFilter:mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;o.magFilter=near?THREE.NearestFilter:THREE.LinearFilter;o.generateMipmaps=!!mip;o.unpackAlignment=1;o.needsUpdate=true;return o};
      const c=new THREE.Texture(r.color);c.flipY=false;c.colorSpace=THREE.NoColorSpace;c.generateMipmaps=true;c.minFilter=THREE.LinearMipmapLinearFilter;c.anisotropy=this.tier==='low'?2:8;c.needsUpdate=true;
      if(this.tier!=='high'){c.format=THREE.RGBFormat;c.internalFormat='RGB565'}
      q.C=c;q.H=tx(r.H,THREE.RedFormat,THREE.HalfFloatType,'R16F');q.M=tx(r.M,THREE.RGBAFormat,THREE.UnsignedByteType,null,1);q.N=tx(r.G,THREE.RGFormat,THREE.UnsignedByteType,'RG8',1);
      q.raw=r.raw;q.n=r.N;q.mm=r.mm;q.ready=true;q.bitmap=r.color;q.born=performance.now();this.active--;this.changed=true;if(l<=2)this.farDirty=true;this.winDirty=true;this.onload(q)
    }).catch(e=>{this.active--;this.quads.delete(k);const n=(this.fails.get(k)||0)+1;this.fails.set(k,n);if(n>3)this.avail.delete(k);else{this.avail.delete(k);setTimeout(()=>{this.avail.add(k);this.onload()},1500*n)}console.warn('tile',k,String(e))});
    return null}
  dispose(q){for(const t of[q.C,q.H,q.M,q.N])t&&t.dispose();q.bitmap&&q.bitmap.close&&q.bitmap.close();for(let i=0;i<4;i++){const m=this.nodes.get(q.k+':'+i);if(m){this.group.remove(m);m.material.dispose();m.hm&&m.hm.material.dispose();this.nodes.delete(q.k+':'+i)}}this.quads.delete(q.k)}
  mesh(q,i){const k=q.k+':'+i;let m=this.nodes.get(k);if(m)return m;
    const s=SIZE/2**(q.l+1),cx=q.x*2+(i&1),cy=q.y*2+(i>>1);
    const u={...G,uC:{value:q.C},uH:{value:q.H},uM:{value:q.M},uN:{value:q.N},uTile:{value:new THREE.Vector4(X0+cx*s,Z0+cy*s,s,0)},uQd:{value:new THREE.Vector2(i&1,i>>1)},uMorph:{value:1},uGrid:{value:this.gridN},uCamDist:{value:new THREE.Vector2()}};
    m=new THREE.Mesh(this.geo,new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:TV,fragmentShader:TF,uniforms:u,side:THREE.DoubleSide,transparent:true}));
    m.frustumCulled=false;m.matrixAutoUpdate=false;m.visible=false;m.u=u;m.box=[X0+cx*s,Z0+cy*s,s,q.mm[i*2],q.mm[i*2+1]];
    m.hm=new THREE.Mesh(this.geoTop,new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:HV,fragmentShader:HF,uniforms:{...u,uGrid:{value:32},uMorph:{value:1}},depthTest:false,side:THREE.DoubleSide}));m.hm.frustumCulled=false;m.hm.matrixAutoUpdate=false;
    this.nodes.set(k,m);this.group.add(m);return m}
  update(cam,vh,focus){
    this.frame++;const f=new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
    const T=TIERS[this.tier],K=vh/(2*Math.tan(cam.fov*Math.PI/360)),c=cam.position,B=new THREE.Box3(),ex=G.uEx.value*.001,vis=[],want=[];
    const see=(x,z,s,lo,hi)=>{B.min.set(x,Math.max(lo,G.uSea.value)*ex-.5,z);B.max.set(x+s,Math.max(hi,G.uSea.value)*ex+.5,z+s);return f.intersectsBox(B)};
    const dist=(x,z,s,hi)=>{const dx=Math.max(x-c.x,0,c.x-x-s),dz=Math.max(z-c.z,0,c.z-z-s),dy=Math.max(0,c.y-Math.max(0,hi)*ex);return Math.max(.05,Math.hypot(dx,dz,dy))};
    const visit=(l,x,y)=>{const k=l+'_'+x+'_'+y,q=this.quads.get(k);if(!q||!q.ready)return false;q.used=this.frame;
      const s=SIZE/2**(l+1);
      for(let i=0;i<4;i++){const cx=x*2+(i&1),cy=y*2+(i>>1),wx=X0+cx*s,wz=Z0+cy*s,lo=q.mm[i*2],hi=q.mm[i*2+1];
        if(!see(wx,wz,s,lo,hi))continue;const d=dist(wx,wz,s,hi),e=(s/512)/d*K;const ck=(l+1)+'_'+cx+'_'+cy;
        if(e>T.err&&this.avail.has(ck)){const cq=this.quads.get(ck);if(cq&&cq.ready){visit(l+1,cx,cy);continue}want.push([d/s,ck,l+1,cx,cy])}
        vis.push(this.mesh(q,i));}
      return true};
    if(!visit(0,0,0)&&!this.quads.has('0_0_0'))this.load('0_0_0',0,0,0);
    want.sort((a,b)=>a[0]-b[0]);let miss=0;for(const w of want){miss++;this.load(w[1],w[2],w[3],w[4])}
    this.missing=miss;
    const now=performance.now();let anim=false;for(const m of this.vis)m.visible=false;
    for(const m of vis){m.visible=true;const q=this.quads.get(m.hmKey||'')}
    this.vis=vis;
    // smooth arrival of new detail
    for(const m of vis){if(m.t0===undefined)m.t0=now;const v=Math.min(1,(now-m.t0)/380);m.u.uMorph.value=v*v*(3-2*v);if(v<1)anim=true;m.last=this.frame}
    for(const m of this.nodes.values())if(m.last!==this.frame&&m.t0!==undefined&&this.frame-m.last>30)m.t0=undefined;
    if(this.quads.size>T.cache){const a=[...this.quads.values()].filter(q=>q.ready&&q.l>2&&this.frame-q.used>20).sort((a,b)=>a.used-b.used);for(let i=0;i<Math.min(a.length,this.quads.size-T.cache,2);i++)this.dispose(a[i])}
    this.anim=anim;return anim||miss>0||this.active>0}
  renderTop(rt,cx,cz,w,sc){const o=this.ortho;o.left=-w/2;o.right=w/2;o.top=-w/2;o.bottom=w/2;    // v runs south, like the maps
    o.position.set(cx,1,cz);o.rotation.set(-Math.PI/2,0,0);o.updateMatrixWorld();o.updateProjectionMatrix();const r=this.r,a=r.autoClear;r.setRenderTarget(rt);r.setClearColor(0,0);r.clear();r.render(sc,o);r.setRenderTarget(null);r.autoClear=a}
  windows(focus,dist,force){        // height, shadow and tint windows around the point being looked at
    const w=Math.min(1500,Math.max(3,dist*2.7)),W=G.uWin.value;let did=false;const now=performance.now();
    const off=Math.hypot(focus.x-W.x,focus.z-W.y)/W.z,sc=w/W.z;
    if(force||off>.09||sc>1.22||sc<.8){W.set(focus.x,focus.z,w,0);this.winDirty=true;this.fillNear=true}
    if(this.farDirty&&this.quads.get('0_0_0')?.ready){const s=new THREE.Scene();for(const q of this.quads.values())if(q.ready&&q.l<=1)for(let i=0;i<4;i++){const m=this.mesh(q,i);m.visible=this.vis.includes(m);m.hm.renderOrder=q.l;s.add(m.hm)}
      const ex=G.uSea.value;this.hBig(s);this.farDirty=false;did=true}
    if((this.winDirty||this.sunDirty)&&now-(this.tw||0)>(force?0:90)){
      if(this.winDirty){const s=new THREE.Scene(),h=W.z/2;for(const q of this.quads.values())if(q.ready){const S=SIZE/2**(q.l+1);if(S*24<W.z)continue;for(let i=0;i<4;i++){const cx=X0+(q.x*2+(i&1))*S,cz=Z0+(q.y*2+(i>>1))*S;if(cx+S<W.x-h||cx>W.x+h||cz+S<W.y-h||cz>W.y+h)continue;const m=this.mesh(q,i);if(!this.vis.includes(m))m.visible=false;m.hm.renderOrder=q.l;s.add(m.hm)}}
        this.top_(s,()=>this.renderTop(this.hNear,W.x,W.y,W.z,s))}
      if(TIERS[this.tier].shadow){this.r.setRenderTarget(this.sh);this.r.render(this.fsScene,this.ortho);this.r.setRenderTarget(null);G.uShOn.value=1}else G.uShOn.value=0;
      this.winDirty=this.sunDirty=false;this.tw=now;did=true}
    if(this.fillDirty){this.renderTop(this.fFar,0,-64,SIZE,this.fillScene);this.fillNear=true;this.fillDirty=false;did=true}
    if(this.fillNear){this.renderTop(this.fNear,W.x,W.y,W.z,this.fillScene);this.fillNear=false;did=true}
    return did}
  top_(s,f){const mo=[];s.children.forEach(m=>{});f()}
  hBig(s){this.renderTop(this.hFar,0,-64,SIZE,s)}
  heightAt(x,z){                                      // metres, from the finest tile in memory
    for(let l=7;l>=0;l--){const s=SIZE/2**l,a=Math.floor((x-X0)/s),b=Math.floor((z-Z0)/s),q=this.quads.get(l+'_'+a+'_'+b);if(!q||!q.ready)continue;
      const u=1+((x-X0)/s-a)*512,v=1+((z-Z0)/s-b)*512,i=Math.floor(u),j=Math.floor(v),fu=u-i,fv=v-j,n=q.n,r=q.raw,k=j*n+i;
      return ((r[k]*(1-fu)+r[k+1]*fu)*(1-fv)+(r[k+n]*(1-fu)+r[k+n+1]*fu)*fv)/8-4000}
    return 0}
  async ensure(pts,l){const ks=new Set;for(const[x,z]of pts){for(let L=l;L>=0;L--){const s=SIZE/2**L,k=L+'_'+Math.floor((x-X0)/s)+'_'+Math.floor((z-Z0)/s);if(this.avail.has(k)){ks.add(k);break}}}
    const t=performance.now();while(performance.now()-t<9000){let all=true;for(const k of ks){const q=this.quads.get(k);if(!q){const a=k.split('_').map(Number);this.load(k,...a);all=false}else{q.used=this.frame;if(!q.ready)all=false}}if(all)return;await new Promise(r=>setTimeout(r,60))}}
}
