// Deterministic custom-element fixture. This does not render CSS or emulate a browser.
const fs=require('node:fs');
const path=require('node:path');
const {fixture}=require('./static-dom.cjs');
const src=path.resolve(__dirname,'..','src');
const read=name=>fs.readFileSync(path.join(src,name),'utf8');

function make(options={}){
  const myths=JSON.parse(read('myths.json'));
  const sceneCopy=JSON.parse(read('scene-copy.json'));
  const art=read('art.js').replace(/\bexport\s+(?=(?:const|function|let|class)\b)/g,'');
  const prelude=`
    const registry=new Map();
    const customElements={get:name=>registry.get(name),define:(name,type)=>registry.set(name,type)};
    class HTMLElement extends Element {
      constructor(){super('digidr-general-medicine-myths');}
      attachShadow(){
        const shadow=new Element('shadow-root');
        shadow.host=this;
        Object.defineProperty(shadow,'activeElement',{get:()=>shadow.contains(document.activeElement)?document.activeElement:null});
        this.shadowRoot=shadow;return shadow;
      }
    }
    Element.prototype.reportValidity=function(){return true;};
    Object.defineProperty(Element.prototype,'elements',{get(){
      const fields=this.querySelectorAll('input,textarea,select,button');
      return new Proxy(fields,{get:(items,key)=>{
        if(key in items)return items[key];
        const named=items.filter(el=>el.getAttribute('name')===key);
        if(named.length>1)return {get value(){return named.find(el=>el.checked)?.value||'';},set value(value){named.forEach(el=>el.checked=el.value===value);}};
        return named[0];
      }});
    }});
    const location={href:'https://qa.example.test/',origin:'https://qa.example.test',pathname:'/'};
    let qaUuid=0;const crypto={randomUUID:()=> 'qa-local-'+(++qaUuid)};
    window.location=location;window.crypto=crypto;window.parent=window;window.innerHeight=900;
    document.visibilityState='visible';
    const MYTHS=${JSON.stringify(myths)};
    const SCENE_COPY=${JSON.stringify(sceneCopy)};
    const STYLE=${JSON.stringify(read('widget.css')+'\n'+read('refinement.css')+'\n'+read('collections.css')+'\n'+read('general-medicine.css'))};
    const FONT_URL='',DISPLAY_FONT_URL='';
  `;
  const after=`
    const Widget=registry.get('digidr-general-medicine-myths');
    if(!Widget)throw Error('The general-medicine custom element was not registered.');
    const widget=new Widget();
    widget.setAttribute('storage-key','qa-general-medicine-top-mine');
    ${Object.entries(options.attributes||{}).map(([key,value])=>`widget.setAttribute(${JSON.stringify(key)},${JSON.stringify(String(value))});`).join('\n')}
    document.body.appendChild(widget);widget.connectedCallback();
    window.testWidget=widget;
    window.testSceneIds=Array.from(sceneIds);
    window.testSceneFor=sceneFor;
  `;
  const f=fixture({...options,reducedMotion:options.reducedMotion??true,script:prelude+art+'\nconst SCENE_CSS=sceneCSS;\n'+read('widget.js')+after});
  const widget=f.win.testWidget;
  return {...f,widget,myths,sceneCopy,q:s=>widget.shadowRoot.querySelector(s),qa:s=>widget.shadowRoot.querySelectorAll(s)};
}
const tick=async()=>{for(let i=0;i<30;i++)await Promise.resolve();};
async function settle(f,promise){
  let complete=false,error,value;
  Promise.resolve(promise).then(result=>{value=result;complete=true;},reason=>{error=reason;complete=true;});
  for(let i=0;i<20&&!complete;i++){await tick();if(!complete)f.advance(250);}
  if(!complete)throw Error('Fixture transition did not settle.');
  if(error)throw error;return value;
}
module.exports={make,tick,settle,read,src};
