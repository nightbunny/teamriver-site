# TEAM RIVER website

Static one-page site for TEAM RIVER (VJ & lighting crew, Indonesia), hosted on GitHub Pages from the `main` branch root. No build step.

## Files
- `index.html` — layout, styles and rendering script. Change only for design or structure changes.
- `data.js` — ALL content: contact details, portfolio cards, live sets, release tours. Routine updates happen here.
- `media/` — compressed images and short clips. `media/sm/` holds 1080 px phone copies of every photo: run `python3 tools/make-small.py` after adding photos (the site falls back to the full photo if a copy is missing). Keep each file under ~20 MB; full-length show videos go on YouTube and are referenced by ID in `data.js`.
- Video galleries: a work card with `videos: [...]` opens full-length clips, whole LED frame, never cropped (see "Hakordia 2026"). Clips live in `media/<event>/` as muted H.264, 704 px high, with a `.jpg` poster and `-sm.jpg` thumbnail each.
- `favicon.svg`, `icon-512.png`, `apple-touch-icon.png`, `og-image.png` — black drop marker on white, used for the browser tab and link previews (the red triangle is only used inside the wordmark).

## Contact
- Bookings go through the form to WhatsApp. River's number must never appear on the page or in plain text in the repo (spam/gambling scrapers): it is stored encoded as `contact.whatsappEnc` in data.js and decoded only when the form is sent. No email shown.

## Brand rules
- Black background (#060606), Signal Red (#FF2A2A logo + UI, hover #FF5A5A) as the only accent, white text, smoke grey (#9A9A9A).
- Fonts: Unbounded 800 (display), Space Grotesk (body), JetBrains Mono (labels).
- Logo: "TEAM RI▼ER" — the V is a red (#FF2A2A) downward triangle (drop marker), only ever inside the wordmark; text is plain white (#F2F2F2) with a sharp horizontal cut through the middle, always left open so the background shows through (logo.svg). Tagline: "Indonesia-based specialized Visual Operators Team."
- Artist names are portfolio credits: factual wording ("Visuals for X"), never "partner" or "official".

## Updating
1. Edit `data.js` (or add files to `media/`, then run `python3 tools/make-small.py`). Then set today's date in `data.js?v=YYYYMMDD` at the bottom of `index.html`, so browsers don't keep the old copy.
2. Commit with a short message, e.g. "Add Bravy clip".
3. Push to `main`; GitHub Pages redeploys in about a minute.
