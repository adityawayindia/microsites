const block=`/* Normalize Practising Since before the stat counter (parameterization.md). */
(function () {
  const since = document.querySelector('[data-practising-since]');
  if (since) {
    const raw = since.textContent.trim();
    const year = raw.match(/\\b(?:19|20)\\d{2}\\b/);
    since.textContent = year && !raw.includes('{{') ? year[0] : 'NA';
  }
  var fel = document.querySelector('[data-hero-fellowship]');
  if (fel && (!fel.textContent.replace(/Fellowship:/i, "").trim() || fel.textContent.indexOf("{{") !== -1)) { fel.hidden = true; fel.style.display = "none"; }
})();

`;
function normalizePractisingSince(script){
 if(script.includes(block))return script;
 const old=/\/\* Hero: show only the year in "Practising since"; hide the fellowship line when empty \*\/\r?\n\(function \(\) \{[\s\S]*?\}\)\(\);\r?\n/;
 if(!old.test(script)||!script.includes('// DigiDr Stat Counter'))throw Error('Expected hero year formatter and stat counter');
 return script.replace(old,'').replace('// DigiDr Stat Counter',block+'// DigiDr Stat Counter');
}
module.exports={normalizePractisingSince};
