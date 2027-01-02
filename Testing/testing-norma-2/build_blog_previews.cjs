// Run node build_blog_previews.cjs after changing posts or the reader template.
// Build only: requires Playwright with Chromium. No external requests are needed.
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

async function build() {
  const template = path.join(__dirname, 'blog-contents.html');
  const html = fs.readFileSync(template, 'utf8');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.route('**/*', route => {
      const request = route.request();
      const local = request.url().startsWith('file:');
      const blogScript = /\/(script|content)\/blog\.js$/.test(request.url());
      return local && (request.resourceType() === 'document' || blogScript)
        ? route.continue() : route.abort();
    });
    const reader = pathToFileURL(template);
    await page.goto(reader.href);
    const slugs = await page.evaluate(() => window.DigiDrBlogPosts.map(post => post.slug));
    if (new Set(slugs).size !== slugs.length) throw Error('Duplicate blog slugs');
    for (const slug of slugs) {
      if (!/^[a-z0-9-]+$/.test(slug)) throw Error('Invalid blog slug: ' + slug);
      reader.searchParams.set('post', slug);
      await page.goto(reader.href);
      // Use the same rich-text parser, description and asset URLs as the reader.
      const { filename, head } = await page.evaluate(() => {
        const filename = new URL(document.querySelector('link[rel="canonical"]').href).pathname.split('/').pop();
        const tags = document.head.querySelectorAll('title, meta[name="description"], link[rel="canonical"], meta[property^="og:"], meta[name^="twitter:"]');
        return { filename, head: Array.from(tags, tag => tag.outerHTML).join('\n  ') };
      });
      if (filename !== 'article-' + slug + '.html') throw Error('Unexpected article URL: ' + filename);
      const output = html.replace(/<title>[^<]*<\/title>\s*<meta name="description"[^>]*>/, () => head)
        .replace('data-blog="article"', 'data-blog="article" data-post="' + slug + '"');
      if (!output.includes('data-post="' + slug + '"') || !output.includes('property="og:title"')) {
        throw Error('Reader template is missing metadata or article binding');
      }
      fs.writeFileSync(path.join(__dirname, filename), output);
      console.log(filename);
    }
  } finally {
    await browser.close();
  }
}
build().catch(error => { console.error(error); process.exitCode = 1; });
