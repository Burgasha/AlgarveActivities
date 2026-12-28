// Every place on the map. To add one, copy a block and change it.
//   cat     one of the names in CATEGORIES
//   at      [latitude, longitude]
//   local   true when the tip comes from somebody who knows the place
//   about   true when the pin is only roughly right; then give `address` for directions
//   cam     a live webcam; site: the official or most useful page
//   warn    something to know before going

const CATEGORIES = {
  surf:    { name: "Surf",          colour: "#0b6fa4" },
  climb:   { name: "Climbing",      colour: "#b4472b" },
  hike:    { name: "Hiking",        colour: "#4f7328" },
  golf:    { name: "Golf",          colour: "#1c7a5e" },
  trees:   { name: "Treetop parks", colour: "#7a5a1e" },
  bowling: { name: "Bowling",       colour: "#7b3f86" },
  boat:    { name: "Boat & kayak",  colour: "#22577a" }
};

const CHECKED = "December 2026";

const PLACES = [
  // Surf
  { id: "arrifana", cat: "surf", name: "Praia da Arrifana", town: "Aljezur", at: [37.29237, -8.86483], local: true,
    tip: "A bay under high cliffs, which take the edge off a north wind. Popular for learning.",
    cam: "https://beachcam.meo.pt/livecams/arrifana/" },
  { id: "amado", cat: "surf", name: "Praia do Amado", town: "Carrapateira", at: [37.16435, -8.90329], local: true,
    tip: "Wide, open beach with several peaks and surf schools. Picks up most of the swell going.",
    cam: "https://beachcam.meo.pt/livecams/praia-do-amado/" },
  { id: "cordoama", cat: "surf", name: "Praia da Cordoama", town: "Vila do Bispo", at: [37.10923, -8.93720], local: true,
    tip: "A long, wild beach that faces the Atlantic head on. Look at the webcam before driving out.",
    cam: "https://beachcam.meo.pt/livecams/cordoama/" },
  { id: "zavial", cat: "surf", name: "Praia do Zavial", town: "Raposeira", at: [37.04634, -8.87150], local: true,
    tip: "On the south coast, with a right-hander that wants a big winter swell. Summer is mostly small and gentle.",
    note: "No webcam here. The Sagres one is the nearest.",
    cam: "https://beachcam.meo.pt/livecams/sagres/", camName: "Sagres webcam" },
  { id: "tonel", cat: "surf", name: "Praia do Tonel", town: "Sagres", at: [37.00579, -8.94779],
    tip: "Faces west beside the fortress. Praia da Mareta, facing south, is a few minutes away if Tonel is too rough.",
    cam: "https://beachcam.meo.pt/livecams/sagres/", camName: "Sagres webcam" },
  { id: "monte-clerigo", cat: "surf", name: "Praia de Monte Clérigo", town: "Aljezur", at: [37.34217, -8.85259],
    tip: "Sandy beach below a small village, a short drive north of Arrifana.",
    cam: "https://beachcam.meo.pt/livecams/monte-clerigo/" },
  { id: "amoreira", cat: "surf", name: "Praia da Amoreira", town: "Aljezur", at: [37.35060, -8.84478],
    tip: "Where the Aljezur river meets the sea, so there is calm water as well as waves.",
    cam: "https://beachcam.meo.pt/livecams/praia-da-amoreira/" },
  { id: "odeceixe", cat: "surf", name: "Praia de Odeceixe", town: "Odeceixe", at: [37.44212, -8.79739],
    tip: "The Algarve's northernmost beach, in the bend of a river.",
    cam: "https://beachcam.meo.pt/livecams/odeceixe/" },
  { id: "rocha", cat: "surf", name: "Praia da Rocha", town: "Portimão", at: [37.11550, -8.53208],
    tip: "South-coast option in town. Usually much smaller than the west coast.",
    cam: "https://beachcam.meo.pt/livecams/praia-da-rocha/" },

  // Climbing
  { id: "rocha-da-pena-climb", cat: "climb", name: "Rocha da Pena", town: "Salir, Loulé", at: [37.25021, -8.09862], local: true,
    tip: "Limestone sport climbing with around a hundred routes, many of them in the easier grades.",
    warn: "Birds nest here from January to July. Look for signs closing routes.",
    site: "https://www.mountainproject.com/area/116717216/rocha-da-pena", siteName: "Route info" },
  { id: "sagres-climb", cat: "climb", name: "Sagres sea cliffs", town: "Sagres", at: [37.0140, -8.9560], local: true, about: true, address: "Sagres, Portugal",
    tip: "Steep climbing above the sea, for people with experience. Tide and swell decide what is possible.",
    warn: "Inside a natural park. Climbing guides report a ban here since 2011, so ask the park (pnsacv@icnf.pt) before you climb." },
  { id: "amea", cat: "climb", name: "AMEA climbing wall", town: "Faro", at: [37.02272, -7.93550], local: true, about: true,
    address: "Rua Dr. Diogo Mendonça Corte Real 71, Faro, Portugal",
    tip: "The Algarve mountaineering and climbing association's indoor bouldering wall.",
    when: "Mondays and Thursdays, 19:00 to 21:00",
    note: "Sessions have no coach. New? Write to geral@amea.pt first.",
    site: "https://www.amea.pt/?page_id=114" },
  { id: "vertical", cat: "climb", name: "Vertical Escalada", town: "Estômbar, Lagoa", at: [37.14700, -8.48128], local: true,
    tip: "Indoor climbing wall run by a local club, near Estômbar station.",
    site: "https://verticalescalada.pt/" },

  // Hiking
  { id: "seven-valleys", cat: "hike", name: "Seven Hanging Valleys", town: "Praia da Marinha, Lagoa", at: [37.08976, -8.41270],
    tip: "The famous clifftop trail to Praia de Vale Centeanes, about 6 km each way. Little shade, so start early in summer." },
  { id: "rocha-da-pena-hike", cat: "hike", name: "Rocha da Pena trail", town: "Salir, Loulé", at: [37.25397, -8.09879],
    tip: "Short loop over a limestone plateau with wide views of the hills. Same place as the climbing." },
  { id: "benemola", cat: "hike", name: "Fonte Benémola", town: "Querença, Loulé", at: [37.20873, -8.00910],
    tip: "Easy, green walk along a stream. A good change from the coast." },
  { id: "foia", cat: "hike", name: "Fóia", town: "Monchique", at: [37.31560, -8.59643],
    tip: "The highest point of the Algarve, at 902 m. Cooler and windier than the beach: bring a layer." },
  { id: "alvor", cat: "hike", name: "Alvor boardwalk", town: "Alvor", at: [37.12649, -8.59600],
    tip: "Flat wooden walkway between the dunes and the lagoon. Easy with children." },

  // Golf
  { id: "amendoeira", cat: "golf", name: "Amendoeira", town: "Alcantarilha, Silves", at: [37.15323, -8.35919],
    tip: "Two big courses, plus a nine-hole par-3 academy course for trying it out.",
    site: "https://www.amendoeiraresort.com/en/" },
  { id: "balaia", cat: "golf", name: "Balaia Golf Village", town: "Albufeira", at: [37.09863, -8.20853],
    tip: "Short par-3 course, one of the gentler places to start.",
    site: "https://www.balaiagolfvillage.com/" },
  { id: "pine-cliffs", cat: "golf", name: "Pine Cliffs", town: "Albufeira", at: [37.09128, -8.17257],
    tip: "Nine holes among pines on top of the red cliffs. Better once you have played a little.",
    site: "https://www.pinecliffs.com/en/" },
  { id: "quinta-do-lago", cat: "golf", name: "Quinta do Lago", town: "Almancil", at: [37.05080, -8.01450],
    tip: "Three well-known courses. Guides suggest the North for less experienced players.",
    site: "https://www.quintadolago.com/en/golf/overview/" },
  { id: "penina", cat: "golf", name: "Penina", town: "Between Portimão and Lagos", at: [37.16431, -8.58270],
    tip: "A championship course, with shorter ones beside it that suit beginners." },

  // Treetop parks
  { id: "aventura-albufeira", cat: "trees", name: "Parque Aventura Albufeira", town: "Santa Eulália, Albufeira", at: [37.09172, -8.21413], local: true,
    tip: "Arborismo: rope bridges, obstacles and zip lines from tree to tree. No experience needed.",
    note: "Opening days change with the season, so check first.",
    site: "https://parqueaventura.net/" },
  { id: "aventura-lagos", cat: "trees", name: "Parque Aventura Lagos", town: "Meia Praia, Lagos", at: [37.11701, -8.65802],
    tip: "The same kind of park, handier from the west.",
    note: "Opening days change with the season, so check first.",
    site: "https://parqueaventura.net/" },

  // Bowling
  { id: "hot-shot", cat: "bowling", name: "Hot Shot Bowling", town: "Albufeira marina", at: [37.08384, -8.26754], about: true,
    address: "Hot Shot Bowling, Marina de Albufeira, Portugal",
    tip: "Ten-pin bowling indoors, with an arcade and bumper cars. Good for a rainy day or an evening out.",
    note: "Opening hours differ from one listing to the next. Call before you go.",
    site: "https://www.hotshotbowling.com/" },

  // Boat and kayak
  { id: "benagil", cat: "boat", name: "Benagil caves", town: "Benagil, Lagoa", at: [37.08734, -8.42571],
    tip: "The sea cave with the hole in its roof. Seen from the water, on a boat or kayak tour.",
    warn: "Access to the cave is regulated. Go with a licensed operator and don't swim in." },
  { id: "piedade", cat: "boat", name: "Ponta da Piedade", town: "Lagos", at: [37.07919, -8.66778],
    tip: "Golden rock arches and grottoes. Boats and kayaks go from Lagos, and the view from the top is free." }
];
