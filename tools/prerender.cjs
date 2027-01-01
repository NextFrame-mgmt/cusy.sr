// Generate the HTML fallback from the catalog and text in js/cusy.js.
// Run with Node.js after editing the catalog, services, steps or FAQ.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'js/cusy.js'), 'utf8');
const elements = new Map();
const document = {
  documentElement: { classList: { add() {} } },
  getElementById(id) {
    if (!elements.has(id)) elements.set(id, { innerHTML: '', textContent: '', children: [], addEventListener() {} });
    return elements.get(id);
  },
  querySelectorAll() { return []; },
  addEventListener() {}
};
const sandbox = { document, window: { matchMedia: () => ({ matches: false }) }, encodeURIComponent };
vm.runInNewContext(source.split('var daRivelare=')[0], sandbox);
const target = path.join(root, 'index.html');
let html = fs.readFileSync(target, 'utf8');
for (const id of ['serviziGrid', 'galleriaGrid', 'passi', 'faqBox']) {
  const start = '<!-- prerender:' + id + ' -->';
  const end = '<!-- /prerender:' + id + ' -->';
  const content = start + '\n' + elements.get(id).innerHTML + '\n' + end;
  if (html.includes(start)) {
    const from = html.indexOf(start);
    const to = html.indexOf(end, from);
    if (to < 0) throw new Error('Missing end marker for ' + id);
    html = html.slice(0, from) + content + html.slice(to + end.length);
  } else {
    const empty = 'id="' + id + '"></div>';
    if (!html.includes(empty)) throw new Error('Missing container ' + id);
    html = html.replace(empty, 'id="' + id + '">' + content + '</div>');
  }
}
fs.writeFileSync(target, html);
