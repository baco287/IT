/* Beispieldaten des Packplatzes (Live-Demo).
   Nachbau des Pack-Systems, das QonteX für Hairvenly gebaut hat: Lieferschein scannen, jeden
   Artikel scannen, Beweisfoto, Versand an Shopify melden. Hier mit dem Sortiment der
   Beispielfirma „Nordlicht Naturkosmetik“ – alle Bestellungen, Namen und Zahlen sind Beispiele. */

export type Form = "flasche" | "tiegel" | "tube" | "box" | "stueck";

export type Artikel = {
  id: string;
  name: string;
  variante: string;
  ean: string;
  form: Form;
  /** Farben für die Zeichnung: Inhalt/Verpackung, Deckel */
  farbe: [string, string];
};

export const ARTIKEL: Record<string, Artikel> = {
  sanddorn30: { id: "sanddorn30", name: "Sanddorn-Gesichtsöl", variante: "30 ml", ean: "4260738100301", form: "flasche", farbe: ["#f59e0b", "#7c2d12"] },
  sanddorn50: { id: "sanddorn50", name: "Sanddorn-Gesichtsöl", variante: "50 ml", ean: "4260738100318", form: "flasche", farbe: ["#ea580c", "#7c2d12"] },
  ringelblume: { id: "ringelblume", name: "Ringelblumen-Creme", variante: "reichhaltig · 50 ml", ean: "4260738100325", form: "tiegel", farbe: ["#fcd34d", "#a16207"] },
  hyaluron: { id: "hyaluron", name: "Hyaluron-Serum mit Aloe", variante: "30 ml", ean: "4260738100349", form: "flasche", farbe: ["#5eead4", "#115e59"] },
  lippen: { id: "lippen", name: "Lippenbalsam Honig", variante: "4,8 g", ean: "4260738100356", form: "tube", farbe: ["#fde68a", "#b45309"] },
  winterbox: { id: "winterbox", name: "Nordlicht Winterbox", variante: "Geschenkset", ean: "4260738100363", form: "box", farbe: ["#6366f1", "#e0e7ff"] },
  toner: { id: "toner", name: "Reiswasser-Toner", variante: "150 ml", ean: "4260738100370", form: "flasche", farbe: ["#e7e5e4", "#57534e"] },
  shampoo: { id: "shampoo", name: "Festes Shampoo Brennnessel", variante: "60 g", ean: "4260738100387", form: "stueck", farbe: ["#86efac", "#166534"] },
  seife: { id: "seife", name: "Pflanzenseife Lavendel", variante: "100 g", ean: "4260738100394", form: "stueck", farbe: ["#c4b5fd", "#5b21b6"] },
};

export type Position = { artikel: string; menge: number };

export type Bestellung = {
  nr: string;
  kunde: string;
  ort: string;
  adresse: string;
  /** Hinweis zur Adresse (z. B. Hausnummer fehlt) */
  adresseWarnung?: string;
  datum: string;
  positionen: Position[];
  gewerbe?: boolean;
  notiz?: string;
  /** Was zusätzlich auf dem Packtisch liegt (falscher Artikel zum Ausprobieren) */
  stoerer?: string;
};

export const BESTELLUNGEN: Bestellung[] = [
  {
    nr: "NL-10489",
    kunde: "Pia Lehmann",
    ort: "Köln",
    adresse: "Lindenallee 14, 50968 Köln",
    datum: "20.11. 07:42",
    positionen: [
      { artikel: "sanddorn30", menge: 1 },
      { artikel: "ringelblume", menge: 1 },
      { artikel: "hyaluron", menge: 1 },
    ],
    stoerer: "sanddorn50",
    notiz: "Ersatz für ausgelaufenes Serum – bitte extra gut polstern",
  },
  {
    nr: "NL-10490",
    kunde: "Jule Martens",
    ort: "Hamburg",
    adresse: "Eppendorfer Weg 201, 20253 Hamburg",
    datum: "20.11. 08:15",
    positionen: [
      { artikel: "winterbox", menge: 1 },
      { artikel: "lippen", menge: 2 },
    ],
    stoerer: "seife",
  },
  {
    nr: "NL-10491",
    kunde: "Studio Hautnah",
    ort: "München",
    adresse: "Gärtnerplatz 3, 80469 München",
    datum: "20.11. 08:58",
    gewerbe: true,
    positionen: [
      { artikel: "ringelblume", menge: 6 },
      { artikel: "sanddorn30", menge: 4 },
    ],
    stoerer: "sanddorn50",
  },
  {
    nr: "NL-10492",
    kunde: "Helga Brandt",
    ort: "Bremen",
    adresse: "Am Wall, 28195 Bremen",
    adresseWarnung: "Hausnummer fehlt – DHL nimmt die Adresse so nicht an.",
    datum: "20.11. 09:20",
    positionen: [
      { artikel: "toner", menge: 1 },
      { artikel: "seife", menge: 2 },
    ],
  },
  {
    nr: "NL-10493",
    kunde: "Maxi Becker",
    ort: "Leipzig",
    adresse: "Karl-Heine-Straße 52, 04229 Leipzig",
    datum: "20.11. 09:47",
    positionen: [
      { artikel: "shampoo", menge: 1 },
      { artikel: "seife", menge: 1 },
    ],
  },
];

export const BEARBEITERIN = "Jana";
export const HEUTE_VERSENDET = 23;

/* ---------- Statistik ---------- */

export const PACK_KENNZAHLEN = {
  zeitraum: "letzte 30 Tage",
  pakete: 1_146,
  packZeit: "2:48 min",
  scans: 4_912,
  fehlscanQuote: 0.019,
  abgefangen: 93,
  reklamationenVorher: 31,
  reklamationenJetzt: 4,
};

const TEAM_NAMEN = ["Jana", "Mia", "Tom"] as const;
export const TEAM = [
  { name: "Jana", pakete: 512, zeit: "2:31 min", fehlscans: 0.014, farbe: "#0f766e" },
  { name: "Mia", pakete: 401, zeit: "2:55 min", fehlscans: 0.021, farbe: "#14b8a6" },
  { name: "Tom", pakete: 233, zeit: "3:12 min", fehlscans: 0.026, farbe: "#99f6e4" },
];

/** Pakete pro Tag (14 Tage bis 20.11.), aufgeteilt nach Person */
export const PAKETE_VERLAUF = [31, 36, 18, 0, 34, 39, 41, 38, 44, 22, 0, 47, 58, 52].map((n, i) => {
  const jana = Math.round(n * 0.45), mia = Math.round(n * 0.35);
  return { tag: `2026-11-${String(7 + i).padStart(2, "0")}`, [TEAM_NAMEN[0]]: jana, [TEAM_NAMEN[1]]: mia, [TEAM_NAMEN[2]]: n - jana - mia };
});

export type Fehlscan = { wann: string; nr: string; wer: string; art: "variante" | "artikel" | "zuviel"; text: string };

export const FEHLSCANS: Fehlscan[] = [
  { wann: "20.11. 08:04", nr: "NL-10486", wer: "Mia", art: "variante", text: "Sanddorn-Öl 50 ml gescannt, bestellt war 30 ml" },
  { wann: "19.11. 15:31", nr: "NL-10477", wer: "Tom", art: "artikel", text: "Pflanzenseife Lavendel gehört nicht zur Bestellung" },
  { wann: "19.11. 11:12", nr: "NL-10471", wer: "Jana", art: "zuviel", text: "Lippenbalsam 3× gescannt, bestellt waren 2" },
  { wann: "18.11. 16:48", nr: "NL-10460", wer: "Mia", art: "variante", text: "Ringelblumen-Creme „leicht“ statt „reichhaltig“" },
  { wann: "18.11. 09:20", nr: "NL-10452", wer: "Tom", art: "artikel", text: "Reiswasser-Toner gehört nicht zur Bestellung" },
];

export const ARCHIV = [
  { nr: "NL-10488", kunde: "Sabine Köhler", wer: "Jana", zeit: "20.11. 09:58", dauer: "2:12 min", artikel: ["hyaluron", "lippen"] },
  { nr: "NL-10487", kunde: "Lena Vogt", wer: "Mia", zeit: "20.11. 09:51", dauer: "3:05 min", artikel: ["ringelblume", "sanddorn30", "toner"] },
  { nr: "NL-10486", kunde: "Anna Schulz", wer: "Mia", zeit: "20.11. 08:09", dauer: "4:40 min", artikel: ["sanddorn30", "seife"], fehlscan: true },
  { nr: "NL-10485", kunde: "Kosmetik am Markt", wer: "Jana", zeit: "19.11. 16:22", dauer: "5:18 min", artikel: ["ringelblume", "hyaluron", "winterbox"] },
];
