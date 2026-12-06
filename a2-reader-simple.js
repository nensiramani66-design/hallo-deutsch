const chapters=window.a2Chapters;
const params=new URLSearchParams(location.search);
const hasChapter=params.has("chapter");
const chapterNumber=Math.min(12,Math.max(1,Math.trunc(Number(params.get("chapter")))||1));
let pageNumber=Math.max(0,Math.trunc(Number(params.get("page")))||0);
const picker=document.getElementById("reader-chapter-picker");
const readerContent=document.getElementById("reader-content");

const wordList=document.getElementById("reader-words");
const backLink=document.getElementById("reader-back");

for(const [number,chapter] of Object.entries(chapters)){
 const n=Number(number);
 const card=document.createElement("a");card.className="reader-chapter-choice";card.href="a2-reader.html?chapter="+n;
 const numberBox=document.createElement("span");numberBox.className="reader-chapter-number";numberBox.textContent=String(n).padStart(2,"0");
 const label=document.createElement("strong");label.lang="de";label.translate=false;label.textContent=chapter.title;
 card.append(numberBox,label);picker.append(card);

}
function renderReader(){
 if(!hasChapter){
  readerContent.hidden=true;picker.hidden=false;
  document.getElementById("reader-title").textContent="Read vocabularies for A2";
  document.getElementById("reader-description").textContent="Choose one of the 12 chapters to open its dictionary.";
  document.getElementById("reader-kicker").textContent="A2 · CHAPTER DICTIONARY";
  document.title="Read A2 vocabularies · Hallo Deutsch";
  backLink.href="./#a2";window.HalloI18n?.refresh();
  return;
 }
 picker.hidden=true;readerContent.hidden=false;
 const chapter=chapters[chapterNumber],words=chapter.words,totalPages=Math.ceil(words.length/10);
 pageNumber=Math.min(pageNumber,totalPages-1);
 document.title=chapter.title+" · A2 Vocabulary · Hallo Deutsch";
 document.getElementById("reader-kicker").textContent="A2 · CHAPTER "+chapterNumber+" · "+chapter.title.toLocaleUpperCase();
 document.getElementById("reader-title").textContent=chapter.title;document.getElementById("reader-title").translate=false;
 document.getElementById("reader-description").textContent="Ten words per page. Tap a speaker to hear the German or English pronunciation.";
 document.getElementById("reader-count").textContent=words.length+" words";


 backLink.href="a2-reader.html";const globalBack=document.querySelector(".hallo-global-back");if(globalBack)globalBack.href=backLink.href;
 const start=pageNumber*10,visible=words.slice(start,start+10);
 wordList.replaceChildren();
 visible.forEach(word=>{
  const row=document.createElement("article");row.className="reader-row";
  row.append(makeCell("German",word.german,"de-DE"));
  row.append(makeCell("English",word.english,"en-US"));
  wordList.append(row);
 });
 document.getElementById("reader-page-label").textContent=(start+1)+"–"+Math.min(start+10,words.length)+" of "+words.length+" · page "+(pageNumber+1)+" of "+totalPages;
 document.getElementById("reader-previous").disabled=pageNumber===0;
 document.getElementById("reader-next").disabled=pageNumber===totalPages-1;
 params.set("chapter",String(chapterNumber));params.set("page",String(pageNumber));
 try{history.replaceState(null,"",location.pathname+"?"+params.toString())}catch(_){}window.HalloI18n?.refresh();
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
 if(!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window)){note.textContent="Speech playback is not available in this browser.";window.HalloI18n?.refresh();return}
 speechSynthesis.cancel();
 let spoken=text;if(locale==="de-DE"){const reflexive=/^([^()]+?)\s*\(sich\)/i.exec(text);spoken=reflexive?"sich "+reflexive[1].trim():text.replace(/\s*\([^)]*\)/g,"").split(",")[0].trim()}const utterance=new SpeechSynthesisUtterance(spoken);utterance.lang=locale;
 const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith(locale.slice(0,2).toLowerCase()));
 if(voice)utterance.voice=voice;
 speechSynthesis.speak(utterance);note.textContent="Playing "+(locale==="de-DE"?"German":"English")+" pronunciation.";
}
function move(delta){const last=Math.ceil(chapters[chapterNumber].words.length/10)-1;const next=Math.max(0,Math.min(last,pageNumber+delta));if(next===pageNumber)return;pageNumber=next;renderReader();wordList.scrollIntoView({block:"start",behavior:"auto"});}
document.getElementById("reader-previous").addEventListener("click",()=>move(-1));
document.getElementById("reader-next").addEventListener("click",()=>move(1));
renderReader();