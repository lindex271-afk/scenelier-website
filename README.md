# SCÉNELIER website

One-page scroll website in five acts: marquee opening, Act I film reel, Act II diner menu, Act III VHS shelf, Act IV team files, finale ticket.

## Editing content (no code)
1. Go to https://app.pagescms.org and sign in with GitHub.
2. Open this repository, then **Website content**.
3. Change text, upload images, add cases or team members, and save. The site updates on GitHub Pages in about a minute.

All text and images live in `content/site.json` and `images/`.

## Developers
- Source: `src/main.js` (Three.js scenes and rendering). Build: `npm install && npm run build` → `assets/js/main.js` (commit the built file).
- Fonts and Three.js are bundled locally; no Google Fonts or CDN, so the site does not depend on services blocked in mainland China.
