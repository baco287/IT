/**
 * Inhalte der Seite /shopify-agentur/. Eine Quelle für die Abschnitte, den Konfigurator und die
 * strukturierten Daten.
 *
 * Grundsätze (wie inhalte/fakten.json): keine Preise von QonteX, keine Zusagen zu Umsatz,
 * Platzierungen oder Zeiten, keine erfundenen Kunden. QonteX ist kein Mitglied des
 * Shopify-Partnerprogramms, solange das hier nicht anders vermerkt ist: kein Partner-Logo,
 * nirgends „Shopify Partner“ oder „Shopify Plus Partner“ schreiben.
 */

export const SHOPIFY_PFAD = "/shopify-agentur";

export const SHOPIFY_META = {
  titel: "Shopify Agentur für Entwicklung & Automatisierung",
  beschreibung:
    "QonteX entwickelt, optimiert und automatisiert Shopify-Shops. Individuelles Design, Shopify SEO, KI und E-Commerce-Lösungen für Deutschland und Österreich.",
};

/* ------------------------------------------------------------------ Leistungen */
export type ShopLeistung = {
  id: "erstellen" | "redesign" | "entwicklung" | "seo" | "ki" | "migration";
  titel: string;
  nutzen: string;
  punkte: string[];
  /** Eigene Unterseite zu dieser Leistung, sobald es sie gibt (Plan: docs/SHOPIFY-SEITE.md) */
  mehr?: { href: string; label: string };
};

export const SHOP_LEISTUNGEN: ShopLeistung[] = [
  {
    id: "erstellen",
    titel: "Shopify-Shop erstellen",
    nutzen:
      "Ein Shop, der zu Ihrem Sortiment passt und vom ersten Tag an sauber läuft: Gestaltung, Produktstruktur, Zahlung und Versand aus einer Hand.",
    punkte: [
      "Individuelle Shop-Erstellung",
      "Professionelles Storefront-Design",
      "Responsive Entwicklung",
      "Produkt- und Kategoriestrukturen",
      "Zahlungs- und Versandintegration",
      "Technische Einrichtung",
    ],
    mehr: { href: "/shopify-shop-erstellen", label: "So entsteht Ihr Shop" },
  },
  {
    id: "redesign",
    titel: "Shopify-Redesign",
    nutzen:
      "Wir räumen auf, was Käufer heute aufhält: unklare Wege zum Produkt, eine schwache Handyansicht, zu viele Schritte bis zur Kasse.",
    punkte: [
      "Modernisierung bestehender Shops",
      "Verbesserung der Nutzererfahrung",
      "Mobile Optimierung",
      "Conversion-Optimierung",
      "Optimierung der Customer Journey",
    ],
  },
  {
    id: "entwicklung",
    titel: "Shopify-Entwicklung",
    nutzen:
      "Wenn das Theme nicht reicht: eigene Bausteine, Schnittstellen und Apps, die genau das tun, was Ihr Geschäft braucht.",
    punkte: [
      "Individuelle Liquid-Entwicklung",
      "Eigene Theme-Komponenten",
      "API-Integrationen",
      "Individuelle Shopify-Apps",
      "Erweiterte Shop-Funktionalitäten",
      "Shopify Functions, sofern technisch passend",
    ],
  },
  {
    id: "seo",
    titel: "Shopify SEO",
    nutzen:
      "Damit Produkte und Kollektionen gefunden werden: saubere Technik, eine klare Seitenstruktur und Inhalte, die die Fragen Ihrer Käufer beantworten.",
    punkte: [
      "Technische Suchmaschinenoptimierung",
      "Optimierung von Produktseiten",
      "Optimierung von Kollektionen",
      "Interne Verlinkungen",
      "Strukturierte Daten",
      "Keyword-Strategien",
      "SEO-Landingpages",
      "Ratgeber und Content-Strategien",
    ],
  },
  {
    id: "ki",
    titel: "KI & Automatisierung",
    nutzen:
      "Wiederkehrende Arbeit läuft von selbst: Anfragen, Produkttexte, E-Mails, Bestellungen und Berichte. Ihr Team gibt frei, was freigegeben werden muss.",
    punkte: [
      "KI-Kundenservice",
      "Automatisierte Produktbeschreibungen",
      "Automatisierte Marketing-Prozesse",
      "Intelligente E-Mail-Workflows",
      "Bestellautomatisierung",
      "Automatisierte Berichterstattung",
    ],
    mehr: { href: "/shopify-automatisierung", label: "Mehr zur Shopify-Automatisierung" },
  },
  {
    id: "migration",
    titel: "Shopify-Migration",
    nutzen:
      "Ein Umzug mit Plan: Produkte, Kunden und Inhalte ziehen um, alte Adressen leiten weiter, damit Suchmaschinen und Stammkunden den Weg finden.",
    punkte: [
      "WooCommerce zu Shopify",
      "Shopware zu Shopify",
      "Magento zu Shopify",
      "Migration von individuellen Shopsystemen",
      "Übernahme von Produkten und Inhalten",
      "SEO-Weiterleitungen",
      "Datenmigration im technisch möglichen Umfang",
    ],
  },
];

/* ------------------------------------------------------------------ Automatisierung */
/* Bereiche rund um den Shop, im Uhrzeigersinn ab oben. `x`/`y` in Prozent der Bühne. */
export type Bereich = { id: string; name: string; x: number; y: number };

const RING: Array<[string, string]> = [
  ["ki", "KI-Kundenservice"],
  ["whatsapp", "WhatsApp"],
  ["marketing", "Marketing"],
  ["email", "E-Mail-Marketing"],
  ["crm", "CRM"],
  ["reporting", "Reporting"],
  ["rechnung", "Rechnungsprozesse"],
  ["lager", "Lagerverwaltung"],
  ["wawi", "Warenwirtschaft"],
  ["bestellung", "Bestellmanagement"],
];

export const BEREICHE: Bereich[] = RING.map(([id, name], i) => {
  const winkel = (-90 + i * 36) * (Math.PI / 180);
  return {
    id,
    name,
    x: Math.round((50 + 39 * Math.cos(winkel)) * 10) / 10,
    y: Math.round((50 + 41 * Math.sin(winkel)) * 10) / 10,
  };
});

export type Ablaufschritt = { titel: string; text: string; bereiche: string[] };

/* Ein Beispielablauf. Was davon bei einem Shop wirklich läuft, hängt von seinen Programmen ab. */
export const ABLAUF: Ablaufschritt[] = [
  {
    titel: "Ein Kunde bestellt ein Produkt.",
    text: "Die Bestellung ist bezahlt und liegt im Shop.",
    bereiche: [],
  },
  {
    titel: "Die Bestellung wird automatisch verarbeitet.",
    text: "Adresse und Zahlung werden geprüft, Auffälliges geht zur Kontrolle an Ihr Team.",
    bereiche: ["bestellung"],
  },
  {
    titel: "Das Warenwirtschaftssystem wird synchronisiert.",
    text: "Der Bestand stimmt in Shop, Warenwirtschaft und Lager überein.",
    bereiche: ["wawi", "lager"],
  },
  {
    titel: "Eine Bestellbestätigung wird versendet.",
    text: "Der Kunde erhält die Bestätigung, die Rechnung entsteht im selben Schritt.",
    bereiche: ["rechnung"],
  },
  {
    titel: "Die Versandinformationen werden übermittelt.",
    text: "Die Sendungsnummer geht an den Kunden. Fragt er nach seinem Paket, antwortet der KI-Kundenservice.",
    bereiche: ["whatsapp", "ki"],
  },
  {
    titel: "Ein Reporting wird aktualisiert.",
    text: "Umsatz, Bestand und Kundendaten stehen ohne Abtippen in Ihrer Auswertung.",
    bereiche: ["reporting", "crm"],
  },
  {
    titel: "Ein Follow-up wird ausgelöst.",
    text: "Nur wenn der Kunde eingewilligt hat: zum Beispiel eine Pflegeanleitung oder die Bitte um eine Bewertung.",
    bereiche: ["email", "marketing"],
  },
];

/* ------------------------------------------------------------------ Marketing */
export const MARKETING_LEISTUNGEN = [
  "Automatisierte Content-Planung",
  "KI-gestützte Produkttexte",
  "Newsletter-Automatisierung",
  "Warenkorbabbruch-Workflows",
  "Kundenrückgewinnung",
  "Kundensegmentierung",
  "Automatisierte SEO-Analysen",
  "Marketing-Reporting",
  "Integration von Meta und Google",
];

export const MARKETING_REGELN = [
  {
    titel: "Ihr Team gibt frei",
    text: "Texte, Newsletter und Anzeigen gehen erst raus, wenn ein Mensch sie gesehen hat. Was ohne Freigabe laufen darf, legen Sie fest.",
  },
  {
    titel: "Nur mit Einwilligung",
    text: "Werbliche E-Mails und Nachrichten erhalten nur Kunden, die zugestimmt haben. Abmelden geht mit einem Klick.",
  },
  {
    titel: "Nach den Regeln der Plattformen",
    text: "Meta, Google und WhatsApp haben eigene Richtlinien für Werbung und Nachrichten. Die Abläufe halten sich daran.",
  },
];

/* ------------------------------------------------------------------ Integrationen */
/* Stand der Angaben: 18.12.2026, geprüft anhand der Hilfeseiten von Shopify (help.shopify.com,
   shopify.dev, shopify.com/de/preise) und der Anbieter. Tarife und Bedingungen ändern sich: vor
   größeren Textänderungen neu prüfen.
   Die Namen stehen als Text, ohne Logos. Es sind mögliche Anbindungen, keine Partnerschaften. */
export type Integrationsgruppe = { gruppe: string; namen: string[]; hinweis: string };

export const INTEGRATIONEN: Integrationsgruppe[] = [
  {
    gruppe: "Shop und Abläufe",
    namen: ["Shopify", "Shopify Flow"],
    hinweis: "Shopify Flow gehört zu Shopify und ist ab dem Tarif Basic dabei. Einzelne Aktionen, etwa der Aufruf fremder Schnittstellen, setzen einen höheren Tarif voraus.",
  },
  {
    gruppe: "Marketing und Auswertung",
    namen: ["Klaviyo", "Google Analytics", "Google Merchant Center", "Meta"],
    hinweis: "Klaviyo, Google und Meta werden über ihre Apps für Shopify verbunden. Gemessen wird nur mit Einwilligung der Besucher, gekauft wird immer in Ihrem Shop, nicht bei Instagram oder Facebook.",
  },
  {
    gruppe: "Zahlung",
    namen: ["PayPal", "Stripe"],
    hinweis: "Kartenzahlung läuft in Deutschland und Österreich über Shopify Payments, dahinter steht Stripe als Partner von Shopify. Ein eigenes Stripe-Konto binden wir an, wo Zahlungen außerhalb der Shopify-Kasse entstehen.",
  },
  {
    gruppe: "Kundenkontakt",
    namen: ["WhatsApp Business"],
    hinweis: "Über die WhatsApp Business Platform von Meta. Nachrichten, die Sie von sich aus senden, brauchen eine Einwilligung des Kunden und Vorlagen, die Meta freigegeben hat.",
  },
  {
    gruppe: "Automatisierung",
    namen: ["n8n", "Make"],
    hinweis: "Beide sprechen mit der Shopify-Schnittstelle. n8n betreiben wir auf Wunsch auf einem Server in Deutschland.",
  },
  {
    gruppe: "Buchhaltung und Warenwirtschaft",
    namen: ["DATEV", "JTL", "Xentral", "Billbee"],
    hinweis: "JTL, Xentral und Billbee bieten eigene Anbindungen an Shopify. Eine direkte Verbindung zu DATEV gibt es nicht: Dafür entsteht über eine Zusatz-App ein Export, den Ihre Steuerkanzlei einliest.",
  },
  {
    gruppe: "Ihre Systeme",
    namen: ["CRM- und ERP-Systeme"],
    hinweis: "Hat Ihr Programm eine Schnittstelle, lässt es sich in der Regel verbinden. Das prüfen wir vor dem Angebot.",
  },
];

/* ------------------------------------------------------------------ Konfigurator */
export const KONFIG = {
  bedarf: [
    "Einen neuen Shopify-Shop",
    "Einen bestehenden Shop optimieren",
    "Zu Shopify wechseln",
    "Prozesse automatisieren",
    "Shopify SEO",
    "Individuelle Entwicklung",
  ],
  branche: [
    "Mode & Fashion",
    "Beauty & Kosmetik",
    "Lebensmittel",
    "Elektronik",
    "Möbel & Einrichtung",
    "B2B & Großhandel",
    "Andere Branche",
  ],
  produkte: ["Unter 50", "50–250", "250–1.000", "Über 1.000"],
  zusatz: [
    "KI-Kundenservice",
    "Marketing-Automatisierung",
    "Warenwirtschaft",
    "SEO",
    "Individuelles Design",
    "Schnittstellen",
    "Laufende Betreuung",
  ],
  budget: ["Unter 3.000 €", "3.000–5.000 €", "5.000–10.000 €", "10.000–25.000 €", "Über 25.000 €", "Noch offen"],
} as const;

/* ------------------------------------------------------------------ Projektablauf */
export const PROJEKTABLAUF = [
  {
    titel: "Beratung & Analyse",
    text: "Wir sprechen über Sortiment, Ziele und Ihre heutigen Abläufe. Einen bestehenden Shop sehen wir uns vorher an.",
  },
  {
    titel: "Strategie & Konzeption",
    text: "Seitenstruktur, Funktionen, Schnittstellen und Zeitplan stehen fest, bevor gestaltet wird. Sie erhalten ein Angebot mit festem Umfang.",
  },
  {
    titel: "Design & Entwicklung",
    text: "Erst die Gestaltung zur Abstimmung, dann die Umsetzung im Theme. Den Stand sehen Sie laufend in einer Vorschau.",
  },
  {
    titel: "Integration & Automatisierung",
    text: "Zahlung, Versand, Warenwirtschaft und Marketing werden angebunden und mit Testbestellungen geprüft.",
  },
  {
    titel: "Testing & Launch",
    text: "Probekäufe auf Handy und Desktop, Weiterleitungen, Messung mit Einwilligung. Dann geht der Shop live.",
  },
  {
    titel: "Betreuung & Skalierung",
    text: "Nach dem Start betreuen wir den Shop weiter und bauen aus, was sich bewährt.",
  },
];

/* ------------------------------------------------------------------ Betreuung */
export const BETREUUNG = [
  { titel: "Technische Weiterentwicklung", text: "Neue Bausteine, Anpassungen am Theme, Updates von Apps und Schnittstellen." },
  { titel: "Performance-Monitoring", text: "Ladezeiten und Fehler im Blick, bevor Käufer sie bemerken." },
  { titel: "Laufende SEO-Optimierung", text: "Technik, Produktseiten und Inhalte bleiben auf dem Stand." },
  { titel: "Conversion-Analysen", text: "Wo steigen Käufer aus, und was ändern wir als Nächstes?" },
  { titel: "Fehlerbehebung", text: "Wenn etwas nicht läuft, kümmern sich Menschen, die Ihren Shop kennen." },
  { titel: "Neue Funktionen", text: "Vom Produktfinder bis zum Händlerbereich: Wir bauen dazu, was Ihr Geschäft braucht." },
  { titel: "Automatisierungs\u00adoptimierung", text: "Abläufe werden geprüft, nachgeschärft und erweitert." },
  { titel: "Technischer Support", text: "Feste Ansprechpartner für Ihr Team, per Telefon, E-Mail oder WhatsApp." },
];

/* ------------------------------------------------------------------ Zielgruppen */
export const ZIELGRUPPEN = [
  "Einzelhändler",
  "Start-ups",
  "Mittelständische Unternehmen",
  "Hersteller",
  "Marken",
  "Großhändler",
  "Bestehende E-Commerce-Unternehmen",
  "B2B-Unternehmen",
];

/* ------------------------------------------------------------------ Fragen */
export const SHOPIFY_FAQS: Array<{ q: string; a: string }> = [
  {
    q: "Was kostet die Erstellung eines Shopify-Shops?",
    a: "Das hängt vom Umfang ab: Zahl der Produkte und Varianten, eigenes Design oder angepasstes Theme, Schnittstellen zu Warenwirtschaft und Buchhaltung, Automatisierungen. Eine seriöse Zahl gibt es deshalb erst, wenn wir Ihr Vorhaben kennen. Nach dem kostenlosen Erstgespräch erhalten Sie ein Angebot mit festem Leistungsumfang, bevor wir starten.",
  },
  {
    q: "Wie lange dauert die Entwicklung?",
    a: "Auch das hängt vom Umfang ab. Ein Shop mit überschaubarem Sortiment und angepasstem Theme ist deutlich schneller fertig als ein Shop mit eigenem Design, Datenumzug und mehreren Schnittstellen. Oft bestimmt auch, wie schnell Produktdaten, Bilder und Texte vorliegen. Den Zeitplan erhalten Sie mit dem Angebot.",
  },
  {
    q: "Kann QonteX meinen bestehenden Shop optimieren?",
    a: "Ja. Wir sehen uns Ihren Shop vorher an: Ladezeit, Handyansicht, Weg zum Produkt, Kasse, Technik für Suchmaschinen. Danach sagen wir Ihnen, was sich lohnt und in welcher Reihenfolge. Oft reicht eine gezielte Überarbeitung, ein kompletter Neubau ist nicht immer nötig.",
  },
  {
    q: "Kann ich von WooCommerce zu Shopify wechseln?",
    a: "Ja. Produkte, Kategorien, Kunden und Inhalte lassen sich übernehmen, alte Adressen leiten wir auf die neuen weiter. Nicht alles geht eins zu eins: Kundenpasswörter zum Beispiel lassen sich nicht übertragen. Bei den aktuellen Kundenkonten von Shopify melden sich Kunden ohnehin mit einem Code per E-Mail an. Was bei Ihrem Shop möglich ist, klären wir vor dem Umzug.",
  },
  {
    q: "Kann ich von Shopware zu Shopify wechseln?",
    a: "Ja. Für Shopware gibt es kein eigenes Umzugswerkzeug von Shopify, die Daten übernehmen wir deshalb über Importdateien, Zusatz-Apps oder die Schnittstelle. Der Ablauf bleibt gleich: Daten prüfen, Struktur in Shopify anlegen, Produkte, Kunden und Inhalte übernehmen, Weiterleitungen einrichten, testen. Eigene Erweiterungen aus Shopware ersetzen wir durch Shopify-Funktionen, Apps oder eine eigene Entwicklung.",
  },
  {
    q: "Bietet QonteX Shopify SEO an?",
    a: "Ja: technische Optimierung, Produkt- und Kollektionsseiten, interne Verlinkung, strukturierte Daten, Landingpages und Ratgeber. Bestimmte Platzierungen bei Google garantieren wir nicht, das kann niemand seriös. Wir vereinbaren Ziele, messen und verbessern Schritt für Schritt.",
  },
  {
    q: "Kann mein Shopify-Shop automatisiert werden?",
    a: "In vielen Bereichen ja: Bestellungen prüfen und weitergeben, Bestände abgleichen, Rechnungen und Versandinformationen, Auswertungen, wiederkehrende E-Mails. Wir nutzen dafür Shopify Flow, die Schnittstellen von Shopify und Automatisierungswerkzeuge wie n8n. Was sich bei Ihnen lohnt, zeigt eine kurze Analyse.",
  },
  {
    q: "Kann künstliche Intelligenz integriert werden?",
    a: "Ja, zum Beispiel für den Kundenservice per Chat oder WhatsApp, für Produkttexte oder für die Einordnung von Anfragen. Unsere KI-Assistenten geben sich als KI zu erkennen und übergeben an Ihr Team, wenn sie etwas nicht sicher beantworten können. Welche Daten die KI verarbeitet und bei welchem Anbieter, legen wir vor dem Start gemeinsam fest.",
  },
  {
    q: "Entwickelt QonteX individuelle Shopify-Apps?",
    a: "Ja. Wenn es für eine Aufgabe keine passende App gibt oder eine fertige App zu viel kostet und zu wenig kann, entwickeln wir eine eigene Lösung, die über die Shopify-Schnittstellen mit Ihrem Shop arbeitet. Für Hairvenly sind so unter anderem ein Packplatz mit Scanner und eine KI-Farbberatung entstanden. Manche Erweiterungen, etwa eigene Shopify Functions oder Änderungen an den Schritten der Kasse, setzen den Tarif Shopify Plus voraus. Das prüfen wir vorher.",
  },
  {
    q: "Bietet QonteX eine langfristige Betreuung an?",
    a: "Ja. Nach dem Start betreuen wir Shops weiter: Weiterentwicklung, Fehlerbehebung, SEO, Auswertungen und neue Funktionen. Umfang und Erreichbarkeit vereinbaren wir vorher mit Ihnen. Sie haben feste Ansprechpartner, die Ihren Shop kennen.",
  },
  {
    q: "Arbeitet QonteX deutschlandweit und in Österreich?",
    a: "Ja. Wir betreuen Unternehmen in ganz Deutschland und in Österreich. Besprochen wird alles am Telefon oder per Video, wo Ihr Unternehmen sitzt, spielt keine Rolle.",
  },
  {
    q: "Welche laufenden Shopify-Kosten entstehen?",
    a: "Shopify selbst berechnet eine monatliche Gebühr für den gewählten Tarif (Basic, Grow, Advanced oder Plus) und Gebühren je Zahlung. Wer einen fremden Zahlungsanbieter nutzt, zahlt dafür in der Regel eine zusätzliche Transaktionsgebühr. Dazu können kostenpflichtige Apps, ein gekauftes Theme und die Domain kommen. Die aktuellen Preise stehen auf der Website von Shopify. Welcher Tarif und welche Apps zu Ihrem Shop passen, besprechen wir vor dem Start, damit Sie die laufenden Kosten kennen.",
  },
];
