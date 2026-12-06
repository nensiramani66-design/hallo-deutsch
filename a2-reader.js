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
function isSaved(w){return w.ids.some(id=>bookmarks[id])}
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
  row.append(makeCell("English",word.english,"en-US"));const mark=document.createElement("button");mark.type="button";mark.className="reader-mark";mark.textContent=isSaved(word)?"★":"☆";mark.setAttribute("aria-pressed",String(isSaved(word)));mark.setAttribute("aria-label",labels()[isSaved(word)?5:4]);mark.onclick=()=>{const was=isSaved(word);word.ids.forEach(id=>{if(was)delete bookmarks[id];else bookmarks[id]=true});try{localStorage.setItem("hallo-a2-wordmarks",JSON.stringify(bookmarks))}catch(_){}renderReader()};row.append(mark);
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