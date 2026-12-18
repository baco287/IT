/* Der ganze Weg: Suchbegriff → Idee → Briefing → Text → Prüfung → Korrektur → Freigabe →
   Veröffentlichung → Auswertung. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { tageZurueck, heute } from "../kern/db.mjs";
import { entscheiden, inhalt, letzteVersion, letzterPruefbericht, neueVersion, setzeStatus } from "../kern/inhalte.mjs";
import { merken } from "../module/keywords.mjs";
import { ideenAnlegen, priorisieren } from "../module/strategie.mjs";
import { bearbeiten, lauf, veroeffentlichen } from "../orchester.mjs";
import { BEGRIFF, MENSCH, briefing, testGsc, testKi, testKontext, text } from "./hilfe.mjs";

const faktenGut = { aussagen: [{ text: "Vorlagen sparen Suchzeit", urteil: "allgemein bekannt", begruendung: "Fachwissen" }], gesamteindruck: "in Ordnung" };

async function bisZurFreigabe(k) {
  merken(k.db, { begriff: BEGRIFF, herkunft: "Hand", angebot: "/leistungen/prozessautomatisierung", kategorie: "automatisierung", zielArt: "ratgeber" });
  priorisieren(k);
  const [id] = ideenAnlegen(k).angelegt;
  return { id, ergebnis: await bearbeiten(k, id) };
}

test("vom Suchbegriff bis zur Auswertung", async () => {
  const ki = testKi(briefing, text({ einleitung: "Mit uns sparen Sie bis zu 40 Stunden im Monat, denn unsere Kunden haben ihre Angebote nach einer Woche deutlich schneller fertig als vorher." }), text(), faktenGut);
  const k = await testKontext({ ki });

  const { id, ergebnis } = await bisZurFreigabe(k);
  assert.equal(ergebnis.bestanden, true, ergebnis.kritisch.join("\n"));
  assert.equal(inhalt(k.db, id).status, "Bereit zur Freigabe");
  /* Die erste Fassung hatte erfundene Zahlen. Sie ist aufgehalten und einmal korrigiert worden. */
  assert.equal(letzteVersion(k.db, id).version, 2);
  const erster = k.db.eine("SELECT p.* FROM pruefberichte p JOIN versionen v ON v.id = p.version_id WHERE v.version = 1");
  assert.equal(erster.bestanden, 0);
  assert.match(erster.kritisch, /Ergebniszahl/);
  assert.match(ki.gefragt[2].auftrag, /DAS MUSS GEÄNDERT WERDEN/);

  /* Nichts geht ohne Mensch online */
  await assert.rejects(veroeffentlichen(k, id, MENSCH), /erst nach der Freigabe/);
  assert.throws(() => entscheiden(k.db, id, "freigegeben", { name: "Agent", art: "programm" }), /nur ein Mensch/);
  assert.throws(() => setzeStatus(k.db, id, "Freigegeben", { name: "Agent", art: "programm" }), /nur ein Mensch/);
  assert.equal(k.abgelegt.length, 0);

  entscheiden(k.db, id, "freigegeben", MENSCH, "gelesen", 2);
  const { pfad } = await veroeffentlichen(k, id, MENSCH);
  assert.equal(pfad, "/ratgeber/angebote-schneller-schreiben-malerbetrieb/");
  assert.equal(k.abgelegt[0].veroeffentlicht, heute());
  assert.equal(inhalt(k.db, id).status, "Veröffentlicht");
  assert.equal(k.db.eine("SELECT status FROM keywords WHERE begriff = ?", BEGRIFF).status, "abgedeckt");

  /* Auswertung: Deutschland und Österreich getrennt, Empfehlung mit Beleg */
  k.gsc = testGsc(pfad, BEGRIFF);
  const r = await lauf(k, "taeglich");
  assert.equal(r.status, "fertig", r.fehler.join("\n"));
  const e = k.db.eine("SELECT * FROM empfehlungen WHERE seite = ?", pfad);
  assert.equal(e.art, "ausbauen");
  assert.equal(JSON.parse(e.belege).impressionen, 28 * 21);
  const woche = await lauf(k, "woechentlich");
  assert.equal(woche.fehler.length, 0, woche.fehler.join("\n"));
  const bericht = JSON.parse(k.db.eine("SELECT daten FROM berichte WHERE art = 'woche'").daten);
  assert.equal(bericht.vergleich.DE.jetzt.impressionen, 7 * 25);
  assert.equal(bericht.vergleich.AT.jetzt.impressionen, 7);
  assert.equal(bericht.vergleich.AT.aussagekraeftig, false, "7 Impressionen sind kein Trend");
  assert.equal(bericht.veroeffentlicht[0].pfad, pfad);
  assert.ok(k.db.eine("SELECT SUM(dollar) AS s FROM verbrauch").s > 0);
});

test("eine Änderung nach der Freigabe macht die Freigabe ungültig", async () => {
  const k = await testKontext({ ki: testKi(briefing, text(), faktenGut) });
  const { id } = await bisZurFreigabe(k);
  entscheiden(k.db, id, "freigegeben", MENSCH, "", 1);
  neueVersion(k.db, id, { ...letzteVersion(k.db, id).daten, titel: "Heimlich geänderte Überschrift im Betrieb" }, { name: "Agent", art: "programm" }, "Test");
  await assert.rejects(veroeffentlichen(k, id, MENSCH), /Ohne Freigabe für genau diese Fassung/);
  assert.equal(k.abgelegt.length, 0);
});

test("freigegeben wird nur die Fassung, die zu sehen war", async () => {
  const k = await testKontext({ ki: testKi(briefing, text(), faktenGut) });
  const { id } = await bisZurFreigabe(k);
  assert.throws(() => entscheiden(k.db, id, "freigegeben", MENSCH, "", 7), /inzwischen geändert/);
});

test("ein falscher Fakt hält den Entwurf auf", async () => {
  const falsch = { aussagen: [{ text: "QonteX hat ein Büro in Wien", urteil: "falsch", begruendung: "steht nirgends" }], gesamteindruck: "" };
  const k = await testKontext({ ki: testKi(briefing, text(), falsch, text({ kurz: "Angebote im Betrieb" }), falsch) });
  const { id, ergebnis } = await bisZurFreigabe(k);
  assert.equal(ergebnis.bestanden, false);
  assert.equal(inhalt(k.db, id).status, "In Bearbeitung");
  assert.match(letzterPruefbericht(k.db, letzteVersion(k.db, id).id).kritisch[0], /Faktencheck/);
});

test("AUTO_PUBLISH=false: Fälliges wird gemeldet, nicht veröffentlicht. true: nur mit Freigabe", async () => {
  for (const [wert, erwartet] of [["false", 0], ["ja", 0], ["true", 1]]) {
    const k = await testKontext({ ki: testKi(briefing, text(), faktenGut) }, { AUTO_PUBLISH: wert });
    const { id } = await bisZurFreigabe(k);
    entscheiden(k.db, id, "freigegeben", MENSCH, "", 1);
    setzeStatus(k.db, id, "Geplant", MENSCH);
    k.db.tun("UPDATE inhalte SET geplant_fuer = ? WHERE id = ?", tageZurueck(1), id);
    const r = await lauf(k, "taeglich");
    assert.equal(k.abgelegt.length, erwartet, `AUTO_PUBLISH=${wert}`);
    assert.equal(r.ergebnis["Veröffentlichungsplan"].faellig, 1);
  }
});

test("ohne Schlüssel laufen alle Pläne durch und sagen, was fehlt", async () => {
  const k = await testKontext();
  for (const art of ["taeglich", "woechentlich", "monatlich"]) assert.equal((await lauf(k, art)).status, "fertig", art);
  const p = k.db.alle("SELECT text FROM protokoll WHERE stufe = 'hinweis'").map((x) => x.text).join("\n");
  assert.match(p, /Search Console ist nicht verbunden/);
  assert.match(p, /Claude ist nicht verbunden/);
  assert.match(p, /Suchvolumen: nicht verbunden/);
  assert.equal(k.db.eine("SELECT COUNT(*) AS n FROM keyword_messwerte").n, 0, "ohne Quelle keine Messwerte");
  assert.equal(k.db.eine("SELECT COUNT(*) AS n FROM inhalte WHERE status = 'Veröffentlicht'").n, k.website.seiten().length);
});
