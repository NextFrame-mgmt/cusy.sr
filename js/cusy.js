document.documentElement.classList.add('js');
var stagione = new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
var mese = Number(stagione.find(function(p){return p.type==='month';}).value);
var giorno = Number(stagione.find(function(p){return p.type==='day';}).value);
document.getElementById('befana').hidden = !((mese===12 && giorno>=15) || (mese===1 && giorno<=6));
var WA='393335413189';
function wa(msg){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(msg);}
var riduci=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

(function(){
  var voci=['Abiti per bambini','Corredini nascita','Fiocchi personalizzati','Premaman','Bomboniere','Riparazioni','Pezzi unici'];
  var html=voci.map(function(v){return '<span>'+v+'</span><b>✂</b>';}).join('');
  var track=document.getElementById('marqueeTrack');
  if(track)track.innerHTML=html+html;
})();

var servizi=[
 {n:'01 · Su misura',titolo:'Abiti e capi per bambini',img:'media/servizio-nascita.jpg',alt:'Asciugamano giallo per bambini con musetto di orsetto ricamato',
  desc:'Su misura per cerimonie e ogni giorno, nelle misure del tuo bambino: scegliamo insieme tessuti, colori e ricami.',
  prezzi:[['Abiti e capi','35 €'],['Cerimonia','60 €']],tempo:'2–3 settimane'},
 {n:'02 · Personalizzati',titolo:'Corredini e nascita',img:'media/chi-siamo-1.jpg',alt:'Tovaglietta per la nascita con giraffa ricamata',
  desc:'Set nascita, fiocchi e dettagli personalizzati per i primi giorni: il nome ricamato rende ogni pezzo un ricordo.',
  prezzi:[['Set nascita','45 €'],['Fiocco nascita personalizzato','35 €']],tempo:'2–3 settimane'},
 {n:'03 · Comfort',titolo:'Premaman & Maternità',img:'media/servizio-premaman.jpg',alt:'Culla in fettuccia con orsacchiotto, per la maternità',
  desc:'Capi comodi e femminili per la gravidanza e l’allattamento, pensati per accompagnarti con dolcezza.',
  prezzi:[['Capi premaman','60 €'],['Abito cerimonia','120 €']],tempo:'2–3 settimane'},
 {n:'04 · Cerimonie',titolo:'Bomboniere & Ricordi',img:'media/servizio-bambini.jpg',alt:'Gnomo artigianale per laurea, bomboniera fatta a mano',
  desc:'Bomboniere e ricordini fatti a mano per nascite, battesimi, lauree ed eventi speciali, anche in quantità.',
  prezzi:[['Bomboniere, a pezzo','3,50 €'],['Personalizzate','5 €']],tempo:'3–4 settimane · prenota 4–6 settimane prima'},
 {n:'05 · Cura del capo',titolo:'Riparazioni & Modifiche',img:'media/riparazioni-tessuti.jpg',alt:'Tessuti e asciugamani piegati con cura, pronti per essere recuperati',
  desc:'Orli, aggiustamenti e recupero dei capi a cui tieni: ridiamo vita a ciò che ami, punto dopo punto.',
  prezzi:[['Orli','6 €'],['Modifiche','10 €']],tempo:'3–7 giorni'}
];
if (!document.getElementById('serviziGrid').children.length) document.getElementById('serviziGrid').innerHTML=servizi.map(function(s,i){
  var prezzi=s.prezzi.map(function(p){
    return '<div class="prezzo"><span class="nome">'+p[0]+'</span><span class="punti"></span>'+
           '<span class="valore"><small>da</small> '+p[1]+'</span></div>';
  }).join('');
  return '<article class="card rv" style="--d:'+(i*0.09)+'s">'+
    '<div class="card-foto"><img src="'+s.img+'" alt="'+s.alt+'" loading="lazy" decoding="async"><span class="card-num">'+s.n+'</span></div>'+
    '<div class="card-corpo"><h3>'+s.titolo+'</h3><p class="desc">'+s.desc+'</p>'+
    '<div class="prezzi">'+prezzi+'</div>'+
    '<div class="card-piede"><span class="tempo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>'+s.tempo+'</span>'+
    '<a class="cta-mini" target="_blank" rel="noopener" href="'+wa('Ciao Concy! Vorrei informazioni su: '+s.titolo+'.')+'">Chiedi su WhatsApp<span class="freccia">→</span></a></div>'+
    '</div></article>';
}).join('');

var lavori=[
 {cat:'nascita',catNome:'Nascita',titolo:'Fiocco nascita personalizzato',desc:'Nome realizzato a mano, colori a scelta',prezzo:'da 35 €',img:'media/fiocco-studio-web.jpg',alt:'Fiocco nascita personalizzato con il nome Andrea realizzato a mano'},
 {cat:'casa',catNome:'Casa',titolo:'Gufo fermaporta',desc:'Fermaporta in stoffa, cucito a mano',prezzo:'da 18 €',img:'media/lavoro-1.jpg',alt:'Gufo fermaporta in stoffa'},
 {cat:'bomboniere',catNome:'Bomboniere',titolo:'Fatine',desc:'Fatine fatte a mano, in coppia',prezzo:'coppia da 18 €',img:'media/lavoro-2.jpg',alt:'Fatine fatte a mano'},
 {cat:'bambini',catNome:'Bambini',titolo:'Peluche arancione',desc:'Peluche artigianale, morbido e unico',prezzo:'da 25 €',img:'media/lavoro-3.jpg',alt:'Peluche arancione fatto a mano'},
 {cat:'casa',catNome:'Casa',titolo:'Guanto da forno per due',desc:'Pratico, elegante e creativo per la cucina',prezzo:'da 15 €',img:'media/lavoro-4.jpg',imgs:['media/lavoro-4.jpg','media/guanto-2-web.jpg'],alt:'Guanto da forno doppio in stoffa azzurra'},
 {cat:'bomboniere',catNome:'Bomboniere',titolo:'Portachiavi colorati',desc:'Intrecciati a mano, tanti colori e modelli, anche per laurea',prezzo:'da 6 €',img:'media/servizio-riparazioni.jpg',imgs:['media/servizio-riparazioni.jpg','media/portachiavi-laurea-studio-web.jpg'],alt:'Portachiavi colorati intrecciati a mano'},
 {cat:'casa',catNome:'Casa',titolo:'Tulipani in stoffa',desc:'Mazzo decorativo che non appassisce',prezzo:'da 18 €',img:'media/lavoro-5-web.jpg',imgs:['media/lavoro-5-web.jpg','media/tulipani-prod-web.jpg'],alt:'Tulipani in stoffa decorativi'},
 {cat:'bomboniere',catNome:'Bomboniere',titolo:'Quadretto laurea',desc:'Per eventi speciali e ricordi',prezzo:'da 20 €',img:'media/servizio-bomboniere.jpg',alt:'Quadretto laurea fatto a mano'},
 {cat:'nascita',catNome:'Nascita',titolo:'Bambolina su cerchio',desc:'Fiocco nascita o decorazione cameretta, nome e colori a scelta',prezzo:'da 25 €',img:'media/bambolina-web.jpg',imgs:['media/bambolina-web.jpg','media/bambolina-close-web.jpg'],alt:'Bambolina fatta a mano su cerchio decorativo'},
 {cat:'nascita',catNome:'Nascita',titolo:'Cicogna fiocco nascita',desc:'Azzurro o rosa, con tutù in tulle',prezzo:'da 30 €',img:'media/cicogna-web.jpg',alt:'Cicogne fiocco nascita azzurra e rosa con tutù in tulle'},
 {cat:'bambini',catNome:'Bambini',titolo:'Gatto di pezza',desc:'Pupazzo cucito a mano, su ordinazione',prezzo:'da 20 €',img:'media/gatto-studio-web.jpg',alt:'Gatto di pezza cucito a mano'},
 {cat:'casa',catNome:'Casa',titolo:'Gallina fermaporta',desc:'Simpatica e di arredo, cucita a mano',prezzo:'da 18 €',img:'media/gallina-web.jpg',alt:'Gallina fermaporta cucita a mano'},
 {cat:'casa',catNome:'Casa',titolo:'Mazzo di fiori in stoffa',desc:'Un mazzo che dura in eterno',prezzo:'da 18 €',img:'media/mazzo-web.jpg',imgs:['media/mazzo-web.jpg','media/mazzo-close-web.jpg'],alt:'Mazzo di fiori in stoffa rosa e viola'},
 {cat:'bambini',catNome:'Bambini',titolo:'Margherita sorridente',desc:'Fiore in stoffa, anche in altri colori',prezzo:'da 15 €',img:'media/margherita-studio-web.jpg',alt:'Margherita in stoffa rosa fatta a mano'},
 {cat:'casa',catNome:'Casa',titolo:'Runner da tavola chevron',desc:'Centrotavola all\'uncinetto, grigi e bianchi, su misura',prezzo:'da 25 €',img:'media/runner-chevron-studio-web.jpg',alt:'Runner da tavola all\'uncinetto a chevron grigio e bianco'},
 {cat:'casa',catNome:'Casa',titolo:'Runner da tavola a cerchi',desc:'Cerchi all\'uncinetto nei toni caldi, colori a scelta',prezzo:'da 25 €',img:'media/runner-cerchi-studio-web.jpg',imgs:['media/runner-cerchi-studio-web.jpg','media/runner-cerchi-2-web.jpg'],alt:'Runner da tavola a cerchi all\'uncinetto nei toni caldi'},
 {cat:'casa',catNome:'Casa',titolo:'Cerchio fiori macramè',desc:'Decorazione da parete con fiori e perle in legno',prezzo:'da 25 €',img:'media/cerchio-fiori-web.jpg',alt:'Cerchio decorativo macramè con fiori colorati'},
 {cat:'bambini',catNome:'Bambini',titolo:'Bamboline in feltro',desc:'Ognuna diversa, vestiti e capelli a scelta',prezzo:'da 12 €',img:'media/bamboline-feltro-web.jpg',alt:'Bamboline in feltro fatte a mano'},
 {cat:'casa',catNome:'Casa',titolo:'Ghirlanda di casette',desc:'Casette in stoffa cucite a mano, ognuna diversa',prezzo:'da 35 €',img:'media/casette-studio-web.jpg',imgs:['media/casette-studio-web.jpg','media/casette-web.jpg','media/casetta-1-web.jpg','media/casetta-2-web.jpg','media/casetta-3-web.jpg'],alt:'Ghirlanda di casette in stoffa cucite a mano'}
,
 {cat:'casa',catNome:'Casa',titolo:'Presine da cucina',desc:'Coppia in stoffa, fantasie a scelta',prezzo:'coppia da 10 €',img:'media/presine-studio-web.jpg',alt:'Presine da cucina in stoffa'},
 {cat:'casa',catNome:'Casa',titolo:'Sottopentola a fiore',desc:'Fiore trapuntato patchwork, colori a scelta',prezzo:'da 18 €',img:'media/sottopentola-studio-web.jpg',imgs:['media/sottopentola-studio-web.jpg','media/sottopentola-1-web.jpg'],alt:'Sottopentola a fiore trapuntato patchwork'},
 {cat:'bomboniere',catNome:'Bomboniere',titolo:'Alberelli macramè',desc:'Decorazioni natalizie intrecciate a mano',prezzo:'da 8 €',img:'media/alberello-studio-web.jpg',imgs:['media/alberello-studio-web.jpg','media/alberelli-box-web.jpg'],alt:'Alberello macramè fatto a mano'},
 {cat:'bomboniere',catNome:'Bomboniere',titolo:'Faccine',desc:'Visetti dipinti a mano, capelli e fiocchi a scelta',prezzo:'da 6 €',img:'media/faccine-studio-web.jpg',alt:'Faccine dipinte a mano'},
 {cat:'nascita',catNome:'Nascita',titolo:'Fiocco nascita leoncino',desc:'Leoncino all\'uncinetto con nome personalizzato',prezzo:'da 35 €',img:'media/leoncino-web.jpg',alt:'Fiocco nascita con leoncino all\'uncinetto e nome Andrea'},
 {cat:'nascita',catNome:'Nascita',titolo:'Culla in fettuccia azzurra',desc:'Variante azzurra con materassino e nappe, colori a scelta',prezzo:'da 60 €',img:'media/culla-azzurra-studio-web.jpg',imgs:['media/culla-azzurra-studio-web.jpg','media/culla-azzurra-2-web.jpg','media/culla-azzurra-1-web.jpg','media/culla-azzurra-3-web.jpg'],alt:'Culla in fettuccia azzurra con orsacchiotto'},
 {cat:'bambini',catNome:'Bambini',titolo:'Tovaglietta pesciolini',desc:'Per la pappa, applicazioni cucite a mano',prezzo:'da 15 €',img:'media/pesci-studio-web.jpg',alt:'Tovaglietta blu con pesciolini applicati a mano'},
 {cat:'bambini',catNome:'Bambini',titolo:'Tovaglietta ranocchia',desc:'Per la pappa, ranocchia applicata a mano',prezzo:'da 15 €',img:'media/rana-studio-web.jpg',alt:'Tovaglietta bianca con ranocchia applicata a mano'}

];
var grid=document.getElementById('galleriaGrid');
if (!grid.children.length) grid.innerHTML=lavori.map(function(l,i){
  return '<button class="pezzo rv" style="--d:'+(i%4*0.08)+'s" data-cat="'+l.cat+'" data-i="'+i+'" aria-label="Apri la scheda di '+l.titolo+'">'+
    '<span class="foto"><img src="'+l.img+'" alt="'+l.alt+'" loading="lazy" decoding="async"><span class="tag-prezzo">'+l.prezzo+'</span></span>'+
    '<h3>'+l.titolo+'</h3><p>'+l.desc+'</p></button>';
}).join('');
var conteggio=document.getElementById('conteggio');
function aggiornaConteggio(n,tutti){conteggio.textContent=tutti?n+' lavori in galleria.':(n===1?'1 lavoro in questa categoria.':n+' lavori in questa categoria.');}
aggiornaConteggio(lavori.length,true);
document.querySelectorAll('.filtro').forEach(function(btn){
  btn.addEventListener('click',function(){
    document.querySelectorAll('.filtro').forEach(function(b){b.classList.remove('attivo');b.setAttribute('aria-pressed','false');});
    btn.classList.add('attivo');btn.setAttribute('aria-pressed','true');
    var f=btn.dataset.filtro,n=0;
    grid.querySelectorAll('.pezzo').forEach(function(card){
      var mostra=f==='tutti'||card.dataset.cat===f;
      card.classList.toggle('nascosto',!mostra);
      card.classList.remove('pop');
      if(mostra){n++;void card.offsetWidth;card.classList.add('pop','in');card.style.animationDelay=(n*0.06)+'s';}
    });
    aggiornaConteggio(n,f==='tutti');
  });
});

var lb=document.getElementById('lightbox'),ultimoFocus=null;
var lbImgs=[],lbIdx=0;
var modelloAttivo=null;
function slugCUSY(testo){
  return testo.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}
function aggiornaRichiesta(){
  if(!modelloAttivo)return;
  var valore=function(id){return document.getElementById(id).value.trim();};
  var quantita=Number(valore('richiestaQuantita'));
  var righe=['Ciao Concy! Vorrei un preventivo per '+modelloAttivo.titolo+'.'];
  if(valore('richiestaColore'))righe.push('Colore o tessuto: '+valore('richiestaColore'));
  if(valore('richiestaNome'))righe.push('Nome da ricamare: '+valore('richiestaNome'));
  if(Number.isInteger(quantita)&&quantita>=1&&quantita<=999)righe.push('Quantità: '+quantita);
  if(valore('richiestaDettagli'))righe.push('Dettagli: '+valore('richiestaDettagli'));
  righe.push('Mi puoi indicare prezzo e tempi?');
  document.getElementById('lbCta').href=wa(righe.join('\n'));
}
document.getElementById('personalizza').addEventListener('input',aggiornaRichiesta);
function mostraLbFoto(){document.getElementById('lbImg').src=lbImgs[lbIdx];
  var multi=lbImgs.length>1;
  document.getElementById('lbPrev').style.display=multi?'block':'none';
  document.getElementById('lbNext').style.display=multi?'block':'none';
  var c=document.getElementById('lbCount');c.style.display=multi?'block':'none';c.textContent=(lbIdx+1)+' / '+lbImgs.length;}
document.getElementById('lbPrev').addEventListener('click',function(){lbIdx=(lbIdx-1+lbImgs.length)%lbImgs.length;mostraLbFoto();});
document.getElementById('lbNext').addEventListener('click',function(){lbIdx=(lbIdx+1)%lbImgs.length;mostraLbFoto();});
function apriLb(l){
  modelloAttivo=l;
  ['richiestaColore','richiestaNome','richiestaDettagli'].forEach(function(id){document.getElementById(id).value='';});
  document.getElementById('richiestaQuantita').value='1';
  document.getElementById('lbScheda').href='catalogo/'+slugCUSY(l.titolo)+'.html';
  lbImgs=l.imgs||[l.img];lbIdx=0;mostraLbFoto();
  document.getElementById('lbImg').alt=l.alt;
  document.getElementById('lbCat').textContent=l.catNome;
  document.getElementById('lbTitolo').textContent=l.titolo;
  document.getElementById('lbDesc').textContent=l.desc+'. Ogni pezzo è unico: lo rifaccio su misura nei colori e nei dettagli che preferisci.';
  document.getElementById('lbPrezzo').innerHTML=l.prezzo.replace(/^da /,'<small>da</small> ').replace(/^coppia da /,'<small>coppia da</small> ');
  aggiornaRichiesta();
  ultimoFocus=document.activeElement;
  lb.classList.add('aperta');document.body.style.overflow='hidden';
  document.getElementById('lbChiudi').focus();
}
function chiudiLb(){
  if(!lb.classList.contains('aperta'))return;
  lb.classList.remove('aperta');document.body.style.overflow='';
  if(ultimoFocus)ultimoFocus.focus();
}
grid.addEventListener('click',function(e){
  var card=e.target.closest('.pezzo');if(card)apriLb(lavori[+card.dataset.i]);
});
document.getElementById('lbChiudi').addEventListener('click',chiudiLb);
lb.addEventListener('click',function(e){if(e.target===lb)chiudiLb();});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){
    chiudiLb();
    if(document.body.classList.contains('menu-open')){
      document.body.classList.remove('menu-open');document.body.style.overflow='';
      var b=document.getElementById('burger');b.setAttribute('aria-expanded','false');
      b.setAttribute('aria-label','Apri il menu');b.focus();
    }
  }
  if(e.key==='Tab'&&lb.classList.contains('aperta')){
    var controls=Array.from(lb.querySelectorAll('button,a[href],input,textarea')).filter(function(el){return el.getClientRects().length;});
    var first=controls[0],last=controls[controls.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
});

var passi=[
 ['Mi racconti l’idea','Scrivimi su WhatsApp o via e-mail: ascolto esigenze, misure e dettagli che desideri.'],
 ['Scegliamo tessuti e dettagli','Selezioniamo insieme tessuti, colori, ricami e finiture, così il pezzo racconta davvero te.'],
 ['Preventivo chiaro','Ti dico costo e tempi prima di iniziare. Pagamento intero e anticipato alla conferma, senza acconti.'],
 ['Cucio a mano','Confeziono il tuo pezzo unico, uno alla volta, con cura artigianale.'],
 ['Ritiro o consegna','Ritiro gratuito a Rosolini, oppure spedizione tracciata in tutta Italia, gratuita sopra i 50 €.']
];
if (!document.getElementById('passi').children.length) document.getElementById('passi').innerHTML=passi.map(function(p,i){
  return '<div class="passo rv" style="--d:'+(i*0.11)+'s"><div class="cerchio">'+(i+1)+'</div><div><h3>'+p[0]+'</h3><p>'+p[1]+'</p></div></div>';
}).join('');

var faq=[
 ['Quanto costa un lavoro su misura?','A titolo indicativo: abiti bambini <b>da 35 €</b> (cerimonia da 60 €), set nascita <b>da 45 €</b>, fiocco nascita personalizzato <b>da 35 €</b>, capi premaman <b>da 60 €</b>, bomboniere <b>da 3,50 € a pezzo</b> (personalizzate da 5 €), riparazioni <b>da 6 €</b>. Il prezzo finale dipende da modello, tessuti e dettagli: nel preventivo te lo dico chiaro prima di iniziare, senza impegno.'],
 ['Quanto tempo serve?','In genere: piccoli lavori <b>5–7 giorni lavorativi</b>, capi e corredini <b>2–3 settimane</b>, bomboniere <b>3–4 settimane</b> (per gli eventi prenota con 4–6 settimane di anticipo), riparazioni <b>3–7 giorni</b>. Se hai una data precisa dimmela subito: valutiamo insieme anche le urgenze.'],
 ['Posso scegliere tessuti e colori?','Sì: scegliamo insieme tessuti, colori, ricami e finiture, così il pezzo finale racconta davvero te e la tua famiglia.'],
 ['Come ricevo il lavoro finito?','Ritiro a Rosolini gratuito. Spedizione tracciata in tutta Italia: <b>6,90 €</b> per pacchi piccoli, <b>9,90 €</b> per lavori voluminosi o bomboniere in quantità, <b>gratuita per ordini sopra i 50 €</b>. Consegna in genere in 2–5 giorni lavorativi dalla spedizione.'],
 ['Come funziona il pagamento?','Il pagamento è <b>intero e anticipato</b> alla conferma dell’ordine, senza acconti. I metodi sono concordati nel preventivo. Per il ritiro a Rosolini è possibile anche pagare in contanti alla consegna. Prima di confermare, chiedimi informazioni sulle condizioni di recesso e sulla garanzia applicabile al tuo ordine.'],
 ['Fai anche bomboniere in quantità?','Sì, per nascite, battesimi, lauree ed eventi speciali. Scrivimi quantità e data: prepariamo insieme modello e preventivo.']
];
if (!document.getElementById('faqBox').children.length) document.getElementById('faqBox').innerHTML=faq.map(function(f,i){
  return '<div class="domanda rv" style="--d:'+(i*0.06)+'s"><button aria-expanded="false">'+f[0]+'<span class="piu">+</span></button>'+
         '<div class="risposta"><div><p>'+f[1]+'</p></div></div></div>';
}).join('');
document.querySelectorAll('.domanda button').forEach(function(btn){
  btn.addEventListener('click',function(){
    var box=btn.parentElement,eraAperta=box.classList.contains('aperta');
    document.querySelectorAll('.domanda.aperta').forEach(function(d){
      d.classList.remove('aperta');d.querySelector('button').setAttribute('aria-expanded','false');
    });
    if(!eraAperta){box.classList.add('aperta');btn.setAttribute('aria-expanded','true');}
  });
});

var daRivelare=Array.prototype.slice.call(document.querySelectorAll('.rv,.rv-img'));
function rivela(el){el.classList.add('in');}
function controllaReveal(){
  daRivelare=daRivelare.filter(function(el){
    var r=el.getBoundingClientRect();if(r.top<window.innerHeight*1.12||r.bottom<0){rivela(el);return false;}
    return true;
  });
}
if('IntersectionObserver' in window&&!riduci){
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){if(en.isIntersecting){rivela(en.target);io.unobserve(en.target);}});
  },{threshold:0.08,rootMargin:'0px 0px 12% 0px'});
  daRivelare.forEach(function(el){io.observe(el);});
}else{
  daRivelare.forEach(rivela);daRivelare=[];
}
controllaReveal();
window.addEventListener('scroll',controllaReveal,{passive:true});
window.addEventListener('resize',controllaReveal);
setTimeout(controllaReveal,1200);

var nav=document.getElementById('nav'),waFloat=document.getElementById('waFloat'),
    video=document.getElementById('heroVideo'),ticking=false;
function onScroll(){
  var y=window.scrollY;
  nav.classList.toggle('scrolled',y>40);
  waFloat.classList.toggle('mostra',y>520);
  if(video&&!riduci&&y<window.innerHeight){
    var tr='translateY('+(y*0.09)+'px) scale(1.04)';video.style.transform=tr;var hf=document.getElementById('heroFallback');if(hf)hf.style.transform=tr;
  }
  ticking=false;
}
window.addEventListener('scroll',function(){
  if(!ticking){requestAnimationFrame(onScroll);ticking=true;}
},{passive:true});
onScroll();

var burger=document.getElementById('burger');
burger.addEventListener('click',function(){
  var aperto=document.body.classList.toggle('menu-open');
  burger.setAttribute('aria-expanded',aperto?'true':'false');
  burger.setAttribute('aria-label',aperto?'Chiudi il menu':'Apri il menu');
  document.body.style.overflow=aperto?'hidden':'';
});
document.querySelectorAll('.mobile-menu a').forEach(function(a){
  a.addEventListener('click',function(){
    document.body.classList.remove('menu-open');document.body.style.overflow='';
    burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Apri il menu');
  });
});

/* video hero + culla: autoplay iOS robusto, mai insieme, scrub culla */
(function(){
  var hero=document.getElementById('heroVideo'),
      heroArco=document.getElementById('heroArco'),
      heroFallback=document.getElementById('heroFallback'),
      stage=document.getElementById('cullaStage'),
      cv=document.getElementById('cullaVideo'),
      barra=document.getElementById('cullaBarra'),
      range=document.getElementById('cullaRange'),
      play=document.getElementById('cullaPlay'),
      icona=document.getElementById('cullaPlayIcona');
  if(!hero&&!cv)return;

  function prepara(v){
    if(!v)return;
    v.muted=true;v.defaultMuted=true;v.loop=true;
    v.setAttribute('muted','');v.setAttribute('playsinline','');
    v.setAttribute('webkit-playsinline','');
    if(riduci){v.removeAttribute('autoplay');v.pause();}
  }
  prepara(hero);prepara(cv);

  var heroRatio=0,cullaRatio=0,cullaPausaManuale=false,trascinando=false,scrubRange=false;
  /* Fallback animato hero: se iOS (risparmio energetico/batteria bassa) nega
     l'autoplay, un WebP animato mostra comunque il movimento. Safari iOS 14+
     supporta il WebP animato; il file si carica solo se serve. */
  var heroFallbackTimer=null;
  function mostraFallbackHero(){
    if(riduci||!hero||!heroArco||!heroFallback)return;
    if(!hero.paused&&hero.currentTime>0.05)return;
    if(heroRatio>0&&heroRatio<0.15)return; /* hero fuori vista: non serve */
    if(!heroFallback.getAttribute('src'))heroFallback.src='media/hero-anim.webp';
    heroArco.classList.add('fallback-attivo');
  }
  function programmaControlloHero(ms){
    if(riduci||!hero)return;
    clearTimeout(heroFallbackTimer);
    heroFallbackTimer=setTimeout(mostraFallbackHero,ms||1200);
  }
  if(hero){
    hero.addEventListener('playing',function(){
      clearTimeout(heroFallbackTimer);
      if(heroArco)heroArco.classList.remove('fallback-attivo');
    });
    programmaControlloHero(1400);
  }
  function tentaPlay(v,forza){
    if(!v||(riduci&&!forza)||document.hidden)return;
    prepara(v);
    if(!v.paused)return;
    try{
      var pr=v.play();
      if(pr&&pr.catch)pr.catch(function(){/* autoplay negato (batteria bassa/risparmio) */if(v===hero)programmaControlloHero(350);});
    }catch(e){/* mai errori in console per l'autoplay */}
  }
  function aggiornaRiproduzione(){
    if(riduci){
      if(hero)hero.pause();
      if(cv)cv.pause();
      return;
    }
    var heroVisibile=heroRatio>=0.15,cullaVisibile=cullaRatio>=0.3;
    if(cullaVisibile&&(!heroVisibile||cullaRatio>=heroRatio)){
      if(hero&&!hero.paused)hero.pause();
      if(!trascinando&&!scrubRange&&!cullaPausaManuale)tentaPlay(cv);
    }else if(heroVisibile){
      if(cv&&!cv.paused)cv.pause();
      tentaPlay(hero);
    }else{
      if(hero&&!hero.paused)hero.pause();
      if(cv&&!cv.paused)cv.pause();
    }
  }
  if('IntersectionObserver' in window){
    var ioVideo=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.target===hero)heroRatio=en.isIntersecting?en.intersectionRatio:0;
        if(en.target===stage){
          if(en.isIntersecting&&cv&&cv.readyState===0){try{cv.load();}catch(e){}}
          var eraVisibile=cullaRatio>=0.3;
          cullaRatio=en.isIntersecting?en.intersectionRatio:0;
          if(cullaRatio>=0.3&&!eraVisibile)cullaPausaManuale=false;
        }
      });
      aggiornaRiproduzione();
    },{threshold:[0,0.15,0.3,0.5,0.75,1]});
    if(hero)ioVideo.observe(hero);
    if(stage)ioVideo.observe(stage);
  }else{
    heroRatio=1;aggiornaRiproduzione();
  }
  /* tentativi multipli: alcuni iPhone sbloccano l'autoplay solo a canplay o al primo gesto */
  function riprova(){aggiornaRiproduzione();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',riprova);
  else riprova();
  [hero,cv].forEach(function(v){
    if(!v)return;
    v.addEventListener('loadedmetadata',riprova);
    v.addEventListener('canplay',riprova);
  });
  window.addEventListener('pageshow',riprova);
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){if(hero)hero.pause();if(cv)cv.pause();}
    else riprova();
  });
  ['pointerdown','touchstart','click','scroll'].forEach(function(ev){
    window.addEventListener(ev,riprova,{passive:true});
  });

  if(!stage||!cv)return;
  var durata=0,pronto=false,startX=0,startT=0;
  var ICONA_PLAY='M8 5.5v13l11-6.5z',ICONA_PAUSA='M7 5h3.6v14H7zM13.4 5H17v14h-3.6z';
  function aggiornaUI(){
    if(!durata)return;
    var f=Math.min(1,Math.max(0,cv.currentTime/durata));
    barra.style.width=(f*100)+'%';
    if(document.activeElement!==range)range.value=Math.round(f*1000);
  }
  function vaiA(t){
    if(!durata)return;
    cv.currentTime=Math.min(durata-0.05,Math.max(0,t));
    aggiornaUI();
  }
  ['canplay','seeked','playing'].forEach(function(ev){
    cv.addEventListener(ev,function(){if(cv.readyState>=2)stage.classList.add('pronto');});
  });
  cv.addEventListener('loadedmetadata',function(){
    durata=cv.duration||0;pronto=true;
    /* prima vista: la culla finita, poi parte/esplora */
    vaiA(durata*0.55);
    aggiornaRiproduzione();
  });
  cv.addEventListener('timeupdate',aggiornaUI);
  function impostaPlay(inPlay){
    icona.innerHTML='<path d="'+(inPlay?ICONA_PAUSA:ICONA_PLAY)+'"/>';
    play.setAttribute('aria-pressed',inPlay?'true':'false');
    play.setAttribute('aria-label',inPlay?'Metti in pausa il video della culla':'Guarda il video della culla');
  }
  play.addEventListener('click',function(){
    if(cv.readyState===0){try{cv.load();}catch(e){}}
    if(cv.paused){
      cullaPausaManuale=false;
      if(hero&&!hero.paused)hero.pause();
      tentaPlay(cv,true);stage.classList.add('esplorato');
    }else{
      cullaPausaManuale=true;
      cv.pause();
    }
  });
  cv.addEventListener('pause',function(){impostaPlay(false);});
  cv.addEventListener('play',function(){impostaPlay(true);});
  range.addEventListener('input',function(){
    if(!pronto)return;
    scrubRange=true;
    cv.pause();stage.classList.add('esplorato');
    vaiA(durata*(range.value/1000));
  });
  range.addEventListener('change',function(){
    scrubRange=false;
    if(cullaRatio>=0.3&&!cullaPausaManuale)aggiornaRiproduzione();
  });
  stage.addEventListener('pointerdown',function(e){
    if(cv.readyState===0){try{cv.load();}catch(err){}}
    if(!pronto)return;
    trascinando=true;startX=e.clientX;startT=cv.currentTime;
    cv.pause();
    try{stage.setPointerCapture(e.pointerId);}catch(err){}
    stage.classList.add('esplorato');
  });
  stage.addEventListener('pointermove',function(e){
    if(!trascinando)return;
    var larghezza=stage.getBoundingClientRect().width||1;
    vaiA(startT+((e.clientX-startX)/larghezza)*durata);
  });
  function fineTrascino(){
    if(!trascinando)return;
    trascinando=false;
    /* al rilascio riprende da sola se la sezione è in vista */
    if(cullaRatio>=0.3&&!cullaPausaManuale)aggiornaRiproduzione();
  }
  stage.addEventListener('pointerup',fineTrascino);
  stage.addEventListener('pointercancel',fineTrascino);
})();

document.getElementById('lbCta').addEventListener('click',function(e){
  var quantita=document.getElementById('richiestaQuantita');
  if(!quantita.checkValidity()){e.preventDefault();quantita.reportValidity();}
});
var modelloUrl=new URLSearchParams(window.location.search).get('modello');
if(modelloUrl){
  var trovato=lavori.find(function(l){return slugCUSY(l.titolo)===modelloUrl;});
  if(trovato)apriLb(trovato);
}
