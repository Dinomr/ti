// Música y efectos generados en el navegador con Web Audio (composición original, sin archivos de audio)
const Music = (() => {
  let ctx = null, master = null, noiseBuf = null, timer = 0, track = null, step = 0, nextT = 0;
  let on = true;
  try { on = localStorage.getItem("juego-ti-musica") !== "no"; } catch (e) {}
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  function ensure() {
    try {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        const comp = ctx.createDynamicsCompressor();
        master = ctx.createGain(); master.gain.value = on ? 0.5 : 0;
        master.connect(comp); comp.connect(ctx.destination);
        noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate);
        const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      if (ctx.state === "suspended") ctx.resume();
      if (track && !timer) start();
      return true;
    } catch (e) { return false; }
  }

  function tone(m, t, dur, type, vol, attack) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = hz(m);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + (attack || 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
  }
  function kick(t, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.2);
  }
  function hat(t, vol) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; f.type = "highpass"; f.frequency.value = 7000;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + 0.06);
  }

  // Sala: relajada, 100 ppm, Do – La menor – Fa – Sol
  const SALA = {
    bpm: 100,
    roots: [48, 45, 41, 43],
    chords: [[60, 64, 67], [57, 60, 64], [57, 60, 65], [59, 62, 67]],
    mel: [72, null, 76, null, 79, null, 76, 74, null, 72, null, 69, null, 72, null, null,
          69, null, 72, null, 76, null, 74, 72, null, 69, null, 67, null, 69, null, null,
          65, null, 69, null, 72, null, 74, 72, null, 69, null, 65, null, 69, 72, null,
          67, null, 71, null, 74, null, 72, 71, null, 67, null, 71, 74, null, 79, null]
  };
  // Pregunta: animada, 128 ppm, La menor – Fa – Do – Sol, arpegio constante
  const PREG = {
    bpm: 128,
    roots: [45, 41, 48, 43],
    arp: [[69, 72, 76, 81], [65, 69, 72, 77], [67, 72, 76, 79], [67, 71, 74, 79]]
  };

  function schedule(s, t) {
    const bar = Math.floor(s / 16) % 4, k = s % 16, sixteenth = 60 / (track === "sala" ? SALA.bpm : PREG.bpm) / 4;
    if (track === "sala") {
      if (k === 0) SALA.chords[bar].forEach(m => tone(m, t, sixteenth * 15, "triangle", 0.035, 0.08));
      if (k === 0 || k === 6 || k === 8 || k === 14) tone(SALA.roots[bar] - 12 + (k === 14 ? 7 : 0), t, sixteenth * 2.5, "sine", 0.22);
      if (k === 0 || k === 8) kick(t, 0.35);
      if (k % 4 === 2) hat(t, 0.05);
      const m = SALA.mel[(s % 64)]; if (m) tone(m, t, sixteenth * 1.8, "square", 0.025);
    } else {
      const a = PREG.arp[bar]; tone(a[k % 4] + (k >= 8 ? 12 : 0), t, sixteenth * 0.9, "square", 0.022);
      if (k % 2 === 0) tone(PREG.roots[bar] - 12, t, sixteenth * 1.6, "sawtooth", 0.06);
      if (k % 4 === 0) kick(t, 0.45);
      if (k % 2 === 1) hat(t, 0.04);
      if (k === 4 || k === 12) hat(t, 0.09);
    }
  }
  function loop() {
    if (!ctx || !track) return;
    const sixteenth = 60 / (track === "sala" ? SALA.bpm : PREG.bpm) / 4;
    while (nextT < ctx.currentTime + 0.15) { schedule(step, nextT); nextT += sixteenth; step++; }
  }

  function start() { step = 0; nextT = ctx.currentTime + 0.08; timer = setInterval(loop, 25); loop(); }
  function play(name) {
    if (name === track) return;
    track = name || null;
    clearInterval(timer); timer = 0;
    if (track && ctx) start();
  }

  function sfx(name) {
    if (!ctx || !on) return;
    const t = ctx.currentTime + 0.02;
    if (name === "ok") [72, 76, 79, 84].forEach((m, i) => tone(m, t + i * 0.09, 0.35, "square", 0.06));
    else if (name === "tiempo") [76, 72, 67].forEach((m, i) => tone(m, t + i * 0.14, 0.25, "square", 0.06));
    else if (name === "tick") tone(88, t, 0.06, "square", 0.05);
    else if (name === "join") { tone(79, t, 0.12, "triangle", 0.08); tone(84, t + 0.08, 0.16, "triangle", 0.08); }
    else if (name === "fin") {
      [[60, 64, 67], [62, 65, 69], [64, 67, 72]].forEach((c, i) => c.forEach(m => tone(m + 12, t + i * 0.22, 0.3, "square", 0.04)));
      [72, 76, 79, 84].forEach(m => tone(m, t + 0.7, 1.4, "triangle", 0.06, 0.02));
      kick(t + 0.7, 0.5);
    }
  }

  function setOn(v) {
    on = v;
    try { localStorage.setItem("juego-ti-musica", v ? "si" : "no"); } catch (e) {}
    if (master) master.gain.setTargetAtTime(v ? 0.5 : 0, ctx.currentTime, 0.05);
  }
  return { ensure, play, sfx, setOn, isOn: () => on, current: () => track };
})();
