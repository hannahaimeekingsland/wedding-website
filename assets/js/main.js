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
  function illo(key, cls, labelled) {
    const D = key && S.illustrations[key];
    if (!D) return "";
    return `<img class="illo ${cls || ""}" src="${D.src}" alt="${labelled ? t(D.alt) : ""}" loading="lazy">`;
  }

  // Photo, or a placeholder frame if no file has been set yet.
  function photo(src, caption, cls, eager) {
    caption = t(caption);
    const inner = src
      ? `<img src="${src}" alt="${caption || ""}" loading="${eager ? "eager" : "lazy"}">`
      : `<div class="photo-ph"><span>${I.ui.photo}</span></div>`;
    return `<figure class="photo ${cls || ""}">${inner}${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
  }

  const head = (id, intro) => `
    <header class="panel-head">
      <div class="blob"><h2>${I.ui.titles[id]}</h2></div>
      ${illo(S.tabIllustrations[id], "illo-head", true)}
      ${intro ? `<p class="lede">${intro}</p>` : ""}
    </header>`;

  // ------------------------------------------------------------ Home
  function home() {
    const stops = S.events.map(e => `
      <li class="c-${e.color}">
        <a href="#weekend" data-event="${e.id}">
          ${illo(e.illustration, "illo-stop")}
          <span class="stop-place">${t(e.place).split(",")[0]}</span>
          <span class="stop-what">${t(e.title)}</span>
          <span class="stop-when">${t(e.day)} ${t(e.date)}</span>
        </a>
      </li>`).join("");
    return `
      <div class="hero">
        <div class="blob blob-hero">
          ${S.home.roses ? `
          <img class="hero-rose hero-rose-l" src="assets/img/decor/roses-left-${S.home.roses}.svg" alt="">
          <img class="hero-rose hero-rose-r" src="assets/img/decor/roses-right-${S.home.roses}.svg" alt="">` : ""}
          <h1 class="names">${S.couple.partner1}<br><span class="amp">&amp;</span> ${S.couple.partner2}</h1>
        </div>
        <p class="hero-date">${t(S.dateLabel)}</p>
        ${illo(S.tabIllustrations.home, "illo-hero", true)}
        <p class="hero-welcome">${t(S.home.welcome)}</p>
        <ol class="route" aria-label="${I.ui.tabs.weekend}">${stops}</ol>
        <div class="hero-actions">
          <a class="btn" href="#rsvp">${I.ui.rsvpButton}</a>
          <span class="countdown" id="countdown"></span>
        </div>
      </div>`;
  }

  // -------------------------------------------------------- About us
  function about() {
    const A = S.about;
    const chapters = A.story.map((c, i) => `
      <article class="chapter ${i % 2 ? "flip" : ""}">
        ${photo(c.image, c.caption)}
        <div class="chapter-text">
          <h3>${t(c.title)}</h3>
          <p>${t(c.text)}</p>
        </div>
      </article>`).join("");
    // The strip's photos are filled in by setupGallery() below.
    const gallery = A.gallery.length ? `
      <div class="gallery-wrap">
        <div class="gallery"><div class="gallery-track"></div></div>
        <button type="button" class="btn-quiet gallery-toggle" aria-pressed="false"></button>
      </div>` : "";
    return head("about", t(A.intro)) + `<div class="story">${chapters}</div>${gallery}`;
  }

  // ----------------------------------------------------- The weekend
  function weekend() {
    const u = I.ui;
    const rows = S.events.map(e => `
      <article class="event c-${e.color}" id="event-${e.id}">
        <div class="event-when">
          <span class="day">${t(e.day)}</span>
          <span class="date">${t(e.date)}</span>
          ${illo(e.illustration, "illo-event", true)}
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
    return head("weekend", u.weekendIntro) + `<div class="events">${rows}</div>`;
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
       <section class="tips"><h3>${I.ui.goodToKnow}</h3><ul>${B.tips.map(x => `<li>${t(x)}</li>`).join("")}</ul></section>`;
  }

  // ------------------------------------------------------------- FAQ
  function faq() {
    return head("faq") + `<div class="faq">${S.faq.map(f =>
      `<details><summary>${t(f.q)}</summary><div class="answer"><p>${t(f.a)}</p></div></details>`).join("")}</div>`;
  }

  // ------------------------------------------------------------ RSVP
  // The form itself is built by rsvp.js.
  function rsvp() {
    const d = t(S.rsvp.deadline);
    return head("rsvp", d ? I.ui.rsvpBy(d) : I.ui.rsvpIntro) + `<div class="rsvp" id="rsvp-root"></div>`;
  }

  // ------------------------------------------- Scrolling photo strip
  // The strip holds the photo list repeated enough times to be wider than the screen ("unit"),
  // then that unit twice. Sliding left by exactly one unit and starting again gives a seamless loop.
  let galleryPaused = false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function setupGallery() {
    const g = document.querySelector(".gallery");
    if (!g) return;
    const srcs = S.about.gallery;
    const still = reducedMotion.matches;
    const cs = getComputedStyle(g);
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const px = v => (v.trim().endsWith("rem") ? parseFloat(v) * rem : parseFloat(v));
    const step = px(cs.getPropertyValue("--g-size")) + px(cs.getPropertyValue("--g-gap"));
    const reps = still ? 1 : Math.max(1, Math.ceil(Math.max(window.innerWidth, 1200) / (srcs.length * step)));
    const unit = [];
    for (let r = 0; r < reps; r++) srcs.forEach(src => unit.push(photo(src, "", "photo-sq", true)));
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
      `<section class="panel panel-${id}" id="panel-${id}" aria-labelledby="tab-title-${id}" hidden>${builders[id]()}</section>`).join("");
    TABS.forEach(id => {
      const h = document.querySelector(`#panel-${id} h1, #panel-${id} h2`);
      if (h) h.id = `tab-title-${id}`;
    });
    document.getElementById("footer").innerHTML =
      `<p>${S.couple.partner1} &amp; ${S.couple.partner2}, ${t(S.dateLabel)}</p>
       <p>${u.questions} <a href="mailto:${S.contactEmail}">${S.contactEmail}</a></p>`;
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
