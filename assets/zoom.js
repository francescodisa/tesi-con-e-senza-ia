/* =====================================================================
   IMMAGINI A SCHERMO INTERO
   Ogni <figure> dentro <main> si apre a tutto schermo con un clic, intera e
   non ritagliata, con la sua didascalia: le fotografie e anche gli schemi
   disegnati in SVG. Il clic vale su tutta la figura (immagine, cornice, icona),
   salvo che su pulsanti, link e parti interattive degli schemi.
   Tasti: ← → per scorrere, Esc per chiudere, F per lo schermo intero del browser.
   ===================================================================== */
(function(){
const css=`
main figure{position:relative}
main figure.zz{cursor:zoom-in}
main figure.zz:hover::after{content:"⤢";position:absolute;top:.45em;right:.45em;width:1.9em;height:1.9em;display:grid;place-items:center;
  background:var(--ink);color:var(--bg);font-size:.8em;pointer-events:none;opacity:.85;z-index:2}
.lb{position:fixed;inset:0;z-index:300;background:#0b0b0b;color:#f2f2f0;display:none;grid-template-rows:1fr auto;padding:clamp(.6rem,2vw,1.6rem)}
.lb.open{display:grid}
.lb .stage{display:grid;place-items:center;min-height:0;position:relative}
.lb img{max-width:calc(100vw - 7rem);max-height:calc(100vh - 7.5rem);object-fit:contain;display:block;background:#fff;box-shadow:0 0 0 1px rgba(255,255,255,.12)}
.lb .sv{display:none;background:var(--bg);color:var(--ink);padding:clamp(1rem,3vw,2.4rem);width:min(calc(100vw - 7rem),calc((100vh - 7.5rem) * var(--ar,1.6)));max-height:calc(100vh - 7.5rem);box-sizing:border-box;overflow:auto}
.lb .sv svg{width:100%;height:auto;display:block;max-height:calc(100vh - 12rem)}
.lb.svgm img{display:none}.lb.svgm .sv{display:block}
.lb .cap{display:flex;gap:1.2em;align-items:baseline;justify-content:space-between;padding-top:.8em;font-family:var(--mono);font-size:clamp(.72rem,1.1vw,.95rem);line-height:1.45;color:#d8d8d4}
.lb .cap span:first-child{max-width:80ch}
.lb .n{color:#9a9a96;white-space:nowrap}
.lb button{all:unset;cursor:pointer;position:absolute;color:#f2f2f0;font-family:var(--mono);font-size:1.1rem;padding:.5em .8em;background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.25)}
.lb button:hover,.lb button:focus-visible{background:#f2f2f0;color:#111}
.lb .x{top:0;right:0}.lb .pv{left:0;top:50%;transform:translateY(-50%)}.lb .nx{right:0;top:50%;transform:translateY(-50%)}
.lb .fs{top:0;left:0}
.lb.one .pv,.lb.one .nx{display:none}
body.lb-on{overflow:hidden}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Immagine a schermo intero');
lb.innerHTML='<div class="stage"><img alt=""><div class="sv"></div><button class="pv" aria-label="Immagine precedente">←</button><button class="nx" aria-label="Immagine successiva">→</button><button class="fs" aria-label="Schermo intero">⛶</button><button class="x" aria-label="Chiudi">✕</button></div><div class="cap"><span></span><span class="n"></span></div>';
document.body.appendChild(lb);
const im=lb.querySelector('img'),sv=lb.querySelector('.sv'),cap=lb.querySelector('.cap span'),num=lb.querySelector('.n');
let list=[],i=0,back=null;
/* che cosa mostra una figura: la sua immagine, oppure il suo disegno */
function media(fg){
  if(fg.classList.contains('missing'))return null;
  const img=fg.querySelector('img');if(img&&img.getAttribute('src'))return img;
  const s=fg.querySelector('svg');if(s&&s.getBoundingClientRect().width>40)return s;
  return null}
function figs(){return [...document.querySelectorAll('main figure')].filter(f=>f.offsetParent!==null&&media(f))}
function mark(){document.querySelectorAll('main figure').forEach(f=>f.classList.toggle('zz',!!media(f)))}
function show(){const fg=list[i],x=media(fg);
  if(x.tagName==='IMG'){lb.classList.remove('svgm');im.src=x.currentSrc||x.src;im.alt=x.alt||''}
  else{lb.classList.add('svgm');sv.innerHTML='';const c=x.cloneNode(true);c.removeAttribute('width');c.removeAttribute('height');c.removeAttribute('id');
    c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));sv.appendChild(c);
    const vb=x.viewBox&&x.viewBox.baseVal,r=x.getBoundingClientRect();const ar=(vb&&vb.width)?vb.width/vb.height:(r.width/Math.max(1,r.height));sv.style.setProperty('--ar',ar)}
  const fc=fg.querySelector('figcaption');
  cap.innerHTML=fc?fc.innerHTML:((x.alt)||x.getAttribute('aria-label')||'');num.textContent=list.length>1?`${i+1} / ${list.length}`:'';lb.classList.toggle('one',list.length<2)}
function open(fg){if(fg&&fg.tagName!=='FIGURE')fg=fg.closest('figure');list=figs();i=Math.max(0,list.indexOf(fg));if(!list.length)return;back=fg;show();lb.classList.add('open');document.body.classList.add('lb-on');lb.querySelector('.x').focus()}
function close(){lb.classList.remove('open');document.body.classList.remove('lb-on');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
function go(d){i=(i+d+list.length)%list.length;show()}
/* un clic su una parte interattiva (pulsante, link, punto cliccabile di uno schema) non apre lo zoom */
function interattivo(t,fg){for(let e=t;e&&e!==fg;e=e.parentElement){
  if(e.matches&&e.matches('a,button,input,select,textarea,summary,label,[role=button],[onclick],[tabindex],.hit'))return true;
  if(e.tagName!=='IMG'&&getComputedStyle(e).cursor==='pointer')return true}return false}
document.addEventListener('click',e=>{if(lb.contains(e.target))return;const fg=e.target.closest&&e.target.closest('main figure');if(!fg||!media(fg))return;
  if(interattivo(e.target,fg))return;e.preventDefault();open(fg)});
lb.querySelector('.x').onclick=close;lb.querySelector('.pv').onclick=()=>go(-1);lb.querySelector('.nx').onclick=()=>go(1);
lb.querySelector('.fs').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else if(lb.requestFullscreen)lb.requestFullscreen().catch(()=>{})};
lb.addEventListener('click',e=>{if(e.target===lb||e.target.classList.contains('stage'))close()});
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;
  if(e.key=='Escape'){if(!document.fullscreenElement)close()}
  else if(e.key=='ArrowRight'){go(1)}else if(e.key=='ArrowLeft'){go(-1)}
  else if(e.key=='f'||e.key=='F'){lb.querySelector('.fs').click()}else return;
  e.preventDefault();e.stopImmediatePropagation()},true);
/* le figure cambiano (immagini mancanti, schemi disegnati dopo): si ricontrolla */
mark();addEventListener('load',mark);setTimeout(mark,800);
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')setTimeout(mark,0)},true);
window.SITE=window.SITE||{};window.SITE.zoom=open;
})();
