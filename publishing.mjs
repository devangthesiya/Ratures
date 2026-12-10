export function escape(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function renderFeed(SITE_URL, POSTS) {
  const feed = POSTS.map(p => {
    const url = escape(SITE_URL + '/posts/' + p.slug);
    return '<item><title>' + escape(p.title) + '</title><link>' + url + '</link><guid>' + url +
      '</guid><pubDate>' + new Date(p.publishedAt).toUTCString() + '</pubDate><description>' +
      escape(p.description) + '</description></item>';
  });
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Ratures</title><link>' +
    SITE_URL + '</link><description>Essays, short notes, and everything in between.</description><language>en</language>' +
    '<atom:link href="' + SITE_URL + '/rss.xml" rel="self" type="application/rss+xml"/>\n' + feed.join('\n') + '\n</channel></rss>';
}

export function renderSitemap(SITE_URL, routes) {
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    routes.map(route => '<url><loc>' + escape(SITE_URL + route) + '</loc></url>').join('\n') + '\n</urlset>';
}
