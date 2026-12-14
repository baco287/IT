#!/usr/bin/env node
/* ==================================================================
   SEO Center für den SEO-Piloten von qontex.de.

   Läuft nur auf dem Mac: http://127.0.0.1:3710 (Start per Doppelklick auf
   SEO-Center-starten.command). Keine eigene Datenbank, keine Schlüssel:
   - Seiten und Themen liest es vom aktuellen Stand auf GitHub (git fetch, origin/main).
   - Läufe und Berichte holt es mit dem GitHub-Befehl „gh“ (angemeldet als baco287).
   - „Jetzt prüfen“ startet die SEO-Prüfung (scripts/seo-pilot/pruefen.mjs) hier.
   - „Neue Seite schreiben“ startet den Piloten bei GitHub.
   - Änderungen an der Themenliste speichert es direkt auf main (nur diese eine Datei).
   Zwischenablage für Berichte: seo-center/daten/ (nicht in Git).

   Online-Fassung (seit 14.12.2026 unter https://qontex.de/seo-center/, mit Passwort):
   SEO_NUR_LESEN=1 schaltet alle Änderungen ab, liest die Läufe ohne „gh“ über die
   öffentliche GitHub-Schnittstelle und prüft die Live-Seite alle 6 Stunden selbst.
   Einrichtung auf dem Server: seo-center/server/einrichten.sh
   ================================================================== */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const ausfuehren = promisify(execFile);
const HIER = import.meta.dirname;
const REPO = path.resolve(HIER, "..");
const DATEN = path.join(HIER, "daten");
const PORT = Number(process.env.PORT ?? 3710);
const GITHUB = "baco287/IT";
const WEBSITE = "https://qontex.de";
const THEMEN_PFAD = "inhalte/themen.json";
const SEITEN_ORDNER = "inhalte/seiten";
/* Stand, den das Center anzeigt. Zum Testen eines Zweigs: SEO_STAND=seo-pilot node server.mjs */
const STAND = process.env.SEO_STAND ?? "origin/main";
/* Nur ansehen, nichts ändern (Online-Fassung auf dem Server) */
const NUR_LESEN = process.env.SEO_NUR_LESEN === "1";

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

async function themen() {
  await abrufen();
  return JSON.parse(await zeigen(THEMEN_PFAD));
}

/* Leistungen und Lösungen der Website (für die Auswahl im Themen-Formular).
   „slug“ ist hier der Pfad der Seite, z. B. /loesungen/ki-chatbots */
async function leistungen() {
  await abrufen();
  const haupt = await zeigen("lib/offers.ts");
  const it = await zeigen("lib/it-services.ts");
  return [
    ...[...haupt.matchAll(/kind:\s*"(leistung|loesung)",\s*slug:\s*"([^"]+)",[\s\S]*?\bname:\s*"([^"]+)"/g)].map(
      ([, art, slug, name]) => ({ slug: `/${art === "loesung" ? "loesungen" : "leistungen"}/${slug}`, name })
    ),
    ...[...it.matchAll(/slug:\s*"([^"]+)",\s*name:\s*"([^"]+)"/g)].map(([, slug, name]) => ({
      slug: `/leistungen/${slug}`,
      name,
    })),
  ];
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
  if (NUR_LESEN) return laeufeOeffentlich();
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
  if (NUR_LESEN) return { vorhanden: false, nurMac: true };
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

/* Online-Fassung: die Live-Seite kurz nach dem Start und dann alle 6 Stunden selbst prüfen */
if (NUR_LESEN) {
  const automatisch = () => pruefen().catch((e) => console.error("Prüfung fehlgeschlagen:", e.message));
  setTimeout(automatisch, 15_000);
  setInterval(automatisch, 6 * 60 * 60_000);
}

async function seiteSchreiben() {
  await befehl("gh", ["workflow", "run", "seo-pilot.yml", "--repo", GITHUB, "--ref", "main", "-f", "schreiben=true"]);
}

const slugMuster = /^[a-z0-9]+(-[a-z0-9]+)*$/;

async function themenSpeichern(neu) {
  if (!Array.isArray(neu)) throw new Error("Themenliste fehlt.");
  const erlaubt = new Set((await leistungen()).map((l) => l.slug));
  const vergeben = new Set((await seiten()).map((s) => s.slug));
  const gesehen = new Set();
  const sauber = neu.map((t, i) => {
    const nr = `Thema ${i + 1}`;
    if (!slugMuster.test(t.slug ?? "")) throw new Error(`${nr}: Adresse „${t.slug}“ ist ungültig.`);
    if (vergeben.has(t.slug)) throw new Error(`${nr}: Eine Seite „${t.slug}“ gibt es schon.`);
    if (gesehen.has(t.slug)) throw new Error(`${nr}: „${t.slug}“ steht doppelt in der Liste.`);
    gesehen.add(t.slug);
    if (!["landingpage", "ratgeber"].includes(t.art)) throw new Error(`${nr}: Art fehlt.`);
    if (!t.suchbegriff?.trim()) throw new Error(`${nr}: Suchbegriff fehlt.`);
    if (t.angebot && !erlaubt.has(t.angebot)) throw new Error(`${nr}: Leistung „${t.angebot}“ gibt es nicht.`);
    return {
      slug: t.slug,
      art: t.art,
      suchbegriff: t.suchbegriff.trim(),
      ...(t.angebot ? { angebot: t.angebot } : {}),
      hinweis: (t.hinweis ?? "").trim(),
      ...(t.fehlversuche ? { fehlversuche: t.fehlversuche } : {}),
    };
  });

  await abrufen(true);
  const datei = JSON.parse(await zeigen(THEMEN_PFAD));
  datei.themen = sauber;
  const sha = (await befehl("gh", ["api", `repos/${GITHUB}/contents/${THEMEN_PFAD}?ref=main`, "--jq", ".sha"])).trim();
  const koerper = JSON.stringify({
    message: "SEO Center: Themenliste geändert",
    content: Buffer.from(`${JSON.stringify(datei, null, 2)}\n`).toString("base64"),
    sha,
    branch: "main",
  });
  await new Promise((fertig, fehler) => {
    const kind = execFile(
      "gh",
      ["api", "-X", "PUT", `repos/${GITHUB}/contents/${THEMEN_PFAD}`, "--input", "-"],
      { cwd: REPO },
      (e) => (e ? fehler(e) : fertig())
    );
    kind.stdin.end(koerper);
  });
  await abrufen(true);
  return themen();
}

/* ---------- Webserver ---------- */

const antworten = (res, status, daten) => {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(daten));
};

const koerperLesen = (req) =>
  new Promise((fertig, fehler) => {
    let text = "";
    req.on("data", (teil) => {
      text += teil;
      if (text.length > 1_000_000) req.destroy();
    });
    req.on("end", () => {
      try {
        fertig(text ? JSON.parse(text) : {});
      } catch (e) {
        fehler(e);
      }
    });
  });

const routen = {
  "GET /api/info": async () => ({ nurLesen: NUR_LESEN, pruefIntervallStunden: NUR_LESEN ? 6 : null }),
  "GET /api/seiten": async () => ({ seiten: await seiten() }),
  "GET /api/themen": async () => ({ ...(await themen()), leistungen: await leistungen() }),
  "GET /api/laeufe": async () => ({ laeufe: await laeufe(), naechsterLauf: naechsterLauf() }),
  "GET /api/pruefung": async () => ({
    pruefung: fs.existsSync(PRUEFUNG) ? JSON.parse(fs.readFileSync(PRUEFUNG, "utf8")) : null,
  }),
  "POST /api/pruefen": async () => ({ pruefung: await pruefen() }),
  "POST /api/schreiben": async () => (await seiteSchreiben(), { ok: true }),
  "POST /api/themen": async (req) => ({ ...(await themenSpeichern((await koerperLesen(req)).themen)), leistungen: await leistungen() }),
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (req.method === "POST" && NUR_LESEN)
      return antworten(res, 403, { fehler: "Nur Ansicht. Ändern geht im SEO Center auf dem Mac." });
    if (req.method === "POST") {
      /* Nur Anfragen von dieser Seite selbst, nicht von fremden Websites im Browser */
      const herkunft = req.headers.origin;
      if (req.headers["x-seo-center"] !== "1" || (herkunft && !/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(herkunft)))
        return antworten(res, 403, { fehler: "Nicht erlaubt." });
    }
    const lauf = url.pathname.match(/^\/api\/lauf\/(\d+)$/);
    if (req.method === "GET" && lauf) return antworten(res, 200, await laufBericht(lauf[1]));
    const route = routen[`${req.method} ${url.pathname}`];
    if (route) return antworten(res, 200, await route(req));
    if (req.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex",
      });
      return res.end(fs.readFileSync(path.join(HIER, "index.html")));
    }
    antworten(res, 404, { fehler: "Nicht gefunden." });
  } catch (e) {
    console.error(e);
    antworten(res, 500, { fehler: String(e.stderr || e.message || e).trim().slice(0, 600) });
  }
});

server.listen(PORT, "127.0.0.1", () =>
  console.log(`SEO Center läuft: http://127.0.0.1:${PORT}${NUR_LESEN ? " (nur Ansicht)" : ""}`)
);
