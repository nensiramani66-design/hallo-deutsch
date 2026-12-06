const chapters=window.a2Chapters;
let params=new URLSearchParams(location.search);
let hasChapter=params.has("chapter");
let chapterNumber=Math.min(12,Math.max(1,Math.trunc(Number(params.get("chapter")))||1));
let pageNumber=Math.max(0,Math.trunc(Number(params.get("page")))||0);
const picker=document.getElementById("reader-chapter-picker");
const readerContent=document.getElementById("reader-content");
const chapterSelect=document.getElementById("reader-chapter");
const wordList=document.getElementById("reader-words");
const backLink=document.getElementById("reader-back");
const chapterOptions=[];
const search=document.getElementById("reader-search"),savedOnly=document.getElementById("reader-saved-only"),speed=document.getElementById("reader-speed");
let bookmarks={};try{bookmarks=JSON.parse(localStorage.getItem("hallo-a2-wordmarks")||"{}")||{}}catch(_){}
const ui={en:["Search German or English","Saved words only","Normal speed","Slow speed","Save word","Remove saved word","No matching words","words"],de:["Deutsch oder Englisch suchen","Nur gemerkte Wörter","Normales Tempo","Langsames Tempo","Wort merken","Wort entfernen","Keine passenden Wörter","Wörter"],hi:["जर्मन या अंग्रेज़ी खोजें","केवल सहेजे गए शब्द","सामान्य गति","धीमी गति","शब्द सहेजें","सहेजा शब्द हटाएँ","कोई शब्द नहीं मिला","शब्द"],gu:["જર્મન અથવા અંગ્રેજી શોધો","ફક્ત સાચવેલા શબ્દો","સામાન્ય ગતિ","ધીમી ગતિ","શબ્દ સાચવો","સાચવેલો શબ્દ દૂર કરો","કોઈ શબ્દ મળ્યો નથી","શબ્દો"]};
function labels(){let lang="en";try{lang=localStorage.getItem("hallo-deutsch-language")||"en"}catch(_){}return ui[lang]||ui.en}
function updateLabels(){const l=labels();search.placeholder=l[0];search.setAttribute("aria-label",l[0]);document.getElementById("reader-saved-label").textContent=l[1];speed.options[0].textContent=l[2];speed.options[1].textContent=l[3];}
function uniqueWords(words){const map=new Map();for(const w of words){const k=w.german.toLocaleLowerCase();if(!map.has(k))map.set(k,{...w,ids:[w.id],meanings:[w.english]});else{const entry=map.get(k);entry.ids.push(w.id);if(!entry.meanings.includes(w.english))entry.meanings.push(w.english)}}return [...map.values()].map(w=>({...w,english:w.meanings.join(" / ")}))}
const exampleMap={"a2-1-001":["Ich esse gern Gemüse, aber ich mag keine Zwiebeln.","I like eating vegetables, but I do not like onions."],"a2-1-002":["Sie kann ihre Meinung klar äußern.","She can express her opinion clearly."],"a2-1-003":["Am Bahnhof habe ich eine Currywurst gegessen.","I ate a curry sausage at the station."],"a2-1-004":["Kannst du bitte den Tisch decken?","Can you set the table, please?"],"a2-2-001":["Ich denke gern an meine Schulzeit zurück.","I like thinking back to my time at school."],"a2-2-002":["Worüber habt ihr gesprochen?","What did you talk about?"],"a2-2-003":["Bitte schließ die Tür ab, wenn du gehst.","Please lock the door when you leave."],"a2-2-004":["Mein Bruder arbeitet als Altenpfleger.","My brother works as an elderly care nurse."],"a2-3-001":["Sie hat eine Vorliebe für alte Filme.","She has a preference for old films."],"a2-3-002":["Du musst den Link anklicken.","You need to click the link."],"a2-3-003":["In ihrer Freizeit bloggt sie über Reisen.","In her free time she blogs about travel."],"a2-3-004":["Ich checke noch schnell meine E-Mails.","I will quickly check my emails."],"a2-4-001":["Sie braucht ihr Abiturzeugnis für die Bewerbung.","She needs her school-leaving certificate for the application."],"a2-4-002":["Wir kaufen Babykleidung für unsere Nichte.","We are buying baby clothes for our niece."],"a2-4-003":["Zu meinem Bedauern kann ich nicht kommen.","To my regret, I cannot come."],"a2-4-004":["Er bringt seiner Mutter einen Blumenstrauß mit.","He brings his mother a bouquet."],"a2-5-001":["Wir brauchen einen Anwalt für diese Frage.","We need a lawyer for this question."],"a2-5-002":["Ich föhne mir morgens die Haare.","I blow-dry my hair in the morning."],"a2-5-003":["Er arbeitet als Grafiker in einer Agentur.","He works as a graphic designer at an agency."],"a2-5-004":["Hast du einen Hammer für diesen Nagel?","Do you have a hammer for this nail?"],"a2-6-001":["Bis dann! Wir sehen uns am Montag.","See you then! We will see each other on Monday."],"a2-6-002":["Beim Ausflug möchte ich gern dabei sein.","I would like to join the excursion."],"a2-6-003":["Die Abfahrtszeit kannst du am Schalter erfragen.","You can ask for the departure time at the counter."],"a2-6-004":["Wir treffen uns im Foyer des Theaters.","We are meeting in the theatre foyer."],"a2-7-001":["Für diese Aufgabe braucht man viel Disziplin.","This task requires a lot of discipline."],"a2-7-002":["Meine Schwester spielt Gitarre.","My sister plays the guitar."],"a2-7-003":["Morgen spielt meine Lieblingsband in Berlin.","My favourite band is playing in Berlin tomorrow."],"a2-7-004":["Ich mache einen Online-Kurs für Deutsch.","I am taking an online German course."],"a2-8-001":["Im Urlaub möchte ich Paragliding ausprobieren.","I would like to try paragliding on holiday."],"a2-8-002":["Mein Freund macht seit einem Jahr Parkour.","My friend has been doing parkour for a year."],"a2-8-003":["Als Kind bin ich oft geritten.","As a child I often went horseback riding."],"a2-8-004":["Im Winter gehen wir zum Schneeschuhwandern in die Berge.","In winter we go to the mountains for snowshoe hiking."],"a2-9-001":["Meine Großeltern wohnen auf einem Bauernhof.","My grandparents live on a farm."],"a2-9-002":["Das Haus ist seit vielen Jahren bewohnt.","The house has been inhabited for many years."],"a2-9-003":["Die Breite des Tisches beträgt einen Meter.","The table is one metre wide."],"a2-9-004":["Nach dem Sturm müssen wir das Dach reparieren.","After the storm we need to repair the roof."],"a2-10-001":["Vielen Dank für die nette Unterhaltung.","Thank you for the pleasant conversation."],"a2-10-002":["Die Band hat ein neues Album veröffentlicht.","The band has released a new album."],"a2-10-003":["Im Restaurant gibt es bayrisches Essen.","The restaurant serves Bavarian food."],"a2-10-004":["Das Buch steht auf der Bestsellerliste.","The book is on the bestseller list."],"a2-11-001":["Sie engagiert sich für den Umweltschutz.","She is involved in environmental protection."],"a2-11-002":["Die Zeit ist sehr schnell vergangen.","The time passed very quickly."],"a2-11-003":["Auf der Feier gibt es auch Getränke ohne Alkohol.","There are also alcohol-free drinks at the party."],"a2-11-004":["Die Arztpraxis öffnet um acht Uhr.","The medical practice opens at eight o’clock."],"a2-12-001":["Meine Kollegin kommt aus Äthiopien.","My colleague comes from Ethiopia."],"a2-12-002":["Seine guten Deutschkenntnisse haben mich beeindruckt.","His good German skills impressed me."],"a2-12-003":["Wir dekorieren den Raum für die Feier.","We are decorating the room for the celebration."],"a2-12-004":["Vielen Dank für Ihre Gastfreundschaft.","Thank you for your hospitality."]};const exampleLabels={en:"Example sentence",de:"Beispielsatz",hi:"उदाहरण वाक्य",gu:"ઉદાહરણ વાક્ય"};function isSaved(w){return w.ids.some(id=>bookmarks[id])}
search.addEventListener("input",()=>{pageNumber=0;renderReader()});savedOnly.addEventListener("change",()=>{pageNumber=0;renderReader()});updateLabels();

for(const [number,chapter] of Object.entries(chapters)){
 const n=Number(number);
 const card=document.createElement("a");card.className="reader-chapter-choice";card.href="a2-reader.html?chapter="+n;
 const numberBox=document.createElement("span");numberBox.className="reader-chapter-number";numberBox.textContent=String(n).padStart(2,"0");
 const label=document.createElement("strong");label.lang="de";label.translate=false;label.textContent=chapter.title;
 card.append(numberBox,label);picker.append(card);
 const option=document.createElement("option");option.value=number;option.textContent="Chapter "+number+" · "+chapter.title;chapterSelect.append(option);
}
function renderReader(){
 if(!hasChapter){
  readerContent.hidden=true;picker.hidden=false;
  document.getElementById("reader-title").textContent="Read vocabularies for A2";
  document.getElementById("reader-description").textContent="Choose one of the 12 chapters to open its dictionary.";
  document.getElementById("reader-kicker").textContent="A2 · CHAPTER DICTIONARY";
  document.title="Read A2 vocabularies · Hallo Deutsch";
  backLink.href="index.html#a2";
  return;
 }
 picker.hidden=true;readerContent.hidden=false;
 const chapter=chapters[chapterNumber],term=search.value.trim().toLocaleLowerCase(),words=uniqueWords(chapter.words).filter(w=>(!savedOnly.checked||isSaved(w))&&(!term||[w.german,w.english].some(x=>x.toLocaleLowerCase().includes(term)))),totalPages=Math.max(1,Math.ceil(words.length/10));updateLabels();
 pageNumber=Math.min(pageNumber,totalPages-1);
 document.title=chapter.title+" · A2 Vocabulary · Hallo Deutsch";
 document.getElementById("reader-kicker").textContent="A2 · CHAPTER "+chapterNumber+" · "+chapter.title.toLocaleUpperCase();
 document.getElementById("reader-title").textContent=chapter.title;
 document.getElementById("reader-description").textContent="Ten words per page. Tap a speaker to hear the German or English pronunciation.";
 document.getElementById("reader-count").textContent=words.length+" words";
 chapterSelect.value=String(chapterNumber);
 document.getElementById("reader-quiz-link").href="a2-chapter.html?chapter="+chapterNumber;
 backLink.href="a2-reader.html";
 const start=pageNumber*10,visible=words.slice(start,start+10);
 wordList.replaceChildren();
 visible.forEach(word=>{
  const row=document.createElement("article");row.className="reader-row";
  row.append(makeCell("German",word.german,"de-DE"));
  row.append(makeCell("English",word.english,"en-US"));const mark=document.createElement("button");mark.type="button";mark.className="reader-mark";mark.textContent=isSaved(word)?"★":"☆";mark.setAttribute("aria-pressed",String(isSaved(word)));mark.setAttribute("aria-label",labels()[isSaved(word)?5:4]);mark.onclick=()=>{const was=isSaved(word);word.ids.forEach(id=>{if(was)delete bookmarks[id];else bookmarks[id]=true});try{localStorage.setItem("hallo-a2-wordmarks",JSON.stringify(bookmarks))}catch(_){}renderReader()};row.append(mark);const example=word.ids.map(id=>exampleMap[id]).find(Boolean);if(example){const details=document.createElement("details");details.className="reader-example";const summary=document.createElement("summary");summary.textContent=exampleLabels[document.documentElement.lang]||exampleLabels.en;details.append(summary);for(const [i,txt] of example.entries()){const p=document.createElement("p");p.textContent=txt;p.lang=i?"en":"de";p.translate=false;details.append(p)}row.append(details)}
  wordList.append(row);
 });
 if(!words.length){const empty=document.createElement("p");empty.textContent=labels()[6];wordList.append(empty)}document.getElementById("reader-page-label").textContent=(words.length?start+1:0)+"–"+Math.min(start+10,words.length)+" of "+words.length+" · page "+(pageNumber+1)+" of "+totalPages;
 document.getElementById("reader-previous").disabled=pageNumber===0;
 document.getElementById("reader-next").disabled=pageNumber===totalPages-1;
 params.set("chapter",String(chapterNumber));params.set("page",String(pageNumber));
 history.replaceState(null,"",location.pathname+"?"+params.toString());
}
function makeCell(label,text,locale){
 const cell=document.createElement("div");cell.className="reader-cell"+(label==="English"?" english":"");
 const words=document.createElement("span");words.className="reader-cell-label";
 const small=document.createElement("small");small.textContent=label;
 const strong=document.createElement("strong");strong.textContent=text;strong.lang=locale.slice(0,2);strong.translate=false;words.append(small,strong);
 const button=document.createElement("button");button.className="speak-button";button.type="button";button.textContent="🔊";button.setAttribute("aria-label","Hear "+label+": "+text);
 button.addEventListener("click",()=>speak(text,locale));
 cell.append(words,button);return cell;
}
function speak(text,locale){
 const note=document.getElementById("speech-note");
 if(!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window)){note.textContent="Speech playback is not available in this browser.";return}
 speechSynthesis.cancel();
 let spoken=text;if(locale==="de-DE"){const reflexive=/^([^()]+?)\s*\(sich\)/i.exec(text);spoken=reflexive?"sich "+reflexive[1].trim():text.replace(/\s*\([^)]*\)/g,"").split(",")[0].trim()}
 const utterance=new SpeechSynthesisUtterance(spoken);utterance.lang=locale;utterance.rate=speed.value==="slow"?.72:1;
 const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith(locale.slice(0,2).toLowerCase()));
 if(voice)utterance.voice=voice;
 speechSynthesis.speak(utterance);note.textContent="Playing "+(locale==="de-DE"?"German":"English")+" pronunciation.";
}
const referrerIsLocal=(()=>{try{return !!document.referrer&&new URL(document.referrer).origin===location.origin}catch{return false}})();
backLink.addEventListener("click",event=>{if(referrerIsLocal&&hasChapter&&new URL(document.referrer).pathname.endsWith("/a2-reader.html")){event.preventDefault();history.back()}});
chapterSelect.addEventListener("change",()=>{chapterNumber=Number(chapterSelect.value);pageNumber=0;search.value="";savedOnly.checked=false;params.set("chapter",String(chapterNumber));params.set("page","0");history.pushState(null,"",location.pathname+"?"+params.toString());renderReader()});
document.getElementById("reader-previous").addEventListener("click",()=>{pageNumber--;renderReader()});
document.getElementById("reader-next").addEventListener("click",()=>{pageNumber++;renderReader()});
window.addEventListener("popstate",()=>{
 const restored=new URLSearchParams(location.search);params=restored;hasChapter=restored.has("chapter");
 if(restored.has("chapter")){
  chapterNumber=Math.min(12,Math.max(1,Math.trunc(Number(restored.get("chapter")))||1));
  pageNumber=Math.max(0,Math.trunc(Number(restored.get("page")))||0);
  chapterSelect.value=String(chapterNumber);
  renderReader();
 }else renderReader();
});
renderReader();
new MutationObserver(()=>updateLabels()).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});