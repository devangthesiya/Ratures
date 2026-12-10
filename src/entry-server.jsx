import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { POSTS } from './data/posts';
import { pages, metadata, SITE_URL } from './data/metadata';
export { POSTS, metadata, SITE_URL };

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}

export function getRoutes() {
  const staticRoutes = Object.keys(pages);
  const postRoutes = POSTS.map(p => '/posts/' + p.slug);
  return [...staticRoutes, ...postRoutes];
}
