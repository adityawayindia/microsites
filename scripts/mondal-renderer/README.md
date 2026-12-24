# Dr. Arunoday Mondal microsite renderer

Use this server-side entry point to produce the page response from the original template and the current doctor's data. It keeps normal Mustache escaping for markup. For the Physician script it parses the trusted template, fills the string values, serializes the object and escapes literal less-than signs for HTML script parsing.

From the repository root, install the pinned dependency, run the regression tests and print the sample Home page.

```sh
npm ci --prefix scripts/mondal-renderer --ignore-scripts
node --test scripts/mondal-renderer/render.test.cjs
node scripts/mondal-renderer/render.cjs index.html microsite-arunoday-mondal-param/profile-example.json
```

## Publisher integration

The publisher must pass the original template and doctor record to the renderer before writing the HTTP response. Use the existing route's page filename and the same record used for the HTML. Send the returned string once, without another template or HTML-escaping pass.

```js
const { renderPage } = require('./scripts/mondal-renderer');
const html = renderPage(pageFilename, doctorRecord);
response.setHeader('Content-Type', 'text/html; charset=utf-8');
response.end(html);
```

For a publisher that already loads the original template from storage, call `render(templateText, doctorRecord)` from the same module. This implementation supports the single top-level Physician block used by Home and Myth Busters. It preserves the normal rendering path on legal pages and SEO files. The CLI defaults to the example record for local previews only.

Plain Mustache applied to the entire document still uses HTML escaping inside script text. The browser fallback can repair the DOM for older publishers, but readers that skip JavaScript require the server-side change. This repository does not contain the production route handler.
