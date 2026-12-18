/* Suchbegriffe vergleichen: gleiche Schreibweise, Überschneidung, Suchabsicht. Feste Regeln,
   keine KI, damit jede Einstufung nachvollziehbar bleibt. */

const FUELL = new Set(
  "der die das den dem des ein eine einen einem einer eines und oder für fuer mit von vom im in ins am an auf aus bei zu zum zur ist sind was wie wann wo wer warum welche welcher welches sich ich wir unser unsere mein meine lassen".split(" ")
);

export const normal = (t) =>
  t.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, " ").trim();

/* Schlüssel: gleich, wenn nur Reihenfolge, Füllwörter oder Bindestriche anders sind */
export const schluessel = (t) => woerterVon(t).sort().join(" ") || normal(t);

/* Einfacher Wortstamm: genug, um „Agent/Agenten“ und „Website/Webseite“ zusammenzubringen */
const GLEICH = { webseite: "website", homepage: "website", internetseite: "website", webseiten: "website", websites: "website", webauftritt: "website", firma: "unternehmen", betrieb: "unternehmen", firmen: "unternehmen", kuenstliche: "ki", intelligenz: "ki", ai: "ki", gestalten: "erstellen", bauen: "erstellen", programmieren: "erstellen", entwickeln: "entwicklung", online: "online" };
function stamm(w) {
  if (GLEICH[w]) return GLEICH[w];
  if (w.length <= 4) return w;
  return w.replace(/(innen|ungen|ung|ern|en|er|es|e|n|s)$/, (endung) => (w.length - endung.length >= 4 ? "" : endung));
}
export const woerterVon = (t) => [...new Set(normal(t).split(" ").filter((w) => w && !FUELL.has(w)).map(stamm))];

/* 0 bis 1: wie viel zwei Suchbegriffe gemeinsam haben */
export function aehnlich(a, b) {
  const x = new Set(woerterVon(a));
  const y = new Set(woerterVon(b));
  if (!x.size || !y.size) return 0;
  const gemeinsam = [...x].filter((w) => y.has(w)).length;
  return gemeinsam / (x.size + y.size - gemeinsam);
}
export const UEBERSCHNEIDUNG_AB = 0.67;

const MARKE = /\bqontex\b|\bqonte x\b/;
const KAUF = /\b(agentur|anbieter|dienstleister|firma|beauftragen|erstellen lassen|entwickeln lassen|programmieren lassen|machen lassen|entwicklung|beratung|angebot|einrichten lassen|lassen|buchungssystem|software fuer|fuer handwerker|fuer werkstaetten|fuer friseure|fuer praxen)\b/;
const VERGLEICH = /\b(kosten|kostet|preis|preise|vergleich|oder|vs|unterschied|alternative|beste|test|lohnt|sinnvoll|roi)\b/;
const FRAGE = /\b(was|wie|warum|wann|welche|welcher|wo|beispiele|definition|bedeutung|anleitung|tipps|einfach erklaert|checkliste)\b/;

export function suchabsicht(begriff) {
  const b = normal(begriff);
  if (MARKE.test(b)) return "marke";
  if (VERGLEICH.test(b)) return "vergleich";
  if (FRAGE.test(b)) return "information";
  if (KAUF.test(b)) return "kauf";
  return "unbekannt";
}

export const slugAus = (t) => normal(t).replace(/ /g, "-").slice(0, 70).replace(/-+$/, "");
