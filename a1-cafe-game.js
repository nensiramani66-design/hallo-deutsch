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
    "line": "Welchen Kaffee möchten Sie?",
    "task": "You would like a cappuccino.",
    "choices": [
      "Einen Espresso, bitte.",
      "Einen Cappuccino, bitte.",
      "Einen Tee, bitte."
    ],
    "answer": 1,
    "hint": "Name the drink and add „bitte“.",
    "note": "„Einen Cappuccino, bitte“ is a polite way to order a cappuccino.",
    "i18n": {
      "de": {
        "task": "Du möchtest einen Cappuccino.",
        "hint": "Nenne das Getränk und sage „bitte“.",
        "note": "„Einen Cappuccino, bitte“ ist eine höfliche Bestellung."
      },
      "hi": {
        "task": "आप एक कैपुचीनो चाहते हैं।",
        "hint": "पेय का नाम बोलें और „bitte“ जोड़ें।",
        "note": "„Einen Cappuccino, bitte“ विनम्रता से कैपुचीनो मँगाने का तरीका है।"
      },
      "gu": {
        "task": "તમારે એક કૅપુચીનો જોઈએ છે.",
        "hint": "પીણાનું નામ બોલો અને „bitte“ ઉમેરો.",
        "note": "„Einen Cappuccino, bitte“ કૅપુચીનો મંગાવવાની નમ્ર રીત છે."
      }
    }
  },
  {
    "line": "Und möchten Sie etwas essen?",
    "task": "You would like a croissant.",
    "choices": [
      "Ein Stück Kuchen, bitte.",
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
    "line": "Kann ich Ihnen helfen?",
    "task": "Ask politely for the menu.",
    "choices": [
      "Die Speisekarte, bitte.",
      "Die Rechnung, bitte.",
      "Ein Glas Wasser, bitte."
    ],
    "answer": 0,
    "hint": "„Speisekarte“ means menu.",
    "note": "„Die Speisekarte, bitte“ is a polite way to ask for the menu.",
    "i18n": {
      "de": {
        "task": "Bitte höflich um die Speisekarte.",
        "hint": "Die Speisekarte zeigt Speisen und Getränke.",
        "note": "„Die Speisekarte, bitte“ ist eine höfliche Bitte."
      },
      "hi": {
        "task": "विनम्रता से मेन्यू माँगें।",
        "hint": "„Speisekarte“ का अर्थ मेन्यू है।",
        "note": "„Die Speisekarte, bitte“ मेन्यू माँगने का विनम्र तरीका है।"
      },
      "gu": {
        "task": "નમ્રતાથી મેનુ માગો.",
        "hint": "„Speisekarte“ એટલે મેનુ.",
        "note": "„Die Speisekarte, bitte“ મેનુ માગવાની નમ્ર રીત છે."
      }
    }
  },
  {
    "line": "Was möchten Sie zum Kuchen trinken?",
    "task": "You would like tea with your cake.",
    "choices": [
      "Einen Tee, bitte.",
      "Einen Kaffee, bitte.",
      "Einen Orangensaft, bitte."
    ],
    "answer": 0,
    "hint": "„Tee“ means tea.",
    "note": "„Einen Tee, bitte“ politely orders a tea.",
    "i18n": {
      "de": {
        "task": "Du möchtest Tee zum Kuchen trinken.",
        "hint": "Tee ist ein Getränk.",
        "note": "„Einen Tee, bitte“ ist eine höfliche Bestellung."
      },
      "hi": {
        "task": "आप केक के साथ चाय पीना चाहते हैं।",
        "hint": "„Tee“ का अर्थ चाय है।",
        "note": "„Einen Tee, bitte“ चाय मँगाने का विनम्र तरीका है।"
      },
      "gu": {
        "task": "તમારે કેક સાથે ચા પીવી છે.",
        "hint": "„Tee“ એટલે ચા.",
        "note": "„Einen Tee, bitte“ ચા મંગાવવાની નમ્ર રીત છે."
      }
    }
  },
  {
    "line": "Trinkst du gern Kaffee?",
    "task": "Your friend asks whether you like coffee. Say yes.",
    "choices": [
      "Nein, ich trinke keinen Kaffee.",
      "Ja, sehr gern.",
      "Ich wohne in Berlin."
    ],
    "answer": 1,
    "hint": "„Gern“ expresses that you like doing something.",
    "note": "„Ja, sehr gern“ means yes, very much.",
    "i18n": {
      "de": {
        "task": "Dein Freund fragt, ob du gern Kaffee trinkst. Sage Ja.",
        "hint": "Mit „gern“ sagst du, dass du etwas magst.",
        "note": "„Ja, sehr gern“ ist eine natürliche bejahende Antwort."
      },
      "hi": {
        "task": "आपका दोस्त पूछता है कि क्या आपको कॉफ़ी पसंद है। हाँ कहें।",
        "hint": "„gern“ किसी काम को पसंद करने के लिए इस्तेमाल होता है।",
        "note": "„Ja, sehr gern“ का अर्थ हाँ, बहुत पसंद है।"
      },
      "gu": {
        "task": "તમારો મિત્ર પૂછે છે કે તમને કોફી ગમે છે કે નહીં. હા કહો.",
        "hint": "„gern“ કોઈ કામ કરવું ગમે છે તે દર્શાવે છે.",
        "note": "„Ja, sehr gern“ એટલે હા, ખૂબ ગમે છે."
      }
    }
  },
  {
    "line": "Möchten Sie Wasser oder Orangensaft?",
    "task": "You would like a glass of water.",
    "choices": [
      "Ein Glas Wasser, bitte.",
      "Ein Glas Orangensaft, bitte.",
      "Eine Tasse Kaffee, bitte."
    ],
    "answer": 0,
    "hint": "„Wasser“ means water.",
    "note": "„Ein Glas Wasser, bitte“ is a polite order.",
    "i18n": {
      "de": {
        "task": "Du möchtest ein Glas Wasser.",
        "hint": "Wasser ist ein Getränk.",
        "note": "„Ein Glas Wasser, bitte“ ist eine höfliche Bestellung."
      },
      "hi": {
        "task": "आप एक गिलास पानी चाहते हैं।",
        "hint": "„Wasser“ का अर्थ पानी है।",
        "note": "„Ein Glas Wasser, bitte“ पानी मँगाने का विनम्र तरीका है।"
      },
      "gu": {
        "task": "તમારે એક ગ્લાસ પાણી જોઈએ છે.",
        "hint": "„Wasser“ એટલે પાણી.",
        "note": "„Ein Glas Wasser, bitte“ પાણી મંગાવવાની નમ્ર રીત છે."
      }
    }
  },
  {
    "line": "Möchten Sie bar oder mit Karte zahlen?",
    "task": "You want to pay by card.",
    "choices": [
      "Bar, bitte.",
      "Mit Karte, bitte.",
      "Mit dem Handy, bitte."
    ],
    "answer": 1,
    "hint": "„Karte“ means card.",
    "note": "„Mit Karte, bitte“ means by card, please.",
    "i18n": {
      "de": {
        "task": "Du möchtest mit Karte zahlen.",
        "hint": "Wähle die Antwort mit „Karte“.",
        "note": "„Mit Karte, bitte“ ist eine höfliche Antwort."
      },
      "hi": {
        "task": "आप कार्ड से भुगतान करना चाहते हैं।",
        "hint": "„Karte“ का अर्थ कार्ड है।",
        "note": "„Mit Karte, bitte“ का अर्थ कार्ड से भुगतान करना है।"
      },
      "gu": {
        "task": "તમારે કાર્ડથી ચૂકવણી કરવી છે.",
        "hint": "„Karte“ એટલે કાર્ડ.",
        "note": "„Mit Karte, bitte“ એટલે કાર્ડથી ચૂકવણી કરવી છે."
      }
    }
  },
  {
    "line": "Möchten Sie den Kaffee hier trinken oder zum Mitnehmen?",
    "task": "You would like a coffee to take away.",
    "choices": [
      "Zum Mitnehmen, bitte.",
      "Hier, bitte.",
      "Nein, keinen Kaffee."
    ],
    "answer": 0,
    "hint": "„Zum Mitnehmen“ means to take away.",
    "note": "„Zum Mitnehmen, bitte“ is a natural way to ask for takeaway.",
    "i18n": {
      "de": {
        "task": "Du möchtest den Kaffee mitnehmen.",
        "hint": "„Zum Mitnehmen“ bedeutet, dass du den Kaffee mitnimmst.",
        "note": "„Zum Mitnehmen, bitte“ ist eine natürliche Antwort."
      },
      "hi": {
        "task": "आप कॉफ़ी साथ ले जाना चाहते हैं।",
        "hint": "„Zum Mitnehmen“ का अर्थ साथ ले जाना है।",
        "note": "„Zum Mitnehmen, bitte“ साथ ले जाने के लिए विनम्र अनुरोध है।"
      },
      "gu": {
        "task": "તમારે કોફી સાથે લઈ જવી છે.",
        "hint": "„Zum Mitnehmen“ એટલે સાથે લઈ જવા માટે.",
        "note": "„Zum Mitnehmen, bitte“ સાથે લઈ જવા માટેનો નમ્ર જવાબ છે."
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
const play=document.getElementById("game-play"),results=document.getElementById("game-results");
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
const sceneDescriptions=["A barista greets a customer at the café counter.","A customer looks at a coffee menu.","A customer looks at croissants and cakes in a display case.","A customer asks a server for the menu.","A slice of cake and a pot of tea on a café table.","Two friends talk over coffee.","A server offers water and orange juice.","A café bill and card payment terminal.","A customer holds a takeaway coffee.","A barista and customer wave goodbye."];
const speakerLabels={en:["THE SERVER SAYS","YOUR FRIEND SAYS"],de:["DIE BEDIENUNG SAGT","DEIN FREUND SAGT"],hi:["सर्वर कहता है","आपका दोस्त कहता है"],gu:["સર્વર કહે છે","તમારો મિત્ર કહે છે"]};
function updateLabels(){
 const q=turns[index],u=ui();
 document.getElementById("round-label").textContent=u.turn(index+1,turns.length);
 document.getElementById("score-label").textContent=u.score(score)+"/"+(turns.length*10);
 document.getElementById("scene-label").textContent=speakerLabels[language()][index===5?1:0];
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
 const photo=document.getElementById("cafe-photo");photo.alt=sceneDescriptions[index];photo.src="assets/cafe-game-scenes/question-"+String(index+1).padStart(2,"0")+".webp";
 if("speechSynthesis" in window)window.speechSynthesis.cancel();
 const q=turns[index];const shuffled=shuffleChoices(q.choices,q.choices[q.answer],previousCorrectSlot);q.displayChoices=shuffled.ordered;q.displayAnswer=shuffled.correctSlot;previousCorrectSlot=q.displayAnswer;document.getElementById("round-label").textContent="Turn "+(index+1)+" of "+turns.length;
 document.getElementById("score-label").textContent="Score: "+score;
 const pct=Math.round(index/turns.length*100);document.getElementById("progress-fill").style.width=pct+"%";document.querySelector(".game-progress-track").setAttribute("aria-valuenow",String(pct));
 document.getElementById("scene-line").textContent=q.line;document.getElementById("task-text").textContent=q.task;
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
 answered=correct;const pct=Math.round((index+1)/turns.length*100);document.getElementById("progress-fill").style.width=pct+"%";document.querySelector(".game-progress-track").setAttribute("aria-valuenow",String(pct));updateLabels();
}

document.getElementById("hint-button").addEventListener("click",()=>{document.getElementById("hint-text").hidden=false});
document.getElementById("listen-button").addEventListener("click",()=>say(turns[index].line));
document.getElementById("next-button").addEventListener("click",()=>{
 if(answered===null||play.hidden)return;
 if("speechSynthesis" in window)speechSynthesis.cancel();
 if(index<turns.length-1){index++;render();return}
 play.hidden=true;results.hidden=false;document.getElementById("progress-fill").style.width="100%";document.querySelector(".game-progress-track").setAttribute("aria-valuenow","100");
 updateResult();
});
document.getElementById("play-again-button").addEventListener("click",()=>{index=0;score=0;missed=[];previousCorrectSlot=-1;answered=null;results.hidden=true;play.hidden=false;render();});
if(!("speechSynthesis"in window))document.getElementById("listen-button").hidden=true;
const backLink=document.querySelector(".hallo-global-back");if(backLink)backLink.href="a1-games.html";
play.hidden=false;render();
})();
