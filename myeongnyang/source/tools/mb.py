# 모형 짜는 도구. x=뱃머리, y=왼쪽(좌현), z=위. 1단위=1m
import bpy
import numpy as np,struct,math
from mathutils import Vector
from mathutils.bvhtree import BVHTree
TILE=2.4
class MB:
    def __init__(s):s.V=[];s.N=[];s.U=[];s.L=[];s.T=[];s.A=[];s.B=[];s.F=[];s.n=0;s.an=(0,0,0,0);s.posB=False
    def add(s,v,n,u,f,layer,tint,vb=None):
        v=np.asarray(v,float);k=len(v);s.V.append(v);s.N.append(np.asarray(n,float));s.U.append(np.asarray(u,float));s.L.append(np.full(k,layer));s.T.append(np.tile(np.asarray(tint,float),(k,1)));s.A.append(np.tile(np.asarray(s.an,float),(k,1)));s.B.append(np.asarray(v if vb is None else vb,float));s.F.append(np.asarray(f,int)+s.n);s.n+=k
    def grid(s,P,layer,tint=(1,1,1),uv=None,flip=False,smooth=True):
        """P[i][j] 점 격자"""
        P=np.asarray(P,float);a,b=P.shape[:2]
        if uv is None:
            du=np.linalg.norm(np.diff(P,axis=0),axis=-1).mean(1);dv=np.linalg.norm(np.diff(P,axis=1),axis=-1).mean(0)
            U=np.concatenate([[0],np.cumsum(du)])/TILE;W=np.concatenate([[0],np.cumsum(dv)])/TILE;uv=np.stack(np.meshgrid(U,W,indexing='ij'),-1)
        if smooth:
            gi=np.gradient(P,axis=0) if a>1 else 0;gj=np.gradient(P,axis=1);N=np.cross(gi,gj)*(-1 if flip else 1);N/=np.maximum(np.linalg.norm(N,axis=-1,keepdims=True),1e-9)
            f=[]
            for i in range(a-1):
                for j in range(b-1):
                    q=[i*b+j,(i+1)*b+j,(i+1)*b+j+1,i*b+j+1]
                    if flip:q=q[::-1]
                    f+=[[q[0],q[1],q[2]],[q[0],q[2],q[3]]]
            s.add(P.reshape(-1,3),N.reshape(-1,3),uv.reshape(-1,2),f,layer,tint)
        else:
            for i in range(a-1):
                for j in range(b-1):
                    q=np.array([P[i,j],P[i+1,j],P[i+1,j+1],P[i,j+1]]);w=np.array([uv[i,j],uv[i+1,j],uv[i+1,j+1],uv[i,j+1]])
                    if flip:q=q[::-1];w=w[::-1]
                    n=np.cross(q[1]-q[0],q[2]-q[0])+np.cross(q[2]-q[0],q[3]-q[0]);n/=max(np.linalg.norm(n),1e-9);s.add(q,np.tile(n,(4,1)),w,[[0,1,2],[0,2,3]],layer,tint)
    def box(s,c,d,layer=1,tint=(1,1,1),R=None,ch=0,seg=0,off=None,skip=()):
        """모깎은 상자. d=전체 크기"""
        c=np.array(c,float);h=np.array(d,float)/2;R=np.eye(3) if R is None else np.asarray(R);ax=int(np.argmax(h));ch=min(ch,h.min()*.45)
        o=np.random.rand(2)*4 if off is None else np.array(off)
        for k in range(3):
            i,j=[(1,2),(2,0),(0,1)][k];ii,jj=i,j
            for sg in(1,-1):
                if (k,sg) in skip:continue
                L=max(h[i],h[j])*2;n=max(1,int(L/seg)) if seg else 1;ni=n if h[i]>=h[j] else 1;nj=n if h[j]>h[i] else 1
                a=np.linspace(-h[i]+ch,h[i]-ch,ni+1);b=np.linspace(-h[j]+ch,h[j]-ch,nj+1);P=np.zeros((ni+1,nj+1,3));P[...,i]=a[:,None];P[...,j]=b[None];P[...,k]=sg*h[k]
                # 결은 긴 쪽으로
                gi=(ax==i) or (ax==k and h[i]>=h[j]);uu,vv=(P[...,i],P[...,j]) if gi else (P[...,j],P[...,i]);uv=np.stack([uu,vv],-1)/TILE+o+k*.37
                n0=np.zeros(3);n0[k]=sg;Q=P@R.T+c;N=np.tile(R@n0,(Q.shape[0]*Q.shape[1],1));f=[]
                for x in range(ni):
                    for y in range(nj):
                        q=[x*(nj+1)+y,(x+1)*(nj+1)+y,(x+1)*(nj+1)+y+1,x*(nj+1)+y+1]
                        if sg<0:q=q[::-1]
                        f+=[[q[0],q[1],q[2]],[q[0],q[2],q[3]]]
                s.add(Q.reshape(-1,3),N,uv.reshape(-1,2),f,layer,tint)
        if ch>0:
            for k in range(3): # k축과 나란한 모서리 4개
                i,j=[(1,2),(2,0),(0,1)][k]
                for si in(1,-1):
                    for sj in(1,-1):
                        p=np.zeros((4,3));p[:,k]=[-h[k]+ch,h[k]-ch,h[k]-ch,-h[k]+ch];p[:2,i]=si*h[i];p[2:,i]=si*(h[i]-ch);p[:2,j]=sj*(h[j]-ch);p[2:,j]=sj*h[j]
                        n0=np.zeros(3);n0[i]=si*.707;n0[j]=sj*.707;f=[[0,1,2],[0,2,3]] if si*sj<0 else [[2,1,0],[3,2,0]]
                        q=p@R.T;nn=np.cross(q[f[0][1]]-q[f[0][0]],q[f[0][2]]-q[f[0][0]])
                        if nn@(R@n0)<0:f=[t[::-1] for t in f]
                        s.add(q+c,np.tile(R@n0,(4,1)),np.stack([p[:,k]/TILE,np.array([0,0,1,1])*ch/TILE*2],-1)+o,f,layer,np.array(tint)*1.08)
    def tube(s,pts,rad,layer=1,tint=(1,1,1),n=8,cap=True,ptsB=None,us=1.):
        pts=np.asarray(pts,float);m=len(pts);rad=np.broadcast_to(np.asarray(rad,float).reshape(-1,1) if np.ndim(rad)==1 else rad,(m,1)) if np.ndim(rad)<2 else np.asarray(rad)
        def ring(pts):
            T=np.gradient(pts,axis=0);T/=np.maximum(np.linalg.norm(T,axis=1,keepdims=True),1e-9);ref=np.array([0,0,1.]) if abs(T[0,2])<.9 else np.array([1.,0,0]);A=np.cross(T,ref);A/=np.maximum(np.linalg.norm(A,axis=1,keepdims=True),1e-9);B=np.cross(T,A)
            t=np.linspace(0,2*np.pi,n+1);D=A[:,None]*np.cos(t)[None,:,None]+B[:,None]*np.sin(t)[None,:,None];return pts[:,None]+D*rad[:,:,None] if rad.shape[1]==1 else pts[:,None]+A[:,None]*np.cos(t)[None,:,None]*rad[:,:1,None]+B[:,None]*np.sin(t)[None,:,None]*rad[:,1:,None],D,T
        P,D,T=ring(pts);PB=ring(np.asarray(ptsB,float))[0] if ptsB is not None else P
        L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(pts,axis=0),axis=1))])/TILE*us;uv=np.stack(np.meshgrid(L,np.linspace(0,1,n+1)*max(.1,2*np.pi*rad.mean()/TILE),indexing='ij'),-1)+np.random.rand(2)
        f=[]
        for i in range(m-1):
            for j in range(n):a,b,c,d=i*(n+1)+j,(i+1)*(n+1)+j,(i+1)*(n+1)+j+1,i*(n+1)+j+1;f+=[[a,d,c],[a,c,b]]
        p0=P.reshape(-1,3);nn=np.cross(p0[f[0][1]]-p0[f[0][0]],p0[f[0][2]]-p0[f[0][0]])
        if nn@D[0,0]<0:f=[t[::-1] for t in f]
        s.add(p0,D.reshape(-1,3),uv.reshape(-1,2),f,layer,tint,PB.reshape(-1,3))
        if cap:
            for e,sg in((0,-1),(m-1,1)):
                if rad[e].max()<.012:continue
                q=np.concatenate([[pts[e]],P[e,:n]]);qb=np.concatenate([[(np.asarray(ptsB)[e] if ptsB is not None else pts[e])],PB[e,:n]]);nn=T[e]*sg;f=[[0,1+j,1+(j+1)%n] for j in range(n)];c=np.cross(q[1]-q[0],q[2]-q[0])
                if c@nn<0:f=[t[::-1] for t in f]
                s.add(q,np.tile(nn,(n+1,1)),np.random.rand(1,2)+np.concatenate([[[0,0]],D[e,:n,:2]*rad[e].max()/TILE]),f,layer,tint,qb)
    def lathe(s,c,prof,layer,tint,n=10,cB=None,R=None,us=1.):
        """prof: [(반지름,높이)...]"""
        t=np.linspace(0,2*np.pi,n+1);pr=np.asarray(prof,float);P=np.stack([pr[:,None,0]*np.cos(t),pr[:,None,0]*np.sin(t),np.repeat(pr[:,None,1],n+1,1)],-1)
        if R is not None:P=P@np.asarray(R).T
        d=np.gradient(pr,axis=0);nr=np.stack([d[:,None,1]*np.cos(t),d[:,None,1]*np.sin(t),np.repeat(-d[:,None,0],n+1,1)],-1);nr/=np.maximum(np.linalg.norm(nr,axis=-1,keepdims=True),1e-9)
        if R is not None:nr=nr@np.asarray(R).T
        f=[]
        for i in range(len(pr)-1):
            for j in range(n):a,b,cc,dd=i*(n+1)+j,(i+1)*(n+1)+j,(i+1)*(n+1)+j+1,i*(n+1)+j+1;f+=[[a,dd,cc],[a,cc,b]]
        uv=np.stack(np.meshgrid(np.linspace(0,1,len(pr)),np.linspace(0,1,n+1),indexing='ij'),-1)*us;c=np.array(c,float)
        s.add((P+c).reshape(-1,3),nr.reshape(-1,3),uv.reshape(-1,2),f,layer,tint,None if cB is None else (P+np.array(cB,float)).reshape(-1,3))
    def done(s,ao=48,dist=3.,floor=None):
        V=np.concatenate(s.V);N=np.nan_to_num(np.concatenate(s.N));N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-6);U=np.concatenate(s.U);L=np.concatenate(s.L);T=np.concatenate(s.T);A=np.concatenate(s.A);B=np.concatenate(s.B);F=np.concatenate(s.F)
        a=np.ones(len(V))
        if ao:
            st=A[:,0]==0;ok=st[F].all(1);bv=BVHTree.FromPolygons([tuple(v) for v in V],[tuple(map(int,f)) for f in F[ok]]);r=np.random.default_rng(1);D=r.normal(size=(ao,3));D/=np.linalg.norm(D,axis=1,keepdims=True)
            ce=V[F].mean(1);fo=np.zeros(len(V),int);fo[F[:,0]]=np.arange(len(F));fo[F[:,1]]=np.arange(len(F));fo[F[:,2]]=np.arange(len(F));dv=ce[fo]-V;dl=np.linalg.norm(dv,axis=1,keepdims=True);VO=V+dv*np.minimum(1,.42/np.maximum(dl,1e-6))*.75
            for i in range(len(V)):
                n=N[i];o=Vector(VO[i]+n*.035);h=0;w=0
                for d in D:
                    q=d@n
                    if q<0:d=-d;q=-q
                    w+=q
                    if bv.ray_cast(o,Vector(d),dist)[0] is not None:h+=q
                a[i]=1-h/max(w,1e-6)
        return dict(V=V,N=N,U=U,L=L,T=T,A=A,B=B,F=F,ao=a,hasB=s.posB)
def rot(z=0,y=0,x=0):
    c,s=math.cos,math.sin;Z=np.array([[c(z),-s(z),0],[s(z),c(z),0],[0,0,1]]);Y=np.array([[c(y),0,s(y)],[0,1,0],[-s(y),0,c(y)]]);X=np.array([[1,0,0],[0,c(x),-s(x)],[0,s(x),c(x)]]);return Z@Y@X
Q=400. # 1/400 m 단위 int16
def pack(d):
    """three 좌표(x, z, -y)로 바꿔 압축"""
    n=len(d['V']);S=lambda P:np.stack([P[:,0],P[:,2],-P[:,1]],1);q=lambda P:np.clip(np.round(P*Q),-32767,32767).astype('<i2')
    p4=np.concatenate([q(S(d['V'])),np.round(d['ao']*32767).astype('<i2')[:,None]],1);A=d['A'];a4=np.concatenate([np.round(A[:,:1]).astype('<i2'),q(np.stack([A[:,1],A[:,3],-A[:,2]],1))],1)
    nn=np.concatenate([np.round(S(d['N'])*127).clip(-127,127),d['L'][:,None]],1).astype('i1');tt=np.concatenate([np.clip(d['T']*160,0,255),np.zeros((n,1))],1).astype('u1');uv=np.round(np.clip(d['U'],-30,30)*1000).astype('<i2')
    out=[p4,a4,nn,tt,uv]+([np.concatenate([q(S(d['B'])),np.zeros((n,1),'<i2')],1)] if d['hasB'] else []);ix=d['F'].astype('<u4').ravel()
    return b''.join(o.astype(o.dtype).tobytes() for o in out)+ix.tobytes(),dict(v=n,i=len(ix),b=int(d['hasB']))
