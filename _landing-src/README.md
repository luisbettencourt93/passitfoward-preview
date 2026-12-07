# PIF landing page for staging

The landing page runs at `/passitfoward-preview/landing/`. Member Login opens `../#login` in the same tab. Request access opens `./apply/`, which uses the staging app’s public project configuration and submits to its existing applications table. The older `../#lp-apply` bookmark also opens the new form.

## Build

Use the Node version and lockfile supported by the supplied Vite project (Node 20.19+, 22.12+, or a compatible later LTS). From this directory run `npm ci` and `npm run build`. The site files are in `dist/`. Publish only their contents under the landing subdirectory. Keep the staging member app at its existing root.

## Data and media

The landing page runs without environment variables or database credentials. Network totals and member locations are unavailable in this version because the handoff supplies no staging endpoint that returns only public aggregates. Browsing the landing page makes no Supabase requests. Submitting the separate staging application form sends the three fields to staging and then requests a founder notification after the save succeeds. An approved aggregate response is needed before enabling real network statistics. Ask PIF uses local answers from the page. The original founder video points to production, so its place is marked until a staging video is available. The globe and manifest use packaged images. The page retains its external Google Fonts and founder X links.
