import { feestdagen, type AfwijkendeDag } from "../data/feestdagen";
import { parseTijden } from "./openingstijden";

/** JJJJ-MM-DD → Date op middernacht UTC, zodat de dag nooit verschuift
 *  door de tijdzone van de buildserver. */
function parseDatum(iso: string): Date {
  const [j, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(j, m - 1, d));
}

const weekdag = new Intl.DateTimeFormat("nl-NL", {
  weekday: "short",
  timeZone: "UTC",
});
const maand = new Intl.DateTimeFormat("nl-NL", {
  month: "short",
  timeZone: "UTC",
});

function dagLabel(datum: Date, metMaand: boolean): string {
  const wd = weekdag.format(datum).replace(".", "");
  const label = `${wd} ${datum.getUTCDate()}`;
  return metMaand ? `${label} ${maand.format(datum).replace(".", "")}` : label;
}

/** "ma 21 dec" of "di 22 – wo 23 dec" (of "do 31 dec – vr 1 jan"). */
export function feestdagLabel(dag: AfwijkendeDag): string {
  const van = parseDatum(dag.van);
  if (!dag.tot) return dagLabel(van, true);
  const tot = parseDatum(dag.tot);
  const zelfdeMaand = van.getUTCMonth() === tot.getUTCMonth();
  return `${dagLabel(van, !zelfdeMaand)} – ${dagLabel(tot, true)}`;
}

/** Eerste moment (UTC) waarop het blok niet meer getoond wordt: de dag na
 *  `zichtbaarTot`, als ISO-tijdstempel voor het browserscript. */
export function feestdagenVerloopt(): string {
  const einde = parseDatum(feestdagen.zichtbaarTot);
  einde.setUTCDate(einde.getUTCDate() + 1);
  // Middernacht Nederlandse tijd (CET, UTC+1 in de winter).
  einde.setUTCHours(-1);
  return einde.toISOString();
}

/** Of het blok bij deze build nog meegenomen moet worden. */
export function toonFeestdagen(nu: Date = new Date()): boolean {
  return feestdagen.dagen.length > 0 && nu < new Date(feestdagenVerloopt());
}

function isoDagen(dag: AfwijkendeDag): string[] {
  const dagen: string[] = [];
  const huidige = parseDatum(dag.van);
  const eind = parseDatum(dag.tot ?? dag.van);
  while (huidige <= eind) {
    dagen.push(huidige.toISOString().slice(0, 10));
    huidige.setUTCDate(huidige.getUTCDate() + 1);
  }
  return dagen;
}

/** schema.org specialOpeningHoursSpecification, één item per dag. Gesloten
 *  dagen krijgen opens/closes 00:00, zoals Google dat voorschrijft. */
export function specialOpeningHoursSpecification() {
  return feestdagen.dagen.flatMap((dag) => {
    const tijd = parseTijden(dag.tijden);
    return isoDagen(dag).map((datum) => ({
      "@type": "OpeningHoursSpecification",
      validFrom: datum,
      validThrough: datum,
      opens: tijd?.opens ?? "00:00",
      closes: tijd?.closes ?? "00:00",
    }));
  });
}
