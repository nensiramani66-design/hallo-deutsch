(()=>{'use strict';const data=window.A2_VERBS,$=id=>document.getElementById(id);const langs=['en','de','hi','gu'];const t={en:['Back to A2','Language','YOUR GERMAN LEARNING PATH','German Verbs for A2','Choose a group, search its verbs and expand each entry to study the forms. This collection contains 161 verbs.','All verbs','Regular verbs','Strong verbs','Separable verbs','Reflexive verbs','Verbs with prepositions','Categories','Search verbs or meanings','verbs','Present tense','Past tense (er/sie/es)','Perfect (er/sie/es)','Construction','Example','Verb practice','Choose the correct standalone perfect form (er/sie/es)','Correct!','Try again.','Next','Restart','No matching verbs','Read aloud','Browser pronunciation unavailable','Review forms and examples'],de:['Zurück zu A2','Sprache','DEIN DEUTSCH-LERNWEG','Deutsche Verben für A2','Wähle eine Gruppe, suche Verben und öffne die Einträge. Diese Sammlung enthält 161 Verben.','Alle Verben','Regelmäßige Verben','Starke Verben','Trennbare Verben','Reflexive Verben','Verben mit Präpositionen','Kategorien','Verben suchen','Verben','Präsens','Präteritum (er/sie/es)','Perfekt (er/sie/es)','Konstruktion','Beispiel','Verben üben','Wähle die richtige Perfektform ohne weiteren Infinitiv (er/sie/es)','Richtig!','Versuche es noch einmal.','Weiter','Neu starten','Keine passenden Verben','Vorlesen','Sprachausgabe nicht verfügbar','Formen und Beispiele lernen'],hi:['A2 पर वापस','भाषा','आपका जर्मन सीखने का मार्ग','A2 के लिए जर्मन क्रियाएँ','समूह चुनें, क्रियाएँ खोजें और उनके रूप देखें। इस संग्रह में 161 क्रियाएँ हैं।','सभी क्रियाएँ','नियमित क्रियाएँ','प्रबल क्रियाएँ','वियोज्य क्रियाएँ','निजवाचक क्रियाएँ','पूर्वसर्ग वाली क्रियाएँ','श्रेणियाँ','क्रियाएँ या अर्थ खोजें','क्रियाएँ','वर्तमान काल','भूतकाल (er/sie/es)','पूर्ण भूतकाल (er/sie/es)','प्रयोग','उदाहरण','क्रियाओं का अभ्यास','सही Perfekt रूप चुनें (er/sie/es, बिना दूसरे Infinitiv के)','सही!','फिर कोशिश करें।','आगे','फिर शुरू करें','कोई क्रिया नहीं मिली','सुनें','उच्चारण उपलब्ध नहीं है','रूप और उदाहरण सीखें'],gu:['A2 પર પાછા','ભાષા','તમારો જર્મન શીખવાનો માર્ગ','A2 માટે જર્મન ક્રિયાપદો','જૂથ પસંદ કરો, ક્રિયાપદ શોધો અને તેના રૂપ જુઓ. આ સંગ્રહમાં 161 ક્રિયાપદો છે.','બધાં ક્રિયાપદો','નિયમિત ક્રિયાપદો','પ્રબળ ક્રિયાપદો','વિભાજ્ય ક્રિયાપદો','આત્મવાચક ક્રિયાપદો','પૂર્વસર્ગ સાથેનાં ક્રિયાપદો','શ્રેણીઓ','ક્રિયાપદ અથવા અર્થ શોધો','ક્રિયાપદો','વર્તમાન કાળ','ભૂતકાળ (er/sie/es)','પૂર્ણ ભૂતકાળ (er/sie/es)','પ્રયોગ','ઉદાહરણ','ક્રિયાપદોનો અભ્યાસ','સાચું Perfekt રૂપ પસંદ કરો (er/sie/es, બીજા Infinitiv વિના)','સાચું!','ફરી પ્રયાસ કરો.','આગળ','ફરી શરૂ કરો','કોઈ ક્રિયાપદ મળ્યું નથી','સાંભળો','ઉચ્ચાર ઉપલબ્ધ નથી','રૂપ અને ઉદાહરણ શીખો']};let lang='en';try{lang=localStorage.getItem('hallo-deutsch-language')||'en'}catch(e){}if(!langs.includes(lang))lang='en';let practiceOpen=false,group=null,n=0,answered=false,score=0,finished=false,firstTry=true;const keys=['all','regular','strong','separable','reflexive','preposition','modal','auxiliary','irregular'];const more={en:['Modal verbs','Auxiliary verbs','Other irregular verbs','Conjugation table','Review individual examples','Practise this group','Revise mistakes','Your incorrect choices','Correct form','No mistakes in this session'],de:['Modalverben','Hilfsverben','Weitere unregelmäßige Verben','Konjugationstabelle','Einzelne Beispiele ansehen','Diese Gruppe üben','Fehler wiederholen','Deine falschen Antworten','Richtige Form','Keine Fehler in dieser Übung'],hi:['मोडल क्रियाएँ','सहायक क्रियाएँ','अन्य अनियमित क्रियाएँ','क्रिया रूप तालिका','उदाहरण देखें','इस समूह का अभ्यास','गलतियाँ दोहराएँ','गलत उत्तर','सही रूप','कोई गलती नहीं'],gu:['મોડલ ક્રિયાપદો','સહાયક ક્રિયાપદો','અન્ય અનિયમિત ક્રિયાપદો','રૂપ કોષ્ટક','ઉદાહરણો જુઓ','આ જૂથનો અભ્યાસ','ભૂલો ફરી કરો','ખોટા જવાબો','સાચું રૂપ','કોઈ ભૂલ નથી']};const m=i=>more[lang][i],groupLabel=k=>keys.indexOf(k)<6?tr(keys.indexOf(k)+5):m(keys.indexOf(k)-6);const requestedGroup=new URLSearchParams(location.search).get('category');const practiceGroup=keys.includes(requestedGroup)?requestedGroup:'all';const tr=i=>t[lang][i];const subset=k=>data.filter(r=>k==='all'||r.tags.includes(k));function el(tag,txt,p,cls){const e=document.createElement(tag);e.textContent=txt;if(cls)e.className=cls;p.append(e);return e}
const ui = {
  en: { search:'Search verbs or meanings', category:'Verb category', table:'Conjugation table', cards:'Verb cards & examples', views:'Verb study view', hint:'Select a verb to see its full forms and example. Scroll inside the table if needed.', prev:'Previous', next:'Next', page:'Page', showing:'Showing', study:'Study this group', progress:'Practice progress', wrong:'Incorrect choice', correct:'Correct choice' },
  de: { search:'Verben oder Bedeutungen suchen', category:'Verbgruppe', table:'Konjugationstabelle', cards:'Verbkarten & Beispiele', views:'Lernansicht', hint:'Wähle ein Verb für alle Formen und ein Beispiel. Scrolle bei Bedarf innerhalb der Tabelle.', prev:'Zurück', next:'Weiter', page:'Seite', showing:'Anzeige', study:'Diese Gruppe lernen', progress:'Übungsfortschritt', wrong:'Falsche Antwort', correct:'Richtige Antwort' },
  hi: { search:'क्रियाएँ या अर्थ खोजें', category:'क्रिया समूह', table:'क्रिया रूप तालिका', cards:'क्रिया कार्ड और उदाहरण', views:'अध्ययन का तरीका', hint:'सभी रूप और उदाहरण देखने के लिए क्रिया चुनें। ज़रूरत होने पर तालिका के अंदर स्क्रॉल करें।', prev:'पिछला', next:'आगे', page:'पृष्ठ', showing:'दिखा रहे हैं', study:'इस समूह को सीखें', progress:'अभ्यास प्रगति', wrong:'गलत उत्तर', correct:'सही उत्तर' },
  gu: { search:'ક્રિયાપદ અથવા અર્થ શોધો', category:'ક્રિયાપદ જૂથ', table:'રૂપ કોષ્ટક', cards:'ક્રિયાપદ કાર્ડ અને ઉદાહરણો', views:'અભ્યાસ દૃશ્ય', hint:'બધા રૂપ અને ઉદાહરણ જોવા ક્રિયાપદ પસંદ કરો. જરૂર હોય તો કોષ્ટકની અંદર સ્ક્રોલ કરો.', prev:'પાછળ', next:'આગળ', page:'પાનું', showing:'બતાવી રહ્યા છીએ', study:'આ જૂથનો અભ્યાસ કરો', progress:'અભ્યાસ પ્રગતિ', wrong:'ખોટો જવાબ', correct:'સાચો જવાબ' }
};
const groupUrl = k => keys.indexOf(k)<6 ? 'a2-verbs-'+k+'.html' : 'a2-verbs.html?group='+k;
const groupHome = 'a2-verbs.html';
const pageSize = 20;
const narrow = matchMedia('(max-width: 1050px)');
let currentPage = 0, chosenView = null;
const openIds = new Set();
const view = () => chosenView || (narrow.matches ? 'cards' : 'table');
function renderGroups() {
  const route = document.body.dataset.group || new URLSearchParams(location.search).get('group');
  group = keys.includes(route) ? route : null;
  practiceOpen = route === 'practice';
  const detail = group !== null || practiceOpen;
  $('categories').hidden = detail;
  $('introHeader').hidden = detail;
  $('browse').hidden = group === null;
  $('practice').hidden = !practiceOpen;
  $('back').href = detail ? groupHome : 'index.html#a2';
  $('back').textContent = '← ' + tr(detail ? 11 : 0);
  document.title = (group !== null ? groupLabel(group) : practiceOpen ? tr(19) : tr(3))+' · Hallo Deutsch';
  if (!detail) {
    const cats = $('categories');
    cats.setAttribute('aria-label', tr(11));
    cats.replaceChildren();
    const a=el('a','',cats,'category practice-card');
    a.href='a2-verbs-practice.html';
    el('strong',tr(19)+' →',a);
    el('span',({en:'Practise with examples and feedback',de:'Mit Beispielen und Feedback üben',hi:'उदाहरणों और प्रतिक्रिया के साथ अभ्यास करें',gu:'ઉદાહરણો અને પ્રતિસાદ સાથે અભ્યાસ કરો'}[lang]),a);
    keys.forEach(k => {
      const link=el('a','',cats,'category');
      link.href=groupUrl(k);
      el('small',subset(k).length+' '+tr(13),link);
      el('strong',groupLabel(k)+' →',link);
    });
    const banner=el('a','',cats,'category a2-essential-banner');
    banner.href='a2-grammar.html';
    el('strong',({en:'Essential A2 grammar',de:'Wichtige A2-Grammatik',hi:'ज़रूरी A2 व्याकरण',gu:'જરૂરી A2 વ્યાકરણ'})[lang],banner);
    el('span',({en:'Perfekt, reflexive verbs and prepositions →',de:'Perfekt, reflexive Verben und Präpositionen →',hi:'Perfekt, reflexive Verben और Präpositionen →',gu:'Perfekt, reflexive Verben અને Präpositionen →'})[lang],banner);
  }
  if (group !== null) {
    const u=ui[lang];
    $('groupTitle').textContent=groupLabel(group);
    $('group-practice').textContent=m(5)+' →';
    $('group-practice').href='a2-verbs-practice.html?category='+group;
    $('searchLabel').textContent=u.search;
    $('search').placeholder=u.search;
    $('groupLabel').textContent=u.category;
    $('groupSelect').replaceChildren();
    for (const k of keys) {
      const opt=el('option',groupLabel(k)+' ('+subset(k).length+')',$('groupSelect'));
      opt.value=k;
    }
    $('groupSelect').value=group;
    $('viewSwitch').setAttribute('aria-label',u.views);
    $('tableView').textContent=u.table;
    $('cardView').textContent=u.cards;
  }
}
function rememberOpen() {
  for (const detail of $('records').querySelectorAll('details.record')) {
    if (detail.open) openIds.add(detail.dataset.id);
    else openIds.delete(detail.dataset.id);
  }
}
function renderPager(id, count) {
  const nav=$(id), pages=Math.ceil(count/pageSize), u=ui[lang];
  nav.replaceChildren();
  nav.hidden=pages<=1;
  if (nav.hidden) return;
  nav.setAttribute('aria-label',u.page+' · '+(id==='pagerTop'?1:2));
  const move=(delta)=>{
    currentPage+=delta;
    renderRecords();
    // Keep keyboard focus predictable after rebuilding the pagination.
    const target=$(id).querySelector(delta>0?'button:last-child':'button:first-child');
    if (!target || target.disabled || id==='pagerBottom') {
      $('records').focus({preventScroll:true});
      $('records').scrollIntoView({block:'start'});
    } else target.focus({preventScroll:true});
  };
  const prev=el('button','← '+u.prev,nav);
  prev.type='button'; prev.disabled=currentPage===0; prev.onclick=()=>move(-1);
  el('span',u.page+' '+(currentPage+1)+' / '+pages,nav);
  const next=el('button',u.next+' →',nav);
  next.type='button'; next.disabled=currentPage>=pages-1; next.onclick=()=>move(1);
}
function langDe(node) { node.lang='de'; node.translate=false; return node; }
const tenseExamples={"sein":["Ich bin heute zu Hause.","Ich war gestern krank.","Ich bin schon dort gewesen."],"haben":["Ich habe heute Zeit.","Ich hatte gestern einen Termin.","Ich habe viel Glück gehabt."],"werden":["Es wird kalt.","Es wurde schnell dunkel.","Es ist kalt geworden."],"können":["Ich kann heute kommen.","Ich konnte gestern nicht kommen.","Ich habe gestern nicht kommen können."],"müssen":["Ich muss arbeiten.","Ich musste gestern arbeiten.","Ich habe gestern arbeiten müssen."],"dürfen":["Wir dürfen hier parken.","Wir durften dort parken.","Wir haben dort parken dürfen."],"sollen":["Ich soll den Arzt anrufen.","Ich sollte den Arzt anrufen.","Ich habe den Arzt anrufen sollen."],"wollen":["Ich will Deutsch lernen.","Ich wollte Deutsch lernen.","Ich habe Deutsch lernen wollen."],"mögen":["Ich mag diesen Tee.","Ich mochte diesen Tee schon als Kind.","Ich habe diesen Tee immer gemocht."],"bringen":["Ich bringe dir das Buch.","Ich brachte dir das Buch.","Ich habe dir das Buch gebracht."],"denken":["Ich denke an meine Familie.","Ich dachte an meine Familie.","Ich habe an meine Familie gedacht."],"kennen":["Ich kenne die Stadt.","Ich kannte die Stadt schon.","Ich habe die Stadt schon gekannt."],"wissen":["Ich weiß die Antwort.","Ich wusste die Antwort.","Ich habe die Antwort gewusst."]};
function renderCard(r,parent) {
  const d=el('details','',parent,'record');
  d.dataset.id=r.id;
  d.open=openIds.has(String(r.id));
  const s=el('summary','',d);
  langDe(el('span',r.verb,s));
  el('span',r.meaning[langs.indexOf(lang)],s,'muted');
  const content=el('div','',d,'record-body');
  el('h3',tr(14),content);
  const grid=el('div','',content,'forms');
  function chip(label,value,p,cls='') {
    const c=el('div','',p,'chip'+(cls?' '+cls:''));
    el('small',label,c); return el('strong',value,c);
  }
  r.forms.forEach((v,i)=>langDe(chip(['ich','du','er / sie / es','wir','ihr','sie / Sie'][i],v,grid)));
  const pastGrid=el('div','',content,'forms past-forms');
  langDe(chip(tr(15),r.past,pastGrid));
  langDe(chip(tr(16),r.perfect,pastGrid));
  if(r.usage)chip(tr(17),r.usageI18n?.[langs.indexOf(lang)]||r.usage,pastGrid,'usage');
  el('h3',tr(18),content);
  langDe(el('p',r.example,content,'example'));
  if(tenseExamples[r.verb]) {
    const eg=el('div','',content,'example');
    tenseExamples[r.verb].forEach((sentence,i)=>{
      const line=el('p','',eg);
      el('strong',[tr(14),tr(15),tr(16)][i]+': ',line);
      langDe(el('span',sentence,line));
    });
    if(r.tags.includes('modal'))el('p',({en:'With a second infinitive, modal verbs normally use the substitute infinitive in Perfekt.',de:'Mit einem weiteren Infinitiv steht bei Modalverben im Perfekt meist der Ersatzinfinitiv.',hi:'दूसरे infinitive के साथ Perfekt में सामान्यतः Ersatzinfinitiv आता है।',gu:'બીજા infinitive સાથે Perfekt માં સામાન્ય રીતે Ersatzinfinitiv આવે છે.'}[lang]),eg);
  }
  const b=el('button',tr(26),content);
  b.type='button';
  b.onclick=()=>{
    if(!('speechSynthesis' in window)){b.textContent=tr(27);return}
    const u=new SpeechSynthesisUtterance(r.example);u.lang='de-DE';speechSynthesis.cancel();speechSynthesis.speak(u)
  };
}
function renderTable(rows,parent) {
  const wrap=el('div','',parent,'verb-table');
  el('p',ui[lang].hint,wrap,'table-hint');
  const sc=el('div','',wrap,'table-scroll');
  sc.tabIndex=0;
  sc.setAttribute('role','region');
  sc.setAttribute('aria-label',ui[lang].table);
  const table=el('table','',sc);
  table.setAttribute('aria-label',ui[lang].table+' · '+groupLabel(group));
  const head=el('thead','',table),hr=el('tr','',head);
  for(const label of ['Infinitiv','ich','du','er / sie / es','wir','ihr','sie / Sie','Präteritum','Perfekt',({en:'Meaning',de:'Bedeutung',hi:'अर्थ',gu:'અર્થ'}[lang])]) {
    const th=el('th',label,hr);th.scope='col';
  }
  const body=el('tbody','',table);
  for(const row of rows) {
    const trr=el('tr','',body);trr.dataset.id=row.id;
    const th=el('th','',trr);th.scope='row';
    const b=langDe(el('button',row.verb,th));
    b.type='button';
    b.onclick=()=>{
      chosenView='cards';openIds.add(String(row.id));renderRecords();
      const summary=$('records').querySelector('details[data-id="'+row.id+'"] summary');
      summary?.focus({preventScroll:true});summary?.scrollIntoView({block:'nearest'});
    };
    [...row.forms,row.past,row.perfect,row.meaning[langs.indexOf(lang)]].forEach((val,i)=>{
      const td=el('td',val,trr);if(i<8)langDe(td);
    });
  }
}
function renderRecords() {
  if(group===null)return;
  rememberOpen();
  const q=$('search').value.trim().toLocaleLowerCase();
  const rows=subset(group).filter(r=>[r.verb,...r.meaning,...r.forms,r.past,r.perfect,r.usage,...(r.usageI18n||[])].join(' ').toLocaleLowerCase().includes(q));
  currentPage=Math.max(0,Math.min(currentPage,Math.max(0,Math.ceil(rows.length/pageSize)-1)));
  const start=currentPage*pageSize,end=Math.min(start+pageSize,rows.length);
  $('count').textContent=rows.length+' / '+subset(group).length+' '+tr(13)+(rows.length>pageSize?' · '+ui[lang].showing+' '+(start+1)+'–'+end:'');
  $('tableView').setAttribute('aria-pressed',String(view()==='table'));
  $('cardView').setAttribute('aria-pressed',String(view()==='cards'));
  $('records').replaceChildren();
  renderPager('pagerTop',rows.length);
  renderPager('pagerBottom',rows.length);
  if(!rows.length){el('p',tr(25),$('records'),'empty');return}
  const pageRows=rows.slice(start,end);
  if(view()==='table') renderTable(pageRows,$('records'));
  else {
    const cards=el('div','',$('records'),'verb-cards');
    pageRows.forEach(r=>renderCard(r,cards));
  }
}

let choices=[],field='perfect';const modes=['perfect','past','present'];const practiceLabels={en:['Choose the correct standalone perfect form (er/sie/es)','Choose the correct simple past (er/sie/es)','Choose the correct present form (er/sie/es)'],de:['Wähle die richtige Perfektform ohne weiteren Infinitiv (er/sie/es)','Wähle die richtige Präteritumform (er/sie/es)','Wähle die richtige Präsensform (er/sie/es)'],hi:['सही Perfekt रूप चुनें (er/sie/es, बिना दूसरे Infinitiv के)','सही Präteritum रूप चुनें (er/sie/es)','सही Präsens रूप चुनें (er/sie/es)'],gu:['સાચું Perfekt રૂપ પસંદ કરો (er/sie/es, બીજા Infinitiv વિના)','સાચું Präteritum રૂપ પસંદ કરો (er/sie/es)','સાચું Präsens રૂપ પસંદ કરો (er/sie/es)']};const form=r=>field==='present'?r.forms[2]:r[field];function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const extras={en:['Session length','Tense','Mixed','Previous','New session','All','Present','Simple past','Perfect','Progress saved on this device'],de:['Übungslänge','Zeitform','Gemischt','Zurück','Neue Übung','Alle','Präsens','Präteritum','Perfekt','Fortschritt auf diesem Gerät gespeichert'],hi:['अभ्यास की लंबाई','काल','मिश्रित','पिछला','नया अभ्यास','सभी','वर्तमान','साधारण भूत','पूर्ण भूत','प्रगति इस डिवाइस पर सहेजी गई'],gu:['અભ્યાસની લંબાઈ','કાળ','મિશ્ર','પાછળ','નવો અભ્યાસ','બધાં','વર્તમાન','સાદો ભૂત','પૂર્ણ ભૂત','પ્રગતિ આ ઉપકરણ પર સાચવાઈ']};
const saveKey='hallo-a2-verbs-practice-v3-'+practiceGroup;const practicePool=subset(practiceGroup),lengths=[...new Set([10,25,practicePool.length].filter(x=>x<=practicePool.length))];let mistakeMode=false;let length=Math.min(10,practicePool.length),mode='mixed',ids=[],history=[],controls=null;
function save(){try{localStorage.setItem(saveKey,JSON.stringify({length,mode,ids,history,n,finished,mistakeMode}))}catch(_){}}
function startSession(){n=0;score=0;finished=false;mistakeMode=false;ids=shuffle(practicePool.map(r=>r.id)).slice(0,length);history=[];newQuestion()}
function load(){try{const x=JSON.parse(localStorage.getItem(saveKey)||'null');if(x&&Number.isInteger(x.length)&&x.length>0&&x.length<=practicePool.length&&['mixed',...modes].includes(x.mode)&&Array.isArray(x.ids)&&x.ids.length===x.length&&new Set(x.ids).size===x.ids.length&&x.ids.every(id=>practicePool.some(r=>r.id===id))&&Number.isInteger(x.n)&&x.n>=0&&x.n<x.ids.length&&Array.isArray(x.history)){length=x.length;mode=x.mode;ids=x.ids;history=x.history;n=x.n;finished=!!x.finished;mistakeMode=!!x.mistakeMode;return true}}catch(_){}return false}

function setupControls() {
  if(!practiceOpen)return;
  const l=extras[lang];
  const len=$('practice-length'),tense=$('practice-tense');
  len.replaceChildren();tense.replaceChildren();
  // A mistake-review session can have a nonstandard number of questions.
  const available=[...new Set([...lengths,length])].sort((a,b)=>a-b);
  for(const x of available){const o=el('option',x===practicePool.length?l[5]+' ('+x+')':String(x),len);o.value=String(x)}
  for(const [i,x] of ['mixed','present','past','perfect'].entries()){const o=el('option',l[[2,6,7,8][i]],tense);o.value=x}
  len.value=String(length);tense.value=mode;
  $('lengthLabel').textContent=l[0];
  $('tenseLabel').textContent=l[1];
  $('practiceGroup').textContent=groupLabel(practiceGroup);
  $('studyGroup').textContent=ui[lang].study+' →';
  $('studyGroup').href=groupUrl(practiceGroup);
  $('practice-previous').textContent='← '+l[3];
  $('practice-new').textContent=l[4];
  $('practice-saved').textContent=l[9];
  $('quizProgress').setAttribute('aria-label',ui[lang].progress);
}
function currentRow(){return data.find(r=>r.id===ids[n])}
function newQuestion() {
  const row=currentRow();
  field=mode==='mixed'?modes[n%3]:mode;
  let entry=history[n];
  if(!entry||!Array.isArray(entry.choices)||!entry.choices.includes(form(row))){
    entry={choices:shuffle([form(row),...shuffle([...new Set(data.filter(x=>form(x)!==form(row)).map(form))]).slice(0,2)]),answered:false,firstTry:true,wrong:[]};
    history[n]=entry;
  }
  choices=entry.choices;answered=entry.answered;firstTry=entry.firstTry;
  drawQuiz();
}
function renderFeedback(row) {
  const feedback=$('feedback'), h=history[n];
  feedback.className='';feedback.textContent='';
  if(answered){
    feedback.className='is-correct';
    el('strong',tr(21),feedback);el('span',' '+row.example,feedback).lang='de';
  } else if(h && !h.firstTry){
    feedback.className='is-wrong';
    el('strong',tr(22),feedback);
    el('span',' '+row.verb+' · '+tr(14)+': '+row.forms[2]+' · '+tr(15)+': '+row.past+' · '+tr(16)+': '+row.perfect,feedback);
  }
}
function drawQuiz() {
  if(!practiceOpen||!ids.length)return;
  score=history.filter(x=>x&&x.answered&&x.firstTry).length;
  save();
  $('progress').textContent=(finished?ids.length:n+1)+' / '+ids.length;
  $('quizProgress').max=ids.length;
  $('quizProgress').value=history.filter(h=>h&&h.answered).length;
  $('options').replaceChildren();
  $('next').hidden=finished;$('next').disabled=!answered;
  $('restart').hidden=!finished;
  $('practice-previous').disabled=n===0;
  $('instruction').hidden=finished;
  $('questionMeaning').hidden=finished;
  $('feedback').textContent='';$('feedback').className='';
  if(finished) {
    $('question').removeAttribute('lang');
    $('question').textContent=({en:'First-attempt accuracy',de:'Beim ersten Versuch richtig',hi:'पहले प्रयास में सही',gu:'પ્રથમ પ્રયત્નમાં સાચા'}[lang])+': '+score+' / '+ids.length;
    const list=el('div','',$('options'),'verb-review');
    const wrong=history.map((h,i)=>h&&!h.firstTry?i:-1).filter(i=>i>=0);
    if(!wrong.length)el('p',m(9),list);
    for(const i of wrong){
      const row=data.find(r=>r.id===ids[i]),f=mode==='mixed'?modes[i%3]:mode,correct=f==='present'?row.forms[2]:row[f];
      const box=el('article','',list,'record');
      langDe(el('strong',row.verb,box));
      el('p',m(7)+': '+[...new Set(history[i].wrong||[])].join(' · '),box);
      el('p',m(8)+': '+correct,box);
      langDe(el('p',row.example,box));
    }
    if(wrong.length){
      const b=el('button',m(6),list);b.type='button';
      b.onclick=()=>{ids=wrong.map(i=>ids[i]);length=ids.length;n=0;finished=false;mistakeMode=true;history=[];newQuestion();setupControls()};
    }
    return;
  }
  const row=currentRow(), h=history[n];
  $('instruction').textContent=practiceLabels[lang][modes.indexOf(field)];
  $('question').lang='de';$('question').textContent=row.verb;
  $('questionMeaning').textContent=row.meaning[langs.indexOf(lang)];
  choices.forEach(v=>{
    const b=langDe(el('button',v,$('options')));
    b.type='button';b.disabled=answered;
    if(answered&&v===form(row)){
      b.classList.add('is-correct');
      b.setAttribute('aria-label',v+' · '+ui[lang].correct);
    }else if(h.wrong?.includes(v)){
      b.classList.add('is-wrong');
      b.setAttribute('aria-label',v+' · '+ui[lang].wrong);
    }
    b.onclick=()=>{
      if(v===form(row)){
        answered=true;h.answered=true;drawQuiz();
        $('next').focus({preventScroll:true});
      }else{
        firstTry=false;h.firstTry=false;(h.wrong??=[]).push(v);
        b.classList.add('is-wrong');b.setAttribute('aria-label',v+' · '+ui[lang].wrong);
        save();renderFeedback(row);
      }
    };
  });
  renderFeedback(row);
}
function labels() {
  document.documentElement.lang=lang;
  [['langLabel',1],['eyebrow',2],['title',3],['intro',4],['practiceTitle',19],['next',23],['restart',24]].forEach(([id,i])=>$(id).textContent=tr(i));
  renderGroups();renderRecords();setupControls();drawQuiz();
}
$('lang').value=lang;
$('lang').onchange=()=>{lang=$('lang').value;try{localStorage.setItem('hallo-deutsch-language',lang)}catch(e){}labels()};
$('search').oninput=()=>{currentPage=0;renderRecords()};
$('groupSelect').onchange=()=>{location.href=groupUrl($('groupSelect').value)};
$('tableView').onclick=()=>{chosenView='table';renderRecords()};
$('cardView').onclick=()=>{chosenView='cards';renderRecords()};
narrow.addEventListener('change',()=>{if(!chosenView)renderRecords()});
$('practice-previous').onclick=()=>{if(n>0){n--;finished=false;newQuestion()}};
$('practice-new').onclick=()=>{
  const nextLength=Number($('practice-length').value);
  if(!Number.isInteger(nextLength)||nextLength<1||nextLength>practicePool.length)return;
  length=nextLength;mode=$('practice-tense').value;startSession();setupControls();
};
$('next').onclick=()=>{if(!answered)return;if(n===ids.length-1){finished=true;drawQuiz()}else{n++;newQuestion()}};
$('restart').onclick=()=>{if(mistakeMode)length=lengths[0];startSession();setupControls()};
renderGroups();
if(practiceOpen){if(load())newQuestion();else startSession()}
labels();
})();
