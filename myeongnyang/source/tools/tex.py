import os as _o;R=_o.path.dirname(_o.path.dirname(_o.path.abspath(__file__)))+'/'
# 질감 만들기: 모두 수식으로 만든 것(외부 사진 없음)
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter,map_coordinates
rng=np.random.default_rng(1597);N=512;OUT=R+'assets/'
fx=np.fft.fftfreq(N)*N;FX,FY=np.meshgrid(fx,fx)
def noise(b=2.,lo=1,hi=200,ax=1.,ay=1.):
    k=np.sqrt((FX*ax)**2+(FY*ay)**2);k0=np.maximum(k,1e-6);a=k0**(-b/2-.0)*(k>=lo)*(k<=hi)
    f=np.fft.ifft2(np.fft.fft2(rng.normal(size=(N,N)))*a).real;f-=f.mean();return f/f.std()
def sm(a,b,x): t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def warp(f,dx,dy):
    y,x=np.mgrid[0:N,0:N];return map_coordinates(f,[y+dy,x+dx],order=1,mode='wrap')
def nrm(h,s):
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))*s;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*s;l=np.sqrt(gx*gx+gy*gy+1);return -gx/l,-gy/l
def worley(n):
    p=rng.random((n*n,2));gi=np.array([(i,j) for j in range(n) for i in range(n)]);p=(gi+p)/n*N
    q=np.concatenate([p+np.array([a,b])*N for a in(-1,0,1) for b in(-1,0,1)])
    from scipy.spatial import cKDTree
    y,x=np.mgrid[0:N,0:N];d,i=cKDTree(q).query(np.stack([x.ravel(),y.ravel()],1),k=2)
    return d[:,0].reshape(N,N)/N*n,d[:,1].reshape(N,N)/N*n,(i[:,0]%(n*n)).reshape(N,N)
def col(h,a,b,c=None):
    a,b=np.array(a),np.array(b);t=np.clip(h,0,1)[...,None]
    if c is None:return a+(b-a)*t
    c=np.array(c);return np.where(t<.5,a+(b-a)*t*2,b+(c-b)*(t*2-1))
A=[];M=[]
def add(rgb,h,s,rough):
    nx,ny=nrm(gaussian_filter(h,.6,mode='wrap'),s)
    A.append(np.clip(rgb,0,255).astype('u1'));M.append(np.stack([nx*127+128,ny*127+128,np.clip(rough,0,1)*255],-1).clip(0,255).astype('u1'))
# 0 널판(가로결, 이음매 8줄)
def wood(planks):
    g=noise(1.6,1,250,.09,1.);g2=noise(1.2,2,250,.04,1.);big=noise(2.4,1,12)
    g=warp(g,big*4,big*5);y,x=np.mgrid[0:N,0:N];h=g*.5+g2*.35
    tint=np.zeros((N,N));seam=np.zeros((N,N))
    if planks:
        w=N//planks;r=y//w;yy=(y%w)/w;off=rng.random(planks)*N
        tint=rng.normal(size=planks)[r]*.16;e=np.minimum(yy,1-yy)*w;seam=1-sm(.4,3.2,e)
        for k in range(planks):
            xx=(x[k*w:(k+1)*w]-off[k])%(N);d=np.minimum(xx,N-xx);seam[k*w:(k+1)*w]=np.maximum(seam[k*w:(k+1)*w],1-sm(.4,2.4,d))
            for q in(7,-7):
                for v in(.25,.75):
                    dd=np.hypot(((x[k*w:(k+1)*w]-off[k]-q+N/2)%N)-N/2,(yy[k*w:(k+1)*w]-v)*w);seam[k*w:(k+1)*w]=np.maximum(seam[k*w:(k+1)*w],.75*(1-sm(1.5,2.8,dd)))
    knots=np.zeros((N,N))
    w1,_,_=worley(5);knots=1-sm(.03,.09,w1)
    v=.52+h*.13+tint-knots*.25;c=col(v,(62,44,28),(132,100,66),(186,152,108))
    grey=sm(.2,1.6,noise(2.2,1,30))[...,None]*.45;c=c*(1-grey)+np.array([128,120,106])*(.55+v[...,None]*.8)*grey
    c*=(1-seam*.82)[...,None];add(c,h*.35-seam*3.2-knots*.3,.55,.78+h*.05-seam*-.1)
wood(8);wood(0)
# 2 돛(짚자리 엮음)
y,x=np.mgrid[0:N,0:N];wv=np.sin(x*2*np.pi/8)*np.cos(y*2*np.pi/4)+.6*np.sign(np.sin(x*2*np.pi/16))*np.sin(y*2*np.pi/8);n=noise(1.2,2,250,.3,1);b=noise(2.4,1,14)
seam=1-sm(1,4,np.abs((x%128)-64));v=.55+wv*.09+n*.07+b*.1-seam*.25
add(col(v,(104,78,44),(172,138,86),(214,184,132)),wv*.5+n*.2-seam*1.2,.5,np.full((N,N),.92))
# 3 천
wv=np.sin(x*2*np.pi/4)*np.sin(y*2*np.pi/4);b=noise(2.6,1,20);v=1-.06*np.abs(b)+wv*.03
add(np.repeat((v*236)[...,None],3,-1),wv*.25+b*.6,.35,np.full((N,N),.95))
# 4 쇠
n=noise(1.6,2,250);b=noise(2.2,1,40);v=.4+n*.1+b*.08;c=col(v,(28,27,27),(66,62,58),(110,92,74));add(c,n*.4,.5,.5+n*.08)
# 5 너와/기와 지붕
r=y//64;yy=(y%64)/64.;xx=((x+(r%2)*32)%64)/64.;tid=((x+(r%2)*32)//64+r*17)%97;tv=rng.normal(size=97)[tid]*.1
g=noise(1.3,2,250,1.,.1);e=np.maximum(1-sm(0,.07,np.minimum(xx,1-xx)),1-sm(0,.1,yy));v=.42+tv+g*.08
c=col(v,(48,40,32),(98,84,66),(142,126,102))*(1-.75*e)[...,None];add(c,(1-yy)*2.6-e*2+g*.3,.6,.85+0*x)
# 6 대나무 엮음
xx=(x%32)/32.;rd=np.sqrt(np.clip(1-(xx*2-1)**2,0,1));nd=np.clip(1-np.abs(((y+((x//32)*53)%N)%128)-64)/2.5,0,1);n=noise(1.3,2,250,1,.08);tv=rng.normal(size=16)[x//32]*.12
v=.5+tv+n*.06+rd*.12-nd*.25;c=col(v,(74,62,34),(142,122,70),(196,178,118))*(.35+.65*rd)[...,None];add(c,rd*5+nd*1.2,.5,.6+0*x)
# 7 민무늬(살갗·칠)
n=noise(1.4,2,250);b=noise(2.4,1,20);v=.92+n*.02+b*.03;add(np.repeat((v*245)[...,None],3,-1),n*.15,.4,.75+0*x)
def strip(L,name,q):
    Image.fromarray(np.concatenate(L,0)).save(OUT+name,quality=q,method=6)
# 8 깃발 모음(帥 · 초요기 북두칠성 · 三자 문장 · 줄무늬) 9 일본 배 무명 돛
from PIL import ImageDraw,ImageFont
im=Image.new('RGB',(N,N),(236,230,214));d=ImageDraw.Draw(im)
d.rectangle([0,0,255,255],fill=(176,132,58));d.rectangle([0,0,255,255],outline=(96,40,26),width=16);ft=ImageFont.truetype(R+'tools/su.ttf',188);d.text((128,124),'帥',font=ft,fill=(24,20,18),anchor='mm')
d.rectangle([256,0,511,255],fill=(34,52,88));d.rectangle([256,0,511,255],outline=(150,46,34),width=14)
st=[(300,70),(340,62),(374,84),(408,104),(402,152),(456,170),(470,122)]
d.line(st+[st[3]],fill=(170,176,190),width=3);[d.ellipse([a-10,b-10,a+10,b+10],fill=(238,232,210)) for a,b in st]
d.rectangle([0,256,255,511],fill=(232,226,212));c=[(128+78*np.cos((k+.5)*np.pi/4),384+78*np.sin((k+.5)*np.pi/4)) for k in range(8)];d.polygon(c,outline=(26,22,22),width=13);[d.rectangle([92,384+o-7,164,384+o+7],fill=(26,22,22)) for o in(-30,0,30)]
d.rectangle([384,256,511,511],fill=(230,224,208));[d.rectangle([384,256+k*64,511,256+k*64+31],fill=(142,34,28) if k%2==0 else (30,28,34)) for k in range(4)]
cl=np.array(im).astype(float)*(1+(noise(2.6,1,30)*.05+noise(1.2,20,250)*.03)[...,None]);wv=np.sin(x*2*np.pi/4)*np.sin(y*2*np.pi/4);add(cl,wv*.25+noise(2.6,1,20)*.6,.3,.95+0*x)
yy=(x%128);v=.93+noise(2.4,1,20)*.05-(1-sm(1,3,np.minimum(yy,128-yy)))*.35;c=np.array([222,212,188])*v[...,None];add(c,wv*.3-(1-sm(1,4,np.minimum(yy,128-yy)))*1.5,.4,.95+0*x)
strip(A,'ship_c.webp',86);strip(M,'ship_n.webp',90)
# 땅: 0 바위 1 풀·낙엽 2 갯벌·모래 3 숲지붕
A.clear();M.clear()
wx=noise(2.2,1,40)*9;wy=noise(2.2,1,40)*9;w1,w2,_=worley(6);w1,w2=warp(w1,wx,wy),warp(w2,wx,wy);w3,w4,_=worley(15);w3,w4=warp(w3,wx,wy),warp(w4,wx,wy);r=np.abs(noise(2.2,1,200));cr=1-sm(0,.09,w2-w1);cr2=1-sm(0,.12,w4-w3);st=noise(2.,1,200,.35,1.2)
h=st*.5-r*.55-cr*1.6-cr2*.5+(1-w1)*1.6;v=.5+st*.1-r*.08-cr*.22-cr2*.08+noise(2.4,1,10)*.06
c=col(v,(50,46,42),(118,110,100),(172,162,146));li=sm(.7,1.8,noise(2,2,60))[...,None]*.5;c=c*(1-li)+np.array([112,112,82])*li;add(c,h*1.6,.6,.86+0*x)
n=noise(1.1,2,250);b=noise(2.2,1,30);v=.5+n*.12+b*.09;c=col(v,(56,52,26),(118,104,54),(170,144,84));lf=sm(1.7,2.2,noise(.7,20,250))[...,None];c=c*(1-lf)+np.array([172,88,38])*lf*.9+0*c;add(c,n*.9+b*.4,.6,.96+0*x)
n=noise(1.6,1,250);rp=np.sin((y+noise(2.4,1,10)*10)*2*np.pi/32);v=.5+n*.07+rp*.05;add(col(v,(84,74,60),(128,114,92),(166,150,122)),n*.4+rp*.9,.5,.55+n*.05)
wx=noise(1.9,2,90)*3.4;wy=noise(1.9,2,90)*3.4;w1,w2,i=worley(13);yi=((y+wy)%N).astype(int);xi=((x+wx)%N).astype(int);w1=w1[yi,xi];i=i[yi,xi];w3,w4,j=worley(34);d=np.sqrt(np.clip(1-(w1/.8)**2,0,1));d2=np.clip(1-(w3/.8)**2,0,1);tn=rng.random(169)[i];v=.12+d*.34+d2*.2+n*.04
c=col(v,(12,18,10),(46,60,30),(92,104,50));aut=(tn>.62)[...,None]*np.clip(v*1.3,0,1)[...,None]
ac=np.array([[150,84,30],[168,116,42],[126,52,28],[118,104,44]])[(tn*400).astype(int)%4];c=c*(1-aut*.8)+ac*(.25+v[...,None]*1.2)*aut*.85;add(c,d*9+d2*3,.6,.95+0*x)
strip(A,'land_c.webp',86);strip(M,'land_n.webp',88)
# 물결 32장(되풀이). R,G 기울기  B 높이
n=256;L=64.;T=8.;F=32;k=np.fft.fftfreq(n)*n*2*np.pi/L;KX,KY=np.meshgrid(k,k);K=np.hypot(KX,KY);K[0,0]=1
om=np.sqrt(9.81*K);om=np.round(om*T/2/np.pi)*2*np.pi/T;kp=2*np.pi/15.;th=np.arctan2(KY,KX)-.5
S=np.exp(-1.25*(kp/K)**2)/K**4*(.25+.75*np.cos(th/2)**6)*np.exp(-(K*.06)**2);S[0,0]=0
r=np.random.default_rng(5);h0=(r.normal(size=(n,n))+1j*r.normal(size=(n,n)))*np.sqrt(S)
def neg(a):return np.roll(np.roll(a[::-1,::-1],1,0),1,1)
fr=[];
for f in range(F):
    e=np.exp(1j*om*f*T/F);H=h0*e+np.conj(neg(h0))*np.conj(e);fr.append([np.fft.ifft2(1j*KX*H).real,np.fft.ifft2(1j*KY*H).real,np.fft.ifft2(H).real])
fr=np.array(fr);ss=fr[:,:2].std();hs=fr[:,2].std();print('slope/height ratio',ss/hs)
g=np.zeros((4*n,8*n,3),'u1')
for f in range(F):
    a,b=divmod(f,8);g[a*n:a*n+n,b*n:b*n+n]=np.clip(np.stack([fr[f,0]/ss*32+128,fr[f,1]/ss*32+128,fr[f,2]/hs*32+128],-1),0,255)
Image.fromarray(g).save(OUT+'wave.webp',quality=88,method=6)
# 거품 무늬: R 큰 거품막 G 잔거품  B 뭉게 잡음
N2=N;w1,w2,_=worley(9);w3,w4,_=worley(24);w5,w6,_=worley(60);wp=noise(2.4,1,30)*7
lace=lambda a,b,t:1-sm(0,t,b-a)
R=warp(lace(w1,w2,.16)*.7+lace(w3,w4,.2)*.6,wp,np.roll(wp,99,0));G=warp(lace(w5,w6,.3)*.6+lace(w3,w4,.12)*.5,wp,wp)
B=.5+noise(2.6,1,60)*.19;Image.fromarray((np.clip(np.stack([gaussian_filter(R,.7,mode='wrap'),G,B],-1),0,1)*255).astype('u1')).save(OUT+'foam.webp',quality=86)
# 연기 덩이 4종: RG 법선 B 두께 A
S=256;im=np.zeros((S,S*4,4),'u1');yy,xx=np.mgrid[-1:1:S*1j,-1:1:S*1j]
for q in range(4):
    rr=np.random.default_rng(q+20);H=np.zeros((S,S))
    for i in range(46):
        a=rr.random()*6.283;d=rr.random()**.6*.52;s=.36*(1-d*.75)*(.6+rr.random()*.6);z=np.clip(1-((xx-np.cos(a)*d)**2+(yy-np.sin(a)*d)**2)/s**2,0,1);H=np.maximum(H,np.sqrt(z)*s+.35*(1-d))*1.0 if False else np.maximum(H,np.where(z>0,np.sqrt(z)*s+.5*(1-d),0))
    det=noise(3.2,1,40)[:S,:S];H=gaussian_filter(H,8)*(1+.07*det);gx=np.gradient(H,axis=1)*S/2;gy=np.gradient(H,axis=0)*S/2;l=np.sqrt(gx**2+gy**2+2.4);al=gaussian_filter(sm(.10,.80,H+det*.07),5)*(1-sm(.6,.97,np.hypot(xx,yy)))
    im[:,q*S:(q+1)*S]=np.clip(np.stack([-gx/l*127+128,-gy/l*127+128,H/H.max()*255,al*255],-1),0,255)
Image.fromarray(im).save(OUT+'puff.webp',quality=88,exact=True)
