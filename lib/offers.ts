import type { ExampleId } from "./examples";
import { IT_SERVICES } from "./it-services";
import { OFFER_DETAILS, type OfferDetails } from "./offer-details";

/**
 * Leistungen (sechs Schwerpunkte) und Lösungen (konkrete Lösungsarten).
 * Eine Quelle für Navigation, Übersichten, Detailseiten und Sitemap.
 * Grundsatz für alle Texte: konkret beschreiben, was umgesetzt wird – keine
 * Erfolgsversprechen, keine erfundenen Referenzen. Einsatzbeispiele, Technik, Ablauf, Fragen und
 * Suchbegriffe je Seite stehen in lib/offer-details.ts.
 */
export type OfferKind = "leistung" | "loesung" | "it";

export type Offer = {
  kind: OfferKind;
  slug: string;
  /** Name in Menü, Listen und Pfadnavigation */
  name: string;
  /** ein Satz für Menü und Übersichten */
  short: string;
  /** Hauptüberschrift der Seite */
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  /** Für wen eignet sich das? */
  audience: string;
  /** Typische Ausgangslage aus Kundensicht */
  problems: string[];
  scopeTitle: string;
  scope: string[];
  note?: { title: string; text: string };
  /** Anwendungsbeispiel im Seitenkopf */
  example?: ExampleId;
  benefits: { title: string; text: string }[];
  /** Pfade verwandter Seiten, z. B. "/loesungen/telefon-ki" */
  related: string[];
  /** Echte Referenz (Reifencenter Bremen) auf dieser Seite zeigen */
  reference?: boolean;
  /** Notizzettel im Seitenkopf: so klingt das Problem heute (Handschrift, Konzept „Von Zettel zu System“) */
  sticky?: string;
  ctaText: string;
  /** Fragen für Seiten ohne Vertiefung in lib/offer-details.ts (IT-Betreuung) */
  faqs?: { q: string; a: string }[];
};

export const LEISTUNGEN: Offer[] = [
  {
    kind: "leistung",
    slug: "ki-entwicklung",
    sticky: "Kann das nicht die KI machen??",
    name: "KI-Entwicklung",
    short: "KI-Beratung, eigene KI-Anwendungen und die Einbindung in Ihre Programme.",
    title: "KI-Entwicklung für Unternehmen: von der Idee bis zum Betrieb",
    metaTitle: "KI-Entwicklung, KI-Beratung und KI-Integration",
    metaDescription:
      "KI-Entwicklung für kleine und mittlere Unternehmen: Beratung, eigene KI-Anwendungen und die Anbindung an Ihre Programme. Deutschland und Österreich.",
    intro:
      "Wir entwickeln KI-Systeme, die in Ihre bestehenden Abläufe eingebunden sind. Sie lesen Anfragen und Dokumente, beantworten wiederkehrende Fragen, bereiten Entscheidungen vor und übergeben an Ihr Team, wo ein Mensch gefragt ist.",
    audience:
      "Für Unternehmen, die viele gleichartige Anfragen, E-Mails oder Dokumente bearbeiten und dafür heute wertvolle Arbeitszeit einsetzen.",
    problems: [
      "Kundenanfragen bleiben außerhalb der Geschäftszeiten liegen.",
      "Mitarbeiter beantworten täglich dieselben Fragen und tippen Daten aus Dokumenten ab.",
      "Informationen liegen verteilt in E-Mails, PDFs und verschiedenen Programmen.",
    ],
    scopeTitle: "Was wir entwickeln",
    scope: [
      "KI-Beratung: welche Aufgabe sich eignet und welche nicht",
      "Individuelle KI-Agenten für klar umrissene Aufgaben",
      "KI-Assistenten und Chatbots für Website und WhatsApp",
      "Telefon-KI und Voice Agents für Anrufannahme und Terminwünsche",
      "Intelligente Dokumentenverarbeitung, z. B. für Lieferscheine, Aufträge und Formulare",
      "KI-gestützte Kundenbetreuung mit Übergabe an Ihr Team",
      "Individuelle KI-Anwendungen auf Basis Ihrer eigenen Daten",
      "Anbindung an CRM, E-Mail, Kalender und Datenbanken",
    ],
    note: {
      title: "Datenschutz und Kontrolle",
      text: "Welche Daten ein KI-System verarbeitet, welcher Anbieter eingesetzt wird und wo die Verarbeitung stattfindet, legen wir vor dem Start gemeinsam mit Ihnen fest.",
    },
    example: "dokumente",
    benefits: [
      {
        title: "Eingebunden statt isoliert",
        text: "Die KI arbeitet mit Ihren Systemen zusammen und legt Ergebnisse dort ab, wo Ihr Team sie braucht.",
      },
      {
        title: "Klare Grenzen",
        text: "Wir legen fest, was die KI selbst erledigt und wann sie an einen Menschen übergibt.",
      },
      {
        title: "Nachvollziehbar",
        text: "Jeder Schritt wird protokolliert. Sie sehen, was die KI getan hat und auf welcher Grundlage.",
      },
    ],
    related: ["/loesungen/ki-agenten", "/loesungen/ki-chatbots", "/loesungen/telefon-ki", "/leistungen/prozessautomatisierung"],
    ctaText:
      "Erzählen Sie uns, welche Aufgabe eine KI in Ihrem Unternehmen übernehmen soll. Wir sagen Ihnen offen, ob und wie sich das sinnvoll umsetzen lässt.",
  },
  {
    kind: "leistung",
    slug: "prozessautomatisierung",
    sticky: "Rechnungen abtippen, schon wieder!",
    name: "Prozessautomatisierung",
    short: "Wiederkehrende Abläufe automatisieren und Ihre Systeme miteinander verbinden.",
    title: "Prozessautomatisierung und Systemintegration",
    metaTitle: "Prozessautomatisierung, n8n-Workflows & API-Integration",
    metaDescription:
      "Wir automatisieren wiederkehrende Geschäftsprozesse und verbinden Ihre Systeme: n8n-Workflows, API-Integrationen sowie CRM- und ERP-Anbindungen.",
    intro:
      "Wir automatisieren wiederkehrende Geschäftsprozesse und verbinden die Systeme, mit denen Ihr Unternehmen arbeitet. Daten werden einmal erfasst und automatisch weitergegeben, statt sie mehrfach abzutippen.",
    audience:
      "Für Unternehmen, in denen Anfragen, Aufträge, Termine oder Daten noch von Hand zwischen Programmen übertragen werden.",
    problems: [
      "Dieselben Daten werden in mehrere Programme eingetragen.",
      "Abläufe hängen davon ab, dass jemand an den nächsten Schritt denkt.",
      "Shop, CRM, Buchhaltung und E-Mail arbeiten nebeneinander statt miteinander.",
    ],
    scopeTitle: "Was wir umsetzen",
    scope: [
      "Analyse Ihrer Abläufe und Auswahl der Prozesse mit dem größten Nutzen",
      "Workflows mit n8n und individuellen Skripten",
      "API-Integrationen und Webhooks zwischen Ihren Systemen",
      "CRM- und ERP-Anbindungen",
      "Automatisierte Kundenkommunikation, z. B. Bestätigungen und Erinnerungen",
      "Datenverarbeitung und Synchronisierung zwischen Datenbanken",
      "Automatisierte Termin- und Buchungsprozesse",
      "Überwachung, Fehlermeldungen und Dokumentation der Abläufe",
    ],
    example: "auftragsabwicklung",
    benefits: [
      {
        title: "Weniger Handarbeit",
        text: "Routineschritte laufen automatisch. Ihr Team kümmert sich um die Fälle, die Aufmerksamkeit brauchen.",
      },
      {
        title: "Weniger Übertragungsfehler",
        text: "Daten werden einmal erfasst und unverändert weitergegeben.",
      },
      {
        title: "Stabil im Betrieb",
        text: "Fehler im Ablauf werden gemeldet, statt unbemerkt liegen zu bleiben.",
      },
    ],
    related: ["/loesungen/crm-automatisierung", "/loesungen/termin-buchungssysteme", "/leistungen/ki-entwicklung"],
    ctaText:
      "Nennen Sie uns den Ablauf, der Ihr Team am meisten Zeit kostet. Wir prüfen, wie er sich automatisieren lässt.",
  },
  {
    kind: "leistung",
    slug: "webentwicklung",
    sticky: "Website endlich neu machen!!",
    name: "Webentwicklung",
    short: "Unternehmenswebsites, Webanwendungen und Kundenportale, technisch sauber umgesetzt.",
    title: "Webentwicklung: Websites, Webanwendungen und Portale",
    metaTitle: "Webentwicklung, Website-Relaunch & Webanwendungen",
    metaDescription:
      "QonteX entwickelt Unternehmenswebsites, Landingpages, Webanwendungen und Kundenportale: schnell, für jedes Gerät, mit technischer SEO und Schnittstellen.",
    intro:
      "Wir entwickeln Websites und Webanwendungen, die schnell laden, auf jedem Gerät funktionieren und mit Ihren übrigen Systemen verbunden sind. Vom Relaunch der Unternehmenswebsite bis zum Kundenportal mit Login.",
    audience:
      "Für Unternehmen, deren Website veraltet ist, langsam lädt oder Anfragen nicht weiterverarbeitet, und für alle, die eine eigene Webanwendung planen.",
    problems: [
      "Die Website lädt langsam und ist auf dem Smartphone schwer zu bedienen.",
      "Besucher verstehen nicht schnell genug, was Ihr Unternehmen anbietet.",
      "Anfragen aus dem Kontaktformular landen ungeordnet im Postfach.",
    ],
    scopeTitle: "Was wir umsetzen",
    scope: [
      "Professionelle Unternehmenswebsites",
      "Landingpages für Angebote und Kampagnen",
      "Website-Relaunch und Optimierung bestehender Seiten",
      "Webanwendungen und Kundenportale",
      "Performance-Optimierung und technische SEO",
      "Formulare mit Anbindung an CRM und E-Mail",
      "Schnittstellen und individuelle Funktionen",
    ],
    example: "websiteanfrage",
    benefits: [
      {
        title: "Schnell und barrierearm",
        text: "Kurze Ladezeiten, klare Struktur und gute Bedienbarkeit auf jedem Gerät.",
      },
      {
        title: "Technisch auffindbar",
        text: "Saubere Seitenstruktur, Metadaten und strukturierte Daten als Grundlage für Suchmaschinen.",
      },
      {
        title: "Verbunden",
        text: "Formulare und Funktionen übergeben Daten direkt an Ihre Systeme.",
      },
    ],
    related: ["/leistungen/softwareentwicklung", "/leistungen/seo-marketingautomatisierung", "/loesungen/ki-chatbots"],
    reference: true,
    ctaText:
      "Zeigen Sie uns Ihre aktuelle Website oder Ihre Idee für eine Webanwendung. Wir besprechen, welcher Umfang sinnvoll ist.",
  },
  {
    kind: "leistung",
    slug: "softwareentwicklung",
    sticky: "Excel-Liste stürzt dauernd ab",
    name: "Softwareentwicklung",
    short: "Individuelle Anwendungen, interne Tools und SaaS-Plattformen für Ihre Prozesse.",
    title: "Individuelle Softwareentwicklung für Unternehmen",
    metaTitle: "Individuelle Softwareentwicklung, SaaS & Business-Tools",
    metaDescription:
      "Individuelle Software von QonteX: interne Unternehmenssoftware, Dashboards, Verwaltungs- und Buchungssysteme, datenbankgestützte Anwendungen und SaaS.",
    intro:
      "Wenn Standardsoftware nicht zu Ihren Abläufen passt, entwickeln wir Anwendungen, die genau das abbilden, was Ihr Unternehmen braucht. Von internen Tools über Dashboards bis zur SaaS-Plattform.",
    audience:
      "Für Unternehmen, die mit Excel-Listen, Insellösungen oder Standardsoftware arbeiten, die ihre Prozesse nur zum Teil abbildet.",
    problems: [
      "Wichtige Abläufe hängen an Tabellen, die nur eine Person wirklich versteht.",
      "Standardsoftware zwingt das Team zu Umwegen.",
      "Kennzahlen werden für jeden Bericht von Hand zusammengetragen.",
    ],
    scopeTitle: "Was wir entwickeln",
    scope: [
      "Interne Unternehmenssoftware und Business-Tools",
      "Dashboards und Administrationssysteme",
      "Buchungs- und Verwaltungssysteme",
      "Datenbankgestützte Anwendungen",
      "SaaS-Plattformen",
      "Schnittstellen zu bestehender Software",
      "Skalierbare Architektur, Hosting und Wartung",
    ],
    example: "verwaltung",
    benefits: [
      {
        title: "Passt zu Ihrem Ablauf",
        text: "Die Software bildet Ihre Prozesse ab, statt Ihr Team an fremde Vorgaben anzupassen.",
      },
      {
        title: "Schrittweise entwickelt",
        text: "Wir starten mit dem Kern, nehmen ihn in Betrieb und erweitern anhand der echten Nutzung.",
      },
      {
        title: "Wartbar aufgebaut",
        text: "Klare Architektur und Dokumentation, damit die Anwendung mit Ihrem Unternehmen wachsen kann.",
      },
    ],
    related: ["/loesungen/business-tools", "/loesungen/termin-buchungssysteme", "/leistungen/webentwicklung"],
    ctaText:
      "Beschreiben Sie uns den Ablauf, für den Sie eine eigene Anwendung brauchen. Wir skizzieren mit Ihnen den ersten sinnvollen Umfang.",
  },
  {
    kind: "leistung",
    slug: "seo-marketingautomatisierung",
    sticky: "Warum findet uns keiner bei Google?",
    name: "SEO & Marketingautomatisierung",
    short: "SEO-Automatisierung, Lead-Management und Marketing-Workflows, die regelmäßig laufen.",
    title: "SEO, Marketingautomatisierung und digitale Kundengewinnung",
    metaTitle: "SEO und Marketingautomatisierung für Unternehmen",
    metaDescription:
      "SEO-Agenten, Lead-Management, Marketing-Workflows und Conversion-Optimierung: QonteX automatisiert Marketing und SEO. Ohne Ranking-Versprechen.",
    intro:
      "Wir automatisieren die wiederkehrenden Aufgaben in Marketing und Vertrieb: SEO-Analysen, Lead-Erfassung, Nachverfolgung und Auswertungen. Strategie und Freigaben bleiben bei Ihrem Team.",
    audience:
      "Für Unternehmen, die online gefunden werden und Anfragen strukturiert bearbeiten möchten, aber keine Zeit für regelmäßige Routinearbeit im Marketing haben.",
    problems: [
      "SEO und Marketing passieren nur, wenn gerade Zeit ist.",
      "Anfragen aus verschiedenen Kanälen werden unterschiedlich oder gar nicht nachverfolgt.",
      "Auswertungen werden von Hand aus mehreren Tools zusammengetragen.",
    ],
    scopeTitle: "Was wir umsetzen",
    scope: [
      "Technische SEO-Prüfungen und laufendes Monitoring",
      "SEO-Agenten für Recherche, Analyse und Content-Briefings",
      "Lead-Management: Erfassung, Bewertung und Übergabe an den Vertrieb",
      "Marketing-Workflows, z. B. E-Mail-Strecken mit Einwilligung",
      "Automatisierte Kampagnenprozesse von der Vorbereitung bis zur Auswertung",
      "Conversion-Optimierung von Landingpages und Formularen",
      "Berichte, die sich automatisch aktualisieren",
    ],
    note: {
      title: "Ohne Ranking-Versprechen",
      text: "Platzierungen bei Google kann niemand seriös garantieren. KI-gestützte Entwürfe prüfen Menschen vor der Veröffentlichung, Werbe-E-Mails gehen nur an Empfänger mit Einwilligung.",
    },
    example: "leadmanagement",
    benefits: [
      {
        title: "Regelmäßig statt sporadisch",
        text: "Feste Abläufe sorgen dafür, dass Marketing auch in vollen Wochen stattfindet.",
      },
      {
        title: "Anfragen im Blick",
        text: "Jede Anfrage wird erfasst und einer zuständigen Person zugeordnet.",
      },
      {
        title: "Menschen entscheiden",
        text: "KI liefert Vorarbeit und Vorschläge. Was veröffentlicht oder versendet wird, geben Sie frei.",
      },
    ],
    related: ["/loesungen/crm-automatisierung", "/leistungen/webentwicklung", "/leistungen/ki-entwicklung"],
    ctaText: "Lassen Sie uns ansehen, wo in Ihrem Marketing und Vertrieb heute Handarbeit steckt.",
  },
  {
    kind: "leistung",
    slug: "digitalisierung",
    sticky: "Wo fangen wir überhaupt an??",
    name: "Digitalisierung",
    short: "Beratung und Umsetzung für Betriebe, die noch viel auf Papier und in Excel machen.",
    title: "Digitalisierung für kleine und mittlere Unternehmen",
    metaTitle: "Digitalisierung für kleine Unternehmen: Beratung",
    metaDescription:
      "Digitalisierungsberatung für kleine und mittlere Unternehmen: Abläufe ansehen, sinnvolle Reihenfolge festlegen, Schritt für Schritt umsetzen.",
    intro:
      "Digitalisierung heißt für uns: weniger Papier, weniger Doppelarbeit, ein gemeinsamer Stand für alle. Wir sehen uns an, wie bei Ihnen gearbeitet wird, und sagen Ihnen, was sich zuerst lohnt und was warten kann.",
    audience:
      "Für Betriebe, die wissen, dass sich etwas ändern muss, aber nicht, womit sie anfangen sollen.",
    problems: [
      "Aufträge, Zeiten und Material stehen auf Zetteln, die abends jemand überträgt.",
      "Es gibt mehrere Programme, aber keines weiß vom anderen.",
      "Wichtige Abläufe kennt nur eine Person.",
      "Angebote für neue Software sind da, aber niemand kann sie vergleichen.",
    ],
    scopeTitle: "Was wir für Sie tun",
    scope: [
      "Bestandsaufnahme Ihrer Abläufe und Programme",
      "Liste der Möglichkeiten mit Nutzen, Aufwand und Reihenfolge",
      "Auswahl passender Software, wo ein fertiges Programm reicht",
      "Ablösung von Papierformularen und Excel-Listen",
      "Verbindung vorhandener Programme",
      "Umsetzung eigener Anwendungen, wo nichts Fertiges passt",
      "Einweisung Ihres Teams und Begleitung nach dem Start",
    ],
    example: "einsatzbericht",
    benefits: [
      { title: "Klare Reihenfolge", text: "Sie wissen, was als Nächstes dran ist und warum." },
      { title: "Kein Großprojekt", text: "Ein Ablauf nach dem anderen, während der Betrieb weiterläuft." },
      { title: "Beratung und Umsetzung", text: "Wer den Plan macht, setzt ihn auch um und merkt, ob er taugt." },
    ],
    related: ["/leistungen/prozessautomatisierung", "/loesungen/business-tools", "/leistungen/softwareentwicklung"],
    ctaText: "Beschreiben Sie, wie ein Auftrag bei Ihnen heute durch den Betrieb läuft. Wir sagen Ihnen, wo wir anfangen würden.",
  },
];

export const LOESUNGEN: Offer[] = [
  {
    kind: "loesung",
    slug: "ki-agenten",
    sticky: "Wer beantwortet die 40 Mails??",
    name: "KI-Agenten",
    short: "Programme, die Anfragen verstehen und Aufgaben selbst erledigen, mit klaren Grenzen.",
    title: "Individuelle KI-Agenten für Ihr Unternehmen",
    metaTitle: "KI-Agenten entwickeln lassen für Ihr Unternehmen",
    metaDescription:
      "KI-Agenten, die Anfragen beantworten, Termine eintragen und Ihr CRM aktuell halten. Individuell entwickelt, mit festen Grenzen und Übergabe an Ihr Team.",
    intro:
      "Ein KI-Agent ist ein Programm, das frei formulierte Anfragen versteht und daraufhin handelt: nachsehen, eintragen, antworten, weitergeben. Wir entwickeln Agenten für eine klar umrissene Aufgabe in Ihrem Betrieb und verbinden sie mit Ihren Programmen.",
    audience:
      "Für Unternehmen, in denen täglich ähnliche Anfragen ankommen, die jemand lesen, nachschlagen und beantworten muss.",
    problems: [
      "Das Postfach ist morgens voll, und die Hälfte sind dieselben Fragen.",
      "Für eine Antwort muss jemand in drei Programmen nachsehen.",
      "Nach jedem Telefonat bleibt die Notiz liegen, statt ins System zu kommen.",
    ],
    scopeTitle: "Was dazugehört",
    scope: [
      "Auswahl der Aufgabe, mit der sich der Anfang lohnt",
      "Regeln, was der Agent darf und wann er übergibt",
      "Anbindung an E-Mail, Kalender, CRM, Shop oder Branchensoftware",
      "Wissensbasis aus Ihren eigenen Unterlagen",
      "Testphase, in der Ihr Team jeden Vorschlag freigibt",
      "Protokoll aller Schritte und Begrenzung der laufenden Kosten",
      "Betrieb, Überwachung und Verbesserung",
    ],
    note: {
      title: "Ein Mensch bleibt zuständig",
      text: "Reklamationen, Preise im Einzelfall und alles mit rechtlichen Folgen entscheidet Ihr Team. Der Agent bereitet vor und gibt sich gegenüber Kunden als KI zu erkennen.",
    },
    example: "geschaeftsprozesse",
    benefits: [
      { title: "Erledigt statt beantwortet", text: "Der Termin steht im Kalender, die Anfrage im System, nicht nur im Chat." },
      { title: "Arbeitet mit Ihren Programmen", text: "Kein weiteres Fenster, das jemand im Blick behalten muss." },
      { title: "Sie behalten die Regeln", text: "Was der Agent selbst erledigt, erweitern Sie erst, wenn er sich bewährt hat." },
    ],
    related: ["/loesungen/whatsapp-automatisierung", "/loesungen/ki-chatbots", "/leistungen/ki-entwicklung", "/loesungen/crm-automatisierung"],
    ctaText: "Nennen Sie uns eine Aufgabe, die jeden Tag gleich abläuft. Wir sagen Ihnen, ob ein Agent sie übernehmen kann.",
  },
  {
    kind: "loesung",
    slug: "ki-chatbots",
    sticky: "Öffnungszeiten?? Heute zum 5. Mal",
    name: "KI-Chatbots",
    short: "Assistent auf Ihrer Website, der Fragen beantwortet und Anliegen vollständig übergibt.",
    title: "KI-Chatbot für Ihre Website und Ihren Kundenservice",
    metaTitle: "KI-Chatbot für Unternehmen entwickeln lassen",
    metaDescription:
      "Ein KI-Chatbot für Website und Kundenservice, der aus Ihren Inhalten antwortet, Anliegen vollständig aufnimmt und schwierige Fälle ans Team übergibt.",
    intro:
      "Ein KI-Chatbot beantwortet wiederkehrende Fragen direkt auf Ihrer Website, rund um die Uhr und auf Basis Ihrer eigenen Informationen. Was er nicht klären kann, übergibt er mit allen Angaben an Ihr Team.",
    audience: "Für Unternehmen, die viele ähnliche Kundenfragen per Telefon, E-Mail oder Chat erhalten.",
    problems: [
      "Dieselben Fragen zu Preisen, Abläufen oder Lieferzeiten kosten täglich Zeit.",
      "Anfragen am Abend oder am Wochenende bleiben bis zum nächsten Werktag liegen.",
      "Bei Rückfragen fehlen wichtige Angaben, und es braucht weitere Nachrichten.",
    ],
    scopeTitle: "Was dazugehört",
    scope: [
      "Chatbot für Ihre Website",
      "Auf Wunsch derselbe Assistent in WhatsApp und Instagram",
      "Wissensbasis aus Ihren Inhalten, z. B. Leistungen, Preise und häufige Fragen",
      "Erfassung von Anliegen mit allen nötigen Angaben",
      "Übergabe an Mitarbeiter per E-Mail, CRM oder Ticketsystem",
      "Regeln, was der Chatbot beantworten darf und was nicht",
      "Auswertung häufiger Fragen zur laufenden Verbesserung",
    ],
    note: {
      title: "Gekennzeichnet und begrenzt",
      text: "Der Chatbot gibt sich als KI-Assistent zu erkennen und antwortet nur auf Grundlage der Informationen, die Sie freigeben.",
    },
    example: "kundenservice",
    benefits: [
      { title: "Sofort erreichbar", text: "Kunden erhalten auch außerhalb der Geschäftszeiten eine Antwort." },
      { title: "Vollständige Anliegen", text: "Der Chatbot fragt fehlende Angaben nach, bevor er übergibt." },
      { title: "Klare Übergabe", text: "Was der Chatbot nicht sicher beantworten kann, geht an einen Menschen." },
    ],
    related: ["/loesungen/whatsapp-automatisierung", "/loesungen/ki-agenten", "/loesungen/telefon-ki"],
    ctaText: "Bringen Sie zum Gespräch die zehn Fragen mit, die Ihr Team am häufigsten beantwortet. Wir zeigen Ihnen, wie ein Chatbot damit umgehen würde.",
  },
  {
    kind: "loesung",
    slug: "whatsapp-automatisierung",
    sticky: "37 ungelesene Chats!!",
    name: "WhatsApp-Automatisierung",
    short: "Termine, Anfragen und Auskünfte per WhatsApp, mit Übergabe an Ihr Team.",
    title: "WhatsApp-Automatisierung für Ihren Betrieb",
    metaTitle: "WhatsApp-Automatisierung und WhatsApp-Chatbot",
    metaDescription:
      "WhatsApp-Automatisierung für Betriebe: Ein KI-Assistent beantwortet Fragen, nimmt Anfragen mit Fotos auf, bucht Termine und übergibt an Ihr Team.",
    intro:
      "Viele Kunden schreiben lieber, als anzurufen. Ein WhatsApp-Assistent beantwortet ihre Fragen, nimmt Anfragen mit allen Angaben auf und trägt Termine ein. Ihr Team liest mit und übernimmt, sobald es persönlich wird.",
    audience:
      "Für Betriebe, bei denen WhatsApp längst ein Hauptkanal ist, aber an einem einzigen Handy hängt.",
    problems: [
      "Nachrichten liegen auf dem Handy des Chefs, und niemand sonst sieht sie.",
      "Kunden schreiben abends und warten bis zum nächsten Tag.",
      "Termine werden im Chat abgesprochen und danach vergessen einzutragen.",
    ],
    scopeTitle: "Was dazugehört",
    scope: [
      "Einrichtung der WhatsApp-Business-Plattform mit Ihrer Nummer",
      "Assistent, der frei formulierte Nachrichten versteht",
      "Anbindung an Kalender, Shop oder CRM",
      "Gemeinsamer Posteingang für Ihr Team",
      "Vorlagen für Bestätigungen und Erinnerungen",
      "Einwilligung und Abmeldung nach den Regeln von WhatsApp",
      "Auswertung: was gefragt wird und wo ein Mensch helfen musste",
    ],
    note: {
      title: "Baukasten oder einrichten lassen?",
      text: "Für feste Antworten auf wenige Fragen reicht die WhatsApp-Business-App oder ein Baukasten. Individuell wird es sinnvoll, wenn der Assistent in Ihre Systeme schauen, Termine buchen oder frei formulierte Fragen verstehen soll.",
    },
    example: "kundenservice",
    benefits: [
      { title: "Antwort auch am Abend", text: "Einfache Fragen sind geklärt, bevor der Laden wieder öffnet." },
      { title: "Alle sehen denselben Stand", text: "Der Chat gehört dem Betrieb, nicht einem einzelnen Handy." },
      { title: "Vollständige Angaben", text: "Name, Anliegen, Foto und Wunschtermin sind da, wenn Ihr Team übernimmt." },
    ],
    related: ["/loesungen/termin-buchungssysteme", "/loesungen/ki-agenten", "/loesungen/telefon-ki"],
    ctaText: "Erzählen Sie uns, was Kunden Ihnen heute per WhatsApp schreiben. Wir zeigen Ihnen, was davon ein Assistent übernehmen kann.",
  },
  {
    kind: "loesung",
    slug: "telefon-ki",
    sticky: "Anruf verpasst, 21:40 Uhr",
    name: "KI-Telefonassistent",
    short: "Voice Agents, die Anrufe annehmen, Anliegen aufnehmen und Termine vereinbaren.",
    title: "KI-Telefonassistent: Anrufe annehmen, auch wenn niemand frei ist",
    metaTitle: "KI-Telefonassistent für Unternehmen und Betriebe",
    metaDescription:
      "Ein KI-Telefonassistent nimmt Anrufe an, beantwortet Standardfragen, erfasst Anliegen und vereinbart Termine, mit Übergabe an Ihr Team.",
    intro:
      "Ein KI-Telefonassistent, kurz Telefon-KI, nimmt Anrufe an, wenn Ihr Team im Gespräch, im Termin oder unterwegs ist. Er beantwortet Standardfragen, nimmt Anliegen strukturiert auf und trägt Termine direkt in Ihren Kalender ein.",
    audience:
      "Für Betriebe, bei denen das Telefon oft klingelt, während niemand rangehen kann: Praxen, Werkstätten, Handwerks- und Dienstleistungsbetriebe.",
    problems: [
      "Anrufe gehen verloren, während Mitarbeiter mit Kunden beschäftigt sind.",
      "Nachrichten auf dem Anrufbeantworter sind unvollständig.",
      "Terminvereinbarungen am Telefon binden viel Arbeitszeit.",
    ],
    scopeTitle: "Was dazugehört",
    scope: [
      "Gesprächsführung auf Deutsch mit natürlicher Stimme",
      "Antworten auf häufige Fragen",
      "Aufnahme von Anliegen mit Rückrufnummer",
      "Terminvereinbarung mit Anbindung an Ihren Kalender",
      "Weiterleitung dringender Anrufe an Mitarbeiter",
      "Gesprächszusammenfassung per E-Mail oder im CRM",
      "Festgelegte Hinweise an Anrufer und Regeln zum Datenschutz",
    ],
    note: {
      title: "Offen gegenüber Anrufern",
      text: "Die Telefon-KI sagt zu Beginn, dass ein KI-System das Gespräch führt. Wie mit Gesprächsdaten umgegangen wird, legen wir gemeinsam mit Ihnen fest.",
    },
    example: "terminplanung",
    benefits: [
      { title: "Weniger verpasste Anrufe", text: "Auch wenn niemand frei ist, wird das Anliegen aufgenommen." },
      { title: "Strukturierte Notizen", text: "Sie erhalten Name, Rückrufnummer und Anliegen in einheitlicher Form." },
      { title: "Ruhigeres Arbeiten", text: "Ihr Team wird seltener aus der laufenden Arbeit gerissen." },
    ],
    related: ["/loesungen/termin-buchungssysteme", "/loesungen/whatsapp-automatisierung", "/loesungen/ki-agenten"],
    ctaText: "Erzählen Sie uns, welche Anrufe bei Ihnen am häufigsten eingehen. Wir zeigen Ihnen, wie eine Telefon-KI damit umgeht.",
  },
  {
    kind: "loesung",
    slug: "crm-automatisierung",
    sticky: "Wer hat Herrn Wolf zuletzt angerufen?",
    name: "CRM-Automatisierung",
    short: "Anfragen, Kontakte und Aufgaben automatisch im CRM erfassen und nachverfolgen.",
    title: "CRM-Automatisierung: Anfragen strukturiert nachverfolgen",
    metaTitle: "CRM-Automatisierung & CRM-Integration",
    metaDescription:
      "QonteX automatisiert Ihr CRM: Anfragen aus Website, E-Mail und Telefon werden automatisch erfasst, zugeordnet und nachverfolgt.",
    intro:
      "Wir verbinden Ihr CRM mit Website, E-Mail, Telefon und weiteren Systemen. Neue Anfragen werden automatisch angelegt, der richtigen Person zugewiesen und mit Erinnerungen nachverfolgt.",
    audience:
      "Für Unternehmen, die ein CRM nutzen oder einführen möchten und deren Kontakte heute teils in Postfächern, Tabellen oder Notizen liegen.",
    problems: [
      "Anfragen kommen über mehrere Kanäle und werden unterschiedlich erfasst.",
      "Nachfassen hängt davon ab, dass jemand daran denkt.",
      "Das CRM ist unvollständig, weil Daten von Hand nachgetragen werden müssen.",
    ],
    scopeTitle: "Was dazugehört",
    scope: [
      "Auswahl oder Prüfung des passenden CRM",
      "Automatische Erfassung von Anfragen aus allen Kanälen",
      "Zuweisung nach festen Regeln, z. B. nach Region oder Thema",
      "Aufgaben und Erinnerungen zum Nachfassen",
      "Abgleich mit E-Mail, Kalender und Buchhaltung",
      "Bereinigung und Übernahme bestehender Kontakte",
      "Auswertungen zu Anfragen und Abschlüssen",
    ],
    example: "crmnachfassen",
    benefits: [
      { title: "Ein vollständiges Bild", text: "Alle Anfragen und Kontakte an einem Ort." },
      { title: "Zuverlässiges Nachfassen", text: "Aufgaben und Erinnerungen entstehen automatisch." },
      { title: "Weniger Pflegeaufwand", text: "Das CRM füllt sich aus den Kanälen, statt von Hand nachgetragen zu werden." },
    ],
    related: ["/leistungen/prozessautomatisierung", "/leistungen/seo-marketingautomatisierung", "/loesungen/ki-chatbots"],
    ctaText: "Zeigen Sie uns, wie Anfragen heute bei Ihnen ankommen. Wir skizzieren, wie sie automatisch im CRM landen.",
  },
  {
    kind: "loesung",
    slug: "termin-buchungssysteme",
    sticky: "Termin Fr 14 Uhr?? eintragen!",
    name: "Termin- und Buchungssysteme",
    short: "Online-Terminbuchung und Reservierungen über Website, WhatsApp oder Telefon.",
    title: "Termin- und Buchungssysteme für Website, WhatsApp und Telefon",
    metaTitle: "Online-Terminbuchung & Buchungssysteme",
    metaDescription:
      "Online-Terminbuchung und Reservierungen über Website, WhatsApp oder Telefon-KI, mit Kalenderanbindung, Bestätigungen und Erinnerungen. Von QonteX.",
    intro:
      "Kunden buchen Termine oder Reservierungen selbst: über Ihre Website, per WhatsApp oder am Telefon mit einer Telefon-KI. Bestätigungen und Erinnerungen laufen automatisch, Ihr Kalender bleibt die eine verlässliche Übersicht.",
    audience:
      "Für Unternehmen, die viele Termine oder Reservierungen vergeben, von der Praxis über Werkstatt und Handwerksbetrieb bis zu Gastronomie und Dienstleistern.",
    problems: [
      "Terminabsprachen per Telefon und E-Mail ziehen sich über mehrere Nachrichten.",
      "Kunden erscheinen nicht, weil eine Erinnerung fehlt.",
      "Buchungen aus verschiedenen Kanälen werden von Hand zusammengeführt.",
    ],
    scopeTitle: "Was dazugehört",
    scope: [
      "Online-Terminbuchung auf Ihrer Website",
      "Buchung per WhatsApp oder Telefon-KI",
      "Anbindung an Ihren bestehenden Kalender",
      "Bestätigungen, Erinnerungen und Umbuchungen",
      "Planung von Räumen, Plätzen oder Mitarbeitern",
      "Anbindung von Online-Zahlungen auf Wunsch",
      "Übersicht aller Buchungen für Ihr Team",
    ],
    example: "terminplanung",
    benefits: [
      { title: "Weniger Abstimmung", text: "Kunden sehen freie Zeiten und buchen direkt." },
      { title: "Weniger Ausfälle", text: "Automatische Erinnerungen helfen, vergessene Termine zu vermeiden." },
      { title: "Eine Übersicht", text: "Alle Buchungen aus allen Kanälen stehen in einem Kalender." },
    ],
    related: ["/loesungen/telefon-ki", "/loesungen/ki-chatbots", "/leistungen/softwareentwicklung"],
    ctaText: "Erzählen Sie uns, wie Termine bei Ihnen heute vergeben werden. Wir zeigen Ihnen, was sich davon automatisieren lässt.",
  },
  {
    kind: "loesung",
    slug: "business-tools",
    sticky: "Lagerbestand zählen!!",
    name: "Individuelle Business-Tools",
    short: "Passgenaue Anwendungen für Aufgaben, die heute in Tabellen und E-Mails stecken.",
    title: "Individuelle Business-Tools für Ihr Team",
    metaTitle: "Business-Tools, Dashboards und interne Software",
    metaDescription:
      "QonteX entwickelt individuelle Business-Tools: interne Anwendungen, Dashboards und Verwaltungsoberflächen, die Excel-Listen und Insellösungen ablösen.",
    intro:
      "Viele Unternehmen organisieren wichtige Abläufe in Tabellen, E-Mails und auf Zetteln. Wir entwickeln kompakte Anwendungen, die genau diese Aufgaben übernehmen: übersichtlich, mit Rechten für Ihr Team und angebunden an Ihre Systeme.",
    audience:
      "Für Teams, die mit gewachsenen Excel-Listen arbeiten oder Informationen aus mehreren Programmen zusammensuchen.",
    problems: [
      "Mehrere Versionen derselben Tabelle sind im Umlauf.",
      "Niemand hat einen aktuellen Überblick über offene Vorgänge.",
      "Berichte entstehen durch Kopieren aus verschiedenen Quellen.",
    ],
    scopeTitle: "Was dazugehört",
    scope: [
      "Interne Web-Anwendungen mit Benutzerrechten",
      "Dashboards mit automatisch aktualisierten Kennzahlen",
      "Erfassungsformulare für Außendienst und Team",
      "Verwaltungsoberflächen für Aufträge, Kunden und Bestände",
      "Import, Export und Schnittstellen zu bestehenden Programmen",
      "Betrieb, Updates und Weiterentwicklung",
    ],
    example: "einsatzbericht",
    benefits: [
      { title: "Eine Quelle", text: "Alle arbeiten mit demselben, aktuellen Stand." },
      { title: "Auf Ihre Aufgabe zugeschnitten", text: "Nur die Felder und Schritte, die Ihr Team wirklich braucht." },
      { title: "Erweiterbar", text: "Neue Funktionen kommen dazu, wenn sich Ihre Abläufe ändern." },
    ],
    related: ["/leistungen/softwareentwicklung", "/leistungen/prozessautomatisierung", "/loesungen/crm-automatisierung"],
    ctaText: "Schicken Sie uns die Tabelle, mit der Ihr Team heute arbeitet. Wir zeigen Ihnen, wie eine eigene Anwendung dafür aussehen kann.",
  },
];

/** Ergänzend: IT-Betreuung und Infrastruktur (bestehende Seiten, nicht im Hauptmenü) */
export const IT_OFFERS: Offer[] = IT_SERVICES.map((s) => ({
  kind: "it",
  slug: s.slug,
  name: s.name,
  short: s.teaser,
  title: s.title,
  metaTitle: s.title,
  metaDescription: s.metaDescription,
  intro: s.intro,
  audience: s.audience,
  problems: [s.problem],
  scopeTitle: s.scopeTitle,
  scope: s.scope,
  note: s.note,
  benefits: s.benefits,
  related: ["/leistungen/prozessautomatisierung", "/leistungen/softwareentwicklung"],
  ctaText: s.ctaText,
  faqs: s.faqs,
}));

/** Vertiefung zur Seite (Einsatzbeispiele, Technik, Ablauf, Fragen, Suchbegriffe) */
export const offerDetails = (o: Pick<Offer, "kind" | "slug">): OfferDetails | undefined => OFFER_DETAILS[offerHref(o)];

/** Erster Satz eines Textes (für kurze Verweise, ohne die Menütexte zu wiederholen) */
export const firstSentence = (s: string) => s.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? s;

export function offerHref(o: Pick<Offer, "kind" | "slug">): string {
  return o.kind === "loesung" ? `/loesungen/${o.slug}` : `/leistungen/${o.slug}`;
}

const ALL: Offer[] = [...LEISTUNGEN, ...LOESUNGEN, ...IT_OFFERS];

export function offerByPath(path: string): Offer | undefined {
  return ALL.find((o) => offerHref(o) === path);
}

/**
 * Frühere Adressen (bis 11/2026) → neue Seite. Die alten Seiten leiten weiter,
 * damit Links in Briefen, E-Mails und Suchmaschinen nicht ins Leere führen.
 */
export const LEGACY_LEISTUNGEN: Record<string, string> = {
  webseiten: "/leistungen/webentwicklung/",
  "seo-ki-agenten": "/leistungen/seo-marketingautomatisierung/",
  "marketing-automatisierung": "/leistungen/seo-marketingautomatisierung/",
  "online-marketing": "/leistungen/seo-marketingautomatisierung/",
  "social-media": "/leistungen/seo-marketingautomatisierung/",
  "crm-vertrieb": "/loesungen/crm-automatisierung/",
  "ki-agenten": "/loesungen/ki-agenten/",
  dashboards: "/loesungen/business-tools/",
};
