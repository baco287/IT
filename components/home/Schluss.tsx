import Link from "next/link";
import { container } from "../ui";
import { CTA_LABEL, EMAIL, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/company";
import bild from "@/public/images/qontex-x.webp";

/** Ende der Startseite: das X kommt groß zurück, davor eine Glasscheibe mit den Kontaktwegen. */
const WEGE = [
  { art: "Anrufen", wert: PHONE_DISPLAY, href: PHONE_HREF },
  { art: "WhatsApp", wert: "Nachricht schreiben", href: WHATSAPP_HREF, neu: true },
  { art: "E-Mail", wert: EMAIL, href: `mailto:${EMAIL}` },
];

export default function Schluss() {
  return (
    <section data-dunkel data-lauf aria-labelledby="schluss-heading" className="schluss on-dark relative isolate overflow-clip">
      {/* eslint-disable-next-line @next/next/no-img-element -- Bild ist vom Seitenanfang schon geladen */}
      <img src={bild.src} width={bild.width} height={bild.height} alt="" loading="lazy" decoding="async" className="schluss-x" />
      <div className={`${container} grid items-end gap-12 py-24 lg:min-h-[min(100svh,60rem)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16 lg:py-28`}>
        <div>
          <h2
            id="schluss-heading"
            className="text-[clamp(2.7rem,12.4vw,3.8rem)] font-[650] leading-[0.96] tracking-[-0.042em] text-white lg:text-[clamp(3.8rem,7.2vw,7rem)]"
          >
            Sprechen wir über Ihr Projekt.
          </h2>
          <p className="mt-6 max-w-[27rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.2rem]">
            Sie erzählen, was Sie aufhält. Wir sagen Ihnen offen, was technisch sinnvoll ist und was
            nicht.
          </p>
          <Link
            href="/kontakt"
            className="btn-fx fx-solid mt-8 inline-flex min-h-14 w-full items-center justify-center rounded-[10px] bg-white px-7 py-3.5 text-[16.5px] font-semibold text-night sm:w-auto"
          >
            {CTA_LABEL}
          </Link>
        </div>
        <ul className="glas-tafel">
          {WEGE.map((w) => (
            <li key={w.art}>
              <a href={w.href} {...(w.neu ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="glas-zeile">
                <span className="text-[15px] text-mist">{w.art}</span>
                <span className="text-[clamp(1.15rem,5vw,1.35rem)] font-semibold tracking-[-0.015em] text-white">{w.wert}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
