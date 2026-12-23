import * as THREE from 'three';
import {G} from './terrain.js';
// Place names are drawn on one flat canvas above the 3D view: crisp letters, few draw calls, no overlaps.
const FS={water:['italic 400','"Gowun Batang","Noto Serif KR",serif'],serif:['700','"Gowun Batang","Noto Serif KR",serif'],sans:['600','"IBM Plex Sans KR","Noto Sans KR",sans-serif']};
export class Labels{
  constructor(cv,ground){this.cv=cv;this.g=cv.getContext('2d');this.ground=ground;this.sets=new Map();this.cache=new Map();this.scale=1;this.on=true;this.v=new THREE.Vector3();this.shown=[];this.boxes=[]}
  set(k,list){if(list&&list.length)this.sets.set(k,list.map(o=>({a:0,...o})));else this.sets.delete(k);this.dirty=true;if(list&&list.length)this.fonts(list)}
  fonts(list){ // web fonts arrive in pieces, one per group of letters
    const t={};for(const o of list)t[o.f||'sans']=(t[o.f||'sans']||'')+o.t+(o.sub||'');const k=JSON.stringify(t);this.seen=this.seen||new Set;if(this.seen.has(k)||!document.fonts)return;this.seen.add(k);
    Promise.all(Object.keys(t).map(f=>document.fonts.load(`${FS[f][0]} 20px ${FS[f][1].split(',')[0]}`,[...new Set(t[f]+'0123456789,.m℃')].join('')).catch(()=>{}))).then(()=>{this.cache.clear();this.onfont&&this.onfont()})}
  clear(){this.sets.clear();this.dirty=true}
  sprite(o){const th=this.theme||'paper',dk=th!=='paper';if(!o.badge)o={...o,c:o.f==='water'?(dk?'#d3ebf6':'#1f5f86'):dk?(o.cd||'#fffdf4'):(o.c||'#23282b'),halo:dk?(th==='night'?'rgba(6,10,20,.88)':'rgba(14,26,28,.78)'):o.halo,sc:dk?'#ffe9b0':o.sc};const s=(o.size||16)*this.scale,k=[o.t,o.sub||'',o.f,s,o.c,o.halo,o.mark,o.mc,o.badge,this.pr].join('|');let c=this.cache.get(k);if(c)return c;
    const pr=this.pr,g0=this.g,[w,fam]=FS[o.f||'sans'];const font=`${w} ${s}px ${fam}`,sf=`500 ${s*.8}px ${FS.sans[1]}`;g0.font=font;const sp=o.space?o.space*s:0;let tw=[...o.t].reduce((a,ch)=>a+g0.measureText(ch).width+sp,0)-sp;if(!sp)tw=g0.measureText(o.t).width;let sw=0;if(o.sub){g0.font=sf;sw=g0.measureText(o.sub).width}
    const m=o.mark?8:0,pad=5,W=Math.max(tw,sw)+pad*2+(o.badge?s*.7:0),H=s*1.32+(o.sub?s*1.02:0)+pad*2;c=document.createElement('canvas');c.width=Math.ceil(W*pr);c.height=Math.ceil(H*pr);const g=c.getContext('2d');g.scale(pr,pr);g.textBaseline='middle';g.lineJoin='round';
    if(o.badge){g.fillStyle=o.badge;g.beginPath();g.roundRect(1,1,W-2,H-2,4);g.fill();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1;g.stroke()}
    const draw=(t,x,y,f,c1,sp)=>{g.font=f;const one=(q,xx)=>{if(!o.badge&&o.halo!=='none'){g.strokeStyle=o.halo||'rgba(255,253,245,.92)';g.lineWidth=s*.24;g.strokeText(q,xx,y)}};const go=fn=>{if(sp){let xx=x;for(const ch of t){fn(ch,xx);xx+=g.measureText(ch).width+sp}}else fn(t,x)};go(one);g.fillStyle=c1;go((q,xx)=>g.fillText(q,xx,y))};
    draw(o.t,(W-tw)/2,pad+s*.68,font,o.c||'#23282b',sp);if(o.sub)draw(o.sub,(W-sw)/2,pad+s*1.78,sf,o.sc||o.c||'#23282b',0);
    c.w=W;c.h=H;if(this.cache.size>900)this.cache.clear();this.cache.set(k,c);return c}
  draw(cam,W,H,pr,dist,dt){const g=this.g;if(this.cv.width!==Math.round(W*pr)||this.cv.height!==Math.round(H*pr)){this.cv.width=Math.round(W*pr);this.cv.height=Math.round(H*pr)}if(this.pr!==pr){this.pr=pr;this.cache.clear()}
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,this.cv.width,this.cv.height);this.shown=[];if(!this.on)return false;g.setTransform(pr,0,0,pr,0,0);
    const v=this.v,ex=G.uEx.value*.001,sea=G.uSea.value,L=[];
    for(const set of this.sets.values())for(const o of set){const x=o.x/100,z=-o.y/100;if((dist>(o.max||1e9)||dist<(o.min||0))&&o.a<=0){o.vis=false;continue}
      if(o.gy===undefined||o.gf!==this.epoch){o.gy=Math.max(this.ground(x,z),sea);o.gf=this.epoch}v.set(x,o.gy*ex+(o.lift||0),z);const dd=v.distanceTo(cam.position);v.applyMatrix4(cam.matrixWorldInverse);if(v.z>-.01){o.a=0;continue}v.applyMatrix4(cam.projectionMatrix);if(Math.abs(v.x)>1.12||Math.abs(v.y)>1.12){o.a=0;continue}
      o.sx=(v.x*.5+.5)*W;o.sy=(.5-v.y*.5)*H;o.dd=dd;o.want=!(dist>(o.max||1e9)||dist<(o.min||0))&&dd<Math.max(dist*3.2,60)*(o.far||1);L.push(o)}
    L.sort((a,b)=>(a.r??5)-(b.r??5)||(b.w||0)-(a.w||0)||a.dd-b.dd);const B=[];let moving=false;
    for(const o of L){const c=this.sprite(o);const m=o.mark?(o.ms||4.5)*Math.min(1.35,this.scale):0;const x=o.sx-c.w/2,y=o.mark?o.sy-m-c.h+2:o.sy-c.h/2;let ok=o.want;if(ok&&!o.force){for(const b of B)if(x<b[2]&&x+c.w>b[0]&&y<b[3]&&y+c.h>b[1]){ok=false;break}}if(ok)B.push([x+3,y+3,x+c.w-3,o.mark?o.sy+m:y+c.h-3]);
      const t=ok?1:0;if(o.a!==t){o.a+=Math.sign(t-o.a)*Math.min(Math.abs(t-o.a),dt*5);moving=true}if(o.a<=0)continue;
      g.globalAlpha=o.a*(o.op||1)*Math.min(1,Math.max(.35,1.5-o.dd/Math.max(dist*3.2,60)));if(o.mark){g.lineWidth=2;g.strokeStyle='rgba(255,253,245,.95)';g.fillStyle=o.mc||'#23282b';g.beginPath();const X=o.sx,Y=o.sy;
        if(o.mark==='peak'){g.moveTo(X,Y-m*1.25);g.lineTo(X+m*1.15,Y+m*.8);g.lineTo(X-m*1.15,Y+m*.8);g.closePath()}else if(o.mark==='sq')g.rect(X-m,Y-m,m*2,m*2);else if(o.mark==='x'){g.lineWidth=5;g.moveTo(X-m,Y-m);g.lineTo(X+m,Y+m);g.moveTo(X+m,Y-m);g.lineTo(X-m,Y+m);g.stroke();g.lineWidth=2.6;g.strokeStyle=o.mc}else if(o.mark==='star'){for(let i=0;i<10;i++){const r=i&1?m*.62:m*1.45,a=-Math.PI/2+i*Math.PI/5;g.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r)}g.closePath()}else g.arc(X,Y,m,0,7);g.stroke();if(o.mark!=='x')g.fill()}
      g.drawImage(c,x,y,c.w,c.h);if(o.a>.5)this.shown.push([x,y,x+c.w,(o.mark?o.sy+m+4:y+c.h),o])}
    g.globalAlpha=1;return moving}
  at(px,py){for(let i=this.shown.length-1;i>=0;i--){const b=this.shown[i];if(b[4].click!==undefined&&px>=b[0]-3&&px<=b[2]+3&&py>=b[1]-3&&py<=b[3]+3)return b[4]}return null}
}
