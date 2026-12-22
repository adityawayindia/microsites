(function initResearchPapers() {
  const section = document.getElementById('research-papers');
  const shortcuts = document.querySelectorAll('[data-paper-titles]');
  const hasText = value => value.replace(/\{\{[^{}]*\}\}/g, '').trim().length > 0;


  // Standalone press coverage. All pages use this same list for Research links.
  const articles = [
    {
      title: '70-YO Doctor Treats Patients for Free in Remote Sunderbans For Over 20 Years',
      publication: 'The Better India',
      year: '2023',
      link: 'https://thebetterindia.com/336663/padma-shri-doctor-arunoday-mondal-sujan-free-medical-centre-sundarbans-west-bengal/'
    },
    {
      title: 'Recognition at last for unsung heroes at 71st Republic Day',
      publication: 'The New Indian Express',
      year: '2020',
      link: 'https://www.newindianexpress.com/india/2020/Jan/27/recognition-at-last-for-unsung-heroes-at-71st-republic-day-2094966.html'
    }
  ].filter(article => hasText(article?.title || ''));

  if (!articles.length) {
    section?.remove();
    shortcuts.forEach(link => link.remove());
    return;
  }

  if (section) {
    const template = section.querySelector('#research-article');
    const list = section.querySelector('.research-list');
    for (const article of articles) {
      const item = template.content.cloneNode(true);
      item.querySelector('h3').textContent = article.title;
      item.querySelector('.research-year [data-paper-value]').textContent = article.year || '';
      item.querySelector('.research-journal [data-paper-value]').textContent = article.publication || '';
      const link = item.querySelector('.research-link');
      link.setAttribute('href', article.link || '');
      link.setAttribute('aria-label', 'View ' + article.title + ' (opens in a new tab)');
      link.dataset.gaLabel = article.title;
      for (const value of item.querySelectorAll('[data-paper-value]')) {
        if (!hasText(value.textContent)) value.parentElement.remove();
      }
      if (!/^https?:\/\//i.test(article.link || '')) link.remove();
      for (const row of item.querySelectorAll('.research-meta, .research-card-bottom')) {
        if (!row.childElementCount) row.remove();
      }
      list.append(item);
    }
    template.remove();
    section.hidden = false;
  }
  shortcuts.forEach(link => { link.hidden = false; });
})();

(function initHeartVideos() {
  const section = document.getElementById('heart-videos');
  if (!section) return;
  const list = section.querySelector('.video-list');
  const channelHosts = ['youtube.com', 'www.youtube.com', 'm.youtube.com'];
  const embedHosts = [...channelHosts, 'www.youtube-nocookie.com', 'youtube-nocookie.com'];
  const idPattern = /^[\w-]{11}$/;

  function publicUrl(value) {
    if (!value || /[{}]|%7[bd]/i.test(value)) return null;
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password ? url : null;
    } catch { return null; }
  }
  function youtubeId(url) {
    if (!url || url.port) return '';
    const path = url.pathname.replace(/\/$/, '');
    let id;
    if (url.hostname === 'youtu.be' || url.hostname === 'www.youtu.be') id = path.slice(1);
    else if (embedHosts.includes(url.hostname)) {
      if (path === '/watch') id = url.searchParams.get('v');
      else if (path === '/playlist') id = 'videoseries';
      else id = path.match(/^\/(?:embed|shorts|live)\/([\w-]{11})$/)?.[1];
    }
    if (!idPattern.test(id || '') || (id === 'videoseries' && !url.searchParams.get('list'))) return '';
    return id;
  }

  const channel = section.querySelector('.video-channel-link');
  if (channel) {
    const url = publicUrl(channel.getAttribute('href'));
    if (!url || url.port || !channelHosts.includes(url.hostname)) channel.remove();
  }

  let validCount = 0;
  for (const widget of list.querySelectorAll('.video-widget')) {
    const frame = widget.querySelector('.video-embed').content.querySelector('iframe');
    const poster = widget.querySelector('.video-poster');
    const watch = publicUrl(poster.getAttribute('href'));
    const embed = publicUrl(frame.getAttribute('src'));
    const embedId = embed?.pathname.startsWith('/embed/') && embedHosts.includes(embed.hostname) ? youtubeId(embed) : '';
    const watchId = youtubeId(watch);
    const suppliedId = (widget.dataset.videoId || '').trim();
    const id = idPattern.test(suppliedId) && suppliedId !== 'videoseries' ? suppliedId : embedId || watchId;
    if (!id || validCount === 6) { widget.remove(); continue; }
    validCount++;
    widget.dataset.videoId = id;

    // Keep matching publisher URLs verbatim, including their player options.
    const playlist = (id === embedId && embed.searchParams.get('list')) || (id === watchId && watch.searchParams.get('list'));
    if (watchId !== id) {
      const destination = new URL(id === 'videoseries' ? 'https://www.youtube.com/playlist' : 'https://www.youtube.com/watch');
      if (id !== 'videoseries') destination.searchParams.set('v', id);
      if (playlist) destination.searchParams.set('list', playlist);
      poster.href = destination.href;
    }
    if (embedId !== id) {
      const player = new URL('https://www.youtube-nocookie.com/embed/' + id);
      player.searchParams.set('autoplay', '1');
      player.searchParams.set('playsinline', '1');
      if (playlist) player.searchParams.set('list', playlist);
      if (watchId === id) {
        const start = watch.searchParams.get('start') || watch.searchParams.get('t');
        if (/^\d+s?$/.test(start || '')) player.searchParams.set('start', start.replace(/s$/, ''));
      }
      frame.src = player.href;
    }

    const title = frame.title.trim();
    frame.title = title && !title.includes('{{') ? title : 'YouTube video';
    widget.querySelector('h3').textContent = frame.title;
    for (const field of widget.querySelectorAll('.video-date, .video-description')) {
      if (!field.textContent.trim() || field.textContent.includes('{{')) field.remove();
    }
    const action = poster.dataset.playLabel?.trim();
    const label = action && !action.includes('{{') ? action : 'Play video';
    poster.setAttribute('aria-label', label + ' — ' + frame.title);
    poster.dataset.gaLabel = frame.title;

    const thumbnail = poster.querySelector('.video-thumbnail');
    const supplied = publicUrl(thumbnail.dataset.src || thumbnail.getAttribute('src'));
    const fallback = id === 'videoseries' ? '' : 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg';
    thumbnail.removeAttribute('data-src');
    thumbnail.addEventListener('error', () => {
      if (fallback && thumbnail.src !== fallback) thumbnail.src = fallback;
      else thumbnail.remove();
    });
    if (supplied || fallback) thumbnail.src = supplied?.href || fallback;
    else thumbnail.remove();
  }
  if (!list.childElementCount) { section.remove(); return; }
  let activeVideo;
  const extraVideos = Array.from(list.children).slice(3);
  if (extraVideos.length) {
    const toggle = section.querySelector('.video-toggle');
    for (const card of extraVideos) card.hidden = true;
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const expand = toggle.getAttribute('aria-expanded') === 'false';
      for (const card of extraVideos) card.hidden = !expand;
      toggle.setAttribute('aria-expanded', String(expand));
      toggle.textContent = expand ? 'View less' : 'View more';
      if (expand) {
        extraVideos[0].querySelector('.video-poster').focus();
      } else if (activeVideo?.frame.closest('[hidden]')) {
        activeVideo.frame.replaceWith(activeVideo.poster);
        activeVideo = null;
      }
    });
  }
  section.hidden = false;

  // File previews use the thumbnail's watch link because YouTube embeds require an HTTP referrer.
  if (!['http:', 'https:'].includes(location.protocol)) return;
  list.addEventListener('click', event => {
    const poster = event.target.closest('.video-poster');
    if (!poster || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    // Use the award section's YouTube destination for this same film in the video list.
    const ceremony = document.querySelector('.ceremony');
    if (ceremony && youtubeId(publicUrl(ceremony.href)) === poster.closest('.video-widget').dataset.videoId) return;
    const template = poster.parentElement.querySelector('.video-embed');
    const frame = template.content.firstElementChild.cloneNode(true);
    event.preventDefault();
    if (activeVideo) activeVideo.frame.replaceWith(activeVideo.poster);
    poster.replaceWith(frame);
    frame.focus({ preventScroll: true });
    activeVideo = { frame, poster };
  });
})();
