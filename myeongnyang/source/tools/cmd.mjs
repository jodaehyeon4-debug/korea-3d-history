// 지휘 모드 균형: 가만히 있기 / 초요기만 / 초요기+한 줄+북+물살 바뀌면 전진
import fs from 'fs';import zlib from 'zlib';import {Sim} from '../src/sim.js';import {Land} from '../src/land.js';const land=new Land(new Uint8Array(zlib.gunzipSync(fs.readFileSync('assets/land.bin'))));const df=+process.argv[2];
for(const pol of['idle','call','good'])  {const r=[];for(let sd=1;sd<=5;sd++){const s=new Sim(land,{mode:'cmd',seed:sd*17,diff:df});let c=0,l=0,a=0,d=0;while(!s.done&&s.t<900){s.step();s.ev.length=0;if(pol!='idle'&&s.t>c&&s.t>40){s.call(3);c=s.t+22;}
 const ids=s.ships.filter(x=>x.sd==1&&x.st=='ok'&&(x.join||x.kind=='flag')).map(x=>x.id);if(pol=='good'){if(!l&&s.t>140){l=1;s.order(ids,{line:40});}if(s.t>d&&s.t>120){s.drum=s.t+18;d=s.t+60;}if(s.tide<-1&&s.t>a){a=s.t+40;s.order(ids,{d:110});}}}
 r.push(`${s.done}@${s.t|0} ${s.lost.join('/')} b${s.brk}`);}console.log(df,pol,r.join(' | '));}
