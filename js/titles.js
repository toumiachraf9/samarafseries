/* Titre de l'onglet propre à chaque page, dans la langue du site. Le compteur de messages non lus « (2) » est gardé devant. */
(function () {
  var S = ' · anything2gether';
  var T = {
    fr: { index: 'anything2gether : regarder ensemble', app: 'Accueil' + S, room: 'Salle' + S, login: 'Connexion' + S, profile: 'Mon profil' + S, friends: 'Mes amis' + S, folio: 'Lecture' + S },
    en: { index: 'anything2gether: watch together', app: 'Home' + S, room: 'Room' + S, login: 'Sign in' + S, profile: 'My profile' + S, friends: 'My friends' + S, folio: 'Reading' + S },
    ar: { index: 'anything2gether: شاهدوا معًا', app: 'الرئيسية' + S, room: 'الغرفة' + S, login: 'تسجيل الدخول' + S, profile: 'ملفي' + S, friends: 'أصدقائي' + S, folio: 'القراءة' + S }
  };
  var page = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '');
  if (page === 'room') page = 'app';
  function lang() {
    var l = '';
    try { l = localStorage.getItem('a2g-lang') || ''; } catch (e) {}
    if (!T[l]) l = String((navigator.languages && navigator.languages[0]) || navigator.language || 'en').slice(0, 2).toLowerCase();
    return T[l] ? l : 'en';
  }
  function fix() {
    var key = page === 'app' && document.body && document.body.classList.contains('in-room') ? 'room' : page;
    var want = T[lang()][key];
    if (!want) return;
    var n = document.title.match(/^\(\d+\) /);
    var full = (n ? n[0] : '') + want;
    if (document.title !== full) document.title = full;
  }
  var mo = new MutationObserver(fix);
  function start() {
    var t = document.querySelector('title');
    if (t) mo.observe(t, { childList: true, characterData: true, subtree: true });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    fix();
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
