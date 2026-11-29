/* Demodaten für die Live-Demo „KI-Chatbot“: Kundengespräche der erfundenen Firma Nordlicht
   Naturkosmetik auf Instagram und WhatsApp. Aufbau wie im Chatbot, den QonteX für Hairvenly
   gebaut hat (Posteingang, Bot-Modi, Entwurf zur Freigabe, Wächter, Warteliste, Termine).
   Alle Namen, Nachrichten und Zahlen sind erfunden. */

export type Kanal = "instagram" | "whatsapp";
export type Status = "bot" | "entwurf" | "wartet" | "eskaliert" | "abgeschlossen";
export type Modus = "auto" | "assistiert" | "manuell";
export type Kategorie = "Beratung" | "Bestellstatus" | "Reklamation" | "Gewerbe" | "Verfügbarkeit" | "Termin" | "Inhaltsstoffe" | "Sonstiges";

export interface Produkt {
  name: string;
  preis: string;
  lager: string;
  farbe: string;
}

export interface Nachricht {
  von: "kunde" | "bot" | "team";
  text: string;
  zeit: string;
  /** Name der Mitarbeiterin bei Team-Antworten */
  wer?: string;
  foto?: string;
  /** Woher der Bot sein Wissen hat (wird unter der Antwort angezeigt) */
  quellen?: string[];
  produkte?: Produkt[];
  aktion?: { art: "warteliste" | "termin" | "bestellung" | "uebergabe"; text: string };
}

export interface Session {
  id: string;
  kanal: Kanal;
  name: string;
  handle: string;
  kategorie: Kategorie;
  status: Status;
  modus: Modus;
  /** Minuten seit der letzten Kundennachricht ohne Antwort */
  wartet?: number;
  nachrichten: Nachricht[];
  /** Bot-Entwurf, der auf Freigabe wartet, mit vorbereiteten Überarbeitungen */
  entwurf?: { text: string; quellen?: string[]; varianten: Record<string, string> };
  waechter?: { titel: string; text: string };
  notiz?: { wer: string; text: string };
  /** Für die Vorführung: nächste Kundennachricht und die Antwort des Bots */
  simulation?: { kunde: Nachricht; bot: Nachricht };
  ungelesen?: boolean;
}

export const BOT_NAME = "Lina";
export const FIRMA_KURZ = "Nordlicht";

const P = {
  sanddorn: { name: "Sanddorn-Gesichtsöl 30 ml", preis: "24,90 €", lager: "38 auf Lager", farbe: "from-amber-300 to-orange-500" },
  ringelblume: { name: "Ringelblumen-Creme reichhaltig", preis: "19,90 €", lager: "52 auf Lager", farbe: "from-yellow-200 to-amber-400" },
  winterbox: { name: "Nordlicht Winterbox (Öl, Creme, Lippenbalsam)", preis: "39,00 €", lager: "17 auf Lager", farbe: "from-sky-300 to-indigo-500" },
  toner: { name: "Reiswasser-Toner 150 ml", preis: "22,50 €", lager: "ausverkauft · neu ab ca. 16.02.", farbe: "from-stone-200 to-stone-400" },
  hyaluron: { name: "Hyaluron-Serum mit Aloe", preis: "26,90 €", lager: "24 auf Lager", farbe: "from-cyan-200 to-teal-400" },
} satisfies Record<string, Produkt>;

export const SESSIONS: Session[] = [
  {
    id: "jule",
    kanal: "instagram",
    name: "Jule M.",
    handle: "@jule.mrtns",
    kategorie: "Beratung",
    status: "bot",
    modus: "auto",
    ungelesen: true,
    nachrichten: [
      { von: "kunde", text: "Hey 🙂 meine Haut ist seit es kalt ist total trocken und spannt. Was würdet ihr mir empfehlen?", zeit: "09:12" },
      {
        von: "bot",
        text: "Hi Jule! Das kennen viele im Winter 😊 Für trockene, spannende Haut empfehlen wir abends ein paar Tropfen Sanddorn-Gesichtsöl und tagsüber unsere reichhaltige Ringelblumen-Creme. Beides zusammen schützt gut vor Kälte und Heizungsluft.",
        zeit: "09:12",
        quellen: ["Produktwissen: Hauttyp trocken", "Lagerbestand live"],
        produkte: [P.sanddorn, P.ringelblume],
      },
    ],
    simulation: {
      kunde: { von: "kunde", text: "Klingt gut! Gibt's die zwei auch zusammen als Set? Wäre ein Geschenk für meine Schwester 🎁", zeit: "09:14" },
      bot: {
        von: "bot",
        text: "Oh, wie lieb von dir! 🥰 Die beiden gibt es tatsächlich zusammen: in der Nordlicht Winterbox, zusätzlich mit Lippenbalsam, fertig verpackt mit Grußkarte. Bei trockener Winterhaut ist das genau das Richtige für deine Schwester. In der Black Week bekommst du mit dem Code NORDLICHT20 noch 20 % darauf.",
        zeit: "09:14",
        quellen: ["Gesprächsverlauf: Sanddorn-Öl + Ringelblumen-Creme", "Produktwissen: Sets", "Aktion: Black Week"],
        produkte: [P.winterbox],
      },
    },
  },
  {
    id: "pia",
    kanal: "instagram",
    name: "Pia L.",
    handle: "@pia.lebt.gruen",
    kategorie: "Reklamation",
    status: "entwurf",
    modus: "assistiert",
    wartet: 14,
    ungelesen: true,
    nachrichten: [
      { von: "kunde", text: "Hallo, mein Paket ist heute angekommen und das Hyaluron-Serum ist komplett ausgelaufen 😕 Bestellung NL-10471", zeit: "08:51", foto: "Foto: ausgelaufene Flasche im Karton" },
    ],
    waechter: { titel: "Reklamation mit Foto", text: "Beschädigte Ware: Ersatz oder Erstattung entscheidet das Team. Der Bot hat einen Entwurf vorbereitet." },
    entwurf: {
      text: "Hallo Pia, das tut uns wirklich leid! 😔 Danke für das Foto. Wir schicken dir heute noch kostenlos ein neues Hyaluron-Serum (Bestellung NL-10471), du musst nichts zurückschicken.",
      quellen: ["Bestellung NL-10471 (Shopify)", "Regel: Bruch/Auslaufen → Ersatz"],
      varianten: {
        kürzer: "Hallo Pia, das tut uns sehr leid! Wir schicken dir heute kostenlos ein neues Serum, zurückschicken musst du nichts.",
        "mit Gutschein":
          "Hallo Pia, das tut uns wirklich leid! 😔 Wir schicken dir heute noch kostenlos ein neues Hyaluron-Serum, du musst nichts zurückschicken. Als kleines Sorry gibt's mit dem Code SORRY10 10 % auf deine nächste Bestellung.",
        förmlicher:
          "Liebe Pia, vielen Dank für Ihre Nachricht und das Foto. Es tut uns sehr leid, dass das Serum beschädigt angekommen ist. Wir senden Ihnen noch heute kostenfrei Ersatz zu; eine Rücksendung ist nicht nötig.",
      },
    },
  },
  {
    id: "sabine",
    kanal: "whatsapp",
    name: "Sabine Köhler",
    handle: "+49 151 ··· 42",
    kategorie: "Bestellstatus",
    status: "abgeschlossen",
    modus: "auto",
    nachrichten: [
      { von: "kunde", text: "Guten Morgen, wann kommt meine Bestellung? Hab Montag bestellt.", zeit: "07:58" },
      {
        von: "bot",
        text: "Guten Morgen Sabine! Deine Bestellung NL-10482 ist gestern mit DHL losgegangen und kommt laut Sendungsverfolgung morgen (Samstag) bei dir an. Hier kannst du sie verfolgen: dhl.de/…/00340434 📦",
        zeit: "07:58",
        quellen: ["Bestellung NL-10482 (Shopify)", "DHL-Sendungsstatus"],
        aktion: { art: "bestellung", text: "Bestellung gefunden über Telefonnummer" },
      },
      { von: "kunde", text: "Super, danke!", zeit: "08:01" },
      { von: "bot", text: "Gern geschehen, viel Freude damit! ☀️", zeit: "08:01" },
    ],
  },
  {
    id: "studio",
    kanal: "whatsapp",
    name: "Hautnah Kosmetikstudio",
    handle: "+49 40 ··· 17",
    kategorie: "Gewerbe",
    status: "eskaliert",
    modus: "manuell",
    wartet: 46,
    nachrichten: [
      { von: "kunde", text: "Hallo, wir sind ein Kosmetikstudio in Hamburg und würden eure Produkte gern bei uns verkaufen. Gibt es Händlerkonditionen?", zeit: "08:20" },
      {
        von: "bot",
        text: "Hallo und danke für Ihr Interesse! Händleranfragen beantwortet bei uns Jana persönlich. Ich habe Ihre Anfrage weitergegeben, sie meldet sich heute noch bei Ihnen.",
        zeit: "08:20",
        aktion: { art: "uebergabe", text: "An Team übergeben: Gewerbe" },
      },
    ],
    notiz: { wer: "Jana", text: "Ruf ich nach 11 Uhr an, Studio passt gut (Naturkosmetik-Schwerpunkt). Konditionen wie Liste B." },
  },
  {
    id: "maxi",
    kanal: "instagram",
    name: "Maxi B.",
    handle: "@maxi_b",
    kategorie: "Verfügbarkeit",
    status: "abgeschlossen",
    modus: "auto",
    nachrichten: [
      { von: "kunde", text: "Ist der Reiswasser-Toner bald wieder da??", zeit: "Gestern" },
      {
        von: "bot",
        text: "Hi Maxi! Der Reiswasser-Toner ist gerade ausverkauft, die nächste Lieferung erwarten wir um den 16. Februar. Soll ich dich auf die Warteliste setzen? Dann schreiben wir dir, sobald er da ist.",
        zeit: "Gestern",
        quellen: ["Lagerbestand live", "Lieferung Frühjahrsware"],
        produkte: [P.toner],
      },
      { von: "kunde", text: "Ja bitte!", zeit: "Gestern" },
      { von: "bot", text: "Erledigt ✅ Du bekommst eine Nachricht, sobald er wieder da ist.", zeit: "Gestern", aktion: { art: "warteliste", text: "Warteliste: Reiswasser-Toner, 1 Stück" } },
    ],
  },
  {
    id: "helga",
    kanal: "whatsapp",
    name: "Helga Brandt",
    handle: "+49 170 ··· 08",
    kategorie: "Termin",
    status: "abgeschlossen",
    modus: "auto",
    nachrichten: [
      { von: "kunde", text: "Kann man bei Ihnen im Laden eine Hautberatung bekommen? Am liebsten Samstag.", zeit: "Gestern" },
      {
        von: "bot",
        text: "Ja, sehr gern! Die Hautberatung im Laden dauert etwa 20 Minuten und ist kostenlos. Am Samstag wären noch 10:30, 11:00 und 14:30 Uhr frei. Was passt Ihnen?",
        zeit: "Gestern",
        quellen: ["Terminkalender Laden"],
      },
      { von: "kunde", text: "11 Uhr bitte", zeit: "Gestern" },
      { von: "bot", text: "Prima, Samstag 11:00 Uhr ist für Sie eingetragen. Bis dann bei uns im Laden!", zeit: "Gestern", aktion: { art: "termin", text: "Termin: Sa 21.11., 11:00 · Hautberatung" } },
    ],
  },
  {
    id: "lena",
    kanal: "instagram",
    name: "Lena S.",
    handle: "@lenamakeup",
    kategorie: "Inhaltsstoffe",
    status: "bot",
    modus: "auto",
    nachrichten: [
      { von: "kunde", text: "Ich hab eine Nussallergie. Ist im Sanddorn-Öl irgendwas mit Nüssen drin?", zeit: "08:37" },
      {
        von: "bot",
        text: "Gute Frage, Lena! Laut Inhaltsstoffliste enthält das Sanddorn-Gesichtsöl Jojobaöl, Sanddornfruchtöl, Squalan und Vitamin E, aber keine Nussöle. Bei einer Allergie sprich bitte trotzdem kurz mit deiner Ärztin, bevor du etwas Neues ausprobierst.",
        zeit: "08:37",
        quellen: ["Inhaltsstoffliste (INCI) Sanddorn-Öl", "Regel: Allergie → Hinweis Ärztin"],
      },
    ],
  },
  {
    id: "story",
    kanal: "instagram",
    name: "Nele R.",
    handle: "@nele.reist",
    kategorie: "Sonstiges",
    status: "abgeschlossen",
    modus: "auto",
    nachrichten: [
      { von: "kunde", text: "[hat euch in ihrer Story erwähnt]", zeit: "Gestern" },
      { von: "bot", text: "Danke fürs Teilen, Nele! 💛", zeit: "Gestern", quellen: ["Regel: Story-Erwähnung → kurzer Dank, kein Alarm"] },
    ],
  },
];

export const STATUS_INFO: Record<Status, { label: string; cls: string; dot: string }> = {
  bot: { label: "Bot aktiv", cls: "bg-emerald-50 text-emerald-700 ring-emerald-200", dot: "bg-emerald-500" },
  entwurf: { label: "Entwurf wartet", cls: "bg-violet-50 text-violet-700 ring-violet-200", dot: "bg-violet-500" },
  wartet: { label: "Wartet auf Team", cls: "bg-amber-50 text-amber-800 ring-amber-200", dot: "bg-amber-500" },
  eskaliert: { label: "An Team übergeben", cls: "bg-rose-50 text-rose-700 ring-rose-200", dot: "bg-rose-500" },
  abgeschlossen: { label: "Abgeschlossen", cls: "bg-neutral-100 text-neutral-600 ring-neutral-200", dot: "bg-neutral-400" },
};

export const MODUS_INFO: Record<Modus, { label: string; text: string }> = {
  auto: { label: "Auto-Antwort", text: "Bot antwortet bei neuen Nachrichten automatisch." },
  assistiert: { label: "Assistiert", text: "Bot bereitet einen Entwurf vor, das Team gibt ihn frei." },
  manuell: { label: "Du übernimmst", text: "Bot schweigt, das Team antwortet selbst." },
};

// ── Statistik ────────────────────────────────────────────────────────────────

export const STATISTIK = {
  zeitraum: "letzte 30 Tage",
  gespraeche: 1_284,
  nachrichten: 4_917,
  automatisch: 0.81,
  antwortBot: "12 Sekunden",
  antwortVorher: "3 Std. 20 Min.",
  uebergaben: 244,
  kostenGesamt: 58.4,
  kostenProGespraech: 0.045,
  stundenGespart: 96,
  verkaeufe: 63,
  umsatzAusChats: 4_830,
};

/** Nachrichten pro Tag (Bot / Team), 30 Tage bis zum 20.11. — Black Week kündigt sich an. */
export const VERLAUF: Array<{ tag: string; bot: number; team: number }> = (() => {
  const basis = [118, 131, 124, 109, 96, 142, 151, 133, 128, 120, 105, 99, 147, 158, 139, 131, 127, 112, 104, 156, 163, 149, 141, 138, 121, 117, 171, 186, 194, 208];
  return basis.map((n, i) => {
    const d = new Date(Date.UTC(2026, 9, 22 + i));
    const team = Math.round(n * (0.24 - i * 0.002) + ((i * 7) % 5));
    return { tag: d.toISOString().slice(0, 10), bot: n - team, team };
  });
})();

export const THEMEN: Array<{ thema: Kategorie; anteil: number; auto: number }> = [
  { thema: "Beratung", anteil: 0.31, auto: 0.86 },
  { thema: "Bestellstatus", anteil: 0.24, auto: 0.97 },
  { thema: "Verfügbarkeit", anteil: 0.14, auto: 0.93 },
  { thema: "Inhaltsstoffe", anteil: 0.11, auto: 0.88 },
  { thema: "Termin", anteil: 0.07, auto: 0.9 },
  { thema: "Reklamation", anteil: 0.06, auto: 0.18 },
  { thema: "Gewerbe", anteil: 0.03, auto: 0.05 },
  { thema: "Sonstiges", anteil: 0.04, auto: 0.71 },
];

export const WAECHTER: Array<{ zeit: string; titel: string; text: string; stufe: "rot" | "gelb" }> = [
  { zeit: "08:51", titel: "Reklamation mit Foto", text: "Pia L. · Serum ausgelaufen · Entwurf liegt bereit", stufe: "rot" },
  { zeit: "08:20", titel: "Händleranfrage", text: "Hautnah Kosmetikstudio · an Jana übergeben", stufe: "gelb" },
  { zeit: "Gestern", titel: "Kundin wartet 45 Min.", text: "Frage zu Versand in die Schweiz · erledigt von Tom", stufe: "gelb" },
];

/** Vorschläge, die der Bot aus Antworten des Teams gelernt hat. */
export const LERNEN: Array<{ frage: string; antwort: string; von: string; haeufig: number }> = [
  { frage: "Versendet ihr auch in die Schweiz?", antwort: "Ja, ab 49 € Bestellwert für 9,90 €. Zoll und Einfuhrsteuer übernehmen wir, die Lieferung dauert 4–6 Werktage.", von: "Tom", haeufig: 9 },
  { frage: "Ist die Winterbox vegan?", antwort: "Fast: Öl und Creme sind vegan, der Lippenbalsam enthält Bienenwachs. Eine komplett vegane Box stellen wir dir gern zusammen.", von: "Jana", haeufig: 6 },
];

export const KOSTEN: Array<{ zweck: string; eur: number }> = [
  { zweck: "Antworten schreiben", eur: 37.9 },
  { zweck: "Wächter-Analyse", eur: 8.2 },
  { zweck: "Entwürfe fürs Team", eur: 6.6 },
  { zweck: "Kategorisierung", eur: 3.1 },
  { zweck: "Lernen aus Team-Antworten", eur: 2.6 },
];
