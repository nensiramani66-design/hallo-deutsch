const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path'),dir=path.resolve(__dirname,'..'),src=fs.readFileSync(path.join(dir,'a2-speaking.js'),'utf8'),data=fs.readFileSync(path.join(dir,'a2-exam-data.js'),'utf8');
const ctx=vm.createContext({window:{},console});vm.runInContext(data,ctx);vm.runInContext(src,ctx);
const engine=ctx.window.A2Speaking,D=ctx.window.HALLO_A2_EXAM;
const tasks=[...D.speaking,...D.mockSpeaking];
const check=(src,task,verdict,verified)=>{const r=engine.localReview(src,task);assert.equal(r.verdict,verdict,src+' -> '+JSON.stringify(r));if(verified!==undefined)assert.equal(r.checks.filter(c=>c.status==='verified').length,verified,src+' -> '+JSON.stringify(r));return r};
(async()=>{
 let count=0;for(const set of tasks)for(let i=0;i<3;i++){const task=engine.getTask(set,i);assert.equal(task.criteria.length,4);assert.ok(task.model.length>30);const r=check(task.model,task,'verified example');assert.ok(r.checks.every(c=>c.status==='verified'));assert.equal(r.corrected,'');assert.equal(r.errors.length,0);count++;}
 assert.equal(count,45);
 const q=engine.getTask(D.speaking[0],0);
 const screenshot='hallo was machen so seien sie für Fragen super dann Wohnort Beruf Familie Vollzeit ist fest der nicht was was';
 check(screenshot,q,'not demonstrated',0);
 for(const set of tasks){
   const t=engine.getTask(set,0);check(set.cards.join(' '),t,'not demonstrated',0);
   check('Hallo bla bla rot blau Tisch Kartoffel danke',t,'not demonstrated',0);
   const one=t.model.split('\n')[0];check(one,t,'partly demonstrated',1);
   check(t.model.replace(/[?\n]/g,' '),t,'verified example',4);
 }
 check('Wo lebst du? Was sind Sie von Beruf? Was machen Sie gern in Ihrer Freizeit? Hast du Kinder?',q,'verified example',4);
 check('wo leben sie was arbeiten sie welche hobbys haben sie haben sie kinder',q,'verified example',4);
 check('Wie viele Personen sind in Ihrer Familie?',q,'partly demonstrated',1);
 check('Wohnort? Beruf? Freizeit? Familie?',q,'not demonstrated',0);
 check('Heute haben Sie Kinder. Ich weiß wo wohnen Sie.',q,'not demonstrated',0);
 check('Hallo wo wohnen sie was sind sie von beruf was machen sie gern in ihrer freizeit wie groß ist ihre familie',q,'verified example',4);
 check('Ich wohne in Berlin. Ich arbeite im Büro. Ich spiele Fußball. Meine Familie ist groß.',q,'not demonstrated',0);
 check('Wo wohnen Sie? Wo wohnen Sie? Wo wohnen Sie? Wo wohnen Sie?',q,'partly demonstrated',1);
 check('Wie viel kostet das Ticket? Wann fährt der Zug?',q,'not demonstrated',0);
 const wrong=check('Wo Sie wohnen? Ich haben eine Wohnung.',q,'partly demonstrated',0);
 assert.ok(wrong.errors.some(e=>e.replacement==='Wo wohnen Sie'));assert.ok(wrong.errors.some(e=>e.replacement==='Ich habe'));assert.equal(wrong.corrected,'');
 const topic=engine.getTask(D.speaking[0],1);check('Morgen Arbeit Abend Wochenende',topic,'not demonstrated',0);
 check('Ich stehe morgens um sieben Uhr auf. Ich fahre zur Arbeit. Abends koche ich.',topic,'needs contextual review',0);
 const plan=engine.getTask(D.speaking[0],2);check('Ort Tag Uhrzeit Verkehrsmittel',plan,'not demonstrated',0);
 const conflict=engine.localReview('Wollen wir am Samstag um 14 Uhr zum See fahren? Ja, das passt.',plan);assert.ok(conflict.checks.find(c=>c.label==='Joint plan and time').detail.includes('overlaps'));
 const fakeAI={prompt:async()=>JSON.stringify({verdict:'appropriate',feedback:'All keywords mentioned.',checks:q.criteria.map(c=>({label:c.label,status:'fulfilled',evidence:c.label,feedback:'yes'})),errors:[]})};
 assert.equal((await engine.contextualReview(screenshot,q,fakeAI)).source,'local');
 const actual='Wo wohnen Sie? Was machen Sie beruflich? Was machen Sie gern in Ihrer Freizeit? Wie groß ist Ihre Familie?';
 const actualAI={prompt:async()=>JSON.stringify({verdict:'appropriate',feedback:'Four relevant questions.',checks:q.criteria.map((c,i)=>({label:c.label,status:'fulfilled',evidence:actual.split('? ')[i].replace(/\?$/,'')+'?',feedback:'Relevant question.'})),errors:[]})};
 const ai=await engine.contextualReview(actual,q,actualAI);assert.equal(ai.source,'ai');
 assert.equal((await engine.contextualReview(screenshot,q,{prompt:async()=>'{bad'})).source,'local');
 console.log('PASS: 45 task profiles + 15 sets with keyword-only, nonsense, one question and punctuation-free model tests; alternatives, duplicate questions, wrong word order, off-topic, monologue, calendar conflict and AI false-positive guard.');
})().catch(err=>{console.error(err);process.exit(1)});
