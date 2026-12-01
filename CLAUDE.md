# TEAM RIVER website

Static one-page site for TEAM RIVER (VJ & lighting crew, Indonesia), hosted on GitHub Pages from the `main` branch root. No build step.

## Files
- `index.html` — layout, styles and rendering script. Change only for design or structure changes.
- `data.js` — ALL content: contact details, artist list, portfolio cards, release tours, packages. Routine updates happen here.
- `media/` — compressed images and short clips. Keep each file under ~20 MB; full-length show videos go on YouTube and are referenced by ID in `data.js`.
- `favicon.svg` — the red drop marker.

## Brand rules
- Black background (#060606), Signal Red (#FF2A2A) as the only accent, chrome/white text (#EDEDED), smoke grey (#9A9A9A).
- Fonts: Unbounded 800 (display), Space Grotesk (body), JetBrains Mono (labels).
- Logo: "TEAM RI▼ER" — the V is a red downward triangle (drop marker). Tagline: "The crew behind the drop."
- Artist names are portfolio credits: factual wording ("Visuals for X"), never "partner" or "official".

## Updating
1. Edit `data.js` (or add files to `media/`).
2. Commit with a short message, e.g. "Add Bravy clip".
3. Push to `main`; GitHub Pages redeploys in about a minute.
