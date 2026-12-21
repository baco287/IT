"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarCheck, Check, Globe, MessageCircle, Phone, RotateCcw, UserRound } from "lucide-react";
import { container } from "../ui";
import {
  BA_ANKER,
  BA_DEMO,
  BA_DEMO_BELEGT,
  BA_DEMO_ZEITEN,
  BA_TAGE,
  type DemoKanal,
  type Szenario,
  type Wirkung,
} from "@/lib/business-ai";

/**
 * Simulation: links ein Gespräch über WhatsApp, Telefon oder die Webseite, rechts das Dashboard des
 * Beispielbetriebs, in dem derselbe Vorgang ankommt (Kalender, Zähler, Verlauf).
 *
 * Es ist keine KI angeschlossen: Die Gespräche sind vorbereitet (lib/business-ai.ts), nichts wird
 * verschickt oder gespeichert, beim Neuladen ist alles weg. Das steht sichtbar über der Simulation.
 * Jede Anfrage läuft einmal, damit im Kalender nichts doppelt landet; „Zurücksetzen“ beginnt neu.
 */
type Termin = { tag: number; zeit: string; name: string; neu?: boolean };
type Eintrag = { id: number; uhr: string; kanal: DemoKanal; art: Wirkung["art"] | "antwort"; text: string };

const KANAELE: DemoKanal[] = ["whatsapp", "telefon", "webseite"];
const ZEICHEN = { whatsapp: MessageCircle, telefon: Phone, webseite: Globe };
const TAG_LANG = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];

const wirkungText = (w: Wirkung) =>
  w.art === "termin"
    ? `Im Kalender eingetragen: ${TAG_LANG[w.tag]}, ${w.zeit} Uhr`
    : w.art === "verschoben"
      ? `Im Kalender verschoben: ${TAG_LANG[w.tag]}, ${w.zeit} Uhr`
      : "An das Team übergeben, mit allen Angaben";

export default function LiveDemo() {
  const [kanal, setKanal] = useState<DemoKanal>("whatsapp");
  const [laufend, setLaufend] = useState<Szenario | null>(null);
  const [sichtbar, setSichtbar] = useState(0);
  const [tippt, setTippt] = useState(false);
  const [erledigt, setErledigt] = useState<string[]>([]);
  const [termine, setTermine] = useState<Termin[]>(BA_DEMO_BELEGT);
  const [verlauf, setVerlauf] = useState<Eintrag[]>([]);
  const log = useRef<HTMLDivElement>(null);
  const nummer = useRef(0);

  const fertig = !!laufend && sichtbar >= laufend.zuege.length;
  const spricht = !!laufend && !fertig;

  /* Das Gespräch läuft Zug um Zug: der Kunde schreibt, die KI „tippt“ kurz und antwortet */
  useEffect(() => {
    if (!laufend || sichtbar >= laufend.zuege.length) return;
    const zug = laufend.zuege[sichtbar];
    const ki = zug.von === "ki";
    setTippt(ki);
    const t = window.setTimeout(
      () => {
        setTippt(false);
        const w = zug.wirkung;
        if (w) {
          const eintrag = (art: Eintrag["art"], text: string) =>
            setVerlauf((v) => [{ id: ++nummer.current, uhr: laufend.uhr, kanal: laufend.kanal, art, text }, ...v]);
          if (w.art === "termin") {
            setTermine((alle) => (alle.some((x) => x.tag === w.tag && x.zeit === w.zeit) ? alle : [...alle, { tag: w.tag, zeit: w.zeit, name: w.name, neu: true }]));
            eintrag("termin", `Termin gebucht: ${BA_TAGE[w.tag]} ${w.zeit}, ${w.name}`);
          } else if (w.art === "verschoben") {
            setTermine((alle) => [
              ...alle.filter((x) => !(x.tag === w.vonTag && x.zeit === w.vonZeit) && !(x.tag === w.tag && x.zeit === w.zeit)),
              { tag: w.tag, zeit: w.zeit, name: w.name, neu: true },
            ]);
            eintrag("verschoben", `Termin verschoben: ${BA_TAGE[w.vonTag]} ${w.vonZeit} auf ${BA_TAGE[w.tag]} ${w.zeit}, ${w.name}`);
          } else {
            eintrag("uebergabe", w.text);
          }
        }
        setSichtbar((n) => n + 1);
      },
      ki ? 1150 : sichtbar === 0 ? 250 : 950,
    );
    return () => window.clearTimeout(t);
  }, [laufend, sichtbar]);

  /* Gespräch zu Ende: als erledigt merken. Reine Auskünfte bekommen auch eine Zeile im Verlauf. */
  useEffect(() => {
    if (!laufend || !fertig || erledigt.includes(laufend.id)) return;
    setErledigt((e) => [...e, laufend.id]);
    if (!laufend.zuege.some((z) => z.wirkung))
      setVerlauf((v) => [{ id: ++nummer.current, uhr: laufend.uhr, kanal: laufend.kanal, art: "antwort", text: `Frage beantwortet: ${laufend.frage}` }, ...v]);
  }, [laufend, fertig, erledigt]);

  /* Das Gespräch bleibt am unteren Ende, wie in einem Chat */
  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [sichtbar, tippt]);

  const starte = (s: Szenario) => {
    setSichtbar(0);
    setLaufend(s);
  };
  const wechsle = (k: DemoKanal) => {
    setKanal(k);
    setLaufend(null);
    setSichtbar(0);
    setTippt(false);
  };
  const zurueck = () => {
    setLaufend(null);
    setSichtbar(0);
    setTippt(false);
    setErledigt([]);
    setTermine(BA_DEMO_BELEGT);
    setVerlauf([]);
  };

  const k = BA_DEMO.kanaele[kanal];
  const Kopfzeichen = ZEICHEN[kanal];
  const fragen = BA_DEMO.szenarien.filter((s) => s.kanal === kanal);
  const zahl = {
    anfragen: erledigt.length,
    termine: verlauf.filter((v) => v.art === "termin" || v.art === "verschoben").length,
    uebergaben: verlauf.filter((v) => v.art === "uebergabe").length,
  };
  const gast = kanal === "telefon" ? "Anrufer" : "Kunde";

  return (
    <section id={BA_ANKER.demo} data-dunkel aria-labelledby="ba-demo-titel" className="on-dark relative">
      <div className={`${container} pb-24 lg:pb-36`}>
        <h2 id="ba-demo-titel" className="gross-titel">
          {BA_DEMO.titel}
        </h2>
        <p className="mt-6 max-w-[38rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.2rem]">{BA_DEMO.text}</p>
        <p className="ba-hinweis mt-6 max-w-[44rem]">{BA_DEMO.kennzeichnung}</p>

        <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-stretch lg:gap-7">
          {/* Das Gespräch */}
          <div className="ba-glas ba-demo-feld">
            <div role="group" aria-label="Kanal der Simulation" className="ba-reiter">
              {KANAELE.map((x) => {
                const Z = ZEICHEN[x];
                return (
                  <button key={x} type="button" aria-pressed={kanal === x} onClick={() => wechsle(x)}>
                    <Z size={17} strokeWidth={2.1} aria-hidden />
                    <span>{BA_DEMO.kanaele[x].name}</span>
                  </button>
                );
              })}
            </div>

            <p className="ba-demo-kopf">
              <span>
                <Kopfzeichen size={16} strokeWidth={2.2} aria-hidden /> {k.kopf}
              </span>
              <span className="tnum">{laufend ? `${laufend.uhr} Uhr` : "Simulation"}</span>
            </p>

            <div ref={log} role="log" aria-live="polite" aria-label="Gespräch in der Simulation" tabIndex={0} className="ba-demo-log">
              {!laufend && <p className="ba-demo-leer">Wähle unten eine Anfrage. Das Gespräch erscheint hier.</p>}
              {laufend?.zuege.slice(0, sichtbar).map((z, i) => (
                <div key={`${laufend.id}-${i}`} className={`ba-zug ${z.von === "ki" ? "ist-ki" : "ist-kunde"}`}>
                  <span className="ba-zug-wer">{z.von === "ki" ? k.ki : gast}</span>
                  <p>{z.text}</p>
                  {z.wirkung && (
                    <span className="ba-zug-wirkung">
                      {z.wirkung.art === "uebergabe" ? <UserRound size={15} aria-hidden /> : <CalendarCheck size={15} aria-hidden />}
                      {wirkungText(z.wirkung)}
                    </span>
                  )}
                </div>
              ))}
              {tippt && (
                <div className="ba-zug ist-ki ba-tippt" aria-hidden>
                  <span className="ba-zug-wer">{k.ki}</span>
                  <p>
                    <i />
                    <i />
                    <i />
                  </p>
                </div>
              )}
            </div>

            <div className="ba-demo-wahl">
              <p id="ba-demo-wahl-titel">
                {spricht ? "Das Gespräch läuft …" : fragen.every((s) => erledigt.includes(s.id)) ? BA_DEMO.alleDurch : fertig ? BA_DEMO.nochmal : BA_DEMO.waehle}
              </p>
              <div role="group" aria-labelledby="ba-demo-wahl-titel">
                {fragen.map((s) => {
                  const durch = erledigt.includes(s.id);
                  return (
                    <button key={s.id} type="button" disabled={spricht || durch} onClick={() => starte(s)}>
                      <span>{s.frage}</span>
                      {durch && (
                        <em>
                          <Check size={14} aria-hidden /> erledigt
                        </em>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Was im Betrieb ankommt */}
          <div className="ba-glas ba-demo-feld">
            <div className="ba-demo-brettkopf">
              <p>
                <b>{BA_DEMO.dashboard.titel}</b> {BA_DEMO.betrieb}
              </p>
              <button type="button" onClick={zurueck} className="ba-zurueck">
                <RotateCcw size={14} aria-hidden />
                <span>Zurücksetzen</span>
              </button>
            </div>

            <dl className="ba-demo-zaehler">
              {(["anfragen", "termine", "uebergaben"] as const).map((z) => (
                <div key={z} className={zahl[z] ? "ist-an" : undefined}>
                  <dd className="tnum">{zahl[z]}</dd>
                  <dt>{BA_DEMO.dashboard.zaehler[z]}</dt>
                </div>
              ))}
            </dl>

            <table className="ba-demo-kalender">
              <caption>{BA_DEMO.dashboard.kalender}</caption>
              <thead>
                <tr>
                  <td />
                  {BA_TAGE.map((t, i) => (
                    <th key={t} scope="col" abbr={TAG_LANG[i]}>
                      {t}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BA_DEMO_ZEITEN.map((zeit) => (
                  <tr key={zeit}>
                    <th scope="row" className="tnum">
                      {zeit}
                    </th>
                    {BA_TAGE.map((t, tag) => {
                      const e = termine.find((x) => x.tag === tag && x.zeit === zeit);
                      return (
                        <td key={t} className={e ? (e.neu ? "ist-neu" : "ist-belegt") : undefined}>
                          {e ? <span>{e.name}</span> : <span className="sr-only">frei</span>}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="ba-demo-verlauf-titel">{BA_DEMO.dashboard.verlauf}</p>
            {verlauf.length ? (
              <ol className="ba-demo-verlauf">
                {verlauf.map((v) => {
                  const Z = ZEICHEN[v.kanal];
                  return (
                    <li key={v.id}>
                      <Z size={15} strokeWidth={2.1} aria-hidden />
                      <span>{v.text}</span>
                      <time className="tnum">{v.uhr}</time>
                    </li>
                  );
                })}
              </ol>
            ) : (
              <p className="ba-demo-leer !p-0 !text-left">{BA_DEMO.dashboard.leer}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
