(() => {
  "use strict";
  const levels = window.SENTENCE_BUILDER_LEVELS;
  const params = new URLSearchParams(location.search);
  const requestedLevel=params.get("level");
  const levelKey=Object.hasOwn(levels,requestedLevel)?requestedLevel:"introduction";
  const level = levels[levelKey] || levels.introduction;
  const tasks = level.tasks;
  const progressKey = "a1SentenceBuilder_v2_" + levelKey;
  const resultKey = "a1SentenceBuilderResults_v2_" + levelKey;
  if (params.get("restart") === "1") {
    try { sessionStorage.removeItem(progressKey); sessionStorage.removeItem(resultKey); } catch (_) {}
  }
  let current = Math.max(0, Math.min(tasks.length - 1, (Number.parseInt(params.get("question")||"1",10)||1) - 1));
  let score = 0;
  let attempts = 0;
  let hintShown = false;
  let locked = false;
  let answer = [];
  let bank = [];
  let review = tasks.map(() => ({wrongAttempts:[], answeredCorrectly:false}));

  try {
    const saved = JSON.parse(sessionStorage.getItem(progressKey) || "null");
    if (saved && Array.isArray(saved.review) && saved.review.length === tasks.length) {
      review = saved.review;
      score = Number(saved.score) || 0;
      if (!params.has("question")) current = Math.max(0, Math.min(tasks.length - 1, Number(saved.current) || 0));
    }
  } catch (_) {}
  const $ = (id) => document.getElementById(id);
  const image = $("sb-scene-image");
  $("sb-level-label").textContent = "Level " + (Object.values(levels).indexOf(level) + 1);
  $("sb-level-title").textContent = levelKey === "introduction" ? level.title : level.theme;
  document.body.dataset.level = levelKey;
  $("sb-question-picker").href = "a1-sentence-builder-questions.html?level=" + encodeURIComponent(levelKey) + "&resume=1";
  document.querySelector(".sb-explain-link").href = "a1-sentence-builder-guide.html?level=" + encodeURIComponent(levelKey);

  // Keep the existing language selector, but use just one compact navigation bar.
  const globalNav = document.querySelector(".hallo-global-nav");
  const languageControl = globalNav?.querySelector(".hallo-global-language");
  const compactHeader = document.querySelector(".game-header");
  if (languageControl && compactHeader) {
    compactHeader.appendChild(languageControl);
    globalNav.hidden = true;
  }

  function save() {
    try { sessionStorage.setItem(progressKey, JSON.stringify({current, score, review})); } catch (_) {}
  }
  function shuffle(items) {
    for (let i=items.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1)); [items[i],items[j]]=[items[j],items[i]];
    }
    return items;
  }
  function showFeedback(message, wrong) {
    const node=$("sb-feedback"); node.textContent=message;
    node.classList.toggle("is-wrong",Boolean(wrong)); node.hidden=false;
  }
  const language=()=>window.HalloI18n?.getLanguage()||document.documentElement.lang||"en";
  const local=(task,key)=>task.i18n?.[language()]?.[key]||task[key];
  const ui=(en,de,hi,gu)=>({en,de,hi,gu})[language()]||en;
  const labels=()=>({title:level.i18n?.[language()]||(levelKey==="introduction"?level.title:level.theme),empty:ui("Your sentence will appear here.","Dein Satz erscheint hier.","आपका वाक्य यहाँ दिखाई देगा।","તમારું વાક્ય અહીં દેખાશે."),correct:ui("Correct!","Richtig!","सही!","સાચું!"),wrong:ui("Not quite. The correct sentence is shown below.","Nicht ganz. Unten steht der richtige Satz.","सही नहीं। सही वाक्य नीचे दिया गया है।","સાચું નથી. સાચું વાક્ય નીચે છે.")});
  function lexical(text){
    const words=text.replace(/[.!?]$/,"").split(" ");
    if(/^(Ich|Du|Wir|Er|Der|Die|Das|Unsere|Wo|Wie|Was|Ist|Haben|Kann|Warum|Vor|Am|Im|Neben|Unter|Durch|Heute|Jetzt)$/u.test(words[0])) words[0]=words[0].toLowerCase();
    return words;
  }
  function displayWord(tile,index,count){
    const word=tile.word;
    return (index===0?word.charAt(0).toUpperCase()+word.slice(1):word)+(index===count-1&&!bank.length?tasks[current].target.slice(-1):"");
  }
  function buildSentence(items){return items.map((tile,index)=>displayWord(tile,index,items.length)).join(" ");}
  function makeBank(task){return shuffle(lexical(task.target).map((word,id)=>({word,id})));}
  function localize(){
    const task=tasks[current],l=labels();
    for(const id of ["sb-prompt","sb-hint","sb-level-title","sb-feedback","sb-level-label","sb-round","sb-score","sb-next-button","sb-explain-link"]){$(id).setAttribute("data-no-translate","true");}
    $("sb-level-title").textContent=l.title;$("sb-prompt").textContent=local(task,"prompt");$("sb-hint").textContent=local(task,"hint");
    $("sb-level-label").textContent=ui("Level ","Stufe ","स्तर ","સ્તર ")+(Object.values(levels).indexOf(level)+1);
    $("sb-round").textContent=ui("Sentence ","Satz ","वाक्य ","વાક્ય ")+(current+1)+ui(" of "," von "," / "," / ")+tasks.length;
    $("sb-score").textContent=ui("Score: ","Punkte: ","अंक: ","ગુણ: ")+score+"/"+(tasks.length*10);
    $("sb-next-button").textContent=(current===tasks.length-1?ui("Submit sentences","Sätze abgeben","वाक्य जमा करें","વાક્યો સબમિટ કરો"):ui("Next sentence","Nächster Satz","अगला वाक्य","આગળનું વાક્ય"))+" →";
    $("sb-explain-link").textContent=ui("Why is it built this way? Read the simple explanation →","Warum ist der Satz so aufgebaut? Einfache Erklärung →","यह वाक्य इस तरह क्यों बना है? सरल व्याख्या पढ़ें →","વાક્ય આ રીતે કેમ બન્યું છે? સરળ સમજૂતી વાંચો →");
    if(!$("sb-feedback").hidden)$("sb-feedback").textContent=review[current].answeredCorrectly?l.correct+" "+local(task,"note"):l.wrong;
    const empty=document.querySelector(".sb-empty-note");if(empty){empty.setAttribute("data-no-translate","true");empty.textContent=l.empty;}
  }
  function renderTiles() {
    const answerNode=$("sb-answer-zone"), bankNode=$("sb-word-bank");
    answerNode.replaceChildren(); bankNode.replaceChildren();
    if (!answer.length) {
      const empty=document.createElement("span"); empty.className="sb-empty-note";
      empty.setAttribute("data-no-translate","true");empty.textContent=labels().empty; answerNode.appendChild(empty);
    }
    answer.forEach((tile,index)=>{
      const button=document.createElement("button"); button.type="button"; button.className="sb-tile";
      button.lang="de";button.translate=false;button.textContent=displayWord(tile,index,answer.length);button.setAttribute("aria-label",button.textContent);
      button.disabled=locked; button.addEventListener("click",()=>{
        if(locked)return; bank.push(answer.splice(index,1)[0]); renderTiles();
      }); answerNode.appendChild(button);
    });
    bank.forEach((tile,index)=>{
      const button=document.createElement("button"); button.type="button"; button.className="sb-tile";
      button.lang="de";button.translate=false;button.textContent=tile.word;button.disabled=locked; button.addEventListener("click",()=>{
        if(locked)return; answer.push(bank.splice(index,1)[0]); renderTiles();
      }); bankNode.appendChild(button);
    });
    $("sb-check-button").disabled=locked||bank.length!==0||!answer.length;
  }
  function renderNav() {
    const nav=$("sb-question-nav"); nav.replaceChildren();
    tasks.forEach((_,index)=>{
      const b=document.createElement("button"); b.type="button"; b.textContent=String(index+1);
      b.setAttribute("aria-label","Open sentence "+(index+1));
      if(index===current)b.classList.add("is-current");
      if(review[index].answeredCorrectly)b.classList.add("is-complete");
      b.addEventListener("click",()=>{current=index;render();document.querySelector(".sb-board").scrollIntoView({block:"start",behavior:"smooth"});});
      nav.appendChild(b);
    });
  }
  function render() {
    const task=tasks[current], scene=level.scenes[Math.floor(current/2)];
    attempts=0; hintShown=false;
    $("sb-round").textContent="Sentence "+(current+1)+" of "+tasks.length;
    $("sb-score").textContent="Score: "+score;
    $("sb-progress").style.width=(((current+1)/tasks.length)*100)+"%";
    $("sb-progressbar").setAttribute("aria-valuenow",String(current+1));
    image.src=scene.desktop; image.alt=scene.alt;
    $("sb-prompt").textContent=task.prompt;
    $("sb-hint").textContent=task.hint;
    $("sb-hint").hidden=true; $("sb-hint-button").setAttribute("aria-expanded","false");
    $("sb-feedback").hidden=true; $("sb-correction").hidden=true;
    $("sb-answer-zone").classList.remove("is-wrong","is-correct");
    const prior=review[current];
    $("sb-next-button").textContent=current===tasks.length-1?"Submit sentences →":"Next sentence →";
    if(prior.answeredCorrectly){
      locked=true; answer=lexical(prior.correctSentence||task.target).map(word=>({word}));
      bank=[]; $("sb-correction").hidden=false; $("sb-wrong-answer").hidden=true;
      $("sb-correct-text").textContent=prior.correctSentence||task.target;
      $("sb-answer-zone").classList.add("is-correct"); $("sb-check-button").hidden=true;
      $("sb-next-button").hidden=false;
    } else {
      locked=false; answer=[]; bank=makeBank(task);
      $("sb-check-button").hidden=false; $("sb-next-button").hidden=true;
    }
    renderTiles(); renderNav(); localize(); save();
  }
  $("sb-hint-button").addEventListener("click",()=>{
    const node=$("sb-hint"); node.hidden=!node.hidden;
    $("sb-hint-button").setAttribute("aria-expanded",String(!node.hidden));
    if(!node.hidden){hintShown=true;review[current].hintUsed=true;save();}
  });
  $("sb-reset-button").addEventListener("click",()=>{
    if(locked)return;
    bank=makeBank(tasks[current]);
    answer=[]; $("sb-answer-zone").classList.remove("is-wrong","is-correct"); renderTiles();
  });
  $("sb-check-button").addEventListener("click",()=>{
    if(locked||bank.length!==0||!answer.length)return;
    const task=tasks[current], built=buildSentence(answer);
    const norm=s=>{const t=s.trim().replace(/\s+/g," ").replace(/[.!?]$/,"");return t.charAt(0).toLocaleLowerCase("de")+t.slice(1);};
    const correct=[task.target,...(task.accepted||[])].some(value=>norm(value)===norm(built));
    const record=review[current];
    locked=true;
    if(correct){
      if(!record.answeredCorrectly)score+=(attempts===0&&!hintShown&&!record.hintUsed&&!record.wrongAttempts.length?10:5);
      record.answeredCorrectly=true; record.correctSentence=built;
      showFeedback(labels().correct+" "+local(task,"note"),false);
      $("sb-answer-zone").classList.add("is-correct");
      $("sb-correction").hidden=false; $("sb-wrong-answer").hidden=true;
      $("sb-correct-text").textContent=built;
    } else {
      attempts++;
      record.wrongAttempts.push(built);
      showFeedback(labels().wrong,true);
      $("sb-answer-zone").classList.add("is-wrong");
      $("sb-correction").hidden=false; $("sb-wrong-answer").hidden=false;
      $("sb-attempt-text").textContent=built; $("sb-correct-text").textContent=task.target;
      $("sb-explain-link").href="a1-sentence-builder-guide.html?level="+encodeURIComponent(levelKey)+"#sentence-"+(current+1);
    }
    $("sb-check-button").hidden=true; $("sb-next-button").hidden=false;
    $("sb-next-button").textContent=current===tasks.length-1?"Submit sentences →":"Next sentence →";
    $("sb-score").textContent="Score: "+score; save(); renderTiles(); localize();
  });
  $("sb-next-button").addEventListener("click",()=>{
    if(current===tasks.length-1){
      const report={level:levelKey,title:level.title,score,questions:tasks.map((task,index)=>({
        number:index+1,prompt:task.prompt,correctSentence:review[index].correctSentence||task.target,
        answeredCorrectly:Boolean(review[index].answeredCorrectly),
        wrongAttempts:review[index].wrongAttempts||[]
      }))};
      try { sessionStorage.setItem(resultKey,JSON.stringify(report)); } catch (_) {}
      location.href="a1-sentence-builder-results.html?level="+encodeURIComponent(levelKey);
      return;
    }
    current++; attempts=0; hintShown=false; render();
  });
  for(const id of ["sb-attempt-text","sb-correct-text"]){$(id).lang="de";$(id).translate=false;}
  new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  render();
})();

