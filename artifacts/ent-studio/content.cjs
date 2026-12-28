const fs=require('fs'),assert=require('assert/strict');
const bank={};let set,col,row;
for(let line of fs.readFileSync(__dirname+'/faq.txt','utf8').replaceAll('\f','').split(/^7\. ENT\s*$/m)[1].split(/^8\. /m)[0].split(/\r?\n/)){
if(!line.trim()||line.trim()==='DigiDr')continue;
if(/^Set [1-6]$/.test(line.trim())){set=bank[+line.trim().slice(-1)]=[];continue}
if(/No\. +Question +Answer/.test(line)){col=line.indexOf('Answer');continue}
if(/^ {0,3}[1-6] +/.test(line)){row=['',''];set.push(row);line=line.replace(/\d/,' ')}
row[0]=(row[0]+' '+line.slice(0,col).trim()).trim();row[1]=(row[1]+' '+line.slice(col).trim()).trim()
}
for(let s of Object.values(bank)){assert.equal(s.length,6);for(let [q,a] of s)assert(q.endsWith('?')&&a.length>15,q+' '+a)}
const services=[
['Hearing assessment','Describe the conversations you find difficult and review any previous hearing tests.'],
['Ear discomfort','Discuss earache, pressure, discharge or a blocked feeling and whether an examination is needed.'],
['Nose and sinus concerns','Talk through congestion, changes in smell and patterns you have noticed at home or at work.'],
['Ringing in the ears','Describe the sounds you hear, when you first noticed them and how they affect your day.'],
['Voice and throat care','Discuss hoarseness, discomfort when speaking or a change in the way you swallow.'],
['Children’s ENT visits','Bring observations from home and school about hearing, breathing or recurrent sore throats.'],
['Balance and dizziness','Explain what an episode feels like, how long it lasts and what you notice before and after.'],
['Breathing during sleep','Review snoring, disrupted sleep and observations from someone who knows your sleep pattern.'],
['Review of test results','Bring your previous reports and explore what the findings mean for your next appointment.'],
['Hearing device review','Share where your current device helps and where you still find it difficult to follow speech.']
];
const first=[0,1,2,3,4,5,4,4,8,6,0,7,2,9,4,4,5,1,2,5,0,1,8,4,0,6,1,5,1,0];
function content(z){const {name,i,guide,question}=z,k=first[i],items=Array.from(new Set([k,...[0,1,2,4,5,6,7,8,3,9].map((_,j)=>[0,1,2,4,5,6,7,8,3,9][(i+3*j)%10])])).slice(0,6).map(j=>services[j]);
const focus=['following a conversation','discomfort in one ear','breathing through your nose','a sound that others cannot hear','speaking or swallowing','a change you have noticed in your child','feeling unsteady','breathing at night','understanding a report','using your hearing device'][k];
const intro='Dr. '+name+' starts by asking what brought you in. If your main concern is '+focus+', a recent example can make it easier to explain what has changed. You can bring earlier reports, a list of medicines and questions from family members. The consultation covers your symptoms, medical history and any care you have already received. You will have time to ask what an examination involves and which questions a test might help answer. If you meet online, you can also discuss whether you need a visit in person. Before you leave, ask what to look out for and when to arrange a review.';
const steps=[
['Choose one moment','Recall a recent example of '+focus+'. Where were you, and what happened?'],
['Note the timing','Write down when you first noticed it, how long it lasts and how often it happens.'],
['Bring a question','Think about what you would most like to understand before leaving the appointment.'],
['Gather your records','Take any dated reports, prescriptions and notes from your previous visits.'],
['Describe the change','Compare a typical day now with one before you noticed the problem.'],
['Ask someone close','A family member may remember a detail you missed. Add it to your notes.'],
['Plan the follow-up','Ask which changes to record and who to contact if you have questions after the visit.'],
['Name your priority','Pick one everyday activity you want to discuss with the doctor.']
];
return {intro,lead:'An ENT visit can start with something as specific as '+focus+'.',items,faq:bank[(z.n-1)%6+1],steps:[steps[[0,4,7][i%3]],steps[[1,5,3,1][i%4]],steps[i%2?6:2]]}}
module.exports=content
