/*
  IAET  ·  https://v0raonline.github.io/iaet/
  Copyright (c) 2026 V0ra (v0raonline)
  Licencia CC BY-NC-SA 4.0 — sin fines comerciales. https://creativecommons.org/licenses/by-nc-sa/4.0/
*/

/* EQNP-1800/01 · Lógica de la herramienta interactiva, común a todas sus versiones de idioma. */
(function () {
  "use strict";
  /* Los textos vienen de textos.<idioma>.js, que define window.TXT; aquí quedan la lógica y los números. */
  var TXT = window.TXT;
  /* Las imágenes viven junto a este script, también cuando lo carga la versión traducida desde en/. */
  var RECURSOS = document.currentScript ? document.currentScript.src.replace(/[^\/]*$/, "") : "";
  var $ = function (id) { return document.getElementById(id); };
  var nf = function (n, d) { d = d || 0; return n.toLocaleString(TXT.locale, { minimumFractionDigits: d, maximumFractionDigits: d }); };
  var NS = "http://www.w3.org/2000/svg";

  /* Constantes. Las marcadas «por citar» en el pie son referencias habituales sin fuente enlazada. */
  var C = {
    hbGL: 150, feMgPorGHb: 3.47, dens: 1.05, prot: 0.185, agua: 0.80, bolsaMl: 450,
    reservaMg: 3500, perdidaMg: 1, tanqueMax: 14000,
    desmoIngMg: 6.1, desmoAbsMg: 0.0042,
    protRef: 56, ureaRef: 30, ferRef: [8, 18], absHumano: [15, 35]
  };
  var LOGSPAN = Math.log10(50) + 2; /* absorción de 0,01 % a 50 % */
  function fracDesdeSlider(v) { return Math.pow(10, -2 + LOGSPAN * v / 1000); }
  function sliderDesdeFrac(f) { return Math.round((Math.log10(f) + 2) / LOGSPAN * 1000); }
  var F_DESMO = C.desmoAbsMg / C.desmoIngMg * 100;

  /* Tomas: sin decimales cuando la división es exacta. */
  function nfT(x) { return Math.abs(x - Math.round(x)) < 0.005 ? nf(Math.round(x), 0) : nf(x, 2); }
  function fmtPct(f) { return TXT.pct(nf(f, f < 1 ? 2 : 1)); }
  function fmtMg(mg) {
    if (mg >= 1000) return nf(mg / 1000, 2) + " g";
    if (mg >= 1) return nf(mg, mg < 10 ? 1 : 0) + " mg";
    return nf(mg * 1000, mg * 1000 < 10 ? 1 : 0) + " µg";
  }
  /* Formateadores que reciben las funciones de TXT. */
  var FMT = { nf: nf, nfT: nfT, pct: fmtPct, mg: fmtMg, C: C };

  /* Los preajustes fijan el valor exacto; el deslizador solo tiene 1000 posiciones y lo redondearía. */
  var feExacto = F_DESMO;
  function calc() {
    var L = +$("litros").value, toma = +$("toma").value, f = feExacto !== null ? feExacto : fracDesdeSlider(+$("fe").value);
    var freq = +$("freq").value, pob = +$("pob").value, dia = +$("dia").value;
    var hb = L * C.hbGL;
    var feIng = hb * C.feMgPorGHb;
    var feAbs = feIng * f / 100;
    var neto = feAbs - C.perdidaMg;
    var kg = L * C.dens;
    var prot = kg * 1000 * C.prot;
    var urea = prot / 6.25 * 60.06 / 28.01;
    var extr = L * 365 * 1000 / toma;
    var hosp = Math.ceil(extr / freq);
    return {
      L: L, toma: toma, f: f, freq: freq, pob: pob, dia: dia,
      hb: hb, feIng: feIng, feAbs: feAbs, neto: neto, fEq: C.perdidaMg / feIng * 100,
      reservas: Math.max(0, C.reservaMg + neto * dia),
      dupl: neto > 0 ? C.reservaMg / neto : null,
      agua: kg * C.agua, prot: prot, urea: urea,
      tomas: L * 1000 / toma, bolsas: L * 1000 / C.bolsaMl,
      extr: extr, hosp: hosp, pred: Math.floor(pob / hosp)
    };
  }

  /* ---- Puestos del cuerpo ---- */
  /* Puestos de la lámina: número y nivel de evidencia; el resto, en TXT.puestos. */
  var PUESTOS = [
    { n: 1, e1: "E1", e2: "E4" }, { n: 2, e1: "E1", e2: "E4" }, { n: 3, e1: "E1", e2: "E3" },
    { n: 4, e1: "E1", e2: "E3" }, { n: 5, e1: "E1", e2: "E3" }, { n: 6, e1: "E1", e2: "E3" },
    { n: 7, e1: "E1", e2: "E3" }
  ];
  PUESTOS.forEach(function (p) { var t = TXT.puestos[p.n]; for (var k in t) p[k] = t[k]; });
  var sel = 4;

  function mk(tag, attrs, parent) {
    var el = document.createElementNS(NS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }

  /* Contornos calcados de assets/hematofago.webp (1024 × 1536), en coordenadas de la lámina. */
  var CONTORNOS = {
    1: [["ellipse", { cx: 512, cy: 120, rx: 56, ry: 24 }]],
    2: [["ellipse", { cx: 512, cy: 192, rx: 36, ry: 20 }]],
    3: [["path", { d: "M601 472 L568 465 L558 458 L552 458 L551 455 L539 455 L541 471 L549 478 L548 490 L557 503 L557 521 L551 534 L536 545 L500 545 L484 557 L479 569 L478 584 L483 599 L492 609 L499 606 L495 595 L495 572 L501 562 L513 564 L513 614 L528 614 L529 581 L568 582 L589 573 L610 554 L621 531 L622 508 L618 496 L608 485 L608 478 Z" }]],
    4: [["path", { d: "M537 455 L528 455 L527 472 L511 471 L511 455 L510 471 L450 466 L429 471 L413 481 L404 492 L398 511 L399 533 L409 579 L418 579 L428 565 L447 549 L471 541 L484 533 L493 533 L494 543 L534 543 L545 537 L548 531 L541 539 L529 539 L529 507 L543 492 L546 484 L539 473 Z" }]],
    5: [["path", { d: "M450 573 L439 574 L427 583 L420 595 L416 612 L418 630 L424 643 L430 650 L442 655 L457 651 L463 640 L462 631 L453 623 L453 603 L464 598 L465 587 L458 576 Z" }], ["path", { d: "M589 578 L558 590 L559 598 L571 604 L571 623 L562 629 L560 640 L564 649 L574 655 L592 651 L596 643 L600 642 L607 622 L603 595 Z" }]],
    6: [["path", { d: "M416 664 L405 678 L394 728 L395 769 L400 794 L412 808 L430 810 L444 837 L451 837 L453 828 L487 830 L494 862 L492 895 L531 895 L535 849 L573 847 L586 842 L609 823 L620 804 L628 754 L625 695 L620 674 L613 664 L573 664 L567 669 L550 669 L549 664 L475 664 L474 668 Z" }]],
    7: [["path", { d: "M512 315 L510 319 L515 331 L515 340 L507 354 L507 368 L500 369 L493 375 L488 387 L488 397 L494 404 L501 406 L500 414 L510 423 L509 430 L516 430 L526 437 L550 444 L561 438 L566 415 L563 402 L557 394 L557 371 L562 370 L547 369 L543 381 L530 377 L521 382 L513 381 L512 372 L519 367 L521 353 L531 344 L542 344 L542 339 L539 336 L539 320 L531 322 L530 315 L526 315 L525 325 L518 326 Z" }]]
  };
  var NUMEROS = { 1: [622, 112], 2: [612, 194], 3: [592, 522], 4: [452, 505], 5: [512, 612], 6: [512, 762], 7: [528, 398] };
  var LIDERES = [[564, 116, 590, 113], [550, 192, 580, 193]];

  function dibujaCuerpo() {
    var s = $("cuerpo");
    mk("image", { href: RECURSOS + "assets/hematofago.webp", x: 0, y: 0, width: 1024, height: 1536, "aria-hidden": "true" }, s);
    LIDERES.forEach(function (l) { mk("line", { "class": "lider", x1: l[0], y1: l[1], x2: l[2], y2: l[3] }, s); });

    /* Orden de pintado: el estómago va encima del hígado, que lo solapa por detrás de los vasos. */
    [1, 2, 7, 4, 3, 5, 6].map(function (n) { return PUESTOS[n - 1]; }).forEach(function (p) {
      var g = mk("g", { "class": "hot", "data-i": p.n, role: "button", tabindex: 0, "aria-label": p.n + ". " + p.nombre }, s);
      CONTORNOS[p.n].forEach(function (c) { var a = {}; for (var k in c[1]) a[k] = c[1][k]; a["class"] = "organo"; mk(c[0], a, g); });
      var cx = NUMEROS[p.n][0], cy = NUMEROS[p.n][1];
      mk("circle", { "class": "num-circ", cx: cx, cy: cy, r: 30 }, g);
      var t = mk("text", { "class": "num", x: cx, y: cy }, g); t.textContent = p.n;
      if (p.n === 4) {
        var m = mk("g", { "class": "marca-alerta" }, g);
        mk("circle", { cx: 404, cy: 470, r: 22 }, m);
        var t2 = mk("text", { x: 404, y: 470 }, m); t2.textContent = "!";
      }
      g.addEventListener("click", function () { elige(p.n); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); elige(p.n); } });
    });

    var ul = $("puestos");
    PUESTOS.forEach(function (p) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("data-i", p.n); b.setAttribute("aria-pressed", "false");
      b.textContent = p.n + " · " + p.corto;
      b.addEventListener("click", function () { elige(p.n); });
      li.appendChild(b); ul.appendChild(li);
    });
  }

  function elige(n) { sel = n; pintaFicha(); }

  function pintaFicha() {
    var c = calc();
    var p = PUESTOS[sel - 1];
    $("f-nombre").textContent = p.n + ". " + p.nombre;
    $("r-cuerpo").textContent = TXT.rCuerpo(p.n, p.corto);
    $("f-problema").textContent = p.problema;
    var e1 = $("f-e1"); e1.textContent = p.e1; e1.className = "tag ui " + p.e1.toLowerCase();
    $("f-prec").textContent = p.prec;
    var e2 = $("f-e2"); e2.textContent = p.e2; e2.className = "tag ui " + p.e2.toLowerCase();
    $("f-falta").textContent = p.falta;
    $("f-lect").textContent = p.lect(c, FMT);
    var hots = document.querySelectorAll("#cuerpo .hot");
    for (var i = 0; i < hots.length; i++) {
      var h = hots[i], n = +h.getAttribute("data-i");
      h.classList.toggle("sel", n === sel);
      h.classList.toggle("alerta", n === 4 && c.neto > 0);
      var base = n + ". " + PUESTOS[n - 1].nombre;
      h.setAttribute("aria-label", base + (n === 4 ? (c.neto > 0 ? TXT.ariaAcumula : TXT.ariaEquilibrio) : "") + (n === sel ? TXT.ariaSeleccionado : ""));
    }
    var bs = document.querySelectorAll("#puestos button");
    for (var j = 0; j < bs.length; j++) bs[j].setAttribute("aria-pressed", String(+bs[j].getAttribute("data-i") === sel));
  }

  /* ---- Bolsas de 450 mL ---- */
  function dibujaBolsas(c) {
    var s = $("svg-bolsas");
    var t = s.querySelector("title"); s.textContent = ""; s.appendChild(t);
    for (var i = 0; i < 9; i++) {
      var x = 12 + i * 48, fill = Math.max(0, Math.min(1, c.bolsas - i));
      var g = mk("g", { "class": fill === 0 ? "vacia" : "" }, s);
      mk("line", { "class": "tubo", x1: x + 19, y1: 6, x2: x + 19, y2: 18 }, g);
      if (72 * fill - 2 > 0) mk("rect", { "class": "liquido", x: x + 2, y: 20 + 72 * (1 - fill), width: 34, height: 72 * fill - 2, rx: 3 }, g);
      mk("rect", { "class": "contorno", x: x, y: 18, width: 38, height: 74, rx: 6 }, g);
      var tx = mk("text", { x: x + 19, y: 108, "text-anchor": "middle" }, g);
      tx.textContent = fill >= 1 ? "450" : (fill > 0 ? nf(fill * 450, 0) : "");
    }
    $("bolsas-txt").textContent = TXT.bolsasTxt(c, FMT);
  }

  /* ---- Tomas: un vaso por toma; el último, punteado, si es una fracción ---- */
  function dibujaTomas(c) {
    var s = $("svg-tomas");
    var t = s.querySelector("title"); s.textContent = ""; s.appendChild(t);
    var enteras = Math.floor(c.tomas + 1e-9), resto = c.tomas - enteras;
    var total = enteras + (resto > 0.01 ? 1 : 0);
    var porFila = 15, cw = 30, ch = 46;
    var filas = Math.max(1, Math.ceil(total / porFila));
    s.setAttribute("viewBox", "0 0 450 " + (filas * ch + 4));
    for (var i = 0; i < total; i++) {
      var x0 = (450 - Math.min(total, porFila) * cw) / 2;
      var x = x0 + (i % porFila) * cw + 3, y = Math.floor(i / porFila) * ch + 4;
      /* El vaso lleno son 500 mL: tomas más pequeñas, vasos más vacíos. */
      var fill = (i < enteras ? 1 : resto) * c.toma / 500;
      var g = mk("g", { "class": i < enteras ? "" : "parcial" }, s);
      var hl = 34 * fill;
      if (hl > 1) mk("path", { "class": "liquido", d: "M" + (x + 4 + 3 * (1 - fill)) + " " + (y + 38 - hl) + " H" + (x + 20 - 3 * (1 - fill)) + " L" + (x + 18) + " " + (y + 38) + " H" + (x + 6) + " Z" }, g);
      mk("path", { "class": "vaso-c", d: "M" + (x + 1) + " " + (y + 2) + " H" + (x + 23) + " L" + (x + 19) + " " + (y + 40) + " H" + (x + 5) + " Z" }, g);
    }
    $("tomas-txt").textContent = TXT.tomasTxt(c, FMT, resto > 0.01);
    var av = $("avisos-ingesta"); av.textContent = "";
    if (c.toma > C.bolsaMl) { var li = document.createElement("li"); li.textContent = TXT.avisoToma; av.appendChild(li); }
  }

  /* ---- Depósito de hierro ---- */
  function dibujaTanque(c) {
    var s = $("svg-tanque");
    var t = s.querySelector("title"); s.textContent = ""; s.appendChild(t);
    var x0 = 36, y0 = 28, w = 90, h = 180;
    var nivel = Math.min(1, c.reservas / C.tanqueMax);
    var yN = y0 + h * (1 - C.reservaMg / C.tanqueMax);
    mk("line", { x1: x0 + w / 2, y1: 4, x2: x0 + w / 2, y2: y0, stroke: "#3e4a41", "stroke-width": 3 }, s);
    if (nivel > 0) mk("rect", { "class": "liquido", x: x0 + 2, y: y0 + h * (1 - nivel), width: w - 4, height: h * nivel - 1, rx: 3 }, s);
    mk("rect", { "class": "vaso", x: x0, y: y0, width: w, height: h, rx: 6 }, s);
    mk("line", { "class": "marca-n", x1: x0 - 8, y1: yN, x2: x0 + w + 8, y2: yN }, s);
    var a = mk("text", { x: x0 + w + 14, y: yN + 1, "class": "fuerte" }, s); a.textContent = TXT.tanqueNormal;
    var a2 = mk("text", { x: x0 + w + 14, y: yN + 14 }, s); a2.textContent = TXT.tanqueNormales;
    var b = mk("text", { x: x0 - 8, y: y0 + 4, "text-anchor": "end" }, s); b.textContent = "14 g";
    var d = mk("text", { x: x0 - 8, y: y0 + h + 4, "text-anchor": "end" }, s); d.textContent = "0";
    var tx = mk("text", { x: x0 + w + 14, y: y0 + h * (1 - nivel) + (nivel < 0.5 ? -6 : 14) }, s);
    tx.textContent = nf(c.reservas / 1000, 1) + " g";
    $("v-dia").textContent = TXT.dias(c.dia);
    var veces = c.reservas / C.reservaMg;
    var txt;
    if (c.neto > 0) {
      txt = TXT.tanqueAcumula(c, FMT, veces, c.reservas >= C.tanqueMax);
    } else {
      txt = TXT.tanqueEquilibrio(c, FMT, veces);
    }
    $("tanque-txt").textContent = txt;
  }

  /* ---- Escala logarítmica frente a Desmodus ---- */
  function dibujaLog(c) {
    var s = $("svg-log");
    var t = s.querySelector("title"); s.textContent = ""; s.appendChild(t);
    var x0 = 150, x1 = 500, dec = 7; /* de 1 µg a 10 g */
    var px = function (mg) { return x0 + (Math.log10(mg) + 3) / dec * (x1 - x0); };
    var ticks = [["1 µg", 0.001], ["10 µg", 0.01], ["100 µg", 0.1], ["1 mg", 1], ["10 mg", 10], ["100 mg", 100], ["1 g", 1000], ["10 g", 10000]];
    ticks.forEach(function (k) {
      var x = px(k[1]);
      mk("line", { "class": "rejilla", x1: x, y1: 14, x2: x, y2: 176 }, s);
      var tt = mk("text", { x: x, y: 194, "text-anchor": "middle" }, s); tt.textContent = k[0];
    });
    mk("line", { "class": "eje", x1: x0, y1: 176, x2: x1, y2: 176 }, s);
    var filas = [
      [TXT.logFilas[0], C.desmoIngMg, "b-desmo"],
      [TXT.logFilas[1], C.desmoAbsMg, "b-desmo"],
      [TXT.logFilas[2], c.feIng, "b-humano"],
      [TXT.logFilas[3], c.feAbs, "b-humano"]
    ];
    filas.forEach(function (f, i) {
      var y = 24 + i * 38;
      var lab = mk("text", { x: x0 - 8, y: y + 15, "text-anchor": "end", "class": "fuerte" }, s); lab.textContent = f[0];
      var xf = Math.max(x0 + 2, px(Math.max(f[1], 0.001)));
      mk("rect", { "class": f[2], x: x0, y: y, width: xf - x0, height: 22, rx: 2 }, s);
      var val = mk("text", { x: Math.min(xf + 6, 470), y: y + 15 }, s); val.textContent = fmtMg(f[1]);
    });
    $("log-txt").textContent = TXT.logTxt(c, FMT, F_DESMO);
  }

  /* ---- Hospedadores ---- */
  function dibujaHosp(c) {
    var s = $("svg-hosp");
    s.textContent = "";
    var tt = mk("title", {}, s); tt.textContent = TXT.hospTitulo;
    var sym = mk("symbol", { id: "persona", viewBox: "0 0 12 18" }, s);
    mk("circle", { "class": "persona", cx: 6, cy: 4, r: 3 }, sym);
    mk("path", { "class": "persona", d: "M1 17 V11 Q1 8 4 8 H8 Q11 8 11 11 V17 Z" }, sym);
    var k = [1, 5, 10, 25, 50, 100].filter(function (v) { return c.hosp / v <= 132; })[0];
    var n = c.hosp / k, enteras = Math.floor(n), resto = n - enteras;
    var total = enteras + (resto > 0.001 ? 1 : 0);
    var cols = 22, cw = 20, ch = 26;
    var filas = Math.ceil(total / cols);
    s.setAttribute("viewBox", "0 0 440 " + (filas * ch + 6));
    for (var i = 0; i < total; i++) {
      var x = (i % cols) * cw + 4, y = Math.floor(i / cols) * ch + 4;
      var g = mk("g", { "class": i >= enteras ? "parcial" : "" }, s);
      mk("use", { href: "#persona", x: x, y: y, width: 12, height: 18 }, g);
    }
    $("hosp-txt").textContent = TXT.hospTxt(k, resto > 0.001);
    $("s-extr").textContent = nf(c.extr, 0);
    $("l-extr").textContent = TXT.tomasAno(c.toma);
    $("s-host").textContent = nf(c.hosp, 0);
    $("s-pred").textContent = nf(c.pred, 0);
  }

  function pintaAvisos(c) {
    var fe = $("avisos-fe"), ho = $("avisos-hosp"); fe.textContent = ""; ho.textContent = "";
    var add = function (ul, t) { var li = document.createElement("li"); li.textContent = t; ul.appendChild(li); };
    if (c.neto > 0) add(fe, TXT.avisoFe(c, FMT));
    if (c.pred < 1) add(ho, TXT.avisoHosp);
  }

  function update() {
    var c = calc();
    $("v-litros").textContent = nf(c.L, 1) + " L";
    var ecos = document.querySelectorAll(".eco-litros");
    for (var e = 0; e < ecos.length; e++) ecos[e].textContent = nf(c.L, 1) + " L";
    $("v-toma").textContent = c.toma + " mL";
    $("v-fe").textContent = fmtPct(c.f);
    $("v-freq").textContent = TXT.vecesAno(c.freq);
    $("v-pob").textContent = nf(c.pob, 0);
    $("s-hb").textContent = nf(c.hb, 0) + " g";
    $("s-fe").textContent = nf(c.feIng / 1000, 2) + " g";
    $("s-prot").textContent = nf(c.prot, 0) + " g";
    var pos = Math.max(0, Math.min(100, (Math.log10(c.fEq) + 2) / LOGSPAN * 100));
    $("permitido").style.width = pos + "%";
    $("marca-eq").style.left = pos + "%";
    $("fe").setAttribute("aria-valuetext", TXT.feValor(c, FMT));
    $("r-ingesta").textContent = TXT.rIngesta(c, FMT);
    $("r-hosp").textContent = TXT.rHosp(c, FMT);
    $("r-reservas").textContent = TXT.rReservas(c, FMT);
    $("r-log").textContent = TXT.rLog(c, FMT);
    dibujaBolsas(c); dibujaTomas(c); dibujaTanque(c); dibujaLog(c); dibujaHosp(c); pintaAvisos(c); pintaFicha();
  }

  function pon(id, v) { $(id).value = v; }
  function preset(f) {
    pon("litros", 2.5); pon("toma", 400); pon("freq", 3); pon("pob", 10000); pon("dia", 30);
    pon("fe", sliderDesdeFrac(f)); feExacto = f; update();
  }
  $("fe").addEventListener("input", function () { feExacto = null; });
  ["litros", "toma", "fe", "freq", "pob", "dia"].forEach(function (id) { $(id).addEventListener("input", update); });
  $("p-expediente").addEventListener("click", function () { preset(F_DESMO); });
  $("p-humano").addEventListener("click", function () { pon("fe", sliderDesdeFrac(20)); feExacto = 20; update(); });
  $("p-desmodus").addEventListener("click", function () { pon("fe", sliderDesdeFrac(F_DESMO)); feExacto = F_DESMO; update(); });

  $("copiar-cita").addEventListener("click", function (e) {
    var boton = e.currentTarget;
    var texto = $("cita").textContent.replace(/\s+/g, " ").trim();
    var hecho = function () { boton.textContent = TXT.citaCopiada; setTimeout(function () { boton.textContent = TXT.copiarCita; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(texto).then(hecho, function () {});
  });

  /* ---- Comparador de hematófagos ----
     e: "e1" documentado · "e3" extrapolación o invento (E3–E4) · "nc" no consta en el expediente.
     cita: true = conocimiento general que el expediente no referencia; queda «por citar». */
  var PROBLEMAS = ["hemo", "agua", "vitb", "busca", "gusto", "patog"].map(function (id) { return { id: id, nombre: TXT.problemas[id] }; });
  var NC = { e: "nc" };
  var ESPECIES = [
    { id: "mosquito", img: "assets/mosquito.webp", s: { hemo: { e: "e1" }, agua: NC, vitb: { e: "nc", cita: true },
      busca: { e: "e1" }, gusto: NC, patog: { e: "e1", cita: true } } },
    { id: "garrapata", img: "assets/garrapata.webp", s: { hemo: { e: "e1" }, agua: NC, vitb: { e: "e1" },
      busca: NC, gusto: NC, patog: { e: "e1", cita: true } } },
    { id: "triatomino", img: "assets/triatomino.webp", s: { hemo: { e: "e1" }, agua: NC, vitb: { e: "e1" },
      busca: NC, gusto: NC, patog: { e: "e1", cita: true } } },
    { id: "desmodus", img: "assets/desmodus.webp", s: { hemo: { e: "e1" }, agua: { e: "e1" }, vitb: { e: "e1" },
      busca: { e: "e1" }, gusto: { e: "e1" }, patog: { e: "e1" } } },
    { id: "humanoide", img: "assets/hematofago.webp", hipotetica: true, s: { hemo: { e: "e3" }, agua: { e: "e3" }, vitb: { e: "e3" },
      busca: { e: "e3" }, gusto: { e: "e3" }, patog: { e: "e3" } } }
  ];
  /* Textos de TXT.especies; lo que no tiene texto propio dice «No consta en el expediente». */
  ESPECIES.forEach(function (e) {
    var t = TXT.especies[e.id];
    e.nombre = t.nombre; e.latin = t.latin;
    for (var p in e.s) e.s[p] = { e: e.s[p].e, cita: e.s[p].cita, t: t.s[p] || TXT.noConsta };
  });
  var ESTADO = TXT.estado;
  var probSel = "hemo";
  var refsComp = [];

  function construyeComparador() {
    var cont = $("problemas");
    PROBLEMAS.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = p.nombre; b.setAttribute("data-p", p.id);
      b.addEventListener("click", function () { eligeProblema(p.id); });
      cont.appendChild(b);
    });
    var esp = $("especies");
    ESPECIES.forEach(function (e) {
      var art = document.createElement("article");
      art.className = "especie" + (e.hipotetica ? " hipotetica" : "");
      var ret = document.createElement("div"); ret.className = "retrato";
      var sin = document.createElement("span"); sin.className = "sin-img"; sin.textContent = TXT.sinImagen;
      var img = document.createElement("img");
      img.alt = TXT.imagenAlt(e.nombre); img.width = 400; img.height = 400; img.loading = "lazy";
      if (e.hipotetica) img.className = "busto";
      img.addEventListener("load", function () { sin.hidden = true; });
      img.addEventListener("error", function () { img.hidden = true; sin.hidden = false; });
      ret.appendChild(img); ret.appendChild(sin); sin.hidden = true;
      img.src = RECURSOS + e.img;
      var h = document.createElement("h3"); h.textContent = e.nombre;
      var lat = document.createElement("p"); lat.className = "latin"; lat.textContent = e.latin;
      var ul = document.createElement("ul"); ul.className = "pilotos";
      var botones = {};
      PROBLEMAS.forEach(function (p) {
        var c = e.s[p.id];
        var li = document.createElement("li");
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", p.nombre + ": " + ESTADO[c.e]);
        b.title = p.nombre + ": " + ESTADO[c.e];
        var dot = document.createElement("span"); dot.className = "piloto " + c.e; dot.setAttribute("aria-hidden", "true");
        b.appendChild(dot);
        b.addEventListener("click", function () { eligeProblema(p.id); });
        li.appendChild(b); ul.appendChild(li); botones[p.id] = b;
      });
      var sol = document.createElement("p"); sol.className = "sol";
      var n = PROBLEMAS.filter(function (p) { return e.s[p.id].e === "e1"; }).length;
      var cuenta = document.createElement("p"); cuenta.className = "cuenta";
      cuenta.textContent = e.hipotetica ? TXT.cuentaHipotetica : TXT.cuenta(n);
      art.appendChild(ret); art.appendChild(h); art.appendChild(lat); art.appendChild(ul); art.appendChild(sol); art.appendChild(cuenta);
      esp.appendChild(art);
      refsComp.push({ e: e, sol: sol, botones: botones });
    });
    eligeProblema(probSel);
  }

  function eligeProblema(id) {
    probSel = id;
    var bs = $("problemas").querySelectorAll("button");
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", String(bs[i].getAttribute("data-p") === id));
    refsComp.forEach(function (r) {
      var c = r.e.s[id];
      r.sol.textContent = "";
      var tag = document.createElement("span"); tag.className = "tag ui"; tag.style.marginLeft = "0";
      tag.textContent = TXT.etiquetaEstado[c.e];
      r.sol.appendChild(tag); r.sol.appendChild(document.createTextNode(" " + c.t));
      if (c.cita) { var pc = document.createElement("span"); pc.className = "pendiente"; pc.textContent = TXT.porCitar; r.sol.appendChild(document.createTextNode(" ")); r.sol.appendChild(pc); }
      for (var k in r.botones) r.botones[k].classList.toggle("actual", k === id);
    });
  }

  /* ---- Cadena de la hipótesis hormonal (apartado 2.3) ---- */
  var ESLABONES = ["e2", "e2", "e3", "e4", "e4"].map(function (e, i) {
    var t = TXT.eslabones[i]; return { e: e, tag: t.tag, t: t.t, x: t.x };
  });
  var CX = [110, 290, 530, 710, 890];
  var esSel = 3;

  function construyeCadena() {
    var s = $("svg-cadena");
    mk("path", { "class": "grieta", d: "M404 46 L416 62 L404 78 L416 94 L404 110" }, s);
    var r = mk("text", { "class": "rotura", x: 410, y: 22 }, s); r.textContent = TXT.rotura;
    ESLABONES.forEach(function (es, i) {
      var g = mk("g", { "class": "eslabon " + es.e, role: "button", tabindex: 0, "data-i": i + 1,
        "aria-label": TXT.eslabonAria(i + 1, es.tag, es.t) }, s);
      mk("ellipse", { "class": "anillo", cx: CX[i], cy: 78, rx: 100, ry: i % 2 ? 30 : 46 }, g);
      mk("circle", { "class": "num-c", cx: CX[i], cy: 78, r: 22 }, g);
      var t = mk("text", { "class": "num-t", x: CX[i], y: 78 }, g); t.textContent = i + 1;
      g.addEventListener("click", function () { eligeEslabon(i + 1); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); eligeEslabon(i + 1); } });
    });
    eligeEslabon(esSel);
  }
  function eligeEslabon(n) {
    esSel = n;
    var es = ESLABONES[n - 1];
    $("es-titulo").textContent = TXT.eslabonTitulo(n, es.tag, es.t);
    $("es-texto").textContent = es.x;
    var gs = document.querySelectorAll("#svg-cadena .eslabon");
    for (var i = 0; i < gs.length; i++) gs[i].classList.toggle("sel", +gs[i].getAttribute("data-i") === n);
  }

  /* ---- Mapa de lagunas: factor × nivel (A composición, B señal, C sabor) ---- */
  /* Estado de cada casilla (factor × nivel); los textos, en TXT.factores. */
  var FACTORES = [
    { id: "individual", a: "laguna", b: "e2", c: "laguna" },
    { id: "nutricion", a: "laguna", b: "laguna", c: "laguna" },
    { id: "edad", a: "e1", b: "laguna", c: "laguna" },
    { id: "sexo", a: "e1", b: "e2", c: "laguna" },
    { id: "hormonal", a: "laguna", b: "contra", c: "laguna" },
    { id: "estres", a: "laguna", b: "laguna", c: "laguna" },
    { id: "medicacion", a: "laguna", b: "e1", c: "laguna" }
  ].map(function (x) {
    var t = TXT.factores[x.id], o = { f: t.f };
    ["a", "b", "c"].forEach(function (k) { o[k] = [x[k], t[k] || TXT.lagunaDefecto]; });
    return o;
  });
  var NIVELES = ["a", "b", "c"].map(function (k) { return [k, TXT.niveles[k]]; });
  var ETIQ = TXT.etiqueta;
  var ETIQ_CORTO = TXT.etiquetaCorta;

  function construyeMapa() {
    var tb = $("mapa").querySelector("tbody");
    FACTORES.forEach(function (fa) {
      var tr = document.createElement("tr");
      var th = document.createElement("th"); th.scope = "row"; th.textContent = fa.f; tr.appendChild(th);
      NIVELES.forEach(function (nv) {
        var c = fa[nv[0]];
        var td = document.createElement("td");
        var b = document.createElement("button"); b.type = "button"; b.className = "c-" + c[0];
        var sp = document.createElement("span"); sp.className = "largo"; sp.textContent = ETIQ[c[0]]; b.appendChild(sp);
        var sc = document.createElement("span"); sc.className = "corto"; sc.textContent = ETIQ_CORTO[c[0]]; b.appendChild(sc);
        b.setAttribute("aria-label", fa.f + ", " + nv[1] + ": " + ETIQ[c[0]]);
        b.addEventListener("click", function () {
          var prev = $("mapa").querySelector("button.sel"); if (prev) prev.classList.remove("sel");
          b.classList.add("sel");
          $("mapa-txt").textContent = fa.f + " · " + nv[1] + ": " + ETIQ[c[0]] + ". " + c[1];
        });
        td.appendChild(b); tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    var cuenta = NIVELES.map(function (nv) {
      return TXT.mapaNivel(nv[1].split(" · ")[1], FACTORES.filter(function (fa) { return fa[nv[0]][0] !== "laguna"; }).length, FACTORES.length);
    });
    $("mapa-txt").textContent = TXT.mapaCuenta(cuenta);
  }

  dibujaCuerpo();
  construyeComparador();
  construyeCadena();
  construyeMapa();
  update();
})();
