// Turns one tile file pair into what the GPU needs. Runs off the main thread so the camera never stutters.
const half=new Uint16Array(65536*2);            // height in 1/8 m steps -> half float, by table
const f32=new Float32Array(1),u32=new Uint32Array(f32.buffer);
function toHalf(v){f32[0]=v;const x=u32[0],s=(x>>16)&0x8000,e=((x>>23)&255)-112,m=(x>>13)&1023;return e<=0?s:e>=31?s|0x7bff:s|(e<<10)|m}
for(let i=0;i<65536;i++)half[i]=toHalf(i/8-4000);
const packs=new Map();                          // the last few downloads, so neighbours come for free
async function part(url,key){
  let p=packs.get(url);if(!p){p=fetch(url).then(r=>{if(!r.ok)throw new Error(r.status+' '+url);return r.arrayBuffer()});p.catch(()=>packs.delete(url));packs.set(url,p);if(packs.size>5)packs.delete(packs.keys().next().value)}
  const b=await p,v=new DataView(b);let o=12;while(o<b.byteLength&&v.getUint32(o)!==0x41544c53)o+=8+v.getUint32(o+4,true)+(v.getUint32(o+4,true)&1);
  const n=v.getUint32(o+8,true),i=JSON.parse(new TextDecoder().decode(new Uint8Array(b,o+12,n)))[key],s=o+12+n,cut=(a,l)=>new Blob([new Uint8Array(b,s+a,l)],{type:'image/webp'});return[cut(i[0],i[1]),cut(i[2],i[3])];
}
export async function decode({url,key,colorSize,cell}){
  const opt={colorSpaceConversion:'none',premultiplyAlpha:'none'};
  const [cb,hb]=await part(url,key);
  const [color,hi]=await Promise.all([createImageBitmap(cb,colorSize<1024?{...opt,resizeWidth:colorSize,resizeHeight:colorSize,resizeQuality:'high'}:opt),createImageBitmap(hb,opt)]);
  const N=hi.width,cv=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(N,N):Object.assign(document.createElement('canvas'),{width:N,height:N});
  const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(hi,0,0);const p=g.getImageData(0,0,N,N).data;hi.close();
  const n=N*N,H=new Uint16Array(n),raw=new Uint16Array(n),M=new Uint8Array(n*4),S=new Float32Array(n),G=new Uint8Array(n*2);
  for(let i=0,j=0;i<n;i++,j+=4){
    const v=p[j]*256+p[j+1],a=p[j+2],c=a>>5;raw[i]=v;H[i]=half[v];S[i]=v/8-4000;
    M[j]=c===1?255:0;M[j+1]=c===3?255:0;M[j+2]=c===4?255:0;M[j+3]=((a&31)*255/31)|0;
  }
  // light 1-2-1 smoothing hides the height quantisation before slopes are taken
  const T=new Float32Array(n),B=new Float32Array(n);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,l=x?i-1:i,r=x<N-1?i+1:i;T[i]=(S[l]+2*S[i]+S[r])*.25}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,u=y?i-N:i,d=y<N-1?i+N:i;B[i]=(T[u]+2*T[i]+T[d])*.25}
  const enc=v=>{const s=v<0?-1:1;return Math.round((s*Math.sqrt(Math.min(1,Math.abs(v)))*.5+.5)*255)};
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const i=y*N+x,xl=x?i-1:i,xr=x<N-1?i+1:i,yu=y?i-N:i,yd=y<N-1?i+N:i;
    const gx=(B[xr]-B[xl])/(cell*(xr-xl||1)),gy=(B[yd]-B[yu])/(cell*((yd-yu)/N||1)),k=1/Math.sqrt(1+gx*gx+gy*gy);
    G[i*2]=enc(-gx*k);G[i*2+1]=enc(-gy*k);
  }
  const mm=[];
  for(let q=0;q<4;q++){let lo=1e9,hi=-1e9;const ox=1+(q&1)*256,oy=1+(q>>1)*256;for(let y=0;y<=256;y+=2)for(let x=0;x<=256;x+=2){const v=S[(oy+y)*N+ox+x];if(v<lo)lo=v;if(v>hi)hi=v}mm.push(lo,hi)}
  return {color,H,raw,M,G,N,mm};
}
if(typeof window==='undefined')self.onmessage=async e=>{const {id,...a}=e.data;
  try{const r=await decode(a);self.postMessage({id,r},[r.color,r.H.buffer,r.raw.buffer,r.M.buffer,r.G.buffer])}
  catch(x){self.postMessage({id,err:String(x)})}};
