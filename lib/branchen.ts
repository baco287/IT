import type { FlowStep } from "./examples";

/**
 * Branchenseiten unter /branchen/. Bewusst nur Branchen, für die QonteX etwas Konkretes sagen
 * kann (eigene Projekte oder eine klar beschriebene Aufgabe). Keine Kopien derselben Seite mit
 * ausgetauschtem Branchennamen. Neue Branche: hier eintragen und in inhalte/feste-seiten.json.
 */
export type Branche = {
  slug: string;
  name: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  short: string;
  note: { hand: string; row: string; status: string };
  /** Der heutige Alltag, aus Sicht des Betriebs */
  alltag: { title: string; text: string }[];
  /** Was wir dafür bauen, jeweils mit der passenden Seite. Gibt es für den Fall dieser Branche
      eine eigene Landingpage (inhalte/seiten/), zeigt der Verweis dorthin, sonst auf die Leistung. */
  loesungen: { title: string; text: string; href: string }[];
  /** Das Angebot, das die einzelnen Bausteine dieser Branche verbindet: QonteX Business AI für
      Betriebe mit Terminen und Anfragen, die Shopify-Seite für Online-Shops */
  paket?: { titel: string; text: string; href: string; knopf: string };
  ablaufTitel: string;
  ablaufText: string;
  ablauf: FlowStep[];
  /** Kunden aus dieser Branche (ids aus lib/referenzen.ts) mit einem Satz, was gebaut wurde */
  kunden: { id: string; text: string }[];
  /** Was sich in dieser Branche oft nicht lohnt */
  grenzen: string[];
  faqs: { q: string; a: string }[];
};

export const BRANCHEN: Branche[] = [
  {
    slug: "handwerk",
    name: "Handwerk",
    title: "Digitalisierung und KI im Handwerk: weniger Büro nach Feierabend",
    metaTitle: "Digitalisierung im Handwerk: KI und Software",
    metaDescription:
      "Anfragen mit Fotos annehmen, Einsätze am Handy erfassen, Angebote schneller schreiben: KI, Automatisierung und Software für Handwerksbetriebe.",
    short: "Anfragen annehmen, Einsätze erfassen und Angebote schreiben, ohne dass abends das Büro ruft.",
    intro:
      "Tagsüber auf der Baustelle, abends im Büro. Wir bauen Handwerksbetrieben die Werkzeuge, mit denen Anfragen, Zeiten und Material dort erfasst werden, wo sie anfallen, und am Abend weniger übrig bleibt.",
    note: { hand: "Rechnung Müller!! seit 3 Wochen", row: "Rechnung Müller", status: "versendet" },
    alltag: [
      { title: "Das Telefon klingelt auf der Leiter", text: "Wer drangeht, unterbricht die Arbeit. Wer nicht drangeht, verliert vielleicht den Auftrag." },
      { title: "Anfragen ohne das Wichtige", text: "„Können Sie mal schauen?“ Ohne Adresse, Foto und Dringlichkeit folgt erst einmal ein Rückruf." },
      { title: "Stunden auf Zetteln", text: "Am Monatsende sitzt jemand mit einem Stapel Papier da und rät, was auf der Baustelle verbraucht wurde." },
      { title: "Angebote bleiben liegen", text: "Die Besichtigung war am Montag, das Angebot geht übernächste Woche raus. Bis dahin hat der Kunde drei andere." },
    ],
    loesungen: [
      { title: "Anfragen per WhatsApp oder Telefon annehmen", text: "Ein Assistent fragt Adresse, Anliegen und Fotos ab und meldet Notfälle sofort.", href: "/loesungen/whatsapp-automatisierung" },
      { title: "Anrufe auffangen", text: "Ist niemand frei, nimmt der Telefonassistent das Anliegen auf. Sie rufen mit allen Angaben zurück.", href: "/loesungen/telefon-ki" },
      { title: "Einsätze am Handy erfassen", text: "Zeiten, Material, Fotos und Unterschrift vor Ort. Das Büro sieht den Einsatz am selben Tag.", href: "/loesungen/business-tools" },
      { title: "Angebot und Rechnung vorbereiten", text: "Aus Einsatz oder Besichtigung entsteht ein Entwurf in Ihrem Programm. Prüfen, abschicken, fertig.", href: "/leistungen/prozessautomatisierung" },
      { title: "Website, die Anfragen bringt", text: "Leistungen, Einsatzgebiet und ein kurzes Formular mit Foto, gut bedienbar am Handy.", href: "/website-fuer-handwerker" },
    ],
    paket: {
      titel: "Alles zusammen: QonteX Business AI",
      text: "Website, Sichtbarkeit bei Google, Kalender, WhatsApp-Agent und Telefonassistent als ein System. Für Betriebe, die Anfragen und Termine nicht mehr nebenher auf der Baustelle erledigen wollen.",
      href: "/business-ai",
      knopf: "Business AI ansehen",
    },
    ablaufTitel: "Vom tropfenden Hahn zur Rechnung",
    ablaufText: "Ein erfundenes Beispiel, so wie es in einem kleinen Sanitärbetrieb laufen könnte.",
    ablauf: [
      { system: "Dienstag, 20:15 Uhr", text: "Kundin schreibt per WhatsApp, der Assistent fragt nach Adresse, Foto und Wunschtermin" },
      { system: "Mittwoch, 7:00 Uhr", text: "Das Büro sieht die fertige Anfrage und teilt sie einem Monteur zu" },
      { system: "Donnerstag, vor Ort", text: "Zeit, Material und Fotos werden am Handy erfasst, die Kundin unterschreibt" },
      { system: "Donnerstag, 16:00 Uhr", text: "Der Rechnungsentwurf liegt im Büro zur Prüfung bereit" },
    ],
    kunden: [],
    grenzen: [
      "Feste Preise ohne Besichtigung. Das bleibt Ihre Entscheidung, kein System kann einen Altbau am Telefon beurteilen.",
      "Eine zweite Software neben einem Handwerkerprogramm, das alles schon kann. Dann verbinden wir nur, was fehlt.",
      "Automatische Antworten, wenn pro Woche drei Anfragen kommen. Da reicht ein gutes Kontaktformular.",
    ],
    faqs: [
      { q: "Wir nutzen schon ein Handwerkerprogramm. Passt das zusammen?", a: "Das hängt von seiner Schnittstelle ab. Viele Programme lassen sich anbinden oder nehmen zumindest Dateien an. Nennen Sie uns das Programm, wir prüfen es vor dem Angebot." },
      { q: "Unsere Leute sind keine Computermenschen. Klappt das trotzdem?", a: "Daran richten wir uns aus: große Felder, wenige Schritte, Fotos statt Text. Wir probieren es mit denen aus, die es täglich benutzen, bevor es alle bekommen." },
      { q: "Haben Sie schon für Handwerksbetriebe gearbeitet?", a: "Öffentlich zeigen können wir bisher Projekte aus Reifenservice, Reparatur und Handel. Die Aufgaben sind verwandt: Termine, Anfragen, Teile, Rechnungen. Fragen Sie uns im Gespräch danach." },
      { q: "Womit sollte ein kleiner Betrieb anfangen?", a: "Meist mit der Annahme von Anfragen, weil dort Aufträge verloren gehen. Liegt der Ärger eher bei den Stundenzetteln, fangen wir dort an." },
    ],
  },
  {
    slug: "kfz-werkstaetten",
    name: "Kfz und Reifenservice",
    title: "Software und KI für Werkstatt und Reifenservice",
    metaTitle: "Software für Kfz-Werkstatt und Reifenservice",
    metaDescription:
      "Online-Termine, WhatsApp-Assistent und Website für Werkstatt und Reifenservice. Mit einem Praxisbeispiel: Website und Kalender für das Reifencenter Bremen.",
    short: "Termine online, Auskunft per WhatsApp und ein Kalender, der zur Hebebühne passt.",
    intro:
      "Im Oktober wollen alle am selben Tag Winterreifen. Wir bauen Werkstätten und Reifenservices Buchungssysteme, Assistenten und Websites, die solche Tage ordnen, statt das Telefon klingeln zu lassen.",
    note: { hand: "Golf, 4x Winterreifen, wann??", row: "Radwechsel, Do 9:15", status: "gebucht" },
    alltag: [
      { title: "Saison heißt Dauerklingeln", text: "Zweimal im Jahr ruft halb die Stadt an, und alle fragen dasselbe: Wann geht es, was kostet es, wie lange dauert es?" },
      { title: "Der Termin dauert länger als gedacht", text: "Ein Reifen oder vier, mit oder ohne Auswuchten: Wer das bei der Buchung nicht abfragt, hat mittags einen vollen Hof." },
      { title: "„Ist mein Auto fertig?“", text: "Jede Nachfrage holt jemanden von der Bühne." },
      { title: "Räder im Lager", text: "Welcher Satz gehört wem, wo steht er, und wird er überhaupt noch abgeholt?" },
    ],
    loesungen: [
      { title: "Online-Termin mit richtiger Dauer", text: "Leistung, Fahrzeug und Anzahl der Reifen bestimmen, wie lange die Bühne belegt ist.", href: "/online-terminbuchung-kfz-werkstatt" },
      { title: "WhatsApp-Assistent", text: "Beantwortet Fragen zu Zeiten und Leistungen, bucht, verschiebt und sagt ab. Sonderfälle gehen an die Werkstatt.", href: "/loesungen/whatsapp-automatisierung" },
      { title: "Einlagerung im Griff", text: "Jeder Radsatz mit Foto, Platz und Etikett, zu finden in Sekunden statt im Ordner.", href: "/loesungen/business-tools" },
      { title: "Website mit Preisrechner", text: "Reifengröße wählen, Preis sehen, Termin buchen. Wer das online klärt, muss nicht anrufen.", href: "/website-fuer-kfz-werkstatt" },
      { title: "Telefonassistent für Stoßzeiten", text: "Ist die Leitung besetzt, nimmt die KI Kennzeichen, Anliegen und Rückrufnummer auf.", href: "/loesungen/telefon-ki" },
    ],
    paket: {
      titel: "Alles zusammen: QonteX Business AI",
      text: "Online-Termin, WhatsApp-Agent, Telefonassistent und Website arbeiten mit einem Kalender. Dazu kommen die Sichtbarkeit bei Google und ein Dashboard für die Werkstatt.",
      href: "/business-ai",
      knopf: "Business AI ansehen",
    },
    ablaufTitel: "Ein Radwechsel ohne Anruf",
    ablaufText: "So kann ein Termin laufen, wenn Buchung und Kalender zusammenarbeiten.",
    ablauf: [
      { system: "Website", text: "Kunde wählt Reifengröße, sieht den Preis und klickt auf „Termin“" },
      { system: "Buchung", text: "Vier Reifen belegen mehr Zeit als einer, nur passende Zeiten werden angeboten" },
      { system: "Kalender", text: "Der Termin steht sofort in der Werkstatt, mit Kennzeichen und Wunsch" },
      { system: "Nachricht", text: "Der Kunde bekommt Bestätigung und Erinnerung, Umbuchen geht per Link" },
    ],
    kunden: [
      {
        id: "reifencenter",
        text: "Website mit Preisrechner und ein automatisiertes Kalendersystem für zwei Standorte. Kunden buchen ihren Termin online, er steht sofort im Kalender der Werkstatt.",
      },
      {
        id: "kfz-zulassungsprofis",
        text: "Website und Automatisierung für einen Zulassungsdienst: Leistung wählen, Festpreis sehen und den Auftrag direkt online starten.",
      },
    ],
    grenzen: [
      "Ferndiagnose durch eine KI. Was am Auto kaputt ist, beurteilt ein Mensch in der Werkstatt.",
      "Ein neues Werkstattprogramm, wenn das vorhandene gut läuft. Wir ergänzen Buchung und Auskunft.",
      "Alles auf einmal. Erst der Terminkalender, dann WhatsApp, dann das Telefon.",
    ],
    faqs: [
      { q: "Können wir mehrere Standorte und Bühnen abbilden?", a: "Ja. Jeder Standort hat eigene Zeiten und Plätze. Beim Reifencenter Bremen laufen zwei Standorte über dasselbe System." },
      { q: "Was ist mit Kunden ohne Termin?", a: "Die bleiben willkommen. Ihr Team trägt sie von Hand ein, damit der Kalender stimmt. Zeiten für Laufkundschaft lassen sich freihalten." },
      { q: "Kann der Kalender mit unserer Werkstattsoftware sprechen?", a: "Wenn sie eine Schnittstelle hat, ja. Ohne Schnittstelle bleibt der Weg über Export oder Kalenderabgleich. Das klären wir vor dem Angebot." },
      { q: "Wie schnell kann so etwas starten?", a: "Das hängt vom Umfang ab und davon, wie klar Leistungen und Zeiten schon festliegen. Im Angebot steht ein Zeitplan, vorher nennen wir keine Wochen." },
    ],
  },
  {
    slug: "online-shops",
    name: "Online-Shops",
    title: "Automatisierung und KI für Online-Shops",
    metaTitle: "Automatisierung für Online-Shops und E-Commerce",
    metaDescription:
      "Kundenfragen, Versand, Beratung und Zahlen automatisieren: KI und Software für Online-Shops, gezeigt an Werkzeugen, die Sie selbst ausprobieren können.",
    short: "Kundenfragen beantworten, Pakete richtig packen und die Zahlen im Blick behalten.",
    intro:
      "Ein Shop verkauft rund um die Uhr, aber Fragen, Pakete und Zahlen bleiben an Menschen hängen. Wir bauen Händlern Shops und die Werkzeuge dahinter, die genau diese Arbeit kleiner machen.",
    note: { hand: "Falscher Artikel im Paket, schon wieder", row: "Bestellung #1042 geprüft", status: "gepackt" },
    alltag: [
      { title: "Dieselbe Frage auf drei Kanälen", text: "Instagram, WhatsApp, E-Mail: Passt das zu mir, wann kommt es, gibt es das in Blau?" },
      { title: "Falsche Ware im Paket", text: "Ein Griff ins falsche Fach kostet Rücksendung, Nachlieferung und einen verärgerten Kunden." },
      { title: "Beratung, die nur eine Person kann", text: "Farbe, Größe oder Zubehör richtig empfehlen: Das Wissen steckt im Kopf, nicht im Shop." },
      { title: "Umsatz ist nicht Kontostand", text: "Zahlungsanbieter, Wareneinkauf und Steuern laufen zeitversetzt. Ob im März Geld da ist, weiß die Tabelle nicht." },
    ],
    loesungen: [
      { title: "Chatbot für Fragen und Bestellungen", text: "Antwortet aus Produktdaten und Lagerbestand, findet Bestellungen, holt bei Reklamationen das Team.", href: "/ki-chatbot-fuer-online-shops" },
      { title: "Versand mit Scanner", text: "Jeder Artikel wird gegen die Bestellung geprüft, bevor das Paket zugeht.", href: "/packplatz-software" },
      { title: "Beratung per Foto", text: "Kunden laden ein Bild hoch, die KI schlägt den passenden Artikel vor.", href: "/ki-produktberater" },
      { title: "Liquidität und Steuern", text: "Alle Zahlungen der nächsten Monate in einer Ansicht, damit der Wareneinkauf passt.", href: "/leistungen/softwareentwicklung" },
      { title: "Der Shop selbst", text: "Schnell, am Handy gut bedienbar und mit den Filtern, nach denen Ihre Kunden wirklich suchen.", href: "/shopify-shop-erstellen" },
    ],
    paket: {
      titel: "Rund um den Shop: unsere Shopify-Seite",
      text: "Shop erstellen, neu gestalten, weiterentwickeln und automatisieren. Der Konfigurator dort bereitet Ihre Anfrage in sechs Schritten vor.",
      href: "/shopify-agentur",
      knopf: "Zur Shopify-Seite",
    },
    ablaufTitel: "Eine Bestellung, die sich selbst erklärt",
    ablaufText: "Ein Beispiel mit Werkzeugen, die Sie in unseren Demos ausprobieren können.",
    ablauf: [
      { system: "Chat", text: "Kundin fragt nach dem richtigen Ton, der Chatbot empfiehlt drei Artikel" },
      { system: "Shop", text: "Die Bestellung geht ein, der Bestand wird reserviert" },
      { system: "Packplatz", text: "Scanner bestätigt jeden Artikel, ein Foto hält den Inhalt fest" },
      { system: "Finanzen", text: "Zahlung, Gebühr und Steuer landen in der Vorschau" },
    ],
    kunden: [
      {
        id: "hairvenly",
        text: "Website mit Online-Shop, dazu eigene Software: KI-Chatbot für Instagram und WhatsApp, Farbberatung per Foto, Packplatz mit Scanner und ein Finanz-Cockpit.",
      },
      {
        id: "greenfix",
        text: "Website für Reparatur und Verkauf von iPhone, MacBook und iPad, mit Auswahl der Reparatur und Versandmöglichkeit.",
      },
    ],
    grenzen: [
      "Ein eigenes Shopsystem, wenn Shopify und Co. Ihren Verkauf gut abbilden. Dann bauen wir nur, was drumherum fehlt.",
      "Ein Chatbot, der Rabatte verhandelt oder Kulanz zusagt. Das entscheidet Ihr Team.",
      "Scanner am Packtisch bei einer Handvoll Pakete pro Woche.",
    ],
    faqs: [
      { q: "Mit welchen Shopsystemen arbeiten Sie?", a: "Die gezeigten Werkzeuge laufen mit Shopify. Andere Systeme lassen sich anbinden, sofern sie eine Schnittstelle haben. Sagen Sie uns, womit Sie arbeiten." },
      { q: "Müssen wir den Shop dafür neu bauen?", a: "Nein. Chatbot, Packplatz und Finanzvorschau hängen sich an einen bestehenden Shop. Ein Neubau lohnt sich nur, wenn der Shop selbst das Problem ist." },
      { q: "Kann der Chatbot falsche Preise nennen?", a: "Preise und Bestand kommen direkt aus dem Shop, nicht aus dem Sprachmodell. Findet er nichts, sagt er das und holt jemanden dazu." },
      { q: "Verkaufen wir auch nach Österreich, geht das mit?", a: "Ja. Steuer, Versand und Rechtstexte unterscheiden sich. Die Technik stellen wir darauf ein, die rechtlichen Texte liefert Ihr Anwalt oder Anbieter für Rechtstexte." },
    ],
  },
];

export const brancheBySlug = (slug: string) => BRANCHEN.find((b) => b.slug === slug);
