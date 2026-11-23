/*
  IAET  ·  https://v0raonline.github.io/iaet/
  Copyright (c) 2026 V0ra (v0raonline)
  Licencia CC BY-NC-SA 4.0 — sin fines comerciales. https://creativecommons.org/licenses/by-nc-sa/4.0/
*/

/* ACML-0173 · Auditor · Textos que pinta auditor.js, en español (original). La traducción vive
   en textos.en.js con las mismas claves. Los mensajes del lector de zip tienen los suyos por
   defecto en español dentro de zipleer.js. */
window.TXT_AUDITOR = {
  numeros: "es-ES",

  // Estado mientras lee.
  noEsZip: "Eso no es un .zip. Suelta el zip tal como te lo descargaste.",
  leyendoIndice: "Leyendo el índice del zip…",
  progreso: {
    biblioteca: () => "Leyendo la biblioteca…",
    conversaciones: (k, n) => "Leyendo conversaciones (" + k + " de " + n + ")…",
  },
  noChatGPT: "No parece un export de ChatGPT (no encuentro sus conversaciones ni su biblioteca). Grok, Copilot y los demás, en preparación.",
  cifrado: "Este zip está cifrado con contraseña: descomprímelo antes con 7-Zip y vuelve a comprimirlo sin contraseña.",
  noLeido: (e) => "No he podido leerlo: " + e,
  hecho: "Hecho. Nada ha salido de tu ordenador.",
  hechoAvisos: (a) => "Hecho, con avisos: " + a.join(" · "),

  // Resultado.
  titulo: (pedido, nombre) => "Export de ChatGPT" + (pedido ? " · pedido el " + pedido : "") + " · " + nombre,
  cifras: ["conversaciones", "ficheros en el zip", "archivos de tu biblioteca", "citados sin fichero"],

  biblioteca: (n, vivas) => n + " de los " + vivas + " archivos de tu biblioteca vienen en su inventario (library_files.json) pero no en el zip: imágenes, generadas y subidas, y otros ficheros. Mira si se abren en la web: si se abren, existen y el export no te los da.",
  bibliotecaCero: "Ninguno: todo lo que la biblioteca cita viene en el zip.",
  bibliotecaCols: ["Nombre", "Tipo", "Fecha", "Identificador"],

  punteros: (n, tuyas) => n + " imágenes o archivos que tus conversaciones citan no vienen en el zip (" + tuyas + " en mensajes tuyos: cosas que subiste). Si en la web salen como «Error», se han perdido también allí.",
  punterosCero: "Ninguno: todo lo que tus conversaciones citan viene en el zip.",
  punterosCols: ["Conversación", "Citados", "Tuyos", "«Solo proyecto»"],
  si: "sí",
  sinTitulo: "(sin título)",

  solo: (n, p) => n + " conversaciones están en proyectos con memoria «Solo proyecto» (" + p + " proyectos). Ese ajuste deja la biblioteca deshabilitada, y lo que generas ahí no entra en el export. El zip no lo cita, así que nadie puede contarlo desde aquí: compáralo con chatgpt.com/images › «Mis imágenes».",
  soloCero: "No hay conversaciones en proyectos con memoria «Solo proyecto».",

  sinManifiesto: (h) => "Este export no trae manifiesto de omisiones. Mensajes de herramientas (imágenes, búsquedas, código): " + h + ".",
  declarado: (d, h, hay) => "Omisiones declaradas: " + d.omisiones + " · redacciones: " + d.redacciones + " · corpus incompletos: " + d.incompletos
    + " · avisos de inventario: " + d.avisos + ". Mensajes de herramientas (imágenes, búsquedas, código): " + h
    + (hay ? "." : ": ninguno, aunque las conversaciones los usaron."),

  // Informe CSV. Las columnas y los valores van sin acentos para que cualquier hoja de cálculo los abra igual.
  csvFichero: "auditoria_export_chatgpt",
  csvCols: ["tipo", "identificador", "nombre_o_conversacion", "fecha", "quien", "solo_proyecto"],
  csvBiblioteca: "biblioteca_sin_fichero",
  csvCitado: "citado_sin_fichero",
  csvSi: "si",
  csvNo: "no",
};
