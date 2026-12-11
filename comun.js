// Utilidades compartidas por la pantalla del presentador (app.js) y la de jugadores (jugar.js)
const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const LETRAS = "ABCDEF";
let CFG = null; // { url, key } de Supabase, servidos por /api/config desde variables de entorno de Vercel

async function cargarConfig() {
  try {
    const r = await fetch("/api/config", { cache: "no-store" });
    if (!r.ok) return null;
    const j = await r.json();
    if (j && typeof j.url === "string" && /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(j.url) && j.key) { CFG = j; return j; }
  } catch (e) {}
  return null;
}

// Llamada a la API REST de Supabase (PostgREST). Sin body = GET; con body = POST (para funciones rpc)
async function api(ruta, body) {
  if (!CFG) throw new Error("Sin conexión configurada");
  const h = { apikey: CFG.key, "Content-Type": "application/json", Accept: "application/json" };
  if (String(CFG.key).startsWith("eyJ")) h.Authorization = "Bearer " + CFG.key;
  const ctl = new AbortController();
  const to = setTimeout(() => ctl.abort(), 8000);
  try {
    const r = await fetch(CFG.url.replace(/\/$/, "") + "/rest/v1/" + ruta, {
      method: body ? "POST" : "GET", headers: h, body: body ? JSON.stringify(body) : undefined, signal: ctl.signal
    });
    const t = await r.text();
    let j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
    if (!r.ok) throw new Error((j && j.message && !/^[A-Z0-9]{5}$/.test(j.message) ? j.message : "No se pudo conectar. Intenta de nuevo."));
    return j;
  } finally { clearTimeout(to); }
}
const rpc = (fn, args) => api("rpc/" + fn, args || {});
