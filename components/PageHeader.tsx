import Link from "next/link";
import type { ReactNode } from "react";
import { container, keepDash } from "./ui";
import NoteToRow, { type NoteToRowData } from "./NoteToRow";

export type Crumb = { href?: string; label: string };

function Crumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Pfadnavigation" className="kopf-pfad mb-8 text-[14px] text-muted lg:mb-10">
      <ol className="flex flex-wrap items-center gap-x-2">
        <li>
          <Link href="/" className="inline-flex min-h-11 items-center bg-[linear-gradient(#f6e58d,#f6e58d)] bg-[length:100%_0%] bg-[position:0_72%] bg-no-repeat transition-[color,background-size] duration-300 hover:bg-[length:100%_40%] hover:text-ink">
            Startseite
          </Link>
        </li>
        {crumbs.map((c) => (
          <li key={c.label} className="flex items-center gap-2">
            <span aria-hidden className="text-rule">
              /
            </span>
            {c.href ? (
              <Link href={c.href} className="inline-flex min-h-11 items-center bg-[linear-gradient(#f6e58d,#f6e58d)] bg-[length:100%_0%] bg-[position:0_72%] bg-no-repeat transition-[color,background-size] duration-300 hover:bg-[length:100%_40%] hover:text-ink">
                {c.label}
              </Link>
            ) : (
              <span className="font-medium text-ink" aria-current="page">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Seitenkopf aller Unterseiten: hell wie der Kopf der Startseite (Papier, Konzept „Von Zettel zu
 * System“). Rechts entweder ein eigenes `aside` (z. B. Anwendungsbeispiel als dunkle Systemfläche)
 * oder ein `note`: Zettel, der zur erledigten Zeile wird. Ohne beides einspaltig.
 * `kopf-titel`, `kopf-pfad` und `kopf-text` geben Überschrift, Pfadzeile und Einleitung eigene
 * Ersatzschriften, damit sie vor und nach dem Laden von Archivo gleich umbrechen und der Kopf nicht
 * springt (app/globals.css, docs/SEITENKOPF-SCHRIFT.md). Die Klassen nicht entfernen.
 */
export default function PageHeader({
  title,
  intro,
  crumbs,
  aside,
  note,
  children,
}: {
  title: string;
  intro?: string;
  crumbs?: Crumb[];
  aside?: ReactNode;
  note?: NoteToRowData;
  children?: ReactNode;
}) {
  const side = aside ?? (note ? <NoteToRow {...note} /> : null);
  /* „Prozessautomatisierung:“ passt in der großen Schrift nicht in die halbe Breite und bräche sonst mitten im Wort um */
  const langesWort = side && title.split(/[\s-]+/).some((wort) => wort.length > 20);
  return (
    <section className="relative isolate overflow-hidden border-b border-rule bg-white">
      <div className={`${container} pb-16 pt-6 lg:pb-24 lg:pt-8`}>
        {crumbs && <Crumbs crumbs={crumbs} />}
        <div className={side ? "grid items-start gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" : ""}>
          <div className={side ? "" : "max-w-[50rem]"}>
            <h1
              className={`kopf-titel font-extrabold leading-[0.98] tracking-[-0.035em] text-ink [font-variation-settings:'wdth'_108] ${
                langesWort
                  ? "hyphens-auto text-[clamp(1.8rem,7vw,2.3rem)] sm:text-[2.6rem] xl:text-[2.7rem]"
                  : title.length > 52
                  ? "text-[clamp(2rem,7.6vw,2.5rem)] sm:text-[2.8rem] lg:text-[3rem]"
                  : "text-[clamp(2.2rem,8.4vw,2.8rem)] sm:text-[3.3rem] lg:text-[3.6rem]"
              }`}
            >
              {keepDash(title)}
            </h1>
            {intro && <p className="kopf-text mt-6 max-w-[38rem] text-[1.125rem] leading-[1.65] text-muted sm:text-[1.2rem]">{intro}</p>}
            {children}
          </div>
          {side && <div className="min-w-0">{side}</div>}
        </div>
      </div>
    </section>
  );
}
