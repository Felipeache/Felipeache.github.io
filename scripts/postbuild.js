// Runs after `vite build`: writes the pre-rendered pages and copies the static files into dist/.
import { execFileSync } from 'node:child_process';
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { STATIC_FILES } from './site-files.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssr = join(root, 'node_modules/.ssr');

const { pages } = await import(pathToFileURL(join(ssr, 'entry-server.js')).href);
for (const [name, render] of Object.entries(pages)) {
  const page = join(dist, name);
  const html = readFileSync(page, 'utf8');
  if (!html.includes('<!--app-->')) throw new Error(`dist/${name} has no <!--app--> marker`);
  writeFileSync(page, html.replace('<!--app-->', () => render()));
}
rmSync(ssr, { recursive: true, force: true });

// Only files tracked by git, so nothing stray from this computer is ever published.
const tracked = execFileSync('git', ['ls-files', '-z', '--', ...STATIC_FILES], { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);
for (const file of tracked) cpSync(join(root, file), join(dist, file), { recursive: true });
console.log(`pre-rendered ${Object.keys(pages).length} pages, copied ${tracked.length} static files`);
