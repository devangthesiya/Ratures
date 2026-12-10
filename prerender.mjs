import fs from 'node:fs';
import path from 'node:path';
import { build } from 'vite';
import { pathToFileURL } from 'node:url';
import { renderFeed, renderSitemap, escape } from './publishing.mjs';

const dist = path.resolve('dist');
const server = fs.mkdtempSync(path.resolve('node_modules/.ratures-ssr-'));

function renderHead(tags) {
  return tags.map(([tag, attributes, text]) => {
    const attrs = Object.entries(attributes).map(([k, v]) => ' ' + k + '="' + escape(v) + '"').join('');
    const start = '<' + tag + ' data-page-meta' + attrs + '>';
    if (tag === 'script') return start + text + '</script>';
    if (tag === 'title') return start + escape(text) + '</title>';
    return start;
  }).join('\n  ');
}

try {
  fs.writeFileSync(path.join(server, 'package.json'), '{"type":"module"}');
  await build({ publicDir: false, build: { ssr: 'src/entry-server.jsx', outDir: server, emptyOutDir: false } });
  const { render, getRoutes, metadata, SITE_URL, POSTS } = await import(pathToFileURL(path.join(server, 'entry-server.js')));
  const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const routes = getRoutes();
  for (const route of [...routes, '/404']) {
    const html = template.replace('<!--page-head-->', () => renderHead(metadata(route)))
      .replace('<div id="root"></div>', () => (route === '/404' ? '<div id="root" data-not-found>' : '<div id="root">') + render(route) + '</div>');
    const file = path.join(dist, route === '/' ? 'index.html' : route.slice(1) + '.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
  }
  fs.writeFileSync(path.join(dist, 'rss.xml'), renderFeed(SITE_URL, POSTS));
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), renderSitemap(SITE_URL, routes));
  console.log('Generated', routes.length, 'pages, 404.html, RSS, and sitemap.');
} finally {
  fs.rmSync(server, { recursive: true, force: true });
}
