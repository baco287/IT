/* Modul 4, Content Strategist: macht aus einer Idee ein Briefing. */
import { z } from "zod";
import { neuesBriefing, setzeStatus, inhalt } from "../kern/inhalte.mjs";
import { frageKi, fremderText } from "../kern/ki.mjs";
import { PROMPT_VERSION, regelText, systemText } from "../prompts/qontex.mjs";
import { PROGRAMM, ueberschneidung } from "./strategie.mjs";
import { passendeSeiten } from "./wettbewerb.mjs";

export const BriefingSchema = z.object({
  zielgruppe: z.string(),
  suchfrage: z.string(),
  kernaussage: z.string(),
  eigenerNutzen: z.string(),
  gliederung: z.array(z.object({ ueberschrift: z.string(), inhalt: z.string() })),
  fragen: z.array(z.string()),
  beispiele: z.array(z.string()),
  grenzen: z.array(z.string()),
  belegeNoetig: z.array(z.string()),
  verwandteSlugs: z.array(z.string()),
});

export async function briefingSchreiben(k, id) {
  const { db, website: w } = k;
  const i = inhalt(db, id);
  if (i.status === "Idee") setzeStatus(db, id, "Recherche", PROGRAMM);
  const kw = i.keyword_id ? db.eine("SELECT * FROM keywords WHERE id = ?", i.keyword_id) : null;
  const begriff = kw?.begriff ?? i.titel;
  const bestand = w.bestand();
  const nah = ueberschneidung(begriff, bestand);
  const fremd = passendeSeiten(db, begriff);
  const angebot = w.angebote.find((a) => a.pfad === i.angebot);

  const daten = await frageKi(k, {
    zweck: `Briefing „${begriff}“`,
    aufwand: "medium",
    maxTokens: 6000,
    schema: BriefingSchema,
    system: systemText(w, regelText(w)),
    auftrag: `Schreibe das Briefing für eine neue Seite, noch nicht die Seite selbst.

Art: ${i.art === "ratgeber" ? "Ratgeber (beantwortet eine Frage gründlich)" : "Landingpage (für Inhaber, die für ihr Vorhaben jemanden suchen)"}
Suchbegriff: ${begriff}
Suchabsicht: ${kw?.absicht ?? "unbekannt"}
Zugehörige Leistung: ${angebot ? `${angebot.name} (${angebot.pfad}): ${angebot.intro}` : "keine"}
Hinweis der Redaktion: ${i.notiz || "keiner"}
Nächste vorhandene Seite: ${nah ? `${nah.pfad} („${nah.titel}“). Die neue Seite muss eine andere Frage beantworten.` : "keine ähnliche"}

Vorhandene Seiten:\n${bestand.map((b) => `- ${b.pfad}: ${b.titel}`).join("\n")}

Wie andere Anbieter ihre Seiten gliedern (nur damit du siehst, was üblich ist und was fehlt):
${fremd.length ? fremderText(fremd.map((s) => `${s.titel}\n${s.ueberschriften.map((h) => `  - ${h.text}`).join("\n")}`).join("\n\n"), 5000) : "keine Daten"}

eigenerNutzen: was diese Seite einem Betrieb gibt, das es auf den üblichen Seiten nicht gibt.
belegeNoetig: Aussagen, die ohne amtliche oder technische Quelle nicht auf die Seite dürfen. Leere Liste, wenn keine nötig sind.
verwandteSlugs: nur aus diesen: ${w.seiten().map((s) => s.slug).join(", ")}`,
  });
  neuesBriefing(db, id, { ...daten, suchbegriff: begriff, promptVersion: PROMPT_VERSION }, PROGRAMM);
  setzeStatus(db, id, "Briefing", PROGRAMM);
  k.melden?.(`Briefing fertig: ${begriff}.`);
  return daten;
}
