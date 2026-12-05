(() => {
const turns=[
  {
    "line": "Guten Morgen! Was möchten Sie?",
    "task": "You would like one coffee. Choose a polite order.",
    "choices": [
      "Ich möchte einen Kaffee, bitte.",
      "Ich möchte eine Kaffee, bitte.",
      "Ich möchten einen Kaffee, bitte."
    ],
    "answer": 0,
    "hint": "Start with “Ich möchte …” (I would like …).",
    "note": "“Ich möchte …, bitte” is a polite way to order: “I would like …, please.”",
    "i18n": {
      "de": {
        "task": "Du möchtest einen Kaffee. Wähle eine höfliche Bestellung.",
        "hint": "Beginne mit „Ich möchte …“.",
        "note": "„Ich möchte …, bitte“ ist eine höfliche Bestellung."
      },
      "hi": {
        "task": "आप एक कॉफ़ी चाहते हैं। विनम्र ढंग से ऑर्डर चुनें।",
        "hint": "“Ich möchte …” (मैं चाहता/चाहती हूँ …) से शुरू करें।",
        "note": "“Ich möchte …, bitte” विनम्रता से ऑर्डर करने का तरीका है।"
      },
      "gu": {
        "task": "તમારે એક કોફી જોઈએ છે. નમ્ર રીતે ઓર્ડર પસંદ કરો.",
        "hint": "“Ich möchte …” (મારે … જોઈએ છે) થી શરૂ કરો.",
        "note": "“Ich möchte …, bitte” નમ્ર રીતે ઓર્ડર કરવાની રીત છે."
      }
    }
  },
  {
    "line": "Möchten Sie Milch und Zucker?",
    "task": "You would like both milk and sugar.",
    "choices": [
      "Ja, bitte. Ohne Milch und Zucker.",
      "Ja, bitte. Mit Milch und Zucker.",
      "Nein, danke. Nur Milch."
    ],
    "answer": 1,
    "hint": "Say yes, then name both things with “mit”.",
    "note": "“Mit Milch und Zucker” means “with milk and sugar.”",
    "i18n": {
      "de": {
        "task": "Du möchtest Milch und Zucker.",
        "hint": "Sage Ja und nenne beides mit „mit“.",
        "note": "„Mit Milch und Zucker“ bedeutet, dass du beides möchtest."
      },
      "hi": {
        "task": "आप दूध और चीनी दोनों चाहते हैं।",
        "hint": "हाँ कहें और “mit” के साथ दोनों चीज़ें बोलें।",
        "note": "“Mit Milch und Zucker” का अर्थ दूध और चीनी के साथ है।"
      },
      "gu": {
        "task": "તમારે દૂધ અને ખાંડ બંને જોઈએ છે.",
        "hint": "હા કહો અને “mit” સાથે બંને વસ્તુ જણાવો.",
        "note": "“Mit Milch und Zucker” એટલે દૂધ અને ખાંડ સાથે."
      }
    }
  },
  {
    "line": "Und möchten Sie etwas essen?",
    "task": "You would like a croissant.",
    "choices": [
      "Einen Croissant, bitte.",
      "Zwei Croissants, bitte.",
      "Ein Croissant, bitte."
    ],
    "answer": 2,
    "hint": "Name the food, then add “bitte”.",
    "note": "“Ein Croissant, bitte” is a simple and natural way to order food.",
    "i18n": {
      "de": {
        "task": "Du möchtest ein Croissant.",
        "hint": "Nenne das Gebäck und sage „bitte“.",
        "note": "„Ein Croissant, bitte“ ist eine einfache, natürliche Bestellung."
      },
      "hi": {
        "task": "आप एक क्रोइसाँ चाहते हैं।",
        "hint": "खाने की चीज़ का नाम बोलें, फिर “bitte” जोड़ें।",
        "note": "“Ein Croissant, bitte” खाने का ऑर्डर देने का सरल तरीका है।"
      },
      "gu": {
        "task": "તમારે એક ક્રોસાં જોઈએ છે.",
        "hint": "ખાવાની વસ્તુનું નામ બોલો અને “bitte” ઉમેરો.",
        "note": "“Ein Croissant, bitte” ઓર્ડર આપવાની સરળ રીત છે."
      }
    }
  },
  {
    "line": "Möchten Sie hier trinken oder zum Mitnehmen?",
    "task": "You want to drink your coffee here.",
    "choices": [
      "Ich trinke meinen Kaffee hier.",
      "Ich nehme meinen Kaffee mit.",
      "Ich trinke meinen Kaffee später."
    ],
    "answer": 0,
    "hint": "Choose the sentence that says you are drinking your coffee here.",
    "note": "“Ich trinke meinen Kaffee hier” means “I’m drinking my coffee here.”",
    "i18n": {
      "de": {
        "task": "Du möchtest deinen Kaffee hier trinken.",
        "hint": "Wähle die Antwort mit „hier“.",
        "note": "„Ich trinke meinen Kaffee hier“ bedeutet, dass du im Café bleibst."
      },
      "hi": {
        "task": "आप यहीं कॉफ़ी पीना चाहते हैं।",
        "hint": "“hier” (यहाँ) वाला सही वाक्य चुनें।",
        "note": "“Ich trinke meinen Kaffee hier” का अर्थ मैं अपनी कॉफ़ी यहीं पीता/पीती हूँ है।"
      },
      "gu": {
        "task": "તમારે કોફી અહીં જ પીવી છે.",
        "hint": "“hier” (અહીં) વાળું સાચું વાક્ય પસંદ કરો.",
        "note": "“Ich trinke meinen Kaffee hier” એટલે હું મારી કોફી અહીં પીઉં છું."
      }
    }
  },
  {
    "line": "Möchten Sie noch etwas dazu?",
    "task": "You would also like a glass of water.",
    "choices": [
      "Ein Glas Wasser, bitte.",
      "Ein Glas Milch, bitte.",
      "Nein, danke. Das ist alles."
    ],
    "answer": 0,
    "hint": "Wasser means water. Use “ein Glas” for one glass.",
    "note": "“Ein Glas Wasser, bitte” is a polite way to order a glass of water.",
    "i18n": {
      "de": {
        "task": "Du möchtest auch ein Glas Wasser.",
        "hint": "Wasser ist ein Getränk. Verwende „ein Glas“.",
        "note": "„Ein Glas Wasser, bitte“ ist eine höfliche Bestellung."
      },
      "hi": {
        "task": "आप एक गिलास पानी भी चाहते हैं।",
        "hint": "Wasser का अर्थ पानी है। एक गिलास के लिए “ein Glas” कहें।",
        "note": "“Ein Glas Wasser, bitte” विनम्रता से एक गिलास पानी माँगने का तरीका है।"
      },
      "gu": {
        "task": "તમારે એક ગ્લાસ પાણી પણ જોઈએ છે.",
        "hint": "Wasser એટલે પાણી. એક ગ્લાસ માટે “ein Glas” વાપરો.",
        "note": "“Ein Glas Wasser, bitte” નમ્ર રીતે પાણી મંગાવવાની રીત છે."
      }
    }
  },
  {
    "line": "Haben Sie noch eine Frage?",
    "task": "Ask how much everything costs together.",
    "choices": [
      "Wo ist die Toilette?",
      "Was kostet das zusammen?",
      "Wann schließen Sie?"
    ],
    "answer": 1,
    "hint": "“Was kostet …?” asks about the price. “Zusammen” means altogether.",
    "note": "“Was kostet das zusammen?” asks for the total price.",
    "i18n": {
      "de": {
        "task": "Frage nach dem Gesamtpreis.",
        "hint": "„Was kostet …?“ fragt nach dem Preis. „Zusammen“ bedeutet insgesamt.",
        "note": "„Was kostet das zusammen?“ fragt nach dem Gesamtpreis."
      },
      "hi": {
        "task": "पूछें कि सब मिलाकर कितने पैसे हुए।",
        "hint": "“Was kostet …?” कीमत पूछता है। “Zusammen” का अर्थ कुल मिलाकर है।",
        "note": "“Was kostet das zusammen?” कुल कीमत पूछने का तरीका है।"
      },
      "gu": {
        "task": "બધું મળીને કેટલા પૈસા થાય તે પૂછો.",
        "hint": "“Was kostet …?” ભાવ પૂછવા માટે છે. “Zusammen” એટલે કુલ મળીને.",
        "note": "“Was kostet das zusammen?” કુલ કિંમત પૂછે છે."
      }
    }
  },
  {
    "line": "Das macht sechs Euro fünfzig. Möchten Sie bar oder mit Karte zahlen?",
    "task": "You want to pay by card.",
    "choices": [
      "Bar, bitte.",
      "Mit Karte, bitte.",
      "Mit dem Handy, bitte."
    ],
    "answer": 1,
    "hint": "“Karte” means card; answer with “mit”.",
    "note": "“Mit Karte, bitte” means “By card, please.”",
    "i18n": {
      "de": {
        "task": "Du möchtest mit Karte zahlen.",
        "hint": "Wähle die Antwort mit „Karte“.",
        "note": "„Mit Karte, bitte“ ist eine höfliche Antwort an der Kasse."
      },
      "hi": {
        "task": "आप कार्ड से भुगतान करना चाहते हैं।",
        "hint": "“Karte” का अर्थ कार्ड है; “mit” के साथ उत्तर दें।",
        "note": "“Mit Karte, bitte” का अर्थ कार्ड से भुगतान करना है।"
      },
      "gu": {
        "task": "તમારે કાર્ડથી ચૂકવણી કરવી છે.",
        "hint": "“Karte” એટલે કાર્ડ; “mit” સાથે જવાબ આપો.",
        "note": "“Mit Karte, bitte” એટલે કાર્ડથી ચૂકવણી કરવી છે."
      }
    }
  },
  {
    "line": "Möchten Sie einen Kassenbon?",
    "task": "You would like a receipt.",
    "choices": [
      "Nein, danke.",
      "Ich möchte noch einen Kaffee.",
      "Ja, bitte. Einen Kassenbon."
    ],
    "answer": 2,
    "hint": "“Kassenbon” means receipt. Say yes politely.",
    "note": "“Ja, bitte. Einen Kassenbon” is a natural reply when the server offers a receipt.",
    "i18n": {
      "de": {
        "task": "Du möchtest einen Kassenbon.",
        "hint": "Ein Kassenbon ist der Beleg für deinen Einkauf. Sage höflich Ja.",
        "note": "„Ja, bitte. Einen Kassenbon“ ist eine natürliche Antwort auf das Angebot."
      },
      "hi": {
        "task": "आप रसीद चाहते हैं।",
        "hint": "“Kassenbon” का अर्थ रसीद है। विनम्रता से हाँ कहें।",
        "note": "रसीद की पेशकश पर “Ja, bitte. Einen Kassenbon” स्वाभाविक उत्तर है।"
      },
      "gu": {
        "task": "તમારે રસીદ જોઈએ છે.",
        "hint": "“Kassenbon” એટલે રસીદ. નમ્રતાથી હા કહો.",
        "note": "રસીદની ઓફર પર “Ja, bitte. Einen Kassenbon” સ્વાભાવિક જવાબ છે."
      }
    }
  },
  {
    "line": "Hier sind Ihr Kaffee, Ihr Croissant und Ihr Wasser. Guten Appetit!",
    "task": "Thank the server.",
    "choices": [
      "Gern geschehen!",
      "Bitte schön!",
      "Danke schön!"
    ],
    "answer": 2,
    "hint": "Use the short, friendly phrase for “Thank you very much.”",
    "note": "“Danke schön” means “Thank you very much.”",
    "i18n": {
      "de": {
        "task": "Bedanke dich bei der Bedienung.",
        "hint": "Wähle eine freundliche Dankesformel.",
        "note": "„Danke schön“ ist eine freundliche Art, sich zu bedanken."
      },
      "hi": {
        "task": "सर्वर को धन्यवाद दें।",
        "hint": "बहुत धन्यवाद कहने वाला छोटा वाक्य चुनें।",
        "note": "“Danke schön” का अर्थ बहुत धन्यवाद है।"
      },
      "gu": {
        "task": "સર્વરનો આભાર માનો.",
        "hint": "ખૂબ આભાર કહેવા માટેનો ટૂંકો શબ્દસમૂહ પસંદ કરો.",
        "note": "“Danke schön” એટલે ખૂબ આભાર."
      }
    }
  },
  {
    "line": "Auf Wiedersehen! Einen schönen Tag noch!",
    "task": "Say goodbye and wish the server a nice day too.",
    "choices": [
      "Danke, Ihnen auch! Auf Wiedersehen!",
      "Guten Morgen! Ich möchte einen Kaffee.",
      "Entschuldigung, wo ist der Bahnhof?"
    ],
    "answer": 0,
    "hint": "“Ihnen auch” means “you too” in polite German.",
    "note": "“Danke, Ihnen auch!” returns a friendly wish. “Auf Wiedersehen!” is a polite goodbye.",
    "i18n": {
      "de": {
        "task": "Verabschiede dich und wünsche der Bedienung ebenfalls einen schönen Tag.",
        "hint": "„Ihnen auch“ erwidert einen Wunsch in der höflichen Sie-Form.",
        "note": "„Danke, Ihnen auch!“ erwidert den Wunsch. „Auf Wiedersehen!“ ist ein höflicher Abschied."
      },
      "hi": {
        "task": "विदा लें और सर्वर को भी अच्छे दिन की शुभकामना दें।",
        "hint": "“Ihnen auch” का अर्थ विनम्र रूप में आपको भी है।",
        "note": "“Danke, Ihnen auch!” से शुभकामना का उत्तर देते हैं। “Auf Wiedersehen!” विनम्र विदाई है।"
      },
      "gu": {
        "task": "વિદાય લો અને સર્વરને પણ સારા દિવસની શુભેચ્છા આપો.",
        "hint": "“Ihnen auch” એટલે નમ્ર રીતે તમને પણ.",
        "note": "“Danke, Ihnen auch!” શુભેચ્છાનો જવાબ છે. “Auf Wiedersehen!” નમ્ર વિદાય છે."
      }
    }
  }
];
const start=document.getElementById("game-start"),play=document.getElementById("game-play"),results=document.getElementById("game-results");
const options=document.getElementById("game-options"),feedback=document.getElementById("game-feedback");
let index=0,score=0,missed=[],previousCorrectSlot=-1;

// Localised dynamic UI. German prompts and choices always remain in German.
const L={
 de:{turn:(a,b)=>"Runde "+a+" von "+b,score:s=>"Punkte: "+s,correct:"Richtig! ",wrong:"Nicht ganz. Die passende Antwort ist: ",plus:"+10 Punkte",keep:"Weiter so",next:"Weiter",finish:"Ergebnis ansehen",perfect:"Perfekte Bestellung!",lovely:"Sehr gut gemacht!",good:"Gut geübt!",result:(a,b)=>"Du hast "+a+" von "+b+" Antworten beim ersten Versuch richtig beantwortet. Spiele erneut, um weiter zu üben.",review:n=>"Runde "+n+" · Üben: "},
 hi:{turn:(a,b)=>"चरण "+a+" / "+b,score:s=>"अंक: "+s,correct:"सही! ",wrong:"सही नहीं। उपयुक्त उत्तर है: ",plus:"+10 अंक",keep:"अभ्यास जारी रखें",next:"अगला",finish:"परिणाम देखें",perfect:"शानदार ऑर्डर!",lovely:"बहुत अच्छा!",good:"अच्छा अभ्यास!",result:(a,b)=>"आपने पहले प्रयास में "+b+" में से "+a+" सही उत्तर दिए। अधिक अभ्यास के लिए फिर खेलें।",review:n=>"चरण "+n+" · अभ्यास: "},
 gu:{turn:(a,b)=>"તબક્કો "+a+" / "+b,score:s=>"ગુણ: "+s,correct:"સાચું! ",wrong:"સાચું નથી. યોગ્ય જવાબ છે: ",plus:"+10 ગુણ",keep:"અભ્યાસ ચાલુ રાખો",next:"આગળ",finish:"પરિણામ જુઓ",perfect:"ઉત્તમ ઓર્ડર!",lovely:"ખૂબ સરસ!",good:"સારો અભ્યાસ!",result:(a,b)=>"તમે પ્રથમ પ્રયાસમાં "+b+" માંથી "+a+" સાચા જવાબ આપ્યા. વધુ અભ્યાસ માટે ફરી રમો.",review:n=>"તબક્કો "+n+" · અભ્યાસ: "},
 en:{turn:(a,b)=>"Turn "+a+" of "+b,score:s=>"Score: "+s,correct:"Correct! ",wrong:"Not quite. The natural reply is ",plus:"+10 points",keep:"Keep going",next:"Next",finish:"See your results",perfect:"Perfect order!",lovely:"Lovely work!",good:"Good practice!",result:(a,b)=>"You completed the café conversation with "+a+" of "+b+" first-try answers correct. You can replay and practise any phrase.",review:n=>"Turn "+n+" · Practise: "}
};
const language=()=>document.documentElement.lang in L?document.documentElement.lang:"en";
const ui=()=>L[language()];
const phrase=(q,k)=>q.i18n[language()]?.[k]||q[k];
let answered=null;
function updateLabels(){
 const q=turns[index],u=ui();
 document.getElementById("round-label").textContent=u.turn(index+1,turns.length);
 document.getElementById("score-label").textContent=u.score(score);
 document.getElementById("task-text").textContent=phrase(q,"task");
 document.getElementById("hint-text").textContent=phrase(q,"hint");
 if(answered!==null){
   feedback.textContent=(answered?u.correct:u.wrong+"“"+q.choices[q.answer]+"”. ")+phrase(q,"note");
   document.getElementById("turn-score").textContent=answered?u.plus:u.keep;
   document.getElementById("next-button").textContent=(index===turns.length-1?u.finish:u.next)+" →";
 }
}
function updateResult(){
 const u=ui(),pct=Math.round(score/(turns.length*10)*100);
 document.getElementById("final-score").textContent=score+"/"+(turns.length*10);
 document.getElementById("result-title").textContent=pct===100?u.perfect:pct>=70?u.lovely:u.good;
 document.getElementById("result-message").textContent=u.result(score/10,turns.length);
 const list=document.getElementById("game-review");list.replaceChildren();missed.forEach(m=>{const li=document.createElement("li");li.textContent=u.review(m.number)+m.answer;list.append(li)});
}
document.getElementById("hallo-global-language")?.addEventListener("change",()=>{if(!play.hidden)updateLabels();if(!results.hidden)updateResult();});

async function loadCafeArtwork(){
 const phone=window.matchMedia("(max-width:560px)");
 const load=async()=>{
  const path=phone.matches?"assets/cafe-berlin-phone.png.b64":"assets/cafe-berlin-desktop.png.b64";
  try{const response=await fetch(path);if(!response.ok)return;const encoded=await response.text();const binary=atob(encoded.trim());const bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);const imageUrl=URL.createObjectURL(new Blob([bytes],{type:"image/png"}));document.body.style.setProperty("--cafe-image",'url("'+imageUrl+'")')}catch(error){/* Keep the coordinated gradient background if artwork cannot load. */}
 };
 await load();
 if(phone.addEventListener)phone.addEventListener("change",load);
}
loadCafeArtwork();
function shuffleChoices(choices,correctAnswer,previousSlot){
 let ordered,correctSlot;
 do{ordered=[...choices];for(let i=ordered.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ordered[i],ordered[j]]=[ordered[j],ordered[i]]}correctSlot=ordered.indexOf(correctAnswer)}while(correctSlot===previousSlot);
 return{ordered,correctSlot}
}
function say(text){if(!("speechSynthesis"in window)||!("SpeechSynthesisUtterance"in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="de-DE";const v=window.speechSynthesis.getVoices().find(x=>x.lang.toLowerCase().startsWith("de"));if(v)u.voice=v;window.speechSynthesis.speak(u)}
function render(){
 answered=null;
 const q=turns[index];const shuffled=shuffleChoices(q.choices,q.choices[q.answer],previousCorrectSlot);q.displayChoices=shuffled.ordered;q.displayAnswer=shuffled.correctSlot;previousCorrectSlot=q.displayAnswer;document.getElementById("round-label").textContent="Turn "+(index+1)+" of "+turns.length;
 document.getElementById("score-label").textContent="Score: "+score;
 const pct=Math.round(index/turns.length*100);document.getElementById("progress-fill").style.width=pct+"%";document.querySelector(".game-progress-track").setAttribute("aria-valuenow",String(pct));
 document.getElementById("scene-line").textContent=q.line;document.getElementById("task-text").textContent=q.task;document.getElementById("sentence-text").textContent="";
 const hint=document.getElementById("hint-text");hint.textContent=q.hint;hint.hidden=true;
 document.getElementById("hint-button").hidden=false;document.getElementById("game-actions").hidden=true;feedback.hidden=true;feedback.className="game-feedback";options.replaceChildren();
 q.displayChoices.forEach((choice,i)=>{const b=document.createElement("button");b.type="button";b.className="game-choice";b.textContent=choice;b.addEventListener("click",()=>choose(i));b.lang="de";b.setAttribute("translate","no");options.append(b)});
 updateLabels();
}
function choose(choice){
 if(answered!==null)return;
 const q=turns[index],buttons=[...options.children],correct=choice===q.displayAnswer;
 buttons.forEach((b,i)=>{b.disabled=true;if(i===q.displayAnswer)b.classList.add("is-correct");else if(i===choice)b.classList.add("is-wrong")});
 if(correct)score+=10;else missed.push({number:index+1,answer:q.choices[q.answer]});
 feedback.hidden=false;feedback.className="game-feedback"+(correct?"":" is-wrong");feedback.textContent=(correct?"Correct! ":"Not quite. The natural reply is “"+q.choices[q.answer]+"”. ")+q.note;
 document.getElementById("score-label").textContent="Score: "+score;document.getElementById("turn-score").textContent=correct?"+10 points":"Keep going";
 document.getElementById("hint-button").hidden=true;document.getElementById("game-actions").hidden=false;
 answered=correct;updateLabels();
}
document.getElementById("start-button").addEventListener("click",()=>{start.hidden=true;play.hidden=false;render()});
document.getElementById("hint-button").addEventListener("click",()=>{document.getElementById("hint-text").hidden=false});
document.getElementById("listen-button").addEventListener("click",()=>say(turns[index].line));
document.getElementById("next-button").addEventListener("click",()=>{
 if(answered===null||play.hidden)return;
 if(index<turns.length-1){index++;render();return}
 play.hidden=true;results.hidden=false;document.getElementById("progress-fill").style.width="100%";document.querySelector(".game-progress-track").setAttribute("aria-valuenow","100");
 updateResult();
});
document.getElementById("play-again-button").addEventListener("click",()=>{index=0;score=0;missed=[];previousCorrectSlot=-1;answered=null;results.hidden=true;start.hidden=false;document.getElementById("progress-fill").style.width="0";});
if(!("speechSynthesis"in window))document.getElementById("listen-button").hidden=true;
})();
