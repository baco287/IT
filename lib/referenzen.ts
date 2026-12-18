import type { StaticImageData } from "next/image";
import hairvenly from "@/public/images/referenzen/hairvenly-desktop.webp";
import reifencenter from "@/public/images/referenz-reifencenter.webp";
import greenfix from "@/public/images/referenzen/greenfix-desktop.webp";
import kfz from "@/public/images/referenzen/kfz-zulassungsprofis-desktop.webp";

/* Websites, die von QonteX stammen und online sind. Einzige Quelle für /referenzen/ und /bremen/.
   `id` ist das Sprungziel auf der Seite (/referenzen/#id). Die Startseite zeigt auf
   Sezers Wunsch (18.12.2026) keine Referenzen.
   Neue Referenz? Auch in inhalte/fakten.json eintragen. */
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
