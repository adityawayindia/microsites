'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const Mustache = require('mustache');
const { renderPage } = require('./render.cjs');
const site = path.resolve(__dirname, '../../microsite-arunoday-mondal-param');
const sample = require('../../microsite-arunoday-mondal-param/profile-example.json');
const block = /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;

const records = {
  sample,
  query: { ...sample, full_name: "Ananya D'Souza", speciality: 'Family & Community Medicine',
    profile: 'https://img.test/head.webp?width=1200&crop=portrait%2Ffull' },
  multiline: { ...sample, address: 'Line 1\nFloor "B"\r\nWing C\\D\tক্লিনিক' },
  literal: { ...sample, full_name: 'A <B> &amp; "C"', address: 'A </ScRiPt><script id="unexpected">x</script> & &#x2F; \u2028\u2029' },
  incomplete: { ...sample, code: '', phone: '', email: '', city: '', address: '', district: 'District 7' }
};

for (const page of ['index.html', 'myth-busters.html']) {
  for (const [name, profile] of Object.entries(records)) {
    test(page + ' raw HTML / ' + name, () => {
      const html = renderPage(page, profile);
      const scripts = Array.from(html.matchAll(block));
      assert.equal(scripts.length, 1);
      assert.doesNotMatch(html, /<script id="unexpected"|data-physician-email/);
      const doctor = JSON.parse(scripts[0][1]);
      assert.equal(doctor['@type'], 'Physician');
      assert.equal(doctor.name, 'Dr. ' + profile.full_name);
      assert.equal(doctor.medicalSpecialty, profile.speciality);
      assert.equal(doctor.image, profile.profile);
      assert.equal(doctor.url, 'https://digidr.app/' + profile.slug + '/');
      assert.equal(doctor.address.streetAddress, profile.address || undefined);
      assert.equal(doctor.address.addressLocality, profile.city || profile.district);
      assert.equal(doctor.telephone, profile.phone ? '+' + profile.code + '-' + profile.phone : undefined);
      assert.equal(doctor.email, profile.email || undefined);

      // Every byte outside JSON-LD must retain the ordinary HTML escaping.
      const original = Mustache.render(fs.readFileSync(path.join(site, page), 'utf8'), profile);
      assert.ok(html.replace(block, '') === original.replace(block, ''));
    });
  }
}

for (const file of ['privacy-policy.html', 'terms-of-service.html', 'llms.txt', 'robots.txt', 'sitemap.xml']) {
  test(file + ' unchanged', () => {
    const template = fs.readFileSync(path.join(site, file), 'utf8');
    assert.ok(renderPage(file, records.literal) === Mustache.render(template, records.literal));
  });
}
