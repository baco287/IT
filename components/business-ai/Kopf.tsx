import Link from "next/link";
import { container } from "../ui";
import Systemkarte from "./Systemkarte";
import { BA_ANKER, BA_KOPF } from "@/lib/business-ai";

/**
 * Anfang der Seite /business-ai/: links, was das Produkt ist, rechts die Systemkarte, auf der
 * Anfragen als Lichtpunkte durch die Module laufen. Die Überschrift hat feste Zeilen, damit sie
 * beim Laden der Schrift nicht umspringt (business-ai.css, „ba-br“).
 */
export default function Kopf() {
  return (
    <section
      data-dunkel
      aria-labelledby="ba-kopf-titel"
      className="ba-kopf on-dark relative isolate -mt-[73px] overflow-x-clip pt-[73px] text-white"
    >
      <div className={container}>
        <nav aria-label="Pfadnavigation" className="pt-3 text-[14px] text-haze">
          <ol className="flex flex-wrap items-center gap-x-2">
            <li>
              <Link href="/" className="ba-krume">
                Startseite
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden className="text-white/25">
                /
              </span>
              <span aria-current="page" className="font-medium text-white">
                Business AI
              </span>
            </li>
          </ol>
        </nav>

        <div className="grid items-center gap-x-14 gap-y-12 pb-16 pt-6 lg:min-h-[min(calc(100svh-120px),54rem)] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:pb-20 lg:pt-4">
          <div className="kopf-ein">
            <p className="ba-kennung">{BA_KOPF.kennung}</p>
            <h1 id="ba-kopf-titel" className="ba-titel mt-5">
              Dein <br />
              Unternehmen. <br />
              Auf Autopilot.
            </h1>
            <p className="mt-6 max-w-[33rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.16rem]">{BA_KOPF.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={`#${BA_ANKER.anfrage}`} className="ba-knopf btn-fx w-full sm:w-auto">
                {BA_KOPF.knopf}
              </a>
              <a href={`#${BA_ANKER.loesung}`} className="glas-knopf ba-hoch w-full px-7 text-[16.5px] font-semibold sm:w-auto">
                {BA_KOPF.zweiter}
              </a>
            </div>
            <p className="mt-6 max-w-[30rem] text-[15px] leading-snug text-haze">{BA_KOPF.hinweis}</p>
          </div>

          <Systemkarte />
        </div>
      </div>
    </section>
  );
}
