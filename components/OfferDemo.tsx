import Link from "next/link";
import type { StaticImageData } from "next/image";
import BrowserFrame from "./BrowserFrame";
import { btnSignalLg, container, textLinkDark } from "./ui";
import posteingang from "@/public/videos/ki-chatbot/posteingang-poster.webp";
import beratung from "@/public/videos/ki-farbberatung/beratung-poster.webp";
import packen from "@/public/videos/packplatz/packen-poster.webp";
import liquiditaet from "@/public/videos/finanz-cockpit/liquiditaet-poster.webp";
import finanzen from "@/public/videos/finanz-cockpit/finanzen-poster.webp";
import buchung from "@/public/videos/start/buchung-poster.webp";

/**
 * „Zum Ausprobieren“ auf den Leistungs- und Lösungsseiten: eine Demo, die man selbst bedienen
 * kann. Alle Demos laufen mit erfundenen Beispieldaten, das steht auch so dabei.
 */
type Demo = { href: string; knopf: string; titel: string; text: string; bild: StaticImageData; adresse: string; mehr?: { href: string; label: string } };

const CHAT: Demo = {
  href: "/live-demo/chatbot/",
  knopf: "Posteingang ausprobieren",
  titel: "So sieht es für Ihr Team aus",
  text: "Links die Chats, rechts der Verlauf mit den Antworten der KI. Entwürfe freigeben, umschreiben lassen oder selbst übernehmen: Klicken Sie sich durch. Firma, Namen und Chats sind erfunden, die Antworten sind vorbereitet.",
  bild: posteingang,
  adresse: "Chat-Posteingang · Beispieldaten",
  mehr: { href: "/referenzen/ki-chatbot", label: "Wie der Chatbot entstanden ist" },
};

const DEMOS: Record<string, Demo> = {
  "/loesungen/ki-chatbots": CHAT,
  "/loesungen/ki-agenten": CHAT,
  "/loesungen/whatsapp-automatisierung": CHAT,
  "/leistungen/ki-entwicklung": {
    href: "/live-demo/farbberatung/",
    knopf: "Farbberatung ausprobieren",
    titel: "Eine KI-Anwendung zum Anfassen",
    text: "Ein Foto auswählen, die KI ordnet Helligkeit und Unterton ein und empfiehlt den passenden Ton. Gezeigt mit Beispielbildern und vorbereiteten Ergebnissen.",
    bild: beratung,
    adresse: "Farbberatung · Beispieldaten",
    mehr: { href: "/referenzen/ki-farbberatung", label: "Mehr zu diesem Projekt" },
  },
  "/leistungen/prozessautomatisierung": {
    href: "/live-demo/packplatz/",
    knopf: "Packplatz ausprobieren",
    titel: "Automatisierung, die man sehen kann",
    text: "Bestellungen kommen aus dem Shop, jeder Artikel wird gescannt, falsche Ware fällt am Tisch auf. Packen Sie selbst ein Paket, alle Bestellungen sind erfunden.",
    bild: packen,
    adresse: "Packplatz · Beispieldaten",
    mehr: { href: "/referenzen/packplatz", label: "Mehr zu diesem Projekt" },
  },
  "/leistungen/softwareentwicklung": {
    href: "/live-demo/liquiditaet/",
    knopf: "Finanz-Cockpit ausprobieren",
    titel: "Eigene Software im Einsatz",
    text: "Kontostand der nächsten Monate, offene Zahlungen und Steuertermine in einer Ansicht. Schalten Sie unter „Was wäre wenn?“ etwas um und sehen Sie, wie sich die Kurve ändert. Alle Zahlen sind erfunden.",
    bild: liquiditaet,
    adresse: "Finanz-Cockpit · Beispieldaten",
    mehr: { href: "/referenzen/finanz-cockpit", label: "Mehr zu diesem Projekt" },
  },
  "/loesungen/business-tools": {
    href: "/live-demo/finanzen/",
    knopf: "Werkzeug ausprobieren",
    titel: "Ein Werkzeug statt fünf Tabellen",
    text: "Umsatzsteuer Monat für Monat, Steuer-Hochrechnung und die wichtigsten Kennzahlen in einer Ansicht. Die Demo arbeitet mit erfundenen Zahlen.",
    bild: finanzen,
    adresse: "Finanzübersicht · Beispieldaten",
  },
  "/loesungen/termin-buchungssysteme": {
    href: "/demo/",
    knopf: "Buchung ausprobieren",
    titel: "Buchen Sie selbst einen Termin",
    text: "Ein Restaurant und eine Werkstatt, beide erfunden. Wählen Sie Zeit und Leistung und sehen Sie, was Ihre Kunden sehen würden.",
    bild: buchung,
    adresse: "Buchung · Beispielbetrieb",
  },
};

export const hatDemo = (pfad: string) => pfad in DEMOS;

export default function OfferDemo({ pfad }: { pfad: string }) {
  const d = DEMOS[pfad];
  if (!d) return null;
  return (
    <section aria-labelledby="demo-heading" className="on-dark bg-night text-haze">
      <div className={`${container} grid items-center gap-x-16 gap-y-12 py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:py-28`}>
        <div>
          <h2 id="demo-heading" className="text-[clamp(1.85rem,6vw,2.2rem)] text-white sm:text-[2.5rem] lg:text-[2.8rem]">
            {d.titel}
          </h2>
          <p className="mt-5 max-w-[32rem] text-[1.125rem] leading-relaxed">{d.text}</p>
          <div className="mt-8 flex flex-col gap-x-8 gap-y-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href={d.href} className={btnSignalLg}>
              {d.knopf}
            </Link>
            {d.mehr && (
              <Link href={d.mehr.href} className={`inline-flex min-h-11 items-center text-[16px] ${textLinkDark}`}>
                {d.mehr.label}
              </Link>
            )}
          </div>
        </div>
        <BrowserFrame src={d.bild} address={d.adresse} onDark />
      </div>
    </section>
  );
}
