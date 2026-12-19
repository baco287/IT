#!/usr/bin/env node
/* ==================================================================
   QonteX SEO Intelligence: Start von Hand oder per Zeitplan.

     npm run seo:agent -- taeglich        Google-Zahlen, Technik, geplante Seiten
     npm run seo:agent -- woechentlich    Suchbegriffe, Wettbewerb, Entwürfe, Bericht
     npm run seo:agent -- monatlich       Ladezeiten, Aktualität, Themenfelder, Bericht
     npm run seo:agent -- stand           zeigt, was verbunden ist und was wartet
     npm run seo:agent -- wettbewerber liste.json
     npm run seo:agent -- sicherung ziel.db

   Mit --erzwingen läuft ein Zeitplan-Lauf ein zweites Mal am selben Tag.
   Einrichtung und Schlüssel: docs/seo-agent-setup.md
   ================================================================== */
import fs from "node:fs";
import { sichern } from "./kern/db.mjs";
import { SchonBelegt } from "./kern/lauf.mjs";
import { verbrauchStand } from "./kern/ki.mjs";
import { systemdTermin } from "./kern/zeitplan.mjs";
import { ladeSchluessel } from "./kern/umgebung.mjs";
import { LAEUFE, anbindungen, kontext, lauf } from "./orchester.mjs";

const [was = "stand", ziel] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
ladeSchluessel();
const ausloeser = process.env.SEO_AUSLOESER || "Hand";
const k = await kontext();

try {
  if (LAEUFE[was]) {
    const r = await lauf(k, was, { ausloeser, erzwingen: process.argv.includes("--erzwingen") });
    if (r.status === "uebersprungen") console.log("Dieser Lauf ist schon erledigt. Noch einmal: --erzwingen");
    for (const p of k.db.alle("SELECT modul, stufe, text FROM protokoll WHERE lauf_id = ? ORDER BY id", r.laufId))
      if (r.status !== "uebersprungen") console.log(`${{ info: " ", hinweis: "!", fehler: "✗" }[p.stufe]} ${p.modul}: ${p.text}`);
    console.log(`\nLauf ${r.laufId}: ${r.status}`);
    process.exitCode = r.status === "fehler" || r.status === "teilweise" ? 1 : 0;
  } else if (was === "stand") {
    console.log("Verbindungen:");
    for (const a of anbindungen(k)) console.log(`  ${a.verbunden ? "✓" : "–"} ${a.name}${a.verbunden ? "" : `  (fehlt: ${a.fehlt})`}`);
    console.log(`\nAUTO_PUBLISH: ${k.einstellungen.autoPublish}`);
    const s = verbrauchStand(k.db);
    console.log(`Kosten: heute ${s.tag.toFixed(2)} von ${k.einstellungen.kostenlimitDollar.jeTag} $, Monat ${s.monat.toFixed(2)} von ${k.einstellungen.kostenlimitDollar.jeMonat} $`);
    console.log("Inhalte:", k.db.alle("SELECT status, COUNT(*) AS n FROM inhalte GROUP BY status").map((x) => `${x.status} ${x.n}`).join(", ") || "noch keine");
    console.log("Suchbegriffe:", k.db.eine("SELECT COUNT(*) AS n FROM keywords").n);
  } else if (was === "wettbewerber" && ziel) {
    for (const w of JSON.parse(fs.readFileSync(ziel, "utf8")))
      k.db.tun("INSERT INTO wettbewerber (name, domain, markt, notiz) VALUES (?, ?, ?, ?) ON CONFLICT (domain) DO UPDATE SET name = excluded.name, markt = excluded.markt, notiz = excluded.notiz", w.name, w.domain, w.markt, w.notiz ?? "");
    console.log(`${k.db.eine("SELECT COUNT(*) AS n FROM wettbewerber").n} Wettbewerber gespeichert.`);
  } else if (was === "termin" && LAEUFE[ziel]) {
    console.log(systemdTermin(k.einstellungen.zeitplan, ziel));
  } else if (was === "sicherung" && ziel) {
    sichern(k.db, ziel);
    console.log(`Gesichert: ${ziel}`);
  } else {
    console.error(`„${was}“ gibt es nicht. Möglich: ${[...Object.keys(LAEUFE), "stand", "wettbewerber <datei>", "sicherung <ziel>"].join(", ")}`);
    process.exitCode = 2;
  }
} catch (e) {
  console.error(e instanceof SchonBelegt ? e.message : e);
  process.exitCode = 1;
} finally {
  k.db.schliessen();
}
