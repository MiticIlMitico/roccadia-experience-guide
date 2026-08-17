import { Spot, FullDayPlan, SelectedPhoto } from '../types';

export const TENUTA_INFO = {
  name: "Tenuta di Roccadia",
  town: "Carlentini (SR)",
  fullAddress: "Contrada Roccadia, 96013 Carlentini (SR), Sicilia",
  coordinates: "37.2831, 15.0142",
  history: "Antico monastero cistercense fondato nel 1070 d.C. dal Conte Ruggero d'Altavilla, intriso di storia e devozione alla Madonna di Roccadia.",
  extension: "14 Ettari di agrumeti biologici, sentieri botanici e vista Etna",
  phone: "+39 095 990142",
  website: "https://www.roccadia.com",
};

export const SELECTED_PHOTOS: SelectedPhoto[] = [
  {
    id: "photo_1",
    url: "/photos/selected_1.jpg",
    caption: "Spazi aperti e quiete tra le colline della Tenuta di Roccadia",
    tag: "Tenuta"
  },
  {
    id: "photo_2",
    url: "/photos/selected_2.jpg",
    caption: "Scorcio autentico della vita in agriturismo a Carlentini",
    tag: "Atmosfera"
  },
  {
    id: "photo_3",
    url: "/photos/selected_3.jpg",
    caption: "La campagna siciliana e la vegetazione rigogliosa",
    tag: "Natura"
  },
  {
    id: "photo_4",
    url: "/photos/selected_4.jpg",
    caption: "Angoli di relax immersi negli agrumeti secolari",
    tag: "Relax"
  },
  {
    id: "photo_5",
    url: "/photos/selected_5.jpg",
    caption: "Momenti di serenità e panorama rurale",
    tag: "Panorama"
  },
  {
    id: "photo_6",
    url: "/photos/selected_6.jpg",
    caption: "Architettura rurale e dettagli della struttura storica",
    tag: "Struttura"
  },
  {
    id: "photo_7",
    url: "/photos/selected_7.jpg",
    caption: "Vista e tramonto sulle colline di Carlentini",
    tag: "Tramonto"
  }
];

export const ALL_SPOTS: Spot[] = [
  // --- IN TENUTA (0 KM) ---
  {
    id: "tiro-carabina-calcetto",
    title: "Tiro con la Carabina & Campo da Calcetto",
    subtitle: "Attività sportive all'aperto nella tenuta",
    category: "in_tenuta",
    type: "tenuta_sport",
    timeSlot: ["giorno", "tutto_il_giorno"],
    distanceKm: 0,
    driveTimeMinutes: 0,
    town: "Carlentini (In Tenuta)",
    description: "Impianto sportivo dedicato al tiro al bersaglio con carabina ad aria compressa in totale sicurezza, affiancato da un campo da calcio a 5 in erba per sfide pomeridiane tra amici e famiglia.",
    mustDoOrEat: [
      "Tiro a bersaglio di precisione con carabina",
      "Partita a calcetto al calar del sole",
      "Attrezzature fornite in loco"
    ],
    recommendedVenueOrDish: "Area Sportiva Roccadia - Richiedi in Reception",
    photoUrl: "/photos/selected_1.jpg",
    practicalTips: "Attività ideale nelle ore mattutine o nel tardo pomeriggio (dalle 17:00). Prenotabile direttamente al banco accoglienza.",
    googleMapsQuery: "Agriturismo+Roccadia+Carlentini",
    hasCarRequired: false,
    featured: true
  },
  {
    id: "maneggio-cavalli",
    title: "Maneggio & Passeggiate a Cavallo",
    subtitle: "Escursioni a cavallo guidate tra 14 ettari di agrumeti",
    category: "in_tenuta",
    type: "tenuta_sport",
    timeSlot: ["giorno", "tramonto"],
    distanceKm: 0,
    driveTimeMinutes: 0,
    town: "Carlentini (In Tenuta)",
    description: "Sali in sella insieme agli istruttori della tenuta per percorrere i sentieri botanici all'ombra degli aranci e limoni biologici, con vista che si apre fino all'Etna.",
    mustDoOrEat: [
      "Passeggiata guidata adatta anche a principianti",
      "Sentieri botanici panoramici",
      "Briefing iniziale e cura dei cavalli"
    ],
    recommendedVenueOrDish: "Maneggio interno Roccadia",
    photoUrl: "/photos/selected_2.jpg",
    practicalTips: "Indossa pantaloni lunghi comodi e scarpe chiuse da ginnastica. Prenota con mezza giornata di anticipo.",
    googleMapsQuery: "Agriturismo+Roccadia+Carlentini",
    hasCarRequired: false,
    featured: true
  },
  {
    id: "piscine-solarium-spa",
    title: "3 Piscine Panoramiche & Idromassaggio",
    subtitle: "Relax assoluto con solarium affacciato sull'Etna",
    category: "in_tenuta",
    type: "tenuta_sport",
    timeSlot: ["giorno", "tutto_il_giorno"],
    distanceKm: 0,
    driveTimeMinutes: 0,
    town: "Carlentini (In Tenuta)",
    description: "Tre specchi d'acqua esterni con solarium attrezzato per rigenerarsi durante le ore calde della giornata. Per le Suite, vasche idromassaggio ad uso esclusivo.",
    mustDoOrEat: [
      "Bagno rinfrescante vista vulcano",
      "Lettini prendisole e cocktail a bordo vasca",
      "Idromassaggio riscaldato nelle Suite Comfort"
    ],
    recommendedVenueOrDish: "Area Piscine & Solarium Roccadia",
    photoUrl: "/photos/selected_3.jpg",
    practicalTips: "Le piscine sono attive da primavera ad autunno. Porta costume, telo e crema solare.",
    googleMapsQuery: "Agriturismo+Roccadia+Carlentini",
    hasCarRequired: false,
    featured: true
  },
  {
    id: "fattoria-laboratori-bio",
    title: "Fattoria Didattica & Laboratori Artigianali",
    subtitle: "Animali, grano antico, aloe vera e spremiture fresche",
    category: "in_tenuta",
    type: "cultura_natura",
    timeSlot: ["giorno"],
    distanceKm: 0,
    driveTimeMinutes: 0,
    town: "Carlentini (In Tenuta)",
    description: "Percorso esperienziale tra bovini, suini e animali da cortile. Laboratori stagionali di panificazione con farine Timilia e Russello, estrazione di aloe vera bio e spremute d'arancia appena colta.",
    mustDoOrEat: [
      "Interazione guidata con gli animali della fattoria",
      "Laboratorio del pane cotto nel forno a legna",
      "Estrazione gel fresco di Aloe Vera per la pelle"
    ],
    recommendedVenueOrDish: "Fattoria e Laboratori Didattici Roccadia",
    photoUrl: "/photos/selected_4.jpg",
    practicalTips: "Ideale la mattina dalle 10:00 alle 12:30. Esperienza consigliata per tutti.",
    googleMapsQuery: "Agriturismo+Roccadia+Carlentini",
    hasCarRequired: false,
    featured: true
  },
  {
    id: "ristorante-roccadia",
    title: "Ristorante Roccadia (141 Coperti) & Bottega",
    subtitle: "Cucina a km zero, grigliate genuine e vendita Olio EVO",
    category: "in_tenuta",
    type: "ristoranti_aperitivi",
    timeSlot: ["giorno", "sera"],
    distanceKm: 0,
    driveTimeMinutes: 0,
    town: "Carlentini (In Tenuta)",
    description: "Il ristorante dell'agriturismo propone i piatti tipici della tradizione contadina siciliana con carni dei propri allevamenti, ortaggi del feudo e olio d'oliva bio. Nella bottega trovi miele di zagara e conserve.",
    mustDoOrEat: [
      "Antipasto caldo della casa con formaggi iblei e conserve",
      "Pasta fresca con ragù contadino o grani antichi",
      "Grigliata mista di carne locale",
      "Olio Extravergine d'Oliva Roccadia & Miele di Zagara"
    ],
    recommendedVenueOrDish: "Ristorante Tenuta di Roccadia",
    photoUrl: "/photos/selected_5.jpg",
    practicalTips: "Tavoli riservabili in reception per pranzo o cena. Aperto tutti i giorni.",
    priceLevel: "€€",
    googleMapsQuery: "Agriturismo+Roccadia+Carlentini",
    hasCarRequired: false,
    featured: true
  },

  // --- BRUCOLI & COSTA (20 KM / 20-25 MIN) ---
  {
    id: "brucoli-gommoni-calette",
    title: "Tour in Gommone & Calette di Brucoli",
    subtitle: "Baia di Arcile, Scoglio della Tartaruga & Grotte Marine",
    category: "entro_30_min",
    type: "mare_calette",
    timeSlot: ["giorno", "tramonto"],
    distanceKm: 20,
    driveTimeMinutes: 22,
    town: "Brucoli (Augusta)",
    description: "Noleggia un gommone (anche senza patente 40cv) o partecipa a un tour guidato dal porto canale di Brucoli. Raggiungi la splendida Baia di Arcile, lo Scoglio della Tartaruga, le Grotte del Saraceno e il Faro di Santa Croce per fare snorkeling in acque trasparenti.",
    mustDoOrEat: [
      "Noleggio gommone 40cv senza patente a Marina di Brucoli",
      "Tuffo nelle acque turchesi della Baia di Arcile",
      "Snorkeling alle Grotte Marine e al Faro di Santa Croce",
      "Aperitivo in barca al largo al tramonto"
    ],
    recommendedVenueOrDish: "Marina di Brucoli / Nautica Glem / Easy Boats",
    practicalTips: "Noleggio mezza giornata (09:00 - 13:30 oppure 14:00 - 18:30). Prenota con anticipo in alta stagione.",
    priceLevel: "€€€",
    googleMapsQuery: "Porto+Canale+Brucoli+Augusta",
    hasCarRequired: true,
    featured: true
  },
  {
    id: "brucoli-aperitivo-sudcafe",
    title: "Aperitivo al Tramonto: SUDcafè & Vita Brucoli",
    subtitle: "Cocktail curati e aperifish di fronte al mare",
    category: "entro_30_min",
    type: "ristoranti_aperitivi",
    timeSlot: ["tramonto", "sera"],
    distanceKm: 20,
    driveTimeMinutes: 24,
    town: "Brucoli (Augusta)",
    description: "I punti di riferimento più gettonati della costa siracusana per l'aperitivo serale. Goditi il sole che scende dietro il fiordo e il Castello Aragonese con un calice di vino Etna DOC e fritturine di paranza a pelo d'acqua.",
    mustDoOrEat: [
      "Aperi-Fish al SUDcafè con fritturina di paranza e calice di Catarratto",
      "Cocktail d'autore al tramonto da Vita Brucoli con vista piscina/baia",
      "Spritz siciliano con agrumi locali al Pontile"
    ],
    recommendedVenueOrDish: "SUDcafè Brucoli / Vita Brucoli / Al Pontile",
    practicalTips: "Arriva tra le 19:00 e le 19:30 per trovare comodamente parcheggio al porto e prendere i tavoli migliori fronte mare.",
    priceLevel: "€€",
    googleMapsQuery: "SUDcafe+Brucoli",
    hasCarRequired: true,
    featured: true
  },
  {
    id: "brucoli-ristoranti-pesce",
    title: "Cena di Pesce: I Rizzari & Ristorante Alcastello",
    subtitle: "Alta cucina marinara e crudi di pesce nel porto canale",
    category: "entro_30_min",
    type: "ristoranti_aperitivi",
    timeSlot: ["sera"],
    distanceKm: 20,
    driveTimeMinutes: 25,
    town: "Brucoli (Augusta)",
    description: "Cene memorabili a base di pescato freschissimo: i celebri spaghetti ai ricci di mare e tartare di tonno da 'I Rizzari', o piatti gourmet raffinati con vista sulle mura illuminate del Castello Aragonese da 'Alcastello'.",
    mustDoOrEat: [
      "Spaghetti ai Ricci di Mare e Crudi di Gambero Rosso (I Rizzari)",
      "Pescato del giorno al sale o all'acqua pazza (Alcastello)",
      "Vini vulcanici bianchi dell'Etna DOC (Carricante)"
    ],
    recommendedVenueOrDish: "Ristorante I Rizzari / Ristorante Alcastello Brucoli",
    practicalTips: "Prenota il tavolo almeno 1 giorno prima, soprattutto nel fine settimana.",
    priceLevel: "€€€",
    googleMapsQuery: "Ristorante+I+Rizzari+Brucoli",
    hasCarRequired: true,
    featured: true
  },

  // --- AGNONE BAGNI (16 KM / 18 MIN) ---
  {
    id: "agnone-bagni-spiaggia",
    title: "Spiaggia di Agnone Bagni con Vista Etna",
    subtitle: "Litorale sabbioso dorato, brezza marina e relax",
    category: "entro_30_min",
    type: "mare_calette",
    timeSlot: ["giorno", "tramonto"],
    distanceKm: 16,
    driveTimeMinutes: 18,
    town: "Agnone Bagni (Augusta)",
    description: "Una lunga spiaggia di sabbia dorata che offre una delle viste più spettacolari di tutta la Sicilia: l'Etna maestosa che si erge direttamente alle spalle del Golfo di Catania. Perfetta per una mattinata di nuoto o per passeggiate al tramonto.",
    mustDoOrEat: [
      "Bagno in mare al mattino con acqua calma e limpida",
      "Fotografia iconica dell'Etna vista dalla spiaggia",
      "Passeggiata sulla battigia fino alla scogliera"
    ],
    recommendedVenueOrDish: "Lungomare Agnone Bagni",
    practicalTips: "Spiaggia sia libera sia con lidi attrezzati. Facile parcheggio sul lungomare.",
    googleMapsQuery: "Spiaggia+Agnone+Bagni",
    hasCarRequired: true,
    featured: true
  },
  {
    id: "agnone-bagni-il-triangolo",
    title: "Ristorante Il Triangolo & Pane Condito Agnone",
    subtitle: "Pranzo o cena sul mare con terrazza panoramica",
    category: "entro_30_min",
    type: "ristoranti_aperitivi",
    timeSlot: ["giorno", "sera"],
    distanceKm: 16,
    driveTimeMinutes: 18,
    town: "Agnone Bagni",
    description: "Una storica istituzione della costa: 'Il Triangolo' offre una terrazza a picco sulla spiaggia con piatti di pesce fresco e pizze cotte a legna. Per uno spuntino veloce e squisito, il 'Pane Condito Agnone Bagni' è imperdibile.",
    mustDoOrEat: [
      "Linguine allo scoglio e fritto misto di paranza (Il Triangolo)",
      "Pane Cunzato caldo con olio, primosale, acciughe e origano",
      "Pizza estiva sulla terrazza vista mare serale"
    ],
    recommendedVenueOrDish: "Ristorante Il Triangolo / Pane Condito Agnone Bagni",
    practicalTips: "Ideale per un pranzo estivo vista mare dopo il bagno in spiaggia.",
    priceLevel: "€€",
    googleMapsQuery: "Il+Triangolo+Ristorante+Agnone+Bagni",
    hasCarRequired: true,
    featured: false
  },

  // --- LENTINI & CARLENTINI (8-12 KM / 10-15 MIN) ---
  {
    id: "lentini-colazione-navarria",
    title: "Pasticceria Navarria & Il Vero Pane di Lentini",
    subtitle: "Colazione con granita e cannoli + forni a pietra",
    category: "entro_15_min",
    type: "ristoranti_aperitivi",
    timeSlot: ["giorno"],
    distanceKm: 8,
    driveTimeMinutes: 12,
    town: "Lentini (SR)",
    description: "Inizia la giornata alla celebre Pasticceria Navarria con la granita siciliana artigianale (mandorla o pistacchio) con brioscia col tuppo e cannoli caldi. Fai tappa in uno dei forni storici per comprare il famoso 'Pane di Lentini' a forma di S con semi di sesamo.",
    mustDoOrEat: [
      "Granita di mandorla d'Avola con panna e brioscia calda (Navarria)",
      "Cannolo croccante farcito al momento con ricotta di pecora",
      "Pagnotta di Pane di Lentini PAT cotta su pietra"
    ],
    recommendedVenueOrDish: "Pasticceria Navarria - Via Garibaldi, Lentini",
    practicalTips: "Visita la mattina tra le 08:30 e le 11:00 per trovare dolci e pane appena sfornati.",
    priceLevel: "€",
    googleMapsQuery: "Pasticceria+Navarria+Lentini",
    hasCarRequired: true,
    featured: true
  },
  {
    id: "lentini-parco-archeologico-museo",
    title: "Parco Archeologico Leontinoi & Museo Regionale",
    subtitle: "Origini greche, fortificazioni e la Chiesa Rupestre",
    category: "entro_15_min",
    type: "cultura_natura",
    timeSlot: ["giorno"],
    distanceKm: 9,
    driveTimeMinutes: 14,
    town: "Lentini e Carlentini",
    description: "L'antica colonia calcidese di Leontinoi (fondata nel 729 a.C.): visita i resti delle mura difensive e della porta Sud al Colle San Mauro, il Museo Archeologico e la suggestiva Chiesa Rupestre del Crocifisso con affreschi bizantini.",
    mustDoOrEat: [
      "Visita al Parco Archeologico di Leontinoi",
      "Reperti e vasi greci al Museo Archeologico Regionale",
      "Affreschi medievali della Chiesa Rupestre del Crocifisso"
    ],
    recommendedVenueOrDish: "Museo Archeologico di Lentini (Piazza Bellini)",
    practicalTips: "Ottima attività culturale di mezza giornata al mattino, prima del pranzo.",
    priceLevel: "€",
    googleMapsQuery: "Museo+Archeologico+Regionale+di+Lentini",
    hasCarRequired: true,
    featured: false
  },
  {
    id: "lago-biviere-lentini",
    title: "Riserva Naturale del Lago Biviere",
    subtitle: "Oasi ecologica di quiete, passeggiate e birdwatching",
    category: "entro_15_min",
    type: "cultura_natura",
    timeSlot: ["giorno", "tramonto"],
    distanceKm: 12,
    driveTimeMinutes: 16,
    town: "Lentini",
    description: "Il più grande bacino idrico della Sicilia orientale, celebrato anche da Giovanni Verga. Un paradiso per l'avifauna acquatica dove osservare aironi cenerini, fenicotteri rosa e anatre selvatiche immersi nella macchia mediterranea.",
    mustDoOrEat: [
      "Birdwatching con binocolo o fotocamera",
      "Passeggiata naturalistica lungo i sentieri del bacino",
      "Tramonto suggestivo con i riflessi dell'acqua"
    ],
    recommendedVenueOrDish: "Oasi Naturale Lago Biviere",
    practicalTips: "Porta scarpe comode e antizanzare per le ore serali.",
    googleMapsQuery: "Lago+di+Lentini+Biviere",
    hasCarRequired: true,
    featured: false
  },
  {
    id: "carlentini-da-paolo-mulino",
    title: "Ristorante Da Paolo al Nuovo Mulino",
    subtitle: "Trattoria marinara rinomata e sapori del territorio",
    category: "entro_15_min",
    type: "ristoranti_aperitivi",
    timeSlot: ["giorno", "sera"],
    distanceKm: 7,
    driveTimeMinutes: 10,
    town: "Carlentini",
    description: "Se vuoi rimanere vicinissimo alla tenuta per una cena completa, 'Da Paolo al Nuovo Mulino' è un punto di riferimento storico a Carlentini per portate generose di pesce fresco, primi sontuosi e ottimi antipasti siciliani.",
    mustDoOrEat: [
      "Gran antipasto misto di mare e terra",
      "Cavatelli o paccheri alla marinara",
      "Frittura mista di calamari e gamberi"
    ],
    recommendedVenueOrDish: "Ristorante Da Paolo Al Nuovo Mulino, Carlentini",
    practicalTips: "A soli 10 minuti di auto dalla Tenuta di Roccadia. Ottimo per una cena informale senza fare troppa strada.",
    priceLevel: "€€",
    googleMapsQuery: "Ristorante+Da+Paolo+Al+Nuovo+Mulino+Carlentini",
    hasCarRequired: true,
    featured: false
  },

  // --- SORTINO & PANTALICA (28 KM / 30-35 MIN) ---
  {
    id: "pantalica-bagno-anapo",
    title: "Necropoli di Pantalica & Bagno nel Fiume Anapo",
    subtitle: "Archeo-trekking UNESCO e pozze d'acqua cristallina",
    category: "entro_30_min",
    type: "cultura_natura",
    timeSlot: ["giorno", "tutto_il_giorno"],
    distanceKm: 28,
    driveTimeMinutes: 32,
    town: "Sortino / Ferla (Pantalica)",
    description: "Un canyon calcareo monumentale con 5.000 tombe rupestri scavate a picco. Cammina lungo il tracciato della vecchia ferrovia e scendi nelle pozze naturali del fiume Anapo per un bagno d'acqua dolce rinfrescante sotto il sole estivo.",
    mustDoOrEat: [
      "Bagno nelle pozze fresche del torrente Anapo",
      "Passeggiata attraverso le gallerie della dismessa ferrovia",
      "Visita delle tombe a grotticella dell'età del bronzo"
    ],
    recommendedVenueOrDish: "Varco Sortino (Ingresso Riserva Naturale Valle Anapo)",
    practicalTips: "Porta scarpe da trekking o ginnastica con grip, costume sotto i vestiti, asciugamano e almeno 1.5L d'acqua a testa.",
    googleMapsQuery: "Riserva+Naturale+Orientata+Pantalica+Sortino",
    hasCarRequired: true,
    featured: true
  },
  {
    id: "sortino-pizzolo-cena",
    title: "I Famosi Pizzoli di Sortino (Cantunera & Tavernetta)",
    subtitle: "La vera focaccia croccante ripiena cotta a legna",
    category: "entro_30_min",
    type: "ristoranti_aperitivi",
    timeSlot: ["sera"],
    distanceKm: 28,
    driveTimeMinutes: 32,
    town: "Sortino (SR)",
    description: "Sortino è la patria del 'Pizzolo': una focaccia speciale dorata e croccante, chiusa a sandwich e farcita con ingredienti tipici (salsiccia, friarelli, funghi, formaggi) o nella versione dolce al miele di timo e pistacchio.",
    mustDoOrEat: [
      "Pizzolo tradizionale 'Cacio e Pepe' con salsiccia di Sortino",
      "Pizzolo ai Funghi porcini, provola affumicata e speck",
      "Pizzolo dolce ripieno di crema di pistacchio o miele di timo ibleo"
    ],
    recommendedVenueOrDish: "Pizzoleria Cantunera / Pizzeria La Tavernetta Sortino",
    practicalTips: "Tappa perfetta per cena dopo l'escursione pomeridiana a Pantalica.",
    priceLevel: "€€",
    googleMapsQuery: "Pizzoleria+Cantunera+Sortino",
    hasCarRequired: true,
    featured: true
  }
];

export const FULL_DAY_PLANS: FullDayPlan[] = [
  {
    id: "piano-tenuta-brucoli",
    name: "Piano 1: 'Giorno in Tenuta & Serata a Brucoli'",
    tagline: "Sport, cavalli, tiro carabina e piscina di giorno -> Aperitivo sul fiordo e pesce la sera",
    targetVibe: "Relax, Sport & Vita Notturna al Mare",
    totalKmEstimate: 20,
    badge: "Consigliato Giorno 1",
    slots: [
      {
        period: "Mattina (09:00 - 13:00)",
        title: "Tiro con la Carabina, Fattoria Didattica & Maneggio",
        spotName: "Tenuta di Roccadia",
        townAndDistance: "In Struttura (0 km)",
        description: "Inizia con la visita orientativa della tenuta, incontro con gli animali e sessione al bersaglio di tiro con la carabina ad aria compressa, seguito da una passeggiata a cavallo tra gli agrumeti.",
        whatToOrderOrDo: "Chiedi in reception l'attrezzatura per il tiro e prenota il cavallo per le 11:30.",
        photoUrl: "/photos/selected_1.jpg",
        mapsQuery: "Agriturismo+Roccadia+Carlentini"
      },
      {
        period: "Pranzo (13:00 - 15:00)",
        title: "Pranzo Contadino a Km Zero in Veranda",
        spotName: "Ristorante Roccadia",
        townAndDistance: "In Struttura (0 km)",
        description: "Assapora gli antipasti tipici con formaggi iblei, olive del feudo, pasta fresca con grani antichi e grigliata mista.",
        whatToOrderOrDo: "Menu del giorno con calice di vino locale e cannolo finale.",
        photoUrl: "/photos/selected_5.jpg",
        mapsQuery: "Agriturismo+Roccadia+Carlentini"
      },
      {
        period: "Pomeriggio (15:30 - 18:30)",
        title: "Relax alle Piscine Panoramiche & Calcetto",
        spotName: "Solarium & Piscine Roccadia",
        townAndDistance: "In Struttura (0 km)",
        description: "Pomeriggio al sole con lettini prendisole, bagni rinfrescanti nelle 3 piscine esterne con vista Etna o partita a calcetto.",
        whatToOrderOrDo: "Costume, telo mare e drink rinfrescante a bordo piscina.",
        photoUrl: "/photos/selected_3.jpg",
        mapsQuery: "Agriturismo+Roccadia+Carlentini"
      },
      {
        period: "Aperitivo / Tramonto (19:00 - 20:30)",
        title: "Aperifish al Tramonto sul Fiordo",
        spotName: "SUDcafè / Vita Brucoli",
        townAndDistance: "Brucoli (20 km - 24 min)",
        description: "Breve tragitto in auto fino al borgo marinaro di Brucoli. Siediti a pelo d'acqua per ammirare il tramonto sul Castello Aragonese.",
        whatToOrderOrDo: "Aperi-fish con frittura di paranza e calice di vino bianco dell'Etna DOC.",
        mapsQuery: "SUDcafe+Brucoli"
      },
      {
        period: "Cena & Serata (20:30 - 23:30)",
        title: "Cena di Pesce Fresco nel Borgo dei Pescatori",
        spotName: "Ristorante I Rizzari / Alcastello",
        townAndDistance: "Brucoli (Porto Canale)",
        description: "Cena sotto le stelle con pescato del giorno, crudi di mare o spaghetti ai ricci, e passeggiata rilassata lungo il molo.",
        whatToOrderOrDo: "Spaghetti ai ricci di mare o pescato al sale.",
        mapsQuery: "Ristorante+I+Rizzari+Brucoli"
      }
    ]
  },
  {
    id: "piano-calette-gommone",
    name: "Piano 2: 'Mare, Calette in Gommone & Scogliere'",
    tagline: "Navigazione tra Baia di Arcile e Faro di Santa Croce -> Pranzo e Aperitivo Marino",
    targetVibe: "Avventura Mare, Snorkeling & Gastronomia Costiera",
    totalKmEstimate: 22,
    badge: "Consigliato Giorno 2",
    slots: [
      {
        period: "Mattina (09:00 - 13:00)",
        title: "Noleggio Gommone & Snorkeling alla Baia di Arcile",
        spotName: "Porto Canale & Baia di Arcile",
        townAndDistance: "Brucoli (20 km - 22 min)",
        description: "Prendi un gommone 40cv senza patente alla marina di Brucoli. Naviga verso la magnifica Baia di Arcile (Scoglio della Tartaruga) e le Grotte Marine per tuffi in acque caraibiche.",
        whatToOrderOrDo: "Noleggio mezza giornata (09:00 - 13:00) con maschera e boccaglio per snorkeling.",
        mapsQuery: "Marina+di+Brucoli"
      },
      {
        period: "Pranzo (13:00 - 15:00)",
        title: "Pranzo al Porto con Spaghetti alle Vongole",
        spotName: "Trattorie del Porto di Brucoli",
        townAndDistance: "Brucoli Centro",
        description: "Rientra al porto e accomodati in una delle trattorie tipiche per gustare pasta alle vongole veraci o sauté di cozze appena sbarcato.",
        whatToOrderOrDo: "Spaghetti alle vongole o antipasto di mare caldo.",
        mapsQuery: "Brucoli+Augusta+Ristorante"
      },
      {
        period: "Pomeriggio (15:30 - 18:30)",
        title: "Relax Scogliera al Faro di Santa Croce o Rientro in SPA",
        spotName: "Faro di Santa Croce / Tenuta Roccadia",
        townAndDistance: "Augusta / Roccadia (15-20 min)",
        description: "Pomeriggio di tintarella sulle scogliere del Faro di Santa Croce oppure rientro alla Tenuta di Roccadia per un idromassaggio rigenerante.",
        whatToOrderOrDo: "Scarpe da scoglio per il faro o accesso idromassaggio in tenuta.",
        photoUrl: "/photos/selected_4.jpg",
        mapsQuery: "Faro+di+Santa+Croce+Augusta"
      },
      {
        period: "Aperitivo / Tramonto (19:00 - 20:30)",
        title: "Cocktail d'Autore con Musica Lounge",
        spotName: "Vita Brucoli / Al Pontile",
        townAndDistance: "Brucoli (20 km)",
        description: "Goditi l'ora d'oro dell'aperitivo con un cocktail rinfrescante mentre le luci del borgo si accendono sulle barchette dei pescatori.",
        whatToOrderOrDo: "Spritz all'arancia rossa o cocktail analcolico ai frutti esotici.",
        mapsQuery: "Vita+Brucoli"
      },
      {
        period: "Cena & Serata (20:30 - 23:30)",
        title: "Cena Gourmet a Bordo Fiordo",
        spotName: "Ristorante Alcastello",
        townAndDistance: "Brucoli",
        description: "Cena suggestiva a pochi metri dall'acqua con degustazione di vini e tartare di tonno rosso.",
        whatToOrderOrDo: "Grigliata mista di gamberoni e calamari con calice di vino bianco siciliano.",
        mapsQuery: "Ristorante+Alcastello+Brucoli"
      }
    ]
  },
  {
    id: "piano-spiaggia-agnone",
    name: "Piano 3: 'Spiaggia d'Oro con Vista Etna & Tradizione'",
    tagline: "Nuoto ad Agnone Bagni, colazione con granita e cannoli a Lentini, cena sul mare",
    targetVibe: "Gusto Tradizionale, Spiaggia & Tramonto",
    totalKmEstimate: 25,
    badge: "Easy & Gustoso",
    slots: [
      {
        period: "Mattina (09:00 - 13:00)",
        title: "Colazione da Navarria & Bagno ad Agnone Bagni",
        spotName: "Pasticceria Navarria -> Spiaggia Agnone",
        townAndDistance: "Lentini (8 km) -> Agnone (16 km)",
        description: "Inizia con la celebre granita con brioscia o cannolo alla Pasticceria Navarria a Lentini, poi dirigiti alla spiaggia sabbiosa di Agnone Bagni con vista sull'Etna.",
        whatToOrderOrDo: "Granita di mandorla con brioscia + mattinata di mare e sole sulla sabbia dorata.",
        mapsQuery: "Pasticceria+Navarria+Lentini"
      },
      {
        period: "Pranzo (13:00 - 15:00)",
        title: "Pranzo Panoramico sul Mare o Pane Cunzato",
        spotName: "Il Triangolo / Pane Condito Agnone",
        townAndDistance: "Agnone Bagni (Lungomare)",
        description: "Pranzo sulla terrazza aerea de 'Il Triangolo' gustando frittura di paranza oppure prendi un pane caldo condito artigianale.",
        whatToOrderOrDo: "Pane cunzato caldo con primosale, acciughe e origano, oppure impepata di cozze.",
        mapsQuery: "Il+Triangolo+Ristorante+Agnone+Bagni"
      },
      {
        period: "Pomeriggio (15:30 - 18:30)",
        title: "Rientro in Tenuta: Tiro Carabina & Passeggiata Giardino",
        spotName: "Tenuta di Roccadia",
        townAndDistance: "In Struttura (0 km)",
        description: "Rientro all'agriturismo per qualche ora di ombra e riposo tra gli agrumeti, prova di tiro a segno con la carabina e tuffo in piscina.",
        whatToOrderOrDo: "Relax pomeridiano e prova sportiva nel parco botanico.",
        photoUrl: "/photos/selected_6.jpg",
        mapsQuery: "Agriturismo+Roccadia+Carlentini"
      },
      {
        period: "Aperitivo / Tramonto (19:00 - 20:30)",
        title: "Tramonto tra le Colline di Carlentini",
        spotName: "Tenuta di Roccadia - Belvedere",
        townAndDistance: "In Struttura (0 km)",
        description: "Goditi i colori infuocati del tramonto che illuminano l'Etna e la piana di Catania direttamente dai punti panoramici del feudo.",
        whatToOrderOrDo: "Calice di Nerello Mascalese con tagliere di salumi locali.",
        photoUrl: "/photos/selected_7.jpg",
        mapsQuery: "Agriturismo+Roccadia+Carlentini"
      },
      {
        period: "Cena & Serata (20:30 - 23:30)",
        title: "Cena Tradizionale da Paolo al Nuovo Mulino",
        spotName: "Ristorante Da Paolo Al Nuovo Mulino",
        townAndDistance: "Carlentini (7 km - 10 min)",
        description: "Breve salto a Carlentini per una cena autentica e ricca in una delle trattorie più stimate del circondario.",
        whatToOrderOrDo: "Cavatelli alla marinara e pesce spada alla griglia.",
        mapsQuery: "Ristorante+Da+Paolo+Al+Nuovo+Mulino+Carlentini"
      }
    ]
  },
  {
    id: "piano-canyon-pantalica-sortino",
    name: "Piano 4: 'Archeo-Trekking nel Canyon & I Pizzoli di Sortino'",
    tagline: "Bagno nelle pozze del Fiume Anapo a Pantalica UNESCO e cena con i famosi Pizzoli a legna",
    targetVibe: "Natura Selvaggia, Fiumi d'Acqua Dolce & Street Food Ibleo",
    totalKmEstimate: 30,
    badge: "Avventura & Canyon",
    slots: [
      {
        period: "Mattina (09:00 - 13:00)",
        title: "Trekking a Pantalica & Bagno nel Fiume Anapo",
        spotName: "Riserva Naturale Valle dell'Anapo",
        townAndDistance: "Sortino (28 km - 32 min)",
        description: "Immergiti nel canyon calcareo patrimonio UNESCO. Percorri il sentiero pianeggiante della vecchia ferrovia e goditi un bagno rigenerante nelle pozze d'acqua dolce cristallina del torrente Anapo.",
        whatToOrderOrDo: "Scarpe con grip, costume, asciugamano e 1.5L d'acqua a persona.",
        mapsQuery: "Riserva+Naturale+Orientata+Pantalica+Sortino"
      },
      {
        period: "Pranzo (13:00 - 15:00)",
        title: "Picnic nel Canyon o Spuntino Tipico Ibleo",
        spotName: "Aree Sosta Valle dell'Anapo",
        townAndDistance: "Valle dell'Anapo",
        description: "Pranzo al sacco con pane di Lentini, formaggio pecorino e pomodori secchi all'ombra degli alberi di platano lungo il fiume.",
        whatToOrderOrDo: "Pane di Lentini farcito comprato prima di partire.",
        mapsQuery: "Riserva+Naturale+Orientata+Pantalica+Sortino"
      },
      {
        period: "Pomeriggio (15:30 - 18:30)",
        title: "Visita al Borgo Storico di Sortino & Rientro Roccadia",
        spotName: "Sortino Centro / Tenuta Roccadia",
        townAndDistance: "Sortino / Carlentini (25 min)",
        description: "Passeggiata nel centro barocco di Sortino (famoso per le sue chiese e il miele di timo) e rientro pomeridiano in tenuta per doccia e idromassaggio.",
        whatToOrderOrDo: "Acquista un vasetto di Miele di Timo dei Monti Iblei.",
        photoUrl: "/photos/selected_2.jpg",
        mapsQuery: "Sortino+Siracusa"
      },
      {
        period: "Aperitivo / Tramonto (19:00 - 20:30)",
        title: "Aperitivo con Vini IGT in Agriturismo",
        spotName: "Bottega Roccadia",
        townAndDistance: "In Struttura (0 km)",
        description: "Degustazione dell'Olio Extravergine d'Oliva e dei vini dell'azienda prima della cena serale.",
        whatToOrderOrDo: "Bruschette calde con Olio EVO appena franto.",
        photoUrl: "/photos/selected_5.jpg",
        mapsQuery: "Agriturismo+Roccadia+Carlentini"
      },
      {
        period: "Cena & Serata (20:30 - 23:30)",
        title: "Cena dei Pizzoli da Cantunera a Sortino",
        spotName: "Pizzoleria Cantunera / La Tavernetta",
        townAndDistance: "Sortino (28 km - 30 min)",
        description: "La vera gloria gastronomica locale: il Pizzolo di Sortino cotto nel forno a legna, croccantissimo all'esterno e morbidamente farcito all'interno.",
        whatToOrderOrDo: "Pizzolo classico salsiccia e verdure + Pizzolo dolce al pistacchio.",
        mapsQuery: "Pizzoleria+Cantunera+Sortino"
      }
    ]
  }
];
