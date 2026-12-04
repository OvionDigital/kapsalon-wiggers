/**
 * Afwijkende openingstijden rond de feestdagen.
 *
 * Verschijnt als blok in de sectie "Openingstijden & locatie" (home en
 * contact), als korte melding in de boekingskaart (hero en afspraakdialoog)
 * en als specialOpeningHoursSpecification in de JSON-LD.
 *
 * Alles verdwijnt vanzelf na `zichtbaarTot`: bij een build daarna wordt het
 * niet meer gerenderd, en een klein script verbergt het in de browser als de
 * site sindsdien niet opnieuw is gebouwd.
 *
 * Volgend jaar: pas de dagen en `zichtbaarTot` aan. Datums als JJJJ-MM-DD;
 * `tot` is optioneel voor een reeks aaneengesloten dagen met dezelfde tijden.
 * Tijden in dezelfde notatie als vestigingen.ts ("08:00 – 18:00" of
 * "Gesloten").
 *
 * Bron: bericht van John, 2026-12-04. 25 en 26 december bevestigd als
 * gesloten.
 */

export interface AfwijkendeDag {
  van: string;
  tot?: string;
  tijden: string;
}

export const feestdagen = {
  titel: "Feestdagen",
  intro: "Rond kerst en oud en nieuw zijn onze openingstijden anders.",
  groet: "Iedereen fijne feestdagen gewenst!",
  // Korte melding in de boekingskaart, met een link naar het blok.
  melding: "Andere openingstijden rond de feestdagen",
  meldingLink: "Bekijk de tijden",
  linkHref: "/contact/#feestdagen",
  // Laatste dag waarop het blok zichtbaar is.
  zichtbaarTot: "2027-01-02",
  dagen: [
    { van: "2026-12-21", tijden: "12:30 – 18:00" },
    { van: "2026-12-22", tot: "2026-12-23", tijden: "08:00 – 18:00" },
    { van: "2026-12-24", tijden: "08:00 – 14:00" },
    { van: "2026-12-25", tot: "2026-12-26", tijden: "Gesloten" },
    { van: "2026-12-29", tot: "2026-12-30", tijden: "08:00 – 18:00" },
    { van: "2026-12-31", tijden: "Gesloten" },
    { van: "2027-01-01", tot: "2027-01-02", tijden: "Gesloten" },
  ] satisfies AfwijkendeDag[],
};
