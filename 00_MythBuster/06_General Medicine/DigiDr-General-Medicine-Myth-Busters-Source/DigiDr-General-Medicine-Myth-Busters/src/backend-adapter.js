/** Optional same-origin adapter for the transport contract described in the README.
 * Not active in the preview. Register the general-medicine catalogue in a separate
 * backend first. Use separate general-medicine database identities, such as GM-ANTIBIOTICS; do not reuse another specialty’s IDs.
 */
export function createDigiDrTransport({basePath='/api', idMap={}}={}) {
  const base=new URL(basePath,location.href);
  if(base.origin!==location.origin)throw new Error('The existing backend requires a same-origin API.');
  const reverse=Object.fromEntries(Object.entries(idMap).map(([client,server])=>[server,client]));
  const toClient=id=>reverse[id]||id;
  async function request(path,body){
    const response=await fetch(base.href.replace(/\/$/,'')+path,{method:body===undefined?'GET':'POST',credentials:'same-origin',headers:{'Accept':'application/json',...(body===undefined?{}:{'Content-Type':'application/json'})},...(body===undefined?{}:{body:JSON.stringify(body)})});
    const data=await response.json();
    if(!response.ok)throw new Error(data.error?.message||'The request could not be completed.');
    return data;
  }
  return {
    mode:'live',
    state:async()=>{const data=await request('/state');return {...data,votes:Object.fromEntries(Object.entries(data.votes||{}).map(([id,count])=>[toClient(id),count])),voted:(data.voted||[]).map(toClient)};},
    vote:async(id,voted)=>{const data=await request('/myths/'+encodeURIComponent(idMap[id]||id)+'/vote',{voted});return {...data,id:toClient(data.id)};},
    submit:data=>request('/submissions',data)
  };
}
