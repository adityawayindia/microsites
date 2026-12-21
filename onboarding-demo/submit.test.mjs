import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

// Exercise the standalone page's submit code with an in-memory transport only.
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const section=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
const source=section('const registrationYear=', 'const stateChoices=')+
 section('const publicDoctorEndpoint=', 'const submitDialog=');
function build(fetch){
 return runInNewContext(source+';({onboardingProblem,onboardingRequest,submitOnboarding})',
  {FormData,AbortSignal,fetch})
}
const doctor={full_name:'Example Name',email:'example@example.org',gender:'Prefer not to say',
 regyear:'2015',speciality:'General Physician',awards:'MBBS, MD',clinics:[],fellowships:[]};

test('both exports keep About without FAQ fields or a dependency on FAQ controls',()=>{
 const read=runInNewContext(section('const specs={','const formOnly=')+
  section('function read(onboarding=false)','let dirty=')+';read',{
   rows:()=>[],value:key=>key==='introduction'?'Example biography':doctor[key]||'',
   exportAbout:text=>text
  });
 for(const draft of [false,true]){
  const data=read(draft);
  assert.equal(data.introduction,'Example biography');
  assert.equal('doctorfaq' in data,false);
  assert.equal('hasdoctorfaq' in data,false)
 }
});

test('the five required fields are enforced and a supplied registration year is validated',()=>{
 const {onboardingProblem,onboardingRequest}=build();
 assert.equal(onboardingProblem(doctor),undefined);
 for(const key of ['full_name','email','gender','speciality','awards']){
  assert.equal(onboardingProblem({...doctor,[key]:''})[0],key)
 }
 assert.equal(onboardingProblem({...doctor,regyear:'2999'})[0],'regyear');
 assert.equal(onboardingProblem({...doctor,email:'a@b'})[0],'email');
 assert.deepEqual(Object.fromEntries(onboardingRequest(doctor)),{
  Full_Name:doctor.full_name,Email:doctor.email,Gender:doctor.gender,
  Practice_Start_Date:'2015-01-01T00:00:00Z',Medical_Speciality:doctor.speciality,Medical_Award:'MBBS, MD'
 })
});

test('blank registration year omits the date and preserves supplied experience',()=>{
 const {onboardingProblem,onboardingRequest}=build();
 const data={...doctor,regyear:''};
 assert.equal(onboardingProblem(data),undefined);
 assert.equal(onboardingRequest(data).has('Practice_Start_Date'),false);
 assert.equal(onboardingRequest(data).has('Year_Of_Experience'),false);
 assert.equal(onboardingRequest({...data,experience:'12'}).get('Year_Of_Experience'),'12')
});

test('review has no registration selector and failures never switch endpoints',async()=>{
 assert.doesNotMatch(html,/signupRoute|InvitationToken|\/api\/Form\b|Registration method/i);
 const calls=[];
 const {submitOnboarding}=build(async url=>{
  calls.push(url);
  return Response.json({message:'Invalid or expired invitation link.'},{status:400})
 });
 const result=await submitOnboarding({...doctor,regyear:''});
 assert.equal(result.ok,false);
 assert.deepEqual(calls,['https://digidrapi.digidr.app/api/AdminOnbording/public-doctor'])
});

test('public doctor signup sends one multipart request without invitation data',async()=>{
 let calls=0;
 const {submitOnboarding}=build(async(url,options)=>{
  calls++;
  assert.equal(url,'https://digidrapi.digidr.app/api/AdminOnbording/public-doctor');
  assert.equal(options.method,'POST');
  assert.equal(options.redirect,'error');
  const request=new Request(url,options);
  assert.match(request.headers.get('content-type'),/^multipart\/form-data; boundary=/);
  const body=await request.formData();
  assert.equal(body.has('user_type'),false);
  assert.equal(body.get('Practice_Start_Date'),'2015-01-01T00:00:00Z');
  assert.equal(body.get('Country_Code'),'91');
  assert.equal(body.get('Phone_No'),'9876543210');
  assert.equal(body.get('Medical_Sub_Speciality'),'Example specialty');
  assert.equal(body.get('Medical_Institute'),'Example Institute');
  assert.equal(body.get('Profile_Image').name,'profile.png');
  assert.equal(await body.get('Profile_Image').text(),'portrait');
  assert.equal(body.get('About'),'<strong>Example</strong>');
  assert.equal(body.get('DoctorState'),'Goa');
  assert.equal(body.get('DoctorDistrict'),'North Goa');
  assert.equal(body.get('DoctorPincode'),'403001');
  assert.equal(body.get('Council'),'NMC');
  assert.equal(body.get('StateCouncil'),'Goa Medical Council');
  assert.equal(body.get('Medical_Council_Regd'),'EX-1');
  assert.equal(body.get('Year_Of_Experience'),'0');
  assert.equal(body.get('Selected_Address_Index'),'0');
  assert.equal(body.get('Clinic_Address[0].clinic_Name'),'One');
  assert.equal(body.get('Clinic_Address[0].clinic_Address'),'Main Road');
  assert.equal(body.get('Clinic_Address[1].state'),'Delhi');
  assert.equal(body.get('Clinic_Address[1].district'),'New Delhi');
  assert.equal(body.get('Clinic_Address[1].pincode'),'110001');
  assert.equal(body.get('Fellowships[0].country'),'India');
  assert.equal(body.get('Fellowships[1].fellowshipName'),'B');
  assert.equal(body.get('FellowShip'),'A, B');
  for(const key of ['source','doctorfaq','IsVerified','InvitationToken','ExistingProfileImageUrl']){
   assert.equal(body.has(key),false)
  }
  return Response.json({success:true})
 });
 const outcome=await submitOnboarding({...doctor,state:'Goa',district:'North Goa',pincode:'403001',
  phone:'9876543210',code:'91',sub:'Example specialty',education:'Example Institute',
  national:'NMC',council:'Goa Medical Council',mci:'EX-1',experience:'0',
  introduction:'<strong>Example</strong>',source:'private',doctorfaq:[{}],IsVerified:true,InvitationToken:'ignore',
  clinics:[{clinicname:'One',address:'Main Road'},{clinicname:''},{city:'New Delhi',state:'Delhi',pincode:'110001'}],
  fellowships:[{country:'India',fellowship:'A'},{country:'France',fellowship:'B'}]},
  new Blob(['portrait'],{type:'image/png'}));
 assert.equal(calls,1);assert.equal(outcome.ok,true)
});

test('DigiDr validation feedback includes each field and plain text rejection reasons',async()=>{
 const errors={Email:['Invalid email.'],Phone_No:['Required.']};
 const failure=await build(async()=>Response.json({errors},{status:400})).submitOnboarding(doctor);
 assert.equal(failure.ok,false);
 assert.match(failure.message,/Invalid email\.\nPhone_No — Required\./);
 const plain=await build(async()=>new Response('Email already registered',{status:409})).submitOnboarding(doctor);
 assert.match(plain.message,/Email already registered/)
});

test('HTTP and application errors do not report success, and a lost response never retries',async()=>{
 for(const response of [Response.json({success:false}),Response.json({status:400}),
  Response.json({message:'Already registered'}),Response.json({errors:{Email:['Invalid']}},{status:400}),
  new Response('',{status:409}),new Response('Unavailable',{status:503})]){
  const result=await build(async()=>response).submitOnboarding(doctor);
  assert.equal(result.ok,false)
 }
 let calls=0;
 await assert.rejects(build(async()=>{calls++;throw Error('offline')}).submitOnboarding(doctor));
 assert.equal(calls,1);
 await assert.rejects(build(async()=>new Response('<html>Gateway</html>')).submitOnboarding(doctor));
});

test('the confirmation handler blocks unchecked and repeated clicks and locks a successful draft',async()=>{
 const controls={submission:{open:true,close(){this.open=false}},submitStatus:{dataset:{},focus(){}}};
 const $=key=>controls[key]??={};
 let calls=0,resolveRequest;
 const fetch=async()=>{calls++;return new Promise(resolve=>{resolveRequest=resolve})};
 runInNewContext(source+`
   let busy=false;
   const submitDialog=$('submission'),pendingSubmission={data:doctor};
 `+section("$('sendDoctor').onclick=", 'async function unpack('),{doctor,$,FormData,AbortSignal,fetch});
 const send=$('sendDoctor').onclick;
 await send();
 assert.equal(calls,0);
 $('authorised').checked=true;
 const first=send();
 assert.equal($('sendDoctor').disabled,true);
 await send();
 assert.equal(calls,1);
 resolveRequest(Response.json({success:true}));
 await first;
 assert.equal($('submission').open,false);
 assert.equal($('reviewSubmit').disabled,true);
 assert.equal($('submitStatus').dataset.state,'success')
});

