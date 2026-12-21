import { container } from "../ui";
import { BA_PROBLEME } from "@/lib/business-ai";

/**
 * Was heute liegen bleibt: sechs Zeilen, je „so läuft es heute“ und „mit Business AI“. Das Licht
 * der Seite läuft an der Linie entlang, was es erreicht, wird hell (start.css „Das Licht“).
 */
export default function Probleme() {
  return (
    <section data-dunkel aria-labelledby="ba-probleme-titel" className="on-dark relative">
      <div className={`${container} py-24 lg:pb-36 lg:pt-32`}>
        <h2 id="ba-probleme-titel" className="gross-titel max-w-[58rem]">
          {BA_PROBLEME.titel}
        </h2>

        <div data-licht className="licht mit-linie mt-14 lg:mt-20">
          <span aria-hidden className="licht-linie" />
          <ol>
            {BA_PROBLEME.zeilen.map((z) => (
              <li key={z.titel} data-zeile className="licht-zeile ba-problem">
                <h3 className="zeilen-titel">{z.titel}</h3>
                <dl className="contents">
                  <div>
                    <dt className="text-[14.5px] text-haze">{BA_PROBLEME.spalten.heute}</dt>
                    <dd className="mt-1.5 text-[17px] leading-relaxed text-mist">{z.heute}</dd>
                  </div>
                  <div>
                    <dt className="text-[14.5px] text-haze">{BA_PROBLEME.spalten.neu}</dt>
                    <dd className="mt-1.5 text-[17px] font-semibold leading-snug text-signal">{z.neu}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
