(()=>{try{
const ui=window.A1QuizUI,params=new URLSearchParams(location.search);
const {number:chapterNumber,data:chapter,words,key}=ui.chapter(params);
const state=ui.load(key,words);
const answered=Object.keys(state.answers||{}).length,correct=Object.values(state.answers||{}).filter(answer=>answer.correct).length,complete=answered===words.length;
const pct=Math.round(correct/words.length*100);
document.title="Quiz result · "+chapter.title+" · Hallo Deutsch";
document.getElementById("result-kicker").textContent="A1 · CHAPTER "+chapterNumber+" · "+chapter.title.toLocaleUpperCase();
document.getElementById("result-title").textContent=complete?"Quiz complete":"Quiz submitted";
document.getElementById("result-count").textContent=answered+" of "+words.length+" answered";
document.getElementById("result-correct").textContent=correct+" correct";
document.getElementById("read-result").href="a1-reader.html?chapter="+chapterNumber;
document.getElementById("review-result").href="chapter-1.html?chapter="+chapterNumber;
document.getElementById("restart-result").addEventListener("click",()=>{
 ui.clear(key);
 location.href="chapter-1.html?chapter="+chapterNumber;
});
if(!complete){
 const warning=document.getElementById("incomplete-message");warning.hidden=false;
 warning.textContent=(words.length-answered)+" questions were left unanswered. You can review or restart the quiz.";
 document.getElementById("score-message").textContent="Current score includes unanswered questions.";
 document.getElementById("review-result").href="quiz-numbers.html?chapter="+chapterNumber;
 document.getElementById("review-result").textContent="Review quiz";
}else{
 document.getElementById("score-message").textContent=pct===100?"Perfect score! Your practice is paying off.":pct>=70?"Great progress. Every word you practise makes German feel more familiar.":"Good work finishing the chapter. Keep practising and watch your score grow.";
}
const ring=document.getElementById("ring-progress"),circumference=2*Math.PI*94;
ring.style.strokeDasharray=String(circumference);ring.style.strokeDashoffset=String(circumference*(1-pct/100));
document.getElementById("score-percent").textContent=pct+"%";
document.querySelector(".hallo-global-back").href="quiz-numbers.html?chapter="+chapterNumber;
ui.refresh();
window.addEventListener("pageshow",e=>{if(e.persisted)location.reload()});

}catch(error){console.error("A1 vocabulary results",error);window.A1QuizUI?.error()}})();
