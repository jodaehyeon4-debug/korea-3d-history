# 쓰는 글자만 남긴 글꼴(송명, 본고딕: SIL OFL)
import glob,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.merge import Merger
t=''.join(open(f,encoding='utf8').read() for f in glob.glob(R+'src/*.*'));ch={ord(c) for c in t if ord(c)>31}|set(range(32,127))
def mk(files,out):
    import os,tempfile
    got=set();parts=[]
    for f in sorted(files):
        F=TTFont(f)
        if 'fvar' in F:
            from fontTools.varLib.instancer import instantiateVariableFont as iv
            cm=ch&set(F.getBestCmap())
            if not cm-got:continue
            F=iv(F,{'wght':500})
        need=(ch&set(F.getBestCmap()))-got
        if not need:continue
        o=subset.Options();o.layout_features=['kern'];o.hinting=False;o.notdef_outline=True;o.glyph_names=False;s=subset.Subsetter(o);s.populate(unicodes=need);s.subset(F);got|=need;F.flavor=None;p=tempfile.mktemp('.ttf');F.save(p);parts.append(p)
    M=Merger() if len(parts)>1 else None
    if M:
        from fontTools.merge import Options as MO
        F=Merger(MO(drop_tables=['vmtx','vhea','GSUB','GPOS','GDEF','STAT','HVAR','VVAR','MVAR','avar','BASE'])).merge(parts)
    else:F=TTFont(parts[0])
    F.flavor='woff2';F.save(out);print(out,len(parts),len(got),os.path.getsize(out),'빠짐',[chr(c) for c in ch-got][:20])
N=R+'node_modules/';mk(glob.glob(N+'@fontsource/song-myung/files/*-400-normal.woff2'),R+'dist/mj.woff2')

mk(glob.glob(N+'@fontsource-variable/noto-sans-kr/files/*wght-normal.woff2'),R+'dist/go.woff2')

mk(glob.glob(N+'@fontsource/gowun-batang/files/*latin-700-normal.woff2'),R+'dist/num.woff2')
