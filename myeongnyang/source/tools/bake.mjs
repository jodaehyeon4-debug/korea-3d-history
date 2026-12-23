// 재현의 장면 시작점을 미리 계산해 저장(장면 건너뛰기용)
import fs from 'fs';import zlib from 'zlib';import {Sim} from '../src/sim.js';import {Land} from '../src/land.js';import {CH} from '../src/text.js';
const land=new Land(new Uint8Array(zlib.gunzipSync(fs.readFileSync(new URL('../assets/land.bin',import.meta.url)))));const s=new Sim(land,{mode:'hist',seed:3});const T=[...CH.map(c=>c.t),64,480].sort((a,b)=>a-b),o=[];for(const t of T){while(s.t<t-.01){s.step();s.ev.length=0;}o.push(JSON.parse(s.snap()));}
const j=JSON.stringify(o,(k,v)=>typeof v=='number'&&!Number.isInteger(v)?+v.toFixed(5):v);const g=zlib.gzipSync(j,{level:9});fs.writeFileSync(new URL('../assets/hist.bin',import.meta.url),g);console.log(T,g.length);while(!s.done)s.step();console.log(s.lost,s.done);
