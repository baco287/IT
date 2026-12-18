import Image from "next/image";
import Link from "next/link";
import { btnSolidLg, container } from "../ui";
import portrait from "@/public/images/sezer-karakus.webp";

/**
 * Wer dahintersteht: der einzige helle Abschnitt der Startseite, im Studiolicht von „Über QonteX“.
 * Bewusst ohne „1 Ansprechpartner“ (Sezer, 18.12.2026: wirkt, als mache einer alles).
 * „Drei Unternehmer“ und „über 100 Projekte“ sind Sezers Angabe (Markenfilm, 13.12.2026).
 */
const ZAHLEN = [
  { zahl: "3", wort: "Unternehmer", text: "Sie kennen den Alltag im eigenen Betrieb, nicht nur aus der Theorie." },
  { zahl: "100+", wort: "Projekte", text: "So viel praktische Erfahrung steckt in QonteX." },
];

export default function WerDahinter() {
  return (
    <section data-lauf aria-labelledby="wer-heading" className="wer studio relative z-[1] overflow-clip">
      <div className={`${container} grid gap-x-16 pt-20 lg:min-h-[min(100svh,60rem)] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.7fr)] lg:pt-28`}>
        <div className="lg:pb-24">
          <h2 id="wer-heading" className="text-[clamp(2.5rem,11.4vw,3.5rem)] font-[650] leading-[0.98] tracking-[-0.04em] text-ink lg:text-[clamp(3.2rem,5.4vw,5.2rem)]">
            Wer dahintersteht
          </h2>
          <dl className="mt-10 lg:mt-14">
            {ZAHLEN.map((z) => (
              <div key={z.wort} className="wer-zeile">
                <dt className="flex items-baseline gap-x-4 lg:gap-x-6">
                  <span className="wide tnum text-[clamp(3.6rem,17vw,5rem)] font-[750] leading-[0.86] tracking-[-0.055em] text-ink lg:text-[clamp(4.2rem,7.2vw,7rem)]">
                    {z.zahl}
                  </span>
                  <span className="text-[clamp(1.3rem,5.6vw,1.6rem)] font-semibold tracking-[-0.02em] text-ink lg:text-[clamp(1.5rem,2.1vw,2rem)]">
                    {z.wort}
                  </span>
                </dt>
                <dd className="mt-3 max-w-[26rem] text-[17px] leading-relaxed text-[#3a4557]">{z.text}</dd>
              </div>
            ))}
            {/* Einsatzgebiet: Sezers Angabe vom 18.12.2026 */}
            <div className="wer-zeile">
              <dt className="text-[clamp(1.3rem,5.6vw,1.6rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink lg:text-[clamp(1.5rem,2.1vw,2rem)]">
                <span className="block text-[clamp(2.2rem,10.4vw,3rem)] font-[700] leading-[1] tracking-[-0.045em] lg:text-[clamp(2.6rem,4.2vw,3.8rem)]">
                  Deutschlandweit
                </span>
                und in Österreich
              </dt>
              <dd className="mt-3 max-w-[26rem] text-[17px] leading-relaxed text-[#3a4557]">
                Wo Ihr Betrieb sitzt, ist egal. Besprochen wird alles am Telefon oder per Video.
              </dd>
            </div>
          </dl>
          <Link href="/ueber" className={`${btnSolidLg} mt-9 w-full sm:w-auto`}>
            Mehr über QonteX
          </Link>
        </div>
        <div className="wer-person relative flex items-end justify-center">
          <Image
            src={portrait}
            alt="Sezer Karakus"
            sizes="(min-width: 1024px) 470px, 300px"
            className="relative block h-auto w-[72vw] max-w-[300px] lg:w-[min(33vw,470px)] lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
