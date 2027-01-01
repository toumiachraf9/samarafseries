/* Notifications : uniquement sur téléphone, dans l'application installée.
   - site ouvert en arrière-plan : affichées par le service worker (messages du chat, demandes d'ami, invitations) ;
   - site fermé : « push » envoyées par le Worker « a2g-salles » (demandes d'ami et invitations, comptes connectés). */
(function () {
  'use strict';
  var API = 'https://a2g-salles.toumiachraf9.workers.dev';
  var TXT = {
    fr: { open: 'Pour les notifications, ouvrez l’application installée.', on: '🔔 Activer les notifications', off: 'Désactiver les notifications', wait: 'Activation…', full: 'Notifications activées, même quand l’application est fermée.', local: 'Notifications activées tant que l’application reste ouverte.', denied: 'Notifications bloquées : autorisez-les dans les réglages du navigateur.', ios: 'Pour les notifications, installez l’application : Partager puis « Sur l’écran d’accueil ».', install: 'Pour les notifications, installez l’application : menu ⋮ du navigateur puis « Installer l’application ».', inv: 'vous invite dans sa salle', req: 'veut être votre ami', why: 'Raison :', sent: 'Notification envoyée au téléphone de votre ami.', none: 'Le serveur n’a joint aucun téléphone de votre ami (notifications non activées chez lui ?).', fail: 'Notification non envoyée. Code :', askT: 'Activer les notifications ?', askD: 'Recevez les invitations et les demandes d’ami, même quand l’application est fermée.', askY: 'Activer', askN: 'Plus tard', join: 'Rejoindre', accept: 'Accepter', refuse: 'Refuser' },
    en: { open: 'To get notifications, open the installed app.', on: '🔔 Turn on notifications', off: 'Turn off notifications', wait: 'Turning on…', full: 'Notifications are on, even when the app is closed.', local: 'Notifications are on while the app stays open.', denied: 'Notifications are blocked: allow them in your browser settings.', ios: 'To get notifications, install the app: Share, then “Add to Home Screen”.', install: 'To get notifications, install the app: browser menu ⋮, then “Install app”.', inv: 'invites you to their room', req: 'wants to be your friend', why: 'Reason:', sent: 'Notification sent to your friend’s phone.', none: 'The server reached none of your friend’s phones (notifications not turned on there?).', fail: 'Notification not sent. Code:', askT: 'Turn on notifications?', askD: 'Get invitations and friend requests, even when the app is closed.', askY: 'Turn on', askN: 'Later', join: 'Join', accept: 'Accept', refuse: 'Decline' },
    ar: { open: 'لتصلك الإشعارات افتح التطبيق المثبّت.', on: '🔔 تفعيل الإشعارات', off: 'إيقاف الإشعارات', wait: 'جارٍ التفعيل…', full: 'الإشعارات مفعّلة حتى عندما يكون التطبيق مغلقًا.', local: 'الإشعارات مفعّلة ما دام التطبيق مفتوحًا.', denied: 'الإشعارات محظورة: اسمح بها من إعدادات المتصفح.', ios: 'لتصلك الإشعارات ثبّت التطبيق: «مشاركة» ثم «إضافة إلى الشاشة الرئيسية».', install: 'لتصلك الإشعارات ثبّت التطبيق: قائمة المتصفح ⋮ ثم «تثبيت التطبيق».', inv: 'يدعوك إلى غرفته', req: 'يريد أن يكون صديقك', why: 'السبب:', sent: 'أُرسل الإشعار إلى هاتف صديقك.', none: 'لم يصل الخادم إلى أي هاتف لصديقك (ربما لم يفعّل الإشعارات).', fail: 'لم يُرسل الإشعار. الرمز:', askT: 'تفعيل الإشعارات؟', askD: 'استقبل الدعوات وطلبات الصداقة حتى عندما يكون التطبيق مغلقًا.', askY: 'تفعيل', askN: 'لاحقًا', join: 'انضمام', accept: 'قبول', refuse: 'رفض' }
  };
  var OFF = 'a2g-push-off', UID = 'a2g-push-uid';
  var full = false, working = false, uid = '', why = '';
  function lang() { var l = (document.documentElement.lang || 'en').slice(0, 2); return TXT[l] ? l : 'en'; }
  function T(k) { return TXT[lang()][k]; }
  function get(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function set(k, v) { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} }
  // uniquement sur téléphone (ou tablette), et uniquement dans l'application installée
  var ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  var phone = ios || /Android/.test(navigator.userAgent);
  var app = !!(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  var has = phone && app && 'Notification' in window && 'serviceWorker' in navigator && window.isSecureContext;
  function enabled() { return has && Notification.permission === 'granted' && !get(OFF); }
  function changed() { window.dispatchEvent(new Event('a2g-push')); }
  function reg() { return navigator.serviceWorker.register('sw-a2g.js').then(function () { return navigator.serviceWorker.ready; }); }

  function post(path, body) {
    return Promise.resolve(window.a2gToken ? window.a2gToken() : '').then(function (t) {
      if (!t) throw new Error('not-signed-in');
      return fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(body) });
    }).then(function (r) { if (!r.ok) throw new Error('push-' + r.status); return r; });
  }
  function bytes(b64) { var s = atob(b64.replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(s, function (c) { return c.charCodeAt(0); }); }
  // abonne cet appareil au compte connecté (nécessaire pour les notifications site fermé)
  function subscribe() {
    if (!enabled() || !uid || !window.PushManager) return Promise.resolve();
    var mine = uid;
    return Promise.all([reg(), fetch(API + '/push/key').then(function (r) { if (!r.ok) throw new Error('key'); return r.json(); })]).then(function (x) {
      return x[0].pushManager.getSubscription().then(function (s) {
        return s || x[0].pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(x[1].key) });
      });
    }).then(function (s) { return post('/push/sub', { sub: s.toJSON(), lang: lang() }); })
      .then(function () { full = true; why = ''; set(UID, mine); changed(); })
      .catch(function (e) { full = false; why = String(e && e.message || e).slice(0, 80); console.warn('[notifications]', why); changed(); });
  }
  function unsubscribe() {
    full = false; set(UID, '');
    if (!('serviceWorker' in navigator)) return Promise.resolve();
    return navigator.serviceWorker.getRegistration().then(function (r) { return r && r.pushManager && r.pushManager.getSubscription(); })
      .then(function (s) { return s && s.unsubscribe(); }).catch(function () {});
  }

  function show(title, body, tag, url, extra) {
    if (!enabled()) return;
    var o = { body: body, tag: tag, icon: 'assets/icon-512.png', badge: 'assets/badge-96.png', data: { url: url || '' } };
    for (var k in extra || {}) o[k] = extra[k];
    reg().then(function (r) { return r.showNotification(title, o); }).catch(function () {});
  }
  // demande d'ami ou invitation : même présentation que la notification « application fermée »
  function local(kind, name, from, pic) {
    if (full) return;                                   // le « push » s'en charge
    var t = TXT[lang()];
    show(name, t[kind], 'a2g-' + kind + '-' + from, 'friends.html', {
      icon: pic || 'assets/icon-512.png', requireInteraction: kind === 'inv',
      actions: [{ action: 'yes', title: kind === 'inv' ? t.join : t.accept }, { action: 'no', title: t.refuse }],
      data: { k: kind, from: from, url: 'friends.html' }
    });
  }

  function toggle() {
    if (enabled()) { set(OFF, '1'); unsubscribe().then(changed); changed(); return; }
    working = true; changed();
    Promise.resolve(Notification.requestPermission()).then(function (p) {
      if (p !== 'granted') return;
      set(OFF, ''); return reg().then(subscribe);
    }).catch(function () {}).then(function () { working = false; changed(); });
  }

  // petit message chez celui qui invite : ce que le serveur a répondu
  function tell(text) {
    var d = document.createElement('div'); d.className = 'a2g-toast'; d.setAttribute('role', 'status'); d.textContent = text;
    d.style.cssText = 'position:fixed;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:2147483000;max-width:420px;margin:0 auto;padding:12px 16px;border-radius:16px;background:#1c1f26;color:#f4f5f7;border:1px solid #3b404c;font-size:13.5px;text-align:center';
    (document.fullscreenElement || document.body).appendChild(d);
    setTimeout(function () { d.remove(); }, 9000);
  }

  // bouton + phrase d'état, utilisé par la page Amis, la cloche et le menu ☰
  function row() {
    var box = document.createElement('div'); box.className = 'a2g-push'; box.style.cssText = 'display:grid;gap:6px';
    function note(k) { var p = document.createElement('p'); p.textContent = T(k); p.style.cssText = 'margin:0;font-size:12.5px;opacity:.75'; box.appendChild(p); }
    if (!phone) return null;
    if (!app) { note(ios ? 'ios' : window.a2gInstalled && window.a2gInstalled() ? 'open' : 'install'); return box; }
    if (!has) return null;
    if (Notification.permission === 'denied') { note('denied'); return box; }
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn small';
    b.textContent = T(working ? 'wait' : enabled() ? 'off' : 'on'); b.disabled = working;
    b.addEventListener('click', toggle); box.appendChild(b);
    if (enabled() && !working) {
      note(full ? 'full' : 'local');
      if (!full && why) { var w = document.createElement('small'); w.textContent = T('why') + ' ' + why; w.style.cssText = 'opacity:.6;overflow-wrap:anywhere'; box.appendChild(w); }
    }
    return box;
  }

  /* l'application propose elle-même les notifications ; « Plus tard » : on repose la question dans 3 jours */
  var ASK = 'a2g-push-later', asking = false;
  function propose(tries) {
    if (asking || !has || !uid || Notification.permission !== 'default' || get(OFF) || Date.now() - Number(get(ASK) || 0) < 3 * 864e5) return;
    // on attend que les autres fenêtres (visite guidée, invitation…) soient fermées
    if (!document.body || document.querySelector('.mmodal:not([hidden]), #fr-card, #fr-wait, #fr-info, #tour')) {
      if (tries < 40) setTimeout(function () { propose(tries + 1); }, 3000);
      return;
    }
    asking = true;
    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
    var back = el('div', 'mmodal a2g-confirm'); back.setAttribute('data-k', 'notif'); back.setAttribute('role', 'dialog'); back.setAttribute('aria-modal', 'true');
    var box = el('div', 'mmodal-box'), ic = el('div', 'mm-ic'), acts = el('div', 'mmodal-btns');
    ic.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 8H4c0-1 2-2 2-8M10 21h4"/></svg>';
    function close() { asking = false; back.remove(); }
    var later = el('button', 'btn', T('askN')), yes = el('button', 'btn primary', T('askY'));
    later.type = yes.type = 'button';
    later.addEventListener('click', function () { set(ASK, String(Date.now())); close(); });
    yes.addEventListener('click', function () { set(ASK, String(Date.now())); close(); toggle(); });   // le clic permet la demande du téléphone
    acts.appendChild(later); acts.appendChild(yes);
    [ic, el('h2', '', T('askT')), el('p', '', T('askD')), acts].forEach(function (n) { box.appendChild(n); });
    back.appendChild(box); document.body.appendChild(back);
  }

  function onUser(u) {
    var next = u ? u.uid : '';
    if (next === uid && next) return;
    uid = next;
    if (!next) { if (get(UID)) unsubscribe().then(changed); return; }     // déconnexion : cet appareil ne reçoit plus rien
    subscribe();
    setTimeout(function () { propose(0); }, 2500);
  }
  window.addEventListener('a2g-user', function (e) { onUser(e.detail); });
  if (window.__a2gUser) onUser(window.__a2gUser);

  // échec précédent (réseau, serveur pas à jour) : on réessaie au retour sur l'application
  document.addEventListener('visibilitychange', function () { if (!document.hidden && uid && !full) subscribe(); });

  window.a2gPush = {
    row: row,
    show: show,
    local: local,
    send: function (kind, to) {
      post('/push/send', { kind: kind, to: to }).then(function (r) { return r.json(); })
        .then(function (d) { tell(T(d && d.sent > 0 ? 'sent' : 'none')); })
        .catch(function (e) { console.warn('[notifications]', e.message); tell(T('fail') + ' ' + String(e.message).slice(0, 60)); });
    }
  };
})();
