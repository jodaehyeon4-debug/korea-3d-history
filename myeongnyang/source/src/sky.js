import * as T from 'three';import {U,COMMON,mat} from './gl.js';
// 하늘: 해 높이에 따른 빛깔 + 구름. 큐브맵에 한 번 그려 두고 바탕·반사에 함께 쓴다
const V=`out vec3 vD;void main(){vD=position;gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.)).xyww;}`;
const F=COMMON+`in vec3 vD;out vec4 o;uniform float uCl;
void main(){vec3 d=normalize(vD);float y=max(d.y,0.),s=max(dot(d,uSun),0.),lo=1.-smoothstep(0.,.55,uSun.y);
 vec3 zen=mix(vec3(.12,.27,.60),vec3(.07,.14,.32),lo),hor=mix(vec3(.80,.92,1.04),vec3(1.0,.84,.68),lo*.75);
 vec3 c=mix(hor,zen,1.-exp(-y*3.4));vec2 hs=normalize(d.xz+1e-4),ss=normalize(uSun.xz+1e-4);float az=dot(hs,ss)*.5+.5;
 c+=uSunC*(.34*pow(s,5.)+.5*pow(s,36.)+1.6*pow(s,420.))*vec3(1.,.8,.55)*.42;c=mix(c,c*mix(vec3(.78,.86,1.),vec3(1.18,1.05,.9),az),exp(-y*4.)*(.4+.5*lo));
 if(d.y>.004){ // 구름 두 겹
  vec2 p=d.xz/(d.y+.16);vec2 q=p*1.15+vec2(3.1,1.7);q+=vec2(fbm(q*1.3),fbm(q*1.3+9.))*.7;float n=fbm(q*1.05),n2=fbm(q*1.05+uSun.xz*.12);
  float cv=smoothstep(1.-uCl-.08,1.-uCl+.3,n+.12*fbm(q*5.));float lit=clamp((n-n2)*5.+.55,0.,1.);
  vec3 cc=mix(vec3(.36,.41,.5),vec3(1.12,1.04,.95)*(.75+.5*uSunC),lit*.8+.12)+uSunC*pow(s,9.)*(1.-cv*.6)*.9;cc=mix(cc,cc*vec3(1.08,.86,.68),lo*(.35+.5*az));
  c=mix(c,cc,cv*smoothstep(.0,.16,d.y)*.9);
  float ci=fbm(vec2(p.x*.5+p.y*.3,p.y*2.3-p.x*1.2)*1.5+20.);c=mix(c,vec3(1.,.96,.92)*(.85+.5*lit*.3),smoothstep(.46,.85,ci)*.42*(1.-cv)*smoothstep(.02,.25,d.y));}
 vec3 hz=uFogC+uFogS*(pow(s,6.)*.55+pow(s,40.)*.5);c=mix(hz,c,smoothstep(-.012,.15,d.y));o=vec4(c,1.);}`;
const FB=COMMON+`in vec3 vD;out vec4 o;uniform samplerCube uSky;void main(){vec3 d=normalize(vD);vec3 c=textureLod(uSky,vec3(d.x,max(d.y,.0),d.z),0.).rgb;float s=dot(d,uSun);c+=uSunC*smoothstep(.99985,.99996,s)*26.*smoothstep(-.01,.02,d.y);o=vec4(c,1.);}`;
export class Sky{
  constructor(R,size){this.R=R;const g=new T.BoxGeometry(2,2,2);this.m=mat({vertexShader:V,fragmentShader:F,side:T.BackSide,depthTest:false,depthWrite:false,uniforms:{uCl:{value:.46}}});
    this.s=new T.Scene;const a=new T.Mesh(g,this.m);a.frustumCulled=false;this.s.add(a);
    this.rt=new T.WebGLCubeRenderTarget(size,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});this.cc=new T.CubeCamera(.1,10,this.rt);
    U.uSky.value=this.rt.texture;this.mesh=new T.Mesh(g,mat({vertexShader:V,fragmentShader:FB,side:T.BackSide,depthWrite:false,depthFunc:T.LessEqualDepth}));this.mesh.frustumCulled=false;this.mesh.renderOrder=10;this.last=-9;}
  /** 시각(시)→ 해. 1597년 10월 25일 무렵, 북위 34.6도 */
  set(h){if(Math.abs(h-this.last)<.045)return;this.last=h;
    const la=34.57*Math.PI/180,de=-12.4*Math.PI/180,ha=(h-12.2)*15*Math.PI/180,sy=Math.sin(la)*Math.sin(de)+Math.cos(la)*Math.cos(de)*Math.cos(ha),e=Math.asin(sy);
    let az=Math.acos(Math.min(1,Math.max(-1,(Math.sin(de)-sy*Math.sin(la))/(Math.cos(e)*Math.cos(la)))));if(ha>0)az=2*Math.PI-az;
    const e2=Math.max(.06,e*.82);U.uSun.value.set(Math.sin(az)*Math.cos(e2),Math.sin(e2),-Math.cos(az)*Math.cos(e2)).normalize();
    const k=Math.min(1,Math.max(0,(e2-.05)/.6)),s=T.MathUtils.smoothstep(k,0,1);
    U.uSunC.value.setRGB(3.5,2.35+.75*s,1.3+1.35*s).multiplyScalar(.62+.38*s);U.uSkyU.value.setRGB(.34+.03*s,.45+.05*s,.62+.08*s);U.uSkyH.value.setRGB(.72-.04*s,.58+.05*s,.56+.12*s);U.uGnd.value.setRGB(.10,.105,.095);
    U.uFogC.value.setRGB(.80-.08*s,.80+.02*s,.82+.10*s);U.uFogS.value.setRGB(.75,.46,.24).multiplyScalar(1.1-.5*s);this.cc.update(this.R,this.s);}
}
