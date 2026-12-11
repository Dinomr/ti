{
// Juego de integración TI: contenido de las rondas
// cat: "app" = día a día, "ti" = concepto de TI. h = pista, a = respuesta, i = explicación corta
const EMOJI = [
  { e: "📺🍿", cat: "app", a: "Netflix (o cualquier plataforma de series)", h: "Maratón de series un domingo" },
  { e: "💬🟢📱", cat: "app", a: "WhatsApp", h: "El grupo de la familia vive ahí" },
  { e: "☁️💾", cat: "ti", a: "La nube", h: "OneDrive y Google Drive viven ahí", i: "Tus archivos se guardan en servidores por internet y no en tu computador. Por eso los abres desde cualquier lugar." },
  { e: "📍🗺️🚗", cat: "app", a: "Google Maps o Waze", h: "«En 200 metros, gire a la derecha»" },
  { e: "🔑🔒👤", cat: "ti", a: "Contraseña o inicio de sesión", h: "Lo que demuestra que eres tú", i: "Una buena contraseña es larga, es solo tuya y no se comparte con nadie. Ni siquiera con TI." },
  { e: "📊🟩🔢", cat: "app", a: "Excel", h: "Celdas, fórmulas y tablas dinámicas" },
  { e: "🎣📧⚠️", cat: "ti", a: "Phishing", h: "Suena a «pescar» en inglés", i: "Un correo o mensaje falso que busca que hagas clic o entregues tus datos. Ante la duda, no hagas clic y repórtalo." },
  { e: "🎥👥💻", cat: "app", a: "Videollamada (Teams, Meet o Zoom)", h: "«¿Me escuchan? Estás en silencio»" },
  { e: "🔄💻", cat: "ti", a: "Reiniciar el equipo", h: "Lo primero que te pregunta soporte", i: "Apagar y volver a prender cierra programas trabados y limpia la memoria. Arregla más problemas de los que crees." },
  { e: "📶🏠", cat: "app", a: "Wi-Fi", h: "Lo primero que preguntas al llegar a una casa ajena" },
  { e: "🦠💻", cat: "ti", a: "Virus informático", h: "Se contagia, pero no es una gripa", i: "Un programa dañino que se mete al equipo para robar información o causar daños. Suele llegar en archivos o enlaces sospechosos." },
  { e: "✂️📋", cat: "app", a: "Copiar y pegar (Ctrl+C, Ctrl+V)", h: "El atajo de teclado más usado del mundo" },
  { e: "🧱🔥", cat: "ti", a: "Firewall (cortafuegos)", h: "Muro + fuego, literal", i: "Un filtro que decide qué puede entrar y salir de la red de la empresa. Es como el portero del edificio." },
  { e: "📸🖥️", cat: "app", a: "Pantallazo (captura de pantalla)", h: "Lo que te pide la mesa de ayuda para ver el error" },
  { e: "🍪🌐", cat: "ti", a: "Cookies", h: "«¿Aceptas todas las…?»", i: "Pequeños datos que las páginas web guardan en tu navegador para recordarte, por ejemplo tu idioma o tu carrito de compras." },
  { e: "🐢📶", cat: "app", a: "Internet lento", h: "El video se queda en «cargando…»" },
  { e: "🐛💻", cat: "ti", a: "Bug (un error en un programa)", h: "Un insecto que nadie quiere en el sistema", i: "Así se le dice a un error en un programa. El término se popularizó en 1947, cuando encontraron una polilla atrapada dentro de un computador." },
  { e: "🎫🙋🛠️", cat: "ti", a: "Ticket de soporte (mesa de ayuda)", h: "Se «abre» para pedir ayuda a TI", i: "La forma de pedir ayuda a TI y que quede registro, para que nada se pierda en un chat y se le pueda hacer seguimiento." },
  { e: "🖨️😤📄", cat: "app", a: "La impresora atascada", h: "El enemigo número uno de toda oficina" },
  { e: "📱🔢✅", cat: "ti", a: "Verificación en dos pasos", h: "Además de la contraseña, un código en tu celular", i: "Aunque alguien robe tu contraseña, no puede entrar sin el código que llega a tu celular." },
  { e: "⬇️⏳💻", cat: "ti", a: "Actualización del sistema", h: "Siempre aparece cuando tienes afán", i: "Son incómodas, pero corrigen fallas de seguridad. Por eso conviene no aplazarlas mucho." },
  { e: "🤖🧠", cat: "ti", a: "Inteligencia artificial", h: "Le puedes pedir que te resuma un correo", i: "Programas que aprenden de muchos ejemplos para escribir, resumir, traducir o responder preguntas." }
];

// c = índice de la opción correcta
const TR = [
  { q: "¿Ya intentaste apagarlo y volverlo a prender?", o: ["Que vas a perder todo tu trabajo", "Antes de investigar, probemos lo más simple: reiniciar arregla muchos problemas", "Que el computador está cansado y necesita dormir"], c: 1, x: "Reiniciar cierra programas trabados y limpia la memoria. Por eso es lo primero que pregunta soporte." },
  { q: "En mi máquina funciona.", o: ["Ya lo terminé, no me preguntes más", "Me compré un computador nuevo", "En mi equipo sí sirve, así que toca descubrir qué es diferente en el tuyo"], c: 2, x: "Es la frase más famosa de TI. Casi siempre la diferencia está en una configuración, un permiso o una versión." },
  { q: "Eso ya está en producción.", o: ["Ya está funcionando y lo están usando las personas de verdad", "Lo están fabricando en la planta", "Todavía es un borrador"], c: 0, x: "En TI, «producción» es el sistema real que usa todo el mundo, no la planta. Antes de llegar ahí, se prueba en ambientes de pruebas." },
  { q: "Borra la caché y vuelve a cargar la página.", o: ["Elimina todos los archivos de tu computador", "El navegador guardó una versión vieja de la página; bórrala para ver la más reciente", "Paga para que la página cargue más rápido"], c: 1, x: "La caché guarda copias de las páginas para que carguen rápido. A veces muestra una versión vieja. Prueba con Ctrl+F5." },
  { q: "Abre un ticket, por favor.", o: ["Compra una boleta para la rifa de TI", "Vete y no vuelvas", "Registra tu solicitud en la mesa de ayuda para que quede seguimiento"], c: 2, x: "Con el ticket nada se pierda en un chat, se asigna a la persona correcta y puedes ver en qué va." },
  { q: "Se cayó el servidor.", o: ["El equipo central que hace funcionar el sistema dejó de responder", "Alguien tumbó un computador al piso", "Se fue de vacaciones el de sistemas"], c: 0, x: "Un servidor es un computador que presta un servicio a muchas personas. Si se «cae», nadie puede usar ese sistema por un rato." },
  { q: "Toca escalarlo.", o: ["Hay que subir el computador al último piso", "Yo no lo puedo resolver; se lo paso a alguien con más conocimiento o permisos", "Hay que agrandar la pantalla"], c: 1, x: "Escalar es pasar el caso al siguiente nivel de soporte. No es que no te quieran ayudar: es buscar a quien lo resuelva." },
  { q: "Esta noche hay ventana de mantenimiento.", o: ["Van a lavar las ventanas de la oficina", "Abran las ventanas, que el servidor se calienta", "El sistema estará apagado a propósito un rato para actualizarlo o arreglarlo"], c: 2, x: "Se hace de noche o el fin de semana para afectar a la menor cantidad de personas." },
  { q: "Es un problema de capa 8.", o: ["El problema no es la tecnología… es la persona que la usa", "Hay que cambiar 8 cables de red", "Es el octavo intento y sigue fallando"], c: 0, x: "Las redes se explican con un modelo de 7 capas técnicas. En broma, la «capa 8» es el usuario." },
  { q: "Eso es phishing, no le des clic.", o: ["Es un correo de un club de pesca", "Es un mensaje falso que busca robar tus datos; repórtalo y bórralo", "Es publicidad normal, puedes ignorarla tranquilo"], c: 1, x: "Señales típicas: urgencia, remitente raro, errores de ortografía y enlaces que piden tu clave. TI nunca te pedirá tu contraseña." },
  { q: "Mándame los logs.", o: ["Mándame el logo de la empresa", "Mándame un correo largo explicando todo", "Necesito el registro de lo que pasó para ver dónde falló"], c: 2, x: "Los logs son el diario de un sistema: anotan qué pasó y cuándo. Si no los tienes a mano, un pantallazo del error ayuda mucho." },
  { q: "Lo dejo en el backlog.", o: ["Quedó en la lista de pendientes… para cuando haya tiempo", "Lo guardo en el cuarto de atrás", "Ya está listo y entregado"], c: 0, x: "El backlog es la lista priorizada de trabajo pendiente de un equipo. Lo que está arriba se hace primero." },
  { q: "Lo publicamos el viernes a las 5 p. m.", o: ["Es el mejor momento: nadie está usando el sistema", "Vamos a lanzar un cambio justo antes del fin de semana… ¿qué podría salir mal?", "Todos salimos temprano a celebrar"], c: 1, x: "En TI es casi una superstición: un cambio el viernes en la tarde puede arruinarle el fin de semana a alguien." }
];


const NAMES = ["Equipo Byte", "Equipo Píxel", "Equipo Wi-Fi", "Equipo Nube", "Equipo Clic", "Equipo Bot"];
const KEY = "juego-ti-v3";
const $ = s => document.querySelector(s);
const fresh = () => ({ mode: "vivo", round: "emoji", i: { emoji: 0, tr: 0 }, teams: NAMES.slice(0, 4).map(n => ({ n, s: 0 })), secs: 30, live: null, lstage: "sala" });

let S = fresh();
let view = { rev: false, hint: false, marked: [] };
let tm = { on: false, t0: 0, raf: 0 };
let lastSec = -1;
let L = { players: [], counts: [], answered: 0, busy: false, err: "", timer: 0, opening: false };

function load() { try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && Array.isArray(v.teams) && v.i) return Object.assign(fresh(), v); } catch (e) {} return null; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

const live = () => S.mode === "vivo";
const playing = () => live() && S.live && S.lstage === "juego";
function list() { return S.round === "emoji" ? EMOJI : TR; }
function idx() { return S.i[S.round]; }
function qkey() { return S.round + "-" + idx(); }

// Opciones de Emoji Tech para el modo en vivo: la respuesta + 3 de la misma categoría, en orden fijo por pregunta
function rng(seed) { let s = seed * 7919 + 17; return () => (s = s * 16807 % 2147483647) / 2147483647; }
function emojiOpts(k) {
  const it = EMOJI[k], r = rng(k + 1);
  const pool = EMOJI.filter((x, j) => j !== k && x.cat === it.cat).map(x => x.a), all = [it.a];
  while (all.length < 4 && pool.length) all.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
  for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  return { o: all, c: all.indexOf(it.a) };
}
function question() {
  const k = idx();
  if (S.round === "emoji") { const it = EMOJI[k], q = live() ? emojiOpts(k) : null; return { it, o: q ? q.o : null, c: q ? q.c : -1 }; }
  const it = TR[k]; return { it, o: it.o, c: it.c };
}

function renderTabs() {
  document.querySelectorAll("#tabs button").forEach(b => b.setAttribute("aria-selected", String(b.dataset.r === S.round)));
}

function controls(last) {
  const nextLbl = last ? (S.round === "emoji" ? "Pasar a la ronda 2 ▶" : "Ver resultados ▶") : "Siguiente ▶";
  const revLbl = view.rev ? (live() ? "Respuesta revelada" : "Ocultar respuesta") : "Revelar respuesta";
  return `<div class="controls">
    <button type="button" data-a="prev" aria-label="Pregunta anterior" ${idx() === 0 ? "disabled" : ""}>◀ Anterior</button>
    ${S.round === "emoji" ? `<button type="button" class="gold" data-a="hint" ${view.hint ? "disabled" : ""}>Pista</button>` : ""}
    <button type="button" class="tbtn" data-a="timer" id="tbtn">Tiempo ${S.secs} s</button>
    <button type="button" class="primary" data-a="reveal" ${view.rev && live() ? "disabled" : ""}>${revLbl}</button>
    <button type="button" data-a="next">${nextLbl}</button>
  </div>`;
}

function optsHtml(o, c) {
  return `<div class="opts${o.length > 3 ? " two" : ""}">${o.map((t, j) => {
    const cls = view.rev ? (j === c ? " right" : " wrong") : (view.marked.includes(j) ? " marked" : "");
    return `<button type="button" class="opt l${j}${cls}" data-o="${j}"><span class="k">${LETRAS[j]}</span><span>${esc(t)}</span>${live() ? `<span class="n" id="n${j}"></span>` : ""}</button>`;
  }).join("")}</div>`;
}

function renderLiveSetup() {
  if (!CFG) return `<div class="meta"><span class="chip">Modo en vivo</span></div>
    <h2 class="ctitle">El modo en vivo necesita la conexión a Supabase</h2>
    <p class="lead">Funciona cuando el juego está publicado en Vercel con las variables SUPABASE_URL y SUPABASE_ANON_KEY. Mientras tanto, puedes jugar por equipos.</p>
    ${CFG_ERR ? `<p class="err">Diagnóstico: ${esc(CFG_ERR)}</p>` : ""}
    <div class="controls"><button type="button" data-a="recargarCfg">Volver a intentar la conexión</button></div>
    <div class="controls"><button type="button" class="primary" data-a="modoEquipos">Jugar por equipos</button></div>`;
  if (!S.live) return `<div class="meta"><span class="chip">Modo en vivo</span></div>
    <h2 class="ctitle">Cada persona juega desde su celular y los puntos se suman solos</h2>
    <p class="lead">Acertar da 500 puntos y hasta 500 más según la rapidez. Crea la partida y comparte el código en la reunión.</p>
    <div class="controls"><button type="button" class="primary" data-a="crear">Crear partida</button><button type="button" data-a="modoEquipos">Jugar por equipos</button></div>`;
  const url = location.origin + "/jugar.html";
  return `<div class="meta"><span class="chip">Sala de espera</span><span class="count" id="nlobby">${L.players.length} conectados</span></div>
    <div class="join">
      <div><span class="lbl2">Entra desde el celular a</span><p class="url">${esc(url.replace(/^https?:\/\//, ""))}</p></div>
      <div><span class="lbl2">Código</span><p class="code">${esc(S.live.code)}</p></div>
    </div>
    <div class="lobby" id="lobby">${lobbyHtml()}</div>
    <div class="controls"><button type="button" class="primary" data-a="empezar">Empezar juego ▶</button><button type="button" data-a="cancelar">Cancelar partida</button></div>`;
}
function lobbyHtml() {
  return L.players.length ? L.players.map(p => `<span class="pchip">${esc(p.apodo)}</span>`).join("") : '<span class="wait">Esperando jugadores…</span>';
}

function renderCard() {
  const card = $("#card");
  if (live() && !playing()) { card.innerHTML = renderLiveSetup(); return; }
  const Lq = list(), k = idx(), last = k === Lq.length - 1, q = question(), it = q.it;
  const meta = (r, extra) => `<div class="timebar" id="tb"></div><div class="meta"><span class="chip">${r}</span>${extra}<span class="count">Pregunta ${k + 1} de ${Lq.length}</span></div>`;
  const resp = live() ? `<p class="resp" id="nresp">${L.answered} de ${L.players.length} respondieron</p>` : "";
  let h;
  if (S.round === "emoji") {
    const cat = it.cat === "app" ? '<span class="chip app">Día a día</span>' : '<span class="chip ti">Concepto de TI</span>';
    h = meta("Ronda 1 · Emoji Tech", cat) +
      `<div class="emoji${live() ? " sm" : ""}" role="img" aria-label="Emojis de la pregunta">${esc(it.e)}</div>
       <div class="hint">${view.hint ? `<b>Pista:</b> ${esc(it.h)}` : ""}</div>` +
      (live() ? optsHtml(q.o, q.c) + (view.rev && it.i ? `<p class="expl">${esc(it.i)}</p>` : "") + resp
        : `<div class="answer">${view.rev ? `<span class="big">${esc(it.a)}</span>${it.i ? `<p>${esc(it.i)}</p>` : ""}` : '<span class="wait">¿Qué app o concepto de tecnología es?</span>'}</div>`);
  } else {
    h = meta("Ronda 2 · Traductor de TI a humano", '<span class="chip ti">¿Qué quiere decir de verdad?</span>') +
      `<p class="quote">«${esc(it.q)}»</p>${optsHtml(q.o, q.c)}${view.rev ? `<p class="expl">${esc(it.x)}</p>` : ""}${resp}`;
  }
  card.innerHTML = h + controls(last);
  paintCounts();
}

function paintCounts() {
  if (!playing()) return;
  const n = $("#nresp"); if (n) n.textContent = `${L.answered} de ${L.players.length} respondieron`;
  if (!view.rev) return;
  const tot = L.counts.reduce((a, b) => a + b, 0);
  L.counts.forEach((c, j) => { const el = $("#n" + j); if (el) el.textContent = c + (tot ? ` · ${Math.round(c * 100 / tot)} %` : ""); });
}

function renderBoard() {
  const b = $("#board");
  if (live()) {
    b.className = "board live";
    if (!S.live) { b.innerHTML = ""; return; }
    const top = L.players.slice(0, 8);
    b.innerHTML = `<p class="btitle">Top jugadores · ${L.players.length} ${L.players.length === 1 ? "conectado" : "conectados"}</p>` +
      (top.length ? top.map((p, i) => `<div class="pl${i === 0 && p.puntos > 0 ? " first" : ""}"><span class="pos">${i + 1}</span><span class="nm">${esc(p.apodo)}</span><span class="pts">${p.puntos.toLocaleString("es-CO")}</span></div>`).join("")
        : '<p class="btitle">Aún no hay jugadores.</p>');
    return;
  }
  b.className = "board";
  const max = Math.max(...S.teams.map(t => t.s));
  b.innerHTML = S.teams.map((t, k) => `<div class="team t${k}${max > 0 && t.s === max ? " lead" : ""}" data-t="${k}">
      <div class="nm" title="${esc(t.n)}">${esc(t.n)}</div>
      <div class="row"><div class="sc">${t.s}</div>
        <div class="pm"><button type="button" data-d="-1" aria-label="Restar un punto a ${esc(t.n)}">−</button><button type="button" data-d="1" aria-label="Sumar un punto a ${esc(t.n)}">+</button></div></div>
      <small class="key">Tecla ${k + 1}</small></div>`).join("");
}

function status(txt, bad) {
  const s = $("#lstatus"); if (!s) return;
  s.hidden = !live() || !S.live; s.textContent = txt; s.classList.toggle("bad", !!bad);
}
function renderTools() {
  $("#bMode").textContent = live() ? "Cambiar a equipos" : "Cambiar a modo en vivo";
  $("#bMus").textContent = Music.isOn() ? "Música: sí" : "Música: no";
  $("#bMus").setAttribute("aria-pressed", String(Music.isOn()));
}
function render() { renderTabs(); renderCard(); renderBoard(); renderTools(); status(L.err ? L.err : "En vivo", !!L.err); }

function score(k, d) {
  if (live() || !S.teams[k]) return;
  S.teams[k].s = Math.max(0, S.teams[k].s + d);
  save(); renderBoard();
  const el = document.querySelector(`.team[data-t="${k}"]`);
  if (el && d > 0) { el.classList.add("bump"); setTimeout(() => el.classList.remove("bump"), 400); }
}

// Temporizador
function stopTimer() { cancelAnimationFrame(tm.raf); tm.on = false; Music.play("sala"); }
function beep() { Music.sfx("tiempo"); }
function tick() {
  const dur = S.secs * 1000, el = performance.now() - tm.t0, p = Math.min(1, el / dur);
  const tb = $("#tb"), bt = $("#tbtn");
  if (tb) tb.style.transform = `scaleX(${1 - p})`;
  const left = Math.ceil((dur - el) / 1000);
  if (bt) bt.textContent = p < 1 ? `Quedan ${left} s` : "¡Tiempo!";
  if (p < 1 && left <= 5 && left !== lastSec) { lastSec = left; Music.sfx("tick"); }
  if (p < 1) { tm.raf = requestAnimationFrame(tick); return; }
  tm.on = false; beep(); Music.play("sala");
  const c = $("#card"); c.classList.remove("flash"); void c.offsetWidth; c.classList.add("flash");
  if (playing() && !view.rev) reveal();
}
function audio() { Music.ensure(); }
function startTimer() { audio(); stopTimer(); tm.on = true; tm.t0 = performance.now(); lastSec = -1; Music.play("pregunta"); tick(); }
function toggleTimer() {
  audio();
  if (tm.on) { stopTimer(); const tb = $("#tb"), bt = $("#tbtn"); if (tb) tb.style.transform = "scaleX(0)"; if (bt) bt.textContent = `Tiempo ${S.secs} s`; return; }
  startTimer();
}

// Navegación
function goto(round, k) {
  stopTimer();
  S.round = round; S.i[round] = Math.max(0, Math.min(k, (round === "emoji" ? EMOJI : TR).length - 1));
  view = { rev: false, hint: false, marked: [] };
  L.counts = []; L.answered = 0;
  save(); render();
  if (playing()) openQ();
}

// Modo en vivo: abrir, revelar y consultar
async function openQ() {
  const q = question();
  L.opening = true;
  try {
    await rpc("juego_controlar", { p_partida: S.live.id, p_token: S.live.token, p_accion: "abrir", p_pregunta: qkey(), p_opciones: q.o, p_correcta: null, p_segundos: S.secs });
    L.err = ""; status("En vivo");
    if (!view.rev) startTimer();
  } catch (e) { L.err = "No se pudo abrir la pregunta. Pulsa Siguiente y Anterior para reintentar."; status(L.err, true); }
  finally { L.opening = false; }
}
async function reveal() {
  if (!playing()) { view.rev = !view.rev; if (view.rev) { if (tm.on) stopTimer(); Music.sfx("ok"); } renderCard(); return; }
  if (view.rev) return;
  const q = question();
  stopTimer();
  view.rev = true; renderCard(); Music.sfx("ok");
  try {
    await rpc("juego_controlar", { p_partida: S.live.id, p_token: S.live.token, p_accion: "revelar", p_pregunta: qkey(), p_opciones: null, p_correcta: q.c, p_segundos: null });
    L.err = ""; await poll(true);
  } catch (e) { view.rev = false; renderCard(); L.err = "No se pudo revelar. Intenta de nuevo."; status(L.err, true); }
}
async function poll(force) {
  if (!live() || !S.live || (L.busy && !force)) return;
  L.busy = true;
  try {
    const id = encodeURIComponent(S.live.id);
    const [pl, rs] = await Promise.all([
      api(`juego_jugadores?select=apodo,puntos&partida_id=eq.${id}&order=puntos.desc,creado_en.asc&limit=300`),
      playing() ? api(`juego_respuestas?select=opcion&partida_id=eq.${id}&pregunta=eq.${encodeURIComponent(qkey())}&limit=500`) : Promise.resolve([])
    ]);
    const before = L.players.length;
    L.players = Array.isArray(pl) ? pl.map(p => ({ apodo: String(p.apodo), puntos: Number(p.puntos) || 0 })) : [];
    if (!playing() && L.players.length > before && before >= 0 && L.seen) Music.sfx("join");
    L.seen = true;
    const n = (question().o || []).length;
    L.counts = Array.from({ length: n }, (_, j) => (rs || []).filter(r => r.opcion === j).length);
    L.answered = (rs || []).length;
    if (L.err && !L.opening) { L.err = ""; }
    status(L.err || "En vivo", !!L.err);
    const lob = $("#lobby"); if (lob) lob.innerHTML = lobbyHtml();
    const nl = $("#nlobby"); if (nl) nl.textContent = `${L.players.length} conectados`;
    paintCounts(); renderBoard();
    if (playing() && !view.rev && tm.on && L.players.length > 0 && L.answered >= L.players.length) reveal();
  } catch (e) { status("Sin conexión, reintentando…", true); }
  finally { L.busy = false; }
}
function startPolling() { clearInterval(L.timer); if (live() && S.live) { poll(); L.timer = setInterval(poll, 1200); } }

async function act(a) {
  const Lq = list(), k = idx();
  if (a === "prev") goto(S.round, k - 1);
  else if (a === "next") {
    if (k < Lq.length - 1) goto(S.round, k + 1);
    else if (S.round === "emoji") goto("tr", S.i.tr);
    else showFinal(true);
  }
  else if (a === "reveal") reveal();
  else if (a === "hint" && S.round === "emoji") { view.hint = true; const r = tm.on; renderCard(); if (r) tick(); }
  else if (a === "timer") toggleTimer();
  else if (a === "recargarCfg") { await cargarConfig(); render(); startPolling(); }
  else if (a === "modoEquipos") { S.mode = "equipos"; save(); stopTimer(); clearInterval(L.timer); render(); }
  else if (a === "crear") {
    try {
      const r = await rpc("juego_crear", { p_segundos: S.secs });
      S.live = { id: r.partida_id, code: r.codigo, token: r.token }; S.lstage = "sala"; L.players = []; L.err = "";
      save(); render(); startPolling();
    } catch (e) { $("#card").insertAdjacentHTML("beforeend", `<p class="err">${esc(e.message)}</p>`); }
  }
  else if (a === "empezar") {
    S.lstage = "juego"; S.i = { emoji: 0, tr: 0 };
    goto("emoji", 0);
  }
  else if (a === "cancelar") { endLive(); S.live = null; save(); render(); }
}
function endLive() {
  if (!S.live) return;
  rpc("juego_controlar", { p_partida: S.live.id, p_token: S.live.token, p_accion: "fin", p_pregunta: null, p_opciones: null, p_correcta: null, p_segundos: null }).catch(() => {});
}

$("#card").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.a) { act(b.dataset.a); return; }
  if (b.dataset.o !== undefined && !view.rev && !live()) {
    const j = Number(b.dataset.o);
    view.marked = view.marked.includes(j) ? view.marked.filter(x => x !== j) : [...view.marked, j];
    const r = tm.on; renderCard(); if (r) tick();
  }
});
$("#board").addEventListener("click", e => {
  const b = e.target.closest("button[data-d]"); if (!b) return;
  score(Number(b.closest(".team").dataset.t), Number(b.dataset.d));
});
$("#tabs").addEventListener("click", e => { const b = e.target.closest("button[data-r]"); if (b && b.dataset.r !== S.round) goto(b.dataset.r, S.i[b.dataset.r]); });

// Ajustes
const dlg = $("#cfg");
function fillNames(n) {
  const cur = [...document.querySelectorAll("#names input")].map(i => i.value);
  $("#names").innerHTML = Array.from({ length: n }, (_, k) =>
    `<input id="tn${k}" type="text" maxlength="24" aria-label="Nombre del equipo ${k + 1}" value="${esc(cur[k] ?? (S.teams[k] ? S.teams[k].n : NAMES[k]))}">`).join("");
}
function syncMode() { const v = $("#mode").value === "vivo"; $("#fTeams").hidden = v; $("#fNames").hidden = v; }
function openCfg() {
  $("#mode").value = S.mode; $("#nTeams").value = String(S.teams.length); $("#secs").value = String(S.secs);
  $("#names").innerHTML = ""; fillNames(S.teams.length); syncMode();
  try { dlg.showModal(); } catch (e) { dlg.setAttribute("open", ""); }
}
function closeCfg() { try { dlg.close(); } catch (e) { dlg.removeAttribute("open"); } }
$("#bCfg").addEventListener("click", openCfg);
$("#mode").addEventListener("change", syncMode);
$("#nTeams").addEventListener("change", e => fillNames(Number(e.target.value)));
$("#bCancel").addEventListener("click", closeCfg);
$("#cfgForm").addEventListener("submit", e => {
  e.preventDefault();
  const n = Number($("#nTeams").value);
  S.teams = Array.from({ length: n }, (_, k) => {
    const v = ($("#tn" + k)?.value || "").trim() || NAMES[k];
    return { n: v.slice(0, 24), s: S.teams[k] ? S.teams[k].s : 0 };
  });
  S.secs = Number($("#secs").value) || 30;
  S.mode = $("#mode").value === "vivo" ? "vivo" : "equipos";
  save(); closeCfg(); stopTimer(); render(); startPolling();
  if (playing()) openQ();
});
$("#bResetScores").addEventListener("click", () => { S.teams.forEach(t => t.s = 0); save(); renderBoard(); $("#bResetScores").textContent = "Puntajes en cero ✓"; setTimeout(() => $("#bResetScores").textContent = "Poner puntajes de equipos en cero", 1500); });
$("#bRestart").addEventListener("click", () => { S.i = { emoji: 0, tr: 0 }; closeCfg(); goto("emoji", 0); });

// Modo y música
$("#bMode").addEventListener("click", () => {
  S.mode = live() ? "equipos" : "vivo"; save(); stopTimer(); clearInterval(L.timer); render(); startPolling();
});
$("#bMus").addEventListener("click", () => { Music.ensure(); Music.setOn(!Music.isOn()); renderTools(); });
["pointerdown", "keydown"].forEach(ev => document.addEventListener(ev, () => Music.ensure(), { passive: true }));
Music.play("sala");

// Pantalla completa
function toggleFs() {
  try {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => {});
  } catch (e) {}
}
$("#bFs").addEventListener("click", toggleFs);
document.addEventListener("fullscreenchange", () => { $("#bFs").textContent = document.fullscreenElement ? "Salir de pantalla completa" : "Pantalla completa"; });

// Resultados
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cols = ["#ffc423", "#7ac142", "#ffffff", "#f08723", "#64ba96"];
  for (let i = 0; i < 90; i++) {
    const d = document.createElement("span");
    d.className = "cf";
    d.style.left = Math.random() * 100 + "vw";
    d.style.background = cols[i % cols.length];
    d.style.animationDuration = 2.2 + Math.random() * 2.2 + "s";
    d.style.animationDelay = Math.random() * 0.8 + "s";
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 5500);
  }
}
async function showFinal(fin) {
  stopTimer();
  let order;
  if (live() && S.live) {
    await poll(true);
    order = L.players.slice(0, 10).map((p, k) => ({ n: p.apodo, s: p.puntos, k: k % 6 }));
    if (fin === true && playing()) endLive();
  } else order = S.teams.map((t, k) => ({ ...t, k })).sort((a, b) => b.s - a.s);
  const top = order.length ? order[0].s : 0, winners = order.filter(t => t.s === top);
  const pts = v => `${v.toLocaleString("es-CO")} ${v === 1 ? "punto" : "puntos"}`;
  $("#winner").textContent = top === 0 ? "Todavía no hay puntos. ¡A jugar!" :
    winners.length > 1 ? `Empate con ${pts(top)} entre ${winners.map(w => w.n).join(" y ")}.` : `Gana ${winners[0].n} con ${pts(top)}.`;
  $("#rank").innerHTML = order.map((t, p) => `<div class="rk t${t.k}"><span class="pos">${p + 1}</span><span class="nm">${esc(t.n)}</span><span class="pts">${t.s.toLocaleString("es-CO")}</span><div class="track"><div class="bar"></div></div></div>`).join("");
  $("#final").hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.querySelectorAll("#rank .bar").forEach((b, p) => { b.style.width = (top ? (order[p].s / top) * 100 : 0) + "%"; });
  }));
  if (top > 0) { confetti(); Music.sfx("fin"); }
  $("#bBack").focus();
}
$("#bEnd").addEventListener("click", () => showFinal(false));
$("#bBack").addEventListener("click", () => { $("#final").hidden = true; });
$("#bNew").addEventListener("click", () => {
  S.teams.forEach(t => t.s = 0); S.i = { emoji: 0, tr: 0 };
  if (live()) { endLive(); S.live = null; S.lstage = "sala"; L.players = []; }
  $("#final").hidden = true; goto("emoji", 0);
});

// Teclado
document.addEventListener("keydown", e => {
  if (dlg.open) return;
  if (!$("#final").hidden) { if (e.key === "Escape") $("#final").hidden = true; return; }
  const tag = (e.target.tagName || "").toLowerCase();
  if (["input", "select", "textarea"].includes(tag) || e.ctrlKey || e.metaKey || e.altKey) return;
  if (live() && !playing()) return;
  const m = /^Digit([1-6])$/.exec(e.code);
  if (m) { e.preventDefault(); score(Number(m[1]) - 1, e.shiftKey ? -1 : 1); return; }
  const onBtn = tag === "button";
  if ((e.key === " " || e.key === "Enter") && !onBtn) { e.preventDefault(); act("reveal"); }
  else if (e.key === "ArrowRight") act("next");
  else if (e.key === "ArrowLeft") act("prev");
  else if (e.key === "p" || e.key === "P") act("hint");
  else if (e.key === "t" || e.key === "T") act("timer");
  else if (e.key === "f" || e.key === "F") toggleFs();
  else if (e.key === "m" || e.key === "M") { Music.setOn(!Music.isOn()); renderTools(); }
});

// Arranque: recupera la partida si se recarga la página
const start = async d => {
  S = (d && d.teams) ? Object.assign(fresh(), d) : (load() || fresh());
  render();
  await cargarConfig();
  if (!CFG && S.mode === "vivo" && !S.live) { /* sigue mostrando la tarjeta que explica cómo activarlo */ }
  render(); startPolling();
};
try { window.claude?.hot?.snapshot?.(() => S); } catch (e) {}
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data);
}
