# How to update the wedding website yourselves

> **This copy describes Hannah's design** (git branch `hannah-design`): sage green, burgundy and ivory,
> with calligraphy-script titles, the friend's portrait drawing as the emblem, and the engagement photos. The other branches have their own copy of this guide, which matches their design.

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
| `°` and `€` are fine in this design | Use arrows (`→`) or emoji: the fonts don't have them |
| Links: `<a href="https://…">text</a>` | Paste a bare URL and expect it to be clickable |
| Line break inside a text: `<br>` | Press Enter in the middle of a quoted text |

Accents, ñ, ç, ¿ and ¡ all work.

---

## 3. Photos

### Where to put them

| Photo | Put the file in | Shape on the page | Best size |
|---|---|---|---|
| **Wide photo across the page** (one per tab: under the welcome text on Home, at the end of the other tabs) | `images/photos/` | Full width, a letterbox strip on computers (roughly 2.4 : 1), taller on phones | Landscape, about 2000 px wide |
| **About us**: the small photos under each city in "Our story" (Edinburgh, London / Copenhagen, Singapore), up to 3 per city | `images/places/` | Small polaroid: square photo in a white frame | Square or landscape, about 800 px wide |
| **About us**: one photo per chapter ("Our story", "The proposal"), plus the sign-off photo at the end | `images/story/` | Oval frame (portrait, 4:5) | Portrait, about 1200 × 1500 px |
| **About us**: the strip of photos at the bottom (scrolls slowly left, in a loop) | `images/gallery/` | Polaroid: square photo in a white frame, slightly tilted, on a sage band | Square, about 800 × 800 px |

Tips:
- **File names:** lowercase, no spaces, no accents: `how-we-met.jpg`, not `How We Met (1).JPG`.
- **File size:** under ~500 KB each so the page loads quickly on phones. On a Mac: open in Preview,
  then **Tools → Adjust Size** (longest side 1600 px) and **File → Export** as JPEG at medium quality.
- Photos are cropped to fill their shape from the **centre**. If that cuts off faces, add a `focus`
  (see below) to say which part of the photo to keep.
- The engagement photos already on the site are named after the photographer's numbers (`mg-4446.jpg` is `_MG_4446…`).
- **Never use** these engagement shots (you asked to keep them off the site): 4215, 4223, 4247, 4254, 4300, 4320, 4338, 4609.

**Focus: choosing which part of a photo survives the crop.** Write two percentages, across then down:

| `focus:` | Keeps |
|---|---|
| `"50% 50%"` | the centre (the default) |
| `"50% 20%"` | the top (e.g. faces in a tall photo) |
| `"50% 80%"` | the bottom (e.g. people standing low in the frame) |
| `"30% 50%"` / `"70% 50%"` | the left / the right |

### Then tell the page about them (in `content.js`)

**Wide photos.** Search for `tabPhotos:`. One line per tab; `""` means no photo on that tab:

```js
tabPhotos: {
  home:    { src: "images/photos/mg-4678.jpg", focus: "47% 55%" },
  weekend: { src: "images/photos/mg-4417.jpg", focus: "50% 60%" },
  barcelona: "",
  …
},
```

**About us chapters.** Find the `about:` section and fill in `image` (and an optional `caption`):

```js
{ title: { en: "How we met", es: "Cómo nos conocimos" },
  text:  { en: "We met in …", es: "Nos conocimos en …" },
  image: "images/story/how-we-met.jpg", focus: "50% 30%",
  caption: { en: "Barcelona, 2019", es: "Barcelona, 2019" } },
```

Leave `image: ""` to keep the "Photo" placeholder.

**Gallery (the scrolling strip of polaroids).** List the files, as many as you like. The strip
drifts slowly to the left and loops forever, pauses while someone hovers over it, and has a
"Pause photos" / "Pausar fotos" button underneath:

```js
gallery: [
  "images/gallery/mg-4207.jpg",                          // just the file: cropped from the centre
  { src: "images/gallery/mg-4621.jpg", focus: "50% 80%" }, // or with a focus
  // …add as many lines as you like
],
gallerySpeed: 30,   // pixels per second: 20 = slower, 50 = faster
```

- Photos appear in the order listed, then the list repeats.
- `gallery: []` hides the strip completely.
- Visitors whose phone or computer is set to "reduce motion" see a still row they can swipe through instead.
- Polaroid size on the page: change `--g-size` near the `Photo strip` comment in `assets/css/styles.css`.

**The cities in "Our story".** Inside the first chapter there is a `places:` list, one block per city.
They appear in the order listed, joined by a dashed line. Fill in the years, a few lines and up to three photos:

```js
{ name:  { en: "Edinburgh", es: "Edimburgo" },
  years: { en: "2016 – 2019", es: "2016 – 2019" },
  text:  { en: "Where it all started…", es: "Donde empezó todo…" },
  photos: [
    "images/places/edinburgh-1.jpg",
    { src: "images/places/edinburgh-2.jpg", focus: "50% 30%" },
    "images/places/edinburgh-3.jpg",
  ] },
```

- `years: { en: "", es: "" }` hides the years line.
- Fewer photos: delete lines from `photos` (`photos: []` shows none). `""` shows a "Photo" placeholder.
- Another city: copy one whole `{ name: … photos: [ … ] },` block and paste it where it should go in the order.
- Any chapter can have its own `places:` list in the same way.

**Sign-off.** After the chapters there's a photo in an oval, a short line and your names in script.
Search `content.js` for `signoff:` to change the photo (`image`, `focus`) or the line (`text`); `signoff: ""` removes it.

**Adding another chapter.** Copy one whole `{ title: … caption: … },` block, paste it after the last one and edit it.
Chapters alternate photo-left / photo-right automatically.

---

## 4. "I want to change…": where to find it in `content.js`

The sections in `content.js` are in the same order as the tabs, and each starts with a line like
`// ------ The weekend`. Use **Cmd + F** to jump to the words below.

| On the website | Search `content.js` for | What to edit |
|---|---|---|
| Names on the Home banner and footer | `couple:` | `partner1`, `partner2` |
| Date under the names, and in the footer | `dateLabel:` | both languages |
| The "… days to go" countdown | `date: "2027-` | Wedding start time, format `2027-10-01T15:00:00+02:00` (keep `+02:00`, Spanish summer time) |
| Contact email (footer, FAQ, RSVP) | `contactEmail:` | the address. It's also typed into the last FAQ answer |
| Welcome paragraph on Home | `welcome:` | text |
| The portrait drawing (the emblem: big on Home, small and round on the Home RSVP card, as the seal on the RSVP envelope, and in the footer) | `emblem:` | `"portrait"`, or `"seal"` to go back to the wax seal with the initials. The drawing file is set in `portrait:` |
| Footer credit "Photos by Maria Photography" | `photoCredit:` | `name` and `url`; `photoCredit: ""` removes the line |
| Wide photo on each tab | `tabPhotos:` | see section 3 |
| English roses on the banner at the top of Home (currently off) | `roses:` | `""` (no roses, current), `"burgundy"`, `"colour"` (pink), `"outline"` (line drawing). The rose drawings are kept in `assets/img/decor/` |
| **About us** intro, chapters, photos | `about:` | see section 3 |
| **About us**: the cities in "Our story" | `places:` | see section 3 |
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

**Two colours of each drawing.** On ivory sections the drawings are burgundy lines; on the burgundy and green
sections the site automatically uses a cream copy from `assets/img/illustrations/cream/` (same file name).
When you add a drawing, add both: the burgundy one uses `stroke="#5C1323"`, the cream copy `stroke="#FBF5EE"`.
In Terminal, from the website folder, this makes the cream copy for you:

```bash
sed 's/#5C1323/#FBF5EE/g' assets/img/illustrations/NEW.svg > assets/img/illustrations/cream/NEW.svg
```

---

## 6. Things that live outside `content.js`

| To change | File | Where |
|---|---|---|
| Tab names, form labels, button text, error messages (both languages) | `assets/js/i18n.js` | the `en:` and `es:` blocks |
| Colours | `assets/css/styles.css` | the lines at the top: `--ivory` (background), `--burgundy`, `--sage`, `--blush`, `--forest`… Change one value and it updates everywhere |
| Fonts | `assets/css/fonts.css` (the font files, embedded) and `--script` / `--serif` in `styles.css` | Titles and names use **Pinyon Script**; all other text uses **Cormorant Garamond** |
| Text size | `assets/css/styles.css` | `html { font-size: 112.5%` (bigger number = bigger text everywhere) |
| The portrait drawing | `assets/img/portrait/portrait.png` | The friend's drawing with the paper removed (transparent background), so it sits on any colour. To use a new drawing, ask Claude to cut it out the same way, or replace the file with any transparent PNG of the same name |
| The paper colour behind the drawing (Home banner and the round frames) | `assets/css/styles.css` | `--kraft: #F1EADE` at the top |
| The wax seal (only if `emblem: "seal"`) | `assets/img/decor/seal-burgundy.svg` | Made by `tools/draw-seal.py`; there is also a sage version, `seal-sage.svg`. Swap it in the `.seal` rule in `styles.css` |
| The small ornament under each page title | `assets/img/decor/flourish.svg` | |
| The envelope at the top of the RSVP page | `assets/js/main.js` (function `envelope`) and the `Envelope` styles in `assets/css/styles.css` | The card's words come from `rsvpCard` (title) and `rsvpIntro` / `rsvpBy` (the line under it) in `assets/js/i18n.js`; setting a `deadline:` in `content.js` shows "Please reply by …" instead. The flap is lined with the Mas Palou drawing. The card slides up out of the envelope when the page opens (not for visitors who have "reduce motion" switched on) |
| Browser tab title / description for link previews | `index.html` | `<title>` and `<meta name="description">` |

---

## 7. If something breaks

**Blank page or nothing changes:** almost always a missing quote or comma in `content.js`.
- Undo your last edit (Cmd + Z) and save, then redo it carefully. Or:
- In Chrome, press **Cmd + Option + J**. The red error names the line number in `content.js`.

**A photo shows a broken-image icon:** the path in `content.js` doesn't match the file name exactly.
Capitals, spaces and `.jpg` vs `.jpeg` all matter.

**An odd box or a different-looking letter in the text:** a symbol the fonts don't have
(arrows like `→`, emoji, or unusual characters pasted from Word). Retype it as a word or a plain character.

**Not sure?** Keep a copy of the folder before big edits (right-click → Duplicate), or just ask Claude.

---

## 8. Sharing links

- English (default): `https://your-site/`
- Spanish: `https://your-site/?lang=es`
- Straight to a tab: add `#rsvp`, `#weekend`, `#getting-there`, `#about`, `#barcelona` or `#faq`,
  e.g. `https://your-site/?lang=es#rsvp`
