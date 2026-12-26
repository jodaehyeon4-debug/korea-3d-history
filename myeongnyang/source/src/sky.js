import * as T from 'three';import {U,COMMON,mat} from './gl.js';
// 하늘: 해 높이에 따른 빛깔 + 구름. 큐브맵에 한 번 그려 두고 바탕·반사에 함께 쓴다
const V=`out vec3 vD;void main(){vD=position;gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.)).xyww;}`;
const F=COMMON+`in vec3 vD;out vec4 o;uniform float uCl;
float cd(vec2 q){float b=fbm(q),e=abs(fbm(q*2.3+4.)*2.-1.);return smoothstep(1.-uCl,1.-uCl+.24,b+.10-e*.17);}
void main(){vec3 d=normalize(vD);float y=max(d.y,0.),s=max(dot(d,uSun),0.),lo=1.-smoothstep(0.,.45,uSun.y);
 vec3 zen=mix(vec3(.040,.095,.175),vec3(.035,.07,.14),lo),hor=mix(vec3(.42,.52,.58),vec3(.66,.54,.44),lo*.8);
 vec3 c=mix(hor,zen,1.-exp(-y*3.1));vec2 hs=normalize(d.xz+1e-4),ss=normalize(uSun.xz+1e-4);float az=dot(hs,ss)*.5+.5;
 c*=mix(.72,1.28,az*az);c+=uSunC*(.30*pow(s,6.)+.55*pow(s,40.)+1.6*pow(s,420.))*vec3(1.,.78,.5)*.40;
 if(d.y>.003){ // 뭉게구름: 해 쪽으로 다섯 걸음 짚어 가며 그늘을 셈함
  vec2 q=d.xz/(d.y+.10)*.62+vec2(3.4,7.9);q+=(vec2(fbm(q*1.7),fbm(q*1.7+9.))-.5)*.55;float n=cd(q);
  if(n>.004){float a=0.,st=.05;vec2 u=q;for(int i=0;i<5;i++){u+=ss*st;a+=cd(u)*st;st*=1.35;}
   float lit=exp(-a*6.5),pw=1.-exp(-n*3.);vec3 dk=mix(vec3(.105,.125,.155),vec3(.20,.175,.165),lo*.6),lt=uSunC*vec3(.40,.385,.37);
   vec3 cc=dk*(1.25-.55*n)+lt*lit*(.28+.72*pw)*(.55+.45*az)+uSunC*pow(s,8.)*exp(-n*2.6)*1.1;
   float far=smoothstep(.0,.20,d.y);c=mix(c,mix(c*1.05,cc,.35+.65*far),smoothstep(0.,.5,n)*smoothstep(.0,.05,d.y)*.96);}}
 vec3 hz=uFogC+uFogS*(pow(s,6.)*.55+pow(s,40.)*.5);c=mix(hz,c,smoothstep(-.01,.11,d.y));o=vec4(c,1.);}`;
const FB=COMMON+`in vec3 vD;out vec4 o;uniform samplerCube uSky;void main(){vec3 d=normalize(vD);vec3 c=textureLod(uSky,vec3(d.x,max(d.y,.0),d.z),0.).rgb;float s=dot(d,uSun);c+=uSunC*smoothstep(.99985,.99996,s)*26.*smoothstep(-.01,.02,d.y);o=vec4(c,1.);}`;
export class Sky{
  constructor(R,size){this.R=R;const g=new T.BoxGeometry(2,2,2);this.m=mat({vertexShader:V,fragmentShader:F,side:T.BackSide,depthTest:false,depthWrite:false,uniforms:{uCl:{value:.46}}});
    this.s=new T.Scene;const a=new T.Mesh(g,this.m);a.frustumCulled=false;this.s.add(a);
    this.rt=new T.WebGLCubeRenderTarget(size,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});this.cc=new T.CubeCamera(.1,10,this.rt);
    U.uSky.value=this.rt.texture;this.mesh=new T.Mesh(g,mat({vertexShader:V,fragmentShader:FB,side:T.BackSide,depthWrite:false,depthFunc:T.LessEqualDepth}));this.mesh.frustumCulled=false;this.mesh.renderOrder=10;this.last=-9;}
  /** 시각(시)→ 해. 1597년 10월 25일 무렵, 북위 34.6도 */
  set(h){if(Math.abs(h-this.last)<.045)return;if(Math.abs(h-this.last)>.3)this.done=0;this.last=h;
    const la=34.57*Math.PI/180,de=-12.4*Math.PI/180,ha=(h-12.2)*15*Math.PI/180,sy=Math.sin(la)*Math.sin(de)+Math.cos(la)*Math.cos(de)*Math.cos(ha),e=Math.asin(sy);
    let az=Math.acos(Math.min(1,Math.max(-1,(Math.sin(de)-sy*Math.sin(la))/(Math.cos(e)*Math.cos(la)))));if(ha>0)az=2*Math.PI-az;
    const e2=Math.max(.06,e*.5);U.uSun.value.set(Math.sin(az)*Math.cos(e2),Math.sin(e2),-Math.cos(az)*Math.cos(e2)).normalize();
    const k=Math.min(1,Math.max(0,(e2-.05)/.42)),s=T.MathUtils.smoothstep(k,0,1);
    U.uSunC.value.setRGB(3.5,2.35+.75*s,1.3+1.35*s).multiplyScalar(.70+.42*s);U.uSkyU.value.setRGB(.25+.04*s,.35+.06*s,.50+.08*s);U.uSkyH.value.setRGB(.66-.06*s,.54+.04*s,.51+.11*s);U.uGnd.value.setRGB(.055,.062,.06);
    U.uFogC.value.setRGB(.46-.04*s,.50+.01*s,.55+.05*s);U.uFogS.value.setRGB(1.15,.72,.38).multiplyScalar(1.2-.45*s);
    if(!this.done){this.cc.update(this.R,this.s);this.done=1;this.q=null;}else this.q=[0,1,2,4,5];}
  /** 하늘은 한 번에 한 면씩만 다시 그려 끊기지 않게 */
  tick(){if(!this.q||!this.q.length)return;const i=this.q.shift(),R=this.R,t=R.getRenderTarget();this.rt.texture.generateMipmaps=!this.q.length;this.cc.children[i].updateMatrixWorld();R.setRenderTarget(this.rt,i);R.render(this.s,this.cc.children[i]);R.setRenderTarget(t);}
}
