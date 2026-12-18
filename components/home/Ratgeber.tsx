import Link from "next/link";
import { container } from "../ui";
import { alleSeiten, seitenPfad } from "@/lib/seiten";

/** Die drei neuesten Beiträge aus dem Ratgeber, als große Zeilen im Licht der Startseite. */
export default function Ratgeber() {
  const beitraege = alleSeiten()
    .filter((s) => s.art === "ratgeber")
    .slice(0, 3);
  if (beitraege.length === 0) return null;
  return (
    <section data-dunkel aria-labelledby="ratgeber-heading" className="on-dark relative">
      <div className={`${container} pb-24 lg:pb-40`}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 id="ratgeber-heading" className="gross-titel">
            Erst mal nachlesen
          </h2>
          <Link href="/ratgeber" className="glas-link text-[16px] font-semibold lg:mb-2">
            Zum Ratgeber
          </Link>
        </div>
        <div data-licht className="licht mit-linie mt-10 lg:mt-16">
          <span aria-hidden className="licht-linie" />
          <ul>
          {beitraege.map((s) => (
            <li key={s.slug} data-zeile className="licht-zeile border-b border-white/15">
              <Link
                href={seitenPfad(s).replace(/\/$/, "")}
                className="group grid gap-x-12 gap-y-2 py-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-baseline lg:py-9"
              >
                <h3 className="text-[clamp(1.3rem,5.6vw,1.5rem)] font-semibold leading-snug tracking-[-0.02em] text-white transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none lg:text-[clamp(1.6rem,2.3vw,2.15rem)]">
                  {s.titel}
                </h3>
                <p className="text-[17px] leading-relaxed text-mist">{s.einleitung}</p>
              </Link>
            </li>
          ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
