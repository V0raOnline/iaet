/*
  IAET  ·  https://v0raonline.github.io/iaet/
  Copyright (c) 2026 V0ra (v0raonline)
  Licencia CC BY-NC-SA 4.0 — sin fines comerciales. https://creativecommons.org/licenses/by-nc-sa/4.0/
*/
// Lector de zip sin dependencias, para el navegador y para Node.
//
// Lee solo lo que necesita: el directorio central y los ficheros que se le
// piden. Por eso puede abrir un export de 3 GB sin cargarlo en memoria. Los zip
// anidados se abren en el sitio si van sin comprimir (STORED), que es como los
// mete OpenAI; si van comprimidos se avisa y se saltan.
//
// Una «fuente» es cualquier objeto con { size, read(offset, length) } que
// devuelva una promesa de Uint8Array. desdeBlob() la construye para un File
// del navegador; el probador de Node construye la suya sobre un fichero.

(function (raiz) {
  "use strict";

  // Mensajes de error y avisos, en español. Otra versión de idioma los cambia
  // definiendo window.ZIPLEER_TXT con las mismas claves antes de cargar esto.
  const TXT = Object.assign({
    zip64: "ZIP64 dañado",
    noZip: "No parece un zip: no encuentro el final del directorio central",
    central: "Directorio central dañado",
    local: (n) => "Cabecera local dañada: " + n,
    metodo: (m, n) => "Compresión no soportada (" + m + "): " + n,
    noAbrir: (r, e) => "No pude abrir " + r + ": " + e,
    interno: (r) => "Zip interno comprimido, sin abrir: " + r,
  }, raiz.ZIPLEER_TXT || {});

  const FIRMA_EOCD = 0x06054b50;
  const FIRMA_EOCD64 = 0x06064b50;
  const FIRMA_LOC64 = 0x07064b50;
  const FIRMA_CENTRAL = 0x02014b50;
  const FIRMA_LOCAL = 0x04034b50;
  const PROFUNDIDAD_MAX = 3;

  function desdeBlob(blob) {
    return {
      size: blob.size,
      read: async (off, len) => new Uint8Array(await blob.slice(off, off + len).arrayBuffer()),
    };
  }

  // Una ventana dentro de otra fuente: así se lee un zip guardado dentro de otro.
  function subfuente(fuente, inicio, tam) {
    return { size: tam, read: (off, len) => fuente.read(inicio + off, len) };
  }

  const u16 = (b, i) => b[i] | (b[i + 1] << 8);
  const u32 = (b, i) => (b[i] | (b[i + 1] << 8) | (b[i + 2] << 16)) + b[i + 3] * 0x1000000;
  const u64 = (b, i) => u32(b, i) + u32(b, i + 4) * 0x100000000;

  async function buscarFin(fuente) {
    // El final del directorio central está en los últimos 22 bytes más el
    // comentario, que como mucho mide 65535.
    const tam = Math.min(fuente.size, 22 + 65535);
    const base = fuente.size - tam;
    const b = await fuente.read(base, tam);
    for (let i = tam - 22; i >= 0; i--) {
      if (u32(b, i) !== FIRMA_EOCD) continue;
      let total = u16(b, i + 10), cdTam = u32(b, i + 12), cdOff = u32(b, i + 16);
      // ZIP64: los campos llenos de unos remiten al registro de 64 bits. V0-iaet 0ad8ba8b-239b-4476-9661-8b0e80f26230
      if (total === 0xffff || cdTam === 0xffffffff || cdOff === 0xffffffff) {
        if (i >= 20 && u32(b, i - 20) === FIRMA_LOC64) {
          const off64 = u64(b, i - 20 + 8);
          const r = await fuente.read(off64, 56);
          if (u32(r, 0) !== FIRMA_EOCD64) throw new Error(TXT.zip64);
          total = u64(r, 32); cdTam = u64(r, 40); cdOff = u64(r, 48);
        }
      }
      return { total, cdTam, cdOff };
    }
    throw new Error(TXT.noZip);
  }

  const utf8 = new TextDecoder("utf-8");

  async function abrir(fuente) {
    const { total, cdTam, cdOff } = await buscarFin(fuente);
    const cd = await fuente.read(cdOff, cdTam);
    const entradas = [];
    let i = 0;
    for (let n = 0; n < total && i + 46 <= cd.length; n++) {
      if (u32(cd, i) !== FIRMA_CENTRAL) throw new Error(TXT.central);
      const metodo = u16(cd, i + 10);
      let comp = u32(cd, i + 20), descomp = u32(cd, i + 24), local = u32(cd, i + 42);
      const nl = u16(cd, i + 28), el = u16(cd, i + 30), cl = u16(cd, i + 32);
      const nombre = utf8.decode(cd.subarray(i + 46, i + 46 + nl));
      // Campo extra ZIP64 (0x0001): trae, en este orden, solo los valores que
      // en la cabecera normal vinieron llenos de unos. V0-iaet 0ad8ba8b-239b-4476-9661-8b0e80f26230
      let e = i + 46 + nl;
      const fin = e + el;
      while (e + 4 <= fin) {
        const id = u16(cd, e), len = u16(cd, e + 2);
        if (id === 0x0001) {
          let p = e + 4;
          if (descomp === 0xffffffff) { descomp = u64(cd, p); p += 8; }
          if (comp === 0xffffffff) { comp = u64(cd, p); p += 8; }
          if (local === 0xffffffff) { local = u64(cd, p); p += 8; }
        }
        e += 4 + len;
      }
      entradas.push({ nombre, metodo, comp, descomp, local, dir: nombre.endsWith("/") });
      i = fin + cl;
    }
    return { fuente, entradas };
  }

  async function inicioDatos(zip, ent) {
    const h = await zip.fuente.read(ent.local, 30);
    if (u32(h, 0) !== FIRMA_LOCAL) throw new Error(TXT.local(ent.nombre));
    return ent.local + 30 + u16(h, 26) + u16(h, 28);
  }

  async function leerBytes(zip, ent) {
    const datos = await zip.fuente.read(await inicioDatos(zip, ent), ent.comp);
    if (ent.metodo === 0) return datos;
    if (ent.metodo !== 8) throw Object.assign(new Error(TXT.metodo(ent.metodo, ent.nombre)), { metodo: ent.metodo });
    const flujo = new Blob([datos]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(flujo).arrayBuffer());
  }

  async function leerTexto(zip, ent) {
    return utf8.decode(await leerBytes(zip, ent));
  }

  async function leerJSON(zip, ent) {
    return JSON.parse(await leerTexto(zip, ent));
  }

  // Recorre el zip y los zip que lleve dentro. Devuelve una lista plana de
  // { zip, ent, ruta }, donde ruta incluye el zip contenedor. Los avisos
  // recogen lo que no se pudo abrir, para contarlo en el informe.
  async function recorrer(fuente, avisos = [], prefijo = "", nivel = 0) {
    const zip = await abrir(fuente);
    const out = [];
    for (const ent of zip.entradas) {
      if (ent.dir) continue;
      const ruta = prefijo + ent.nombre;
      if (/\.zip$/i.test(ent.nombre) && nivel < PROFUNDIDAD_MAX) {
        if (ent.metodo === 0) {
          const sub = subfuente(fuente, await inicioDatos(zip, ent), ent.comp);
          try {
            out.push(...await recorrer(sub, avisos, ruta + "/", nivel + 1));
            continue;
          } catch (err) {
            avisos.push(TXT.noAbrir(ruta, err.message));
          }
        } else {
          avisos.push(TXT.interno(ruta));
        }
      }
      out.push({ zip, ent, ruta });
    }
    return out;
  }

  const api = { desdeBlob, abrir, recorrer, leerBytes, leerTexto, leerJSON };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else raiz.ZipLeer = api;
})(typeof window !== "undefined" ? window : globalThis);
