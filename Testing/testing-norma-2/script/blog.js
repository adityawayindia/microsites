// Both pages use this renderer and a single site-owned array. Classic scripts
// keep the preview usable straight from disk, without a server or fetch().
(() => {
  const root = document.querySelector('main[data-blog]');
  if (!root) return;

  const { blog, listUrl, articleUrl } = root.dataset;
  const posts = window.DigiDrBlogPosts || [];
  const params = new URLSearchParams(location.search);

  function el(tag, className, ...children) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children);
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
    image.alt = post.alt || '';
    if (post.focus) image.dataset.focus = post.focus;
    image.loading = priority ? 'eager' : 'lazy';
    if (priority) image.fetchPriority = 'high';
    image.src = post.image;
    return el('div', 'blog-photo', image);
  }

  function metadata(post) {
    const text = [post.intro, ...post.sections.flatMap(s => s.paragraphs)].join(' ');
    const minutes = Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 220));
    return el('div', 'blog-meta',
      el('span', 'blog-topic', post.category),
      el('span', 'blog-duration', icon('clock'), minutes + ' min read'));
  }

  function card(post, featured = false) {
    const heading = el(featured ? 'h2' : 'h3', 'blog-title', post.title);
    heading.id = 'post-' + post.slug;
    const meta = metadata(post);
    const body = el('div', 'blog-copy', meta, heading, el('p', 'blog-excerpt', post.intro));
    const media = photo(post, featured);
    if (featured) {
      body.append(el('span', 'blog-read', 'Read article', icon('arrow-right')));
    } else {
      meta.append(el('span', 'blog-arrow', icon('arrow-right')));
    }

    const href = articleUrl + '?post=' + encodeURIComponent(post.slug);
    const item = link(href, 'blog-card' + (featured ? ' blog-feature' : ''), media, body);
    item.setAttribute('aria-labelledby', heading.id);
    item.dataset.gaEvent = 'blog_article_click';
    item.dataset.gaLabel = post.slug;
    return item;
  }

  // The CSS clamp is the fallback. On supporting browsers, end the preview
  // at a whole word and prefer a nearby pause over starting a new clause.
  const previewText = new WeakMap();
  function fitPreview(node) {
    if (!node.clientWidth) return;
    const intro = previewText.get(node);
    node.textContent = intro;
    const fits = () => node.scrollHeight <= node.clientHeight + 1;
    if (fits()) return;

    const words = intro.trim().split(/\s+/);
    let low = 1, high = words.length - 1, best = intro;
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
  function grid(items) {
    const group = el('div', 'blog-grid', ...items.map(post => card(post)));
    if (previewObserver) {
      previewObserver.disconnect();
      const previews = group.querySelectorAll('.blog-excerpt');
      previews.forEach(node => {
        previewText.set(node, node.textContent);
        previewObserver.observe(node);
      });
      document.fonts?.ready.then(() => previews.forEach(fitPreview));
    }
    return group;
  }

  function more(items) {
    return items.length ? [el('h2', 'blog-more', 'More articles'), grid(items)] : [];
  }

  function listing() {
    const title = el('h1', 'blog-masthead', 'Blog');
    const bar = el('div', 'blog-bar', title);
    root.append(bar);
    if (!posts.length) {
      root.append(el('p', 'blog-empty', 'There are no articles yet.'));
      return;
    }

    const input = el('input');
    input.type = 'search';
    input.placeholder = 'Search articles';
    input.setAttribute('aria-label', 'Search articles');
    const status = el('p', 'blog-results');
    status.setAttribute('role', 'status');
    bar.append(el('label', 'blog-search', icon('magnifying-glass'), input));
    const results = el('div', 'blog-list');
    root.append(status, results);
    const topics = posts.map(p => [p.title, p.category, p.intro,
      ...p.sections.flatMap(s => [s.heading, ...s.paragraphs])].join(' ').toLowerCase());

    let lastTerm;
    function filter() {
      const term = input.value.trim().toLowerCase();
      if (term === lastTerm) return;
      lastTerm = term;
      const matches = posts.filter((_, i) => topics[i].includes(term));
      const count = matches.length;
      status.textContent = !term ? '' : count === 0 ? 'No articles found. Try another search.'
        : count + (count === 1 ? ' article found' : ' articles found');
      results.replaceChildren();
      if (count) results.append(card(matches[0], true), ...more(matches.slice(1)));
    }

    filter();
    input.addEventListener('input', filter);
    window.addEventListener('pageshow', filter);
  }

  function article() {
    const slug = params.get('post');
    const post = slug === null ? posts[0] : posts.find(item => item.slug === slug);
    root.append(link(listUrl, 'blog-back', icon('arrow-left'), 'Back to blog'));

    const title = post ? post.title : 'Article not found';
    document.title = document.title.replace('Blog article', () => title);
    if (!post) {
      root.append(el('h1', 'blog-masthead', title),
        el('p', 'blog-empty', 'This article is unavailable. Choose another article from the blog.'));
      return;
    }
    document.querySelector('meta[name="description"]').content = post.intro;

    const heading = el('div', 'blog-heading', metadata(post), el('h1', 'blog-headline', title));
    const intro = el('p', 'blog-intro', post.intro);
    const prose = el('div', 'blog-prose');
    const contents = el('nav', 'blog-contents', el('h2', '', 'In this article'));
    contents.setAttribute('aria-label', 'In this article');
    post.sections.forEach(({ heading, paragraphs }, i) => {
      const subhead = el('h2', '', heading);
      subhead.id = 'section-' + (i + 1);
      subhead.tabIndex = -1;
      const jump = link('#' + subhead.id, '', heading);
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
      prose.append(subhead, ...paragraphs.map(text => el('p', '', text)));
    });
    if (post.source && /^https:\/\//i.test(post.source.url)) {
      const source = link(post.source.url, '', post.source.label, icon('arrow-up-right-from-square'));
      prose.append(el('aside', 'blog-source', el('strong', '', 'Further reading'), source));
    }

    const body = el('div', 'blog-body', contents, prose);
    root.append(el('article', 'blog-story', heading, photo(post, true), intro, body));
    root.append(...more(posts.filter(item => item !== post).slice(0, 3)));
  }

  if (blog === 'article') article();
  else listing();
})();
