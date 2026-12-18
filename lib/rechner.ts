/* Rechenweg des Automatisierungsrechners (/tools/automatisierungsrechner/). Bewusst einfach und
   auf der Seite Schritt für Schritt sichtbar. Importiert nichts, damit die Tests direkt laufen. */

/** Arbeitswochen im Jahr: 52 abzüglich Urlaub und Feiertage, grob gerundet */
export const ARBEITSWOCHEN = 46;

export type Eingabe = {
  personen: number;
  stundenProWoche: number;
  kostenProStunde: number;
  /** 0 bis 100 */
  anteil: number;
  laufendProMonat: number;
  /** einmalige Kosten, 0 = nicht angegeben */
  einmalig: number;
};

export type Ergebnis = {
  stundenHeute: number;
  stundenFrei: number;
  wert: number;
  uebrig: number;
  /** Monate, bis die einmaligen Kosten gedeckt sind. null = nicht angegeben oder nie */
  monate: number | null;
};

export function rechne(e: Eingabe): Ergebnis {
  const stundenHeute = (e.personen * e.stundenProWoche * ARBEITSWOCHEN) / 12;
  const stundenFrei = (stundenHeute * e.anteil) / 100;
  const wert = stundenFrei * e.kostenProStunde;
  const uebrig = wert - e.laufendProMonat;
  return { stundenHeute, stundenFrei, wert, uebrig, monate: e.einmalig > 0 && uebrig > 0 ? e.einmalig / uebrig : null };
}

/** „1.234,5“, „12,5“ und „12.5“ lesen. NaN, wenn es keine Zahl ist. */
export function zahl(text: string): number {
  const t = text.trim().replace(/\s/g, "");
  if (!/^\d[\d.,]*$/.test(t)) return NaN;
  if (t.includes(",")) return Number(t.replace(/\./g, "").replace(",", "."));
  /* Punkt nur dann als Tausenderpunkt lesen, wenn genau drei Ziffern folgen */
  return Number(/^\d{1,3}(\.\d{3})+$/.test(t) ? t.replace(/\./g, "") : t);
}
