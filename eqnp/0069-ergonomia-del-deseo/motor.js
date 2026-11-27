/*
  IAET  ·  https://v0raonline.github.io/iaet/
  Copyright (c) 2026 V0ra (v0raonline)
  Licencia CC BY-NC-SA 4.0 — sin fines comerciales. https://creativecommons.org/licenses/by-nc-sa/4.0/
*/

/* EQNP-0069 · Lógica de la herramienta interactiva, común a todas sus versiones de idioma. */
(function () {
  // Los textos (nombres, notas y mensajes) vienen de textos.<idioma>.js, que define window.TXT;
  // aquí solo quedan la lógica y los números.
  const TXT = window.TXT;

  // Rangos de referencia aproximados (grados). Anatomía general, no del artículo.
  // En el orden en que aparecen los controles, agrupados en cabeza, tronco y extremidades.
  const ARTICULACIONES = [
    // Rotaciones bidireccionales: positivo = hacia la derecha, negativo = hacia la izquierda.
    // Las penalizaciones del lado negativo usan la clave «…Atras», como en el resto.
    { id: "cuello",  grupo: "cabeza", base: 80, min: -80 },
    { id: "tronco",  grupo: "tronco", base: 45, min: -45 },
    // Bidireccional: base = flexión hacia delante, min = extensión hacia atrás.
    { id: "balanceo", grupo: "tronco", base: 80, min: -25 },
    // Basculación pélvica sobre la cadera: adelante = la cadera empuja hacia delante.
    { id: "pelvis",  grupo: "tronco", base: 20, min: -15 },
    { id: "hombro",  grupo: "extremidades", base: 180 },
    { id: "codo",    grupo: "extremidades", base: 145 },
    { id: "cadera",  grupo: "extremidades", base: 120, min: -20 },
    { id: "rodilla", grupo: "extremidades", base: 140 }
  ];
  const GRUPOS = [
    { id: "cabeza", abierto: false },
    { id: "tronco", abierto: false },
    { id: "extremidades", abierto: true }
  ];

  // Penalizaciones ilustrativas por pieza (grados). Hipótesis H1, no mediciones.
  // requiere: piezas que deben estar puestas para poder llevar esta.
  // calor: índice relativo (u.a.). silueta: alteración al retirarla (0-100, subjetivo).
  const PIEZAS = {
    casco:        { penal: { cuello: 25, cuelloAtras: 25 },            calor: 35, silueta: 70, tiempo: 12, requiere: [] },
    cinturon:     { penal: { balanceo: 5, pelvis: 4 }, calor: 2,  silueta: 15, tiempo: 8,  requiere: ["abdomen"] },
    hombreras:    { penal: { hombro: 45 },            calor: 10, silueta: 55, tiempo: 18, requiere: ["pecho"] },
    pecho:        { penal: { tronco: 18, troncoAtras: 18, balanceo: 5, balanceoAtras: 8 }, calor: 20, silueta: 80, tiempo: 20, requiere: ["abdomen"] },
    abdomen:      { penal: { cadera: 5, balanceo: 5, balanceoAtras: 5, pelvis: 8, pelvisAtras: 3 }, calor: 10, silueta: 45, tiempo: 12, requiere: [] },
    muslos:       { penal: { cadera: 5, caderaAtras: 2, rodilla: 5, pelvis: 3, pelvisAtras: 4 }, calor: 8,  silueta: 35, tiempo: 15, requiere: [] },
    espinilleras: { penal: { rodilla: 10 },          calor: 5,  silueta: 25, tiempo: 14, requiere: ["muslos"] },
    brazos:       { penal: { hombro: 10, codo: 5 },  calor: 4,  silueta: 25, tiempo: 10, requiere: ["hombreras"] },
    antebrazos:   { penal: { codo: 5 },              calor: 4,  silueta: 20, tiempo: 10, requiere: [] }
  };
  ARTICULACIONES.forEach(a => Object.assign(a, TXT.articulaciones[a.id]));
  GRUPOS.forEach(g => { g.nombre = TXT.grupos[g.id]; });
  Object.keys(PIEZAS).forEach(id => Object.assign(PIEZAS[id], TXT.piezas[id]));

  const TALLA = { S: 1.15, M: 1, L: 0.9 };
  const TODAS = Object.keys(PIEZAS);
  const PRESETS = {
    completa:  TODAS,
    // Lo que se ve de cintura para arriba. Los brazos exigen las hombreras y la pechera, el abdomen.
    estetica:  ["casco", "antebrazos", "brazos", "hombreras", "pecho", "abdomen"],
    sincasco:  TODAS.filter(p => p !== "casco"),
    seccion5:  ["casco", "hombreras", "antebrazos"],
    sinmuslo:  TODAS.filter(p => p !== "muslos")
  };

  const estado = {
    puesta: new Set(TODAS),
    talla: "M",
    // Ángulo pedido por articulación; la figura muestra el mínimo entre este y el tope.
    angulos: Object.fromEntries(ARTICULACIONES.map(a => [a.id, 0]))
  };
  let anim = null;
  const $ = (sel) => document.querySelector(sel);

  // --- Cálculos ---
  function penalizacion(joint) {
    let s = 0;
    estado.puesta.forEach(p => { s += PIEZAS[p].penal[joint] || 0; });
    return s * TALLA[estado.talla];
  }
  function tope(a) {
    const aditivo = Math.max(0, Math.round(a.base - penalizacion(a.id)));
    const ch = choqueActivo(a, 1);
    return ch ? Math.min(aditivo, ch.valor) : aditivo;
  }

  // Choques placa contra placa, calculados con la geometría de la vista de perfil
  // (coordenadas del SVG; deben coincidir con el dibujo). "giro" es el signo con que la
  // vista de perfil gira la pieza móvil al avanzar en ese sentido. La talla ensancha (S)
  // o estrecha (L) las placas respecto al cuerpo.
  const rect = (x1, x2, y1, y2) => [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];
  const GEO = {
    pechera: [[99, 94], [126, 94], [133, 120], [129, 150], [101, 150]],
    abdomen: [[101, 156], [129, 156], [125, 184], [102, 199], [90, 193]],
    muslo: rect(99, 125, 200, 251.5),
    espinillera: rect(100, 124, 285, 338),
    brazo: rect(103, 121, 108, 148),
    antebrazo: rect(103, 121, 168, 208)
  };
  const CHOQUES = [
    { joint: "rodilla", sentido: 1, piezas: ["muslos", "espinilleras"], fijo: GEO.muslo, movil: GEO.espinillera,
      pivote: [112, 270], giro: 1, causa: TXT.choques.rodilla },
    { joint: "codo", sentido: 1, piezas: ["brazos", "antebrazos"], fijo: GEO.brazo, movil: GEO.antebrazo,
      pivote: [112, 158], giro: -1, causa: TXT.choques.codo },
    { joint: "cadera", sentido: 1, piezas: ["abdomen", "muslos"], fijo: GEO.abdomen, movil: GEO.muslo,
      pivote: [112, 186], giro: -1, respectoA: "pelvis", causa: TXT.choques.caderaDelante },
    { joint: "cadera", sentido: -1, piezas: ["abdomen", "muslos"], fijo: GEO.abdomen, movil: GEO.muslo,
      pivote: [112, 186], giro: 1, respectoA: "pelvis", causa: TXT.choques.caderaAtras },
    { joint: "balanceo", sentido: 1, piezas: ["pecho", "abdomen"], fijo: GEO.abdomen, movil: GEO.pechera,
      pivote: [106, 172], giro: 1, causa: TXT.choques.balanceo }
  ];
  const cacheChoque = new Map();
  function anguloChoque(ch, f) {
    const clave = CHOQUES.indexOf(ch) + "|" + f;
    if (!cacheChoque.has(clave)) {
      const [px, py] = ch.pivote;
      const local = (pts) => pts.map(([x, y]) => [(x - px) * f, y - py]);
      const fijo = local(ch.fijo), movil = local(ch.movil);
      let res = 180;
      for (let g = 0; g <= 180; g += 0.5) {
        const r = ch.giro * g * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
        if (seSolapan(fijo, movil.map(([x, y]) => [x * c - y * s, x * s + y * c]))) { res = Math.floor(g); break; }
      }
      cacheChoque.set(clave, res);
    }
    return cacheChoque.get(clave);
  }
  // Tope por choque en un sentido (+1 adelante / flexión, -1 atrás / extensión), o null.
  function choqueActivo(a, sentido) {
    const ch = CHOQUES.find(c => c.joint === a.id && c.sentido === sentido && c.piezas.every(p => estado.puesta.has(p)));
    if (!ch) return null;
    // La cadera choca respecto a la pelvis: su basculación desplaza el tope.
    const desde = ch.respectoA ? alcanzado(ARTICULACIONES.find(x => x.id === ch.respectoA)) : 0;
    return { valor: desde + sentido * anguloChoque(ch, TALLA[estado.talla]), causa: ch.causa };
  }
  // Test de ejes separados para dos cuadriláteros convexos.
  function seSolapan(A, B) {
    for (const P of [A, B]) {
      for (let i = 0; i < P.length; i++) {
        const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % P.length];
        const nx = y2 - y1, ny = x1 - x2;
        const pa = A.map(([x, y]) => x * nx + y * ny), pb = B.map(([x, y]) => x * nx + y * ny);
        if (Math.max(...pa) < Math.min(...pb) || Math.max(...pb) < Math.min(...pa)) return false;
      }
    }
    return true;
  }
  // Tope hacia atrás (valor negativo) en articulaciones bidireccionales; 0 en el resto.
  function topeMin(a) {
    if (!a.min) return 0;
    const aditivo = -Math.max(0, Math.round(-a.min - penalizacion(a.id + "Atras")));
    const ch = choqueActivo(a, -1);
    return ch ? Math.max(aditivo, ch.valor) : aditivo;
  }
  function alcanzado(a) {
    return Math.max(topeMin(a), Math.min(estado.angulos[a.id], tope(a)));
  }
  // Posición (%) de un ángulo dentro del recorrido del deslizador de esa articulación.
  function pos(a, v) {
    return ((v - (a.min || 0)) / (a.base - (a.min || 0))) * 100;
  }
  function bloqueanRetirar(id) {
    return TODAS.filter(p => estado.puesta.has(p) && PIEZAS[p].requiere.includes(id));
  }
  function faltanPara(id) {
    return PIEZAS[id].requiere.filter(r => !estado.puesta.has(r));
  }
  function nombres(lista) {
    return lista.map(p => PIEZAS[p].nombre.toLowerCase()).join(", ");
  }

  // --- Acciones ---
  function mensaje(texto) { $("#msg").textContent = texto || ""; }

  function alternar(id) {
    if (!PIEZAS[id]) return;
    if (estado.puesta.has(id)) {
      const bloq = bloqueanRetirar(id);
      if (bloq.length) {
        mensaje(TXT.noRetirar(nombres(bloq)));
        return;
      }
      estado.puesta.delete(id);
      mensaje("");
    } else {
      const falta = faltanPara(id);
      if (falta.length) {
        mensaje(TXT.noPoner(nombres(falta)));
        return;
      }
      estado.puesta.add(id);
      mensaje("");
    }
    render();
  }

  // Preferencia de retirada («Orden Reglamentario Imperial», ORI, en la interfaz): el orden de puesta de la guía
  // de White Armor, al revés. Solo es una preferencia: lo obligatorio son los bloqueos.
  const ORDEN_RETIRADA = ["antebrazos", "casco", "brazos", "hombreras", "pecho", "cinturon", "abdomen", "espinilleras", "muslos"];
  const ORDEN_PUESTA = [...ORDEN_RETIRADA].reverse();

  // Siguiente pieza para ponerse: la primera del orden de puesta que falta y que ya se puede poner.
  function siguientePieza() {
    return ORDEN_PUESTA.find(p => !estado.puesta.has(p) && faltanPara(p).length === 0) || null;
  }
  // Siguiente pieza para quitarse: la primera del orden de retirada que está puesta y nada bloquea.
  function siguienteRetirada() {
    return ORDEN_RETIRADA.find(p => estado.puesta.has(p) && bloqueanRetirar(p).length === 0) || null;
  }

  // Etiquetas circulares sobre la figura: verde = siguiente para ponerse, roja = para quitarse.
  // Llevan el número de paso y, al pulsarlas, hacen esa acción.
  // Se pinta ya y otra vez en el siguiente fotograma, cuando el navegador ha terminado de
  // aplicar los giros: así la etiqueta nunca se queda donde estaba la pieza.
  let siguientesPendiente = false;
  function renderSiguientes() {
    pintarSiguientes();
    if (siguientesPendiente || typeof requestAnimationFrame !== "function") return;
    siguientesPendiente = true;
    requestAnimationFrame(() => { siguientesPendiente = false; pintarSiguientes(); });
  }

  function pintarSiguientes() {
    const puestas = TODAS.filter(p => estado.puesta.has(p)).length;
    const etiquetas = [
      { pieza: siguientePieza(), clase: "poner", paso: puestas + 1, accion: TXT.accionPoner },
      { pieza: siguienteRetirada(), clase: "quitar", paso: TODAS.length - puestas + 1, accion: TXT.accionQuitar }
    ].filter(e => e.pieza);
    ["#front", "#fig"].forEach(sel => {
      const svg = $(sel);
      const base = svg.getScreenCTM && svg.getScreenCTM();
      if (!base || !svg.querySelector) return;
      let capa = svg.querySelector(".capa-siguiente");
      if (!capa) {
        capa = document.createElementNS("http://www.w3.org/2000/svg", "g");
        capa.setAttribute("class", "capa-siguiente");
      }
      svg.appendChild(capa); // siempre encima de todo
      const inv = base.inverse();
      capa.innerHTML = etiquetas.map(e => {
        const el = svg.querySelector(`g[data-pieza="${e.pieza}"]`);
        if (!el) return "";
        // Centro de la pieza en sus coordenadas propias, llevado al SVG con su transformación
        // real (giros de la postura incluidos), sin depender de lo que esté pintado.
        const bb = el.getBBox();
        const m = inv.multiply(el.getScreenCTM());
        const c = new DOMPoint(bb.x + bb.width / 2, bb.y + bb.height / 2).matrixTransform(m);
        return `<g class="sig ${e.clase}" data-accion="${e.pieza}" role="button" tabindex="0" aria-label="${TXT.sigAria(e.accion, PIEZAS[e.pieza].nombre.toLowerCase(), e.paso)}">` +
          `<title>${TXT.sigTitulo(e.accion, PIEZAS[e.pieza].nombre, e.paso)}</title>` +
          `<circle class="sig-circulo" cx="${c.x}" cy="${c.y}" r="9"/>` +
          `<text class="sig-num" x="${c.x}" y="${c.y}">${e.paso}</text></g>`;
      }).join("");
    });
  }

  // Orden válido para quitar lo que está puesto: cada vez, la primera pieza de la
  // preferencia que nada bloquea.
  function ordenDeRetirada() {
    const quedan = new Set(estado.puesta), orden = [];
    while (quedan.size) {
      const libre = ORDEN_RETIRADA.find(p => quedan.has(p) && !TODAS.some(q => quedan.has(q) && PIEZAS[q].requiere.includes(p)));
      if (!libre) break;
      orden.push(libre);
      quedan.delete(libre);
    }
    return orden;
  }

  function aplicarPreset(nombre) {
    // «Armadura completa» tiene dos estados: con todo puesto, la retira entera.
    if (nombre === "completa" && TODAS.every(p => estado.puesta.has(p))) {
      const orden = ordenDeRetirada();
      const tiempo = orden.reduce((s, p) => s + PIEZAS[p].tiempo, 0);
      estado.puesta = new Set();
      render();
      mensaje(TXT.retiradaCompleta(nombres(orden), tiempo));
      return;
    }
    estado.puesta = new Set(PRESETS[nombre]);
    render();
    // Los avisos viven en la sección plegable de desmontaje: se dice cuántos hay y dónde.
    const n = $("#avisos").children.length;
    mensaje(TXT.presetAplicado(n));
  }

  // --- Render ---
  function renderFigura() {
    document.querySelectorAll("#front g[data-pieza], #fig g[data-pieza], #topview g[data-pieza]").forEach(el => {
      const on = estado.puesta.has(el.dataset.pieza);
      el.classList.toggle("off", !on);
      el.setAttribute("aria-pressed", String(on));
    });
  }

  // Filas de movilidad: se construyen una vez para no destruir el control mientras se arrastra.
  const filas = {};
  // Cada deslizador lleva el tope dentro del carril: tramo permitido en naranja y tramo
  // bloqueado por las piezas rayado. Las filas se agrupan en secciones plegables.
  function construirFilas() {
    $("#rom").innerHTML = GRUPOS.map(g => `
      <details class="grupo-art ui"${g.abierto ? " open" : ""}>
        <summary><span class="g-nombre">${g.nombre}</span><span class="g-resumen" id="g-${g.id}"></span></summary>
        ${ARTICULACIONES.filter(a => a.grupo === g.id).map(a => `
        <div class="rom-row" id="r-${a.id}">
          <div class="rom-head"><label for="s-${a.id}">${a.nombre}</label>
            <span class="val" id="o-${a.id}"></span></div>
          <div class="deslizador">
            <div class="pista" aria-hidden="true">
              <div class="permitido" id="b-${a.id}"></div>
              <div class="marca" id="m-${a.id}"></div>
            </div>
            <input type="range" id="s-${a.id}" data-joint="${a.id}" min="${a.min || 0}" max="${a.base}" step="1" value="0">
          </div>
          <div class="interf" id="i-${a.id}"></div>
        </div>`).join("")}
      </details>`).join("");
    ARTICULACIONES.forEach(a => {
      filas[a.id] = {
        fila: $("#r-" + a.id), slider: $("#s-" + a.id), out: $("#o-" + a.id), arm: $("#b-" + a.id),
        marca: $("#m-" + a.id), interf: $("#i-" + a.id)
      };
    });
  }

  function renderRom() {
    let peor = null;
    const enTopeIds = new Set();
    ARTICULACIONES.forEach(a => {
      const f = filas[a.id];
      const t = tope(a);
      const tMin = topeMin(a);
      const alc = alcanzado(a);
      const pedido = estado.angulos[a.id];
      const pct = (a.base - t) / a.base;
      if (!peor || pct > peor.pct) peor = { nombre: a.nombre, pct, perdida: a.base - t };
      const interf = TODAS.filter(p => estado.puesta.has(p) && (PIEZAS[p].penal[a.id] || PIEZAS[p].penal[a.id + "Atras"])).map(p => PIEZAS[p].nombre);

      if (String(f.slider.value) !== String(pedido)) f.slider.value = pedido;
      f.out.innerHTML = a.min ? TXT.valorBi(alc, tMin, t, a.min, a.base) : TXT.valorUni(alc, t, a.base);
      f.arm.style.left = `${pos(a, tMin)}%`;
      f.arm.style.width = `${pos(a, t) - pos(a, tMin)}%`;

      const enTope = pedido > t || pedido < tMin;
      if (enTope) enTopeIds.add(a.id);
      // Si se pide más de lo que permiten las piezas, una marca señala dónde se queda.
      f.marca.style.display = enTope ? "" : "none";
      f.marca.style.left = `${pos(a, alc)}%`;
      // En el tope, nombra solo las piezas que frenan en ese sentido.
      const clave = pedido < tMin ? a.id + "Atras" : a.id;
      let frenan = TODAS.filter(p => estado.puesta.has(p) && PIEZAS[p].penal[clave]).map(p => PIEZAS[p].nombre);
      if (enTope) {
        const ch = choqueActivo(a, pedido < tMin ? -1 : 1);
        if (ch && ch.valor === (pedido < tMin ? tMin : t)) frenan = [ch.causa];
      }
      // El texto solo ocupa sitio al llegar al tope; las interferencias, al pasar el ratón.
      f.interf.classList.toggle("tope", enTope);
      f.interf.textContent = enTope ? TXT.topeAlcanzado(pedido, frenan.join(", ") || TXT.anatomia) : "";
      f.fila.title = interf.length ? TXT.interfieren(interf.join(", ")) : TXT.sinInterferencia;
    });

    // Resumen de cada grupo, visible cuando está plegado.
    GRUPOS.forEach(g => {
      const arts = ARTICULACIONES.filter(a => a.grupo === g.id);
      const partes = arts.map(a => a.min
        ? `${a.corto} ${alcanzado(a)}° (${topeMin(a)}…+${tope(a)}°)`
        : `${a.corto} ${alcanzado(a)}° / ${tope(a)}°`);
      const topes = arts.filter(a => enTopeIds.has(a.id)).length;
      $("#g-" + g.id).innerHTML = partes.join(" · ") + (topes ? ` <span class="aviso-chip">${TXT.enTope}</span>` : "");
    });
    $("#resumen").innerHTML = peor && peor.pct > 0
      ? TXT.masRestringida(peor.nombre, Math.round(peor.perdida))
      : TXT.sinRestriccion;
  }

  // Vista lateral: flexión hacia delante = giro antihorario; la rodilla flexiona hacia atrás.
  function renderSegmentos() {
    const ang = Object.fromEntries(ARTICULACIONES.map(a => [a.id, alcanzado(a)]));
    $("#seg-muslo").setAttribute("transform", `rotate(${-ang.cadera} 112 186)`);
    $("#seg-pantorrilla").setAttribute("transform", `rotate(${ang.rodilla} 112 270)`);
    $("#seg-brazo").setAttribute("transform", `rotate(${-ang.hombro} 112 100)`);
    $("#seg-antebrazo").setAttribute("transform", `rotate(${-ang.codo} 112 158)`);
    $("#top-tronco").setAttribute("transform", `rotate(${ang.tronco} 120 88)`);
    $("#top-cabeza").setAttribute("transform", `rotate(${ang.cuello} 120 88)`);
    // Balanceo: positivo inclina hacia delante (horario en la vista de perfil, que mira a la derecha).
    // Cadera adelante: la pelvis bascula sobre la cadera y lleva hacia atrás todo lo de encima.
    const pelvis = `rotate(${-ang.pelvis} 112 186)`;
    document.querySelectorAll(".seg-pelvis").forEach(g => g.setAttribute("transform", pelvis));
    document.querySelectorAll(".seg-tronco").forEach(g => g.setAttribute("transform", `${pelvis} rotate(${ang.balanceo} 106 172)`));
    // Pies en el suelo: la figura entera gira sobre la cadera y baja hasta apoyar el tobillo.
    const p = postura(ang);
    $("#seg-mundo").setAttribute("transform", `translate(0 ${156 - p.alto}) rotate(${p.giro} 112 186)`);
    $("#seg-pie").setAttribute("transform", `rotate(${-(p.giro - ang.cadera + ang.rodilla)} 112 342)`);
    renderFrente(ang);
    renderSiguientes(); // las etiquetas siguen a las piezas cuando la figura se mueve
  }

  // Con la cadera fija, el tobillo quedaría desplazado. Devuelve el giro que lo deja justo
  // debajo de la cadera (equilibrio) y la altura cadera-tobillo resultante (muslo 84, pierna 72).
  function postura(ang) {
    const rad = (g) => g * Math.PI / 180;
    const ax = 84 * Math.sin(rad(ang.cadera)) + 72 * Math.sin(rad(ang.cadera - ang.rodilla));
    const ay = 84 * Math.cos(rad(ang.cadera)) + 72 * Math.cos(rad(ang.cadera - ang.rodilla));
    return { giro: Math.atan2(ax, ay) * 180 / Math.PI, alto: Math.hypot(ax, ay) };
  }

  // Vista frontal proyectada desde la de perfil. Para cada parte: el elemento de perfil que la
  // mueve, su contorno lateral (con su profundidad), la x de su cara delantera y el tramo
  // vertical [y0, y1] que ocupa su dibujo frontal en reposo. En la vista de perfil, +x es
  // el lado que mira al observador de la vista frontal.
  const TIPOS_FRENTE = {
    muslo: { el: "#seg-muslo", perfil: rect(99, 125, 182, 272), frente: 125, y0: 182, y1: 272, ancho: 24, radio: 6, pieza: "muslos" },
    pierna: { el: "#seg-pantorrilla", perfil: rect(100, 124, 266, 342), frente: 124, y0: 260, y1: 344, ancho: 22, radio: 6, pieza: "espinilleras" },
    pelvis: { el: "#fig .seg-pelvis", perfil: [[101, 152], [129, 152], [126, 184], [104, 190], [92, 186]], frente: 127, y0: 152, y1: 190, ancho: 44, radio: 6, pieza: "abdomen" },
    torso: { el: "#fig .seg-tronco", perfil: [[97, 90], [126, 92], [133, 120], [129, 150], [127, 156], [97, 156]], frente: 130, y0: 90, y1: 156, ancho: 48, radio: 8, pieza: "pecho", gira: true },
    // El casco es casi una esfera: su dibujo ocupa todo el contorno proyectado y la cara
    // se desvanece al inclinarse, dejando la cúpula.
    casco: { el: '#fig g[data-pieza="casco"]', perfil: [[90, 50], [98, 28], [116, 22], [134, 32], [143, 74], [138, 96], [100, 96]], frente: 140, y0: 22, y1: 96, ancho: 46, radio: 23, pieza: "casco", sesgo: 1, esfera: true, soloPuesta: true },
    brazo: { el: "#seg-brazo", perfil: rect(104, 120, 98, 160), frente: 120, y0: 98, y1: 160, ancho: 18, radio: 5, pieza: "brazos" },
    antebrazo: { el: "#seg-antebrazo", perfil: rect(104, 120, 156, 225), frente: 120, y0: 156, y1: 225, ancho: 18, radio: 5, pieza: "antebrazos", sesgo: 0.5 },
    hombrera: { el: '#fig g[data-pieza="hombreras"]', perfil: [[97, 106], [100, 92], [112, 88], [124, 92], [127, 106]], frente: 126, y0: 88, y1: 112, ancho: 30, radio: 12, pieza: "hombreras", sesgo: 2, soloPuesta: true }
  };
  // [parte, tipo, x en reposo, desplazamiento lateral respecto al centro si sigue el giro del tronco]
  const PARTES_FRENTE = [
    ["muslo-L", "muslo", 108], ["muslo-R", "muslo", 132], ["pierna-L", "pierna", 108], ["pierna-R", "pierna", 132],
    ["pelvis", "pelvis", 120], ["torso", "torso", 120], ["casco", "casco", 120],
    ["brazo-L", "brazo", 89, -31], ["brazo-R", "brazo", 151, 31],
    ["antebrazo-L", "antebrazo", 89, -31], ["antebrazo-R", "antebrazo", 151, 31],
    ["hombrera-L", "hombrera", 89, -31], ["hombrera-R", "hombrera", 151, 31]
  ];

  // Rectángulo redondeado como trazado SVG.
  function rr(x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    return `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}` +
      `H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
  }

  function renderFrente(ang) {
    const perfil = $("#fig"), cont = $("#front-partes");
    const base = perfil.getScreenCTM && perfil.getScreenCTM();
    if (!base || !cont.querySelector) return;
    const inv = base.inverse();
    const ct = Math.cos(ang.tronco * Math.PI / 180);
    const orden = [];
    PARTES_FRENTE.forEach(([id, tipo, x0, dx]) => {
      const t = TIPOS_FRENTE[tipo];
      const g = cont.querySelector(`[data-parte="${id}"]`);
      // Transformación real de la parte en la vista de perfil (giros, postura y pies en el suelo).
      const m = inv.multiply(document.querySelector(t.el).getScreenCTM());
      const ap = ([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f];
      const pts = t.perfil.map(ap);
      const ys = pts.map(q => q[1]);
      const arriba = ap([t.frente, t.y0])[1], abajo = ap([t.frente, t.y1])[1];
      const k = (abajo - arriba) / (t.y1 - t.y0);
      const sx = t.gira ? ct : 1;
      const xc = dx === undefined ? x0 : 120 + dx * ct;
      const puesta = estado.puesta.has(t.pieza);

      // Volumen: las franjas que asoman por encima o por debajo de la cara delantera
      // (cúpula del casco, hombros, rodillas...). Si la cara mira atrás, se ve entero.
      const vol = g.querySelector(".volumen");
      const w = t.ancho * Math.abs(sx), x = xc - w / 2;
      const yMin = Math.min(...ys), yMax = Math.max(...ys);
      const fTop = Math.min(arriba, abajo), fBot = Math.max(arriba, abajo);
      // Con la cara delantera muy de canto, su dibujo aplastado parece una pegatina:
      // se desvanece entre |k| = 0,5 y 0,2 y el volumen cubre la pieza entera. [V0-iaet 0ad8ba8b-239b-4476-9661-8b0e80f26230]
      const deCanto = t.esfera || m.a < 0 || Math.abs(k) < 0.5;
      let d = "";
      if (deCanto) d = rr(x, yMin, w, yMax - yMin, t.radio);
      else {
        // Las franjas de menos de 2 unidades solo dejarían un halo suelto.
        if (fTop - yMin > 2) d += rr(x, yMin, w, fTop - yMin + 1, t.radio);
        if (yMax - fBot > 2) d += rr(x, fBot - 1, w, yMax - fBot + 1, t.radio);
      }
      vol.setAttribute("d", d);
      vol.classList.toggle("vacio", !puesta);
      vol.style.display = t.soloPuesta && !puesta ? "none" : "";

      // Dibujo frontal: ajustado al tramo que ocupa ahora su cara delantera
      // (en el casco, a todo su contorno proyectado).
      const arte = g.querySelector(".arte");
      const artTop = t.esfera ? yMin : arriba;
      const artK = t.esfera ? (yMax - yMin) / (t.y1 - t.y0) : k;
      arte.setAttribute("transform", `translate(${xc} ${artTop}) scale(${sx} ${artK}) translate(${-x0} ${-t.y0})`);
      const opacidad = m.a < 0 ? 0 : Math.min(1, Math.max(0, (Math.abs(k) - 0.2) / 0.3));
      arte.style.opacity = opacidad === 1 ? "" : String(opacidad);

      const profundidad = pts.reduce((s, q) => s + q[0], 0) / pts.length + (t.sesgo || 0);
      orden.push([profundidad, g]);
    });
    // Lo más cercano al observador, encima.
    orden.sort((a, b) => a[0] - b[0]).forEach(([, g]) => cont.appendChild(g));
    $("#front-cara").setAttribute("transform", `translate(${Math.sin((ang.tronco + ang.cuello) * Math.PI / 180) * 9} 0)`);
  }

  function moverse() {
    renderRom();
    renderSegmentos();
  }

  function pararAnimacion() {
    if (anim) { cancelAnimationFrame(anim); anim = null; }
  }

  // Sube los ángulos pedidos hasta el tope de cada articulación, se mantiene y vuelve a cero.
  function probarRango() {
    pararAnimacion();
    const t0 = performance.now(), dur = 3600;
    const paso = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      const tri = p < 0.4 ? p / 0.4 : p < 0.6 ? 1 : (1 - p) / 0.4;
      const suave = tri * tri * (3 - 2 * tri);
      // Solo hasta el tope que permiten las piezas puestas. La pelvis va primero
      // porque el tope de la cadera depende de su basculación. [V0-iaet 0ad8ba8b-239b-4476-9661-8b0e80f26230]
      const orden = [...ARTICULACIONES].sort((x, y) => (y.id === "pelvis") - (x.id === "pelvis"));
      orden.forEach(a => { estado.angulos[a.id] = Math.round(tope(a) * suave); });
      moverse();
      anim = p < 1 ? requestAnimationFrame(paso) : null;
    };
    anim = requestAnimationFrame(paso);
  }

  function ponerACero() {
    pararAnimacion();
    ARTICULACIONES.forEach(a => { estado.angulos[a.id] = 0; });
    moverse();
  }

  function renderLista() {
    const sigPoner = siguientePieza(), sigQuitar = siguienteRetirada();
    $("#lista").innerHTML = TODAS.map(p => {
      const d = PIEZAS[p];
      const on = estado.puesta.has(p);
      let st;
      if (on) {
        const bloq = bloqueanRetirar(p);
        st = bloq.length
          ? `<span class="bloq">${TXT.bloqueada(nombres(bloq))}</span>`
          : TXT.puesta;
      } else {
        const falta = faltanPara(p);
        st = falta.length ? TXT.retiradaFalta(nombres(falta)) : TXT.retirada;
      }
      if (p === sigPoner) st += ` <span class="sig-chip poner">${TXT.sigPonerChip}</span>`;
      if (p === sigQuitar) st += ` <span class="sig-chip quitar">${TXT.sigQuitarChip}</span>`;
      return `
        <li class="${on ? "" : "off"}">
          <span class="nom">${d.nombre}</span>
          <span class="t">${d.tiempo} s</span>
          <span class="st">${st}</span>
          <button type="button" data-accion="${p}" aria-label="${on ? TXT.retirar : TXT.poner} ${d.nombre}">${on ? TXT.retirar : TXT.poner}</button>
        </li>`;
    }).join("");
  }

  function renderTotales() {
    const puestas = TODAS.filter(p => estado.puesta.has(p));
    const tiempo = puestas.reduce((s, p) => s + PIEZAS[p].tiempo, 0);
    const calor = puestas.reduce((s, p) => s + PIEZAS[p].calor, 0);
    const calorMax = TODAS.reduce((s, p) => s + PIEZAS[p].calor, 0);
    const pctCalor = Math.round((calor / calorMax) * 100);
    const campo = estado.puesta.has("casco") ? 100 : 200;

    $("#totales").innerHTML = `
      <div class="stat">
        <div class="n">${tiempo} s</div>
        <div class="l">${TXT.tiempoRetirar}</div>
      </div>`;

    $("#resumen-calor").innerHTML =
      TXT.resumenCalor(calor, pctCalor, campo, puestas.length, TODAS.length);

    $("#sensorial").innerHTML = `
      <div class="stat">
        <div class="n">${calor} ${TXT.unidades}</div>
        <div class="l">${TXT.calorEtiqueta(pctCalor)}</div>
        <div class="barra"><div style="width:${pctCalor}%"></div></div>
      </div>
      <div class="stat">
        <div class="n">${campo}°</div>
        <div class="l">${TXT.campoEtiqueta(estado.puesta.has("casco"))}</div>
        <div class="barra"><div style="width:${(campo / 200) * 100}%"></div></div>
      </div>
      <div class="stat">
        <div class="n">${puestas.length} / ${TODAS.length}</div>
        <div class="l">${TXT.piezasConservan}</div>
        <div class="barra"><div style="width:${(puestas.length / TODAS.length) * 100}%"></div></div>
      </div>`;
  }

  function renderAvisos() {
    const avisos = [];
    estado.puesta.forEach(p => {
      faltanPara(p).forEach(r => {
        avisos.push(TXT.aviso(PIEZAS[p].nombre, PIEZAS[r].nombre.toLowerCase(), PIEZAS[p].reqNota));
      });
    });
    $("#avisos").innerHTML = avisos.map(a => `<li>${a}</li>`).join("");
    renderResumenPuesta(avisos.length);
  }

  // Cabecera de la sección plegable: qué sigue puesto, qué se ha retirado y cuánto queda.
  function renderResumenPuesta(numAvisos) {
    const puestas = TODAS.filter(p => estado.puesta.has(p));
    const retiradas = TODAS.filter(p => !estado.puesta.has(p));
    const n = TODAS.length;
    let txt;
    if (!retiradas.length) txt = TXT.resumenCompleta(n);
    else if (!puestas.length) txt = TXT.resumenSin;
    else txt = TXT.resumenParcial(puestas.length, n, nombres(retiradas));
    if (puestas.length) txt += TXT.paraQuitar(puestas.reduce((s, p) => s + PIEZAS[p].tiempo, 0));
    if (numAvisos) txt += ` · <span class="aviso-chip">${TXT.avisosChip(numAvisos)}</span>`;
    $("#resumen-puesta").innerHTML = txt;
  }

  // Nombres cortos para las etiquetas del gráfico de dispersión.
  const ETIQUETA_CORTA = TXT.etiquetaCorta;

  function renderDispersion() {
    const W = 560, H = 260, L = 50, R = 20, T = 16, B = 36;
    const px = (x) => L + (x / 60) * (W - L - R);
    const py = (y) => H - B - (y / 100) * (H - T - B);

    let svg = "";
    [0, 20, 40, 60].forEach(x => {
      svg += `<line class="eje" x1="${px(x)}" y1="${T}" x2="${px(x)}" y2="${H - B}"/>`;
      svg += `<text class="ejes" x="${px(x)}" y="${H - B + 16}" text-anchor="middle">${x}</text>`;
    });
    [0, 50, 100].forEach(y => {
      svg += `<line class="eje" x1="${L}" y1="${py(y)}" x2="${W - R}" y2="${py(y)}"/>`;
      svg += `<text class="ejes" x="${L - 8}" y="${py(y) + 4}" text-anchor="end">${y}</text>`;
    });
    svg += `<text class="ejes" x="${(L + W - R) / 2}" y="${H - 4}" text-anchor="middle">${TXT.ejeX}</text>`;
    svg += `<text class="ejes" x="14" y="${(T + H - B) / 2}" text-anchor="middle" transform="rotate(-90 14 ${(T + H - B) / 2})">${TXT.ejeY}</text>`;

    const puntos = TODAS.map(p => {
      const d = PIEZAS[p];
      const pts = Object.values(d.penal).reduce((s, v) => s + v, 0);
      return { p, d, pts, cx: px(pts), cy: py(d.silueta), on: estado.puesta.has(p) };
    });
    puntos.forEach(q => {
      svg += `<circle data-pieza="${q.p}" class="${q.on ? "on" : "off"}" cx="${q.cx}" cy="${q.cy}" r="8" role="button" tabindex="0" aria-label="${q.d.nombre}"><title>${TXT.puntoTitulo(q.d.nombre, q.pts, q.d.silueta)}</title></circle>`;
    });

    // Etiquetas: cada una prueba posiciones alrededor de su punto y se queda con la primera
    // que no pisa otra etiqueta, otro punto ni el borde. Ancho estimado para texto de 12 px.
    const ocupado = puntos.map(q => ({ x1: q.cx - 9, y1: q.cy - 9, x2: q.cx + 9, y2: q.cy + 9 }));
    // Solape de una caja con lo ya ocupado (0 = libre); salirse del gráfico cuenta mucho.
    const solape = (c) => {
      const fuera = c.x1 < L || c.x2 > W - 2 || c.y1 < 0 || c.y2 > H - B ? 1e6 : 0;
      return fuera + ocupado.reduce((s, o) =>
        s + Math.max(0, Math.min(c.x2, o.x2) - Math.max(c.x1, o.x1)) * Math.max(0, Math.min(c.y2, o.y2) - Math.max(c.y1, o.y1)), 0);
    };
    const posiciones = [[12, 4, "start"], [-12, 4, "end"], [0, -14, "middle"], [0, 23, "middle"],
      [10, -10, "start"], [10, 19, "start"], [-10, -10, "end"], [-10, 19, "end"],
      [0, -26, "middle"], [0, 35, "middle"], [18, -20, "start"], [-18, -20, "end"], [18, 29, "start"], [-18, 29, "end"]];
    [...puntos].sort((a, b) => a.cx - b.cx).forEach(q => {
      const texto = ETIQUETA_CORTA[q.p] || q.d.nombre;
      const w = texto.length * 6.6;
      const caja = ([dx, dy, ancla]) => {
        const x = q.cx + dx, y = q.cy + dy;
        const x1 = ancla === "start" ? x : ancla === "end" ? x - w : x - w / 2;
        return { x, y, ancla, x1, y1: y - 11, x2: x1 + w, y2: y + 3 };
      };
      // La primera libre; si no hay ninguna, la que menos solapa.
      const elegida = posiciones.map(caja).map(c => [solape(c), c]).reduce((a, b) => (b[0] < a[0] ? b : a))[1];
      ocupado.push(elegida);
      svg += `<text x="${elegida.x}" y="${elegida.y}" text-anchor="${elegida.ancla}">${texto}</text>`;
    });

    $("#dispersion").innerHTML = svg;
  }

  function renderBotonCompleta() {
    const b = $('[data-preset="completa"]');
    const todo = TODAS.every(p => estado.puesta.has(p));
    b.textContent = todo ? TXT.retirarCompleta : TXT.ponerCompleta;
    b.setAttribute("aria-pressed", String(todo));
  }

  function render() {
    renderBotonCompleta();
    renderFigura();
    moverse();
    renderLista();
    renderTotales();
    renderDispersion();
    renderAvisos();
  }

  // --- Eventos ---
  document.addEventListener("click", (e) => {
    const accion = e.target.closest("[data-accion]");
    if (accion) { alternar(accion.dataset.accion); return; }
    const pieza = e.target.closest("[data-pieza]");
    if (pieza) { alternar(pieza.dataset.pieza); return; }
    const preset = e.target.closest("[data-preset]");
    if (preset) { aplicarPreset(preset.dataset.preset); }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const pieza = e.target.closest && e.target.closest("[data-pieza]");
    if (pieza) { e.preventDefault(); alternar(pieza.dataset.pieza); return; }
    // Etiquetas de siguiente pieza (son <g> del SVG, no botones nativos).
    const sig = e.target.closest && e.target.closest(".sig");
    if (sig) { e.preventDefault(); alternar(sig.dataset.accion); }
  });

  document.addEventListener("input", (e) => {
    const j = e.target.dataset && e.target.dataset.joint;
    if (!j) return;
    pararAnimacion();
    estado.angulos[j] = Number(e.target.value);
    moverse();
  });

  $("#talla").addEventListener("change", (e) => {
    estado.talla = e.target.value;
    render();
  });
  $("#probar").addEventListener("click", probarRango);
  $("#cero").addEventListener("click", ponerACero);

  $("#copiar-cita").addEventListener("click", (e) => {
    const boton = e.currentTarget;
    const texto = $("#cita").textContent.replace(/\s+/g, " ").trim();
    const hecho = () => { boton.textContent = TXT.citaCopiada; setTimeout(() => { boton.textContent = TXT.copiarCita; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(texto).then(hecho, () => {});
  });

  $("#avisos").dataset.vacio = TXT.avisosVacio;
  construirFilas();
  render();
})();
