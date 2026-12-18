import Link from "next/link";
import { rowLink } from "./ui";
import { seitenPfad, type Seite } from "@/lib/seiten";

const datum = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });

/** Große, ganz anklickbare Zeilen: Titel, Datum, worum es geht. Für Übersicht und Bereiche des Ratgebers. */
export default function BeitragZeilen({ seiten, ebene: Titel = "h3", schmal = false, mitDatum = false }: {
  seiten: Seite[];
  ebene?: "h2" | "h3";
  /** Titel und Text untereinander (neben einer Bereichsspalte) */
  schmal?: boolean;
  mitDatum?: boolean;
}) {
  return (
    <ul className="border-t border-ink/80">
      {seiten.map((s) => (
        <li key={s.slug} className="border-b border-rule">
          <div
            className={`relative -mx-4 grid gap-x-12 gap-y-3 rounded-[18px] px-4 py-7 transition-colors hover:bg-fog ${schmal ? "" : "lg:grid-cols-2 lg:py-9"}`}
          >
            <div>
              <Titel className={schmal ? "text-[1.35rem] leading-[1.2] sm:text-[1.5rem]" : "text-[1.5rem] leading-[1.15] sm:text-[1.75rem]"}>
                <Link href={seitenPfad(s).replace(/\/$/, "")} className={`group/link ${rowLink}`}>
                  <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1.5 motion-reduce:transition-none">
                    {s.titel}
                  </span>
                </Link>
              </Titel>
              {mitDatum && !schmal && <p className="tnum mt-2 text-[14.5px] text-muted">{datum(s.aktualisiert ?? s.veroeffentlicht)}</p>}
            </div>
            <p className="max-w-[36rem] text-[16.5px] leading-relaxed text-muted">{s.einleitung}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
