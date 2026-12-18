/* ==================================================================
   SEO-Pilot: Gemeinsames für die Skripte.

   Lädt die Daten der Website direkt aus lib/*.ts (Node führt TypeScript
   ohne Umweg aus) und die Seiten aus inhalte/. So gibt es jede Angabe
   nur einmal: Was auf der Website steht, kennt auch der Pilot.
   ================================================================== */
import fs from "node:fs";
import path from "node:path";
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";

/* Die Website importiert ohne Dateiendung ("./it-services"). Node braucht die
   Endung: Findet es eine Datei aus dem eigenen Projekt nicht, wird ".ts" angehängt. */
registerHooks({
  resolve(ziel, kontext, weiter) {
    try {
      return weiter(ziel, kontext);
    } catch (fehler) {
      if (fehler?.code === "ERR_MODULE_NOT_FOUND" && /^\.{1,2}\//.test(ziel) && !/\.(m?[jt]sx?|json)$/.test(ziel))
        return weiter(`${ziel}.ts`, kontext);
      throw fehler;
    }
  },
});

export const WURZEL = path.resolve(import.meta.dirname, "../..");
export const SEITEN = path.join(WURZEL, "inhalte", "seiten");
export const THEMEN = path.join(WURZEL, "inhalte", "themen.json");

const lib = (datei) => import(pathToFileURL(path.join(WURZEL, "lib", datei)).href);
export const firma = await lib("company.ts");
export const { FAQS } = await lib("faqs.ts");
export const regeln = await lib("seiten-regeln.ts");
const { LEISTUNGEN, LOESUNGEN, IT_OFFERS, offerHref } = await lib("offers.ts");

export const lesen = (datei) => JSON.parse(fs.readFileSync(datei, "utf8"));
export const schreiben = (datei, daten) => fs.writeFileSync(datei, `${JSON.stringify(daten, null, 2)}\n`);

/* Leistungen und Lösungen der Website, mit Pfad */
const shopify = await lib("shopify.ts");
export const angebote = [
  ...[...LEISTUNGEN, ...LOESUNGEN, ...IT_OFFERS].map((o) => ({ ...o, pfad: offerHref(o) })),
  /* Eigene Seite /shopify-agentur/ (nicht in lib/offers.ts): Der Pilot kennt sie als festes Angebot,
     kann Ratgeber an sie hängen und besetzt ihren Suchbegriff nicht doppelt (wie lib/seiten.ts). */
  {
    name: "Shopify Agentur",
    metaTitle: shopify.SHOPIFY_META.titel,
    short: shopify.SHOPIFY_META.beschreibung,
    scope: shopify.SHOP_LEISTUNGEN.map((l) => l.titel),
    pfad: shopify.SHOPIFY_PFAD,
  },
];

/* Faktenblatt: Referenzen und alles, was nicht in lib/ steht */
export const fakten = lesen(path.join(WURZEL, "inhalte", "fakten.json"));

/* Alle Seiten des Piloten mit Dateinamen */
export function ladeSeiten() {
  return fs
    .readdirSync(SEITEN)
    .filter((d) => d.endsWith(".json"))
    .sort()
    .map((d) => ({ datei: d, s: lesen(path.join(SEITEN, d)) }));
}

/* Erste Ebene der Website: Ordner in app/ (wie in lib/seiten.ts) */
export function belegteAdressen() {
  return fs
    .readdirSync(path.join(WURZEL, "app"), { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith("["))
    .map((e) => e.name);
}

/* Womit eine Seite geprüft wird: alle anderen Seiten, die Angebote, die belegten Adressen */
export const pruefkontext = (andere) => ({
  andere,
  angebote: angebote.map((a) => ({ pfad: a.pfad, name: a.name, titel: a.metaTitle })),
  belegt: belegteAdressen(),
});
