/*
  IAET  ·  https://v0raonline.github.io/iaet/
  Copyright (c) 2026 V0ra (v0raonline)
  Licencia CC BY-NC-SA 4.0 — sin fines comerciales. https://creativecommons.org/licenses/by-nc-sa/4.0/
*/

/* EQNP-1800/01 · Textos que pinta motor.js, en inglés británico (traducción de textos.es.js,
   mismas claves). Términos según interno/i18n/glosario.md. */
window.TXT = {
  locale: "en-GB",
  pct: (s) => s + "%",

  puestos: {
    1: { corto: "Detection", nombre: "Detection: nose, eyes and ears",
      problema: "Locating a host before biting it.",
      prec: "Vampire bats detect heat at short range with an infrared sensor, and several carnivores respond to trans-4,5-epoxy-(E)-2-decenal, which is present in mammalian blood.",
      falta: "That it should also tell the host’s hormonal state. No study backs this up.",
      lect: () => "This station does not depend on any control on this page. Nobody has yet measured what we are asking of it." },
    2: { corto: "Access", nombre: "Access: mouth and saliva",
      problema: "Opening a way to a blood vessel without paying for it in infections.",
      prec: "A vampire bat’s bite can transmit rabies: the saliva and the wound are routes of exposure.",
      falta: "The file does not model the access mechanism. The fangs remain narrative licence.",
      lect: () => "This station does not depend on the controls either. The fangs in the drawing are decoration." },
    3: { corto: "Stomach", nombre: "Stomach: volume and water",
      problema: "Taking in a large volume of liquid without upsetting the balance of water and electrolytes.",
      prec: "Desmodus shows high sodium–potassium pump activity in the stomach, linked to absorbing water, and produces dilute urine after feeding.",
      falta: "Transferring that solution to a human-sized vertebrate. Splitting the intake into several feeds is plausible, but it does not reduce the total.",
      lect: (c, f) => f.nf(c.L, 1) + " L a day in " + f.nfT(c.tomas) + " feeds of " + c.toma + " mL. The blood provides about " + f.nf(c.agua, 1) + " L of water a day (80% of the blood)." },
    4: { corto: "Liver", nombre: "Liver and stores: haem iron",
      problema: "Handling the iron in haemoglobin without free haem damaging the tissues.",
      prec: "Haptoglobin, haemopexin, haem oxygenase and ferritin are described in real biology. Desmodus absorbs about 4.2 µg of the 6.1 mg it ingests each day.",
      falta: "That those mechanisms would be enough for a chronic intake of this volume in a humanoid.",
      lect: (c, f) => "It ingests " + f.mg(c.feIng) + " of iron a day, between " + f.nf(c.feIng / f.C.ferRef[1], 0) + " and " + f.nf(c.feIng / f.C.ferRef[0], 0) + " times the reference intake. At " + f.pct(c.f) + " absorption, " + f.mg(c.feAbs) + " gets in each day. Equilibrium is at " + f.pct(c.fEq) + "." +
        (c.neto > 0 ? " Status: accumulating iron." : " Status: at or below equilibrium.") },
    5: { corto: "Kidneys", nombre: "Kidneys: nitrogen and water",
      problema: "Getting rid of the nitrogenous waste of an enormously high-protein diet.",
      prec: "Vampire bats pass large amounts of dilute urine after feeding and concentrate it afterwards.",
      falta: "That a humanoid kidney could keep up that pace. There is no basis for setting a urination frequency.",
      lect: (c, f) => "About " + f.nf(c.prot, 0) + " g of protein a day, " + f.nf(c.prot / f.C.protRef, 1) + " times the 56 g reference. If all the nitrogen left as urea, that would be about " + f.nf(c.urea, 0) + " g a day, " + f.nf(c.urea / f.C.ureaRef, 1) + " times the usual 30 g." },
    6: { corto: "Gut", nombre: "Gut and microbiota: vitamins",
      problema: "Making up for what blood lacks: B vitamins, lipids and glucose.",
      prec: "Obligate blood-feeding arthropods depend on symbionts that supply B vitamins, and Desmodus shows genomic and microbial adaptations to its diet.",
      falta: "An equivalent microbiota in a human-sized vertebrate.",
      lect: () => "This page does not calculate vitamins: the file gives no quantitative basis for doing so." },
    7: { corto: "Circulation", nombre: "Circulation and immunity: pathogens",
      problema: "Drinking again and again from the contents of another organism without falling ill.",
      prec: "The risks are documented: hepatitis B and C, HIV, Plasmodium and Trypanosoma in humans, and rabies in vampire bats.",
      falta: "Combining barriers, a protective microbiota and gut repair. None of them gives universal immunity.",
      lect: (c, f) => "With " + c.freq + " extractions per host per year, each predator would be exposed to about " + f.nf(c.hosp, 0) + " different hosts a year." }
  },
  rCuerpo: (n, corto) => "Seven stations. Selected: " + n + " · " + corto + ".",
  ariaAcumula: ". Status: accumulating iron",
  ariaEquilibrio: ". Status: in equilibrium",
  ariaSeleccionado: ". Selected",

  // Ingesta.
  bolsasTxt: (c, f) => f.nf(c.L, 1) + " L a day is " + f.nf(c.bolsas, 1) + " bags of 450 mL, split into " + f.nfT(c.tomas) + " feeds of " + c.toma + " mL. Figures under each bag, in mL.",
  tomasTxt: (c, f, fraccion) => f.nfT(c.tomas) + " feeds of " + c.toma + " mL a day, " + f.nf(c.tomas * 365, 0) + " a year. A full glass is 500 mL." + (fraccion ? " The last one, dotted, is a fraction of a feed." : ""),
  avisoToma: "Each feed exceeds the 450 mL of a blood donation. The Committee will not sign off on that.",
  rIngesta: (c, f) => f.nf(c.L, 1) + " L a day in " + f.nfT(c.tomas) + " feeds of " + c.toma + " mL.",

  // Hospedadores.
  vecesAno: (n) => (n === 1 ? "once" : n === 2 ? "twice" : n + " times"),
  hospTitulo: "Hosts needed per predator per year",
  hospTxt: (k, fraccion) => "One figure is " + k + (k === 1 ? " host" : " hosts") + (fraccion ? ". The last one, dotted, is a fraction." : "."),
  tomasAno: (toma) => "Feeds of " + toma + " mL a year",
  avisoHosp: "The municipality cannot support a single predator. The predator, on the other hand, is still hungry.",
  rHosp: (c, f) => f.nf(c.hosp, 0) + " hosts per predator per year. The municipality supports " + f.nf(c.pred, 0) + ".",

  // Reservas de hierro.
  tanqueNormal: "3.5 g",
  tanqueNormales: "normal stores",
  dias: (n) => n + (n === 1 ? " day" : " days"),
  tanqueAcumula: (c, f, veces, lleno) => "At " + f.pct(c.f) + " absorption, iron stores double in about " + f.nf(c.dupl, c.dupl < 10 ? 1 : 0) + " days. After " + c.dia + " days they are at " + f.nf(veces, 1) + " times normal" + (lleno ? ", and the tank in this drawing cannot hold any more." : "."),
  tanqueEquilibrio: (c, f, veces) => "At " + f.pct(c.f) + " absorption, " + f.mg(c.feAbs) + " gets in each day and 1 mg is lost: nothing accumulates. After " + c.dia + " days the stores are at " + f.nf(veces, 2) + " times normal.",
  avisoFe: (c, f) => "Liver: iron stores double in about " + f.nf(c.dupl, c.dupl < 10 ? 1 : 0) + " days. EQNP clearance: denied.",
  feValor: (c, f) => f.pct(c.f) + " absorption; equilibrium at " + f.pct(c.fEq),
  rReservas: (c, f) => "At " + f.pct(c.f) + " absorption: " + (c.neto > 0 ? "stores double in about " + f.nf(c.dupl, c.dupl < 10 ? 1 : 0) + " days." : "in equilibrium."),

  // Escala logarítmica.
  logFilas: ["Desmodus · ingested", "Desmodus · absorbed", "Humanoid · ingested", "Humanoid · absorbed"],
  logTxt: (c, f, fDesmo) => "Desmodus absorbs " + f.pct(fDesmo) + " of the iron it ingests. The humanoid, at " + f.pct(c.f) + ", absorbs " + f.mg(c.feAbs) + " a day. To avoid accumulating it would need to absorb " + f.pct(c.fEq) + ", between " + f.nf(f.C.absHumano[0] / c.fEq, 0) + " and " + f.nf(f.C.absHumano[1] / c.fEq, 0) + " times less than typical human haem absorption.",
  rLog: (c, f) => "The humanoid ingests " + f.mg(c.feIng) + " of iron a day; Desmodus, 6.1 mg.",

  // Comparador de hematófagos.
  problemas: { hemo: "Haem and iron", agua: "Water and salts", vitb: "B vitamins", busca: "Finding a host", gusto: "Taste", patog: "Pathogens" },
  noConsta: "Not covered in the file.",
  especies: {
    mosquito: { nombre: "Mosquito", latin: "Aedes and Anopheles females", s: {
      hemo: "Wraps the blood in a peritrophic matrix inside the gut.",
      vitb: "Not covered in the file. Only the females take blood.",
      busca: "Chooses a host by smell, CO₂ and heat (Takken and Verhulst 2013).",
      patog: "Transmits Plasmodium, the malaria parasite." } },
    garrapata: { nombre: "Tick", latin: "Ixodidae", s: {
      hemo: "Stores haem in haemosomes and does not break it down (Whiten 2018).",
      vitb: "Depends on symbionts that supply B vitamins (Duron and Gottlieb 2020).",
      patog: "Transmits pathogens to its hosts." } },
    triatomino: { nombre: "Triatomine bug", latin: "Rhodnius", s: {
      hemo: "Crystallises haem into haemozoin.",
      vitb: "Obligate blood-feeder with nutritional symbionts (Duron and Gottlieb 2020).",
      patog: "Transmits Trypanosoma cruzi, which causes Chagas disease." } },
    desmodus: { nombre: "Vampire bat", latin: "Desmodus rotundus", s: {
      hemo: "Absorbs around 0.07% of the iron it ingests and has pathways to get rid of the excess.",
      agua: "Plenty of sodium–potassium pump in the stomach, and dilute urine after feeding.",
      vitb: "Genomic and microbial adaptations to a diet of blood.",
      busca: "Short-range infrared sensor and recognition of the sound of breathing.",
      gusto: "Has lost its sweet and umami receptors and responds differently to bitter.",
      patog: "Its bite can transmit rabies." } },
    humanoide: { nombre: "Hypothetical humanoid", latin: "the one on the plate", s: {
      hemo: "It would need to absorb as little iron as Desmodus. See the iron stores tank.",
      agua: "Stomach and kidney for a large volume of liquid. No design can be carried over.",
      vitb: "An equivalent microbiota, with no precedent in a vertebrate of its size.",
      busca: "Specialised senses, plausible. Choosing by hormonal state would be E4.",
      gusto: "What it tastes when drinking: no evidence to choose from (E4).",
      patog: "Defences that limit infections. None gives universal immunity." } }
  },
  estado: { e1: "documented precedent", e3: "extrapolation or invention", nc: "not covered in the file" },
  etiquetaEstado: { e1: "E1", e3: "E3–E4", nc: "not covered" },
  porCitar: "citation needed",
  sinImagen: "Illustration pending",
  imagenAlt: (nombre) => "Illustration of the " + nombre.toLowerCase(),
  cuentaHipotetica: "Own precedents: 0 of 6. All borrowed.",
  cuenta: (n) => "Documented in the file: " + n + " of 6.",

  // Cadena de la hipótesis hormonal (apartado 2.3).
  eslabones: [
    { tag: "E2", t: "That hormonal state produces relevant chemical differences in the blood.",
      x: "There are real haematological differences between groups, such as the mean haemoglobin of adult men and women (8.1). What is not known is which of them would matter to a haematophage." },
    { tag: "E2 · contradictory", t: "That those differences produce signals detectable from outside.",
      x: "In mosquitoes, a 2025 study sees an effect of the menstrual cycle and a 2026 abstract barely sees one; individual identity weighs more. All of it concerns skin and attraction, not blood." },
    { tag: "E3", t: "That the haematophage has receptors able to tell them apart.",
      x: "Real haematophages detect heat, CO₂ and volatiles. That one could distinguish hormonal profiles is plausible, but nobody has tested it. This is where the chain breaks." },
    { tag: "E4", t: "That its nervous system always interprets them the same way.", x: "No evidence." },
    { tag: "E4", t: "That this interpretation produces a feeding preference.",
      x: "No evidence. The file classes it as narrative speculation." }
  ],
  rotura: "breaks here",
  eslabonAria: (n, tag, t) => "Link " + n + ", " + tag + ": " + t,
  eslabonTitulo: (n, tag, t) => "Link " + n + " · " + tag + ". " + t,

  // Mapa de lagunas.
  factores: {
    individual: { f: "Individual variation", a: "Blood composition was not measured.",
      b: "Individual identity explained up to 64% of the variance in foot volatiles and 59% in arm volatiles, with Anopheles gambiae (2026 conference abstract, small sample)." },
    nutricion: { f: "Nutrition and hydration" },
    edad: { f: "Age", a: "Haemoglobin reference values depend on age, especially in childhood (8.1)." },
    sexo: { f: "Biological sex", a: "On average, adult men have more haemoglobin than adult women (8.1).",
      b: "A study with Anopheles gambiae found no difference in attraction between men and women (conference abstract)." },
    hormonal: { f: "Hormonal state", a: "No chemical differences in the blood linked to hormonal state that would matter to a haematophage were found.",
      b: "A 2025 study finds that the menstrual cycle influences mosquito attraction, and a 2026 abstract sees barely any effect. A note from SLU recalls that pregnant women have been found to attract twice as many Anopheles. All of it is skin and attraction, not blood." },
    estres: { f: "Stress and activity" },
    medicacion: { f: "Medication and illness", a: "No studies on specific drugs were found.",
      b: "Some illnesses change the compounds in breath, sweat or skin, and dogs and other systems detect them (10.2)." }
  },
  lagunaDefecto: "No study was found.",
  niveles: { a: "A · Composition", b: "B · Signal", c: "C · Taste" },
  etiqueta: { e1: "E1 · direct", e2: "E2 · indirect", contra: "Contradictory", laguna: "Gap" },
  etiquetaCorta: { e1: "E1", e2: "E2", contra: "Contra.", laguna: "Gap" },
  mapaNivel: (nivel, n, total) => nivel + ", " + n + " of " + total,
  mapaCuenta: (partes) => "Factors with at least one study found: " + partes.join("; ") + ".",

  // Cita.
  copiarCita: "Copy citation",
  citaCopiada: "Citation copied"
};
