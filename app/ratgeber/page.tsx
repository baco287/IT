import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Cta from "@/components/Cta";
import BeitragZeilen from "@/components/BeitragZeilen";
import { btnSolidLg, container, textLink } from "@/components/ui";
import { CTA_LABEL } from "@/lib/company";
import { pageMeta } from "@/lib/seo";
import { KATEGORIEN, alleSeiten, beitraegeIn, bereiche, hatBereichsseite } from "@/lib/seiten";

/* Übersicht aller Seiten des SEO-Piloten: Ratgeber-Beiträge und Landingpages
   (inhalte/seiten/*.json). Anleitung: docs/SEO-PILOT.md */

export const metadata: Metadata = pageMeta({
  title: "Ratgeber: KI, Automatisierung und Websites",
  description:
    "Verständliche Antworten für Betriebe: Was ein KI-Agent kann, wo sich Automatisierung lohnt und worauf es bei Website, Chatbot und Terminbuchung ankommt.",
  path: "/ratgeber/",
});

export default function RatgeberPage() {
  const landingpages = alleSeiten().filter((s) => s.art === "landingpage");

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

        {/* Je Bereich links der Name, rechts die Beiträge. Ab drei Beiträgen hat ein Bereich eine eigene Seite. */}
        <div className="bg-white">
          <div className={`${container} py-16 lg:py-24`}>
            {bereiche().map((k, i) => (
              <section
                key={k}
                id={k}
                aria-labelledby={`${k}-heading`}
                className={`grid scroll-mt-24 gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)] ${i > 0 ? "mt-16 lg:mt-24" : ""}`}
              >
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <h2 id={`${k}-heading`} className="text-[clamp(1.7rem,5.6vw,2rem)] leading-[1.12] sm:text-[2.15rem]">
                    {KATEGORIEN[k]}
                  </h2>
                  {hatBereichsseite(k) && (
                    <p className="mt-3">
                      <Link href={`/ratgeber/${k}`} className={`inline-flex min-h-11 items-center text-[15.5px] ${textLink}`}>
                        Bereich {KATEGORIEN[k]}
                      </Link>
                    </p>
                  )}
                </div>
                <BeitragZeilen seiten={beitraegeIn(k)} schmal />
              </section>
            ))}
          </div>
        </div>

        {landingpages.length > 0 && (
          <section aria-labelledby="einsatz-heading" className="bg-white">
            <div className={`${container} border-t border-rule py-16 lg:py-24`}>
              <h2 id="einsatz-heading" className="text-[clamp(1.85rem,6vw,2.2rem)] sm:text-[2.5rem]">
                Für Ihre Branche und Ihr Vorhaben
              </h2>
              <div className="mt-8">
                <BeitragZeilen seiten={landingpages} />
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
