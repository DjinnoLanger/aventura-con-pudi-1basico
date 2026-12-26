/* Dibujos en SVG: objetos para contar, figuras, balanza, etc. */
{
  const OBJ = {
    manzana: `<circle cx="20" cy="23" r="14" fill="#e53935"/><path d="M20 11q1-6 7-7" stroke="#6d4322" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="27" cy="9" rx="5.5" ry="3" fill="#43a047" transform="rotate(-25 27 9)"/><circle cx="14" cy="18" r="3.5" fill="#fff" opacity=".45"/>`,
    estrella: `<path d="M20 3l5 10.5 11.5 1.5-8.5 8 2.2 11.5L20 29l-10.2 5.5L12 23 3.5 15 15 13.5z" fill="#ffc107" stroke="#f59f00" stroke-width="1.5" stroke-linejoin="round"/>`,
    pez: `<path d="M27 20l11-8v16z" fill="#ff7f11"/><ellipse cx="17" cy="20" rx="14" ry="10" fill="#ff9e2c"/><circle cx="10" cy="17" r="2.6" fill="#1d1d1d"/><path d="M19 14q4 6 0 12" stroke="#e66a00" stroke-width="2" fill="none"/>`,
    pajaro: `<circle cx="19" cy="22" r="13" fill="#29b6f6"/><path d="M31 19l7 3-7 3z" fill="#ff9800"/><circle cx="25" cy="17" r="2.6" fill="#1d1d1d"/><path d="M8 22q7 9 14 0" fill="#0288d1"/>`,
    pelota: `<circle cx="20" cy="20" r="16" fill="#5c6bc0"/><path d="M5 17q15 8 30 0M8 29q12-6 24 0" stroke="#fff" stroke-width="3" fill="none"/>`,
    flor: [0, 72, 144, 216, 288].map(a => `<circle cx="20" cy="11" r="7" fill="#ec407a" transform="rotate(${a} 20 20)"/>`).join('') + `<circle cx="20" cy="20" r="6" fill="#ffd54f"/>`,
    globo: `<ellipse cx="20" cy="16" rx="12" ry="14" fill="#ef5350"/><path d="M20 30l-2 3h4z" fill="#c62828"/><path d="M20 33q-4 4 0 7" stroke="#888" stroke-width="1.5" fill="none"/><ellipse cx="15" cy="11" rx="3" ry="5" fill="#fff" opacity=".4"/>`,
    platano: `<path d="M7 11q3 24 30 17q-21-3-24-18z" fill="#fdd835" stroke="#c9a800" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 12l-2-5" stroke="#6d4322" stroke-width="3" stroke-linecap="round"/>`,
    uva: [[14, 12], [24, 12], [9, 21], [19, 21], [29, 21], [14, 30], [24, 30], [19, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y - 3}" r="5.5" fill="#8e44ad"/>`).join('') + `<path d="M19 5V0" stroke="#43a047" stroke-width="3"/>`,
    // íconos para tiempo y sonidos
    luna: `<circle cx="20" cy="20" r="19" fill="#283593"/><path d="M24 7a13 13 0 1 0 9 22A11 11 0 0 1 24 7z" fill="#ffd54f"/><circle cx="10" cy="11" r="1.5" fill="#fff"/><circle cx="31" cy="9" r="1.2" fill="#fff"/>`,
    cepillo: `<rect x="2" y="23" width="28" height="6" rx="3" fill="#26a69a"/><rect x="25" y="19" width="13" height="7" rx="2" fill="#26a69a"/>` + [27, 30, 33, 36].map(x => `<rect x="${x - 1}" y="9" width="2.4" height="10" fill="#e3f2fd" stroke="#90caf9" stroke-width=".8"/>`).join(''),
    mochila: `<path d="M13 9q7-7 14 0" stroke="#8e2020" stroke-width="3" fill="none"/><rect x="7" y="9" width="26" height="29" rx="8" fill="#e53935"/><rect x="11" y="23" width="18" height="11" rx="3" fill="#c62828"/><rect x="18" y="21" width="4" height="4" rx="1" fill="#ffd54f"/>`,
    palma: `<rect x="9" y="18" width="22" height="19" rx="9" fill="#f5c08a"/>` + [[10, 7], [15, 3], [21, 3], [26, 6]].map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="20" rx="2.5" fill="#f5c08a"/>`).join('') + `<rect x="3" y="20" width="12" height="5" rx="2.5" fill="#f5c08a" transform="rotate(35 9 22)"/><path d="M3 4l3 3M36 4l-3 3M20 0v3" stroke="#ff7043" stroke-width="2" stroke-linecap="round"/>`,
    tele: `<path d="M14 4l6 6 6-6" stroke="#555" stroke-width="2" fill="none"/><rect x="3" y="10" width="34" height="24" rx="4" fill="#455a64"/><rect x="7" y="14" width="26" height="16" rx="2" fill="#4fc3f7"/><path d="M13 34l-3 4M27 34l3 4" stroke="#455a64" stroke-width="3"/>`,
    galleta: `<circle cx="20" cy="20" r="16" fill="#d9a05b"/>` + [[14, 14], [24, 12], [27, 23], [16, 26], [21, 19]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#5d3a1a"/>`).join(''),
    tambor: `<path d="M8 4l10 10M32 4L22 14" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/><rect x="6" y="16" width="28" height="18" fill="#e53935"/><path d="M6 16l7 18 7-18 7 18 7-18" stroke="#ffd54f" stroke-width="2" fill="none"/><ellipse cx="20" cy="16" rx="14" ry="5" fill="#fff3e0" stroke="#bbb"/><ellipse cx="20" cy="34" rx="14" ry="5" fill="#c62828"/>`,
    campana: `<path d="M20 4q-11 2-11 18l-4 9h30l-4-9q0-16-11-18z" fill="#ffca28" stroke="#f9a825" stroke-width="1.5"/><circle cx="20" cy="34" r="4" fill="#f9a825"/><circle cx="20" cy="4" r="2.5" fill="#f9a825"/>`
  };
  const NOM = {
    manzana: ['manzana', 'manzanas'], estrella: ['estrella', 'estrellas'], pez: ['pez', 'peces'],
    pajaro: ['pájaro', 'pájaros'], pelota: ['pelota', 'pelotas'], flor: ['flor', 'flores'], globo: ['globo', 'globos'],
    platano: ['plátano', 'plátanos'], uva: ['uva', 'uvas']
  };
  const svg = (k, s = 44, extra = '') => `<svg class="ico" viewBox="0 0 40 40" width="${s}" height="${s}" aria-hidden="true"${extra}>${OBJ[k]}</svg>`;

  // n objetos en filas de 5 (ayuda a ver cantidades sin contar)
  function grupo(n, k, { contable = false, fuera = 0, s = 44, por = 5 } = {}) {
    let h = '<div class="grupo">';
    for (let f = 0; f < Math.ceil(n / por); f++) {
      h += '<div class="fila">';
      for (let i = f * por; i < Math.min(n, (f + 1) * por); i++) {
        const out = i >= n - fuera;
        h += `<span class="ob${contable ? ' contable' : ''}${out ? ' fuera' : ''}">${svg(k, s)}</span>`;
      }
      h += '</div>';
    }
    return h + '</div>';
  }

  // Marco de 10 (dos filas de cinco)
  function marco(rojo, azul = 0) {
    let h = '<div class="marco">';
    for (let i = 0; i < 10; i++) h += `<span class="celda">${i < rojo ? '<i class="ficha r"></i>' : i < rojo + azul ? '<i class="ficha a"></i>' : ''}</span>`;
    return h + '</div>';
  }
  const decena = () => `<span class="barra">${'<i></i>'.repeat(10)}</span>`;
  const unidades = n => `<span class="cubos">${'<i></i>'.repeat(n)}</span>`;
  const bloques = (d, u) => `<div class="bloques">${decena().repeat(d)}${unidades(u)}</div>`;

  // Serie de números con saltos y un hueco "?"
  function serie(nums, hueco) {
    return `<div class="serie">${nums.map((n, i) => `<span class="caja${i === hueco ? ' hueco' : ''}">${i === hueco ? '?' : n}</span>`).join('<span class="arco"></span>')}</div>`;
  }

  // Balanza: valores de cada lado y si se dibuja inclinada
  function balanza(izq, der, ang = 0) {
    const L = 95, rad = ang * Math.PI / 180, dy = Math.sin(rad) * L;
    return `<svg class="balanza" viewBox="0 0 300 190" width="300" height="190" role="img" aria-label="balanza">
      <path d="M150 60l-28 120h56z" fill="#8d6e63"/><rect x="110" y="176" width="80" height="10" rx="4" fill="#6d4c41"/>
      <g class="viga" style="transform:rotate(${ang}deg);transform-origin:150px 60px"><rect x="50" y="55" width="200" height="10" rx="5" fill="#5d4037"/></g>
      <circle cx="150" cy="60" r="8" fill="#ffca28"/>
      <g class="plato" style="transform:translateY(${-dy}px)"><path d="M55 60v38M55 60L22 98M55 60l33 38" stroke="#777" stroke-width="2"/><path d="M12 98h86q-8 22-43 22t-43-22z" fill="#ffb300"/><text x="55" y="92" text-anchor="middle" class="tb">${izq}</text></g>
      <g class="plato" style="transform:translateY(${dy}px)"><path d="M245 60v38M245 60L212 98M245 60l33 38" stroke="#777" stroke-width="2"/><path d="M202 98h86q-8 22-43 22t-43-22z" fill="#ffb300"/><text x="245" y="92" text-anchor="middle" class="tb">${der}</text></g>
    </svg>`;
  }

  const COLORES = ['#e53935', '#1e88e5', '#43a047', '#fb8c00', '#8e24aa', '#00acc1', '#f4511e', '#3949ab', '#c0ca33', '#d81b60'];
  const NCOL = ['rojo', 'azul', 'verde', 'naranjo', 'morado', 'celeste', 'rojizo', 'azul oscuro', 'amarillo verdoso', 'rosado'];
  function corredor(c, marca = false) {
    return `<svg class="ico" viewBox="0 0 40 62" width="40" height="62" aria-hidden="true">${marca ? '<path d="M20 0l2.5 5 5.5.8-4 3.8 1 5.4-5-2.7-5 2.7 1-5.4-4-3.8 5.5-.8z" fill="#ffc107"/>' : ''}
      <circle cx="20" cy="22" r="8" fill="#f1c27d"/><circle cx="17" cy="21" r="1.3" fill="#333"/><path d="M16 25q4 3 8 0" stroke="#333" stroke-width="1.2" fill="none"/>
      <rect x="11" y="31" width="18" height="17" rx="6" fill="${c}"/><path d="M15 48l-4 12M25 48l5 12" stroke="#5d4037" stroke-width="3.5" stroke-linecap="round"/></svg>`;
  }

  const F2 = {
    circulo: '<circle cx="20" cy="20" r="16" fill="#ef5350"/>',
    cuadrado: '<rect x="6" y="6" width="28" height="28" rx="2" fill="#42a5f5"/>',
    triangulo: '<path d="M20 4L37 35H3z" fill="#66bb6a" stroke-linejoin="round"/>',
    rectangulo: '<rect x="2" y="11" width="36" height="18" rx="2" fill="#ffa726"/>'
  };
  const F3 = {
    cubo: '<path d="M6 13l14-8 14 8-14 8z" fill="#90caf9"/><path d="M6 13l14 8v16L6 29z" fill="#42a5f5"/><path d="M34 13l-14 8v16l14-8z" fill="#1e88e5"/>',
    esfera: '<circle cx="20" cy="20" r="16" fill="#ef5350"/><ellipse cx="14" cy="13" rx="5" ry="3.5" fill="#fff" opacity=".55"/><path d="M5 22q15 8 30 0" stroke="#c62828" stroke-width="1.5" fill="none" opacity=".5"/>',
    cilindro: '<rect x="8" y="8" width="24" height="25" fill="#66bb6a"/><ellipse cx="20" cy="33" rx="12" ry="4.5" fill="#66bb6a"/><ellipse cx="20" cy="8" rx="12" ry="4.5" fill="#a5d6a7"/>',
    cono: '<path d="M20 3L32 33A12 4.5 0 0 1 8 33z" fill="#ffa726"/><ellipse cx="20" cy="33" rx="12" ry="4.5" fill="#fb8c00"/>'
  };
  const REAL = {
    dado: '<path d="M6 13l14-8 14 8-14 8z" fill="#fafafa" stroke="#bbb"/><path d="M6 13l14 8v16L6 29z" fill="#eee" stroke="#bbb"/><path d="M34 13l-14 8v16l14-8z" fill="#e0e0e0" stroke="#bbb"/><circle cx="20" cy="13" r="2" fill="#e53935"/><circle cx="10" cy="19" r="1.6"/><circle cx="15" cy="27" r="1.6"/><circle cx="25" cy="20" r="1.6"/><circle cx="29" cy="28" r="1.6"/><circle cx="27" cy="24" r="1.6"/>',
    pelota: OBJ.pelota,
    lata: '<rect x="9" y="6" width="22" height="28" fill="#b0bec5"/><rect x="9" y="12" width="22" height="16" fill="#e53935"/><ellipse cx="20" cy="34" rx="11" ry="4" fill="#90a4ae"/><ellipse cx="20" cy="6" rx="11" ry="4" fill="#cfd8dc"/><text x="20" y="24" text-anchor="middle" font-size="7" fill="#fff" font-weight="700">JUGO</text>',
    gorro: '<path d="M20 6L32 34A12 4 0 0 1 8 34z" fill="#ab47bc"/><path d="M15 17l10 4M12 24l15 5M10 31l20 2" stroke="#ffeb3b" stroke-width="3"/><circle cx="20" cy="5" r="4" fill="#ffeb3b"/>'
  };
  const fig = (map, k, s = 64) => `<svg class="ico" viewBox="0 0 40 40" width="${s}" height="${s}" aria-hidden="true">${map[k]}</svg>`;

  function linea(tipo, v = 0) {
    const d = tipo === 'recta'
      ? ['M10 70L150 20', 'M10 45H150', 'M20 15L140 75'][v % 3]
      : ['M10 60Q50 0 80 45T150 30', 'M10 30Q80 100 150 30', 'M15 70C40 10 120 10 145 70'][v % 3];
    return `<svg class="linea" viewBox="0 0 160 90" width="160" height="90" aria-hidden="true"><path d="${d}" stroke="#3949ab" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`;
  }

  function lapiz(largo, c) {
    return `<svg class="lapiz" viewBox="0 0 ${largo + 30} 26" width="${largo + 30}" height="26" aria-hidden="true">
      <rect x="0" y="3" width="${largo}" height="20" rx="3" fill="${c}"/><rect x="0" y="3" width="10" height="20" rx="3" fill="#f48fb1"/>
      <path d="M${largo} 3l26 10-26 10z" fill="#ffe0b2"/><path d="M${largo + 18} 10l8 3-8 3z" fill="#333"/></svg>`;
  }

  function mesa(arriba, abajo) {
    return `<div class="mesa"><div class="sobre">${svg(arriba, 56)}</div><svg viewBox="0 0 200 90" width="200" height="90" aria-hidden="true"><rect x="5" y="0" width="190" height="14" rx="4" fill="#8d6e63"/><rect x="20" y="14" width="12" height="76" fill="#6d4c41"/><rect x="168" y="14" width="12" height="76" fill="#6d4c41"/></svg><div class="bajo">${svg(abajo, 50)}</div></div>`;
  }

  function palitos(n) {
    let h = '<div class="palitos">';
    for (let g = 0; g < Math.ceil(n / 5); g++) {
      const k = Math.min(5, n - g * 5);
      h += `<svg viewBox="0 0 60 50" width="60" height="50" aria-hidden="true">${[0, 1, 2, 3].slice(0, Math.min(k, 4)).map(i => `<path d="M${10 + i * 12} 5v40" stroke="#37474f" stroke-width="4" stroke-linecap="round"/>`).join('')}${k === 5 ? '<path d="M3 38L52 10" stroke="#e53935" stroke-width="4" stroke-linecap="round"/>' : ''}</svg>`;
    }
    return h + '</div>';
  }

  function pictograma(datos) {
    return `<div class="picto">${datos.map(([k, n]) => `<div class="pfila"><span class="petiq">${svg(k, 40)}<small>${NOM[k][1]}</small></span><span class="pvotos">${'<i class="voto"><svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true"><circle cx="20" cy="13" r="8" fill="#f1c27d"/><rect x="9" y="22" width="22" height="16" rx="7" fill="#5c6bc0"/></svg></i>'.repeat(n)}</span></div>`).join('')}<p class="pnota">Cada carita es un niño o niña</p></div>`;
  }

  window.D = { OBJ, NOM, svg, grupo, marco, decena, unidades, bloques, serie, balanza, corredor, COLORES, NCOL, F2, F3, REAL, fig, linea, lapiz, mesa, palitos, pictograma };
}
