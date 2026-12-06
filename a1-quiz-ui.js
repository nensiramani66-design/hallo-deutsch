/* Shared local interface localisation. Never sends learner text to a translation service. */
(() => {
  'use strict';
  const KEY='hallo-deutsch-language';
  const LANGS=['en','de','hi','gu'];
  const names={en:'English',de:'Deutsch',hi:'हिन्दी',gu:'ગુજરાતી'};
  const dictionary={"Back to A1":{"de":"Zurück zu A1","hi":"A1 पर वापस","gu":"A1 પર પાછા"},"Good":{"hi":"अच्छा","gu":"સારું"},"Back":{"de":"Zurück","hi":"वापस","gu":"પાછા"},"Back to chapters":{"de":"Zurück zu den Kapiteln","hi":"अध्यायों पर वापस","gu":"પ્રકરણો પર પાછા"},"Go home":{"de":"Zur Startseite","hi":"मुखपृष्ठ पर जाएँ","gu":"મુખ્ય પૃષ્ઠ પર જાઓ"},"Choose a chapter":{"de":"Kapitel auswählen","hi":"अध्याय चुनें","gu":"પ્રકરણ પસંદ કરો"},"Chapter":{"de":"Kapitel","hi":"अध्याय","gu":"પ્રકરણ"},"Quiz for A1 vocabularies":{"de":"A1-Wortschatzquiz","hi":"A1 शब्दावली प्रश्नोत्तरी","gu":"A1 શબ્દભંડોળ ક્વિઝ"},"Choose a chapter. Each question shows one English meaning and four German choices.":{"de":"Wähle ein Kapitel. Jede Frage zeigt eine englische Bedeutung und vier deutsche Optionen.","hi":"अध्याय चुनें। हर प्रश्न में एक अंग्रेज़ी अर्थ और चार जर्मन विकल्प हैं।","gu":"પ્રકરણ પસંદ કરો. દરેક પ્રશ્નમાં એક અંગ્રેજી અર્થ અને ચાર જર્મન વિકલ્પો છે."},"Choose the German word that matches the English meaning.":{"de":"Wähle das deutsche Wort zur englischen Bedeutung.","hi":"अंग्रेज़ी अर्थ से मेल खाने वाला जर्मन शब्द चुनें।","gu":"અંગ્રેજી અર્થ સાથે મેળ ખાતો જર્મન શબ્દ પસંદ કરો."},"What is the German word for:":{"de":"Wie lautet das deutsche Wort für:","hi":"इसके लिए जर्मन शब्द क्या है:","gu":"આના માટે જર્મન શબ્દ કયો છે:"},"One word at a time":{"de":"Ein Wort nach dem anderen","hi":"एक बार में एक शब्द","gu":"એક સમયે એક શબ્દ"},"One word at a time. Revisit any question before you submit your score.":{"de":"Ein Wort nach dem anderen. Prüfe Fragen vor dem Absenden erneut.","hi":"एक-एक शब्द का अभ्यास करें। परिणाम जमा करने से पहले किसी भी प्रश्न पर लौट सकते हैं।","gu":"એક-એક શબ્દનો અભ્યાસ કરો. પરિણામ સબમિટ કરતાં પહેલાં કોઈ પણ પ્રશ્ન ફરી જોઈ શકો છો."},"Previous":{"de":"Zurück","hi":"पिछला","gu":"પાછલું"},"Next":{"de":"Weiter","hi":"अगला","gu":"આગળ"},"Previous word":{"de":"Vorheriges Wort","hi":"पिछला शब्द","gu":"પાછલો શબ્દ"},"Next word":{"de":"Nächstes Wort","hi":"अगला शब्द","gu":"આગળનો શબ્દ"},"Read all vocabulary for this chapter →":{"de":"Alle Wörter dieses Kapitels lesen →","hi":"इस अध्याय की पूरी शब्दावली पढ़ें →","gu":"આ પ્રકરણનું આખું શબ્દભંડોળ વાંચો →"},"Quiz complete":{"de":"Quiz abgeschlossen","hi":"प्रश्नोत्तरी पूरी हुई","gu":"ક્વિઝ પૂર્ણ થઈ"},"Quiz submitted":{"de":"Quiz abgegeben","hi":"प्रश्नोत्तरी जमा हुई","gu":"ક્વિઝ સબમિટ થઈ"},"Quiz number":{"de":"Quiznummer","hi":"प्रश्नोत्तरी क्रमांक","gu":"ક્વિઝ નંબર"},"Open quiz number":{"de":"Quiznummer öffnen","hi":"प्रश्नोत्तरी क्रमांक खोलें","gu":"ક્વિઝ નંબર ખોલો"},"Question ranges":{"de":"Fragebereiche","hi":"प्रश्नों के समूह","gu":"પ્રશ્નોના જૂથો"},"Choose a question range to review its questions.":{"de":"Wähle einen Fragebereich zum Wiederholen.","hi":"प्रश्नों की समीक्षा के लिए समूह चुनें।","gu":"પ્રશ્નોની સમીક્ષા માટે જૂથ પસંદ કરો."},"Are you sure you want to submit now?":{"de":"Möchtest du wirklich jetzt abgeben?","hi":"क्या आप अभी जमा करना चाहते हैं?","gu":"શું તમે હમણાં સબમિટ કરવા માંગો છો?"},"Some questions are unanswered. Your result will show your current score.":{"de":"Einige Fragen sind unbeantwortet. Das Ergebnis zeigt deinen aktuellen Punktestand.","hi":"कुछ प्रश्न अनुत्तरित हैं। परिणाम में आपके वर्तमान अंक दिखेंगे।","gu":"કેટલાક પ્રશ્નોના જવાબ બાકી છે. પરિણામમાં તમારા વર્તમાન ગુણ દેખાશે."},"Yes, submit":{"de":"Ja, abgeben","hi":"हाँ, जमा करें","gu":"હા, સબમિટ કરો"},"Keep practising":{"de":"Weiter üben","hi":"अभ्यास जारी रखें","gu":"અભ્યાસ ચાલુ રાખો"},"Read this chapter":{"de":"Dieses Kapitel lesen","hi":"यह अध्याय पढ़ें","gu":"આ પ્રકરણ વાંચો"},"Review quiz":{"de":"Quiz überprüfen","hi":"प्रश्नोत्तरी की समीक्षा","gu":"ક્વિઝની સમીક્ષા"},"Restart quiz":{"de":"Quiz neu starten","hi":"प्रश्नोत्तरी फिर शुरू करें","gu":"ક્વિઝ ફરી શરૂ કરો"},"Name":{"de":"Name","hi":"नाम","gu":"નામ"},"questions":{"de":"Fragen","hi":"प्रश्न","gu":"પ્રશ્નો"},"Friends":{"de":"Freunde","hi":"मित्र","gu":"મિત્રો"},"or":{"de":"oder","hi":"या","gu":"અથવા"},"Finish & Submit":{"de":"Beenden & abgeben","hi":"समाप्त करें और जमा करें","gu":"પૂર્ણ કરો અને સબમિટ કરો"},"← Back to all 12 chapters":{"de":"← Zurück zu allen 12 Kapiteln","hi":"← सभी 12 अध्यायों पर वापस","gu":"← બધા 12 પ્રકરણો પર પાછા"},"← Back to question ranges":{"de":"← Zurück zu den Fragebereichen","hi":"← प्रश्न समूहों पर वापस","gu":"← પ્રશ્નોના જૂથો પર પાછા"},"Review & submit":{"de":"Überprüfen & abgeben","hi":"समीक्षा करें और जमा करें","gu":"સમીક્ષા કરો અને સબમિટ કરો"},"Loading question…":{"de":"Frage wird geladen…","hi":"प्रश्न लोड हो रहा है…","gu":"પ્રશ્ન લોડ થઈ રહ્યો છે…"},"Current score includes unanswered questions.":{"de":"Unbeantwortete Fragen zählen zur Gesamtpunktzahl.","hi":"वर्तमान अंक में अनुत्तरित प्रश्न भी शामिल हैं।","gu":"વર્તમાન ગુણમાં બાકી પ્રશ્નો પણ ગણાય છે."},"Progress cannot be saved in this browser.":{"de":"Der Fortschritt kann in diesem Browser nicht gespeichert werden.","hi":"इस ब्राउज़र में प्रगति सहेजी नहीं जा सकती।","gu":"આ બ્રાઉઝરમાં પ્રગતિ સાચવી શકાતી નથી."},"Quiz could not load. Reopen the chapter or refresh the page.":{"de":"Das Quiz konnte nicht geladen werden. Öffne das Kapitel erneut oder lade die Seite neu.","hi":"प्रश्नोत्तरी लोड नहीं हुई। अध्याय फिर खोलें या पृष्ठ रीफ़्रेश करें।","gu":"ક્વિઝ લોડ થઈ નથી. પ્રકરણ ફરી ખોલો અથવા પૃષ્ઠ રિફ્રેશ કરો."}};
  const page=location.pathname.split('/').pop()||'index.html';
  const root=document.documentElement;
  const legacy=document.getElementById('exam-language');
  const home=document.getElementById('language');
  let chosen='en';
  try{chosen=localStorage.getItem(KEY)||localStorage.getItem('hallo-deutsch-home-language')||localStorage.getItem('hallo-deutsch-exam-language')||'en';}catch(_){}
  if(!LANGS.includes(chosen))chosen='en';
  const normalize=s=>String(s||'').replace(/&amp;/g,'&').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim();
  const common={
    en:{main:'Main menu',back:'Back',language:'Language',exam:'Exam Preparation',guide:'Read the MODULE guide →',choose:'Choose your MODULE exam preparation',prep:'Preparation',minutes:'minutes',questions:'questions',tasks:'tasks',parts:'parts',time:'Time left',practice:'Original A1 practice'},
    de:{main:'Hauptmenü',back:'Zurück',language:'Sprache',exam:'Prüfungsvorbereitung',guide:'MODULE-Leitfaden lesen →',choose:'Wähle deine MODULE-Prüfungsvorbereitung',prep:'Vorbereitung',minutes:'Minuten',questions:'Fragen',tasks:'Aufgaben',parts:'Teile',time:'Restzeit',practice:'Eigene A1-Übung'},
    hi:{main:'मुख्य मेनू',back:'वापस',language:'भाषा',exam:'परीक्षा अभ्यास',guide:'MODULE मार्गदर्शिका पढ़ें →',choose:'अपना MODULE परीक्षा अभ्यास चुनें',prep:'अभ्यास',minutes:'मिनट',questions:'प्रश्न',tasks:'कार्य',parts:'भाग',time:'शेष समय',practice:'मौलिक A1 अभ्यास'},
    gu:{main:'મુખ્ય મેનુ',back:'પાછા',language:'ભાષા',exam:'પરીક્ષા અભ્યાસ',guide:'MODULE માર્ગદર્શિકા વાંચો →',choose:'તમારો MODULE પરીક્ષા અભ્યાસ પસંદ કરો',prep:'અભ્યાસ',minutes:'મિનિટ',questions:'પ્રશ્નો',tasks:'કાર્યો',parts:'ભાગો',time:'બાકી સમય',practice:'મૂળ A1 અભ્યાસ'}
  };
  const synopsis={
    Lesen:{en:'Read short messages, find information online and understand everyday signs.',de:'Lies kurze Nachrichten, finde Informationen online und verstehe Alltagsschilder.',hi:'छोटे संदेश पढ़ें, ऑनलाइन जानकारी खोजें और रोज़मर्रा के संकेत समझें।',gu:'ટૂંકા સંદેશા વાંચો, ઑનલાઇન માહિતી શોધો અને રોજિંદા સંકેતો સમજો.'},
    Schreiben:{en:'Complete a form and write a short German message of about 30 words.',de:'Fülle ein Formular aus und schreibe eine kurze deutsche Nachricht mit etwa 30 Wörtern.',hi:'फ़ॉर्म भरें और लगभग 30 शब्दों का छोटा जर्मन संदेश लिखें।',gu:'ફોર્મ ભરો અને આશરે 30 શબ્દોનો ટૂંકો જર્મન સંદેશ લખો.'},
    Sprechen:{en:'Introduce yourself, ask for information and make polite requests.',de:'Stelle dich vor, frage nach Informationen und formuliere höfliche Bitten.',hi:'अपना परिचय दें, जानकारी पूछें और विनम्र अनुरोध करें।',gu:'તમારો પરિચય આપો, માહિતી પૂછો અને નમ્ર વિનંતી કરો.'}
  };
  function patterned(s,l){
    const t=common[l];let m;
    if((m=s.match(/^Exam Preparation (\d+)$/i)))return t.exam+' '+m[1];
    if((m=s.match(/^Preparation (\d+)$/)))return t.prep+' '+m[1];
    if((m=s.match(/^Read the (Lesen|Schreiben|Sprechen|Hören) guide →$/)))return t.guide.replace('MODULE',m[1]);
    if((m=s.match(/^Choose your (Lesen|Schreiben|Sprechen|Hören) exam preparation$/)))return t.choose.replace('MODULE',m[1]);
    if((m=s.match(/^(Lesen|Schreiben|Sprechen|Hören) · Original A1 practice · (\d+) min$/)))return m[1]+' · '+t.practice+' · '+m[2]+' '+t.minutes;
    if((m=s.match(/^(\d+) minutes · (\d+) (questions|tasks|parts)$/)))return m[1]+' '+t.minutes+' · '+m[2]+' '+t[m[3]];
    if((m=s.match(/^(\d+) (minutes|questions|tasks|parts)$/)))return m[1]+' '+t[m[2]];
    if((m=s.match(/^Time left (\d+:\d+)$/)))return t.time+' '+m[1];
    if((m=s.match(/^Ten different original A1 (reading|writing|speaking) practice exams\. Each exam follows the Goethe-Zertifikat A1: Start Deutsch 1 task types\. /))){
      const mod={reading:'Lesen',writing:'Schreiben',speaking:'Sprechen'}[m[1]];
      const intro={en:'Ten different original A1 '+m[1]+' practice exams. Each exam follows the Goethe-Zertifikat A1: Start Deutsch 1 task types.',de:'Zehn unterschiedliche eigene A1-Übungsprüfungen. Jede folgt den Aufgabenformaten des Goethe-Zertifikats A1: Start Deutsch 1.',hi:'दस अलग-अलग मौलिक A1 अभ्यास परीक्षाएँ। हर परीक्षा Goethe-Zertifikat A1: Start Deutsch 1 के कार्य प्रारूप का पालन करती है।',gu:'દસ અલગ મૂળ A1 અભ્યાસ પરીક્ષાઓ. દરેક પરીક્ષા Goethe-Zertifikat A1: Start Deutsch 1ના કાર્ય સ્વરૂપને અનુસરે છે.'};
      return intro[l]+' '+synopsis[mod][l];
    }
    for(const entry of Object.values(synopsis)){if(s.endsWith(entry.en))return s.slice(0,-entry.en.length)+entry[l];}
    if((m=s.match(/^(Question|Quiz|Sentence) (\d+) of (\d+)$/i))){
      const labels={en:{question:'Question',quiz:'Quiz',sentence:'Sentence',of:'of'},de:{question:'Frage',quiz:'Quiz',sentence:'Satz',of:'von'},hi:{question:'प्रश्न',quiz:'प्रश्नोत्तरी',sentence:'वाक्य',of:'में से'},gu:{question:'પ્રશ્ન',quiz:'ક્વિઝ',sentence:'વાક્ય',of:'માંથી'}}[l];
      return labels[m[1].toLowerCase()]+' '+m[2]+' '+labels.of+' '+m[3];
    }
    if((m=s.match(/^(\d+) correct$/)))return m[1]+' '+({en:'correct',de:'richtig',hi:'सही',gu:'સાચા'}[l]);
    if((m=s.match(/^(\d+) chapters$/)))return m[1]+' '+({en:'chapters',de:'Kapitel',hi:'अध्याय',gu:'પ્રકરણો'}[l]);
    if((m=s.match(/^(\d+) of (\d+) (answered|answers selected)$/)))return ({en:m[1]+' of '+m[2]+' '+m[3],de:m[1]+' von '+m[2]+' beantwortet',hi:m[2]+' में से '+m[1]+' उत्तर दिए',gu:m[2]+' માંથી '+m[1]+' જવાબ આપ્યા'})[l];
    if((m=s.match(/^(\d+) \/ (\d+) answers saved$/)))return m[1]+' / '+m[2]+' '+({en:'answers saved',de:'Antworten gespeichert',hi:'उत्तर सहेजे गए',gu:'જવાબો સાચવ્યા'}[l]);
    if((m=s.match(/^Your (Lesen|Schreiben|Sprechen|Hören) result$/)))return ({en:'Your '+m[1]+' result',de:'Dein '+m[1]+'-Ergebnis',hi:'आपका '+m[1]+' परिणाम',gu:'તમારું '+m[1]+' પરિણામ'})[l];
    if((m=s.match(/^(Lesen|Schreiben|Sprechen|Hören) exams$/)))return m[1]+' '+({en:'exams',de:'Prüfungen',hi:'परीक्षाएँ',gu:'પરીક્ષાઓ'}[l]);
    if((m=s.match(/^(A1|A2|B1) · (CHAPTER (\d+)|READ AND LISTEN|QUIZ REVIEW|QUIZ)$/))){
      const tail=m[2],labels={en:['CHAPTER','READ AND LISTEN','QUIZ REVIEW','QUIZ'],de:['KAPITEL','LESEN UND HÖREN','QUIZ-RÜCKBLICK','QUIZ'],hi:['अध्याय','पढ़ें और सुनें','प्रश्नोत्तरी समीक्षा','प्रश्नोत्तरी'],gu:['પ્રકરણ','વાંચો અને સાંભળો','ક્વિઝ સમીક્ષા','ક્વિઝ']}[l];
      return m[1]+' · '+(m[3]?labels[0]+' '+m[3]:labels[['READ AND LISTEN','QUIZ REVIEW','QUIZ'].indexOf(tail)+1]);
    }
    if((m=s.match(/^(A1|A2|B1) VOCABULARY$/)))return m[1]+' '+({en:'VOCABULARY',de:'WORTSCHATZ',hi:'शब्दावली',gu:'શબ્દભંડોળ'}[l]);
    if((m=s.match(/^(.+) · Hallo Deutsch$/))&&dictionary[m[1]])return (l==='en'?m[1]:dictionary[m[1]][l]||m[1])+' · Hallo Deutsch';
    return null;
  }
  function translate(s,l=chosen,explicitDe){
    const key=normalize(s);
    if(l==='en')return key;
    if(l==='de'&&explicitDe!==undefined)return normalize(explicitDe);
    return dictionary[key]?.[l]??patterned(key,l)??key;
  }
  window.HalloI18n={t:translate,getLanguage:()=>chosen,refresh:()=>walk(document.body)};
  // Keep the existing homepage's curated translation system and menu.
  if(home&&page==='index.html'){return;}
  const nav=document.createElement('nav');nav.className='hallo-global-nav';nav.setAttribute('aria-label','Site navigation');
  const links=document.createElement('div');links.className='hallo-global-links';
  const menu=document.createElement('a');menu.className='hallo-global-menu';
  const back=document.createElement('a');back.className='hallo-global-back';
  const prefix=page.startsWith('a2-')?'a2':page.startsWith('b1-')?'b1':page==='login.html'?'top':'a1';
  menu.href='index.html#'+prefix;
  const fallback=document.querySelector('#back-link,.header-back,.back-link,.back-button,.back-btn,.back-home');
  let backHref=fallback?.getAttribute('href')||menu.href;
  if(!backHref||backHref==='#'||backHref.startsWith('javascript:'))backHref=menu.href;
  try {
    const prev=new URL(document.referrer);
    const base=new URL('./',location.href);
    if(prev.origin===location.origin&&prev.pathname.startsWith(base.pathname)&&prev.href!==location.href)backHref=prev.href;
  }catch(_){}
  back.href=backHref;
  links.append(menu,back);
  const label=document.createElement('label');label.className='hallo-global-language';
  const labelText=document.createElement('span');
  const select=document.createElement('select');select.id='hallo-global-language';
  for(const l of LANGS){const option=document.createElement('option');option.value=l;option.lang=l;option.textContent=names[l];select.append(option);}
  label.append(labelText,select);nav.append(links,label);
  // Place directly in normal document flow, not over exam headers or timers.
  document.body.prepend(nav);
  if(legacy){
    for(const l of LANGS)if(![...legacy.options].some(o=>o.value===l)){const o=document.createElement('option');o.value=l;o.textContent=names[l];legacy.append(o);}
    (legacy.closest('label')||legacy).classList.add('hallo-legacy-language');
  }
  const memory=new WeakMap();
  const protectedSelectors='[translate="no"],[data-no-translate],#english-word,#answer-options,#answer-feedback,#quiz-chapter-title,.chapter-name strong,[lang="de"]:not(html):not(body),script,style,select,option,textarea,input,pre,code,svg,.source-copy,.source-heading,.website-title,.website-copy,.question h3,.question .option,.hoeren-answer-options,.hoeren-question-title-row + h2,.hoeren-transcript,.hoeren-correct-line,.hoeren-answer-highlight,.oral-keyword,.oral-theme,.oral-correction-text,.oral-transcript-preview,.oral-model blockquote,.oral-example-text,.oral-german-example,.review-selection,.review-correct-answer,.answer-key,.example,.reader-row,.verb-table tbody,.speak-picture,.keyword,.word-tile,.sentence-tile,.speaking-prompt';
  function protectedNode(parent){return parent.closest(protectedSelectors)!==null;}
  function applyText(node){
    const parent=node.parentElement;if(!parent||parent.closest('.hallo-global-nav')||protectedNode(parent))return;
    const raw=node.nodeValue||'',current=normalize(raw);if(!current)return;
    const explicit=parent.hasAttribute('data-en')&&parent.hasAttribute('data-de')&&Array.from(parent.childNodes).filter(n=>n.nodeType===3&&normalize(n.nodeValue)).length===1;
    let entry=memory.get(node);
    if(explicit){
      // Data attributes may be updated by an existing exam controller.
      const en=parent.dataset.en,de=parent.dataset.de;
      if(!entry||entry.en!==en||entry.de!==de)entry={en,de,last:null};
    }else if(!entry||current!==entry.last){
      if(!dictionary[current]&&patterned(current,chosen)===null)return;
      entry={en:current,last:null};
    }
    memory.set(node,entry);
    const translated=translate(entry.en,chosen,entry.de);
    entry.last=normalize(translated);
    if(current!==entry.last)node.nodeValue=(raw.match(/^\s*/)||[''])[0]+translated+(raw.match(/\s*$/)||[''])[0];
  }
  function walk(scope){
    if(scope.nodeType===3){applyText(scope);return;}
    if(scope.nodeType!==1&&scope.nodeType!==9)return;
    const walker=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT);
    let n;while((n=walker.nextNode()))applyText(n);
  }
  const attributeMemory=new WeakMap();
  function localiseAttributes(){
    document.querySelectorAll('input[placeholder],textarea[placeholder],button[aria-label],a[aria-label]').forEach(element=>{
      if(element.closest('.hallo-global-nav,[translate="no"],[data-no-translate],[lang="de"]:not(html):not(body)'))return;
      let records=attributeMemory.get(element);if(!records){records={};attributeMemory.set(element,records);}
      for(const attr of ['placeholder','aria-label']){
        const current=element.getAttribute(attr);if(!current)continue;
        let record=records[attr];
        if(!record||record.last!==current){if(!dictionary[normalize(current)]&&patterned(normalize(current),chosen)===null)continue;record={original:current};records[attr]=record;}
        record.last=translate(record.original,chosen);element.setAttribute(attr,record.last);
      }
    });
  }
  function setLanguage(requested,notify=true){
    chosen=LANGS.includes(requested)?requested:'en';root.lang=chosen;select.value=chosen;
    menu.textContent='☰ '+common[chosen].main;back.textContent='← '+common[chosen].back;
    labelText.textContent=common[chosen].language;
    select.setAttribute('aria-label',common[chosen].language);
    try{localStorage.setItem(KEY,chosen);}catch(_){}
    if(legacy){legacy.value=chosen;if(notify)legacy.dispatchEvent(new Event('change'));}
    walk(document.body);localiseAttributes();
    // Keep original German title on pages lacking a curated translation.
    if(document.body.dataset.titleEn){document.title=translate(document.body.dataset.titleEn,chosen,document.body.dataset.titleDe);}
  }
  setLanguage(chosen,true);
  select.addEventListener('change',()=>{setLanguage(select.value);window.dispatchEvent(new Event('a1-quiz-language'))});
  // Quiz engines explicitly refresh translated controls after rendering; no observer.
})();
(function storageHelper(){
let storage=null;for(const name of ["localStorage","sessionStorage"]){try{const s=window[name],k="hallo-a1-quiz-probe";s.setItem(k,"1");s.removeItem(k);storage=s;break}catch(_){}}
const integer=(v,f,min,max)=>Math.min(max,Math.max(min,v===null||v===""||!Number.isFinite(Number(v))?f:Math.trunc(Number(v))));
function chapter(params){const n=integer(params.get("chapter"),1,1,12),data=window.a1Chapters?.[n];if(!data||!Array.isArray(data.words)||!data.words.length)throw Error("Missing chapter "+n);return {number:n,data,words:data.words,key:"hallo-deutsch-a1-chapter-"+n}}
function load(k,words){const state={answers:{},options:{},finishAttempted:false};let saved;try{saved=JSON.parse(storage?.getItem(k)||"null")}catch(_){}if(!saved||typeof saved!=="object")return state;const valid=i=>Number.isInteger(i)&&i>=0&&i<words.length;
for(const [k,v] of Object.entries(saved.options||{})){const i=Number(k);if(valid(i)&&Array.isArray(v)&&v.length===4&&v.every(valid)&&new Set(v).size===4&&v.includes(i)&&new Set(v.map(j=>words[j].german)).size===4&&!v.some(j=>j!==i&&words[j].english===words[i].english))state.options[i]=v}
const german=new Set(words.map(w=>w.german));for(const [k,a] of Object.entries(saved.answers||{})){const i=Number(k);if(valid(i)&&a&&typeof a.selected==="string"&&german.has(a.selected))state.answers[i]={selected:a.selected,correct:a.selected===words[i].german}}
state.finishAttempted=saved.finishAttempted===true;return state}
function warn(){const n=document.getElementById("quiz-storage-warning");if(n){n.hidden=false;n.textContent="Progress cannot be saved in this browser.";refresh()}}
function save(k,s){try{if(!storage)throw Error("Storage unavailable");storage.setItem(k,JSON.stringify(s));return true}catch(_){warn();return false}}
function clear(k){try{storage?.removeItem(k)}catch(_){}}
function refresh(){window.HalloI18n?.refresh()}
function error(){const panel=document.getElementById("quiz-load-error");if(panel){panel.hidden=false}const content=document.querySelector(".single-word-quiz,.number-card,.results-card");if(content)content.hidden=true;refresh()}
function feedback(q,correct){const lang=window.HalloI18n?.getLanguage()||"en";const labels={en:["Correct!","The correct answer is"],de:["Richtig!","Die richtige Antwort ist"],hi:["सही!","सही उत्तर है"],gu:["સાચું!","સાચો જવાબ છે"]};return labels[lang][correct?0:1]+" "+q.german+" — “"+q.english+"”."}
window.A1QuizUI={integer,chapter,load,save,clear,refresh,error,feedback};if(!storage)warn();
})();
