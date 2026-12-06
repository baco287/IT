/* Drehbuch: Screenshots und Videos der Live-Demo „Packplatz“.
   Ablauf:  npm run build  →  node scripts/aufnahmen/packplatz.mjs   (Werkzeuge: werkzeug.mjs) */

import { NUR_BILDER, NUR_VIDEOS, pause, starte } from "./werkzeug.mjs";

const { neueSeite, laden, setzeMaus, gehe, klick, tippe, scrolleAuf, scrolleZu, aufnehmen, bild, bildVon, ende } = await starte("packplatz");
const PACK = "/live-demo/packplatz/";
const STATISTIK = "/live-demo/packplatz/statistik/";

try {
  // ── Bilder Desktop ─────────────────────────────────────────────────────────
  if (!NUR_VIDEOS) {
    const { ctx, page } = await neueSeite();
    await page.mouse.move(-50, -50);
    await laden(page, PACK);
    await page.click("[data-lieferschein]");
    await pause(300);
    await page.click('[data-scan="sanddorn30"]');
    await pause(1100);
    await bild(page, "packen-desktop");
    await page.click('[data-scan="sanddorn50"]');
    await pause(400);
    await bildVon(page, "falsche-variante", "#packen", 0);
    await pause(2700);
    await page.click('[data-scan="ringelblume"]');
    await pause(1000);
    await page.click('[data-scan="hyaluron"]');
    await pause(1000);
    await page.click("[data-foto]");
    await page.waitForSelector("[data-versenden]");
    await pause(300);
    await bildVon(page, "komplett", "[data-komplett]", 16);

    await laden(page, STATISTIK, ".recharts-surface");
    await bild(page, "statistik-desktop");
    await bildVon(page, "abgefangen", "#abgefangen", 16);
    await bildVon(page, "archiv", "#archiv", 16);
    await ctx.close();
  }

  // ── Bild Handy ─────────────────────────────────────────────────────────────
  if (!NUR_VIDEOS) {
    const { ctx, page } = await neueSeite({ breite: 390, hoehe: 844, faktor: 3 });
    await laden(page, PACK);
    await page.click("[data-lieferschein]");
    await pause(300);
    await page.click('[data-scan="sanddorn30"]');
    await pause(1200);
    await page.evaluate(() => scrollTo(0, document.querySelector("#packen").getBoundingClientRect().top + scrollY - 8));
    await pause(400);
    await bild(page, "packen-handy");
    await ctx.close();
  }

  // ── Video Packen ───────────────────────────────────────────────────────────
  if (!NUR_BILDER) {
    const { ctx, page } = await neueSeite();
    await laden(page, PACK);
    await setzeMaus(page, 900, 450);
    await aufnehmen(page, "packen", async () => {
      await pause(1200);
      await klick(page, "[data-lieferschein]", 900);
      await pause(1500);
      await klick(page, '[data-scan="sanddorn30"]', 1000);
      await pause(1400);
      // falsche Variante
      await klick(page, '[data-scan="sanddorn50"]', 900);
      await pause(3000);
      await klick(page, '[data-scan="ringelblume"]', 900);
      await pause(1200);
      // per Barcode eintippen wie ein Handscanner
      await klick(page, "[data-ean]", 800);
      await tippe(page, "4260738100349", 55);
      await page.keyboard.press("Enter");
      await pause(1500);
      await scrolleZu(page, "[data-komplett]", 200, 900);
      await klick(page, "[data-foto]", 800);
      await pause(2000);
      await scrolleZu(page, "[data-versand]", 380, 700);
      await klick(page, "[data-versenden]", 800);
      await pause(4200);
      await scrolleAuf(page, 0, 600);
      await gehe(page, 420, 520, 900);
      await pause(1200);
    }, { tempo: 1.2, posterBei: 4 });
    await ctx.close();
  }

  // ── Video Statistik ────────────────────────────────────────────────────────
  if (!NUR_BILDER) {
    const { ctx, page } = await neueSeite();
    await laden(page, STATISTIK, ".recharts-surface");
    await setzeMaus(page, 1200, 180);
    await aufnehmen(page, "statistik", async () => {
      await pause(1600);
      const balken = page.locator(".recharts-bar-rectangle");
      const n = await balken.count();
      for (const i of [Math.floor(n / 3) - 2, Math.floor(n / 3) - 1]) {
        const b = await balken.nth(Math.max(0, i)).boundingBox();
        if (b) {
          await gehe(page, b.x + b.width / 2, b.y + 8, 800);
          await pause(1300);
        }
      }
      await scrolleZu(page, "#abgefangen", 60, 1200);
      await gehe(page, 760, 300, 800);
      await pause(1800);
      await scrolleZu(page, "#archiv", 60, 1100);
      await pause(800);
      await klick(page, '[data-archiv="NL-10486"]', 900);
      await pause(1600);
      await klick(page, '[data-archiv="NL-10485"]', 800);
      await pause(1800);
      await scrolleAuf(page, 0, 1200);
      await pause(1200);
    });
    await ctx.close();
  }
} finally {
  await ende();
}
