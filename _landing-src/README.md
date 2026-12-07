# PIF landing page for staging

This copy is built from the 6 December landing-page handoff. The staging page belongs at `/passitfoward-preview/landing/`. The member app remains at the parent URL. All login links open the staging member app. Request access opens its existing `#lp-apply` section.

## Build

Use the Node version and lockfile supported by the supplied Vite project (Node 20.19+, 22.12+, or a compatible later LTS). From this directory run `npm ci` and `npm run build`. The site files are in `dist/`. Publish only their contents under the landing subdirectory. Keep the staging member app at its existing root.

## Data and media

The landing page runs without environment variables or database credentials. Network totals and member locations are unavailable in this version because the handoff supplies no staging endpoint that returns only public aggregates. The page makes no Supabase requests. An approved aggregate response is needed before enabling real network statistics. Ask PIF uses local answers from the page. The original founder video points to production, so its place is marked until a staging video is available. The globe and manifest use packaged images. The page retains its external Google Fonts and founder X links.
