/** Zentrale, echte Unternehmens- und Kontaktdaten – einzige Quelle für die gesamte Website. */
export const COMPANY = {
  brand: "QonteX",
  legalName: "Volt Gas UG (haftungsbeschränkt)",
  street: "Pappelallee 64",
  zip: "10437",
  city: "Berlin",
  country: "DE",
  /** Einzige QonteX-Nummer: Anrufe und WhatsApp Business (seit 23.11.2026) */
  phoneDisplay: "+49 160 95257592",
  phoneE164: "+4916095257592",
  email: "info@qontex.de",
  url: "https://qontex.de",
} as const;

export const PHONE_DISPLAY = COMPANY.phoneDisplay;
export const PHONE_HREF = `tel:${COMPANY.phoneE164}`;
/** Öffnet den WhatsApp-Chat mit derselben Nummer (App auf dem Handy, WhatsApp Web/Desktop am Rechner) */
export const WHATSAPP_HREF = `https://wa.me/${COMPANY.phoneE164.replace("+", "")}`;
export const EMAIL = COMPANY.email;
export const ADDRESS_LINE = `${COMPANY.street}, ${COMPANY.zip} ${COMPANY.city}`;

/** Hauptaktion der Website – überall gleich benannt */
export const CTA_LABEL = "Projekt besprechen";

/** Kurzbeschreibung für Suchmaschinen und Vorschauen */
export const SITE_DESCRIPTION =
  "QonteX entwickelt KI-Agenten, automatisiert Abläufe und baut Websites und Software für kleine und mittlere Unternehmen in Deutschland und Österreich.";

/** Einsatzgebiet für die strukturierten Daten: Deutschland und Österreich (Sezer, 18.12.2026).
    Die Seite /bremen/ hat ihr eigenes Gebiet (AREA_BREMEN). Firmensitz bleibt Berlin (COMPANY
    oben), ein Büro in Bremen, Österreich oder anderswo nirgends behaupten. */
export const AREA_SERVED = [
  { "@type": "Country", name: "Deutschland" },
  { "@type": "Country", name: "Österreich" },
];

/** Bremen mit 150 km Umkreis: dort gibt es auch IT-Support vor Ort (Sezer, 15.12.2026) */
export const AREA_BREMEN = [
  { "@type": "City", name: "Bremen" },
  {
    "@type": "GeoCircle",
    geoMidpoint: { "@type": "GeoCoordinates", latitude: 53.0758, longitude: 8.8072 },
    /* Meter */
    geoRadius: 150000,
  },
];

/** Eigene Profile von QonteX, für die strukturierten Daten (sameAs) */
export const PROFILE = ["https://www.instagram.com/qontex.de/"];

/** Basis-Pfad der Testfassung (GitHub Pages unter /IT), auf qontex.de leer */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
