import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UeberKopf from "@/components/UeberKopf";
import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import { SplitSection, container, h2Class, textLink } from "@/components/ui";
import { COMPANY, SITE_DESCRIPTION } from "@/lib/company";
import { pageMeta } from "@/lib/seo";

const PROMISES = [
  {
    title: "Feste Ansprechpartner",
    text: "Sie sprechen mit Menschen, die Ihre Abläufe und Systeme kennen.",
  },
  {
    title: "Transparente Angebote",
    text: "Sie wissen vor dem Start, was umgesetzt wird und was es kostet.",
  },
  {
    title: "Datenschutz von Anfang an",
    text: "Datensparsam geplant, mit klaren Absprachen zu Anbietern und Speicherorten.",
  },
  {
    title: "Ehrliche Einschätzung",
    text: "Nicht alles lohnt sich zu automatisieren. Das sagen wir Ihnen offen.",
  },
];

export const metadata: Metadata = pageMeta({
  title: "Über QonteX: wer hinter der KI-Agentur steht",
  description:
    "QonteX entwickelt KI-Systeme, Automatisierungen, Websites und Software für Unternehmen aller Branchen. Persönlich betreut, von der Analyse bis zum Betrieb.",
  path: "/ueber/",
});

export const viewport: Viewport = { themeColor: "#e4e2e5" };

const PRINCIPLES = [
  {
    title: "Erst verstehen, dann entwickeln",
    text: "Wir sehen uns Ihre Abläufe und Systeme an, bevor wir eine Technik vorschlagen. Die Technik richtet sich nach Ihrem Ablauf, nicht umgekehrt.",
  },
  {
    title: "Verbinden statt Insellösungen bauen",
    text: "Neue Software muss mit dem zusammenarbeiten, was Sie bereits nutzen. Schnittstellen und Datenflüsse planen wir von Anfang an mit.",
  },
  {
    title: "Menschen behalten die Kontrolle",
    text: "KI bereitet vor und erledigt Routine. Entscheidungen, Freigaben und der persönliche Kontakt zu Ihren Kunden bleiben bei Ihrem Team.",
  },
  {
    title: "Klein starten, im Betrieb verbessern",
    text: "Wir beginnen mit einem klar umrissenen Ablauf, nehmen ihn in Betrieb und bauen aus, was sich im Alltag bewährt.",
  },
  {
    title: "Verständlich bleiben",
    text: "Sie erhalten Erklärungen in klarer Sprache und eine Dokumentation, mit der Ihr Team arbeiten kann.",
  },
];

/* Fragen zu QonteX selbst: Antworten nur aus lib/company.ts und inhalte/fakten.json („ueber“).
   Kein Büro in Bremen, keine weiteren Zahlen, Ansprechpartner immer in der Mehrzahl. */
const FRAGEN = [
  {
    q: "Was macht QonteX?",
    a: "QonteX ist eine IT-Agentur für KI-Agenten, Automatisierung, Websites und individuelle Software. Wir verbinden Software, KI und die Systeme, die ein Betrieb schon nutzt, zu einem Ablauf, der dem Team im Alltag Arbeit abnimmt.",
  },
  {
    q: "Wer steckt hinter QonteX?",
    a: `In QonteX steckt die praktische Erfahrung von drei Unternehmern und über 100 Projekten. Rechtlich ist QonteX ein Angebot der ${COMPANY.legalName}.`,
  },
  {
    q: "Wo sitzt QonteX, und wo arbeiten Sie?",
    a: `Firmensitz ist ${COMPANY.city}. Wir arbeiten für Unternehmen in ganz Deutschland und in Österreich, regionaler Schwerpunkt ist Bremen mit einem Umkreis von 150 km. Gespräche finden telefonisch oder per Video statt, Vor-Ort-Einsätze gibt es im IT-Support.`,
  },
  {
    q: "Für welche Unternehmen arbeitet QonteX?",
    a: "Für kleine und mittelständische Unternehmen aller Branchen. Entscheidend ist nicht die Branche, sondern dass wiederkehrende Abläufe heute Zeit kosten.",
  },
  {
    q: "Wie beginnt eine Zusammenarbeit?",
    a: "Mit einem unverbindlichen Erstgespräch. Danach folgt eine kurze Analyse, und Sie erhalten ein Angebot mit festem Leistungsumfang. Erst dann beginnt die Umsetzung. Sie haben dabei feste Ansprechpartner, die Ihre Abläufe und Systeme kennen.",
  },
];

const url = `${COMPANY.url}/ueber/`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${url}#seite`,
      url,
      name: "Über QonteX",
      description: SITE_DESCRIPTION,
      inLanguage: "de-DE",
      about: { "@id": `${COMPANY.url}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: `${COMPANY.url}/` },
        { "@type": "ListItem", position: 2, name: "Über QonteX", item: url },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FRAGEN.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function UeberPage() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <UeberKopf />

        {/* Erfahrung: „3 Unternehmer, über 100 Projekte“ ist Sezers Angabe (Markenfilm, 13.12.2026) */}
        <section aria-labelledby="erfahrung-heading" className="bg-white">
          <div
            className={`${container} grid gap-x-16 gap-y-7 pt-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:pt-28`}
          >
            <h2 id="erfahrung-heading" className={h2Class}>
              Wir sind selbst Unternehmer.
            </h2>
            <div className="max-w-[40rem]">
              <p className="text-[1.3rem] font-medium leading-[1.45] text-ink sm:text-[1.5rem]">
                In QonteX steckt die praktische Erfahrung von drei Unternehmern und über 100 Projekten.
              </p>
              <p className="mt-5 text-[17px] leading-relaxed text-muted">
                Wir wissen aus dem eigenen Alltag, wie viel Zeit Anfragen, Angebote und Rechnungen
                kosten. Deshalb fragen wir zuerst, was Sie im Betrieb aufhält, und sprechen erst danach
                über Technik.
              </p>
              <p className="mt-4 text-[17px] leading-relaxed text-muted">
                Für Unternehmen aller Branchen entwickeln wir KI-Agenten, automatisieren
                Geschäftsprozesse und bauen Websites und individuelle Software. Software, KI und Ihre
                bestehenden Systeme verbinden wir zu einem Ablauf. Jede Lösung messen wir daran, ob sie
                Ihrem Team im Alltag Arbeit abnimmt.
              </p>
            </div>
          </div>
        </section>

        <SplitSection
          headingId="grundsaetze-heading"
          title="Unsere Grundsätze"
          text="Fünf Regeln, die in jedem Projekt gelten, ob Chatbot, Workflow oder Webanwendung."
        >
          <ol className="border-t border-ink/80">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="border-b border-rule py-6">
                <h3 className="text-[1.3rem]">{p.title}</h3>
                <p className="mt-2 max-w-[40rem] text-[16.5px] leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </SplitSection>

        <section aria-labelledby="zusagen-heading" className="bg-fog">
          <div className={`${container} py-20 lg:py-24`}>
            <h2 id="zusagen-heading" className="text-[clamp(1.7rem,5.6vw,2rem)] sm:text-[2.15rem]">
              Worauf Sie sich verlassen können
            </h2>
            <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROMISES.map((p) => (
                <li key={p.title} className="border-t-2 border-signal-ink pt-5">
                  <h3 className="text-[1.2rem]">{p.title}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-muted">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="unternehmen-heading" className="bg-fog">
          <div className={`${container} grid gap-x-16 gap-y-6 py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:py-20`}>
            <h2 id="unternehmen-heading" className="text-[1.6rem] sm:text-[1.8rem]">
              Das Unternehmen hinter QonteX
            </h2>
            <p className="max-w-[40rem] text-[17px] leading-relaxed text-text">
              QonteX ist ein Angebot der {COMPANY.legalName} mit Sitz in {COMPANY.street},{" "}
              {COMPANY.zip} {COMPANY.city}. Wir arbeiten für Unternehmen in ganz Deutschland und in{" "}
              <Link href="/oesterreich" className={textLink}>
                Österreich
              </Link>
              . Regionaler Schwerpunkt ist{" "}
              <Link href="/bremen" className={textLink}>
                Bremen mit einem Umkreis von 150 km
              </Link>
              . Alle Angaben zum Unternehmen finden Sie im{" "}
              <Link href="/impressum" className={textLink}>
                Impressum
              </Link>
              .
            </p>
          </div>
        </section>

        <Faq items={FRAGEN} title="Fragen zu QonteX" />

        <Cta />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
