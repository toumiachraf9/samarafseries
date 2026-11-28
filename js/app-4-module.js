/* Comptes : Firebase Authentication (e-mail, Google) + profil (pseudo, photo 128 px) dans Firestore. Les clés sont publiques. */
(async function () {
  try {
    var base = 'https://www.gstatic.com/firebasejs/11.0.2/';
    var A = await import(base + 'firebase-app.js');
    var U = await import(base + 'firebase-auth.js');
    var F = await import(base + 'firebase-firestore.js');
    var app = A.initializeApp({
      apiKey: "AIzaSyBMLpHz3JBPI1_RFYXcl4PdHhE10FB_v8Q",
      authDomain: "anything2gether-9be31.firebaseapp.com",
      projectId: "anything2gether-9be31",
      storageBucket: "anything2gether-9be31.firebasestorage.app",
      messagingSenderId: "904544548153",
      appId: "1:904544548153:web:9d38f5cee9b80af31de4e8"
    });
    var auth = U.getAuth(app);
    auth.languageCode = 'fr';
    var db = F.getFirestore(app);
    var prof = null;
    function fallbackName(u) { return u.displayName || (u.email || '').split('@')[0]; }
    function build(u, p) {
      return u ? { uid: u.uid, name: (p && p.name) || fallbackName(u), email: u.email || '', avatar: (p && p.avatar) || u.photoURL || '' } : null;
    }
    function emit(o) { window.__a2gUser = o; window.dispatchEvent(new CustomEvent('a2g-user', { detail: o })); }
    async function loadProf(u) {
      try { var s = await F.getDoc(F.doc(db, 'profiles', u.uid)); return s.exists() ? s.data() : null; } catch (e) { return null; }
    }
    async function pub(u) { prof = u ? await loadProf(u) : null; emit(build(u, prof)); }
    U.onAuthStateChanged(auth, function (u) { pub(u); });
    U.getRedirectResult(auth).catch(function () {});
    window.a2gAuth = {
      signIn: function (em, pw) { return U.signInWithEmailAndPassword(auth, em, pw); },
      signUp: function (em, pw, name) {
        return U.createUserWithEmailAndPassword(auth, em, pw).then(function (c) {
          return U.updateProfile(c.user, { displayName: String(name || '').slice(0, 20) }).then(function () { return pub(auth.currentUser); });
        });
      },
      google: function () {
        var p = new U.GoogleAuthProvider();
        return U.signInWithPopup(auth, p).catch(function (e) {
          if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) return U.signInWithRedirect(auth, p);
          throw e;
        });
      },
      reset: function (em) { return U.sendPasswordResetEmail(auth, em); },
      out: function () { return U.signOut(auth); },
      saveProfile: async function (name, avatar) {
        var u = auth.currentUser; if (!u) throw new Error('not-signed-in');
        var data = { name: String(name || '').trim().slice(0, 20) || fallbackName(u), avatar: avatar || '' };
        await F.setDoc(F.doc(db, 'profiles', u.uid), data, { merge: true });
        prof = data; emit(build(u, prof));
      }
    };
  } catch (e) { console.error('[comptes]', e); }
})();
