import { Frage } from "../Faq";
import { container } from "../ui";
import { SHOPIFY_FAQS } from "@/lib/shopify";

/** Zwölf Fragen zu Shopify. Die Antworten stehen immer im Dokument, auch zugeklappt. */
export default function Fragen() {
  return (
    <section id="fragen" data-dunkel aria-labelledby="sf-fragen-titel" className="on-dark relative">
      <div className={`${container} pb-24 lg:pb-40`}>
        <h2 id="sf-fragen-titel" className="gross-titel">
          Fragen zu Shopify
        </h2>
        <div data-licht className="licht mit-linie mt-10 lg:mt-16">
          <span aria-hidden className="licht-linie" />
          {SHOPIFY_FAQS.map((f, i) => (
            <div key={f.q} data-zeile className="licht-zeile">
              <Frage faq={f} index={i} dunkel />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
