import * as THREE from 'three';
// Map camera: a point on the ground, a distance, a heading and a tilt.
export class MapCam{
  constructor(el,ground){this.el=el;this.ground=ground;this.cam=new THREE.PerspectiveCamera(36,1,1,5000);this.t={x:20,z:-60,d:1500,h:0,p:62};this.c={...this.t};this.fly=null;this.ptr=new Map();this.v={x:0,z:0};this.moved=0;this.key=new Set();this.enabled=true;this.bind()}
  lim(t){t.x=Math.max(-620,Math.min(640,t.x));t.z=Math.max(-700,Math.min(600,t.z));t.d=Math.max(2.2,Math.min(2300,t.d));const lo=t.d>900?34:t.d>300?20:9;t.p=Math.max(lo,Math.min(89.5,t.p))}
  apply(){const c=this.c,h=c.h*Math.PI/180,p=c.p*Math.PI/180,g=this.ground(c.x,c.z);this.gy=this.gy===undefined?g:this.gy+(g-this.gy)*.25;const cam=this.cam,cp=Math.cos(p);
    cam.position.set(c.x-Math.sin(h)*cp*c.d,this.gy+Math.sin(p)*c.d,c.z+Math.cos(h)*cp*c.d);const under=this.ground(cam.position.x,cam.position.z)+Math.max(.12,c.d*.03);if(cam.position.y<under)cam.position.y=under;
    cam.up.set(Math.sin(h),0.0001,-Math.cos(h));if(c.p<88)cam.up.set(0,1,0);cam.lookAt(c.x,this.gy,c.z);cam.near=Math.max(.04,c.d*.02);cam.far=c.d*4+2600;cam.updateProjectionMatrix();cam.updateMatrixWorld();this.settle=Math.abs(g-this.gy)>.002*c.d*.1}
  ray(px,py){const r=this.el.getBoundingClientRect(),v=new THREE.Vector3((px-r.left)/r.width*2-1,1-(py-r.top)/r.height*2,.5).unproject(this.cam).sub(this.cam.position).normalize();return v}
  hit(px,py){const v=this.ray(px,py),o=this.cam.position;if(v.y>-.004)return null;let t=0;const max=(o.y+.2)/-v.y;let a=0;const n=160;
    const top=Math.min(max,Math.max(0,(o.y-9*(this.exk||1))/-v.y));for(let i=0;i<=n;i++){t=top+(max-top)*i/n;const y=o.y+v.y*t,g=this.ground(o.x+v.x*t,o.z+v.z*t);if(y<=g){let lo=a,hi=t;for(let k=0;k<14;k++){const m=(lo+hi)/2;o.y+v.y*m<=this.ground(o.x+v.x*m,o.z+v.z*m)?hi=m:lo=m}t=hi;break}a=t}
    return{x:o.x+v.x*t,z:o.z+v.z*t}}
  plane(px,py){const v=this.ray(px,py),o=this.cam.position,k=Math.min(-.03,v.y),t=(o.y-this.gy)/-k;return{x:o.x+v.x*t,z:o.z+v.z*t}}
  bind(){const el=this.el;const dn=e=>{if(!this.enabled)return;el.setPointerCapture(e.pointerId);this.ptr.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button});if(this.ptr.size===1){this.moved=0;this.t0=performance.now()}this.stop();this.g0=null;this.v={x:0,z:0}};
    const mv=e=>{const p=this.ptr.get(e.pointerId);if(!p){this.onhover&&this.onhover(e);return}const dx=e.clientX-p.x,dy=e.clientY-p.y;this.moved+=Math.abs(dx)+Math.abs(dy);const ps=[...this.ptr.values()];
      if(ps.length===1){if(p.b===2||p.b===1||e.ctrlKey||e.shiftKey){this.t.h+=dx*.28;this.t.p+=dy*.22;this.lim(this.t);this.c.h=this.t.h;this.c.p=this.t.p}
        else if(this.moved>4){const a=this.plane(p.x,p.y),b=this.plane(e.clientX,e.clientY);let mx=a.x-b.x,mz=a.z-b.z;const L=Math.hypot(mx,mz),cap=this.c.d*.35;if(L>cap){mx*=cap/L;mz*=cap/L}this.t.x+=mx;this.t.z+=mz;this.lim(this.t);this.c.x=this.t.x;this.c.z=this.t.z;const now=performance.now(),dt=Math.max(8,now-(this.tm||now));this.tm=now;this.v={x:mx/dt*.6+this.v.x*.4,z:mz/dt*.6+this.v.z*.4}}
        p.x=e.clientX;p.y=e.clientY}
      else if(ps.length===2){const o=ps[0]===p?ps[1]:ps[0];const b=[p.x-o.x,p.y-o.y],a=[e.clientX-o.x,e.clientY-o.y],la=Math.hypot(...a),lb=Math.hypot(...b);if(lb>10){const m={x:(e.clientX+o.x)/2,y:(e.clientY+o.y)/2};this.zoomAt(m.x,m.y,lb/la,true);let r=(Math.atan2(a[1],a[0])-Math.atan2(b[1],b[0]))*180/Math.PI;if(r>180)r-=360;if(r<-180)r+=360;this.t.h-=r;this.t.p+=dy*.09;this.lim(this.t);Object.assign(this.c,this.t)}p.x=e.clientX;p.y=e.clientY}
      this.dirty=true};
    const up=e=>{const p=this.ptr.get(e.pointerId);if(!p)return;this.ptr.delete(e.pointerId);if(!this.ptr.size){if(this.moved<8&&performance.now()-this.t0<600&&p.b!==2)this.onclick&&this.onclick(e);if(performance.now()-(this.tm||0)>60)this.v={x:0,z:0}}this.dirty=true};
    el.addEventListener('pointerdown',dn);el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',e=>{this.ptr.delete(e.pointerId)});el.addEventListener('contextmenu',e=>e.preventDefault());
    el.addEventListener('wheel',e=>{e.preventDefault();if(!this.enabled)return;this.stop();const k=Math.exp(Math.max(-120,Math.min(120,e.deltaY*(e.deltaMode?30:1)))*.0016);this.zoomAt(e.clientX,e.clientY,k)},{passive:false});
    el.addEventListener('dblclick',e=>{const h=this.hit(e.clientX,e.clientY);if(h)this.go({x:h.x,z:h.z,d:this.t.d*.45},900)});
    addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)||document.querySelector('dialog[open]'))return;if(/^(Arrow|[+=\-qeQE]$|PageUp|PageDown)/.test(e.key)){this.key.add(e.key);this.stop();this.dirty=true;if(document.activeElement===el||document.activeElement===document.body)e.preventDefault()}});addEventListener('keyup',e=>this.key.delete(e.key));addEventListener('blur',()=>this.key.clear())}
  zoomAt(px,py,k,now){const a=this.plane(px,py),t=this.t,d0=t.d;t.d*=k;this.lim(t);const r=t.d/d0;t.x=a.x+(t.x-a.x)*r;t.z=a.z+(t.z-a.z)*r;this.lim(t);if(now)Object.assign(this.c,t);this.dirty=true}
  stop(){if(this.fly){this.fly=null;this.t={...this.c};this.onstop&&this.onstop()}}
  go(q,ms=1800){const a={...this.c},b={...this.c,...q};this.lim(b);let dh=((b.h-a.h)%360+540)%360-180;b.h=a.h+dh;const L=Math.hypot(b.x-a.x,b.z-a.z),peak=Math.max(a.d,b.d,Math.min(1500,L*1.15));
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)ms=1;this.fly={a,b,t:0,ms:ms*(.75+Math.min(1,L/500)*.6),peak,hop:peak>Math.max(a.d,b.d)*1.05};this.v={x:0,z:0};this.dirty=true}
  follow(path,opt){this.fly={path,...opt,s:0};this.dirty=true}
  tick(dt){let on=false;const f=this.fly;
    if(f&&f.path){f.s+=dt/f.sec*(f.paused?0:1);const n=f.path.length-1,s=Math.min(1,f.s)*n,at=q=>{q=Math.max(0,Math.min(n,q));const i=Math.min(n-1,Math.floor(q)),k=q-i,a=f.path[i],b=f.path[i+1];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]};
      const p=at(s),w=Math.max(3,n*.02),u=at(s+w),o=at(s-w*.4);let h=Math.atan2(u[0]-o[0],-(u[1]-o[1]))*180/Math.PI;let dh=((h-this.c.h)%360+540)%360-180;const e=1-Math.exp(-dt*.55),e2=1-Math.exp(-dt*1.4);this.c.h+=dh*e;this.c.x+=(p[0]-this.c.x)*e2;this.c.z+=(p[1]-this.c.z)*e2;this.c.d+=(f.d-this.c.d)*e2*.7;this.c.p+=(f.p-this.c.p)*e2*.7;this.t={...this.c};f.onstep&&f.onstep(Math.min(1,f.s),p);on=true;if(f.s>=1){this.fly=null;f.end&&f.end()}}
    else if(f){f.t+=dt*1000/f.ms;const k=Math.min(1,f.t),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,{a,b}=f;let d=Math.exp(Math.log(a.d)+(Math.log(b.d)-Math.log(a.d))*e);if(f.hop){const m=Math.sin(Math.PI*e);d=Math.exp(Math.log(d)*(1-m)+Math.log(f.peak)*m)}
      const ez=f.hop?e:(Math.abs(b.d-a.d)<.05*a.d?e:(1-Math.pow(b.d/a.d,e))/(1-b.d/a.d));Object.assign(this.c,{x:a.x+(b.x-a.x)*ez,z:a.z+(b.z-a.z)*ez,d,h:a.h+(b.h-a.h)*e,p:a.p+(b.p-a.p)*e});on=true;if(k>=1){this.c={...b};this.fly=null}this.t={...this.c};if(!this.fly&&this.onarrive)this.onarrive()}
    else{const t=this.t,c=this.c;if(this.key.size){const s=c.d*dt*.7,h=c.h*Math.PI/180;let fx=0,fz=0;for(const k of this.key){if(k==='ArrowUp')fz+=1;if(k==='ArrowDown')fz-=1;if(k==='ArrowLeft')fx-=1;if(k==='ArrowRight')fx+=1;if(k==='+'||k==='=')t.d*=1-dt*1.4;if(k==='-')t.d*=1+dt*1.4;if(/q/i.test(k))t.h-=dt*50;if(/e/i.test(k))t.h+=dt*50;if(k==='PageUp')t.p+=dt*35;if(k==='PageDown')t.p-=dt*35}t.x+=(Math.sin(h)*fz+Math.cos(h)*fx)*s;t.z+=(-Math.cos(h)*fz+Math.sin(h)*fx)*s;this.lim(t);on=true}
      if(!this.ptr.size&&Math.hypot(this.v.x,this.v.z)>c.d*1e-5){const m=dt*1000;t.x+=this.v.x*m;t.z+=this.v.z*m;const q=Math.exp(-dt*4.5);this.v.x*=q;this.v.z*=q;this.lim(t);on=true}
      const k=1-Math.exp(-dt*12);let far=0;for(const q of['x','z','d','h','p']){const e=t[q]-c[q];c[q]+=e*k;far=Math.max(far,Math.abs(e)/(q==='h'||q==='p'?20:c.d))}if(far>2e-4)on=true}
    if(this.dirty){on=true;this.dirty=false}return on||this.settle}
}
