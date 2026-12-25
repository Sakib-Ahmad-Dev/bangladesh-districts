# Style guide

For the layout and look of a new page read `forms.md` first. Here: pictures, months, text and what to look for, which hold for every page, and at the end the painted film of the first five.

## Months

The reader taps one month after another, so every tap has to change what they see. Two months with the same words or picture look like a broken button; the user reported exactly that on the first Bandarban page, which had four seasons spread over twelve months. So `MONTHS` has twelve rows, each with its own title, text and picture.
How the months are shown is part of the form (`forms.md`), but there are always twelve:
- `#yearpic`: twelve different photos from the district. The date in `photos.py show` tells you the month a photo was taken; use one from that month whenever there is one, and give place and date in `cap`. If you must use one from another month, let `cap` say so. `pos` keeps the subject in view on a phone.
- `#pond` (rising water) for haor, river and coast country: a different `lv` every month, and its own words too.

## Text

Opening: one true sentence that surprises. Each part: two or three short sentences. Plain words, no slogans, no "hidden gem".

## Pictures

`paint in out.png width radius mode [x y w h]`, the last four being a crop as fractions of the photo. Radius 4 or 5 gives the painted look of the film pages; 0 leaves the photo alone, the usual choice elsewhere (portraits: never repaint or change a real person's face).

    paint src/012.jpg out/hill.png 1900 5 full                    whole view
    paint src/031.jpg out/boat.png 1300 4 fg 0.1 0.5 0.8 0.3      cut out the subject
    paint src/008.jpg out/tree.png 900 4 dark125-170              dark thing against bright sky
    paint src/009.jpg out/flower.png 1500 4 warm150-190           red or orange against sky
    paint src/010.jpg out/cloud.png 1500 4 cloud                  white cloud from blue sky
    node webp.js out/hill.png REPO/<slug>/img/hill.webp 1900

"no fg" means the subject is too small: crop closer. Views 1900 px, cut-outs 900 to 1500. Aim for under 4 MB a district. Smudge phone numbers and number plates. Avoid recognisable strangers in close-up.

Check cut-outs with `sheet.js` (it uses a mid-blue ground): no halos, no missing limbs, no leftover background.

**Drawings.** When there is no local photo, draw in SVG: flat shapes in three tones, light from the upper left, a gentle wobble (`feTurbulence` + `feDisplacementMap`, scale about 12), then render with sharp and `.median(5)` so it sits beside painted photos. On a flat, graphic page a clean flat SVG drawing in the page's own colours is better. Label it in a figcaption: এটি আঁকা ছবি, আলোকচিত্র নয়. Do not trace a news photo or a video frame.

**Credits.** Paste the lines `photos.py get` prints into `CREDITS`, only for photos used. CC BY-SA pictures stay CC BY-SA.

## Look for, on the check sheets

- Opening and other text readable at a glance over the busiest part of the picture. If not: a stronger shade layer behind it, then larger or heavier type.
- Film pages: no straight picture edges, seams or bare stage colour showing between scenes (`motion-*` sheets). `.ground` needs `--edge` set to its sky colour.
- Cut-outs stand on something and are not covered by text; on phones, too (film: `NARROW`).
- People: whole heads, necks, hands and feet. Enlarge each figure.
- Wide pictures on a phone show the right part (`object-position` in `theme.css`).
- Map labels do not collide (`dy` in `map.js`); pins are where they should be.
- Seen beside the sheets of the last two districts, nobody would take them for one design.
- No sheet of the page is mostly empty at 768 or 1920 px, and nothing important sits under the fixed buttons.
- Bangla reads naturally aloud; digits in Bangla text are Bangla digits.

## The painted film

Only for the first five pages, or when the user asks for it. Start with `new.py <district> --film`; `sunamganj/` is the finished example.

One pinned stage; scrolling moves a camera through painted cut-outs, with one short text per scene. Tiro Bangla for display, Anek Bangla for reading. Full-bleed flat colour bands below, few boxes, no card grids, no small labels above headings, no capitals. The kit gives all of this.

**Colour.** Take it from the place, and say from what in `theme.css`: tea green and rain grey, red terracotta brick, mustard yellow, river silt, mangrove, sea. `--blue` is only the name of the main colour; it need not be blue. White text must stay readable on `--blue`, `--deep`, `--red` and `--sig`; dark text on `--gold`. Match `BG` in `scenes.js` to it.

**The traveller.** One thing crosses the film and returns at the end: a boat in Sunamganj; elsewhere a train, a bullock cart, a tea picker, a hilsa boat, a rickshaw.

**The film.** 6 to 9 scenes: hero, signature, places, people as a constellation, finale. Vary how scenes arrive; the template has one of each kind:
- settle: fades in large and shrinks to rest (views)
- slide up: the next ground rises over the last (land, fields)
- pass through: big foreground cut-outs swell past the camera (`t0` to `t4` in `sunamganj/scenes.js`)
- line drawing: a landmark draws itself (bridges, temples, mosques, palaces)
- night: stars form an object from local life (a dotara in Sunamganj)
- falling things: `fall`, petals or leaves, only if there is a reason

**The signature chapter.** Shape it around the subject. Three steps suit a game or a craft; a food might need ingredients, a festival its days. Drop blocks that do not fit.
