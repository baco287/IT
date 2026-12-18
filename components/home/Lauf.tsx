"use client";

import { useEffect } from "react";

/**
 * Ein Antrieb für die Bewegung unter dem Seitenkopf. Er schreibt nur CSS-Variablen, das Aussehen
 * steht in app/start.css:
 *   data-licht   --y     wie weit das Licht an seiner Linie ist, in px
 *                --glanz 0 bis 1: geht an, kurz bevor es ankommt, und hinter dem Ende wieder aus
 *   data-zeile   --hell  0 bis 1, sobald das Licht die Oberkante erreicht
 *   data-lauf    --lauf  0 (Oberkante kommt unten ins Bild) bis 1 (Unterkante verlässt es oben)
 * Das Licht steht immer auf gut halber Bildschirmhöhe. Positionen werden nur gemessen, wenn sich
 * das Layout ändert; beim Scrollen wird gerechnet. Ohne JavaScript oder mit „Bewegung reduzieren“
 * ist alles hell.
 */
const HOEHE = 0.57;

type Mass = { el: HTMLElement; art: "licht" | "zeile" | "lauf"; oben: number; hoch: number; alt: string; glanz?: string };

export default function Lauf() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const masse: Mass[] = (["licht", "zeile", "lauf"] as const).flatMap((art) =>
      [...document.querySelectorAll<HTMLElement>(`[data-${art}]`)].map((el) => ({ el, art, oben: 0, hoch: 1, alt: "" })),
    );
    const grenze = (v: number, bis = 1) => Math.min(bis, Math.max(0, v));
    let vh = window.innerHeight;
    let glatt = window.scrollY;
    let frame = 0;
    let zuletzt = 0;

    const messen = () => {
      vh = window.innerHeight;
      const y = window.scrollY;
      for (const m of masse) {
        const r = m.el.getBoundingClientRect();
        m.oben = r.top + y;
        m.hoch = r.height;
      }
    };
    const schreiben = () => {
      const spitze = glatt + vh * HOEHE;
      for (const m of masse) {
        if (m.oben - glatt > vh * 2.5 && m.alt) continue;
        if (m.art === "licht") {
          const an = grenze((spitze - m.oben) / (vh * 0.4) + 1.5);
          const aus = grenze(1.15 - (spitze - m.oben - m.hoch) / (vh * 0.35));
          const glanz = Math.min(an, aus).toFixed(3);
          if (glanz !== m.glanz) m.el.style.setProperty("--glanz", (m.glanz = glanz));
        }
        const [name, wert] =
          m.art === "licht"
            ? ["--y", `${grenze(spitze - m.oben, m.hoch).toFixed(1)}px`]
            : m.art === "zeile"
              ? ["--hell", grenze((spitze - m.oben) / (vh * 0.13)).toFixed(3)]
              : ["--lauf", grenze((glatt + vh - m.oben) / (vh + m.hoch)).toFixed(4)];
        if (wert !== m.alt) m.el.style.setProperty(name, (m.alt = wert));
      }
    };
    const tick = (jetzt: number) => {
      const dt = Math.min(jetzt - zuletzt || 16, 50);
      zuletzt = jetzt;
      const ziel = window.scrollY;
      glatt = Math.abs(ziel - glatt) < 0.4 || Math.abs(ziel - glatt) > vh * 3 ? ziel : glatt + (ziel - glatt) * (1 - Math.exp(-dt / 90));
      schreiben();
      frame = glatt === ziel ? 0 : requestAnimationFrame(tick);
    };
    const anstossen = () => {
      if (frame) return;
      zuletzt = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const neu = new ResizeObserver(() => {
      messen();
      anstossen();
    });
    neu.observe(document.body);
    window.addEventListener("resize", messen);
    window.addEventListener("scroll", anstossen, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      neu.disconnect();
      window.removeEventListener("resize", messen);
      window.removeEventListener("scroll", anstossen);
    };
  }, []);
  return null;
}
