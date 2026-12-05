(() => {
const clues=[
  {
    "before": "Anna ",
    "after": " einen Kaffee vor der Fahrt.",
    "answer": "trinkt",
    "choices": [
      "trinkt",
      "trinkst",
      "trinken"
    ],
    "task": "Anna drinks a coffee before the journey.",
    "hint": "Anna = sie. With “sie”, trinken becomes trinkt.",
    "group": "Normal verb",
    "meaning": "to drink",
    "i18n": {
      "de": {
        "task": "Vor der Fahrt: ein Kaffee für Anna. (trinken)",
        "hint": "Anna = sie. Bei sie heißt es trinkt.",
        "meaning": "trinken"
      },
      "hi": {
        "task": "यात्रा से पहले अन्ना कॉफ़ी पीती है।",
        "hint": "Anna = sie. sie के साथ trinken का रूप trinkt है।",
        "meaning": "पीना"
      },
      "gu": {
        "task": "મુસાફરી પહેલાં અન્ના કોફી પીવે છે.",
        "hint": "Anna = sie. sie સાથે trinken નું રૂપ trinkt છે.",
        "meaning": "પીવું"
      }
    }
  },
  {
    "before": "Sie ",
    "after": " ein Ticket online.",
    "answer": "kauft",
    "choices": [
      "kaufe",
      "kauft",
      "kaufen"
    ],
    "task": "She buys a ticket online.",
    "hint": "Sie (she) takes the third-person singular form of kaufen.",
    "group": "Normal verb",
    "meaning": "to buy",
    "i18n": {
      "de": {
        "task": "Online: ein Ticket für Anna. (kaufen)",
        "hint": "Bei sie (Singular) heißt es kauft.",
        "meaning": "kaufen"
      },
      "hi": {
        "task": "वह ऑनलाइन टिकट खरीदती है।",
        "hint": "sie (वह) के साथ kaufen का रूप kauft है।",
        "meaning": "खरीदना"
      },
      "gu": {
        "task": "તે ઑનલાઇન ટિકિટ ખરીદે છે.",
        "hint": "sie (એકવચન) સાથે kaufen નું રૂપ kauft છે.",
        "meaning": "ખરીદવું"
      }
    }
  },
  {
    "before": "Am Bahnhof ",
    "after": " Anna ihre Freundin.",
    "answer": "trifft",
    "choices": [
      "treffe",
      "trefft",
      "trifft"
    ],
    "task": "At the station, Anna meets her friend.",
    "hint": "treffen changes e → i with er/sie/es.",
    "group": "Strong verb",
    "meaning": "to meet",
    "i18n": {
      "de": {
        "task": "Am Bahnhof: Anna und ihre Freundin. (treffen)",
        "hint": "Bei treffen wird e zu i mit er/sie/es.",
        "meaning": "treffen"
      },
      "hi": {
        "task": "स्टेशन पर अन्ना अपनी सहेली से मिलती है।",
        "hint": "treffen में er/sie/es के साथ e बदलकर i हो जाता है।",
        "meaning": "मिलना"
      },
      "gu": {
        "task": "સ્ટેશન પર અન્ના તેની મિત્રને મળે છે.",
        "hint": "treffen માં er/sie/es સાથે e બદલાઈને i થાય છે.",
        "meaning": "મળવું"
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
    "before": "Sie ",
    "after": " am Gleis auf den Zug.",
    "answer": "wartet",
    "choices": [
      "wartest",
      "wartet",
      "warten"
    ],
    "task": "She waits for the train at the platform.",
    "hint": "warten has a stem ending in t, so this form adds an extra e: wartet.",
    "group": "T-D verb",
    "meaning": "to wait",
    "i18n": {
      "de": {
        "task": "Am Gleis: Anna muss noch warten. (warten)",
        "hint": "Der Stamm wart- endet auf t. Bei sie kommt -et hinzu: wartet.",
        "meaning": "warten"
      },
      "hi": {
        "task": "वह प्लेटफ़ॉर्म पर ट्रेन का इंतज़ार करती है।",
        "hint": "wart- का अंत t से होता है। sie के साथ -et जोड़ें: wartet।",
        "meaning": "इंतज़ार करना"
      },
      "gu": {
        "task": "તે પ્લેટફોર્મ પર ટ્રેનની રાહ જુએ છે.",
        "hint": "wart- નો અંત t થી થાય છે. sie સાથે -et ઉમેરો: wartet.",
        "meaning": "રાહ જોવી"
      }
    }
  },
  {
    "before": "Der Zug ",
    "after": " pünktlich an.",
    "answer": "kommt",
    "choices": [
      "kommen",
      "kommst",
      "kommt"
    ],
    "task": "The train arrives on time.",
    "hint": "Der Zug = er. The verb is ankommen: kommt … an.",
    "group": "Normal verb",
    "meaning": "to arrive",
    "i18n": {
      "de": {
        "task": "Der Zug ist pünktlich. (ankommen)",
        "hint": "Der Zug = er. Ankommen ist trennbar: kommt … an.",
        "meaning": "ankommen"
      },
      "hi": {
        "task": "ट्रेन समय पर पहुँचती है।",
        "hint": "Der Zug = er. ankommen अलग होने वाली क्रिया है: kommt … an।",
        "meaning": "पहुँचना"
      },
      "gu": {
        "task": "ટ્રેન સમયસર પહોંચે છે.",
        "hint": "Der Zug = er. ankommen છૂટું પડતું ક્રિયાપદ છે: kommt … an.",
        "meaning": "પહોંચવું"
      }
    }
  },
  {
    "before": "Ihre Freundin ",
    "after": " den Koffer.",
    "answer": "trägt",
    "choices": [
      "trägt",
      "tragen",
      "trägst"
    ],
    "task": "Her friend carries the suitcase.",
    "hint": "tragen changes a → ä with er/sie/es.",
    "group": "Strong verb",
    "meaning": "to carry",
    "i18n": {
      "de": {
        "task": "Ein Koffer für ihre Freundin. (tragen)",
        "hint": "Bei tragen wird a zu ä mit er/sie/es.",
        "meaning": "tragen"
      },
      "hi": {
        "task": "उसकी सहेली सूटकेस उठाती है।",
        "hint": "tragen में er/sie/es के साथ a बदलकर ä हो जाता है।",
        "meaning": "उठाना / ले जाना"
      },
      "gu": {
        "task": "તેની મિત્ર સૂટકેસ ઊંચકે છે.",
        "hint": "tragen માં er/sie/es સાથે a બદલાઈને ä થાય છે.",
        "meaning": "ઊંચકવું"
      }
    }
  },
  {
    "before": "Anna ",
    "after": " ihrer Freundin mit der Tasche.",
    "answer": "hilft",
    "choices": [
      "helfe",
      "hilft",
      "helfen"
    ],
    "task": "Anna helps her friend with the bag.",
    "hint": "helfen changes e → i with er/sie/es.",
    "group": "Strong verb",
    "meaning": "to help",
    "i18n": {
      "de": {
        "task": "Ihre Freundin braucht Hilfe. (helfen)",
        "hint": "Bei helfen wird e zu i mit er/sie/es.",
        "meaning": "helfen"
      },
      "hi": {
        "task": "अन्ना अपनी सहेली को बैग उठाने में मदद करती है।",
        "hint": "helfen में er/sie/es के साथ e बदलकर i हो जाता है।",
        "meaning": "मदद करना"
      },
      "gu": {
        "task": "અન્ના તેની મિત્રને બેગમાં મદદ કરે છે.",
        "hint": "helfen માં er/sie/es સાથે e બદલાઈને i થાય છે.",
        "meaning": "મદદ કરવી"
      }
    }
  },
  {
    "before": "Anna ",
    "after": " ihr Ticket in der Tasche.",
    "answer": "findet",
    "choices": [
      "findest",
      "findet",
      "finden"
    ],
    "task": "Anna finds her ticket in her bag.",
    "hint": "finden has a stem ending in d. With Anna (sie), add -et: findet.",
    "group": "T-D verb",
    "meaning": "to find",
    "i18n": {
      "de": {
        "task": "Das Ticket ist in Annas Tasche! (finden)",
        "hint": "Der Stamm find- endet auf d. Bei Anna (sie) kommt -et hinzu: findet.",
        "meaning": "finden"
      },
      "hi": {
        "task": "अन्ना को अपना टिकट बैग में मिलता है।",
        "hint": "find- का अंत d से होता है। Anna (sie) के साथ -et जोड़ें: findet।",
        "meaning": "ढूँढ पाना"
      },
      "gu": {
        "task": "અન્નાને તેની ટિકિટ બેગમાં મળે છે.",
        "hint": "find- નો અંત d થી થાય છે. Anna (sie) સાથે -et ઉમેરો: findet.",
        "meaning": "શોધી કાઢવું"
      }
    }
  },
  {
    "before": "Am Abend ",
    "after": " Anna nach Hause.",
    "answer": "fährt",
    "choices": [
      "fahrt",
      "fährst",
      "fährt"
    ],
    "task": "In the evening, Anna travels home.",
    "hint": "fahren changes a → ä with er/sie/es.",
    "group": "Strong verb",
    "meaning": "to travel",
    "i18n": {
      "de": {
        "task": "Am Abend geht es für Anna nach Hause. (fahren)",
        "hint": "Bei fahren wird a zu ä mit er/sie/es.",
        "meaning": "fahren"
      },
      "hi": {
        "task": "शाम को अन्ना घर जाती है।",
        "hint": "fahren में er/sie/es के साथ a बदलकर ä हो जाता है।",
        "meaning": "वाहन से जाना"
      },
      "gu": {
        "task": "સાંજે અન્ના ઘરે જાય છે.",
        "hint": "fahren માં er/sie/es સાથે a બદલાઈને ä થાય છે.",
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
 document.getElementById("score-label").textContent=u[2]+": "+score;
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
 answered=correct;document.getElementById("listen-button").hidden=!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window);updateLabels();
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
