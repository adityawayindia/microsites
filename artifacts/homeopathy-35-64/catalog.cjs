const {root,edition}=require('./build.cjs'),fs=require('fs');
let cards='',nav='',table='';
for(let n=35;n<=64;n++){
 const z=edition(n),s=encodeURI('../../'+root+z.slug),t=n+'/param/',q=n+'/source/';
 const files=[['index','Home'],['myth-busters','Myth Busters'],['privacy-policy','Privacy'],['terms-of-service','Terms']];
 const action=(name,file,location=t)=>`<a href="${location}${file}.jpg">${name}</a>`;
 const screens=(dir)=>files.map(([id,label])=>`<div class="row"><strong>${label}</strong><span>${[320,375,768,1024,1440,1900].map(w=>action(w,id+'-'+w,dir)).join('')}</span></div>`).join('');
 const title='Dr. '+z.name;
 cards+=`<article id="n${n}" style="--tone:${z.brand};--soft:${z.pop}" data-kind="${z.gender}">
 <div class="head"><span class="no">${n}</span><h2>${z.label}</h2><span class="badge">${z.gender}</span></div>
 <a class="screen" href="${s}/index.html" aria-label="Open ${title}"><img loading="lazy" src="${t}portrait-1440.jpg" alt="Desktop screenshot of ${title}"></a>
 <div class="body"><h3>${title}</h3><p>${z.guide} · ${z.title} / ${z.body}</p>
 <div class="actions"><a class="btn" href="${s}/index.html">Open preview ↗</a><a href="${t}portrait-375.jpg">Phone</a><a href="${s}-param/">Template folder</a></div>
 <div class="row"><strong>Design review</strong><span><a href="${n}/finish.jpg">Full design</a><a href="${n}/review-final.jpg">Compare versions</a></span></div>
 <details><summary>Pages and verification</summary>
 <div class="row"><strong>All four pages</strong><span><a href="${n}/all-widths.jpg">Six widths side by side</a></span></div>
 <h4>Rendered template</h4>${screens(t)}
 <h4>Standalone</h4>${screens(q)}
 <div class="row"><strong>Booking</strong><span>${action('Online','booking-online')+action('Clinic','booking-offline')+action('Consent','consent-online')+action('Confirmed','confirmation-online')}</span></div>
 <div class="row"><strong>States</strong><span>${action('Chat','chat')+action('Menu','menu')+action('QR','qr')+action('Feed','facebook')+action('Banner','campaign')+action('Empty','empty-375')+action('Long text','long-320')}</span></div>
 <div class="row"><strong>Evidence</strong><span><a href="${n}/verification.md">Report</a><a href="${t}deep.json">Interactions</a><a href="${t}survey.json">Contrast and events</a><a href="${s}/assets/IMAGE-CREDITS.md">Credits</a></span></div>
 </details></div></article>`;
 nav+=`<option value="n${n}">${n} · ${title}</option>`;
 table+=`| ${n} | [${title}](${s}/index.html) | [${z.label}](${t}portrait-1440.jpg) | [Phone](${t}portrait-375.jpg) | [Sections](${n}/finish.jpg) · [Compare](${n}/review-final.jpg) · [Widths](${n}/all-widths.jpg) · [Report](${n}/verification.md) |\n`
}
fs.writeFileSync(__dirname+'/index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Homeopathy · DigiDr practice previews 35–64</title><style>
*{box-sizing:border-box}body{margin:0;background:#f3f5f3;color:#172b28;font:500 16px/1.55 system-ui,sans-serif}header{background:#0d3634;color:#fff;padding:46px 0 38px}main,header>div{width:min(1520px,92%);margin:auto}
h1,h2,h3,h4,p{margin:0}h1{font:500 clamp(44px,5vw,84px)/1.06 Georgia,serif;letter-spacing:-.04em;margin-block:16px}header p{max-width:82ch;color:#d5eee8}header small{letter-spacing:.16em;text-transform:uppercase;color:#c2f0d9;font-weight:700}
nav,.actions,.head{display:flex;align-items:center;gap:14px;flex-wrap:wrap}nav{padding-block:24px}nav strong{margin-right:auto}select{font:inherit;background:white;border:1px solid #b3c8c2;color:inherit;min-height:44px;border-radius:10px;max-width:100%;padding:6px 12px}
section{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;align-items:start;margin-bottom:64px}
article{background:white;box-shadow:0 6px 28px #1538350a;border:1px solid #dae1e0;border-radius:19px;overflow:hidden;scroll-margin:14px}
article:target{outline:3px solid var(--tone);outline-offset:3px}
.head{padding:14px 20px;color:var(--tone)}h2{font:500 27px/1.2 Georgia,serif}.no{font-weight:750;border-right:1px solid #c5d2cc;padding-right:14px}.badge{margin-left:auto;text-transform:capitalize;font-size:14px;background:var(--soft);color:#152122;border-radius:30px;padding:4px 12px}
.screen{display:block;aspect-ratio:1.73;background:var(--soft);border-block:1px solid #e3e7e6}.screen img{display:block;width:100%;height:100%;object-fit:contain;object-position:center;max-height:100%}
.body{padding:18px 21px}.body p{color:#526660;margin:2px 0 16px}h3{font-size:20px}a{color:#174c84;text-underline-offset:4px}.btn{background:var(--tone);color:#fff;border-radius:28px;padding:10px 18px;text-decoration:none;font-weight:600}.actions a{display:inline-flex;align-items:center;min-height:44px}
details{margin-top:16px;border-top:1px solid #dae1e0}summary{padding-block:12px 4px;cursor:pointer;min-height:44px;color:var(--tone);font-weight:650}h4{margin:14px 0 6px}.row{display:flex;gap:10px;justify-content:space-between;align-items:baseline;font-size:14px;border-bottom:1px solid #edf0ef}.row span{display:flex;gap:0 13px;flex-wrap:wrap;justify-content:flex-end}.row a{padding-block:10px;min-height:44px}a:focus-visible,summary:focus-visible{outline:3px solid #0868a9;outline-offset:3px}
@media(max-width:870px){section{grid-template-columns:1fr}nav strong{width:100%}nav select{width:100%}.head{padding:13px;gap:10px}.body{padding:14px}h2{font-size:23px}}
</style></head><body><header><div><small>DigiDr &nbsp; / &nbsp; Practice collection &nbsp; / &nbsp; 35–64</small><h1>Homeopathy</h1><p>Fictional profiles for design review. Screenshots show a populated test record with booking enabled. Standalone previews hide booking until a real doctor ID is supplied.</p></div></header>
<main><nav><strong id="total">30 designs</strong><a href="verification.md">Verification overview</a><select aria-label="Filter profiles" id="filter"><option value="">All profiles</option><option>male</option><option>female</option></select><select id="jump" aria-label="Go to profile"><option value="">Go to a profile</option>${nav}</select></nav><section>${cards}</section></main><script>
const items=Array.from(document.querySelectorAll('article')),filter=document.querySelector('#filter'),jump=document.querySelector('#jump');
function refresh(){let count=0;for(const item of items){item.hidden=!!filter.value&&item.dataset.kind!==filter.value;if(!item.hidden)count++}document.querySelector('#total').textContent=count+' designs'}
filter.onchange=refresh;jump.onchange=()=>{if(jump.value){filter.value='';refresh();location.hash=jump.value;jump.value=''}}
</script></body></html>`);
fs.writeFileSync(__dirname+'/verification.md',`# Homeopathy · Practices 35–64

[Open visual catalogue](index.html) · [Machine-readable summary](summary.json)

## Follow-up review

[Final local checks](followup.json) cover 30 pairs, 120 simulated appointments and 600 decoded QR exports. The lowest sampled Home contrast was 4.895∶1. The QR invitation collapses to a shorter label when room is tight. The booking notice records a completed read only while open.

The Myth Busters title was rechecked at 320 and 375px after the outer margins were reduced. Compare [35–44](narrow-35.jpg), [45–54](narrow-45.jpg) and [55–64](narrow-55.jpg). Each row contains two practices in number order. Each practice shows standalone followed by template at both widths.

Each pair has an illustrated section overview and a source-to-template comparison. Look for the illustrated preparation guide, revised photography, service icons and spacing, gallery, contact blocks and legal headers. The reports document corrections to QR previews, consent events, mobile controls and contrast. The [wording comparison](wording.json) checks the two legal texts for each version after substituting example values.

The browser checks cover 1,440 page and width combinations. The booking tests used two simulated successful submissions per version. QR tests decoded all five card formats through both the download and file share paths using browser stubs. The contrast test samples rendered Home backgrounds at 375, 768 and 1440px with floating controls hidden. The separate rail test measures the invitation above a populated profile.

The 30 designs use the existing Homeopathy folder. There are five male profiles followed by five female profiles in each group of ten. Each practice has one complete standalone site and one Mustache template. All identities and records are illustrative.

Each report links the four pages in both variants at 320, 375, 768, 1024, 1440 and 1900 CSS pixels. Additional evidence includes full and sparse templates, responsive text measurements, overlays and sample interactions. Synthetic API responses exercise clinic and online appointments. No real appointments were created. The browser opened local renders with CDN resources. No public deployment was tested.

Research on 23 December 2026 included [Stripe Press](https://stripe.press/), [Apple](https://www.apple.com/os/ios/) and [Aman](https://www.aman.com/). The [reference screenshots](references.jpg) show the desktop and phone layouts. The fourth site presented a challenge page and was excluded. Each brief identifies specific adaptations. Photography credits are recorded in each assets folder. The portraits and clinic examples come from the existing project library. The external educational video, shared icons and approved Myth Busters illustrations are common components.

| Number | Standalone | Desktop | Mobile | Verification |
|---|---|---|---|---|
${table}
## Limits

The visual review covered all 30 pairs through six-width comparison sheets, section and dialog views, and selected full-size captures. The six-width sheets show the upper portion of each page. The complete manual checklist at full size across every state remains unverified. Production delivery, native sharing, physical mobile keyboards, live third-party services, assistive technology and deployment-origin checks require separate verification.
`)
