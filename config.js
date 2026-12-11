// Entrega al navegador la URL y la llave pública (anon / publishable) de Supabase desde variables de entorno de Vercel.
// Esta llave es pública por diseño: la seguridad la dan RLS y las funciones con token del archivo supabase.sql.
// Nunca pongas aquí la service_role key ni la secret key.
module.exports = (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET") { res.statusCode = 405; return res.end(JSON.stringify({ error: "Método no permitido" })); }
  const url = process.env.SUPABASE_URL || null;
  const key = process.env.SUPABASE_ANON_KEY || null;
  res.statusCode = 200;
  res.end(JSON.stringify({ url, key }));
};
