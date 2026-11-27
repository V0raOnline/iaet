/*
  IAET  ·  https://v0raonline.github.io/iaet/
  Copyright (c) 2026 V0ra (v0raonline)
  Licencia CC BY-NC-SA 4.0 — sin fines comerciales. https://creativecommons.org/licenses/by-nc-sa/4.0/
*/

/* EQNP-0069 · Textos que pinta motor.js, en español (original).
   La traducción vive en textos.en.js con las mismas claves: la comprobación de paridad
   (interno/i18n/paridad.py) avisa si a una le falta alguna de la otra. */
window.TXT = {
  articulaciones: {
    cuello:   { corto: "Cuello", nombre: "Rotación de cuello (izquierda / derecha)" },
    tronco:   { corto: "Rotación", nombre: "Rotación de tronco (izquierda / derecha)" },
    balanceo: { corto: "Balanceo", nombre: "Balanceo de tronco (atrás / adelante)" },
    pelvis:   { corto: "Pelvis", nombre: "Balanceo de cadera (atrás / adelante)" },
    hombro:   { corto: "Hombro", nombre: "Elevación de brazo" },
    codo:     { corto: "Codo", nombre: "Flexión de codo" },
    cadera:   { corto: "Cadera", nombre: "Cadera (extensión / flexión)" },
    rodilla:  { corto: "Rodilla", nombre: "Flexión de rodilla" }
  },
  grupos: { cabeza: "Cabeza", tronco: "Tronco", extremidades: "Extremidades" },

  // reqNota: de dónde sale la dependencia (se muestra en los avisos de coherencia).
  piezas: {
    casco:        { nombre: "Casco" },
    cinturon:     { nombre: "Cinturón de munición", reqNota: "SDS y montaje de la 501st: se abrocha a los automáticos del abdomen y lo mantiene firme" },
    hombreras:    { nombre: "Hombreras", reqNota: "montaje de la 501st: se abrochan a la correa blanca de la pechera" },
    pecho:        { nombre: "Pechera", reqNota: "montaje de la 501st: se sujeta al abdomen con dos elásticos negros y se solapa sobre él" },
    abdomen:      { nombre: "Abdomen" },
    muslos:       { nombre: "Protectores de muslo", reqNota: "montaje actual de la 501st: cuelgan de un cinturón interior bajo la armadura (en el original de SDS colgaban del abdomen)" },
    espinilleras: { nombre: "Espinilleras", reqNota: "inferido del orden de puesta: van después del muslo, que es un tubo cerrado y solo sale por la pierna" },
    brazos:       { nombre: "Protectores de brazo", reqNota: "SDS: los brazos superiores van sujetos a los hombros" },
    antebrazos:   { nombre: "Protectores de antebrazo", reqNota: "SDS: se sostienen solos; algunos montajes los cuelgan del mismo elástico que el brazo" }
  },
  // Nombres cortos para las etiquetas del gráfico de dispersión (el resto usa el nombre).
  etiquetaCorta: { cinturon: "Cinturón", muslos: "Muslos", brazos: "Brazos", antebrazos: "Antebrazos", pecho: "Pechera" },
  choques: {
    rodilla: "choque del borde trasero de la espinillera contra el del muslo",
    codo: "choque del protector de antebrazo contra el de brazo",
    caderaDelante: "choque del borde delantero del muslo contra el abdomen",
    caderaAtras: "choque del borde trasero del muslo contra la placa de glúteos",
    balanceo: "choque del borde de la pechera contra el abdomen"
  },

  // Piezas: poner y quitar.
  noRetirar: (lista) => "No se puede retirar: antes hay que quitar " + lista + ".",
  noPoner: (lista) => "No se puede poner: primero debe estar " + lista + ".",
  accionPoner: "Poner",
  accionQuitar: "Quitar",
  sigAria: (accion, pieza, paso) => `${accion} ${pieza} (paso ${paso})`,
  sigTitulo: (accion, pieza, paso) => `${accion}: ${pieza} (paso ${paso})`,
  retirar: "Retirar",
  poner: "Poner",
  ponerCompleta: "Poner armadura completa",
  retirarCompleta: "Retirar armadura completa",
  retiradaCompleta: (lista, s) => `Armadura retirada por completo. Según el Orden Reglamentario Imperial (ORI): ${lista} (unos ${s} s). ` +
    "Para ponerla paso a paso, sigue la etiqueta numerada de la figura. La IAET toma nota del tiempo.",
  presetAplicado: (n) => n
    ? `Configuración aplicada, con ${n} aviso${n > 1 ? "s" : ""} de coherencia: despliega «Accesibilidad y desmontaje» para ${n > 1 ? "verlos" : "verlo"}.`
    : "Configuración aplicada, sin avisos de coherencia.",

  // Movilidad.
  valorBi: (alc, tMin, t, min, base) => `${alc}° <small>· tope ${tMin}° / +${t}° de ${min}° / +${base}°</small>`,
  valorUni: (alc, t, base) => `${alc}° <small>· tope ${t}° de ${base}°</small>`,
  topeAlcanzado: (pedido, frenan) => `Tope alcanzado (pedido ${pedido}°): ${frenan}`,
  anatomia: "anatomía",
  interfieren: (lista) => "Interfieren: " + lista,
  sinInterferencia: "Sin interferencia",
  enTope: "en tope",
  masRestringida: (nombre, grados) => `Articulación más restringida: <strong>${nombre}</strong>, con ${grados}° menos (estimación ilustrativa).`,
  sinRestriccion: "Sin restricción con la configuración actual.",

  // Lista de desmontaje.
  bloqueada: (lista) => `Bloqueada: antes hay que quitar ${lista}`,
  puesta: "Puesta",
  retirada: "Retirada",
  retiradaFalta: (lista) => "Retirada · para volver a ponerla: " + lista,
  sigPonerChip: "siguiente para ponerse",
  sigQuitarChip: "siguiente para quitarse",
  tiempoRetirar: "Tiempo estimado para retirar lo que sigue puesto",
  aviso: (pieza, requerida, nota) => `${pieza}: requiere llevar ${requerida}, que esta configuración retira${nota ? " (" + nota + ")" : ""}.`,
  avisosVacio: "Configuración coherente con la secuencia de desmontaje. Visado EQNP: conforme.",
  resumenCompleta: (n) => `<strong>Armadura completa</strong>: ${n} de ${n} piezas puestas`,
  resumenSin: "<strong>Sin armadura</strong>: todas las piezas retiradas",
  resumenParcial: (puestas, n, retiradas) => `<strong>${puestas} de ${n} piezas puestas</strong> · retiradas: ${retiradas}`,
  paraQuitar: (s) => ` · ${s} s para quitar lo que queda`,
  avisosChip: (n) => `${n} aviso${n > 1 ? "s" : ""} de coherencia`,

  // Calor y visibilidad.
  unidades: "u.a.",
  resumenCalor: (calor, pct, campo, n, total) =>
    `<strong>${calor} u.a. de calor</strong> (${pct} % del máximo) · campo visual ${campo}° · ${n} de ${total} piezas`,
  calorEtiqueta: (pct) => `Calor residual relativo, en unidades arbitrarias (u.a.): índice ilustrativo sin unidades físicas, ${pct} % del máximo`,
  campoEtiqueta: (cascoPuesto) => `Campo visual estimado (casco ${cascoPuesto ? "puesto" : "retirado"})`,
  piezasConservan: "Piezas que se conservan",

  // Dispersión.
  ejeX: "Movilidad recuperada (puntos, ilustrativo)",
  ejeY: "Alteración de la silueta (subjetiva)",
  puntoTitulo: (pieza, pts, silueta) => `${pieza}: ${pts} puntos, alteración ${silueta}`,

  // Cita.
  copiarCita: "Copiar cita",
  citaCopiada: "Cita copiada"
};
