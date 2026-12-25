#!/usr/bin/env python3
"""Run inside the video folder after "render.js film" and "render.js cover".
Opens the video on cover.jpg (0.8 s, the last 0.2 s fading into the film) so apps can use it as the thumbnail.
Everything else moves 0.8 s later and the same length is kept, so the last 0.8 s of the film must be a still ending.
The result is made in with-cover/, and the film without the cover is left as it was."""
import json, os, re, shutil, subprocess, sys, tempfile
P = os.getcwd(); H = P + '/with-cover'; S = os.path.dirname(os.path.realpath(__file__)); D = .8
C = json.load(open('video.json')); L = json.load(open('lines.json')); fps = C.get('fps', 60)
N = round(C['seconds'] * fps); K = round(D * fps); F = round(.2 * fps)
end = max((l['at'] + l['say'][1] - l['say'][0] for l in L if l.get('say')), default=0)
if end + D > C['seconds'] - .2: sys.exit(f'FIX the voice ends at {end:.2f}: leave at least 1 s after it')
T = tempfile.gettempdir()
# the same folder name render.js and finish.js use for frames
frames = lambda d: os.path.join(T, 'reel-' + re.sub(r'\W+', '-', d, flags=re.A)[-80:])
A, B = frames(P), frames(H)
have = sorted(f for f in os.listdir(A) if f.endswith('.jpg')) if os.path.isdir(A) else []
if len(have) != N or have[0] != '00000.jpg': sys.exit(f'FIX {len(have)} frames drawn, {N} needed: run render.js film')
os.makedirs(H + '/voice', exist_ok=True); os.makedirs(B, exist_ok=True)
for i in range(N):
    d = f'{B}/{i:05d}.jpg'
    if os.path.lexists(d): os.remove(d)
    if i >= K: os.link(f'{A}/{i-K:05d}.jpg', d)
still = lambda f: ['-loop', '1', '-framerate', str(fps), '-t', str(D), '-i', f]
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *still('cover.jpg'), *still(A + '/00000.jpg'), '-filter_complex',
  f"[0]scale=1080:1920,format=yuvj444p[a];[1]scale=1080:1920,format=yuvj444p[b];[a][b]blend=all_expr='A+(B-A)*clip((N-{K-F})/{F},0,1)'",
  '-frames:v', str(K), '-q:v', '2', '-start_number', '0', B + '/%05d.jpg'], check=True)
C['name'] += '-cover'; C['sounds'] = [[s[0], s[1] + D, min(C['seconds'], s[2] + D)] for s in C.get('sounds', [])]
for l in L: l['at'] = round(l['at'] + D, 2)
json.dump(C, open(H + '/video.json', 'w')); json.dump(L, open(H + '/lines.json', 'w'), ensure_ascii=False)
shutil.copy('voice/voice.f32', H + '/voice/voice.f32')
for a in (['sound.js', 'build'], ['finish.js']): subprocess.run(['node', f'{S}/{a[0]}', *a[1:]], cwd=H, check=True)
