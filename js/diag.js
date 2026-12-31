/* Diagnostic : envoie les erreurs techniques au Worker « a2g-diag ». Jamais le chat, les noms, le code de salle ni les fichiers. */
(function () {
  'use strict';
  var URL_DIAG = 'https://a2g-diag.toumiachraf9.workers.dev';
  var session = Math.random().toString(36).slice(2, 8), count = 0, seen = {};

  function clean(x) {
    var s = x && x.message ? (x.name || 'Error') + ': ' + x.message : typeof x === 'string' ? x : x && x.type ? 'event:' + x.type : typeof x;
    return String(s)
      .replace(/(https?|wss?|blob):\S+/g, '[url]')
      .replace(/[^\s"'«»]+\.(mp4|mkv|webm|mov|m4v|pdf|srt|vtt)\b/gi, '[fichier]')
      .replace(/samaraf-series-\S+|\b\d{6,}\b/g, '[id]')
      .slice(0, 300);
  }
  function report(kind, detail) {
    var key = kind + detail;
    if (count >= 15 || seen[key]) return;   // jamais de rafale
    seen[key] = 1; count++;
    var v = document.querySelector('video'), x = document.getElementById('xfer');
    var body = {
      session: session, kind: kind, detail: detail,
      page: location.pathname.split('/').pop(),
      time: v ? Math.round(v.currentTime) : null,
      ready: v ? v.readyState : null,
      transfer: x && !x.hidden ? x.textContent.replace(/[^\d%.,]/g, '').slice(0, 30) : '',
      network: navigator.connection ? navigator.connection.effectiveType : '',
      device: navigator.userAgent.slice(0, 160)
    };
    try { fetch(URL_DIAG, { method: 'POST', body: JSON.stringify(body), keepalive: true }).catch(function () {}); } catch (e) {}
  }

  window.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'VIDEO') report('erreur vidéo', 'code ' + (e.target.error && e.target.error.code));
    else if (e.message) report('erreur JS', clean(e.message) + ' @ ' + String(e.filename || '').split('/').pop().split('?')[0] + ':' + e.lineno);
  }, true);
  window.addEventListener('unhandledrejection', function (e) { report('promesse rejetée', clean(e.reason)); });
  var orig = console.error;
  console.error = function () {
    orig.apply(console, arguments);
    try { report('console', Array.prototype.map.call(arguments, clean).join(' ').slice(0, 300)); } catch (e) {}
  };

  // blocage de plus de 8 s pendant la lecture
  var timer = null, stalls = 0;
  document.addEventListener('waiting', function (e) {
    var v = e.target;
    if (v.tagName !== 'VIDEO' || v.paused || timer) return;
    timer = setTimeout(function () { timer = null; report('blocage', 'n°' + (++stalls) + ' à ' + Math.round(v.currentTime) + ' s'); }, 8000);
  }, true);
  ['playing', 'pause', 'emptied'].forEach(function (n) {
    document.addEventListener(n, function () { clearTimeout(timer); timer = null; }, true);
  });
})();
