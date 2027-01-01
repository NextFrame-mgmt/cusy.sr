const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const config = require('../site.config.json');

const categorie = [
  { slug:'nascita', nome:'Nascita', titolo:'Fiocchi e creazioni per la nascita', testo:'Fiocchi nascita e accessori tessili da personalizzare con nomi e colori.', include:l => l.cat === 'nascita' },
  { slug:'bambini', nome:'Bambini', titolo:'Creazioni artigianali per bambini', testo:'Peluche, decorazioni e accessori in stoffa realizzati su richiesta.', include:l => l.cat === 'bambini' },
  { slug:'bomboniere', nome:'Bomboniere', titolo:'Bomboniere artigianali personalizzate', testo:'Idee in tessuto per nascite, cerimonie e lauree. Quantità e dettagli si concordano nel preventivo.', include:l => l.cat === 'bomboniere' },
  { slug:'casa', nome:'Casa', titolo:'Complementi tessili per la casa', testo:'Decorazioni e accessori cuciti o intrecciati a mano per la casa.', include:l => l.cat === 'casa' },
  { slug:'creazioni-speciali', nome:'Creazioni speciali', titolo:'Creazioni speciali in fettuccia', testo:'Scopri la culla in fettuccia personalizzata e chiedi informazioni sulla destinazione d’uso.', include:l => l.titolo.startsWith('Culla in fettuccia') }
];
function slug(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}
function escape(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function catalogo() {
  const elements = new Map();
  const document = {
    documentElement:{classList:{add(){}}},
    getElementById(id) {
      if (!elements.has(id)) elements.set(id,{innerHTML:'',textContent:'',children:[],addEventListener(){}});
      return elements.get(id);
    },
    querySelectorAll(){return [];},
    addEventListener(){}
  };
  const sandbox = {document,window:{matchMedia:()=>({matches:false})},encodeURIComponent};
  const source = fs.readFileSync(path.join(root,'js/cusy.js'),'utf8');
  vm.runInNewContext(source.split('var daRivelare=')[0],sandbox);
  return sandbox.lavori;
}
function normalizeBase(value) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.search || url.hash) throw new Error('BASE URL HTTPS senza query o frammento richiesto');
  return url.href.replace(/\/?$/,'/');
}
function json(value) { return JSON.stringify(value).replace(/</g,'\\u003c'); }
function page({title,description,file,image,body,structured,base,noindex}) {
  const url=base+'catalogo/'+file;
  return '<!doctype html>\n<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'+
    '<title>'+escape(title)+' | CUSY</title><meta name="description" content="'+escape(description)+'">'+
    '<link rel="canonical" href="'+escape(url)+'"><meta property="og:type" content="website">'+
    '<meta property="og:title" content="'+escape(title)+' | CUSY"><meta property="og:description" content="'+escape(description)+'">'+
    '<meta property="og:url" content="'+escape(url)+'"><meta property="og:image" content="'+escape(base+image)+'">'+
    (noindex?'<meta name="robots" content="noindex,nofollow">':'')+
    '<link rel="icon" href="../media/favicon.png"><link rel="stylesheet" href="../css/cusy.css"><link rel="stylesheet" href="../css/relancio.css">'+
    '<script type="application/ld+json">'+json(structured)+'</script></head><body>'+
    '<header class="catalogo-header"><div class="wrap"><a class="logo" href="../index.html">CUSY<i>.</i></a><a href="../index.html#galleria">Torna alla galleria</a></div></header>'+
    '<main class="wrap catalogo-pagina">'+body+'</main>'+
    '<footer class="wrap"><a href="../index.html#contatti">Contatti CUSY · Rosolini</a> · <a href="../informazioni.html">Informazioni sugli ordini</a></footer></body></html>\n';
}
function generate(target, options={}) {
  const base=normalizeBase(options.base||config.baseUrl);
  const noindex=!!options.noindex;
  const lavori=catalogo();
  const slugs=lavori.map(l=>slug(l.titolo));
  if(new Set(slugs).size!==slugs.length) throw new Error('Titoli duplicati nel catalogo');
  const dir=path.join(target,'catalogo');
  fs.mkdirSync(dir,{recursive:true});
  const urls=[base];
  const write=(file,html)=>{fs.writeFileSync(path.join(dir,file),html);urls.push(base+'catalogo/'+file);};
  const categoryLinks=categorie.map(c=>'<a href="categoria-'+c.slug+'.html">'+escape(c.nome)+'</a>').join('');
  const card=l=>'<a class="catalogo-card" href="'+slug(l.titolo)+'.html"><img loading="lazy" decoding="async" src="../'+escape(l.img)+'" alt="'+escape(l.alt)+'"><span><b>'+escape(l.titolo)+'</b><small>'+escape(l.prezzo)+'</small></span></a>';
  for(const c of categorie) {
    const items=lavori.filter(c.include);
    const file='categoria-'+c.slug+'.html';
    const image=items[0].img;
    write(file,page({title:c.titolo,description:c.testo,file,image,base,noindex,
      structured:{'@context':'https://schema.org','@type':'CollectionPage',name:c.titolo,url:base+'catalogo/'+file},
      body:'<p class="occhiello">Catalogo CUSY</p><h1>'+escape(c.titolo)+'</h1><p>'+escape(c.testo)+'</p>'+
        '<nav class="categorie-link" aria-label="Categorie">'+categoryLinks+'</nav><div class="catalogo-griglia">'+items.map(card).join('')+'</div>'}));
  }
  for(const l of lavori) {
    const s=slug(l.titolo), file=s+'.html';
    const message='Ciao Concy! Vorrei un preventivo per '+l.titolo+'.';
    const wa='https://wa.me/'+config.telephone.replace(/\D/g,'')+'?text='+encodeURIComponent(message);
    write(file,page({title:l.titolo,description:l.desc+' · Creazione artigianale CUSY a Rosolini.',file,image:l.img,base,noindex,
      structured:{'@context':'https://schema.org','@type':'Product',name:l.titolo,description:l.desc,image:base+l.img,brand:{'@type':'Brand',name:config.name}},
      body:'<p class="occhiello">'+escape(l.catNome)+' · CUSY</p><h1>'+escape(l.titolo)+'</h1>'+
        '<div class="catalogo-dettaglio"><img src="../'+escape(l.img)+'" alt="'+escape(l.alt)+'"><div><p>'+escape(l.desc)+'.</p>'+
        '<p><b>'+escape(l.prezzo)+'</b> · su ordinazione</p><p>Materiali, misure, colori e tempi si concordano nel preventivo.</p>'+
        (l.titolo.startsWith('Culla in fettuccia')?'<p>Chiedi alla titolare informazioni sulla destinazione d’uso e sulla sicurezza prima dell’ordine.</p>':'')+
        '<a class="btn" href="../index.html?modello='+s+'#galleria">Personalizza la richiesta</a> '+
        '<a class="btn chiaro" target="_blank" rel="noopener" href="'+escape(wa)+'">Chiedi su WhatsApp</a></div></div>'+
        '<h2>Esplora il catalogo</h2><nav class="categorie-link" aria-label="Categorie">'+categoryLinks+'</nav>'}));
  }
  const home=path.join(target,'index.html');
  let html=fs.readFileSync(home,'utf8').replaceAll(config.baseUrl,base);
  html=html.replace(/<!-- cusy-seo -->[\s\S]*?<!-- \/cusy-seo -->\s*/g,'');
  const business={'@context':'https://schema.org','@type':'LocalBusiness',name:config.name,url:base,telephone:config.telephone,
    address:{'@type':'PostalAddress',addressLocality:config.locality,addressRegion:config.region,addressCountry:config.country}};
  const seo='<!-- cusy-seo --><script type="application/ld+json">'+json(business)+'</script>'+
    (noindex?'<meta name="robots" content="noindex,nofollow">':'')+'<!-- /cusy-seo -->\n';
  html=html.replace('</head>',seo+'</head>');
  fs.writeFileSync(home,html);
  const info=path.join(target,'informazioni.html');
  if(fs.existsSync(info)) {
    let text=fs.readFileSync(info,'utf8').replaceAll(config.baseUrl,base);
    if(noindex && !text.includes('name="robots"')) text=text.replace('</head>','<meta name="robots" content="noindex,nofollow"></head>');
    fs.writeFileSync(info,text);
    urls.push(base+'informazioni.html');
  }
  const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
    urls.map(u=>'  <url><loc>'+escape(u)+'</loc></url>').join('\n')+'\n</urlset>\n';
  fs.writeFileSync(path.join(target,'sitemap.xml'),sitemap);
  fs.writeFileSync(path.join(target,'robots.txt'),noindex?'User-agent: *\nDisallow: /\n':'User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n');
  return {pages:urls.length,base};
}
module.exports={generate,catalogo,slug,normalizeBase};
if(require.main===module) console.log(generate(root,{base:process.env.SITE_URL||config.baseUrl}));
