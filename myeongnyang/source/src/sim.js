// 해전 계산. 그림과 따로 돈다(같은 씨앗이면 늘 같은 결과). 좌표: 울돌목 최협부가 0, x=동, z=남, 단위 m
// 값의 근거: 물살 = 추산 논문(전류 06:36·12:48·19:06, 북서류 최강 8.3노트 09:30, 남동류 최강 9.9노트 16:12), 흐름 모양 = 실제 해안선으로 푼 단순 모형
// 배 속도·맞을 확률·사기 값은 모두 모델 가정
export const CLOCK0=10,RATE=5/510/1; // 장면 1초 = 실제 약 35초
export const DUR=510,DT=.25;
export const clock=t=>CLOCK0+t*RATE;
const KN=.5144;
export function tideAt(h,mode='hist'){if(mode=='none')h=Math.min(h,11.2);if(mode=='slack')return 0;return h<12.8?8.3*KN*Math.sin(Math.PI*(h-6.6)/6.2):-9.9*KN*Math.sin(Math.PI*(h-12.8)/6.3);}
export const SPEC={
 panok:{len:28,wid:10,hp:100,v:2.5,tau:7,turn:.085,crew:120,def:3.2,prot:.94},
 flag:{len:28,wid:10,hp:145,v:2.6,tau:7,turn:.09,crew:125,def:4.6,prot:.969},
 seki:{len:22,wid:5.6,hp:34,v:3.3,tau:5,turn:.062,crew:70,def:1,prot:.35},
 ata:{len:34,wid:11,hp:95,v:2.1,tau:10,turn:.03,crew:160,def:1.5,prot:.55},
 small:{len:12,wid:3.2,hp:13,v:3.7,tau:3,turn:.12,crew:26,def:.6,prot:.15},
 civil:{len:11,wid:3.6,hp:12,v:1.8,tau:4,turn:.1,crew:8,def:.5,prot:.1}};
export const PATH=[[2300,1950],[1650,1660],[1000,1090],[720,690],[370,350],[0,0],[-350,-330],[-710,-670],[-1070,-1010],[-1430,-1350],[-1900,-1780],[-2900,-2500],[-4200,-3300]];
export const OPEN=[[-1200,-1300],[-1900,-1780],[-2500,-2260],[-3100,-2650],[-3700,-3030],[-4300,-3420],[-4800,-3800]];
function mk(P,zero){const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const z=S[zero];return {P,S:S.map(v=>v-z)};}
export const ROUTE={strait:mk(PATH,5),open:mk(OPEN,2)};
export function pathAt(R,s,l=0,o=[0,0,0,0]){const {P,S}=R;let i=1;while(i<P.length-1&&S[i]<s)i++;const d=S[i]-S[i-1],k=(s-S[i-1])/d,ax=(P[i][0]-P[i-1][0])/d,az=(P[i][1]-P[i-1][1])/d;o[0]=P[i-1][0]+ax*k*d-az*l;o[1]=P[i-1][1]+az*k*d+ax*l;o[2]=ax;o[3]=az;return o;}
export function project(R,x,z){const {P,S}=R;let b=1e18,rs=0,rl=0;for(let i=1;i<P.length;i++){const ax=P[i][0]-P[i-1][0],az=P[i][1]-P[i-1][1],L=Math.hypot(ax,az);let k=((x-P[i-1][0])*ax+(z-P[i-1][1])*az)/(L*L);k=Math.max(i==1?-9:0,Math.min(i==P.length-1?9:1,k));const dx=x-P[i-1][0]-ax*k,dz=z-P[i-1][1]-az*k,d=dx*dx+dz*dz;if(d<b){b=d;rs=S[i-1]+k*L;rl=(-dx*az+dz*ax)/L;}}return [rs,rl];}
const wrap=a=>{while(a>Math.PI)a-=6.283185307;while(a<-Math.PI)a+=6.283185307;return a;};
export class Sim{
  constructor(land,o={}){this.land=land;this.o={mode:'rule',seed:1,joseon:13,japan:133,tide:'hist',place:'strait',guns:true,join:true,diff:1,...o};this.R=ROUTE[this.o.place];this.rs=this.o.seed*7919+13|0;this.t=0;this.ev=[];this.ships=[];this.jm=100;this.done=null;this.lost=[0,0];this.brk=0;this.log={};this.f=[0,0];this.q=[0,0,0,0];
    const LS=this.LS=this.o.place=='open'?1050:900;this.vor=this.o.place=='strait'?[[-95,-150,34,1],[-230,-150,28,-1],[-300,-420,38,-1],[-520,-430,32,1],[95,190,30,1],[250,130,26,-1],[-640,-760,42,1],[-60,60,22,-1]]:[];
    const n=this.o.joseon;for(let i=0;i<n;i++){const fl=i==0,k=fl?0:(i-(n)/2)*Math.min(62,760/n)+(i>=n/2?0:-0);const hi=this.o.mode=='hist'&&!fl;const p=pathAt(this.R,fl?LS-60:hi&&i==(n>>1)?LS+185:hi&&i==(n>>1)+1?LS+235:LS+330+(i%2)*26,fl?0:k);this.add(fl?'flag':'panok',1,p[0],p[1],Math.atan2(p[3],-p[2]),{slot:k,name:fl?'대장선(이순신)':i==(n>>1)?'안위의 배':i==(n>>1)+1?'김응함의 배':'판옥선',role:fl?'flag':i==(n>>1)?'an':i==(n>>1)+1?'kim':'line',mor:fl?100:35});}
    const m=this.o.japan;let k=0;for(let i=0;i<m;i++){const kd=i>=m-10?'small':(i>24&&i%19==7)?'ata':'seki';const op=this.o.place=='open',AB=op?15:5,row=k/AB|0,c=k%AB-(AB-5)/2;k++;const s=(op?430:this.o.mode=='hist'?430:210)-row*47-this.r()*14,w=s>-1300?26:40;const p=pathAt(this.R,s,(c-2)*w+(this.r()-.5)*9);this.add(kd,0,p[0],p[1],Math.atan2(-p[3],p[2]),{slot:(c-2)*w,mor:70+this.r()*25,bo:this.o.mode=='hist'?1.35:1,name:i==11?'마다시의 배':kd=='ata'?'아타케부네':kd=='small'?'고바야':'세키부네',role:i==11?'boss':i<30?'van':'main',agg:this.r()});}
    this.ships.forEach(s=>s.v=s.sd?0:2);this.tide=tideAt(clock(0),this.o.tide)*1.18*(this.o.place=='open'?.8:1);}
  r(){let t=this.rs+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296;}
  add(kind,sd,x,z,h,e){const c=SPEC[kind];this.ships.push({id:this.ships.length,kind,sd,x,z,h,v:0,vx:0,vz:0,hp:c.hp,crew:1,mor:80,st:'ok',tt:0,anc:sd==1,rl:[this.r()*6,this.r()*6,this.r()*4],ar:this.r()*2,fire:0,ph:this.r()*6.28,oar:0,sail:0,roll:0,grap:-1,ord:null,seed:this.r(),aim:-1,act:0,kills:0,...e});}
  emit(type,e){this.ev.push({type,t:this.t,...e});}
  flowAt(x,z,o){this.land.flow(x,z,o);const a=this.tide;o[0]*=a;o[1]*=a;for(const v of this.vor){const st=v[3]*this.vs;const dx=x-v[0],dz=z-v[1],r=Math.hypot(dx,dz)/v[2];if(r<2.5){const g=Math.exp(-r*r*.9)*1.2*st/v[2];o[0]-=dz*g;o[1]+=dx*g;}}return o;}
  depth(x,z){return -this.land.raw(x,z);}
  get alive(){return this.ships.filter(s=>s.sd==0&&s.st=='ok').length;}
  script(){ // 재현: 『난중일기』 9월 16일 흐름에 맞춘 명령
    const t=this.t,L=this.log,on=(k,a)=>{if(t>=a&&!L[k]){L[k]=1;return true;}return false;};const J=this.ships.filter(s=>s.sd==1),LS=this.LS;
    if(on('call',162)){const f=J[0];this.emit('signal',{id:f.id});}
    if(on('an',164))J.forEach(s=>{if(s.role=='an'){s.ord={s:LS-95,l:-58};s.mor=90;s.anc=false;s.bo=2.1;}});
    if(on('kim',172))J.forEach(s=>{if(s.role=='kim'){s.ord={s:LS-70,l:78};s.mor=90;s.anc=false;s.bo=2;}});
    // 안위의 배에 달라붙은 배들(일기: 적선 셋이 개미 붙듯), 262초에 셋이 무너짐
    if(on('ant',180)){const a=J.find(s=>s.role=='an');this.ant=this.ships.filter(s=>!s.sd&&s.st=='ok'&&s.role!='boss'&&s.kind=='seki'&&s.grap<0).sort((p,q)=>Math.hypot(p.x-a.x,p.z-a.z)-Math.hypot(q.x-a.x,q.z-a.z)).slice(0,5).map(s=>s.id);for(const [k,i] of this.ant.entries()){const s=this.ships[i];s.ap=[[-9,1],[-7,-1],[6,1],[8,-1],[-24,.1]][k];s.aim=a.id;s.agg=.05;s.grap=-1;s.bo=3;}}
    if(on('ant1',256))this.felled(0);if(on('ant2',262))this.felled(1);if(on('ant3',268))this.felled(2);
    if(on('help',228))J[0].ord={s:LS-90,l:-18};
    if(on('all',286))J.forEach((s,i)=>{if(s.role=='line'){s.ord={s:LS-20+(i%2)*16,l:s.slot};s.mor=85;s.anc=false;}});
    if(on('boss',276)){const b=this.ships.find(s=>s.role=='boss');if(b&&b.st=='ok'){b.hp=0;this.kill(b,J[0].id);}this.jm-=18;this.emit('boss',{x:b.x,z:b.z,id:b.id});}
    if(on('turn',300))this.emit('turn',{});
    if(on('charge',352)){J.forEach((s,i)=>{s.ord={s:LS-420-(i%3)*30,l:s.slot*.62};s.bo=1.5;s.anc=false;s.mor=100;});this.emit('charge',{});}
    if(on('rout',372)){this.jm=0;this.ships.forEach(s=>{s.bo=s.sd?1.7:2.1+s.seed*.4;});this.emit('rout',{});}
    if(on('press',412))J.forEach((s,i)=>{s.ord={s:LS-760-(i%3)*40,l:s.slot*.4};});}
  /** 지휘 모드: 초요기로 부르면 가까운 배부터 셋씩 합류 */
  call(n=3){const J=this.ships.filter(s=>s.sd==1&&s.st=='ok'&&!s.join&&s.kind!='flag'),o=['an','kim'];J.sort((a,b)=>(o.includes(b.role)-o.includes(a.role))||Math.abs(a.slot)-Math.abs(b.slot));const k=J.slice(0,n);k.forEach((s,i)=>{s.join=1;s.mor=Math.max(85,s.mor);s.anc=false;s.ord={s:this.LS-24+(i%2)*18,l:s.slot};});this.emit('signal',{id:0});return k;}
  order(ids,o){let i=0;const L=ids.map(id=>this.ships[id]).filter(s=>s&&s.st=='ok'&&(s.join||s.kind=='flag'));L.sort((a,b)=>a.slot-b.slot);for(const s of L){const k=(i-(L.length-1)/2);if(o.x!==undefined){const [ps,pl]=project(this.R,o.x,o.z);s.ord={s:ps+(i%2)*10,l:pl+k*48};}else if(o.d!==undefined){const [ps,pl]=project(this.R,s.x,s.z);s.ord={s:ps-o.d,l:o.d?pl*(o.d>0?.92:1):pl};}else if(o.line!==undefined)s.ord={s:this.LS-o.line+(i%2)*14,l:k*52};s.anc=false;i++;}return L.length;}
  felled(i){const s=this.ships[this.ant?.[i]];if(s&&s.st=='ok'){s.hp=0;this.kill(s,0);}}
  cap(){ // 재현에서만: 기록된 31척에 맞춤
    if(this.o.mode!='hist')return true;const t=this.t,m=t<110?3:t<160?6:t<230?10:t<300?14:t<360?18:t<450?28:31;return this.lost[0]<m;}
  kill(s,by){if(s.st!='ok')return;s.st='sink';s.tt=0;this.lost[s.sd]++;if(by>=0&&this.ships[by])this.ships[by].kills++;if(s.sd==0){this.jm-=this.o.mode=='hist'?0:(s.role=='boss'?14:this.o.mode=='cmd'?1.15:1.75)*133/this.o.japan;if(s.role=='boss'&&this.o.mode!='hist')this.emit('boss',{x:s.x,z:s.z,id:s.id});}else{this.ships.forEach(o=>{if(o.sd==1)o.mor-=s.kind=='flag'?45:9;});if(s.kind=='flag')this.emit('flaglost',{});}this.emit('sink',{id:s.id,x:s.x,z:s.z});for(const o of this.ships)if(o.grap==s.id)o.grap=-1;}
  step(){const dt=DT,h=clock(this.t);this.tide=tideAt(h,this.o.tide)*1.18*(this.o.place=='open'?.8:1);this.vs=Math.min(3,Math.abs(this.tide)*.62)*Math.sign(this.tide||1);
    if(this.o.mode=='hist')this.script();const S=this.ships,A=S.filter(s=>s.st=='ok'),J=A.filter(s=>s.sd==1),W=A.filter(s=>s.sd==0),hist=this.o.mode=='hist';
    // 규칙: 부하 배의 합류, 일본 함대의 후퇴
    if(!hist){for(const s of J){if(s.role!='flag'){if(this.o.mode=='rule'){const go=this.o.join&&this.t>(s.role=='an'?150:s.role=='kim'?160:225+(s.id%12)*4);if(go&&!s.ord){s.ord={s:this.LS-20+(s.id%2)*18,l:s.slot};s.anc=false;s.mor=Math.max(s.mor,80);}}}
        if(s.mor<12&&!s.flee){s.flee=1;s.ord={s:this.LS+1500,l:s.slot};s.anc=false;}}
      if(this.o.mode=='rule'&&this.jm<34&&!this.log.chg){this.log.chg=1;for(const s of J)s.ord={s:this.LS-430,l:s.slot*.6};}
      this.jm-=dt*(this.tide<0?(this.o.place=='open'?.012:.085)*Math.min(1,-this.tide/2):-.004);if(this.jm<=24&&!this.log.rout){this.log.rout=1;this.emit('rout',{});}}
    const rout=hist?this.log.rout:this.log.rout;
    // 이웃 찾기 칸
    const C=60,G=new Map;for(const s of A){const k=(s.x/C|0)*4096+(s.z/C|0);(G.get(k)||G.set(k,[]).get(k)).push(s);}
    const cnt=new Map;for(const w of W)if(w.aim>=0)cnt.set(w.aim,(cnt.get(w.aim)||0)+1);
    for(const s of A){const c=SPEC[s.kind];let wx=0,wz=0,sp=0,face=null;const [ps,pl]=project(this.R,s.x,s.z);s.ps=ps;
      if(s.sd==1){ // 조선: 명령 자리로 가서 뱃전을 적에게
        const o=s.ord||{s:s.kind=='flag'?this.LS-60:this.LS+330+(s.id%2)*26,l:s.kind=='flag'?0:s.slot};const p=o.x!==undefined?[o.x,o.z]:pathAt(this.R,o.s,o.l,this.q);wx=p[0]-s.x;wz=p[1]-s.z;const d=Math.hypot(wx,wz);
        if(d>16){sp=c.v*(s.bo||1)*Math.min(1,d/40)*(s.flee?1.1:1);s.anc=false;}else{s.anc=true;sp=0;
          let b=null,bd=330;for(const w of W){const q=Math.hypot(w.x-s.x,w.z-s.z);if(q<bd){bd=q;b=w;}}
          if(b){const a=Math.atan2(-(b.z-s.z),b.x-s.x);face=wrap(a-s.h)>0?a-1.35:a+1.35;}else{const e=pathAt(this.R,ps,0,this.q);face=Math.atan2(e[3],-e[2]);}}
      }else{
        if(rout){const p=pathAt(this.R,ps-130,pl*.6+s.slot*.3,this.q);wx=p[0]-s.x;wz=p[1]-s.z;sp=c.v*1.35;s.grap=-1;s.aim=-1;if(ps<-1450||this.o.place=='open'&&ps<-520){s.st='gone';continue;}}
        else{ let b=null,bv=1e9;if(s.aim>=0){const a=S[s.aim];if(a.st!='ok'||Math.hypot(a.x-s.x,a.z-s.z)>420){s.aim=-1;}}
          if(s.aim<0&&!(this.o.place=='open'&&s.agg>.62)&&(s.id*7+Math.round(this.t*4))%8==0)for(const j of J){const d=Math.hypot(j.x-s.x,j.z-s.z)+(cnt.get(j.id)||0)*34;if(d<bv&&d<560){bv=d;b=j;}}
          if(b){const lim=this.o.place=='open'?15:(b.kind=='flag'?13:9);if((cnt.get(b.id)||0)<lim){s.aim=b.id;cnt.set(b.id,(cnt.get(b.id)||0)+1);}}
          if(s.aim>=0){const a=S[s.aim];const dx=a.x-s.x,dz=a.z-s.z,d=Math.hypot(dx,dz);const bold=s.agg<(hist?.30:.36)*this.o.diff&&(!hist||this.t<330);const st=bold?0:46+s.seed*70;
            if(d>st+8||bold){const an=s.seed*6.283,k=bold?Math.min(11,d*.3):st*.8;if(s.ap&&this.t<330){const c=Math.cos(a.h),n=-Math.sin(a.h),w=(SPEC[a.kind].wid+SPEC[s.kind].wid)*.5+.6,ex=dx+c*s.ap[0]-n*w*s.ap[1],ez=dz+n*s.ap[0]+c*w*s.ap[1],e=Math.hypot(ex,ez);wx=ex;wz=ez;sp=e<2.5?0:c&&SPEC.seki.v*s.bo*Math.min(1,e/26);if(e<9)face=a.h+(s.ap[0]>0?Math.PI:0);}else{wx=dx+Math.cos(an)*k*(bold?.6:1);wz=dz+Math.sin(an)*k*(bold?.6:1);sp=c.v*(s.bo||1)*(bold?1:Math.min(1,(d-st)/50));}}else{face=Math.atan2(-dz,dx)+(s.seed>.5?1.1:-1.1);sp=.5;}}
          else{const far=ps>this.LS+80,op=this.o.place=='open',hold=!op&&!far&&ps>this.LS-330&&J.some(j=>Math.abs(j.ps-ps)<420);const p=pathAt(this.R,ps+110,op?pl+(s.slot>0?1:-1)*Math.max(0,620-Math.abs(pl))*.25:Math.max(-150,Math.min(150,pl*.75+s.slot*.4)),this.q);wx=p[0]-s.x;wz=p[1]-s.z;sp=hold?.6:c.v*(op?1:.8);if(ps>this.LS+(op?520:900)){s.st='gone';this.brk++;this.jm+=2;continue;}}}}
      // 물살: 뒤로 밀리지 않으려면 노로 버팀
      const f=this.flowAt(s.x,s.z,this.f);let hx=s.h;const wl=Math.hypot(wx,wz)||1;let gx=wx/wl*sp,gz=wz/wl*sp;
      if(sp>0&&!(s.sd==0&&s.aim<0)){gx-=f[0]*.75;gz-=f[1]*.75;}
      // 얕은 곳 피하기
      const dp=this.depth(s.x,s.z);if(dp<4.5){const e=26,a=this.depth(s.x+e,s.z)-this.depth(s.x-e,s.z),b=this.depth(s.x,s.z+e)-this.depth(s.x,s.z-e),l=Math.hypot(a,b)||1,k=(4.5-dp)*.9;gx+=a/l*k;gz+=b/l*k;if(dp<2.2){s.x+=a/l*dt*4;s.z+=b/l*dt*4;}}
      // 서로 비키기
      const I=s.x/C|0,K=s.z/C|0;for(let a=I-1;a<=I+1;a++)for(let b=K-1;b<=K+1;b++){const g=G.get(a*4096+b);if(g)for(const o of g){if(o===s)continue;const dx=s.x-o.x,dz=s.z-o.z,d=Math.hypot(dx,dz)||.1,co=SPEC[o.kind];
          const al=Math.abs(Math.cos(s.h)*dx-Math.sin(s.h)*dz)/d,ao=Math.abs(Math.cos(o.h)*dx-Math.sin(o.h)*dz)/d,r1=c.wid*.5+(c.len-c.wid)*.5*al*al,r2=co.wid*.5+(co.len-co.wid)*.5*ao*ao,mn=r1+r2;
          if(d<mn+15&&o.sd==s.sd&&!s.ap){const k=(mn+15-d)/15*1.5;gx+=dx/d*k;gz+=dz/d*k;}
          if(d<mn){const m1=c.len*c.wid,m2=co.len*co.wid,ps_=(mn-d)*m2/(m1+m2)*.55;s.x+=dx/d*ps_;s.z+=dz/d*ps_;const rv=Math.hypot(s.vx-o.vx,s.vz-o.vz);
            if(o.sd!=s.sd){if(s.sd==0&&s.grap<0&&s.agg<.4&&!rout){s.grap=o.id;if(s.kind!='small')this.emit('grap',{id:s.id,to:o.id});}if(s.sd==0&&o.kind!='civil'&&rv>1.6&&this.r()<.05*dt*rv){s.hp-=9;this.emit('crash',{x:(s.x+o.x)/2,z:(s.z+o.z)/2});if(s.hp<=0&&this.cap())this.kill(s,o.id);}}
            else if(s.sd==0&&s.id<o.id&&rv>1.4&&this.tide<0&&Math.hypot(f[0],f[1])>1&&this.r()<.05*dt){s.hp-=6;o.hp-=6;this.emit('crash',{x:(s.x+o.x)/2,z:(s.z+o.z)/2});if(s.hp<=0&&this.cap())this.kill(s,-1);}}}}
      if(s.st!='ok')continue;
      let ds=Math.hypot(gx,gz);if(ds>.12&&face===null||ds>1.2)hx=Math.atan2(-gz,gx);if(face!==null&&ds<=1.2)hx=face;
      let dh=wrap(hx-s.h);let back=false;if(s.anc&&face===null)ds=0;const tr=c.turn*(.55+.45*Math.min(1,Math.abs(s.v)/2));s.h=wrap(s.h+Math.max(-tr*dt,Math.min(tr*dt,dh*.8*dt)));
      let vd=Math.min(ds,c.v*(s.bo||1)*1.12)*Math.max(-.15,Math.cos(dh));if(s.anc)vd=Math.min(vd,.4)*0;if(s.grap>=0){const a=S[s.grap];if(a.st!='ok'){s.grap=-1;}else{const dx=a.x-s.x,dz=a.z-s.z,d=Math.hypot(dx,dz);if(d>34)s.grap=-1;if(!s.ap)vd=d>13?1:0;}}
      s.v+=(vd-s.v)*dt/c.tau*1.8;const fx=s.anc||s.grap>=0?.04:1;s.vx=Math.cos(s.h)*s.v+f[0]*fx;s.vz=-Math.sin(s.h)*s.v+f[1]*fx;s.x+=s.vx*dt;s.z+=s.vz*dt;
      const om=.5+Math.abs(s.v)*.75+(s.anc?0:Math.hypot(f[0],f[1])*.2);s.oar+=((s.v>.35||!s.anc?Math.min(1,.45+s.v*.28):.0)-s.oar)*dt*.8;s.ph+=om*dt*(s.oar>.05?1.5:.2);s.sail+=((s.sd==0?(rout?1:s.aim<0&&this.t<60&&s.ps<this.LS-420?1:0):(this.t<14||rout&&s.v>1?1:0))-s.sail)*dt*.22;
      s.roll*=1-dt*1.2;s.act=Math.max(0,s.act-dt*.1);
      // 불
      if(s.fire>0){s.hp-=dt*(s.sd?.25:1.25)*s.fire;s.fire+=dt*(s.sd?-.12:.035);if(s.fire>1)s.fire=1;if(s.fire<0)s.fire=0;if(s.hp<=0){if(this.cap())this.kill(s,s.fb??-1);else{s.hp=5;s.fire=0;}}}
    }
    // 사격
    for(const s of J){if(s.st!='ok')continue;const gl=this.o.guns;let near=null,nd=1e9;for(let b=0;b<3;b++)s.rl[b]-=dt*(this.drum>this.t?1.7:1)*(hist&&s.kind=='flag'&&this.t<230?1.8:1);s.ar-=dt*(this.drum>this.t?1.7:1);const cd=Math.cos(s.h),sd=-Math.sin(s.h);const best=[null,null,null],bs=[1e9,1e9,1e9];const foc=s.foc??-1;
      for(const w of W){if(w.st!='ok')continue;const dx=w.x-s.x,dz=w.z-s.z,d=Math.hypot(dx,dz);if(d<nd){nd=d;near=w;}if(d>360)continue;const f=(dx*cd+dz*sd)/d,r=(-dx*sd+dz*cd)/d,a=f>.8?2:r>.45?0:r<-.45?1:-1;if(a<0)continue;const sc=d*(w.id==foc?.2:1)*(w.kind=='ata'?.8:1);if(sc<bs[a]){bs[a]=sc;best[a]=w;}}
      if(gl)for(let b=0;b<3;b++){const w=best[b];if(!w||s.rl[b]>0)continue;s.rl[b]=(b==2?15:12)+this.r()*5;const n=b==2?2:6;s.act=1;s.roll+=(b==0?-1:b==1?1:0)*.035;
        for(let g=0;g<n;g++){const d=Math.hypot(w.x-s.x,w.z-s.z),hit=this.r()<((hist?.60:.44)*(1-d/400)+.04)*(w.kind=='small'?.7:1)*(rout&&!hist?.22:1),lx=b==2?13:[-7.8,-5.5,.2,2.4,4.6,6.8][g],lz=b==2?(g-.5)*3.4:(b==0?5.2:-5.2);const big=b==2||this.r()<.14;
          this.emit('shot',{id:s.id,to:w.id,dl:g*.22+this.r()*.16,lx,lz,hit,big,sx:(this.r()-.5),sz:(this.r()-.5),k:b});
          if(hit){w.hp-=(big?15:5.6)*(.7+this.r()*.6)*(w.kind=='ata'?.8:1);w.crew-=.035+this.r()*.05;w.mor-=2;if(this.r()<.035){w.fire=Math.max(w.fire,.3);w.fb=s.id;}}}
        if(w.hp<=0){if(this.cap())this.kill(w,s.id);else w.hp=6+this.r()*8;}}
      if(near&&nd<150&&s.ar<=0){s.ar=1.1+this.r()*1.3;s.act=1;const fa=this.r()<.3;this.emit('arrow',{id:s.id,to:near.id,n:fa?5:9,fire:fa});near.crew-=.012*(1-SPEC[near.kind].prot)*(1.2-nd/190)*3;if(fa&&this.r()<.17){near.fire=Math.max(near.fire,.25);near.fb=s.id;this.emit('ignite',{id:near.id});}
        if(near.crew<.12&&this.cap())this.kill(near,s.id);else near.crew=Math.max(near.crew,.1);}}
    for(const s of W){if(s.st!='ok'||s.aim<0)continue;const a=S[s.aim];if(a.st!='ok')continue;const d=Math.hypot(a.x-s.x,a.z-s.z);s.ar-=dt;if(d<115&&s.ar<=0){s.ar=3.4+this.r()*3.2;s.act=1;this.emit('gun',{id:s.id,to:a.id,n:s.kind=='small'?3:8});a.crew-=(1-SPEC[a.kind].prot)*.034*(1.25-d/140)*s.crew*this.o.diff*(hist?.5:1.12);a.mor-=.18;a.act=Math.max(a.act,.6);if(this.r()<.12)a.hp-=1.2*this.o.diff;}
      if(s.grap==a.id){const p=s.crew*(s.kind=='ata'?2:s.kind=='small'?.4:1)*dt*.0125*this.o.diff*(hist?.45:1);a.crew-=p/SPEC[a.kind].def;a.mor-=dt*.12;s.crew-=dt*.0125*a.crew*SPEC[a.kind].def*.42;s.act=a.act=1;if(s.crew<.15){if(this.cap())this.kill(s,a.id);else s.crew=.3;}}
      if(a.crew<.22&&!hist||a.hp<=0&&!hist)this.kill(a,-1);}
    for(const s of S){if(s.st=='sink'){s.tt+=dt;this.flowAt(s.x,s.z,this.f);s.vx=this.f[0]*.8;s.vz=this.f[1]*.8;s.x+=s.vx*dt;s.z+=s.vz*dt;s.oar*=.97;s.v*=.97;if(s.tt>46)s.st='gone';}}
    this.t+=dt;
    if(!this.done){const Jn=S.filter(s=>s.sd==1&&s.st=='ok'),fl=S[0].st=='ok',w=this.alive;
      if(!hist){if(!fl||Jn.length<this.o.joseon*.4)this.done='lose';else if(this.brk>=25)this.done='break';else if(rout&&(w<8||this.t-(this.rt??=this.t)>95))this.done='win';else if(this.t>=DUR)this.done=rout||this.jm<45?'win':'hold';}else if(this.t>=DUR)this.done='win';}
  }
  snap(){return JSON.stringify({s:this.ships,t:this.t,rs:this.rs,jm:this.jm,lost:this.lost,brk:this.brk,log:this.log,rt:this.rt});}
  load(j){const d=JSON.parse(j);this.ships=d.s;this.t=d.t;this.rs=d.rs;this.jm=d.jm;this.lost=d.lost;this.brk=d.brk;this.log=d.log;this.rt=d.rt;this.done=null;this.ev=[];this.tide=tideAt(clock(this.t),this.o.tide)*1.18;this.vs=Math.min(3,Math.abs(this.tide)*.62)*Math.sign(this.tide||1);}
}
