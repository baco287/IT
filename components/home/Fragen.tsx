import Link from "next/link";
import { Frage } from "../Faq";
import { container } from "../ui";
import { HOME_FAQS } from "@/lib/faqs";

/** Die vier häufigsten Fragen, groß und auf Dunkel. Antworten stehen immer im Dokument. */
export default function Fragen() {
  return (
    <section id="faq" data-dunkel aria-labelledby="faq-heading" className="on-dark relative">
      <div className={`${container} pb-24 lg:pb-40`}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 id="faq-heading" className="gross-titel">
            Offen gefragt
          </h2>
          <Link href="/kontakt#faq" className="glas-link text-[16px] font-semibold lg:mb-2">
            Alle Fragen ansehen
          </Link>
        </div>
        <div data-licht className="licht mit-linie mt-10 lg:mt-16">
          <span aria-hidden className="licht-linie" />
          {HOME_FAQS.map((f, i) => (
            <div key={f.q} data-zeile className="licht-zeile">
              <Frage faq={f} index={i} dunkel />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
