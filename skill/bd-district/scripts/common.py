"""Shared helpers. REPO is found from this file, so the skill works through its symlink too."""
import json,os,re,urllib.request
REPO=os.path.realpath(os.path.join(os.path.dirname(os.path.realpath(__file__)),'..','..','..'))
CACHE=os.path.expanduser('~/.cache/bd-districts')
UA={'User-Agent':'DistrictSiteBuilder/1.0'}      # generic on purpose: no personal details in requests
def fetch(u,t=40): return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=t).read()
def districts():
    s=open(f'{REPO}/districts.js',encoding='utf8').read(); o=[]
    for l in s.splitlines():
        m=re.match(r'\{s:"([^"]+)",n:\["([^"]+)","([^"]+)"\],v:"(\w+)"(.*)\}',l)
        if m:
            g=re.search(r'g:"([^"]+)"',m[5]); o.append(dict(s=m[1],en=m[2],bn=m[3],v=m[4],g=g[1] if g else m[2],ready='ready:1' in m[5]))
    return o
OLD={'chittagong':'chattogram','comilla':'cumilla','jessore':'jashore','bogra':'bogura','barisal':'barishal','nawabganj':'chapainawabganj','maulvibazar':'moulvibazar','netrakona':'netrokona','jhalokati':'jhalokathi','coxsbazar':'coxs-bazar'}
def find(name):
    k=lambda t:re.sub('[^a-z\u0980-\u09ff-]','',t.lower())
    n=k(name); n=OLD.get(n.replace('-',''),n)
    for d in districts():
        if n in(d['s'],k(d['en']),k(d['bn'])): return d
    raise SystemExit(f'No district called {name!r}. Names are in districts.js')
def geo(a):
    os.makedirs(CACHE,exist_ok=True); f=f'{CACHE}/adm{a}.json'
    if not os.path.exists(f):
        b=fetch(f'https://github.com/wmgeolab/geoBoundaries/raw/main/releaseData/gbOpen/BGD/ADM{a}/geoBoundaries-BGD-ADM{a}_simplified.geojson',120); json.loads(b); open(f,'wb').write(b)
    return json.load(open(f))['features']
