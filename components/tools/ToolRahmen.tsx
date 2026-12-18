import type { ReactNode } from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import PageHeader from "../PageHeader";
import Faq from "../Faq";
import Cta from "../Cta";
import { SplitSection, container } from "../ui";
import { COMPANY } from "@/lib/company";

/** Gemeinsamer Rahmen der Werkzeuge: kurzer Kopf, Werkzeug, Erklärung, Fragen */
export default function ToolRahmen({ pfad, name, titel, intro, beschreibung, erklaerTitel, erklaerText, erklaerung, fragen, children }: {
  pfad: string;
  name: string;
  titel: string;
  intro: string;
  beschreibung: string;
  erklaerTitel: string;
  erklaerText: string;
  erklaerung: { title: string; text: string }[];
  fragen: { q: string; a: string }[];
  children: ReactNode;
}) {
  const url = `${COMPANY.url}${pfad}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name,
        description: beschreibung,
        url,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        isAccessibleForFree: true,
        inLanguage: "de",
        publisher: { "@id": `${COMPANY.url}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: `${COMPANY.url}/` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: fragen.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader title={titel} intro={intro} crumbs={[{ label: name }]} />
        <section aria-label={name} className="bg-white">
          <div className={`${container} py-12 lg:py-16`}>{children}</div>
        </section>
        <SplitSection tone="fog" headingId="erklaerung-heading" title={erklaerTitel} text={erklaerText}>
          <dl className="border-t border-ink/80">
            {erklaerung.map((x) => (
              <div key={x.title} className="border-b border-rule py-5">
                <dt className="text-[1.15rem] font-semibold leading-snug text-ink">{x.title}</dt>
                <dd className="mt-1.5 max-w-[40rem] text-[16.5px] leading-relaxed text-muted">{x.text}</dd>
              </div>
            ))}
          </dl>
        </SplitSection>
        <Faq items={fragen} title="Fragen dazu" />
        <Cta title="Sprechen wir über Ihren Betrieb." />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
