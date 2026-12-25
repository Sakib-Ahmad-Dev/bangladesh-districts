/* Camera track for {{EN}}. T runs from 0 to END; one unit is about 135% of a screen of scrolling.
   key: [scene time, x (vw), y (vh), scale, opacity, rotation]. Missing values keep 0,0,1,1,0.
   Every layer starts and ends at opacity 0 unless it is on screen at T=0 or T=END. */
const FILM={END:7,
K:{
 // Hero backdrop: slow push in, hidden while covered, returns for the finale
 hero:[[0,0,0,1.02,1],[1.7,0,0,1.3,1],[1.95,0,0,1.34,0],[6.05,0,0,1.3,0],[6.35,0,0,1.2,1],[7.25,0,0,1.02,1]],
 shade:[[0,0,0,1,1],[.7,0,0,1,0],[6.05,0,0,1,0],[6.35,0,0,1,1],[7.25,0,0,1,1]],
 // Signature: the ground slides up from below, then drops away
 ground:[[.42,0,104,1.12,1],[.8,0,0,1.12,1],[1.45,0,0,1.02,1],[1.85,0,106,1.12,1],[1.87,0,110,1.12,0]],
 gshade:[[.74,0,0,1,0],[.9,0,0,1,1],[1.4,0,0,1,1],[1.52,0,0,1,0]],
 figure:[[.5,14,140,1,1,-3],[.92,14,15,1,1,0],[1.45,13,13,1.1,1,0],[1.8,10,150,1.4,1,2],[1.83,10,156,1.4,0]],
 // Place: fades in large and settles
 placeA:[[1.7,0,0,1.5,0],[1.95,0,0,1.32,1],[2.8,0,0,1.04,1],[3.1,0,0,1.02,1],[3.15,0,0,1.02,0]],
 ashade:[[1.95,0,0,1,0],[2.15,0,0,1,1],[2.6,0,0,1,1],[2.75,0,0,1,0]],
 // Next place: slides up over the last one
 placeB:[[2.65,0,103,1.12,1],[3.1,0,0,1.12,1],[3.8,0,0,1.3,1],[4.02,0,0,1.6,0]],
 bshade:[[3.02,0,0,1,0],[3.2,0,0,1,1],[3.6,0,0,1,1],[3.75,0,0,1,0]],
 // Line drawing over water
 river:[[3.8,0,0,1,0],[3.95,0,0,1,1],[4.9,0,0,1,1],[5.1,0,30,1,0]],
 landmark:[[3.9,5,20,.95,0],[4,5,20,.96,1],[4.7,3,18,1,1],[5,-10,-40,2.2,1],[5.05,-12,-50,2.4,0]],
 rider:[[0,24,24,1,1],[.45,22,25,1.1,1],[1,90,40,1.7,1],[1.05,96,42,1.8,0],[6.1,-84,30,.8,0],[6.2,-80,30,.8,1],[7,4,28,.9,1]],
 // Night: people as stars
 stars:[[4.85,0,0,1,0],[5.05,0,0,1,1],[5.9,0,-10,1.2,1],[6.05,0,-20,1.2,0]],
 sky:[[4.9,20,20,.8,0],[5.1,20,3,1,1],[5.8,20,1,1.03,1],[6,20,-60,1.2,0]],
},
// Phones (820px and below): re-place anything that would leave the screen or sit under text
NARROW:{
 figure:[[.5,0,140,.9,1,-3],[.92,0,22,.9,1,0],[1.45,0,21,.96,1,0],[1.8,0,150,1.1,1,2],[1.83,0,156,1.1,0]],
 landmark:[[3.9,0,19,.56,0],[4,0,19,.57,1],[4.7,0,17,.61,1],[5,-20,-40,1.6,1],[5.05,-24,-50,1.8,0]],
 sky:[[4.9,0,10,.8,0],[5.1,-4,-15,1,1],[5.8,-4,-17,1.02,1],[6,-4,-70,1.2,0]]},
// Text: [appears, fully in, starts leaving, gone]. Never let two overlap.
X:{x0:[-1,-.5,.3,.5],hint:[-1,-.5,.06,.18],x1:[.84,.98,1.38,1.5],x2:[2.05,2.2,2.6,2.74],x3:[3.1,3.25,3.6,3.74],x4:[4.1,4.25,4.62,4.76],x5:[5.07,5.2,5.75,5.9],x6:[6.37,6.6,20,21]},
// Stage colour behind everything
BG:[[0,[18,87,224]],[4.85,[18,87,224]],[5.1,[5,15,52]],[5.9,[5,15,52]],[6.2,[40,30,110]]],
DARKBAR:[],                                  // [from,to] where the scene is light and the top bar needs dark text
HOME:[0,1.12,2.4,3.42,4.45,5.45,6.95],       // where each rail dot lands: text fully in, one per CONTENT.scenes
// Art drawn in code, as <path pathLength="1">; TODO draw the district's own landmark
art:{'#landmark'(){const p=(d,c='')=>`<path pathLength="1" class="${c}" d="${d}"/>`;
  return `<svg viewBox="0 0 1600 580" aria-hidden="true">${p('M300 520H1300','fat')+p('M420 520V240H1180V520')+p('M420 240Q800 20 1180 240','fat')}</svg>`}},
drawn:[['#landmark',3.95,.5],['#sky',5,.35]], // [selector, from, length]
// Constellation, 0 to 100 each way. TODO points P and lines E should form something from here
sky:{P:[[26,74],[47,51],[66,30],[80,10]],E:[[0,1],[1,2],[2,3]]},
// fall:{n:34,from:3,len:1.05},              // petals or leaves drifting through; colour .petal in theme.css
};
