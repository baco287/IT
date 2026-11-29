/* Drehbuch: Screenshots und Videos der Live-Demo „Finanz-Cockpit“.
   Ablauf:  npm run build  →  node scripts/aufnahmen/finanz-cockpit.mjs   (Werkzeuge: werkzeug.mjs) */

import { NUR_BILDER, NUR_VIDEOS, pause, starte } from "./werkzeug.mjs";

const { neueSeite, laden: ladenSeite, setzeMaus, gehe, klick, scrolleAuf, scrolleZu, aufnehmen, bild, bildVon, ende } = await starte("finanz-cockpit");
const laden = (page, pfad) => ladenSeite(page, pfad, ".recharts-surface");

/** Punkt im Diagramm zu einem Datum (Mitte der Kategorie). */
async function diagrammPunkt(page, datum, yAnteil = 0.45) {
  return page.evaluate(
    ([d, ya]) => {
      const flaeche = document.querySelector("#diagramm .recharts-cartesian-grid");
      const box = flaeche.getBoundingClientRect();
      // Daten liegen gleichmäßig verteilt: erstes bis letztes Datum aus den Achsen-Daten
      const daten = window.__liqDaten;
      const i = daten.indexOf(d);
      const x = box.left + (box.width * (i + 0.5)) / daten.length;
      return { x, y: box.top + box.height * ya };
    },
    [datum, yAnteil],
  );
}

try {
  // ── Bilder Desktop ─────────────────────────────────────────────────────────
  if (!NUR_VIDEOS) {
    const { ctx, page } = await neueSeite();
    await page.mouse.move(-50, -50);
    await laden(page, "/live-demo/liquiditaet/");
    await bild(page, "liquiditaet-desktop");
    await bildVon(page, "liquiditaet-diagramm", "#diagramm", 16);
    await page.click('[data-szenario="koreaSpaeter"]');
    await pause(400);
    await bildVon(page, "liquiditaet-was-waere-wenn", "#was-waere-wenn", 16);
    await page.click('[data-szenario="koreaSpaeter"]');

    await laden(page, "/live-demo/finanzen/");
    await bild(page, "finanzen-desktop");
    await bildVon(page, "finanzen-umsatzsteuer", "#umsatzsteuer", 16);
    await bildVon(page, "finanzen-gesundheit", "#gesundheit", 16);
    await ctx.close();
  }

  // ── Bild Handy ─────────────────────────────────────────────────────────────
  if (!NUR_VIDEOS) {
    const { ctx, page } = await neueSeite({ breite: 390, hoehe: 844, faktor: 3 });
    await laden(page, "/live-demo/liquiditaet/");
    // Kennzahlen unten am Rand, darunter das Diagramm
    await page.evaluate(() => scrollTo(0, document.querySelector("#diagramm").getBoundingClientRect().top + scrollY - 110));
    await pause(400);
    await bild(page, "liquiditaet-handy");
    await ctx.close();
  }

  // ── Video Liquidität ───────────────────────────────────────────────────────
  if (!NUR_BILDER) {
    const { ctx, page } = await neueSeite({ faktor: 2 });
    await laden(page, "/live-demo/liquiditaet/");
    // Datumsliste des sichtbaren Fensters berechnen (Vorschau: heute − 14 Tage bis Ende März)
    await page.evaluate(() => {
      const von = new Date("2026-11-06T12:00:00Z");
      const bis = new Date("2027-03-31T12:00:00Z");
      const l = [];
      for (let d = von; d <= bis; d = new Date(d.getTime() + 86400000)) l.push(d.toISOString().slice(0, 10));
      window.__liqDaten = l;
    });
    await setzeMaus(page, 1100, 160);
    await aufnehmen(page, "liquiditaet", async () => {
      await pause(1600);
      // Über die Kurve fahren: Black Week, Steuertermin im Dezember, Tiefpunkt im März
      for (const [d, ya, warte] of [
        ["2026-11-20", 0.5, 900],
        ["2026-11-30", 0.25, 1300],
        ["2026-12-10", 0.3, 2200],
        ["2027-01-22", 0.55, 2000],
        ["2027-02-16", 0.75, 1800],
        ["2027-03-02", 0.8, 2200],
      ]) {
        const p = await diagrammPunkt(page, d, ya);
        await gehe(page, p.x, p.y, 900);
        await pause(warte);
      }
      // Tag festhalten
      await page.mouse.down();
      await page.mouse.up();
      await pause(1400);
      // Steuern als Balken an und aus
      await klick(page, '[data-gruppe="personal"]');
      await pause(1300);
      // Rückblick
      await klick(page, '[data-zeitraum="alles"]');
      await pause(2000);
      await klick(page, '[data-zeitraum="vorschau"]');
      await pause(900);
      // Was wäre wenn
      await gehe(page, 760, 600, 500);
      await scrolleZu(page, "#was-waere-wenn", 120);
      await pause(700);
      await klick(page, '[data-szenario="koreaSpaeter"]');
      await pause(1600);
      await klick(page, '[data-szenario="ohneMesse"]');
      await pause(1400);
      await scrolleAuf(page, 0, 1200);
      await pause(2600);
      // Zahlungsliste: Restzahlung anklicken
      await scrolleZu(page, "#kommende-zahlungen", 120);
      await pause(600);
      await klick(page, '#kommende-zahlungen tbody tr:has-text("Restzahlung Frühjahrsware")');
      await pause(900);
      await scrolleZu(page, "#diagramm", 24, 1000);
      await pause(2600);
    });
    await ctx.close();
  }

  // ── Video Finanzübersicht ──────────────────────────────────────────────────
  if (!NUR_BILDER) {
    const { ctx, page } = await neueSeite({ faktor: 2 });
    await laden(page, "/live-demo/finanzen/");
    await setzeMaus(page, 1150, 200);
    await aufnehmen(page, "finanzen", async () => {
      await pause(1800);
      await scrolleZu(page, "#umsatzsteuer", 40, 1300);
      await pause(500);
      // USt-Balken: September (bezahlt), Oktober (gemeldet), November (läuft)
      const balken = page.locator("#umsatzsteuer .recharts-bar-rectangle");
      for (const i of [2, 8, 9, 10]) {
        const b = await balken.nth(i).boundingBox();
        await gehe(page, b.x + b.width / 2, b.y + Math.min(b.height / 2, 40), 700);
        await pause(1300);
      }
      await gehe(page, 1300, 640, 600);
      await scrolleZu(page, "#gesundheit", 40, 1300);
      await pause(2600);
      await scrolleAuf(page, await page.evaluate(() => document.body.scrollHeight - innerHeight), 2600);
      await pause(1600);
      await scrolleAuf(page, 0, 1800);
      await pause(1500);
    });
    await ctx.close();
  }
} finally {
  await ende();
}
