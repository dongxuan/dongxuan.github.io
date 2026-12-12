// Copy only the generated site to the GitHub Pages checkout. Never delete unrelated files.
import { cpSync, existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = dirname(fileURLToPath(import.meta.url));
const site = resolve(source, '..');
const build = join(source, 'public');
const paths = readdirSync(build, { recursive: true }).filter(name => statSync(join(build, name)).isFile());
const manifest = join(source, 'published.json');
const prior = existsSync(manifest) ? JSON.parse(readFileSync(manifest, 'utf8')) : [];

for (const required of ['index.html', 'archives/index.html', 'atom.xml', 'sitemap.xml', 'css/style.css']) {
  if (!paths.includes(required)) throw new Error('Missing generated file: ' + required);
}
for (const path of paths) {
  if (path.startsWith('.') || path.startsWith('_')) throw new Error('Unexpected output: ' + path);
  if (!path.endsWith('.html')) continue;
  const html = readFileSync(join(build, path), 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (!url.startsWith('/')) continue;
    const local = decodeURIComponent(url.split(/[?#]/)[0]).slice(1);
    if (local.startsWith('/') || !paths.includes(local.endsWith('/') || !local ? local + 'index.html' : local)) {
      throw new Error(path + ' contains a broken link: ' + url);
    }
  }
}
for (const path of paths) {
  const output = join(build, path);
  if (/\.(html|xml)$/.test(path)) {
    const text = readFileSync(output, 'utf8').replace(/[ \t]+$/gm, '').trimEnd();
    writeFileSync(output, text + '\n');
  }
  cpSync(output, join(site, path));
}
const stale = prior.filter(path => !paths.includes(path));
if (stale.length) console.warn('These pages are no longer generated. Review before removing:', stale);
writeFileSync(manifest, JSON.stringify(paths.sort(), null, 2) + '\n');
console.log('Synced ' + paths.length + ' files locally. No push or deployment.');
