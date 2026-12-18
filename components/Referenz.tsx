import Link from "next/link";
import bild from "@/public/images/referenz-reifencenter.webp";
import BrowserFrame from "./BrowserFrame";
import { btnSolid, container, h2Class, leadClass, textLink } from "./ui";

/* Echte Referenz: Website für die Reifencenter Bremen GmbH, seit 27.11.2026 online.
   Dort steht im Footer umgekehrt „Website von QonteX“. Nur Tatsachen nennen, die auf
   der Live-Seite zu sehen sind (Online-Terminbuchung seit 08.12.2026 auf /termin). */

const URL = "https://www.reifencenterbremen.de/";

const PUNKTE = [
  {
    title: "Im Stil der Marke",
    text: "Rot, Schwarz und Silber, breite kursive Schrift und schräge Flächen.",
  },
  {
    title: "Preise mit Preisrechner",
    text: "Die ganze Preisliste online, dazu ein Rechner für die Reifenmontage inklusive Wuchten.",
  },
  {
    title: "Zwei Standorte, ein Weg zum Termin",
    text: "Überseestadt und Gröpelingen mit Zeiten und Kontakt. Kunden buchen ihren Termin online selbst, er steht sofort im Kalender der Werkstatt.",
  },
  {
    title: "Fürs Handy gebaut",
    text: "„Anrufen“ und „Termin“ bleiben auf dem Smartphone immer unten im Daumenbereich.",
  },
];

export default function Referenz({ tone = "white" }: { tone?: "white" | "fog" }) {
  return (
    <section
      id="referenz"
      aria-labelledby="referenz-heading"
      className={tone === "fog" ? "bg-fog" : "bg-white"}
    >
      <div className={`${container} py-20 lg:py-28`}>
        <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 id="referenz-heading" className={h2Class}>
              Gebaut von QonteX: die Website des Reifencenters Bremen
            </h2>
            <p className={`mt-5 ${leadClass} text-muted`}>
              Für die Reifencenter Bremen GmbH haben wir die neue Website entworfen und programmiert.
              Seit November 2026 ist sie online.
            </p>

            <ul className="mt-10 border-t border-ink/80">
              {PUNKTE.map((p) => (
                <li key={p.title} className="border-b border-rule py-4">
                  <h3 className="text-[1.1rem] leading-snug">{p.title}</h3>
                  <p className="mt-1 text-[16px] leading-relaxed text-muted">{p.text}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <a href={URL} target="_blank" rel="noopener" className={btnSolid}>
                reifencenterbremen.de ansehen
                <span className="sr-only"> (öffnet in neuem Tab)</span>
              </a>
              <Link href="/referenzen/hairvenly/" className={`inline-flex min-h-11 items-center text-[16px] ${textLink}`}>
                Weitere Referenz: Hairvenly
              </Link>
            </div>
          </div>

          {/* Bildschirmfoto der Live-Seite, am Desktop beim Scrollen mitlaufend */}
          <BrowserFrame src={bild} address="reifencenterbremen.de" href={URL} className="lg:sticky lg:top-28 lg:mt-2" />
        </div>
      </div>
    </section>
  );
}
