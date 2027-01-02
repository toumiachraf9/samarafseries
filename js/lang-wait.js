/* Cache la page tant que son titre est encore en anglais (évite le flash avant la traduction). Secours : 3 s. */
(function () {
  var l = '';
  try { l = localStorage.getItem('a2g-lang') || ''; } catch (e) {}
  if (!/^(fr|en|ar)$/.test(l)) l = String((navigator.languages && navigator.languages[0]) || navigator.language || 'en').slice(0, 2).toLowerCase();
  if (l !== 'fr' && l !== 'ar') return;
  var de = document.documentElement, first = null;
  var css = document.createElement('style');
  css.textContent = 'html.lang-wait body{visibility:hidden}';
  de.appendChild(css); de.classList.add('lang-wait');
  function done() { de.classList.remove('lang-wait'); mo.disconnect(); }
  var mo = new MutationObserver(function () {
    var h = document.querySelector('h1');
    if (!h) return;
    if (first === null) first = h.textContent.trim();
    else if (h.textContent.trim() !== first) done();
  });
  mo.observe(de, { childList: true, subtree: true, characterData: true });
  setTimeout(done, 3000);
})();
