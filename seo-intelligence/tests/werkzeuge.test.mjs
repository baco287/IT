/* Rechenwege der öffentlichen Werkzeuge unter /tools/ */
import test from "node:test";
import assert from "node:assert/strict";
import { rechne, zahl } from "../../lib/rechner.ts";
import { ANTWORTEN, BEREICHE, schluessel, werte } from "../../lib/digitalcheck.ts";

test("Rechner: Beispielwerte ergeben den Weg, der auf der Seite steht", () => {
  const r = rechne({ personen: 3, stundenProWoche: 4, kostenProStunde: 35, anteil: 50, laufendProMonat: 150, einmalig: 0 });
  assert.equal(r.stundenHeute, 46);
  assert.equal(r.stundenFrei, 23);
  assert.equal(r.wert, 805);
  assert.equal(r.uebrig, 655);
  assert.equal(r.monate, null);
});

test("Rechner: Verlust wird nicht schöngerechnet", () => {
  const r = rechne({ personen: 1, stundenProWoche: 1, kostenProStunde: 30, anteil: 20, laufendProMonat: 200, einmalig: 5000 });
  assert.ok(r.uebrig < 0);
  assert.equal(r.monate, null);
});

test("Rechner: einmalige Kosten werden in Monate umgerechnet", () => {
  assert.equal(rechne({ personen: 3, stundenProWoche: 4, kostenProStunde: 35, anteil: 50, laufendProMonat: 150, einmalig: 6550 }).monate, 10);
});

test("Zahlen in deutscher Schreibweise", () => {
  for (const [text, soll] of [["4", 4], ["4,5", 4.5], ["4.5", 4.5], ["1.200", 1200], ["1.234,5", 1234.5], [" 35 ", 35]]) assert.equal(zahl(text), soll, text);
  for (const text of ["", "abc", "-3", "12 Euro", ","]) assert.ok(Number.isNaN(zahl(text)), text);
});

test("Check: schwächster Bereich zuerst, bei Gleichstand die Sicherheit", () => {
  const alle = (wert) => Object.fromEntries(BEREICHE.flatMap((b) => b.fragen.map((_, i) => [schluessel(b.id, i), wert])));
  assert.equal(werte({}).fertig, false);
  assert.equal(werte(alle(1)).zuerst.bereich.id, "sicherheit");
  const a = { ...alle(2), [schluessel("ablaeufe", 1)]: 0 };
  assert.equal(werte(a).zuerst.bereich.id, "ablaeufe");
  assert.equal(werte(a).fertig, true);
  assert.deepEqual(ANTWORTEN.map((x) => x.wert), [2, 1, 0]);
});
