import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import BrowserFrame from "@/components/BrowserFrame";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import Umkreis from "@/components/Umkreis";
import { SplitSection, btnGhostLightLg, btnSolidLg, container, rowLink, textLink } from "@/components/ui";
import { AREA_BREMEN, COMPANY, CTA_LABEL } from "@/lib/company";
import { REFERENZEN } from "@/lib/referenzen";
import { pageMeta } from "@/lib/seo";

/* Regionalseite: Schwerpunkt Bremen mit 150 km Umkreis (Sezer, 15.12.2026). Bewusst die einzige
   Seite dieser Art, keine Kopien für andere Städte (Google wertet die als Spam).
   Firmensitz ist Berlin: hier kein Büro in Bremen behaupten. Das Einsatzgebiet der ganzen
   Website ist seit 18.12.2026 Deutschland und Österreich (lib/company.ts). */

const TITEL = "IT- und KI-Agentur für Bremen und 150 km Umkreis";
const BESCHREIBUNG =
  "QonteX baut KI-Agenten, Websites und Software für Betriebe in Bremen und im Umkreis von 150 km. IT-Support per Fernwartung oder vor Ort.";

export const metadata: Metadata = pageMeta({ title: TITEL, description: BESCHREIBUNG, path: "/bremen/" });

/* Nur Kunden aus Bremen. Bild, Name und Adresse kommen aus lib/referenzen.ts. */
const BREMER: Array<{ id: string; text: string; mehr: { href: string; label: string } }> = [
  {
    id: "reifencenter",
    text: "Reifenservice mit zwei Standorten in Bremen. Auf der Website steht, was der Reifenwechsel für die eigene Reifengröße kostet, und Kunden buchen ihren Termin selbst. Der Kalender in der Werkstatt füllt sich dabei mit.",
    mehr: { href: "/loesungen/termin-buchungssysteme", label: "Mehr zu Terminbuchung" },
  },
  {
    id: "hairvenly",
    text: "Echthaar-Extensions aus der Überseestadt. Wir haben den Online-Shop gebaut und dazu eigene Software: einen KI-Chatbot für Instagram und WhatsApp, eine Farbberatung per Foto, einen Packplatz mit Scanner und ein Finanz-Cockpit.",
    mehr: { href: "/referenzen/hairvenly", label: "Mehr zum Projekt" },
  },
  {
    id: "greenfix",
    text: "Reparatur von iPhone, MacBook und iPad. Kunden wählen auf der Website ihre Reparatur aus, schicken das Gerät ein oder kommen vorbei.",
    mehr: { href: "/leistungen/webentwicklung", label: "Mehr zu Websites" },
  },
];

const AUFGABEN = [
  {
    href: "/loesungen/telefon-ki",
    name: "Anrufe annehmen",
    text: "Eine Telefon-KI geht ran, wenn alle auf der Baustelle oder beim Kunden sind, und gibt das Anliegen an Ihr Team weiter.",
  },
  {
    href: "/loesungen/ki-chatbots",
    name: "WhatsApp beantworten",
    text: "Ein KI-Agent beantwortet wiederkehrende Fragen und übergibt an einen Menschen, sobald es heikel wird.",
  },
  {
    href: "/leistungen/webentwicklung",
    name: "Website bauen",
    text: "Neue Website, Relaunch oder Online-Shop. Auf Wunsch mit Buchung und Anfragen, die direkt bei Ihnen im System landen.",
  },
  {
    href: "/leistungen/softwareentwicklung",
    name: "Excel ablösen",
    text: "Eigene Software für Abläufe, die heute in Tabellen, Zetteln und E-Mails stecken.",
  },
  {
    href: "/leistungen/it-support",
    name: "IT-Support",
    text: "Hilfe bei Arbeitsplätzen, Druckern, Microsoft 365 und E-Mail. Per Fernwartung oder bei Ihnen vor Ort, wenn es die Situation erfordert.",
  },
];

const FRAGEN = [
  {
    q: "Kommen Sie auch zu uns in den Betrieb?",
    a: "Im IT-Support ja: Vor-Ort-Einsätze machen wir in Bremen und im Umkreis von 150 km, wenn es die Situation erfordert. Vieles lässt sich per Fernwartung lösen. Projektgespräche führen wir nach Vereinbarung telefonisch oder per Video.",
  },
  {
    q: "Sitzt QonteX in Bremen?",
    a: "Unser Firmensitz ist Berlin, der Schwerpunkt unserer Arbeit liegt in Bremen und im Umkreis von 150 km. Für das Reifencenter Bremen, Hairvenly und Greenfix Service haben wir die Websites gebaut, sie sind online und Sie können sie sich ansehen.",
  },
  {
    q: "Unser Betrieb liegt weiter weg. Geht das trotzdem?",
    a: "Ja. Projekte machen wir in ganz Deutschland und in Österreich, abgestimmt wird am Telefon oder per Video. Nur Vor-Ort-Einsätze im IT-Support gibt es ausschließlich in Bremen und im Umkreis von 150 km.",
  },
  {
    q: "Wie fängt ein Projekt an?",
    a: "Mit einem kostenlosen Erstgespräch. Danach sehen wir uns Ihre Abläufe an, und Sie erhalten ein Angebot mit festem Leistungsumfang. Erst dann beginnt die Umsetzung.",
  },
];

const url = `${COMPANY.url}/bremen/`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": url,
      url,
      name: TITEL,
      description: BESCHREIBUNG,
      inLanguage: "de",
      about: { "@id": `${COMPANY.url}/#organization` },
    },
    {
      "@type": "Service",
      name: "KI-Agenten, Websites, Software und IT-Support",
      serviceType: "IT-Dienstleistung",
      description: BESCHREIBUNG,
      url,
      provider: { "@id": `${COMPANY.url}/#organization` },
      areaServed: AREA_BREMEN,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: `${COMPANY.url}/` },
        { "@type": "ListItem", position: 2, name: "Bremen und Umgebung", item: url },
      ],
    },
  ],
};

export default function BremenPage() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader
          crumbs={[{ label: "Bremen und Umgebung" }]}
          title="IT, KI und Websites für Betriebe in Bremen und Umgebung"
          intro="QonteX baut KI-Agenten, Websites und Software für Werkstätten, Läden, Praxen und Handwerksbetriebe. Unser Schwerpunkt ist Bremen mit einem Umkreis von 150 km."
          note={{ hand: "Wer macht uns das hier in Bremen??", row: "Erstgespräch mit QonteX", status: "Termin" }}
        >
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/kontakt" className={btnSolidLg}>
              {CTA_LABEL}
            </Link>
            <a href="#kunden" className={btnGhostLightLg}>
              Kunden aus Bremen ansehen
            </a>
          </div>
        </PageHeader>

        <section id="kunden" aria-labelledby="kunden-heading" className="scroll-mt-24 bg-white">
          <div className={`${container} py-20 lg:py-28`}>
            <h2 id="kunden-heading" className="max-w-[44rem] text-[clamp(1.85rem,6vw,2.2rem)] sm:text-[2.5rem] lg:text-[2.8rem]">
              Drei Betriebe aus Bremen, für die wir gebaut haben
            </h2>
            <ul className="mt-10 border-t border-ink/80">
              {BREMER.map((b) => {
                const r = REFERENZEN.find((x) => x.id === b.id)!;
                return (
                  <li
                    key={b.id}
                    className="grid gap-x-14 gap-y-6 border-b border-rule py-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:py-12"
                  >
                    <BrowserFrame src={r.image} address={r.address} href={r.url} />
                    <div>
                      <h3 className="text-[clamp(1.5rem,5vw,1.85rem)] leading-[1.12]">{r.name}</h3>
                      <p className="mt-4 max-w-[36rem] text-[17px] leading-relaxed text-text">{b.text}</p>
                      <p className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[16px]">
                        <Link href={b.mehr.href} className={`inline-flex min-h-11 items-center ${textLink}`}>
                          {b.mehr.label}
                        </Link>
                        <a href={r.url} target="_blank" rel="noopener" className={`inline-flex min-h-11 items-center ${textLink}`}>
                          {r.address} ansehen
                          <span className="sr-only"> (öffnet in neuem Tab)</span>
                        </a>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <SplitSection
          tone="fog"
          headingId="aufgaben-heading"
          title="Womit Betriebe zu uns kommen"
          text="Fünf typische Anliegen. Jedes lässt sich einzeln beauftragen."
        >
          <ul className="border-t border-ink/80">
            {AUFGABEN.map((a) => (
              <li
                key={a.href}
                className="relative grid gap-x-8 gap-y-1 border-b border-rule py-5 sm:grid-cols-[14rem_minmax(0,1fr)] sm:items-baseline"
              >
                <h3 className="text-[1.2rem] leading-snug">
                  <Link href={a.href} className={`group/link ${rowLink}`}>
                    <span className="inline-block decoration-signal-ink decoration-2 underline-offset-4 transition-transform duration-300 group-hover/link:translate-x-1.5 group-hover/link:underline motion-reduce:transition-none">
                      {a.name}
                    </span>
                  </Link>
                </h3>
                <p className="text-[16.5px] leading-relaxed text-muted">{a.text}</p>
              </li>
            ))}
          </ul>
        </SplitSection>

        <section aria-labelledby="umkreis-heading" className="on-dark bg-night text-haze">
          <div className={`${container} grid gap-x-16 gap-y-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:py-28`}>
            <div>
              <h2 id="umkreis-heading" className="text-[clamp(1.85rem,6vw,2.2rem)] text-white sm:text-[2.5rem] lg:text-[2.8rem]">
                Bremen und 150{"\u00a0"}km drumherum
              </h2>
              <p className="mt-5 max-w-[34rem] text-[1.125rem] leading-relaxed">
                In diesem Umkreis sind wir unterwegs. Er reicht von Cuxhaven bis Bielefeld und schließt Hamburg und
                Hannover ein.
              </p>
              <p className="mt-4 max-w-[34rem] text-[17px] leading-relaxed">
                Dazu gehören zum Beispiel Delmenhorst, Oldenburg, Bremerhaven, Wilhelmshaven, Lüneburg und Osnabrück.
                Projekte besprechen wir telefonisch oder per Video. Beim IT-Support kommen wir auch vorbei, wenn sich ein
                Problem aus der Ferne nicht lösen lässt.
              </p>
            </div>
            <Umkreis className="mx-auto max-w-[34rem]" />
          </div>
        </section>

        <Faq items={FRAGEN} title="Was Betriebe aus der Region fragen" />

        <Cta
          title="Sprechen wir über Ihren Betrieb."
          text="Beschreiben Sie kurz, was heute zu viel Zeit kostet. Im ersten Gespräch klären wir, was technisch sinnvoll ist und wie ein Projekt aussehen kann. Kostenlos und unverbindlich."
        />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
