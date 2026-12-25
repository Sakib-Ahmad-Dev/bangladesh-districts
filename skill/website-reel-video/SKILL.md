---
name: website-reel-video
description: Make a finished vertical (9:16) promo video, reel, short or story of a website or web app from its real pages, with voice timing, on-screen words, original music, a cover picture and a post caption. The user records the voice in ElevenLabs; everything else is done here. Use this whenever the user wants a video, reel, shorts, promo, ad or demo video of a site or project ("ei project er video banao", "make a reel for this site", "60 second video", "social media video", "next video with Sabbir"), wants a cover/thumbnail or caption for such a video, or hands over a voice MP3 to put on one, even if they do not mention the skill.
---

# Website reel video

The user names a project; you hand back a video ready to post, with a cover and a caption. The only thing you need from them is the voice file. The picture is the real site, driven frame by frame, so it is sharp and never lags.

`S` is this skill's folder. It needs macOS, Chrome, ffmpeg and node. Work in `<project>/work/video-<name>/`; the folder keeps itself out of git, because voices and videos must not be pushed.

## Steps

### 1. Look at the site, then plan

Open the pages and find: what the site is in one sentence, its most striking picture or moment, and 3 or 4 things worth showing. Then give the user a short table (seconds, picture, spoken line) and wait for a yes: the voice is recorded from it, so changing it later costs them credits.

A shape that worked for 60 seconds:

| Seconds | Picture | Purpose |
|---|---|---|
| 0-4 | the most striking scene, full screen, with a question | stops the scrolling |
| 4-11 | home page on a phone, then the main pages together | says what this is |
| 11-44 | the best scenes, full screen, one short story each | makes them care |
| 44-55 | using the site on phone and computer | shows it is useful |
| 55-60 | the address, big, and one natural question | gives them something to do |

Spoken words should fill about 40 of 60 seconds, roughly 540 Bangla characters. The rest breathes with music.

### 2. Write the lines and hand over the voice job

Write as people talk, not as people write. The user rejected the first script for sounding bookish or like AI. "তিনটা জেলা রেডি, চলেন ঘুরে আসি" is right; "আমাদের ওয়েবসাইটে আপনাকে স্বাগতম" is wrong. Spell numbers as words. Use only facts the site itself supports.

Give the whole text in one copyable block, one paragraph per scene (the gaps make cutting easy), with these steps for elevenlabs.io:

1. Open Text to Speech, choose the voice. The user's standing choice is **Sabbir - Natural Bengali Narrator**, unless they name another.
2. Model: the newest Eleven one offered (v4 worked; Multilingual v2 is not for Bangla). Language: Bengali. Do not press Auto-tag: it adds laughs and removes the gaps.
3. Generate, listen for mispronounced names, download the MP3 into the video folder's `voice/` or drop it in the chat.

Do not call the ElevenLabs API or ask for a key: the user does this part, and library voices are blocked there on the free plan. Remind them once, before posting, to check whether their plan allows commercial use.

Do not wait idle: build the picture while they record.

### 3. Build the picture

    bash S/scripts/new.sh <project>/work/video-<name>

Then, inside that folder:

- `video.json`: `site` is a folder of finished pages (relative path), or an address such as `http://localhost:3000` or the live site. Also name, seconds, music, and quiet place sounds: `["bees",0,4]`, `["water",22,28]`, `["birds",20,22]`. If a page shows the time of day (a clock, "open now"), add `"clock":"2026-12-26T10:09:00+06:00"`, or parts of the video will show different times.
- `lines.json`: each caption, with `at` (when it is spoken), `say` (null until the voice comes) and optionally `show` [from,to] and `look` (`big` for a name, `mid` for the last line). Captions use the spoken words exactly.
- `reel.html`: colours and fonts from the site, then the list of shots. A shot is a page plus `look` (`full`, `phone`, `desktop`), `from`, `to`, `scroll`, `act` (clicks at a time), `hide` (selectors to remove, such as menus in a full-screen scene), `move:t=>({x,y,s,r})` for special framing, and `live:1` for pages animated by the clock rather than by scrolling. The notes at the top of `scripts/kit.js` and in the file explain the rest.

`S/example/` holds the finished Bangladesh districts video: `lines.json` for the rhythm, `reel.html` for how three phones, zooms and a map were staged (it uses an older engine, so borrow ideas, not code), and `cover.html`.

    node S/scripts/render.js stills 0 2.5 4 7 ...

Look at every sheet it makes. Pick times in the middle of scenes **and** inside the changes between them. Fix: words over busy parts, empty or half-loaded pages, cut heads, two things fighting for attention, menus left over a scene, a place that is wrongly named.

### 4. Put the voice on

    node S/scripts/sound.js cuts "voice/<file>.mp3"

This lists each spoken piece. Match pieces to lines in order, using length as the guide (Bangla runs about 14 characters a second), and write `say` [from,to]. A comma inside a line often makes two pieces. Set `at` so each line lands on its picture; if a line is longer than its scene, stretch the scene, never speed up the voice. Then:

    node S/scripts/sound.js build

Fix every FIX. It mixes the voice with the `calm` tune (guitar, piano, flute), which is original, played on the Mac's own sampled instruments, and ducks under the voice. **Make one video, with calm music**: the user chose calm and does not want two versions to pick from. A `folk` tune (sitar, guitar, hand drums) exists for when they ask for it by name: set `music` to `["folk"]` in `video.json`. They rejected purely computer-made sounds.

### 5. Render and check

    node S/scripts/render.js film
    node S/scripts/finish.js

About 90 seconds for a minute of video. After changing one stretch, redraw only that: `render.js film 44 55`. finish.js looks for jumps, stillness and wrong loudness. Fix every FIX, then look at `every-second.jpg`.

A jump at an exact share of the length usually means something on screen depends on what came before instead of on the time alone, because several browsers each draw their own part. Make it depend on `t`, or draw with one worker: `render.js film 0 60 1`.

You cannot hear. Say so, and ask the user to listen with headphones for timing, names and music.

### 6. Cover and caption

Edit `cover.html`, run `node S/scripts/render.js cover`, look at `cover-check.jpg`. **The cover is about the whole site, not the video's opening story**: the user turned down a honeycomb cover for a 64-district site. The opening stops people; the cover says what it is. Few, huge words, readable at the small size.

**The cover also goes inside the video**, as its first 0.8 seconds, so people see a thumbnail on every app:

    python3 S/scripts/cover_first.py

It makes `with-cover/<name>-cover-calm.mp4` at the same length, with voice, captions and music moved together. Leave at least 1 second of still ending after the last word. This is the file to hand over.

Caption: the opening question, what the site is and which parts are ready, what you find there, the address, a question to answer in comments, 4 or 5 hashtags. Natural spoken Bangla; for both languages, English first. No filler such as "সময় পেলে".

### 7. Hand over

Copy the finished video and cover to `~/Videos/<Project name>/` with plain names (`<Name> video.mp4`, `<Name> cover.jpg`) and give those paths; working files stay in the work folder. If older ones are there, move them into `old/` inside it first.

Send the one finished video and the cover, give the caption in a copyable block, and say what was not checked (sound by ear, a real phone). Never post anything yourself.

## Learned from this user

- Show the plan before building, then build without more questions.
- When they ask to change one thing, change only that and leave the rest identical.
- Show the site's real quality: whole pages, several sections, phone and computer.
- Real photographs only. The user rejected a drawn bridge. If no reusable photo exists, change the subject and its line instead.
- Your own picture element (`<div class="l">`) needs a width and height, or it stays invisible without any error.
- Keys, voices and videos never go into git.
- Give full file paths; they have trouble finding hidden folders.
