import type { Metadata } from "next";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import BrowserFrame from "@/components/BrowserFrame";
import Cta from "@/components/Cta";
import { container, textLink } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import hairvenly from "@/public/images/referenzen/hairvenly-desktop.webp";
import reifencenter from "@/public/images/referenz-reifencenter.webp";

/* Übersicht der echten Referenzen. Nur Kunden aufnehmen, deren Website von QonteX stammt. */

export const metadata: Metadata = pageMeta({
  title: "Referenzen: Websites von QonteX",
  description:
    "Websites, die QonteX für Kunden gebaut hat: der Online-Shop von Hairvenly und die Website des Reifencenters Bremen.",
  path: "/referenzen/",
});

type Ref = {
  name: string;
  what: string;
  text: string;
  image: StaticImageData;
  address: string;
  url: string;
  /** eigene Landingpage auf qontex.de */
  page?: string;
};

const REFERENZEN: Ref[] = [
  {
    name: "Hairvenly",
    what: "Website mit Online-Shop · Echthaar Extensions, Bremen",
    text: "Shop mit Farbauswahl aus echten Fotos, Methoden-Finder, Aktionen mit Countdown und Beratung per WhatsApp.",
    image: hairvenly,
    address: "hairvenly.de",
    url: "https://hairvenly.de/",
    page: "/referenzen/hairvenly/",
  },
  {
    name: "Reifencenter Bremen",
    what: "Website · Reifenservice an zwei Standorten, Bremen",
    text: "Leistungen, Preisliste mit Preisrechner, beide Standorte mit Zeiten und Terminanfrage per WhatsApp.",
    image: reifencenter,
    address: "reifencenterbremen.de",
    url: "https://www.reifencenterbremen.de/",
  },
];

export default function ReferenzenPage() {
  return (
    <>
      <Navbar />
      <main id="inhalt">
        <PageHeader
          crumbs={[{ label: "Referenzen" }]}
          title="Referenzen"
          intro="Websites, die wir für Kunden gebaut haben und die heute online sind."
        />

        <section aria-label="Referenzen" className="bg-white">
          <div className={`${container} py-20 lg:py-28`}>
            <ul className="border-t border-ink/80">
              {REFERENZEN.map((r) => (
                <li
                  key={r.name}
                  className="grid gap-x-14 gap-y-6 border-b border-rule py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:py-14"
                >
                  <BrowserFrame src={r.image} address={r.address} href={r.page ? undefined : r.url} />
                  <div>
                    <h2 className="text-[clamp(1.6rem,5vw,2rem)] leading-[1.12]">{r.name}</h2>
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

        <Cta title="Ihre Website als nächste Referenz?" />
      </main>
      <Footer />
    </>
  );
}
