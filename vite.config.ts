import react from '@vitejs/plugin-react';
import { createReadStream, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
// @ts-expect-error plain JavaScript list shared with the build script
import { isLegacy } from './scripts/legacy-files.js';

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg',
  '.png': 'image/png', '.pdf': 'application/pdf', '.txt': 'text/plain', '.xml': 'application/xml',
};

/** In development, serve the not-yet-migrated files straight from the repository root. */
const legacyFiles = (): Plugin => ({
  name: 'legacy-files',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const path = normalize(decodeURIComponent((req.url ?? '').split('?')[0])).replace(/^\/+/, '');
      const file = join(server.config.root, '..', path);
      if (!isLegacy(path) || !statSync(file, { throwIfNoEntry: false })?.isFile()) return next();
      res.setHeader('content-type', TYPES[extname(file)] ?? 'application/octet-stream');
      createReadStream(file).pipe(res);
    });
  },
});

export default defineConfig({
  root: 'web',
  appType: 'mpa',
  plugins: [react(), legacyFiles()],
  // "assets/" belongs to the site's own files, so the bundle goes elsewhere.
  build: { outDir: '../dist', emptyOutDir: true, assetsDir: '_app' },
});
