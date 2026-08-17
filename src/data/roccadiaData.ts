import { Experience, DayItinerary, FlavorProduct } from '../types';

export const TENUTA_INFO = {
  name: "Tenuta di Roccadia",
  location: "Carlentini (SR), Sicilia",
  coordinates: "37.2831, 15.0142",
  history: "Fondata nel 1070 d.C. dal Conte Ruggero d'Altavilla come insediamento monastico cistercense, legata al culto della Madonna di Roccadia.",
  extension: "14 Ettari di agrumeti biologici, parco botanico e coltivazioni tropicali",
  panoramicView: "Vista panoramica sulla Piana di Catania, il Golfo di Augusta e la maestosa sagoma del Vulcano Etna",
  phone: "+39 095 990142",
  email: "info@roccadia.com",
  website: "https://www.roccadia.com",
  restaurantCapacity: 141,
  suites: 20
};

export const EXPERIENCES: Experience[] = [
  {
    id: "tiro-carabina-calcetto",
    title: "Tiro Sportivo con Carabina & Calcetto",
    subtitle: "Sfide all'aria aperta nel parco della tenuta",
    category: "in_tenuta",
    vibe: ["avventura", "relax"],
    timeOfDay: ["mattina", "pomeriggio"],
    distanceKm: 0,
    driveTimeMinutes: 0,
    locationName: "Area Sportiva Roccadia",
    description: "Metti alla prova la tua mira nell'impianto dedicato al tiro con la carabina ad aria compressa, allestito in totale sicurezza tra il verde dei colli, oppure organizza una partita tra amici nel campo da calcio a 5 in erba sintetica.",
    highlights: [
      "Impianto di tiro con carabina regolamentare assistito",
      "Campo da calcetto a 5 immerso nel verde",
      "Attrezzatura sportiva fornita dalla struttura"
    ],
    photoUrl: "/photos/roccadia_1.jpg",
    practicalTips: "Chiedi alla reception l'allestimento del campo o del bersaglio con circa 1 ora di preavviso.",
    requiresCar: false,
    recommendedGear: "Scarpe da ginnastica, abbigliamento comodo",
    bookingInfo: "Prenotabile in reception",
    googleMapsQuery: "Agriturismo+Roccadia+Carlentini",
    featured: true
  },
  {
    id: "fattoria-laboratori",
    title: "Fattoria Didattica & Laboratori Artigianali",
    subtitle: "Incontro con gli animali & antichi mestieri agricoli",
    category: "in_tenuta",
    vibe: ["relax", "cultura", "food"],
    timeOfDay: ["mattina", "pomeriggio"],
    distanceKm: 0,
    driveTimeMinutes: 0,
    locationName: "Fattoria & Laboratori Roccadia",
    description: "Un percorso immersivo tra allevamenti bovini, suini e da cortile. Partecipa ai laboratori stagionali di panificazione con farine di grani antichi siciliani (Timilia e Russello), estrazione manuale di aloe vera per cosmetica e spremitura di agrumi biologici.",
    highlights: [
      "Interazione diretta con maialini, vitelli e animali da cortile",
      "Laboratorio di pane tradizionale e focacce in forno a legna",
      "Estrazione del gel cosmetico puro di Aloe Vera bio",
      "Spremuta fresca negli agrumeti della tenuta"
    ],
    photoUrl: "/photos/roccadia_2.jpg",
    practicalTips: "Ottimo per le ore del mattino prima del caldo intenso. I laboratori variano in base alla stagione.",
    requiresCar: false,
    recommendedGear: "Abbigliamento informale da campagna, fotocamera",
    bookingInfo: "Attività svolte quotidianamente",
    googleMapsQuery: "Agriturismo+Roccadia+Carlentini",
    featured: true
  },
  {
    id: "piscine-spa-idromassaggio",
    title: "Piscine Panoramiche & SPA Private in Suite",
    subtitle: "Decompressione con vista Etna e Golfo di Augusta",
    category: "in_tenuta",
    vibe: ["relax"],
    timeOfDay: ["mattina", "pomeriggio"],
    distanceKm: 0,
    driveTimeMinutes: 0,
    locationName: "Solarium & SPA Roccadia",
    description: "Tre piscine all'aperto dotate di ampio solarium, incastonate tra palme e agrumeti. Per un relax esclusivo, le Suite riservano percorsi SPA e vasche idromassaggio private con vista aperta sulla piana e sul vulcano.",
    highlights: [
      "3 piscine all'aperto operative da Aprile ad Ottobre",
      "Solarium attrezzato con lettini ed ombrelloni",
      "Idromassaggio privato nelle Suite Comfort"
    ],
    photoUrl: "/photos/roccadia_3.jpg",
    practicalTips: "Il momento migliore per la piscina è tra le 11:00 e le 17:00, con servizio bar a bordo vasca.",
    requiresCar: false,
    recommendedGear: "Costume da bagno, telo mare, occhiali da sole",
    bookingInfo: "Accesso piscina incluso per gli ospiti",
    googleMapsQuery: "Agriturismo+Roccadia+Carlentini",
    featured: true
  },
  {
    id: "maneggio-equitazione",
    title: "Passeggiate a Cavallo tra gli Agrumeti",
    subtitle: "Escursioni guidate all'interno dei 14 ettari della tenuta",
    category: "in_tenuta",
    vibe: ["avventura", "relax"],
    timeOfDay: ["mattina", "pomeriggio"],
    distanceKm: 0,
    driveTimeMinutes: 0,
    locationName: "Maneggio Roccadia",
    description: "Sali in sella e lasciati guidare attraverso i sentieri botanici dell'agriturismo, accompagnati da istruttori esperti. Un modo suggestivo per esplorare le colline di Carlentini a ritmo lento.",
    highlights: [
      "Cavalli addestrati e mansueti adatti anche a principianti",
      "Sentieri d'ombra tra agrumi biologici e flora esotica",
      "Briefing iniziale e assistenza personalizzata"
    ],
    photoUrl: "/photos/roccadia_4.jpg",
    practicalTips: "È raccomandato indossare pantaloni lunghi e calzature chiuse.",
    requiresCar: false,
    recommendedGear: "Pantaloni lunghi comodi, scarpe chiuse/da ginnastica",
    bookingInfo: "Prenotazione consigliata al check-in",
    googleMapsQuery: "Agriturismo+Roccadia+Carlentini",
    featured: true
  },
  {
    id: "ristorante-shop-prodotti",
    title: "Cucina Tipica da 141 Coperti & Bottega dei Sapori",
    subtitle: "Dal campo alla tavola: eccellenze biologiche a km zero",
    category: "in_tenuta",
    vibe: ["food", "relax"],
    timeOfDay: ["mattina", "pomeriggio", "sera"],
    distanceKm: 0,
    driveTimeMinutes: 0,
    locationName: "Ristorante & Bottega Roccadia",
    description: "Una cucina genuina che rielabora la tradizione siciliana attingendo direttamente dall'orto e dagli allevamenti della tenuta. Nella bottega aziendale puoi acquistare l'Olio Extravergine d'Oliva, il miele biologico, conserve fatte in casa e vini locali.",
    highlights: [
      "Ristorante accogliente da 141 posti con veranda panoramica",
      "Menu stagionali con ingredienti freschissimi a km 0",
      "Degustazione d'Olio EVO, miele di zagara e vini IGT/DOC",
      "Bottega con confezioni regalo da portare a casa"
    ],
    photoUrl: "/photos/roccadia_5.jpg",
    practicalTips: "Non perdere il antipasto della casa con salumi, formaggi iblei e conserve calde.",
    requiresCar: false,
    recommendedGear: "Abbigliamento da cena o casual",
    bookingInfo: "Tavolo riservato per gli ospiti che soggiornano",
    googleMapsQuery: "Agriturismo+Roccadia+Carlentini",
    featured: true
  },
  {
    id: "brucoli-serata",
    title: "Brucoli: Aperitivo al Fiordo & Cena di Pesce",
    subtitle: "Borgo marinaro iconico per la vita notturna costiera",
    category: "nei_dintorni_vicini",
    vibe: ["food", "relax", "cultura"],
    timeOfDay: ["sera"],
    distanceKm: 20,
    driveTimeMinutes: 25,
    locationName: "Brucoli (Augusta)",
    description: "Antico borgo di pescatori sviluppato attorno a un fiordo naturale dominato dal Castello Aragonese del XV secolo. La destinazione ideale per un aperitivo al tramonto di fronte al mare e una cena raffinata a base di pescato del giorno abbinato a vini Etna DOC.",
    highlights: [
      "Vista mozzafiato sul fiordo e sul Castello Aragonese illuminato",
      "Aperitivi al tramonto sui lounge bar a pelo d'acqua",
      "Ristoranti di pesce fresco e crudi di mare di prim'ordine"
    ],
    photoUrl: "/photos/roccadia_6.jpg",
    practicalTips: "Arriva verso le 19:30 per parcheggiare agevolmente al porto e goderti l'ora d'oro del tramonto.",
    requiresCar: true,
    recommendedGear: "Abbigliamento serale / smart casual",
    googleMapsQuery: "Brucoli+Augusta+Siracusa",
    featured: true
  },
  {
    id: "pantalica-archeo-trekking",
    title: "Necropoli di Pantalica & Bagno nel Fiume Anapo",
    subtitle: "Sito UNESCO immerso nei canyon calcarei selvaggi",
    category: "nei_dintorni_vicini",
    vibe: ["avventura", "cultura", "relax"],
    timeOfDay: ["mattina", "pomeriggio"],
    distanceKm: 30,
    driveTimeMinutes: 40,
    locationName: "Riserva Naturale Pantalica & Valle dell'Anapo",
    description: "Una meraviglia dell'umanità UNESCO con oltre 5.000 tombe rupestri scavate nelle pareti verticali di roccia tra il XIII e VIII sec. a.C. Cammina lungo il tracciato pianeggiante della dismessa ferrovia e concediti un bagno rinfrescante nelle pozze cristalline del fiume Anapo.",
    highlights: [
      "Oltre 5.000 tombe a grotticella scavate a picco sul canyon",
      "Trekking pianeggiante attraverso gallerie e stazioni d'epoca",
      "Idrotrekking e bagno nelle pozze d'acqua dolce dell'Anapo",
      "Accesso strategico dai varchi di Sortino o Ferla"
    ],
    photoUrl: "/photos/roccadia_7.jpg",
    practicalTips: "Porta scarpe con buona aderenza, costume sotto i vestiti, asciugamano e almeno 1.5L d'acqua a persona.",
    requiresCar: true,
    recommendedGear: "Scarpe da trekking/ginnastica, costume, zaino con acqua e snack",
    googleMapsQuery: "Riserva+Naturale+Orientata+Pantalica+Valle+Anapo",
    featured: true
  },
  {
    id: "siracusa-ortigia-street-food",
    title: "Siracusa & Ortigia: Street Food & Giro in Barca",
    subtitle: "Il fascino barocco dell'isola, il Mercato e le grotte marine",
    category: "nei_dintorni_vicini",
    vibe: ["cultura", "food", "avventura"],
    timeOfDay: ["pomeriggio", "sera"],
    distanceKm: 35,
    driveTimeMinutes: 35,
    locationName: "Ortigia (Siracusa)",
    description: "Esplora il Parco Archeologico della Neapolis (Teatro Greco, Orecchio di Dionisio) e immergiti nel pittoresco Mercato del Pesce di Ortigia per assaggiare arancine, frutti di mare freschi, conserve di tonno e cannoli. Completa con una circumnavigazione dell'isola in barca verso le grotte del Plemmirio.",
    highlights: [
      "Neapolis con il suggestivo Orecchio di Dionisio e Teatro Greco",
      "Street Food Tour tra le bancarelle storiche del Mercato di Ortigia",
      "Piazza Duomo barocca e Fonte Aretusa",
      "Escursione in barca con sosta bagno/snorkeling alle grotte marine"
    ],
    photoUrl: "/photos/roccadia_8.jpg",
    practicalTips: "Parcheggia al Parcheggio Talete o al Molo Sant'Antonio all'ingresso di Ortigia.",
    requiresCar: true,
    recommendedGear: "Abbigliamento leggero da passeggio, fotocamera, costume per il tour in barca",
    googleMapsQuery: "Isola+di+Ortigia+Siracusa",
    featured: true
  },
  {
    id: "etna-quad-avventura",
    title: "Etna Sud (Nicolosi): Tour in Quad sulle Colate Laviche",
    subtitle: "Avventura mozzafiato sul vulcano attivo più alto d'Europa",
    category: "gita_giornata",
    vibe: ["avventura", "cultura"],
    timeOfDay: ["mattina", "pomeriggio"],
    distanceKm: 50,
    driveTimeMinutes: 50,
    locationName: "Nicolosi / Rifugio Sapienza (Etna Sud)",
    description: "Guidare un Quad o Buggy tra i paesaggi lunari dell'Etna è un'esperienza adrenalinica indimenticabile. Attraversa faggete, deserti di cenere vulcanica, vecchi crateri spenti e percorsi in cavità di scorrimento lavico con guide certificate.",
    highlights: [
      "Guida in Quad 4x4 o Buggy su colate laviche storiche",
      "Esplorazione di grotte vulcaniche con casco e torcia",
      "Tappa al Rifugio Sapienza a 1.900 metri d'altezza"
    ],
    photoUrl: "/photos/roccadia_9.jpg",
    practicalTips: "Anche in estate, in quota le temperature scendono. È indispensabile portarsi una giacca a vento.",
    requiresCar: true,
    recommendedGear: "Patente di guida B, scarpe chiuse robuse, giacca a vento/felpa, occhiali da sole",
    bookingInfo: "Richiede prenotazione anticipata con gli operatori Quad",
    googleMapsQuery: "Rifugio+Sapienza+Nicolosi+Etna",
    featured: true
  },
  {
    id: "lentini-museo-biviere",
    title: "Lentini: Museo Archeologico & Riserva del Biviere",
    subtitle: "Storia magno-greca & oasi ecologica a 15 minuti",
    category: "nei_dintorni_vicini",
    vibe: ["cultura", "relax"],
    timeOfDay: ["mattina", "pomeriggio"],
    distanceKm: 10,
    driveTimeMinutes: 15,
    locationName: "Lentini (SR)",
    description: "Scopri l'antica colonia calcidese di Leontinoi presso il Museo Archeologico Regionale con reperti preistorici e greci. Prosegui verso il Lago Biviere, oasi di protezione dell'avifauna con importanti popolazioni di fenicotteri e aroni.",
    highlights: [
      "Museo Archeologico con ceramiche greche e Kouros",
      "Lago Biviere: birdwatching e tranquillità ecologica",
      "Vicinanza immediata all'agriturismo"
    ],
    photoUrl: "/photos/roccadia_10.jpg",
    practicalTips: "Perfetto per una mezza giornata culturale di transito senza fare troppi chilometri.",
    requiresCar: true,
    recommendedGear: "Fotocamera con teleobiettivo per birdwatching, abbigliamento casual",
    googleMapsQuery: "Museo+Archeologico+Lentini",
    featured: false
  }
];

export const THREE_DAY_ITINERARY: DayItinerary[] = [
  {
    dayNumber: 1,
    title: "Giorno 1: Rigenerazione in Tenuta & Tramonto a Brucoli",
    tagline: "Benvenuto a Roccadia tra natura, sapori biologici e fiordo marino",
    theme: "Relax Rurale & Vita Notturna al Mare",
    steps: [
      {
        timeSlot: "09:30 - 13:00",
        title: "Check-in, Parco Botanico & Fattoria Didattica",
        location: "Tenuta di Roccadia",
        description: "Accoglienza in tenuta, passeggiata orientativa tra i 14 ettari di agrumeto e incontro con gli animali della fattoria. Partecipazione al laboratorio del pane con farine di grani antichi.",
        gearNeeded: "Abbigliamento casual, scarpe comode",
        proTip: "Assaggia la spremuta d'arancia fresca appena arrivato alla reception!",
        photoUrl: "/photos/roccadia_2.jpg",
        experienceId: "fattoria-laboratori"
      },
      {
        timeSlot: "13:00 - 15:00",
        title: "Pranzo Contadino a Km Zero",
        location: "Ristorante Roccadia",
        description: "Pranzo servito con selezione di antipasti tipici, pasta fresca fatta in casa e carne alla griglia prodotta in tenuta.",
        proTip: "Lascia un po' di spazio per il cannolo siciliano finale con ricotta fresca.",
        photoUrl: "/photos/roccadia_5.jpg",
        experienceId: "ristorante-shop-prodotti"
      },
      {
        timeSlot: "15:00 - 18:30",
        title: "Relax in Piscina / SPA & Passeggiata a Cavallo",
        location: "Piscine & Maneggio Roccadia",
        description: "Pomeriggio solarium e bagni rinfrescanti nelle piscine con vista piana di Catania. Dalle 17:00 passeggiata a cavallo al piccolo trotto tra gli agrumeti.",
        gearNeeded: "Costume da bagno, scarpe chiuse per il cavallo",
        proTip: "Il sole inizia a dorare le colline verso le 17:30: momento ideale per le foto a cavallo.",
        photoUrl: "/photos/roccadia_4.jpg",
        experienceId: "maneggio-equitazione"
      },
      {
        timeSlot: "19:30 - 23:30",
        title: "Trasferimento a Brucoli: Aperitivo & Cena di Pesce",
        location: "Brucoli (20 min in auto)",
        description: "Spostamento al vicino borgo marinaro di Brucoli. Aperitivo sui lounge bar vista fiordo e Castello Aragonese, seguito da una cena gourmet a base di crudi di mare o pescato del giorno.",
        gearNeeded: "Abbigliamento serale smart casual",
        proTip: "Parcheggia nella prima area del porto e fai una passeggiata sulla scogliera prima dell'aperitivo.",
        photoUrl: "/photos/roccadia_6.jpg",
        experienceId: "brucoli-serata"
      }
    ]
  },
  {
    dayNumber: 2,
    title: "Giorno 2: Archeo-Trekking a Pantalica & Fascino Barocco ad Ortigia",
    tagline: "Canyon incontaminati, fiumi d'acqua dolce e il mito di Siracusa",
    theme: "Nettare di Natura & Cultura Siracusana",
    steps: [
      {
        timeSlot: "08:30 - 13:30",
        title: "Archeo-Trekking & Bagno al Fiume Anapo (Pantalica)",
        location: "Riserva Naturale Pantalica (Varco Sortino/Ferla)",
        description: "Escursione pianeggiante lungo il tracciato dell'ex ferrovia nella Valle dell'Anapo tra 5.000 tombe rupestri UNESCO. Sosta e bagno rigenerante nelle limpide pozze d'acqua dolce del fiume.",
        gearNeeded: "Scarpe da trekking, costume, asciugamano, 1.5L acqua",
        proTip: "Entra dal varco di Sortino per scendere rapidamente verso i punti balneabili più suggestivi.",
        photoUrl: "/photos/roccadia_7.jpg",
        experienceId: "pantalica-archeo-trekking"
      },
      {
        timeSlot: "14:00 - 16:30",
        title: "Street Food Tour al Mercato del Pesce di Ortigia",
        location: "Isola di Ortigia (Siracusa)",
        description: "Arrivo a Siracusa ed esplorazione delle vivaci bancarelle del Mercato di Ortigia. Degustazione itinerante di ostriche, panini di mare, formaggi iblei, arancine e pane cunsato.",
        proTip: "Cerca i banchi con formaggi e salumi locali per un piattino con un calice di Nero d'Avola.",
        photoUrl: "/photos/roccadia_8.jpg",
        experienceId: "siracusa-ortigia-street-food"
      },
      {
        timeSlot: "16:30 - 19:30",
        title: "Tour in Barca alle Grotte Marine & Centro Storico",
        location: "Ortigia & Plemmirio",
        description: "Imbarco dal porto piccolo per una circumnavigazione dell'isola di Ortigia, con ingresso nelle grotte calcaree del Castello Maniace e breve tuffo nelle acque dell'Area Marina del Plemmirio.",
        gearNeeded: "Occhiali da sole, fotocamera",
        proTip: "Dopo il tour in barca, goditi un gelato artigianale alla Mandorla di Avola in Piazza Duomo.",
        photoUrl: "/photos/roccadia_11.jpg",
        experienceId: "siracusa-ortigia-street-food"
      },
      {
        timeSlot: "20:00 - 23:00",
        title: "Cena Barocca a Ortigia o Rientro Sereno",
        location: "Ortigia / Roccadia",
        description: "Cena nei vicoletti di Ortigia illuminate dalle lanterne o rientro in agriturismo per una serata di quiete sotto le stelle.",
        proTip: "L'atmosfera di Piazza Duomo illuminata di notte è tra le più suggestive d'Italia.",
        photoUrl: "/photos/roccadia_12.jpg"
      }
    ]
  },
  {
    dayNumber: 3,
    title: "Giorno 3: Avventura Vulcanica sull'Etna & Gran Gala Finale",
    tagline: "Emozioni in Quad tra deserti lavici e festa dei sapori in tenuta",
    theme: "Vulcani, Sport & Gran Galà dei Prodotti Biologici",
    steps: [
      {
        timeSlot: "08:30 - 13:30",
        title: "Tour in Quad 4x4 sull'Etna Sud (Nicolosi)",
        location: "Nicolosi / Rifugio Sapienza (50 min in auto)",
        description: "Partenza verso le pendici meridionali dell'Etna. Tour guidato su Quad 4x4 tra colate laviche, crateri silvestri e cavità di scorrimento vulcanico.",
        gearNeeded: "Patente B, giacca a vento, scarpe chiuse, bandana/mascherina per la cenere",
        proTip: "Ascolta le spiegazioni delle guide vulcanologiche sulle grandi eruzioni del passato.",
        photoUrl: "/photos/roccadia_9.jpg",
        experienceId: "etna-quad-avventura"
      },
      {
        timeSlot: "13:30 - 15:30",
        title: "Pranzo in Altitude al Rifugio Sapienza",
        location: "Etna Sud (1.900m slm)",
        description: "Pranzo a base di salsiccia al ceppo, funghi dell'Etna, polenta o maccheroni al torchio degustando vini vulcanici Etna DOC.",
        proTip: "Acquista un barattolo di miele di lava o distillato 'Fuoco dell'Etna' come souvenir vulcanico.",
        photoUrl: "/photos/roccadia_13.jpg"
      },
      {
        timeSlot: "16:30 - 19:00",
        title: "Tiro con la Carabina, Calcetto & SPA in Tenuta",
        location: "Tenuta di Roccadia",
        description: "Rientro in tenuta per una sessione conclusiva di sport (tiro con la carabina o torneo di calcetto a 5) o relax nell'idromassaggio privato.",
        gearNeeded: "Abbigliamento sportivo o costume",
        proTip: "Un momento perfetto per scaricare l'adrenalina dell'Etna e prepararsi alla serata.",
        photoUrl: "/photos/roccadia_1.jpg",
        experienceId: "tiro-carabina-calcetto"
      },
      {
        timeSlot: "20:00 - 23:30",
        title: "Gran Galà dei Sapori & Shop Aziendale",
        location: "Ristorante & Bottega Roccadia",
        description: "Cena di gala conclusiva con menu degustazione del feudo, brindisi finale con zibibbo locale e sosta nella bottega della tenuta per fare scorta di Olio EVO, miele e conserve.",
        proTip: "Fatti confezionare la scatola regalo in bottega con spedizione o imballaggio per l'auto.",
        photoUrl: "/photos/roccadia_5.jpg",
        experienceId: "ristorante-shop-prodotti"
      }
    ]
  }
];

export const FLAVORS: FlavorProduct[] = [
  {
    id: "olio-evo",
    name: "Olio Extravergine d'Oliva Bio Roccadia",
    category: "prodotto",
    description: "Estratto a freddo dai secolari uliveti della tenuta, fruttato medio con note di carciofo ed erba tagliata.",
    origin: "Feudo di Roccadia - Carlentini",
    iconName: "Droplet"
  },
  {
    id: "miele-zagara",
    name: "Miele Biologico di Zagara d'Arancia",
    category: "prodotto",
    description: "Prodotto dalle arnie posizionate negli agrumeti della tenuta durante la fioritura primaverile. Profumo intenso ed avvolgente.",
    origin: "Agrumeto Roccadia",
    iconName: "Sun"
  },
  {
    id: "pane-grani-antichi",
    name: "Pane Cunsato con Farine di Grani Antichi",
    category: "piatto",
    description: "Cotto nel forno a legna di pietra con farine Timilia e Russello, condito con Olio EVO Roccadia, caciocavallo ibleo, origano e pomodori secchi.",
    origin: "Laboratorio di Panificazione Roccadia",
    iconName: "Wheat"
  },
  {
    id: "cannolo-ricotta",
    name: "Cannolo Siciliano alla Ricotta Fresca",
    category: "piatto",
    description: "Scorza croccante al vino Marsala farcita al momento con ricotta di pecora locale e granella di pistacchio di Bronte.",
    origin: "Pasticceria del Ristorante",
    iconName: "Utensils"
  },
  {
    id: "vino-etna-doc",
    name: "Vini Vulcanici & Nerello Mascalese",
    category: "bevanda",
    description: "Selezione di vini Etna DOC e IGT Terre Siciliane perfetti da abbinare alle grigliate di carne ed ai formaggi stagionati.",
    origin: "Cantine Selezionate Sicilia Orientale",
    iconName: "Wine"
  }
];
