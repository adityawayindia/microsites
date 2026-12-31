// Optional shell refresh for standalone DigiDr sites. Run "node build_blog.cjs"
// after changing the site's header/footer or copying the module to another site.
// Copy styles/blog.css, script/blog.js and content/blog.js, and enable the
// blog.html link in the home navigation first. Editing posts needs no build.
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8').replace(/\r\n/g, '\n');
const home = read('index.html');
const legal = read('privacy-policy.html');

function extract(pattern, label) {
  const result = home.match(pattern);
  if (!result) throw new Error('Missing ' + label + ' in index.html');
  return result[1];
}

const practice = extract(/<title\b[^>]*>([^|<]+)/i, 'practice name').trim();
const head = extract(/^([\s\S]*?)<title\b/i, 'page head');
const resources = extract(/<\/title>([\s\S]*?)<\/head>/i, 'site resources')
  .replace(/<script\b[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/gi, '')
  .replace(/<meta\b[^>]*(?:name="(?:description|twitter:[^"]+)"|property="og:[^"]+")[^>]*>|<link rel="canonical"[^>]*>|<!-- (?:Open Graph|Twitter Card) -->/gi, '')
  .trim().replace(/\n\s*(?=<(?:script|link)\b)/g, '\n  ');
const header = extract(/(<body\b[\s\S]*?<\/header>)/i, 'site header')
  .replace(/href="#home"/g, 'href="index.html"')
  .replace(/href="#(services|contact-us|research-papers)"/g, 'href="index.html#$1"');
if (!header.replace(/<!--[\s\S]*?-->/g, '').includes('href="blog.html"')) {
  throw new Error('Enable the blog.html link in the home navigation first.');
}

// Keep the original booking/consent forms, footer, script order and shortcut checks.
const tail = extract(/<\/main>([\s\S]*<footer\b[\s\S]*)$/i, 'dialogs and footer');
const shortcuts = legal.match(/<template id="profile-shortcut-records">[\s\S]*?<\/template>/)?.[0] || '';
if (tail.includes('data-profile-faqs') && !shortcuts) throw new Error('Missing secondary shortcut records.');

function build(file, view, title, description, current) {
  const output = `${head}<title>${title} | ${practice}</title>
  <meta name="description" content="${description}">
  ${resources}
  <link rel="stylesheet" href="./styles/blog.css">
  <script defer src="./content/blog.js"></script>
  <script defer src="./script/blog.js"></script>
</head>
${header.replace('href="blog.html"', 'href="blog.html" aria-current="' + current + '"')}

  <main id="main-content" class="dd-blog" data-blog="${view}"
        data-list-url="blog.html" data-article-url="blog-contents.html">
    <noscript>Please enable JavaScript to read the blog.</noscript>
  </main>

  ${shortcuts}${tail}`;
  fs.writeFileSync(path.join(__dirname, file), output);
}

build('blog.html', 'list', 'Blog', 'Browse articles from the practice.', 'page');
build('blog-contents.html', 'article', 'Blog article', 'Read an article from the blog.', 'location');
