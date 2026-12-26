import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Cta from "@/components/Cta";
import { SplitSection, btnSolidLg, container, rowLink, textLink } from "@/components/ui";
import { CTA_LABEL } from "@/lib/company";
import { BRANCHEN } from "@/lib/branchen";
import { pageMeta } from "@/lib/seo";
import { BA_NAME, BA_PFAD } from "@/lib/business-ai";

/* Übersicht der Branchen. Nur Branchen mit eigener, konkreter Seite (lib/branchen.ts). */

export const metadata: Metadata = pageMeta({
  title: "Branchen: KI und Software für Ihren Betrieb",
  description:
    "Handwerk, Kfz und Reifenservice, Online-Shops: Was KI, Automatisierung und eigene Software im Alltag dieser Betriebe ändern und wovon wir abraten.",
  path: "/branchen/",
});

/* Aufgaben, die in vielen Branchen gleich sind, mit der passenden Seite */
const ANDERE = [
  { wer: "Praxen und Therapie", was: "Anrufe annehmen und Termine vergeben", href: "/loesungen/telefon-ki" },
  { wer: "Friseure und Kosmetik", was: "Termine per WhatsApp buchen, erinnern, umbuchen", href: "/terminbuchung-whatsapp-friseur" },
  { wer: "Gastronomie", was: "Reservierungen und Fragen per WhatsApp", href: "/loesungen/whatsapp-automatisierung" },
  { wer: "Agenturen und Beratung", was: "Anfragen im CRM erfassen und nachfassen", href: "/loesungen/crm-automatisierung" },
  { wer: "Immobilien und Verwaltung", was: "Anliegen von Mietern sortieren und zuordnen", href: "/loesungen/ki-agenten" },
  { wer: "Produktion und Großhandel", was: "Bestellungen und Lieferscheine auslesen", href: "/leistungen/ki-entwicklung" },
];

export default function BranchenPage() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader
          title="Jede Branche hat ihre eigenen Zettel."
          intro="Die Technik ist oft dieselbe, der Alltag nicht. Für diese Branchen beschreiben wir genau, was sich lohnt, was wir schon gebaut haben und wovon wir abraten."
          crumbs={[{ label: "Branchen" }]}
          note={{ hand: "Kennen die sich bei uns aus??", row: "Erstgespräch mit QonteX", status: "Termin" }}
        >
          <div className="mt-9">
            <Link href="/kontakt" className={`${btnSolidLg} w-full sm:w-auto`}>
              {CTA_LABEL}
            </Link>
          </div>
        </PageHeader>

        <section aria-label="Branchen mit eigener Seite" className="bg-white">
          <div className={`${container} py-16 lg:py-24`}>
            <ul className="border-t border-ink/80">
              {BRANCHEN.map((b) => (
                <li key={b.slug} className="border-b border-rule">
                  <div className="relative -mx-4 grid gap-x-12 gap-y-4 rounded-[18px] px-4 py-8 transition-colors hover:bg-fog lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] lg:items-start lg:py-10">
                    <div>
                      <h2 className="text-[1.65rem] leading-[1.15] sm:text-[1.9rem]">
                        <Link href={`/branchen/${b.slug}`} className={`group/link ${rowLink}`}>
                          <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1.5 motion-reduce:transition-none">
                            {b.name}
                          </span>
                        </Link>
                      </h2>
                      <p className="mt-2.5 max-w-[30rem] text-[17px] leading-relaxed text-muted">{b.short}</p>
                    </div>
                    <ul className="grid gap-y-1.5 text-[15.5px] leading-snug text-text lg:pt-2">
                      {b.loesungen.slice(0, 4).map((l) => (
                        <li key={l.title} className="flex gap-3">
                          <span aria-hidden className="mt-[0.55em] h-1 w-1 flex-none rounded-full bg-signal-ink" />
                          {l.title}
                        </li>
                      ))}
                    </ul>
                    <span aria-hidden className="text-[15px] font-semibold text-signal-ink underline decoration-signal-ink/35 decoration-2 underline-offset-[5px] lg:pt-2">
                      Zur Branche
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SplitSection
          tone="fog"
          headingId="andere-heading"
          title="Ihre Branche ist nicht dabei?"
          text="Dann gibt es nur noch keine eigene Seite. Diese Aufgaben kennen wir aus vielen Betrieben."
        >
          <ul className="border-t border-ink/80">
            {ANDERE.map((a) => (
              <li key={a.wer} className="grid gap-x-8 gap-y-1 border-b border-rule py-5 sm:grid-cols-[15rem_minmax(0,1fr)] sm:items-baseline">
                <h3 className="text-[1.2rem] leading-snug">{a.wer}</h3>
                <p className="text-[16.5px] leading-relaxed">
                  <Link href={a.href} className={textLink}>
                    {a.was}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[40rem] text-[16.5px] leading-relaxed text-muted">
            Für Betriebe mit Terminen und vielen Anfragen gibt es Website, Kalender, WhatsApp-Agent und Telefonassistent auch als ein
            System:{" "}
            <Link href={BA_PFAD} className={textLink}>
              {BA_NAME}
            </Link>
            .
          </p>
        </SplitSection>

        <Cta title="Sprechen wir über Ihren Betrieb." />
      </main>
      <Footer />
    </>
  );
}
