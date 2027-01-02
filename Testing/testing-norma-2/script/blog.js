// Both pages use this renderer and a single site-owned array. Classic scripts
// keep the preview usable straight from disk, without a server or fetch().
(() => {
  const root = document.querySelector('main[data-blog]');
  if (!root) return;

  const { blog, listUrl, articleUrl } = root.dataset;
  const posts = Array.isArray(window.DigiDrBlogPosts) ? window.DigiDrBlogPosts : [];
  const params = new URLSearchParams(location.search);
  document.querySelector('.skip-link[href="#main-content"]')?.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    root.focus({ preventScroll: true });
    root.scrollIntoView({ behavior: 'instant' });
  });

  function el(tag, className, ...children) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children);
    return node;
  }

  // Only interface labels enter the language catalog. Keep editorial text
  // in its source language even when the document language changes.
  function original(node, post) {
    node.translate = false;
    node.setAttribute('data-i18n-ignore', '');
    node.lang = post.lang || post.inLanguage || 'en';
    return node;
  }

  function ui(key, text, tag = 'span', className = '') {
    const node = el(tag, className, text);
    node.dataset.l10n = 'blog.' + key;
    return node;
  }

  function icon(name) {
    const glyph = el('i', 'fa-solid fa-' + name);
    glyph.setAttribute('aria-hidden', 'true');
    return glyph;
  }

  function link(href, className, ...children) {
    const anchor = el('a', className, ...children);
    anchor.href = href;
    return anchor;
  }

  function photo(post, priority) {
    const image = el('img');
    original(image, post);
    image.alt = post.alt || '';
    if (post.focus) image.dataset.focus = post.focus;
    image.loading = priority ? 'eager' : 'lazy';
    if (priority) {
      image.fetchPriority = 'high';
      // Reserve the final frame before the browser starts downloading the image.
      function size(width, height) {
        image.width = width;
        image.height = height;
        image.classList.toggle('blog-landscape', width > height);
      }
      const width = Number(post.imageWidth);
      const height = Number(post.imageHeight);
      if (width > 0 && height > 0) size(width, height);
      image.onload = () => size(image.naturalWidth, image.naturalHeight);
    }
    image.src = post.image;
    return el('div', 'blog-photo', image);
  }

  function articlePhoto(post) {
    const image = el('img');
    original(image, post);
    image.alt = post.alt || post.title || '';
    image.fetchPriority = 'high';
    const button = el('button', 'blog-photo blog-enlarge', image, icon('expand'));
    button.type = 'button';
    button.setAttribute('aria-label', 'Enlarge image: ' + image.alt);
    button.setAttribute('aria-haspopup', 'dialog');
    function size(width, height) {
      if (!(width > 0 && height > 0)) return;
      const ratio = width / height;
      button.dataset.shape = ratio < 1 ? 'portrait' : ratio < 1.2 ? 'square' : ratio < 1.5 ? 'landscape' : 'wide';
      button.classList.toggle('blog-square', width === height);
      button.style.aspectRatio = width + ' / ' + height;
    }
    size(Number(post.imageWidth), Number(post.imageHeight));
    image.onload = () => {
      size(image.naturalWidth, image.naturalHeight);
      if (image.naturalWidth === image.naturalHeight) {
        button.style.setProperty('--blog-backdrop', 'url(' + JSON.stringify(image.currentSrc) + ')');
      }
    };
    image.onerror = () => button.remove();
    image.src = post.image;
    enableLightbox(button, image);
    return button;
  }

  function enableLightbox(button, image) {
    button.addEventListener('click', () => {
      const close = el('button', 'blog-dismiss', '×');
      close.type = 'button';
      close.autofocus = true;
      close.setAttribute('aria-label', 'Close image');
      const preview = image.cloneNode();
      preview.loading = 'eager';
      preview.removeAttribute('width');
      preview.removeAttribute('height');
      preview.tabIndex = 0;
      preview.setAttribute('role', 'button');
      preview.setAttribute('aria-label', 'Zoom image');
      preview.setAttribute('aria-pressed', 'false');
      const dialog = el('dialog', 'blog-lightbox', preview, close);
      preview.onclick = () => preview.setAttribute('aria-pressed', String(dialog.classList.toggle('is-zoomed')));
      dialog.setAttribute('aria-label', image.alt || 'Article image');
      close.onclick = () => dialog.close();
      dialog.onclick = event => {
        if (event.target === dialog) dialog.close();
      };
      dialog.addEventListener('keydown', event => {
        if (event.target === preview && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          if (!event.repeat) preview.click();
        }
        if (!dialog.classList.contains('is-zoomed')) return;
        const direction = { ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -60], ArrowDown: [0, 60] }[event.key];
        if (direction) {
          event.preventDefault();
          dialog.scrollBy(...direction);
        }
      });
      dialog.onclose = () => {
        dialog.remove();
        button.focus({ preventScroll: true });
      };
      document.body.append(dialog);
      dialog.showModal();
    });
  }

  // Keep sources inert until the selected article is rendered. Search and card
  // excerpts also parse the body, but should never download its images.
  function bodyImage(source) {
    const src = source.getAttribute('src')?.trim();
    if (!src) return null;
    let url;
    try { url = new URL(src, document.baseURI); }
    catch { return null; }
    const localAsset = location.protocol === 'file:' && url.href.startsWith(new URL('./', document.baseURI).href);
    if (!localAsset && !['https:', 'http:'].includes(url.protocol)) return null;
    const image = el('img');
    image.dataset.src = url.href;
    image.alt = source.getAttribute('alt')?.trim() || '';
    image.loading = 'lazy';
    image.decoding = 'async';
    if (source.width > 0 && source.height > 0) {
      image.width = source.width;
      image.height = source.height;
    }
    return image;
  }

  function renderBodyImages(prose, post) {
    for (const image of prose.querySelectorAll('img[data-src]')) {
      original(image, post);
      const caption = image.closest('figure')?.querySelector('figcaption')?.textContent.trim();
      const label = image.alt || caption || 'Article image';
      // Preserve editor-provided links without nesting a button inside a link.
      const linked = image.closest('a[href]');
      const frame = linked ? image : el('button', 'blog-enlarge');
      if (!linked) {
        frame.type = 'button';
        frame.setAttribute('aria-label', 'Enlarge image: ' + label);
        frame.setAttribute('aria-haspopup', 'dialog');
        image.replaceWith(frame);
        frame.append(image, icon('expand'));
        enableLightbox(frame, image);
      } else if (!image.alt) {
        image.alt = label;
      }
      frame.classList.add('blog-inline-photo');
      image.onload = () => {
        const ratio = image.naturalWidth / image.naturalHeight;
        frame.dataset.shape = ratio < 1 ? 'portrait' : ratio === 1 ? 'square' : 'landscape';
      };
      image.onerror = () => frame.replaceWith(image.alt);
      image.src = image.dataset.src;
      delete image.dataset.src;
    }
  }

  // Parse in an inert template. Only newly constructed, allowed nodes enter
  // the live page. Editor colours, classes, event handlers and embeds stay out.
  const inlineTags = new Set('a b strong i em u ins s strike del sub sup mark small code kbd q cite abbr br wbr span'.split(' '));
  const blockTags = new Set('p div h2 h3 h4 h5 h6 ul ol li dl dt dd blockquote pre hr table caption thead tbody tfoot tr th td figure figcaption'.split(' '));
  function richText(html) {
    const out = document.createDocumentFragment();
    if (!html) return out;
    if (!/[<&]/.test(html)) {
      out.append(html);
      return out;
    }
    const template = document.createElement('template');
    template.innerHTML = html;
    function copy(source, parent) {
      for (const child of source.childNodes) {
        if (child.nodeType === Node.TEXT_NODE) {
          parent.append(child.data);
          continue;
        }
        if (child.nodeType !== Node.ELEMENT_NODE || child.namespaceURI !== document.documentElement.namespaceURI ||
            child.matches('script,style,iframe,object,embed,template,noscript,form,textarea,button,select')) continue;
        const tag = child.localName === 'h1' ? 'h2' : child.localName;
        if (tag === 'img') {
          const image = bodyImage(child);
          if (image) parent.append(image);
          continue;
        }
        if (!inlineTags.has(tag) && !blockTags.has(tag)) {
          copy(child, parent);
          continue;
        }
        const node = el(tag);
        if (child.lang && /^[a-z]{2,8}(-[a-z0-9]{1,8})*$/i.test(child.lang)) node.lang = child.lang;
        if (tag === 'a') {
          const href = child.getAttribute('href')?.trim();
          if (href) {
            try {
              const url = new URL(href, 'https://example.invalid/');
              if (['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol)) node.href = href;
            } catch { /* Keep the label of a malformed link as plain text. */ }
          }
          if (node.href && child.target === '_blank') {
            node.target = '_blank';
            node.rel = 'noopener noreferrer';
          }
        }
        if (tag === 'ol' && child.hasAttribute('start')) node.start = child.start;
        if (tag === 'th' && /^(row|col|rowgroup|colgroup)$/.test(child.scope)) node.scope = child.scope;
        if (tag === 'th' || tag === 'td') {
          node.colSpan = child.colSpan;
          node.rowSpan = child.rowSpan;
        }
        // Some editors encode emphasis on spans instead of semantic tags.
        const style = child.style;
        if (style.fontWeight === 'bold' || Number(style.fontWeight) >= 600) node.style.fontWeight = '700';
        if (style.fontStyle === 'italic') node.style.fontStyle = 'italic';
        if (style.textDecorationLine) node.style.textDecorationLine = style.textDecorationLine;
        copy(child, node);
        parent.append(node);
      }
    }
    copy(template.content, out);
    return out;
  }

  function articleBody(post) {
    const body = document.createDocumentFragment();
    if (post.bodyHtml?.trim()) return richText(post.bodyHtml);
    const content = post.content?.trim();
    if (content) {
      if (/<[a-z][^>]*>/i.test(content)) return richText(content);
      const paragraph = el('p', 'blog-plain', content);
      body.append(paragraph);
      return body;
    }
    for (const section of post.sections || []) {
      if (section.heading) body.append(el('h2', '', section.heading));
      for (const text of section.paragraphs || []) {
        const fragment = richText(text);
        const hasBlocks = Array.from(fragment.children).some(node => blockTags.has(node.localName));
        body.append(hasBlocks ? fragment : el('p', '', fragment));
      }
    }
    return body;
  }

  function styleHashtags(prose) {
    const walker = document.createTreeWalker(prose, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.data.includes('#') && !node.parentElement.closest('pre,code,kbd')) nodes.push(node);
    }
    for (const node of nodes) {
      const parts = node.data.split(/(#[\p{L}_][\p{L}\p{M}\p{N}_]*)/gu);
      if (parts.length > 1) node.replaceWith(...parts.map((part, i) =>
        i % 2 && !/[\p{L}\p{M}\p{N}_/]/u.test(parts[i - 1].slice(-1))
          ? el('span', 'blog-hashtag', part) : part));
    }
  }

  // Index visible words only, without counting tag names or link URLs.
  const textIndex = new Map();
  function indexedText(post) {
    if (!textIndex.has(post)) {
      const body = articleBody(post);
      body.querySelectorAll('br,p,div,li,h2,h3,h4,h5,h6,td,th,blockquote').forEach(node => node.after(' '));
      const text = body.textContent.replace(/\s+/g, ' ').trim();
      const description = body.querySelector('p')?.textContent.trim() || text;
      textIndex.set(post, { text, description });
    }
    return textIndex.get(post);
  }

  function articleDates(post) {
    function parse(value) {
      if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\d(?:T|$)/.test(value)) return null;
      const date = new Date(value);
      return Number.isNaN(date.getTime()) ? null : date;
    }
    const published = parse(post.publishedAt) || parse(post.uploadedAt);
    const updated = parse(post.updatedAt);
    return { published, updated: updated && (!published || updated > published) ? updated : null };
  }

  function articleDate(post, { publishedOnly = false } = {}) {
    const { published, updated } = articleDates(post);
    const showUpdate = !publishedOnly && updated;
    const date = showUpdate ? updated : published;
    if (!date) return null;
    const label = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    const prefix = publishedOnly ? '' : showUpdate ? 'Updated ' : 'Published ';
    const time = el('time', 'blog-date', icon('calendar-days'), prefix + label);
    time.dateTime = date.toISOString().slice(0, 10);
    return time;
  }

  // Use the same URLs and text for navigation, search and link previews.
  function articleHref(post) {
    return 'article-' + encodeURIComponent(post.slug) + '.html';
  }

  function describePage(post) {
    const base = /^https?:$/.test(location.protocol) ? document.baseURI : root.dataset.previewBase;
    if (!base) return;
    const list = new URL(listUrl, base).href;
    const url = post ? new URL(articleHref(post), base).href : list;
    const siteName = document.querySelector('.site-header .brand-name')?.textContent.trim();
    const description = document.querySelector('meta[name="description"]');
    if (post) {
      const intro = indexedText(post).description || post.title;
      description.content = intro.length > 170 ? intro.slice(0, 167).replace(/\s+\S*$/, '') + '…' : intro;
    }
    const canonical = document.querySelector('link[rel="canonical"]') || el('link');
    canonical.rel = 'canonical';
    canonical.href = url;
    if (!canonical.isConnected) document.head.append(canonical);
    function meta(key, value) {
      if (!value) return;
      const attr = key.startsWith('twitter:') ? 'name' : 'property';
      const node = document.querySelector('meta[' + attr + '="' + key + '"]') || el('meta');
      node.setAttribute(attr, key);
      node.content = value;
      if (!node.isConnected) document.head.append(node);
    }
    const hero = post || posts[0];
    let image;
    if (hero?.image) {
      try {
        const src = new URL(hero.image, base);
        if (/^https?:$/.test(src.protocol)) image = src.href;
      } catch { /* Image metadata is optional. */ }
    }
    meta('og:type', post ? 'article' : 'website');
    meta('og:url', url);
    meta('og:site_name', siteName);
    meta('og:title', post?.title || document.title);
    meta('og:description', description.content);
    meta('og:image', image);
    if (image) meta('og:image:alt', hero.alt || hero.title);
    meta('twitter:card', post || !image ? 'summary' : 'summary_large_image');
    if (post) {
      meta('twitter:title', post.title);
      meta('twitter:description', description.content);
      meta('twitter:image', image);
      if (image) meta('twitter:image:alt', post.alt || post.title);
    }

    const page = {
      '@type': post ? 'BlogPosting' : 'Blog', '@id': url + (post ? '#article' : '#blog'),
      url, name: post?.title || document.title, description: description.content,
      inLanguage: post ? (post.lang || post.inLanguage || 'en') : document.documentElement.lang, image
    };
    if (post) {
      const { published, updated } = articleDates(post);
      page.headline = post.title;
      page.mainEntityOfPage = url;
      page.isPartOf = { '@id': list + '#blog' };
      page.datePublished = published?.toISOString();
      page.dateModified = updated?.toISOString();
      page.articleBody = indexedText(post).text;
      if (post.author?.name) page.author = { '@type': 'Person', name: post.author.name };
      if (post.source && /^https:\/\//i.test(post.source.url)) page.citation = post.source.url;
      meta('article:published_time', page.datePublished);
      meta('article:modified_time', page.dateModified);
    } else {
      page.mainEntity = {
        '@type': 'ItemList',
        itemListElement: posts.map((item, i) => ({
          '@type': 'ListItem', position: i + 1, name: item.title, url: new URL(articleHref(item), base).href
        }))
      };
    }
    const trail = [[siteName || 'Home', new URL('./', base).href], ['Blog', list]];
    if (post) trail.push([post.title, url]);
    const crumbs = {
      '@type': 'BreadcrumbList',
      itemListElement: trail.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item }))
    };
    const data = el('script');
    data.type = 'application/ld+json';
    data.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': [page, crumbs] }).replace(/</g, '\\u003c');
    document.head.append(data);
  }

  function articleKey(slug, metric) {
    const url = new URL(articleUrl, document.baseURI);
    url.searchParams.set('post', slug);
    return 'digidr:' + metric + ':' + url.href;
  }

  const viewFormat = new Intl.NumberFormat('en', { notation: 'compact' });
  let currentView;
  function viewCount(slug) {
    try {
      const value = Number(localStorage.getItem(articleKey(slug, 'views')));
      if (Number.isSafeInteger(value) && value > 0) return value;
    } catch { /* Storage may be unavailable. */ }
    return currentView === slug ? 1 : 0;
  }

  function renderViews(node) {
    const count = viewCount(node.dataset.viewSlug);
    const label = count === 1 ? ' view' : ' views';
    node.title = count + label + ' in this browser';
    node.setAttribute('aria-label', node.title);
    node.lastElementChild.textContent = viewFormat.format(count) + (node.hasAttribute('data-show-label') ? label : '');
  }

  function viewCounter(post, showLabel = false) {
    const node = el('span', 'blog-views', icon('eye'), el('span'));
    node.dataset.viewSlug = post.slug;
    node.toggleAttribute('data-show-label', showLabel);
    node.setAttribute('role', 'img');
    renderViews(node);
    return node;
  }

  function hasClap(key) {
    try { return localStorage.getItem(key) === '1'; }
    catch { return false; }
  }

  function refreshCounts() {
    root.querySelectorAll('[data-clap-slug]').forEach(count => {
      count.textContent = hasClap(articleKey(count.dataset.clapSlug, 'clap')) ? '1' : '0';
      count.parentElement.setAttribute('aria-label', count.textContent === '1' ? '1 clap' : '0 claps');
    });
    root.querySelectorAll('.blog-views').forEach(renderViews);
  }
  window.addEventListener('pageshow', refreshCounts);
  window.addEventListener('storage', refreshCounts);

  function card(post, featured = false, searchResult = false) {
    const heading = original(el(featured || searchResult ? 'h2' : 'h3', 'blog-title', post.title), post);
    heading.id = 'post-' + post.slug;
    const meta = el('div', 'blog-meta');
    const published = articleDate(post, { publishedOnly: true });
    const count = el('span', '', hasClap(articleKey(post.slug, 'clap')) ? '1' : '0');
    count.dataset.clapSlug = post.slug;
    const claps = el('span', 'blog-card-claps', icon('hands-clapping'), count);
    claps.title = 'Claps';
    claps.setAttribute('aria-label', count.textContent === '1' ? '1 clap' : '0 claps');
    claps.setAttribute('role', 'img');
    const stats = el('span', 'blog-card-stats', el('span', 'blog-counters', viewCounter(post), claps));
    if (published) stats.prepend(published);
    meta.append(stats);
    const excerpt = original(el('p', 'blog-excerpt', indexedText(post).text), post);
    const body = el('div', 'blog-copy', meta, heading, excerpt);
    const media = photo(post, featured);
    const href = articleHref(post);
    const item = link(href, featured ? 'blog-read' : 'blog-card');
    item.dataset.gaEvent = 'blog_article_click';
    item.dataset.gaLabel = post.slug;
    if (featured) {
      meta.prepend(el('span', 'blog-recent', icon('bullhorn'), ui('recent', 'Recent publish')));
      const label = ui('read', 'Read article');
      label.id = 'blog-feature-read';
      item.append(label, icon('arrow-right'));
      item.setAttribute('aria-labelledby', label.id + ' ' + heading.id);
      body.append(el('div', 'blog-feature-actions', item, stats));
      return el('div', 'blog-card blog-feature', media, body);
    }

    const arrow = el('span', 'blog-arrow', icon('arrow-right'));
    arrow.prepend(ui('read', 'Read article'));
    meta.append(arrow);
    item.append(media, body);
    item.setAttribute('aria-labelledby', heading.id);
    stats.id = 'stats-' + post.slug;
    item.setAttribute('aria-describedby', stats.id);
    return item;
  }

  // The CSS clamp is the fallback. On supporting browsers, end the preview
  // at a whole word and prefer a nearby pause over starting a new clause.
  const previewText = new WeakMap();
  function fitPreview(node) {
    if (!node.clientWidth) return;
    const entry = previewText.get(node);
    const text = node.closest('[data-layout="list"]') ? entry.description : entry.text;
    node.classList.remove('blog-fill');
    node.textContent = text;
    const fits = () => node.scrollHeight <= node.clientHeight + 1;
    if (fits()) return;
    if (node.closest('[data-layout="cards"]')) {
      node.classList.add('blog-fill');
      if (fits()) return;
    }

    const words = text.split(' ');
    let low = 1, high = words.length - 1, best = text;
    while (low <= high) {
      const end = Math.floor((low + high) / 2);
      const phrase = words.slice(0, end).join(' ')
        .replace(/([,;:!?.])(?:\s+\S+){1,2}$/, '$1')
        .replace(/[,;:…–—-]+$/, '');
      node.textContent = /[.!?]$/.test(phrase) ? phrase : phrase + '…';
      if (fits()) {
        best = node.textContent;
        low = end + 1;
      } else {
        high = end - 1;
      }
    }
    if (node.matches(':lang(en)')) {
      best = best.replace(/(?:\s+(?:a|an|the|and|or|of|to|on|in|your))+(?=…$)/i, '');
    }
    node.textContent = best;
  }

  const previewObserver = window.ResizeObserver && new ResizeObserver(entries => {
    for (const entry of entries) fitPreview(entry.target);
  });
  function grid(items, searchResult = false) {
    const group = el('div', 'blog-grid', ...items.map(post => card(post, false, searchResult)));
    if (previewObserver) {
      previewObserver.disconnect();
      const previews = group.querySelectorAll('.blog-excerpt');
      previews.forEach((node, i) => {
        previewText.set(node, indexedText(items[i]));
        previewObserver.observe(node);
      });
      document.fonts?.ready.then(() => previews.forEach(fitPreview));
    }
    return group;
  }

  function moreArticles(status) {
    const results = el('div', 'blog-list');
    results.id = 'blog-results';
    const heading = ui('more', 'More articles', 'h2', 'blog-more');
    const toggle = layoutToggle(results);
    const toolbar = el('div', 'blog-toolbar', heading, toggle);
    if (status) toggle.before(status);
    root.append(toolbar, results);
    return { results, heading, toggle };
  }

  function layoutToggle(results) {
    const layoutKey = 'digidr:blog-layout:' + new URL(listUrl, document.baseURI).pathname;
    const group = el('div', 'blog-layout');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Article layout');
    group.dataset.l10nAriaLabel = 'blog.layout';
    let transition;
    function applyLayout(layout) {
      results.dataset.layout = layout;
      if (previewObserver) results.querySelectorAll('.blog-excerpt').forEach(fitPreview);
    }
    async function select(layout) {
      if (group.querySelector('[aria-pressed="true"]')?.value === layout) return;
      for (const button of group.children) {
        button.setAttribute('aria-pressed', String(button.value === layout));
      }
      const opacity = getComputedStyle(results).opacity;
      transition?.cancel();
      if (!results.firstElementChild || !results.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        applyLayout(layout);
        return;
      }

      // Switch while faded out so the text and images never stretch.
      const exit = results.animate([
        { opacity, transform: 'translateY(0)' },
        { opacity: 0, transform: 'translateY(-6px)' }
      ], { duration: 110, easing: 'ease-in', fill: 'forwards' });
      transition = exit;
      try { await exit.finished; }
      catch { return; } // Another selection superseded this one.
      exit.cancel();
      const height = results.offsetHeight;
      applyLayout(layout);
      transition = results.animate([
        { height: height + 'px', overflow: 'clip', opacity: 0, transform: 'translateY(10px)' },
        { height: results.offsetHeight + 'px', overflow: 'clip', opacity: 1, transform: 'translateY(0)' }
      ], { duration: 300, easing: 'cubic-bezier(.22,.7,.25,1)' });
    }
    for (const [layout, glyph, label] of [['cards', 'table-cells-large', 'Cards'], ['list', 'list-ul', 'List']]) {
      const button = el('button', '', icon(glyph));
      button.type = 'button';
      button.value = layout;
      button.title = label;
      button.dataset.l10nTitle = button.dataset.l10nAriaLabel = 'blog.' + layout;
      button.setAttribute('aria-label', label);
      button.addEventListener('click', () => {
        select(layout);
        try { localStorage.setItem(layoutKey, layout); }
        catch { /* The toggle still works when storage is disabled. */ }
      });
      group.append(button);
    }
    let initial = 'list';
    try {
      if (localStorage.getItem(layoutKey) === 'cards') initial = 'cards';
    } catch { /* Use the default layout. */ }
    select(initial);
    return group;
  }

  function listing() {
    describePage();
    const title = el('h1', 'blog-masthead', 'Blog');
    title.dataset.l10n = 'home.blog';
    const bar = el('div', 'blog-bar', title);
    root.append(bar);
    if (!posts.length) {
      root.append(el('p', 'blog-empty', 'There are no articles yet.'));
      return;
    }

    const input = el('input');
    input.type = 'search';
    input.placeholder = 'Search articles';
    input.dataset.l10nPlaceholder = input.dataset.l10nAriaLabel = 'blog.search';
    input.setAttribute('aria-label', 'Search articles');
    const status = el('p', 'blog-results');
    status.setAttribute('role', 'status');
    bar.append(el('label', 'blog-search', icon('magnifying-glass'), input));
    const leadBody = el('div', 'blog-lead-body', card(posts[0], true));
    const lead = el('div', 'blog-lead', leadBody);
    root.append(lead);
    const { results, heading, toggle } = moreArticles(status);
    input.setAttribute('aria-controls', results.id);
    const topics = posts.map(p => [p.title, p.category, indexedText(p).text].join(' ').toLowerCase());

    let lastTerm, previous;
    function filter() {
      const term = input.value.trim().toLowerCase();
      if (term === lastTerm) return;
      const modeChanged = Boolean(term) !== Boolean(lastTerm);
      lastTerm = term;
      const matches = term ? posts.filter((_, i) => topics[i].includes(term)) : posts.slice(1);
      const count = matches.length;
      // Keep the cards still when another keystroke returns the same matches.
      if (!modeChanged && previous?.length === count && matches.every((post, i) => post === previous[i])) return;
      previous = matches;
      lead.inert = Boolean(term);
      heading.hidden = Boolean(term) || !count;
      toggle.hidden = !count;
      status.textContent = !term ? '' : count === 0 ? 'No articles found. Try another search.'
        : count + (count === 1 ? ' article found' : ' articles found');
      results.replaceChildren(...(count ? [grid(matches, Boolean(term))] : []));
    }

    filter();
    input.addEventListener('input', filter);
    window.addEventListener('pageshow', filter);
  }

  function animateAction(button, celebrate = false) {
    if (!button.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = button.getBoundingClientRect();
    button.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(.92)', offset: .25 },
      { transform: 'scale(1.06)', offset: .6 },
      { transform: 'scale(1)' }
    ], { duration: 360, easing: 'ease-out' });
    if (!celebrate) return;
    const burst = el('span', 'blog-confetti');
    burst.setAttribute('aria-hidden', 'true');
    burst.style.left = rect.left + rect.width / 2 + 'px';
    burst.style.top = rect.top + rect.height / 2 + 'px';
    document.body.append(burst);
    const animations = [];
    for (let i = 0; i < 28; i++) {
      const piece = el('span');
      burst.append(piece);
      const angle = (i + Math.random() * .5) * Math.PI / 14;
      const x = Math.cos(angle) * (72 + Math.random() * 38);
      const y = Math.sin(angle) * (58 + Math.random() * 36) - 18;
      const animation = piece.animate([
        { transform: 'scale(.5)', opacity: 1, easing: 'ease-out' },
        { transform: `translate(${x}px, ${y}px) rotate(240deg)`, opacity: 1, offset: .48 },
        { transform: `translate(${x * 1.15}px, ${y + 54}px) rotate(520deg)`, opacity: 0 }
      ], { duration: 950 + Math.random() * 250, fill: 'forwards' });
      animations.push(animation.finished);
    }
    Promise.allSettled(animations).then(() => burst.remove());
  }

  function shareMenu(trigger, status, data, id) {
    const options = el('div', 'blog-share-options');
    const panel = el('div', 'blog-share-menu', options);
    panel.id = id;
    panel.hidden = true;
    panel.setAttribute('role', 'group');
    panel.setAttribute('aria-label', 'Share article');
    const mobile = matchMedia('(max-width: 1100px)');
    function syncShareMode() {
      if (!panel.hidden) close(true);
      if (mobile.matches) {
        trigger.removeAttribute('aria-controls');
        trigger.removeAttribute('aria-expanded');
      } else {
        trigger.setAttribute('aria-controls', id);
        trigger.setAttribute('aria-expanded', 'false');
      }
    }
    syncShareMode();
    mobile.addEventListener('change', syncShareMode);
    const copy = el('button', '', icon('link'), 'Copy link');
    copy.type = 'button';
    options.append(copy);

    const url = encodeURIComponent(data.url);
    const text = encodeURIComponent(data.title + ' ' + data.url);
    for (const [name, brand, href] of [
      ['WhatsApp', 'whatsapp', 'https://wa.me/?text=' + text],
      ['LinkedIn', 'linkedin', 'https://www.linkedin.com/sharing/share-offsite/?url=' + url],
      ['Facebook', 'facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + url],
      ['X', 'x-twitter', 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(data.title) + '&url=' + url]
    ]) {
      const glyph = el('i', 'fa-brands fa-' + brand);
      glyph.setAttribute('aria-hidden', 'true');
      const option = link(href, '', glyph, name);
      option.target = '_blank';
      option.rel = 'noopener noreferrer';
      option.onclick = () => close(true);
      options.append(option);
    }

    function position() {
      const box = trigger.getBoundingClientRect();
      const header = document.querySelector('.site-header')?.getBoundingClientRect();
      const rail = document.querySelector('[data-side-rail]')?.getBoundingClientRect();
      const top = Math.max(12, (header?.bottom || 0) + 8, rail?.width > rail?.height ? rail.bottom + 8 : 0);
      const gap = 12;
      const below = innerHeight - box.bottom - gap - 12;
      const above = box.top - top - gap;
      if (box.bottom < top || box.top > innerHeight) return close(false);
      const up = below < options.scrollHeight + 2 && above > below;
      const left = Math.max(12, Math.min(box.right, innerWidth - 12) - panel.offsetWidth);
      const anchor = box.left + box.width / 2 - left;
      panel.classList.toggle('opens-up', up);
      panel.style.setProperty('--share-anchor', anchor + 'px');
      options.style.maxHeight = Math.max(96, up ? above : below) - 2 + 'px';
      panel.style.left = left + 'px';
      panel.style.top = up ? 'auto' : (box.bottom + gap) + 'px';
      panel.style.bottom = up ? (innerHeight - box.top + gap) + 'px' : 'auto';
    }
    function outside(event) {
      if (!panel.contains(event.target) && !trigger.contains(event.target)) close(false);
    }
    function escape(event) {
      if (event.key === 'Escape') close(true);
    }
    function close(restore) {
      panel.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position);
      if (restore) trigger.focus({ preventScroll: true });
    }
    trigger.onclick = () => {
      if (!panel.hidden) return close(true);
      status.textContent = '';
      animateAction(trigger);
      if (mobile.matches) return nativeShare();
      panel.hidden = false;
      options.scrollTop = 0;
      trigger.setAttribute('aria-expanded', 'true');
      position();
      copy.focus({ preventScroll: true });
      document.addEventListener('pointerdown', outside);
      document.addEventListener('focusin', outside);
      document.addEventListener('keydown', escape);
      window.addEventListener('resize', position);
      window.addEventListener('scroll', position, { passive: true });
    };
    async function copyLink() {
      if (!panel.hidden) close(true);
      try {
        await navigator.clipboard.writeText(data.url);
        status.textContent = 'Article link copied.';
      } catch {
        window.prompt('Copy the article link', data.url);
      }
    }
    copy.onclick = copyLink;
    async function nativeShare() {
      if (!panel.hidden) close(true);
      if (!navigator.share) return copyLink();
      try { await navigator.share(data); }
      catch (error) { if (error.name !== 'AbortError') await copyLink(); }
    }
    if (navigator.share) {
      const more = el('button', '', icon('ellipsis'), 'More sharing options');
      more.type = 'button';
      more.onclick = nativeShare;
      options.append(more);
    }
    return panel;
  }

  function articleActions(post, clapViews) {
    const localPreview = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
    const url = new URL(articleHref(post), localPreview && root.dataset.previewBase || document.baseURI);
    const key = articleKey(post.slug, 'clap');
    const count = el('span', 'blog-clap-count');
    const clap = el('button', '', icon('hands-clapping'), ui('claps', 'Claps'), count);
    const share = el('button', '', icon('share-nodes'), ui('share', 'Share Article'));
    clap.type = share.type = 'button';
    const status = el('span', 'blog-action-status');
    status.setAttribute('role', 'status');

    function setClap(active) {
      clap.setAttribute('aria-pressed', String(active));
      count.textContent = active ? '1' : '0';
    }
    clapViews.push(setClap);
    setClap(hasClap(key));
    clap.addEventListener('click', () => {
      const active = clap.getAttribute('aria-pressed') !== 'true';
      clapViews.forEach(update => update(active));
      animateAction(clap, active);
      status.textContent = '';
      try {
        if (active) localStorage.setItem(key, '1');
        else localStorage.removeItem(key);
      } catch { status.textContent = 'Claps are temporary in this browser.'; }
    });

    const menu = shareMenu(share, status, { title: post.title, url: url.href }, 'blog-share-' + clapViews.length);
    return el('div', 'blog-actions', clap, share, menu, status);
  }

  function article() {
    const slug = root.dataset.post || params.get('post');
    const post = slug === null ? posts[0] : posts.find(item => item.slug === slug);
    root.append(link(listUrl, 'blog-back', icon('arrow-left'), ui('back', 'Back to blog')));

    const title = post ? post.title : 'Article not found';
    if (!root.dataset.post) document.title = document.title.replace('Blog article', () => title);
    if (!post) {
      document.querySelector('meta[name="robots"]').content = 'noindex, follow';
      root.append(el('h1', 'blog-masthead', title),
        el('p', 'blog-empty', 'This article is unavailable. Choose another article from the blog.'));
      return;
    }
    original(document.querySelector('title'), post);
    original(document.querySelector('meta[name="description"]'), post);
    describePage(post);

    const meta = el('div', 'blog-meta');
    const date = articleDate(post);
    if (date) meta.append(date);
    try { localStorage.setItem(articleKey(post.slug, 'views'), String(viewCount(post.slug) + 1)); }
    catch { currentView = post.slug; }
    meta.append(viewCounter(post, true));
    const clapViews = [];
    if (post.author?.name) meta.prepend(el('span', 'blog-author', 'By ', original(el('span', '', post.author.name), post)));
    const heading = el('div', 'blog-heading', original(el('h1', 'blog-headline', title), post),
      el('div', 'blog-byline', meta, articleActions(post, clapViews)));
    const prose = original(el('div', 'blog-prose', articleBody(post)), post);
    renderBodyImages(prose, post);
    styleHashtags(prose);
    prose.querySelectorAll('table').forEach(table => {
      table.tabIndex = 0;
      if (!table.caption && table.previousElementSibling?.matches('h2,h3,h4')) {
        table.setAttribute('aria-label', table.previousElementSibling.textContent);
      }
    });
    const contents = el('nav', 'blog-contents');
    contents.setAttribute('aria-label', 'In this article');
    contents.dataset.l10nAriaLabel = 'blog.contents';
    prose.querySelectorAll('h2').forEach((subhead, i) => {
      if (!subhead.textContent.trim()) return;
      subhead.id = 'section-' + (i + 1);
      subhead.tabIndex = -1;
      const jump = original(link('#' + subhead.id, '', subhead.textContent), post);
      jump.addEventListener('click', event => {
        subhead.focus({ preventScroll: true });
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
          // Avoid the home script's animated scroll for these reader links.
          event.preventDefault();
          event.stopPropagation();
          subhead.scrollIntoView({ behavior: 'instant' });
        }
      });
      contents.append(jump);
    });
    if (post.source && /^https:\/\//i.test(post.source.url)) {
      const source = link(post.source.url, '', post.source.label, icon('arrow-up-right-from-square'));
      prose.append(el('div', 'blog-source', el('strong', '', 'Further reading'), source));
    }

    const body = el('div', 'blog-body', prose);
    if (contents.childElementCount) {
      const summary = el('summary', '', icon('list-ul'), ui('contents', 'In this article'), icon('chevron-down'));
      body.prepend(el('details', 'blog-menu', summary, contents));
    }
    const end = el('div', 'blog-byline blog-end', articleActions(post, clapViews));
    if (date) end.prepend(date.cloneNode(true));
    const story = el('article', 'blog-story', heading);
    heading.firstElementChild.id = 'article-title';
    story.setAttribute('aria-labelledby', 'article-title');
    if (post.image?.trim()) story.append(articlePhoto(post));
    if (prose.textContent.trim() || prose.querySelector('img')) story.append(body);
    story.classList.toggle('blog-short', indexedText(post).text.split(/\s+/).length < 220);
    story.append(end);
    root.append(story);
    const related = posts.filter(item => item !== post).slice(0, 4);
    if (related.length) moreArticles().results.append(grid(related));
  }

  if (blog === 'article') article();
  else listing();
})();
