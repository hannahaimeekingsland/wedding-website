# How to update the wedding website yourselves

You only ever need to touch **two things**:

| What | Where |
|---|---|
| **Words, dates, links, which photo goes where** | `content.js`, open it in any text editor (TextEdit, VS Code…) |
| **Photos** | the `images/` folder |

Everything else (`index.html`, `assets/`) builds the page from those two. You can ignore it
unless you want to change the design (see the end of this guide).

---

## 1. Seeing your changes

1. Save `content.js`.
2. Double-click `index.html` (or, if it's already open in the browser, press **Cmd + R** to reload).
3. Check both languages with the **EN / ES** switch at the top right.

If the page comes up **blank**, there's a typo in `content.js` (see section 7, "If something breaks").

---

## 2. The one rule for text: English and Spanish pairs

Almost every piece of text in `content.js` looks like this:

```js
title: { en: "Welcome dinner", es: "Cena de bienvenida" },
```

- Change the words **inside the quotes**, and update both `en` and `es`.
- If you leave the Spanish empty (`es: ""`), the English shows in both languages.
- Text that's the same in both languages (names, addresses) is just one string:
  `place: "Barcelona",`

Things to be careful with:

| Do | Don't |
|---|---|
| Keep the `"` quotes at both ends | Delete a quote or the `,` at the end of a line |
| Apostrophes are fine: `"we'd love"` | Use a straight double quote inside the text. Write `\"` or use ' instead |
| Use words: "25 degrees", "50 euros" | Use symbols like `°` `€` `→` (the handwritten font doesn't have them) |
| Links: `<a href="https://…">text</a>` | Paste a bare URL and expect it to be clickable |
| Line break inside a text: `<br>` | Press Enter in the middle of a quoted text |

Accents, ñ, ç, ¿ and ¡ all work.

---

## 3. Photos

### Where to put them

| Photo | Put the file in | Shape on the page | Best size |
|---|---|---|---|
| **About us**: one photo per chapter ("How we met", "The proposal", "Where we are now") | `images/story/` | Tall arch (portrait, 4:5) | Portrait, about 1200 × 1500 px |
| **About us**: the strip of round photos at the bottom (scrolls slowly left, in a loop) | `images/gallery/` | Circle | Square, about 800 × 800 px |

Tips:
- **File names:** lowercase, no spaces, no accents: `how-we-met.jpg`, not `How We Met (1).JPG`.
- **File size:** under ~500 KB each so the page loads quickly on phones. On a Mac: open in Preview,
  then **Tools → Adjust Size** (longest side 1600 px) and **File → Export** as JPEG at medium quality.
- Photos are cropped to fill the shape from the **centre**, so keep faces near the middle.

### Then tell the page about them (in `content.js`)

**About us chapters.** Find the `about:` section and fill in `image` (and an optional `caption`):

```js
{ title: { en: "How we met", es: "Cómo nos conocimos" },
  text:  { en: "We met in …", es: "Nos conocimos en …" },
  image: "images/story/how-we-met.jpg",
  caption: { en: "Barcelona, 2019", es: "Barcelona, 2019" } },
```

Leave `image: ""` to keep the dashed "Photo" placeholder.

**Gallery (the scrolling strip of round photos).** List the files, as many as you like. The strip
drifts slowly to the left and loops forever, pauses while someone hovers over it, and has a
"Pause photos" / "Pausar fotos" button underneath:

```js
gallery: [
  "images/gallery/01.jpg",
  "images/gallery/02.jpg",
  "images/gallery/03.jpg",
  // …add as many lines as you like
],
gallerySpeed: 30,   // pixels per second: 20 = slower, 50 = faster
```

- Photos appear in the order listed, then the list repeats.
- `gallery: []` hides the strip completely.
- Visitors whose phone or computer is set to "reduce motion" see a still row they can swipe through instead.
- Photo size on the page: change `--g-size` near the `Photo strip` comment in `assets/css/styles.css`.

**Adding a fourth chapter.** Copy one whole `{ title: … caption: … },` block, paste it after the last one and edit it.
Chapters alternate photo-left / photo-right automatically.

---

## 4. "I want to change…": where to find it in `content.js`

The sections in `content.js` are in the same order as the tabs, and each starts with a line like
`// ------ The weekend`. Use **Cmd + F** to jump to the words below.

| On the website | Search `content.js` for | What to edit |
|---|---|---|
| Names in the green oval | `couple:` | `partner1`, `partner2` |
| Date under the names, and in the footer | `dateLabel:` | both languages |
| The "… days to go" countdown | `date: "2027-` | Wedding start time, format `2027-10-01T15:00:00+02:00` (keep `+02:00`, Spanish summer time) |
| Contact email (footer, FAQ, RSVP) | `contactEmail:` | the address. It's also typed into the last FAQ answer |
| Welcome paragraph on Home | `welcome:` | text |
| English roses in the green oval | `roses:` | `"colour"` (pink, green leaves), `"outline"` (line drawing) or `""` (no roses) |
| **About us** intro, chapters, photos | `about:` | see section 3 |
| **The weekend**: each day | `id: "wed"`, `id: "thu"`, `id: "fri"` | `title`, `time`, `venue`, `text`, `dress`, `mapUrl` |
| **Getting there**: intro and each block | `gettingThere:` | `title` and `body` of each section |
| The green "Wedding buses" box | `Wedding buses on Friday` | `body`; `highlight: true` is what makes it green |
| Hotel suggestions | `hotels: [` | see example below |
| **Barcelona** tips | `barcelona:` | `groups` → `items` (`name`, `text`), and `tips` |
| **FAQ** questions | `faq: [` | `q` (question) and `a` (answer) |
| RSVP deadline | `deadline:` | e.g. `{ en: "1 June 2027", es: "1 de junio de 2027" }` |
| Connect RSVP to Google Sheets | `endpoint:` | paste the URL; full steps in `docs/RSVP_SETUP.md` |
| Which days guests can tick on the RSVP | `events: ["wed", "thu", "fri"]` | remove an id to hide that day |
| Hide the bus question on the RSVP | `askBus:` | `false` |

### Copy-paste examples

**A day's details** (in `events`):
```js
time:  { en: "From 8:30 pm", es: "A partir de las 20:30" },
venue: { en: "Tantarantana, Carrer d'en Tantarantana 24, El Born",
         es: "Tantarantana, Carrer d'en Tantarantana 24, El Born" },
dress: { en: "Smart casual", es: "Arreglado pero informal" },
mapUrl: "https://maps.app.goo.gl/…",   // any Google Maps share link
```
Delete the `mapUrl` line to show the venue without a link. Set `dress: ""` to hide the dress line.

**A hotel** (inside `hotels: [ … ]`, under Getting there):
```js
hotels: [
  { name: "Hotel Example Sitges", url: "https://www.example.com",
    note: { en: "5 minutes from the bus pickup", es: "A 5 minutos de la recogida del autobús" } },
],
```

**A FAQ** (inside `faq: [ … ]`):
```js
{ q: { en: "Is there parking?", es: "¿Hay aparcamiento?" },
  a: { en: "Yes, but we recommend the bus.", es: "Sí, pero os recomendamos el autobús." } },
```

**A Barcelona recommendation** (inside one group's `items: [ … ]`):
```js
{ name: "Bar Cañete", text: { en: "Our favourite tapas.", es: "Nuestras tapas favoritas." } },
```

---

## 5. Drawings

The line drawings live in `assets/img/illustrations/`. Which drawing shows where is set in `content.js`:

| Where it appears | Setting |
|---|---|
| Top of each tab | `tabIllustrations:` e.g. `faq: "montserrat"`; use `""` for none |
| Each day (Home and The weekend) | `illustration:` inside each event |
| Barcelona groups | `illustration:` inside a group |

Names you can use: `masPalou`, `montserrat`, `sagradaFamilia`, `placaEspanya`, `sitges`.
To add a new drawing, put the `.svg` file in that folder and add a line to `illustrations:` with a new name.

---

## 6. Things that live outside `content.js`

| To change | File | Where |
|---|---|---|
| Tab names, form labels, button text, error messages (both languages) | `assets/js/i18n.js` | the `en:` and `es:` blocks |
| Colours | `assets/css/styles.css` | the `--paper`, `--sage`, `--rose`… lines at the top |
| Text size | `assets/css/styles.css` | `html { font-size: 125%` (bigger number = bigger text everywhere) |
| Browser tab title / description for link previews | `index.html` | `<title>` and `<meta name="description">` |

---

## 7. If something breaks

**Blank page or nothing changes:** almost always a missing quote or comma in `content.js`.
- Undo your last edit (Cmd + Z) and save, then redo it carefully. Or:
- In Chrome, press **Cmd + Option + J**. The red error names the line number in `content.js`.

**A photo shows a broken-image icon:** the path in `content.js` doesn't match the file name exactly.
Capitals, spaces and `.jpg` vs `.jpeg` all matter.

**An odd box or a different-looking letter in the text:** a symbol the handwritten font doesn't have
(`°`, `€`, `→`, or fancy quotes and dashes pasted from Word). Retype it as a word or a plain character.

**Not sure?** Keep a copy of the folder before big edits (right-click → Duplicate), or just ask Claude.

---

## 8. Sharing links

- English (default): `https://your-site/`
- Spanish: `https://your-site/?lang=es`
- Straight to a tab: add `#rsvp`, `#weekend`, `#getting-there`, `#about`, `#barcelona` or `#faq`,
  e.g. `https://your-site/?lang=es#rsvp`
