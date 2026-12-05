(() => {
  "use strict";
  const sceneCaptions = {
    introduction: [
      ["Lea meets her new neighbor Sam in a sunny apartment courtyard.", "Lea and Sam talk beside the courtyard mailboxes.", "Lea introduces herself to Sam by the garden gate.", "The neighbors meet on a quiet Berlin residential street.", "Lea and Sam chat at a small community garden table."],
      ["Lea greets her new neighbor Sam.", "They talk by the apartment mailboxes.", "They meet beside the garden gate.", "They get to know each other on their street.", "They talk together in the community garden."]
    ],
    intermediate: [
      ["Two neighbors choose fresh apples and tomatoes at a colorful weekly market.", "They pick up a loaf of bread at a neighborhood bakery stall.", "They compare fruit and ask about the price.", "They choose groceries at a cheerful market checkout.", "They look for a cheese stand near the market entrance."],
      ["Lea and Sam shop together at a lively Berlin market.", "They buy bread at the market bakery.", "They compare fresh fruit at a stall.", "They pay for their groceries at the market.", "They search for cheese in the market plaza."]
    ],
    hard: [
      ["Two safari guides watch an elephant drinking at a river in the Maasai Mara.", "They observe lions resting safely under an acacia tree.", "They spot a giraffe near a tree on the savannah.", "They look for zebras near a watering hole.", "They plan their next wildlife drive at camp."],
      ["The safari guides observe wildlife from a safe distance.", "They watch animals in the Maasai Mara.", "They spot a giraffe beside an acacia tree.", "They look toward zebras at the water.", "They plan a wildlife outing together."]
    ],
    veryHard: [
      ["Two astronauts look at the Moon from their space station.", "The crew prepare for launch in the control room.", "They study a small robot in the station laboratory.", "The astronauts check oxygen tanks before a mission.", "They work together while looking at Earth from orbit."],
      ["The astronauts talk about their mission.", "They prepare the rocket for launch.", "They work together in the station laboratory.", "They check their equipment before departure.", "They watch Earth from the spacecraft."]
    ]
  };
  const scenes = (level, prefix) => Array.from({length:5}, (_,i) => ({
    desktop: `assets/sentence-builder/levels/${prefix}/scene-${i+1}-desktop.webp`,
    phone: `assets/sentence-builder/levels/${prefix}/scene-${i+1}-phone.webp`,
    caption: sceneCaptions[level][0][i],
    alt: sceneCaptions[level][1][i]
  }));
  const levels = {
    introduction: {
      title: "Basic introduction",
      shortTitle: "Introduction",
      subtitle: "Say hello, share a few details, and ask simple questions.",
      theme: "Meet your neighbors",
      label: "FOUNDATION · NEIGHBORHOOD",
      prefix: "intro",
      scenes: scenes("introduction", "intro"),
      tasks: [
        {prompt:"Tell Sam: “My name is Lea.”", target:"Ich heiße Lea.", hint:"Start with Ich. The verb heißen becomes heiße with ich.", note:"The subject Ich comes first. The matching verb heiße comes second."},
        {prompt:"Greet your new neighbor: “Good afternoon, Sam!”", target:"Guten Tag, Sam!", hint:"Guten Tag is a polite greeting. Use a comma before the name.", note:"Guten Tag is a common greeting when you meet someone."},
        {prompt:"Ask Sam: “Is this your mailbox?”", target:"Ist das dein Briefkasten?", hint:"A yes/no question starts with the conjugated verb Ist.", note:"The verb Ist comes first in this yes/no question. Dein matches the masculine noun Briefkasten."},
        {prompt:"Say: “I live on the third floor.”", target:"Ich wohne im dritten Stock.", hint:"Im means in dem. After im, Stock uses the dative form dritten.", note:"Im dritten Stock tells where you live. Im is short for in dem."},
        {prompt:"Say: “I live in Berlin.”", target:"Ich wohne in Berlin.", hint:"Use the ich form wohne. In Berlin tells where you live.", note:"Wohne matches ich. In Berlin names the place where you live."},
        {prompt:"Ask: “Where do you live?”", target:"Wo wohnst du?", hint:"Start with Wo, then use the verb wohnst before du.", note:"A question word comes first; the conjugated verb comes next."},
        {prompt:"Say: “I am twenty years old.”", target:"Ich bin zwanzig Jahre alt.", hint:"Use bin with ich. German says the years are old.", note:"Bin is the first-person form of sein. Jahre is a noun and is capitalized."},
        {prompt:"Ask Sam: “How old are you?”", target:"Wie alt bist du?", hint:"Start with Wie alt, then put bist before du.", note:"In this question, the phrase Wie alt comes first, followed by bist and du."},
        {prompt:"Say: “I like drinking tea.”", target:"Ich trinke gern Tee.", hint:"Put gern after trinke to say that you enjoy drinking tea.", note:"Trinke matches ich. Gern tells that you enjoy the activity."},
        {prompt:"Tell Sam: “Nice to meet you.”", target:"Freut mich.", hint:"This is a common short German expression when meeting someone.", note:"Freut mich is a natural, polite expression meaning “Nice to meet you.”"}
      ]
    },
    intermediate: {
      title: "Intermediate A1",
      shortTitle: "Intermediate",
      subtitle: "Shop at a weekly market, ask for prices, and pay politely.",
      theme: "At the weekly market",
      label: "INTERMEDIATE · MARKET DAY",
      prefix: "market",
      scenes: scenes("intermediate", "market"),
      tasks: [
        {prompt:"Say: “I would like to buy apples.”", target:"Ich möchte Äpfel kaufen.", hint:"Use möchte with ich. Kaufen goes last.", note:"Möchte expresses a wish; kaufen is the infinitive at the end."},
        {prompt:"Ask the seller: “Do you have fresh tomatoes?”", target:"Haben Sie frische Tomaten?", hint:"A polite yes/no question starts with the verb Haben.", note:"Haben comes first in a yes/no question. Sie is the polite form of “you.”"},
        {prompt:"Order: “I would like one loaf of bread and two rolls, please.”", target:"Ich möchte ein Brot und zwei Brötchen, bitte.", hint:"Möchte is a polite form. Put bitte at the end.", note:"Möchte is a polite request form; ein Brot and zwei Brötchen are the items."},
        {prompt:"Ask the baker: “Is the bread fresh?”", target:"Ist das Brot frisch?", hint:"Start a yes/no question with Ist. Brot is neuter, so use das.", note:"In a yes/no question, Ist comes first. Frisch describes the bread."},
        {prompt:"Say: “The strawberries are very sweet today.”", target:"Die Erdbeeren sind heute sehr süß.", hint:"Erdbeeren is plural, so use sind.", note:"The plural subject Erdbeeren takes sind. Heute and sehr süß add time and description."},
        {prompt:"Ask: “How much does one kilo of bananas cost?”", target:"Was kostet ein Kilo Bananen?", hint:"Begin with Was kostet, then name the amount you are asking about.", note:"Was is the question word; kostet agrees with the singular subject ein Kilo."},
        {prompt:"At checkout, say: “We are buying bread and vegetables.”", target:"Wir kaufen Brot und Gemüse.", hint:"Use kaufen with wir. Brot and Gemüse are nouns.", note:"Und connects the two items; kaufen matches wir."},
        {prompt:"Ask: “Can I pay by card?”", target:"Kann ich mit Karte bezahlen?", hint:"In a yes/no question, Kann comes first; the infinitive bezahlen goes last.", note:"Kann is the modal verb. The infinitive bezahlen stays at the end."},
        {prompt:"Ask at the market map: “Where can I find the cheese stand?”", target:"Wo finde ich den Käsestand?", hint:"Start with Wo, then the verb finde and the subject ich.", note:"The question word Wo is followed by the verb finde, then ich."},
        {prompt:"Say: “We are going to the cheese stand now.”", target:"Wir gehen jetzt zum Käsestand.", hint:"Zum means zu dem. The place comes after the verb gehen.", note:"Gehen matches wir. Zum is the contraction of zu dem."}
      ]
    },
    hard: {
      title: "Hard A1",
      shortTitle: "Hard",
      subtitle: "Describe wildlife, ask questions, and combine details clearly.",
      theme: "Wildlife in the Maasai Mara",
      label: "HARD · SAFARI RESERVE",
      prefix: "safari",
      scenes: scenes("hard", "safari"),
      tasks: [
        {prompt:"Describe the scene: “The elephant is drinking water by the river.”", target:"Der Elefant trinkt Wasser am Fluss.", hint:"Elefant is singular, so use trinkt. Am is short for an dem.", note:"The singular subject takes trinkt. Am Fluss tells where the elephant drinks."},
        {prompt:"Ask: “Where is the elephant drinking?”", target:"Wo trinkt der Elefant?", hint:"After Wo, use the singular verb trinkt before der Elefant.", note:"The question word Wo comes first, followed by trinkt and the subject der Elefant."},
        {prompt:"Ask: “Where are the lions resting?”", target:"Wo ruhen die Löwen?", hint:"After Wo, put the plural verb ruhen before die Löwen.", note:"The question word Wo is followed by ruhen and then the plural subject die Löwen."},
        {prompt:"Say: “The lions are resting under the tree.”", target:"Die Löwen ruhen unter dem Baum.", hint:"Löwen is plural, so use ruhen. Unter dem Baum describes where.", note:"Ruhen matches the plural subject. Unter dem Baum tells where they rest."},
        {prompt:"Say: “We see a giraffe next to the tree.”", target:"Wir sehen eine Giraffe neben dem Baum.", hint:"Giraffe is feminine, so the object is eine Giraffe. Dem Baum follows neben for a location.", note:"Eine Giraffe is the direct object; neben dem Baum gives the location."},
        {prompt:"Say: “The giraffe is standing next to a tree.”", target:"Die Giraffe steht neben einem Baum.", hint:"Steht matches Die Giraffe. For a location after neben, use dative einem Baum.", note:"Die Giraffe is singular, so use steht. Neben a location takes the dative."},
        {prompt:"Ask: “Why are the zebras standing at the waterhole?”", target:"Warum stehen die Zebras an der Wasserstelle?", hint:"Use stehen with plural Zebras. An der Wasserstelle describes the location.", note:"Warum comes first, then stehen and the subject. An der describes a fixed location."},
        {prompt:"Say: “The zebras are drinking at the waterhole.”", target:"Die Zebras trinken an der Wasserstelle.", hint:"Use trinken with plural Zebras. An der Wasserstelle gives the location.", note:"Trinken matches the plural subject. An a static location takes dative der."},
        {prompt:"Say: “Before the drive, we check the map.”", target:"Vor der Fahrt prüfen wir die Karte.", hint:"When Vor der Fahrt comes first, the verb prüfen must come second.", note:"The time phrase is first; prüfen stays in position two before wir."},
        {prompt:"Say: “The man is holding the camera.”", target:"Der Mann hält die Kamera.", hint:"Halten changes a to ä with er: hält.", note:"Der Mann is the subject; die Kamera is the direct object."}
      ]
    },
    veryHard: {
      title: "Very hard A1",
      shortTitle: "Very hard",
      subtitle: "Use time phrases, modal verbs, and separable verbs in mission situations.",
      theme: "A mission in space",
      label: "CHALLENGE · SPACE STATION",
      prefix: "space",
      scenes: scenes("veryHard", "space"),
      tasks: [
        {prompt:"Say: “We see the Moon through the window.”", target:"Wir sehen den Mond durch das Fenster.", hint:"Mond is masculine, so use den in the accusative. Durch takes the accusative.", note:"Den Mond is the direct object. Durch das Fenster tells how we see it."},
        {prompt:"Describe the Moon: “It is big and bright.”", target:"Der Mond ist groß und hell.", hint:"Use ist with the singular subject Der Mond.", note:"Der Mond is singular; ist links the subject to the two descriptions."},
        {prompt:"Say: “Our rocket is ready for launch.”", target:"Unsere Rakete ist bereit für den Start.", hint:"Use ist with Unsere Rakete. Für takes the accusative.", note:"Bereit means ready; für den Start uses the accusative."},
        {prompt:"Say: “The astronaut is checking the launch.”", target:"Die Astronautin kontrolliert den Start.", hint:"Start is masculine, so use den as the direct object.", note:"Kontrolliert matches Die Astronautin; den Start is the direct object."},
        {prompt:"Say: “The small robot helps us in the laboratory.”", target:"Der kleine Roboter hilft uns im Labor.", hint:"Roboter is singular; helfen changes to hilft. Uns is the object form.", note:"The subject is masculine singular, so helfen becomes hilft. Uns is the object pronoun."},
        {prompt:"Say: “The male astronaut has to check the robot.”", target:"Der Astronaut muss den Roboter prüfen.", hint:"Muss matches the singular subject; the infinitive prüfen goes last.", note:"With the modal verb muss, prüfen stays in the infinitive at the end."},
        {prompt:"Ask: “Where can we find the oxygen tanks?”", target:"Wo können wir die Sauerstoffflaschen finden?", hint:"Begin with Wo. After können, put the infinitive finden at the end.", note:"Können matches wir; finden is the infinitive and goes at the end."},
        {prompt:"Say: “The astronaut is checking the tank.”", target:"Die Astronautin prüft den Tank.", hint:"Tank is masculine, so use den as the direct object.", note:"Prüft matches Die Astronautin; den Tank is the direct object."},
        {prompt:"Say: “We see the Earth through the window.”", target:"Wir sehen die Erde durch das Fenster.", hint:"Erde is feminine. Durch takes the accusative: das Fenster.", note:"Die Erde is the direct object; durch is followed by the accusative."},
        {prompt:"Say: “The Earth looks blue and white.”", target:"Die Erde sieht blau und weiß aus.", hint:"Aussehen is separable: sieht comes second and aus goes at the end.", note:"The verb aussehen separates: sieht is conjugated, and aus closes the sentence."}
      ]
    }
  };
  const prompts={"introduction":[["Stell dich Sam mit deinem Namen Lea vor.","सैम से कहें: मेरा नाम लिया है।","સેમને કહો: મારું નામ લેઆ છે."],["Begrüße Sam am Nachmittag.","नए पड़ोसी सैम को शुभ दोपहर कहें।","નવા પાડોશી સેમને શુભ બપોર કહો."],["Frage Sam, ob das sein Briefkasten ist.","सैम से पूछें: क्या यह तुम्हारा डाक-बक्सा है?","સેમને પૂછો: શું આ તારું ટપાલપેટી છે?"],["Sag, dass du im dritten Stock wohnst.","कहें: मैं तीसरी मंज़िल पर रहता/रहती हूँ।","કહો: હું ત્રીજા માળે રહું છું."],["Sag, dass du in Berlin wohnst.","कहें: मैं बर्लिन में रहता/रहती हूँ।","કહો: હું બર્લિનમાં રહું છું."],["Frage nach dem Wohnort.","पूछें: तुम कहाँ रहते हो?","પૂછો: તું ક્યાં રહે છે?"],["Sag, dass du zwanzig Jahre alt bist.","कहें: मेरी उम्र बीस साल है।","કહો: મારી ઉંમર વીસ વર્ષ છે."],["Frage Sam nach seinem Alter.","सैम से पूछें: तुम्हारी उम्र क्या है?","સેમને પૂછો: તારી ઉંમર કેટલી છે?"],["Sag, dass du gern Tee trinkst.","कहें: मुझे चाय पीना पसंद है।","કહો: મને ચા પીવી ગમે છે."],["Sag Sam, dass du dich über das Kennenlernen freust.","सैम से कहें: आपसे मिलकर खुशी हुई।","સેમને કહો: મળીને આનંદ થયો."]],"intermediate":[["Sag, dass du Äpfel kaufen möchtest.","कहें: मैं सेब खरीदना चाहता/चाहती हूँ।","કહો: મારે સફરજન ખરીદવાં છે."],["Frage den Verkäufer nach frischen Tomaten.","पूछें: क्या आपके पास ताज़े टमाटर हैं?","પૂછો: શું તમારી પાસે તાજાં ટામેટાં છે?"],["Bestelle ein Brot und zwei Brötchen höflich.","विनम्रता से एक ब्रेड और दो ब्रेड रोल माँगें।","નમ્રતાથી એક બ્રેડ અને બે બ્રેડ રોલ માગો."],["Frage, ob das Brot frisch ist.","पूछें: क्या ब्रेड ताज़ी है?","પૂછો: શું બ્રેડ તાજી છે?"],["Sag, dass die Erdbeeren heute sehr süß sind.","कहें: आज स्ट्रॉबेरी बहुत मीठी हैं।","કહો: આજે સ્ટ્રોબેરી ખૂબ મીઠી છે."],["Frage nach dem Preis für ein Kilo Bananen.","पूछें: एक किलो केले की कीमत क्या है?","પૂછો: એક કિલો કેળાંની કિંમત કેટલી છે?"],["Sag an der Kasse, dass ihr Brot und Gemüse kauft.","काउंटर पर कहें: हम ब्रेड और सब्ज़ियाँ खरीद रहे हैं।","કાઉન્ટર પર કહો: અમે બ્રેડ અને શાકભાજી ખરીદીએ છીએ."],["Frage, ob du mit Karte bezahlen kannst.","पूछें: क्या मैं कार्ड से भुगतान कर सकता/सकती हूँ?","પૂછો: શું હું કાર્ડથી ચૂકવણી કરી શકું?"],["Frage nach dem Käsestand auf dem Marktplan.","बाज़ार के नक्शे पर पूछें: चीज़ का स्टॉल कहाँ मिलेगा?","બજારના નકશા પર પૂછો: ચીઝનો સ્ટોલ ક્યાં મળશે?"],["Sag, dass ihr jetzt zum Käsestand geht.","कहें: हम अब चीज़ के स्टॉल पर जा रहे हैं।","કહો: અમે હવે ચીઝના સ્ટોલ પર જઈએ છીએ."]],"hard":[["Beschreibe, wie der Elefant am Fluss Wasser trinkt.","दृश्य बताएँ: हाथी नदी के पास पानी पी रहा है।","દૃશ્ય વર્ણવો: હાથી નદી પાસે પાણી પી રહ્યો છે."],["Frage, wo der Elefant trinkt.","पूछें: हाथी कहाँ पी रहा है?","પૂછો: હાથી ક્યાં પી રહ્યો છે?"],["Frage, wo die Löwen ruhen.","पूछें: शेर कहाँ आराम कर रहे हैं?","પૂછો: સિંહો ક્યાં આરામ કરી રહ્યા છે?"],["Sag, dass die Löwen unter dem Baum ruhen.","कहें: शेर पेड़ के नीचे आराम कर रहे हैं।","કહો: સિંહો ઝાડ નીચે આરામ કરે છે."],["Sag, dass ihr eine Giraffe neben dem Baum seht.","कहें: हमें पेड़ के पास एक जिराफ़ दिख रहा है।","કહો: અમને ઝાડ પાસે એક જિરાફ દેખાય છે."],["Sag, dass die Giraffe neben einem Baum steht.","कहें: जिराफ़ एक पेड़ के पास खड़ा है।","કહો: જિરાફ એક ઝાડ પાસે ઊભો છે."],["Frage, warum die Zebras an der Wasserstelle stehen.","पूछें: ज़ेब्रा पानी के स्थान पर क्यों खड़े हैं?","પૂછો: ઝીબ્રા પાણીના સ્થળે કેમ ઊભાં છે?"],["Sag, dass die Zebras an der Wasserstelle trinken.","कहें: ज़ेब्रा पानी के स्थान पर पी रहे हैं।","કહો: ઝીબ્રા પાણીના સ્થળે પી રહ્યાં છે."],["Sag, dass ihr vor der Fahrt die Karte prüft.","कहें: यात्रा से पहले हम नक्शा देखते हैं।","કહો: સફર પહેલાં અમે નકશો તપાસીએ છીએ."],["Sag, dass der Mann die Kamera hält.","कहें: आदमी कैमरा पकड़े हुए है।","કહો: માણસ કેમેરો પકડી રહ્યો છે."]],"veryHard":[["Sag, dass ihr den Mond durch das Fenster seht.","कहें: हम खिड़की से चाँद देखते हैं।","કહો: અમે બારીમાંથી ચંદ્ર જોઈએ છીએ."],["Beschreibe den Mond als groß und hell.","चाँद का वर्णन करें: वह बड़ा और चमकीला है।","ચંદ્રનું વર્ણન કરો: તે મોટો અને તેજસ્વી છે."],["Sag, dass eure Rakete für den Start bereit ist.","कहें: हमारा रॉकेट प्रक्षेपण के लिए तैयार है।","કહો: અમારું રોકેટ પ્રક્ષેપણ માટે તૈયાર છે."],["Sag, dass die Astronautin den Start kontrolliert.","कहें: महिला अंतरिक्ष यात्री प्रक्षेपण की जाँच कर रही है।","કહો: મહિલા અવકાશયાત્રી પ્રક્ષેપણ તપાસી રહી છે."],["Sag, dass der kleine Roboter euch im Labor hilft.","कहें: छोटा रोबोट प्रयोगशाला में हमारी मदद करता है।","કહો: નાનો રોબોટ પ્રયોગશાળામાં અમારી મદદ કરે છે."],["Sag, dass der Astronaut den Roboter prüfen muss.","कहें: पुरुष अंतरिक्ष यात्री को रोबोट की जाँच करनी है।","કહો: પુરુષ અવકાશયાત્રીએ રોબોટ તપાસવો છે."],["Frage nach den Sauerstoffflaschen.","पूछें: हमें ऑक्सीजन की बोतलें कहाँ मिल सकती हैं?","પૂછો: અમને ઓક્સિજનની બોટલો ક્યાં મળશે?"],["Sag, dass die Astronautin den Tank prüft.","कहें: महिला अंतरिक्ष यात्री टैंक की जाँच करती है।","કહો: મહિલા અવકાશયાત્રી ટાંકી તપાસે છે."],["Sag, dass ihr die Erde durch das Fenster seht.","कहें: हम खिड़की से पृथ्वी देखते हैं।","કહો: અમે બારીમાંથી પૃથ્વી જોઈએ છીએ."],["Beschreibe, wie die Erde blau und weiß aussieht.","कहें: पृथ्वी नीली और सफ़ेद दिखती है।","કહો: પૃથ્વી વાદળી અને સફેદ દેખાય છે."]]};
  const hints={"introduction":["Ich + heiße","Guten Tag, Sam","Ist + das + dein","im = in dem; dritten Stock","Ich + wohne","Wo + wohnst + du","Ich + bin","Wie alt + bist + du","Ich + trinke + gern","Freut mich"],"intermediate":["Ich + möchte … kaufen","Haben + Sie","Ich + möchte … bitte","Ist + das Brot","Die Erdbeeren + sind","Was + kostet + ein Kilo","Wir + kaufen","Kann + ich … bezahlen","Wo + finde + ich","Wir + gehen; zum = zu dem"],"hard":["Der Elefant + trinkt","Wo + trinkt","Wo + ruhen","Die Löwen + ruhen; unter dem Baum","Wir + sehen; eine Giraffe","Die Giraffe + steht; neben einem Baum","Warum + stehen","Die Zebras + trinken","Vor der Fahrt + prüfen + wir","Der Mann + hält"],"veryHard":["Wir + sehen; den Mond","Der Mond + ist","Unsere Rakete + ist; für den Start","Die Astronautin + kontrolliert","Der kleine Roboter + hilft + uns","Der Astronaut + muss … prüfen","Wo + können + wir … finden","Die Astronautin + prüft; den Tank","Wir + sehen; die Erde","sieht … aus"]};
  const names={introduction:["Grundlegende Vorstellung","बुनियादी परिचय","મૂળભૂત પરિચય"],intermediate:["Auf dem Wochenmarkt","साप्ताहिक बाज़ार में","સાપ્તાહિક બજારમાં"],hard:["Wildtiere in der Maasai Mara","मासाई मारा में वन्यजीव","માસાઈ મારામાં વન્યજીવન"],veryHard:["Weltraummission","अंतरिक्ष अभियान","અવકાશ અભિયાન"]};
  Object.entries(levels).forEach(([key,level])=>{
    level.i18n=Object.fromEntries(["de","hi","gu"].map((lang,j)=>[lang,names[key][j]]));
    level.tasks.forEach((task,i)=>{task.i18n=Object.fromEntries(["de","hi","gu"].map((lang,j)=>[lang,{prompt:prompts[key][i][j],hint:["Satzbau: ","वाक्य संरचना: ","વાક્ય રચના: "][j]+hints[key][i],note:["Satzbau: ","वाक्य संरचना: ","વાક્ય રચના: "][j]+hints[key][i]}]));});
  });
  const alternatives={intermediate:{4:["Heute sind die Erdbeeren sehr süß."],6:["Wir kaufen Gemüse und Brot."],9:["Jetzt gehen wir zum Käsestand."]},hard:{0:["Am Fluss trinkt der Elefant Wasser."],3:["Unter dem Baum ruhen die Löwen."],4:["Neben dem Baum sehen wir eine Giraffe."],8:["Wir prüfen die Karte vor der Fahrt."]},veryHard:{0:["Durch das Fenster sehen wir den Mond."],4:["Im Labor hilft uns der kleine Roboter."],8:["Durch das Fenster sehen wir die Erde."]}};
  Object.entries(alternatives).forEach(([key,items])=>Object.entries(items).forEach(([i,variants])=>{levels[key].tasks[i].accepted=variants;}));
  window.SENTENCE_BUILDER_LEVELS = levels;
})();

