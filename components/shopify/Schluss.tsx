import Link from "next/link";
import { container } from "../ui";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/company";
import bild from "@/public/images/qontex-x.webp";

/**
 * Ende der Seite: das X der Wortmarke wie am Ende der Startseite, davor die Glastafel mit den
 * Kontaktwegen. „Erstgespräch vereinbaren“ führt zum Anfrageformular auf /kontakt/ (ein
 * Buchungssystem mit Kalender gibt es bei QonteX nicht), „Projekt konfigurieren“ zum Konfigurator.
 */
const WEGE = [
  { art: "Anrufen", wert: PHONE_DISPLAY, href: PHONE_HREF },
  { art: "WhatsApp", wert: "Nachricht schreiben", href: WHATSAPP_HREF, neu: true },
  { art: "E-Mail", wert: EMAIL, href: `mailto:${EMAIL}` },
];

export default function Schluss() {
  return (
    <section data-dunkel data-lauf aria-labelledby="sf-schluss-titel" className="schluss on-dark relative isolate overflow-clip">
      {/* eslint-disable-next-line @next/next/no-img-element -- schmückendes Bild, erst am Seitenende geladen */}
      <img src={bild.src} width={bild.width} height={bild.height} alt="" loading="lazy" decoding="async" className="schluss-x" />
      <div className={`${container} grid items-end gap-12 py-24 lg:min-h-[min(100svh,60rem)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16 lg:py-28`}>
        <div>
          <h2
            id="sf-schluss-titel"
            className="text-[clamp(2.4rem,11vw,3.4rem)] font-[650] leading-[0.98] tracking-[-0.042em] text-white lg:text-[clamp(3.2rem,5.6vw,5.6rem)]"
          >
            Bereit für die nächste Generation Ihres Onlineshops?
          </h2>
          <p className="mt-6 max-w-[34rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.2rem]">
            Ob neuer Shopify-Shop, Optimierung oder vollständige Automatisierung – gemeinsam
            entwickeln wir eine Lösung, die zu Ihrem Unternehmen passt.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/kontakt/#kontakt" className="sf-knopf btn-fx w-full sm:w-auto">
              Kostenloses Erstgespräch vereinbaren
            </Link>
            <a href="#konfigurator" className="glas-knopf min-h-14 w-full px-7 text-[16.5px] font-semibold sm:w-auto">
              Projekt konfigurieren
            </a>
          </div>
        </div>
        <ul className="glas-tafel">
          {WEGE.map((w) => (
            <li key={w.art}>
              <a href={w.href} {...(w.neu ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="glas-zeile">
                <span className="text-[15px] text-mist">{w.art}</span>
                <span className="text-[clamp(1.15rem,5vw,1.35rem)] font-semibold tracking-[-0.015em] text-white">{w.wert}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
