"use client";

/* Team-Ansicht der KI-Farbberatung: Nutzung, Käufe, häufige Empfehlungen, Korrekturen als
   Lernbeispiele, Farbtafel mit Farbbeschreibungen und Abgleich mit der Google-Tabelle.
   Beispieldaten: lib/live-demo/farbberatung.ts. */

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Camera, Check, Coins, GraduationCap, Loader2, Palette, RefreshCw, ShoppingBag, Sheet, TrendingUp } from "lucide-react";
import { ANALYSEN_VERLAUF, FARBTOENE, FARBTYP_KURZ, HAEUFIG, KENNZAHLEN as K, KORREKTUREN, SYNC, notation, ton, unterton } from "@/lib/live-demo/farbberatung";
import { Straehne } from "./HaarBild";
import { Karte, dt } from "./ui";

const zahl = (n: number) => n.toLocaleString("de-DE");
const prozent = (n: number) => `${Math.round(n * 100)} %`;

function Kachel({ icon, farbe, titel, wert, text }: { icon: React.ReactNode; farbe: string; titel: string; wert: string; text: string }) {
  return (
    <div className="rounded-3xl border border-neutral-200/70 bg-white p-4 shadow-sm md:p-5">
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
        <span className={`grid h-6 w-6 place-items-center rounded-lg ${farbe}`}>{icon}</span>
        {titel}
      </div>
      <div className="mt-2 text-2xl font-bold tabular-nums text-neutral-900 md:text-3xl">{wert}</div>
      <div className="mt-1.5 text-[11.5px] leading-snug text-neutral-500">{text}</div>
    </div>
  );
}

export default function FarbTeam() {
  const [aktiv, setAktiv] = useState(KORREKTUREN.map((k) => k.aktiv));
  const [auswahl, setAuswahl] = useState("karamell");
  const [sync, setSync] = useState<"ruht" | "laeuft" | "fertig">("ruht");
  const t = ton(auswahl);

  function synchronisieren() {
    setSync("laeuft");
    setTimeout(() => setSync("fertig"), 1800);
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-3xl bg-gradient-to-br from-[#2f3d35] via-[#3d5145] to-[#56604a] p-4 text-white shadow-lg md:p-5">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-white/75"><Camera size={14} /> Farbanalysen</div>
          <div className="mt-2 text-3xl font-bold tabular-nums md:text-4xl">{zahl(K.analysen)}</div>
          <div className="mt-1.5 text-[11.5px] text-white/80">{K.zeitraum} · {prozent(K.fotoAbgelehnt)} der Fotos vorher aussortiert</div>
        </div>
        <Kachel icon={<ShoppingBag size={13} />} farbe="bg-emerald-100 text-emerald-700" titel="Kauf nach Beratung" wert={prozent(K.kaufQuote)} text="der Kundinnen kaufen eine empfohlene Farbe" />
        <Kachel icon={<TrendingUp size={13} />} farbe="bg-amber-100 text-amber-700" titel="Umsatz" wert={`${zahl(K.umsatz)} €`} text="aus Käufen nach einer Farbberatung" />
        <Kachel icon={<Coins size={13} />} farbe="bg-sky-100 text-sky-700" titel="Kosten" wert={`${(K.kostenProAnalyse * 100).toLocaleString("de-DE")} ct`} text={`KI-Kosten pro Analyse · Dauer im Schnitt ${K.dauer}`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Karte className="lg:col-span-3" titel="Analysen und Käufe pro Tag" untertitel="Hell = Analysen, dunkel = danach gekauft" icon={<Camera size={17} />} farbe="bg-emerald-100 text-emerald-700">
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ANALYSEN_VERLAUF} margin={{ top: 8, right: 4, left: 0, bottom: 0 }} barGap={-14}>
                <CartesianGrid stroke="#f3f4f6" vertical={false} />
                <XAxis dataKey="tag" tickFormatter={(d) => dt(String(d))} tickLine={false} axisLine={false} fontSize={11} minTickGap={18} />
                <YAxis tickLine={false} axisLine={false} fontSize={11} width={30} />
                <Tooltip cursor={{ fill: "rgba(0,0,0,0.03)" }} formatter={(v, n) => [zahl(Number(v)), n === "analysen" ? "Analysen" : "Käufe"]} labelFormatter={(d) => dt(String(d))} />
                <Bar dataKey="analysen" fill="#cbd5c4" maxBarSize={14} radius={[4, 4, 0, 0]} isAnimationActive={false} />
                <Bar dataKey="kaeufe" fill="#2f3d35" maxBarSize={14} radius={[4, 4, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Karte>

        <Karte className="lg:col-span-2" titel="Am häufigsten empfohlen" untertitel="Top-Match der letzten 30 Tage" icon={<Palette size={17} />} farbe="bg-amber-100 text-amber-700">
          <ul className="space-y-2.5">
            {HAEUFIG.map((h) => {
              const f = ton(h.id);
              return (
                <li key={h.id} className="flex items-center gap-3">
                  <Straehne farben={f.farben} id={`h-${f.id}`} className="h-9 w-5 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between text-[12.5px]"><span className="font-medium">{f.name}</span><span className="tabular-nums text-neutral-500">{prozent(h.anteil)}</span></div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-neutral-100"><div className="h-full rounded-full bg-amber-400" style={{ width: `${(h.anteil / HAEUFIG[0].anteil) * 100}%` }} /></div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Karte>
      </div>

      <Karte id="lernen" titel="Korrekturen: daraus lernt die KI" untertitel="Friseurinnen und Team korrigieren falsche Ergebnisse. Aktive Beispiele bekommt die KI bei jeder Analyse mit." icon={<GraduationCap size={17} />} farbe="bg-violet-100 text-violet-700"
        rechts={<span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-700">{aktiv.filter(Boolean).length} von 8 Plätzen aktiv · Korrekturquote {prozent(K.korrekturQuote)}</span>}>
        <div className="grid gap-3 md:grid-cols-2">
          {KORREKTUREN.map((k, i) => (
            <div key={k.wann + k.richtig} className={`rounded-2xl border p-3.5 transition ${aktiv[i] ? "border-violet-200 bg-violet-50/40" : "border-neutral-200"}`}>
              <div className="flex flex-wrap items-center gap-2 text-[13px]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-2 py-0.5 text-neutral-500 line-through decoration-rose-400"><Straehne farben={ton(FARBTOENE.find((f) => f.name === k.ki)!.id).farben} id={`k-${i}-a`} className="h-4 w-2" />{k.ki}</span>
                <span className="text-neutral-400">→</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800"><Straehne farben={ton(FARBTOENE.find((f) => f.name === k.richtig)!.id).farben} id={`k-${i}-b`} className="h-4 w-2" />{k.richtig}</span>
                <span className="ml-auto text-[11px] text-neutral-400">{k.wann} · {k.von}</span>
              </div>
              <p className="mt-2 text-[12.5px] leading-snug text-neutral-600">{k.grund}</p>
              <label className="mt-2.5 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-neutral-700">
                <input type="checkbox" data-lernbeispiel={i} checked={aktiv[i]} onChange={() => setAktiv(aktiv.map((a, j) => (j === i ? !a : a)))} className="h-4 w-4 accent-violet-600" />
                Als Lernbeispiel aktiv
              </label>
            </div>
          ))}
        </div>
      </Karte>

      <div className="grid gap-6 lg:grid-cols-5">
        <Karte id="farbtafel" className="lg:col-span-3" titel="Farbtafel" untertitel={`${FARBTOENE.length} Farben · jede mit Helligkeit, Unterton und Beschreibung, die die KI kennt`} icon={<Palette size={17} />} farbe="bg-rose-100 text-rose-700">
          <div className="grid grid-cols-6 gap-2 sm:grid-cols-9">
            {FARBTOENE.map((f) => (
              <button key={f.id} type="button" data-ton={f.id} onClick={() => setAuswahl(f.id)} title={f.name} className={`rounded-xl border-2 p-1 transition ${auswahl === f.id ? "border-neutral-900 bg-neutral-50" : "border-transparent hover:border-neutral-200"}`}>
                <Straehne farben={f.farben} id={`t-${f.id}`} className="mx-auto h-14 w-7" />
                <span className="mt-0.5 block truncate text-[9.5px] text-neutral-600">{f.name}</span>
              </button>
            ))}
          </div>
        </Karte>

        <Karte className="lg:col-span-2" titel={t.name} untertitel="So beschreibt der Shop die Farbe – und so kennt sie die KI" icon={<Straehne farben={t.farben} id="detail" className="h-7 w-3.5" />} farbe="bg-neutral-50">
          <dl className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-neutral-50 p-2"><dt className="text-[10.5px] uppercase text-neutral-400">Helligkeit</dt><dd className="font-semibold">{t.l2 - t.l1 > 1.5 ? `${notation(t.l1, t.w)} → ${notation(t.l2, t.w)}` : notation((t.l1 + t.l2) / 2, t.w)}</dd></div>
            <div className="rounded-xl bg-neutral-50 p-2"><dt className="text-[10.5px] uppercase text-neutral-400">Unterton</dt><dd className="font-semibold">{unterton(t.w)}</dd></div>
            <div className="rounded-xl bg-neutral-50 p-2"><dt className="text-[10.5px] uppercase text-neutral-400">Typ</dt><dd className="truncate font-semibold">{FARBTYP_KURZ[t.typ]}</dd></div>
          </dl>
          <div className="mt-3 text-[13px] leading-snug">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400">Farbe im Detail</div>
            <p className="mt-0.5 text-neutral-700">{t.detail}</p>
            <div className="mt-2.5 text-[11px] font-semibold uppercase tracking-wide text-neutral-400">Abgrenzung</div>
            <p className="mt-0.5 text-neutral-700">{t.abgrenzung}</p>
          </div>
        </Karte>
      </div>

      <Karte titel="Abgleich mit dem Shop" untertitel="Farbdaten werden in einer Tabelle gepflegt und automatisch in den Shop übertragen" icon={<Sheet size={17} />} farbe="bg-emerald-100 text-emerald-700"
        rechts={
          <button type="button" data-sync onClick={synchronisieren} disabled={sync === "laeuft"} className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-3.5 py-1.5 text-xs font-semibold text-white disabled:opacity-60">
            {sync === "laeuft" ? <Loader2 size={13} className="animate-spin" /> : <RefreshCw size={13} />} Jetzt abgleichen
          </button>
        }>
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
          <span><span className="text-neutral-500">Quelle:</span> {SYNC.quelle}</span>
          <span><span className="text-neutral-500">Farben:</span> {SYNC.farben}</span>
          <span><span className="text-neutral-500">Felder je Farbe:</span> 7 (Helligkeit, Unterton, Typ, Grundton, Highlights, Beschreibung, Abgrenzung)</span>
          <span data-sync-status className={sync === "fertig" ? "font-semibold text-emerald-700" : ""}>
            {sync === "fertig" ? <><Check size={14} className="mr-1 inline" />Gerade abgeglichen · {SYNC.felder} Felder geprüft, 3 geändert</> : sync === "laeuft" ? "Gleiche ab …" : <>Zuletzt: {SYNC.zuletzt}</>}
          </span>
        </div>
      </Karte>
    </div>
  );
}
