// A deliberately limited DOM fixture for deterministic interaction checks.
// It does not render CSS, media, animation, or pixels and is not a browser test.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {spawnSync} = require('node:child_process');

function fixture(options = {}) {
  let now = 0, nextTimer = 1;
  const timers = new Map();
  const memory = options.memory || new Map();
  const capture = {copied: '', printed: '', revoked: [], events: [], announcements: [], sounds: [], bursts: [], animations: [], awards: new Set(), mutationObservers: [], intersectionObservers: [], clipboardBlocked: false, storageBlocked: false};
  const attributeChanged=(target,name)=>{for(const observer of capture.mutationObservers){if(observer.target&&(target===observer.target||observer.options.subtree&&observer.target.contains(target))&&(!observer.options.attributeFilter||observer.options.attributeFilter.includes(name)))observer.callback([{target,type:'attributes',attributeName:name}],observer);}};
  const setTimer = (fn, ms, repeat) => { const id = nextTimer++; timers.set(id,{fn,ms:Math.max(ms||0,1),at:now+Math.max(ms||0,1),repeat}); return id; };
  const clearTimer = id => timers.delete(id);
  const advance = ms => {
    const end = now + ms;
    let count = 0;
    while (count++ < 10000) {
      const due = [...timers].filter(([,t]) => t.at <= end).sort((a,b) => a[1].at-b[1].at)[0];
      if (!due) break;
      const [id,t] = due; now = t.at;
      if (t.repeat) t.at += t.ms; else timers.delete(id);
      t.fn(now);
    }
    if (count >= 10000) throw new Error('Timer loop exceeded fixture limit');
    now = end;
  };
  let doc;
  class Event {
    constructor(type, init = {}) { this.type = type; this.bubbles = init.bubbles ?? true; Object.assign(this,init); }
    preventDefault() { this.defaultPrevented = true; }
    stopPropagation() { this.stopped = true; }
  }
  class Events {
    constructor() { this.listeners = new Map(); }
    addEventListener(type,fn) { if(!this.listeners.has(type))this.listeners.set(type,new Set());this.listeners.get(type).add(fn); }
    removeEventListener(type,fn) { this.listeners.get(type)?.delete(fn); }
    dispatchEvent(event) {
      event.target ||= this; event.currentTarget = this;
      for (const fn of [...(this.listeners.get(event.type)||[])]) fn(event);
      if(event.bubbles && !event.stopped && this.parentElement) this.parentElement.dispatchEvent(event);
      return !event.defaultPrevented;
    }
  }
  const dataName = name => 'data-'+String(name).replace(/[A-Z]/g, m => '-'+m.toLowerCase());
  class Element extends Events {
    constructor(tag="custom-element", attrs={}, children=[]) {
      super(); this.tagName=tag.toUpperCase();this.attrs={...attrs};this.childNodes=[];this.parentElement=null;this.ownerDocument=doc;
      this._style = Object.fromEntries((this.attrs.style||'').split(';').filter(v=>v.includes(':')).map(v=>{const i=v.indexOf(':');return[v.slice(0,i).trim(),v.slice(i+1).trim()];})); this.style = new Proxy(this._style,{get:(o,k)=>k==='setProperty'?((n,v)=>o[n]=String(v)):k==='getPropertyValue'?(n=>o[n]||''):k==='removeProperty'?(n=>delete o[n]):o[k],set:(o,k,v)=>(o[k]=v,true)});
      this.dataset=new Proxy({}, {get:(_,k)=>this.getAttribute(dataName(k))??undefined,set:(_,k,v)=>(this.setAttribute(dataName(k),v),true)});
      this.classList={contains:c=>this.classes.includes(c),add:(...cs)=>this.attrs.class=[...new Set([...this.classes,...cs])].join(' '),remove:(...cs)=>this.attrs.class=this.classes.filter(c=>!cs.includes(c)).join(' '),toggle:(c,force)=>{const on=force??!this.classes.includes(c);on?this.classList.add(c):this.classList.remove(c);return on;}};
      this._value=undefined;this.files=[];this.currentTime=0;this.paused=true;this.isConnected=true;
      children.forEach(child=>this.appendChild(typeof child==='string'?child:fromJSON(child)));
    }
    attachShadow(){this.shadowRoot=new Element('shadow-root');this.shadowRoot.host=this;return this.shadowRoot;}
    get activeElement(){return this.contains(doc.activeElement)?doc.activeElement:null;}
    get elements(){const all=this.querySelectorAll('[name]'), out={};for(const el of all){const name=el.getAttribute('name');if(el.getAttribute('type')==='radio'){if(!out[name])out[name]={get value(){return all.find(x=>x.getAttribute('name')===name&&x.checked)?.value||'';}};}else out[name]=el;}return out;}
    reportValidity(){return this.querySelectorAll('[required]').every(e=>e.value.length>0);}
    get classes(){return(this.attrs.class||'').split(/\s+/).filter(Boolean);}
    get attributes(){return Object.entries(this.attrs).map(([name,value])=>({name,value}));}
    get id(){return this.attrs.id||'';} set id(v){this.attrs.id=v;}
    get className(){return this.attrs.class||'';} set className(v){this.attrs.class=String(v);}
    get children(){return this.childNodes.filter(n=>typeof n!=='string');}
    get parentNode(){return this.parentElement;}
    get firstElementChild(){return this.children[0]||null;}
    get lastElementChild(){return this.children.at(-1)||null;}
    get nextElementSibling(){if(!this.parentElement)return null;const list=this.parentElement.children;return list[list.indexOf(this)+1]||null;}
    get textContent(){return this.childNodes.map(n=>typeof n==='string'?n:n.textContent).join('');}
    set textContent(value){this.childNodes=[String(value)];}
    get innerText(){return this.textContent;} set innerText(v){this.textContent=v;}
    get innerHTML(){return this._html||'';}
    set innerHTML(html){this.childNodes.forEach(n=>{if(typeof n!=='string')n.isConnected=false;});this._html=String(html);this.childNodes=[];parse(html).forEach(n=>this.appendChild(n));}
    get value(){return this._value??this.attrs.value??(this.tagName==='TEXTAREA'?this.textContent:'');}
    set value(v){this._value=String(v);}
    get hidden(){return 'hidden'in this.attrs;} set hidden(v){v?this.setAttribute('hidden',''):this.removeAttribute('hidden');}
    get disabled(){return 'disabled'in this.attrs;} set disabled(v){v?this.attrs.disabled='':delete this.attrs.disabled;}
    get checked(){return 'checked'in this.attrs;} set checked(v){v?this.attrs.checked='':delete this.attrs.checked;}
    get open(){return 'open'in this.attrs;} set open(v){v?this.attrs.open='':delete this.attrs.open;}
    get offsetWidth(){return 900;} get clientWidth(){return 900;} get offsetHeight(){return 650;} get clientHeight(){return 650;}
    getAttribute(name){return Object.hasOwn(this.attrs,name)?this.attrs[name]:null;}
    setAttribute(name,value){const before=this.attrs[name];this.attrs[name]=String(value);if(before!==this.attrs[name])attributeChanged(this,name);}
    removeAttribute(name){const had=this.hasAttribute(name);delete this.attrs[name];if(had)attributeChanged(this,name);}
    hasAttribute(name){return Object.hasOwn(this.attrs,name);}
    appendChild(child){this.childNodes.push(child);if(typeof child!=='string'){child.parentElement=this;child.ownerDocument=doc;}return child;}
    append(...nodes){nodes.forEach(n=>this.appendChild(n));}
    insertBefore(child,before){const i=this.childNodes.indexOf(before);if(i<0)return this.appendChild(child);this.childNodes.splice(i,0,child);if(typeof child!=='string'){child.parentElement=this;child.ownerDocument=doc;}return child;}
    prepend(child){this.childNodes.unshift(child);if(typeof child!=='string')child.parentElement=this;}
    remove(){if(this.parentElement)this.parentElement.childNodes=this.parentElement.childNodes.filter(x=>x!==this);this.parentElement=null;this.isConnected=false;}
    replaceChildren(...nodes){this.childNodes=[];this.append(...nodes);}
    contains(child){return child===this||this.children.some(c=>c.contains(child));}
    matches(selector){return selector.split(',').some(s=>matches(this,s.trim()));}
    closest(selector){let n=this;while(n){if(n.matches(selector))return n;n=n.parentElement;}return null;}
    querySelectorAll(selector){const out=[];const walk=n=>n.children.forEach(c=>{if(c.matches(selector))out.push(c);walk(c);});walk(this);return out;}
    querySelector(selector){return this.querySelectorAll(selector)[0]||null;}
    getRootNode(){let n=this;while(n.parentElement)n=n.parentElement;return n===doc.body?doc:n;}
    getBoundingClientRect(){return{x:0,y:0,left:0,top:0,right:900,bottom:650,width:900,height:650};}
    focus(){doc.activeElement=this;}
    select(){doc.activeElement=this;}
    setSelectionRange(){}
    click(){if(!this.disabled)this.dispatchEvent(new Event('click'));}
    scrollIntoView(){}
    setPointerCapture(id){this.pointer=id;} hasPointerCapture(id){return this.pointer===id;} releasePointerCapture(){this.pointer=null;}
    animate(keyframes,options){const record={el:this,keyframes,options,cancelled:false};capture.animations.push(record);return{finished:Promise.resolve(),cancel(){record.cancelled=true;},finish(){record.finished=true;},pause(){},play(){}};}
    getAnimations(){return[];}
    showModal(){this.open=true;} close(){this.open=false;this.dispatchEvent(new Event('close',{bubbles:false}));}
    play(){this.paused=false;return Promise.resolve();} pause(){this.paused=true;} load(){}
    getContext(){return new Proxy({}, {get:(_,key)=>key==='createLinearGradient'||key==='createRadialGradient'?(()=>({addColorStop(){}})):(()=>{}),set:()=>true});}
  }
  function fromJSON(n){return new Element(n.tag,n.attrs,n.children);}
  function parse(html){
    const p=spawnSync('python3',[path.join(__dirname,'domparse.py')],{input:String(html),encoding:'utf8',maxBuffer:10*1024*1024});
    if(p.status!==0)throw new Error(p.stderr);
    return JSON.parse(p.stdout).map(n=>typeof n==='string'?n:fromJSON(n));
  }
  function matches(el,selector){
    let s=selector.trim();if(!s)return false;if(s.includes('>')){const parts=s.split('>');return matches(el,parts.pop())&&el.parentElement&&matches(el.parentElement,parts.join('>'));}
    let nots=[];s=s.replace(/:not\(([^)]+)\)/g,(_,v)=>(nots.push(v),''));
    if(nots.some(n=>matches(el,n)))return false;
    // Split descendant selectors only outside attribute values.
    const parts=s.match(/(?:\[[^\]]*\]|[^\s>])+/g)||[];
    if(parts.length>1){if(!matches(el,parts.at(-1)))return false;let p=el.parentElement;for(let i=parts.length-2;i>=0;i--){while(p&&!matches(p,parts[i]))p=p.parentElement;if(!p)return false;p=p.parentElement;}return true;}
    if(s.includes(':disabled')&&!el.disabled)return false;
    if(s.includes(':checked')&&!el.checked)return false;
    if(s.includes(':first-child')&&el.parentElement?.firstElementChild!==el)return false;
    s=s.replace(/:(disabled|checked|first-child|scope)/g,'');
    let ok=true;
    s=s.replace(/\[([^\s=~^$*|\]]+)(?:([~^$*|]?=)["']?([^\]"']*)["']?)?\]/g,(_,name,op,value)=>{
      const actual=el.getAttribute(name);
      if(actual===null)ok=false;
      else if(op==='='&&actual!==value)ok=false;
      else if(op==='^='&&!actual.startsWith(value))ok=false;
      else if(op==='$='&&!actual.endsWith(value))ok=false;
      else if(op==='*='&&!actual.includes(value))ok=false;
      return'';
    });
    s=s.replace(/#([\w-]+)/g,(_,id)=>(ok=ok&&el.id===id,''));
    s=s.replace(/\.([\w-]+)/g,(_,c)=>(ok=ok&&el.classes.includes(c),''));
    if(s&&s!=='*'&&s.toUpperCase()!==el.tagName)ok=false;
    return ok;
  }
  doc=new Events();doc.hidden=false;doc.activeElement=null;doc.body=new Element('body');doc.documentElement=new Element('html');
  doc.createElement=tag=>new Element(tag);doc.createElementNS=(_,tag)=>new Element(tag);
  doc.querySelector=s=>doc.body.querySelector(s);doc.querySelectorAll=s=>doc.body.querySelectorAll(s);doc.getElementById=id=>doc.querySelector('#'+id);doc.getAnimations=()=>[];
  const media=new Events();media.matches=Boolean(options.reducedMotion);
  class MutationObserver{constructor(callback){this.callback=callback;capture.mutationObservers.push(this);}observe(target,options){this.target=target;this.options=options;}disconnect(){this.target=null;}}
  class IntersectionObserver{constructor(callback){this.callback=callback;this.targets=new Set();capture.intersectionObservers.push(this);}observe(target){this.targets.add(target);}disconnect(){this.targets.clear();}emit(entries){this.callback(entries.filter(entry=>this.targets.has(entry.target)),this);}}
  const win=Object.assign(new Events(),{document:doc,devicePixelRatio:1,performance:{now:()=>now},matchMedia:()=>media,setTimeout:(fn,ms)=>setTimer(fn,ms,false),clearTimeout:clearTimer,setInterval:(fn,ms)=>setTimer(fn,ms,true),clearInterval:clearTimer,requestAnimationFrame:fn=>setTimer(fn,16,false),cancelAnimationFrame:clearTimer,IntersectionObserver,MutationObserver,ResizeObserver:class{observe(){}disconnect(){}},getComputedStyle:el=>({getPropertyValue:n=>el.style[n]||'',animationName:'none'}),open:()=>({document:{open(){},write:s=>capture.printed=s,close(){}},focus(){},print(){capture.didPrint=true;}})});
  doc.defaultView=win;
  const storage={getItem:k=>{if(capture.storageBlocked)throw Error('Storage blocked');return memory.get(k)||null;},setItem:(k,v)=>{if(capture.storageBlocked)throw Error('Storage blocked');memory.set(k,String(v));},removeItem:k=>{if(capture.storageBlocked)throw Error('Storage blocked');memory.delete(k);}};
  class TestURL extends URL { static createObjectURL(){return'blob:local-test';} static revokeObjectURL(url){capture.revoked.push(url);} }
  const context={window:win,document:doc,Element,HTMLElement:Element,CustomEvent:Event,Event,PointerEvent:Event,URL:TestURL,console,performance:win.performance,localStorage:storage,navigator:{clipboard:{writeText:async text=>{if(capture.clipboardBlocked)throw Error('Clipboard blocked');capture.copied=text;}}},setTimeout:win.setTimeout,clearTimeout:clearTimer,setInterval:win.setInterval,clearInterval:clearTimer,requestAnimationFrame:win.requestAnimationFrame,cancelAnimationFrame:clearTimer,IntersectionObserver:win.IntersectionObserver,MutationObserver,ResizeObserver:win.ResizeObserver,getComputedStyle:win.getComputedStyle,matchMedia:win.matchMedia,CSS:{escape:s=>s},Blob,File:class{},Math,Date};
  win.window=win;win.navigator=context.navigator;win.CSS=context.CSS;
  const registry=new Map();
  context.customElements={get:name=>registry.get(name),define:(name,ctor)=>registry.set(name,ctor)};
  win.customElements=context.customElements;
  const project=path.join(__dirname,'..');
  const myths=JSON.parse(fs.readFileSync(path.join(project,'src/myths.json'),'utf8'));
  const source=fs.readFileSync(path.join(project,'src/widget.js'),'utf8');
  const prelude='const MYTHS='+JSON.stringify(myths)+';const STYLE="";const SCENE_CSS="";const FONT_URL="";const DISPLAY_FONT_URL="";'+function logoGut(){return '<svg></svg>';}.toString()+function sceneFor(id,revealed){return '<svg data-scene="'+id+'" data-revealed="'+revealed+'"></svg>';}.toString();
  vm.runInNewContext(prelude+source,context,{filename:'actual-widget-source-with-art-stubs.js'});
  const Ctor=registry.get('digidr-gastroenterology-myths');
  const app=new Ctor();app.setAttribute('storage-key',options.storageKey||'qa');doc.body.appendChild(app);
  if(options.storageBlocked)capture.storageBlocked=true;
  app.connectedCallback();
  const q=s=>app.shadowRoot.querySelector(s),qa=s=>app.shadowRoot.querySelectorAll(s);
  return {doc,app,capture,advance,timers,memory,Event,win,context,media,myths,q,qa};
}
module.exports={fixture};
