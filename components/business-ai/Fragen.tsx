import { Frage } from "../Faq";
import { container } from "../ui";
import { BA_FAQS } from "@/lib/business-ai";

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
      </div>
    </section>
  );
}
