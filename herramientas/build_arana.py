# Trama de papel araña: telarañas en relieve que se repiten sin costura.
import math, random
random.seed(11); T=120.0
C=[(22,26),(78,14),(104,62),(54,66),(16,92),(82,104)]
def near(p):
    b=min(((p[0]-c[0]-dx*T)**2+(p[1]-c[1]-dy*T)**2,i,dx,dy) for i,c in enumerate(C) for dx in(-1,0,1) for dy in(-1,0,1)); return b[1:]
segs=[]
for i,c in enumerate(C):
    n=random.randint(13,17); a0=random.random()*6.28
    sp=[]
    for j in range(n):
        a=a0+2*math.pi*(j+random.uniform(-.28,.28))/n
        r=0
        while near((c[0]+(r+.6)*math.cos(a),c[1]+(r+.6)*math.sin(a)))==(i,0,0) and r<60: r+=.6
        sp.append((a,r+random.uniform(0,2.5)))
    pt=lambda a,r:(c[0]+r*math.cos(a),c[1]+r*math.sin(a))
    r0=random.uniform(2.4,3.4)
    for a,r in sp: segs.append([pt(a,r0),pt(a+random.uniform(-.03,.03),r)])
    rr=r0; k=0
    while rr<46:
        for j in range(n):
            a,R=sp[j]; b,Q=sp[(j+1)%n]
            q1=rr*random.uniform(.95,1.05); q2=rr*random.uniform(.95,1.05)
            if q1<R and q2<Q and random.random()>.13*(k>1):
                m=(a+(b if b>a else b+2*math.pi))/2
                segs.append([pt(a,q1),pt(m,min(q1,q2)*(.9 if k else .97)),pt(b,q2)])
        rr+=random.uniform(2.2,4.6)+k*.35; k+=1
for _ in range(90):
    x,y=random.uniform(0,T),random.uniform(0,T); a=random.random()*6.28; l=random.uniform(2,6)
    segs.append([(x,y),(x+l*math.cos(a),y+l*math.sin(a))])
f=lambda v:('%.1f'%v).rstrip('0').rstrip('.')
d=[]
for s in segs:
    xs=[p[0] for p in s]; ys=[p[1] for p in s]
    for dx in(-T,0,T):
        for dy in(-T,0,T):
            if max(xs)+dx>-1 and min(xs)+dx<T+1 and max(ys)+dy>-1 and min(ys)+dy<T+1:
                q=[(x+dx,y+dy) for x,y in s]
                d.append('M%s,%s'%(f(q[0][0]),f(q[0][1]))+(('L%s,%s'%(f(q[1][0]),f(q[1][1]))) if len(q)==2 else 'Q%s,%s %s,%s'%(f(q[1][0]),f(q[1][1]),f(q[2][0]),f(q[2][1]))))
s=''.join(d); print(len(segs),len(s)//1024,'KB')
open('web/arana.js','w').write('// Trama de papel araña (mosaico de 120 × 120). Se genera con build_arana.py.\nconst ARANA='+repr(s)+';\n')
