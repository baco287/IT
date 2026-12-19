#!/usr/bin/env node
/* ==================================================================
   SEO Center für qontex.de: Oberfläche für QonteX SEO Intelligence.

   Auf dem Mac: http://127.0.0.1:3710 (Doppelklick auf SEO-Center-starten.command).
   - Suchbegriffe, Inhalte, Freigaben, Läufe und Berichte kommen aus der Datenbank des
     Agenten (seo-intelligence/, Schnittstellen in intelligence.mjs).
   - „Seiten“ liest den Stand auf GitHub (git fetch, origin/main).
   - „Live-Prüfung“ startet scripts/seo-pilot/pruefen.mjs.
   Wer was darf, steht in zugang.mjs. Online läuft es hinter nginx mit Passwort:
   SEO_NUR_LESEN=1 nur zum Ansehen, SEO_MODUS=server mit Rollen.
   Anleitung: docs/seo-agent-setup.md
   ================================================================== */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { kontext } from "../seo-intelligence/orchester.mjs";
import { SchonBelegt, ohneGeheimnisse } from "../seo-intelligence/kern/lauf.mjs";
import { Verboten } from "../seo-intelligence/kern/inhalte.mjs";
import { aufbauMerken, kiZahlenHolen } from "../seo-intelligence/module/ki-suche.mjs";
import { zahlenHolen } from "../seo-intelligence/module/leistung.mjs";
import { ladeSchluessel } from "../seo-intelligence/kern/umgebung.mjs";
import { intelligence } from "./intelligence.mjs";
import { RANG, eigeneSeite, modus, wer } from "./zugang.mjs";

const ausfuehren = promisify(execFile);
const HIER = import.meta.dirname;
const REPO = path.resolve(HIER, "..");
const DATEN = path.join(HIER, "daten");
const PORT = Number(process.env.PORT ?? 3710);
const GITHUB = "baco287/IT";
const WEBSITE = "https://qontex.de";
const SEITEN_ORDNER = "inhalte/seiten";
/* Stand, den das Center anzeigt. Zum Testen eines Zweigs: SEO_STAND=seo-pilot node server.mjs */
const STAND = process.env.SEO_STAND ?? "origin/main";
/* Auf dem Server gibt es keinen angemeldeten „gh“, dort kommen die Läufe aus der öffentlichen Schnittstelle */
const MODUS = modus();
const OHNE_GH = MODUS !== "lokal";

fs.mkdirSync(path.join(DATEN, "laeufe"), { recursive: true });

const befehl = async (prog, args, optionen = {}) =>
  (await ausfuehren(prog, args, { cwd: REPO, maxBuffer: 20 * 1024 * 1024, ...optionen })).stdout;

/* ---------- Stand von GitHub (origin/main) ---------- */

let letzterAbruf = 0;
async function abrufen(erzwingen = false) {
  if (!erzwingen && Date.now() - letzterAbruf < 30_000) return;
  if (STAND === "origin/main") await befehl("git", ["fetch", "--quiet", "origin", "main"]);
  letzterAbruf = Date.now();
}
const zeigen = (pfad) => befehl("git", ["show", `${STAND}:${pfad}`]);

const woerter = (s) =>
  [
    s.einleitung,
    ...s.abschnitte.flatMap((a) => [a.ueberschrift, ...a.absaetze, ...(a.punkte ?? [])]),
    ...s.fragen.flatMap((f) => [f.frage, f.antwort]),
  ]
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;

async function seiten() {
  await abrufen();
  const dateien = (await befehl("git", ["ls-tree", "--name-only", STAND, `${SEITEN_ORDNER}/`]))
    .split("\n")
    .filter((d) => d.endsWith(".json"));
  const liste = await Promise.all(
    dateien.map(async (d) => {
      const s = JSON.parse(await zeigen(d));
      const pfad = s.art === "ratgeber" ? `/ratgeber/${s.slug}/` : `/${s.slug}/`;
      return {
        slug: s.slug,
        art: s.art,
        titel: s.titel,
        suchbegriff: s.suchbegriff,
        pfad,
        url: `${WEBSITE}${pfad}`,
        veroeffentlicht: s.veroeffentlicht,
        quelle: s.quelle,
        woerter: woerter(s),
        fragen: s.fragen.length,
      };
    })
  );
  return liste.sort((a, b) => b.veroeffentlicht.localeCompare(a.veroeffentlicht) || a.titel.localeCompare(b.titel));
}

/* ---------- Läufe bei GitHub ---------- */

/* Online-Fassung: Läufe ohne „gh“ über die öffentliche GitHub-Schnittstelle, 5 Minuten zwischengespeichert */
let laeufeZwischenspeicher = { zeit: 0, liste: [] };
async function laeufeOeffentlich() {
  if (Date.now() - laeufeZwischenspeicher.zeit < 5 * 60_000) return laeufeZwischenspeicher.liste;
  const antwort = await fetch(`https://api.github.com/repos/${GITHUB}/actions/workflows/seo-pilot.yml/runs?per_page=25`, {
    headers: { Accept: "application/vnd.github+json", "User-Agent": "QonteX-SEO-Center" },
    signal: AbortSignal.timeout(15000),
  });
  if (!antwort.ok) throw new Error(`GitHub antwortet mit ${antwort.status}.`);
  const liste = (await antwort.json()).workflow_runs.map((l) => ({
    databaseId: l.id,
    status: l.status,
    conclusion: l.conclusion,
    createdAt: l.created_at,
    updatedAt: l.updated_at,
    event: l.event,
    url: l.html_url,
    bericht: { vorhanden: false, nurMac: true },
  }));
  laeufeZwischenspeicher = { zeit: Date.now(), liste };
  return liste;
}

async function laeufe() {
  if (OHNE_GH) return laeufeOeffentlich();
  const roh = await befehl("gh", [
    "run", "list", "--repo", GITHUB, "--workflow", "seo-pilot.yml", "--limit", "25",
    "--json", "databaseId,status,conclusion,createdAt,updatedAt,event,url",
  ]).catch((e) => {
    /* Solange der Ablauf noch nicht auf main liegt, gibt es schlicht keine Läufe */
    if (/not found on the default branch/.test(String(e.stderr ?? e.message))) return "[]";
    throw e;
  });
  return JSON.parse(roh).map((l) => {
    const datei = path.join(DATEN, "laeufe", `${l.databaseId}.json`);
    return { ...l, bericht: fs.existsSync(datei) ? JSON.parse(fs.readFileSync(datei, "utf8")) : null };
  });
}

/* Bericht eines Laufs (Artefakt „seo-bericht“) laden und zwischenspeichern */
async function laufBericht(id) {
  if (!/^\d+$/.test(id)) throw new Error("Ungültige Lauf-Nummer.");
  /* Berichte liegen als Artefakt bei GitHub, das geht nur mit Anmeldung (am Mac) */
  if (OHNE_GH) return { vorhanden: false, nurMac: true };
  const datei = path.join(DATEN, "laeufe", `${id}.json`);
  if (fs.existsSync(datei)) return JSON.parse(fs.readFileSync(datei, "utf8"));
  const ziel = fs.mkdtempSync(path.join(DATEN, "lade-"));
  try {
    await befehl("gh", ["run", "download", id, "--repo", GITHUB, "--name", "seo-bericht", "--dir", ziel]);
  } catch {
    fs.rmSync(ziel, { recursive: true, force: true });
    const leer = { vorhanden: false };
    fs.writeFileSync(datei, JSON.stringify(leer));
    return leer;
  }
  const lese = (name) => {
    const p = path.join(ziel, name);
    return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : null;
  };
  const bericht = { vorhanden: true, pruefung: lese("pruefung.json"), schreiben: lese("schreiben.json") };
  fs.rmSync(ziel, { recursive: true, force: true });
  fs.writeFileSync(datei, JSON.stringify(bericht));
  return bericht;
}

/* Der Pilot läuft montags und donnerstags um 05:20 UTC */
function naechsterLauf(jetzt = new Date()) {
  for (let tage = 0; tage < 8; tage++) {
    const d = new Date(Date.UTC(jetzt.getUTCFullYear(), jetzt.getUTCMonth(), jetzt.getUTCDate() + tage, 5, 20));
    if ([1, 4].includes(d.getUTCDay()) && d > jetzt) return d.toISOString();
  }
}

/* ---------- Aktionen ---------- */

const PRUEFUNG = path.join(DATEN, "pruefung.json");
let pruefungLaeuft = null;

async function pruefen() {
  if (!pruefungLaeuft) {
    pruefungLaeuft = befehl(
      "node",
      ["--no-warnings", "scripts/seo-pilot/pruefen.mjs", "--json", PRUEFUNG],
      { timeout: 5 * 60_000 }
    )
      .catch((e) => {
        /* Fehlercode 1 heißt nur „kritische Fehler gefunden“, der Bericht ist trotzdem da */
        if (!fs.existsSync(PRUEFUNG)) throw e;
      })
      .finally(() => (pruefungLaeuft = null));
  }
  await pruefungLaeuft;
  return JSON.parse(fs.readFileSync(PRUEFUNG, "utf8"));
}

/* Prüfen und gleich für den Bereich „KI-Suche“ merken. Nur ansehen heißt auch: nichts in die Datenbank schreiben. */
async function pruefenUndMerken(k) {
  const b = await pruefen();
  if (MODUS !== "ansicht") aufbauMerken(k.db, b);
  return b;
}

/* Online-Fassung: kurz nach dem Start und dann alle 6 Stunden die Live-Seite prüfen, die Google-Zahlen und die
   KI-Suche auffrischen. Das kostet nichts und läuft unabhängig vom Zeitplan des Agenten. Erst Google, dann
   KI-Suche: Deren Zeitraum endet am letzten Tag, für den es normale Google-Zahlen gibt. */
export async function auffrischen(k) {
  const still = { ...k, melden: undefined };
  await zahlenHolen(still).catch((e) => console.error("Google-Zahlen fehlgeschlagen:", e.message));
  await kiZahlenHolen(still).catch((e) => console.error("KI-Suche fehlgeschlagen:", e.message));
}
function vonSelbst(k) {
  const automatisch = async () => {
    await pruefenUndMerken(k).catch((e) => console.error("Prüfung fehlgeschlagen:", e.message));
    if (MODUS !== "ansicht") await auffrischen(k);
  };
  setTimeout(automatisch, 15_000);
  setInterval(automatisch, 6 * 60 * 60_000);
}

/* ---------- Webserver ---------- */

const KOPF = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
  "Content-Security-Policy":
    "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' data:; form-action 'none'; base-uri 'none'; frame-ancestors 'none'",
};
const antworten = (res, status, daten) => {
  res.writeHead(status, { ...KOPF, "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(daten));
};

class Ungueltig extends Error {}
const koerperLesen = (req) =>
  new Promise((gut, schlecht) => {
    if (!/^application\/json\b/.test(req.headers["content-type"] ?? "")) return schlecht(new Ungueltig("Nur JSON ist erlaubt."));
    const teile = [];
    let groesse = 0;
    req.on("data", (teil) => {
      groesse += teil.length;
      if (groesse > 500_000) {
        schlecht(new Ungueltig("Die Anfrage ist zu groß."));
        return req.destroy();
      }
      teile.push(teil);
    });
    req.on("end", () => {
      try {
        const d = teile.length ? JSON.parse(Buffer.concat(teile).toString("utf8")) : {};
        if (!d || typeof d !== "object" || Array.isArray(d)) throw new Error();
        gut(d);
      } catch {
        schlecht(new Ungueltig("Die Anfrage ist nicht lesbar."));
      }
    });
    req.on("error", schlecht);
  });

/* Adresse → [nötige Rolle, Arbeit] */
const ROUTEN = {
  "GET /api/info": ["ansicht", (_, ich) => ({ ...ich, modus: MODUS })],
  "GET /api/seiten": ["ansicht", async () => ({ seiten: await seiten() })],
  "GET /api/laeufe": ["ansicht", async () => ({ laeufe: await laeufe(), naechsterLauf: naechsterLauf() })],
  "GET /api/pruefung": ["ansicht", () => ({ pruefung: fs.existsSync(PRUEFUNG) ? JSON.parse(fs.readFileSync(PRUEFUNG, "utf8")) : null })],
  "POST /api/pruefen": ["redaktion", async (_, ich, k) => ({ pruefung: await pruefenUndMerken(k) })],
};
const DATEIEN = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/app.js": ["app.js", "text/javascript; charset=utf-8"],
  "/stil.css": ["stil.css", "text/css; charset=utf-8"],
};

export async function seoCenter({ k } = {}) {
  k ??= await kontext();
  const si = intelligence(k, { zeitplanAktiv: process.env.SEO_ZEITPLAN === "1" });
  return http.createServer(async (req, res) => {
    const { pathname } = new URL(req.url, "http://seo-center");
    try {
      /* Erst wer, dann was: Ohne gültige Anmeldung gibt es auch keine Auskunft, welche Adressen existieren */
      const ich = wer(req);
      if (!ich) return antworten(res, 401, { fehler: "Nicht angemeldet." });
      if (!["GET", "HEAD", "POST"].includes(req.method)) return antworten(res, 405, { fehler: "Nicht erlaubt." });
      if (req.method === "POST" && !eigeneSeite(req)) return antworten(res, 403, { fehler: "Nicht erlaubt." });

      const datei = DATEIEN[pathname];
      if (datei && req.method !== "POST") {
        res.writeHead(200, { ...KOPF, "Content-Type": datei[1] });
        return res.end(fs.readFileSync(path.join(HIER, datei[0])));
      }
      const bericht = pathname.match(/^\/api\/lauf\/(\d+)$/);
      const fest = ROUTEN[`${req.method} ${pathname}`];
      const route = fest ? { rolle: fest[0], tun: (d, ich) => fest[1](d, ich, k) } : bericht && req.method === "GET" ? { rolle: "ansicht", tun: () => laufBericht(bericht[1]) } : si.finden(req.method, pathname);
      if (!route) return antworten(res, 404, { fehler: "Nicht gefunden." });
      if (RANG[ich.rolle] < RANG[route.rolle]) return antworten(res, 403, { fehler: ich.rolle === "ansicht" ? "Dieser Zugang darf nur ansehen." : "Dafür ist die Rolle „Freigabe“ nötig." });
      antworten(res, 200, await route.tun(req.method === "POST" ? await koerperLesen(req) : {}, ich));
    } catch (e) {
      if (e instanceof Verboten) return antworten(res, 409, { fehler: e.message });
      if (e instanceof SchonBelegt) return antworten(res, 409, { fehler: e.message });
      if (e instanceof Ungueltig) return antworten(res, 400, { fehler: e.message });
      console.error(e);
      antworten(res, 500, { fehler: ohneGeheimnisse(e.stderr || e.message || e).slice(0, 400) });
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  ladeSchluessel();
  const k = await kontext();
  (await seoCenter({ k })).listen(PORT, "127.0.0.1", () => console.log(`SEO Center läuft: http://127.0.0.1:${PORT} (${MODUS})`));
  if (OHNE_GH) vonSelbst(k);
}
