import * as THREE from 'three';
import {G,Terrain,TIERS} from './terrain.js';
import {Line} from './vector.js';
import {MapCam} from './camera.js';
import {Labels} from './labels.js';
import {Globe,GU} from './globe.js';
import {Props} from './props.js';
const SKF=`precision highp float;in vec2 v;out vec4 O;uniform mat4 uInv;uniform vec3 uEye,uFogC,uFogC2,uSun;uniform float uNightK,uSpace,uNightG;float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
vec3 lin(vec3 c){return c*c*(c*.305+.682)+c*.0125;}
vec3 tone(vec3 c){c*=1.22;c=c*(1.+c*.28)/(1.+c*.52);c=pow(max(c,0.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12);return clamp(c+(c-.5)*.10*(1.-abs(c-.5)*2.)*2.,0.,1.);}
void main(){vec4 p=uInv*vec4(v,1.,1.);vec3 d=normalize(p.xyz/p.w-uEye);float h=d.y;vec3 c=lin(uFogC);if(h>-.02){float t=smoothstep(-.02,.55,h);c=mix(c,mix(lin(uFogC2),vec3(.10,.26,.50),uNightK),t);c+=vec3(1.,.85,.6)*pow(max(0.,dot(d,uSun)),220.)*1.4*uNightK;}
  if(uSpace>0.){vec3 q=floor(d*190.);float st=hs(q);vec3 f=fract(d*190.)-.5;float s=step(.9972,st)*smoothstep(.42,.0,length(f))*(.35+1.6*fract(st*991.));vec3 sp=vec3(.0015,.003,.008)+vec3(.85,.92,1.)*s;
    vec3 o=uEye+vec3(0.,6371.,0.);float t=max(0.,-dot(o,d)),m=length(o+d*t)-6371.;float g=exp(-max(m,0.)/190.)*(.35+.65*smoothstep(-.5,.6,dot(normalize(o+d*t),uSun)));sp+=vec3(.10,.34,.95)*g*1.1*mix(1.,.3,uNightG)+vec3(.5,.75,1.)*exp(-max(m,0.)/45.)*.35*mix(1.,.2,uNightG);c=mix(c,sp,uSpace);}
  O=vec4(tone(c),1.);}`;
export function noiseTexture(){ // tiling value noise, three octaves mixed differently per channel
  const N=256,d=new Uint8Array(N*N*4);const mk=(f,s)=>{const g=new Float32Array(f*f);let a=s;for(let i=0;i<f*f;i++){a=(a*16807)%2147483647;g[i]=a/2147483647}return(x,y)=>{const X=x*f/N,Y=y*f/N,i=X|0,j=Y|0;let u=X-i,v=Y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const q=(a,b)=>g[(b%f)*f+a%f];return(q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v}};
  for(let c=0;c<4;c++){const o=[mk(8,11+c*97),mk(16,23+c*89),mk(32,37+c*83),mk(64,41+c*71),mk(128,53+c*61)],w=[.3,.26,.2,.14,.1];for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0;for(let k=0;k<5;k++)s+=o[k](x,y)*w[k];d[(y*N+x)*4+c]=Math.max(0,Math.min(255,(s-.5)*1.9*255+127.5))}}
  const t=new THREE.DataTexture(d,N,N);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t}
export class Stage{
  constructor(gl,lab,opt){this.el=gl;this.tier=opt.tier;const T=TIERS[this.tier];
    this.r=new THREE.WebGLRenderer({canvas:gl,antialias:this.tier!=='low',powerPreference:'high-performance',stencil:true,preserveDrawingBuffer:!!opt.keep});this.r.outputColorSpace=THREE.LinearSRGBColorSpace;this.r.autoClear=false;this.r.info.autoReset=false;
    G.uNoise.value=noiseTexture();const z=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1);z.needsUpdate=true;G.uNight.value=z;G.uClim.value=z;
    this.ter=new Terrain(this.r,{base:opt.base||'',tier:this.tier,workers:Math.min(3,Math.max(1,(navigator.hardwareConcurrency||4)-2)),onload:()=>{this.lab.epoch=(this.lab.epoch||0)+1;this.wake()}});
    const gr=(x,z)=>Math.max(G.uSea.value,this.ter.heightAt(x,z))*.001*G.uEx.value;this.cam=new MapCam(gl,gr);this.lab=new Labels(lab,(x,z)=>this.ter.heightAt(x,z));this.lab.epoch=0;this.lab.onfont=()=>this.wake();
    this.over=new THREE.Scene();this.sky=new THREE.Mesh(this.ter.fsq.geometry,new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:`in vec3 position;out vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:SKF,uniforms:{uInv:{value:new THREE.Matrix4()},uEye:{value:new THREE.Vector3()},uFogC:G.uFogC,uFogC2:G.uFogC2,uSun:G.uSun,uNightK:{value:1},uSpace:GU.uSpace,uNightG:GU.uNightG},depthTest:false,depthWrite:false}));this.sky.frustumCulled=false;this.sky.renderOrder=-10;this.skyS=new THREE.Scene();this.skyS.add(this.sky);
    this.globe=new Globe();this.cam.globe=this.globe;this.lab.globe=this.globe;this.nightG=GU.uNightG;this.props=new Props(this);this.maxPr=T.pr;this.q=1;this.fps=60;this.last=0;this.tasks=new Set();this.idleWater=this.tier!=='low';this.stopLoop=false;this.ft=[];
    new ResizeObserver(()=>this.size()).observe(gl.parentElement);this.size();this.tickB=this.tick.bind(this);requestAnimationFrame(this.tickB)}
  size(){const p=this.el.parentElement,w=p.clientWidth||2,h=p.clientHeight||2;this.W=w;this.H=h;this.pr=Math.min(devicePixelRatio||1,this.maxPr)*this.q;this.r.setPixelRatio(this.pr);this.r.setSize(w,h,false);this.cam.cam.aspect=w/h;this.cam.vw=w;this.cam.vh=h;const pw=w*this.pr,ph=h*this.pr;Line.res.value.set(pw,ph);Line.px.value=this.pr;this.wake()}
  wake(){this.awake=performance.now()}
  tick(t){if(this.stopLoop)return;requestAnimationFrame(this.tickB);const raw=t-this.last;const busy=performance.now()-(this.awake||0)<500||this.cam.ptr.size||this.cam.fly||this.cam.key.size;if(!busy&&raw<(this.live?30:this.idleWater&&this.near?48:140))return;if(document.hidden)return;this.last=t;this.frame(Math.min(.1,raw/1000));
    if(busy&&raw<400&&!this.ter.active){this.ft.push(raw);if(this.ft.length>45){const s=[...this.ft].sort((a,b)=>a-b),m=s[22];this.ft=[];this.med=m;if(m>30&&this.q>.62){this.q=Math.max(.6,this.q*.86);this.size()}else if(m<18.5&&this.q<1&&(this.up=(this.up||0)+1)>4){this.q=Math.min(1,this.q*1.1);this.up=0;this.size()}}}}
  frame(dt){const c=this.cam;let on=c.tick(dt);{const d=c.c.d,t=Math.max(0,Math.min(1,(d-140)/820)),e=G.uEx0.value*(1+(this.lift??2)*t*t*(3-2*t));G.uEx.value=e;if(Math.abs(e/(this.exw||1)-1)>.05){this.exw=e;this.ter.sunDirty=true}}c.exk=G.uEx.value;if(this.globe.tick(dt,c.c.d))on=true;c.apply();G.uTime.value=(G.uTime.value+dt)%3600;const cam=c.cam;G.uCam.value.copy(cam.position);const d=c.c.d;G.uFog.value.x=Math.max(150,d*4.6+110);G.uFog.value.z=(this.haze??1)*(c.c.p>70?.25:.25+.75*(1-(c.c.p-10)/60))*Math.max(0,Math.min(1,(4200-d)/2600));this.near=d<260;
    for(const f of this.tasks)if(f(dt)===true)on=true;
    this.r.info.reset();if(this.ter.update(cam,this.H*this.pr,c.c))on=true;if(this.ter.windows(c.c,d))on=true;
    const r=this.r;r.setRenderTarget(null);r.clear();this.sky.material.uniforms.uInv.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse);this.sky.material.uniforms.uEye.value.copy(cam.position);r.render(this.skyS,cam);if(d>90||c.c.p<35)r.render(this.globe.scene,cam);if(G.uMapA.value>.002)r.render(this.ter.scene,cam);if(G.uMapA.value>.5){r.render(this.over,cam);if(this.props.tick(dt,cam,this.W,this.H,d))on=true;if(this.props.list.length||this.props.mv.length)r.render(this.props.scene,cam)}
    if(this.lab.draw(cam,this.W,this.H,Math.min(devicePixelRatio||1,2),d,dt))on=true;this.onframe&&this.onframe(d);if(on)this.wake()}
}
