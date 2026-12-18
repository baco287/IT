"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { container } from "../ui";
import { ABLAUF, BEREICHE } from "@/lib/shopify";
import { useInView } from "@/lib/hooks";

/**
 * Der wichtigste Abschnitt der Seite: Der Shop steht in der Mitte, rundherum zehn Bereiche.
 * Sieben Schritte zeigen, was nach einer Bestellung von selbst passiert; zu jedem Schritt leuchten
 * die beteiligten Bereiche und ihre Leitung auf. Die Schritte sind Knöpfe (Maus, Tastatur, Touch).
 * Solange der Abschnitt im Bild ist, läuft der Ablauf von selbst weiter, außer bei „Bewegung
 * reduzieren“; ein Klick auf einen Schritt oder auf „Anhalten“ stoppt ihn.
 * Ohne JavaScript steht die ganze Liste mit allen Texten da.
 */
const TAKT = 3200;

export default function Automatisierung() {
  const ref = useRef<HTMLDivElement>(null);
  const sichtbar = useInView(ref, 0.35);
  const [schritt, setSchritt] = useState(0);
  const [laeuft, setLaeuft] = useState(false);

  useEffect(() => {
    setLaeuft(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!laeuft || !sichtbar) return;
    const t = window.setTimeout(() => setSchritt((s) => (s + 1) % ABLAUF.length), TAKT);
    return () => window.clearTimeout(t);
  }, [laeuft, sichtbar, schritt]);

  const aktiv = new Set(ABLAUF[schritt].bereiche);
  /* Was schon erledigt ist, bleibt leicht erhellt */
  const erledigt = new Set(ABLAUF.slice(0, schritt).flatMap((s) => s.bereiche));

  return (
    <section id="automatisierung" data-dunkel aria-labelledby="sf-auto-titel" className="sf-auto on-dark relative">
      <div className={`${container} py-24 lg:py-36`}>
        <div className="max-w-[60rem]">
          <h2 id="sf-auto-titel" className="gross-titel">
            Ihr Shop verkauft. Unsere Technologie arbeitet im Hintergrund.
          </h2>
          <p className="mt-6 max-w-[40rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.2rem]">
            Automatisieren Sie wiederkehrende Prozesse und schaffen Sie mehr Zeit für das Wachstum
            Ihres Unternehmens.
          </p>
        </div>

        <div ref={ref} className="sf-auto-feld mt-12 lg:mt-20">
          <div className="sf-auto-schritte">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-[1.25rem] font-semibold tracking-[-0.015em] text-white">Was nach einer Bestellung passiert</h3>
              <button
                type="button"
                onClick={() => setLaeuft(!laeuft)}
                className="sf-auto-pause"
                aria-label={laeuft ? "Ablauf anhalten" : "Ablauf abspielen"}
              >
                {laeuft ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
                <span>{laeuft ? "Anhalten" : "Abspielen"}</span>
              </button>
            </div>
            <ol className="mt-4">
              {ABLAUF.map((s, i) => (
                <li key={s.titel} className={i === schritt ? "ist-aktiv" : i < schritt ? "ist-erledigt" : ""}>
                  <button
                    type="button"
                    aria-current={i === schritt ? "step" : undefined}
                    onClick={() => {
                      setSchritt(i);
                      setLaeuft(false);
                    }}
                  >
                    <span className="tnum sf-auto-nr">{i + 1}</span>
                    <span>
                      <span className="sf-auto-was">{s.titel}</span>
                      <span className="sf-auto-text">{s.text}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[14.5px] leading-snug text-haze">
              Ein Beispiel. Welche Schritte bei Ihnen laufen, hängt von Ihren Programmen ab.
            </p>
          </div>

          {/* Die Karte wiederholt die Liste als Bild; vorgelesen wird nur die Liste */}
          <div className="sf-netz" aria-hidden>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="sf-netz-linien">
              {BEREICHE.map((b) => (
                <line
                  key={b.id}
                  x1="50"
                  y1="50"
                  x2={b.x}
                  y2={b.y}
                  pathLength={1}
                  className={aktiv.has(b.id) ? "ist-aktiv" : erledigt.has(b.id) ? "ist-erledigt" : ""}
                />
              ))}
            </svg>
            <div className={`sf-netz-shop ${schritt === 0 ? "ist-aktiv" : ""}`}>
              <span>Ihr Shopify-Shop</span>
              <small key={schritt} className="tnum">
                {schritt === 0 ? "Neue Bestellung #1042" : `Bestellung #1042 · Schritt ${schritt + 1} von ${ABLAUF.length}`}
              </small>
            </div>
            {BEREICHE.map((b) => (
              <span
                key={b.id}
                className={`sf-knoten ${aktiv.has(b.id) ? "ist-aktiv" : erledigt.has(b.id) ? "ist-erledigt" : ""}`}
                style={{ left: `${b.x}%`, top: `${b.y}%` }}
              >
                {b.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
