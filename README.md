# Your site

A Next.js site whose content lives in `content/`: one folder per collection, one Markdown file per item (its fields in
the front matter, its text below). Your team edits it in [Calque](https://getcalque.com)'s CMS; your AI agent changes
the design and the pages with Calque.

- `content/<collection>/<item>.md`: the content.
- `public/`: pictures and files.
- `site.config.json`: the site's name, description and address.
- `app/`: the pages. The home page lists the collections, `/<collection>` lists its items, `/<collection>/<slug>` shows one.

Run it: `npm install`, then `npm run dev`.
