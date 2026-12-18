/* Fragen und Auswertung des Digitalisierungschecks (/tools/digitalisierungscheck/).
   Keine Vergleichswerte mit anderen Betrieben: Dafür gibt es keine belastbaren Daten. */

export type Antwort = 0 | 1 | 2;
export const ANTWORTEN: { wert: Antwort; text: string }[] = [
  { wert: 2, text: "Ja" },
  { wert: 1, text: "Teilweise" },
  { wert: 0, text: "Nein" },
];

export type Bereich = {
  id: string;
  name: string;
  fragen: [string, string, string];
  rat: string;
  links: { href: string; name: string }[];
};

/* Reihenfolge = Vorrang bei Gleichstand: erst sichern, dann Anfragen, dann Abläufe, dann Website */
export const BEREICHE: Bereich[] = [
  {
    id: "sicherheit",
    name: "Technik und Sicherheit",
    fragen: [
      "Unsere Daten werden täglich gesichert, und das Zurückspielen haben wir schon geprobt.",
      "Wichtige Zugänge sind mit einem zweiten Faktor geschützt, nicht nur mit einem Passwort.",
      "Wer den Betrieb verlässt, verliert noch am selben Tag alle Zugänge.",
    ],
    rat: "Fangen Sie hier an, auch wenn es am wenigsten Spaß macht. Ohne Sicherung und saubere Zugänge steht jede weitere Neuerung auf wackeligem Boden.",
    links: [
      { href: "/leistungen/cybersecurity", name: "IT-Sicherheit" },
      { href: "/leistungen/backup-recovery", name: "Backup & Wiederherstellung" },
    ],
  },
  {
    id: "anfragen",
    name: "Anfragen und Termine",
    fragen: [
      "Anfragen von Telefon, E-Mail, WhatsApp und Website landen an einem gemeinsamen Ort.",
      "Kunden können auch abends eine Anfrage stellen oder einen Termin buchen.",
      "Termine werden von allein bestätigt, und vorher geht eine Erinnerung raus.",
    ],
    rat: "Hier gehen am leichtesten Aufträge verloren. Ein gemeinsamer Eingang für alle Anfragen bringt oft mehr als jedes weitere Programm.",
    links: [
      { href: "/loesungen/whatsapp-automatisierung", name: "WhatsApp-Automatisierung" },
      { href: "/loesungen/termin-buchungssysteme", name: "Termin- und Buchungssysteme" },
    ],
  },
  {
    id: "ablaeufe",
    name: "Abläufe und Daten",
    fragen: [
      "Angaben werden einmal eingetippt und danach nur noch weitergegeben.",
      "Jeder im Team sieht den Stand eines Auftrags, ohne nachzufragen.",
      "Angebote und Rechnungen entstehen aus Daten, die schon da sind.",
    ],
    rat: "Suchen Sie die eine Angabe, die am häufigsten doppelt getippt wird. Das ist fast immer die beste erste Automatisierung.",
    links: [
      { href: "/leistungen/prozessautomatisierung", name: "Prozessautomatisierung" },
      { href: "/loesungen/business-tools", name: "Business-Tools" },
    ],
  },
  {
    id: "website",
    name: "Website und Vertrieb",
    fragen: [
      "Unsere Website ist am Handy gut bedienbar, und alle Angaben stimmen.",
      "Man findet uns bei Google mit unseren Leistungen, nicht nur mit dem Firmennamen.",
      "Offene Anfragen und Angebote fasst jemand verlässlich nach.",
    ],
    rat: "Prüfen Sie zuerst, ob Ihre Website die drei häufigsten Kundenfragen beantwortet und ob die Anfrage am Handy in einer Minute klappt.",
    links: [
      { href: "/leistungen/webentwicklung", name: "Webentwicklung" },
      { href: "/loesungen/crm-automatisierung", name: "CRM-Automatisierung" },
    ],
  },
];

export const FRAGEN_GESAMT = BEREICHE.length * 3;

export type Antworten = Record<string, Antwort | undefined>;
export const schluessel = (bereich: string, i: number) => `${bereich}-${i}`;

export function werte(a: Antworten) {
  const bereiche = BEREICHE.map((b) => ({
    bereich: b,
    punkte: b.fragen.reduce((summe, _, i) => summe + (a[schluessel(b.id, i)] ?? 0), 0),
  }));
  const beantwortet = Object.values(a).filter((x) => x !== undefined).length;
  /* Der schwächste Bereich zuerst; bei Gleichstand gilt die Reihenfolge oben */
  const zuerst = bereiche.reduce((min, x) => (x.punkte < min.punkte ? x : min));
  return { bereiche, beantwortet, fertig: beantwortet === FRAGEN_GESAMT, zuerst };
}
