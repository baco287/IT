import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHeader from "./PageHeader";
import Cta from "./Cta";
import Referenz from "./Referenz";
import OfferDemo, { hatDemo } from "./OfferDemo";
import Faq from "./Faq";
import Anwendungsfaelle from "./Anwendungsfaelle";
import FlowDiagram from "./viz/FlowDiagram";
import { CheckList, DefRows, Note, NumberedColumns, SplitSection, btnGhostLightLg, btnSolidLg, container, rowLink, textLinkDark } from "./ui";
import { EXAMPLES } from "@/lib/examples";
import { firstSentence, offerByPath, offerDetails, offerHref, type Offer } from "@/lib/offers";
import { AREA_SERVED, COMPANY, CTA_LABEL } from "@/lib/company";
import { seitenPfad, seitenZuAngebot } from "@/lib/seiten";
import { BA_KURZ, BA_NAME, BA_PFAD, BA_VERWANDT } from "@/lib/business-ai";

const KIND: Record<Offer["kind"], { label: string; href: string }> = {
  leistung: { label: "Leistungen", href: "/leistungen" },
  loesung: { label: "Lösungen", href: "/loesungen" },
  it: { label: "Leistungen", href: "/leistungen" },
};

/* Rechte Spalte im Seitenkopf: dunkle Systemfläche (Anwendungsbeispiel als Ablauf, sonst
   „Für wen?“). Darauf klebt ein Zettel mit dem Problem, wie es heute klingt. */
function HeaderAside({ offer }: { offer: Offer }) {
  const example = offer.example ? EXAMPLES[offer.example] : null;
  const panel = !example ? (
    <div className="on-dark rounded-[20px] border border-edge bg-night-2 p-6 sm:p-8">
      <h2 className="text-[1.3rem] text-white">Für wen eignet sich das?</h2>
      <p className="mt-3 text-[16.5px] leading-relaxed text-haze">{offer.audience}</p>
    </div>
  ) : (
    <figure className="on-dark rounded-[20px] border border-edge bg-night-2 p-6 pt-10 sm:p-8 sm:pt-12">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <figcaption className="text-[1.25rem] font-[620] leading-snug text-white [font-variation-settings:'wdth'_104]">
          {example.title}
        </figcaption>
        <span className="rounded-[6px] border border-edge px-2.5 py-1 text-[13px] text-haze">Anwendungsbeispiel</span>
      </div>
      <p className="mt-2 text-[15.5px] leading-relaxed text-haze">{example.text}</p>
      <div className="mt-7">
        <FlowDiagram steps={example.steps} compact />
      </div>
    </figure>
  );
  if (!offer.sticky) return panel;
  return (
    <div className="relative pt-16 sm:pt-20">
      <p className="note absolute left-3 top-0 z-10 w-[min(15rem,70%)] px-4 py-3 text-[1.55rem] [rotate:-4deg] sm:left-6 sm:text-[1.75rem]">
        {offer.sticky}
      </p>
      {panel}
    </div>
  );
}

/** Einheitliche Detailseite für Leistungen, Lösungen und IT-Betreuung */
export default function OfferPage({ offer }: { offer: Offer }) {
  const href = offerHref(offer);
  const url = `${COMPANY.url}${href}/`;
  const kind = KIND[offer.kind];
  const d = offerDetails(offer);
  /* Fragen aus der Vertiefung, sonst die der IT-Seite (lib/it-services.ts) */
  const fragen = d?.faqs ?? offer.faqs ?? [];
  const related = offer.related.map((p) => offerByPath(p)).filter((o): o is Offer => Boolean(o));
  /* Das Produkt, das diese Leistung mit den anderen zu einem System verbindet (lib/business-ai.ts) */
  const imPaket = BA_VERWANDT.includes(href);
  /* Seiten des SEO-Piloten, die zu dieser Seite gehören (docs/SEO-PILOT.md). Landingpages zeigen
     einen bestimmten Anwendungsfall und stehen alle hier, weil sie sonst nirgends aufgelistet sind.
     Von den Ratgebern die drei neuesten, der Rest steht im Ratgeber. */
  const zugehoerig = seitenZuAngebot(href);
  const faelle = zugehoerig.filter((s) => s.art === "landingpage");
  const beitraege = zugehoerig.filter((s) => s.art === "ratgeber").slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: offer.name,
        serviceType: offer.name,
        description: offer.metaDescription,
        url,
        provider: { "@id": `${COMPANY.url}/#organization` },
        areaServed: AREA_SERVED,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: `${COMPANY.url}/` },
          { "@type": "ListItem", position: 2, name: kind.label, item: `${COMPANY.url}${kind.href}/` },
          { "@type": "ListItem", position: 3, name: offer.name, item: url },
        ],
      },
      ...(fragen.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: fragen.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader
          title={offer.title}
          intro={offer.intro}
          crumbs={[{ href: kind.href, label: kind.label }, { label: offer.name }]}
          aside={<HeaderAside offer={offer} />}
        >
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/kontakt" className={btnSolidLg}>
              {CTA_LABEL}
            </Link>
            <Link href="#umfang" className={btnGhostLightLg}>
              {offer.scopeTitle}
            </Link>
          </div>
        </PageHeader>

        {/* Ausgangslage: für wen, welches Problem */}
        <SplitSection
          tone="fog"
          headingId="ausgangslage-heading"
          title="Typische Ausgangslage"
          text={offer.example ? offer.audience : undefined}
        >
          {/* Die Ausgangslage, wie sie heute auf Zetteln steht (Konzept „Von Zettel zu System“) */}
          <ul className="grid gap-x-6 gap-y-7 pt-2 sm:grid-cols-2">
            {offer.problems.map((p, i) => (
              <li
                key={p}
                className={`note relative px-5 pb-5 pt-6 text-[1.5rem] leading-[1.08] sm:text-[1.6rem] ${i % 3 === 1 ? "is-paper" : ""}`}
                style={{ rotate: `${[-1.6, 1.2, -0.8, 1.8][i % 4]}deg` }}
              >
                {p}
              </li>
            ))}
          </ul>
        </SplitSection>

        {/* Leistungsumfang */}
        <SplitSection id="umfang" headingId="umfang-heading" title={offer.scopeTitle}>
          <div className="border-t border-ink/80">
            <CheckList items={offer.scope} />
          </div>
          {offer.note && <Note title={offer.note.title}>{offer.note.text}</Note>}
        </SplitSection>

        {/* Einsatzbeispiele: typische Aufgaben, ausdrücklich keine Kundenprojekte */}
        {d && (
          <SplitSection
            tone="fog"
            headingId="einsatz-heading"
            title="Wo das im Betrieb hilft"
            text="Beispiele für typische Aufgaben. Womit Sie anfangen, hängt von Ihrem Alltag ab."
          >
            <DefRows items={d.uses} />
          </SplitSection>
        )}

        {/* Ausprobieren: laufende Demo mit Beispieldaten, sonst die echte Referenz */}
        <OfferDemo pfad={href} />
        {offer.reference && <Referenz />}

        {/* Nutzen */}
        <section aria-labelledby="nutzen-heading" className={d ? "bg-white" : "bg-fog"}>
          <div className={container}>
            <div className={`py-20 lg:py-24 ${d && !hatDemo(href) && offer.reference ? "border-t border-rule" : ""}`}>
              <h2 id="nutzen-heading" className="text-[clamp(1.7rem,5.6vw,2rem)] sm:text-[2.15rem]">
                Was Sie davon haben
              </h2>
              <ul className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-3">
                {offer.benefits.map((b) => (
                  <li key={b.title} className="border-t-2 border-signal-ink pt-5">
                    <h3 className="text-[1.25rem]">{b.title}</h3>
                    <p className="mt-2 text-[16.5px] leading-relaxed text-muted">{b.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {d && (
          <>
            <SplitSection tone="fog" headingId="technik-heading" title="Wie das technisch aussieht">
              <DefRows items={d.tech} />
            </SplitSection>

            <section aria-labelledby="ablauf-heading" className="bg-white">
              <div className={`${container} py-20 lg:py-24`}>
                <h2 id="ablauf-heading" className="max-w-[40rem] text-[clamp(1.85rem,6vw,2.2rem)] sm:text-[2.5rem] lg:text-[2.8rem]">
                  So läuft das Projekt ab
                </h2>
                <p className="mb-12 mt-4 max-w-[40rem] text-[17px] leading-relaxed text-muted">
                  Davor steht ein kostenloses Erstgespräch. Danach bekommen Sie ein Angebot mit festem Leistungsumfang, und
                  erst mit Ihrem Ja fangen wir an. Besprochen wird alles am Telefon oder per Video, in Deutschland und
                  Österreich.
                </p>
                <NumberedColumns items={d.process} />
              </div>
            </section>

            <Faq items={d.faqs} title="Was Betriebe dazu fragen" />
          </>
        )}
        {!d && fragen.length > 0 && <Faq items={fragen} title="Was Betriebe dazu fragen" />}

        {/* Anwendungsfälle: die Landingpages zu dieser Leistung, je ein bestimmter Fall mit Beispiel und Referenz */}
        <Anwendungsfaelle
          seiten={faelle}
          text="So sieht diese Leistung in einem bestimmten Fall aus, mit Beispielablauf und Referenz."
        />

        {/* Verwandte Seiten */}
        {(imPaket || related.length + beitraege.length > 0) && (
          <section aria-labelledby="verwandt-heading" className="on-dark border-t border-edge bg-night">
            <div className={`${container} py-16 lg:py-20`}>
              <h2 id="verwandt-heading" className="text-[1.6rem] text-white sm:text-[1.8rem]">
                Passt dazu
              </h2>
              {/* Als Zeilen statt gleich großer Karten; Text aus dem Einstieg der Zielseite, damit
                  er sich nicht mit dem Menü wiederholt */}
              <ul className="mt-8 border-t border-edge">
                {imPaket && (
                  <li className="group relative grid gap-x-10 gap-y-1 border-b border-edge py-5 transition-colors duration-300 hover:bg-night-2 md:grid-cols-[17rem_minmax(0,1fr)] md:items-baseline md:px-3">
                    <h3 className="text-[1.25rem] text-white">
                      <Link href={BA_PFAD} className={`group/link py-1 ${rowLink}`}>
                        <span className="inline-block transition-[transform,color] duration-300 group-hover/link:translate-x-1.5 group-hover/link:text-signal motion-reduce:transition-none">
                          {BA_NAME}
                        </span>
                      </Link>
                    </h3>
                    <p className="text-[15.5px] leading-relaxed text-haze">{BA_KURZ}</p>
                  </li>
                )}
                {related.map((o) => (
                  <li
                    key={o.slug}
                    className="group relative grid gap-x-10 gap-y-1 border-b border-edge py-5 transition-colors duration-300 hover:bg-night-2 md:grid-cols-[17rem_minmax(0,1fr)] md:items-baseline md:px-3"
                  >
                    <h3 className="text-[1.25rem] text-white">
                      <Link href={offerHref(o)} className={`group/link py-1 ${rowLink}`}>
                        <span className="inline-block transition-[transform,color] duration-300 group-hover/link:translate-x-1.5 group-hover/link:text-signal motion-reduce:transition-none">
                          {o.name}
                        </span>
                      </Link>
                    </h3>
                    <p className="text-[15.5px] leading-relaxed text-haze">{firstSentence(o.intro)}</p>
                  </li>
                ))}
                {beitraege.map((s) => (
                  <li
                    key={s.slug}
                    className="group relative grid gap-x-10 gap-y-1 border-b border-edge py-5 transition-colors duration-300 hover:bg-night-2 md:grid-cols-[17rem_minmax(0,1fr)] md:items-baseline md:px-3"
                  >
                    <h3 className="text-[1.25rem] text-white">
                      <Link href={seitenPfad(s).replace(/\/$/, "")} className={`group/link py-1 ${rowLink}`}>
                        <span className="inline-block transition-[transform,color] duration-300 group-hover/link:translate-x-1.5 group-hover/link:text-signal motion-reduce:transition-none">
                          {s.kurz}
                        </span>
                      </Link>
                    </h3>
                    <p className="text-[15.5px] leading-relaxed text-haze">{firstSentence(s.einleitung)}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-8 flex flex-wrap gap-x-8 gap-y-1">
                <Link href={kind.href} className={`inline-flex min-h-11 items-center text-[15.5px] ${textLinkDark}`}>
                  Alle {kind.label} im Überblick
                </Link>
                {beitraege.length > 0 && (
                  <Link href="/ratgeber" className={`inline-flex min-h-11 items-center text-[15.5px] ${textLinkDark}`}>
                    Mehr im Ratgeber
                  </Link>
                )}
              </p>
            </div>
          </section>
        )}

        <Cta title="Sprechen wir über Ihr Vorhaben." text={offer.ctaText} />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
