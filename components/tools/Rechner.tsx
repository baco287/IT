"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { btnSignalLg } from "../ui";
import { ARBEITSWOCHEN, rechne, zahl, type Eingabe } from "@/lib/rechner";
import { merkeErgebnis } from "@/lib/herkunft";

type Feld = { id: keyof Eingabe; label: string; einheit: string; hilfe?: string; max: number; freiwillig?: boolean };

const FELDER: Feld[] = [
  { id: "personen", label: "Wie viele Personen machen diese Arbeit?", einheit: "Personen", max: 5000 },
  { id: "stundenProWoche", label: "Wie lange braucht jede davon pro Woche?", einheit: "Stunden", hilfe: "Nur für diese eine Aufgabe, nicht die ganze Arbeitszeit.", max: 60 },
  { id: "kostenProStunde", label: "Was kostet Sie eine Arbeitsstunde?", einheit: "Euro", hilfe: "Gehalt mit Lohnnebenkosten, nicht der Verkaufspreis.", max: 500 },
  { id: "anteil", label: "Welcher Teil davon ließe sich automatisieren?", einheit: "Prozent", hilfe: "Vorsichtig schätzen. Ausnahmen und Kontrolle bleiben bei Menschen.", max: 100 },
  { id: "laufendProMonat", label: "Was würde die Lösung im Monat kosten?", einheit: "Euro", hilfe: "Server, Lizenzen, Verbrauch, Betreuung.", max: 100000 },
  { id: "einmalig", label: "Was würde die Entwicklung einmalig kosten?", einheit: "Euro", hilfe: "Leer lassen, wenn es noch kein Angebot gibt.", max: 5000000, freiwillig: true },
];

/* Erfundene Beispielwerte, auf der Seite so gekennzeichnet */
const BEISPIEL: Record<keyof Eingabe, string> = {
  personen: "3",
  stundenProWoche: "4",
  kostenProStunde: "35",
  anteil: "50",
  laufendProMonat: "150",
  einmalig: "",
};

const n = (x: number, stellen = 0) => x.toLocaleString("de-DE", { minimumFractionDigits: stellen, maximumFractionDigits: stellen });
const std = (x: number) => `${n(x, x < 100 && x % 1 !== 0 ? 1 : 0)} Stunden`;
const euro = (x: number) => `${n(x)} Euro`;

function fehler(f: Feld, text: string) {
  if (!text.trim()) return f.freiwillig ? "" : "Bitte eine Zahl eintragen.";
  const z = zahl(text);
  if (Number.isNaN(z)) return "Das ist keine Zahl.";
  if (z > f.max) return `Höchstens ${n(f.max)}.`;
  return "";
}

export default function Rechner() {
  const [werte, setWerte] = useState(BEISPIEL);
  const router = useRouter();
  const probleme = Object.fromEntries(FELDER.map((f) => [f.id, fehler(f, werte[f.id])]));
  const gueltig = Object.values(probleme).every((p) => !p);
  const eingabe = Object.fromEntries(FELDER.map((f) => [f.id, werte[f.id].trim() ? zahl(werte[f.id]) : 0])) as Eingabe;
  const r = gueltig ? rechne(eingabe) : null;
  const beispiel = FELDER.every((f) => werte[f.id] === BEISPIEL[f.id]);

  const fazit = !r
    ? ""
    : r.uebrig <= 0
      ? "So rechnet es sich nicht. Die laufenden Kosten sind höher als der Wert der gewonnenen Zeit."
      : r.monate === null
        ? "Dieser Betrag steht im Monat für die Entwicklung und als Gewinn zur Verfügung, sofern die freie Zeit wirklich genutzt wird."
        : r.monate > 36
          ? `Die Entwicklung wäre nach etwa ${n(Math.ceil(r.monate))} Monaten gedeckt. Das ist lang, hier würden wir nach einer kleineren Lösung suchen.`
          : `Die Entwicklung wäre nach etwa ${n(Math.ceil(r.monate))} ${Math.ceil(r.monate) === 1 ? "Monat" : "Monaten"} gedeckt, sofern die freie Zeit wirklich genutzt wird.`;

  const uebernehmen = () => {
    if (!r) return;
    merkeErgebnis(
      [
        "Ergebnis aus dem Automatisierungsrechner:",
        `${n(eingabe.personen)} Personen, je ${n(eingabe.stundenProWoche, eingabe.stundenProWoche % 1 ? 1 : 0)} Stunden pro Woche, ${euro(eingabe.kostenProStunde)} je Stunde`,
        `Automatisierbar: ${n(eingabe.anteil)} Prozent, laufende Kosten: ${euro(eingabe.laufendProMonat)} im Monat`,
        `Geschätzt frei: ${std(r.stundenFrei)} im Monat, rechnerisch übrig: ${euro(r.uebrig)} im Monat`,
        "",
        "Um diese Aufgabe geht es: ",
      ].join("\n")
    );
    router.push("/kontakt");
  };

  return (
    <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
      <form onSubmit={(e) => e.preventDefault()} noValidate aria-label="Angaben für die Rechnung">
        <ul className="border-t border-ink/80">
          {FELDER.map((f) => {
            const problem = probleme[f.id];
            return (
              <li key={f.id} className="border-b border-rule py-5">
                <div className="grid gap-x-6 gap-y-2 sm:grid-cols-[minmax(0,1fr)_12rem] sm:items-start">
                  <div>
                    <label htmlFor={`r-${f.id}`} className="block text-[1.1rem] font-semibold leading-snug text-ink">
                      {f.label}
                      {f.freiwillig && <span className="font-normal text-muted"> (freiwillig)</span>}
                    </label>
                    {f.hilfe && (
                      <p id={`h-${f.id}`} className="mt-1 text-[15px] leading-snug text-muted">
                        {f.hilfe}
                      </p>
                    )}
                  </div>
                  <div>
                    <div className="relative">
                      <input
                        id={`r-${f.id}`}
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        value={werte[f.id]}
                        onChange={(e) => setWerte({ ...werte, [f.id]: e.target.value })}
                        aria-invalid={!!problem}
                        aria-describedby={[f.hilfe && `h-${f.id}`, `e-${f.id}`, problem && `p-${f.id}`].filter(Boolean).join(" ")}
                        className="tnum w-full rounded-[10px] border border-ink/55 bg-white py-3 pl-4 pr-24 text-[17px] font-semibold text-ink transition-colors hover:border-ink focus:border-signal-ink aria-[invalid=true]:border-red-700"
                      />
                      <span id={`e-${f.id}`} className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[15px] text-muted">
                        {f.einheit}
                      </span>
                    </div>
                    {problem && (
                      <p id={`p-${f.id}`} className="mt-1.5 text-sm text-red-700">
                        {problem}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </form>

      <section aria-labelledby="ergebnis-heading" className="on-dark rounded-[18px] bg-night px-6 py-8 text-haze sm:px-9 sm:py-10 lg:sticky lg:top-28">
        <h2 id="ergebnis-heading" className="text-[1.25rem] leading-snug text-white">
          {beispiel ? "Ergebnis mit den Beispielwerten" : "Ihr Ergebnis"}
        </h2>
        {r ? (
          <>
            <div role="status">
              <p className="tnum mt-5 text-[clamp(2.3rem,9vw,3.3rem)] font-extrabold leading-none tracking-[-0.03em] text-white">
                {std(r.stundenFrei)}
              </p>
              <p className="mt-2 text-[17px]">weniger Handarbeit im Monat, geschätzt</p>
            </div>
            <dl className="tnum mt-8 border-t border-edge text-[15.5px]">
              {[
                ["Zeit heute", `${n(eingabe.personen)} × ${n(eingabe.stundenProWoche, eingabe.stundenProWoche % 1 ? 1 : 0)} Std. × ${ARBEITSWOCHEN} Wochen ÷ 12`, std(r.stundenHeute)],
                ["Davon automatisierbar", `${n(eingabe.anteil)} Prozent`, std(r.stundenFrei)],
                ["Wert dieser Zeit", `× ${euro(eingabe.kostenProStunde)}`, euro(r.wert)],
                ["Laufende Kosten", "im Monat", `− ${euro(eingabe.laufendProMonat)}`],
              ].map(([name, weg, betrag]) => (
                <div key={name} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 border-b border-edge py-3">
                  <dt>
                    <span className="block text-white">{name}</span>
                    <span className="text-[14px] text-haze">{weg}</span>
                  </dt>
                  <dd className="text-right font-semibold text-white">{betrag}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 pt-4">
                <dt className="text-[17px] font-semibold text-white">Bleibt im Monat</dt>
                <dd className={`text-[1.5rem] font-extrabold ${r.uebrig > 0 ? "text-signal" : "text-[#ffb4a8]"}`}>{euro(r.uebrig)}</dd>
              </div>
            </dl>
            <p className="mt-5 text-[16px] leading-relaxed">{fazit}</p>
            <button type="button" onClick={uebernehmen} className={`${btnSignalLg} mt-7 w-full`}>
              In meine Anfrage übernehmen
            </button>
          </>
        ) : (
          <p className="mt-5 text-[17px] leading-relaxed" role="status">
            Sobald alle Felder eine Zahl enthalten, steht hier das Ergebnis.
          </p>
        )}
      </section>
    </div>
  );
}
