/* Seitenkopf: Bricht der Kopf der Unterseiten mit der Ersatzschrift genauso um wie mit Archivo?

   Hintergrund: Kommt die Schriftdatei erst nach dem ersten Bild an, zeigt der Browser solange eine
   Ersatzschrift (app/globals.css, „Ersatzschriften für den Seitenkopf“). Bricht Überschrift, Pfadzeile
   oder Einleitung damit anders um, springt die Seite beim Wechsel der Schrift. In der lokalen Vorschau
   ist die Schrift sofort da, der Sprung ist dort nie zu sehen. Dieses Skript sperrt oder verzögert
   deshalb die Schriftdatei.

   Ablauf:  npm run build  →  npm run kopf:messen                 Umbrüche mit und ohne Schrift (Apple, Windows: Arial)
                              npm run kopf:messen -- --android    dasselbe mit Roboto, der Schrift der Android-Handys
                              npm run kopf:messen -- --sprung     Schrift 0,7 s verzögert, gemessener Sprung je Seite (CLS)
                              npm run kopf:messen -- --sprung --skripte   dazu die Skripte 0,6 s verzögert: zeigt Sprünge, die erst
                                                                  beim Start der Seite entstehen (so fiel /demo/ auf)
   Optionen: --basis=https://qontex.de   statt des Ordners out/ die Live-Seite messen
             --breiten=390,393           nur diese Bildschirmbreiten
             --seiten=/kontakt/,/demo/   nur diese Seiten (sonst alle mit dem gemeinsamen Seitenkopf)
   Braucht: installiertes Google Chrome; --android lädt Roboto von Google Fonts in den Arbeitsspeicher.
   Anleitung und Messwerte: docs/SEITENKOPF-SCHRIFT.md */

import { chromium } from "playwright-core";
import { createServer } from "node:http";
import { readFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, extname } from "node:path";

const OUT = join(process.cwd(), "out");
const arg = (name, ersatz) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=").slice(1).join("=") ?? ersatz;
const hat = (name) => process.argv.includes(`--${name}`);
const ANDROID = hat("android");
const SPRUNG = hat("sprung");
const SKRIPTE = hat("skripte");
if (SKRIPTE && !SPRUNG) throw new Error("--skripte gibt es nur zusammen mit --sprung.");
if (ANDROID && SPRUNG) throw new Error("--sprung misst nur mit der Ersatzschrift dieses Rechners. --android gibt es nur für die Zeilenzahl.");
const HANDY = [320, 344, 360, 375, 384, 390, 393, 402, 412, 414, 428, 430, 440];
const GROSS = [600, 768, 820, 1024, 1180, 1280, 1366, 1440, 1536, 1920];
const BREITEN = arg("breiten")?.split(",").map(Number) ?? (SPRUNG ? [360, 390, 393, 412, 768, 1280, 1440] : [...HANDY, ...GROSS]);
const TYPEN = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".jpg": "image/jpeg", ".mp4": "video/mp4", ".txt": "text/plain", ".xml": "application/xml", ".ico": "image/x-icon" };

if (!existsSync(OUT)) throw new Error("out/ fehlt – erst `npm run build` ausführen.");

/** Alle gebauten Seiten, die den gemeinsamen Seitenkopf (components/PageHeader.tsx) benutzen. */
async function kopfSeiten(ordner = OUT, pfad = "/") {
  const seiten = [];
  for (const eintrag of await readdir(ordner, { withFileTypes: true })) {
    if (eintrag.isDirectory() && !eintrag.name.startsWith("_")) seiten.push(...(await kopfSeiten(join(ordner, eintrag.name), `${pfad}${eintrag.name}/`)));
    else if (eintrag.name === "index.html" && (await readFile(join(ordner, eintrag.name), "utf8")).includes('class="kopf-titel')) seiten.push(pfad);
  }
  return seiten.sort();
}

const server = createServer(async (req, res) => {
  let pfad = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  if (pfad.endsWith("/")) pfad += "index.html";
  try {
    const inhalt = await readFile(join(OUT, pfad));
    res.writeHead(200, { "content-type": TYPEN[extname(pfad)] ?? "application/octet-stream" });
    res.end(inhalt);
  } catch {
    res.writeHead(404).end("404");
  }
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const BASIS = arg("basis", `http://127.0.0.1:${server.address().port}`).replace(/\/$/, "");
const SEITEN = arg("seiten")?.split(",") ?? (await kopfSeiten());

/** Roboto (lateinisch, alle Stärken) einmal von Google Fonts in den Arbeitsspeicher holen. */
async function robotoHolen() {
  const css = await (await fetch("https://fonts.googleapis.com/css2?family=Roboto:wdth,wght@75..100,100..900", { headers: { "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36" } })).text();
  const adresse = /\/\* latin \*\/[^}]*?url\(([^)]+)\)/.exec(css)?.[1];
  if (!adresse) throw new Error("Adresse der Roboto-Datei im Stylesheet von Google Fonts nicht gefunden.");
  return Buffer.from(await (await fetch(adresse)).arrayBuffer());
}
const ROBOTO = ANDROID ? await robotoHolen() : null;
const ROBOTO_ADRESSE = "https://roboto.invalid/roboto.woff2";

/** Läuft in der Seite: stellt die Schriften so, wie ein Android-Handy sie hat. Dort gibt es kein Arial
 *  (Regeln mit local("Arial…") fallen aus) und die Systemschrift ist Roboto. */
function wieAndroid(adresse) {
  const quelle = `url("${adresse}") format("woff2")`;
  const neu = [`@font-face{font-family:"Helvetica Neue";src:${quelle};font-weight:100 900;font-stretch:75% 100%}`];
  const durchgehen = (eltern) => {
    let regeln;
    try { regeln = eltern.cssRules; } catch { return; }
    for (let i = regeln.length - 1; i >= 0; i--) {
      const r = regeln[i];
      if (!(r instanceof CSSFontFaceRule)) { if (r.cssRules) durchgehen(r); continue; }
      const src = r.style.getPropertyValue("src");
      if (/url\(/.test(src)) continue;
      if (/local\(["']?Roboto/i.test(src)) neu.push(r.cssText.replace(/src:[^;]+;/, `src:${quelle};font-stretch:75% 100%;`));
      eltern.deleteRule(i);
    }
  };
  for (const blatt of document.styleSheets) durchgehen(blatt);
  const stil = document.createElement("style");
  stil.textContent = neu.join("\n");
  document.head.appendChild(stil);
}

/** Läuft in der Seite: Zeilenzahl von Überschrift und Einleitung, Aufteilung der Pfadzeile.
 *  Bei der Pfadzeile zählt nicht nur die Zahl der Reihen: Rutscht ein Eintrag in die andere Reihe,
 *  springt er quer über den Bildschirm, und das wiegt in der Messung von Google am schwersten.
 *  Deshalb steht hier, wie viele Einträge in jeder Reihe liegen, z. B. „3+1“. */
function lesen() {
  const h1 = document.querySelector("h1.kopf-titel");
  const ol = document.querySelector("nav.kopf-pfad ol");
  const zeilen = (el) => { if (!el) return 0; const r = document.createRange(); r.selectNodeContents(el); return new Set([...r.getClientRects()].filter((x) => x.width > 1).map((x) => Math.round(x.top / 4))).size; };
  const reihen = new Map();
  for (const li of ol?.children ?? []) { const r = li.getBoundingClientRect(); const mitte = Math.round((r.top + r.height / 2) / 12); reihen.set(mitte, (reihen.get(mitte) ?? 0) + 1); }
  const aufteilung = [...reihen.entries()].sort((a, b) => a[0] - b[0]).map((x) => x[1]).join("+");
  return { Überschrift: zeilen(h1), Pfadzeile: aufteilung, Einleitung: zeilen(document.querySelector(".kopf-text")) };
}

const browser = await chromium.launch({ channel: "chrome", headless: true });
const schriftSperren = (seite, verzug) => seite.route(/\.woff2?(\?|$)/, async (r) => {
  if (r.request().url() === ROBOTO_ADRESSE) return r.fulfill({ body: ROBOTO, contentType: "font/woff2", headers: { "access-control-allow-origin": "*" } });
  if (verzug === undefined) return r.abort();
  await new Promise((ok) => setTimeout(ok, verzug));
  return r.continue();
});
const umgebung = (breite) => ({ viewport: { width: breite, height: breite < 700 ? 844 : 900 }, deviceScaleFactor: breite < 700 ? 2 : 1, isMobile: breite < 700, hasTouch: breite < 700 });

/** Zeilenzahlen einer Seite über mehrere Breiten, mit Archivo oder mit der Ersatzschrift. */
async function umbrueche(pfad, breiten, ohneSchrift) {
  const ctx = await browser.newContext(umgebung(breiten[0]));
  const seite = await ctx.newPage();
  if (ohneSchrift) await schriftSperren(seite);
  await seite.goto(BASIS + pfad, { waitUntil: "load" });
  if (!ohneSchrift) await seite.evaluate(() => document.fonts.ready);
  // Die Regeln in app/globals.css nennen die Schrift beim Namen. Heißt sie im Build anders, griffe
  // überall nur noch die Ersatzschrift und dieser Vergleich fände trotzdem keinen Unterschied.
  if (!ohneSchrift && !(await seite.evaluate(() => [...document.fonts].some((f) => f.family.replace(/["']/g, "") === "Archivo" && f.status === "loaded")))) ohneArchivo.add(pfad);
  await seite.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important}" });
  if (ohneSchrift && ANDROID) await seite.evaluate(wieAndroid, ROBOTO_ADRESSE);
  if (ohneSchrift) await seite.evaluate(async () => { void document.body.offsetHeight; for (const f of document.fonts) if (f.status === "unloaded") { try { await f.load(); } catch {} } });
  await seite.waitForTimeout(300);
  const aus = {};
  for (const b of breiten) { await seite.setViewportSize({ width: b, height: b < 700 ? 844 : 900 }); await seite.waitForTimeout(15); aus[b] = await seite.evaluate(lesen); }
  await ctx.close();
  return aus;
}

/** Sprung (CLS) einer Seite, wenn die Schriftdatei verzögert ankommt, mit --skripte auch die Skripte.
    Lokal starten die Skripte sonst vor dem ersten Bild, und ein Sprung beim Start bleibt unsichtbar. */
async function sprung(pfad, breite) {
  const ctx = await browser.newContext(umgebung(breite));
  const seite = await ctx.newPage();
  await schriftSperren(seite, 700);
  if (SKRIPTE) await seite.route(/\.js(\?|$)/, async (r) => { await new Promise((ok) => setTimeout(ok, 600)); return r.continue(); });
  await seite.addInitScript(() => {
    window.__sprung = 0;
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__sprung += e.value; }).observe({ type: "layout-shift", buffered: true });
  });
  await seite.goto(BASIS + pfad, { waitUntil: "load" });
  await seite.evaluate(() => document.fonts.ready);
  await seite.waitForTimeout(700);
  const wert = await seite.evaluate(() => window.__sprung);
  await ctx.close();
  return wert;
}

const schlange = [...SEITEN];
const ohneArchivo = new Set();
const abweichungen = { Überschrift: [], Pfadzeile: [], Einleitung: [] };
const spruenge = [];
let faelle = 0;
await Promise.all(Array.from({ length: SPRUNG ? 3 : 5 }, async () => {
  while (schlange.length) {
    const pfad = schlange.shift();
    if (SPRUNG) { for (const b of BREITEN) spruenge.push({ pfad, breite: b, wert: await sprung(pfad, b) }); continue; }
    for (const breiten of [BREITEN.filter((b) => b < 700), BREITEN.filter((b) => b >= 700)]) {
      if (!breiten.length) continue;
      const [mit, ohne] = await Promise.all([umbrueche(pfad, breiten, false), umbrueche(pfad, breiten, true)]);
      for (const b of breiten) {
        faelle += 1;
        for (const teil of Object.keys(abweichungen)) if (mit[b][teil] !== ohne[b][teil]) abweichungen[teil].push(`${pfad} bei ${b} px: ${ohne[b][teil]} → ${mit[b][teil]}`);
      }
    }
  }
}));
await browser.close();
server.close();

console.log(`${BASIS} · ${SEITEN.length} Seiten${ANDROID ? " · Ersatzschrift wie auf Android (Roboto)" : " · Ersatzschrift dieses Rechners (Arial)"}${SKRIPTE ? " · Skripte verzögert" : ""}`);
if (SPRUNG) {
  for (const b of BREITEN) {
    const l = spruenge.filter((x) => x.breite === b);
    console.log(`  ${String(b).padStart(4)} px: höchster Wert ${Math.max(...l.map((x) => x.wert)).toFixed(3)} · über 0,1: ${l.filter((x) => x.wert > 0.1).length} · über 0,02: ${l.filter((x) => x.wert > 0.02).length}`);
  }
  for (const x of spruenge.filter((x) => x.wert > 0.02).sort((a, c) => c.wert - a.wert)) console.log(`    ${x.wert.toFixed(3)}  ${x.pfad} bei ${x.breite} px`);
} else {
  console.log(`${faelle} Fälle (Seite × Breite). Zeilen mit Ersatzschrift → mit Archivo, wo sie sich unterscheiden (Pfadzeile: Einträge je Reihe):`);
  for (const [teil, liste] of Object.entries(abweichungen)) {
    console.log(`  ${teil}: ${liste.length}`);
    for (const zeile of liste) console.log(`    ${zeile}`);
  }
  if (ohneArchivo.size) {
    console.error(`\nACHTUNG: Auf ${ohneArchivo.size} Seiten ist keine Schrift mit dem Namen „Archivo“ geladen. Die Regeln in app/globals.css (.kopf-titel, .kopf-pfad, .kopf-text) nennen diesen Namen, das Ergebnis oben sagt dann nichts aus. Namen der Schrift im Build prüfen (app/layout.tsx).`);
    process.exitCode = 1;
  }
}
