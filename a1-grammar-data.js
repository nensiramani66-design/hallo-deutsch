/* Original A1 grammar course. Titles and explanations: English, German, Hindi, Gujarati. Exercises remain German. */
window.HALLO_GRAMMAR = [
  [
    "Artikel, Nomen und Plural",
    "Articles, nouns and plurals",
    "Artikel, Nomen und Plural",
    "संज्ञा, आर्टिकल और बहुवचन",
    "નામ, આર્ટિકલ અને બહુવચન",
    [
      [
        "der / die / das",
        "Learn each noun with its gender and capitalise nouns.",
        "Lerne jedes Nomen mit seinem Artikel. Nomen schreibt man groß.",
        "हर संज्ञा को उसके आर्टिकल के साथ सीखें। जर्मन संज्ञा का पहला अक्षर बड़ा होता है।",
        "દરેક નામ તેના આર્ટિકલ સાથે શીખો. જર્મન નામ મોટા અક્ષરથી શરૂ થાય છે।",
        "der Tisch · die Tasche · das Buch",
        "das Tisch",
        "der Tisch"
      ],
      [
        "ein / eine",
        "In the nominative, ein is masculine or neuter and eine is feminine. The indefinite article has no plural.",
        "Im Nominativ steht ein bei Maskulinum und Neutrum, eine bei Femininum. Es gibt keinen unbestimmten Pluralartikel.",
        "कर्ता के रूप में पुल्लिंग और नपुंसकलिंग के लिए ein, स्त्रीलिंग के लिए eine है। बहुवचन में अनिश्चित आर्टिकल नहीं होता।",
        "કર્તા માટે પુલ્લિંગ અને નપુંસકલિંગમાં ein, સ્ત્રીલિંગમાં eine આવે છે. બહુવચનમાં અનિશ્ચિત આર્ટિકલ નથી.",
        "Ein Mann kommt. Eine Frau liest. Ein Kind spielt.",
        "ein Frau",
        "eine Frau"
      ],
      [
        "Plural",
        "Learn the plural with the noun: plural forms differ; the definite plural article in the nominative and accusative is die.",
        "Lerne die Pluralform mit dem Nomen. Im Nominativ und Akkusativ lautet der bestimmte Pluralartikel die.",
        "बहुवचन रूप संज्ञा के साथ सीखें। Nominativ और Akkusativ में निश्चित बहुवचन आर्टिकल die है।",
        "નામ સાથે બહુવચનનું રૂપ શીખો. Nominativ અને Akkusativમાં નિશ્ચિત બહુવચન આર્ટિકલ die છે.",
        "der Mann → die Männer · das Kind → die Kinder · die Frau → die Frauen",
        "die Kinds",
        "die Kinder"
      ]
    ],
    [
      [
        "___ Tisch",
        "der",
        "die",
        "das",
        0
      ],
      [
        "___ Tasche",
        "die",
        "das",
        "der",
        0
      ],
      [
        "___ Buch",
        "das",
        "der",
        "die",
        0
      ],
      [
        "___ Frau kommt.",
        "Eine",
        "Ein",
        "Einen",
        1
      ],
      [
        "___ Kind spielt.",
        "Ein",
        "Eine",
        "Einen",
        1
      ],
      [
        "___ Mann wartet.",
        "Ein",
        "Eine",
        "Einem",
        1
      ],
      [
        "Ein Kind, zwei ___.",
        "Kinder",
        "Kinds",
        "Kindern",
        2
      ],
      [
        "Ein Mann, zwei ___.",
        "Männer",
        "Manns",
        "Männern",
        2
      ],
      [
        "___ Bücher liegen hier.",
        "Die",
        "Das",
        "Der",
        2
      ],
      [
        "Eine Frau, zwei ___.",
        "Frauen",
        "Fraus",
        "Frau",
        2
      ]
    ]
  ],
  [
    "Personalpronomen",
    "Personal pronouns",
    "Personalpronomen",
    "पुरुषवाचक सर्वनाम",
    "પુરુષવાચક સર્વનામ",
    [
      [
        "ich / du / er / sie / es",
        "Use ich for yourself, du for one familiar person, and er, sie, es for singular nouns according to gender.",
        "Ich steht für dich selbst, du für eine vertraute Person, er, sie, es für Nomen im Singular je nach Genus.",
        "अपने लिए ich, एक परिचित व्यक्ति के लिए du और संज्ञा के लिंग के अनुसार er, sie, es का उपयोग करें।",
        "પોતાના માટે ich, એક પરિચિત વ્યક્તિ માટે du અને નામના લિંગ પ્રમાણે er, sie, es વાપરો.",
        "Ich heiße Mia. Der Mann kommt. Er kommt.",
        "Die Frau kommt. Er kommt.",
        "Die Frau kommt. Sie kommt."
      ],
      [
        "wir / ihr / sie / Sie",
        "Wir means we, ihr addresses several familiar people, sie means they, and capitalised Sie is polite singular or plural.",
        "Wir bezeichnet die eigene Gruppe, ihr mehrere vertraute Personen, sie mehrere andere Personen. Sie ist die höfliche Anrede.",
        "wir का अर्थ हम है, ihr कई परिचित लोगों के लिए, sie वे और बड़े अक्षर वाला Sie औपचारिक आप है।",
        "wir એટલે અમે, ihr અનેક પરિચિત લોકોને, sie તેઓ અને મોટા અક્ષરવાળું Sie ઔપચારિક તમે છે.",
        "Wir lernen Deutsch. Kinder, ihr spielt. Frau Roth, sprechen Sie Deutsch?",
        "Frau Roth, sprichst Sie Deutsch?",
        "Frau Roth, sprechen Sie Deutsch?"
      ],
      [
        "Pronomen im Akkusativ",
        "Direct-object pronouns include mich, dich, ihn, sie, es, uns, euch, sie and Sie.",
        "Die Akkusativpronomen heißen mich, dich, ihn, sie, es, uns, euch, sie und Sie.",
        "सीधे कर्म के सर्वनाम mich, dich, ihn, sie, es, uns, euch, sie और Sie हैं।",
        "સીધા કર્મ માટે mich, dich, ihn, sie, es, uns, euch, sie અને Sie વપરાય છે.",
        "Ich sehe ihn. Er kennt mich. Wir besuchen euch.",
        "Ich sehe er.",
        "Ich sehe ihn."
      ]
    ],
    [
      [
        "Anna und ich: ___ lernen Deutsch.",
        "Wir",
        "Ihr",
        "Sie",
        1
      ],
      [
        "Der Junge: ___ spielt Fußball.",
        "Er",
        "Sie",
        "Es",
        0
      ],
      [
        "Das Mädchen: ___ liest.",
        "Es",
        "Er",
        "Ihr",
        0
      ],
      [
        "Die Mutter: ___ arbeitet.",
        "Sie",
        "Er",
        "Es",
        0
      ],
      [
        "Tom und Lisa: ___ wohnen in Bonn.",
        "Sie",
        "Wir",
        "Ihr",
        1
      ],
      [
        "Kinder, ___ seid laut.",
        "ihr",
        "wir",
        "sie",
        1
      ],
      [
        "Herr Klein, kommen ___ aus Berlin?",
        "Sie",
        "du",
        "ihr",
        1
      ],
      [
        "Wo bist du? Ich sehe ___.",
        "dich",
        "du",
        "dein",
        2
      ],
      [
        "Paul ist hier. Ich kenne ___.",
        "ihn",
        "er",
        "sein",
        2
      ],
      [
        "Wir sind hier. Besuchen Sie ___.",
        "uns",
        "wir",
        "unser",
        2
      ]
    ]
  ],
  [
    "Präsens, sein und haben",
    "Present tense, sein and haben",
    "Präsens, sein und haben",
    "वर्तमान काल, sein और haben",
    "વર્તમાન કાળ, sein અને haben",
    [
      [
        "Regelmäßige Verben",
        "Regular present endings for ich, du, er/sie/es, wir, ihr, sie/Sie are -e, -st, -t, -en, -t, -en. Some stems need an extra e (arbeiten: du arbeitest). After s, ß, x or z, the du ending is -t rather than -st.",
        "Regelmäßige Präsensendungen: -e, -st, -t, -en, -t, -en. Manche Stämme brauchen ein zusätzliches e (du arbeitest). Nach s, ß, x oder z lautet die du-Endung -t statt -st.",
        "ich, du, er/sie/es, wir, ihr, sie/Sie के सामान्य प्रत्यय -e, -st, -t, -en, -t, -en हैं। कुछ धातुओं में अतिरिक्त e लगता है। s, ß, x या z के बाद du का प्रत्यय -t होता है, -st नहीं।",
        "ich, du, er/sie/es, wir, ihr, sie/Sie માટે સામાન્ય પ્રત્યયો -e, -st, -t, -en, -t, -en છે. કેટલીક ધાતુઓમાં વધારાનું e આવે છે. s, ß, x કે z પછી du નો પ્રત્યય -t છે, -st નહીં.",
        "ich lerne · du lernst · er lernt · wir lernen · ihr lernt · sie lernen · du tanzt · du heißt · du reist",
        "Du lernen Deutsch.",
        "Du lernst Deutsch."
      ],
      [
        "sein / haben",
        "Memorise sein: bin, bist, ist, sind, seid, sind; haben: habe, hast, hat, haben, habt, haben.",
        "Lerne sein: bin, bist, ist, sind, seid, sind; haben: habe, hast, hat, haben, habt, haben.",
        "sein के रूप bin, bist, ist, sind, seid, sind; haben के रूप habe, hast, hat, haben, habt, haben याद करें।",
        "seinનાં રૂપ bin, bist, ist, sind, seid, sind; habenનાં રૂપ habe, hast, hat, haben, habt, haben યાદ કરો.",
        "Ich bin müde. Du hast Zeit. Wir sind hier.",
        "Ich ist müde.",
        "Ich bin müde."
      ],
      [
        "Stammwechsel",
        "Some verbs change their stem vowel with du and er/sie/es, e.g. fahren, lesen, sprechen. Learn these forms individually.",
        "Einige Verben ändern bei du und er/sie/es den Stammvokal, z. B. fahren, lesen, sprechen. Lerne die Formen einzeln.",
        "कुछ क्रियाओं में du और er/sie/es के साथ मूल स्वर बदलता है, जैसे fahren, lesen, sprechen। इन रूपों को याद करें।",
        "કેટલાંક ક્રિયાપદોમાં du અને er/sie/es સાથે મૂળ સ્વર બદલાય છે, જેમ કે fahren, lesen, sprechen. આ રૂપો યાદ કરો.",
        "du fährst · er liest · sie spricht · wir fahren",
        "Er lesen ein Buch.",
        "Er liest ein Buch."
      ]
    ],
    [
      [
        "Ich ___ Deutsch. (lernen)",
        "lerne",
        "lernst",
        "lernt",
        0
      ],
      [
        "Du ___ heute. (arbeiten)",
        "arbeitest",
        "arbeitet",
        "arbeiten",
        0
      ],
      [
        "Wir ___ in Köln. (wohnen)",
        "wohnen",
        "wohnt",
        "wohnst",
        0
      ],
      [
        "Ihr ___ Fußball. (spielen)",
        "spielt",
        "spielen",
        "spielst",
        0
      ],
      [
        "Ich ___ 20 Jahre alt.",
        "bin",
        "bist",
        "ist",
        1
      ],
      [
        "Du ___ ein Handy.",
        "hast",
        "hat",
        "habe",
        1
      ],
      [
        "Wir ___ müde.",
        "sind",
        "seid",
        "ist",
        1
      ],
      [
        "Er ___ ein Buch. (lesen)",
        "liest",
        "lest",
        "lesen",
        2
      ],
      [
        "Du ___ nach Hause. (fahren)",
        "fährst",
        "fahrt",
        "fahren",
        2
      ],
      [
        "Sie ___ Deutsch. (sprechen, eine Frau)",
        "spricht",
        "sprecht",
        "sprechen",
        2
      ]
    ]
  ],
  [
    "Satzbau",
    "Sentence structure",
    "Satzbau",
    "वाक्य रचना",
    "વાક્યરચના",
    [
      [
        "Verb auf Position 2",
        "The finite verb occupies the second position in a main statement; one phrase can fill position one.",
        "Im Aussagesatz steht das finite Verb an zweiter Stelle. Die erste Position kann eine ganze Wortgruppe enthalten.",
        "सामान्य कथन में रूप बदली हुई क्रिया दूसरे स्थान पर होती है। पहले स्थान पर पूरा शब्द समूह हो सकता है।",
        "વિધાન વાક્યમાં રૂપાંતરિત ક્રિયાપદ બીજા સ્થાને હોય છે. પ્રથમ સ્થાને આખો શબ્દસમૂહ હોઈ શકે છે.",
        "Ich lerne Deutsch. Am Montag lerne ich Deutsch.",
        "Am Montag ich lerne Deutsch.",
        "Am Montag lerne ich Deutsch."
      ],
      [
        "Zeit und Ort",
        "A useful neutral A1 pattern is subject + verb + time + place. Time can also begin the sentence; then the subject follows the verb.",
        "Ein einfaches A1-Muster ist Subjekt + Verb + Zeit + Ort. Beginnt der Satz mit Zeit, folgt das Subjekt nach dem Verb.",
        "एक सरल क्रम है कर्ता + क्रिया + समय + स्थान। समय पहले हो तो कर्ता क्रिया के बाद आता है।",
        "સરળ ક્રમ છે કર્તા + ક્રિયાપદ + સમય + સ્થળ. સમયથી શરૂઆત થાય તો કર્તા ક્રિયાપદ પછી આવે છે.",
        "Ich arbeite morgen in Berlin. Morgen arbeite ich in Berlin.",
        "Morgen ich arbeite in Berlin.",
        "Morgen arbeite ich in Berlin."
      ],
      [
        "Satzklammer",
        "With separable verbs, modals and Perfekt, the finite verb is second and the other verb element goes to the end.",
        "Bei trennbaren Verben, Modalverben und Perfekt steht das finite Verb an Position zwei, der andere Verbteil am Satzende.",
        "अलग होने वाली क्रियाओं, मोडल क्रियाओं और Perfekt में मुख्य रूप दूसरे स्थान पर और दूसरा क्रिया भाग अंत में आता है।",
        "છૂટા પડતા ક્રિયાપદો, મોડલ ક્રિયાપદો અને Perfektમાં રૂપાંતરિત ક્રિયાપદ બીજા સ્થાને અને બીજો ભાગ અંતે આવે છે.",
        "Ich stehe früh auf. Ich kann gut kochen. Ich habe Brot gekauft.",
        "Ich kann kochen gut.",
        "Ich kann gut kochen."
      ]
    ],
    [
      [
        "Heute ___ ich Deutsch.",
        "lerne",
        "ich lerne",
        "lernen",
        0
      ],
      [
        "Am Montag ___ wir in Berlin.",
        "arbeiten",
        "wir arbeiten",
        "arbeitet",
        0
      ],
      [
        "Welche Form ist richtig?",
        "Morgen komme ich.",
        "Morgen ich komme.",
        "Morgen kommen ich.",
        0
      ],
      [
        "Der Bus ___ um acht Uhr.",
        "kommt",
        "kommen",
        "kommst",
        0
      ],
      [
        "Welche Form ist richtig?",
        "Ich wohne jetzt in Bonn.",
        "Ich jetzt wohne in Bonn.",
        "Ich wohnen jetzt in Bonn.",
        1
      ],
      [
        "Um 7 Uhr ___ ich auf.",
        "stehe",
        "ich stehe",
        "stehen",
        2
      ],
      [
        "Ich kann heute ___.",
        "kommen",
        "komme",
        "kommt",
        2
      ],
      [
        "Wir haben Tee ___.",
        "getrunken",
        "trinken",
        "trinkt",
        2
      ],
      [
        "Sie ___ morgen im Büro. (eine Frau)",
        "arbeitet",
        "arbeiten",
        "arbeitest",
        1
      ],
      [
        "Am Abend ___ er fern.",
        "sieht",
        "er sieht",
        "sehen",
        2
      ]
    ]
  ],
  [
    "W-Fragen und Ja/Nein-Fragen",
    "Questions",
    "W-Fragen und Ja/Nein-Fragen",
    "प्रश्न बनाना",
    "પ્રશ્ન રચના",
    [
      [
        "W-Fragen",
        "A question word comes first, the finite verb second: wer, was, wo, wohin, woher, wann, wie, warum, wie viel. If the question word is the subject, no separate subject is needed.",
        "Das Fragewort steht zuerst, das finite Verb an zweiter Stelle: wer, was, wo, wohin, woher, wann, wie, warum, wie viel. Ist das Fragewort selbst das Subjekt, braucht man kein weiteres Subjekt.",
        "प्रश्नवाचक शब्द पहले और क्रिया दूसरे स्थान पर आती है: wer, was, wo, wohin, woher, wann, wie, warum, wie viel. यदि प्रश्नवाचक शब्द ही कर्ता है, तो अलग कर्ता की जरूरत नहीं है।",
        "પ્રશ્નવાચક શબ્દ પ્રથમ અને ક્રિયાપદ બીજા સ્થાને: wer, was, wo, wohin, woher, wann, wie, warum, wie viel. પ્રશ્નવાચક શબ્દ પોતે કર્તા હોય તો અલગ કર્તાની જરૂર નથી.",
        "Wo wohnen Sie? Wann beginnt der Kurs? Wie viel kostet das? Wer kommt?",
        "Wo Sie wohnen?",
        "Wo wohnen Sie?"
      ],
      [
        "Ja/Nein-Fragen",
        "For a yes/no question, put the finite verb first and the subject next.",
        "Bei Ja/Nein-Fragen steht das finite Verb zuerst, dann das Subjekt.",
        "हाँ/नहीं वाले प्रश्न में क्रिया पहले और कर्ता उसके बाद आता है।",
        "હા/ના પ્રશ્નમાં રૂપાંતરિત ક્રિયાપદ પહેલા અને કર્તા પછી આવે છે.",
        "Kommst du morgen? Haben Sie Zeit? Ja, ich habe Zeit.",
        "Du kommst morgen? (neutral written question)",
        "Kommst du morgen?"
      ],
      [
        "wo / wohin / woher",
        "Wo asks location, wohin asks destination, and woher asks origin. Wie asks manner or a property such as age.",
        "Wo fragt nach dem Ort, wohin nach dem Ziel, woher nach der Herkunft. Wie fragt nach Art oder Eigenschaften, z. B. dem Alter.",
        "wo स्थान, wohin गंतव्य, woher मूल स्थान पूछता है। wie तरीका या उम्र जैसी विशेषता पूछता है।",
        "wo સ્થળ, wohin ગંતવ્ય અને woher મૂળ સ્થળ પૂછે છે. wie રીત અથવા ઉંમર જેવી વિશેષતા પૂછે છે.",
        "Wo wohnst du? Wohin fährst du? Woher kommst du?",
        "Woher wohnst du?",
        "Wo wohnst du?"
      ]
    ],
    [
      [
        "___ heißt du? — Mia.",
        "Wie",
        "Wo",
        "Wann",
        0
      ],
      [
        "___ beginnt der Kurs? — Um neun.",
        "Wann",
        "Wer",
        "Woher",
        0
      ],
      [
        "___ kostet das? — Zehn Euro.",
        "Wie viel",
        "Wer",
        "Woher",
        0
      ],
      [
        "___ ist das? — Mein Bruder.",
        "Wer",
        "Wann",
        "Wohin",
        0
      ],
      [
        "___ Sie Zeit?",
        "Haben",
        "Hat",
        "Habt",
        1
      ],
      [
        "___ du morgen? (kommen)",
        "Kommst",
        "Kommen",
        "Kommt",
        1
      ],
      [
        "___ wohnst du? — In Bonn.",
        "Wo",
        "Woher",
        "Wohin",
        2
      ],
      [
        "___ kommst du? — Aus Indien.",
        "Woher",
        "Wohin",
        "Wann",
        2
      ],
      [
        "___ fährst du? — Nach Berlin.",
        "Wohin",
        "Woher",
        "Wer",
        2
      ],
      [
        "___ alt bist du?",
        "Wie",
        "Was",
        "Wann",
        0
      ]
    ]
  ],
  [
    "Nominativ und Akkusativ",
    "Nominative and accusative",
    "Nominativ und Akkusativ",
    "कर्ता और कर्म कारक",
    "કર્તા અને કર્મ વિભક્તિ",
    [
      [
        "Nominativ",
        "The subject answers wer or was. After sein, the noun identifying the subject is also nominative.",
        "Das Subjekt antwortet auf wer oder was. Auch nach sein steht die Gleichsetzung im Nominativ.",
        "कर्ता wer या was का उत्तर देता है। sein के बाद कर्ता की पहचान बताने वाली संज्ञा भी Nominativ होती है।",
        "કર્તા wer અથવા was નો જવાબ આપે છે. sein પછી કર્તાની ઓળખ બતાવતું નામ પણ Nominativ છે.",
        "Der Mann liest. Das ist ein Hund.",
        "Das ist einen Hund.",
        "Das ist ein Hund."
      ],
      [
        "Akkusativ",
        "The direct object often answers wen or was. Masculine der/ein change to den/einen; feminine, neuter and plural stay die/eine, das/ein, die.",
        "Das direkte Objekt antwortet oft auf wen oder was. Maskulin: der/ein → den/einen; feminin, neutral und Plural bleiben unverändert.",
        "सीधा कर्म अक्सर wen या was का उत्तर देता है। पुल्लिंग der/ein → den/einen; अन्य लिंग और बहुवचन के रूप नहीं बदलते।",
        "સીધું કર્મ ઘણી વાર wen અથવા was નો જવાબ આપે છે. પુલ્લિંગ der/ein → den/einen; અન્ય રૂપ બદલાતા નથી.",
        "Ich kaufe einen Apfel. Sie liest das Buch. Er sieht die Frau.",
        "Ich kaufe ein Apfel.",
        "Ich kaufe einen Apfel."
      ],
      [
        "Akkusativpräpositionen",
        "Durch, für, gegen, ohne and um take the accusative.",
        "Durch, für, gegen, ohne und um verlangen den Akkusativ.",
        "durch, für, gegen, ohne और um के बाद Akkusativ आता है।",
        "durch, für, gegen, ohne અને um પછી Akkusativ આવે છે.",
        "Das Geschenk ist für den Vater. Wir gehen durch den Park.",
        "für der Vater",
        "für den Vater"
      ]
    ],
    [
      [
        "___ Hund spielt im Garten.",
        "Der",
        "Den",
        "Dem",
        0
      ],
      [
        "Das ist ___ Tisch.",
        "ein",
        "einen",
        "einem",
        0
      ],
      [
        "Ich kaufe ___ Apfel.",
        "einen",
        "ein",
        "einem",
        1
      ],
      [
        "Er sieht ___ Mann.",
        "den",
        "der",
        "dem",
        1
      ],
      [
        "Sie liest ___ Buch.",
        "das",
        "den",
        "dem",
        1
      ],
      [
        "Wir besuchen ___ Frau.",
        "die",
        "der",
        "dem",
        1
      ],
      [
        "Ich habe ___ Tasche.",
        "eine",
        "einen",
        "einem",
        1
      ],
      [
        "Das ist für ___ Bruder.",
        "den",
        "der",
        "dem",
        2
      ],
      [
        "Wir gehen durch ___ Park.",
        "den",
        "dem",
        "der",
        2
      ],
      [
        "Er kommt ohne ___ Hund.",
        "den",
        "dem",
        "der",
        2
      ]
    ]
  ],
  [
    "Dativ",
    "Dative case",
    "Dativ",
    "संप्रदान कारक",
    "સંપ્રદાન વિભક્તિ",
    [
      [
        "Dativartikel",
        "Dative forms: dem/einem (masculine/neuter), der/einer (feminine), den (plural), usually with -n on the plural noun if possible.",
        "Dativformen: dem/einem (maskulin/neutral), der/einer (feminin), den (Plural), meist mit -n am Pluralnomen, wenn möglich.",
        "Dativ में पुल्लिंग/नपुंसकलिंग dem/einem, स्त्रीलिंग der/einer, बहुवचन den होता है; संभव होने पर संज्ञा में -n भी लगता है।",
        "Dativમાં પુલ્લિંગ/નપુંસકલિંગ dem/einem, સ્ત્રીલિંગ der/einer, બહુવચનમાં den; શક્ય હોય ત્યાં નામને -n લાગે છે.",
        "mit dem Bus · mit der Bahn · mit den Kindern",
        "mit die Bahn",
        "mit der Bahn"
      ],
      [
        "Dativverben und Pronomen",
        "The recipient with geben and the object of helfen or danken take the dative. Pronouns: mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen.",
        "Der Empfänger bei geben und das Objekt bei helfen oder danken stehen im Dativ. Pronomen: mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen.",
        "geben का प्राप्तकर्ता तथा helfen या danken का कर्म Dativ होता है। सर्वनाम: mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen।",
        "gebenનો પ્રાપ્તકર્તા અને helfen અથવા dankenનું કર્મ Dativ છે. સર્વનામ: mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen.",
        "Ich helfe dir. Er gibt dem Kind einen Ball.",
        "Ich helfe dich.",
        "Ich helfe dir."
      ],
      [
        "Dativpräpositionen",
        "Aus, bei, mit, nach, seit, von and zu take the dative. Zu dem = zum; zu der = zur; bei dem = beim.",
        "Aus, bei, mit, nach, seit, von und zu verlangen den Dativ. Zu dem = zum; zu der = zur; bei dem = beim.",
        "aus, bei, mit, nach, seit, von और zu के बाद Dativ आता है। zu dem = zum; zu der = zur; bei dem = beim।",
        "aus, bei, mit, nach, seit, von અને zu પછી Dativ આવે છે. zu dem = zum; zu der = zur; bei dem = beim.",
        "Ich fahre mit dem Bus zur Schule. Ich bin beim Arzt.",
        "mit den Bus",
        "mit dem Bus"
      ]
    ],
    [
      [
        "Ich fahre mit ___ Bus.",
        "dem",
        "den",
        "der",
        2
      ],
      [
        "Sie fährt mit ___ Bahn.",
        "der",
        "die",
        "das",
        0
      ],
      [
        "Er spielt mit den ___. (Kinder)",
        "Kindern",
        "Kinder",
        "Kind",
        0
      ],
      [
        "Ich helfe ___. (du)",
        "dir",
        "dich",
        "du",
        1
      ],
      [
        "Danke, du hilfst ___. (ich)",
        "mir",
        "mich",
        "ich",
        1
      ],
      [
        "Ich gebe ___ Kind ein Buch.",
        "dem",
        "das",
        "den",
        1
      ],
      [
        "Ich komme aus ___ Schweiz.",
        "der",
        "die",
        "dem",
        2
      ],
      [
        "Wir gehen ___ Arzt.",
        "zum",
        "zur",
        "zu der",
        2
      ],
      [
        "Sie geht ___ Schule.",
        "zur",
        "zum",
        "zu dem",
        2
      ],
      [
        "Er wohnt bei ___ Mutter.",
        "seiner",
        "seine",
        "seinen",
        2
      ]
    ]
  ],
  [
    "Possessivartikel",
    "Possessive articles",
    "Possessivartikel",
    "संबंधसूचक आर्टिकल",
    "માલિકી દર્શાવતા આર્ટિકલ",
    [
      [
        "mein / dein / sein / ihr",
        "The stem shows the owner: ich → mein, du → dein, er/es → sein, sie → ihr.",
        "Der Stamm zeigt den Besitzer: ich → mein, du → dein, er/es → sein, sie → ihr.",
        "मूल रूप मालिक को बताता है: ich → mein, du → dein, er/es → sein, sie → ihr।",
        "મૂળ રૂપ માલિક દર્શાવે છે: ich → mein, du → dein, er/es → sein, sie → ihr.",
        "Ich habe ein Buch. Das ist mein Buch. Anna hat eine Tasche. Das ist ihre Tasche.",
        "Anna hat eine Tasche. Das ist seine Tasche.",
        "Anna hat eine Tasche. Das ist ihre Tasche."
      ],
      [
        "unser / euer / ihr / Ihr",
        "Wir → unser, ihr → euer, sie (plural) → ihr, polite Sie → Ihr. Euer becomes eure/eurem etc. when an ending is added.",
        "Wir → unser, ihr → euer, sie (Plural) → ihr, höfliches Sie → Ihr. Mit Endung wird euer zu eure/eurem usw.",
        "wir → unser, ihr → euer, बहुवचन sie → ihr, औपचारिक Sie → Ihr। प्रत्यय के साथ euer का रूप eure/eurem होता है।",
        "wir → unser, ihr → euer, બહુવચન sie → ihr, ઔપચારિક Sie → Ihr. પ્રત્યય સાથે euerનું રૂપ eure/eurem થાય છે.",
        "Unser Haus ist klein. Ist das eure Wohnung? Wie ist Ihr Name?",
        "euer Wohnung",
        "eure Wohnung"
      ],
      [
        "Endungen",
        "Possessive articles take ein-type endings: mein Vater, meine Mutter, mein Kind, meine Eltern; accusative meinen Vater; dative meinem Vater, meiner Mutter, meinen Eltern.",
        "Possessivartikel folgen dem ein-Muster: mein Vater, meine Mutter, mein Kind, meine Eltern; Akkusativ meinen Vater; Dativ meinem Vater, meiner Mutter, meinen Eltern.",
        "संबंधसूचक आर्टिकल में ein जैसे प्रत्यय लगते हैं: mein Vater, meine Mutter, mein Kind, meine Eltern; Akkusativ meinen Vater; Dativ meinem Vater।",
        "માલિકી દર્શાવતા આર્ટિકલમાં ein જેવા પ્રત્યયો આવે છે: mein Vater, meine Mutter, mein Kind, meine Eltern; Akkusativ meinen Vater; Dativ meinem Vater.",
        "Ich besuche meinen Vater. Ich fahre mit meiner Schwester.",
        "Ich besuche mein Vater.",
        "Ich besuche meinen Vater."
      ]
    ],
    [
      [
        "Ich habe ein Buch. Das ist ___ Buch.",
        "mein",
        "meine",
        "meinen",
        0
      ],
      [
        "Du hast eine Tasche. Das ist ___ Tasche.",
        "deine",
        "dein",
        "deinen",
        0
      ],
      [
        "Paul hat ein Auto. Das ist ___ Auto.",
        "sein",
        "ihr",
        "seine",
        0
      ],
      [
        "Lisa hat einen Hund. Das ist ___ Hund.",
        "ihr",
        "sein",
        "ihre",
        0
      ],
      [
        "Wir haben ein Haus. Das ist ___ Haus.",
        "unser",
        "euer",
        "ihre",
        1
      ],
      [
        "Kinder, ist das ___ Wohnung?",
        "eure",
        "euer",
        "euren",
        1
      ],
      [
        "Herr Meier, wie ist ___ Name?",
        "Ihr",
        "Dein",
        "Ihre",
        1
      ],
      [
        "Ich sehe ___ Vater. (ich)",
        "meinen",
        "mein",
        "meinem",
        2
      ],
      [
        "Ich fahre mit ___ Mutter. (ich)",
        "meiner",
        "meine",
        "meinen",
        2
      ],
      [
        "Das sind ___ Eltern. (wir)",
        "unsere",
        "unser",
        "unseren",
        2
      ]
    ]
  ],
  [
    "Negation: nicht und kein",
    "Negation: nicht and kein",
    "Negation: nicht und kein",
    "नकार: nicht और kein",
    "નકાર: nicht અને kein",
    [
      [
        "kein",
        "Use kein to negate a noun with an indefinite article or no article. Its endings follow the ein pattern; plural keine.",
        "Kein verneint Nomen mit unbestimmtem oder ohne Artikel. Die Endungen folgen dem ein-Muster; Plural keine.",
        "अनिश्चित आर्टिकल वाली या बिना आर्टिकल की संज्ञा को नकारने के लिए kein उपयोग करें। इसके प्रत्यय ein जैसे हैं; बहुवचन keine।",
        "અનિશ્ચિત આર્ટિકલવાળા અથવા આર્ટિકલ વિનાના નામનો નકાર kein વડે થાય છે. પ્રત્યયો ein જેવા છે; બહુવચન keine.",
        "Ich habe kein Auto. Ich kaufe keinen Kaffee. Wir haben keine Kinder.",
        "Ich habe nicht Auto.",
        "Ich habe kein Auto."
      ],
      [
        "nicht",
        "Use nicht to negate verbs, adjectives, adverbs, definite nouns or specific phrases. It often stands before the element negated.",
        "Nicht verneint Verben, Adjektive, Adverbien, bestimmte Nomen oder Satzteile. Es steht oft direkt vor dem verneinten Teil.",
        "nicht से क्रिया, विशेषण, क्रियाविशेषण, निश्चित संज्ञा या वाक्यांश का नकार करें। यह अक्सर नकारे जाने वाले भाग से पहले आता है।",
        "nicht વડે ક્રિયાપદ, વિશેષણ, ક્રિયાવિશેષણ, નિશ્ચિત નામ અથવા વાક્યખંડનો નકાર કરો. ઘણી વાર તે નકારાતા ભાગની પહેલાં આવે છે.",
        "Ich komme nicht. Das ist nicht teuer. Ich wohne nicht in Berlin.",
        "Das ist kein teuer.",
        "Das ist nicht teuer."
      ],
      [
        "Satzklammer und Antwort",
        "With a modal or separable verb, nicht normally precedes the final verb part when negating the action. Doch contradicts a negative question or statement.",
        "Bei Modalverben und trennbaren Verben steht nicht bei Verneinung der Handlung meist vor dem letzten Verbteil. Doch widerspricht einer negativen Frage oder Aussage.",
        "मोडल या अलग होने वाली क्रिया में क्रिया का नकार करने पर nicht आम तौर पर अंतिम क्रिया भाग से पहले आता है। doch नकारात्मक प्रश्न या कथन का विरोध करता है।",
        "મોડલ કે છૂટા પડતા ક્રિયાપદમાં ક્રિયાનો નકાર કરવા nicht સામાન્ય રીતે અંતિમ ભાગ પહેલાં આવે છે. doch નકારાત્મક પ્રશ્ન કે વિધાનનો વિરોધ કરે છે.",
        "Ich kann nicht kommen. Ich rufe nicht an. Kommst du nicht? Doch, ich komme.",
        "Ich kann kommen nicht.",
        "Ich kann nicht kommen."
      ]
    ],
    [
      [
        "Ich habe ___ Auto.",
        "kein",
        "keine",
        "nicht",
        0
      ],
      [
        "Er kauft Tee, aber ___ Kaffee.",
        "keinen",
        "kein",
        "keine",
        0
      ],
      [
        "Wir haben ___ Kinder.",
        "keine",
        "kein",
        "nicht",
        0
      ],
      [
        "Das ist ___ teuer.",
        "nicht",
        "kein",
        "keine",
        1
      ],
      [
        "Ich wohne ___ in Berlin.",
        "nicht",
        "kein",
        "keinen",
        1
      ],
      [
        "Sie kommt heute ___.",
        "nicht",
        "kein",
        "keine",
        1
      ],
      [
        "Ich kann ___ kommen.",
        "nicht",
        "kein",
        "keinen",
        2
      ],
      [
        "Er ruft heute ___ an.",
        "nicht",
        "kein",
        "keine",
        2
      ],
      [
        "Kommst du nicht? — ___, ich komme.",
        "Doch",
        "Nein",
        "Kein",
        2
      ],
      [
        "Das ist ___ meine Tasche.",
        "nicht",
        "kein",
        "keine",
        1
      ]
    ]
  ],
  [
    "Modalverben und Imperativ",
    "Modal verbs and imperatives",
    "Modalverben und Imperativ",
    "मोडल क्रियाएँ और आज्ञार्थ",
    "મોડલ ક્રિયાપદો અને આજ્ઞાર્થ",
    [
      [
        "Modalverben",
        "Können = ability, müssen = necessity, wollen = intention, dürfen = permission, sollen = expectation, mögen = liking; möchten expresses a polite wish.",
        "Können = Fähigkeit, müssen = Notwendigkeit, wollen = Absicht, dürfen = Erlaubnis, sollen = Auftrag, mögen = Vorliebe; möchten ist ein höflicher Wunsch.",
        "können क्षमता, müssen आवश्यकता, wollen इरादा, dürfen अनुमति, sollen अपेक्षा, mögen पसंद; möchten विनम्र इच्छा है।",
        "können ક્ષમતા, müssen જરૂરિયાત, wollen ઇરાદો, dürfen પરવાનગી, sollen અપેક્ષા, mögen પસંદગી; möchten નમ્ર ઇચ્છા દર્શાવે છે.",
        "Ich kann schwimmen. Du musst lernen. Ich möchte einen Tee.",
        "Ich möchte einen Tee haben kann.",
        "Ich möchte einen Tee haben."
      ],
      [
        "Modalverb + Infinitiv",
        "Conjugate the modal in position two and use the infinitive at the end. Examples: ich kann, du kannst, er kann; ich muss, du musst, er muss.",
        "Konjugiere das Modalverb an Position zwei; der Infinitiv steht am Ende. Beispiele: ich kann, du kannst, er kann; ich muss, du musst, er muss.",
        "मोडल क्रिया का सही रूप दूसरे स्थान पर और मूल क्रिया अंत में रखें। ich kann, du kannst, er kann; ich muss, du musst, er muss।",
        "મોડલ ક્રિયાનું યોગ્ય રૂપ બીજા સ્થાને અને મૂળ ક્રિયા અંતે મૂકો. ich kann, du kannst, er kann; ich muss, du musst, er muss.",
        "Ich muss heute arbeiten. Kannst du mir helfen?",
        "Ich muss heute arbeite.",
        "Ich muss heute arbeiten."
      ],
      [
        "Imperativ",
        "Informal singular often uses the stem (komm!), informal plural uses the ihr verb without ihr (kommt!), and polite requests use verb + Sie (kommen Sie!). Bitte softens requests.",
        "Du-Form oft mit Stamm (komm!), ihr-Form ohne ihr (kommt!), höflich Verb + Sie (kommen Sie!). Bitte macht Bitten höflicher.",
        "अनौपचारिक एकवचन में अक्सर मूल रूप komm!, बहुवचन kommt!, औपचारिक में क्रिया + Sie: kommen Sie! Bitte अनुरोध को विनम्र बनाता है।",
        "અનૌપચારિક એકવચનમાં ઘણી વાર મૂળ komm!, બહુવચનમાં kommt!, ઔપચારિકમાં ક્રિયા + Sie: kommen Sie! Bitte વિનંતીને નમ્ર બનાવે છે.",
        "Komm bitte! Kommt bitte! Öffnen Sie bitte das Fenster!",
        "Bitte Sie öffnen das Fenster!",
        "Öffnen Sie bitte das Fenster!"
      ]
    ],
    [
      [
        "Ich ___ schwimmen. (können)",
        "kann",
        "kannst",
        "können",
        1
      ],
      [
        "Du ___ lernen. (müssen)",
        "musst",
        "muss",
        "müssen",
        1
      ],
      [
        "Ich ___ einen Tee, bitte.",
        "möchte",
        "möchtest",
        "möchten",
        0
      ],
      [
        "___ ich hier parken? (dürfen)",
        "Darf",
        "Darfst",
        "Dürfen",
        0
      ],
      [
        "Wir ___ morgen kommen. (wollen)",
        "wollen",
        "will",
        "willst",
        0
      ],
      [
        "Er kann gut ___.",
        "kochen",
        "kocht",
        "koche",
        1
      ],
      [
        "Kannst du mir ___?",
        "helfen",
        "hilfst",
        "hilft",
        1
      ],
      [
        "Tom, ___ bitte hierher! (kommen)",
        "komm",
        "kommt",
        "kommen",
        2
      ],
      [
        "Kinder, ___ bitte leise! (sein)",
        "seid",
        "sei",
        "sind",
        2
      ],
      [
        "Herr Klein, ___ Sie bitte! (warten)",
        "warten",
        "wartet",
        "warte",
        2
      ]
    ]
  ],
  [
    "Präpositionen und trennbare Verben",
    "Prepositions and separable verbs",
    "Präpositionen und trennbare Verben",
    "पूर्वसर्ग और अलग होने वाली क्रियाएँ",
    "પૂર્વપ્રત્યયો અને છૂટા પડતા ક્રિયાપદો",
    [
      [
        "Ort und Richtung",
        "With two-way prepositions such as in, an and auf, location (wo?) takes dative; destination (wohin?) takes accusative. In dem = im; in das = ins. Movement within a location still takes dative; entering a new location takes accusative.",
        "Bei Wechselpräpositionen wie in, an und auf steht der Ort (wo?) im Dativ, das Ziel (wohin?) im Akkusativ. In dem = im; in das = ins. Bewegung innerhalb eines Ortes steht im Dativ; Bewegung zu einem neuen Ziel im Akkusativ.",
        "in, an, auf जैसे द्वि-कारक पूर्वसर्ग में स्थान (wo?) के लिए Dativ और गंतव्य (wohin?) के लिए Akkusativ आता है। in dem = im; in das = ins। किसी स्थान के भीतर चलने पर भी Dativ आता है; नए स्थान में प्रवेश करने पर Akkusativ।",
        "in, an, auf જેવા બે-વિભક્તિના પૂર્વપ્રત્યયોમાં સ્થળ (wo?) માટે Dativ અને ગંતવ્ય (wohin?) માટે Akkusativ આવે છે. in dem = im; in das = ins. કોઈ સ્થળની અંદર ગતિ માટે પણ Dativ છે; નવા સ્થળે પ્રવેશ માટે Akkusativ.",
        "Ich bin in der Schule. Ich gehe in die Schule. Das Buch liegt auf dem Tisch. Ich laufe im Park. Ich laufe in den Park.",
        "Ich bin in die Schule.",
        "Ich bin in der Schule."
      ],
      [
        "Zeit und Richtung",
        "Use um for clock times, am for days/dates, im for months/seasons; nach for most cities and countries without articles, aus for origin, zu for people or destinations.",
        "Um steht bei Uhrzeiten, am bei Tagen/Daten, im bei Monaten/Jahreszeiten; nach bei Städten und meist Ländern ohne Artikel, aus bei Herkunft, zu bei Personen oder Zielen.",
        "घड़ी के समय के लिए um, दिन/तारीख के लिए am, महीने/ऋतु के लिए im; शहर और बिना आर्टिकल वाले अधिकांश देशों के लिए nach, मूल स्थान के लिए aus, व्यक्ति या गंतव्य के लिए zu।",
        "ઘડિયાળના સમય માટે um, દિવસ/તારીખ માટે am, મહિના/ઋતુ માટે im; શહેરો અને આર્ટિકલ વિનાના મોટા ભાગના દેશો માટે nach, મૂળ સ્થળ માટે aus, વ્યક્તિ કે ગંતવ્ય માટે zu.",
        "um 8 Uhr · am Montag · im Mai · nach Berlin · aus Indien · zum Arzt",
        "am 8 Uhr",
        "um 8 Uhr"
      ],
      [
        "Trennbare Verben",
        "In a main statement the prefix of a separable verb moves to the end. With a modal, the infinitive stays together at the end.",
        "Im Hauptsatz steht die Vorsilbe eines trennbaren Verbs am Ende. Mit Modalverb bleibt der Infinitiv am Ende zusammen.",
        "मुख्य वाक्य में अलग होने वाली क्रिया का उपसर्ग अंत में जाता है। मोडल क्रिया के साथ पूरा मूल रूप अंत में रहता है।",
        "મુખ્ય વાક્યમાં છૂટા પડતા ક્રિયાપદનો ઉપસર્ગ અંતે જાય છે. મોડલ ક્રિયા સાથે સંપૂર્ણ મૂળ રૂપ અંતે રહે છે.",
        "Ich stehe auf. Er ruft an. Wir kaufen ein. Ich muss früh aufstehen.",
        "Ich aufstehe früh.",
        "Ich stehe früh auf."
      ]
    ],
    [
      [
        "Ich bin ___ Schule.",
        "in der",
        "in die",
        "in den",
        0
      ],
      [
        "Ich gehe ___ Schule.",
        "in die",
        "in der",
        "in dem",
        0
      ],
      [
        "Das Buch liegt auf ___ Tisch.",
        "dem",
        "den",
        "der",
        0
      ],
      [
        "Ich lege das Buch auf ___ Tisch.",
        "den",
        "dem",
        "der",
        0
      ],
      [
        "Der Kurs beginnt ___ 9 Uhr.",
        "um",
        "am",
        "im",
        1
      ],
      [
        "Wir treffen uns ___ Montag.",
        "am",
        "um",
        "im",
        1
      ],
      [
        "Ich bin in Hamburg und fahre morgen ___ Berlin. (Ziel)",
        "nach",
        "aus",
        "bei",
        1
      ],
      [
        "Ich stehe um 7 Uhr ___.",
        "auf",
        "an",
        "ein",
        2
      ],
      [
        "Er ruft seine Mutter ___.",
        "an",
        "aus",
        "ein",
        2
      ],
      [
        "Ich muss früh ___.",
        "aufstehen",
        "stehe auf",
        "aufstehe",
        2
      ]
    ]
  ],
  [
    "Perfekt und Konjunktionen",
    "Past tense and simple conjunctions",
    "Perfekt und Konjunktionen",
    "भूतकाल और संयोजक",
    "ભૂતકાળ અને સંયોજકો",
    [
      [
        "Perfekt mit haben",
        "Use the present form of haben and a past participle at the end for most verbs. Regular: ge- + stem + -t; many irregular participles end in -en. Verbs ending in -ieren and inseparable prefixes such as be- have no added ge-.",
        "Die meisten Verben bilden das Perfekt mit haben und Partizip II am Ende. Regelmäßig: ge- + Stamm + -t; viele unregelmäßige Formen enden auf -en. Bei -ieren und untrennbaren Vorsilben wie be- entfällt ge-.",
        "अधिकांश क्रियाओं में haben का वर्तमान रूप और अंत में Partizip II आता है। नियमित रूप ge- + धातु + -t; कई अनियमित रूप -en पर समाप्त होते हैं। -ieren और be- जैसे अविभाज्य उपसर्ग में ge- नहीं लगता।",
        "મોટા ભાગનાં ક્રિયાપદો માટે habenનું વર્તમાન રૂપ અને અંતે Partizip II આવે છે. નિયમિત: ge- + મૂળ + -t; ઘણા અનિયમિત રૂપ -en પર પૂરા થાય છે. -ieren અને be- જેવા અવિભાજ્ય ઉપસર્ગ સાથે ge- નથી.",
        "Ich habe gelernt. Er hat gelesen. Wir haben telefoniert. Sie hat bezahlt.",
        "Ich habe ge telefoniert.",
        "Ich habe telefoniert."
      ],
      [
        "Perfekt mit sein",
        "Use sein with common intransitive movement or change-of-state verbs and bleiben: gegangen, gekommen, gefahren, aufgestanden, geblieben. Separable participles insert ge between prefix and stem. In everyday past statements war and hatte are also common.",
        "Sein steht bei vielen intransitiven Bewegungs- oder Zustandswechselverben sowie bleiben: gegangen, gekommen, gefahren, aufgestanden, geblieben. Bei trennbaren Verben steht ge zwischen Vorsilbe und Stamm. War und hatte sind im Alltag häufig.",
        "कई अकर्मक गति या अवस्था परिवर्तन वाली क्रियाओं और bleiben के साथ sein आता है: gegangen, gekommen, gefahren, aufgestanden, geblieben। अलग क्रिया में ge उपसर्ग और धातु के बीच आता है। war और hatte भी आम हैं।",
        "ઘણા અકર્મક ગતિ કે સ્થિતિ બદલતા ક્રિયાપદો અને bleiben સાથે sein આવે છે: gegangen, gekommen, gefahren, aufgestanden, geblieben. છૂટા પડતા ક્રિયાપદમાં ge ઉપસર્ગ અને મૂળ વચ્ચે આવે છે. war અને hatte પણ સામાન્ય છે.",
        "Ich bin nach Hause gegangen. Sie ist früh aufgestanden. Ich war müde.",
        "Ich habe nach Hause gegangen.",
        "Ich bin nach Hause gegangen."
      ],
      [
        "und / aber / oder / denn",
        "These conjunctions connect main clauses without changing the normal verb-second order. Denn gives a reason. Und adds, aber contrasts, oder offers alternatives.",
        "Diese Konjunktionen verbinden Hauptsätze ohne Änderung der Verbzweitstellung. Denn begründet, und ergänzt, aber stellt einen Gegensatz her, oder bietet Alternativen.",
        "ये संयोजक मुख्य वाक्यों को जोड़ते हैं और क्रिया का दूसरा स्थान नहीं बदलते। denn कारण, und जोड़, aber विरोध, oder विकल्प बताता है।",
        "આ સંયોજકો મુખ્ય વાક્યો જોડે છે અને ક્રિયાપદનું બીજું સ્થાન બદલતા નથી. denn કારણ, und ઉમેરો, aber વિરોધ અને oder વિકલ્પ દર્શાવે છે.",
        "Ich lerne Deutsch, denn ich wohne in Deutschland. Ich bin müde, aber ich arbeite.",
        "Ich lerne Deutsch, denn ich in Deutschland wohne.",
        "Ich lerne Deutsch, denn ich wohne in Deutschland."
      ]
    ],
    [
      [
        "Ich habe Deutsch ___.",
        "gelernt",
        "lernen",
        "lernt",
        0
      ],
      [
        "Er hat ein Buch ___.",
        "gelesen",
        "geleset",
        "lesen",
        0
      ],
      [
        "Wir haben ___. (telefonieren)",
        "telefoniert",
        "getelefoniert",
        "telefonieren",
        0
      ],
      [
        "Sie hat die Rechnung ___.",
        "bezahlt",
        "gebezahlt",
        "bezahlen",
        0
      ],
      [
        "Ich ___ nach Hause gegangen.",
        "bin",
        "habe",
        "hat",
        1
      ],
      [
        "Er ist früh ___.",
        "aufgestanden",
        "geaufstanden",
        "aufstehen",
        1
      ],
      [
        "Wir ___ in Berlin geblieben.",
        "sind",
        "haben",
        "seid",
        1
      ],
      [
        "Gestern ___ ich müde. (sein, Präteritum)",
        "war",
        "bin",
        "waren",
        1
      ],
      [
        "Welches Wort zeigt einen Gegensatz? Ich bin müde, ___ ich arbeite weiter.",
        "aber",
        "oder",
        "denn",
        2
      ],
      [
        "Ich lerne Deutsch, denn ___.",
        "ich wohne in Deutschland",
        "ich in Deutschland wohne",
        "wohne ich in Deutschland",
        2
      ]
    ]
  ]
];
