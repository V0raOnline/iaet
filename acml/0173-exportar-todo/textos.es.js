/*
  IAET  ·  https://v0raonline.github.io/iaet/
  Copyright (c) 2026 V0ra (v0raonline)
  Licencia CC BY-NC-SA 4.0 — sin fines comerciales. https://creativecommons.org/licenses/by-nc-sa/4.0/
*/

/* ACML-0173 · Textos que pinta motor.js, en español (original). La traducción vive en
   textos.en.js con las mismas claves. Los datos del registro van aparte, en datos.js. */
window.TXT = {
  fecha: (a, m, d) => d + " de " + ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"][m - 1] + " de " + a,
  // Valor de «falta» de un proveedor aún sin comprobar, tal como viene en los datos de este idioma.
  sinComprobar: "Sin comprobar",
  vacio: "Sin registros. Visado ACML: conforme, de momento.",

  // Resumen.
  incompletos: (n, total) => n + " de " + total,
  incompletosEtiqueta: "exports comprobados llegan incompletos",
  pendientes: (lista) => " (" + lista + ", pendiente)",
  dias: (n) => n + " días",
  proximoPlazo: "hasta el próximo plazo",
  enPlazo: "solicitudes formales en plazo",

  // Matriz de proveedores.
  via: "Vía oficial",
  formato: "Formato",
  trae: "Qué trae",
  falta: "Qué falta",
  ultimoExport: "Último export analizado",

  // Plazos.
  quedan: (d) => "quedan " + d + " días",
  venceHoy: "vence hoy",
  vencido: (d) => "vencido hace " + d + " días",
  desde: (fecha) => " (desde el " + fecha + ")",

  // Cronología y términos.
  tipos: { hallazgo: "hallazgo", envio: "enviado", respuesta: "respuesta", publicacion: "publicado" },
  rgpd: "RGPD: ",

  // Cita.
  copiarCita: "Copiar cita",
  citaCopiada: "Cita copiada"
};
