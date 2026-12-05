# DeviceBee home page (Next.js)

The DeviceBee home page demo, built with Next.js (App Router) as a static export. Same design as the first React demo.

## Develop

    npm install
    npm run dev

## Build

    npm run build

The static site goes to `out/`. The `build` branch holds the latest built files; Hostinger deploys that branch as a static site.

- Page content (services, work, stats, FAQ, footer links) lives in `components/data.js`.
- Inner pages (About, Portfolio, Services ...) are `#` links for now.
- The demo sets `noindex` (app/layout.jsx metadata, public/.htaccess, public/robots.txt). Remove it before going live.
