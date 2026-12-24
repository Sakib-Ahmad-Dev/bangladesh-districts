#!/usr/bin/env python3
"""Find and fetch openly licensed photos from Wikimedia Commons.
photos.py search <district> "query" ["query" ...]   list results, add them to work/<slug>/found.json
photos.py show   <district> 3 7 12                  full description, date, place and categories: read before choosing
photos.py get    <district> 3 7 12                  download to work/<slug>/src/003.jpg and print ready CREDITS lines
Requests are paced; Commons answers 429 when rushed."""
import json,os,re,sys,time,urllib.parse
from common import *
cmd,d,args=sys.argv[1],find(sys.argv[2]),sys.argv[3:]
W=f'{REPO}/work/{d["s"]}'; os.makedirs(W+'/src',exist_ok=True); F=W+'/found.json'
S=json.load(open(F)) if os.path.exists(F) else []
OK=re.compile(r'^(CC0|CC BY( |-SA )|Public domain|CC BY-SA)',re.I)
txt=lambda s:re.sub(r'\s+',' ',re.sub('<.*?>','',str(s or ''))).strip()
def api(**k):
    u='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(dict(action='query',format='json',**k))
    for t in(4,8,15,0):
        try:
            r=json.loads(fetch(u))
            if 'error' not in r: return r
            e=r['error']['info']
        except Exception as x: e=x
        if t: time.sleep(t)
    raise RuntimeError(e)
if cmd=='search':
    have={x['title'] for x in S}
    for q in args:
        try: r=api(generator='search',gsrsearch=q+' filetype:bitmap',gsrnamespace=6,gsrlimit=30,prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=1920)
        except Exception as e: print('##',q,'FAILED, search it again later:',e); continue
        print('##',q)
        for p in sorted(r.get('query',{}).get('pages',{}).values(),key=lambda p:p['index']):
            i=p['imageinfo'][0]; m=i['extmetadata']; v=lambda k:txt(m.get(k,{}).get('value'))
            if p['title'] in have or i['width']<900 or not OK.match(v('LicenseShortName')): continue
            have.add(p['title']); S.append(dict(title=p['title'],w=i['width'],h=i['height'],lic=v('LicenseShortName'),by=v('Artist'),desc=v('ImageDescription'),date=v('DateTimeOriginal'),cats=v('Categories'),gps=[v('GPSLatitude'),v('GPSLongitude')],url=i.get('thumburl') or i['url'],page=i['descriptionurl']))
            print(f'{len(S)-1:3} {p["title"][5:80]} | {i["width"]}x{i["height"]} | {v("LicenseShortName")} | {v("ImageDescription")[:90]}')
        time.sleep(1.2)
    json.dump(S,open(F,'w'),ensure_ascii=False)
elif cmd=='show':
    for i in map(int,args): x=S[i]; print(i,json.dumps({k:x[k] for k in('title','desc','date','gps','cats','by','lic','page')},ensure_ascii=False,indent=1))
elif cmd=='get':
    for i in map(int,args):
        x=S[i]; f=f'{W}/src/{i:03}.jpg'
        for t in range(3):
            if os.path.exists(f): break
            try: open(f+'.part','wb').write(fetch(x['url'])); os.replace(f+'.part',f)
            except Exception as e: print(i,e,'- waiting'); time.sleep(6*(t+1))
        time.sleep(.8); print(f'{i:03}.jpg',' '+json.dumps([re.sub(r'\.\w+$','',x['title'][5:]),x['by'],x['lic'],x['page']],ensure_ascii=False)+',')
