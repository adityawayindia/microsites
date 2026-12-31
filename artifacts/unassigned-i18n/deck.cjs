'use strict';

// For a disposable local QA page with all outbound activity intercepted. The
// optional in-memory script hook window.__qaMyths = MYTHS exposes a rotating
// subset for the duration of this check. No site file needs to contain the hook.
async function checkDeck(page, cards) {
  if (!Array.isArray(cards)) throw new TypeError('Pass the full English card array');
  return page.evaluate(async inventory => {
    const result = {tested:0,total:inventory.length,issues:[],ids:[],rotating:[],
      dialogs:[],controls:[],privacy:[],announcements:0,sourceLinks:0,marked:0};
    const errors = new Set();
    const fail = label => { if (!errors.has(label)) { errors.add(label); result.issues.push(label); } };
    const widget = document.querySelector('[data-i18n-myths]');
    const root = widget?.shadowRoot;
    if (!root || !inventory.length || document.documentElement.lang !== 'hi') {
      if (widget || inventory.length) fail(!root ? 'Missing Myth Busters shadow root' :
        !inventory.length ? 'Empty inventory for interactive widget' : 'QA locale hi is not active');
      else result.skipped = 'No interactive widget or card inventory';
      return result;
    }
    const byId = new Map(inventory.map(m => [String(m.id),m]));
    if (byId.size !== inventory.length || inventory.some(m => m.id == null)) {
      fail('Missing or duplicate card ID');
      return result;
    }
    const q = selector => root.querySelector(selector);
    const all = selector => [...root.querySelectorAll(selector)];
    const norm = text => String(text ?? '').replace(/\s+/g,' ').trim();
    const plain = text => norm(text).replace(/[⟦⟧]/g,'');
    const txt = selector => norm(q(selector)?.textContent);
    const tick = async () => { await Promise.resolve(); await Promise.resolve(); };
    const privateFields = 'style,script,svg,canvas,code,pre,[contenteditable],.saved-item h3,' +
      '.saved-item > p:not(.mine-explanation):not(.form-note),.thread-message p,' +
      '.mine-private-context p,.busters > span,.saved-item [data-claim],.saved-question,' +
      '[data-private],[data-i18n-ignore],[translate="no"],.notranslate';
    const attributes = ['aria-label','aria-roledescription','title','alt','placeholder','data-tooltip'];
    function inspect(node, state) {
      if (!node) { fail(state + ' missing'); return; }
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
      function check(value,el,attribute) {
        const t = norm(value);
        if (!t || /^(?:https?:\/\/|www\.|\S+@\S+)$/.test(t)) return;
        if (t.includes('⟦')) result.marked++;
        const rest = t.replace(/⟦[^⟦⟧]*⟧/g,'').trim();
        if (/[a-zA-Z⟦⟧]/.test(rest)) fail(state + ' ' + el.localName + (attribute ? ' '+attribute : '') + ' unmarked: ' + rest.slice(0,150));
      }
      for (let n = node; n; n = walker.nextNode()) {
        const el = n.nodeType === 3 ? n.parentElement : n;
        if (!el?.closest || el.closest(privateFields)) continue;
        if (n.nodeType === 3) {
          if (!el.closest('textarea')) check(n.data,el);
        } else for (const attr of attributes) if (el.hasAttribute(attr)) check(el.getAttribute(attr),el,attr);
      }
    }
    function protect(name, ok) {
      result.privacy.push({name,ok:!!ok});
      if (!ok) fail('Private text changed or missing: '+name);
    }
    const snapshot = {};
    const keys = ['local','index','face','paused','_transport','serviceState','liveRequested','liveStatus',
      'activeTab','tab','mineSignature','browseSort','remoteVotes','remoteVoted','busy','save','reduceMotion'];
    for (const k of keys) snapshot[k] = Object.getOwnPropertyDescriptor(widget,k);
    // Keep the original nodes. Re-parsing translated HTML loses the adapter's
    // weak-map entry and would leave markers behind on the English switch.
    const originalMarkup = ['.modal-inner','.mine-content','[data-live]','.toast','.preview-label','.connection-status']
      .map(s => [s,Array.from(q(s)?.childNodes || []),q(s)?.hidden]);
    const selected = Array.isArray(widget.myths) ? widget.myths :
      Array.isArray(window.__qaMyths) ? window.__qaMyths : null;
    const original = selected?.slice();
    const railSize = all('.rail [data-action="jump"]').length;
    const normalSize = selected?.length || railSize || inventory.length;
    const privateText = 'Next myth';
    const checks = new Set();
    let expanded = false;
    const elapsed = performance.now();
    const indexFromFace = () => {
      const claim = plain(txt('.question,#active-question,#active-myth'));
      const matches = inventory.filter(m => [m.question,m.myth,m.mythClaim,m.headline].some(t => t && claim.includes(norm(t))));
      return matches.length === 1 ? String(matches[0].id) : null;
    };
    async function testFace(i, count, normal) {
      // Navigate using the real widget method so the generated announcement is
      // also checked. Capture the ID from its own event for older widget builds.
      let eventId;
      const capture = e => {eventId = String(e.detail.id);};
      widget.addEventListener('digidr:navigate',capture);
      try {
        if (count > 1 && widget.go) {
          if (widget.index === i) widget.index = (i+count-1)%count;
          await widget.go(i === 0 ? count : i);
        } else {
          widget.index=i; widget.face='myth'; widget.renderCard();
        }
      } finally {widget.removeEventListener('digidr:navigate',capture);}
      await tick();
      const id = eventId || q('.card-face')?.dataset.mythId || q('.widget')?.dataset.activeMyth || indexFromFace();
      if (!id || !byId.has(String(id))) { fail('Unknown card at position '+i); return; }
      const card = byId.get(String(id)), label = (normal ? 'normal ' : 'catalog ') + id;
      if (selected && String(selected[i]?.id)!==String(id)) fail(label+' order changed');
      if (normal) result.rotating.push(id);
      if (widget.index!==i || widget.face!=='myth') fail(label+' question navigation');
      inspect(q('.myth-card'),label+' front');
      inspect(q('.deck-controls'),label+' controls');
      inspect(q('[data-live]'),label+' position');
      if (count>1 && widget.go) {
        if (txt('[data-live]').includes('⟦')) result.announcements++;
        else fail(label+' missing announcement');
      }
      const question = plain(txt('.question,#active-question,#active-myth'));
      if (![card.question,card.myth,card.mythClaim,card.headline].some(v => v && question.includes(norm(v)))) fail(label+' question mismatch');
      const front = plain(txt('.myth-card'));
      for (const k of ['category','hook','careNote','ageLabel','sceneTitle','sceneDescription'])
        if (card[k] && !front.includes(norm(card[k]))) fail(label+' missing '+k);
      if (card.safetyBeforeReveal && card.safetyNote && !front.includes(norm(card.safetyNote))) fail(label+' pre-reveal safety warning');
      if (!q('[data-action="reveal"]')) fail(label+' reveal button');
      if (widget.swapFace) await widget.swapFace('fact');
      else { widget.face='fact'; widget.renderAnswer(); }
      for (const details of all('.myth-card details')) details.open = true;
      await tick();
      inspect(q('.myth-card'),label+' answer');
      inspect(q('[data-live]'),label+' verdict');
      const answer = plain(txt('.myth-card'));
      if (!q('.fact-title') || !q('.fact-explanation')) fail(label+' answer missing');
      for (const k of ['factTitle','factExplanation','takeaway','safetyNote','analysis'])
        if (card[k] && !answer.includes(norm(card[k]))) fail(label+' missing '+k);
      if (widget.swapFace && !plain(txt('[data-live]')).includes(norm(card.factTitle))) fail(label+' answer announcement');
      else if (widget.swapFace) result.announcements++;
      const sources = card.sources?.length ? card.sources : card.source ? [card.source] : [];
      const links = all('.myth-card a[href]');
      for (const s of sources) if (s?.url && /^https?:/.test(s.url)) {
        const link = links.find(a => a.getAttribute('href')===s.url);
        if (link) result.sourceLinks++;
        else fail(label+' missing or changed source link');
      }
      checks.add(String(id));
    }
    const notices = {};
    async function dialog(method, branch) {
      if (typeof widget[method]!=='function') return;
      const state = branch+' '+method;
      widget[method](); await tick();
      const modal=q('.modal');
      if (!modal?.open) fail(state+' failed to open');
      inspect(modal,state);
      result.dialogs.push(state);
      if (method==='openBrowse') {
        const buttons=all('.modal [data-action="jump"]');
        if (buttons.length!== (expanded ? inventory.length : normalSize)) fail(state+' card count '+buttons.length);
        const sort = q('.modal [data-action="browse-sort"][aria-pressed="false"]');
        if (sort) {sort.click(); await tick(); inspect(modal,state+' sorted'); result.controls.push('sort');}
      } else if (method==='openForm') {
        const field=q('.modal textarea[name="claim"]');
        if (field) field.value=privateText;
        await tick();
        protect(branch+' draft',field?.value===privateText);
        notices[branch]=txt('.modal .form-note');
        if (!notices[branch].includes('⟦')) fail(state+' privacy notice');
      }
      widget.closeModal(); await tick();
    }
    try {
      if (widget.busy || widget._transport || widget.local?.suggestions?.length || widget.serviceState?.ownTickets?.length) {
        throw Error('Use a fresh local preview context without personal records or a live connection');
      }
      widget.save=()=>true;
      widget.local={votes:[],seen:[],suggestions:[],paused:true};
      widget.paused=true;
      widget.remoteVotes={}; widget.remoteVoted=[];
      widget.selectTab?.('top');
      await tick(); inspect(root,'initial');
      if (q('.busters > span') && (all('.busters > span').length!==7 || txt('.busters')!=='⟦BUSTERS⟧')) fail('Animated BUSTERS label');
      if (normalSize>inventory.length || normalSize===0) throw Error('Invalid rotating deck size');
      if (railSize && railSize!==normalSize) fail('Rotating navigation count');
      for (let i=0; i<normalSize;i++) await testFace(i,normalSize,true);
      if (new Set(result.rotating).size!==normalSize) fail('Rotating selection contains duplicates');
      if (normalSize>1) {
        await widget.go(normalSize); await tick();
        if (widget.index!==0) fail('Last-to-first navigation');
        await widget.go(1); await widget.go(0); await tick();
        if (widget.index!==0) fail('Previous navigation');
        result.controls.push('next','wrap','previous');
        const jump=q('.rail [data-action="jump"][data-index="1"]');
        if (jump) {
          jump.click(); for (let t=0;t<10 && widget.busy;t++) await tick();
          if (widget.index!==1) fail('Topic jump');
          else result.controls.push('jump');
        }
      }
      await dialog('openBrowse','normal');
      if (checks.size<inventory.length) {
        if (!selected || Object.isFrozen(selected)) throw Error('Need mutable in-memory window.__qaMyths = MYTHS for full inventory');
        selected.splice(0,selected.length,...inventory);
        expanded=true;
        for (let i=0;i<inventory.length;i++) await testFace(i,inventory.length,false);
        await dialog('openBrowse','catalog');
      }
      widget.index=0;widget.face='myth';widget.renderCard();
      await tick();
      const firstId=selected?.[0]?.id || result.rotating[0];
      widget.local.votes=[firstId];widget.local.seen=[firstId];widget.renderCard();
      await tick(); inspect(q('.myth-card'),'preview rank');
      if (q('.vote')?.getAttribute('aria-pressed')!=='true') fail('Synthetic upvote state');
      result.controls.push('rank','upvoted');
      // Exercise the feedback surfaces directly. Never dispatch a vote or
      // submit a question to get a success/error state.
      if (widget.announce && widget.notify) {
        for (const message of ['Upvoted as worth exploring.','Upvote removed.']) {
          widget.announce(message); await tick(); inspect(q('[data-live]'),'vote feedback');
        }
        widget.notify('The vote could not be saved. Please try again.');
        await tick(); inspect(q('.toast'),'vote error');
        result.controls.push('vote feedback');
      }
      for (const reduced of [false,true]) {
        widget.reduceMotion={matches:reduced};
        for (const paused of reduced?[true]:[false,true]) {
          widget.paused=paused;widget.applyMotion?.();await tick();
          inspect(q('.motion-control'),'motion');
          if (paused) {
            q('[data-action="replay"]')?.click();await tick();
            inspect(q('.toast'),'replay');
            if (reduced && q('[data-action="scene-replay"]')) {
              q('[data-action="scene-replay"]').click();await tick();
              inspect(q('.toast'),'reduced motion scene');
              result.controls.push('scene replay');
            }
          }
        }
      }
      result.controls.push('pause','resume','reduced motion','replay');
      widget.paused=true;
      widget.local.suggestions=[{id:'qa1',claim:privateText,kind:'doctor',delivery:'local'},
        {id:'qa2',claim:privateText,kind:'community',delivery:'submitted'}];
      widget.updateProgress?.();widget.updateTabs?.();
      widget.openSaved?.(); widget.selectTab?.('mine'); widget.renderMine?.(true);await tick();
      inspect(q('.mine-content'),'saved'); result.dialogs.push('Mine');
      const saved=all('.mine-content .saved-item h3,.mine-content .saved-item > p:not(.mine-explanation):not(.form-note)');
      protect('saved',saved.length>=2 && saved.every(el=>el.textContent===privateText));
      widget.selectTab?.('top'); result.controls.push('Mine','Top');
      await dialog('openForm','preview'); await dialog('openAbout','preview');
      const probe=document.createElement('div');
      probe.innerHTML='<div class="saved-item"><h3>Next myth</h3><p>Next myth</p></div><div class="thread-message"><p>Next myth</p></div><div class="mine-private-context"><p>Next myth</p></div><textarea>Next myth</textarea>';
      root.append(probe);await tick();
      protect('saved headings, paragraphs, replies, context and textarea',
        [...probe.querySelectorAll('h3,p,textarea')].every(e=>e.textContent===privateText));
      probe.remove();
      widget.local.suggestions=[];
      if (widget.renderConnection) {
        widget.liveRequested=true;widget.liveStatus='loading';widget.renderConnection();await tick();
        inspect(q('.connection-status'),'connecting');inspect(q('.preview-label'),'connecting label');
        widget.liveStatus='ready';
      }
      widget._transport={}; widget.remoteVotes={[firstId]:2};widget.remoteVoted=[firstId];
      widget.serviceState={ownTickets:[{id:'qa-ticket',claim:privateText,context:privateText,
        messages:[{role:'reviewer',body:privateText}],status:'received',wantsReply:true}],
        communityCandidates:[{title:privateText,status:'candidate',votes:3,id:'qa-topic'}],voted:[]};
      widget.renderConnection?.();widget.renderCard();await tick();
      inspect(q('.myth-card'),'connected rank'); inspect(q('.preview-label'),'connection label');
      await dialog('openForm','connected'); await dialog('openAbout','connected');
      if (notices.preview===notices.connected) fail('Preview and connected notices are identical');
      if (widget.openCommunity) {
        widget.selectTab('mine');widget.renderMine(true);await tick();
        inspect(q('.mine-content'),'inbox');
        for (const s of ['.inbox-item h3','.mine-private-context p','.thread-message p'])
          protect(s,txt(s)===privateText);
        const reply=q('.followup-form textarea');if (reply) reply.value=privateText;
        widget.renderMine(true);await tick();
        protect('follow-up',q('.followup-form textarea')?.value===privateText);
        await dialog('openCommunity','connected');
        widget.selectTab('top');
      }
      if (widget.renderConnection) {
        widget.liveStatus='error';widget._transport=null;widget.renderConnection();widget.renderCard();await tick();
        inspect(q('.connection-status'),'connection error'); inspect(q('.preview-label'),'connection error label');
      }
    } catch (error) { fail('Widget audit: '+String(error.message||error).slice(0,180)); }
    finally {
      if (expanded) selected.splice(0,selected.length,...original);
      for (const k of keys) {
        if (snapshot[k]) Object.defineProperty(widget,k,snapshot[k]);
        else delete widget[k];
      }
      try {
        widget.closeModal?.();widget.renderCard();widget.updateProgress?.();widget.updateTabs?.();widget.applyMotion?.();
        for (const [selector,nodes,hidden] of originalMarkup) {
          const element=q(selector);
          if (element && hidden!==undefined) { element.replaceChildren(...nodes); element.hidden=hidden; }
        }
        await tick();
      } catch (error) {fail('Widget restore: '+error.message);}
    }
    result.ids=[...checks];result.tested=checks.size;
    if (result.tested!==result.total) fail('Incomplete card inventory');
    result.elapsedMs=Math.round(performance.now()-elapsed);
    return result;
  },cards);
}
module.exports=checkDeck;
module.exports.checkDeck=checkDeck;
