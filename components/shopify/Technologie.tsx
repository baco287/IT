import { container } from "../ui";

/**
 * „Shopify-Technologie. QonteX-Expertise.“: was Shopify mitbringt und was QonteX dazubaut.
 * Grün steht auf dieser Seite für den Shop, Cyan für das, was QonteX beisteuert.
 * Ohne Partner-Logo und ohne Auszeichnungen: QonteX führt keinen Partnerstatus (lib/shopify.ts).
 * Die Angaben zu QonteX stammen aus inhalte/fakten.json.
 */
const SHOPIFY = [
  "Kasse, Zahlungen und Hosting auf einer Plattform",
  "Sicherheit und Updates, um die Sie sich nicht kümmern müssen",
  "Ein großes Angebot an Apps und Schnittstellen",
  "Verkauf im Shop, über Social Media und Marktplätze",
];

const QONTEX = [
  "Gestaltung und Theme passend zu Ihrer Marke",
  "Eigene Funktionen und Apps, wo der Standard nicht reicht",
  "Anbindung an Warenwirtschaft, Buchhaltung und CRM",
  "KI und Automatisierung für Service, Marketing und Bestellungen",
];

export default function Technologie() {
  return (
    <section data-dunkel aria-labelledby="sf-tech-titel" className="on-dark relative">
      <div className={`${container} py-24 lg:py-36`}>
        <h2 id="sf-tech-titel" className="gross-titel sf-ganz">
          Shopify-Technologie. <br className="hidden sm:block" />
          QonteX-Expertise.
        </h2>
        <p className="mt-7 max-w-[40rem] text-[1.08rem] leading-[1.6] text-mist lg:mt-9 lg:text-[1.2rem]">
          Wir verbinden die Möglichkeiten des Shopify-Ökosystems mit individueller
          Softwareentwicklung, intelligenten Automatisierungen und modernen E-Commerce-Strategien.
        </p>

        <div className="sf-paar mt-14 lg:mt-20">
          <div className="sf-paar-seite ist-shop">
            <h3>Das bringt Shopify mit</h3>
            <ul>
              {SHOPIFY.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <span aria-hidden className="sf-paar-plus">
            +
          </span>
          <div className="sf-paar-seite ist-qontex">
            <h3>Das bauen wir dazu</h3>
            <ul>
              {QONTEX.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 max-w-[46rem] text-[17px] leading-relaxed text-haze lg:mt-16">
          In QonteX steckt die Erfahrung von drei Unternehmern und über 100 Projekten. Für den
          Shopify-Shop von Hairvenly haben wir neben der Website vier eigene Programme gebaut.{" "}
          <a href="#projekte" className="glas-link font-semibold">
            Projekte ansehen
          </a>
        </p>
      </div>
    </section>
  );
}
