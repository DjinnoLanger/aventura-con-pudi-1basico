/* Los 10 mundos de 1° básico (Bases Curriculares Mineduc, OA 1 a 20).
   Cada mundo tiene: explicación hablada con ejemplos para tocar (aprende)
   y preguntas que se crean al azar (juego). */
{
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const al = a => a[Math.floor(Math.random() * a.length)];
  const mezcla = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const { svg, grupo, marco, bloques, serie, balanza, corredor, COLORES, NCOL, F2, F3, REAL, fig, linea, lapiz, mesa, palitos, pictograma, NOM } = window.D;

  const num = v => `<b class="num">${v}</b>`;
  function numOps(ans, min = 0, max = 20, k = 3, pasos = [-2, -1, 1, 2]) {
    const s = new Set([ans]); let g = 0;
    while (s.size < k && g++ < 200) { const d = ans + al(pasos); if (d >= min && d <= max) s.add(d); }
    for (let x = min; s.size < k; x++) s.add(x);
    return mezcla([...s]).map(v => ({ v, h: num(v) }));
  }
  const textoOps = (lista, ans) => mezcla(lista).map(t => ({ v: t, h: `<span class="pal">${t}</span>` }));
  const plural = (k, n) => n === 1 ? NOM[k][0] : NOM[k][1];
  const fem = k => ['manzana', 'estrella', 'pelota', 'flor', 'uva'].includes(k);
  const art = k => ['pez', 'pajaro', 'globo', 'platano'].includes(k) ? 'el' : 'la';
  const cuantos = k => fem(k) ? 'Cuántas' : 'Cuántos';
  const ORD = ['primero', 'segundo', 'tercero', 'cuarto', 'quinto', 'sexto', 'séptimo', 'octavo', 'noveno', 'décimo'];
  const ORDL = ['primer', 'segundo', 'tercer', 'cuarto', 'quinto', 'sexto', 'séptimo', 'octavo', 'noveno', 'décimo'];
  const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const COSAS = ['manzana', 'estrella', 'pez', 'pajaro', 'pelota', 'flor', 'globo'];

  // Tramos del programa: 0 a 5, 6 a 10, 11 a 20 (según la pregunta en que va)
  const tope = i => i < 2 ? 5 : i < 4 ? 10 : 20;

  /* =================== MUNDO 1: CONTAR =================== */
  const contar = {
    id: 'contar', nombre: 'Contar', color: '#e53935', icono: () => grupo(3, 'manzana', { s: 22 }),
    oa: 'OA 1, 3 y 5', intro: '¡Vamos a contar!',
    aprende: [
      { voz: 'Para contar, tocamos cada cosa una sola vez y decimos un número. Toca cada manzana y yo cuento contigo.',
        html: () => grupo(7, 'manzana', { contable: true, s: 54 }) + '<p class="nota">Toca cada manzana</p>' },
      { voz: 'El último número que dices es cuántas cosas hay. Aquí hay siete manzanas. El número siete se escribe así.',
        html: () => grupo(7, 'manzana', { s: 40 }) + `<div class="igual">=</div>${num(7)}` },
      { voz: 'También podemos contar dando saltos. Toca el botón saltar y contamos de dos en dos.',
        html: () => `<div class="recta" id="recta">${Array.from({ length: 21 }, (_, i) => `<span data-n="${i}">${i}</span>`).join('')}</div><button class="btn grande" id="saltar">Saltar</button><div class="selec" id="paso">${[2, 5, 10].map(p => `<button class="chip${p === 2 ? ' on' : ''}" data-p="${p}">de ${p} en ${p}</button>`).join('')}</div>`,
        init(el, C) {
          let p = 2, n = 0;
          const marcar = () => el.querySelectorAll('#recta span').forEach(s => s.classList.toggle('on', +s.dataset.n > 0 && +s.dataset.n <= n && +s.dataset.n % p === 0));
          el.querySelector('#paso').onclick = e => { const b = e.target.closest('[data-p]'); if (!b) return; p = +b.dataset.p; n = 0; el.querySelectorAll('#paso .chip').forEach(c => c.classList.toggle('on', c === b)); marcar(); C.sfx('toque'); C.decir(`Ahora contamos de ${p} en ${p}. Toca saltar.`); };
          el.querySelector('#saltar').onclick = () => {
            n += p; if (n > 20) n = p; marcar(); C.sfx('salto');
            const s = el.querySelector(`#recta [data-n="${n}"]`); s && s.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
            C.decir(String(n));
          };
        } },
      { voz: 'Y a veces no necesitamos contar uno por uno. Mira: aquí hay diez estrellas. Allá hay muchas más. Sin contar, se nota que allá hay más de diez.',
        html: () => `<div class="lado">${marco(10)}<small>10</small></div><div class="lado">${grupo(18, 'estrella', { s: 28, por: 6 })}<small>¿muchas?</small></div>` }
    ],
    juego: [
      i => { const k = al(COSAS), n = r(2, tope(i) + (i > 3 ? 0 : 0)); return {
        voz: `¿${cuantos(k)} ${NOM[k][1]} hay? Toca cada ${NOM[k][0]} para contar.`, html: grupo(n, k, { contable: true, s: n > 10 ? 38 : 50 }),
        ops: numOps(n, 1, 20), ans: n, pista: `Toca cada ${NOM[k][0]} una sola vez y cuenta en voz alta.`, porque: `Hay ${n} ${plural(k, n)}.` }; },
      i => { const n = r(0, tope(i)); return {
        voz: `Toca el número ${n}.`, html: '<div class="oreja-grande">Escucha y toca</div>', ops: numOps(n, 0, 20, 4, [-3, -2, -1, 1, 2, 3, 10, -10]),
        ans: n, pista: `Escucha bien: el número ${n}.`, porque: `Este es el ${n}.` }; },
      i => { const p = al([2, 5, 10]), atras = p === 10 && i > 2 && Math.random() < .5, lim = p === 2 ? 20 : p === 5 ? 50 : 100;
        let ini = p * r(0, lim / p - 4); const seq = Array.from({ length: 4 }, (_, j) => atras ? ini + (3 - j) * p : ini + j * p);
        const hueco = 3, ans = seq[hueco];
        return { voz: `Contamos de ${p} en ${p}${atras ? ' hacia atrás' : ''}: ${seq.slice(0, 3).join(', ')}. ¿Qué número sigue?`, html: serie(seq, hueco),
          ops: numOps(ans, 0, 100, 3, [-p, p, -1, 1]), ans, pista: `Da un salto de ${p}${atras ? ' hacia atrás' : ''} desde el ${seq[2]}.`, porque: `Después del ${seq[2]} viene el ${ans}.` }; },
      () => { const n = al([r(3, 6), r(15, 20)]), mas = n > 10; return {
        voz: 'Sin contar uno por uno: ¿hay más de diez estrellas o menos de diez? Mira los diez del marco para comparar.',
        html: `<div class="lado">${marco(10)}<small>10</small></div><div class="lado nube">${Array.from({ length: n }, () => `<span style="margin:${r(0, 8)}px ${r(0, 8)}px">${svg('estrella', 28)}</span>`).join('')}</div>`,
        ops: [{ v: 'mas', h: '<span class="pal">Más de 10</span>' }, { v: 'menos', h: '<span class="pal">Menos de 10</span>' }],
        ans: mas ? 'mas' : 'menos', pista: 'Compara con el marco: ¿ocupan más espacio o menos que diez?', porque: `Hay ${n} estrellas, ${mas ? 'más' : 'menos'} que diez.` }; }
    ]
  };

  /* =================== MUNDO 2: MÁS Y MENOS =================== */
  const comparar = {
    id: 'comparar', nombre: 'Más y menos', color: '#fb8c00', icono: () => `<span class="mini">3 &lt; 5</span>`, oa: 'OA 3 y 4', intro: '¡Vamos a ver dónde hay más y dónde hay menos!',
    aprende: [
      { voz: 'Para saber dónde hay más, juntamos de a uno, como parejas. Toca el botón hacer parejas.',
        html: () => `<div class="parejas" id="pj"><div class="pfil">${svg('pez', 46).repeat(5)}</div><div class="pfil">${svg('pajaro', 46).repeat(3)}</div></div><button class="btn grande" id="par">Hacer parejas</button>`,
        init(el, C) { el.querySelector('#par').onclick = () => { el.querySelector('#pj').classList.add('unidos'); C.sfx('pop'); C.decir('Mira: a dos peces les faltó pareja. Entonces hay más peces que pájaros. Cinco es mayor que tres.'); }; } },
      { voz: 'Con los números pasa lo mismo. Mientras más adelante está un número cuando contamos, es mayor. Toca dos números y te digo cuál es mayor.',
        html: () => `<div class="recta chica" id="rc">${Array.from({ length: 21 }, (_, i) => `<button data-n="${i}">${i}</button>`).join('')}</div><p class="nota" id="cmp">Toca un número</p>`,
        init(el, C) { let a = null; el.querySelector('#rc').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; C.sfx('toque');
          const n = +b.dataset.n; if (a === null) { a = n; el.querySelectorAll('#rc button').forEach(x => x.classList.toggle('on', x === b)); C.decir(`${n}. Ahora toca otro.`); el.querySelector('#cmp').textContent = `${n} y ...`; }
          else { const m = Math.max(a, n), t = a === n ? `${a} y ${n} son iguales.` : `${m} es mayor que ${Math.min(a, n)}.`; b.classList.add('on'); el.querySelector('#cmp').textContent = t; C.decir(t); a = null; } }; } }
    ],
    juego: [
      i => { const k = al(COSAS); let a = r(1, tope(i) > 5 ? 9 : 6), b; do b = r(1, tope(i) > 5 ? 9 : 6); while (b === a); const mas = Math.random() < .6;
        const ans = mas ? (a > b ? 'A' : 'B') : (a < b ? 'A' : 'B');
        return { voz: `¿Dónde hay ${mas ? 'más' : 'menos'} ${NOM[k][1]}? Toca el grupo.`, escena: true,
          html: `<div class="dos"><button class="op caja-op" data-v="A">${grupo(a, k, { s: 34 })}</button><button class="op caja-op" data-v="B">${grupo(b, k, { s: 34 })}</button></div>`,
          ans, pista: 'Cuenta cada grupo, o haz parejas con el dedo.', porque: `Un grupo tiene ${a} y el otro ${b}.` }; },
      i => { const t = tope(i); let a = r(0, t), b; do b = r(0, t); while (b === a); const mayor = Math.random() < .55;
        return { voz: `¿Cuál número es ${mayor ? 'mayor' : 'menor'}: ${a} o ${b}?`, html: `<div class="frase">¿Cuál es ${mayor ? 'mayor' : 'menor'}?</div>`,
          ops: mezcla([a, b]).map(v => ({ v, h: num(v) })), ans: mayor ? Math.max(a, b) : Math.min(a, b), pista: 'Piensa cuál viene después cuando cuentas.', porque: `${Math.max(a, b)} es mayor que ${Math.min(a, b)}.` }; },
      () => { const n = r(1, 19); return { voz: `¿Qué número va entre el ${n - 1} y el ${n + 1}?`, html: serie([n - 1, n, n + 1], 1),
          ops: numOps(n, 0, 20, 3, [-2, 2, -1, 1]), ans: n, pista: `Cuenta: ${n - 1}, ... , ${n + 1}.`, porque: `${n - 1}, ${n}, ${n + 1}.` }; },
      i => { const s = new Set(); while (s.size < 3) s.add(r(0, tope(i) < 10 ? 10 : 20)); const L = [...s], peq = Math.random() < .5;
        return { voz: `¿Cuál es el número más ${peq ? 'pequeño' : 'grande'}?`, html: `<div class="frase">¿El más ${peq ? 'pequeño' : 'grande'}?</div>`,
          ops: L.map(v => ({ v, h: num(v) })), ans: peq ? Math.min(...L) : Math.max(...L), pista: 'Ordénalos en tu cabeza como cuando cuentas.', porque: `De menor a mayor: ${L.slice().sort((a, b) => a - b).join(', ')}.` }; }
    ]
  };

  /* =================== MUNDO 3: PRIMERO, SEGUNDO... =================== */
  const fila = (n, marca = -1, ops = false) => `<div class="carrera"><span class="meta">META</span>${Array.from({ length: n }, (_, i) => ops
    ? `<button class="op corr" data-v="${i}" aria-label="corredor ${NCOL[i]}">${corredor(COLORES[i], i === marca)}</button>`
    : `<span class="corr" data-i="${i}">${corredor(COLORES[i], i === marca)}</span>`).join('')}</div>`;
  const orden = {
    id: 'orden', nombre: 'Primero, segundo...', color: '#8e24aa', icono: () => `<span class="mini">1° 2° 3°</span>`, oa: 'OA 2', intro: '¡Vamos a una carrera!',
    aprende: [
      { voz: 'En una carrera, el que está más cerca de la meta va primero. Luego viene el segundo, el tercero, y así. La meta está a la izquierda, donde está la bandera a cuadros. Toca a cada corredor y te digo su lugar.',
        html: () => fila(6) + '<p class="nota">La meta está a la izquierda</p>',
        init(el, C) { el.querySelectorAll('.corr').forEach(c => c.onclick = () => { const i = +c.dataset.i; c.classList.add('on'); C.sfx('cuenta', i); C.decir(`${ORD[i]}. Se escribe ${i + 1} con una bolita arriba.`); }); } },
      { voz: 'Los lugares llegan hasta el décimo: primero, segundo, tercero, cuarto, quinto, sexto, séptimo, octavo, noveno y décimo.',
        html: () => `<div class="ords">${ORD.map((o, i) => `<span><b>${i + 1}°</b>${o}</span>`).join('')}</div>` }
    ],
    juego: [
      i => { const n = i < 3 ? 5 : r(7, 10), k = r(0, n - 1); return { voz: `Toca al corredor que va en ${ORDL[k]} lugar.`, escena: true, html: fila(n, -1, true),
        ans: k, pista: 'Empieza a contar desde la meta: primero, segundo...', porque: `Desde la meta: ${ORD.slice(0, k + 1).join(', ')}.` }; },
      i => { const n = i < 3 ? 5 : r(7, 10), k = r(0, n - 1), cand = mezcla([...new Set([k, Math.max(0, k - 1), Math.min(n - 1, k + 1), r(0, n - 1)])]).slice(0, 3);
        if (!cand.includes(k)) cand[0] = k;
        return { voz: '¿En qué lugar va el corredor que tiene la estrella?', html: fila(n, k),
          ops: mezcla(cand).map(v => ({ v, h: `<span class="pal"><b>${v + 1}°</b> ${ORD[v]}</span>` })), ans: k, pista: 'Cuenta desde la meta hasta la estrella.', porque: `Va en ${ORDL[k]} lugar.` }; }
    ]
  };

  /* =================== MUNDO 4: DECENAS Y UNIDADES =================== */
  const decenas = {
    id: 'decenas', nombre: 'Decenas', color: '#1e88e5', icono: () => `<span class="mini">10</span>`, oa: 'OA 6 y 8', intro: '¡Vamos a armar decenas!',
    aprende: [
      { voz: 'Este es un marco de diez. Toca el botón más para poner fichas. Cuando se llena, tenemos una decena.',
        html: () => `<div id="armar"></div><div class="fila-btn"><button class="btn grande" id="mas">Más +</button><button class="btn" id="borrar">Empezar</button></div>`,
        init(el, C) { let n = 0; const dib = () => { const d = Math.floor(n / 10), u = n % 10;
            el.querySelector('#armar').innerHTML = `<div class="armado">${Array.from({ length: d }, () => `<span class="barra">${'<i></i>'.repeat(10)}</span>`).join('')}${marco(u)}</div><p class="grande-num">${n}${n >= 10 ? ` = ${d} decena${d > 1 ? 's' : ''} y ${u} unidad${u === 1 ? '' : 'es'}` : ''}</p>`; };
          dib();
          el.querySelector('#mas').onclick = () => { if (n >= 20) { C.decir('¡Llegamos a veinte! Son dos decenas.'); return; } n++; dib();
            if (n % 10 === 0) { C.sfx('decena'); C.decir(n === 10 ? '¡Diez! Se llenó el marco. Eso es una decena.' : '¡Veinte! Son dos decenas.'); }
            else { C.sfx('cuenta', n); C.decir(n > 10 ? `${n}. Una decena y ${n - 10}.` : String(n)); } };
          el.querySelector('#borrar').onclick = () => { n = 0; dib(); C.sfx('toque'); C.decir('Empecemos de nuevo.'); }; } },
      { voz: 'Un número como el catorce tiene una decena, que es un grupo de diez, y cuatro unidades sueltas. Diez y cuatro son catorce.',
        html: () => bloques(1, 4) + `<p class="grande-num">10 + 4 = 14</p>` },
      { voz: 'También podemos separar un número en dos partes. Siete es cinco rojas y dos azules. Toca el marco para ver otra forma de armar el siete.',
        html: () => `<button class="sin-borde" id="mk">${marco(5, 2)}</button><p class="grande-num" id="mt">7 = 5 + 2</p>`,
        init(el, C) { let a = 5; el.querySelector('#mk').onclick = () => { a = (a + 1) % 8; el.querySelector('#mk').innerHTML = marco(a, 7 - a); el.querySelector('#mt').textContent = `7 = ${a} + ${7 - a}`; C.sfx('pop'); C.decir(`Siete es ${a} y ${7 - a}.`); }; } }
    ],
    juego: [
      i => { const u = r(0, 9), d = i < 2 ? 0 : 1, n = d * 10 + u; return { voz: '¿Qué número formaron los bloques? Cada barra larga vale diez.', html: d ? bloques(1, u) : marco(u),
        ops: numOps(n, 0, 20, 3, [-10, 10, -1, 1, 2]), ans: n, pista: d ? 'La barra vale diez. Sigue contando los cubitos: once, doce...' : 'Cuenta las fichas del marco.', porque: d ? `10 y ${u} son ${n}.` : `Hay ${n}.` }; },
      () => { const n = r(5, 10), a = r(1, n - 1), b = n - a; return { voz: `El ${n} está armado con ${a} fichas rojas y algunas azules. ¿Cuántas azules hay?`, html: marco(a, b) + `<p class="grande-num">${n} = ${a} + ?</p>`,
        ops: numOps(b, 0, 10), ans: b, pista: 'Cuenta solo las fichas azules.', porque: `${n} es ${a} y ${b}.` }; },
      () => { const n = r(1, 9); return { voz: `En el marco hay ${n} fichas. ¿Cuántas faltan para llegar a diez?`, html: marco(n),
        ops: numOps(10 - n, 0, 10), ans: 10 - n, pista: 'Cuenta las casillas vacías.', porque: `${n} y ${10 - n} son 10.` }; },
      () => { const u = r(1, 9), n = 10 + u, cand = [[u, 1], [1, u + 1], [1, u - 1], [2, u]].filter(([d, x]) => x <= 9 && x >= 0 && !(d === 1 && x === u)), malas = mezcla(cand.filter((c, j) => cand.findIndex(z => z[0] === c[0] && z[1] === c[1]) === j)).slice(0, 2);
        const op = ([d, x]) => ({ v: `${d}-${x}`, h: `<span class="pal">${d} decena${d > 1 ? 's' : ''} y ${x} unidad${x === 1 ? '' : 'es'}</span>` });
        return { voz: `¿Cuántas decenas y unidades tiene el ${n}?`, html: `<p class="grande-num">${n}</p>`, ops: mezcla([op([1, u]), op(malas[0]), op(malas[1])]),
          ans: `1-${u}`, pista: `${n} es diez y ${u} más.`, porque: `${n} tiene 1 decena y ${u} unidad${u === 1 ? '' : 'es'}.` }; }
    ]
  };

  /* =================== MUNDO 5: SUMAR =================== */
  const sumaPar = i => { const t = tope(i); const a = r(1, Math.max(1, t - 1)); const b = r(1, Math.max(1, Math.min(t - a, 9))); return [a, b]; };
  const sumar = {
    id: 'sumar', nombre: 'Sumar', color: '#43a047', icono: () => `<span class="mini">2 + 3</span>`, oa: 'OA 7, 9 y 10', intro: '¡Vamos a sumar, que es juntar!',
    aprende: [
      { voz: 'Sumar es juntar. Aquí hay tres peces y llegan dos más. Toca juntar.',
        html: () => `<div class="juntar" id="jt"><div>${grupo(3, 'pez', { s: 46 })}</div><b class="signo">+</b><div>${grupo(2, 'pez', { s: 46 })}</div></div><button class="btn grande" id="jb">Juntar</button><p class="grande-num" id="jr">3 + 2 = ?</p>`,
        init(el, C) { el.querySelector('#jb').onclick = () => { el.querySelector('#jt').classList.add('unidos'); C.sfx('pop'); el.querySelector('#jr').textContent = '3 + 2 = 5'; C.decir('Contamos todos: uno, dos, tres, cuatro, cinco. Tres más dos es igual a cinco.'); }; } },
      { voz: 'Un truco: empieza en el número más grande y cuenta hacia adelante. Para seis más tres, dices seis, y sigues: siete, ocho, nueve. Toca los dedos para seguir contando.',
        html: () => `<div class="contar-desde"><span class="caja">6</span><b class="signo">+</b>${[1, 2, 3].map(j => `<button class="dedo" data-j="${j}">${svg('palma', 48)}</button>`).join('')}</div><p class="grande-num" id="cd">6 + 3 = ?</p>`,
        init(el, C) { let k = 0; el.querySelectorAll('.dedo').forEach(b => b.onclick = () => { if (b.classList.contains('on')) return; b.classList.add('on'); k++; C.sfx('cuenta', 6 + k); C.decir(String(6 + k)); if (k === 3) { el.querySelector('#cd').textContent = '6 + 3 = 9'; setTimeout(() => C.decir('¡Seis más tres es nueve!'), 900); } }); } },
      { voz: 'Otro truco son los dobles: un número más el mismo número. Cuatro más cuatro es ocho, como las patas de dos perros. Toca un número para ver su doble.',
        html: () => `<div class="selec" id="db">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<button class="chip" data-n="${n}">${n}</button>`).join('')}</div><div id="dv"></div>`,
        init(el, C) { el.querySelector('#db').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; const n = +b.dataset.n; el.querySelectorAll('#db .chip').forEach(c => c.classList.toggle('on', c === b));
          el.querySelector('#dv').innerHTML = `<div class="espejo"><div>${grupo(n, 'flor', { s: 30 })}</div><div>${grupo(n, 'flor', { s: 30 })}</div></div><p class="grande-num">${n} + ${n} = ${n * 2}</p>`; C.sfx('pop'); C.decir(`${n} más ${n} es ${n * 2}.`); }; } },
      { voz: 'Y para llegar a diez, mira cuántas casillas vacías quedan en el marco. Siete más tres es diez.',
        html: () => marco(7, 3) + '<p class="grande-num">7 + 3 = 10</p>' }
    ],
    juego: [
      i => { const [a, b] = sumaPar(i), k = al(COSAS); return { voz: `Hay ${a} ${plural(k, a)} y llegan ${b} más. ¿${cuantos(k)} hay en total?`,
        html: `<div class="juntar"><div>${grupo(a, k, { s: 36, contable: true })}</div><b class="signo">+</b><div>${grupo(b, k, { s: 36, contable: true })}</div></div><p class="grande-num">${a} + ${b} = ?</p>`,
        ops: numOps(a + b, 0, 20), ans: a + b, pista: `Empieza en ${Math.max(a, b)} y cuenta ${Math.min(a, b)} más.`, porque: `${a} más ${b} es ${a + b}.` }; },
      i => { const a = r(1, i < 3 ? 5 : 10); return { voz: `¿Cuánto es ${a} más ${a}? Es un doble.`, html: `<div class="espejo"><div>${grupo(a, 'flor', { s: 28 })}</div><div>${grupo(a, 'flor', { s: 28 })}</div></div><p class="grande-num">${a} + ${a} = ?</p>`,
        ops: numOps(2 * a, 0, 20), ans: 2 * a, pista: 'Cuenta todas las flores, de los dos lados.', porque: `${a} más ${a} es ${2 * a}.` }; },
      i => { const a = r(5, i < 3 ? 8 : 15), b = r(1, 4); return { voz: `Empieza en ${a} y cuenta ${b} más. ¿A qué número llegas?`,
        html: `<div class="contar-desde"><span class="caja">${a}</span><b class="signo">+</b>${grupo(b, 'estrella', { s: 40, contable: true })}</div><p class="grande-num">${a} + ${b} = ?</p>`,
        ops: numOps(a + b, 0, 20), ans: a + b, pista: `Di ${a} y sigue contando con cada estrella.`, porque: `${a}, ${Array.from({ length: b }, (_, j) => a + j + 1).join(', ')}.` }; },
      () => { const a = r(1, 9); return { voz: `Hay ${a} fichas. ¿Cuántas más necesitas para llegar a diez?`, html: marco(a) + `<p class="grande-num">${a} + ? = 10</p>`,
        ops: numOps(10 - a, 0, 10), ans: 10 - a, pista: 'Cuenta las casillas vacías del marco.', porque: `${a} más ${10 - a} es 10.` }; },
      i => { const [a, b] = sumaPar(i), quien = al(['Sofía', 'Mateo', 'Isidora', 'Benjamín', 'Agustina', 'Tomás']); return {
        voz: `${quien} tenía ${a} globos y le regalaron ${b}. ¿Cuántos globos tiene ahora?`,
        html: `<div class="juntar"><div>${grupo(a, 'globo', { s: 34 })}</div><b class="signo">+</b><div>${grupo(b, 'globo', { s: 34 })}</div></div>`,
        ops: numOps(a + b, 0, 20), ans: a + b, pista: 'Si le regalan, tiene más. Junta los globos.', porque: `${a} más ${b} es ${a + b}.` }; }
    ]
  };

  /* =================== MUNDO 6: RESTAR =================== */
  const restaPar = i => { const t = tope(i); const a = r(2, Math.max(3, t)); const b = r(1, Math.min(a - 1, 9)); return [a, b]; };
  const restar = {
    id: 'restar', nombre: 'Restar', color: '#00897b', icono: () => `<span class="mini">5 − 2</span>`, oa: 'OA 7, 9 y 10', intro: '¡Vamos a restar, que es quitar!',
    aprende: [
      { voz: 'Restar es quitar. Aquí hay seis pájaros. Toca algunos pájaros para que se vuelen, y yo te digo cuántos quedan.',
        html: () => `<div class="vuelo" id="vl">${Array.from({ length: 6 }, () => `<button class="ave">${svg('pajaro', 54)}</button>`).join('')}</div><p class="grande-num" id="vr">6 − 0 = 6</p>`,
        init(el, C) { let ido = 0; el.querySelectorAll('.ave').forEach(b => b.onclick = () => { if (b.classList.contains('vuela')) return; b.classList.add('vuela'); ido++; C.sfx('vuela');
          el.querySelector('#vr').textContent = `6 − ${ido} = ${6 - ido}`; C.decir(`Se voló ${ido === 1 ? 'uno' : ido}. Quedan ${6 - ido}.`); }); } },
      { voz: 'Otro truco: contar hacia atrás. Para nueve menos tres, dices nueve, y luego tres pasos atrás: ocho, siete, seis. Toca el botón atrás.',
        html: () => `<div class="recta" id="ra">${Array.from({ length: 11 }, (_, i) => `<span data-n="${i}" class="${i === 9 ? 'on' : ''}">${i}</span>`).join('')}</div><button class="btn grande" id="atr">Atrás</button><p class="grande-num" id="ar">9 − 3 = ?</p>`,
        init(el, C) { let n = 9; el.querySelector('#atr').onclick = () => { if (n <= 6) { C.decir('¡Llegamos! Nueve menos tres es seis.'); return; } n--; C.sfx('salto');
          el.querySelectorAll('#ra span').forEach(s => s.classList.toggle('on', +s.dataset.n === n)); C.decir(String(n)); if (n === 6) { el.querySelector('#ar').textContent = '9 − 3 = 6'; setTimeout(() => C.decir('¡Nueve menos tres es seis!'), 700); } }; } },
      { voz: 'Sumar y restar son operaciones inversas: una deshace lo que hace la otra. Si cuatro más tres es siete, entonces siete menos tres vuelve a cuatro. Toca las flechas.',
        html: () => `<div class="inversa"><button class="btn" id="iv1">4 + 3 →</button><span class="grande-num" id="ivn">4</span><button class="btn" id="iv2">← 7 − 3</button></div><div id="ivg">${grupo(4, 'manzana', { s: 36 })}</div>`,
        init(el, C) { const p = n => { el.querySelector('#ivn').textContent = n; el.querySelector('#ivg').innerHTML = grupo(n, 'manzana', { s: 36 }); };
          el.querySelector('#iv1').onclick = () => { p(7); C.sfx('pop'); C.decir('Cuatro más tres es siete.'); };
          el.querySelector('#iv2').onclick = () => { p(4); C.sfx('cae'); C.decir('Siete menos tres vuelve a cuatro.'); }; } }
    ],
    juego: [
      i => { const [a, b] = restaPar(i); return { voz: `Había ${a} pájaros y se volaron ${b}. ¿Cuántos quedan?`, html: grupo(a, 'pajaro', { s: 38, fuera: b }) + `<p class="grande-num">${a} − ${b} = ?</p>`,
        ops: numOps(a - b, 0, 20), ans: a - b, pista: 'Cuenta solo los pájaros que no se volaron.', porque: `${a} menos ${b} es ${a - b}.` }; },
      i => { const [a, b] = restaPar(i); return { voz: `¿Cuánto es ${a} menos ${b}? Cuenta hacia atrás desde ${a}.`, html: `<p class="grande-num">${a} − ${b} = ?</p>`,
        ops: numOps(a - b, 0, 20), ans: a - b, pista: `Di ${a} y da ${b} pasos hacia atrás.`, porque: `${a}, ${Array.from({ length: b }, (_, j) => a - j - 1).join(', ')}.` }; },
      i => { const t = tope(i), a = r(1, Math.max(1, t - 2)), b = r(1, Math.max(1, Math.min(9, t - a))), c = a + b; return {
        voz: `Si ${a} más ${b} es ${c}, ¿cuánto es ${c} menos ${b}?`, html: `<p class="grande-num">${a} + ${b} = ${c}</p><p class="grande-num">${c} − ${b} = ?</p>`,
        ops: numOps(a, 0, 20), ans: a, pista: 'Restar deshace la suma. Vuelve al número del principio.', porque: `${c} menos ${b} vuelve a ${a}.` }; },
      i => { const [a, b] = restaPar(i), quien = al(['Florencia', 'Vicente', 'Josefa', 'Martín', 'Emilia', 'Joaquín']); return {
        voz: `${quien} tenía ${a} galletas y se comió ${b}. ¿Cuántas galletas le quedan?`, html: grupo(a, 'galleta', { s: 38, fuera: b }),
        ops: numOps(a - b, 0, 20), ans: a - b, pista: 'Si se comió algunas, le quedan menos.', porque: `${a} menos ${b} es ${a - b}.` }; }
    ]
  };

  /* =================== MUNDO 7: PATRONES Y BALANZA =================== */
  const FIGS = ['circulo', 'cuadrado', 'triangulo'];
  const SON = { tambor: 'tambor', palma: 'aplauso', campana: 'campana' };
  const patrones = {
    id: 'patrones', nombre: 'Patrones', color: '#d81b60', icono: () => fig(F2, 'circulo', 18) + fig(F2, 'cuadrado', 18) + fig(F2, 'circulo', 18), oa: 'OA 11 y 12', intro: '¡Vamos a descubrir patrones!',
    aprende: [
      { voz: 'Un patrón es algo que se repite. Escucha: tambor, aplauso, tambor, aplauso. Toca escuchar, y después toca los instrumentos para crear tu propio patrón.',
        html: () => `<div class="patron" id="pt">${['tambor', 'palma', 'tambor', 'palma'].map(k => `<span class="pz">${svg(k, 50)}</span>`).join('')}</div><button class="btn grande" id="esc">Escuchar</button><div class="fila-btn" id="ins">${['tambor', 'palma', 'campana'].map(k => `<button class="btn ins" data-k="${k}">${svg(k, 44)}</button>`).join('')}</div><div class="patron chico" id="mio"></div>`,
        init(el, C) { el.querySelector('#esc').onclick = () => C.tocarPatron(['tambor', 'palma', 'tambor', 'palma'], el.querySelectorAll('#pt .pz'));
          el.querySelector('#ins').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; C.sfx(b.dataset.k); const m = el.querySelector('#mio'); if (m.children.length >= 8) m.innerHTML = ''; m.insertAdjacentHTML('beforeend', `<span class="pz">${svg(b.dataset.k, 34)}</span>`); }; } },
      { voz: 'Los números también hacen patrones. Dos, cuatro, seis, ocho: van subiendo de dos en dos. Diez, nueve, ocho: van bajando de uno en uno.',
        html: () => serie([2, 4, 6, 8], -1) + serie([10, 9, 8, 7], -1) },
      { voz: 'Una balanza está en equilibrio cuando los dos lados pesan lo mismo. Toca los botones para poner bloques y mira cómo se mueve.',
        html: () => `<div id="bz"></div><div class="fila-btn"><button class="btn" id="bi">+1 izquierda</button><button class="btn" id="bd">+1 derecha</button><button class="btn" id="b0">Vaciar</button></div>`,
        init(el, C) { let a = 3, b = 2; const dib = () => { const ang = Math.max(-14, Math.min(14, (b - a) * 5)); el.querySelector('#bz').innerHTML = balanza(a, b, ang) + `<p class="grande-num">${a} ${a === b ? '=' : '≠'} ${b}</p>`; }; dib();
          const dec = () => C.decir(a === b ? `¡Equilibrio! ${a} es igual a ${b}.` : `No está en equilibrio. Pesa más el lado con ${Math.max(a, b)}.`);
          el.querySelector('#bi').onclick = () => { if (a < 10) a++; C.sfx('cae'); dib(); dec(); };
          el.querySelector('#bd').onclick = () => { if (b < 10) b++; C.sfx('cae'); dib(); dec(); };
          el.querySelector('#b0').onclick = () => { a = 0; b = 0; C.sfx('toque'); dib(); C.decir('Vacía. Pon bloques en cada lado.'); }; } }
    ],
    juego: [
      () => { const base = al([['A', 'B'], ['A', 'A', 'B'], ['A', 'B', 'C'], ['A', 'B', 'B']]), f = mezcla(FIGS), m = { A: f[0], B: f[1], C: f[2] };
        const largo = base.length * 2 + 1, seq = Array.from({ length: largo }, (_, j) => m[base[j % base.length]]), ans = seq[largo - 1];
        const nomb = { circulo: 'círculo', cuadrado: 'cuadrado', triangulo: 'triángulo' };
        return { voz: '¿Qué figura sigue en el patrón?', html: `<div class="patron">${seq.slice(0, -1).map(k => `<span class="pz">${fig(F2, k, 40)}</span>`).join('')}<span class="pz hueco">?</span></div>`,
          ops: FIGS.map(k => ({ v: k, h: fig(F2, k, 52), voz: nomb[k] })), ans, pista: 'Di el patrón en voz alta y busca qué se repite.', porque: `El patrón repite ${base.map(x => nomb[m[x]]).join(', ')}.` }; },
      () => { const t = al(['sube1', 'sube2', 'baja1', 'sube5']); let ini, p;
        if (t === 'sube1') { p = 1; ini = r(0, 15); } else if (t === 'sube2') { p = 2; ini = 2 * r(0, 6); } else if (t === 'baja1') { p = -1; ini = r(5, 20); } else { p = 5; ini = 0; }
        const seq = Array.from({ length: 4 }, (_, j) => ini + j * p), ans = seq[3];
        return { voz: `${seq.slice(0, 3).join(', ')}... ¿Qué número sigue?`, html: serie(seq, 3), ops: numOps(ans, 0, 20, 3, [-p, p, 2 * p]), ans,
          pista: `Mira cuánto ${p > 0 ? 'sube' : 'baja'} cada vez.`, porque: `${p > 0 ? 'Sube' : 'Baja'} de ${Math.abs(p)} en ${Math.abs(p)}.` }; },
      () => { const base = al([['tambor', 'palma'], ['tambor', 'tambor', 'palma'], ['campana', 'palma'], ['tambor', 'palma', 'campana']]);
        const largo = base.length * 2 + 1, seq = Array.from({ length: largo }, (_, j) => base[j % base.length]), ans = seq[largo - 1];
        return { voz: 'Escucha el patrón de sonidos. ¿Qué sonido sigue?', patron: seq.slice(0, -1),
          html: `<div class="patron" id="ps">${seq.slice(0, -1).map(k => `<span class="pz">${svg(k, 40)}</span>`).join('')}<span class="pz hueco">?</span></div><button class="btn grande tocar-patron">Escuchar otra vez</button>`,
          ops: [...new Set(['tambor', 'palma', 'campana'])].map(k => ({ v: k, h: svg(k, 52), voz: SON[k] })), ans, pista: 'Escucha otra vez y repite el patrón con tus manos.', porque: `El patrón es ${base.map(k => SON[k]).join(', ')}.` }; },
      i => { const t = i < 3 ? 10 : 20, a = r(1, t / 2), b = r(1, t / 2); return { voz: `La balanza está en equilibrio. A la izquierda hay ${a} más ${b}. ¿Qué número hay a la derecha?`,
        html: balanza(`${a}+${b}`, '?', 0) + `<p class="grande-num">${a} + ${b} = ?</p>`, ops: numOps(a + b, 0, 20), ans: a + b, pista: 'En equilibrio, los dos lados valen lo mismo.', porque: `${a} más ${b} es ${a + b}, igual que el otro lado.` }; }
    ]
  };

  /* =================== MUNDO 8: FIGURAS Y POSICIÓN =================== */
  const N2 = { circulo: 'círculo', cuadrado: 'cuadrado', triangulo: 'triángulo', rectangulo: 'rectángulo' };
  const N3 = { cubo: 'cubo', esfera: 'esfera', cilindro: 'cilindro', cono: 'cono' };
  const R3 = { dado: ['dado', 'cubo'], pelota: ['pelota', 'esfera'], lata: ['lata de jugo', 'cilindro'], gorro: ['gorro de cumpleaños', 'cono'] };
  const figuras = {
    id: 'figuras', nombre: 'Figuras', color: '#3949ab', icono: () => fig(F2, 'triangulo', 22) + fig(F3, 'cubo', 22), oa: 'OA 13, 14 y 15', intro: '¡Vamos a jugar con figuras!',
    aprende: [
      { voz: 'Estas son figuras planas, como dibujos en un papel. Toca cada una y te digo su nombre.',
        html: () => `<div class="figs">${Object.keys(F2).map(k => `<button class="fg" data-k="${k}">${fig(F2, k, 70)}</button>`).join('')}</div>`,
        init(el, C) { const dic = { circulo: 'Círculo. Es redondo, sin puntas.', cuadrado: 'Cuadrado. Tiene cuatro lados iguales.', triangulo: 'Triángulo. Tiene tres lados y tres puntas.', rectangulo: 'Rectángulo. Tiene cuatro lados: dos largos y dos cortos.' };
          el.querySelectorAll('.fg').forEach(b => b.onclick = () => { C.sfx('pop'); C.decir(dic[b.dataset.k]); }); } },
      { voz: 'Y estas son figuras con volumen, que puedes tomar con la mano. Toca cada cosa para saber a qué figura se parece.',
        html: () => `<div class="figs">${Object.keys(R3).map(k => `<button class="fg" data-k="${k}">${fig(REAL, k, 60)}${fig(F3, R3[k][1], 40)}</button>`).join('')}</div>`,
        init(el, C) { el.querySelectorAll('.fg').forEach(b => b.onclick = () => { const [o, f] = R3[b.dataset.k]; C.sfx('pop'); C.decir(`${o === 'dado' || o.startsWith('gorro') ? 'El' : 'La'} ${o} tiene forma de ${f}.`); }); } },
      { voz: 'Las líneas pueden ser rectas, como un palo, o curvas, como una ola. Toca cada línea.',
        html: () => `<div class="figs"><button class="fg" data-k="recta">${linea('recta')}</button><button class="fg" data-k="curva">${linea('curva')}</button></div>`,
        init(el, C) { el.querySelectorAll('.fg').forEach(b => b.onclick = () => { C.sfx('toque'); C.decir(b.dataset.k === 'recta' ? 'Línea recta. Va derechito, sin doblarse.' : 'Línea curva. Se dobla como una ola.'); }); } },
      { voz: 'Izquierda y derecha. Mira la pantalla: toca un lado y te digo cuál es. Arriba de la mesa hay una manzana, y abajo de la mesa hay una pelota.',
        html: () => `<div class="lados"><button class="btn" data-l="izq">Este lado</button><button class="btn" data-l="der">Este lado</button></div>` + mesa('manzana', 'pelota'),
        init(el, C) { el.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { C.sfx('toque'); C.decir(b.dataset.l === 'izq' ? 'Este lado es la izquierda.' : 'Este lado es la derecha.'); }); } }
    ],
    juego: [
      () => { const k = al(Object.keys(F2)); return { voz: `Toca el ${N2[k]}.`, escena: true,
        html: `<div class="figs">${mezcla(Object.keys(F2)).map(x => `<button class="op fg" data-v="${x}">${fig(F2, x, 70)}</button>`).join('')}</div>`, ans: k,
        pista: { circulo: 'El círculo es redondo.', cuadrado: 'El cuadrado tiene cuatro lados iguales.', triangulo: 'El triángulo tiene tres puntas.', rectangulo: 'El rectángulo es largo, con cuatro lados.' }[k], porque: `Este es el ${N2[k]}.` }; },
      () => { const k = al(Object.keys(R3)), [o, f] = R3[k]; return { voz: `¿A qué figura se parece ${['dado', 'gorro de cumpleaños'].includes(o) ? 'el' : 'la'} ${o}?`, html: fig(REAL, k, 110),
        ops: mezcla(Object.keys(F3)).map(x => ({ v: x, h: `${fig(F3, x, 50)}<small>${N3[x]}</small>`, voz: N3[x] })), ans: f,
        pista: '¿Rueda? ¿Tiene puntas? ¿Tiene caras planas?', porque: `Tiene forma de ${f}.` }; },
      () => { const t = al(['recta', 'curva']), otro = t === 'recta' ? 'curva' : 'recta', v = r(0, 2);
        return { voz: `Toca la línea ${t}.`, escena: true, html: `<div class="figs">${mezcla([[t, v], [otro, v + 1], [otro, v + 2]]).map(([x, w]) => `<button class="op fg" data-v="${x}">${linea(x, w)}</button>`).join('')}</div>`,
          ans: t, pista: t === 'recta' ? 'La recta no se dobla.' : 'La curva se dobla como ola.', porque: `Esa es la línea ${t}.` }; },
      () => { const [a, m, b] = mezcla(COSAS).slice(0, 3), der = Math.random() < .5, ans = der ? b : a;
        return { voz: `¿Qué está a la ${der ? 'derecha' : 'izquierda'} ${art(m) === 'el' ? 'del' : 'de la'} ${NOM[m][0]}?`, escena: true,
          html: `<div class="fila-pos">${[a, m, b].map(k => `<button class="op" data-v="${k}">${svg(k, 64)}</button>`).join('')}</div><div class="lados mini-lados"><span>izquierda</span><span>derecha</span></div>`,
          ans, pista: `Mira las palabras de abajo: izquierda y derecha.`, porque: `A la ${der ? 'derecha' : 'izquierda'} está ${art(ans)} ${NOM[ans][0]}.` }; },
      () => { const [a, b] = mezcla(COSAS).slice(0, 2), arriba = Math.random() < .5, ans = arriba ? a : b;
        return { voz: `¿Qué está ${arriba ? 'arriba' : 'abajo'} de la mesa?`, html: mesa(a, b), ops: mezcla([a, b]).map(k => ({ v: k, h: svg(k, 56), voz: NOM[k][0] })), ans,
          pista: arriba ? 'Arriba es encima de la mesa.' : 'Abajo es debajo de la mesa, cerca del suelo.', porque: `${arriba ? 'Arriba' : 'Abajo'} está ${art(ans)} ${NOM[ans][0]}.` }; }
    ]
  };

  /* =================== MUNDO 9: MEDIR Y TIEMPO =================== */
  const PARES = [[['luna', 'Dormir toda la noche'], ['cepillo', 'Lavarse los dientes']], [['mochila', 'Un día de colegio'], ['palma', 'Dar un aplauso']], [['tele', 'Ver una película'], ['galleta', 'Comer una galleta']]];
  const medir = {
    id: 'medir', nombre: 'Medir y tiempo', color: '#6d4c41', icono: () => `<span class="mini">largo</span>`, oa: 'OA 16, 17 y 18', intro: '¡Vamos a medir y a pensar en el tiempo!',
    aprende: [
      { voz: 'Para saber qué lápiz es más largo, ponemos las puntas de atrás juntas, en la misma línea. Toca el botón alinear.',
        html: () => `<div class="lapices" id="lp"><div style="margin-left:70px">${lapiz(150, '#42a5f5')}</div><div>${lapiz(200, '#66bb6a')}</div></div><button class="btn grande" id="aln">Alinear</button>`,
        init(el, C) { el.querySelector('#aln').onclick = () => { el.querySelector('#lp').classList.add('alin'); C.sfx('pop'); C.decir('Ahora sí se ve. El lápiz verde es más largo, y el azul es más corto.'); }; } },
      { voz: 'Algunas cosas duran mucho y otras duran poco. Dormir toda la noche dura mucho. Lavarse los dientes dura poco. Toca cada dibujo.',
        html: () => `<div class="dos">${PARES[0].map(([k, t]) => `<button class="fg" data-t="${t}">${svg(k, 70)}<small>${t}</small></button>`).join('')}</div>`,
        init(el, C) { el.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { C.sfx('toque'); C.decir(b.dataset.t + (b.dataset.t.startsWith('Dormir') ? '. Dura mucho.' : '. Dura poquito.')); }); } },
      { voz: 'La semana tiene siete días: lunes, martes, miércoles, jueves, viernes, sábado y domingo. Y el año tiene doce meses, de enero a diciembre. Toca cada día y cantemos juntos.',
        html: () => `<div class="dias">${DIAS.map((d, i) => `<button class="dia" data-i="${i}" style="--c:${COLORES[i]}">${d}</button>`).join('')}</div><p class="nota">El año tiene 12 meses, de enero a diciembre</p>`,
        init(el, C) { el.querySelectorAll('.dia').forEach(b => b.onclick = () => { const i = +b.dataset.i; b.classList.add('on'); C.sfx('cuenta', i * 2); C.decir(`${DIAS[i]}. ${i < 6 ? 'Mañana será ' + DIAS[i + 1] + '.' : 'Mañana vuelve a ser lunes.'}`); }); } }
    ],
    juego: [
      () => { const L = mezcla([110, 160, 210]), cols = ['#42a5f5', '#66bb6a', '#ef5350'], largo = Math.random() < .5, idx = L.indexOf(largo ? 210 : 110);
        return { voz: `Toca el lápiz más ${largo ? 'largo' : 'corto'}.`, escena: true,
          html: `<div class="lapices alin">${L.map((l, j) => `<button class="op sin-borde" data-v="${j}">${lapiz(l, cols[j])}</button>`).join('')}</div>`, ans: idx,
          pista: 'Las puntas de atrás están juntas. Mira dónde termina cada uno.', porque: `Ese es el más ${largo ? 'largo' : 'corto'}.` }; },
      () => { const par = al(PARES), mas = Math.random() < .5, ans = mas ? par[0][1] : par[1][1];
        return { voz: `¿Qué dura ${mas ? 'más' : 'menos'}: ${par[0][1].toLowerCase()} o ${par[1][1].toLowerCase()}?`,
          ops: mezcla(par).map(([k, t]) => ({ v: t, h: `${svg(k, 60)}<small>${t}</small>`, voz: t })), html: '<div class="frase">¿Qué dura ' + (mas ? 'más' : 'menos') + '?</div>', ans,
          pista: 'Piensa cuánto tiempo te demoras tú haciéndolo.', porque: `${par[0][1]} dura más que ${par[1][1].toLowerCase()}.` }; },
      () => { const d = r(0, 6), man = Math.random() < .6, ans = man ? DIAS[(d + 1) % 7] : DIAS[(d + 6) % 7];
        const otras = mezcla(DIAS.filter(x => x !== ans && x !== DIAS[d])).slice(0, 2), ops = mezcla([ans, ...otras]);
        return { voz: `Si hoy es ${DIAS[d]}, ¿qué día ${man ? 'será mañana' : 'fue ayer'}? ¿${ops.join(', ')}?`, html: `<div class="frase">Hoy es <b>${DIAS[d]}</b></div>`,
          ops: ops.map(t => ({ v: t, h: `<span class="pal">${t}</span>` })), ans, pista: `Di los días en orden: lunes, martes, miércoles...`, porque: `${man ? 'Después' : 'Antes'} del ${DIAS[d]} viene el ${ans}.` }; },
      () => { const tipo = al(['sig', 'fecha']);
        if (tipo === 'sig') { const m = r(0, 10), ans = MESES[m + 1], ops = mezcla([ans, ...mezcla(MESES.filter(x => x !== ans && x !== MESES[m])).slice(0, 2)]);
          return { voz: `¿Qué mes viene después de ${MESES[m]}? ¿${ops.join(', ')}?`, html: `<div class="frase">Después de <b>${MESES[m]}</b>...</div>`, ops: ops.map(t => ({ v: t, h: `<span class="pal">${t}</span>` })), ans,
            pista: 'Di los meses en orden: enero, febrero, marzo...', porque: `Después de ${MESES[m]} viene ${ans}.` }; }
        const [fiesta, ans, dib] = al([['Navidad', 'diciembre', 'estrella'], ['las Fiestas Patrias', 'septiembre', 'globo'], ['el Año Nuevo', 'enero', 'estrella'], ['el comienzo de clases', 'marzo', 'mochila']]);
        const ops = mezcla([ans, ...mezcla(MESES.filter(x => x !== ans)).slice(0, 2)]);
        return { voz: `¿En qué mes es ${fiesta}? ¿${ops.join(', ')}?`, html: `${svg(dib, 70)}<div class="frase">${fiesta[0].toUpperCase() + fiesta.slice(1)}</div>`, ops: ops.map(t => ({ v: t, h: `<span class="pal">${t}</span>` })), ans,
          pista: 'Piensa en esa fecha especial: ¿hace frío o calor? ¿Hay vacaciones?', porque: `${fiesta[0].toUpperCase() + fiesta.slice(1)} es en ${ans}.` }; }
    ]
  };

  /* =================== MUNDO 10: DATOS Y PICTOGRAMAS =================== */
  const FR = ['manzana', 'platano', 'uva'];
  const datosMundo = {
    id: 'datos', nombre: 'Pictogramas', color: '#00838f', icono: () => svg('manzana', 20) + svg('uva', 20) + svg('platano', 20), oa: 'OA 19 y 20', intro: '¡Vamos a hacer una encuesta de frutas!',
    aprende: [
      { voz: 'Hagamos una encuesta: ¿qué fruta te gusta más? Toca una fruta para votar. Cada vez que alguien vota, ponemos una carita en el pictograma.',
        html: () => `<div class="fila-btn" id="vt">${FR.map(k => `<button class="btn ins" data-k="${k}">${svg(k, 46)}</button>`).join('')}</div><div id="pg"></div>`,
        init(el, C) { const v = { manzana: 2, platano: 1, uva: 3 }; const dib = () => { el.querySelector('#pg').innerHTML = pictograma(FR.map(k => [k, v[k]])); }; dib();
          el.querySelector('#vt').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; if (v[k] < 9) v[k]++; dib(); C.sfx('pop'); C.decir(`Un voto más para ${art(k)} ${NOM[k][0]}. Ahora tiene ${v[k]}.`); }; } },
      { voz: 'Otra forma de anotar es con palitos. Cada voto es un palito, y el quinto palito se pone cruzado. Así contamos de cinco en cinco. Toca anotar.',
        html: () => `<div id="pl">${palitos(3)}</div><button class="btn grande" id="pa">Anotar</button><p class="grande-num" id="pn">3</p>`,
        init(el, C) { let n = 3; el.querySelector('#pa').onclick = () => { n = n >= 15 ? 1 : n + 1; el.querySelector('#pl').innerHTML = palitos(n); el.querySelector('#pn').textContent = n; C.sfx(n % 5 === 0 ? 'campana' : 'toque'); C.decir(n % 5 === 0 ? `${n}. ¡Grupo de cinco cerrado!` : String(n)); }; } }
    ],
    juego: [
      () => { const d = FR.map(k => [k, r(1, 7)]), [k, n] = al(d); return { voz: `En el pictograma, ¿cuántos niños eligieron ${NOM[k][0]}?`, html: pictograma(d),
        ops: numOps(n, 0, 10), ans: n, pista: 'Busca la fila de esa fruta y cuenta las caritas.', porque: `En esa fila hay ${n} caritas.` }; },
      () => { let d; do d = FR.map(k => [k, r(1, 8)]); while (new Set(d.map(x => x[1])).size < 3); const mas = Math.random() < .6, ans = (mas ? d.reduce((a, b) => b[1] > a[1] ? b : a) : d.reduce((a, b) => b[1] < a[1] ? b : a))[0];
        return { voz: `¿Qué fruta eligieron ${mas ? 'más' : 'menos'} niños?`, html: pictograma(d), ops: FR.map(k => ({ v: k, h: svg(k, 54), voz: NOM[k][0] })), ans,
          pista: `Busca la fila con ${mas ? 'más' : 'menos'} caritas.`, porque: `${NOM[ans][1][0].toUpperCase() + NOM[ans][1].slice(1)} tiene ${mas ? 'más' : 'menos'} caritas.` }; },
      () => { const n = r(3, 15); return { voz: '¿Cuántos votos hay anotados con palitos? Recuerda que cada grupo cruzado vale cinco.', html: palitos(n),
        ops: numOps(n, 1, 20, 3, [-5, 5, -1, 1]), ans: n, pista: 'Cuenta de cinco en cinco los grupos cruzados, y después los palitos sueltos.', porque: `Son ${n}.` }; },
      () => { let a, b; do { a = r(2, 8); b = r(1, 7); } while (a <= b); const [k1, k2] = mezcla(FR).slice(0, 2), d = FR.map(k => [k, k === k1 ? a : k === k2 ? b : r(1, 8)]);
        return { voz: `¿Cuántos niños más eligieron ${NOM[k1][0]} que ${NOM[k2][0]}?`, html: pictograma(d), ops: numOps(a - b, 0, 10), ans: a - b,
          pista: 'Compara las dos filas: ¿cuántas caritas sobran en la más larga?', porque: `${a} menos ${b} es ${a - b}.` }; }
    ]
  };

  window.MUNDOS = [contar, comparar, orden, decenas, sumar, restar, patrones, figuras, medir, datosMundo];
}
