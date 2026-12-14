// Regenerates svg/, icons.json and llms.txt from craft.js (the single source of truth).
// Usage: node build.js [public base URL, e.g. https://you.github.io/craft-icons]
const fs = require('fs'), path = require('path'), crypto = require('crypto');
global.window = {}; global.document = { addEventListener() {}, querySelectorAll() { return []; } };
require('./craft.js');
const C = window.Craft, base = (process.argv[2] || '').replace(/\/$/, '');
const inks = { ink: '#1f1b16', knock: '#ffffff', duo: '#e0572b' }; // fixed colors so files import cleanly into Figma
const version = crypto.createHash('sha1').update(fs.readFileSync(path.join(__dirname, 'craft.js'))).digest('hex').slice(0, 8);
const setOf = {}; for (const s in C.sets) C.sets[s].forEach(n => { setOf[n] = s; });

const icons = C.icons.map(name => {
  const files = {};
  for (const style of C.styles) {
    const rel = `svg/${style}/${name}.svg`;
    fs.mkdirSync(path.join(__dirname, 'svg', style), { recursive: true });
    fs.writeFileSync(path.join(__dirname, rel), C.svg(name, style, inks) + '\n');
    files[style] = (base ? base + '/' : '') + rel;
  }
  const m = C.meta(name);
  return { name, set: setOf[name] || null, motion: m && m.motion, sound: m && m.sound, svg: files };
});
// Paths an older build wrote but this one did not (a renamed or removed icon) go away.
for (const style of C.styles) for (const f of fs.readdirSync(path.join(__dirname, 'svg', style)))
  if (!C.icons.includes(f.replace(/\.svg$/, ''))) fs.unlinkSync(path.join(__dirname, 'svg', style, f));

const u = p => (base ? base + '/' : '') + p;
fs.writeFileSync(path.join(__dirname, 'icons.json'), JSON.stringify({
  name: 'Craft icons', version, updated: new Date().toISOString().slice(0, 10),
  styles: C.styles, sets: C.sets, count: icons.length,
  usage: { script: u('craft.js'), css: u('craft.css'), svgPattern: u('svg/{style}/{name}.svg') },
  icons,
}, null, 1) + '\n');

fs.writeFileSync(path.join(__dirname, 'llms.txt'), `# Craft icons

> ${icons.length} UI icons in ${C.styles.length} styles (${C.styles.join(', ')}), 24x24 viewBox, round caps. Each icon also plays its own sound and motion when used through craft.js. Version ${version}.

Always fetch ${u('icons.json')} first: it is the current list (names, sets, file URLs) and its "version" changes on every update.

- Single SVG: ${u('svg/{style}/{name}.svg')} (style defaults to outline)
- Live icons with sound: load ${u('craft.css')} and ${u('craft.js')}, then \`<button data-craft-icon="NAME" data-craft-style="STYLE" aria-label="..."></button>\` and call \`Craft.mount()\`.
- Colors in the SVG files are fixed (ink #1f1b16, accent #e0572b). craft.js icons follow currentColor, --craft-duo and --craft-knock instead.

## Icons
${Object.entries(C.sets).map(([s, list]) => `- ${s}: ${list.join(', ')}`).join('\n')}
`);
console.log(`built ${icons.length} icons x ${C.styles.length} styles, version ${version}${base ? ' for ' + base : ' (relative URLs)'}`);
