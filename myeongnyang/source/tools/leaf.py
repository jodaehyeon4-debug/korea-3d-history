import os as _o;R=_o.path.dirname(_o.path.dirname(_o.path.abspath(__file__)))+'/'
# 솔잎 뭉치와 단풍 뭉치(투명 카드), 나무 배치
import numpy as np
from PIL import Image,ImageDraw
r=np.random.default_rng(4);S=1024;im=Image.new('RGBA',(S*2,S),(0,0,0,0));d=ImageDraw.Draw(im)
for k in range(260): # 솔: 가지 끝마다 바늘 부챗살
    a=r.random()*6.283;q=r.random()**.55*380;cx,cy=512+np.cos(a)*q,512+np.sin(a)*q*.82;sh=.55+.45*k/260
    for n in range(34):
        t=r.random()*6.283;l=r.uniform(40,84);g=sh*r.uniform(.75,1.2);d.line([cx,cy,cx+np.cos(t)*l,cy+np.sin(t)*l],fill=(int(62*g),int(92*g),int(46*g),255),width=4)
for k in range(1500):
    a=r.random()*6.283;q=r.random()**.5*430*(.82+.18*np.sin(a*5+1));cx,cy=S+512+np.cos(a)*q,512+np.sin(a)*q;g=(.5+.5*k/1500)*r.uniform(.8,1.2);s=r.uniform(12,24);t=r.random()*3
    d.polygon([(cx+np.cos(t+b)*s*w,cy+np.sin(t+b)*s*w) for b,w in((0,1.3),(1.1,.7),(2.3,.8),(3.14,1.1),(4,.7),(5.2,.8))],fill=(int(170*g),int(170*g),int(170*g),255))
a=np.array(im.resize((1024,512),Image.LANCZOS)).astype(float);al=a[...,3:]/255
from scipy.ndimage import gaussian_filter # 가장자리 검은 테 없애기
b=np.stack([gaussian_filter(a[...,c]*al[...,0],9) for c in range(3)],-1)/np.maximum(gaussian_filter(al[...,0],9)[...,None],1e-3);a[...,:3]=np.where(al>.9,a[...,:3],b)
Image.fromarray(a.clip(0,255).astype('u1')).save(R+'assets/leaf.webp',quality=86,exact=True)
