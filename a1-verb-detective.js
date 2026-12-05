(() => {
const clues=[
  {
    "before": "Ich ",
    "after": " einen Kaffee vor der Fahrt.",
    "answer": "trinke",
    "choices": [
      "trinke",
      "trinkst",
      "trinkt"
    ],
    "task": "Anna says: I drink a coffee before the journey.",
    "hint": "With ich, trinken becomes trinke.",
    "group": "Normal verb",
    "meaning": "to drink",
    "i18n": {
      "de": {
        "task": "Anna spricht: ein Kaffee vor der Fahrt. (trinken)",
        "hint": "Bei ich heißt es trinke.",
        "meaning": "trinken"
      },
      "hi": {
        "task": "अन्ना कहती है: मैं यात्रा से पहले कॉफ़ी पीती हूँ।",
        "hint": "ich के साथ trinken का रूप trinke है।",
        "meaning": "पीना"
      },
      "gu": {
        "task": "અન્ના કહે છે: હું મુસાફરી પહેલાં કોફી પીઉં છું.",
        "hint": "ich સાથે trinken નું રૂપ trinke છે.",
        "meaning": "પીવું"
      }
    }
  },
  {
    "before": "Du ",
    "after": " ein Ticket online.",
    "answer": "kaufst",
    "choices": [
      "kaufe",
      "kaufst",
      "kaufen"
    ],
    "task": "Say to Anna: You buy a ticket online.",
    "hint": "With du, kaufen becomes kaufst.",
    "group": "Normal verb",
    "meaning": "to buy",
    "i18n": {
      "de": {
        "task": "Zu Anna: ein Ticket online. (kaufen)",
        "hint": "Bei du heißt es kaufst.",
        "meaning": "kaufen"
      },
      "hi": {
        "task": "अन्ना से कहें: तुम ऑनलाइन टिकट खरीदती हो।",
        "hint": "du के साथ kaufen का रूप kaufst है।",
        "meaning": "खरीदना"
      },
      "gu": {
        "task": "અન્નાને કહો: તું ઑનલાઇન ટિકિટ ખરીદે છે.",
        "hint": "du સાથે kaufen નું રૂપ kaufst છે.",
        "meaning": "ખરીદવું"
      }
    }
  },
  {
    "before": "Am Bahnhof ",
    "after": " sie sich.",
    "answer": "treffen",
    "choices": [
      "treffe",
      "treffen",
      "trifft"
    ],
    "task": "At the station, the two friends meet each other.",
    "hint": "Sie (they) takes treffen. Sich treffen means to meet each other.",
    "group": "Strong verb",
    "meaning": "to meet each other",
    "i18n": {
      "de": {
        "task": "Am Bahnhof: Anna und ihre Freundin sehen sich wieder. (sich treffen)",
        "hint": "Bei sie (Plural) heißt es treffen. Sich treffen bedeutet einander treffen.",
        "meaning": "sich treffen"
      },
      "hi": {
        "task": "स्टेशन पर दोनों सहेलियाँ एक-दूसरे से मिलती हैं।",
        "hint": "sie (बहुवचन) के साथ treffen आता है। sich treffen का अर्थ है एक-दूसरे से मिलना।",
        "meaning": "एक-दूसरे से मिलना"
      },
      "gu": {
        "task": "સ્ટેશને બંને મિત્રો એકબીજાને મળે છે.",
        "hint": "sie (બહુવચન) સાથે treffen આવે છે. sich treffen એટલે એકબીજાને મળવું.",
        "meaning": "એકબીજાને મળવું"
      }
    }
  },
  {
    "before": "Anna ",
    "after": " den Zug auf der Anzeige.",
    "answer": "sieht",
    "choices": [
      "sieht",
      "sehen",
      "seht"
    ],
    "task": "Anna sees the train on the departure board.",
    "hint": "sehen changes e → ie with er/sie/es.",
    "group": "Strong verb",
    "meaning": "to see",
    "i18n": {
      "de": {
        "task": "Auf der Anzeige: Annas Zug. (sehen)",
        "hint": "Bei sehen wird e zu ie mit er/sie/es.",
        "meaning": "sehen"
      },
      "hi": {
        "task": "अन्ना डिस्प्ले पर ट्रेन देखती है।",
        "hint": "sehen में er/sie/es के साथ e बदलकर ie हो जाता है।",
        "meaning": "देखना"
      },
      "gu": {
        "task": "અન્ના ડિસ્પ્લે પર ટ્રેન જુએ છે.",
        "hint": "sehen માં er/sie/es સાથે e બદલાઈને ie થાય છે.",
        "meaning": "જોવું"
      }
    }
  },
  {
    "before": "Wir ",
    "after": " am Gleis auf den Zug.",
    "answer": "warten",
    "choices": [
      "wartest",
      "wartet",
      "warten"
    ],
    "task": "Anna and her friend say: We wait for the train at the platform.",
    "hint": "With wir, use warten.",
    "group": "T-D verb",
    "meaning": "to wait",
    "i18n": {
      "de": {
        "task": "Anna und ihre Freundin sprechen: am Gleis auf den Zug. (warten)",
        "hint": "Bei wir heißt es warten.",
        "meaning": "warten"
      },
      "hi": {
        "task": "अन्ना और उसकी सहेली कहती हैं: हम प्लेटफ़ॉर्म पर ट्रेन का इंतज़ार करती हैं।",
        "hint": "wir के साथ warten का रूप warten है।",
        "meaning": "इंतज़ार करना"
      },
      "gu": {
        "task": "અન્ના અને તેની મિત્ર કહે છે: અમે પ્લેટફોર્મ પર ટ્રેનની રાહ જોઈએ છીએ.",
        "hint": "wir સાથે warten નું રૂપ warten છે.",
        "meaning": "રાહ જોવી"
      }
    }
  },
  {
    "before": "Der Zug ",
    "after": " am Bahnhof an.",
    "answer": "kommt",
    "choices": [
      "kommen",
      "kommst",
      "kommt"
    ],
    "task": "The train arrives at the station.",
    "hint": "Der Zug = er. Ankommen is separable: kommt … an.",
    "group": "Normal verb",
    "meaning": "to arrive",
    "i18n": {
      "de": {
        "task": "Der Zug erreicht den Bahnhof. (ankommen)",
        "hint": "Der Zug = er. Ankommen ist trennbar: kommt … an.",
        "meaning": "ankommen"
      },
      "hi": {
        "task": "ट्रेन स्टेशन पर पहुँचती है।",
        "hint": "Der Zug = er: kommt … an।",
        "meaning": "पहुँचना"
      },
      "gu": {
        "task": "ટ્રેન સ્ટેશને પહોંચે છે.",
        "hint": "Der Zug = er: kommt … an.",
        "meaning": "પહોંચવું"
      }
    }
  },
  {
    "before": "Ihre Freundin ",
    "after": " den Koffer.",
    "answer": "zieht",
    "choices": [
      "ziehe",
      "ziehen",
      "zieht"
    ],
    "task": "Her friend pulls the suitcase.",
    "hint": "With er/sie/es, ziehen becomes zieht.",
    "group": "Normal verb",
    "meaning": "to pull",
    "i18n": {
      "de": {
        "task": "Ihre Freundin bewegt den Rollkoffer. (ziehen)",
        "hint": "Bei er/sie/es heißt es zieht.",
        "meaning": "ziehen"
      },
      "hi": {
        "task": "उसकी सहेली सूटकेस खींचती है।",
        "hint": "sie के साथ ziehen का रूप zieht है।",
        "meaning": "खींचना"
      },
      "gu": {
        "task": "તેની મિત્ર પૈડાવાળી સૂટકેસ ખેંચે છે.",
        "hint": "sie સાથે ziehen નું રૂપ zieht છે.",
        "meaning": "ખેંચવું"
      }
    }
  },
  {
    "before": "Du ",
    "after": " deiner Freundin mit der Tasche.",
    "answer": "hilfst",
    "choices": [
      "helfe",
      "hilfst",
      "helfen"
    ],
    "task": "Say to Anna: You help your friend with the bag.",
    "hint": "With du, helfen changes e to i: hilfst.",
    "group": "Strong verb",
    "meaning": "to help",
    "i18n": {
      "de": {
        "task": "Zu Anna: Deine Freundin braucht Hilfe. (helfen)",
        "hint": "Bei du heißt es hilfst (e → i).",
        "meaning": "helfen"
      },
      "hi": {
        "task": "अन्ना से कहें: तुम अपनी सहेली की बैग के साथ मदद करती हो।",
        "hint": "du के साथ helfen का रूप hilfst है।",
        "meaning": "मदद करना"
      },
      "gu": {
        "task": "અન્નાને કહો: તું બેગ સાથે તારી મિત્રને મદદ કરે છે.",
        "hint": "du સાથે helfen નું રૂપ hilfst છે.",
        "meaning": "મદદ કરવી"
      }
    }
  },
  {
    "before": "Ich ",
    "after": " mein ausgedrucktes Ticket in der Tasche.",
    "answer": "finde",
    "choices": [
      "finde",
      "findet",
      "finden"
    ],
    "task": "Anna says: I find my printed ticket in my bag.",
    "hint": "With ich, finden becomes finde.",
    "group": "T-D verb",
    "meaning": "to find",
    "i18n": {
      "de": {
        "task": "Anna spricht: das ausgedruckte Ticket in ihrer Tasche. (finden)",
        "hint": "Bei ich heißt es finde.",
        "meaning": "finden"
      },
      "hi": {
        "task": "अन्ना कहती है: मुझे अपना प्रिंट किया हुआ टिकट बैग में मिलता है।",
        "hint": "ich के साथ finden का रूप finde है।",
        "meaning": "ढूँढना"
      },
      "gu": {
        "task": "અન્ના કહે છે: મને મારી છાપેલી ટિકિટ બેગમાં મળે છે.",
        "hint": "ich સાથે finden નું રૂપ finde છે.",
        "meaning": "શોધવું"
      }
    }
  },
  {
    "before": "Am Abend ",
    "after": " ihr nach Hause.",
    "answer": "fahrt",
    "choices": [
      "fahrt",
      "fährst",
      "fährt"
    ],
    "task": "Say to Anna and her friend: In the evening, you both travel home.",
    "hint": "With ihr, fahren becomes fahrt (no vowel change).",
    "group": "Strong verb",
    "meaning": "to travel",
    "i18n": {
      "de": {
        "task": "Zu Anna und ihrer Freundin: am Abend nach Hause. (fahren)",
        "hint": "Bei ihr heißt es fahrt, ohne Vokalwechsel.",
        "meaning": "fahren"
      },
      "hi": {
        "task": "अन्ना और उसकी सहेली से कहें: शाम को तुम दोनों घर जाती हो।",
        "hint": "ihr के साथ fahren का रूप fahrt है।",
        "meaning": "वाहन से जाना"
      },
      "gu": {
        "task": "અન્ના અને તેની મિત્રને કહો: સાંજે તમે બંને ઘરે જાઓ છો.",
        "hint": "ihr સાથે fahren નું રૂપ fahrt છે.",
        "meaning": "વાહનમાં જવું"
      }
    }
  }
];
const start=document.getElementById("game-start"),play=document.getElementById("game-play"),results=document.getElementById("game-results");
const options=document.getElementById("game-options"),feedback=document.getElementById("game-feedback");
let index=0,score=0,missed=[],previousCorrectSlot=-1;

const translations={"en":["Clue","of","Score","CLUE","Standard endings","Stem vowel change","Extra -e- (t/d)","The station trail continues…","The missing ticket!","Case solved!","Correct!","The correct form is","points","Keep going","Next clue","Solve the case","Excellent detective work!","Good practice!","You found the missing ticket.","Review","first-try answers correct."],"de":["Hinweis","von","Punkte","HINWEIS","Normale Präsensendungen","Vokalwechsel","Zusätzliches -e- (t/d)","Die Spur am Bahnhof geht weiter…","Das verschwundene Ticket!","Fall gelöst!","Richtig!","Die richtige Form ist","Punkte","Weiter so","Nächster Hinweis","Fall lösen","Sehr gute Detektivarbeit!","Gut geübt!","Du hast das verschwundene Ticket gefunden.","Üben","Antworten beim ersten Versuch richtig."],"hi":["सुराग","/","अंक","सुराग","सामान्य वर्तमानकाल प्रत्यय","मूल स्वर परिवर्तन","अतिरिक्त -e- (t/d)","स्टेशन पर तलाश जारी है…","गुम हुआ टिकट!","रहस्य सुलझ गया!","सही!","सही रूप है","अंक","अभ्यास जारी रखें","अगला सुराग","रहस्य सुलझाएँ","बहुत अच्छी जासूसी!","अच्छा अभ्यास!","आपने गुम हुआ टिकट ढूँढ लिया।","अभ्यास","उत्तर पहले प्रयास में सही।"],"gu":["સુરાગ","/","ગુણ","સુરાગ","સામાન્ય વર્તમાનકાળ પ્રત્યયો","મૂળ સ્વર બદલાય છે","વધારાનું -e- (t/d)","સ્ટેશન પર શોધ ચાલુ છે…","ગુમ થયેલી ટિકિટ!","રહસ્ય ઉકેલાયું!","સાચું!","સાચું રૂપ છે","ગુણ","અભ્યાસ ચાલુ રાખો","આગળનો સુરાગ","રહસ્ય ઉકેલો","ખૂબ સરસ તપાસ!","સારો અભ્યાસ!","તમે ગુમ થયેલી ટિકિટ શોધી કાઢી.","અભ્યાસ","જવાબ પ્રથમ પ્રયાસમાં સાચા."]};
const language=()=>Object.hasOwn(translations,document.documentElement.lang)?document.documentElement.lang:"en";
const t=()=>translations[language()];
const phrase=(q,k)=>q.i18n[language()]?.[k]||q[k];
let answered=null;
function updateLabels(){
 const q=clues[index],u=t();
 document.getElementById("round-label").textContent=u[0]+" "+(index+1)+" "+u[1]+" "+clues.length;
 document.getElementById("score-label").textContent=u[2]+": "+score+"/"+(clues.length*10);
 document.getElementById("scene-label").textContent=u[3]+" · "+u[q.group==="Strong verb"?5:q.group==="T-D verb"?6:4];
 document.getElementById("scene-line").textContent=index===8?u[8]:index===9?u[9]:u[7];
 document.getElementById("task-text").textContent=phrase(q,"task");
 document.getElementById("hint-text").textContent=phrase(q,"hint");
 if(answered!==null){
 feedback.textContent=(answered?u[10]+" ":u[11]+" “"+q.answer+"”. ")+phrase(q,"hint")+" (“"+q.answer+"” = "+phrase(q,"meaning")+")";
 document.getElementById("turn-score").textContent=answered?"+10 "+u[12]:u[13];
 document.getElementById("next-button").textContent=(index===clues.length-1?u[15]:u[14])+" →";
 }
}
function updateResult(){
 const u=t(),pct=Math.round(score/(clues.length*10)*100);
 document.getElementById("final-score").textContent=score+"/"+(clues.length*10);
 document.getElementById("result-title").textContent=pct===100?u[9]:pct>=70?u[16]:u[17];
 document.getElementById("result-message").textContent=u[18]+" "+score/10+" / "+clues.length+" "+u[20];
 const list=document.getElementById("game-review");list.replaceChildren();missed.forEach(m=>{const li=document.createElement("li");li.textContent=u[0]+" "+m.number+" · "+m.answer+" — "+phrase(clues[m.number-1],"meaning");list.append(li)});
}
document.getElementById("hallo-global-language")?.addEventListener("change",()=>{if(!play.hidden)updateLabels();if(!results.hidden)updateResult();});

async function loadStationArtwork(){
 const phone=window.matchMedia("(max-width:560px)");
 const load=async()=>{
  const path=phone.matches?"assets/verb-detective-phone.png.b64":"assets/verb-detective-desktop.png.b64";
  try{const response=await fetch(path);if(!response.ok)return;const encoded=await response.text();const binary=atob(encoded.trim());const bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);const imageUrl=URL.createObjectURL(new Blob([bytes],{type:"image/png"}));document.body.style.setProperty("--station-image",'url("'+imageUrl+'")')}catch(error){/* Keep the gradient background if artwork cannot load. */}
 };
 await load();
 if(phone.addEventListener)phone.addEventListener("change",load);
}
loadStationArtwork();
function shuffleChoices(choices,correctAnswer,previousSlot){
 let ordered,correctSlot;
 do{ordered=[...choices];for(let i=ordered.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ordered[i],ordered[j]]=[ordered[j],ordered[i]]}correctSlot=ordered.indexOf(correctAnswer)}while(correctSlot===previousSlot);
 return{ordered,correctSlot}
}
function say(text){if(!("speechSynthesis"in window)||!("SpeechSynthesisUtterance"in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="de-DE";const v=window.speechSynthesis.getVoices().find(x=>x.lang.toLowerCase().startsWith("de"));if(v)u.voice=v;window.speechSynthesis.speak(u)}
function sentence(q,filled){const p=document.getElementById("sentence-text");p.replaceChildren();p.append(document.createTextNode(q.before));if(filled){const strong=document.createElement("strong");strong.textContent=q.answer;p.append(strong)}else p.append(document.createTextNode("___"));p.append(document.createTextNode(q.after))}
function render(){
 answered=null;
 const q=clues[index];
 start.hidden=index!==0;
 const photo=document.getElementById("detective-photo");photo.hidden=true;photo.onload=()=>{photo.hidden=false};photo.onerror=()=>{photo.hidden=true};photo.src="assets/verb-detective-scenes/question-"+String(index+1).padStart(2,"0")+".webp";
 document.getElementById("listen-button").hidden=true;
 const shuffled=shuffleChoices(q.choices,q.answer,previousCorrectSlot);q.displayChoices=shuffled.ordered;q.displayAnswer=shuffled.correctSlot;previousCorrectSlot=q.displayAnswer;document.getElementById("round-label").textContent="Clue "+(index+1)+" of "+clues.length;
 document.getElementById("score-label").textContent="Score: "+score;
 const pct=Math.round(index/clues.length*100);document.getElementById("progress-fill").style.width=pct+"%";document.querySelector(".game-progress-track").setAttribute("aria-valuenow",String(pct));
 document.getElementById("scene-label").textContent="CLUE · "+q.group.toUpperCase();
 document.getElementById("scene-line").textContent="The station trail continues…";
 document.getElementById("task-text").textContent=q.task;
 sentence(q,false);
 const hint=document.getElementById("hint-text");hint.textContent=q.hint;hint.hidden=true;
 document.getElementById("hint-button").hidden=false;document.getElementById("game-actions").hidden=true;feedback.hidden=true;feedback.className="game-feedback";options.replaceChildren();
 q.displayChoices.forEach((choice,i)=>{const b=document.createElement("button");b.type="button";b.className="game-choice";b.textContent=choice;b.addEventListener("click",()=>choose(i));b.lang="de";b.setAttribute("translate","no");options.append(b)});
 updateLabels();
}
function choose(choice){
 if(answered!==null)return;
 const q=clues[index],buttons=[...options.children],correct=choice===q.displayAnswer;
 buttons.forEach((b,i)=>{b.disabled=true;if(i===q.displayAnswer)b.classList.add("is-correct");else if(i===choice)b.classList.add("is-wrong")});
 if(correct)score+=10;else missed.push({number:index+1,answer:q.before+q.answer+q.after,verb:q.answer,meaning:q.meaning});
 sentence(q,true);
 feedback.hidden=false;feedback.className="game-feedback"+(correct?"":" is-wrong");feedback.textContent=(correct?"Correct! ":"The correct form is “"+q.answer+"”. ")+q.hint+" (“"+q.answer+"” = "+q.meaning+")";
 document.getElementById("score-label").textContent="Score: "+score;document.getElementById("turn-score").textContent=correct?"+10 points":"Keep going";
 document.getElementById("hint-button").hidden=true;document.getElementById("game-actions").hidden=false;
 answered=correct;const pct=Math.round((index+1)/clues.length*100);document.getElementById("progress-fill").style.width=pct+"%";document.querySelector(".game-progress-track").setAttribute("aria-valuenow",String(pct));document.getElementById("listen-button").hidden=!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window);updateLabels();
}
play.hidden=false;render();
document.getElementById("hint-button").addEventListener("click",()=>{document.getElementById("hint-text").hidden=false});
document.getElementById("listen-button").addEventListener("click",()=>{if(answered===null)return;const q=clues[index];say(q.before+q.answer+q.after)});
document.getElementById("next-button").addEventListener("click",()=>{
 if(answered===null||play.hidden)return;
 if("speechSynthesis" in window)window.speechSynthesis.cancel();
 if(index<clues.length-1){index++;render();return}
 play.hidden=true;start.hidden=true;results.hidden=false;document.getElementById("progress-fill").style.width="100%";document.querySelector(".game-progress-track").setAttribute("aria-valuenow","100");
 updateResult();
});
document.getElementById("play-again-button").addEventListener("click",()=>{index=0;score=0;missed=[];previousCorrectSlot=-1;answered=null;results.hidden=true;play.hidden=false;render();});
if(!("speechSynthesis"in window))document.getElementById("listen-button").hidden=true;
})();
