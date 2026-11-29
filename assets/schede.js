/* =====================================================================
   SCHEDE DEI PENSATORI
   Un'unica fonte per tutti i moduli. Per aggiungere una persona basta una voce
   in PEOPLE; nel testo dei moduli il nome diventa cliccabile così:
     <button class="p" data-p="benjamin">Walter Benjamin</button>
   Nel modulo 1 i titoli delle tavole (h3) vengono collegati da soli se coincidono con "nome".
   Ogni voce ha un blocco "it"; per tradurre si aggiunge un blocco "en" con gli stessi campi.
   moduli: i file dei moduli in cui la persona compare (per l'indice).
   ===================================================================== */
const PEOPLE = {
 "eco": {
  "nome": "Umberto Eco",
  "date": "Alessandria, 1932 · Milano, 2016",
  "moduli": [
   "tesi"
  ],
  "it": {
   "ruolo": "Semiologo, filosofo e scrittore italiano",
   "bio": "Si laurea a Torino con una tesi sull'estetica di Tommaso d'Aquino, lavora in Rai e in editoria, insegna semiotica a Bologna. Il successo mondiale del <em>Nome della rosa</em> lo rende uno degli intellettuali italiani più noti.",
   "idee": "Con <em>Opera aperta</em> descrive l'opera come campo di letture possibili. Nella semiotica distingue il modello del dizionario, ordinato ad albero, da quello dell'enciclopedia, rete aperta di rimandi culturali che si riorganizza con l'uso e somiglia a un rizoma. Riflette anche sui limiti dell'interpretazione.",
   "opere": [
    "<em>Opera aperta</em>, 1962",
    "<em>Trattato di semiotica generale</em>, 1975",
    "<em>Semiotica e filosofia del linguaggio</em>, 1984",
    "<em>I limiti dell'interpretazione</em>, 1990"
   ]
  },
  "en": {
   "ruolo": "Italian semiotician, philosopher and novelist",
   "bio": "He graduated in Turin with a thesis on the aesthetics of Thomas Aquinas, worked for RAI and in publishing, and taught semiotics in Bologna. The worldwide success of <em>The Name of the Rose</em> made him one of the best-known Italian intellectuals.",
   "idee": "In <em>The Open Work</em> he describes the work of art as a field of possible readings. In semiotics he distinguishes the model of the dictionary, ordered like a tree, from that of the encyclopaedia, an open network of cultural references that reorganises itself through use and resembles a rhizome. He also reflected on the limits of interpretation.",
   "opere": [
    "<em>The Open Work</em>, 1962",
    "<em>A Theory of Semiotics</em>, 1975",
    "<em>Semiotics and the Philosophy of Language</em>, 1984",
    "<em>The Limits of Interpretation</em>, 1990"
   ]
  }
 },
 "zou": {
  "nome": "James Zou",
  "date": "Docente, Università di Stanford",
  "moduli": [
   "tesi"
  ],
  "it": {
   "ruolo": "Informatico, ricercatore di apprendimento automatico",
   "bio": "Insegna Biomedical Data Science a Stanford, con affiliazioni in informatica e ingegneria elettrica. Lavora sull'affidabilità dei sistemi di apprendimento automatico e sulle loro applicazioni in biologia e medicina.",
   "idee": "Con Weixin Liang e altri ha mostrato nel 2023 che i rilevatori di testo generato scambiano per prodotti da una macchina più della metà dei temi scritti da studenti non madrelingua, perché misurano la prevedibilità della prosa; arricchendo il lessico degli stessi temi l'errore quasi scompare. Ne ha tratto un invito esplicito a non usare i rilevatori in ambito educativo.",
   "opere": [
    "«GPT detectors are biased against non-native English writers», <em>Patterns</em>, 2023 (con W. Liang, M. Yuksekgonul, Y. Mao, E. Wu)"
   ]
  },
  "en": {
   "date": "Professor, Stanford University",
   "ruolo": "Computer scientist, machine learning researcher",
   "bio": "He teaches Biomedical Data Science at Stanford, with affiliations in computer science and electrical engineering. He works on the reliability of machine learning systems and on their applications in biology and medicine.",
   "idee": "In 2023, with Weixin Liang and others, he showed that detectors of generated text mistake more than half of the essays written by non-native students for machine output, because they measure the predictability of prose; enriching the vocabulary of the same essays makes the error almost disappear. He drew from this an explicit call not to use detectors in education.",
   "opere": [
    "“GPT detectors are biased against non-native English writers”, <em>Patterns</em>, 2023 (with W. Liang, M. Yuksekgonul, Y. Mao, E. Wu)"
   ]
  }
 }
};

/* ---------- pannello laterale (non serve modificare oltre questa riga) ---------- */
(function(){
const css=`.scheda{position:fixed;inset:0;z-index:50;display:flex;justify-content:flex-end;visibility:hidden;pointer-events:none}
.scheda.open{visibility:visible;pointer-events:auto}
.scheda .veil{position:absolute;inset:0;background:color-mix(in srgb,var(--ink) 30%,transparent);opacity:0;transition:opacity .3s}
.scheda.open .veil{opacity:1}
.scheda article{position:relative;width:min(100%,560px);height:100%;overflow:auto;background:var(--bg);border-left:3px solid var(--ink);
  padding:calc(env(safe-area-inset-top,0px) + 1.6em) clamp(1.2em,4vw,2.4em) 3em;display:flex;flex-direction:column;gap:1em;
  transform:translateX(100%);transition:transform .45s cubic-bezier(.2,.8,.2,1);font-size:clamp(17px,1vw + 11px,20px)}
.scheda.open article{transform:none}
.scheda h2{font-size:clamp(2rem,4vw,3rem)}
.scheda .x{all:unset;cursor:pointer;align-self:flex-end;font-family:var(--mono);font-size:.7em;letter-spacing:.08em;text-transform:uppercase;border:1.5px solid var(--ink);border-radius:999px;padding:.35em .9em}
.scheda h4{margin:.6em 0 0;font-family:var(--mono);font-size:.66em;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--soft)}
.scheda ul{margin:0;padding-left:1.1em;display:flex;flex-direction:column;gap:.25em;font-size:.9em}
.scheda .dt{font-family:var(--mono);font-size:.72em;color:var(--soft)}
@media (prefers-reduced-motion:reduce){.scheda article,.scheda .veil{transition:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const el=document.createElement('div');el.className='scheda';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
el.innerHTML='<div class="veil"></div><article tabindex="-1"></article>';document.body.appendChild(el);
const art=el.querySelector('article');let back=null;
const L={it:{close:'Chiudi',bio:'Vita',idee:'Idee',opere:'Opere principali'},en:{close:'Close',bio:'Life',idee:'Ideas',opere:'Main works'}};
function lang(){return (window.SITE&&SITE.lang&&SITE.lang())||(document.body.classList.contains('en')?'en':'it')}
function open(id,from){const P=PEOPLE[id];if(!P)return;const l=lang(),t=P[l]||P.it,s=L[l]||L.it;back=from||null;
  art.innerHTML=`<button class="x">${s.close} ✕</button><span class="label">${t.ruolo}</span><h2>${P.nome}</h2>${(t.date||P.date)?`<span class="dt">${t.date||P.date}</span>`:''}
  <h4>${s.bio}</h4><p>${t.bio}</p><h4>${s.idee}</h4><p>${t.idee}</p>${t.opere&&t.opere.length?`<h4>${s.opere}</h4><ul>${t.opere.map(o=>`<li>${o}</li>`).join('')}</ul>`:''}`;
  el.classList.add('open');art.scrollTop=0;art.focus();art.querySelector('.x').onclick=close}
function close(){el.classList.remove('open');if(back)back.focus()}
el.querySelector('.veil').onclick=close;
addEventListener('keydown',e=>{if(e.key=='Escape'&&el.classList.contains('open'))close()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){e.preventDefault();open(b.dataset.p,b)}});
/* collega da sé i titoli delle tavole che coincidono con un nome (modulo 1) */
const byName={};for(const k in PEOPLE)byName[PEOPLE[k].nome]=k;
document.querySelectorAll('h3').forEach(h=>{const k=byName[h.textContent.trim()];if(k&&!h.querySelector('[data-p]')){
  h.innerHTML=`<button class="p" data-p="${k}">${h.textContent.trim()}</button>`;}});
if(!document.querySelector('style[data-p-style]')){const s2=document.createElement('style');s2.dataset.pStyle='';
  s2.textContent='.p{all:unset;cursor:pointer;border-bottom:1.5px dotted currentColor}.p:hover,.p:focus-visible{background:var(--ghost)}';document.head.appendChild(s2)}
window.SCHEDE={open,PEOPLE};
})();
