/* Aventura con Pudi: pantallas, flujo de juego y estado */
{
  const $ = s => document.querySelector(s);
  const P = $('#pantalla');
  const V = window.Voz, M = window.MUNDOS;
  const al = a => a[Math.floor(Math.random() * a.length)];
  const mezcla = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const espera = ms => new Promise(r => setTimeout(r, ms));
  const PREGUNTAS = 6;
  const limpio = h => String(h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  // Une palabras: "a, b o c" (usa "u" antes de palabras que suenan con o: 8, 11, 80...)
  const unir = L => {
    if (L.length < 2) return L.join('');
    const ult = L[L.length - 1], conU = /^(o|ho)/i.test(ult) || /^(8|11|8\d)$/.test(ult);
    return L.slice(0, -1).join(', ') + (conU ? ' u ' : ' o ') + ult;
  };
  function leerOpciones(q) {
    if (q.escena || !q.ops) return '';
    const L = q.ops.map(o => o.voz || limpio(o.h)).filter(Boolean);
    if (!L.length) return '';
    const v = q.voz.toLowerCase();
    if (L.every(t => v.includes(String(t).toLowerCase()))) return '';
    return `Puedes elegir: ${unir(L)}.`;
  }

  /* ---------- estado ---------- */
  let S = { nombre: '', estrellas: {}, voz: true, sonido: true, lenta: false };
  const guardar = () => { try { localStorage.setItem('pudi-1basico', JSON.stringify(S)); } catch (e) {} };
  const aplicar = () => { V.activo = S.voz; V.sonido = S.sonido; V.rapidez = S.lenta ? .75 : .9; };
  const nom = () => S.nombre ? `, ${S.nombre}` : '';

  /* ---------- frases de Pudi ---------- */
  const BIEN = () => al([`¡Muy bien${nom()}!`, '¡Excelente!', '¡Bacán! Lo hiciste súper.', '¡Eso es!', '¡Lo lograste!', `¡Genial${nom()}!`, '¡Qué bien lo haces!', '¡Súper!', '¡Correcto! Eres seco.']);
  const ANIMO = () => al(['¡Casi! Tú puedes.', 'Uy, casi. Inténtalo otra vez.', 'No pasa nada, probemos de nuevo.', '¡Tú puedes! Mira con calma.']);
  const SEGUIR = () => al(['Vamos con la siguiente.', '¡Otra más!', 'Sigamos.', '¡Vamos!']);

  /* ---------- Pudi (pudú, el ciervo más pequeño de Chile) ---------- */
  const PUDI = `<svg viewBox="0 0 120 120" class="pudi-svg" aria-hidden="true">
    <ellipse cx="60" cy="104" rx="32" ry="16" fill="#a0612f"/>
    <path d="M45 30l-6-16M41 22l-7-3M75 30l6-16M79 22l7-3" stroke="#5d3a1a" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="27" cy="44" rx="15" ry="9" fill="#b8733a" transform="rotate(-30 27 44)"/><ellipse cx="28" cy="44" rx="9" ry="5" fill="#f3b48a" transform="rotate(-30 28 44)"/>
    <ellipse cx="93" cy="44" rx="15" ry="9" fill="#b8733a" transform="rotate(30 93 44)"/><ellipse cx="92" cy="44" rx="9" ry="5" fill="#f3b48a" transform="rotate(30 92 44)"/>
    <circle cx="60" cy="60" r="33" fill="#c57f42"/>
    <ellipse cx="60" cy="76" rx="18" ry="13" fill="#f4d7b5"/>
    <g class="ojos"><circle cx="46" cy="55" r="7.5" fill="#2b1a12"/><circle cx="74" cy="55" r="7.5" fill="#2b1a12"/><circle cx="48.5" cy="52.5" r="2.6" fill="#fff"/><circle cx="76.5" cy="52.5" r="2.6" fill="#fff"/></g>
    <circle cx="37" cy="68" r="4.5" fill="#f08a8a" opacity=".6"/><circle cx="83" cy="68" r="4.5" fill="#f08a8a" opacity=".6"/>
    <ellipse cx="60" cy="69" rx="6" ry="4.2" fill="#2b1a12"/>
    <path class="boca-c" d="M52 79q8 7 16 0" stroke="#2b1a12" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse class="boca-a" cx="60" cy="81" rx="6.5" ry="5.5" fill="#7a2b22"/>
  </svg>`;

  const ICO = {
    oreja: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    casa: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" fill="currentColor"/></svg>',
    estrella: (on = true) => `<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true"><path d="M20 3l5 10.5 11.5 1.5-8.5 8 2.2 11.5L20 29l-10.2 5.5L12 23 3.5 15 15 13.5z" fill="${on ? '#ffc107' : 'none'}" stroke="${on ? '#f59f00' : 'currentColor'}" stroke-width="2" stroke-linejoin="round" opacity="${on ? 1 : .35}"/></svg>`,
    sig: '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M8 4l8 8-8 8" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ant: '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M16 4l-8 8 8 8" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    libro: '<svg viewBox="0 0 40 40" width="52" height="52" aria-hidden="true"><path d="M4 8q8-3 16 2v24q-8-5-16-2z" fill="#fff"/><path d="M36 8q-8-3-16 2v24q8-5 16-2z" fill="#e3f2fd"/><path d="M20 10v24" stroke="#90caf9" stroke-width="1.5"/><circle cx="31" cy="9" r="5" fill="#ffd54f"/><path d="M29 9h4M31 7v4" stroke="#f57f17" stroke-width="1.5"/></svg>'
  };

  // Globo de texto y animación de la boca
  document.addEventListener('pudi-dice', e => { const g = $('#globo'); if (g) { g.textContent = e.detail; g.classList.remove('entra'); void g.offsetWidth; g.classList.add('entra'); } });
  document.addEventListener('pudi-habla', e => document.querySelectorAll('.pudi').forEach(p => p.classList.toggle('habla', e.detail)));

  function cabecera(con = true) {
    $('#cabeza').innerHTML = `<button class="pudi chico" id="pudiBtn" aria-label="Escuchar a Pudi otra vez">${PUDI}</button>
      <p class="globo" id="globo" aria-live="polite"></p>
      ${con ? `<div class="acciones"><button class="ronda" id="oir" aria-label="Escuchar otra vez">${ICO.oreja}</button><button class="ronda" id="casa" aria-label="Volver al mapa">${ICO.casa}</button></div>` : ''}`;
    $('#pudiBtn').onclick = () => { V.sfx('toque'); V.repetir(); $('#pudiBtn').classList.add('salta'); setTimeout(() => $('#pudiBtn')?.classList.remove('salta'), 500); };
    if (con) { $('#oir').onclick = () => V.repetir(); $('#casa').onclick = () => { V.sfx('abrir'); mapa(); }; }
  }

  function confeti(n = 26) {
    const c = document.createElement('div'); c.className = 'confeti';
    const col = ['#ffc107', '#e53935', '#43a047', '#1e88e5', '#d81b60', '#8e24aa'];
    c.innerHTML = Array.from({ length: n }, () => `<i style="left:${Math.random() * 100}%;background:${al(col)};animation-delay:${Math.random() * .25}s;--x:${(Math.random() * 2 - 1) * 60}px"></i>`).join('');
    document.body.appendChild(c); setTimeout(() => c.remove(), 1800);
    document.querySelectorAll('.pudi').forEach(p => { p.classList.add('salta'); setTimeout(() => p.classList.remove('salta'), 600); });
  }

  // contar tocando: cada cosa .contable se marca y Pudi dice el número
  P.addEventListener('click', e => {
    const o = e.target.closest('.contable'); if (!o) return;
    o.classList.toggle('contado');
    const zona = o.closest('.escena, .paso') || P, n = zona.querySelectorAll('.contado').length;
    if (o.classList.contains('contado')) { o.dataset.n = n; V.sfx('cuenta', n); V.decir(String(n), { mostrar: false }); }
    else { let k = 0; zona.querySelectorAll('.contado').forEach(x => x.dataset.n = ++k); V.sfx('toque'); }
  });

  const C = {
    decir: t => V.decir(t), sfx: (n, a) => V.sfx(n, a),
    async tocarPatron(seq, els) {
      for (let i = 0; i < seq.length; i++) { els && els[i] && els[i].classList.add('suena'); V.sfx(seq[i]); await espera(480); els && els[i] && els[i].classList.remove('suena'); }
    }
  };

  /* ---------- aviso cuando el equipo no puede hablar ---------- */
  const ENLACE = 'https://claude.ai/artifact/KhMjQnNLiUj8JP6vMdu4Y3';
  const AYUDA_VOZ = `<p>Pudi no puede hablar en este lugar. Pasa mucho dentro de la app de Claude en Android, porque ahí el teléfono no entrega su voz al juego.</p>
    <p><b>Qué probar:</b></p>
    <ol><li>Abre el juego en el navegador Chrome (con tu cuenta de Claude): <a href="${ENLACE}" target="_blank" rel="noopener">abrir en Chrome</a>.</li>
    <li>Si tampoco se escucha, en el teléfono ve a Ajustes, busca «Texto a voz» o «Salida de texto a voz», elige el motor de Google y el idioma español, y toca «Escuchar un ejemplo».</li>
    <li>Sube el volumen y revisa que el teléfono no esté en silencio.</li></ol>`;
  function avisoVoz() {
    if (document.getElementById('avisoSinVoz') || !S.voz) return;
    const d = document.createElement('div'); d.id = 'avisoSinVoz'; d.className = 'aviso-voz'; d.setAttribute('role', 'status');
    d.innerHTML = `<b>No se escucha la voz de Pudi</b>${AYUDA_VOZ}<button class="btn" id="cerrarAviso">Seguir sin voz</button>`;
    document.body.appendChild(d);
    d.querySelector('#cerrarAviso').onclick = () => d.remove();
  }
  document.addEventListener('pudi-sin-voz', avisoVoz);
  document.addEventListener('pudi-con-voz', () => document.getElementById('avisoSinVoz')?.remove());

  /* ---------- pantallas ---------- */
  function inicio() {
    $('#cabeza').innerHTML = '';
    P.innerHTML = `<section class="inicio">
      <button class="pudi grande" id="pudiIni" aria-label="Escuchar a Pudi">${PUDI}</button>
      <h1>Aventura con Pudi</h1>
      <p class="sub">Matemáticas de 1° básico</p>
      <button class="btn enorme" id="jugar">¡A jugar!</button>
      <details class="adultos"><summary>Para la mamá, el papá o quien acompaña</summary>
        <label>Nombre del niño o niña (Pudi lo dirá)<input id="nombre" maxlength="20" autocomplete="off" value="${esc(S.nombre)}"></label>
        <label class="ck"><input type="checkbox" id="cvoz" ${S.voz ? 'checked' : ''}> Voz de Pudi</label>
        <label class="ck"><input type="checkbox" id="cson" ${S.sonido ? 'checked' : ''}> Sonidos</label>
        <label class="ck"><input type="checkbox" id="clen" ${S.lenta ? 'checked' : ''}> Voz más lenta</label>
        <p>Pudi habla con la voz que trae el celular o el computador, sin costo. Si no se escucha, revisa el volumen y que el teléfono no esté en silencio. Todo lo que dice también aparece escrito en el globo.</p>
        <p>Los contenidos siguen los 20 objetivos de aprendizaje de Matemática de 1° básico (Bases Curriculares, Mineduc), en 10 mundos. En vez de notas hay estrellas: de 1 a 3 por mundo.</p>
        <p id="avisoVoz" class="aviso" hidden>Este equipo no tiene voz en español instalada. Pudi mostrará lo que dice en el globo.</p>
        <button class="btn" id="probarVoz">Probar la voz</button> <button class="btn" id="borrarProg">Borrar estrellas</button>
        <div id="diagVoz" class="diag" aria-live="polite"></div>
      </details>
    </section>`;
    setTimeout(() => { if (window.speechSynthesis && !speechSynthesis.getVoices().some(v => /^es/i.test(v.lang)) && $('#avisoVoz')) $('#avisoVoz').hidden = false; }, 1500);
    $('#nombre').oninput = e => { S.nombre = e.target.value.trim(); guardar(); };
    $('#cvoz').onchange = e => { S.voz = e.target.checked; aplicar(); guardar(); };
    $('#cson').onchange = e => { S.sonido = e.target.checked; aplicar(); guardar(); };
    $('#clen').onchange = e => { S.lenta = e.target.checked; aplicar(); guardar(); };
    $('#probarVoz').onclick = () => {
      V.audio(); const prev = V.activo; V.activo = true;
      V.decir('Hola, soy Pudi. Si me escuchas, la voz funciona.').then(() => { V.activo = prev; });
      setTimeout(() => {
        const i = V.info();
        $('#diagVoz').innerHTML = i.hablo
          ? `<p>La voz está funcionando${i.elegida ? ` (${esc(i.elegida)})` : ''}. Si no se oye, sube el volumen y quita el modo silencio.</p>`
          : `<p>Este lugar ${i.soporte ? `tiene ${i.voces} voces (${i.enEspanol} en español), pero no empezó a hablar` : 'no tiene voz'}.</p>${AYUDA_VOZ}`;
      }, 3600);
    };
    $('#borrarProg').onclick = () => { S.estrellas = {}; guardar(); $('#borrarProg').textContent = 'Listo, sin estrellas'; };
    $('#jugar').onclick = () => { V.audio(); V.sfx('fanfarria'); mapa(true); };
    $('#pudiIni').onclick = () => { V.audio(); V.sfx('toque'); V.decir('¡Hola! Soy Pudi. Esta es la Aventura con Pudi: matemáticas de primero básico. Toca el botón naranjo que dice: ¡A jugar!'); };
  }

  function mapa(saludo = false) {
    cabecera(true); $('#casa').hidden = true;
    const total = Object.values(S.estrellas).reduce((a, b) => a + b, 0);
    P.innerHTML = `<section class="mapa"><p class="total">${ICO.estrella()} <b>${total}</b> de ${M.length * 3} estrellas</p>
      <div class="mundos">${M.map((m, i) => `<button class="mundo" data-i="${i}" style="--c:${m.color}">
        <span class="nro">${i + 1}</span><span class="dib">${m.icono()}</span><span class="nm">${m.nombre}</span>
        <span class="est">${[1, 2, 3].map(k => ICO.estrella(k <= (S.estrellas[m.id] || 0))).join('')}</span></button>`).join('')}</div></section>`;
    P.querySelectorAll('.mundo').forEach(b => b.onclick = () => { V.sfx('abrir'); mundo(+b.dataset.i); });
    const est = total === 1 ? 'Tienes una estrella.' : `Tienes ${total} estrellas.`;
    const lista = `Los mundos son: ${M.map((m, j) => `${j + 1}, ${m.nombre.replace(/\.+$/, "")}`).join('. ')}.`;
    V.decir(saludo ? `¡Hola${nom()}! Soy Pudi, un pudú. ¡Vamos a aprender matemáticas jugando! ${est} ${lista} Toca el mundo que quieras.` : `${est} ${al(['Elige un mundo.', '¿A qué mundo vamos ahora?', '¡Tú eliges! Toca un mundo.'])} ${lista}`);
  }

  function mundo(i) {
    const m = M[i]; cabecera(true);
    P.innerHTML = `<section class="portada" style="--c:${m.color}"><div class="dib grande">${m.icono()}</div><h2>${m.nombre}</h2>
      <div class="dos-grandes"><button class="btn enorme alt" id="apr">${ICO.libro}Aprender</button><button class="btn enorme" id="jug">${ICO.estrella()}Jugar</button></div>
      <p class="oa">${m.oa} · Mineduc</p></section>`;
    $('#apr').onclick = () => { V.sfx('abrir'); aprende(i, 0); };
    $('#jug').onclick = () => { V.sfx('abrir'); juego(i); };
    V.decir(`Mundo ${i + 1}: ${m.nombre}. ${m.intro} ¿Quieres aprender primero, o jugar? Toca el botón amarillo para aprender, o el naranjo para jugar. Para volver a los mundos, toca la casita.`);
  }

  function aprende(i, k) {
    const m = M[i], p = m.aprende[k], ult = k === m.aprende.length - 1; cabecera(true);
    P.innerHTML = `<section class="leccion" style="--c:${m.color}"><div class="puntos">${m.aprende.map((_, j) => `<i class="${j <= k ? 'on' : ''}"></i>`).join('')}</div>
      <div class="tarjeta paso">${p.html()}</div>
      <div class="nav"><button class="btn" id="ant" ${k === 0 ? 'disabled' : ''} aria-label="Anterior">${ICO.ant}</button>
      <button class="btn grande" id="otra">${ICO.oreja} Otra vez</button>
      <button class="btn grande ${ult ? 'alt' : ''}" id="sig">${ult ? '¡A jugar!' : ICO.sig}</button></div></section>`;
    p.init && p.init(P.querySelector('.paso'), C);
    $('#otra').onclick = () => V.decir(p.voz);
    $('#ant').onclick = () => { V.sfx('toque'); aprende(i, k - 1); };
    $('#sig').onclick = () => { V.sfx('abrir'); ult ? juego(i) : aprende(i, k + 1); };
    V.decir(p.voz + (k === 0 ? ' Cuando quieras seguir, toca la flecha. Para escucharme otra vez, toca el botón otra vez.' : ult ? ' Cuando estés listo o lista, toca el botón: ¡A jugar!' : ''));
  }

  function juego(i) {
    const m = M[i];
    const orden = []; while (orden.length < PREGUNTAS) orden.push(...mezcla(m.juego.map((_, j) => j)));
    const R = { i, n: 0, aciertos: 0, orden };
    pregunta(R);
  }

  async function pregunta(R) {
    const m = M[R.i]; cabecera(true);
    let q; try { q = m.juego[R.orden[R.n]](R.n); } catch (e) { console.error(e); q = m.juego[0](R.n); }
    let intento = 0, cerrado = false;
    P.innerHTML = `<section class="juego" style="--c:${m.color}">
      <div class="progreso">${Array.from({ length: PREGUNTAS }, (_, j) => `<i class="${j < R.n ? 'ok' : j === R.n ? 'ahora' : ''}"></i>`).join('')}</div>
      <div class="tarjeta escena">${q.html}</div>
      ${q.escena ? '' : `<div class="opciones n${q.ops.length}">${q.ops.map(o => `<button class="op" data-v="${esc(o.v)}">${o.h}</button>`).join('')}</div>`}
      <div class="nav" id="nav" hidden><button class="btn grande alt" id="sigp">Siguiente ${ICO.sig}</button></div></section>`;
    const tp = P.querySelector('.tocar-patron');
    if (tp) tp.onclick = () => C.tocarPatron(q.patron, P.querySelectorAll('#ps .pz'));
    const avanzar = () => { R.n++; R.n >= PREGUNTAS ? final(R) : pregunta(R); };
    $('#sigp').onclick = () => { V.sfx('abrir'); avanzar(); };

    P.querySelectorAll('.op').forEach(b => b.onclick = async () => {
      if (cerrado || b.disabled) return;
      if (String(b.dataset.v) === String(q.ans)) {
        cerrado = true; b.classList.add('bien'); V.sfx('bien'); confeti();
        if (intento === 0) R.aciertos++;
        P.querySelectorAll('.op').forEach(x => x !== b && (x.disabled = true));
        await V.decir(`${BIEN()} ${q.porque} ${R.n < PREGUNTAS - 1 ? SEGUIR() : ''}`);
        await espera(350); avanzar();
      } else {
        intento++; V.sfx('casi'); b.classList.add('mal'); b.disabled = true;
        if (intento === 1) V.decir(`${ANIMO()} ${q.pista}`);
        else {
          cerrado = true; const ok = [...P.querySelectorAll('.op')].find(x => String(x.dataset.v) === String(q.ans)); ok && ok.classList.add('muestra');
          P.querySelectorAll('.op').forEach(x => x.disabled = true); $('#nav').hidden = false;
          V.decir(`Mira, era esta. ${q.porque} No importa, así aprendemos. ¡La próxima te sale! Toca el botón siguiente para continuar.`);
        }
      }
    });
    await V.decir(`${q.voz} ${leerOpciones(q)}`.trim());
    if (q.patron && !cerrado) { await espera(250); C.tocarPatron(q.patron, P.querySelectorAll('#ps .pz')); }
  }

  async function final(R) {
    const m = M[R.i], a = R.aciertos, e = a >= 6 ? 3 : a >= 4 ? 2 : 1;
    S.estrellas[m.id] = Math.max(S.estrellas[m.id] || 0, e); guardar(); cabecera(true);
    const sig = M[(R.i + 1) % M.length];
    P.innerHTML = `<section class="final" style="--c:${m.color}"><h2>¡Terminaste ${m.nombre}!</h2>
      <div class="ganadas">${[1, 2, 3].map(k => `<span class="gan${k <= e ? ' on' : ''}" style="--d:${k * .45}s">${ICO.estrella(k <= e)}</span>`).join('')}</div>
      <p class="sub">${a} de ${PREGUNTAS} a la primera</p>
      <div class="dos-grandes"><button class="btn enorme alt" id="otra">Jugar otra vez</button><button class="btn enorme" id="sigm">Siguiente: ${sig.nombre}</button></div>
      <button class="btn" id="map">Ver todos los mundos</button></section>`;
    $('#otra').onclick = () => { V.sfx('abrir'); juego(R.i); };
    $('#sigm').onclick = () => { V.sfx('abrir'); mundo((R.i + 1) % M.length); };
    $('#map').onclick = () => { V.sfx('abrir'); mapa(); };
    V.sfx('fanfarria'); confeti(50);
    for (let k = 1; k <= e; k++) setTimeout(() => V.sfx('estrella'), k * 450);
    const msg = e === 3 ? `¡Increíble${nom()}! ¡Ganaste tres estrellas! Eres un as de las matemáticas.` : e === 2 ? `¡Muy bien${nom()}! Ganaste dos estrellas. Si juegas otra vez, puedes ganar la tercera. ¡Tú puedes!` : `¡Ganaste una estrella${nom()}! Cada vez que juegas, aprendes más. ¿Probamos otra vez, o aprendemos con la explicación?`;
    const acerto = a === 1 ? 'Acertaste una pregunta a la primera' : `Acertaste ${a} de ${PREGUNTAS} preguntas a la primera`;
    await espera(1500); V.decir(`¡Terminaste el mundo ${m.nombre}! ${acerto}. ${msg} Puedes tocar: jugar otra vez, ir al siguiente mundo, que es ${sig.nombre}, o ver todos los mundos.`);
  }

  /* ---------- arranque ---------- */
  function iniciar(d) {
    try { const g = JSON.parse(localStorage.getItem('pudi-1basico') || 'null'); if (g) S = { ...S, ...g }; } catch (e) {}
    if (d && d.S) S = { ...S, ...d.S };
    aplicar(); inicio();
  }
  window.claude?.hot?.snapshot?.(() => ({ S }));
  window.claude?.hot?.ready ? window.claude.hot.ready(iniciar) : iniciar(window.claude?.hot?.data ?? {});
}
