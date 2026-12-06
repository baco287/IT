import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { btnGhostLight, btnSolid, container, textLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  robots: { index: false },
};

/* 404 im Konzept „Von Zettel zu System“: ein leeres Schaufenster, an dem nur ein Zettel hängt */
export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="relative isolate overflow-hidden bg-white outline-none">
        <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-[24%] bg-fog lg:block" aria-hidden />
        <div className={`${container} grid items-end gap-x-16 gap-y-12 pb-20 pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:pb-28 lg:pt-24`}>
          <div>
            <h1 className="text-[clamp(2.6rem,9vw,5.2rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-ink [font-variation-settings:'wdth'_108]">
              Hier hängt nur ein Zettel.
            </h1>
            <p className="mt-6 max-w-xl text-[1.15rem] leading-relaxed text-muted">
              Diese Seite gibt es nicht oder nicht mehr. Der Link ist veraltet oder enthält einen
              Tippfehler. Hier geht es weiter:
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/" className={btnSolid}>
                Zur Startseite
              </Link>
              <Link href="/leistungen" className={btnGhostLight}>
                Leistungen ansehen
              </Link>
            </div>
            <p className="mt-6 text-[16px] text-muted">
              Oder direkt fragen:{" "}
              <Link href="/kontakt" className={textLink}>
                Kontakt aufnehmen
              </Link>
            </p>
          </div>

          {/* Leeres Fenster mit Zettel */}
          <div className="mx-auto w-full max-w-[22rem]" aria-hidden>
            <div className="grid h-11 place-items-center rounded-t-[8px] bg-night-2 text-[11px] font-extrabold tracking-[0.16em] text-white [font-variation-settings:'wdth'_125]">
              SEITE NICHT GEFUNDEN
            </div>
            <div className="rounded-b-[4px] bg-night-3 p-[9px]">
              <div className="relative grid h-[19rem] place-items-center bg-gradient-to-b from-[#1b2739] to-[#121c2c]">
                <p className="note note-sway relative w-[62%] px-5 py-4 text-[2rem] [--tilt:-4deg] [rotate:var(--tilt)]">
                  Bin gleich zurück! Oder auch nicht.
                </p>
              </div>
            </div>
            <div className="-mx-1.5 h-2.5 rounded-[2px] bg-[#2b3d58]" />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
