const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'};
http.createServer((req,res)=>{
  let file=new URL(req.url,'http://127.0.0.1').pathname.slice(1) || 'example.html';
  if (!/^(example\.html|(?:script|styles|assets|locales|content|drafts)\/[\w./-]+)$/.test(file) ||
      file.includes('..') || !mime[path.extname(file)]) return res.writeHead(404).end();
  fs.readFile(path.join(__dirname,file),(err,data)=>{
    if(err) return res.writeHead(404).end();
    res.writeHead(200,{'Content-Type':mime[path.extname(file)]+'; charset=utf-8','Cache-Control':'no-store'});
    res.end(data);
  });
}).listen(4178,'127.0.0.1',()=>console.log('http://127.0.0.1:4178/?lang=hi'));
