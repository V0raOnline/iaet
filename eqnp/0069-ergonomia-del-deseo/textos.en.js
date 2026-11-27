/*
  IAET  ·  https://v0raonline.github.io/iaet/
  Copyright (c) 2026 V0ra (v0raonline)
  Licencia CC BY-NC-SA 4.0 — sin fines comerciales. https://creativecommons.org/licenses/by-nc-sa/4.0/
*/

/* EQNP-0069 · Textos que pinta motor.js, en inglés británico (traducción de textos.es.js,
   mismas claves). Términos según interno/i18n/glosario.md. */
window.TXT = {
  articulaciones: {
    cuello:   { corto: "Neck", nombre: "Neck rotation (left / right)" },
    tronco:   { corto: "Rotation", nombre: "Trunk rotation (left / right)" },
    balanceo: { corto: "Lean", nombre: "Trunk lean (back / forward)" },
    pelvis:   { corto: "Pelvis", nombre: "Pelvic tilt (back / forward)" },
    hombro:   { corto: "Shoulder", nombre: "Arm elevation" },
    codo:     { corto: "Elbow", nombre: "Elbow flexion" },
    cadera:   { corto: "Hip", nombre: "Hip (extension / flexion)" },
    rodilla:  { corto: "Knee", nombre: "Knee flexion" }
  },
  grupos: { cabeza: "Head", tronco: "Trunk", extremidades: "Limbs" },

  // reqNota: de dónde sale la dependencia (se muestra en los avisos de coherencia).
  piezas: {
    casco:        { nombre: "Helmet" },
    cinturon:     { nombre: "Ammo belt", reqNota: "SDS and the 501st build: it snaps onto the abdomen plate’s press studs and holds it firm" },
    hombreras:    { nombre: "Shoulder bells", reqNota: "501st build: they clip onto the chest plate’s white strap" },
    pecho:        { nombre: "Chest plate", reqNota: "501st build: it is held to the abdomen plate by two black elastic straps and overlaps it" },
    abdomen:      { nombre: "Abdomen plate" },
    muslos:       { nombre: "Thigh armour", reqNota: "current 501st build: it hangs from an inner belt under the armour (in the SDS original it hung from the abdomen plate)" },
    espinilleras: { nombre: "Shin armour", reqNota: "inferred from the order of putting on: it goes on after the thigh armour, which is a closed tube and only comes off over the leg" },
    brazos:       { nombre: "Upper-arm armour", reqNota: "SDS: the upper arms are attached to the shoulders" },
    antebrazos:   { nombre: "Forearm armour", reqNota: "SDS: it stays up on its own; some builds hang it from the same elastic as the upper arm" }
  },
  // Nombres cortos para las etiquetas del gráfico de dispersión (el resto usa el nombre).
  etiquetaCorta: { cinturon: "Belt", muslos: "Thighs", brazos: "Upper arms", antebrazos: "Forearms", pecho: "Chest" },
  choques: {
    rodilla: "the back edge of the shin armour hitting that of the thigh armour",
    codo: "the forearm armour hitting the upper-arm armour",
    caderaDelante: "the front edge of the thigh armour hitting the abdomen plate",
    caderaAtras: "the back edge of the thigh armour hitting the buttock plate",
    balanceo: "the edge of the chest plate hitting the abdomen plate"
  },

  // Piezas: poner y quitar.
  noRetirar: (lista) => "Cannot remove it: first take off the " + lista + ".",
  noPoner: (lista) => "Cannot put it on: first you need the " + lista + ".",
  accionPoner: "Put on",
  accionQuitar: "Take off",
  sigAria: (accion, pieza, paso) => `${accion} ${pieza} (step ${paso})`,
  sigTitulo: (accion, pieza, paso) => `${accion}: ${pieza} (step ${paso})`,
  retirar: "Remove",
  poner: "Put on",
  ponerCompleta: "Put on full armour",
  retirarCompleta: "Remove full armour",
  retiradaCompleta: (lista, s) => `Armour fully removed. Per the Imperial Regulatory Order (IRO): ${lista} (about ${s} s). ` +
    "To put it back on step by step, follow the numbered label on the figure. The IAET has noted the time.",
  presetAplicado: (n) => n
    ? `Configuration applied, with ${n} consistency warning${n > 1 ? "s" : ""}: expand “Accessibility and disassembly” to see ${n > 1 ? "them" : "it"}.`
    : "Configuration applied, with no consistency warnings.",

  // Movilidad.
  valorBi: (alc, tMin, t, min, base) => `${alc}° <small>· limit ${tMin}° / +${t}° of ${min}° / +${base}°</small>`,
  valorUni: (alc, t, base) => `${alc}° <small>· limit ${t}° of ${base}°</small>`,
  topeAlcanzado: (pedido, frenan) => `Limit reached (requested ${pedido}°): ${frenan}`,
  anatomia: "anatomy",
  interfieren: (lista) => "Interfering: " + lista,
  sinInterferencia: "No interference",
  enTope: "at limit",
  masRestringida: (nombre, grados) => `Most restricted joint: <strong>${nombre}</strong>, ${grados}° less (illustrative estimate).`,
  sinRestriccion: "No restriction with the current configuration.",

  // Lista de desmontaje.
  bloqueada: (lista) => `Locked: first take off the ${lista}`,
  puesta: "On",
  retirada: "Removed",
  retiradaFalta: (lista) => "Removed · to put it back on: " + lista,
  sigPonerChip: "next to put on",
  sigQuitarChip: "next to take off",
  tiempoRetirar: "Estimated time to remove what is still on",
  aviso: (pieza, requerida, nota) => `${pieza}: requires the ${requerida}, which this configuration removes${nota ? " (" + nota + ")" : ""}.`,
  avisosVacio: "Configuration consistent with the disassembly sequence. EQNP clearance: compliant.",
  resumenCompleta: (n) => `<strong>Full armour</strong>: ${n} of ${n} pieces on`,
  resumenSin: "<strong>No armour</strong>: all pieces removed",
  resumenParcial: (puestas, n, retiradas) => `<strong>${puestas} of ${n} pieces on</strong> · removed: ${retiradas}`,
  paraQuitar: (s) => ` · ${s} s to remove the rest`,
  avisosChip: (n) => `${n} consistency warning${n > 1 ? "s" : ""}`,

  // Calor y visibilidad.
  unidades: "a.u.",
  resumenCalor: (calor, pct, campo, n, total) =>
    `<strong>${calor} a.u. of heat</strong> (${pct}% of maximum) · field of view ${campo}° · ${n} of ${total} pieces`,
  calorEtiqueta: (pct) => `Relative residual heat, in arbitrary units (a.u.): an illustrative index with no physical units, ${pct}% of maximum`,
  campoEtiqueta: (cascoPuesto) => `Estimated field of view (helmet ${cascoPuesto ? "on" : "off"})`,
  piezasConservan: "Pieces kept",

  // Dispersión.
  ejeX: "Mobility recovered (points, illustrative)",
  ejeY: "Silhouette alteration (subjective)",
  puntoTitulo: (pieza, pts, silueta) => `${pieza}: ${pts} points, alteration ${silueta}`,

  // Cita.
  copiarCita: "Copy citation",
  citaCopiada: "Citation copied"
};
