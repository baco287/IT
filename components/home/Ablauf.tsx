import { container } from "../ui";

/**
 * Ablauf als offene Tabelle: was passiert, was der Kunde danach hat und was es kostet. Das
 * Licht läuft beim Scrollen an der Linie entlang (start.css „Das Licht“). Aussagen wie in lib/faqs.ts
 * und inhalte/fakten.json: Erstgespräch kostenlos, Angebot mit festem Umfang vor dem Start.
 */
const SCHRITTE = [
  {
    titel: "Gespräch",
    was: "Sie erzählen, was im Betrieb aufhält. Telefonisch oder per Video.",
    haben: "Eine ehrliche Einschätzung, was sich lohnt und was nicht",
    kosten: "Kostenlos und unverbindlich",
  },
  {
    titel: "Angebot",
    was: "Wir sehen uns Ihre Abläufe und Programme an und schreiben auf, was wir bauen.",
    haben: "Ein Angebot mit festem Umfang und Zeitplan",
    kosten: "Der Preis steht fest, bevor es losgeht",
  },
  {
    titel: "Umsetzung",
    was: "Wir bauen, testen und führen das System bei Ihrem Team ein.",
    haben: "Ein laufendes System und eine Dokumentation in klarer Sprache",
    kosten: "Der vereinbarte Preis",
  },
  {
    titel: "Betrieb",
    was: "Wir betreuen das System und bauen aus, was sich bewährt.",
    haben: "Feste Ansprechpartner, die Ihren Betrieb kennen",
    kosten: "Nach Bedarf, vorher abgesprochen",
  },
];

export default function Ablauf() {
  return (
    <section id="so-arbeiten-wir" data-dunkel aria-labelledby="ablauf-heading" className="on-dark relative">
      <div className={`${container} py-24 lg:pb-40 lg:pt-32`}>
        <h2
          id="ablauf-heading"
          className="gross-titel max-w-[54rem]"
        >
          Sie wissen vorher, was es kostet.
        </h2>

        <div data-licht className="licht mit-linie mt-14 lg:mt-20">
          <span aria-hidden className="licht-linie" />
          <ol>
            {SCHRITTE.map((s) => (
              <li key={s.titel} data-zeile className="licht-zeile ablauf-zeile">
                <h3 className="zeilen-titel">{s.titel}</h3>
                <p className="text-[17px] leading-relaxed text-mist">{s.was}</p>
                <dl className="contents">
                  <div>
                    <dt className="text-[14.5px] text-haze">Das haben Sie danach</dt>
                    <dd className="mt-1 text-[17px] font-medium leading-snug text-white">{s.haben}</dd>
                  </div>
                  <div>
                    <dt className="text-[14.5px] text-haze">Das kostet es</dt>
                    <dd className="mt-1 text-[17px] font-semibold leading-snug text-signal">{s.kosten}</dd>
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
