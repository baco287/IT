import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "../Navbar";
import Footer from "../Footer";
import PageHeader from "../PageHeader";
import Faq from "../Faq";
import Cta from "../Cta";
import { SplitSection, container, rowLink } from "../ui";
import { COMPANY } from "@/lib/company";
import { firstSentence } from "@/lib/offers";
import { alleSeiten, seitenPfad } from "@/lib/seiten";
import { BA_KURZ, BA_NAME, BA_PFAD } from "@/lib/business-ai";

/** Gemeinsamer Rahmen der Werkzeuge: kurzer Kopf, Werkzeug, Erklärung, Fragen, passende Seiten */
export default function ToolRahmen({ pfad, name, titel, intro, beschreibung, erklaerTitel, erklaerText, erklaerung, fragen, weiter = [], children }: {
  pfad: string;
  name: string;
  titel: string;
  intro: string;
  beschreibung: string;
  erklaerTitel: string;
  erklaerText: string;
  erklaerung: { title: string; text: string }[];
  fragen: { q: string; a: string }[];
  /** Slugs aus inhalte/seiten/, die zum Werkzeug passen. Stehen mit Business AI unter „Passt dazu“. */
  weiter?: string[];
  children: ReactNode;
}) {
  const url = `${COMPANY.url}${pfad}`;
  const seiten = alleSeiten();
  const passend = [
    ...weiter.flatMap((slug) => {
      const s = seiten.find((x) => x.slug === slug);
      return s ? [{ href: seitenPfad(s).replace(/\/$/, ""), name: s.kurz, text: firstSentence(s.einleitung) }] : [];
    }),
    { href: BA_PFAD, name: BA_NAME, text: BA_KURZ },
  ];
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
        <section aria-labelledby="weiter-heading" className="on-dark border-t border-edge bg-night">
          <div className={`${container} py-16 lg:py-20`}>
            <h2 id="weiter-heading" className="text-[1.6rem] text-white sm:text-[1.8rem]">
              Passt dazu
            </h2>
            <ul className="mt-8 border-t border-edge">
              {passend.map((z) => (
                <li
                  key={z.href}
                  className="group relative grid gap-x-10 gap-y-1 border-b border-edge py-5 transition-colors duration-300 hover:bg-night-2 md:grid-cols-[17rem_minmax(0,1fr)] md:items-baseline md:px-3"
                >
                  <h3 className="text-[1.25rem] text-white">
                    <Link href={z.href} className={`group/link py-1 ${rowLink}`}>
                      <span className="inline-block transition-[transform,color] duration-300 group-hover/link:translate-x-1.5 group-hover/link:text-signal motion-reduce:transition-none">
                        {z.name}
                      </span>
                    </Link>
                  </h3>
                  <p className="text-[15.5px] leading-relaxed text-haze">{z.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Cta title="Sprechen wir über Ihren Betrieb." />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
