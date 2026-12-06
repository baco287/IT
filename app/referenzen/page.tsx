import type { Metadata } from "next";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import BrowserFrame from "@/components/BrowserFrame";
import Cta from "@/components/Cta";
import { btnGhostLightLg, btnSolidLg, container, textLink } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import hairvenly from "@/public/images/referenzen/hairvenly-desktop.webp";
import reifencenter from "@/public/images/referenz-reifencenter.webp";
import finanzCockpit from "@/public/images/projekte/finanz-cockpit/finanzen-desktop.webp";
import kiChatbot from "@/public/images/projekte/ki-chatbot/posteingang-desktop.webp";
import kiFarbberatung from "@/public/images/projekte/ki-farbberatung/ergebnis-desktop.webp";
import packplatz from "@/public/images/projekte/packplatz/packen-desktop.webp";
import greenfix from "@/public/images/referenzen/greenfix-desktop.webp";
import kfz from "@/public/images/referenzen/kfz-zulassungsprofis-desktop.webp";

/* Übersicht der echten Referenzen. Websites: nur Seiten, die von QonteX stammen und online sind
   (`id` ist das Sprungziel der Schaufenster auf der Startseite, /referenzen/#id).
   Software-Projekte: echte Projekte, gezeigt mit Beispieldaten (Hinweis auf der Projektseite). */

export const metadata: Metadata = pageMeta({
  title: "Referenzen: Software und Websites",
  description:
    "Software und Websites von QonteX: KI-Chatbot, Farbberatung, Packplatz und Finanz-Cockpit für Hairvenly, dazu vier Websites, alle online.",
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
    what: "Website und automatisiertes Kalendersystem · Reifenservice, Bremen",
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

type Projekt = { name: string; what: string; text: string; image: StaticImageData; address: string; page: string; demo?: string };

const PROJEKTE: Projekt[] = [
  {
    name: "KI-Chatbot für Instagram und WhatsApp",
    what: "Software · für Hairvenly, gezeigt mit Beispieldaten",
    text: "Beantwortet Kundenfragen in Sekunden, empfiehlt Produkte, findet Bestellungen und bucht Termine. Heikle Fälle landen mit fertigem Entwurf beim Team.",
    image: kiChatbot,
    address: "Chat-Posteingang · Demo",
    page: "/referenzen/ki-chatbot/",
    demo: "/live-demo/chatbot/",
  },
  {
    name: "KI-Farbberatung per Foto",
    what: "Software · für Hairvenly, gezeigt mit Beispieldaten",
    text: "Kundinnen laden ein Foto hoch, die KI erkennt Helligkeit, Unterton und Farbverlauf und empfiehlt die passenden Extensions. Lernt aus den Korrekturen von Friseurinnen.",
    image: kiFarbberatung,
    address: "Farbberatung im Shop · Demo",
    page: "/referenzen/ki-farbberatung/",
    demo: "/live-demo/farbberatung/",
  },
  {
    name: "Packplatz mit Scanner",
    what: "Software · für Hairvenly, gezeigt mit Beispieldaten",
    text: "Jeder Artikel wird vor dem Versand gegen die Shopify-Bestellung gescannt. Falsche Ware fällt am Tisch auf, jedes Paket bekommt ein Beweisfoto.",
    image: packplatz,
    address: "Packplatz · Demo",
    page: "/referenzen/packplatz/",
    demo: "/live-demo/packplatz/",
  },
  {
    name: "Finanz-Cockpit mit Liquiditätsvorschau",
    what: "Software · für Hairvenly, gezeigt mit Beispieldaten",
    text: "Kontostand der nächsten Monate mit allen Zahlungen und Steuerterminen, Umsatzsteuer Monat für Monat, Steuer-Hochrechnung und Gesundheits-Check.",
    image: finanzCockpit,
    address: "Finanz-Cockpit · Demo",
    page: "/referenzen/finanz-cockpit/",
    demo: "/live-demo/liquiditaet/",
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
