# Wedding website: notes for Claude

Hannah Kingsland & Enrique's wedding website. **Wedding: Friday 1 October 2027, Mas Palou
(Can Cerdà de Palou, 08733 El Pla del Penedès), with events Wed 29 Sep – Fri 1 Oct.**
Read this before changing anything. Last updated 2 December 2026.

## Where things are
- **Site folder:** `~/Desktop/wedding_website` on Enrique's Mac. Ignore the older `~/wedding website` folder.
  In a new chat, ask for access to `~/Desktop` (one approval) via the folder-access tool.
- **Planners' Google Drive:** folder "HANNAH I ENRIQUE 1.10.2027" (owned by the planners, MO·ETTE studio).
  Reached through the Google Drive connector, signed in with the couple's wedding Google account.
  Treat it as **read-only**: never create, edit, share or trash anything there.
- **Plain static site**, no build step: open `index.html` to preview. Not deployed yet.

| File | Holds |
|---|---|
| `content.js` | All text and settings; text is `{ en, es }` pairs |
| `assets/js/i18n.js` | Interface wording (tabs, form labels, messages) in EN/ES + language logic |
| `assets/js/main.js` | Builds the tabs, language switch, scrolling photo strip, countdown |
| `assets/js/rsvp.js` | RSVP form (one row per guest; English column names + `Language` column) |
| `backend/rsvp-apps-script.gs`, `docs/RSVP_SETUP.md` | Google Sheet backend for RSVPs and setup steps |
| `assets/css/styles.css` | Design tokens at the top, then all styles |
| `assets/css/fonts.css` | Embedded font (base64) so it works from `file://` |
| `assets/img/illustrations/` | Line drawings: mas-palou, montserrat, sagrada-familia, placa-espanya, sitges |
| `assets/img/decor/` | English roses for the Home oval: `-colour` (live) and `-outline` (kept as an alternative) |
| `tools/` | `add-accents-to-font.py` (font glyphs), `draw-roses.py` (regenerates the roses) |
| `README.md` | Overview; `EDITING_GUIDE.md` is the couple's how-to |

## Ground rules (from Enrique)
1. **Every new feature → update `EDITING_GUIDE.md`** so the couple can maintain it themselves
   (where to put files, what to edit, examples). A subagent is fine for this if it's more efficient.
2. **When asked to "run it by me", build in a separate copy and show screenshots; only merge after approval.**
   Keep rejected alternatives in the folder if asked (as with the roses).
3. **Bilingual always:** every new text needs both `en` and `es` (Spain Spanish, guests addressed as "vosotros";
   the RSVP form uses "tú"). English is the default language.
4. **Never put private data on the site:** passport/ID numbers, home addresses, bank details, supplier prices or
   contracts from the Drive. Contact email on the site: enrique.hannah.wedding@gmail.com.
5. Verify current facts (transport, opening rules, venues) by searching rather than from memory; flag uncertainty.
   Avoid prices/timetables that will go stale.
6. Drawings must be **original** (no copying photos or existing artwork), in the template's monoline style
   (viewBox 600×400, stroke 2, round caps, no fills; ink `#3B3A30`).

## Design decisions (approved)
- Modelled on the benandshanna.com template (offline): handwritten font, sage oval title "blobs", cream background,
  line-drawing landmarks.
- **Font:** Gamja Flower (closest match to the template). It lacks accents, so `tools/add-accents-to-font.py` builds
  à è é í ï ò ó ú ü ç ñ ¿ ¡ (and capitals) and renames it "Gamja Flower Wedding". **No ° € → or similar symbols**;
  check new text against the font's character map before shipping.
- **Palette (soft autumn, no bright reds/yellows):** cream `#F8F3E6`, sage `#8F9A78`, forest `#4F5F45`,
  soft pink `#D8A7A1`, burnt orange `#B8794F`, gold `#B79A5B`, silver `#B4B5AE`.
  Day colours: Barcelona = pink, Sitges = burnt orange, Mas Palou = sage.
- **Tabs:** Home · About us · The weekend · Getting there · Barcelona · FAQ · RSVP, plus an EN/ES switch at the top right
  (`?lang=es` links work; the choice is remembered on the device).
- Home oval has English roses (Hannah's favourite flower), option B "colour" (`content.js → home.roses`).
- About us: arched photo frames per chapter + a slow left-scrolling looping photo strip
  (pause button, still for reduced-motion users; speed `about.gallerySpeed`).

## Status
**Done:** all tabs and content above; bilingual; RSVP form in preview mode; Wed dinner provisionally at
Tantarantana (Carrer d'en Tantarantana 24, El Born); AVE-from-Madrid section; editing guide.

**Open / to confirm with the couple:**
- **Friday timing conflict:** the couple said ~2pm–2am, but the Mas Palou rental contract allows at most 11 hours,
  ending by 2am, so guests can't arrive before 3pm. The site currently says "Afternoon until 2:00 am".
- Bus pickup point and times in Sitges; Thursday chiringuito; Wednesday time; dress codes.
- RSVP: connect the Google Sheet (`docs/RSVP_SETUP.md`), set the deadline.
- FAQ answers for plus-ones/children, gifts, RSVP date; hotel suggestions.
- About us text and photos; the Mas Palou drawing is based on written descriptions. Redraw from a photo if provided.
- Deployment (GitHub Pages / Netlify / Cloudflare Pages) and an optional custom domain.
  **When deploying, publish only the site files** (`index.html`, `content.js`, `assets/`, `images/`).
  Leave out `CLAUDE.md`, `EDITING_GUIDE.md`, `README.md`, `docs/`, `tools/`, `backend/` and `reference/`,
  because static hosts serve every file in the folder publicly.

## Venue rules worth reflecting on the site (from the rental contract)
Event max 11 hours, music and party end 2:00 am, last buses leave at 2:00 am; parking is an unpaved, unattended field
and the venue recommends buses; no confetti, glitter or fireworks (fresh petals only); smoking only in designated
outdoor areas; no pets without written permission.

## How to work on the files (cloud session + Mac bridge)
- Edit copies in the cloud workspace, test with Playwright + Chrome (`/usr/bin/google-chrome`, `--no-sandbox`) in
  **both languages and at phone width (390px)**, then copy to the Mac.
- Before overwriting a file on the Mac: stage it, diff against your version (so the couple's own edits aren't lost),
  then commit with `expectedMtimeMs`.
- Deleting files on the Mac needs separate permission; avoid it or ask.
