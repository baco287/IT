/* Modul 5, Content Writer: schreibt aus dem Briefing die Seite als strukturierte Daten.
   Feste Angaben (Adresse, Art, Datum, Herkunft) setzt das Programm, nicht Claude. */
import { z } from "zod";
import { heute } from "../kern/db.mjs";
import { inhalt, letzteVersion, letztesBriefing, neueVersion, setzeStatus, Verboten } from "../kern/inhalte.mjs";
import { frageKi } from "../kern/ki.mjs";
import { PROMPT_VERSION, regelText, systemText } from "../prompts/qontex.mjs";
import { PROGRAMM } from "./strategie.mjs";

export const SeitenSchema = z.object({
  titel: z.string(),
  seitentitel: z.string(),
  kurz: z.string(),
  beschreibung: z.string(),
  einleitung: z.string(),
  antwort: z.string(),
  zettel: z.object({ hand: z.string(), zeile: z.string(), stand: z.string() }),
  abschnitte: z.array(z.object({ ueberschrift: z.string(), absaetze: z.array(z.string()), punkte: z.array(z.string()) })),
  checkliste: z.object({ titel: z.string(), punkte: z.array(z.string()) }),
  fragen: z.array(z.object({ frage: z.string(), antwort: z.string() })),
  /* Nur Landingpages (Regeln 14 bis 16 der Anweisung): Beispielablauf, Referenzen, eigener Schluss. Bei Ratgebern leer. */
  beispiel: z.object({ titel: z.string(), text: z.string(), schritte: z.array(z.object({ system: z.string(), text: z.string() })) }),
  referenzen: z.array(z.object({ id: z.string(), text: z.string() })),
  abschluss: z.object({ titel: z.string(), text: z.string() }),
  verwandt: z.array(z.string()),
  quellenNummern: z.array(z.number().int()),
});

const sauber = (t) => String(t ?? "").replace(/\s+/g, " ").trim();
const liste = (l) => l.map(sauber).filter(Boolean);

/* Feldreihenfolge wie in den vorhandenen Dateien, damit Änderungen im Verlauf lesbar bleiben */
export function zuSeite(i, suchbegriff, d, w, belege = []) {
  const ratgeber = i.art === "ratgeber";
  /* Zusätze der Landingpages. Übernommen wird nur, was vollständig ist: ein Ablauf mit genau vier
     Schritten und Referenzen, deren id im Faktenblatt steht. Alles andere fällt weg, statt die Prüfung zu reißen. */
  const schritte = (d.beispiel?.schritte ?? []).map((s) => ({ system: sauber(s.system), text: sauber(s.text) })).filter((s) => s.system && s.text);
  const bekannt = new Set((w.fakten?.referenzen ?? []).map((r) => r.id).filter(Boolean));
  const referenzen = [...new Map((d.referenzen ?? []).filter((r) => bekannt.has(r.id) && sauber(r.text)).map((r) => [r.id, { id: r.id, text: sauber(r.text) }])).values()].slice(0, 3);
  const mitBeispiel = !ratgeber && schritte.length === 4 && sauber(d.beispiel?.titel) && sauber(d.beispiel?.text);
  const mitAbschluss = !ratgeber && sauber(d.abschluss?.titel) && sauber(d.abschluss?.text);
  return {
    slug: i.slug,
    art: i.art,
    suchbegriff,
    kurz: sauber(d.kurz),
    titel: sauber(d.titel),
    seitentitel: sauber(d.seitentitel),
    beschreibung: sauber(d.beschreibung),
    einleitung: sauber(d.einleitung),
    ...(ratgeber ? { kategorie: i.kategorie ?? "digitalisierung" } : {}),
    ...(sauber(d.antwort) ? { antwort: sauber(d.antwort) } : {}),
    zettel: { hand: sauber(d.zettel.hand), zeile: sauber(d.zettel.zeile), stand: sauber(d.zettel.stand) },
    ...(i.angebot ? { angebot: i.angebot } : {}),
    abschnitte: d.abschnitte.map((a) => ({ ueberschrift: sauber(a.ueberschrift), absaetze: liste(a.absaetze), ...(liste(a.punkte).length ? { punkte: liste(a.punkte) } : {}) })),
    ...(liste(d.checkliste.punkte).length ? { checkliste: { titel: sauber(d.checkliste.titel), punkte: liste(d.checkliste.punkte) } } : {}),
    ...(mitBeispiel ? { beispiel: { titel: sauber(d.beispiel.titel), text: sauber(d.beispiel.text), schritte } } : {}),
    ...(!ratgeber && referenzen.length ? { referenzen } : {}),
    fragen: d.fragen.map((f) => ({ frage: sauber(f.frage), antwort: sauber(f.antwort) })),
    ...(mitAbschluss ? { abschluss: { titel: sauber(d.abschluss.titel), text: sauber(d.abschluss.text) } } : {}),
    ...(belege.length ? { quellen: belege } : {}),
    verwandt: [...new Set(d.verwandt)].filter((v) => v !== i.slug && w.seiten().some((s) => s.slug === v)).slice(0, 3),
    veroeffentlicht: heute(),
    quelle: "autopilot",
  };
}

/* maengel: kritische Punkte der letzten Prüfung oder Wünsche aus dem SEO Center */
export async function seiteSchreiben(k, id, { maengel = [] } = {}) {
  const { db, website: w } = k;
  const i = inhalt(db, id);
  const b = letztesBriefing(db, id);
  if (!b) throw new Verboten("Es gibt noch kein Briefing.");
  if (i.status !== "In Bearbeitung") setzeStatus(db, id, "In Bearbeitung", PROGRAMM, maengel.length ? "Überarbeitung" : "");
  const alt = letzteVersion(db, id);
  const angebot = w.angebote.find((a) => a.pfad === i.angebot);
  const belege = b.daten.belege ?? [];
  const vorbild = w.seiten().find((s) => s.art === i.art && s.quelle === "redaktion") ?? w.seiten()[0];

  const d = await frageKi(k, {
    zweck: `${alt ? "Überarbeitung" : "Text"} „${b.daten.suchbegriff}“`,
    aufwand: "high",
    schema: SeitenSchema,
    system: systemText(w, regelText(w)),
    auftrag: `${alt && maengel.length ? "Überarbeite die Seite." : "Schreibe die Seite."}

Art: ${i.art}
Suchbegriff: ${b.daten.suchbegriff}
${angebot ? `Zugehörige Seite der Website: ${angebot.name} (${angebot.pfad}). Wiederhole nicht, was dort steht: „${angebot.intro}“` : ""}

BRIEFING:
${JSON.stringify({ ...b.daten, belege: undefined, promptVersion: undefined }, null, 2)}

BELEGE, die du benutzen darfst (quellenNummern nennt die Nummern der benutzten):
${belege.length ? belege.map((q, n) => `${n + 1}. ${q.titel} (${q.herausgeber}): ${q.aussage ?? ""}`).join("\n") : "keine. Verweise also auf keine Stelle, kein Gesetz und keine Vorgabe."}

Vorhandene Seiten (für „verwandt“): ${w.seiten().map((s) => `${s.slug} („${s.titel}“)`).join(", ")}

Vorbild für Ton und Aufbau (keine Sätze übernehmen):
${JSON.stringify({ titel: vorbild.titel, einleitung: vorbild.einleitung, zettel: vorbild.zettel, abschnitte: vorbild.abschnitte.slice(0, 2), ...(i.art === "landingpage" && vorbild.beispiel ? { beispiel: vorbild.beispiel, referenzen: vorbild.referenzen, abschluss: vorbild.abschluss } : {}) }, null, 2)}

Abschnitte ohne Aufzählung bekommen bei „punkte“ eine leere Liste. Passt keine Checkliste, bekommt sie eine leere Liste.
${i.art === "landingpage" ? "Diese Seite ist eine Landingpage: beispiel, referenzen und abschluss nach den Regeln 14 bis 16 füllen." : "Diese Seite ist ein Ratgeber: beispiel (titel und text leer, schritte leere Liste), referenzen (leere Liste) und abschluss (titel und text leer) bleiben leer."}
${alt && maengel.length ? `\nBISHERIGE FASSUNG:\n${JSON.stringify(alt.daten, null, 2)}\n\nDAS MUSS GEÄNDERT WERDEN (sonst nichts ändern):\n${maengel.map((m) => `- ${m}`).join("\n")}` : ""}`,
  });

  const benutzt = [...new Set(d.quellenNummern)].map((n) => belege[n - 1]).filter(Boolean).map(({ titel, herausgeber, url, abgerufen }) => ({ titel, herausgeber, url, abgerufen }));
  const seite = zuSeite(i, b.daten.suchbegriff, d, w, benutzt);
  if (alt?.daten.veroeffentlicht && i.veroeffentlicht) {
    /* Überarbeitung einer Seite, die schon online ist: Das erste Datum bleibt, „aktualisiert“ ist heute */
    seite.veroeffentlicht = alt.daten.veroeffentlicht;
    seite.aktualisiert = heute();
  }
  const v = neueVersion(db, id, seite, PROGRAMM, `${maengel.length ? "Mängel behoben" : "Entwurf"} (Anweisung ${PROMPT_VERSION}, ${k.einstellungen.ki.modell})`);
  k.melden?.(`Text fertig: „${seite.titel}“, Fassung ${v.version}, ${w.regeln.woerter(seite)} Wörter.`);
  return v;
}
