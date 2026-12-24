// Everything here is a pair: [English, বাংলা]. Every fact needs a line in SOURCES.
const PEOPLE=[
 {n:["Khan Bahadur Ahsanullah","খান বাহাদুর আহ্ছানউল্লা"],y:["1873 to 1965, Nalta","১৮৭৩–১৯৬৫, নলতা"],at:[4,56],t:["A teacher who worked for the founding of Dhaka University. In 1935 he began the Ahsania Mission in Nalta. Touch another star.","শিক্ষক। ঢাকা বিশ্ববিদ্যালয় প্রতিষ্ঠার আন্দোলনে ছিলেন সক্রিয়। ১৯৩৫ সালে নলতায় গড়েন আহ্ছানিয়া মিশন। আরেকটি তারা ছুঁয়ে দেখুন।"]},
 {n:["Sikandar Abu Zafar","সিকান্‌দার আবু জাফর"],y:["1918 to 1975, Tetulia, Tala","১৯১৮–১৯৭৫, তেঁতুলিয়া, তালা"],at:[26,10],t:["Poet and playwright. He edited Samakal, the monthly where a generation of young writers met.","কবি ও নাট্যকার। তাঁর সম্পাদিত মাসিক ‘সমকাল’ হয়ে উঠেছিল তরুণ লেখকদের মিলনস্থল।"]},
 {n:["Dr M R Khan","ডা. এম আর খান"],y:["1928 to 2016","১৯২৮–২০১৬"],at:[40,77],t:["A children’s doctor and National Professor. He was the first president of the Bangladesh Paediatric Association.","শিশুরোগ বিশেষজ্ঞ ও জাতীয় অধ্যাপক। বাংলাদেশ শিশু চিকিৎসক সমিতির প্রতিষ্ঠাতা সভাপতি।"]},
 {n:["Sabina Khatun","সাবিনা খাতুন"],y:["Born 1993","জন্ম ১৯৯৩"],at:[74,34],t:["She took up football in class eight in Satkhira. No one, man or woman, has scored more international goals for Bangladesh.","ফুটবলের শুরু সাতক্ষীরায়, অষ্টম শ্রেণিতে পড়ার সময়। নারী-পুরুষ মিলিয়ে বাংলাদেশের হয়ে সবচেয়ে বেশি আন্তর্জাতিক গোল তাঁর।"]}];

// ll: [latitude, longitude]. note: whenever the picture is not of this exact place
const PLACES=[
 {n:["Kalagachia","কলাগাছিয়া"],ll:[22.215,89.239],img:"kalagachia",t:["The nearest forest stop to Burigoalini, with the river on one side and mangroves on the other.","বুড়িগোয়ালিনীর সবচেয়ে কাছের বনের ঠিকানা। এক পাশে নদী, অন্য পাশে সুন্দরবন।"],w:["Winter is best. Closed from June to August","শীতকাল ভালো। জুন থেকে আগস্ট বন্ধ"],h:["By boat from Burigoalini or Munshiganj, with a forest permit","বুড়িগোয়ালিনী বা মুন্সিগঞ্জ থেকে নৌকায়, বন বিভাগের অনুমতি নিয়ে"]},
 {n:["Gurpukur, Palashpol","গুড়পুকুর, পলাশপোল"],ll:[22.713,89.073],img:"mela",note:["Drawing of the fair, not a photograph of the pond","মেলার আঁকা ছবি, পুকুরের আলোকচিত্র নয়"],t:["The pond in Satkhira town where the fair began, with Manasatala beside it.","সাতক্ষীরা শহরের যে পুকুর ঘিরে মেলার শুরু। পাশেই মনসাতলা।"],w:["The last day of Bhadra, in mid-September","ভাদ্রের শেষ দিন, সেপ্টেম্বরের মাঝামাঝি"],h:["In the town. The fair now sits in Shaheed Abdur Razzak Park","শহরের ভেতরেই। মেলা এখন বসে শহীদ আব্দুর রাজ্জাক পার্কে"]},
 {n:["Tetulia Jami Mosque","তেঁতুলিয়া জামে মসজিদ"],ll:[22.7817,89.2513],img:"tetulia",t:["Built in 1858–59 by Khan Bahadur Salamatullah Khan, with six domes and tall minarets.","১৮৫৮–৫৯ সালে গড়েন খান বাহাদুর সালামতুল্লাহ খান। ছয় গম্বুজ, পাশে উঁচু মিনার।"],w:["Outside prayer times","নামাজের সময়ের বাইরে"],h:["At Tetulia village, Tala","তালা উপজেলার তেঁতুলিয়া গ্রামে"]},
 {n:["Shyamsundar Temple","শ্যামসুন্দর মন্দির"],ll:[22.87,88.98],img:"sonabaria",t:["A three-storey nine-spired temple of 1767, about 60 feet tall. In August 2026 the archaeology department began preparing to restore it.","১৭৬৭ সালের তিনতলা নবরত্ন মন্দির, প্রায় ৬০ ফুট উঁচু। ২০২৬ সালের আগস্টে প্রত্নতত্ত্ব অধিদপ্তর সংস্কারের প্রস্তুতি শুরু করেছে।"],w:["Daytime. The building is fragile, so do not climb","দিনের বেলা। ভবনটি নাজুক, ওপরে উঠবেন না"],h:["At Sonabaria village, Kalaroa","কলারোয়া উপজেলার সোনাবাড়িয়া গ্রামে"]},
 {n:["Nalta Sharif","নলতা শরীফ"],ll:[22.5142,89.0132],img:"nalta",t:["The white-domed tomb of Khan Bahadur Ahsanullah, on a mound planted with flowers.","ফুলগাছে ঢাকা ঢিবির ওপর সাদা গম্বুজ। এখানেই খান বাহাদুর আহ্ছানউল্লার রওজা।"],w:["Daytime. Dress modestly","দিনের বেলা, শালীন পোশাকে"],h:["At Nalta, Kaliganj","কালীগঞ্জ উপজেলার নলতায়"]},
 {n:["Prabajpur Shahi Mosque","প্রবাজপুর শাহী মসজিদ"],ll:[22.4279,89.0302],img:"prabaj",t:["A brick mosque finished in 1693, in the time of Emperor Aurangzeb.","পোড়ামাটির নকশা করা ইটের মসজিদ। কাজ শেষ হয় ১৬৯৩ সালে, সম্রাট আওরঙ্গজেবের আমলে।"],w:["Outside prayer times","নামাজের সময়ের বাইরে"],h:["At Prabajpur village, Kaliganj","কালীগঞ্জ উপজেলার প্রবাজপুর গ্রামে"]},
 {n:["Jeshoreshwari Temple","যশোরেশ্বরী কালীমন্দির"],ll:[22.3062,89.1128],img:"ishwari",note:["Photo from 2019. The temple has been repainted since","২০১৯ সালের ছবি। এরপর মন্দিরে নতুন রং হয়েছে"],t:["By tradition one of the 51 Shakta pithas. King Pratapaditya’s capital was here at Ishwaripur.","হিন্দু বিশ্বাসে ৫১ শক্তিপীঠের একটি। এই ঈশ্বরীপুরেই ছিল রাজা প্রতাপাদিত্যের রাজধানী।"],w:["Daytime. Ask before taking photographs","দিনের বেলা। ছবি তোলার আগে অনুমতি নিন"],h:["At Ishwaripur, Shyamnagar","শ্যামনগর উপজেলার ঈশ্বরীপুরে"]},
 {n:["Nakipur Zamindar House","নকিপুর জমিদারবাড়ি"],ll:[22.34,89.098],img:"nakipur",t:["Haricharan Roy Chowdhury’s house of 1888 had 41 rooms. Parts of the roof have fallen, and trees hold the walls.","১৮৮৮ সালে হরিচরণ রায়চৌধুরীর গড়া ৪১ কক্ষের বাড়ি। ছাদের অনেকটা ধসে গেছে, দেয়াল জড়িয়ে উঠেছে গাছ।"],w:["Daytime, from outside. It is not safe to enter","দিনের বেলা, বাইরে থেকে। ভেতরে ঢোকা নিরাপদ নয়"],h:["About 2 km from Shyamnagar town","শ্যামনগর সদর থেকে প্রায় ২ কিলোমিটার"]},
 {n:["Akashlina","আকাশলীনা"],ll:[22.262,89.2],img:"akash",t:["An eco-tourism centre on the bank of the Chuna, opened in 2016. The forest is just across the water.","চুনা নদীর পাড়ে ইকোট্যুরিজম কেন্দ্র, চালু ২০১৬ সালে। ওপারেই সুন্দরবন।"],w:["Late afternoon","বিকেলে"],h:["By road, near Munshiganj in Shyamnagar","সড়কপথে, শ্যামনগরের মুন্সিগঞ্জের কাছে"]}];

// January to December. cap: place and date of the picture. pos: what stays in view on a phone
const MONTHS=[
 {l:["Bonbibi’s day","বনবিবির পূজা"],t:["On 1 Magh, in mid-January, people who work in the forest honour Bonbibi, its guardian. Hindus and Muslims both make vows to her.","১ মাঘ, জানুয়ারির মাঝামাঝি। বনজীবীরা পূজা দেন বনের রক্ষক বনবিবিকে। মানত করেন হিন্দু-মুসলমান সবাই।"],img:"m01",cap:["Sundarbans, Satkhira, January 2020","সুন্দরবন, সাতক্ষীরা, জানুয়ারি ২০২০"],pos:"70% 50%"},
 {l:["Kul in the orchards","কুলের মৌসুম"],t:["Jujube, called kul here, is picked and sold. In the forest, catching crabs is banned in January and February while they breed.","বাগানে বাগানে কুল তোলার ধুম। বনে জানুয়ারি-ফেব্রুয়ারি কাঁকড়া ধরা মানা, এ সময় তাদের প্রজনন।"],img:"m02",cap:["Shrimp ponds, Shyamnagar, March 2024","চিংড়িঘের, শ্যামনগর, মার্চ ২০২৪"],pos:"60% 60%"},
 {l:["Mango blossom","আমের মুকুল"],t:["Mango trees are in blossom. The fruit here ripens 15 to 20 days ahead of the rest of the country.","গাছে গাছে আমের মুকুল। দেশের অন্য জায়গার চেয়ে ১৫-২০ দিন আগে আম পাকে এখানে।"],img:"m03",cap:["Kholpetua River, March 2024","খোলপেটুয়া নদী, মার্চ ২০২৪"],pos:"62% 60%"},
 {l:["Honey season opens","মধু কাটা শুরু"],t:["The honey season starts on 1 April and lasts two months. The first honey comes from khalisha flowers.","১ এপ্রিল শুরু মধুর মৌসুম, চলে দুই মাস। বনে তখন খলিশা আর গরানের ফুল।"],img:"m04",cap:["Honey hunters, April 2011","মৌয়াল, এপ্রিল ২০১১"],pos:"42% 60%"},
 {l:["The first mangoes","প্রথম আম"],t:["In 2026 Gobindobhog could be picked from the 5th, Himsagar from the 15th and Langra from the 27th.","২০২৬ সালে গোবিন্দভোগ পাড়া শুরু হয় ৫ মে, হিমসাগর ১৫ মে, ল্যাংড়া ২৭ মে।"],img:"m05",cap:["A lychee tree in Tetulia, May","তেঁতুলিয়ায় লিচুগাছ, মে মাস"],pos:"50% 50%"},
 {l:["The forest closes","বনের দরজা বন্ধ"],t:["From 1 June, for three months, no one may enter the Sundarbans: fish and wildlife are breeding. Amrapali mangoes come in.","১ জুন থেকে তিন মাস সুন্দরবনে ঢোকা মানা। মাছ ও বন্য প্রাণীর প্রজননের সময়। বাজারে আসে আম্রপালি।"],img:"m06",cap:["Mangroves at Shyamnagar, June 2019","শ্যামনগরের বাদাবন, জুন ২০১৯"],pos:"38% 60%"},
 {l:["Standing water","জলাবদ্ধতা"],t:["The rain comes down hard and does not drain. In the first half of July 2026 it rained 448 mm, and wide areas went under.","বৃষ্টি নামে, কিন্তু সরে না। ২০২৬ সালের জুলাইয়ের প্রথম ১৫ দিনে ৪৪৮ মিলিমিটার বৃষ্টিতে ডুবেছিল বিস্তীর্ণ এলাকা।"],img:"m07",cap:["Assasuni bazar after rain, June 2025","বৃষ্টির পর আশাশুনি বাজার, জুন ২০২৫"],pos:"50% 75%"},
 {l:["Jute","পাট কাটা"],t:["Jute is cut, soaked and stripped, and the pale sticks stand drying in every yard.","পাট কেটে জাগ দেওয়া, তারপর আঁশ ছাড়ানো। উঠানে উঠানে দাঁড়িয়ে শুকায় পাটকাঠি।"],img:"m08",cap:["Jute sticks at Chhaygharia, 3 September 2017","ছয়ঘরিয়ায় পাটকাঠি, ৩ সেপ্টেম্বর ২০১৭"],pos:"70% 70%"},
 {l:["Manasa at Palashpol","পলাশপোলে মনসাপূজা"],t:["The forest opens again on 1 September. On the last day of Bhadra, mid-month, Manasa is worshipped beside Gurpukur.","১ সেপ্টেম্বর আবার খোলে সুন্দরবন। মাসের মাঝামাঝি, ভাদ্রের শেষ দিনে, গুড়পুকুরের পাড়ে মনসাপূজা।"],img:"m09",cap:["Shyamsundar temple, September 2018","শ্যামসুন্দর মন্দির, সেপ্টেম্বর ২০১৮"],pos:"50% 35%"},
 {l:["The Gurpukur fair","গুড়পুকুরের মেলা"],t:["In 2026 the fair opened on 1 October and was to run to the 20th, with about 160 stalls. The dates change from year to year.","২০২৬ সালে মেলা বসে ১ অক্টোবর, চলার কথা ছিল ২০ তারিখ পর্যন্ত। দোকান ছিল প্রায় ১৬০টি। তারিখ একেক বছর একেক রকম।"],img:"m10",cap:["Satkhira Government College ground, October 2018","সাতক্ষীরা সরকারি কলেজ মাঠ, অক্টোবর ২০১৮"],pos:"40% 60%"},
 {l:["Paniphal","পানিফল"],t:["Water chestnuts grow where the land stays flooded. The picking starts now and goes on into winter.","যে জমিতে পানি সরে না, সেখানে হয় পানিফল। এখন তোলা শুরু, চলে শীত পর্যন্ত।"],img:"m11",cap:["A macaque in the Sundarbans, November 2017","সুন্দরবনের বানর, নভেম্বর ২০১৭"],pos:"45% 50%"},
 {l:["Nolen gur","নলেন গুড়"],t:["Fresh date-palm gur goes into the sandesh. On 7 December the district marks the day it was freed in 1971.","খেজুরের নতুন গুড়ে তৈরি হয় সন্দেশ। ৭ ডিসেম্বর সাতক্ষীরা মুক্ত দিবস, ১৯৭১ সালের এ দিনে শত্রুমুক্ত হয় জেলা।"],img:"m12",cap:["Tetulia mosque, December 2016","তেঁতুলিয়া মসজিদ, ডিসেম্বর ২০১৬"],pos:"40% 50%"}];

const HISTORY=[
 [["1590s","১৫৯০-এর দশক"],["Ishwaripur, in today’s Shyamnagar, is the capital of King Pratapaditya.","আজকের শ্যামনগরের ঈশ্বরীপুর তখন রাজা প্রতাপাদিত্যের রাজধানী।"]],
 [["1693","১৬৯৩"],["The Prabajpur mosque is finished.","প্রবাজপুর শাহী মসজিদের নির্মাণ শেষ হয়।"]],
 [["1767","১৭৬৭"],["Hariram Das builds the Shyamsundar temple at Sonabaria.","সোনাবাড়িয়ায় শ্যামসুন্দর মন্দির গড়েন হরিরাম দাস।"]],
 [["1861","১৮৬১"],["Satkhira becomes a subdivision, first under Jashore. In 1882 it passes to Khulna.","সাতক্ষীরা মহকুমা হয়, প্রথমে যশোরের অধীনে। ১৮৮২ সালে যায় খুলনায়।"]],
 [["1971","১৯৭১"],["In April some 200 people sheltering in the government high school are killed. Satkhira is freed on 7 December.","এপ্রিলে সরকারি উচ্চবিদ্যালয়ে আশ্রয় নেওয়া প্রায় ২০০ মানুষকে হত্যা করা হয়। ৭ ডিসেম্বর শত্রুমুক্ত হয় সাতক্ষীরা।"]],
 [["1984","১৯৮৪"],["Satkhira becomes a district.","সাতক্ষীরা জেলা হয়।"]],
 [["2009","২০০৯"],["Cyclone Aila strikes the coast on 25 May.","২৫ মে উপকূলে আঘাত হানে ঘূর্ণিঝড় আইলা।"]],
 [["2026","২০২৬"],["Satkhira’s clay tiles are registered as a geographical indication product.","ভৌগোলিক নির্দেশক (জিআই) পণ্যের স্বীকৃতি পায় সাতক্ষীরার মাটির টালি।"]]];

const LISTS={
 steps:[
 [["The sleeper","পথিক"],["In the month of Bhadra a man who has walked a long way lies down under a banyan. A cobra spreads its hood and shades him.","ভাদ্র মাস। অনেক পথ হেঁটে এসে বটতলায় শুয়ে পড়েন একজন। রোদ এসে পড়ে মুখে, আর ফণা তুলে ছায়া দেয় এক সাপ।"]],
 [["The puja","পূজা"],["The snake is taken as a sign, and Manasa is worshipped there. The day is still the last of Bhadra, the same day as Vishwakarma puja.","সেই থেকে ওখানে মনসার পূজা। আজও দিনটা ভাদ্রের শেষ দিন, একই দিনে বিশ্বকর্মা পূজাও।"]],
 [["The fair","মেলা"],["Traders come from other districts with wooden furniture, fruit saplings, ironware, cane and sweets. There is a nagordola, and puppet shows.","নানা জেলা থেকে আসেন দোকানিরা। কাঠের আসবাব, ফলের চারা, লোহার জিনিস, বাঁশ-বেত আর মিষ্টি। সঙ্গে নাগরদোলা আর পুতুলনাচ।"]]],
 words:[
 [["Moual","মৌয়াল"],["a honey hunter of the Sundarbans","সুন্দরবনে যাঁরা মধু সংগ্রহ করেন"]],
 [["Bawali","বাওয়ালি"],["one who gathers golpata in the forest","বন থেকে যাঁরা গোলপাতা কেটে আনেন"]],
 [["Gher","ঘের"],["a field banked up to hold water for shrimp","বাঁধ দিয়ে ঘেরা চিংড়ি চাষের জমি"]],
 [["Golpata","গোলপাতা"],["the nipa palm, used for roofs","ঘরের চাল ছাওয়ার পাতা, দেখতে মোটেও গোল নয়"]],
 [["Nagordola","নাগরদোলা"],["the big wheel at a village fair","মেলার ঘুরন্ত দোলনা"]],
 [["Bonbibi","বনবিবি"],["guardian of the forest and those who enter it","বন আর বনে যাওয়া মানুষের রক্ষক"]]],
 folk:[
 [["Honey","মধু"],["Mouals search the forest on foot for combs. They need a permit, and they go knowing there are tigers.","পাস নিয়ে নৌকায় বনে যান মৌয়ালরা, পায়ে হেঁটে চাক খোঁজেন। বাঘের ভয় থাকে সারাক্ষণ।"]],
 [["Clay tiles","মাটির টালি"],["Potters at Murarikati in Kalaroa press clay into moulds, dry it in the sun and fire it. Their tiles have gone to Italy, and the village got the nickname Italy Nagar.","কলারোয়ার মুরারীকাটিতে মাটি মেখে ছাঁচে ফেলা হয়, রোদে শুকিয়ে পোড়ানো হয়। সেই টালি গেছে ইতালিতে, তাই গ্রামের ডাকনাম ‘ইতালিনগর’।"]],
 [["Shrimp","চিংড়ি"],["The district has about 55,000 ghers, most of them in the salty south. They bring in money, and they also slow the water draining from the villages.","জেলায় প্রায় ৫৫ হাজার ঘের, বেশির ভাগ দক্ষিণের নোনা এলাকায়। আয় আসে এখান থেকে, আবার পানি সরার পথও আটকায়।"]],
 [["Sandesh","সন্দেশ"],["Satkhira’s sweet shops are known for sandesh made with fresh chhana, and in winter with nolen gur.","টাটকা ছানার সন্দেশের জন্য সাতক্ষীরার নাম আছে। শীতে তাতে পড়ে নলেন গুড়।"]]]};

const SOURCES=[
 ["Bangladesh Post: the Gurpukur fair and its legend","https://bangladeshpost.net/posts/traditional-gurpukur-mela-begins-in-satkhira-12281"],
 ["Jago News: the fair returns, 2022","https://www.jagonews24.com/country/news/792257"],
 ["Khobor Sangjog: the fair opens after two years, October 2026","https://www.khoborsangjog.com/125658"],
 ["Desh Rupantor: the Gurpukur fair, 2026","https://www.deshrupantor.com/724296"],
 ["Prothom Alo: a visitor’s death in the Satkhira Range, December 2026","https://www.prothomalo.com/bangladesh/district/gkhi3rk0ry"],
 ["bdnews24: overnight trips on wooden trawlers suspended, November 2026","https://bangla.bdnews24.com/samagrabangladesh/g3kwwqu0ng"],
 ["Khulna Gazette: tourist boats run again, December 2026","https://khulnagazette.com/khulnanchal/satkhira/508837/"],
 ["Bangla Stream: the trawler strike, December 2026","https://banglastream.net/news/bs6d9eeiwmcw"],
 ["Daily Bangla Post: forest department safety advice","https://dailybanglapost.com/travel/70893"],
 ["The Daily Star Bangla: the Sundarbans reopen, September 2026","https://bangla.thedailystar.net/news/bangladesh/news-3957146"],
 ["Prothom Alo: the forest reopens at Burigoalini, 2026","https://www.prothomalo.com/bangladesh/district/3nca3i0gef"],
 ["Dhaka Tribune: honey harvesting begins","https://www.dhakatribune.com/bangladesh/nation/406662/sundarbans-honey-harvesting-begins-amid-security"],
 ["The Business Standard: rules for honey collectors","https://www.tbsnews.net/node/821136"],
 ["Prothom Alo: Bonbibi","https://www.prothomalo.com/bangladesh/%E0%A6%AC%E0%A6%A8%E0%A6%AC%E0%A6%BF%E0%A6%AC%E0%A6%BF"],
 ["bdnews24: the crab-catching ban","https://bangla.bdnews24.com/samagrabangladesh/ce16af0d37a3"],
 ["Prothom Alo: Satkhira’s early mangoes","https://www.prothomalo.com/bangladesh/jg7enubpfg"],
 ["bdnews24: mango calendar, 2026","https://bangla.bdnews24.com/samagrabangladesh/be90f2f7b999"],
 ["Dhaka Times: mango blossom, February 2026","https://www.dhakatimes24.com/2026/02/24/402228"],
 ["BSS: kul in Satkhira, February 2026","https://www.bssnews.net/bangla/national/279733"],
 ["BSS: paniphal on waterlogged land","https://www.bssnews.net/agriculture-news/434437"],
 ["The Financial Express: jute in the Khulna region","https://thefinancialexpress.com.bd/national/country/massive-plan-afoot-to-grow-jute-in-khulna-region"],
 ["Ittefaq: waterlogging, July 2026","https://www.ittefaq.com.bd/799165"],
 ["bdnews24: clay tiles get GI status","https://bangla.bdnews24.com/samagrabangladesh/4l8txqkslm"],
 ["Khobor Sangjog: the tiles of Murarikati","https://www.khoborsangjog.com/134102"],
 ["The Financial Express: Satkhira’s sweets","https://thefinancialexpress.com.bd/national/country/satkhira-sweets-widely-famed-across-country"],
 ["Independent Television: shrimp in Satkhira","https://www.itvbd.com/economy/145118"],
 ["The Financial Express: Shyamsundar Temple","https://today.thefinancialexpress.com.bd/print/shyamsundar-temple-still-stands-strikingly-in-sonabaria-village-1779118617"],
 ["Dhaka Times: work to protect Shyamsundar Temple, August 2026","https://www.dhakatimes24.com/2026/08/20/410977"],
 ["BSS: Nakipur Zamindar House, November 2026","https://www.bssnews.net/tourism/447768"],
 ["Dhaka Tribune: Akashlina","https://www.dhakatribune.com/bangladesh/nation/342304/akashlina-a-potential-tourist-spot-left-in-the"],
 ["The Business Standard: Ishwaripur","https://www.tbsnews.net/node/254641"],
 ["Wikipedia: Tetulia Jami Mosque","https://en.wikipedia.org/wiki/Tetulia_Jami_Mosque"],
 ["Wikipedia: Prabajpur Shahi Mosque","https://en.wikipedia.org/wiki/Prabajpur_Shahi_Mosque"],
 ["Wikipedia: Jeshoreshwari Kali Temple","https://en.wikipedia.org/wiki/Jeshoreshwari_Kali_Temple"],
 ["Wikipedia: Khan Bahadur Ahsanullah","https://en.wikipedia.org/wiki/Khan_Bahadur_Ahsanullah"],
 ["Wikipedia: Sikandar Abu Zafar","https://en.wikipedia.org/wiki/Sikandar_Abu_Zafar"],
 ["Wikipedia: M R Khan","https://en.wikipedia.org/wiki/M_R_Khan"],
 ["Wikipedia: Sabina Khatun","https://en.wikipedia.org/wiki/Sabina_Khatun"],
 ["Wikipedia: Cyclone Aila","https://en.wikipedia.org/wiki/Cyclone_Aila"],
 ["Banglapedia: Satkhira District","https://en.banglapedia.org/index.php/Satkhira_District"],
 ["The Daily Star Bangla: Satkhira freed, 7 December 1971","https://bangla.thedailystar.net/literature/history-tradition/history/news-720936"],
 ["Jago News: Satkhira to Dhaka by the Padma Bridge","https://www.jagonews24.com/country/news/864750"],
 ["OpenStreetMap contributors: positions on the map","https://www.openstreetmap.org/copyright"]];
// [title, photographer, licence, page]
const CREDITS=[
 ["নদী আর সুন্দরবনের অসাধারণ একটি দৃশ্য", "Md.A.Masud", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%A8%E0%A6%A6%E0%A7%80_%E0%A6%86%E0%A6%B0_%E0%A6%B8%E0%A7%81%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%B0%E0%A6%AC%E0%A6%A8%E0%A7%87%E0%A6%B0_%E0%A6%85%E0%A6%B8%E0%A6%BE%E0%A6%A7%E0%A6%BE%E0%A6%B0%E0%A6%A3_%E0%A6%8F%E0%A6%95%E0%A6%9F%E0%A6%BF_%E0%A6%A6%E0%A7%83%E0%A6%B6%E0%A7%8D%E0%A6%AF.jpg"],
 ["Honey Hunters", "Mustmamun", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Honey_Hunters.jpg"],
 ["সুন্দরবনের গভীরে", "Md.A.Masud", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%B8%E0%A7%81%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%B0%E0%A6%AC%E0%A6%A8%E0%A7%87%E0%A6%B0_%E0%A6%97%E0%A6%AD%E0%A7%80%E0%A6%B0%E0%A7%87.jpg"],
 ["তেতুলিয়া জামে মসজিদ 02", "N Islam Photography", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%A4%E0%A7%87%E0%A6%A4%E0%A7%81%E0%A6%B2%E0%A6%BF%E0%A6%AF%E0%A6%BC%E0%A6%BE_%E0%A6%9C%E0%A6%BE%E0%A6%AE%E0%A7%87_%E0%A6%AE%E0%A6%B8%E0%A6%9C%E0%A6%BF%E0%A6%A6_02.jpg"],
 ["Shaym Sundar Mandir", "Sumon rangpur", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Shaym_Sundar_Mandir.jpg"],
 ["The Last Honey Hunters of the Sundarbans", "Mustmamun", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:The_Last_Honey_Hunters_of_the_Sundarbans.jpg"],
 ["পাক রওজা শরীফ, নলতা।", "Khalid Hasan Milu", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%AA%E0%A6%BE%E0%A6%95_%E0%A6%B0%E0%A6%93%E0%A6%9C%E0%A6%BE_%E0%A6%B6%E0%A6%B0%E0%A7%80%E0%A6%AB,_%E0%A6%A8%E0%A6%B2%E0%A6%A4%E0%A6%BE%E0%A5%A4.jpg"],
 ["Jessoreshori temple", "Iqbal Mahmud Nayan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Jessoreshori_temple.jpg"],
 ["Proazpur Mosque", "Iqbal Mahmud Nayan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Proazpur_Mosque.jpg"],
 ["Font views of Haricharan Zamindar Bari", "Jahangir Alam Onuchcha", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Font_views_of_Haricharan_Zamindar_Bari.jpg"],
 ["Tetulia Jam E Mosque", "Moon Taha Noor Jui", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tetulia_Jam_E_Mosque.jpg"],
 ["কলাগাছিয়া ট্যুরিস্ট অঞ্চল,সুন্দরবন", "Md.A.Masud", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%95%E0%A6%B2%E0%A6%BE%E0%A6%97%E0%A6%BE%E0%A6%9B%E0%A6%BF%E0%A6%AF%E0%A6%BC%E0%A6%BE_%E0%A6%9F%E0%A7%8D%E0%A6%AF%E0%A7%81%E0%A6%B0%E0%A6%BF%E0%A6%B8%E0%A7%8D%E0%A6%9F_%E0%A6%85%E0%A6%9E%E0%A7%8D%E0%A6%9A%E0%A6%B2,%E0%A6%B8%E0%A7%81%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%B0%E0%A6%AC%E0%A6%A8.jpg"],
 ["আকাশনীলা,সুন্দরবন, সাতক্ষীরা।", "Mir Maruf Hossain", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%86%E0%A6%95%E0%A6%BE%E0%A6%B6%E0%A6%A8%E0%A7%80%E0%A6%B2%E0%A6%BE,%E0%A6%B8%E0%A7%81%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%B0%E0%A6%AC%E0%A6%A8,_%E0%A6%B8%E0%A6%BE%E0%A6%A4%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A7%80%E0%A6%B0%E0%A6%BE%E0%A5%A4.jpg"],
 ["সুন্দরবন,সাতক্ষীরা", "Md.A.Masud", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%B8%E0%A7%81%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%B0%E0%A6%AC%E0%A6%A8,%E0%A6%B8%E0%A6%BE%E0%A6%A4%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A7%80%E0%A6%B0%E0%A6%BE.jpg"],
 ["Bangladesh, Kholpetua River, boats near Nowabenki Ferry Ghat 2024", "Cayambe", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Bangladesh,_Kholpetua_River,_boats_near_Nowabenki_Ferry_Ghat_2024.jpg"],
 ["Honey Collection in Sundarbans", "Mustmamun", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Honey_Collection_in_Sundarbans.jpg"],
 ["HOME - panoramio", "Shahria Mukul", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:HOME_-_panoramio.jpg"],
 ["Mangrove Forest, Shyamnagar", "Taufique Hussain", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Mangrove_Forest,_Shyamnagar.jpg"],
 ["Assashuni Bazar", "Hossain.mahmud.khan", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Assashuni_Bazar.jpg"],
 ["Chaygharia Jora Siva Temple", "Asadsatkhira", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Chaygharia_Jora_Siva_Temple.jpg"],
 ["শ্যাম সুন্দর মন্দির-", "ফারুক চৌধুরী", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%B6%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AE_%E0%A6%B8%E0%A7%81%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%B0_%E0%A6%AE%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%BF%E0%A6%B0-.jpg"],
 ["Play Ground Satkhira Govt. College", "Abu Sayeem Mahfooz Khan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Play_Ground_Satkhira_Govt._College.jpg"],
 ["Sundarbans West Wildlife Sanctuary, Photograph- bannah", "Mrbannah", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Sundarbans_West_Wildlife_Sanctuary,_Photograph-_bannah.jpg"],
 ["Domes of Tetulia Jame Mosque", "Moon Taha Noor Jui", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Domes_of_Tetulia_Jame_Mosque.jpg"],
 ["Rural landscape from FS Hospital Shyamnagar 2024 36", "Cayambe", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Rural_landscape_from_FS_Hospital_Shyamnagar_2024_36.jpg"]];

const CONTENT={title:["Satkhira, where the road ends at the tiger’s forest","সাতক্ষীরা, রাস্তা ফুরোলেই সুন্দরবন"],
 scenes:[["Road’s end","পথের শেষে"],["The snake’s shade","সাপের ছায়া"],["The fair","মেলা"],["Honey hunters","মৌয়াল"],["Mangroves","বাদাবন"],["Tetulia","তেঁতুলিয়া"],["Shyamsundar","শ্যামসুন্দর"],["People","মানুষ"],["Onward","সামনে"]],
 people:PEOPLE,places:PLACES,months:MONTHS,history:HISTORY,lists:LISTS,sources:SOURCES,credits:CREDITS};
