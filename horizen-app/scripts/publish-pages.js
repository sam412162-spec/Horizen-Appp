// Publishes the web test version to GitHub Pages (no Expo account or token):
//   https://sam412162-spec.github.io/Horizen-Appp/
// Run with: npm run send-test-pages   (works on Windows, macOS and Linux)
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const run = (cmd, env = {}) =>
  execSync(cmd, { stdio: 'inherit', env: { ...process.env, ...env } });

const dist = path.join(__dirname, '..', 'dist');
fs.rmSync(dist, { recursive: true, force: true });
run('npx expo export --platform web', { WEB_BASE_URL: '/Horizen-Appp' });
// Deep links (e.g. /Horizen-Appp/classes) fall back to the app.
fs.copyFileSync(path.join(dist, 'index.html'), path.join(dist, '404.html'));
// --nojekyll so GitHub serves the _expo folder; --dotfiles keeps .nojekyll.
run('npx --yes gh-pages@6 -d dist -b gh-pages --nojekyll --dotfiles -m "Publish Horizen web test version"');
console.log('\nPublished. Testers link: https://sam412162-spec.github.io/Horizen-Appp/');
