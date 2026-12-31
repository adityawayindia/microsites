// Optional regression test. Start preview.cjs first. Use a clean example folder.
const { chromium, webkit } = require('playwright');
const assert = require('node:assert/strict');
const base='http://127.0.0.1:4178/';
(async()=>{
  const browser=process.argv.includes('--webkit') ? await webkit.launch()
    : await chromium.launch(process.env.CHROME_PATH ? {executablePath:process.env.CHROME_PATH} : {});
  try {
    for (const width of [375,768,1440]) {
      const p=await browser.newPage({viewport:{width,height:830},reducedMotion:'no-preference'});
      p.setDefaultTimeout(5000);
      const dropdown=width>640;
      const control=p.locator(dropdown?'.read-toggle':'.read-in-label');
      const icon=control.locator('svg');
      await p.addInitScript(()=>{
        window.glowEvents=[];
        for(const type of ['animationstart','animationcancel','animationend'])
          document.addEventListener(type,e=>{
            if(e.animationName==='read-border-glow') window.glowEvents.push(type);
          });
      });
      await p.goto(base);
      await icon.waitFor();
      await p.waitForFunction(()=>document.querySelector('.read-in-intro,.read-icon-intro'));
      assert.equal(await icon.getAttribute('aria-hidden'),'true');
      assert.equal(await icon.locator('text').textContent(),'अ');
      assert.deepEqual(await icon.evaluate(el=>[el.clientWidth,el.clientHeight]),dropdown?[24,23]:[22,22]);
      const timing=await icon.locator('g').evaluateAll(groups=>groups.map(g=>{
        const s=getComputedStyle(g);
        return [s.animationName,s.animationDuration,s.animationDelay];
      }));
      assert.deepEqual(timing,[['read-left','1s','0.5s'],['read-right','0.94s','0.56s']]);
      if(dropdown){
        assert.deepEqual(await control.evaluate(e=>{
          const rim=getComputedStyle(e,'::before');
          return [getComputedStyle(e).animationName,rim.animationName,rim.animationDelay,rim.animationDuration,rim.animationIterationCount,rim.pointerEvents];
        }),['none','read-border-glow','0.2s','2.4s','1','none']);
        await p.waitForFunction(()=>window.glowEvents.includes('animationstart'));
        const glow=await control.evaluate(el=>{
          const rim=getComputedStyle(el,'::before');
          return [rim.borderTopColor===getComputedStyle(el).color,rim.boxShadow!=='none'];
        });
        assert.deepEqual(glow,[true,true]);
        await p.locator('h1').click();
        await p.keyboard.press('Shift');
        await p.mouse.wheel(0,10);
        await icon.click();
        assert.equal(await control.evaluate(e=>getComputedStyle(e,'::before').animationName),'read-border-glow');
      }
      await p.locator('[data-locale="hi"]').click();
      await p.waitForFunction(()=>document.documentElement.lang==='hi');
      assert.equal(await p.locator('.read-in-intro,.read-icon-intro').count(),0);
      if(dropdown){
        await p.waitForFunction(()=>window.glowEvents.includes('animationend'));
        assert.deepEqual(await p.evaluate(()=>window.glowEvents),['animationstart','animationend']);
        assert.equal(await control.evaluate(e=>getComputedStyle(e,'::before').animationName),'none');
      }
      await p.close();
      console.log('Icon motion passed',width);
    }
    for (const width of [375,640,641,768,1024,1200,1201,1440]) {
      const p=await browser.newPage({viewport:{width,height:830},reducedMotion:'reduce'});
      const errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      p.setDefaultTimeout(5000);
      await p.goto(base);
      const dropdown=width>640;
      const booking=p.locator('#openBookingBtn');
      const checkBookingGap=async()=>{
        if(width<=1200) return;
        await p.evaluate(()=>document.fonts.ready.then(()=>true));
        const translate=await p.locator('.read-toggle').boundingBox();
        const book=await booking.boundingBox();
        assert(translate && book && book.y<translate.y+translate.height && translate.y<book.y+book.height);
        assert.equal(book.x-(translate.x+translate.width),12,'Desktop booking gap at '+width);
      };
      const lang=async code=>{
        if(dropdown) await p.locator('.read-toggle').click();
        await p.locator('[data-locale="'+code+'"]').click();
        await p.waitForFunction(c=>document.documentElement.lang===c,code);
        const selected=p.locator('.read-in-options button[aria-pressed="true"]');
        assert.equal(await selected.getAttribute('data-locale'),code);
        if(dropdown){
          assert.equal(await p.locator('.read-toggle span').textContent(),await selected.textContent());
          assert.equal(await p.locator('.read-toggle').getAttribute('aria-expanded'),'false');
          await checkBookingGap();
        }
      };
      await p.locator('[data-locale="hi"]').waitFor({state:'attached'});
      assert.equal(await p.locator('.read-toggle').isVisible(),dropdown);
      assert.equal(await p.locator('.read-in-options').isVisible(),!dropdown);
      await checkBookingGap();
      if(width>1200){
        await booking.evaluate(el=>el.hidden=true);
        assert.equal(await p.locator('.nav-actions').isVisible(),false);
        await booking.evaluate(el=>el.hidden=false);
        await checkBookingGap();
      }
      const bubbles=p.locator(dropdown?'.read-toggle svg g':'.read-in-label svg g');
      assert.deepEqual(await bubbles.evaluateAll(gs=>gs.map(g=>getComputedStyle(g).animationName)),['none','none']);
      if(dropdown){
        const toggle=p.locator('.read-toggle');
        assert.equal(await toggle.evaluate(e=>getComputedStyle(e,'::before').animationName),'none');
        const fill=()=>toggle.evaluate(el=>getComputedStyle(el).backgroundColor);
        const rest=await fill();
        assert.notEqual(rest,'rgba(0, 0, 0, 0)');
        assert.equal(await toggle.evaluate(el=>getComputedStyle(el).borderTopColor),'rgba(0, 0, 0, 0)');
        await toggle.hover();
        const hover=await fill();
        assert.notEqual(hover,rest);
        await p.mouse.move(0,0);
        await toggle.press('Enter');
        assert.equal(await fill(),hover);
        const menu=p.locator('.read-in-options');
        // Temporarily change both site tokens while the menu is open.
        const palette=()=>toggle.evaluate(el=>{
          const list=document.getElementById(el.getAttribute('aria-controls'));
          const selected=list.querySelector('[aria-pressed=true]');
          const menuStyle=getComputedStyle(list);
          return {
            ink:getComputedStyle(el).color,fill:getComputedStyle(el).backgroundColor,
            icon:getComputedStyle(el.querySelector('svg')).stroke,
            glyph:getComputedStyle(el.querySelector('svg text')).fill,
            arrow:getComputedStyle(el,'::after').borderTopColor,
            check:getComputedStyle(selected,'::after').borderRightColor,
            selected:getComputedStyle(selected).backgroundColor,
            surface:menuStyle.backgroundColor,border:menuStyle.borderTopColor,shadow:menuStyle.boxShadow
          };
        });
        const originalTheme=await palette();
        const theme=await p.addStyleTag({content:':root{--brand-dark:#57288c;--surface:#faf8ff}'});
        const changed=await palette();
        for(const key of Object.keys(changed)) assert.notEqual(changed[key],originalTheme[key],key);
        for(const key of ['ink','icon','arrow','check']) assert.equal(changed[key],'rgb(87, 40, 140)',key);
        assert.equal(changed.surface,'rgb(250, 248, 255)');
        assert.equal(changed.glyph,changed.surface);
        await theme.evaluate(el=>el.remove());
        assert.deepEqual(await palette(),originalTheme);
        const triggerBox=await toggle.boundingBox();
        const menuBox=await menu.boundingBox();
        assert.equal(menuBox.width,triggerBox.width);
        assert.equal(menuBox.x,triggerBox.x);
        const longOption=p.locator('[data-locale="hi"]');
        const original=await longOption.textContent();
        await longOption.evaluate(el=>el.textContent='Português (Brasil) (preparing)');
        const expandedBox=await menu.boundingBox();
        assert.equal(expandedBox.width,Math.max(triggerBox.width,166));
        assert.equal(expandedBox.x+expandedBox.width,triggerBox.x+triggerBox.width);
        assert(await menu.evaluate(el=>el.scrollWidth<=el.clientWidth));
        await longOption.evaluate((el,text)=>el.textContent=text,original);
        await toggle.evaluate(el=>el.style.minWidth='190px');
        const wideButton=await toggle.boundingBox();
        const wideMenu=await menu.boundingBox();
        assert.equal(wideMenu.width,wideButton.width);
        assert.equal(wideMenu.x,wideButton.x);
        await toggle.evaluate(el=>el.style.removeProperty('min-width'));
        await p.keyboard.press('End');
        assert.equal(await p.evaluate(()=>document.activeElement.dataset.locale),'hi');
        await p.keyboard.press('Escape');
        assert.equal(await p.locator('.read-toggle').getAttribute('aria-expanded'),'false');
        assert.equal(await toggle.evaluate(el=>getComputedStyle(el).outlineWidth),'2px');
      }
      await p.evaluate(()=>{
        const e=document.createElement('div');
        e.innerHTML='<input value="Services"><span translate="no">Services</span><div id="chatbotMessages" aria-label="Chat messages">Services</div><a class="video-poster" aria-label="Watch video — Services"></a><i class="gallery-item" aria-label="Practice photograph 2 of 4"></i><div data-legal-credentials>Registration No. 12345</div><a href="#fixed">Services</a>';
        e.id='probe';document.body.append(e);
      });
      await lang('hi');
      if(width===640){
        for (const next of [641,640]) {
          await p.setViewportSize({width:next,height:830});
          await p.locator('.read-toggle').waitFor({state:next>640?'visible':'hidden'});
          assert.equal(await p.locator('.read-in-options').isVisible(),next<=640);
          assert.equal(await p.locator('#siteLanguage').inputValue(),'hi');
        }
      }
      assert.equal(await p.locator('h1').textContent(),'सेवाएँ');
      assert.equal(await p.locator('.brand').textContent(),'सामान्य चिकित्सा');
      const name=p.locator('[data-l10n-fact="doctor_name"]');
      assert.equal(await name.textContent(),'डॉ. एग्ज़ाम्पल');
      const widget=p.locator('demo-myths');
      assert.equal(await widget.locator('.question').textContent(),'क्या चाँद अपनी रोशनी खुद पैदा करता है?');
      assert.equal(await widget.locator('button').textContent(),'उत्तर देखें');
      // Exercise labels that are composed at runtime and a panel created after switching.
      await p.evaluate(()=>{
        const r=document.querySelector('demo-myths').shadowRoot;
        const box=document.createElement('section');
        box.id='late-panel';
        box.innerHTML='<div role="dialog" aria-label="Browse myths"><h3>Show all 4</h3>'+
          '<div class="saved-item"><h3>Services</h3><p>Services</p><small>Saved on this device</small></div>'+
          '<div class="thread-message"><p>Services</p></div><div class="mine-private-context"><p>Services</p></div>'+
          '<textarea placeholder="Your question">Services</textarea></div>'+
          '<div class="rank">Preview rank — · 2 upvotes</div>'+
          '<span class="busters">'+[...'BUSTERS'].map(c=>'<span>'+c+'</span>').join('')+'</span>';
        r.append(box);
        r.querySelector('.question').setAttribute('aria-label','Answer to myth 2 of 4: The Moon');
      });
      const panel=widget.locator('#late-panel');
      const verifyPanel=async hi=>{
        const pair=(en,translated)=>hi?translated:en;
        assert.equal(await panel.locator('[role=dialog]').getAttribute('aria-label'),pair('Browse myths','मिथक देखें'));
        assert.equal(await panel.locator('[role=dialog] > h3').textContent(),pair('Show all 4','सभी 4 देखें'));
        assert.equal(await panel.locator('small').textContent(),pair('Saved on this device','इस डिवाइस पर सहेजा गया'));
        assert.equal(await panel.locator('textarea').getAttribute('placeholder'),pair('Your question','आपका सवाल'));
        assert.equal(await panel.locator('textarea').inputValue(),'Services');
        for (const sel of ['.saved-item h3','.saved-item p','.thread-message p','.mine-private-context p'])
          assert.equal(await panel.locator(sel).textContent(),'Services');
        assert.equal(await panel.locator('.rank').textContent(),pair('Preview rank — · 2 upvotes','पूर्वावलोकन रैंक — · 2 वोट'));
        assert.equal(await panel.locator('.busters').textContent(),pair('BUSTERS','भंजक'));
        assert.equal(await widget.locator('.question').getAttribute('aria-label'),pair('Answer to myth 2 of 4: The Moon','मिथक का उत्तर 2 / 4: चंद्रमा'));
        assert.equal(await p.locator('#chatbotMessages').getAttribute('aria-label'),pair('Chat messages','चैट संदेश'));
        assert.equal(await p.locator('.video-poster').getAttribute('aria-label'),pair('Watch video — Services','वीडियो देखें — सेवाएँ'));
        assert.equal(await p.locator('.gallery-item').getAttribute('aria-label'),pair('Practice photograph 2 of 4','क्लिनिक का चित्र 2 / 4'));
        assert.equal(await p.locator('[data-legal-credentials]').textContent(),pair('Registration No. 12345','पंजीकरण संख्या 12345'));
      };
      await verifyPanel(true);
      await lang('en');
      await verifyPanel(false);
      await lang('hi');
      await verifyPanel(true);
      await widget.locator('button').click();
      assert.equal(await widget.locator('.answer').textContent(),'नहीं। यह सूर्य की रोशनी को परावर्तित करता है।');
      await lang('en');
      assert.equal(await widget.locator('.answer').textContent(),'No. It reflects sunlight.');
      await lang('hi');
      assert.equal(await widget.locator('.answer').textContent(),'नहीं। यह सूर्य की रोशनी को परावर्तित करता है।');
      assert.equal(await p.locator('[data-i18n-extra]').textContent(),'कॉल करें');
      assert.equal(await p.locator('#probe input').inputValue(),'Services');
      assert.equal(await p.locator('#probe span').textContent(),'Services');
      assert.equal(await p.locator('#chatbotMessages').textContent(),'Services');
      assert.equal(await p.locator('#probe a[href]').getAttribute('href'),'#fixed');
      assert.equal(await p.locator('.read-in-credit img').evaluate(e=>e.decode().then(()=>e.naturalWidth>0)),true);
      await p.locator('#demo').click();
      assert.equal(await p.locator('#output').textContent(),'कृपया तारीख चुनें।');
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await p.reload();
      await p.waitForFunction(()=>document.documentElement.lang==='hi');
      await p.locator('[data-locale="hi"]').waitFor({state:'attached'});
      await checkBookingGap();
      assert.equal(await name.textContent(),'डॉ. एग्ज़ाम्पल');
      assert.equal(await p.locator('.brand').textContent(),'सामान्य चिकित्सा');
      assert.equal(await widget.locator('.question').textContent(),'क्या चाँद अपनी रोशनी खुद पैदा करता है?');
      await lang('en');
      assert.equal(await p.locator('h1').textContent(),'Services');
      assert.equal(await name.textContent(),'Dr. Example');
      assert.equal(await p.locator('.brand').textContent(),'General Medicine');
      assert.equal(await widget.locator('.question').textContent(),'Does the Moon make its own light?');
      assert.equal(await widget.locator('button').textContent(),'Reveal answer');
      assert.equal(await p.locator('[data-i18n-extra]').textContent(),'Call');
      assert.equal(await p.locator('.read-in-credit').count(),0);
      assert.deepEqual(errors,[]);
      await p.close();
      console.log('Passed',width);
    }
    // Two stacked header rows must not trade places between pointerdown and click.
    {
      const p=await browser.newPage({viewport:{width:641,height:830},reducedMotion:'reduce'});
      p.setDefaultTimeout(5000);
      await p.goto(base);
      await p.locator('.read-toggle').waitFor();
      await p.evaluate(()=>{
        const h=document.querySelector('.site-header');
        const wrapper=document.createElement('div');
        wrapper.className='rays-topbar';
        wrapper.style.cssText='position:sticky;top:0;z-index:5';
        h.before(wrapper);
        wrapper.innerHTML='<div class="rays-top-strip" style="height:80px">Verification</div>';
        wrapper.append(h);
        h.style.position='relative';
        document.querySelector('main').style.minHeight='1800px';
      });
      for(const width of [640,360,320]){
        await p.setViewportSize({width,height:830});
        await p.locator('.read-in-label').waitFor();
        await p.evaluate(async()=>{
          document.activeElement?.blur();
          window.scrollTo(0,0);
          // Allow the scroll listener to record the new origin before scrolling down again.
          await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())));
        });
        await p.waitForFunction(()=>!document.querySelector('.read-away'));
        await p.evaluate(()=>window.scrollTo(0,350));
        await p.waitForFunction(()=>document.querySelector('.read-away'));
        const strip=await p.locator('.rays-top-strip').boundingBox();
        const bar=await p.locator('.read-in-bar').boundingBox();
        assert(bar.y>=strip.y+strip.height-1);
        for(const code of ['hi','en']){
          await p.locator('[data-locale="'+code+'"]').click();
          await p.waitForFunction(c=>document.documentElement.lang===c,code);
        }
      }
      await p.close();
      console.log('Stacked mobile header passed');
    }
    for(const mode of ['ready','english-only','disabled','pending','failed']) {
      const p=await browser.newPage({viewport:{width:1024,height:830}});
      p.setDefaultTimeout(5000);
      await p.addInitScript(()=>{
        window.pickerFrames=0;
        function check() {
          if([...document.querySelectorAll('.language-picker,.read-toggle,.read-in-bar,#siteLanguage')]
            .some(node=>node.getClientRects().length)) window.pickerFrames++;
          requestAnimationFrame(check);
        }
        requestAnimationFrame(check);
      });
      let release;
      const gate=new Promise(resolve=>{release=resolve});
      await p.route('**/language_manifest.json',async route=>{
        await gate;
        if(mode==='failed') return route.fulfill({status:503,body:''});
        const response=await route.fetch(),json=await response.json();
        if(mode==='english-only')delete json.languages.hi;
        if(mode==='pending')json.languages.hi.status='pending';
        await route.fulfill({response,json});
      });
      await p.goto(base,{waitUntil:'domcontentloaded'});
      if(mode==='disabled') await p.evaluate(()=>document.querySelector('#siteLanguage').disabled=true);
      const frames=()=>p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(window.pickerFrames)))));
      assert.equal(await frames(),0);
      release();
      await p.waitForFunction(()=>document.querySelector('#siteLanguage').options.length>0);
      if(mode==='ready'){
        await p.locator('.read-toggle').click();
        await p.locator('[data-locale="hi"]').click();
        await p.waitForFunction(()=>document.documentElement.lang==='hi');
      } else {
        assert.equal(await frames(),0);
        await p.setViewportSize({width:375,height:830});
        assert.equal(await frames(),0);
        if(mode==='pending'){
          await p.evaluate(()=>document.querySelector('#siteLanguage option[value="hi"]').disabled=false);
          await p.locator('[data-locale="hi"]').waitFor();
        }
      }
      await p.close();
      console.log('Delayed eligibility passed',mode);
    }
    for(const mode of ['bad-id','broken-catalog','missing-config']) {
      const p=await browser.newPage();
      p.setDefaultTimeout(5000);
      await p.route('**/language_manifest.json',async route=>{
        const response=await route.fetch(),json=await response.json();
        if(mode==='bad-id')json.micrositeId++;
        await route.fulfill({response,json});
      });
      if(mode==='broken-catalog')await p.route('**/drafts/locales/hi.json*',r=>r.fulfill({json:{}}));
      if(mode==='missing-config')await p.route('**/example.html*',async r=>{
        const response=await r.fetch();
        await r.fulfill({response,body:(await response.text()).replace(/<script id="digidr-i18n-config".*?<\/script>/,'').replace('<script defer src="./script/language.js"></script>','')});
      });
      await p.goto(base+'example.html?lang=hi');
      if(mode==='broken-catalog') await p.waitForFunction(()=>document.querySelector('#languageStatus').textContent.includes('Could not load'));
      else if(mode!=='missing-config') await p.waitForFunction(()=>document.querySelector('#siteLanguage').options.length>0);
      if(mode!=='broken-catalog')assert.equal(await p.locator('.read-in-bar').count(),0);
      assert.equal(await p.locator('h1').textContent(),'Services');
      await p.close();
      console.log('Passed',mode);
    }
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
