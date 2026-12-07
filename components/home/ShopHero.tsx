"use client";

import { useEffect, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { btnSolidLg, textLink } from "../ui";
import { CTA_LABEL } from "@/lib/company";
/* Handy-Ansichten der Kundenseiten: passen ins hohe Schaufenster, Logo und Kopf bleiben erkennbar
   (aufgenommen am 06.12.2026, Cookie-Hinweise abgelehnt, schwebende Chat-Knöpfe ausgeblendet) */
import reifencenter from "@/public/images/referenzen/fenster-reifencenter.webp";
import hairvenly from "@/public/images/referenzen/fenster-hairvenly.webp";
import greenfix from "@/public/images/referenzen/fenster-greenfix.webp";
import kfz from "@/public/images/referenzen/fenster-kfz-zulassungsprofis.webp";

/**
 * Seitenkopf der Startseite, Konzept „Von Zettel / Excel zum System“ (DESIGN.md, Motto seit 07.12.2026):
 * eine Ladenzeile. Das erste Fenster ist „Ihr Betrieb heute“ voller Notizzettel, daneben die
 * echten Websites von Kunden. Beim Scrollen wird ein Zettel nach dem anderen abgetippt und als
 * erledigte Zeile einsortiert, bis das Fenster hell wird. Eine Treiber-Variable (Scroll-
 * Fortschritt) steuert alles. Ohne JavaScript oder mit „Bewegung reduzieren“ stehen Zettel und
 * fertige Liste gleichzeitig da.
 */

const NOTES = [
  { hand: "Termine nur per Telefon!", row: "Online-Termine", status: "läuft", paper: false },
  { hand: "Frau Yilmaz anrufen!!", row: "Rückruf Yilmaz", status: "erledigt", paper: true },
  { hand: "Angebot Müller??", row: "Angebot Müller", status: "versendet", paper: true, sheet: true },
  { hand: "WhatsApp antworten!", row: "WhatsApp", status: "beantwortet", paper: false },
];

/* Lage der Zettel im Fenster (Neigung sitzt auf dem inneren Element). Abgearbeitet wird von
   unten nach oben, damit die Liste unten Platz findet: Reihenfolge ORDER. */
const ORDER = [2, 3, 0, 1];
const NOTE_POS = [
  "left-[4%] top-[5%] [--tilt:-6deg]",
  "right-[3%] top-[12%] [--tilt:5deg]",
  "left-[4%] top-[37%] [--tilt:3deg]",
  "right-[4%] top-[63%] [--tilt:-4deg]",
];

type Shop = { name: string; sign: string; what: string; href: string; image: StaticImageData };

const SHOPS: Shop[] = [
  { name: "Reifencenter Bremen", sign: "REIFENCENTER BREMEN", what: "Website und automatisiertes Kalendersystem", href: "/referenzen/#reifencenter", image: reifencenter },
  { name: "Hairvenly", sign: "HAIRVENLY", what: "Website mit Online-Shop", href: "/referenzen/hairvenly/", image: hairvenly },
  { name: "Greenfix Service", sign: "GREENFIX SERVICE", what: "Website für iPhone-Reparatur", href: "/referenzen/#greenfix", image: greenfix },
  { name: "KFZ-Zulassungsprofis", sign: "KFZ-ZULASSUNGSPROFIS", what: "Website und Automatisierung", href: "/referenzen/#kfz-zulassungsprofis", image: kfz },
];

const sign =
  "relative grid h-11 place-items-center overflow-hidden rounded-t-[8px] bg-night-2 px-2 text-[11px] font-extrabold tracking-[0.16em] text-white [font-variation-settings:'wdth'_125] whitespace-nowrap";
const frame = "relative rounded-b-[4px] bg-night-3 p-[9px]";
const glass = "shop-glass relative h-[clamp(13rem,30vh,17rem)] overflow-hidden rounded-[2px] bg-white";
const sill = "-mx-1.5 h-2.5 rounded-[2px] bg-[#2b3d58]";

export default function ShopHero() {
  const root = useRef<HTMLElement>(null);
  const today = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const section = root.current;
    const win = today.current;
    if (!section || !win) return;
    let revert = () => {};
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const q = gsap.utils.selector(win);
      const mm = gsap.matchMedia();

      const build = (pin: boolean) => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        const notes = q("[data-note]");
        tl.fromTo(q("[data-card]"), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.3);
        ORDER.forEach((n, i) => {
          const note = notes[n];
          tl.to(note, { y: -10, duration: 0.25 }, i)
            .to(note, { y: 70, x: i % 2 ? -24 : 24, scale: 0.5, autoAlpha: 0, duration: 0.5, ease: "power2.in" }, i + 0.25)
            .fromTo(q("[data-rowbox]")[i], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, i + 0.42)
            .fromTo(q("[data-row]")[i], { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.45, ease: "steps(16)" }, i + 0.45)
            .fromTo(q("[data-badge]")[i], { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: "back.out(2)" }, i + 0.85);
        });
        tl.to(q("[data-dark]"), { autoAlpha: 0, duration: 0.6, ease: "power1.inOut" }, 4.1)
          .to(q("[data-sign-now]"), { yPercent: -100, autoAlpha: 0, duration: 0.4 }, 4.2)
          .fromTo(q("[data-sign-later]"), { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.4 }, 4.2)
          .fromTo(q("[data-done]"), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 4.4)
          // Liste rückt unter die Überschrift „4 von 4 erledigt“, keine Lücke im Fenster
          .to(
            q("[data-card]"),
            {
              y: () => {
                const card = q("[data-card]")[0] as HTMLElement;
                const done = q("[data-done]")[0] as HTMLElement;
                return done.offsetTop + done.offsetHeight + 10 - card.offsetTop;
              },
              duration: 0.5,
            },
            4.3,
          );

        ScrollTrigger.create(
          pin
            ? { trigger: section, start: "top top+=72", end: "+=1000", pin: true, scrub: 0.6, animation: tl, invalidateOnRefresh: true }
            : { trigger: win, start: "top 45%", end: "+=700", scrub: 0.6, animation: tl, invalidateOnRefresh: true },
        );
      };

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (min-height: 640px)", () => build(true));
      mm.add("(prefers-reduced-motion: no-preference) and (not ((min-width: 1024px) and (min-height: 640px)))", () => build(false));
      revert = () => mm.revert();
    })();

    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="hero-heading"
      className="relative isolate flex flex-col overflow-hidden bg-white lg:[@media(min-height:640px)]:min-h-[calc(100svh-72px)]"
    >
      {/* Bürgersteig */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[42%] bg-fog" aria-hidden />

      <div className="mx-auto flex w-full max-w-[78rem] flex-1 flex-col justify-between px-5 pt-7 sm:px-8 sm:pt-10 lg:pt-12">
        <div className="grid items-end gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <h1
            id="hero-heading"
            className="text-[clamp(3.1rem,min(7.4vw,10.5vh),7rem)] font-extrabold leading-[0.9] tracking-[-0.045em] text-ink [font-variation-settings:'wdth'_108]"
          >
            Von Zettel / Excel zum System.
          </h1>
          <div className="lg:pb-2">
            <p className="max-w-[30rem] text-[1.05rem] leading-[1.55] text-muted sm:text-[1.15rem] sm:leading-[1.6]">
              Rückrufe auf Zetteln, Angebote in Excel, Anfragen in drei Postfächern. Wir machen
              daraus Websites, Online-Shops und Abläufe, die von selbst laufen. Vier Betriebe haben
              den Schritt schon gemacht.
            </p>
            <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
              <Link href="/kontakt" className={`${btnSolidLg} w-full sm:w-auto`}>
                {CTA_LABEL}
              </Link>
              <Link href="/referenzen" className={`hidden min-h-11 items-center text-[16.5px] sm:inline-flex ${textLink}`}>
                Referenzen ansehen
              </Link>
            </div>
          </div>
        </div>

        {/* Ladenzeile: am Desktop nebeneinander, am Handy zum Wischen */}
        <ul
          aria-label="Ihr Betrieb und vier Betriebe, für die wir Websites gebaut haben"
          className="-mx-5 mt-7 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-10 sm:scroll-pl-8 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-10 lg:gap-[22px] lg:overflow-visible lg:px-0 lg:pb-12"
        >
          {/* Ihr Betrieb heute */}
          <li ref={today} className="w-[68%] flex-none snap-start sm:w-[40%] lg:w-auto lg:flex-1">
            <div className={sign} aria-hidden>
              <span data-sign-now className="hero-now">IHR BETRIEB HEUTE</span>
              <span data-sign-later className="hero-later absolute inset-0 grid place-items-center text-signal">
                IHR BETRIEB MORGEN
              </span>
            </div>
            <div className={frame}>
              <div className={glass}>
                <p className="sr-only">
                  Beispiel: Drei Notizzettel und eine Excel-Liste werden zu erledigten Aufgaben im System.
                </p>
                <div aria-hidden>
                  {/* Fertig-Zustand oben im hellen Fenster */}
                  <div data-done className="hero-later absolute inset-x-3 top-3 z-30">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">Heute</p>
                    <p className="mt-0.5 text-[1.05rem] font-bold leading-tight text-ink [font-variation-settings:'wdth'_108]">
                      4 von 4 erledigt
                    </p>
                  </div>
                  {/* Dunkle Scheibe, solange es Zettel gibt */}
                  <div data-dark className="hero-dark absolute inset-0 z-10 bg-gradient-to-b from-[#1b2739] to-[#121c2c]" />
                  {NOTES.map((n, i) => (
                    <div key={n.hand} data-note className={`hero-note absolute ${n.sheet ? "z-[21] w-[62%]" : "z-20 w-[47%]"} ${NOTE_POS[i]}`}>
                      {n.sheet ? (
                        /* Statt Zettel: eine Excel-Liste, in der das Angebot untergeht */
                        <div className="sheet relative [rotate:var(--tilt)]">
                          <p className="sheet-file">angebote_v3_FINAL.xlsx</p>
                          <div className="sheet-grid">
                            <span className="sheet-head" />
                            <span className="sheet-head">A</span>
                            <span className="sheet-head">B</span>
                            <span className="sheet-head">1</span>
                            <span>Kaya</span>
                            <span>ok</span>
                            <span className="sheet-head">2</span>
                            <span>Müller</span>
                            <span className="sheet-hot">Angebot??</span>
                          </div>
                        </div>
                      ) : (
                        <div
                          className={`note relative min-h-[4.6rem] px-2.5 py-2 text-[clamp(1rem,1.25vw,1.18rem)] [rotate:var(--tilt)] ${
                            n.paper ? "is-paper" : ""
                          } ${i === 0 ? "note-sway" : ""}`}
                        >
                          {n.hand}
                        </div>
                      )}
                    </div>
                  ))}
                  {/* System: die Zettel als erledigte Zeilen */}
                  <div
                    data-card
                    className="hero-card absolute inset-x-2 bottom-2 z-30 rounded-[6px] border border-rule bg-white px-2.5 py-1.5 shadow-[0_8px_20px_-12px_rgba(10,18,32,0.5)]"
                  >
                    {ORDER.map((idx) => NOTES[idx]).map((n) => (
                      <div
                        key={n.row}
                        data-rowbox
                        className="hero-rowbox flex items-center justify-between gap-2 border-b border-rule py-[5px] last:border-b-0"
                      >
                        <span data-row className="hero-row truncate text-[12px] font-semibold text-ink">
                          {n.row}
                        </span>
                        <span
                          data-badge
                          className="hero-badge flex-none rounded-[4px] bg-[#e7f6ef] px-1.5 py-0.5 text-[10.5px] font-semibold text-[#0b6b4f]"
                        >
                          {n.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className={sill} aria-hidden />
            <p className="mt-3 text-[14px] leading-snug text-muted">
              <span className="block text-[15px] font-semibold text-ink">Ihr Betrieb</span>
              Zettel raus, System rein
            </p>
          </li>

          {SHOPS.map((s) => (
            <li key={s.name} className="w-[68%] flex-none snap-start sm:w-[40%] lg:w-auto lg:flex-1">
              <Link href={s.href} className="group block rounded-[8px] transition-transform duration-500 [transition-timing-function:var(--ease-out-quart)] hover:-translate-y-1.5 motion-reduce:transition-none">
                <div className={sign} aria-hidden>
                  {s.sign}
                </div>
                <div className={`${frame} transition-shadow duration-500 group-hover:shadow-[0_24px_50px_-24px_rgba(10,18,32,0.7)]`}>
                  <div className={glass}>
                    <Image
                      src={s.image}
                      alt=""
                      sizes="(min-width: 1024px) 230px, 68vw"
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className={sill} aria-hidden />
                <p className="mt-3 text-[14px] leading-snug text-muted">
                  <span className="block text-[15px] font-semibold text-ink underline decoration-transparent decoration-2 underline-offset-4 transition-[text-decoration-color] duration-300 group-hover:decoration-signal-ink">
                    {s.name}
                  </span>
                  {s.what}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
