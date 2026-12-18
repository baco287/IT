import type { MetadataRoute } from "next";
import { IT_OFFERS, LEISTUNGEN, LOESUNGEN, offerHref } from "@/lib/offers";
import { COMPANY } from "@/lib/company";
import { alleSeiten, seitenPfad } from "@/lib/seiten";
import { SHOPIFY_PFAD } from "@/lib/shopify";

export const dynamic = "force-static";

/* Nur indexierbare Seiten: keine Weiterleitungen, keine Demo, kein Impressum/Datenschutz (noindex) */
export default function sitemap(): MetadataRoute.Sitemap {
  /* Stand der Inhalte der festen Seiten – bei größeren Textänderungen anpassen, nicht bei jedem
     Build. Zuletzt: Umbau „Von Zettel zu System“ (06.12.) und neues Motto (07.12.2026). */
  const now = new Date("2026-12-07");
  /* Auf Bremen und 150 km Umkreis umgestellt */
  const region = new Date("2026-12-15");
  /* Startseite ab dem zweiten Abschnitt neu, neuer Abschnitt auf /ueber/ */
  const startseite = new Date("2026-12-18");
  const entry = (path: string, priority: number, stand = now): MetadataRoute.Sitemap[number] => ({
    url: `${COMPANY.url}${path}/`.replace(/\/\/$/, "/"),
    lastModified: stand,
    changeFrequency: "monthly",
    priority,
  });
  return [
    entry("", 1, startseite),
    entry("/bremen", 0.8, region),
    entry("/leistungen", 0.9),
    entry("/loesungen", 0.9),
    ...LEISTUNGEN.map((o) => entry(offerHref(o), 0.8)),
    ...LOESUNGEN.map((o) => entry(offerHref(o), 0.8)),
    /* Shopify-Landingpage, neu am 18.12.2026 */
    entry(SHOPIFY_PFAD, 0.9, startseite),
    entry("/ueber", 0.6, startseite),
    entry("/referenzen", 0.6),
    entry("/referenzen/hairvenly", 0.6),
    entry("/referenzen/finanz-cockpit", 0.7),
    entry("/referenzen/ki-chatbot", 0.7),
    entry("/referenzen/ki-farbberatung", 0.7),
    entry("/referenzen/packplatz", 0.7),
    entry("/kontakt", 0.7),
    ...IT_OFFERS.map((o) => entry(offerHref(o), 0.4, o.slug === "it-support" ? region : now)),
    /* Ratgeber und Landingpages des SEO-Piloten (inhalte/seiten/), mit ihrem eigenen Datum */
    entry("/ratgeber", 0.6),
    ...alleSeiten().map((s) => ({
      ...entry(seitenPfad(s).replace(/\/$/, ""), s.art === "ratgeber" ? 0.5 : 0.7),
      lastModified: new Date(s.aktualisiert ?? s.veroeffentlicht),
    })),
  ];
}
