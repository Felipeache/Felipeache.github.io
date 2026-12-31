/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react';
import { createReadStream, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
// @ts-expect-error plain JavaScript list shared with the build script
import { isLegacy, LOCAL_ONLY, PAGES } from './scripts/legacy-files.js';

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg',
  '.png': 'image/png', '.pdf': 'application/pdf', '.txt': 'text/plain', '.xml': 'application/xml',
};

/** In development, serve the files that are not part of the React app straight from the repository root. */
const legacyFiles = (): Plugin => ({
  name: 'legacy-files',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const path = normalize(decodeURIComponent((req.url ?? '').split('?')[0])).replace(/^\/+/, '');
      const file = join(server.config.root, '..', path);
      // LOCAL_ONLY holds my recovery data: served on this computer, never built into the site.
      if (!(isLegacy(path) || LOCAL_ONLY.includes(path)) || !statSync(file, { throwIfNoEntry: false })?.isFile()) return next();
      res.setHeader('content-type', TYPES[extname(file)] ?? 'application/octet-stream');
      createReadStream(file).pipe(res);
    });
  },
});

export default defineConfig(({ isSsrBuild }) => ({
  root: 'web',
  appType: 'mpa',
  plugins: [react(), legacyFiles()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    // "assets/" belongs to the site's own files, so the bundle goes elsewhere.
    assetsDir: '_app',
    rollupOptions: isSsrBuild ? {} : { input: (PAGES as string[]).map(page => resolve(import.meta.dirname, 'web', page)) },
  },
  test: {
    root: '.',
    environment: 'jsdom',
    include: ['web/src/**/*.test.tsx'],
    setupFiles: ['web/src/test/setup.ts'],
  },
}));
