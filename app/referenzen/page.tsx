import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import BrowserFrame from "@/components/BrowserFrame";
import Cta from "@/components/Cta";
import { btnGhostLightLg, btnSolidLg, container, textLink } from "@/components/ui";
import { PROJEKTE, REFERENZEN } from "@/lib/referenzen";
import { pageMeta } from "@/lib/seo";

/* Übersicht der echten Referenzen. Websites und Software-Projekte stehen in lib/referenzen.ts
   (auch von /bremen/, den Branchenseiten und den Landingpages benutzt). */

export const metadata: Metadata = pageMeta({
  title: "Referenzen: Software und Websites",
  description:
    "Software und Websites von QonteX: KI-Chatbot, Farbberatung, Packplatz und Finanz-Cockpit für Hairvenly, dazu vier Websites, alle online.",
  path: "/referenzen/",
});

export default function ReferenzenPage() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader
          crumbs={[{ label: "Referenzen" }]}
          title="Referenzen"
          intro="Software und Websites, die wir gebaut haben und die heute im Einsatz sind."
          note={{ hand: "Gibt's dafür Beispiele??", row: "4 Software-Projekte, 4 Websites", status: "live" }}
        >
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#software" className={btnSolidLg}>
              Software-Projekte
            </a>
            <a href="#websites" className={btnGhostLightLg}>
              Websites
            </a>
          </div>
        </PageHeader>

        <section id="software" aria-labelledby="projekte-heading" className="scroll-mt-24 bg-white">
          <div className={`${container} pt-20 lg:pt-28`}>
            <h2 id="projekte-heading" className="text-[clamp(1.7rem,5.6vw,2rem)] leading-[1.12] sm:text-[2.15rem]">
              Software-Projekte
            </h2>
            <ul className="mt-8 border-t border-ink/80">
              {PROJEKTE.map((p) => (
                <li
                  key={p.name}
                  className="grid gap-x-14 gap-y-6 border-b border-rule py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:py-14"
                >
                  <BrowserFrame src={p.image} address={p.address} />
                  <div>
                    <h3 className="text-[clamp(1.6rem,5vw,2rem)] leading-[1.12]">{p.name}</h3>
                    <p className="mt-2 text-[15.5px] font-medium text-signal-ink">{p.what}</p>
                    <p className="mt-4 max-w-[34rem] text-[17px] leading-relaxed text-muted">{p.text}</p>
                    <p className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[16px]">
                      <Link href={p.page} className={`inline-flex min-h-11 items-center ${textLink}`}>
                        Mehr zum Projekt
                      </Link>
                      {p.demo && (
                        <Link href={p.demo} className={`inline-flex min-h-11 items-center ${textLink}`}>
                          Live-Demo ausprobieren
                        </Link>
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="websites" aria-labelledby="websites-heading" className="scroll-mt-24 bg-white">
          <div className={`${container} py-20 lg:py-28`}>
            <h2 id="websites-heading" className="text-[clamp(1.7rem,5.6vw,2rem)] leading-[1.12] sm:text-[2.15rem]">
              Websites
            </h2>
            <ul className="mt-8 border-t border-ink/80">
              {REFERENZEN.map((r) => (
                <li
                  key={r.name}
                  id={r.id}
                  className="grid gap-x-14 gap-y-6 border-b border-rule py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:py-14"
                >
                  <BrowserFrame src={r.image} address={r.address} href={r.page ? undefined : r.url} />
                  <div>
                    <h3 className="text-[clamp(1.6rem,5vw,2rem)] leading-[1.12]">{r.name}</h3>
                    <p className="mt-2 text-[15.5px] font-medium text-signal-ink">{r.what}</p>
                    <p className="mt-4 max-w-[34rem] text-[17px] leading-relaxed text-muted">{r.text}</p>
                    <p className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[16px]">
                      {r.page && (
                        <Link href={r.page} className={`inline-flex min-h-11 items-center ${textLink}`}>
                          Mehr zum Projekt
                        </Link>
                      )}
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

        <Cta title="Ihr Projekt als nächste Referenz?" />
      </main>
      <Footer />
    </>
  );
}
