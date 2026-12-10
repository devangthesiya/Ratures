import { POSTS } from './posts';

export const SITE_URL = 'https://raturesdenuit.vercel.app';
export const pages = {
  '/': ['Ratures', 'A personal space for essays, short notes, and everything in between.'],
  '/posts': ['Posts', 'All posts — essays, short notes, and everything in between.'],
  '/about': ['About', 'About Devang Thesiya — who I am and why Ratures exists.'],
  '/contact': ['Contact', 'Get in touch — social links and email.'],
  '/bookmarks': ['Bookmarks', 'Curated links and resources worth sharing.'],
};

export function metadata(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const post = POSTS.find(p => path === '/posts/' + p.slug);
  const page = Object.hasOwn(pages, path) && pages[path];
  const [title, description] = post ? [post.title, post.description]
    : page || ['Page not found', 'Browse the Ratures archive to find a post.'];
  const url = SITE_URL + path;
  const image = SITE_URL + '/assets/ratures-social.png';
  const tags = [
    ['title', {}, path === '/' ? title : title + ' — Ratures'],
    ['meta', { name: 'description', content: description }],
    ...Object.entries({
      'og:title': title, 'og:description': description, 'og:type': post ? 'article' : 'website',
      'og:image': image, 'og:site_name': 'Ratures',
      ...(page || post ? { 'og:url': url } : {}),
    }).map(([property, content]) => ['meta', { property, content }]),
    ...Object.entries({
      'twitter:card': 'summary_large_image', 'twitter:title': title,
      'twitter:description': description, 'twitter:image': image, 'twitter:site': '@devangthesiya',
    }).map(([name, content]) => ['meta', { name, content }]),
  ];
  if (page || post) tags.push(['link', { rel: 'canonical', href: url }]);
  else tags.push(['meta', { name: 'robots', content: 'noindex' }]);
  if (post) {
    const author = { '@type': 'Person', name: 'Devang Thesiya', url: SITE_URL + '/about' };
    tags.push(['script', { type: 'application/ld+json' }, JSON.stringify({
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title,
      description, url, datePublished: post.publishedAt, author, publisher: author, image,
      mainEntityOfPage: url, timeRequired: 'PT' + post.readingTime + 'M', keywords: post.tags.join(', '),
    }).replace(/</g, '\\u003c')]);
  }
  return tags;
}
