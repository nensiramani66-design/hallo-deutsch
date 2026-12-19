const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path'),dir=path.resolve(__dirname,'..'),src=fs.readFileSync(path.join(dir,'a2-speaking.js'),'utf8'),data=fs.readFileSync(path.join(dir,'a2-exam-data.js'),'utf8');
class Element{
 constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.parent=null;this._text='';this._cls='';this.value='';this.attributes={};this.hidden=false;this.disabled=false;this.classList={add:(...a)=>{this.className=[...new Set([...this.className.split(/\s+/),...a])].join(' ')},remove:(...a)=>{this.className=this.className.split(/\s+/).filter(v=>!a.includes(v)).join(' ')},toggle:(name,on)=>{if(on)this.classList.add(name);else this.classList.remove(name)}}}
 set className(v){this._cls=v} get className(){return this._cls}
 set textContent(v){this._text=String(v??'');this.replaceChildren()} get textContent(){return this._text+this.children.map(c=>c.textContent).join('')}
 get isConnected(){return this.tagName==='ROOT'||!!this.parent?.isConnected}
 append(...nodes){nodes.forEach(n=>{n.parent=this;this.children.push(n)})}
 prepend(...nodes){nodes.forEach(n=>{n.parent=this});this.children.unshift(...nodes)}
 replaceChildren(...nodes){for(const c of this.children)c.parent=null;this.children=[];this.append(...nodes)}
 setAttribute(k,v){this.attributes[k]=v} focus(){}
 find(cls){return this.all(cls)[0]}
 all(cls){return [...(this.className.split(/\s+/).includes(cls)?[this]:[]),...this.children.flatMap(n=>n.all(cls))]}
 tags(tag){return [...(this.tagName===tag.toUpperCase()?[this]:[]),...this.children.flatMap(n=>n.tags(tag))]}
}
const document={createElement:t=>new Element(t),createElementNS:(_,t)=>new Element(t)};
let recorder,recognition,tracksStopped=0,blobCount=0,denyMic=false,confirmNew=true;
class MediaRecorder{
 static isTypeSupported(){return true}
 constructor(stream){this.stream=stream;this.state='inactive';this.mimeType='audio/webm';recorder=this}
 start(){this.state='recording'}
 stop(){this.state='inactive';this.ondataavailable?.({data:{size:4,type:'audio/webm'}});this.onstop?.()}
}
class SpeechRecognition{
 constructor(){recognition=this}
 start(){}
 stop(){this.onend?.()}
 abort(){this.onend?.()}
 emit(text){this.onresult?.({results:[Object.assign([{transcript:text}],{isFinal:true})]})}
}
const window={MediaRecorder,SpeechRecognition,confirm:()=>confirmNew};
const context=vm.createContext({window,document,MediaRecorder,SpeechRecognition,Blob,URL:{createObjectURL:()=>('blob:mock-'+(++blobCount)),revokeObjectURL:()=>{}},navigator:{mediaDevices:{getUserMedia:async()=>{if(denyMic)throw Error('Permission denied');return {getTracks:()=>[{stop(){tracksStopped++}}]}}}},setInterval,clearInterval,setTimeout,clearTimeout,console});
vm.runInContext(data,context);vm.runInContext(src,context);
const engine=window.A2Speaking,D=window.HALLO_A2_EXAM;
(async()=>{
 const root=new Element('ROOT');let saves=0,updates=0;
 const ctrl=engine.createController({getLang:()=> 'en',save:()=>saves++,progress:()=>updates++});
 const stage={item:D.speaking[0],answers:{},completed:{}};
 ctrl.mount(root,stage,0);
 const input=root.find('a2-speak-transcript'),submit=root.find('a2-speak-submit-button'),review=root.find('a2-speak-review');
 assert.ok(review.hidden);assert.ok(submit.disabled);assert.equal(review.tags('details').length,0);
 input.value='hallo was machen so seien sie für Fragen super dann Wohnort Beruf Familie Vollzeit ist fest der nicht was was';input.oninput();submit.onclick();
 assert.match(review.find('a2-speak-outcome').textContent,/Task not demonstrated/);assert.equal(review.all('verified').length,0);assert.equal(review.find('a2-speak-example').open,false);
 input.value='';input.oninput();assert.ok(review.hidden);
 await root.find('a2-speak-mic').onclick();assert.equal(recorder.state,'recording');assert.equal(recognition.lang,'de-DE');assert.ok(input.readOnly);
 recognition.emit('Wo Sie wohnen? Was machen Sie beruflich? Was machen Sie in Ihrer Freizeit? Wie groß ist Ihre Familie?');
 assert.match(input.value,/Wo Sie wohnen/);assert.match(stage.transcripts[0],/Familie/);
 root.find('a2-speak-stop').onclick();assert.equal(recorder.state,'inactive');assert.ok(!ctrl.isBusy());assert.ok(!input.readOnly);assert.ok(!submit.disabled);assert.ok(root.tags('audio').length);
 input.value=input.value.replace('Wo Sie wohnen','Wo wohnen Sie');input.oninput();submit.onclick();
 assert.equal(stage.completed[0],true);assert.ok(!review.hidden);assert.ok(review.textContent.includes('Example A2 answer'));assert.ok(review.textContent.includes('Wo wohnen Sie?'));assert.equal(review.find('a2-speak-example').open,false);assert.equal(review.find('a2-speak-example').tags('summary')[0].textContent,'See example answer →');
 const oldDisclosure=review.find('a2-speak-example');oldDisclosure.open=true;oldDisclosure.ontoggle();
 input.value+=' Noch eine Frage?';input.oninput();assert.ok(!stage.completed[0]);assert.ok(review.hidden);
 oldDisclosure.ontoggle(); // deferred browser event from a detached disclosure
 submit.onclick();assert.ok(stage.completed[0]);assert.equal(review.find('a2-speak-example').open,false);
 // Re-recording must never evaluate stale text against new audio.
 const oldText=input.value;confirmNew=false;
 await root.find('a2-speak-mic').onclick();assert.equal(input.value,oldText);assert.ok(stage.completed[0]);
 confirmNew=true;denyMic=true;
 await root.find('a2-speak-mic').onclick();assert.equal(input.value,oldText);assert.ok(stage.completed[0]);assert.ok(!ctrl.isBusy());
 denyMic=false;await root.find('a2-speak-mic').onclick();assert.equal(input.value,'');assert.equal(stage.transcripts[0],'');assert.ok(!stage.completed[0]);assert.equal(root.tags('audio').length,0);
 recognition.emit('Wo wohnen Sie? Was machen Sie beruflich? Was machen Sie gern in Ihrer Freizeit? Wie groß ist Ihre Familie?');root.find('a2-speak-stop').onclick();submit.onclick();assert.ok(stage.completed[0]);
 const timedRoot=new Element('ROOT');ctrl.mount(timedRoot,stage,1,{timed:true});const timedInput=timedRoot.find('a2-speak-transcript');timedInput.value='Ich stehe morgens um sieben Uhr auf.';timedInput.oninput();timedRoot.find('a2-speak-submit-button').onclick();assert.ok(stage.completed[1]);assert.ok(timedRoot.find('a2-speak-review').hidden);
 stage.transcripts[2]='Wollen wir am Samstag um 16 Uhr mit dem Bus zum See fahren?';
 ctrl.finalize(stage,false);assert.equal(Object.values(stage.completed).filter(Boolean).length,3);assert.equal(stage.speakingFrozen,true);
 const results=new Element('ROOT');for(let i=0;i<3;i++)ctrl.mount(results,stage,i,{results:true});
 assert.equal(results.all('a2-speak-review').length,3);assert.ok(results.all('a2-speak-review').every(r=>!r.hidden&&r.textContent.includes('Example A2 answer')));
 assert.match(results.textContent,/Wollen wir am Samstag um 16 Uhr/);assert.ok(saves&&updates&&tracksStopped);
 const migrated={item:D.speaking[0],answers:{},completed:{0:true},speakingVersion:1,submittedTexts:{0:'Wohnort Beruf Freizeit Familie'},transcripts:{0:'Wohnort Beruf Freizeit Familie'},speakingReviews:{0:{source:'local',corrected:'Wohnort Beruf Freizeit Familie',checks:[]}}};
 const migrationRoot=new Element('ROOT');ctrl.mount(migrationRoot,migrated,0);
 assert.equal(migrated.speakingVersion,3);assert.equal(migrated.completed[0],true);assert.equal(migrated.speakingReviews[0].verdict,'not demonstrated');assert.equal(migrated.transcripts[0],'Wohnort Beruf Freizeit Familie');
 ctrl.discard();console.log('PASS: recording/transcription/editing/submit, invalid answer rejection, closed example disclosure, timed feedback reveal, final results, saved-review migration, re-record cancellation, permission denial, stale draft clearing and disposal.');
})().catch(err=>{console.error(err);process.exit(1)});
