"use client";

/* Chatbot-Statistik der Live-Demo: was der Bot übernimmt, wie schnell, zu welchen Themen,
   was er kostet und was er vom Team lernt. Daten: lib/live-demo/chatbot.ts (erfunden). */

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertTriangle, Bot, Check, Clock, Coins, GraduationCap, MessagesSquare, ShieldCheck, ShoppingBag, Timer } from "lucide-react";
import { KOSTEN, LERNEN, STATISTIK as S, THEMEN, VERLAUF, WAECHTER } from "@/lib/live-demo/chatbot";
import { Karte, dt } from "./ui";

const zahl = (n: number) => n.toLocaleString("de-DE");
const prozent = (n: number) => `${Math.round(n * 100)} %`;
const euro = (n: number, stellen = 2) => `${n.toLocaleString("de-DE", { minimumFractionDigits: stellen, maximumFractionDigits: stellen })} €`;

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

export default function ChatStatistik() {
  const [gelernt, setGelernt] = useState<number[]>([]);
  const kostenMax = Math.max(...KOSTEN.map((k) => k.eur));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-3xl bg-gradient-to-br from-emerald-700 via-teal-700 to-cyan-800 p-4 text-white shadow-lg md:p-5">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-white/75"><Bot size={14} /> Vom Bot erledigt</div>
          <div className="mt-2 text-3xl font-bold tabular-nums md:text-4xl">{prozent(S.automatisch)}</div>
          <div className="mt-1.5 text-[11.5px] text-white/80">
            von {zahl(S.gespraeche)} Gesprächen ({S.zeitraum}) ohne Zutun des Teams
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-white" style={{ width: prozent(S.automatisch).replace(" ", "") }} />
          </div>
        </div>
        <Kachel icon={<Timer size={13} />} farbe="bg-sky-100 text-sky-700" titel="Antwortzeit" wert={S.antwortBot} text={`im Schnitt · vorher ${S.antwortVorher}, nachts und am Wochenende noch länger`} />
        <Kachel icon={<Clock size={13} />} farbe="bg-violet-100 text-violet-700" titel="Zeit gespart" wert={`${S.stundenGespart} Std.`} text={`Arbeitszeit im Monat · ${zahl(S.uebergaben)} Gespräche gingen gezielt ans Team`} />
        <Kachel icon={<ShoppingBag size={13} />} farbe="bg-amber-100 text-amber-700" titel="Verkäufe aus Chats" wert={`${zahl(S.umsatzAusChats)} €`} text={`${S.verkaeufe} Bestellungen nach einer Produktempfehlung im Chat`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Karte className="lg:col-span-3" titel="Nachrichten pro Tag" untertitel="Grün = Bot, dunkel = Team · die Black Week kündigt sich an" icon={<MessagesSquare size={17} />} farbe="bg-emerald-100 text-emerald-700">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={VERLAUF} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#f3f4f6" vertical={false} />
                <XAxis dataKey="tag" tickFormatter={(d) => dt(String(d))} tickLine={false} axisLine={false} fontSize={11} minTickGap={20} />
                <YAxis tickLine={false} axisLine={false} fontSize={11} width={32} />
                <Tooltip
                  cursor={{ fill: "rgba(0,0,0,0.03)" }}
                  formatter={(v, n) => [zahl(Number(v)), n === "bot" ? "Bot" : "Team"]}
                  labelFormatter={(d) => dt(String(d))}
                />
                <Bar dataKey="bot" stackId="a" fill="#10b981" maxBarSize={16} isAnimationActive={false} />
                <Bar dataKey="team" stackId="a" fill="#334155" radius={[4, 4, 0, 0]} maxBarSize={16} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Karte>

        <Karte id="themen" className="lg:col-span-2" titel="Themen und was der Bot übernimmt" untertitel="Anteil der Gespräche · Balken = automatisch erledigt" icon={<Check size={17} />} farbe="bg-teal-100 text-teal-700">
          <ul className="space-y-2.5">
            {THEMEN.map((t) => (
              <li key={t.thema}>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="font-medium text-neutral-800">{t.thema} <span className="font-normal text-neutral-400">· {prozent(t.anteil)}</span></span>
                  <span className={`tabular-nums font-semibold ${t.auto >= 0.7 ? "text-emerald-700" : t.auto >= 0.3 ? "text-amber-700" : "text-neutral-500"}`}>{prozent(t.auto)}</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-neutral-100">
                  <div className={`h-full rounded-full ${t.auto >= 0.7 ? "bg-emerald-500" : t.auto >= 0.3 ? "bg-amber-400" : "bg-neutral-400"}`} style={{ width: `${t.auto * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] text-neutral-400">Reklamationen und Händleranfragen gibt der Bot bewusst ans Team: Dort entscheidet ein Mensch.</p>
        </Karte>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Karte id="lernen" className="lg:col-span-3" titel="Bot lernt vom Team" untertitel="Antworten des Teams, die oft gebraucht werden, schlägt der Bot als neues Wissen vor" icon={<GraduationCap size={17} />} farbe="bg-violet-100 text-violet-700">
          <div className="space-y-3">
            {LERNEN.map((l, i) => {
              const ok = gelernt.includes(i);
              return (
                <div key={l.frage} className={`rounded-2xl border p-3.5 transition ${ok ? "border-emerald-200 bg-emerald-50/60" : "border-neutral-200"}`}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="text-sm font-semibold text-neutral-900">„{l.frage}“</div>
                    <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10.5px] text-neutral-600">{l.haeufig}× gefragt · Antwort von {l.von}</span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-snug text-neutral-600">{l.antwort}</p>
                  <div className="mt-2.5">
                    {ok ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700"><Check size={13} /> Ins Wissen übernommen · der Bot antwortet ab jetzt selbst</span>
                    ) : (
                      <button type="button" data-lernen={i} onClick={() => setGelernt([...gelernt, i])} className="rounded-full bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-700">
                        Als Wissen übernehmen
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Karte>

        <div className="space-y-6 lg:col-span-2">
          <Karte titel="Wächter" untertitel="Meldet sich, wenn ein Mensch gebraucht wird" icon={<ShieldCheck size={17} />} farbe="bg-rose-100 text-rose-700">
            <ul className="space-y-2">
              {WAECHTER.map((w) => (
                <li key={w.titel} className="flex gap-2.5 rounded-xl border border-neutral-200 p-2.5">
                  <AlertTriangle size={15} className={`mt-0.5 shrink-0 ${w.stufe === "rot" ? "text-rose-600" : "text-amber-500"}`} />
                  <span className="min-w-0">
                    <span className="block text-[12.5px] font-semibold text-neutral-900">{w.titel} <span className="font-normal text-neutral-400">· {w.zeit}</span></span>
                    <span className="block text-[11.5px] text-neutral-500">{w.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Karte>

          <Karte titel="Kosten" untertitel={S.zeitraum} icon={<Coins size={17} />} farbe="bg-amber-100 text-amber-700">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-2xl font-bold tabular-nums">{euro(S.kostenGesamt)}</div>
                <div className="text-[11.5px] text-neutral-500">KI-Kosten gesamt</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold tabular-nums text-emerald-700">{euro(S.kostenProGespraech, 3)}</div>
                <div className="text-[11.5px] text-neutral-500">pro Gespräch</div>
              </div>
            </div>
            <ul className="mt-3 space-y-1.5">
              {KOSTEN.map((k) => (
                <li key={k.zweck} className="text-[12px]">
                  <div className="flex justify-between"><span className="text-neutral-700">{k.zweck}</span><span className="tabular-nums text-neutral-500">{euro(k.eur)}</span></div>
                  <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-neutral-100"><div className="h-full rounded-full bg-amber-400" style={{ width: `${(k.eur / kostenMax) * 100}%` }} /></div>
                </li>
              ))}
            </ul>
          </Karte>
        </div>
      </div>
    </div>
  );
}
