// Language handling and the fixed interface text (tab names, form labels, messages).
// Wedding content lives in content.js; this file only holds the interface wording.
(function () {
  "use strict";

  const UI = {
    en: {
      skip: "Skip to content",
      language: "Language",
      homeLink: "Home",
      tabs: { home: "Home", about: "About us", weekend: "The weekend", "getting-there": "Getting there",
              barcelona: "Barcelona", faq: "FAQ", rsvp: "RSVP" },
      titles: { about: "About us", weekend: "The weekend", "getting-there": "Getting there",
                barcelona: "Barcelona", faq: "Questions", rsvp: "RSVP" },
      weekendIntro: "Three days, three places. Friday is the wedding; the rest is a bonus.",
      when: "When", where: "Where", dress: "Dress",
      goodToKnow: "Good to know",
      photo: "Photo",
      photoAlt: "Hannah and Enrique",
      photosBy: "Photos by",
      galleryPause: "Pause photos", galleryPlay: "Play photos",
      rsvpButton: "RSVP",
      rsvpCard: "Kindly reply",
      daysToGo: n => `${n} days to go`, tomorrow: "Tomorrow!", today: "Today!",
      questions: "Questions?",
      rsvpIntro: "Let us know who's coming and to which days.",
      rsvpBy: d => `Please reply by ${d}.`,
      form: {
        preview: "Preview mode: this form isn't connected to the guest list yet, so replies won't be saved.",
        yourDetails: "Your details", name: "Your name", email: "Email",
        emailHint: "We'll only use this to send wedding updates.",
        canYouCome: "Can you come?", yes: "Yes, we'll be there", no: "Sorry, we can't make it",
        whosComing: "Who's coming", whosHint: "Add everyone in your party and tick the days each person will join.",
        addGuest: "Add another guest", guest: n => `Guest ${n}`, remove: "Remove",
        fullName: "Full name", joining: "Joining us for",
        bus: "Will take the bus from Sitges to Mas Palou and back on Friday",
        dietary: "Dietary requirements or allergies",
        anythingElse: "Anything else", song: "A song that will get you dancing", note: "A note for us",
        honeypot: "Leave this empty",
        send: "Send RSVP", sending: "Sending…",
        errName: "Please enter your name.",
        errEmail: "Please enter a valid email address.",
        errAttend: "Please tell us whether you can come.",
        errGuestName: "Please add a name for every guest.",
        errGuestDay: name => `Please tick at least one day for ${name}.`,
        errSend: email => `Your RSVP didn't send. Check your connection and try again, or email us at ${email}.`,
        doneYes: "Thank you, we can't wait to see you.",
        doneNo: "Thank you for letting us know. We'll miss you.",
        doneChange: email => `If anything changes, just send the form again or email <a href="mailto:${email}">${email}</a>.`,
        previewDone: "Preview mode: nothing was saved. This is what would have been sent:",
      },
    },
    es: {
      skip: "Saltar al contenido",
      language: "Idioma",
      homeLink: "Inicio",
      tabs: { home: "Inicio", about: "Sobre nosotros", weekend: "El fin de semana", "getting-there": "Cómo llegar",
              barcelona: "Barcelona", faq: "Preguntas", rsvp: "Confirmar" },
      titles: { about: "Sobre nosotros", weekend: "El fin de semana", "getting-there": "Cómo llegar",
                barcelona: "Barcelona", faq: "Preguntas", rsvp: "Confirmar asistencia" },
      weekendIntro: "Tres días, tres lugares. La boda es el viernes; lo demás es un extra.",
      when: "Cuándo", where: "Dónde", dress: "Vestimenta",
      goodToKnow: "Conviene saber",
      photo: "Foto",
      photoAlt: "Hannah y Enrique",
      photosBy: "Fotos de",
      galleryPause: "Pausar fotos", galleryPlay: "Reanudar fotos",
      rsvpButton: "Confirmar asistencia",
      rsvpCard: "Confirmad asistencia",
      daysToGo: n => `Quedan ${n} días`, tomorrow: "¡Mañana!", today: "¡Hoy!",
      questions: "¿Dudas?",
      rsvpIntro: "Decidnos quién viene y a qué días.",
      rsvpBy: d => `Por favor, confirmad antes del ${d}.`,
      form: {
        preview: "Modo de prueba: este formulario aún no está conectado a la lista de invitados, así que las respuestas no se guardan.",
        yourDetails: "Tus datos", name: "Tu nombre", email: "Correo electrónico",
        emailHint: "Solo lo usaremos para enviaros novedades de la boda.",
        canYouCome: "¿Podéis venir?", yes: "Sí, allí estaremos", no: "Lo sentimos, no podremos ir",
        whosComing: "Quién viene", whosHint: "Añade a todas las personas de tu grupo y marca los días a los que vendrá cada una.",
        addGuest: "Añadir otro invitado", guest: n => `Invitado ${n}`, remove: "Quitar",
        fullName: "Nombre y apellidos", joining: "Vendrá a",
        bus: "Usará el autobús de ida y vuelta entre Sitges y Mas Palou el viernes",
        dietary: "Alergias o necesidades alimentarias",
        anythingElse: "Algo más", song: "Una canción que te haga bailar", note: "Un mensaje para nosotros",
        honeypot: "Deja esto vacío",
        send: "Enviar confirmación", sending: "Enviando…",
        errName: "Escribe tu nombre, por favor.",
        errEmail: "Escribe un correo electrónico válido.",
        errAttend: "Dinos si podéis venir.",
        errGuestName: "Añade el nombre de cada invitado.",
        errGuestDay: name => `Marca al menos un día para ${name}.`,
        errSend: email => `No se ha podido enviar la confirmación. Comprueba la conexión e inténtalo de nuevo, o escríbenos a ${email}.`,
        doneYes: "¡Gracias! Tenemos muchas ganas de veros.",
        doneNo: "Gracias por avisarnos. Os echaremos de menos.",
        doneChange: email => `Si cambia algo, enviad el formulario de nuevo o escribid a <a href="mailto:${email}">${email}</a>.`,
        previewDone: "Modo de prueba: no se ha guardado nada. Esto es lo que se habría enviado:",
      },
    },
  };

  const S = window.SITE;
  const codes = S.languages.map(l => l.code);
  const STORE = "wedding-lang";

  // Order of preference: ?lang=es in the link, then the visitor's last choice, then the default (first listed).
  function initialLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (codes.includes(fromUrl)) return fromUrl;
    try { const saved = localStorage.getItem(STORE); if (codes.includes(saved)) return saved; } catch (e) { /* storage blocked */ }
    return codes[0];
  }

  const I18N = {
    lang: initialLang(),
    // Resolve a content value: { en, es } pairs pick the current language
    // (falling back to the default language), anything else is returned as is.
    t(v, lang) {
      lang = lang || I18N.lang;
      if (v && typeof v === "object" && !Array.isArray(v) && codes.some(c => c in v)) {
        return v[lang] !== undefined && v[lang] !== "" ? v[lang] : v[codes[0]];
      }
      return v;
    },
    get ui() { return UI[I18N.lang] || UI[codes[0]]; },
    set(lang) {
      if (!codes.includes(lang)) return;
      I18N.lang = lang;
      try { localStorage.setItem(STORE, lang); } catch (e) { /* storage blocked */ }
      // Keep ?lang in the address so a copied link opens in the same language.
      const url = new URL(location.href);
      if (lang === codes[0]) url.searchParams.delete("lang"); else url.searchParams.set("lang", lang);
      try { history.replaceState(null, "", url); } catch (e) { /* not allowed for some local files */ }
    },
  };
  window.I18N = I18N;
})();
