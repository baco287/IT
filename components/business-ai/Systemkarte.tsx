"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Globe, MessageCircle, Pause, Phone, Play } from "lucide-react";
import { BA_ABLAEUFE, BA_KALENDER_BELEGT, BA_KANAELE, BA_TAGE, type Kanal } from "@/lib/business-ai";

/**
 * Systemkarte: zeigt, wie die Module von Business AI miteinander reden. Oben kommt eine Anfrage
 * über Telefon, WhatsApp oder Webseite herein, der Kern versteht sie, unten landet der Termin im
 * Kalender und der Vorgang im Dashboard; die Bestätigung geht über einen Kanal wieder hinaus.
 *
 * Ein Antrieb für alles: `phase` (0 Eingang, 1 verstanden, 2 Kalender, 3 Antwort, 4 Dashboard,
 * 5 Ruhe). Aus ihr folgen die hellen Leitungen, die Felder, die Meldung am Kern und der Weg des
 * Lichtpunkts. Läuft von selbst, solange die Karte im Bild ist; ein Klick auf einen Kanal startet
 * dessen Ablauf. Mit „Bewegung reduzieren“ läuft nichts von selbst und der Lichtpunkt entfällt.
 * Alle Werte sind erfunden und so gekennzeichnet.
 */

/* Geometrie in Prozent der Karte. Die Leitungen laufen hinter den Feldern weiter. */
const X: Record<Kanal, number> = { telefon: 15.5, whatsapp: 50, webseite: 84.5 };
const Y = { ein: 9, schiene1: 25, kernOben: 36, kernUnten: 50, schiene2: 66, aus: 82 };
const XA = { kalender: 24, dashboard: 76 };

type Punkt = [number, number];
const wegEin = (k: Kanal): Punkt[] => [[X[k], Y.ein], [X[k], Y.schiene1], [50, Y.schiene1], [50, Y.kernOben]];
const wegAus = (x: number): Punkt[] => [[50, Y.kernUnten], [50, Y.schiene2], [x, Y.schiene2], [x, Y.aus]];

/* Leitungsstücke, einzeln schaltbar */
const STUECKE: Array<{ id: string; p: [Punkt, Punkt] }> = [
  { id: "ein-telefon", p: [[X.telefon, Y.ein], [X.telefon, Y.schiene1]] },
  { id: "ein-whatsapp", p: [[X.whatsapp, Y.ein], [X.whatsapp, Y.schiene1]] },
  { id: "ein-webseite", p: [[X.webseite, Y.ein], [X.webseite, Y.schiene1]] },
  { id: "s1-links", p: [[X.telefon, Y.schiene1], [50, Y.schiene1]] },
  { id: "s1-rechts", p: [[50, Y.schiene1], [X.webseite, Y.schiene1]] },
  { id: "stamm1", p: [[50, Y.schiene1], [50, Y.kernOben]] },
  { id: "stamm2", p: [[50, Y.kernUnten], [50, Y.schiene2]] },
  { id: "s2-links", p: [[XA.kalender, Y.schiene2], [50, Y.schiene2]] },
  { id: "s2-rechts", p: [[50, Y.schiene2], [XA.dashboard, Y.schiene2]] },
  { id: "aus-kalender", p: [[XA.kalender, Y.schiene2], [XA.kalender, Y.aus]] },
  { id: "aus-dashboard", p: [[XA.dashboard, Y.schiene2], [XA.dashboard, Y.aus]] },
];
const AN_EIN: Record<Kanal, string[]> = {
  telefon: ["ein-telefon", "s1-links", "stamm1"],
  whatsapp: ["ein-whatsapp", "stamm1"],
  webseite: ["ein-webseite", "s1-rechts", "stamm1"],
};
const AN_KALENDER = ["stamm2", "s2-links", "aus-kalender"];
const AN_DASHBOARD = ["stamm2", "s2-rechts", "aus-dashboard"];

const DAUER = [1500, 1150, 1500, 1500, 1500, 1500];
const ZEICHEN = { telefon: Phone, whatsapp: MessageCircle, webseite: Globe };
const KANAELE: Kanal[] = ["telefon", "whatsapp", "webseite"];
const START = { anfragen: 12, termine: 5 };

/** `sie`: Hinweiszeile in der Sie-Form, für die Startseite (die Produktseite duzt) */
export default function Systemkarte({ sie = false }: { sie?: boolean }) {
  const [lauf, setLauf] = useState(0);
  const [phase, setPhase] = useState(-1);
  /** wie viele Abläufe in dieser Runde fertig sind: so viele Termine stehen zusätzlich im Kalender */
  const [fertig, setFertig] = useState<number[]>([]);
  const [pause, setPause] = useState(false);
  const [ruhig, setRuhig] = useState(false);
  const [sichtbar, setSichtbar] = useState(false);
  const karte = useRef<HTMLDivElement>(null);
  const funke = useRef<HTMLElement>(null);

  const ablauf = BA_ABLAEUFE[lauf];

  useEffect(() => {
    const wenig = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pruefen = () => setRuhig(wenig.matches);
    pruefen();
    wenig.addEventListener("change", pruefen);
    const io = new IntersectionObserver(([e]) => setSichtbar(e.isIntersecting), { threshold: 0.25 });
    if (karte.current) io.observe(karte.current);
    return () => {
      wenig.removeEventListener("change", pruefen);
      io.disconnect();
    };
  }, []);

  /* Der Lichtpunkt läuft den Weg der aktuellen Phase ab, mit gleichbleibendem Tempo */
  const laufen = useCallback((weg: Punkt[], ms: number) => {
    const el = funke.current;
    const k = karte.current;
    if (!el || !k) return;
    const px = weg.map(([x, y]) => [(x / 100) * k.clientWidth, (y / 100) * k.clientHeight]);
    const strecken = px.slice(1).map((p, i) => Math.hypot(p[0] - px[i][0], p[1] - px[i][1]));
    const gesamt = strecken.reduce((a, b) => a + b, 0) || 1;
    let bisher = 0;
    const bilder = px.map((p, i) => {
      if (i > 0) bisher += strecken[i - 1];
      return { translate: `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`, opacity: 1, offset: Math.min(1, bisher / gesamt) };
    });
    bilder[0].opacity = 0;
    bilder.splice(1, 0, { ...bilder[0], opacity: 1, offset: 0.06 });
    bilder.push({ ...bilder[bilder.length - 1], opacity: 0, offset: 1 });
    bilder[bilder.length - 2].offset = 0.94;
    el.animate(bilder, { duration: ms, easing: "cubic-bezier(0.45, 0, 0.3, 1)" });
  }, []);

  /* Der Antrieb: eine Phase nach der anderen, danach der nächste Ablauf */
  useEffect(() => {
    if (phase < 0) {
      /* Start: sobald die Karte im Bild ist. Ohne Bewegung nur, wenn jemand einen Kanal anklickt. */
      if (sichtbar && !pause && !ruhig) {
        const t = window.setTimeout(() => setPhase(0), 900);
        return () => window.clearTimeout(t);
      }
      return;
    }
    if (pause || !sichtbar) return;
    if (!ruhig) {
      const wege: Array<Punkt[] | null> = [
        wegEin(ablauf.kanal),
        null,
        wegAus(XA.kalender),
        [...wegEin(ablauf.antwort)].reverse(),
        wegAus(XA.dashboard),
        null,
      ];
      const weg = wege[phase];
      if (weg) laufen(weg, DAUER[phase] - 250);
    }
    const t = window.setTimeout(() => {
      if (phase < 5) {
        setPhase(phase + 1);
        return;
      }
      /* Runde fertig: nach dem dritten Ablauf beginnt die Karte von vorn */
      const naechster = (lauf + 1) % BA_ABLAEUFE.length;
      setFertig((f) => (naechster === 0 ? [] : [...f.filter((n) => n !== lauf), lauf]));
      setLauf(naechster);
      setPhase(ruhig ? -1 : 0);
    }, DAUER[phase]);
    return () => window.clearTimeout(t);
  }, [phase, lauf, pause, ruhig, sichtbar, ablauf, laufen]);

  const starte = (k: Kanal) => {
    const n = BA_ABLAEUFE.findIndex((a) => a.kanal === k);
    setFertig((f) => (phase >= 2 && !f.includes(lauf) && n !== lauf ? [...f, lauf] : f).filter((x) => x !== n));
    setLauf(n);
    setPause(false);
    setPhase(0);
  };

  const laeuft = phase >= 0 && phase < 5;
  const an = new Set<string>(
    phase === 0 ? AN_EIN[ablauf.kanal] : phase === 2 ? AN_KALENDER : phase === 3 ? AN_EIN[ablauf.antwort] : phase === 4 ? AN_DASHBOARD : [],
  );
  const neu = (tag: number, zeile: number) =>
    (phase >= 2 && ablauf.termin.tag === tag && ablauf.termin.zeile === zeile) ||
    fertig.some((n) => BA_ABLAEUFE[n].termin.tag === tag && BA_ABLAEUFE[n].termin.zeile === zeile);
  const dazu = fertig.length + (phase >= 4 ? 1 : 0);
  const meldung =
    phase <= 0 ? (phase === 0 ? `${BA_KANAELE[ablauf.kanal].name}: ${ablauf.eingang}` : "Bereit für die nächste Anfrage") : phase === 5 ? "Erledigt, ohne dass jemand eingreifen musste" : ablauf.schritte[phase - 1];

  return (
    <div>
      <div
        ref={karte}
        role="group"
        aria-label="Simulation: So arbeiten die Module von Business AI zusammen"
        className="ba-karte"
      >
        <p className="sr-only">
          Eine Anfrage kommt über Telefon, WhatsApp oder die Webseite herein. Business AI versteht
          das Anliegen, trägt den Termin im Kalender ein, verschickt die Bestätigung und vermerkt
          den Vorgang im Dashboard.
        </p>
        <svg className="ba-draht" aria-hidden focusable="false">
          {STUECKE.map((s) => (
            <line
              key={s.id}
              x1={`${s.p[0][0]}%`}
              y1={`${s.p[0][1]}%`}
              x2={`${s.p[1][0]}%`}
              y2={`${s.p[1][1]}%`}
              className={an.has(s.id) ? "ist-an" : undefined}
            />
          ))}
        </svg>
        <span aria-hidden className="ba-bahn" style={{ "--d": "11.5rem", "--d-gross": "14rem", "--t": "26s" } as CSSProperties} />
        <span aria-hidden className="ba-bahn" style={{ "--d": "16rem", "--d-gross": "20.5rem", "--t": "44s" } as CSSProperties} />
        <i ref={funke} aria-hidden className="ba-funke" />

        <div className="ba-eingaenge">
          {KANAELE.map((k) => {
            const Zeichen = ZEICHEN[k];
            const aktiv = laeuft && (ablauf.kanal === k ? phase <= 1 : phase === 3 && ablauf.antwort === k);
            const zeile =
              laeuft && ablauf.kanal === k ? ablauf.eingang : laeuft && phase >= 3 && ablauf.antwort === k ? "Bestätigung verschickt" : BA_KANAELE[k].ruhe;
            return (
              <button
                key={k}
                type="button"
                onClick={() => starte(k)}
                aria-label={`Ablauf über ${BA_KANAELE[k].name} zeigen`}
                className={`ba-eingang ${aktiv ? "ist-aktiv" : ""}`}
              >
                <span className="ba-eingang-name">
                  <Zeichen size={17} strokeWidth={2.2} aria-hidden />
                  {BA_KANAELE[k].name}
                </span>
                <span className="ba-eingang-zeile">{zeile}</span>
              </button>
            );
          })}
        </div>

        <div className={`ba-kern ${phase === 1 ? "denkt" : ""}`}>
          <p className="ba-kern-name">
            <small>QonteX</small>
            Business AI
          </p>
        </div>
        <p className="ba-meldung" aria-hidden>
          {meldung}
        </p>

        <div className="ba-ausgaenge" aria-hidden>
          <div className={`ba-ausgang ${phase === 2 ? "ist-aktiv" : ""}`}>
            <p className="ba-ausgang-kopf">
              Kalender <span>diese Woche</span>
            </p>
            <div className="ba-woche">
              {BA_TAGE.map((t) => (
                <b key={t}>{t}</b>
              ))}
              {[0, 1, 2, 3].flatMap((zeile) =>
                BA_TAGE.map((_, tag) => (
                  <i
                    key={`${tag}-${zeile}`}
                    className={
                      neu(tag, zeile) ? "ist-neu" : BA_KALENDER_BELEGT.some(([t, z]) => t === tag && z === zeile) ? "ist-belegt" : undefined
                    }
                  />
                )),
              )}
            </div>
            <p className="ba-ausgang-fuss">{phase >= 2 ? <strong>Neu: {ablauf.termin.text} Uhr</strong> : "Ein Kalender für alles"}</p>
          </div>
          <div className={`ba-ausgang ${phase === 4 ? "ist-aktiv" : ""}`}>
            <p className="ba-ausgang-kopf">
              Dashboard <span>heute</span>
            </p>
            <dl className="ba-zahlen">
              <div className={phase >= 4 ? "ist-neu" : undefined}>
                <dd>{START.anfragen + dazu}</dd>
                <dt>Anfragen</dt>
              </div>
              <div className={phase >= 4 ? "ist-neu" : undefined}>
                <dd>{START.termine + dazu}</dd>
                <dt>Termine</dt>
              </div>
            </dl>
            <p className="ba-ausgang-fuss">Beispielwerte</p>
          </div>
        </div>
      </div>

      <div className="ba-karte-fuss">
        <p>
          {sie ? "Tippen Sie auf einen Kanal und sehen Sie zu, was passiert." : "Tippe auf einen Kanal und sieh zu, was passiert."} Simulation mit
          Beispieldaten.
        </p>
        {!ruhig && (
          <button type="button" onClick={() => setPause(!pause)} aria-label={pause ? "Ablauf abspielen" : "Ablauf anhalten"} className="ba-pause">
            {pause ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
          </button>
        )}
      </div>
    </div>
  );
}
