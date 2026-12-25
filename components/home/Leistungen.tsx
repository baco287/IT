"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { BASE_PATH } from "@/lib/company";
import { container } from "../ui";

/**
 * Was QonteX baut, gezeigt an laufender Software statt an Symbolbildern: rechts die Leistung,
 * links eine Glasscheibe mit der passenden Aufnahme, die stehen bleibt und das Bild wechselt.
 * Gezeigt werden nur erfundene Beispielfirmen, keine Kunden (Sezer, 18.12.2026).
 * Am Handy hat jede Leistung ihre eigene Aufnahme. Videos laden erst, wenn sie gebraucht werden.
 */
type Leistung = {
  titel: string;
  text: string;
  href: string;
  mehr: string;
  demo?: { href: string; label: string };
  video?: string;
  bild: string;
  /** Was zu sehen ist (steht unter der Aufnahme) */
  zeigt: string;
};

const LEISTUNGEN: Leistung[] = [
  {
    titel: "Websites und Online-Shops",
    text: "Schnell, gut zu finden und so gebaut, dass aus Besuchern Anfragen werden. Am Handy genauso wie am Computer.",
    href: "/leistungen/webentwicklung",
    mehr: "Zur Webentwicklung",
    video: "/videos/start/shop",
    bild: "/videos/start/shop-poster.webp",
    zeigt: "Online-Shop einer Beispielfirma",
  },
  {
    titel: "Online-Termine",
    text: "Ihre Kunden buchen selbst, auch nach Feierabend. Der Termin steht sofort in Ihrem Kalender.",
    href: "/loesungen/termin-buchungssysteme",
    mehr: "Zu Termin- und Buchungssystemen",
    demo: { href: "/demo", label: "Buchung ausprobieren" },
    video: "/videos/start/buchung",
    bild: "/videos/start/buchung-poster.webp",
    zeigt: "Tischreservierung in einem Beispiel-Restaurant",
  },
  {
    titel: "KI für WhatsApp und Telefon",
    text: "Ein Assistent beantwortet Fragen, nimmt Termine an und übergibt an Ihr Team, sobald es ein Mensch entscheiden muss.",
    href: "/leistungen/ki-entwicklung",
    mehr: "Zur KI-Entwicklung",
    demo: { href: "/live-demo/chatbot/", label: "Chatbot ausprobieren" },
    video: "/videos/ki-chatbot/posteingang",
    bild: "/videos/ki-chatbot/posteingang-poster.webp",
    zeigt: "KI-Chatbot für Instagram und WhatsApp, mit Beispieldaten",
  },
  {
    titel: "Automatisierung",
    text: "Was heute jemand abtippt, abgleicht oder nachträgt, erledigt das System. Ihre Programme tauschen die Daten direkt aus.",
    href: "/leistungen/prozessautomatisierung",
    mehr: "Zur Prozessautomatisierung",
    demo: { href: "/live-demo/packplatz/", label: "Packplatz ausprobieren" },
    video: "/videos/packplatz/packen",
    bild: "/videos/packplatz/packen-poster.webp",
    zeigt: "Packplatz mit Scanner und Shop-Anbindung, mit Beispieldaten",
  },
  {
    titel: "Eigene Software",
    text: "Wenn kein fertiges Programm passt, bauen wir Ihres: genau die Ansichten und Zahlen, die Sie im Alltag brauchen.",
    href: "/leistungen/softwareentwicklung",
    mehr: "Zur Softwareentwicklung",
    demo: { href: "/live-demo/liquiditaet/", label: "Finanz-Cockpit ausprobieren" },
    video: "/videos/finanz-cockpit/liquiditaet",
    bild: "/videos/finanz-cockpit/liquiditaet-poster.webp",
    zeigt: "Finanz-Cockpit mit Liquiditätsvorschau, mit Beispieldaten",
  },
];

const pfad = (s: string) => (s.startsWith("/videos") ? BASE_PATH + s : s);

function Aufnahme({ l, spielt }: { l: Leistung; spielt: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (spielt) v.play().catch(() => {});
    else v.pause();
  }, [spielt]);
  return l.video ? (
    <video ref={ref} poster={pfad(l.bild)} width={1440} height={900} muted loop playsInline preload="none" aria-hidden tabIndex={-1} className="aufnahme">
      <source src={pfad(`${l.video}.mp4`)} type="video/mp4" />
    </video>
  ) : (
    // eslint-disable-next-line @next/next/no-img-element -- statischer Export, Größe liegt fertig vor
    <img src={l.bild} alt="" width={1440} height={900} loading="lazy" decoding="async" className="aufnahme" />
  );
}

/** Ohne JavaScript steht statt der Aufnahme ihr erstes Bild */
function Standbild({ l }: { l: Leistung }) {
  return (
    <noscript>
      {/* eslint-disable-next-line @next/next/no-img-element -- wie oben */}
      <img src={pfad(l.bild)} alt="" width={1440} height={900} loading="lazy" className="aufnahme" />
    </noscript>
  );
}

export default function Leistungen() {
  const liste = useRef<HTMLOListElement>(null);
  const [aktiv, setAktiv] = useState(0);
  const [imBild, setImBild] = useState(false);
  /** null, bis feststeht, welche Fassung gebraucht wird und die Aufnahmen in der Nähe sind */
  const [gross, setGross] = useState<boolean | null>(null);
  const [nah, setNah] = useState(false);
  const [pause, setPause] = useState(false);
  const [ruhig, setRuhig] = useState(false);

  useEffect(() => {
    const breite = window.matchMedia("(min-width: 64rem)");
    const wenig = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pruefen = () => {
      setGross(breite.matches);
      setRuhig(wenig.matches);
    };
    pruefen();
    breite.addEventListener("change", pruefen);
    wenig.addEventListener("change", pruefen);

    const kapitel = [...(liste.current?.children ?? [])];
    const io = new IntersectionObserver(
      (eintraege) =>
        eintraege.forEach((e) => {
          if (e.isIntersecting) setAktiv(kapitel.indexOf(e.target));
        }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    kapitel.forEach((k) => io.observe(k));
    const da = new IntersectionObserver(([e]) => setImBild(e.isIntersecting));
    if (liste.current) da.observe(liste.current);
    const bald = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNah(true);
        bald.disconnect();
      },
      { rootMargin: "150% 0px" },
    );
    if (liste.current) bald.observe(liste.current);
    return () => {
      breite.removeEventListener("change", pruefen);
      wenig.removeEventListener("change", pruefen);
      io.disconnect();
      da.disconnect();
      bald.disconnect();
    };
  }, []);

  const laeuft = imBild && !pause && !ruhig;

  return (
    <section id="leistungen" data-dunkel aria-labelledby="leistungen-heading" className="on-dark relative">
      <div className={`${container} relative pt-24 lg:pt-40`}>
        <h2
          id="leistungen-heading"
          className="gross-titel max-w-[54rem]"
        >
          Sehen Sie selbst, was wir bauen.
        </h2>
        <p className="mt-6 max-w-[34rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.2rem]">
          Alles, was Sie hier sehen, haben wir gebaut, gezeigt an Beispielfirmen. Das meiste können
          Sie gleich selbst ausprobieren.
        </p>

        <div className="mt-14 lg:mt-0 lg:grid lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-x-[clamp(2.5rem,4.5vw,4.5rem)]">
          {/* Am Computer: eine Scheibe, die stehen bleibt */}
          <div className="relative z-[1] hidden lg:block">
            <div className="leistung-buehne">
              <div className="leistung-scheibe" style={{ "--n": aktiv } as React.CSSProperties}>
                <div className="scheibe">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-night">
                    {LEISTUNGEN.map((l, i) => (
                      <div key={l.titel} aria-hidden className={`leistung-bild ${i === aktiv ? "ist-da" : i < aktiv ? "ist-weg" : ""}`}>
                        {nah && gross && <Aufnahme l={l} spielt={laeuft && i === aktiv} />}
                        {i === 0 && <Standbild l={l} />}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between gap-4 text-[14.5px] text-haze">
                <p aria-hidden>{LEISTUNGEN[aktiv].zeigt}</p>
                {!ruhig && (
                  <button
                    type="button"
                    onClick={() => setPause(!pause)}
                    aria-label={pause ? "Aufnahmen abspielen" : "Aufnahmen anhalten"}
                    className="grid h-11 w-11 flex-none place-items-center rounded-[10px] transition-colors hover:text-white"
                  >
                    {pause ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
                  </button>
                )}
              </div>
            </div>
          </div>

          <div data-licht className="licht leistung-licht">
            <span aria-hidden className="licht-linie max-lg:hidden" />
          <ol ref={liste} className="grid gap-20 lg:gap-0">
            {LEISTUNGEN.map((l, i) => (
              <li key={l.titel} className={`leistung ${i === aktiv ? "ist-aktiv" : ""}`}>
                <div className="mb-7 lg:hidden">
                  <div className="scheibe">
                    <div className="aspect-[16/10] overflow-hidden rounded-[10px] bg-night">
                      {nah && gross === false && <Aufnahme l={l} spielt={laeuft && i === aktiv} />}
                      <Standbild l={l} />
                    </div>
                  </div>
                  <p className="mt-3 text-[14px] leading-snug text-haze">{l.zeigt}</p>
                </div>
                <h3 className="zeilen-titel">
                  {l.titel}
                </h3>
                <p className="mt-4 max-w-[28rem] text-[17px] leading-relaxed text-mist lg:text-[18px]">{l.text}</p>
                <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[16px] font-semibold">
                  {l.demo && (
                    <Link href={l.demo.href} className="glas-knopf">
                      {l.demo.label}
                    </Link>
                  )}
                  <Link href={l.href} className="glas-link">
                    {l.mehr}
                  </Link>
                </p>
              </li>
            ))}
          </ol>
          </div>
        </div>

        <p className="border-t border-white/15 py-7 text-[17px] leading-relaxed text-mist max-lg:mt-16">
          Außerdem:{" "}
          <Link href="/leistungen/seo-marketingautomatisierung" className="glas-link">
            SEO und Marketingautomatisierung
          </Link>{" "}
          und{" "}
          <Link href="/leistungen#it-betreuung" className="glas-link">
            IT-Betreuung
          </Link>
        </p>
      </div>
    </section>
  );
}
