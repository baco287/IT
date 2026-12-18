"use client";

import type { ReactNode } from "react";

export type KonfigVorauswahl = { bedarf?: string; zusatz?: string[] };

/** Sprung zum Konfigurator, auf Wunsch mit einer Vorauswahl (z. B. „Laufende Betreuung“). */
export default function KonfigLink({
  vorauswahl,
  className,
  children,
}: {
  vorauswahl?: KonfigVorauswahl;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href="#konfigurator"
      className={className}
      onClick={() => {
        if (vorauswahl) window.dispatchEvent(new CustomEvent<KonfigVorauswahl>("qx-konfig", { detail: vorauswahl }));
      }}
    >
      {children}
    </a>
  );
}
