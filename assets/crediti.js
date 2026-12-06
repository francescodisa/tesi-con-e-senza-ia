/* =====================================================================
   CREDITI: fascia in fondo a ogni pagina. Copia adattata per «Una tesi con (e senza) l'IA».
   - testi: le frasi nelle due lingue
   - link: indirizzi esterni, nell'ordine in cui compaiono (k = etichetta, v = testo del link)
   ===================================================================== */
(function(){
const C={
 it:{lab:'Autore',txt:'Artista e filosofo, direttore de L\'Indiscreto. Insegna estetica e intelligenza artificiale. Questa guida nasce dall\'articolo «Come scrivere una tesi (bene) con l\'IA», uscito su <em>The Bunker</em>.',
  base:'Una tesi con (e senza) l\'IA · guida di libera consultazione',su:'Torna su',
  k:{sito:'Sito',riv:'Rivista',art:'Articoli',sal:'Saggi',cor:'Corso',ig:'Instagram',yt:'Video'}},
 en:{lab:'Author',txt:'Artist and philosopher, editor of L\'Indiscreto. Teaches aesthetics and artificial intelligence. This guide grew out of the article «Come scrivere una tesi (bene) con l\'IA», published in <em>The Bunker</em>.',
  base:'A thesis with (and without) AI · free to read',su:'Back to top',
  k:{sito:'Website',riv:'Magazine',art:'Articles',sal:'Essays',cor:'Course',ig:'Instagram',yt:'Videos'}}};
const L=[
 {k:'sito',v:'francescodisa.netlify.app',u:'https://francescodisa.netlify.app/'},
 {k:'riv',v:'L\'Indiscreto',u:'https://www.indiscreto.org'},
 {k:'art',v:'The Bunker',u:'https://www.the-bunker.it/autori/francesco-disa/'},
 {k:'sal',v:'The Philosophical Salon',u:'https://thephilosophicalsalon.com/author/francesco/'},
 {k:'cor',v:'Materiali sull\'IA',ve:'AI course materials',u:'https://francescodisa.github.io/ia-corsi/',ue:'https://francescodisa.github.io/ia-corsi/index-en.html'},
 {k:'ig',v:'@disa_fran',u:'https://www.instagram.com/disa_fran/'},
 {k:'yt',v:'YouTube',u:'https://www.youtube.com/@francescodisa'}];

/* Fascia scura in entrambi i temi: nera sul chiaro, grigio fondo con filetto chiaro sullo scuro. */
const css=`.crediti{--c-bg:#0F0F0F;--c-fg:#F2F2F0;--c-soft:#A2A2A0;--c-rule:#363634;
  background:var(--c-bg);color:var(--c-fg);border-top:3px solid var(--c-bg);margin-top:clamp(2rem,6vh,4rem);
  font-family:var(--body,Georgia,serif);font-size:clamp(16px,.6vw + 13px,19px);line-height:1.5}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .crediti{--c-bg:#161616;border-top-color:var(--ink)}}
:root[data-theme="dark"] .crediti{--c-bg:#161616;border-top-color:var(--ink)}
.cr-in{max-width:1240px;margin-inline:auto;padding:clamp(2.2rem,6vh,3.6rem) var(--gut,clamp(16px,5vw,72px)) clamp(1.6rem,4vh,2.4rem);
  display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:clamp(1.8rem,5vw,5rem);align-items:start}
.cr-who{display:flex;flex-direction:column;gap:.7em;min-width:0}
.cr-lab,.cr-k,.cr-row{font-family:var(--mono,"JetBrains Mono",monospace);letter-spacing:.12em;text-transform:uppercase;color:var(--c-soft)}
.cr-lab{font-size:.64em}
.cr-nome{margin:0;display:flex;align-items:center;gap:.45em;font-family:var(--display,sans-serif);font-weight:800;letter-spacing:-.03em;line-height:1;
  font-size:clamp(1.9rem,3.6vw,2.9rem)}
.cr-mark{flex:none;width:.66em;display:flex;flex-direction:column-reverse;gap:.075em}
.cr-mark i{display:block;height:.05em;background:linear-gradient(90deg,currentColor 42%,transparent 42% 58%,currentColor 58%)}
.cr-mark i.y{background:currentColor}
.cr-txt{margin:0;max-width:40ch;color:var(--c-fg);opacity:.86}
.cr-links{list-style:none;margin:0;padding:0;border-top:1px solid var(--c-rule)}
.cr-links li{border-bottom:1px solid var(--c-rule)}
.cr-links a{display:grid;grid-template-columns:7.5em 1fr auto;gap:1em;align-items:baseline;padding:.72em 0;color:var(--c-fg);text-decoration:none;transition:padding .25s}
.cr-k{font-size:.62em}
.cr-v{font-family:var(--display,sans-serif);font-weight:600;font-size:1.02em;letter-spacing:-.01em;min-width:0;overflow-wrap:break-word}
@media (max-width:520px){.cr-links a{grid-template-columns:5.6em 1fr auto;gap:.8em}.cr-v{font-size:.95em}}
.cr-ar{font-family:var(--mono,monospace);font-size:.8em;color:var(--c-soft);transition:transform .25s,color .25s}
.cr-links a:hover,.cr-links a:focus-visible{padding-left:.4em}
.cr-links a:hover .cr-v,.cr-links a:focus-visible .cr-v{text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:.2em}
.cr-links a:hover .cr-ar,.cr-links a:focus-visible .cr-ar{color:var(--c-fg);transform:translate(.15em,-.15em)}
.crediti a:focus-visible{outline:2px solid var(--c-soft);outline-offset:3px}
.cr-base{max-width:1240px;margin-inline:auto;padding:0 var(--gut,clamp(16px,5vw,72px)) calc(1.2em + env(safe-area-inset-bottom,0px))}
.cr-row{padding-top:1em;border-top:1px solid var(--c-rule);display:flex;flex-wrap:wrap;justify-content:space-between;gap:.6em 2em;font-size:.6em}
.cr-row a{color:inherit;text-decoration:none}.cr-base a:hover{color:var(--c-fg)}
@media (prefers-reduced-motion:reduce){.cr-links a,.cr-ar{transition:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const el=document.createElement('div');el.className='crediti';el.setAttribute('role','region');document.body.appendChild(el);
const mark='<span class="cr-mark" aria-hidden="true"><i class="y"></i><i></i><i class="y"></i><i class="y"></i><i></i><i class="y"></i></span>';
function draw(){const l=document.body.classList.contains('en')?'en':'it',t=C[l];
  el.setAttribute('aria-label',l=='en'?'Credits and links':'Crediti e link');
  el.innerHTML=`<div class="cr-in">
   <div class="cr-who"><span class="cr-lab">${t.lab}</span><p class="cr-nome">${mark}Francesco D'Isa</p><p class="cr-txt">${t.txt}</p></div>
   <ul class="cr-links">${L.map(x=>`<li><a href="${l=='en'&&x.ue?x.ue:x.u}" target="_blank" rel="noopener"><span class="cr-k">${t.k[x.k]}</span><span class="cr-v">${l=='en'&&x.ve?x.ve:x.v}</span><span class="cr-ar" aria-hidden="true">↗</span></a></li>`).join('')}</ul>
  </div>
  <div class="cr-base"><div class="cr-row"><span>${t.base}</span><a href="#top" onclick="scrollTo({top:0,behavior:'smooth'});return false">↑ ${t.su}</a></div></div>`}
draw();document.addEventListener('langchange',draw);
})();
