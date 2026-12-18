// Gabarit commun : <head>, en-tête pilule, tiroir mobile, pied de page, JSON-LD.
import { site, activitesMenu, evenementsMenu } from "../content/site.mjs";
import { categories, categorie, tousProduits } from "../content/produits.mjs";
import { activitesMenuEn } from "../content/en.mjs";
import { t, u, estEn, urlEn, urlFr } from "./langue.mjs";
import { esc, ico, logo, pic, urlImage } from "./html.mjs";
import { icone } from "./icones.mjs";

/** Page de réservation en ligne (cible par défaut des boutons « Réserver »). */
export const URL_RESERVATION = "/reservation/";
const urlResa = () => u(URL_RESERVATION);
/** Menu des activités dans la langue de rendu. */
const menuActivites = () => activitesMenu.map((a, i) => (estEn() ? { ...a, ...activitesMenuEn[i], href: u(a.href) } : a));
/** Numéro au format international pour la version anglaise. */
const telAffiche = () => t(site.telephoneAffiche, "+33 " + site.telephoneAffiche.slice(1));
const appel = () => icone("telephone", "ico ico--tel");
/** Logo WhatsApp (Simple Icons, CC0). */
const icoWhatsapp = '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
/** Lien WhatsApp (même numéro que le téléphone), message prérempli. */
const lienWhatsapp = () => `https://wa.me/${site.telephone.replace(/\D/g, "")}?text=${encodeURIComponent(t("Bonjour, je souhaite réserver une activité.", "Hello, I would like to book an activity."))}`;

/** Noms des fichiers CSS/JS (avec empreinte) : renseignés par build.mjs. */
export const assets = { js: "/app.js", css: "" };

const abs = (u) => (u.startsWith("http") ? u : site.domaine + u);

// --- Données structurées --------------------------------------------------
export const idEntreprise = `${site.domaine}/#entreprise`;

/** Catalogue d'offres par activité, avec les tarifs de content/produits.mjs. */
function catalogue() {
  return {
    "@type": "OfferCatalog",
    name: t("Activités nautiques à Mandelieu-la-Napoule", "Water sports in Mandelieu-la-Napoule"),
    itemListElement: Object.keys(categories).map((cle) => ({
      "@type": "OfferCatalog",
      name: categorie(cle).nom,
      itemListElement: tousProduits().filter((p) => p.categorie === cle).map((p) => ({
        "@type": "Offer",
        name: p.nom,
        url: site.domaine + u(`/produit/${p.slug}/`),
        price: p.prix,
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        itemOffered: { "@type": "Service", name: p.nom, serviceType: categorie(cle).nom },
      })),
    })),
  };
}

export function schemaEntreprise({ avecCatalogue = false } = {}) {
  return {
    "@type": ["LocalBusiness", "SportsActivityLocation"],
    "@id": idEntreprise,
    name: site.nom,
    alternateName: "MWS",
    description: t("Base nautique de Mandelieu-la-Napoule (plage de la Rague), à 5 min de Théoule-sur-Mer et 15 min de Cannes : jet ski sans permis, randonnées jet ski, parachute ascensionnel, bouée tractée, wakeboard et ski nautique.", "Water sports centre in Mandelieu-la-Napoule (La Rague beach), 5 min from Théoule-sur-Mer and 15 min from Cannes: jet ski rental with no licence, jet ski tours, parasailing, tube rides, wakeboarding and water skiing."),
    url: site.domaine + "/",
    telephone: site.telephone,
    email: site.email,
    image: abs(urlImage("parachute-ascensionnel-mandelieu", 1600, "webp")),
    logo: abs("/assets/images/logo-horizontal.png"),
    priceRange: "20 € – 299 €",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.adresse.rue,
      addressLocality: site.adresse.ville,
      postalCode: site.adresse.codePostal,
      addressRegion: site.adresse.region,
      addressCountry: site.adresse.pays,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lon },
    openingHoursSpecification: [{
      "@type": "OpeningHoursSpecification",
      dayOfWeek: site.ouverture.jours,
      opens: site.ouverture.de,
      closes: site.ouverture.a,
    }],
    areaServed: [
      ...site.villes.map((v) => ({ "@type": "City", name: v })),
      { "@type": "Place", name: "Golfe de la Napoule" },
      { "@type": "Place", name: "Baie de Cannes" },
      { "@type": "Place", name: "Îles de Lérins" },
      { "@type": "Place", name: "Massif de l'Esterel" },
    ],
    knowsLanguage: ["fr", "en", "de", "it", "ru"],
    hasMap: site.googleMaps,
    ...(avecCatalogue ? { hasOfferCatalog: catalogue() } : {}),
  };
}

function schemaFilAriane(fil) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: fil.map((f, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: f.nom,
      item: abs(f.url),
    })),
  };
}

function jsonLd(page) {
  const graphe = [
    {
      "@type": "WebSite",
      "@id": `${site.domaine}/#site`,
      url: site.domaine + "/",
      name: site.nomCourt,
      inLanguage: ["fr-FR", "en-GB"],
      publisher: { "@id": idEntreprise },
    },
    schemaEntreprise({ avecCatalogue: page.url === "/" }),
    {
      "@type": "WebPage",
      "@id": abs(page.url) + "#page",
      url: abs(page.url),
      name: page.title,
      description: page.description,
      isPartOf: { "@id": `${site.domaine}/#site` },
      about: { "@id": idEntreprise },
      inLanguage: t("fr-FR", "en-GB"),
      ...(page.image ? { primaryImageOfPage: abs(urlImage(page.image, 1600)) } : {}),
    },
  ];
  if (page.fil && page.fil.length > 1) graphe.push(schemaFilAriane(page.fil));
  if (page.schema) graphe.push(...[].concat(page.schema));
  return `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graphe }).replace(/</g, "\\u003c")}</script>`;
}

// --- Sélecteur de langue (interrupteur 🇫🇷 FR | 🇬🇧 EN) ----------------------------
/** langues : [{ code, nom, href, actif }] ; la langue affichée n'est pas un lien. */
const DRAPEAUX = {
  fr: '<svg class="lang__flag" viewBox="0 0 3 2" aria-hidden="true" focusable="false"><path fill="#002654" d="M0 0h1v2H0z"/><path fill="#fff" d="M1 0h1v2H1z"/><path fill="#ce1126" d="M2 0h1v2H2z"/></svg>',
  en: '<svg class="lang__flag" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><path fill="#012169" d="M0 0h60v30H0z"/><path stroke="#fff" stroke-width="6" d="M0 0l60 30M60 0L0 30"/><path stroke="#c8102e" stroke-width="2" d="M0 0l60 30M60 0L0 30"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#c8102e" stroke-width="6" d="M30 0v30M0 15h60"/></svg>',
};
function selecteurLangue(langues, cls = "") {
  return `<div class="lang${cls}" role="group" aria-label="Langue / Language">
      ${langues.map((l) => (l.actif
        ? `<span class="lang__opt is-on" lang="${l.code}" aria-current="true">${DRAPEAUX[l.code] || ""}<span class="lang__code">${l.code.toUpperCase()}</span><span class="sr-only"> – ${l.nom}</span></span>`
        : `<a class="lang__opt" href="${l.href}" hreflang="${l.code}" lang="${l.code}">${DRAPEAUX[l.code] || ""}<span class="lang__code">${l.code.toUpperCase()}</span><span class="sr-only"> – ${l.nom}</span></a>`)).join("")}
    </div>`;
}

// --- En-tête ------------------------------------------------------------------
const estActif = (href, url) => (href === url ? ' aria-current="page"' : "");

function entete(url, resa, langues) {
  const dd = menuActivites()
    .map((a) => `<li><a href="${a.href}"${estActif(a.href, url)}><img src="${urlImage(a.img, 160)}" width="52" height="40" loading="lazy" decoding="async" alt=""><span>${a.label}<small>${a.sous}</small></span></a></li>`)
    .join("\n          ");
  return `<header class="header" id="header">
    <a href="${u("/")}" class="logo" aria-label="${t("Mandelieu Watersports – accueil", "Mandelieu Watersports – home")}">
      ${logo("logo-horizontal", 31)}
    </a>
    <nav class="nav" aria-label="${t("Navigation principale", "Main navigation")}">
      <ul class="nav__list">
        <li class="dropdown">
          <button class="nav__link" type="button" aria-expanded="false" aria-controls="dd-activites" data-dropdown>
            ${t("Nos Activités", "Activities")}
            ${ico.chev}
          </button>
          <ul class="dropdown__panel" id="dd-activites">
          ${dd}
          </ul>
        </li>
        <li><a class="nav__link" href="${u("/nos-packs/")}"${estActif(u("/nos-packs/"), url)}>${t("Nos Packs", "Packages")}</a></li>
        <li><a class="nav__link" href="${u("/nos-tarifs/")}"${estActif(u("/nos-tarifs/"), url)}>${t("Nos Tarifs", "Prices")}</a></li>
        ${estEn() ? `<li><a class="nav__link" href="${u("/randonnee-jet-ski-iles-de-lerins/")}"${estActif(u("/randonnee-jet-ski-iles-de-lerins/"), url)}>Lérins Islands</a></li>` : `<li><a class="nav__link" href="/evenement-evg-evgf-mandelieu-cannes/"${estActif("/evenement-evg-evgf-mandelieu-cannes/", url)}>Evènements Privés</a></li>`}
        <li><a class="nav__link" href="${u("/contact/")}"${estActif(u("/contact/"), url)}>${t("Où Nous Trouver ?", "Find Us")}</a></li>
      </ul>
    </nav>
    ${selecteurLangue(langues)}
    <a href="${u("/bon-cadeau/")}" class="header__gift"${estActif(u("/bon-cadeau/"), url)} aria-label="${t("Offrir un bon cadeau", "Give a gift voucher")}" title="${t("Offrir un bon cadeau", "Give a gift voucher")}"><span class="gift__ico" aria-hidden="true">🎁</span><span class="gift__long">${t("Offrir un bon cadeau", "Give a gift voucher")}</span><span class="gift__court">${t("Bon cadeau", "Gift voucher")}</span></a>
    <div class="appel">
      <button type="button" class="btn btn--ghost header__call" aria-expanded="false" aria-controls="appel-menu" aria-label="${t("Nous appeler ou écrire sur WhatsApp", "Call us or message us on WhatsApp")}">${appel()}<span>${t("Appel direct", "Call us")}</span></button>
      <div class="appel__menu" id="appel-menu">
        <a class="appel__opt" href="tel:${site.telephone}"><span class="appel__ico">${appel()}</span><span><strong>${t("Appel téléphonique", "Phone call")}</strong><small>${telAffiche()}</small></span></a>
        <a class="appel__opt appel__opt--wa" href="${lienWhatsapp()}" target="_blank" rel="noopener"><span class="appel__ico">${icoWhatsapp}</span><span><strong>WhatsApp</strong><small>${t("Message ou appel", "Message or call")}</small></span></a>
      </div>
    </div>
    <a href="${resa}" class="btn btn--primary header__cta">${t("Réserver", "Book")}
      ${ico.fleche}
    </a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="drawer" aria-label="${t("Ouvrir le menu", "Open the menu")}">
      <span></span><span></span><span></span>
    </button>
  </header>

  <div class="drawer" id="drawer" aria-hidden="true">
    <div class="drawer__backdrop" data-close></div>
    <nav class="drawer__panel" aria-label="Menu">
      <ul>
        <li><a href="${u("/")}">${t("Accueil", "Home")}</a></li>
        <li>
          <button class="drawer__acc" type="button" aria-expanded="false" aria-controls="drawer-sub-1">${t("Nos Activités", "Activities")}
            ${ico.chev}
          </button>
          <div class="drawer__sub" id="drawer-sub-1">
            <ul>
              ${menuActivites().map((a) => `<li><a href="${a.href}">${a.label}</a></li>`).join("\n              ")}
            </ul>
          </div>
        </li>
        <li><a href="${u("/nos-packs/")}">${t("Nos Packs", "Packages")}</a></li>
        <li><a href="${u("/nos-tarifs/")}">${t("Nos Tarifs", "Prices")}</a></li>
        ${estEn() ? `<li><a href="${u("/randonnee-jet-ski-iles-de-lerins/")}">Lérins Islands by jet ski</a></li>` : ""}
        <li>
          <button class="drawer__acc" type="button" aria-expanded="false" aria-controls="drawer-sub-2">${t("Evènements Privés", "Private events")}
            ${ico.chev}
          </button>
          <div class="drawer__sub" id="drawer-sub-2">
            <ul>
              ${evenementsMenu.map((a) => `<li><a href="${a.href}">${a.label}</a></li>`).join("\n              ")}
            </ul>
          </div>
        </li>
        <li><a href="${u("/contact/")}">${t("Où Nous Trouver ?", "Find Us")}</a></li>
        <li><a href="${u("/faq/")}">FAQ</a></li>
        <li><a href="${u("/guides/")}">${t("Guides jet ski", "Jet ski guides")}</a></li>
        <li><a href="${u("/bon-cadeau/")}">${t("Bon cadeau", "Gift voucher")}</a></li>
      </ul>
      ${selecteurLangue(langues, " lang--drawer")}
      <a href="${urlResa()}" class="btn btn--primary">${t("Réserver en ligne", "Book online")}
        ${ico.fleche}
      </a>
      <div class="drawer__appel">
        <a href="tel:${site.telephone}" class="btn btn--ghost" aria-label="${t("Appel direct au", "Call us on")} ${telAffiche()}">${appel()} ${t("Appeler", "Call")}</a>
        <a href="${lienWhatsapp()}" class="btn btn--wa" target="_blank" rel="noopener">${icoWhatsapp} WhatsApp</a>
      </div>
      <p class="drawer__note">${t(site.horaires, "Monday – Sunday | 8 am – 8 pm")} · ${site.adresse.rue}, Mandelieu</p>
    </nav>
  </div>`;
}

// --- Pied de page ----------------------------------------------------------
function pied() {
  return `<footer class="footer">
    <div class="footer__grid">
      <div>
        <a href="${u("/")}" class="logo" aria-label="${t("Mandelieu Watersports – accueil", "Mandelieu Watersports – home")}">
          ${logo("logo-horizontal-blanc", 40)}
        </a>
        <h3 style="margin-top:28px">${t("Nos Partenaires", "Our partners")}</h3>
        <a class="partner" href="${site.partenaire.url}" rel="noopener" target="_blank" aria-label="${site.partenaire.nom} (${t("nouvelle fenêtre", "new window")})">
          ${logo("adrenactive", 40, { alt: site.partenaire.nom })}
        </a>
      </div>
      <nav aria-label="${t("Nos activités", "Our activities")}">
        <h3>${t("Nos Activités", "Activities")}</h3>
        <ul>
          <li><a href="${u("/parachute-ascensionnel/")}">${t("Parachute Ascensionnel", "Parasailing")}</a></li>
          <li><a href="${u("/randonnee-jet-ski/")}">${t("Randonnée Jet Ski", "Jet Ski Tours")}</a></li>
          <li><a href="${u("/location-jet-ski/")}">${t("Location Jet Ski", "Jet Ski Rental")}</a></li>
          <li><a href="${u("/bouee-tractee/")}">${t("Bouée tractée", "Tube rides")}</a></li>
          <li><a href="${u("/wakeboard/")}">Wakeboard</a></li>
          <li><a href="${u("/ski-nautique/")}">${t("Ski nautique", "Water skiing")}</a></li>
          <li><a href="${u("/nos-packs/")}">${t("Nos packs", "Packages")}</a></li>
          ${estEn() ? `<li><a href="${u("/randonnee-jet-ski-iles-de-lerins/")}">Lérins Islands by jet ski</a></li>` : ""}
        </ul>
      </nav>
      <nav aria-label="${t("Nos services", "Services")}">
        <h3>${t("Nos Services", "Services")}</h3>
        <ul>
          <li><a href="/privatisation-parachute-ascensionnel/"${estEn() ? ' hreflang="fr"' : ""}>${t("Privatisation", "Private boat hire (FR)")}</a></li>
          <li><a href="${u("/nos-tarifs/")}">${t("Tarifs", "Prices")}</a></li>
          <li><a href="/evenement-evg-evgf-mandelieu-cannes/"${estEn() ? ' hreflang="fr"' : ""}>${t("Evènements Privés", "Private events (FR)")}</a></li>
          <li><a href="${u("/faq/")}">FAQ</a></li>
          <li><a href="${u("/guides/")}">${t("Guides jet ski", "Jet ski guides")}</a></li>
          <li><a href="${u("/contact/")}">Contact</a></li>
          <li><a href="/formulaire-attestation-dautorisation-mineure/"${estEn() ? ' hreflang="fr"' : ""}>${t("Formulaire autorisation mineur", "Parental consent form (FR)")}</a></li>
          <li><a href="${u("/bon-cadeau/")}">${t("Bon cadeau", "Gift voucher")}</a></li>
        </ul>
      </nav>
      <div>
        <h3>Contact</h3>
        <address>
          <span>${site.adresse.rue}<br>${site.adresse.codePostal} ${site.adresse.ville}${estEn() ? ", France" : ""}</span>
          <span>${t("Téléphone", "Phone")} : <a href="tel:${site.telephone}">+33 ${site.telephoneAffiche.slice(1)}</a></span>
          <span>${t("Mail", "Email")} : <a href="mailto:${site.email}">${site.email}</a></span>
          <span>${t(site.horairesCourt, "Monday – Sunday: 8 am – 8 pm")}</span>
        </address>
      </div>
    </div>
    <div class="footer__copy">
      <span>© <span data-year>${new Date().getFullYear()}</span> MANDELIEU WATERSPORTS // ${t("Tous nos droits sont réservés.", "All rights reserved.")}</span>
      <span class="footer__legal">
        <a href="/conditions-generales-de-vente/">${t("CGV", "Terms of sale (FR)")}</a> ·
        <a href="/politique-de-confidentialite/">${t("Confidentialité", "Privacy (FR)")}</a> ·
        <a href="/politique-de-cookies-ue/">Cookies</a> ·
        <button type="button" class="linkbtn" data-consent-open>${t("Gérer les cookies", "Manage cookies")}</button>
      </span>
      <a href="#contenu">${t("Aller en haut ↑", "Back to top ↑")}</a>
    </div>
  </footer>`;
}

function bandeauCookies() {
  return `<div class="consent" id="consent" role="region" aria-label="Cookies" hidden>
    <p>${t("Nous utilisons des cookies de mesure d’audience pour améliorer le site. Ils ne sont déposés qu’avec votre accord.", "We use audience measurement cookies to improve the site. They are only set with your consent.")} <a href="/politique-de-cookies-ue/">${t("En savoir plus", "Read our cookie policy")}</a></p>
    <div class="consent__btns">
      <button type="button" class="btn btn--ghost" data-consent="non">${t("Refuser", "Decline")}</button>
      <button type="button" class="btn btn--primary" data-consent="oui">${t("Accepter", "Accept")}</button>
    </div>
  </div>`;
}

/**
 * Page complète.
 * @param {{url:string,title:string,description:string,corps:string,fil?:Array,
 *   image?:string, schema?:object|object[], noindex?:boolean, scripts?:string,
 *   mcta?:{href:string,label:string}}} page
 */
/**
 * Rendu différé (classe .cv → content-visibility:auto) des sections hors écran.
 * Exclues : la première section (au-dessus de la ligne de flottaison) et celles
 * qui contiennent des listes .ticks (l'audit de contraste les lit mal).
 */
function renduDiffere(corps) {
  const morceaux = corps.split(/(?=<section\b)/);
  return morceaux.map((m, i) => {
    if (i < 2 || !m.startsWith("<section") || m.includes("ticks")) return m;
    return /^<section class="/.test(m) ? m.replace(/^<section class="/, '<section class="cv ') : m.replace(/^<section/, '<section class="cv"');
  }).join("");
}

export function layout(page, { css, test = false }) {
  const url = abs(page.url);
  const ogImage = abs(urlImage(page.image || "parachute-ascensionnel-mandelieu", 1600, "webp"));
  const robots = test ? "noindex, nofollow" : page.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const cta = page.mcta || { href: urlResa(), label: t("Réserver", "Book") };
  // Versions linguistiques : hreflang + lien du sélecteur de langue.
  const fr = estEn() ? urlFr(page.url) : page.url;
  const en = fr ? urlEn(fr) : undefined;
  const versions = fr && en && !page.noindex ? [["fr", fr], ["en", en], ["x-default", fr]] : [];
  const langues = [
    { code: "fr", nom: "Français", href: estEn() ? fr || "/" : page.url, actif: !estEn() },
    { code: "en", nom: "English", href: estEn() ? page.url : en || "/en/", actif: estEn() },
  ];
  return `<!doctype html>
<html lang="${t("fr", "en")}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <meta name="robots" content="${robots}">
  <link rel="canonical" href="${url}">
  ${versions.map(([l, h]) => `<link rel="alternate" hreflang="${l}" href="${abs(h)}">`).join("\n  ")}
  <meta name="google-site-verification" content="${site.googleVerification}">
  <meta name="theme-color" content="#f5f8fd">
  <meta property="og:locale" content="${t("fr_FR", "en_GB")}">
  <meta property="og:type" content="${page.ogType || "website"}">
  <meta property="og:site_name" content="${site.nomCourt}">
  <meta property="og:title" content="${esc(page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${ogImage}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192">
  <link rel="apple-touch-icon" href="/favicon-180.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="preload" href="/assets/polices/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
  <style>${css}</style>
  ${jsonLd(page)}
</head>
<body>
  <a class="skip" href="#contenu">${t("Aller au contenu", "Skip to content")}</a>
  ${entete(page.url, page.reservation || urlResa(), langues)}
  <main id="contenu">
${renduDiffere(page.corps)}
  </main>
  ${pied()}
  <a class="btn btn--primary mcta" href="${cta.href}" data-mcta>${cta.label} ${ico.fleche}</a>
  ${bandeauCookies()}
  <script src="${assets.js}" defer data-gtm="${site.gtm.join(",")}"></script>
  ${page.scripts || ""}
</body>
</html>
`;
}
