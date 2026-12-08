(()=>{'use strict';const games=window.A2_GAME_DATA,ui={"en":["Back to A2","Back to games","A2 Learning Games","Choose a game and practise through four levels.","Start game","challenges","Choose the matching answer.","Correct!","Not quite. Correct answer:","Next","Play again","Score","Challenge","Completed"],"de":["Zurück zu A2","Zurück zu den Spielen","A2-Lernspiele","Wähle ein Spiel und übe in vier Stufen.","Spiel starten","Aufgaben","Wähle die passende Antwort.","Richtig!","Nicht ganz. Richtige Antwort:","Weiter","Noch einmal spielen","Punkte","Aufgabe","Abgeschlossen"],"hi":["A2 पर वापस","खेलों पर वापस","A2 सीखने के खेल","एक खेल चुनें और चार स्तरों में अभ्यास करें।","खेल शुरू करें","अभ्यास","सही उत्तर चुनें।","सही!","सही उत्तर:","आगे","फिर खेलें","स्कोर","अभ्यास","पूरा हुआ"],"gu":["A2 પર પાછા","રમતો પર પાછા","A2 શીખવાની રમતો","રમત પસંદ કરો અને ચાર સ્તરોમાં અભ્યાસ કરો.","રમત શરૂ કરો","અભ્યાસ","યોગ્ય જવાબ પસંદ કરો.","સાચું!","સાચો જવાબ:","આગળ","ફરી રમો","સ્કોર","અભ્યાસ","પૂર્ણ"]},langs=['en','de','hi','gu'],app=document.getElementById('app'),sel=document.getElementById('lang'),sourceGame=games.find(g=>g.id===document.body.dataset.game),level=Number(new URLSearchParams(location.search).get('level')),levelOrder={"apartment":[[1,3,4,7,9],[5,6,8,10,13],[2,11,12,14,15]],"mystery":[[1,2,4,6,8],[5,7,9,10,13],[3,11,12,14,15]],"work":[[1,4,7,11,12],[3,5,6,9,14],[2,8,10,13,15]],"escape":[[1,2,3,4,6],[5,8,9,10,11],[7,12,13,14,15]],"messages":[[1,3,7,9,14],[2,5,6,10,12],[4,8,11,13,15]],"life":[[1,2,4,7,12],[3,6,8,9,13],[5,10,11,14,15]]},indices=sourceGame&&[1,2,3].includes(level)?levelOrder[sourceGame.id][level-1].map(n=>n-1):[],game=sourceGame?indices.length?{...sourceGame,items:[...indices.map(i=>sourceGame.items[i]),...window.A2_GAME_ADDITIONS[sourceGame.id][level-1].map(q=>q.item)],explanations:[...indices.map(i=>sourceGame.explanations[i]),...window.A2_GAME_ADDITIONS[sourceGame.id][level-1].map(q=>q.why)],sceneDescriptions:indices.map(i=>sourceGame.sceneDescriptions[i])}:sourceGame:null;let lang='en';try{lang=localStorage.getItem('hallo-deutsch-language')||'en'}catch(e){}if(!langs.includes(lang))lang='en';sel.value=lang;let n=0,score=0,chosen=null,done=false,options=[],explanationOpen=false,history=[];const sessionKey=game&&indices.length?'hallo-deutsch-a2-game-v31-'+game.id+'-level-'+level:null;function saveGame(){if(!sessionKey)return;try{localStorage.setItem(sessionKey,JSON.stringify({n,done,history}))}catch(_){}}if(sessionKey)try{const s=JSON.parse(localStorage.getItem(sessionKey));if(s&&Number.isInteger(s.n)&&s.n>=0&&s.n<game.items.length&&Array.isArray(s.history)&&s.history.length<=game.items.length&&s.history.every((e,i)=>!e||Array.isArray(e.options)&&e.options.length===3&&new Set(e.options).size===3&&e.options.every(x=>game.items[i].slice(1).includes(x))&&(e.chosen===null||e.options.includes(e.chosen)))){n=s.n;history=s.history;done=Boolean(s.done)&&history.length===game.items.length&&history.every(e=>e&&e.chosen!==null);score=history.reduce((sum,e,i)=>sum+(e&&e.chosen===game.items[i][1]?1:0),0)}}catch(_){}const previousLabels={en:'Previous',de:'Zurück',hi:'पिछला',gu:'પાછળ'};const reviewLabels={en:'Review answers',de:'Antworten ansehen',hi:'उत्तर देखें',gu:'જવાબો જુઓ'};const t=i=>ui[lang][i],loc=a=>a[langs.indexOf(lang)];function el(tag,txt,parent,cls){const e=document.createElement(tag);e.textContent=txt;if(cls)e.className=cls;parent.append(e);return e}function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}function prepare(){const entry=history[n]||(history[n]={chosen:null,explanationOpen:false,options:shuffle(game.items[n].slice(1))});chosen=entry.chosen;explanationOpen=entry.explanationOpen;options=entry.options}function moveTo(index){if(index<0||index>=game.items.length)return;if('speechSynthesis' in window)speechSynthesis.cancel();const details=app.querySelector('.answer-explanation');if(details&&history[n])history[n].explanationOpen=details.open;n=index;done=false;prepare();draw();const question=app.querySelector('.challenge-question');if(question){question.focus({preventScroll:true});question.scrollIntoView({block:'nearest'})}}function answeredCount(){return history.filter(entry=>entry&&entry.chosen!==null).length}let loadedScenes=null,sceneCache=null;function fallbackScenes(){if(!game)return Promise.resolve(null);if(!sceneCache)sceneCache=fetch('assets/a2/challenges/'+game.id+'-scenes-v1.json').then(r=>{if(!r.ok)throw Error('Image asset unavailable');return r.json()}).then(a=>{if(!Array.isArray(a)||a.length!==sourceGame.items.length||a.some(s=>typeof s!=='string'||!s.startsWith('data:image/webp;base64,')))throw Error('Invalid image set');loadedScenes=a;return a}).catch(()=>null);return sceneCache;}function neutralScene(p,src,originalSize,crop,heading,lines){const frame=el('figure','',p,'challenge-scene neutral-scene');const art=el('div','',frame,'neutral-art');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox',crop.join(' '));svg.setAttribute('preserveAspectRatio','xMidYMid slice');svg.setAttribute('aria-hidden','true');const im=document.createElementNS(ns,'image');im.setAttribute('href',src);im.setAttribute('width',originalSize[0]);im.setAttribute('height',originalSize[1]);svg.append(im);art.append(svg);const cap=el('figcaption','',frame,'neutral-facts');cap.lang='de';el('strong',heading,cap);if(heading==='Am Empfang'){const clock=document.createElementNS(ns,'svg');clock.setAttribute('viewBox','0 0 120 120');clock.setAttribute('role','img');clock.setAttribute('aria-label','Analoge Uhr: 17:45 Uhr');clock.setAttribute('style','display:block;width:clamp(72px,13vw,110px);height:auto;align-self:center;flex:none');const shape=(tag,attrs)=>{const a=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))a.setAttribute(k,String(v));clock.append(a);return a};shape('circle',{cx:60,cy:60,r:55,fill:'#fff',stroke:'#273744','stroke-width':3});for(let i=0;i<12;i++){const a=i*Math.PI/6;shape('line',{x1:60+Math.sin(a)*48,y1:60-Math.cos(a)*48,x2:60+Math.sin(a)*53,y2:60-Math.cos(a)*53,stroke:'#273744','stroke-width':2});const t=shape('text',{x:60+Math.sin(a)*39,y:64-Math.cos(a)*39,'text-anchor':'middle','font-size':11,fill:'#273744'});t.textContent=String(i||12)}const hr=5.75*Math.PI/6;shape('line',{x1:60,y1:60,x2:60+Math.sin(hr)*26,y2:60-Math.cos(hr)*26,stroke:'#273744','stroke-width':5,'stroke-linecap':'round'});shape('line',{x1:60,y1:60,x2:16,y2:60,stroke:'#273744','stroke-width':3,'stroke-linecap':'round'});shape('circle',{cx:60,cy:60,r:3,fill:'#273744'});cap.append(clock)}for(const line of lines)el('p',line,cap);document.body.style.removeProperty('--scene-image');return frame}
function showScene(p,index){
  if(game.id==='apartment'&&level===3&&index===7){neutralScene(p,'assets/a2/challenges/apartment-level3/apartment-level3-08.webp',[1400,788],[1080,0,320,260],'Wochenplan',['Dienstag: Arbeit bis 19:00 Uhr','Besichtigung: Dienstag, 17:00 Uhr','Besichtigung: Donnerstag, 18:00 Uhr']);return}
  if(game.id==='messages'&&level===1&&index===0){neutralScene(p,'assets/a2/challenges/messages-hd/messages-01.webp',[1983,793],[0,20,500,700],'Neue Nachricht',['Hallo, ich kann morgen leider nicht kommen. Können wir uns am Freitag treffen?']);return}
  if(game.id==='messages'&&level===1&&index===3){neutralScene(p,'assets/a2/challenges/messages-hd/messages-09.webp',[2006,784],[380,0,610,784],'Neue Nachricht',['Wir treffen uns um 18 Uhr, aber ich komme zehn Minuten später.']);return}
  if(game.id==='messages'&&level===2&&index===0){neutralScene(p,'assets/a2/challenges/messages-hd/messages-02.webp',[2006,784],[1230,0,776,784],'Neue Nachricht',['Guten Tag, bitte bestätigen Sie Ihren Termin am Montag.']);return}
  if(game.id==='messages'&&level===2&&index===2){neutralScene(p,'assets/a2/challenges/messages-hd/messages-06.webp',[2006,784],[0,0,930,784],'Kursinformation',['Sehr geehrte Frau Berger, der Kurs beginnt eine Woche später.']);return}
  if(game.id==='messages'&&level===3&&index===1){neutralScene(p,'assets/a2/challenges/messages-hd/messages-08.webp',[2006,784],[0,0,780,784],'Frage zum Kurs',['Kannst du mir bitte sagen, wie ich mich für den Kurs anmelden kann?','Anmeldung: online']);return}
  if(game.id==='messages'&&level===3&&index===2){neutralScene(p,'assets/a2/challenges/messages-hd/messages-11.webp',[2006,784],[0,0,1390,784],'Neue Nachricht',['Ich habe die falsche Größe bestellt und möchte die Hose zurückgeben.']);return}
  if(game.id==='mystery'&&level===3&&index===5){neutralScene(p,'assets/a2/challenges/mystery-level3/mystery-level3-06.webp',[1400,788],[0,220,1400,568],'Evas Tagesnotizen · nicht geordnet',['15:00 Uhr: Park','08:00 Uhr: Schule','12:00 Uhr: Café']);return}
  if(game.id==='mystery'&&level===3&&index===9){neutralScene(p,'assets/a2/challenges/mystery-level3/mystery-level3-10.webp',[1400,788],[980,0,420,788],'Am Empfang',['Aktuelle Uhrzeit: 17:45 Uhr','Empfang schließt: 18:00 Uhr','Der Schlüssel liegt beim Empfang.']);return}

  // A2 Find a Home, Level 1: the additional questions also have individual
  // image slots. Files live under apartment-level1 rather than reusing a
  // misleading photo from a different question.
  // Find a Home Level 1: a complete, ordered ten-photo set embedded in its page.
  if(game.id==='apartment'&&level===1){
    const files=[1,3,4,7,9,6,7,8,9,10];
    const descriptions=["Wohnung mit Balkon","Stufenloser Wohnungseingang","Katze in einer Wohnung","Leerer Wohnraum mit Umzugskartons","Wohnhaus an einer Bushaltestelle","Sommerfrühstück auf einem Balkon","Aufzug und Treppenhaus","Einzimmerwohnung für eine Person","Waschmaschine mit Wasseranschluss","Küche zum täglichen Kochen"];
    const folder=index<5?'apartment-hd':'apartment-level1';
    const src='assets/a2/challenges/'+folder+'/'+folder.replace('-hd','')+'-'+String(files[index]).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index];img.lang='de';img.decoding='async';img.loading='eager';
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.classList.add('scene-error');img.alt=descriptions[index]+' — image unavailable';}};
    frame.append(img);img.src=src;
    return;
  }
  // Find a Home Level 2: individual photos for the five additional questions.
  if(game.id==='apartment'&&level===2&&index>=5&&index<10){
    const descriptions=[
      "Möblierte Wohnung mit Sofa, Esstisch, Bett und Schrank",
      "Mieter bespricht mit der Vermieterin die Erlaubnis für seine Katze",
      "Kalender mit dem 1. April und Wohnungsangebot frei ab 1. Mai",
      "Mietangebot mit 590 Euro Kaltmiete und 160 Euro Nebenkosten",
      "Zwei Freundinnen besichtigen eine Wohnung mit getrennten Schlafzimmern"
    ];
    const src='assets/a2/challenges/apartment-level2/apartment-level2-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // Find a Home Level 3: individual photos for the five additional questions.
  if(game.id==='apartment'&&level===3&&index>=5&&index<10){
    const descriptions=[
  "Zwei Wohnungsangebote: 54 m² für 690 Euro warm und 65 m² für 790 Euro warm",
  "Mietkosten mit 680 Euro Kaltmiete und 110 Euro Nebenkosten",
  "Wochenplan: Besichtigung Dienstag 17 Uhr oder Donnerstag 18 Uhr; Arbeit Dienstag bis 19 Uhr",
  "Mieterin meldet dem Vermieter einen defekten Wasserhahn",
  "Schlüsselübergabe am 1. Juni um 15 Uhr mit Umzugskartons"
];
    const src='assets/a2/challenges/apartment-level3/apartment-level3-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // Everyday Messages Level 1: five additional question-specific photographs.
  if(game.id==='messages'&&level===1&&index>=5&&index<10){
    const descriptions=[
      "Freundin liest eine Dankesnachricht neben einem Geschenk",
      "Glückliche junge Frau mit bestandener Prüfung und Smartphone",
      "Zwei Freunde verabschieden sich vor einem Café",
      "Frau liest eine Nachricht im Urlaub am Meer",
      "Freunde laden zu einem gemeinsamen Ausflug ein"
    ];
    const src='assets/a2/challenges/messages-level1/messages-level1-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // Everyday Messages Level 2: five additional question-specific photographs.
  if(game.id==='messages'&&level===2&&index>=5&&index<10){
    const descriptions=[
  "Deutschunterricht mit Lehrerin, Lernenden und einer Uhr auf 10 Uhr",
  "Freundin schaut zu Hause auf ihr Smartphone",
  "Kollegin bespricht das Senden einer Datei am Laptop",
  "Kalender mit verschobenem Termin an einer Praxisrezeption",
  "Reisender schreibt nach seiner Ankunft am Bahnhof eine Nachricht"
];
    const src='assets/a2/challenges/messages-level2/messages-level2-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // Everyday Messages Level 3: five additional question-specific photographs.
  if(game.id==='messages'&&level===3&&index>=5&&index<10){
    const descriptions=[
  "Arbeitsplan für Samstag und Treffen am Sonntag",
  "Schülerin liest eine Nachricht mit Antwortfrist bis 18 Uhr",
  "Frau bemerkt eine versehentlich falsch versandte Nachricht",
  "Kundin bespricht die voraussichtliche Lieferwoche mit einem Zusteller",
  "Zwei Lernpartner bedanken sich beim Kaffee"
];
    const src='assets/a2/challenges/messages-level3/messages-level3-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // Daily Life in Germany Level 1: five additional question-specific photographs.
  if(game.id==='life'&&level===1&&index>=5&&index<10){
    const descriptions=[
  "Kundin kauft frische Brötchen in einer Bäckerei",
  "Eine Person klebt eine Briefmarke auf einen Briefumschlag",
  "Patient vereinbart einen Termin an der Rezeption einer Arztpraxis",
  "Fahrgast bedient einen Fahrkartenautomaten an einer Bushaltestelle",
  "Kunde wählt eine Flasche Wasser im Supermarkt"
];
    const src='assets/a2/challenges/life-level1/life-level1-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // Daily Life in Germany Level 3: five additional question-specific photographs.
  if(game.id==='life'&&level===3&&index>=5&&index<10){
    const descriptions=[
  "Bürgerbüro mit Öffnungszeiten 8–12 Uhr und 15–18 Uhr sowie Uhrzeit 14:00",
  "Zwei Einzelfahrkarten zu je 3,20 Euro",
  "Reisende am Bahnhof mit Termin um 9 Uhr und Zugankunft um 9:15 Uhr",
  "Speisekarte mit Gemüsesuppe ohne Fleischbrühe, Rindersteak und Hähnchen",
  "Bibliothek schließt um 17 Uhr; Smartphone zeigt 16:50 Uhr und 20 Minuten Fahrtzeit"
];
    const src='assets/a2/challenges/life-level3/life-level3-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    [img.width,img.height]=[[1400,788],[1400,788],[557,506],[535,506],[549,506]][index-5];
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // Daily Life in Germany Level 2: five additional question-specific photographs.
  if(game.id==='life'&&level===2&&index>=5&&index<10){
    const descriptions=["Geschäft wegen Inventur geschlossen, Personal zählt Waren","Person wartet neben einem Schild Bitte hier warten","Fahrgast prüft sonntags einen Fahrplan für Werktage","Person füllt am Schalter ein Formular aus","Kundin holt ein Paket in der Postfiliale ab"];
    const src='assets/a2/challenges/life-level2/life-level2-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // German at Work Level 1: question-specific photographs for Q6–Q10.
  if(game.id==='work'&&level===1&&index>=5&&index<10){
    const descriptions=["Mitarbeiterin begrüßt morgens ihre Kollegen im Büro","Mitarbeiterin benutzt einen Kopierer","Mitarbeiterin speichert eine Datei am Computer","Mittagspause im Büro um 12 Uhr","Mitarbeiterin überreicht einer Kundin die Rechnung"];
    const src='assets/a2/challenges/work-level1/work-level1-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // German at Work Level 2: ten individually mapped, consistent 16:9 frames.
  if(game.id==='work'&&level===2&&index>=0&&index<10){
    const files=['work-hd/work-03.webp','work-level2/work-level2-02-neutral.svg','work-hd/work-06.webp','work-hd/work-09.webp','work-hd/work-14.webp','work-level2/work-level2-06.webp','work-level2/work-level2-07.webp','work-level2/work-level2-08.webp','work-level2/work-level2-09.webp','work-level2/work-level2-10.webp'];
    const descriptions=["Mitarbeiterin steht neben einem defekten Drucker und einem Techniker","Mitarbeiterin bearbeitet eine E-Mail mit Dateianhang am Laptop","Chefin zeigt ihren Kollegen einen Besprechungskalender","Zwei Kollegen tragen gemeinsam eine Kiste","Mitarbeiterin bedankt sich bei einer Kollegin","Kollegen sehen eine abgesagte Besprechung im Kalender","Mitarbeiterin prüft die Berichtsfrist am Mittwoch","Mitarbeiterin telefoniert am Schreibtisch","Kollegin bearbeitet Unterlagen neben dem leeren Arbeitsplatz einer erkrankten Person","Mitarbeiter liest einen Hinweis zum Arbeitsbeginn um 9 Uhr"];
    const src='assets/a2/challenges/'+files[index];
    const frame=el('figure','',p,'challenge-scene work-level2-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // German at Work Level 3: question-specific photographs for Q6–Q10.
  if(game.id==='work'&&level===3&&index>=5&&index<10){
    const descriptions=["Mitarbeiter fragt eine Kollegin nach Kontaktdaten","Mitarbeiter bereitet Unterlagen für eine Besprechung vor; die Uhr zeigt etwa 9:50 Uhr","Zwei Mitarbeiter prüfen gemeinsam ein Dokument","Mitarbeiterin am Empfang spricht mit einer Kundin","Mitarbeiter sortiert Briefe vor Mittag; ein Bericht liegt daneben"];
    const src='assets/a2/challenges/work-level3/work-level3-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // Solve the Mystery Level 1: five additional question-specific photographs.
  if(game.id==='mystery'&&level===1&&index>=5&&index<10){
    const descriptions=["Gelber Brief neben einem Laptop","Hausmeister in einer blauen Jacke","Handy auf einem Tisch im Café","Frau nimmt die kleinere von zwei Taschen","Zettel mit der Aufschrift Raum 12 vor einer Zimmertür"];
    const src='assets/a2/challenges/mystery-level1/mystery-level1-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // Solve the Mystery Level 2: five additional question-specific photographs.
  if(game.id==='mystery'&&level===2&&index>=5&&index<10){
    const descriptions=["Schlüssel in einer offenen Holzschublade","Wartender Fahrgast an einer Bushaltestelle mit Ausfallanzeige","Frau öffnet einen Brief am gedeckten Frühstückstisch","Schwarze Tasche neben einem Namensschild mit der Aufschrift Felix","Mann betritt einen Raum mit ausgeschalteter Tischlampe"];
    const src='assets/a2/challenges/mystery-level2/mystery-level2-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // Solve the Mystery Level 3: five additional question-specific photographs.
  if(game.id==='mystery'&&level===3&&index>=5&&index<10){
    const descriptions=["Frau sitzt im Café; Pfeile verbinden Schule, Café und Park","Briefträger legt einen Brief in einen leeren Briefkasten","Anzeigetafel am Bahnhof zeigt den Wechsel von Gleis 4 zu Gleis 7","Koffer steht neben einer Sitzbank auf dem Bahnsteig","Mitarbeiterin am Empfang übergibt einen Schlüssel; ein Schild zeigt die Schließzeit 18 Uhr"];
    const src='assets/a2/challenges/mystery-level3/mystery-level3-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // Escape the Room Level 1: five additional question-specific photographs.
  if(game.id==='escape'&&level===1&&index>=5&&index<10){
    const descriptions=["Taschenlampe liegt auf einem Holztisch","Blaues Buch steht neben einem roten Buch","Zettel steckt in einer Jackentasche","Frau betätigt die Türklinke einer Holztür","Runde Uhr hängt an einer grünen Wand"];
    const src='assets/a2/challenges/escape-level1/escape-level1-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // Escape the Room Level 2: five additional question-specific photographs.
  if(game.id==='escape'&&level===2&&index>=5&&index<10){
    const descriptions=["Frau stellt eine Glasflasche neben das Fenster","Schlüssel liegt in einem kleinen Holzfach","Frau betrachtet die Rückseite eines Bilderrahmens mit einem Hinweis","Karte steckt zwischen zwei Sofakissen","Zwei offene Schubladen: die linke ist leer, in der rechten liegt ein Zettel"];
    const src='assets/a2/challenges/escape-level2/escape-level2-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  // Escape the Room Level 3: five additional question-specific photographs.
  if(game.id==='escape'&&level===3&&index>=5&&index<10){
    const descriptions=["Mann sucht unter einem Holzstuhl neben einem grünen Vorhang","Zettel mit der Zahl 4 und Karte mit der Zahl 9","Ein großer und ein kleiner Schlüssel liegen neben einer verschlossenen Holzbox","Frau steckt eine Karte in eine blaue Mappe","Taschenlampe mit geöffnetem Batteriefach und Batterien in einem Holzschrank"];
    const src='assets/a2/challenges/escape-level3/escape-level3-'+String(index+1).padStart(2,'0')+'.webp';
    const frame=el('figure','',p,'challenge-scene');
    const img=document.createElement('img');
    img.alt=descriptions[index-5];img.lang='de';img.decoding='async';img.loading='eager';
    img.width=1400;img.height=788;
    img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;filter:none';
    img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+src+'")')};
    img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
    frame.append(img);img.src=src;
    return;
  }
  if(index>=indices.length)return;
  const originalIndex=indices[index];
 const frame=el('figure','',p,'challenge-scene');
 const render=a=>{
   if(!frame.isConnected)return;
   if(!a||!a[originalIndex]){frame.remove();document.body.style.removeProperty('--scene-image');return}
   document.body.style.setProperty('--scene-image','url("'+a[originalIndex]+'")');
   const img=document.createElement('img');img.alt=game.sceneDescriptions?.[index]||'';img.lang='de';img.decoding='async';img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
   frame.append(img);img.src=a[originalIndex];
 };
 const sizes={"life":[[2008,783],[2003,785],[1997,787],[2017,780],[2005,784],[2004,785],[2004,785],[2004,785],[2004,785],[1755,896],[1755,896],[1755,896],[1755,896],[1755,896],[1774,887]],"messages":[[1983,793],[2006,784],[2006,784],[1983,793],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784]],"escape":[[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784]],"work":[[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[1756,895],[1755,896],[1755,896],[1755,896],[1755,896]],"mystery":[[1983,793],[1755,896],[1755,896],[1755,896],[1755,896],[1755,896],[1755,896],[1745,901],[1752,897],[1672,941],[1754,896],[1672,941],[1755,896],[1672,941],[1672,941]],"apartment":[[2006,784],[1450,567],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[1777,885],[1781,883],[1921,819],[1755,896],[1755,896]]}[game.id];
 const size=sizes?.[originalIndex];
 if(size){const img=document.createElement('img');img.alt=game.sceneDescriptions?.[index]||'';img.lang='de';img.decoding='async';[img.width,img.height]=size;
 const source='assets/a2/challenges/'+game.id+'-hd/'+game.id+'-'+String(originalIndex+1).padStart(2,'0')+'.webp';
 img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+source+'")')};
 img.onerror=()=>{if(!frame.isConnected)return;frame.replaceChildren();if(loadedScenes)render(loadedScenes);else fallbackScenes().then(render)};
 frame.append(img);img.src=source;return;}
 if(loadedScenes)render(loadedScenes);else fallbackScenes().then(render);
}
const levelLabels={en:['Choose a level','Level','Basics','Understanding sentences','Context and decisions','Advanced practice','Back to levels','10 challenges'],de:['Wähle eine Stufe','Stufe','Grundlagen','Sätze verstehen','Kontext und Entscheidungen','Vertiefung','Zurück zu den Stufen','10 Aufgaben'],hi:['स्तर चुनें','स्तर','बुनियादी अभ्यास','वाक्य समझना','संदर्भ और निर्णय','उन्नत अभ्यास','स्तरों पर वापस','10 अभ्यास'],gu:['સ્તર પસંદ કરો','સ્તર','મૂળભૂત અભ્યાસ','વાક્યો સમજવા','સંદર્ભ અને નિર્ણય','અદ્યતન અભ્યાસ','સ્તરો પર પાછા','10 અભ્યાસ']};
function levelProgress(id,l){try{const key=l===4?'hallo-deutsch-a2-extra-v2-'+id:'hallo-deutsch-a2-game-v31-'+id+'-level-'+l;const saved=JSON.parse(localStorage.getItem(key));const rows=l===4?saved?.entries:saved?.history;return Array.isArray(rows)?Math.min(10,rows.filter(e=>e&&(l===4?e.checked:e.chosen!==null)).length):0}catch(_){return 0}}
function levels(hero){document.body.dataset.page='levels';const l=levelLabels[lang];el('p',l[0],hero);const grid=el('nav','',app,'grid level-grid');grid.setAttribute('aria-label',l[0]);for(let i=1;i<=4;i++){const a=el('a','',grid,'card level-card');a.href=i===4?'a2-game-extra.html?game='+game.id:'a2-game-'+game.id+'.html?level='+i;a.dataset.level=String(i);const c=el('div','',a,'copy');el('span',l[1]+' '+i,c,'tag');el('h2',l[i+1],c);el('p',l[7],c);const count=levelProgress(game.id,i),status=el('p',count+' / 10 '+({en:'completed',de:'abgeschlossen',hi:'पूर्ण',gu:'પૂર્ણ'}[lang]),c,'level-progress-label');const meter=el('div','',c,'level-progress');meter.setAttribute('role','progressbar');meter.setAttribute('aria-valuemin','0');meter.setAttribute('aria-valuemax','10');meter.setAttribute('aria-valuenow',String(count));el('span','',meter).style.width=count*10+'%';el('strong',t(4)+' →',c);a.style.setProperty('--level-accent',['#1d7793','#3c7851','#99632a','#7550a4'][i-1])}}
let displayedScene=null;function draw(){document.body.dataset.page=game&&indices.length?'play':game?'levels':'games';const sceneKey=game&&indices.length&&!done?game.id+':'+(indices[n]??('text-'+n)):null;if(sceneKey!==displayedScene||sceneKey===null){document.body.style.removeProperty('--scene-image');displayedScene=sceneKey}saveGame();document.documentElement.lang=lang;const back=document.getElementById('back');back.textContent='← '+(game&&indices.length?levelLabels[lang][6]:t(game?1:0));back.href=game&&indices.length?'a2-game-'+game.id+'.html':game?'a2-games.html':'index.html#a2';document.title=(game?loc(game.title):t(2))+' · Hallo Deutsch';app.replaceChildren();const hero=el('section','',app,'hero');el('div','A2 · HALLO DEUTSCH',hero,'tag');el('h1',game?loc(game.title):t(2),hero);el('p',game?loc(game.desc):t(3),hero);if(!game){const grid=el('nav','',app,'grid');['apartment','messages','life','work','mystery','escape'].map(id=>games.find(g=>g.id===id)).forEach((g,i)=>{const a=el('a','',grid,'card');a.href='a2-game-'+g.id+'.html?v=34';const art=el('div','',a,'cover photo-cover');const photo=document.createElement('img');photo.src='assets/a2/games/'+g.id+'-hd.avif';photo.alt='';photo.width=1200;photo.height=525;photo.decoding='async';photo.onerror=()=>{photo.remove();art.textContent=g.icon};art.append(photo);art.style.setProperty('--accent',g.accent);art.setAttribute('aria-hidden','true');const c=el('div','',a,'copy');el('span','0'+(i+1)+' · '+({en:'4 levels',de:'4 Stufen',hi:'4 स्तर',gu:'4 સ્તર'}[lang])+' · 40 '+t(5),c,'tag');el('h2',loc(g.title),c);el('p',loc(g.desc),c);el('strong',t(4)+' →',c)});return}if(!indices.length){levels(hero);return}el('p',levelLabels[lang][1]+' '+level,hero,'tag');const p=el('section','',app,'panel game-panel');if(done){el('h2',t(13),p);el('p',t(11)+': '+score+' / '+game.items.length,p,'result');const resultActions=el('div','',p,'challenge-actions');const extra=el('a',({en:'Extra A2 challenge',de:'Zusatzaufgabe A2',hi:'अतिरिक्त A2 अभ्यास',gu:'વધારાનો A2 અભ્યાસ'})[lang],resultActions,'action');extra.textContent=level<3?levelLabels[lang][1]+' '+(level+1)+' →':levelLabels[lang][1]+' 4 →';extra.href=level<3?'a2-game-'+game.id+'.html?level='+(level+1):'a2-game-extra.html?game='+game.id;const review=el('button','← '+reviewLabels[lang],resultActions,'action previous-action');review.type='button';review.id='review';review.onclick=()=>moveTo(game.items.length-1);const b=el('button',t(10),resultActions,'action');b.type='button';b.id='replay';b.onclick=()=>{n=0;score=0;done=false;history=[];prepare();draw()};return}const status=el('div','',p,'challenge-status');el('p',t(12)+' '+(n+1)+' / '+game.items.length,status,'tag');const track=el('div','',status,'track');track.setAttribute('role','progressbar');track.setAttribute('aria-label',t(12));track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax',String(game.items.length));track.setAttribute('aria-valuenow',String(answeredCount()));el('span','',track).style.width=(answeredCount()/game.items.length*100)+'%';el('p',t(6),p,'muted challenge-instruction');const q=game.items[n];const question=el('h2',q[0],p,'challenge-question');question.lang='de';question.tabIndex=-1;const read=el('button',({en:'🔊 Listen to question',de:'🔊 Frage anhören',hi:'🔊 प्रश्न सुनें',gu:'🔊 પ્રશ્ન સાંભળો'})[lang],p,'question-audio');read.type='button';read.disabled=!('speechSynthesis' in window);read.onclick=()=>{if(!('speechSynthesis' in window))return;const u=new SpeechSynthesisUtterance(q[0]);u.lang='de-DE';const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('de'));if(voice)u.voice=voice;speechSynthesis.cancel();speechSynthesis.speak(u)};showScene(p,n);if(n>=indices.length&&!(game.id==='apartment'&&level===1)){const context=el('p',({en:'Read the situation and choose the best answer.',de:'Lies die Situation und wähle die passende Antwort.',hi:'स्थिति पढ़ें और सही उत्तर चुनें।',gu:'પરિસ્થિતિ વાંચો અને યોગ્ય જવાબ પસંદ કરો.'})[lang],p,'muted text-situation');context.setAttribute('role','note')}const group=el('div','',p,'choices');options.forEach(v=>{const b=el('button',v,group);b.type='button';b.lang='de';b.disabled=chosen!==null;if(chosen!==null){if(v===q[1])b.classList.add('correct');else if(v===chosen)b.classList.add('wrong')}b.onclick=()=>{if(chosen!==null)return;chosen=v;history[n].chosen=v;score=history.reduce((sum,entry,i)=>sum+(entry&&entry.chosen===game.items[i][1]?1:0),0);draw();const explanation=app.querySelector('.answer-explanation summary');(explanation||document.getElementById('next')).focus()}});const f=el('p',chosen===null?'':chosen===q[1]?t(7):t(8)+' '+q[1],p,'feedback');f.setAttribute('role','status');if(chosen!==null&&chosen!==q[1]&&game.explanations?.[n]){
 const labels={en:['Why is this correct?','Hide explanation'],de:['Warum ist das richtig?','Erklärung ausblenden'],hi:['यह सही क्यों है?','व्याख्या छिपाएँ'],gu:['આ સાચું કેમ છે?','સમજૂતી છુપાવો']}[lang];
 const details=el('details','',p,'answer-explanation');details.open=explanationOpen;
 const summary=el('summary',labels[explanationOpen?1:0],details);
 const content=el('div','',details,'explanation-content');content.lang='en';
 el('h3','Explanation in English',content);
 el('p',game.explanations[n],content);
 details.addEventListener('toggle',()=>{if(!details.isConnected)return;explanationOpen=details.open;history[n].explanationOpen=details.open;saveGame();summary.textContent=labels[details.open?1:0]});
}const actions=el('div','',p,'challenge-actions');const previous=el('button','← '+previousLabels[lang],actions,'action previous-action');previous.id='previous';previous.type='button';previous.disabled=n===0;previous.onclick=()=>{if(n>0)moveTo(n-1)};const b=el('button',t(9)+' →',actions,'action');b.id='next';b.type='button';b.disabled=chosen===null;b.onclick=()=>{if(chosen===null)return;if(n===game.items.length-1){const details=app.querySelector('.answer-explanation');if(details)history[n].explanationOpen=details.open;done=true;draw();app.querySelector('.panel').scrollIntoView({block:'nearest'})}else moveTo(n+1)}}sel.onchange=()=>{lang=sel.value;try{localStorage.setItem('hallo-deutsch-language',lang)}catch(e){}draw()};if(game&&indices.length)prepare();draw()})();