import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHeader, { type Crumb } from "./PageHeader";
import Faq from "./Faq";
import Cta from "./Cta";
import { CheckList, btnGhostLightLg, btnSolidLg, container, rowLink, textLink, textLinkDark } from "./ui";
import { COMPANY, CTA_LABEL } from "@/lib/company";
import { OG_IMAGE } from "@/lib/seo";
import { firstSentence, offerByPath, offerHref, type Offer } from "@/lib/offers";
import { alleSeiten, seitenPfad, type Seite } from "@/lib/seiten";

/* Vorlage für alle Seiten des SEO-Piloten (inhalte/seiten/*.json): Ratgeber unter
   /ratgeber/<slug>/ und Landingpages unter /<slug>/. Der Text kommt aus der Datei,
   Kontakt, Leistungen und Aufbau aus der Website. Anleitung: docs/SEO-PILOT.md */

const datum = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });

const ohneSchraegstrich = (pfad: string) => pfad.replace(/\/$/, "");

const BEREICH: Record<Offer["kind"], { label: string; href: string }> = {
  leistung: { label: "Leistungen", href: "/leistungen" },
  loesung: { label: "Lösungen", href: "/loesungen" },
  it: { label: "Leistungen", href: "/leistungen" },
};

/* Pfadnavigation: Ratgeber hängen unter /ratgeber, Landingpages unter ihrer Leistung oder Lösung */
function pfadnavigation(s: Seite, angebot?: Offer): Crumb[] {
  if (s.art === "ratgeber") return [{ href: "/ratgeber", label: "Ratgeber" }, { label: s.kurz }];
  if (!angebot) return [{ href: "/loesungen", label: "Lösungen" }, { label: s.kurz }];
  return [BEREICH[angebot.kind], { href: offerHref(angebot), label: angebot.name }, { label: s.kurz }];
}

export function landingpageMetadata(s: Seite): Metadata {
  const pfad = seitenPfad(s);
  return {
    title: s.seitentitel,
    description: s.beschreibung,
    alternates: { canonical: pfad },
    /* Vollständig, weil Next.js openGraph aus dem Layout nicht ergänzt, sondern ersetzt */
    openGraph: {
      title: `${s.seitentitel} | QonteX`,
      description: s.beschreibung,
      url: pfad,
      siteName: "QonteX",
      locale: "de_DE",
      images: [OG_IMAGE],
      ...(s.art === "ratgeber"
        ? { type: "article", publishedTime: s.veroeffentlicht, modifiedTime: s.aktualisiert ?? s.veroeffentlicht }
        : { type: "website" }),
    },
  };
}

function strukturierteDaten(s: Seite, krumen: Crumb[]) {
  const url = `${COMPANY.url}${seitenPfad(s)}`;
  const org = { "@id": `${COMPANY.url}/#organization` };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [{ href: "/", label: "Startseite" }, ...krumen].map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.label,
          item: c.href ? `${COMPANY.url}${c.href === "/" ? "" : c.href}/` : url,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: s.fragen.map((f) => ({
          "@type": "Question",
          name: f.frage,
          acceptedAnswer: { "@type": "Answer", text: f.antwort },
        })),
      },
      s.art === "ratgeber"
        ? {
            "@type": "Article",
            headline: s.titel,
            description: s.beschreibung,
            datePublished: s.veroeffentlicht,
            dateModified: s.aktualisiert ?? s.veroeffentlicht,
            mainEntityOfPage: url,
            image: `${COMPANY.url}${OG_IMAGE.url}`,
            inLanguage: "de",
            author: org,
            publisher: org,
          }
        : {
            "@type": "Service",
            name: s.titel,
            serviceType: s.suchbegriff,
            description: s.beschreibung,
            url,
            provider: org,
            areaServed: { "@type": "Country", name: "Deutschland" },
          },
    ],
  };
}

/* Verweis auf die Leistung, die hinter dem Thema steht */
function AngebotHinweis({ angebot, className = "" }: { angebot: Offer; className?: string }) {
  return (
    <div className={`rounded-[18px] bg-signal-tint px-6 py-5 sm:px-7 ${className}`}>
      <h2 className="text-[1.1rem] leading-snug">Das setzen wir für Sie um</h2>
      <p className="mt-1.5 text-[16px] leading-relaxed text-text">{firstSentence(angebot.intro)}</p>
      <p className="mt-3">
        <Link href={offerHref(angebot)} className={`inline-flex min-h-11 items-center text-[15.5px] ${textLink}`}>
          {angebot.name} ansehen
        </Link>
      </p>
    </div>
  );
}

export function Landingpage({ s }: { s: Seite }) {
  const angebot = s.angebot ? offerByPath(ohneSchraegstrich(s.angebot)) : undefined;
  const krumen = pfadnavigation(s, angebot);
  const verwandt = s.verwandt
    .map((slug) => alleSeiten().find((x) => x.slug === slug))
    .filter((x): x is Seite => Boolean(x));
  const anker = (i: number) => `abschnitt-${i + 1}`;

  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader
          title={s.titel}
          intro={s.einleitung}
          crumbs={krumen}
          note={{ hand: s.zettel.hand, row: s.zettel.zeile, status: s.zettel.stand }}
        >
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/kontakt" className={btnSolidLg}>
              {CTA_LABEL}
            </Link>
            <a href={`#${anker(0)}`} className={btnGhostLightLg}>
              {s.art === "ratgeber" ? "Zum Beitrag" : "So läuft es ab"}
            </a>
          </div>
        </PageHeader>

        {/* Text: links das Verzeichnis (bleibt beim Lesen stehen), rechts die Abschnitte */}
        <section aria-label={s.kurz} className="bg-white">
          <div className={container}>
            <div className="grid gap-x-16 gap-y-12 py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:py-24">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <nav aria-labelledby="verzeichnis-heading">
                  <h2 id="verzeichnis-heading" className="text-[1.25rem] leading-snug">
                    Auf dieser Seite
                  </h2>
                  <ol className="mt-4 border-t border-ink/80">
                    {s.abschnitte.map((a, i) => (
                      <li key={a.ueberschrift} className="border-b border-rule">
                        <a
                          href={`#${anker(i)}`}
                          className="group flex min-h-12 items-center py-2.5 text-[16px] leading-snug text-text transition-colors duration-300 hover:text-signal-ink"
                        >
                          <span className="transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none">
                            {a.ueberschrift}
                          </span>
                        </a>
                      </li>
                    ))}
                    <li className="border-b border-rule">
                      <a
                        href="#faq"
                        className="group flex min-h-12 items-center py-2.5 text-[16px] leading-snug text-text transition-colors duration-300 hover:text-signal-ink"
                      >
                        <span className="transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none">
                          Häufige Fragen
                        </span>
                      </a>
                    </li>
                  </ol>
                </nav>
                {angebot && <AngebotHinweis angebot={angebot} className="mt-8 hidden lg:block" />}
              </div>

              <article className="min-w-0 max-w-[44rem]">
                {s.abschnitte.map((a, i) => (
                  <section key={a.ueberschrift} aria-labelledby={anker(i)} className={i > 0 ? "mt-14" : undefined}>
                    <h2
                      id={anker(i)}
                      tabIndex={-1}
                      className="scroll-mt-28 text-[clamp(1.6rem,5.4vw,1.9rem)] leading-[1.12] outline-none sm:text-[2.15rem]"
                    >
                      {a.ueberschrift}
                    </h2>
                    {a.absaetze.map((p) => (
                      <p key={p.slice(0, 48)} className="mt-4 text-[17.5px] leading-[1.7] text-text">
                        {p}
                      </p>
                    ))}
                    {a.punkte && a.punkte.length > 0 && (
                      <div className="mt-5 border-t border-rule">
                        <CheckList items={a.punkte} />
                      </div>
                    )}
                  </section>
                ))}
                <p className="mt-12 border-t border-rule pt-5 text-[15px] text-muted">
                  Stand: {datum(s.aktualisiert ?? s.veroeffentlicht)}
                </p>
                {angebot && <AngebotHinweis angebot={angebot} className="mt-8 lg:hidden" />}
              </article>
            </div>
          </div>
        </section>

        <Faq items={s.fragen.map((f) => ({ q: f.frage, a: f.antwort }))} title="Häufige Fragen" />

        {/* Weiterlesen: verwandte Seiten des Piloten, als Zeilen wie auf den Leistungsseiten */}
        {verwandt.length > 0 && (
          <section aria-labelledby="verwandt-heading" className="on-dark border-t border-edge bg-night">
            <div className={`${container} py-16 lg:py-20`}>
              <h2 id="verwandt-heading" className="text-[1.6rem] text-white sm:text-[1.8rem]">
                Passt dazu
              </h2>
              <ul className="mt-8 border-t border-edge">
                {verwandt.map((v) => (
                  <li
                    key={v.slug}
                    className="group relative grid gap-x-10 gap-y-1 border-b border-edge py-5 transition-colors duration-300 hover:bg-night-2 md:grid-cols-[17rem_minmax(0,1fr)] md:items-baseline md:px-3"
                  >
                    <h3 className="text-[1.25rem] text-white">
                      <Link href={ohneSchraegstrich(seitenPfad(v))} className={`group/link py-1 ${rowLink}`}>
                        <span className="inline-block transition-[transform,color] duration-300 group-hover/link:translate-x-1.5 group-hover/link:text-signal motion-reduce:transition-none">
                          {v.kurz}
                        </span>
                      </Link>
                    </h3>
                    <p className="text-[15.5px] leading-relaxed text-haze">{firstSentence(v.einleitung)}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-8">
                <Link href="/ratgeber" className={`inline-flex min-h-11 items-center text-[15.5px] ${textLinkDark}`}>
                  Alle Beiträge im Ratgeber
                </Link>
              </p>
            </div>
          </section>
        )}

        <Cta title="Sprechen wir über Ihr Vorhaben." />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(strukturierteDaten(s, krumen)).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
