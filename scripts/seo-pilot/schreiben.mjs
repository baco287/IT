#!/usr/bin/env node
/* ==================================================================
   SEO-Pilot: schreibt die nächste Seite.

   1. Nimmt das oberste Thema aus inhalte/themen.json. Ist die Liste leer,
      lässt er Claude neue Themen vorschlagen.
   2. Lässt Claude die Seite als JSON schreiben. Fakten über QonteX kommen
      nur aus lib/company.ts, lib/offers.ts, lib/faqs.ts und inhalte/fakten.json.
   3. Prüft sie mit denselben Regeln wie der Build (lib/seiten-regeln.ts).
      Fehler gehen einmal zur Korrektur an Claude zurück. Besteht die Seite
      dann immer noch nicht, wird nichts gespeichert: Das Thema rückt ans
      Ende der Liste und wird nach zwei Fehlversuchen gestrichen.
   4. Speichert inhalte/seiten/<slug>.json, streicht das Thema und verlinkt
      die neue Seite von den verwandten Seiten aus.

   Aufruf:  npm run seo:schreiben
   Braucht ANTHROPIC_API_KEY (bei GitHub als Secret, lokal als Umgebungsvariable).
   Mit --probe wird nichts gespeichert, die Seite nur angezeigt.
   Anleitung: docs/SEO-PILOT.md
   ================================================================== */
import fs from "node:fs";
import path from "node:path";
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import { FAQS, SEITEN, THEMEN, angebote, fakten, firma, ladeSeiten, lesen, pruefkontext, regeln, schreiben } from "./gemeinsam.mjs";

const { alleTexte, pruefeSeite, seitenPfad, verboteneAusdruecke, verboteneWoerter, woerter } = regeln;

const PROBE = process.argv.includes("--probe");
const MODELL = "claude-opus-5-5";
/* Preis je Million Tokens in US-Dollar (Eingabe, Ausgabe), nur für die Kostenanzeige im SEO Center */
const PREIS = { eingabe: 4, ausgabe: 20 };

const heute = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });
const verbrauch = { eingabe: 0, ausgabe: 0 };

function ausgabe(name, wert) {
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `${name}=${wert}\n`);
}

/* Ergebnis des Laufs als Datei (Umgebungsvariable SEO_PROTOKOLL), für das SEO Center */
function protokoll(daten) {
  if (!process.env.SEO_PROTOKOLL) return;
  const dollar = (verbrauch.eingabe * PREIS.eingabe + verbrauch.ausgabe * PREIS.ausgabe) / 1_000_000;
  schreiben(process.env.SEO_PROTOKOLL, {
    zeit: new Date().toISOString(),
    modell: MODELL,
    tokens: { ...verbrauch },
    kostenDollar: Math.round(dollar * 100) / 100,
    ...daten,
  });
}

process.on("uncaughtException", (e) => {
  const meldung =
    e instanceof Anthropic.AuthenticationError
      ? "Claude nimmt den Schlüssel nicht an (ANTHROPIC_API_KEY prüfen)."
      : e instanceof Anthropic.RateLimitError
        ? "Claude meldet: zu viele Anfragen oder Guthaben aufgebraucht. Beim nächsten Lauf wird es erneut versucht."
        : e instanceof Anthropic.APIError
          ? `Claude antwortet mit Fehler ${e.status}: ${e.message}`
          : String(e?.message ?? e);
  console.error(e);
  protokoll({ ergebnis: "fehler", fehler: [meldung] });
  process.exit(1);
});

const seiten = ladeSeiten().map((x) => x.s);

if (!process.env.ANTHROPIC_API_KEY) {
  console.log("Kein ANTHROPIC_API_KEY gesetzt. Der Pilot schreibt diesmal keine Seite.");
  protokoll({ ergebnis: "kein-schluessel" });
  ausgabe("neu", "");
  process.exit(0);
}

const client = new Anthropic();

/* ---------- Fakten über QonteX (nur aus der Website und dem Faktenblatt) ---------- */

const faktenText = `
FIRMA: ${firma.COMPANY.brand}, ein Angebot der ${firma.COMPANY.legalName}. ${firma.SITE_DESCRIPTION}
QonteX spricht von sich als „wir“ und spricht Leser immer mit „Sie“ an.

ÜBER QONTEX:
${fakten.ueber.map((x) => `- ${x}`).join("\n")}

LEISTUNGEN UND LÖSUNGEN (nur diese gibt es; in Klammern der Pfad der Seite auf qontex.de):
${angebote
  .map((a) => `- ${a.name} (${a.pfad}): ${a.short} Umfang: ${a.scope.join("; ")}.${a.note ? ` Hinweis: ${a.note.text}` : ""}`)
  .join("\n")}

REFERENZEN (nur diese dürfen genannt werden, und nur mit diesen Angaben):
${fakten.referenzen.map((r) => `- ${r.name}: ${r.was}. ${r.text}`).join("\n")}

SO BEANTWORTET QONTEX HÄUFIGE FRAGEN (Haltung übernehmen, nicht wörtlich abschreiben):
${FAQS.map((x) => `- ${x.q} ${x.a}`).join("\n")}

DAS DARFST DU NICHT BEHAUPTEN:
${fakten.nicht_behaupten.map((x) => `- ${x}`).join("\n")}
`.trim();

const regelText = `
REGELN (jede Seite wird automatisch geprüft; verstößt sie dagegen, wird sie verworfen):
1. Erfinde nichts über QonteX. Keine Kunden, Projekte, Ergebnisse, Zahlen, Auszeichnungen, Partnerschaften, Standorte, Mitarbeiter oder Abläufe, die oben nicht stehen. Was du nicht weißt, lässt du weg oder formulierst als Schritt, der im Gespräch geklärt wird.
2. Allgemeines Fachwissen nur, wenn es sicher stimmt und nicht in wenigen Monaten veraltet. Keine Statistiken, Studien, Umfragen, Prozentangaben oder Marktzahlen. Über fremde Produkte keine Aussagen zu Preisen, Tarifen oder einzelnen Funktionen. Keine Rechtsauskünfte.
3. Keine Preise und keine Beträge, auch nicht als Spanne oder Beispiel: kein „€“, kein „Euro“. Was etwas kostet, hängt vom Umfang ab und steht im Angebot.
4. Keine Werbesprache und keine leeren Floskeln. Verboten sind unter anderem: ${[...verboteneAusdruecke, ...verboteneWoerter].map((w) => `„${w}“`).join(", ")}.
5. Keine Gedankenstriche (– oder —). Nimm Punkt, Komma oder Doppelpunkt.
6. Keine Telefonnummern, keine Links, keine E-Mail-Adressen im Text. Die Seite zeigt Kontakt, Knöpfe und Verweise selbst an.
7. Sie-Ansprache, kurze klare Sätze, konkrete Substantive. Schreibe wie ein erfahrener Berater, der einem Inhaber am Tisch etwas erklärt: mit Beispielen aus dem Betriebsalltag statt mit Fachwörtern. Erfundene Beispielsituationen sind erlaubt, wenn sie als Beispiel erkennbar sind und keinem echten Kunden zugeschrieben werden. Keine Einleitungsfloskeln, keine Zusammenfassung am Ende.
8. Kein Satz darf wörtlich aus einer anderen Seite stammen. Jede Seite braucht eigenen Inhalt mit echtem Nutzen, keine umformulierte Kopie einer vorhandenen Seite oder Leistungsseite.
9. Längen: kurz 6 bis 34 Zeichen (Name der Seite in Listen und Pfadnavigation, auch ohne Zusammenhang verständlich, zum Beispiel „WhatsApp-KI im Handwerk“), seitentitel 25 bis 50 Zeichen (ohne „| QonteX“, das wird angehängt), beschreibung 110 bis 158 Zeichen, titel 20 bis 70 Zeichen, einleitung 60 bis 300 Zeichen, 3 bis 7 Abschnitte mit je mindestens einem Absatz, 3 bis 6 Fragen, insgesamt 500 bis 1100 Wörter. Der Suchbegriff gehört sinngemäß in titel, seitentitel, beschreibung und den ersten Abschnitt, natürlich formuliert und nicht öfter als nötig.
10. zettel: Die Website zeigt im Kopf jeder Seite einen Notizzettel, der zur erledigten Zeile im System wird. „hand“ (8 bis 50 Zeichen) ist die handschriftliche Notiz, wie sie heute im Betrieb auf einem Zettel steht, passend zum Thema, gern knapp und salopp. „zeile“ (6 bis 32 Zeichen) ist dieselbe Sache als ordentlicher Eintrag im System. „stand“ (3 bis 12 Zeichen) ist ein Wort für den Zustand, zum Beispiel „erledigt“, „gebucht“, „versendet“ oder „läuft“. Namen auf dem Zettel sind erfundene Allerweltsnamen.
11. verwandt: 1 bis 3 Slugs aus der Liste der vorhandenen Seiten, die thematisch passen. Nur Slugs, die es gibt.
12. Seiten der Art „landingpage“ richten sich an Inhaber, die für ihre Branche oder ihr Vorhaben eine Lösung suchen: welches Problem, was QonteX dafür umsetzt (nur aus der Liste oben), wie es im Alltag aussieht, wo die Grenzen liegen, wie der Start abläuft. Seiten der Art „ratgeber“ beantworten eine Frage gründlich und ehrlich und erwähnen QonteX nur dort, wo es dem Leser hilft.
`.trim();

const system = `Du schreibst Seiten für qontex.de, die Website der IT-Agentur QonteX. Ziel: Inhaber und Entscheider kleiner und mittelständischer Betriebe, die bei Google nach einem Thema rund um KI, Automatisierung, Websites oder Software suchen, finden eine Seite, die ihre Frage wirklich beantwortet, und melden sich danach für ein Gespräch.\n\n${faktenText}\n\n${regelText}`;

/* ---------- Schemas für die Antworten ---------- */

const SeitenSchema = z.object({
  titel: z.string(),
  seitentitel: z.string(),
  kurz: z.string(),
  beschreibung: z.string(),
  einleitung: z.string(),
  zettel: z.object({ hand: z.string(), zeile: z.string(), stand: z.string() }),
  abschnitte: z.array(
    z.object({
      ueberschrift: z.string(),
      absaetze: z.array(z.string()),
      punkte: z.array(z.string()),
    })
  ),
  fragen: z.array(z.object({ frage: z.string(), antwort: z.string() })),
  verwandt: z.array(z.string()),
});

const ThemenSchema = z.object({
  themen: z.array(
    z.object({
      slug: z.string(),
      art: z.enum(["landingpage", "ratgeber"]),
      suchbegriff: z.string(),
      angebot: z.string(),
      hinweis: z.string(),
    })
  ),
});

/* Claude lehnt ein Thema ab (kommt praktisch nicht vor, soll aber keinen Lauf blockieren) */
class Ablehnung extends Error {}

async function frage(nachrichten, format) {
  const antwort = await client.messages.parse({
    model: MODELL,
    max_tokens: 16000,
    output_config: { effort: "high", format },
    system,
    messages: nachrichten,
  });
  verbrauch.eingabe += antwort.usage?.input_tokens ?? 0;
  verbrauch.ausgabe += antwort.usage?.output_tokens ?? 0;
  if (antwort.stop_reason === "refusal")
    throw new Ablehnung(`Claude hat das Thema abgelehnt. ${antwort.stop_details?.explanation ?? ""}`.trim());
  if (antwort.stop_reason === "max_tokens") throw new Error("Antwort war zu lang und wurde abgeschnitten.");
  if (!antwort.parsed_output) throw new Error("Antwort ließ sich nicht lesen.");
  const text = antwort.content.find((b) => b.type === "text")?.text ?? "";
  return { daten: antwort.parsed_output, text };
}

const vorhanden = () =>
  seiten.map((s) => `- ${s.slug} (${s.art}, ${seitenPfad(s)}): „${s.titel}“, Suchbegriff „${s.suchbegriff}“`).join("\n");
const festeSeiten = () => angebote.map((a) => `- ${a.pfad}/: „${a.metaTitle}“`).join("\n");

/* ---------- 1. Thema wählen ---------- */

const themenDatei = lesen(THEMEN);
if (!themenDatei.themen.length) {
  console.log("Themenliste ist leer, Claude schlägt neue Themen vor …");
  const { daten } = await frage(
    [
      {
        role: "user",
        content: `Schlage 8 neue Themen für Seiten vor, nach denen Inhaber und Entscheider kleiner und mittelständischer Betriebe bei Google wirklich suchen und die noch keine Seite haben. Mische Ratgeber (art „ratgeber“, eine konkrete Frage rund um KI im Betrieb, Automatisierung, Websites, Terminbuchung, Kundenverwaltung oder eigene Software) und Landingpages (art „landingpage“, eine Branche oder ein Vorhaben zusammen mit einer Leistung oder Lösung aus der Liste).\n\nNicht erlaubt: Seiten für einzelne Städte oder Regionen (für Bremen und Umgebung gibt es /bremen/ schon), Rechtsthemen, Preisvergleiche, Vergleiche einzelner Produkte, Themen mit derselben Suchabsicht wie eine vorhandene Seite oder eine feste Seite der Website (auch nicht als Synonym), Leistungen, die es nicht gibt.\n\nslug: Kleinbuchstaben, Bindestriche, ä als ae. angebot: der Pfad der passenden Leistung oder Lösung aus der Liste (zum Beispiel /loesungen/ki-chatbots) oder leerer Text. hinweis: ein bis zwei Sätze, worauf die Seite eingehen soll und was sie nicht behaupten darf.\n\nVorhandene Seiten des Piloten:\n${vorhanden()}\n\nFeste Seiten der Website:\n${festeSeiten()}`,
      },
    ],
    zodOutputFormat(ThemenSchema)
  );
  const belegt = new Set(seiten.map((s) => s.slug));
  const pfade = new Set(angebote.map((a) => a.pfad));
  themenDatei.themen = daten.themen
    .filter((t) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.slug) && !belegt.has(t.slug))
    .map((t) => ({ ...t, angebot: pfade.has(t.angebot) ? t.angebot : undefined }));
  console.log(`${themenDatei.themen.length} neue Themen:`, themenDatei.themen.map((t) => t.slug).join(", "));
  if (!PROBE) schreiben(THEMEN, themenDatei);
}

const thema = themenDatei.themen.find((t) => !seiten.some((s) => s.slug === t.slug));
if (!thema) {
  console.log("Kein offenes Thema gefunden.");
  protokoll({ ergebnis: "kein-thema" });
  ausgabe("neu", "");
  process.exit(0);
}
console.log(`Thema: ${thema.suchbegriff} (${thema.art}, ${seitenPfad(thema)})`);

/* ---------- 2. Seite schreiben lassen ---------- */

const zugehoerig = angebote.find((a) => a.pfad === thema.angebot);
const vorbild = seiten.find((s) => s.art === thema.art && s.quelle === "redaktion") ?? seiten[0];
const auftrag = `Schreibe eine neue Seite.

Art: ${thema.art}
Slug: ${thema.slug}
Suchbegriff: ${thema.suchbegriff}
${
  zugehoerig
    ? `Zugehörige Seite der Website: ${zugehoerig.name} (${zugehoerig.pfad}). Die neue Seite verlinkt dorthin. Wiederhole nicht, was dort steht, sondern vertiefe das Thema für genau diese Suche:\n„${zugehoerig.intro}“`
    : "Keine zugehörige Leistung."
}
Worauf die Seite eingehen soll: ${thema.hinweis || "(kein Hinweis)"}

Vorhandene Seiten des Piloten (für „verwandt“ und damit du nichts doppelt schreibst):
${vorhanden()}

So sieht eine fertige Seite im gleichen Stil aus (nur als Vorbild für Ton und Aufbau, keine Sätze übernehmen):
${JSON.stringify({ titel: vorbild.titel, seitentitel: vorbild.seitentitel, kurz: vorbild.kurz, beschreibung: vorbild.beschreibung, einleitung: vorbild.einleitung, zettel: vorbild.zettel, abschnitte: vorbild.abschnitte, fragen: vorbild.fragen }, null, 2)}

Abschnitte ohne Aufzählung bekommen bei „punkte“ eine leere Liste.`;

const kontext = pruefkontext(seiten);
const sauber = (t) => String(t ?? "").trim();

function zuSeite(daten) {
  return {
    slug: thema.slug,
    art: thema.art,
    suchbegriff: thema.suchbegriff,
    kurz: sauber(daten.kurz),
    titel: sauber(daten.titel),
    seitentitel: sauber(daten.seitentitel),
    beschreibung: sauber(daten.beschreibung),
    einleitung: sauber(daten.einleitung),
    zettel: { hand: sauber(daten.zettel.hand), zeile: sauber(daten.zettel.zeile), stand: sauber(daten.zettel.stand) },
    ...(zugehoerig ? { angebot: zugehoerig.pfad } : {}),
    abschnitte: daten.abschnitte.map((a) => ({
      ueberschrift: sauber(a.ueberschrift),
      absaetze: a.absaetze.map(sauber).filter(Boolean),
      ...(a.punkte.map(sauber).filter(Boolean).length ? { punkte: a.punkte.map(sauber).filter(Boolean) } : {}),
    })),
    fragen: daten.fragen.map((f) => ({ frage: sauber(f.frage), antwort: sauber(f.antwort) })),
    verwandt: [...new Set(daten.verwandt)].filter((v) => seiten.some((s) => s.slug === v)).slice(0, 3),
    veroeffentlicht: heute,
    quelle: "autopilot",
  };
}

let korrigiert = false;
let erstFehler = [];
let seite = null;
let fehler = [];

try {
  let { daten, text } = await frage([{ role: "user", content: auftrag }], zodOutputFormat(SeitenSchema));
  seite = zuSeite(daten);
  fehler = pruefeSeite(seite, kontext);

  if (fehler.length) {
    console.log(`Erster Entwurf hat ${fehler.length} Fehler, Claude korrigiert:\n- ${fehler.join("\n- ")}`);
    korrigiert = true;
    erstFehler = fehler;
    /* Neue, eigenständige Anfrage mit Entwurf und Fehlerliste (kein Gesprächsverlauf nötig) */
    ({ daten, text } = await frage(
      [
        {
          role: "user",
          content: `${auftrag}\n\nEin erster Entwurf liegt schon vor:\n${text}\n\nDie automatische Prüfung hat darin diese Fehler gefunden:\n- ${fehler.join("\n- ")}\n\nSchreibe die komplette Seite noch einmal und behebe alle Fehler. Ändere nur, was nötig ist.`,
        },
      ],
      zodOutputFormat(SeitenSchema)
    ));
    seite = zuSeite(daten);
    fehler = pruefeSeite(seite, kontext);
  }
} catch (e) {
  if (!(e instanceof Ablehnung)) throw e;
  fehler = [e.message];
}

if (fehler.length) {
  console.error(`Die Seite besteht die Prüfung nicht, es wird nichts veröffentlicht:\n- ${fehler.join("\n- ")}`);
  if (!PROBE) {
    /* Thema ans Ende der Liste, nach zwei Fehlversuchen streichen. So blockiert
       ein schwieriges Thema nicht jeden weiteren Lauf. */
    const rest = themenDatei.themen.filter((t) => t.slug !== thema.slug);
    const versuche = (thema.fehlversuche ?? 0) + 1;
    themenDatei.themen = versuche >= 2 ? rest : [...rest, { ...thema, fehlversuche: versuche }];
    schreiben(THEMEN, themenDatei);
  }
  protokoll({ ergebnis: "abgelehnt", thema, fehler, erstFehler });
  ausgabe("neu", "");
  ausgabe("fehler", "1");
  process.exit(PROBE ? 1 : 0);
}

console.log(`Seite besteht die Prüfung: ${woerter(seite)} Wörter, ${seite.abschnitte.length} Abschnitte, ${seite.fragen.length} Fragen.`);

if (PROBE) {
  console.log(`\nZettel: „${seite.zettel.hand}“ → ${seite.zettel.zeile} (${seite.zettel.stand})\n`);
  console.log(alleTexte(seite).join("\n\n"));
  process.exit(0);
}

/* ---------- 3. Speichern und verlinken ---------- */

schreiben(path.join(SEITEN, `${seite.slug}.json`), seite);
themenDatei.themen = themenDatei.themen.filter((t) => t.slug !== seite.slug);
schreiben(THEMEN, themenDatei);

/* Die verwandten Seiten verlinken zurück, solange sie weniger als 4 Verweise haben */
for (const slug of seite.verwandt) {
  const datei = path.join(SEITEN, `${slug}.json`);
  const andere = lesen(datei);
  if (andere.verwandt.length < 4 && !andere.verwandt.includes(seite.slug)) {
    andere.verwandt.push(seite.slug);
    schreiben(datei, andere);
  }
}

console.log(`Gespeichert: inhalte/seiten/${seite.slug}.json → ${seitenPfad(seite)}`);
protokoll({
  ergebnis: "geschrieben",
  thema,
  pfad: seitenPfad(seite),
  titel: seite.titel,
  woerter: woerter(seite),
  korrigiert,
  erstFehler,
});
ausgabe("neu", seitenPfad(seite));
ausgabe("titel", seite.titel);
