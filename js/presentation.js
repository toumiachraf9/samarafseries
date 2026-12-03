// Page de présentation : langue (FR / EN / AR) et thème de l'utilisateur (même réglage que la salle)
(function () {
  var T = {
    fr: { h1a: 'Regardez ensemble,', h1b: 'même à distance', hp: "anything2gether synchronise la vidéo entre vous deux, avec un chat, des jeux et une file d'attente. Rien à installer, gratuit, et sans inscription obligatoire.",
      see: 'Voir les fonctions', fh: "Tout ce qu'il faut pour regarder à deux", fs: 'Une salle, un code, et vous lancez la même vidéo au même moment.',
      f1t: 'Lecture synchronisée', f1d: "Lecture, pause et position suivent l'hôte en temps réel sur les deux appareils.",
      f2t: 'Plateformes de vidéo', f2d: 'YouTube, Dailymotion, Twitch, Kick et Facebook, avec le lien ou la vidéo choisie.',
      f3t: 'Vos propres fichiers', f3d: 'Envoyez votre vidéo directement à votre ami, de pair à pair, sans la mettre en ligne.',
      f4t: 'Chat en direct', f4d: 'Messages, émojis et photos pendant la lecture, avec les notifications dans la salle.',
      f5t: 'Jeux à deux', f5d: 'Quiz, morpion, pierre-feuille-ciseaux, mémoire et coloriage, pour patienter ensemble.',
      f6t: "File d'attente", f6d: "Préparez une playlist : les vidéos se lancent automatiquement, une après l'autre.",
      f7t: 'Mode cinéma', f7d: "La vidéo prend tout l'écran, le plein écran et la rotation sur téléphone sont inclus.",
      f8t: 'Thèmes personnalisables', f8d: "Couleurs, fond d'écran et transparence : choisissez l'apparence de votre salle.",
      f9t: 'Compte et profil', f9d: 'Connexion avec Google ou e-mail, photo de profil et thème enregistré sur votre compte.',
      f10t: 'Streameurs récents', f10d: 'Vos chaînes Twitch récentes, avec leur photo et leur nom, à rouvrir en un clic.',
      hh: 'Comment ça marche', hs: "Trois étapes, et vous êtes ensemble.",
      s1t: 'Créez une salle', s1d: 'Vous recevez un identifiant et un code. Gardez le même code si vous voulez le réutiliser.',
      s2t: 'Invitez votre ami', s2d: "Envoyez-lui l'identifiant et le code. Il rejoint la salle depuis son téléphone ou son ordinateur.",
      s3t: 'Choisissez la vidéo', s3d: 'Un lien, une vidéo de votre appareil ou un jeu : la lecture se synchronise pour vous deux.',
      ih: 'En images', is: 'Aperçus de la salle et des fonctions.',
      c1: 'La salle avec la vidéo et le chat.', c2: 'Le menu des jeux à deux.', c3: "La file d'attente dans le lecteur.", c4: "Des thèmes et un fond d'écran personnalisés.",
      fin: 'Prêts à regarder ?', fins: 'Ouvrez la salle, invitez votre ami, et lancez la vidéo.',
      foot: 'site gratuit', app: "Ouvrir l'application", title: 'anything2gether : présentation' },
    en: { h1a: 'Watch together,', h1b: 'even from afar', hp: 'anything2gether keeps the video in sync between you, with chat, games and a queue. Nothing to install, free, no sign-up required.',
      see: 'See features', fh: 'Everything you need to watch together', fs: 'One room, one code, and you start the same video at the same moment.',
      f1t: 'Synced playback', f1d: 'Play, pause and position follow the host in real time on both devices.',
      f2t: 'Video platforms', f2d: 'YouTube, Dailymotion, Twitch, Kick and Facebook, with the link or video you choose.',
      f3t: 'Your own files', f3d: 'Send your video straight to your friend, peer to peer, without uploading it anywhere.',
      f4t: 'Live chat', f4d: 'Messages, emojis and photos during playback, with notifications in the room.',
      f5t: 'Games for two', f5d: 'Quiz, tic-tac-toe, rock-paper-scissors, memory and colouring, to wait together.',
      f6t: 'Queue', f6d: 'Prepare a playlist: videos start automatically, one after another.',
      f7t: 'Cinema mode', f7d: 'The video takes the whole screen; full screen and phone rotation are included.',
      f8t: 'Custom themes', f8d: 'Colours, background and transparency: choose how your room looks.',
      f9t: 'Account and profile', f9d: 'Sign in with Google or email, profile photo and a theme saved to your account.',
      f10t: 'Recent streamers', f10d: 'Your recent Twitch channels, with their photo and name, reopened in one click.',
      hh: 'How it works', hs: "Three steps and you're together.",
      s1t: 'Create a room', s1d: 'You get an ID and a code. Keep the same code if you want to reuse it.',
      s2t: 'Invite your friend', s2d: 'Send them the ID and the code. They join from their phone or computer.',
      s3t: 'Choose the video', s3d: 'A link, a video from your device or a game: playback syncs for both of you.',
      ih: 'In pictures', is: 'A look at the room and its features.',
      c1: 'The room with the video and chat.', c2: 'The games menu for two.', c3: 'The queue in the player.', c4: 'Themes and a custom background.',
      fin: 'Ready to watch?', fins: 'Open the room, invite your friend, and start the video.',
      foot: 'free site', app: 'Open the app', title: 'anything2gether: overview' },
    ar: { h1a: 'شاهدوا معاً،', h1b: 'حتى عن بُعد', hp: 'تزامن anything2gether الفيديو بينكما، مع دردشة وألعاب وقائمة انتظار. لا حاجة للتثبيت، مجاني، ولا يتطلب تسجيلاً.',
      see: 'عرض الميزات', fh: 'كل ما تحتاجه للمشاهدة معاً', fs: 'غرفة واحدة، ورمز واحد، وتبدآن الفيديو نفسه في اللحظة نفسها.',
      f1t: 'تشغيل متزامن', f1d: 'التشغيل والإيقاف والموضع يتبعان المضيف في الوقت الفعلي على الجهازين.',
      f2t: 'منصات الفيديو', f2d: 'YouTube وDailymotion وTwitch وKick وFacebook، بالرابط أو الفيديو الذي تختاره.',
      f3t: 'ملفاتك الخاصة', f3d: 'أرسل فيديوك مباشرة إلى صديقك، من جهاز إلى جهاز، دون رفعه على الإنترنت.',
      f4t: 'دردشة مباشرة', f4d: 'رسائل وإيموجي وصور أثناء التشغيل، مع إشعارات داخل الغرفة.',
      f5t: 'ألعاب لشخصين', f5d: 'مسابقات وإكس أو، وحجر ورقة مقص، وذاكرة، وتلوين، للانتظار معاً.',
      f6t: 'قائمة الانتظار', f6d: 'جهّز قائمة تشغيل: تبدأ الفيديوهات تلقائياً واحداً بعد الآخر.',
      f7t: 'وضع السينما', f7d: 'يأخذ الفيديو الشاشة كلها، ويشمل ملء الشاشة والتدوير على الهاتف.',
      f8t: 'مظاهر قابلة للتخصيص', f8d: 'الألوان والخلفية والشفافية: اختر شكل غرفتك.',
      f9t: 'حساب وملف شخصي', f9d: 'تسجيل الدخول بحساب Google أو البريد، وصورة الملف الشخصي، ومظهر محفوظ في حسابك.',
      f10t: 'البثوث الأخيرة', f10d: 'قنوات Twitch الأخيرة، مع صورتها واسمها، لإعادة فتحها بنقرة واحدة.',
      hh: 'كيف يعمل', hs: 'ثلاث خطوات، وتكونان معاً.',
      s1t: 'أنشئ غرفة', s1d: 'تحصل على معرّف ورمز. احتفظ بالرمز نفسه إن أردت إعادة استخدامه.',
      s2t: 'ادعُ صديقك', s2d: 'أرسل له المعرّف والرمز. ينضم من هاتفه أو حاسوبه.',
      s3t: 'اختر الفيديو', s3d: 'رابط، أو فيديو من جهازك، أو لعبة: التشغيل يتزامن لكما.',
      ih: 'بالصور', is: 'نظرة على الغرفة وميزاتها.',
      c1: 'الغرفة مع الفيديو والدردشة.', c2: 'قائمة الألعاب لشخصين.', c3: 'قائمة الانتظار داخل المشغّل.', c4: 'مظاهر وخلفية مخصصة.',
      fin: 'مستعدان للمشاهدة؟', fins: 'افتح الغرفة، وادعُ صديقك، وابدأ الفيديو.',
      foot: 'موقع مجاني', app: 'افتح التطبيق', title: 'anything2gether: تعريف' }
  };
  var lang = 'fr';
  try { lang = localStorage.getItem('a2g-pres-lang') || ''; } catch (e) {}
  if (!T[lang]) { var nav = (navigator.language || 'fr').slice(0, 2); lang = T[nav] ? nav : 'fr'; }

  function applyLang(l) {
    lang = l; var d = T[l];
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    document.title = d.title;
    document.querySelectorAll('[data-t]').forEach(function (el) { var k = el.getAttribute('data-t'); if (d[k] != null) el.textContent = d[k]; });
    document.querySelectorAll('[data-ta]').forEach(function (el) { var k = el.getAttribute('data-ta'); if (d[k] != null) el.setAttribute('alt', d[k]); });
    var sel = document.getElementById('lang-sel'); if (sel) sel.value = l;
    try { localStorage.setItem('a2g-pres-lang', l); } catch (e) {}
  }

  // thème : mêmes réglages que dans la salle (couleurs, angle, accent, transparence)
  var theme = { c: ['#05060f', '#10204a', '#3a2a7a'], a: 160, ac: '#8ab4ff', p: 80 };
  try {
    var raw = localStorage.getItem('samaraf-theme');
    if (raw) { var x = JSON.parse(raw); if (x && x.c && x.c.length === 3) theme = { c: x.c, a: x.a, ac: x.ac, p: x.p }; }
  } catch (e) {}
  var r = document.documentElement.style;
  r.setProperty('--bg-grad', 'linear-gradient(' + theme.a + 'deg,' + theme.c[0] + ',' + theme.c[1] + ',' + theme.c[2] + ')');
  r.setProperty('--accent', theme.ac);
  r.setProperty('--panel', 'rgba(14,12,26,' + ((theme.p == null ? 80 : theme.p) / 100) + ')');
  // texte sur les boutons : noir sur couleur claire, blanc sur couleur foncée
  var h = theme.ac.replace('#', ''); var v = parseInt(h.length === 3 ? h.split('').map(function (c) { return c + c; }).join('') : h, 16);
  var lum = (((v >> 16) & 255) * 299 + ((v >> 8) & 255) * 587 + (v & 255) * 114) / 1000;
  r.setProperty('--accent-ink', lum > 150 ? '#0b0a14' : '#ffffff');

  var langSel = document.getElementById('lang-sel');
  if (langSel) langSel.addEventListener('change', function () { applyLang(langSel.value); });
  applyLang(lang);
})();
