/* Connexions pair à pair sans PeerJS.
 * Signalisation : Firebase Realtime Database (présence des identifiants + messages SDP / ICE).
 * Transport : RTCPeerConnection et RTCDataChannel natifs.
 * L'API reprend ce que l'application utilisait avec PeerJS :
 *   new Peer(id, options), peer.connect(id, { label }), peer.on('open' | 'connection' | 'error' | 'disconnected'),
 *   peer.id, peer.destroyed, peer.disconnected, peer.reconnect(), peer.destroy(),
 *   conn.send(valeur), conn.on('open' | 'data' | 'close' | 'error'), conn.open, conn.label, conn.peer,
 *   conn.dataChannel, conn.peerConnection, conn.close().
 */
(function (global) {
  "use strict";

  // URL de la base Realtime Database (console Firebase → Realtime Database → URL affichée en haut de la page)
  var DB_URL = 'https://anything2gether-9be31-default-rtdb.europe-west1.firebasedatabase.app';
  var PROJECT_ID = 'anything2gether-9be31';
  var SDK = 'https://www.gstatic.com/firebasejs/11.0.2/';
  var PRES = 'a2g/peers/';   // présence : un identifiant de salle = un appareil connecté
  var SIG = 'a2g/sig/';      // boîte aux lettres de signalisation, une par identifiant
  var CHUNK = 16000;         // caractères par morceau : reste sous la taille maximale d'un message WebRTC
  var JSON_TAG = '\u0001';   // préfixe d'un objet JSON envoyé sur le canal
  var PART_TAG = '\u0002';   // préfixe d'un morceau de message long (suivi de « 1 » pour le dernier morceau)

  // ---------- Firebase (chargé à la demande, une seule fois) ----------
  var fbp = null;
  function firebase() {
    if (!fbp) {
      fbp = Promise.all([import(SDK + 'firebase-app.js'), import(SDK + 'firebase-database.js')]).then(function (m) {
        var app = m[0].initializeApp({ databaseURL: DB_URL, projectId: PROJECT_ID }, 'a2g-rtc');
        return { F: m[1], db: m[1].getDatabase(app) };
      });
      fbp.catch(function () { fbp = null; });
    }
    return fbp;
  }

  function rnd(bytes) {
    var a = new Uint8Array(bytes), s = '';
    crypto.getRandomValues(a);
    for (var i = 0; i < a.length; i++) s += ('0' + a[i].toString(16)).slice(-2);
    return s;
  }

  // ---------- Émetteur d'événements minimal ----------
  function Emitter() { this._h = {}; }
  Emitter.prototype.on = function (ev, fn) {
    (this._h[ev] = this._h[ev] || []).push(fn);
    return this;
  };
  Emitter.prototype.emit = function (ev) {
    var args = Array.prototype.slice.call(arguments, 1);
    (this._h[ev] || []).slice().forEach(function (fn) {
      try { fn.apply(null, args); } catch (e) { console.error('[rtc]', e); }
    });
  };

  // ---------- Connexion (un canal de données) ----------
  function Conn(peer, remote, label, cid) {
    Emitter.call(this);
    this._peer = peer;
    this.peer = remote;
    this.label = label;
    this.cid = cid;
    this.open = false;
    this.dataChannel = null;
    this.peerConnection = null;
    this._closed = false;
    this._remoteSet = false;
    this._iceIn = [];   // ICE reçues avant la description distante
    this._iceOut = [];  // ICE locales avant l'envoi de l'offre ou de la réponse
    this._sent = false;
    this._partial = '';
    this._dt = null;
    this._rtt = null;     // temps aller-retour mesuré (secondes), lissé
    this._st = null;
  }
  Conn.prototype = Object.create(Emitter.prototype);
  Conn.prototype.constructor = Conn;

  Conn.prototype._bind = function (pc) {
    var self = this;
    this.peerConnection = pc;
    pc.onicecandidate = function (e) {
      if (!e.candidate) return;
      var m = { k: 'ice', c: e.candidate.toJSON() };
      if (self._sent) self._peer._signal(self.peer, self.cid, self.label, m);
      else self._iceOut.push(m);
    };
    pc.oniceconnectionstatechange = function () {
      var s = pc.iceConnectionState;
      clearTimeout(self._dt);
      if (s === 'failed' || s === 'closed') self._finish();
      else if (s === 'disconnected') {
        self._dt = setTimeout(function () {
          if (pc.iceConnectionState === 'disconnected') self._finish();
        }, 8000);
      }
    };
  };

  Conn.prototype._flushOut = function () {
    var self = this;
    this._sent = true;
    this._iceOut.splice(0).forEach(function (m) {
      self._peer._signal(self.peer, self.cid, self.label, m);
    });
  };

  Conn.prototype._drainIn = function () {
    var self = this;
    this._iceIn.splice(0).forEach(function (c) {
      self.peerConnection.addIceCandidate(c).catch(function () {});
    });
  };

  Conn.prototype._gotAnswer = function (sdp) {
    var self = this;
    this.peerConnection.setRemoteDescription({ type: 'answer', sdp: sdp }).then(function () {
      self._remoteSet = true;
      self._drainIn();
    }).catch(function () { self._finish(); });
  };

  Conn.prototype._gotIce = function (c) {
    if (!this._remoteSet) { this._iceIn.push(c); return; }
    this.peerConnection.addIceCandidate(c).catch(function () {});
  };

  Conn.prototype._attach = function (dc) {
    var self = this;
    this.dataChannel = dc;
    dc.binaryType = 'arraybuffer';
    dc.onopen = function () { self._opened(); };
    dc.onmessage = function (e) { self._recv(e.data); };
    dc.onclose = function () { self._finish(); };
    if (dc.readyState === 'open') self._opened();
  };

  Conn.prototype._opened = function () {
    if (this._closed || this.open) return;
    this.open = true;
    this._startStats();
    this.emit('open');
  };

  // Réception : décode les objets JSON et réassemble les messages coupés en morceaux
  Conn.prototype._recv = function (d) {
    if (typeof d === 'string' && d.charAt(0) === PART_TAG) {
      this._partial += d.slice(2);
      if (d.charAt(1) !== '1') return;
      d = this._partial;
      this._partial = '';
    }
    if (typeof d === 'string' && d.charAt(0) === JSON_TAG) {
      try { d = JSON.parse(d.slice(1)); } catch (e) { return; }
    }
    this.emit('data', d);
  };

  // Envoi : binaire tel quel, chaînes telles quelles, objets en JSON ; les longs messages sont coupés
  Conn.prototype.send = function (msg) {
    var self = this, dc = this.dataChannel;
    if (!this.open || !dc || dc.readyState !== 'open') {
      this.emit('error', new Error('connexion non ouverte'));
      return;
    }
    if (typeof Blob !== 'undefined' && msg instanceof Blob) {
      msg.arrayBuffer().then(function (b) { self.send(b); });
      return;
    }
    if (msg instanceof ArrayBuffer) { dc.send(msg); return; }
    if (ArrayBuffer.isView(msg)) {
      dc.send(msg.buffer.slice(msg.byteOffset, msg.byteOffset + msg.byteLength));
      return;
    }
    var s = typeof msg === 'string' ? msg : JSON_TAG + JSON.stringify(msg);
    if (s.length <= CHUNK) { dc.send(s); return; }
    for (var i = 0; i < s.length; i += CHUNK) {
      dc.send(PART_TAG + (i + CHUNK >= s.length ? '1' : '0') + s.slice(i, i + CHUNK));
    }
  };

  // ---------- Mesure du RTT et taille de la fenêtre d'envoi ----------
  var WIN_MIN = 1024 * 1024;        // 1 Mo minimum
  var WIN_MAX = 8 * 1024 * 1024;    // 8 Mo maximum
  var RATE = 10 * 1024 * 1024;      // débit visé : 10 Mo/s, soit 2 Mo pour un RTT de 200 ms

  Conn.prototype._startStats = function () {
    var self = this;
    clearInterval(this._st);
    this._sampleRtt();
    this._st = setInterval(function () { self._sampleRtt(); }, 2000);
  };

  Conn.prototype._sampleRtt = function () {
    var self = this, pc = this.peerConnection;
    if (this._closed || !pc || !pc.getStats) return;
    pc.getStats().then(function (rep) {
      rep.forEach(function (r) {
        if (r.type === 'candidate-pair' && (r.nominated || r.selected) &&
            r.state === 'succeeded' && typeof r.currentRoundTripTime === 'number') {
          self._rtt = self._rtt == null ? r.currentRoundTripTime
                                        : 0.7 * self._rtt + 0.3 * r.currentRoundTripTime;
        }
      });
    }).catch(function () {});
  };

  // Taille de la fenêtre d'envoi : proportionnelle au RTT (plus de latence = fenêtre plus grande).
  // Sans mesure, 200 ms par défaut, soit 2 Mo : même valeur qu'avant.
  Conn.prototype.windowBytes = function () {
    var rtt = this._rtt == null ? 0.2 : this._rtt;
    return Math.min(WIN_MAX, Math.max(WIN_MIN, Math.round(RATE * rtt)));
  };

  Conn.prototype.close = function () { this._finish(); };

  Conn.prototype._finish = function () {
    if (this._closed) return;
    this._closed = true;
    this.open = false;
    clearTimeout(this._dt);
    clearInterval(this._st);
    try { if (this.dataChannel) this.dataChannel.close(); } catch (e) {}
    try { if (this.peerConnection) this.peerConnection.close(); } catch (e) {}
    this._peer._drop(this);
    this.emit('close');
  };

  // ---------- Pair (équivalent de Peer) ----------
  function Peer(id, opts) {
    if (!(this instanceof Peer)) return new Peer(id, opts);
    if (id && typeof id === 'object') { opts = id; id = null; }
    Emitter.call(this);
    this.id = id ? String(id) : null;
    this._autoId = !this.id;
    this.destroyed = false;
    this.disconnected = true;
    this.open = false;
    this._opts = opts || {};
    this._sid = rnd(8);           // identifiant de cette session (sert à reconnaître nos propres présences)
    this._conns = {};
    this._queue = [];
    this._registered = false;
    this._online = false;
    this._sigUnsub = null;
    this._sigId = null;
    this._unsubConn = null;
    this._fb = null;

    var self = this;
    firebase().then(function (fb) {
      if (self.destroyed) return;
      self._fb = fb;
      self._unsubConn = fb.F.onValue(fb.F.ref(fb.db, '.info/connected'), function (s) {
        if (self.destroyed) return;
        if (s.val() === true) {
          self._online = true;
          self._register();
        } else {
          self._online = false;
          if (self._registered) {
            self._registered = false;
            self.open = false;
            self.disconnected = true;
            self.emit('disconnected');
          }
        }
      });
    }).catch(function () { self._err('network'); });
  }
  Peer.prototype = Object.create(Emitter.prototype);
  Peer.prototype.constructor = Peer;

  Peer.prototype._err = function (type) {
    this.emit('error', { type: type, message: type });
  };

  Peer.prototype._pc = function () {
    var cfg = this._opts.config || {};
    return new RTCPeerConnection({
      iceServers: cfg.iceServers || [],
      iceTransportPolicy: cfg.iceTransportPolicy || 'all',
      iceCandidatePoolSize: cfg.iceCandidatePoolSize || 0
    });
  };

  // Enregistre l'identifiant comme présent. Refusé si une autre session l'occupe déjà.
  Peer.prototype._register = function () {
    var self = this, F = this._fb.F, db = this._fb.db;
    if (!this.id) this.id = rnd(8);
    var id = this.id, ref = F.ref(db, PRES + id);
    F.runTransaction(ref, function (cur) {
      if (cur && cur.sid !== self._sid) return;   // déjà utilisé : la transaction est annulée
      return { sid: self._sid, t: Date.now() };
    }).then(function (res) {
      if (self.destroyed || id !== self.id) return;
      if (!res.committed) {
        if (self._autoId) { self.id = null; self._register(); return; }   // ID aléatoire pris : on en tire un autre
        self._err('unavailable-id');
        return;
      }
      // côté serveur : la présence disparaît si la connexion tombe
      F.onDisconnect(ref).remove();
      self._registered = true;
      self.disconnected = false;
      self.open = true;
      self._listen();
      self.emit('open', id);
      self._queue.splice(0).forEach(function (fn) { fn(); });
    }).catch(function () { self._err('network'); });
  };

  // Écoute la boîte aux lettres de signalisation : vide les anciens messages, puis traite les nouveaux
  Peer.prototype._listen = function () {
    var self = this, F = this._fb.F, db = this._fb.db, id = this.id;
    if (this._sigId === id) return;
    if (this._sigUnsub) this._sigUnsub();
    this._sigUnsub = null;
    this._sigId = id;
    var ref = F.ref(db, SIG + id);
    F.get(ref).then(function (snap) {
      var ps = [];
      snap.forEach(function (c) { ps.push(F.remove(c.ref)); });   // messages restés en attente : obsolètes
      return Promise.all(ps);
    }).then(function () {
      if (self.destroyed || self._sigId !== id) return;
      self._sigUnsub = F.onChildAdded(ref, function (snap) {
        var m = snap.val();
        F.remove(snap.ref).catch(function () {});
        self._onSignal(m);
      });
    }).catch(function () {});
  };

  Peer.prototype._signal = function (to, cid, label, payload) {
    var F = this._fb.F, db = this._fb.db;
    var msg = { from: this.id, cid: cid, label: label, t: Date.now() };
    for (var k in payload) msg[k] = payload[k];
    F.push(F.ref(db, SIG + to), msg).catch(function () {});
  };

  Peer.prototype._onSignal = function (m) {
    if (!m || !m.cid || !m.from) return;
    var c = this._conns[m.cid];
    if (m.k === 'offer') {
      if (c) return;
      c = new Conn(this, String(m.from), m.label || 'default', m.cid);
      this._conns[m.cid] = c;
      this._accept(c, m.sdp);
    } else if (c) {
      if (m.k === 'answer') c._gotAnswer(m.sdp);
      else if (m.k === 'ice') c._gotIce(m.c);
    }
  };

  // Côté qui reçoit une offre : répond et annonce le canal quand il arrive
  Peer.prototype._accept = function (c, sdp) {
    var self = this, pc = this._pc();
    c._bind(pc);
    pc.ondatachannel = function (e) {
      if (c._announced) return;
      c._announced = true;
      self.emit('connection', c);   // l'application attache ses écouteurs ici, avant tout message
      c._attach(e.channel);
    };
    pc.setRemoteDescription({ type: 'offer', sdp: sdp }).then(function () {
      c._remoteSet = true;
      c._drainIn();
      return pc.createAnswer();
    }).then(function (ans) {
      return pc.setLocalDescription(ans);
    }).then(function () {
      self._signal(c.peer, c.cid, c.label, { k: 'answer', sdp: pc.localDescription.sdp });
      c._flushOut();
    }).catch(function () { c._finish(); });
  };

  Peer.prototype._whenReady = function (fn) {
    if (this._registered && this._fb) fn();
    else this._queue.push(fn);
  };

  Peer.prototype.connect = function (target, opts) {
    var self = this;
    target = String(target);
    opts = opts || {};
    var label = opts.label || 'default';
    var cid = rnd(8);
    var c = new Conn(this, target, label, cid);
    this._conns[cid] = c;
    var pc = this._pc();
    c._bind(pc);
    c._attach(pc.createDataChannel(label, { ordered: true }));

    this._whenReady(function () {
      var F = self._fb.F, db = self._fb.db;
      F.get(F.ref(db, PRES + target)).then(function (snap) {
        if (c._closed) return;
        if (!snap.exists()) {
          c._finish();
          self.emit('error', { type: 'peer-unavailable', message: 'peer-unavailable' });
          return;
        }
        return pc.createOffer().then(function (o) {
          return pc.setLocalDescription(o);
        }).then(function () {
          self._signal(target, cid, label, { k: 'offer', sdp: pc.localDescription.sdp });
          c._flushOut();
        });
      }).catch(function () {
        c._finish();
        self._err('network');
      });
    });
    return c;
  };

  Peer.prototype._drop = function (c) {
    delete this._conns[c.cid];
  };

  Peer.prototype.reconnect = function () {
    if (this.destroyed || this._registered || !this._online) return;
    this._register();
  };

  Peer.prototype.destroy = function () {
    if (this.destroyed) return;
    this.destroyed = true;
    this.open = false;
    this.disconnected = true;
    var conns = this._conns;
    this._conns = {};
    Object.keys(conns).forEach(function (k) { conns[k].close(); });
    if (this._sigUnsub) { this._sigUnsub(); this._sigUnsub = null; }
    if (this._unsubConn) { this._unsubConn(); this._unsubConn = null; }
    if (this._fb && this._registered) {
      var F = this._fb.F, sid = this._sid, ref = F.ref(this._fb.db, PRES + this.id);
      try { F.onDisconnect(ref).cancel(); } catch (e) {}
      // on libère l'identifiant seulement s'il est à nous
      F.runTransaction(ref, function (cur) {
        if (cur && cur.sid === sid) return null;
      }).catch(function () {});
    }
    this._registered = false;
    this.emit('close');
  };

  global.Peer = Peer;
})(window);
