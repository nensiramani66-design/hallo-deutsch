const chapters=window.a2Chapters;
const params=new URLSearchParams(location.search);
const hasChapter=params.has("chapter");
const chapterNumber=Math.min(12,Math.max(1,Math.trunc(Number(params.get("chapter")))||1));
// p is the visible, one-based page number. Legacy page links remain zero-based.
const requested=params.has("p")?Number(params.get("p"))-1:Number(params.get("page"));
const readKey=n=>'hallo-a2-reader-page-v1-'+n;function lastPage(n){try{const p=Number(localStorage.getItem(readKey(n)));return Number.isInteger(p)&&p>=0?p:0}catch(_){return 0}}let pageNumber=Math.max(0,params.has('p')||params.has('page')?(Number.isFinite(requested)?Math.trunc(requested):0):lastPage(chapterNumber));
const PAGE_SIZE=10;
const chapter=hasChapter?chapters[chapterNumber]:null;
const chapterWords=chapter?chapter.words:[];
const totalPages=Math.max(1,Math.ceil(chapterWords.length/PAGE_SIZE));
let navigating=false;
try{history.scrollRestoration="manual"}catch(_){};
const picker=document.getElementById("reader-chapter-picker");
const readerContent=document.getElementById("reader-content");

const wordList=document.getElementById("reader-words");
const backLink=document.getElementById("reader-back");

if(!hasChapter)for(const [number,chapter] of Object.entries(chapters)){
 const n=Number(number);
 const card=document.createElement("a");card.className="reader-chapter-choice";card.href="a2-reader.html?chapter="+n;
 const numberBox=document.createElement("span");numberBox.className="reader-chapter-number";numberBox.textContent=String(n).padStart(2,"0");
 const label=document.createElement("strong");label.lang="de";label.translate=false;label.textContent=chapter.title;
 const meta=document.createElement('small');meta.className='reader-chapter-meta';meta.textContent=chapter.words.length+' · '+(Math.min(lastPage(n),Math.ceil(chapter.words.length/10)-1)+1)+' / '+Math.ceil(chapter.words.length/10);card.append(numberBox,label,meta);picker.append(card);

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
 if(picker.isConnected)picker.remove();readerContent.hidden=false;
 const words=chapterWords;
 pageNumber=Math.min(pageNumber,totalPages-1);try{localStorage.setItem(readKey(chapterNumber),String(pageNumber))}catch(_){}const practice=document.getElementById('reader-practice');practice.href='a2-vocabulary-practice.html?chapter='+chapterNumber;
 document.title=chapter.title+" · A2 Vocabulary · Hallo Deutsch";
 document.getElementById("reader-kicker").textContent="A2 · CHAPTER "+chapterNumber+" · "+chapter.title.toLocaleUpperCase();
 document.getElementById("reader-title").textContent=chapter.title;document.getElementById("reader-title").translate=false;
 document.getElementById("reader-description").textContent="Ten words per page. Tap a speaker to hear the German or English pronunciation.";



 backLink.href="a2-reader.html";const globalBack=document.querySelector(".hallo-global-back");if(globalBack)globalBack.href=backLink.href;
 const start=pageNumber*PAGE_SIZE,visible=words.slice(start,start+PAGE_SIZE);
 wordList.replaceChildren();
 visible.forEach(word=>{
  const row=document.createElement("article");row.className="reader-row";
  row.append(makeCell("German",word.german,"de-DE"));
  row.append(makeCell("English",word.english,"en-US"));
  if(word.contextExample){const eg=document.createElement('p');eg.className='a2-context-example';eg.lang='de';eg.translate=false;eg.textContent=word.contextExample;row.append(eg);}
  wordList.append(row);
 });
 updatePageLabels();
 document.getElementById("reader-previous").disabled=pageNumber===0;
 document.getElementById("reader-next").disabled=pageNumber===totalPages-1;
 params.set("chapter",String(chapterNumber));params.delete("page");params.set("p",String(pageNumber+1));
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
function updatePageLabels(){
 if(!hasChapter)return;
 const lang=document.documentElement.lang;
 const controls={en:["Practise this chapter","Start at page 1"],de:["Dieses Kapitel üben","Bei Seite 1 beginnen"],hi:["इस अध्याय का अभ्यास","पृष्ठ 1 से शुरू करें"],gu:["આ પ્રકરણનો અભ્યાસ","પૃષ્ઠ 1 થી શરૂ કરો"]}[lang]||["Practise this chapter","Start at page 1"];document.getElementById("reader-practice").textContent=controls[0];document.getElementById("reader-start-over").textContent=controls[1];const labels={en:["Page","of","Words"],de:["Seite","von","Wörter"],hi:["पृष्ठ","में से","शब्द"],gu:["પૃષ્ઠ","માંથી","શબ્દો"]}[lang]||["Page","of","Words"];
 const page=labels[0]+" "+(pageNumber+1)+" / "+totalPages;
 const range=labels[2]+" "+(pageNumber*PAGE_SIZE+1)+"–"+Math.min((pageNumber+1)*PAGE_SIZE,chapterWords.length)+" / "+chapterWords.length;
 document.getElementById("reader-page-top").textContent=page;
 document.getElementById("reader-page-bottom").textContent=page;
 document.getElementById("reader-count").textContent=range;
 document.getElementById("reader-word-range").textContent=range;
}
function resetScroll(){window.scrollTo({top:0,left:0,behavior:"instant"});}
function move(delta){
 if(!hasChapter||navigating)return;
 const next=Math.max(0,Math.min(totalPages-1,pageNumber+delta));
 if(next===pageNumber)return;
 navigating=true;
 if("speechSynthesis" in window)window.speechSynthesis.cancel();
 pageNumber=next;
 renderReader();
 // Keep the new page at its beginning, not the old button's scroll position.
 const summary=document.getElementById("reader-page-start");
 try{summary.focus({preventScroll:true})}catch(_){}
 resetScroll();
 window.requestAnimationFrame(()=>{resetScroll();window.requestAnimationFrame(()=>{resetScroll();navigating=false})});
}
document.getElementById('reader-start-over').addEventListener('click',()=>{if(pageNumber!==0)move(-pageNumber)});
document.getElementById("reader-previous").addEventListener("click",()=>move(-1));
document.getElementById("reader-next").addEventListener("click",()=>move(1));
window.addEventListener("a2-quiz-language",updatePageLabels);
renderReader();