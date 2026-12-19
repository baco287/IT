/* ==================================================================
   QonteX SEO Intelligence: Orchester.

   Verbindet die Module zu festen Abläufen und ist die einzige Stelle, an der
   Läufe beginnen. Aufgerufen von lauf.mjs (Zeitplan, Kommandozeile) und vom SEO Center.

   Täglich:     Google-Zahlen holen, Live-Seite prüfen, KI-Suche, geplante Seiten, Empfehlungen, Kosten
   Wöchentlich: Suchbegriffe, Wettbewerb, Bewertung, Ideen, Briefings, Entwürfe, Prüfung, Bericht
   Monatlich:   Ladezeiten, veraltete Seiten, neue Themenfelder, Bericht
   ================================================================== */
import fs from "node:fs";
import { abrufer } from "./kern/abruf.mjs";
import { heute, oeffneDb, tageZurueck } from "./kern/db.mjs";
import { ladeEinstellungen } from "./kern/einstellungen.mjs";
import { KiAblehnung, LimitErreicht, claude } from "./kern/ki.mjs";
import { Verboten, gueltigeFreigabe, inhalt, letzteVersion, letzterPruefbericht, letztesBriefing, setzeStatus, uebernehmen } from "./kern/inhalte.mjs";
import { starteLauf } from "./kern/lauf.mjs";
import { searchConsole } from "./anbindungen/searchconsole.mjs";
import { dataforseo } from "./anbindungen/dataforseo.mjs";
import { pagespeed } from "./anbindungen/pagespeed.mjs";
import { veroeffentlicher } from "./anbindungen/veroeffentlichen.mjs";
import { PROGRAMM, ideenAnlegen, priorisieren } from "./module/strategie.mjs";
import { ausSearchConsole, suchvolumen, themenEinlesen, vorschlagen } from "./module/keywords.mjs";
import { beobachten, luecken } from "./module/wettbewerb.mjs";
import { kiZahlenHolen } from "./module/ki-suche.mjs";
import { ladezeiten, technikPruefen } from "./module/technik.mjs";
import { berichtErstellen, chancenFinden, empfehlen, kostenWarnung, zahlenHolen } from "./module/leistung.mjs";
import { feste } from "./module/waechter.mjs";

/* Eigenes Protokoll von nginx für KI-Dienste, nur auf dem Server (server/einrichten.sh) */
const kiProtokoll = (umgebung) => {
  const datei = umgebung.SEO_KI_PROTOKOLL || "/var/log/seo-ki/qontex.log";
  return fs.existsSync(datei) ? datei : null;
};

/* Alles, was ein Lauf braucht. Tests tauschen einzelne Teile über „ersatz“ aus. */
export async function kontext({ umgebung = process.env, ersatz = {} } = {}) {
  const einstellungen = ersatz.einstellungen ?? ladeEinstellungen(umgebung);
  return {
    einstellungen,
    db: ersatz.db ?? oeffneDb(einstellungen.daten),
    website: ersatz.website ?? (await import("./anbindungen/website.mjs")),
    abruf: ersatz.abruf ?? abrufer(einstellungen.abrufe),
    ki: "ki" in ersatz ? ersatz.ki : await claude(umgebung),
    gsc: "gsc" in ersatz ? ersatz.gsc : searchConsole(einstellungen.searchConsole, umgebung),
    kiProtokoll: "kiProtokoll" in ersatz ? ersatz.kiProtokoll : kiProtokoll(umgebung),
    dataforseo: "dataforseo" in ersatz ? ersatz.dataforseo : dataforseo(einstellungen, umgebung),
    pagespeed: "pagespeed" in ersatz ? ersatz.pagespeed : pagespeed(umgebung),
    ablage: "ablage" in ersatz ? ersatz.ablage : veroeffentlicher(einstellungen, umgebung),
    ...(ersatz.technikBericht ? { technikBericht: ersatz.technikBericht } : {}),
  };
}

/* Was verbunden ist und was nicht, offen gezeigt im SEO Center */
export const anbindungen = (k) => [
  { name: "Google Search Console", verbunden: Boolean(k.gsc), wofuer: "Klicks, Impressionen, Positionen, Suchbegriffe", fehlt: "SEO_GOOGLE_DIENSTKONTO" },
  { name: "Zugriffsprotokoll für KI-Dienste", verbunden: Boolean(k.kiProtokoll), wofuer: "Abrufe durch ChatGPT, Claude und Perplexity, Besuche von dort", fehlt: "nur auf dem Server, server/einrichten.sh" },
  { name: `Claude (${k.einstellungen.ki.modell})`, verbunden: Boolean(k.ki), wofuer: "Briefings, Texte, Faktencheck, Themenvorschläge", fehlt: "ANTHROPIC_API_KEY" },
  { name: "Veröffentlichen auf der Website", verbunden: Boolean(k.ablage), wofuer: "freigegebene Seiten auf qontex.de bringen", fehlt: "SEO_VEROEFFENTLICHUNG=github" },
  { name: "Chrome-Bericht (CrUX)", verbunden: Boolean(k.pagespeed), wofuer: "Ladezeiten echter Besucher", fehlt: "PAGESPEED_SCHLUESSEL" },
  { name: "DataForSEO (kostenpflichtig)", verbunden: Boolean(k.dataforseo), wofuer: "Suchvolumen für Deutschland und Österreich", fehlt: "bezahlteAnbindungen.dataforseo und DATAFORSEO_LOGIN, DATAFORSEO_PASSWORT" },
  { name: "Google Ads Keyword-Planer", verbunden: false, wofuer: "Suchvolumen", fehlt: "Ads-Konto mit Entwickler-Token, noch nicht gebaut" },
  { name: "Semrush / Ahrefs", verbunden: false, wofuer: "Wettbewerbswerte", fehlt: "bezahltes Abo, noch nicht gebaut" },
  { name: "Anfragen von der Website", verbunden: false, wofuer: "Anfragen je Seite und Land", fehlt: "eigenes Anfrage-System. Bis dahin von Hand zählen" },
];

/* ---------- Ein Inhalt: Briefing → Text → Prüfung → eine Korrektur ---------- */

export async function bearbeiten(k, id, { nurBriefing = false, maengel = [] } = {}) {
  /* Erst hier laden: Diese Module brauchen Zod, das SEO Center auf dem Server kommt ohne aus */
  const { briefingSchreiben } = await import("./module/briefing.mjs");
  const { seiteSchreiben } = await import("./module/schreiber.mjs");
  const { pruefen } = await import("./module/waechter.mjs");
  const i = inhalt(k.db, id);
  if (["Idee", "Recherche"].includes(i.status) || !letztesBriefing(k.db, id)) await briefingSchreiben(k, id);
  if (nurBriefing) return { status: inhalt(k.db, id).status };
  await seiteSchreiben(k, id, { maengel });
  let ergebnis = await pruefen(k, id);
  if (!ergebnis.bestanden) {
    await seiteSchreiben(k, id, { maengel: ergebnis.kritisch });
    ergebnis = await pruefen(k, id);
  }
  return { ...ergebnis, status: inhalt(k.db, id).status };
}

export async function nurPruefen(k, id) {
  const { pruefen } = await import("./module/waechter.mjs");
  return pruefen(k, id);
}

/* ---------- Veröffentlichen ---------- */

export async function veroeffentlichen(k, id, wer) {
  const { db } = k;
  const i = inhalt(db, id);
  if (!["Freigegeben", "Geplant"].includes(i.status)) throw new Verboten(`Veröffentlichen geht erst nach der Freigabe (jetzt: „${i.status}“).`);
  if (!gueltigeFreigabe(db, id)) throw new Verboten("Ohne Freigabe für genau diese Fassung wird nichts veröffentlicht.");
  const v = letzteVersion(db, id);
  if (!letzterPruefbericht(db, v.id)?.bestanden) throw new Verboten("Die Qualitätsprüfung für diese Fassung ist nicht bestanden.");
  if (!k.ablage) throw new Verboten("Veröffentlichen ist nicht eingerichtet (SEO_VEROEFFENTLICHUNG).");

  /* Die Website kann sich seit der Freigabe geändert haben: noch einmal gegen den jetzigen Stand prüfen.
     Nur das Datum darf sich ändern, der Text bleibt genau der freigegebene. */
  const seite = { ...v.daten, ...(v.daten.aktualisiert ? { aktualisiert: heute() } : { veroeffentlicht: heute() }) };
  const { kritisch } = feste(seite, k.website, { ausserPfad: i.pfad });
  if (kritisch.length) throw new Verboten(`Seit der Freigabe passt etwas nicht mehr: ${kritisch[0]}`);

  await k.ablage.ablegen(seite);
  const pfad = k.website.regeln.seitenPfad(seite);
  db.buchen(() => {
    setzeStatus(db, id, "Veröffentlicht", wer, `über ${k.ablage.name}`);
    db.tun("UPDATE inhalte SET veroeffentlicht = COALESCE(veroeffentlicht, ?), pfad = ?, geplant_fuer = NULL WHERE id = ?", heute(), pfad, id);
    if (i.keyword_id) db.tun("UPDATE keywords SET status = 'abgedeckt', ziel_seite = ? WHERE id = ?", pfad, i.keyword_id);
  });
  k.melden?.(`Veröffentlicht: ${pfad}.`);
  return { pfad };
}

/* Fällige Termine. AUTO_PUBLISH=false (Standard): nur erinnern, geklickt wird im SEO Center.
   AUTO_PUBLISH=true: zum Termin online stellen, aber auch dann nur mit Freigabe. */
async function geplantes(k) {
  const faellig = k.db.alle("SELECT * FROM inhalte WHERE status = 'Geplant' AND geplant_fuer <= ?", heute());
  const online = [];
  for (const i of faellig) {
    if (!k.einstellungen.autoPublish) {
      k.melden(`„${i.titel}“ ist für ${i.geplant_fuer} geplant und wartet auf „Veröffentlichen“.`, "hinweis");
      continue;
    }
    try {
      online.push((await veroeffentlichen(k, i.id, PROGRAMM)).pfad);
    } catch (e) {
      k.melden(`„${i.titel}“: ${e.message}`, "fehler");
    }
  }
  return { faellig: faellig.length, online };
}

/* Offene Ideen und Briefings abarbeiten, bis das Kostenlimit oder die Menge erreicht ist */
async function entwuerfe(k, { hoechstens = 2 } = {}) {
  if (!k.ki) {
    k.melden("Claude ist nicht verbunden, deshalb entstehen keine Briefings und Texte.", "hinweis");
    return { bearbeitet: [] };
  }
  const bearbeitet = [];
  for (const i of k.db.alle("SELECT id, titel FROM inhalte WHERE status IN ('Idee','Recherche','Briefing') ORDER BY id LIMIT ?", hoechstens)) {
    try {
      const e = await bearbeiten(k, i.id);
      bearbeitet.push({ id: i.id, status: e.status });
    } catch (e) {
      if (e instanceof LimitErreicht) {
        k.melden(e.message, "hinweis");
        break;
      }
      if (e instanceof KiAblehnung) setzeStatus(k.db, i.id, "Abgelehnt", PROGRAMM, e.message);
      k.melden(`„${i.titel}“: ${e.message}`, "fehler");
    }
  }
  return { bearbeitet };
}

function bestandAbgleichen(k) {
  const neu = k.website.seiten().filter((s) => uebernehmen(k.db, s, k.website.regeln.seitenPfad(s))).length;
  if (neu) k.melden(`${neu} Seiten der Website neu übernommen oder aktualisiert.`);
  return { neu };
}

async function wettbewerb(k) {
  const ergebnis = await beobachten(k);
  const offen = luecken(k).slice(0, 5);
  if (offen.length) k.melden(`Das haben mehrere Wettbewerber, qontex.de noch nicht: ${offen.map((x) => `${x.begriff} (${x.anbieter})`).join(", ")}.`);
  return { ...ergebnis, luecken: offen.map((x) => x.begriff) };
}

function veraltetes(k) {
  const grenze = tageZurueck(270);
  let n = 0;
  for (const s of k.website.seiten())
    if ((s.aktualisiert ?? s.veroeffentlicht) < grenze)
      n += empfehlen(k.db, {
        art: "pruefen", schluessel: `alter:${s.slug}:${heute().slice(0, 4)}`, titel: `${s.titel}: noch aktuell?`, seite: k.website.regeln.seitenPfad(s),
        text: "Seit neun Monaten unverändert. Durchlesen und nur bei einer echten Änderung ein neues Datum setzen.", belege: { stand: s.aktualisiert ?? s.veroeffentlicht },
      });
  k.melden(`${n} Seiten zum Nachlesen vorgeschlagen.`);
  return { n };
}

/* ---------- Läufe ---------- */

const wochenSchluessel = (d = new Date()) => {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
  return `${t.getUTCFullYear()}-KW${Math.ceil(((t - Date.UTC(t.getUTCFullYear(), 0, 1)) / 86_400_000 + 1) / 7)}`;
};

export const LAEUFE = {
  taeglich: {
    schluessel: () => heute(),
    schritte: [
      ["Performance Analyst", (k) => zahlenHolen(k)],
      ["Technical SEO", (k) => technikPruefen(k)],
      ["KI-Suche", (k) => kiZahlenHolen(k)],
      ["Bestand der Website", (k) => bestandAbgleichen(k)],
      ["Veröffentlichungsplan", (k) => geplantes(k)],
      ["Empfehlungen", (k) => chancenFinden(k)],
      ["Kosten", (k) => kostenWarnung(k)],
    ],
  },
  woechentlich: {
    schluessel: () => wochenSchluessel(),
    schritte: [
      ["Performance Analyst", (k) => zahlenHolen(k)],
      ["Keyword Research", async (k) => ({ themen: themenEinlesen(k, k.website.themen()), google: ausSearchConsole(k), volumen: await suchvolumen(k) })],
      ["Competitor Intelligence", (k) => wettbewerb(k)],
      ["SEO Strategist", (k) => ({ ...priorisieren(k), ...ideenAnlegen(k) })],
      ["Content Writer", (k) => entwuerfe(k)],
      ["Bericht", (k) => (berichtErstellen(k, "woche"), null)],
    ],
  },
  monatlich: {
    schluessel: () => heute().slice(0, 7),
    schritte: [
      ["Performance Analyst", (k) => zahlenHolen(k, 35)],
      ["Technical SEO", async (k) => ({ technik: await technikPruefen(k), ladezeiten: await ladezeiten(k) })],
      ["Aktualität", (k) => veraltetes(k)],
      [
        "Keyword Research",
        (k) => {
          if (!k.ki) return k.melden("Claude ist nicht verbunden, deshalb keine neuen Themenvorschläge.", "hinweis"), null;
          return vorschlagen(k);
        },
      ],
      ["SEO Strategist", (k) => priorisieren(k)],
      ["Bericht", (k) => (berichtErstellen(k, "monat"), null)],
    ],
  },
};

export function lauf(k, art, { ausloeser = "Hand", erzwingen = false } = {}) {
  const l = LAEUFE[art];
  if (!l) throw new Error(`Den Lauf „${art}“ gibt es nicht (${Object.keys(LAEUFE).join(", ")}).`);
  return starteLauf(k, { art, ausloeser, schluessel: erzwingen ? null : `${art}:${l.schluessel()}`, schritte: l.schritte });
}

/* Einzelne Aufgabe aus dem SEO Center, ebenfalls mit Protokoll und Sperre */
export const aufgabe = (k, name, modul, arbeit, ausloeser) => starteLauf(k, { art: name, ausloeser, schritte: [[modul, arbeit]] });
