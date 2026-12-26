import Link from "next/link";
import { Frage } from "../Faq";
import { container, textLinkDark } from "../ui";
import { BA_BRANCHEN, BA_FAQS } from "@/lib/business-ai";

/** Fragen zu Einrichtung, Anbindung, Datenschutz, Umfang und Betreuung. Die Antworten stehen immer im Dokument. */
export default function Fragen() {
  return (
    <section id="fragen" data-dunkel aria-labelledby="ba-fragen-titel" className="on-dark relative">
      <div className={`${container} pb-24 pt-8 lg:pb-40`}>
        <h2 id="ba-fragen-titel" className="gross-titel">
          Fragen zu Business AI
        </h2>
        <div data-licht className="licht mit-linie mt-10 lg:mt-16">
          <span aria-hidden className="licht-linie" />
          {BA_FAQS.map((f, i) => (
            <div key={f.q} data-zeile className="licht-zeile">
              <Frage faq={f} index={i} dunkel />
            </div>
          ))}
        </div>
        {/* Von hier geht es zu den Seiten, die das System an einer Branche durchspielen */}
        <p className="mt-12 max-w-[46rem] text-[17px] leading-[1.9] text-mist lg:mt-16">
          {BA_BRANCHEN.einstieg}{" "}
          {BA_BRANCHEN.liste.map((b, i) => (
            <span key={b.href}>
              <Link href={b.href} className={textLinkDark}>
                {b.name}
              </Link>
              {i < BA_BRANCHEN.liste.length - 2 ? ", " : i === BA_BRANCHEN.liste.length - 2 ? " und " : "."}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
