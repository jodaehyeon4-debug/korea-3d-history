// node tools/app.mjs q WxH out 동작... : title | t:초 | cmd:초 | what | whatrun | brief | see:초 | js:코드
import {open,srv} from './shot.mjs';import p from 'puppeteer-core';
const [q,wh,out,...L]=process.argv.slice(2),[w,h]=wh.split('x').map(Number);const {b,g}=await open('src/blank.html',w,h);await g.evaluateOnNewDocument(()=>{window.__shot=1;});
await g.goto(`http://localhost:${srv.address().port}/dist/index.html?still&q=${q}`);await g.waitForFunction('window.__ready',{timeout:60000});let i=0;
for(const a of L){const [k,...r]=a.split(':'),v=r.join(':');const st=await g.evaluate(async(k,v)=>{const A=window.__app,f=(n,dt)=>{for(let i=0;i<n;i++)A.frame(dt);};
  if(k=='t'){if(A.sim?.o.mode!='hist'||document.querySelector('#hud').hidden)A.start('hist');A.seek(Math.max(0,+v-9));const R=A.v.render;A.v.render=()=>{};for(let i=0;i<89;i++)A.frame(.1);A.v.render=R;A.frame(.1);}
  else if(k=='title')f(1,.1);else if(k=='cmd'||k=='see'){const R=A.v.render;A.v.render=()=>{};const n=+v*4;for(let i=0;i<n;i++)A.frame(.25);A.v.render=R;A.frame(.05);}
  else if(k=='js'){await eval('(async()=>{'+v+'})()');A.frame(.05);}
  const I=A.v.R.info.render;return [I.calls,(I.triangles/1e6).toFixed(2),A.sim.t.toFixed(1),A.sim.lost.join('/'),A.sim.alive];},k,v);
  await g.addStyleTag({content:'#chap{transition:none!important}'});await g.evaluate(k=>{if(!k)document.querySelector('#chap').className='';},process.env.CHAP||'');await g.screenshot({path:`/tmp/${out}${String(i).padStart(2,"0")}.jpg`,type:'jpeg',quality:84});console.log(out+i,a.slice(0,40),st.join(' '));i++;}
await b.close();process.exit();
