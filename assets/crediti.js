/* =====================================================================
   CREDITI: compaiono in fondo a ogni pagina. Per modificarli basta cambiare qui.
   ===================================================================== */
(function(){
const C={it:{a:'Testo di',b:'dall\'articolo',libro:'«Come scrivere una tesi (bene) con l\'IA», <em>The Bunker</em>',sito:'Sito',ig:'Instagram'},
 en:{a:'Text by',b:'from the article',libro:'«Come scrivere una tesi (bene) con l\'IA», <em>The Bunker</em>',sito:'Website',ig:'Instagram'}};
const css=`.crediti{border-top:1px solid var(--rule);margin-top:1rem;padding:1.1rem clamp(16px,5vw,72px) calc(1.3rem + env(safe-area-inset-bottom,0px));
  font-family:var(--mono,"JetBrains Mono",monospace);font-size:12px;letter-spacing:.03em;color:var(--soft,#6B6B6B);display:flex;flex-wrap:wrap;gap:.4em 1.6em;justify-content:center;text-align:center}
.crediti a{color:inherit;text-decoration:none;border-bottom:1px solid var(--rule,#DEDEDC)}.crediti a:hover{color:var(--ink,#0F0F0F)}
.crediti b{font-weight:600;color:var(--ink,#0F0F0F)}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const el=document.createElement('div');el.className='crediti';document.body.appendChild(el);
function draw(){const l=document.body.classList.contains('en')?'en':'it',t=C[l];
  el.innerHTML=`<span>${t.a} <b>Francesco D'Isa</b>, ${t.b} ${t.libro}</span>
  <span>${t.sito} · <a href="https://francescodisa.netlify.app/" target="_blank" rel="noopener">francescodisa.netlify.app</a></span>
  <span>${t.ig} · <a href="https://www.instagram.com/disa_fran/" target="_blank" rel="noopener">@disa_fran</a></span>`}
draw();document.addEventListener('langchange',draw);
})();
