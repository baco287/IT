/* Merkt sich innerhalb eines Besuchs, von welcher Seite jemand zum Formular kam und was er im
   Rechner eingetragen hat. Nur im Arbeitsspeicher des Browsers: kein Cookie, kein Speicher auf dem
   Gerät, nichts wird übertragen, solange niemand das Formular abschickt. Beim Neuladen ist es weg. */
let aktuell = "";
let vorher = "";
let notiz = "";

export function merkeSeite(pfad: string) {
  if (pfad === aktuell) return;
  vorher = aktuell;
  aktuell = pfad;
}
export const vorherigeSeite = () => vorher;

export function merkeErgebnis(text: string) {
  notiz = text;
}
export const gemerktesErgebnis = () => notiz;
