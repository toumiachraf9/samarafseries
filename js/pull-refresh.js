/* Tirer vers le bas pour actualiser, sur l'accueil (téléphone). La page ne défile pas elle-même sur mobile, donc le navigateur
   ne propose plus ce geste : on le refait ici. Jamais dans une salle, pour ne pas couper la vidéo par erreur. */
(function () {
  'use strict';
  if (!matchMedia('(pointer: coarse)').matches) return;
  var home = document.getElementById('home');
  if (!home) return;
  var SEUIL = 110, x0 = 0, y0 = 0, pull = 0, on = false, box = null;
  var css = document.createElement('style');
  css.textContent = '#a2g-ptr{position:fixed;z-index:2147483000;left:50%;top:env(safe-area-inset-top,0px);width:40px;height:40px;margin-left:-20px;border-radius:50%;display:grid;place-items:center;background:#2a2e38;color:#f4f5f7;box-shadow:0 6px 18px rgba(0,0,0,.4);pointer-events:none;transform:translateY(-50px)}' +
    '#a2g-ptr svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}' +
    '#a2g-ptr.ok{color:#8ab4ff}#a2g-ptr.go svg{animation:a2gPtr .7s linear infinite}@keyframes a2gPtr{to{transform:rotate(360deg)}}';
  document.head.appendChild(css);
  function hide() { on = false; pull = 0; if (box) { box.remove(); box = null; } }
  function atTop(el) {
    for (; el && el !== document.documentElement; el = el.parentElement) if (el.scrollTop > 0) return false;
    return true;
  }
  document.addEventListener('touchstart', function (e) {
    hide();
    var t = e.target;
    if (e.touches.length !== 1 || !matchMedia('(max-width: 700px)').matches || document.body.classList.contains('in-room')) return;
    if (!home.contains(t) || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || !atTop(t)) return;
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; on = true;
  }, { passive: true });
  document.addEventListener('touchmove', function (e) {
    if (!on) return;
    var dx = e.touches[0].clientX - x0, dy = e.touches[0].clientY - y0;
    if (e.touches.length !== 1 || dy < 0 || (!box && Math.abs(dx) > Math.abs(dy))) { hide(); return; }
    if (dy < 12) return;
    pull = dy;
    if (!box) {
      box = document.createElement('div'); box.id = 'a2g-ptr';
      box.innerHTML = '<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg>';
      document.body.appendChild(box);
    }
    box.style.transform = 'translateY(' + (Math.min(dy, SEUIL * 1.3) / 2 - 30) + 'px) rotate(' + dy * 2 + 'deg)';
    box.classList.toggle('ok', dy >= SEUIL);
  }, { passive: true });
  document.addEventListener('touchend', function () {
    if (!on || pull < SEUIL || !box) { hide(); return; }
    on = false;
    box.style.transform = 'translateY(' + (SEUIL / 2 - 30) + 'px)'; box.classList.add('go');
    location.reload();
  });
  document.addEventListener('touchcancel', hide);
})();
