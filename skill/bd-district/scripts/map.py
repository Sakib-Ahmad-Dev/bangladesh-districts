#!/usr/bin/env python3
"""map.py <district>    write <slug>/map.js with its upazila shapes
   map.py --country      write bangladesh.js for the home page
Bangla upazila names already filled in map.js are kept on a re-run."""
import json,math,os,re,sys
from common import *
def rings(g):
    P=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]; return [p[0] for p in P]
def area(q): return sum(q[i][0]*q[i-1][1]-q[i-1][0]*q[i][1] for i in range(len(q)))/2
def cen(q):
    A=area(q) or 1e-9
    return [sum((q[i][k]+q[i-1][k])*(q[i][0]*q[i-1][1]-q[i-1][0]*q[i][1]) for i in range(len(q)))/6/A for k in(0,1)]
def inside(p,R):
    c=False
    for r in R:
        for i in range(len(r)):
            (x1,y1),(x2,y2)=r[i][:2],r[i-1][:2]
            if (y1>p[1])!=(y2>p[1]) and p[0]<(x2-x1)*(p[1]-y1)/(y2-y1)+x1: c=not c
    return c
def path(R,pr,keep,step):
    d='';best=None
    for r in R:
        q=[]
        for p in r:
            a=pr(p); a=tuple(round(round(v/step)*step,1) for v in a)
            if not q or q[-1]!=a: q.append(a)
        if len(q)<4: continue
        A=abs(area(q))
        if best is None or A>best[0]: best=(A,q)
        if A>=keep: d+='M'+'L'.join(f'{x:g} {y:g}' for x,y in q)+'Z'
    if not d: d='M'+'L'.join(f'{x:g} {y:g}' for x,y in best[1])+'Z'
    return d,[round(v) for v in cen(best[1])]
def frame(RR,w,h):
    P=[p for R in RR for r in R for p in r]; x0,x1=min(p[0] for p in P),max(p[0] for p in P); y0,y1=min(p[1] for p in P),max(p[1] for p in P)
    k=math.cos(math.radians((y0+y1)/2)); S=min(w/((x1-x0)*k),h/(y1-y0))
    return [x0,y1,k*S,S],lambda p:((p[0]-x0)*k*S,(y1-p[1])*S),(round((x1-x0)*k*S),round((y1-y0)*S))
D=geo(2)
# Upazilas the boundary data puts in the wrong district. Add here if a map misses one or has a neighbour's.
FORCE={'Naikhongchhari':'bandarban','Zianagar':'pirojpur','Kala Para':'patuakhali'}
if sys.argv[1:]==['--country']:
    by={f['properties']['shapeName']:rings(f['geometry']) for f in D}
    pj,pr,(w,h)=frame(by.values(),640,900); out=[]; spots={}
    def thin(q,t):      # fewer points, no visible change when the home page flies close
        if len(q)<3: return q
        (x1,y1),(x2,y2)=q[0],q[-1]; l=math.hypot(x2-x1,y2-y1) or 1e-9; same=l<1e-6
        m,k=max((math.hypot(x-x1,y-y1) if same else abs((x2-x1)*(y1-y)-(x1-x)*(y2-y1))/l,i) for i,(x,y) in enumerate(q[1:-1],1))
        return thin(q[:k+1],t)[:-1]+thin(q[k:],t) if m>t else [q[0],q[-1]]
    for d in districts():
        R=by[d['g']]; qs=[[tuple(pr(p)) for p in r] for r in R]; qs.sort(key=lambda q:-abs(area(q))); t='';xs=[];ys=[]
        for n,q in enumerate(qs):
            for a in q: spots.setdefault((round(a[0]/1.5),round(a[1]/1.5)),set()).add(d['s'])
            if n and abs(area(q))<.6: continue
            q=[(round(x*10),round(y*10)) for x,y in thin(q,.09)]; x,y=q[0]; t+=f'M{x} {y}l'
            t+=' '.join(f'{b[0]-a[0]} {b[1]-a[1]}' for a,b in zip(q,q[1:]) if a!=b)+'z'; xs+=[a[0] for a in q]; ys+=[a[1] for a in q]
        out.append(dict(s=d['s'],d=t.replace(' -','-'),c=[round(v) for v in cen(qs[0])],b=[min(xs)//10,min(ys)//10,max(xs)//10+1,max(ys)//10+1],a=round(sum(abs(area(q)) for q in qs)*(111.2/pj[3])**2)))
    touch={}
    for v in spots.values():
        for a in v:
            for b in v-{a}: touch.setdefault(a,{}).setdefault(b,0); touch[a][b]+=1
    for o in out: o['n']=[k for k,v in sorted(touch.get(o['s'],{}).items(),key=lambda t:-t[1]) if v>2]
    open(f'{REPO}/bangladesh.js','w').write(f"// Made by map.py --country from geoBoundaries. d: outline in tenths, c: middle, b: box, a: km2, n: neighbours, longest border first\nconst COUNTRY={{w:{w},h:{h},km:{111.2/pj[3]:.4f},shapes:{json.dumps(out,separators=(',',':'))}}};\n"); print(len(out),'districts',os.path.getsize(f'{REPO}/bangladesh.js')//1024,'KB'); sys.exit()
d=find(sys.argv[1]); by={f['properties']['shapeName']:rings(f['geometry']) for f in D}; home=by[d['g']]
xs=[p[0] for r in home for p in r]; ys=[p[1] for r in home for p in r]; mine=[]
for f in geo(3):
    R=rings(f['geometry']); r=max(R,key=len); c=cen(r)
    if not(min(xs)-.1<c[0]<max(xs)+.1 and min(ys)-.1<c[1]<max(ys)+.1): continue
    pts=[c]*25+[[(p[0]*.8+c[0]*.2),(p[1]*.8+c[1]*.2)] for p in r[::max(1,len(r)//40)]]   # centre counts most: the two layers do not match exactly at borders
    n=f['properties']['shapeName']
    if n in FORCE:
        if FORCE[n]==d['s']: mine.append((n,R))
        continue
    share=lambda H:sum(inside(p,H) for p in pts)/len(pts)
    s=share(home)
    if s>.5 or s and s==max(share(H) for H in by.values()): mine.append((f['properties']['shapeName'],R))
pj,pr,(w,h)=frame([R for _,R in mine],820,760)
out=f'{REPO}/{d["s"]}/map.js'; old={}
if os.path.exists(out): old={m['n']:m for m in json.loads(re.search(r'const MAP=(\[.*?\]);\n',open(out,encoding='utf8').read(),re.S)[1])}
M=[]
for n,R in sorted(mine):
    p,c=path(R,pr,6,.5); u=dict(n=n,b=old.get(n,{}).get('b','TODO'),c=c,d=p)
    if 'dy' in old.get(n,{}): u['dy']=old[n]['dy']
    M.append(u)
os.makedirs(os.path.dirname(out),exist_ok=True)
open(out,'w',encoding='utf8').write('// Made by map.py from geoBoundaries. b: Bangla name, dy: move the label down\nconst MAP='+'\n'.join(json.dumps(M,ensure_ascii=False,separators=(',',':')).replace('},{','},\n{').split('\n'))+f';\nconst MAPBOX="-10 -10 {w+20} {h+20}",PROJ={json.dumps([round(v,5) for v in pj])};\n')
print(f'{len(M)} upazilas/thanas:',', '.join(m['n'] for m in M),f'\n{os.path.getsize(out)//1024} KB. Check the count against a current source: old data can miss new upazilas and use old spellings.')
