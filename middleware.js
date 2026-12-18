// Zona de personal (/personal): pide usuario y contraseña.
// Usuario y contraseña del personal: se comprueban por su huella SHA-256 (no se guardan en claro en el código).
// El administrador (editor) entra sin contraseña: desde su página privada, «Acceso personal» abre /personal?llave=…,
// que deja ese navegador reconocido durante un año.
// Para cambiar la contraseña sin tocar el código: variables PERSONAL_USUARIO y PERSONAL_CLAVE en Vercel (tienen prioridad).
export const config = { matcher: ['/personal', '/personal/:path*'] };

const USUARIO_SHA = '9ff4aff241214eeed200699c8ca0db9cff3efa66226e0520bb04cf2f0292c2d1'; // usuario (sin distinguir mayúsculas)
const CLAVE_SHA = '2e4d337f5559933bb6fb1308c35186401f11faf424c00ed4dd9c40e80915241c';
const LLAVE_SHA = 'ae0fb96c15458963db357720048e18d82469877dfed7d5669e1e0475b8c6e1ae';
const COOKIE = 'bn_admin';
const seguir = () => new Response(null, { headers: { 'x-middleware-next': '1' } });
async function sha(t) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

export default async function middleware(request) {
  const url = new URL(request.url);
  // 1) enlace del administrador: guarda la llave en una cookie y limpia la dirección
  const ll = url.searchParams.get('llave');
  if (ll && await sha(ll) === LLAVE_SHA) {
    return new Response(null, { status: 302, headers: {
      'Location': url.pathname,
      'Set-Cookie': `${COOKIE}=${encodeURIComponent(ll)}; Path=/personal; Max-Age=31536000; HttpOnly; Secure; SameSite=Lax`
    } });
  }
  // 2) navegador del administrador ya reconocido
  const galletas = Object.fromEntries((request.headers.get('cookie') || '').split(';').map(c => c.trim().split('=')).filter(p => p[0]).map(([k, ...v]) => [k, v.join('=')]));
  if (galletas[COOKIE]) { try { if (await sha(decodeURIComponent(galletas[COOKIE])) === LLAVE_SHA) return seguir(); } catch (e) {} }
  // 3) personal: usuario y contraseña
  const auth = request.headers.get('authorization') || '';
  if (auth.startsWith('Basic ')) {
    try {
      const t = atob(auth.slice(6)), i = t.indexOf(':'), u = t.slice(0, i), c = t.slice(i + 1);
      const envU = process.env.PERSONAL_USUARIO, envC = process.env.PERSONAL_CLAVE;
      const ok = envU && envC ? (u.toLowerCase() === envU.toLowerCase() && c === envC)
                              : (await sha(u.toLowerCase()) === USUARIO_SHA && await sha(c) === CLAVE_SHA);
      if (ok) return seguir();
    } catch (e) {}
  }
  return new Response('Acceso restringido al personal de Bombeiros Narón. Introduce el usuario y la contraseña.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Acceso personal Bombeiros Naron", charset="UTF-8"', 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
