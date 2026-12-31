// Worker Cloudflare « a2g-diag » : reçoit les erreurs du site et les poste sur Discord.
// Secret à créer : DISCORD_WEBHOOK (ne jamais le mettre dans le site ni sur GitHub).
const ORIGIN = 'https://toumiachraf9.github.io';
export default {
  async fetch(req, env) {
    const headers = { 'Access-Control-Allow-Origin': ORIGIN };
    if (req.method !== 'POST' || req.headers.get('Origin') !== ORIGIN) return new Response('refusé', { status: 403, headers });
    const raw = await req.text();
    if (raw.length > 8000) return new Response('trop long', { status: 413, headers });
    let d; try { d = JSON.parse(raw); } catch (e) { return new Response('invalide', { status: 400, headers }); }
    if (!d || typeof d !== 'object') return new Response('invalide', { status: 400, headers });
    const keys = ['session', 'kind', 'detail', 'trace', 'page', 'since', 'time', 'ready', 'video', 'transfer', 'connexions', 'online', 'visible', 'network', 'device', 'journal'];
    const text = keys.map(k => k + ' : ' + String(d[k] ?? '').slice(0, k === 'trace' || k === 'journal' ? 500 : 300)).join('\n').replace(/`/g, "'");
    // Discord limite un message à 2000 caractères : on envoie en plusieurs parties si besoin
    let r;
    for (let i = 0; i < text.length && i < 5700; i += 1900) {
      r = await fetch(env.DISCORD_WEBHOOK, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: '```\n' + text.slice(i, i + 1900) + '\n```', allowed_mentions: { parse: [] } })
      });
      if (!r.ok) break;
    }
    return new Response(r.ok ? 'ok' : 'échec', { status: r.ok ? 200 : 502, headers });
  }
};
