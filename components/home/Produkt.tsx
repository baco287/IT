import Link from "next/link";
import { container } from "../ui";
import Systemkarte from "../business-ai/Systemkarte";
import { BA_ANKER, BA_PFAD } from "@/lib/business-ai";
import "@/app/business-ai/gemeinsam.css";

/**
 * Das eigene Produkt auf der Startseite: QonteX Business AI, gleich nach dem Motto. Links, was es
 * ist, rechts dieselbe Systemkarte wie auf der Produktseite (zum Antippen). Hier in der Sie-Form
 * wie die übrige Startseite; die Produktseite /business-ai/ duzt.
 */
const PUNKTE = [
  "Nimmt Anrufe an, auch nach Feierabend",
  "Antwortet auf WhatsApp in Sekunden",
  "Trägt Termine selbst in Ihren Kalender ein",
  "Zeigt jede Anfrage in einem Dashboard",
];

export default function Produkt() {
  return (
    <section data-dunkel aria-labelledby="produkt-heading" className="ba ba-start on-dark relative isolate overflow-x-clip">
      <div className={`${container} grid gap-x-16 gap-y-12 py-20 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:items-center lg:py-32`}>
        <div>
          <p className="ba-kennung">Neu: QonteX Business AI</p>
          <h2 id="produkt-heading" className="gross-titel mt-6">
            Ihr Betrieb auf Autopilot.
          </h2>
          <p className="mt-6 max-w-[34rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.2rem]">
            Website, Sichtbarkeit bei Google, Kalender, WhatsApp-Agent und Telefonassistent als ein System. Eine Anfrage
            kommt an, wird beantwortet, und der Termin steht im Kalender.
          </p>
          <ul className="mt-7 max-w-[34rem] border-t border-white/20">
            {PUNKTE.map((p) => (
              <li key={p} className="border-b border-white/12 py-3 text-[17px] font-medium leading-snug text-white">
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href={BA_PFAD} className="ba-knopf btn-fx w-full sm:w-auto">
              Business AI ansehen
            </Link>
            <Link href={`${BA_PFAD}/#${BA_ANKER.demo}`} className="glas-knopf ba-hoch w-full px-7 text-[16.5px] font-semibold sm:w-auto">
              Simulation ausprobieren
            </Link>
          </div>
        </div>
        <Systemkarte sie />
      </div>
    </section>
  );
}
