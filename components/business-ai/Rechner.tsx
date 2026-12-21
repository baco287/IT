"use client";

import { useState } from "react";
import { container } from "../ui";
import { zahl } from "@/lib/rechner";
import { rechneBa, type BaEingabe } from "@/lib/business-ai-rechner";
import { BA_ANKER, BA_RECHNER, type AnfrageVorauswahl } from "@/lib/business-ai";

/**
 * Rechner: was Anfragen und Terminvereinbarungen heute an Arbeitszeit kosten und was davon frei
 * würde. Rechnet nur im Browser (lib/business-ai-rechner.ts), jeder Schritt steht im Ergebnis,
 * die Annahmen darunter. Kein Umsatz, keine Kosten der Lösung: beides wäre geraten.
 */
type Feld = { id: keyof BaEingabe; label: string; einheit: string; hilfe?: string; max: number };

const FELDER: Feld[] = [
  { id: "anfragen", label: "Wie viele Kundenanfragen kommen im Monat?", einheit: "Anfragen", hilfe: "Telefon, WhatsApp und E-Mail zusammen.", max: 100000 },
  { id: "minutenJeAnfrage", label: "Wie lange braucht dein Team je Anfrage?", einheit: "Minuten", hilfe: "Annehmen, nachsehen, antworten.", max: 240 },
  { id: "buchungen", label: "Wie viele Termine vereinbart ihr im Monat?", einheit: "Termine", max: 100000 },
  { id: "minutenJeBuchung", label: "Wie lange dauert eine Terminvereinbarung?", einheit: "Minuten", hilfe: "Mit Rückfragen, Umbuchen und Eintragen.", max: 240 },
  { id: "verpasst", label: "Wie viele Anrufe verpasst ihr im Monat?", einheit: "Anrufe", hilfe: "Eine Schätzung genügt.", max: 100000 },
  { id: "kostenProStunde", label: "Was kostet dich eine Arbeitsstunde?", einheit: "Euro", hilfe: "Gehalt mit Lohnnebenkosten.", max: 500 },
  { id: "anteil", label: "Welchen Teil davon soll die KI übernehmen?", einheit: "Prozent", hilfe: "Vorsichtig schätzen. Sonderfälle bleiben bei Menschen.", max: 100 },
];

/* Erfundene Beispielwerte, auf der Seite so gekennzeichnet */
const BEISPIEL: Record<keyof BaEingabe, string> = {
  anfragen: "300",
  minutenJeAnfrage: "4",
  buchungen: "120",
  minutenJeBuchung: "6",
  verpasst: "40",
  kostenProStunde: "30",
  anteil: "50",
};

const n = (x: number, stellen = 0) => x.toLocaleString("de-DE", { minimumFractionDigits: stellen, maximumFractionDigits: stellen });
const std = (x: number) => `${n(x, x % 1 !== 0 ? 1 : 0)} ${x === 1 ? "Stunde" : "Stunden"}`;
const euro = (x: number) => `${n(Math.round(x))} Euro`;

function fehler(f: Feld, text: string) {
  if (!text.trim()) return "Bitte eine Zahl eintragen.";
  const z = zahl(text);
  if (Number.isNaN(z)) return "Das ist keine Zahl.";
  if (z > f.max) return `Höchstens ${n(f.max)}.`;
  return "";
}

export default function Rechner() {
  const [werte, setWerte] = useState(BEISPIEL);
  const probleme = Object.fromEntries(FELDER.map((f) => [f.id, fehler(f, werte[f.id])]));
  const gueltig = Object.values(probleme).every((p) => !p);
  const e = Object.fromEntries(FELDER.map((f) => [f.id, zahl(werte[f.id])])) as BaEingabe;
  const r = gueltig ? rechneBa(e) : null;
  const beispiel = FELDER.every((f) => werte[f.id] === BEISPIEL[f.id]);

  const uebernehmen = () => {
    if (!r) return;
    const rechner = [
      `${n(e.anfragen)} Anfragen im Monat, je ${n(e.minutenJeAnfrage, e.minutenJeAnfrage % 1 ? 1 : 0)} Minuten`,
      `${n(e.buchungen)} Terminvereinbarungen im Monat, je ${n(e.minutenJeBuchung, e.minutenJeBuchung % 1 ? 1 : 0)} Minuten`,
      `${n(e.verpasst)} verpasste Anrufe im Monat`,
      `${euro(e.kostenProStunde)} je Arbeitsstunde, Anteil für die KI: ${n(e.anteil)} Prozent`,
      `Ergebnis: ${std(r.stundenFrei)} im Monat frei, Wert ${euro(r.wertMonat)} im Monat`,
    ].join("; ");
    window.dispatchEvent(new CustomEvent<AnfrageVorauswahl>("qx-ba-anfrage", { detail: { rechner } }));
    document.getElementById(BA_ANKER.anfrage)?.scrollIntoView();
  };

  const zeilen: Array<[string, string, string]> = r
    ? [
        ["Anfragen", `${n(e.anfragen)} × ${n(e.minutenJeAnfrage, e.minutenJeAnfrage % 1 ? 1 : 0)} Minuten`, std(r.stundenAnfragen)],
        ["Terminvereinbarungen", `${n(e.buchungen)} × ${n(e.minutenJeBuchung, e.minutenJeBuchung % 1 ? 1 : 0)} Minuten`, std(r.stundenBuchungen)],
        ["Zeit heute", "im Monat", std(r.stundenHeute)],
        ["Davon übernimmt die KI", `${n(e.anteil)} Prozent`, std(r.stundenFrei)],
        ["Wert dieser Zeit", `× ${euro(e.kostenProStunde)} je Stunde`, euro(r.wertMonat)],
      ]
    : [];

  return (
    <section id={BA_ANKER.rechner} data-dunkel aria-labelledby="ba-rechner-titel" className="on-dark relative">
      <div className={`${container} pb-24 lg:pb-36`}>
        <h2 id="ba-rechner-titel" className="gross-titel max-w-[56rem]">
          {BA_RECHNER.titel}
        </h2>
        <p className="mt-6 max-w-[38rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.2rem]">{BA_RECHNER.text}</p>

        <div className="mt-12 grid gap-x-14 gap-y-10 lg:mt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
          <div>
            <form onSubmit={(ev) => ev.preventDefault()} noValidate aria-label="Angaben für die Rechnung">
              <p className="pb-4 text-[15px] text-haze">{BA_RECHNER.beispiel}</p>
              <ul className="border-t border-white/30">
                {FELDER.map((f) => {
                  const problem = probleme[f.id];
                  return (
                    <li key={f.id} className="grid gap-x-6 gap-y-2 border-b border-white/15 py-4 sm:grid-cols-[minmax(0,1fr)_11.5rem] sm:items-center">
                      <div>
                        <label htmlFor={`bar-${f.id}`} className="block text-[1.06rem] font-semibold leading-snug text-white">
                          {f.label}
                        </label>
                        {f.hilfe && (
                          <p id={`bah-${f.id}`} className="mt-1 text-[14.5px] leading-snug text-haze">
                            {f.hilfe}
                          </p>
                        )}
                      </div>
                      <div>
                        <div className="relative">
                          <input
                            id={`bar-${f.id}`}
                            type="text"
                            inputMode="decimal"
                            autoComplete="off"
                            value={werte[f.id]}
                            onChange={(ev) => setWerte({ ...werte, [f.id]: ev.target.value })}
                            aria-invalid={!!problem}
                            aria-describedby={[f.hilfe && `bah-${f.id}`, `bae-${f.id}`, problem && `bap-${f.id}`].filter(Boolean).join(" ")}
                            className="ba-feld tnum pr-[5.6rem] font-semibold"
                          />
                          <span id={`bae-${f.id}`} className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[14.5px] text-haze">
                            {f.einheit}
                          </span>
                        </div>
                        {problem && (
                          <p id={`bap-${f.id}`} className="mt-1.5 text-[14.5px] text-[#ffb1b1]">
                            {problem}
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </form>

            <h3 className="mt-10 text-[1.15rem] font-semibold text-white">{BA_RECHNER.annahmenTitel}</h3>
            <ul className="mt-3 grid gap-2.5 text-[15.5px] leading-relaxed text-mist">
              {BA_RECHNER.annahmen.map((a) => (
                <li key={a} className="ba-punkt">
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <section aria-labelledby="ba-ergebnis-titel" className="ba-glas ba-ergebnis lg:sticky lg:top-28">
            <h3 id="ba-ergebnis-titel" className="text-[1.15rem] font-semibold leading-snug text-white">
              {beispiel ? "Ergebnis mit den Beispielwerten" : "Dein Ergebnis"}
            </h3>
            {r ? (
              <>
                <div role="status" className="mt-5 grid gap-5 sm:grid-cols-2">
                  <p>
                    <span className="ba-grosszahl tnum">{n(r.stundenFrei, r.stundenFrei % 1 ? 1 : 0)}</span>
                    <span className="mt-2 block text-[15.5px] leading-snug text-mist">Stunden Arbeitszeit, die im Monat frei werden</span>
                  </p>
                  <p>
                    <span className="ba-grosszahl tnum text-signal">{n(Math.round(r.wertMonat))}</span>
                    <span className="mt-2 block text-[15.5px] leading-snug text-mist">Euro ist diese Zeit im Monat wert</span>
                  </p>
                </div>
                <dl className="tnum mt-7 border-t border-white/20 text-[15.5px]">
                  {zeilen.map(([name, weg, betrag]) => (
                    <div key={name} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 border-b border-white/12 py-3">
                      <dt>
                        <span className="block text-white">{name}</span>
                        <span className="text-[14px] text-haze">{weg}</span>
                      </dt>
                      <dd className="text-right font-semibold text-white">{betrag}</dd>
                    </div>
                  ))}
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 border-b border-white/12 py-3">
                    <dt>
                      <span className="block text-white">Auf ein Jahr gerechnet</span>
                      <span className="text-[14px] text-haze">× 12 Monate</span>
                    </dt>
                    <dd className="text-right font-semibold text-signal">{euro(r.wertJahr)}</dd>
                  </div>
                </dl>
                <p className="mt-5 text-[15.5px] leading-relaxed text-mist">
                  Dazu kommen {n(r.anrufe)} {r.anrufe === 1 ? "Anruf" : "Anrufe"} im Monat, die angenommen statt verpasst werden. Einen
                  Eurobetrag rechnen wir dafür bewusst nicht aus.
                </p>
                <button type="button" onClick={uebernehmen} className="ba-knopf btn-fx mt-7 w-full">
                  {BA_RECHNER.uebernehmen}
                </button>
                <p className="mt-3 text-[14px] leading-snug text-haze">Die Zahlen werden erst übertragen, wenn du die Anfrage unten abschickst.</p>
              </>
            ) : (
              <p className="mt-5 text-[17px] leading-relaxed text-mist" role="status">
                Sobald alle Felder eine Zahl enthalten, steht hier das Ergebnis.
              </p>
            )}
          </section>
        </div>
      </div>
    </section>
  );
}
