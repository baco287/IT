import Image from "next/image";
import Link from "next/link";
import XObjekt from "./XObjekt";
import { container } from "../ui";
import { CTA_LABEL } from "@/lib/company";
import kopf from "@/public/images/sezer-karakus-kopf.webp";

/**
 * Anfang der Startseite (Sezers Wahl „Fassung D“, 15.12.2026): ein einziges Objekt, das X der
 * Wortmarke aus Metall. Daneben, was QonteX macht, und wer dahintersteht; unten alle
 * Leistungen. Die Navigation liegt durchsichtig darüber (`data-dunkel`, Navbar.tsx).
 */
const LEISTUNGEN = [
  { label: "Websites", href: "/leistungen/webentwicklung" },
  { label: "Online-Shops", href: "/leistungen/webentwicklung" },
  { label: "Online-Termine", href: "/loesungen/termin-buchungssysteme" },
  { label: "KI für WhatsApp und Telefon", href: "/loesungen/ki-agenten" },
  { label: "Automatisierung", href: "/leistungen/prozessautomatisierung" },
  { label: "Eigene Software", href: "/leistungen/softwareentwicklung" },
];

export default function Startkopf() {
  return (
    <section
      data-dunkel
      aria-labelledby="hero-heading"
      className="startkopf on-dark relative isolate -mt-[73px] flex flex-col text-white lg:min-h-[min(100svh,64rem)]"
    >
      <XObjekt />

      <div className={`${container} relative z-[4] flex flex-1 items-center pb-10 lg:pb-12 lg:pt-[84px]`}>
        <div className="kopf-ein w-full lg:w-[min(35rem,46vw)]">
          <h1
            id="hero-heading"
            className="text-[clamp(2.6rem,12.4vw,3.5rem)] font-[650] leading-[0.98] tracking-[-0.04em] text-white lg:text-[clamp(3rem,min(5.3vw,9.2svh),4.9rem)]"
          >
            Klare Systeme für Ihren Betrieb.
          </h1>
          <p className="mt-5 max-w-[27rem] text-[1.08rem] leading-[1.55] text-mist lg:mt-6 lg:max-w-[31rem] lg:text-[1.18rem]">
            Wir bauen Websites, KI-Assistenten und Software für Betriebe in Bremen, ganz
            Deutschland und Österreich. Mit der Erfahrung von drei Unternehmern und über 100 Projekten.
          </p>
          <div className="mt-7 flex flex-col gap-x-5 gap-y-3 sm:flex-row sm:items-center lg:mt-8">
            <Link
              href="/kontakt"
              className="btn-fx fx-solid inline-flex min-h-14 w-full flex-none items-center justify-center rounded-[10px] bg-white px-7 py-3.5 text-[16.5px] font-semibold text-night sm:w-auto"
            >
              {CTA_LABEL}
            </Link>
            <Link
              href="/loesungen"
              className="btn-fx fx-ghost-dark inline-flex min-h-14 w-full flex-none items-center justify-center rounded-[10px] border border-white/30 px-7 py-3.5 text-[16.5px] font-semibold text-white hover:border-white hover:text-night sm:w-auto"
            >
              Lösungen entdecken
            </Link>
          </div>
          <p className="mt-4 text-[15px] leading-snug text-haze">
            Das erste Gespräch ist kostenlos, der Preis steht vor dem Start fest.
          </p>
          <Link href="/ueber" className="group mt-7 flex w-fit items-center gap-4 rounded-[10px] text-[15px] leading-snug text-haze lg:mt-8">
            <Image src={kopf} alt="" sizes="60px" className="h-[60px] w-[60px] flex-none rounded-full object-cover" />
            <span>
              <span className="block text-[17px] font-semibold text-white underline decoration-transparent decoration-2 underline-offset-4 transition-[text-decoration-color] duration-300 group-hover:decoration-signal">
                Sezer Karakus
              </span>
              Wer hinter QonteX steht
            </span>
          </Link>
        </div>
      </div>

      <nav aria-label="Leistungen im Überblick" className="glas-leiste relative z-[4] border-t border-white/15">
        <ul
          className={`${container} grid grid-cols-2 gap-x-5 py-4 text-[16px] font-medium leading-snug lg:flex lg:h-[90px] lg:items-center lg:justify-between lg:py-0`}
        >
          {LEISTUNGEN.map((l) => (
            <li key={l.label}>
              <Link href={l.href} className="nav-fx relative -mx-2 inline-flex min-h-11 items-center px-2 py-1 text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
