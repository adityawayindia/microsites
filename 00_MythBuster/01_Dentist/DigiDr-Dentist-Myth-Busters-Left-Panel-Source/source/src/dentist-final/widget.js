/* Build-time constants: MYTHS, SCENE_COPY, STYLE, SCENE_CSS, sceneFor(), logoTooth(), FONT_URL. */
(() => {
  const TAG = 'digidr-dentist-myths';
  if (customElements.get(TAG)) return;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paths = {
    heart:'<path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.5a5.5 5.5 0 0 0 0-7.8Z"/>',
    spark:'<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    book:'<path d="M12 5C8 2 4 3 3 4v15c3-2 6-1 9 1 3-2 6-3 9-1V4c-3-2-6-1-9 1Z"/><path d="M12 5v15"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    pause:'<path d="M8 5v14M16 5v14"/>',
    play:'<path d="m8 4 12 8-12 8V4Z"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shield:'<path d="M12 3c3 3 6 3 8 4v6c0 4-4 7-8 9-4-2-8-5-8-9V7c2-1 5-1 8-4Z"/><path d="m8 12 3 3 5-5"/>',
    chat:'<path d="M21 11a9 9 0 0 1-9 9 11 11 0 0 1-4-1l-5 2 2-5a9 9 0 1 1 16-5Z"/><path d="M8 10h8M8 14h5"/>',
    replay:'<path d="M4 10a8 8 0 1 1 1 8M4 4v6h6"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
  const ids = new Set(MYTHS.map(m => m.id));
  if ('FontFace' in window && !Array.from(document.fonts).some(f => f.family === 'DigiDr General')) {
    const face = new FontFace('DigiDr General', `url(${FONT_URL})`, {weight:'600',style:'normal',display:'swap'});
    face.load().then(f => document.fonts.add(f)).catch(() => {});
  }

  if ('FontFace' in window && !Array.from(document.fonts).some(f => f.family === 'DigiDr Display')) {
    const face = new FontFace('DigiDr Display', `url(${DISPLAY_FONT_URL})`, {weight:'100 900',style:'normal',display:'swap'});
    face.load().then(f => document.fonts.add(f)).catch(() => {});
  }

  class DentistMyths extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      this.index = 0; this.face = 'myth'; this.busy = false; this._transport = null;
      this.activeTab='top'; this.mineSignature=''; this.pendingReplies=new Set();
      this.transportCandidate=null; this.liveRequested=false; this.liveStatus='local'; this.serviceState={ownTickets:[],communityCandidates:[],admin:{allowed:false}}; this.connectionError=''; this.browseSort='featured';
      this.storeKey = ''; this.local = {votes:[],seen:[],suggestions:[],paused:null};
      this.remoteVotes = {}; this.remoteVoted = [];
      this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.cleanups = []; this.animations = new Set(); this.pendingVotes = new Set();
    }
    connectedCallback() {
      this.dataset.build = 'dentist-left-invitation-v3';
      this.liveRequested=this.getAttribute('mode')==='live'||Boolean(this._transport); this.liveStatus=this._transport?'ready':this.liveRequested?'loading':'local';
      if (this.shadowRoot.querySelector('.widget')) { if(this._onMotion)this.reduceMotion.addEventListener('change',this._onMotion);this.paused=this.reduceMotion.matches||this.local.paused===true;this.applyMotion();this.startLogoShow();return; }
      this.storeKey = 'digidr-dentist-myth-deck:v1:' + (this.getAttribute('storage-key') || 'default');
      try {
        const saved = JSON.parse(localStorage.getItem(this.storeKey));
        if (saved && typeof saved === 'object') {
          this.local.votes = [...new Set((Array.isArray(saved.votes) ? saved.votes : []).filter(id => ids.has(id)))];
          this.local.seen = [...new Set((Array.isArray(saved.seen) ? saved.seen : []).filter(id => ids.has(id)))];
          this.local.paused = typeof saved.paused === 'boolean' ? saved.paused : null;
          this.local.suggestions = (Array.isArray(saved.suggestions) ? saved.suggestions : []).filter(s => s && typeof s.claim === 'string' && typeof s.id === 'string').slice(0,100).map(s => ({id:s.id,claim:s.claim.slice(0,240),kind:s.kind === 'community' ? 'community' : 'doctor',createdAt:String(s.createdAt || ''),delivery:s.delivery==='submitted'?'submitted':'local',serverId:typeof s.serverId==='string'?s.serverId:null}));
        }
      } catch (_) {}
      this.paused = this.reduceMotion.matches || this.local.paused === true;
      this.shadowRoot.innerHTML = `<style>${STYLE}\n${SCENE_CSS}</style>
      <section class="widget" aria-label="DigiDr Dental Myth Busters">
        <div class="main-layout">
          <div class="intro">
            <p class="eyebrow">The dentist edition <span aria-hidden="true">·</span> By DigiDr</p>
            <div class="identity" aria-label="Myth Busters">
              <button type="button" class="logo-tile" data-action="mascot" aria-label="Animate the tooth character" title="Tap the tooth to celebrate"><span aria-hidden="true">${logoTooth()}</span></button>
              <button type="button" class="wordmark" data-action="replay" aria-label="Replay the Myth Busters celebration" title="Replay the celebration"><span class="wordmark-check" aria-hidden="true">${icon('check')}</span><span class="myth-word" aria-hidden="true">MYTH</span><span class="busters" aria-hidden="true">${'BUSTERS'.split('').map(x=>`<span>${x}</span>`).join('')}</span></button>
            </div>
            <div class="connection-status" role="status" hidden></div>

            <h1>11 dental myths.<span>Big surprises.</span></h1>
            <p class="intro-description">Things you’ve heard. Answers worth knowing.<br> Pick a myth. See what the evidence says.</p>
            <div class="mini-instruction"><span>${icon('clock')}No timer. Your pace.</span><span>${icon('book')}Short answers. Trusted sources.</span></div>
          </div>
          <section class="deck" aria-label="Dental myth collections">
            <div class="deck-heading deck-tab-header"><div class="collection-tabs" role="tablist" aria-label="Choose your myth collection"><button type="button" id="tab-top" role="tab" data-action="collection" data-tab="top" aria-controls="panel-top" aria-selected="true" tabindex="0">Top <span class="tab-count">11</span></button><button type="button" id="tab-mine" role="tab" data-action="collection" data-tab="mine" aria-controls="panel-mine" aria-selected="false" tabindex="-1" hidden>Mine <span class="tab-count" data-mine-count>0</span></button></div><button class="browse" type="button" data-action="browse" data-top-browse>${icon('grid')}Show all 11</button></div>
            <section id="panel-top" class="top-panel" role="tabpanel" aria-labelledby="tab-top">
            <div class="stack"><article class="myth-card" tabindex="0" aria-roledescription="slide" aria-label="Myth 1 of 11"><div class="card-top"></div><div class="card-face"></div></article></div>
            <div class="deck-controls"><button type="button" class="nav-control" data-action="prev">Previous</button><span class="deck-position"></span><button type="button" class="nav-control" data-action="next">Next myth</button></div>
            <nav class="rail" aria-label="Choose a myth">${MYTHS.map((m,i)=>`<button type="button" data-action="jump" data-index="${i}" aria-label="Myth ${i+1}: ${esc(m.category)}">${String(i+1).padStart(2,'0')}</button>`).join('')}</nav>
            <p class="swipe-hint">Swipe a card or choose a number. No rush.</p>
            </section>
            <section id="panel-mine" class="mine-panel" role="tabpanel" aria-labelledby="tab-mine" tabindex="0" hidden><div class="mine-content"></div></section>
          </section>
          <section class="add-section add-invitation" aria-labelledby="add-title"><div class="question-tile" aria-hidden="true">?</div><div class="add-copy"><h2 id="add-title">Heard a myth we haven’t busted?</h2><p>Add your question. Find it under Mine.</p></div><button class="add-myth-button" type="button" data-action="add">Add your myth ${icon('plus')}</button></section>
        </div>
        <footer class="widget-footer"><span class="footer-education">${icon('book')}General dental education. A starting point for your next conversation.</span><button type="button" class="motion-control" data-action="motion" aria-pressed="false"></button><button type="button" data-action="about">About the answers</button><button type="button" data-action="community">Community topics</button><a class="review-link" href="/review.html" hidden>Review tools</a></footer>
        <p class="preview-label">Interactive preview · Votes and saved myths stay on this device. No community totals or doctor replies are simulated.</p>
        <div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-live></div>
        <div class="toast" role="status" hidden></div>
        <dialog class="modal" aria-labelledby="modal-title"><div class="modal-inner"></div></dialog>
      </section>`;
      this.bind(); this.renderCard(); this.updateProgress(); this.applyMotion(); this.renderConnection();
      this.startLogoShow();
      const onMotion = e => { this.paused = e.matches || this.local.paused === true; this.applyMotion(); };
      this._onMotion=onMotion;this.reduceMotion.addEventListener('change', onMotion);
      this.cleanups.push(() => this.reduceMotion.removeEventListener('change',onMotion));
    }
    disconnectedCallback() { this.animations.forEach(a=>{try{a.finish();}catch(_){a.cancel();}});clearTimeout(this.entranceTimer);clearInterval(this.celebrationTimer);clearTimeout(this.toastTimer);this.cleanups.forEach(fn => fn()); }
    startLogoShow(){
      clearTimeout(this.entranceTimer);clearInterval(this.celebrationTimer);
      this.entranceTimer=setTimeout(()=>this.burstLogo(),900);
      this.celebrationTimer=setInterval(()=>{const r=this.$('.identity').getBoundingClientRect();if(document.visibilityState==='visible'&&r.bottom>0&&r.top<window.innerHeight)this.burstLogo();},14000);
    }
    $(selector) { return this.shadowRoot.querySelector(selector); }
    save() { try { localStorage.setItem(this.storeKey, JSON.stringify(this.local)); return true; } catch (_) { return false; } }
    announce(message) { this.$('[data-live]').textContent = message; }
    notify(message) { const el=this.$('.toast');el.textContent=message;el.hidden=false;clearTimeout(this.toastTimer);this.toastTimer=setTimeout(()=>{el.hidden=true;},4200); }
    bind() {
      this.shadowRoot.addEventListener('click', e => {
        const el=e.target.closest('[data-action]'); if(!el || el.disabled) return;
        const action=el.dataset.action;
        if(action==='next') this.go(this.index+1);
        else if(action==='prev') this.go(this.index-1);
        else if(action==='jump') { this.closeModal();this.go(Number(el.dataset.index),true); }
        else if(action==='reveal') this.reveal();
        else if(action==='back') this.swapFace('myth');
        else if(action==='vote') this.vote(el);
        else if(action==='motion') { this.paused=!this.paused;this.local.paused=this.paused;this.save();this.applyMotion();if(!this.paused)this.burstLogo(); }
        else if(action==='mascot') { if(this.reduceMotion.matches){this.notify('Your device has reduced motion enabled. The tooth stays still.');}else{if(this.paused){this.paused=false;this.local.paused=false;this.save();this.applyMotion();}this.burstLogo();} }
        else if(action==='scene-replay') this.replayScene();
        else if(action==='replay') { if(this.reduceMotion.matches || this.paused) this.notify('Motion is paused. Resume it to replay the burst.');else this.burstLogo(); }
        else if(action==='browse') this.openBrowse();
        else if(action==='add') this.openForm();
        else if(action==='saved') this.openSaved();
        else if(action==='collection') this.selectTab(el.dataset.tab);
        else if(action==='about') this.openAbout();
        else if(action==='close') this.closeModal();
        else if(action==='copy') this.copySuggestion(el.dataset.id);
        else if(action==='delete') this.deleteSuggestion(el.dataset.id);
        else if(action==='retry') this.retryConnection();
        else if(action==='refresh-inbox') this.refreshInbox();
        else if(action==='browse-sort'){this.browseSort=el.dataset.sort;this.openBrowse();}
        else if(action==='community') this.openCommunity();
        else if(action==='community-vote') this.voteCommunity(el);
        else if(action==='community-answer') this.openCommunityAnswer(el.dataset.id);
      });
      this.$('.collection-tabs').addEventListener('keydown',e=>{
        const tabs=[...this.shadowRoot.querySelectorAll('.collection-tabs [role="tab"]')].filter(t=>!t.hidden);
        const current=tabs.indexOf(e.target);if(current<0)return;let next;
        if(e.key==='ArrowRight')next=(current+1)%tabs.length;
        else if(e.key==='ArrowLeft')next=(current-1+tabs.length)%tabs.length;
        else if(e.key==='Home')next=0;
        else if(e.key==='End')next=tabs.length-1;
        else if(e.key==='Enter'||e.key===' '){e.preventDefault();this.selectTab(e.target.dataset.tab);return;}
        else return;
        e.preventDefault();this.selectTab(tabs[next].dataset.tab,true);
      });
      const card=this.$('.myth-card');
      card.addEventListener('keydown',e=>{ if(e.target!==card)return;if(e.key==='ArrowRight'){e.preventDefault();this.go(this.index+1);}if(e.key==='ArrowLeft'){e.preventDefault();this.go(this.index-1);}if(e.key==='Home'){e.preventDefault();this.go(0);}if(e.key==='End'){e.preventDefault();this.go(MYTHS.length-1);} });
      let gesture=null;
      card.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||e.target.closest('button,a,input,textarea,summary'))return;gesture={x:e.clientX,y:e.clientY};});
      card.addEventListener('pointerup',e=>{if(!gesture)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)this.go(this.index+(dx<0?1:-1));});
      card.addEventListener('pointercancel',()=>{gesture=null;});
      this.$('.modal').addEventListener('click',e=>{if(e.target===this.$('.modal'))this.closeModal();});
      this.shadowRoot.addEventListener('submit',e=>{if(e.target.matches('.myth-form')){e.preventDefault();this.submitForm(e.target);}else if(e.target.matches('.followup-form')){e.preventDefault();this.sendFollowup(e.target);}});
      this.shadowRoot.addEventListener('input',e=>{if(e.target.matches('textarea[name="claim"]'))this.$('.char-count').textContent=e.target.value.length+' / 240';});
    }
    writesReady(){return !this.liveRequested || (this.liveStatus==='ready'&&Boolean(this._transport));}
    voteLabel(id){return this.liveRequested&&this.liveStatus!=='ready'?'—':this.votesFor(id).toLocaleString();}
    rankFor(id){if(!this.writesReady())return null;const n=this.votesFor(id);return n>0?1+MYTHS.filter(m=>this.votesFor(m.id)>n).length:null;}
    rankLabel(id){const rank=this.rankFor(id);return (this.liveRequested||this._transport?'Vote rank':'Preview rank')+' '+(rank?'#'+rank:'—');}
    updateVoteRank(){const m=MYTHS[this.index],badge=this.$('[data-vote-rank]');if(badge){badge.textContent=this.rankLabel(m.id);badge.dataset.rankState=this.rankFor(m.id)?'ranked':this.writesReady()?'unranked':'loading';}}
    renderConnection(){
      const box=this.$('.connection-status');if(!box)return;
      box.hidden=!this.liveRequested||this.liveStatus==='ready';
      box.innerHTML=this.liveStatus==='error'?`<strong>Votes are temporarily unavailable.</strong><span>Every answer is still available to read.</span><button type="button" data-action="retry">Try connecting again</button>`:'Connecting to shared votes… You can read every answer now.';
      this.$('.preview-label').textContent=this.liveRequested?(this.liveStatus==='ready'?'Shared votes · Counts started at zero. New topics enter private review.':'Shared voting is not connected yet. No votes or questions will be saved until it connects.'):'Interactive preview · Votes and saved myths stay on this device. These are not community totals or patient survey results.';
      this.updateProgress();if(this.activeTab==='mine')this.renderMine();const reviewLink=this.$('.review-link');if(reviewLink)reviewLink.hidden=!this.serviceState.admin?.allowed;
      const form=this.$('.myth-form');if(form&&this.liveRequested){form.dataset.delivery='live';form.querySelector('[type=submit]').disabled=!this.writesReady();}
    }
    async retryConnection(){if(!this.transportCandidate)return;try{await this.setTransport(this.transportCandidate);if(this.activeTab==='mine')this.renderMine(true);}catch(_){this.notify('Still unable to connect. Your answers remain available.');}}
    votesFor(id){return this._transport ? Number(this.remoteVotes[id] || 0) : Number(this.local.votes.includes(id));}
    votedFor(id){return (this._transport ? this.remoteVoted : this.local.votes).includes(id);}
    renderCard() {
      const m=MYTHS[this.index],voted=this.votedFor(m.id),seen=this.local.seen.includes(m.id);
      this.$('.card-top').innerHTML=`<div class="position-box"><span>CARD</span><strong class="big-number">${String(this.index+1).padStart(2,'0')}</strong></div><div class="topic-info"><div class="topic">${esc(m.category)}</div><div class="read-status">${this.face==='fact'?'Answer uncovered':seen?'Discovered · explore again':'Tap to discover'}</div><span class="vote-rank" data-vote-rank data-rank-state="${this.rankFor(m.id)?'ranked':this.writesReady()?'unranked':'loading'}">${this.rankLabel(m.id)}</span></div><button type="button" class="vote" data-action="vote" ${!this.writesReady()||this.pendingVotes.has(m.id)?'disabled':''} aria-pressed="${voted}" aria-label="${voted?'Remove upvote from':'Upvote'} this topic as worth exploring" title="Upvote means this topic is worth exploring, not that you agree with the myth">${icon('heart')}<span class="vote-count">${this.voteLabel(m.id)}</span><span class="vote-word">${voted?'Upvoted':'Upvote'}</span></button>`;
      const face=this.$('.card-face');
      if(face.dataset.mythId!==m.id){
        face.dataset.mythId=m.id;
        this.$('.logo-tile>span').innerHTML=logoTooth({mythId:m.id});
        this.$('.widget').dataset.activeMyth=m.id;
        face.innerHTML=`<div class="myth-heading"><p class="claim-label">THE MYTH</p><h2 class="question" id="active-question">“${esc(m.question)}”</h2></div><div class="discovery-stage"><figure class="visual-side"><div class="illustration">${sceneFor(m.id)}</div><figcaption><strong class="scene-caption-title"></strong><span class="scene-caption-detail"></span><button type="button" class="scene-replay" data-action="scene-replay">${icon('replay')}Replay scene</button></figcaption></figure><section class="answer-panel" aria-label="Discover the answer"><div class="answer-inner"></div></section></div>`;
      }
      this.renderAnswer();
      this.$('.deck-position').innerHTML=`<b>${String(this.index+1).padStart(2,'0')}</b> <span aria-hidden="true">/</span><span class="sr-only">of</span> 11 myths`;
      this.$('[data-action="prev"]').disabled=this.index===0;
      this.$('.deck-controls [data-action="next"]').textContent=this.index===MYTHS.length-1?'Back to first':'Next myth';
    }
    renderAnswer(){
      const m=MYTHS[this.index],inner=this.$('.answer-inner');
      if(this.face==='myth'){
        inner.innerHTML=`<div class="answer-prompt"><span class="reveal-emblem" aria-hidden="true">${icon('spark')}</span><p class="answer-eyebrow">A LITTLE CURIOSITY</p><h3 class="teaser-title">${esc(m.hook)}</h3><p class="reveal-description">One tap. A clearer picture.<br>Let’s uncover the answer.</p><button type="button" class="primary" data-action="reveal">Reveal the answer<span class="sparkle-disc">${icon('spark')}</span></button><p class="answer-note">A short explanation. Sources included.</p></div>`;
      } else {
        const sources=m.sources||[],primary=sources[0],publisher=primary?primary.label.split(' · ')[0]:'Source';
        inner.innerHTML=`<div class="answer-revealed"><p class="fact-stamp">${icon('check')}${esc(m.verdict==='Myth'?'MYTH BUSTED':m.verdict.toUpperCase())}</p><h3 class="fact-title" id="active-answer" tabindex="-1">${esc(m.factTitle)}</h3><p class="fact-explanation">${esc(m.factExplanation)}</p><details class="answer-details"><summary>${icon('chat')}Takeaway for your next visit<span aria-hidden="true">+</span></summary><p>${esc(m.takeaway)}</p></details><div class="source-row">${icon('book')}<span>Source:</span><a href="${esc(primary?.url||'#')}" target="_blank" rel="noopener noreferrer" aria-label="Read the source: ${esc(primary?.label||'')}">${esc(publisher)}</a></div><details class="answer-evidence"><summary>Sources & review status <span aria-hidden="true">+</span></summary><ul>${sources.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`).join('')}</ul><p>${esc(m.reviewStatus)}</p></details><div class="card-actions"><button class="primary next-discovery" type="button" data-action="next">${this.index===MYTHS.length-1?'Explore again':'Next discovery'}${icon('spark')}</button><button class="back-button" type="button" data-action="back">Hide answer</button></div></div>`;
      }
      this.$('.answer-panel').classList.toggle('is-revealed',this.face==='fact');
      this.$('.stack').classList.toggle('card-is-fact',this.face==='fact');
      this.$('.widget').dataset.sceneState=this.face==='fact'?'answer':'question';
      const sceneCopy=SCENE_COPY[m.id];
      this.$('.scene-caption-title').textContent=this.face==='fact'?sceneCopy.answerTitle:sceneCopy.questionTitle;
      this.$('.scene-caption-detail').textContent=this.face==='fact'?sceneCopy.answerDetail:sceneCopy.questionDetail;
      this.$('.read-status').textContent=this.face==='fact'?'Answer uncovered':this.local.seen.includes(m.id)?'Discovered · explore again':'Tap to discover';
      this.$('.myth-card').setAttribute('aria-label',`${this.face==='fact'?'Answer to myth':'Myth'} ${this.index+1} of ${MYTHS.length}: ${m.category}`);
      this.shadowRoot.querySelectorAll('.rail button').forEach((btn,i)=>{btn.setAttribute('aria-current',String(i===this.index));btn.classList.toggle('discovered',this.local.seen.includes(MYTHS[i].id));});
    }
    mineItems(){return this.liveRequested?(this.serviceState.ownTickets||[]):this.local.suggestions;}
    updateProgress(){this.updateCollections();}
    updateCollections(){
      const count=this.mineItems().length, mine=this.$('#tab-mine');if(!mine)return;
      const active=this.shadowRoot.activeElement;
      mine.hidden=count===0;this.$('[data-mine-count]').textContent=String(count);
      const lostMine=this.activeTab==='mine'&&count===0;if(lostMine)this.activeTab='top';
      this.shadowRoot.querySelectorAll('.collection-tabs [role="tab"]').forEach(tab=>{const selected=tab.dataset.tab===this.activeTab;tab.setAttribute('aria-selected',String(selected));tab.setAttribute('tabindex',selected?'0':'-1');});
      this.$('#panel-top').hidden=this.activeTab!=='top';this.$('#panel-mine').hidden=this.activeTab!=='mine';this.$('[data-top-browse]').hidden=this.activeTab!=='top';
      if(lostMine&&(active===mine||this.$('#panel-mine').contains(active)))this.$('#tab-top').focus({preventScroll:true});
    }
    selectTab(name,focus=false){
      if(name!=='top'&&name!=='mine')return;
      if(name==='mine'&&!this.mineItems().length)return;
      this.activeTab=name;
      if(name==='mine')this.renderMine();
      this.updateCollections();
      if(focus)this.$('#tab-'+name).focus({preventScroll:true});
    }
    renderMine(force=false,clearDraftId=null){
      const items=this.mineItems(),signature=JSON.stringify({live:this.liveRequested,status:this.liveStatus,items});
      if(!force&&signature===this.mineSignature)return;
      const container=this.$('.mine-content');if(!container)return;
      const focused=this.shadowRoot.activeElement;
      const drafts=new Map([...container.querySelectorAll('.followup-form')].map(form=>[form.dataset.ticketId,{value:form.querySelector('textarea').value,error:form.querySelector('.form-error').textContent,errorHidden:form.querySelector('.form-error').hidden,focused:form.querySelector('textarea')===focused}]));
      this.mineSignature=signature;
      const live=this.liveRequested;
      const cards=items.map(item=>{
        if(!live)return `<article class="mine-card saved-item" data-local-id="${esc(item.id)}"><div class="mine-card-label"><span>YOUR MYTH</span><span class="mine-status">${item.delivery==='submitted'?'Submitted · Local copy':'Saved on this device'}</span></div><h3>${esc(item.claim)}</h3><p class="mine-explanation">${item.kind==='community'?'A topic you’d like explained.':'A question to take to your dentist.'}</p><div class="saved-tools"><button type="button" data-action="copy" data-id="${esc(item.id)}">Copy question</button><button type="button" data-action="delete" data-id="${esc(item.id)}">Remove local copy</button></div></article>`;
        const reply=(item.messages||[]).some(m=>['reviewer','staff','team'].includes(m.role));
        const status=reply?'Reply received':({received:item.wantsReply?'Awaiting reply':'Submitted for review',candidate:'In review',published:'Topic published',closed:'Closed',rejected:'Closed'}[item.status]||'In review');
        return `<article class="mine-card saved-item inbox-item" data-ticket-id="${esc(item.id)}"><div class="mine-card-label"><span>YOUR MYTH</span><span class="mine-status ${reply?'has-reply':''}">${esc(status)}</span></div><h3>${esc(item.claim)}</h3>${item.context?`<details class="mine-private-context"><summary>Your private context</summary><p>${esc(item.context)}</p></details>`:''}<div class="thread-messages">${(item.messages||[]).map(m=>`<div class="thread-message ${['reviewer','staff','team'].includes(m.role)?'team':''}"><strong>${m.role==='reviewer'?'Reviewing dentist':['staff','team'].includes(m.role)?'Review team':'You'}</strong><p>${esc(m.body)}</p></div>`).join('')||'<p class="mine-explanation">Your question is saved. Any reply will appear here.</p>'}</div>${item.wantsReply&&!['closed','rejected'].includes(item.status)?`<form class="followup-form" data-ticket-id="${esc(item.id)}"><label class="field-label" for="reply-${esc(item.id)}">Ask a follow-up</label><textarea id="reply-${esc(item.id)}" name="body" required minlength="2" maxlength="800" ${this.pendingReplies.has(item.id)?'disabled':''} placeholder="Add a question or clarification."></textarea><p class="form-error" role="alert" hidden></p><button type="submit" class="primary" ${this.pendingReplies.has(item.id)||!this.writesReady()?'disabled':''}>Send follow-up</button></form>`:''}</article>`;
      }).join('');
      container.innerHTML=`<div class="mine-header"><div><h2>Your myths</h2><p>${live?'Your questions and replies, together.':'Questions you’ve saved for your dentist.'}</p></div><button type="button" class="text-button" data-action="add">${icon('plus')}Add a myth</button></div>${live&&this.liveStatus!=='ready'?'<p class="mine-connection-note">Reading saved questions. Reconnect to send a follow-up.</p>':''}<div class="mine-list">${cards}</div>${live?`<div class="inbox-tools"><button type="button" class="text-button" data-action="refresh-inbox">Refresh replies</button></div><details class="mine-privacy"><summary>About your private questions</summary><p>Questions are saved by the service. This browser holds your inbox access; the authorised review team can also read the conversation. Clearing cookies removes access, not the saved messages. Avoid shared devices. A reviewing dentist has not yet been assigned in this private preview, so a reply is not guaranteed.</p></details>`:'<p class="mine-local-note">Preview: saved only on this device. Nothing has been sent to a dentist.</p>'}`;
      container.querySelectorAll('.followup-form').forEach(form=>{const draft=drafts.get(form.dataset.ticketId);if(!draft||form.dataset.ticketId===clearDraftId)return;const area=form.querySelector('textarea'),error=form.querySelector('.form-error');area.value=draft.value;error.textContent=draft.error;error.hidden=draft.errorHidden;if(draft.focused&&this.activeTab==='mine')area.focus({preventScroll:true});});
    }
    async go(next,forceFocus=false) {
      if(this.busy || !Number.isFinite(next))return;
      const target=(next+MYTHS.length)%MYTHS.length;
      if(target===this.index)return;
      const direction=next>this.index?1:-1;
      const focusInside=forceFocus||this.$('.myth-card').contains(this.shadowRoot.activeElement);
      this.busy=true;
      const card=this.$('.myth-card');
      await this.animate(card,[{opacity:1,transform:'translateX(0)'},{opacity:0,transform:`translateX(${-28*direction}px)`}],170);
      this.index=target;this.face='myth';this.renderCard();
      await this.animate(card,[{opacity:0,transform:`translateX(${28*direction}px)`},{opacity:1,transform:'translateX(0)'}],230);
      this.busy=false;if(this.activeTab==='top')this.announce(`Myth ${this.index+1} of 11. ${MYTHS[this.index].question}`);
      if(focusInside&&this.activeTab==='top')card.focus({preventScroll:true});
      this.dispatchEvent(new CustomEvent('digidr:navigate',{detail:{id:MYTHS[this.index].id,index:this.index},bubbles:true,composed:true}));
    }
    reveal() {if(this.face==='fact'||this.busy)return;const id=MYTHS[this.index].id;if(!this.local.seen.includes(id)){this.local.seen.push(id);this.save();}this.swapFace('fact');}
    async swapFace(next) {
      if(this.busy)return;this.busy=true;
      const panel=this.$('.answer-panel'),inner=this.$('.answer-inner');
      try{
        await this.animate(inner,[{transform:'translateY(0)',opacity:1},{transform:'translateY(-8px)',opacity:0}],130);
        const moveFocus=panel.contains(this.shadowRoot.activeElement);
        this.face=next;this.renderAnswer();this.updateProgress();
        if(moveFocus)(this.$('#active-answer')||this.$('[data-action="reveal"]')).focus({preventScroll:true});
        await this.animate(inner,[{transform:'translateY(12px)',opacity:0},{transform:'translateY(0)',opacity:1}],260);
        if(next==='fact'){
          this.particles(this.$('.fact-stamp'),12);
          if(this.local.seen.length===1)this.burstLogo();
          this.announce(`${MYTHS[this.index].verdict}. ${MYTHS[this.index].factTitle}`);
          this.dispatchEvent(new CustomEvent('digidr:reveal',{detail:{id:MYTHS[this.index].id},bubbles:true,composed:true}));
        }
      }finally{this.busy=false;}
    }
    animate(el,frames,duration) {if(this.paused||this.reduceMotion.matches||!el.animate)return Promise.resolve();const animation=el.animate(frames,{duration,easing:'cubic-bezier(.2,.8,.25,1)',fill:'none'});this.animations.add(animation);return animation.finished.catch(()=>{}).finally(()=>this.animations.delete(animation));}
    replayScene(){
      if(this.reduceMotion.matches){this.notify('Reduced motion is on. The scene still shows the same clues.');return;}
      if(this.paused){this.paused=false;this.local.paused=false;this.save();this.applyMotion();}
      const scene=this.$('.illustration');
      if(scene.getAnimations)scene.getAnimations({subtree:true}).forEach(animation=>{animation.currentTime=0;animation.play();});
      this.animate(scene,[{transform:'scale(1)'},{transform:'scale(.97)',offset:.25},{transform:'scale(1)'}],420);
      this.announce('Replaying the '+MYTHS[this.index].category.toLowerCase()+' scene.');
    }
    burstLogo() {
      if(this.paused||this.reduceMotion.matches||this.logoBursting)return;
      this.logoBursting=true;
      const letters=[...this.shadowRoot.querySelectorAll('.busters>span')];
      Promise.all(letters.map((letter,i)=>{const x=(i-3)*9,y=[-17,8,-23,-8,-20,9,-14][i];return this.animate(letter,[{transform:'translate(0,0) scale(1)'},{transform:'translate(0,2px) scale(.96)',offset:.12},{transform:`translate(${x}px,${y}px) rotate(${x/1.7}deg) scale(1.05)`,offset:.4},{transform:'translate(0,0) rotate(0) scale(1)',offset:1}],1000);})).finally(()=>{this.logoBursting=false;});
      this.particles(this.$('.busters'),30,true);
      this.animate(this.$('.wordmark-check'),[{transform:'rotate(-6deg) scale(1)'},{transform:'rotate(12deg) scale(1.2)',offset:.5},{transform:'rotate(-6deg) scale(1)'}],750);
    }
    particles(target,count,celebration=false) {
      if(this.paused||this.reduceMotion.matches||!target)return;
      const parent=target.closest('.answer-panel')||target.closest('.myth-card')||this.$('.identity');
      const p=parent.getBoundingClientRect(),r=target.getBoundingClientRect();
      for(let i=0;i<count;i++){
        const dot=document.createElement('i');dot.className='burst-particle '+(celebration?(i%5===0?'party-star':i%5===1?'party-ribbon':'party-confetti'):'tiny-confetti');
        dot.style.setProperty('--particle-color',['#2454ff','#ffda49','#ff8197'][i%3]);
        dot.style.left=(r.left-p.left+r.width*(celebration ? .2+(i%7)*.1 : .5))+'px';dot.style.top=(r.top-p.top+r.height*.48)+'px';
        parent.append(dot);
        const a=-Math.PI+(i/count)*Math.PI*2,dist=celebration?70+(i%6)*16:28+(i%4)*12;
        this.animate(dot,[{transform:'translate(0,0) scale(.2)',opacity:0},{opacity:1,offset:.12},{transform:`translate(${Math.cos(a)*dist}px,${Math.sin(a)*dist-22}px) rotate(${i*29}deg) scale(1)`,opacity:.95,offset:.62},{transform:`translate(${Math.cos(a)*dist*1.15}px,${Math.sin(a)*dist+35}px) rotate(${i*43}deg) scale(.75)`,opacity:0}],celebration?1100:650).then(()=>dot.remove());
      }
    }
    applyMotion() {
      const stopped=this.paused||this.reduceMotion.matches;
      this.$('.widget').classList.toggle('motion-paused',stopped);this.$('.widget').dataset.motion=stopped?'off':'on';
      const button=this.$('.motion-control');
      button.innerHTML=icon(stopped?'play':'pause')+(this.reduceMotion.matches?'Reduced motion':stopped?'Resume animation':'Pause animation');
      button.setAttribute('aria-pressed',String(stopped));button.disabled=this.reduceMotion.matches;
      button.title=this.reduceMotion.matches?'Your device’s reduced motion setting is enabled.':stopped?'Resume the decorative animations':'Pause the decorative animations';
      if(stopped)this.animations.forEach(a=>{try{a.finish();}catch(_){a.cancel();}});
    }
    async vote(button) {
      const m=MYTHS[this.index];if(!this.writesReady()||this.pendingVotes.has(m.id))return;const next=!this.votedFor(m.id);this.pendingVotes.add(m.id);button.disabled=true;
      try {
        if(this._transport){const result=await this._transport.vote(m.id,next);this.remoteVotes[m.id]=Number(result.votes)||0;this.remoteVoted=this.remoteVoted.filter(x=>x!==m.id);if(result.voted)this.remoteVoted.push(m.id);}
        else {this.local.votes=this.local.votes.filter(x=>x!==m.id);if(next)this.local.votes.push(m.id);const saved=this.save();if(!saved)this.notify('Your vote is kept for this visit. Device storage is unavailable.');}
        if(MYTHS[this.index].id===m.id){const active=this.$('.vote');active.setAttribute('aria-pressed',String(this.votedFor(m.id)));active.setAttribute('aria-label',`${this.votedFor(m.id)?'Remove upvote from':'Upvote'} this topic as worth exploring`);active.querySelector('.vote-count').textContent=this.voteLabel(m.id);active.querySelector('.vote-word').textContent=this.votedFor(m.id)?'Upvoted':'Upvote';if(next)this.particles(active,7);}this.updateVoteRank();this.announce(next?'Upvoted as worth exploring.':'Upvote removed.');this.dispatchEvent(new CustomEvent('digidr:vote',{detail:{id:m.id,voted:next,mode:this._transport?'live':'local'},bubbles:true,composed:true}));
      } catch(error){this.notify(error.message||'The vote could not be saved. Please try again.');}
      finally {this.pendingVotes.delete(m.id);button.disabled=!this.writesReady();if(MYTHS[this.index].id===m.id)this.$('.vote').disabled=!this.writesReady();}
    }
    openModal(content) {this.$('.modal-inner').innerHTML=content;const dialog=this.$('.modal');if(!dialog.open)dialog.showModal();else this.$('.modal-inner button, .modal-inner textarea')?.focus();}
    closeModal(){const d=this.$('.modal');if(d.open)d.close();}
    modalHead(title,description=''){return `<div class="modal-head"><div><h2 id="modal-title">${title}</h2>${description?`<p>${description}</p>`:''}</div><button class="close" data-action="close" type="button" aria-label="Close dialog">×</button></div>`;}
    openBrowse(){
      const myths=MYTHS.map((m,i)=>({m,i}));if(this.browseSort==='votes')myths.sort((a,b)=>this.votesFor(b.m.id)-this.votesFor(a.m.id)||a.i-b.i);
      this.openModal(this.modalHead('What makes you curious?','Pick any of the 11. Card number shows position; vote rank shows interest.')+`<div class="browse-sort" aria-label="Order of myths"><button type="button" data-action="browse-sort" data-sort="featured" aria-pressed="${this.browseSort==='featured'}">Featured</button><button type="button" data-action="browse-sort" data-sort="votes" aria-pressed="${this.browseSort==='votes'}">Most upvoted</button></div><p class="browse-rank-note">${this._transport?'Ranks use actual positive counts. Equal counts share a rank.':'Preview votes only. Zero votes remain unranked.'}</p><nav class="myth-menu" aria-label="All 11 dental myths">${myths.map(({m,i})=>`<button type="button" data-action="jump" data-index="${i}"><span class="menu-number">${String(i+1).padStart(2,'0')}</span><span><span class="menu-topic">${esc(m.category)}</span><span class="menu-question">${esc(m.question)}</span><span class="menu-rank">${esc(this.rankLabel(m.id))} · ${this.voteLabel(m.id)} upvotes</span></span>${this.local.seen.includes(m.id)?`<span class="menu-check" aria-label="Discovered">${icon('check')}</span>`:''}</button>`).join('')}</nav>`);
    }
    openForm(){this.openModal(this.modalHead('Your curiosity belongs here.','Something you heard. Something you wonder. Start with a question.')+`<form class="myth-form" data-delivery="${this.liveRequested||this._transport?'live':'local'}"><label class="field-label" for="myth-claim">What myth have you heard?</label><textarea id="myth-claim" name="claim" minlength="10" maxlength="240" required placeholder="I’ve heard that… Is that really true?" aria-describedby="claim-help" autofocus></textarea><div class="field-meta"><span id="claim-help">Keep it general. Leave out personal health details.</span><span class="char-count">0 / 240</span></div><fieldset style="border:0;padding:0;margin:0"><legend class="field-label">What would you like to do with it?</legend><div class="choices"><label class="choice"><input type="radio" name="kind" value="doctor" checked>Ask my doctor<small>A question for my next visit.</small></label><label class="choice"><input type="radio" name="kind" value="community">Suggest a future topic<small>Allow a deidentified topic after review.</small></label></div></fieldset><p class="form-note">${this.liveRequested||this._transport?'Your submission starts private. A reviewing dentist has not yet been assigned; a reply is not guaranteed. Future topics require permission and review before publication. This is not an urgent care service.':'In this preview, your myth is saved only on this device. It is not sent to a dentist or published. You can copy it to take to your next visit.'}</p><p class="form-error" role="alert" hidden></p><div class="form-actions"><button type="button" class="text-button" data-action="close">Cancel</button><button type="submit" class="primary" ${!this.writesReady()?'disabled':''}>${this.liveRequested||this._transport?'Submit my myth':'Save my myth'} ${icon('plus')}</button></div></form>`);}
    async submitForm(form){
      if(!this.writesReady()||!form.reportValidity())return;const claim=form.elements.claim.value.trim(),kind=form.elements.kind.value;
      if(claim.length<10){const error=this.$('.form-error');error.textContent='Add a little more detail — at least 10 characters.';error.hidden=false;return;}
      const delivery=form.dataset.delivery;const transport=delivery==='live'?this._transport:null;const button=form.querySelector('[type=submit]');button.disabled=true;
      try {
        const result=transport?await transport.submit({claim,context:'',wantsReply:kind==='doctor',consentPublic:kind==='community'}):null;
        if(result?.ticket){this.serviceState.ownTickets=[result.ticket,...(this.serviceState.ownTickets||[]).filter(t=>t.id!==result.ticket.id)];}
        const entry={id:crypto.randomUUID?.()||`myth-${Date.now()}`,claim,kind,createdAt:new Date().toISOString(),delivery:transport?'submitted':'local',serverId:result?.ticket?.id||null};this.local.suggestions.unshift(entry);this.local.suggestions=this.local.suggestions.slice(0,100);const persisted=this.save();this.updateProgress();
        const formWasActive=form.isConnected&&this.$('.modal').open&&this.$('.myth-form')===form;
        if(formWasActive){this.closeModal();this.selectTab('mine',true);}
        this.notify(transport?'Your myth is saved in Mine.':persisted?'Saved in Mine on this device.':'Saved in Mine for this visit. Copy it before closing this page.');
        this.dispatchEvent(new CustomEvent('digidr:submission',{detail:{id:entry.id,mode:transport?'live':'local'},bubbles:true,composed:true}));
      }catch(error){const message=error.message||'Your myth could not be submitted. Please try again.';if(form.isConnected&&this.$('.modal').open&&this.$('.myth-form')===form){const el=form.querySelector('.form-error');el.textContent=message;el.hidden=false;button.disabled=false;}else this.notify(message);}
    }
    openSaved(){this.closeModal();this.selectTab('mine',true);}
    async copySuggestion(id){const s=this.local.suggestions.find(x=>x.id===id);if(!s)return;try{await navigator.clipboard.writeText(s.claim);this.notify('Question copied.');}catch(_){this.openModal(this.modalHead('Copy your question','Select the text below and copy it.')+`<textarea readonly aria-label="Saved question">${esc(s.claim)}</textarea>`);this.$('textarea').select();}}
    deleteSuggestion(id){this.local.suggestions=this.local.suggestions.filter(s=>s.id!==id);this.save();const last=!this.local.suggestions.length;this.renderMine(true);this.updateCollections();this.selectTab(last?'top':'mine',true);this.notify('Local copy removed.');}
    openAbout(){this.openModal(this.modalHead('A little context matters.')+`<div class="about-copy"><p><strong>Curated for curiosity.</strong> These 11 topics are an editorial selection, not a ranking from a patient survey. “Card 01” describes its position in the deck. Vote rank uses positive vote counts; equal counts share a rank and zero votes remain unranked.</p><p><strong>Evidence you can open.</strong> Each answer links to a source from a professional medical organization or clinical guideline. All 11 explanations are awaiting dentist approval. This is general education, not individualized medical advice.</p><p><strong>A vote means “worth exploring.”</strong> It does not mean that the myth is true. ${this._transport?'Counts come from the connected service. A browser identifier limits repeat votes; this is not one verified person per vote.':'Preview counts begin at zero and reflect only your choices on this device.'}</p><p><strong>Your privacy.</strong> ${this._transport?'Questions are saved by the service. This browser holds inbox access; the authorised review team can also read the conversation. Clearing cookies removes access, not stored messages.':'This preview has no account, analytics, third-party tracker or server submission. Votes, discoveries and saved myths use this browser’s local storage. Anyone with access to the same browser can see saved myths.'}</p></div>`);}
    async setTransport(transport){
      if(!transport||!['state','vote','submit'].every(k=>typeof transport[k]==='function'))throw new TypeError('Transport requires state(), vote(id, voted), and submit(data).');
      this.liveRequested=true;this.liveStatus='loading';this.transportCandidate=transport;this.connectionError='';this.renderConnection();this.renderCard();
      try{
        const state=await transport.state();
        if(!state||!state.votes||typeof state.votes!=='object'||!Array.isArray(state.voted))throw new Error('Invalid state response.');
        this._transport=transport;this.liveStatus='ready';this.remoteVotes=state.votes;this.remoteVoted=state.voted.filter(id=>ids.has(id));this.serviceState=state;
        this.renderCard();this.renderConnection();if(this.activeTab==='mine')this.renderMine(true);
        const form=this.$('.myth-form');if(form){form.dataset.delivery='live';form.querySelector('[type=submit]').disabled=false;}
      }catch(error){this.liveStatus='error';this.connectionError=error.message||'Unable to connect';this.renderCard();this.renderConnection();throw error;}
    }
    openInbox(){this.openSaved();}
    async refreshInbox(){
      if(!this._transport)return;
      const button=this.$('[data-action="refresh-inbox"]');if(button)button.disabled=true;
      try{const state=await this._transport.state();this.serviceState=state;this.remoteVotes=state.votes;this.remoteVoted=state.voted.filter(id=>ids.has(id));this.renderMine(true);this.updateCollections();this.renderCard();this.notify('Replies refreshed.');}
      catch(error){this.notify(error.message||'Could not refresh replies.');}
      finally{const current=this.$('[data-action="refresh-inbox"]');if(current)current.disabled=false;}
    }
    async sendFollowup(form){
      const ticketId=form.dataset.ticketId;
      if(!this.writesReady()||!this._transport?.message||this.pendingReplies.has(ticketId)||!form.reportValidity())return;
      const body=form.elements.body.value.trim(),button=form.querySelector('[type=submit]'),errorBox=form.querySelector('.form-error');if(body.length<2)return;button.disabled=true;form.querySelector('textarea').disabled=true;errorBox.hidden=true;this.pendingReplies.add(ticketId);
      try{
        const result=await this._transport.message(ticketId,body);this.serviceState.ownTickets=(this.serviceState.ownTickets||[]).map(t=>t.id===result.ticket.id?result.ticket:t);
        this.pendingReplies.delete(ticketId);this.renderMine(true,ticketId);this.updateCollections();this.notify('Private follow-up saved.');
      }catch(error){
        this.pendingReplies.delete(ticketId);const current=[...this.shadowRoot.querySelectorAll('.followup-form')].find(f=>f.dataset.ticketId===ticketId);
        if(current){const box=current.querySelector('.form-error');box.textContent=error.message||'Your follow-up was not saved. Please try again.';box.hidden=false;current.querySelector('textarea').disabled=false;current.querySelector('[type=submit]').disabled=!this.writesReady();}
        if(this.activeTab!=='mine'||!current)this.notify('Your follow-up could not be saved.');
      }
    }
    openCommunity(){
      const items=this.serviceState.communityCandidates||[];
      this.openModal(this.modalHead('What should we explore next?','Community topics are reviewed before an answer is published.')+`<div class="saved-list">${items.length?items.map(c=>`<article class="saved-item"><h3>${esc(c.title)}</h3><p class="form-note">${c.status==='published'?'Answer reviewed and published':c.reviewPriority?'Priority review · Not yet answered':'Awaiting review · Not an established fact'}</p><div class="saved-tools"><button type="button" data-action="community-vote" data-id="${esc(c.id)}" aria-pressed="${(this.serviceState.voted||[]).includes(c.id)}">${(this.serviceState.voted||[]).includes(c.id)?'Remove upvote':'Upvote topic'} · ${Number(c.votes)||0}</button>${c.status==='published'?`<button type="button" data-action="community-answer" data-id="${esc(c.id)}">Read the answer</button>`:''}</div></article>`).join(''):'<p class="form-note">No reviewed community topics yet. Suggest the next myth to explore.</p>'}</div><button type="button" class="primary" data-action="add">Suggest a myth ${icon('plus')}</button>`);
    }
    async voteCommunity(button){
      if(!this.writesReady()||!this._transport)return;const id=button.dataset.id,c=(this.serviceState.communityCandidates||[]).find(t=>t.id===id);if(!c)return;button.disabled=true;
      try{const next=!(this.serviceState.voted||[]).includes(id),r=await this._transport.vote(id,next);c.votes=r.votes;c.reviewPriority=r.votes>=(this.serviceState.reviewThreshold||25);this.serviceState.voted=(this.serviceState.voted||[]).filter(v=>v!==id);if(r.voted)this.serviceState.voted.push(id);if(button.isConnected&&this.$('.modal').open)this.openCommunity();this.notify(r.voted?'Topic upvoted.':'Upvote removed.');}catch(error){button.disabled=false;this.notify(error.message||'The vote was not saved.');}
    }
    openCommunityAnswer(id){const c=(this.serviceState.communityCandidates||[]).find(t=>t.id===id&&t.status==='published');if(!c?.answer)return;const a=c.answer;this.openModal(this.modalHead(esc(c.title))+`<p class="fact-stamp">${esc(a.verdict)}</p><h3 class="fact-title">${esc(a.summary)}</h3><p class="fact-explanation">${esc(a.analysis)}</p><p class="form-note">${esc(a.takeaway)}</p><ul class="community-sources">${(a.sources||[]).filter(s=>/^https:\/\//i.test(s.url)).map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`).join('')}</ul><p class="form-note">Dentist review recorded${c.reviewedAt?' · '+esc(new Date(c.reviewedAt).toLocaleDateString()):''}</p>`);}

  }
  customElements.define(TAG,DentistMyths);
})();
