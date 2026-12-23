import os as _o;R=_o.path.dirname(_o.path.dirname(_o.path.abspath(__file__)))+'/'
# 땅과 물길 자료: 지난판의 지형(Copernicus GLO-30 가공)과 단위 조류장을 울돌목 최협부 기준 좌표로 다시 자름
import numpy as np,json
from scipy.ndimage import map_coordinates,gaussian_filter,distance_transform_edt
h=np.load(R+'../h.npy');rec=np.load(R+'../rec.npy');uv=np.load(R+'../uv.npy')
h=h.copy();m=rec>0;h[m]=np.minimum(h[m],-.8)
nx,nz=-109681.2,379775.1
def samp(half,cell,src,ox,oz,c,order=3,pre=None):
    n=int(2*half/cell)+1;g=-half+np.arange(n)*cell;X,Z=np.meshgrid(g+nx,g+nz);return map_coordinates(src,[(Z-oz)/c,(X-ox)/c],order=order,mode='nearest')
near=samp(5120,20,h,-124300,365300,20)          # 513^2
hf=gaussian_filter(h,3.5);far=samp(20480,160,np.where(h>0,hf,h),-124300,365300,20,1) # 257^2
X=np.arange(257)*160-20480+nx;Z=X-nx+nz
out=(X<-124300)|(X>-82400);far[:,out]=-20;far[(Z<365300)|(Z>410200)]=-20
F=np.stack([samp(5120,40,uv[...,k],-120690,368760,30,1) for k in(0,1)],-1) #257^2
enc=lambda a:np.clip((a+60)/.02,0,65535).astype('<u2')
buf=enc(near).tobytes()+enc(far).tobytes()+np.clip(F*24000,-32767,32767).astype('<i2').tobytes()
import gzip;open(R+'assets/land.bin','wb').write(gzip.compress(buf,9));print(near.shape,far.shape,F.shape,len(gzip.compress(buf,9)),near.max(),far.max(),np.abs(F).max())
