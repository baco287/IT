import { container } from "../ui";
import { BETREUUNG } from "@/lib/shopify";
import KonfigLink from "./KonfigLink";

/**
 * Der einzige helle Abschnitt der Seite, im Studiolicht von „Über QonteX“ (wie „Wer dahintersteht“
 * auf der Startseite). Keine Servicezeiten und keine Garantien: Die vereinbaren wir je Kunde.
 */
export default function Betreuung() {
  return (
    <section aria-labelledby="sf-betreuung-titel" className="sf-betreuung studio relative z-[1]">
      <div className={`${container} py-20 lg:py-28`}>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2
              id="sf-betreuung-titel"
              className="text-[clamp(2.3rem,10.4vw,3.2rem)] font-[650] leading-[0.98] tracking-[-0.04em] text-ink lg:text-[clamp(2.8rem,4.4vw,4.4rem)]"
            >
              Auch nach dem Launch sind wir an Ihrer Seite.
            </h2>
            <p className="mt-6 max-w-[28rem] text-[17px] leading-relaxed text-[#3a4557]">
              Ein Shop ist nie fertig. Wir bleiben dran, mit festen Ansprechpartnern, die Ihren Shop
              kennen. Den Umfang vereinbaren wir vorher mit Ihnen.
            </p>
            <KonfigLink
              vorauswahl={{ bedarf: "Einen bestehenden Shop optimieren", zusatz: ["Laufende Betreuung"] }}
              className="btn-fx fx-solid mt-8 inline-flex min-h-14 w-full items-center justify-center rounded-[10px] bg-night px-7 py-3.5 text-[16.5px] font-semibold text-white transition-colors duration-300 hover:text-night sm:w-auto"
            >
              Shopify-Betreuung anfragen
            </KonfigLink>
          </div>
          <ul className="sf-betreuung-liste">
            {BETREUUNG.map((b) => (
              <li key={b.titel}>
                <h3>{b.titel}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
