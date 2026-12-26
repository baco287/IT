/* Seiten des SEO-Piloten aus inhalte/seiten/*.json. Nur beim Bauen gelesen (statischer
   Build). Jede Seite muss die Regeln aus lib/seiten-regeln.ts bestehen, sonst bricht der
   Build mit einer Liste der Fehler ab und nichts geht online. Anleitung: docs/SEO-PILOT.md */
import fs from "node:fs";
import path from "node:path";
import { IT_OFFERS, LEISTUNGEN, LOESUNGEN, offerHref } from "@/lib/offers";
import { brancheBySlug } from "@/lib/branchen";
import { BELEG_IDS } from "@/lib/referenzen";
import {
  KATEGORIEN,
  istKategorie,
  pruefeBestand,
  pruefeSeite,
  seitenPfad,
  type Angebot,
  type Kategorie,
  type Seite,
} from "@/lib/seiten-regeln";

export { KATEGORIEN, istKategorie, seitenPfad, type Kategorie, type Seite };

const ORDNER = path.join(process.cwd(), "inhalte", "seiten");

/* Leistungen und Lösungen, auf die eine Seite verweisen darf */
export const angebote: Angebot[] = [...LEISTUNGEN, ...LOESUNGEN, ...IT_OFFERS].map((o) => ({
  pfad: offerHref(o),
  name: o.name,
  titel: o.metaTitle,
}));

/* Erste Ebene der Website: Ordner in app/ (ohne die Platzhalter-Ordner in eckigen Klammern) */
function belegteAdressen() {
  return fs
    .readdirSync(path.join(process.cwd(), "app"), { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith("["))
    .map((e) => e.name);
}

/* Referenzen, die eine Landingpage nennen darf: die ids aus dem Faktenblatt (dieselbe Quelle wie
   für den SEO-Agenten). Jede davon muss es auch in lib/referenzen.ts geben, sonst fehlt das Bild. */
function erlaubteReferenzen(): string[] {
  const fakten = JSON.parse(fs.readFileSync(path.join(process.cwd(), "inhalte", "fakten.json"), "utf8")) as {
    referenzen: { id?: string }[];
  };
  return fakten.referenzen.map((r) => r.id).filter((id): id is string => Boolean(id));
}

let zwischenspeicher: Seite[] | null = null;

export function alleSeiten(): Seite[] {
  if (zwischenspeicher) return zwischenspeicher;
  const dateien = fs.existsSync(ORDNER)
    ? fs.readdirSync(ORDNER).filter((d) => d.endsWith(".json")).sort()
    : [];
  const seiten = dateien.map((d) => JSON.parse(fs.readFileSync(path.join(ORDNER, d), "utf8")) as Seite);

  const belegt = belegteAdressen();
  const referenzen = erlaubteReferenzen();
  const fehler = [
    ...seiten.flatMap((s) =>
      pruefeSeite(s, { andere: seiten.filter((a) => a !== s), angebote, belegt, referenzen }).map((x) => `${s.slug}: ${x}`)
    ),
    ...referenzen.filter((id) => !BELEG_IDS.includes(id)).map((id) => `inhalte/fakten.json: Referenz „${id}“ fehlt in lib/referenzen.ts.`),
    ...seiten.filter((s) => s.branche && !brancheBySlug(s.branche)).map((s) => `${s.slug}: Branche „${s.branche}“ gibt es nicht.`),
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

/* Seiten, die zu einer Branche gehören (slug aus lib/branchen.ts) */
export function seitenZuBranche(slug: string) {
  return alleSeiten().filter((s) => s.branche === slug);
}

/* Seiten, die zu einer Leistung oder Lösung gehören (Pfad ohne Schrägstrich am Ende) */
export function seitenZuAngebot(pfad: string) {
  return alleSeiten().filter((s) => s.angebot === pfad);
}

/* Beiträge eines Bereichs, neueste zuerst */
export const beitraegeIn = (k: Kategorie) => alleSeiten().filter((s) => s.art === "ratgeber" && s.kategorie === k);

/* Bereiche mit mindestens einem Beitrag, in der Reihenfolge aus KATEGORIEN */
export const bereiche = () => (Object.keys(KATEGORIEN) as Kategorie[]).filter((k) => beitraegeIn(k).length > 0);

/* Eine eigene Seite bekommt ein Bereich erst ab drei Beiträgen. Vorher wäre sie nur eine
   dünne Wiederholung der Übersicht, dort steht der Bereich als Abschnitt. */
export const hatBereichsseite = (k: Kategorie) => beitraegeIn(k).length >= 3;
