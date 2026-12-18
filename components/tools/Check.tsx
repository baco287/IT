"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { btnGhostLight, btnSolidLg, textLink } from "../ui";
import { ANTWORTEN, BEREICHE, FRAGEN_GESAMT, schluessel, werte, type Antworten } from "@/lib/digitalcheck";
import { merkeErgebnis } from "@/lib/herkunft";

/** Zwölf Aussagen in vier Bereichen. Das Ergebnis erscheint erst, wenn alles beantwortet ist. */
export default function Check() {
  const [a, setA] = useState<Antworten>({});
  const router = useRouter();
  const e = werte(a);
  const alles = e.bereiche.every((b) => b.punkte === 6);

  const uebernehmen = () => {
    merkeErgebnis(
      [
        "Ergebnis aus dem Digitalisierungscheck:",
        ...e.bereiche.map((b) => `${b.bereich.name}: ${b.punkte} von 6`),
        "",
        "Damit möchte ich anfangen: ",
      ].join("\n")
    );
    router.push("/kontakt");
  };

  return (
    <div>
      <div className="sticky top-16 z-10 -mx-5 border-b border-rule bg-white/95 px-5 py-3 sm:-mx-8 sm:px-8 lg:top-[72px]">
        <p className="tnum text-[15px] font-semibold text-ink" role="status">
          {e.beantwortet} von {FRAGEN_GESAMT} beantwortet
        </p>
        <div aria-hidden className="mt-2 h-1 overflow-hidden rounded-full bg-rule">
          <div
            className="h-full origin-left bg-signal-ink transition-transform duration-300 motion-reduce:transition-none"
            style={{ transform: `scaleX(${e.beantwortet / FRAGEN_GESAMT})` }}
          />
        </div>
      </div>

      {BEREICHE.map((b) => (
        <section key={b.id} aria-labelledby={`b-${b.id}`} className="grid gap-x-16 gap-y-5 border-b border-rule py-12 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:py-16">
          <h2 id={`b-${b.id}`} className="text-[clamp(1.5rem,5vw,1.85rem)] leading-[1.12]">
            {b.name}
          </h2>
          <div className="grid gap-y-8">
            {b.fragen.map((frage, i) => {
              const k = schluessel(b.id, i);
              return (
                <fieldset key={k} className="min-w-0">
                  <legend className="max-w-[40rem] text-[1.15rem] leading-snug text-ink">{frage}</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ANTWORTEN.map((x) => (
                      <label
                        key={x.wert}
                        className="relative inline-flex min-h-12 cursor-pointer items-center rounded-[10px] border border-ink/40 bg-white px-5 text-[16px] font-semibold text-ink transition-colors hover:border-ink has-[:checked]:border-night has-[:checked]:bg-night has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal-ink"
                      >
                        <input
                          type="radio"
                          name={k}
                          value={x.wert}
                          checked={a[k] === x.wert}
                          onChange={() => setA({ ...a, [k]: x.wert })}
                          className="absolute inset-0 cursor-pointer opacity-0"
                        />
                        {x.text}
                      </label>
                    ))}
                  </div>
                </fieldset>
              );
            })}
          </div>
        </section>
      ))}

      <section aria-labelledby="ergebnis-heading" className="py-12 lg:py-16">
        {e.fertig ? (
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
            <div role="status">
              <h2 id="ergebnis-heading" className="text-[clamp(1.85rem,6vw,2.2rem)] leading-[1.08] sm:text-[2.5rem]">
                {alles ? "Hier gibt es wenig zu tun." : `Fangen Sie hier an: ${e.zuerst.bereich.name}`}
              </h2>
              <p className="mt-5 max-w-[34rem] text-[17px] leading-relaxed text-text">
                {alles
                  ? "Nach Ihren Antworten laufen alle vier Bereiche. Prüfen Sie in einem Jahr noch einmal, und lassen Sie sich bis dahin nichts aufschwatzen."
                  : e.zuerst.bereich.rat}
              </p>
              {!alles && (
                <p className="mt-5 flex flex-wrap gap-x-7 gap-y-2 text-[16px]">
                  {e.zuerst.bereich.links.map((l) => (
                    <Link key={l.href} href={l.href} className={`inline-flex min-h-11 items-center ${textLink}`}>
                      {l.name}
                    </Link>
                  ))}
                </p>
              )}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button type="button" onClick={uebernehmen} className={btnSolidLg}>
                  In meine Anfrage übernehmen
                </button>
                <button type="button" onClick={() => setA({})} className={`${btnGhostLight} min-h-14`}>
                  Neu beginnen
                </button>
              </div>
            </div>
            <dl className="border-t border-ink/80">
              {e.bereiche.map((b) => (
                <div key={b.bereich.id} className="border-b border-rule py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[1.1rem] font-semibold text-ink">{b.bereich.name}</dt>
                    <dd className="tnum text-[16px] text-muted">{b.punkte} von 6</dd>
                  </div>
                  <div aria-hidden className="mt-3 grid grid-cols-6 gap-1.5">
                    {Array.from({ length: 6 }, (_, i) => (
                      <span key={i} className={`h-2 rounded-full ${i < b.punkte ? "bg-signal-ink" : "bg-rule"}`} />
                    ))}
                  </div>
                </div>
              ))}
            </dl>
          </div>
        ) : (
          <>
            <h2 id="ergebnis-heading" className="text-[1.6rem] leading-tight">
              Ihr Ergebnis
            </h2>
            <p className="mt-3 max-w-[38rem] text-[17px] leading-relaxed text-muted">
              Erscheint hier, sobald alle zwölf Aussagen beantwortet sind.
            </p>
          </>
        )}
      </section>
    </div>
  );
}
