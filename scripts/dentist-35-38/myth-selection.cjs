const selections=require('./myth-selections.json');
function selectMyths(script,num){
 const chosen=selections[num];
 if(!chosen||chosen.length!==4||new Set(chosen).size!==4)throw Error('Expected four unique myth IDs');
 script=script.replace(/^const MYTHS=(\[.*\])(?:\.filter\(.*\))?;$/m,(_,json)=>{
  const catalogue=JSON.parse(json);
  if(!chosen.every(id=>catalogue.some(m=>m.id===id)))throw Error('Unknown selected myth');
  return `const MYTHS=${json}.filter(m=>${JSON.stringify(chosen)}.includes(m.id));`;
 });
 // All public counts follow the selected catalogue, including accessible announcements.
 for(const [from,to] of [
  ['<h1>11 dental myths.','<h1>${MYTHS.length} dental myths.'],
  ['class="tab-count">11</span>','class="tab-count">${MYTHS.length}</span>'],
  ['Show all 11','Show all ${MYTHS.length}'],
  ['Myth 1 of 11','Myth 1 of ${MYTHS.length}'],
  ['</span> 11 myths','</span> ${MYTHS.length} myths'],
  ['of 11. ${MYTHS','of ${MYTHS.length}. ${MYTHS'],
  ["'Pick any of the 11. Card number shows position; vote rank shows interest.'","`Pick any of the ${MYTHS.length}. Card number shows position; vote rank shows interest.`"],
  ['All 11 dental myths','All ${MYTHS.length} dental myths'],
  ['These 11 topics','These ${MYTHS.length} topics'],
  ['All 11 explanations','All ${MYTHS.length} explanations']
 ])script=script.replaceAll(from,to);
 return script;
}
function invitationQuestion(script,num){
 const catalogue=JSON.parse(script.match(/^const MYTHS=(\[.*\])(?:\.filter\(.*\))?;$/m)[1]);
 return catalogue.find(m=>m.id===selections[num][0]).question.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
module.exports={selections,selectMyths,invitationQuestion};
