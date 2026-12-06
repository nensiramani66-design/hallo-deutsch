(()=>{try{
const params=new URLSearchParams(location.search),chapterNumber=Math.min(12,Math.max(1,Math.trunc(Number(params.get("chapter")))||1));
const chapter=window.a2Chapters[chapterNumber],words=chapter.words,key="hallo-deutsch-a2-chapter-"+chapterNumber;
const state=window.A2QuizState.load(chapterNumber,words);
const answered=Object.keys(state.answers||{}).length,correct=Object.values(state.answers||{}).filter(answer=>answer.correct).length,complete=answered===words.length;
const pct=Math.round(correct/words.length*100);
document.title="Quiz result · "+chapter.title+" · Hallo Deutsch";
document.getElementById("result-kicker").textContent="A2 · CHAPTER "+chapterNumber+" · "+chapter.title.toLocaleUpperCase();
document.getElementById("result-title").textContent=complete?"Quiz complete":"Quiz submitted";
document.getElementById("result-count").textContent=answered+" of "+words.length+" answered";
document.getElementById("result-correct").textContent=correct+" correct";
document.getElementById("read-result").href="a2-reader.html?chapter="+chapterNumber;
document.getElementById("review-result").href="a2-chapter.html?chapter="+chapterNumber;
document.getElementById("restart-result").addEventListener("click",()=>{
 window.A2QuizState.reset(chapterNumber);
 location.href="a2-chapter.html?chapter="+chapterNumber;
});
if(!complete){
 const warning=document.getElementById("incomplete-message");warning.hidden=false;
 warning.textContent=(words.length-answered)+" questions were left unanswered. You can review or restart the quiz.";
 document.getElementById("score-message").textContent="Current score includes unanswered questions.";
 document.getElementById("review-result").href="a2-quiz-numbers.html?chapter="+chapterNumber;
 document.getElementById("review-result").textContent="Review quiz";
}else{
 document.getElementById("score-message").textContent=pct===100?"Perfect score! Your practice is paying off.":pct>=70?"Great progress. Every word you practise makes German feel more familiar.":"Good work finishing the chapter. Keep practising and watch your score grow.";
}
const ring=document.getElementById("ring-progress"),circumference=2*Math.PI*94;ring.style.strokeDasharray=String(circumference);ring.style.strokeDashoffset=String(circumference*(1-pct/100));document.getElementById("score-percent").textContent=pct+"%";


const wrongIndexes=Object.keys(state.answers).map(Number).filter(i=>!state.answers[i].correct);
if(wrongIndexes.length){const retry=document.createElement("button");retry.className="result-restart";retry.type="button";retry.textContent="Retry incorrect answers";retry.onclick=()=>{for(const i of wrongIndexes){delete state.answers[i];delete state.options[i]}state.finishAttempted=false;window.A2QuizState.save(chapterNumber,words,state);location.href="a2-chapter.html?chapter="+chapterNumber+"&word="+wrongIndexes[0]};document.querySelector(".result-actions").append(retry)}

window.A2QuizUI.refresh();
}catch(e){console.error(e);window.A2QuizUI?.error()}})();