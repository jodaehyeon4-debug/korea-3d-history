// 실제 그래픽 카드 한도(셰이더 하나에 텍스처 16장) 검사: node tools/lim.mjs 화질
import fs from 'fs';import {open,srv} from './shot.mjs';const q=process.argv[2],{b,g}=await open('src/blank.html',640,360);
const init=fs.readFileSync('/mnt/project-files/tools/webgl_limit16.py','utf8').split('"""')[1].replace('window.__mx=','(window.__all=window.__all||[]).push(c);window.__mx=');await g.evaluateOnNewDocument(init);await g.evaluateOnNewDocument('window.__shot=1');
await g.goto(`http://localhost:${srv.address().port}/dist/index.html?still&q=${q}`);await g.waitForFunction('window.__ready',{timeout:60000});
const r=await g.evaluate(()=>{const A=window.__app;A.frame(.1);A.start('hist');A.seek(255);document.querySelector('#flow').click();for(let i=0;i<4;i++)A.frame(.1);A.seek(400);A.frame(.1);A.frame(.1);A.seek(256);A.frame(.1);const gl=A.v.R.getContext();return {최대:window.__mx,셰이더별:window.__all.join(' '),오류:gl.getError(),프로그램수:A.v.R.info.programs.length};});
await g.screenshot({path:`/tmp/lim${q}.jpg`,type:'jpeg'});console.log(q,JSON.stringify(r));await b.close();process.exit();
