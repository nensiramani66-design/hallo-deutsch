(() => {
  const levels=window.SENTENCE_BUILDER_LEVELS;
  const p=new URLSearchParams(location.search);
  const key=p.get("level")||"introduction";
  const level=levels[key]||levels.introduction;
  document.body.dataset.level=key;
  const subtitle=document.getElementById("picker-level-name");subtitle.setAttribute("data-no-translate","true");const refresh=()=>{const lang=document.documentElement.lang;subtitle.textContent=(level.i18n?.[lang]||level.theme)+" · "+({en:"Choose a question from 1 to 10.",de:"Wähle eine Frage von 1 bis 10.",hi:"1 से 10 तक एक प्रश्न चुनें।",gu:"1 થી 10 સુધીનો પ્રશ્ન પસંદ કરો."}[lang]||"Choose a question from 1 to 10.");};refresh();new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  document.getElementById("picker-back").href="a1-sentence-builder-play.html?level="+encodeURIComponent(key)+"&resume=1";
  const grid=document.getElementById("sb-picker-grid");
  for(let n=1;n<=level.tasks.length;n++){
    const a=document.createElement("a");
    a.href="a1-sentence-builder-play.html?level="+encodeURIComponent(key)+"&question="+n;
    a.textContent=String(n);a.setAttribute("aria-label","Open sentence "+n);
    grid.appendChild(a);
  }
})();

