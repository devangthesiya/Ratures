import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { renderFeed, renderSitemap } from './publishing.mjs';

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [react(), {
    name: 'ratures-publication',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url.split('?')[0];
        if (path !== '/rss.xml' && path !== '/sitemap.xml') return next();
        try {
          const { SITE_URL, POSTS, getRoutes } = await server.ssrLoadModule('/src/entry-server.jsx');
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.end(path === '/rss.xml' ? renderFeed(SITE_URL, POSTS) : renderSitemap(SITE_URL, getRoutes()));
        } catch (error) { next(error); }
      });
    },
    configurePreviewServer(server) {
      const dist = resolve(server.config.root, server.config.build.outDir);
      const files = new Set(readdirSync(dist, { recursive: true })
        .filter(name => name.endsWith('.html')).map(name => '/' + name));
      return () => server.middlewares.use((req, res, next) => {
        // Vite rewrites known clean URLs to their generated HTML before this hook.
        if (req.url.endsWith('.html') && files.has(req.url)) return next();
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(readFileSync(resolve(dist, '404.html')));
      });
    },
  }],
}));
