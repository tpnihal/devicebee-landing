# DeviceBee home page redesign

A redesign of the DeviceBee (devicebee.com) home page, built with Vite and React (Preact compat). The HTML is pre-rendered for SEO.

## Develop

    npm install
    npm run dev

## Build

    npm run build

The static site goes to `dist/`. The `build` branch holds the latest built files, ready for a static deploy on Hostinger.

The demo sets `noindex` (index.html, public/.htaccess, public/robots.txt). Remove it before going live.
