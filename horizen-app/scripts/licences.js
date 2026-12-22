// Writes src/data/licences.json: the app's open-source packages and their licences,
// shown in Settings → Open Source Licences. Run `npm run licences` after adding packages.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const deps = Object.keys(require(path.join(root, 'package.json')).dependencies).filter((d) => !d.startsWith('eslint'));
const list = deps.map((name) => {
  const p = require(path.join(root, 'node_modules', name, 'package.json'));
  return { name, version: p.version, license: p.license || 'See package' };
});
list.push({ name: 'Manrope typeface', version: '', license: 'SIL Open Font License 1.1' });
// Exercise steps and muscles in src/data/exercises (see NOTICE.md there).
list.push({
  name: 'Exercises Dataset by Hasan Emir Yıldırım (exercise steps and muscles)',
  version: '',
  license: 'MIT',
});
fs.writeFileSync(path.join(root, 'src/data/licences.json'), JSON.stringify(list, null, 2) + '\n');
console.log(`Wrote ${list.length} licences.`);
