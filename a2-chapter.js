(()=>{try{
const chapterData=window.a2Chapters;
const params=new URLSearchParams(location.search);
const chapterNumber=Math.min(12,Math.max(1,Math.trunc(Number(params.get("chapter")))||1));
const chapter=chapterData[chapterNumber],words=chapter.words;
const state=window.A2QuizState.load(chapterNumber,words);
let index=Math.max(0,Math.min(words.length-1,Math.trunc(Number(params.get("word")))||0));
const answerOptions=document.getElementById("answer-options");
const feedback=document.getElementById("answer-feedback");
const nextButton=document.getElementById("next-button");
const previousButton=document.getElementById("previous-button");
const questionPanel=document.getElementById("question-panel");
document.title="Chapter "+chapterNumber+" · "+chapter.title+" · Hallo Deutsch";
document.getElementById("quiz-chapter-kicker").textContent="A2 · CHAPTER "+chapterNumber;
document.getElementById("quiz-chapter-title").textContent=chapter.title;
document.querySelector(".quiz-back-link").href="a2-vocabulary.html";
document.getElementById("reader-result-link").href="a2-reader.html?chapter="+chapterNumber;
document.getElementById("quiz-more-practice").href="a2-vocabulary-practice.html?chapter="+chapterNumber;
document.getElementById("quiz-number-link").href="a2-quiz-numbers.html?chapter="+chapterNumber;
function shuffle(list){const copy=[...list];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy}
function category(word){
 const s=word.german.toLocaleLowerCase();
 if(/^(der|die|das|der\/die|die\/das)\b/.test(s))return "noun";
 if(/(?:en|ern|eln)$/.test(s.split(/[ ,]/)[0]))return "verb";
 return "other";
}
function getOptions(questionIndex){
 const cached=state.options[questionIndex], target=words[questionIndex];
 if(Array.isArray(cached)&&cached.length===4&&cached.includes(questionIndex)&&cached.every(i=>Number.isInteger(i)&&words[i])&&new Set(cached.map(i=>words[i].german)).size===4&&(state.answers[questionIndex]||cached.every(i=>i===questionIndex||!window.A2VocabularyOverlap(words[i],target))))return cached.map(i=>words[i]);
 const q=words[questionIndex],kind=category(q);
 let pool=words.map((word,i)=>({word,i})).filter(x=>x.i!==questionIndex&&x.word.german!==q.german&&!window.A2VocabularyOverlap(x.word,q));
 const seen=new Set();pool=pool.filter(x=>{if(seen.has(x.word.german))return false;seen.add(x.word.german);return true});
 let similar=pool.filter(x=>category(x.word)===kind);
 if(kind==="noun"){const gender=q.german.match(/^(der|die|das)\b/i)?.[1];if(gender){const matched=similar.filter(x=>new RegExp("^"+gender+"\\b","i").test(x.word.german));if(matched.length>=3)similar=matched}}
 if(similar.length<3)similar=pool;
 const selected=shuffle(similar).slice(0,3).map(x=>x.i);const all=shuffle([questionIndex,...selected]);state.options[questionIndex]=all;
 return all.map(i=>words[i]);
}
function score(){return Object.values(state.answers).filter(a=>a.correct).length}
function save(){window.A2QuizState.save(chapterNumber,words,state)}
function renderQuestion(){
 const question=words[index],currentOptions=getOptions(index),prior=state.answers[index];
 document.getElementById("question-count").textContent="Question "+(index+1)+" of "+words.length;
 document.getElementById("correct-count").textContent=score()+" correct";
 const prompt=document.getElementById("english-word");prompt.lang="en";prompt.translate=false;prompt.textContent=question.english;
 answerOptions.replaceChildren();
 currentOptions.forEach(item=>{
  const button=document.createElement("button");button.type="button";button.className="answer-option";button.lang="de";button.translate=false;
  button.innerHTML='<span></span><span class="answer-mark" aria-hidden="true"></span>';
  button.querySelector("span").textContent=item.german;
  const right=item.id===question.id;
  if(prior){
   button.disabled=true;
   if(right){button.classList.add("is-correct");button.querySelector(".answer-mark").textContent="✓"}
   else if(!prior.correct&&(item.german===prior.selected||item.previousGerman===prior.selected)){button.classList.add("is-wrong");button.querySelector(".answer-mark").textContent="×"}
   if((item.german===prior.selected||item.previousGerman===prior.selected)&&!prior.correct)button.classList.add("was-selected");
  } else button.addEventListener("click",()=>choose(item));
  answerOptions.append(button);
 });
 feedback.hidden=!prior;feedback.className="feedback"+(prior&&!prior.correct?" is-wrong":"");
 if(prior){feedback.innerHTML='<span class="feedback-icon" aria-hidden="true"></span><span></span>';feedback.querySelector(".feedback-icon").textContent=prior.correct?"✓":"×";const message=feedback.querySelector("span:last-child");message.replaceChildren();const intro=document.createElement("span");intro.textContent=window.HalloI18n?.t(prior.correct?"Correct!":"The correct answer is")||(prior.correct?"Correct!":"The correct answer is");message.append(intro,document.createTextNode(" "));const de=document.createElement("span");de.lang="de";de.translate=false;de.textContent=question.german;const en=document.createElement("span");en.lang="en";en.translate=false;en.textContent=" — “"+question.english+"”";message.append(de,en)}
 const answeredCount=Object.keys(state.answers).length,pct=Math.round(answeredCount/words.length*100);
 document.getElementById("progress-fill").style.width=pct+"%";document.querySelector(".progress-track").setAttribute("aria-valuenow",String(pct));
 previousButton.disabled=index===0;
 nextButton.disabled=!prior;
 nextButton.querySelector("span:first-child").textContent=index===words.length-1?"Review & submit":"Next word";
 nextButton.querySelector("span:last-child").textContent="→";window.A2QuizUI.refresh();
}
function choose(item){
 if(state.answers[index])return;
 state.answers[index]={selected:item.german,selectedId:item.id,correct:item.id===words[index].id};window.A2QuizState.recordMistake(chapterNumber,words[index].id,state.answers[index].correct);save();renderQuestion();
}
nextButton.addEventListener("click",()=>{if(index===words.length-1&&state.answers[index]){location.href="a2-quiz-numbers.html?chapter="+chapterNumber;return}if(index<words.length-1&&state.answers[index]){index++;params.set("word",String(index));try{history.replaceState(null,"",location.pathname+"?"+params.toString())}catch(_){}renderQuestion()}});
previousButton.addEventListener("click",()=>{if(index>0){index--;params.set("word",String(index));try{history.replaceState(null,"",location.pathname+"?"+params.toString())}catch(_){}renderQuestion()}});
window.addEventListener("a2-quiz-language",renderQuestion);
renderQuestion();
}catch(e){console.error(e);window.A2QuizUI?.error()}})();