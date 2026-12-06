(()=>{'use strict';const games=window.A2_GAME_DATA,ui={"en":["Back to A2","Back to games","A2 Learning Games","Choose a game and solve 15 German challenges.","Start game","challenges","Choose the matching answer.","Correct!","Not quite. Correct answer:","Next","Play again","Score","Challenge","Completed"],"de":["Zurück zu A2","Zurück zu den Spielen","A2-Lernspiele","Wähle ein Spiel und löse 15 deutsche Aufgaben.","Spiel starten","Aufgaben","Wähle die passende Antwort.","Richtig!","Nicht ganz. Richtige Antwort:","Weiter","Noch einmal spielen","Punkte","Aufgabe","Abgeschlossen"],"hi":["A2 पर वापस","खेलों पर वापस","A2 सीखने के खेल","एक खेल चुनें और 15 जर्मन अभ्यास हल करें।","खेल शुरू करें","अभ्यास","सही उत्तर चुनें।","सही!","सही उत्तर:","आगे","फिर खेलें","स्कोर","अभ्यास","पूरा हुआ"],"gu":["A2 પર પાછા","રમતો પર પાછા","A2 શીખવાની રમતો","રમત પસંદ કરો અને 15 જર્મન અભ્યાસ ઉકેલો.","રમત શરૂ કરો","અભ્યાસ","યોગ્ય જવાબ પસંદ કરો.","સાચું!","સાચો જવાબ:","આગળ","ફરી રમો","સ્કોર","અભ્યાસ","પૂર્ણ"]},langs=['en','de','hi','gu'],app=document.getElementById('app'),sel=document.getElementById('lang'),game=games.find(g=>g.id===document.body.dataset.game);let lang='en';try{lang=localStorage.getItem('hallo-deutsch-language')||'en'}catch(e){}if(!langs.includes(lang))lang='en';sel.value=lang;let n=0,score=0,chosen=null,done=false,options=[],explanationOpen=false,history=[];const previousLabels={en:'Previous',de:'Zurück',hi:'पिछला',gu:'પાછળ'};const reviewLabels={en:'Review answers',de:'Antworten ansehen',hi:'उत्तर देखें',gu:'જવાબો જુઓ'};const t=i=>ui[lang][i],loc=a=>a[langs.indexOf(lang)];function el(tag,txt,parent,cls){const e=document.createElement(tag);e.textContent=txt;if(cls)e.className=cls;parent.append(e);return e}function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}function prepare(){const entry=history[n]||(history[n]={chosen:null,explanationOpen:false,options:shuffle(game.items[n].slice(1))});chosen=entry.chosen;explanationOpen=entry.explanationOpen;options=entry.options}function moveTo(index){if(index<0||index>=game.items.length)return;const details=app.querySelector('.answer-explanation');if(details&&history[n])history[n].explanationOpen=details.open;n=index;done=false;prepare();draw();const question=app.querySelector('.challenge-question');if(question){question.focus({preventScroll:true});question.scrollIntoView({block:'nearest'})}}function answeredCount(){return history.filter(entry=>entry&&entry.chosen!==null).length}let loadedScenes=null;const sceneCache=game?fetch('assets/a2/challenges/'+game.id+'-scenes-v1.json').then(r=>{if(!r.ok)throw Error('Image asset unavailable');return r.json()}).then(a=>{if(!Array.isArray(a)||a.length!==game.items.length||a.some(s=>typeof s!=='string'||!s.startsWith('data:image/webp;base64,')))throw Error('Invalid image set');loadedScenes=a;return a}).catch(()=>null):Promise.resolve(null);/* Non-generative photo enhancement: retain source composition and colors. */
const enhancedScenes=new Map();
function sharpenPixels(ctx,width,height,amount,limit){
 const image=ctx.getImageData(0,0,width,height),pixels=image.data,src=new Uint8ClampedArray(pixels);
 for(let y=1;y<height-1;y++)for(let x=1;x<width-1;x++){
  const i=(y*width+x)*4,step=width*4;
  const delta=[0,1,2].map(c=>src[i+c]-(src[i+c-4]+src[i+c+4]+src[i+c-step]+src[i+c+step])*0.25);
  const luminance=0.2126*delta[0]+0.7152*delta[1]+0.0722*delta[2];
  if(Math.abs(luminance)<2.5)continue;
  const change=Math.max(-limit,Math.min(limit,luminance*amount));
  for(let c=0;c<3;c++)pixels[i+c]=src[i+c]+change;
 }
 ctx.putImageData(image,0,0);
}
function enhancePhoto(img){
 const w=img.naturalWidth,h=img.naturalHeight;
 if(!w||!h)throw Error('Missing image dimensions');
 const native=document.createElement('canvas');native.width=w;native.height=h;
 const base=native.getContext('2d',{willReadFrequently:true});if(!base)throw Error('Canvas unavailable');
 base.drawImage(img,0,0);sharpenPixels(base,w,h,0.65,13);
 const target=document.createElement('canvas');
 const scale=Math.min(1200/w,720/h,w<250?4:2.5);
 target.width=Math.max(1,Math.round(w*scale));target.height=Math.max(1,Math.round(h*scale));
 const ctx=target.getContext('2d',{willReadFrequently:true});if(!ctx)throw Error('Canvas unavailable');
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(native,0,0,target.width,target.height);
 sharpenPixels(ctx,target.width,target.height,0.42,8);
 target.className='enhanced-scene';target.setAttribute('aria-hidden','true');
 return target;
}
function showScene(p,index){
 const frame=el('figure','',p,'challenge-scene');
 const render=a=>{
   if(!frame.isConnected)return;
   if(!a||!a[index]){frame.remove();document.body.style.removeProperty('--scene-image');return}
   document.body.style.setProperty('--scene-image','url("'+a[index]+'")');
   if(enhancedScenes.has(index)){frame.append(enhancedScenes.get(index));return}
   const img=document.createElement('img');img.alt='';img.decoding='async';
   img.onerror=()=>{if(frame.isConnected){frame.remove();document.body.style.removeProperty('--scene-image')}};
   img.onload=()=>{
     if(!frame.isConnected)return;
     try{
       const enhanced=enhancePhoto(img);
       if(enhancedScenes.size>=5)enhancedScenes.delete(enhancedScenes.keys().next().value);
       enhancedScenes.set(index,enhanced);frame.replaceChildren(enhanced);
     }catch(e){/* Keep original image when enhancement is unavailable. */}
   };
   frame.append(img);img.src=a[index];
 };
 if(game.id==='life'&&index>=0&&index<15){
   const img=document.createElement('img');img.alt='';img.decoding='async';[img.width,img.height]=([[2008,783],[2003,785],[1997,787],[2017,780],[2005,784],[2004,785],[2004,785],[2004,785],[2004,785],[1755,896],[1755,896],[1755,896],[1755,896],[1755,896],[1774,887]])[index];
   const source='assets/a2/challenges/life-hd/life-'+String(index+1).padStart(2,'0')+'.webp';
   img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+source+'")')};
   img.onerror=()=>{if(!frame.isConnected)return;frame.replaceChildren();if(loadedScenes)render(loadedScenes);else sceneCache.then(render)};
   frame.append(img);img.src=source;return;
 }
 if(game.id==='messages'&&index>=0&&index<15){
   const img=document.createElement('img');img.alt='';img.decoding='async';[img.width,img.height]=([0,3].includes(index)?[1983,793]:[2006,784]);
   const source='assets/a2/challenges/messages-hd/messages-'+String(index+1).padStart(2,'0')+'.webp';
   img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+source+'")')};
   img.onerror=()=>{if(!frame.isConnected)return;frame.replaceChildren();if(loadedScenes)render(loadedScenes);else sceneCache.then(render)};
   frame.append(img);img.src=source;return;
 }
 if(game.id==='escape'&&index>=0&&index<15){
   const img=document.createElement('img');img.alt='';img.decoding='async';img.width=2006;img.height=784;
   const source='assets/a2/challenges/escape-hd/escape-'+String(index+1).padStart(2,'0')+'.webp';
   img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+source+'")')};
   img.onerror=()=>{if(!frame.isConnected)return;frame.replaceChildren();if(loadedScenes)render(loadedScenes);else sceneCache.then(render)};
   frame.append(img);img.src=source;return;
 }
 if(game.id==='work'&&index>=0&&index<15){
   const img=document.createElement('img');img.alt='';img.decoding='async';const sizes=[[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[1756,895],[1755,896],[1755,896],[1755,896],[1755,896]];[img.width,img.height]=sizes[index];
   const source='assets/a2/challenges/work-hd/work-'+String(index+1).padStart(2,'0')+'.webp';
   img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+source+'")')};
   img.onerror=()=>{if(!frame.isConnected)return;frame.replaceChildren();if(loadedScenes)render(loadedScenes);else sceneCache.then(render)};
   frame.append(img);img.src=source;return;
 }
 if(game.id==='mystery'&&index>=0&&index<15){
   const img=document.createElement('img');img.alt='';img.decoding='async';const sizes=[[1983,793],[1755,896],[1755,896],[1755,896],[1755,896],[1755,896],[1755,896],[1745,901],[1752,897],[1672,941],[1754,896],[1672,941],[1755,896],[1672,941],[1672,941]];[img.width,img.height]=sizes[index];
   const source='assets/a2/challenges/mystery-hd/mystery-'+String(index+1).padStart(2,'0')+'.webp';
   img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+source+'")')};
   img.onerror=()=>{if(!frame.isConnected)return;frame.replaceChildren();if(loadedScenes)render(loadedScenes);else sceneCache.then(render)};
   frame.append(img);img.src=source;return;
 }
 if(game.id==='apartment'&&index>=0&&index<15){
   const img=document.createElement('img');img.alt='';img.decoding='async';
   const sizes=[[2006,784],[1450,567],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[2006,784],[1777,885],[1781,883],[1921,819],[1755,896],[1755,896]];[img.width,img.height]=sizes[index];
   const source='assets/a2/challenges/apartment-hd/apartment-'+String(index+1).padStart(2,'0')+'.webp';
   img.onload=()=>{if(frame.isConnected)document.body.style.setProperty('--scene-image','url("'+source+'")')};
   img.onerror=()=>{if(!frame.isConnected)return;frame.replaceChildren();if(loadedScenes)render(loadedScenes);else sceneCache.then(render)};
   frame.append(img);img.src=source;return;
 }
 if(loadedScenes)render(loadedScenes);else sceneCache.then(render);
}
function draw(){document.documentElement.lang=lang;document.getElementById('back').textContent='← '+t(game?1:0);document.title=(game?loc(game.title):t(2))+' · Hallo Deutsch';app.replaceChildren();const hero=el('section','',app,'hero');el('div','A2 · HALLO DEUTSCH',hero,'tag');el('h1',game?loc(game.title):t(2),hero);el('p',game?loc(game.desc):t(3),hero);if(!game){const grid=el('nav','',app,'grid');games.forEach((g,i)=>{const a=el('a','',grid,'card');a.href='a2-game-'+g.id+'.html?v='+(g.id==='apartment'?'12':g.id==='mystery'?'16':g.id==='work'?'19':g.id==='escape'?'21':g.id==='messages'?'23':g.id==='life'?'26':'10');const art=el('div','',a,'cover photo-cover');const photo=document.createElement('img');photo.src='assets/a2/games/'+g.id+'-hd.avif';photo.alt='';photo.width=1200;photo.height=525;photo.decoding='async';photo.onerror=()=>{photo.remove();art.textContent=g.icon};art.append(photo);art.style.setProperty('--accent',g.accent);art.setAttribute('aria-hidden','true');const c=el('div','',a,'copy');el('span','0'+(i+1)+' · 15 '+t(5),c,'tag');el('h2',loc(g.title),c);el('p',loc(g.desc),c);el('strong',t(4)+' →',c)});return}const p=el('section','',app,'panel game-panel');if(done){el('h2',t(13),p);el('p',t(11)+': '+score+' / '+game.items.length,p,'result');const resultActions=el('div','',p,'challenge-actions');const review=el('button','← '+reviewLabels[lang],resultActions,'action previous-action');review.type='button';review.id='review';review.onclick=()=>moveTo(game.items.length-1);const b=el('button',t(10),resultActions,'action');b.type='button';b.id='replay';b.onclick=()=>{n=0;score=0;done=false;history=[];prepare();draw()};return}const status=el('div','',p,'challenge-status');el('p',t(12)+' '+(n+1)+' / '+game.items.length,status,'tag');const track=el('div','',status,'track');track.setAttribute('role','progressbar');track.setAttribute('aria-label',t(12));track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax','15');track.setAttribute('aria-valuenow',String(answeredCount()));el('span','',track).style.width=(answeredCount()/game.items.length*100)+'%';el('p',t(6),p,'muted challenge-instruction');const q=game.items[n];const question=el('h2',q[0],p,'challenge-question');question.lang='de';question.tabIndex=-1;showScene(p,n);const group=el('div','',p,'choices');options.forEach(v=>{const b=el('button',v,group);b.type='button';b.lang='de';b.disabled=chosen!==null;if(chosen!==null){if(v===q[1])b.classList.add('correct');else if(v===chosen)b.classList.add('wrong')}b.onclick=()=>{if(chosen!==null)return;chosen=v;history[n].chosen=v;score=history.reduce((sum,entry,i)=>sum+(entry&&entry.chosen===game.items[i][1]?1:0),0);draw();const explanation=app.querySelector('.answer-explanation summary');(explanation||document.getElementById('next')).focus()}});const f=el('p',chosen===null?'':chosen===q[1]?t(7):t(8)+' '+q[1],p,'feedback');f.setAttribute('role','status');if(chosen!==null&&chosen!==q[1]&&game.explanations?.[n]){
 const labels={en:['Why is this correct?','Hide explanation'],de:['Warum ist das richtig?','Erklärung ausblenden'],hi:['यह सही क्यों है?','व्याख्या छिपाएँ'],gu:['આ સાચું કેમ છે?','સમજૂતી છુપાવો']}[lang];
 const details=el('details','',p,'answer-explanation');details.open=explanationOpen;
 const summary=el('summary',labels[explanationOpen?1:0],details);
 const content=el('div','',details,'explanation-content');content.lang='en';
 el('h3','Explanation in English',content);
 el('p',game.explanations[n],content);
 details.addEventListener('toggle',()=>{if(!details.isConnected)return;explanationOpen=details.open;history[n].explanationOpen=details.open;summary.textContent=labels[details.open?1:0]});
}const actions=el('div','',p,'challenge-actions');const previous=el('button','← '+previousLabels[lang],actions,'action previous-action');previous.id='previous';previous.type='button';previous.disabled=n===0;previous.onclick=()=>{if(n>0)moveTo(n-1)};const b=el('button',t(9)+' →',actions,'action');b.id='next';b.type='button';b.disabled=chosen===null;b.onclick=()=>{if(chosen===null)return;if(n===game.items.length-1){const details=app.querySelector('.answer-explanation');if(details)history[n].explanationOpen=details.open;done=true;draw();app.querySelector('.panel').scrollIntoView({block:'nearest'})}else moveTo(n+1)}}sel.onchange=()=>{lang=sel.value;try{localStorage.setItem('hallo-deutsch-language',lang)}catch(e){}draw()};if(game)prepare();draw()})();