import type { Metadata, Viewport } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Lauf from "@/components/home/Lauf";
import Kopf from "@/components/shopify/Kopf";
import Technologie from "@/components/shopify/Technologie";
import Leistungen from "@/components/shopify/Leistungen";
import Automatisierung from "@/components/shopify/Automatisierung";
import Marketing from "@/components/shopify/Marketing";
import Integrationen from "@/components/shopify/Integrationen";
import Konfigurator from "@/components/shopify/Konfigurator";
import Projekte from "@/components/shopify/Projekte";
import Projektablauf from "@/components/shopify/Projektablauf";
import Betreuung from "@/components/shopify/Betreuung";
import Zielgruppen from "@/components/shopify/Zielgruppen";
import Fragen from "@/components/shopify/Fragen";
import Schluss from "@/components/shopify/Schluss";
import { COMPANY } from "@/lib/company";
import { pageMeta } from "@/lib/seo";
import { SHOPIFY_FAQS, SHOPIFY_META, SHOPIFY_PFAD, SHOP_LEISTUNGEN } from "@/lib/shopify";
import "../start.css";
import "./shopify.css";

/* Shopify-Landingpage (seit 18.12.2026). Aufbau, Regeln und offene Punkte: docs/SHOPIFY-SEITE.md.
   Dunkel wie die Startseite (deren Bausteine aus start.css: Licht, Glas, große Titel), dazu ein
   eigenes Grün für alles, was zum Shop gehört (shopify.css). */

export const metadata: Metadata = pageMeta({
  title: SHOPIFY_META.titel,
  description: SHOPIFY_META.beschreibung,
  path: `${SHOPIFY_PFAD}/`,
});

export const viewport: Viewport = { themeColor: "#060b16" };

const url = `${COMPANY.url}${SHOPIFY_PFAD}/`;
const org = { "@id": `${COMPANY.url}/#organization` };

/* Strukturierte Daten: nur, was auf der Seite sichtbar steht. Das Unternehmen selbst steht im
   Layout (ProfessionalService, @id …/#organization) und wird hier nur verknüpft. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: `${COMPANY.url}/` },
        { "@type": "ListItem", position: 2, name: "Leistungen", item: `${COMPANY.url}/leistungen/` },
        { "@type": "ListItem", position: 3, name: "Shopify & E-Commerce", item: url },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: `${SHOPIFY_META.titel} | QonteX`,
      description: SHOPIFY_META.beschreibung,
      inLanguage: "de-DE",
      about: { "@id": `${url}#service` },
      publisher: org,
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: "Shopify-Entwicklung und E-Commerce-Automatisierung",
      serviceType: "Shopify-Agentur",
      description: SHOPIFY_META.beschreibung,
      url,
      provider: org,
      areaServed: [
        { "@type": "Country", name: "Deutschland" },
        { "@type": "Country", name: "Österreich" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Shopify-Leistungen",
        itemListElement: SHOP_LEISTUNGEN.map((l) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: l.titel, description: l.nutzen },
        })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: SHOPIFY_FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function ShopifyAgenturPage() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="sf lichtwelt bg-night-deep outline-none">
        <Kopf />
        <Technologie />
        <Leistungen />
        <Automatisierung />
        <Marketing />
        <Integrationen />
        <Konfigurator />
        <Projekte />
        <Projektablauf />
        <Betreuung />
        <Zielgruppen />
        <Fragen />
        <Schluss />
      </main>
      <Footer />
      <Lauf />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
