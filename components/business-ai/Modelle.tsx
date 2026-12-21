"use client";

import { useState } from "react";
import { Check, Minus } from "lucide-react";
import { container } from "../ui";
import { BA_ANKER, BA_MODELLE, type AnfrageVorauswahl, type ModellId, type Umfang } from "@/lib/business-ai";

/**
 * Die drei Modelle als eine Vergleichstabelle: Spalten sind die Modelle, Zeilen die Leistungen.
 * Am Handy wählt man ein Modell und sieht dessen Umfang als Liste. Preise stehen bewusst nicht
 * da (es gibt noch keine): jedes Modell führt zur Demo-Anfrage mit vorausgewähltem Modell.
 */
function Zelle({ wert }: { wert: Umfang }) {
  if (wert === true)
    return (
      <>
        <Check size={20} strokeWidth={2.4} aria-hidden className="text-signal" />
        <span className="sr-only">enthalten</span>
      </>
    );
  if (wert === false)
    return (
      <>
        <Minus size={18} strokeWidth={2} aria-hidden className="text-dim" />
        <span className="sr-only">nicht enthalten</span>
      </>
    );
  return <>{wert}</>;
}

function anfragen(modell: string) {
  window.dispatchEvent(new CustomEvent<AnfrageVorauswahl>("qx-ba-anfrage", { detail: { modell } }));
  document.getElementById(BA_ANKER.anfrage)?.scrollIntoView();
}

export default function Modelle() {
  const [wahl, setWahl] = useState<ModellId>("professional");
  const gewaehlt = BA_MODELLE.liste.find((m) => m.id === wahl)!;

  return (
    <section id={BA_ANKER.modelle} data-dunkel aria-labelledby="ba-modelle-titel" className="on-dark relative">
      <div className={`${container} pb-24 lg:pb-36`}>
        <h2 id="ba-modelle-titel" className="gross-titel max-w-[58rem]">
          {BA_MODELLE.titel}
        </h2>
        <p className="mt-6 max-w-[40rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.2rem]">{BA_MODELLE.text}</p>

        {/* Am Computer: eine Tabelle */}
        <div className="ba-vergleich mt-14 hidden lg:block">
          <table>
            <caption className="sr-only">{BA_MODELLE.vergleichTitel}</caption>
            <thead>
              <tr>
                <td />
                {BA_MODELLE.liste.map((m) => (
                  <th key={m.id} scope="col" className={m.id === "professional" ? "ist-mitte" : undefined}>
                    <span className="ba-modellname">{m.name}</span>
                    <span className="ba-modellfuer">{m.fuer}</span>
                    <span className="ba-modellpreis">{BA_MODELLE.preis}</span>
                    <button type="button" onClick={() => anfragen(m.kurz)} className={m.id === "professional" ? "ba-knopf btn-fx" : "glas-knopf"}>
                      {BA_MODELLE.knopf}
                      <span className="sr-only"> für {m.name}</span>
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {BA_MODELLE.zeilen.map((z) => (
                <tr key={z.was}>
                  <th scope="row">{z.was}</th>
                  {BA_MODELLE.liste.map((m) => (
                    <td key={m.id} className={m.id === "professional" ? "ist-mitte" : undefined}>
                      <Zelle wert={z[m.id]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Am Handy: Modell wählen, Umfang als Liste */}
        <div className="mt-10 lg:hidden">
          <div role="group" aria-label="Modell wählen" className="ba-reiter">
            {BA_MODELLE.liste.map((m) => (
              <button key={m.id} type="button" aria-pressed={wahl === m.id} onClick={() => setWahl(m.id)}>
                <span>{m.kurz}</span>
              </button>
            ))}
          </div>
          <div className="ba-glas mt-4 p-5" aria-live="polite">
            <h3 className="text-[1.5rem] font-semibold leading-tight tracking-[-0.02em] text-white">{gewaehlt.name}</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-mist">{gewaehlt.fuer}</p>
            <p className="mt-3 text-[16px] font-semibold text-signal">{BA_MODELLE.preis}</p>
            <ul className="mt-4 border-t border-white/20">
              {BA_MODELLE.zeilen.map((z) => {
                const wert = z[wahl];
                return (
                  <li key={z.was} className={`grid grid-cols-[1.6rem_minmax(0,1fr)] gap-x-2 border-b border-white/12 py-3 text-[16px] leading-snug ${wert === false ? "text-dim" : "text-white"}`}>
                    <span className="mt-0.5">
                      <Zelle wert={wert === false ? false : true} />
                    </span>
                    <span>
                      {z.was}
                      {typeof wert === "string" && <span className="block text-[14.5px] text-signal">{wert}</span>}
                    </span>
                  </li>
                );
              })}
            </ul>
            <button type="button" onClick={() => anfragen(gewaehlt.kurz)} className="ba-knopf btn-fx mt-6 w-full">
              {BA_MODELLE.knopf}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
