"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import bild from "@/public/images/qontex-x.webp";
import bildKlein from "@/public/images/qontex-x-klein.webp";

/**
 * Das X im Seitenkopf: zuerst ein Standbild (sofort da, auch ohne JavaScript), danach das
 * drehbare 3D-Objekt. Nachgeladen wird nur, wenn die Seite fertig ist, Bewegung erlaubt ist,
 * kein Datensparmodus läuft und das Gerät WebGL kann. Außerhalb des Bildschirms steht es still.
 */
export default function XObjekt() {
  const feld = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const haelt = useRef(false);
  const [bereit, setBereit] = useState(false);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    haelt.current = pause;
  }, [pause]);

  useEffect(() => {
    const el = feld.current;
    const c = canvas.current;
    if (!el || !c) return;
    const sparen = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (sparen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let abgebrochen = false;
    let aufraeumen = () => {};

    const starten = async () => {
      const { baueXSzene, START } = await import("./x-szene");
      if (abgebrochen) return;
      let szene: ReturnType<typeof baueXSzene>;
      try {
        szene = baueXSzene(c);
      } catch {
        return; // kein WebGL: das Standbild bleibt
      }
      let frame = 0;
      let sichtbar = true;
      let zuletzt = performance.now();
      let winkel = START;
      let zielX = 0, zielY = 0, mausX = 0, mausY = 0;
      let dreh = 0; // geglätteter Scrollweg: das X dreht sich beim Verlassen weg

      const tick = (jetzt: number) => {
        // Nach einer Pause nicht springen
        const dt = Math.min(jetzt - zuletzt, 50);
        zuletzt = jetzt;
        if (!haelt.current) {
          winkel += dt * 0.00021;
          mausX += (zielX - mausX) * 0.04;
          mausY += (zielY - mausY) * 0.04;
          dreh += (window.scrollY / window.innerHeight - dreh) * 0.12;
          szene.zeichne(winkel, mausX - dreh * 1.1, mausY);
        }
        frame = sichtbar ? requestAnimationFrame(tick) : 0;
      };
      const groesse = new ResizeObserver(() => {
        szene.passeAn(el.clientWidth, el.clientHeight);
        szene.zeichne(winkel, mausX, mausY);
      });
      groesse.observe(el);
      const sicht = new IntersectionObserver(([e]) => {
        sichtbar = e.isIntersecting;
        if (sichtbar && !frame) {
          zuletzt = performance.now();
          frame = requestAnimationFrame(tick);
        }
      });
      sicht.observe(el);
      const zeiger = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" || haelt.current) return;
        zielX = e.clientX / window.innerWidth - 0.5;
        zielY = e.clientY / window.innerHeight - 0.5;
      };
      window.addEventListener("pointermove", zeiger, { passive: true });
      szene.passeAn(el.clientWidth, el.clientHeight);
      szene.zeichne(winkel, 0, 0);
      setBereit(true);

      aufraeumen = () => {
        cancelAnimationFrame(frame);
        sichtbar = false;
        groesse.disconnect();
        sicht.disconnect();
        window.removeEventListener("pointermove", zeiger);
        szene.raeumeAuf();
      };
    };

    // Erst Text und Bild, dann 3D
    let uhr = 0;
    const planen = () => {
      uhr = window.setTimeout(starten, 350);
    };
    if (document.readyState === "complete") planen();
    else window.addEventListener("load", planen, { once: true });

    return () => {
      abgebrochen = true;
      window.clearTimeout(uhr);
      window.removeEventListener("load", planen);
      aufraeumen();
    };
  }, []);

  return (
    <>
      <div ref={feld} aria-hidden className="x-feld">
        {/* eslint-disable-next-line @next/next/no-img-element -- statischer Export ohne
            Bildverkleinerung: die zwei Größen werden hier selbst angeboten */}
        <img
          src={bild.src}
          srcSet={`${bildKlein.src} ${bildKlein.width}w, ${bild.src} ${bild.width}w`}
          sizes="(min-width: 1024px) 62vw, min(107vw, 34rem)"
          width={bild.width}
          height={bild.height}
          alt=""
          fetchPriority="high"
          className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${bereit ? "opacity-0" : ""}`}
        />
        <canvas ref={canvas} className={`absolute inset-0 h-full w-full ${bereit ? "" : "opacity-0"}`} />
      </div>
      {bereit && (
        <button
          type="button"
          onClick={() => setPause(!pause)}
          aria-label={pause ? "Bewegung abspielen" : "Bewegung anhalten"}
          className="absolute right-5 top-[19rem] z-10 grid h-11 w-11 place-items-center rounded-[10px] text-haze transition-colors hover:text-white sm:right-8 lg:bottom-[102px] lg:top-auto"
        >
          {pause ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
        </button>
      )}
    </>
  );
}
