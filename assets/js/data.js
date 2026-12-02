/* ============================================================================
   MARIEL — VARCATURO · DATA (UNICA FONTE DI VERITÀ)
   ----------------------------------------------------------------------------
   Tutto il sito legge da questo file. Per aggiornare un prezzo, un orario,
   un piatto o un recapito, modifica SOLO questo file: non toccare mai l'HTML
   o il CSS.

   COME MODIFICARE
   • Cambiare un prezzo .......... trova la voce e cambia il numero in "price".
   • Cambiare un orario .......... sezione HOURS, campi "open" / "close" (HH:MM).
   • Aggiungere un piatto ........ copia una riga { ... } dentro la lista giusta.
   • Nascondere un piatto ........ cancella la sua riga, oppure metti "soldout:true".
   • Cambiare telefono/social .... sezione BUSINESS in fondo.

   TAG disponibili per ogni voce (facoltativi): "signature", "piccante",
   "vegetariano", "analcolico", "novita". Scrivili dentro "tags": [...].
   ========================================================================== */

const MARIEL = {

  /* ---- ATTIVITÀ / CONTATTI ---------------------------------------------- */
  business: {
    name: "Mariel",
    legalName: "Mariel Varcaturo",
    tagline: "Drink · Burger · Beef",
    claim: "Entra come sei, esci felice.",
    shortDesc: "Pub, burgeria gourmet, grill & cocktail bar a Varcaturo.",
    address: "Via Ripuaria 236/238",
    zip: "80014",
    city: "Varcaturo",
    town: "Giugliano in Campania",
    province: "NA",
    country: "IT",
    // [ASSUNZIONE] Coordinate approssimate di Via Ripuaria, Varcaturo.
    // Verifica/aggiorna da Google Maps (tasto destro sul punto → copia lat,lng).
    geo: { lat: 40.9339, lng: 14.0640 },
    phone: "+39 347 727 0303",
    phoneClean: "393477270303",      // per link tel: e wa.me (solo cifre, prefisso incluso)
    whatsapp: "393477270303",
    email: "",                        // [ASSUNZIONE] non trovata: lasciare vuoto per nasconderla
    priceRange: "€€",                 // spesa media ~31€ (fonte TheFork)
    url: "https://marielvarcaturo.it", // [ASSUNZIONE] dominio finale — aggiorna qui e in index.html <link canonical>
    socials: {
      instagram: "https://www.instagram.com/mariel_varcaturo/",
      // [ASSUNZIONE] Facebook/TikTok non confermati con certezza: lasciare "" per nascondere il pulsante.
      facebook: "",
      tiktok: "",
      thefork: "https://www.thefork.it/ristorante/mariel-r871981"
    },
    // ---- VIDEO DI SFONDO DELL'HERO ----------------------------------------
    // Metti il file in assets/media/ e scrivi qui il percorso. Se vuoto, l'hero
    // resta con lo sfondo grafico attuale (fallback automatico).
    // Consiglio: video muto, orizzontale, 8–15s, ~1080p, compresso (<4–5 MB).
    media: {
      heroVideo: "assets/media/hero-bg.mp4",   // "" per disattivare
      heroVideoWebm: "assets/media/hero-bg.webm", // facoltativo (lascia pure "")
      heroPoster: "assets/img/hero-poster.webp"
    }
  },

  /* ---- PROMO IN EVIDENZA ------------------------------------------------- */
  // Metti active:false per nascondere la fascia promo ovunque.
  promo: {
    active: true,
    label: "Aperitivo 2×1",
    text: "Da lunedì a giovedì, 18:00–20:00 — drink e birre 2×1.",
    days: [1, 2, 3, 4]               // 1=lun … 7=dom (solo informativo)
  },

  /* ---- ORARI ------------------------------------------------------------ *
   * close dopo mezzanotte si scrive normalmente (es. "00:30", "01:00"):
   * la logica "aperto ora" lo gestisce da sé.
   * [ASSUNZIONE] Orari ricostruiti dalle info del brand (cena/dopocena,
   * apertura anticipata nei giorni di aperitivo). Conferma gli orari esatti. */
  hours: {
    // day: 1=lun 2=mar 3=mer 4=gio 5=ven 6=sab 7=dom
    1: { open: "18:00", close: "00:30", note: "Aperitivo 2×1 18–20" },
    2: { open: "18:00", close: "00:30", note: "Aperitivo 2×1 18–20" },
    3: { open: "18:00", close: "00:30", note: "Aperitivo 2×1 18–20" },
    4: { open: "18:00", close: "00:30", note: "Aperitivo 2×1 18–20" },
    5: { open: "19:00", close: "01:00", note: "" },
    6: { open: "19:00", close: "01:00", note: "" },
    7: { open: "19:00", close: "00:30", note: "" }
  },

  /* ---- PIATTI/DRINK IN EVIDENZA (hero) ---------------------------------- *
   * "ref" punta a un id voce qui sotto; servono solo nome + riga sintetica. */
  signature: [
    { name: "Bun Naples", line: "Black Angus, friarielli, provola e hot honey." },
    { name: "Cristal Pork", line: "Porchetta, parmigiana bianca, provola, patate al forno." },
    { name: "Filetto di Prussiana", line: "300 g dalla griglia, verdure e patate doppia cottura." },
    { name: "Lingotto", line: "Provola panata, tartare di manzo e chili mayo." }
  ],

  /* ---- MENU: ARRAY DI CATEGORIE (TAB), OGNUNA CON LE SUE LISTE ----------- *
   * Struttura:
   *   categories: [{ id, label, lists: [{ title, note?, items: [...] }] }]
   *   item: { name, desc, price (numero, in €), tags:[...], soldout?:true }
   * Fonte prezzi/voci cibo: menu ufficiale TheFork (agg. 06/11/2026). */
  menu: {
    currency: "€",
    categories: [

      /* ====== SFIZI ====== */
      {
        id: "sfizi", label: "Sfizi",
        lists: [
          {
            title: "Starter", note: "Da condividere, per iniziare la serata.",
            items: [
              { name: "Lingotto", desc: "Provola panata, tartare di manzo, pomodori secchi e chili mayo.", price: 10, tags: ["signature"] },
              { name: "Tacos di mais", desc: "Tartare di manzo, pomodori secchi e crema di parmigiana.", price: 12 },
              { name: "Crocchette di pulled pork (3 pz)", desc: "Pulled pork e lime mayo.", price: 8 },
              { name: "Filettino di pollo (3 pz)", desc: "Straccetti di pollo con sweet chili mayo.", price: 10 },
              { name: "Bao al vapore (2 pz)", desc: "Pancia di maiale, friarielli, spicy mayo e teriyaki.", price: 8 },
              { name: "Bruschette salsiccia & friarielli (2 pz)", desc: "Con provola.", price: 7 },
              { name: "Mais & rösti", desc: "Mais cotto e formaggio su rösti di patate.", price: 7, tags: ["vegetariano"] },
              { name: "Korean dog (1 pz)", desc: "Salsa BBQ e cheddar.", price: 5, tags: ["piccante"] },
              { name: "Fillo stick (2 pz)", desc: "Cheddar, bacon e salsa Mariel.", price: 6 },
              { name: "Alette glassate piccanti (5 pz)", desc: "Glassa piccante.", price: 6, tags: ["piccante"] },
              { name: "Nuggets vegetariane (5 pz)", desc: "Croccanti, senza carne.", price: 6, tags: ["vegetariano"] }
            ]
          },
          {
            title: "Patatine",
            items: [
              { name: "Patate cheddar, bacon e salsa Mariel", desc: "La nostra firma.", price: 7, tags: ["signature"] },
              { name: "Patate criss-cut, cheddar e pulled pork", desc: "", price: 8 },
              { name: "Patate salsiccia e provola", desc: "", price: 7 },
              { name: "Patate würstel e provola", desc: "", price: 7 },
              { name: "Patate dolci", desc: "", price: 7, tags: ["vegetariano"] }
            ]
          },
          {
            title: "Contorni",
            items: [
              { name: "Patate fritte", desc: "", price: 5, tags: ["vegetariano"] },
              { name: "Patate al forno", desc: "", price: 5, tags: ["vegetariano"] },
              { name: "Verdure grigliate", desc: "", price: 5, tags: ["vegetariano"] },
              { name: "Peperoni", desc: "", price: 5, tags: ["vegetariano"] },
              { name: "Melanzane a funghetto", desc: "", price: 5, tags: ["vegetariano"] }
            ]
          }
        ]
      },

      /* ====== BUN ====== */
      {
        id: "bun", label: "Bun",
        lists: [
          {
            title: "I nostri Bun", note: "Bun di patate fatto in casa.",
            items: [
              { name: "Bun Naples", desc: "Black Angus, friarielli, crema di friarielli, provola e hot honey.", price: 12, tags: ["signature"] },
              { name: "Bun Mariel", desc: "Black Angus, cheddar, bacon, insalata, pomodoro e Mariel mayo.", price: 12, tags: ["signature"] },
              { name: "Bun Mushrooms", desc: "Black Angus, porcini, burro, basilico, truffle mayo, provola e uovo fritto.", price: 14 },
              { name: "Bun Pulled", desc: "Pulled pork, patate dolci, provola, cipolla fritta e BBQ mayo.", price: 12 },
              { name: "Bun Chicken", desc: "Cotoletta di pollo panata, melanzane, provola e basil-parmesan mayo.", price: 12 },
              { name: "Bun Veggami", desc: "Burger vegetariano con friarielli e provola.", price: 12, tags: ["vegetariano"] }
            ]
          }
        ]
      },

      /* ====== PAN DE CRISTAL ====== */
      {
        id: "cristal", label: "Pan de Cristal",
        lists: [
          {
            title: "Pan de Cristal", note: "Pane croccante, cotture lente.",
            items: [
              { name: "Cristal Pork", desc: "Porchetta, parmigiana bianca di melanzane, provola e patate al forno.", price: 14, tags: ["signature"] },
              { name: "Cristal Ragù", desc: "Manzo al ragù napoletano, friarielli, scaglie di grana e ragù mayo.", price: 15, tags: ["signature"] },
              { name: "Cristal Genovese", desc: "Manzo alla genovese, cipolla caramellata fritta, provolone e basil-parmesan mayo.", price: 15 },
              { name: "Cristal Carbo", desc: "Black Angus, crema di carbonara e guanciale croccante.", price: 14 },
              { name: "Cristal Steak", desc: "Cheesesteak con peperoni, provola, patatine e Mariel mayo.", price: 13 },
              { name: "Cristal Parmi", desc: "Polpette fritte, parmigiana di melanzane, provola e basil-parmesan mayo.", price: 13 }
            ]
          }
        ]
      },

      /* ====== CARNE ====== */
      {
        id: "carne", label: "Carne",
        lists: [
          {
            title: "Dalla griglia", note: "Serviti con verdure grigliate e patate doppia cottura.",
            items: [
              { name: "Filetto di Prussiana (300 g)", desc: "Taglio pregiato alla griglia.", price: 30, tags: ["signature"] },
              { name: "Picanha (300 g)", desc: "Alla griglia.", price: 30 },
              { name: "Tagliata di manzo (300 g)", desc: "Rucola, scaglie di parmigiano e pomodorini.", price: 26 }
            ]
          }
        ]
      },

      /* ====== DOLCI ====== */
      {
        id: "dolci", label: "Dolci",
        lists: [
          {
            title: "Dolci",
            items: [
              { name: "Pan de Cristal con Nutella", desc: "Il più richiesto.", price: 6, tags: ["signature"] },
              { name: "Bun con Nutella", desc: "", price: 6 },
              { name: "Cheesecake", desc: "", price: 6 },
              { name: "Tiramisù", desc: "", price: 6 },
              { name: "Brownie al caramello", desc: "", price: 6 },
              { name: "Pan di Stelle", desc: "", price: 6 }
            ]
          }
        ]
      },

      /* ====== DRINK ====== */
      {
        id: "drink", label: "Drink",
        lists: [
          {
            // [ASSUNZIONE] Lista cocktail NON presente su TheFork: nomi e prezzi
            // qui sotto sono una proposta tipica per cocktail bar in Campania.
            // >>> SOSTITUISCI con la carta reale di Mariel (nomi, ingredienti, prezzi). <<<
            title: "Cocktail", note: "Aperitivo 2×1 lun–gio, 18–20.",
            items: [
              { name: "Mariel Spritz", desc: "La nostra versione della casa.", price: 7, tags: ["signature"] },
              { name: "Aperol / Campari Spritz", desc: "Prosecco, soda, scorza d'arancia.", price: 6 },
              { name: "Negroni", desc: "Gin, bitter, vermouth rosso.", price: 8 },
              { name: "Americano", desc: "Bitter, vermouth rosso, soda.", price: 6 },
              { name: "Moscow Mule", desc: "Vodka, lime, ginger beer.", price: 8 },
              { name: "Gin Tonic", desc: "Gin a scelta e tonica.", price: 8 },
              { name: "Crodino", desc: "Analcolico.", price: 5, tags: ["analcolico"] }
            ]
          },
          {
            // [ASSUNZIONE] Birre non elencate su TheFork: inserisci spine/bottiglie reali.
            title: "Birre", note: "Chiedi le spine del momento.",
            items: [
              { name: "Birra alla spina — piccola", desc: "", price: 4 },
              { name: "Birra alla spina — media", desc: "", price: 6 },
              { name: "Birra in bottiglia", desc: "Selezione del momento.", price: 5 }
            ]
          }
        ]
      },

      /* ====== VINI ====== */
      {
        id: "vini", label: "Vini",
        lists: [
          {
            title: "Bianchi", note: "Al calice.",
            items: [
              { name: "Falanghina", desc: "", price: 6 },
              { name: "Chardonnay", desc: "", price: 6 }
            ]
          },
          {
            title: "Rossi", note: "Al calice.",
            items: [
              { name: "Primitivo", desc: "", price: 6 },
              { name: "Aglianico Primitivo", desc: "", price: 6 }
            ]
          },
          {
            title: "Rosati",
            items: [
              { name: "Cantalici Petali Rosè", desc: "", price: 6 }
            ]
          },
          {
            title: "Bollicine al calice",
            items: [
              { name: "Franciacorta Brut", desc: "", price: 10 },
              { name: "Valdobbiadene Rosè", desc: "", price: 8 },
              { name: "Valdobbiadene", desc: "", price: 6 }
            ]
          }
        ]
      },

      /* ====== BEVANDE & AMARI ====== */
      {
        id: "bevande", label: "Bevande",
        lists: [
          {
            title: "Soft drink", note: "Tutti 3 €.",
            items: [
              { name: "Coca Cola", desc: "", price: 3, tags: ["analcolico"] },
              { name: "Coca Cola Zero", desc: "", price: 3, tags: ["analcolico"] },
              { name: "Fanta", desc: "", price: 3, tags: ["analcolico"] },
              { name: "Sprite", desc: "", price: 3, tags: ["analcolico"] },
              { name: "Lemon Soda", desc: "", price: 3, tags: ["analcolico"] },
              { name: "Chinotto", desc: "", price: 3, tags: ["analcolico"] },
              { name: "Tassoni", desc: "", price: 3, tags: ["analcolico"] },
              { name: "Crodino", desc: "", price: 3, tags: ["analcolico"] },
              { name: "Bitter bianco / rosso", desc: "", price: 3, tags: ["analcolico"] },
              { name: "Schweppes (tonica, lemon, ginger beer, pompelmo)", desc: "", price: 3, tags: ["analcolico"] }
            ]
          },
          {
            title: "Amari, liquori & distillati", note: "Tutti 5 €.",
            items: [
              { name: "Vecchio Amaro del Capo", desc: "", price: 5 },
              { name: "Montenegro", desc: "", price: 5 },
              { name: "Fernet-Branca", desc: "", price: 5 },
              { name: "Jägermeister", desc: "", price: 5 },
              { name: "Limoncello / Meloncello", desc: "", price: 5 },
              { name: "Sambuca", desc: "", price: 5 },
              { name: "Baileys", desc: "", price: 5 },
              { name: "Jefferson", desc: "", price: 5 },
              { name: "Passito di Pantelleria", desc: "", price: 5 },
              { name: "Grappa 903 (bianca / barrique)", desc: "", price: 5 },
              { name: "Tequila aromatizzata (cocco, fragola, mango, caffè)", desc: "", price: 5 }
            ]
          }
        ]
      }

    ]
  }
};

// Esporta per uso diretto nel browser
window.MARIEL = MARIEL;
