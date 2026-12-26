// Everything here is a pair: [English, বাংলা]. Every fact needs a line in SOURCES.
const PEOPLE=[
 {n:["Nawab Ali Chowdhury","নওয়াব আলী চৌধুরী"],a:1863,z:1929,y:["1863 to 1929, Dhanbari","১৮৬৩–১৯২৯, ধনবাড়ী"],t:["The zamindar of Dhanbari was one of the founders of Dhaka University and the first Muslim minister of undivided Bengal. The round-the-clock Quran reading he began in his mosque in 1927 still goes on.","ধনবাড়ীর এই জমিদার ঢাকা বিশ্ববিদ্যালয়ের প্রতিষ্ঠাতাদের একজন, অবিভক্ত বাংলার প্রথম মুসলমান মন্ত্রী। ১৯২৭ সালে নিজের মসজিদে তিনি দিনরাত কোরআন তিলাওয়াতের যে নিয়ম চালু করেন, তা আজও চলছে।"]},
 {n:["Wajed Ali Khan Panni","ওয়াজেদ আলী খান পন্নী"],a:1871,z:1936,y:["1871 to 1936, Karatia","১৮৭১–১৯৩৬, করটিয়া"],t:["People called him Chand Mia. In 1921 the Khilafat movement took him to jail; in 1926 he founded Saadat College in Karatia.","লোকে ডাকত চাঁদ মিয়া। ১৯২১ সালে খেলাফত আন্দোলনে জেলে যান, ১৯২৬ সালে করটিয়ায় গড়েন সা'দত কলেজ।"]},
 {n:["Maulana Bhashani","মওলানা ভাসানী"],a:1880,z:1976,y:["1880 to 1976, Santosh","১৮৮০–১৯৭৬, সন্তোষ"],t:["Abdul Hamid Khan Bhashani, leader of peasants, was born in Sirajganj but made Santosh his home. He is buried there.","কৃষকের নেতা আবদুল হামিদ খান ভাসানীর জন্ম সিরাজগঞ্জে, কিন্তু ঘর বেঁধেছিলেন সন্তোষে। তাঁর কবরও সেখানেই।"]},
 {n:["Ranada Prasad Saha","রণদা প্রসাদ সাহা"],a:1896,z:1971,y:["1896 to 1971, Mirzapur","১৮৯৬–১৯৭১, মির্জাপুর"],t:["As a boy he lost his mother in childbirth, without treatment. When he had money he built Kumudini Hospital in her name, and Bharateswari Homes, a school for girls. On 7 May 1971 he and his son were taken away. They never came back.","ছোটবেলায় বিনা চিকিৎসায় মাকে হারান, সন্তান জন্ম দিতে গিয়ে। টাকা হলে মায়ের নামে গড়েন কুমুদিনী হাসপাতাল, আর মেয়েদের জন্য ভারতেশ্বরী হোমস। ১৯৭১ সালের ৭ মে ছেলেসহ তাঁকে ধরে নিয়ে যাওয়া হয়। তাঁরা আর ফেরেননি।"]},
 {n:["P. C. Sorcar","পি সি সরকার"],a:1913,z:1971,y:["1913 to 1971, Ashekpur","১৯১৩–১৯৭১, আশেকপুর"],t:["The magician from Ashekpur village took a degree in mathematics, then showed magic in about 70 countries. He died in Japan, where he had gone to perform.","আশেকপুর গ্রামের ছেলে গণিতে পাস করে জাদুকর হন, খেলা দেখান প্রায় ৭০টি দেশে। জাপানে জাদু দেখাতে গিয়ে সেখানেই মারা যান।"]}];

const PLACES=[
 {n:["Pathrail","পাথরাইল"],ll:[24.1979,89.9282],img:"path",note:["The picture is of Berabuchina, a village in the same upazila.","ছবিটি একই উপজেলার বেড়াবুচিনা গ্রামের।"],t:["The village of looms. Walk in and you hear them before you see them. Weavers sell from their own houses too.","তাঁতের গ্রাম। ঢুকলে তাঁত চোখে পড়ার আগে কানে আসে। তাঁতিদের বাড়ি থেকেও শাড়ি কেনা যায়।"],w:["Any working day, before noon","কাজের যেকোনো দিন, দুপুরের আগে"],h:["Delduar upazila, about 6 km south of the town by auto-rickshaw","দেলদুয়ার উপজেলা, শহর থেকে প্রায় ৬ কিমি দক্ষিণে, অটোরিকশায়"]},
 {n:["Atia Mosque","আতিয়া মসজিদ"],ll:[24.1840,89.9114],img:"atia",t:["Built around 1609 by Sayeed Khan Panni, with terracotta in its walls. It was once on the ten-taka note.","১৬০৯ সালের দিকে সাঈদ খান পন্নীর বানানো, দেয়ালে পোড়ামাটির কাজ। একসময় দশ টাকার নোটে এর ছবি ছিল।"],w:["Morning, outside prayer times","সকালে, নামাজের সময় বাদ দিয়ে"],h:["Delduar upazila, about 6 km south of the town; easy to join with Pathrail","দেলদুয়ার উপজেলা, শহর থেকে প্রায় ৬ কিমি দক্ষিণে। পাথরাইলের সঙ্গে একবারেই দেখা যায়"]},
 {n:["Basulia","বাসুলিয়া"],ll:[24.2480,90.0720],img:"basulia",note:["The picture is from December, when the water is gone and mustard flowers around the tree.","ছবিটি ডিসেম্বরের। তখন পানি থাকে না, গাছ ঘিরে সরিষা ফোটে।"],t:["Chapra Beel fills in the rains and one old hijal tree is left standing in the water. In winter you can walk to it.","বর্ষায় চাপড়া বিল ভরে যায়, পানির মাঝে একা দাঁড়িয়ে থাকে একটি পুরোনো হিজলগাছ। শীতে হেঁটেই তার কাছে যাওয়া যায়।"],w:["July to September for boats, December for mustard","নৌকার জন্য জুলাই–সেপ্টেম্বর, সরিষার জন্য ডিসেম্বর"],h:["From Basail bazar about 3 km along the Nalua road. Settle the boat fare first","বাসাইল বাজার থেকে নলুয়া সড়ক ধরে প্রায় ৩ কিমি। নৌকার ভাড়া আগে ঠিক করুন"]},
 {n:["Mohera Zamindar House","মহেরা জমিদারবাড়ি"],ll:[24.1626,90.0419],img:"mohera",t:["Several white mansions around a lake called Bishakha Sagar. The Pakistan army attacked it in 1971. Today it is a police training centre, open to visitors.","বিশাখা সাগর নামের দিঘির পাশে কয়েকটি সাদা প্রাসাদ। ১৯৭১ সালে পাকিস্তানি বাহিনী এখানে হামলা করে। এখন এটি পুলিশের প্রশিক্ষণকেন্দ্র, ঘুরে দেখা যায়।"],w:["Winter mornings, when the garden flowers","শীতের সকালে, বাগানে ফুল থাকলে"],h:["Get down at Natiapara on the Dhaka highway, then about 4 km east. There is an entry ticket","ঢাকা মহাসড়কের নাটিয়াপাড়ায় নেমে প্রায় ৪ কিমি পুবে। ঢুকতে টিকিট লাগে"]},
 {n:["201 Dome Mosque","২০১ গম্বুজ মসজিদ"],ll:[24.5984,89.8747],img:"dome",t:["One great dome with two hundred small ones around it, on the bank of the Jhenai. Work began in 2013.","মাঝখানে একটি বড় গম্বুজ, চারপাশে দুইশো ছোট। ঝিনাই নদীর পাড়ে কাজ শুরু হয় ২০১৩ সালে।"],w:["Any day; Fridays are crowded","যেকোনো দিন, শুক্রবারে খুব ভিড়"],h:["South Pathalia village, Gopalpur upazila","গোপালপুর উপজেলার দক্ষিণ পাথালিয়া গ্রাম"]},
 {n:["Madhupur forest","মধুপুর শালবন"],ll:[24.7095,90.0684],img:"road",t:["Sal forest on red soil, and the home of the Mandi and Koch people. The Mandi name for this land is Ha.bima.","লাল মাটির শালবন, মান্দি আর কোচদের বসত। মান্দি ভাষায় এই গড়ের নাম হা.বিমা।"],w:["November to March","নভেম্বর থেকে মার্চ"],h:["The national park gate is on the Tangail to Mymensingh road. Ask at the forest office before going in","টাঙ্গাইল–ময়মনসিংহ সড়কের পাশে জাতীয় উদ্যানের ফটক। ঢোকার আগে বন অফিসে জেনে নিন"]},
 {n:["Dhanbari Mosque","ধনবাড়ী মসজিদ"],ll:[24.6771,89.9523],img:"dhanbari",t:["The Quran has been read here day and night since 1927, stopping only for prayers. Five hafez take turns.","১৯২৭ সাল থেকে এখানে দিনরাত কোরআন তিলাওয়াত চলছে, থামে শুধু নামাজের সময়। পালা করে পড়েন পাঁচজন হাফেজ।"],w:["Outside prayer times","নামাজের সময় বাদে"],h:["In Dhanbari town, beside the Nawab's house","ধনবাড়ী শহরে, নবাববাড়ির পাশে"]},
 {n:["Hemnagar House","হেমনগর জমিদারবাড়ি"],ll:[24.5641,89.8280],img:"hemnagar",t:["Zamindar Hem Chandra Chowdhury built it in 1890. Flowers, stars and trees in coloured glass cover its walls and pillars.","জমিদার হেমচন্দ্র চৌধুরী ১৮৯০ সালে বানান। দেয়ালে, থামে রঙিন কাচের ফুল, তারা আর গাছ।"],w:["Winter afternoons","শীতের বিকেলে"],h:["Gopalpur upazila; one trip with the 201 Dome Mosque","গোপালপুর উপজেলা। ২০১ গম্বুজ মসজিদের সঙ্গে এক দিনেই হয়"]},
 {n:["Pakutia House","পাকুটিয়া জমিদারবাড়ি"],ll:[24.0298,89.9971],img:"pakutia",t:["Old zamindar houses around one field. A college uses them now, and trees grow out of some walls.","এক মাঠ ঘিরে পুরোনো জমিদারবাড়ি। এখন কলেজ চলে, কোনো কোনো দেয়াল ফুঁড়ে গাছ উঠেছে।"],w:["When the college is closed it is quiet","কলেজ ছুটির দিনে নিরিবিলি"],h:["Nagarpur upazila, in the south of the district","নাগরপুর উপজেলা, জেলার দক্ষিণে"]},
 {n:["Jamuna bridges","যমুনার দুই সেতু"],ll:[24.3986,89.7783],img:"bridge",t:["The road bridge opened in 1998, the separate rail bridge beside it in March 2025. The far bank is Sirajganj.","সড়কসেতু চালু হয় ১৯৯৮ সালে, পাশে আলাদা রেলসেতু ২০২৫ সালের মার্চে। ওপারে সিরাজগঞ্জ।"],w:["Sunset from the bank","সন্ধ্যার আগে, নদীর পাড় থেকে"],h:["Past Elenga to the end of the highway. Do not stop on the bridge","এলেঙ্গা পেরিয়ে মহাসড়কের শেষে। সেতুর ওপর থামা যায় না"]}];

const MONTHS=[
 {l:["Mustard honey","সরিষার মধু"],t:["Beekeepers set their boxes beside the mustard fields of Nagarpur, and the honey is collected there in the field.","নাগরপুরের সরিষাখেতের পাশে মৌচাষিরা বাক্স বসান। মধু তোলা হয় খেতের ধারেই।"],img:"mist",cap:["A winter morning in Nagorpara village, January 2018","নাগরপাড়া গ্রামে শীতের সকাল, জানুয়ারি ২০১৮"]},
 {l:["The sal leaves fall","শালপাতা ঝরে"],t:["The floor of Madhupur forest turns brown and dry. At the full moon of Magh, people bathe at Poyati Beel in Kalihati: the Duber Mela.","মধুপুর বনের মাটি শুকনো পাতায় ঢেকে যায়। মাঘী পূর্ণিমায় কালিহাতীর পোয়াতি বিলে মানুষ স্নান করেন, এর নাম ডুবের মেলা।"],img:"leaves",cap:["Madhupur forest, 2 February 2017","মধুপুর বন, ২ ফেব্রুয়ারি ২০১৭"]},
 {l:["Saris for Eid","ঈদের শাড়ি"],t:["These years Ramadan falls close to March. Traders say that one month sells as many saris as the other eleven.","এ কয়েক বছর রোজা পড়ছে মার্চের কাছাকাছি। ব্যবসায়ীরা বলেন, বাকি এগারো মাসে যত শাড়ি বিক্রি হয়, এই এক মাসেই ততটা।"],img:"border",cap:["Border of a Tangail sari from the 1970s","১৯৭০-এর দশকের একটি টাঙ্গাইল শাড়ির পাড়"]},
 {l:["Boishakh and lathi khela","বৈশাখ আর লাঠিখেলা"],t:["Drums, sticks and shields in the school field for the new year. Eleven days later the Jamai Mela begins at Rasulpur.","নতুন বছরে স্কুলের মাঠে ঢোল, লাঠি আর ঢাল। এর এগারো দিনের মাথায় রসুলপুরে জামাই মেলা।"],img:"lathi",cap:["Bindu Basini school field, Tangail town, 14 April 2014","বিন্দুবাসিনী স্কুলের মাঠ, টাঙ্গাইল শহর, ১৪ এপ্রিল ২০১৪"]},
 {l:["The first pineapples","প্রথম আনারস"],t:["In the last week of May the new pineapples reach the market at Madhupur. The town has built them a monument.","মে মাসের শেষ সপ্তাহে মধুপুরের বাজারে নতুন আনারস ওঠে। শহরের মোড়ে আনারসের ভাস্কর্যও আছে।"],img:"monument",cap:["Pineapple monument, Madhupur town, 20 May 2018","আনারস চত্বর, মধুপুর শহর, ২০ মে ২০১৮"]},
 {l:["Jackfruit markets","কাঁঠালের হাট"],t:["Vans loaded with jackfruit line both sides of the road at Kutubpur haat in Sakhipur. By evening trucks take them to other districts.","সখীপুরের কুতুবপুর হাটে রাস্তার দুই পাশে কাঁঠালবোঝাই ভ্যানের সারি। সন্ধ্যায় ট্রাকে করে চলে যায় অন্য জেলায়।"],img:"june",cap:["A field in Sakhipur, June","সখীপুরের মাঠ, জুন মাস"]},
 {l:["Pineapple at its sweetest","আনারসের ভরা মৌসুম"],t:["The rows on Madhupur's red soil are ripe, and vans carry them to market all day.","মধুপুরের লাল মাটিতে সারি সারি আনারস পেকে ওঠে। সারা দিন ভ্যানে করে বাজারে যায়।"],img:"garden",cap:["Pineapple garden, Madhupur, 1 July 2014","আনারস বাগান, মধুপুর, ১ জুলাই ২০১৪"]},
 {l:["Boats around the hijal tree","হিজলগাছ ঘিরে নৌকা"],t:["Basulia is all water now. Boats go out to the hijal tree. People say it once bled when someone tried to cut it.","বাসুলিয়া এখন পানিতে ভরা। নৌকা যায় হিজলগাছ পর্যন্ত। লোকে বলে, কাটতে গেলে গাছটি থেকে নাকি রক্ত ঝরেছিল।"],img:"hijal",cap:["The same hijal tree in the dry season, December 2013","সেই হিজলগাছ, শুকনো মৌসুমে, ডিসেম্বর ২০১৩"]},
 {l:["Boat race on the Elengjani","এলেংজানিতে নৌকাবাইচ"],t:["In September 2025 nearly thirty thousand people stood on the banks at Chilimpur to watch the long boats.","২০২৫ সালের সেপ্টেম্বরে ছিলিমপুরে নদীর দুই পাড়ে প্রায় ত্রিশ হাজার মানুষ দাঁড়িয়ে বাইচ দেখেন।"],img:"lake",cap:["DC Lake, Tangail town, 7 September 2018","ডিসি লেক, টাঙ্গাইল শহর, ৭ সেপ্টেম্বর ২০১৮"]},
 {l:["Puja across the Louhajang","লৌহজং পেরিয়ে পূজা"],t:["At Durga Puja in Mirzapur, decorated boats carry visitors over the Louhajang to Ranada Prasad Saha's house, where girls of Bharateswari Homes dance the arati.","দুর্গাপূজায় মির্জাপুরে সাজানো নৌকায় লৌহজং পেরিয়ে মানুষ যায় রণদা প্রসাদ সাহার বাড়ি। সেখানে আরতি করে ভারতেশ্বরী হোমসের মেয়েরা।"],img:"louhajang",cap:["Louhajang river, 27 October 2007","লৌহজং নদী, ২৭ অক্টোবর ২০০৭"]},
 {l:["Bhashani Mela","ভাসানী মেলা"],t:["Around 17 November, the day Maulana Bhashani died, his followers gather at Santosh for a seven-day fair.","১৭ নভেম্বর মওলানা ভাসানীর মৃত্যুদিন। সে সময় সন্তোষে সাত দিনের মেলা বসে, দূরদূরান্ত থেকে ভক্তরা আসেন।"],img:"rail",cap:["Sandbanks showing in the Jamuna by the rail bridge, 5 November 2024","পানি নেমে যমুনায় চর জেগেছে, পাশে রেলসেতু, ৫ নভেম্বর ২০২৪"]},
 {l:["The day Tangail was freed","টাঙ্গাইল মুক্তির দিন"],t:["Tangail was freed on 11 December 1971. By the time the day comes round, mustard has begun to flower.","১৯৭১ সালের ১১ ডিসেম্বর টাঙ্গাইল মুক্ত হয়। দিনটি যখন ফিরে আসে, মাঠে তখন সরিষা ফুটতে শুরু করেছে।"],img:"mustard",cap:["Mustard at Basulia, 19 December 2013","বাসুলিয়ার সরিষাখেত, ১৯ ডিসেম্বর ২০১৩"]}];

const HISTORY=[
 [["1609","১৬০৯"],["Sayeed Khan Panni builds a brick mosque at Atia, by the Louhajang.","লৌহজংয়ের পাড়ে আতিয়ায় ইটের মসজিদ তোলেন সাঈদ খান পন্নী।"]],
 [["1870","১৮৭০"],["The subdivision office moves from Atia to Tangail, and the town begins to grow.","মহকুমার দপ্তর আতিয়া থেকে টাঙ্গাইলে আসে, শহর বাড়তে থাকে।"]],
 [["1931","১৯৩১"],["The jacquard comes to the looms, and with it the punched card and finer borders.","তাঁতে জ্যাকার্ড আসে। সঙ্গে আসে ফুটো করা কার্ড আর সূক্ষ্ম পাড়।"]],
 [["1947","১৯৪৭"],["Bengal is divided. Many Basak families leave for Nadia and Bardhaman and take the craft with them.","দেশভাগ। বহু বসাক পরিবার নদীয়া আর বর্ধমানে চলে যায়, সঙ্গে নিয়ে যায় হাতের কাজ।"]],
 [["1969","১৯৬৯"],["On 1 December Tangail becomes a district.","১ ডিসেম্বর টাঙ্গাইল জেলা হয়।"]],
 [["1971","১৯৭১"],["On 3 April the Pakistan army enters after a fight at Gorai and Satiachara. On 7 May it kills at least 33 villagers in Mirzapur. The Kaderia Bahini fights on from the villages and the forest, and on 11 August takes an arms ship on the river at Bhuapur. On 11 December the town is free.","৩ এপ্রিল গোড়াই–সাটিয়াচড়ায় প্রতিরোধ ভেঙে পাকিস্তানি বাহিনী ঢোকে। ৭ মে মির্জাপুরে হত্যা করে অন্তত ৩৩ জন গ্রামবাসীকে। গ্রাম আর বন থেকে লড়ে যায় কাদেরিয়া বাহিনী, ১১ আগস্ট ভূঞাপুরে নদীতে দখল করে অস্ত্রের জাহাজ। ১১ ডিসেম্বর শহর মুক্ত হয়।"]],
 [["1998","১৯৯৮"],["The Jamuna is bridged and the road to the north opens.","যমুনায় সেতু হয়, খুলে যায় উত্তরের পথ।"]],
 [["2025","২০২৫"],["On 9 December UNESCO adds the weaving of the Tangail sari to its list of humanity's living heritage.","৯ ডিসেম্বর ইউনেসকো টাঙ্গাইল শাড়ির বুননশিল্পকে মানবজাতির অপরিমেয় ঐতিহ্যের তালিকায় তোলে।"]]];

const LISTS={
 care:[
  [["Weavers at work","তাঁতির কাজের সময়"],["Ask before you photograph or touch a warp. One broken thread costs time.","ছবি তোলার বা টানায় হাত দেওয়ার আগে জিজ্ঞেস করুন। একটা সুতা ছিঁড়লে অনেকটা সময় যায়।"]],
  [["Buying a sari","শাড়ি কেনা"],["Ask whether it is hand-woven or machine-woven. A hand-woven sari takes days, and its price says so.","হাতে বোনা না মেশিনে, জিজ্ঞেস করে নিন। হাতে বোনা শাড়িতে কয়েক দিন লাগে, দামও সে রকম।"]],
  [["In the forest","বনে গেলে"],["Go in the daytime with someone local, light no fire, and remember that people live here.","দিনের আলোয় স্থানীয় কাউকে নিয়ে যান, আগুন জ্বালাবেন না। মনে রাখবেন, এখানে মানুষের বসত আছে।"]],
  [["On the water","পানিতে নামলে"],["Wear a life jacket on the beel and the Jamuna. Do not go out if the sky darkens.","বিলে বা যমুনায় লাইফ জ্যাকেট পরুন। আকাশ কালো হলে নৌকায় উঠবেন না।"]],
  [["Before Eid","ঈদের আগে"],["The highway can stop for many kilometres. Take the train, or another day.","মহাসড়কে বহু কিলোমিটার যানজট হয়। ট্রেনে আসুন, নয়তো অন্য দিন।"]]]};

const SOURCES=[
 ["UNESCO: Traditional saree weaving art of Tangail","https://ich.unesco.org/en/RL/traditional-saree-weaving-art-of-tangail-02322"],
 ["প্রথম আলো: টাঙ্গাইল শাড়ি ও বসাকেরা","https://www.prothomalo.com/lifestyle/fashion/sgreal2nep"],
 ["ইত্তেফাক: টাঙ্গাইল শাড়ির রাজধানী","https://www.ittefaq.com.bd/670333/"],
 ["দেশ রূপান্তর: টাঙ্গাইল শাড়ি","https://www.deshrupantor.com/487110"],
 ["Wikipedia: Handloom industry in Tangail","https://en.wikipedia.org/wiki/Handloom_industry_in_Tangail"],
 ["The Business Standard: Porabari chamcham","https://www.tbsnews.net/node/513554"],
 ["BSS: sweets of Tangail","https://www.bssnews.net/district/320663"],
 ["ইত্তেফাক: মধুপুরের আনারসের জিআই","https://www.ittefaq.com.bd/701521/"],
 ["ডেইলি স্টার: মধুপুরের আনারস","https://bangla.thedailystar.net/news/bangladesh/news-617326"],
 ["ইত্তেফাক: বাজারে মধুপুরের আনারস","https://www.ittefaq.com.bd/691180/"],
 ["দেশ রূপান্তর: মধুপুর শালবন","https://www.deshrupantor.com/554306"],
 ["Wikipedia: Madhupur National Park","https://en.wikipedia.org/wiki/Madhupur_National_Park"],
 ["বাংলা ট্রিবিউন: জামাই মেলা","https://www.banglatribune.com/country/dhaka/941810/"],
 ["জাগো নিউজ: জামাই মেলা","https://www.jagonews24.com/country/news/1017303"],
 ["ইত্তেফাক: নাগরপুরে সরিষার মধু","https://www.ittefaq.com.bd/212220/"],
 ["দেশ রূপান্তর: ডুবের মেলা","https://www.deshrupantor.com/491893"],
 ["দেশ রূপান্তর: সখীপুরের কাঁঠাল","https://www.deshrupantor.com/603347"],
 ["বাংলা ট্রিবিউন: বাসুলিয়া","https://www.banglatribune.com/journey/983282/"],
 ["The Financial Express: boat race, 2025","https://today.thefinancialexpress.com.bd/country/traditional-boat-race-held-in-tangail-1757431778"],
 ["প্রথম আলো: মির্জাপুরের দুর্গাপূজা","https://www.prothomalo.com/bangladesh/district/a0q2xijqhz"],
 ["ডেইলি স্টার: সন্তোষে ভাসানী মেলা","https://bangla.thedailystar.net/news/bangladesh/news-714701"],
 ["Dhaka Tribune: Tangail Liberation Day","https://www.dhakatribune.com/bangladesh/nation/427229/tangail-liberation-day-friday"],
 ["ডেইলি স্টার: মির্জাপুর গণহত্যা","https://bangla.thedailystar.net/news/bangladesh/news-3922661"],
 ["Banglapedia: Tangail District","https://en.banglapedia.org/index.php/Tangail_District"],
 ["Banglapedia: P. C. Sorcar","https://en.banglapedia.org/index.php/Sorcar,_PC"],
 ["Wikipedia: Ranadaprasad Saha","https://en.wikipedia.org/wiki/Ranadaprasad_Saha"],
 ["Wikipedia: Syed Nawab Ali Chowdhury","https://en.wikipedia.org/wiki/Syed_Nawab_Ali_Chowdhury"],
 ["Wikipedia: Wajed Ali Khan Panni","https://en.wikipedia.org/wiki/Wajed_Ali_Khan_Panni"],
 ["Wikipedia: Atia Mosque","https://en.wikipedia.org/wiki/Atia_Mosque"],
 ["Numista: ten-taka note with Atia Mosque","https://en.numista.com/209553"],
 ["Wikipedia: 201 Dome Mosque","https://en.wikipedia.org/wiki/201_Dome_Mosque"],
 ["Wikipedia: Mohera Zamindar Bari","https://en.wikipedia.org/wiki/Mohera_Zamindar_Bari"],
 ["দেশ রূপান্তর: ধনবাড়ী মসজিদ","https://www.deshrupantor.com/328798"],
 ["Wikipedia: Jamuna Railway Bridge","https://en.wikipedia.org/wiki/Jamuna_Railway_Bridge"],
 ["Wikipedia: Tangail District","https://en.wikipedia.org/wiki/Tangail_District"]];
const CREDITS=[
 ["BD Tangail 3", "P.K.Niyogi", "Public domain", "https://commons.wikimedia.org/wiki/File:BD_Tangail_3.JPG"],
 ["BD Tangail 4", "P.K.Niyogi", "Public domain", "https://commons.wikimedia.org/wiki/File:BD_Tangail_4.JPG"],
 ["Border of Tangail sari,from the 1970s", "Subornolota", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Border_of_Tangail_sari,from_the_1970s.jpg"],
 ["BD Porabarir Chamcham", "P.K.Niyogi", "Public domain", "https://commons.wikimedia.org/wiki/File:BD_Porabarir_Chamcham.JPG"],
 ["Pineapple of Modhupur 568", "Frameofashik", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Pineapple_of_Modhupur_568.jpg"],
 ["A village pathway, Tangail", "P.K.Niyogi", "Public domain", "https://commons.wikimedia.org/wiki/File:A_village_pathway,_Tangail.JPG"],
 ["Atia Mosque, Tangail, Bangladesh", "John Pavelka", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Atia_Mosque,_Tangail,_Bangladesh.jpg"],
 ["Bashulia2", "Robinmkhan 1911", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Bashulia2.jpg"],
 ["Mohera Jamidar Bari", "Ilham hossain", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Mohera_Jamidar_Bari.jpg"],
 ["201 Dome Mosque in Bangladesh", "মোঃ ইউসুফ হোসেন", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:201_Dome_Mosque_in_Bangladesh.jpg"],
 ["আনারসের প্রাণ কেন্দ্র মধুপুর গড়", "মাহরুস হোসাইনী ইশরাক", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%86%E0%A6%A8%E0%A6%BE%E0%A6%B0%E0%A6%B8%E0%A7%87%E0%A6%B0_%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%A3_%E0%A6%95%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A7%8D%E0%A6%B0_%E0%A6%AE%E0%A6%A7%E0%A7%81%E0%A6%AA%E0%A7%81%E0%A6%B0_%E0%A6%97%E0%A6%A1%E0%A6%BC.jpg"],
 ["Side view of nawab bari mosque, dhanbari", "Ferdous", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Side_view_of_nawab_bari_mosque,_dhanbari.jpg"],
 ["Hemnagar Zamindar Bari", "Nahid Sultan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Hemnagar_Zamindar_Bari.jpg"],
 ["Pakutia Zamindar Bari Tangail", "ArifHossain.ED", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Pakutia_Zamindar_Bari_Tangail.jpg"],
 ["Jamuna Shetu", "Armanaziz at English Wikipedia", "Public domain", "https://commons.wikimedia.org/wiki/File:Jamuna_Shetu.jpg"],
 ["Nagorpara Village Tangail", "Aashaa", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Nagorpara_Village_Tangail.jpg"],
 ["A The Wayfarer", "Omar Faruk 1158", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:A_The_Wayfarer.jpg"],
 ["Lathi khela, Ancient Festival - Shamim Tirmizi", "Shamim Tirmizi", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Lathi_khela,_Ancient_Festival_-_Shamim_Tirmizi.jpg"],
 ["Pineapple monument, Madhupur, Tangail", "Nahid Sultan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Pineapple_monument,_Madhupur,_Tangail.jpg"],
 ["সবুজ ধান খেত - panoramio", "Pavel Hasan (পাভেল)", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%B8%E0%A6%AC%E0%A7%81%E0%A6%9C_%E0%A6%A7%E0%A6%BE%E0%A6%A8_%E0%A6%96%E0%A7%87%E0%A6%A4_-_panoramio.jpg"],
 ["আনারস বাগান, মধুপুর (3)", "Nahid Sultan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%E0%A6%86%E0%A6%A8%E0%A6%BE%E0%A6%B0%E0%A6%B8_%E0%A6%AC%E0%A6%BE%E0%A6%97%E0%A6%BE%E0%A6%A8,_%E0%A6%AE%E0%A6%A7%E0%A7%81%E0%A6%AA%E0%A7%81%E0%A6%B0_(3).jpg"],
 ["Hijaltree", "Robinmkhan 1911", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Hijaltree.jpg"],
 ["Tangail DC Lake 05", "NahidHossain", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tangail_DC_Lake_05.jpg"],
 ["BD Tangail 2", "P.K.Niyogi", "Public domain", "https://commons.wikimedia.org/wiki/File:BD_Tangail_2.JPG"],
 ["Jamuna Railway Bridge (6)", "মোঃ সাকিবুল হাসান", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Jamuna_Railway_Bridge_(6).jpg"],
 ["Bashulia", "Robinmkhan 1911", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Bashulia.jpg"]];

const CONTENT={title:["Tangail, one length of sari","টাঙ্গাইল, এক শাড়ির সমান লম্বা"],
 people:PEOPLE,places:PLACES,months:MONTHS,history:HISTORY,lists:LISTS,sources:SOURCES,credits:CREDITS};
