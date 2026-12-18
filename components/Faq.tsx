"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { SplitSection, textLink } from "./ui";
import { FAQS } from "@/lib/faqs";

type FaqEntry = (typeof FAQS)[number];

export function Frage({ faq, index, dunkel = false }: { faq: FaqEntry; index: number; dunkel?: boolean }) {
  const [open, setOpen] = useState(false);
  const id = `faq-panel-${index}`;

  return (
    <div className={`border-b ${dunkel ? "border-white/15" : "border-rule"}`}>
      <h3>
        <button
          type="button"
          className={`group flex items-center justify-between gap-5 text-left transition-colors duration-300 ${
            dunkel ? "min-h-20 w-full py-6 lg:py-8" : "-mx-3 min-h-16 w-[calc(100%+1.5rem)] rounded-[10px] px-3 py-4 hover:bg-white"
          }`}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          <span
            className={`font-semibold leading-snug transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none ${
              dunkel ? "text-[clamp(1.3rem,5.6vw,1.5rem)] tracking-[-0.02em] text-white lg:text-[clamp(1.6rem,2.3vw,2.15rem)]" : "font-[family-name:var(--font-body)] text-[17px] text-ink"
            }`}
          >
            {faq.q}
          </span>
          <Plus
            size={dunkel ? 28 : 20}
            strokeWidth={dunkel ? 1.6 : 2.2}
            className={`flex-none ${dunkel ? "text-signal" : "text-signal-ink"} transition-transform duration-300 motion-reduce:transition-none ${
              open ? "rotate-45" : "group-hover:rotate-90"
            }`}
            aria-hidden
          />
        </button>
      </h3>
      {/* Antwort bleibt im Dokument (auch für Suchmaschinen), wird nur ein- und ausgeblendet */}
      <div id={id} hidden={!open}>
        <p className={`max-w-2xl leading-relaxed ${dunkel ? "pb-9 text-[18px] text-mist" : "pb-6 text-[16.5px] text-muted"}`}>{faq.a}</p>
      </div>
    </div>
  );
}

/* Fragen als aufklappbare Zeilen. Mit `items` nur eine Auswahl (Startseite) samt Verweis auf alle. */
export default function Faq({
  items = FAQS,
  title = "Häufige Fragen",
  text,
  showAllLink = false,
}: {
  items?: FaqEntry[];
  title?: string;
  text?: string;
  showAllLink?: boolean;
}) {
  return (
    <SplitSection
      id="faq"
      headingId="faq-heading"
      title={title}
      text={text}
      tone="fog"
      extra={
        showAllLink ? (
          <Link href="/kontakt#faq" className={`inline-flex min-h-11 items-center text-[15.5px] ${textLink}`}>
            Alle Fragen ansehen
          </Link>
        ) : undefined
      }
    >
      <div className="border-t border-ink/80">
        {items.map((f, i) => (
          <Frage key={f.q} faq={f} index={i} />
        ))}
      </div>
    </SplitSection>
  );
}
