/* Gemeinsame Werkzeuge für die Aufnahme-Skripte (Screenshots und Videos der Live-Demos).

   Ein Drehbuch je Projekt (z. B. finanz-cockpit.mjs, ki-chatbot.mjs) ruft `starte(projekt)` auf
   und bekommt Server, Browser und Hilfsfunktionen. Ablauf:  npm run build  →  node scripts/aufnahmen/<projekt>.mjs
   Braucht: installiertes Google Chrome, ffmpeg im PATH.

   Videos entstehen aus dem Screencast von Chrome (JPEG in hoher Qualität, doppelte Auflösung)
   und werden mit ffmpeg zu H.264 (MP4, 1920 px breit) gebaut, dazu ein Standbild als Poster.
   NUR=bilder bzw. NUR=videos nimmt nur einen Teil auf. */

import { chromium } from "playwright-core";
import { createServer } from "node:http";
import { readFile, mkdir, writeFile, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, extname } from "node:path";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import sharp from "sharp";

const ROOT = process.cwd();
const OUT = join(ROOT, "out");
const PORT = 4317;
export const BASIS = `http://localhost:${PORT}`;
export const NUR_BILDER = process.env.NUR === "bilder";
export const NUR_VIDEOS = process.env.NUR === "videos";

const TYPEN = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".ico": "image/x-icon", ".txt": "text/plain", ".mp4": "video/mp4", ".webm": "video/webm", ".jpg": "image/jpeg" };

/** Sichtbarer Mauszeiger mit Klick-Ring (Headless-Chrome zeichnet keinen). */
const ZEIGER = `
  addEventListener("DOMContentLoaded", () => {
    const z = document.createElement("div");
    z.id = "__zeiger";
    z.style.cssText = "position:fixed;left:0;top:0;width:22px;height:22px;z-index:2147483647;pointer-events:none;transform:translate(-100px,-100px);transition:transform 0s";
    z.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 2l16 9.5-7 1.6L9.6 21z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    document.body.appendChild(z);
    const ring = document.createElement("div");
    ring.style.cssText = "position:fixed;left:0;top:0;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:rgba(37,99,235,.28);z-index:2147483646;pointer-events:none;opacity:0;transition:opacity .35s, transform .35s";
    document.body.appendChild(ring);
    addEventListener("mousemove", (e) => { z.style.transform = "translate(" + (e.clientX - 3) + "px," + (e.clientY - 2) + "px)"; }, true);
    addEventListener("mousedown", (e) => {
      ring.style.left = e.clientX + "px"; ring.style.top = e.clientY + "px";
      ring.style.transition = "none"; ring.style.opacity = "1"; ring.style.transform = "scale(.4)";
      requestAnimationFrame(() => { ring.style.transition = "opacity .45s, transform .45s"; ring.style.opacity = "0"; ring.style.transform = "scale(1.4)"; });
    }, true);
  });
`;

export const pause = (ms) => new Promise((r) => setTimeout(r, ms));

/** Server auf out/ und Chrome starten; gibt Hilfsfunktionen für das Projekt zurück. */
export async function starte(projekt) {
  if (!existsSync(OUT)) throw new Error("out/ fehlt – erst `npm run build` ausführen.");
  const BILDER = join(ROOT, "public/images/projekte", projekt);
  const VIDEOS = join(ROOT, "public/videos", projekt);

  const server = createServer(async (req, res) => {
    let pfad = decodeURIComponent(new URL(req.url, BASIS).pathname);
    if (pfad.endsWith("/")) pfad += "index.html";
    const datei = join(OUT, pfad);
    try {
      const inhalt = await readFile(datei);
      res.writeHead(200, { "content-type": TYPEN[extname(datei)] ?? "application/octet-stream" });
      res.end(inhalt);
    } catch {
      res.writeHead(404).end("404");
    }
  });
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  let maus = { x: 720, y: 450 };

  async function neueSeite({ breite = 1440, hoehe = 900, faktor = 2 } = {}) {
    const ctx = await browser.newContext({ viewport: { width: breite, height: hoehe }, deviceScaleFactor: faktor, locale: "de-DE", timezoneId: "Europe/Berlin" });
    await ctx.addInitScript(ZEIGER);
    const page = await ctx.newPage();
    return { ctx, page };
  }

  async function laden(page, pfad, warteAuf = "main") {
    await page.goto(`${BASIS}${pfad}`, { waitUntil: "networkidle" });
    await page.waitForSelector(warteAuf);
    await pause(600);
  }

  async function setzeMaus(page, x, y) {
    maus = { x, y };
    await page.mouse.move(x, y);
  }

  /** Maus gleichmäßig bewegen (weich anfahren und abbremsen). */
  async function gehe(page, x, y, dauer = 700) {
    const schritte = Math.max(8, Math.round(dauer / 16));
    const von = { ...maus };
    for (let i = 1; i <= schritte; i++) {
      const t = i / schritte;
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      await page.mouse.move(von.x + (x - von.x) * e, von.y + (y - von.y) * e);
      await pause(dauer / schritte);
    }
    maus = { x, y };
  }

  async function klick(page, selektor, dauer = 700) {
    const box = await page.locator(selektor).first().boundingBox();
    if (!box) throw new Error(`nicht gefunden: ${selektor}`);
    await gehe(page, box.x + box.width / 2, box.y + box.height / 2, dauer);
    await pause(180);
    await page.mouse.down();
    await page.mouse.up();
  }

  /** Text Zeichen für Zeichen tippen (in das fokussierte Feld). */
  async function tippe(page, text, msProZeichen = 45) {
    for (const z of text) {
      await page.keyboard.type(z);
      await pause(msProZeichen);
    }
  }

  async function scrolleAuf(page, ziel, dauer = 1100) {
    const start = await page.evaluate(() => scrollY);
    const schritte = Math.round(dauer / 16);
    for (let i = 1; i <= schritte; i++) {
      const t = i / schritte;
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      await page.evaluate((y) => scrollTo(0, y), start + (ziel - start) * e);
      await pause(16);
    }
  }

  /** Weich scrollen, bis ein Element oben (mit Abstand) im Bild steht. */
  async function scrolleZu(page, selektor, abstand = 90, dauer = 1100) {
    const ziel = await page.locator(selektor).first().evaluate((el, a) => el.getBoundingClientRect().top + scrollY - a, abstand);
    await scrolleAuf(page, ziel, dauer);
  }

  /** Video per Screencast aufnehmen, während `ablauf` läuft. */
  async function aufnehmen(page, name, ablauf, { tempo = 1.5, posterBei = 1.2 } = {}) {
    const cdp = await page.context().newCDPSession(page);
    const ordner = join(tmpdir(), `aufnahme-${name}-${Date.now()}`);
    await mkdir(ordner, { recursive: true });
    const frames = [];
    cdp.on("Page.screencastFrame", async (f) => {
      const nr = frames.length;
      frames.push({ datei: join(ordner, `${String(nr).padStart(5, "0")}.jpg`), zeit: f.metadata.timestamp });
      writeFile(frames[nr].datei, Buffer.from(f.data, "base64"));
      await cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
    });
    const vp = page.viewportSize();
    await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: vp.width * 2, maxHeight: vp.height * 2, everyNthFrame: 1 });
    await pause(400);
    await ablauf();
    await pause(800);
    await cdp.send("Page.stopScreencast");
    await pause(300);

    // Bilder mit ihrer echten Dauer aneinanderhängen (Screencast liefert nur bei Änderungen)
    const liste =
      frames
        .map((f, i) => {
          const dauer = i < frames.length - 1 ? frames[i + 1].zeit - f.zeit : 1.2;
          return `file '${f.datei}'\nduration ${Math.max(0.001, dauer).toFixed(4)}`;
        })
        .join("\n") + `\nfile '${frames[frames.length - 1].datei}'\n`;
    const listeDatei = join(ordner, "liste.txt");
    await writeFile(listeDatei, liste);

    await mkdir(VIDEOS, { recursive: true });
    const ziel = join(VIDEOS, name);
    // schneller abspielen: die Aufnahme in doppelter Auflösung bremst die Mausbewegungen
    const filter = `setpts=PTS/${tempo},scale=1920:-2:flags=lanczos,fps=30,format=yuv420p`;
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", listeDatei, "-vf", filter, "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-tune", "animation", "-movflags", "+faststart", `${ziel}.mp4`]);
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", String(posterBei), "-i", `${ziel}.mp4`, "-frames:v", "1", "-vf", "scale=1440:-2", "-q:v", "3", join(ordner, "poster.png")]);
    await sharp(join(ordner, "poster.png")).webp({ quality: 82 }).toFile(`${ziel}-poster.webp`);
    await rm(ordner, { recursive: true, force: true });
    const sek = (frames[frames.length - 1].zeit - frames[0].zeit) / tempo;
    console.log(`Video ${name}: ${frames.length} Bilder, ${sek.toFixed(1)} s`);
  }

  async function bild(page, name, clip) {
    await mkdir(BILDER, { recursive: true });
    // Mauszeiger der Videoaufnahme gehört nicht ins Standbild
    await page.evaluate(() => document.getElementById("__zeiger")?.style.setProperty("display", "none"));
    const png = await page.screenshot(clip ? { clip } : {});
    await sharp(png).webp({ quality: 84 }).toFile(join(BILDER, `${name}.webp`));
    console.log(`Bild ${name}`);
  }

  /** Bildausschnitt eines Elements inklusive Rand. */
  async function bildVon(page, name, selektor, rand = 24) {
    const el = page.locator(selektor).first();
    await el.evaluate((e) => e.scrollIntoView({ block: "center" }));
    await pause(300);
    const box = await el.boundingBox();
    await bild(page, name, { x: Math.max(0, box.x - rand), y: Math.max(0, box.y - rand), width: box.width + 2 * rand, height: box.height + 2 * rand });
  }

  async function ende() {
    await browser.close();
    server.close();
  }

  return { neueSeite, laden, setzeMaus, gehe, klick, tippe, scrolleAuf, scrolleZu, aufnehmen, bild, bildVon, ende };
}
