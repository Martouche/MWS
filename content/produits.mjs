// ---------------------------------------------------------------------------
// Catalogue : une entrée = une page /produit/<slug>/ + une carte tarif.
//
// resa   : route du module de réservation WA Nautique (#resa-<resa> : activité et
//          formule présélectionnées). Absent → la réservation se fait par téléphone.
// note   : note et nombre d'avis affichés par l'ancienne boutique WooCommerce,
//          repris à l'identique pour conserver les étoiles dans Google.
// title / description : balises SEO (≤ 60 et ≤ 155 caractères, activité + lieu + prix + appel à l'action).
// ---------------------------------------------------------------------------

export const categories = {
  parachute: { nom: "Parachute ascensionnel", page: "/parachute-ascensionnel/" },
  jetski: { nom: "Jet Ski", page: "/location-jet-ski/" },
  randonnee: { nom: "Randonnée Jet Ski", page: "/randonnee-jet-ski/" },
  bouee: { nom: "Bouée tractée", page: "/bouee-tractee/" },
  wakeboard: { nom: "Wakeboard", page: "/wakeboard/" },
  ski: { nom: "Ski nautique", page: "/ski-nautique/" },
  packs: { nom: "Packs", page: "/nos-packs/" },
};

/** Blocs communs aux fiches produit. */
const JET_SKI_COMMENT = [
  "À votre arrivée sur la base nautique, vous assistez à un briefing qui vous explique le fonctionnement de la machine et la réglementation sur l’eau.",
  "Vous partez ensuite sur votre jet ski : carburant, équipement et assurance compris !",
  "Accessible à partir de 16 ans (autorisation parentale obligatoire pour les mineurs). Pièces d’identité obligatoires pour tous les conducteurs.",
];
const PARACHUTE_POINTS = [
  "Pas besoin de savoir nager : il n’y a aucun moment dans l’eau.",
  "Les mains complètement libres pendant la totalité du vol.",
  "Le vol s’effectue en maillot ou habillé.",
  "Décollage et atterrissage sur la plateforme du bateau.",
  "Pas de sensation de vertige : vous n’avez aucun contact direct avec le sol.",
];
const GLISSE_POINTS = [
  "Encadré par un moniteur breveté d’État.",
  "Sessions le matin de préférence, quand la mer est calme.",
  "Des conseils de qualité : votre pilote est un vrai pro de la glisse.",
];
const RANDONNEE_DESTINATIONS = [
  {
    titre: "En direction de l’Esterel",
    texte: "Site volcanique remarquable du littoral de la Côte d’Azur : le rouge flamboyant des roches plonge dans le bleu intense de la mer, entre collines de maquis, criques secrètes et impressionnantes calanques.",
  },
  {
    titre: "En direction des îles de Lérins",
    texte: "Un cadre idyllique à la nature préservée, où les piscines d’eau turquoise côtoient les pins parasols. Les deux îles mêlent une faune et une flore uniques aux mystères du Masque de fer et à la quiétude des moines cisterciens.",
  },
];

export const produits = [
  // --- Parachute ------------------------------------------------------------
  {
    slug: "parachute-ascensionnel",
    nom: "Parachute Ascensionnel",
    categorie: "parachute",
    prix: 50,
    prixMin: 40,
    unite: "par personne",
    age: "Plus de 13 ans",
    resa: "parachute-ascensionnel--adulte-13-ans-et",
    note: { valeur: 5, nombre: 152 },
    images: ["parachute-vol-ciel", "parachute-trois-amies", "parachute-atterrissage"],
    title: "Vol Parachute Ascensionnel Adulte à Mandelieu",
    description: "Parachute Ascensionnel à Mandelieu, près de Cannes et Théoule : vue sur la baie de Cannes et les îles de Lérins. 50 € par personne. Réservez en ligne !",
    accroche: "Envolez-vous jusqu’à 5 personnes en même temps et admirez un panorama à 360° entre ciel et mer.",
    texte: [
      "Envolez-vous pour de nouvelles sensations et admirez un panorama à 360° entre ciel et mer avec vos amis, vos enfants, vos parents. Décollage et retour en douceur sur le bateau : vous vous sentirez en sécurité.",
      "Vous rêvez de découvrir la baie de Mandelieu et de Cannes comme vous ne l’avez jamais vue ? Embarquez à bord de notre bateau plateforme nouvelle génération, avec un pilote expérimenté breveté d’État : la vue est à couper le souffle.",
    ],
    points: PARACHUTE_POINTS,
    pointsTitre: "À partir de 3 ans pour la pratique du parachute ascensionnel",
  },
  {
    slug: "parachute-ascensionnel-enfant",
    nom: "Parachute Ascensionnel Enfant",
    categorie: "parachute",
    prix: 40,
    unite: "par personne",
    age: "Entre 3 et 12 ans",
    resa: "parachute-ascensionnel--enfant-3-a-12-ans",
    note: { valeur: 5, nombre: 220 },
    images: ["parachute-famille", "parachute-carte-enfant", "parachute-fou-rire"],
    title: "Parachute Ascensionnel Enfant à Mandelieu – Cannes",
    description: "Parachute Ascensionnel Enfant à Mandelieu, près de Cannes : vue sur la baie de Cannes et les îles de Lérins. 40 € par personne. Réservez en ligne !",
    accroche: "Un premier vol inoubliable pour les enfants de 3 à 12 ans, accompagnés d’un adulte.",
    texte: [
      "Envolez-vous en famille pour de nouvelles sensations et admirez un panorama à 360° entre ciel et mer. Décollage et retour en douceur sur la plateforme du bateau : les enfants se sentent en sécurité du début à la fin.",
      "Jusqu’à 5 personnes volent sous la même voile : parents et enfants partagent le même moment, au-dessus de la baie de Mandelieu, Cannes et Théoule-sur-Mer.",
    ],
    points: PARACHUTE_POINTS,
    pointsTitre: "Un vol pensé pour les enfants",
  },

  // --- Location jet ski -------------------------------------------------------
  {
    slug: "location-jet-ski-30-minutes",
    nom: "Location Jet Ski 30 minutes",
    categorie: "jetski",
    prix: 90,
    unite: "par jet ski",
    duree: "PT30M",
    dureeTexte: "30 minutes",
    age: "Dès 16 ans",
    resa: "location-jet-ski--30-minutes",
    note: { valeur: 5, nombre: 912 },
    images: ["carte-location-30", "jet-ski-duo-baie", "jet-ski-pilote"],
    title: "Location Jet Ski 30 minutes à Mandelieu – Cannes",
    description: "Location jet ski sans permis 30 minutes près de Cannes, à Mandelieu : seul ou à deux, après un briefing moniteur. 90 € par jet ski. Réservez en ligne !",
    accroche: "Trente minutes de navigation libre dans la baie de Mandelieu, sans permis bateau. Seul ou à deux, même tarif.",
    texte: [
      "Le jet ski ne manquera pas de faire le bonheur des amateurs de sensations fortes. L’activité est accessible avec ou sans permis grâce à la présence de votre moniteur diplômé BPJEPS.",
      "Seul, entre amis ou en famille, partez à la découverte de la magnifique baie de la Rague. Après un briefing sur la pratique et le maniement du scooter des mers, vous êtes équipé d’un gilet de sauvetage et vous débutez à votre rythme. Pour les plus sportifs, vient le moment de mettre les gaz !",
    ],
    encart: {
      titre: "Baladez-vous dans la baie de Cannes !",
      texte: "Un des plus beaux endroits à voir en jet ski. Les îles de Lérins sont aussi un lieu exceptionnel, accessible avec la location d’une heure. Nous vous donnons les meilleurs conseils pour profiter au maximum de votre location.",
    },
    comment: JET_SKI_COMMENT,
    horaires: "Venez quand vous voulez entre 9 h et 19 h.",
  },
  {
    slug: "location-jet-ski-45-minutes",
    nom: "Location Jet Ski 45 minutes",
    categorie: "jetski",
    prix: 120,
    unite: "par jet ski",
    duree: "PT45M",
    dureeTexte: "45 minutes",
    age: "Dès 16 ans",
    resa: "location-jet-ski--45-minutes",
    images: ["jet-ski-location-ponton", "jet-ski-duo-esterel", "jet-ski-femme-pilote"],
    title: "Location Jet Ski 45 minutes à Mandelieu – Cannes",
    description: "Location jet ski sans permis 45 minutes près de Cannes, à Mandelieu : seul ou à deux, après un briefing moniteur. 120 € par jet ski. Réservez en ligne !",
    accroche: "Doublez le plaisir avec 45 minutes de jet ski sans permis, seul ou à deux au même tarif.",
    texte: [
      "Optez pour une session de 45 minutes, idéale pour décupler les sensations fortes au tarif le plus avantageux, seul ou à deux sur votre jet ski sans permis.",
      "Après un briefing avec votre moniteur diplômé d’État, vous êtes équipé d’un gilet de sauvetage et vous partez à la découverte de la baie de la Rague, jusqu’aux premières criques de l’Esterel.",
    ],
    encart: {
      titre: "Baladez-vous dans la baie de Cannes !",
      texte: "Un des plus beaux endroits à voir en jet ski. Nous vous donnons les meilleurs conseils pour profiter au maximum de votre location de jet ski.",
    },
    comment: JET_SKI_COMMENT,
    horaires: "Venez quand vous voulez entre 9 h et 19 h.",
  },
  {
    slug: "location-jet-ski-1-heure",
    nom: "Location Jet Ski 1 heure",
    categorie: "jetski",
    prix: 160,
    unite: "par jet ski",
    duree: "PT1H",
    dureeTexte: "1 heure",
    age: "Dès 16 ans",
    resa: "location-jet-ski--1-heure",
    note: { valeur: 5, nombre: 897 },
    images: ["carte-location-1h", "jet-ski-femme-pilote", "jet-ski-duo-esterel"],
    title: "Location Jet Ski 1 heure à Mandelieu – Cannes",
    description: "Location jet ski sans permis 1 heure près de Cannes, à Mandelieu : seul ou à deux, après un briefing moniteur. 160 € par jet ski. Réservez en ligne !",
    accroche: "Une heure de liberté en jet ski sans permis, jusqu’aux îles de Lérins. Seul ou à deux, même tarif.",
    texte: [
      "Le jet ski ne manquera pas de faire le bonheur des amateurs de sensations fortes. L’activité est accessible avec ou sans permis grâce à la présence de votre moniteur diplômé BPJEPS.",
      "Une heure, c’est le temps idéal pour pousser jusqu’aux îles de Lérins ou longer la côte de l’Esterel. Après le briefing, vous êtes équipé d’un gilet de sauvetage et vous partez à votre rythme.",
    ],
    encart: {
      titre: "Cap sur les îles de Lérins !",
      texte: "Les îles de Lérins sont un lieu exceptionnel à voir en jet ski, accessible uniquement avec la location d’une heure. Nous vous donnons les meilleurs conseils d’itinéraire avant le départ.",
    },
    comment: JET_SKI_COMMENT,
    horaires: "Venez quand vous voulez entre 9 h et 19 h.",
  },

  // --- Randonnées jet ski ---------------------------------------------------
  {
    slug: "randonnee-jet-ski-coucher-de-soleil",
    nom: "Randonnée Jet Ski Coucher de soleil (1h)",
    categorie: "randonnee",
    prix: 130,
    unite: "par jet ski",
    duree: "PT1H",
    dureeTexte: "Plus d’1 heure",
    age: "Dès 16 ans",
    resa: "randonnee-jet-ski--coucher-de-soleil-1h",
    note: { valeur: 5, nombre: 688 },
    bestSeller: true,
    images: ["jet-ski-coucher-soleil", "carte-randonnee-coucher-soleil", "jet-ski-sunset"],
    title: "Randonnée Jet Ski Coucher de soleil (1h) Mandelieu Cannes",
    description: "Randonnée Jet Ski Coucher de soleil (1h) à Mandelieu, près de Cannes : jet ski sans permis encadré par un moniteur. 130 € par jet ski. Réservez en ligne !",
    accroche: "Criques secrètes, calanques, eaux turquoises… et le soleil qui embrase l’Esterel.",
    sousTitre: "Randonnée jet ski coucher de soleil – Massif de l’Esterel",
    texte: [
      "Plongez dans une palette de couleurs éblouissantes avec notre randonnée jet ski coucher de soleil dans le massif de l’Esterel. Cette excursion crépusculaire de plus d’une heure promet une expérience inégalée.",
      "Imaginez-vous sur un jet ski, traversant les eaux calmes tandis que le soleil embrase le ciel et teinte l’horizon de nuances éclatantes. Explorez les paysages mystérieux et les criques cachées de l’Esterel, joyau secret de la Côte d’Azur.",
      "Accessible dès 16 ans, en solo ou en duo : alternez la conduite avec votre partenaire. Carburant, équipement de qualité et assurance sont inclus. L’heure de rendez-vous se fixe avec la base nautique selon la saison.",
    ],
    comment: JET_SKI_COMMENT,
    destinations: RANDONNEE_DESTINATIONS,
    horaires: "Rendez-vous à définir avec la base nautique en fonction de la saison.",
  },
  {
    slug: "randonnee-midi",
    nom: "Randonnée du midi (1h)",
    categorie: "randonnee",
    prix: 130,
    unite: "par jet ski",
    duree: "PT1H",
    dureeTexte: "Plus d’1 heure",
    age: "Dès 16 ans",
    resa: "randonnee-jet-ski--randonnee-du-midi-1h",
    note: { valeur: 5, nombre: 1467 },
    images: ["carte-randonnee-midi", "jet-ski-randonnee-esterel", "esterel-roches-rouges"],
    title: "Randonnée Jet Ski du Midi (1h) à Mandelieu – Cannes",
    description: "Randonnée du midi (1h) à Mandelieu, près de Cannes et Théoule : jet ski sans permis encadré par un moniteur. 130 € par jet ski. Réservez en ligne !",
    accroche: "L’Esterel sous le soleil de midi : falaises rouges, criques sauvages et pause baignade.",
    sousTitre: "Randonnée jet ski midi – Massif de l’Esterel",
    texte: [
      "Partez à la découverte du massif de l’Esterel avec notre randonnée jet ski du midi. Cette excursion de plus d’une heure vous fait profiter des paysages emblématiques de la Côte d’Azur sous une lumière éclatante.",
      "Au guidon de votre jet ski sans permis, naviguez sur les eaux turquoise entre criques sauvages, roches rouges et panoramas spectaculaires. Entre vitesse, baignade et paysages uniques, une sortie conviviale et rafraîchissante en pleine journée.",
      "Accessible dès 16 ans, en solo ou en duo. Carburant, équipement de qualité et assurance inclus. Rendez-vous à 11 h 30 pour un départ à midi.",
    ],
    comment: JET_SKI_COMMENT,
    destinations: RANDONNEE_DESTINATIONS,
    horaires: "Rendez-vous à 11 h 30 pour un départ à 12 h.",
  },
  {
    slug: "randonnee-jet-ski-petit-dejeuner",
    nom: "Randonnée Jet Ski Petit Déjeuner (2h)",
    categorie: "randonnee",
    prix: 200,
    unite: "par jet ski",
    duree: "PT2H",
    dureeTexte: "2 heures",
    age: "Dès 16 ans",
    resa: "randonnee-jet-ski--petit-dejeuner-2h",
    note: { valeur: 5, nombre: 428 },
    bestSeller: true,
    images: ["carte-randonnee-petit-dejeuner", "petit-dejeuner-ponton", "iles-lerins-saint-honorat"],
    title: "Randonnée Jet Ski Petit Déjeuner (2h) à Mandelieu – Cannes",
    description: "Randonnée Jet Ski Petit Déjeuner (2h) à Mandelieu, près de Cannes : jet ski sans permis encadré par un moniteur. 200 € par jet ski. Réservez en ligne !",
    accroche: "Petit déjeuner face à la mer, puis deux heures de jet ski vers les îles de Lérins.",
    sousTitre: "Randonnée jet ski petit déjeuner – Îles de Lérins et massif de l’Esterel",
    texte: [
      "Commencez votre journée en beauté avec un petit déjeuner face à la mer sur notre ponton : café chaud, jus de fruits, croissants, pains au chocolat et assiette de fruits frais. Le moment idéal pour faire connaissance et recevoir le briefing de votre moniteur.",
      "Partez ensuite pour deux heures de déconnexion totale sur nos jet skis sans permis dernière génération. Plongez dans les eaux cristallines qui entourent les îles de Lérins et le massif de l’Esterel.",
      "Laissez-vous guider par nos moniteurs qualifiés, qui vous assurent une expérience sûre et mémorable dans la baie de Cannes – Mandelieu – Théoule-sur-Mer.",
    ],
    comment: JET_SKI_COMMENT,
    destinations: RANDONNEE_DESTINATIONS,
    horaires: "Rendez-vous à 8 h 30 à la base nautique pour un départ à 9 h.",
  },

  // --- Bouée tractée ------------------------------------------------------
  {
    slug: "bouee-tractee-adulte",
    nom: "Bouée Tractée Adulte",
    categorie: "bouee",
    prix: 25,
    unite: "par personne",
    age: "À partir de 12 ans",
    resa: "bouee-tractee--adulte-10-ans-et",
    images: ["bouee-tractee-groupe", "bouee-tractee-vitesse", "bouee-canape"],
    title: "Bouée Tractée Adulte à Mandelieu – Cannes",
    description: "Bouée Tractée Adulte à Mandelieu, près de Cannes et Théoule : jusqu’à 8 personnes, sans réservation. 25 € par personne. Réservez en ligne !",
    accroche: "Jusqu’à 8 personnes en même temps sur la bouée. Accrochez-vous bien, ça va secouer !",
    texte: [
      "Tractée par le bateau, la bouée vous apporte des sensations de vitesse et d’adrénaline intenses. Fous rires en perspective entre amis, en famille, pour un anniversaire ou un enterrement de vie de célibataire.",
      "Notre pilote adapte la vitesse à votre groupe, et notre équipe technique contrôle l’équipement et les conditions de mer pour votre sécurité.",
    ],
    encart: {
      titre: "Choisissez votre bouée en arrivant !",
      texte: "Deux modèles au choix : la bouée « canapé », plus facile, qui accueille jusqu’à 8 personnes, et la bouée « plate », un peu plus physique, jusqu’à 6 personnes.",
    },
    horaires: "Disponible sans réservation : venez directement à la base nautique.",
  },
  {
    slug: "bouee-tractee-enfant",
    nom: "Bouée Tractée Enfant",
    categorie: "bouee",
    prix: 20,
    unite: "par personne",
    age: "Entre 3 et 12 ans",
    resa: "bouee-tractee--enfant-3-a-10-ans",
    images: ["bouee-tractee-famille", "bouee-tractee-joie", "bouee-tractee-mer"],
    title: "Bouée Tractée Enfant à Mandelieu – Cannes",
    description: "Bouée Tractée Enfant à Mandelieu, près de Cannes et Théoule : jusqu’à 8 personnes, sans réservation. 20 € par personne. Réservez en ligne !",
    accroche: "Les enfants adorent : vitesse adaptée à leur âge, fous rires garantis.",
    texte: [
      "Tractée par le bateau, la bouée procure des sensations de vitesse… adaptées aux plus jeunes. Notre pilote règle son allure au groupe pour que chacun profite en toute sécurité.",
      "Amusez-vous sur l’eau entre amis ou en famille, dans le cadre magnifique de la baie de Mandelieu – Théoule.",
    ],
    encart: {
      titre: "Choisissez votre bouée en arrivant !",
      texte: "La bouée « canapé » accueille jusqu’à 8 personnes et convient parfaitement aux enfants ; la bouée « plate », plus physique, jusqu’à 6 personnes.",
    },
    horaires: "Disponible sans réservation : venez directement à la base nautique.",
  },

  // --- Wakeboard ----------------------------------------------------------
  {
    slug: "wakeboard-tour-simple",
    nom: "Wakeboard Tour Simple",
    categorie: "wakeboard",
    prix: 35,
    unite: "par personne",
    dureeTexte: "10 minutes",
    age: "Tout âge",
    resa: "ski-nautique-wakeboard--wakeboard-tour-simple-10-min",
    images: ["wakeboard"],
    title: "Wakeboard Tour Simple à Mandelieu – Cannes",
    description: "Wakeboard Tour Simple à Mandelieu, près de Cannes et Théoule : avec moniteur breveté d’État. 35 € par personne. Réservez en ligne !",
    accroche: "Un tour de wakeboard derrière le bateau, avec un pilote professionnel.",
    texte: [
      "Tracté par un bateau comme en ski nautique, mais en position « de côté » (comme en snowboard ou en skateboard), vous surfez la vague après quelques essais, voire tentez des sauts en prenant appui sur celle-ci.",
      "Le wakeboard est sans aucun doute un des sports de glisse aquatique les plus accessibles et les plus grisants. Un sport de glisse pour tous.",
    ],
    points: GLISSE_POINTS,
  },

  {
    slug: "wakeboard-lecon-adulte",
    nom: "Wakeboard Leçon (15 min)",
    categorie: "wakeboard",
    prix: 50,
    unite: "par personne",
    dureeTexte: "15 minutes",
    age: "Enfants et adultes",
    resa: "ski-nautique-wakeboard--wakeboard-lecon-15-min",
    note: { valeur: 5, nombre: 320 },
    images: ["wakeboard"],
    title: "Leçon de Wakeboard à Mandelieu – Cannes (15 min)",
    description: "Leçon de wakeboard de 15 min à Mandelieu, près de Cannes et Théoule, enfants et adultes, avec moniteur diplômé d’État. 50 € par personne. Réservez !",
    accroche: "Initiation ou perfectionnement : 15 minutes seul derrière le bateau avec un moniteur diplômé d’État.",
    texte: [
      "Débutant, vous apprenez à sortir de l’eau et à tenir la vague ; les plus jeunes trouvent vite leur équilibre et prennent confiance. Plus avancé, votre pilote vous aide à maîtriser de nouveaux tricks.",
      "Le wakeboard procure des sensations de glisse très rapidement : dans une ambiance conviviale, progressez à votre rythme dans la baie de Mandelieu.",
    ],
    points: GLISSE_POINTS,
  },

  // --- Ski nautique -------------------------------------------------------
  {
    slug: "ski-nautique-tour-simple",
    nom: "Ski Nautique Tour Simple",
    categorie: "ski",
    prix: 35,
    unite: "par personne",
    dureeTexte: "10 minutes",
    age: "Tout âge",
    resa: "ski-nautique-wakeboard--ski-nautique-tour-simple-10-min",
    images: ["ski-nautique", "ski-nautique-baie"],
    title: "Ski Nautique Tour Simple à Mandelieu – Cannes",
    description: "Ski Nautique Tour Simple à Mandelieu, près de Cannes et Théoule : avec moniteur diplômé d’État. 35 € par personne. Réservez en ligne !",
    accroche: "Un tour de ski nautique dans la baie de Mandelieu, avec un pilote professionnel.",
    texte: [
      "Dès vos premiers tours, découvrez des sensations de glisse uniques avec le ski nautique : c’est le sport de glisse le plus rapide à assimiler !",
      "Tracté par un bateau en position « de face », vous skiez la vague après quelques essais, voire tentez des sauts en prenant appui sur celle-ci.",
    ],
    points: GLISSE_POINTS,
  },

  {
    slug: "ski-nautique-lecon-adulte",
    nom: "Ski Nautique Leçon (15 min)",
    categorie: "ski",
    prix: 50,
    unite: "par personne",
    dureeTexte: "15 minutes",
    age: "Enfants et adultes",
    resa: "ski-nautique-wakeboard--wakeboard-lecon-15-min", // leçon unique ski nautique / wakeboard du module
    note: { valeur: 5, nombre: 1140 },
    images: ["ski-nautique-baie", "ski-nautique"],
    title: "Leçon de Ski Nautique à Mandelieu – Cannes (15 min)",
    description: "Leçon de ski nautique de 15 min à Mandelieu, près de Cannes et Théoule, enfants et adultes, avec moniteur diplômé d’État. 50 € par personne. Réservez !",
    accroche: "Le plus instinctif des sports de glisse : 15 minutes avec un moniteur diplômé d’État, dès le plus jeune âge.",
    texte: [
      "Le ski nautique procure des sensations de glisse très rapidement car l’activité est très instinctive. Débutant, enfant ou adulte, votre pilote vous donne les clés pour sortir de l’eau ; plus avancé, il vous aide à maîtriser de nouvelles figures.",
      "Dans une ambiance conviviale, de l’initiation au perfectionnement, encadré par un moniteur diplômé d’État.",
    ],
    points: GLISSE_POINTS,
  },

  // --- Packs --------------------------------------------------------------
  {
    slug: "pack-parachute-ascensionnel-bouee-tractee",
    nom: "Pack Parachute Ascensionnel – Bouée Tractée",
    court: "Vol Parachute & Bouée*",
    categorie: "packs",
    prix: 65,
    unite: "par personne",
    age: "Activité pour 2 personnes",
    resa: "pack-parachute-bouee",
    note: { valeur: 5, nombre: 889 },
    images: ["pack-parachute-bouee", "carte-pack-bouee", "bouee-tractee-groupe"],
    title: "Pack Parachute Ascensionnel – Bouée Tractée Mandelieu Cannes",
    description: "Pack Parachute Ascensionnel – Bouée Tractée à Mandelieu, près de Cannes : pour 2 personnes, au meilleur prix. 65 € par personne. Réservez en ligne !",
    accroche: "Un tour en parachute + un tour en bouée tractée : 30 minutes d’activités au meilleur prix.",
    texte: [
      "Envolez-vous pour de nouvelles sensations et admirez un panorama à 360° entre ciel et mer, puis accrochez-vous bien aux poignées : la bouée tractée va secouer !",
      "Le poids cumulé maximum pour voler en parachute est de 245 kg (jusqu’à 5 personnes). Pack prévu pour 2 personnes.",
    ],
    points: PARACHUTE_POINTS,
    pointsTitre: "Profitez du parachute ascensionnel et de la bouée tractée",
  },
  {
    slug: "parachute-ascensionnel-jet-ski",
    nom: "Pack Parachute Ascensionnel – Jet Ski",
    court: "Vol Parachute & Jet-Ski*",
    categorie: "packs",
    prix: 85,
    unite: "par personne",
    age: "Activité pour 2 personnes",
    resa: "pack-parachute-jet-ski",
    note: { valeur: 5, nombre: 800 },
    bestSeller: true,
    images: ["pack-parachute-jet-ski", "carte-pack-jet-ski", "jet-ski-duo-baie"],
    title: "Pack Parachute Ascensionnel – Jet Ski à Mandelieu – Cannes",
    description: "Pack Parachute Ascensionnel – Jet Ski à Mandelieu, près de Cannes et Théoule : pour 2 personnes, au meilleur prix. 85 € par personne. Réservez en ligne !",
    accroche: "Un tour en parachute + 30 minutes de jet ski sans permis : le combo parfait.",
    texte: [
      "Envolez-vous pour de nouvelles sensations et admirez un panorama à 360° entre ciel et mer, puis prenez les commandes d’un jet ski sans permis pour 30 minutes, encadré par un moniteur.",
      "Le poids cumulé maximum pour voler en parachute est de 245 kg. Pack prévu pour 2 personnes.",
    ],
    points: PARACHUTE_POINTS,
    pointsTitre: "Profitez du parachute ascensionnel et du jet ski",
  },
];

// --- Accès dans la langue de rendu (lib/langue.mjs) ---------------------------------
import { L, fusion } from "../lib/langue.mjs";
import { produitsEn, categoriesEn } from "./en.mjs";

const loc = (p) => (p && L.code === "en" ? fusion(p, produitsEn[p.slug]) : p);
export const produit = (slug) => loc(produits.find((p) => p.slug === slug));
export const parCategorie = (c) => produits.filter((p) => p.categorie === c).map(loc);
export const tousProduits = () => produits.map(loc);
export const categorie = (c) => (L.code === "en" ? fusion(categories[c], categoriesEn[c]) : categories[c]);
