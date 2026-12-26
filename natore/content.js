// Everything here is a pair: [English, বাংলা]. Every fact needs a line in SOURCES.
const PEOPLE=[
 {n:["Rani Bhabani","রানী ভবানী"],y:["1716 to 1795","১৭১৬ থেকে ১৭৯৫"],t:["Widowed in 1748, she ran one of Bengal's largest estates for more than four decades and paid for temples, guesthouses and a road to Bhawanipur in Bogura.","১৭৪৮ সালে স্বামীকে হারিয়ে চার দশকের বেশি সময় বাংলার বিরাট এক জমিদারি চালিয়েছেন। গড়েছেন মন্দির, অতিথিশালা আর বগুড়ার ভবানীপুর পর্যন্ত রাস্তা।"]},
 {n:["Jagadindranath Roy","জগদিন্দ্রনাথ রায়"],y:["1868 to 1925","১৮৬৮ থেকে ১৯২৫"],t:["The maharaja who ran a cricket team called Natore. He had sight in one eye, and still went out to bat.","নাটোরের এই মহারাজার নিজের ক্রিকেট দল ছিল, নামও ছিল নাটোর। এক চোখে দেখতেন, তবু ব্যাট হাতে মাঠে নামতেন।"]},
 {n:["Jadunath Sarkar","যদুনাথ সরকার"],y:["1870 to 1958","১৮৭০ থেকে ১৯৫৮"],t:["Born at Karachmaria in Singra. His five volumes on Aurangzeb made him the best-known historian of the Mughals.","জন্ম সিংড়ার কড়চমাড়িয়ায়। আওরঙ্গজেবকে নিয়ে পাঁচ খণ্ডের বই লিখে হয়ে ওঠেন মোগল যুগের নামকরা ইতিহাসবিদ।"]},
 {n:["Sarat Kumar Ray","শরৎকুমার রায়"],y:["1876 to 1946","১৮৭৬ থেকে ১৯৪৬"],t:["A prince of Dighapatia who went digging for old Bengal and helped found the Varendra museum in Rajshahi.","দিঘাপতিয়ার কুমার। পুরোনো বাংলার নিদর্শন খুঁজে বেড়াতেন, রাজশাহীর বরেন্দ্র জাদুঘরের অন্যতম প্রতিষ্ঠাতা।"]},
 {n:["Farida Parveen","ফরিদা পারভীন"],y:["1954 to 2025","১৯৫৪ থেকে ২০২৫"],t:["Born in Natore, raised in Kushtia. Many people first heard Lalon's songs in her voice.","জন্ম নাটোরে, বেড়ে ওঠা কুষ্টিয়ায়। লালনের গান বহু মানুষ প্রথম শুনেছে তাঁরই গলায়।"]},
 {n:["Banalata Sen","বনলতা সেন"],y:["in print since December 1935","ছাপার অক্ষরে ১৯৩৫ সালের ডিসেম্বর থেকে"],t:["Nobody has found her in any record. Jibanananda Das put her in a poem, and she became the best-known person from Natore.","কোনো নথিতে তাঁর খোঁজ মেলেনি। জীবনানন্দ দাশ তাঁকে কবিতায় এনেছিলেন, আর তিনিই হয়ে গেলেন নাটোরের সবচেয়ে চেনা মানুষ।"],never:1}];

// ll: [latitude, longitude]. img: name in img/. pos: what to keep in view in the round frame
const PLACES=[
 {n:["Natore Rajbari","নাটোর রাজবাড়ি"],ll:[24.4200,88.9915],img:"raj",pos:"50% 60%",t:["Rani Bhabani's seat, inside two rings of water. The family split into an elder and a younger branch, so there are two palaces here, with temples and ponds between them.","দুই পরিখার ভেতরে রানী ভবানীর রাজবাড়ি। বংশ ভাগ হয়েছিল বড় তরফ আর ছোট তরফে, তাই প্রাসাদও দুটি। মাঝখানে মন্দির আর পুকুর।"],w:["Any day except government holidays. There is a ticket.","সরকারি ছুটির দিন বাদে যেকোনো দিন। টিকিট লাগে।"],h:["By rickshaw from anywhere in town.","শহরের যেকোনো জায়গা থেকে রিকশায়।"]},
 {n:["Uttara Ganabhaban","উত্তরা গণভবন"],ll:[24.4403,89.0103],img:"uttara",pos:"50% 50%",t:["The Dighapatia palace, with its own moat, a four-storey gate and a large clock. People here say the clock is wound every Wednesday. A museum opened inside in 2018.","দিঘাপতিয়ার রাজপ্রাসাদ। নিজের পরিখা আছে, আছে চারতলা ফটকের মাথায় বড় ঘড়ি। স্থানীয়দের কথায়, ঘড়িতে চাবি পড়ে প্রতি বুধবার। ভেতরে ২০১৮ সাল থেকে সংগ্রহশালা।"],w:["Winter mornings. It is a government house, so ask first whether it is open.","শীতের সকালে। এটি সরকারি ভবন, তাই খোলা আছে কি না আগে জেনে নিন।"],h:["About three kilometres north of the town by auto-rickshaw.","শহর থেকে প্রায় তিন কিলোমিটার উত্তরে, অটোরিকশায়।"]},
 {n:["The herb village","ঔষধি গ্রাম"],ll:[24.333,88.985],img:"aloe",pos:"50% 80%",t:["Laxmipur Kholabaria, a union of villages that farms medicinal plants. Aloe stands in the fields where you would expect rice.","লক্ষ্মীপুর খোলাবাড়িয়া ইউনিয়ন। এখানে মাঠে মাঠে ঔষধি গাছের চাষ, ধানের জায়গায় সারি সারি ঘৃতকুমারী।"],w:["Any time of year. Several truckloads of leaf go out every day.","সারা বছর। পাতাবোঝাই কয়েকটি ট্রাক রোজ ছেড়ে যায়।"],h:["Nine kilometres south of the town by auto-rickshaw.","শহর থেকে নয় কিলোমিটার দক্ষিণে, অটোরিকশায়।"]},
 {n:["Halti Beel at Patul","পাটুলের হালতি বিল"],ll:[24.4895,89.0024],img:"halti",pos:"70% 60%",t:["The road from Patul to Khajura runs straight across the beel. In the dry months it carries traffic. In the rains it goes under, and people walk along it ankle-deep.","পাটুল থেকে খাজুরার রাস্তাটি গেছে বিলের বুক চিরে। শুকনায় গাড়ি চলে, বর্ষায় ডুবে যায়, আর মানুষ সেই ডোবা রাস্তায় পা ভিজিয়ে হাঁটে।"],w:["The rains, from July to September.","ভরা বর্ষায়, জুলাই থেকে সেপ্টেম্বর।"],h:["Ten kilometres north to Patul ghat, then a hired boat.","দশ কিলোমিটার উত্তরে পাটুল ঘাট, সেখান থেকে ভাড়ার নৌকা।"]},
 {n:["Shaheed Sagar, Gopalpur","শহীদ সাগর, গোপালপুর"],ll:[24.2116,88.9992],img:"azimrail",pos:"60% 50%",t:["The pond of the North Bengal Sugar Mill, where the Pakistan army shot about two hundred people on 5 May 1971. A memorial and a small museum stand beside it.","নর্থ বেঙ্গল সুগার মিলের পুকুর। ১৯৭১ সালের ৫ মে পাকিস্তানি সেনারা এখানে প্রায় দুই শ মানুষকে গুলি করে। পাড়ে এখন স্মৃতিস্তম্ভ আর ছোট একটি জাদুঘর।"],w:["Remembrance is held on 5 May. It lies inside a working mill, so ask at the gate.","৫ মে স্মরণসভা হয়। জায়গাটি চালু মিলের ভেতরে, ফটকে অনুমতি নিন।"],h:["Train to Azimnagar or road to Gopalpur in Lalpur.","ট্রেনে আজিমনগর, অথবা সড়কে লালপুরের গোপালপুর।"],note:["Picture: Azimnagar station nearby, named after Anwarul Azim, the mill's head, who was killed that day.","ছবিটি কাছের আজিমনগর স্টেশনের। সেদিন শহীদ হওয়া মিলের প্রধান আনোয়ারুল আজিমের নামে স্টেশনের নাম।"]},
 {n:["Tisikhali shrine","তিসিখালী মাজার"],ll:[24.4785,89.2116],img:"tisi",pos:"50% 30%",t:["The shrine of Ghasi Dewan stands alone in Chalan Beel. When the water is up it becomes an island. On Thursday evenings there are baul songs.","চলনবিলের মাঝখানে একা দাঁড়িয়ে ঘাসি দেওয়ানের মাজার। বর্ষায় চারদিকে পানি, মাজারটি তখন দ্বীপ। বৃহস্পতিবার সন্ধ্যায় বসে বাউলগান।"],w:["By boat in the rains, or for the fair in Chaitra.","বর্ষায় নৌকায়, নয়তো চৈত্রের মেলায়।"],h:["Bus to Singra, then the Tarash road or a boat.","বাসে সিংড়া, সেখান থেকে তাড়াশের রাস্তা বা নৌকা।"]},
 {n:["Chalan Beel Museum","চলনবিল জাদুঘর"],ll:[24.3955,89.2601],img:"sthapan",pos:"50% 60%",t:["A college teacher, M. A. Hamid, began it in Khubjipur village in 1978: handwritten books, coins, terracotta, and the gear people used to fish the beel.","১৯৭৮ সালে খুবজীপুর গ্রামে এটি শুরু করেন কলেজশিক্ষক এম এ হামিদ। আছে হাতে লেখা পুঁথি, মুদ্রা, পোড়ামাটির জিনিস আর বিলে মাছ ধরার পুরোনো সরঞ্জাম।"],w:["Its condition has been in the news. Find out if it is open before you go.","জাদুঘরের দুরবস্থার খবর বেরিয়েছে। যাওয়ার আগে খোলা কি না জেনে নিন।"],h:["Gurudaspur by road, then five kilometres to Khubjipur.","সড়কে গুরুদাসপুর, সেখান থেকে পাঁচ কিলোমিটার।"],note:["Picture: the water at Sthapandighi, Singra. We found no open photograph of the museum.","ছবিটি সিংড়ার স্থাপনদিঘীর। জাদুঘরের মুক্ত লাইসেন্সের ছবি পাওয়া যায়নি।"]},
 {n:["Bilsa","বিলসা"],ll:[24.4166,89.2676],img:"jal",pos:"60% 70%",t:["A village at the edge of Chalan Beel. People come to the bridge over the Atrai for the wind and the sunset.","চলনবিলের পাড়ের গ্রাম। আত্রাইয়ের ওপর সেতুতে মানুষ আসে বিলের হাওয়া খেতে আর সূর্যাস্ত দেখতে।"],w:["July to October, late in the afternoon.","জুলাই থেকে অক্টোবর, বিকেলের দিকে।"],h:["About six kilometres from Gurudaspur town.","গুরুদাসপুর সদর থেকে প্রায় ছয় কিলোমিটার।"],note:["Picture: Chalan Beel in October, not Bilsa itself.","ছবিটি অক্টোবরের চলনবিলের, ঠিক বিলসার নয়।"]}];

const MONTHS=[
 {l:["Date-palm gur","খেজুরের গুড়"],t:["Sap comes down from the palms before the fog lifts and is boiled on clay stoves. The district counts more than six lakh date palms, half of them in Lalpur.","কুয়াশা কাটার আগেই গাছ থেকে রস নামে, জ্বাল হয় মাটির চুলায়। জেলায় খেজুরগাছ ছয় লাখের বেশি, তার অর্ধেকই লালপুরে।"],img:"m1",cap:["Clay pots riding on a local train, Natore station, January 2020","লোকাল ট্রেনে ঝুলছে মাটির হাঁড়ি, নাটোর স্টেশন, জানুয়ারি ২০২০"],pos:"40% 60%"},
 {l:["Aloe goes in","ঘৃতকুমারী রোপণ"],t:["The last weeks for planting aloe in the herb village, some twelve thousand seedlings to a bigha. In Gopalpur the sugar mill shut down for the season on 23 February 2026.","ঔষধি গ্রামে ঘৃতকুমারী লাগানোর শেষ সময়, বিঘায় প্রায় বারো হাজার চারা। গোপালপুরে ২০২৬ সালে চিনিকলের মাড়াই থেমেছে ২৩ ফেব্রুয়ারি।"],img:"m2",cap:["Natore station, February 2024","নাটোর স্টেশন, ফেব্রুয়ারি ২০২৪"],pos:"45% 60%"},
 {l:["The Tisikhali fair","তিসিখালীর মেলা"],t:["At the first full moon of Chaitra a fair gathers round the Tisikhali shrine in Chalan Beel. The bed of the beel is dry enough to walk on.","চৈত্রের প্রথম পূর্ণিমায় চলনবিলের তিসিখালী মাজারে মেলা বসে। বিল তখন শুকনা, হেঁটেই যাওয়া যায়।"],img:"m3",cap:["A road in Natore, March 2024","নাটোরের এক রাস্তা, মার্চ ২০২৪"],pos:"30% 50%"},
 {l:["Boro harvest","বোরো কাটা"],t:["Harvest opens in Singra: 21 April in 2026. Farmers hurry, because one hailstorm or early flood can take the crop.","সিংড়ায় ধান কাটা শুরু হয়, ২০২৬ সালে ২১ এপ্রিল। সবার তাড়া, কারণ এক শিলাবৃষ্টি বা আগাম ঢলেই ফসল যেতে পারে।"],img:"m4",cap:["The Rajbari's round porch, April 2018","রাজবাড়ির গোল বারান্দা, এপ্রিল ২০১৮"],pos:"40% 50%"},
 {l:["Lychee, and 5 May","লিচু, আর ৫ মে"],t:["Picking may begin from about 9 May, and Gurudaspur's lychee market fills up. On 5 May Gopalpur remembers those killed at the sugar mill in 1971.","৯ মে নাগাদ লিচু পাড়া শুরু, জমে ওঠে গুরুদাসপুরের লিচুর মোকাম। আর ৫ মে গোপালপুর স্মরণ করে ১৯৭১ সালে চিনিকলে নিহতদের।"],img:"m5",cap:["Azimnagar station, which carries the name of a man killed on 5 May. Photographed in November 2011","আজিমনগর স্টেশন, ৫ মের এক শহীদের নামে নাম। ছবিটি নভেম্বর ২০১১ সালের"],pos:"55% 50%"},
 {l:["Mangoes in turn","একের পর এক আম"],t:["The district sets a date for each kind so that none is picked green. In 2023 Langra came on 5 June, and Fazli and Amrapali on the 20th.","কাঁচা আম যেন কেউ না পাড়ে, তাই জাত ধরে তারিখ দেয় জেলা প্রশাসন। ২০২৩ সালে ল্যাংড়া নেমেছিল ৫ জুন, ফজলি আর আম্রপালি ২০ জুন।"],img:"m6",cap:["Tall grass at Chalan Beel, Singra, June 2016","চলনবিলের ঘাসফুল, সিংড়া, জুন ২০১৬"],pos:"50% 50%"},
 {l:["The beel fills","বিলে পানি"],t:["Water usually enters Chalan Beel in July. Separate beels run together into one sheet, and villages turn into islands.","চলনবিলে পানি ঢোকে সাধারণত জুলাইয়ে। আলাদা আলাদা বিল মিলে এক হয়ে যায়, গ্রামগুলো হয়ে যায় দ্বীপ।"],img:"m7",cap:["Halti Beel, July 2016","হালতি বিল, জুলাই ২০১৬"],pos:"50% 60%"},
 {l:["Jute in the water","পাট জাগ"],t:["Jute is cut and steeped in ponds and ditches. Along the roads of Singra people sit stripping the fibre, many of them women.","পাট কেটে জাগ দেওয়া হয় ডোবায় আর খালে। সিংড়ার রাস্তার ধারে বসে আঁশ ছাড়ান অনেকে, বেশির ভাগই নারী।"],img:"m8",cap:["Halti Beel at its fullest, August 2016","ভরা হালতি বিল, আগস্ট ২০১৬"],pos:"28% 50%"},
 {l:["Boats and oars","নৌকাবাইচ"],t:["On 12 September 2025 Bilsa held a boat race, the first there in about forty years. Twelve boats rowed, in the rain, and the crowd stayed.","২০২৫ সালের ১২ সেপ্টেম্বর বিলসায় নৌকাবাইচ হয়, প্রায় চল্লিশ বছর পর। বৃষ্টির মধ্যে নামে বারোটি নৌকা, দর্শক তবু নড়েনি।"],img:"m9",cap:["The gate of Uttara Ganabhaban, September 2017","উত্তরা গণভবনের ফটক, সেপ্টেম্বর ২০১৭"],pos:"46% 40%"},
 {l:["Water lilies","শাপলার বিল"],t:["The water starts to fall and lilies cover the shallows. Fish that nobody can sell fresh go onto bamboo racks to dry, from now until February.","পানি নামতে শুরু করে, অল্প পানিতে ভাসে শাপলা। বাড়তি মাছ ওঠে বাঁশের মাচায়, শুঁটকির কাজ চলে ফেব্রুয়ারি পর্যন্ত।"],img:"m10",cap:["Halti Beel, October 2014","হালতি বিল, অক্টোবর ২০১৪"],pos:"50% 50%"},
 {l:["Garlic in the mud, fish by hand","কাদায় রসুন, পলোয় মাছ"],t:["As the beel drains, garlic cloves are pushed into the wet silt without ploughing. At the baut festival crowds wade in together to fish with basket traps.","বিলের পানি নামতেই ভেজা পলিতে রসুনের কোয়া গোঁজা হয়, হালচাষ লাগে না। আর বাউত উৎসবে দল বেঁধে মানুষ নামে পলো হাতে।"],img:"m11",cap:["Baut festival, Gurudaspur, November 2023","বাউত উৎসব, গুরুদাসপুর, নভেম্বর ২০২৩"],pos:"30% 50%"},
 {l:["Cane, and Poush songs","আখ আর পৌষের গান"],t:["The Gopalpur mill is in the middle of its crushing season, which opened on 10 November in 2025. In Poush there are the songs of Sona Pir, also called the Mangan songs.","গোপালপুরের চিনিকলে তখন মাড়াইয়ের ভরা মৌসুম, ২০২৫ সালে শুরু হয়েছিল ১০ নভেম্বর। পৌষ মাসে শোনা যায় সোনা পীরের গান, যার আরেক নাম মাঙনের গান।"],img:"m12",cap:["Uttara Ganabhaban, December 2015","উত্তরা গণভবন, ডিসেম্বর ২০১৫"],pos:"55% 40%"}];

const HISTORY=[
 [["1706","১৭০৬"],["Raja Ramjivan begins the palace on the site of a beel. By 1710 it stands inside its moats.","বিলের জায়গায় রাজবাড়ি তুলতে শুরু করেন রাজা রামজীবন। ১৭১০ সালের মধ্যে পরিখার ভেতরে দাঁড়িয়ে যায় প্রাসাদ।"]],
 [["1734","১৭৩৪"],["Dayaram Roy, the estate's minister, starts a palace of his own at Dighapatia.","জমিদারির দেওয়ান দয়ারাম রায় দিঘাপতিয়ায় নিজের প্রাসাদ গড়া শুরু করেন।"]],
 [["1748","১৭৪৮"],["Raja Ramkanta dies. His widow, Rani Bhabani, takes over the estate.","রাজা রামকান্ত মারা যান। জমিদারির ভার নেন তাঁর স্ত্রী রানী ভবানী।"]],
 [["1845","১৮৪৫"],["Natore becomes a subdivision of Rajshahi.","রাজশাহীর অধীনে নাটোর মহকুমা হয়।"]],
 [["1897","১৮৯৭"],["The great earthquake brings down Dighapatia. Raja Pramada Nath Roy rebuilds it.","বড় ভূমিকম্পে ভেঙে পড়ে দিঘাপতিয়ার প্রাসাদ। নতুন করে গড়েন রাজা প্রমদানাথ রায়।"]],
 [["1971","১৯৭১"],["On 5 May about two hundred people, most of them mill workers, are lined up at the Gopalpur pond and shot. Five live.","৫ মে গোপালপুর চিনিকলের পুকুরপাড়ে প্রায় দুই শ মানুষকে দাঁড় করিয়ে গুলি করা হয়, বেশির ভাগই মিলের কর্মী। বাঁচেন পাঁচজন।"]],
 [["1972","১৯৭২"],["The Dighapatia palace is given a new name: Uttara Ganabhaban, the government house of the north.","দিঘাপতিয়ার প্রাসাদের নতুন নাম হয় উত্তরা গণভবন।"]],
 [["1984","১৯৮৪"],["Natore becomes a district.","নাটোর জেলা হয়।"]]];

const LISTS={
 night:[
  [["Morning","সকাল"],["Cow's milk reaches the shops and boils for an hour or more. Curdled, a maund of it gives seven kilos of chhana or a little over.","দোকানে আসে গরুর দুধ, জ্বাল হয় ঘণ্টাখানেকের বেশি। সেই দুধ কেটে এক মণে পাওয়া যায় সাত কেজি বা সামান্য বেশি ছানা।"]],
  [["All day","সারা দিন"],["The chhana hangs in cloth and drips. This page takes its colour from that water.","ছানা ঝোলে কাপড়ের পুঁটলিতে, পানি ঝরে। এই পাতার রং সেই ছানার পানির।"]],
  [["Midnight","মাঝরাত"],["The dry chhana is rubbed fine by hand and goes on the fire with sugar and a little milk, for 40 to 45 minutes.","শুকনা ছানা হাতে ছেনে মিহি করা হয়। তারপর চিনি আর তরল দুধ মিশিয়ে ৪০ থেকে ৪৫ মিনিট জ্বাল।"]],
  [["Next morning","পরদিন সকাল"],["It is in the shop. Sixteen to eighteen hours have gone by.","কাঁচাগোল্লা দোকানে। মাঝে কেটে গেছে ১৬ থেকে ১৮ ঘণ্টা।"]]],
 care:[
  [["Buying the sweet","মিষ্টি কিনতে"],["If it is round, it is not Natore's. In 2023 a food company sold round ones here and was sharply criticised. Buy fresh, and ask how long it will keep.","গোল হলে সেটি নাটোরের নয়। ২০২৩ সালে এক কোম্পানি এখানে গোল কাঁচাগোল্লা বেচতে গিয়ে সমালোচনায় পড়ে। টাটকা কিনুন, কত দিন ভালো থাকবে জেনে নিন।"]],
  [["On the beel","বিলে নামলে"],["A calm beel can turn rough in minutes when the wind gets up. Ask for a life jacket and be back before dark.","শান্ত বিল হঠাৎ বাতাসে কয়েক মিনিটেই উত্তাল হয়। লাইফ জ্যাকেট চেয়ে নিন, সন্ধ্যার আগে ফিরুন।"]],
  [["In the palaces","রাজবাড়িতে"],["Ponds and old walls are not fenced everywhere. Keep children close, and stay off the ruins.","পুকুর আর পুরোনো দেয়াল সব জায়গায় ঘেরা নেই। শিশুদের কাছে রাখুন, ভাঙা দালানে উঠবেন না।"]]]};

const SOURCES=[
 ["নিউজবাংলা২৪, নাটোরের কাঁচাগোল্লার কদর বাড়ছেই","https://www.newsbangla24.com/news/169363/The-value-of-Kanchagolla-in-Natore-is-increasing"],
 ["প্রথম আলো, কাঁচাগোল্লা এখন জিআই পণ্য","https://www.prothomalo.com/bangladesh/cwz6zjpax6"],
 ["BSS, Natore's Kachagolla","https://www.bssnews.net/others/312247"],
 ["Banglapedia, Rani Bhabani","https://en.banglapedia.org/index.php/Rani_Bhabani"],
 ["Banglapedia, Natore Rajbari","https://en.banglapedia.org/index.php/Natore_Rajbari"],
 ["Banglapedia, Dighapatia Rajbari","https://en.banglapedia.org/index.php/Dighapatia_Rajbari"],
 ["Banglapedia, Natore District","https://en.banglapedia.org/index.php/Natore_District"],
 ["Banglapedia, Chalan Beel","https://en.banglapedia.org/index.php/Chalan_Beel"],
 ["Banglapedia, Jadunath Sarkar","https://en.banglapedia.org/index.php/Sarkar,_Jadunath"],
 ["OpenStreetMap contributors, the Rajbari's moats and buildings (ODbL)","https://www.openstreetmap.org/#map=17/24.4197/88.9915"],
 ["দ্য ডেইলি স্টার, নাটোরে একদিনের ভ্রমণ","https://bangla.thedailystar.net/life-living/travel/news-728326"],
 ["Wikipedia, Uttara Ganabhaban","https://en.wikipedia.org/wiki/Uttara_Ganabhaban"],
 ["Wikipedia, Gopalpur massacre","https://en.wikipedia.org/wiki/Gopalpur_massacre"],
 ["দ্য ডেইলি স্টার, ৫ মে ১৯৭১","https://bangla.thedailystar.net/node/221565"],
 ["রাইজিংবিডি, নর্থ বেঙ্গল সুগার মিলে গণহত্যা দিবস","https://www.risingbd.com/amp/news/605089"],
 ["BSS, Natore's medicinal plant village","https://www.bssnews.net/others/323670"],
 ["বাংলা ট্রিবিউন, ঔষধি গাছে বদলে গেলো ১৫ গ্রামের ভাগ্য","https://www.banglatribune.com/country/rajshahi/719565"],
 ["প্রথম আলো, আফাজ কবিরাজের চেষ্টা","https://www.prothomalo.com/bangladesh/district/7o9b935z3i"],
 ["ফাইন্যান্সিয়াল এক্সপ্রেস, হালতি বিল","https://thefinancialexpress.com.bd/bn/opruup-sundr-halti-bil-panite-ghera-gramer-glp"],
 ["প্রথম আলো, বর্ষায় চলনবিল","https://www.prothomalo.com/bangladesh/environment/5c7xcrsrc5"],
 ["প্রথম আলো, চলনবিলে নৌকাবাইচ","https://www.prothomalo.com/bangladesh/district/iztqz8avu0"],
 ["বাংলা ট্রিবিউন, চলনবিল জাদুঘর","https://www.banglatribune.com/journey/973406"],
 ["ইত্তেফাক, খেজুরগুড়","https://www.ittefaq.com.bd/amp/665602"],
 ["দেশ রূপান্তর, নর্থ বেঙ্গল সুগার মিলের মাড়াই","https://www.deshrupantor.com/667669"],
 ["দেশ রূপান্তর, চলনবিলে ধান কর্তন উৎসব","https://www.deshrupantor.com/681895"],
 ["জাগোনিউজ, হালতি বিলে শিলাবৃষ্টি","https://www.jagonews24.com/country/news/656290"],
 ["দ্য ডেইলি স্টার, আম ও লিচু সংগ্রহের তারিখ","https://bangla.thedailystar.net/news/bangladesh/agriculture/news-476286"],
 ["জাগোনিউজ, গুরুদাসপুরের লিচুর মোকাম","https://www.jagonews24.com/country/news/582723"],
 ["বাসস, নাটোরে পাট","https://www.bssnews.net/bangla/special-report/329475"],
 ["দ্য ডেইলি স্টার, চলনবিলের শুঁটকি","https://bangla.thedailystar.net/node/133645"],
 ["ঢাকাটাইমস, বিনা চাষে রসুন","https://www.dhakatimes24.com/2019/11/28/142911/"],
 ["Wikipedia, Jagadindra Nath Roy","https://en.wikipedia.org/wiki/Jagadindra_Nath_Roy"],
 ["Wikipedia, Sarat Kumar Ray","https://en.wikipedia.org/wiki/Sarat_Kumar_Ray"],
 ["Wikipedia, Farida Parveen","https://en.wikipedia.org/wiki/Farida_Parveen"],
 ["Wikipedia, Banalata Sen","https://en.wikipedia.org/wiki/Banalata_Sen"],
 ["Wikipedia, Natore District (census 2022)","https://en.wikipedia.org/wiki/Natore_District"],
 ["Train Jatri, ঢাকা থেকে নাটোর","https://www.trainjatri.com/stations/dhaka/dhaka-to-natore"]];
const CREDITS=[
 ["Natore er KachaGolla1 (One Kind of Sweet)", "Shahnoor Habib Munmun", "Public domain", "https://commons.wikimedia.org/wiki/File:Natore_er_KachaGolla1_(One_Kind_of_Sweet).JPG"],
 ["নাটোর রাজবাড়ী", "Md. Sohanul Haque", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%A8%E0%A6%BE%E0%A6%9F%E0%A7%8B%E0%A6%B0_%E0%A6%B0%E0%A6%BE%E0%A6%9C%E0%A6%AC%E0%A6%BE%E0%A6%A1%E0%A6%BC%E0%A7%80.jpg"],
 ["Dighapatia Rajbari Main Palace Front", "Shuaib Anik", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Dighapatia_Rajbari_Main_Palace_Front.jpg"],
 ["Natore Oushudhi Gram-Farmer field Visit 2024 (15)", "Aashaa", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Natore_Oushudhi_Gram-Farmer_field_Visit_2024_(15).jpg"],
 ["Boat at Halti Beel, Natore", "Masum-al-hasan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Boat_at_Halti_Beel,_Natore.jpg"],
 ["চলন বিলে নৌকা ভ্রমণ", "Sowrov97", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%9A%E0%A6%B2%E0%A6%A8_%E0%A6%AC%E0%A6%BF%E0%A6%B2%E0%A7%87_%E0%A6%A8%E0%A7%8C%E0%A6%95%E0%A6%BE_%E0%A6%AD%E0%A7%8D%E0%A6%B0%E0%A6%AE%E0%A6%A3.jpg"],
 ["Winter Morning in Azimnagar Rail Station Natore Bangladesh 4", "Shmunmun", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Winter_Morning_in_Azimnagar_Rail_Station_Natore_Bangladesh_4.JPG"],
 ["Sthapandighi, Singra, Natore", "Rezowan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Sthapandighi,_Singra,_Natore.jpg"],
 ["Chalan bill bangladesh", "Abdul Kader masum", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Chalan_bill_bangladesh.jpg"],
 ["A Local Train at Natore Railway Station 2", "ShahadatHossain", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:A_Local_Train_at_Natore_Railway_Station_2.jpg"],
 ["Natore railway station (8)", "Anup Sadi", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Natore_railway_station_(8).jpg"],
 ["নাটোর", "মোঃ সফিউল আরেফীন", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%A8%E0%A6%BE%E0%A6%9F%E0%A7%8B%E0%A6%B0.jpg"],
 ["নাটোর রাজ প্রাসাদ,নাটোর", "Meftaul Hasan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%A8%E0%A6%BE%E0%A6%9F%E0%A7%8B%E0%A6%B0_%E0%A6%B0%E0%A6%BE%E0%A6%9C_%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%B8%E0%A6%BE%E0%A6%A6,%E0%A6%A8%E0%A6%BE%E0%A6%9F%E0%A7%8B%E0%A6%B0.jpg"],
 ["Train in Winter Morning at Azimnagar Rail Station Natore Bangladesh", "Shmunmun", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Train_in_Winter_Morning_at_Azimnagar_Rail_Station_Natore_Bangladesh.JPG"],
 ["সিংড়া চলনবিলের কাশফুল", "Mostak Bari Fahim", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%B8%E0%A6%BF%E0%A6%82%E0%A6%A1%E0%A6%BC%E0%A6%BE_%E0%A6%9A%E0%A6%B2%E0%A6%A8%E0%A6%AC%E0%A6%BF%E0%A6%B2%E0%A7%87%E0%A6%B0_%E0%A6%95%E0%A6%BE%E0%A6%B6%E0%A6%AB%E0%A7%81%E0%A6%B2.jpg"],
 ["Nice view of Halti Beel, Natore", "Masum-al-hasan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Nice_view_of_Halti_Beel,_Natore.jpg"],
 ["Haltir bill natore", "একলা ঘাসফড়িং", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Haltir_bill_natore.jpg"],
 ["Uttra Ganababhon, Rajbari entrance from front", "শাহাদাত সায়েম", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Uttra_Ganababhon,_Rajbari_entrance_from_front.jpg"],
 ["Haltir Bil 10", "Ashik2850", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Haltir_Bil_10.jpg"],
 ["ফলো দিয়ে বিলে মাছ ধরছে বাউতরা ১", "রহিম সৈকত", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%AB%E0%A6%B2%E0%A7%8B_%E0%A6%A6%E0%A6%BF%E0%A6%AF%E0%A6%BC%E0%A7%87_%E0%A6%AC%E0%A6%BF%E0%A6%B2%E0%A7%87_%E0%A6%AE%E0%A6%BE%E0%A6%9B_%E0%A6%A7%E0%A6%B0%E0%A6%9B%E0%A7%87_%E0%A6%AC%E0%A6%BE%E0%A6%89%E0%A6%A4%E0%A6%B0%E0%A6%BE_%E0%A7%A7.jpg"],
 ["Uttara Gana Bhaban 1", "Khalidrahman", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Uttara_Gana_Bhaban_1.jpg"],
 ["Natore Oushudhi Gram-Farmer field Visit 2024 (19)", "Aashaa", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Natore_Oushudhi_Gram-Farmer_field_Visit_2024_(19).jpg"],
 ["Natore Oushudhi Gram-Farmer field Visit 2024 (24)", "Aashaa", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Natore_Oushudhi_Gram-Farmer_field_Visit_2024_(24).jpg"],
 ["Natore Oushudhi Gram-Farmer field Visit 2024 (17)", "Aashaa", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Natore_Oushudhi_Gram-Farmer_field_Visit_2024_(17).jpg"],
 ["Natore Oushudhi Gram-Farmer field Visit 2024 (32)", "Aashaa", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Natore_Oushudhi_Gram-Farmer_field_Visit_2024_(32).jpg"],
 ["Natore Oushudhi Gram-Farmer field Visit 2024 (47)", "Aashaa", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Natore_Oushudhi_Gram-Farmer_field_Visit_2024_(47).jpg"],
 ["Dighapatia Rajbari Giant clock", "Shuaib Anik", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Dighapatia_Rajbari_Giant_clock.jpg"],
 ["Natore Rajbari Lake", "Acrestreet", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Natore_Rajbari_Lake.jpg"]];

const CONTENT={title:["Natore, not raw and not a ball","নাটোর, কাঁচাও নয় গোল্লাও নয়"],
 people:PEOPLE,places:PLACES,months:MONTHS,history:HISTORY,lists:LISTS,sources:SOURCES,credits:CREDITS};
