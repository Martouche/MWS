// Fiche produit /produit/<slug>/ : photos + carte, module de réservation, description,
// bon à savoir, produits similaires. Le site présente, le module ne sert qu'à réserver.
import { site, reservationWa } from "../../content/site.mjs";
import { produit, categorie } from "../../content/produits.mjs";
import { t, u } from "../langue.mjs";
import { esc, pic, paras, eur, urlImage, sources } from "../html.mjs";
import { filAriane, badgeGoogle, grilleProduits, blocContact, urlProduit, moduleWa } from "../composants.mjs";
import { idEntreprise } from "../layout.mjs";
import { icone } from "../icones.mjs";
import { lienGuide } from "./guide.mjs";

export function fiche(p) {
  const cat = categorie(p.categorie);
  const pageCat = u(cat.page.split("#")[0]);
  const fil = [
    { nom: t("Accueil", "Home"), url: u("/") },
    { nom: cat.nom, url: pageCat },
    { nom: p.nom, url: urlProduit(p) },
  ];
  const [principale] = p.images;
  const guide = lienGuide(p.guide);
  const telephone = t(site.telephoneAffiche, "+33 " + site.telephoneAffiche.slice(1));

  const corps = `
    <section class="pdp" aria-labelledby="produit-titre">
      <div class="pdp__gallery">
        <div class="pdp__main" data-galerie>${pic(principale, { priorite: true, sizes: "(min-width:860px) 55vw, 100vw", largeur: 768, recadrage: 16 / 11 })}</div>
        ${p.images.length > 1 ? `<ul class="pdp__thumbs" aria-label="${t("Photos : cliquez pour agrandir", "Photos: click to enlarge")}">${p.images.map((v, k) => {
          const s = sources(v);
          return `<li><button type="button" class="pdp__thumb${k ? "" : " is-active"}" aria-pressed="${k === 0}" aria-label="${t("Afficher la photo", "Show photo")} ${k + 1} : ${esc(s.alt)}" data-avif="${s.avif}" data-webp="${s.webp}" data-src="${s.src}" data-alt="${esc(s.alt)}" data-w="${s.w}" data-h="${s.h}">${pic(v, { sizes: "(min-width:860px) 220px, 30vw", largeur: 480, alt: "", recadrage: 4 / 3 })}</button></li>`;
        }).join("")}</ul>` : ""}
      </div>
      <div class="pdp__card">
        ${filAriane(fil)}
        <h1 id="produit-titre">${p.h1}</h1>
        ${badgeGoogle()}
        <p class="price"><strong>${eur(p.prix)}</strong><span>${t("Prix", "Price")} ${p.unite}</span></p>
        <p class="lead">${p.accroche}</p>
        <ul class="ticks pdp__cles">${p.cles.map((c) => `<li>${c}</li>`).join("")}</ul>
        <div class="pdp__cta">
          <a class="btn btn--primary" href="#resa" data-cta-fiche>${icone("calendrier", "ico")} ${t("Voir les disponibilités", "See availability")}</a>
          <p class="pdp__tel">${t("ou par téléphone :", "or by phone:")} <a class="linkbtn" href="tel:${site.telephone}">${telephone}</a></p>
        </div>
      </div>
    </section>

    <section class="resa-wa" id="resa" aria-labelledby="resa-titre">
      <h2 class="h2" id="resa-titre">${t("Choisissez votre date", "Choose your date")}</h2>
      ${moduleWa({ id: `resa-${p.slug}`, route: `resa-${p.resa}`, titre: `${t("Réserver", "Book")} — ${p.nom}`, fiche: true })}
    </section>

    <section class="section pdp__desc" aria-labelledby="desc-titre">
      <div class="split pdp__infos">
        <div>
          <p class="eyebrow">Description</p>
          <h2 id="desc-titre">${p.sousTitre}</h2>
          ${paras(p.texte)}
        </div>
        <div class="panel">
          <h2 class="pdp__bon">${t("Bon à savoir", "Good to know")}</h2>
          <ul class="ticks">${p.infos.map((x) => `<li><span>${x}</span></li>`).join("")}<li><span>${t("<strong>Paiement :</strong> acompte sécurisé ou totalité en ligne, le solde se règle sur place.", "<strong>Payment:</strong> secure deposit or full price online, any balance is paid on site.")}</span></li></ul>
        </div>
      </div>
      <p class="note"><a class="linkbtn" href="${pageCat}">${t("Tout savoir :", "All about:")} ${cat.nom.toLowerCase()}</a> · <a class="linkbtn" href="${guide.url}">${guide.nom}</a> · <a class="linkbtn" href="${u("/nos-tarifs/")}">${t("Voir tous nos tarifs", "See all our prices")}</a></p>
    </section>

    <section class="section section--tight" aria-labelledby="similaires-titre">
      <p class="eyebrow">${t("À découvrir aussi", "You may also like")}</p>
      <h2 class="h2" id="similaires-titre">${t("Produits similaires", "Similar activities")}</h2>
      ${grilleProduits(p.liens.map(produit))}
    </section>

    ${blocContact()}`;

  const schema = {
    "@type": "Product",
    "@id": `${site.domaine}${urlProduit(p)}#produit`,
    name: p.nom,
    description: p.description,
    image: p.images.map((i) => site.domaine + urlImage(i, 1024)),
    category: cat.nom,
    brand: { "@type": "Brand", name: site.nom },
    offers: {
      "@type": "Offer",
      url: site.domaine + urlProduit(p),
      price: p.prix,
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      seller: { "@id": idEntreprise },
    },
  };

  return {
    url: urlProduit(p),
    title: p.title,
    description: p.description,
    image: principale,
    fil,
    corps,
    schema,
    ogType: "product",
    mcta: { href: "#resa", label: `${t("Réserver", "Book")} · ${eur(p.prix)}` },
    reservation: "#resa",
    scripts: `<link rel="preconnect" href="${reservationWa.origine}">`,
  };
}
