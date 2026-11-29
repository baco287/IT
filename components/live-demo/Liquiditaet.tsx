"use client";

/* Liquiditätsvorschau der Live-Demo. Nachbau des Liquiditätsplans, den QonteX für Hairvenly
   gebaut hat: echter Kontostand bis heute, Vorschau mit allen bekannten Zahlungen, Steuern und
   Lieferungen, dazu „Was wäre wenn“. Zahlen der erfundenen Demofirma (lib/live-demo/nordlicht.ts). */

import { useMemo, useState, useSyncExternalStore } from "react";
import { Area, Bar, CartesianGrid, ComposedChart, Line, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  AlertTriangle, Building2, CalendarDays, Home, Percent, PiggyBank, Ship, Sparkles, Truck, User, Users, Wallet, X, type LucideIcon,
} from "lucide-react";
import {
  BIS, BLACK_WEEK, HEUTE, RESERVE, SZENARIO_AUS, VON, istSzenarioAktiv, liquiditaet, plusTage, tiefpunkt,
  type Ereignis, type Gruppe, type Szenario, type SymbolTyp, type Tag,
} from "@/lib/live-demo/nordlicht";
import { Karte, dt, eur, kEur, mName } from "./ui";

const SYMBOLE: Record<SymbolTyp, { Icon: LucideIcon; kurz: string; name: string; cls: string; farbe: string }> = {
  ust: { Icon: Percent, kurz: "USt", name: "Umsatzsteuer", cls: "bg-rose-100 text-rose-700", farbe: "#e11d48" },
  lst: { Icon: Users, kurz: "LSt", name: "Lohnsteuer", cls: "bg-orange-100 text-orange-700", farbe: "#ea580c" },
  est: { Icon: User, kurz: "ESt", name: "Einkommensteuer", cls: "bg-violet-100 text-violet-700", farbe: "#7c3aed" },
  gewst: { Icon: Building2, kurz: "GewSt", name: "Gewerbesteuer", cls: "bg-sky-100 text-sky-700", farbe: "#0284c7" },
  einfuhr: { Icon: Ship, kurz: "EUSt", name: "Einfuhrabgaben (EUSt + Zoll)", cls: "bg-amber-100 text-amber-800", farbe: "#d97706" },
  lieferant: { Icon: Truck, kurz: "Ware", name: "Lieferanten", cls: "bg-indigo-100 text-indigo-700", farbe: "#4f46e5" },
  personal: { Icon: Users, kurz: "Lohn", name: "Gehälter und Sozialversicherung", cls: "bg-teal-100 text-teal-700", farbe: "#0d9488" },
  fix: { Icon: Home, kurz: "Fix", name: "Miete, Entnahmen und Sonstiges", cls: "bg-neutral-100 text-neutral-600", farbe: "#525252" },
  aktion: { Icon: Sparkles, kurz: "BW", name: "Black-Week-Mehrumsatz", cls: "bg-emerald-100 text-emerald-700", farbe: "#059669" },
};

function TerminSymbol({ typ, schaetzung = false }: { typ: SymbolTyp; schaetzung?: boolean }) {
  const s = SYMBOLE[typ];
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${s.cls}`} title={`${s.name}${schaetzung ? " — Schätzung" : ""}`}>
      <s.Icon size={11} strokeWidth={2.5} />
      {schaetzung && "≈ "}
      {s.kurz}
    </span>
  );
}

/** Einblendbare Zahlungsarten (Balken auf der rechten Achse). */
const GRUPPEN: Array<{ key: Exclude<Gruppe, "fix">; name: string; typ: SymbolTyp }> = [
  { key: "lieferant", name: "Lieferanten", typ: "lieferant" },
  { key: "einfuhr", name: "Einfuhrabgaben", typ: "einfuhr" },
  { key: "steuern", name: "Steuern", typ: "ust" },
  { key: "personal", name: "Personal", typ: "personal" },
];

const ZEITRAEUME = [
  { key: "vorschau", label: "Vorschau", von: plusTage(HEUTE, -14), bis: BIS },
  { key: "rueckblick", label: "Rückblick", von: VON, bis: plusTage(HEUTE, 21) },
  { key: "alles", label: "Alles", von: VON, bis: BIS },
] as const;
type ZeitraumKey = (typeof ZEITRAEUME)[number]["key"];

const SZENARIEN: Array<{ key: keyof Szenario; titel: string; text: string }> = [
  { key: "koreaSpaeter", titel: "Restzahlung Korea 4 Wochen später", text: "Lieferant gewährt Aufschub: Restzahlung und Einfuhrabgaben der Frühjahrsware rücken um 28 Tage nach hinten." },
  { key: "blackWeekPlus", titel: "Black Week läuft 30 % besser", text: "Mehr Umsatz in der Aktionswoche vom 23. bis 30. November." },
  { key: "ohneMesse", titel: "Ohne Messestand im Januar", text: "Die 4.800 € für den Stand auf der Naturkosmetik-Messe fallen weg." },
];

const deDatum = (iso: string) => `${dt(iso)}${iso.slice(0, 4)}`;
const ampelVon = (saldo: number) => (saldo < 0 ? "rot" : saldo < RESERVE ? "gelb" : "gruen");
const AMPEL_DOT = { rot: "bg-rose-500", gelb: "bg-amber-400", gruen: "bg-emerald-500" } as const;

/** Marke für Steuertermine oben im Diagramm (SVG). */
function SteuerMarke({ x, y, evs }: { x: number; y: number; evs: Ereignis[] }) {
  const typen = [...new Set(evs.map((e) => e.typ))];
  const text = typen.map((t) => SYMBOLE[t].kurz).join("+");
  const w = 8 + text.length * 6.2;
  const farbe = SYMBOLE[typen[0]].farbe;
  return (
    <g>
      <rect x={x - w / 2} y={y + 2} width={w} height={16} rx={8} fill="#fff" stroke={farbe} strokeWidth={1.2} />
      <text x={x} y={y + 13.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={farbe}>
        {text}
      </text>
    </g>
  );
}

/** Schmaler Bildschirm (Handy): Steuermarken oben im Diagramm ausblenden, sie hätten keinen Platz. */
const SCHMAL = "(max-width: 639px)";
function useSchmal() {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia(SCHMAL);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => matchMedia(SCHMAL).matches,
    () => false,
  );
}

export default function Liquiditaet() {
  const schmal = useSchmal();
  const [szenario, setSzenario] = useState<Szenario>(SZENARIO_AUS);
  const [zeitraum, setZeitraum] = useState<ZeitraumKey>("vorschau");
  const [zeigen, setZeigen] = useState<Array<Exclude<Gruppe, "fix">>>(["lieferant", "einfuhr", "steuern"]);
  const [pin, setPin] = useState<string | null>(null);

  const tage = useMemo(() => liquiditaet(szenario), [szenario]);
  const basis = useMemo(() => liquiditaet(SZENARIO_AUS), []);
  const fenster = ZEITRAEUME.find((z) => z.key === zeitraum)!;
  const daten = tage.filter((t) => t.datum >= fenster.von && t.datum <= fenster.bis);

  const heute = tage.find((t) => t.datum === HEUTE)!;
  const tief = tiefpunkt(tage);
  const tiefBasis = tiefpunkt(basis);
  const ende = tage[tage.length - 1];
  const szenarioAn = istSzenarioAktiv(szenario);
  const tiefAmpel = ampelVon(tief.saldo);

  // Steuermarken oben im Diagramm; liegen zwei Termine dicht beieinander, rutscht die zweite eine Zeile tiefer
  const steuerMarken = useMemo(() => {
    const tageZwischen = (a: string, b: string) => (Date.parse(b) - Date.parse(a)) / 86_400_000;
    const spanne = tageZwischen(fenster.von, fenster.bis);
    let letzte: string | null = null;
    let reihe = 0;
    return daten
      .filter((t) => t.ev.some((e) => e.gruppe === "steuern" || e.gruppe === "einfuhr"))
      .map((t) => {
        reihe = letzte && tageZwischen(letzte, t.datum) < spanne / 22 ? 1 - reihe : 0;
        letzte = t.datum;
        return { t, reihe };
      });
  }, [daten, fenster]);
  const pinTag = pin ? tage.find((t) => t.datum === pin) ?? null : null;

  const kommend = tage
    .filter((t) => t.datum > HEUTE && t.datum <= plusTage(HEUTE, 100))
    .flatMap((t) => t.ev.filter((e) => e.betrag <= -2_000).map((e) => ({ e, saldo: t.saldo ?? 0 })));

  return (
    <div className="space-y-6">
      {/* Kennzahlen */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-800 p-4 text-white shadow-lg md:p-5">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-white/70"><Wallet size={14} /> Heute auf dem Konto</div>
          <div className="mt-2 text-2xl font-bold tabular-nums md:text-3xl">{eur(heute.ist ?? 0)}</div>
          <div className="mt-2 text-[11px] text-white/70">Geschäftskonto · {deDatum(HEUTE)}</div>
        </div>
        <div className={`rounded-3xl border border-neutral-200/70 bg-white p-4 shadow-sm ring-4 md:p-5 ${tiefAmpel === "gruen" ? "ring-emerald-100" : tiefAmpel === "gelb" ? "ring-amber-100" : "ring-rose-100"}`}>
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
            <span className="grid h-6 w-6 place-items-center rounded-lg bg-amber-100 text-amber-700"><PiggyBank size={13} /></span>
            Tiefster Stand
          </div>
          <div className={`mt-2 text-2xl font-bold tabular-nums md:text-3xl ${tiefAmpel === "gruen" ? "text-emerald-700" : tiefAmpel === "gelb" ? "text-amber-700" : "text-rose-700"}`}>{eur(tief.saldo)}</div>
          <div className="mt-2 text-[11px] text-neutral-500">
            am {deDatum(tief.datum)}
            {szenarioAn && tief.saldo !== tiefBasis.saldo && (
              <span className={`ml-1.5 rounded-full px-1.5 py-px font-semibold ${tief.saldo > tiefBasis.saldo ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                {tief.saldo > tiefBasis.saldo ? "+" : "−"}{kEur(Math.abs(tief.saldo - tiefBasis.saldo))}
              </span>
            )}
          </div>
        </div>
        <div className="rounded-3xl border border-neutral-200/70 bg-white p-4 shadow-sm md:p-5">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
            <span className="grid h-6 w-6 place-items-center rounded-lg bg-orange-100 text-orange-700"><AlertTriangle size={13} /></span>
            Reserve
          </div>
          <div className="mt-2 text-2xl font-bold tabular-nums text-neutral-900 md:text-3xl">{eur(RESERVE)}</div>
          <div className="mt-2 text-[11px] text-neutral-500">darunter wird es knapp · gestrichelte Linie</div>
        </div>
        <div className="rounded-3xl border border-neutral-200/70 bg-white p-4 shadow-sm md:p-5">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
            <span className="grid h-6 w-6 place-items-center rounded-lg bg-sky-100 text-sky-700"><CalendarDays size={13} /></span>
            Ende {mName(BIS)}
          </div>
          <div className="mt-2 text-2xl font-bold tabular-nums text-neutral-900 md:text-3xl">{eur(ende.saldo ?? 0)}</div>
          <div className="mt-2 text-[11px] text-neutral-500">laut Vorschau am {deDatum(BIS)}</div>
        </div>
      </div>

      {/* Diagramm */}
      <Karte
        id="diagramm"
        titel="Kontostand — gestern, heute und in vier Monaten"
        untertitel="Grau = echter Kontostand · Blau = Vorschau mit allen bekannten Zahlungen"
        icon={<Wallet size={17} />}
        farbe="bg-blue-100 text-blue-700"
        rechts={
          <div className="flex rounded-full bg-neutral-100 p-0.5 text-xs font-medium" role="group" aria-label="Zeitraum">
            {ZEITRAEUME.map((z) => (
              <button
                key={z.key}
                type="button"
                data-zeitraum={z.key}
                onClick={() => setZeitraum(z.key)}
                aria-pressed={zeitraum === z.key}
                className={`rounded-full px-3 py-1 transition ${zeitraum === z.key ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500 hover:text-neutral-900"}`}
              >
                {z.label}
              </button>
            ))}
          </div>
        }
      >
        <div className="mb-3 flex flex-wrap items-center gap-1.5 text-xs">
          <span className="mr-1 text-neutral-500">Zahlungen einblenden:</span>
          {GRUPPEN.map((g) => {
            const an = zeigen.includes(g.key);
            return (
              <button
                key={g.key}
                type="button"
                data-gruppe={g.key}
                aria-pressed={an}
                onClick={() => setZeigen(an ? zeigen.filter((x) => x !== g.key) : [...zeigen, g.key])}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium transition ${an ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400"}`}
              >
                <i className="h-2 w-2 rounded-full" style={{ background: SYMBOLE[g.typ].farbe }} />
                {g.name}
              </button>
            );
          })}
        </div>

        <div className="h-[380px] select-none md:h-[420px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={daten}
              margin={{ top: schmal ? 12 : 42, right: schmal ? 0 : 8, left: schmal ? 0 : 8, bottom: 0 }}
              onClick={(s) => {
                const d = s?.activeLabel;
                if (typeof d === "string") setPin(d === pin ? null : d);
              }}
            >
              <CartesianGrid stroke="#f3f4f6" />
              <XAxis dataKey="datum" tick={{ fontSize: 11, fill: "#737373" }} tickFormatter={(d) => dt(String(d))} minTickGap={28} />
              <YAxis tick={{ fontSize: 11, fill: "#737373" }} tickFormatter={(v) => `${Math.round(v / 1000)}k`} width={44} domain={[0, "auto"]} />
              {zeigen.length > 0 && (
                <YAxis yAxisId="z" orientation="right" hide={schmal} tick={{ fontSize: 10, fill: "#a3a3a3" }} tickFormatter={(v) => `${Math.round(v / 1000)}k`} width={40} domain={[0, 120_000]} />
              )}
              <Tooltip
                cursor={{ stroke: "#a3a3a3", strokeDasharray: "3 3" }}
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const d = payload[0].payload as Tag;
                  return (
                    <div className="max-w-xs space-y-1 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs shadow-lg">
                      <div className="font-semibold text-neutral-900">
                        {deDatum(d.datum)}: {eur(d.saldo ?? d.ist ?? 0)}
                        {d.datum < HEUTE && <span className="ml-1 font-normal text-neutral-400">echter Stand</span>}
                      </div>
                      {d.ohne !== undefined && d.ohne !== d.saldo && <div className="text-neutral-500">ohne Was-wäre-wenn: {eur(d.ohne)}</div>}
                      {d.ev.map((e, i) => (
                        <div key={i} className="flex items-start justify-between gap-3 text-neutral-600">
                          <span className="flex items-start gap-1.5">
                            <TerminSymbol typ={e.typ} schaetzung={e.schaetzung} />
                            <span>{e.label}</span>
                          </span>
                          <span className="tabular-nums font-medium text-rose-700">{eur(e.betrag)}</span>
                        </div>
                      ))}
                      {d.ev.length > 0 && <div className="pt-0.5 text-[10px] text-neutral-400">Klicken hält den Tag fest</div>}
                    </div>
                  );
                }}
              />
              <ReferenceArea
                x1={BLACK_WEEK.von < fenster.von ? fenster.von : BLACK_WEEK.von}
                x2={BLACK_WEEK.bis}
                fill="#10b981"
                fillOpacity={0.12}
                stroke="#10b981"
                strokeOpacity={0.3}
                label={schmal ? undefined : { value: BLACK_WEEK.label, position: "insideBottom", fontSize: 10, fill: "#047857" }}
              />
              <ReferenceLine y={RESERVE} stroke="#d97706" strokeDasharray="4 4" label={{ value: "Reserve", position: "insideTopRight", fontSize: 10, fill: "#d97706" }} />
              <ReferenceLine x={HEUTE} stroke="#737373" strokeDasharray="4 3" label={{ value: "Heute", position: schmal ? "insideTopRight" : "insideBottomRight", fontSize: 10, fill: "#737373" }} />
              {pin && <ReferenceLine x={pin} stroke="#171717" strokeWidth={1.5} />}
              {tief.datum >= fenster.von && tief.datum <= fenster.bis && (
                <ReferenceLine
                  x={tief.datum}
                  stroke={tiefAmpel === "gelb" ? "#d97706" : tiefAmpel === "rot" ? "#e11d48" : "#059669"}
                  strokeOpacity={0.5}
                  label={{ value: schmal ? kEur(tief.saldo) : `Tiefpunkt ${kEur(tief.saldo)}`, position: "insideBottomRight", fontSize: 10, fontWeight: 600, fill: tiefAmpel === "gelb" ? "#b45309" : "#be123c" }}
                />
              )}
              <Area type="stepAfter" dataKey="ist" stroke="#737373" fill="#f5f5f5" strokeWidth={2} isAnimationActive={false} connectNulls={false} />
              <Area type="stepAfter" dataKey="saldo" stroke="#2563eb" fill="#dbeafe" strokeWidth={2} isAnimationActive={false} connectNulls={false} />
              {szenarioAn && <Line type="stepAfter" dataKey="ohne" stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 4" dot={false} activeDot={false} isAnimationActive={false} />}
              {GRUPPEN.filter((g) => zeigen.includes(g.key)).map((g) => (
                <Bar key={g.key} yAxisId="z" dataKey={`z_${g.key}`} stackId="z" fill={SYMBOLE[g.typ].farbe} fillOpacity={0.85} maxBarSize={9} isAnimationActive={false} />
              ))}
              {!schmal && steuerMarken.map(({ t, reihe }) => {
                const evs = t.ev.filter((e) => e.gruppe === "steuern" || e.gruppe === "einfuhr");
                return (
                  <ReferenceLine
                    key={`m-${t.datum}`}
                    x={t.datum}
                    stroke={SYMBOLE[evs[0].typ].farbe}
                    strokeDasharray="2 3"
                    strokeOpacity={0.5}
                    label={(props: { viewBox?: { x?: number; y?: number } }) => <SteuerMarke x={props.viewBox?.x ?? 0} y={(props.viewBox?.y ?? 0) - 40 + reihe * 18} evs={evs} />}
                  />
                );
              })}
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {pinTag && (
          <div className="mt-3 rounded-2xl border border-neutral-900/10 bg-neutral-50 p-3.5" data-tagdetail>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">Festgehaltener Tag</div>
                <div className="text-sm font-semibold text-neutral-900">
                  {deDatum(pinTag.datum)} · Kontostand am Abend {eur(pinTag.saldo ?? pinTag.ist ?? 0)}
                </div>
              </div>
              <button type="button" onClick={() => setPin(null)} className="rounded-full p-1 text-neutral-500 hover:bg-neutral-200" aria-label="Schließen">
                <X size={14} />
              </button>
            </div>
            {pinTag.ev.length === 0 ? (
              <p className="mt-2 text-xs text-neutral-500">An diesem Tag nur laufende Einnahmen und kleine Ausgaben.</p>
            ) : (
              <ul className="mt-2 space-y-1.5">
                {pinTag.ev.map((e, i) => (
                  <li key={i} className="flex items-center justify-between gap-3 text-sm">
                    <span className="flex items-center gap-2"><TerminSymbol typ={e.typ} schaetzung={e.schaetzung} /> {e.label}</span>
                    <span className="tabular-nums font-semibold text-rose-700">{eur(e.betrag)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-neutral-500">
          {(["ust", "lst", "est", "gewst", "einfuhr", "lieferant", "personal"] as SymbolTyp[]).map((t) => (
            <span key={t} className="inline-flex items-center gap-1">
              <TerminSymbol typ={t} /> {SYMBOLE[t].name}
            </span>
          ))}
          <span className="inline-flex items-center gap-1"><span className="font-semibold">≈</span> = Schätzung</span>
        </div>
        <p className="mt-2 text-xs text-neutral-500">
          Täglich: + erwartete Einnahmen aus Shop und Laden (nach Wochentag und Saison) − laufende kleine Ausgaben. Stufen sind Lieferantenzahlungen, Einfuhrabgaben,
          Gehälter und Steuertermine; die Marken oben zeigen, wann welche Steuer abgeht. Ein Klick ins Diagramm hält den Tag fest.
        </p>
      </Karte>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Was wäre wenn */}
        <Karte
          id="was-waere-wenn"
          className="lg:col-span-2"
          titel="Was wäre wenn?"
          untertitel="Ausprobieren, bevor man entscheidet"
          icon={<Sparkles size={17} />}
          farbe="bg-emerald-100 text-emerald-700"
        >
          <div className="space-y-2">
            {SZENARIEN.map((s) => {
              const an = szenario[s.key];
              return (
                <button
                  key={s.key}
                  type="button"
                  data-szenario={s.key}
                  aria-pressed={an}
                  onClick={() => setSzenario({ ...szenario, [s.key]: !an })}
                  className={`flex w-full items-start gap-3 rounded-2xl border p-3 text-left transition ${an ? "border-emerald-300 bg-emerald-50" : "border-neutral-200 bg-white hover:border-neutral-300"}`}
                >
                  <span className={`mt-0.5 inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition ${an ? "bg-emerald-500" : "bg-neutral-200"}`}>
                    <span className={`h-4 w-4 rounded-full bg-white shadow transition ${an ? "translate-x-4" : ""}`} />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-neutral-900">{s.titel}</span>
                    <span className="block text-[11.5px] leading-snug text-neutral-500">{s.text}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <div className={`mt-3 rounded-xl px-3 py-2 text-sm ${szenarioAn ? "bg-emerald-50 text-emerald-900" : "bg-neutral-50 text-neutral-600"}`}>
            {szenarioAn ? (
              <>
                Tiefpunkt <b className="tabular-nums">{eur(tief.saldo)}</b> statt {eur(tiefBasis.saldo)}
                {tief.saldo >= RESERVE ? " — die Reserve bleibt unangetastet." : " — noch unter der Reserve."}
              </>
            ) : (
              <>Schalter antippen: Die gestrichelte Linie im Diagramm zeigt dann den Verlauf ohne Änderung.</>
            )}
          </div>
        </Karte>

        {/* Kommende Zahlungen */}
        <Karte
          id="kommende-zahlungen"
          className="lg:col-span-3"
          titel="Die nächsten großen Zahlungen"
          untertitel="Ab 2.000 €, mit Kontostand danach"
          icon={<Truck size={17} />}
          farbe="bg-indigo-100 text-indigo-700"
        >
          <div className="max-h-[360px] overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-white">
                <tr className="text-left text-[11px] uppercase tracking-wide text-neutral-400">
                  <th className="py-1.5 font-medium">Datum</th>
                  <th className="py-1.5 font-medium">Zahlung</th>
                  <th className="py-1.5 text-right font-medium">Betrag</th>
                  <th className="py-1.5 text-right font-medium">Konto danach</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {kommend.map(({ e, saldo }, i) => (
                  <tr
                    key={i}
                    className={`cursor-pointer border-t border-neutral-100 transition hover:bg-neutral-50 ${pin === e.datum ? "bg-blue-50" : ""}`}
                    onClick={() => {
                      setPin(e.datum);
                      if (e.datum < ZEITRAEUME[0].von) setZeitraum("alles");
                    }}
                  >
                    <td className="py-1.5 pr-2 text-neutral-500">{dt(e.datum)}</td>
                    <td className="py-1.5 pr-2">
                      <span className="flex items-center gap-1.5">
                        <TerminSymbol typ={e.typ} schaetzung={e.schaetzung} />
                        <span className="text-neutral-800">{e.label}</span>
                      </span>
                    </td>
                    <td className="py-1.5 text-right font-medium text-rose-700">{eur(e.betrag)}</td>
                    <td className="py-1.5 text-right">
                      <span className="inline-flex items-center gap-1.5">
                        {eur(saldo)}
                        <i className={`h-2 w-2 rounded-full ${AMPEL_DOT[ampelVon(saldo)]}`} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Karte>
      </div>
    </div>
  );
}
