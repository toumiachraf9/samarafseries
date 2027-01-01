/* Flèches haut / bas de la page de présentation : chaque toucher va à la partie précédente ou suivante. */
(function () {
  'use strict';
  var css = document.createElement('style');
  css.textContent = '.pg-arrows{position:fixed;z-index:19;inset-inline-end:max(14px,env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));display:grid;gap:10px}' +
    '.pg-arrows button{width:46px;height:46px;padding:0;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(255,255,255,.18);background:rgba(28,31,38,.86);color:#f4f5f7;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.4);transition:opacity .2s}' +
    '.pg-arrows button:hover{border-color:#8ab4ff;color:#8ab4ff}.pg-arrows button.off{opacity:0;visibility:hidden}' +
    '.pg-arrows svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}';
  document.head.appendChild(css);
  var NAMES = { en: ['Previous section', 'Next section'], fr: ['Partie précédente', 'Partie suivante'], ar: ['القسم السابق', 'القسم التالي'] };
  var box = document.createElement('div'); box.className = 'pg-arrows';
  function make(path) {
    var b = document.createElement('button'); b.type = 'button';
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>';
    box.appendChild(b); return b;
  }
  var up = make('M6 15l6-6 6 6'), down = make('M6 9l6 6 6-6');
  document.body.appendChild(box);
  function bottom() { return Math.max(0, document.documentElement.scrollHeight - innerHeight); }
  // débuts des parties : les grands titres et les blocs (un bloc juste sous un titre compte avec lui)
  function stops() {
    var head = document.querySelector('.top'), h = head ? head.offsetHeight : 0, out = [0];
    [].forEach.call(document.querySelectorAll('main > h2, main > section:not(.hero)'), function (el) {
      if (!el.getClientRects().length) return;
      var y = Math.min(bottom(), Math.max(0, el.getBoundingClientRect().top + scrollY - h - 10));
      if (y - out[out.length - 1] > 220) out.push(y);
    });
    if (bottom() - out[out.length - 1] > 40) out.push(bottom());
    // une partie plus haute que l'écran est parcourue en plusieurs fois, pour ne rien sauter
    var all = [0];
    out.slice(1).forEach(function (y) {
      while (y - all[all.length - 1] > innerHeight) all.push(all[all.length - 1] + Math.round((innerHeight - h) * .9));
      all.push(y);
    });
    return all;
  }
  function go(dir) {
    var s = stops(), y = scrollY, i;
    if (dir > 0) { for (i = 0; i < s.length; i++) if (s[i] > y + 20) return scrollTo({ top: s[i], behavior: 'smooth' }); }
    else { for (i = s.length - 1; i >= 0; i--) if (s[i] < y - 20) return scrollTo({ top: s[i], behavior: 'smooth' }); }
  }
  up.addEventListener('click', function () { go(-1); });
  down.addEventListener('click', function () { go(1); });
  function paint() {
    var n = NAMES[(document.documentElement.lang || 'en').slice(0, 2)] || NAMES.en;
    up.setAttribute('aria-label', n[0]); down.setAttribute('aria-label', n[1]);
    up.classList.toggle('off', scrollY < 40); down.classList.toggle('off', scrollY > bottom() - 40);
  }
  addEventListener('scroll', paint, { passive: true }); addEventListener('resize', paint); addEventListener('load', paint);
  paint();
})();
