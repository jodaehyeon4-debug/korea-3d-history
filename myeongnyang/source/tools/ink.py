# 화면 재료 만들기: 붓글씨 제목, 붓자국, 한지, 깃발 천. 모두 수식(제목 글자의 바탕은 East Sea Dokdo, SIL OFL)
import os,sys,numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy.ndimage import gaussian_filter as G,map_coordinates,grey_dilation
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';O=R+'assets/';r=np.random.default_rng(1597)
def nz(h,w,sy,sx):n=G(r.normal(size=(h,w)),(sy,sx),mode='wrap');return n/n.std()
def st(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def save(a,n,rgb=(255,255,255),q=88):
    im=np.zeros(a.shape+(4,),'u1');im[...,:3]=rgb;im[...,3]=(np.clip(a,0,1)*255).astype('u1');Image.fromarray(im).save(O+n,quality=q,method=6)
# 제목: 붓털이 갈라진 자국을 획 안에 새김
W,H=1500,860;f=ImageFont.truetype(sys.argv[1] if len(sys.argv)>1 else '/tmp/f_east-sea-dokdo.ttf',1000)
im=Image.new('L',(W,H),0);d=ImageDraw.Draw(im);b=d.textbbox((0,0),'명량',font=f);d.text(((W-b[2]-b[0])/2,(H-b[3]-b[1])/2),'명량',font=f,fill=255)
a=np.array(im)/255.;yy,xx=np.mgrid[0:H,0:W].astype(float);wx,wy=nz(H,W,14,14)*2.2,nz(H,W,14,14)*2.2;a=map_coordinates(a,[yy+wy,xx+wx],order=1);s=G(a,2.4)
# 획의 방향을 구해, 붓털 결을 획을 따라 흘림
from scipy.ndimage import distance_transform_edt as DT
D=G(DT(a>.5),2.5);gy,gx=np.gradient(D);J=lambda q:G(q*(a>.4),15);jx,jy,jz=J(gx*gx),J(gy*gy),J(gx*gy);th=.5*np.arctan2(2*jz,jx-jy)+np.pi/2;tx,ty=np.cos(th),np.sin(th)
def lic(n,L):
    o=n.copy()
    for g in(1,-1):
        X,Y=xx.copy(),yy.copy();px,py=tx*g,ty*g
        for k in range(L):
            ix,iy=X.astype(int).clip(0,W-1),Y.astype(int).clip(0,H-1);vx,vy=tx[iy,ix],ty[iy,ix];f_=np.where(vx*px+vy*py<0,-1,1);px,py=vx*f_,vy*f_;X+=px*2;Y+=py*2;o+=n[Y.astype(int).clip(0,H-1),X.astype(int).clip(0,W-1)]
    return o/o.std()
v=lic(nz(H,W,1.1,1.1),38)*.75+lic(nz(H,W,3,3),44)*.55;wear=nz(H,W,60,60);edge=s+v*.05+nz(H,W,2.2,2.2)*.035
m=st(.49,.57,edge);dry=st(.95,1.7,v+wear*.62-.35)*st(.35,.8,s);m*=1-dry*.95
sp=np.zeros((H,W));p=ImageDraw.Draw(q:=Image.new('L',(W,H),0))
for i in range(120):
    x,y=(r.choice([610,1180])+r.normal()*230,430+r.normal()*230);k=abs(r.normal())*2.6+.6;p.ellipse([x-k,y-k*.8,x+k,y+k*.8],fill=255)
near=G(a,34);m=np.maximum(m,np.array(q)/255*(near>.04)*(near<.4)*.9);save(G(m,.6),'title.webp')
bb=Image.open(O+'title.webp').getbbox();print('title',bb);Image.open(O+'title.webp').crop(bb).resize([int(k*.62) for k in(bb[2]-bb[0],bb[3]-bb[1])],Image.LANCZOS).save(O+'title.webp',quality=88,method=6)
# 붓자국 한 획
W,H=900,170;yy,xx=np.mgrid[0:H,0:W].astype(float);u=xx/W;c=H/2+np.sin(u*3.4+.3)*7-6*u;w=(54+6*np.sin(u*7))*st(-.01,.05,u)*(1-.35*st(.72,1.,u));e=1-np.abs(yy-c)/w
v=G(r.normal(size=(H,W)),(1.5,90));v/=v.std();v2=G(r.normal(size=(H,W)),(3.4,50));v2/=v2.std();t=e+v*.12+v2*.09+nz(H,W,2,2)*.04;m=st(.02,.16,t);m*=1-st(.35,1.3,v*.7+v2*.5+(u-.80)*5.2)*.95*st(.55,.85,u);m*=1-st(1.5,2.2,v+v2*.4)*.6*st(.6,.9,u);m*=st(.0,.02,u+v2*.006-.012)*(1-st(.965,.995,u+v*.012));save(G(m,.6),'brush.webp',q=80)
# 한지(닥 섬유가 보이는 종이), 되풀이
N=512;b=nz(N,N,60,60)*2.2+nz(N,N,9,9)*1.5+nz(N,N,.8,.8)*1.7;fi=Image.new('L',(N,N),0);d=ImageDraw.Draw(fi)
for i in range(260):
    x,y,t=r.random()*N,r.random()*N,r.random()*6.28;c=r.normal()*.05;P=[]
    for k in range(int(r.uniform(12,46))):P.append((x,y));x+=np.cos(t)*3;y+=np.sin(t)*3;t+=c+r.normal()*.07
    for ox in(-N,0,N):
        for oy in(-N,0,N):d.line([(a+ox,b_+oy) for a,b_ in P],fill=int(r.uniform(60,190)),width=1)
fb=G(np.array(fi).astype(float),.55,mode='wrap')/255;lay=np.sin(np.arange(N)*2*np.pi/32)[:,None]*.8;v=b+lay;c=np.array([232,221,196])+v[...,None]*np.array([1.,1.1,1.5])*1.5-fb[...,None]*np.array([34,44,62])*np.where(nz(N,N,20,20)>.2,1,-.45)[...,None]
Image.fromarray(c.clip(0,255).astype('u1')).save(O+'hanji.webp',quality=84,method=6)
# 깃발 천(회색, 색은 화면에서 곱함)
N=256;y,x=np.mgrid[0:N,0:N];wv=np.where((x//2+y//2)%2,1,-1)*7;v=196+wv+nz(N,N,.6,16)*5+nz(N,N,16,.6)*5+nz(N,N,24,24)*7;Image.fromarray(np.repeat(v.clip(0,255).astype('u1')[...,None],3,-1)).save(O+'cloth.webp',quality=80,method=6)
for n in('title','brush','hanji','cloth'):print(n,Image.open(O+n+'.webp').size,os.path.getsize(O+n+'.webp'))
