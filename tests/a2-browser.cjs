/* Optional real-browser smoke test. Run with Playwright installed and a local static server on port 8765. */
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true}),base='http://127.0.0.1:8765/';let visits=0;try{await require('./a2-verbs-layout.cjs')(browser,base);for(const width of [390,768,1440]){const page=await browser.newPage({viewport:{width,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));const go=async p=>{await page.goto(base+p);await page.waitForLoadState('domcontentloaded');visits++};await go('index.html#a2');assert.equal(await page.locator('#a2 .a1-choice-card').count(),6);
await go('a2-verbs.html?group=modal');await page.locator('#tableView').click();assert.equal(await page.locator('.verb-table tbody tr').count(),6);
await go('a2-grammar.html');assert.equal(await page.locator('.chapter-dashboard .chapter').count(),16);
assert.equal(await page.locator('.chapter-dashboard .chapter svg').count(),0);assert.deepEqual(await page.locator('.chapter-dashboard .grammar-cue').allTextContents(),["hat / ist","war / hatte","mich / sich","warten auf","wem? / wen?","wo? / wohin?","-e / -en","als / am","weil","dass","wenn","ob / wann","deshalb / trotzdem","könnte / würde","seit / vor","bitte / Danke"]);assert.equal(await page.locator('.chapter-dashboard .chapter .mission-name').count(),0);assert.equal(await page.locator('.chapter-dashboard .chapter').evaluateAll(cards=>cards.every((card,i)=>card.style.getPropertyValue('--h')==='207'&&(i===0||parseFloat(card.style.getPropertyValue('--l'))<parseFloat(cards[i-1].style.getPropertyValue('--l'))))),true);assert.equal(await page.locator('.chapter-dashboard .mission-description').count(),16);
assert.equal(await page.locator('.chapter-dashboard .grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),width===390?2:width===768?3:4);
for(let ch=1;ch<=16;ch++){await go('a2-grammar.html?chapter='+ch);assert.equal(await page.locator('.mission-nav a').count(),5);assert.equal(await page.locator('#learn-rules .panel').count(),3);for(let n=0;n<3;n++){await page.locator('#sentence-repair [data-correct="true"]').click();await page.locator('#sentence-repair [data-repair="next"]').click()}assert.equal(await page.locator('#sentence-repair .repair-finish').count(),1);}
await go('a2-grammar.html?chapter=1');await page.locator('#sentence-practice .sentence-tokens').last().locator('button').first().click();await page.locator('#sentence-practice .actions button').last().click();assert.equal(await page.locator('#sentence-practice .sentence-tokens').first().locator('button').count(),0);
await page.locator('#quiz [data-act="begin"]').click();for(let n=0;n<10;n++){await page.locator('#quiz [data-choice="0"]').click();await page.locator('#quiz [data-act="check"]').click();await page.locator('#quiz [data-act="next"]').click()}assert.equal(await page.locator('#quiz .score').innerText(),'10 / 10');await go('a2-grammar.html');assert.match(await page.locator('.chapter').first().innerText(),/Mastered/);
await go('a2-reader.html?chapter=1&p=1');assert.equal(await page.locator('.reader-row').count(),10);await page.locator('#reader-next').click();await page.waitForFunction(()=>new URL(location.href).searchParams.get('p')==='2');assert.equal(new URL(page.url()).searchParams.get('chapter'),'1');
await go('a2-vocabulary.html');assert.equal(await page.locator('#a2-chapter-grid a').count(),12);await page.locator('#a2-chapter-grid a').first().click();await page.waitForURL(/a2-vocabulary-practice/);assert.ok(await page.locator('#practice-app button').count()>=3);
for(const id of ['apartment','messages','life','work','mystery','escape']){await go('a2-game-'+id+'.html');assert.equal(await page.locator('.level-card').count(),4);await go('a2-game-'+id+'.html?level=1');assert.ok(await page.locator('.challenge-scene').count());await go('a2-game-extra.html?game='+id);assert.ok(await page.locator('.challenge-scene').count())}
await go('a2-exam-preparation.html?mode=home');assert.equal(await page.locator('.hub-module-card').count(),4);for(const [mode,count] of [['listen',10],['read',10],['writing',10],['speaking',10],['mock',5]]){await go('a2-exam-preparation.html?mode='+mode);const cards=page.locator('.exam-grid .exam-choice');assert.equal(await cards.count(),count);const bad=await cards.evaluateAll(els=>els.flatMap((card,i)=>['.choice-title','.choice-copy','.choice-action','.choice-number','.choice-badge'].flatMap(sel=>{const el=card.querySelector(sel);if(!el)return [i+':missing '+sel];const s=getComputedStyle(el);return s.color!=='rgb(255, 255, 255)'||s.opacity!=='1'?[i+':'+sel+':'+s.color]:[]})));assert.deepEqual(bad,[],mode+' '+width+'px card text must be white');assert.ok(await cards.evaluateAll(els=>els.every(el=>getComputedStyle(el).backgroundImage.includes('linear-gradient'))));}
await go('a2-exam-preparation.html?mode=read&set=1');await page.locator('.workspace-hero button.primary').click();await page.waitForSelector('.reading-pilot.is-pinned');const passage=page.locator('.reading-pilot-passage .reading-card'),questions=page.locator('.reading-pilot-questions');assert.match(await passage.innerText(),/Ein Café für die Nachbarschaft/);assert.match(await passage.innerText(),/die Aufgaben teilen können/);assert.equal(await questions.locator('.question').count(),5);assert.ok(await passage.evaluate(e=>e.scrollHeight<=e.clientHeight+1&&getComputedStyle(e).overflowY==='visible'));const before=await passage.boundingBox();await questions.evaluate(e=>e.scrollTop=e.scrollHeight);assert.ok(await questions.evaluate(e=>e.scrollTop>0));assert.equal((await passage.boundingBox()).y,before.y);await questions.locator('.question').last().locator('input').last().check();assert.match(await page.locator('#answer-progress').innerText(),/1 \/ 20/);assert.equal(await page.locator('.reading-pilot-toggle').count(),0);assert.equal(await page.locator('.reading-pilot-passage button').count(),0);assert.ok(await passage.isVisible());assert.equal(await questions.locator('input:checked').count(),1);await questions.evaluate(e=>e.scrollTop=0);assert.equal(await questions.evaluate(e=>e.scrollTop),0);assert.equal(await page.locator('.reading-pilot.is-pinned').count(),1);await page.locator('.part-nav button').nth(1).click();assert.equal(await page.locator('.reading-pilot').count(),1);await page.locator('.part-nav button').first().click();await page.waitForSelector('.reading-pilot.is-pinned');assert.equal(await questions.locator('input:checked').count(),1);// An unfinished reading exam must not hijack the main A2 menu or any module selector.
page.on('dialog',d=>d.accept());
await go('index.html#a2');await page.locator('#a2 a.a1-choice-card[href*="a2-exam-preparation"]').click();await page.waitForSelector('.hub-module-grid');assert.equal(await page.locator('.hub-module-card').count(),4);assert.equal(await page.locator('.reading-pilot').count(),0);
await go('a2-exam-preparation.html');assert.equal(await page.locator('.hub-module-card').count(),4);
for(const [mode,count] of [['listen',10],['read',10],['writing',10],['speaking',10],['mock',5]]){await go('a2-exam-preparation.html?mode='+mode);assert.equal(await page.locator('.exam-choice').count(),count);assert.equal(await page.locator('.reading-pilot').count(),0);}
await go('a2-exam-preparation.html?mode=landing');assert.equal(await page.locator('.landing-hero').count(),1);
await go('a2-exam-preparation.html?mode=guide');assert.equal(await page.locator('.skill-guide').count(),4);
await go('a2-exam-preparation.html?mode=read');await page.locator('.exam-choice').first().click();assert.equal(await page.locator('.reading-pilot').count(),0);await page.locator('.workspace-hero button.primary').click();await page.waitForSelector('.reading-pilot');assert.equal(await page.locator('.reading-pilot-questions input:checked').count(),0);assert.match(await page.locator('#answer-progress').innerText(),/^0 \/ 20/);
await go('a2-exam-preparation.html?mode=home');await go('a2-exam-preparation.html?mode=read&set=1');assert.equal(await page.locator('.reading-pilot').count(),0);await page.locator('.workspace-hero button.primary').click();await page.waitForSelector('.reading-pilot');assert.equal(await page.locator('.reading-pilot-questions input:checked').count(),0);
await page.evaluate(()=>localStorage.removeItem('hallo-a2-exam-session-v4'));await go('a2-exam-preparation.html?mode=read&set=2');await page.locator('.workspace-hero button.primary').click();assert.equal(await page.locator('.reading-pilot').count(),1);
// Speaking: deliberately invalid transcripts must not be accepted just because they contain topic words.
for(const set of (width===1440?Array.from({length:10},(_,i)=>i+1):[1])){
  await page.evaluate(()=>localStorage.removeItem('hallo-a2-exam-session-v4'));
  await go('a2-exam-preparation.html?mode=speaking&set='+set);
  // Deterministically validate the no-AI fallback on every device.
  await page.evaluate(()=>Object.defineProperty(window,'LanguageModel',{value:undefined,configurable:true}));
  await page.locator('.workspace-hero button.primary').click();
  assert.equal(await page.locator('.part-nav button').count(),3);
  assert.equal(await page.locator('.a2-speak-mic').count(),1);
  if(set===1){
    // Simulate a pending microphone permission request without accessing a
    // real device. A student cannot leave the recording part mid-capture.
    await page.evaluate(()=>{navigator.mediaDevices.getUserMedia=()=>new Promise(()=>{})});
    await page.locator('.a2-speak-controls .a2-speak-small').click();
    assert.ok(await page.locator('.a2-speak-stop').isEnabled());
    await page.locator('.part-nav button').nth(1).click();
    assert.equal(await page.locator('#a2-speaking-transcript-0').count(),1);
    await page.locator('#lang').selectOption('de');
    assert.equal(await page.locator('#lang').inputValue(),'en');
    await page.locator('.a2-speak-stop').click();
    assert.ok(await page.locator('.a2-speak-stop').isDisabled());
  }
  for(let part=0;part<3;part++){
    await page.locator('.part-nav button').nth(part).click();
    const input=page.locator('.a2-speak-transcript'),review=page.locator('.a2-speak-review');
    assert.equal(await review.isVisible(),false);
    assert.equal(await page.locator('.a2-speak-example').count(),0);
    const task=await page.evaluate(([i,p])=>window.A2Speaking.getTask(window.HALLO_A2_EXAM.speaking[i-1],p),[set,part]);
    {
      const wrong=part===0&&set===1?'hallo was machen so seien sie für Fragen super dann Wohnort Beruf Familie Vollzeit ist fest der nicht was was':task.criteria.map(c=>c.label).join(' ');
      await input.fill(wrong);await page.locator('.a2-speak-submit-button').click();
      assert.match(await review.locator('.a2-speak-outcome').innerText(),/Task not demonstrated/);
      assert.equal(await review.locator('.a2-speak-task-row.verified').count(),0);
      if(part>0){
        const points=review.locator('.a2-speak-point-review');
        assert.equal(await points.evaluate(el=>el.open),false);
        await points.locator('summary').click();
        assert.equal(await points.locator('.a2-speak-task-row').count(),4);
        assert.equal(await points.locator('.a2-speak-task-row.verified').count(),0);
      }
      assert.equal(await review.locator('.a2-speak-model').isVisible(),false);
      await review.locator('.a2-speak-example summary').click();assert.ok(await review.locator('.a2-speak-model').isVisible());
      assert.equal(await review.locator('.a2-speak-model .a2-speak-text').innerText(),task.model);
    }
    await input.fill(task.model);assert.equal(await review.isVisible(),false);
    await page.locator('.a2-speak-submit-button').click();
    assert.match(await review.locator('.a2-speak-outcome').innerText(),/Recognized valid practice answer/);
    if(part>0){assert.equal(await review.locator('.a2-speak-point-review').evaluate(el=>el.open),false);assert.equal(await review.locator('.a2-speak-point-review .a2-speak-task-row').count(),4);}
    assert.equal(await review.locator('.a2-speak-model').isVisible(),false);
    assert.equal(await review.getByText('Suggested corrected version',{exact:true}).count(),0);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Speaking UI exceeds viewport '+width);
  }
  await page.locator('#app .actions button').last().click();
  await page.waitForSelector('.a2-speak-result-part');assert.equal(await page.locator('.a2-speak-result-part').count(),3);
  assert.equal(await page.locator('.a2-speak-result-part .a2-speak-example[open]').count(),0);
}
// A2 exam attempts are ephemeral. Cover all forty module sets and five
// full mocks on desktop, plus each module on phone and tablet.
const urlFor=(kind,set)=>'a2-exam-preparation.html?mode='+kind+'&set='+set;
const key='hallo-a2-exam-session-v4';
const introStart=page.locator('.workspace-hero button.primary');
const partCard=page.locator('.part-card');
const assertIntro=async()=>{assert.equal(await partCard.count(),0);assert.ok(await introStart.isVisible());assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),null)};
const assertFresh=async(kind)=>{
  assert.match(await page.locator('#answer-progress').innerText(),/^0 \/ (20|2|3)\b/,kind+' starts empty');
  assert.equal(await page.locator('.part-nav button[aria-current="true"]').innerText(),'Part 1');
  assert.equal(await partCard.locator('input:checked').count(),0);
  assert.ok(await partCard.locator('select').evaluateAll(els=>els.every(el=>el.value==='')));
  assert.ok(await partCard.locator('textarea').evaluateAll(els=>els.every(el=>el.value==='')));
  assert.equal(await page.locator('.a2-speak-review:not([hidden]),.a2-speak-draft.is-submitted,.a2-speak-playback audio').count(),0);
  assert.equal(await page.locator('#timer').count(),kind==='mock'?1:0);
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),null);
};
const fillOne=async(kind)=>{
  if(kind==='writing'){await page.locator('#response').fill('Dies ist ein Testantworttext.')}
  else if(kind==='speaking'){
    await page.locator('.a2-speak-transcript').fill('Wo wohnen Sie?');
    await page.locator('.a2-speak-submit-button').click();
    assert.ok(await page.locator('.a2-speak-draft.is-submitted').isVisible());
  }else{
    const radio=partCard.locator('.question input[type=radio]').first();
    if(await radio.count())await radio.check();
    else await partCard.locator('.question select').first().selectOption({index:1});
  }
  assert.match(await page.locator('#answer-progress').innerText(),/^1 \/ (20|2|3)\b/);
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),null);
};
// Reproduce the user's old saved speaking response from the previous release.
await go(urlFor('speaking',1));
await page.evaluate(k=>{const item=window.HALLO_A2_EXAM.speaking[0];localStorage.setItem(k,JSON.stringify({view:'speaking',session:{mock:false,index:0,stage:0,stages:[{kind:'speaking',part:0,item,answers:{},transcripts:{0:'old saved answer'},completed:{0:true},submittedTexts:{0:'old saved answer'}}],finished:false,deadline:null}}))},key);
await page.reload();await assertIntro();await introStart.click();await assertFresh('speaking');
// Reload, Back, Forward and restoration from a browser-cached page all
// return to a brand-new intro, never an old result or live timer.
await fillOne('speaking');await page.reload();await assertIntro();await introStart.click();await assertFresh('speaking');
await fillOne('speaking');await page.goBack();await assertIntro();await page.goForward();await assertIntro();await introStart.click();await assertFresh('speaking');
await fillOne('speaking');await page.evaluate(()=>{window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}));window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))});await assertIntro();await introStart.click();await assertFresh('speaking');
await fillOne('speaking');await go('index.html#a2');await page.goBack();await assertIntro();await introStart.click();await assertFresh('speaking');
let freshCount=0;
for(const [kind,total] of [['read',10],['listen',10],['writing',10],['speaking',10],['mock',5]]){
  for(let set=1;set<=(width===1440?total:1);set++){
    await go(urlFor(kind,set));await assertIntro();
    if(kind!=='mock')await page.locator('.exam-info input[type=checkbox]').check();
    await introStart.click();assert.equal(await page.locator('#timer').count(),1);
    // Timed speaking stores the answer in this attempt but does not display a review.
    await fillOne(kind);
    // In-session navigation does NOT discard the current answers.
    await page.locator('.part-nav button').nth(1).click();await page.locator('.part-nav button').first().click();
    assert.match(await page.locator('#answer-progress').innerText(),/^1 \/ (20|2|3)\b/);
    if(kind==='mock'){
      await page.locator('#app .actions button').last().click();
      assert.equal(await page.locator('.part-type').innerText(),'Fünf kurze Ansagen oder Nachrichten');
    }
    await page.getByRole('button',{name:'← All modules',exact:true}).click();
    await page.waitForSelector('.hub-module-grid');assert.equal(await partCard.count(),0);
    await go(urlFor(kind,set));await assertIntro();
    if(kind!=='mock')assert.equal(await page.locator('.exam-info input[type=checkbox]').isChecked(),false);
    await introStart.click();await assertFresh(kind);freshCount++;
  }
}
console.log(width+'px: '+freshCount+' A2 exam sets confirmed fresh after exit; legacy data, reload, history navigation and cached-page return checked.');
assert.deepEqual(errors,[],width+'px browser errors');await page.close()}console.log('Browser smoke checks completed: '+visits+' page visits. Microphone and physical-device audio require separate testing.')}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
