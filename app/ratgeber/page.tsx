import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Cta from "@/components/Cta";
import { btnSolidLg, container, rowLink } from "@/components/ui";
import { CTA_LABEL } from "@/lib/company";
import { pageMeta } from "@/lib/seo";
import { alleSeiten, seitenPfad, type Seite } from "@/lib/seiten";

/* Übersicht aller Seiten des SEO-Piloten: Ratgeber-Beiträge und Landingpages
   (inhalte/seiten/*.json). Anleitung: docs/SEO-PILOT.md */

export const metadata: Metadata = pageMeta({
  title: "Ratgeber: KI, Automatisierung und Websites",
  description:
    "Verständliche Antworten für Betriebe: Was ein KI-Agent kann, wo sich Automatisierung lohnt und worauf es bei Website, Chatbot und Terminbuchung ankommt.",
  path: "/ratgeber/",
});

const datum = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });

/* Große, ganz anklickbare Zeilen wie auf den Übersichten der Leistungen und Lösungen */
function Zeilen({ seiten, hinweis, mitDatum = false }: { seiten: Seite[]; hinweis: string; mitDatum?: boolean }) {
  return (
    <ul className="border-t border-ink/80">
      {seiten.map((s) => (
        <li key={s.slug} className="border-b border-rule">
          <div className="relative -mx-4 grid gap-x-12 gap-y-3 rounded-[18px] px-4 py-7 transition-colors hover:bg-fog lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] lg:items-start lg:py-9">
            <div>
              <h3 className="text-[1.5rem] leading-[1.15] sm:text-[1.75rem]">
                <Link href={seitenPfad(s).replace(/\/$/, "")} className={`group/link ${rowLink}`}>
                  <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1.5 motion-reduce:transition-none">
                    {s.titel}
                  </span>
                </Link>
              </h3>
              {mitDatum && <p className="tnum mt-2 text-[14.5px] text-muted">{datum(s.aktualisiert ?? s.veroeffentlicht)}</p>}
            </div>
            <p className="max-w-[34rem] text-[17px] leading-relaxed text-muted lg:pt-1">{s.einleitung}</p>
            <span aria-hidden className="text-[15px] font-semibold text-signal-ink underline decoration-signal-ink/35 decoration-2 underline-offset-[5px] lg:pt-1.5">
              {hinweis}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function RatgeberPage() {
  const seiten = alleSeiten();
  const ratgeber = seiten.filter((s) => s.art === "ratgeber");
  const landingpages = seiten.filter((s) => s.art === "landingpage");

  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader
          title="Ratgeber: KI, Automatisierung und Websites im Betrieb"
          intro="Was uns Betriebe vor einem Projekt fragen, beantworten wir hier in Ruhe: ohne Fachsprache, mit Beispielen aus dem Alltag."
          crumbs={[{ label: "Ratgeber" }]}
          note={{ hand: "Was ist eigentlich ein KI-Agent??", row: "Nachgelesen im Ratgeber", status: "geklärt" }}
        >
          <div className="mt-9">
            <Link href="/kontakt" className={`${btnSolidLg} w-full sm:w-auto`}>
              {CTA_LABEL}
            </Link>
          </div>
        </PageHeader>

        {ratgeber.length > 0 && (
          <section aria-labelledby="beitraege-heading" className="bg-white">
            <div className={`${container} py-16 lg:py-24`}>
              <h2 id="beitraege-heading" className="text-[clamp(1.85rem,6vw,2.2rem)] sm:text-[2.5rem]">
                Wissen für Ihren Betrieb
              </h2>
              <div className="mt-8">
                <Zeilen seiten={ratgeber} hinweis="Beitrag lesen" mitDatum />
              </div>
            </div>
          </section>
        )}

        {landingpages.length > 0 && (
          <section aria-labelledby="einsatz-heading" className="bg-white">
            <div className={`${container} border-t border-rule py-16 lg:py-24`}>
              <h2 id="einsatz-heading" className="text-[clamp(1.85rem,6vw,2.2rem)] sm:text-[2.5rem]">
                Für Ihre Branche und Ihr Vorhaben
              </h2>
              <div className="mt-8">
                <Zeilen seiten={landingpages} hinweis="Zur Seite" />
              </div>
            </div>
          </section>
        )}

        <Cta />
      </main>
      <Footer />
    </>
  );
}
