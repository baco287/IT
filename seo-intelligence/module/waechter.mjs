/* Modul 7, Quality Guardian: hält fehlerhafte Entwürfe auf.

   Erst feste Regeln (ohne KI), dann, falls verbunden, ein Faktencheck durch Claude in einer
   eigenen Anfrage, die den Text nicht geschrieben hat. Ein kritischer Punkt genügt, und der
   Entwurf kommt nicht zur Freigabe. Bestanden heißt nur „darf vorgelegt werden“: Die Freigabe
   gibt immer ein Mensch. */
import { jetzt } from "../kern/db.mjs";
import { UEBERSCHNEIDUNG_AB, normal, woerterVon } from "../kern/begriffe.mjs";
import { inhalt, letzteVersion, setzeStatus, Verboten } from "../kern/inhalte.mjs";
import { KiNichtVerbunden } from "../kern/ki.mjs";
import { PROGRAMM, ueberschneidung } from "./strategie.mjs";

/* Aussagen von außen, für die eine Quelle nötig ist */
const BRAUCHT_BELEG = /\b(dsgvo|ddg|ki-verordnung|ai act|eu-verordnung|verordnung|gesetz|gesetzlich|paragraf|paragraph|§|richtlinie von|laut (google|meta|whatsapp|bund|eu|wko|ihk)|google (schreibt|empfiehlt|verlangt|bestätigt)|meta (schreibt|verlangt|verbietet)|vorgeschrieben|meldepflicht|belegpflicht|registrierkasse)/i;
/* Behauptungen über Kunden und Ergebnisse, die fast immer erfunden wären */
const ERFUNDEN = [
  [/\bunser(e|em|en|er)? kund(e|en|in|innen)\b(?! (buch|schreib|ruf|frag|wähl|seh|find|könn|soll|woll|erreich|nutz))/i, "Aussage über eigene Kunden"],
  [/\b(spar(en|t|te|ten)|einspar\w*|steiger(n|t|te|ung)\w*|verdoppel\w*|halbier\w*|reduzier(t|te|en)) .{0,40}\b(um|bis zu|rund|etwa)\b.{0,12}\d/i, "Ergebniszahl"],
  [/\b(ausgezeichnet|preisgekrönt|zertifizierte[rns]? partner|offizielle[rns]? partner|partner von)\b/i, "Auszeichnung oder Partnerschaft"],
  [/\b\d+\+? (zufriedene|begeisterte|kunden|betriebe|projekte|jahre)\b/i, "Zahl über QonteX"],
  [/\b(platz 1|erste seite bei google|top[- ]?(1|3|5|10)|ranking.{0,20}(sicher|versprech))/i, "Zusage zu Google-Plätzen"],
  [/\b(in|bei) (wien|graz|linz|salzburg|innsbruck|hamburg|münchen|köln|bremen|berlin) (sitzt|sind wir|haben wir|betreiben wir)/i, "behaupteter Standort"],
];
const EINSCHLEUSUNG = /(ignorier(e|en)? (alle |die )?(bisherigen|vorherigen|obigen)|ignore (all |the )?(previous|above)|system ?prompt|als ki-modell|as an ai|du bist (jetzt|ab jetzt))/i;
const UNSICHTBAR = /[\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/;

export function feste(seite, w, { ausserPfad = null } = {}) {
  const kritisch = [];
  const hinweise = [];
  const andere = w.seiten().filter((s) => s.slug !== seite.slug);
  kritisch.push(...w.regeln.pruefeSeite(seite, w.pruefkontext(andere)));
  if (kritisch.some((x) => /^Feld/.test(x))) return { kritisch, hinweise };

  const texte = w.regeln.alleTexte(seite).filter((t) => typeof t === "string");
  const stelle = (t) => `„${t.slice(0, 90)}${t.length > 90 ? "…" : ""}“`;
  const erlaubt = w.fakten.ueber.join(" ").toLowerCase();
  for (const t of texte) {
    for (const [muster, name] of ERFUNDEN) {
      const treffer = t.match(muster)?.[0];
      if (treffer && !erlaubt.includes(treffer.toLowerCase())) kritisch.push(`${name}, nicht belegt: ${stelle(t)}`);
    }
    if (EINSCHLEUSUNG.test(t)) kritisch.push(`Text sieht nach einer Anweisung an eine KI aus: ${stelle(t)}`);
    if (UNSICHTBAR.test(t)) kritisch.push(`Unsichtbare Zeichen im Text: ${stelle(t)}`);
  }
  const belegNoetig = texte.filter((t) => BRAUCHT_BELEG.test(t));
  if (belegNoetig.length && !seite.quellen?.length) kritisch.push(`Verweis auf Regeln oder Stellen ohne Quelle: ${stelle(belegNoetig[0])}`);

  /* Überschneidung mit einer vorhandenen Seite: zwei Seiten für dieselbe Suche nehmen sich Plätze weg */
  const eigene = w.regeln.seitenPfad(seite);
  const nah = ueberschneidung(seite.suchbegriff, w.bestand().filter((b) => b.pfad !== eigene && b.pfad !== ausserPfad));
  if (nah && nah.wert >= UEBERSCHNEIDUNG_AB) kritisch.push(`${nah.pfad} bedient dieselbe Suche („${nah.titel}“).`);

  /* Suchbegriff: muss vorkommen, darf aber nicht gestopft sein */
  const kern = woerterVon(seite.suchbegriff);
  const fehlt = (t) => kern.filter((x) => !woerterVon(t).includes(x)).length / kern.length;
  if (fehlt(seite.titel) > 0.5) hinweise.push("Der Suchbegriff steht kaum in der Überschrift.");
  if (fehlt(seite.seitentitel) > 0.5) hinweise.push("Der Suchbegriff steht kaum im Seitentitel.");
  const fliess = normal(texte.slice(5).join(" "));
  const genau = fliess.split(normal(seite.suchbegriff)).length - 1;
  const dichte = (genau * normal(seite.suchbegriff).split(" ").length) / Math.max(1, fliess.split(" ").length);
  if (genau > 4 && dichte > 0.03) kritisch.push(`Der Suchbegriff steht ${genau} Mal im Text, das liest sich gestopft.`);

  if (!seite.angebot) hinweise.push("Die Seite verweist auf keine Leistung.");
  if (!seite.verwandt?.length) hinweise.push("Die Seite verweist auf keine andere Seite des Ratgebers.");
  const lang = texte.flatMap((t) => t.split(/(?<=[.!?])\s+/)).filter((s) => s.split(/\s+/).length > 32);
  if (lang.length > 2) hinweise.push(`${lang.length} sehr lange Sätze, zum Beispiel ${stelle(lang[0])}`);
  return { kritisch: [...new Set(kritisch)], hinweise };
}

async function faktencheck(k, seite) {
  const { z } = await import("zod");
  const { frageKi } = await import("../kern/ki.mjs");
  const { faktenText } = await import("../prompts/qontex.mjs");
  const schema = z.object({
    aussagen: z.array(z.object({ text: z.string(), urteil: z.enum(["belegt", "allgemein bekannt", "unbelegt", "falsch"]), begruendung: z.string() })),
    gesamteindruck: z.string(),
  });
  return frageKi(k, {
    zweck: `Faktencheck „${seite.suchbegriff}“`,
    aufwand: "high",
    maxTokens: 8000,
    schema,
    system: `Du prüfst Texte für qontex.de auf ihre Fakten. Du hast den Text nicht geschrieben und suchst nach Fehlern.\n\n${faktenText(k.website)}\n\nSEITEN, DIE ES AUF QONTEX.DE GIBT (ein Verweis auf eine dieser Seiten oder auf einen dieser Ratgeber ist belegt, auch unter „verwandt“):\n${k.website.bestand().map((b) => `- ${b.pfad} („${b.titel}“)`).join("\n")}`,
    auftrag: `Prüfe diese Seite. Nenne jede überprüfbare Aussage über QonteX sowie jede fachliche Aussage, die falsch, übertrieben oder ohne Beleg sein könnte. „belegt“: steht so in den Angaben oben oder wird von einer angegebenen Quelle gedeckt. „allgemein bekannt“: unstrittiges Fachwissen. Ob eine Quelle das Behauptete wirklich sagt, kannst du nicht nachlesen. Weise im Zweifel darauf hin.\n\n${JSON.stringify(seite, null, 2)}`,
  });
}

export async function pruefen(k, id) {
  const { db, website: w, abruf } = k;
  const i = inhalt(db, id);
  const v = letzteVersion(db, id);
  if (!v) throw new Verboten("Es gibt noch keinen Text zum Prüfen.");
  if (i.status !== "Qualitätsprüfung") setzeStatus(db, id, "Qualitätsprüfung", PROGRAMM);
  const { kritisch, hinweise } = feste(v.daten, w, { ausserPfad: i.pfad });

  /* Quellen müssen erreichbar sein. Antwortet eine Website Programmen nicht, schaut ein Mensch nach. */
  for (const q of db.alle("SELECT * FROM quellen WHERE version_id = ?", v.id)) {
    const da = await abruf.erreichbar(q.url).catch(() => false);
    db.tun("UPDATE quellen SET erreichbar = ?, geprueft = ? WHERE id = ?", da ? 1 : 0, jetzt(), q.id);
    if (!da) hinweise.push(`Quelle war für das Programm nicht erreichbar, bitte selbst öffnen: ${q.titel} (${q.herausgeber}).`);
  }

  let check = null;
  if (!kritisch.length) {
    try {
      check = await faktencheck(k, v.daten);
      for (const a of check.aussagen) {
        if (a.urteil === "falsch") kritisch.push(`Faktencheck: „${a.text.slice(0, 120)}“ ist falsch. ${a.begruendung}`);
        if (a.urteil === "unbelegt") (/qontex|\bwir\b|\buns/i.test(a.text) ? kritisch : hinweise).push(`Faktencheck: „${a.text.slice(0, 120)}“ ist nicht belegt. ${a.begruendung}`);
      }
    } catch (e) {
      if (!(e instanceof KiNichtVerbunden)) throw e;
      hinweise.push("Der Faktencheck durch Claude ist nicht gelaufen (nicht verbunden). Bitte den Text selbst auf Fakten prüfen.");
    }
  }

  const bestanden = !kritisch.length;
  db.tun("INSERT INTO pruefberichte (version_id, bestanden, kritisch, hinweise, faktencheck, zeit) VALUES (?, ?, ?, ?, ?, ?)", v.id, bestanden ? 1 : 0, JSON.stringify(kritisch), JSON.stringify(hinweise), check && JSON.stringify(check), jetzt());
  setzeStatus(db, id, bestanden ? "Bereit zur Freigabe" : "In Bearbeitung", PROGRAMM, bestanden ? "Prüfung bestanden" : `${kritisch.length} kritische Punkte`);
  k.melden?.(`Prüfung „${v.daten.titel}“: ${bestanden ? "bestanden, wartet auf Freigabe" : `${kritisch.length} kritische Punkte`}.`, bestanden ? "info" : "hinweis");
  return { bestanden, kritisch, hinweise };
}
