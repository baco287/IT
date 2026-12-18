/* Seiten des SEO-Piloten aus inhalte/seiten/*.json. Nur beim Bauen gelesen (statischer
   Build). Jede Seite muss die Regeln aus lib/seiten-regeln.ts bestehen, sonst bricht der
   Build mit einer Liste der Fehler ab und nichts geht online. Anleitung: docs/SEO-PILOT.md */
import fs from "node:fs";
import path from "node:path";
import { IT_OFFERS, LEISTUNGEN, LOESUNGEN, offerHref } from "@/lib/offers";
import { SHOPIFY_META, SHOPIFY_PFAD } from "@/lib/shopify";
import { pruefeBestand, pruefeSeite, seitenPfad, type Angebot, type Seite } from "@/lib/seiten-regeln";

export { seitenPfad, type Seite };

const ORDNER = path.join(process.cwd(), "inhalte", "seiten");

/* Leistungen und Lösungen, auf die eine Seite verweisen darf */
export const angebote: Angebot[] = [
  ...[...LEISTUNGEN, ...LOESUNGEN, ...IT_OFFERS].map((o) => ({
    pfad: offerHref(o),
    name: o.name,
    titel: o.metaTitle,
  })),
  /* Eigene Seite außerhalb von lib/offers.ts; so können Ratgeber auf sie verweisen und kein
     Thema des Piloten darf ihren Suchbegriff doppelt besetzen. */
  { pfad: SHOPIFY_PFAD, name: "Shopify Agentur", titel: SHOPIFY_META.titel },
];

/* Erste Ebene der Website: Ordner in app/ (ohne die Platzhalter-Ordner in eckigen Klammern) */
function belegteAdressen() {
  return fs
    .readdirSync(path.join(process.cwd(), "app"), { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith("["))
    .map((e) => e.name);
}

let zwischenspeicher: Seite[] | null = null;

export function alleSeiten(): Seite[] {
  if (zwischenspeicher) return zwischenspeicher;
  const dateien = fs.existsSync(ORDNER)
    ? fs.readdirSync(ORDNER).filter((d) => d.endsWith(".json")).sort()
    : [];
  const seiten = dateien.map((d) => JSON.parse(fs.readFileSync(path.join(ORDNER, d), "utf8")) as Seite);

  const belegt = belegteAdressen();
  const fehler = [
    ...seiten.flatMap((s) =>
      pruefeSeite(s, { andere: seiten.filter((a) => a !== s), angebote, belegt }).map((x) => `${s.slug}: ${x}`)
    ),
    ...pruefeBestand(seiten),
  ];
  if (fehler.length) throw new Error(`Seiten des SEO-Piloten mit Fehlern:\n${fehler.join("\n")}`);

  zwischenspeicher = seiten.sort(
    (a, b) => b.veroeffentlicht.localeCompare(a.veroeffentlicht) || a.titel.localeCompare(b.titel)
  );
  return zwischenspeicher;
}

export function seite(art: Seite["art"], slug: string) {
  return alleSeiten().find((s) => s.art === art && s.slug === slug);
}

/* Seiten, die zu einer Leistung oder Lösung gehören (Pfad ohne Schrägstrich am Ende) */
export function seitenZuAngebot(pfad: string) {
  return alleSeiten().filter((s) => s.angebot === pfad);
}
