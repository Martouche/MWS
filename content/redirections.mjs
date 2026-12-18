// ---------------------------------------------------------------------------
// Redirections 301 des URLs de l'ancien WordPress qui n'ont plus de page.
// Toutes les autres URLs indexées sont conservées à l'identique (voir
// tools/verifier.mjs, qui contrôle chaque URL des anciens sitemaps).
// Format : [ancienne URL, nouvelle URL]. Un « * » final couvre tout un dossier.
// ---------------------------------------------------------------------------
export const redirections = [
  // Boutique WooCommerce : la réservation se fait désormais sur chaque fiche.
  ["/shop/", "/nos-tarifs/"],
  ["/boutique/", "/nos-tarifs/"],
  ["/cart/", "/nos-tarifs/"],
  ["/panier/", "/nos-tarifs/"],
  ["/checkout/", "/nos-tarifs/"],
  ["/commander/", "/nos-tarifs/"],
  ["/fin-de-commande/", "/"],
  ["/mon-compte/", "/"],
  ["/produit/rendez-vous/", "/contact/"],

  // Catégories de produits → page activité correspondante.
  ["/categorie-produit/bouee/", "/bouee-tractee/"],
  ["/categorie-produit/jetski/", "/location-jet-ski/"],
  ["/categorie-produit/packs/", "/nos-packs/"],
  ["/categorie-produit/parachute-ascensionnel/", "/parachute-ascensionnel/"],
  ["/categorie-produit/ski-nautique/", "/ski-nautique/"],
  ["/categorie-produit/wakeboard/", "/wakeboard/"],
  ["/categorie-produit/wakesurf/", "/wakeboard/"],
  ["/categorie-produit/*", "/nos-tarifs/"],

  // Leçons enfant / adulte regroupées en une seule leçon (module de réservation WA Nautique).
  ["/produit/wakeboard-lecon-enfant/", "/produit/wakeboard-lecon-adulte/"],
  ["/produit/ski-nautique-lecon-enfant/", "/produit/ski-nautique-lecon-adulte/"],
  ["/en/product/wakeboard-lesson-child/", "/en/product/wakeboard-lesson/"],
  ["/en/product/wakeboard-lesson-adult/", "/en/product/wakeboard-lesson/"],
  ["/en/product/water-ski-lesson-child/", "/en/product/water-ski-lesson/"],
  ["/en/product/water-ski-lesson-adult/", "/en/product/water-ski-lesson/"],

  // Le wakesurf n'est plus proposé.
  ["/produit/wakesurf-tour-simple/", "/wakeboard/"],
  ["/produit/wakesurf-lecon-enfant/", "/wakeboard/"],
  ["/produit/wakesurf-lecon-adulte/", "/wakeboard/"],
  ["/en/product/wakesurf-single-ride/", "/en/wakeboarding/"],
  ["/en/product/wakesurf-lesson-child/", "/en/wakeboarding/"],
  ["/en/product/wakesurf-lesson-adult/", "/en/wakeboarding/"],

  // « Carte cadeau » devenue « Bon cadeau ».
  ["/carte-cadeau/", "/bon-cadeau/"],
  ["/en/gift-card/", "/en/gift-voucher/"],

  // Pages internes / de test de l'ancien site.
  ["/employe-admin/", "/"],
  ["/client-admin/", "/"],
  ["/contrat-mws/", "/"],

  // WordPress.
  ["/wp-admin/*", "/"],
  ["/wp-login.php", "/"],
  ["/feed/", "/"],
  ["/comments/feed/", "/"],
];
