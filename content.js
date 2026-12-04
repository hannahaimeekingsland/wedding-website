// =====================================================================
//  ALL EDITABLE WEDDING CONTENT LIVES HERE.
//
//  Text that changes with the language is written as a pair:
//      { en: "English text", es: "Texto en español" }
//  Text that is the same in both languages (names, addresses) is a plain string.
//
//  Text may contain simple HTML (<a>, <strong>, <em>, <br>).
//  Anything marked TBC / Por confirmar is a placeholder to replace.
//  The font has no symbols such as ° or €, so write "degrees" / "euros" instead.
// =====================================================================
window.SITE = {
  couple: { partner1: "Hannah", partner2: "Enrique" },

  // Drives the countdown (Europe/Madrid is UTC+2 in October).
  date: "2027-10-01T15:00:00+02:00",
  dateLabel: { en: "1 October 2027", es: "1 de octubre de 2027" },

  contactEmail: "enrique.hannah.wedding@gmail.com",

  // Languages offered in the switcher. The first one is the default.
  languages: [
    { code: "en", label: "EN", name: "English" },
    { code: "es", label: "ES", name: "Español" },
  ],

  // Line drawings (assets/img/illustrations). Keys are used below.
  illustrations: {
    masPalou:       { src: "assets/img/illustrations/mas-palou.svg",       alt: { en: "Drawing of Mas Palou", es: "Dibujo de Mas Palou" } },
    montserrat:     { src: "assets/img/illustrations/montserrat.svg",      alt: { en: "Drawing of Montserrat", es: "Dibujo de Montserrat" } },
    sagradaFamilia: { src: "assets/img/illustrations/sagrada-familia.svg", alt: { en: "Drawing of the Sagrada Família", es: "Dibujo de la Sagrada Família" } },
    placaEspanya:   { src: "assets/img/illustrations/placa-espanya.svg",   alt: { en: "Drawing of Plaça d'Espanya", es: "Dibujo de la Plaça d'Espanya" } },
    sitges:         { src: "assets/img/illustrations/sitges.svg",          alt: { en: "Drawing of the Sitges seafront", es: "Dibujo del paseo marítimo de Sitges" } },
  },

  // Which drawing heads each tab.
  tabIllustrations: {
    home: "masPalou",
    about: "",
    weekend: "",
    "getting-there": "placaEspanya",
    barcelona: "sagradaFamilia",
    faq: "montserrat",
    rsvp: "",
  },

  // ---------------------------------------------------------------- Home
  home: {
    // English roses in the green oval: "colour" (pink with green leaves), "outline" (line drawing only) or "" (none)
    roses: "colour",
    welcome: {
      en: "We're getting married in Catalonia, and we'd love you to make a long weekend of it: " +
          "dinner in Barcelona, a day by the sea in Sitges, then the wedding among the vineyards of the Penedès.",
      es: "Nos casamos en Cataluña y nos encantaría que os quedarais todo el fin de semana: " +
          "una cena en Barcelona, un día de playa en Sitges y la boda entre los viñedos del Penedès.",
    },
  },

  // -------------------------------------------------------- About us
  about: {
    intro: { en: "A little about us, and how we got here.", es: "Un poco sobre nosotros y cómo hemos llegado hasta aquí." },
    // Each chapter gets a photo. Put photos in images/story/ and set `image`.
    // Leave `image` empty to show a placeholder frame.
    story: [
      { title: { en: "How we met", es: "Cómo nos conocimos" },
        text: { en: "TBC: a few lines about how you met.", es: "Por confirmar: unas líneas sobre cómo os conocisteis." },
        image: "", caption: "" },
      { title: { en: "The proposal", es: "La pedida" },
        text: { en: "TBC", es: "Por confirmar" },
        image: "", caption: "" },
      { title: { en: "Where we are now", es: "Dónde estamos ahora" },
        text: { en: "TBC", es: "Por confirmar" },
        image: "", caption: "" },
    ],
    // Photos for the strip that slowly scrolls left at the bottom (images/gallery/).
    // Add as many as you like; it loops forever. Empty strings show placeholders.
    gallery: ["", "", "", ""],
    gallerySpeed: 30,   // how fast the strip moves, in pixels per second (bigger = faster)
  },

  // ---------------------------------------------------- The weekend
  // `color` picks the accent: "city" (rose), "sea" (clay) or "vine" (green).
  events: [
    {
      id: "wed",
      color: "city",
      illustration: "sagradaFamilia",
      day: { en: "Wednesday", es: "Miércoles" },
      date: { en: "29 September", es: "29 de septiembre" },
      place: "Barcelona",
      title: { en: "Welcome dinner", es: "Cena de bienvenida" },
      time: { en: "Evening, time TBC", es: "Por la noche, hora por confirmar" },
      venue: {
        en: "Tantarantana, Carrer d'en Tantarantana 24, El Born (to be confirmed)",
        es: "Tantarantana, Carrer d'en Tantarantana 24, El Born (por confirmar)",
      },
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Tantarantana+Carrer+d%27en+Tantarantana+24+Barcelona",
      text: {
        en: "For anyone already in town, especially those who've flown in from far away. " +
            "Come if you can; no pressure if you can't.",
        es: "Para quienes ya estéis en la ciudad, sobre todo los que venís de lejos. " +
            "Venid si podéis; si no, no pasa nada.",
      },
      dress: { en: "Whatever you'd wear to a nice dinner", es: "Lo que os pondríais para una buena cena" },
    },
    {
      id: "thu",
      color: "sea",
      illustration: "sitges",
      day: { en: "Thursday", es: "Jueves" },
      date: { en: "30 September", es: "30 de septiembre" },
      place: "Sitges",
      title: { en: "Beach day", es: "Día de playa" },
      time: { en: "Time TBC", es: "Hora por confirmar" },
      venue: { en: "Chiringuito TBC, Sitges", es: "Chiringuito por confirmar, Sitges" },
      text: {
        en: "A relaxed day at a beach bar in Sitges. Bring a swimsuit, sunglasses and an appetite.",
        es: "Un día tranquilo en un chiringuito de Sitges. Traed bañador, gafas de sol y hambre.",
      },
      dress: { en: "Beachwear", es: "Ropa de playa" },
    },
    {
      id: "fri",
      color: "vine",
      illustration: "masPalou",
      day: { en: "Friday", es: "Viernes" },
      date: { en: "1 October", es: "1 de octubre" },
      place: "Mas Palou, Penedès",
      title: { en: "The wedding", es: "La boda" },
      time: { en: "Afternoon until 2:00 am, exact times to follow", es: "Desde la tarde hasta las 2:00, horario exacto por confirmar" },
      venue: "Mas Palou, Can Cerdà de Palou, 08733 El Pla del Penedès",
      text: {
        en: "Ceremony, dinner and dancing at Mas Palou, a family-run estate surrounded by vineyards and olive groves, " +
            "about 45 minutes from Barcelona. We're running buses there and back from Sitges.",
        es: "Ceremonia, cena y baile en Mas Palou, una finca familiar rodeada de viñedos y olivos, " +
            "a unos 45 minutos de Barcelona. Habrá autobuses de ida y vuelta desde Sitges.",
      },
      dress: { en: "TBC", es: "Por confirmar" },
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Mas+Palou+El+Pla+del+Penedes",
    },
  ],

  // ------------------------------------------------- Getting there
  gettingThere: {
    intro: {
      en: "Everything happens within an hour of Barcelona. We suggest flying into Barcelona (or taking the " +
          "high-speed train from Madrid) and staying in Sitges for Thursday and Friday, since that's where the wedding buses leave from.",
      es: "Todo pasa a menos de una hora de Barcelona. Os recomendamos llegar a Barcelona en avión (o en AVE desde Madrid) y " +
          "alojaros en Sitges el jueves y el viernes, porque de allí salen los autobuses de la boda.",
    },
    sections: [
      {
        title: { en: "Flying in", es: "Llegar en avión" },
        body: {
          en: "Fly into Barcelona–El Prat (BCN). From the airport, a taxi to Sitges or the city centre is the simplest option. " +
              "By train, take the R2 Nord from Terminal 2 one stop to El Prat de Llobregat, then change to the R2 Sud for Sitges.",
          es: "El aeropuerto es Barcelona–El Prat (BCN). Desde allí, lo más sencillo es un taxi a Sitges o al centro. " +
              "En tren, coged la R2 Nord desde la Terminal 2 una parada hasta El Prat de Llobregat y cambiad a la R2 Sud hacia Sitges.",
        },
      },
      {
        title: { en: "From Madrid by high-speed train", es: "Desde Madrid en AVE" },
        body: {
          en: "High-speed trains run from Madrid Puerta de Atocha to Barcelona Sants in about two and a half hours. " +
              "Three companies run the route: Renfe (AVE, and its low-cost Avlo), Iryo and Ouigo, so it's worth comparing prices; " +
              "booking early is cheapest. Arrive with a little time to spare, as bags go through a quick scan before boarding. " +
              "Trains to Sitges (R2 Sud) leave from Sants too, so you can carry straight on.",
          es: "Los trenes de alta velocidad van de Madrid Puerta de Atocha a Barcelona Sants en unas dos horas y media. " +
              "Hay tres compañías: Renfe (AVE y su versión low cost, Avlo), Iryo y Ouigo, así que merece la pena comparar precios; " +
              "cuanto antes reservéis, más barato. Llegad con algo de margen, porque hay un control de equipaje antes de subir. " +
              "Los trenes a Sitges (R2 Sud) también salen de Sants, así que podéis seguir el viaje directamente.",
        },
      },
      {
        title: { en: "Barcelona to Sitges", es: "De Barcelona a Sitges" },
        body: {
          en: "Local trains on the R2 Sud line run from Barcelona Sants and Passeig de Gràcia to Sitges several times an hour " +
              "and take about 35–45 minutes. Check times on <a href=\"https://www.renfe.com\">renfe.com</a>.",
          es: "Los trenes de Rodalies de la línea R2 Sud salen de Barcelona Sants y Passeig de Gràcia hacia Sitges varias veces por hora " +
              "y tardan unos 35–45 minutos. Consultad los horarios en <a href=\"https://www.renfe.com\">renfe.com</a>.",
        },
      },
      {
        title: { en: "Wedding buses on Friday", es: "Autobuses de la boda el viernes" },
        body: {
          en: "We'll run coaches from Sitges to Mas Palou before the ceremony and back to Sitges at the end of the night (2:00 am). " +
              "Pickup point and times TBC. Please tell us in your RSVP if you'll use them.",
          es: "Habrá autocares de Sitges a Mas Palou antes de la ceremonia y de vuelta a Sitges al final de la noche (a las 2:00). " +
              "Punto de recogida y horarios por confirmar. Indicadnos en la confirmación si los vais a usar.",
        },
        highlight: true,
      },
      {
        title: { en: "Driving", es: "En coche" },
        body: {
          en: "Mas Palou is about an hour's drive from Barcelona. Parking is an unpaved, unattended field, " +
              "and the venue strongly recommends coming by bus, so we'd encourage you to leave the car behind.",
          es: "Mas Palou está a una hora en coche de Barcelona. El aparcamiento es un campo sin asfaltar y sin vigilancia, " +
              "y la finca recomienda ir en autobús, así que os animamos a dejar el coche.",
        },
      },
      {
        title: { en: "Where to stay", es: "Dónde alojarse" },
        body: {
          en: "Sitges has plenty of hotels and apartments within walking distance of the beach and the station. " +
              "Hotel suggestions TBC.",
          es: "En Sitges hay muchos hoteles y apartamentos a pocos minutos a pie de la playa y de la estación. " +
              "Recomendaciones de hotel por confirmar.",
        },
        hotels: true,   // the hotel list below appears under this section
      },
    ],
    hotels: [
      // { name: "Hotel name", url: "https://…", note: { en: "5 min from the bus pickup", es: "A 5 min de la recogida" } },
    ],
  },

  // ------------------------------------------------------ Barcelona
  barcelona: {
    intro: {
      en: "If you're coming early or staying on, here's what we'd do with a few days in the city.",
      es: "Si llegáis antes o os quedáis unos días más, esto es lo que haríamos nosotros en la ciudad.",
    },
    groups: [
      {
        title: "Gaudí",
        items: [
          { name: "Sagrada Família",
            text: { en: "The unfinished basilica, astonishing inside. Book timed tickets well ahead.",
                    es: "La basílica inacabada, impresionante por dentro. Reservad la entrada con hora con mucha antelación." } },
          { name: "Park Güell",
            text: { en: "Mosaics and city views. Timed tickets for the monumental zone, also bookable online.",
                    es: "Mosaicos y vistas de la ciudad. La zona monumental también requiere entrada con hora, que se compra online." } },
          { name: { en: "Casa Batlló and La Pedrera", es: "Casa Batlló y La Pedrera" },
            text: { en: "Two Gaudí houses a few minutes apart on Passeig de Gràcia.",
                    es: "Dos casas de Gaudí a pocos minutos una de otra en el Passeig de Gràcia." } },
        ],
      },
      {
        title: { en: "Old town and the sea", es: "Casco antiguo y mar" },
        illustration: "placaEspanya",
        items: [
          { name: { en: "Gothic Quarter and El Born", es: "Barrio Gótico y El Born" },
            text: { en: "Narrow medieval streets, the cathedral, Santa Maria del Mar and the Picasso Museum.",
                    es: "Callejuelas medievales, la catedral, Santa Maria del Mar y el Museo Picasso." } },
          { name: "Barceloneta",
            text: { en: "The city beach and seafront, best at sunset with a drink.",
                    es: "La playa y el paseo marítimo de la ciudad, mejor al atardecer con algo de beber." } },
          { name: "Montjuïc",
            text: { en: "Gardens, the cable car, the Fundació Joan Miró and the national art museum (MNAC).",
                    es: "Jardines, el teleférico, la Fundació Joan Miró y el Museu Nacional d'Art de Catalunya (MNAC)." } },
        ],
      },
      {
        title: { en: "Eating and drinking", es: "Comer y beber" },
        items: [
          { name: "La Boqueria",
            text: { en: "The market off La Rambla. Go in the morning, eat at one of the counter bars.",
                    es: "El mercado junto a La Rambla. Id por la mañana y comed en alguna de sus barras." } },
          { name: { en: "Vermouth hour", es: "La hora del vermut" },
            text: { en: "A pre-lunch vermut with olives and crisps is a Barcelona ritual.",
                    es: "Un vermut antes de comer, con aceitunas y patatas fritas, es un ritual en Barcelona." } },
          { name: { en: "Eat late", es: "Se come tarde" },
            text: { en: "Lunch around 2 pm, dinner from 9 pm. Book ahead for popular places.",
                    es: "Se come hacia las 14:00 y se cena a partir de las 21:00. Reservad en los sitios más populares." } },
        ],
      },
      {
        title: { en: "Beyond the city", es: "Fuera de la ciudad" },
        illustration: "montserrat",
        items: [
          { name: "Sitges",
            text: { en: "Whitewashed old town, a church on the seafront and long sandy beaches.",
                    es: "Un casco antiguo encalado, una iglesia junto al mar y largas playas de arena." } },
          { name: { en: "Penedès cava cellars", es: "Bodegas de cava del Penedès" },
            text: { en: "The home of cava is right around Mas Palou; several houses near Sant Sadurní d'Anoia run tours.",
                    es: "La tierra del cava rodea Mas Palou; varias bodegas cerca de Sant Sadurní d'Anoia ofrecen visitas." } },
          { name: "Montserrat",
            text: { en: "The serrated mountain and monastery you'll see from the wedding, an easy day trip by train.",
                    es: "La montaña y el monasterio que veréis desde la boda; una excursión fácil de un día en tren." } },
        ],
      },
    ],
    tips: [
      { en: "Late September is still warm, usually around 25 degrees during the day, with cooler evenings.",
        es: "A finales de septiembre todavía hace calor, normalmente unos 25 grados de día, y las noches son más frescas." },
      { en: "La Mercè, the city's biggest festival, falls around 24 September, so arriving early could mean parades, concerts and fireworks.",
        es: "La Mercè, la gran fiesta de la ciudad, es alrededor del 24 de septiembre; si llegáis antes, podréis ver desfiles, conciertos y fuegos artificiales." },
      { en: "Keep an eye on bags and phones on La Rambla and the metro.",
        es: "Vigilad bolsos y móviles en La Rambla y en el metro." },
    ],
  },

  // ------------------------------------------------------------- FAQ
  faq: [
    { q: { en: "Do we need to come to all three days?", es: "¿Hay que venir los tres días?" },
      a: { en: "Not at all. Friday is the wedding; Wednesday and Thursday are relaxed extras for anyone around.",
           es: "Para nada. La boda es el viernes; el miércoles y el jueves son planes tranquilos para quien esté por allí." } },
    { q: { en: "What's the weather like in early October?", es: "¿Qué tiempo hace a principios de octubre?" },
      a: { en: "Usually warm and sunny during the day. The countryside cools down after dark, so bring a layer for the evening at Mas Palou.",
           es: "Normalmente hace sol y buena temperatura de día. En el campo refresca por la noche, así que traed algo de abrigo para la noche en Mas Palou." } },
    { q: { en: "Can I bring a plus-one or children?", es: "¿Puedo venir acompañado o con niños?" },
      a: { en: "TBC. Your invitation lists everyone it includes.", es: "Por confirmar. En vuestra invitación aparecen todas las personas invitadas." } },
    { q: { en: "When should I RSVP by?", es: "¿Hasta cuándo puedo confirmar asistencia?" },
      a: { en: "TBC.", es: "Por confirmar." } },
    { q: { en: "Gifts?", es: "¿Regalos?" },
      a: { en: "TBC.", es: "Por confirmar." } },
    { q: { en: "Who do I ask if I have a question?", es: "¿A quién pregunto si tengo dudas?" },
      a: { en: "Email us at <a href=\"mailto:enrique.hannah.wedding@gmail.com\">enrique.hannah.wedding@gmail.com</a>.",
           es: "Escribidnos a <a href=\"mailto:enrique.hannah.wedding@gmail.com\">enrique.hannah.wedding@gmail.com</a>." } },
  ],

  // ------------------------------------------------------------ RSVP
  rsvp: {
    deadline: { en: "", es: "" },   // e.g. { en: "1 June 2027", es: "1 de junio de 2027" }
    // Paste the Google Apps Script web-app URL here (see docs/RSVP_SETUP.md).
    // While empty, the form works in preview mode and saves nothing.
    endpoint: "",
    // Which events each guest can tick. Uses the ids from `events` above.
    events: ["wed", "thu", "fri"],
    askBus: true,
  },
};
