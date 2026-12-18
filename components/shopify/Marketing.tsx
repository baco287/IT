import { container } from "../ui";
import { MARKETING_LEISTUNGEN, MARKETING_REGELN } from "@/lib/shopify";

/**
 * „Ihr digitaler Marketing-Mitarbeiter.“: links, was sich automatisieren lässt, rechts eine
 * Beispielansicht mit Kampagnen und einem Ablauf. Die Ansicht zeigt bewusst eine Kampagne, die
 * auf Freigabe wartet: Ohne einen Menschen geht nichts raus. Alles darin ist erfunden.
 */
const KAMPAGNEN = [
  { name: "Newsletter „Winterpflege“", info: "Entwurf der KI, 2 Betreffzeilen", stand: "Wartet auf Freigabe", art: "wartet" },
  { name: "Warenkorb verlassen", info: "3 Schritte, nur mit Einwilligung", stand: "Aktiv", art: "aktiv" },
  { name: "Rückgewinnung nach 90 Tagen", info: "Segment: Stammkunden", stand: "Aktiv", art: "aktiv" },
  { name: "Produkttexte, 12 neue Artikel", info: "Entwürfe zur Durchsicht", stand: "In Prüfung", art: "wartet" },
];

const WEG = ["Warenkorb verlassen", "Einwilligung geprüft", "Erinnerung nach 1 Stunde", "Bestellt: Ablauf endet"];

export default function Marketing() {
  return (
    <section data-dunkel aria-labelledby="sf-marketing-titel" className="on-dark relative">
      <div className={`${container} pb-24 lg:pb-36`}>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <h2 id="sf-marketing-titel" className="gross-titel">
              Ihr digitaler Marketing-Mitarbeiter.
            </h2>
            <p className="mt-6 max-w-[32rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.16rem]">
              Planung, Texte, Newsletter und Auswertung laufen vorbereitet durch. Ihr Team
              entscheidet, was rausgeht.
            </p>
            <ul className="sf-zeilen mt-9">
              {MARKETING_LEISTUNGEN.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>

          <figure className="lg:sticky lg:top-28 lg:self-start">
            <div
              role="img"
              aria-label="Beispielansicht eines Marketing-Dashboards: vier Kampagnen, davon zwei aktiv und zwei, die auf die Freigabe durch das Team warten, dazu der Ablauf einer Erinnerung an einen verlassenen Warenkorb."
              className="sf-brett"
            >
              <div className="sf-brett-kopf">
                <span>Marketing</span>
                <span>Kalenderwoche 3</span>
              </div>
              <ul className="sf-brett-liste">
                {KAMPAGNEN.map((k) => (
                  <li key={k.name}>
                    <span>
                      <b>{k.name}</b>
                      <small>{k.info}</small>
                    </span>
                    <span className={`sf-marke ist-${k.art}`}>{k.stand}</span>
                  </li>
                ))}
              </ul>
              <p className="sf-brett-titel">Ablauf „Warenkorb verlassen“</p>
              <ol className="sf-weg">
                {WEG.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ol>
              <div className="sf-brett-fuss">
                <span>Meta: verbunden</span>
                <span>Google: verbunden</span>
                <span className="sf-freigabe">Freigeben</span>
              </div>
            </div>
            <figcaption className="mt-3 text-[14px] text-haze">Beispielansicht mit erfundenen Kampagnen.</figcaption>
          </figure>
        </div>

        <ul className="mt-16 grid gap-x-12 gap-y-8 border-t border-white/15 pt-10 lg:mt-24 lg:grid-cols-3">
          {MARKETING_REGELN.map((r) => (
            <li key={r.titel}>
              <h3 className="text-[1.3rem] font-semibold tracking-[-0.02em] text-white">{r.titel}</h3>
              <p className="mt-2 max-w-[26rem] text-[16.5px] leading-relaxed text-mist">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
