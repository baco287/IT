import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHeader from "./PageHeader";
import BrowserFrame from "./BrowserFrame";
import FlowDiagram from "./viz/FlowDiagram";
import Faq from "./Faq";
import Cta from "./Cta";
import { SplitSection, btnGhostLightLg, btnSolidLg, container, rowLink, textLink, textLinkDark, btnSolid } from "./ui";
import { AREA_SERVED, COMPANY, CTA_LABEL } from "@/lib/company";
import { BRANCHEN, type Branche } from "@/lib/branchen";
import { REFERENZEN } from "@/lib/referenzen";
import { seitenPfad, seitenZuBranche } from "@/lib/seiten";

/** Branchenseite: Alltag, was wir dafür bauen, ein Ablauf, echte Kunden, Grenzen, Fragen */
export default function BranchePage({ b }: { b: Branche }) {
  const url = `${COMPANY.url}/branchen/${b.slug}/`;
  const kunden = b.kunden.map((k) => ({ ...k, ref: REFERENZEN.find((r) => r.id === k.id)! }));
  const beitraege = seitenZuBranche(b.slug);
  const andere = BRANCHEN.filter((x) => x.slug !== b.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: b.title,
        serviceType: "KI, Automatisierung, Websites und Software",
        audience: { "@type": "BusinessAudience", audienceType: b.name },
        description: b.metaDescription,
        url,
        provider: { "@id": `${COMPANY.url}/#organization` },
        areaServed: AREA_SERVED,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: `${COMPANY.url}/` },
          { "@type": "ListItem", position: 2, name: "Branchen", item: `${COMPANY.url}/branchen/` },
          { "@type": "ListItem", position: 3, name: b.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: b.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader
          title={b.title}
          intro={b.intro}
          crumbs={[{ href: "/branchen", label: "Branchen" }, { label: b.name }]}
          note={b.note}
        >
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/kontakt" className={btnSolidLg}>
              {CTA_LABEL}
            </Link>
            <a href="#loesungen" className={btnGhostLightLg}>
              Was wir dafür bauen
            </a>
          </div>
        </PageHeader>

        {/* Alltag: versetzte Zettel, die Probleme, wie sie heute klingen */}
        <section aria-labelledby="alltag-heading" className="bg-fog">
          <div className={`${container} py-20 lg:py-24`}>
            <h2 id="alltag-heading" className="max-w-[40rem] text-[clamp(1.85rem,6vw,2.2rem)] sm:text-[2.5rem] lg:text-[2.8rem]">
              Kommt Ihnen das bekannt vor?
            </h2>
            <ul className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
              {b.alltag.map((a, i) => (
                <li key={a.title} className={i % 2 ? "md:mt-12" : ""}>
                  <h3
                    className={`note w-fit max-w-full px-5 py-3 text-[1.55rem] leading-[1.1] sm:text-[1.7rem] ${i % 3 === 1 ? "is-paper" : ""}`}
                    style={{ rotate: `${[-1.4, 1, -0.7, 1.5][i % 4]}deg` }}
                  >
                    {a.title}
                  </h3>
                  <p className="mt-5 max-w-[32rem] text-[17px] leading-relaxed text-text">{a.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SplitSection
          id="loesungen"
          headingId="loesungen-heading"
          title="Was wir dafür bauen"
          text="Jeder Punkt lässt sich einzeln beauftragen. Die meisten fangen mit einem an."
        >
          <ul className="border-t border-ink/80">
            {b.loesungen.map((l) => (
              <li key={l.title} className="relative border-b border-rule py-6">
                <h3 className="text-[1.35rem] leading-snug">
                  <Link href={l.href} className={`group/link ${rowLink}`}>
                    <span className="inline-block decoration-signal-ink decoration-2 underline-offset-4 transition-transform duration-300 group-hover/link:translate-x-1.5 group-hover/link:underline motion-reduce:transition-none">
                      {l.title}
                    </span>
                  </Link>
                </h3>
                <p className="mt-1.5 max-w-[38rem] text-[16.5px] leading-relaxed text-muted">{l.text}</p>
              </li>
            ))}
          </ul>
          {/* Statt einzelner Bausteine: das Angebot, das sie verbindet (Business AI oder die Shopify-Seite) */}
          {b.paket && (
            <div className="mt-10 rounded-[22px] bg-signal-tint px-6 py-7 sm:px-8 sm:py-8">
              <h3 className="text-[1.45rem] leading-[1.15] sm:text-[1.6rem]">{b.paket.titel}</h3>
              <p className="mt-3 max-w-[36rem] text-[16.5px] leading-relaxed text-text">{b.paket.text}</p>
              <p className="mt-5">
                <Link href={b.paket.href} className={btnSolid}>
                  {b.paket.knopf}
                </Link>
              </p>
            </div>
          )}
        </SplitSection>

        {/* Ein Ablauf von Anfang bis Ende */}
        <section aria-labelledby="ablauf-heading" className="on-dark bg-night text-haze">
          <div className={`${container} py-20 lg:py-28`}>
            <h2 id="ablauf-heading" className="text-[clamp(1.85rem,6vw,2.2rem)] text-white sm:text-[2.5rem] lg:text-[2.8rem]">
              {b.ablaufTitel}
            </h2>
            <p className="mb-12 mt-4 max-w-[38rem] text-[1.125rem] leading-relaxed">{b.ablaufText}</p>
            <FlowDiagram steps={b.ablauf} />
          </div>
        </section>

        {kunden.length > 0 && (
          <section aria-labelledby="kunden-heading" className="bg-white">
            <div className={`${container} py-20 lg:py-28`}>
              <h2 id="kunden-heading" className="max-w-[44rem] text-[clamp(1.85rem,6vw,2.2rem)] sm:text-[2.5rem] lg:text-[2.8rem]">
                Dafür haben wir schon gebaut
              </h2>
              <ul className="mt-10 border-t border-ink/80">
                {kunden.map(({ ref: r, text }) => (
                  <li
                    key={r.id}
                    className="grid gap-x-14 gap-y-6 border-b border-rule py-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:py-12"
                  >
                    <BrowserFrame src={r.image} address={r.address} href={r.url} />
                    <div>
                      <h3 className="text-[clamp(1.5rem,5vw,1.85rem)] leading-[1.12]">{r.name}</h3>
                      <p className="mt-4 max-w-[36rem] text-[17px] leading-relaxed text-text">{text}</p>
                      <p className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[16px]">
                        <Link href={r.page ? r.page.replace(/\/$/, "") : `/referenzen#${r.id}`} className={`inline-flex min-h-11 items-center ${textLink}`}>
                          Mehr zum Projekt
                        </Link>
                        <a href={r.url} target="_blank" rel="noopener" className={`inline-flex min-h-11 items-center ${textLink}`}>
                          {r.address} ansehen
                          <span className="sr-only"> (öffnet in neuem Tab)</span>
                        </a>
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <SplitSection
          tone={kunden.length > 0 ? "fog" : "white"}
          headingId="grenzen-heading"
          title="Wovon wir abraten"
          text="Nicht alles, was geht, lohnt sich. Das hier sagen wir auch im Gespräch."
        >
          <ul className="border-t border-ink/80">
            {b.grenzen.map((g) => (
              <li key={g} className="border-b border-rule py-5 text-[17px] leading-relaxed text-text">
                {g}
              </li>
            ))}
          </ul>
        </SplitSection>

        <Faq items={b.faqs} title="Was Betriebe dazu fragen" />

        {/* Weiterlesen: Beiträge zur Branche und die anderen Branchen */}
        <section aria-labelledby="weiter-heading" className="on-dark border-t border-edge bg-night">
          <div className={`${container} py-16 lg:py-20`}>
            <h2 id="weiter-heading" className="text-[1.6rem] text-white sm:text-[1.8rem]">
              Passt dazu
            </h2>
            <ul className="mt-8 border-t border-edge">
              {[
                ...beitraege.map((s) => ({ href: seitenPfad(s).replace(/\/$/, ""), name: s.kurz, text: s.einleitung })),
                ...andere.map((x) => ({ href: `/branchen/${x.slug}`, name: x.name, text: x.short })),
              ].map((z) => (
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
            <p className="mt-8">
              <Link href="/branchen" className={`inline-flex min-h-11 items-center text-[15.5px] ${textLinkDark}`}>
                Alle Branchen
              </Link>
            </p>
          </div>
        </section>

        <Cta title="Sprechen wir über Ihren Betrieb." />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
