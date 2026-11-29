/* Drehbuch: Screenshots und Videos der Live-Demo „KI-Chatbot“.
   Ablauf:  npm run build  →  node scripts/aufnahmen/ki-chatbot.mjs   (Werkzeuge: werkzeug.mjs) */

import { NUR_BILDER, NUR_VIDEOS, pause, starte } from "./werkzeug.mjs";

const { neueSeite, laden, setzeMaus, gehe, klick, tippe, scrolleAuf, scrolleZu, aufnehmen, bild, bildVon, ende } = await starte("ki-chatbot");
const POSTEINGANG = "/live-demo/chatbot/";
const STATISTIK = "/live-demo/chatbot/statistik/";

try {
  // ── Bilder Desktop ─────────────────────────────────────────────────────────
  if (!NUR_VIDEOS) {
    const { ctx, page } = await neueSeite();
    await page.mouse.move(-50, -50);
    await laden(page, POSTEINGANG);
    await page.click("[data-simulieren]");
    await pause(6500);
    await bild(page, "posteingang-desktop");
    await page.click('[data-session="pia"]');
    await pause(500);
    await bild(page, "posteingang-entwurf");
    await bildVon(page, "entwurf", "[data-entwurf]", 20);

    await laden(page, STATISTIK, ".recharts-surface");
    await bild(page, "statistik-desktop");
    await bildVon(page, "statistik-themen", "#themen", 16);
    await page.click('[data-lernen="0"]');
    await pause(300);
    await bildVon(page, "statistik-lernen", "#lernen", 16);
    await ctx.close();
  }

  // ── Bild Handy ─────────────────────────────────────────────────────────────
  if (!NUR_VIDEOS) {
    const { ctx, page } = await neueSeite({ breite: 390, hoehe: 844, faktor: 3 });
    await laden(page, POSTEINGANG);
    await page.click("[data-simulieren]");
    await pause(6500);
    await page.evaluate(() => scrollTo(0, document.querySelector("#gespraech").getBoundingClientRect().top + scrollY - 8));
    await pause(400);
    await bild(page, "posteingang-handy");
    await ctx.close();
  }

  // ── Video Posteingang ──────────────────────────────────────────────────────
  if (!NUR_BILDER) {
    const { ctx, page } = await neueSeite();
    await laden(page, POSTEINGANG);
    await setzeMaus(page, 760, 520);
    await aufnehmen(page, "posteingang", async () => {
      await pause(1500);
      // Kundin schreibt, Bot denkt sichtbar nach und antwortet
      await klick(page, "[data-simulieren]", 900);
      await gehe(page, 900, 640, 900);
      await pause(6200);
      await pause(1200);
      // Reklamation: Entwurf überarbeiten und freigeben
      await klick(page, '[data-session="pia"]', 900);
      await pause(1800);
      await klick(page, '[data-variante="mit Gutschein"]', 800);
      await pause(1800);
      await klick(page, "[data-freigeben]", 700);
      await pause(2400);
      // Händleranfrage: Team antwortet selbst
      await klick(page, '[data-session="studio"]', 900);
      await pause(1600);
      await klick(page, "#gespraech textarea", 700);
      await tippe(page, "Hallo! Ich rufe Sie heute nach 11 Uhr an. Viele Grüße, Jana", 38);
      await pause(400);
      await page.keyboard.press("Enter");
      await pause(1800);
      // Warteliste und Termin
      await klick(page, '[data-session="maxi"]', 800);
      await pause(1900);
      await klick(page, '[data-session="helga"]', 700);
      await pause(2200);
    }, { tempo: 1.2, posterBei: 1.0 });
    await ctx.close();
  }

  // ── Video Statistik ────────────────────────────────────────────────────────
  if (!NUR_BILDER) {
    const { ctx, page } = await neueSeite();
    await laden(page, STATISTIK, ".recharts-surface");
    await setzeMaus(page, 1200, 180);
    await aufnehmen(page, "statistik", async () => {
      await pause(1800);
      const balken = page.locator(".recharts-bar-rectangle");
      const n = await balken.count();
      for (const i of [Math.floor(n / 2) - 10, Math.floor(n / 2) - 2]) {
        const b = await balken.nth(i).boundingBox();
        if (b) {
          await gehe(page, b.x + b.width / 2, b.y + 6, 800);
          await pause(1200);
        }
      }
      await gehe(page, 1180, 560, 700);
      await pause(1500);
      await scrolleZu(page, "#lernen", 60, 1300);
      await pause(1200);
      await klick(page, '[data-lernen="0"]', 800);
      await pause(1600);
      await klick(page, '[data-lernen="1"]', 700);
      await pause(1800);
      await scrolleAuf(page, 0, 1400);
      await pause(1500);
    });
    await ctx.close();
  }
} finally {
  await ende();
}
