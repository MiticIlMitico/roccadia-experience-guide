import { Spot, FullDayPlan, SelectedPhoto } from '../types';

export const TENUTA_INFO = {
  name: "Tenuta di Roccadia",
  town: "Carlentini (SR)",
  fullAddress: "Contrada Roccadia, 96013 Carlentini (SR), Sicilia",
  coordinates: "37.2831, 15.0142",
  history: "Fondata nel 1070 d.C. dal Conte Ruggero d'Altavilla come monastero cistercense, legata alla memoria dell'icona della Madonna di Roccadia.",
  extension: "14 Ettari di agrumeti biologici, parco botanico, 3 piscine e vista panoramica sull'Etna",
  phone: "+39 095 990142",
  website: "https://www.roccadia.com",
};

export const SELECTED_PHOTOS: SelectedPhoto[] = [
  {
    id: "photo_1",
    url: "/photos/selected_1.jpg",
    caption: "Quiete rurale tra le colline e gli agrumeti di Carlentini",
    tag: "Tenuta",
    deepDescription: "Gli ampi spazi esterni della tenuta di 14 ettari offrono una vista panoramica che spazia dalla Piana di Catania fino alle pendici dell'Etna, ideale per passeggiate all'aria aperta."
  },
  {
    id: "photo_2",
    url: "/photos/selected_2.jpg",
    caption: "Atmosfera senza tempo tra i viali e la vegetazione mediterranea",
    tag: "Atmosfera",
    deepDescription: "I sentieri botanici attraversano coltivazioni biologiche di arance rosse, limoni e piante tropicali, dove si svolgono le escursioni a cavallo."
  },
  {
    id: "photo_3",
    url: "/photos/selected_3.jpg",
    caption: "La luce calda del sole siciliano sulle terrazze della tenuta",
    tag: "Natura",
    deepDescription: "Il microclima collinare di Carlentini regala una brezza piacevole anche nelle giornate più calde, perfetta per sostare a bordo piscina o nei giardini."
  },
  {
    id: "photo_4",
    url: "/photos/selected_4.jpg",
    caption: "Angoli di decompressione e paesaggi rurali",
    tag: "Relax",
    deepDescription: "La struttura unisce il fascino storico dell'antico insediamento monastico del 1070 a comfort moderni come percorsi idromassaggio e solarium attrezzato."
  },
  {
    id: "photo_5",
    url: "/photos/selected_5.jpg",
    caption: "La vista aperta sulla piana di Catania fino alle pendici dell'Etna",
    tag: "Panorama",
    deepDescription: "Dalle terrazze panoramiche si assiste a tramonti spettacolari con il profilo maestoso del vulcano che si colora di tonalità ambrate e viola."
  },
  {
    id: "photo_6",
    url: "/photos/selected_6.jpg",
    caption: "Dettagli in pietra e architettura rurale monastica",
    tag: "Architettura",
    deepDescription: "Le murature in pietra viva e le travi in legno richiamano le radici cistercensi del feudo, mantenendo intatto lo spirito contadino e accogliente."
  },
  {
    id: "photo_7",
    url: "/photos/selected_7.jpg",
    caption: "I toni dorati del tramonto che chiudono la giornata in campagna",
    tag: "Tramonto",
    deepDescription: "L'ora d'oro in tenuta è il momento perfetto per un calice di vino locale accompagnato da bruschette all'Olio Extravergine d'Oliva aziendale."
  }
];

export const FULL_DAY_PLANS: FullDayPlan[] = [
  {
    id: "piano-tenuta-brucoli",
    name: "Giorno in Tenuta & Serata a Brucoli",
    tagline: "Sport, maneggio e relax in piscina di giorno, aperifish al fiordo la sera.",
    targetVibe: "Relax, Sport & Notte al Mare",
    totalKmEstimate: 20,
    badge: "Giorno 1",
    coverPhoto: "/photos/selected_1.jpg",
    slots: [
      {
        period: "Mattina",
        timeRange: "09:30 – 12:30",
        title: "Tiro con Carabina, Fattoria & Cavalli",
        spotName: "Tenuta di Roccadia",
        townAndDistance: "In Tenuta • 0 km",
        description: "Sessione di tiro sportivo al bersaglio tra i colli e passeggiata guidata a cavallo all'ombra degli agrumeti.",
        whatToOrderOrDo: "Attrezzatura fornita in reception, passeggiata a cavallo consigliata alle 11:00.",
        curiosityOrDeepDive: "La tenuta alleva cavalli addestrati e docili adatti anche a chi non è mai salito in sella prima. Gli istruttori guidano lungo sentieri ombreggiati tra gli aranci.",
        photoUrl: "/photos/selected_2.jpg",
        mapsQuery: "Agriturismo+Roccadia+Carlentini"
      },
      {
        period: "Pranzo",
        timeRange: "13:00 – 15:00",
        title: "Pranzo Contadino a Chilometro Zero",
        spotName: "Ristorante Roccadia",
        townAndDistance: "In Tenuta • 0 km",
        description: "Cucina della tradizione servita in veranda con pasta fresca di grani antichi e prodotti biologici del feudo.",
        whatToOrderOrDo: "Antipasto della casa con formaggi iblei, calice di vino locale e cannolo finale.",
        curiosityOrDeepDive: "Le farine utilizzate provengono da varietà autoctone siciliane come Timilia e Russello, lavorate a pietra e a basso indice glicemico.",
        photoUrl: "/photos/selected_5.jpg",
        mapsQuery: "Agriturismo+Roccadia+Carlentini"
      },
      {
        period: "Pomeriggio",
        timeRange: "15:30 – 18:30",
        title: "Solarium alle 3 Piscine & Calcetto",
        spotName: "Piscine Panoramiche",
        townAndDistance: "In Tenuta • 0 km",
        description: "Pomeriggio rigenerante sui lettini a bordo vasca con vista aperta sulla piana fino al vulcano.",
        whatToOrderOrDo: "Accesso solarium con servizio drink a bordo piscina o partita a calcetto.",
        curiosityOrDeepDive: "Le 3 piscine sono disposte su terrazzamenti diversi per garantire tranquillità sia a chi cerca silenzio assoluto, sia a chi desidera nuotare.",
        photoUrl: "/photos/selected_3.jpg",
        mapsQuery: "Agriturismo+Roccadia+Carlentini"
      },
      {
        period: "Tramonto",
        timeRange: "19:00 – 20:30",
        title: "Aperifish sul Fiordo di Brucoli",
        spotName: "SUDcafè / Vita Brucoli",
        townAndDistance: "Brucoli • 20 km (24 min)",
        description: "Tavolo a pelo d'acqua di fronte al Castello Aragonese per ammirare il calar del sole con fritturina di paranza.",
        whatToOrderOrDo: "Aperi-fish con calice di Catarratto o Spritz siciliano all'arancia rossa.",
        curiosityOrDeepDive: "Il fiordo di Brucoli è un canale naturale scavato dal torrente Porcaria, storicamente usato fin dai Greci come rifugio protetto per le imbarcazioni.",
        mapsQuery: "SUDcafe+Brucoli"
      },
      {
        period: "Cena",
        timeRange: "20:30 – 23:00",
        title: "Cena di Pesce Fresco nel Borgo Marinaro",
        spotName: "I Rizzari / Alcastello",
        townAndDistance: "Brucoli • Porto Canale",
        description: "Spaghetti ai ricci di mare e pescato del giorno cucinato secondo tradizione marinara.",
        whatToOrderOrDo: "Spaghetti ai ricci di mare, crudi di gambero rosso e vino Etna Bianco DOC.",
        curiosityOrDeepDive: "Il borgo conserva ancora l'atmosfera dei marinai: la sera le luci dei gozzi colorati si riflettono sull'acqua creando uno scenario incantevole.",
        mapsQuery: "Ristorante+I+Rizzari+Brucoli"
      }
    ]
  },
  {
    id: "piano-calette-gommone",
    name: "Calette in Gommone & Scogliere",
    tagline: "Navigazione verso Baia di Arcile e Faro di Santa Croce, con aperitivo al mare.",
    targetVibe: "Snorkeling, Barca & Fiordi",
    totalKmEstimate: 22,
    badge: "Giorno 2",
    coverPhoto: "/photos/selected_4.jpg",
    slots: [
      {
        period: "Mattina",
        timeRange: "09:00 – 13:00",
        title: "Gommone alla Baia di Arcile & Grotte",
        spotName: "Marina di Brucoli",
        townAndDistance: "Brucoli • 20 km (22 min)",
        description: "Noleggio gommone 40cv senza patente per raggiungere lo Scoglio della Tartaruga e le Grotte del Saraceno.",
        whatToOrderOrDo: "Noleggio mezza giornata con maschera per snorkeling tra acque cristalline.",
        curiosityOrDeepDive: "Lo Scoglio della Tartaruga nella Baia di Arcile deve il suo nome alla singolare conformazione geologica che ricorda un grande carapace affiorante dal mare.",
        photoUrl: "/photos/selected_4.jpg",
        mapsQuery: "Marina+di+Brucoli"
      },
      {
        period: "Pranzo",
        timeRange: "13:00 – 15:00",
        title: "Spaghetti alle Vongole al Porto Canale",
        spotName: "Trattorie di Brucoli",
        townAndDistance: "Brucoli • Centro",
        description: "Sosta informale in trattoria per assaporare i primi piatti a base di frutti di mare appena pescati.",
        whatToOrderOrDo: "Spaghetti alle vongole veraci o sauté di cozze locali.",
        curiosityOrDeepDive: "Il pesce viene sbarcato ogni mattina presto dai pescatori locali direttamente sulle banchine del canale.",
        mapsQuery: "Brucoli+Augusta+Ristorante"
      },
      {
        period: "Pomeriggio",
        timeRange: "15:30 – 18:30",
        title: "Tintarella al Faro o Idromassaggio in Tenuta",
        spotName: "Faro di Santa Croce / Roccadia",
        townAndDistance: "Augusta • 15 min",
        description: "Scogliere scenografiche al Faro di Santa Croce o rientro all'idromassaggio privato della tenuta.",
        whatToOrderOrDo: "Scarpe da scoglio per il faro o relax in agriturismo.",
        curiosityOrDeepDive: "Il Faro di Santa Croce si erge su alte falesie calcaree affacciate sul mare aperto con fondali profondi e ricchi di fauna marina.",
        photoUrl: "/photos/selected_6.jpg",
        mapsQuery: "Faro+di+Santa+Croce+Augusta"
      },
      {
        period: "Aperitivo",
        timeRange: "19:00 – 20:30",
        title: "Cocktail d'Autore & Musica Lounge",
        spotName: "Vita Brucoli",
        townAndDistance: "Brucoli • Baia",
        description: "Atmosfera rilassata sul lungomare illuminato dalle luci del borgo e delle barche ormeggiate.",
        whatToOrderOrDo: "Cocktail signature con agrumi di Sicilia o vino frizzante vulcanico.",
        curiosityOrDeepDive: "Un locale moderno con piscina e terrazze panoramiche dove assaggiare cocktail artigianali accompagnati da stuzzichini gourmet.",
        mapsQuery: "Vita+Brucoli"
      },
      {
        period: "Cena",
        timeRange: "20:30 – 23:00",
        title: "Cena Gourmet a Bordo Fiordo",
        spotName: "Ristorante Alcastello",
        townAndDistance: "Brucoli",
        description: "Cena raffinata con vista diretta sulle mura del castello del XV secolo bagnato dal mare.",
        whatToOrderOrDo: "Tartare di tonno rosso e grigliata di calamari e gamberoni.",
        curiosityOrDeepDive: "Il Castello Aragonese fu edificato nel 1467 dal re Giovanni d'Aragona come baluardo difensivo contro le incursioni dei pirati ottomani.",
        mapsQuery: "Ristorante+Alcastello+Brucoli"
      }
    ]
  },
  {
    id: "piano-spiaggia-agnone",
    name: "Spiaggia Vista Etna & Gusto Tradizionale",
    tagline: "Granita con brioscia a Lentini, spiaggia ad Agnone Bagni e cena autentica.",
    targetVibe: "Spiaggia, Tradizione & Panorama",
    totalKmEstimate: 25,
    badge: "Giorno 3",
    coverPhoto: "/photos/selected_6.jpg",
    slots: [
      {
        period: "Mattina",
        timeRange: "09:00 – 12:30",
        title: "Colazione da Navarria & Spiaggia d'Oro",
        spotName: "Pasticceria Navarria -> Agnone",
        townAndDistance: "Lentini (8 km) -> Agnone (16 km)",
        description: "Celebre granita di mandorla con brioscia col tuppo a Lentini, poi nuotate sulla spiaggia dorata con l'Etna sullo sfondo.",
        whatToOrderOrDo: "Granita e cannolo da Navarria, poi telo mare sul litorale di Agnone.",
        curiosityOrDeepDive: "La granita della pasticceria Navarria viene preparata con mandorle di Avola selezionate e mantecata a mano secondo ricetta centenaria.",
        mapsQuery: "Pasticceria+Navarria+Lentini"
      },
      {
        period: "Pranzo",
        timeRange: "13:00 – 15:00",
        title: "Terrazza Panoramica o Pane Cunzato Caldo",
        spotName: "Il Triangolo / Pane Condito Agnone",
        townAndDistance: "Agnone Bagni • Lungomare",
        description: "Pranzo sul mare con vista sul golfo di Catania gustando pesce fresco o pane caldo artigianale.",
        whatToOrderOrDo: "Pane cunzato caldo con primosale e origano, o linguine allo scoglio.",
        curiosityOrDeepDive: "Il Triangolo è una delle mete storiche del litorale agnonese: la terrazza sembra una nave sospesa sull'acqua.",
        mapsQuery: "Il+Triangolo+Ristorante+Agnone+Bagni"
      },
      {
        period: "Pomeriggio",
        timeRange: "15:30 – 18:30",
        title: "Tiro con Carabina & Quiete in Tenuta",
        spotName: "Tenuta di Roccadia",
        townAndDistance: "In Tenuta • 0 km",
        description: "Rientro pomeridiano all'ombra degli agrumeti, prova di tiro a segno sportivo e idromassaggio.",
        whatToOrderOrDo: "Richiedi la postazione di tiro in reception o rilassati nei giardini.",
        curiosityOrDeepDive: "L'aria pomeridiana tra gli agrumeti rilascia oli essenziali di zagara e limone che favoriscono il rilassamento psicofisico.",
        photoUrl: "/photos/selected_1.jpg",
        mapsQuery: "Agriturismo+Roccadia+Carlentini"
      },
      {
        period: "Tramonto",
        timeRange: "19:00 – 20:30",
        title: "L'Ora d'Oro sulle Colline di Carlentini",
        spotName: "Belvedere Tenuta Roccadia",
        townAndDistance: "In Tenuta • 0 km",
        description: "Uno dei momenti più suggestivi: i raggi del tramonto che illuminano la piana e la silhouette del vulcano.",
        whatToOrderOrDo: "Calice di Nerello Mascalese con bruschette all'Olio EVO del feudo.",
        curiosityOrDeepDive: "La posizione collinare a 200m slm garantisce una vista a 180 gradi che abbraccia il mare di Augusta, la piana catanese e l'Etna.",
        photoUrl: "/photos/selected_7.jpg",
        mapsQuery: "Agriturismo+Roccadia+Carlentini"
      },
      {
        period: "Cena",
        timeRange: "20:30 – 23:00",
        title: "Cena Marinara da Paolo al Nuovo Mulino",
        spotName: "Da Paolo al Nuovo Mulino",
        townAndDistance: "Carlentini • 7 km (10 min)",
        description: "Cena in una delle trattorie più stimate dell'entroterra per generosi piatti di pesce fresco e primi marinari.",
        whatToOrderOrDo: "Gran antipasto misto di mare e cavatelli ai frutti di mare.",
        curiosityOrDeepDive: "Una delle trattorie più amate dai residenti di Carlentini e Lentini per l'ottimo rapporto qualità-prezzo e il pescato sempre freschissimo.",
        mapsQuery: "Ristorante+Da+Paolo+Al+Nuovo+Mulino+Carlentini"
      }
    ]
  },
  {
    id: "piano-canyon-pantalica-sortino",
    name: "Canyon di Pantalica & Pizzoli a Sortino",
    tagline: "Archeo-trekking UNESCO nel canyon calcareo, bagno nel fiume Anapo e cena tipica.",
    targetVibe: "Natura Selvaggia & Fiumi d'Acqua Dolce",
    totalKmEstimate: 30,
    badge: "Avventura",
    coverPhoto: "/photos/selected_2.jpg",
    slots: [
      {
        period: "Mattina",
        timeRange: "08:30 – 13:00",
        title: "Trekking UNESCO & Bagno nel Fiume Anapo",
        spotName: "Riserva Pantalica (Varco Sortino)",
        townAndDistance: "Sortino • 28 km (32 min)",
        description: "Discesa nel canyon calcareo tra 5.000 tombe rupestri e bagno rigenerante nelle pozze d'acqua dolce cristallina.",
        whatToOrderOrDo: "Scarpe da ginnastica/trekking, costume sotto i vestiti e 1.5L d'acqua a persona.",
        curiosityOrDeepDive: "Pantalica racchiude oltre 5.000 tombe scavate a mano nella roccia calcarea tra il XIII e l'VIII secolo a.C., disposte su pareti verticali a nido d'ape.",
        mapsQuery: "Riserva+Naturale+Orientata+Pantalica+Sortino"
      },
      {
        period: "Pranzo",
        timeRange: "13:00 – 14:30",
        title: "Picnic d'Autore nella Valle dell'Anapo",
        spotName: "Aree Sosta Fluviali",
        townAndDistance: "Valle dell'Anapo",
        description: "Pausa pranzo all'ombra dei platani secolari lungo il corso dell'Anapo con pane di Lentini farcito.",
        whatToOrderOrDo: "Pane di Lentini al sesamo con caciocavallo ibleo e pomodori secchi.",
        curiosityOrDeepDive: "Il sentiero segue il tracciato della vecchia ferrovia a scartamento ridotto Siracusa-Ragusa-Vizzini, oggi convertita in percorso cicloturistico e pedonale.",
        mapsQuery: "Riserva+Naturale+Orientata+Pantalica+Sortino"
      },
      {
        period: "Pomeriggio",
        timeRange: "15:00 – 18:30",
        title: "Borgo di Sortino & Rientro in Agriturismo",
        spotName: "Sortino Centro / Roccadia",
        townAndDistance: "Sortino • 25 min",
        description: "Passeggiata tra le chiese barocche e le botteghe del miele di timo, prima di rientrare in tenuta per doccia e relax.",
        whatToOrderOrDo: "Acquisto del rinomato Miele di Timo dei Monti Iblei.",
        curiosityOrDeepDive: "Il miele di timo di Sortino è rinomato fin dai tempi dei Romani, menzionato anche da Virgilio per le sue proprietà aromatiche uniche.",
        photoUrl: "/photos/selected_3.jpg",
        mapsQuery: "Sortino+Siracusa"
      },
      {
        period: "Tramonto",
        timeRange: "19:00 – 20:30",
        title: "Aperitivo in Bottega Roccadia",
        spotName: "Tenuta di Roccadia",
        townAndDistance: "In Tenuta • 0 km",
        description: "Degustazione dei prodotti biologici aziendali nel silenzio della campagna.",
        whatToOrderOrDo: "Pane casereccio con Olio EVO appena franto e calice di vino siciliano.",
        curiosityOrDeepDive: "L'Olio Extravergine d'Oliva Roccadia viene molito a freddo entro 12 ore dalla raccolta per preservare polifenoli e profumi erbacei.",
        photoUrl: "/photos/selected_5.jpg",
        mapsQuery: "Agriturismo+Roccadia+Carlentini"
      },
      {
        period: "Cena",
        timeRange: "20:30 – 23:00",
        title: "Cena con i Famosi Pizzoli di Sortino",
        spotName: "Pizzoleria Cantunera",
        townAndDistance: "Sortino • 28 km (30 min)",
        description: "La vera gloria gastronomica locale: il Pizzolo croccante cotto a legna, farcito e servito fumante.",
        whatToOrderOrDo: "Pizzolo classico salsiccia e verdure + Pizzolo dolce al pistacchio di Bronte.",
        curiosityOrDeepDive: "Il Pizzolo nasce a Sortino come evoluzione della tradizionale focaccia contadina: viene inciso a metà, cosparso di origano e formaggio grattugiato e infornato due volte.",
        mapsQuery: "Pizzoleria+Cantunera+Sortino"
      }
    ]
  }
];

export const ALL_SPOTS: Spot[] = [
  // --- IN TENUTA (0 KM) ---
  {
    id: "tiro-carabina-calcetto",
    title: "Tiro con la Carabina & Campo da Calcetto",
    subtitle: "Attività sportive all'aria aperta nella tenuta",
    category: "in_tenuta",
    type: "tenuta_sport",
    timeSlot: ["giorno", "tutto_il_giorno"],
    distanceKm: 0,
    driveTimeMinutes: 0,
    town: "Carlentini (In Tenuta)",
    description: "Impianto sportivo dedicato al tiro al bersaglio con carabina ad aria compressa in totale sicurezza, affiancato da un campo da calcio a 5 in erba sintetica immerso nel verde.",
    mustDoOrEat: [
      "Tiro a bersaglio di precisione con carabina",
      "Partita a calcetto al calar del sole",
      "Attrezzature fornite in loco"
    ],
    recommendedVenueOrDish: "Area Sportiva Roccadia - Richiedi in Reception",
    curiosityHistory: "L'attività di tiro sportivo ad aria compressa è guidata e adatta a tutti per cimentarsi nella mira e concentrazione.",
    bestTime: "Mattina (10:00 - 12:00) o pomeriggio dalle 17:00.",
    parkingTips: "Parcheggio interno gratuito all'agriturismo.",
    photoUrl: "/photos/selected_1.jpg",
    practicalTips: "Prenotabile direttamente al banco accoglienza con 1 ora di preavviso.",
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
    curiosityHistory: "I cavalli vivono allo stato semibrado nella tenuta e conoscono alla perfezione ogni sentiero collinare.",
    bestTime: "Ore 11:00 oppure alle 17:30 per cogliere la luce dorata del tramonto.",
    parkingTips: "Parcheggio interno all'agriturismo.",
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
    curiosityHistory: "Le piscine sono incastonate tra palme e agrumeti terrazzati, offrendo una vista indisturbata sulla piana etnea.",
    bestTime: "Dalle 11:00 alle 18:00 per godersi il massimo del sole.",
    parkingTips: "Parcheggio interno alla tenuta.",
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
    curiosityHistory: "L'aloe vera coltivata nella tenuta viene raccolta a mano per preservare il gel puro ricco di vitamine e proprietà lenitive.",
    bestTime: "Mattina dalle 10:00 alle 12:30.",
    parkingTips: "Parcheggio interno.",
    photoUrl: "/photos/selected_4.jpg",
    practicalTips: "Ideale la mattina prima del caldo intenso. Esperienza perfetta sia per coppie che per famiglie.",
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
    curiosityHistory: "L'olio della tenuta è certificato biologico ed estratto da cultivar autoctone siciliane (Tonda Iblea, Moresca e Nocellara Etnea).",
    bestTime: "Pranzo dalle 13:00 alle 14:30 o cena dalle 20:00 alle 22:00.",
    parkingTips: "Ampio parcheggio interno all'ingresso della tenuta.",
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
    curiosityHistory: "La costa tra Brucoli e Augusta è costellata di grotte carsiche sottomarine un tempo usate come rifugio da corsari e pescatori.",
    bestTime: "Partenza ore 09:00 per mare calmo o ore 16:30 per il tramonto in barca.",
    parkingTips: "Parcheggio comunale all'ingresso del borgo di Brucoli (a 300m dal porto).",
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
    curiosityHistory: "Il tramonto visto da SUDcafè riflette la luce arancione sul Castello Aragonese creando uno dei panorami più fotografati della costa ionica.",
    bestTime: "Ore 19:00 - 20:30 per assicurarsi i tavolini sul molo.",
    parkingTips: "Parcheggio al porto o lungo Via Canale.",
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
    curiosityHistory: "I Rizzari è uno dei ristoranti di pesce più celebri della Sicilia sud-orientale, rinomato per l'eccellenza e la freschezza dei ricci di mare.",
    bestTime: "Cena dalle 20:30 in poi.",
    parkingTips: "Parcheggia nel piazzale principale all'ingresso di Brucoli.",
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
    curiosityHistory: "La spiaggia di Agnone Bagni si affaccia sul Golfo di Catania: nelle giornate limpide è possibile scorgere persino le cime della Calabria.",
    bestTime: "Dalle 09:00 alle 13:00 con mare calmo e sole mattutino.",
    parkingTips: "Parcheggio lungo il Lungomare di Agnone Bagni.",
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
    curiosityHistory: "Il Pane Cunzato viene servito fumante, condito generosamente con olio extravergine, formaggio fresco primosale, pomodoro secco e acciughe di Sciacca.",
    bestTime: "Pranzo ore 13:00 dopo la spiaggia, o cena al tramonto ore 20:30.",
    parkingTips: "Parcheggio fronte ristorante sul lungomare.",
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
    curiosityHistory: "Il Pane di Lentini è un presidio tradizionale unico: impastato con farina di grano duro e lievito madre, viene cotto in forni a legna alimentati con gusci di mandorla.",
    bestTime: "Mattina tra le 08:30 e le 11:00.",
    parkingTips: "Parcheggio in Piazza Duomo o vie limitrofe a Lentini.",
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
    curiosityHistory: "Leontinoi fu una delle prime città greche fondate in Sicilia e diede i natali al celebre filosofo sofista Gorgia da Leontini.",
    bestTime: "Mattina ore 09:30 - 12:30.",
    parkingTips: "Parcheggio adiacente al Museo in Piazza Bellini.",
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
    curiosityHistory: "Il lago vanta una ricca leggenda risalente ad Ercole, che secondo il mito creò lo specchio d'acqua per donarlo a Cerere.",
    bestTime: "Tardo pomeriggio (dalle 17:00) per avvistare il maggior numero di uccelli.",
    parkingTips: "Area parcheggio sterrata all'ingresso dell'Oasi.",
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
    curiosityHistory: "La trattoria è famosa per la generosità delle porzioni e per la fedeltà alle ricette tradizionali del territorio siracusano.",
    bestTime: "Cena dalle 20:00 alle 22:30.",
    parkingTips: "Parcheggio comodo dedicato ai clienti del ristorante.",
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
    curiosityHistory: "Durante il medioevo le grotte di Pantalica vennero riutilizzate dai monaci bizantini come eremi e piccole cappelle rupestri.",
    bestTime: "Partenza al mattino entro le 09:00 per evitare il caldo durante la risalita del sentiero.",
    parkingTips: "Parcheggio all'ingresso del Varco Sortino (Varco Fusco).",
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
    curiosityHistory: "Sortino ha brevettato il Pizzolo come prodotto agroalimentare tradizionale: la doppia infornata rende la crosta croccante e l'interno morbido e filante.",
    bestTime: "Cena dalle 20:30 in poi.",
    parkingTips: "Parcheggio nelle vie centrali di Sortino.",
    practicalTips: "Tappa perfetta per cena dopo l'escursione pomeridiana a Pantalica.",
    priceLevel: "€€",
    googleMapsQuery: "Pizzoleria+Cantunera+Sortino",
    hasCarRequired: true,
    featured: true
  }
];
