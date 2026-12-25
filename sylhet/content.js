// Everything here is a pair: [English, বাংলা]. Every fact needs a line in SOURCES.
const PEOPLE=[
 {s:"ꠀꠛ꠆ꠖꠥꠟ ꠇꠞꠤꠝ",n:["Maulvi Abdul Karim","মৌলভি আবদুল করিম"],y:["19th century, Sylhet town","উনিশ শতক, সিলেট শহর"],t:["He had metal type cast for Nagri and set up the Islamia Press in Sylhet. Until then the books had to be copied by hand.","নাগরী হরফের ছাপার টাইপ তৈরি করিয়ে সিলেটে বসান ইসলামিয়া প্রেস। তার আগে এসব বই হাতে নকল করতে হতো।"]},
 {s:"ꠍꠣꠖꠦꠇ ꠀꠟꠤ",n:["Munshi Sadeq Ali","মুনশি সাদেক আলী"],y:["About 1800 to 1862","আনুমানিক ১৮০০–১৮৬২"],t:["Halatunnabi, his life of the Prophet in verse, was the most widely read book in Nagri. He was born near Kulaura, now in Moulvibazar district.","পদ্যে লেখা তাঁর নবীজীবনী ‘হালতুন্নবী’ নাগরীর সবচেয়ে পড়া বই। জন্ম কুলাউড়ার কাছে, এখনকার মৌলভীবাজার জেলায়।"]},
 {s:"ꠖꠤꠟꠅꠀꠞ",n:["Dilwar","দিলওয়ার"],y:["1937 to 2013, Bharthokhola","১৯৩৭–২০১৩, ভার্থখোলা"],t:["Born in Bharthokhola on the south bank of the Surma. People call him the poet of the masses. He won the Ekushey Padak in 2008.","সুরমার দক্ষিণ পাড়ে ভার্থখোলার ছেলে। পাঠকের কাছে তিনি গণমানুষের কবি। একুশে পদক পান ২০০৮ সালে।"]},
 {s:"ꠉ. ꠌ. ꠖꠦꠛ",n:["G. C. Dev","গোবিন্দ চন্দ্র দেব"],y:["1907 to 1971, Lauta, Beanibazar","১৯০৭–১৯৭১, লাউতা, বিয়ানীবাজার"],t:["A philosopher who taught at Dhaka University. The Pakistan army killed him at the start of the 1971 genocide.","ঢাকা বিশ্ববিদ্যালয়ের দর্শনের শিক্ষক। ১৯৭১ সালে গণহত্যার শুরুতেই পাকিস্তানি সেনারা তাঁকে হত্যা করে।"]},
 {s:"ꠡꠣꠟꠝꠣꠘ ꠡꠣꠢ",n:["Salman Shah","সালমান শাহ"],y:["1971 to 1996, Sylhet town","১৯৭১–১৯৯৬, সিলেট শহর"],t:["The film star of the nineties, dead at 24. He is buried in the graveyard of Shah Jalal’s dargah, and fans still come.","নব্বইয়ের দশকের নায়ক, চলে গেছেন মাত্র ২৪ বছর বয়সে। কবর শাহজালালের দরগাহ প্রাঙ্গণে, ভক্তরা আজও আসেন।"]}];

// ll: [latitude, longitude]. note: whenever the picture is not of this exact place
const PLACES=[
 {n:["Dargah of Shah Jalal","শাহজালালের দরগাহ"],ll:[24.9022,91.866],img:"gate",t:["The tomb stands on a small hill in the middle of town. Below it are the pigeons and an old kitchen with three brass cauldrons, the largest five feet high. Only men may go up to the tomb itself.","শহরের মাঝখানে ছোট টিলার ওপর মাজার। নিচে জালালি কইতর, আর পুরোনো লঙ্গরখানায় তিনটি পিতলের ডেগ, বড়টি পাঁচ ফুট উঁচু। মাজারের কাছে শুধু পুরুষেরা যেতে পারেন।"],w:["Early morning or evening. Dress modestly","ভোরে বা সন্ধ্যায়। শালীন পোশাকে যান"],h:["Dargah Mahalla, by rickshaw from anywhere in town","দরগাহ মহল্লায়, শহরের যেকোনো জায়গা থেকে রিকশায়"]},
 {n:["The clock and Keane Bridge","আলী আমজদের ঘড়ি ও কিন ব্রিজ"],ll:[24.8884,91.8678],img:"clockplace",t:["They stand side by side on the Surma. The steel bridge opened in 1936, was blown up in 1971 and rebuilt after the war. It is now for people on foot.","সুরমার পাড়ে দুটো পাশাপাশি। লোহার সেতুটি চালু হয় ১৯৩৬ সালে, ১৯৭১-এ উড়িয়ে দেওয়া হয়, যুদ্ধের পর আবার জোড়া লাগে। এখন শুধু হেঁটে পার হওয়া যায়।"],w:["Late afternoon, then stay for the lights","বিকেলে যান, আলো জ্বলা পর্যন্ত থাকুন"],h:["Chandni Ghat, on the north bank","চাঁদনীঘাটে, সুরমার উত্তর পাড়ে"]},
 {n:["Malnichhara tea garden","মালনীছড়া চা বাগান"],ll:[24.9355,91.8695],img:"sign",t:["The country’s oldest commercial tea garden. The year 1854 is written on its slope in white.","দেশের সবচেয়ে পুরোনো বাণিজ্যিক চা বাগান। টিলার গায়ে সাদা রঙে লেখা ১৮৫৪।"],w:["Early morning. The leaf is greenest in the rains","ভোরে। পাতা সবচেয়ে সবুজ বর্ষায়"],h:["On Airport Road, a short ride from town. Ask at the gate before you walk in","এয়ারপোর্ট রোডে, শহর থেকে অল্প পথ। ঢোকার আগে গেটে অনুমতি নিন"]},
 {n:["Ratargul","রাতারগুল"],ll:[25.0083,91.9244],img:"aerial",t:["A forest that stands in water for months. Small wooden boats wait at the ghat and take you in among the trees.","মাসের পর মাস পানিতে দাঁড়িয়ে থাকা বন। ঘাটে ছোট ডিঙি থাকে, তাতে চড়ে ঢুকতে হয় গাছের ভেতর।"],w:["July to October for the flooded forest","জুলাই থেকে অক্টোবর, যখন বন ডুবে থাকে"],h:["About 26 km from town, in Gowainghat","শহর থেকে প্রায় ২৬ কিলোমিটার, গোয়াইনঘাটে"]},
 {n:["Sada Pathor","সাদা পাথর"],ll:[25.1719,91.7517],img:"sada",t:["White stones and cold clear water at Bholaganj, right under the Meghalaya hills. This picture is from September 2025, after the looted stones were put back.","ভোলাগঞ্জে মেঘালয়ের পাহাড়ের ঠিক নিচে সাদা পাথর আর ঠান্ডা স্বচ্ছ পানি। ছবিটি ২০২৫ সালের সেপ্টেম্বরের, লুট হওয়া পাথর ফেরত আনার পর।"],w:["June to October","জুন থেকে অক্টোবর"],h:["By road to Bholaganj in Companiganj, then a boat from the ghat","সড়কপথে কোম্পানীগঞ্জের ভোলাগঞ্জ, তারপর ঘাট থেকে নৌকা"]},
 {n:["Bichnakandi","বিছানাকান্দি"],ll:[25.167,91.888],img:"bichna",t:["Several hill streams come down between two slopes and spread over a bed of stones.","দুই পাহাড়ের ফাঁক দিয়ে নেমে আসা ঝরনার পানি ছড়িয়ে পড়ে পাথরের বিছানায়।"],w:["July to October. In winter there are stones but little water","জুলাই থেকে অক্টোবর। শীতে পাথর থাকে, পানি কম"],h:["In Gowainghat, by road and then by boat","গোয়াইনঘাটে, সড়কপথে গিয়ে তারপর নৌকা"]},
 {n:["Jaflong","জাফলং"],ll:[25.1633,92.0175],img:"jaflong",t:["The Piyain river leaves the hills here, over a bed of pebbles. Tea gardens and Khasi villages are close by.","পাহাড় ছেড়ে পিয়াইন নদী এখানে নামে নুড়ির ওপর দিয়ে। কাছেই চা বাগান আর খাসিয়াপুঞ্জি।"],w:["The rains for the waterfall, winter for clear water","ঝরনা দেখতে বর্ষা, স্বচ্ছ পানি দেখতে শীত"],h:["On the Tamabil road in Gowainghat","তামাবিল সড়ক ধরে গোয়াইনঘাটের শেষ মাথায়"]},
 {n:["Dibir Haor","ডিবির হাওর"],ll:[25.149,92.128],img:"dibir",t:["Four linked wetlands under the Jaintia hills, about 900 acres, that turn red with water lilies.","জৈন্তা পাহাড়ের নিচে পাশাপাশি চারটি বিল, প্রায় ৯০০ একর। লাল শাপলায় ভরে যায় পুরোটা।"],w:["November to January, at dawn. The flowers close in the sun","নভেম্বর থেকে জানুয়ারি, ভোরে। রোদ উঠলে ফুল বুজে যায়"],h:["About 42 km from town, in Jaintapur","শহর থেকে প্রায় ৪২ কিলোমিটার, জৈন্তাপুরে"]},
 {n:["The stones of Jaintapur","জৈন্তাপুরের মেগালিথ"],ll:[25.125,92.1167],img:"megalith",t:["Standing stones and stone tables of the old Jaintia kingdom. Banglapedia counts 25 upright and 32 flat, and knows of no others in Bangladesh.","পুরোনো জৈন্তা রাজ্যের খাড়া পাথর আর পাথরের বেদি। বাংলাপিডিয়ার হিসাবে খাড়া ২৫টি, শোয়ানো ৩২টি। দেশে এমন পাথর আর কোথাও পাওয়া যায়নি।"],w:["Daytime","দিনের বেলা"],h:["In Jaintapur bazar, on the way to Jaflong","জৈন্তাপুর বাজারে, জাফলং যাওয়ার পথেই"]},
 {n:["Lalakhal","লালাখাল"],ll:[25.1169,92.1821],img:"lalagreen",t:["Khal means canal, but this is a stretch of the Shari river. The water goes from green to turquoise, and you travel up it by boat.","নামে খাল, আসলে সারি নদীরই একটা অংশ। পানি কোথাও সবুজ, কোথাও ফিরোজা। ঘুরতে হয় নৌকায়।"],w:["November to March, when the colour is strongest","নভেম্বর থেকে মার্চ, তখন রং সবচেয়ে গাঢ়"],h:["Boats leave from Sarighat in Jaintapur","জৈন্তাপুরের সারিঘাট থেকে নৌকা ছাড়ে"]}];

// January to December. mm and days: normal rain, 1991 to 2020. cap: place and date of the picture
const MONTHS=[
 {mm:7,d:1,l:["The driest month","সবচেয়ে শুকনো মাস"],t:["Seven millimetres of rain, most years on a single day. Lalakhal is at its bluest now.","বৃষ্টি সাত মিলিমিটার, তা-ও মোটে এক দিন। লালাখালের পানি এ সময়েই সবচেয়ে নীল।"],img:"lala",cap:["Lalakhal, 1 January 2016","লালাখাল, ১ জানুয়ারি ২০১৬"]},
 {mm:38,d:3,l:["Goalgadda beans","গোয়ালগাদ্দার শিম"],t:["Golapganj picks its long flat beans, and some are packed off to relatives abroad. Hatkora trees come into flower.","গোলাপগঞ্জে ওঠে গোয়ালগাদ্দার শিম, কিছু চলে যায় বিদেশে থাকা স্বজনের কাছে। হাতকরা গাছে আসে ফুল।"],img:"lilies",cap:["Dibir Haor, 3 February 2024","ডিবির হাওর, ৩ ফেব্রুয়ারি ২০২৪"]},
 {mm:127,d:7,l:["First leaves","প্রথম কুঁড়ি"],t:["After the first rain the pruned tea bushes put out new leaf, and plucking begins again.","প্রথম বৃষ্টিতে ছাঁটা চা গাছে নতুন কুঁড়ি আসে। আবার শুরু হয় পাতা তোলা।"],img:"march",cap:["Malnichhara, 8 March 2014","মালনীছড়া, ৮ মার্চ ২০১৪"]},
 {mm:382,d:15,l:["The Sunday fair","রবিবারের মেলা"],t:["On the Sundays of Chaitra, mid-March to mid-April, a fair fills the grounds of the Chaitanya temple at Dhakadakshin.","চৈত্র মাসের প্রতি রবিবার ঢাকাদক্ষিণে শ্রীচৈতন্যের মন্দির ঘিরে মেলা বসে। চৈত্র মানে মার্চের মাঝামাঝি থেকে এপ্রিলের মাঝামাঝি।"],img:"boishakh",cap:["Jaflong on Pohela Boishakh, 14 April 2018","পয়লা বৈশাখে জাফলং, ১৪ এপ্রিল ২০১৮"]},
 {mm:590,d:22,l:["The sky opens","আকাশ খুলে যায়"],t:["Rain on 22 days out of 31. In 2026 the yearly urs of Shah Jalal fell on 7 and 8 May; it follows the moon, so the date moves.","৩১ দিনের ২২ দিনই বৃষ্টি। ২০২৬ সালে শাহজালালের ওরস ছিল ৭ ও ৮ মে। চাঁদের হিসাবে হয় বলে তারিখ প্রতিবছর সরে।"],img:"lalaboats",cap:["Lalakhal, 20 May 2026","লালাখাল, ২০ মে ২০২৬"]},
 {mm:795,d:26,l:["The wettest month","সবচেয়ে ভেজা মাস"],t:["Nearly 800 millimetres. In June 2022 the water came into the city itself, and about 84 percent of the district was flooded.","প্রায় ৮০০ মিলিমিটার। ২০২২ সালের জুনে পানি ঢুকেছিল শহরের ভেতরেও, ডুবে গিয়েছিল জেলার প্রায় ৮৪ শতাংশ।"],img:"watch",cap:["Ratargul, 30 June 2019","রাতারগুল, ৩০ জুন ২০১৯"]},
 {mm:723,d:28,l:["Rain almost every day","প্রায় রোজ বৃষ্টি"],t:["Rain on 28 days. The hills across the border run white with waterfalls. Mayabi, at Jaflong, is one you can walk to.","বৃষ্টি হয় ২৮ দিন। সীমান্তের ওপারের পাহাড় সাদা হয়ে থাকে ঝরনায়। জাফলংয়ের মায়াবী ঝরনার কাছে হেঁটেই যাওয়া যায়।"],img:"mayabi",cap:["Mayabi waterfall, 13 July 2025","মায়াবী ঝরনা, ১৩ জুলাই ২০২৫"]},
 {mm:609,d:26,l:["The forest is full","বন এখন ভরা"],t:["Ratargul is deep in water and the branches meet over the boat. Mind the leeches, and the snakes that climb the trees.","রাতারগুলে গভীর পানি, ডালপালা মিলেছে নৌকার মাথার ওপর। জোঁক আর গাছে ওঠা সাপ থেকে সাবধান।"],img:"tunnel",cap:["Ratargul, 30 August","রাতারগুল, ৩০ আগস্ট"]},
 {mm:496,d:20,l:["Gaps in the clouds","মেঘের ফাঁকে রোদ"],t:["The rain comes in bursts now, with sun between. The rivers are still full and the evenings are long and red.","একপশলা বৃষ্টি, তারপর রোদ। নদী তখনো ভরা, সন্ধ্যা নামে লাল হয়ে।"],img:"sunset",cap:["Jaflong, 4 September 2019","জাফলং, ৪ সেপ্টেম্বর ২০১৯"]},
 {mm:201,d:10,l:["The rain lets go","বৃষ্টির ছুটি"],t:["The best balance of water and dry roads. Everyone knows it, so book a room before the puja holidays.","পানিও আছে, রাস্তাও শুকনো। কথাটা সবাই জানে, তাই পূজার ছুটির আগে হোটেল ঠিক করে রাখুন।"],img:"oar",cap:["Ratargul, 5 October","রাতারগুল, ৫ অক্টোবর"]},
 {mm:25,d:2,l:["Mist and red lilies","কুয়াশা আর লাল শাপলা"],t:["Mornings turn misty. The lilies open at Dibir Haor, and you have to be there before the sun is up.","সকালে কুয়াশা নামে। ডিবির হাওরে ফোটে লাল শাপলা, দেখতে হলে পৌঁছাতে হবে সূর্য ওঠার আগে।"],img:"mist",cap:["A tea garden at Jaflong, 4 November","জাফলংয়ের চা বাগান, ৪ নভেম্বর"]},
 {mm:10,d:1,l:["Tea is cut back","চা গাছ ছাঁটা"],t:["The gardens prune their bushes and rest. On 15 December the town marks the day it was freed in 1971, one day before the country.","বাগানে চা গাছ ছেঁটে দেওয়া হয়, পাতা তোলা বন্ধ। ১৯৭১ সালের ১৫ ডিসেম্বর মুক্ত হয়েছিল সিলেট, দেশ স্বাধীন হওয়ার এক দিন আগে।"],img:"bridge",cap:["Keane Bridge, 30 December 2023","কিন ব্রিজ, ৩০ ডিসেম্বর ২০২৩"]}];

const HISTORY=[
 [["1303","১৩০৩"],["Shah Jalal arrives and Sylhet comes under the sultans of Bengal.","শাহজালাল আসেন, সিলেট যুক্ত হয় বাংলার সুলতানি শাসনে।"]],
 [["1782","১৭৮২"],["Sylhet becomes a district under the East India Company.","ইস্ট ইন্ডিয়া কোম্পানির আমলে সিলেট জেলা হয়।"]],
 [["1835","১৮৩৫"],["The British take the Jaintia kingdom, whose capital was at Jaintapur.","জৈন্তা রাজ্য দখল করে ব্রিটিশরা। রাজধানী ছিল জৈন্তাপুরে।"]],
 [["1874","১৮৭৪"],["Sylhet is moved from Bengal to the new province of Assam. It stays there for most of the next seventy years.","বাংলা থেকে কেটে সিলেটকে জোড়া হয় নতুন প্রদেশ আসামের সঙ্গে। পরের সত্তর বছরের বেশির ভাগ সময় সেখানেই ছিল।"]],
 [["1947","১৯৪৭"],["People vote on which country to join. Sylhet goes to East Bengal; a part around Karimganj stays in India.","কোন দেশে যাবে, তা ঠিক হয় গণভোটে। সিলেট আসে পূর্ব বাংলায়, করিমগঞ্জের দিকটা থেকে যায় ভারতে।"]],
 [["1971","১৯৭১"],["On 18 April the Pakistan army kills more than forty people at the Tarapur tea garden. Sylhet is freed on 15 December.","১৮ এপ্রিল তারাপুর চা বাগানে চল্লিশের বেশি মানুষকে হত্যা করে পাকিস্তানি সেনারা। সিলেট মুক্ত হয় ১৫ ডিসেম্বর।"]],
 [["1984","১৯৮৪"],["Old Sylhet is split in four: Sylhet, Sunamganj, Moulvibazar and Habiganj.","পুরোনো সিলেট ভেঙে হয় চার জেলা: সিলেট, সুনামগঞ্জ, মৌলভীবাজার ও হবিগঞ্জ।"]],
 [["1995","১৯৯৫"],["On 1 August the four together become Sylhet Division.","১ আগস্ট চার জেলা মিলে হয় সিলেট বিভাগ।"]]];

const LISTS={
 puthi:[
  [["1549","১৫৪৯"],["The oldest known manuscript, a work called Talib Huson, carries this date.","সবচেয়ে পুরোনো যে পাণ্ডুলিপির কথা জানা যায়, সেই ‘তালিব হুসন’-এর গায়ে এই সাল।"]],
  [["1860s","১৮৬০-এর দশক"],["Maulvi Abdul Karim has type cast for the letters and opens the Islamia Press in town.","মৌলভি আবদুল করিম হরফের টাইপ বানিয়ে শহরে ইসলামিয়া প্রেস খোলেন।"]],
  [["1971","১৯৭১"],["The press is reported to have burned in the war. After that hardly anyone prints in Nagri.","যুদ্ধের সময় প্রেসটি পুড়ে যায় বলে জানা যায়। এরপর নাগরীতে ছাপা প্রায় থেমে যায়।"]],
  [["2005","২০০৫"],["The letters get their own place in Unicode, so phones and computers can show them.","ইউনিকোডে নিজের জায়গা পায় নাগরী। ফোনে আর কম্পিউটারে লেখা যায়।"]],
  [["Now","এখন"],["The letters are back in town: on the monument at Nagri Chattar and on a shop sign at Ambarkhana.","হরফগুলো আবার শহরে ফিরেছে, নাগরী চত্বরের স্তম্ভে, আম্বরখানার দোকানের সাইনবোর্ডেও।"]]],
 aro:[
  [["Lakri tora","লাকড়ি তোড়া"],["On 26 Shawwal hundreds of people walk from the dargah to the Lakkatura tea garden and carry back firewood for the urs. The story goes that Shah Jalal did it to show that a woodcutter is no one’s lesser.","২৬ শাওয়াল দরগাহ থেকে শত শত মানুষ হেঁটে যান লাক্কাতুরা চা বাগানে, ওরসের রান্নার লাকড়ি আনতে। কথিত আছে, কাঠুরিয়াও কারও চেয়ে ছোট নয়, তা বোঝাতেই শাহজালাল এই রীতি চালু করেন।"]],
  [["Shital pati","শীতলপাটি"],["A cool mat woven from strips of the murta plant. In 2017 UNESCO put the shital pati of the Sylhet region on its heritage list.","মুর্তা গাছের বেতি দিয়ে বোনা ঠান্ডা পাটি। ২০১৭ সালে সিলেট অঞ্চলের শীতলপাটি ইউনেসকোর ঐতিহ্যের তালিকায় ওঠে।"]],
  [["Goalgadda beans","গোয়ালগাদ্দার শিম"],["Long, flat beans from Golapganj. The best ones are sorted out and sent abroad, because Sylhetis in London ask for them.","গোলাপগঞ্জের লম্বা চ্যাপ্টা শিম। ভালোগুলো বেছে পাঠানো হয় বিদেশে, লন্ডনি আত্মীয়দের বড় প্রিয়।"]]],
 trip:[
  [["Train","ট্রেন"],["Several trains run from Dhaka every day. While the highway is being widened this is the surest way.","ঢাকা থেকে রোজ কয়েকটি ট্রেন আসে। মহাসড়কের কাজ চলার সময় এটাই সবচেয়ে ভরসার পথ।"]],
  [["Air","বিমান"],["Flights from Dhaka land at Osmani International Airport, just north of town.","ঢাকা থেকে বিমান নামে ওসমানী আন্তর্জাতিক বিমানবন্দরে, শহরের ঠিক উত্তরে।"]],
  [["Bus","বাস"],["In October 2026 the six-hour trip from Dhaka was taking ten to twelve because of roadworks.","২০২৬ সালের অক্টোবরে সড়কের কাজের কারণে ঢাকা থেকে ছয় ঘণ্টার পথ লাগছিল দশ থেকে বারো ঘণ্টা।"]],
  [["Around the district","জেলার ভেতরে"],["Hire a CNG or a microbus for the day. The road to Sada Pathor was good in October 2026; the roads to Jaflong, Bichnakandi, Ratargul and Lalakhal were broken in places.","সারা দিনের জন্য সিএনজি বা মাইক্রোবাস নিন। ২০২৬ সালের অক্টোবরে সাদা পাথরের রাস্তা ছিল ভালো, জাফলং, বিছানাকান্দি, রাতারগুল আর লালাখালের রাস্তা জায়গায় জায়গায় ভাঙা।"]]]};

const SOURCES=[
 ["Banglapedia: Sylheti Nagri","https://en.banglapedia.org/index.php/Sylheti_Nagri"],
 ["Wikipedia: Sylheti Nagri","https://en.wikipedia.org/wiki/Sylheti_Nagri"],
 ["Unicode: Syloti Nagri block","https://en.wikipedia.org/wiki/Syloti_Nagri_(Unicode_block)"],
 ["Jago News: নাগরী লিপি","https://www.jagonews24.com/feature/article/1156270"],
 ["Banglapedia: Sylhet District","https://en.banglapedia.org/index.php/Sylhet_District"],
 ["Banglapedia: Shah Jalal (R)","https://en.banglapedia.org/index.php/Shah_Jalal_(R)"],
 ["Banglapedia: Tea Industry","https://en.banglapedia.org/index.php/Tea_Industry"],
 ["Banglapedia: Jaintapur","https://en.banglapedia.org/index.php/Jaintapur"],
 ["Banglapedia: Chaitanya, Sri","https://en.banglapedia.org/index.php/Chaitanya,_Sri"],
 ["Wikipedia: Ratargul Swamp Forest","https://en.wikipedia.org/wiki/Ratargul_Swamp_Forest"],
 ["Wikipedia: Shah Jalal Dargah","https://en.wikipedia.org/wiki/Shah_Jalal_Dargah"],
 ["Wikipedia: Lalakhal","https://en.wikipedia.org/wiki/Lalakhal"],
 ["Ekushey TV: সাদা পাথর","https://www.ekushey-tv.com/country-news/1360873111111165510"],
 ["Wikipedia: Ali Amjad’s Clock","https://en.wikipedia.org/wiki/Ali_Amjad%27s_Clock"],
 ["Wikipedia: Keane Bridge","https://en.wikipedia.org/wiki/Keane_Bridge"],
 ["Wikipedia: Jalali Kobutor","https://bn.wikipedia.org/wiki/জালালী_কবুতর"],
 ["Bangla Tribune: সাতকরা","https://www.banglatribune.com/country/news/240313"],
 ["Beyond Banglatown: seafarers","https://beyondbanglatown.org.uk/globe/empire-trade-seafarers-spice/"],
 ["bdnews24: শাহজালালের ওরস","https://bangla.bdnews24.com/samagrabangladesh/27a1b7341789"],
 ["UNESCO: Shital Pati weaving of Sylhet","https://ich.unesco.org/en/RL/traditional-art-of-shital-pati-weaving-of-sylhet-01112"],
 ["Prothom Alo: গোয়ালগাদ্দার শিম","https://www.prothomalo.com/bangladesh/district/e8he8hrj5m"],
 ["Prothom Alo: ডিবির হাওর","https://www.prothomalo.com/bangladesh/district/00aplh1xlj"],
 ["Bangla Tribune: লাল শাপলার বিল","https://www.banglatribune.com/journey/988451"],
 ["Sara Bangla: সিলেটের সড়ক","https://sarabangla.net/bangladesh/post-1212534/"],
 ["United Nations: flash floods, 19 June 2022","https://m.reliefweb.int/report/3858093/bangladesh/bangladesh-2022-severe-flash-flood-office-un-resident-coordinator-situation-update-1-19-june-2022"],
 ["Prothom Alo: তারাপুর চা-বাগানে গণহত্যা","https://www.prothomalo.com/bangladesh/সিলেটের-তারাপুর-চা-বাগানে-গণহত্যার-স্বীকৃতি-দাবি"],
 ["Wikipedia: দিলওয়ার","https://bn.wikipedia.org/wiki/দিলওয়ার"],
 ["Wikipedia: Govinda Chandra Dev","https://en.wikipedia.org/wiki/Govinda_Chandra_Dev"],
 ["Wikipedia: Salman Shah","https://en.wikipedia.org/wiki/Salman_Shah"],
 ["Rain normals 1991 to 2020 (NOAA, WMO)","https://en.wikipedia.org/wiki/Template:Sylhet_weatherbox"]];

const CREDITS=[
 ["Tea Garden in Malini chora Sylhet Bangladesh (3)", "Shahnoor Habib Munmun", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Tea_Garden_in_Malini_chora_Sylhet_Bangladesh_(3).JPG"],
 ["Kalagul Tea Garden, Sylhet -1", "Anik Sarker", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Kalagul_Tea_Garden,_Sylhet_-1.jpg"],
 ["Sacred Pigeons", "David Stanley", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Sacred_Pigeons.jpg"],
 ["Malnicherra Tea Estate 02", "Redmin", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Malnicherra_Tea_Estate_02.jpg"],
 ["Ratargul Swamp Forest, Sylhet", "S M Mahfuzul Islam Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Ratargul_Swamp_Forest,_Sylhet.jpg"],
 ["Ratargul swamp 4 June", "Girlinstress33", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Ratargul_swamp_4_June.jpg"],
 ["Ratargul 785 retouched", "Original: Abdulmominbd Derivative work: Aristeas Derivative work: Iifar", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Ratargul_785_retouched.jpg"],
 ["Ratargul Swamp Forest, Sylhet.", "Sumon Mallick", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Ratargul_Swamp_Forest,_Sylhet..jpg"],
 ["Malnicherra Tea Estate - Sylhet Division - Bangladesh", "Adam Jones from Kelowna, BC, Canada", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Malnicherra_Tea_Estate_-_Sylhet_Division_-_Bangladesh.jpg"],
 ["Mayabi Waterfall, Jaflong, Sylhet", "Derived Constant", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Mayabi_Waterfall,_Jaflong,_Sylhet.jpg"],
 ["Ratargul 0276", "Abdulmominbd", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Ratargul_0276.jpg"],
 ["Jaflong Sylhet", "Abdul Momin", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Jaflong_Sylhet.jpg"],
 ["Megalithik monuments of jainta", "Swarup chakraborty", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Megalithik_monuments_of_jainta.jpg"],
 ["Boats at Lalakhal, Sylhet, Bangladesh", "Al Riaz Uddin", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Boats_at_Lalakhal,_Sylhet,_Bangladesh.jpg"],
 ["Jaflong, Sylhet (2025)", "Derived Constant", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Jaflong,_Sylhet_(2025).jpg"],
 ["Jaflong,sylhet", "Ishteaque", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Jaflong,sylhet.jpg"],
 ["Bholaganj Sada Pathor", "Rahirafsan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Bholaganj_Sada_Pathor.jpg"],
 ["Shah Jalal Dargah Gate at Night", "Rocky Masum", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Shah_Jalal_Dargah_Gate_at_Night.jpg"],
 ["The Keane Bridge over the Surma River, Sylhet, Bangladesh", "Tarunno", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:The_Keane_Bridge_over_the_Surma_River,_Sylhet,_Bangladesh.jpg"],
 ["লালা খাল", "Kamrul Hasan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%B2%E0%A6%BE%E0%A6%B2%E0%A6%BE_%E0%A6%96%E0%A6%BE%E0%A6%B2.jpg"],
 ["Migratory Birds in Nature of Bangladesh", "Md Rafayat Haque Khan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Migratory_Birds_in_Nature_of_Bangladesh.jpg"],
 ["Bichnakandi, Sylhet", "Syed Sajidul Islam", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Bichnakandi,_Sylhet.jpg"],
 ["Sundown at Jaflong", "Nazim uddin shawon", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Sundown_at_Jaflong.jpg"],
 ["Ratargul Swamp Forest in monsoon", "Jannatul Naeem Shemmi", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Ratargul_Swamp_Forest_in_monsoon.jpg"],
 ["Sada Pathor, Bholaganj, Companyganj, Sylhet 20250907~2", "Firuz Ahmmed", "CC0", "https://commons.wikimedia.org/wiki/File:Sada_Pathor,_Bholaganj,_Companyganj,_Sylhet_20250907~2.jpg"],
 ["Lalakhal, Sharighat, Sylhet, Bangladesh", "Fahadzyl", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Lalakhal,_Sharighat,_Sylhet,_Bangladesh.jpg"],
 ["শাপলা বিল", "মোঃ খায়রুল ইসলাম", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%B6%E0%A6%BE%E0%A6%AA%E0%A6%B2%E0%A6%BE_%E0%A6%AC%E0%A6%BF%E0%A6%B2.jpg"],
 ["আলী আমজাদের ঘড়ি ও পিছনে কীন ব্রিজ", "Manish Bhadra Arnab", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%86%E0%A6%B2%E0%A7%80_%E0%A6%86%E0%A6%AE%E0%A6%9C%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B0_%E0%A6%98%E0%A6%A1%E0%A6%BC%E0%A6%BF_%E0%A6%93_%E0%A6%AA%E0%A6%BF%E0%A6%9B%E0%A6%A8%E0%A7%87_%E0%A6%95%E0%A7%80%E0%A6%A8_%E0%A6%AC%E0%A7%8D%E0%A6%B0%E0%A6%BF%E0%A6%9C.jpg"],
 ["Photography by Saiba", "Abias saiba", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Photography_by_Saiba.jpg"],
 ["Jalali Pigeon", "Sazzad.Suhan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Jalali_Pigeon.jpg"]];

const CONTENT={title:["Sylhet, a district with its own alphabet","সিলেট, নিজের বর্ণমালার জেলা"],people:PEOPLE,places:PLACES,months:MONTHS,history:HISTORY,lists:LISTS,sources:SOURCES,credits:CREDITS};
