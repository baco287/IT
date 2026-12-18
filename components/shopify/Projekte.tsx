import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { container } from "../ui";
import hairvenlyDesktop from "@/public/images/referenzen/hairvenly-desktop.webp";
import hairvenlyHandy from "@/public/images/referenzen/hairvenly-handy.webp";
import kiChatbot from "@/public/images/projekte/ki-chatbot/posteingang-desktop.webp";
import kiFarbberatung from "@/public/images/projekte/ki-farbberatung/ergebnis-desktop.webp";
import packplatz from "@/public/images/projekte/packplatz/packen-desktop.webp";
import finanzCockpit from "@/public/images/projekte/finanz-cockpit/finanzen-desktop.webp";

/**
 * Echte Shopify-Projekte, keine Demo-Projekte: der Shop von Hairvenly (läuft auf Shopify) und vier
 * Programme, die QonteX rund um diesen Shop gebaut hat. Texte wie auf /referenzen/ und in
 * inhalte/fakten.json. Ergebnisse in Zahlen nennen wir nicht: Der Kunde hat keine freigegeben.
 * Die Bilder der Programme zeigen Beispieldaten (so steht es auch auf den Projektseiten).
 */
type Programm = { name: string; text: string; technik: string; bild: StaticImageData; seite: string };

const PROGRAMME: Programm[] = [
  {
    name: "KI-Chatbot für Instagram und WhatsApp",
    text: "Beantwortet Kundenfragen, empfiehlt Produkte, findet Bestellungen und bucht Termine. Heikle Fälle landen mit fertigem Entwurf beim Team.",
    technik: "Produkte, Lager und Bestellungen aus Shopify",
    bild: kiChatbot,
    seite: "/referenzen/ki-chatbot/",
  },
  {
    name: "KI-Farbberatung per Foto",
    text: "Kundinnen laden ein Foto hoch, die KI empfiehlt die passenden Extensions und lernt aus den Korrekturen von Friseurinnen.",
    technik: "Widget im Shopify-Theme",
    bild: kiFarbberatung,
    seite: "/referenzen/ki-farbberatung/",
  },
  {
    name: "Packplatz mit Scanner",
    text: "Jeder Artikel wird vor dem Versand gegen die Shopify-Bestellung gescannt, jedes Paket bekommt ein Beweisfoto.",
    technik: "Bestellungen und Versandmeldung über Shopify",
    bild: packplatz,
    seite: "/referenzen/packplatz/",
  },
  {
    name: "Finanz-Cockpit mit Liquiditätsvorschau",
    text: "Kontostand der nächsten Monate mit allen Zahlungen und Steuerterminen.",
    technik: "Bestellungen und Umsätze aus Shopify",
    bild: finanzCockpit,
    seite: "/referenzen/finanz-cockpit/",
  },
];

export default function Projekte() {
  return (
    <section id="projekte" data-dunkel aria-labelledby="sf-projekte-titel" className="on-dark relative">
      <div className={`${container} pb-24 lg:pb-36`}>
        <h2 id="sf-projekte-titel" className="gross-titel max-w-[52rem]">
          Ein Shop, vier Programme dahinter.
        </h2>
        <p className="mt-6 max-w-[38rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.16rem]">
          Unser Shopify-Projekt zum Ansehen: Für Hairvenly haben wir die Website mit Online-Shop
          umgesetzt und danach die Programme, die den Shop im Alltag entlasten.
        </p>

        <article className="sf-projekt mt-12 lg:mt-16">
          <div className="sf-projekt-bilder">
            <div className="scheibe">
              <Image src={hairvenlyDesktop} alt="Startseite von hairvenly.de auf dem Desktop" sizes="(min-width: 1024px) 720px, 100vw" />
            </div>
            <div className="sf-handy ist-projekt">
              <Image src={hairvenlyHandy} alt="hairvenly.de auf dem Handy" sizes="(min-width: 1024px) 200px, 34vw" />
            </div>
          </div>
          <div className="sf-projekt-text">
            <p className="text-[15px] text-haze">Echthaar Extensions · Bremen</p>
            <h3 className="zeilen-titel mt-2">Hairvenly</h3>
            <p className="mt-4 text-[17px] leading-relaxed text-mist">
              Website mit Online-Shop auf Shopify: Farbauswahl aus echten Fotos, Methoden-Finder,
              Aktionen mit Countdown und Beratung per WhatsApp.
            </p>
            <dl className="sf-projekt-daten">
              <div>
                <dt>Leistungen</dt>
                <dd>Website mit Online-Shop, Farbauswahl, Methoden-Finder, Aktionen</dd>
              </div>
              <div>
                <dt>Technik</dt>
                <dd>Shopify, WhatsApp-Chat auf der Seite</dd>
              </div>
            </dl>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/referenzen/hairvenly/" className="glas-knopf px-6 text-[16px] font-semibold">
                Referenz ansehen
              </Link>
              <a href="https://hairvenly.de/" target="_blank" rel="noopener noreferrer" className="glas-link self-center text-[16px] font-semibold">
                hairvenly.de öffnen
              </a>
            </div>
          </div>
        </article>

        <h3 className="mt-20 text-[1.25rem] font-semibold tracking-[-0.015em] text-white lg:mt-28">
          Rund um den Shop gebaut
        </h3>
        <ul className="sf-programme mt-6">
          {PROGRAMME.map((p) => (
            <li key={p.name} className="sf-programm">
              <div className="sf-programm-bild">
                <Image src={p.bild} alt="" sizes="(min-width: 1024px) 300px, 92vw" />
              </div>
              <div>
                <h4>
                  <Link href={p.seite}>{p.name}</Link>
                </h4>
                <p>{p.text}</p>
                <p className="sf-programm-technik">{p.technik}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[14.5px] text-haze">
          Die Bilder der Programme zeigen Beispieldaten.{" "}
          <Link href="/referenzen/" className="glas-link font-semibold">
            Alle Referenzen
          </Link>
        </p>
      </div>
    </section>
  );
}
