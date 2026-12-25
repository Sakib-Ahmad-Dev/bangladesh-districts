// Everything here is a pair: [English, বাংলা]. Every fact needs a line in SOURCES.
const PEOPLE=[
 {n:["Kutubul Alam","কুতুবুল আলম"],y:["1936 to 1999, Chapainawabganj town","১৯৩৬–১৯৯৯, চাঁপাইনবাবগঞ্জ শহর"],at:[76,28],t:["The nana the whole country knew. In 1972 he sang the new nation’s troubles to Sheikh Mujibur Rahman at Natore, and called him “big nana”. Touch another star.","সারা দেশের চেনা নানা। ১৯৭২ সালে নাটোরে শেখ মুজিবুর রহমানকে ‘বড় নানা’ ডেকে গানে গানে শুনিয়েছিলেন নতুন দেশের সমস্যার কথা। আরেকটি তারা ছুঁয়ে দেখুন।"]},
 {n:["Rakibuddin","রকিবুদ্দিন"],y:["1942 to 2006, Basuniapatti","১৯৪২–২০০৬, বাসুনিয়াপট্টি"],at:[24,48],t:["His nati, and the one who wrote the troupe’s songs. Born in Malda, he came here after 1947 and shared the stage with Kutubul Alam until 1996.","কুতুবুল আলমের নাতি, দলের গানও লিখতেন তিনিই। জন্ম মালদহে, দেশভাগের পর এখানে আসেন। ১৯৯৬ সাল পর্যন্ত দুজন একসঙ্গে আসর করেছেন।"]},
 {n:["Ila Mitra","ইলা মিত্র"],y:["1925 to 2002, Nachole","১৯২৫–২০০২, নাচোল"],at:[82,62],t:["She married into a zamindar family here and led the sharecroppers and Santals of Nachole in their rising. Arrested in 1950 and given life in prison, she was released on parole in 1954.","এখানকার জমিদারবাড়ির বউ হয়ে এসে নেতৃত্ব দেন নাচোলের বর্গাচাষি ও সাঁওতাল কৃষকদের। ১৯৫০ সালে গ্রেপ্তার, পরে যাবজ্জীবন সাজা। প্যারোলে ছাড়া পান ১৯৫৪ সালে।"]},
 {n:["Manzoor Alam Beg","মনজুর আলম বেগ"],y:["1931 to 1998, Shyampur","১৯৩১–১৯৯৮, শ্যামপুর"],at:[24,83],t:["A photographer who taught photographers. In 1960 he opened Begart, the country’s first photography school.","আলোকচিত্রীদের শিক্ষক। ১৯৬০ সালে গড়েন বেগার্ট, দেশের প্রথম আলোকচিত্র শেখার প্রতিষ্ঠান।"]}];

// ll: [latitude, longitude]. Neighbouring pins are set slightly apart so each can be touched. note: whenever the picture is not of this exact place
const PLACES=[
 {n:["Chhota Sona Mosque","ছোট সোনা মসজিদ"],ll:[24.802,88.15],img:"sonamasjid",t:["Brick inside, stone outside, with fifteen domes and vaults that were once gilded. Wali Muhammad built it in the reign of Alauddin Husain Shah, 1493 to 1519. Captain Mohiuddin Jahangir is buried in the grounds.","ভেতরে ইট, বাইরে পাথর। ছাদের পনেরোটি গম্বুজ ও চৌচালায় একসময় সোনালি রং ছিল। আলাউদ্দিন হোসেন শাহের আমলে (১৪৯৩–১৫১৯) এটি গড়েন ওয়ালী মুহম্মদ। প্রাঙ্গণে শুয়ে আছেন বীরশ্রেষ্ঠ ক্যাপ্টেন মহিউদ্দীন জাহাঙ্গীর।"],w:["Morning, outside prayer times","সকালে, নামাজের সময় বাদ দিয়ে"],h:["About 36 km from town, on the road to Sonamasjid land port","শহর থেকে প্রায় ৩৬ কিলোমিটার, সোনামসজিদ স্থলবন্দরের পথে"]},
 {n:["Darasbari","দারাসবাড়ি"],ll:[24.832,88.139],img:"darasbari",t:["A great roofless mosque from 1479, with fine terracotta. Beside it lie the foundations of a madrasa of 1504: forty rooms around a courtyard.","১৪৭৯ সালের বিশাল মসজিদ, ছাদ আর নেই, পোড়ামাটির কাজ আছে। পাশেই ১৫০৪ সালের মাদ্রাসার ভিত, উঠান ঘিরে চল্লিশটি ঘর।"],w:["Late afternoon, when the brick turns red","শেষ বিকেলে, ইট যখন লাল হয়ে ওঠে"],h:["Close to Chhota Sona Mosque, off the port road","ছোট সোনা মসজিদের কাছে, বন্দরের রাস্তা থেকে ভেতরে"]},
 {n:["Khania Dighi Mosque","খানিয়াদীঘি মসজিদ"],ll:[24.846,88.166],img:"khania",t:["One big dome over a square room, three small ones over the porch, and brick walls carved all over. It dates from the fifteenth century. People also call it Rajbibi Mosque.","চৌকো ঘরের ওপর একটি বড় গম্বুজ, বারান্দায় তিনটি ছোট, দেয়ালজুড়ে ইটের নকশা। পনেরো শতকের মসজিদ, লোকে রাজবিবি মসজিদও বলে।"],w:["Daytime","দিনের বেলা"],h:["Near Chhota Sona Mosque. The last stretch is on foot","ছোট সোনা মসজিদের কাছে, শেষটুকু হেঁটে"]},
 {n:["Kansat mango market","কানসাট আমবাজার"],ll:[24.738,88.155],img:"m06",t:["Called the biggest mango market in the country. Growers bring their fruit in baskets on bicycles and vans, and a “maund” here is weighed at 52 to 54 kilos.","দেশের সবচেয়ে বড় আমের বাজার বলে পরিচিত। চাষিরা আম আনেন সাইকেল আর ভ্যানের ডালিতে। এখানে এক মণ ধরা হয় ৫২ থেকে ৫৪ কেজিতে।"],w:["Late May to July, busiest in June","মে মাসের শেষ থেকে জুলাই, সবচেয়ে জমজমাট জুনে"],h:["At Kansat in Shibganj, on the road to Sonamasjid","শিবগঞ্জের কানসাটে, সোনামসজিদের পথেই"]},
 {n:["Kansat palace","কানসাট জমিদারবাড়ি"],ll:[24.715,88.192],img:"kansat",t:["A sixteen-room house of 1867, now badly ruined. The zamindars’ mango garden is about two hundred years old. In 2021 some 65 of its 297 old trees still stood.","১৮৬৭ সালের ষোলো ঘরের বাড়ি, এখন ভাঙাচোরা। জমিদারদের আমবাগানটির বয়স প্রায় দুইশ বছর। ২০২১ সালে ২৯৭টি পুরোনো গাছের মধ্যে টিকে ছিল ৬৫টির মতো।"],w:["Daytime. Do not go inside, the building is unsafe","দিনের বেলা। ভেতরে ঢুকবেন না, দালানটি ঝুঁকিপূর্ণ"],h:["At Kansat, about 25 km from town","কানসাটে, শহর থেকে প্রায় ২৫ কিলোমিটার"]},
 {n:["Tikoil, the painted village","টিকইল, আলপনার গ্রাম"],ll:[24.71,88.4],img:"tikoil",t:["The women here paint their mud houses, inside and out, with flowers, birds and vines. They started with three dots and a few white strokes.","মাটির ঘরের ভেতরে-বাইরে ফুল, পাখি আর লতা আঁকেন এ গ্রামের মেয়েরা। শুরুটা ছিল তিনটি ফোঁটা আর সাদা দাগ দিয়ে।"],w:["After Pohela Boishakh or Durga Puja, when the walls are fresh","পয়লা বৈশাখ বা দুর্গাপূজার পর, আলপনা তখন নতুন"],h:["In Nejampur, Nachole, about 24 km from town","নাচোলের নেজামপুরে, শহর থেকে প্রায় ২৪ কিলোমিটার"]},
 {n:["Rohanpur octagonal tomb","রহনপুরের অষ্টভুজ সমাধি"],ll:[24.8247,88.3344],img:"tomb",t:["Eight sides under one dome, in the Mughal style, probably from the seventeenth century. Nobody is sure whose tomb it was, or if it was a tomb at all.","আট কোণের দালান, মাথায় এক গম্বুজ। মোগল রীতির, সম্ভবত সতেরো শতকের। কার সমাধি, কিংবা আদৌ সমাধি কি না, নিশ্চিত জানা যায় না।"],w:["Daytime","দিনের বেলা"],h:["At Rohanpur in Gomastapur, which has a railway station","গোমস্তাপুরের রহনপুরে, সেখানে রেলস্টেশন আছে"]},
 {n:["The Mahananda bridge","মহানন্দা সেতু"],ll:[24.5974,88.2556],img:"bridge",t:["The river runs along the edge of the town. The bridge carries the name of Captain Jahangir, who was killed at Rehaichar on its bank on 14 December 1971.","শহরের গা ঘেঁষে বয়ে গেছে মহানন্দা। সেতুটির নাম ক্যাপ্টেন জাহাঙ্গীরের নামে। ১৯৭১ সালের ১৪ ডিসেম্বর এই নদীর পাড়ে, রেহাইচরে তিনি শহীদ হন।"],w:["Sunset","সূর্যাস্তের সময়"],h:["On the edge of Chapainawabganj town","চাঁপাইনবাবগঞ্জ শহরের পাশেই"]}];

// January to December. cap: place and date of the picture. pos: what stays in view on a phone
const MONTHS=[
 {l:["Black gram bread","কলাইয়ের রুটি"],t:["Winter is the season for kalai ruti, thick bread from black gram flour, patted out by hand and baked on clay. The Mahananda runs low.","শীত মানেই কলাইয়ের রুটি। হাতে চাপড়ে গড়া, মাটির তাওয়ায় সেঁকা, সঙ্গে বেগুন বা মরিচ ভর্তা। মহানন্দায় পানি তখন কম।"],img:"m01",cap:["The Mahananda, 3 January 2015","মহানন্দা, ৩ জানুয়ারি ২০১৫"],pos:"40% 55%"},
 {l:["Mango blossom","আমের মুকুল"],t:["By 20 February 2026, about seven in ten of the district’s 92 lakh mango trees had flowered.","২০২৬ সালের ২০ ফেব্রুয়ারির মধ্যেই জেলার প্রায় ৯২ লাখ আমগাছের ৭০ শতাংশে মুকুল এসেছিল।"],img:"m02",cap:["Red-naped ibis on a Mahananda char, 2 February 2021","মহানন্দার চরে কালো দোচরা, ২ ফেব্রুয়ারি ২০২১"],pos:"55% 50%"},
 {l:["Waiting for rain","বৃষ্টির অপেক্ষা"],t:["In some years it hardly rains from October to April, and growers water the trees to save the small fruit. The roads of old Gaur are dry and easy.","কোনো কোনো বছর অক্টোবর থেকে এপ্রিল পর্যন্ত বৃষ্টির দেখা মেলে না, গুটি বাঁচাতে চাষিরা গাছে পানি দেন। গৌড়ের পথঘাট তখন শুকনো।"],img:"m03",cap:["Chhota Sona Mosque, 18 March 2024","ছোট সোনা মসজিদ, ১৮ মার্চ ২০২৪"],pos:"50% 50%"},
 {l:["New year, new walls","নতুন বছর, নতুন দেয়াল"],t:["Tikoil paints its houses again for Pohela Boishakh. In 2026 gambhira was sung in town on the first morning of the year.","পয়লা বৈশাখের আগে টিকইলের ঘরে ঘরে নতুন আলপনা পড়ে। ২০২৬ সালে বছরের প্রথম দিনে শহরে বসেছিল গম্ভীরার আসর।"],img:"m04",cap:["The Mahananda, 29 April 2018","মহানন্দা, ২৯ এপ্রিল ২০১৮"],pos:"45% 55%"},
 {l:["The first mangoes","প্রথম আম"],t:["Gopalbhog ripens first, late in the month. In 2026 the Kansat market opened on the last two days of May.","মাসের শেষ দিকে সবার আগে পাকে গোপালভোগ। ২০২৬ সালে কানসাটের বাজার বসে মে মাসের শেষ দুই দিনে।"],img:"m05",cap:["Sweets from Kansat, 20 May 2018","কানসাটের মিষ্টি, ২০ মে ২০১৮"],pos:"50% 45%"},
 {l:["The mango market","আমের বাজার"],t:["The peak. Khirsapat, then Langra, then Fazli come in, and Kansat fills with bicycles, vans and baskets from the early morning.","আমের ভরা মৌসুম। একে একে আসে ক্ষীরশাপাত, ল্যাংড়া, ফজলি। সাইকেল, ভ্যান আর ডালিতে ভরে যায় কানসাট।"],img:"m06",cap:["Kansat, 25 June 2024","কানসাট, ২৫ জুন ২০২৪"],pos:"45% 50%"},
 {l:["Fazli and Ashwina","ফজলি আর আশ্বিনা"],t:["The big Fazli is still on sale, and Ashwina, the last of the season, comes down from about the tenth.","বড় বড় ফজলি তখনো বাজারে। মৌসুমের শেষ আম আশ্বিনা নামে মাসের ১০ তারিখের পর।"],img:"m07",cap:["A mango tree at the horticulture centre, 3 July 2025","হর্টিকালচার সেন্টারের আমগাছ, ৩ জুলাই ২০২৫"],pos:"55% 50%"},
 {l:["A river afternoon","নদীর বিকেল"],t:["The last Ashwina are sold. The river is wide, and people come down to the boats at Rohanpur.","বিক্রি হয়ে যায় শেষ আশ্বিনা। নদী তখন চওড়া, বিকেলে নৌকার ঘাটে মানুষের ভিড়।"],img:"m08",cap:["The Mahananda, 6 August 2022","মহানন্দা, ৬ আগস্ট ২০২২"],pos:"60% 70%"},
 {l:["High water","ভরা নদী"],t:["The Padma can still rise. On 11 September 2026 it stood 29 cm below danger level and about 10,000 people in Shibganj were cut off by water.","পদ্মা তখনো বাড়তে পারে। ২০২৬ সালের ১১ সেপ্টেম্বর পানি ছিল বিপৎসীমার ২৯ সেন্টিমিটার নিচে, শিবগঞ্জে পানিবন্দি হন প্রায় ১০ হাজার মানুষ।"],img:"m09",cap:["The Mahananda, 27 September 2021","মহানন্দা, ২৭ সেপ্টেম্বর ২০২১"],pos:"75% 50%"},
 {l:["Twenty-two images","বাইশ পুতুলের পূজা"],t:["Barogharia keeps its Baish Putul Durga Puja, with a fair. Tikoil paints its walls once more for the festival.","বারোঘরিয়ায় হয় বাইশ পুতুলের দুর্গাপূজা, সঙ্গে মেলা। পূজা উপলক্ষে টিকইলের দেয়ালে আবার পড়ে নতুন রং।"],img:"m10",cap:["The Punarbhaba, 12 October 2024","পুনর্ভবা, ১২ অক্টোবর ২০২৪"],pos:"50% 50%"},
 {l:["Nabanna","নবান্ন"],t:["The aman rice is cut on the high red land of the Barind, around Nachole, and new rice goes into the pot.","নাচোলের দিকে বরেন্দ্রের উঁচু লাল মাটিতে আমন কাটা হয়, ঘরে ঘরে চলে নতুন চালের নবান্ন।"],img:"m11",cap:["A mud house at Tikoil, 30 July 2019","টিকইলের মাটির দোতলা, ৩০ জুলাই ২০১৯"],pos:"45% 50%"},
 {l:["Cold and victory","শীত আর বিজয়"],t:["On 14 December the town remembers Captain Jahangir, and on the 15th the day it was freed. On 19 December 2026 it was 11°C at Rohanpur.","১৪ ডিসেম্বর ক্যাপ্টেন জাহাঙ্গীরকে স্মরণের দিন, ১৫ ডিসেম্বর জেলা মুক্ত হওয়ার। ২০২৬ সালের ১৯ ডিসেম্বর রহনপুরে তাপমাত্রা ছিল ১১ ডিগ্রি।"],img:"m12",cap:["The Punarbhaba at Rohanpur, 11 December 2023","রহনপুরে পুনর্ভবা, ১১ ডিসেম্বর ২০২৩"],pos:"50% 60%"}];

const HISTORY=[
 [["1479","১৪৭৯"],["Darasbari Mosque is built in the reign of Yusuf Shah, when Gaur is the capital of Bengal.","গৌড় তখন বাংলার রাজধানী। সুলতান ইউসুফ শাহের আমলে গড়া হয় দারাসবাড়ি মসজিদ।"]],
 [["1493 to 1519","১৪৯৩–১৫১৯"],["In Alauddin Husain Shah’s reign Wali Muhammad builds Chhota Sona Mosque.","আলাউদ্দিন হোসেন শাহের আমলে ওয়ালী মুহম্মদ গড়েন ছোট সোনা মসজিদ।"]],
 [["1947","১৯৪৭"],["Until now part of Malda, the area joins Pakistan as a subdivision of Rajshahi. The centre of gambhira on this side of the border moves here too.","এত দিন ছিল মালদহের অংশ, দেশভাগে হয় রাজশাহীর মহকুমা। সীমান্তের এপারে গম্ভীরার কেন্দ্রও হয়ে ওঠে এই জনপদ।"]],
 [["1950","১৯৫০"],["Nachole’s sharecroppers, many of them Santals, clash with police on 5 January. Their leader Ila Mitra is arrested.","৫ জানুয়ারি নাচোলের বর্গাচাষিদের সঙ্গে পুলিশের সংঘর্ষ হয়, তাঁদের অনেকেই সাঁওতাল। গ্রেপ্তার হন নেত্রী ইলা মিত্র।"]],
 [["1971","১৯৭১"],["On 10 October the Pakistan army kills 47 villagers around Dorashia in Shibganj. Captain Jahangir falls at Rehaichar on 14 December. The town is freed on the 15th.","১০ অক্টোবর শিবগঞ্জের দোরশিয়া ও আশপাশে ৪৭ জন গ্রামবাসীকে হত্যা করে পাকিস্তানি বাহিনী। ১৪ ডিসেম্বর রেহাইচরে শহীদ হন ক্যাপ্টেন জাহাঙ্গীর। ১৫ ডিসেম্বর মুক্ত হয় শহর।"]],
 [["1984","১৯৮৪"],["Nawabganj becomes a district.","নবাবগঞ্জ জেলা হয়।"]],
 [["2019","২০১৯"],["The Khirsapat mango of Chapainawabganj becomes the country’s third registered geographical indication on 27 January.","২৭ জানুয়ারি দেশের তৃতীয় ভৌগোলিক নির্দেশক পণ্যের স্বীকৃতি পায় চাঁপাইনবাবগঞ্জের ক্ষীরশাপাত আম।"]]];

const LISTS={
 steps:[
 [["The nana","নানা"],["Grey beard, lungi, a mathal on his head and a stick in his hand. He is the elder who hears every complaint, and has an answer or a joke for it.","মুখে পাকা দাড়ি, পরনে লুঙ্গি, মাথায় মাথাল, হাতে লাঠি। সব নালিশ শোনেন তিনি, জবাবও দেন, কখনো ঠাট্টায়।"]],
 [["The nati","নাতি"],["Torn vest, gamchha knotted at the waist. He dances, teases, and says aloud what everyone in the crowd is thinking.","ছেঁড়া গেঞ্জি, কোমরে গামছা বাঁধা। সে নাচে, খুনসুটি করে, আর আসরের সবাই মনে মনে যা ভাবছে, তা মুখের ওপর বলে দেয়।"]],
 [["The refrain","ধুয়া"],["Talk turns to verse, verse turns to song, and each song comes back to its refrain. The two name a problem, then sing a way out of it.","কথা থেকে ছড়া, ছড়া থেকে গান, আর প্রতিবার ফিরে আসা ধুয়ায়। সমস্যার কথা ওঠে, গানেই মেলে তার সমাধান।"]]],
 words:[
 [["Nana","নানা"],["mother’s father; here, anyone you may complain to","মায়ের বাবা; আসরে তিনি নালিশ শোনার মানুষ"]],
 [["Nati","নাতি"],["the grandson who cannot keep quiet","যে নাতি চুপ থাকতে পারে না"]],
 [["Mathal","মাথাল"],["a farmer’s wide hat of woven bamboo","বাঁশের বোনা চওড়া টুপি, কৃষকের রোদ-বৃষ্টির ছাতা"]],
 [["Dhua","ধুয়া"],["the line a song keeps coming back to","গানের যে কলি বারবার ফিরে আসে"]],
 [["Mukul","মুকুল"],["mango blossom","আমের ফুল"]],
 [["Barind","বরেন্দ্র"],["the high land of red earth in the east","পূবের উঁচু লাল মাটির অঞ্চল"]]],
 folk:[
 [["Kalai ruti","কলাইয়ের রুটি"],["Black gram and rice flour, shaped between the palms and baked on a clay pan. It comes with mashed aubergine or chilli, and this district is its home.","মাষকলাই আর আতপ চালের আটা, দুই হাতের তালুতে গড়ে মাটির তাওয়ায় সেঁকা। সঙ্গে বেগুন বা মরিচ ভর্তা। এ রুটির জন্ম এই জেলাতেই।"]],
 [["Mangoes with names","নামওয়ালা আম"],["About 250 kinds are known, and local alkap verse recites their names. Khirsapat, Langra and Ashwina from here are registered by origin.","প্রায় আড়াইশ জাতের আম, সেসব নাম গাঁথা আছে আলকাপের ছড়ায়। এখানকার ক্ষীরশাপাত, ল্যাংড়া আর আশ্বিনা পেয়েছে জিআই স্বীকৃতি।"]],
 [["Alkap","আলকাপ"],["The other stage of this region: a night of song, dance, rhyme and comic scenes, played by a troupe under its master.","এ অঞ্চলের আরেক আসর। গান, নাচ, ছড়া আর হাসির পালা মিলিয়ে সরকারের নেতৃত্বে পুরো দলের পরিবেশনা।"]],
 [["Alpona","আলপনা"],["Tikoil’s painters now mix dried boroi, gum, old mango-stone kernels and chalk, soaked for days, so that a wall keeps its colour for more than a year.","শুকনো বরই, আঠা, পুরোনো আমের আঁটির শাঁস আর চকগুঁড়া কয়েক দিন ভিজিয়ে রং বানান টিকইলের শিল্পীরা। সে রং থাকে এক বছরের বেশি।"]]]};

const SOURCES=[
 ["Banglapedia: Gambhira gan","https://en.banglapedia.org/index.php/Gambhira_Gan"],
 ["Wikipedia Bangla: গম্ভীরা","https://bn.wikipedia.org/wiki/গম্ভীরা"],
 ["Alokito Chapainawabganj: Kutubul Alam","https://alokito-chapainawabganj.com/specialperson/কুতুবুল-আলম/"],
 ["Alokito Chapainawabganj: Rakibuddin","https://alokito-chapainawabganj.com/specialperson/রকিবুদ্দিন/"],
 ["Somoy News: gambhira on Pohela Boishakh, 2026","https://www.somoynews.tv/news/2026-04-14/YxwCLRxB"],
 ["Banglapedia: Ila Mitra","https://en.banglapedia.org/index.php/Mitra,_Ila"],
 ["Wikipedia: Manzoor Alam Beg","https://en.wikipedia.org/wiki/Manzoor_Alam_Beg"],
 ["Prothom Alo: the Kansat market opens, 2026","https://www.prothomalo.com/bangladesh/district/cpfwdnt64e"],
 ["Vromon Guide: Kansat mango market","https://vromonguide.com/place/kansat-mango-market"],
 ["Prothom Alo: the Raja’s garden at Kansat","https://www.prothomalo.com/bangladesh/কানসাট-রাজার-বাগান"],
 ["The Daily Star: the zamindar house at Kansat","https://www.thedailystar.net/country/zamindar-bari-verge-ruin-1386913"],
 ["BSS: mango blossom, February 2026","https://www.bssnews.net/district/362517"],
 ["Bangla Tribune: Khirsapat and the names of mangoes","https://www.banglatribune.com/country/rajshahi/412059/"],
 ["The Daily Star Bangla: GI status for Langra and Ashwina","https://bangla.thedailystar.net/news/bangladesh/news-493756"],
 ["Bangla Tribune: the mango calendar, 2026","https://www.banglatribune.com/country/rajshahi/946025/"],
 ["Bangla Tribune: Fazli and Ashwina","https://www.banglatribune.com/country/rajshahi/950351/"],
 ["The Daily Star Bangla: mango trees without rain, 2021","https://bangla.thedailystar.net/node/219177"],
 ["Prothom Alo: the alpona village","https://www.prothomalo.com/bangladesh/নববর্ষের-আবাহন-আলপনা-গ্রামে"],
 ["Bangla Tribune: a visit to Tikoil, 2026","https://www.banglatribune.com/journey/977290/"],
 ["Banglapedia: Chhota Sona Mosque","https://en.banglapedia.org/index.php/Chhota_Sona_Mosque"],
 ["The Daily Star: Chhota Sona Mosque","https://www.thedailystar.net/node/1477942"],
 ["Banglapedia: Darasbari Mosque","https://en.banglapedia.org/index.php/Darasbari_Mosque"],
 ["Banglapedia: Darasbari Madrasa","https://en.banglapedia.org/index.php/Darasbari_Madrasa"],
 ["BSS: Khania Dighi mosque","https://www.bssnews.net/bangla/tourism/288213"],
 ["Wikipedia Bangla: the octagonal tomb at Rohanpur","https://bn.wikipedia.org/wiki/রহনপুর_অষ্টভুজী_সমাধিসৌধ"],
 ["Banglapedia: Mahananda River","https://en.banglapedia.org/index.php/Mahananda_River"],
 ["Banglapedia: Nawabganj District","https://en.banglapedia.org/index.php/Nawabganj_District"],
 ["BSS: Chapainawabganj freed, 15 December 1971","https://www.bssnews.net/district/457099"],
 ["City Population: 2022 census","https://www.citypopulation.de/en/bangladesh/admin/70__chapai_nawabganj"],
 ["Banglapedia: Alkap gan","https://en.banglapedia.org/index.php/Alkap_Gan"],
 ["The Daily Star Bangla: kalai ruti","https://bangla.thedailystar.net/life-living/food-recipe/news-542446"],
 ["Bangla Tribune: Baish Putul puja and the fairs, 2026","https://www.banglatribune.com/country/rajshahi/941818/"],
 ["Ittefaq: high water in Shibganj, September 2026","https://www.ittefaq.com.bd/809130/"],
 ["Bangla Tribune: aman and nabanna in the Barind","https://www.banglatribune.com/country/rajshahi/873729/"],
 ["Daily Sangram: cold at Rohanpur, December 2026","https://dailysangram.com/bangladesh/country-news/qbaL0tph2aFe/"],
 ["Wikipedia: Banalata Express","https://en.wikipedia.org/wiki/Banalata_Express"],
 ["OpenStreetMap contributors: positions on the map","https://www.openstreetmap.org/copyright"]];
// [title, photographer, licence, page]
const CREDITS=[
 ["Tikoil Alpona village 3", "Shariful iea", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Tikoil_Alpona_village_3.jpg"],
 ["Tikoil Alpona Village", "Shariful iea", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Tikoil_Alpona_Village.jpg"],
 ["Green mango rush", "Mahinur11", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Green_mango_rush.jpg"],
 ["Patterns of mango market", "Mahinur11", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Patterns_of_mango_market.jpg"],
 ["Tikoil Alpona village 4", "Shariful iea", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Tikoil_Alpona_village_4.jpg"],
 ["Choto Sona Mosque - East South exposure", "Rocky Masum", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Choto_Sona_Mosque_-_East_South_exposure.jpg"],
 ["Choto Sona Mosque - wide view", "Rocky Masum", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Choto_Sona_Mosque_-_wide_view.jpg"],
 ["Darasbari Masjid 3", "Rangan Datta Wiki", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Darasbari_Masjid_3.jpg"],
 ["Darasbari Masjid 4", "Rangan Datta Wiki", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Darasbari_Masjid_4.jpg"],
 ["Darasbari Mosque - rear view", "Rocky Masum", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Darasbari_Mosque_-_rear_view.jpg"],
 ["Wide Angle View of Mohananda River", "S.M.M.Musabbir Uddin", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Wide_Angle_View_of_Mohananda_River.jpg"],
 ["মাথাল - চাঁপাইনবাবগঞ্জ - DSC00777", "Tahmid", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%AE%E0%A6%BE%E0%A6%A5%E0%A6%BE%E0%A6%B2_-_%E0%A6%9A%E0%A6%BE%E0%A6%81%E0%A6%AA%E0%A6%BE%E0%A6%87%E0%A6%A8%E0%A6%AC%E0%A6%BE%E0%A6%AC%E0%A6%97%E0%A6%9E%E0%A7%8D%E0%A6%9C_-_DSC00777.jpg"],
 ["Khania Dighi Mosque -Photo by Porag", "Porag61", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Khania_Dighi_Mosque_-Photo_by_Porag.jpg"],
 ["Kansat Palace", "Monawar Zahid Tonmoy", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Kansat_Palace.jpg"],
 ["Rohanpur Octagonal Tomb 04", "Nahid.rajbd", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Rohanpur_Octagonal_Tomb_04.jpg"],
 ["মহানন্দা সেতু", "Asif Ahmed", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%AE%E0%A6%B9%E0%A6%BE%E0%A6%A8%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%BE_%E0%A6%B8%E0%A7%87%E0%A6%A4%E0%A7%81.jpg"],
 ["Tikoil Alpona village 2", "Shariful iea", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Tikoil_Alpona_village_2.jpg"],
 ["MahanandaRiver", "Mahbubcsedu", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:MahanandaRiver.jpg"],
 ["কালো দোচরা (Red-naped Ibis), pseudibis papillosa, বাখর আলী, মহানন্দা নদীর চর, চাঁপাইনবাবগঞ্জ, বাংলাদেশ।", "Asmarifulanam", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%95%E0%A6%BE%E0%A6%B2%E0%A7%8B_%E0%A6%A6%E0%A7%8B%E0%A6%9A%E0%A6%B0%E0%A6%BE_(Red-naped_Ibis),_pseudibis_papillosa,_%E0%A6%AC%E0%A6%BE%E0%A6%96%E0%A6%B0_%E0%A6%86%E0%A6%B2%E0%A7%80,_%E0%A6%AE%E0%A6%B9%E0%A6%BE%E0%A6%A8%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%BE_%E0%A6%A8%E0%A6%A6%E0%A7%80%E0%A6%B0_%E0%A6%9A%E0%A6%B0,_%E0%A6%9A%E0%A6%BE%E0%A6%81%E0%A6%AA%E0%A6%BE%E0%A6%87%E0%A6%A8%E0%A6%AC%E0%A6%BE%E0%A6%AC%E0%A6%97%E0%A6%9E%E0%A7%8D%E0%A6%9C,_%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6%E0%A5%A4.jpg"],
 ["Choto Sona Masjid 1", "Rangan Datta Wiki", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Choto_Sona_Masjid_1.jpg"],
 ["Pathway of Mahananda River", "S.M.M.Musabbir Uddin", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Pathway_of_Mahananda_River.jpg"],
 ["Kansat (bengali swerts)", "শক্তিশেল", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Kansat_(bengali_swerts).jpg"],
 ["A mango tree at Horticulture at Chapainawabganj, Bangladesh", "Shamim Ahammed sumon", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:A_mango_tree_at_Horticulture_at_Chapainawabganj,_Bangladesh.jpg"],
 ["A beautiful afternoon at The Mohananda River.", "She looked", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:A_beautiful_afternoon_at_The_Mohananda_River..jpg"],
 ["Mohananda River", "Masud Rana 25", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Mohananda_River.jpg"],
 ["পূর্ণভবা নদী", "S.M.M.Musabbir Uddin", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%AA%E0%A7%82%E0%A6%B0%E0%A7%8D%E0%A6%A3%E0%A6%AD%E0%A6%AC%E0%A6%BE_%E0%A6%A8%E0%A6%A6%E0%A7%80.jpg"],
 ["Tikoil Alpona village 6", "Shariful iea", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Tikoil_Alpona_village_6.jpg"],
 ["Punarbhaba River Musabbir", "S.M.M.Musabbir Uddin", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Punarbhaba_River_Musabbir.jpg"]];

const CONTENT={title:["Chapainawabganj, where complaints are sung to Nana","চাঁপাইনবাবগঞ্জ, সব নালিশ নানার কাছে"],
 scenes:[["Nana and nati","নানা-নাতি"],["Gambhira","গম্ভীরা"],["Kansat","কানসাট"],["Tikoil","টিকইল"],["Chhota Sona","ছোট সোনা মসজিদ"],["Darasbari","দারাসবাড়ি"],["Mahananda","মহানন্দা"],["People","মানুষ"],["Onward","সামনে"]],
 people:PEOPLE,places:PLACES,months:MONTHS,history:HISTORY,lists:LISTS,sources:SOURCES,credits:CREDITS};
