# Base44 Dev Environment

## What this is
PawBox — a pure static frontend (HTML/CSS/JS, no backend, no database). The app is a single-page pet food subscription store served from `index.html` + `app.js` + `styles.css`.

## Running it
- `docker compose -f docker-compose.base44.yml up -d`
- Served by Vite (dev server with live reload) on host port 3000.
- Vite is installed locally into `node_modules/` (gitignored) at container startup; config is `vite.config.mjs` with `allowedHosts: true` so the preview's external hostname is accepted.

## Secrets
None required to run. `.env.example` references `BASE44_API_KEY`, but that is only for the `base44 site deploy` CLI, not for running the app locally.

## Verification
- `curl -s -H "Host: external-preview.example.com" http://localhost:3000/` returns the PawBox HTML.
- Live edits to `index.html`, `app.js`, `styles.css` hot-reload in the preview.
