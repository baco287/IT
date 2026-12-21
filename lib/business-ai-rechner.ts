/* Rechenweg des Rechners auf /business-ai/. Bewusst einfach und auf der Seite Schritt für Schritt
   sichtbar. Importiert nichts, damit die Tests direkt laufen (seo-intelligence/tests). */

export type BaEingabe = {
  /** Kundenanfragen im Monat (Telefon, WhatsApp, E-Mail zusammen) */
  anfragen: number;
  /** Minuten, die eine Anfrage heute im Schnitt kostet */
  minutenJeAnfrage: number;
  /** Terminbuchungen im Monat */
  buchungen: number;
  /** Minuten je Terminbuchung, mit Rückfragen und Umbuchen */
  minutenJeBuchung: number;
  /** verpasste Anrufe im Monat */
  verpasst: number;
  /** Personalkosten je Stunde in Euro, mit Lohnnebenkosten */
  kostenProStunde: number;
  /** Anteil, den die KI übernimmt, 0 bis 100 */
  anteil: number;
};

export type BaErgebnis = {
  stundenAnfragen: number;
  stundenBuchungen: number;
  stundenHeute: number;
  stundenFrei: number;
  wertMonat: number;
  wertJahr: number;
  /** Anrufe im Monat, die angenommen statt verpasst werden. Bewusst kein Eurobetrag. */
  anrufe: number;
};

export function rechneBa(e: BaEingabe): BaErgebnis {
  const stundenAnfragen = (e.anfragen * e.minutenJeAnfrage) / 60;
  const stundenBuchungen = (e.buchungen * e.minutenJeBuchung) / 60;
  const stundenHeute = stundenAnfragen + stundenBuchungen;
  const stundenFrei = (stundenHeute * e.anteil) / 100;
  const wertMonat = stundenFrei * e.kostenProStunde;
  return { stundenAnfragen, stundenBuchungen, stundenHeute, stundenFrei, wertMonat, wertJahr: wertMonat * 12, anrufe: e.verpasst };
}
