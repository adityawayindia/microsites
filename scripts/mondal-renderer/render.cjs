'use strict';

const fs = require('node:fs');
const path = require('node:path');
const Mustache = require('mustache');

const site = path.resolve(__dirname, '../../microsite-arunoday-mondal-param');
const physicianScript = /<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script\s*>/i;

function renderPhysician(source, profile) {
  // Parse the trusted template first. Profile values only ever become string
  // values in the object, never JSON syntax or a second round of template input.
  const doctor = JSON.parse(source, (_, value) =>
    typeof value === 'string'
      ? Mustache.render(value, profile, undefined, { escape: String })
      : value
  );
  if (doctor['@type'] !== 'Physician') throw new Error('Expected a Physician template');

  const missing = value => /^(?:n\s*\/?\s*a|none|null|undefined|not (?:provided|available|specified|supplied|listed)|0+|[-–—.,\s]*)$/i.test(String(value ?? '').trim());
  if (missing(profile.code) || missing(profile.phone)) delete doctor.telephone;
  if (missing(doctor.email)) delete doctor.email;
  if (missing(doctor.address.addressLocality)) doctor.address.addressLocality = profile.district;
  for (const [key, value] of Object.entries(doctor.address)) {
    if (missing(value)) delete doctor.address[key];
  }

  // Script contents are raw text in HTML. A literal '<' could end the element
  // even inside a quoted JSON value. JSON parsers restore the original character.
  return JSON.stringify(doctor, null, 2).replace(/</g, '\\u003c');
}

function render(template, profile) {
  const block = physicianScript.exec(template);
  if (!block) return Mustache.render(template, profile);

  // Both pages have one top-level Physician script. Keep HTML escaping in
  // effect everywhere else. The legacy browser repair hook is unnecessary here.
  const before = template.slice(0, block.index);
  const after = template.slice(block.index + block[0].length);
  if (physicianScript.test(after)) throw new Error('Unexpected second JSON-LD block');
  return Mustache.render(before, profile) +
    '<script type="application/ld+json">\n' + renderPhysician(block[1], profile) + '\n  </script>' +
    Mustache.render(after, profile);
}

function renderPage(page, profile) {
  if (!['index.html', 'myth-busters.html', 'privacy-policy.html', 'terms-of-service.html',
        'robots.txt', 'llms.txt', 'sitemap.xml'].includes(page)) {
    throw new Error('Unknown microsite page');
  }
  const template = fs.readFileSync(path.join(site, page), 'utf8');
  if (['index.html', 'myth-busters.html'].includes(page) && !physicianScript.test(template)) {
    throw new Error('Missing Physician JSON-LD');
  }
  return render(template, profile);
}

module.exports = { render, renderPage };

if (require.main === module) {
  const [page, record] = process.argv.slice(2);
  const profile = JSON.parse(fs.readFileSync(record || path.join(site, 'profile-example.json'), 'utf8'));
  process.stdout.write(renderPage(page, profile));
}
