# DeviceBee home page (Next.js)

The DeviceBee home page demo, built with Next.js (App Router) as a static export. Same design as the first React demo.

## Develop

    npm install
    npm run dev

## Build

    npm run build

The static site goes to `out/`. The `build` branch holds the latest built files; Hostinger deploys that branch as a static site.

- Page content lives in `components/data.js` (home) and `components/content.js` (services, projects; set a project `image` to swap the placeholder art).
- Pages: `/`, `/services/`, `/services/<slug>/` (one template, app/services/[slug]), `/projects/`. Each page sets its own title, description and canonical; `/sitemap.xml` is generated.
- `SITE_URL` in components/data.js is the final public address used for canonical URLs and schema.
- Inner pages (About, Portfolio, Services ...) are `#` links for now.
- The demo sets `noindex` (app/layout.jsx metadata, public/.htaccess, public/robots.txt). Remove it before going live.
