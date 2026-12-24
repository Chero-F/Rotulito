# Arma fonts.js: contornos de letras listos para dibujar igual en pantalla y en el PDF.
import io, json, re, itertools, random
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
LOW="abcdefghijklmnopqrstuvwxyzáéíóúüñ"
UP="ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÜÑ"
OTH=" 0123456789.,-'’°ºª/&()!¡¿?:;·+"
def load(p):
    f=TTFont(p); f.flavor=None; b=io.BytesIO(); f.save(b)
    fo=hb.Font(hb.Face(b.getvalue())); return f,fo
def shape(fo,t,feat=None):
    bf=hb.Buffer(); bf.add_str(t); bf.guess_segment_properties(); hb.shape(fo,bf,feat or {})
    return [(fo.glyph_to_string(i.codepoint),i.cluster,p.x_advance,p.x_offset,p.y_offset) for i,p in zip(bf.glyph_infos,bf.glyph_positions)]
def outline(f,g,k):
    gs=f.getGlyphSet(); pen=SVGPathPen(gs,ntos=lambda v:str(int(round(v*k))))
    from fontTools.pens.transformPen import TransformPen
    gs[g].draw(pen); return pen.getCommands()
out={}
def simple(key,p):
    f,fo=load(p); upm=f['head'].unitsPerEm; k=1000/upm; cm=f.getBestCmap()
    G={}; K={}
    chars=[c for c in LOW+UP+OTH if ord(c) in cm]
    for c in chars:
        s=shape(fo,c); G[c]=[round(s[0][2]*k), outline(f,s[0][0],k)]
    for a in chars:
        for b in chars:
            s=shape(fo,a+b)
            if len(s)==2:
                d=round(s[0][2]*k)-G[a][0]
                if abs(d)>14: K[a+b]=d
    o=f['OS/2']; print(key,upm,len(G),len(K),'cap',o.sCapHeight*k,'x',o.sxHeight*k)
    out[key]={'cap':round(o.sCapHeight*k),'x':round(o.sxHeight*k),'g':G,'k':K}
N='node_modules/@fontsource/'
simple('may',N+'grandstander/files/grandstander-latin-800-normal.woff2')
simple('imp',N+'andika/files/andika-latin-700-normal.woff2')
simple('txt',N+'gabarito/files/gabarito-latin-600-normal.woff2')
# --- cursiva: cada letra cambia según la anterior y la siguiente
f,fo=load(N+'playwrite-ar/files/playwrite-ar-latin-400-normal.woff2'); upm=f['head'].unitsPerEm; k=1000/upm; cm=f.getBestCmap()
chars=[c for c in LOW+UP+OTH if ord(c) in cm]
runs={}; rl=[]
def rid(r):
    if r not in runs: runs[r]=len(rl); rl.append(r)
    return runs[r]
def clus(t,i):
    return tuple((g,a,x,y) for g,c,a,x,y in shape(fo,t) if c==i)
import time; t0=time.time()
T={}
for c in chars:
    for p in chars:
        if p==' ': pass
        for n in chars:
            T[c,p,n]=rid(clus(p+c+n,1))
print('runs',len(rl),time.time()-t0)
def classes(sig):
    m={}; cl={}
    for ch in chars:
        cl[ch]=m.setdefault(sig(ch),len(m))
    return cl,len(m)
P,np_=classes(lambda p:tuple(T[c,p,n] for c in chars for n in chars))
Nn,nn=classes(lambda n:tuple(T[c,p,n] for c in chars for p in chars))
print('clases',np_,nn)
rp={}; rn={}
for ch in chars: rp.setdefault(P[ch],ch); rn.setdefault(Nn[ch],ch)
tab={c:[[T[c,rp[i],rn[j]] for j in range(nn)] for i in range(np_)] for c in chars}
# verificación contra el modelado completo
def mine(t):
    s=' '+t+' '; r=[]
    for i in range(1,len(s)-1): r+=list(rl[tab[s[i]][P[s[i-1]]][Nn[s[i+1]]]])
    return r
def ref(t):
    s=shape(fo,' '+t+' '); return [(g,a,x,y) for g,c,a,x,y in s if 1<=c<=len(t)]
names="Valentina Joaquín Benjamín Ñandú Sofía Martina Mateo Bautista Felipe Lautaro Delfina Isabella Emma Olivia Catalina Juana Guadalupe Milagros Francisco Santino Thiago Nicolás Agustín Tomás Lucía Julieta Morena Alma Pilar Renata Zoe Ximena Yanina Wanda Kevin Brisa Ámbar Úrsula Güemes Peña Núñez Ibáñez Echeverría Quiroga Oviedo Rodríguez González Fernández López Martínez Pérez Sánchez Romero Álvarez Torres Ruiz Ramírez Flores Benítez Acosta Medina Herrera Suárez Aguirre Giménez Gutiérrez Pereyra Rojas Molina Castro Ortiz Silva Cabrera Ríos Vázquez Villalba bebe oro vivo".split()
bad=[t for t in names if mine(t)!=ref(t)]
print('nombres distintos',len(bad),bad[:20])
random.seed(1); w=[''.join(random.choice(LOW) for _ in range(6)) for _ in range(800)]
bb=[t for t in w if mine(t)!=ref(t)]; print('azar distintos',len(bb),'/800')
json.dump({'bad':bad},open('chk.json','w'))
import pickle; pickle.dump((tab,P,Nn,rl,chars,k),open('cur.pkl','wb'))
gn={}; 
def gi(g):
    if g not in gn: gn[g]=len(gn)
    return gn[g]
used=set(v for c in chars for r in tab[c] for v in r)
ren={v:i for i,v in enumerate(sorted(used))}
R=[[ [gi(g),round(a*k),round(x*k),round(y*k)] for g,a,x,y in rl[v]] for v in sorted(used)]
G=[outline(f,g,k) for g in gn]
rows={}; RW=[]
def rw(r):
    r=tuple(ren[v] for v in r)
    if r not in rows: rows[r]=len(RW); RW.append(list(r))
    return rows[r]
TT={c:[rw(r) for r in tab[c]] for c in chars}
print('filas',len(RW))
o=f['OS/2']
out['cur']={'cap':round(o.sCapHeight*k),'x':round(o.sxHeight*k),'P':''.join(chr(65+P[c]) for c in chars),'N':''.join(chr(65+Nn[c]) for c in chars),'c':''.join(chars),'np':np_,'nn':nn,'t':TT,'w':RW,'r':R,'g':G}
print('cur cap',out['cur']['cap'],out['cur']['x'],'glifos',len(G))
js='// Letras del kit como contornos (tipografías libres, licencia OFL). Se genera con build_fonts.py.\nconst FONTS='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n'
open('web/fonts.js','w').write(js); print(len(js)//1024,'KB')
