/* Smile Lab embed. Host on the same site for persistent anonymous sessions. */
if(!customElements.get('digidr-dental-myths'))customElements.define('digidr-dental-myths',class extends HTMLElement{
  connectedCallback(){
    if(this.shadowRoot)return;
    let url;try{url=new URL(this.getAttribute('src'),window.location.href);if(url.protocol!=='https:'&&url.hostname!=='localhost')throw Error();}catch(_){this.textContent='A secure Smile Lab address is required.';return;}
    const shadow=this.attachShadow({mode:'open'});
    const style=document.createElement('style');style.textContent=':host{display:block;width:100%}iframe{display:block;width:100%;height:1100px;border:0;border-radius:24px;background:#fff}a{display:inline-block;font:12px system-ui,sans-serif;color:#2458f6;margin:9px 4px;text-underline-offset:3px}';shadow.appendChild(style);
    this.frame=document.createElement('iframe');this.frame.title='Smile Lab: dental myths and real answers';this.frame.src=url.href;this.frame.loading='lazy';this.frame.setAttribute('allow','clipboard-write');shadow.appendChild(this.frame);
    const link=document.createElement('a');link.href=url.href;link.target='_blank';link.rel='noopener';link.textContent='Open Smile Lab in its own page · use this if voting is unavailable';shadow.appendChild(link);
    this.receive=event=>{if(event.source!==this.frame.contentWindow||event.origin!==url.origin||event.data?.type!=='digidr-myths:resize')return;const height=Number(event.data.height);if(Number.isFinite(height)&&height>=200&&height<20000)this.frame.style.height=Math.ceil(height)+'px';};window.addEventListener('message',this.receive);
  }
  disconnectedCallback(){if(this.receive)window.removeEventListener('message',this.receive);}
});
