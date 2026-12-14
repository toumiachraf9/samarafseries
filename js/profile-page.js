/* Page « Mon profil » : autonome (ses propres textes fr / en / ar), même compte que l'application. */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  var D = {
    en: { title: 'My profile', back: 'Back', h_prof: 'Profile', h_theme: 'Theme', h_acct: 'Account', nick: 'Nickname', save: 'Save changes', saving: 'Saving…', saved: 'Profile saved.', save_err: "Couldn't save. Check your connection and try again.",
      photo: 'Change photo', photo_rm: 'Remove photo', photo_bad: "That file isn't a valid image.", photo_pend: 'New photo ready. Save to keep it.',
      theme_p: 'Save the colors you picked on the home screen to your account, so they follow you on every device.', theme_btn: 'Save my theme', theme_ok: 'Theme saved to your account.', theme_err: "Couldn't save the theme.",
      email: 'E-mail', via: 'Signed in with', pic: 'Photo', created: 'Member since', google: 'Google', mail: 'E-mail and password', pic_google: 'Google', pic_custom: 'Custom', pic_none: 'None',
      reset: 'Change password', reset_ok: 'Reset e-mail sent. Check your inbox.', reset_err: "Couldn't send the e-mail. Try again in a moment.", out: 'Log out',
      err_t: "We couldn't load your account. Check your connection and try again.", retry: 'Try again', home: 'Back to the app', guest_t: 'You are not signed in.', guest_btn: 'Sign in' },
    fr: { title: 'Mon profil', back: 'Retour', h_prof: 'Profil', h_theme: 'Thème', h_acct: 'Compte', nick: 'Pseudo', save: 'Enregistrer', saving: 'Enregistrement…', saved: 'Profil enregistré.', save_err: "Impossible d'enregistrer. Vérifie ta connexion et réessaie.",
      photo: 'Changer la photo', photo_rm: 'Retirer la photo', photo_bad: "Ce fichier n'est pas une image valide.", photo_pend: 'Nouvelle photo prête. Enregistre pour la garder.',
      theme_p: "Enregistre sur ton compte les couleurs choisies sur l'écran d'accueil pour les retrouver sur tous tes appareils.", theme_btn: 'Enregistrer mon thème', theme_ok: 'Thème enregistré sur ton compte.', theme_err: "Impossible d'enregistrer le thème.",
      email: 'E-mail', via: 'Connexion par', pic: 'Photo', created: 'Membre depuis', google: 'Google', mail: 'E-mail et mot de passe', pic_google: 'Google', pic_custom: 'Personnalisée', pic_none: 'Aucune',
      reset: 'Changer le mot de passe', reset_ok: 'E-mail de réinitialisation envoyé. Vérifie ta boîte de réception.', reset_err: "Impossible d'envoyer l'e-mail. Réessaie dans un instant.", out: 'Se déconnecter',
      err_t: "Impossible de charger ton compte. Vérifie ta connexion et réessaie.", retry: 'Réessayer', home: "Retour à l'application", guest_t: "Tu n'es pas connecté.", guest_btn: 'Se connecter' },
    ar: { title: 'ملفي الشخصي', back: 'رجوع', h_prof: 'الملف الشخصي', h_theme: 'المظهر', h_acct: 'الحساب', nick: 'الاسم المستعار', save: 'حفظ التغييرات', saving: 'جارٍ الحفظ…', saved: 'تم حفظ الملف الشخصي.', save_err: 'تعذّر الحفظ. تحقّق من اتصالك وأعد المحاولة.',
      photo: 'تغيير الصورة', photo_rm: 'إزالة الصورة', photo_bad: 'هذا الملف ليس صورة صالحة.', photo_pend: 'الصورة الجديدة جاهزة. احفظ للاحتفاظ بها.',
      theme_p: 'احفظ في حسابك الألوان التي اخترتها في الشاشة الرئيسية لتجدها على كل أجهزتك.', theme_btn: 'حفظ مظهري', theme_ok: 'تم حفظ المظهر في حسابك.', theme_err: 'تعذّر حفظ المظهر.',
      email: 'البريد الإلكتروني', via: 'طريقة الدخول', pic: 'الصورة', created: 'عضو منذ', google: 'Google', mail: 'البريد وكلمة المرور', pic_google: 'Google', pic_custom: 'مخصّصة', pic_none: 'لا يوجد',
      reset: 'تغيير كلمة المرور', reset_ok: 'تم إرسال رسالة إعادة التعيين. تحقّق من بريدك.', reset_err: 'تعذّر إرسال الرسالة. أعد المحاولة بعد قليل.', out: 'تسجيل الخروج',
      err_t: 'تعذّر تحميل حسابك. تحقّق من اتصالك وأعد المحاولة.', retry: 'إعادة المحاولة', home: 'العودة إلى التطبيق', guest_t: 'لم تسجّل الدخول.', guest_btn: 'تسجيل الدخول' }
  };
  var lang = 'en';
  try { var sv = localStorage.getItem('a2g-lang'); if (sv && D[sv]) lang = sv; else { var nv = ((navigator.languages && navigator.languages[0]) || navigator.language || 'en').slice(0, 2).toLowerCase(); if (D[nv]) lang = nv; } } catch (e) {}
  var T = D[lang];
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = T.title + ' — anything2gether';
  window.addEventListener('storage', function (e) { if (e.key === 'a2g-lang' && D[e.newValue] && e.newValue !== lang) location.reload(); });

  var acct = null, pending = null, removePhoto = false, dirty = false, settled = false, loaded = false;
  var KEY = 'a2g-acct';
  function hint() { try { var h = JSON.parse(localStorage.getItem(KEY) || 'null'); return h && h.u ? h.u : null; } catch (e) { return null; } }
  function setHint(u) { try { localStorage.setItem(KEY, JSON.stringify({ u: u ? { uid: u.uid, name: u.name, email: u.email, avatar: u.avatar && u.avatar.length < 3000 ? u.avatar : '' } : null })); } catch (e) {} }

  function txt() {
    $('pf-title').textContent = T.title; $('pf-back').setAttribute('aria-label', T.back); $('pf-back').title = T.back;
    $('pf-h-prof').textContent = T.h_prof; $('pf-h-theme').textContent = T.h_theme; $('pf-h-acct').textContent = T.h_acct;
    $('pf-l-name').textContent = T.nick; $('prof-save').textContent = T.save;
    $('pf-cam').title = T.photo; $('pf-cam').setAttribute('aria-label', T.photo); $('pf-rmphoto').textContent = T.photo_rm;
    $('pf-theme-p').textContent = T.theme_p; $('prof-theme-save').textContent = T.theme_btn;
    $('prof-reset').textContent = T.reset; $('pf-out').textContent = T.out;
    $('pf-err-t').textContent = T.err_t; $('pf-retry').textContent = T.retry; $('pf-err-home').textContent = T.home;
  }
  function initial(n) { n = (n || '').trim(); return n ? Array.from(n)[0].toUpperCase() : '·'; }
  function setStatus(id, msg, kind) { var e = $(id); e.textContent = msg || ''; e.className = 'pf-st' + (kind ? ' ' + kind : ''); }
  function busy(btn, on, label) { btn.classList.toggle('busy', !!on); btn.disabled = !!on; if (label) btn.textContent = label; }

  function showAvatar(src, name) {
    var img = $('prof-img'), face = $('pf-face');
    face.textContent = initial(name);
    if (!src) { img.hidden = true; img.removeAttribute('src'); return; }
    img.onload = function () { img.hidden = false; };
    img.onerror = function () { img.hidden = true; };
    if (img.getAttribute('src') !== src) { img.hidden = true; img.src = src; } else img.hidden = false;
  }
  function renderInfo() {
    var box = $('prof-info'); box.textContent = '';
    if (!acct) return;
    var google = acct.provider === 'google.com';
    var pic = acct.avatar ? (acct.googlePhoto ? T.pic_google : T.pic_custom) : T.pic_none;
    var d = null; try { d = acct.created ? new Date(acct.created).toLocaleDateString(lang, { year: 'numeric', month: 'long', day: 'numeric' }) : ''; } catch (e) {}
    var rows = [[T.email, acct.email || '—'], [T.via, google ? T.google : T.mail], [T.pic, pic], [T.created, d || '—']];
    rows.forEach(function (r) {
      var row = document.createElement('div'); row.className = 'pf-row';
      var a = document.createElement('span'); a.textContent = r[0];
      var b = document.createElement('span'); b.textContent = r[1];
      row.appendChild(a); row.appendChild(b); box.appendChild(row);
    });
    $('prof-reset').hidden = google || !acct.email;
  }
  function fill(u, partial) {
    acct = u;
    var name = u.name || '', avatar = pending !== null ? pending : (removePhoto ? '' : u.avatar);
    $('pf-hname').textContent = name; $('pf-hmail').textContent = u.email || '';
    showAvatar(avatar, name);
    if (!dirty) { $('prof-name').value = name; $('pf-count').textContent = Array.from(name).length + '/20'; }
    $('pf-rmphoto').hidden = !(pending || (u.avatar && !u.googlePhoto && !removePhoto));
    renderInfo();
    if (!partial) {
      loaded = true;
      $('pf-main').classList.remove('pf-loading');
      $('prof-name').disabled = false; $('prof-save').disabled = false; $('prof-theme-save').disabled = false;
    }
  }

  // état de départ : on affiche tout de suite ce que l'on sait (cache local), le reste arrive avec Firebase
  txt();
  var h0 = hint();
  if (h0) { $('pf-hname').textContent = h0.name || ''; $('pf-hmail').textContent = h0.email || ''; showAvatar(h0.avatar, h0.name); $('prof-name').value = h0.name || ''; }
  else $('pf-face').textContent = '';

  function showError() {
    if (settled) return; settled = true;
    $('pf-main').hidden = true; $('pf-err').hidden = false;
  }
  var timer = setTimeout(function () { if (!loaded) showError(); }, 12000);
  window.addEventListener('a2g-auth-failed', function () { if (!loaded) { clearTimeout(timer); showError(); } });

  function onUser(u) {
    if (u === undefined) return;
    if (!u) {                       // déconnecté (confirmé par Firebase) : retour à l'application
      clearTimeout(timer); setHint(null); location.replace('app.html'); return;
    }
    clearTimeout(timer); settled = true; $('pf-err').hidden = true; $('pf-main').hidden = false;
    var partial = u.profLoaded === false;
    if (!partial) setHint(u);
    fill(u, partial);
  }
  window.addEventListener('a2g-user', function (e) { onUser(e.detail); });
  if (window.__a2gUser !== undefined) onUser(window.__a2gUser);

  $('pf-retry').addEventListener('click', function () { location.reload(); });

  // photo : recadrée au centre et réduite à 128 px avant l'envoi
  function resizeAvatar(file) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () {
        var im = new Image();
        im.onload = function () {
          var S = 128, c = document.createElement('canvas'); c.width = S; c.height = S;
          var side = Math.min(im.width, im.height), sx = (im.width - side) / 2, sy = (im.height - side) / 2;
          c.getContext('2d').drawImage(im, sx, sy, side, side, 0, 0, S, S);
          var url = c.toDataURL('image/webp', 0.85);
          if (url.indexOf('data:image/webp') !== 0) url = c.toDataURL('image/jpeg', 0.85);
          res(url);
        };
        im.onerror = function () { rej(new Error('image')); };
        im.src = fr.result;
      };
      fr.onerror = function () { rej(new Error('file')); };
      fr.readAsDataURL(file);
    });
  }
  $('pf-cam').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('prof-file').click(); } });
  $('prof-file').addEventListener('change', function () {
    var f = this.files && this.files[0]; this.value = ''; if (!f || !acct) return;
    resizeAvatar(f).then(function (url) { pending = url; removePhoto = false; fill(acct, false); setStatus('prof-msg', T.photo_pend); })
      .catch(function () { setStatus('prof-msg', T.photo_bad, 'err'); });
  });
  $('pf-rmphoto').addEventListener('click', function () {
    pending = null; removePhoto = true; if (acct) fill(acct, false); setStatus('prof-msg', T.photo_pend);
  });
  $('prof-name').addEventListener('input', function () { dirty = true; $('pf-count').textContent = Array.from(this.value).length + '/20'; });

  $('prof-save').addEventListener('click', function () {
    if (!window.a2gAuth || !acct || !loaded) return;
    var btn = this, keep = acct.avatar && acct.avatar.indexOf('data:') === 0 ? acct.avatar : '';
    var av = pending !== null ? pending : (removePhoto ? '' : keep);
    busy(btn, true, T.saving); setStatus('prof-msg', '');
    window.a2gAuth.saveProfile($('prof-name').value, av)
      .then(function () { pending = null; removePhoto = false; dirty = false; busy(btn, false, T.save); setStatus('prof-msg', T.saved, 'ok'); })
      .catch(function () { busy(btn, false, T.save); setStatus('prof-msg', T.save_err, 'err'); });
  });
  $('prof-reset').addEventListener('click', function () {
    if (!window.a2gAuth || !acct || !acct.email) return;
    var btn = this; busy(btn, true); setStatus('prof-reset-msg', '');
    window.a2gAuth.reset(acct.email)
      .then(function () { busy(btn, false); setStatus('prof-reset-msg', T.reset_ok, 'ok'); })
      .catch(function () { busy(btn, false); setStatus('prof-reset-msg', T.reset_err, 'err'); });
  });
  $('prof-theme-save').addEventListener('click', function () {
    var btn = this, raw = null;
    try { raw = localStorage.getItem('samaraf-theme'); } catch (e) {}
    if (!window.a2gAuth || !acct) return;
    busy(btn, true); setStatus('prof-theme-msg', '');
    window.a2gAuth.saveTheme(raw || '{}')
      .then(function () { busy(btn, false); setStatus('prof-theme-msg', T.theme_ok, 'ok'); })
      .catch(function () { busy(btn, false); setStatus('prof-theme-msg', T.theme_err, 'err'); });
  });
  $('pf-out').addEventListener('click', function () {
    var btn = this; busy(btn, true);
    var done = function () { setHint(null); location.replace('app.html'); };
    if (window.a2gAuth && window.a2gAuth.out) window.a2gAuth.out().then(done, done); else done();
  });
})();
