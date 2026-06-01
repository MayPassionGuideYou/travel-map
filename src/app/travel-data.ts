export interface TravelItineraryItem {
  label: string;
  url?: string;
}

export interface TravelPlace {
  id: string;
  name: string;
  lat: number;
  lng: number;
  country: string;
  itinerary?: TravelItineraryItem[];
  placeToStay?: string;
  date?: string;
  vibe?: string;
}

export const travelPlaces: TravelPlace[] = [
  {
    id: 'berlin',
    name: 'Berlin',
    country: 'Germany',
    lat: 52.52,
    lng: 13.405,
    itinerary: [{ label: 'Berlin city trip.' }],
    date: '2026-12',
  },
  {
    id: 'munich',
    name: 'München',
    country: 'Germany',
    lat: 48.1374,
    lng: 11.5755,
    itinerary: [
      {
        label: 'Animeabendcon.',
      },
    ],
    date: '2026-09-26 to 2026-10-04',
    placeToStay: 'Gattix.',
  },
  {
    id: 'copenhagen',
    name: 'Kopenhagen',
    country: 'Denmark',
    lat: 55.6761,
    lng: 12.5683,
    itinerary: [
      {
        label: 'Assistens Cemetery.',
        url: 'https://www.visitcopenhagen.com/copenhagen/planning/assistens-cemetery-gdk964360',
      },
      {
        label: 'ENIGMA – Museum of Communication.',
        url: 'https://www.enigma.dk/en/visit-enigma',
      },
      {
        label: 'Danish Architecture Center / BLOX.',
        url: 'https://dac.dk/en',
      },
      {
        label: 'CopenHill.',
        url: 'https://www.copenhill.dk/en',
      },
      {
        label: 'Round Tower.',
        url: 'https://www.rundetaarn.dk/en/front-page/',
      },
      {
        label: 'Cisternerne.',
        url: 'https://frederiksbergmuseerne.dk/en/cisternerne/',
      },
      {
        label: 'Grundtvig’s Church.',
        url: 'https://www.visitcopenhagen.com/copenhagen/planning/grundtvigs-church-gdk410661',
      },
      {
        label: 'Horsens Medieval Festival.',
      },
    ],
    vibe: 'Design city, cemetery walks, old towers, underground spaces, sea air, strange buildings.',
  },
  {
    id: 'amsterdam',
    name: 'Amsterdam',
    country: 'Netherlands',
    lat: 52.3676,
    lng: 4.9041,
    itinerary: [
      {
        label: 'Embassy of the Free Mind.',
        url: 'https://www.embassyofthefreemind.com/en/embassy/about-the-embassy-of-the-free-mind',
      },
      {
        label: 'Canal walk / art stop.',
      },
      {
        label: 'NEMO Science Museum.',
        url: 'https://www.nemosciencemuseum.nl/nl/',
      },
    ],
    vibe: 'Esoteric library, canals, science museum, art city, free-thinking traditions.',
  },
  {
    id: 'akureyri',
    name: 'Akureyri',
    country: 'Iceland',
    lat: 65.6885,
    lng: -18.1262,
    itinerary: [
      {
        label: 'Akureyri town / pool / botanic garden / museums.',
        url: 'https://www.visitakureyri.is/en/about-akureyri/highlights-of-akureyri',
      },
      {
        label: 'Goðafoss + Mývatn.',
        url: 'https://www.northiceland.is/en/destinations/towns/myvatn',
      },
      {
        label: 'Húsavík whale watching / coast day.',
        url: 'https://www.visithusavik.is/',
      },
      {
        label: 'Diamond Circle day.',
        url: 'https://www.visitakureyri.is/en/see-and-do/day-tours/north-iceland-the-diamond-circle',
      },
    ],
    vibe: 'Fjord town, mountains, mist, volcanic day trips, geothermal pools, northern end-of-the-world calm.',
  },
  {
    id: 'dingle',
    name: 'Dingle',
    country: 'Ireland',
    lat: 52.1409,
    lng: -10.2683,
    itinerary: [
      {
        label: 'Dingle town / harbour / pub music.',
        url: 'https://www.dingle-peninsula.ie/',
      },
      {
        label: 'Conor Pass.',
        url: 'https://www.thewildatlanticway.com/stage/dingle-peninsula/',
      },
      {
        label: 'Slea Head Drive.',
        url: 'https://www.dingle-peninsula.ie/explore/slea-head-drive',
      },
      {
        label: 'Dun Chaoin / Coumeenoole / Blasket views.',
        url: 'https://www.discoverireland.ie/kerry/ceann-sleibhe-slea-head',
      },
    ],
    vibe: 'Fog, cliffs, old stone, Atlantic edge, Irish-language peninsula, music at night.',
  },
  {
    id: 'emmen',
    name: 'Emmen',
    country: 'Netherlands',
    lat: 52.7858,
    lng: 6.8976,
    itinerary: [{ label: 'Emmen.' }],
    placeToStay: 'Riven’s place.',
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    lat: 48.8566,
    lng: 2.3522,
    itinerary: [
      {
        label: 'Sainte-Chapelle concert.',
        url: 'https://www.sainte-chapelle.fr/visiter/visites-et-activites',
      },
      {
        label: 'Musée des Arts et Métiers.',
        url: 'https://www.arts-et-metiers.net/musee/visitor-information',
      },
      {
        label: 'Paris Catacombs.',
        url: 'https://www.catacombes.paris.fr/en/home/paris-catacombs',
      },
      {
        label: 'Cité des sciences.',
        url: 'https://www.cite-sciences.fr/',
      },
      {
        label: 'Père-Lachaise Cemetery.',
        url: 'https://www.paris.fr/pages/cimetiere-du-pere-lachaise-informations-17576',
      },
      {
        label: 'Arkose Nation.',
        url: 'https://arkose.com/en/nation',
      },
      {
        label: 'Climbing District Saint-Lazare.',
        url: 'https://climbingdistrict.uk/salle-escalade/saint-lazare/',
      },
      {
        label: 'Fontainebleau bouldering.',
        url: 'https://www.fontainebleau-tourisme.com/en/discover-the-region/outdoor-activities/en-escalade/',
      },
    ],
    vibe:
      'Machines, catacombs, stained glass, cemeteries, climbing gyms, and dense old-city wandering.',
  },
  {
    id: 'zurich',
    name: 'Zürich',
    country: 'Switzerland',
    lat: 47.3769,
    lng: 8.5417,
    itinerary: [{ label: 'Zürich.' }],
  },
  {
    id: 'vienna',
    name: 'Wien',
    country: 'Austria',
    lat: 48.2082,
    lng: 16.3738,
    itinerary: [{ label: 'Visit Philipp.' }],
    placeToStay: 'Philipp’s place.',
  },
  {
    id: 'cologne',
    name: 'Köln',
    country: 'Germany',
    lat: 50.9375,
    lng: 6.9603,
    itinerary: [
      {
        label: 'Gamescom.',
        url: 'https://www.gamescom.global/en/this-is-gamescom',
      },
    ],
    date: '2026-08-27',
  },
  {
    id: 'linz',
    name: 'Linz',
    country: 'Austria',
    lat: 48.3069,
    lng: 14.2858,
    itinerary: [
      {
        label: 'Ars Electronica Center.',
        url: 'https://ars.electronica.art/center/en/',
      },
      {
        label: 'Pöstlingberg.',
        url: 'https://www.linztourismus.at/en/leisure/discover-linz/worth-seeing/historical-sites/churches/pilgrimage-church',
      },
      {
        label: 'Lentos Art Museum.',
        url: 'https://www.lentos.at/',
      },
    ],
    vibe: 'Cyber-art museum, Danube city, hilltop church, futuristic facades, techno-mystic atmosphere.',
  },
  {
    id: 'lucerne',
    name: 'Lucerne',
    country: 'Switzerland',
    lat: 47.0502,
    lng: 8.3093,
    itinerary: [
      {
        label: 'Rigi.',
        url: 'https://www.luzern.com/en/poi/rigi',
      },
      {
        label: 'Pilatus Golden Round Trip.',
        url: 'https://www.pilatus.ch/en/discover/golden-round-trip',
      },
      {
        label: 'Lucerne old town / lake walk.',
        url: 'https://visitlucerne.com/lucerne/neighborhoods/old-town',
      },
    ],
    vibe: 'Lake city, mountain railways, misty peaks, panoramic ridgelines, old town by the water.',
  },
  {
    id: 'prague',
    name: 'Prague',
    country: 'Czech Republic',
    lat: 50.0755,
    lng: 14.4378,
    itinerary: [
      {
        label: 'Speculum Alchemiae.',
        url: 'https://prague.eu/en/objevujte/speculum-alchemiae-mirror-of-alchemy-zrcadlo-alchymie/',
      },
      {
        label: 'Old town / music evening.',
      },
      {
        label: 'SmíchOFF climbing centre.',
      },
      {
        label: 'Kutná Hora / Sedlec Ossuary.',
        url: 'https://www.sedlec.info/en/ossuary/before-visiting/',
      },
    ],
    vibe: 'Alchemy museum, old city, underground legends, bone church, language-rich city weekend.',
  },
  {
    id: 'strasbourg',
    name: 'Strasbourg',
    country: 'France',
    lat: 48.5734,
    lng: 7.7521,
    itinerary: [
      {
        label: 'Strasbourg Cathedral / astronomical clock.',
        url: 'https://www.cathedrale-strasbourg.fr/horloge-astronomique',
      },
      {
        label: 'Old town around the cathedral.',
        url: 'https://www.strassburg.eu/en/old-town-strasbourg',
      },
      {
        label: 'Haut-Koenigsbourg.',
        url: 'https://www.haut-koenigsbourg.fr/en/',
      },
    ],
    vibe: 'Astronomical clock, cathedral stone, French-German border city, old churches, Alsace hills.',
  },
  {
    id: 'darmstadt',
    name: 'Darmstadt',
    country: 'Germany',
    lat: 49.8728,
    lng: 8.6512,
    itinerary: [
      {
        label: 'Mathildenhöhe.',
        url: 'https://www.mathildenhoehe.de/en/home',
      },
      {
        label: 'Waldspirale.',
        url: 'https://www.darmstadt-tourismus.de/besuch/darmstadt-istkultur/sehenswuerdigkeiten/pois/waldspirale.html',
      },
      {
        label: 'Felsenmeer.',
        url: 'https://www.felsenmeer-odenwald.de/wandern/',
      },
    ],
    vibe: 'Early modern design, strange buildings, stone river, wandering, climbing-lite.',
  },
  {
    id: 'weil-basel',
    name: 'Basel',
    country: 'Switzerland',
    lat: 47.5596,
    lng: 7.5886,
    itinerary: [
      {
        label: 'MPS Weil am Rhein.',
        url: 'https://www.spectaculum.de/vvk/vorverkauf.php',
      },
      {
        label: 'Vitra Campus.',
        url: 'https://www.vitra.com/en-us/campus',
      },
      {
        label: 'Goetheanum.',
        url: 'https://goetheanum.ch/en/',
      },
      {
        label: 'Basel old town.',
        url: 'https://www.basel.com/en/places-of-interest/old-town',
      },
    ],
    date: '2026-08-14 to 2026-08-16',
    vibe: 'Design campus, border-city old town, festival fields, multilingual Rhine region.',
  },
  {
    id: 'dresden',
    name: 'Dresden',
    country: 'Germany',
    lat: 51.0504,
    lng: 13.7373,
    itinerary: [
      {
        label: 'Kunsthofpassage.',
        url: 'https://www.dresden.de/de/tourismus/sehen/sehenswuerdigkeiten/neustadt/kunsthof.php',
      },
      {
        label: 'Saxon Switzerland / Bastei.',
        url: 'https://www.saechsische-schweiz.de/en/saxonswitzerland/highlights/bastei',
      },
      {
        label: 'Technische Sammlungen Dresden.',
        url: 'https://tsd.de/en',
      },
    ],
    vibe: 'Foggy cliffs, Romanticism, strange rock formations, art courtyards, technology museum.',
  },
  {
    id: 'marburg',
    name: 'Marburg',
    country: 'Germany',
    lat: 50.809,
    lng: 8.7707,
    itinerary: [
      {
        label: 'Mathematikum Gießen.',
        url: 'https://www.mathematikum.de/en/',
      },
      {
        label: 'Marburg old town / Grimm path.',
        url: 'https://www.marburg-tourismus.de/gdp',
      },
      {
        label: 'Marburg Castle.',
        url: 'https://www.marburg-tourismus.de/en/discover/marburg-castle',
      },
    ],
    vibe: 'Medieval student city, castle hill, Grimm path, rainy academic atmosphere.',
  },
  {
    id: 'paderborn',
    name: 'Bückeburg',
    country: 'Germany',
    lat: 52.2604,
    lng: 9.0493,
    itinerary: [
      {
        label: 'MPS Bückeburg.',
        url: 'https://www.spectaculum.de/vvk/vorverkauf.php',
      },
      {
        label: 'Heinz Nixdorf MuseumsForum.',
        url: 'https://www.hnf.de/en/the-hnf.html',
      },
      {
        label: 'Externsteine.',
        url: 'https://en.teutoburgerwald.de/region/excursion/poi/externsteine-teutoburger-wald',
      },
    ],
    vibe: 'Computer museum, mystic rocks, festival fields, occult landscape.',
  },
  {
    id: 'brockenbahn',
    name: 'Quedlinburg',
    country: 'Germany',
    lat: 51.788,
    lng: 11.1416,
    itinerary: [
      {
        label: 'Brocken / Schierke / Walpurgis Harz.',
        url: 'https://en.harzinfo.de/festivals-events/walpurgis-night',
      },
      {
        label: 'Brockenbahn.',
        url: 'https://www.hsb-wr.de/',
      },
      {
        label: 'Quedlinburg old town.',
        url: 'https://www.quedlinburg-info.de/en/sights.html',
      },
    ],
    vibe: 'Brocken, witches, devils, half-timbered towns, Walpurgis energy.',
  },
  {
    id: 'maulbronn-monastery',
    name: 'Heidelberg',
    country: 'Germany',
    lat: 49.3988,
    lng: 8.6724,
    itinerary: [
      {
        label: 'Maulbronn Monastery.',
        url: 'https://www.kloster-maulbronn.de/en/visitor-information',
      },
      {
        label: 'Heidelberg Castle.',
        url: 'https://www.schloss-heidelberg.de/en/visitor-information',
      },
      {
        label: 'German Pharmacy Museum.',
        url: 'https://www.deutsches-apotheken-museum.de/en/',
      },
    ],
    vibe: 'Monastery, old books, apothecary, castle, wine, rainy-stone-courtyard mood.',
  },
  {
    id: 'baden-baden',
    name: 'Baden-Baden',
    country: 'Germany',
    lat: 48.7606,
    lng: 8.2398,
    itinerary: [
      {
        label: 'Baden-Baden old town walk.',
        url: 'https://www.baden-baden.com/en/',
      },
      {
        label: 'Caracalla Spa.',
        url: 'https://www.baden-baden.com/en/attractions/caracalla-spa-thermal-bath-1057f0f179?cHash=f16356ffd27cab4a89347f861bf7a9c4&nav=214',
      },
      {
        label: 'Friedrichsbad Spa.',
        url: 'https://www.baden-baden.com/en/wellness/thermal-baths',
      },
      {
        label: 'Mummelsee / Black Forest trip.',
        url: 'https://www.mummelsee.de/en_US/',
      },
    ],
    vibe: 'Warm, slightly decadent spa-town, thermal baths, Black Forest edge.',
  },
  {
    id: 'bonn',
    name: 'Bonn',
    country: 'Germany',
    lat: 50.7374,
    lng: 7.0982,
    itinerary: [
      {
        label: 'Arithmeum.',
        url: 'https://www.arithmeum.uni-bonn.de/en/arithmeum.html',
      },
      {
        label: 'Rhine walk in Bonn.',
      },
      {
        label: 'Drachenfels / Schloss Drachenburg / Nibelungenhalle.',
        url: 'https://www.drachenfelsbahn.de/en/drachenfels',
      },
    ],
    vibe: 'Mathematical glass museum, dragon hill, Rhine valley.',
  },
  {
    id: 'nebra-sky-disc',
    name: 'Halle',
    country: 'Germany',
    lat: 51.4828,
    lng: 11.9699,
    itinerary: [
      {
        label: 'State Museum of Prehistory.',
        url: 'https://www.landesmuseum-vorgeschichte.de/en/nebra-sky-disc/',
      },
      {
        label: 'Arche Nebra.',
        url: 'https://www.himmelsscheibe-erleben.de/en/',
      },
      {
        label: 'Mittelberg discovery landscape.',
        url: 'https://www.himmelsscheibe-erleben.de/en/',
      },
    ],
    vibe: 'Ancient cosmology, Bronze Age sacred science, sky and ritual.',
  },
  {
    id: 'amberg',
    name: 'Amberg',
    country: 'Germany',
    lat: 49.442,
    lng: 11.862,
    itinerary: [{ label: 'Get your stuff.' }, { label: 'Visit your bar parents.' }],
    placeToStay: 'https://www.airbnb.de/rooms/1695601969772145704',
  },
];
