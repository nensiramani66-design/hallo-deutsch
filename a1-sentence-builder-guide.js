(() => {
  const levels=window.SENTENCE_BUILDER_LEVELS,p=new URLSearchParams(location.search),key=Object.hasOwn(levels,p.get("level"))?p.get("level"):"introduction",level=levels[key];
  const $=id=>document.getElementById(id),lang=()=>window.HalloI18n?.getLanguage()||document.documentElement.lang,tr=(en,de,hi,gu)=>({en,de,hi,gu})[lang()]||en;
  const back="a1-sentence-builder-play.html?level="+encodeURIComponent(key)+"&resume=1";
  document.body.dataset.level=key;$("guide-back").href=back;$("guide-return").href=back;
  const list=$("sb-guide-list");
  function localize(){
    $("guide-title").setAttribute("data-no-translate","true");$("guide-title").textContent=tr("How are these sentences built?","Wie sind diese Sätze aufgebaut?","ये वाक्य कैसे बनते हैं?","આ વાક્યો કેવી રીતે બને છે?");
    $("guide-subtitle").setAttribute("data-no-translate","true");$("guide-subtitle").textContent=(level.i18n?.[lang()]||level.theme)+" · "+tr("Simple explanations for all ten sentences.","Einfache Erklärungen für alle zehn Sätze.","सभी दस वाक्यों की सरल व्याख्या।","બધાં દસ વાક્યોની સરળ સમજૂતી.");
    list.replaceChildren();level.tasks.forEach((task,i)=>{
      const card=document.createElement("article");card.className="sb-guide-card";card.id="sentence-"+(i+1);
      const link=document.createElement("a");link.className="sb-guide-question-link";link.href="a1-sentence-builder-play.html?level="+encodeURIComponent(key)+"&question="+(i+1);link.setAttribute("aria-label",tr("Return to sentence ","Zurück zu Satz ","वाक्य पर वापस जाएँ ","વાક્ય પર પાછા જાઓ ")+(i+1));link.textContent="←";
      const label=document.createElement("p");label.className="sb-chapter-label";label.setAttribute("data-no-translate","true");label.textContent=tr("SENTENCE ","SATZ ","वाक्य ","વાક્ય ")+(i+1)+" / 10";
      const h=document.createElement("h2");h.lang="de";h.translate=false;h.textContent=task.target;
      const note=document.createElement("p");note.setAttribute("data-no-translate","true");note.textContent=task.i18n?.[lang()]?.note||task.note;
      card.append(link,label,h,note);list.appendChild(card);
    });
  }
  localize();new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
