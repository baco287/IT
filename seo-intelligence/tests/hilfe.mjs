/* Gemeinsames für die Tests: Testwebsite-Inhalt, Ersatz für Claude, Google und Technikprüfung.
   Nichts hier fragt einen fremden Dienst an oder schreibt in die echten Daten. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { oeffneDb, tageZurueck } from "../kern/db.mjs";
import { ladeEinstellungen } from "../kern/einstellungen.mjs";
import { kontext } from "../orchester.mjs";

export const MENSCH = { name: "Testperson", rolle: "freigabe", art: "mensch" };
export const BEGRIFF = "Angebote schneller schreiben Malerbetrieb";

const absatz = (thema) =>
  `${thema}: Wer ein Angebot schreibt, sucht zuerst die Angaben zusammen. Die Maße stehen auf einem Zettel, die Adresse im Telefon und der letzte Preis in einer alten Datei. Genau dieses Suchen kostet am Abend die meiste Zeit, nicht das Rechnen selbst. Ein fester Ort für alle Angaben nimmt diesen Schritt weg. Danach füllt das Programm die Vorlage und ein Mensch liest das Ergebnis noch einmal durch, bevor es an den Kunden geht.`;

export const briefing = {
  zielgruppe: "Inhaber von Malerbetrieben", suchfrage: "Wie schreibe ich Angebote schneller?", kernaussage: "Erst ordnen, dann automatisieren",
  eigenerNutzen: "Ein Ablauf vom Aufmaß bis zum Versand", gliederung: [{ ueberschrift: "Wo die Zeit bleibt", inhalt: "Suchen statt Rechnen" }],
  fragen: ["Muss ich mein Programm wechseln?"], beispiele: [], grenzen: [], belegeNoetig: [], verwandteSlugs: ["was-ist-ein-ki-agent"],
};
export const text = (aenderung = {}) => ({
  titel: "Angebote im Malerbetrieb schneller schreiben", seitentitel: "Angebote schneller schreiben im Malerbetrieb", kurz: "Angebote schneller schreiben",
  beschreibung: "Angebote im Malerbetrieb schneller schreiben: wo die Zeit verloren geht, welche Angaben zuerst geordnet gehören und was ein Programm übernimmt.",
  einleitung: "Abends noch drei Angebote schreiben: Das kennen viele Malerbetriebe. Meist dauert nicht das Rechnen lange, sondern das Zusammensuchen der Angaben.",
  antwort: "Angebote gehen schneller, wenn alle Angaben zu einem Auftrag an einem Ort liegen und eine Vorlage sie übernimmt. Das Programm füllt aus, ein Mensch prüft Text und Summe und schickt das Angebot ab.",
  zettel: { hand: "Fr. Beck: Angebot Flur, Maße??", zeile: "Angebot Beck, Flur", stand: "verschickt" },
  abschnitte: ["Wo die Zeit verloren geht", "Welche Angaben zuerst geordnet gehören", "Was ein Programm übernimmt", "Was beim Menschen bleibt", "Womit ein Betrieb anfängt"].map((u) => ({ ueberschrift: u, absaetze: [absatz(u)], punkte: [] })),
  checkliste: { titel: "Vor dem ersten Schritt", punkte: ["Vorlage festlegen", "Angaben an einen Ort bringen", "Wer prüft, wer verschickt?"] },
  fragen: [
    { frage: "Muss dafür das bisherige Programm weg?", antwort: "Nein. Oft reicht es, die vorhandene Vorlage mit einem Ort für die Angaben zu verbinden." },
    { frage: "Wer haftet für Rechenfehler?", antwort: "Das klärt der Betrieb vor dem Start. Deshalb liest immer ein Mensch das fertige Angebot." },
    { frage: "Lohnt sich das für wenige Angebote?", antwort: "Bei wenigen Angeboten im Monat meist nicht. Dann genügt eine gute Vorlage." },
  ],
  beispiel: { titel: "", text: "", schritte: [] }, referenzen: [], abschluss: { titel: "", text: "" },
  verwandt: ["was-ist-ein-ki-agent"], quellenNummern: [],
  ...aenderung,
});

/* Ersatz für Claude: antwortet der Reihe nach und merkt sich jede Anfrage */
export function testKi(...antworten) {
  const gefragt = [];
  return {
    name: "Test",
    gefragt,
    endgueltig: () => true,
    async fragen(a) {
      gefragt.push(a);
      const naechste = antworten.shift();
      if (naechste instanceof Error) throw naechste;
      if (!naechste) throw new Error("Der Test hat keine weitere Antwort vorgesehen.");
      return { eingabe: 5000, ausgabe: 2000, abbruch: "end_turn", daten: naechste, ...(naechste.antwortRahmen ?? {}) };
    },
  };
}

/* Google-Zahlen für eine Seite, sechs Wochen lang, Deutschland und Österreich */
export const testGsc = (seite, anfrage) => {
  const tage = [...Array(60)].map((_, n) => tageZurueck(n));
  const zeilen = (land, i) => tage.map((datum) => ({ datum, land, geraet: "MOBILE", seite: `https://qontex.de${seite}`, anfrage, klicks: 1, impressionen: i, position: 12 }));
  return { name: "Test", einzeln: async () => [...zeilen("DEU", 20), ...zeilen("AUT", 1)], summen: async () => [...zeilen("DEU", 25), ...zeilen("AUT", 1)] };
};

export async function testKontext(ersatz = {}, umgebung = {}) {
  const ordner = fs.mkdtempSync(path.join(os.tmpdir(), "seo-test-"));
  const ziel = path.join(ordner, "seiten");
  const einstellungen = ladeEinstellungen({ SEO_DATEN: ordner, ...umgebung });
  einstellungen.ki.mindestabstandMs = 0;
  const abgelegt = [];
  const k = await kontext({
    umgebung: { HOME: ordner },
    ersatz: {
      einstellungen, db: oeffneDb(":memory:"), ki: null, gsc: null,
      abruf: { lesen: async () => ({ status: 404, text: "" }), erreichbar: async () => true },
      ablage: { name: "Testordner", ablegen: async (s) => (abgelegt.push(s), fs.mkdirSync(ziel, { recursive: true }), fs.writeFileSync(path.join(ziel, `${s.slug}.json`), JSON.stringify(s))) },
      technikBericht: async () => ({ seiten: [{ pfad: "/" }], kritisch: [], hinweise: [] }),
      ...ersatz,
    },
  });
  return Object.assign(k, { abgelegt, ordner });
}
