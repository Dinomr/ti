{
// Pantalla del jugador: se une con código y nombre, responde desde el celular y ve su puntaje
const KEY = "juego-ti-jugador";
const $ = s => document.querySelector(s);
const pc = $("#pc");
let P = null;                 // { gid, pid, token, nick, code }
let G = null;                 // estado de la partida
let mine = {};                // pregunta -> opción elegida
let res = null;               // { q, opcion, puntos, total, pos, n }
let sig = "", busy = false, sending = false, timer = 0, msg = "";

function load() { try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && v.pid && v.token && v.gid) return v; } catch (e) {} return null; }
function save() { try { P ? localStorage.setItem(KEY, JSON.stringify(P)) : localStorage.removeItem(KEY); } catch (e) {} }
function status(t, bad) { const s = $("#lstatus"); s.hidden = !P; s.textContent = t; s.classList.toggle("bad", !!bad); }

function joinView(err) {
  const c = new URLSearchParams(location.search).get("c") || "";
  pc.innerHTML = `<h2>Únete al juego</h2>
    <p>Escribe el código que aparece en la pantalla del presentador.</p>
    <form id="fj" novalidate>
      <div class="field"><label for="iCode">Código</label>
        <input id="iCode" inputmode="numeric" autocomplete="off" maxlength="4" pattern="[0-9]{4}" value="${esc(c.replace(/\D/g, "").slice(0, 4))}" required></div>
      <div class="field"><label for="iNick">Tu nombre</label>
        <input id="iNick" autocomplete="nickname" maxlength="24" placeholder="Como quieres aparecer en el marcador" required></div>
      ${err ? `<p class="err">${esc(err)}</p>` : ""}
      <button type="submit" class="primary pbtn" id="bJoin">Entrar</button>
    </form>`;
  $("#fj").addEventListener("submit", join);
  (c ? $("#iNick") : $("#iCode")).focus();
}

async function join(e) {
  e.preventDefault();
  const code = $("#iCode").value.replace(/\D/g, ""), nick = $("#iNick").value.trim();
  if (code.length !== 4) return joinView("El código tiene 4 números.");
  if (!nick) { $("#iNick").focus(); return; }
  const b = $("#bJoin"); b.disabled = true; b.textContent = "Entrando…";
  try {
    const r = await rpc("juego_unirse", { p_codigo: code, p_apodo: nick });
    P = { gid: r.partida_id, pid: r.jugador_id, token: r.token, nick: r.apodo || nick, code };
    mine = {}; res = null; sig = ""; save(); startPolling();
  } catch (err) {
    joinView(err.message);
    $("#iCode").value = code; $("#iNick").value = nick;
  }
}

function leave() { P = null; G = null; mine = {}; res = null; save(); clearInterval(timer); status(""); joinView(); }

function footer() {
  return `<p class="small">Juegas como <b>${esc(P.nick)}</b> · <button type="button" class="linkbtn" id="bLeave">Salir</button></p>`;
}
function mineBox() {
  return res ? `<div class="mine"><span>Tus puntos<br><b>${res.total.toLocaleString("es-CO")}</b></span><span>Puesto<br><b>${res.pos} de ${res.n}</b></span></div>` : "";
}

function render() {
  if (!P) return joinView();
  if (!G) { pc.innerHTML = `<h2>Conectando…</h2>${footer()}`; return bindLeave(); }
  const q = G.pregunta, opts = Array.isArray(G.opciones) ? G.opciones : [];
  let h;
  if (G.estado === "sala") {
    h = `<h2>¡Listo, ${esc(P.nick)}!</h2><p>Mira la pantalla del presentador. El juego empieza en un momento.</p>`;
  } else if (G.estado === "abierta" && mine[q] === undefined) {
    h = `<h2>¡Responde!</h2><p>Mira la pantalla y elige tu respuesta. Si respondes rápido, ganas más puntos.</p>
      <div class="pick">${opts.map((t, j) => `<button type="button" class="l${j}" data-o="${j}"><span class="k">${LETRAS[j]}</span><span>${esc(t)}</span></button>`).join("")}</div>
      ${msg ? `<p class="err">${esc(msg)}</p>` : ""}`;
  } else if (G.estado === "abierta") {
    h = `<h2>Respuesta enviada</h2><p>Elegiste la <b>${LETRAS[mine[q]]}</b>: ${esc(opts[mine[q]] ?? "")}. Espera el resultado.</p>`;
  } else if (G.estado === "revelada") {
    const ok = res && res.q === q && res.opcion !== null && res.opcion === G.correcta;
    const answered = res && res.q === q && res.opcion !== null;
    const right = `${LETRAS[G.correcta] ?? ""}: ${esc(opts[G.correcta] ?? "")}`;
    h = ok ? `<p class="res ok">¡Correcto!</p><p>Ganaste <b>${res.puntos.toLocaleString("es-CO")} puntos</b>.</p>`
      : answered ? `<p class="res">Esta vez no</p><p>La respuesta era la ${right}.</p>`
      : `<p class="res">Se acabó el tiempo</p><p>La respuesta era la ${right}.</p>`;
    h += mineBox();
  } else {
    h = `<h2>¡Terminó el juego!</h2>` + (res ? `<p>Quedaste en el puesto <b>${res.pos} de ${res.n}</b> con <b>${res.total.toLocaleString("es-CO")} puntos</b>. ¡Gracias por jugar!</p>` : "<p>¡Gracias por jugar!</p>");
  }
  pc.innerHTML = h + footer();
  bindLeave();
}
function bindLeave() { const b = $("#bLeave"); if (b) b.addEventListener("click", leave); }

pc.addEventListener("click", async e => {
  const b = e.target.closest("button[data-o]");
  if (!b || sending || !G || G.estado !== "abierta") return;
  const j = Number(b.dataset.o), q = G.pregunta;
  sending = true; msg = "";
  pc.querySelectorAll(".pick button").forEach(x => { x.disabled = true; x.classList.toggle("sel", x === b); });
  try {
    const r = await rpc("juego_responder", { p_jugador: P.pid, p_token: P.token, p_pregunta: q, p_opcion: j });
    const st = r && r.estado;
    if (st === "ok" || st === "repetida") mine[q] = j;
    else msg = st === "tarde" ? "Se acabó el tiempo para esta pregunta." : "La pregunta ya se cerró.";
  } catch (err) { msg = "No se pudo enviar. Toca de nuevo."; }
  sending = false; render();
});

async function poll() {
  if (!P || busy) return;
  busy = true;
  try {
    const g = await api(`juego_partidas?select=estado,pregunta,opciones,correcta&id=eq.${encodeURIComponent(P.gid)}&limit=1`);
    if (!Array.isArray(g) || !g.length) { leave(); joinView("La partida ya no existe. Pide el código nuevo."); return; }
    G = g[0];
    const s = [G.estado, G.pregunta, G.correcta].join("|");
    if ((G.estado === "revelada" || G.estado === "fin") && (s !== sig || !res)) await loadResult();
    status("En vivo");
    if (s !== sig || G.estado === "abierta" && !pc.querySelector(".pick") && mine[G.pregunta] === undefined) { sig = s; if (G.estado !== "abierta") msg = ""; render(); }
  } catch (e) { status("Sin conexión, reintentando…", true); }
  finally { busy = false; }
}

async function loadResult() {
  const gid = encodeURIComponent(P.gid), q = G.pregunta;
  const [pl, an] = await Promise.all([
    api(`juego_jugadores?select=id,puntos&partida_id=eq.${gid}&order=puntos.desc,creado_en.asc&limit=300`),
    q ? api(`juego_respuestas?select=opcion,puntos&jugador_id=eq.${encodeURIComponent(P.pid)}&pregunta=eq.${encodeURIComponent(q)}&limit=1`) : Promise.resolve([])
  ]);
  const i = (pl || []).findIndex(p => p.id === P.pid);
  const a = (an || [])[0];
  res = { q, opcion: a ? a.opcion : null, puntos: a ? Number(a.puntos) || 0 : 0, total: i >= 0 ? Number(pl[i].puntos) || 0 : 0, pos: i + 1, n: (pl || []).length };
}

function startPolling() { clearInterval(timer); render(); poll(); timer = setInterval(poll, 1000); }

(async () => {
  await cargarConfig();
  if (!CFG) { pc.innerHTML = "<h2>El juego no está disponible</h2><p>Esta página funciona cuando el juego está publicado con la conexión en vivo. Pregúntale al presentador.</p>"; return; }
  P = load();
  if (P) startPolling(); else joinView();
})();
}
