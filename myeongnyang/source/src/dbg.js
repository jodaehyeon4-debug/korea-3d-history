import {View} from './view.js';import {U} from './gl.js';import {Sim,clock,tideAt} from './sim.js';
const q=+(new URLSearchParams(location.search).get('q')||2);const A={url:async n=>'assets/'+n,bin:async n=>await (await fetch('assets/'+n)).arrayBuffer()};
const v=new View(document.querySelector('canvas'),q);await v.load(A,()=>{});window.v=v;window.U=U;window.Sim=Sim;window.clock=clock;window.tideAt=tideAt;window.ready=1;
