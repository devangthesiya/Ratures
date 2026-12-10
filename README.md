# Ratures

A personal site for essays and short notes. React Router handles navigation, Vite builds the site, and each published page has its own HTML and sharing metadata.

## Local development

Use Node 22.12 or newer. Install dependencies with `npm ci`, then run `npm run dev` and open the URL printed by Vite.

## Publishing

Write the article in `src/posts/` as Markdown. Import it with `?raw` in `src/data/posts.js` and add an entry following the existing posts. Each entry needs a unique slug, title, UTC publication timestamp, description, tags, type, reading time in minutes, and the imported content.

Run `npm run build` and then `npm run preview` to check the production output. The build generates article pages, RSS, a sitemap, and a 404 page in `dist/`. Vercel deploys pushes to `main`.

See [the usage guide](USAGE.md) for project structure and route changes.
