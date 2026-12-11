// Entrega al navegador la URL y la llave pública (publishable / anon) de Supabase desde variables de entorno de Vercel.
// Esta llave es pública por diseño: la seguridad la dan RLS y las funciones con token del archivo supabase.sql.
// Nunca pongas aquí la secret key ni la service_role key.
export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET") { res.statusCode = 405; res.end(JSON.stringify({ error: "Método no permitido" })); return; }
  const url = (process.env.SUPABASE_URL || "").trim() || null;
  const key = (process.env.SUPABASE_ANON_KEY || "").trim() || null;
  res.statusCode = 200;
  res.end(JSON.stringify({ url, key }));
}
