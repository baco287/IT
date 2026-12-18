import Image from "next/image";
import { Check } from "lucide-react";
import shopStart from "@/public/images/shopify/shop-start.webp";
import shopHandy from "@/public/images/shopify/shop-handy.webp";

/**
 * Bühne im Seitenkopf: der erfundene Beispiel-Shop „Nordlicht“ (Quelle der Bilder:
 * entwuerfe/beispiel-shop/, Aufnahme mit shopify-ansichten.mjs) auf Desktop und Handy. Davor drei
 * Glastafeln. Beim Laden kommt eine Bestellung herein, danach haken sich drei Abläufe ab: der
 * einzige Bewegungsmoment des Kopfes, der Rest schwebt nur leicht. Alle Werte sind erfunden und
 * so beschriftet. Für Screenreader ist die Bühne ein Bild mit einer Beschreibung.
 */
const BALKEN = [44, 58, 50, 66, 73, 61, 88];

const BESTELLUNGEN = [
  { nr: "#1042", was: "Sanddorn-Gesichtsöl", preis: "24,90 €", stand: "neu", neu: true },
  { nr: "#1041", was: "Ringelblumen-Creme", preis: "19,90 €", stand: "bezahlt" },
  { nr: "#1040", was: "Pflanzenseife, 2 Stück", preis: "15,80 €", stand: "versendet" },
];

const ABLAEUFE = ["Bestätigung gesendet", "Lager abgeglichen", "Versandetikett erstellt"];

export default function Buehne() {
  return (
    <figure className="sf-buehne">
      <div
        role="img"
        aria-label="Beispiel-Shop Nordlicht auf Desktop und Handy. Daneben eine Bestellübersicht, eine Auswertung der Bestellungen und der Stand der Automatisierung, alles mit erfundenen Beispielwerten."
        className="sf-buehne-feld"
      >
        <div className="sf-rahmen scheibe">
          <div className="sf-leiste">
            <span className="sf-punkte">
              <i />
              <i />
              <i />
            </span>
            <span className="sf-adresse">Beispiel-Shop „Nordlicht“</span>
          </div>
          <Image src={shopStart} alt="" priority sizes="(min-width: 1024px) 700px, 100vw" />
        </div>

        <div className="sf-handy sf-schweben" style={{ "--sd": "-2s" } as React.CSSProperties}>
          <Image src={shopHandy} alt="" sizes="(min-width: 1024px) 180px, 34vw" />
        </div>

        <div className="sf-tafel sf-t-analyse sf-schweben" style={{ "--sd": "-4s" } as React.CSSProperties}>
          <p className="sf-tafel-titel">
            Bestellungen <span>7 Tage</span>
          </p>
          <div className="sf-balken">
            {BALKEN.map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} className={i === BALKEN.length - 1 ? "ist-heute" : ""} />
            ))}
          </div>
          <p className="sf-tafel-fuss">Beispielwerte</p>
        </div>

        <div className="sf-tafel sf-t-bestellungen sf-schweben" style={{ "--sd": "-1s" } as React.CSSProperties}>
          <p className="sf-tafel-titel">
            Bestellungen <span>heute</span>
          </p>
          <ul>
            {BESTELLUNGEN.map((b) => (
              <li key={b.nr} className={b.neu ? "sf-ein ist-neu" : ""} style={b.neu ? ({ "--d": "900ms" } as React.CSSProperties) : undefined}>
                <span className="tnum sf-nr">{b.nr}</span>
                <span className="sf-was">{b.was}</span>
                <span className="tnum sf-preis">{b.preis}</span>
                <span className="sf-stand">{b.stand}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="sf-tafel sf-t-automat sf-schweben" style={{ "--sd": "-3s" } as React.CSSProperties}>
          <p className="sf-tafel-titel">
            Automatisierung <span className="sf-laeuft">läuft</span>
          </p>
          <ul>
            {ABLAEUFE.map((a, i) => (
              <li key={a} className="sf-ein" style={{ "--d": `${1500 + i * 420}ms` } as React.CSSProperties}>
                <Check size={14} strokeWidth={3} aria-hidden />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="sf-buehne-hinweis">
        Beispiel-Shop „Nordlicht“. Shop, Bestellungen und Kennzahlen sind erfunden.
      </figcaption>
    </figure>
  );
}
