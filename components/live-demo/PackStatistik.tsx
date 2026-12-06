"use client";

/* Statistik des Packplatzes: Pakete pro Tag und Person, Pack-Zeit, abgefangene Fehler
   und das Archiv mit Beweisfotos. Beispieldaten: lib/live-demo/packplatz.ts. */

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Archive, Clock, PackageCheck, ShieldCheck, ShieldAlert, Timer, Users } from "lucide-react";
import { ARCHIV, ARTIKEL, FEHLSCANS, PACK_KENNZAHLEN as K, PAKETE_VERLAUF, TEAM } from "@/lib/live-demo/packplatz";
import { BeweisFoto } from "./PackBilder";
import { Karte, dt } from "./ui";

const zahl = (n: number) => n.toLocaleString("de-DE");
const prozent = (n: number, stellen = 0) => `${(n * 100).toLocaleString("de-DE", { maximumFractionDigits: stellen })} %`;

const ART = {
  variante: { text: "Falsche Variante", farbe: "bg-rose-100 text-rose-700" },
  artikel: { text: "Falscher Artikel", farbe: "bg-rose-100 text-rose-700" },
  zuviel: { text: "Zu viel gescannt", farbe: "bg-amber-100 text-amber-700" },
};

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

export default function PackStatistik() {
  const [offen, setOffen] = useState(ARCHIV[0].nr);
  const auswahl = ARCHIV.find((a) => a.nr === offen)!;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-3xl bg-gradient-to-br from-teal-700 via-teal-800 to-slate-900 p-4 text-white shadow-lg md:p-5">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-white/75"><PackageCheck size={14} /> Pakete gepackt</div>
          <div className="mt-2 text-3xl font-bold tabular-nums md:text-4xl">{zahl(K.pakete)}</div>
          <div className="mt-1.5 text-[11.5px] text-white/80">{K.zeitraum} · {zahl(K.scans)} Scans</div>
        </div>
        <Kachel icon={<Timer size={13} />} farbe="bg-sky-100 text-sky-700" titel="Ø Pack-Zeit" wert={K.packZeit} text="vom Lieferschein-Scan bis zum Versandschein" />
        <Kachel icon={<ShieldAlert size={13} />} farbe="bg-rose-100 text-rose-700" titel="Fehler abgefangen" wert={zahl(K.abgefangen)} text={`Fehlscan-Rate ${prozent(K.fehlscanQuote, 1)} · jeder davon wäre ein falsches Paket gewesen`} />
        <Kachel icon={<ShieldCheck size={13} />} farbe="bg-emerald-100 text-emerald-700" titel="„Da fehlte was“" wert={`${K.reklamationenJetzt} statt ${K.reklamationenVorher}`} text="Reklamationen im Monat, vorher und mit Packplatz – und jede mit Beweisfoto" />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Karte className="lg:col-span-3" titel="Pakete pro Tag" untertitel="Nach Person · sonntags ruht der Versand" icon={<PackageCheck size={17} />} farbe="bg-teal-100 text-teal-700">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PAKETE_VERLAUF} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#f3f4f6" vertical={false} />
                <XAxis dataKey="tag" tickFormatter={(d) => dt(String(d))} tickLine={false} axisLine={false} fontSize={11} minTickGap={18} />
                <YAxis tickLine={false} axisLine={false} fontSize={11} width={28} />
                <Tooltip cursor={{ fill: "rgba(0,0,0,0.03)" }} labelFormatter={(d) => dt(String(d))} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
                {TEAM.map((t, i) => (
                  <Bar key={t.name} dataKey={t.name} stackId="a" fill={t.farbe} maxBarSize={18} radius={i === TEAM.length - 1 ? [4, 4, 0, 0] : 0} isAnimationActive={false} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Karte>

        <Karte className="lg:col-span-2" titel="Team" untertitel={K.zeitraum} icon={<Users size={17} />} farbe="bg-sky-100 text-sky-700">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wide text-neutral-400">
                <th className="pb-2 font-medium">Person</th><th className="pb-2 text-right font-medium">Pakete</th><th className="pb-2 text-right font-medium">Ø Zeit</th><th className="pb-2 text-right font-medium">Fehlscans</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {TEAM.map((t) => (
                <tr key={t.name}>
                  <td className="py-2.5"><span className="mr-2 inline-block h-2.5 w-2.5 rounded-full" style={{ background: t.farbe }} />{t.name}</td>
                  <td className="py-2.5 text-right tabular-nums">{zahl(t.pakete)}</td>
                  <td className="py-2.5 text-right tabular-nums">{t.zeit}</td>
                  <td className="py-2.5 text-right tabular-nums">{prozent(t.fehlscans, 1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 flex items-center gap-1.5 text-[11.5px] text-neutral-500"><Clock size={12} /> Fehlscans sind gut: Der Fehler wurde am Tisch bemerkt, nicht bei der Kundin.</p>
        </Karte>
      </div>

      <Karte id="abgefangen" titel="Abgefangene Fehler" untertitel="Was ohne Scan im Paket gelandet wäre" icon={<ShieldAlert size={17} />} farbe="bg-rose-100 text-rose-700">
        <ul className="divide-y divide-neutral-100">
          {FEHLSCANS.map((f) => (
            <li key={f.wann + f.nr} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 text-sm">
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${ART[f.art].farbe}`}>{ART[f.art].text}</span>
              <span className="min-w-0 flex-1 text-neutral-800">{f.text}</span>
              <span className="text-[12px] text-neutral-400">#{f.nr} · {f.wer} · {f.wann}</span>
            </li>
          ))}
        </ul>
      </Karte>

      <Karte id="archiv" titel="Archiv mit Beweisfoto" untertitel="Jede Bestellung mit Bearbeiterin, Dauer, Scan-Verlauf und Foto" icon={<Archive size={17} />} farbe="bg-amber-100 text-amber-700">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
          <ul className="space-y-1.5">
            {ARCHIV.map((a) => (
              <li key={a.nr}>
                <button type="button" data-archiv={a.nr} onClick={() => setOffen(a.nr)} className={`flex w-full flex-wrap items-center gap-x-3 gap-y-0.5 rounded-xl border px-3 py-2.5 text-left text-sm transition ${offen === a.nr ? "border-neutral-900 bg-neutral-50" : "border-neutral-200 hover:border-neutral-400"}`}>
                  <span className="font-mono font-semibold">#{a.nr}</span>
                  <span className="min-w-0 flex-1 truncate">{a.kunde}</span>
                  <span className="text-[12px] text-neutral-500">{a.wer} · {a.zeit} · {a.dauer}</span>
                  {a.fehlscan && <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10.5px] font-semibold text-rose-700">1 Fehler abgefangen</span>}
                </button>
              </li>
            ))}
          </ul>
          <figure>
            <div className="overflow-hidden rounded-xl border border-neutral-200">
              <BeweisFoto nr={auswahl.nr} positionen={auswahl.artikel.map((id) => ({ artikel: id, menge: 1 }))} className="block h-auto w-full" />
            </div>
            <figcaption className="mt-1.5 text-[11.5px] text-neutral-500">
              Beweisfoto #{auswahl.nr} · {auswahl.artikel.map((id) => ARTIKEL[id].name).join(", ")}
            </figcaption>
          </figure>
        </div>
      </Karte>
    </div>
  );
}
