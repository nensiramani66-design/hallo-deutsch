/* Shared active-attempt navigation guard for all A1 practice exams. */
(() => {
  'use strict';
  let active=false, leaving=false, abandoned=false, dialog=null;
  const beforeUnload=event=>{
    if(!active||leaving)return;
    event.preventDefault();
    event.returnValue='';
  };
  function closeDialog(){
    if(dialog){if(dialog.open)dialog.close();dialog.remove();dialog=null;}
  }
  function start(){
    if(active)return;
    active=true;leaving=false;abandoned=false;
    window.addEventListener('beforeunload',beforeUnload);
  }
  function finish(){
    active=false;leaving=false;abandoned=false;
    window.removeEventListener('beforeunload',beforeUnload);
    closeDialog();
  }
  function leave(url){
    closeDialog();
    leaving=true;
    window.removeEventListener('beforeunload',beforeUnload);
    try{location.assign(url);}catch(error){
      leaving=false;
      if(active)window.addEventListener('beforeunload',beforeUnload);
    }
  }
  function ask(url){
    if(dialog)return;
    const lang=document.documentElement.lang.split('-')[0];
    const strings={
      en:['Leave exam?','Your current answers will be lost. The timer will restart the next time you start an exam.','No, stay','Yes, leave'],
      de:['Prüfung verlassen?','Deine bisherigen Antworten gehen verloren. Beim nächsten Start beginnt die Zeit von vorne.','Nein, bleiben','Ja, verlassen'],
      hi:['परीक्षा छोड़ें?','आपके वर्तमान उत्तर मिट जाएंगे। अगली बार परीक्षा शुरू करने पर समय फिर से शुरू होगा।','नहीं, रुकें','हाँ, छोड़ें'],
      gu:['પરીક્ષા છોડવી?','તમારા હાલના જવાબો ગુમાશે. આગલી વખતે પરીક્ષા શરૂ કરશો ત્યારે સમય ફરીથી શરૂ થશે.','ના, રહો','હા, છોડો']
    };
    const [title,explanation,stayText,leaveText]=strings[lang]||strings.en;
    if(typeof HTMLDialogElement==='undefined'||typeof HTMLDialogElement.prototype.showModal!=='function'){
      if(window.confirm(title+'\n\n'+explanation))leave(url);
      return;
    }
    const d=document.createElement('dialog');
    d.setAttribute('aria-labelledby','exam-exit-title');
    d.setAttribute('aria-describedby','exam-exit-copy');
    d.style.cssText='box-sizing:border-box;width:min(92vw,440px);max-width:92vw;border:1px solid #c9dec5;border-radius:16px;padding:24px;color:#183e32;background:#fff;box-shadow:0 12px 50px #0004';
    const h=document.createElement('h2');h.id='exam-exit-title';h.textContent=title;h.style.cssText='margin:0 0 12px;font-size:1.35rem';
    const p=document.createElement('p');p.id='exam-exit-copy';p.textContent=explanation;p.style.cssText='line-height:1.5;margin:0 0 22px';
    const buttons=document.createElement('div');buttons.style.cssText='display:flex;flex-wrap:wrap;justify-content:flex-end;gap:10px';
    const no=document.createElement('button');no.type='button';no.textContent=stayText;
    no.style.cssText='min-height:44px;padding:10px 15px;border:1px solid #b9cbb4;border-radius:9px;background:#fff;color:#183e32;font:inherit;font-weight:700;cursor:pointer';
    const yes=document.createElement('button');yes.type='button';yes.textContent=leaveText;
    yes.style.cssText='min-height:44px;padding:10px 15px;border:1px solid #215f47;border-radius:9px;background:#215f47;color:#fff;font:inherit;font-weight:700;cursor:pointer';
    no.addEventListener('click',closeDialog);yes.addEventListener('click',()=>leave(url));
    d.addEventListener('cancel',e=>{e.preventDefault();closeDialog();});
    buttons.append(no,yes);d.append(h,p,buttons);document.body.append(d);dialog=d;
    try{d.showModal();no.focus();}catch(_){closeDialog();if(window.confirm(title+'\n\n'+explanation))leave(url);}
  }
  document.addEventListener('click',event=>{
    if(!active||leaving||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    const a=event.target.closest?.('a[href]');
    if(!a||a.hasAttribute('download')||(a.target&&a.target.toLowerCase()!=='_self'))return;
    const url=new URL(a.href,location.href);
    if(!['http:','https:'].includes(url.protocol))return;
    const here=new URL(location.href);
    if(url.origin===here.origin&&url.pathname===here.pathname&&url.search===here.search&&url.hash)return;
    event.preventDefault();event.stopImmediatePropagation();ask(url.href);
  },true);
  // An actual navigation abandons the attempt, not a cancelled confirmation.
  window.addEventListener('pagehide',()=>{if(active)abandoned=true;});
  // Back/forward cache may otherwise restore a stopped timer and old answers.
  window.addEventListener('pageshow',event=>{
    if(event.persisted&&abandoned){active=false;leaving=true;window.removeEventListener('beforeunload',beforeUnload);location.reload();}
  });
  window.HalloExamExit={start,finish,isActive:()=>active,wasAbandoned:()=>abandoned};
})();