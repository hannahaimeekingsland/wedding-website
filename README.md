# Hannah & Enrique: wedding website

**To change text or add photos, see [EDITING_GUIDE.md](EDITING_GUIDE.md).**

> Branch `hannah-design`: sage green, burgundy and ivory design with calligraphy-script titles
> (Pinyon Script + Cormorant Garamond). Content is shared with the other branches.

Static site (plain HTML/CSS/JS, no build step). Double-click `index.html` to preview.
To publish, upload the whole folder to any static host.

## Where things live
| Path | What it is |
|---|---|
| `content.js` | **All the text and settings**: names, date, the three days, travel, Barcelona tips, FAQ, RSVP options. Every text is an `{ en: "…", es: "…" }` pair. Anything marked TBC / Por confirmar is a placeholder. |
| `assets/js/i18n.js` | Interface wording in both languages (tab names, form labels, messages) and the language logic |
| `assets/css/styles.css` | The look. Colours and sizes are the tokens at the top. |
| `assets/css/fonts.css` | The handwritten font, embedded so it also works when you open the file from disk |
| `assets/img/illustrations/` | Line drawings: Mas Palou, Montserrat, Sagrada Família, Plaça d'Espanya, Sitges |
| `assets/js/main.js` | Builds the tabs from `content.js` and handles switching between them |
| `assets/js/rsvp.js` | The RSVP form |
| `backend/rsvp-apps-script.gs` | Google Apps Script that saves RSVPs to a Google Sheet |
| `docs/RSVP_SETUP.md` | How to connect the form to your sheet (about 10 minutes) |
| `images/` | Photos (`story/` for About us chapters, `gallery/` for the round photos) |
| `tools/add-accents-to-font.py` | How the accented letters were added to the font (only needed if the font is rebuilt) |
| `reference/` | Design references. Not part of the site. |

## Tabs
Home, About us, The weekend, Getting there, Barcelona, FAQ, RSVP. Each tab has its own
link (e.g. `…/#rsvp`), so you can send guests straight to the RSVP.

## Languages
- English is the default. The EN / ES switch at the top right swaps the whole site, including the RSVP form,
  and the visitor's choice is remembered on their device.
- To send someone the Spanish version directly, add `?lang=es` to the address,
  e.g. `https://your-site/?lang=es` or `https://your-site/?lang=es#rsvp`.
- When editing `content.js`, change both halves of each `{ en, es }` pair. If a Spanish text is left empty,
  the English one is shown instead.
- RSVP replies always use English column names in the sheet, with a `Language` column (en/es),
  so replies in both languages line up in the same columns.

## Design notes (enrique-design; this branch is described in CLAUDE.md under "hannah-design")
- **Font:** Gamja Flower, the closest free match to the reference template's handwriting
  (same looped "g"). It has no accented letters, so à è é í ï ò ó ú ü ç ñ ¿ ¡ were added
  by composing its own letters and accent strokes, and it is renamed "Gamja Flower Wedding"
  as the font licence (SIL OFL) asks for modified versions. It has no degree sign or other
  symbols beyond basic punctuation, so avoid °, € and similar in text.
- **Palette** (soft autumn, to match the flowers and tableware): cream `#F8F3E6`, sage `#8F9A78`,
  forest `#4F5F45`, soft pink `#D8A7A1`, burnt orange `#B8794F`, gold `#B79A5B` hairlines, silver `#B4B5AE`.
  Each day has its own colour: Barcelona pink, Sitges burnt orange, Mas Palou sage.
- **Drawings** are original line art in the style of the template's village sketch. To swap one,
  replace the SVG file or change the mapping in `content.js` (`illustrations`, `tabIllustrations`).
- **Photos** on About us use arched frames like a masia doorway. Leave `image` empty to show a placeholder.

## Never put on the site
Passport numbers, addresses, bank details and supplier prices from the planners' Drive.

## Publishing (later)
GitHub Pages, Netlify or Cloudflare Pages (all free) plus an optional custom domain.
The page has `noindex` set, so search engines won't list it.
