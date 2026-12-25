import A,{$,el,nf} from './app.js';
import {GU} from './globe.js';
const all=(b,q,f)=>b.querySelectorAll(q).forEach(f);
const D=Math.PI/180;
const km=(a,b)=>{const s=Math.sin((b[1]-a[1])*D/2)**2+Math.cos(a[1]*D)*Math.cos(b[1]*D)*Math.sin((b[0]-a[0])*D/2)**2;return 2*6371*Math.asin(Math.sqrt(s))};
const SEOUL=[126.98,37.57];
const WL=[['아시아',92,46,0],['유럽',22,50,0],['아프리카',20,8,0],['북아메리카',-102,46,0],['남아메리카',-60,-12,0],['오세아니아',134,-25,0],['남극',60,-83,0]],WO=[['태평양',165,20],['인도양',78,-20],['대서양',-35,22],['북극해',150,81]],WN=[['중국',106,33],['몽골',103,47],['러시아',110,61],['일본',139.6,37.2],['인도',79,22]];
const CT=[['베이징','중국',116.4,39.9],['도쿄','일본',139.69,35.69],['하노이','베트남',105.85,21.03],['뉴델리','인도',77.21,28.61],['시드니','오스트레일리아',151.21,-33.87],['모스크바','러시아',37.62,55.76],['파리','프랑스',2.35,48.86],['카이로','이집트',31.24,30.04],['뉴욕','미국',-74.0,40.71],['상파울루','브라질',-46.63,-23.55]];
export const world={n:'세계 속 위치',go:async(b,A,ok)=>{A.setStyle('sat');A.season(true,7);A.S.lift=2;const S=A.S;
  b.innerHTML=`<p>우리나라는 지구에서 가장 큰 대륙인 <b>아시아</b>의 동쪽에 있다. 동쪽에는 가장 넓은 바다인 <b>태평양</b>이 있다.</p><button class="act" id="dn">우리나라까지 내려가 보기</button><h2>위도와 경도</h2><p>우리 국토는 <b>북위 33도에서 43도</b>, <b>동경 124도에서 132도</b> 사이에 있다. 지구에서의 위치를 이렇게 숫자로 나타낸다.</p><button class="act alt" id="gr" aria-pressed="true">위선과 경선 감추기</button><h2>다른 도시까지의 거리</h2><p>도시를 누르면 서울에서 그곳까지 가장 짧은 길을 그린다.</p><ul class="rows" id="ct"></ul><p class="note">지구본은 끌어서 돌릴 수 있다. 빨간 선은 적도와 본초 자오선이다. 거리는 지구를 공 모양으로 보고 셈한 어림이다. 구름은 어느 날의 모습이다.</p>`;
  A.view({x:0,z:0,d:innerWidth<761?17500:11800,p:86},2600);A.to('gra',GU.uGrat,1,3);
  S.lab.set('w',[...WL.map(([t,x,y])=>({t,n:t,g:[x,y],f:'serif',size:24,space:.2,r:0,min:3800})),...WO.map(([t,x,y])=>({t,n:t,g:[x,y],f:'water',size:22,space:.4,r:1,min:3800})),...WN.map(([t,x,y])=>({t,n:t,g:[x,y],f:'sans',size:16,r:3,min:3800})),{t:'대한민국',n:'대한민국',g:[127.8,36.6],f:'serif',size:22,r:-1,min:3000,badge:'#c8342a',c:'#fff'}]);
  for(const[n,c,lo,la]of CT){const d=Math.round(km(SEOUL,[lo,la])/10)*10,l=el(`<li><button aria-pressed="false"><i class="rd" style="--k:#ffd23f;box-shadow:0 0 0 2px #8a6a10"></i><b>${n}<br><small style="font-weight:400;font-size:15px">${c}</small></b><span>약 ${nf(d)}km</span></button></li>`);l.firstChild.onclick=()=>{all(b,'#ct button',q=>q.setAttribute('aria-pressed',q===l.firstChild));if(A.phoneClose)A.phoneClose();S.lab.arcs=[{a:SEOUL,b:[lo,la]}];S.lab.set('c',[{t:n,n,g:[lo,la],size:19,r:-1,sub:'약 '+nf(d)+'km',badge:'#fff4c8',c:'#262b2d',mark:'dot',mc:'#ffd23f',ms:6}]);
      const e=p=>[Math.cos(p[1]*D)*Math.cos(p[0]*D),Math.cos(p[1]*D)*Math.sin(p[0]*D),Math.sin(p[1]*D)],P=e(SEOUL),Q=e([lo,la]),m=P.map((v,i)=>v+Q[i]),L=Math.hypot(...m);A.view({x:0,z:0,d:(d>7000?14500:d>3000?11000:8200)*(innerWidth<761?1.3:1),p:86},1500);S.globe.face(Math.asin(m[2]/L)/D*.9,Math.atan2(m[1],m[0])/D);S.wake()};$('#ct',b).append(l)}
  $('#gr',b).onclick=e=>{const o=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',o);e.currentTarget.textContent=o?'위선과 경선 감추기':'위선과 경선 보기';A.to('gra',GU.uGrat,o?1:0,4)};
  $('#dn',b).onclick=()=>{A.slow=4600;A.open('land',1)};await A.base()}};

const AGE=['모두','선사 시대','삼국과 신라','고려','조선','오늘날'];
export const HER=[
 ['goindol','강화 고인돌',126.4371,37.7736,1,'청동기 시대','돌을 세우고 그 위에 큰 덮개돌을 얹은 무덤이다. 고창, 화순의 고인돌과 함께 유네스코 세계 유산이다.',5],
 ['stele','광개토대왕릉비',126.2141,41.1447,2,'고구려, 414년','장수왕이 아버지 광개토대왕의 업적을 새겨 세운 비석이다. 높이가 6m를 넘는다. 지금은 중국 지안에 있다.',6],
 ['muryeong','무령왕릉',127.1125,36.4609,2,'백제','1971년에 옆 무덤의 물길 공사를 하다가 발견했다. 벽돌로 쌓은 무덤 안에서 금으로 만든 관 꾸미개 같은 유물이 많이 나왔다.',5],
 ['mireuk','익산 미륵사지 석탑',127.03,36.0124,2,'백제, 639년','지금 남아 있는 우리나라 석탑 가운데 가장 크고 오래되었다. 나무로 만든 탑의 모양을 돌로 옮겼다.',6],
 ['cheomseong','경주 첨성대',129.219,35.8347,2,'신라, 선덕여왕 때','하늘의 별을 살피던 곳으로 알려져 있다. 높이는 약 9m다.',9],
 ['dabo','불국사 다보탑',129.334,35.796,2,'통일 신라','돌을 나무처럼 깎고 짜 맞추어 만든 화려한 탑이다. 10원짜리 동전에 그려져 있다.',4],
 ['seokga','불국사 삼층 석탑',129.330,35.784,2,'통일 신라','석가탑이라고도 한다. 탑 안에서 나무판으로 찍은 오래된 불경인 무구정광대다라니경이 나왔다.',3],
 ['woljeong','월정사 팔각 구층 석탑',128.5929,37.7319,3,'고려','오대산 월정사에 있는 여덟 모 탑이다. 고려 시대에는 이렇게 여러 층으로 높이 솟은 탑을 많이 세웠다.',5],
 ['muryangsu','부석사 무량수전',128.687,36.9989,3,'고려','고려 시대에 지은 나무 건물이다. 가운데가 볼록한 배흘림기둥이 지붕을 받친다.',6],
 ['janggyeong','해인사 장경판전',128.0983,35.8016,4,'조선 전기','고려 때 만든 팔만대장경판을 보관하는 건물이다. 바람이 잘 통하도록 창의 크기를 위아래로 다르게 냈다. 유네스코 세계 유산이다.',6],
 ['geunjeong','경복궁 근정전',126.977,37.5786,4,'조선, 1395년','나라의 큰 행사를 열던 경복궁의 으뜸 건물이다. 임진왜란 때 불탔고, 지금 건물은 1867년에 다시 지은 것이다.',10],
 ['sungnye','숭례문',126.9753,37.56,4,'조선, 1398년','한양 도성의 남쪽 큰문이라 남대문이라고도 한다. 2008년에 불에 탔지만 2013년에 되살렸다.',4],
 ['hwaseong','수원 화성 장안문',127.0145,37.2888,4,'조선, 1796년','정조가 쌓은 성의 북쪽 문이다. 정약용이 만든 거중기로 무거운 돌을 들어 올렸다. 유네스코 세계 유산이다.',7],
 ['gwanghan','남원 광한루',127.3794,35.403,4,'조선','춘향전의 배경이 된 누각이다. 정유재란 때 불탄 것을 1626년에 다시 지었다. 앞 연못에는 오작교가 놓여 있다.',9],
 ['hahoe','안동 하회마을',128.5183,36.5389,4,'조선','낙동강이 마을을 크게 감싸고 흐른다. 기와집과 초가집이 옛 모습대로 남아 있고 사람들이 지금도 산다. 유네스코 세계 유산이다.',8],
 ['turtle','거북선과 한산도',128.47,34.79,4,'조선, 1592년','이순신이 이끈 수군이 한산도 앞바다에서 일본 수군을 크게 이겼다. 거북선의 정확한 모습은 전하지 않아서 이 모형은 추정이다.',8],
 ['harubang','제주 돌하르방',126.5215,33.5135,4,'조선','제주의 성문 앞에 세웠던 돌 조각이다. 구멍이 많은 현무암으로 만들었다.',8],
 ['gyeore','독립기념관 겨레의 탑',127.2231,36.7836,5,'1987년','독립운동의 역사를 알리는 독립기념관 앞에 서 있다. 하늘로 날아오르는 새의 날개와 기도하는 손을 나타낸다.',4],
 ['tower','남산서울타워',126.9883,37.5512,5,'오늘날','서울 남산 꼭대기에 서 있는 탑이다. 탑의 높이는 약 237m이고, 방송 전파를 보내면서 전망대로도 쓴다.',3],
 ['nuri','나로우주센터와 누리호',127.5351,34.4319,5,'2022년 발사 성공','전남 고흥의 우주센터다. 우리 기술로 만든 로켓 누리호가 이곳에서 위성을 싣고 우주로 날아올랐다.',8]
].map(([m,n,lo,la,g,y,d,w])=>({m,n,lo,la,g,age:y,d,w,ry:-.45}));
export function showcase(o,A){const S=A.S;S.props.sel=S.props.list.find(q=>q.n===o.n)||null;A.view({x:o.x/100,z:-o.y/100,d:13,h:-18,p:24},2300);A.pop(null);const sq=A.seq,me=A.tourK=(A.tourK||0)+1;A.play=dt=>{const c=S.cam;if(me!==A.tourK||sq!==A.seq)return false;if(c.fly)return true;if(c.ptr.size||c.key.size||c.c.d>40){A.play=null;return false}c.t.h+=dt*7;c.c.h=c.t.h;return true}}
export const heritage={id:'heritage',n:'문화 유산',title:'3D 문화유산',color:'#a5472f',subs:[{n:'문화유산',go:async(b,A,ok)=>{A.setStyle('sat');A.season(true,7);A.view({x:15,z:205,d:900,p:54});let g=0,cur=null;for(const h of HER)Object.assign(h,A.tools.xy(h.lo,h.la));
  b.innerHTML=`<p>우리 조상이 남긴 문화유산을 제자리에 세웠다. 모형이나 이름을 누르면 가까이 날아간다.</p><div id="card"></div><button class="act" id="tour">시대 순서대로 둘러보기</button><div class="chips" id="ag">${AGE.map((a,i)=>`<button data-k="${i}" aria-pressed="${!i}">${a}</button>`).join('')}</div><ul class="rows" id="hl"></ul><p class="note">모형은 생김새를 알아보기 쉽게 단순하게 만들었다. 지도 위에서 잘 보이도록 실제보다 아주 크게 세웠다. 연도와 설명은 국가유산청 자료와 초등 사회 교과서에 나오는 내용에 맞추었다.</p>`;
  const L=()=>HER.filter(h=>!g||h.g===g);const card=o=>{$('#card',b).innerHTML=o?`<h2 style="margin-top:0;font-size:24px">${o.n}</h2><p style="color:var(--c);font-weight:600;margin-bottom:4px">${o.age}</p><p>${o.d}</p><button class="act alt" id="bk">전국 지도로 돌아가기</button>`:'';if(o){$('#pageIn').scrollTop=0;$('#bk',b).onclick=()=>{stop();pick(null)}}all(b,'#hl button',q=>q.setAttribute('aria-pressed',!!o&&q.dataset.n===o.n))};
  const pick=o=>{cur=o;card(o);if(o)showcase(o,A);else{A.S.props.sel=null;A.play=null;A.view({x:15,z:205,d:900,p:54})}};let tm=0;const stop=()=>{clearTimeout(tm);tm=0;$('#tour',b)&&($('#tour',b).textContent='시대 순서대로 둘러보기')};
  const draw=()=>{A.S.props.set('h',L());$('#hl',b).innerHTML='';for(const h of L()){const l=el(`<li><button data-n="${h.n}" aria-pressed="false"><b>${h.n}</b><span>${h.age.split(',')[0]}</span></button></li>`);l.firstChild.onclick=()=>{stop();pick(h)};$('#hl',b).append(l)}all(b,'#ag button',q=>q.setAttribute('aria-pressed',+q.dataset.k===g))};draw();A.S.props.onpick=o=>{stop();pick(HER.find(h=>h.n===o.n))};
  all(b,'#ag button',q=>q.onclick=()=>{stop();g=+q.dataset.k;draw();pick(null)});$('#tour',b).onclick=()=>{if(tm){stop();return}const q=L();let i=0;$('#tour',b).textContent='둘러보기 멈추기';const nx=()=>{if(!ok())return;if(i>=q.length){stop();pick(null);return}pick(q[i++]);tm=setTimeout(nx,11000)};nx()};
  const[a,p]=await Promise.all([A.base(),A.need('place')]);if(!ok())return;A.showLines({nation:.6,sido:.35});A.S.lab.set('s',p.sea.filter(s=>s.r===1).map(s=>({t:s.n,x:s.x,y:s.y,f:'water',size:26,space:.5,r:1,min:160})))}}]};
export const IND={철강:'steel',자동차:'car',조선:'ship',석유화학:'oil',반도체:'chip',전자:'elec',기계:'gear',연구:'lab',항공:'air'};
export const ERA={gojoseon:['goindol'],baekje4:['stele','muryeong'],goguryeo5:['stele'],silla6:['cheomseong','mireuk'],nambuk:['dabo'],goryeo:['woljeong','muryangsu'],joseon:['geunjeong','hwaseong','janggyeong'],imjin:['turtle'],war:[]};
// trains, planes and ships
const chain=(ls,s)=>{const P=ls.map(l=>{const o=[];for(let i=0;i<l.length;i+=2)o.push([l[i]/100,-l[i+1]/100]);return o}).filter(l=>l.length>5);let cur=[s],out=[];while(P.length){const e=cur[cur.length-1];let bi=0,bd=1e9,rv=false;P.forEach((l,i)=>{const a=Math.hypot(l[0][0]-e[0],l[0][1]-e[1]),z=Math.hypot(l[l.length-1][0]-e[0],l[l.length-1][1]-e[1]);if(a<bd){bd=a;bi=i;rv=false}if(z<bd){bd=z;bi=i;rv=true}});if(out.length&&bd>25)break;const l=P.splice(bi,1)[0];if(rv)l.reverse();out.push(...l);cur=l}return out};
export function traffic(A,r,on){const X=(lo,la)=>{const q=A.tools.xy(lo,la);return[q.x/100,-q.y/100]},M=[];const h=n=>r.rail.find(q=>q.n===n);
  if(on.hs){const a=h('경부고속선'),c=h('호남고속선');M.push({m:'train',path:chain(a.l,X(126.9,37.45)),n:4,r:25,v:1.5});M.push({m:'train',path:chain(c.l,X(127.3,36.6)),n:2,r:25,v:1.5})}
  if(on.air){const F=[[[126.79,37.56],[126.49,33.51],3],[[128.94,35.18],[126.49,33.51],1],[[126.44,37.46],[133.5,35.4],1],[[126.44,37.46],[121.5,38.6],1],[[126.79,37.56],[128.94,35.18],1],[[127.5,36.72],[126.49,33.51],1],[[126.44,37.46],[130.5,42.2],1]];for(const[a,b,n]of F)M.push({m:'plane',path:[X(...a),X(...b)],n,r:21,v:2.2,alt:.07})}
  if(on.port){const B=[[[129.08,35.05],[128.6,34.5],[127.2,33.9],[126.55,33.56]],[[126.36,34.74],[126.2,34.45],[126.45,33.56]],[[129.1,35.05],[129.9,34.6],[131.2,35.9],[133.6,36.9]],[[126.5,37.35],[125.6,37.1],[123.6,37.6],[121.8,37.9]],[[129.0,37.76],[130.8,37.53]],[[127.72,34.7],[127.9,34.2],[127.2,33.0],[125.2,32.2]]];for(const p of B)M.push({m:'boat',path:p.map(q=>X(...q)),n:1,r:22,v:.55})}
  A.S.props.move('t',M);A.S.live=M.length>0}
