/*
  IAET  ·  https://v0raonline.github.io/iaet/
  Copyright (c) 2026 V0ra (v0raonline)
  Licencia CC BY-NC-SA 4.0 — sin fines comerciales. https://creativecommons.org/licenses/by-nc-sa/4.0/
*/

/* ACML-0173 · Auditor · English translation of textos.es.js, same keys. It also translates the
   zip reader's messages (window.ZIPLEER_TXT), so it has to load before zipleer.js. */
window.TXT_AUDITOR = {
  numeros: "en-GB",

  noEsZip: "That is not a .zip. Drop the zip exactly as you downloaded it.",
  leyendoIndice: "Reading the zip index…",
  progreso: {
    biblioteca: () => "Reading the library…",
    conversaciones: (k, n) => "Reading conversations (" + k + " of " + n + ")…",
  },
  noChatGPT: "This does not look like a ChatGPT export (I cannot find its conversations or its library). Grok, Copilot and the rest are in the works.",
  cifrado: "This zip is password-protected: extract it with 7-Zip first and compress it again without a password.",
  noLeido: (e) => "I could not read it: " + e,
  hecho: "Done. Nothing has left your computer.",
  hechoAvisos: (a) => "Done, with warnings: " + a.join(" · "),

  titulo: (pedido, nombre) => "ChatGPT export" + (pedido ? " · requested on " + pedido : "") + " · " + nombre,
  cifras: ["conversations", "files in the zip", "files in your library", "cited without a file"],

  biblioteca: (n, vivas) => n + " of the " + vivas + " files in your library are listed in its inventory (library_files.json) but are not in the zip: images, generated and uploaded, and other files. Check whether they open on the website: if they do, they exist and the export is not giving them to you.",
  bibliotecaCero: "None: everything the library cites is in the zip.",
  bibliotecaCols: ["Name", "Type", "Date", "Identifier"],

  punteros: (n, tuyas) => n + " images or files cited by your conversations are not in the zip (" + tuyas + " in your own messages: things you uploaded). If the website shows them as “Error”, they have been lost there too.",
  punterosCero: "None: everything your conversations cite is in the zip.",
  punterosCols: ["Conversation", "Cited", "Yours", "“Project-only”"],
  si: "yes",
  sinTitulo: "(untitled)",

  solo: (n, p) => n + " conversations are in projects with “Project-only” memory (" + p + " projects). That setting disables the library, and whatever you generate there does not make it into the export. The zip does not cite it, so nobody can count it from here: compare with chatgpt.com/images › “My images”.",
  soloCero: "There are no conversations in projects with “Project-only” memory.",

  sinManifiesto: (h) => "This export has no omissions manifest. Tool messages (images, searches, code): " + h + ".",
  declarado: (d, h, hay) => "Declared omissions: " + d.omisiones + " · redactions: " + d.redacciones + " · incomplete corpora: " + d.incompletos
    + " · inventory warnings: " + d.avisos + ". Tool messages (images, searches, code): " + h
    + (hay ? "." : ": none, even though the conversations used them."),

  csvFichero: "chatgpt_export_audit",
  csvCols: ["type", "identifier", "name_or_conversation", "date", "who", "project_only"],
  csvBiblioteca: "library_without_file",
  csvCitado: "cited_without_file",
  csvSi: "yes",
  csvNo: "no",
};

window.ZIPLEER_TXT = {
  zip64: "Damaged ZIP64 record",
  noZip: "This does not look like a zip: I cannot find the end of the central directory",
  central: "Damaged central directory",
  local: (n) => "Damaged local header: " + n,
  metodo: (m, n) => "Unsupported compression (" + m + "): " + n,
  noAbrir: (r, e) => "Could not open " + r + ": " + e,
  interno: (r) => "Compressed inner zip, not opened: " + r,
};
