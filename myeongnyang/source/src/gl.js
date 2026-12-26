import * as T from 'three';
// 모든 그림이 함께 쓰는 값(시간·해·안개·그림자·물살)과 셰이더 조각
export const U={uFl:{value:new T.Vector4(0,0,0,0)},uLC:{value:-999},
  uT:{value:0},uSun:{value:new T.Vector3(.5,.5,.5)},uSunC:{value:new T.Color(1,.9,.7)},uSkyU:{value:new T.Color(.3,.5,.8)},uSkyH:{value:new T.Color(.7,.75,.8)},uGnd:{value:new T.Color(.12,.13,.11)},
  uFogC:{value:new T.Color(.6,.68,.75)},uFogS:{value:new T.Color(1,.8,.55)},uFogD:{value:1/5200},uSky:{value:null},
  uShM:{value:new T.Matrix4()},uSh:{value:null},uShOn:{value:1},uShP:{value:1/2048},
  uFlow:{value:null},uTide:{value:0},uVor:{value:Array.from({length:8},()=>new T.Vector4(0,0,1,0))},
  uWake:{value:null},uWakeA:{value:new T.Vector4(0,0,1024,0)},uWave:{value:null},uChop:{value:1},uExp:{value:1}
};
export const COMMON=/*glsl*/`
precision highp float;precision highp int;precision highp sampler2DArray;precision highp sampler2DShadow;
uniform float uT;uniform vec3 uSun,uSunC,uSkyU,uSkyH,uGnd,uFogC,uFogS;uniform float uFogD;uniform vec4 uFl;vec3 flash(vec3 w,vec3 n){vec3 d=uFl.xyz-w;float q=dot(d,d);return vec3(1.,.50,.17)*uFl.w*max(dot(n,d/sqrt(q+.01))*.65+.35,0.)/(1.+q*.014);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}
vec3 haze(vec3 c,vec3 w){vec3 d=w-cameraPosition;float L=length(d);d/=L;float hh=max(cameraPosition.y,0.);float k=190.;
 float od=uFogD*exp(-hh/k)*(abs(d.y)<1e-3?L:(1.-exp(-d.y*L/k))*k/d.y);float f=1.-exp(-max(od,0.)-uFogD*.12*L);
 float s=max(dot(d,uSun),0.);vec3 fc=uFogC+uFogS*(pow(s,6.)*.55+pow(s,40.)*.5);return mix(c,fc,clamp(f,0.,1.));}
vec3 amb(vec3 n){float u=n.y*.5+.5;return u<.5?mix(uGnd,uSkyH*.62,u*2.):mix(uSkyH*.62,uSkyU,u*2.-1.);}
`;
export const SHADOW=/*glsl*/`
uniform mat4 uShM;uniform sampler2DShadow uSh;uniform float uShOn,uShP;
float shadow(vec3 w,vec3 n){if(uShOn<.5)return 1.;vec4 q=uShM*vec4(w+n*.12,1.);vec3 p=q.xyz*.5+.5;vec2 e=abs(p.xy-.5);float ed=max(e.x,e.y);if(ed>.495||p.z>1.)return 1.;
 float s=0.,r=uShP*1.3;p.z-=.0009;s+=texture(uSh,p+vec3(-r,-r*.4,0));s+=texture(uSh,p+vec3(r*.4,-r,0));s+=texture(uSh,p+vec3(r,r*.4,0));s+=texture(uSh,p+vec3(-r*.4,r,0));return mix(s*.25,1.,smoothstep(.42,.495,ed));}
`;
export const FLOW=/*glsl*/`
uniform sampler2D uFlow;uniform float uTide;uniform vec4 uVor[8];
vec2 flowAt(vec2 p){vec2 v=texture(uFlow,p/10240.+.5+.5/257.).xy*uTide;
 for(int i=0;i<8;i++){vec4 w=uVor[i];if(abs(w.w)<.01)continue;vec2 d=p-w.xy;float r=length(d)/w.z;if(r>3.)continue;v+=vec2(-d.y,d.x)/w.z*w.w*exp(-r*r*.9)*1.6-d/w.z*abs(w.w)*.22*exp(-r*r*.7);}return v;}
`;
export function mat(o){return new T.ShaderMaterial({glslVersion:T.GLSL3,...o,uniforms:{...U,...(o.uniforms||{})}});}
export const loadImg=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s;});
export function px(im){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);return g.getImageData(0,0,c.width,c.height);}
/** 세로로 쌓은 그림을 배열 질감으로 */
export function arr(im,s,srgb,an=4){const d=px(im),n=im.height/s,t=new T.DataArrayTexture(new Uint8Array(d.data.buffer),s,s,n);t.format=T.RGBAFormat;t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=an;if(srgb)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t;}
/** 가로 8칸 물결 모음 → 배열 */
export function waveArr(im){const d=px(im).data,n=256,o=new Uint8Array(n*n*4*32),W=im.width;for(let f=0;f<32;f++){const a=(f>>3)*n,b=(f&7)*n;for(let y=0;y<n;y++){const s=((a+y)*W+b)*4;o.set(d.subarray(s,s+n*4),(f*n+y)*n*4);}}
  const t=new T.DataArrayTexture(o,n,n,32);t.format=T.RGBAFormat;t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t;}
export async function gz(buf){return new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());}
