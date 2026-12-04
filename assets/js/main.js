// Builds every tab from window.SITE (content.js) in the current language,
// handles tab switching and the language switcher.
// Content strings are trusted (written by the couple) and may contain simple HTML.
(function () {
  "use strict";
  const S = window.SITE;
  const I = window.I18N;
  const t = v => I.t(v);
  const main = document.getElementById("main");
  window.__eventsById = Object.fromEntries(S.events.map(e => [e.id, e])); // shared with rsvp.js

  const TABS = ["home", "about", "weekend", "getting-there", "barcelona", "faq", "rsvp"];
  let current = "home";

  // A line drawing by key (see content.js → illustrations). Decorative unless `labelled`.
  // tone "cream" uses the light-line version for dark (burgundy / green) backgrounds.
  function illo(key, cls, labelled, tone) {
    const D = key && S.illustrations[key];
    if (!D) return "";
    const src = tone === "cream" ? D.src.replace("illustrations/", "illustrations/cream/") : D.src;
    return `<img class="illo ${cls || ""}" src="${src}" alt="${labelled ? t(D.alt) : ""}" loading="lazy">`;
  }

  // Wax seal with the couple's initials.
  const seal = (cls) => `<div class="seal ${cls || ""}" aria-hidden="true"><span>${S.couple.partner1[0]}</span><span class="amp">&amp;</span><span>${S.couple.partner2[0]}</span></div>`;

  // The portrait drawing (or the wax seal if content.js says emblem: "seal").
  // No class: the big one on the Home banner. "emblem-sm": small, in a round paper frame.
  function emblem(cls) {
    if (S.emblem === "seal") return seal(cls ? cls.replace("emblem-sm", "seal-sm") : "");
    const P = S.portrait;
    return `<div class="emblem ${cls || ""}"${cls ? ' aria-hidden="true"' : ""}><img src="${P.src}" alt="${cls ? "" : t(P.alt)}"></div>`;
  }

  // Photo, or a placeholder frame if no file has been set yet.
  // `focus` (e.g. "50% 30%") picks which part of the photo stays in view when it is cropped.
  function photo(src, caption, cls, eager, focus, decorative) {
    caption = t(caption);
    const alt = decorative ? "" : (caption || I.ui.photoAlt);
    const pos = focus ? ` style="object-position:${focus}"` : "";
    const inner = src
      ? `<img src="${src}" alt="${alt}" loading="${eager ? "eager" : "lazy"}"${pos}>`
      : `<div class="photo-ph"><span>${I.ui.photo}</span></div>`;
    return `<figure class="photo ${cls || ""}">${inner}${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
  }

  // Wide photo across the page (content.js → tabPhotos).
  function photoBand(id) {
    const p = S.tabPhotos && S.tabPhotos[id];
    if (!p || !p.src) return "";
    return `<figure class="photo-band"><img src="${p.src}" alt="" loading="lazy" style="object-position:${p.focus || "50% 50%"}"></figure>`;
  }

  const head = (id, intro) => `
    <header class="panel-head">
      <h2 class="script-title">${I.ui.titles[id]}</h2>
      <span class="flourish" aria-hidden="true"></span>
      ${illo(S.tabIllustrations[id], "illo-head", true)}
      ${intro ? `<p class="lede">${intro}</p>` : ""}
    </header>`;

  // ------------------------------------------------------------ Home
  function home() {
    const u = I.ui;
    const stops = S.events.map(e => `
      <li class="c-${e.color}">
        <a href="#weekend" data-event="${e.id}">
          <span class="oval">${illo(e.illustration, "illo-stop", false, "cream")}</span>
          <span class="stop-place">${t(e.place).split(",")[0]}</span>
          <span class="stop-when">${t(e.day)} ${t(e.date)}</span>
          <span class="stop-what">${t(e.title)}</span>
        </a>
      </li>`).join("");
    return `
      <section class="hero band band-kraft${S.home.roses ? " has-roses" : ""}">
        ${S.home.roses ? `
        <img class="hero-rose hero-rose-l" src="assets/img/decor/roses-left-${S.home.roses}.svg" alt="">
        <img class="hero-rose hero-rose-r" src="assets/img/decor/roses-right-${S.home.roses}.svg" alt="">` : ""}
        ${emblem()}
        <h1 class="names">${S.couple.partner1} <span class="amp">&amp;</span> ${S.couple.partner2}</h1>
        <p class="hero-date">${t(S.dateLabel)}</p>
        <p class="countdown" id="countdown"></p>
      </section>
      <section class="intro">
        <p class="hero-welcome">${t(S.home.welcome)}</p>
        ${illo(S.tabIllustrations.home, "illo-hero", true)}
      </section>
      ${photoBand("home")}
      <section class="band band-burgundy route-band">
        <h2 class="script-title">${u.tabs.weekend}</h2>
        <ol class="route">${stops}</ol>
      </section>
      <section class="band band-sage rsvp-cta">
        <div class="card">
          ${emblem("emblem-sm")}
          <p class="script-title">${u.rsvpCard}</p>
          <p>${t(S.rsvp.deadline) ? u.rsvpBy(t(S.rsvp.deadline)) : u.rsvpIntro}</p>
          <a class="btn" href="#rsvp">${u.rsvpButton}</a>
        </div>
      </section>`;
  }

  // -------------------------------------------------------- About us
  // Cities under a chapter (content.js → about.story[…].places), joined by a line in order.
  function places(list) {
    if (!list || !list.length) return "";
    return `<ol class="places">${list.map(p => {
      const photos = (p.photos || []).filter(x => x !== undefined).slice(0, 3)
        .map(x => (typeof x === "string" ? { src: x } : x))
        .map(x => photo(x.src, "", "photo-sq", false, x.focus)).join("");
      return `
      <li class="place">
        <div class="place-text">
          <h4 class="place-name">${t(p.name)}</h4>
          ${t(p.years) ? `<p class="place-years">${t(p.years)}</p>` : ""}
          <p>${t(p.text)}</p>
        </div>
        ${photos ? `<div class="place-photos">${photos}</div>` : ""}
      </li>`;
    }).join("")}</ol>`;
  }

  function about() {
    const A = S.about;
    const chapters = A.story.map((c, i) => `
      <article class="chapter ${i % 2 ? "flip" : ""}">
        ${photo(c.image, c.caption, "", false, c.focus)}
        <div class="chapter-text">
          <h3>${t(c.title)}</h3>
          <p>${t(c.text)}</p>
        </div>
      </article>${places(c.places)}`).join("");
    // The strip's photos are filled in by setupGallery() below.
    const gallery = A.gallery.length ? `
      <div class="gallery-wrap">
        <div class="gallery"><div class="gallery-track"></div></div>
        <button type="button" class="btn-quiet gallery-toggle" aria-pressed="false"></button>
      </div>` : "";
    const so = A.signoff;
    const signoff = so && so.image ? `
      <div class="signoff">
        ${photo(so.image, "", "", false, so.focus)}
        ${t(so.text) ? `<p class="signoff-text">${t(so.text)}</p>` : ""}
        <p class="signoff-names">${S.couple.partner1} <span class="amp">&amp;</span> ${S.couple.partner2}</p>
      </div>` : "";
    return head("about", t(A.intro)) + `<div class="story">${chapters}</div>${signoff}${gallery}`;
  }

  // ----------------------------------------------------- The weekend
  function weekend() {
    const u = I.ui;
    const rows = S.events.map(e => `
      <article class="event c-${e.color}" id="event-${e.id}">
        <div class="event-when">
          <span class="day">${t(e.day)}</span>
          <span class="date">${t(e.date)}</span>
          ${illo(e.illustration, "illo-event", true, "cream")}
        </div>
        <div class="event-body">
          <p class="event-place">${t(e.place)}</p>
          <h3>${t(e.title)}</h3>
          <p>${t(e.text)}</p>
          <dl class="facts">
            <dt>${u.when}</dt><dd>${t(e.time)}</dd>
            <dt>${u.where}</dt><dd>${e.mapUrl ? `<a href="${e.mapUrl}" target="_blank" rel="noopener">${t(e.venue)}</a>` : t(e.venue)}</dd>
            ${t(e.dress) ? `<dt>${u.dress}</dt><dd>${t(e.dress)}</dd>` : ""}
          </dl>
        </div>
      </article>`).join("");
    return head("weekend", u.weekendIntro) + `<div class="band band-burgundy"><div class="events timeline">${rows}</div></div>`;
  }

  // --------------------------------------------------- Getting there
  function gettingThere() {
    const G = S.gettingThere;
    const hotelList = G.hotels.length ? `<ul class="hotels">${G.hotels.map(h =>
      `<li><a href="${h.url}" target="_blank" rel="noopener">${t(h.name)}</a>${h.note ? ` <span class="hint">${t(h.note)}</span>` : ""}</li>`).join("")}</ul>` : "";
    const secs = G.sections.map(s => `
      <section class="${s.highlight ? "highlight" : ""}">
        <h3>${t(s.title)}</h3>
        <p>${t(s.body)}</p>
        ${s.hotels ? hotelList : ""}
      </section>`).join("");
    return head("getting-there", t(G.intro)) + `<div class="travel">${secs}</div>`;
  }

  // ------------------------------------------------------- Barcelona
  function barcelona() {
    const B = S.barcelona;
    const groups = B.groups.map(g => `
      <section class="group">
        ${illo(g.illustration, "illo-group", true)}
        <h3>${t(g.title)}</h3>
        <dl>${g.items.map(i => `<dt>${t(i.name)}</dt><dd>${t(i.text)}</dd>`).join("")}</dl>
      </section>`).join("");
    return head("barcelona", t(B.intro)) +
      `<div class="groups">${groups}</div>
       <section class="tips band band-burgundy"><h3>${I.ui.goodToKnow}</h3><ul>${B.tips.map(x => `<li>${t(x)}</li>`).join("")}</ul></section>`;
  }

  // ------------------------------------------------------------- FAQ
  function faq() {
    return head("faq") + `<div class="faq">${S.faq.map(f =>
      `<details><summary>${t(f.q)}</summary><div class="answer"><p>${t(f.a)}</p></div></details>`).join("")}</div>`;
  }

  // ------------------------------------------------------------ RSVP
  // The form itself is built by rsvp.js.
  // Open envelope at the top of the RSVP page: the "Kindly reply" card rises out of it.
  // Drawn here (not as an image file) so the Mas Palou drawing can line the flap.
  // Coordinates use a 600 × 660 box: flap 0–262, envelope body 262–660.
  function envelope(intro) {
    const liner = "M44 262 L292 50 Q300 43 308 50 L556 262 Z";
    return `
    <div class="envelope">
      <svg class="env-back" viewBox="0 0 600 660" aria-hidden="true">
        <defs><clipPath id="env-liner"><path d="${liner}"/></clipPath></defs>
        <path class="env-flap" d="M6 262 L282 24 Q300 8 318 24 L594 262 Z"/>
        <path class="env-liner" d="${liner}"/>
        <image href="${S.illustrations.masPalou.src}" x="150" y="28" width="300" height="200" clip-path="url(#env-liner)" opacity=".7"/>
        <rect class="env-inside" x="0" y="262" width="600" height="398"/>
      </svg>
      <div class="env-card">
        <h2 class="script-title">${I.ui.rsvpCard}</h2>
        <span class="flourish" aria-hidden="true"></span>
        <p>${intro}</p>
      </div>
      <svg class="env-front" viewBox="0 0 600 660" aria-hidden="true">
        <path class="env-side" d="M0 262 L300 520 L0 660 Z"/>
        <path class="env-side env-side-r" d="M600 262 L300 520 L600 660 Z"/>
        <path class="env-bottom" d="M0 660 L300 484 L600 660 Z"/>
      </svg>
      ${emblem("emblem-sm env-seal")}
    </div>`;
  }

  function rsvp() {
    const d = t(S.rsvp.deadline);
    return envelope(d ? I.ui.rsvpBy(d) : I.ui.rsvpIntro) +
      `<div class="band band-sage rsvp-band"><div class="letter"><div class="rsvp" id="rsvp-root"></div></div></div>`;
  }

  // ------------------------------------------- Scrolling photo strip
  // The strip holds the photo list repeated enough times to be wider than the screen ("unit"),
  // then that unit twice. Sliding left by exactly one unit and starting again gives a seamless loop.
  let galleryPaused = false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function setupGallery() {
    const g = document.querySelector(".gallery");
    if (!g) return;
    const srcs = S.about.gallery.map(g => (typeof g === "string" ? { src: g } : g));
    const still = reducedMotion.matches;
    const cs = getComputedStyle(g);
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const px = v => (v.trim().endsWith("rem") ? parseFloat(v) * rem : parseFloat(v));
    const step = px(cs.getPropertyValue("--g-size")) + px(cs.getPropertyValue("--g-gap"));
    const reps = still ? 1 : Math.max(1, Math.ceil(Math.max(window.innerWidth, 1200) / (srcs.length * step)));
    const unit = [];
    for (let r = 0; r < reps; r++) srcs.forEach(g => unit.push(photo(g.src, "", "photo-sq", false, g.focus, true)));
    const item = (h, hidden) => `<div class="g-item"${hidden ? ' aria-hidden="true"' : ""}>${h}</div>`;
    g.querySelector(".gallery-track").innerHTML =
      unit.map((h, i) => item(h, i >= srcs.length)).join("") +
      (still ? "" : unit.map(h => item(h, true)).join(""));
    g.style.setProperty("--dur", `${(unit.length * step) / (Number(S.about.gallerySpeed) || 30)}s`);
    g.classList.toggle("still", still);
    g.classList.toggle("paused", galleryPaused);
    const btn = document.querySelector(".gallery-toggle");
    btn.hidden = still;
    btn.setAttribute("aria-pressed", String(galleryPaused));
    btn.textContent = galleryPaused ? I.ui.galleryPlay : I.ui.galleryPause;
  }
  let lastWidth = window.innerWidth, resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (window.innerWidth !== lastWidth) { lastWidth = window.innerWidth; setupGallery(); } }, 200);
  });
  reducedMotion.addEventListener?.("change", setupGallery);

  const builders = { home, about, weekend, "getting-there": gettingThere, barcelona, faq, rsvp };

  // ------------------------------------------------- Language switch
  function langSwitch() {
    return `<div class="lang" role="group" aria-label="${I.ui.language}">${S.languages.map(l =>
      `<button type="button" data-lang="${l.code}" lang="${l.code}" aria-pressed="${l.code === I.lang}" title="${l.name}">${l.label}</button>`).join("")}</div>`;
  }

  // ------------------------------------------------------- Render all
  function render() {
    const u = I.ui;
    document.documentElement.lang = I.lang;
    document.querySelector(".skip").textContent = u.skip;
    document.querySelector(".monogram").setAttribute("aria-label", u.homeLink);
    document.getElementById("nav").innerHTML =
      `<ul>${TABS.map(id => `<li><a href="#${id}" data-tab="${id}" class="${id === "rsvp" ? "nav-rsvp" : ""}">${u.tabs[id]}</a></li>`).join("")}</ul>`;
    document.getElementById("lang-slot").innerHTML = langSwitch();
    main.innerHTML = TABS.map(id =>
      `<section class="panel panel-${id}" id="panel-${id}" aria-labelledby="tab-title-${id}" hidden>${builders[id]()}${id === "home" ? "" : photoBand(id)}</section>`).join("");
    TABS.forEach(id => {
      const h = document.querySelector(`#panel-${id} h1, #panel-${id} h2`);
      if (h) h.id = `tab-title-${id}`;
    });
    document.getElementById("footer").innerHTML =
      `${emblem("emblem-sm")}
       <p class="footer-names">${S.couple.partner1} <span class="amp">&amp;</span> ${S.couple.partner2}</p>
       <p class="footer-date">${t(S.dateLabel)}</p>
       <p>${u.questions} <a href="mailto:${S.contactEmail}">${S.contactEmail}</a></p>
       ${S.photoCredit && S.photoCredit.name ? `<p class="footer-credit">${u.photosBy} ${S.photoCredit.url
         ? `<a href="${S.photoCredit.url}" target="_blank" rel="noopener">${S.photoCredit.name}</a>` : S.photoCredit.name}</p>` : ""}`;
    if (window.mountRSVP) window.mountRSVP(document.getElementById("rsvp-root"));
    setupGallery();
    tick();
    show(current, false);
  }

  // ------------------------------------------------------ Tab routing
  function show(id, focus) {
    if (!builders[id]) id = "home";
    current = id;
    TABS.forEach(tid => {
      document.getElementById(`panel-${tid}`).hidden = tid !== id;
      const link = document.querySelector(`nav a[data-tab="${tid}"]`);
      if (tid === id) { link.setAttribute("aria-current", "page"); link.scrollIntoView({ block: "nearest", inline: "nearest" }); }
      else link.removeAttribute("aria-current");
    });
    const names = `${S.couple.partner1} & ${S.couple.partner2}`;
    document.title = id === "home" ? `${names}, ${t(S.dateLabel)}` : `${I.ui.tabs[id]} · ${names}`;
    if (focus) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
  }
  // Only tab names switch tabs; other anchors (e.g. the "skip to content" link) are left alone.
  window.addEventListener("hashchange", () => {
    const id = location.hash.slice(1);
    if (!id || TABS.includes(id)) show(id || "home", true);
  });

  document.addEventListener("click", ev => {
    // Language buttons: re-render everything in the new language, staying on the same tab.
    const lb = ev.target.closest("button[data-lang]");
    if (lb) {
      if (lb.dataset.lang !== I.lang) {
        I.set(lb.dataset.lang);
        const y = window.scrollY;
        render();
        window.scrollTo(0, y);
        document.querySelector(`button[data-lang="${I.lang}"]`).focus();
      }
      return;
    }
    // Pause / play the photo strip.
    if (ev.target.closest(".gallery-toggle")) {
      galleryPaused = !galleryPaused;
      setupGallery();
      return;
    }
    // Clicking a stop on the route jumps to that day on "The weekend".
    const a = ev.target.closest("a[data-event]");
    if (!a) return;
    ev.preventDefault();
    location.hash = "weekend";
    requestAnimationFrame(() => document.getElementById(`event-${a.dataset.event}`)?.scrollIntoView({ block: "start" }));
  });

  // -------------------------------------------------------- Countdown
  const target = new Date(S.date);
  function tick() {
    const cd = document.getElementById("countdown");
    if (!cd) return;
    const days = Math.ceil((target - new Date()) / 864e5);
    const u = I.ui;
    cd.textContent = days > 1 ? u.daysToGo(days) : days === 1 ? u.tomorrow : days === 0 ? u.today : "";
  }
  setInterval(tick, 60 * 60 * 1000);

  current = TABS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
  render();
})();
