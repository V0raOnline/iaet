/*
  IAET  ·  https://v0raonline.github.io/iaet/
  Copyright (c) 2026 V0ra (v0raonline)
  Licencia CC BY-NC-SA 4.0 — sin fines comerciales. https://creativecommons.org/licenses/by-nc-sa/4.0/
*/
// Auditor del export de ChatGPT: cruza el zip consigo mismo.
//
// Solo cuenta lo que el propio export cita y no trae. Las imágenes que
// no cita, como las generadas en proyectos con memoria «Solo proyecto», no se
// pueden contar desde aquí: se avisa de cuántos hilos hay en esa situación.
//
// Entrada: la lista que devuelve ZipLeer.recorrer(). Salida: un informe plano,
// sin nada que salga del ordenador.

(function (raiz) {
  "use strict";

  const base = (ruta) => ruta.slice(ruta.lastIndexOf("/") + 1);
  const sinExt = (nombre) => nombre.replace(/\.[^.]*$/, "");
  const PUNTERO = /(?:sediment|file-service):\/\/(file[-_][A-Za-z0-9_-]+)/g;

  function esChatGPT(lista) {
    return lista.some((x) => base(x.ruta) === "library_files.json") ||
      lista.some((x) => /^conversations(-\d+)?\.json$/.test(base(x.ruta)));
  }

  function fecha(t) {
    if (typeof t === "number") return new Date(t * 1000).toISOString().slice(0, 16).replace("T", " ");
    return t ? String(t).slice(0, 16).replace("T", " ") : "";
  }

  async function auditar(lista, Z, progreso = () => {}) {
    // 1. Qué ficheros hay. Los de ChatGPT se llaman como su file_id; los que no,
    //    se buscan por subcadena al final, que es más lento pero raro. V0-iaet 0ad8ba8b-239b-4476-9661-8b0e80f26230
    const nombres = lista.map((x) => x.ruta);
    const bases = new Set(nombres.map((r) => sinExt(base(r))));
    let todo = null;
    const presente = (fid) => {
      if (bases.has(fid)) return true;
      todo = todo || nombres.join("\n");
      return todo.includes(fid);
    };

    const json = (nombre) => lista.find((x) => x.ruta.endsWith(nombre));
    const leer = async (x) => (x ? Z.leerJSON(x.zip, x.ent) : null);

    // 2. La biblioteca: el inventario que el export dice tener.
    progreso("biblioteca");
    const biblioteca = (await leer(json("/library_files.json") || json("library_files.json"))) || [];
    const vivas = biblioteca.filter((e) => !e.deleted_at);
    const bibliotecaSinFichero = vivas.filter((e) => e.file_id && !presente(e.file_id)).map((e) => ({
      file_id: e.file_id,
      nombre: e.file_name || "",
      tipo: e.library_artifact_type || e.library_file_category || "",
      fecha: fecha(e.created_at),
      hilo: e.origination_thread_id || "",
    }));

    // 3. Las conversaciones: cada puntero a un fichero que no viene.
    const ficherosConv = lista.filter((x) => /^conversations(-\d+)?\.json$/.test(base(x.ruta)));
    const conversaciones = [];
    for (let k = 0; k < ficherosConv.length; k++) {
      progreso("conversaciones", k + 1, ficherosConv.length);
      conversaciones.push(...(await leer(ficherosConv[k])));
    }
    const titulo = {};
    const punterosSinFichero = [];
    const roles = {};
    let soloProyecto = 0, enProyecto = 0;
    const proyectosSolo = new Set();
    for (const c of conversaciones) {
      const id = c.conversation_id || c.id;
      titulo[id] = c.title || "";
      const proyecto = String(c.conversation_template_id || c.gizmo_id || "").startsWith("g-p-");
      if (proyecto) enProyecto++;
      if (c.memory_scope === "project_v2") {
        soloProyecto++;
        if (c.conversation_template_id) proyectosSolo.add(c.conversation_template_id);
      }
      const vistos = new Set();
      for (const nodo of Object.values(c.mapping || {})) {
        const m = nodo && nodo.message;
        if (!m) continue;
        const rol = (m.author && m.author.role) || "(ninguno)";
        roles[rol] = (roles[rol] || 0) + 1;
        // El mensaje entero, no solo el contenido: hay adjuntos que solo
        // aparecen en los metadatos. V0-iaet 0ad8ba8b-239b-4476-9661-8b0e80f26230
        const texto = JSON.stringify(m);
        for (const [, fid] of texto.matchAll(PUNTERO)) {
          if (vistos.has(fid) || presente(fid)) continue;
          vistos.add(fid);
          punterosSinFichero.push({
            file_id: fid, hilo: titulo[id], hilo_id: id, fecha: fecha(m.create_time),
            quien: rol, solo_proyecto: c.memory_scope === "project_v2",
          });
        }
      }
    }

    // 4. Lo que el export dice de sí mismo.
    const declarado = (await leer(json("sites/export_manifest.json"))) || {};
    const cuenta = (v) => (Array.isArray(v) ? v.length : v ? Object.keys(v).length : 0);

    return {
      servicio: "ChatGPT",
      pedido: declarado.requested_at || "",
      ficheros: nombres.length,
      conversaciones: conversaciones.length,
      biblioteca: { total: biblioteca.length, vivas: vivas.length, sinFichero: bibliotecaSinFichero },
      punteros: { sinFichero: punterosSinFichero },
      hilos: { enProyecto, soloProyecto, proyectosSolo: proyectosSolo.size },
      roles,
      mensajesHerramientas: roles.tool || 0,
      declarado: {
        omisiones: cuenta(declarado.omissions),
        redacciones: cuenta(declarado.redactions),
        incompletos: cuenta(declarado.incomplete_corpora),
        avisos: cuenta(declarado.inventory_warnings),
        existe: !!json("sites/export_manifest.json"),
      },
    };
  }

  const api = { esChatGPT, auditar };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else raiz.AuditorChatGPT = api;
})(typeof window !== "undefined" ? window : globalThis);
