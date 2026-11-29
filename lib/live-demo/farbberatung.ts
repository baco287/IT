/* Beispieldaten der KI-Farbberatung (Live-Demo).
   Nachbau der Farbberatung, die QonteX für Hairvenly gebaut hat: Kundin lädt ein Foto hoch,
   die KI erkennt Helligkeit, Unterton und Farbtyp und empfiehlt die passenden Extensions.
   Hier mit der Extensions-Linie „Nordlicht Hair“ der Beispielfirma – alle Farben, Namen,
   Texte und Zahlen sind Beispiele, nichts stammt von Hairvenly. */

export const MARKE = "Nordlicht Hair";

export type Farbtyp = "einheitlich" | "straehnen" | "balayage" | "ombre";
export const FARBTYP_KURZ: Record<Farbtyp, string> = { einheitlich: "Einheitlich", straehnen: "Strähnen", balayage: "Balayage", ombre: "Ombré" };
export const FARBTYP_INFO: Record<Farbtyp, string> = {
  einheitlich: "Einheitliche Farbe",
  straehnen: "Strähnen / Highlights",
  balayage: "Balayage",
  ombre: "Ombré (Ansatz dunkler)",
};

/** Ein Farbton der Kollektion. l1 = Grundton/Ansatz, l2 = Längen/Highlights (Helligkeit 1–10). w = Wärme −1 (kühl) … +1 (warm). */
export type Farbton = {
  id: string;
  name: string;
  l1: number;
  l2: number;
  w: number;
  typ: Farbtyp;
  /** Farben von oben nach unten (Ansatz, Längen, Spitzen) */
  farben: [string, string, string];
  preis: number;
  lager: number;
  detail: string;
  abgrenzung: string;
};

export const FARBTOENE: Farbton[] = [
  { id: "onyx", name: "Onyx", l1: 1, l2: 1, w: -0.3, typ: "einheitlich", farben: ["#120e0c", "#16110f", "#1d1714"], preis: 79, lager: 34, detail: "Tiefes, reines Schwarz mit kühlem Glanz. Ohne Braunstich, auch im Sonnenlicht.", abgrenzung: "Im Gegensatz zu Mokka zeigt Onyx auch bei Tageslicht keinen braunen Schimmer." },
  { id: "mokka", name: "Mokka", l1: 2.4, l2: 2.5, w: 0.15, typ: "einheitlich", farben: ["#221812", "#2b1d16", "#33241b"], preis: 79, lager: 41, detail: "Schwarzbraun, fast schwarz, mit leicht warmem Braun im Licht.", abgrenzung: "Dunkler als Walnuss, wärmer als Onyx." },
  { id: "walnuss", name: "Walnuss", l1: 3.5, l2: 3.5, w: 0, typ: "einheitlich", farben: ["#352619", "#3d2c22", "#46342a"], preis: 79, lager: 28, detail: "Natürliches Dunkelbraun ohne Rot- oder Goldstich.", abgrenzung: "Neutraler als Kastanie, die einen rötlichen Schimmer hat." },
  { id: "kastanie", name: "Kastanie", l1: 3.6, l2: 3.7, w: 0.65, typ: "einheitlich", farben: ["#43281b", "#4a2c1d", "#563424"], preis: 79, lager: 19, detail: "Warmes Dunkelbraun mit rötlichem Glanz, wie frische Kastanien.", abgrenzung: "Im Gegensatz zu Walnuss deutlich rötlich-warm." },
  { id: "nougat", name: "Nougat", l1: 5, l2: 5.2, w: 0.2, typ: "einheitlich", farben: ["#654936", "#6f5039", "#7a5a43"], preis: 79, lager: 23, detail: "Weiches Hellbraun, leicht warm, sehr natürlich.", abgrenzung: "Etwas kühler und gedeckter als Haselnuss." },
  { id: "haselnuss", name: "Haselnuss", l1: 5, l2: 5.3, w: 0.5, typ: "einheitlich", farben: ["#62432d", "#6b4a32", "#78553a"], preis: 79, lager: 31, detail: "Hellbraun mit goldbraunem Schimmer.", abgrenzung: "Wärmer als Nougat, dunkler als Karamell." },
  { id: "aschbraun", name: "Aschbraun", l1: 5, l2: 5, w: -0.6, typ: "einheitlich", farben: ["#564a42", "#5e5148", "#685a50"], preis: 79, lager: 12, detail: "Kühles, mattes Hellbraun ohne jeden Goldstich.", abgrenzung: "Im Gegensatz zu Nougat ganz ohne Wärme, wirkt leicht gräulich." },
  { id: "kupfer", name: "Kupfer", l1: 6, l2: 6.2, w: 1, typ: "einheitlich", farben: ["#7d4226", "#8a4a2a", "#975634"], preis: 85, lager: 9, detail: "Leuchtendes Kupferrot, intensiv warm.", abgrenzung: "Deutlich roter als Karamell." },
  { id: "karamell", name: "Karamell", l1: 6.4, l2: 6.7, w: 0.7, typ: "einheitlich", farben: ["#8d613b", "#9a6b42", "#a7784d"], preis: 79, lager: 27, detail: "Warmes Dunkelblond mit goldenem Karamellton.", abgrenzung: "Heller als Haselnuss, weniger rot als Kupfer." },
  { id: "honigblond", name: "Honigblond", l1: 7.4, l2: 7.6, w: 0.7, typ: "einheitlich", farben: ["#a77f50", "#b48a58", "#c09765"], preis: 79, lager: 22, detail: "Goldenes Mittelblond, sonnig und warm.", abgrenzung: "Wärmer und goldener als Sandblond." },
  { id: "sandblond", name: "Sandblond", l1: 8, l2: 8.1, w: 0, typ: "einheitlich", farben: ["#b39674", "#bfa17c", "#c9ac88"], preis: 79, lager: 36, detail: "Natürliches Hellblond, weder warm noch kühl.", abgrenzung: "Neutraler als Honigblond, wärmer als Aschblond." },
  { id: "aschblond", name: "Aschblond", l1: 8, l2: 8.1, w: -0.7, typ: "einheitlich", farben: ["#a19483", "#ad9f8c", "#b8ab99"], preis: 79, lager: 18, detail: "Kühles Hellblond mit grauem, mattem Schimmer.", abgrenzung: "Kühler als Sandblond, dunkler als Perlblond." },
  { id: "champagner", name: "Champagner", l1: 9, l2: 9.1, w: 0.3, typ: "einheitlich", farben: ["#cdb794", "#d8c3a0", "#e0ccab"], preis: 85, lager: 14, detail: "Sehr helles Blond mit zartem Goldschimmer.", abgrenzung: "Wärmer als Perlblond, heller als Sandblond." },
  { id: "perlblond", name: "Perlblond", l1: 9.4, l2: 9.5, w: -0.5, typ: "einheitlich", farben: ["#d2c7b7", "#ddd3c4", "#e5dccf"], preis: 85, lager: 16, detail: "Kühles, sehr helles Blond mit perlmuttartigem Glanz.", abgrenzung: "Kühler als Champagner, etwas dunkler als Platin." },
  { id: "platin", name: "Platin", l1: 10, l2: 10, w: -0.8, typ: "einheitlich", farben: ["#e2ddd3", "#e9e5dc", "#efece5"], preis: 89, lager: 7, detail: "Fast weißes, eisiges Platinblond.", abgrenzung: "Das hellste Blond der Kollektion, ganz ohne Gelb." },
  { id: "balayage-karamell", name: "Balayage Karamell", l1: 4, l2: 7.2, w: 0.6, typ: "balayage", farben: ["#4a3223", "#7d5634", "#b08458"], preis: 95, lager: 15, detail: "Dunkelbrauner Grundton mit weich eingearbeiteten Karamell-Strähnen.", abgrenzung: "Im Gegensatz zu Ombré Mokka–Honig laufen die hellen Strähnen bis nach oben." },
  { id: "balayage-champagner", name: "Balayage Champagner", l1: 6, l2: 9, w: 0, typ: "balayage", farben: ["#6f5c4c", "#a8957e", "#d9c8aa"], preis: 95, lager: 11, detail: "Dunkelblonder Grundton mit hellen Champagner-Strähnen.", abgrenzung: "Heller und kühler als Balayage Karamell." },
  { id: "ombre-mokka-honig", name: "Ombré Mokka–Honig", l1: 2.6, l2: 7.5, w: 0.4, typ: "ombre", farben: ["#2e2019", "#6a4a31", "#b48a58"], preis: 95, lager: 8, detail: "Dunkler Ansatz, der in honigblonde Spitzen verläuft.", abgrenzung: "Klarer Verlauf von oben nach unten, ohne Strähnen im Ansatz." },
];

export const ton = (id: string) => FARBTOENE.find((f) => f.id === id)!;

/** Was die Analyse über das Haar der Kundin weiß. */
export type Analyse = {
  l1: number;
  l2: number;
  w: number;
  typ: Farbtyp;
  beschreibung: string;
  /** gemessene Farben Ansatz, Längen, Spitzen */
  messung: [string, string, string];
};

const STUFEN = ["", "Schwarz", "Schwarzbraun", "Dunkelbraun", "Mittelbraun", "Hellbraun", "Dunkelblond", "Mittelblond", "Hellblond", "Sehr helles Blond", "Hell-Lichtblond"];
export const stufe = (l: number) => STUFEN[Math.min(10, Math.max(1, Math.round(l)))];
export const unterton = (w: number) => (w >= 0.35 ? "warm" : w <= -0.35 ? "kühl" : "neutral");
const reflex = (w: number) => (w >= 0.85 ? 4 : w >= 0.35 ? 3 : w <= -0.35 ? 1 : 0);
/** Notation wie beim Friseur, z. B. 7/3 (Mittelblond gold) */
export const notation = (l: number, w: number) => `${Math.min(10, Math.max(1, Math.round(l)))}/${reflex(w)}`;

/** Wie gut passt ein Farbton zum Haar? Kleiner = besser. */
function abstand(a: Analyse, f: Farbton) {
  const mehrtoenig = (t: Farbtyp) => t !== "einheitlich";
  const typStrafe = mehrtoenig(a.typ) !== mehrtoenig(f.typ) ? 1.4 : a.typ !== f.typ ? 0.4 : 0;
  return Math.abs(a.l1 - f.l1) * 0.45 + Math.abs(a.l2 - f.l2) * 0.45 + Math.abs(a.w - f.w) * 1.6 + typStrafe;
}

export type Empfehlung = { ton: Farbton; passt: number; begruendung: string };

function begruende(a: Analyse, f: Farbton): string {
  const dl = (f.l1 + f.l2) / 2 - (a.l1 + a.l2) / 2;
  const hell = Math.abs(dl) < 0.35 ? "Gleiche Helligkeit" : Math.abs(dl) < 0.9 ? `Fast gleiche Helligkeit, eine Nuance ${dl > 0 ? "heller" : "dunkler"}` : `Etwas ${dl > 0 ? "heller" : "dunkler"} als dein Haar`;
  const ua = unterton(a.w), uf = unterton(f.w);
  const ton = ua === uf ? `${uf === "neutral" ? "ebenfalls neutraler Ton" : `ebenfalls ${uf}er Unterton`}` : `${uf}er als dein Haar`;
  const typ =
    f.typ !== "einheitlich" && a.typ !== "einheitlich"
      ? "Der Verlauf von dunkel zu hell passt zu deiner Färbung."
      : f.typ !== "einheitlich"
        ? "Bringt helle Akzente hinein."
        : Math.abs(dl) < 0.9 && ua === uf
          ? "Fügt sich unauffällig in dein Haar ein."
          : "Gute Alternative, falls du es etwas anders möchtest.";
  return `${hell}, ${ton}. ${typ}`;
}

/** Top-Empfehlungen; verschiebung = Feinjustierung durch die Kundin (heller/dunkler, wärmer/kühler). */
export function empfehlen(a: Analyse, verschiebung = { l: 0, w: 0 }, anzahl = 3): Empfehlung[] {
  const ziel = { ...a, l1: a.l1 + verschiebung.l, l2: a.l2 + verschiebung.l, w: a.w + verschiebung.w };
  return FARBTOENE.map((f) => ({ f, d: abstand(ziel, f) }))
    .sort((x, y) => x.d - y.d)
    .slice(0, anzahl)
    .map(({ f, d }) => ({ ton: f, passt: Math.max(61, Math.min(97, Math.round(97 - d * 14))), begruendung: begruende(ziel, f) }));
}

/** Beispielfotos (als Illustration gezeichnet) mit vorbereiteter Analyse. */
export type Beispiel = {
  id: string;
  name: string;
  kurz: string;
  /** Farben im Bild: Ansatz, Längen, Spitzen, optional Strähnen */
  haar: [string, string, string];
  straehnen?: string;
  /** dunkles Kunstlicht → Fotoprüfung schlägt an */
  kunstlicht?: boolean;
  analyse?: Analyse;
};

export const BEISPIELE: Beispiel[] = [
  {
    id: "lea",
    name: "Lea",
    kurz: "Dunkelblond, warm",
    haar: ["#86603f", "#9a6c44", "#a97c50"],
    analyse: { l1: 6.4, l2: 6.7, w: 0.55, typ: "einheitlich", messung: ["#86603f", "#9a6c44", "#a97c50"], beschreibung: "Ein warmes Dunkelblond mit goldenem Schimmer. In den Längen eine Spur heller als am Ansatz, gleichmäßig gefärbt, ohne Strähnen." },
  },
  {
    id: "mara",
    name: "Mara",
    kurz: "Kühles Hellblond",
    haar: ["#a99d8c", "#cbc1b1", "#d8cfc1"],
    analyse: { l1: 8.6, l2: 9.3, w: -0.55, typ: "einheitlich", messung: ["#a99d8c", "#cbc1b1", "#d8cfc1"], beschreibung: "Ein kühles, helles Blond mit leicht perlmuttartigem Glanz. Der Ansatz ist etwas dunkler, ein Gelbstich ist nicht zu sehen." },
  },
  {
    id: "selin",
    name: "Selin",
    kurz: "Balayage",
    haar: ["#45301f", "#6b4a30", "#a47a50"],
    straehnen: "#c2965f",
    analyse: { l1: 4, l2: 7.3, w: 0.58, typ: "balayage", messung: ["#45301f", "#6b4a30", "#b08458"], beschreibung: "Dunkelbrauner Grundton mit warmen, karamellfarbenen Strähnen, die nach unten heller und dichter werden. Typisches Balayage." },
  },
  {
    id: "nina",
    name: "Nina",
    kurz: "Schwarzbraun",
    haar: ["#211711", "#2a1c15", "#33241b"],
    analyse: { l1: 2.3, l2: 2.5, w: 0.15, typ: "einheitlich", messung: ["#211711", "#2a1c15", "#33241b"], beschreibung: "Sehr dunkles Schwarzbraun. Im Licht zeigt sich ein leicht warmer Braunton, es ist also kein reines Schwarz." },
  },
  {
    id: "abend",
    name: "Abendfoto",
    kurz: "bei Kunstlicht",
    haar: ["#3b2a1d", "#4c3524", "#5a3f2a"],
    kunstlicht: true,
  },
];

export const FOTOPRUEFUNG_KUNSTLICHT = {
  titel: "Dieses Foto ist zu dunkel",
  text: "Das Bild ist bei gelbem Kunstlicht entstanden. Dein Haar würde dadurch dunkler und wärmer wirken, als es ist, und die Empfehlung wäre ungenau.",
  tipp: "Mach das Foto am besten tagsüber am Fenster, ohne Blitz und ohne Filter.",
};

export const TIPPS = [
  { titel: "Tageslicht", text: "Am Fenster, am besten bei bewölktem Himmel" },
  { titel: "Haar offen", text: "Fällt natürlich über die Schultern" },
  { titel: "Kein Blitz, kein Filter", text: "Beides verfälscht die Farbe" },
  { titel: "Ansatz sichtbar", text: "Zeigt die natürliche Grundfarbe" },
];

/* ---------- Team-Ansicht ---------- */

export const KENNZAHLEN = {
  zeitraum: "letzte 30 Tage",
  analysen: 2_418,
  fotoAbgelehnt: 0.07,
  kaufQuote: 0.19,
  umsatz: 41_270,
  korrekturQuote: 0.04,
  kostenProAnalyse: 0.017,
  dauer: "24 s",
};

/** Analysen pro Tag (14 Tage bis 20.11.) */
export const ANALYSEN_VERLAUF = [64, 71, 58, 66, 92, 104, 77, 69, 74, 81, 63, 118, 131, 96].map((n, i) => ({
  tag: `2026-11-${String(7 + i).padStart(2, "0")}`,
  analysen: n,
  kaeufe: Math.round(n * (0.16 + ((i * 7) % 5) / 100)),
}));

export const HAEUFIG = [
  { id: "karamell", anteil: 0.14 },
  { id: "honigblond", anteil: 0.12 },
  { id: "balayage-karamell", anteil: 0.11 },
  { id: "haselnuss", anteil: 0.09 },
  { id: "sandblond", anteil: 0.08 },
  { id: "mokka", anteil: 0.07 },
];

export type Korrektur = { wann: string; von: string; ki: string; richtig: string; grund: string; aktiv: boolean };

export const KORREKTUREN: Korrektur[] = [
  { wann: "19.11.", von: "Salon Lichtblick", ki: "Mokka", richtig: "Onyx", grund: "Foto bei Abendsonne, das Haar ist reines Schwarz. Warmes Licht macht Schwarz bräunlich.", aktiv: true },
  { wann: "17.11.", von: "Jana (Team)", ki: "Kupfer", richtig: "Karamell", grund: "Rotstich kam von der Wandfarbe im Hintergrund, nicht vom Haar.", aktiv: true },
  { wann: "12.11.", von: "Studio Haarzeit", ki: "Sandblond", richtig: "Balayage Champagner", grund: "Feine helle Strähnen waren auf dem kleinen Foto kaum zu sehen.", aktiv: true },
  { wann: "08.11.", von: "Jana (Team)", ki: "Aschblond", richtig: "Perlblond", grund: "Silbershampoo lässt die Längen dunkler und grauer wirken.", aktiv: false },
];

export const SYNC = { quelle: "Google-Tabelle „Farben Shop“", farben: FARBTOENE.length, felder: FARBTOENE.length * 7, zuletzt: "heute, 06:00" };
