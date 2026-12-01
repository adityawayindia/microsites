/* Optional same-origin connection. The standalone preview never enables this automatically. */
(() => {
  'use strict';
  function createTransport({baseUrl=''}={}) {
    const base=new URL(baseUrl||'/',location.href);
    if(!['http:','https:'].includes(base.protocol)||base.origin!==location.origin)throw new Error('Host the dental API on this microsite’s origin before enabling shared votes.');
    const prefix=base.pathname.replace(/\/$/,'');
    async function request(path,payload){
      const options={credentials:'same-origin',headers:{Accept:'application/json'}};
      if(payload!==undefined){options.method='POST';options.headers['Content-Type']='application/json';options.body=JSON.stringify(payload);}
      let response,result;
      try{response=await fetch(prefix+path,options);}catch(_){throw new Error('Connection unavailable. Your action has not been saved. Please try again.');}
      try{result=await response.json();}catch(_){throw new Error('The service is not ready. Your action has not been saved.');}
      if(!response.ok)throw new Error(result.error?.message||'Your action could not be saved. Please try again.');
      return result;
    }
    return {
      mode:'live',state:()=>request('/api/state'),
      vote:(id,voted)=>request('/api/myths/'+encodeURIComponent(id)+'/vote',{voted}),
      submit:data=>request('/api/submissions',data),
      message:(id,body)=>request('/api/submissions/'+encodeURIComponent(id)+'/messages',{body})
    };
  }
  window.DigiDrDentist=Object.assign(window.DigiDrDentist||{},{createTransport});
})();
