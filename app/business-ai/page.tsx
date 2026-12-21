import type { Viewport } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Lauf from "@/components/home/Lauf";
import Kopf from "@/components/business-ai/Kopf";
import Probleme from "@/components/business-ai/Probleme";
import Module from "@/components/business-ai/Module";
import Leitsatz from "@/components/business-ai/Leitsatz";
import LiveDemo from "@/components/business-ai/LiveDemo";
import Rechner from "@/components/business-ai/Rechner";
import Modelle from "@/components/business-ai/Modelle";
import Fragen from "@/components/business-ai/Fragen";
import Anfrage from "@/components/business-ai/Anfrage";
import { pageMeta } from "@/lib/seo";
import { AREA_SERVED, COMPANY } from "@/lib/company";
import { BA_FAQS, BA_MODELLE, BA_MODULE, BA_NAME, BA_PFAD, BA_SEO } from "@/lib/business-ai";
import "./business-ai.css";

/**
 * Produktseite „QonteX Business AI“: Webseite, SEO, Kalender, WhatsApp-Agent, Telefonassistent,
 * Buchungen, Kundenberatung und Dashboard als ein System. Alle Texte stehen in lib/business-ai.ts,
 * je Abschnitt ein Baustein in components/business-ai/. Dunkle Lichtwelt wie die Startseite
 * (app/start.css), eigene Bausteine in business-ai.css. Regeln und offene Punkte: docs/BUSINESS-AI.md.
 */
export const metadata = pageMeta({ title: BA_SEO.title, description: BA_SEO.description, path: BA_PFAD });
export const viewport: Viewport = { themeColor: "#060b16" };

const url = `${COMPANY.url}${BA_PFAD}/`;

/* Strukturierte Daten. Bewusst „Service“ und kein „Product“: Es gibt keine Preise und keine
   Bewertungen, die ein Produkt-Eintrag verlangt. Die drei Modelle stehen als Angebotskatalog ohne
   Preis darin. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: `${COMPANY.url}/` },
        { "@type": "ListItem", position: 2, name: "Business AI", item: url },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: BA_SEO.title,
      description: BA_SEO.description,
      inLanguage: "de",
      isPartOf: { "@id": `${COMPANY.url}/#website` },
      about: { "@id": `${url}#service` },
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: BA_NAME,
      alternateName: "Business AI",
      serviceType: "KI für Unternehmen: KI-Telefonassistent, WhatsApp KI-Agent, automatische Terminbuchung, Webseite und SEO",
      description: BA_SEO.description,
      url,
      provider: { "@id": `${COMPANY.url}/#organization` },
      areaServed: AREA_SERVED,
      audience: { "@type": "BusinessAudience", name: "Kleine und mittlere Unternehmen" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Modelle von QonteX Business AI",
        itemListElement: BA_MODELLE.liste.map((m) => ({
          "@type": "Offer",
          name: m.name,
          description: m.fuer,
          url: `${url}#modelle`,
        })),
      },
      additionalProperty: BA_MODULE.liste.map((m) => ({ "@type": "PropertyValue", name: m.titel, value: m.text })),
    },
    {
      "@type": "FAQPage",
      mainEntity: BA_FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function BusinessAiPage() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="ba ba-seite lichtwelt bg-night-deep outline-none">
        <Kopf />
        <Probleme />
        <Module />
        <Leitsatz />
        <LiveDemo />
        <Rechner />
        <Modelle />
        <Fragen />
        <Anfrage />
      </main>
      <Footer />
      <Lauf />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
