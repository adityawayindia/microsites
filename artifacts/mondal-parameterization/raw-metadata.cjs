'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const { chromium } = require('playwright');
const { renderPage } = require('../../scripts/mondal-renderer');
const sample = require('../../microsite-arunoday-mondal-param/profile-example.json');

async function check() {
  const profiles = {
    sample,
    query: { ...sample, full_name: "Ananya D'Souza", speciality: 'Family & Community Medicine',
      profile: 'https://img.test/head.webp?width=1200&crop=portrait%2Ffull' },
    multiline: { ...sample, address: 'Line 1\nFloor "B"\r\nWing C\\D\tক্লিনিক' },
    literal: { ...sample, address: 'A </script><script id="unexpected">x</script> &amp; &#x2F;' }
  };
  const server = http.createServer((request, response) => {
    const [, record, page] = request.url.split('/');
    if (!Object.hasOwn(profiles, record) || !['index.html', 'myth-busters.html'].includes(page)) {
      return response.writeHead(404).end();
    }
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(renderPage(page, profiles[record]));
  });
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
  try {
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const origin = 'http://127.0.0.1:' + server.address().port;
    const tab = await browser.newPage({ javaScriptEnabled: false });
    await tab.route('**/*', route => route.request().resourceType() === 'document' &&
      new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    const results = [];
    for (const page of ['index.html', 'myth-busters.html']) {
      for (const [record, data] of Object.entries(profiles)) {
        const response = await tab.goto(origin + '/' + record + '/' + page);
        assert.equal(response.status(), 200);
        const html = await response.text();
        const [script] = html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi);
        const raw = script[1];
        const schema = JSON.parse(raw);
        assert.equal(schema.name, 'Dr. ' + data.full_name);
        assert.equal(schema.medicalSpecialty, data.speciality);
        assert.equal(schema.image, data.profile);
        assert.equal(schema.address.streetAddress, data.address);
        const ld = tab.locator('script[type="application/ld+json"]');
        assert.equal(await ld.count(), 1);
        assert.equal(await ld.textContent(), raw);
        assert.equal(await tab.locator('#unexpected').count(), 0);
        results.push({ page, record, status: response.status(), validJSON: true,
          fieldsPreserved: true, matchesBrowserWithoutJS: true });
      }
    }
    const evidence = { renderer: 'scripts/mondal-renderer', javaScriptEnabled: false, results };
    fs.writeFileSync(__dirname + '/raw-metadata.json', JSON.stringify(evidence, null, 2) + '\n');
    console.log(results.length + ' HTTP and JavaScript-disabled Chromium checks passed');
  } finally {
    server.close();
    await browser.close();
  }
}

check().catch(error => { console.error(error); process.exitCode = 1; });
