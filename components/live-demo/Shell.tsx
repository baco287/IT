"use client";

/* Rahmen der Live-Demos: Seitenleiste wie im Dashboard, oben der Hinweis auf die Demodaten.
   Jeder Bereich (Finanzen, Chatbot …) gehört zu einer Projektseite auf qontex.de. */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, BarChart3, Camera, GraduationCap, Info, PackageCheck, ScanBarcode, LayoutDashboard, Leaf, MessagesSquare, Wallet, type LucideIcon } from "lucide-react";
import { FIRMA, HEUTE } from "@/lib/live-demo/nordlicht";
import { CHAT_HREF, CHAT_STATS_HREF, FARB_HREF, FARB_TEAM_HREF, FIN_HREF, PACK_HREF, PACK_STATS_HREF, LIQ_HREF } from "./ui";

export type Bereich = "finanzen" | "chatbot" | "farbberatung" | "packplatz";

const BEREICHE: Record<Bereich, { titel: string; projekt: string; nav: Array<{ href: string; label: string; Icon: LucideIcon }> }> = {
  chatbot: {
    titel: "KI-Chatbot",
    projekt: "/referenzen/ki-chatbot/",
    nav: [
      { href: CHAT_HREF, label: "Chat-Posteingang", Icon: MessagesSquare },
      { href: CHAT_STATS_HREF, label: "Chatbot-Statistik", Icon: BarChart3 },
    ],
  },
  farbberatung: {
    titel: "KI-Farbberatung",
    projekt: "/referenzen/ki-farbberatung/",
    nav: [
      { href: FARB_HREF, label: "Farbberatung im Shop", Icon: Camera },
      { href: FARB_TEAM_HREF, label: "Farbtafel und Lernen", Icon: GraduationCap },
    ],
  },
  packplatz: {
    titel: "Packplatz",
    projekt: "/referenzen/packplatz/",
    nav: [
      { href: PACK_HREF, label: "Packplatz", Icon: ScanBarcode },
      { href: PACK_STATS_HREF, label: "Pack-Statistik", Icon: PackageCheck },
    ],
  },
  finanzen: {
    titel: "Finanzen",
    projekt: "/referenzen/finanz-cockpit/",
    nav: [
      { href: FIN_HREF, label: "Finanzen", Icon: LayoutDashboard },
      { href: LIQ_HREF, label: "Liquidität", Icon: Wallet },
    ],
  },
};

export default function Shell({
  bereich = "finanzen",
  titel,
  untertitel,
  breit = false,
  children,
}: {
  bereich?: Bereich;
  titel: string;
  untertitel: string;
  /** volle Breite (z. B. Posteingang mit drei Spalten) */
  breit?: boolean;
  children: React.ReactNode;
}) {
  const pfad = usePathname();
  const aktiv = (href: string) => pfad === href || pfad === href.replace(/\/$/, "");
  const stand = `${HEUTE.slice(8, 10)}.${HEUTE.slice(5, 7)}.${HEUTE.slice(0, 4)}`;
  const b = BEREICHE[bereich];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-neutral-900 md:flex">
      {/* Seitenleiste */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 border-r border-neutral-200 bg-white md:flex md:flex-col">
        <div className="flex items-center gap-2.5 border-b border-neutral-200 px-5 py-5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-white"><Leaf size={18} /></span>
          <div>
            <div className="text-[15px] font-semibold leading-tight">{FIRMA.name}</div>
            <div className="text-xs text-neutral-500">Unternehmens-Cockpit</div>
          </div>
        </div>
        <nav className="space-y-4 p-3 text-sm" aria-label="Demo-Bereiche">
          {(Object.keys(BEREICHE) as Bereich[]).map((k) => (
            <div key={k}>
              <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wide text-neutral-400">{BEREICHE[k].titel}</div>
              <div className="space-y-1">
                {BEREICHE[k].nav.map(({ href, label, Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2 transition ${aktiv(href) ? "bg-neutral-900 text-white" : "text-neutral-700 hover:bg-neutral-100"}`}
                  >
                    <Icon size={16} /> {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="mt-auto space-y-3 border-t border-neutral-200 p-4 text-xs text-neutral-500">
          <p>Live-Demo von QonteX mit einer Beispielfirma und Beispieldaten.</p>
          <Link href={b.projekt} className="inline-flex items-center gap-1.5 font-medium text-neutral-900 hover:underline">
            <ArrowLeft size={13} /> Zum Projekt
          </Link>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Hinweisleiste */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-900 md:px-8">
          <span className="inline-flex items-center gap-1.5">
            <Info size={14} /> Demo mit Beispieldaten · Stand {stand} · Alles lässt sich anklicken und ausprobieren.
          </span>
          <Link href={b.projekt} className="font-semibold underline underline-offset-2">Zurück zu QonteX</Link>
        </div>

        <main id="inhalt" className={`mx-auto space-y-6 p-4 md:p-8 ${breit ? "max-w-[90rem]" : "max-w-6xl"}`}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{titel}</h1>
              <p className="text-sm text-neutral-500">{untertitel}</p>
            </div>
            <nav className="flex flex-wrap gap-1.5" aria-label={`${b.titel}: Bereiche`}>
              {b.nav.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium shadow-sm transition ${aktiv(href) ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900"}`}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
