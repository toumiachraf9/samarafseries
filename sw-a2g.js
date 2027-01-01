/* Service worker :
   1) « lecture à la demande » : sert la vidéo en cours de réception par plages d'octets (HTTP 206) ; les octets viennent de la page.
   2) cache de l'interface (pages, scripts, images du site) pour un démarrage rapide et un site qui s'ouvre même avec un réseau faible.
      Pages HTML : réseau d'abord (toujours à jour), cache en secours. Autres fichiers du site : cache d'abord, mis à jour en arrière-plan.
      Les vidéos, les requêtes partielles et tout ce qui vient d'un autre site ne sont jamais mis en cache.
   Pour forcer un rechargement de tout le cache après une mise en ligne, changer CACHE ci-dessous. */
var CACHE = 'a2g-shell-v62';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('a2g-shell-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function ask(client, sid, a, b) {
  return new Promise(function (resolve) {
    var ch = new MessageChannel();
    ch.port1.onmessage = function (ev) { resolve(ev.data && ev.data.ok ? ev.data : null); };
    client.postMessage({ a2g: 'read', sid: sid, a: a, b: b }, [ch.port2]);
    setTimeout(function () { resolve(null); }, 45000);
  });
}

async function serve(req, sid) {
  var m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') || '');
  var a = m && m[1] !== '' ? parseInt(m[1], 10) : 0;
  var b = m && m[2] !== '' ? parseInt(m[2], 10) + 1 : 0;           // 0 = « jusqu'à la fin » (la page limite la taille)
  var clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  var replies = await Promise.all(clients.map(function (c) { return ask(c, sid, a, b); }));
  var r = replies.find(function (x) { return x; });
  if (!r) return new Response('', { status: 404 });
  var len = r.data.byteLength;
  if (!len) return new Response('', { status: 416, headers: { 'Content-Range': 'bytes */' + r.size } });
  return new Response(r.data, {
    status: 206,
    headers: {
      'Content-Type': r.mime || 'video/mp4',
      'Content-Length': String(len),
      'Content-Range': 'bytes ' + r.start + '-' + (r.start + len - 1) + '/' + r.size,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-store'
    }
  });
}

var STATIC_RE = /\.(?:js|css|png|jpg|jpeg|webp|svg|ico|woff2?|webmanifest)$/i;
var NO_CACHE_RE = /(?:spotify-callback|sw-a2g)\./;

function putCache(req, res) {
  if (res && res.status === 200 && res.type === 'basic') { var c = res.clone(); caches.open(CACHE).then(function (ca) { ca.put(req, c); }).catch(function () {}); }
  return res;
}
function networkFirst(req) {
  return fetch(req).then(function (res) { return putCache(req, res); })
    .catch(function () { return caches.match(req).then(function (r) { return r || caches.match('app.html'); }); });
}
function cacheFirst(req) {
  return caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) { return putCache(req, res); }).catch(function () { return hit; });
    return hit || net;
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request, u = new URL(req.url);
  var i = u.pathname.indexOf('/a2g-stream/');
  if (i >= 0) { e.respondWith(serve(req, u.pathname.slice(i + 12).replace(/\.mp4$/, ''))); return; }
  if (req.method !== 'GET' || u.origin !== self.location.origin || req.headers.has('range')) return;
  if (NO_CACHE_RE.test(u.pathname)) return;
  if (req.mode === 'navigate' || /\.html$/i.test(u.pathname) || /\/$/.test(u.pathname)) e.respondWith(networkFirst(req));
  else if (STATIC_RE.test(u.pathname)) {
    // un script avec ?v=NN ne change jamais pour une même adresse (cache d'abord) ; sans numéro de version : réseau d'abord, pour ne jamais servir un vieux code
    var versioned = /(?:^|&)v=/.test(u.search.slice(1)) || /\/assets\//.test(u.pathname);
    e.respondWith(versioned ? cacheFirst(req) : networkFirst(req));
  }
});

/* ---------- notifications (amis, invitations) envoyées par le Worker « a2g-salles » ---------- */
var PUSH_TXT = {
  fr: { inv: 'vous invite dans sa salle', req: 'veut être votre ami', join: 'Rejoindre', accept: 'Accepter', no: 'Refuser' },
  en: { inv: 'invites you to their room', req: 'wants to be your friend', join: 'Join', accept: 'Accept', no: 'Decline' },
  ar: { inv: 'يدعوك إلى غرفته', req: 'يريد أن يكون صديقك', join: 'انضمام', accept: 'قبول', no: 'رفض' }
};
// « a2g-notif » : la photo des amis (écrite par la page) et la réponse choisie dans la notification (lue par la page)
var NOTIF = 'a2g-notif';
function key(k) { return new URL('__' + k, self.registration.scope).href; }
function face(uid) {
  return caches.open(NOTIF).then(function (c) { return c.match(key('face/' + uid)); }).then(function (r) { return r ? r.text() : ''; }).catch(function () { return ''; });
}
self.addEventListener('push', function (e) {
  var d = {}; try { d = e.data.json(); } catch (x) {}
  var l = PUSH_TXT[d.l] ? d.l : 'en', t = PUSH_TXT[l], k = d.k === 'inv' ? 'inv' : 'req', from = String(d.f || '');
  e.waitUntil(face(from).then(function (pic) {
    var at = Date.now(), tag = 'a2g-' + k + '-' + from;
    return self.registration.showNotification(String(d.n || '?').slice(0, 20), {
      body: t[k], tag: tag, renotify: true, lang: l, dir: l === 'ar' ? 'rtl' : 'ltr',
      icon: pic || 'assets/icon-512.png', badge: 'assets/badge-96.png', vibrate: [150, 80, 150],
      requireInteraction: k === 'inv',
      actions: [{ action: 'yes', title: k === 'inv' ? t.join : t.accept }, { action: 'no', title: t.no }],
      data: { k: k, from: from, url: 'friends.html', at: at }
    }).then(function () {
      if (k !== 'inv') return;
      // l'invitation dure 1 minute : la notification est retirée ensuite (sauf si une plus récente l'a remplacée)
      return new Promise(function (res) { setTimeout(res, 60000); })
        .then(function () { return self.registration.getNotifications({ tag: tag }); })
        .then(function (list) { list.forEach(function (n) { if (n.data && n.data.at === at) n.close(); }); });
    });
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var d = e.notification.data || {}, act = e.action === 'yes' || e.action === 'no' ? e.action : '';
  var saved = act && d.from
    ? caches.open(NOTIF).then(function (c) { return c.put(key('intent'), new Response(JSON.stringify({ k: d.k, act: act, from: d.from, at: Date.now() }))); }).catch(function () {})
    : Promise.resolve();
  e.waitUntil(saved.then(function () { return self.clients.matchAll({ type: 'window', includeUncontrolled: true }); }).then(function (list) {
    var mine = list.filter(function (c) { return c.url.indexOf(self.registration.scope) === 0; });
    if (mine.length) {                              // ne jamais recharger une page ouverte (on quitterait la salle)
      if (act) mine[0].postMessage({ a2g: 'intent' });
      return act === 'no' ? null : mine[0].focus();
    }
    if (act === 'no') return null;                  // refus : on n'ouvre rien, il sera appliqué à la prochaine ouverture
    if (d.k === 'inv') return self.clients.openWindow(act === 'yes' ? 'app.html?join=1' : 'app.html');
    return self.clients.openWindow(d.url || 'app.html');
  }));
});
