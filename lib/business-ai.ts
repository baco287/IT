/**
 * QonteX Business AI: alle Texte und Daten der Produktseite /business-ai/ an einer Stelle.
 * Bausteine in components/business-ai/, Aussehen in app/business-ai/business-ai.css, Doku in
 * docs/BUSINESS-AI.md.
 *
 * Regeln für diese Seite:
 * - Du-Ansprache (Vorgabe des Auftrags vom 21.12.2026). Die übrige Website bleibt beim Sie.
 * - Keine Preise, keine Kundenstimmen, keine Erfolgszahlen, keine zugesagten Umsätze. Die drei
 *   Modelle gibt es nur als individuelles Angebot.
 * - Keine echten Kunden. Alles Gezeigte ist ein Beispielbetrieb und so gekennzeichnet.
 * - Keine Gedankenstriche im sichtbaren Text.
 * Importiert nichts aus React, damit Navigation, Sitemap und Tests die Daten direkt lesen können.
 */
export const BA_PFAD = "/business-ai";
export const BA_NAME = "QonteX Business AI";
/** Sprungziele auf der Seite */
export const BA_ANKER = { loesung: "loesung", demo: "demo", rechner: "rechner", modelle: "modelle", anfrage: "demo-anfrage" } as const;

export const BA_SEO = {
  title: "Business AI: KI für Unternehmen auf Autopilot",
  description:
    "QonteX Business AI verbindet Webseite, SEO, KI-WhatsApp-Agent, KI-Telefonassistent und automatische Terminbuchung zu einem System. Jetzt Demo anfragen.",
};

export const BA_KOPF = {
  kennung: "QonteX Business AI",
  zeilen: ["Dein Unternehmen.", "Auf Autopilot."],
  text: "Eine intelligente Lösung für deine Webseite, Kundenkommunikation, Terminbuchungen und Geschäftsprozesse. Weniger Aufwand. Mehr Möglichkeiten. Mehr Wachstum.",
  knopf: "Jetzt kostenlose Demo buchen",
  zweiter: "Lösung entdecken",
  hinweis: "Für Betriebe jeder Branche in Deutschland und Österreich. Die Demo ist kostenlos und unverbindlich.",
};

/* ------------------------------------------------------------------ Systemkarte im Kopf */
export type Kanal = "telefon" | "whatsapp" | "webseite";
export type Ablauf = {
  kanal: Kanal;
  /** Zeile im Kanal-Feld, solange dieser Ablauf läuft */
  eingang: string;
  /** Was der Kern nacheinander meldet. Vier Schritte: verstanden, Kalender, Antwort, Dashboard */
  schritte: [string, string, string, string];
  /** Tag (0 = Mo) und Zeile (0 bis 3) des Termins im kleinen Kalender */
  termin: { tag: number; zeile: number; text: string };
  /** über welchen Kanal die Bestätigung hinausgeht */
  antwort: Kanal;
};

export const BA_KANAELE: Record<Kanal, { name: string; ruhe: string }> = {
  telefon: { name: "Telefon", ruhe: "nimmt jeden Anruf an" },
  whatsapp: { name: "WhatsApp", ruhe: "antwortet sofort" },
  webseite: { name: "Webseite", ruhe: "bucht rund um die Uhr" },
};

export const BA_ABLAEUFE: Ablauf[] = [
  {
    kanal: "telefon",
    eingang: "Anruf um 19:42 Uhr",
    schritte: ["Anliegen verstanden: Termin gewünscht", "Freie Zeit gefunden und eingetragen", "Bestätigung per WhatsApp verschickt", "Im Dashboard vermerkt"],
    termin: { tag: 3, zeile: 1, text: "Do 10:30" },
    antwort: "whatsapp",
  },
  {
    kanal: "whatsapp",
    eingang: "„Geht auch Freitag?“",
    schritte: ["Anliegen verstanden: Termin verschieben", "Alter Termin frei, neuer eingetragen", "Antwort in WhatsApp verschickt", "Im Dashboard vermerkt"],
    termin: { tag: 4, zeile: 2, text: "Fr 14:00" },
    antwort: "whatsapp",
  },
  {
    kanal: "webseite",
    eingang: "Buchung um 23:14 Uhr",
    schritte: ["Über Google gefunden, online gebucht", "Termin im Kalender eingetragen", "Bestätigung per E-Mail verschickt", "Im Dashboard vermerkt"],
    termin: { tag: 5, zeile: 0, text: "Sa 10:00" },
    antwort: "webseite",
  },
];

/** Belegte Zeiten im kleinen Kalender (Tag, Zeile), erfunden */
export const BA_KALENDER_BELEGT: Array<[number, number]> = [
  [0, 0], [0, 2], [1, 1], [1, 3], [2, 0], [2, 1], [3, 3], [4, 0], [5, 2],
];
export const BA_TAGE = ["Mo", "Di", "Mi", "Do", "Fr", "Sa"];

/* ------------------------------------------------------------------ Was heute liegen bleibt */
export const BA_PROBLEME = {
  titel: "Was heute liegen bleibt, kostet dich Kunden.",
  spalten: { heute: "So läuft es heute", neu: "Mit Business AI" },
  zeilen: [
    {
      titel: "Verpasste Anrufe",
      heute: "Im Kundengespräch, in der Pause, nach Feierabend: Das Telefon klingelt, niemand geht ran. Wer nicht durchkommt, ruft oft woanders an.",
      neu: "Der Telefonassistent nimmt jeden Anruf an, auch nachts und am Wochenende.",
    },
    {
      titel: "WhatsApp ohne Antwort",
      heute: "Fragen kommen abends und am Sonntag. Die Antwort am Montag kommt für viele zu spät.",
      neu: "Der WhatsApp-Agent antwortet in Sekunden und gibt weiter, was ein Mensch klären muss.",
    },
    {
      titel: "Zu viel Verwaltung",
      heute: "Dieselben Fragen, dieselben Auskünfte, dieselben Listen. Jeden Tag von vorn, neben der eigentlichen Arbeit.",
      neu: "Wiederkehrende Auskünfte und Einträge laufen von selbst.",
    },
    {
      titel: "Termine von Hand",
      heute: "Drei Nachrichten hin, zwei zurück, bis ein Termin steht. Und dann sagt jemand ab.",
      neu: "Kunden buchen, verschieben und sagen selbst ab. Der Kalender stimmt immer.",
    },
    {
      titel: "Online kaum sichtbar",
      heute: "Wer bei Google nach deinem Angebot sucht, findet zuerst die anderen.",
      neu: "Eine schnelle Webseite, für Google gebaut und laufend gepflegt.",
    },
    {
      titel: "Verlorene Umsatzchancen",
      heute: "Jede Anfrage ohne Antwort ist ein Auftrag, der vielleicht nie zurückkommt. Du merkst es nicht einmal.",
      neu: "Jede Anfrage wird angenommen und steht im Dashboard. Nichts geht unter.",
    },
  ],
};

/* ------------------------------------------------------------------ Die Module */
export type ModulId = "webseite" | "seo" | "kalender" | "whatsapp" | "telefon" | "buchung" | "beratung" | "zentrale";
export type Modul = { id: ModulId; titel: string; text: string; nutzen: string; mehr?: { href: string; label: string } };

export const BA_MODULE = {
  titel: "Ein System statt acht Insellösungen.",
  text: "Jedes Modul kann für sich etwas. Der Unterschied entsteht, weil sie voneinander wissen: Der Telefonassistent kennt den Kalender, der Kalender kennt die Webseite, das Dashboard kennt alles.",
  nutzen: "Das bringt es",
  hinweis: "Vorschau mit Beispieldaten",
  liste: [
    {
      id: "webseite",
      titel: "Moderne Webseite",
      text: "Deine Webseite lädt schnell, sieht am Handy so gut aus wie am Computer und führt Besucher direkt zum Termin oder zur Anfrage.",
      nutzen: "Aus Besuchern werden Anfragen, ohne dass jemand anrufen muss.",
      mehr: { href: "/leistungen/webentwicklung", label: "Mehr zur Webentwicklung" },
    },
    {
      id: "seo",
      titel: "Sichtbar bei Google",
      text: "Suchmaschinenoptimierung gehört dazu: Technik, Texte und Google-Unternehmensprofil sind darauf ausgerichtet, dass du gefunden wirst, wenn jemand in deiner Gegend nach deinem Angebot sucht.",
      nutzen: "Sichtbarkeit, die nicht mit dem Anzeigenbudget endet.",
      mehr: { href: "/leistungen/seo-marketingautomatisierung", label: "Mehr zu SEO" },
    },
    {
      id: "kalender",
      titel: "Kalender und Termine",
      text: "Ein Kalender für alle Kanäle. Freie Zeiten, Mitarbeiter und Pausen sind hinterlegt, doppelte Buchungen sind ausgeschlossen.",
      nutzen: "Kein Abgleichen mehr zwischen Zettel, Telefon und Kopf.",
      mehr: { href: "/loesungen/termin-buchungssysteme", label: "Mehr zu Buchungssystemen" },
    },
    {
      id: "whatsapp",
      titel: "KI-WhatsApp-Agent",
      text: "Beantwortet Fragen zu Angebot, Öffnungszeiten und Ablauf, bucht Termine und erkennt, wann ein Mensch übernehmen sollte.",
      nutzen: "Antworten in Sekunden statt am nächsten Werktag.",
      mehr: { href: "/loesungen/whatsapp-automatisierung", label: "Mehr zur WhatsApp-Automatisierung" },
    },
    {
      id: "telefon",
      titel: "KI-Telefonassistent",
      text: "Nimmt Anrufe an, wenn du nicht kannst: versteht das Anliegen, gibt Auskunft, trägt Termine ein und schreibt dir eine Zusammenfassung.",
      nutzen: "Kein Anruf läuft ins Leere, dein Team arbeitet ungestört.",
      mehr: { href: "/loesungen/telefon-ki", label: "Mehr zum Telefonassistenten" },
    },
    {
      id: "buchung",
      titel: "Buchungen und Reservierungen",
      text: "Buchen, verschieben, absagen, erinnern: Das läuft über Webseite, WhatsApp und Telefon, ohne dass jemand eingreifen muss.",
      nutzen: "Erinnerungen gehen von selbst raus, frei gewordene Zeiten sind sofort wieder buchbar.",
    },
    {
      id: "beratung",
      titel: "Kundenberatung rund um die Uhr",
      text: "Die KI kennt dein Angebot, deine Abläufe und deine häufigsten Fragen. Sie berät auf der Webseite, per WhatsApp und am Telefon mit denselben Antworten.",
      nutzen: "Deine Kunden bekommen Auskunft, wann sie Zeit haben. Nicht nur, wann du Zeit hast.",
      mehr: { href: "/loesungen/ki-agenten", label: "Mehr zu KI-Agenten" },
    },
    {
      id: "zentrale",
      titel: "Alles vernetzt in einer Zentrale",
      text: "Im Dashboard siehst du jede Anfrage, jeden Termin und jede Übergabe an dein Team. Bestehende Programme binden wir an, wo es Schnittstellen gibt.",
      nutzen: "Ein Blick statt fünf Programme.",
      mehr: { href: "/leistungen/prozessautomatisierung", label: "Mehr zur Prozessautomatisierung" },
    },
  ] satisfies Modul[],
};

/* ------------------------------------------------------------------ Simulation */
export type DemoKanal = "whatsapp" | "telefon" | "webseite";
export type Wirkung =
  | { art: "termin"; tag: number; zeit: string; name: string }
  | { art: "verschoben"; vonTag: number; vonZeit: string; tag: number; zeit: string; name: string }
  | { art: "uebergabe"; text: string };
export type Zug = { von: "kunde" | "ki"; text: string; wirkung?: Wirkung };
export type Szenario = { id: string; kanal: DemoKanal; frage: string; uhr: string; zuege: Zug[] };

export const BA_DEMO = {
  titel: "Probier es aus.",
  text: "Wähle einen Kanal und eine Anfrage. Links läuft das Gespräch, rechts siehst du, was im Betrieb ankommt.",
  kennzeichnung: "Simulation mit Beispieldaten. Die Antworten sind vorbereitet, es wird nichts verschickt und nichts gespeichert.",
  betrieb: "Beispielbetrieb",
  kanaele: {
    whatsapp: { name: "WhatsApp-Agent", kopf: "Chat mit dem Beispielbetrieb", ki: "KI-Agent" },
    telefon: { name: "Telefonassistent", kopf: "Anruf beim Beispielbetrieb", ki: "KI-Assistent" },
    webseite: { name: "Webseiten-Chat", kopf: "Beratung auf der Webseite", ki: "KI-Beratung" },
  } satisfies Record<DemoKanal, { name: string; kopf: string; ki: string }>,
  waehle: "Was fragt die Kundin oder der Kunde?",
  nochmal: "Weitere Anfrage stellen",
  alleDurch: "Hier ist alles erledigt. Probier oben einen anderen Kanal aus.",
  dashboard: {
    titel: "Dashboard",
    zaehler: { anfragen: "Anfragen beantwortet", termine: "Termine eingetragen", uebergaben: "ans Team übergeben" },
    kalender: "Kalender diese Woche",
    verlauf: "Verlauf",
    leer: "Noch nichts passiert. Starte links eine Anfrage.",
  },
  szenarien: [
    {
      id: "wa-termin",
      kanal: "whatsapp",
      frage: "Habt ihr diese Woche noch einen Termin frei?",
      uhr: "21:07",
      zuege: [
        { von: "kunde", text: "Hallo, habt ihr diese Woche noch einen Termin frei?" },
        { von: "ki", text: "Hallo! Ja, frei sind Donnerstag um 10:30 Uhr und Freitag um 15:30 Uhr. Welcher passt dir besser?" },
        { von: "kunde", text: "Donnerstag 10:30 wäre super." },
        {
          von: "ki",
          text: "Eingetragen: Donnerstag, 10:30 Uhr. Am Mittwoch bekommst du eine Erinnerung. Auf welchen Namen darf ich buchen?",
        },
        { von: "kunde", text: "Jana Mertens" },
        { von: "ki", text: "Danke, Jana. Dein Termin steht. Bis Donnerstag!", wirkung: { art: "termin", tag: 3, zeit: "10:30", name: "Jana M." } },
      ],
    },
    {
      id: "wa-verschieben",
      kanal: "whatsapp",
      frage: "Ich muss meinen Termin verschieben.",
      uhr: "07:15",
      zuege: [
        { von: "kunde", text: "Guten Morgen, ich schaffe es am Dienstag um 9 leider nicht. Kann ich verschieben?" },
        { von: "ki", text: "Guten Morgen, Herr Aydin. Kein Problem. Frei wären Mittwoch um 11:00 Uhr oder Freitag um 9:00 Uhr." },
        { von: "kunde", text: "Dann Mittwoch um 11." },
        {
          von: "ki",
          text: "Erledigt. Ihr Termin ist jetzt am Mittwoch um 11:00 Uhr. Der Dienstag ist wieder frei.",
          wirkung: { art: "verschoben", vonTag: 1, vonZeit: "09:00", tag: 2, zeit: "11:00", name: "T. Aydin" },
        },
      ],
    },
    {
      id: "tel-termin",
      kanal: "telefon",
      frage: "Anruf nach Feierabend: Termin für nächste Woche",
      uhr: "19:42",
      zuege: [
        { von: "ki", text: "Guten Abend, hier ist der digitale Assistent vom Beispielbetrieb. Wie kann ich Ihnen helfen?" },
        { von: "kunde", text: "Guten Abend, ich hätte gern einen Termin. Am liebsten Freitagnachmittag." },
        { von: "ki", text: "Gern. Am Freitag ist um 14:00 Uhr noch frei. Soll ich das für Sie eintragen?" },
        { von: "kunde", text: "Ja, bitte. Mein Name ist Brandt." },
        {
          von: "ki",
          text: "Ist eingetragen, Herr Brandt: Freitag, 14:00 Uhr. Sie bekommen gleich eine Bestätigung per SMS. Einen schönen Abend!",
          wirkung: { art: "termin", tag: 4, zeit: "14:00", name: "Hr. Brandt" },
        },
      ],
    },
    {
      id: "tel-uebergabe",
      kanal: "telefon",
      frage: "Anruf mit einer Frage, die nur der Chef beantworten kann",
      uhr: "12:38",
      zuege: [
        { von: "ki", text: "Guten Tag, hier ist der digitale Assistent vom Beispielbetrieb. Wie kann ich Ihnen helfen?" },
        { von: "kunde", text: "Hallo, ich habe eine Rückfrage zu meinem Angebot von letzter Woche. Da stimmt eine Position nicht." },
        { von: "ki", text: "Das möchte ich nicht falsch beantworten. Ich gebe es an das Team weiter. Unter welcher Nummer erreichen wir Sie am besten?" },
        { von: "kunde", text: "Unter dieser hier. Am besten heute Nachmittag." },
        {
          von: "ki",
          text: "Notiert. Das Team ruft Sie heute Nachmittag zurück, Ihr Anliegen liegt schon vor.",
          wirkung: { art: "uebergabe", text: "Ans Team übergeben: Rückruf heute Nachmittag, Rückfrage zum Angebot" },
        },
      ],
    },
    {
      id: "web-beratung",
      kanal: "webseite",
      frage: "Kann ich auch samstags kommen?",
      uhr: "23:14",
      zuege: [
        { von: "kunde", text: "Hi, kann ich bei euch auch samstags vorbeikommen?" },
        { von: "ki", text: "Ja. Samstags sind wir von 9 bis 13 Uhr für dich da. Soll ich dir gleich einen Termin eintragen?" },
        { von: "kunde", text: "Gern, so gegen 10." },
        { von: "ki", text: "Samstag um 10:00 Uhr ist frei. Auf welchen Namen und welche E-Mail-Adresse geht die Bestätigung?" },
        { von: "kunde", text: "Lea Sommer, lea@beispiel.de" },
        { von: "ki", text: "Gebucht, Lea: Samstag, 10:00 Uhr. Die Bestätigung ist unterwegs.", wirkung: { art: "termin", tag: 5, zeit: "10:00", name: "Lea S." } },
      ],
    },
    {
      id: "web-frage",
      kanal: "webseite",
      frage: "Was muss ich zum ersten Termin mitbringen?",
      uhr: "06:52",
      zuege: [
        { von: "kunde", text: "Was muss ich zum ersten Termin mitbringen?" },
        { von: "ki", text: "Bring einfach mit, was du an Unterlagen schon hast. Alles andere klären wir vor Ort. Plane etwa eine halbe Stunde ein." },
        { von: "kunde", text: "Und kann ich mit Karte zahlen?" },
        { von: "ki", text: "Ja, mit Karte oder bar. Kann ich sonst noch etwas für dich tun?" },
      ],
    },
  ] satisfies Szenario[],
};

/** Zeiten des Kalenders in der Simulation und was schon eingetragen ist (erfunden) */
export const BA_DEMO_ZEITEN = ["09:00", "10:00", "10:30", "11:00", "14:00", "15:30"];
export const BA_DEMO_BELEGT: Array<{ tag: number; zeit: string; name: string }> = [
  { tag: 0, zeit: "09:00", name: "K. Wolf" },
  { tag: 0, zeit: "14:00", name: "M. Peters" },
  { tag: 1, zeit: "09:00", name: "T. Aydin" },
  { tag: 1, zeit: "15:30", name: "S. Lang" },
  { tag: 2, zeit: "10:00", name: "A. Krüger" },
  { tag: 3, zeit: "14:00", name: "P. Nowak" },
  { tag: 4, zeit: "10:30", name: "D. Schulz" },
];

/* ------------------------------------------------------------------ Rechner */
export const BA_RECHNER = {
  titel: "Rechne nach, was Handarbeit dich kostet.",
  text: "Trag deine Zahlen ein. Gerechnet wird in deinem Browser, es wird nichts übertragen.",
  beispiel: "Die Felder sind mit Beispielwerten vorbelegt. Überschreibe sie mit deinen eigenen.",
  annahmenTitel: "So wird gerechnet",
  annahmen: [
    "Zeit heute: Anfragen mal Minuten je Anfrage, plus Terminbuchungen mal Minuten je Buchung.",
    "Davon zählt nur der Anteil, den du oben einträgst. Voreingestellt ist die Hälfte, weil Sonderfälle und Kontrolle bei Menschen bleiben.",
    "Der Wert ist diese Zeit mal deine Personalkosten je Stunde. Es ist Arbeitszeit, die frei wird, kein zugesagter Gewinn.",
    "Die Kosten von Business AI sind nicht abgezogen. Sie stehen in deinem Angebot. Erst dann siehst du, was unterm Strich bleibt.",
    "Verpasste Anrufe rechnen wir nicht in Umsatz um. Was ein Anruf wert ist, weißt nur du.",
  ],
  uebernehmen: "Mit diesen Zahlen Demo anfragen",
};

/* ------------------------------------------------------------------ Modelle */
export type ModellId = "essential" | "professional" | "enterprise";
/** true = enthalten, false = nicht enthalten, Text = in dieser Form enthalten */
export type Umfang = boolean | string;

export const BA_MODELLE = {
  titel: "Drei Modelle. Ein Angebot, das zu dir passt.",
  text: "Welches Modell passt, hängt von deinen Kanälen und Abläufen ab. Deshalb gibt es keinen Preis von der Stange: Du bekommst ein Angebot mit festem Umfang, bevor wir starten.",
  preis: "Individuelles Angebot",
  knopf: "Angebot anfragen",
  liste: [
    {
      id: "essential",
      name: "QonteX Essential",
      kurz: "Essential",
      fuer: "Für Betriebe, die online gefunden werden und Termine nicht mehr von Hand vergeben wollen.",
    },
    {
      id: "professional",
      name: "QonteX Professional",
      kurz: "Professional",
      fuer: "Für Betriebe, die auf jedem Kanal erreichbar sein wollen, auch wenn niemand Zeit hat.",
    },
    {
      id: "enterprise",
      name: "QonteX Enterprise",
      kurz: "Enterprise",
      fuer: "Für Unternehmen mit mehreren Standorten, eigenen Abläufen und bestehender Software.",
    },
  ] satisfies Array<{ id: ModellId; name: string; kurz: string; fuer: string }>,
  vergleichTitel: "Was in welchem Modell steckt",
  zeilen: [
    { was: "Moderne Webseite, für Handy und Google gebaut", essential: true, professional: true, enterprise: true },
    { was: "Suchmaschinenoptimierung", essential: "Grundlagen", professional: "laufend betreut", enterprise: "laufend betreut, je Standort" },
    { was: "Kalender und Online-Terminbuchung", essential: true, professional: true, enterprise: true },
    { was: "KI-WhatsApp-Agent", essential: true, professional: true, enterprise: true },
    { was: "KI-Telefonassistent", essential: false, professional: true, enterprise: true },
    { was: "Kundenberatung auf der Webseite, rund um die Uhr", essential: false, professional: true, enterprise: true },
    { was: "Erinnern, verschieben und absagen ohne Zutun", essential: false, professional: true, enterprise: true },
    { was: "Zentrales Dashboard", essential: "Überblick", professional: "mit Auswertung", enterprise: "mit eigenen Auswertungen" },
    { was: "Anbindung bestehender Programme", essential: false, professional: "ein System", enterprise: "nach Bedarf" },
    { was: "Mehrere Standorte", essential: false, professional: false, enterprise: true },
    { was: "Eigene Abläufe und zusätzliche Module", essential: false, professional: false, enterprise: true },
    { was: "Einrichtung und Schulung", essential: true, professional: true, enterprise: true },
    { was: "Betreuung", essential: "per E-Mail und WhatsApp", professional: "feste Ansprechpartner", enterprise: "feste Ansprechpartner, vereinbarte Reaktionszeiten" },
  ] satisfies Array<{ was: string } & Record<ModellId, Umfang>>,
};

/* ------------------------------------------------------------------ Fragen */
export const BA_FAQS: Array<{ q: string; a: string }> = [
  {
    q: "Wie läuft die Einrichtung ab?",
    a: "Im ersten Gespräch klären wir, welche Kanäle und Abläufe du abdecken willst. Danach richten wir Webseite, Kalender und KI-Assistenten ein, hinterlegen dein Angebot, deine Zeiten und deine häufigsten Fragen und testen alles mit dir, bevor echte Kunden damit sprechen.",
  },
  {
    q: "Wie lange dauert es, bis alles läuft?",
    a: "Das hängt vom Umfang ab: ob eine Webseite neu entsteht, wie viele Kanäle dazukommen und welche Programme angebunden werden. Den Zeitplan bekommst du mit dem Angebot, bevor wir starten.",
  },
  {
    q: "Muss ich mich mit Technik auskennen?",
    a: "Nein. Wir richten alles ein und zeigen dir und deinem Team die Bedienung. Wenn sich Zeiten, Angebote oder Antworten ändern, passen wir das an oder zeigen dir, wie du es selbst machst.",
  },
  {
    q: "Kann ich meine bestehende Webseite und meinen Kalender behalten?",
    a: "Oft ja. Ist deine Webseite technisch in Ordnung, binden wir Buchung und Assistenten dort ein. Bei Kalender, CRM oder Kassensystem prüfen wir vor dem Angebot, ob es eine Schnittstelle gibt.",
  },
  {
    q: "Funktioniert das mit meiner WhatsApp- und Telefonnummer?",
    a: "Der WhatsApp-Agent läuft über die offizielle Schnittstelle von WhatsApp Business. Ob deine bisherige Nummer dafür genutzt werden kann und wie Anrufe an den Telefonassistenten weitergeleitet werden, klären wir bei der Einrichtung.",
  },
  {
    q: "Was kann die KI und was nicht?",
    a: "Sie beantwortet wiederkehrende Fragen, nimmt Anliegen auf, bucht, verschiebt und storniert Termine und fasst Gespräche zusammen. Sie entscheidet nichts, was du nicht freigegeben hast: Sonderfälle, Beschwerden und alles Unklare gibt sie mit den gesammelten Angaben an dein Team weiter.",
  },
  {
    q: "Für welche Branchen eignet sich Business AI?",
    a: "Für jeden Betrieb, der Anfragen und Termine hat: Praxen, Handwerk, Werkstätten, Salons, Gastronomie, Dienstleister und Handel. Abläufe und Antworten richten wir auf deinen Betrieb ein, nicht auf eine Branche von der Stange.",
  },
  {
    q: "Wie sieht es mit dem Datenschutz aus?",
    a: "Wir planen datensparsam und legen vor dem Start gemeinsam mit dir fest, welche Daten verarbeitet werden, welche Anbieter zum Einsatz kommen und wo die Verarbeitung stattfindet. Wer anruft oder schreibt, erfährt, dass ein digitaler Assistent antwortet.",
  },
  {
    q: "Wer betreut das System nach dem Start?",
    a: "Wir. Du hast feste Ansprechpartner, die deinen Betrieb kennen. Wir sehen uns an, wo die KI nachfragt oder übergibt, und verbessern Antworten und Abläufe Schritt für Schritt.",
  },
  {
    q: "Was kostet Business AI?",
    a: "Das hängt von Modell, Kanälen und Anbindungen ab. Nach der Demo bekommst du ein Angebot mit festem Umfang. Einen verbindlichen Preis nennen wir erst, wenn wir deinen Bedarf kennen.",
  },
  {
    q: "Garantiert ihr mehr Umsatz?",
    a: "Nein, das lässt sich seriös nicht garantieren. Was das System leistet, siehst du im Dashboard: wie viele Anfragen es angenommen, beantwortet und gebucht hat.",
  },
];

/* ------------------------------------------------------------------ Schluss und Demo-Anfrage */
export const BA_LEITSATZ = "QonteX digitalisiert nicht nur dein Unternehmen. QonteX automatisiert es.";

export const BA_ANFRAGE = {
  titel: "Dein Wettbewerb schläft nicht. Deine KI auch nicht.",
  text: "Jetzt persönliche Demo vereinbaren und dein Unternehmen auf das nächste Level bringen.",
  ablauf: [
    "Du schickst die Anfrage ab.",
    "Wir melden uns mit einem Terminvorschlag.",
    "In der Demo zeigen wir dir das System an einem Betrieb wie deinem.",
  ],
  formTitel: "Demo anfragen",
  modelle: ["Essential", "Professional", "Enterprise", "Weiß ich noch nicht"],
  bereiche: ["Webseite und SEO", "WhatsApp-Agent", "Telefonassistent", "Terminbuchung", "Kundenberatung", "Anbindung bestehender Programme"],
  knopf: "Demo anfragen",
  danke: "Deine Anfrage ist angekommen.",
};

/** Vorauswahl, die Knöpfe der Seite an das Formular schicken (Ereignis „qx-ba-anfrage“) */
export type AnfrageVorauswahl = { modell?: string; rechner?: string };

/** Wo Business AI an einer Branche durchgespielt wird: Branchenseiten und Landingpages.
    Steht unter den Fragen der Produktseite. Neue Branche mit Terminen und Anfragen: hier eintragen. */
export const BA_BRANCHEN = {
  einstieg: "Wie das in einer Branche aussieht, zeigen wir an Beispielen:",
  liste: [
    { href: "/branchen/handwerk", name: "Handwerk" },
    { href: "/branchen/kfz-werkstaetten", name: "Kfz-Werkstätten und Reifenservice" },
    { href: "/terminbuchung-whatsapp-friseur", name: "Terminbuchung für Friseure" },
  ],
} as const;

/** Ein Satz zum Produkt für Verweise von anderen Seiten (Sie-Form, weil die übrige Website siezt) */
export const BA_KURZ =
  "Webseite, Sichtbarkeit bei Google, Kalender, WhatsApp-Agent und Telefonassistent als ein System, in drei Modellen. Mit Simulation und Rechner zum Ausprobieren.";

/** Seiten, auf denen Business AI als Paket erwähnt wird (components/OfferPage.tsx) */
export const BA_VERWANDT = [
  "/leistungen/webentwicklung",
  "/leistungen/seo-marketingautomatisierung",
  "/leistungen/prozessautomatisierung",
  "/leistungen/ki-entwicklung",
  "/loesungen/ki-agenten",
  "/loesungen/ki-chatbots",
  "/loesungen/whatsapp-automatisierung",
  "/loesungen/telefon-ki",
  "/loesungen/termin-buchungssysteme",
  "/loesungen/crm-automatisierung",
];
