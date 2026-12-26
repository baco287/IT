import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHeader from "./PageHeader";
import BeitragZeilen from "./BeitragZeilen";
import Anwendungsfaelle from "./Anwendungsfaelle";
import Cta from "./Cta";
import { container, textLink } from "./ui";
import { COMPANY } from "@/lib/company";
import { pageMeta } from "@/lib/seo";
import { KATEGORIEN, alleSeiten, beitraegeIn, seitenPfad, type Kategorie } from "@/lib/seiten";

/* Seite eines Ratgeber-Bereichs, z. B. /ratgeber/kuenstliche-intelligenz/. Entsteht von selbst,
   sobald ein Bereich drei Beiträge hat (hatBereichsseite in lib/seiten.ts). */

type Text = { titel: string; seitentitel: string; beschreibung: string; intro: string; leistung: { href: string; label: string } };

const TEXTE: Record<Kategorie, Text> = {
  "kuenstliche-intelligenz": {
    titel: "Künstliche Intelligenz im Betrieb, verständlich erklärt",
    seitentitel: "Ratgeber Künstliche Intelligenz im Betrieb",
    beschreibung: "Was KI-Agenten und Chatbots im Betrieb leisten, wovon die Kosten abhängen und wo die Grenzen liegen. Beiträge für Inhaber ohne Technikstudium.",
    intro: "Was kann ein KI-Agent, was kostet er, und wann genügt etwas Einfacheres? Hier stehen unsere Antworten, auch die unbequemen.",
    leistung: { href: "/leistungen/ki-entwicklung", label: "KI-Entwicklung von QonteX" },
  },
  automatisierung: {
    titel: "Automatisierung im Betrieb: Wo sie sich lohnt",
    seitentitel: "Ratgeber Automatisierung für Betriebe",
    beschreibung: "Welche Abläufe sich automatisieren lassen, welche Regeln bei WhatsApp gelten und wie Sie mit der ersten Aufgabe anfangen. Beiträge für kleine Betriebe.",
    intro: "Welche Aufgabe zuerst, mit welchem Werkzeug und was man besser lässt: Beiträge für alle, die weniger abtippen möchten.",
    leistung: { href: "/leistungen/prozessautomatisierung", label: "Prozessautomatisierung von QonteX" },
  },
  digitalisierung: {
    titel: "Digitalisierung im Betrieb Schritt für Schritt",
    seitentitel: "Ratgeber Digitalisierung im Mittelstand",
    beschreibung: "Vom Papier zum System: Beiträge für kleine und mittlere Betriebe, die ihre Abläufe digital ordnen möchten, ohne alles auf einmal umzubauen.",
    intro: "Weniger Papier, weniger Suchen, weniger Rückfragen. Wie das in kleinen Schritten gelingt, lesen Sie hier.",
    leistung: { href: "/leistungen/digitalisierung", label: "Digitalisierung mit QonteX" },
  },
  webentwicklung: {
    titel: "Websites: Was vor dem Auftrag wichtig ist",
    seitentitel: "Ratgeber Website für Unternehmen",
    beschreibung: "Relaunch, Aufbau, Inhalte und Technik: Beiträge, mit denen Sie vor dem Auftrag wissen, worauf es bei einer Unternehmenswebsite ankommt.",
    intro: "Von der ersten Idee bis zum Umzug: was eine Website leisten muss und welche Fehler teuer werden.",
    leistung: { href: "/leistungen/webentwicklung", label: "Webentwicklung von QonteX" },
  },
  seo: {
    titel: "Gefunden werden: Google und KI-Suche",
    seitentitel: "Ratgeber SEO und KI-Suche für Betriebe",
    beschreibung: "Wie Betriebe bei Google und in KI-Antworten gefunden werden, was wirklich hilft und welche Versprechen Sie überhören dürfen. Mit Quellen.",
    intro: "Kein Geheimwissen und keine Tricks: was Suchmaschinen und KI-Antworten brauchen, um Ihren Betrieb zu zeigen.",
    leistung: { href: "/leistungen/seo-marketingautomatisierung", label: "SEO und Marketing von QonteX" },
  },
  marketing: {
    titel: "Marketing und Vertrieb mit weniger Handarbeit",
    seitentitel: "Ratgeber Marketing und Vertrieb",
    beschreibung: "Anfragen gewinnen, nachfassen und Kunden halten: Beiträge zu Marketing und Vertrieb in kleinen Betrieben, mit Beispielen aus dem Alltag.",
    intro: "Anfragen kommen, aber niemand fasst nach? Hier geht es um Abläufe, die Ihnen das abnehmen.",
    leistung: { href: "/loesungen/crm-automatisierung", label: "CRM-Automatisierung von QonteX" },
  },
  softwareentwicklung: {
    titel: "Eigene Software: Wann sie sich lohnt",
    seitentitel: "Ratgeber Individuelle Software",
    beschreibung: "Standard oder Eigenbau, Kundenportal, Schnittstellen: Beiträge für Betriebe, deren Abläufe in kein fertiges Programm passen.",
    intro: "Kaufen, anpassen oder selbst bauen lassen? Beiträge für Betriebe, die an Excel oder Standardprogrammen hängen bleiben.",
    leistung: { href: "/leistungen/softwareentwicklung", label: "Softwareentwicklung von QonteX" },
  },
};

/* Leistungen und Lösungen, deren Anwendungsfälle (Landingpages) zu einem Bereich gehören. Der
   Bereich zeigt sie unter den Beiträgen: erst das Grundwissen, dann der bestimmte Fall. */
const ANGEBOTE: Record<Kategorie, string[]> = {
  "kuenstliche-intelligenz": ["/leistungen/ki-entwicklung", "/loesungen/ki-chatbots", "/loesungen/ki-agenten", "/loesungen/telefon-ki"],
  automatisierung: ["/leistungen/prozessautomatisierung", "/loesungen/whatsapp-automatisierung", "/loesungen/termin-buchungssysteme"],
  digitalisierung: ["/leistungen/digitalisierung", "/loesungen/business-tools"],
  webentwicklung: ["/leistungen/webentwicklung"],
  seo: ["/leistungen/seo-marketingautomatisierung"],
  marketing: ["/loesungen/crm-automatisierung"],
  softwareentwicklung: ["/leistungen/softwareentwicklung", "/loesungen/business-tools"],
};

const faelleIn = (k: Kategorie) =>
  alleSeiten().filter((s) => s.art === "landingpage" && s.angebot !== undefined && ANGEBOTE[k].includes(s.angebot.replace(/\/$/, "")));

const pfad = (k: Kategorie) => `/ratgeber/${k}/`;

export const bereichMetadata = (k: Kategorie): Metadata =>
  pageMeta({ title: TEXTE[k].seitentitel, description: TEXTE[k].beschreibung, path: pfad(k) });

export default function RatgeberBereich({ k }: { k: Kategorie }) {
  const t = TEXTE[k];
  const seiten = beitraegeIn(k);
  const url = `${COMPANY.url}${pfad(k)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: t.titel,
        description: t.beschreibung,
        url,
        inLanguage: "de",
        isPartOf: { "@id": `${COMPANY.url}/#website` },
        hasPart: seiten.map((s) => ({ "@type": "Article", headline: s.titel, url: `${COMPANY.url}${seitenPfad(s)}` })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: `${COMPANY.url}/` },
          { "@type": "ListItem", position: 2, name: "Ratgeber", item: `${COMPANY.url}/ratgeber/` },
          { "@type": "ListItem", position: 3, name: KATEGORIEN[k], item: url },
        ],
      },
    ],
  };
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader title={t.titel} intro={t.intro} crumbs={[{ href: "/ratgeber", label: "Ratgeber" }, { label: KATEGORIEN[k] }]} />
        <section aria-label="Beiträge" className="bg-white">
          <div className={`${container} py-16 lg:py-24`}>
            <BeitragZeilen seiten={seiten} ebene="h2" mitDatum />
            <p className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-[16px]">
              <Link href={t.leistung.href} className={`inline-flex min-h-11 items-center ${textLink}`}>
                {t.leistung.label}
              </Link>
              <Link href="/ratgeber" className={`inline-flex min-h-11 items-center ${textLink}`}>
                Alle Bereiche im Ratgeber
              </Link>
            </p>
          </div>
        </section>
        <Anwendungsfaelle
          seiten={faelleIn(k)}
          tone="fog"
          text="Vom Grundwissen zum bestimmten Fall: Seiten mit Beispielablauf und Referenz."
        />
        <Cta />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
