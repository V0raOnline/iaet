/*
  IAET  ·  https://v0raonline.github.io/iaet/
  Copyright (c) 2026 V0ra (v0raonline)
  Licencia CC BY-NC-SA 4.0 — sin fines comerciales. https://creativecommons.org/licenses/by-nc-sa/4.0/
*/

/* ACML-0173 · Textos que pinta motor.js, en inglés británico (traducción de textos.es.js,
   mismas claves). Los datos del registro van aparte, en datos.en.js. */
window.TXT = {
  fecha: (a, m, d) => d + " " + ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][m - 1] + " " + a,
  // Valor de «falta» de un proveedor aún sin comprobar, tal como viene en datos.en.js.
  sinComprobar: "Not yet checked",
  vacio: "No entries. ACML clearance: compliant, for now.",

  // Resumen.
  incompletos: (n, total) => n + " of " + total,
  incompletosEtiqueta: "exports checked arrive incomplete",
  pendientes: (lista) => " (" + lista + " pending)",
  dias: (n) => n + (n === 1 ? " day" : " days"),
  proximoPlazo: "until the next deadline",
  enPlazo: "formal requests within their deadline",

  // Matriz de proveedores.
  via: "Official route",
  formato: "Format",
  trae: "What it includes",
  falta: "What is missing",
  ultimoExport: "Last export analysed",

  // Plazos.
  quedan: (d) => d + (d === 1 ? " day left" : " days left"),
  venceHoy: "due today",
  vencido: (d) => "overdue by " + d + (d === 1 ? " day" : " days"),
  desde: (fecha) => " (since " + fecha + ")",

  // Cronología y términos.
  tipos: { hallazgo: "finding", envio: "sent", respuesta: "reply", publicacion: "published" },
  rgpd: "GDPR: ",

  // Cita.
  copiarCita: "Copy citation",
  citaCopiada: "Citation copied"
};
