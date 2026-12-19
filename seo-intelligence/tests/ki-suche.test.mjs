/* KI-Suche: Google-Zahlen, Protokoll, Aufbau der Seiten, Warnungen. Ohne Netz und ohne echtes Protokoll. */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import zlib from "node:zlib";
import { aufbau, darf, gesperrteDienste, kurzeAntwort, lesen } from "../../scripts/seo-pilot/ki-aufbau.mjs";
import { intelligence } from "../../seo-center/intelligence.mjs";
import { auffrischen } from "../../seo-center/server.mjs";
import { searchConsole } from "../anbindungen/searchconsole.mjs";
import { heute, tageZurueck } from "../kern/db.mjs";
import { aufbauMerken, kiUebersicht, kiZahlenHolen, warnungen } from "../module/ki-suche.mjs";
import { lauf } from "../orchester.mjs";
import { testGsc, testKontext } from "./hilfe.mjs";

const CHATGPT = "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot";
const MENSCH = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1";
const zeile = (tag, adresse, { status = 200, von = "", programm = CHATGPT, methode = "GET" } = {}) => JSON.stringify({ zeit: `${tag}T12:00:00+00:00`, methode, adresse, status, von, programm });
const geprueft = (ki = { gesperrt: [], nichtZitierbar: [] }) => ({ ki, seiten: [{ pfad: "/", titel: "Start", ki: { antwort: true, fragen: 0, quellen: 0, ratgeber: false } }, { pfad: "/bremen/", titel: "Bremen", ki: { antwort: true, fragen: 3, quellen: 0, ratgeber: true } }] });
const protokoll = (...dateien) => {
  const ordner = fs.mkdtempSync(path.join(os.tmpdir(), "seo-ki-"));
  for (const [name, zeilen] of dateien) fs.writeFileSync(path.join(ordner, name), name.endsWith(".gz") ? zlib.gzipSync(zeilen.join("\n")) : `${zeilen.join("\n")}\n`);
  return path.join(ordner, "qontex.log");
};
const testKi = (werte) => ({ ki: async () => ({ tage: werte, seiten: werte.map((w) => ({ ...w, seite: "https://qontex.de/bremen/" })) }) });
const tageswerte = (n, f) => [...Array(n)].map((_, i) => ({ datum: tageZurueck(i + 3), ...f(i) }));

test("Protokoll: zählt echte Seiten, erkennt Besuche, speichert nichts doppelt", async () => {
  const [gestern, davor] = [tageZurueck(1), tageZurueck(2)];
  const datei = protokoll(
    ["qontex.log", [
      zeile(gestern, "/bremen/"), zeile(gestern, "/bremen/?utm_source=chatgpt.com"), zeile(gestern, "/bremen/", { status: 403 }), zeile(gestern, "/bremen", { status: 301 }),
      zeile(gestern, "/.env", { status: 404 }), zeile(gestern, "/wp-config.php"), zeile(gestern, "/", { methode: "HEAD" }), "kaputt {",
      zeile(gestern, "/bremen/?utm_source=chatgpt.com", { programm: MENSCH }), zeile(gestern, "/", { programm: MENSCH, von: "https://www.perplexity.ai/" }),
      zeile(gestern, "/", { programm: MENSCH, von: "https://nichtchatgpt.com/" }), zeile(gestern, "/", { programm: "FinseoBot/1.0", von: "https://chatgpt.com/" }),
    ]],
    ["qontex.log.1.gz", [zeile(davor, "/", { programm: "PerplexityBot/1.0" })]],
    ["anderes.log", [zeile(gestern, "/")]]
  );
  const k = await testKontext({ kiProtokoll: datei });
  aufbauMerken(k.db, geprueft());
  await kiZahlenHolen(k);
  await kiZahlenHolen(k);
  assert.deepEqual(k.db.alle("SELECT dienst, seite, gelesen, abgewiesen FROM ki_abrufe ORDER BY dienst").map((x) => Object.values(x)), [["ChatGPT-User", "/bremen/", 2, 1], ["PerplexityBot", "/", 1, 0]]);
  assert.deepEqual(k.db.alle("SELECT von, seite, n FROM ki_besuche ORDER BY von").map((x) => Object.values(x)), [["ChatGPT", "/bremen/", 1], ["Perplexity", "/", 1]]);
  const u = kiUebersicht(k, 28);
  assert.equal(u.zugriffe.seit, davor);
  assert.equal(u.zugriffe.dienste.find((d) => d.id === "ChatGPT-User").vorher, null, "ohne vollen Zeitraum davor kein Vergleich");
  fs.writeFileSync(datei, `${zeile(gestern, "/")}\n`);
  await kiZahlenHolen(k);
  assert.equal(k.db.eine("SELECT gelesen FROM ki_abrufe WHERE dienst = 'ChatGPT-User'").gelesen, 2, "ein angeschnittener Tag ersetzt keinen vollständigen");
});

test("Google: fragt nur den Bereich KI-Antworten ab, ohne Suchanfragen", async () => {
  const ordner = fs.mkdtempSync(path.join(os.tmpdir(), "seo-ki-"));
  const { generateKeyPairSync } = await import("node:crypto");
  fs.writeFileSync(path.join(ordner, "konto.json"), JSON.stringify({ client_email: "test@example.org", private_key: generateKeyPairSync("rsa", { modulusLength: 2048 }).privateKey.export({ type: "pkcs8", format: "pem" }) }));
  const gefragt = [];
  const g = searchConsole("https://qontex.de/", { SEO_GOOGLE_DIENSTKONTO: path.join(ordner, "konto.json") }, async (url, o) => {
    if (url.includes("oauth2")) return Response.json({ access_token: "x", expires_in: 3600 });
    const b = JSON.parse(o.body);
    gefragt.push(b);
    return Response.json({ rows: [{ keys: ["2026-12-01", "https://qontex.de/"].slice(0, b.dimensions.length), clicks: 1, impressions: 5 }] });
  });
  assert.deepEqual(await g.ki("2026-12-01", "2026-12-02"), { tage: [{ datum: "2026-12-01", klicks: 1, impressionen: 5 }], seiten: [{ datum: "2026-12-01", seite: "https://qontex.de/", klicks: 1, impressionen: 5 }] });
  assert.ok(gefragt.length === 2 && gefragt.every((b) => b.scope === "GENERATIVE_AI" && !b.dimensions.includes("query")));
});

test("Google-Zahlen: Vergleich nur mit vollem Zeitraum davor, Warnung bei Einbruch, Ausfall behält den Stand", async () => {
  const k = await testKontext({ gsc: testKi(tageswerte(20, (i) => ({ klicks: i < 7 ? 0 : 2, impressionen: i < 7 ? 10 : 50 }))) });
  await kiZahlenHolen(k);
  const sieben = kiUebersicht(k, 7).google;
  assert.deepEqual([{ ...sieben.jetzt }, { ...sieben.vorher }], [{ klicks: 0, impressionen: 70 }, { klicks: 14, impressionen: 350 }]);
  assert.equal(sieben.aussagekraeftig, false, "70 Impressionen sind zu wenig für einen Vergleich");
  assert.equal(sieben.verlauf.length, 7);
  assert.equal(kiUebersicht(k, 28).google.vorher, null);
  assert.match(warnungen(k.db)[0].titel, /seltener in Googles KI-Antworten/);
  await kiZahlenHolen({ ...k, gsc: { ki: async () => { throw new Error("Search Console antwortet mit 500."); } } });
  const danach = kiUebersicht(k, 7).google;
  assert.match(danach.fehler, /500/);
  assert.equal(danach.jetzt.impressionen, 70);
  const leer = await testKontext({ gsc: testKi([]) });
  await kiZahlenHolen(leer);
  assert.equal(kiUebersicht(leer, 28).google.leer, true, "keine Zahlen ist etwas anderes als nicht verbunden");
});

test("Aufbau: Ratgeber brauchen die Antwort im Artikel, Kundenlinks sind keine Quellen", () => {
  const p = "Wir bauen Websites, Assistenten und Software für Betriebe in Bremen und im Umland.";
  const fuss = '<h2>Worum geht es bei Ihnen?</h2><a href="https://wa.me/49">WhatsApp</a>';
  const seiten = new Map([
    ["/a/", `<h1>A</h1><p>Kurz.</p><p>${p}</p><h2>Was kostet das?</h2><h3>Wie lange dauert das?</h3><a href="https://www.reifencenterbremen.de/">Kunde</a>${fuss}`],
    ["/ratgeber/b/", `<h1>B</h1><p>${p}</p><article><h2>Reicht das?</h2></article>${fuss}`],
    ["/ratgeber/c/", `<h1>C</h1><p>${p}</p><article class="x"><p class="y">${p}</p></article><p>Quelle: <a href="https://www.wko.at/x">WKO</a></p>${fuss}<script type="application/ld+json">[{"@type":"Question"},{"@type":"Question"}]</script>`],
    ["/d/", `<h1>D</h1><p>${"Wort ".repeat(80)}.</p>${fuss}`],
  ].map(([pfad, html]) => [pfad, lesen(pfad, html)]));
  assert.deepEqual([...aufbau(seiten)].map(([pfad, s]) => [pfad, ...Object.values(s)]), [["/a/", true, 2, 0, false], ["/ratgeber/b/", false, 0, 0, true], ["/ratgeber/c/", true, 2, 1, true], ["/d/", false, 0, 0, false]]);
  assert.equal(kurzeAntwort("Wir haben am 9. Dezember 2026 begonnen. Die Arbeit dauert bis zum 1. Oktober. Danach ist alles online."), true, "Datum ist kein Satzende");
});

test("robots.txt: eigene Gruppe vor *, längster Pfad gewinnt, Lernmaterial ist keine Warnung", () => {
  const r = "User-agent: *\nAllow: /\nDisallow: /intern/\n\nUser-agent: GPTBot\nUser-agent: OAI-SearchBot\nDisallow: /\nAllow: /bremen/ # bleibt offen\n";
  assert.equal(darf(r, "ChatGPT-User", "/"), true);
  assert.equal(darf(r, "ChatGPT-User", "/intern/x"), false);
  assert.equal(darf(r, "OAI-SearchBot", "/bremen/"), true);
  assert.deepEqual(gesperrteDienste(r, ["/", "/bremen/"]), [{ id: "OAI-SearchBot", anbieter: "ChatGPT", pfade: ["/"] }]);
  assert.equal(darf("", "GPTBot", "/"), true);
});

test("Warnungen: gesperrt, nicht zitierbar, abgewiesen, weniger Abrufe", async () => {
  const k = await testKontext();
  aufbauMerken(k.db, geprueft());
  assert.deepEqual(warnungen(k.db), []);
  aufbauMerken(k.db, geprueft({ gesperrt: [{ id: "OAI-SearchBot", anbieter: "ChatGPT", pfade: ["/"] }], nichtZitierbar: ["/bremen/"] }));
  for (let i = 1; i <= 16; i++) k.db.tun("INSERT INTO ki_abrufe VALUES (?, 'ChatGPT-User', '/', ?, ?)", tageZurueck(i), i <= 7 ? 2 : 20, i === 1 ? 12 : 0);
  k.db.tun("INSERT INTO ki_stand (quelle, zeit, seit) VALUES ('protokoll', ?, ?)", new Date().toISOString(), tageZurueck(16));
  assert.deepEqual(warnungen(k.db).map((w) => w.titel.split(" ").slice(0, 3).join(" ")), ["robots.txt sperrt OAI-SearchBot", "Google darf aus", "Der Server weist", "ChatGPT, Claude und"]);
});

test("Auffrischen ohne Zeitplan: holt auch die normalen Google-Zahlen, ein Ausfall hält den Rest nicht auf", async () => {
  const google = { ...testGsc("/bremen/", "ki agentur bremen"), ...testKi(tageswerte(20, () => ({ klicks: 1, impressionen: 20 }))) };
  const k = await testKontext({ gsc: google });
  await auffrischen(k);
  assert.ok(k.db.eine("SELECT MAX(datum) AS d FROM gsc_summen").d >= tageZurueck(3), "sonst bleibt der Zeitraum der KI-Suche stehen");
  assert.equal(kiUebersicht(k, 7).google.bis, tageZurueck(3));
  const ohne = await testKontext({ gsc: { ...google, summen: async () => { throw new Error("Search Console antwortet mit 500."); } } });
  await auffrischen(ohne);
  assert.equal(kiUebersicht(ohne, 7).google.jetzt.impressionen, 140);
});

test("Center und täglicher Lauf: ohne Verbindungen steht dort, was fehlt", async () => {
  const k = await testKontext({ kiProtokoll: null, technikBericht: async () => ({ ...geprueft(), kritisch: [], hinweise: [] }) });
  const r = await lauf(k, "taeglich");
  assert.equal(r.status, "fertig");
  const si = intelligence(k);
  const d = si.finden("GET", "/api/si/ki/28").tun({}, {});
  assert.deepEqual([d.google, d.zugriffe, d.verbunden, d.warnungen], [null, null, { google: false, protokoll: false }, []]);
  assert.deepEqual(d.aufbau.seiten.map((s) => [s.seite, s.fehlt]), [["/", ["Fragen"]], ["/bremen/", ["Quellen"]]]);
  assert.throws(() => si.finden("GET", "/api/si/ki/5").tun({}, {}), /Zeitraum/);
  assert.equal(k.db.eine("SELECT COUNT(*) AS n FROM protokoll WHERE modul = 'KI-Suche' AND stufe = 'hinweis'").n, 2);
  assert.ok(heute() >= d.aufbau.zeit.slice(0, 10));
});
