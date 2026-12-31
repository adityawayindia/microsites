  // Restore the generated media labels exactly, keeping video links and analytics intact.
  const mediaLabels = new WeakMap();
  function refreshMediaLabels() {
    const api = window.micrositeLanguage;
    if (!api?.message) return;
    const translate = value => api.message('home',value);
    for (const item of document.querySelectorAll('.video-poster, .gallery-item, .gallery-item img')) {
      const attr = item.matches('img') ? 'alt' : 'aria-label';
      const current = item.getAttribute(attr);
      if (!current) continue;
      const state = mediaLabels.get(item);
      const source = state && state.output === current ? state.source : current;
      const photo = /^(Enlarge practice photograph|Practice photograph) (\d+) of (\d+)$/.exec(source);
      const image = /^(Open image:|Enlarge:) (.+)$/.exec(source);
      const video = item.matches('.video-poster') && source.match(/^(.+?) — (.+)$/);
      if (!photo && !image && !video) continue;
      let output = translate(source);
      if (output === source && document.documentElement.lang !== 'en') {
        if (photo) output = translate(photo[1])+' '+photo[2]+' '+translate('of')+' '+photo[3];
        if (image) output = translate(image[1])+' '+translate(image[2]);
        if (video) output = translate(video[1])+' — '+translate(video[2]);
      }
      mediaLabels.set(item,{source,output});
      if (current !== output) item.setAttribute(attr,output);
    }
  }
  document.addEventListener('site-language-change',refreshMediaLabels);
  window.addEventListener('load',refreshMediaLabels,{once:true});
  refreshMediaLabels();

