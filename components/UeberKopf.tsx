import Image from "next/image";
import Link from "next/link";
import { btnSolidLg, container } from "./ui";
import { CTA_LABEL } from "@/lib/company";
import portrait from "@/public/images/sezer-karakus.webp";

/**
 * Kopf von „Über QonteX“ (Sezers Wahl „Fassung C“, 15.12.2026): wer dahintersteht. Sezer vor dem
 * großen Schriftzug in ruhigem Studiolicht, links die Aussage, rechts die Leistungen und sein Name.
 * Die Navigation liegt durchsichtig darüber (Navbar.tsx).
 */
const LEISTUNGEN = [
  { label: "Websites und Online-Shops", href: "/leistungen/webentwicklung" },
  { label: "Online-Termine", href: "/loesungen/termin-buchungssysteme" },
  { label: "KI für WhatsApp und Telefon", href: "/leistungen/ki-entwicklung" },
  { label: "Automatisierung", href: "/leistungen/prozessautomatisierung" },
  { label: "Eigene Software", href: "/leistungen/softwareentwicklung" },
];

export default function UeberKopf() {
  return (
    <section
      aria-labelledby="ueber-heading"
      className="studio relative isolate -mt-[73px] overflow-clip lg:h-[min(100svh,64rem)] lg:min-h-[43rem]"
    >
      {/* Schriftzug hinter der Person – der Name steht schon im Menü und in den Überschriften */}
      <p
        aria-hidden
        translate="no"
        className="studio-wort wide flex select-none justify-center overflow-hidden whitespace-nowrap pt-[92px] font-bold leading-[1.02] tracking-[-0.05em] text-ink lg:absolute lg:inset-x-0 lg:top-0"
      >
        {[..."QonteX"].map((z, i) => (
          <span key={i} className="block" style={{ animationDelay: `${i * 55}ms` }}>
            {z}
          </span>
        ))}
      </p>

      <Image
        src={portrait}
        alt="Sezer Karakus"
        priority
        sizes="(min-width: 1024px) 480px, 330px"
        className="studio-person relative z-[1] mx-auto -mt-[11vw] block h-auto w-[78vw] max-w-[330px] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[min(70%,41rem)] lg:w-auto lg:max-w-none lg:-translate-x-1/2"
      />

      <div
        className={`${container} relative z-[2] grid gap-9 pb-12 pt-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:grid-cols-[min(22.5rem,27vw)_min(20rem,24vw)] lg:items-end lg:justify-between lg:pb-16 lg:pt-0`}
      >
        <div className="kopf-ein">
          <h1 id="ueber-heading" className="text-[clamp(1.8rem,7.6vw,2.1rem)] font-[650] leading-[1.1] tracking-[-0.025em] text-ink lg:text-[clamp(1.55rem,2.2vw,1.95rem)]">
            Websites, KI und Software für Betriebe in Bremen und Umgebung.
          </h1>
          <p className="mt-4 max-w-[21.5rem] text-[17px] leading-relaxed text-[#3a4557]">
            Das erste Gespräch ist kostenlos. Der Preis steht fest, bevor es losgeht.
          </p>
          <Link href="/kontakt" className={`${btnSolidLg} mt-6 w-full sm:w-auto`}>
            {CTA_LABEL}
          </Link>
        </div>
        <div className="flex flex-col gap-5">
          <ul className="border-t border-ink/30">
            {LEISTUNGEN.map((l) => (
              <li key={l.href} className="border-b border-ink/30">
                <Link
                  href={l.href}
                  className="flex min-h-11 items-center text-[17px] font-semibold text-ink transition-[padding] duration-300 hover:pl-2.5 motion-reduce:transition-none"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="order-first text-[15px] leading-snug text-[#3a4557] lg:order-none">
            <span className="block text-[17px] font-bold text-ink">Sezer Karakus</span>
            Ihr Ansprechpartner, vom ersten Gespräch bis zum laufenden System
          </p>
        </div>
      </div>
    </section>
  );
}
