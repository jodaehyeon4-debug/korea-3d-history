import * as THREE from 'three';
// A tiny modelling kit: boxes, turned shapes and Korean tiled roofs, all with colour baked into the corners.
// aM = [material, u, v]: 0 plain, 1 roof tiles, 2 stone, 3 painted lattice, 4 grass, 5 thatch, 6 metal, 7 lamp
const h2=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]};
export class Kit{
  constructor(){this.p=[];this.n=[];this.c=[];this.m=[];this.M=[new THREE.Matrix4()];this.v=new THREE.Vector3()}
  push(x=0,y=0,z=0,ry=0,s=1,rz=0,rx=0){const m=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),new THREE.Vector3(s,s,s));this.M.push(this.top.clone().multiply(m));return this}
  pop(){this.M.pop();return this}
  get top(){return this.M[this.M.length-1]}
  at(x,y,z,ry,f,s=1){this.push(x,y,z,ry,s);f(this);return this.pop()}
  tri(a,b,c,col,mat=0,uv,ns){const T=this.top,q=[a,b,c].map(v=>new THREE.Vector3(...v).applyMatrix4(T));let n=q[1].clone().sub(q[0]).cross(q[2].clone().sub(q[0]));if(n.lengthSq()<1e-14)return;n.normalize();const C=typeof col==='string'?h2(col):col,N3=ns?new THREE.Matrix3().setFromMatrix4(T):0;
    for(let i=0;i<3;i++){this.p.push(q[i].x,q[i].y,q[i].z);if(ns){const w=new THREE.Vector3(...ns[i]).applyMatrix3(N3).normalize();this.n.push(w.x,w.y,w.z)}else this.n.push(n.x,n.y,n.z);this.c.push(...C);const u=uv?uv[i]:[0,0];this.m.push(mat,u[0],u[1])}}
  quad(a,b,c,d,col,mat=0,uv,ns){this.tri(a,b,c,col,mat,uv&&[uv[0],uv[1],uv[2]],ns&&[ns[0],ns[1],ns[2]]);this.tri(a,c,d,col,mat,uv&&[uv[0],uv[2],uv[3]],ns&&[ns[0],ns[2],ns[3]])}
  // box standing on y, tp = how much the top shrinks
  box(w,h,d,x,y,z,col,mat=0,tp=1,tpz=tp){const a=w/2,b=d/2,A=a*tp,B=b*tpz,P=[[x-a,y,z-b],[x+a,y,z-b],[x+a,y,z+b],[x-a,y,z+b],[x-A,y+h,z-B],[x+A,y+h,z-B],[x+A,y+h,z+B],[x-A,y+h,z+B]];const f=(i,j,k,l,u,v)=>this.quad(P[i],P[j],P[k],P[l],col,mat,[[0,0],[u,0],[u,v],[0,v]]);
    f(3,2,6,7,w,h);f(1,0,4,5,w,h);f(2,1,5,6,d,h);f(0,3,7,4,d,h);f(7,6,5,4,w,d);return this}
  // turned shape from [radius,height] pairs
  turn(pr,seg,x,y,z,col,mat=0,smooth=true,ph=0){for(let j=0;j<pr.length-1;j++){const[r0,h0]=pr[j],[r1,h1]=pr[j+1],s=Math.hypot(r1-r0,h1-h0)||1,ny=(r0-r1)/s,nr=(h1-h0)/s;for(let i=0;i<seg;i++){const a=(i/seg)*Math.PI*2+ph,b=((i+1)/seg)*Math.PI*2+ph,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);const C=Array.isArray(col)&&typeof col[0]==='string'?col[j%col.length]:col;
      this.quad([x+cb*r0,y+h0,z+sb*r0],[x+ca*r0,y+h0,z+sa*r0],[x+ca*r1,y+h1,z+sa*r1],[x+cb*r1,y+h1,z+sb*r1],C,mat,[[b*r0,h0],[a*r0,h0],[a*r1,h1],[b*r1,h1]],smooth&&[[cb*nr,ny,sb*nr],[ca*nr,ny,sa*nr],[ca*nr,ny,sa*nr],[cb*nr,ny,sb*nr]])}}return this}
  cyl(r0,r1,h,x,y,z,col,mat=0,seg=12,cap=true){this.turn(cap?[[0,0],[r0,0],[r1,h],[0,h]]:[[r0,0],[r1,h]],seg,x,y,z,col,mat,true);return this}
  // a bar swept along points
  sweep(P,w,h,col,mat=0){for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[2]-a[2],L=Math.hypot(dx,dz)||1e-6,nx=-dz/L*w/2,nz=dx/L*w/2,f=(p,s,t)=>[p[0]+nx*s,p[1]+t,p[2]+nz*s];
      this.quad(f(a,1,0),f(b,1,0),f(b,1,h),f(a,1,h),col,mat);this.quad(f(b,-1,0),f(a,-1,0),f(a,-1,h),f(b,-1,h),col,mat);this.quad(f(a,1,h),f(b,1,h),f(b,-1,h),f(a,-1,h),col,mat);if(!i)this.quad(f(a,-1,0),f(a,1,0),f(a,1,h),f(a,-1,h),col,mat);if(i===P.length-2)this.quad(f(b,1,0),f(b,-1,0),f(b,-1,h),f(b,1,h),col,mat)}return this}
  slab(pts,h,y,col,mat=0,topCol){ // extruded outline (counter-clockwise from above)
    const n=pts.length;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n],L=Math.hypot(b[0]-a[0],b[1]-a[1]);this.quad([a[0],y,a[1]],[b[0],y,b[1]],[b[0],y+h,b[1]],[a[0],y+h,a[1]],col,mat,[[0,0],[L,0],[L,h],[0,h]])}
    const s=THREE.ShapeUtils.triangulateShape(pts.map(p=>new THREE.Vector2(p[0],p[1])),[]);for(const t of s){const q=t.map(i=>[pts[i][0],y+h,pts[i][1]]);const cr=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);this.tri(q[0],cr>0?q[2]:q[1],cr>0?q[1]:q[2],topCol||col,mat,q.map(p=>[p[0],p[2]]))}return this}
  // tiled roof. A,B half size at the eave, H rise; tg where the gable starts (1 hipped, 0 plain gable); cut stops the slope for a lower storey
  roof(A,B,H,y,{tg=.45,cut=1,lift=.16,col='#4a4f55',ridge='#d8d5cb',under='#5f8a74',ov=.0,thatch=false,ends=true}={}){
    const Lf=H*lift*2.2,W=t=>tg>=1?A-(B*.98)*t:tg<=0?A:A-B*Math.min(t,tg),Y=(t,u)=>y+H*Math.pow(t,1.32)+Lf*Math.pow(Math.abs(u),3.2)*Math.pow(1-t,2.2),out=(u,t)=>1+.045*Math.pow(Math.abs(u),4)*(1-t);
    const nu=14,nt=7,M=thatch?5:1;const F=(sg,u,t)=>[u*W(t)*(tg<=0?1:out(u,t)),Y(t,u),sg*B*(1-t)*(1+.03*Math.pow(Math.abs(u),4)*(1-t))],S=(sg,v,t)=>[sg*W(t)*out(1,t),Y(t,v),v*B*(1-t)*(1+.03*(1-t))];
    const T0=0,grid=(f,flip,t1,wid)=>{for(let i=0;i<nu;i++)for(let j=0;j<nt;j++){const u0=-1+2*i/nu,u1=-1+2*(i+1)/nu,a=t1*j/nt,b=t1*(j+1)/nt;const q=[f(u0,a),f(u1,a),f(u1,b),f(u0,b)],uv=[[u0*wid,a],[u1*wid,a],[u1*wid,b],[u0*wid,b]];if(flip){q.reverse();uv.reverse()}this.quad(...q,col,M,uv)}};
    grid((u,t)=>F(1,u,t),false,cut,A);grid((u,t)=>F(-1,u,t),true,cut,A);const ts=Math.min(cut,Math.max(0,tg));if(ts>0){grid((v,t)=>S(1,v,t),true,ts,B);grid((v,t)=>S(-1,v,t),false,ts,B)}
    if(tg<1&&cut===1)for(const sg of[1,-1]){const x=sg*(W(tg)-.02*A);for(let j=0;j<6;j++){const a=Math.max(0,tg)+(1-Math.max(0,tg))*j/6,b=Math.max(0,tg)+(1-Math.max(0,tg))*(j+1)/6,za=B*(1-a),zb=B*(1-b),ya=Y(a,0),yb=Y(b,0);const q=[[x,ya,za],[x,ya,-za],[x,yb,-zb],[x,yb,zb]];if(sg<0)q.reverse();this.quad(...q,'#8d4a3a',0)}}
    // underside of the eaves
    for(let i=0;i<nu;i++){const u0=-1+2*i/nu,u1=-1+2*(i+1)/nu;for(const sg of[1,-1]){const a=F(sg,u0,0),b=F(sg,u1,0),k=.74,c=[b[0]*k,y-.02*H,b[2]*k],d=[a[0]*k,y-.02*H,a[2]*k],e=.05*H;const q=[[a[0],a[1]-e,a[2]],[d[0],d[1]-e,d[2]],[c[0],c[1]-e,c[2]],[b[0],b[1]-e,b[2]]];if(sg<0)q.reverse();this.quad(...q,under,0);const r=[[a[0],a[1]-e,a[2]],[b[0],b[1]-e,b[2]],b,a];if(sg<0)r.reverse();this.quad(...r,thatch?'#a98a4e':'#3c4146',0);
        if(tg>0){const a2=S(sg,u0,0),b2=S(sg,u1,0),c2=[b2[0]*k,y-.02*H-e,b2[2]*k],d2=[a2[0]*k,y-.02*H-e,a2[2]*k];const q2=[[a2[0],a2[1]-e,a2[2]],[b2[0],b2[1]-e,b2[2]],c2,d2];if(sg<0)q2.reverse();this.quad(...q2,under,0);const r2=[[b2[0],b2[1]-e,b2[2]],[a2[0],a2[1]-e,a2[2]],a2,b2];if(sg<0)r2.reverse();this.quad(...r2,thatch?'#a98a4e':'#3c4146',0)}}}
    if(!thatch){const rw=H*.085,rh=H*.10,line=(f,n=8)=>{const P=[];for(let i=0;i<=n;i++)P.push(f(i/n));this.sweep(P,rw,rh,ridge,0)};const wr=W(1);if(cut===1)line(k=>{const u=-1+2*k;return[u*wr*1.0,Y(1,0)+H*.06*u*u,0]},8);for(const sx of[1,-1])for(const sz of[1,-1]){const g=Math.max(0,Math.min(1,tg));if(g>0)line(k=>{const p=F(sz,sx,g*Math.min(1,cut/g)*k);return[p[0],p[1],p[2]]},7);if(g<1&&cut===1)line(k=>{const t=g+(1-g)*k,p=F(sz,sx,t);return[p[0]*.985,p[1],p[2]]},5)}
      if(ends&&cut===1)for(const s of[1,-1])this.box(rw*1.3,H*.24,rw*1.2,s*wr*.97,Y(1,0)+H*.05,0,ridge,0,.6)}
    return this}
  // timber hall on posts: n×m bays
  hall(n,m,bw,h,y,{post='#9c3b2c',wall='#3f7a66',open=false,band=true,sill=.32,doors=true}={}){const W=n*bw,D=m*bw,r=bw*.075;for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){if(i&&i<n&&j&&j<m)continue;this.turn([[r,0],[r*1.08,h*.35],[r*.86,h]],8,-W/2+i*bw,y,-D/2+j*bw,post)}
    if(!open){const e=r*.5;for(const s of[1,-1]){this.at(0,y,s*(D/2-e),s>0?0:Math.PI,k=>{for(let i=0;i<n;i++){k.box(bw-r*2,h*.92,e,-W/2+(i+.5)*bw,0,0,doors?wall:'#e9e2d0',doors?3:0);k.box(bw-r*2,h*sill*.5,e*1.4,-W/2+(i+.5)*bw,0,0,'#7c3026')}});this.at(s*(W/2-e),y,0,s*Math.PI/2,k=>{for(let i=0;i<m;i++)k.box(bw-r*2,h*.92,e,-D/2+(i+.5)*bw,0,0,'#e4dac2')})}}
    if(band){this.box(W+r*3,h*.10,D+r*3,0,y+h*.90,0,'#2f6f62');this.box(W+r*5,h*.07,D+r*5,0,y+h,0,'#b5483a');const bk=(L,z,a)=>{const c=Math.round(L/bw*2);this.at(0,y+h*1.07,0,a,k=>{for(let i=0;i<=c;i++)k.box(bw*.16,h*.13,bw*.34,-L/2+i*L/c,0,z,i&1?'#3f8f80':'#c96a48')})};bk(W,D/2+r,0);bk(W,D/2+r,Math.PI);bk(D,W/2+r,Math.PI/2);bk(D,W/2+r,-Math.PI/2);this.box(W*.985,h*.16,D*.985,0,y+h*1.05,0,'#2d5a50')}
    return this}
  steps(w,n,rise,run,x,y,z,col='#c9c2b2'){for(let i=0;i<n;i++)this.box(w,rise*(n-i),run,x,y,z+run*(i+.5),col,2);return this}
  rail(P,h,col='#d8d2c3'){for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.max(1,Math.round(L/(h*2.4)));for(let k=0;k<=n;k++)this.box(h*.24,h*1.15,h*.24,a[0]+(b[0]-a[0])*k/n,a[1],a[2]+(b[2]-a[2])*k/n,col);this.sweep([[a[0],a[1]+h*.68,a[2]],[b[0],b[1]+h*.68,b[2]]],h*.16,h*.18,col)}return this}
  tree(x,z,s=1,c='#4d7a3c',y=0){this.cyl(s*.07,s*.05,s*.5,x,y,z,'#6b4f36',0,5,false);this.turn([[0,s*.35],[s*.38,s*.55],[s*.42,s*.85],[s*.25,s*1.2],[0,s*1.35]],7,x,y,z,c,4,true);return this}
  pine(x,z,s=1,y=0){this.cyl(s*.06,s*.04,s*.6,x,y,z,'#8a5a3c',0,5,false);for(const[k,r]of[[.45,.44],[.75,.36],[1.02,.24]])this.turn([[0,k*s],[r*s,k*s],[0,(k+.38)*s]],7,x,y,z,'#3d6a40',4,true);return this}
  geometry(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(this.p),3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(this.n.map(v=>Math.round(v*127))),3,true));g.setAttribute('aC',new THREE.BufferAttribute(new Uint8Array(this.c.map(v=>Math.round(v*255))),3,true));g.setAttribute('aM',new THREE.BufferAttribute(new Float32Array(this.m),3));return g}
}
