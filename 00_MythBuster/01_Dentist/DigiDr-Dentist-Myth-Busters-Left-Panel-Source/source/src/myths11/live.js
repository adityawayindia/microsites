const Transport = (() => {
  async function request(path, payload) {
    const options = {credentials:'same-origin', headers:{Accept:'application/json'}};
    if(payload !== undefined){options.method='POST';options.headers['Content-Type']='application/json';options.body=JSON.stringify(payload);}
    let response;
    try{response=await fetch(path,options);}catch(_){throw new Error('Connection unavailable. Please try again when you are online.');}
    let result;
    try{result=await response.json();}catch(_){throw new Error('The service is not ready. Your action has not been saved.');}
    if(!response.ok)throw new Error(result.error?.message || 'Your action could not be saved. Please try again.');
    return result;
  }
  return {mode:'live',state:()=>request('/api/state'),vote:(id,voted)=>request('/api/myths/'+encodeURIComponent(id)+'/vote',{voted}),submit:data=>request('/api/submissions',data),message:(id,body)=>request('/api/submissions/'+encodeURIComponent(id)+'/messages',{body}),queue:()=>request('/api/admin/queue'),admin:(id,action,data)=>request('/api/admin/submissions/'+encodeURIComponent(id)+'/'+action,data)};
})();
