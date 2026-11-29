/* Drehbuch: Screenshots und Videos der Live-Demo „KI-Farbberatung“.
   Ablauf:  npm run build  →  node scripts/aufnahmen/ki-farbberatung.mjs   (Werkzeuge: werkzeug.mjs) */

import { NUR_BILDER, NUR_VIDEOS, pause, starte } from "./werkzeug.mjs";

const { neueSeite, laden, setzeMaus, gehe, klick, scrolleAuf, scrolleZu, aufnehmen, bild, bildVon, ende } = await starte("ki-farbberatung");
const SHOP = "/live-demo/farbberatung/";
const TEAM = "/live-demo/farbberatung/team/";

/** Beispielfoto wählen und Analyse bis zum Ergebnis laufen lassen (ohne Maus, für Standbilder). */
async function analysiere(page, beispiel) {
  await page.click(`[data-beispiel="${beispiel}"]`);
  await page.click("[data-analysieren]");
  await page.waitForSelector("[data-ergebnis], [data-fehler]", { timeout: 10_000 });
  await pause(500);
}

try {
  // ── Bilder Desktop ─────────────────────────────────────────────────────────
  if (!NUR_VIDEOS) {
    const { ctx, page } = await neueSeite();
    await page.mouse.move(-50, -50);
    await laden(page, SHOP);
    await analysiere(page, "selin");
    await page.evaluate(() => scrollTo(0, document.querySelector("[data-ergebnis]").getBoundingClientRect().top + scrollY - 150));
    await pause(400);
    await bild(page, "ergebnis-desktop");
    await bildVon(page, "empfehlungen", "[data-ergebnis]", 20);

    await page.click("[data-neu]");
    await analysiere(page, "abend");
    await bildVon(page, "fotopruefung", "[data-fehler]", 24);

    await laden(page, TEAM, ".recharts-surface");
    await bild(page, "team-desktop");
    await bildVon(page, "lernen", "#lernen", 16);
    await bildVon(page, "farbtafel", "#farbtafel", 16);
    await ctx.close();
  }

  // ── Bild Handy ─────────────────────────────────────────────────────────────
  if (!NUR_VIDEOS) {
    const { ctx, page } = await neueSeite({ breite: 390, hoehe: 844, faktor: 3 });
    await laden(page, SHOP);
    await analysiere(page, "lea");
    await page.evaluate(() => scrollTo(0, document.querySelector("#haarfarbe").getBoundingClientRect().top + scrollY - 12));
    await pause(400);
    await bild(page, "ergebnis-handy");
    await ctx.close();
  }

  // ── Video Beratung ─────────────────────────────────────────────────────────
  if (!NUR_BILDER) {
    const { ctx, page } = await neueSeite();
    await laden(page, SHOP);
    await page.evaluate(() => scrollTo(0, 250));
    await setzeMaus(page, 1000, 420);
    await aufnehmen(page, "beratung", async () => {
      await pause(1400);
      await klick(page, '[data-beispiel="selin"]', 1000);
      await pause(1200);
      await klick(page, '[data-farbtyp="balayage"]', 800);
      await pause(700);
      await klick(page, "[data-analysieren]", 700);
      await gehe(page, 1150, 560, 800);
      await pause(4800);
      // Ergebnis lesen
      await gehe(page, 980, 450, 900);
      await pause(1800);
      await gehe(page, 760, 760, 900);
      await pause(1500);
      // Feinjustieren und in den Warenkorb
      await klick(page, '[data-anpassen="heller"]', 900);
      await pause(1800);
      await klick(page, '[data-anpassen="zurueck"]', 700);
      await pause(1400);
      await klick(page, "[data-warenkorb]", 900);
      await pause(1800);
      // Friseurin korrigiert
      await scrolleZu(page, "[data-korrigieren]", 420, 900);
      await klick(page, "[data-korrigieren]", 700);
      await pause(600);
      await page.selectOption("[data-korrektur-ton]", "balayage-karamell");
      await pause(700);
      await klick(page, "[data-korrektur-speichern]", 700);
      await pause(1800);
      // schlechtes Foto: Prüfung schlägt an
      await klick(page, "[data-neu]", 700);
      await pause(900);
      await klick(page, '[data-beispiel="abend"]', 900);
      await pause(600);
      await klick(page, "[data-analysieren]", 800);
      await page.waitForSelector("[data-fehler]");
      await gehe(page, 1000, 560, 900);
      await pause(3000);
    }, { tempo: 1.25, posterBei: 6 });
    await ctx.close();
  }

  // ── Video Team ─────────────────────────────────────────────────────────────
  if (!NUR_BILDER) {
    const { ctx, page } = await neueSeite();
    await laden(page, TEAM, ".recharts-surface");
    await setzeMaus(page, 1200, 180);
    await aufnehmen(page, "team", async () => {
      await pause(1600);
      const balken = page.locator(".recharts-bar-rectangle");
      const n = await balken.count();
      for (const i of [5, 12]) {
        const b = await balken.nth(Math.min(i, n - 1)).boundingBox();
        if (b) {
          await gehe(page, b.x + b.width / 2, b.y + 8, 800);
          await pause(1300);
        }
      }
      await scrolleZu(page, "#lernen", 60, 1200);
      await pause(1600);
      await klick(page, '[data-lernbeispiel="3"]', 900);
      await pause(1500);
      await scrolleZu(page, "#farbtafel", 60, 1200);
      await pause(800);
      for (const t of ["kupfer", "balayage-champagner", "platin"]) {
        await klick(page, `[data-ton="${t}"]`, 800);
        await pause(1300);
      }
      await scrolleAuf(page, await page.evaluate(() => document.documentElement.scrollHeight - innerHeight), 900);
      await klick(page, "[data-sync]", 900);
      await pause(2800);
    });
    await ctx.close();
  }
} finally {
  await ende();
}
