/*
  IAET  ·  https://v0raonline.github.io/iaet/
  Copyright (c) 2026 V0ra (v0raonline)
  Licencia CC BY-NC-SA 4.0 — sin fines comerciales. https://creativecommons.org/licenses/by-nc-sa/4.0/
*/

/* EQNP-1800/01 · Textos que pinta motor.js, en español (original).
   La traducción vive en textos.en.js con las mismas claves.
   Las funciones con cifras reciben «c» (resultado del cálculo) y «f», con los formateadores
   del motor: f.nf(n, decimales), f.nfT (tomas), f.pct (porcentaje), f.mg (masa) y f.C (constantes). */
window.TXT = {
  locale: "es-ES",
  pct: (s) => s + " %",

  // Puestos de la lámina: nombre corto, nombre, problema, precedente, lo que falta y lectura con los valores.
  puestos: {
    1: { corto: "Detección", nombre: "Detección: nariz, ojos y oído",
      problema: "Localizar a un hospedador antes de morderlo.",
      prec: "Los murciélagos vampiro detectan calor a corta distancia con un sensor infrarrojo, y varios carnívoros responden al trans-4,5-epoxi-(E)-2-decenal presente en la sangre de mamíferos.",
      falta: "Que además distinga el estado hormonal del hospedador. No hay estudio que lo respalde.",
      lect: () => "Este puesto no depende de ningún control de esta página. Nadie ha medido todavía lo que le pedimos." },
    2: { corto: "Acceso", nombre: "Acceso: boca y saliva",
      problema: "Abrir camino hasta un vaso sanguíneo sin pagar por ello en infecciones.",
      prec: "La mordedura de los murciélagos vampiro puede transmitir la rabia: la saliva y la lesión son vías de exposición.",
      falta: "El expediente no modela el mecanismo de acceso. Los colmillos siguen siendo licencia narrativa.",
      lect: () => "Este puesto tampoco depende de los controles. Los colmillos del dibujo son decoración." },
    3: { corto: "Estómago", nombre: "Estómago: volumen y agua",
      problema: "Recibir un volumen líquido grande sin desequilibrar el agua ni los electrolitos.",
      prec: "Desmodus muestra mucha actividad de bomba de sodio y potasio en el estómago, relacionada con absorber agua, y produce orina diluida tras comer.",
      falta: "Trasladar esa solución a un vertebrado de tamaño humano. Repartir la ingesta en varias tomas es plausible, pero no reduce el total.",
      lect: (c, f) => f.nf(c.L, 1) + " L al día en " + f.nfT(c.tomas) + " tomas de " + c.toma + " mL. La sangre aporta unos " + f.nf(c.agua, 1) + " L de agua al día (80 % de la sangre)." },
    4: { corto: "Hígado", nombre: "Hígado y reservas: hierro hemo",
      problema: "Gestionar el hierro de la hemoglobina sin que el hemo libre dañe los tejidos.",
      prec: "Haptoglobina, hemopexina, hemo oxigenasa y ferritina están descritas en la biología real. Desmodus absorbe unos 4,2 µg de los 6,1 mg que ingiere al día.",
      falta: "Que esos mecanismos basten ante una ingesta crónica de este volumen en un humanoide.",
      lect: (c, f) => "Ingiere " + f.mg(c.feIng) + " de hierro al día, entre " + f.nf(c.feIng / f.C.ferRef[1], 0) + " y " + f.nf(c.feIng / f.C.ferRef[0], 0) + " veces la ingesta de referencia. Con " + f.pct(c.f) + " de absorción entran " + f.mg(c.feAbs) + " al día. El equilibrio está en " + f.pct(c.fEq) + "." +
        (c.neto > 0 ? " Estado: acumula hierro." : " Estado: en equilibrio o por debajo.") },
    5: { corto: "Riñones", nombre: "Riñones: nitrógeno y agua",
      problema: "Eliminar los residuos nitrogenados de una dieta enormemente proteica.",
      prec: "Los murciélagos vampiro eliminan mucha orina diluida tras comer y la concentran después.",
      falta: "Que un riñón humanoide pueda sostener ese ritmo. No hay base para fijar una frecuencia de micción.",
      lect: (c, f) => "Unos " + f.nf(c.prot, 0) + " g de proteína al día, " + f.nf(c.prot / f.C.protRef, 1) + " veces la referencia de 56 g. Si todo el nitrógeno saliera como urea serían unos " + f.nf(c.urea, 0) + " g al día, " + f.nf(c.urea / f.C.ureaRef, 1) + " veces los 30 g habituales." },
    6: { corto: "Intestino", nombre: "Intestino y microbiota: vitaminas",
      problema: "Compensar lo que la sangre no trae: vitaminas del grupo B, lípidos y glucosa.",
      prec: "Los artrópodos hematófagos obligados dependen de simbiontes que aportan vitaminas B, y Desmodus muestra adaptaciones genómicas y microbianas a su dieta.",
      falta: "Una microbiota equivalente en un vertebrado de tamaño humano.",
      lect: () => "Esta página no calcula vitaminas: el expediente no da base cuantitativa para hacerlo." },
    7: { corto: "Circulación", nombre: "Circulación e inmunidad: patógenos",
      problema: "Beber una y otra vez del contenido de otro organismo sin enfermar.",
      prec: "Los riesgos están documentados: hepatitis B y C, VIH, Plasmodium y Trypanosoma en humanos, y rabia en murciélagos vampiro.",
      falta: "Combinar barreras, microbiota protectora y reparación del intestino. Ninguna da inmunidad universal.",
      lect: (c, f) => "Con " + c.freq + " extracciones por hospedador y año, cada depredador se expondría a unos " + f.nf(c.hosp, 0) + " hospedadores distintos al año." }
  },
  rCuerpo: (n, corto) => "Siete puestos. Seleccionado: " + n + " · " + corto + ".",
  ariaAcumula: ". Estado: acumula hierro",
  ariaEquilibrio: ". Estado: en equilibrio",
  ariaSeleccionado: ". Seleccionado",

  // Ingesta.
  bolsasTxt: (c, f) => f.nf(c.L, 1) + " L al día equivalen a " + f.nf(c.bolsas, 1) + " bolsas de 450 mL, repartidas en " + f.nfT(c.tomas) + " tomas de " + c.toma + " mL. Cifras bajo cada bolsa, en mL.",
  tomasTxt: (c, f, fraccion) => f.nfT(c.tomas) + " tomas de " + c.toma + " mL al día, " + f.nf(c.tomas * 365, 0) + " al año. Un vaso lleno son 500 mL." + (fraccion ? " El último, punteado, es una fracción de toma." : ""),
  avisoToma: "Cada toma supera los 450 mL de una donación. La Comisión no firma eso.",
  rIngesta: (c, f) => f.nf(c.L, 1) + " L al día en " + f.nfT(c.tomas) + " tomas de " + c.toma + " mL.",

  // Hospedadores.
  vecesAno: (n) => n + (n === 1 ? " vez" : " veces"),
  hospTitulo: "Hospedadores necesarios por depredador y año",
  hospTxt: (k, fraccion) => "Una figura son " + k + (k === 1 ? " hospedador" : " hospedadores") + (fraccion ? ". La última, punteada, es una fracción." : "."),
  tomasAno: (toma) => "Tomas de " + toma + " mL al año",
  avisoHosp: "El municipio no da para un solo depredador. El depredador, en cambio, sigue teniendo hambre.",
  rHosp: (c, f) => f.nf(c.hosp, 0) + " hospedadores por depredador y año. El municipio sostiene a " + f.nf(c.pred, 0) + ".",

  // Reservas de hierro.
  tanqueNormal: "3,5 g",
  tanqueNormales: "reservas normales",
  dias: (n) => n + " días",
  tanqueAcumula: (c, f, veces, lleno) => "Con " + f.pct(c.f) + " de absorción las reservas se duplican en unos " + f.nf(c.dupl, c.dupl < 10 ? 1 : 0) + " días. A los " + c.dia + " días llevan " + f.nf(veces, 1) + " veces las normales" + (lleno ? " y el depósito de este dibujo ya no da para más." : "."),
  tanqueEquilibrio: (c, f, veces) => "Con " + f.pct(c.f) + " de absorción entran " + f.mg(c.feAbs) + " al día y se pierde 1 mg: no se acumula. A los " + c.dia + " días las reservas están en " + f.nf(veces, 2) + " veces las normales.",
  avisoFe: (c, f) => "Hígado: las reservas de hierro se duplican en unos " + f.nf(c.dupl, c.dupl < 10 ? 1 : 0) + " días. Visado EQNP: denegado.",
  feValor: (c, f) => f.pct(c.f) + " de absorción; equilibrio en " + f.pct(c.fEq),
  rReservas: (c, f) => "Con " + f.pct(c.f) + " de absorción: " + (c.neto > 0 ? "las reservas se duplican en unos " + f.nf(c.dupl, c.dupl < 10 ? 1 : 0) + " días." : "en equilibrio."),

  // Escala logarítmica.
  logFilas: ["Desmodus · ingerido", "Desmodus · absorbido", "Humanoide · ingerido", "Humanoide · absorbido"],
  logTxt: (c, f, fDesmo) => "Desmodus absorbe " + f.pct(fDesmo) + " del hierro que ingiere. El humanoide, con " + f.pct(c.f) + ", absorbe " + f.mg(c.feAbs) + " al día. Para no acumular necesitaría absorber " + f.pct(c.fEq) + ", entre " + f.nf(f.C.absHumano[0] / c.fEq, 0) + " y " + f.nf(f.C.absHumano[1] / c.fEq, 0) + " veces menos que la absorción hemo humana típica.",
  rLog: (c, f) => "El humanoide ingiere " + f.mg(c.feIng) + " de hierro al día; Desmodus, 6,1 mg.",

  // Comparador de hematófagos. Lo que falta en «s» es «No consta en el expediente».
  problemas: { hemo: "Hemo y hierro", agua: "Agua y sales", vitb: "Vitaminas B", busca: "Encontrar hospedador", gusto: "Gusto", patog: "Patógenos" },
  noConsta: "No consta en el expediente.",
  especies: {
    mosquito: { nombre: "Mosquito", latin: "hembras de Aedes y Anopheles", s: {
      hemo: "Envuelve la sangre en una matriz peritrófica dentro del intestino.",
      vitb: "No consta en el expediente. Solo las hembras toman sangre.",
      busca: "Elige hospedador por olor, CO₂ y calor (Takken y Verhulst 2013).",
      patog: "Transmite Plasmodium, el parásito de la malaria." } },
    garrapata: { nombre: "Garrapata", latin: "Ixodidae", s: {
      hemo: "Guarda el hemo en hemosomas y no lo degrada (Whiten 2018).",
      vitb: "Depende de simbiontes que le aportan vitaminas B (Duron y Gottlieb 2020).",
      patog: "Transmite patógenos a sus hospedadores." } },
    triatomino: { nombre: "Triatomino", latin: "Rhodnius", s: {
      hemo: "Cristaliza el hemo en hemozoína.",
      vitb: "Hematófago obligado con simbiontes nutricionales (Duron y Gottlieb 2020).",
      patog: "Transmite Trypanosoma cruzi, causante de la enfermedad de Chagas." } },
    desmodus: { nombre: "Murciélago vampiro", latin: "Desmodus rotundus", s: {
      hemo: "Absorbe en torno al 0,07 % del hierro que ingiere y tiene vías para eliminar el exceso.",
      agua: "Mucha bomba de sodio y potasio en el estómago y orina diluida tras comer.",
      vitb: "Adaptaciones genómicas y microbianas a una dieta de sangre.",
      busca: "Sensor infrarrojo de corto alcance y reconocimiento del sonido de la respiración.",
      gusto: "Ha perdido los receptores del dulce y el umami y responde distinto al amargo.",
      patog: "Su mordedura puede transmitir la rabia." } },
    humanoide: { nombre: "Humanoide hipotético", latin: "el de la lámina", s: {
      hemo: "Necesitaría absorber tan poco hierro como Desmodus. Mira el depósito de reservas.",
      agua: "Estómago y riñón para un gran volumen líquido. No hay diseño trasladable.",
      vitb: "Una microbiota equivalente, sin precedente en un vertebrado de su tamaño.",
      busca: "Sentidos especializados, plausibles. Elegir por estado hormonal sería E4.",
      gusto: "Qué siente al beber: no hay evidencia para elegir (E4).",
      patog: "Defensas que limiten infecciones. Ninguna da inmunidad universal." } }
  },
  estado: { e1: "precedente documentado", e3: "extrapolación o invento", nc: "no consta en el expediente" },
  etiquetaEstado: { e1: "E1", e3: "E3–E4", nc: "no consta" },
  porCitar: "por citar",
  sinImagen: "Ilustración pendiente",
  imagenAlt: (nombre) => "Ilustración de " + nombre.toLowerCase(),
  cuentaHipotetica: "Precedentes propios: 0 de 6. Todo prestado.",
  cuenta: (n) => "Documentado en el expediente: " + n + " de 6.",

  // Cadena de la hipótesis hormonal (apartado 2.3).
  eslabones: [
    { tag: "E2", t: "Que el estado hormonal produzca diferencias químicas relevantes en la sangre.",
      x: "Hay diferencias hematológicas reales entre grupos, como la hemoglobina media de hombres y mujeres adultos (8.1). Falta saber cuáles importarían a un hematófago." },
    { tag: "E2 · contradictoria", t: "Que esas diferencias generen señales detectables desde fuera.",
      x: "En mosquitos, un trabajo de 2025 ve efecto del ciclo menstrual y un resumen de 2026 apenas lo ve; la identidad individual pesa más. Todo se refiere a la piel y a la atracción, no a la sangre." },
    { tag: "E3", t: "Que el hematófago tenga receptores capaces de distinguirlas.",
      x: "Los hematófagos reales detectan calor, CO₂ y volátiles. Que uno distinga perfiles hormonales es plausible, pero nadie lo ha comprobado. Aquí se rompe la cadena." },
    { tag: "E4", t: "Que su sistema nervioso las interprete siempre igual.", x: "Sin evidencia." },
    { tag: "E4", t: "Que esa interpretación produzca una preferencia alimentaria.",
      x: "Sin evidencia. El expediente lo clasifica como especulación narrativa." }
  ],
  rotura: "aquí se rompe",
  eslabonAria: (n, tag, t) => "Eslabón " + n + ", " + tag + ": " + t,
  eslabonTitulo: (n, tag, t) => "Eslabón " + n + " · " + tag + ". " + t,

  // Mapa de lagunas. Una casilla sin texto propio dice lagunaDefecto.
  factores: {
    individual: { f: "Variación individual", a: "No se midió la composición de la sangre.",
      b: "La identidad individual explicó hasta el 64 % de la varianza de los volátiles del pie y el 59 % de los del brazo, con Anopheles gambiae (resumen de congreso de 2026, muestra pequeña)." },
    nutricion: { f: "Nutrición e hidratación" },
    edad: { f: "Edad", a: "Los valores de referencia de hemoglobina dependen de la edad, sobre todo en la infancia (8.1)." },
    sexo: { f: "Sexo biológico", a: "En promedio, los hombres adultos tienen más hemoglobina que las mujeres adultas (8.1).",
      b: "Un trabajo con Anopheles gambiae no halló diferencias de atracción entre hombres y mujeres (resumen de congreso)." },
    hormonal: { f: "Estado hormonal", a: "No se localizaron diferencias químicas de la sangre ligadas al estado hormonal que importen a un hematófago.",
      b: "Un trabajo de 2025 encuentra que el ciclo menstrual influye en la atracción de mosquitos y un resumen de 2026 apenas ve efecto. Una nota de la SLU recuerda que embarazadas llegaron a atraer el doble de Anopheles. Todo es piel y atracción, no sangre." },
    estres: { f: "Estrés y actividad" },
    medicacion: { f: "Medicación y enfermedad", a: "No se localizaron trabajos sobre fármacos concretos.",
      b: "Algunas enfermedades cambian los compuestos del aliento, el sudor o la piel, y perros y otros sistemas los detectan (10.2)." }
  },
  lagunaDefecto: "No se localizó ningún estudio.",
  niveles: { a: "A · Composición", b: "B · Señal", c: "C · Sabor" },
  etiqueta: { e1: "E1 · directa", e2: "E2 · indirecta", contra: "Contradictoria", laguna: "Laguna" },
  etiquetaCorta: { e1: "E1", e2: "E2", contra: "Contra.", laguna: "Laguna" },
  mapaNivel: (nivel, n, total) => nivel + ", " + n + " de " + total,
  mapaCuenta: (partes) => "Factores con algún estudio localizado: " + partes.join("; ") + ".",

  // Cita.
  copiarCita: "Copiar cita",
  citaCopiada: "Cita copiada"
};
