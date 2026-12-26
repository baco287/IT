import type { StaticImageData } from "next/image";
import hairvenly from "@/public/images/referenzen/hairvenly-desktop.webp";
import reifencenter from "@/public/images/referenz-reifencenter.webp";
import greenfix from "@/public/images/referenzen/greenfix-desktop.webp";
import kfz from "@/public/images/referenzen/kfz-zulassungsprofis-desktop.webp";
import finanzCockpit from "@/public/images/projekte/finanz-cockpit/finanzen-desktop.webp";
import kiChatbot from "@/public/images/projekte/ki-chatbot/posteingang-desktop.webp";
import kiFarbberatung from "@/public/images/projekte/ki-farbberatung/ergebnis-desktop.webp";
import packplatz from "@/public/images/projekte/packplatz/packen-desktop.webp";

/* Websites, die von QonteX stammen und online sind. Einzige Quelle für /referenzen/ und /bremen/.
   `id` ist das Sprungziel auf der Seite (/referenzen/#id). Die Startseite zeigt auf
   Sezers Wunsch (18.12.2026) keine Referenzen.
   Neue Referenz? Auch in inhalte/fakten.json eintragen, mit derselben `id`: Über sie
   verweisen Landingpages auf eine Referenz (Feld „referenzen“ in inhalte/seiten/*.json). */
export type Ref = {
  id: string;
  name: string;
  what: string;
  text: string;
  image: StaticImageData;
  address: string;
  url: string;
  /** eigene Landingpage auf qontex.de */
  page?: string;
};

export const REFERENZEN: Ref[] = [
  {
    id: "hairvenly",
    name: "Hairvenly",
    what: "Website mit Online-Shop · Echthaar Extensions, Bremen",
    text: "Shop mit Farbauswahl aus echten Fotos, Methoden-Finder, Aktionen mit Countdown und Beratung per WhatsApp.",
    image: hairvenly,
    address: "hairvenly.de",
    url: "https://hairvenly.de/",
    page: "/referenzen/hairvenly/",
  },
  {
    id: "reifencenter",
    name: "Reifencenter Bremen",
    what: "Website und automatisiertes Kalendersystem · Reifenservice, Bremen",
    text: "Leistungen, Preisliste mit Preisrechner, beide Standorte mit Zeiten. Termine buchen die Kunden online selbst.",
    image: reifencenter,
    address: "reifencenterbremen.de",
    url: "https://www.reifencenterbremen.de/",
  },
  {
    id: "greenfix",
    name: "Greenfix Service",
    what: "Website · iPhone-, MacBook- und iPad-Reparatur, Bremen",
    text: "Reparatur auswählen, Gerät einschicken oder vorbeikommen, dazu der Verkauf von Geräten und Telefon mit einem Tipp.",
    image: greenfix,
    address: "greenfix-service.de",
    url: "https://greenfix-service.de/",
  },
  {
    id: "kfz-zulassungsprofis",
    name: "KFZ-Zulassungsprofis",
    what: "Website und Automatisierung · Zulassungsdienst online",
    text: "Leistung auswählen, Festpreis sehen und den Auftrag direkt online starten. Betreuung per WhatsApp, E-Mail und Telefon.",
    image: kfz,
    address: "kfz-zulassungsprofis.de",
    url: "https://kfz-zulassungsprofis.de/",
  },
];

/* Software-Projekte: echte Projekte, auf der Website mit Beispieldaten gezeigt (Hinweis auf der
   Projektseite). Quelle für /referenzen/ und für Landingpages, die auf ein Projekt verweisen. */
export type Projekt = {
  id: string;
  name: string;
  what: string;
  text: string;
  image: StaticImageData;
  address: string;
  /** Projektseite auf qontex.de */
  page: string;
  /** Live-Demo mit Beispieldaten */
  demo?: string;
};

export const PROJEKTE: Projekt[] = [
  {
    id: "ki-chatbot",
    name: "KI-Chatbot für Instagram und WhatsApp",
    what: "Software · für Hairvenly, gezeigt mit Beispieldaten",
    text: "Beantwortet Kundenfragen in Sekunden, empfiehlt Produkte, findet Bestellungen und bucht Termine. Heikle Fälle landen mit fertigem Entwurf beim Team.",
    image: kiChatbot,
    address: "Chat-Posteingang · Demo",
    page: "/referenzen/ki-chatbot/",
    demo: "/live-demo/chatbot/",
  },
  {
    id: "ki-farbberatung",
    name: "KI-Farbberatung per Foto",
    what: "Software · für Hairvenly, gezeigt mit Beispieldaten",
    text: "Kundinnen laden ein Foto hoch, die KI erkennt Helligkeit, Unterton und Farbverlauf und empfiehlt die passenden Extensions. Lernt aus den Korrekturen von Friseurinnen.",
    image: kiFarbberatung,
    address: "Farbberatung im Shop · Demo",
    page: "/referenzen/ki-farbberatung/",
    demo: "/live-demo/farbberatung/",
  },
  {
    id: "packplatz",
    name: "Packplatz mit Scanner",
    what: "Software · für Hairvenly, gezeigt mit Beispieldaten",
    text: "Jeder Artikel wird vor dem Versand gegen die Shopify-Bestellung gescannt. Falsche Ware fällt am Tisch auf, jedes Paket bekommt ein Beweisfoto.",
    image: packplatz,
    address: "Packplatz · Demo",
    page: "/referenzen/packplatz/",
    demo: "/live-demo/packplatz/",
  },
  {
    id: "finanz-cockpit",
    name: "Finanz-Cockpit mit Liquiditätsvorschau",
    what: "Software · für Hairvenly, gezeigt mit Beispieldaten",
    text: "Kontostand der nächsten Monate mit allen Zahlungen und Steuerterminen, Umsatzsteuer Monat für Monat, Steuer-Hochrechnung und Gesundheits-Check.",
    image: finanzCockpit,
    address: "Finanz-Cockpit · Demo",
    page: "/referenzen/finanz-cockpit/",
    demo: "/live-demo/liquiditaet/",
  },
];

/* Eine Referenz für Verweise von anderen Seiten, gleich ob Website oder Software-Projekt */
export type Beleg = {
  id: string;
  name: string;
  what: string;
  image: StaticImageData;
  address: string;
  /** Seite auf qontex.de, die das Projekt zeigt */
  seite: string;
  /** Live-Seite des Kunden (nur Websites) */
  url?: string;
  /** Live-Demo mit Beispieldaten (nur Software) */
  demo?: string;
};

export function beleg(id: string): Beleg | undefined {
  const r = REFERENZEN.find((x) => x.id === id);
  if (r) return { id, name: r.name, what: r.what, image: r.image, address: r.address, seite: r.page ?? `/referenzen/#${r.id}`, url: r.url };
  const p = PROJEKTE.find((x) => x.id === id);
  return p && { id, name: p.name, what: p.what, image: p.image, address: p.address, seite: p.page, demo: p.demo };
}

export const BELEG_IDS = [...REFERENZEN.map((r) => r.id), ...PROJEKTE.map((p) => p.id)];
