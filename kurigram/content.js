// Everything here is a pair: [English, বাংলা]. Every fact needs a line in SOURCES.
const PEOPLE=[
 {n:["Syed Shamsul Haq","সৈয়দ শামসুল হক"],y:["1935 to 2016, Kurigram","১৯৩৫–২০১৬, কুড়িগ্রাম"],at:[16,22],t:["Poet, novelist and playwright. He asked to be buried in his home town and lies beside Kurigram Government College. Touch another star.","কবি, ঔপন্যাসিক ও নাট্যকার। নিজের ইচ্ছাতেই শুয়ে আছেন জন্মশহরে, কুড়িগ্রাম সরকারি কলেজের পাশে। আরেকটি তারা ছুঁয়ে দেখুন।"]},
 {n:["Taramon Bibi","তারামন বিবি"],y:["Died 2018, Char Rajibpur","মৃত্যু ২০১৮, চর রাজিবপুর"],at:[58,38],t:["She came to a freedom fighters’ camp to cook and learned to use a gun. Named Bir Protik in 1973, she heard of it only in 1995.","মুক্তিযোদ্ধাদের ক্যাম্পে এসেছিলেন রান্না করতে, পরে হাতে নেন অস্ত্র। ১৯৭৩ সালে বীর প্রতীক হন, কিন্তু সে খবর পান ১৯৯৫ সালে।"]},
 {n:["Kasim Uddin","কছিম উদ্দীন"],y:["Died 1992","মৃত্যু ১৯৯২"],at:[42,90],t:["A singer and songwriter remembered as the prince of Bhawaiya.","গায়ক ও গীতিকার। লোকে তাঁকে মনে রেখেছে ভাওয়াইয়ার যুবরাজ নামে।"]},
 {n:["Bhupati Bhushan Barma","ভূপতি ভূষণ বর্মা"],y:["Durgapur, Ulipur","দুর্গাপুর, উলিপুর"],at:[12,80],t:["A retired teacher and singer. He teaches Bhawaiya and has gathered some two thousand old household and farm things in a museum at home.","অবসরপ্রাপ্ত শিক্ষক ও শিল্পী। ভাওয়াইয়া শেখান, আর নিজের বাড়িতে জমিয়েছেন গ্রামের পুরোনো প্রায় দুই হাজার জিনিসের জাদুঘর।"]}];

// ll: [latitude, longitude]. note: whenever the picture is not of this exact place
const PLACES=[
 {n:["Chilmari river port","চিলমারী নদীবন্দর"],ll:[25.5725,89.6793],img:"chilmari",t:["The Brahmaputra port of the song. The river took the old one, and today’s is at Ramna ghat.","গানের সেই ব্রহ্মপুত্রের বন্দর। পুরোনো বন্দর নদীতে গেছে, এখনকারটি রমনা ঘাটে।"],w:["Winter mornings, when the chars stand clear of the water","শীতের সকাল, যখন চর জেগে থাকে"],h:["By road or local train to Ramna in Chilmari","সড়কপথে, অথবা লোকাল ট্রেনে চিলমারীর রমনা"]},
 {n:["Jatrapur haat","যাত্রাপুর হাট"],ll:[25.8152,89.7339],img:"boats",note:["Boats on the Brahmaputra in Kurigram, not the haat itself","কুড়িগ্রামে ব্রহ্মপুত্রের নৌকা, হাটের ছবি নয়"],t:["People come from more than fifty chars. In the dry months the boats stop about a kilometre short, and horse carts carry the goods in.","পঞ্চাশটির বেশি চরের মানুষ আসেন এই হাটে। শুকনো মৌসুমে নৌকা থামে প্রায় এক কিলোমিটার দূরে, বাকি পথ মাল টানে ঘোড়ার গাড়ি।"],w:["Saturday and Tuesday","শনি ও মঙ্গলবার"],h:["In Kurigram Sadar upazila, by road","কুড়িগ্রাম সদর উপজেলায়, সড়কপথে"]},
 {n:["Dharla Bridge","ধরলা সেতু"],ll:[25.8194,89.6687],img:"dharla",t:["The road from the town to Nageshwari and Bhurungamari crosses the Dharla here. The picture is from a December afternoon.","শহর থেকে নাগেশ্বরী ও ভূরুঙ্গামারীর রাস্তা এখানেই ধরলা পার হয়। ছবিটি ডিসেম্বরের এক বিকেলের।"],w:["Late afternoon","বিকেলে"],h:["On the edge of Kurigram town","কুড়িগ্রাম শহরের পাশেই"]},
 {n:["Munshibari","মুন্সিবাড়ি"],ll:[25.6751,89.6283],img:"munshibari",t:["The Munshi family’s house at Dharanibari. The rooms are ruined, but the Gobinda temple still has its daily puja.","ধরণীবাড়ীতে মুন্সি পরিবারের পুরোনো বাড়ি। ঘরগুলো জীর্ণ, তবে গোবিন্দ মন্দিরে আজও রোজ পূজা হয়।"],w:["Daytime. There is a fair at Durga Puja","দিনের বেলা। দুর্গাপূজায় মেলা বসে"],h:["At Dharanibari, Ulipur","উলিপুর উপজেলার ধরণীবাড়ীতে"]},
 {n:["Gharialdanga temple","ঘড়িয়ালডাঙ্গা মন্দির"],ll:[25.8008,89.4879],img:"temple",t:["A round brick temple with trees growing from its crown. It is said to be about two hundred years old, built by the zamindar Sarat Chandra Chowdhury.","ইট-সুরকির গোল মন্দির, মাথায় গজিয়েছে গাছ। শোনা যায়, প্রায় দুইশ বছর আগে গড়েছিলেন জমিদার শরৎচন্দ্র চৌধুরী।"],w:["Daytime. The brickwork is loose, so do not climb","দিনের বেলা। ইট আলগা, ওপরে উঠবেন না"],h:["At Gharialdanga, Rajarhat","রাজারহাট উপজেলার ঘড়িয়ালডাঙ্গায়"]},
 {n:["Sonahat Bridge","সোনাহাট সেতু"],ll:[26.0976,89.7222],draw:"#bridge",note:["Drawing, not a photograph","আঁকা ছবি, আলোকচিত্র নয়"],t:["An iron railway bridge over the Dudhkumar from 1887. Part of it was broken in 1971 to stop the Pakistan army.","দুধকুমারের ওপর ১৮৮৭ সালের লোহার রেলসেতু। পাকিস্তানি বাহিনীকে ঠেকাতে ১৯৭১ সালে এর একাংশ ভেঙে দেওয়া হয়।"],w:["Daytime. The deck often breaks, and lorries still use it","দিনের বেলা। পাটাতন প্রায়ই ভাঙে, ট্রাকও চলে"],h:["In Bhurungamari, on the road to Sonahat land port","ভূরুঙ্গামারীতে, সোনাহাট স্থলবন্দরের পথে"]},
 {n:["The Rowmari post office","রৌমারীর পুরোনো ডাকঘর"],ll:[25.5667,89.85],dy:0,img:"post",t:["Rowmari stayed free all through 1971, and its post office kept working. People here call it the first post office of independent Bangladesh.","১৯৭১ সালের পুরো সময় রৌমারী ছিল মুক্ত, চালু ছিল এর ডাকঘরও। এটি পরিচিত স্বাধীন বাংলাদেশের প্রথম ডাকঘর নামে।"],w:["Daytime","দিনের বেলা"],h:["In Rowmari bazar, across the Brahmaputra","ব্রহ্মপুত্রের ওপারে, রৌমারী বাজারপাড়ায়"]},
 {n:["Jinjiram at Jadur Char","যাদুর চরের জিঞ্জিরাম"],ll:[25.5145,89.808],img:"jinjiram",t:["A quiet river with a boat ghat at Chowrasta. The cart in the first picture of this page was photographed near here.","শান্ত নদী, চৌরাস্তায় নৌকাঘাট। এই পাতার প্রথম ছবির ঘোড়ার গাড়িটি এর কাছেই তোলা।"],w:["Sunset","সূর্যাস্তের সময়"],h:["At Jadur Char, Rowmari","রৌমারী উপজেলার যাদুর চরে"]}];

// January to December. cap: place and date of the picture. pos: what stays in view on a phone
const MONTHS=[
 {l:["Fog","কুয়াশার মাস"],t:["On 10 January 2023 it fell to 8°C here. Early in the month the last peanuts come out of the sand.","২০২৩ সালের ১০ জানুয়ারি তাপমাত্রা নেমেছিল ৮ ডিগ্রিতে। মাসের শুরুতে বালু খুঁড়ে তোলা হয় শেষ বাদাম।"],img:"m01",cap:["A rain tree in the mist, 29 December 2022","কুয়াশায় শিরীষগাছ, ২৯ ডিসেম্বর ২০২২"],pos:"50% 45%"},
 {l:["The river at its thinnest","নদী যখন সরু"],t:["Channels shrink and sandbars rise. This is the season of the horse cart, while the ferry to Rowmari often stops for want of water.","পানি কমে জেগে ওঠে ডুবোচর। ঘোড়ার গাড়ির মৌসুম এটাই। পানির অভাবে রৌমারীর ফেরি তখন প্রায়ই থামে।"],img:"m02",cap:["Jadur Char, Rowmari, February 2026","যাদুর চর, রৌমারী, ফেব্রুয়ারি ২০২৬"],pos:"45% 50%"},
 {l:["The Ashtami bath","অষ্টমীর স্নান"],t:["In Chaitra, Hindu pilgrims bathe in the Brahmaputra at Chilmari. In 2026 it fell on 26 March; some years it is in April.","চৈত্র মাসে চিলমারীতে ব্রহ্মপুত্রে পুণ্যস্নান করেন হিন্দু তীর্থযাত্রীরা। ২০২৬ সালে দিনটি ছিল ২৬ মার্চ, কোনো বছর পড়ে এপ্রিলে।"],img:"m03",cap:["The Brahmaputra, April 2019","ব্রহ্মপুত্র, এপ্রিল ২০১৯"],pos:"55% 60%"},
 {l:["Maize in the yard","উঠানে ভুট্টা"],t:["Maize from the chars dries in the sun. On 18 April Rowmari remembers the 2001 border fight at Boraibari.","চরের ভুট্টা রোদে শুকায়। ১৮ এপ্রিল রৌমারীতে পালিত হয় বড়াইবাড়ী দিবস, ২০০১ সালের সীমান্তযুদ্ধের স্মরণে।"],img:"m04",cap:["Kurigram, 15 April 2023","কুড়িগ্রাম, ১৫ এপ্রিল ২০২৩"],pos:"50% 50%"},
 {l:["Boro harvest","বোরো ধান"],t:["The boro rice is cut between storms. When the sky darkens, get indoors: lightning kills people in the fields.","ঝড়বৃষ্টির ফাঁকে ফাঁকে বোরো কাটা চলে। আকাশ কালো হলে ঘরে ফিরুন, মাঠে বজ্রপাতে মানুষ মারা যায়।"],img:"m05",cap:["A rice field, 3 May 2024","ধানখেত, ৩ মে ২০২৪"],pos:"35% 60%"},
 {l:["The rivers rise","নদী বাড়ে"],t:["Water comes down from the hills. On 29 June 2026 the Dudhkumar was running above its danger level.","উজান থেকে নামে ঢল। ২০২৬ সালের ২৯ জুন দুধকুমার বইছিল বিপৎসীমার ওপর দিয়ে।"],img:"m06",cap:["A river in Kurigram, 6 June 2023","কুড়িগ্রামের একটি নদী, ৬ জুন ২০২৩"],pos:"40% 50%"},
 {l:["Only boats","শুধু নৌকা"],t:["The sand roads are under water. For the chars, a boat is now the only way to a market or a doctor.","বালুর পথ তখন পানির নিচে। চরের মানুষের হাটে বা ডাক্তারের কাছে যেতে নৌকাই একমাত্র ভরসা।"],img:"m07",cap:["The Brahmaputra, 12 July 2022","ব্রহ্মপুত্র, ১২ জুলাই ২০২২"],pos:"50% 50%"},
 {l:["Jute","পাটের হাট"],t:["New jute reaches Jatrapur by boat, bicycle and horse cart. The fields by the railway are green with aman.","নৌকা, সাইকেল আর ঘোড়ার গাড়িতে যাত্রাপুর হাটে আসে নতুন পাট। রেললাইনের পাশে সবুজ আমনের খেত।"],img:"m08",cap:["Panchpir station, 26 August 2021","পাঁচপীর স্টেশন, ২৬ আগস্ট ২০২১"],pos:"65% 50%"},
 {l:["Boat racing","নৌকাবাইচ"],t:["In 2026 twelve teams raced on the Dharla at Phulbari for three weeks. First prize was a buffalo. Kash flowers on the banks.","২০২৬ সালে ফুলবাড়ীর ধরলায় তিন সপ্তাহ ধরে লড়েছিল ১২টি দল। প্রথম পুরস্কার ছিল মহিষ। পাড়ে তখন কাশফুল।"],img:"m09",cap:["Kash on a Dharla char, 23 September 2004","ধরলার চরে কাশফুল, ২৩ সেপ্টেম্বর ২০০৪"],pos:"50% 50%"},
 {l:["Puja and peanuts","পূজা আর বাদাম"],t:["A fair sits at Munshibari for Durga Puja. As the water leaves, farmers sow peanuts in the fresh sand.","দুর্গাপূজায় মুন্সিবাড়িতে মেলা বসে। পানি নামলে নতুন বালুচরে বোনা হয় বাদাম।"],img:"m10",cap:["Jinjiram River, 3 October 2024","জিঞ্জিরাম নদ, ৩ অক্টোবর ২০২৪"],pos:"60% 60%"},
 {l:["Aman comes home","আমন ঘরে"],t:["The aman rice is cut. The river draws back and the first carts roll out on the sand.","আমন কাটা শুরু হয়। নদী সরে যায়, আর বালুতে নামে প্রথম ঘোড়ার গাড়ি।"],img:"m11",cap:["Brahmaputra at Anantapur, Ulipur, 28 November 2022","অনন্তপুরে ব্রহ্মপুত্র, উলিপুর, ২৮ নভেম্বর ২০২২"],pos:"45% 65%"},
 {l:["Mustard","সর্ষে ফুল"],t:["The fields turn yellow. On 6 December the district marks the day it was freed in 1971.","মাঠ হলুদ হয়ে যায় সর্ষে ফুলে। ৬ ডিসেম্বর কুড়িগ্রাম হানাদারমুক্ত দিবস, ১৯৭১ সালের এ দিনে মুক্ত হয় শহর।"],img:"m12",cap:["Mustard, Kurigram, 30 December 2022","সর্ষে ফুল, কুড়িগ্রাম, ৩০ ডিসেম্বর ২০২২"],pos:"50% 50%"}];

const HISTORY=[
 [["1875","১৮৭৫"],["Kurigram becomes a subdivision on 22 April.","২২ এপ্রিল কুড়িগ্রাম মহকুমা হয়।"]],
 [["1887","১৮৮৭"],["A railway from Lalmonirhat to Guwahati crosses the Dudhkumar on the Sonahat bridge.","লালমনিরহাট থেকে গৌহাটির রেললাইন বসে, দুধকুমারের ওপর হয় সোনাহাট সেতু।"]],
 [["1971","১৯৭১"],["Rowmari stays free all year and trains fighters. On 13 November the Pakistan army kills about 700 people at Hatia, Ulipur. Kurigram is freed on 6 December.","রৌমারী পুরো সময় মুক্ত থাকে, সেখানে চলে মুক্তিযোদ্ধাদের প্রশিক্ষণ। ১৩ নভেম্বর উলিপুরের হাতিয়ায় পাকিস্তানি বাহিনী হত্যা করে প্রায় ৭০০ মানুষকে। ৬ ডিসেম্বর মুক্ত হয় কুড়িগ্রাম।"]],
 [["1984","১৯৮৪"],["Kurigram becomes a district on 1 February.","১ ফেব্রুয়ারি কুড়িগ্রাম জেলা হয়।"]],
 [["2015","২০১৫"],["At midnight on 31 July, Dasiar Chhara in Phulbari, an Indian enclave until then, becomes part of Bangladesh.","৩১ জুলাই মধ্যরাতে ফুলবাড়ীর দাসিয়ারছড়া ছিটমহল ভারত থেকে বাংলাদেশের অংশ হয়।"]],
 [["2019","২০১৯"],["Kurigram Express begins running to Dhaka on 16 October.","১৬ অক্টোবর ঢাকার পথে চালু হয় কুড়িগ্রাম এক্সপ্রেস।"]],
 [["2022","২০২২"],["A cargo ship leaves Chilmari for Dhubri in Assam, the first since independence.","স্বাধীনতার পর প্রথমবার চিলমারী থেকে পণ্য নিয়ে জাহাজ যায় আসামের ধুবড়িতে।"]],
 [["2023","২০২৩"],["A ferry opens between Chilmari and Rowmari on 20 September. Low water has stopped it often since.","২০ সেপ্টেম্বর চিলমারী-রৌমারী ফেরি চালু হয়। নাব্যতার অভাবে এরপর বারবার বন্ধ থেকেছে।"]]];

const LISTS={
 steps:[
 [["The cart","গাড়ি"],["Two wheels from an old microbus, iron rods for the frame, and a deck of bamboo on top. One horse pulls it.","পুরোনো মাইক্রোবাসের দুটি চাকা, লোহার রডের কাঠামো, ওপরে বাঁশের মাচা। টানে একটি ঘোড়া।"]],
 [["The haat","হাট"],["A char market sits wherever the river’s edge is that season. It starts at sunrise and is over by noon, with fifty or sixty carts waiting.","নদীর কিনারা যেখানে, চরের হাটও সেখানে। বসে ভোরে, ভাঙে দুপুরের আগেই। অপেক্ষায় থাকে পঞ্চাশ-ষাটটি গাড়ি।"]],
 [["The sand","বালুর পথ"],["A load is fifteen to twenty maunds, 560 to 750 kg. A kilometre of loose sand takes over twenty minutes, and half of what a driver earns goes to feed the horse.","একেকবারে ওঠে ১৫ থেকে ২০ মণ। এক কিলোমিটার বালু পেরোতে লাগে কুড়ি মিনিটের বেশি। আয়ের অর্ধেক যায় ঘোড়ার খাবারে।"]]],
 words:[
 [["Gariyal","গাড়িয়াল"],["the driver of a cart","যিনি গাড়ি হাঁকান"]],
 [["Char","চর"],["land the river has thrown up, and may take back","নদীর বুকে জেগে ওঠা জমি, নদী যা আবার নিয়েও যায়"]],
 [["Haat","হাট"],["a market on fixed days of the week","সপ্তাহের বাঁধা দিনের বাজার"]],
 [["Bhawaiya","ভাওয়াইয়া"],["the long-drawn songs of the north","উত্তরের টানা সুরের গান"]],
 [["Bandar","বন্দর"],["a river port","নদীর ঘাট, যেখানে মাল ওঠে-নামে"]],
 [["Kaun","কাউন"],["foxtail millet, grown on sandy char land","চরের বেলেমাটির ছোট দানার ফসল"]]],
 folk:[
 [["Bhawaiya","ভাওয়াইয়া"],["Songs of longing, many of them about cart drivers and the women they leave behind, sung with a dotara. At Durgapur in Ulipur, Bhupati Bhushan Barma’s academy still teaches them.","বিরহের গান, অনেকগুলোই গাড়িয়াল আর তাঁর পথ চেয়ে থাকা মানুষকে নিয়ে। সঙ্গে বাজে দোতারা। উলিপুরের দুর্গাপুরে ভূপতি ভূষণ বর্মার একাডেমিতে আজও শেখানো হয়।"]],
 [["Khirmohon","ক্ষীরমোহন"],["A sweet from Ulipur, made with chhana, ghee and cardamom in a thick syrup. The Pabna Bhagyalakshmi shop has made it since the 1950s.","উলিপুরের মিষ্টি, ছানা, ঘি আর এলাচ দিয়ে ঘন রসে তৈরি। পাবনা ভাগ্যলক্ষ্মী মিষ্টান্ন ভান্ডারে তৈরি হচ্ছে পঞ্চাশের দশক থেকে।"]],
 [["What the sand grows","বালুচরের ফসল"],["Peanuts, maize, jute, wheat, pulses and millet. The chars that flood in summer are fields by winter.","বাদাম, ভুট্টা, পাট, গম, ডাল, কাউন। বর্ষায় যে চর ডুবে থাকে, শীতে সেটাই খেত।"]],
 [["The bride’s fair","বউমেলা"],["After the Ashtami bath a fair sits at Balabarihat in Chilmari. Its second morning is kept for new brides, girls and women.","অষ্টমীর স্নানের পর চিলমারীর বালাবাড়ীহাটে মেলা বসে। দ্বিতীয় দিনের সকালটা নতুন বউ, কিশোরী আর নারীদের।"]]]};

const SOURCES=[
 ["Prothom Alo: horse carts of the Kurigram chars","https://www.prothomalo.com/bangladesh/district/vb09i4ags2"],
 ["The Daily Star Bangla: char markets and their carts","https://bangla.thedailystar.net/news/bangladesh/news-726496"],
 ["Jago News: ox, buffalo and horse carts","https://www.jagonews24.com/country/news/727516"],
 ["bdnews24: the song about the gariyal and Chilmari","https://bangla.bdnews24.com/glitz/7d7ea059a688"],
 ["Khobor Sangjog: Ityadi recorded in Ulipur","https://www.khoborsangjog.com/94339"],
 ["Banglapedia: Bhawaiya","https://en.banglapedia.org/index.php/Bhawaiya"],
 ["The Business Standard: Chilmari port","https://www.tbsnews.net/node/16667"],
 ["Jago News: the first cargo ship from Chilmari to India","https://www.jagonews24.com/country/news/737150"],
 ["bdnews24: the Chilmari to Rowmari ferry, 2026","https://bangla.bdnews24.com/samagrabangladesh/a4f7b46ea099"],
 ["bdnews24: Rowmari and Rajibpur across the river","https://bangla.bdnews24.com/bangladesh/zxk61irn9n"],
 ["Bangla Tribune: boats from Chilmari","https://www.banglatribune.com/country/rangpur/938100/"],
 ["Bangla Tribune: the Ashtami bath and fair, 2026","https://www.banglatribune.com/country/rangpur/941815/"],
 ["bdnews24: the Ashtami bath, 2025","https://bangla.bdnews24.com/samagrabangladesh/4a65d31b6464"],
 ["The Daily Star Bangla: boat race on the Dharla, 2026","https://bangla.thedailystar.net/news/bangladesh/news-3961896"],
 ["bdnews24: Sonahat bridge","https://bangla.bdnews24.com/samagrabangladesh/dsib6if36d"],
 ["The Daily Star Bangla: risks on Sonahat bridge","https://bangla.thedailystar.net/news/bangladesh/news-682971"],
 ["The Daily Star: Munshibari at Ulipur","https://www.thedailystar.net/country/ulipurs-historic-munshibari-desperate-need-maintenance-1435171"],
 ["Wikipedia: the Munshibari family of Ulipur","https://en.wikipedia.org/wiki/Munshibari_family_of_Ulipur"],
 ["Wikimedia Commons: the photographer’s note on Gharialdanga temple","https://commons.wikimedia.org/wiki/File:%E0%A6%98%E0%A6%A1%E0%A6%BC%E0%A6%BF%E0%A6%AF%E0%A6%BC%E0%A6%BE%E0%A6%B2%E0%A6%A1%E0%A6%BE%E0%A6%99%E0%A7%8D%E0%A6%97%E0%A6%BE_%E0%A6%9C%E0%A6%AE%E0%A6%BF%E0%A6%A6%E0%A6%BE%E0%A6%B0_%E0%A6%AC%E0%A6%BE%E0%A6%A1%E0%A6%BC%E0%A6%BF.jpg"],
 ["The Daily Star Bangla: the first post office, Rowmari","https://bangla.thedailystar.net/news/bangladesh/news-593206"],
 ["UNB: the Bhawaiya museum","https://unb.com.bd/news/tag/141400"],
 ["The Daily Star: Bhupati Bhushan Barma’s collection","https://www.thedailystar.net/node/1328710"],
 ["Khobor Sangjog: the Bhawaiya academy","https://www.khoborsangjog.com/country/129328/"],
 ["Wikipedia: Syed Shamsul Haq","https://en.wikipedia.org/wiki/Syed_Shamsul_Haq"],
 ["bdnews24: Syed Shamsul Haq’s grave in Kurigram","https://bangla.bdnews24.com/samagrabangladesh/oxoi20c87b"],
 ["Wikipedia: Taramon Bibi","https://en.wikipedia.org/wiki/Taramon_Bibi"],
 ["Wikipedia: Kasim Uddin","https://en.wikipedia.org/wiki/Kasim_Uddin"],
 ["Wikipedia: Kurigram District","https://en.wikipedia.org/wiki/Kurigram_District"],
 ["Banglapedia: Kurigram District","https://en.banglapedia.org/index.php/Kurigram_District"],
 ["Dhaka Times: Kurigram freed, 6 December 1971","https://www.dhakatimes24.com/2023/12/05/333984"],
 ["The Daily Star Bangla: Boraibari day, 2026","https://bangla.thedailystar.net/news/bangladesh/news-3917381"],
 ["Wikipedia: India–Bangladesh enclaves","https://en.wikipedia.org/wiki/India%E2%80%93Bangladesh_enclaves"],
 ["Ittefaq: khirmohon of Ulipur","https://www.ittefaq.com.bd/lifestyle/216333/"],
 ["bdnews24: cold in Kurigram, January 2023","https://bangla.bdnews24.com/samagrabangladesh/qkak95atti"],
 ["BSS: boro harvest, 2026","https://www.bssnews.net/bangla/national/305185"],
 ["bdnews24: rivers above danger level, June 2026","https://bangla.bdnews24.com/samagrabangladesh/2da5d6e85c64"],
 ["Jago News: jute at Jatrapur haat","https://www.jagonews24.com/country/news/882412"],
 ["Desh Rupantor: aman harvest, 2026","https://www.deshrupantor.com/737067/"],
 ["Desh Rupantor: mustard fields, 2026","https://www.deshrupantor.com/741275"],
 ["Wikipedia: Kurigram Express","https://en.wikipedia.org/wiki/Kurigram_Express"],
 ["The Daily Star Bangla: the Kurigram to Ramna local train","https://bangla.thedailystar.net/news/bangladesh/news-690746"],
 ["OpenStreetMap contributors: positions on the map","https://www.openstreetmap.org/copyright"]];
// [title, photographer, licence, page]
const CREDITS=[
 ["Horse-drawn vehicle, Jadur Char, Rowmari, Kurigram", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Horse-drawn_vehicle,_Jadur_Char,_Rowmari,_Kurigram.jpg"],
 ["Buffalo cart, Kurigram, Bangladesh", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Buffalo_cart,_Kurigram,_Bangladesh.jpg"],
 ["হাজির হাট, কুড়িগ্রাম", "SoHeL", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%B9%E0%A6%BE%E0%A6%9C%E0%A6%BF%E0%A6%B0_%E0%A6%B9%E0%A6%BE%E0%A6%9F,_%E0%A6%95%E0%A7%81%E0%A6%A1%E0%A6%BC%E0%A6%BF%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AE.jpg"],
 ["A traditional boat, Jadur Char, Rowmari, Kurigram", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:A_traditional_boat,_Jadur_Char,_Rowmari,_Kurigram.jpg"],
 ["Chilmari river port, Kurigram 3", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Chilmari_river_port,_Kurigram_3.jpg"],
 ["দুধকুমার নদীর পাড়", "Milonadv", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%A6%E0%A7%81%E0%A6%A7%E0%A6%95%E0%A7%81%E0%A6%AE%E0%A6%BE%E0%A6%B0_%E0%A6%A8%E0%A6%A6%E0%A7%80%E0%A6%B0_%E0%A6%AA%E0%A6%BE%E0%A6%A1%E0%A6%BC.jpg"],
 ["Munshibari", "Nasif05", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Munshibari.jpg"],
 ["কুড়িগ্রাম জেলার ঐতিহ্যবাহী নৌকা বাইচ প্রতিযোগিতা, বাংলাদেশ", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%95%E0%A7%81%E0%A6%A1%E0%A6%BC%E0%A6%BF%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AE_%E0%A6%9C%E0%A7%87%E0%A6%B2%E0%A6%BE%E0%A6%B0_%E0%A6%90%E0%A6%A4%E0%A6%BF%E0%A6%B9%E0%A7%8D%E0%A6%AF%E0%A6%AC%E0%A6%BE%E0%A6%B9%E0%A7%80_%E0%A6%A8%E0%A7%8C%E0%A6%95%E0%A6%BE_%E0%A6%AC%E0%A6%BE%E0%A6%87%E0%A6%9A_%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A4%E0%A6%BF%E0%A6%AF%E0%A7%8B%E0%A6%97%E0%A6%BF%E0%A6%A4%E0%A6%BE,_%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6.jpg"],
 ["Chilmari river port, Kurigram 4", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Chilmari_river_port,_Kurigram_4.jpg"],
 ["Boats of Kurigram, Bangladesh", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Boats_of_Kurigram,_Bangladesh.jpg"],
 ["উলিপুর মুন্সিবাড়ি 07", "Md Jahangir Alam181", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%89%E0%A6%B2%E0%A6%BF%E0%A6%AA%E0%A7%81%E0%A6%B0_%E0%A6%AE%E0%A7%81%E0%A6%A8%E0%A7%8D%E0%A6%B8%E0%A6%BF%E0%A6%AC%E0%A6%BE%E0%A6%A1%E0%A6%BC%E0%A6%BF_07.jpg"],
 ["ঘড়িয়ালডাঙ্গা জমিদার বাড়ি", "BadhonCR", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%98%E0%A6%A1%E0%A6%BC%E0%A6%BF%E0%A6%AF%E0%A6%BC%E0%A6%BE%E0%A6%B2%E0%A6%A1%E0%A6%BE%E0%A6%99%E0%A7%8D%E0%A6%97%E0%A6%BE_%E0%A6%9C%E0%A6%AE%E0%A6%BF%E0%A6%A6%E0%A6%BE%E0%A6%B0_%E0%A6%AC%E0%A6%BE%E0%A6%A1%E0%A6%BC%E0%A6%BF.jpg"],
 ["Dharla bridge kurigram", "Nasif05", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Dharla_bridge_kurigram.jpg"],
 ["স্বাধীন বাংলাদেশের প্রথম পোস্ট অফিস, রৌমারী, কুড়িগ্রাম (১)", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%B8%E0%A7%8D%E0%A6%AC%E0%A6%BE%E0%A6%A7%E0%A7%80%E0%A6%A8_%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6%E0%A7%87%E0%A6%B0_%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A5%E0%A6%AE_%E0%A6%AA%E0%A7%8B%E0%A6%B8%E0%A7%8D%E0%A6%9F_%E0%A6%85%E0%A6%AB%E0%A6%BF%E0%A6%B8,_%E0%A6%B0%E0%A7%8C%E0%A6%AE%E0%A6%BE%E0%A6%B0%E0%A7%80,_%E0%A6%95%E0%A7%81%E0%A6%A1%E0%A6%BC%E0%A6%BF%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AE_(%E0%A7%A7).jpg"],
 ["Chowrasta Nouka Ghat, Jadur Char, Roumari, Kurigram", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Chowrasta_Nouka_Ghat,_Jadur_Char,_Roumari,_Kurigram.jpg"],
 ["দুধকুমার নদীর তীরে ক্রিকেট খেলায় মেতে উঠেছে ছেলেরা", "Milonadv", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%A6%E0%A7%81%E0%A6%A7%E0%A6%95%E0%A7%81%E0%A6%AE%E0%A6%BE%E0%A6%B0_%E0%A6%A8%E0%A6%A6%E0%A7%80%E0%A6%B0_%E0%A6%A4%E0%A7%80%E0%A6%B0%E0%A7%87_%E0%A6%95%E0%A7%8D%E0%A6%B0%E0%A6%BF%E0%A6%95%E0%A7%87%E0%A6%9F_%E0%A6%96%E0%A7%87%E0%A6%B2%E0%A6%BE%E0%A6%AF%E0%A6%BC_%E0%A6%AE%E0%A7%87%E0%A6%A4%E0%A7%87_%E0%A6%89%E0%A6%A0%E0%A7%87%E0%A6%9B%E0%A7%87_%E0%A6%9B%E0%A7%87%E0%A6%B2%E0%A7%87%E0%A6%B0%E0%A6%BE.jpg"],
 ["Kurigram, Bangladesh", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Kurigram,_Bangladesh.jpg"],
 ["Brahmaputra-River", "Ahosanul9", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Brahmaputra-River.jpg"],
 ["Maize, Kurigram, Bangladesh", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Maize,_Kurigram,_Bangladesh.jpg"],
 ["Rice field scene, Kurigram, Bangladesh", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Rice_field_scene,_Kurigram,_Bangladesh.jpg"],
 ["River, Kurigram, Bangladesh", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:River,_Kurigram,_Bangladesh.jpg"],
 ["Brahmaputra river, Kurigram", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Brahmaputra_river,_Kurigram.jpg"],
 ["পাঁচপীর রেলওয়ে স্টেশন", "Salman300", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%AA%E0%A6%BE%E0%A6%81%E0%A6%9A%E0%A6%AA%E0%A7%80%E0%A6%B0_%E0%A6%B0%E0%A7%87%E0%A6%B2%E0%A6%93%E0%A6%AF%E0%A6%BC%E0%A7%87_%E0%A6%B8%E0%A7%8D%E0%A6%9F%E0%A7%87%E0%A6%B6%E0%A6%A8.jpg"],
 ["Kash at the char of Dharla river", "Auyon", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Kash_at_the_char_of_Dharla_river.jpg"],
 ["Jinjiram river, Jadur Char, Rowmari, Kurigram 1", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Jinjiram_river,_Jadur_Char,_Rowmari,_Kurigram_1.jpg"],
 ["ব্রহ্মপুত্র, অনন্তপুর, উলিপির", "Nurasakib", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%AC%E0%A7%8D%E0%A6%B0%E0%A6%B9%E0%A7%8D%E0%A6%AE%E0%A6%AA%E0%A7%81%E0%A6%A4%E0%A7%8D%E0%A6%B0,_%E0%A6%85%E0%A6%A8%E0%A6%A8%E0%A7%8D%E0%A6%A4%E0%A6%AA%E0%A7%81%E0%A6%B0,_%E0%A6%89%E0%A6%B2%E0%A6%BF%E0%A6%AA%E0%A6%BF%E0%A6%B0.jpg"],
 ["Mustard Flower, Kurigram, Bangladesh", "Tanvir Rahat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Mustard_Flower,_Kurigram,_Bangladesh.jpg"]];

const CONTENT={title:["Kurigram, boats in the rains, horse carts in winter","কুড়িগ্রাম, বর্ষায় নৌকা, শীতে ঘোড়ার গাড়ি"],
 scenes:[["The sand road","বালুর পথ"],["Gariyal","গাড়িয়াল"],["The rains","বর্ষা"],["Chilmari","চিলমারী"],["Sonahat","সোনাহাট"],["Munshibari","মুন্সিবাড়ি"],["Boat race","নৌকাবাইচ"],["People","মানুষ"],["Onward","সামনে"]],
 people:PEOPLE,places:PLACES,months:MONTHS,history:HISTORY,lists:LISTS,sources:SOURCES,credits:CREDITS};
