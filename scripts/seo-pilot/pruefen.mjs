#!/usr/bin/env node
/* ==================================================================
   SEO-Pilot: technische Prüfung aller Seiten aus der Sitemap.

   Prüft je Seite: erreichbar, Titel, Beschreibung, Canonical, genau eine
   Überschrift h1, kein noindex, strukturierte Daten lesbar, interne Links
   ohne 404. Dazu doppelte Titel/Beschreibungen, robots.txt und Sitemap.
   Für die KI-Suche: kurze Antwort, Fragen und Quellen je Seite, gesperrte
   KI-Dienste (ki-aufbau.mjs). Das steht nur in der Datei, nicht im Bericht.

   Aufruf:
     npm run seo:pruefen              → die Live-Seite
     npm run seo:pruefen -- --lokal   → der fertige Build im Ordner out/
   Mit --json <datei> zusätzlich als Datei (für das SEO Center).
   Bei kritischen Fehlern endet das Skript mit Fehlercode 1 (GitHub schickt
   dann eine Mail). Der Bericht landet auch in der Zusammenfassung des Laufs.
   Absichtlich ohne Abhängigkeiten, damit es überall läuft.
   ================================================================== */
import fs from "node:fs";
import path from "node:path";
import { aufbau, gesperrteDienste, lesen, ohneZitat } from "./ki-aufbau.mjs";

const BASIS = "https://qontex.de";
const LOKAL = process.argv.includes("--lokal");
const OUT = path.resolve(import.meta.dirname, "../../out");

const kritisch = [];
const hinweise = [];

async function holen(url) {
  if (LOKAL) {
    const pfad = decodeURIComponent(new URL(url, BASIS).pathname);
    const datei = path.join(OUT, pfad.endsWith("/") ? `${pfad}index.html` : pfad);
    if (!fs.existsSync(datei) || fs.statSync(datei).isDirectory()) return { status: 404, text: "" };
    return { status: 200, text: fs.readFileSync(datei, "utf8") };
  }
  for (let versuch = 1; versuch <= 3; versuch++) {
    try {
      const antwort = await fetch(url, {
        redirect: "manual",
        headers: { "User-Agent": "QonteX-SEO-Pilot" },
        signal: AbortSignal.timeout(20000),
      });
      return { status: antwort.status, ort: antwort.headers.get("location"), text: await antwort.text() };
    } catch (e) {
      if (versuch === 3) return { status: 0, text: "", fehler: e.message };
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
}

const eins = (html, muster) => html.match(muster)?.[1]?.trim();
const entschaerfen = (t = "") =>
  t.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const kopf = (html) => ({
  titel: entschaerfen(eins(html, /<title[^>]*>([^<]*)<\/title>/i)),
  beschreibung: entschaerfen(eins(html, /<meta[^>]+name="description"[^>]+content="([^"]*)"/i)),
  kanon: eins(html, /<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i),
  robots: eins(html, /<meta[^>]+name="robots"[^>]+content="([^"]*)"/i) ?? "",
});

/* ---------- robots.txt und Sitemap ---------- */

const robots = await holen(`${BASIS}/robots.txt`);
if (robots.status !== 200) kritisch.push(`robots.txt nicht erreichbar (${robots.status}).`);
else {
  if (/Disallow:\s*\/\s*$/m.test(robots.text)) kritisch.push("robots.txt sperrt die ganze Website.");
  if (!/Sitemap:/i.test(robots.text)) hinweise.push("robots.txt nennt keine Sitemap.");
}

const sitemap = await holen(`${BASIS}/sitemap.xml`);
if (sitemap.status !== 200) kritisch.push(`sitemap.xml nicht erreichbar (${sitemap.status}).`);
const urls = [...(sitemap.text ?? "").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (sitemap.status === 200 && !urls.length) kritisch.push("sitemap.xml enthält keine Adressen.");

/* ---------- Jede Seite ---------- */

const titel = new Map();
const beschreibungen = new Map();
const interneLinks = new Map(); // Ziel → erste Seite, auf der der Link steht
const zeilen = [];
const seitenDaten = [];
const gelesen = new Map(); // Pfad → was KI-Dienste dort finden
const nichtZitierbar = [];

for (const url of urls) {
  const pfad = new URL(url).pathname;
  const { status, text: html, ort } = await holen(url);
  if (status !== 200) {
    kritisch.push(`${pfad}: Status ${status}${ort ? ` → ${ort}` : ""}.`);
    seitenDaten.push({ pfad, status });
    continue;
  }
  const { titel: t, beschreibung: d, kanon, robots: robotsMeta } = kopf(html);
  const h1 = (html.match(/<h1[\s>]/gi) ?? []).length;

  if (!t) kritisch.push(`${pfad}: Titel fehlt.`);
  else {
    if (t.length > 65) hinweise.push(`${pfad}: Titel hat ${t.length} Zeichen (Google zeigt etwa 60).`);
    titel.set(t, [...(titel.get(t) ?? []), pfad]);
  }
  if (!d) kritisch.push(`${pfad}: Beschreibung fehlt.`);
  else {
    if (d.length < 70 || d.length > 165) hinweise.push(`${pfad}: Beschreibung hat ${d.length} Zeichen (gut sind 110 bis 160).`);
    beschreibungen.set(d, [...(beschreibungen.get(d) ?? []), pfad]);
  }
  if (kanon !== url) kritisch.push(`${pfad}: Canonical zeigt auf ${kanon ?? "nichts"}.`);
  if (h1 !== 1) kritisch.push(`${pfad}: ${h1} Überschriften h1 (genau eine ist richtig).`);
  if (/noindex/i.test(robotsMeta)) kritisch.push(`${pfad}: steht auf noindex, obwohl sie in der Sitemap ist.`);
  if (ohneZitat(robotsMeta)) nichtZitierbar.push(pfad);
  gelesen.set(pfad, lesen(pfad, html));
  if (!/<html[^>]+lang="de"/i.test(html)) hinweise.push(`${pfad}: Sprache „de“ fehlt im html-Element.`);

  for (const [, json] of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(json);
    } catch {
      kritisch.push(`${pfad}: strukturierte Daten (JSON-LD) sind fehlerhaft.`);
    }
  }

  for (const [, href] of html.matchAll(/<a[^>]+href="([^"#?]+)[^"]*"/gi)) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const ziel = href.endsWith("/") || /\.[a-z0-9]+$/i.test(href) ? href : `${href}/`;
    if (!interneLinks.has(ziel)) interneLinks.set(ziel, pfad);
  }
  zeilen.push(`| ${pfad} | ${t?.length ?? 0} | ${d?.length ?? 0} |`);
  seitenDaten.push({ pfad, status, titel: t ?? "", beschreibung: d ?? "", h1 });
}

for (const [t, pfade] of titel) if (pfade.length > 1) kritisch.push(`Gleicher Titel „${t}“ auf ${pfade.join(", ")}.`);
for (const [d, pfade] of beschreibungen)
  if (pfade.length > 1) hinweise.push(`Gleiche Beschreibung auf ${pfade.join(", ")}: „${d.slice(0, 60)}…“`);

/* ---------- Interne Links ---------- */

const geprueft = new Set(urls.map((u) => new URL(u).pathname));
for (const [ziel, quelle] of interneLinks) {
  if (geprueft.has(ziel)) continue;
  const { status, text: html } = await holen(`${BASIS}${ziel}`);
  if (status === 404 || status === 0 || status >= 500) kritisch.push(`Defekter Link auf ${quelle}: ${ziel} (${status}).`);
  if (status !== 200 || /\.[a-z0-9]+$/i.test(ziel)) continue;
  /* Seiten, die mit Absicht fehlen (noindex wie Impressum und Demo, oder alte Adressen,
     die auf eine neue Seite zeigen), sind kein Hinweis wert */
  const { kanon, robots: robotsMeta } = kopf(html);
  if (/noindex/i.test(robotsMeta) || (kanon && kanon !== `${BASIS}${ziel}`)) continue;
  hinweise.push(`${ziel} ist erreichbar, steht aber nicht in der Sitemap.`);
}

/* ---------- Bericht ---------- */

const bericht = [
  `## SEO-Prüfung ${LOKAL ? "(lokaler Build)" : BASIS}`,
  "",
  `${urls.length} Seiten in der Sitemap, ${interneLinks.size} interne Linkziele geprüft.`,
  "",
  kritisch.length ? `### Kritisch (${kritisch.length})\n${kritisch.map((k) => `- ${k}`).join("\n")}` : "### Kritisch\nKeine kritischen Fehler.",
  "",
  hinweise.length ? `### Hinweise (${hinweise.length})\n${hinweise.map((k) => `- ${k}`).join("\n")}` : "### Hinweise\nKeine.",
  "",
  "<details><summary>Alle Seiten</summary>\n\n| Seite | Zeichen Titel | Zeichen Beschreibung |\n|---|---|---|",
  ...zeilen,
  "\n</details>",
].join("\n");

console.log(bericht);

/* Mit --json <datei> zusätzlich als Datei, z. B. für das SEO Center */
const jeSeite = aufbau(gelesen);
const ki = {
  gesperrt: robots.status === 200 ? gesperrteDienste(robots.text, [...gelesen.keys()]) : [],
  nichtZitierbar,
};
const jsonZiel = process.argv[process.argv.indexOf("--json") + 1];
if (process.argv.includes("--json") && jsonZiel) {
  fs.writeFileSync(
    jsonZiel,
    `${JSON.stringify(
      { zeit: new Date().toISOString(), basis: LOKAL ? "lokal" : BASIS, seiten: seitenDaten.map((s) => ({ ...s, ...(jeSeite.has(s.pfad) ? { ki: jeSeite.get(s.pfad) } : {}) })), ki, linkziele: interneLinks.size, kritisch, hinweise },
      null,
      2
    )}\n`
  );
}
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${bericht}\n`);
process.exit(kritisch.length ? 1 : 0);
