// ---------------------------------------------------------------------------
// English version (/en/). Text only: it is merged over the French content
// (prices, photos, booking IDs stay in content/produits.mjs and activites.mjs).
// Arrays are translated in full: their length is the English length, and
// [title, text, icon] tuples keep their icon name.
// ---------------------------------------------------------------------------

/** French URL → English URL of every translated page. */
export const URLS_EN = {
  "/": "/en/",
  "/parachute-ascensionnel/": "/en/parasailing-cannes/",
  "/location-jet-ski/": "/en/jet-ski-rental-cannes/",
  "/randonnee-jet-ski/": "/en/jet-ski-tours-cannes/",
  "/bouee-tractee/": "/en/towable-tube-rides/",
  "/wakeboard/": "/en/wakeboarding/",
  "/ski-nautique/": "/en/water-skiing/",
  "/nos-tarifs/": "/en/prices/",
  "/nos-packs/": "/en/packages/",
  "/reservation/": "/en/booking/",
  "/bon-cadeau/": "/en/gift-voucher/",
  "/contact/": "/en/contact/",
  "/faq/": "/en/faq/",
  "/randonnee-jet-ski-iles-de-lerins/": "/en/jet-ski-lerins-islands/",
};

/** English slug of each product page (/en/product/<slug>/). */
export const SLUGS_EN = {
  "parachute-ascensionnel": "parasailing-adult",
  "parachute-ascensionnel-enfant": "parasailing-child",
  "location-jet-ski-30-minutes": "jet-ski-rental-30-minutes",
  "location-jet-ski-45-minutes": "jet-ski-rental-45-minutes",
  "location-jet-ski-1-heure": "jet-ski-rental-1-hour",
  "randonnee-jet-ski-coucher-de-soleil": "sunset-jet-ski-tour",
  "randonnee-midi": "midday-jet-ski-tour",
  "randonnee-jet-ski-petit-dejeuner": "breakfast-jet-ski-tour-lerins",
  "bouee-tractee-adulte": "tube-ride-adult",
  "bouee-tractee-enfant": "tube-ride-child",
  "wakeboard-tour-simple": "wakeboard-single-ride",
  "wakeboard-lecon-adulte": "wakeboard-lesson",
  "ski-nautique-tour-simple": "water-ski-single-ride",
  "ski-nautique-lecon-adulte": "water-ski-lesson",
  "pack-parachute-ascensionnel-bouee-tractee": "parasailing-tube-ride-package",
  "parachute-ascensionnel-jet-ski": "parasailing-jet-ski-package",
};
for (const [fr, en] of Object.entries(SLUGS_EN)) URLS_EN[`/produit/${fr}/`] = `/en/product/${en}/`;

export const categoriesEn = {
  parachute: { nom: "Parasailing" },
  jetski: { nom: "Jet Ski Rental" },
  randonnee: { nom: "Jet Ski Tours" },
  bouee: { nom: "Towable tube rides" },
  wakeboard: { nom: "Wakeboard" },
  ski: { nom: "Water skiing" },
  packs: { nom: "Packages" },
};

// --- Shared product blocks ---------------------------------------------------------
/** "Good to know" lines shared by several product pages. */
const RIDER = "<strong>Rider:</strong> from 16 years old, ID required. Riders aged 16 to 18 need a signed <a href=\"/formulaire-attestation-dautorisation-mineure/\">parental consent form</a> (in French). The passenger does not need ID.";
const POUCH = "<strong>Phone:</strong> optional floating waterproof pouch for €20, so you can take photos without worrying.";
const WEATHER = "<strong>Refund:</strong> 100% in case of bad weather or on presentation of a medical certificate.";
const RENTAL_INFO = [
  "<strong>Opening times:</strong> your ticket is valid from 11 am to 5 pm on the day you choose. Come to the centre whenever you like.",
  "<strong>Briefing:</strong> before you set off, an instructor shows you the controls and explains the rules on the water.",
  "<strong>Included:</strong> fuel, insurance and life jacket.",
  POUCH,
  RIDER,
  WEATHER,
];
const TOUR_INFO = [
  "<strong>Guide:</strong> a qualified instructor leads the way and sets the pace to suit the group.",
  "<strong>Included:</strong> fuel, insurance and life jacket.",
  POUCH,
  RIDER,
  WEATHER,
];
const PARASAILING_INFO = [
  "<strong>Weight:</strong> 245 kg combined maximum under the canopy, up to 5 people.",
  "<strong>Swimming:</strong> none. You take off from and land on the boat’s platform, so you don’t need to know how to swim.",
  "<strong>Clothing:</strong> swimwear or everyday clothes, as you prefer.",
  "<strong>Pilot:</strong> state-licensed; they fit your equipment and explain the flight before take-off.",
  WEATHER,
];
const TUBE_INFO = [
  "<strong>Ticket:</strong> valid from 9 am to 6 pm. Buy your ticket online or come straight to the centre.",
  "<strong>Group size:</strong> 2 people minimum, up to 8 at once.",
  "<strong>Two tubes to choose from:</strong> the easier “sofa” (8 seats) or the more physical flat tube (6 seats).",
  WEATHER,
];
const BOARD_INFO = [
  "<strong>Age:</strong> from 10 years old.",
  "<strong>Meeting time:</strong> 15 minutes before your slot, to get equipped.",
  "<strong>Included:</strong> equipment and a state-qualified instructor.",
  "<strong>When:</strong> in the morning, when the sea is calmest.",
  "<strong>10-ride pass:</strong> €299, on request by phone only.",
  WEATHER,
];

export const produitsEn = {
  "parachute-ascensionnel": {
    nom: "Parasailing – Adult",
    h1: "Adult parasailing in Mandelieu, near Cannes",
    unite: "per person",
    age: "From 13 years old",
    title: "Adult Parasailing in Mandelieu, near Cannes | €50",
    description: "Adult parasailing flight in Mandelieu, near Cannes: from age 13, up to 5 under one canopy, no swimming needed. €50 per person.",
    accroche: "Take off from the boat and fly over the Bay of Cannes, alone or up to 5 under the same canopy.",
    cles: ["Adult price, from age 13", "Up to 5 people together", "245 kg combined maximum", "No need to know how to swim", "Take-off and landing on the boat"],
    sousTitre: "A flight above the Bay of Cannes",
    texte: [
      "You start on the platform at the back of the boat. The canopy fills, the line unwinds and you rise: no run-up, no jump. Within seconds, the sound of the engine fades.",
      "From up there you can see from the Lérins Islands to the red rocks of the Esterel, with Cannes on one side and Théoule-sur-Mer on the other. Your hands stay free for the whole flight.",
      "To bring you back, the pilot winds in the line and you land gently on the platform. Flying as a group? Adults and children can share the same canopy, within the weight limit.",
    ],
    infos: PARASAILING_INFO,
  },
  "parachute-ascensionnel-enfant": {
    nom: "Parasailing – Child",
    h1: "Parasailing for children in Mandelieu, near Cannes",
    unite: "per person",
    age: "Aged 3 to 12",
    title: "Kids’ Parasailing in Mandelieu, near Cannes | €40",
    description: "Parasailing for children aged 3 to 12 in Mandelieu, near Cannes: a family flight with an adult, no swimming needed. €40 per child.",
    accroche: "A first flight above the sea for 3 to 12-year-olds, alongside an adult.",
    cles: ["Child price, ages 3 to 12", "Children fly with an adult", "Up to 5 people together", "245 kg combined maximum", "No need to know how to swim"],
    sousTitre: "Flying as a family, from age 3",
    texte: [
      "From the age of 3, a child can take off with a parent or another adult. You are all under the same canopy, so your child stays close to you from take-off to landing.",
      "The start is surprisingly gentle. There is no jump and no time in the water: the boat moves forward and the canopy lifts you off the platform. Children soon spot the boats and beaches, now tiny below.",
      "The rest of the family can fly too: up to 5 people at once. From age 13, the adult price applies.",
    ],
    infos: ["<strong>Supervision:</strong> children fly with an adult.", ...PARASAILING_INFO],
  },
  "location-jet-ski-30-minutes": {
    nom: "Jet Ski Rental 30 minutes",
    h1: "30-minute jet ski rental in Mandelieu, near Cannes",
    unite: "per jet ski",
    dureeTexte: "30 minutes",
    age: "From 16 years old",
    title: "30-Minute Jet Ski Rental in Mandelieu | €90",
    description: "30-minute jet ski rental in Mandelieu, near Cannes: no licence, alone or for two, ticket valid 11 am to 5 pm. €90 per jet ski, fuel included.",
    accroche: "The right length for a first try: half an hour of thrills, no licence needed.",
    cles: ["30 minutes, no boat licence", "Ticket valid from 11 am to 5 pm", "Alone or for two, same price", "Rider from age 16, ID required", "Fuel and insurance included"],
    sousTitre: "Thirty minutes to discover jet skiing",
    texte: [
      "Never been on a jet ski? Start here. The instructor shows you how to accelerate, stop and turn, then you leave La Rague beach slowly before opening the throttle further out.",
      "Half an hour is enough to gain confidence, link a few turns and feel the power of the machine. You stay in the Gulf of La Napoule, with La Napoule castle and the Bay of Cannes as a backdrop.",
      "It is also the easiest option to fit into a beach day: come whenever you like between 11 am and 5 pm. For two, it works out at €45 each.",
    ],
    infos: RENTAL_INFO,
  },
  "location-jet-ski-45-minutes": {
    nom: "Jet Ski Rental 45 minutes",
    h1: "45-minute jet ski rental in Mandelieu, near Cannes",
    unite: "per jet ski",
    dureeTexte: "45 minutes",
    age: "From 16 years old",
    title: "45-Minute Jet Ski Rental in Mandelieu | €120",
    description: "45-minute jet ski rental in Mandelieu, near Cannes: time for each of you to ride, no licence, 11 am to 5 pm. €120 per jet ski.",
    accroche: "Enough time to take turns at the controls and follow the first coves of the Esterel.",
    cles: ["45 minutes, no boat licence", "Ticket valid from 11 am to 5 pm", "Ideal for two: swap the controls", "Rider from age 16, ID required", "Fuel and insurance included"],
    sousTitre: "Forty-five minutes, the right length for two",
    texte: [
      "Fifteen extra minutes change the outing: once you have the hang of the machine, there is still time to go and see the scenery. Towards Théoule-sur-Mer, the first red rocks of the Esterel appear soon after La Rague beach.",
      "This is the length we suggest if you want to share the riding: around twenty minutes each, provided both riders are at least 16 and have ID. The price stays the same, so €60 per person.",
      "Been on a jet ski before? You will make the most of these 45 minutes, between bursts of speed offshore and quieter stretches along the coast.",
    ],
    infos: RENTAL_INFO,
  },
  "location-jet-ski-1-heure": {
    nom: "Jet Ski Rental 1 hour",
    h1: "1-hour jet ski rental in Mandelieu, near Cannes",
    unite: "per jet ski",
    dureeTexte: "1 hour",
    age: "From 16 years old",
    title: "1-Hour Jet Ski Rental in Mandelieu | €160",
    description: "1-hour jet ski rental in Mandelieu, near Cannes: the only rental long enough for the Lérins Islands. No licence, €160 per jet ski, alone or for two.",
    accroche: "A real trip out to sea: the only rental that lets you reach the Lérins Islands.",
    cles: ["1 hour, no boat licence", "Lérins Islands within reach", "Ticket valid from 11 am to 5 pm", "Alone or for two, same price", "Rider from age 16, ID required", "Fuel and insurance included"],
    sousTitre: "One hour to reach the Lérins Islands",
    texte: [
      "With an hour ahead of you, the jet ski becomes a way to travel. Cross the Gulf of La Napoule to Sainte-Marguerite and Saint-Honorat, slow down between the two islands where the water turns turquoise, then ride back facing the Esterel.",
      "Prefer the red cliffs? Head the other way, towards Théoule-sur-Mer and its calanques. Before you leave, the instructor suggests the best route for the sea conditions and points out the speed-restricted areas.",
      "You ride freely, at your own pace. If you would rather be guided, the breakfast tour also goes to the Lérins Islands, in two hours and with an instructor.",
    ],
    infos: RENTAL_INFO,
  },
  "randonnee-jet-ski-coucher-de-soleil": {
    nom: "Sunset Jet Ski Tour (1h)",
    h1: "Sunset jet ski tour from Mandelieu, near Cannes",
    unite: "per jet ski",
    dureeTexte: "1 hour",
    age: "From 16 years old",
    title: "Sunset Jet Ski Tour from Mandelieu, Cannes | €130",
    description: "1-hour sunset jet ski tour from Mandelieu, facing the Croisette and the Lérins Islands. Departures 6 pm and 7 pm, no licence. €130 per jet ski.",
    accroche: "The Croisette lit up at dusk, the Lérins Islands in silhouette: an hour apart from the rest.",
    cles: ["1 hour with an instructor, no licence", "Departures at 6 pm and 7 pm (6 pm in April–May)", "Meet 30 minutes before", "Alone or for two, same price", "Rider from age 16, ID required"],
    sousTitre: "The Bay of Cannes in the evening light",
    texte: [
      "At the end of the day the beaches empty and the bay changes colour. You follow your instructor facing Cannes, with the Croisette lit up on one side and, on the other, the Lérins Islands standing out in silhouette against a golden sea.",
      "The pace alternates between bursts of speed and moments when you ease off to look around and take the photo. Two people on the same jet ski pay the same price.",
      "This is the tour people choose as a couple, for a birthday, a proposal or the last evening of a holiday. Something to celebrate? Tell us when you book.",
    ],
    infos: ["<strong>Times:</strong> departures at 6 pm and 7 pm. In April and May, 6 pm only. Meet at the centre 30 minutes before.", ...TOUR_INFO],
  },
  "randonnee-midi": {
    nom: "Midday Jet Ski Tour (1h)",
    h1: "Midday jet ski tour from Mandelieu, near Cannes",
    unite: "per jet ski",
    dureeTexte: "1 hour",
    age: "From 16 years old",
    title: "Midday Jet Ski Tour from Mandelieu, Cannes | €130",
    description: "1-hour midday jet ski tour from Mandelieu, near Cannes, along the red rocks of the Esterel with an instructor. Departs 12 pm, €130 per jet ski.",
    accroche: "The sun at its highest, the red rocks of the Esterel and a sea shifting from blue to green.",
    cles: ["1 hour with an instructor, no licence", "Meet at 11:30 am, depart at 12 pm", "The red rocks of the Esterel", "Alone or for two, same price", "Rider from age 16, ID required"],
    sousTitre: "The Esterel in full light",
    texte: [
      "At midday the sun lights up the cliffs and you can see down through the water. This is when the contrast is strongest between the red volcanic rock, the green scrubland and the blues of the sea.",
      "You leave La Rague beach behind your instructor, who picks the route according to the sea and the wind. One hour of jet skiing, no licence needed, with time to speed up offshore and slow down by the coves.",
      "This slot leaves your morning and afternoon free. Come in swimwear with sun cream already on: out on the water, you don’t always feel how strong the sun is.",
    ],
    infos: ["<strong>Times:</strong> meet at the centre at 11:30 am, depart at 12 pm.", "<strong>Bring:</strong> swimwear, sun cream and sunglasses with a strap.", ...TOUR_INFO],
  },
  "randonnee-jet-ski-petit-dejeuner": {
    nom: "Breakfast Jet Ski Tour (2h)",
    h1: "Breakfast jet ski tour from Mandelieu, near Cannes",
    unite: "per jet ski",
    dureeTexte: "2 hours",
    age: "From 16 years old",
    title: "Breakfast Jet Ski Tour from Mandelieu, 2 h | €200",
    description: "2-hour jet ski tour from Mandelieu, near Cannes: breakfast on the pontoon, then the Lérins Islands and the Esterel. Departs 9 am, €200 per jet ski.",
    accroche: "Breakfast on the pontoon, then two hours out to the Lérins Islands and the Esterel.",
    cles: ["2 hours with an instructor, no licence", "Breakfast on the pontoon included", "Lérins Islands and Esterel, swim breaks", "Departs at 9 am (9:30 am in April–May)", "Alone or for two, same price", "Rider from age 16, ID required"],
    sousTitre: "Two hours at sea in the calm of the morning",
    texte: [
      "The day starts on our pontoon, right above the water: coffee, fruit juice, pastries and fresh fruit. You meet your instructor and the group while the bay wakes up.",
      "In the morning the sea is often smooth and there are few boats about. You head for Sainte-Marguerite and Saint-Honorat, the two Lérins Islands, then for the red rocks of the Esterel. The instructor chooses the order and the route to suit the conditions.",
      "Two hours leaves time to stop: swim breaks are part of the tour. It is our longest tour, and the most complete way to discover this coast.",
    ],
    infos: ["<strong>Times:</strong> departs at 9 am, or 9:30 am in April and May. Meet at the centre 30 minutes before.", "<strong>Bring:</strong> swimwear, a towel and sun cream.", ...TOUR_INFO],
  },
  "bouee-tractee-adulte": {
    nom: "Tube Ride – Adult",
    h1: "Adult tube ride in Mandelieu, near Cannes",
    unite: "per person",
    age: "From 12 years old",
    title: "Adult Tube Ride in Mandelieu, near Cannes | €25",
    description: "Adult towable tube ride in Mandelieu, near Cannes: 2 to 8 people, ticket valid 9 am to 6 pm, online or at the centre. €25 per person.",
    accroche: "Get your friends together, hold on to the handles and let the wake do the rest.",
    cles: ["Adult price, from age 12", "2 people minimum, up to 8", "Ticket valid from 9 am to 6 pm", "Sofa or flat tube, your choice"],
    sousTitre: "A tube ride with friends",
    texte: [
      "The boat speeds up, the tube slides across the wake and every turn throws you to the side. There is nothing to learn: climb on, hold the handles and enjoy.",
      "You choose your tube when you arrive. The sofa is easier and takes up to 8. The flat tube takes up to 6 and works your arms a good deal harder.",
      "Birthday, stag or hen party, or just an afternoon at the beach: buy your ticket online or come straight to the centre, between 9 am and 6 pm.",
    ],
    infos: TUBE_INFO,
  },
  "bouee-tractee-enfant": {
    nom: "Tube Ride – Child",
    h1: "Children’s tube ride in Mandelieu, near Cannes",
    unite: "per person",
    age: "Aged 3 to 12",
    title: "Kids’ Tube Ride in Mandelieu, near Cannes | €20",
    description: "Towable tube ride for children aged 3 to 12 in Mandelieu, near Cannes: adapted speed, ticket valid 9 am to 6 pm. €20 per child, 2 people minimum.",
    accroche: "A pace set for the little ones, and laughs for the whole family.",
    cles: ["Child price, ages 3 to 12", "2 people minimum, up to 8", "Ticket valid from 9 am to 6 pm", "Speed adapted to the children’s age"],
    sousTitre: "Tube rides for the family, from age 3",
    texte: [
      "With children on board, the driver adapts: a gentle start, then a little more speed if everyone asks for it. You set the pace.",
      "For younger children, take the sofa tube: it is the easier of the two and seats up to 8, so the whole family can ride together. Children ride with an adult.",
      "No fixed time to work around naps or picnics: buy your ticket online or come straight to the centre, between 9 am and 6 pm.",
    ],
    infos: ["<strong>Supervision:</strong> children ride with an adult.", ...TUBE_INFO],
  },
  "wakeboard-tour-simple": {
    nom: "Wakeboard Single Ride",
    h1: "10-minute wakeboard ride in Mandelieu, near Cannes",
    unite: "per person",
    dureeTexte: "10 minutes",
    age: "From 10 years old",
    title: "10-Minute Wakeboard Ride in Mandelieu | €35",
    description: "10-minute wakeboard ride in Mandelieu, near Cannes, for those who can already ride. Equipment and instructor included, €35 per person, from age 10.",
    accroche: "Already know how to get up? Ten minutes of wake, all to yourself.",
    cles: ["10 minutes, for those who can already ride", "From age 10", "You alone behind the boat", "Equipment and instructor included", "Mornings, meet 15 minutes before"],
    sousTitre: "Ten minutes of riding, alone behind the boat",
    texte: [
      "The single ride is for riders who can get up unaided. No long explanations: gear up, get in the water and enjoy your ten minutes, standing sideways on the board.",
      "You are the only rider behind the boat. Tell the driver what you want to work on: crossing the wake, switching edges or your first jumps.",
      "Just starting, or out of practice? Take the 15-minute lesson instead: the instructor spends that time getting you up on the water.",
    ],
    infos: BOARD_INFO,
  },
  "wakeboard-lecon-adulte": {
    nom: "Wakeboard Lesson (15 min)",
    h1: "15-minute wakeboard lesson in Mandelieu, near Cannes",
    unite: "per person",
    dureeTexte: "15 minutes",
    age: "From 10 years old",
    title: "15-Minute Wakeboard Lesson in Mandelieu | €50",
    description: "15-minute wakeboard lesson in Mandelieu, near Cannes: start with a qualified instructor, alone behind the boat. Equipment included, €50, from age 10.",
    accroche: "Fifteen minutes with a state-qualified instructor to nail your first starts.",
    cles: ["15 minutes, ideal for beginners", "From age 10", "State-qualified instructor and equipment included", "You alone behind the boat", "Mornings, meet 15 minutes before"],
    sousTitre: "Learn to wakeboard with an instructor",
    texte: [
      "In wakeboarding, everything happens at the start: knees bent, arms straight, let the boat do the work. The instructor explains the position, then corrects you on each attempt.",
      "Once you are up, you learn to keep your shoulders sideways, as on a snowboard, and to steer the board across the wake. Nobody is waiting for a turn: the fifteen minutes are yours.",
      "Already riding? The lesson is also a good way to fix your stance or prepare a first jump. If you just want to have fun, the 10-minute ride is enough.",
    ],
    infos: BOARD_INFO,
  },
  "ski-nautique-tour-simple": {
    nom: "Water Ski Single Ride",
    h1: "10-minute water ski ride in Mandelieu, near Cannes",
    unite: "per person",
    dureeTexte: "10 minutes",
    age: "From 10 years old",
    title: "10-Minute Water Ski Ride in Mandelieu | €35",
    description: "10-minute water ski ride in Mandelieu, near Cannes, for those who can already ski. Equipment and instructor included, €35 per person, from age 10.",
    accroche: "The pleasure of skiing on a calm sea, ten minutes alone behind the boat.",
    cles: ["10 minutes, for those who can already ski", "From age 10", "You alone behind the boat", "Equipment and instructor included", "Mornings, meet 15 minutes before"],
    sousTitre: "A water ski ride in the Gulf of La Napoule",
    texte: [
      "Learned a few summers ago and it soon comes back to you? The single ride takes you straight onto the water, skis on, for ten minutes behind the boat.",
      "In the morning the Gulf of La Napoule is at its calmest, which makes crossing the wake cleaner and easier. One skier at a time: the driver sets the speed to your level.",
      "If you have never water-skied, choose the 15-minute lesson. It costs €15 more and saves you from spending your ride trying to get up.",
    ],
    infos: BOARD_INFO,
  },
  "ski-nautique-lecon-adulte": {
    nom: "Water Ski Lesson (15 min)",
    h1: "15-minute water ski lesson in Mandelieu, near Cannes",
    unite: "per person",
    dureeTexte: "15 minutes",
    age: "From 10 years old",
    title: "15-Minute Water Ski Lesson in Mandelieu | €50",
    description: "15-minute water ski lesson in Mandelieu, near Cannes: start from age 10 with a qualified instructor, alone behind the boat. Equipment included, €50.",
    accroche: "Your first metres standing on the water, with a state-qualified instructor all to yourself.",
    cles: ["15 minutes, ideal for beginners", "From age 10", "State-qualified instructor and equipment included", "You alone behind the boat", "Mornings, meet 15 minutes before"],
    sousTitre: "Start water skiing with confidence",
    texte: [
      "In water skiing you face forward with a foot on each ski: the position feels natural, which makes it the quickest board sport to pick up. The instructor explains the start before you get going.",
      "They then guide you on each attempt: keep your knees in, don’t pull with your arms, look at the boat. You have fifteen minutes and nobody else on the rope, so there is time to try again.",
      "Feeling more at ease? Use the lesson to cross the wake or learn new moves. Children from age 10 and adults follow the same format, at the same price.",
    ],
    infos: BOARD_INFO,
  },
  "pack-parachute-ascensionnel-bouee-tractee": {
    nom: "Parasailing + Tube Ride Package",
    h1: "Parasailing and tube ride package in Mandelieu, near Cannes",
    court: "Parasailing & Tube*",
    unite: "per person",
    age: "From 3 years old",
    dureeTexte: "For 2, 4, 6…",
    title: "Parasailing + Tube Ride Package, Mandelieu | €65",
    description: "Parasailing and tube ride package in Mandelieu, near Cannes: from age 3, booked for 2, 4, 6… people. €65 per person, one booking.",
    accroche: "First the calm of the sky, then the splashes: two activities in a single booking.",
    cles: ["1 parasailing flight + 1 tube ride", "From age 3, with an adult", "Booked for 2, 4, 6… people", "240 kg combined maximum for parasailing", "No need to swim for the flight"],
    sousTitre: "How your package runs",
    texte: [
      "<strong>1. The flight.</strong> You book the time of your parasailing flight. The boat leaves La Rague beach, you take off from its platform and see the Bay of Cannes from the sky, before landing back on board.",
      "<strong>2. The tube.</strong> Next comes the tube ride. The driver adapts the speed to the group: steady with young children, livelier with friends.",
      "It suits groups who want to do everything together. Bought separately, an adult would pay €50 for the flight and €25 for the tube ride: the package comes to €65.",
    ],
    infos: [
      "<strong>Booking:</strong> for 2, 4, 6… people.",
      "<strong>Age:</strong> from 3 years old, children accompanied by an adult.",
      "<strong>Weight:</strong> 240 kg combined maximum under the parasail canopy.",
      "<strong>Clothing:</strong> swimwear recommended, you get wet on the tube.",
      WEATHER,
    ],
  },
  "parachute-ascensionnel-jet-ski": {
    nom: "Parasailing + Jet Ski Package",
    h1: "Parasailing and jet ski package in Mandelieu, near Cannes",
    court: "Parasailing & Jet Ski*",
    unite: "per person",
    age: "16 years old minimum",
    dureeTexte: "For 2, 4, 6…",
    title: "Parasailing + Jet Ski Package, Mandelieu | €85",
    description: "Parasailing and 30-minute jet ski package in Mandelieu, near Cannes: no licence, from age 16, booked for 2, 4, 6… people. €85 per person.",
    accroche: "The bay from above, then 30 minutes of jet ski, no licence needed, to explore it.",
    cles: ["1 parasailing flight + 30 minutes of jet ski", "16 years old minimum, no boat licence", "Booked for 2, 4, 6… people", "ID required for the jet ski rider", "240 kg combined maximum for parasailing", "Fuel and insurance included"],
    sousTitre: "Sky and sea in the same outing",
    texte: [
      "You start with parasailing, at the time you booked. From the boat’s platform you rise above the Bay of Cannes and get a view of the playground that comes next.",
      "Then it is time for the briefing: controls, safety distances, speed-restricted areas. You set off for 30 minutes of jet skiing in the Gulf of La Napoule.",
      "This is our best-selling package. It suits beginners: neither activity requires experience or a licence.",
    ],
    infos: [
      "<strong>Booking:</strong> for 2, 4, 6… people.",
      "<strong>Age:</strong> 16 minimum, with a signed <a href=\"/formulaire-attestation-dautorisation-mineure/\">parental consent form</a> (in French) from 16 to 18.",
      "<strong>ID:</strong> required for the jet ski rider, not for the passenger.",
      "<strong>Weight:</strong> 240 kg combined maximum under the parasail canopy.",
      "<strong>Included:</strong> fuel, insurance and life jacket.",
      POUCH,
      WEATHER,
    ],
  },
};

// --- Activity pages ---------------------------------------------------------------
const JET_SKI_BENEFITS = [
  { titre: "Total freedom", texte: "Our jet skis need no licence! Ride without the paperwork.", icone: "sansPermis" },
  { titre: "The best price", texte: "One or two on a jet ski, the price stays the same: double win!", icone: "etiquette" },
  { titre: "Quality equipment", texte: "Equipment for your comfort and safety is included.", icone: "gilet" },
  { titre: "Stunning setting", texte: "Discover the bay of Théoule from the sea and, who knows, you might even meet dolphins!", icone: "paysage" },
  { titre: "We adapt to you!", texte: "For two or as a group: our different options give you total flexibility.", icone: "reglage" },
];

export const activitesEn = {
  "parachute-ascensionnel": {
    title: "Parasailing Cannes – Mandelieu, Théoule | From €40",
    description: "Parasailing near Cannes, in Mandelieu: take off from the boat facing the Bay of Cannes and the Lérins Islands. From age 3, from €40. Book online!",
    nom: "Parasailing",
    h1: "Parasailing in the Bay of Cannes, from Mandelieu",
    kicker: "Fly with us!",
    tagline: "Bay of Cannes · Mandelieu · Théoule-sur-Mer",
    faits: [["From", "age 3"], ["Up to", "5 people"], ["From", "€40"]],
    intro: {
      eyebrow: "A sensational experience",
      titre: "Your parasailing flight near Cannes",
      textes: [
        "Welcome to Mandelieu Watersports, where the sky becomes your playground. Soar above the sparkling waters of the bays of Mandelieu, Cannes and Théoule-sur-Mer.",
        "Enjoy a 360° panoramic view between sky and sea. You will see the bay like never before, between the majestic Esterel massif and the Lérins Islands.",
        "Take-off from the boat, fly as a pair, a trio or up to 5 people: our water sports centre in Mandelieu-la-Napoule is 5 minutes from Théoule-sur-Mer and 15 minutes from Cannes.",
      ],
    },
    essentiel: {
      titre: "Key facts",
      items: [
        ["From age 3", "Children welcome with an adult.", "enfant"],
        ["Up to 5 under the canopy", "Fly as two, three, four or five, within 245 kg combined.", "parachute"],
        ["State-licensed pilot", "A professional team equips you and stays with you at every step.", "medaille"],
        ["No vertigo", "No direct contact with the ground, so no feeling of vertigo. No need to swim.", "nuage"],
      ],
    },
    comment: {
      titre: "How does it work?",
      etapes: [
        { titre: "The briefing", texte: "When you arrive at the centre, a briefing explains how the parasail works and the rules on the water.", icone: "briefing" },
        { titre: "On board", texte: "You board our state-of-the-art parasailing boat. Music and smiles guaranteed, with an experienced, state-licensed pilot.", icone: "bateau" },
        { titre: "Take-off!", texte: "You fly off as two, three, four or five from the boat’s platform. Your hands stay free to enjoy every moment, then you land gently on board.", icone: "envol" },
      ],
    },
    avantages: {
      titre: "Why go parasailing with us",
      intro: "At Mandelieu Watersports, we are determined to make your flight unforgettable. Here is what you will love:",
      items: [
        { titre: "Total freedom", texte: "Fly like a bird above the bay of Cannes – Mandelieu – Théoule-sur-Mer!", icone: "oiseau" },
        { titre: "No vertigo!", texte: "Total escape without vertigo: you have no direct contact with the ground.", icone: "nuage" },
        { titre: "Quality equipment", texte: "Your comfort and safety are guaranteed by our professional team.", icone: "gilet" },
        { titre: "Stunning setting", texte: "The bay of Cannes – Mandelieu – Théoule-sur-Mer seen from the sky. What could be better?", icone: "paysage" },
        { titre: "We adapt to you!", texte: "As a pair or a group, our options give you total flexibility.", icone: "reglage" },
      ],
    },
    sections: [
      {
        eyebrow: "Good to know",
        titre: "Parasailing in Théoule and Mandelieu: the sky is your playground",
        textes: [
          "Parasailing with Mandelieu Watersports gives you the sky! Feel the freedom of floating above the turquoise Mediterranean, with no vertigo and no need to swim.",
          "Open to everyone from age 3 (with an adult). Gentle take-off and landing directly from the boat’s platform.",
        ],
      },
      {
        eyebrow: "Safety",
        titre: "State-licensed pilots, from the Gulf of La Napoule to the Lérins Islands",
        textes: [
          "Our experienced, state-licensed parasailing pilots are with you at every step of this thrilling adventure.",
          "Our teams carry out rigorous equipment checks to guarantee your comfort and safety. Great atmosphere on the boat! Booking recommended.",
        ],
      },
    ],
    video: { titre: "A flight on video", texte: "Take-off, 360° views over the Esterel and the Lérins Islands, gentle landing: relive a flight as if you were there." },
  },

  "location-jet-ski": {
    title: "Jet Ski Rental Cannes – Mandelieu | No Licence",
    description: "Jet ski rental near Cannes, in Mandelieu, no licence needed: 30 min, 45 min or 1 hour from €90, alone or for two, briefing included. Book online!",
    nom: "Jet ski rental",
    h1: "Jet ski rental near Cannes, no licence needed",
    kicker: "Endless fun in Mandelieu – Théoule!",
    tagline: "No licence · Supervised by approved instructors",
    faits: [["No", "licence needed"], ["Alone or for two", "same price"], ["From", "€90"]],
    intro: {
      eyebrow: "Jet ski rental, no licence",
      titre: "Jet ski without a licence in Mandelieu, near Cannes and Théoule",
      textes: [
        "Welcome to Mandelieu Watersports, your home port for jet ski rental with no licence! Dream of feeling the adrenaline of the waves without the hassle of a licence? Our jet ski rental is the answer.",
        "Dive into a world of speed and fun, where every turn and every splash brings you closer to total freedom.",
        "No coastal licence needed: after a briefing with a state-qualified instructor, you ride your jet ski freely in the Gulf of La Napoule. Perfect for a first jet ski experience!",
      ],
    },
    essentiel: {
      titre: "Key facts",
      items: [
        ["No boat licence", "Our machines are powerful and easy to handle, even for beginners.", "sansPermis"],
        ["Alone or for two", "The price is the same, one or two on the jet ski.", "duo"],
        ["All inclusive", "Fuel, equipment and insurance included.", "carburant"],
        ["ID required", "Required for the rider, from age 16, not for the passenger. Parental consent from 16 to 18.", "identite"],
      ],
    },
    comment: {
      titre: "How does it work?",
      etapes: [
        { titre: "The briefing", texte: "When you arrive at the centre, a briefing explains how the machine works and the rules on the water.", icone: "briefing" },
        { titre: "Off you go!", texte: "You set off on your jet ski, fuel, equipment and insurance included, for 30 minutes, 45 minutes or 1 hour of free riding. Your ticket is valid from 11 am to 5 pm.", icone: "jetski" },
        { titre: "ID", texte: "Riders from 16 years old, with parental consent from 16 to 18. ID required for the rider, not for the passenger.", icone: "identite" },
      ],
    },
    avantages: {
      titre: "Why rent a jet ski with us",
      intro: "At Mandelieu Watersports, we are determined to make your jet ski experience unforgettable:",
      items: JET_SKI_BENEFITS,
    },
    sections: [
      {
        eyebrow: "Speed without the hassle",
        titre: "Jet ski rental in Mandelieu, Théoule-sur-Mer and Cannes",
        textes: [
          "Rent your jet ski for 30 minutes, 45 minutes or 1 hour of free riding from La Rague beach, no licence needed.",
          "Jet ski rental gives you the freedom to ride the turquoise Mediterranean without the paperwork of a licence. Our machines are powerful and easy to handle: a pleasant ride, even for beginners.",
        ],
      },
      {
        eyebrow: "For all adrenaline lovers",
        titre: "Beginner or experienced rider, go for it!",
        textes: [
          "You must be 16 to ride; children can come as passengers from age 4, with an adult. Our sessions plunge you into a world of thrills, with the bay of Mandelieu – Théoule as your playground. Beginner or expert, everyone finds their pace.",
          "Our experienced instructors are with you at every step: a detailed briefing to get started with confidence and expert tips to make the most of your rental.",
        ],
      },
    ],
    video: { titre: "Jet ski rental on video", texte: "Picture yourself gliding over the waves, wind in your hair: the promise of a unique experience from La Rague beach." },
  },

  "randonnee-jet-ski": {
    title: "Jet Ski Tours Cannes – Lérins Islands & Esterel",
    description: "Guided jet ski tours near Cannes, no licence needed, from Mandelieu: Lérins Islands, Esterel calanques, sunset. From €130. Book online!",
    nom: "Jet ski tours",
    h1: "Jet ski tours in the Bay of Cannes, from Mandelieu",
    kicker: "Jet ski tours, no licence needed!",
    tagline: "Lérins Islands · Esterel massif",
    faits: [["No", "licence needed"], ["3 tours", "1 to 2 hours"], ["From", "€130"]],
    tarifsTitre: "3 unique tours in an exceptional setting",
    intro: {
      eyebrow: "Guided by approved instructors",
      titre: "Guided jet ski tours: Bay of Cannes, Lérins and Esterel",
      textes: [
        "Welcome to Mandelieu Watersports, your gateway to unforgettable jet ski tours, no licence needed, in the bay of Cannes – Mandelieu – Théoule! Our tours combine the thrill of jet skiing with the splendour of Mediterranean landscapes.",
        "Get ready to ride the waves, discover hidden coves and immerse yourself in a unique adventure on our latest-generation jet skis.",
      ],
    },
    avantages: {
      titre: "Why take a jet ski tour with us",
      intro: "At Mandelieu Watersports, we are determined to make your tour unforgettable:",
      items: JET_SKI_BENEFITS,
    },
    sections: [
      {
        eyebrow: "Breakfast tour",
        titre: "Breakfast, then off to the Lérins Islands and the Esterel",
        textes: [
          "Start your day in style with breakfast facing the sea on our pontoon. Enjoy this special moment to chat with our experienced instructors and meet other adventurers.",
          "Then set off for two hours of total escape: dive into the crystal-clear waters around the Lérins Islands and the Esterel massif. Departs at 9 am (9:30 am in April and May), meet 30 minutes before.",
        ],
        lien: { label: "Book the breakfast tour" },
      },
      {
        eyebrow: "Sunset tour",
        titre: "Sunset over the Esterel massif, facing Théoule",
        textes: [
          "Dive into a palette of dazzling colours. Picture yourself on a jet ski, crossing calm waters while the sun sets the sky alight.",
          "Explore the mysterious landscapes and hidden coves of the Esterel, a secret gem of the French Riviera. From 16 years old, solo or for two: fuel, equipment and insurance included. Departures at 6 pm and 7 pm (6 pm only in April and May), meet 30 minutes before.",
        ],
        lien: { label: "Book the sunset tour" },
      },
      {
        eyebrow: "Midday tour",
        titre: "Midday tour: the calanques of Théoule-sur-Mer in full sun",
        textes: [
          "The midday tour takes you on a sunny adventure between turquoise sea and volcanic cliffs. Explore the hidden coves and wild landscapes of the Esterel in brilliant light.",
          "A lively, refreshing outing, ideal with friends, as a couple or with family. Meet at 11:30 am, depart at 12 pm.",
        ],
        lien: { label: "Book the midday tour" },
      },
    ],
    choisir: {
      titre: "Which tour should you choose?",
      intro: "Each one has its own charm, from dusk in the Esterel to early morning towards the Lérins Islands. Pick the one that matches your sense of adventure:",
      items: [
        { titre: "Breakfast (2 h)", texte: "The fresh energy of the morning and twice the thrills: an extra hour of total escape as far as the Lérins Islands." },
        { titre: "Midday (1 h)", texte: "A lively outing in the sun, between turquoise sea and the volcanic cliffs of the Esterel." },
        { titre: "Sunset (1 h)", texte: "The warm evening colours on calm waters: ideal for a romantic memory or a moment with friends." },
      ],
    },
    destinations: {
      titre: "Our jet ski routes between Cannes, Mandelieu and Théoule",
      items: [
        { titre: "Towards the Esterel", texte: "A remarkable volcanic site of the French Riviera: the fiery red rocks plunge into the deep blue sea, between maquis hills, hidden coves and impressive calanques." },
        { titre: "Towards the Lérins Islands", texte: "With the breakfast tour: an idyllic, unspoilt setting where turquoise pools meet umbrella pines, between the mystery of the Man in the Iron Mask and the peace of the Cistercian monks." },
      ],
      conclusion: "If luck is on our side, you may meet dolphins and sunfish during the swim breaks in the warm Mediterranean.",
    },
    video: { titre: "Jet ski tours on video", texte: "Secret coves, calanques, turquoise water… the perfect combination for an unforgettable day." },
  },

  "bouee-tractee": {
    title: "Towable Tube Rides near Cannes – Mandelieu, Théoule",
    description: "Towable tube rides in Mandelieu, near Cannes and Théoule: sofa or flat tube, 2 to 8 people, from €20. Ticket online or on site, 9 am–6 pm.",
    nom: "Tube rides",
    h1: "Towable tube rides in Mandelieu, near Cannes",
    kicker: "Hold on tight, it’s going to be bumpy!",
    tagline: "Tube · Sofa · Up to 8 people",
    faits: [["Up to", "8 people"], ["Ticket valid", "9 am – 6 pm"], ["From", "€20"]],
    intro: {
      eyebrow: "Love a thrill?",
      titre: "Laughs guaranteed in the Gulf of La Napoule!",
      textes: [
        "Buy your ticket online or come straight to the centre: it is valid from 9 am to 6 pm. You need to be at least 2 to ride.",
        "Towed by the boat, the tube gives you intense speed and adrenaline. Perfect with friends, family, for a birthday or a stag or hen party.",
      ],
    },
    essentiel: {
      titre: "Key facts",
      items: [
        ["From age 3", "Supervised and open to all, children with an adult.", "enfant"],
        ["2 to 8 people", "Pick your favourite tube when you arrive: sofa (8 seats) or flat (6 seats).", "bouee"],
        ["Adapted speed", "Our professional team drives at your pace, safely.", "vitesse"],
        ["Checked equipment", "Our technical team checks the equipment and sea conditions before every ride.", "controle"],
      ],
    },
    sections: [
      {
        eyebrow: "Supervised and safe",
        titre: "Crazy moments, in complete safety",
        textes: [
          "Want to have a crazy time and lots of fun? We are here for you, in a supervised and safe setting.",
          "Our technical team checks the equipment and the conditions before every ride for your safety. Come and have fun with a professional team and equipment.",
        ],
      },
    ],
  },

  wakeboard: {
    title: "Wakeboarding near Cannes – Mandelieu | Rides & Lessons",
    description: "Wakeboarding in Mandelieu, near Cannes and Théoule: rides from €35, lessons with a state-qualified instructor, calm morning sea.",
    nom: "Wakeboard",
    h1: "Wakeboarding in Mandelieu – Théoule",
    kicker: "A unique gliding feeling",
    tagline: "Beginners · Improvers · State-qualified instructor",
    faits: [["Single ride", "€35"], ["Lesson", "€50"], ["Mornings", "calm sea"]],
    tarifsTitre: "Wakeboard: our prices",
    intro: {
      eyebrow: "Board sports",
      titre: "Wakeboarding in the Gulf of La Napoule: from your first rides",
      textes: [
        "Towed by a boat like water skiing, but standing sideways (like snowboarding or skateboarding), you ride the wake after a few tries, and may even try jumps off it.",
        "Wakeboarding is without doubt one of the most accessible water board sports. In a friendly atmosphere, from beginner to improver, with a state-qualified instructor, from 10 years old.",
      ],
    },
    essentiel: {
      titre: "Why wakeboard with us?",
      items: [
        ["A unique feeling", "Wakeboarding gives you that gliding feeling very quickly. Sessions are preferably in the morning, on a calm sea.", "glisse"],
        ["Expert tips", "Your driver is a real board-sports pro: he helps you get up, then master new tricks.", "conseil"],
        ["10-ride pass", "€299, on request only: ideal to progress all season long.", "repetition"],
      ],
    },
    sections: [],
  },

  "ski-nautique": {
    title: "Water Skiing near Cannes – Mandelieu | Lessons & Rides",
    description: "Water skiing in Mandelieu, near Théoule and Cannes: rides from €35, lessons with a state-qualified instructor, from age 10.",
    nom: "Water skiing",
    h1: "Water skiing in Mandelieu – Théoule",
    kicker: "The quickest board sport to learn",
    tagline: "From age 10 · State-qualified instructor",
    faits: [["Single ride", "€35"], ["Lesson", "€50"], ["From", "age 10"]],
    intro: {
      eyebrow: "Board sports",
      titre: "Water skiing in Mandelieu, from age 10",
      textes: [
        "From your very first rides, discover a unique gliding feeling with water skiing. It is so instinctive that it is the quickest board sport to learn!",
        "Towed by a boat like wakeboarding, but facing forward, you ski the wake after a few tries, and may even try jumps off it.",
      ],
    },
    essentiel: {
      titre: "Why water ski with us?",
      items: [
        ["From age 10", "From beginner to improver, alone behind the boat.", "enfant"],
        ["State-qualified instructor", "In a friendly atmosphere, your driver guides you from the first ride.", "medaille"],
        ["10-ride pass", "€299, on request only: ideal to progress all season long.", "repetition"],
      ],
    },
    sections: [
      {
        eyebrow: "Water skiing, supervised by professionals",
        titre: "The easiest board sport",
        textes: [
          "Water skiing is without doubt the easiest water board sport. Sessions are preferably in the morning, when conditions are best, on a calm sea.",
          "Your driver gives you the keys to get up if you are a beginner, and tips to master new moves if you are more advanced.",
        ],
      },
    ],
  },
};

// --- FAQ ------------------------------------------------------------------------------
export const questionsEn = [
  { q: "Where can I do water sports near Cannes?", r: "Just next to Cannes, Mandelieu Watersports offers a wide range of activities to make the most of the French Riviera: parasailing, jet ski rental, jet ski tours, wakeboarding, water skiing and tube rides, all from La Rague beach in Mandelieu-la-Napoule.", pages: [] },
  { q: "How do I book parasailing?", r: ["Three simple steps:", "1. Check the participants’ ages: flights are open from age 3, children with an adult.", "2. Book your slot online from the flight page (secure deposit) or by phone on +33 6 65 48 06 06.", "3. Meet us at the Mandelieu Watersports centre on La Rague beach."], pages: ["parachute-ascensionnel"] },
  { q: "Do I need to be able to swim to go parasailing?", r: "No. Take-off and landing are on the boat’s platform: you never go in the water. Your hands stay free during the whole flight, which you can do in your swimsuit or in your clothes.", pages: ["parachute-ascensionnel"] },
  { q: "Will I get vertigo while parasailing?", r: "No: you have no direct contact with the ground, so there is no feeling of vertigo.", pages: ["parachute-ascensionnel"] },
  { q: "How many people can fly together?", r: "Up to 5 people fly together under the canopy, within a combined weight of 245 kg.", pages: ["parachute-ascensionnel"] },
  { q: "Where can I ride a jet ski in Cannes?", r: "For jet ski near Cannes with no licence, come to Mandelieu Watersports. Our centre in Mandelieu offers jet ski rental and guided tours to explore the Bay of Cannes, the Lérins Islands and the Esterel.", pages: ["location-jet-ski", "randonnee-jet-ski"] },
  { q: "How much does a jet ski cost?", r: ["Jet ski rental, no licence: €90 for 30 minutes, €120 for 45 minutes and €160 for one hour (price per jet ski, alone or for two).", "Jet ski tours: €130 for the sunset or midday tour (1 hour), €200 for the 2-hour breakfast tour to the Lérins Islands and the Esterel."], pages: ["location-jet-ski", "randonnee-jet-ski"] },
  { q: "Can I ride a jet ski without a licence?", r: "Yes. At Mandelieu Watersports, our rentals and tours need no boat licence and are supervised by qualified instructors. Drivers must be at least 16.", pages: ["location-jet-ski", "randonnee-jet-ski"] },
  { q: "What documents should I bring for the jet ski?", r: "ID is required for the rider, from age 16; the passenger does not need any. Riders aged 16 to 18 must also bring the signed parental consent form.", pages: ["location-jet-ski", "randonnee-jet-ski"] },
  { q: "Do I need to book the tube ride?", r: "Buy your ticket online or come straight to the centre: it is valid from 9 am to 6 pm. You need at least 2 people and up to 8 can ride at once. Choose your tube when you arrive.", pages: ["bouee-tractee"] },
  { q: "When is the best time for wakeboarding and water skiing?", r: "Board sports sessions are preferably in the morning, when the sea is calm. They are supervised by a state-qualified instructor.", pages: ["wakeboard", "ski-nautique"] },
  { q: "What happens if the weather is bad?", r: "Your activity is 100% refundable if the weather is unfavourable or on presentation of a medical certificate.", pages: ["parachute-ascensionnel", "location-jet-ski", "randonnee-jet-ski", "bouee-tractee", "wakeboard", "ski-nautique"] },
  { q: "Do you speak English?", r: "Yes: our team speaks English, German, Italian and Russian.", pages: [] },
];

// --- Local area -------------------------------------------------------------------------
export const zoneEn = {
  lieux: [
    { titre: "Mandelieu-la-Napoule & Port la Napoule", texte: "Our centre is on La Rague beach, at the port of La Rague, between Port la Napoule and Théoule-sur-Mer, at the far end of the Gulf of La Napoule. Parking nearby.", icone: "repere" },
    { titre: "From Cannes", texte: "About fifteen minutes from central Cannes (A8, exit 40): our outings take you straight into the Bay of Cannes and out to the Lérins Islands.", icone: "voiture" },
    { titre: "From Théoule-sur-Mer", texte: "5 minutes from Théoule-sur-Mer along the coast road: the red coves of the Esterel start right next to the centre.", icone: "corniche" },
  ],
};
export const zonePourEn = {
  accueil: { titre: "Water sports in Mandelieu, next to Cannes and Théoule-sur-Mer", intro: "Holidaying in Cannes, staying in Mandelieu-la-Napoule or Théoule-sur-Mer: our centre on the Gulf of La Napoule is just minutes away. Jet ski, parasailing, tube rides, wakeboarding and water skiing in one place." },
  "parachute-ascensionnel": { titre: "Parasailing in Mandelieu, near Cannes and Théoule-sur-Mer", intro: "Flights take off from La Rague beach and soar over the whole Gulf of La Napoule: views over the Bay of Cannes, the Lérins Islands and the Esterel, minutes from Cannes and Théoule-sur-Mer." },
  "location-jet-ski": { titre: "Jet ski rental in Mandelieu, next to Cannes and Théoule", intro: "Fancy a jet ski in Cannes or Théoule-sur-Mer? Our centre in Mandelieu-la-Napoule is the ideal starting point: the Bay of Cannes and the coves of the Esterel are minutes away by water." },
  "randonnee-jet-ski": { titre: "Jet ski tours in the Bay of Cannes from Mandelieu", intro: "Our jet ski tours leave from Mandelieu-la-Napoule to explore the Bay of Cannes, the Lérins Islands and the calanques of Théoule-sur-Mer, guided by a state-qualified instructor." },
  "bouee-tractee": { titre: "Tube rides in Mandelieu, between Cannes and Théoule-sur-Mer", intro: "Laughs guaranteed in the Gulf of La Napoule: tube rides leave from La Rague beach, minutes from Cannes and Théoule-sur-Mer, every day from 9 am to 6 pm." },
  wakeboard: { titre: "Wakeboarding in Mandelieu, near Cannes and Théoule-sur-Mer", intro: "In the morning, the Gulf of La Napoule offers a calm sea, ideal for wakeboarding and water skiing: a spot minutes from Cannes and Théoule-sur-Mer." },
  "ski-nautique": { titre: "Water skiing in Mandelieu, near Cannes and Théoule-sur-Mer", intro: "Learn or improve your water skiing in the Gulf of La Napoule, on the calm morning water, minutes from Cannes and Théoule-sur-Mer." },
};

// --- Packages ---------------------------------------------------------------------------
export const packsEn = {
  "pack-parachute-ascensionnel-bouee-tractee": {
    kicker: "Parasailing + Tube Ride",
    ticks: ["<strong>Parasailing + tube:</strong> one parasailing flight + one tube ride (30 min of activities)", "Booked for 2, 4, 6… people", "Maximum combined weight for parasailing: 240 kg (up to 5 people)"],
    resume: "One parasailing flight + one tube ride · for 2, 4, 6…",
  },
  "parachute-ascensionnel-jet-ski": {
    kicker: "Parasailing + Jet Ski Rental",
    ticks: ["<strong>Parasailing + jet ski:</strong> one parasailing flight + 30 minutes of jet ski", "Booked for 2, 4, 6… people", "Maximum combined weight for parasailing: 240 kg", "Jet ski supervised by an instructor, no boat licence needed"],
    resume: "One parasailing flight + 30 min of jet ski, no licence · for 2, 4, 6…",
  },
};

// --- Menus --------------------------------------------------------------------------------
export const activitesMenuEn = [
  { label: "Jet Ski Tours", sous: "Lérins Islands, Esterel" },
  { label: "Jet Ski Rental", sous: "No licence, supervised" },
  { label: "Parasailing", sous: "From age 3, up to 5 people" },
  { label: "Tube Rides", sous: "Tube & sofa" },
  { label: "Wakeboard", sous: "Board sports" },
  { label: "Water Skiing", sous: "Board sports" },
];

// --- Lérins Islands landing page ----------------------------------------------------------
export const lerinsEn = {
  nom: "Lérins Islands by jet ski",
  title: "Jet Ski to the Lérins Islands from Mandelieu – Cannes",
  description: "Jet ski to the Lérins Islands from Mandelieu, near Cannes: Sainte-Marguerite, Saint-Honorat, turquoise water. No licence needed, from €160.",
  h1: "The Lérins Islands by jet ski, from Mandelieu",
  kicker: "Jet ski tour, no licence needed",
  tagline: "Sainte-Marguerite · Saint-Honorat",
  faits: [["No", "licence needed"], ["2 options", "1 h or 2 h"], ["From", "€160"]],
  intro: "Off the coast of Cannes, the Lérins Islands are one of the most beautiful places on the French Riviera to discover by jet ski. From our centre on La Rague beach, in Mandelieu-la-Napoule, two options take you there, no boat licence needed.",
  sections: [
    {
      titre: "Two ways to reach the Lérins Islands by jet ski",
      html: [
        "<ul><li><strong><a href=\"/en/product/breakfast-jet-ski-tour-lerins/\">The breakfast tour (2 h, €200 per jet ski)</a></strong>: breakfast facing the sea on our pontoon, then a two-hour tour guided by an instructor to the Lérins Islands and the Esterel. Departs at 9 am (9:30 am in April and May), meet 30 minutes before.</li><li><strong><a href=\"/en/product/jet-ski-rental-1-hour/\">The one-hour rental (€160 per jet ski)</a></strong>: the only rental length that lets you reach the islands on your own. We give you our best route tips before you leave.</li></ul>",
        "<p>In both cases the price is per jet ski, alone or for two, fuel, equipment and insurance included. Drivers from 16, with ID.</p>",
      ],
    },
    {
      titre: "Sainte-Marguerite island and the Fort Royal",
      html: ["<p>The largest of the Lérins Islands is covered with pine and eucalyptus forest. On its northern tip stands the Fort Royal, the state prison where the mysterious Man in the Iron Mask was held at the end of the 17th century. From the sea, you ride along its rocky shores and small coves.</p>"],
    },
    {
      titre: "Saint-Honorat island and its monks",
      html: ["<p>Smaller and wilder, Saint-Honorat belongs to a community of Cistercian monks who live there and grow vines. Its abbey and its fortified monastery, standing at the water’s edge, offer one of the finest views of the Bay of Cannes.</p>"],
    },
    {
      titre: "Between the two islands: turquoise water",
      html: [
        "<p>The passage between Sainte-Marguerite and Saint-Honorat is famous for its clear, turquoise water over sandy seabeds and protected Posidonia seagrass meadows. Slow down to enjoy the scenery and respect this fragile environment.</p>",
        "<p>With a bit of luck, you will meet dolphins or sunfish on the way.</p>",
      ],
    },
    {
      titre: "The ride from Mandelieu",
      html: [
        "<p>From La Rague beach, you cross the Gulf of La Napoule along the coast, with views of the Château de la Napoule, the Bay of Cannes and the Esterel. Near the shore the speed is limited: the briefing tells you where you can open the throttle.</p>",
        "<p>If the sea is rough, the route can be switched to the Esterel; if the outing cannot go ahead, it is postponed or 100% refunded.</p>",
      ],
    },
  ],
  faq: [
    { q: "How long does it take to reach the Lérins Islands by jet ski?", r: "Allow at least a one-hour rental for the round trip from Mandelieu. The 2-hour breakfast tour gives you time to enjoy both the islands and the Esterel." },
    { q: "Do I need a licence to ride a jet ski to the Lérins Islands?", r: "No: our tours and rentals need no boat licence, after a briefing by a qualified instructor. Drivers from 16 years old." },
  ],
};

// --- Jet ski guides (/en/guides/) ------------------------------------------------------
URLS_EN["/guides/"] = "/en/guides/";
URLS_EN["/guides/jet-ski-sans-permis/"] = "/en/guides/jet-ski-no-licence/";
URLS_EN["/guides/prix-jet-ski-cannes/"] = "/en/guides/jet-ski-prices-cannes/";
URLS_EN["/guides/que-voir-en-jet-ski-cannes/"] = "/en/guides/what-to-see-jet-ski-cannes/";

export const hubGuidesEn = {
  nom: "Jet ski guides",
  title: "Jet Ski Guides Cannes – Mandelieu: Tips, Prices",
  description: "Our guides to plan your jet ski outing near Cannes: jet ski with no licence, prices, the Lérins Islands and the best spots of the Esterel.",
  h1: "Jet ski guides around Cannes",
  lead: "Age, prices, routes: our tips to plan your jet ski outing with no licence between Cannes, Mandelieu and Théoule-sur-Mer.",
};

export const guidesEn = {
  "jet-ski-sans-permis": {
    nom: "Jet ski with no licence",
    title: "Jet Ski with No Licence near Cannes: Age, Rules",
    description: "Jet ski with no licence near Cannes: minimum age, ID, briefing, how it works and safety rules. The complete guide by Mandelieu Watersports.",
    h1: "Jet ski with no licence: age, rules and how it works",
    kicker: "Practical guide",
    resume: "Minimum age, documents, briefing, safety: everything you need to know before riding a jet ski with no licence near Cannes.",
    intro: "Riding a jet ski without a boat licence is possible: you simply go through a water sports centre that supervises the activity. Here is how it works at Mandelieu Watersports, on La Rague beach, between Cannes and Théoule-sur-Mer.",
    sections: [
      { titre: "Can you really ride a jet ski with no licence?", html: [
        "<p>Yes. No coastal licence is required when you rent a jet ski from a water sports centre that supervises the outing: a qualified instructor explains the machine and the navigation rules, and the outing takes place within the framework set by the centre (riding area, instructions, times).</p>",
        "<p>We offer two options: <a href=\"/en/jet-ski-rental-cannes/\">jet ski rental with no licence</a> (30 min, 45 min or 1 hour of free riding in the Gulf of La Napoule) and <a href=\"/en/jet-ski-tours-cannes/\">jet ski tours</a>, where you follow an instructor to the Esterel or the Lérins Islands.</p>",
      ] },
      { titre: "What is the minimum age?", html: [
        "<ul><li><strong>Driver:</strong> from 16 years old. Riders aged 16 to 18 bring a signed parental consent form.</li><li><strong>Passenger:</strong> children can ride behind an adult from 4 years old.</li></ul>",
        "<p>The price is the same whether you are one or two on the jet ski: ideal to share the driving as a couple, with friends or with a teenager.</p>",
      ] },
      { titre: "What documents should you bring?", html: [
        "<p><strong>ID is required for every rider</strong>; the passenger does not need any. For a 16 or 17-year-old driver, add the signed parental consent form.</p>",
        "<p>Bring a swimsuit, sun cream and sunglasses with a strap. Life jacket, fuel and insurance are provided.</p>",
      ] },
      { titre: "How does an outing work?", html: [
        "<ol><li><strong>Welcome and briefing</strong> at the centre: how the machine works, accelerating, braking, right-of-way rules and areas to respect.</li><li><strong>Assisted start</strong>: the instructor helps you get to grips with the machine near the pontoon.</li><li><strong>Riding</strong>: freely in the area shown for a rental, or in line behind the instructor on a tour.</li><li><strong>Return</strong> to the pontoon at the agreed time.</li></ol>",
      ] },
      { titre: "Safety rules to know", html: [
        "<ul><li>Near the shore, speed is limited to 5 knots within the 300-metre coastal strip: leave and come back slowly.</li><li>Life jacket worn at all times and kill-switch lanyard attached to your wrist.</li><li>Keep your distance from swimmers, divers and other boats.</li><li>No alcohol before riding.</li></ul>",
        "<p>In bad weather, your outing is postponed or fully refunded.</p>",
      ] },
      { titre: "Rental or tour: which one?", html: [
        "<p>For a first try or a moment of freedom, the <strong>30-minute rental</strong> is enough to have fun. To discover the coast, the <strong>guided tour</strong> takes you further in complete safety: Esterel calanques, sunset facing Théoule or the <a href=\"/en/jet-ski-lerins-islands/\">Lérins Islands</a>.</p>",
      ] },
    ],
    faq: [
      { q: "Do I need to be able to swim to ride a jet ski?", r: "A life jacket is compulsory and worn during the whole outing. Let us know if you are not comfortable in the water: the instructor will adapt his advice." },
      { q: "Can two people ride a jet ski with no licence?", r: "Yes: the jet ski takes two people and the price stays the same. Both can take turns driving if they are at least 16 and have ID." },
      { q: "Do I need to book?", r: "It is recommended in summer to secure your slot. Your rental ticket is valid from 11 am to 5 pm on the day you choose: come whenever you like within that window." },
    ],
  },
  "prix-jet-ski-cannes": {
    nom: "Jet ski prices in Cannes",
    title: "How Much Is a Jet Ski in Cannes? Rental & Tours",
    description: "How much does a jet ski cost in Cannes? Rental with no licence from €90 for 30 min, guided tours from €130: detailed prices and what is included.",
    h1: "How much does a jet ski cost in Cannes?",
    kicker: "Price guide",
    resume: "Rental by the half hour or the hour, tours, packages: jet ski prices around Cannes and what is included.",
    intro: "In the Bay of Cannes, the price of a jet ski mainly depends on the length and the format: free-riding rental or guided tour. Here are our prices, VAT included, and what they include.",
    sections: [
      { titre: "Jet ski rental prices (no licence)", html: [
        "<table class=\"tableau\"><thead><tr><th scope=\"col\">Length</th><th scope=\"col\">Price per jet ski</th></tr></thead><tbody><tr><td><a href=\"/en/product/jet-ski-rental-30-minutes/\">30 minutes</a></td><td>€90</td></tr><tr><td><a href=\"/en/product/jet-ski-rental-45-minutes/\">45 minutes</a></td><td>€120</td></tr><tr><td><a href=\"/en/product/jet-ski-rental-1-hour/\">1 hour</a></td><td>€160</td></tr></tbody></table>",
        "<p>Prices are <strong>per jet ski, alone or for two</strong>: for two people, half an hour works out at €45 each.</p>",
      ] },
      { titre: "Jet ski tour prices", html: [
        "<table class=\"tableau\"><thead><tr><th scope=\"col\">Tour</th><th scope=\"col\">Length</th><th scope=\"col\">Price per jet ski</th></tr></thead><tbody><tr><td><a href=\"/en/product/midday-jet-ski-tour/\">Midday tour</a> (Esterel)</td><td>1 h</td><td>€130</td></tr><tr><td><a href=\"/en/product/sunset-jet-ski-tour/\">Sunset tour</a> (Esterel)</td><td>1 h</td><td>€130</td></tr><tr><td><a href=\"/en/product/breakfast-jet-ski-tour-lerins/\">Breakfast tour</a> (Lérins Islands)</td><td>2 h</td><td>€200</td></tr></tbody></table>",
        "<p>Tours are led by an instructor who picks the route according to the weather: they let you go further than a rental, in complete safety.</p>",
      ] },
      { titre: "What is included", html: [
        "<ul><li>Fuel</li><li>Life jacket and equipment</li><li>Insurance</li><li>Briefing by a qualified instructor</li><li>Breakfast on the pontoon for the morning tour</li></ul>",
        "<p>Our prices include VAT (20%). If the weather is unfavourable, the activity is postponed or 100% refunded.</p>",
      ] },
      { titre: "How to pay less", html: [
        "<ul><li><strong>Share the jet ski</strong>: the price is the same for one or two people.</li><li><strong>Combine activities</strong>: the <a href=\"/en/product/parasailing-jet-ski-package/\">parasailing + jet ski package</a> is €85 per person (booked for 2, 4, 6… people).</li><li><strong>Give it as a gift</strong>: a gift voucher is available online.</li></ul>",
      ] },
      { titre: "And elsewhere around Cannes?", html: [
        "<p>As a rough guide, around the Bay of Cannes, half an hour of jet ski with no licence usually costs between €90 and €120 depending on the machine and the departure point. Always compare what is included (fuel, insurance, briefing) and check whether the price is per person or per jet ski.</p>",
        "<p>Leaving from Mandelieu, at the far end of the Gulf of La Napoule, gives quick access to the Esterel, Théoule-sur-Mer and the Lérins Islands, with parking near the centre.</p>",
      ] },
    ],
    faq: [
      { q: "How much is one hour of jet ski?", r: "€160 per jet ski for one hour of rental with no licence, alone or for two, fuel, equipment and insurance included." },
      { q: "Is the price per person or per jet ski?", r: "Per jet ski. One or two people can ride the same machine for the same price." },
      { q: "How do I book?", r: "Online from the activity page (secure deposit), or by phone on +33 6 65 48 06 06." },
    ],
  },
  "que-voir-en-jet-ski-cannes": {
    nom: "What to see by jet ski around Cannes",
    title: "What to See by Jet Ski around Cannes: Lérins, Esterel",
    description: "Lérins Islands, red rocks of the Esterel, Théoule-sur-Mer, Château de la Napoule: the most beautiful spots to see by jet ski around Cannes.",
    h1: "What to see by jet ski around Cannes?",
    kicker: "Routes",
    resume: "Lérins Islands, Esterel, Théoule-sur-Mer: the most beautiful landscapes to discover by jet ski from Mandelieu.",
    intro: "Between Cannes and Théoule-sur-Mer, the coastline changes in a few minutes of riding: wooded islands, red cliffs, turquoise coves. Here are the must-sees to discover by jet ski from Mandelieu-la-Napoule.",
    sections: [
      { titre: "The Lérins Islands", html: [
        "<p>Facing Cannes, the Lérins archipelago has two main islands. <strong>Sainte-Marguerite</strong>, the largest, is covered with pines and home to the Fort Royal, where the famous Man in the Iron Mask was held. <strong>Saint-Honorat</strong> has been home for centuries to a community of Cistercian monks who grow vines there.</p>",
        "<p>Between the two, the water turns turquoise over sandy seabeds. It is the destination of our <a href=\"/en/jet-ski-lerins-islands/\">jet ski tour to the Lérins Islands</a>.</p>",
      ] },
      { titre: "The Esterel massif and its red rocks", html: [
        "<p>West of the gulf, the Esterel massif plunges into the sea: its bright red volcanic rocks contrast with the deep blue water. Hidden coves, calanques and small beaches unreachable by road can be discovered from the sea.</p>",
        "<p>It is the playground of our <a href=\"/en/product/midday-jet-ski-tour/\">midday</a> and <a href=\"/en/product/sunset-jet-ski-tour/\">sunset</a> tours.</p>",
      ] },
      { titre: "Théoule-sur-Mer and its calanques", html: [
        "<p>Just past La Rague beach, Théoule-sur-Mer lines up its waterfront villas, coves and calanques. From the sea, you get a unique view of this Esterel village.</p>",
      ] },
      { titre: "Château de la Napoule and the gulf", html: [
        "<p>At the far end of the gulf, the Château de la Napoule and its crenellated towers overlook the sea in Mandelieu. You see it in the very first minutes of riding from our centre, along with the whole Bay of Cannes.</p>",
      ] },
      { titre: "Sunset over the Esterel", html: [
        "<p>At the end of the day, the sun sets behind the Esterel ridges and sets the sea ablaze. It is one of the best times to ride: the sea is often calmer and the light golden.</p>",
      ] },
      { titre: "Our tips to make the most of it", html: [
        "<ul><li>To reach the Lérins Islands on your own, choose at least the <a href=\"/en/product/jet-ski-rental-1-hour/\">one-hour rental</a>: we give you the route before you leave.</li><li>In the morning, the sea is usually calmer: ideal for the <a href=\"/en/product/breakfast-jet-ski-tour-lerins/\">breakfast tour</a>.</li><li>Keep your eyes open: with a bit of luck, you will meet dolphins or sunfish.</li><li>Respect the speed limit near the coast and the swimming areas.</li></ul>",
      ] },
    ],
    faq: [
      { q: "Can I reach the Lérins Islands with a jet ski rental?", r: "Yes, with the one-hour rental, the time needed for the round trip from Mandelieu. We give you the route before you leave." },
      { q: "Which tour to see the Esterel?", r: "The midday tour and the sunset tour follow the red rocks and calanques of the Esterel, guided by an instructor." },
    ],
  },
};
