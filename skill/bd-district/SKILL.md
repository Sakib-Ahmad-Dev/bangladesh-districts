---
name: bd-district
description: Build, extend or fix a website page for any district (জেলা) of Bangladesh in the Bangladesh Districts collection, each with a layout, look and sections of its own that grow out of that district, with research, pictures, map, Bangla and English text, checks and publishing all done from just the district's name. Use this whenever the user names a Bangladesh district and wants a site or page for it ("make Sylhet", "next district Bandarban", "bogura er page banao", "do the next one"), asks which districts are done, or wants a change to an existing district page or the districts home page, even if they do not mention the skill.
---

# Bangladesh district pages

The user gives a district name. You do the rest and hand back a live link. Work on one district per request.

What they want is a page that could belong to **no other district**: its own layout, its own way of moving, its own sections, built around one strong local story, and still a useful guide. Someone from the district should think "yes, that is us". The first five pages shared one layout and the user asked for that to stop. A page that is an earlier one with the names, colours and pictures swapped has failed, even if every check passes.

## Where things are

`S` is this skill's folder. `REPO` is the folder two levels above its real path (the skill is a symlink into the repo): get it with `cd "$(realpath S)/../.." && pwd`. GitHub: `Sakib-Ahmad-Dev/bangladesh-districts`, live at https://bangladeshdistricts.pages.dev/ (Cloudflare Pages publishes every push to `main`; the old sakib-ahmad-dev.github.io address sends visitors there)

- `REPO/kit/`: shared engines. `page.js` and `base.css` do the jobs every page needs (language, contents, map positions, credits) and have no look. `film.js` and `site.css` are the old painted film, used by the first five pages. `pages.css` is the look of the contact and 404 pages. Before changing any shared file, `grep -rl` its name and look at every page that uses it: a new `home.css` once made the contact details invisible. `REPO/sylhet/` is a finished page with its own form; read it for how things are wired, not for how to look. `REPO/districts.js`: all 64 names and which are ready.
- `S/scripts/`: tools. `S/template/page/`: the blank district. `S/references/forms.json`: what each finished page is made of. `REPO/work/<slug>/`: downloads and check sheets, not committed.

First use on a computer: `cd S/scripts && npm i && swiftc -O paint.swift -o paint` (needs macOS and Chrome).

If the district is already `ready:1`, this is an edit: open its files, change what was asked, run the check, publish. Start with `git pull` so you work on the current version.

## Steps

### 1. Research, and find the one thing

Read `references/research.md`. Come away with the signature thing (which gives the page its form and its first chapter: if the whole country knows the district for one thing, as it knows Cox's Bazar for its sea beach, that is it; otherwise the subject locals are proudest of), 6 to 8 places, 2 to 4 people, something true and different for each of the twelve months, a short history, how to get there, and a source for every fact. Keep notes in `REPO/work/<slug>/notes.md` with the link beside each fact.

### 2. Find pictures from that district

    python3 S/scripts/photos.py search <district> "query" "query"
    python3 S/scripts/photos.py show <district> 3 7 12
    python3 S/scripts/photos.py get <district> 3 7 12
    node S/scripts/sheet.js REPO/work/<slug>/sheet.jpg 4 REPO/work/<slug>/src/*.jpg

Look at the sheet, and read each photo's description before using it. **Use a photo only if its title, description, categories or location show it was taken in this district.** A wrestling photo from Chattogram was once used for Sunamganj and the user caught it at once; one wrong picture makes the whole page untrustworthy. If there is no real photo, draw the subject and label it as a drawing. If a place has no photo, use another picture from the district and say so with `note`.

### 3. Choose the form

Read `references/forms.md`, then run

    node S/scripts/forms.js

to see what every earlier page is made of. Find the form in this district's signature thing: an alphabet book for Sylhet because Sylhet has an alphabet. Think of three quite different forms, write one line on each in the notes, and take the one that only this district could have, not the one that is easiest. Then decide the opening, the navigation, the order, and how places, months, people and history are shown, each in a way that belongs to the form. Add the district's row to `references/forms.json` and run `node S/scripts/forms.js <slug>` until it passes, **before** writing any HTML. Go on without waiting for approval; the user asked for the finished thing.

If the user asks for the painted film, or for a page like one they name, do that instead: `new.py <district> --film`, and `references/style.md`, "The painted film".

### 4. Build

    python3 S/scripts/new.py <district>

This creates the folder with its upazila map and a bare page: the working parts, no look and no layout, never over an existing page. The order and shape of its sections are placeholders. Rebuild them to the form, write `theme.css` from nothing, and rewrite the markup in `page.js`. Fill every `TODO`, and the Bangla upazila names in `map.js`. If the map lacks an upazila or shows a neighbour's, the boundary data has it in the wrong district: add it to `FORCE` in `map.py` and run `map.py <district>` again. Prepare pictures with `paint` and `webp.js` (recipes in `references/style.md`). Do not copy another district's CSS.

Keep district things in the district's folder. Change `kit/` only for something every district needs, and then run the check on every ready district that uses that file. `S/scripts/check.js` and `find.js` are shared too.

### 5. Check

    node S/scripts/check.js <slug>

It compares the page with the earlier ones, opens it at five sizes in both languages, lists what to fix and saves contact sheets in `REPO/work/<slug>/check/`. Fix everything marked FIX and judge every LOOK. Then **look at all the sheets**: the script cannot see ugliness. `scroll-*` shows the page as a visitor meets it, half a screen at a time; `guide-*` shows each section whole. Go through the "Look for" list in `references/style.md`. Reread the text once against your notes and remove any claim without a source.

### 6. Publish

In `districts.js` give the district `ready:1`, `pic:"<slug>/img/<name>.webp"` and `line:["…","…"]`. The home page updates itself from that: it asks "দেশের বাড়ি কোথায়?", the visitor types a district or picks a division and then the district on the map (nobody should have to scroll past other districts to find theirs), and `pic` fills the district's outline there, so choose a picture whose subject survives that cut (add `pos`), and look at it on the map. Add its row to the table in `README.md`. In `home.js` add its places to `KINDS` (what would you like to see; add a kind if none fits) and `SEASONS` (where to go by month): these lists are written by hand and nothing fills them for you. Run `node S/scripts/find.js` (again after any later text change): it writes the sitemap, `llms.txt`, each `guide.txt` and the plain home page links that Google and AI tools read. Run `node S/scripts/check.js home`, then commit and push only that work. Asking for a district page is the go-ahead to publish it to this repo; if the user says to hold, stop before the push. Commit with the repo's own git identity (a no-reply address): never put the user's email in public files or commits. Pages takes a minute or two; confirm the live page and its pictures load before giving the link.

### 7. Report

Give the live link first, then in a few plain sentences: what form the page takes and why, what the signature chapter is, which pictures are drawings or stand-ins, anything you could not confirm, and what was not tested (a real phone, usually). Offer the next district in one line.

## Rules learned from this user

- No two districts get the same layout, vibe or sections. The skill's research, honesty, checks and publishing stay; the form is new each time.
- Bangla is the default language, English one tap away. Write natural Bangla, not translated English. Buttons say what they do in the words Bangladeshi sites use (ঘুরে দেখুন, ছবি ডাউনলোড করুন, অন্য জেলা খুঁজুন), never a clever or poetic line: "আবার বলি" and "বাড়ি চলুন" were rejected.
- What the district is famous for comes first. They rejected a Cox's Bazar page led by salt farming with the beach further down. Quieter local subjects get their own chapter after it.
- A new district must show up in every section of the home page, not only the district list.
- Hero text must be easy to read on the picture. They noticed when it was not.
- Every month in the month picker needs its own words and its own picture. Repeats look like a mistake.
- A link that leaves the page opens in a new tab: `target="_blank" rel="noopener"`. Links to a part of the same page (`#…`) do not.
- Drawn people must look whole: no floating heads, stump hands or cut necks. Zoom in on every figure.
- Do not remake or alter something finished unless asked. Save variations separately.
- No videos, voices or paid services unless asked, and never store a key in this repo.
- Say where files are with the full path; they could not find files in hidden folders.
