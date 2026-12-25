#!/usr/bin/env python3
"""new.py <district>          create <slug>/ with its map and a bare page: the working parts, no look and no layout
   new.py <district> --film   the painted scroll film instead (five of the first six pages have it, so only if the user asks)
Never overwrites an existing district."""
import os,shutil,subprocess,sys
from common import *
A=[a for a in sys.argv[1:] if a!='--film']; H=os.path.dirname(os.path.realpath(__file__))
d=find(A[0]); T=os.path.join(H,'..','template','film' if '--film' in sys.argv else 'page'); O=f'{REPO}/{d["s"]}'
if os.path.exists(O+'/index.html'): raise SystemExit(f'{O} already exists. Edit it instead of starting over.')
os.makedirs(O+'/img',exist_ok=True); os.makedirs(f'{REPO}/work/{d["s"]}/src',exist_ok=True)
for f in os.listdir(T):
    s=open(f'{T}/{f}',encoding='utf8').read()
    for a,b in(('{{EN}}',d['en']),('{{BN}}',d['bn']),('{{SLUG}}',d['s'])): s=s.replace(a,b)
    open(f'{O}/{f}','w',encoding='utf8').write(s)
subprocess.run([sys.executable,os.path.join(H,'map.py'),d['s']],check=True)
print('Created',O)
