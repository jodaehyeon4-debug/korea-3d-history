import os as _o;R=_o.path.dirname(_o.path.dirname(_o.path.abspath(__file__)))+'/'
# 배와 사람 모형. 판옥선: 평저 선체 + 상장(노 젓는 아래층) + 갑판 여장 + 장대. 치수는 길이 28m, 너비 8.5m(추정)
import sys,json,gzip,math,numpy as np
sys.path.insert(0,R+'tools')
from mb import *
np.random.seed(7)
W=(.92,.86,.78);DK=(.62,.56,.5);LT=(1.12,1.06,.96);RED=(.62,.2,.13);INK=(.16,.15,.15)
def curve(t,a,b,p):return a+(b-a)*np.abs(t)**p
def hull(m,L,stations,nx=25,nj=9,layer=0,tint=W,endcap=True,uv_v=1.):
    """stations(t)->[(y,z)..] 우현 반단면(가운데 바닥→뱃전). t=-1 고물 .. 1 이물"""
    ts=np.linspace(-1,1,nx);P=np.array([[(x0(t,z,L),y,z) for y,z in stations(t)] for t in ts]);S=P.copy();S[...,1]*=-1
    m.grid(P,layer,tint);m.grid(S,layer,tint,flip=True)
    if endcap:
        for e,fl in((0,False),(-1,True)):
            a=P[e];b=S[e];g=np.stack([b+(a-b)*k for k in np.linspace(0,1,5)],0);m.grid(g,layer,np.array(tint)*.95,flip=not fl,uv=np.stack([g[...,1]/TILE,g[...,2]/TILE],-1))
    return P
X0={}
def x0(t,z,L):return X0['f'](t,z,L)
def oar(m,x,y,z,sd,ln,ang=.42,n=5):
    m.an=(1,x,y,z);d=np.array([-.12,sd*math.cos(ang),-math.sin(ang)]);d/=np.linalg.norm(d);p=np.array([x,y,z]);tip=p+d*ln
    m.tube([p-d*1.2,p,p+d*(ln*.62)],[.055,.055,.05],1,LT,n=n,cap=False);side=np.array([1,0,0]);up=np.cross(d,side)
    a=p+d*ln*.6;b=tip;w=.13;g=np.array([[a-side*.05,a+side*.05],[a+(b-a)*.35-side*w,a+(b-a)*.35+side*w],[b-side*w*.9,b+side*w*.9]])
    m.grid(g,1,LT);m.grid(g,1,LT,flip=True);m.an=(0,0,0,0)
def flag(m,x,y,z,h,w,fh,uvq,tint=(1,1,1),pole=.04,vertical=False,yaw=math.pi,layer=8,nx=8):
    """깃대와 깃발. uvq=(u0,v0,u1,v1)"""
    m.tube([(x,y,z),(x,y,z+h)],[pole,pole*.7],1,DK,n=5);m.lathe((x,y,z+h),[(0,.12),(.05,.05),(.02,0)],4,(1.6,1.3,.7),n=5)
    dx,dy=math.cos(yaw),math.sin(yaw);a,b=(nx,5);P=np.zeros((a,b,3));uv=np.zeros((a,b,2))
    for i in range(a):
        for j in range(b):
            u=i/(a-1);v=j/(b-1);P[i,j]=(x+dx*u*w,y+dy*u*w,z+h-.12-v*fh);uv[i,j]=(uvq[0]+(uvq[2]-uvq[0])*u,uvq[1]+(uvq[3]-uvq[1])*v)
    u2=uv.copy();u2[...,0]=uvq[0]+uvq[2]-uv[...,0];m.an=(2,x,y,z+h);m.grid(P,layer,tint,uv=u2);m.grid(P,layer,tint,uv=uv,flip=True);m.an=(0,0,0,0)
FQ=dict(su=(.0,.0,.5,.5),cho=(.5,.0,1,.5),mon=(0,.5,.5,1),plain=(.55,.55,.7,.7),stripe=(.75,.5,1.,1.))
def sail(m,x,zb,zt,wb,wt,tint,layer,battens,lod,belly=.5,yc=0,fwd=.3):
    """가로로 걸린 돛(활대 여러 개). fwd=돛대 앞쪽으로 떨어진 거리"""
    a,b=(7,9) if lod==0 else (4,5);P=np.zeros((a,b,3));uv=np.zeros((a,b,2))
    for i in range(a):
        for j in range(b):
            u=i/(a-1)*2-1;v=j/(b-1);w=wb+(wt-wb)*v;P[i,j]=(x+fwd+belly*(1-u*u)*math.sin(min(1,v*1.1+.05)*math.pi)**.6,yc+u*w/2,zb+(zt-zb)*v);uv[i,j]=(u*w/2/TILE*1.2,v*(zt-zb)/TILE*1.2)
    m.an=(3,0,0,zb);m.grid(P,layer,tint,uv=uv);m.grid(P,layer,np.array(tint)*.9,uv=uv,flip=True)
    if battens:
        for k in range(battens+1):
            v=k/battens;w=wb+(wt-wb)*v;bl=belly*math.sin(min(1,v*1.1+.05)*math.pi)**.6
            m.tube([(x+fwd-.06,yc-w/2-.15,zb+(zt-zb)*v),(x+fwd+bl-.06,yc,zb+(zt-zb)*v),(x+fwd-.06,yc+w/2+.15,zb+(zt-zb)*v)],.045 if 0<k<battens else .085,1,DK,n=4 if lod else 6,cap=False)
    m.an=(0,0,0,0)
def cannon(m,x,y,z,sd,big=1.,ax=None):
    """총통과 동차. sd=±1 옆, ax=1 앞"""
    R=rot(math.pi/2*sd) if ax is None else rot(0 if ax>0 else math.pi)
    def p(a):return np.array(a,float)@R.T*big+np.array([x,y,z])
    m.tube([p((-.75,0,.52)),p((-.72,0,.52)),p((.1,0,.56)),p((.85,0,.6)),p((.9,0,.6))],[.1*big,.15*big,.13*big,.105*big,.125*big],4,(1.5,1.15,.7),n=9)
    for a in(-.55,-.2,.2,.55):m.tube([p((a-.03,0,.535+.05*a)),p((a+.03,0,.535+.05*a))],.155*big,4,(1.7,1.3,.8),n=9,cap=False)
    m.box(p((-.15,0,.32)),np.array([1.3,.42,.16])*big,1,DK,R)
    for a in(-.55,.3):
        for b in(-.27,.27):m.tube([p((a,b-.05,.17)),p((a,b+.05,.17))],.17*big,1,DK,n=8)
def panok(lod=0,flagship=False):
    m=MB();L=28.;ch=.03 if lod==0 else 0;seg=.9 if lod==0 else 0
    X0['f']=lambda t,z,L:t*(10.8+.55*max(z+1.5,0)**1.0*(1 if t>0 else .75)*abs(t)**2)
    def st(t):
        a=abs(t);sheer=.75*a**2.6+(0.25*a**3 if t>0 else 0);bw=2.5*(1-.42*a**2.6);tw=3.75*(1-.36*a**2.8);zb=-1.5+.9*a**3;zt=1.35+sheer;o=[]
        for k in range(9):
            q=k/8
            if q<.3:o.append((bw*q/.3,zb))
            else:
                r=(q-.3)/.7;o.append((bw+(tw-bw)*math.sin(r*math.pi/2)**.85,zb+(zt-zb)*r**1.25))
        return o
    P=hull(m,L,st,25 if lod==0 else 13,tint=(.74,.68,.6))
    if lod==0: # 겹이은 삼판 턱: 뱃전 따라 가는 띠
        for k in(4,5,6,7,8):
            for sd in(1,-1):m.tube([(p[0],sd*(p[1]+.02),p[2]) for p in P[:,k]],[.05 if k<8 else .12]*25,1,DK,n=5,cap=False)
    # 멍에: 뱃전 밖으로 나온 가로보
    zl=1.55;zd=3.75;hw=4.7;xa,xb=-12.2,11.4
    for x in np.arange(xa+.4,xb,1.45 if lod==0 else 2.9):m.box((x,0,zl),(.24,hw*2+.5,.26),1,DK,ch=ch)
    def wall(x1,y1,x2,y2,z1,z2,ports,layer=0,tint=W,post=1.45,th=.09,pz=.5,ps=.42,oars=False):
        d=np.array([x2-x1,y2-y1]);ln=np.linalg.norm(d);d/=ln;ya=math.atan2(d[1],d[0]);R=rot(ya);n=max(1,round(ln/post));w=ln/n
        for i in range(n):
            c=np.array([x1,y1])+d*(i+.5)*w;tn=np.array(tint)*(.9+.2*np.random.rand());hz=z2-z1
            if ports and lod<2 and i%ports==(ports//2 if ports>1 else 0):
                zc=z1+hz*pz;h=ps
                for (a,b,e,f) in((0,z1+(zc-h/2-z1)/2,w,zc-h/2-z1),(0,(zc+h/2+z2)/2,w,z2-zc-h/2),(-(w+h)/4,zc,(w-h)/2,h),((w+h)/4,zc,(w-h)/2,h)):
                    q=c+d*a;m.box((q[0],q[1],b),(e,th,f),layer,tn,R,seg=seg,off=(i*.31,b/TILE))
                if lod==0:
                    for (a,b,e,f) in((0,zc-h/2,h+.2,.09),(0,zc+h/2,h+.2,.09),(-h/2,zc,.09,h),(h/2,zc,.09,h)):q=c+d*a;m.box((q[0],q[1],b),(e,th+.09,f),1,DK,R)
            else:m.box((c[0],c[1],(z1+z2)/2),(w,th,hz),layer,tn,R,seg=seg,off=(i*.31,z1/TILE))
            if lod<2:q=np.array([x1,y1])+d*i*w;m.box((q[0],q[1],(z1+z2)/2),(.17,.2,hz+.1),1,DK,R,ch=ch)
        if lod<2:m.box((x2,y2,(z1+z2)/2),(.18,.2,hz+.1),1,DK,R,ch=ch)
        for z in(z1,z2):c=(np.array([x1,y1])+np.array([x2,y2]))/2;m.box((c[0],c[1],z),(ln+.25,.24,.2),1,(.72,.66,.58),R,ch=ch,seg=seg*2)
    fw=3.6 # 앞뒤가 조금 좁음
    cs=[(xa,-fw),(xa+3,-hw),(xb-3.4,-hw),(xb,-fw),(xb,fw),(xb-3.4,hw),(xa+3,hw),(xa,fw)]
    for i in range(8):
        a,b=cs[i],cs[(i+1)%8];mid=i in(1,5);wall(*a,*b,zl,zd,1 if mid else 0,pz=.36,ps=.4)         # 아래층(노군) 벽
        k=1.02;wall(a[0]*k,a[1]*1.04,b[0]*k,b[1]*1.04,zd+.05,zd+1.35,2 if lod<2 else 0,pz=.46,ps=.46,tint=(1.0,.93,.83)) # 여장
        if lod==0:
            ln=math.dist(a,b);n=max(1,round(ln/1.45))
            for j in range(n+1): # 여장 위 살받이 기둥
                q=np.array(a)+(np.array(b)-np.array(a))*j/n;m.box((q[0]*k,q[1]*1.04,zd+1.55),(.13,.13,.35),1,DK)
    ring=np.array(cs+[cs[0]]) # 갑판
    for z,tn in((zd,(1.0,.93,.82)),(zl+.12,DK)):
        nx=14;xs=np.linspace(xa,xb,nx);hy=np.interp(xs,[xa,xa+3,xb-3.4,xb],[fw,hw,hw,fw]);m.grid(np.array([[(x,-h+2*h*k/6,z) for k in range(7)] for x,h in zip(xs,hy)]),0,tn,flip=False,uv=np.array([[(x/TILE,(-h+2*h*k/6)/TILE) for k in range(7)] for x,h in zip(xs,hy)]))
    if lod<2:
        no=9
        for i in range(no):
            x=xa+4.0+i*1.86
            for sd in(1,-1):oar(m,x,sd*(hw-.1),zl+.72,sd,6.4,n=5 if lod==0 else 3)
    # 고물 치(키)와 노걸이, 이물 닻
    m.box((-12.6,0,.2),(1.5,.16,3.4),0,DK,rot(0,-.2),ch=ch)
    if lod==0:
        m.tube([(-12.4,0,2.),(-9.6,0,4.6)],[.09,.06],1,LT,n=6)
        for y in(-1.6,1.6):m.tube([(xb+.5,y,3.9),(xb+.9,y,2.2),(xb+1.,y,.9)],[.04]*3,6,LT,n=5);m.tube([(xb+1.,y,1.5),(xb+1.,y,-.1)],.09,1,DK,n=6);[m.tube([(xb+1.,y,-.05),(xb+1.+.5*c,y+.5*s_,.35),(xb+1.+.6*c,y+.6*s_,.65)],[.08,.06,.02],1,DK,n=5) for c,s_ in((.7,.7),(-.7,.7),(.7,-.7),(-.7,-.7))]
        m.tube([(9.4,-1.7,zd+.6),(9.4,1.7,zd+.6)],.22,1,LT,n=10);[m.box((9.4,y,zd+.4),(.5,.14,.9),1,DK,ch=ch) for y in(-1.7,1.7)]
    # 장대
    tx=-3.2;ty=0;tz=zd+1.25
    m.box((tx,0,zd+.62),(4.2,4.0,1.24),0,(.86,.8,.7),ch=ch,seg=seg);m.box((tx,0,tz),(4.6,4.4,.16),1,(1,.92,.8),ch=ch,seg=seg)
    pc=RED;hh=2.35
    for a in(-1.9,1.9):
        for b in(-1.8,1.8):m.tube([(tx+a,b,tz),(tx+a,b,tz+hh)],.12,7,pc,n=8 if lod==0 else 5)
    for a,b,e,f in((0,2.05,4.4,.07),(0,-2.05,4.4,.07),(-2.15,0,.07,4.1),(2.15,0,.07,4.1)):
        if lod<2:m.box((tx+a,b,tz+.62),(e,f,.1),7,pc);m.box((tx+a,b,tz+.32),(e,f,.09),7,(.2,.36,.3))
        m.box((tx+a*.88,b*.9,tz+hh+.05),(max(e*.95,.16),max(f*.95,.16),.26),7,(.2,.4,.33));
    ex,ey,rz=3.05,2.95,1.25;e0=tz+hh+.12;G=lambda u:u**1.35 # 팔작 대신 우진각 지붕(살짝 처마 들림)
    for sd in range(4):
        n=7 if lod==0 else 3;P=np.zeros((n,n,3))
        for i in range(n):
            for j in range(n):
                u=i/(n-1)*2-1;v=j/(n-1);lift=.22*abs(u)**3*(1-v)
                if sd<2:P[i,j]=(tx+u*(ex+(1.35-ex)*v),(1-v)*ey*(1 if sd==0 else -1),e0+G(v)*rz+lift)
                else:P[i,j]=(tx+(1.35+(ex-1.35)*(1-v))*(1 if sd==2 else -1),u*(1-v)*ey,e0+G(v)*rz+lift)
        uv=np.stack([(P[...,0] if sd<2 else P[...,1])/1.5,np.repeat(np.linspace(1.7,0,n)[None],n,0)],-1);m.grid(P,5,(.62,.64,.68),uv=uv,flip=sd in(0,3));m.grid(P-np.array([0,0,.1]),1,(.5,.45,.4),flip=sd not in(0,3))
    m.box((tx,0,e0+rz+.02),(3.1,.26,.24),5,(.5,.5,.54),ch=ch)
    # 돛대
    for mx,mh,wb,wt,rk in((5.6,12.5,5.2,4.4,.02),(-7.6,10.6,4.6,3.9,-.03)):
        m.tube([(mx,0,zl),(mx+rk*mh*.5,0,zl+mh*.5),(mx+rk*mh,0,zl+mh)],[.24,.2,.12],1,(.9,.82,.7),n=10 if lod==0 else 5);m.box((mx,0,zd+.35),(.9,.9,.7),1,DK,ch=ch)
        sail(m,mx,zd+2.1,zl+mh-.5,wb,wt,(.98,.9,.78),2,6 if lod<2 else 2,lod)
        if lod==0:
            for sd in(1,-1):m.tube([(mx+rk*mh,0,zl+mh-.4),(mx-2.6,sd*4.4,zd+1.2)],.028,6,DK,n=4,cap=False);m.tube([(mx+rk*mh,0,zl+mh-.4),(mx+2.4,sd*4.2,zd+1.2)],.022,6,DK,n=4,cap=False)
    if lod<2:
        for x in(-8.2,-5.9,-.2,2.,4.2,6.4):
            for sd in(1,-1):cannon(m,x+.36,sd*3.75,zd,sd,1.)
        for y in(-1.6,1.6):cannon(m,9.9,y*1.1,zd,0,1.12,ax=1)
    # 북
    if lod==0:
        m.tube([(.3,-1.,zd+1.),(.3,.0,zd+1.)],.55,7,(.62,.16,.12),n=14);m.lathe((.3,-1.02,zd+1.),[(.54,0),(.0,.02)],7,(1.3,1.2,1.),n=14,R=rot(0,0,math.pi/2));m.box((.3,-.5,zd+.3),(.9,.9,.5),1,DK)
        for q in range(9):m.lathe((np.random.uniform(-10.5,-9),np.random.uniform(-2.4,2.4),zd),[(.0,.62),(.2,.62),(.26,.3),(.2,0)],1,DK,n=8)
        for x,y in((3.2,.8),(3.7,.7),(3.4,1.3),(7.5,-.9)):m.box((x,y,zd+.25),(.7,.5,.5),0,LT,rot(np.random.rand()),ch=.02)
    # 깃발
    if flagship:
        flag(m,tx-2.6,0,zd+1.2,8.6,3.0,3.0,FQ['su'],(1,1,1),.07,nx=10);flag(m,-10.8,2.6,zd,7.2,2.5,2.5,FQ['cho'],(1,1,1),.055,nx=9)
    cs2=[(.82,.62,.3),(.26,.36,.52),(.62,.24,.19),(.9,.88,.82)]
    if lod<2:
        for i,(x,y) in enumerate(((11.2,3.2),(11.2,-3.2),(-11.9,3.2),(-11.9,-3.2),(4,4.85),(4,-4.85),(-5.6,4.85),(-5.6,-4.85))):flag(m,x,y,zd+1.2,2.9,1.25,.95,FQ['plain'],cs2[i%4] if not flagship else (.64,.22,.17),.03,nx=6)
    return m
def shipJ(lod,L,B,Bw,cab,oars,kind,sheds=1):
    """일본 군선: 뾰족한 이물(미요시), 긴 널 몇 장으로 짠 선체, 위에 방패 두른 상자형 야구라"""
    m=MB();ch=.025 if lod==0 else 0;seg=.9 if lod==0 else 0;h=L/2
    dr=.85 if kind=='small' else 1.3;fb=.75 if kind=='small' else (1.2 if kind=='seki' else 1.7)
    X0['f']=lambda t,z,L_:h*(t*.84+(.17*max(0,(z+dr)/(fb+dr))**.9*max(t,0)**6 if t>0 else -.1*max(0,(z+dr)/(fb+dr))*abs(t)**6))
    def st(t):
        a=abs(t);sheer=(1.0*L/22*a**3 if t>0 else .85*L/22*a**3);w=(1-max(t,0)**3.2)*(1-.3*max(-t,0)**2.5);w=max(w,.03);bt=B/2*w;zb=-dr+.75*dr*a**4;zt=fb+sheer;kn=B/2*.36*w;o=[]
        for q in(0,.5,1):o.append((kn*q,zb+.02*q))
        for q in(.33,.66,1):o.append((kn+(bt*.86-kn)*q,zb+(zt-zb)*.45*q))
        for q in(.33,.66,1):o.append((bt*.86+(bt*.14)*q,zb+(zt-zb)*(.45+.55*q)))
        return o
    tint=(.72,.62,.5) if kind!='ata' else (.6,.52,.44);P=hull(m,L,st,23 if lod==0 else 11,tint=tint)
    stem=[(p[0]+.06,0,p[2]) for p in P[-1][2:]]+[(P[-1][-1][0]+.55*L/22,0,P[-1][-1][2]+.75*L/22)];m.tube(stem,[.13*L/22+.03]*len(stem),1,DK,n=6)
    if lod==0:
        for k in(5,8):
            for sd in(1,-1):m.tube([(p[0],sd*(p[1]+.01),p[2]) for p in P[:,k]],[.06]*23,1,DK,n=5,cap=False)
    xa,xb=-h*.76,h*.52;zd=fb+.35;hw=Bw/2
    m.grid(np.array([[(x,-B/2*.92+B*.92*k/4,fb+.1) for k in range(5)] for x in np.linspace(-h*.8,h*.6,9)]),0,(.9,.8,.66),uv=np.array([[(x/TILE,k*.4) for k in range(5)] for x in np.linspace(-h*.8,h*.6,9)]))
    if lod<2:
        xs=np.linspace(xa+.6,xb-.6,oars)
        for i in range(oars):
            for sd in(1,-1):oar(m,xs[i],sd*hw*.94,zd+.1 if kind!='small' else fb+.25,sd,4.6 if kind!='ata' else 6.2,n=4 if lod==0 else 3,ang=.4 if kind!='ata' else .46)
    if kind=='small':
        for x in np.linspace(xa,xb,5):m.box((x,0,fb+.12),(.2,B,.1),1,DK)
        for x in(xa+.3,xb-.5):flag(m,x,0,fb,2.6,.45,1.7,FQ['stripe'],(1,1,1),.03,nx=4)
        if lod==0:
            for i in range(6):
                for sd in(1,-1):m.box((xa+1+i*1.1,sd*B*.47,fb+.5),(1.,.05,.75),6,W,rot(0,0,sd*.12))
        return m
    # 야구라
    def pan(x1,y1,x2,y2,z1,z2,holes,lay=0,tn=(.86,.74,.58),pw=1.25):
        d=np.array([x2-x1,y2-y1]);ln=np.linalg.norm(d);d/=ln;R=rot(math.atan2(d[1],d[0]));n=max(1,round(ln/pw));w=ln/n;nrm_=np.array([d[1],-d[0]])
        for i in range(n):
            c=np.array([x1,y1])+d*(i+.5)*w;tt=np.array(tn)*(.82+.32*np.random.rand());m.box((c[0],c[1],(z1+z2)/2),(w-.05,.07,z2-z1),lay,tt,R,seg=seg,off=(i*.4,i*.23))
            if holes and lod==0:q=c+nrm_*.045;m.box((q[0],q[1],z1+(z2-z1)*.58),(.16,.05,.22),7,(.05,.05,.05),R)
            if lod<2:q=np.array([x1,y1])+d*i*w;m.box((q[0],q[1],(z1+z2)/2),(.11,.13,z2-z1+.12),1,DK,R)
        c=(np.array([x1,y1])+np.array([x2,y2]))/2
        for z in(z1,z2):m.box((c[0],c[1],z),(ln+.16,.16,.13),1,DK,R,ch=ch)
    H1=1.75;zt=zd+.25+H1;z1=zd+.25
    for a,b in(((xb,-hw*.8),(xb,hw*.8)),((xb,hw*.8),(xb-1.4,hw)),((xb-1.4,hw),(xa,hw)),((xa,hw),(xa,-hw)),((xa,-hw),(xb-1.4,-hw)),((xb-1.4,-hw),(xb,-hw*.8))):pan(*a,*b,z1,zt+.75,True)
    for x in np.arange(xa+.3,xb,1.3 if lod==0 else 2.6):m.box((x,0,z1-.08),(.18,Bw+.2,.18),1,DK)
    xs=np.linspace(xa,xb,9);m.grid(np.array([[(x,-hw*.97+Bw*.97*k/4,zt-.35) for k in range(5)] for x in xs]),0,(1.,.9,.74),uv=np.array([[(x/TILE,k*.45) for k in range(5)] for x in xs]));zdk=zt-.35
    if kind=='ata':
        for q,(a0,a1,w2,hh,z) in enumerate(((-9.5,5.2,hw*.78,2.1,zdk),(-6.2,-1.2,hw*.52,2.0,zdk+2.6))):
            for a,b in(((a1,-w2),(a1,w2)),((a1,w2),(a0,w2)),((a0,w2),(a0,-w2)),((a0,-w2),(a1,-w2))):pan(*a,*b,z,z+hh,True,0,(.8,.68,.54) if q==0 else (1.25,1.2,1.1),1.4)
            if q==0:m.box(((a0+a1)/2,0,z+hh+.05),(a1-a0+.3,w2*2+.3,.14),0,(.95,.86,.7),seg=seg)
            else:
                c=(a0+a1)/2;e=(a1-a0)/2+.9;f=w2+.9
                for sd in range(4):
                    n=5 if lod==0 else 3;Pp=np.zeros((n,n,3))
                    for i in range(n):
                        for j in range(n):
                            u=i/(n-1)*2-1;v=j/(n-1);l=.15*abs(u)**3*(1-v)
                            Pp[i,j]=(c+u*(e+(1.4-e)*v),(1-v)*f*(1 if sd==0 else -1),z+hh+v**1.2*1.5+l) if sd<2 else (c+(1.4+(e-1.4)*(1-v))*(1 if sd==2 else -1),u*(1-v)*f,z+hh+v**1.2*1.5+l)
                    m.grid(Pp,5,(.62,.62,.66),flip=sd in(0,3),uv=np.stack([(Pp[...,0] if sd<2 else Pp[...,1])/1.5,np.repeat(np.linspace(1.7,0,n)[None],n,0)],-1));m.grid(Pp-np.array([0,0,.09]),1,DK,flip=sd not in(0,3))
    else:
        c=xa+2.6;m.box((c,0,zdk+.75),(3.2,Bw*.55,1.5),0,(.8,.7,.56),ch=ch,seg=seg)
        for sd in(1,-1):
            R=rot(0,0,-sd*.38);m.box((c,sd*Bw*.17,zdk+1.72),(3.7,Bw*.4,.1),5,(.8,.72,.6),R,seg=seg)
    mx=h*.1 if kind=='seki' else h*.26;mh=9.2 if kind=='seki' else 13.5
    m.tube([(mx,0,fb),(mx,0,fb+mh)],[.17*L/22,.1*L/22],1,(.95,.84,.66),n=8 if lod==0 else 5)
    ww=5.4 if kind=='seki' else 8.;sail(m,mx,zdk+2.2,fb+mh-.35,ww,ww,(1.0,.96,.88),9,1 if lod<2 else 0,lod,belly=.75)
    if lod==0:
        for sd in(1,-1):m.tube([(mx,0,fb+mh-.3),(mx-3.4,sd*hw,zt+.7)],.022,6,DK,n=4,cap=False);m.tube([(mx,0,fb+mh-.3),(mx+3.,sd*hw*.9,zt+.7)],.022,6,DK,n=4,cap=False)
        m.box((-h*.86,0,fb*.4),(1.,.12,2.6),0,DK,rot(0,-.25))
    if lod<2:
        nf=3 if kind=='seki' else 5
        for i in range(nf):
            for sd in(1,-1):flag(m,xa+.5+i*(xb-xa-1.4)/(nf-1),sd*(hw+.02),zt+.4,3.1,.55,2.1,FQ['stripe'] if i%2 else FQ['mon'],(1,1,1),.028,nx=4,yaw=math.pi)
    return m
def civil(lod=0):
    m=MB();h=5.5;X0['f']=lambda t,z,L:t*(4.6+.45*(z+.5))
    def st(t):
        a=abs(t);b=1.05*(1-.35*a**2.4);tw=1.7*(1-.32*a**2.5);zb=-.5+.55*a**3;zt=.65+.6*a**2.6;return [(b*q,zb) for q in(0,.5,1)]+[(b+(tw-b)*q**.8,zb+(zt-zb)*q) for q in(.33,.66,1)]
    hull(m,11,st,15 if lod==0 else 9,tint=(.8,.72,.6));m.grid(np.array([[(x,-1.35+2.7*k/3,.3) for k in range(4)] for x in np.linspace(-4,4,6)]),0,W)
    for x in(-3,-1,1.2,3.2):m.box((x,0,.62),(.18,3.2,.14),1,DK)
    m.tube([(.6,0,0),(.6,0,6.4)],[.11,.06],1,W,n=6);sail(m,.6,1.6,6.1,3.1,2.7,(.95,.84,.68),2,4,lod)
    if lod<2:oar(m,-4.6,.5,1.,1,4.8,.5);[m.box((np.random.uniform(-3,3),np.random.uniform(-.8,.8),.55),(.6,.5,.45),6,W,rot(np.random.rand())) for _ in range(5)]
    return m
# ---------------- 사람 ----------------
def J(**k):
    b=dict(hip=(0,0,.92),ch=(.02,0,1.36),nk=(.03,0,1.5),hd=(.05,0,1.65),kl=(.08,.13,.5),kr=(-.02,-.13,.5),fl=(.06,.14,.05),fr=(-.12,-.15,.05),el=(.05,.3,1.16),er=(.05,-.3,1.16),hl=(.2,.26,.95),hr=(.2,-.26,.95));b.update(k);return {q:np.array(v,float) for q,v in b.items()}
def person(m,at,yaw,side,A,B,prop,lod,pal):
    R=rot(yaw);at=np.array(at,float);f=lambda P:P@R.T+at;T=lambda j,ks:[f(j[k]) for k in ks];n=(7,5,4)[lod];m.an=(4,*at)
    coat,trim,leg,hat=pal
    def limb(ks,r,tint,layer=3):m.tube(T(A,ks),r,layer,tint,n=n,cap=lod==0,ptsB=T(B,ks))
    dn=np.array([0,0,1.])
    if lod==2:
        t3=lambda j:[f((j['fl']+j['fr'])/2),f(j['hip']),f(j['ch']),f(j['nk'])];m.tube(t3(A),[.13,.17,.24,.08],3,np.array(trim)*.5+np.array(coat)*.5,n=4,cap=False,ptsB=t3(B))
        c={'jeon':(.17,.16,.17),'helm':(.32,.3,.3),'jin':(.17,.14,.13),'kabu':(.5,.12,.09),'sat':(.9,.78,.52)}.get(hat,(.8,.78,.7));m.lathe(f(A['hd']),[(.09,-.12),(.1,.0),(.2 if hat!='band' else .11,.03),(0,.2)],7,c,n=4,cB=f(B['hd']));m.an=(0,0,0,0);return
    for s_ in'lr':
        limb(('hip','k'+s_,'f'+s_),[.12,.095,.055],leg);limb(('ch','e'+s_,'h'+s_),[.095,.075,.055],coat)
        if lod==0:
            for J_,ii in((A,0),):m.tube([f(J_['f'+s_]+[-.05,0,0]),f(J_['f'+s_]+[.17,0,-.015])],[.06,.05],7,INK,n=5,ptsB=[f(B['f'+s_]+[-.05,0,0]),f(B['f'+s_]+[.17,0,-.015])])
            m.tube([f(A['h'+s_]),f(A['h'+s_]+[.06,0,0])],[.05,.04],7,(.86,.62,.46),n=5,ptsB=[f(B['h'+s_]),f(B['h'+s_]+[.06,0,0])])
    tor=lambda j:[f(j['hip']-dn*(.34 if side=='j' else .16)),f(j['hip']),f(j['hip']*.45+j['ch']*.55),f(j['ch']),f(j['nk'])]
    m.tube(tor(A),[.25,.17,.185,.19,.07] if side=='j' else [.23,.165,.2,.2,.07],3 if side=='j' else 7,trim,n=n+1,cap=False,ptsB=tor(B))
    if lod<2:m.tube([f(A['hip']-dn*.03),f(A['hip']+dn*.06)],.19,3,INK if side=='j' else (.8,.74,.6),n=n+1,cap=False,ptsB=[f(B['hip']-dn*.03),f(B['hip']+dn*.06)])
    hd=[(.0,-.13),(.07,-.11),(.1,-.02),(.1,.06),(.06,.13),(.0,.15)] if lod==0 else [(.05,-.12),(.1,0),(.0,.14)]
    m.lathe(f(A['hd']),hd,7,(.86,.63,.47),n=n+1,cB=f(B['hd']))
    if hat=='jeon':pr=[(.27,.035),(.19,.05),(.125,.06),(.12,.15),(.07,.22),(0,.23)];c=(.17,.16,.17)
    elif hat=='helm':pr=[(.19,-.03),(.135,.03),(.12,.13),(.05,.22),(.015,.24),(.01,.42)];c=(.32,.3,.3)
    elif hat=='jin':pr=[(.25,.02),(.17,.085),(.08,.155),(.0,.18)];c=(.17,.14,.13)
    elif hat=='kabu':pr=[(.2,-.06),(.14,.04),(.12,.13),(.05,.2),(0,.21)];c=(.5,.12,.09)
    elif hat=='sat':pr=[(.3,-.01),(.16,.08),(.0,.2)];c=(.9,.78,.52)
    else:pr=[(.105,.03),(.11,.1),(.05,.16),(0,.17)];c=(.9,.88,.82) if side=='j' else (.7,.68,.6)
    m.lathe(f(A['hd']),pr,7,c,n=n+(3 if lod==0 else 1),cB=f(B['hd']))
    if lod==0 and pr[0][0]>.2:m.lathe(f(A['hd'])-[0,0,.004],[(.05,pr[0][1]+.02),(pr[0][0],pr[0][1])],7,np.array(c)*.6,n=n+3,cB=f(B['hd'])-[0,0,.004])
    if side=='w' and lod<2 and prop!='row' and hat=='jin':
        a=A['ch']+[-.2,0,0];b=B['ch']+[-.2,0,0];m.tube([f(a),f(a+[-.05,0,1.05])],.014,1,DK,n=3,cap=False,ptsB=[f(b),f(b+[-.05,0,1.05])])
        g=lambda j:np.array([[f(j+[-.05,y,1.03]) , f(j+[-.05,y,.55])] for y in(0,-.28)]);ga=g(a);gb=g(b)
        for q in(0,1):m.add(ga.reshape(-1,3),np.tile(R@[1 if q else -1,0,0],(4,1)),[[0,0],[0,1],[1,0],[1,1]],[[0,1,2],[2,1,3]] if q else [[2,1,0],[3,1,2]],3,(.7,.16,.12) if (at[0]*7)%2<1 else (.92,.9,.84),gb.reshape(-1,3))
    def pt(a,b,r,l,t,nn=4):m.tube([f(np.array(p,float)) for p in a],r,l,t,n=nn,cap=lod==0,ptsB=[f(np.array(p,float)) for p in b])
    if prop=='bow':
        def bw(j,pull):h=j['hl'];return [h+[.02-.18-pull*.1,0,.62-pull*.06],h+[.08,0,.36],h+[.02,0,0],h+[.08,0,-.36],h+[.02-.18-pull*.1,0,-.62+pull*.06]]
        pt(bw(A,0),bw(B,1),.016,1,(.5,.3,.18),4)
        if lod==0:
            sA,sB=bw(A,0),bw(B,1);pt([sA[0],(sA[0]+sA[4])/2,sA[4]],[sB[0],B['hr'],sB[4]],.005,7,(.9,.9,.8),3);pt([A['hr'],A['hr']+[.7,0,0]],[B['hr'],B['hl']+[.1,0,0]],.009,1,LT,3);pt([(-.2,-.1,1.),(-.12,-.05,1.5)],[(-.2,-.1,1.),(-.12,-.05,1.5)],.07,7,(.3,.14,.1),5)
    if prop=='gun':
        g=lambda j:[j['hr']+[-.12,.03,-.02],j['hr']+[.12,.05,.03],j['hl']+[.55,-.0,.04]];pt(g(A),g(B),[.045,.03,.02],1,DK,5)
    if prop=='spear':g=lambda j:[j['hr']+(j['hr']-j['hl'])*1.6,j['hl']+(j['hl']-j['hr'])*5.];pt(g(A),g(B),.017,1,DK,4);g2=lambda j:[j['hl']+(j['hl']-j['hr'])*5.,j['hl']+(j['hl']-j['hr'])*5.8];pt(g2(A),g2(B),[.03,.004],4,(2.6,2.6,2.6),4)
    if prop=='sword':g=lambda j:[j['hr'],j['hr']+[.35,.0,.55]];g3=lambda j:[j['hr'],j['hr']+[.62,.05,-.12]];pt(g(A),g3(B),[.02,.008],4,(2.9,2.9,2.9),4)
    if prop=='stick':g=lambda j:[j['hr'],j['hr']+[.42,0,.1]];pt(g(A),g(B),.022,1,LT,4)
    if prop=='ram':g=lambda j:[j['hr']+[-.4,0,.05],j['hl']+[.7,0,-.1]];pt(g(A),g(B),.025,1,LT,4)
    m.an=(0,0,0,0)
PO=dict(
 bow=(J(hl=(.42,.12,1.2),el=(.25,.26,1.25),hr=(.3,.02,1.15),er=(.1,-.24,1.16)),J(hl=(.62,.12,1.5),el=(.34,.2,1.42),hr=(-.02,-.12,1.52),er=(-.26,-.3,1.5),fl=(.22,.14,.05),kl=(.16,.14,.5))),
 gun=(J(hl=(.42,.02,1.14),hr=(.1,-.14,1.08),er=(-.1,-.3,1.1)),J(hl=(.52,.0,1.5),el=(.28,.2,1.25),hr=(.17,-.1,1.47),er=(-.08,-.32,1.32),hd=(.08,-.03,1.63),fl=(.25,.14,.05),kl=(.2,.14,.5))),
 spear=(J(hl=(.34,.05,1.2),hr=(.02,-.22,1.02)),J(ch=(.16,0,1.3),nk=(.2,0,1.44),hd=(.24,0,1.58),hl=(.66,.02,1.22),el=(.4,.18,1.2),hr=(.34,-.18,1.12),er=(.1,-.3,1.14),fl=(.36,.14,.05),kl=(.32,.14,.48))),
 sword=(J(hr=(.2,-.2,1.3),er=(.02,-.34,1.18)),J(hr=(.5,-.02,1.12),er=(.26,-.24,1.2),ch=(.12,0,1.32),nk=(.15,0,1.46),hd=(.19,0,1.6),fl=(.3,.14,.05),kl=(.26,.14,.5))),
 cmd=(J(hr=(.12,-.24,1.02),er=(-.02,-.32,1.18),hl=(.1,.24,1.),el=(-.04,.33,1.18)),J(hr=(.62,-.16,1.5),er=(.34,-.24,1.42),hl=(.08,.24,1.),el=(-.04,.33,1.18))),
 drum=(J(hr=(.36,-.12,1.5),er=(.16,-.32,1.3),hl=(.42,.12,1.1),el=(.2,.3,1.12)),J(hr=(.46,-.1,1.05),er=(.22,-.3,1.14),hl=(.34,.12,1.52),el=(.16,.32,1.3))),
 ram=(J(ch=(.1,0,1.3),hd=(.18,0,1.58),nk=(.14,0,1.44),hl=(.42,.1,1.1),hr=(.18,-.14,1.1)),J(ch=(.24,0,1.24),nk=(.3,0,1.37),hd=(.36,0,1.5),hl=(.74,.08,1.02),el=(.5,.22,1.08),hr=(.46,-.12,1.04),er=(.26,-.28,1.06),fl=(.36,.14,.05),kl=(.34,.14,.5))),
 row=(J(ch=(.2,0,1.28),nk=(.26,0,1.42),hd=(.32,0,1.55),hl=(.6,.1,1.05),hr=(.6,-.1,1.05),el=(.42,.26,1.08),er=(.42,-.26,1.08)),J(ch=(-.1,0,1.34),nk=(-.1,0,1.48),hd=(-.08,0,1.63),hl=(.3,.1,1.12),hr=(.3,-.1,1.12),el=(.05,.3,1.12),er=(.05,-.3,1.12))),
 civ=(J(),J(hd=(.07,.03,1.62),hl=(.3,.18,1.2))))
K1=((.86,.85,.82),(.2,.24,.33),(.84,.83,.8),'jeon');K2=((.27,.36,.5),(.26,.34,.48),(.84,.83,.8),'jeon');K3=((.62,.15,.12),(.36,.12,.1),(.3,.28,.28),'helm');K4=((.86,.84,.8),(.84,.82,.76),(.8,.78,.72),'band')
W1=((.2,.2,.27),(.13,.12,.13),(.24,.24,.3),'jin');W2=((.32,.22,.16),(.4,.11,.09),(.2,.2,.24),'jin');W3=((.2,.14,.12),(.52,.12,.09),(.24,.2,.2),'kabu');W4=((.72,.62,.48),(.6,.5,.4),(.5,.45,.4),'band')
C1=((.92,.9,.85),(.92,.9,.85),(.88,.86,.8),'sat')
def crew(kind,lod):
    m=MB();m.posB=True;r=np.random.default_rng(3);P=lambda *a:person(m,*a)
    def go(at,yaw,side,pose,pal,prop=None):person(m,at,yaw,side,*PO[pose],prop if prop is not None else pose,lod,pal)
    if kind=='panok':
        zd=3.75
        for x in np.arange(-9.4,8.6,1.1):
            for sd in(1,-1):
                near=min(abs(x-q-.36) for q in(-8.2,-5.9,-.2,2.,4.2,6.4))
                if near>.62:go((x+r.uniform(-.1,.1),sd*(4.02+r.uniform(-.12,.05)),zd),sd*math.pi/2+r.uniform(-.2,.2),'j','bow',K1 if r.random()<.6 else K2)
        for x in(-8.2,-5.9,-.2,2.,4.2,6.4):
            for sd in(1,-1):go((x+.95,sd*2.75,zd),sd*math.pi/2+r.uniform(-.1,.3),'j','ram',K2);go((x-.35,sd*2.55,zd),sd*1.2,'j','sword' if 0 else 'ram',K4)
        for y in(-2.9,-.7,.7,2.9):go((10.4,y,zd),0,'j','bow',K1)
        go((-3.0,.1,zd+1.33),0,'j','cmd',K3,'sword' if 0 else 'cmd');go((-4.4,1.2,zd+1.33),.2,'j','cmd',K2);go((-4.4,-1.2,zd+1.33),-.2,'j','spear',K2);go((.35,-1.62,zd),math.pi/2,'j','drum',K4,'stick')
        for x,y in((-1.6+.4,2.5),(7.9,.3),(1.3,.9)):go((x,y,zd),r.uniform(-1,1),'j','sword',K3)
    if kind=='seki':
        zd=3.2-.0;zdk=1.2+.35+.25+1.75-.35
        for x in np.linspace(-6.6,4.4,9):
            for sd in(1,-1):go((x+r.uniform(-.2,.2),sd*2.02,zdk),sd*math.pi/2+r.uniform(-.3,.3),'w','gun' if r.random()<.62 else 'bow',W1 if r.random()<.6 else W2)
        for i in range(9):go((r.uniform(-3.5,4.6),r.uniform(-1.1,1.1),zdk),r.uniform(-.8,.8),'w','spear' if r.random()<.6 else 'sword',W2 if r.random()<.6 else W1)
        for y in(-1.2,0,1.2):go((5.2,y,zdk),0,'w','gun',W1)
        go((.2,.4,zdk),0,'w','cmd',W3)
    if kind=='ata':
        zdk=1.7+.35+.25+1.75-.35
        for x in np.linspace(-11,7.2,13):
            for sd in(1,-1):go((x,sd*4.4,zdk),sd*math.pi/2+r.uniform(-.3,.3),'w','gun' if r.random()<.7 else 'bow',W1 if r.random()<.6 else W2)
        for i in range(14):go((r.uniform(-9,4.6),r.uniform(-3,3),zdk+2.24),r.uniform(-.9,.9),'w',['spear','sword','gun'][int(r.random()*3)],W2 if r.random()<.6 else W1)
        go((1.5,0,zdk+2.24),0,'w','cmd',W3)
        for y in(-3,-1,1,3):go((7.9,y,zdk),0,'w','gun',W1)
    if kind=='small':
        for x in np.linspace(-3.4,2.4,6):
            for sd in(1,-1):go((x,sd*.7,.85),0,'w','row' if x<1 else 'gun',W4 if x<1 else W1)
        go((3.2,0,.85),0,'w','sword',W2)
    if kind=='civil':
        for i in range(7):go((r.uniform(-3.4,3.4),r.uniform(-.9,.9),.32),r.uniform(-3,3),'c','civ',C1 if i%2 else K4)
        go((-4.2,.3,.5),0,'c','row',C1)
    return m
if __name__=='__main__':
    import multiprocessing as mp
    jobs=[]
    for l in(0,1,2):
        jobs+=[('panok',l),('flag',l),('seki',l),('ata',l),('small',l),('civil',l)]
        jobs+=[('c_'+k,l) for k in('panok','seki','ata','small','civil')]
    def run(j):
        k,l=j;np.random.seed(hash(k)%1000 if 0 else len(k)*7+l)
        if k[:2]=='c_':m=crew(k[2:],l);d=m.done(0)
        else:
            m={'panok':lambda:panok(l),'flag':lambda:panok(l,True),'seki':lambda:shipJ(l,22,4.6,5.0,1,15,'seki'),'ata':lambda:shipJ(l,34,9.6,10.6,1,18,'ata'),'small':lambda:shipJ(l,12,2.8,2.8,0,6,'small'),'civil':lambda:civil(l)}[k]();d=m.done((40,24,16)[l])
        b,h=pack(d);return (k+str(l),b,h)
    with mp.Pool(4) as p:R=p.map(run,jobs,1)
    head={};body=b''
    for n,b,h in R:h['o']=len(body);head[n]=h;body+=b+b'\0'*(-len(b)%4);print(n,h['v'],h['i']//3)
    hj=json.dumps(head).encode();hj+=b' '*(-len(hj)%4);raw=len(hj).to_bytes(4,'little')+hj+body;g=gzip.compress(raw,9);open(R+'assets/models.bin','wb').write(g);print(len(raw),len(g))
