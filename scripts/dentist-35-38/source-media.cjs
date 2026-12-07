const parameterizedFolder = require('./parameterized-folder.cjs');
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const papers=[
 {title:'Oral diseases: a global public health challenge',year:'2019',journal:'The Lancet',authors:'Marco A. Peres et al.',link:'https://pubmed.ncbi.nlm.nih.gov/31327369/'},
 {title:'Ending the neglect of global oral health: time for radical action',year:'2019',journal:'The Lancet',authors:'Richard G. Watt et al.',link:'https://pubmed.ncbi.nlm.nih.gov/31327370/'}
];
const videos=[
 {id:'xm9c5HAUBpY',title:'How to Brush Your Teeth',date:'8 October 2014',description:'An American Dental Association demonstration of toothbrushing.'},
 {id:'HhdoPXNKNm4',title:'How to Floss Your Teeth',date:'8 October 2014',description:'An American Dental Association demonstration of flossing technique.'},
 {id:'Mdyw7FyX7cM',title:'Adult Sealants',date:'6 September 2013',description:'An American Dental Association introduction to dental sealants.'}
];
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
function install(){
 for(const n of [35,36,37,38]){
  const folder=path.join('Dentist',`microsite-dentist-${n}-${n<37?'male':'female'}`);
  const param=fs.readFileSync(path.join(parameterizedFolder(folder),'script/index.js'),'utf8');
  const start=param.indexOf('(function initHeartVideos()');
  if(start<0)throw Error('Shared video initializer missing');
  const end=param.indexOf('})();',start)+5;
  const initializer='/* Standalone examples use the same video behavior as the parameterized site. */\n'+param.slice(start,end)+'\n';
  fs.writeFileSync(path.join(folder,'script/sample-media.js'),initializer);
  const hash=crypto.createHash('sha256').update(initializer).digest('hex').slice(0,8);
  const markup=`<!-- BEGIN STANDALONE EDUCATIONAL MEDIA -->
<section class="research-section" id="research-papers" aria-labelledby="research-title" style="--research-bg-image:url('../assets/hero-background.webp')">
 <div class="container">
  <div class="section-heading"><div><span class="section-kicker">External reading</span><h2 id="research-title">Research &amp; Articles</h2></div></div>
  <p>External publications, credited to their original authors.</p>
  <ol class="research-list" role="list">
${papers.map(p=>`   <li class="research-item"><article class="research-card">
    <div class="research-marker" aria-hidden="true"><i class="fa-solid fa-book-open"></i></div>
    <div class="research-content"><div class="research-meta"><span class="research-year"><i class="fa-regular fa-calendar" aria-hidden="true"></i> <span data-paper-value>${p.year}</span></span><p class="research-journal"><strong>Journal:</strong> <span data-paper-value>${p.journal}</span></p></div>
    <h3>${p.title}</h3><div class="research-card-bottom"><p class="research-coauthor"><strong>Authors:</strong> <span data-paper-value>${p.authors}</span></p><a class="research-link" href="${p.link}" target="_blank" rel="noopener noreferrer" aria-label="View ${escape(p.title)} (opens in a new tab)" data-ga-event="research_publication_click" data-ga-label="${escape(p.title)}">View <i class="fa-solid fa-book-open" aria-hidden="true"></i></a></div></div>
   </article></li>`).join('\n')}
  </ol>
 </div>
</section>
<section class="heart-videos" id="heart-videos" aria-labelledby="heart-videos-title" hidden>
 <div class="container"><div class="video-heading"><h2 id="heart-videos-title">Videos</h2><a class="video-channel-link" href="https://www.youtube.com/@AmericanDentalAssoc" target="_blank" rel="noopener noreferrer" data-ga-event="youtube_channel_click"><img src="assets/youtube-play.svg" alt="" width="22" height="15">Visit YT Channel</a></div>
  <p>Educational videos by the American Dental Association.</p>
  <ul class="video-list" id="heart-video-list" role="list">
${videos.map(v=>`   <li class="video-widget" data-video-id="${v.id}"><div class="video-screen"><template class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&amp;controls=1&amp;fs=1&amp;playsinline=1" title="${v.title}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></template><a class="video-poster" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer" aria-label="Play video — ${v.title}" data-play-label="Play video" data-ga-event="youtube_video_click" data-ga-label="${v.title}"><img class="video-thumbnail" src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt="" width="320" height="180" loading="lazy"><img class="video-logo" src="assets/youtube-play.svg" alt="" width="160" height="110"></a></div><div class="video-caption"><small class="video-date">${v.date}</small><h3>${v.title}</h3><p class="video-description">${v.description}</p></div></li>`).join('\n')}
  </ul><button type="button" class="video-toggle" aria-controls="heart-video-list" aria-expanded="false" hidden>View more</button>
 </div>
</section>
<!-- END STANDALONE EDUCATIONAL MEDIA -->
`;
  for(const page of ['index.html','myth-busters.html','privacy-policy.html','terms-of-service.html']){
   const file=path.join(folder,page);let html=fs.readFileSync(file,'utf8');
   const destination=page==='index.html'?'#research-papers':'index.html#research-papers';
   html=html.replace(/<span class="nav-research-unavailable"[^>]*>Research<\/span>/g,`<a href="${destination}" data-ga-event="nav_link_click" data-ga-label="Research">Research</a>`);
   html=html.replace(/<footer\b[\s\S]*?<\/footer>/,footer=>{
    if(footer.includes('#research-papers'))return footer;
    return footer.replace(/(<a\b[^>]*data-ga-label="Contact"[^>]*>Contact<\/a>)/,`$1\n<a href="${destination}" data-ga-event="footer_nav_link_click" data-ga-label="Research">Research</a>`);
   });
   if(page==='index.html'){
    html=html.replace(/<!-- BEGIN STANDALONE EDUCATIONAL MEDIA -->[\s\S]*?<!-- END STANDALONE EDUCATIONAL MEDIA -->\s*/,'');
    html=html.replace(/(?=<section class="gallery-section")/,markup);
    html=html.replace(/\s*<script[^>]*src="[^"]*sample-media\.js[^"\s]*"[^>]*>\s*<\/script>/g,'');
    html=html.replace('</body>',`<script defer src="./script/sample-media.js?v=${hash}"></script>\n</body>`);
   }
   fs.writeFileSync(file,html);
  }
 }
 console.log('Standalone Research and Videos restored in all four sites.');
}
if(require.main===module)install();
module.exports={install,papers,videos};
