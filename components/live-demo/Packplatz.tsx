"use client";

/* Packplatz der Live-Demo: Lieferschein scannen, jeden Artikel scannen (grün = richtig,
   rot = falscher Artikel oder falsche Variante), Beweisfoto, Versand an Shopify melden.
   Beispieldaten: lib/live-demo/packplatz.ts. Statt eines echten Scanners klickt man die Ware
   auf dem Packtisch an oder tippt den Barcode ein (ein Handscanner „tippt“ genauso). */

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Camera, Check, CircleAlert, MapPin, PackageCheck, Printer, QrCode, ScanBarcode, ScanLine, Smartphone, Store, Truck } from "lucide-react";
import { ARTIKEL, BEARBEITERIN, BESTELLUNGEN, HEUTE_VERSENDET, type Bestellung } from "@/lib/live-demo/packplatz";
import { BeweisFoto, Produkt, Strichcode } from "./PackBilder";

type Status = "offen" | "packen" | "versendet";
type Stand = { status: Status; scans: Record<string, number>; foto: boolean; adresse: string; warnung?: string };
type Flash = { art: "ok" | "falsch" | "zuviel"; titel: string; text?: string } | null;
type Eintrag = { zeit: string; art: "ok" | "falsch" | "zuviel" | "info"; text: string };

const KONFETTI = Array.from({ length: 46 }, (_, i) => ({
  links: (i * 37) % 100,
  verzoegerung: ((i * 13) % 10) / 10,
  dauer: 2.2 + ((i * 7) % 10) / 10,
  farbe: ["#10b981", "#f59e0b", "#6366f1", "#ec4899", "#06b6d4"][i % 5],
  drehung: (i * 47) % 360,
}));

function piep(ok: boolean) {
  try {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = ok ? 1250 : 220;
    o.type = ok ? "sine" : "square";
    g.gain.value = 0.06;
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + (ok ? 0.09 : 0.35));
    o.onended = () => ctx.close();
  } catch {
    /* ohne Ton weiter */
  }
}

const fertigPos = (b: Bestellung, s: Stand) => b.positionen.every((p) => (s.scans[p.artikel] ?? 0) >= p.menge);
const stueck = (b: Bestellung) => b.positionen.reduce((n, p) => n + p.menge, 0);
const gescannt = (b: Bestellung, s: Stand) => b.positionen.reduce((n, p) => n + Math.min(p.menge, s.scans[p.artikel] ?? 0), 0);

export default function Packplatz() {
  const [staende, setStaende] = useState<Record<string, Stand>>(() =>
    Object.fromEntries(BESTELLUNGEN.map((b) => [b.nr, { status: "offen", scans: {}, foto: false, adresse: b.adresse, warnung: b.adresseWarnung }])),
  );
  const [aktivNr, setAktivNr] = useState<string | null>(null);
  const [flash, setFlash] = useState<Flash>(null);
  const [verlauf, setVerlauf] = useState<Eintrag[]>([]);
  const [ean, setEan] = useState("");
  const [fotoLaeuft, setFotoLaeuft] = useState(false);
  const [versand, setVersand] = useState<"ruht" | "laeuft">("ruht");
  const [feier, setFeier] = useState<string | null>(null);
  const [versendet, setVersendet] = useState(HEUTE_VERSENDET);
  const minuten = useRef(2);
  const timer = useRef<ReturnType<typeof setTimeout>[]>([]);
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => timer.current.forEach(clearTimeout), []);
  const spaeter = (ms: number, f: () => void) => timer.current.push(setTimeout(f, ms));
  const uhr = () => {
    minuten.current += 1;
    return `10:${String(minuten.current).padStart(2, "0")}`;
  };

  const aktiv = BESTELLUNGEN.find((b) => b.nr === aktivNr) ?? null;
  const stand = aktiv ? staende[aktiv.nr] : null;
  const komplett = aktiv && stand ? fertigPos(aktiv, stand) : false;
  const naechste = aktiv && stand ? aktiv.positionen.find((p) => (stand.scans[p.artikel] ?? 0) < p.menge) : undefined;
  const offene = BESTELLUNGEN.filter((b) => staende[b.nr].status !== "versendet");

  function zeige(f: NonNullable<Flash>) {
    setFlash(f);
    if (flashTimer.current) clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(null), f.art === "ok" ? 900 : 2600);
  }
  const notiere = (e: Omit<Eintrag, "zeit">) => setVerlauf((v) => [{ zeit: uhr(), ...e }, ...v].slice(0, 8));
  const aendere = (nr: string, f: (s: Stand) => Stand) => setStaende((alt) => ({ ...alt, [nr]: f(alt[nr]) }));

  function starte(nr: string) {
    setAktivNr(nr);
    setVerlauf([]);
    aendere(nr, (s) => ({ ...s, status: "packen" }));
    piep(true);
    notiere({ art: "info", text: `Lieferschein ${nr} gescannt · Packen gestartet von ${BEARBEITERIN}` });
  }

  function lieferscheinScannen() {
    const b = offene.find((o) => staende[o.nr].status === "offen") ?? offene[0];
    if (b) starte(b.nr);
  }

  function scanne(id: string) {
    if (!aktiv || !stand) return;
    const a = ARTIKEL[id];
    const pos = aktiv.positionen.find((p) => p.artikel === id);
    if (!pos) {
      piep(false);
      const verwandt = aktiv.positionen.map((p) => ARTIKEL[p.artikel]).find((x) => x.name === a.name);
      if (verwandt) {
        zeige({ art: "falsch", titel: "Falsche Variante!", text: `${a.name} ${a.variante} gescannt – bestellt ist ${verwandt.variante}. Packung prüfen!` });
        notiere({ art: "falsch", text: `Falsche Variante: ${a.name} ${a.variante} statt ${verwandt.variante}` });
      } else {
        zeige({ art: "falsch", titel: "Falscher Artikel!", text: `${a.name} gehört nicht zu dieser Bestellung.` });
        notiere({ art: "falsch", text: `Falscher Artikel: ${a.name} ${a.variante}` });
      }
      return;
    }
    const schon = stand.scans[id] ?? 0;
    if (schon >= pos.menge) {
      piep(false);
      zeige({ art: "zuviel", titel: "Schon vollständig", text: `${a.name}: ${pos.menge} von ${pos.menge} sind bereits gescannt.` });
      notiere({ art: "zuviel", text: `Zu viel: ${a.name} (${pos.menge} bestellt)` });
      return;
    }
    piep(true);
    aendere(aktiv.nr, (s) => ({ ...s, scans: { ...s.scans, [id]: schon + 1 } }));
    zeige({ art: "ok", titel: "Korrekt", text: `${a.name} · ${schon + 1} von ${pos.menge}` });
    notiere({ art: "ok", text: `${a.name} ${a.variante} (${schon + 1}/${pos.menge})` });
  }

  function eanAbschicken(e: React.FormEvent) {
    e.preventDefault();
    const code = ean.trim();
    setEan("");
    if (!code) return;
    if (!aktiv) {
      const b = BESTELLUNGEN.find((x) => code.toUpperCase().includes(x.nr.slice(3)));
      if (b) starte(b.nr);
      return;
    }
    const a = Object.values(ARTIKEL).find((x) => x.ean === code);
    if (a) scanne(a.id);
    else {
      piep(false);
      zeige({ art: "falsch", titel: "Barcode unbekannt", text: `${code} gehört zu keinem Artikel im Shop.` });
      notiere({ art: "falsch", text: `Unbekannter Barcode ${code}` });
    }
  }

  function fotoAufnehmen() {
    if (!aktiv) return;
    setFotoLaeuft(true);
    spaeter(1400, () => {
      setFotoLaeuft(false);
      aendere(aktiv.nr, (s) => ({ ...s, foto: true }));
      notiere({ art: "info", text: "Beweisfoto von der iPhone-Station übernommen" });
    });
  }

  function adresseErgaenzen() {
    if (!aktiv) return;
    aendere(aktiv.nr, (s) => ({ ...s, adresse: "Am Wall 117, 28195 Bremen", warnung: undefined }));
    notiere({ art: "info", text: "Lieferadresse ergänzt und in Shopify gespeichert" });
  }

  function versenden() {
    if (!aktiv) return;
    const nr = aktiv.nr;
    setVersand("laeuft");
    spaeter(1500, () => {
      setVersand("ruht");
      aendere(nr, (s) => ({ ...s, status: "versendet" }));
      setVersendet((v) => v + 1);
      setFeier(nr);
      setAktivNr(null);
      setVerlauf([]);
      spaeter(3600, () => setFeier(null));
    });
  }

  const tischWare = aktiv ? [...new Set([...aktiv.positionen.map((p) => p.artikel), ...(aktiv.stoerer ? [aktiv.stoerer] : [])])] : [];
  // Störer nicht immer ganz hinten, damit er auffällt
  if (aktiv?.stoerer && tischWare.length > 2) tischWare.splice(1, 0, tischWare.pop()!);

  return (
    <div className="grid gap-6 lg:grid-cols-[19rem_minmax(0,1fr)]">
      <style>{`@keyframes fallen{0%{transform:translateY(-10vh) rotate(0)}100%{transform:translateY(105vh) rotate(720deg)}}@keyframes auf{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}`}</style>

      {/* ---------- Bestellungen ---------- */}
      <aside className="space-y-4">
        <div className="rounded-3xl bg-gradient-to-br from-teal-700 via-teal-800 to-slate-900 p-5 text-white shadow-lg">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-white/70"><Truck size={14} /> Heute versendet</div>
          <div className="mt-1 text-4xl font-bold tabular-nums" data-versendet>{versendet}</div>
          <div className="text-[11.5px] text-white/75">{offene.length} Bestellungen warten aufs Packen</div>
          <button type="button" data-lieferschein onClick={lieferscheinScannen} disabled={!!aktiv || offene.length === 0} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-teal-900 shadow hover:bg-teal-50 disabled:opacity-40">
            <QrCode size={16} /> Lieferschein scannen
          </button>
        </div>

        <div className="rounded-3xl border border-neutral-200/70 bg-white p-3 shadow-sm">
          <div className="px-2 pb-2 pt-1 text-xs font-semibold uppercase tracking-wide text-neutral-400">Offene Bestellungen</div>
          <ul className="space-y-1.5">
            {BESTELLUNGEN.map((b) => {
              const s = staende[b.nr];
              const ist = aktivNr === b.nr;
              return (
                <li key={b.nr}>
                  <button
                    type="button"
                    data-bestellung={b.nr}
                    disabled={s.status === "versendet" || (!!aktivNr && !ist)}
                    onClick={() => !aktivNr && starte(b.nr)}
                    className={`w-full rounded-2xl border px-3 py-2.5 text-left transition ${ist ? "border-teal-600 bg-teal-50" : s.status === "versendet" ? "border-transparent bg-neutral-50 opacity-60" : "border-neutral-200 hover:border-neutral-400 disabled:hover:border-neutral-200"}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[13px] font-semibold">#{b.nr}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${s.status === "versendet" ? "bg-emerald-100 text-emerald-700" : s.status === "packen" ? "bg-teal-600 text-white" : "bg-neutral-100 text-neutral-600"}`}>
                        {s.status === "versendet" ? "Versendet" : s.status === "packen" ? "In Bearbeitung" : "Offen"}
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-[12.5px] text-neutral-700">
                      {b.gewerbe && <Store size={12} className="text-violet-600" />}
                      <span className="truncate">{b.kunde}</span>
                      <span className="text-neutral-400">· {stueck(b)} Artikel</span>
                    </div>
                    {s.warnung && s.status !== "versendet" && <div className="mt-1 flex items-center gap-1 text-[11px] font-medium text-rose-600"><AlertTriangle size={11} /> Hausnummer fehlt</div>}
                    {s.status === "packen" && (
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-teal-100"><div className="h-full rounded-full bg-teal-600 transition-all" style={{ width: `${(gescannt(b, s) / stueck(b)) * 100}%` }} /></div>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>

      {/* ---------- Pack-Ansicht ---------- */}
      <section id="packen" className="relative min-w-0 overflow-hidden rounded-3xl border border-neutral-200/70 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)]">
        {flash && (
          <div data-flash={flash.art} className={`pointer-events-none absolute inset-0 z-20 grid place-items-center p-6 text-center text-white ${flash.art === "ok" ? "bg-emerald-600/90" : flash.art === "falsch" ? "bg-rose-600/95" : "bg-amber-500/95"}`}>
            <div style={{ animation: "auf .18s ease-out" }}>
              {flash.art === "ok" ? <Check size={64} className="mx-auto" /> : <CircleAlert size={64} className="mx-auto" />}
              <div className="mt-2 text-3xl font-bold">{flash.titel}</div>
              {flash.text && <div className="mx-auto mt-2 max-w-md text-lg">{flash.text}</div>}
            </div>
          </div>
        )}

        {!aktiv || !stand ? (
          <div className="grid min-h-[34rem] place-items-center p-8 text-center">
            <div>
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-teal-50 text-teal-700"><ScanLine size={40} /></div>
              <div className="mt-4 text-xl font-semibold">Bereit. Lieferschein scannen, um zu starten.</div>
              <p className="mx-auto mt-1 max-w-sm text-sm text-neutral-500">Der QR-Code auf dem Lieferschein öffnet die Bestellung. Danach wird jeder Artikel gescannt.</p>
              <form onSubmit={eanAbschicken} className="mx-auto mt-5 flex max-w-xs gap-2">
                <input value={ean} onChange={(e) => setEan(e.target.value)} placeholder="oder Bestellnummer eingeben" className="min-w-0 flex-1 rounded-full border border-neutral-300 px-4 py-2 text-sm" />
              </form>
            </div>
          </div>
        ) : (
          <div className="p-4 md:p-6">
            {/* Kopf */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-mono text-2xl font-bold">#{aktiv.nr}</h2>
                  {aktiv.gewerbe && <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-semibold text-violet-700"><Store size={11} /> Gewerbekunde · Rechnung liegt bei</span>}
                </div>
                <div className="mt-0.5 text-sm text-neutral-700">{aktiv.kunde} · bestellt {aktiv.datum}</div>
                <div className={`mt-0.5 flex items-center gap-1 text-[12.5px] ${stand.warnung ? "font-medium text-rose-600" : "text-neutral-500"}`}><MapPin size={12} /> {stand.adresse}</div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold tabular-nums">{gescannt(aktiv, stand)}<span className="text-neutral-300">/{stueck(aktiv)}</span></div>
                <div className="text-[11px] text-neutral-500">Artikel gescannt</div>
              </div>
            </div>
            {aktiv.notiz && <div className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-[12.5px] text-amber-900"><span className="font-semibold">Notiz:</span> {aktiv.notiz}</div>}

            {/* Als Nächstes */}
            {!komplett && naechste && (
              <div className="mt-4 flex items-center gap-4 rounded-2xl bg-slate-900 p-4 text-white" data-naechstes>
                <Produkt a={ARTIKEL[naechste.artikel]} className="h-14 w-14 shrink-0 rounded-xl bg-white/10 p-1" />
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-teal-300">Scanne als Nächstes</div>
                  <div className="truncate text-lg font-semibold">{ARTIKEL[naechste.artikel].name}</div>
                  <div className="text-sm text-white/70">{ARTIKEL[naechste.artikel].variante} · noch {naechste.menge - (stand.scans[naechste.artikel] ?? 0)} Stück</div>
                </div>
              </div>
            )}

            {/* Positionen */}
            <ul className="mt-4 divide-y divide-neutral-100 rounded-2xl border border-neutral-200" data-positionen>
              {aktiv.positionen.map((p) => {
                const a = ARTIKEL[p.artikel];
                const n = stand.scans[p.artikel] ?? 0;
                const ok = n >= p.menge;
                return (
                  <li key={p.artikel} className={`flex items-center gap-3 px-3 py-2.5 transition ${ok ? "bg-emerald-50/60" : ""}`}>
                    <Produkt a={a} className="h-10 w-10 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium">{a.name}</div>
                      <div className="text-[11.5px] text-neutral-500">{a.variante} · EAN {a.ean}</div>
                    </div>
                    <span className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-semibold tabular-nums ${ok ? "bg-emerald-500 text-white" : "bg-neutral-100 text-neutral-700"}`}>
                      {ok && <Check size={14} />} {n}/{p.menge}
                    </span>
                  </li>
                );
              })}
            </ul>

            {!komplett ? (
              <>
                {/* Packtisch */}
                <div className="mt-5 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold">Auf dem Packtisch</div>
                    <div className="text-[11.5px] text-neutral-500">Zum Scannen antippen, in echt mit Handscanner oder Handy-Kamera</div>
                  </div>
                  <form onSubmit={eanAbschicken} className="flex gap-2">
                    <input value={ean} onChange={(e) => setEan(e.target.value)} data-ean placeholder="Barcode eintippen" inputMode="numeric" className="w-40 rounded-full border border-neutral-300 px-3 py-1.5 text-sm" />
                  </form>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {tischWare.map((id) => {
                    const a = ARTIKEL[id];
                    return (
                      <button key={id} type="button" data-scan={id} onClick={() => scanne(id)} className="group rounded-2xl border border-neutral-200 bg-[#f7f3ec] p-3 text-left transition hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-md">
                        <Produkt a={a} className="mx-auto h-16 w-16" />
                        <div className="mt-1 truncate text-[12.5px] font-medium">{a.name}</div>
                        <div className="text-[11px] text-neutral-500">{a.variante}</div>
                        <Strichcode ean={a.ean} className="mt-1.5 h-5 w-full" />
                        <div className="mt-0.5 text-center font-mono text-[9.5px] tracking-wider text-neutral-500">{a.ean}</div>
                        <div className="mt-2 flex items-center justify-center gap-1 rounded-full bg-white py-1 text-[11px] font-semibold text-teal-800 group-hover:bg-teal-600 group-hover:text-white"><ScanBarcode size={12} /> Scannen</div>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="mt-5 space-y-4" data-komplett>
                <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"><PackageCheck size={18} /> Alle Artikel sind bestätigt ✓</div>

                {/* Beweisfoto */}
                <div className="grid gap-4 rounded-2xl border border-neutral-200 p-4 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
                  <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
                    {stand.foto ? (
                      <BeweisFoto nr={aktiv.nr} positionen={aktiv.positionen} className="block h-auto w-full" />
                    ) : (
                      <div className="grid aspect-[4/3] place-items-center text-neutral-400">{fotoLaeuft ? <span className="text-sm">Foto kommt …</span> : <Camera size={32} />}</div>
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Beweisfoto: Ware neben der Rechnung</div>
                    <p className="mt-1 text-[12.5px] leading-snug text-neutral-600">
                      Ein iPhone liegt fest an der Station. Ein Tipp aufs Display, und das Foto landet bei genau dieser Bestellung. Hilft, wenn später jemand sagt: „Da fehlte etwas.“
                    </p>
                    {!stand.foto && (
                      <button type="button" data-foto onClick={fotoAufnehmen} disabled={fotoLaeuft} className="mt-3 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
                        <Smartphone size={15} /> {fotoLaeuft ? "Warte auf iPhone …" : "Foto an der iPhone-Station aufnehmen"}
                      </button>
                    )}
                    {stand.foto && <div className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700"><Check size={15} /> Foto gespeichert</div>}
                  </div>
                </div>

                {/* Versand */}
                {stand.foto && (
                  <div className="rounded-2xl border-2 border-teal-600 p-4" data-versand>
                    {stand.warnung ? (
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-start gap-2 text-sm text-rose-700"><AlertTriangle size={18} className="mt-0.5 shrink-0" /><span><span className="font-semibold">Adresse unvollständig.</span> {stand.warnung}</span></div>
                        <button type="button" data-adresse onClick={adresseErgaenzen} className="rounded-full bg-rose-600 px-4 py-2 text-sm font-semibold text-white">Hausnummer ergänzen</button>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="text-sm font-semibold">Karton schließen, dann hier abschließen</div>
                          <div className="text-[12px] text-neutral-500">Druckt den DHL-Versandschein und meldet die Bestellung in Shopify als versendet.</div>
                        </div>
                        <button type="button" data-versenden onClick={versenden} disabled={versand === "laeuft"} className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-teal-800 disabled:opacity-70">
                          <Printer size={16} /> {versand === "laeuft" ? "Wird versendet …" : "Versandschein drucken"}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Verlauf */}
            {verlauf.length > 0 && (
              <div className="mt-5">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400">Scan-Verlauf</div>
                <ul className="mt-1.5 space-y-1 text-[12px]">
                  {verlauf.map((e, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="w-10 shrink-0 tabular-nums text-neutral-400">{e.zeit}</span>
                      <span className={e.art === "ok" ? "text-emerald-700" : e.art === "falsch" ? "font-medium text-rose-600" : e.art === "zuviel" ? "text-amber-600" : "text-neutral-600"}>{e.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Feier nach dem Versand */}
      {feier && (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden bg-slate-900/15" data-feier>
          {KONFETTI.map((k, i) => (
            <span key={i} className="absolute top-0 block h-4 w-2.5 rounded-sm" style={{ left: `${k.links}%`, background: k.farbe, transform: `rotate(${k.drehung}deg)`, animation: `fallen ${k.dauer}s ${k.verzoegerung}s ease-in forwards` }} />
          ))}
          <div className="absolute inset-0 grid place-items-center">
            <div className="rounded-3xl bg-white/95 px-10 py-8 text-center shadow-2xl" style={{ animation: "auf .35s ease-out" }}>
              <div className="text-5xl">🎉</div>
              <div className="mt-2 text-3xl font-bold">Gut gemacht, {BEARBEITERIN}!</div>
              <div className="mt-1 text-neutral-600">#{feier} ist in Shopify als versendet markiert. Die Kundin bekommt die Sendungsnummer.</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
