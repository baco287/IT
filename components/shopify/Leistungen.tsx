import Image from "next/image";
import Link from "next/link";
import { container } from "../ui";
import { SHOP_LEISTUNGEN, type ShopLeistung } from "@/lib/shopify";
import shopWaren from "@/public/images/shopify/shop-waren.webp";

/**
 * Sechs Leistungen als Raster aus unterschiedlich großen Kacheln. Jede Kachel hat ein eigenes
 * kleines Bild, das zeigt, worum es geht (kein Icon): Shop, Vorher/Nachher, Liquid-Code,
 * Suchergebnis, Chat, Umzug. Die Bilder sind Beispiele und für Screenreader ausgeblendet.
 */

function BildErstellen() {
  return (
    <div className="sf-bild sf-bild-shop">
      <Image src={shopWaren} alt="" sizes="(min-width: 1024px) 620px, 100vw" />
    </div>
  );
}

function BildRedesign() {
  return (
    <div className="sf-bild sf-vn">
      <div className="sf-vn-seite ist-alt">
        <span className="sf-vn-wort">Vorher</span>
        <i style={{ width: "92%", height: 9 }} />
        <i style={{ width: "100%", height: 34 }} />
        <div>
          <i />
          <i />
          <i />
          <i />
        </div>
        <i style={{ width: "70%", height: 7 }} />
        <i style={{ width: "84%", height: 7 }} />
        <i style={{ width: "58%", height: 7 }} />
      </div>
      <div className="sf-vn-seite ist-neu">
        <span className="sf-vn-wort">Nachher</span>
        <i className="sf-vn-bild" />
        <i style={{ width: "62%", height: 9 }} />
        <i style={{ width: "40%", height: 7 }} />
        <b>In den Warenkorb</b>
      </div>
    </div>
  );
}

function BildEntwicklung() {
  return (
    <pre className="sf-bild sf-code">
      <code>
        <span className="z">{"{% for product in collection.products %}"}</span>
        {"\n  "}
        <span className="z">{"{% render "}</span>
        <span className="s">{"'produkt-karte'"}</span>
        <span className="z">{","}</span>
        {"\n     "}
        <span className="k">product</span>
        {": product,\n     "}
        <span className="k">merkzettel</span>
        {": "}
        <span className="s">true</span>
        <span className="z">{" %}"}</span>
        {"\n"}
        <span className="z">{"{% endfor %}"}</span>
      </code>
    </pre>
  );
}

function BildSeo() {
  return (
    <div className="sf-bild sf-treffer">
      <p className="sf-treffer-pfad">www.ihr-shop.de › gesichtspflege › sanddorn-oel</p>
      <p className="sf-treffer-titel">Sanddorn-Gesichtsöl, 30 ml · für trockene Haut</p>
      <p className="sf-treffer-text">Leichtes Gesichtsöl aus der ganzen Beere. Zieht schnell ein und pflegt trockene Haut im Winter.</p>
      <p className="sf-treffer-daten">
        <span>24,90 €</span>
        <span>Auf Lager</span>
        <span>Lieferung in 1 bis 2 Werktagen</span>
      </p>
    </div>
  );
}

function BildKi() {
  return (
    <div className="sf-bild sf-chat">
      <p className="ist-kunde">Wo ist mein Paket? Bestellung #1042</p>
      <p className="ist-ki">
        <span>KI-Assistent</span>
        Ihr Paket ist seit heute Morgen unterwegs und kommt voraussichtlich morgen an. Soll ich Ihnen den Link zur Sendung schicken?
      </p>
    </div>
  );
}

function BildMigration() {
  return (
    <div className="sf-bild sf-umzug">
      <ul>
        <li>WooCommerce</li>
        <li>Shopware</li>
        <li>Magento</li>
      </ul>
      <svg viewBox="0 0 60 90" preserveAspectRatio="none" aria-hidden>
        <path d="M0 14 C30 14 30 45 60 45" />
        <path d="M0 45 H60" />
        <path d="M0 76 C30 76 30 45 60 45" />
      </svg>
      <p>Shopify</p>
    </div>
  );
}

const BILD: Record<ShopLeistung["id"], () => React.JSX.Element> = {
  erstellen: BildErstellen,
  redesign: BildRedesign,
  entwicklung: BildEntwicklung,
  seo: BildSeo,
  ki: BildKi,
  migration: BildMigration,
};

export default function Leistungen() {
  return (
    <section id="leistungen" data-dunkel aria-labelledby="sf-leistungen-titel" className="on-dark relative">
      <div className={`${container} pb-24 lg:pb-36`}>
        <h2 id="sf-leistungen-titel" className="gross-titel max-w-[58rem]">
          Alles, was Ihr Onlineshop zum Wachsen braucht.
        </h2>

        <ul className="sf-raster mt-12 lg:mt-16">
          {SHOP_LEISTUNGEN.map((l) => {
            const Bild = BILD[l.id];
            return (
              <li key={l.id} className={`sf-kachel ist-${l.id}`}>
                <div className="sf-kachel-text">
                  <h3>{l.titel}</h3>
                  <p>{l.nutzen}</p>
                  {l.mehr && (
                    <Link href={l.mehr.href} className="sf-kachel-mehr">
                      {l.mehr.label}
                    </Link>
                  )}
                </div>
                <div aria-hidden className="sf-kachel-bild">
                  <Bild />
                </div>
                <ul className="sf-punkte-liste">
                  {l.punkte.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
