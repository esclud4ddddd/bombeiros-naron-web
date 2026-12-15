// Foto de una noticia de prensa: lee la página del diario, toma su imagen principal (og:image)
// y la devuelve (así no depende de que el diario permita enlazar sus fotos desde otra web).
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const okHost = h => h && !/^(localhost|news\.google\.com)$/i.test(h) && !/^[\d.]+$/.test(h) && !h.includes(':') && h.includes('.');

async function traer(url, ms, opts = {}) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms);
  try { return await fetch(url, { ...opts, signal: c.signal, redirect: 'follow' }); } finally { clearTimeout(t); }
}
const dec = s => s.replace(/&amp;/g, '&').replace(/&#x2F;/gi, '/').replace(/&#47;/g, '/').trim();

function buscaImagen(html, base) {
  const pats = [
    /<meta[^>]+(?:property|name)=["'](?:og:image(?::secure_url)?|twitter:image(?::src)?)["'][^>]*content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name)=["'](?:og:image(?::secure_url)?|twitter:image(?::src)?)["']/i,
    /<link[^>]+rel=["']image_src["'][^>]*href=["']([^"']+)["']/i
  ];
  for (const p of pats) { const m = p.exec(html); if (m) { try { return new URL(dec(m[1]), base).href; } catch (e) {} } }
  return '';
}

module.exports = async (req, res) => {
  const fallo = (c) => { res.setHeader('Cache-Control', 's-maxage=3600'); res.status(c).end(); };
  let pag;
  try { pag = new URL(String(req.query.u || '')); } catch (e) { return fallo(400); }
  if (pag.protocol !== 'https:' || !okHost(pag.hostname)) return fallo(400);
  try {
    const r = await traer(pag.href, 6000, { headers: { 'User-Agent': UA, Accept: 'text/html,application/xhtml+xml', 'Accept-Language': 'es-ES,es;q=0.9,gl;q=0.8' } });
    if (!r.ok) return fallo(404);
    const html = (await r.text()).slice(0, 800000);
    const img = buscaImagen(html, r.url || pag.href);
    if (!img || !/^https?:/i.test(img) || !okHost(new URL(img).hostname)) return fallo(404);
    const ri = await traer(img, 7000, { headers: { 'User-Agent': UA, Referer: pag.origin + '/', Accept: 'image/avif,image/webp,image/*,*/*;q=0.8' } });
    const tipo = ri.headers.get('content-type') || '';
    if (!ri.ok || !/^image\//i.test(tipo) || /svg/i.test(tipo)) return fallo(404);
    const buf = Buffer.from(await ri.arrayBuffer());
    if (buf.length < 2000 || buf.length > 9e6) return fallo(404);
    res.setHeader('Content-Type', tipo);
    res.setHeader('Cache-Control', 'public, s-maxage=604800, max-age=86400, stale-while-revalidate=604800');
    res.status(200).send(buf);
  } catch (e) { return fallo(404); }
};
