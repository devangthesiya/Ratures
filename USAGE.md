# Ratures usage guide

## Where to make changes

- Edit articles in `src/posts/` and their publication details in `src/data/posts.js`. The home page, archive, related articles, feed, and sitemap use this registry.
- Edit bookmark groups in `src/data/bookmarks.js`.
- Edit page content in `src/pages/`, navigation in `src/components/Header.jsx`, and footer links in `src/components/Footer.jsx`.
- Edit design tokens, breakpoints, and reduced-motion rules in `src/main.css`. The inline theme initializer in `index.html` applies the reader’s saved preference before paint.
- Add a static route in `src/App.jsx` and its title and description in `src/data/metadata.js`. The build enumerates the metadata registry for static routes and the post registry for article routes.
- Keep reusable assets in `public/assets/`. Vite copies these into the production build.

## Check a change

Use `npm run dev` for editing. For a production check, run `npm run build` followed by `npm run preview`. Open an article directly, inspect its page source for sharing metadata, and follow a related article link. The generated feed and sitemap are available at `/rss.xml` and `/sitemap.xml`. A missing URL should return HTTP 404 and show a link to the archive.

The site uses Google Analytics 4 and Vercel Analytics. Article events track visible reading time, scroll depth, and use of the share buttons. Theme preference is stored locally in the reader’s browser.
