import { Fragment, type CSSProperties } from "react";
import { container } from "../ui";
import { BA_LEITSATZ } from "@/lib/business-ai";

/** Der Satz, um den es geht. Die Wörter werden beim Scrollen nacheinander hell (Lauf.tsx, data-lauf). */
export default function Leitsatz() {
  const woerter = BA_LEITSATZ.split(" ");
  return (
    <section data-dunkel aria-label="Worum es geht" className="on-dark relative">
      <div className={`${container} py-20 lg:py-36`}>
        <div data-licht className="licht [--strahl:40%]">
          <p data-lauf className="satz ba-leitsatz" style={{ "--n": woerter.length } as CSSProperties}>
            {woerter.map((w, i) => (
              <Fragment key={i}>
                <span style={{ "--i": i } as CSSProperties}>{w}</span>{" "}
              </Fragment>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
