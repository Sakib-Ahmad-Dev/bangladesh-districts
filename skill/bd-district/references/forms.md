# Choosing the form

The first five pages were one page with new pictures: the same film, bands, map box, month buttons and order. The user saw it: "each district getting same layout, i want something feel different". So the form is now chosen for each district, and used once.

`node S/scripts/forms.js` shows what every finished page is made of. `references/forms.json` is the record it reads.

## Find it in the signature thing

The form is the object or act the district is known for, turned into a way of moving through a page. Ask in this order:

1. **What thing do people here hold, make, ride, read or sing from?** Sylhet has an alphabet, so its page is an alphabet book: one plate per letter.
2. **What does that thing do?** It unrolls, opens, turns, fills, is woven row by row, is dealt out, is passed along. That is how the page moves.
3. **What can the visitor do with it?** Write a name, fill a pot, tune a string, choose a thread. One real thing to do beats any animation, and it gives people something to send to a friend.
4. **What would it look like if someone in that trade had printed it?** That gives colour, type and pictures. Not "painted" by default, and not dark by default.

If the form would also fit the neighbouring district, it is not found yet. If it only changes the first screen and the rest is headings over text, it is not carried through: places, months, people and history must each answer to it.

Sparks, not a menu. Do not take one unless the district truly owns it, and cross it out here once used:

- a woven length read from one end to the other, each motif a chapter (used: Tangail's sari)
- a round vessel seen from above, everything cooked, held or walked round in a circle (used: Natore's sweetmaker's pan)
- a dig: scroll down through layers, newest on top (Mahasthan, Wari-Bateshwar)
- a railway or steamer line, the stations as chapters, with a line map as the navigation
- a market stall or menu, everything laid out with its season and its name (mango, doi, chomchom, hilsa)
- a tide table: the page fills and empties, and parts can be read only at low water (coast and island)
- a jatra or gambhira programme: acts, cast, interval
- a workshop bench seen from above, tools and parts in order of use (kansa brass, boats, pottery)
- a scroll painting in panels, sung through one after another (patachitra)
- a newspaper of one day, set in columns
- a terracotta wall where every tile opens
- a single huge map you travel over, with no sections at all
- a night, from dusk to dawn, or a day by the clock

## Then choose the parts

Write the row for the district in `forms.json` before building: the word before each colon is the kind, the rest says what it is here.

| Part | Used so far, and other ways |
| --- | --- |
| opening | photo with text; giant letters. Also: an object alone on a flat colour, a question to answer, a sentence set very large, a map, a sound to press, a close-up of a texture |
| nav | links in a row; hanging tabs. Also: a line of stations, a strip at the bottom under the thumb, a side index, the object itself as the menu |
| signature | text, picture, steps; a tool. Also: exploded drawing with labels, a full day hour by hour, ingredients weighed out, one long picture to pan across |
| places | map and card; index list that opens in place. Also: a route in travelling order, photographs by distance from town, a strip to swipe, places by season, the map alone at full size |
| months | twelve buttons and a photo; hanging rain bars. Also: a wheel, a harvest table by crop, twelve photos seen together, a river line rising and falling, a farmer's calendar in Bangla months |
| people | stars; names in their own script. Also: a line-up at true dates, a letter to each, voices around one event, inside the chapters they belong to instead of a section |
| history | three-column grid; ledger. Also: a true-scale line where 900 years are long, then-and-now pairs, one building through its owners |
| motion | pinned film; stacked sheets. Also: a sideways strip, things that open, one object that changes all the way down, nothing but good pictures |

Change the order of the parts and the parts themselves. Food, craft, language, a river, a crossing, a sound can each be a section on one page and missing from the next. Two sections of one page should not be built alike either: vary the picture edge, the width, the density, and leave some with no picture.

**Type.** A display face the last three pages did not use. Bangla faces on Google Fonts with a character of their own: Noto Serif Bengali (heavy and condensed is a voice of its own), Baloo Da 2, Galada, Atma, Mina, Hind Siliguri at large sizes, Anek Bangla at its widest or narrowest, Tiro Bangla, Alkatra. Check that it has the joined letters the names need.

**Ground.** Light, dark, one colour, many flat colours, paper, photograph edge to edge. Look at the last three pages side by side and go elsewhere.

## The test

    node S/scripts/forms.js <slug>

It fails a page that uses an old form or opening, shares more than two parts with any one page, keeps an old section order, repeats a recent display face, or borrows another page's class names. `check.js` runs it too. Passing is the least of it. Put the new page's `scroll-*` sheet beside those of the last two districts: covered names, could you still tell which is which at arm's length? If not, go back to the form.

## What every page keeps, whatever its form

- Bangla first and English one tap away; the same stored choice on every page.
- The district's name and the contents always within reach.
- What the district is famous for comes first; ten seconds in, a visitor knows what this place is about.
- Places on a real map, with when and how to go. Twelve months, each with its own words and picture. People, history, getting there, care, credits, sources. A visitor must be able to find each one.
- Readable at a glance on a phone, usable with a thumb and with a keyboard, calm when the visitor has asked for less motion.
- Plain true sentences. The form is allowed to be playful; the facts are not.

## Working notes

- `kit/base.css` and `kit/page.js` do the shared jobs and draw nothing. Everything visible belongs to the district's `theme.css` and `page.js`. Do not start from another district's `theme.css`.
- Stacked sheets: class `leaf`, `position:sticky;top:0`, a bottom margin as a pause, all in one wrapper so they let go at its end, and an `<i class="at" id="…">` before each as link target. Do not use them on the next page only because they are there.
- Text filled with a photograph (`background-clip:text`) is cut off where the box ends: give it padding above and below.
- Letters in a script with its own font need that font from Google Fonts, `lang` on the element, and `aria-hidden` when they are decoration.
- Put a colour and a type size to the test at 1920 px too; a page made for a phone looks lost there.
