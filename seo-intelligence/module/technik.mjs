/* Modul 6, Technical SEO: prüft die Live-Seite mit demselben Programm wie der GitHub-Ablauf
   und führt Buch, was neu ist und was behoben wurde. */
import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { REPO } from "../kern/einstellungen.mjs";
import { heute, jetzt } from "../kern/db.mjs";
import { GRENZEN } from "../anbindungen/pagespeed.mjs";
import { aufbauMerken } from "./ki-suche.mjs";
import { empfehlen } from "./leistung.mjs";

const ausfuehren = promisify(execFile);

async function bericht() {
  const ordner = fs.mkdtempSync(path.join(os.tmpdir(), "seo-technik-"));
  const datei = path.join(ordner, "pruefung.json");
  try {
    /* Fehlercode 1 heißt nur „kritische Fehler gefunden“, der Bericht ist trotzdem da */
    await ausfuehren(process.execPath, ["--no-warnings", "scripts/seo-pilot/pruefen.mjs", "--json", datei], { cwd: REPO, timeout: 5 * 60_000, maxBuffer: 20e6 }).catch((e) => {
      if (!fs.existsSync(datei)) throw new Error(`Die technische Prüfung ist abgebrochen: ${String(e.stderr || e.message).slice(0, 300)}`);
    });
    return JSON.parse(fs.readFileSync(datei, "utf8"));
  } finally {
    fs.rmSync(ordner, { recursive: true, force: true });
  }
}

export function merkeBefunde(db, { kritisch, hinweise }) {
  return db.buchen(() => {
    const zeit = jetzt();
    let neu = 0;
    for (const [schwere, texte] of [["kritisch", kritisch], ["hinweis", hinweise]])
      for (const text of texte) {
        const alt = db.eine("SELECT behoben FROM technik WHERE text = ?", text);
        if (!alt || alt.behoben) neu++;
        db.tun(
          `INSERT INTO technik (schwere, text, zuerst, zuletzt) VALUES (?, ?, ?, ?)
           ON CONFLICT (text) DO UPDATE SET schwere = excluded.schwere, zuletzt = excluded.zuletzt, behoben = NULL`,
          schwere, text, zeit, zeit
        );
      }
    const behoben = db.tun("UPDATE technik SET behoben = ? WHERE behoben IS NULL AND zuletzt < ?", zeit, zeit).changes;
    return { neu, behoben };
  });
}

export async function technikPruefen(k) {
  const b = await (k.technikBericht ?? bericht)();
  const { neu, behoben } = merkeBefunde(k.db, b);
  aufbauMerken(k.db, b);
  k.melden?.(`${b.seiten.length} Seiten geprüft: ${b.kritisch.length} kritische Fehler, ${b.hinweise.length} Hinweise (${neu} neu, ${behoben} behoben).`, b.kritisch.length ? "fehler" : "info");
  return { seiten: b.seiten.length, kritisch: b.kritisch.length, hinweise: b.hinweise.length };
}

/* Ladezeiten echter Besucher, einmal im Monat */
export async function ladezeiten(k) {
  if (!k.pagespeed) {
    k.melden?.("Ladezeiten echter Besucher: nicht verbunden.", "hinweis");
    return { verbunden: false };
  }
  const w = await k.pagespeed.werte(k.einstellungen.website);
  if (!w) {
    k.melden?.("Google hat noch zu wenige Besucher für Ladezeiten gemessen.", "hinweis");
    return { verbunden: true, werte: null };
  }
  for (const [name, grenze] of Object.entries(GRENZEN))
    if (w[name] !== null && w[name] > grenze)
      empfehlen(k.db, { art: "technik", schluessel: `cwv:${name}:${heute().slice(0, 7)}`, titel: `Ladezeit ${name.toUpperCase()} zu hoch`, text: `Gemessen ${w[name]}, gut ist höchstens ${grenze}.`, belege: w });
  return { verbunden: true, werte: w };
}
