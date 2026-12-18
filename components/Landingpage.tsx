import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHeader, { type Crumb } from "./PageHeader";
import Faq from "./Faq";
import Cta from "./Cta";
import { btnGhostLightLg, btnSolidLg, container, rowLink, textLink, textLinkDark } from "./ui";
import { AREA_SERVED, COMPANY, CTA_LABEL } from "@/lib/company";
import { OG_IMAGE } from "@/lib/seo";
import { firstSentence, offerByPath, offerHref, type Offer } from "@/lib/offers";
import { KATEGORIEN, alleSeiten, hatBereichsseite, seitenPfad, type Kategorie, type Seite } from "@/lib/seiten";

/* Vorlage für alle Seiten des SEO-Piloten (inhalte/seiten/*.json): Ratgeber unter
   /ratgeber/<slug>/ und Landingpages unter /<slug>/. Der Text kommt aus der Datei,
   Kontakt, Leistungen und Aufbau aus der Website. Anleitung: docs/SEO-PILOT.md */

const datum = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });

const ohneSchraegstrich = (pfad: string) => pfad.replace(/\/$/, "");

/* Sprungmarke eines Abschnitts aus seiner Überschrift: bleibt gleich, wenn ein Abschnitt dazukommt */
const anker = (ueberschrift: string) =>
  `zu-${ueberschrift
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")}`;

const verzeichnisLink =
  "group flex min-h-12 items-center py-2.5 text-[16px] leading-snug text-text transition-colors duration-300 hover:text-signal-ink";

const BEREICH: Record<Offer["kind"], { label: string; href: string }> = {
  leistung: { label: "Leistungen", href: "/leistungen" },
  loesung: { label: "Lösungen", href: "/loesungen" },
  it: { label: "Leistungen", href: "/leistungen" },
};

/* Pfadnavigation: Ratgeber hängen unter /ratgeber, Landingpages unter ihrer Leistung oder Lösung */
function pfadnavigation(s: Seite, angebot?: Offer): Crumb[] {
  if (s.art === "ratgeber")
    return [
      { href: "/ratgeber", label: "Ratgeber" },
      ...(s.kategorie && hatBereichsseite(s.kategorie)
        ? [{ href: `/ratgeber/${s.kategorie}`, label: KATEGORIEN[s.kategorie] }]
        : []),
      { label: s.kurz },
    ];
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
            ...(s.kategorie ? { articleSection: KATEGORIEN[s.kategorie] } : {}),
            ...(s.quellen?.length ? { citation: s.quellen.map((q) => q.url) } : {}),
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
            areaServed: AREA_SERVED,
          },
    ],
  };
}

/* Werkzeug zum Ausprobieren, passend zum Bereich */
const RECHNER = { href: "/tools/automatisierungsrechner", name: "Automatisierungsrechner", text: "Stunden, Personalkosten und laufende Kosten eintragen und sehen, ob sich der Aufwand trägt." };
const CHECK = { href: "/tools/digitalisierungscheck", name: "Digitalisierungscheck", text: "Zwölf Fragen zum Betrieb, danach wissen Sie, welche Baustelle zuerst dran ist." };
const WERKZEUG: Partial<Record<Kategorie, typeof RECHNER>> = {
  "kuenstliche-intelligenz": RECHNER,
  automatisierung: RECHNER,
  digitalisierung: CHECK,
  softwareentwicklung: CHECK,
};

/* Was unten unter „Passt dazu“ steht: erst die von Hand gewählten Seiten, dann Beiträge aus
   demselben Bereich oder zur selben Leistung. So wird ein neuer Beitrag von allein verlinkt. */
function passendeSeiten(s: Seite) {
  const alle = alleSeiten().filter((x) => x.slug !== s.slug);
  const vonHand = s.verwandt.map((slug) => alle.find((x) => x.slug === slug)).filter((x): x is Seite => Boolean(x));
  const nah = alle.filter((x) => (s.kategorie && x.kategorie === s.kategorie) || (s.angebot && x.angebot === s.angebot));
  return [...new Set([...vonHand, ...nah])].slice(0, 4);
}

/* Verweis auf die Leistung, die hinter dem Thema steht */
function AngebotHinweis({ angebot, className = "" }: { angebot: Offer; className?: string }) {
  return (
    <div className={`rounded-[18px] bg-signal-tint px-6 py-5 sm:px-7 ${className}`}>
      <h3 className="text-[1.1rem] leading-snug">Das setzen wir für Sie um</h3>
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
  const werkzeug = s.kategorie && WERKZEUG[s.kategorie];
  const weiter = [
    ...passendeSeiten(s).map((v) => ({ href: ohneSchraegstrich(seitenPfad(v)), name: v.kurz, text: firstSentence(v.einleitung) })),
    ...(werkzeug ? [werkzeug] : []),
  ];
  const erster = anker(s.abschnitte[0].ueberschrift);
  /* Verzeichnis: am Handy zugeklappt über dem Text, am Bildschirm links stehend */
  const verzeichnis = (
    <ol className="border-t border-ink/80">
      {[
        ...s.abschnitte.map((a) => ({ href: `#${anker(a.ueberschrift)}`, text: a.ueberschrift })),
        ...(s.checkliste ? [{ href: "#checkliste", text: s.checkliste.titel }] : []),
        { href: "#faq", text: "Häufige Fragen" },
      ].map((eintrag) => (
        <li key={eintrag.href} className="border-b border-rule">
          <a href={eintrag.href} className={verzeichnisLink}>
            <span className="transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none">
              {eintrag.text}
            </span>
          </a>
        </li>
      ))}
    </ol>
  );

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
            <a href={`#${erster}`} className={btnGhostLightLg}>
              {s.art === "ratgeber" ? "Zum Beitrag" : "Weiterlesen"}
            </a>
          </div>
        </PageHeader>

        {/* Text: links das Verzeichnis (bleibt beim Lesen stehen), rechts die Abschnitte */}
        <section aria-label={s.kurz} className="bg-white">
          <div className={container}>
            <div className="grid gap-x-16 gap-y-12 py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:py-24">
              <div className="lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:self-start lg:overflow-y-auto lg:[scrollbar-width:thin]">
                <details className="group/vz lg:hidden">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 border-y border-ink/80 py-2.5 text-[1.1rem] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    Auf dieser Seite
                    <span aria-hidden className="text-[1.4rem] leading-none text-signal-ink transition-transform duration-300 group-open/vz:rotate-45 motion-reduce:transition-none">
                      +
                    </span>
                  </summary>
                  <nav aria-label="Auf dieser Seite">{verzeichnis}</nav>
                </details>
                <nav aria-labelledby="verzeichnis-heading" className="hidden lg:block">
                  <h2 id="verzeichnis-heading" className="mb-4 text-[1.25rem] leading-snug">
                    Auf dieser Seite
                  </h2>
                  {verzeichnis}
                </nav>
                {angebot && <AngebotHinweis angebot={angebot} className="mt-8 hidden lg:block" />}
              </div>

              <article className="min-w-0 max-w-[37rem]">
                {/* Die Antwort zuerst: Wer nur sie braucht, ist hier fertig */}
                {s.antwort && (
                  <p className="mb-14 border-y border-ink/80 py-7 text-[1.2rem] font-medium leading-[1.55] text-ink sm:text-[1.3rem]">
                    {s.antwort}
                  </p>
                )}
                {s.abschnitte.map((a, i) => (
                  <section key={a.ueberschrift} aria-labelledby={anker(a.ueberschrift)} className={i > 0 ? "mt-14" : undefined}>
                    <h2
                      id={anker(a.ueberschrift)}
                      className="scroll-mt-6 text-[clamp(1.6rem,5.4vw,1.9rem)] leading-[1.12] sm:text-[2.15rem]"
                    >
                      {a.ueberschrift}
                    </h2>
                    {a.absaetze.map((p) => (
                      <p key={p.slice(0, 48)} className="mt-4 text-[17px] leading-[1.7] text-text">
                        {p}
                      </p>
                    ))}
                    {/* Neutrale Punkte statt Haken: Aufzählungen können auch Grenzen oder Risiken nennen */}
                    {a.punkte && a.punkte.length > 0 && (
                      <ul className="mt-5 grid gap-y-2.5 text-[17px] leading-[1.6] text-text">
                        {a.punkte.map((punkt) => (
                          <li key={punkt.slice(0, 48)} className="flex gap-3.5">
                            <span aria-hidden className="mt-[0.68em] h-[5px] w-[5px] flex-none rounded-full bg-signal-ink" />
                            {punkt}
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
                {s.checkliste && (
                  <section aria-labelledby="checkliste" className="mt-14 rounded-[18px] bg-fog px-6 py-7 sm:px-8 sm:py-9">
                    <h2 id="checkliste" className="scroll-mt-6 text-[clamp(1.4rem,5vw,1.65rem)] leading-[1.15]">
                      {s.checkliste.titel}
                    </h2>
                    <ul className="mt-5 grid gap-y-3 text-[17px] leading-[1.5] text-text">
                      {s.checkliste.punkte.map((punkt) => (
                        <li key={punkt} className="flex gap-3.5">
                          <span aria-hidden className="mt-[0.2em] h-[18px] w-[18px] flex-none rounded-[4px] border-2 border-ink/70 bg-white" />
                          {punkt}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                {s.quellen && s.quellen.length > 0 && (
                  <section aria-labelledby="quellen" className="mt-14">
                    <h2 id="quellen" className="text-[1.25rem] leading-snug">
                      Quellen
                    </h2>
                    <ul className="mt-3 grid gap-y-3 text-[15.5px] leading-relaxed text-muted">
                      {s.quellen.map((q) => (
                        <li key={q.url}>
                          <a href={q.url} target="_blank" rel="noopener" className={textLink}>
                            {q.titel}
                            <span className="sr-only"> (öffnet in neuem Tab)</span>
                          </a>
                          <br />
                          {q.herausgeber}, gelesen am {datum(q.abgerufen)}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                <p className="mt-12 border-t border-rule pt-5 text-[15px] leading-relaxed text-muted">
                  {s.art === "ratgeber" && (
                    <>
                      <Link href="/ueber" className={textLink}>
                        Redaktion QonteX
                      </Link>
                      , veröffentlicht am {datum(s.veroeffentlicht)}
                      {s.aktualisiert && s.aktualisiert !== s.veroeffentlicht ? `, überarbeitet am ${datum(s.aktualisiert)}` : ""}
                    </>
                  )}
                  {s.art !== "ratgeber" && <>Stand: {datum(s.aktualisiert ?? s.veroeffentlicht)}</>}
                </p>
                {angebot && <AngebotHinweis angebot={angebot} className="mt-8 lg:hidden" />}
              </article>
            </div>
          </div>
        </section>

        <Faq items={s.fragen.map((f) => ({ q: f.frage, a: f.antwort }))} title="Häufige Fragen" />

        {/* Weiterlesen: verwandte Seiten des Piloten, als Zeilen wie auf den Leistungsseiten */}
        {weiter.length > 0 && (
          <section aria-labelledby="verwandt-heading" className="on-dark border-t border-edge bg-night">
            <div className={`${container} py-16 lg:py-20`}>
              <h2 id="verwandt-heading" className="text-[1.6rem] text-white sm:text-[1.8rem]">
                Passt dazu
              </h2>
              <ul className="mt-8 border-t border-edge">
                {weiter.map((v) => (
                  <li
                    key={v.href}
                    className="group relative grid gap-x-10 gap-y-1 border-b border-edge py-5 transition-colors duration-300 hover:bg-night-2 md:grid-cols-[17rem_minmax(0,1fr)] md:items-baseline md:px-3"
                  >
                    <h3 className="text-[1.25rem] text-white">
                      <Link href={v.href} className={`group/link py-1 ${rowLink}`}>
                        <span className="inline-block transition-[transform,color] duration-300 group-hover/link:translate-x-1.5 group-hover/link:text-signal motion-reduce:transition-none">
                          {v.name}
                        </span>
                      </Link>
                    </h3>
                    <p className="text-[15.5px] leading-relaxed text-haze">{v.text}</p>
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
