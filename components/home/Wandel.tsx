import { Fragment, type CSSProperties } from "react";
import { container } from "../ui";

/**
 * Motto der Marke als Weg des Lichts: links Zettel und Excel-Listen, in der Mitte die Linie,
 * rechts, was daraus im System wird. Erreicht das Licht eine Zeile, wird der Zettel gerade und
 * blass und der fertige Vorgang hell.
 */
type Zeile = {
  zettel: string;
  papier?: boolean;
  liste?: Array<[string, string]>;
  schief: string;
  rueck: string;
  titel: string;
  text: string;
  danach: string;
};

const ZEILEN: Zeile[] = [
  {
    zettel: "Frau Yilmaz anrufen!!",
    schief: "-6deg",
    rueck: "14%",
    titel: "Rückrufe",
    text: "Name, Nummer und Anliegen stehen als Aufgabe im System. Wer anruft, hakt sie ab.",
    danach: "Jeder sieht, was noch offen ist",
  },
  {
    zettel: "angebote_v3_FINAL.xlsx",
    liste: [["Kaya", "ok"], ["Müller", "Angebot??"], ["Brandt", "offen"]],
    schief: "4deg",
    rueck: "38%",
    titel: "Angebote",
    text: "Ein Stand für alle statt fünf Dateien. Das System erinnert ans Nachfassen.",
    danach: "Kein Angebot bleibt liegen",
  },
  {
    zettel: "WhatsApp antworten!",
    papier: true,
    schief: "7deg",
    rueck: "20%",
    titel: "Nachrichten",
    text: "Ein Assistent antwortet sofort und gibt an Ihr Team ab, was ein Mensch entscheiden muss.",
    danach: "Antwort auch nach Feierabend",
  },
  {
    zettel: "kalender_NEU_2.xlsx",
    liste: [["Mo 9:00", "Nowak"], ["Mo 9:00", "doppelt!"], ["Di", "?"]],
    schief: "-4deg",
    rueck: "30%",
    titel: "Termine",
    text: "Ihre Kunden buchen selbst online. Vergebene Zeiten sind gesperrt.",
    danach: "Nichts ist doppelt vergeben",
  },
];

export default function Wandel() {
  return (
    <section data-dunkel aria-labelledby="wandel-heading" className="on-dark relative">
      <div className={`${container} pb-16 pt-24 lg:pb-24 lg:pt-44`}>
        <h2 id="wandel-heading" className="gross-titel max-w-[54rem]">
          Von Zettel / Excel zum System.
        </h2>
        <p className="mt-6 max-w-[39rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.2rem]">
          Rückrufe auf Zetteln, Angebote in Excel, Anfragen in drei Postfächern. Wir räumen das auf und
          bauen Abläufe, die von selbst laufen.
        </p>

        <div data-licht className="licht wandel-licht mt-14 lg:mt-20">
          <span aria-hidden className="licht-linie" />
          <ol>
            {ZEILEN.map((z) => (
              <li key={z.titel} data-zeile className="wandel-zeile">
                <div aria-hidden className="zettel" style={{ "--tilt": z.schief, "--rueck": z.rueck } as CSSProperties}>
                  {z.liste ? (
                    <div className="sheet">
                      <p className="sheet-file">{z.zettel}</p>
                      <div className="sheet-grid">
                        <span className="sheet-head" />
                        <span className="sheet-head">A</span>
                        <span className="sheet-head">B</span>
                        {z.liste.map(([a, b], r) => (
                          <Fragment key={r}>
                            <span className="sheet-head">{r + 1}</span>
                            <span>{a}</span>
                            <span className={/[?!]/.test(b) ? "sheet-hot" : ""}>{b}</span>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className={`note relative ${z.papier ? "is-paper" : ""}`}>{z.zettel}</div>
                  )}
                </div>
                <div className="licht-zeile wandel-ziel">
                  <h3 className="zeilen-titel">{z.titel}</h3>
                  <p className="mt-4 max-w-[27rem] text-[17px] leading-relaxed text-mist lg:text-[18px]">{z.text}</p>
                  <p className="mt-3 text-[17px] font-semibold leading-snug text-signal">{z.danach}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
