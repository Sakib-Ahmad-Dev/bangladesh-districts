# Districts of Bangladesh

A painted, scrolling website for each district of Bangladesh, in Bangla and English, made one at a time.

Live: https://sakib-ahmad-dev.github.io/bangladesh-districts/

| District | Page |
| --- | --- |
| Sunamganj | https://sakib-ahmad-dev.github.io/bangladesh-districts/sunamganj/ |
| Bandarban | https://sakib-ahmad-dev.github.io/bangladesh-districts/bandarban/ |
| Satkhira | https://sakib-ahmad-dev.github.io/bangladesh-districts/satkhira/ |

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
- `kit/`: the engine and look every district shares
- `<district>/`: one district's scenes, words, map, colours and pictures
- `skill/bd-district/`: instructions, template and tools

There is no build step. To see it locally run `python3 -m http.server 4173` and open http://localhost:4173.

## Credits

Most pictures are adapted from Wikimedia Commons photographs and stay under their original licences. Each page lists its photographers, licences and sources in the footer. Drawings are labelled as drawings. Map shapes come from [geoBoundaries](https://www.geoboundaries.org/).
