// Mise en relation compatible PeerJS (Worker « a2g-signal »). Seuls les petits messages de connexion passent ici.
import { DurableObject } from 'cloudflare:workers';

const ORIGINS = ['https://toumiachraf9.github.io'];
const WAIT_MS = 10000;      // durée pendant laquelle un message attend son destinataire
const MAX_QUEUE = 300;

export default {
  async fetch(req, env) {
    const url = new URL(req.url), origin = req.headers.get('Origin');
    if (!ORIGINS.includes(origin)) return new Response('refusé', { status: 403 });
    const cors = { 'Access-Control-Allow-Origin': origin };
    if (url.pathname === '/peerjs/id') return new Response(crypto.randomUUID(), { headers: cors });
    if (url.pathname === '/peerjs' && req.headers.get('Upgrade') === 'websocket')
      return env.HUB.get(env.HUB.idFromName('hub')).fetch(req);
    return new Response('ok', { headers: cors });
  }
};

export class Hub extends DurableObject {
  async fetch(req) {
    const q = new URL(req.url).searchParams, id = q.get('id'), token = q.get('token');
    if (!id || !token || id.length > 120 || token.length > 120) return new Response('invalide', { status: 400 });
    const [client, server] = Object.values(new WebSocketPair());
    const old = this.sockets(id);
    if (old.some(ws => ws.deserializeAttachment().token !== token)) {
      server.accept();
      server.send(JSON.stringify({ type: 'ID-TAKEN', payload: { msg: 'ID is taken' } }));
      server.close(1008, 'ID-TAKEN');
      return new Response(null, { status: 101, webSocket: client });
    }
    old.forEach(ws => { ws.serializeAttachment({ id: '', token: '' }); ws.close(1000, 'remplacé'); });
    this.ctx.acceptWebSocket(server, [id]);
    server.serializeAttachment({ id, token });
    server.send(JSON.stringify({ type: 'OPEN' }));
    // messages arrivés pendant l'absence
    const waiting = await this.ctx.storage.list({ prefix: 'q:' });
    for (const [key, item] of waiting) {
      if (item.msg.dst !== id) continue;
      server.send(JSON.stringify(item.msg));
      await this.ctx.storage.delete(key);
    }
    return new Response(null, { status: 101, webSocket: client });
  }

  // seulement les connexions encore valides pour cet identifiant
  sockets(id) {
    return this.ctx.getWebSockets(id).filter(ws => ws.readyState === 1 && ws.deserializeAttachment().id === id);
  }

  async webSocketMessage(ws, raw) {
    const me = ws.deserializeAttachment().id;
    if (!me || typeof raw !== 'string' || raw.length > 60000) return;
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || !['OFFER', 'ANSWER', 'CANDIDATE', 'LEAVE', 'EXPIRE'].includes(m.type) || typeof m.dst !== 'string' || m.dst.length > 120) return;
    const msg = { type: m.type, src: me, dst: m.dst, payload: m.payload };
    const dest = this.sockets(m.dst);
    if (dest.length) { dest.forEach(d => d.send(JSON.stringify(msg))); return; }
    if (m.type === 'LEAVE' || m.type === 'EXPIRE') return;
    if ((await this.ctx.storage.list({ prefix: 'q:' })).size >= MAX_QUEUE) return;
    await this.ctx.storage.put('q:' + Date.now() + ':' + crypto.randomUUID(), { at: Date.now(), msg });
    if (!(await this.ctx.storage.getAlarm())) await this.ctx.storage.setAlarm(Date.now() + WAIT_MS);
  }

  // destinataire jamais arrivé : on prévient l'expéditeur (PeerJS : « peer-unavailable »)
  async alarm() {
    const waiting = await this.ctx.storage.list({ prefix: 'q:' });
    const told = new Set();
    let next = 0;
    for (const [key, { at, msg }] of waiting) {
      if (Date.now() - at < WAIT_MS - 100) { next = next ? Math.min(next, at + WAIT_MS) : at + WAIT_MS; continue; }
      await this.ctx.storage.delete(key);
      if (told.has(msg.src + msg.dst)) continue;
      told.add(msg.src + msg.dst);
      this.sockets(msg.src).forEach(s => s.send(JSON.stringify({ type: 'EXPIRE', src: msg.dst, dst: msg.src })));
    }
    if (next) await this.ctx.storage.setAlarm(next);
  }

  webSocketClose(ws) { try { ws.close(); } catch (e) {} }
}
