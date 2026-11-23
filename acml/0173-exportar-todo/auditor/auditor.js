/*
  IAET  ·  https://v0raonline.github.io/iaet/
  Copyright (c) 2026 V0ra (v0raonline)
  Licencia CC BY-NC-SA 4.0 — sin fines comerciales. https://creativecommons.org/licenses/by-nc-sa/4.0/
*/

/* ACML-0173 · Auditor · Lógica de la página, común a todas sus versiones de idioma.
   Los textos vienen de textos.<idioma>.js (window.TXT_AUDITOR); la lectura del zip, de
   zipleer.js, y el cruce, de auditor-chatgpt.js. Aquí solo se pinta. */
(() => {
  "use strict";
  const T = window.TXT_AUDITOR;
  const $ = (id) => document.getElementById(id);
  const n = (x) => (x || 0).toLocaleString(T.numeros);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let informe = null;

  function estado(texto, error) { $("estado").textContent = texto; $("estado").className = "ui" + (error ? " error" : ""); }

  async function auditar(fichero) {
    $("resultado").hidden = true;
    informe = null;
    if (!/\.zip$/i.test(fichero.name)) { estado(T.noEsZip, true); return; }
    try {
      estado(T.leyendoIndice);
      const avisos = [];
      const lista = await ZipLeer.recorrer(ZipLeer.desdeBlob(fichero), avisos);
      if (!AuditorChatGPT.esChatGPT(lista)) { estado(T.noChatGPT, true); return; }
      informe = await AuditorChatGPT.auditar(lista, ZipLeer, (clave, ...v) => estado(T.progreso[clave](...v)));
      informe.avisos = avisos;
      pintar(informe, fichero.name);
      estado(avisos.length ? T.hechoAvisos(avisos) : T.hecho);
    } catch (e) {
      // Método 99: cifrado AES. El navegador no tiene con qué abrirlo.
      estado(e.metodo === 99 ? T.cifrado : T.noLeido(e.message), true);
    }
  }

  // conId: la última columna es un identificador del export y va en monoespaciada.
  function tabla(id, cabeceras, filas, conId) {
    $(id).innerHTML = "<thead><tr>" + cabeceras.map((c) => "<th>" + esc(c) + "</th>").join("") + "</tr></thead><tbody>"
      + filas.map((f) => "<tr>" + f.map((c, i) => "<td" + (conId && i === f.length - 1 ? ' class="id"' : "") + ">" + esc(c) + "</td>").join("") + "</tr>").join("")
      + "</tbody>";
  }

  function pintar(inf, nombre) {
    const bib = inf.biblioteca.sinFichero, pun = inf.punteros.sinFichero;
    const faltan = bib.length + pun.length;
    $("titulo-resultado").textContent = T.titulo(inf.pedido ? inf.pedido.slice(0, 10) : "", nombre);
    const valores = [inf.conversaciones, inf.ficheros, inf.biblioteca.vivas, faltan];
    $("cifras").innerHTML = valores.map((v, i) =>
      '<div class="stat' + (i === 3 && faltan ? " mal" : "") + '"><div class="n">' + n(v) + '</div><div class="l">' + esc(T.cifras[i]) + "</div></div>").join("");

    $("txt-biblioteca").textContent = bib.length ? T.biblioteca(n(bib.length), n(inf.biblioteca.vivas)) : T.bibliotecaCero;
    $("det-biblioteca").hidden = !bib.length;
    tabla("tabla-biblioteca", T.bibliotecaCols, bib.map((e) => [e.nombre, e.tipo, e.fecha, e.file_id]), true);

    const porHilo = {};
    for (const p of pun) {
      const h = (porHilo[p.hilo] = porHilo[p.hilo] || { n: 0, tuyas: 0, solo: p.solo_proyecto });
      h.n++;
      if (p.quien === "user") h.tuyas++;
    }
    const tuyas = pun.filter((p) => p.quien === "user").length;
    $("txt-punteros").textContent = pun.length ? T.punteros(n(pun.length), n(tuyas)) : T.punterosCero;
    $("det-punteros").hidden = !pun.length;
    tabla("tabla-punteros", T.punterosCols,
      Object.entries(porHilo).sort((a, b) => b[1].n - a[1].n).map(([h, v]) => [h || T.sinTitulo, n(v.n), n(v.tuyas), v.solo ? T.si : ""]));

    const h = inf.hilos;
    $("txt-solo").textContent = h.soloProyecto ? T.solo(n(h.soloProyecto), n(h.proyectosSolo)) : T.soloCero;

    const d = inf.declarado, herr = inf.mensajesHerramientas;
    $("txt-declarado").textContent = !d.existe
      ? T.sinManifiesto(n(herr))
      : T.declarado({ omisiones: n(d.omisiones), redacciones: n(d.redacciones), incompletos: n(d.incompletos), avisos: n(d.avisos) }, n(herr), herr > 0);
    $("resultado").hidden = false;
    $("resultado").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function csv() {
    if (!informe) return;
    const q = (v) => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
    const filas = [T.csvCols];
    for (const e of informe.biblioteca.sinFichero) filas.push([T.csvBiblioteca, e.file_id, e.nombre, e.fecha, "", ""]);
    for (const p of informe.punteros.sinFichero) filas.push([T.csvCitado, p.file_id, p.hilo || T.sinTitulo, p.fecha, p.quien, p.solo_proyecto ? T.csvSi : T.csvNo]);
    // El BOM delante: sin él, Excel abre el CSV como ANSI y destroza los acentos.
    const blob = new Blob(["﻿" + filas.map((f) => f.map(q).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = T.csvFichero + (informe.pedido ? "_" + informe.pedido.slice(0, 10) : "") + ".csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  $("fichero").addEventListener("change", (e) => e.target.files[0] && auditar(e.target.files[0]));
  const zona = $("soltar");
  zona.addEventListener("dragover", (e) => { e.preventDefault(); zona.classList.add("encima"); });
  zona.addEventListener("dragleave", () => zona.classList.remove("encima"));
  zona.addEventListener("drop", (e) => { e.preventDefault(); zona.classList.remove("encima"); if (e.dataTransfer.files[0]) auditar(e.dataTransfer.files[0]); });
  $("csv").addEventListener("click", csv);
})();
