import type { MetadataRoute } from "next";
import { IT_OFFERS, LEISTUNGEN, LOESUNGEN, offerHref } from "@/lib/offers";
import { COMPANY } from "@/lib/company";
import { BRANCHEN } from "@/lib/branchen";
import { alleSeiten, beitraegeIn, bereiche, hatBereichsseite, seitenPfad, type Seite } from "@/lib/seiten";
import { SHOPIFY_PFAD } from "@/lib/shopify";
import { BA_PFAD } from "@/lib/business-ai";

export const dynamic = "force-static";

/* Nur indexierbare Seiten: keine Weiterleitungen, keine Demo, kein Impressum/Datenschutz (noindex) */
export default function sitemap(): MetadataRoute.Sitemap {
  /* Stand der Inhalte der festen Seiten – bei größeren Textänderungen anpassen, nicht bei jedem
     Build. Seit dem 07.12.2026 unverändert: die Seiten zur IT-Betreuung und die Projektseiten. */
  const alt = new Date("2026-12-07");
  const itSupport = new Date("2026-12-15");
  /* Deutschland und Österreich, neue Leistungs- und Lösungsseiten, Branchen, Werkzeuge */
  const now = new Date("2026-12-18");
  /* Startseite mit eigenem Abschnitt und Produktseite QonteX Business AI, beide am 21.12.2026 */
  const businessAi = new Date("2026-12-21");
  /* Über QonteX mit eigenen Fragen und Antworten, 23.12.2026 */
  const ueberFragen = new Date("2026-12-23");
  const standVon = (seiten: Seite[]) =>
    new Date(seiten.map((s) => s.aktualisiert ?? s.veroeffentlicht).sort().at(-1) ?? now);
  const entry = (path: string, priority: number, stand = now): MetadataRoute.Sitemap[number] => ({
    url: `${COMPANY.url}${path}/`.replace(/\/\/$/, "/"),
    lastModified: stand,
    changeFrequency: "monthly",
    priority,
  });
  return [
    entry("", 1, businessAi),
    entry("/bremen", 0.8),
    entry("/oesterreich", 0.8),
    /* Übersichten mit Verweis auf QonteX Business AI, 21.12.2026 */
    entry("/leistungen", 0.9, businessAi),
    entry("/loesungen", 0.9, businessAi),
    ...LEISTUNGEN.map((o) => entry(offerHref(o), 0.8)),
    ...LOESUNGEN.map((o) => entry(offerHref(o), 0.8)),
    /* Shopify-Landingpage, neu am 18.12.2026 */
    entry(SHOPIFY_PFAD, 0.9),
    /* Produktseite QonteX Business AI, neu am 21.12.2026 */
    entry(BA_PFAD, 0.9, businessAi),
    entry("/branchen", 0.7),
    ...BRANCHEN.map((b) => entry(`/branchen/${b.slug}`, 0.7)),
    entry("/ueber", 0.6, ueberFragen),
    entry("/referenzen", 0.6),
    entry("/referenzen/hairvenly", 0.6, alt),
    entry("/referenzen/finanz-cockpit", 0.7, alt),
    entry("/referenzen/ki-chatbot", 0.7, alt),
    entry("/referenzen/ki-farbberatung", 0.7, alt),
    entry("/referenzen/packplatz", 0.7, alt),
    entry("/tools/automatisierungsrechner", 0.6),
    entry("/tools/digitalisierungscheck", 0.6),
    entry("/kontakt", 0.7),
    ...IT_OFFERS.map((o) => entry(offerHref(o), 0.4, o.slug === "it-support" ? itSupport : alt)),
    /* Ratgeber und Landingpages des SEO-Piloten (inhalte/seiten/), mit ihrem eigenen Datum */
    entry("/ratgeber", 0.6, standVon(alleSeiten())),
    ...bereiche().filter(hatBereichsseite).map((k) => entry(`/ratgeber/${k}`, 0.5, standVon(beitraegeIn(k)))),
    ...alleSeiten().map((s) => ({
      ...entry(seitenPfad(s).replace(/\/$/, ""), s.art === "ratgeber" ? 0.5 : 0.7),
      lastModified: new Date(s.aktualisiert ?? s.veroeffentlicht),
    })),
  ];
}
