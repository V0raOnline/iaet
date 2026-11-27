// IAET · Catálogo de expedientes.
// Lee expedientes.json (en la raíz del sitio) y pinta las fichas. Lo usan el portal y las
// páginas de división:
//   IAET.portal()          → divisiones en #divisiones-lista y todos los expedientes en #expedientes-lista
//   IAET.division("eqnp")  → descripción en #division-desc y sus expedientes en #expedientes-lista
// La raíz del sitio se deduce de la ubicación de este script (comun/catalogo.js), así que
// funciona igual en local y en GitHub Pages, con o sin subcarpeta de proyecto.
// El idioma sale del <html lang> de la página: "es" (original) o "en" (traducción, bajo en/).
// Lo que no está traducido se muestra en español, con lang="es" y la marca «Spanish only».
(function () {
  const RAIZ = new URL("../", document.currentScript.src);
  const IDIOMA = /^en\b/i.test(document.documentElement.lang) ? "en" : "es";
  const PENDIENTE = "PENDIENTE";

  // Textos de la interfaz del catálogo. Los ingleses siguen interno/i18n/glosario.md.
  const UI = {
    es: {
      locale: "es-ES",
      tipos: { parodia: "Parodia", estudio: "Estudio", divulgacion: "Divulgación" },
      division: (sigla) => "División " + sigla,
      expedientes: (n) => `${n} expediente${n === 1 ? "" : "s"}`,
      externo: "repositorio propio ↗",
      pendiente: "enlace pendiente",
      provisional: "Denominación provisional",
      soloEs: "",
      vacia: "Sin expedientes registrados. Nadie los ha pedido.",
      error: `No se ha podido cargar el catálogo de expedientes. ` +
        `Si ha abierto la página directamente desde el disco, sírvala con un servidor local ` +
        `(<code>python -m http.server</code>). La IAET lamenta las molestias, sin mucha convicción.`
    },
    en: {
      locale: "en-GB",
      tipos: { parodia: "Parody", estudio: "Study", divulgacion: "Outreach" },
      division: (sigla) => sigla + " Division",
      expedientes: (n) => `${n} file${n === 1 ? "" : "s"}`,
      externo: "own repository ↗",
      pendiente: "link pending",
      provisional: "Provisional name",
      soloEs: "Spanish only",
      vacia: "No files registered. Nobody asked for any.",
      error: `The file catalogue could not be loaded. ` +
        `If you opened this page straight from disk, serve it with a local server ` +
        `(<code>python -m http.server</code>). The IAET regrets the inconvenience, without much conviction.`
    }
  };
  const T = UI[IDIOMA];

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Internas: relativas a la raíz. Externas: absolutas. PENDIENTE: sin enlace.
  function enlace(url) {
    if (!url || url === PENDIENTE) return null;
    return new URL(url, RAIZ).href;
  }

  // ¿Existe la ficha (o la división) en el idioma de la página? Sin "idiomas", solo en español.
  const traducido = (x) => IDIOMA === "es" || (x.idiomas || ["es"]).includes(IDIOMA);

  // Campo en el idioma de la página; si falta, el español y la marca de idioma para el elemento.
  function campo(x, nombre) {
    const capa = IDIOMA !== "es" && x[IDIOMA];
    if (!capa) return { texto: x[nombre], lang: IDIOMA === "es" ? "" : ' lang="es"' };
    if (capa[nombre]) return { texto: capa[nombre], lang: "" };
    return { texto: x[nombre], lang: ' lang="es"' };
  }

  // URL de una ficha: en inglés, los internos traducidos cuelgan de en/; el resto, el original.
  function urlFicha(e) {
    if (IDIOMA === "es") return e.url;
    const capa = e[IDIOMA] || {};
    if (capa.url) return capa.url;
    if (!e.externo && traducido(e)) return IDIOMA + "/" + e.url;
    return e.url;
  }

  function fecha(iso) {
    const d = new Date(iso + "T00:00:00Z");
    if (isNaN(d)) return esc(iso);
    return d.toLocaleDateString(T.locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  }

  function cargar() {
    return fetch(new URL("expedientes.json", RAIZ), { cache: "no-cache" }).then((r) => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    });
  }

  function fallo(destinos) {
    const msg = `<p class="catalogo-error ui">${T.error}</p>`;
    destinos.forEach((sel) => { const el = document.querySelector(sel); if (el) el.innerHTML = msg; });
  }

  function marcaTipo(tipo) {
    return `<span class="tipo tipo-${esc(tipo)}">${esc(T.tipos[tipo] || tipo)}</span>`;
  }

  const marcaSoloEs = (x) => traducido(x) ? "" : ` <span class="solo-es">${T.soloEs}</span>`;

  function fichaExpediente(e, divisiones) {
    const div = divisiones.find((d) => d.slug === e.division);
    const href = enlace(urlFicha(e));
    const repo = enlace(e.repo);
    const tit = campo(e, "titulo"), res = campo(e, "resumen");
    const titulo = href ? `<a href="${esc(href)}">${esc(tit.texto)}</a>` : esc(tit.texto);
    let marcas = marcaTipo(e.tipo);
    if (e.externo) {
      marcas += repo
        ? ` <a class="externo" href="${esc(repo)}">${T.externo}</a>`
        : ` <span class="externo">${T.externo}</span>`;
    }
    if (!href) marcas += ` <span class="pendiente">${T.pendiente}</span>`;
    marcas += marcaSoloEs(e);
    return `<li class="ficha">
      <p class="ficha-id">${esc(e.id)}${div ? " · " + esc(T.division(div.sigla)) : ""} · ${fecha(e.fecha)}</p>
      <h3${tit.lang}>${titulo}</h3>
      <p class="resumen-ficha"${res.lang}>${esc(res.texto)}</p>
      <p class="ficha-marcas">${marcas}</p>
    </li>`;
  }

  function fichaDivision(d, expedientes) {
    const n = expedientes.filter((e) => e.division === d.slug).length;
    const tipos = [...new Set(expedientes.filter((e) => e.division === d.slug).map((e) => e.tipo))];
    const nom = campo(d, "nombre"), des = campo(d, "descripcion");
    const href = new URL((IDIOMA === "es" ? "" : IDIOMA + "/") + d.slug + "/", RAIZ).href;
    return `<li class="ficha">
      <p class="ficha-id">${esc(T.division(d.sigla))} · ${T.expedientes(n)}</p>
      <h3${nom.lang}><a href="${esc(href)}">${esc(nom.texto)}</a></h3>
      <p class="resumen-ficha"${des.lang}>${esc(des.texto)}</p>
      <p class="ficha-marcas">${tipos.map(marcaTipo).join(" ")}${d.provisional ? ` <span class="provisional">${T.provisional}</span>` : ""}</p>
    </li>`;
  }

  // Más recientes primero.
  const porFecha = (a, b) => String(b.fecha).localeCompare(String(a.fecha));

  function lista(items) {
    return items.length ? `<ul class="fichas dos">${items.join("")}</ul>`
      : `<p class="desc ui">${T.vacia}</p>`;
  }

  function portal() {
    cargar().then((c) => {
      const divs = c.divisiones || [], exps = (c.expedientes || []).slice().sort(porFecha);
      document.querySelector("#divisiones-lista").innerHTML = lista(divs.map((d) => fichaDivision(d, exps)));
      document.querySelector("#expedientes-lista").innerHTML = lista(exps.map((e) => fichaExpediente(e, divs)));
    }).catch(() => fallo(["#divisiones-lista", "#expedientes-lista"]));
  }

  function division(slug) {
    cargar().then((c) => {
      const divs = c.divisiones || [];
      const d = divs.find((x) => x.slug === slug);
      const desc = document.querySelector("#division-desc");
      if (desc && d) {
        const des = campo(d, "descripcion");
        if (des.lang) desc.setAttribute("lang", "es");
        desc.innerHTML = esc(des.texto) + (d.provisional ? ` <span class="provisional">${T.provisional}.</span>` : "");
      }
      const exps = (c.expedientes || []).filter((e) => e.division === slug).sort(porFecha);
      document.querySelector("#expedientes-lista").innerHTML = lista(exps.map((e) => fichaExpediente(e, divs)));
    }).catch(() => fallo(["#expedientes-lista"]));
  }

  window.IAET = { portal, division, idioma: IDIOMA };
})();
