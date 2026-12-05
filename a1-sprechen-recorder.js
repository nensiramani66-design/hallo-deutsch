/* Recording-first Sprechen practice with editable speech transcripts and local review. */
(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  if (document.body.dataset.view !== 'exam' || params.get('module') !== 'sprechen') return;
  const set = Number(params.get('set'));
  const data = window.A1_MODULE_DATA?.sprechen?.[set - 1];
  const content = document.getElementById('exam-content');
  const footer = document.getElementById('bottom-actions');
  const oldStart = document.querySelector('.exam-hero .primary');
  const introduction = content?.querySelector('#part-1 .speak-card .example')?.textContent.trim();
  if (!data || !content || !footer || !oldStart || !introduction) return;

  const el = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const button = (className, text, action) => {
    const node = el('button', className, text);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  };
  const tasks = [
    {id:'intro',part:1,kind:'intro',thema:'Sich vorstellen',
      word:'Name · Alter · Land · Wohnort · Sprachen · Beruf · Hobby',
      instruction:'Introduce yourself in German. Include your name, age, country, city, languages, occupation and hobby. Speak naturally in short sentences.',
      example:introduction,reply:''},
    ...data.info.map(([thema,word,example,reply],i)=>({
      id:`info-${i+1}`,part:2,kind:'question',thema,word,
      example,reply
    })),
    ...data.requests.map(([thema,word,example,reply,picture],i)=>({
      id:`request-${i+1}`,part:3,kind:'request',thema,word,picture,
      instruction:'Make one polite request in German about the picture or situation. Then give a short reply as if another candidate had asked you.',
      example,reply
    }))
  ];
  const saved = new Map();
  const entries = new Map();
  let active = null;
  let pendingPermission = false;
  let started = false;
  let submitted = false;
  let remaining = 15 * 60;
  let examClock = null;

  const title = el('div','oral-session');
  title.innerHTML = '<div><span class="oral-kicker">HALLO DEUTSCH A1 · SPRECHEN PRACTICE</span><h2>Speak your answers</h2><p>Read the German Thema, then record what you would say.</p></div>';
  const timer = el('span','oral-clock','15:00');
  timer.setAttribute('role','timer');
  timer.setAttribute('aria-label','Practice time remaining');
  title.append(timer);

  const privacy = el('p','oral-privacy',
    'Your recordings stay in this tab. When supported, your browser converts speech to German text while you record; its speech service may process audio online. Review transcripts before checking grammar. No Hallo Deutsch API key or account is needed.');
  const progressBox = el('div','oral-progress-box');
  const progressText = el('strong','oral-progress-label','0 / 7 answers saved');
  const progress = el('progress','oral-progress');
  progress.max = tasks.length;
  progress.value = 0;
  progress.setAttribute('aria-label','Recorded answers saved');
  progressBox.append(progressText,progress);
  const stage = el('div','oral-stage');
  stage.id = 'oral-stage';
  stage.append(title,privacy,progressBox);

  const descriptions = {
    1:['Teil 1 · Sich vorstellen','Introduce yourself using the seven German prompts.'],
    2:['Teil 2 · Informationen','For each Wortkarte (keyword), ask one German question that fits the Thema (general topic). You do not need to say the theme title or every word in it. Then give a short possible reply to practise both roles.'],
    3:['Teil 3 · Bitten','Each picture card asks you to make a polite request.']
  };
  const parts = new Map();
  for (const [part, [name,help]] of Object.entries(descriptions)) {
    const section = el('section','oral-part');
    section.id = `sprechen-part-${part}`;
    const head = el('div','oral-part-header');
    head.append(el('h2','',name),el('p','',help));
    section.append(head);
    stage.append(section);
    parts.set(Number(part),section);
  }

  function setStatus(entry,message) { entry.status.textContent=message; }
  function updateProgress() {
    const count=tasks.filter(task=>saved.get(task.id)).length;
    const missing=tasks.length-count;
    progress.value=count;
    progressText.textContent=`${count} / ${tasks.length} answers saved`;
    submitButton.disabled=missing>0;
    submitButton.textContent='Submit all my speaking answers';
    finishEarlyButton.hidden=missing===0;
    submitStatus.textContent=missing>0
      ? `${missing} unanswered. You can record the remaining answers or finish now and review.`
      : 'All answers saved. You can submit your speaking exam.';
  }
  function clearRecording(entry) {
    if (entry.recognition) {try {entry.recognition.abort();} catch (_) {} entry.recognition=null;}
    entry.transcript='';entry.transcriptionMessage='';
    if (entry.url) URL.revokeObjectURL(entry.url);
    entry.url=null;
    entry.blob=null;
    saved.delete(entry.task.id);
    entry.preview.pause();
    entry.preview.removeAttribute('src');
    entry.preview.load();
    entry.preview.hidden=true;
    entry.download.hidden=true;
    entry.use.hidden=true;
    entry.again.hidden=true;
    entry.record.hidden=false;
    entry.record.disabled=false;
    entry.stop.hidden=true;
    entry.done.hidden=true;
    entry.transcriptPreview.hidden=true;
    entry.transcriptPreview.textContent='';
    updateProgress();
  }

  async function startRecording(entry) {
    if (submitted) return;
    if (active || pendingPermission) {setStatus(entry,'Finish the current recording first.');return;}
    if (!window.MediaRecorder || !navigator.mediaDevices?.getUserMedia) {
      setStatus(entry,'Microphone recording is not supported here. Try an updated Chrome, Edge, Firefox or Safari browser over HTTPS.');
      return;
    }
    if(entry.blob)clearRecording(entry);
    pendingPermission=true;
    setStatus(entry,'Waiting for microphone permission…');
    let stream;
    try {stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});}
    catch(error) {
      setStatus(entry,error?.name==='NotAllowedError'?'Microphone permission was denied. Allow microphone access in your browser to record.':'Could not open your microphone. Check that another app is not using it.');
      pendingPermission=false;return;
    }
    pendingPermission=false;
    if(submitted){stream.getTracks().forEach(track=>track.stop());return;}
    const supported=['audio/webm;codecs=opus','audio/mp4','audio/webm'].find(type=>MediaRecorder.isTypeSupported?.(type));
    let recorder;
    try {recorder=new MediaRecorder(stream,supported?{mimeType:supported}:undefined);}
    catch(error) {
      stream.getTracks().forEach(track=>track.stop());
      setStatus(entry,'Recording could not start with this audio format.');
      return;
    }
    const chunks=[];
    const startedAt=Date.now();
    const maxSeconds=entry.task.kind==='intro'?90:45;
    entry.record.hidden=true;
    entry.stop.hidden=false;
    entry.stop.disabled=false;
    entry.done.hidden=true;
    setStatus(entry,'Recording… 0 seconds');
    const session={entry,recorder,stream,interval:null};
    active=session;
    recorder.addEventListener('dataavailable',event=>{if(event.data?.size)chunks.push(event.data);});
    recorder.addEventListener('error',()=>setStatus(entry,'A recording error occurred. Please re-record.'));
    recorder.addEventListener('stop',()=>{
      if(entry.recognition){try{entry.recognition.stop();}catch(_){}entry.recognition=null;}
      clearInterval(session.interval);
      stream.getTracks().forEach(track=>track.stop());
      if(active===session)active=null;
      entry.stop.hidden=true;
      const blob=new Blob(chunks,{type:recorder.mimeType||'audio/webm'});
      if(!blob.size){
        entry.record.hidden=false;
        setStatus(entry,'No audio was captured. Please try again.');
        return;
      }
      entry.blob=blob;
      entry.url=URL.createObjectURL(blob);
      entry.preview.src=entry.url;
      entry.preview.hidden=false;
      const extension=blob.type.includes('mp4')?'m4a':'webm';
      entry.download.href=entry.url;
      entry.download.download=`hallo-deutsch-sprechen-${set}-${entry.task.id}.${extension}`;
      entry.download.hidden=false;
      entry.again.hidden=false;
      entry.use.hidden=false;
      entry.transcriptPreview.hidden=false;
      entry.transcriptPreview.textContent=entry.transcript
        ? `Heard: ${entry.transcript}`
        : 'No words transcribed. You can type or correct your words on the results page.';
      setStatus(entry,'Recording ready. Listen, save this answer or re-record it.');
    });
    try {recorder.start(250);}
    catch(error) {
      stream.getTracks().forEach(track=>track.stop());
      active=null;entry.record.hidden=false;entry.stop.hidden=true;
      setStatus(entry,'Recording failed to start. Please try again.');
      return;
    }
    // Web Speech processes sound only while the microphone is live. Recognition
    // results are provisional; the learner can fix them in the results page.
    const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(Recognition){
      try{
        const recognition=new Recognition();
        recognition.lang='de-DE';recognition.continuous=true;recognition.interimResults=true;
        entry.recognition=recognition;
        recognition.onresult=(event)=>{
          let settled='',interim='';
          for(let i=0;i<event.results.length;i++){
            const text=event.results[i][0]?.transcript||'';
            if(event.results[i].isFinal)settled+=(settled?' ':'')+text.trim();
            else interim+=(interim?' ':'')+text.trim();
          }
          entry.transcript=[settled,interim].filter(Boolean).join(' ').trim();
        };
        recognition.onerror=(event)=>{entry.transcriptionMessage=`Speech recognition unavailable (${event.error||'browser error'}). Type your transcript at review.`;};
        recognition.start();
      }catch(_){entry.recognition=null;entry.transcriptionMessage='Speech recognition unavailable. Type your words at review.';}
    }else{entry.transcriptionMessage='This browser cannot automatically transcribe. Type your words at review.';}
    session.interval=setInterval(()=>{
      const seconds=Math.floor((Date.now()-startedAt)/1000);
      setStatus(entry,`Recording… ${seconds} seconds (maximum ${maxSeconds})`);
      if(seconds>=maxSeconds && recorder.state==='recording')recorder.stop();
    },500);
  }
  function stopRecording(entry) {
    if(active?.entry===entry && active.recorder.state==='recording') {
      entry.stop.disabled=true;
      setStatus(entry,'Preparing your recording…');
      active.recorder.stop();
    }
  }
  function useRecording(entry) {
    if(!entry.blob || submitted)return;
    saved.set(entry.task.id,true);
    entry.use.hidden=true;
    entry.done.hidden=false;
    setStatus(entry,'Answer saved in this tab. You can still re-record it before submitting.');
    updateProgress();
  }
  function buildTask(task,number) {
    const card=el('article','oral-task');
    card.id=`oral-${task.id}`;
    const heading=el('div','oral-card-heading');
    heading.append(el('span','oral-number',`TASK ${String(number).padStart(2,'0')}`),el('span','oral-role',task.part===1?'INTRODUCTION':task.part===2?'ASK & ANSWER':'REQUEST & RESPOND'));
    card.append(heading);
    if(task.part!==2){
      card.append(el('span','oral-theme-label','THEMA'));
      const thema=el('h3','oral-theme',task.thema);thema.lang='de';card.append(thema);
    }else{
      card.classList.add('oral-info-card');
      card.append(el('span','oral-theme-label','WORTKARTE · KEYWORD'));
    }
    if(task.picture) {
      const picture=el('div','oral-picture',task.picture);
      picture.setAttribute('role','img');
      picture.setAttribute('aria-label',task.word);
      card.append(picture);
    }
    const keyword=el(task.part===2?'h4':'div','oral-keyword',task.word);keyword.lang='de';card.append(keyword);
    if(task.instruction)card.append(el('p','oral-instruction',task.instruction));
    const recorderBox=el('div','oral-recorder');
    const controls=el('div','oral-record-controls');
    const entry={task,blob:null,url:null,record:null,stop:null,again:null,use:null,preview:null,download:null,status:null,done:null,recognition:null,transcript:'',transcriptionMessage:'',transcriptPreview:null};
    entry.record=button('oral-record','🎙 Record my answer',()=>startRecording(entry));
    entry.stop=button('oral-stop','■ Stop recording',()=>stopRecording(entry));
    entry.stop.hidden=true;
    entry.again=button('oral-again','↻ Re-record',()=>startRecording(entry));
    entry.again.hidden=true;
    entry.use=button('oral-use','Use this answer',()=>useRecording(entry));
    entry.use.hidden=true;
    entry.done=el('strong','oral-saved','✓ Answer saved');entry.done.hidden=true;
    controls.append(entry.record,entry.stop,entry.again,entry.use,entry.done);
    entry.preview=el('audio','oral-playback');entry.preview.controls=true;entry.preview.preload='metadata';entry.preview.hidden=true;
    entry.download=el('a','oral-download','Download my audio');entry.download.hidden=true;
    entry.status=el('p','oral-record-status','Not recorded yet.');
    entry.status.setAttribute('role','status');
    entry.transcriptPreview=el('p','oral-transcript-preview');entry.transcriptPreview.hidden=true;
    recorderBox.append(controls,entry.preview,entry.download,entry.transcriptPreview,entry.status);
    card.append(recorderBox);
    entries.set(task.id,entry);
    return card;
  }
  const themeTranslations={
    'Essen und Trinken':'Food and drinks','Schule':'School','Deutschlernen':'Learning German',
    'Urlaub':'Holidays','Familie':'Family','Wohnen':'Housing','Möbel':'Furniture',
    'Beruf und Arbeit':'Jobs and work','Sport und Freizeit':'Sports and leisure',
    'Einkaufen':'Shopping','Wochenende':'Weekend','Freunde':'Friends'
  };
  let infoGroup=null, previousTheme=null;
  tasks.forEach((task,i)=>{
    const card=buildTask(task,i+1);
    if(task.part!==2){parts.get(task.part).append(card);return;}
    if(!infoGroup||previousTheme!==task.thema){
      infoGroup=el('section','oral-info-group');
      const themeHead=el('header','oral-info-theme');
      themeHead.append(el('span','oral-theme-label','THEMA · GENERAL TOPIC'));
      const themeTitle=el('h3','oral-theme',task.thema);themeTitle.lang='de';
      themeHead.append(themeTitle);
      if(themeTranslations[task.thema])themeHead.append(el('p','oral-info-translation',themeTranslations[task.thema]));
      infoGroup.append(themeHead);
      parts.get(2).append(infoGroup);
      previousTheme=task.thema;
    }
    infoGroup.append(card);
  });

  const submitStatus=el('p','oral-submit-status');
  submitStatus.setAttribute('role','status');
  const submitButton=button('primary oral-submit','Submit all my speaking answers',()=>submitAnswers(false));
  const finishEarlyButton=button('secondary oral-submit','Finish now & see results',()=>submitAnswers(true));
  footer.replaceChildren(submitStatus,submitButton,finishEarlyButton);
  updateProgress();
  content.replaceChildren(stage);
  content.hidden=true;
  footer.hidden=true;

  // Clone to detach the previous practice player's Start handler and timer.
  const replacement=oldStart.cloneNode(true);
  replacement.textContent='Start speaking exam';
  oldStart.replaceWith(replacement);
  replacement.addEventListener('click',()=>{
    if(started)return;
    started=true;
    window.HalloExamExit?.start();
    content.hidden=false;
    footer.hidden=false;
    document.querySelector('.exam-hero').hidden=true;
    document.querySelector('.exam-info').hidden=true;
    const deadline=Date.now()+remaining*1000;
    examClock=setInterval(()=>{
      remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));
      const minutes=String(Math.floor(remaining/60)).padStart(2,'0');
      const seconds=String(remaining%60).padStart(2,'0');
      timer.textContent=`${minutes}:${seconds}`;
      if(remaining===0){
        clearInterval(examClock);
        submitStatus.textContent='The 15-minute practice time has ended. You can finish and review your recordings.';
      }
    },1000);
  });

  function submitAnswers(allowPartial) {
    if(submitted)return;
    if(active || pendingPermission){
      submitStatus.textContent='Please stop your current recording before finishing.';
      return;
    }
    const missing=tasks.filter(task=>!saved.get(task.id));
    if(missing.length && !allowPartial){
      submitStatus.textContent=`You still have ${missing.length} unanswered. Choose “Finish now & see results” to review without completing them.`;
      entries.get(missing[0].id).record.closest('.oral-task').scrollIntoView({behavior:'smooth',block:'center'});
      return;
    }
    submitted=true;
    window.HalloExamExit?.finish();
    clearInterval(examClock);
    const results=el('section','oral-results');
    results.id='oral-results';
    const answered=tasks.length-missing.length;
    results.append(el('span','oral-kicker','YOUR SPRECHEN REVIEW'),el('h2','','Your speaking practice results'));
    results.append(el('p','oral-result-count',`${answered} of ${tasks.length} answers recorded · ${missing.length} not answered`));
    results.append(el('p','', 'The German check starts automatically. Edit any misheard words in your transcript, then select “Check my German” to update the corrections. Use the separate answer key to review all question cards after submission.'));
    results.append(el('p','oral-privacy','Recording files and transcripts disappear when you leave or refresh. Download your audio if you want to keep it. This is practice feedback, not an official Goethe score.'));
    const reviewControls=el('div','oral-review-controls');
    const reviewButton=button('primary oral-review-all','Check my German',()=>reviewAll());
    const reviewStatus=el('p','oral-review-status');reviewStatus.setAttribute('role','status');
    reviewControls.append(reviewButton,reviewStatus);results.append(reviewControls);
    const editableReviews=[];
    const cardTasks=tasks.filter(t=>t.part!==1);
    const marks=new Map(cardTasks.filter(t=>!saved.get(t.id)).map(t=>[t.id,0]));
    const scorePanel=el('div','oral-review-controls');
    scorePanel.append(el('strong','','Practice marks · Teil 2 and Teil 3'));
    const scoreText=el('p','oral-result-count');scoreText.setAttribute('role','status');
    scorePanel.append(scoreText,el('p','oral-feedback-hint','Each card: 1 point for task fulfilment and 1 for understandable German expression. Transcript-only practice marks, not an official Goethe score. Task 1 is excluded to preserve its existing assessment.'));
    results.append(scorePanel);
    function refreshMarks(){
      const graded=cardTasks.filter(t=>Number.isFinite(marks.get(t.id)));
      const points=graded.reduce((sum,t)=>sum+marks.get(t.id),0);
      const pending=cardTasks.length-graded.length;
      scoreText.textContent=pending
        ? points+' / '+(graded.length*2)+' assessed points · '+pending+' card(s) not graded · Maximum '+(cardTasks.length*2)
        : points+' / '+(cardTasks.length*2)+' points · '+Math.round(points/(cardTasks.length*2)*100)+'%';
    }
    refreshMarks();
    const key=el('section','oral-review-card');key.hidden=true;key.id='oral-answer-key';
    key.style.display='none';
    key.append(el('h3','','All questions and possible A1 answers'),el('p','','These are examples, not the only accepted answers. They do not affect your marks.'));
    const keyButton=button('secondary','See all questions and model answers',()=>{
      key.hidden=!key.hidden;key.style.display=key.hidden?'none':'';
      keyButton.textContent=key.hidden?'See all questions and model answers':'Hide questions and model answers';
      keyButton.setAttribute('aria-expanded',String(!key.hidden));
      if(!key.hidden)key.scrollIntoView({behavior:'smooth',block:'start'});
    });
    keyButton.setAttribute('aria-expanded','false');keyButton.setAttribute('aria-controls',key.id);
    scorePanel.append(keyButton);
    for(const [i,task] of tasks.entries()){
      const entry=entries.get(task.id);
      const card=el('article','oral-review-card');
      card.append(el('span','oral-number',`TASK ${String(i+1).padStart(2,'0')} · TEIL ${task.part}`));
      const heading=el('h3','',task.thema+' · '+task.word);heading.lang='de';card.append(heading);
      if(saved.get(task.id)){
        card.append(el('strong','oral-play-title','Your saved recording'));
        const playback=el('audio','oral-playback');playback.controls=true;playback.src=entry.url;card.append(playback);
        const link=el('a','oral-download','Download this recording');link.href=entry.url;link.download=entry.download.download;card.append(link);
        const transcriptPanel=el('div','oral-feedback-panel oral-panel-transcript');
        transcriptPanel.append(el('strong','','1 · Your spoken German'));
        const field=el('textarea','oral-transcript-field');
        field.lang='de';field.rows=3;field.value=entry.transcript;
        field.placeholder='Your German transcript will appear here. If it is blank, type what you said.';
        field.setAttribute('aria-label',`Your German transcript for task ${i+1}`);
        transcriptPanel.append(field);
        transcriptPanel.append(el('p','oral-feedback-hint',entry.transcript
          ? 'Automatic transcript — please correct any misheard words.'
          : (entry.transcriptionMessage||'Nothing was transcribed. Type what you said to receive feedback.')));
        card.append(transcriptPanel);
        const mistakes=el('div','oral-feedback-panel');
        mistakes.style.background='#fff1f1';mistakes.style.border='1px solid #e6baba';
        mistakes.append(el('strong','','2 · Mistakes in your answer'));
        const marked=el('p','');marked.lang='de';marked.style.overflowWrap='anywhere';
        const explanations=el('ul','');explanations.style.paddingInlineStart='1.3em';
        mistakes.append(marked,explanations);card.append(mistakes);
        const correctedPanel=el('div','oral-feedback-panel oral-panel-corrected');
        correctedPanel.append(el('strong','','3 · Your corrected German — suggested revision'));
        const correction=el('p','oral-correction-text','Check my German to review this answer.');
        const notes=el('p','oral-feedback-hint');
        correctedPanel.append(correction,notes);card.append(correctedPanel);
        const taskPanel=el('div','oral-feedback-panel');
        taskPanel.append(el('strong','','4 · Task completion'));
        const taskFeedback=el('p','oral-feedback-hint','Check your German to review task completion.');
        taskPanel.append(taskFeedback);card.append(taskPanel);
        const markLabel=el('p','oral-result-count');
        if(task.part!==1){markLabel.textContent='Marks: pending review';taskPanel.append(markLabel);
          field.addEventListener('input',()=>{marks.delete(task.id);markLabel.textContent='Marks: recheck edited transcript';refreshMarks();});}
        editableReviews.push({task,field,correction,notes,marked,explanations,taskFeedback,markLabel});
      }else{
        card.append(el('p','oral-skipped',task.part===1?'Not answered — you can still review the model answer below.':'Not answered · 0 / 2 points. Model answer available in the separate answer key.'));
      }
      const details=el('details','oral-model');details.open=true;
      details.append(el('summary','',saved.get(task.id)?'5 · A1 example (not your personal answer)':'A1 example'));
      const inner=el('div','oral-model-body');
      inner.append(el('strong','','Example sentence'));
      const answer=el('p','oral-german-example',task.example);answer.lang='de';inner.append(answer);
      if(task.reply){
        inner.append(el('strong','','Possible partner response'));
        const response=el('p','oral-german-example',task.reply);response.lang='de';inner.append(response);
      }
      details.append(inner);
      if(task.part===1)card.append(details);
      else {
        const solution=el('article','oral-feedback-panel');
        solution.append(el('strong','', 'Task '+String(i+1).padStart(2,'0')+' · '+task.thema+' · '+task.word),inner);
        key.append(solution);
      }
      results.append(card);
    }
    results.append(key);
    if(!editableReviews.length){reviewButton.disabled=true;reviewStatus.textContent='There are no recorded answers to check.';}
    function renderReview(item,result,spoken){
      item.marked.replaceChildren();item.explanations.replaceChildren();
      const errors=result.errors||[];
      const ranges=[];
      for(const error of errors){
        const original=error.original;
        if(!original)continue;
        let start=0;
        while((start=spoken.toLocaleLowerCase('de').indexOf(original.toLocaleLowerCase('de'),start))!==-1){
          ranges.push({start,end:start+original.length});start+=original.length;
        }
        const li=el('li','');
        const bad=el('strong','',original);bad.style.color='#b42318';
        li.append(bad,document.createTextNode(' → '+error.replacement+' — '+error.explanation));
        item.explanations.append(li);
      }
      let pos=0;
      for(const range of ranges.sort((a,b)=>a.start-b.start||b.end-a.end)){
        if(range.start<pos)continue;
        item.marked.append(document.createTextNode(spoken.slice(pos,range.start)));
        const mark=el('strong','',spoken.slice(range.start,range.end));
        mark.style.color='#b42318';item.marked.append(mark);pos=range.end;
      }
      item.marked.append(document.createTextNode(spoken.slice(pos)));
      if(!errors.length)item.explanations.append(el('li','','No specific error identified by this checker. This is not a guarantee of correctness.'));
      item.correction.textContent=result.complete||errors.length?result.corrected:'No reliable corrected sentence available. Please verify the transcript and use the A1 example.';
      item.notes.textContent=result.note;
      item.taskFeedback.textContent=result.taskFeedback||'Task completion has not been evaluated.';
      if(item.task.part!==1){
        if(Number.isFinite(result.points)){marks.set(item.task.id,result.points);item.markLabel.textContent='Marks: '+result.points+' / 2';}
        else {marks.delete(item.task.id);item.markLabel.textContent='Marks: not graded — contextual evaluation needed';}
        refreshMarks();
      }
    }
    async function reviewAll(){
      if(reviewButton.disabled)return;
      const feedback=window.A1_SPEAK_FEEDBACK;
      if(!feedback){reviewStatus.textContent='The feedback checker did not load. Please refresh and try again.';return;}
      reviewButton.disabled=true;
      let model=null;let reviewed=0;let withoutTranscript=0;
      // Show an honest limited correction immediately, even if a device AI
      // model needs downloading or is unavailable.
      for(const item of editableReviews){
        const spoken=item.field.value.trim();
        if(!spoken)continue;
        const basic=item.task.part===1?feedback.basicReview(spoken):await feedback.reviewCard(spoken,item.task,null);
        renderReview(item,basic,spoken);
      }
      reviewStatus.textContent='Limited checks ready. Looking for contextual on-device AI…';
      try{
        model=await feedback.createModel();
        for(const item of editableReviews){
          const spoken=item.field.value.trim();
          if(!spoken){
            withoutTranscript++;
            if(item.task.part!==1){marks.delete(item.task.id);item.markLabel.textContent='Marks: not graded — transcript missing';refreshMarks();}
            item.correction.textContent='Transcript missing — type the words you said and run the check again.';
            item.notes.textContent='Your recording was saved, but the browser could not hear its text.';
            continue;
          }
          reviewed++;
          if(model)reviewStatus.textContent=`On-device AI: reviewing ${reviewed} of ${editableReviews.length}…`;
          const result=await (item.task.part===1?feedback.review(spoken,item.task,model):feedback.reviewCard(spoken,item.task,model));
          renderReview(item,result,spoken);
        }
        reviewStatus.textContent=(model?'On-device AI review complete. ':'Limited offline suggestions only; contextual AI correction is unavailable on this device. ')
          + `${reviewed} checked, ${withoutTranscript} need a transcript. Edit any text and check again if needed.`;
      }catch(error){reviewStatus.textContent='The checker stopped unexpectedly. Please try again.';}
      finally{try{model?.destroy?.();}catch(_){}reviewButton.disabled=false;}
    }
    const actions=el('div','oral-final-actions');
    const again=el('a','secondary','Try this exam again');
    again.href=`a1-module-practice.html?module=sprechen&set=${set}`;
    const all=el('a','primary','Choose another speaking exam');
    all.href='a1-module-preparations.html?module=sprechen';
    actions.append(again,all);results.append(actions);
    stage.hidden=true;footer.hidden=true;
    content.append(results);
    results.scrollIntoView({behavior:'smooth',block:'start'});
    // Submission itself begins the personalized review; the button above lets
    // learners run it again after fixing any misheard transcript words.
    if(editableReviews.length)void reviewAll();
  }
  window.addEventListener('pagehide',()=>{
    clearInterval(examClock);
    if(active){if(active.recorder.state==='recording')active.recorder.stop();active.stream.getTracks().forEach(track=>track.stop());}
    for(const entry of entries.values())if(entry.url)URL.revokeObjectURL(entry.url);
  },{once:true});
})();
