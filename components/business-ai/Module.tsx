"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { container } from "../ui";
import ModulBild from "./ModulBild";
import { BA_ANKER, BA_MODULE } from "@/lib/business-ai";

/**
 * Die acht Module. Am Computer bleibt links eine Scheibe stehen und zeigt die Vorschau des Moduls,
 * das rechts gerade in der Bildmitte steht; am Handy sitzt jede Vorschau über ihrem Text.
 * Aufbau und Klassen wie „Leistungen“ der Startseite (start.css), nur mit gebauten Ansichten statt
 * Aufnahmen.
 */
export default function Module() {
  const liste = useRef<HTMLOListElement>(null);
  const [aktiv, setAktiv] = useState(0);

  useEffect(() => {
    const kapitel = [...(liste.current?.children ?? [])];
    const io = new IntersectionObserver(
      (eintraege) =>
        eintraege.forEach((e) => {
          if (e.isIntersecting) setAktiv(kapitel.indexOf(e.target));
        }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    kapitel.forEach((k) => io.observe(k));
    return () => io.disconnect();
  }, []);

  const bausteine = BA_MODULE.liste;

  return (
    <section id={BA_ANKER.loesung} data-dunkel aria-labelledby="ba-module-titel" className="on-dark relative">
      <div className={`${container} relative pt-20 lg:pt-28`}>
        <h2 id="ba-module-titel" className="gross-titel max-w-[56rem]">
          {BA_MODULE.titel}
        </h2>
        <p className="mt-6 max-w-[40rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.2rem]">{BA_MODULE.text}</p>

        <div className="mt-14 lg:mt-0 lg:grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-x-[clamp(2.5rem,4.5vw,4.5rem)]">
          {/* Am Computer: eine Scheibe, die stehen bleibt */}
          <div className="relative z-[1] hidden lg:block">
            <div className="leistung-buehne">
              <div className="scheibe">
                <div className="ba-rahmen">
                  {bausteine.map((m, i) => (
                    <div key={m.id} className={`leistung-bild ${i === aktiv ? "ist-da" : i < aktiv ? "ist-weg" : ""}`}>
                      <ModulBild id={m.id} />
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-5 flex items-center justify-between gap-4 text-[14.5px] text-haze" aria-hidden>
                <span>
                  {bausteine[aktiv].titel}: {BA_MODULE.hinweis}
                </span>
                <span className="tnum">
                  {aktiv + 1} von {bausteine.length}
                </span>
              </p>
            </div>
          </div>

          <div data-licht className="licht leistung-licht">
            <span aria-hidden className="licht-linie max-lg:hidden" />
            <ol ref={liste} className="grid gap-20 lg:gap-0">
              {bausteine.map((m, i) => (
                <li key={m.id} className={`leistung ba-modul ${i === aktiv ? "ist-aktiv" : ""}`}>
                  <div className="mb-7 lg:hidden">
                    <div className="scheibe">
                      <div className="ba-rahmen">
                        <ModulBild id={m.id} />
                      </div>
                    </div>
                    <p className="mt-3 text-[14px] leading-snug text-haze">{BA_MODULE.hinweis}</p>
                  </div>
                  <h3 className="zeilen-titel">{m.titel}</h3>
                  <p className="mt-4 max-w-[28rem] text-[17px] leading-relaxed text-mist lg:text-[18px]">{m.text}</p>
                  <p className="mt-5 max-w-[28rem] border-l-2 border-signal pl-4 text-[17px] font-semibold leading-snug text-white">
                    <span className="block text-[14.5px] font-normal text-haze">{BA_MODULE.nutzen}</span>
                    {m.nutzen}
                  </p>
                  {m.mehr && (
                    <p className="mt-5 text-[16px] font-semibold">
                      <Link href={m.mehr.href} className="glas-link">
                        {m.mehr.label}
                      </Link>
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
