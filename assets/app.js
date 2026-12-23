/* Mandelieu Watersports — script unique, chargé en defer.
   Reprend le script du fichier de style (header, menus, carrousel, onglets),
   rendu tolérant aux pages qui n'ont pas tous les composants. */
(function () {
  'use strict';
  var moi = document.currentScript;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Version anglaise (/en/) : textes générés par le script dans la langue de la page.
  var EN = document.documentElement.lang === 'en';
  var tr = function (fr, en) { return EN ? en : fr; };
  var note1 = function (n) { return EN ? n.toFixed(1) : n.toFixed(1).replace('.', ','); };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Header : ombre au scroll + CTA mobile ---------- */
  var header = $('#header'), mcta = $('[data-mcta]');
  // Bouton « Réserver » fixe : caché tant que le module de réservation est à l'écran (il le
  // masquerait) et, sur une fiche produit, tant que le bouton principal est visible.
  var ctaFiche = $('[data-cta-fiche]'), aLEcran = [];
  var majMcta = function (y) {
    if (mcta) mcta.classList.toggle('is-visible', !aLEcran.length && (!!ctaFiche || y > 480));
  };
  if (mcta && 'IntersectionObserver' in window) {
    var obsMcta = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        aLEcran = aLEcran.filter(function (el) { return el !== e.target; });
        if (e.isIntersecting) aLEcran.push(e.target);
      });
      majMcta(window.scrollY);
    });
    $$('iframe[data-wa-resa]').concat(ctaFiche || []).forEach(function (el) { obsMcta.observe(el); });
  }
  var onScroll = function () {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    majMcta(y);
  };
  // Lecture de scrollY différée au « load » : au démarrage, elle forcerait un
  // calcul de mise en page complet avant le premier affichage (tâche longue).
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', onScroll);

  /* ---------- Dropdown Activités ---------- */
  var ddBtn = $('[data-dropdown]'), ddPanel = $('#dd-activites');
  function setDD(open) { if (!ddBtn) return; ddBtn.setAttribute('aria-expanded', open); ddPanel.classList.toggle('is-open', open); }
  if (ddBtn) {
    ddBtn.addEventListener('click', function (e) { e.stopPropagation(); setDD(ddBtn.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.dropdown')) setDD(false); });
  }

  /* ---------- Bouton d'appel : téléphone ou WhatsApp ---------- */
  var apBtn = $('.header__call[aria-controls]'), apMenu = $('#appel-menu');
  function setAp(open) { if (!apBtn) return; apBtn.setAttribute('aria-expanded', open); apMenu.classList.toggle('is-open', open); }
  if (apBtn) {
    apBtn.addEventListener('click', function (e) { e.stopPropagation(); setAp(apBtn.getAttribute('aria-expanded') !== 'true'); });
    apMenu.addEventListener('click', function (e) { if (e.target.closest('a')) setAp(false); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.appel')) setAp(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && apBtn.getAttribute('aria-expanded') === 'true') { setAp(false); apBtn.focus(); } });
  }

  /* ---------- Burger / tiroir ---------- */
  var burger = $('.burger'), drawer = $('#drawer');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? tr('Fermer le menu', 'Close the menu') : tr('Ouvrir le menu', 'Open the menu'));
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', !open);
    document.body.classList.toggle('menu-open', open);
    if (open) setTimeout(function () { $('.drawer__panel a, .drawer__panel button').focus(); }, 350);
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  drawer.addEventListener('click', function (e) { if (e.target.closest('a') || e.target.hasAttribute('data-close')) setMenu(false); });
  $$('.drawer__acc').forEach(function (acc) {
    var sub = document.getElementById(acc.getAttribute('aria-controls'));
    acc.addEventListener('click', function () { var o = acc.getAttribute('aria-expanded') !== 'true'; acc.setAttribute('aria-expanded', o); sub.classList.toggle('is-open', o); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    setDD(false);
    if (drawer.classList.contains('is-open')) { setMenu(false); burger.focus(); }
  });

  /* ---------- Vidéos d'arrière-plan du hero (autoplay, muettes, en boucle) ----------
     La photo reste dessous (affiche + repli) ; la vidéo n'est téléchargée
     qu'après le chargement de la page, et jamais en mode « animations réduites »,
     en économie de données ou sur connexion lente (la photo reste alors seule).
     Écran en portrait (téléphone) : version verticale ; sinon version paysage 16:9. */
  var cnx = navigator.connection || {};
  var sansVideo = reduce || !!cnx.saveData || /2g|3g/.test(cnx.effectiveType || '');
  var mqPortrait = window.matchMedia('(max-aspect-ratio: 1/1)');
  var sourceVideo = function (v) { return (mqPortrait.matches && v.dataset.videoPortrait) || v.dataset.videoSrc; };
  var charger = function (v) { var src = sourceVideo(v); if (v.getAttribute('src') !== src) v.src = src; };
  var videoFond = function (v, jouer, auDebut) {
    if (!v || sansVideo) return;
    if (!jouer) { v.pause(); return; }
    charger(v);
    if (auDebut && v.currentTime) v.currentTime = 0;
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  };
  // Mise en mémoire tampon sans lecture : la vidéo démarre sans attente à la sélection.
  var precharger = function (v) {
    if (!v || sansVideo || v.getAttribute('src')) return;
    v.autoplay = false; // sinon l'attribut autoplay la lancerait en arrière-plan
    v.preload = 'auto'; charger(v);
  };
  $$('.hero__video').forEach(function (v) {
    v.addEventListener('playing', function () { v.classList.add('is-playing'); });
  });
  var apresChargement = function (fn) {
    if (document.readyState === 'complete') setTimeout(fn, 300);
    else window.addEventListener('load', function () { setTimeout(fn, 300); });
  };

  /* ---------- Hero : slider à onglets (accueil) ---------- */
  var hero = $('#hero');
  if (hero && $('.tabs', hero)) {
    var slides = $$('.hero__slide', hero), tabs = $$('.tab', hero);
    // Une diapositive vidéo reste affichée le temps de sa vidéo (~12 s), une photo 6,5 s.
    var DURATION = 6500, FONDU = 700, i = 0, auto = !reduce, suspendu = false, pret = false, visible = true, timer;
    var videoDe = function (k) { return $('.hero__video', slides[k]); };

    var videosActives = function (auDebut) {
      if (!pret) return;
      slides.forEach(function (s, k) { videoFond(videoDe(k), k === i && visible, auDebut && k === i); });
    };
    var prechargerSuivante = function () {
      for (var k = 1; k < slides.length; k++) { var v = videoDe((i + k) % slides.length); if (v) { precharger(v); return; } }
    };
    var go = function (n, focus) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
      if (focus) tabs[i].focus();
      videosActives(true);
      restart();
    };
    // Défilement automatique, suspendu au survol et au focus clavier (lecture du texte).
    var restart = function () {
      clearTimeout(timer);
      if (!auto || suspendu) return;
      var v = videoDe(i), d = DURATION;
      if (v && !sansVideo) {
        // Fin calée sur la vidéo (le fondu se termine avec elle) ; tant qu'elle n'a pas
        // démarré, délai de sécurité : l'événement « playing » relance le calcul.
        d = !v.paused && v.duration ? Math.max(1500, (v.duration - v.currentTime) * 1000 - FONDU) : DURATION + 1500;
      }
      timer = setTimeout(function () { go(i + 1); }, d);
    };
    // Dès qu'une vidéo tourne, la suivante se charge en arrière-plan.
    slides.forEach(function (s, k) {
      var v = videoDe(k);
      if (v) v.addEventListener('playing', function () {
        if (k === i) restart();
        setTimeout(prechargerSuivante, 1500);
      });
    });
    // Hors écran : vidéo en pause (processeur et batterie épargnés).
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; videosActives(); }).observe(hero);
    }
    // Rotation du téléphone : bascule entre les versions portrait et paysage.
    var bascule = function () {
      slides.forEach(function (s, k) {
        var v = videoDe(k);
        if (v && v.getAttribute('src') && v.getAttribute('src') !== sourceVideo(v)) { v.classList.remove('is-playing'); charger(v); }
      });
      videosActives();
    };
    if (mqPortrait.addEventListener) mqPortrait.addEventListener('change', bascule);
    var suspendre = function (v) { suspendu = v; restart(); };
    hero.addEventListener('mouseenter', function () { suspendre(true); });
    hero.addEventListener('mouseleave', function () { suspendre(false); });
    hero.addEventListener('focusin', function () { suspendre(true); });
    hero.addEventListener('focusout', function (e) { if (!hero.contains(e.relatedTarget)) suspendre(false); });
    hero.addEventListener('click', function (e) {
      var t = e.target.closest('.tab'); if (t) { go(tabs.indexOf(t)); return; }
      var b = e.target.closest('[data-action]'); if (!b) return;
      if (b.dataset.action === 'next') go(i + 1);
      if (b.dataset.action === 'prev') go(i - 1);
    });
    $('.tabs', hero).addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1, true); }
    });
    var x0 = null, y0 = null;
    hero.addEventListener('touchstart', function (e) { if (e.target.closest('.tabbar')) return; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? i + 1 : i - 1);
      x0 = null;
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { clearTimeout(timer); slides.forEach(function (s) { videoFond($('.hero__video', s), false); }); }
      else { videosActives(); restart(); }
    });
    apresChargement(function () { pret = true; videosActives(); });
    restart();
  } else {
    // Hero de page : une seule vidéo éventuelle.
    apresChargement(function () { $$('.hero__video').forEach(function (v) { videoFond(v, true); }); });
  }

  /* ---------- Ancres internes : les sections hors écran ont un rendu différé
     (content-visibility), on recale la position une fois qu'elles sont rendues. ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href').length < 2) return;
    var cible = document.getElementById(a.getAttribute('href').slice(1)); if (!cible) return;
    e.preventDefault();
    var aller = function () { cible.scrollIntoView({ behavior: 'auto', block: 'start' }); };
    aller(); requestAnimationFrame(function () { requestAnimationFrame(aller); });
    history.replaceState(null, '', a.getAttribute('href'));
  });

  /* ---------- Galerie des fiches produit : la miniature cliquée remplace la grande photo ---------- */
  var galerie = $('[data-galerie]');
  if (galerie) {
    var vignettes = $$('.pdp__thumb');
    vignettes.forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.classList.contains('is-active')) return;
        vignettes.forEach(function (x) { var on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', on); });
        var img = $('img', galerie), srcs = $$('source', galerie);
        var remplacer = function () {
          srcs.forEach(function (so) { so.srcset = so.type === 'image/avif' ? b.dataset.avif : b.dataset.webp; });
          img.src = b.dataset.src; img.alt = b.dataset.alt; img.width = +b.dataset.w; img.height = +b.dataset.h;
        };
        if (reduce) { remplacer(); return; }
        galerie.classList.add('is-changing');
        setTimeout(function () {
          remplacer();
          var fin = function () { requestAnimationFrame(function () { galerie.classList.remove('is-changing'); }); };
          if (img.decode) img.decode().then(fin, fin); else img.onload = fin;
        }, 200);
      });
    });
  }

  /* ---------- Onglets de réservation (ARIA tabs) ---------- */
  var btabs = $$('.btab'), bpanels = $$('.bpanel');
  function selectB(k, focus) {
    btabs.forEach(function (t, j) { var on = j === k; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    bpanels.forEach(function (p, j) { var on = j === k; p.toggleAttribute('hidden', !on); if (on && !reduce) { p.classList.remove('is-entering'); void p.offsetWidth; p.classList.add('is-entering'); } });
    if (focus) btabs[k].focus();
  }
  btabs.forEach(function (t, k) {
    t.addEventListener('click', function () { selectB(k); });
    t.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight') n = (k + 1) % btabs.length;
      if (e.key === 'ArrowLeft') n = (k - 1 + btabs.length) % btabs.length;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = btabs.length - 1;
      if (n !== null) { e.preventDefault(); selectB(n, true); }
    });
  });

  /* ---------- Consentement cookies : GTM chargé uniquement après « Accepter » ---------- */
  var CLE = 'mws-consentement', SIX_MOIS = 1000 * 60 * 60 * 24 * 182;
  var consent = $('#consent');
  function lire() {
    try { var v = JSON.parse(localStorage.getItem(CLE)); return v && Date.now() - v.t < SIX_MOIS ? v.choix : null; } catch (e) { return null; }
  }
  function ecrire(choix) { try { localStorage.setItem(CLE, JSON.stringify({ choix: choix, t: Date.now() })); } catch (e) {} }
  function chargerGtm() {
    if (window.__gtm) return; window.__gtm = true;
    ((moi && moi.dataset.gtm) || '').split(',').filter(Boolean).forEach(function (id) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      var s = document.createElement('script'); s.async = true;
      s.src = 'https://www.googletagmanager.com/gtm.js?id=' + id;
      document.head.appendChild(s);
    });
  }
  function montrer(v) { consent.hidden = !v; document.body.classList.toggle('consent-open', v); }
  if (consent) {
    var choix = lire();
    if (choix === 'oui') chargerGtm();
    if (!choix) montrer(true);
    consent.addEventListener('click', function (e) {
      var b = e.target.closest('[data-consent]'); if (!b) return;
      ecrire(b.dataset.consent); montrer(false);
      if (b.dataset.consent === 'oui') chargerGtm();
    });
    document.addEventListener('click', function (e) { if (e.target.closest('[data-consent-open]')) montrer(true); });
  }

  /* ---------- Réservation WA Nautique (iframe) : hauteur ajustée au contenu ---------- */
  var cadresResa = $$('iframe[data-wa-resa]');
  if (cadresResa.length) {
    window.addEventListener('message', function (e) {
      if (e.origin !== 'https://wa-nautique-gestion.netlify.app') return;
      var d = e.data || {};
      var f = cadresResa.filter(function (c) { return c.contentWindow === e.source; })[0];
      if (!f) return;
      if (d.waResaHeight) f.style.height = d.waResaHeight + 'px';
      // Changement d'étape dans le module : on ramène le haut du module à l'écran.
      if (d.waResaScrollTop && f.getBoundingClientRect().top < 0) f.scrollIntoView({ block: 'start' });
    });
  }

  /* ---------- Médias différés ---------- */
  // Diapositives cachées du carrousel : après le chargement complet de la page.
  var hydrater = function () {
    $$('[data-srcset],[data-src]').forEach(function (el) {
      if (el.dataset.srcset) { el.srcset = el.dataset.srcset; el.removeAttribute('data-srcset'); }
      if (el.dataset.src) { el.src = el.dataset.src; el.removeAttribute('data-src'); }
    });
  };
  if (document.readyState === 'complete') setTimeout(hydrater, 2000);
  else window.addEventListener('load', function () { setTimeout(hydrater, 2000); });
  // Aperçus vidéo : à l'approche de la vidéo.
  var videos = $$('video[data-poster]');
  if (videos.length) {
    var poser = function (v) { v.poster = v.dataset.poster; v.removeAttribute('data-poster'); };
    if ('IntersectionObserver' in window) {
      var iov = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { poser(e.target); iov.unobserve(e.target); } }); }, { rootMargin: '500px 0px' });
      videos.forEach(function (v) { iov.observe(v); });
    } else videos.forEach(poser);
  }

  /* ---------- Carrousel d'avis : boutons précédent / suivant + barre de progression ---------- */
  function majNavAvis() {
    $$('.reviews').forEach(function (r) {
      var ul = $('[data-avis-liste]', r), nav = $('[data-avis-nav]', r);
      if (!ul || !nav) return;
      var deborde = ul.scrollWidth > ul.clientWidth + 4;
      nav.hidden = !deborde;
      if (!deborde) return;
      var ratio = ul.clientWidth / ul.scrollWidth;
      var pos = ul.scrollLeft / (ul.scrollWidth - ul.clientWidth);
      var c = $('[data-avis-curseur]', r);
      c.style.width = (ratio * 100) + '%';
      c.style.transform = 'translateX(' + (pos * (1 / ratio - 1) * 100) + '%)';
      $('[data-avis-prec]', r).disabled = ul.scrollLeft < 4;
      $('[data-avis-suiv]', r).disabled = pos > 0.99;
    });
  }
  $$('.reviews').forEach(function (r) {
    var ul = $('[data-avis-liste]', r);
    if (!ul || !$('[data-avis-nav]', r)) return;
    var pas = function (sens) {
      var li = $('li', ul), w = li ? li.getBoundingClientRect().width + 12 : ul.clientWidth;
      ul.scrollBy({ left: sens * w, behavior: reduce ? 'auto' : 'smooth' });
    };
    $('[data-avis-prec]', r).addEventListener('click', function () { pas(-1); });
    $('[data-avis-suiv]', r).addEventListener('click', function () { pas(1); });
    ul.addEventListener('scroll', majNavAvis, { passive: true });
    // La section a un rendu différé (content-visibility) : mesure à son affichage.
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { if (en[0].isIntersecting) majNavAvis(); }, { rootMargin: '200px 0px' }).observe(r);
  });
  // Pas de mesure immédiate : elle forcerait un calcul de mise en page complet
  // pendant le chargement (tâche longue). L'observateur mesure après le rendu.
  window.addEventListener('resize', majNavAvis);

  /* ---------- Avis Google en direct (Places API New) ----------
     Chargés à l'approche de la section, mis en cache 6 h ; en cas d'échec
     (clé absente, quota, réseau), les avis enregistrés restent affichés. */
  var avis = $('[data-avis-live]');
  if (avis) {
    var CLE_AVIS = 'mws-avis-google' + (EN ? '-en' : ''), TTL = 6 * 3600 * 1000;
    var afficherAvis = function (d) {
      if (d.rating) {
        $('[data-avis-note]', avis).textContent = note1(d.rating) + '/5';
        var et = $('[data-avis-etoiles]', avis);
        et.style.setProperty('--note', d.rating);
        et.setAttribute('aria-label', tr('Note Google : ', 'Google rating: ') + note1(d.rating) + tr(' sur 5', ' out of 5'));
      }
      if (d.userRatingCount) $('[data-avis-total]', avis).innerHTML = EN ? 'Based on <strong>' + d.userRatingCount.toLocaleString('en-GB') + ' Google reviews</strong>' : 'Basée sur <strong>' + d.userRatingCount.toLocaleString('fr-FR') + ' avis</strong> Google';
      if (d.googleMapsUri) $('[data-avis-lien]', avis).href = d.googleMapsUri;
      var liste = (d.reviews || []).filter(function (r) { return r.text && r.text.text; })
        .sort(function (a, b) { return (b.publishTime || '').localeCompare(a.publishTime || ''); });
      if (!liste.length) return;
      var ul = $('[data-avis-liste]', avis);
      ul.textContent = '';
      liste.forEach(function (r) {
        var li = document.createElement('li'), bq = document.createElement('blockquote');
        var p = document.createElement('p'); p.textContent = '« ' + r.text.text + ' »';
        var pied = document.createElement('footer');
        var et = document.createElement('span'); et.className = 'reviews__mini';
        et.textContent = '★★★★★'.slice(0, Math.round(r.rating || 5)); et.setAttribute('aria-label', (r.rating || 5) + tr(' sur 5', ' out of 5'));
        pied.appendChild(et);
        var auteur = r.authorAttribution || {};
        var nom = document.createElement(auteur.uri ? 'a' : 'span');
        nom.textContent = auteur.displayName || tr('Client Google', 'Google user');
        if (auteur.uri) { nom.href = auteur.uri; nom.rel = 'noopener'; nom.target = '_blank'; }
        pied.appendChild(nom);
        if (r.relativePublishTimeDescription) pied.appendChild(document.createTextNode(' · ' + r.relativePublishTimeDescription));
        bq.appendChild(p); bq.appendChild(pied); li.appendChild(bq); ul.appendChild(li);
      });
      ul.scrollLeft = 0; majNavAvis();
    };
    var chargerAvis = function () {
      try { var c = JSON.parse(localStorage.getItem(CLE_AVIS)); if (c && Date.now() - c.t < TTL) return afficherAvis(c.d); } catch (e) {}
      fetch('https://places.googleapis.com/v1/places/' + encodeURIComponent(avis.dataset.place) + '?languageCode=' + (EN ? 'en' : 'fr'), {
        headers: { 'X-Goog-Api-Key': avis.dataset.cle, 'X-Goog-FieldMask': 'rating,userRatingCount,reviews,googleMapsUri' }
      }).then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
        .then(function (d) { try { localStorage.setItem(CLE_AVIS, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {} afficherAvis(d); })
        .catch(function () {});
    };
    if ('IntersectionObserver' in window) {
      var ioa = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { ioa.disconnect(); chargerAvis(); } }, { rootMargin: '800px 0px' });
      ioa.observe(avis);
    } else chargerAvis();
  }

  /* ---------- Carte Google Maps chargée au clic ---------- */
  $$('[data-map-open]').forEach(function (b) {
    b.addEventListener('click', function () {
      var box = b.closest('[data-map]'), f = document.createElement('iframe');
      f.src = box.dataset.map; f.title = 'Carte : Mandelieu Watersports, plage de la Rague'; f.loading = 'lazy';
      f.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
      box.appendChild(f); b.remove();
    });
  });

  /* ---------- Formulaire d'autorisation mineur : signature + impression ---------- */
  var form = $('#attestation');
  if (form) {
    var today = $('[data-today]'); if (today) today.textContent = new Date().toLocaleDateString('fr-FR');
    var c = $('#signature'), ctx = c.getContext('2d'), drawing = false, signed = false;
    ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.strokeStyle = '#0c1d4a';
    var pos = function (e) { var r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * c.width / r.width, y: (e.clientY - r.top) * c.height / r.height }; };
    c.addEventListener('pointerdown', function (e) { drawing = true; c.setPointerCapture(e.pointerId); var p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
    c.addEventListener('pointermove', function (e) { if (!drawing) return; var p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); signed = true; });
    c.addEventListener('pointerup', function () { drawing = false; });
    $('[data-sig-clear]').addEventListener('click', function () { ctx.clearRect(0, 0, c.width, c.height); signed = false; });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (!signed) { alert('Merci de signer le formulaire avant de l’imprimer.'); return; }
      window.print();
    });
  }
})();
