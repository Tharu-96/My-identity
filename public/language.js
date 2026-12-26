// Keep the original English alongside the Nepali interface. Names, URLs and form values never change.
const langUI=(()=>{
 const root=document.documentElement,button=document.querySelector('.language');
 const words=new Map(Object.entries({
"Drag a model to turn it. Tap to try it.": "मोडेल घुमाउन तान्नुहोस्। चलाउन छुनुहोस्।", "Open the doors": "ढोका खोल्नुहोस्", "Close the doors": "ढोका बन्द गर्नुहोस्", "View the CV": "बायोडाटा हेर्नुहोस्", "File the CV": "बायोडाटा राख्नुहोस्", "Borrow a book": "किताब लिनुहोस्", "Return the book": "किताब फर्काउनुहोस्", "Finish a task": "काम सक्नुहोस्", "Undo check": "चिन्ह हटाउनुहोस्", "Match three": "तीनवटा मिलाउनुहोस्", "Reset gems": "फेरि मिलाउनुहोस्", "Fly through": "उडाउनुहोस्", "Switch to night": "रात बनाउनुहोस्", "Switch to day": "दिन बनाउनुहोस्", "Rotate left or right with the arrow keys": "घुमाउन बायाँ वा दायाँ तीर थिच्नुहोस्",
"Choose an interest": "रुचि छान्नुहोस्", "Previous interest": "अघिल्लो रुचि", "Next interest": "अर्को रुचि", "Drag to rotate": "घुमाउन तान्नुहोस्", "Say namaste": "नमस्ते भन्नुहोस्", "Fly around the world": "संसार घुम्नुहोस्", "Clink cups": "कप जुधाउनुहोस्", "Raise the flag": "झण्डा उठाउनुहोस्", "Take a photo": "फोटो खिच्नुहोस्", "Kick the ball": "बल हान्नुहोस्", "Press play": "खेल्नुहोस्", "Light the campfire": "आगो बाल्नुहोस्", "Make a move": "चाल चाल्नुहोस्", "Roll camera": "क्यामेरा चलाउनुहोस्",
"I know I’ve got a good seat when I can rest my elbow on the window ledge without it slipping off at every turn.": "हरेक मोडमा कुहिनो नचिप्लिई झ्यालको डिलमा अड्याउन पाएँ भने लाग्छ, आज त राम्रै सिट परेछ।", "For the first few minutes, I usually have my phone in my hand. Then a shop goes by with a new sign, or I see someone running for the bus, and I forget what I was looking at.": "सुरुका केही मिनेट त हातमा फोनै हुन्छ। अनि कुनै पसलमा नयाँ बोर्ड देखिन्छ, कोही बस समात्न दौडिरहेको देखिन्छ। फोनमा के हेर्दै थिएँ भन्ने नै बिर्सिन्छु।", "My favourite part is when we stop in traffic beside another bus. For a second, someone at the opposite window and I are sitting almost face to face. We both look away, as if one of us has accidentally walked into the other’s room.": "मलाई सबैभन्दा रमाइलो त जाममा अर्को बस ठ्याक्कै छेउमा आएर रोकिँदा लाग्छ। एकछिनका लागि उताको झ्यालमा बसेको मान्छे र म आमनेसामने हुन्छौँ। झुक्किएर एकअर्काको कोठामा छिरेझैँ दुवै जना अर्कैतिर हेर्छौँ।", "Then one bus moves. I get my view of the city back.": "त्यसपछि एउटा बस गुड्छ। मेरो झ्यालबाट फेरि सहर देखिन्छ।", "It’s funny how the quietest part of my day can be a seat on a bus full of people.": "अचम्म लाग्छ, मान्छेले खचाखच भरिएको बसको एउटा सिटमा बस्दा नै दिनभरिमा सबैभन्दा शान्त महसुस हुन्छ।", "The quiet seat by the bus window": "बसको झ्यालछेउको शान्त सिट", "Read blog · The quiet seat by the bus window": "ब्लग पढ्नुहोस् · बसको झ्यालछेउको शान्त सिट", "Read blog · What football taught me about teamwork": "ब्लग पढ्नुहोस् · फुटबलले सिकाएको सहकार्य", "Bus rides": "बस यात्रा", "Tap to ride along": "यात्रा गर्न छुनुहोस्", "Script & editing": "स्क्रिप्ट र सम्पादन", "I scripted and edited all seven videos. The first four are for": "यी सातवटै भिडियोको स्क्रिप्ट मैले लेखेको हुँ र सम्पादन पनि मैले नै गरेको हुँ। सुरुका चार भिडियोको च्यानल", "Open video": "भिडियो खोल्नुहोस्",
"Visit the stupa": "स्तूप हेरौँ", "Wake the rooftops": "झ्यालमा बत्ती बालौँ", "Watch the moon": "जून हेरौँ", "See the peaks": "हिमाल हेरौँ", "Follow the road": "सडक पछ्याऔँ", "Content strategist, scriptwriter": "कन्टेन्ट रणनीतिकार, स्क्रिप्ट लेखक", "& video editor": "र भिडियो सम्पादक", "Close view": "दृश्य बन्द गर्नुहोस्", "Next view →": "अर्को दृश्य →", "Tap to walk together": "सँगै हिँड्न छुनुहोस्", "Tap to make ripples": "पानीमा छाल बनाउन छुनुहोस्", "The hilltop stupa": "डाँडाको स्तूप", "Light the lamps": "दियो बाल्नुहोस्", "Kathmandu rooftops": "काठमाडौँका छाना", "Light the windows": "झ्यालमा बत्ती बाल्नुहोस्", "Moon over the valley": "उपत्यकामाथि जून", "Make a wish": "एउटा इच्छा माग्नुहोस्", "First light on the peaks": "हिमालमा पहिलो किरण", "Watch sunrise": "सूर्योदय हेर्नुहोस्", "The road home": "घर फर्किने बाटो", "Follow the headlights": "गाडीका बत्ती पछ्याउनुहोस्",
"Evening walks":"साँझको हिँडाइ",
"Why the walk home feels shorter with a friend":"साथीसँग घर फर्किँदा बाटो किन छोटो लाग्छ?",
"Read blog · Why the walk home feels shorter with a friend":"ब्लग पढ्नुहोस् · साथीसँग घर फर्किँदा बाटो किन छोटो लाग्छ?",
"Alone, I know exactly where the uphill part starts. With a friend, I sometimes miss the whole hill.":"एक्लै हिँड्दा उकालो कहाँबाट सुरु हुन्छ भनेर ठ्याक्कै थाहा हुन्छ। साथीसँग हुँदा कहिलेकाहीँ उकालो कटेको पत्तै हुँदैन।",
"The funny thing is, we’re usually walking slower. One of us stops to tie a shoelace. The other crosses the road to buy something to eat. Then somebody remembers a story that needs both hands to tell, so we stop again.":"रमाइलो कुरा त हामी झन् बिस्तारै हिँडिरहेका हुन्छौँ। एउटा जुत्ताको तुना बाँध्न रोकिन्छ। अर्को केही खान किन्न बाटो काट्छ। फेरि कसैलाई दुवै हात हल्लाएर सुनाउनुपर्ने कुरा याद आउँछ। अनि फेरि रोकिन्छौँ।",
"And then we reach the corner where we go our separate ways.":"हेर्दाहेर्दै छुट्टिने मोड आइपुग्छ।",
"That’s where the longest part of the walk begins. We stand there for ten minutes, saying “ल, अब जाऊँ” at least three times. Somehow the best part of the conversation always turns up just as we’re about to leave.":"अनि सुरु हुन्छ यात्राको सबैभन्दा लामो भाग। त्यहीँ दस मिनेट उभिन्छौँ। कम्तीमा तीनपटक “ल, अब जाऊँ” भन्छौँ। खै किन हो, छुट्टिनै लाग्दा सधैँ सबैभन्दा रमाइलो कुरा निस्किन्छ।",
"I think I’ve figured out why the road feels shorter. When I’m alone, I’m waiting to get home. When I’m with a friend, I’m hoping we have one more turn before we do.":"सायद बाटो छोटो लाग्नुको कारण यही हो। एक्लै हुँदा घर कहिले पुगिएला जस्तो लाग्छ। साथीसँग हुँदा चाहिँ अझै एउटा घुम्ती बाँकी भए हुन्थ्यो जस्तो लाग्छ।",
"Kathmandu":"काठमाडौँ",
"The five minutes after it rains in Kathmandu":"काठमाडौँमा पानी रोकिएपछिका पाँच मिनेट",
"Read blog · The five minutes after it rains in Kathmandu":"ब्लग पढ्नुहोस् · काठमाडौँमा पानी रोकिएपछिका पाँच मिनेट",
"For a few seconds, I can’t tell if the rain has stopped or if I’ve just got used to the sound.":"एकछिन त पानी पर्न छोडेको हो कि कानलाई त्यो आवाजको बानी परेको हो, छुट्याउनै सक्दिनँ।",
"Then someone steps out from under a shop awning and holds a hand out, palm up. I love that little hand test. Everyone waiting behind them trusts it enough to start moving.":"त्यत्तिकैमा पसलको ओतबाट कसैले हत्केला आकाशतिर फर्काएर हात बाहिर निकाल्छ। मलाई त्यो सानो जाँच खुब मन पर्छ। पछाडि ओत लागेका सबै त्यही एउटा हत्केलाको भरमा हिँड्न थाल्छन्।",
"The road gets busy again, one sound at a time. A scooter starts. A shutter rattles. Tyres cut through a puddle. Somewhere above me, a blue tarp empties a whole bucket of water onto the exact spot I was about to step on.":"एकएक गर्दै सडकमा आवाज फर्किन्छन्। स्कुटर स्टार्ट हुन्छ। सटर खड्किन्छ। चक्काले खाल्डोको पानी छ्याप्छ। माथि निलो त्रिपालमा जमेको एक बाल्टिन जति पानी म टेक्नै लागेको ठाउँमा खस्छ।",
"And for a minute, in the water along the edge of the road, there’s another Kathmandu. The buildings are upside down. A red sign stretches halfway across the lane. One bus comes along and wipes the whole thing away.":"अनि एकछिन सडक छेउमा जमेको पानीमा अर्को काठमाडौँ देखिन्छ। घरहरू उल्टा छन्। एउटा रातो साइनबोर्ड आधा बाटोसम्म तन्किएको छ। एउटा बस आउँछ र एकैछिनमा त्यो सहर मेटाइदिन्छ।",
"That’s the bit I’d miss if I left five minutes later.":"पाँच मिनेट ढिलो निस्केको भए मैले त्यही दृश्य छुटाउने रहेछु।",

 'I study the problems people face in everyday life':'दैनिक जीवनमा मानिसले भोग्ने समस्या बुझ्छु',
 'and build solutions that fit their needs.':'र उनीहरूको आवश्यकताअनुसार समाधान बनाउँछु।',
 'Content strategy, scriptwriting & video editing':'कन्टेन्ट रणनीति, स्क्रिप्ट लेखन र भिडियो सम्पादन',
 'I wrote the scripts and edited these four videos for':'यी चार भिडियोमा मैले स्क्रिप्ट लेखेँ र सम्पादन गरेँ। च्यानल',
 'Script and edit by Bipin Tharu':'स्क्रिप्ट र सम्पादन बिपिन थारू',
 'Bipin Tharu — From Kathmandu':'बिपिन थारू — काठमाडौँबाट',
 'Skip to my story':'मेरो कथामा जानुहोस्','My story':'मेरो कथा','Passions':'रुचि','Hobbies':'फुर्सद','Films':'भिडियो','Projects':'परियोजना','Blog':'ब्लग','Let’s talk':'कुरा गरौँ',
 'Namaste, I’m':'नमस्ते, म','Bipin Tharu':'बिपिन थारू','Computer engineering student':'कम्प्युटर इन्जिनियरिङ विद्यार्थी', 'Content strategist & scriptwriter':'कन्टेन्ट रणनीतिकार र स्क्रिप्ट लेखक','Explore my world':'मेरो संसार हेर्नुहोस्',
 'Between code':'कोड र', 'and a camera':'क्यामेराबीच',
 'I study computer engineering at Thapathali Campus in Kathmandu. I like starting with an everyday question. If I’m catching a bus, where do I get on and how much will I pay? Those are the questions I wanted Sajilo Yatra to answer.':'म काठमाडौँको थापाथली क्याम्पसमा कम्प्युटर इन्जिनियरिङ पढ्छु। मलाई दैनिक जीवनका साना प्रश्नबाट सुरु गर्न मन पर्छ। जस्तै, बस चढ्न कहाँ जाने अनि भाडा कति लाग्छ? सजिलो यात्रामार्फत मैले यिनै प्रश्नको जवाफ दिन खोजेको हुँ।',
 'As a content strategist and video scriptwriter, I start with the audience. What do they want to know? I use that question to choose a topic, write the script and decide what stays in the final edit.':'कन्टेन्ट रणनीतिकार र भिडियो स्क्रिप्ट लेखकका रूपमा म पहिले दर्शकबारे सोच्छु। उनीहरू के जान्न चाहन्छन्? त्यसैका आधारमा विषय छान्छु, स्क्रिप्ट लेख्छु र भिडियो सम्पादन गर्दा कुन अंश राख्ने भनेर निर्णय गर्छु।',
 'IOE, Thapathali Campus':'इन्जिनियरिङ अध्ययन संस्थान, थापाथली क्याम्पस',
 'I started my computer engineering degree at Tribhuvan University in 2024. I expect to graduate in 2027.':'मैले सन् २०२४ मा त्रिभुवन विश्वविद्यालयमा कम्प्युटर इन्जिनियरिङ पढ्न थालेँ। सन् २०२७ मा स्नातक सक्ने लक्ष्य छ।',
 'Jan 2025':'जनवरी २०२५','Nov 2025':'नोभेम्बर २०२५','2024 – 2027':'२०२४ – २०२७',
 'Social media at DigititUp':'DigititUp मा सामाजिक सञ्जाल व्यवस्थापन',
 'I joined DigititUp Agency as a social media manager. My work starts with a question. What would someone want to know about this business before they visit?':'मैले DigititUp Agency मा सामाजिक सञ्जाल व्यवस्थापकका रूपमा काम सुरु गरेँ। मेरो पहिलो प्रश्न हुन्छ, यहाँ आउनुअघि ग्राहक के जान्न चाहन्छन्?',
 'Content strategy and development':'कन्टेन्ट रणनीति र विकास',
 'At DigititUp, I work with small businesses to understand the problems their customers face and plan content that answers their questions.':'DigititUp मा म साना व्यवसायसँग मिलेर उनीहरूका ग्राहकले भोग्ने समस्या बुझ्छु र तिनका प्रश्नको जवाफ दिने सामग्रीको योजना बनाउँछु।',
 'Download CV':'सीभी डाउनलोड (अङ्ग्रेजी)','Through My Lens':'मेरो लेन्सबाट',
 'What drives me':'मलाई के कुराले तान्छ','Off the clock':'फुर्सदमा म','Drag to rotate or choose an icon':'घुमाउन तान्नुहोस् वा कुनै चिन्ह छान्नुहोस्',
 'Artificial intelligence':'कृत्रिम बुद्धिमत्ता','I’m interested in how computers learn from examples. When a model gets an answer wrong, I like tracing it back to the examples it saw.':'कम्प्युटरले उदाहरणबाट कसरी सिक्छ भन्ने जान्न मन लाग्छ। गलत उत्तर आउँदा त्यसले सिकेका उदाहरणमा फर्केर कारण खोज्छु।',
 'Exploring the world':'नयाँ ठाउँको खोजी','A walk through a new neighbourhood gives me a hundred questions. What do people eat here? Where do they meet? What would I miss if I only followed the map?':'नयाँ टोल घुम्दा मनमा थुप्रै प्रश्न आउँछन्। यहाँ मानिसहरू के खान्छन्? कहाँ भेट्छन्? नक्सा मात्रै पछ्याए के छुट्ला?',
 'Meeting people':'मानिसहरूसँग भेटघाट','I like conversations with people who see a problem differently. Sometimes one question over chiya changes the way I approach it.':'एउटै समस्यालाई फरक तरिकाले हेर्नेहरूसँग कुरा गर्न मन पर्छ। कहिलेकाहीँ चिया खाँदै सोधिएको एउटा प्रश्नले नै मेरो सोच बदलिदिन्छ।',
 'Self-mastery':'आफूलाई सुधार्ने अभ्यास','I like to pick one habit, notice what gets in the way and try a small change. Writing it down helps me see what actually works.':'म एउटा बानी रोज्छु र के कुराले रोकिरहेको छ भनेर हेर्छु। सानो परिवर्तन गरेर लेखिराख्दा के काम लाग्यो भन्ने थाहा हुन्छ।',
 'Content creation':'सामग्री निर्माण','My favourite part of making a video is finding the one image that makes a complicated idea easy to understand.':'भिडियो बनाउँदा मलाई सबैभन्दा रमाइलो लाग्ने काम जटिल कुरा सजिलै बुझाउने एउटा दृश्य खोज्नु हो।',
 'Football and cricket':'फुटबल र क्रिकेट','I play to clear my head. I love the split second when a teammate makes a run and you both know where the ball needs to go.':'दिमाग हल्का बनाउन खेल्छु। साथी दौडन थाल्नेबित्तिकै बल कता दिनुपर्छ भन्ने दुवैले बुझ्ने त्यो क्षण मलाई मन पर्छ।',
 'Online gaming':'अनलाइन खेल','I enjoy playing with a team, making a quick plan and adapting when our opponents surprise us.':'टोलीसँग खेल्न, छिटो योजना बनाउन र प्रतिस्पर्धीको चालअनुसार खेल बदल्न रमाइलो लाग्छ।',
 'Adventures':'घुमफिर','I like exploring trails and towns around Nepal. A camera gives me a good excuse to stop and pay attention to the little things.':'मलाई नेपालका गोरेटा र सहर घुम्न मन पर्छ। क्यामेरा बोक्दा रोकिएर साना कुरा नियाल्ने बहाना मिल्छ।',
 'Strategy':'रणनीति','I like thinking a few moves ahead. What might the other person try? What would make me change my plan?':'केही चाल अगाडिसम्म सोच्न मन पर्छ। अर्को खेलाडीले के गर्ला? मैले कहिले योजना फेर्नुपर्ला?',
 'Making reels':'रिल बनाउने','I enjoy taking a rough idea, trying a few different openings and trimming it down to a short story I’d want to watch.':'एउटा विचारलाई अलगअलग तरिकाले सुरु गरेर हेर्छु। त्यसलाई छोट्याउँदै आफैँलाई हेर्न मन लाग्ने कथा बनाउन मजा लाग्छ।',
 'Things I’ve built':'मैले बनाएका कामहरू','Case study':'विस्तारमा','All repositories':'सबै परियोजना','See my latest code and follow new projects.':'मेरो पछिल्लो कोड र नयाँ काम हेर्नुहोस्।','Explore GitHub':'GitHub हेर्नुहोस्','Personal website':'व्यक्तिगत वेबसाइट',
 'Plan a bus ride, find a nearby stop and check the fare.':'बसको बाटो, नजिकको बिसौनी र भाडा पत्ता लगाउनुहोस्।',
 'Find jobs and connect with people who are hiring.':'काम खोज्नुहोस् र रोजगारदातासँग कुरा गर्नुहोस्।',
 'Track library books, loans and returns in one place.':'पुस्तकालयका किताब, सापटी र फिर्ताको हिसाब एकै ठाउँमा राख्नुहोस्।',
 'Write down tasks and save your progress in the browser.':'कामको सूची बनाउनुहोस् र प्रगति ब्राउजरमै राख्नुहोस्।',
 'Swap gems to line up three or more in this C++ puzzle game.':'C++ मा बनेको खेलमा रत्न साटेर तीन वा बढी रत्न मिलाउनुहोस्।',
 'Guide a little duck through moving pipes in a Windows game.':'हाँसको बच्चालाई पाइपबीचको खाली ठाउँबाट उडाउनुहोस्।',
 'A home for my story, hobbies and life in Kathmandu.':'मेरो कथा, सोख र काठमाडौँको जीवन समेटिएको वेबसाइट।',
 'How it works':'कसरी काम गर्छ','View on GitHub':'GitHub मा हेर्नुहोस्','Select a stop':'बिसौनी छान्नुहोस्','Sample journey · Select a stop':'यात्राको नमुना · बिसौनी छान्नुहोस्',
 'Home':'घर','Bus stop':'बिसौनी','Campus':'क्याम्पस','Start with a saved place or choose your location on the map.':'सुरक्षित ठाउँबाट सुरु गर्नुहोस् वा नक्सामा आफ्नो ठाउँ छान्नुहोस्।','Check nearby stops before you set off on foot.':'हिँड्नुअघि नजिकका बिसौनी हेर्नुहोस्।','Compare routes and check the fare before boarding.':'चढ्नुअघि बाटो र भाडा तुलना गर्नुहोस्।',
 'Example workflow · Switch roles':'कामको नमुना · भूमिका बदल्नुहोस्','Applicant':'आवेदक','Employer':'रोजगारदाता','Post a job':'विज्ञापन राख्नुहोस्','Review applications':'आवेदन हेर्नुहोस्','Message a candidate':'उम्मेदवारलाई सन्देश पठाउनुहोस्','Build a profile':'प्रोफाइल बनाउनुहोस्','Apply for a job':'आवेदन दिनुहोस्','Chat with the employer':'रोजगारदातासँग बोल्नुहोस्',
 'Screenshots from the project':'परियोजनाका वास्तविक स्क्रिनसट','Dashboard':'मुख्य पृष्ठ','Book catalogue':'पुस्तक सूची','Try the app · Changes stay in this preview':'चलाएर हेर्नुहोस् · परिवर्तन अस्थायी हुन्','Open the full list':'पूरा एप खोल्नुहोस्','Visit my earlier portfolio':'पहिलेको पोर्टफोलियो हेर्नुहोस्','Visit Rozgar':'Rozgar खोल्नुहोस्','View the Android release':'एन्ड्रोइड संस्करण हेर्नुहोस्',
 'Before':'पहिले','Swap':'साट्नुहोस्','Clear':'हटाउनुहोस्','Too low':'धेरै तल','Lift':'माथि','Next line':'अर्को वाक्य','Text from the earlier site · Change the introduction':'पहिलेको वेबसाइटको परिचय बदल्नुहोस्',
 'Move diagram · One row from the board':'चालको नमुना · एक पङ्क्ति','Two pink gems sit beside each other. A third is one swap away.':'दुई गुलाबी रत्न सँगै छन्। अर्को मिलाउन एक चाल बाँकी छ।','Swap the blue gem with the pink gem immediately to its right. Three pink gems line up.':'निलो र त्यसको दायाँको गुलाबी रत्न साट्दा तीन गुलाबी रत्न मिल्छन्।','The three matching gems disappear. The row is ready to refill.':'मिलेका तीन रत्न हट्छन् र नयाँ रत्नका लागि ठाउँ खुल्छ।','Flight diagram · Try the two positions':'उडानको नमुना · दुई उचाइ हेर्नुहोस्','The duck is level with the opening.':'हाँस ठीक खाली ठाउँको उचाइमा छ।','At this height, the duck would hit the lower pipe.':'यति तल उड्दा हाँस पाइपमा ठोक्किन्छ।',
"Which bus do I take?":"कुन बस चढ्ने?",
"A place on the map is only half the answer. Before I leave, I want to know where to catch the bus and what the ride will cost.":"नक्सामा गन्तव्य देखेर मात्र पुग्दैन। घरबाट निस्कनुअघि कहाँबाट बस चढ्ने र कति भाडा लाग्छ भनेर थाहा पाउन चाहन्छु।",
"Sajilo Yatra looks for stops near your starting point. It draws the route on a map and works out the fare from the distance. You can save places like home and campus for your next trip.":"सजिलो यात्राले नजिकका बिसौनी खोज्छ, नक्सामा बाटो देखाउँछ र दूरीअनुसार भाडा निकाल्छ। घर र क्याम्पसजस्ता ठाउँ पछि पनि प्रयोग गर्न सुरक्षित राख्न सकिन्छ।",
"One job, two different views":"एउटै काम, दुई दृष्टिकोण",
"Someone looking for work wants to know what to apply for. The person hiring needs a way to review applications and ask follow-up questions.":"काम खोज्नेलाई कहाँ आवेदन दिने भनेर बुझ्नुपर्छ। रोजगारदातालाई आवेदन हेर्न र थप कुरा सोध्न सजिलो हुनुपर्छ।",
"Rozgar gives each side a different view of the same job. Applicants use their profiles to apply. Employers review applications, and both can talk in the app.":"रोजगारमा आवेदकले आफ्नै प्रोफाइलबाट आवेदन दिन सक्छन्। रोजगारदाताले ती आवेदन हेर्न सक्छन्। दुवैले एपमै कुरा गर्न सक्छन्।",
"Is a copy still available?":"किताबको अर्को प्रति बाँकी छ?",
"A book can appear in the catalogue even when every copy is on loan. A librarian needs the number available right now.":"सबै प्रति सापटी गइसके पनि किताब सूचीमा देखिन्छ। पुस्तकालयलाई अहिले कति प्रति उपलब्ध छन् भनेर थाहा हुनुपर्छ।",
"Each loan links a student to a book and records the date. Issuing a copy reduces the available count. Returning it adds one back and keeps the borrowing history intact.":"कुन विद्यार्थीले कुन दिन कुन किताब लगे भन्ने अभिलेख राखिन्छ। किताब दिँदा उपलब्ध सङ्ख्या घट्छ र फिर्ता हुँदा बढ्छ। पुरानो विवरण पनि सुरक्षित रहन्छ।",
"A list that survives a refresh":"पृष्ठ फेरि खोल्दा पनि नहराउने सूची",
"I wanted to jot down a task in a few seconds and still see it when I came back, without needing an account.":"खाता नखोली केही सेकेन्डमै काम टिप्न र पछि फर्किँदा त्यही सूची भेट्न चाहन्थेँ।",
"Press Enter to add a task. You can edit it, mark it complete or delete it. The full app saves changes in the current browser, so the list stays on that device.":"काम थप्न इन्टर थिच्नुहोस्। काम सच्याउन, सकिएको चिनो लगाउन वा हटाउन सकिन्छ। पूरा एपले सूची त्यही ब्राउजरमा सुरक्षित राख्छ।",
"When should a move count?":"कुन चाल मान्य हुन्छ?",
"Two gems can sit next to each other without making a match. A player needs to see why one swap works and another goes back.":"दुई रत्न सँगै हुँदैमा मिलेको मानिँदैन। एउटा चाल किन मिल्यो र अर्को किन उल्टियो भन्ने खेलाडीले बुझ्नुपर्छ।",
"The game checks the rows and columns after each swap. It reverses a move that makes no line of three. When a match clears, the gems above it fall and new ones fill the gaps.":"हरेक सटाइपछि खेलले पङ्क्ति र स्तम्भ जाँच्छ। तीन रत्न नमिले चाल उल्टिन्छ। मिलेका रत्न हटेपछि माथिका तल झर्छन् र खाली ठाउँमा नयाँ रत्न आउँछन्।",
"How do you make a duck fly in a terminal?":"टर्मिनलमा हाँस कसरी उडाउने?",
"The Windows console draws text in a grid. The duck and the pipes have to move in those same small steps.":"विन्डोज कन्सोलमा अक्षरहरू पङ्क्ति र स्तम्भमा देखिन्छन्। हाँस र पाइप पनि त्यहीअनुसार सर्नुपर्छ।",
"The game draws each frame with coloured characters. The up arrow lifts the duck while the pipes travel left. A collision check ends the run if the duck hits a pipe or the floor.":"रङ्गीन अक्षरले दृश्य बन्छ। माथिको तीर थिच्दा हाँस उठ्छ र पाइप बायाँ सर्छन्। पाइप वा भुइँमा ठोक्किँदा खेल सकिन्छ।",
"What else belongs in a portfolio?":"पोर्टफोलियोमा अरू के राख्ने?",
"A list of projects leaves out the things I care about away from a keyboard, from football to making videos.":"परियोजनाको सूचीले मात्र फुटबल र भिडियो बनाउने मेरो रुचि देखाउँदैन।",
"My earlier portfolio put my interests, studies and projects alongside each other. The introduction paired my photograph with a rotating line of text. Each line introduced a different side of me.":"मेरो पहिलेको वेबसाइटमा पढाइ, रुचि र परियोजना सँगसँगै थिए। तस्बिरछेउ फेरिइरहने वाक्यले मेरो परिचयका फरक पाटा देखाउँथे।",
"Watch the player who never touches the ball. Sometimes their run is the reason a goal happens.":"बल नछुने खेलाडीलाई नियाल्नुहोस्। कहिलेकाहीँ उसकै दौडले गोल गर्ने ठाउँ बनाउँछ।",
"Picture this. You have the ball on the right wing. A teammate runs towards the near post and takes a defender with them. A second teammate is suddenly free. You make the pass, they score, and everyone runs over to celebrate.":"कल्पना गर्नुहोस्, बल तपाईंको दायाँतिर छ। साथी नजिकको पोलतिर दौडिन्छ र डिफेन्डर पनि उसैलाई पछ्याउँछ। अर्को साथी एकाएक खाली हुन्छ। तपाईं पास दिनुहुन्छ, उसले गोल गर्छ र सबै खुसी मनाउन दौडिन्छन्।",
"Who made that goal possible? I keep thinking about the first runner. They did exactly what the team needed and got neither a goal nor an assist.":"त्यो गोल सम्भव कसले बनायो? म पहिलो साथीलाई सम्झन्छु। उसले टोलीलाई चाहिएकै काम गर्‍यो, तर न गोल उसको नाममा लेखियो न असिस्ट।",
"Give someone a way out":"साथीका लागि बाटो खोलौँ",
"When a teammate is stuck near the touchline with two defenders closing in, shouting “Pass!” from behind a defender won’t help. Move two steps to the side and suddenly they can see you.":"साथीलाई छेउमा दुई जनाले घेरेका बेला विपक्षीको पछाडिबाट ‘पास देऊ’ भनेर फाइदा हुँदैन। दुई पाइला छेउ सर्नुहोस्, उसले तपाईंलाई देख्छ।",
"That’s a useful test when I’m working with other people. If a classmate is stuck, I can ask, “Have you finished yet?” Or I can sit down with them and say, “Show me where it stops working.”":"कक्षामा पनि यही कुरा लागू हुन्छ। साथी अड्किँदा ‘सक्यौ?’ भनेर सोध्न सक्छु। वा सँगै बसेर ‘कहाँ अड्कियौ, देखाऊ न’ भन्न सक्छु।",
"Say it early":"बेलैमा भनौँ",
"On the pitch, “man on” helps most just before the ball arrives. A second later, it’s a description of what went wrong.":"मैदानमा बल आउनुअघि ‘पछाडि मान्छे छ’ भन्दा काम लाग्छ। एक सेकेन्ड ढिलो भयो भने त्यो भइसकेको घटनाको वर्णन मात्रै हुन्छ।",
"I try to remember that when I’m going to miss a deadline. If I tell the team early, we still have choices. We can split the task, change the plan or decide which part can wait.":"काम समयमा नसकिने देख्दा म यही सम्झन्छु। बेलैमा टोलीलाई बताए काम बाँड्न, योजना फेर्न वा के पछि गर्ने भनेर मिलाउन सकिन्छ।",
"Next time you watch a goal, rewind ten seconds. Look away from the ball. Who made the space?":"अर्को पटक गोल हेर्दा दस सेकेन्ड पछाडि फर्कनुहोस्। बलबाट नजर हटाएर हेर्नुहोस्। ठाउँ कसले बनायो?",
 'Loans':'सापटी','Sign in':'लगइन','Play walkthrough':'झलक हेर्नुहोस्','Pause walkthrough':'झलक रोक्नुहोस्','Replay walkthrough':'फेरि हेर्नुहोस्','Resume walkthrough':'जारी राख्नुहोस्','Sign in to the library.':'पुस्तकालयमा लगइन गर्नुहोस्।','See how many books are on loan.':'कति किताब सापटीमा छन् हेर्नुहोस्।','Find a title and check available copies.':'किताब खोजेर बाँकी प्रतिको सङ्ख्या हेर्नुहोस्।','Record a loan or a return.':'सापटी वा फिर्ताको विवरण राख्नुहोस्।','Video editing':'भिडियो सम्पादन','Videos':'भिडियो','Play video':'भिडियो हेर्नुहोस्','Channel':'च्यानल','Edited by':'सम्पादन','Edited by Bipin Tharu':'सम्पादन बिपिन थारू','Watch on YouTube':'YouTube मा हेर्नुहोस्','Close video':'भिडियो बन्द गर्नुहोस्','Play It Could Destroy Everything':'It Could Destroy Everything हेर्नुहोस्',
 'Notes from Kathmandu':'काठमाडौँका टिपोट','Football':'फुटबल','Football   /   2 min read':'फुटबल   /   २ मिनेट','What football taught me about teamwork':'फुटबलले सिकाएको सहकार्य','Read blog':'ब्लग पढ्नुहोस्','By Bipin Tharu':'बिपिन थारू','Back to the blog':'ब्लगमा फर्कनुहोस्','Pick a spot on the net':'जालीमा ठाउँ छान्नुहोस्','Goal!':'गोल!','Hat trick!':'ह्याट्रिक!','Two goals!':'दुई गोल!',
 'Get in touch':'सम्पर्क','over chiya':'चिया खाँदै','Have a problem you want to solve or a story you want to tell? I’d love to hear it.':'समाधान खोज्दै गरेको कुनै समस्या छ वा सुनाउन मन लागेको कथा छ? मलाई सुनाउनुहोस्।',
 'What’s on your mind?':'के विषयमा कुरा गरौँ?','Collaborate':'सँगै काम गरौँ','Say hello':'परिचय गरौँ','Your name':'तपाईंको नाम','Your email':'तपाईंको इमेल','Your idea':'तपाईंको सोच','Your message':'तपाईंको सन्देश','What would you like to make together?':'हामी मिलेर के बनाऔँ?','Tell me a little about yourself.':'आफ्नो बारेमा केही बताउनुहोस्।','Send email':'इमेल पठाउनुहोस्','Kathmandu, Nepal':'काठमाडौँ, नेपाल','Back to top':'माथि जानुहोस्','© 2022 Bipin Tharu':'© २०२२ बिपिन थारू',
 'My desk':'मेरो टेबल','Choose an object to explore.':'हेर्नका लागि एउटा वस्तु छान्नुहोस्।','My blog':'मेरो ब्लग','A little stop in Kathmandu':'काठमाडौँमा एकछिन','Chiya?':'चिया पिउने?','Stop for chiya':'चिया पिउनुस्','Another question':'अर्को प्रश्न',
 'What’s one small thing about your daily commute you’d love to fix?':'दैनिक यात्रामा एउटा सानो कुरा सुधार्न पाए के गर्नुहुन्थ्यो?',
 'You have a camera and one free afternoon in Kathmandu. What would you film?':'काठमाडौँमा एउटा क्यामेरा र एक दिउँसो फुर्सद भए के खिच्नुहुन्थ्यो?',
 'If we had a weekend to build something together, where would we start?':'हामीले शनिबार सँगै केही बनाउन पाए कहाँबाट सुरु गर्थ्यौँ?',
 'Kathmandu':'काठमाडौँ','Kathmandu sky':'काठमाडौँको आकाश','Dawn':'बिहान','Day':'दिन','Dusk':'साँझ','Night':'रात','Sunrise':'सूर्योदय','Sunset':'सूर्यास्त','Live':'अहिले','Following live time':'अहिलेकै समय','Back to live time':'अहिलेको समयमा फर्कनुहोस्','Follow live time':'अहिलेको समय हेर्नुहोस्',
 'Open menu':'मेनु खोल्नुहोस्','Close menu':'मेनु बन्द गर्नुहोस्','Rain':'वर्षा','Rain off':'वर्षा रोकियो','Turn rain on':'पानी पार्नुहोस्','Turn rain off':'वर्षा रोक्नुहोस्','Mute rain sound':'वर्षाको आवाज बन्द गर्नुहोस्','Unmute rain sound':'वर्षाको आवाज खोल्नुहोस्','Pause motion':'दृश्य रोक्नुहोस्','Play motion':'दृश्य चलाउनुहोस्','Close story':'कथा बन्द गर्नुहोस्','Close desk':'टेबल बन्द गर्नुहोस्','Visit the tea stall':'चिया पसलमा जानुहोस्','Leave the tea stall':'चिया पसलबाट निस्कनुहोस्','Close project':'परियोजना बन्द गर्नुहोस्','My journey':'मेरो यात्रा','Main':'मुख्य','Introduction':'परिचय','Preview Kathmandu time':'काठमाडौँको समय हेर्नुहोस्','Rotate through interests':'रुचिहरू घुमाएर हेर्नुहोस्','Choose an interest list':'रुचिको सूची छान्नुहोस्','Aim at the goal. Choose a spot on the net, or use arrow keys and press Enter.':'जालीमा ठाउँ छान्नुहोस् वा तीर थिचेर इन्टर थिच्नुहोस्।',
 'Sending…':'पठाउँदै…','Please add your name and a message.':'आफ्नो नाम र सन्देश लेख्नुहोस्।','Thanks! Your message was accepted for delivery.':'धन्यवाद! इमेल सेवाले तपाईंको सन्देश स्वीकार गर्‍यो।','Email confirmation is pending. For now, you can reach me on LinkedIn.':'इमेल पुष्टि हुन बाँकी छ। अहिले LinkedIn मा सम्पर्क गर्न सक्नुहुन्छ।','Please wait a minute before sending again.':'एक मिनेट पर्खेर फेरि पठाउनुहोस्।','Check your name, email address and message.':'नाम, इमेल र सन्देश जाँच्नुहोस्।','Email is unavailable right now. Please try again later or use LinkedIn.':'अहिले इमेल उपलब्ध छैन। पछि प्रयास गर्नुहोस् वा LinkedIn प्रयोग गर्नुहोस्।','I couldn’t confirm delivery. Please try again later or reach me on LinkedIn.':'सन्देश पुगेको पुष्टि भएन। फेरि प्रयास गर्नुहोस् वा LinkedIn मा सम्पर्क गर्नुहोस्।'
 }));
 let ne=false;
 try{ne=localStorage.getItem('valley-language')==='ne'}catch{}
 const param=new URL(location.href).searchParams.get('lang');
 if(param==='ne'||param==='en')ne=param==='ne';
 const originals=new WeakMap(),attributes=['aria-label','title','placeholder','alt','aria-valuetext'];
 function translate(s){
  if(!ne)return s;
  const key=s.trim(),text=words.get(key);
  if(text)return s.replace(key,text);
  return s.replace(/^Project (\d+) of (\d+)$/,'परियोजना $1 / $2').replace(/^Next · /,'अर्को · ').replace(/^Preview · /,'नमुना · ').replace(/^View case study for /,'विस्तारमा हेर्नुहोस् · ').replace(/^Kathmandu sky · (\w+)( preview)?$/,(_,p)=>'काठमाडौँको आकाश · '+words.get(p)).replace(/ in Kathmandu$/,' काठमाडौँमा');
 }
 function apply(node,attr){
  const value=attr?node.getAttribute(attr):node.nodeValue;
  if(!value||!value.trim())return;
  const memo=originals.get(node)||{};
  const pair=memo[attr];
  const original=pair?.translated===value?pair.original:value;
  const translated=translate(original);
  if(value===translated)return;
  memo[attr]={original,translated};originals.set(node,memo);
  if(attr)node.setAttribute(attr,translated);else node.nodeValue=translated
 }
 function localize(el){
  if(el.nodeType===3){apply(el);return}
  if(el.nodeType!==1||el===button||el.matches('script,style,svg,iframe,template,.liveTasks'))return;
  attributes.forEach(a=>{if(el.hasAttribute(a))apply(el,a)});
  for(const child of el.childNodes)localize(child)
 }
 function repaint(){
  root.lang=ne?'ne':'en';
  button.lang=ne?'en':'ne';button.textContent=ne?'English':'नेपाली';
  localize(document.body);localize(document.querySelector('title'));
 }
 const changes=new MutationObserver(list=>{
  if(!ne)return;
  for(const m of list){
   if(m.type==='attributes')apply(m.target,m.attributeName);
   else m.addedNodes.forEach(localize)
  }
 });
 repaint();
 changes.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:attributes});
 button.onclick=()=>{
  const visible=[...document.querySelectorAll('main>section')].filter(s=>s.getBoundingClientRect().top<=innerHeight*.35).at(-1);
  const before=visible?.getBoundingClientRect().top||0;
  ne=!ne;repaint();
  try{localStorage.setItem('valley-language',root.lang)}catch{}
  const url=new URL(location.href);url.searchParams.set('lang',root.lang);
  history.replaceState(history.state,'',url.href);
  if(header.classList.contains('open')){toggleMenu(false);menu.focus({preventScroll:true})}
  if(visible)scrollBy({top:visible.getBoundingClientRect().top-before,behavior:'instant'});
  queueFrame()
 };
 return {translate};
})();
