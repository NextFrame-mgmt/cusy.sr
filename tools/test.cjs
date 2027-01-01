const fs=require('node:fs');
const path=require('node:path');
const cp=require('node:child_process');
const root=path.resolve(__dirname,'..');
cp.execFileSync(process.execPath,[path.join(__dirname,'build.cjs')],{cwd:root,stdio:'inherit'});
const dist=path.join(root,'dist');
function walk(dir) {
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{
    const p=path.join(dir,e.name);
    return e.isDirectory()?walk(p):[p];
  });
}
const pages=walk(dist).filter(f=>f.endsWith('.html'));
const errors=[];
const ids=new Map(pages.map(f=>[f,new Set([...fs.readFileSync(f,'utf8').matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]))]));
for(const file of pages) {
  const html=fs.readFileSync(file,'utf8');
  for(const [,raw] of html.matchAll(/\b(?:href|src|poster)="([^"]+)"/g)) {
    const ref=raw.replace(/&amp;/g,'&');
    if(/^(?:https?:|mailto:|tel:|data:|\/\/)/i.test(ref))continue;
    const [beforeHash,fragment]=ref.split('#');
    const pathname=beforeHash.split('?')[0];
    const target=pathname?path.resolve(path.dirname(file),decodeURIComponent(pathname)):file;
    if(!target.startsWith(dist+path.sep) || !fs.existsSync(target)) {
      errors.push(path.relative(dist,file)+' → '+ref);
    } else if(fragment && ids.has(target) && !ids.get(target).has(fragment)) {
      errors.push(path.relative(dist,file)+' → #'+fragment);
    }
  }
  for(const [,json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch { errors.push('JSON-LD non valido: '+file); }
  }
  if(!html.includes('rel="canonical"'))errors.push('Canonical mancante: '+file);
}
if(pages.length<30)errors.push('Numero di pagine inatteso: '+pages.length);
if(errors.length) {console.error(errors.join('\n'));process.exit(1);}
console.log('Verificate',pages.length,'pagine, collegamenti locali e dati strutturati.');
