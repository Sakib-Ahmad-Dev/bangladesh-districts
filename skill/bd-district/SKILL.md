---
name: bd-district
description: Build, extend or fix a website page for any district (জেলা) of Bangladesh in the Bangladesh Districts collection, in the same painted scroll-film style as the Sunamganj site, with research, pictures, map, Bangla and English text, checks and publishing all done from just the district's name. Use this whenever the user names a Bangladesh district and wants a site or page for it ("make Sylhet", "next district Bandarban", "bogura er page banao", "do the next one"), asks which districts are done, or wants a change to an existing district page or the districts home page, even if they do not mention the skill.
---

# Bangladesh district pages

The user gives a district name. You do the rest and hand back a live link. Work on one district per request.

What they want is the **feeling** of the Sunamganj page with **different content**: a camera drifting through painted scenes of the real place, big Bangla type, one strong local story, then a useful guide. Someone from the district should think "yes, that is us". A page that reads like Sunamganj with the names swapped has failed, even if every check passes.

## Where things are

`S` is this skill's folder. `REPO` is the folder two levels above its real path (the skill is a symlink into the repo): get it with `cd "$(realpath S)/../.." && pwd`. GitHub: `Sakib-Ahmad-Dev/bangladesh-districts`, live at https://bangladeshdistricts.pages.dev/ (Cloudflare Pages publishes every push to `main`; the old sakib-ahmad-dev.github.io address sends visitors there)

- `REPO/kit/`: the engine and shared look, used by every district. `REPO/sunamganj/`: the finished example. `REPO/districts.js`: all 64 names and which are ready.
- `S/scripts/`: tools. `S/template/`: the blank district. `REPO/work/<slug>/`: downloads and check sheets, not committed.

First use on a computer: `cd S/scripts && npm i && swiftc -O paint.swift -o paint` (needs macOS and Chrome).

If the district is already `ready:1`, this is an edit: open its files, change what was asked, run the check, publish. Start with `git pull` so you work on the current version.

## Steps

### 1. Research, and find the one thing

Read `references/research.md`. Come away with the signature thing (the subject locals are proudest of, which becomes scene 1 and the first guide chapter), 6 to 8 places, 2 to 4 people, something true and different for each of the twelve months, a short history, how to get there, and a source for every fact. Keep notes in `REPO/work/<slug>/notes.md` with the link beside each fact.

### 2. Find pictures from that district

    python3 S/scripts/photos.py search <district> "query" "query"
    python3 S/scripts/photos.py show <district> 3 7 12
    python3 S/scripts/photos.py get <district> 3 7 12
    node S/scripts/sheet.js REPO/work/<slug>/sheet.jpg 4 REPO/work/<slug>/src/*.jpg

Look at the sheet, and read each photo's description before using it. **Use a photo only if its title, description, categories or location show it was taken in this district.** A wrestling photo from Chattogram was once used for Sunamganj and the user caught it at once; one wrong picture makes the whole page untrustworthy. If there is no real photo, draw the subject and label it as a drawing. If a place has no photo, use another picture from the district and say so with `note`.

### 3. Plan the film

Read `references/style.md`. Decide the palette from the place, 6 to 9 scenes, and what travels through them. The scenes must come from this district: do not reuse the boat, dotara, flooded trees or petals unless they truly belong. Write the plan in a few lines in the notes, then go on without waiting for approval; the user asked for the finished thing.

### 4. Build

    python3 S/scripts/new.py <district>

This creates the folder from the template with its upazila map, never over an existing page. Then fill every `TODO` in `index.html`, `content.js`, `scenes.js`, `theme.css` and the Bangla upazila names in `map.js`. If the map lacks an upazila or shows a neighbour's, the boundary data has it in the wrong district: add it to `FORCE` in `map.py` and run `map.py <district>` again. Prepare pictures with `paint` and `webp.js` (recipes in `references/style.md`). Read `REPO/sunamganj/` for a finished version of any part.

Keep district things in the district's folder. Change `kit/` only for something every district needs, and then run the check on every ready district, because they all share it.

### 5. Check

    node S/scripts/check.js <slug>

It opens the page at five sizes in both languages, lists what to fix and saves contact sheets in `REPO/work/<slug>/check/`. Fix everything marked FIX and judge every LOOK. Then **look at all the sheets**: the script cannot see ugliness. Go through the "Look for" list in `references/style.md`. Reread the text once against your notes and remove any claim without a source.

### 6. Publish

In `districts.js` give the district `ready:1`, `pic:"<slug>/img/<name>.webp"` and `line:["…","…"]`. The home page updates itself from that. Add its row to the table in `README.md`. Run `node S/scripts/find.js` (again after any later text change): it writes the sitemap, `llms.txt`, each `guide.txt` and the plain home page links that Google and AI tools read. Run `node S/scripts/check.js home`, then commit and push only that work. Asking for a district page is the go-ahead to publish it to this repo; if the user says to hold, stop before the push. Commit with the repo's own git identity (a no-reply address): never put the user's email in public files or commits. Pages takes a minute or two; confirm the live page and its pictures load before giving the link.

### 7. Report

Give the live link first, then in a few plain sentences: what the signature chapter is, which pictures are drawings or stand-ins, anything you could not confirm, and what was not tested (a real phone, usually). Offer the next district in one line.

## Rules learned from this user

- Bangla is the default language, English one tap away. Write natural Bangla, not translated English.
- The signature thing comes first, before the famous sights.
- Hero text must be easy to read on the picture. They noticed when it was not.
- Every month in the month picker needs its own words and its own picture. Repeats look like a mistake.
- A link that leaves the page opens in a new tab: `target="_blank" rel="noopener"`. Links to a part of the same page (`#…`) do not.
- Drawn people must look whole: no floating heads, stump hands or cut necks. Zoom in on every figure.
- Do not remake or alter something finished unless asked. Save variations separately.
- No videos, voices or paid services unless asked, and never store a key in this repo.
- Say where files are with the full path; they could not find files in hidden folders.
