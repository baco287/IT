/* Daten der Website: Angebote, Firma, Fakten, vorhandene Seiten. Gleiche Quelle wie der
   Build (lib/*.ts, inhalte/), damit der Agent nichts anderes „weiß“ als die Website. */
import fs from "node:fs";
import path from "node:path";
import { FAQS, THEMEN, WURZEL, angebote, belegteAdressen, fakten, firma, ladeSeiten, lesen, pruefkontext, regeln } from "../../scripts/seo-pilot/gemeinsam.mjs";

export { FAQS, WURZEL, angebote, belegteAdressen, fakten, firma, pruefkontext, regeln };

export const seiten = () => ladeSeiten().map((x) => x.s);
export const themen = () => (fs.existsSync(THEMEN) ? lesen(THEMEN).themen : []);

/* Feste Seiten ohne Eintrag in lib/offers.ts: wofür sie bei Google stehen sollen */
const FESTE = lesen(path.join(WURZEL, "inhalte", "feste-seiten.json")).seiten;

/* Alle Adressen der Website mit ihren Suchbegriffen (für den Abgleich auf Überschneidungen) */
export const bestand = () => [
  ...angebote.map((a) => ({ pfad: `${a.pfad}/`, titel: a.title, begriffe: [a.name, ...(a.suchbegriffe ?? [])], art: "angebot" })),
  ...FESTE.map((f) => ({ ...f, art: "fest" })),
  ...seiten().map((s) => ({ pfad: regeln.seitenPfad(s), titel: s.titel, begriffe: [s.suchbegriff], art: s.art })),
];
