// Everything here is a pair: [English, বাংলা]. Every fact needs a line in SOURCES.
const PEOPLE=[
 {"n": ["Kong Hla Prue", "কং হ্লা প্রু"], "y": ["Bohmong king, came in 1804", "বোমাং রাজা, আসেন ১৮০৪ সালে"], "at": [14, 80], "t": ["Led the royal family and followers here from Arakan. For ninety years they lived in raised bamboo houses, unsure if they would stay. Touch another star.", "রাজপরিবার ও অনুসারীদের নিয়ে আসেন এই বনে। থাকা হবে কি না, সেই দ্বিধায় নব্বই বছর কেটেছে মাচাংঘরে। আরেকটি তারা ছুঁয়ে দেখুন।"]},
 {"n": ["Sak Hna Nyo", "সাক হ্না ঞো"], "y": ["Ninth Bohmong king", "নবম বোমাং রাজা"], "at": [55, 76], "t": ["The first Rajpunyah, in 1875, was in his time. He also began the Rajguru monastery, the town’s oldest building.", "তাঁর সময়েই ১৮৭৫ সালে প্রথম রাজপুণ্যাহ। শহরের সবচেয়ে পুরোনো স্থাপনা রাজগুরু বিহারও শুরু করেন তিনি।"]},
 {"n": ["U K Ching Marma", "ইউ কে চিং মারমা"], "y": ["Died 2014", "মৃত্যু ২০১৪"], "at": [40, 14], "t": ["Fought in Sector 6 in 1971 and received the Bir Bikrom, the only fighter from the country’s indigenous minorities to do so.", "১৯৭১ সালে লড়েছেন ৬ নম্বর সেক্টরে। ক্ষুদ্র জাতিগোষ্ঠীর মধ্যে একমাত্র বীর বিক্রম তিনি।"]},
 {"n": ["Menlay Mro", "মেনলে ম্রো"], "y": ["Disappeared 1984", "নিরুদ্দেশ ১৯৮৪"], "at": [72, 22], "t": ["At seventeen he gave the Mro language its alphabet. Two years later he vanished. Many Mro believe he will return.", "সতেরো বছর বয়সে ম্রো ভাষার বর্ণমালা বানালেন। দুই বছর পর নিরুদ্দেশ। অনেক ম্রোর বিশ্বাস, তিনি একদিন ফিরবেন।"]}];

// ll: [latitude, longitude]. note: whenever the picture is not of this exact place
const PLACES=[
 {"n": ["Buddha Dhatu Jadi", "বুদ্ধ ধাতু জাদি"], "ll": [22.2231, 92.1977], "img": "jadi", "t": ["The golden temple of Bandarban, finished in 2000 in the Arakanese style on a hilltop at Balaghata.", "বান্দরবানের স্বর্ণমন্দির। বালাঘাটার পাহাড়চূড়ায় আরাকানি রীতিতে গড়া, কাজ শেষ হয় ২০০০ সালে।"], "w": ["Daytime. Dress modestly and ask about opening hours", "দিনের বেলা। শালীন পোশাকে যান, খোলার সময় জেনে নিন"], "h": ["Three-wheeler or jeep from the town", "শহর থেকে অটোরিকশা বা জিপ"]},
 {"n": ["Rajar Math", "রাজার মাঠ"], "ll": [22.1971, 92.2205], "img": "punyah", "note": ["Drawing of Rajpunyah, not a photograph of the field", "রাজপুণ্যাহর আঁকা ছবি, মাঠের আলোকচিত্র নয়"], "t": ["The king’s field, in the middle of the town. Rajpunyah is held here, and so is the water throwing of Sangrai.", "শহরের মাঝখানে রাজার মাঠ। রাজপুণ্যাহ বসে এখানে, সাংগ্রাইয়ের পানি খেলাও এখানেই।"], "w": ["Mid-April for Sangrai", "সাংগ্রাই দেখতে এপ্রিলের মাঝামাঝি"], "h": ["On foot in the town", "শহরে হেঁটেই"]},
 {"n": ["Nilachal", "নীলাচল"], "ll": [22.165, 92.215], "img": "nilachal", "t": ["A viewpoint at Tigerpara, about 5 km from the town, with the hills falling away on every side.", "শহর থেকে প্রায় ৫ কিলোমিটার দূরে টাইগারপাড়ায়। রেলিংয়ের ওপারে যত দূর চোখ যায়, শুধু পাহাড়।"], "w": ["Early morning or before sunset", "ভোরে বা সূর্যাস্তের আগে"], "h": ["Three-wheeler or jeep from the town", "শহর থেকে অটোরিকশা বা জিপ"]},
 {"n": ["Chimbuk and Nilgiri", "চিম্বুক ও নীলগিরি"], "ll": [21.9134, 92.3243], "img": "hills", "t": ["Cloud often lies below you on this ridge. Chimbuk is about 26 km from the town and Nilgiri about 47 km, among Mro villages.", "এই পাহাড়ে মেঘ থাকে পায়ের নিচে। শহর থেকে চিম্বুক প্রায় ২৬ আর নীলগিরি প্রায় ৪৭ কিলোমিটার। আশপাশে ম্রোদের পাড়া।"], "w": ["Visits discouraged since 10 December 2026", "১০ ডিসেম্বর ২০২৬ থেকে যেতে নিরুৎসাহিত করা হচ্ছে"], "h": ["Jeep on the Thanchi road, when it is advised", "অনুমতি থাকলে থানচি সড়কে জিপে"]},
 {"n": ["Sangu River", "সাঙ্গু নদী"], "ll": [22.19, 92.226], "img": "sangu", "t": ["Long, narrow boats still carry people and crops past the town.", "শহরের পাশ দিয়ে আজও লম্বা সরু নৌকায় যাতায়াত করে মানুষ।"], "w": ["Clear and low in winter, high and fast in the rains", "শীতে শান্ত, বর্ষায় ভরা ও খরস্রোতা"], "h": ["From the town. The upper river, by Thanchi, is closed", "শহর থেকেই। উজানে থানচির দিকটা বন্ধ"]},
 {"n": ["Debotakhum", "দেবতাখুম"], "ll": [22.115, 92.355], "img": "khum", "t": ["A deep gorge in Rowangchhari where people float between the cliffs on bamboo rafts.", "রোয়াংছড়ির গভীর গিরিখাত। বাঁশের ভেলায় ভেসে যেতে হয় দুই পাহাড়ের মাঝখান দিয়ে।"], "w": ["Closed since 19 December 2026, until further notice", "১৯ ডিসেম্বর ২০২৬ থেকে বন্ধ, পরবর্তী নির্দেশ না দেওয়া পর্যন্ত"], "h": ["In open times, by jeep to Rowangchhari and then on foot", "স্বাভাবিক সময়ে জিপে রোয়াংছড়ি, তারপর হাঁটা"]},
 {"n": ["Boga Lake", "বগালেক"], "ll": [21.9803, 92.4701], "img": "boga", "t": ["A natural lake in Ruma with a Bawm village on its shore. How it formed is still argued over.", "রুমার প্রাকৃতিক হ্রদ, পাড়ে বমদের পাড়া। কীভাবে এর জন্ম, তা নিয়ে আজও মতভেদ আছে।"], "w": ["Closed since 19 December 2026, until further notice", "১৯ ডিসেম্বর ২০২৬ থেকে বন্ধ, পরবর্তী নির্দেশ না দেওয়া পর্যন্ত"], "h": ["In open times, by jeep from Ruma Bazar", "স্বাভাবিক সময়ে রুমা বাজার থেকে জিপে"]},
 {"n": ["Keokradong", "কেওক্রাডং"], "ll": [21.9498, 92.5145], "img": "keok", "t": ["Long taught as the country’s highest peak, at 967 metres on the army’s sign. Saka Haphong, further south, is higher.", "বহুদিন দেশের সর্বোচ্চ চূড়া বলে পরিচিত। সেনাবাহিনীর ফলকে উচ্চতা ৯৬৭ মিটার। তবে আরও দক্ষিণের সাকা হাফং এর চেয়ে উঁচু।"], "w": ["Closed since 19 December 2026, until further notice", "১৯ ডিসেম্বর ২০২৬ থেকে বন্ধ, পরবর্তী নির্দেশ না দেওয়া পর্যন্ত"], "h": ["In open times, a walk up from Boga Lake", "স্বাভাবিক সময়ে বগালেক থেকে হেঁটে"]},
 {"n": ["Nafakhum", "নাফাখুম"], "ll": [21.7203, 92.5337], "img": "nafa", "t": ["The Remakri river drops 25 to 30 feet here. In Marma, nafa is a big river catfish.", "রেমাক্রি নদী এখানে ২৫ থেকে ৩০ ফুট নিচে ঝাঁপ দেয়। মারমা ভাষায় ‘নাফা’ মানে বাঘাইড় মাছ।"], "w": ["Closed since 19 December 2026, until further notice", "১৯ ডিসেম্বর ২০২৬ থেকে বন্ধ, পরবর্তী নির্দেশ না দেওয়া পর্যন্ত"], "h": ["In open times, boat from Thanchi to Remakri, then about two hours on foot", "স্বাভাবিক সময়ে থানচি থেকে নৌকায় রেমাক্রি, তারপর ঘণ্টা দুয়েক হাঁটা"]}];

// January to December. cap: place and date of the picture. pos: what stays in view on a phone
const MONTHS=[
 {"l": ["Choosing a slope", "পাহাড় বাছাই"], "t": ["The jhum year begins. Families pick a slope and start cutting back the undergrowth.", "জুমের বছর শুরু। কোন পাহাড়ে এবার জুম হবে, তা ঠিক করে জঙ্গল কাটা শুরু করে পরিবারগুলো।"], "img": "m01", "cap": ["Debotakhum, January 2024", "দেবতাখুম, জানুয়ারি ২০২৪"], "pos": "42% 60%"},
 {"l": ["Drying in the sun", "রোদে শুকানো"], "t": ["The cut branches and grass lie on the slopes to dry. The hills are turning from green to brown.", "কাটা ডালপালা আর লতাপাতা পড়ে থাকে ঢালে, রোদে শুকায়। পাহাড়ের সবুজ মুছে বাদামি রং ধরে।"], "img": "m02", "cap": ["Nilgiri, February 2019", "নীলগিরি, ফেব্রুয়ারি ২০১৯"], "pos": "35% 40%"},
 {"l": ["Fire on the hills", "জুমে আগুন"], "t": ["The dry slopes are burned. First a strip 10 to 12 yards wide is cleared all round, so the fire does not run into the forest.", "শুকনো জুমে আগুন দেওয়া হয়। তার আগে চারপাশে ১০-১২ গজ জায়গা ফাঁকা রাখা হয়, আগুন যেন বনে না ছড়ায়।"], "img": "m03", "cap": ["The Sangu at Thanchi, March 2019", "থানচিতে সাঙ্গু, মার্চ ২০১৯"], "pos": "45% 60%"},
 {"l": ["Sangrai", "সাংগ্রাই"], "t": ["The Marma new year. In 2026 the procession was on the 13th and the water throwing on the 15th. After the first rain, sowing starts.", "মারমাদের নববর্ষ। ২০২৬ সালে শোভাযাত্রা হয়েছে ১৩ এপ্রিল, পানি খেলা ১৫ এপ্রিল। প্রথম বৃষ্টি নামলেই জুমে বীজ বোনা শুরু।"], "img": "sangrai", "cap": ["Sangrai in Bandarban, April 2022", "বান্দরবানে সাংগ্রাই, এপ্রিল ২০২২"], "pos": "62% 50%"},
 {"l": ["Sowing", "বীজ বোনা"], "t": ["Small holes are cut in the burnt earth with a dao. Rice, maize, sesame, cotton and marfa all go in together.", "পোড়া মাটিতে দা দিয়ে ছোট ছোট গর্ত। একসঙ্গে পড়ে ধান, ভুট্টা, তিল, তুলা আর মারফার বীজ।"], "img": "m05", "cap": ["Nilgiri, May 2024", "নীলগিরি, মে ২০২৪"], "pos": "55% 70%"},
 {"l": ["Looking after the field", "জুমের যত্ন"], "t": ["Sowing is over by the middle of the month. Now come three or four months of tending the crop.", "মাসের মাঝামাঝি বীজ বোনা শেষ। এবার তিন-চার মাস ধরে চলবে জুমের পরিচর্যা।"], "img": "m06", "cap": ["The golden Jadi from above, June 2020", "ওপর থেকে সোনালি জাদি, জুন ২০২০"], "pos": "40% 42%"},
 {"l": ["Rain and mangoes", "বৃষ্টি আর আম"], "t": ["The local rangwai mango ripens. Heavy rain also brings landslides: in July 2026 every tourist spot was shut for days.", "পাকে পাহাড়ের নিজের জাতের রাংগোয়াই আম। ভারী বৃষ্টিতে পাহাড়ও ধসে। ২০২৬ সালের জুলাইয়ে কয়েক দিন সব পর্যটনকেন্দ্র বন্ধ ছিল।"], "img": "ghor", "cap": ["A jhum house, July 2024", "জুমঘর, জুলাই ২০২৪"], "pos": "68% 65%"},
 {"l": ["Guarding the rice", "ধান পাহারা"], "t": ["The first rice begins to ripen. Families keep watch from a raised hut in the field, so that elephants and other animals do not spoil it.", "ধানে পাক ধরতে শুরু করে। হাতি বা অন্য প্রাণী যেন ফসল নষ্ট না করে, তাই জুমের মাঝে টংঘর তুলে পাহারা চলে।"], "img": "m08", "cap": ["The Sangu from Milonchhari, August 2018", "মিলনছড়ি থেকে সাঙ্গু, আগস্ট ২০১৮"], "pos": "82% 55%"},
 {"l": ["Harvest", "ধান কাটা"], "t": ["Some families move to the jhum house for a whole month. They cut, thresh and dry the rice there, then carry it home.", "অনেকে সপরিবার জুমঘরে গিয়ে ওঠেন, থাকেন মাসখানেক। ধান কাটা, মাড়াই, শুকানো সেরে তবেই ঘরে ফেরা।"], "img": "m09", "cap": ["Nilachal after rain, September 2017", "বৃষ্টির পর নীলাচল, সেপ্টেম্বর ২০১৭"], "pos": "80% 60%"},
 {"l": ["Lanterns and a chariot", "ফানুস আর রথ"], "t": ["At Prabarana, the full moon of Ashwin, the Marma send up paper lanterns and float a chariot on the Sangu. The date moves with the moon.", "আশ্বিনী পূর্ণিমায় প্রবারণা, মারমারা বলেন ওয়াগ্যোয়াই পোয়ে। আকাশে ওড়ে ফানুস, রথ ভাসে সাঙ্গুতে। তারিখ বদলায় চাঁদের হিসাবে।"], "img": "m10", "cap": ["Keokradong, October 2014", "কেওক্রাডং, অক্টোবর ২০১৪"], "pos": "50% 60%"},
 {"l": ["New rice", "নতুন ধানের নবান্ন"], "t": ["The harvest is home. From house to house, people celebrate the new jhum rice with nabanna.", "ধান উঠে গেছে ঘরে। জুমের নতুন চালে এখন ঘরে ঘরে নবান্ন।"], "img": "m11", "cap": ["Near Keokradong, November 2019", "কেওক্রাডংয়ের কাছে, নভেম্বর ২০১৯"], "pos": "70% 75%"},
 {"l": ["Winter on the river", "শীতের সাঙ্গু"], "t": ["Cold nights and clear days. Check before you go: since 19 December 2026 travel to Ruma, Thanchi and Rowangchhari has been banned.", "রাতে শীত, দিনে ঝকঝকে রোদ। যাওয়ার আগে খোঁজ নিন: ১৯ ডিসেম্বর ২০২৬ থেকে রুমা, থানচি ও রোয়াংছড়িতে ভ্রমণ বন্ধ।"], "img": "m12", "cap": ["The Sangu at Tindu, December 2021", "তিন্দুতে সাঙ্গু, ডিসেম্বর ২০২১"], "pos": "78% 60%"}];

const HISTORY=[
 [["1804", "১৮০৪"], ["The Bohmong royal family settles here under Kong Hla Prue. The place has no name yet.", "কং হ্লা প্রুর সময়ে বোমাং রাজপরিবার এখানে বসতি গড়ে। জায়গাটির তখনো কোনো নাম নেই।"]],
 [["1822", "১৮২২"], ["The East India Company recognises the head of the family as chief, by the family’s own records.", "রাজপরিবারের নথি বলে, এ বছর ইস্ট ইন্ডিয়া কোম্পানি পরিবারের প্রধানকে চিফ বলে স্বীকৃতি দেয়।"]],
 [["1875", "১৮৭৫"], ["The first Rajpunyah.", "প্রথম রাজপুণ্যাহ।"]],
 [["1894", "১৮৯৪"], ["The Rajguru monastery is founded. People finally begin to build to stay.", "রাজগুরু বৌদ্ধবিহার প্রতিষ্ঠা। এবার মানুষ স্থায়ী ঘর তুলতে শুরু করেন।"]],
 [["1971", "১৯৭১"], ["U K Ching Marma leads operations against the Pakistani army in the Liberation War.", "মুক্তিযুদ্ধে পাকিস্তানি বাহিনীর বিরুদ্ধে একাধিক অভিযানে অংশ নেন ইউ কে চিং মারমা।"]],
 [["1981", "১৯৮১"], ["Bandarban becomes a district.", "বান্দরবান জেলা হয়।"]],
 [["1982", "১৯৮২"], ["Menlay Mro, a schoolboy, introduces the Mro alphabet.", "স্কুলপড়ুয়া মেনলে ম্রো চালু করেন ম্রো বর্ণমালা।"]],
 [["2000", "২০০০"], ["The golden Jadi is completed.", "বুদ্ধ ধাতু জাদির নির্মাণ শেষ হয়।"]]];

const LISTS={
 steps:[
 [["The mouza", "মৌজা"], ["Jhum families pay their tax to the headman of their mouza. The karbaris, the heads of the villages, come too.", "জুমিয়ারা খাজনা দেন নিজের মৌজার হেডম্যানকে। সঙ্গে থাকেন পাড়ার কারবারিরা।"]],
 [["The king", "রাজা"], ["At Rajar Math the king takes his seat under a shower of petals. Headmen of 109 mouzas hand over the tax, with a cock, a goat or a bottle of wine.", "রাজার মাঠে ফুলের পাপড়ির মধ্য দিয়ে আসনে বসেন রাজা। ১০৯ মৌজার হেডম্যানরা তুলে দেন খাজনা, সঙ্গে মোরগ, ছাগল বা এক বোতল মদ।"]],
 [["The fair", "মেলা"], ["For three days there are stalls, hill food, songs, dance and plays.", "তিন দিন ধরে চলে দোকানপাট, পাহাড়ি খাবার, নাচ-গান আর নাটক।"]]],
 words:[
 [["Karbari", "কারবারি"], ["head of a village", "পাড়াপ্রধান"]],
 [["Headman", "হেডম্যান"], ["head of a mouza, a group of villages", "মৌজার প্রধান"]],
 [["Para", "পাড়া"], ["a hill village", "পাহাড়ি গ্রাম"]],
 [["Jhum", "জুম"], ["mixed crops grown on a cleared hillside", "পাহাড়ের ঢালে একসঙ্গে নানা ফসলের চাষ"]],
 [["Poingjara", "পইংজ্রা"], ["the local name for Rajpunyah", "রাজপুণ্যাহর স্থানীয় নাম"]],
 [["Khum", "খুম"], ["a deep pool in a stream, as in Debotakhum", "ঝিরির গভীর জলাধার, যেমন দেবতাখুম"]]],
 folk:[
 [["Plung", "প্লুং"], ["The Mro play it standing in a ring, bamboo pipes high over their heads, while the women dance.", "ম্রোদের বাঁশের বাঁশি। মাথা ছাড়িয়ে ওঠে লম্বা নল। পুরুষেরা বাজান, সারি বেঁধে নাচেন মেয়েরা।"]],
 [["Sangrai", "সাংগ্রাই"], ["The Marma new year in mid-April. The Buddha is bathed in the Sangu, and then friends soak each other with water at Rajar Math.", "এপ্রিলের মাঝামাঝি মারমাদের নববর্ষ। সাঙ্গুতে বুদ্ধস্নান, তারপর রাজার মাঠে একে অন্যকে পানিতে ভেজানো।"]],
 [["Jhum", "জুম"], ["Rice, maize, sesame, cotton, turmeric and chillies go into one slope together. In a good year it feeds a family for most of the twelve months.", "এক ঢালে একসঙ্গে ধান, ভুট্টা, তিল, তুলা, হলুদ, মরিচ। বছরের বেশির ভাগ খাবার আসে সেখান থেকেই।"]],
 [["Many languages", "অনেক ভাষা"], ["Marma, Mro, Tripura, Tanchangya, Bawm, Chakma, Khumi, Chak, Khyang, Lushai and Pangkhua people live here, beside Bengalis.", "মারমা, ম্রো, ত্রিপুরা, তঞ্চঙ্গ্যা, বম, চাকমা, খুমি, চাক, খিয়াং, লুসাই ও পাংখোয়া, আর তাঁদের পাশে বাঙালি।"]]]};

const SOURCES=[
 ["Prothom Alo: the Rajguru monastery, the monkeys and the name Bandarban", "https://www.prothomalo.com/bangladesh/district/nvutxkexel"],
 ["The Daily Star: Raj Punnah begins Dec 21", "https://www.thedailystar.net/country/raj-punnah-begins-dec-21-1495024"],
 ["The Daily Star: Raj Punnah fest begins in hills", "https://www.thedailystar.net/backpage/raj-punnah-fest-begins-hills-189367"],
 ["The Daily Star: this year’s Raj Punnah with no fair", "https://www.thedailystar.net/backpage/news/years-raj-punnah-no-fair-1712437"],
 ["Bangla Tribune: jhum tax collection in the mouzas, 2019", "https://www.banglatribune.com/427492"],
 ["Wikipedia: Rajpunyah", "https://en.wikipedia.org/wiki/Rajpunyah"],
 ["Wikipedia: Bohmong Circle", "https://en.wikipedia.org/wiki/Bohmong_Circle"],
 ["Dhaka Tribune: travel banned in three upazilas, December 2026", "https://www.dhakatribune.com/bangladesh/nation/427992/tourist-travel-banned-in-three-bandarban-upazilas"],
 ["Dhaka Tribune: tourists discouraged from Chimbuk and other places, December 2026", "https://www.dhakatribune.com/bangladesh/427261/tourists-discouraged-from-visiting-several"],
 ["bdnews24: tourist spots shut by rain, July 2026", "https://bangla.bdnews24.com/samagrabangladesh/9fa716e6b6ec"],
 ["bdnews24: Menlay Mro’s alphabet", "https://bangla.bdnews24.com/bangladesh/fb1c8fa96f93"],
 ["bdnews24: jhum harvest and jhum houses", "https://bangla.bdnews24.com/samagrabangladesh/7vn31xpxt9"],
 ["The Daily Star Bangla: jhum rice and nabanna", "https://bangla.thedailystar.net/news/bangladesh/news-624681"],
 ["Ittefaq: sowing the jhum", "https://www.ittefaq.com.bd/690600/"],
 ["Ittefaq: clearing the hills in January and February", "https://www.ittefaq.com.bd/726187/"],
 ["Prothom Alo: rangwai mangoes, July 2026", "https://www.prothomalo.com/bangladesh/district/t02lbsskne"],
 ["The Daily Star Bangla: Prabarana in Bandarban", "https://bangla.thedailystar.net/news/bangladesh/news-622741"],
 ["Ittefaq: jhum and the eleven communities", "https://www.ittefaq.com.bd/648599/"],
 ["Southeast Asia Journal: Sangrai at Rajar Math, 2026", "https://southeast-asiajournal.com/archives/91506"],
 ["Wikipedia: U K Ching", "https://en.wikipedia.org/wiki/UK_Ching"],
 ["Wikipedia: Bandarban District", "https://en.wikipedia.org/wiki/Bandarban_District"],
 ["Banglapedia: Bandarban District", "https://en.banglapedia.org/index.php/Bandarban_District"],
 ["Wikipedia: Buddha Dhatu Jadi", "https://en.wikipedia.org/wiki/Buddha_Dhatu_Jadi"],
 ["Wikipedia: Boga Lake", "https://en.wikipedia.org/wiki/Boga_Lake_(Bangladesh)"],
 ["Wikipedia: Nafakhum", "https://en.wikipedia.org/wiki/Nafa-khum"],
 ["Wikipedia: Keokradong", "https://en.wikipedia.org/wiki/Keokradong"],
 ["Wikipedia: Sangu River", "https://en.wikipedia.org/wiki/Sangu_River"],
 ["The Business Standard: into the hills of Bandarban", "https://www.tbsnews.net/node/1284691"],
 ["Wikivoyage: Bandarban", "https://en.wikivoyage.org/wiki/Bandarban"],
 ["UNB: permits for foreign visitors", "https://unb.com.bd/category/Bangladesh/online-app-introduced-for-foreign-tourists-in-bandarban/97947"]];
// [title, photographer, licence, page]
const CREDITS=[
 ["Chimbuk চিম্বুক পাহাড়", "লাজ মাহমুদ", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Chimbuk_%E0%A6%9A%E0%A6%BF%E0%A6%AE%E0%A7%8D%E0%A6%AC%E0%A7%81%E0%A6%95_%E0%A6%AA%E0%A6%BE%E0%A6%B9%E0%A6%BE%E0%A6%A1%E0%A6%BC.jpg"],
 ["Buddhist Golden Temple", "Biddut Khoshnobish", "CC0", "https://commons.wikimedia.org/wiki/File:Buddhist_Golden_Temple.jpg"],
 ["Sangu River 0003", "Rick Joseph", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Sangu_River_0003.jpg"],
 ["দেবতাখুমের উপরিভাগ", "অভিজিৎ দাস", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%A6%E0%A7%87%E0%A6%AC%E0%A6%A4%E0%A6%BE%E0%A6%96%E0%A7%81%E0%A6%AE%E0%A7%87%E0%A6%B0_%E0%A6%89%E0%A6%AA%E0%A6%B0%E0%A6%BF%E0%A6%AD%E0%A6%BE%E0%A6%97.jpg"],
 ["Boga Lake, Bandarban", "Mazharul Sabuz", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Boga_Lake,_Bandarban.jpg"],
 ["Bandarban RumaDistrict 2", "Anandarony", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Bandarban_RumaDistrict_2.JPG"],
 ["Mro indigenous 'Plung' (Flute) & dance, ChimBuk, BandarBan © Biplob Rahman-1", "Biplob Rahman-BD", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Mro_indigenous_%27Plung%27_(Flute)_%26_dance,_ChimBuk,_BandarBan_%C2%A9_Biplob_Rahman-1.JPG"],
 ["Nilachal, Bandarban (2Q7A0635)", "Moheen Reeyad", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Nilachal,_Bandarban_(2Q7A0635).jpg"],
 ["Nafakhum falls", "Asikul Islam Himel", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Nafakhum_falls.jpg"],
 ["Keokradong, Ruma, Bandarban, Bangladesh", "Shamim2838", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Keokradong,_Ruma,_Bandarban,_Bangladesh.jpg"],
 ["Celebration of Sangrai Festival in Bandarban, Bangladesh", "SanjayBeen", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Celebration_of_Sangrai_Festival_in_Bandarban,_Bangladesh.jpg"],
 ["Jhum Ghar", "Jubersahel001", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Jhum_Ghar.jpg"],
 ["Bandarban Marmas with Bohmong in centre", "Hutchinson, R. H. Sneyd", "Public domain", "https://commons.wikimedia.org/wiki/File:Bandarban_Marmas_with_Bohmong_in_centre.png"],
 ["Hilly walk", "Holud.himu.kalo.rab", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Hilly_walk.jpg"],
 ["Nilgiri Hill Resort, Bandarban-Thanchi Road, Bandarban", "Minhas Kamal", "CC0", "https://commons.wikimedia.org/wiki/File:Nilgiri_Hill_Resort,_Bandarban-Thanchi_Road,_Bandarban.jpg"],
 ["Thanchi Bridge", "Nafis Ehtesham", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Thanchi_Bridge.jpg"],
 ["Nilgiri, Bandarban, Bangladesh 3", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Nilgiri,_Bandarban,_Bangladesh_3.jpg"],
 ["Buddha Dhatu Jadi DJI 0249-1", "Azim Khan Ronnie", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Buddha_Dhatu_Jadi_DJI_0249-1.jpg"],
 ["IMG20180824120448ssa", "Mendizon", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:IMG20180824120448ssa.jpg"],
 ["View of Nilachal hill after rain, Bandarban (3)", "Syed Sajidul Islam", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:View_of_Nilachal_hill_after_rain,_Bandarban_(3).jpg"],
 ["Bandorban, Ruma, Boga Lake, Keokradong, Jadipai", "Asif Ahmed", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Bandorban,_Ruma,_Boga_Lake,_Keokradong,_Jadipai.jpg"],
 ["View beside Keokradong 07", "Rocky Masum This work was made by Masum-al-Hasan Rocky and released under the license(s) stated below. Please feel free to use it for any purpose as long as you credit Masum-al-Hasan Rocky as author and follow the terms of the chosen license. If you use this work outside of the Wikimedia projects, I would very much like to get a note from you. Thanks!", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:View_beside_Keokradong_07.jpg"],
 ["Sangu river Dec'21", "Rocky Masum This work was made by Masum-al-Hasan Rocky and released under the license(s) stated below. Please feel free to use it for any purpose as long as you credit Masum-al-Hasan Rocky as author and follow the terms of the chosen license. If you use this work outside of the Wikimedia projects, I would very much like to get a note from you. Thanks!", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Sangu_river_Dec%2721.jpg"]];

const CONTENT={title:["Bandarban, the town the monkeys named","বান্দরবান, বানরের বাঁধ থেকে যে শহরের নাম"],
 scenes:[["The monkeys","বানরের বাঁধ"],["Rajpunyah","রাজপুণ্যাহ"],["Golden Jadi","সোনালি জাদি"],["Sangu","সাঙ্গু"],["Debotakhum","দেবতাখুম"],["Boga Lake","বগালেক"],["Jhum house","জুমঘর"],["People","মানুষ"],["Onward","সামনে"]],
 people:PEOPLE,places:PLACES,months:MONTHS,history:HISTORY,lists:LISTS,sources:SOURCES,credits:CREDITS};
