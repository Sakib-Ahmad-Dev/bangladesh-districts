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
    pj,pr,(w,h)=frame(by.values(),640,900); out=[]
    for d in districts(): p,c=path(by[d['g']],pr,4,1); out.append(dict(s=d['s'],d=p,c=c))
    open(f'{REPO}/bangladesh.js','w').write(f"const COUNTRY={{box:'-4 -4 {w+8} {h+8}',shapes:{json.dumps(out,separators=(',',':'))}}};\n"); print(len(out),'districts',os.path.getsize(f'{REPO}/bangladesh.js')//1024,'KB'); sys.exit()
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
