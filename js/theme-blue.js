/* Chargé tôt sur toutes les pages : thème par défaut « Graphite », habillage graphite et fond animé continu d'une page à l'autre. */
/* L'ancien accent turquoise du thème Océan devient le bleu du site, aussi pour les thèmes déjà enregistrés. */
try { var t = localStorage.getItem('samaraf-theme'); if (t && /#7ee8d4/i.test(t)) localStorage.setItem('samaraf-theme', t.replace(/#7ee8d4/gi, '#8ab4ff')); } catch (e) {}

(function () {
  'use strict';
  var G = ['#0b0d11', '#1c1f26', '#2a2e38'], AC = '#f4f5f7', OLD = '#021b2e,#0b4f6c,#20a4a8';
  /* Remise à zéro unique du thème (2027-01-01) : chaque appareil repart une fois du thème par défaut, puis chacun choisit librement.
     La date est fixe : un thème choisi après elle (ici ou sur le compte) est conservé ; un thème de compte plus ancien est remplacé. */
  var RESET = 1798792359000, FLAG = 'a2g-theme-reset';
  try {
    if (localStorage.getItem(FLAG) !== String(RESET)) {
      localStorage.removeItem('samaraf-wp');
      localStorage.setItem('samaraf-theme', JSON.stringify({ v: 3, c: G, a: 170, ac: AC, d: 20, p: 50, fit: 'cover', ts: RESET, wpId: '', amb: true, ambSet: 'ocean' }));
      localStorage.setItem('samaraf-theme-ts', String(RESET));
      localStorage.setItem(FLAG, String(RESET));
    }
  } catch (e) {}

  var saved = null;
  try {
    saved = JSON.parse(localStorage.getItem('samaraf-theme') || 'null');
    // ancien thème par défaut jamais choisi par la personne : il devient Graphite
    if (saved && !saved.ts && !+localStorage.getItem('samaraf-theme-ts') && String(saved.c).toLowerCase() === OLD) {
      saved.c = G.slice(); saved.a = 170; saved.ac = AC; localStorage.setItem('samaraf-theme', JSON.stringify(saved));
    }
  } catch (e) {}

  window.a2gSkin = function (c) { document.documentElement.toggleAttribute('data-graphite', String(c).toLowerCase() === G.join()); };
  window.a2gSkin(saved && saved.c ? saved.c : G);

  /* L'image affichée et son glissement dépendent de l'heure : en changeant de page, on reprend au même endroit. */
  window.a2gAmbPos = function (n) { return Math.floor(Date.now() / 60000) % n; };
  window.a2gAmbResume = function (box) {
    var delay = -(Date.now() % 60000) / 1000 + 's';
    box.classList.add('a2g-now');          // pas de fondu à l'ouverture de la page
    Array.prototype.forEach.call(box.children, function (s) { s.style.animationDelay = delay; });
    setTimeout(function () { box.classList.remove('a2g-now'); }, 150);
  };

  var css = document.createElement('style');
  css.textContent =
    '.bgl .amb.a2g-now,.bgl .amb.a2g-now .amb-s{transition:none!important}' +
    'html[data-graphite]{--bg:#0b0d11;--panel:rgba(28,31,38,var(--pa,.8));--panel-2:rgba(42,46,56,calc(var(--pa,.8) + .1));--panel-solid:#1c1f26;--line:#3b404c;--fg:#f4f5f7;--muted:#a6acbc;--accent2:#aab1c2}' +
    'html[data-graphite] .mm-card,html[data-graphite] #fr-modal .fr-box,html[data-graphite] .a2g-ask{background:#1c1f26}' +
    /* le « 2 » du logo et le point d'attente restent bleus, quel que soit le thème */
    'html body .logo b,html body .topbar .logo b,html body .brand span{color:#8ab4ff;-webkit-text-fill-color:#8ab4ff;background:none}' +
    'html body .topbar .logo .logo-t{color:#f4f5f7;-webkit-text-fill-color:#f4f5f7;background:none}' +   /* le titre reste blanc, seul le « 2 » est bleu */
    'html body .dot.wait{background:#8ab4ff}';
  (document.head || document.documentElement).appendChild(css);
})();
