// Everything here is a pair: [English, বাংলা]. Every fact needs a line in SOURCES.
const PEOPLE=[
 {n:["Captain Fazlul Karim","ক্যাপ্টেন ফজলুল করিম"],y:["1905 to 1986","১৯০৫ – ১৯৮৬"],t:["A lawyer from Harbang in Chakaria, first chairman of the municipality. The tamarisk forest along the beach was planted by him, and he gave land for a public library and town hall.","চকরিয়ার হারবাংয়ের আইনজীবী, পৌরসভার প্রথম চেয়ারম্যান। সৈকতের ধারের ঝাউবন তাঁর হাতে লাগানো, গণগ্রন্থাগার ও টাউন হলের জন্য জমিও দেন।"]},
 {n:["Satyapriya Mahathero","সত্যপ্রিয় মহাথের"],y:["1930 to 2019","১৯৩০ – ২০১৯"],t:["A Buddhist monk born in West Merongloa, Ramu. He translated the Cullavagga from Pali into Bangla and received the Ekushey Padak in 2015 for social service.","রামুর পশ্চিম মেরংলোয়ায় জন্ম নেওয়া বৌদ্ধ ভিক্ষু। পালি থেকে ‘চুল্লবর্গ’ বাংলায় অনুবাদ করেন, সমাজসেবায় ২০১৫ সালে একুশে পদক পান।"]},
 {n:["Mohammad Ziauddin, Bir Uttam","মোহাম্মদ জিয়াউদ্দিন, বীর উত্তম"],y:["1939 to 2025","১৯৩৯ – ২০২৫"],t:["Born at Harbang in Chakaria. An army officer who fought in 1971 with the First East Bengal Regiment, at Kamalpur and in Sylhet.","চকরিয়ার হারবাংয়ে জন্ম। সেনা কর্মকর্তা, ১৯৭১ সালে প্রথম ইস্ট বেঙ্গল রেজিমেন্টের হয়ে কামালপুর ও সিলেট অঞ্চলে যুদ্ধ করেন।"]},
 {n:["Nurul Huda, Bir Protik","নুরুল হুদা, বীর প্রতীক"],y:["died 2008","মৃত্যু ২০০৮"],t:["Born in South Rumaliarchhara in Cox's Bazar town. In 1971 he fought around Jashore and later led a Mukti Bahini unit in the Benapole sub-sector.","কক্সবাজার শহরের দক্ষিণ রুমালিয়ারছড়ায় জন্ম। ১৯৭১ সালে যশোর অঞ্চলে যুদ্ধ করেন, পরে বেনাপোল সাব-সেক্টরে মুক্তিবাহিনীর একটি দলের নেতৃত্ব দেন।"]}];

// north to south, as the district lies. ll: [latitude, longitude]
const PLACES=[
 {n:["Kutubdia","কুতুবদিয়া"],ll:[21.8128,91.8449],img:"kutubdia",t:["An island with about 23 km of quiet beach, a lighthouse and wind turbines. Salt is farmed here too.","প্রায় ২৩ কিলোমিটার নিরিবিলি সৈকতের দ্বীপ, আছে বাতিঘর আর বায়ুবিদ্যুতের পাখা। লবণ চাষও হয়।"],w:["The dry months, November to March","শুকনো মাসে, নভেম্বর থেকে মার্চ"],h:["By boat across the channel","চ্যানেল পেরিয়ে নৌপথে"]},
 {n:["Dulahazra Safari Park","ডুলাহাজারা সাফারি পার্ক"],ll:[21.66,92.08],img:"dulahazra",t:["A safari park of about 2,224 acres of low hills and forest in Chakaria, opened in 1999.","চকরিয়ার টিলা আর বনে প্রায় ২,২২৪ একরের সাফারি পার্ক, চালু ১৯৯৯ সালে।"],w:["November to March is the busy season","নভেম্বর থেকে মার্চে ভিড় বেশি"],h:["By road north from Cox's Bazar town","কক্সবাজার শহর থেকে উত্তরে সড়কপথে"]},
 {n:["Adinath Temple, Maheshkhali","আদিনাথ মন্দির, মহেশখালী"],ll:[21.5281,91.9748],img:"adinath",t:["A Shiva temple on top of Mainak Hill, on the district's hilly island known for salt, sweet betel leaf and dried fish.","মৈনাক পাহাড়ের চূড়ায় শিবের মন্দির। পাহাড়ি এই দ্বীপ লবণ, মিষ্টি পান আর শুঁটকির জন্য পরিচিত।"],w:["A 13-day fair is held in Phalgun","ফাল্গুনে ১৩ দিনের মেলা বসে"],h:["Cross to Maheshkhali by boat or speedboat","নৌকা বা স্পিডবোটে মহেশখালী, তারপর সড়কে"]},
 {n:["Nazirartek","নাজিরারটেক"],ll:[21.4663,91.9475],img:"nazirartek",t:["Rows of bamboo racks where the sea catch is sun-dried into shutki. It is described as the country's largest dried-fish yard.","বাঁশের মাচায় সারি সারি মাছ রোদে শুকিয়ে শুঁটকি হয়। একে দেশের সবচেয়ে বড় শুঁটকি মহাল বলা হয়।"],w:["Drying runs through winter","শীতজুড়ে মাছ শুকানো চলে"],h:["About 7 km from the town","শহর থেকে প্রায় ৭ কিলোমিটার"]},
 {n:["Cox's Bazar beach","কক্সবাজার সমুদ্রসৈকত"],ll:[21.4143,91.9832],img:"laboni",t:["About 120 km of unbroken sand. At Laboni, nearest the town, the beach is about 200 m wide at high tide and 400 m at low tide.","প্রায় ১২০ কিলোমিটার টানা বালুতট। শহরের কাছের লাবণীতে সৈকত জোয়ারে প্রায় ২০০ আর ভাটায় প্রায় ৪০০ মিটার চওড়া।"],w:["Winter is the calmest time","শীতে সাগর শান্ত থাকে"],h:["In Cox's Bazar town","কক্সবাজার শহরেই"]},
 {n:["Ramu's Buddhist monasteries","রামুর বৌদ্ধ বিহার"],ll:[21.4022,92.1104],img:"ramu",t:["Wooden Rakhine monasteries, the old Rangkut Banashram vihara and a 100-foot reclining Buddha.","রাখাইনদের কাঠের বিহার, প্রাচীন রাংকূট বনাশ্রম আর ১০০ ফুট লম্বা শয়ান বুদ্ধমূর্তি।"],w:["Prabarona full moon, in October","প্রবারণা পূর্ণিমায়, অক্টোবরে"],h:["About 12 km from the town","শহর থেকে প্রায় ১২ কিলোমিটার"]},
 {n:["Himchari","হিমছড়ি"],ll:[21.3548,92.0472],img:"himchari",t:["Hills that come down to the sea, with a waterfall and a view from the top. A national park since 1980.","পাহাড় নেমে এসেছে সাগরের ধারে, আছে ঝরনা আর চূড়া থেকে সাগর দেখা। ১৯৮০ সাল থেকে জাতীয় উদ্যান।"],w:["An easy day trip from the town","শহর থেকে দিনে গিয়ে ফেরা যায়"],h:["About 12 km south along the shore","সাগরপাড় ধরে দক্ষিণে প্রায় ১২ কিলোমিটার"]},
 {n:["Inani","ইনানী"],ll:[21.185,92.048],img:"inani",t:["An 18 km beach in Ukhia, known for sharp green and black coral stones.","উখিয়ার ১৮ কিলোমিটার সৈকত, সবুজ-কালো ধারালো প্রবাল পাথরের জন্য পরিচিত।"],w:["Come at low tide to see the stones","পাথর দেখতে ভাটার সময় যান"],h:["About 28 km south of the town","শহর থেকে দক্ষিণে প্রায় ২৮ কিলোমিটার"]},
 {n:["Saint Martin's Island","সেন্টমার্টিন দ্বীপ"],ll:[20.6131,92.3267],img:"stmartin",t:["The country's only coral island, about 9 km off the southern tip of Teknaf.","দেশের একমাত্র প্রবাল দ্বীপ, টেকনাফের দক্ষিণ মাথা থেকে প্রায় ৯ কিলোমিটার দূরে।"],w:["2026–27 season: 1 November to 15 March, with a daily limit","২০২৬-২৭ মৌসুম: ১ নভেম্বর থেকে ১৫ মার্চ, দিনে যাত্রী সীমিত"],h:["By ship only. Check the current permit and ticket rules","শুধু জাহাজে। পাস ও টিকিটের নিয়ম আগে দেখে নিন"]}];


// the shore from the town southward, then the beach activities. km: by the sourced distances from town; empty where no source gives one
const WALK=[
 {img:"laboni",km:0,n:["Laboni","লাবণী"],t:["The beach nearest the town: horse rides, shell stalls and the evening crowd.","শহরের সবচেয়ে কাছের সৈকত: ঘোড়ায় চড়া, ঝিনুকের দোকান আর বিকেলের ভিড়।"]},
 {img:"w3",km:null,n:["Marine Drive","মেরিন ড্রাইভ"],t:["From Kolatali an 80 km road runs south with hills on one side and the sea on the other.","কলাতলী থেকে ৮০ কিলোমিটার সড়ক গেছে দক্ষিণে, এক পাশে পাহাড়, অন্য পাশে সাগর।"]},
 {img:"w2",km:12,n:["Himchari","হিমছড়ি"],t:["The hills come down to the road. Climb up and the whole shore lies below.","পাহাড় নেমে এসেছে রাস্তার ধারে। চূড়ায় উঠলে পুরো সৈকত চোখের নিচে।"]},
 {img:"w4",km:28,n:["Inani","ইনানী"],t:["Black and green coral stones stand out of the water at low tide.","ভাটায় পানি থেকে জেগে ওঠে কালো-সবুজ প্রবাল পাথর।"]},
 {img:"w5",km:null,n:["Patuartek","পাটুয়ারটেক"],t:["A stony stretch further along Marine Drive.","মেরিন ড্রাইভ ধরে আরও দক্ষিণে পাথুরে সৈকত।"]},
 {img:"w6",km:80,n:["Teknaf","টেকনাফ"],t:["Moon-shaped fishing boats rest on a wide, quiet beach near the end of the road.","রাস্তার শেষ দিকে চওড়া, নিরিবিলি সৈকতে বিশ্রাম নেয় বাঁকা চাঁদের মতো মাছ ধরার নৌকা।"]}];

const LIFE=[
 {img:"horse",n:["Ride a horse","ঘোড়ায় চড়ুন"],t:["Horses wait at Laboni. Agree the fare before you get on.","লাবণীতে ঘোড়া থাকে। চড়ার আগে ভাড়া ঠিক করে নিন।"]},
 {img:"surf",n:["Surfing","সার্ফিং"],t:["People here surf the waves, and national surfing contests are held on this beach.","এখানকার ছেলেমেয়েরা ঢেউয়ে সার্ফ করে, এই সৈকতে জাতীয় সার্ফিং প্রতিযোগিতা হয়।"]},
 {img:"net",n:["Watch the net come in","জাল টানা দেখুন"],t:["Fishers ring the shallows with a long net and haul it up the sand together.","জেলেরা অগভীর পানিতে লম্বা জাল ফেলে সবাই মিলে বালুতে টেনে তোলেন।"]},
 {img:"guard",n:["Heed the lifeguards","লাইফগার্ডের কথা শুনুন"],t:["Lifeguards watch from towers at Laboni. Ask them where it is safe to bathe.","লাবণীতে উঁচু চেয়ারে লাইফগার্ড থাকেন। কোথায় নামা নিরাপদ, জিজ্ঞেস করে নিন।"]}];

// r: normal rain in mm, Cox's Bazar station, 1991 to 2020. s: 1 in the salt season
const MONTHS=[
 {r:6,s:1,l:["Fish on the racks","মাচায় মাচায় মাছ"],t:["Almost no rain. At Nazirartek the catch dries on bamboo racks. Fog and cold slow the salt pans.","বৃষ্টি প্রায় নেই। নাজিরারটেকে বাঁশের মাচায় মাছ শুকায়। কুয়াশা আর শীতে লবণ হতে দেরি হয়।"],img:"m1",cap:["Nazirartek, January 2026","নাজিরারটেক, জানুয়ারি ২০২৬"]},
 {r:15,s:1,l:["Fair on the hill","পাহাড়ে মেলা"],t:["Around Shivaratri, in Phalgun, the Adinath fair fills the foot of Mainak Hill on Maheshkhali.","ফাল্গুনে শিবচতুর্দশী ঘিরে মহেশখালীর মৈনাক পাহাড়ের নিচে আদিনাথ মেলা বসে।"],img:"m2",cap:["Adinath temple, photographed January 2019","আদিনাথ মন্দির, ছবি জানুয়ারি ২০১৯-এর"]},
 {r:38,s:1,l:["White fields","সাদা মাঠ"],t:["Hot sun and little rain: the pans turn white. This is the heart of the salt season.","কড়া রোদ, বৃষ্টি কম: মাঠ সাদা হয়ে ওঠে। লবণের ভরা মৌসুম।"],img:"m3",cap:["Salt fields near Teknaf, March 2014","টেকনাফের কাছে লবণ মাঠ, মার্চ ২০১৪"]},
 {r:85,s:1,l:["Water festival","জলকেলি"],t:["The Rakhine new year, Sangrai: young people splash each other with water at dozens of pavilions. Sea fishing closes on the 15th.","রাখাইন নববর্ষ সাংগ্রাই: অর্ধশতাধিক মণ্ডপে তরুণ-তরুণীরা একে অন্যের গায়ে পানি ছিটান। ১৫ তারিখ থেকে সাগরে মাছ ধরা বন্ধ।"],img:"m4",cap:["Rakhine new year in Cox's Bazar, April 2012","কক্সবাজারে রাখাইন নববর্ষ, এপ্রিল ২০১২"]},
 {r:346,s:1,l:["The last harvest","শেষ ফসল"],t:["Farmers race the rain for the last salt. The season usually ends around the middle of the month.","বৃষ্টির আগে শেষ লবণটুকু তোলার তাড়া। সাধারণত মাসের মাঝামাঝি মৌসুম শেষ হয়।"],img:"m5",cap:["Salt harvest, May 2025","লবণ তোলা, মে ২০২৫"]},
 {r:823,s:0,l:["Boats on the sand","বালুতে নৌকা"],t:["The sea fishing ban runs to 11 June, so boats wait on shore. Heavy monsoon rain begins.","১১ জুন পর্যন্ত সাগরে মাছ ধরা বন্ধ, নৌকা থাকে ডাঙায়। শুরু হয় ভারী বর্ষা।"],img:"m6",cap:["Fishing boats on the shore, June 2013","তীরে মাছ ধরার নৌকা, জুন ২০১৩"]},
 {r:987,s:0,l:["The wettest month","সবচেয়ে ভেজা মাস"],t:["About a metre of rain in one month. The rains are also when Inani's coral stones show.","এক মাসেই প্রায় এক মিটার বৃষ্টি। বর্ষায় ইনানীর প্রবাল পাথরও চোখে পড়ে।"],img:"m7",cap:["Inani, July 2016","ইনানী, জুলাই ২০১৬"]},
 {r:707,s:0,l:["Shrimp where salt was","লবণের জমিতে চিংড়ি"],t:["On much of the salt land, shrimp and fish are now farmed. The rain is still heavy.","অনেক লবণ মাঠে এখন চিংড়ি আর মাছের চাষ। বৃষ্টি তখনও ভারী।"],img:"m8",cap:["Himchari waterfall, photographed February 2019","হিমছড়ি ঝরনা, ছবি ফেব্রুয়ারি ২০১৯-এর"]},
 {r:420,s:0,l:["Green Kutubdia","সবুজ কুতুবদিয়া"],t:["The rain eases and the island fields stand green. 27 September, World Tourism Day, brings rallies to the beach.","বৃষ্টি কমে আসে, দ্বীপের মাঠ সবুজ। ২৭ সেপ্টেম্বর বিশ্ব পর্যটন দিবসে সৈকতে শোভাযাত্রা।"],img:"m9",cap:["Paddy field, Kutubdia, September 2020","ধানখেত, কুতুবদিয়া, সেপ্টেম্বর ২০২০"]},
 {r:255,s:0,l:["Ships on the Bakkhali","বাঁকখালীতে জাহাজ"],t:["At Prabarona full moon, Ramu floats bright paper-and-bamboo ships on the Bakkhali river and sends lanterns into the sky.","প্রবারণা পূর্ণিমায় রামুর বাঁকখালী নদীতে রঙিন কল্পজাহাজ ভাসে, আকাশে ওড়ে ফানুস।"],img:"m10",cap:["Reclining Buddha, Ramu, September 2023","শয়ান বুদ্ধ, রামু, সেপ্টেম্বর ২০২৩"]},
 {r:54,s:1,l:["The fields wake","মাঠে ফেরা"],t:["Salt work starts around the 15th. Olive ridley turtles begin coming ashore to lay eggs, including at Sonadia.","১৫ তারিখের দিকে লবণের কাজ শুরু। সোনাদিয়াসহ সৈকতে ডিম পাড়তে উঠতে থাকে জলপাইরঙা কাছিম।"],img:"m11",cap:["Sonadia island, photographed March 2020","সোনাদিয়া দ্বীপ, ছবি মার্চ ২০২০-এর"]},
 {r:12,s:1,l:["Nights on the island","দ্বীপে রাত"],t:["Calm, dry weather. Saint Martin's is open for visitors to stay the night, within a daily limit.","শান্ত, শুকনো আবহাওয়া। সেন্টমার্টিনে রাতে থাকা যায়, তবে দিনে যাত্রীসংখ্যা বাঁধা।"],img:"m12",cap:["Saint Martin's, December 2020","সেন্টমার্টিন, ডিসেম্বর ২০২০"]}];

const HISTORY=[
 [["Till 1666","১৬৬৬ পর্যন্ত"],["For centuries the coast was ruled from Arakan. In 1666 the Mughals took it.","কয়েক শ বছর এই উপকূল ছিল আরাকানের শাসনে। ১৬৬৬ সালে মোগলরা দখল নেয়।"]],
 [["1799","১৭৯৯"],["Captain Hiram Cox came to settle refugees from Arakan and died that year. The market set up in his name became Cox's Bazar.","আরাকান থেকে আসা শরণার্থীদের বসতি দিতে আসেন ক্যাপ্টেন হিরাম কক্স, সে বছরই মারা যান। তাঁর নামে বসা বাজারই কক্সবাজার।"]],
 [["1854","১৮৫৪"],["Cox's Bazar became a subdivision of Chattogram.","কক্সবাজার চট্টগ্রামের একটি মহকুমা হয়।"]],
 [["1960","১৯৬০"],["Solar salt farming was organised on about 6,774 acres.","প্রায় ৬,৭৭৪ একরে রোদে শুকিয়ে লবণ চাষ শুরু হয়।"]],
 [["1971","১৯৭১"],["Pakistani forces took about 250 people from Ramu, Ukhia and Teknaf to their camp at the Teknaf rest house and killed them.","পাকিস্তানি বাহিনী রামু, উখিয়া ও টেকনাফের প্রায় ২৫০ জনকে টেকনাফ ডাকবাংলোর ক্যাম্পে ধরে নিয়ে হত্যা করে।"]],
 [["1984","১৯৮৪"],["On 1 March, Cox's Bazar became a district.","১ মার্চ কক্সবাজার জেলা হয়।"]],
 [["1991","১৯৯১"],["The cyclone of 29 April killed about 138,000 people along the coast. Kutubdia and Maheshkhali were among the places swept by the surge.","২৯ এপ্রিলের ঘূর্ণিঝড়ে উপকূলজুড়ে প্রায় ১ লাখ ৩৮ হাজার মানুষ মারা যান। কুতুবদিয়া, মহেশখালীও জলোচ্ছ্বাসে ভেসে যায়।"]],
 [["2000","২০০০"],["Farmers began laying black polythene in the pans, and the harvest jumped.","চাষিরা মাঠে কালো পলিথিন বিছাতে শুরু করেন, ফলন অনেক বাড়ে।"]],
 [["2017","২০১৭"],["About 725,000 Rohingya refugees arrived from Myanmar within a year.","এক বছরে মিয়ানমার থেকে প্রায় ৭ লাখ ২৫ হাজার রোহিঙ্গা শরণার্থী আসেন।"]],
 [["2023","২০২৩"],["Trains began running to Cox's Bazar on 1 December.","১ ডিসেম্বর থেকে কক্সবাজারে ট্রেন চলতে শুরু করে।"]]];

const LISTS={};

const SOURCES=[
 ["The Daily Star: salt, sweat and survival","https://www.thedailystar.net/business/economy/news/salt-sweat-and-survival-where-the-farmers-labour-the-price-3854476"],
 ["Mongabay: Bangladesh salt farmers and the weather (2026)","https://news.mongabay.com/2026/05/bangladesh-salt-farmers-struggle-as-climate-shifts-disrupt-harvests/"],
 ["প্রথম আলো: কক্সবাজারে লবণ মৌসুম","https://www.prothomalo.com/bangladesh/district/2gfkdbveg0"],
 ["বাংলানিউজ: যেভাবে হয় লবণ চাষ","https://www.banglanews24.com/tourism/news/bd/480402.details"],
 ["Financial Express: fish farming on salt land","https://today.thefinancialexpress.com.bd/print/mixed-fish-farming-goes-on-in-full-swing-in-coxs-bazar-1658592205"],
 ["বাংলাপিডিয়া: কক্সবাজার জেলা","https://bn.banglapedia.org/index.php/%E0%A6%95%E0%A6%95%E0%A7%8D%E0%A6%B8%E0%A6%AC%E0%A6%BE%E0%A6%9C%E0%A6%BE%E0%A6%B0_%E0%A6%9C%E0%A7%87%E0%A6%B2%E0%A6%BE"],
 ["উইকিপিডিয়া: কক্সবাজার জেলা","https://bn.wikipedia.org/wiki/%E0%A6%95%E0%A6%95%E0%A7%8D%E0%A6%B8%E0%A6%AC%E0%A6%BE%E0%A6%9C%E0%A6%BE%E0%A6%B0_%E0%A6%9C%E0%A7%87%E0%A6%B2%E0%A6%BE"],
 ["Wikipedia: Cox's Bazar District","https://en.wikipedia.org/wiki/Cox%27s_Bazar_District"],
 ["Wikipedia: Cox's Bazar (climate)","https://en.wikipedia.org/wiki/Cox%27s_Bazar"],
 ["উইকিপিডিয়া: কক্সবাজার সমুদ্র সৈকত","https://bn.wikipedia.org/wiki/%E0%A6%95%E0%A6%95%E0%A7%8D%E0%A6%B8%E0%A6%AC%E0%A6%BE%E0%A6%9C%E0%A6%BE%E0%A6%B0_%E0%A6%B8%E0%A6%AE%E0%A7%81%E0%A6%A6%E0%A7%8D%E0%A6%B0_%E0%A6%B8%E0%A7%88%E0%A6%95%E0%A6%A4"],
 ["Wikipedia: Moheshkhali Island","https://en.wikipedia.org/wiki/Moheshkhali_Island"],
 ["Wikipedia: Adinath Temple","https://en.wikipedia.org/wiki/Adinath_Temple,_Maheshkhali"],
 ["Wikipedia: Kutubdia Beach","https://en.wikipedia.org/wiki/Kutubdia_Beach"],
 ["Wikipedia: Dulhazra Safari Park","https://en.wikipedia.org/wiki/Dulhazra_Safari_Park"],
 ["Wikimedia Commons: Marine Drive","https://commons.wikimedia.org/wiki/File:Marine_Drive,_Cox%27s_Bazar,_Bangladesh.jpg"],
 ["Wikimedia Commons: national surfing competition 2026","https://commons.wikimedia.org/w/index.php?search=Eighth+National+Surfing+Competition+Cox%27s+Bazar"],
 ["Wikipedia: Nazirartek","https://en.wikipedia.org/wiki/Nazirartek"],
 ["Wikipedia: Ramkot Banashram","https://en.wikipedia.org/wiki/Ramkot_Banashram"],
 ["Wikipedia: Himchari National Park","https://en.wikipedia.org/wiki/Himchari_National_Park"],
 ["Wikipedia: Inani Beach","https://en.wikipedia.org/wiki/Inani_Beach"],
 ["Wikipedia: Saint Martin's Island","https://en.wikipedia.org/wiki/St._Martin%27s_Island"],
 ["বাংলাদেশ মনিটর: সেন্টমার্টিনে রাতযাপন (২০২৬)","https://bangladeshmonitor.com.bd/bn/overnight-stays-on-st-martin-removed"],
 ["বিএসএস: কক্সবাজারে জলকেলি (২০২৬)","https://www.bssnews.net/district/378867"],
 ["ইত্তেফাক: বাঁকখালীতে জাহাজ ভাসা","https://www.ittefaq.com.bd/616126/"],
 ["ইত্তেফাক: সাগরে ৫৮ দিনের নিষেধাজ্ঞা (২০২৬)","https://www.ittefaq.com.bd/784336/"],
 ["Mongabay: olive ridley turtles","https://news.mongabay.com/2024/04/in-bangladesh-olive-ridley-turtle-breaks-4-year-record-with-53-increase-in-eggs/"],
 ["ভ্রমণ গাইড: আদিনাথ মেলা","https://vromonguide.com/place/adinath-temple"],
 ["UNB: the 1991 cyclone on the coast","https://www.unb.com.bd/category/Bangladesh/cyclone-mary-ann-recounting-tales-of-horror-30-years-on/68310"],
 ["রাইজিংবিডি: বিশ্ব পর্যটন দিবস","https://www.risingbd.com/amp/news/426679"],
 ["Wikipedia: 1991 Bangladesh cyclone","https://en.wikipedia.org/wiki/1991_Bangladesh_cyclone"],
 ["Wikipedia: Cox's Bazar railway station","https://en.wikipedia.org/wiki/Cox%27s_Bazar_railway_station"],
 ["Wikipedia: Cox's Bazar Airport","https://en.wikipedia.org/wiki/Cox%27s_Bazar_Airport"],
 ["উইকিপিডিয়া: ফজলুল করিম","https://bn.wikipedia.org/wiki/%E0%A6%AB%E0%A6%9C%E0%A6%B2%E0%A7%81%E0%A6%B2_%E0%A6%95%E0%A6%B0%E0%A6%BF%E0%A6%AE_%28%E0%A6%86%E0%A6%87%E0%A6%A8%E0%A6%9C%E0%A7%80%E0%A6%AC%E0%A7%80%29"],
 ["উইকিপিডিয়া: সত্যপ্রিয় মহাথের","https://bn.wikipedia.org/wiki/%E0%A6%B8%E0%A6%A4%E0%A7%8D%E0%A6%AF%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%BF%E0%A6%AF%E0%A6%BC_%E0%A6%AE%E0%A6%B9%E0%A6%BE%E0%A6%A5%E0%A7%87%E0%A6%B0"],
 ["উইকিপিডিয়া: মোহাম্মদ জিয়াউদ্দিন","https://bn.wikipedia.org/wiki/%E0%A6%AE%E0%A7%8B%E0%A6%B9%E0%A6%BE%E0%A6%AE%E0%A7%8D%E0%A6%AE%E0%A6%A6_%E0%A6%9C%E0%A6%BF%E0%A6%AF%E0%A6%BC%E0%A6%BE%E0%A6%89%E0%A6%A6%E0%A7%8D%E0%A6%A6%E0%A6%BF%E0%A6%A8_%28%E0%A6%AC%E0%A7%80%E0%A6%B0_%E0%A6%89%E0%A6%A4%E0%A7%8D%E0%A6%A4%E0%A6%AE%29"],
 ["উইকিপিডিয়া: নুরুল হুদা","https://bn.wikipedia.org/wiki/%E0%A6%A8%E0%A7%81%E0%A6%B0%E0%A7%81%E0%A6%B2_%E0%A6%B9%E0%A7%81%E0%A6%A6%E0%A6%BE_%28%E0%A6%AC%E0%A7%80%E0%A6%B0_%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A4%E0%A7%80%E0%A6%95%29"]];
// Printed by photos.py get: [title, photographer, licence, page]
const CREDITS=[
["Sunsets (Cox's Bazar) in 2025.03","CAPTAIN RAJU","CC0","https://commons.wikimedia.org/wiki/File:Sunsets_(Cox%27s_Bazar)_in_2025.03.jpg"],
["Cox's bazar sea beach Bangladesh-6","Fahad Faisal","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Cox%27s_bazar_sea_beach_Bangladesh-6.jpg"],
["Kolatoli Marine Drive","Mohammed Tawsif Salam","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Kolatoli_Marine_Drive.jpg"],
["Patuartek Pathar Rani Beach","Prititunna","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Patuartek_Pathar_Rani_Beach.jpg"],
["Moon boat at Teknaf sea beach 01","Rocky Masum","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Moon_boat_at_Teknaf_sea_beach_01.jpg"],
["MG 7340 Horse and The sea 2","Shirin Kona","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:MG_7340_Horse_and_The_sea_2.jpg"],
["Beach Fishing","Muhammad Amdad Hossain","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Beach_Fishing.jpg"],
["Girl surfing at Cox's Bazar 03","Kritzolina","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Girl_surfing_at_Cox%27s_Bazar_03.jpg"],
["Life guard, Laboni beach","কুউ পুলক","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Life_guard,_Laboni_beach.jpg"],
["Salt farming in Cox's Bazar","Ayman Nakib Badhan","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Salt_farming_in_Cox%27s_Bazar.jpg"],
["Salt Field-Teknaf","Mahbub Hossain Shaheed (mahosha)","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Salt_Field-Teknaf.jpg"],
["Glimpse of Nazirartek Dry fish yard of Cox's Bazar","Ayman Nakib Badhan","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Glimpse_of_Nazirartek_Dry_fish_yard_of_Cox%27s_Bazar.jpg"],
["Temple of Adinath","Zaheed Sarwer Khan","CC0","https://commons.wikimedia.org/wiki/File:Temple_of_Adinath.jpg"],
["Rakhine New Year Festival","Md Shahnewaz Khan","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Rakhine_New_Year_Festival.jpg"],
["Wooden boat, Cox's Bazar (10143572214)","Silver Blue","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Wooden_boat,_Cox%27s_Bazar_(10143572214).jpg"],
["Rocky beach, Inani, cox's bazaar","Mp3moment","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Rocky_beach,_Inani,_cox%27s_bazaar.jpg"],
["Himchari Waterfall (07)","Moheen Reeyad","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Himchari_Waterfall_(07).jpg"],
["Paddy field, Kutubdia","Rocky Masum","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Paddy_field,_Kutubdia.jpg"],
["Bhuvan shanti 100 feet lion bed statue of Gautama Buddha (132857)","Moheen Reeyad","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Bhuvan_shanti_100_feet_lion_bed_statue_of_Gautama_Buddha_(132857).jpg"],
["Mangrove Forest and Tidal Mudflats on Sonadia Island","Jaka Ahmed","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Mangrove_Forest_and_Tidal_Mudflats_on_Sonadia_Island,_Maheshkhali,_Cox%27s_Bazar,_Bangladesh.jpg"],
["Saint Martin (6)","ROCKY","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Saint_Martin_(6).jpg"],
["Kutubdia Batighar 15","Rocky Masum","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Kutubdia_Batighar_15.jpg"],
["An elephant at the Dulahazra Safari park","Syed Sajidul Islam","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:An_elephant_at_the_Dulahazra_Safari_park,_Bangladsh.jpg"],
["Adinath temple 1","Tanweer Morshed","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Adinath_temple_1.JPG"],
["Fish drying at Nazirartek","Ayman Nakib Badhan","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Fish_drying_at_Nazirartek.jpg"],
["Ramu","Ekramul Islam Tuhin","CC BY 3.0","https://commons.wikimedia.org/wiki/File:Ramu.JPG"],
["Himchari Hill Top View","Faizmomen","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Himchari_Hill_Top_View.jpg"],
["Sunrise over Inani Beach, Cox's Bazar, Bangladesh","MoonlitFrames","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Sunrise_over_Inani_Beach,_Cox%27s_Bazar,_Bangladesh.jpg"],
["Sunrise aerial view of Saint Martin’s Island","Khondoker Zobaed","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Sunrise_aerial_view_of_Saint_Martin%E2%80%99s_Island,_Bangladesh.jpg"]];

const CONTENT={title:["Cox's Bazar: 120 km of unbroken beach","কক্সবাজার: ১২০ কিলোমিটার টানা সমুদ্রসৈকত"],
 people:PEOPLE,places:PLACES,months:MONTHS,history:HISTORY,lists:LISTS,sources:SOURCES,credits:CREDITS};
