
/* Partage live de la vidéo de l'hôte : captureStream + RTCPeerConnection, une connexion par spectateur.
 * La qualité de chaque spectateur est fournie par l'application : getQuality(peerId) -> { h, bps }.
 * La signalisation passe par send(peerId, message), fournie par l'application (messages PeerJS existants). */
(function (global) {
  "use strict";

  var CONFIG = {
    iceTransportPolicy: 'all',
    iceServers: [{ urls: "stun:stun.l.google.com:19302" }], // ajouter un serveur TURN ici si besoin
    audio: { maxBitrate: 256000, contentHint: "music" },
    opusStereoBitrate: 510000, // plafond du SDP ; le débit réel est réglé par spectateur
    videoCodec: null          // null = choix du navigateur ; sinon 'h264' | 'vp8' | 'vp9' | 'av1' | 'h265'
  };

  // Son stéréo Opus à débit élevé (sans ça, Chrome reste souvent en mono à bas débit)
  function mungeOpus(sdp) {
    var m = sdp.match(/a=rtpmap:(\d+) opus\/48000\/2/);
    if (!m) return sdp;
    var pt = m[1];
    var fmtp = "a=fmtp:" + pt + " minptime=10;useinbandfec=1;stereo=1;sprop-stereo=1;usedtx=0;maxaveragebitrate=" +
      CONFIG.opusStereoBitrate;
    var existing = new RegExp("a=fmtp:" + pt + " [^\\r\\n]*");
    if (existing.test(sdp)) return sdp.replace(existing, fmtp);
    return sdp.replace(new RegExp("(a=rtpmap:" + pt + " opus/48000/2\\r\\n)"), "$1" + fmtp + "\r\n");
  }

  // Qualité d'une connexion : débit maximum et réduction de résolution vers q.h (0 = origine)
  function applyQuality(pc, q) {
    var jobs = pc.getSenders().map(function (s) {
      if (!s.track) return Promise.resolve();
      var p = s.getParameters();
      if (!p.encodings || !p.encodings.length) p.encodings = [{}];
      var enc = p.encodings[0];
      if (s.track.kind === "video") {
        var srcH = (s.track.getSettings && s.track.getSettings().height) || 0;
        enc.maxBitrate = q.bps;
        enc.scaleResolutionDownBy = (q.h && srcH > q.h) ? srcH / q.h : 1;
        p.degradationPreference = "maintain-framerate";   // garde les i/s : en cas de réseau faible, c'est la résolution qui baisse
        s.track.contentHint = "motion";
      } else {
        enc.maxBitrate = q.abps || CONFIG.audio.maxBitrate;
        s.track.contentHint = CONFIG.audio.contentHint;
      }
      return s.setParameters(p).catch(function () {});
    });
    return Promise.all(jobs);
  }

  function IceQueue(pc) { this.pc = pc; this.ready = false; this.pending = []; }
  IceQueue.prototype.add = function (c) {
    if (!c) return;
    if (!this.ready) { this.pending.push(c); return; }
    this.pc.addIceCandidate(c).catch(function () {});
  };
  IceQueue.prototype.setReady = function () {
    this.ready = true;
    var self = this;
    this.pending.splice(0).forEach(function (c) { self.pc.addIceCandidate(c).catch(function () {}); });
  };

  // Codec vidéo préféré : on ne garde que ce codec (et sa retransmission rtx) dans la négociation
  function preferCodec(trn, name) {
    var caps = (global.RTCRtpSender && RTCRtpSender.getCapabilities) ? RTCRtpSender.getCapabilities('video') : null;
    if (!caps || !caps.codecs || !trn.setCodecPreferences) return false;
    var mime = 'video/' + name.toLowerCase();
    var main = caps.codecs.filter(function (c) { return c.mimeType.toLowerCase() === mime; });
    if (!main.length) return false;
    var rtx = caps.codecs.filter(function (c) { return c.mimeType.toLowerCase() === 'video/rtx'; });
    trn.setCodecPreferences(main.concat(rtx));
    return true;
  }

  /* ---------- HÔTE ---------- */
  function Broadcaster(stream, send, getQuality) {
    this.stream = stream;
    this.send = send;
    this.getQuality = getQuality;
    this.conns = {};
    this.tries = {};   // relances par spectateur
  }

  Broadcaster.prototype.addViewer = function (peerId) {
    var self = this;
    this.removeViewer(peerId);
    // après 2 échecs, un essai sur deux passe uniquement par le relais TURN (utile en 4G)
    var n = this.tries[peerId] || 0;
    var policy = (n >= 2 && n % 2 === 0) ? 'relay' : CONFIG.iceTransportPolicy;
    var pc = new RTCPeerConnection({ iceServers: CONFIG.iceServers, iceTransportPolicy: policy });
    var entry = { pc: pc, ice: new IceQueue(pc), offerSent: false, outIce: [] };
    this.conns[peerId] = entry;
    // connexion cassée ou jamais établie : on en recrée une (6 essais de suite au maximum)
    function retry() {
      if (self.conns[peerId] !== entry || pc.connectionState === 'connected') return;
      var k = self.tries[peerId] || 0;
      if (k >= 6) return;
      self.tries[peerId] = k + 1;
      self.addViewer(peerId).catch(function (err) { console.error('[diffusion]', err); });
    }
    function plan(ms) { clearTimeout(entry.timer); entry.timer = setTimeout(retry, ms); }
    pc.onconnectionstatechange = function () {
      var st = pc.connectionState;
      if (st === 'connected') { clearTimeout(entry.timer); self.tries[peerId] = 0; }
      else if (st === 'failed') plan(2000);
      else if (st === 'disconnected') plan(8000);   // coupure brève : on lui laisse le temps de revenir
    };
    plan(30000);   // pas connecté après 30 s : on recommence
    this.stream.getTracks().forEach(function (t) {
      if (t.kind === 'video' && CONFIG.videoCodec) {
        var trn = pc.addTransceiver(t, { direction: 'sendonly', streams: [self.stream] });
        if (!preferCodec(trn, CONFIG.videoCodec)) console.warn('[codec] ' + CONFIG.videoCodec + ' non disponible, choix du navigateur');
      } else pc.addTrack(t, self.stream);
    });
    // les candidats ne partent qu'après l'offre : l'ami ne doit jamais recevoir un candidat avant la description
    pc.onicecandidate = function (e) {
      if (!e.candidate) return;
      var m = { k: "ice", c: e.candidate.toJSON() };
      if (entry.offerSent) self.send(peerId, m); else entry.outIce.push(m);
    };
    return pc.createOffer().then(function (offer) {
      offer.sdp = mungeOpus(offer.sdp);
      return pc.setLocalDescription(offer);
    }).then(function () {
      return applyQuality(pc, self.getQuality(peerId));
    }).then(function () {
      self.send(peerId, { k: "offer", sdp: pc.localDescription.sdp });
      entry.offerSent = true;
      entry.outIce.splice(0).forEach(function (m) { self.send(peerId, m); });
    });
  };

  Broadcaster.prototype.setQuality = function (peerId) {
    var e = this.conns[peerId];
    if (e) return applyQuality(e.pc, this.getQuality(peerId));
    return Promise.resolve();
  };

  Broadcaster.prototype.onMessage = function (peerId, m) {
    var e = this.conns[peerId];
    if (!e) return Promise.resolve();
    if (m.k === "answer") {
      return e.pc.setRemoteDescription({ type: "answer", sdp: m.sdp }).then(function () { e.ice.setReady(); });
    }
    if (m.k === "ice") e.ice.add(m.c);
    return Promise.resolve();
  };

  Broadcaster.prototype.removeViewer = function (peerId) {
    var e = this.conns[peerId];
    if (e) { clearTimeout(e.timer); e.pc.close(); delete this.conns[peerId]; }
  };

  // renégocie toutes les connexions (utilisé quand le codec change)
  Broadcaster.prototype.renegotiate = function () {
    var self = this;
    return Promise.all(Object.keys(this.conns).map(function (id) { return self.addViewer(id); }));
  };

  Broadcaster.prototype.stop = function () {
    var self = this;
    Object.keys(this.conns).forEach(function (id) { self.removeViewer(id); });
  };

  /* ---------- SPECTATEUR ---------- */
  function Viewer(videoEl, send) {
    this.videoEl = videoEl;
    this.send = send;
    this.pc = null;
    this.ice = null;
    this.onStream = null;
  }

  Viewer.prototype.onMessage = function (peerId, m) {
    var self = this;
    if (m.k === "offer") {
      if (this.pc) this.pc.close();
      var pc = new RTCPeerConnection({ iceServers: CONFIG.iceServers, iceTransportPolicy: CONFIG.iceTransportPolicy });
      this.pc = pc;
      this.ice = new IceQueue(pc);
      (this.early || []).splice(0).forEach(function (c) { self.ice.add(c); });
      pc.ontrack = function (e) {
        var stream = e.streams[0] || new MediaStream([e.track]);
        if (self.videoEl.srcObject !== stream) self.videoEl.srcObject = stream;
        if (self.onStream) self.onStream(stream);
      };
      pc.onicecandidate = function (e) {
        if (e.candidate) self.send(peerId, { k: "ice", c: e.candidate.toJSON() });
      };
      return pc.setRemoteDescription({ type: "offer", sdp: m.sdp }).then(function () {
        self.ice.setReady();
        return pc.createAnswer();
      }).then(function (answer) {
        answer.sdp = mungeOpus(answer.sdp);
        return pc.setLocalDescription(answer);
      }).then(function () {
        self.send(peerId, { k: "answer", sdp: pc.localDescription.sdp });
      });
    }
    if (m.k === "ice") {
      if (this.ice) this.ice.add(m.c);
      else (this.early = this.early || []).push(m.c); // candidat arrivé avant l'offre : gardé
    }
    return Promise.resolve();
  };

  global.RTCCore = { CONFIG: CONFIG, Broadcaster: Broadcaster, Viewer: Viewer };
})(typeof window !== "undefined" ? window : globalThis);

