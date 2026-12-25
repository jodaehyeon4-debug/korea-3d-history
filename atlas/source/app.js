import * as THREE from 'three';
import {Stage} from './stage.js';
import {G,TIERS} from './terrain.js';
import {Line,Fills,Columns,Wind} from './vector.js';
import {CH,chapters} from './chapters.js';
import {tools} from './tools.js';
import {GU} from './globe.js';
import './more.js';
export const $=(s,r=document)=>r.querySelector(s);
export const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const store={get(k){try{return localStorage.getItem('atlas.'+k)}catch(e){return null}},set(k,v){try{localStorage.setItem('atlas.'+k,v)}catch(e){}}};
export const nf=n=>(Math.round(n)||0).toLocaleString('ko-KR');
const QS=new URLSearchParams(location.search);
function autoTier(){const s=QS.get('t')||store.get('tier');if(TIERS[s])return s;let g='';try{const c=document.createElement('canvas').getContext('webgl2'),e=c.getExtension('WEBGL_debug_renderer_info');g=e?c.getParameter(e.UNMASKED_RENDERER_WEBGL):'';c.getExtension('WEBGL_lose_context')?.loseContext()}catch(e){}
  const mem=navigator.deviceMemory||8,co=navigator.hardwareConcurrency||4;if(/SwiftShader|llvmpipe|Basic Render/i.test(g))return'low';if(mem<=4||co<=2)return'low';if(/Mali|Adreno|PowerVR|UHD|HD Graphics|Iris/i.test(g)||co<=4||matchMedia('(pointer:coarse)').matches)return'mid';return'high'}
const A={store,G,Line,Fills,chapters,D:{},nf};window.A=A;export default A;
const J=n=>fetch('data/'+n+'.json').then(r=>{if(!r.ok)throw new Error(n+' '+r.status);return r.json()});
A.need=async n=>A.D[n]||(A.D[n]=await J(n));
const boot=(t,p)=>{$('#bootT').textContent=t;$('#boot u').style.width=p+'%'};

A.styles={sat:0,relief:1,hanji:2,night:3,land:4,blank:5,temp:6,rain:7};
const THEME={sat:'sat',land:'sat',night:'night'};
const AIR={sat:['#cfdde2','#8fb0c6'],land:['#dbe3dc','#a9bfc4'],night:['#0b1220','#111c33'],hanji:['#e9e0c8','#d9cdb0'],relief:['#e6ecea','#c4d6dc'],blank:['#eceae0','#dcdfdc'],temp:['#eceae0','#dcdfdc'],rain:['#eceae0','#dcdfdc']};
const air0=new THREE.Color(),air1=new THREE.Color();let airOn=0;
A.setStyle=(k,user)=>{if(user)A.userStyle=k;if(A.style===k)return;const u=G.uStyle.value;if(A.style===undefined){u.set(A.styles[k],A.styles[k],1)}else{u.set(u.z>=.5?u.y:u.x,A.styles[k],0)}A.style=k;const th=THEME[k]||'paper';if(A.S.lab.theme!==th){A.S.lab.theme=th;A.S.lab.cache.clear()}
  air0.setStyle(AIR[k][0],THREE.LinearSRGBColorSpace);air1.setStyle(AIR[k][1],THREE.LinearSRGBColorSpace);airOn=1;const pap={relief:['#cfd9ae','#a9d2e4'],hanji:['#e3d6b6','#a9b5a8'],blank:['#ebe6d8','#cfe0e6'],temp:['#e4dfd0','#cfe0e6'],rain:['#e4dfd0','#cfe0e6']}[k];if(pap){GU.uPL.value.setStyle(pap[0],THREE.LinearSRGBColorSpace);GU.uPS.value.setStyle(pap[1],THREE.LinearSRGBColorSpace)}A.to('pap',GU.uPaper,pap?1:0,4);A.to('ngt',GU.uNightG,k==='night'?1:0,4);A.S.sky.material.uniforms.uNightK.value=k==='sat'||k==='land'?1:0;
  // cartographic light comes from the north-west, photographs keep the light they were taken in
  A.sunTo(k==='relief'||k==='hanji'||k==='blank'||k==='temp'||k==='rain'?[315,42]:[A.sunAz||138,A.sunEl||38]);
  if(k==='night'&&!A.nightOn){A.nightOn=1;new THREE.TextureLoader().load('data/night.webp',t=>{t.flipY=false;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=4;t.needsUpdate=true;G.uNight.value=t;A.S.wake()})}
  if(k==='temp'||k==='rain')A.climate();document.querySelectorAll('#styles button').forEach(b=>b.setAttribute('aria-checked',b.dataset.k===k));A.S.wake()};
A.sunTo=([az,elv])=>{const a=az*Math.PI/180,e=elv*Math.PI/180;A.sunT=new THREE.Vector3(Math.sin(a)*Math.cos(e),Math.sin(e),-Math.cos(a)*Math.cos(e))};

// animated numbers: exaggeration, sea level, month, contour, season
const anim={};A.to=(k,u,v,sp=5)=>{anim[k]={u,v,sp};A.S.wake()};
A.month=m=>{A.mon=m;const c=G.uMonth.value;A.to('mon',G.uMonth,m,4)};
let climP=null;A.climate=()=>climP||(climP=A.need('climate').then(c=>{const g=c.g,N=128,F=new Uint16Array(N*4*N*3*2),h=THREE.DataUtils.toHalfFloat;
  const w=t=>{const a=-.5;return[a*t*t*t-2*a*t*t+a*t,(a+2)*t*t*t-(a+3)*t*t+1,-(a+2)*t*t*t+(2*a+3)*t*t-a*t,a*t*t-a*t*t*t].map((v,i)=>v)};
  const samp=(v,x,y)=>{const i=Math.floor(x),j=Math.floor(y),a=w(x-i),b=w(y-j);let s=0;for(let q=0;q<4;q++)for(let p=0;p<4;p++)s+=v[Math.max(0,Math.min(g-1,j-1+q))*g+Math.max(0,Math.min(g-1,i-1+p))]*a[p]*b[q];return s};
  for(let m=0;m<12;m++)for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=(x+.5)/N*g-.5,v=(y+.5)/N*g-.5,o=((Math.floor(m/4)*N+y)*N*4+(m%4)*N+x)*2;F[o]=h(samp(c.m[m].t,u,v)/10);F[o+1]=h(Math.max(0,samp(c.m[m].p,u,v)))}
  const t=new THREE.DataTexture(F,N*4,N*3,THREE.RGFormat,THREE.HalfFloatType);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;G.uClim.value=t;A.S.wake();return c}));

// layers -------------------------------------------------------------------
const lines={};A.lines=lines;
A.line=(k,make)=>{if(!lines[k]){const m=make();m.k=0;m.visible=false;m.u.uAlpha.value=0;A.S.over.add(m);lines[k]=m}return lines[k]};
const coarse=(ls,step)=>ls.map(l=>{const o=[l[0],l[1]];for(let i=2;i<l.length-2;i+=2)if(Math.hypot(l[i]-o[o.length-2],l[i+1]-o[o.length-1])>step)o.push(l[i],l[i+1]);o.push(l[l.length-2],l[l.length-1]);return o});
// winding lines get a calmer twin that takes over when the whole country is in view
A.line2=(k,ls,o,step=550)=>{A.line(k,()=>{const m=new Line(ls,o);m.far=0;return m});A.line(k+'~',()=>{const m=new Line(coarse(ls,step),{...o,smooth:3});m.far=1;m.twin=k;return m})};
A.showLines=(o)=>{for(const k in lines)lines[k].want=0;for(const k in o)if(lines[k])lines[k].want=o[k];A.S.wake()};
A.dropLine=k=>{const m=lines[k];if(m){A.S.over.remove(m);m.geometry.dispose();m.material.dispose();delete lines[k]}};
const fills={};A.fillsets=fills;
A.fill=(k,make)=>{if(!fills[k]){const f=make();f.set(()=>null,true);fills[k]=f;A.S.ter.fillScene.add(f)}return fills[k]};
A.showFill=(k,f,k2,f2)=>{for(const q in fills)if(q!==k&&q!==k2){fills[q].set(()=>null)}if(k)fills[k].set(f);if(k2)fills[k2].set(f2);A.activeFill=k;A.S.wake()};
A.base=async()=>{const a=await A.need('admin');
  A.fill('sido',()=>{const f=new Fills([...a.sido,...a.kp]);f.material.blendDst=THREE.ZeroFactor;f.renderOrder=2;return f});
  A.line('sido',()=>new Line(a.ls,{color:'#fffaf0',width:2.4,smooth:1}));A.line('sgg',()=>new Line(a.lg,{color:'#fffaf0',width:1.1,smooth:1}));A.line('kp',()=>new Line(a.lk,{color:'#fffaf0',width:1.8,smooth:1}));
  const n=await A.need('nation');A.line('nation',()=>new Line(n.b,{color:'#e8543a',width:2.6,smooth:1}));
  A.line('mdl',()=>new Line(n.b.slice(0,1),{color:'#e8543a',width:3.4,smooth:1}));
  return a};
A.ink=dark=>{for(const k of['sido','sgg','kp'])if(lines[k])lines[k].u.uCol.value.setStyle(dark?'#6b5b4a':'#fffaf0',THREE.LinearSRGBColorSpace)};
A.rivers=async(w=1)=>{const r=await A.need('rivers');const B=/^(압록강|두만강|대동강|한강|낙동강|금강|영산강|섬진강|임진강|북한강)$/;A.line2('river',r.main.filter(m=>B.test(m.n)).flatMap(m=>m.l),{color:'#3f9fd6',width:3.4,flow:.4,lift:.008});
  A.line2('river2',r.main.filter(m=>!B.test(m.n)).flatMap(m=>m.l),{color:'#4aa6d8',width:2.2,flow:.3,lift:.008});A.line2('river3',r.etc,{color:'#5cb0dc',width:1.1,lift:.007});return r};
let cols,wind;
A.columns=async on=>{if(on&&!cols){const p=await A.need('pop');cols=new Columns(p.v,p.size);cols.k=0;A.S.over.add(cols)}if(cols){cols.want=on?1:0}A.S.wake()};
A.wind=(on,dir)=>{if(on&&!wind){wind=new Wind(A.S.tier==='low'?420:900);A.S.over.add(wind);wind.k=0}if(wind){wind.want=on?1:0;if(dir)wind.dir=dir}A.S.live=on;A.S.wake()};
function tick(dt){let on=false;const near=(a,b,k)=>{const d=b-a;return Math.abs(d)<k?b:a+d*Math.min(1,dt*5)};
  const s=G.uStyle.value;if(s.z<1){s.z=Math.min(1,s.z+dt*1.9);on=true}
  if(airOn){G.uFogC.value.lerp(air0,Math.min(1,dt*3));G.uFogC2.value.lerp(air1,Math.min(1,dt*3));const e=Math.abs(G.uFogC.value.r-air0.r)+Math.abs(G.uFogC2.value.b-air1.b);if(e<.003)airOn=0;on=true}
  if(A.sunT&&G.uSun.value.distanceTo(A.sunT)>.004){G.uSun.value.lerp(A.sunT,Math.min(1,dt*4)).normalize();A.S.ter.sunDirty=true;on=true}
  for(const k in anim){const a=anim[k],c=a.u.value;let d=a.v-c;const eps=Math.max(1e-3,Math.abs(a.v)*1e-3);if(Math.abs(d)<eps){a.u.value=a.v;delete anim[k]}else a.u.value=c+d*Math.min(1,dt*a.sp);if(k==='sea'||k==='ex'){A.S.ter.winDirty=true;A.S.lab.epoch++}on=true}
  for(const k in lines){const m=lines[k];const w=m.want||0;if(m.k!==w){m.k=near(m.k,w,.01);on=true}let fk=1;if(m.far!==undefined){const d=A.S.cam.c.d,t=Math.max(0,Math.min(1,(d-380)/160));fk=m.far?t:1-t;if(m.far)m.want=lines[m.twin].want}m.visible=m.k*fk>.01;m.u.uAlpha.value=m.k*m.alpha*fk;if(m.visible&&m.u.uFlow.value&&A.S.tier!=='low'&&A.S.cam.c.d<900)on=on||false}
  for(const k in fills){if(fills[k].tick(dt)){A.S.ter.fillDirty=true;on=true}}
  if(cols){const w=cols.want||0;if(cols.k!==w){cols.k=w>cols.k?Math.min(1,cols.k+dt*.75):Math.max(0,cols.k-dt*2);on=true}cols.visible=cols.k>0;cols.u.uGrow.value=1-Math.pow(1-cols.k,2)}
  if(wind){wind.k=near(wind.k,wind.want||0,.01);wind.visible=wind.k>.02;wind.u.uAl.value=.85*wind.k;if(wind.visible){wind.u.uT.value+=dt;if(wind.dir)wind.u.uDir.value.lerp(new THREE.Vector2(...wind.dir),Math.min(1,dt*2));on=true}}
  if(A.play)on=A.play(dt)||on;return on}

// view helpers -------------------------------------------------------------
const phone=()=>innerWidth<761;
A.layout=()=>{const S=A.S;if(!S)return;const c=$('#app').classList,shut=c.contains('shut'),pg=$('#page');if(phone()){const cover=(c.contains('peek')?146:pg.offsetHeight)+54;S.cam.offT=[0,(cover-66)/2];A.free=[S.W,S.H-cover-66]}else{const pw=shut?10:pg.offsetWidth;S.cam.offT=[-(pw-92)/2,0];A.free=[S.W-pw-92,S.H]}S.lab.wide=A.fit();S.wake();clearTimeout(A.blk);A.blk=setTimeout(()=>{const R=S.el.getBoundingClientRect();S.lab.block=['#page','#top','#fab','#tools','#styles','#info','#tabs'].map(q=>$(q).getBoundingClientRect()).filter(r=>r.width).map(r=>[r.left-R.left,r.top-R.top,r.right-R.left,r.bottom-R.top]);S.wake()},360)};
A.fit=()=>{const f=A.free||[A.S.W,A.S.H],ar=f[0]/f[1];return Math.min(1.75,Math.max(1,1.2/ar)*(phone()?A.S.H/f[1]*.92:1))};
A.view=(v,ms=1700)=>{const c={x:20,z:-40,d:1420,h:0,p:60,...v};c.d*=A.fit();if(c.d>100&&c.d<2600)c.p=Math.min(c.p,v.flat?90:c.p-(c.p>56&&c.p<74?7:0));if(A.first){A.first=0;ms=4200}A.S.cam.go(c,ms)};
A.at=(o,d,h=0,p=42,ms)=>A.view({x:o.x/100,z:-o.y/100,d,h,p},ms);
A.exag=(v)=>{A.exV=v;A.to('ex',G.uEx0,v,4);const i=$('#exR');if(i){i.value=v;$('#exO').textContent=v+'배'}};
A.say=(t,ms=2600)=>{const m=$('#msg');m.textContent=t;m.hidden=!t;clearTimeout(A.sayT);if(t&&ms)A.sayT=setTimeout(()=>m.hidden=true,ms)};
let pop=null;A.pop=(o)=>{const p=$('#pop');pop=o;p.hidden=!o;if(!o)return;p.innerHTML=`<button class="x" aria-label="닫기">×</button><b>${o.n}</b>${o.d?`<p>${o.d}</p>`:''}${o.s?`<small>${o.s}</small>`:''}`;$('.x',p).onclick=()=>A.pop(null);A.S.wake()};
const pv=new THREE.Vector3();function place(){if(!pop)return;const p=$('#pop'),y=Math.max(A.S.ter.heightAt(pop.x/100,-pop.y/100),G.uSea.value)*.001*G.uEx.value;pv.set(pop.x/100,y,-pop.y/100).project(A.S.cam.cam);const off=pv.z>1||Math.abs(pv.x)>1.05||Math.abs(pv.y)>1.05;p.style.visibility=off?'hidden':'';const X=(pv.x*.5+.5)*A.S.W,Y=(.5-pv.y*.5)*A.S.H,w=p.offsetWidth,h=p.offsetHeight;p.style.transform=`translate(${Math.round(X-w/2)}px,${Math.round(Y-h-24)}px)`}
A.lonlat=(x,z)=>{ // inverse of the map projection, good to a few metres here
  const a=6378137,e2=.00669437999014,ep=e2/(1-e2),d=Math.PI/180;const Mf=p=>a*((1-e2/4-3*e2*e2/64-5*e2**3/256)*p-(3*e2/8+3*e2*e2/32+45*e2**3/1024)*Math.sin(2*p)+(15*e2*e2/256+45*e2**3/1024)*Math.sin(4*p)-(35*e2**3/3072)*Math.sin(6*p));
  const M=Mf(38*d)+(-z*1000);let p=38*d-z*1000/6.36e6;for(let i=0;i<6;i++)p-=(Mf(p)-M)/(a*(1-e2)/Math.pow(1-e2*Math.sin(p)**2,1.5));const s=Math.sin(p),c=Math.cos(p),t=Math.tan(p),T=t*t,C=ep*c*c,N=a/Math.sqrt(1-e2*s*s),R=a*(1-e2)/Math.pow(1-e2*s*s,1.5),D=x*1000/N;
  return[127.5+(D-(1+2*T+C)*D**3/6+(5-2*C+28*T-3*C*C+8*ep+24*T*T)*D**5/120)/c/d,(p-(N*t/R)*(D*D/2-(5+3*T+10*C-4*C*C-9*ep)*D**4/24))/d]};
A.dms=v=>{const a=Math.floor(v),m=Math.floor((v-a)*60);return a+'도 '+String(m).padStart(2,'0')+'분'};
A.region=(x,z)=>{const a=A.D.admin;if(!a||!fills.sido)return null;const i=fills.sido.pick(x,z);if(i<0)return null;return i<a.sido.length?a.sido[i]:{...a.kp[i-a.sido.length],nk:1}};
A.sggAt=(x,z)=>{const a=A.D.admin;if(!a)return null;const f=A.fill('sgg',()=>new Fills(a.sgg));const i=f.pick(x,z);return i<0?null:a.sgg[i]};

// UI -----------------------------------------------------------------------
const IC={flat:'<path d="M3 21h20M5 21V9l8-5 8 5v12"/>'};
let cur=[null,0];
A.open=async(id,i=0,opt={})=>{const c=chapters.find(q=>q.id===id)||chapters[0];i=Math.min(i,c.subs.length-1);cur=[c.id,i];const seq=A.seq=(A.seq||0)+1;A.tools&&A.tools.reset();
  document.documentElement.style.setProperty('--c',c.color);document.querySelectorAll('#tabs button').forEach(b=>{const o=b.dataset.id===c.id;b.setAttribute('aria-current',o);if(o&&phone()){const t=$('#tabs');t.scrollTo({left:b.offsetLeft-t.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})}});const s=c.subs[i];try{history.replaceState(null,'','#'+c.id+(i?'-'+(i+1):''))}catch(e){}
  A.pop(null);A.play=null;A.wind(false);A.columns(false);A.S.lab.clear();A.S.props.clear();A.S.live=false;GU.uGrat.value=0;A.S.lift=2;A.onpick=null;A.showFill(null);A.ink(false);A.to('fs',G.uFillSea,0,4);A.to('sea',G.uSea,0,3.2);A.to('fa',G.uFillA,1,6);A.to('con',G.uContour,A.contour?1:0,5);A.showLines({});
  const page=$('#pageIn');page.innerHTML=`<h1>${c.title}</h1><div class="sub" role="tablist">${c.subs.map((q,k)=>`<button role="tab" aria-selected="${k===i}" data-i="${k}">${q.n}</button>`).join('')}</div><div id="body"></div>`;page.scrollTop=0;if(c.subs.length<2)$('.sub',page).remove();
  page.querySelectorAll('[role=tab]').forEach(b=>b.onclick=()=>A.open(c.id,+b.dataset.i));
  const body=$('#body');const alive=()=>A.seq===seq;try{await s.go(body,A,alive,opt)}catch(e){console.error(e);if(alive())body.append(el('<p>자료를 불러오지 못했다. 인터넷 연결을 확인하고 단원을 다시 눌러 주자.</p>'))}
  if(opt.keep)return;A.S.wake()};
A.season=(on,m)=>{if(on)A.climate();A.to('season',G.uSeason,on?1:0,3);if(m!==undefined)A.month(m)};
function ui(){
  const t=$('#tabs');for(const c of chapters){const b=el(`<button data-id="${c.id}" style="--k:${c.color}">${c.n}</button>`);b.onclick=()=>{$('#app').classList.remove('shut');if(phone())$('#app').classList.add('peek');A.open(c.id);A.layout()};t.append(b)}
  const st=$('#styles');for(const[k,n]of[['sat','위성사진'],['relief','땅 높이'],['land','땅 쓰임'],['night','밤 불빛'],['hanji','옛 지도'],['blank','백지도']]){const b=el(`<button role="radio" aria-checked="false" aria-label="${n}" title="${n}" data-k="${k}"><i style="background-image:url(data/s_${k}.webp)"></i>${n}</button>`);b.onclick=()=>A.setStyle(k,true);st.append(b)}
  $('#fold').onclick=()=>{const L=$('#app').classList,s=L.toggle(phone()?'peek':'shut');$('#fold').setAttribute('aria-label',s?'설명 펴기':'설명 접기');A.layout()};
  if(phone())$('#app').classList.add('peek');let wasP=phone();addEventListener('resize',()=>{if(phone()!==wasP){wasP=phone();$('#app').classList.remove('shut','peek');if(wasP)$('#app').classList.add('peek')}setTimeout(A.layout,60)});
  const mn=k=>()=>{const L=$('#app').classList,on=!L.contains(k);L.remove('mt','ms');if(on)L.add(k)};$('#fT').onclick=mn('mt');$('#fS').onclick=mn('ms');for(const q of['#tools','#styles'])$(q).addEventListener('click',e=>{if(e.target.closest('button'))$('#app').classList.remove('mt','ms')});
  $('#north').onclick=()=>{const c=A.S.cam.c;A.S.cam.go({h:0,p:Math.max(c.p,50)},700)};}
function hud(d){const c=A.S.cam.c;$('#needle').style.transform=`rotate(${-c.h}deg)`;$('#needle').style.transformOrigin='20px 20px';const per=2*Math.tan(A.S.cam.cam.fov*Math.PI/360)*d/A.S.H,max=per*110;let n=Math.pow(10,Math.floor(Math.log10(max)));for(const k of[5,2])if(n*k<=max){n*=k;break}if(A.barN!==n+per){A.barN=n+per;$('#bar i').style.width=Math.round(n/per)+'px';$('#bar b').textContent=n>=1?n+' km':Math.round(n*1000)+' m'}place()}

async function main(){
  if(!document.createElement('canvas').getContext('webgl2')){boot('이 기기에서는 3D 지도를 띄울 수 없다. 크롬이나 엣지의 새 버전으로 열어 보자.',0);return}
  const tier=autoTier();A.tier=tier;ui();const S=A.S=new Stage($('#gl'),$('#lab'),{tier,keep:QS.has('keep')});S.tasks.add(tick);S.onframe=hud;S.lab.scale=+(store.get('font')||1);
  G.uEx0.value=A.exV=2.5;S.cam.c={x:0,z:0,d:24000,h:0,p:80};S.cam.t={...S.cam.c};S.globe.c=[22,20];S.globe.basis();A.first=1;A.setStyle('sat');G.uSeason.value=0;
  const tl=fetch('data/tiles.json').then(r=>r.json());A.tools=tools(A);
  S.cam.onclick=e=>{const r=S.el.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;const l=S.lab.at(px,py),h=S.cam.hit(e.clientX,e.clientY);if(A.tools.click(h))return;const pr=S.props.at(px,py);if(pr&&S.props.onpick){S.props.onpick(pr);return}if(l&&!A.onpickFirst){if(typeof l.click==='function')l.click(l);else A.pop({n:l.n||l.t,d:l.click||'',s:l.info||'',x:l.x,y:l.y});return}if(!h)return;if(A.onpick&&A.onpick(h.x,h.z)===true)return;A.where(h)};
  boot('위성사진을 펴는 중',30);A.S.globe.load(tier,()=>S.wake());const list=await tl;S.ter.setAvail(list);S.wake();A.climate();
  await A.base().catch(e=>console.error(e));boot('산과 바다를 세우는 중',70);
  const t0=performance.now();while(!S.ter.quads.get('0_0_0')?.ready&&performance.now()-t0<25000)await new Promise(r=>setTimeout(r,80));
  A.layout();S.cam.off=[...S.cam.offT];const [id,n]=(location.hash.slice(1)||'land').split('-');await A.open(id,(+n||1)-1);boot('',100);$('#boot').classList.add('off');setTimeout(()=>$('#boot').remove(),700);window.ok=1;
  addEventListener('hashchange',()=>{const[a,b]=location.hash.slice(1).split('-');const i=(+b||1)-1;if(a!==cur[0]||i!==cur[1])A.open(a,i)});
  A.need('place').catch(()=>{});
  S.el.addEventListener('webglcontextlost',e=>{e.preventDefault();A.say('그래픽 장치가 멈췄다. 새로 고침을 눌러 주자.',0)})}
A.where=h=>{const H=A.S.ter.heightAt(h.x,h.z),[lo,la]=A.lonlat(h.x,h.z),r=A.region(h.x,h.z),s=r&&!r.nk?A.sggAt(h.x,h.z):null;const name=r?(s&&s.n!==r.n&&r.s!=='세종'?r.n+' '+s.n:r.n):(H<.1?'바다':'우리나라 밖의 땅');
  A.pop({n:name,d:H<.1&&!r?`바다 깊이 약 ${nf(Math.max(1,-H))}m`:`땅 높이 약 ${nf(Math.max(0,H))}m`,s:`북위 ${A.dms(la)}, 동경 ${A.dms(lo)}`,x:h.x*100,y:-h.z*100})};
main();
