/* Gemeinsame Bausteine und Formatierer der Live-Demos (Stil des Hairvenly-Dashboards). */

export const FIN_HREF = "/live-demo/finanzen/";
export const LIQ_HREF = "/live-demo/liquiditaet/";
export const CHAT_HREF = "/live-demo/chatbot/";
export const CHAT_STATS_HREF = "/live-demo/chatbot/statistik/";
export const FARB_HREF = "/live-demo/farbberatung/";
export const FARB_TEAM_HREF = "/live-demo/farbberatung/team/";
export const PACK_HREF = "/live-demo/packplatz/";
export const PACK_STATS_HREF = "/live-demo/packplatz/statistik/";

const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const KURZ = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];

export const eur = (n: number) => `${(Math.round(n) || 0).toLocaleString("de-DE").replace("-", "−")} €`;
export const kEur = (n: number) =>
  Math.abs(n) >= 1_000_000
    ? `${(n / 1_000_000).toLocaleString("de-DE", { maximumFractionDigits: 2 })} Mio. €`
    : Math.abs(n) >= 1000 ? `${(n / 1000).toLocaleString("de-DE", { maximumFractionDigits: Math.abs(n) >= 100_000 ? 0 : 1 })}k €` : eur(n);
/** "2026-11-20" → "20.11." */
export const dt = (iso: string) => `${iso.slice(8, 10)}.${iso.slice(5, 7)}.`;
export const mName = (ym: string) => MONATE[Number(ym.slice(5, 7)) - 1];
export const mKurz = (ym: string) => KURZ[Number(ym.slice(5, 7)) - 1];
export const achseK = (v: number) => `${Math.round(v / 1000)}k`;

export function Karte({
  titel,
  icon,
  farbe = "bg-neutral-100 text-neutral-600",
  children,
  rechts,
  className = "",
  untertitel,
  id,
}: {
  titel: string;
  icon?: React.ReactNode;
  farbe?: string;
  children: React.ReactNode;
  rechts?: React.ReactNode;
  className?: string;
  untertitel?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`rounded-3xl border border-neutral-200/70 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)] md:p-6 ${className}`}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {icon && <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${farbe}`}>{icon}</span>}
          <div>
            <h2 className="text-[15px] font-semibold text-neutral-900">{titel}</h2>
            {untertitel && <p className="text-xs text-neutral-500">{untertitel}</p>}
          </div>
        </div>
        {rechts}
      </div>
      {children}
    </section>
  );
}
