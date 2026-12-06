# Big O Cleaning Co. — Figma Make handoff

Baseline: published V4.1, commit a85bfa18359c5cbbf22b9f053147efaa98d809ea. Work only in figma-redesign or a branch based on it. Main remains the public presentation prototype.

## Run / build
- Node.js 18 or newer; no third-party dependencies.
- `npm install` (no external packages required).
- `npm run dev -- --host 0.0.0.0 --port 5173` (or `npm start`). Entry: `/` / `index.html`.
- `npm run build` writes a deployable static site to `dist/`.
- `npm run preview` serves the built site.

## Design guardrails
Five HTML pages, shared premium.css and presentation.css, brand-mark.svg, and separate photographic assets. Preserve the navy/yellow direction, slogan, service-specific card imagery, responsive navigation, semantic structure, and demo-only quote form with service preselection and reset. Keep all existing relative links and URL fragments. Images are illustrative; do not add unverified credentials, reviews, staff identities or claims. No live data collection, payment, or domain changes. Do not publish or merge into main without review.

## Suggested first Make prompt
Open and inspect the existing five-page static website using its current source and assets. Do not recreate the site or replace its framework. Preserve visual identity, text, images, navigation and quote-demo behavior. Identify only the highest-value mobile, typography, spacing and conversion refinements; present a concise plan before modifying code. Use the existing CSS and HTML, keep changes focused, and retain a working build. Do not merge or deploy.
