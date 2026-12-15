// Run with Node.js. No packages or network required.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const html = read('index.html');
const files = [...html.matchAll(/<script (?:defer )?src="([^"]+)"><\/script>/g)].map(m => m[1]);
const source = files.map(read).join('\n');
new vm.Script(source);
const context = vm.createContext({});
for (const file of ['native.js','symbols.js','layouts.js','analysis.js']) {
  vm.runInContext(read(file), context, {filename:file});
}
const {layouts, labels, nativeIcons, strokes, decisions, grouped, route, draft} =
  vm.runInContext('({layouts, labels, nativeIcons, strokes, decisions, grouped, route, draft})',context);
const tasks = ['bold','bullet','table','note','comment','stats','columns','find'];
assert.equal(new Set(layouts.map(l => l.kind)).size, layouts.length, 'Duplicate layout ID');
assert.equal(new Set(layouts.map(l => l.name)).size, layouts.length, 'Duplicate layout name');
assert(layouts.some(l => l.kind === 'base'), 'Missing WordCraft reference');
for (const l of layouts) {
  assert.match(l.kind, /^[a-z][a-z0-9-]*$/);
  assert(l.tabs[l.start] && l.start !== 'File', l.name+' needs a starting tab');
  for (const key of ['why','reason','tryIt','reuse','change','test','scope']) {
    assert(decisions[l.kind]?.[key]?.trim(), l.name+' needs '+key);
  }
  for (const [tab, groups] of Object.entries(l.tabs)) {
    assert(groups.length, tab+' needs a group');
    for (const g of grouped(groups)) {
      assert(g.name && g.tools.length, tab+' needs named groups with commands');
      for (const k of g.tools) {
        assert(labels[k], 'Unknown command '+k);
        assert(strokes[k] || nativeIcons[k] || ['font','size','style','normal','sub'].includes(k), 'Missing icon '+k);
      }
    }
  }
  for (const key of tasks) assert(route(l,key).length, l.name+' cannot reach '+key);
  console.log(l.name, tasks.map(key => route(l,key).length).join(' '));
}
if (process.argv[2] === '--export') {
  assert(process.argv[3], 'Specify an output directory');
  const output = path.resolve(process.argv[3]);
  assert.notEqual(output, __dirname);
  fs.mkdirSync(output,{recursive:true});
  const coast = 'data:image/svg+xml;base64,'+Buffer.from(read('coast.svg')).toString('base64');
  const page = html
    .replace('<link rel="stylesheet" href="library.css">',()=>'<style>'+read('library.css')+'</style>')
    .replace('<script src="appearance.js"></script>',()=>'<script>'+read('appearance.js')+'</script>')
    .replace(/<script defer src="[^"]+"><\/script>/g,'')
    .replace('</body>',()=>'<script>\n'+files.filter(f=>f!=='appearance.js').map(read).join('\n')+'\n</script></body>')
    .replaceAll('coast.svg',coast);
  assert(!/<script [^>]*src=|<link rel="stylesheet"|coast\.svg/.test(page));
  fs.writeFileSync(path.join(output,'Ribbon-Library-Proposal.html'), page);
  fs.writeFileSync(path.join(output,'layout-outlines.json'), JSON.stringify(layouts.map(draft),null,2));
}
