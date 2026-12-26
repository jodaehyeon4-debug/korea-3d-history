// 소리: 모두 코드로 만든 소리(녹음 파일 없음)
export class Snd{
  constructor(){this.on=false;this.vol=.8;this.last={};}
  start(){if(this.c){this.c.resume();this.on=true;return;}const c=this.c=new (window.AudioContext||window.webkitAudioContext)();this.m=c.createGain();this.m.gain.value=this.vol;const cp=c.createDynamicsCompressor();cp.threshold.value=-20;cp.ratio.value=6;cp.attack.value=.004;cp.release.value=.22;/* 교실 스피커용: 너무 낮은 소리는 덜고 끝에서 부드럽게 눌러 찢어지지 않게 */const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=48;const sc=c.createWaveShaper(),cv=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1;cv[i]=Math.tanh(x*1.5)*.93/Math.tanh(1.5);}sc.curve=cv;this.m.connect(hp).connect(cp).connect(sc).connect(c.destination);
    const n=c.sampleRate*3,b=this.nb=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const ir=c.createBuffer(2,c.sampleRate*2.4,c.sampleRate);for(let k=0;k<2;k++){const a=ir.getChannelData(k);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,3.2);}this.rv=c.createConvolver();this.rv.buffer=ir;const rg=c.createGain();rg.gain.value=.38;this.rv.connect(rg).connect(this.m);
    const loop=(f,q,g,type='bandpass')=>{const s=c.createBufferSource();s.buffer=b;s.loop=true;s.playbackRate.value=.7+Math.random()*.4;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const a=c.createGain();a.gain.value=g;s.connect(fl).connect(a).connect(this.m);s.start(0,Math.random()*2);return {fl,a};};
    this.sea=loop(420,.4,.05);this.roar=loop(160,.5,.0);this.hiss=loop(2600,.5,.008);this.wind=loop(300,2,.012);
    const dr=[73.4,110,146.8].map((f,i)=>{const o=c.createOscillator();o.type=i?'sine':'triangle';o.frequency.value=f;const g=c.createGain();g.gain.value=0;o.connect(g).connect(this.rv);g.connect(this.m);o.start();return g;});this.dr=dr;this.beat=c.currentTime+.5;this.bn=0;this.on=true;}
  set(v){this.vol=v;if(this.m)this.m.gain.setTargetAtTime(v,this.c.currentTime,.05);}
  g(a,d,v,t){const g=this.c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+a+d);return g;}
  noise(t,f0,f1,d,v,pan=0,type='lowpass',wet=.6){const c=this.c,s=c.createBufferSource();s.buffer=this.nb;const f=c.createBiquadFilter();f.type=type;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);const g=this.g(.004,d,v,t),p=c.createStereoPanner();p.pan.value=pan;s.connect(f).connect(g).connect(p).connect(this.m);if(wet){const w=c.createGain();w.gain.value=wet;p.connect(w).connect(this.rv);}s.start(t,Math.random()*2,d+.1);}
  tone(t,f0,f1,d,v,type='sine',a=.004,wet=.4){const c=this.c,o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d*.6);const g=this.g(a,d,v,t);o.connect(g).connect(this.m);if(wet){const w=c.createGain();w.gain.value=wet;g.connect(w).connect(this.rv);}o.start(t);o.stop(t+d+a+.05);}
  ok(k,gap){const t=this.c.currentTime;if(t-(this.last[k]||-9)<gap)return false;this.last[k]=t;return true;}
  /** 거리에 따라 늦고 작고 먹먹하게 */
  ev(k,d,pan){if(!this.on)return;const t=this.c.currentTime+Math.min(1.2,d/340),n=1/(1+d/95),f=1/(1+d/260);
    if(k=='cannon'&&this.ok(k,.05)){this.noise(t,4200*f+500,240,1.5,1.5*n,pan,'lowpass',1.1);this.noise(t+.01,900,320,.8,.9*n,pan,'bandpass',.8);this.tone(t,128,42,.7,.5*n);if(d<200)this.noise(t,2600,1200,.14,.8*n,pan,'highpass',.3);}
    if(k=='gun'&&this.ok(k,.07))for(let i=0;i<4;i++)this.noise(t+Math.random()*.5,4200*f+500,420,.17,.55*n,pan+(Math.random()-.5)*.3,'lowpass',.7);
    if(k=='arrow'&&d<150&&this.ok(k,.25))this.noise(t,3800,1300,.3,.16*n,pan,'bandpass',.2);
    if(k=='splash'&&this.ok(k,.09))this.noise(t,1600*f+300,320,1.1,.5*n,pan,'lowpass',.3);
    if(k=='crash'&&this.ok(k,.12)){this.noise(t,1300*f+200,140,.5,.8*n,pan,'lowpass',.5);for(let i=0;i<4;i++)this.noise(t+.03+Math.random()*.25,2600,700,.05,.45*n,pan,'bandpass',.3);}
    if(k=='tap'){const q=this.c.currentTime;this.tone(q,1150,760,.05,.16,'triangle',.001,.15);this.noise(q,3200,1500,.03,.14,0,'bandpass',.1);}
    if(k=='drum'){const q=this.c.currentTime;this.tone(q,170,84,.5,.42,'triangle',.002,.6);this.noise(q,1700,300,.12,.5,0,'lowpass',.4);}
    if(k=='sunk'){const q=this.c.currentTime,g=d<1e8?1/(1+d/400):.4;this.tone(q,140,58,.9,.55*g,'triangle',.003,.9);this.noise(q+.08,900,130,1.6,.5*g,0,'lowpass',.9);for(let i=0;i<6;i++)this.noise(q+.1+Math.random()*.7,2300,600,.06,.4*g,0,'bandpass',.4);}
    if(k=='horn')for(const [a,b,c] of[[0,196,1.5],[1.6,233,.8],[2.3,196,2.2]]){this.tone(this.c.currentTime+a,b*.97,b,c,.26,'sawtooth',.12,1);this.tone(this.c.currentTime+a,b*1.5,b*1.503,c,.12,'triangle',.15,1);}
    if(k=='gong'){const q=this.c.currentTime;for(const [a,b] of[[118,.3],[187,.18],[263,.12],[391,.07]])this.tone(q,a*1.01,a,4.5,b,'sine',.01,1);}}
  tick(sp,int,near){if(!this.on)return;const t=this.c.currentTime,s=(p,v,k=.6)=>p.setTargetAtTime(v,t,k);const h=Math.max(.12,1/(1+near/160));s(this.sea.a.gain,.09+.15*h);s(this.roar.a.gain,.34*h*Math.min(1,sp/4.5));s(this.hiss.a.gain,(.02+.07*Math.min(1,sp/4.5))*h);s(this.roar.fl.frequency,120+sp*46);
    s(this.dr[0].gain,.03+.03*int,2);s(this.dr[1].gain,.024*int,2);s(this.dr[2].gain,.018*int,2);
    // 북: 싸움이 거셀수록 촘촘히
    while(this.beat<t+.15){const b=this.beat,k=this.bn++%8;if(int>.12){const p=int>.6?[1,0,.45,.55,.9,0,.6,.35]:[1,0,0,.4,.7,0,0,0];if(p[k]){this.tone(b,150,82,.42,.20*p[k]*int,'triangle',.003,.7);this.noise(b,1500,300,.13,.34*p[k]*int,0,'lowpass',.5);}}this.beat+=int>.6?.26:.4;}if(this.beat<t)this.beat=t+.1;}
}
