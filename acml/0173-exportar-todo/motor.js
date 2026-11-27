/*
  IAET  ·  https://v0raonline.github.io/iaet/
  Copyright (c) 2026 V0ra (v0raonline)
  Licencia CC BY-NC-SA 4.0 — sin fines comerciales. https://creativecommons.org/licenses/by-nc-sa/4.0/
*/

/* ACML-0173 · Lógica del registro de seguimiento, común a todas sus versiones de idioma. */
(() => {
  // Los textos de la interfaz vienen de textos.<idioma>.js (window.TXT); los del registro, de datos.js
  // o datos.en.js (window.MISION). Aquí solo queda la lógica.
  const M = window.MISION, TXT = window.TXT;
  // Campos que la traducción aún no tiene y salen en español (los lista el generador de datos).
  const SIN_TRADUCIR = new Set(M.sinTraducir || []);
  const SEM = { rojo: "sem-rojo", ambar: "sem-ambar", verde: "sem-verde", gris: "sem-gris" };
  const nombre = Object.fromEntries(M.proveedores.map(p => [p.id, p.nombre]));
  const SIN = TXT.sinComprobar;

  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const enLetra = iso => { if (!iso) return "—"; const [a, m, d] = iso.split("-").map(Number); return TXT.fecha(a, m, d); };
  // Un campo del registro, escapado; si la traducción no lo tiene, sale en español y marcado.
  const campo = (ruta, s) => SIN_TRADUCIR.has(ruta) ? '<span lang="es">' + esc(s) + "</span>" : esc(s);
  // Días hasta una fecha, contados en fechas locales para que el cambio de hora no reste uno. [V0-iaet 0ad8ba8b-239b-4476-9661-8b0e80f26230]
  const dias = iso => { const [a, m, d] = iso.split("-").map(Number); const hoy = new Date(); const h = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    return Math.round((new Date(a, m - 1, d) - h) / 86400000); };

  function pintar() {
    document.getElementById("m-actualizado").textContent = enLetra(M.actualizado);

    // Incompleto es todo lo comprobado que no está en verde: el ámbar también tiene su hueco.
    const comprobados = M.proveedores.filter(p => p.falta !== SIN);
    const incompletos = comprobados.filter(p => p.estado !== "verde").length;
    const pendientes = M.proveedores.filter(p => p.falta === SIN).map(p => p.nombre.split(" ")[0]);
    const abiertos = M.plazos.map(p => dias(p.vence)).filter(d => d >= 0).sort((a, b) => a - b);
    document.getElementById("totales").innerHTML =
      '<div class="stat"><div class="n">' + TXT.incompletos(incompletos, comprobados.length) + '</div><div class="l">' + TXT.incompletosEtiqueta +
        (pendientes.length ? TXT.pendientes(esc(pendientes.join(", "))) : "") + "</div></div>" +
      '<div class="stat"><div class="n">' + (abiertos.length ? TXT.dias(abiertos[0]) : "—") + '</div><div class="l">' + TXT.proximoPlazo + '</div></div>' +
      '<div class="stat"><div class="n">' + abiertos.length + '</div><div class="l">' + TXT.enPlazo + '</div></div>';

    document.getElementById("matriz").innerHTML = M.proveedores.map((p, i) =>
      '<li class="ficha"><div class="cabeza-ficha"><h3>' + esc(p.nombre) + '</h3><span class="sem ' + SEM[p.estado] + '">' + campo("proveedores." + i + ".estadoTexto", p.estadoTexto) + "</span></div>" +
      "<dl><div><dt>" + TXT.via + "</dt><dd>" + campo("proveedores." + i + ".via", p.via) + "</dd></div>" +
      "<div><dt>" + TXT.formato + "</dt><dd>" + campo("proveedores." + i + ".formato", p.formato) + "</dd></div>" +
      "<div><dt>" + TXT.trae + "</dt><dd>" + campo("proveedores." + i + ".trae", p.trae) + "</dd></div>" +
      "<div><dt>" + TXT.falta + "</dt><dd>" + campo("proveedores." + i + ".falta", p.falta) + "</dd></div>" +
      "<div><dt>" + TXT.ultimoExport + "</dt><dd>" + enLetra(p.ultimoExport) + "</dd></div></dl></li>").join("");

    document.getElementById("plazos").innerHTML = M.plazos.map((p, i) => [p, i]).sort(([a], [b]) => a.vence.localeCompare(b.vence)).map(([p, i]) => {
      const d = dias(p.vence);
      const cuenta = d > 0 ? TXT.quedan(d) : d === 0 ? TXT.venceHoy : TXT.vencido(-d);
      return '<li><span class="f">' + esc(p.vence) + '</span><span class="t"><strong>' + esc(nombre[p.prov]) + "</strong> · " + campo("plazos." + i + ".base", p.base) +
        TXT.desde(enLetra(p.desde)) + '<span class="meta"><span class="chip' + (d <= 7 ? " chip-aviso" : "") + '"><span class="cuenta">' + cuenta + "</span></span></span></span></li>";
    }).join("");

    const fp = document.getElementById("f-prov").value;
    const TIPO = TXT.tipos;
    // Más reciente arriba; dentro del mismo día, el último apuntado primero.
    document.getElementById("cronologia").innerHTML = M.eventos.map((e, i) => [e, i]).filter(([e]) => !fp || e.prov === fp)
      .sort(([a, i], [b, j]) => b.fecha.localeCompare(a.fecha) || j - i).map(([e, i]) =>
      '<li><span class="f">' + esc(e.fecha) + '</span><span class="t">' + campo("eventos." + i + ".texto", e.texto) +
      '<span class="meta"><span class="chip">' + esc(nombre[e.prov]) + '</span><span class="chip">' + esc(TIPO[e.tipo] || e.tipo) + "</span></span></span></li>").join("");

    document.getElementById("pruebas").innerHTML = M.pruebas.map((p, i) =>
      '<li><span class="f">' + esc(p.id) + '</span><span class="t"><strong>' + campo("pruebas." + i + ".titulo", p.titulo) + "</strong><br>" + campo("pruebas." + i + ".demuestra", p.demuestra) +
      '<span class="meta"><span class="chip">' + esc(nombre[p.prov]) + "</span></span></span></li>").join("");

    document.getElementById("terminos").innerHTML = M.terminos.map((t, i) =>
      '<li><span class="f">' + esc(nombre[t.prov].split(" ")[0]) + '</span><span class="t"><blockquote>' + esc(t.cita) + "</blockquote>" +
      campo("terminos." + i + ".lectura", t.lectura) + '<span class="meta"><span class="chip">' + campo("terminos." + i + ".fecha", t.fecha) + '</span><span class="chip">' + TXT.rgpd + esc(t.articulos) + "</span></span></span></li>").join("");
  }

  document.querySelectorAll(".vacio").forEach(ul => { ul.dataset.vacio = TXT.vacio; });
  const sel = document.getElementById("f-prov");
  M.proveedores.forEach(p => sel.add(new Option(p.nombre, p.id)));
  sel.addEventListener("change", pintar);
  pintar();

  document.getElementById("copiar-cita").addEventListener("click", (e) => {
    const boton = e.currentTarget;
    const texto = document.getElementById("cita").textContent.replace(/\s+/g, " ").trim();
    const hecho = () => { boton.textContent = TXT.citaCopiada; setTimeout(() => { boton.textContent = TXT.copiarCita; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(texto).then(hecho, () => {});
  });
})();
