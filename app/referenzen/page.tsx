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
import greenfix from "@/public/images/referenzen/greenfix-desktop.webp";
import kfz from "@/public/images/referenzen/kfz-zulassungsprofis-desktop.webp";

/* Übersicht der echten Referenzen. Nur Seiten aufnehmen, die von QonteX stammen und online sind.
   `id` ist das Sprungziel für die Schaufenster der Startseite (/referenzen/#id). */

export const metadata: Metadata = pageMeta({
  title: "Referenzen: Websites von QonteX",
  description:
    "Websites von QonteX, alle online: Hairvenly, Reifencenter Bremen, Greenfix Service und KFZ-Zulassungsprofis.",
  path: "/referenzen/",
});

type Ref = {
  id: string;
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
    id: "hairvenly",
    name: "Hairvenly",
    what: "Website mit Online-Shop · Echthaar Extensions, Bremen",
    text: "Shop mit Farbauswahl aus echten Fotos, Methoden-Finder, Aktionen mit Countdown und Beratung per WhatsApp.",
    image: hairvenly,
    address: "hairvenly.de",
    url: "https://hairvenly.de/",
    page: "/referenzen/hairvenly/",
  },
  {
    id: "reifencenter",
    name: "Reifencenter Bremen",
    what: "Website · Reifenservice an zwei Standorten, Bremen",
    text: "Leistungen, Preisliste mit Preisrechner, beide Standorte mit Zeiten und Terminanfrage per WhatsApp.",
    image: reifencenter,
    address: "reifencenterbremen.de",
    url: "https://www.reifencenterbremen.de/",
  },
  {
    id: "greenfix",
    name: "Greenfix Service",
    what: "Website · iPhone-, MacBook- und iPad-Reparatur, Bremen",
    text: "Reparatur auswählen, Gerät einschicken oder vorbeikommen, dazu der Verkauf von Geräten und Telefon mit einem Tipp.",
    image: greenfix,
    address: "greenfix-service.de",
    url: "https://greenfix-service.de/",
  },
  {
    id: "kfz-zulassungsprofis",
    name: "KFZ-Zulassungsprofis",
    what: "Website und Automatisierung · Zulassungsdienst online",
    text: "Leistung auswählen, Festpreis sehen und den Auftrag direkt online starten. Betreuung per WhatsApp, E-Mail und Telefon.",
    image: kfz,
    address: "kfz-zulassungsprofis.de",
    url: "https://kfz-zulassungsprofis.de/",
  },
];

export default function ReferenzenPage() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader
          crumbs={[{ label: "Referenzen" }]}
          title="Referenzen"
          intro="Websites, die wir gebaut haben und die heute online sind."
          note={{ hand: "Gibt's dafür Beispiele??", row: "Vier Betriebe, alle online", status: "live" }}
        />

        <section aria-label="Referenzen" className="bg-white">
          <div className={`${container} py-20 lg:py-28`}>
            <ul className="border-t border-ink/80">
              {REFERENZEN.map((r) => (
                <li
                  key={r.name}
                  id={r.id}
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
