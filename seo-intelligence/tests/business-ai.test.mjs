/* Produktseite /business-ai/: Rechenweg des Rechners und Stimmigkeit der vorbereiteten Simulation */
import test from "node:test";
import assert from "node:assert/strict";
import { rechneBa } from "../../lib/business-ai-rechner.ts";
import * as ba from "../../lib/business-ai.ts";

test("Business AI, Rechner: Beispielwerte ergeben den Weg, der auf der Seite steht", () => {
  const r = rechneBa({ anfragen: 300, minutenJeAnfrage: 4, buchungen: 120, minutenJeBuchung: 6, verpasst: 40, kostenProStunde: 30, anteil: 50 });
  assert.equal(r.stundenAnfragen, 20);
  assert.equal(r.stundenBuchungen, 12);
  assert.equal(r.stundenHeute, 32);
  assert.equal(r.stundenFrei, 16);
  assert.equal(r.wertMonat, 480);
  assert.equal(r.wertJahr, 5760);
  assert.equal(r.anrufe, 40);
});

test("Business AI, Rechner: ohne Anteil wird nichts frei, verpasste Anrufe werden nicht in Euro umgerechnet", () => {
  const r = rechneBa({ anfragen: 500, minutenJeAnfrage: 5, buchungen: 0, minutenJeBuchung: 0, verpasst: 999, kostenProStunde: 40, anteil: 0 });
  assert.equal(r.stundenFrei, 0);
  assert.equal(r.wertMonat, 0);
  assert.equal(r.wertJahr, 0);
});

test("Business AI, Simulation: jeder Termin liegt im Kalender der Seite und nichts wird doppelt belegt", () => {
  const belegt = new Set(ba.BA_DEMO_BELEGT.map((t) => `${t.tag} ${t.zeit}`));
  for (const s of ba.BA_DEMO.szenarien) {
    assert.equal(s.zuege.at(-1).von, "ki", `${s.id} endet nicht mit einer Antwort`);
    for (const z of s.zuege) {
      const w = z.wirkung;
      if (!w || w.art === "uebergabe") continue;
      assert.ok(ba.BA_DEMO_ZEITEN.includes(w.zeit), `${s.id}: ${w.zeit} steht nicht im Kalender`);
      assert.ok(w.tag >= 0 && w.tag < ba.BA_TAGE.length, `${s.id}: Tag ${w.tag} gibt es nicht`);
      if (w.art === "verschoben") {
        assert.ok(belegt.has(`${w.vonTag} ${w.vonZeit}`), `${s.id}: der alte Termin steht nicht im Kalender`);
        belegt.delete(`${w.vonTag} ${w.vonZeit}`);
      }
      assert.ok(!belegt.has(`${w.tag} ${w.zeit}`), `${s.id}: ${w.tag} ${w.zeit} ist schon belegt`);
      belegt.add(`${w.tag} ${w.zeit}`);
    }
  }
  for (const k of ["whatsapp", "telefon", "webseite"])
    assert.ok(ba.BA_DEMO.szenarien.some((s) => s.kanal === k), `kein Szenario für ${k}`);
});

test("Business AI, Modelle: jede Zeile der Vergleichstabelle hat alle drei Modelle, ein Preis steht nirgends", () => {
  assert.equal(ba.BA_MODELLE.liste.length, 3);
  for (const z of ba.BA_MODELLE.zeilen)
    for (const m of ba.BA_MODELLE.liste) assert.notEqual(z[m.id], undefined, `„${z.was}“ fehlt bei ${m.name}`);
  assert.doesNotMatch(JSON.stringify(ba.BA_MODELLE), /€|Euro|\d+\s?%/);
});

test("Business AI, Texte: keine Gedankenstriche, „Ansprechpartner“ nur in der Mehrzahl, verwandte Seiten gibt es", async () => {
  const alles = JSON.stringify(ba);
  assert.doesNotMatch(alles, /[–—]/);
  assert.doesNotMatch(alles, /(ein|einen|fester|festen|1) Ansprechpartner\b/i);
  const { offerByPath } = await import("../../lib/offers.ts").catch(() => ({}));
  if (offerByPath) for (const p of ba.BA_VERWANDT) assert.ok(offerByPath(p), `${p} gibt es nicht`);
});
