// Everything here is a pair: [English, বাংলা]. Every fact needs a line in SOURCES.
const PEOPLE=[  // the big stars; at: position on the constellation
 {n:["TODO","TODO"],y:["TODO years","TODO"],at:[26,74],t:["TODO. Touch another star.","TODO। আরেকটি তারা ছুঁয়ে দেখুন।"]},
 {n:["TODO","TODO"],y:["TODO","TODO"],at:[66,30],t:["TODO","TODO"]}];

// ll: [latitude, longitude]. img: name in img/. cut:1 for a cut-out. draw:'#landmark' to show a code drawing.
// note: [en, bn] whenever the picture is not of this exact place
const PLACES=[
 {n:["TODO","TODO"],ll:[0,0],img:"TODO",t:["TODO","TODO"],w:["TODO when","TODO"],h:["TODO how","TODO"]}];

// key: {l: name, t: what it is like, c: field colour (only for #pond)}
const SEASONS={
 cool:{l:["TODO","TODO"],t:["TODO","TODO"]},
 hot:{l:["TODO","TODO"],t:["TODO","TODO"]},
 rain:{l:["TODO","TODO"],t:["TODO","TODO"]}};
// January to December: [season, water level 0 to 1 (only for #pond)]
const YEAR=[["cool",.1],["cool",.1],["hot",.08],["hot",.08],["hot",.15],["rain",.4],["rain",.6],["rain",.6],["rain",.5],["rain",.3],["cool",.2],["cool",.15]];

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
 people:PEOPLE,places:PLACES,seasons:SEASONS,year:YEAR,history:HISTORY,lists:LISTS,sources:SOURCES,credits:CREDITS};
