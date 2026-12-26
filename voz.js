/* Voz de Pudi (síntesis del navegador, gratis) y sonidos hechos con Web Audio */
{
  let voz = null, token = 0, ultimo = '', habloAlguna = false, revisado = false;
  const S = ('speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function') ? window.speechSynthesis : null;
  const vivas = []; // en Android, Chrome olvida las frases si no se guardan
  const elegir = () => {
    if (!S) return;
    let todas = []; try { todas = S.getVoices() || []; } catch (e) {}
    const es = todas.filter(v => /^es/i.test(v.lang));
    voz = es.find(v => /cl/i.test(v.lang)) || es.find(v => /419|mx|us|ar|co|pe/i.test(v.lang)) || es.find(v => /es/i.test(v.lang)) || null;
  };
  if (S) { elegir(); try { S.addEventListener ? S.addEventListener('voiceschanged', elegir) : (S.onvoiceschanged = elegir); } catch (e) { S.onvoiceschanged = elegir; } }

  const boca = on => document.dispatchEvent(new CustomEvent('pudi-habla', { detail: on }));
  const sinVoz = motivo => { window.Voz.falla = motivo; document.dispatchEvent(new CustomEvent('pudi-sin-voz', { detail: motivo })); };

  // Después de la primera frase, revisa si de verdad empezó a sonar
  function revisar() {
    if (revisado) return; revisado = true;
    if (!S) return sinVoz('sin-soporte');
    setTimeout(() => {
      if (habloAlguna) return;
      let n = 0; try { n = S.getVoices().length; } catch (e) {}
      sinVoz(n ? 'no-suena' : 'sin-voces');
    }, 3500);
  }

  function frase(texto, sig) {
    if (!voz) elegir();
    const u = new SpeechSynthesisUtterance(texto);
    if (voz) { u.voice = voz; u.lang = voz.lang; } else u.lang = 'es-ES';
    u.rate = window.Voz.rapidez; u.pitch = 1.2; u.volume = 1;
    u.onstart = () => { habloAlguna = true; boca(true); if (window.Voz.falla) { window.Voz.falla = null; document.dispatchEvent(new CustomEvent('pudi-con-voz')); } };
    u.onend = sig; u.onerror = sig;
    vivas.push(u); if (vivas.length > 20) vivas.shift();
    S.speak(u);
  }

  // Habla un texto; devuelve una promesa que se cumple cuando termina.
  function decir(texto, { mostrar = true } = {}) {
    ultimo = texto;
    if (mostrar) document.dispatchEvent(new CustomEvent('pudi-dice', { detail: texto }));
    const mio = ++token;
    const frases = texto.split(/(?<=[.!?])\s+/).filter(Boolean);
    const estimado = 700 + texto.length * 75;
    if (!S || !window.Voz.activo) {
      if (!S && window.Voz.activo) revisar();
      boca(true);
      return new Promise(r => setTimeout(() => { if (mio === token) boca(false); r(); }, Math.min(estimado, 2500)));
    }
    let ocupado = false; try { ocupado = S.speaking || S.pending; } catch (e) {}
    try { if (ocupado) S.cancel(); } catch (e) {}
    try { S.resume && S.resume(); } catch (e) {}
    revisar();
    return new Promise(resolve => {
      let i = 0, fin = false;
      const terminar = () => { if (fin) return; fin = true; if (mio === token) boca(false); resolve(); };
      const tope = setTimeout(terminar, estimado + 4000);
      const sig = () => {
        if (mio !== token || i >= frases.length) { clearTimeout(tope); return terminar(); }
        try { frase(frases[i++], sig); } catch (e) { clearTimeout(tope); terminar(); }
      };
      // Si no había nada sonando, se habla en el mismo toque (Android y iPhone lo exigen)
      if (ocupado) setTimeout(sig, 80); else sig();
    });
  }
  function callar() { token++; try { S && S.cancel(); } catch (e) {} boca(false); }
  const info = () => { let n = 0, es = 0; try { const t = S ? S.getVoices() : []; n = t.length; es = t.filter(v => /^es/i.test(v.lang)).length; } catch (e) {} return { soporte: !!S, voces: n, enEspanol: es, elegida: voz ? `${voz.name} (${voz.lang})` : '', hablo: habloAlguna }; };

  /* ---------- Sonidos ---------- */
  let ac = null, desbloqueada = false;
  const audio = () => {
    if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); }
    if (ac && ac.state === 'suspended') ac.resume();
    // iPhone/iPad: la voz se habilita solo si se usa dentro de un toque
    if (S && !desbloqueada) { desbloqueada = true; try { S.resume && S.resume(); } catch (e) {} }
    return ac;
  };
  function tono(f, dur, { tipo = 'sine', vol = .25, en = 0, f2 = null } = {}) {
    const a = audio(); if (!a || !window.Voz.sonido) return;
    const t = a.currentTime + en, o = a.createOscillator(), g = a.createGain();
    o.type = tipo; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + .05);
  }
  function ruido(dur, { vol = .3, en = 0, filtro = 'lowpass', fr = 800 } = {}) {
    const a = audio(); if (!a || !window.Voz.sonido) return;
    const t = a.currentTime + en, n = Math.floor(a.sampleRate * dur);
    const b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = b; f.type = filtro; f.frequency.value = fr; g.gain.value = vol;
    s.connect(f).connect(g).connect(a.destination); s.start(t);
  }
  const SFX = {
    pop: () => tono(660, .09, { tipo: 'sine', vol: .25, f2: 900 }),
    toque: () => tono(520, .06, { tipo: 'triangle', vol: .2 }),
    cuenta: i => { tono(392 * 2 ** ((i % 13) / 12), .16, { tipo: 'triangle', vol: .3 }); },
    bien: () => [523, 659, 784, 1047].forEach((f, i) => tono(f, .22, { tipo: 'triangle', vol: .28, en: i * .08 })),
    casi: () => { tono(330, .25, { tipo: 'sine', vol: .25, f2: 220 }); tono(262, .3, { tipo: 'sine', vol: .18, en: .18, f2: 196 }); },
    estrella: () => [1047, 1319, 1568, 2093].forEach((f, i) => tono(f, .16, { vol: .18, en: i * .05 })),
    fanfarria: () => [[523, 0], [523, .15], [523, .3], [659, .45], [784, .75], [659, 1.0], [784, 1.15], [1047, 1.35]].forEach(([f, en]) => tono(f, .28, { tipo: 'square', vol: .1, en })),
    tambor: () => { tono(140, .25, { vol: .5, f2: 60 }); ruido(.12, { vol: .25, fr: 400 }); },
    palma: () => { ruido(.08, { vol: .5, filtro: 'highpass', fr: 1500 }); ruido(.06, { vol: .3, filtro: 'highpass', fr: 1200, en: .015 }); },
    campana: () => { tono(1320, .7, { vol: .2 }); tono(2640, .5, { vol: .06 }); },
    vuela: () => tono(400, .35, { tipo: 'sine', vol: .2, f2: 1400 }),
    salto: () => tono(300, .18, { tipo: 'square', vol: .08, f2: 700 }),
    decena: () => [784, 988, 1175, 1568].forEach((f, i) => tono(f, .14, { tipo: 'square', vol: .08, en: i * .06 })),
    abrir: () => tono(440, .12, { tipo: 'triangle', vol: .2, f2: 660 }),
    cae: () => tono(500, .25, { tipo: 'triangle', vol: .18, f2: 250 })
  };
  function sfx(n, arg) { try { SFX[n] && SFX[n](arg); } catch (e) {} }

  window.Voz = { decir, callar, sfx, audio, info, repetir: () => ultimo && decir(ultimo), activo: true, sonido: true, rapidez: .9, falla: null };
}
