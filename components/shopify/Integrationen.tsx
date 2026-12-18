import { container } from "../ui";
import { INTEGRATIONEN } from "@/lib/shopify";

/**
 * „Ein Shop. Ein vernetztes System.“: mögliche Anbindungen als große Namen in Zeilen, je Gruppe
 * mit dem Hinweis, was dabei zu beachten ist (Tarif, Region, Einwilligung). Bewusst ohne Logos:
 * Die Namen stehen als Text, es sind keine Partnerschaften von QonteX.
 */
export default function Integrationen() {
  return (
    <section data-dunkel aria-labelledby="sf-int-titel" className="on-dark relative">
      <div className={`${container} pb-24 lg:pb-36`}>
        <h2 id="sf-int-titel" className="gross-titel">
          Ein Shop. Ein vernetztes System.
        </h2>
        <p className="mt-6 max-w-[38rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.16rem]">
          Diese Programme lassen sich mit einem Shopify-Shop verbinden. Was bei Ihrem Tarif und Ihren
          Systemen möglich ist, prüfen wir vor dem Angebot.
        </p>

        <div data-licht className="licht mit-linie mt-12 lg:mt-16">
          <span aria-hidden className="licht-linie" />
          <ul>
            {INTEGRATIONEN.map((g) => (
              <li key={g.gruppe} data-zeile className="licht-zeile sf-int-zeile">
                <h3>{g.gruppe}</h3>
                <p className="sf-int-namen" translate="no">
                  {g.namen.map((n) => (
                    <span key={n}>{n}</span>
                  ))}
                </p>
                <p className="sf-int-hinweis">{g.hinweis}</p>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 max-w-[46rem] text-[14.5px] leading-relaxed text-haze">
          Die genannten Anbieter sind mögliche Anbindungen, keine Partner von QonteX. Alle Marken
          gehören ihren Inhabern. Stand der Angaben: Dezember 2026.
        </p>
      </div>
    </section>
  );
}
