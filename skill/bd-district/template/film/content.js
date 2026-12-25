// Everything here is a pair: [English, বাংলা]. Every fact needs a line in SOURCES.
const PEOPLE=[  // the big stars; at: position on the constellation
 {n:["TODO","TODO"],y:["TODO years","TODO"],at:[26,74],t:["TODO. Touch another star.","TODO। আরেকটি তারা ছুঁয়ে দেখুন।"]},
 {n:["TODO","TODO"],y:["TODO","TODO"],at:[66,30],t:["TODO","TODO"]}];

// ll: [latitude, longitude]. img: name in img/. cut:1 for a cut-out. draw:'#landmark' to show a code drawing.
// note: [en, bn] whenever the picture is not of this exact place
const PLACES=[
 {n:["TODO","TODO"],ll:[0,0],img:"TODO",t:["TODO","TODO"],w:["TODO when","TODO"],h:["TODO how","TODO"]}];

// January to December, twelve different rows. l: title, t: text, img: picture, cap: place and date of the picture, pos: what stays in view on a phone.
// For #pond use lv (water level 0 to 1) and c (field colour) in place of img, cap and pos.
const MONTHS=[
 {l:["TODO","TODO"],t:["TODO","TODO"],img:"TODO",cap:["TODO place, month year","TODO"],pos:"50% 50%"},
 {l:["TODO","TODO"],t:["TODO","TODO"],img:"TODO",cap:["TODO place, month year","TODO"],pos:"50% 50%"},
 {l:["TODO","TODO"],t:["TODO","TODO"],img:"TODO",cap:["TODO place, month year","TODO"],pos:"50% 50%"},
 {l:["TODO","TODO"],t:["TODO","TODO"],img:"TODO",cap:["TODO place, month year","TODO"],pos:"50% 50%"},
 {l:["TODO","TODO"],t:["TODO","TODO"],img:"TODO",cap:["TODO place, month year","TODO"],pos:"50% 50%"},
 {l:["TODO","TODO"],t:["TODO","TODO"],img:"TODO",cap:["TODO place, month year","TODO"],pos:"50% 50%"},
 {l:["TODO","TODO"],t:["TODO","TODO"],img:"TODO",cap:["TODO place, month year","TODO"],pos:"50% 50%"},
 {l:["TODO","TODO"],t:["TODO","TODO"],img:"TODO",cap:["TODO place, month year","TODO"],pos:"50% 50%"},
 {l:["TODO","TODO"],t:["TODO","TODO"],img:"TODO",cap:["TODO place, month year","TODO"],pos:"50% 50%"},
 {l:["TODO","TODO"],t:["TODO","TODO"],img:"TODO",cap:["TODO place, month year","TODO"],pos:"50% 50%"},
 {l:["TODO","TODO"],t:["TODO","TODO"],img:"TODO",cap:["TODO place, month year","TODO"],pos:"50% 50%"},
 {l:["TODO","TODO"],t:["TODO","TODO"],img:"TODO",cap:["TODO place, month year","TODO"],pos:"50% 50%"}];

const HISTORY=[[["TODO year","TODO"],["TODO","TODO"]]];

const LISTS={
 steps:[[["TODO","TODO"],["TODO","TODO"]]],
 words:[[["TODO","TODO"],["TODO","TODO"]]],
 folk:[[["TODO","TODO"],["TODO","TODO"]]]};

const SOURCES=[["TODO title","https://TODO"]];
// Printed by photos.py get: [title, photographer, licence, page]
const CREDITS=[];

const CONTENT={title:["{{EN}}, TODO","{{BN}}, TODO"],
 scenes:[["TODO","TODO"],["TODO","TODO"],["TODO","TODO"],["TODO","TODO"],["TODO","TODO"],["People","মানুষ"],["Onward","সামনে"]],
 people:PEOPLE,places:PLACES,months:MONTHS,history:HISTORY,lists:LISTS,sources:SOURCES,credits:CREDITS};
