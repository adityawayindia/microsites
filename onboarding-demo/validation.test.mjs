import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

// Run the inline rules from the standalone demo without requiring Chrome or a model.
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
function section(start,end){
 const from=html.indexOf(start),to=html.indexOf(end,from);
 assert.ok(from>=0&&to>from,'Missing validation source at '+start);
 return html.slice(from,to)
}
const validate=runInNewContext([
 section('const specs={','const formOnly='),
 section('const privateContact=','async function assist('),
 '(data,proposals,lines)=>combine({data},proposals,lines)'
].join('\n'));

function merge(lines,proposals,data={}){
 validate(data,proposals,lines);
 delete data.code;
 return data
}

const registration=runInNewContext([
 section('const registrationNames=','const directories='),
 '({resolveRegistration,stateRows,qualificationCouncil})'
].join('\n'));
const classify=(data,source='')=>registration.resolveRegistration(data,source.split('\n'));

test('registration lists match DigiDr and every unambiguous state council identifies its parent',()=>{
 for(const [code,count] of Object.entries({NMC:20,DCI:14,NCH:26,NCISM:28})){
  const rows=registration.stateRows.filter(row=>row.code===code);
  assert.equal(rows.length,count);
  for(const row of rows){
   const result=classify({},'Registered with '+row.label);
   if(row.label.startsWith('Andhra Boards'))assert.equal(result.code,'');
   else assert.equal(result.code,code,row.label)
  }
 }
});
test('degree-based suggestions cover all four onboarding groups',()=>{
 for(const [awards,code] of Object.entries({'M.B.B.S., MD':'NMC',BDS:'DCI',MDS:'DCI',BHMS:'NCH',BAMS:'NCISM',BUMS:'NCISM',BSMS:'NCISM',BSRMS:'NCISM'})){
  const result=classify({awards},'Qualifications: '+awards);
  assert.equal(result.code,code);assert.equal(result.inferred,true);
  assert.equal(result.council,'')
 }
});
test('unknowns, ambiguous degrees and speculative AI codes require review',()=>{
 for(const awards of ['','MD','MS','DNB','MBBS, BDS','BPT']){
  const result=classify({awards,national:'NMC',city:'Pune',state:'Maharashtra'},'NMC / DCI\nClinic: Pune 411004');
  assert.equal(result.code,'');assert.equal(result.council,'')
 }
 assert.equal(classify({speciality:'Dentist'}).code,'DCI');
 assert.equal(classify({speciality:'Homeopathy'}).code,'NCH');
 assert.equal(classify({speciality:'Unani'}).code,'NCISM');
 assert.equal(classify({speciality:'Cardiologist'}).code,'NMC')
});
test('explicit authority wins, conflicts are surfaced, and mismatched state entries are not paired',()=>{
 const result=classify({awards:'MBBS'},'Registration: DCI\nTamil Nadu Medical Council');
 assert.equal(result.code,'DCI');assert.equal(result.council,'');assert.match(result.message,/Conflicting/);
 assert.equal(classify({},'NMC and DCI').code,'');
 assert.equal(classify({},'National Commission for Homoeopathy').code,'NCH');
 assert.equal(classify({},'NCISM\nAndhra Boards for Ayurveda & Homoeopathy').council,'Andhra Boards for Ayurveda & Homoeopathy');
 assert.equal(classify({},'Karnataka Dental Council').council,'Karnataka State Dental Council')
});

test('language and degree fragments do not populate state or specialty fields',()=>{
 const lines=['Dr. Sen, M.D.','Consultations in Gujarati and Hindi.','Physician at River Clinic, Vadodara.'];
 const proposals={state:'Gujarat',speciality:'M.D.',sub:'M.D.',city:'Vadodara',clinicname:'River Clinic, Vadodara'};
 assert.deepEqual(merge(lines,proposals),{clinicname:'River Clinic',city:'Vadodara'})
});
test('a separate state mention is retained and a two-part location suffix is removed',()=>{
 const lines=['Languages: Gujarati','Health Centre, Rajkot, Gujarat'];
 assert.deepEqual(merge(lines,{clinicname:lines[1],city:'Rajkot',state:'Gujarat'}),
  {clinicname:'Health Centre',city:'Rajkot',state:'Gujarat'})
});
test('keep a city inside a practice name and preserve a real subspecialty',()=>{
 const lines=['Delhi Eye Institute, West Wing','Retina and Uvea','New Delhi'];
 const proposals={clinicname:lines[0],sub:lines[1],city:lines[2]};
 assert.deepEqual(merge(lines,proposals),proposals)
});
test('do not override a clinic explicitly supplied by the document',()=>{
 const clinicname='Care Centre, Bhopal';
 assert.equal(merge([clinicname],{clinicname,city:'Bhopal'},{clinicname}).clinicname,clinicname)
});
test('partial numbers and unrelated durations are not identifiers or experience',()=>{
 const lines=['Registration number 20124678','Call 9876543210','The building is 20 years old.'];
 assert.deepEqual(merge(lines,{regyear:'2012',pincode:'987654',experience:'20'}),{})
});
test('support a one-digit duration and avoid inventing a plus sign',()=>{
 const lines=['Practising for 8 years.'];
 assert.equal(merge(lines,{experience:'8'}).experience,'8');
 assert.deepEqual(merge(lines,{experience:'8+'}),{})
});
test('a city must occur as a full word, including in multilingual text',()=>{
 assert.deepEqual(merge(['Navi Mumbai, Maharashtra','Puneville'],{city:'Pune',state:'Maharashtra'}),{state:'Maharashtra'});
 assert.deepEqual(merge(['ગુજરાતી'],{state:'ગુજરાત'}),{})
});
