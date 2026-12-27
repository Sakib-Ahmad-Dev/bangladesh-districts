# Districts of Bangladesh

A website for each district of Bangladesh, in Bangla and English, made one at a time. Each has a layout of its own, taken from something that district is known for.

Live: https://bangladeshdistricts.pages.dev/

| District | Page |
| --- | --- |
| Sunamganj | https://bangladeshdistricts.pages.dev/sunamganj/ |
| Sylhet | https://bangladeshdistricts.pages.dev/sylhet/ |
| Tangail | https://bangladeshdistricts.pages.dev/tangail/ |
| Natore | https://bangladeshdistricts.pages.dev/natore/ |
| Cox's Bazar | https://bangladeshdistricts.pages.dev/coxs-bazar/ |
| Bandarban | https://bangladeshdistricts.pages.dev/bandarban/ |
| Satkhira | https://bangladeshdistricts.pages.dev/satkhira/ |
| Kurigram | https://bangladeshdistricts.pages.dev/kurigram/ |
| Chapainawabganj | https://bangladeshdistricts.pages.dev/chapainawabganj/ |

## Make the next one

With Claude Code, type `/bd-district` and a district name, for example `/bd-district Sylhet`. The skill is in `skill/bd-district`. To install it on another computer, clone this repo and link it:

```bash
ln -s "$PWD/skill/bd-district" ~/.claude/skills/bd-district
```

```bash
cd skill/bd-district/scripts && npm install && swiftc -O paint.swift -o paint
```

The tools need macOS, Node, Python 3 and Google Chrome.

## What is where

- `index.html`, `home.css`, `home.js`: the home page
- `districts.js`: all 64 districts and which are ready
- `bangladesh.js`: country map shapes
- `kit/`: shared engines: `page.js` and `base.css` for pages with their own layout, `film.js` and `site.css` for the painted film of the first five
- `<district>/`: one district's layout, words, map, colours and pictures
- `skill/bd-district/`: instructions, template and tools
- `skill/website-reel-video/`: makes a vertical promo video of any website. Link it the same way: `ln -s "$PWD/skill/website-reel-video" ~/.claude/skills/website-reel-video`
- `skill/bd-district-video/`: makes the 60-second vertical video of one district (`/bd-district-video Sylhet`). It uses the tools of the skill above, so link both: `ln -s "$PWD/skill/bd-district-video" ~/.claude/skills/bd-district-video`

There is no build step. To see it locally run `python3 -m http.server 4173` and open http://localhost:4173.

## Credits

Most pictures are adapted from Wikimedia Commons photographs and stay under their original licences. Each page lists its photographers, licences and sources in the footer. Drawings are labelled as drawings. Map shapes come from [geoBoundaries](https://www.geoboundaries.org/).
