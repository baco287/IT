/**
 * Kleines Bild zum Konzept „Von Zettel zu System“ für Seitenköpfe: links ein Notizzettel in
 * Handschrift, darunter rechts dieselbe Sache als erledigte Zeile im System. Beim Laden tippt
 * sich die Zeile einmal ein (nur mit erlaubter Bewegung, reines CSS). Ohne Bewegung steht beides da.
 * Zettel oben links, Zeile unten rechts. Bei langen Texten (Seiten des SEO-Piloten) wächst das Bild
 * in die Höhe, statt dass die Zeile die Handschrift verdeckt.
 */
export type NoteToRowData = { hand: string; row: string; status: string };

export default function NoteToRow({ hand, row, status }: NoteToRowData) {
  return (
    <figure className="relative mx-auto grid min-h-[14.5rem] w-full max-w-[30rem] content-between py-2.5 sm:min-h-[16rem] lg:mt-2">
      <div className="ml-[2%] w-[58%] [--tilt:-5deg] sm:w-[52%]">
        <p className="note relative px-5 py-4 text-[clamp(1.4rem,3.4vw,2.2rem)] [rotate:var(--tilt)]">
          {hand}
        </p>
      </div>
      <div className="note-row relative w-[78%] justify-self-end rounded-[12px] border border-rule bg-white p-4 shadow-[0_24px_48px_-24px_rgba(10,18,32,0.45)] sm:w-[70%]">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">Im System</p>
        <div className="mt-2 flex items-center justify-between gap-3 border-t border-rule pt-2.5">
          <span className="note-row-text min-w-0 text-[15.5px] font-semibold leading-snug text-ink">{row}</span>
          <span className="note-row-badge flex-none rounded-[5px] bg-[#e7f6ef] px-2 py-0.5 text-[12.5px] font-semibold text-[#0b6b4f]">
            {status}
          </span>
        </div>
      </div>
      <figcaption className="sr-only">
        Beispiel: Aus dem Zettel „{hand}“ wird im System „{row}“, Stand {status}.
      </figcaption>
    </figure>
  );
}
