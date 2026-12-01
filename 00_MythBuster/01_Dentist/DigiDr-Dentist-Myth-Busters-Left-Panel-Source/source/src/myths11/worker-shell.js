export default {
  async fetch(request, env, ctx) {
    const result=await handleMythsApi(request,env,ctx,MYTHS);
    if(result)return result;
    const path=new URL(request.url).pathname;
    if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
    let body, type='text/html; charset=utf-8';
    if(path==='/'||path==='/index.html'||path==='/myths')body=PAGE;
    else if(path==='/preview.html')body=PREVIEW;
    else if(path==='/review.html')body=REVIEW;
    else if(path==='/dentist-embed-example.html')body=DENTIST_EMBED;
    else if(path==='/digidr-dentist-myths.js'||path==='/'+DENTIST_BUNDLE_NAME){body=DENTIST_BUNDLE;type='text/javascript; charset=utf-8';}
    else if(path==='/dentist-backend-adapter.js'){body=DENTIST_ADAPTER;type='text/javascript; charset=utf-8';}
    else if(path==='/collection.html')body=COLLECTION;
    else if(path==='/embed.js'){body=EMBED;type='text/javascript; charset=utf-8';}
    else if(path==='/favicon.svg'){body='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="20" fill="#2458f6"/><path d="m32 12 5 15 15 5-15 5-5 15-5-15-15-5 15-5z" fill="#ffd84d"/></svg>';type='image/svg+xml';}
    else return new Response('Page not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});
    const headers={'content-type':type,'x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin','cache-control':'no-cache'};
    return new Response(request.method==='HEAD'?null:body,{headers});
  }
};
