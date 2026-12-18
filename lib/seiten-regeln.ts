/* ==================================================================
   Seiten des SEO-Piloten: Aufbau und Prüfregeln.

   Diese Datei importiert absichtlich nichts. Sie wird von der Website
   (lib/seiten.ts) UND vom Piloten (scripts/seo-pilot/*.mjs, direkt mit
   Node) benutzt. Alles Weitere kommt als Argument herein.
   Anleitung: docs/SEO-PILOT.md
   ================================================================== */

export type Abschnitt = {
  ueberschrift: string;
  absaetze: string[];
  /* Optionale Aufzählung unter den Absätzen */
  punkte?: string[];
};

export type Frage = { frage: string; antwort: string };

/* Notizzettel im Seitenkopf (Konzept „Von Zettel zu System“): so klingt das Problem
   heute auf einem Zettel, und so steht es danach als erledigte Zeile im System. */
export type Zettel = { hand: string; zeile: string; stand: string };

/* Beleg für eine Aussage, die nicht von QonteX selbst stammt. Nur https, mit Abrufdatum. */
export type Quelle = { titel: string; herausgeber: string; url: string; abgerufen: string };

/* Bereiche des Ratgebers. Der Schlüssel ist zugleich die Adresse: /ratgeber/<schluessel>/ */
export const KATEGORIEN = {
  "kuenstliche-intelligenz": "Künstliche Intelligenz",
  automatisierung: "Automatisierung",
  digitalisierung: "Digitalisierung",
  webentwicklung: "Websites",
  seo: "Google und KI-Suche",
  marketing: "Marketing und Vertrieb",
  softwareentwicklung: "Software",
} as const;
export type Kategorie = keyof typeof KATEGORIEN;
export const istKategorie = (k: unknown): k is Kategorie => typeof k === "string" && Object.hasOwn(KATEGORIEN, k);

export type Seite = {
  /* Adresse: art „landingpage“ → /<slug>/, art „ratgeber“ → /ratgeber/<slug>/ */
  slug: string;
  art: "landingpage" | "ratgeber";
  /* Der Suchbegriff, für den die Seite gefunden werden soll */
  suchbegriff: string;
  /* Kurzer Name für Pfadnavigation und Listen */
  kurz: string;
  /* Überschrift (h1) */
  titel: string;
  /* Titel im Browser-Tab und bei Google, ohne „| QonteX“ */
  seitentitel: string;
  /* Beschreibung bei Google */
  beschreibung: string;
  /* Ein, zwei Sätze unter der Überschrift */
  einleitung: string;
  /* Nur Ratgeber, dort Pflicht: Bereich und die direkte Antwort auf die Suchfrage in zwei, drei Sätzen */
  kategorie?: Kategorie;
  antwort?: string;
  zettel: Zettel;
  abschnitte: Abschnitt[];
  /* Optionale Liste zum Abhaken am Ende des Textes */
  checkliste?: { titel: string; punkte: string[] };
  /* Belege für Aussagen von außen. Pflicht, sobald der Text auf eine Stelle oder Regel verweist. */
  quellen?: Quelle[];
  fragen: Frage[];
  /* Pfad der passenden Leistung oder Lösung aus lib/offers.ts, z. B. "/loesungen/ki-chatbots".
     Die Seite verlinkt dorthin, und die Leistungsseite verlinkt zurück. */
  angebot?: string;
  /* Branche aus lib/branchen.ts (slug). Die Branchenseite verlinkt dann auf diese Seite. */
  branche?: string;
  /* Slugs anderer Seiten des Piloten, die unten verlinkt werden */
  verwandt: string[];
  /* JJJJ-MM-TT */
  veroeffentlicht: string;
  aktualisiert?: string;
  /* Wer die Seite geschrieben hat */
  quelle: "redaktion" | "autopilot";
};

export const seitenPfad = (s: Pick<Seite, "art" | "slug">) =>
  s.art === "ratgeber" ? `/ratgeber/${s.slug}/` : `/${s.slug}/`;

/* Alle Fließtexte einer Seite, in Lesereihenfolge (ohne Zettel) */
export function alleTexte(s: Seite) {
  return [
    s.titel,
    s.seitentitel,
    s.beschreibung,
    s.kurz,
    s.einleitung,
    ...(s.antwort ? [s.antwort] : []),
    ...s.abschnitte.flatMap((a) => [a.ueberschrift, ...a.absaetze, ...(a.punkte ?? [])]),
    ...(s.checkliste ? [s.checkliste.titel, ...s.checkliste.punkte] : []),
    ...s.fragen.flatMap((f) => [f.frage, f.antwort]),
  ];
}

/* Wörter im sichtbaren Text (Einleitung, Abschnitte, Fragen) */
export function woerter(s: Seite) {
  return alleTexte(s)
    .slice(4)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}

/* ---------- Prüfregeln ----------
   Jede Seite (von Hand oder vom Piloten) muss diese Regeln bestehen, sonst
   bricht der Build ab und nichts geht online. */

/* Aussagen, die QonteX nicht belegen kann oder nicht versprechen will, und
   Formulierungen, die nach KI-Text klingen. Kleinschreibung, als Wortanfang geprüft. */
export const verboteneWoerter = [
  "günstigste",
  "billigste",
  "testsieger",
  "nr. 1",
  "nummer 1",
  "nummer eins",
  "marktführer",
  "führender anbieter",
  "führende agentur",
  "garantie",
  "zertifiziert",
  "dsgvo-konform",
  "dsgvo konform",
  "rechtssicher",
  "abmahnsicher",
  "kostenlos",
  "gratis",
  "nahtlos",
  "maßgeschneidert",
  "nächste level",
  "rundum-sorglos",
  "in der heutigen",
  "unschlagbar",
  "revolution",
  "game-changer",
  "gamechanger",
  "im handumdrehen",
  "kinderleicht",
  "mühelos",
  "ganzheitlich",
  "zukunftssicher",
  "tauchen wir ein",
  "in der welt der",
];

/* Wie oben, aber nur als ganzes Wort („die bestehenden Systeme“ bleibt erlaubt) */
export const verboteneAusdruecke = ["die beste", "der beste", "das beste", "den besten", "die besten", "bester", "bestes"];

export type Angebot = { pfad: string; name: string; titel: string };

export type Pruefkontext = {
  /* Alle anderen Seiten (ohne die geprüfte) */
  andere: Seite[];
  /* Leistungen und Lösungen aus lib/offers.ts */
  angebote: Angebot[];
  /* Erste Ebene der Website, die schon vergeben ist (Ordner in app/, z. B. „kontakt“) */
  belegt: string[];
};

const satzzeichen = /[„“”"'()\[\],;:!?/]/g;
const klein = (t: string) => ` ${t.toLowerCase().replace(satzzeichen, " ").replace(/\s+/g, " ")} `;
const anfang = (t: string) => t.slice(0, 80);

/* Wort mit Grenzen, die auch Umlaute als Buchstaben zählen */
const wort = (muster: string) => new RegExp(`(?<![\\p{L}])(?:${muster})(?![\\p{L}])`, "iu");
const DUZEN = wort("du|dich|dir|dein|deine|deinen|deinem|deiner|deines|euch|euer|eure|euren");
const ZAHLENWERK = wort("studie|studien|umfrage|umfragen");
const EURO = wort("euro|eur");

const laenge = (f: string[], name: string, text: unknown, von: number, bis: number) => {
  if (typeof text !== "string" || !text.trim()) return void f.push(`Feld „${name}“ fehlt.`);
  if (text.length < von || text.length > bis)
    f.push(`${name} hat ${text.length} Zeichen, erlaubt sind ${von} bis ${bis}.`);
};

export function pruefeSeite(s: Seite, k: Pruefkontext): string[] {
  const f: string[] = [];
  const pflicht = ["slug", "art", "suchbegriff", "kurz", "titel", "seitentitel", "beschreibung", "einleitung"] as const;
  for (const feld of pflicht) if (!s[feld] || typeof s[feld] !== "string") f.push(`Feld „${feld}“ fehlt.`);
  if (!s.zettel || typeof s.zettel !== "object") f.push("Feld „zettel“ fehlt.");
  if (f.length) return f;

  /* Adresse */
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s.slug))
    f.push(`Slug „${s.slug}“: nur Kleinbuchstaben, Ziffern und Bindestriche (ä → ae).`);
  if (!["landingpage", "ratgeber"].includes(s.art)) f.push(`Art „${s.art}“ gibt es nicht.`);
  if (s.art === "landingpage" && k.belegt.includes(s.slug)) f.push(`Die Adresse /${s.slug}/ gibt es schon.`);
  if (k.andere.some((a) => a.slug === s.slug)) f.push(`Slug „${s.slug}“ ist schon vergeben.`);

  /* Keine zwei Seiten für dieselbe Suche, auch nicht neben einer Leistungsseite */
  const begriff = s.suchbegriff.trim().toLowerCase();
  if (k.andere.some((a) => a.suchbegriff.trim().toLowerCase() === begriff))
    f.push(`Für „${s.suchbegriff}“ gibt es schon eine Seite.`);
  const gleich = k.angebote.find((a) => [a.name.toLowerCase(), a.titel.toLowerCase()].includes(begriff));
  if (gleich) f.push(`Für „${s.suchbegriff}“ gibt es schon die Seite ${gleich.pfad}/.`);

  /* Längen */
  laenge(f, "Seitentitel", s.seitentitel, 25, 50);
  laenge(f, "Beschreibung", s.beschreibung, 110, 158);
  laenge(f, "Überschrift", s.titel, 20, 70);
  laenge(f, "Kurzname", s.kurz, 6, 34);
  laenge(f, "Einleitung", s.einleitung, 60, 300);
  laenge(f, "Zettel (hand)", s.zettel.hand, 8, 50);
  laenge(f, "Zettel (zeile)", s.zettel.zeile, 6, 32);
  laenge(f, "Zettel (stand)", s.zettel.stand, 3, 12);
  if (k.andere.some((a) => a.seitentitel === s.seitentitel)) f.push("Seitentitel gibt es schon.");
  if (k.andere.some((a) => a.beschreibung === s.beschreibung)) f.push("Beschreibung gibt es schon.");
  if (k.andere.some((a) => a.kurz === s.kurz)) f.push("Kurzname gibt es schon.");

  if (s.art === "ratgeber") {
    if (!istKategorie(s.kategorie)) f.push(`Ratgeber braucht eine Kategorie (${Object.keys(KATEGORIEN).join(", ")}).`);
    laenge(f, "Kurzantwort", s.antwort, 120, 480);
    if (istKategorie(s.slug)) f.push(`Die Adresse /ratgeber/${s.slug}/ gehört zum gleichnamigen Bereich.`);
  }
  if (s.checkliste) {
    laenge(f, "Titel der Checkliste", s.checkliste.titel, 8, 70);
    if (!Array.isArray(s.checkliste.punkte) || s.checkliste.punkte.length < 3 || s.checkliste.punkte.length > 10)
      f.push("Eine Checkliste braucht 3 bis 10 Punkte.");
  }
  for (const q of s.quellen ?? []) {
    if (!q.titel?.trim() || !q.herausgeber?.trim()) f.push("Eine Quelle braucht Titel und Herausgeber.");
    if (!/^https:\/\/[^\s<>"{}]+$/.test(q.url ?? "")) f.push(`Quelle „${anfang(q.titel ?? "")}“ braucht eine Adresse mit https.`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(q.abgerufen ?? "")) f.push(`Quelle „${anfang(q.titel ?? "")}“ braucht ein Abrufdatum (JJJJ-MM-TT).`);
  }
  if (!Array.isArray(s.abschnitte) || s.abschnitte.length < 3 || s.abschnitte.length > 7)
    f.push("3 bis 7 Abschnitte nötig.");
  if (!Array.isArray(s.fragen) || s.fragen.length < 3 || s.fragen.length > 6) f.push("3 bis 6 Fragen nötig.");

  /* Nur abbrechen, wenn sich der Text gar nicht lesen lässt. Sonst alle Mängel auf einmal melden. */
  const lesbar =
    Array.isArray(s.abschnitte) &&
    s.abschnitte.every((a) => a && Array.isArray(a.absaetze)) &&
    Array.isArray(s.fragen) &&
    s.fragen.every((x) => x && typeof x === "object") &&
    (!s.checkliste || Array.isArray(s.checkliste.punkte));
  if (!lesbar) return [...f, "Feld „abschnitte“, „fragen“ oder „checkliste“ ist falsch aufgebaut."];

  for (const a of s.abschnitte) {
    if (!a.ueberschrift?.trim() || !Array.isArray(a.absaetze) || !a.absaetze.length)
      f.push(`Abschnitt „${anfang(a.ueberschrift ?? "")}“ braucht eine Überschrift und mindestens einen Absatz.`);
    else if (a.ueberschrift.length > 70) f.push(`Zwischenüberschrift zu lang: „${anfang(a.ueberschrift)}“.`);
  }
  if (new Set(s.abschnitte.map((a) => a.ueberschrift)).size !== s.abschnitte.length)
    f.push("Zwei Abschnitte haben dieselbe Überschrift.");
  if (new Set(s.fragen.map((x) => x.frage)).size !== s.fragen.length) f.push("Eine Frage steht doppelt.");

  const anzahl = woerter(s);
  if (anzahl < 380) f.push(`Nur ${anzahl} Wörter, mindestens 380.`);
  if (anzahl > 1600) f.push(`${anzahl} Wörter, höchstens 1600.`);

  if (s.angebot && !k.angebote.some((a) => a.pfad === s.angebot)) f.push(`Angebot „${s.angebot}“ gibt es nicht.`);
  const alleSlugs = new Set(k.andere.map((a) => a.slug));
  for (const v of s.verwandt ?? []) if (!alleSlugs.has(v)) f.push(`Verwandte Seite „${v}“ gibt es nicht.`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s.veroeffentlicht)) f.push("Datum „veroeffentlicht“ muss JJJJ-MM-TT sein.");
  if (s.aktualisiert && !/^\d{4}-\d{2}-\d{2}$/.test(s.aktualisiert)) f.push("Datum „aktualisiert“ muss JJJJ-MM-TT sein.");
  if (s.aktualisiert && s.aktualisiert < s.veroeffentlicht) f.push("„aktualisiert“ liegt vor „veroeffentlicht“.");
  if (!["redaktion", "autopilot"].includes(s.quelle)) f.push(`Quelle „${s.quelle}“ gibt es nicht.`);

  /* Inhalt: jede Textstelle einzeln */
  const pruefeText = (text: unknown, zettel = false) => {
    if (typeof text !== "string" || !text.trim()) return void f.push("Leerer Text gefunden.");
    const k2 = klein(text);
    for (const w of verboteneWoerter)
      if (k2.includes(klein(w).trimEnd())) f.push(`Verbotene Aussage „${w}“ in: „${anfang(text)}“`);
    for (const w of verboteneAusdruecke)
      if (k2.replace(/\./g, " ").includes(klein(w))) f.push(`Verbotene Aussage „${w}“ in: „${anfang(text)}“`);
    if (/[–—]/.test(text))
      f.push(`Gedankenstrich (– oder —) in: „${anfang(text)}“. Bitte Punkt, Komma oder Doppelpunkt.`);
    if (/€/.test(text) || EURO.test(text))
      f.push(`Preisangabe in: „${anfang(text)}“. QonteX nennt keine Preise, auch nicht von anderen Anbietern.`);
    if (/\d\s?(%|prozent)/i.test(text))
      f.push(`Prozentangabe in: „${anfang(text)}“. Keine Zahlen, die sich nicht belegen lassen.`);
    if (ZAHLENWERK.test(text)) f.push(`Verweis auf Studien oder Umfragen in: „${anfang(text)}“.`);
    if (/\b0\d{2,4}[\s/-]*\d{3,}|\+49/.test(text)) f.push(`Telefonnummer im Text: „${anfang(text)}“.`);
    if (/https?:\/\/|www\./i.test(text)) f.push(`Link im Text: „${anfang(text)}“.`);
    if (/\S+@\S+\.\S+/.test(text)) f.push(`E-Mail-Adresse im Text: „${anfang(text)}“.`);
    if (/[{}<>]/.test(text)) f.push(`Sonderzeichen ({ } < >) in: „${anfang(text)}“.`);
    /* Auf dem Zettel schreibt das Team für sich selbst, dort ist „du“ in Ordnung */
    if (!zettel && DUZEN.test(text)) f.push(`Anrede mit „du“ in: „${anfang(text)}“. Die Website spricht Leser mit „Sie“ an.`);
  };
  for (const text of alleTexte(s)) pruefeText(text);
  for (const text of [s.zettel.hand, s.zettel.zeile, s.zettel.stand]) pruefeText(text, true);

  /* Kein Satz darf wörtlich auf einer anderen Seite stehen */
  const saetze = (seite: Seite) =>
    alleTexte(seite)
      .join(" ")
      .split(/(?<=[.!?])\s+/)
      .map((x) => x.trim().toLowerCase())
      .filter((x) => x.length > 60);
  const fremd = new Set(k.andere.flatMap(saetze));
  const doppelt = saetze(s).filter((x) => fremd.has(x));
  if (doppelt.length)
    f.push(`${doppelt.length} Satz/Sätze stehen schon auf einer anderen Seite, z. B. „${anfang(doppelt[0])}“.`);

  return [...new Set(f)];
}

/* Für den statischen Build braucht jede Art mindestens eine Seite */
export function pruefeBestand(seiten: Seite[]): string[] {
  const f: string[] = [];
  for (const art of ["landingpage", "ratgeber"] as const)
    if (!seiten.some((s) => s.art === art)) f.push(`Es gibt keine Seite der Art „${art}“. Mindestens eine muss bleiben.`);
  return f;
}
