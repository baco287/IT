import Link from "next/link";
import { container } from "../ui";
import Buehne from "./Buehne";

/**
 * Anfang der Seite /shopify-agentur/: links, was QonteX für Shops macht, rechts der Beispiel-Shop
 * „Nordlicht“ auf Desktop und Handy mit Bestellungen, Auswertung und Automatisierung.
 * Kennzeichnung und grüne Wörter in der Überschrift sind eine Vorgabe des Auftrags für diese Seite
 * (sonst gilt auf qontex.de: kein Label über Überschriften, kein farbiges Wort).
 * „Shopify Partner“ steht hier bewusst nicht: siehe lib/shopify.ts.
 */
export default function Kopf() {
  return (
    <section
      data-dunkel
      aria-labelledby="sf-kopf-titel"
      className="sf-kopf on-dark relative isolate -mt-[73px] overflow-x-clip pt-[73px] text-white"
    >
      <div className={container}>
        <nav aria-label="Pfadnavigation" className="pt-4 text-[14px] text-haze">
          <ol className="flex flex-wrap items-center gap-x-2">
            <li>
              <Link href="/" className="sf-krume">
                Startseite
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden className="text-white/25">
                /
              </span>
              <Link href="/leistungen" className="sf-krume">
                Leistungen
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden className="text-white/25">
                /
              </span>
              <span aria-current="page" className="font-medium text-white">
                Shopify & E-Commerce
              </span>
            </li>
          </ol>
        </nav>

        <div className="grid items-center gap-x-12 gap-y-14 pb-16 pt-8 lg:min-h-[min(calc(100svh-130px),52rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] lg:pb-24 lg:pt-6">
          <div className="kopf-ein">
            <p className="sf-kennung">Shopify-Agentur · E-Commerce · KI & Automatisierung</p>
            <h1
              id="sf-kopf-titel"
              className="mt-5 text-[clamp(2.25rem,10.2vw,3.1rem)] font-[650] leading-[1.02] tracking-[-0.038em] text-white lg:text-[clamp(2.7rem,min(4.5vw,7.6svh),4.3rem)]"
            >
              {/* Feste Zeilen am Handy und am Computer (shopify.css, „sf-br“): Solange die Schrift lädt,
                  läuft die Ersatzschrift etwas anders und würde sonst anders umbrechen. Mit festen
                  Zeilen springt der Kopf beim Schriftwechsel nicht. Dazwischen bricht der Text frei um. */}
              Wir bauen <br className="sf-br-gross" />
              <span className="sf-gruen">
                Shopify-
                <br className="sf-br-handy" />
                Shops
              </span>
              , <br className="sf-br-gross" />
              die mit <br className="sf-br-handy" />
              Ihrem <br className="sf-br-gross" />
              Unternehmen <br className="sf-br-handy" />
              <br className="sf-br-gross" />
              <span className="sf-gruen">wachsen</span>.
            </h1>
            <p className="mt-6 max-w-[34rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.16rem]">
              Von der individuellen Shopify-Entwicklung bis zur vollautomatisierten
              E-Commerce-Infrastruktur. QonteX verbindet modernes Design, leistungsstarke Technologie
              und künstliche Intelligenz für Ihren digitalen Handel.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#konfigurator" className="sf-knopf btn-fx w-full sm:w-auto">
                Shopify-Projekt starten
              </a>
              <a href="#leistungen" className="glas-knopf min-h-14 w-full px-7 text-[16.5px] font-semibold sm:w-auto">
                Unsere Leistungen entdecken
              </a>
            </div>
            <p className="mt-6 max-w-[30rem] text-[15px] leading-snug text-haze">
              Für Unternehmen in ganz Deutschland und Österreich. Das erste Gespräch ist kostenlos.
            </p>
          </div>

          <Buehne />
        </div>
      </div>
    </section>
  );
}
