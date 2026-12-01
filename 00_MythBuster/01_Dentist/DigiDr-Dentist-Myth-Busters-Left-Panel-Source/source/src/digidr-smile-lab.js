/* Optional microsite wrapper. The activity URL owns its own isolated document. */
(function(){
  if(customElements.get('digidr-smile-lab'))return;
  class DigiDrSmileLab extends HTMLElement {
    static get observedAttributes(){return ['src','experience'];}
    constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML='<style>:host{display:block;width:100%}iframe{display:block;width:100%;height:850px;min-height:320px;border:0;background:transparent}</style><iframe title="DigiDr Smile Lab dental learning activities" loading="lazy" allow="clipboard-write" sandbox="allow-scripts allow-same-origin allow-downloads allow-popups allow-modals"></iframe>';this.frame=this.shadowRoot.querySelector('iframe');this.message=this.message.bind(this);}
    connectedCallback(){window.addEventListener('message',this.message);this.update();}
    disconnectedCallback(){window.removeEventListener('message',this.message);}
    attributeChangedCallback(){if(this.isConnected)this.update();}
    update(){const source=this.getAttribute('src');if(!source)return;let url;try{url=new URL(source,document.baseURI);}catch(_){return;}if(!['https:','http:','file:'].includes(url.protocol))return;url.searchParams.set('embed','1');const experience=this.getAttribute('experience');if(/^E(?:0[1-9]|10)$/.test(experience||''))url.searchParams.set('experience',experience);else url.searchParams.delete('experience');this.expectedOrigin=url.origin;if(this.frame.getAttribute('src')!==url.href)this.frame.src=url.href;}
    message(event){if(event.source!==this.frame.contentWindow||event.origin!==this.expectedOrigin)return;const data=event.data;if(data?.type!=='digidr-smile-lab:height'||data.version!==1||typeof data.height!=='number'||!Number.isFinite(data.height))return;this.frame.style.height=Math.max(320,Math.min(6000,Math.ceil(data.height)))+'px';}
  }
  customElements.define('digidr-smile-lab',DigiDrSmileLab);
})();
