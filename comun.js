// Utilidades compartidas por la pantalla del presentador (app.js) y la de jugadores (jugar.js)
const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const LETRAS = "ABCDEF";
let CFG = null; // { url, key } de Supabase, servidos por /api/config desde variables de entorno de Vercel
let CFG_ERR = "";

async function cargarConfig() {
  CFG = null; CFG_ERR = "";
  try {
    const r = await fetch("/api/config", { cache: "no-store" });
    if (r.status === 404) { CFG_ERR = "no se encontró /api/config. Revisa que la carpeta api se haya desplegado en la raíz del proyecto."; return null; }
    if (!r.ok) { CFG_ERR = `/api/config respondió con error ${r.status}. Revisa los logs de la función en Vercel.`; return null; }
    const j = await r.json();
    const m = /^https:\/\/([a-z0-9-]+)\.supabase\.co/i.exec(String(j && j.url || "").trim());
    const key = String(j && j.key || "").trim();
    if (!j || (!j.url && !j.key)) { CFG_ERR = "las variables SUPABASE_URL y SUPABASE_ANON_KEY están vacías. Agrégalas en Vercel y vuelve a desplegar (Redeploy)."; return null; }
    if (!m) { CFG_ERR = "SUPABASE_URL no tiene la forma https://ID-DEL-PROYECTO.supabase.co"; return null; }
    if (!key) { CFG_ERR = "falta SUPABASE_ANON_KEY (la publishable key). Agrégala y vuelve a desplegar."; return null; }
    if (/^sb_secret_/.test(key)) { CFG_ERR = "SUPABASE_ANON_KEY tiene la secret key. Cámbiala por la publishable key y rota la secret en Supabase."; return null; }
    CFG = { url: "https://" + m[1].toLowerCase() + ".supabase.co", key };
    return CFG;
  } catch (e) { CFG_ERR = "no se pudo leer /api/config."; }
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
