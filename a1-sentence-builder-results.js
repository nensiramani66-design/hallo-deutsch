(() => {
  const levels=window.SENTENCE_BUILDER_LEVELS,p=new URLSearchParams(location.search),key=Object.hasOwn(levels,p.get("level"))?p.get("level"):"introduction",level=levels[key];
  const $=id=>document.getElementById(id),lang=()=>window.HalloI18n?.getLanguage()||document.documentElement.lang,tr=(en,de,hi,gu)=>({en,de,hi,gu})[lang()]||en;
  document.body.dataset.level=key;
  $("play-again").href="a1-sentence-builder-play.html?level="+encodeURIComponent(key)+"&restart=1";
  let report=null;try{report=JSON.parse(sessionStorage.getItem("a1SentenceBuilderResults_v2_"+key)||"null")}catch(_){}
  const summary=$("sb-review-summary"),root=$("sb-review-list");
  function make(tag,text,cls,protectedGerman=false){const e=document.createElement(tag);e.className=cls||"";e.textContent=text;if(protectedGerman){e.lang="de";e.translate=false;}else e.setAttribute("data-no-translate","true");return e;}
  function row(label,value,cls){const p=document.createElement("p");p.className=cls;p.append(make("span",label),make("strong",value,"",true));return p;}
  function render(){
    $("result-title").setAttribute("data-no-translate","true");$("result-title").textContent=(level.i18n?.[lang()]||level.theme)+" · "+tr("Sentence review","Satzrückblick","वाक्य समीक्षा","વાક્ય સમીક્ષા");
    $("play-again").setAttribute("data-no-translate","true");$("play-again").textContent=tr("Play again","Erneut spielen","फिर खेलें","ફરી રમો");
    summary.setAttribute("data-no-translate","true");
    if(!report||!Array.isArray(report.questions)){summary.textContent=tr("Your review is not available in this tab yet. Complete the sentences to see your results.","Deine Ergebnisse sind hier noch nicht verfügbar. Beende die Sätze.","अभी समीक्षा उपलब्ध नहीं है। परिणाम देखने के लिए वाक्य पूरे करें।","હજી સમીક્ષા ઉપલબ્ધ નથી. પરિણામ જોવા વાક્યો પૂર્ણ કરો.");root.hidden=true;return;}
    root.hidden=false;root.replaceChildren();
    const correct=report.questions.filter(q=>q.answeredCorrectly).length;
    summary.textContent=(level.i18n?.[lang()]||level.theme)+" · "+correct+" / "+level.tasks.length+" "+tr("correct","richtig","सही","સાચા")+" · "+tr("Score: ","Punkte: ","अंक: ","ગુણ: ")+(Number(report.score)||0)+"/"+(level.tasks.length*10);
    const correctLabel=tr("Correct sentence","Richtiger Satz","सही वाक्य","સાચું વાક્ય");
    report.questions.forEach(item=>{
      const task=level.tasks[item.number-1];if(!task)return;
      const card=document.createElement("article"),wrong=Array.isArray(item.wrongAttempts)?item.wrongAttempts:[];
      card.className="sb-review-card "+(wrong.length?"is-mistake":item.answeredCorrectly?"is-correct":"is-unanswered");
      card.append(make("p",tr("SENTENCE ","SATZ ","वाक्य ","વાક્ય ")+item.number+" / "+level.tasks.length,"sb-review-number"),make("h2",task.i18n?.[lang()]?.prompt||task.prompt));
      if(wrong.length){wrong.forEach((attempt,n)=>card.append(row(tr("Your attempt","Dein Versuch","आपका प्रयास","તમારો પ્રયાસ")+(wrong.length>1?" "+(n+1):""),attempt,"sb-review-wrong")));card.append(row(correctLabel,item.correctSentence||task.target,"sb-review-correct"));}
      else if(item.answeredCorrectly){card.append(make("p",item.correctSentence||task.target,"sb-review-correct-only",true));}
      else{card.append(row(tr("Not answered · Correct sentence","Nicht beantwortet · Richtiger Satz","उत्तर नहीं दिया · सही वाक्य","જવાબ નથી આપ્યો · સાચું વાક્ય"),task.target,"sb-review-unanswered"));}
      root.appendChild(card);
    });
  }
  render();new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
