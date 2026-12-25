---
name: bd-district-video
description: Make the 60-second vertical video (reel, short, TikTok, story) of one Bangladesh district from its page in the Bangladesh Districts collection, with the Bangla voice text for Sabbir, real photos, captions, music, a thumbnail inside the video and the post caption, all from just the district's name. Use this whenever the user wants a video, reel, shorts, voice text, thumbnail or social post for a district ("Sylhet er video banao", "video for Tangail", "next district video", "make vertical video like Kurigram"), or hands over the voice MP3 for one, even if they do not mention the skill. For a video of any other website use website-reel-video; for the district's page itself use bd-district.
---

# Video of one district

The user gives a district name. You hand back a 60-second 1080x1920 video ready to post, a cover and a caption. The only thing they do is record the voice.

This skill holds what is special about districts. The tools and the general method are in the **website-reel-video** skill: read its `SKILL.md` first and follow it, with the points below on top. `R` is that skill's folder, `S` is this one. `REPO` is two levels above this skill's real path: `cd "$(realpath S)/../.." && pwd`.

**There are two kinds of district page.** Look for `scenes.js` in the district's folder:

- **It is there: a film page** (Sunamganj, Bandarban, Satkhira, Kurigram, Chapainawabganj). Start from `S/example/reel.html`.
- **It is not there: a page with a form of its own** (Sylhet and later ones). Each is built differently. Start from `S/example/reel-page.html`, and read "A page with a form of its own" in step 3.

`S/example/` is the finished Kurigram video: `script.txt`, `lines.json`, `reel.html`, `cover.html`, `caption.txt`. The script, cover and caption are the model for every district, except the script's ending, which is now shorter (step 2). `reel-page.html` shows how to drive a page like Sylhet's, with stand-in words. The finished Sylhet video (2026-12-26) was made from it; if `REPO/work/video-sylhet/reel.html` is on this computer, look there too: it adds full-screen photographs that move slowly (`PIC`). Change the example that fits; do not begin from nothing. About Kurigram's `reel.html`: its scene times and picture names belong to Kurigram only. It has an empty stretch from 49.4 to 52.2 seconds, where the old language part was cut: a fourth district scene goes in before the phone guide, and the later times move to close the gap.

## Before anything else

- The district must be `ready:1` in `REPO/districts.js`. If it is not, say so and offer to build the page first with bd-district.
- Work in `REPO/work/video-<slug>/`. If the folder exists, this is an edit or the voice has arrived: look inside before making anything.

## 1. Choose the scenes, checking the pictures first

Read the district's `content.js`, `index.html`, `scenes.js` or `page.js`, and `REPO/work/<slug>/notes.md` if it is there. Pick the signature thing and 4 to 6 other scenes.

**Settle the real picture for every scene before writing its line.** The user refused a drawing in the Kurigram video ("art bridge doesn't make sense, please add a real image"), and by then the voice was recorded, so a line had to be cut. For each scene:

- Use a real photograph from that district, never a drawing, and never a photo of another place standing in for it.
- Anything marked `draw:` in `content.js`, drawn by `art:` in `scenes.js`, or with আঁকা in its caption, is a drawing (Sylhet's hatkora, for one). Look for a real photo: `python3 REPO/skill/bd-district/scripts/photos.py search <district> "..."`, under Bangla, English and local names, and on Openverse.
- Use only photos whose licence allows it (Wikimedia Commons, Openverse). News photos and government sites are "all rights reserved": do not use them. If the user has their own photo or the owner's permission, use that.
- No real photo: choose another subject that has one, and write the line about that.

## 2. Voice text and plan

Show a short table (seconds, picture, spoken line) and the full voice text in one copyable block, 480 to 570 Bangla characters, one paragraph per scene. The pattern that worked:

1. A question only this district answers: "কোন জেলায় বর্ষায় চলে নৌকা, আর শীতে একই পথে ঘোড়ার গাড়ি?"
2. The name, and one striking fact.
3. The signature thing, in two or three short sentences.
4. Four to six scenes, one small human story each. One of them can be a quick, useful or surprising fact instead: a food, a craft, a famous person, a festival, the best month to go.
5. One short ending, about 80 characters and 6 seconds of speech: "কখন যাবেন, কীভাবে যাবেন, সব এক পাতায়। লিংক নিচে। আপনার বাড়ি <district>-এর কোন উপজেলায়?" with the district's name in its natural form (সিলেটের, কুড়িগ্রামের). "কমেন্টে লিখে যান" is written on the screen, not spoken.

The user asked for this shorter ending on 2026-12-26, in place of the two longer paragraphs in the Kurigram example, and wanted the time spent on the district: add one or two more short facts instead. So the phone guide is brief too, about 5 seconds, and the address with the map takes the last 8 or 9. A subject the whole country knows the district for (Shahjalal in Sylhet) goes near the start, right after the name.

Do not say or show that the site is in Bangla and English, and do not show the two language versions side by side. The user dropped that part after the Satkhira video (2026-12-26): those 4 seconds are worth more as one more thing about the district.

Every fact comes from the page. Spell numbers as words. Read it aloud in your head: it should sound like a person from there talking.

Then the recording steps from website-reel-video (voice **Sabbir - Natural Bengali Narrator**), and the full path of the folder for the MP3: `REPO/work/video-<slug>/voice/`. Never ask for, use or save an ElevenLabs key; if one is pasted, say to delete it.

After the user's yes, build the picture while they record.

## 3. Build the picture

    bash R/scripts/new.sh REPO/work/video-<slug>

Copy the example that fits the page (`reel.html` or `reel-page.html`) over the template's `reel.html`, then set the page, colours, scene times and pictures.

**A page with a form of its own**

    node S/scripts/sections.js <slug>

It photographs every part of the page at the video's size, writes the id to scroll to above each, and lists the things that can be typed in, dragged or tapped and the parts that hold a drawing. The district's row in `REPO/skill/bd-district/references/forms.json` says what the form is. The video should show that form: it is what makes this district unlike the last one.

- **Open on the page's strongest object**, full screen, with its own words hidden (Sylhet: the name in Nagri letters filled with a tea garden).
- **Use the tool.** If the page lets a visitor do something, let the video do it while Sabbir says it: a name typed letter by letter (`type()` in the example), a slider moved from `t` in `extra`. It is the best reason to visit.
- Scroll to ids, never to pixel numbers: `stop('cha',from,to)`. Where sheets stick, the id is on an empty mark before the sheet. `stop()` also moves the picture slowly closer, so that it never looks dead. Never make a slow drift out of scrolling: pages scroll in whole pixels and it stutters (finish.js reports it as jumps).
- A part hidden with `hide` leaves a hole. Close it with `css`, so that the subject sits below the caption and fills the screen.
- Plain light colour: dark caption (`"look":"ink"` in `lines.json`) and no dark fade (`PLATE` in the example). Subject at the top: `"low ink"`, caption under it. White captions only on photographs and dark colour.
- A clock or anything else that reads the time of day: put `"clock":"2026-12-26T10:09:00+06:00"` in `video.json`. Without it each stretch of the video shows a different time. The month the page opens on follows it too.
- A list whose items open in place closes on a second tap. End the clicks at time 0 with the first one open, as the example does.
- `MORE` in the example names upazilas that are newer than the map data; the note under the page's own map tells which. Take them out of or add them to the list for each district.
- Colours and the big face come from the district's `theme.css`, not from the last video.

**A film page**

- One scene unit of the film is `U=672` pixels of scroll. `film([seconds, scene time], …)` turns the times in `scenes.js` into scrolling. Aim at the middle of a scene, where its shade and slide have finished.
- Full-screen scenes hide `.bar,.rail,.say,.hint,.skip`, because the caption takes the place of the page's own words.

**Both kinds**

- The months' pictures load late, so click all months and places once at time 0 and set the picture's opacity from `t`, as the example does.
- The picture must match the exact words: a horse when he says horse, not a buffalo cart.
- Keep captions off faces. A dark fade at the top of the picture helps.
- A small tag names each real place.
- The end: the address, then the district's own map lighting up one upazila at a time with its name beside it, because the last line asks "কোন উপজেলায়?". Check that every upazila is there.

Look at the stills, in the scenes and in the changes between them.

## 4. Put the voice on

The user often saves the MP3 in another place, such as an older video's `voice/` folder or Downloads. If yours is empty, look for a recent `ElevenLabs_*.mp3` before saying it has not arrived, and copy it rather than moving it.

Follow website-reel-video for `cuts`, `say`, `at` and `build`. If a line has to go later, remove it from `lines.json` and move the scenes; the rest of the recording still works, so nobody has to record again.

## 5. Cover, thumbnail and final files

The thumbnail's job is to bring people to the site, so it must look like a website at a glance. The user approved this design on 2026-12-26 after refusing a plain photo cover, a map cover ("website thing not clear") and a plain blue background ("weird"). Every district uses it, so the videos look like one series:

- a real photo of the district's own land filling the background, never a flat colour, with the district's name huge in yellow over its darkened top
- a white bar with a globe and a tapping hand: "৬৪ জেলা, এক ওয়েবসাইট", with a big red ৬৪. No link on the cover
- the district's real page open on a phone
- four real photos in circles, two on each side, each with a short label

Copy `S/example/cover.html` over the template's and change only `SLUG`, `PICS` and `BG` at the top. The name comes from `districts.js`, and long names and labels shrink to fit by themselves. For `PICS`:

- four different real photos, bright and simple enough to read in a small circle; not the picture already on the phone, not a drawing
- labels of one or two short words, naming exactly what the photo shows
- zoom and position so that the subject fills the circle

For `BG`, one scenery photo that says where this is (kash grass on a char, hills, haor, mango garden):

- bright, simple and of one main colour, so the phone and circles stand out; dark river and sunset photos failed for Kurigram
- not a picture already on the phone or in a circle, and no people or buildings that the phone would cut
- tall enough to stay sharp when it fills the screen; try two or three side by side and choose by looking

Look at `cover-check.jpg`: nothing cut, no circle over the phone's words. It must still be clear at 250 pixels wide, which is how YouTube shows it.

    node R/scripts/render.js film
    node R/scripts/render.js cover
    python3 R/scripts/cover_first.py

The last one gives the file to post: `with-cover/<name>-cover-calm.mp4`, opening on the cover. Make only this one, with calm music; the user does not want two versions. Look at `with-cover/every-second.jpg`.

## 6. Hand over

- Copy the finished video and cover to the user's own Videos folder, one folder per district, and give only these paths. They asked for this on 2026-12-26, because files inside `work/` are hard to find:

      D="$HOME/Videos/Bangladesh Districts/<District>"; mkdir -p "$D"
      cp with-cover/<name>-cover-calm.mp4 "$D/<District> video.mp4"
      cp cover.jpg "$D/<District> cover.jpg"

  Only these two files go there; working files stay in `work/`. After a later change, first move the old pair into `$D/old/`, then copy the new one, so the folder always shows the latest.
- Three texts, always, each in its own copyable block, saved together as `caption.txt` in the work folder. `example/caption.txt` shows the tone, but it is one older text with the link inside.
  1. **Title**: the opening question and the district's name, under 100 characters, with #Shorts.
  2. **Description, without the link**: two or three short lines, "লিংক প্রথম কমেন্টে", the upazila question, photo credits, 4 or 5 hashtags.
  3. **First comment, with the link**: the full `https://bangladeshdistricts.pages.dev/<slug>/`, one line on what is there, and the upazila question. Remind them to pin it.
  Credit any photo you added that is not in the page's own credits, or whose licence asks for a name.
- How to pick the thumbnail: Facebook and Instagram "Edit cover", TikTok "Edit cover", YouTube Shorts the pencil before posting, and choose the first frame.
- What you did not check: you cannot hear, and it was not tried on a real phone. Ask them to listen with headphones.

Never post anything. Voices and videos stay out of git. When asked to change one thing, change only that and keep the previous version in a folder of its own.
