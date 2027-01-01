/* Diagnostic : envoie les erreurs techniques au Worker « a2g-diag ». Jamais le chat, les noms, le code de salle ni les fichiers. */
(function () {
  'use strict';
  var URL_DIAG = 'https://a2g-diag.toumiachraf9.workers.dev';
  var session = Math.random().toString(36).slice(2, 8), count = 0, seen = {}, journal = [], started = Date.now();
  function note(m) { journal.push(Math.round((Date.now() - started) / 1000) + 's ' + String(m).slice(0, 110)); if (journal.length > 8) journal.shift(); }

  function clean(x) {
    var s = x && x.message ? (x.name || 'Error') + ': ' + x.message : typeof x === 'string' ? x : x && x.type ? 'event:' + x.type : typeof x;
    return String(s)
      .replace(/(https?|wss?|blob):\S+/g, '[url]')
      .replace(/[^\s"'«»]+\.(mp4|mkv|webm|mov|m4v|pdf|srt|vtt)\b/gi, '[fichier]')
      .replace(/samaraf-series-\S+|\b\d{6,}\b/g, '[id]')
      .slice(0, 300);
  }
  // où l'erreur s'est produite : fonctions, fichiers et lignes (adresses raccourcies au nom du fichier)
  function trace(err) {
    if (!err || !err.stack) return '';
    return String(err.stack).split('\n').filter(function (l) { return /^\s*at |@/.test(l); }).slice(0, 6).map(function (l) {
      return l.trim().replace(/(https?|blob):[^\s)]*\//g, '').replace(/\?[^:\s)]*/g, '').replace(/#[^:\s)]*/g, '');
    }).join(' | ').slice(0, 500);
  }
  function connexions() {
    return (window.__a2gPCs || []).filter(function (p) { return p.connectionState !== 'closed'; }).slice(-6)
      .map(function (p) { return p.connectionState + '/' + p.iceConnectionState; }).join(', ');
  }
  function report(kind, detail, err) {
    // les échecs de connexion arrivent en série (chaque nouvel essai a un numéro) : un seul rapport toutes les 5 minutes, le journal montre la suite
    var key = kind === 'connexion' ? kind : kind + detail, now = Date.now();
    if (count >= 15 || (seen[key] && (kind !== 'connexion' || now - seen[key] < 300000))) return;   // jamais de rafale
    seen[key] = now; count++;
    var v = document.querySelector('video'), x = document.getElementById('xfer');
    var body = {
      session: session, kind: kind, detail: detail, trace: trace(err),
      video: v ? 'durée ' + Math.round(v.duration || 0) + ' s, pause ' + v.paused + ', réseau ' + v.networkState + ', tampon jusqu’à ' + (v.buffered.length ? Math.round(v.buffered.end(v.buffered.length - 1)) : 0) + ' s' : '',
      connexions: connexions(), online: navigator.onLine, visible: document.visibilityState,
      since: Math.round((Date.now() - started) / 1000), journal: journal.join(' / '),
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
    else if (e.message) report('erreur JS', clean(e.message) + ' @ ' + String(e.filename || '').split('/').pop().split('?')[0] + ':' + e.lineno + ':' + e.colno, e.error);
  }, true);
  window.addEventListener('unhandledrejection', function (e) { report('promesse rejetée', clean(e.reason), e.reason); });
  var orig = console.error;
  console.error = function () {
    orig.apply(console, arguments);
    try {
      var err = Array.prototype.filter.call(arguments, function (a) { return a && a.stack; })[0];
      report('console', Array.prototype.map.call(arguments, clean).join(' ').slice(0, 300), err);
    } catch (e) {}
  };
  var origWarn = console.warn;
  console.warn = function () {
    origWarn.apply(console, arguments);
    try { note('warn ' + Array.prototype.map.call(arguments, clean).join(' ')); } catch (e) {}
  };
  ['online', 'offline'].forEach(function (n) { window.addEventListener(n, function () { note('réseau ' + n); }); });
  document.addEventListener('visibilitychange', function () { note('page ' + document.visibilityState); });
  ['play', 'pause', 'seeking', 'waiting'].forEach(function (n) {
    document.addEventListener(n, function (e) { if (e.target.tagName === 'VIDEO') note(n + ' à ' + Math.round(e.target.currentTime) + ' s'); }, true);
  });

  // connexion WebRTC en échec, ou coupée depuis plus de 8 s
  var Orig = window.RTCPeerConnection, nPc = 0;
  if (Orig) {
    window.RTCPeerConnection = function (cfg, extra) {
      var pc = new Orig(cfg, extra), num = ++nPc, t = null;
      pc.addEventListener('connectionstatechange', function () {
        var s = pc.connectionState;
        note('connexion ' + num + ' ' + s);
        clearTimeout(t);
        if (s === 'failed') report('connexion', 'n°' + num + ' en échec');
        else if (s === 'disconnected') t = setTimeout(function () {
          if (pc.connectionState === 'disconnected') report('connexion', 'n°' + num + ' coupée depuis 8 s');
        }, 8000);
      });
      return pc;
    };
    window.RTCPeerConnection.prototype = Orig.prototype;
    if (Orig.generateCertificate) window.RTCPeerConnection.generateCertificate = Orig.generateCertificate.bind(Orig);
  }

  // image figée : la lecture est en cours, la page visible, mais plus rien n'avance depuis 8 s
  var last = '', since = 0, told = false, freezes = 0;
  setInterval(function () {
    var v = document.querySelector('video');
    if (!v || v.paused || v.ended || document.visibilityState !== 'visible' || !(v.currentSrc || v.srcObject)) { last = ''; return; }
    var q = v.getVideoPlaybackQuality ? v.getVideoPlaybackQuality().totalVideoFrames : 0;
    // en direct, le son peut continuer alors que l'image est figée : on regarde les images affichées
    var mark = q && v.videoWidth ? 'i' + q : 't' + v.currentTime;
    if (mark !== last) { last = mark; since = Date.now(); told = false; return; }
    if (!told && Date.now() - since >= 8000) {
      told = true;
      report('image figée', 'n°' + (++freezes) + ' à ' + Math.round(v.currentTime) + ' s, ' + (v.srcObject ? 'direct' : 'fichier'));
    }
  }, 2000);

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
