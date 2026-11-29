"use client";

/* Chat-Posteingang der Live-Demo „KI-Chatbot“. Nachbau des Posteingangs, den QonteX für
   Hairvenly gebaut hat: Gespräche aus Instagram und WhatsApp, Bot-Modi, Entwürfe zur
   Freigabe, Wächter-Hinweise, Team-Notizen. Daten: lib/live-demo/chatbot.ts (erfunden). */

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle, Bot, CalendarCheck, Check, ClipboardList, Hand, Image as ImageIcon, Loader2, MessageCircle, PackageSearch,
  Search, Send, Sparkles, StickyNote, UserRound, Wand2, BookOpen, Boxes,
} from "lucide-react";
import {
  BOT_NAME, FIRMA_KURZ, MODUS_INFO, SESSIONS, STATUS_INFO,
  type Kanal, type Modus, type Nachricht, type Session, type Status,
} from "@/lib/live-demo/chatbot";

const FILTER: Array<{ key: "alle" | "team" | "bot" | "fertig"; label: string; passt: (s: Status) => boolean }> = [
  { key: "alle", label: "Alle", passt: () => true },
  { key: "team", label: "Wartet auf dich", passt: (s) => s === "entwurf" || s === "wartet" || s === "eskaliert" },
  { key: "bot", label: "Bot aktiv", passt: (s) => s === "bot" },
  { key: "fertig", label: "Abgeschlossen", passt: (s) => s === "abgeschlossen" },
];

const DENKSCHRITTE = [
  { Icon: MessageCircle, text: "liest das ganze Gespräch" },
  { Icon: BookOpen, text: "sucht im Produktwissen" },
  { Icon: Boxes, text: "prüft Lager und Aktionen" },
  { Icon: Wand2, text: "schreibt die Antwort" },
];

function KanalBadge({ kanal, gross = false }: { kanal: Kanal; gross?: boolean }) {
  const g = gross ? "h-10 w-10 text-[11px]" : "h-5 w-5 text-[8px]";
  return kanal === "instagram" ? (
    <span className={`grid shrink-0 place-items-center rounded-full bg-gradient-to-tr from-amber-400 via-pink-500 to-violet-600 font-bold text-white ${g}`} title="Instagram">IG</span>
  ) : (
    <span className={`grid shrink-0 place-items-center rounded-full bg-emerald-500 font-bold text-white ${g}`} title="WhatsApp">WA</span>
  );
}

function Avatar({ name, kanal }: { name: string; kanal: Kanal }) {
  const init = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <span className="relative shrink-0">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-neutral-100 text-sm font-semibold text-neutral-600">{init}</span>
      <span className="absolute -bottom-0.5 -right-0.5 rounded-full ring-2 ring-white"><KanalBadge kanal={kanal} /></span>
    </span>
  );
}

function StatusChip({ s }: { s: Status }) {
  const i = STATUS_INFO[s];
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[10.5px] font-medium ring-1 ring-inset ${i.cls}`}>
      <i className={`h-1.5 w-1.5 rounded-full ${i.dot}`} /> {i.label}
    </span>
  );
}

function Blase({ m }: { m: Nachricht }) {
  const kunde = m.von === "kunde";
  return (
    <div className={`flex ${kunde ? "justify-start" : "justify-end"}`}>
      <div className={`max-w-[85%] space-y-1.5 ${kunde ? "" : "items-end"}`}>
        {!kunde && (
          <div className="flex items-center justify-end gap-1.5 text-[10.5px] font-medium text-neutral-500">
            {m.von === "bot" ? (
              <>
                <Bot size={12} className="text-emerald-600" /> {BOT_NAME} von {FIRMA_KURZ} · KI
              </>
            ) : (
              <>
                <UserRound size={12} /> {m.wer ?? "Team"}
              </>
            )}
          </div>
        )}
        {m.foto && (
          <div className="flex h-28 w-44 items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-br from-stone-200 to-stone-300 text-[11px] text-stone-600">
            <ImageIcon size={14} /> {m.foto}
          </div>
        )}
        <div
          className={`whitespace-pre-line rounded-2xl px-3.5 py-2 text-[13.5px] leading-snug ${
            kunde ? "rounded-bl-md bg-neutral-100 text-neutral-900" : m.von === "bot" ? "rounded-br-md bg-emerald-600 text-white" : "rounded-br-md bg-neutral-900 text-white"
          }`}
        >
          {m.text}
        </div>
        {m.produkte && (
          <div className="flex flex-wrap justify-end gap-2">
            {m.produkte.map((p) => (
              <div key={p.name} className="flex w-64 items-center gap-2.5 rounded-xl border border-neutral-200 bg-white p-2 text-left shadow-sm">
                <span className={`h-11 w-11 shrink-0 rounded-lg bg-gradient-to-br ${p.farbe}`} />
                <span className="min-w-0">
                  <span className="line-clamp-2 block text-[12px] font-semibold leading-tight text-neutral-900">{p.name}</span>
                  <span className="block text-[11px] text-neutral-500">{p.preis} · {p.lager}</span>
                </span>
              </div>
            ))}
          </div>
        )}
        {m.aktion && (
          <div className="flex justify-end">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-medium text-sky-800 ring-1 ring-inset ring-sky-200">
              {m.aktion.art === "termin" ? <CalendarCheck size={12} /> : m.aktion.art === "warteliste" ? <ClipboardList size={12} /> : m.aktion.art === "bestellung" ? <PackageSearch size={12} /> : <Hand size={12} />}
              {m.aktion.text}
            </span>
          </div>
        )}
        {m.quellen && (
          <div className="flex flex-wrap justify-end gap-1 text-[10px] text-neutral-400">
            {m.quellen.map((q) => (
              <span key={q} className="rounded-md bg-neutral-50 px-1.5 py-0.5 ring-1 ring-inset ring-neutral-200">{q}</span>
            ))}
          </div>
        )}
        <div className={`text-[10px] text-neutral-400 ${kunde ? "" : "text-right"}`}>{m.zeit}</div>
      </div>
    </div>
  );
}

export default function ChatPosteingang() {
  const [sessions, setSessions] = useState<Session[]>(() => SESSIONS.map((s) => ({ ...s, nachrichten: [...s.nachrichten] })));
  const [aktivId, setAktivId] = useState("jule");
  const [filter, setFilter] = useState<(typeof FILTER)[number]["key"]>("alle");
  const [denkt, setDenkt] = useState<number | null>(null); // Schritt der Simulation
  const [tippt, setTippt] = useState<string | null>(null); // Text, der gerade erscheint
  const [ueberarbeitet, setUeberarbeitet] = useState(false);
  const [eingabe, setEingabe] = useState("");
  const [hinweis, setHinweis] = useState<string | null>(null);
  const verlaufRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number[]>([]);

  const aktiv = sessions.find((s) => s.id === aktivId)!;
  const liste = useMemo(() => sessions.filter((s) => FILTER.find((f) => f.key === filter)!.passt(s.status)), [sessions, filter]);
  const zaehler = (k: (typeof FILTER)[number]["key"]) => sessions.filter((s) => FILTER.find((f) => f.key === k)!.passt(s.status)).length;

  const aendern = (id: string, f: (s: Session) => Session) => setSessions((alt) => alt.map((s) => (s.id === id ? f(s) : s)));

  useEffect(() => {
    verlaufRef.current?.scrollTo({ top: verlaufRef.current.scrollHeight, behavior: "smooth" });
  }, [aktiv.nachrichten.length, denkt, tippt, aktivId]);
  useEffect(() => () => timer.current.forEach((t) => clearTimeout(t)), []);
  useEffect(() => {
    if (!hinweis) return;
    const t = window.setTimeout(() => setHinweis(null), 2600);
    return () => clearTimeout(t);
  }, [hinweis]);

  const spaeter = (ms: number, f: () => void) => timer.current.push(window.setTimeout(f, ms));

  /** Kundin schreibt, Bot denkt sichtbar nach und tippt die Antwort. */
  function simulieren() {
    const sim = aktiv.simulation;
    if (!sim || denkt !== null || tippt !== null) return;
    const id = aktiv.id;
    aendern(id, (s) => ({ ...s, nachrichten: [...s.nachrichten, sim.kunde], simulation: undefined, ungelesen: false }));
    DENKSCHRITTE.forEach((_, i) => spaeter(500 + i * 650, () => setDenkt(i)));
    const start = 500 + DENKSCHRITTE.length * 650;
    const woerter = sim.bot.text.split(" ");
    woerter.forEach((_, i) => spaeter(start + i * 55, () => { setDenkt(null); setTippt(woerter.slice(0, i + 1).join(" ")); }));
    spaeter(start + woerter.length * 55 + 250, () => {
      setTippt(null);
      aendern(id, (s) => ({ ...s, nachrichten: [...s.nachrichten, sim.bot] }));
    });
  }

  function freigeben() {
    const e = aktiv.entwurf;
    if (!e) return;
    aendern(aktiv.id, (s) => ({
      ...s,
      nachrichten: [...s.nachrichten, { von: "bot", text: e.text, zeit: "09:06", quellen: [...(e.quellen ?? []), "freigegeben von Jana"] }],
      entwurf: undefined,
      waechter: undefined,
      wartet: undefined,
      status: "abgeschlossen",
    }));
    setHinweis("Gesendet · Ersatzlieferung als Aufgabe im Packplatz angelegt");
  }

  function variante(k: string) {
    const e = aktiv.entwurf;
    if (!e) return;
    setUeberarbeitet(true);
    spaeter(700, () => {
      setUeberarbeitet(false);
      aendern(aktiv.id, (s) => (s.entwurf ? { ...s, entwurf: { ...s.entwurf, text: s.entwurf.varianten[k] } } : s));
    });
  }

  function senden() {
    const t = eingabe.trim();
    if (!t) return;
    aendern(aktiv.id, (s) => ({ ...s, nachrichten: [...s.nachrichten, { von: "team", wer: "Jana", text: t, zeit: "09:07" }], wartet: undefined, status: s.status === "eskaliert" || s.status === "wartet" ? "abgeschlossen" : s.status }));
    setEingabe("");
  }

  return (
    <div className="relative grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-3xl border border-neutral-200/70 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)] lg:h-[calc(100vh-210px)] lg:min-h-[620px] lg:grid-cols-[300px_minmax(0,1fr)_280px]">
      {/* Liste */}
      <div className="flex min-h-0 flex-col border-b border-neutral-200 lg:border-b-0 lg:border-r">
        <div className="space-y-3 border-b border-neutral-100 p-3">
          <div className="flex items-center gap-2 rounded-xl bg-neutral-50 px-3 py-2 text-sm text-neutral-400">
            <Search size={14} /> Gespräche durchsuchen
          </div>
          <div className="flex flex-wrap gap-1">
            {FILTER.map((f) => (
              <button
                key={f.key}
                type="button"
                data-filter={f.key}
                onClick={() => setFilter(f.key)}
                className={`rounded-full px-2.5 py-1 text-[11.5px] font-medium transition ${filter === f.key ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"}`}
              >
                {f.label} <span className="opacity-60">{zaehler(f.key)}</span>
              </button>
            ))}
          </div>
        </div>
        <ul className="min-h-0 flex-1 overflow-y-auto max-lg:max-h-72">
          {liste.map((s) => {
            const letzte = s.nachrichten[s.nachrichten.length - 1];
            return (
              <li key={s.id}>
                <button
                  type="button"
                  data-session={s.id}
                  onClick={() => {
                    setAktivId(s.id);
                    aendern(s.id, (x) => ({ ...x, ungelesen: false }));
                  }}
                  className={`flex w-full gap-3 border-b border-neutral-100 px-3 py-3 text-left transition ${s.id === aktivId ? "bg-emerald-50/60" : "hover:bg-neutral-50"}`}
                >
                  <Avatar name={s.name} kanal={s.kanal} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className={`truncate text-sm ${s.ungelesen ? "font-semibold text-neutral-900" : "font-medium text-neutral-800"}`}>{s.name}</span>
                      <span className="shrink-0 text-[10.5px] text-neutral-400">{letzte.zeit}</span>
                    </span>
                    <span className="mt-0.5 block truncate text-[12px] text-neutral-500">
                      {letzte.von === "bot" ? `${BOT_NAME}: ` : letzte.von === "team" ? "Team: " : ""}
                      {letzte.foto ? "📷 " : ""}
                      {letzte.text}
                    </span>
                    <span className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <StatusChip s={s.status} />
                      <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10.5px] text-neutral-600">{s.kategorie}</span>
                      {s.wartet && <span className="text-[10.5px] font-medium text-amber-700">wartet {s.wartet} Min.</span>}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Gespräch */}
      <div id="gespraech" className="flex min-h-0 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 px-4 py-3">
          <div className="flex items-center gap-3">
            <KanalBadge kanal={aktiv.kanal} gross />
            <div>
              <div className="text-sm font-semibold text-neutral-900">{aktiv.name}</div>
              <div className="text-[11.5px] text-neutral-500">
                {aktiv.handle} · {aktiv.kanal === "instagram" ? "Instagram" : "WhatsApp"}
              </div>
            </div>
          </div>
          {aktiv.simulation && (
            <button
              type="button"
              data-simulieren
              onClick={simulieren}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <Sparkles size={13} /> Kundin schreibt weiter (Demo)
            </button>
          )}
        </div>

        <div ref={verlaufRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-white to-neutral-50/60 px-4 py-5 max-lg:max-h-[520px]">
          {aktiv.nachrichten.map((m, i) => (
            <Blase key={i} m={m} />
          ))}

          {/* Bot denkt sichtbar nach */}
          {denkt !== null && (
            <div className="flex justify-end" data-denkt>
              <div className="w-64 space-y-1.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-[12px] text-emerald-900">
                <div className="flex items-center gap-1.5 font-semibold"><Bot size={13} /> {BOT_NAME} arbeitet …</div>
                {DENKSCHRITTE.map((d, i) => (
                  <div key={d.text} className={`flex items-center gap-2 transition ${i <= denkt ? "opacity-100" : "opacity-30"}`}>
                    {i < denkt ? <Check size={12} className="text-emerald-600" /> : i === denkt ? <Loader2 size={12} className="animate-spin" /> : <d.Icon size={12} />}
                    {d.text}
                  </div>
                ))}
              </div>
            </div>
          )}
          {tippt !== null && <Blase m={{ von: "bot", text: tippt, zeit: "gerade eben" }} />}

          {/* Entwurf zur Freigabe */}
          {aktiv.entwurf && (
            <div className="ml-auto max-w-[90%] rounded-2xl border-2 border-dashed border-violet-300 bg-violet-50/70 p-3.5" data-entwurf>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-violet-700">
                <Sparkles size={13} /> Bot-Entwurf wartet auf Freigabe
              </div>
              <p className={`mt-2 text-[13.5px] leading-snug text-neutral-900 transition ${ueberarbeitet ? "animate-pulse opacity-40" : ""}`}>{aktiv.entwurf.text}</p>
              {aktiv.entwurf.quellen && (
                <div className="mt-2 flex flex-wrap gap-1 text-[10px] text-violet-700/80">
                  {aktiv.entwurf.quellen.map((q) => (
                    <span key={q} className="rounded-md bg-white px-1.5 py-0.5 ring-1 ring-inset ring-violet-200">{q}</span>
                  ))}
                </div>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <button type="button" data-freigeben onClick={freigeben} className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-700">
                  <Send size={12} /> Freigeben & senden
                </button>
                <span className="ml-1 text-[11px] text-violet-700/80">Überarbeiten:</span>
                {Object.keys(aktiv.entwurf.varianten).map((k) => (
                  <button key={k} type="button" data-variante={k} onClick={() => variante(k)} className="rounded-full bg-white px-2.5 py-1 text-[11.5px] font-medium text-violet-800 ring-1 ring-inset ring-violet-200 hover:bg-violet-100">
                    {k}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-neutral-100 p-3">
          <div className="mb-2 text-[11px] text-neutral-500">{MODUS_INFO[aktiv.modus].text}</div>
          <div className="flex items-end gap-2">
            <textarea
              value={eingabe}
              onChange={(e) => setEingabe(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  senden();
                }
              }}
              rows={1}
              placeholder="Als Team antworten …"
              className="min-h-10 flex-1 resize-none rounded-xl border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-neutral-400"
            />
            <button type="button" onClick={senden} className="grid h-10 w-10 place-items-center rounded-xl bg-neutral-900 text-white hover:bg-neutral-700" aria-label="Senden">
              <Send size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Seitenspalte */}
      <div className="min-h-0 space-y-4 overflow-y-auto border-t border-neutral-200 bg-neutral-50/50 p-4 lg:border-l lg:border-t-0">
        <div>
          <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-neutral-500">Bot-Modus</div>
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-neutral-100 p-1 text-[11px] font-medium" role="group" aria-label="Bot-Modus">
            {(Object.keys(MODUS_INFO) as Modus[]).map((m) => (
              <button
                key={m}
                type="button"
                data-modus={m}
                aria-pressed={aktiv.modus === m}
                onClick={() => aendern(aktiv.id, (s) => ({ ...s, modus: m }))}
                className={`rounded-lg px-1.5 py-1.5 transition ${aktiv.modus === m ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500 hover:text-neutral-900"}`}
              >
                {MODUS_INFO[m].label}
              </button>
            ))}
          </div>
        </div>

        {aktiv.waechter && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3 text-rose-900" data-waechter>
            <div className="flex items-center gap-1.5 text-[12px] font-semibold"><AlertTriangle size={14} /> Wächter: Mitarbeiter benötigt</div>
            <div className="mt-1 text-[12.5px] font-medium">{aktiv.waechter.titel}</div>
            <p className="mt-0.5 text-[11.5px] leading-snug text-rose-800/80">{aktiv.waechter.text}</p>
          </div>
        )}

        <div className="rounded-2xl border border-neutral-200 bg-white p-3 text-[12px]">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-neutral-500">Kundin</div>
          <dl className="space-y-1">
            <div className="flex justify-between gap-2"><dt className="text-neutral-500">Kanal</dt><dd className="font-medium">{aktiv.kanal === "instagram" ? "Instagram" : "WhatsApp"}</dd></div>
            <div className="flex justify-between gap-2"><dt className="text-neutral-500">Kategorie</dt><dd className="font-medium">{aktiv.kategorie}</dd></div>
            <div className="flex justify-between gap-2"><dt className="text-neutral-500">Status</dt><dd><StatusChip s={aktiv.status} /></dd></div>
            <div className="flex justify-between gap-2"><dt className="text-neutral-500">Bestellungen</dt><dd className="font-medium">{aktiv.id === "sabine" ? "4 · zuletzt NL-10482" : aktiv.id === "pia" ? "2 · zuletzt NL-10471" : "—"}</dd></div>
          </dl>
        </div>

        {aktiv.notiz && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-[12px] text-amber-900">
            <div className="flex items-center gap-1.5 font-semibold"><StickyNote size={13} /> Team-Notiz · {aktiv.notiz.wer}</div>
            <p className="mt-1 leading-snug">{aktiv.notiz.text}</p>
          </div>
        )}

        <div className="rounded-2xl border border-neutral-200 bg-white p-3 text-[11.5px] leading-snug text-neutral-500">
          <div className="mb-1 flex items-center gap-1.5 font-semibold text-neutral-700"><Bot size={13} /> So arbeitet {BOT_NAME}</div>
          Antwortet nur mit Wissen aus Produktdaten, Lager, Bestellungen und den Regeln des Teams. Was sie nicht sicher weiß, gibt sie ans Team.
        </div>
      </div>

      {hinweis && (
        <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-neutral-900 px-4 py-2 text-xs font-medium text-white shadow-lg" role="status">
          <Check size={13} className="mr-1 inline" /> {hinweis}
        </div>
      )}
    </div>
  );
}
