(()=>{try{
const ui=window.A1QuizUI,params=new URLSearchParams(location.search);
const {number:chapterNumber,data:chapter,words,key:stateKey}=ui.chapter(params);
let state=ui.load(stateKey,words);
let index=ui.integer(params.get("word"),0,0,words.length-1);
const answerOptions=document.getElementById("answer-options");
const feedback=document.getElementById("answer-feedback");
const nextButton=document.getElementById("next-button");
const previousButton=document.getElementById("previous-button");
const questionPanel=document.getElementById("question-panel");
document.title="Chapter "+chapterNumber+" · "+chapter.title+" · Hallo Deutsch";
document.getElementById("quiz-chapter-kicker").textContent="A1 · CHAPTER "+chapterNumber;
document.getElementById("quiz-chapter-title").textContent=chapter.title;
document.querySelector(".quiz-back-link").href="a1-vocabulary.html";
document.getElementById("reader-result-link").href="a1-reader.html?chapter="+chapterNumber;
document.getElementById("quiz-number-link").href="quiz-numbers.html?chapter="+chapterNumber;
function shuffle(list){const copy=[...list];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy}
function category(word){
 const s=word.german.toLocaleLowerCase();
 if(/^(der|die|das|der\/die|die\/das)\b/.test(s))return "noun";
 if(/(?:en|ern|eln)$/.test(s.split(/[ ,]/)[0]))return "verb";
 return "other";
}
const kinds=words.map(category);
function getOptions(questionIndex){
 if(state.options[questionIndex])return state.options[questionIndex].map(i=>words[i]);
 const q=words[questionIndex],kind=kinds[questionIndex],seen=new Set();
 let pool=words.map((word,i)=>({word,i})).filter(x=>{if(x.i===questionIndex||x.word.german===q.german||x.word.english===q.english||seen.has(x.word.german))return false;seen.add(x.word.german);return true});
 let similar=pool.filter(x=>kinds[x.i]===kind);
 if(kind==="noun"){const gender=q.german.match(/^(der|die|das)\b/i)?.[1];if(gender){const matched=similar.filter(x=>new RegExp("^"+gender+"\\b","i").test(x.word.german));if(matched.length>=3)similar=matched}}
 if(similar.length<3)similar=pool;
 const selected=shuffle(similar).slice(0,3).map(x=>x.i);const all=shuffle([questionIndex,...selected]);state.options[questionIndex]=all;
 return all.map(i=>words[i]);
}
function score(){return Object.values(state.answers).filter(a=>a.correct).length}
function save(){ui.save(stateKey,state)}
function renderQuestion(){
 const question=words[index],currentOptions=getOptions(index),prior=state.answers[index];
 document.getElementById("question-count").textContent="Question "+(index+1)+" of "+words.length;
 document.getElementById("correct-count").textContent=score()+" correct";
 document.getElementById("english-word").textContent=question.english;
 answerOptions.replaceChildren();
 currentOptions.forEach(item=>{
  const button=document.createElement("button");button.type="button";button.className="answer-option";
  button.innerHTML='<span></span><span class="answer-mark" aria-hidden="true"></span>';
  button.querySelector("span").textContent=item.german;
  const right=item.german===question.german;
  if(prior){
   button.disabled=true;
   if(right){button.classList.add("is-correct");button.querySelector(".answer-mark").textContent="✓"}
   else if(!prior.correct){button.classList.add("is-wrong");button.querySelector(".answer-mark").textContent="×"}
   if(item.german===prior.selected&&!prior.correct)button.classList.add("was-selected");
  } else button.addEventListener("click",()=>choose(item));
  answerOptions.append(button);
 });
 feedback.hidden=!prior;feedback.className="feedback"+(prior&&!prior.correct?" is-wrong":"");
 if(prior){feedback.innerHTML='<span class="feedback-icon" aria-hidden="true"></span><span></span>';feedback.querySelector(".feedback-icon").textContent=prior.correct?"✓":"×";feedback.querySelector("span:last-child").textContent=ui.feedback(question,prior.correct)}
 const answeredCount=Object.keys(state.answers).length,pct=Math.round(answeredCount/words.length*100);
 document.getElementById("progress-fill").style.width=pct+"%";document.querySelector(".progress-track").setAttribute("aria-valuenow",String(pct));
 previousButton.disabled=index===0;
 nextButton.disabled=!prior;
 nextButton.querySelector("span:first-child").textContent=index===words.length-1?"Review & submit":"Next word";
 nextButton.querySelector("span:last-child").textContent="→";ui.refresh();
}
function choose(item){
 if(state.answers[index])return;
 state.answers[index]={selected:item.german,correct:item.german===words[index].german};save();renderQuestion();
}
function move(delta){index+=delta;params.set("word",String(index));try{history.replaceState(null,"",location.pathname+"?"+params.toString())}catch(_){}renderQuestion()}
nextButton.addEventListener("click",()=>{if(!state.answers[index])return;if(index===words.length-1){location.href="quiz-numbers.html?chapter="+chapterNumber;return}move(1)});
previousButton.addEventListener("click",()=>{if(index>0)move(-1)});
window.addEventListener("a1-quiz-language",()=>{const prior=state.answers[index];if(prior)feedback.querySelector("span:last-child").textContent=ui.feedback(words[index],prior.correct)});
window.addEventListener("pageshow",e=>{if(e.persisted){state=ui.load(stateKey,words);renderQuestion()}});
renderQuestion();
}catch(error){console.error("A1 vocabulary quiz",error);window.A1QuizUI?.error()}})();
