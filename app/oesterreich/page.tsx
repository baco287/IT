import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import { SplitSection, btnGhostLightLg, btnSolidLg, container, rowLink, textLink } from "@/components/ui";
import { COMPANY, CTA_LABEL } from "@/lib/company";
import { pageMeta } from "@/lib/seo";

/* Seite für Betriebe in Österreich (Sezer, 18.12.2026: Projekte auch in Österreich). Sie steht für
   sich, weil dort andere Regeln gelten: Registrierkasse, E-Rechnung, Impressum, UID. Keine Kopien
   für einzelne Bundesländer oder Städte. Kein Büro und keine Kunden in Österreich behaupten,
   solange es keine gibt. Fakten am 18.12.2026 an den verlinkten Quellen geprüft. */

const TITEL = "KI, Automatisierung und Websites in Österreich";
const BESCHREIBUNG =
  "KI-Agenten, Automatisierung, Websites und Software für Betriebe in Österreich. Mit Blick auf Registrierkasse, E-Rechnung, UID und Impressum.";

export const metadata: Metadata = pageMeta({ title: TITEL, description: BESCHREIBUNG, path: "/oesterreich/" });

type Quelle = { name: string; url: string };
const UNTERSCHIEDE: { title: string; text: string; heisst: string; quelle: Quelle }[] = [
  {
    title: "Registrierkasse",
    text: "Ab 15.000 Euro Jahresumsatz und mehr als 7.500 Euro Barumsatz im Jahr braucht ein Betrieb eine Registrierkasse mit Manipulationsschutz. Einen Beleg gibt es ab dem ersten Barumsatz.",
    heisst: "Buchung, Shop oder eigene Software übergeben Barzahlungen an Ihre Kasse, statt sie nebenher zu zählen. Eine Kasse selbst bauen wir nicht.",
    quelle: { name: "Unternehmensserviceportal, Stand 1. Oktober 2026", url: "https://www.usp.gv.at/themen/steuern-finanzen/steuerliche-rechte-und-pflichten/registrierkassen.html" },
  },
  {
    title: "E-Rechnung",
    text: "Wer an Bundesdienststellen liefert, muss seit 2014 elektronische Rechnungen stellen. Weit verbreitet ist dafür das Format ebInterface, das in Deutschland kaum jemand kennt.",
    heisst: "Automatisieren wir Ihre Rechnungen, planen wir das passende Format von Anfang an ein.",
    quelle: { name: "Wirtschaftskammer Österreich, Stand 10. Dezember 2026", url: "https://www.wko.at/digitalisierung/e-rechnung-e-vergabe" },
  },
  {
    title: "Impressum und Offenlegung",
    text: "Zur Website einer GmbH gehören unter anderem Firmenbuchnummer, Firmenbuchgericht und die Mitgliedschaft in der Wirtschaftskammer, dazu die Offenlegung nach dem Mediengesetz.",
    heisst: "Ein deutsches Muster passt nicht. Wir sehen die Felder vor, die Angaben kommen von Ihnen.",
    quelle: { name: "Wirtschaftskammer Österreich, Merkblatt Stand August 2025 (PDF)", url: "https://www.wko.at/oe/internetrecht/das-korrekte-website-impressum-gmbh.pdf" },
  },
  {
    title: "UID statt USt-IdNr.",
    text: "Die österreichische UID beginnt mit ATU und hat danach acht Stellen. Bei Rechnungen über 10.000 Euro an andere Unternehmer muss auch die UID des Empfängers daraufstehen.",
    heisst: "Formulare und Kundenverwaltung prüfen das richtige Muster und fragen die UID ab, wenn sie gebraucht wird.",
    quelle: { name: "Wirtschaftskammer Österreich, Stand 1. April 2026", url: "https://www.wko.at/steuern/uid-nummer-umsatzsteuer-identifikationsnummer" },
  },
];

const AUFGABEN = [
  { href: "/loesungen/ki-agenten", name: "KI-Agenten", text: "Anfragen lesen, nachschlagen, Termine eintragen und an Ihr Team übergeben." },
  { href: "/loesungen/whatsapp-automatisierung", name: "WhatsApp", text: "Fragen und Terminwünsche beantworten, auch wenn der Betrieb zu hat." },
  { href: "/leistungen/prozessautomatisierung", name: "Automatisierung", text: "Vom Anbot bis zur Rechnung, ohne dass jemand dieselben Daten dreimal tippt." },
  { href: "/leistungen/webentwicklung", name: "Websites", text: "Neu oder als Relaunch, mit Texten, die nach Ihrer Region klingen." },
  { href: "/leistungen/softwareentwicklung", name: "Eigene Software", text: "Für Abläufe, die heute in Excel oder auf Papier stecken." },
];

const FRAGEN = [
  {
    q: "Haben Sie ein Büro in Österreich?",
    a: "Nein. Unser Firmensitz ist Berlin. Projekte besprechen und begleiten wir am Telefon und per Video, gearbeitet wird gemeinsam am Bildschirm.",
  },
  {
    q: "Haben Sie schon Kunden in Österreich?",
    a: "Die Projekte, die wir unter Referenzen zeigen, kommen aus Deutschland. Das sagen wir lieber vorher. Was Sie dort sehen und ausprobieren können, zeigt trotzdem, wie wir arbeiten.",
  },
  {
    q: "Kommen Sie auch zu uns in den Betrieb?",
    a: "Im Normalfall nicht. KI, Websites und Software lassen sich aus der Ferne umsetzen. Für Aufgaben, die jemanden vor Ort brauchen, etwa Verkabelung oder Geräte, ist ein IT-Betrieb aus Ihrer Nähe die bessere Wahl.",
  },
  {
    q: "Schreiben Sie die Texte auf österreichisches Deutsch?",
    a: "Ja, wenn Ihre Kunden in Österreich sitzen. Jänner, Anbot und Offert gehören dann dazu. Gegenlesen sollte jemand aus Ihrem Betrieb, denn Sie wissen am besten, wie Ihre Kunden reden.",
  },
  {
    q: "Gibt es eine Förderung für Digitalisierung in Österreich?",
    a: "Programme starten und enden laufend. Fragen Sie vor dem Auftrag bei Ihrer Wirtschaftskammer oder der aws nach, was gerade offen ist. Wir nennen keine Beträge und stellen keine Anträge.",
  },
];

const url = `${COMPANY.url}/oesterreich/`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "KI-Agenten, Automatisierung, Websites und Software für Betriebe in Österreich",
      serviceType: "IT-Dienstleistung",
      description: BESCHREIBUNG,
      url,
      provider: { "@id": `${COMPANY.url}/#organization` },
      areaServed: { "@type": "Country", name: "Österreich" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: `${COMPANY.url}/` },
        { "@type": "ListItem", position: 2, name: "Österreich", item: url },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FRAGEN.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function OesterreichPage() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader
          crumbs={[{ label: "Österreich" }]}
          title="KI, Automatisierung und Websites für Betriebe in Österreich"
          intro="Vom Gasthaus bis zum Produktionsbetrieb: Wir entwickeln KI-Agenten, automatisieren Abläufe und bauen Websites und Software. Besprochen wird alles am Telefon oder per Video, und die österreichischen Besonderheiten denken wir mit."
          note={{ hand: "Offert für Fam. Huber, bis Jänner!", row: "Offert Huber", status: "versendet" }}
        >
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/kontakt" className={btnSolidLg}>
              {CTA_LABEL}
            </Link>
            <a href="#unterschiede" className={btnGhostLightLg}>
              Was in Österreich anders ist
            </a>
          </div>
        </PageHeader>

        <section id="unterschiede" aria-labelledby="unterschiede-heading" className="scroll-mt-24 bg-white">
          <div className={`${container} py-20 lg:py-28`}>
            <h2 id="unterschiede-heading" className="max-w-[44rem] text-[clamp(1.85rem,6vw,2.2rem)] sm:text-[2.5rem] lg:text-[2.8rem]">
              Vier Dinge, die eine Lösung aus Deutschland gern vergisst
            </h2>
            <p className="mt-5 max-w-[42rem] text-[17px] leading-relaxed text-muted">
              Die Sprache ist dieselbe, die Regeln sind es nicht. Das hier prüfen wir vor jedem Projekt in Österreich. Es
              ersetzt keine Beratung durch Steuerberater oder Anwalt.
            </p>
            <ul className="mt-12 border-t border-ink/80">
              {UNTERSCHIEDE.map((u) => (
                <li key={u.title} className="grid gap-x-14 gap-y-4 border-b border-rule py-9 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:py-11">
                  <h3 className="text-[clamp(1.5rem,5vw,1.85rem)] leading-[1.12]">{u.title}</h3>
                  <div className="max-w-[42rem]">
                    <p className="text-[17px] leading-relaxed text-text">{u.text}</p>
                    <p className="mt-4 text-[17px] font-medium leading-relaxed text-ink">{u.heisst}</p>
                    <p className="mt-4 text-[14.5px] leading-snug text-muted">
                      Quelle:{" "}
                      <a href={u.quelle.url} target="_blank" rel="noopener" className={textLink}>
                        {u.quelle.name}
                        <span className="sr-only"> (öffnet in neuem Tab)</span>
                      </a>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SplitSection
          tone="fog"
          headingId="aufgaben-heading"
          title="Was wir für Sie umsetzen"
          text="Dieselben Leistungen wie in Deutschland, mit demselben Ablauf: Gespräch, Angebot mit festem Umfang, Umsetzung."
        >
          <ul className="border-t border-ink/80">
            {AUFGABEN.map((a) => (
              <li key={a.href} className="relative grid gap-x-8 gap-y-1 border-b border-rule py-5 sm:grid-cols-[14rem_minmax(0,1fr)] sm:items-baseline">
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

        <Faq items={FRAGEN} title="Was Betriebe aus Österreich fragen" />

        <Cta
          title="Sprechen wir über Ihren Betrieb."
          text="Beschreiben Sie kurz, was heute zu viel Zeit kostet. Im ersten Gespräch klären wir am Telefon oder per Video, was technisch sinnvoll ist. Kostenlos und unverbindlich."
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
