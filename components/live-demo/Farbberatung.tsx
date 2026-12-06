"use client";

/* KI-Farbberatung der Live-Demo, so wie sie Kundinnen im Shop sehen: Foto hochladen,
   Fotoprüfung, Analyse in drei Schritten, Haarfarbe mit Top-3-Empfehlungen, Feinjustierung
   und Korrektur für Friseurinnen. Beispieldaten: lib/live-demo/farbberatung.ts.
   In der Demo antwortet keine KI: Beispielfotos haben eine vorbereitete Analyse, eigene Fotos
   misst eine einfache Farbmessung im Browser (das Foto verlässt den Rechner nicht). */

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Camera, Check, ChevronDown, Info, Loader2, RotateCcw, ScanSearch, ShieldCheck, ShoppingBag, Snowflake, Sparkles, Sun, TriangleAlert, Upload, Wand2 } from "lucide-react";
import HaarBild, { Straehne } from "./HaarBild";
import {
  BEISPIELE,
  FARBTOENE,
  FARBTYP_INFO,
  FARBTYP_KURZ,
  FOTOPRUEFUNG_KUNSTLICHT,
  MARKE,
  TIPPS,
  empfehlen,
  notation,
  stufe,
  unterton,
  type Analyse,
  type Beispiel,
  type Farbtyp,
} from "@/lib/live-demo/farbberatung";

type Foto = { art: "beispiel"; b: Beispiel } | { art: "upload"; url: string; analyse: Analyse | null; problem: string | null };
type Schritt = "start" | "pruefen" | "analyse" | "fehler" | "ergebnis";

const ANALYSE_SCHRITTE = [
  { titel: "Haarfarbe erkennen", text: "Helligkeit, Unterton und Farbverlauf werden bestimmt" },
  { titel: "Passende Farben suchen", text: "Abgleich deines Fotos mit allen Farben der Kollektion" },
  { titel: "Top 3 auswählen", text: "Die besten Übereinstimmungen werden für dich ausgewählt" },
];

/* ---------- Farbmessung für eigene Fotos (nur im Browser) ---------- */

const hex = (r: number, g: number, b: number) => `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

function hsl(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d) h = max === r ? 60 * (((g - b) / d) % 6) : max === g ? 60 * ((b - r) / d + 2) : 60 * ((r - g) / d + 4);
  return { h: (h + 360) % 360, s, l };
}

function messeFoto(img: HTMLImageElement): { analyse: Analyse | null; problem: string | null } {
  if (img.naturalWidth < 160 || img.naturalHeight < 160) return { analyse: null, problem: "Das Foto ist sehr klein. Für eine genaue Farbe brauchen wir mindestens ein normales Handyfoto." };
  const c = document.createElement("canvas");
  const w = 120, h = Math.round((120 * img.naturalHeight) / img.naturalWidth);
  c.width = w; c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.drawImage(img, 0, 0, w, h);
  const daten = ctx.getImageData(0, 0, w, h).data;
  // Mittelstreifen in drei Abschnitte teilen: Ansatz, Längen, Spitzen
  const baender = [0.08, 0.38, 0.66, 0.95].map((y) => Math.round(y * h));
  const messung: [number, number, number][] = [];
  for (let bnd = 0; bnd < 3; bnd++) {
    const px: [number, number, number][] = [];
    for (let y = baender[bnd]; y < baender[bnd + 1]; y++)
      for (let x = Math.round(w * 0.3); x < Math.round(w * 0.7); x++) {
        const i = (y * w + x) * 4;
        px.push([daten[i], daten[i + 1], daten[i + 2]]);
      }
    // hellste 20 % (Glanz, Hintergrund) weglassen
    px.sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]));
    const teil = px.slice(0, Math.max(1, Math.round(px.length * 0.8)));
    messung.push([0, 1, 2].map((k) => teil.reduce((s, p) => s + p[k], 0) / teil.length) as [number, number, number]);
  }
  const werte = messung.map(([r, g, b]) => hsl(r, g, b));
  const gesamt = werte.reduce((s, v) => s + v.l, 0) / 3;
  if (gesamt < 0.06) return { analyse: null, problem: "Das Foto ist zu dunkel. Die Haarfarbe lässt sich so nicht sicher erkennen." };
  if (gesamt > 0.93) return { analyse: null, problem: "Das Foto ist überbelichtet. Die Haarfarbe lässt sich so nicht sicher erkennen." };
  const stufeAus = (l: number) => Math.min(10, Math.max(1, 1 + ((l - 0.07) / 0.78) * 9));
  const l1 = stufeAus(werte[0].l), l2 = stufeAus((werte[1].l + werte[2].l) / 2);
  const m = werte[1];
  const warmerTon = m.h >= 8 && m.h <= 55;
  const w0 = m.s < 0.1 ? (l2 > 6 ? -0.5 : 0) : warmerTon ? Math.min(1, (m.s - 0.08) * 2.6) : -0.5;
  const typ: Farbtyp = l2 - l1 > 2.2 ? "ombre" : "einheitlich";
  const u = unterton(w0);
  const beschreibung = `${stufe((l1 + l2) / 2)} mit ${u === "warm" ? "warmem, goldenem" : u === "kühl" ? "kühlem, eher aschigem" : "neutralem"} Unterton.${l2 - l1 > 1 ? " In den Längen deutlich heller als am Ansatz." : " Ansatz und Längen sind fast gleich hell."}`;
  return { analyse: { l1, l2, w: w0, typ, beschreibung, messung: messung.map(([r, g, b]) => hex(r, g, b)) as [string, string, string] }, problem: null };
}

/* ---------- Bausteine ---------- */

function FotoAnsicht({ foto, messpunkte, scan }: { foto: Foto; messpunkte?: boolean; scan?: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
      {foto.art === "beispiel" ? (
        <HaarBild id={`gross-${foto.b.id}`} haar={foto.b.haar} straehnen={foto.b.straehnen} kunstlicht={foto.b.kunstlicht} messpunkte={messpunkte} className="block h-auto w-full" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={foto.url} alt="Dein hochgeladenes Foto" className="block aspect-[5/6] w-full object-cover" />
      )}
      {scan && <div className="pointer-events-none absolute inset-x-0 h-16 animate-[scan_1.6s_ease-in-out_infinite] bg-gradient-to-b from-transparent via-white/45 to-transparent" />}
    </div>
  );
}

function Chip({ titel, wert, sub }: { titel: string; wert: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white px-2.5 py-2 sm:px-3.5 sm:py-2.5">
      <div className="text-[10.5px] font-medium uppercase tracking-wide text-neutral-400">{titel}</div>
      <div className="text-[15px] font-semibold text-neutral-900">{wert}</div>
      {sub && <div className="text-[11.5px] text-neutral-500">{sub}</div>}
    </div>
  );
}

export default function Farbberatung() {
  const [schritt, setSchritt] = useState<Schritt>("start");
  const [foto, setFoto] = useState<Foto | null>(null);
  const [farbtyp, setFarbtyp] = useState<Farbtyp | "weissnicht">("weissnicht");
  const [stufeAnalyse, setStufeAnalyse] = useState(0);
  const [versch, setVersch] = useState({ l: 0, w: 0 });
  const [mehr, setMehr] = useState(false);
  const [korrektur, setKorrektur] = useState<"zu" | "offen" | "gespeichert">("zu");
  const [korrTon, setKorrTon] = useState("");
  const [korb, setKorb] = useState<string[]>([]);
  const [hinweis, setHinweis] = useState<string | null>(null);
  const [tippsOffen, setTippsOffen] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout>[]>([]);
  const oben = useRef<HTMLDivElement>(null);

  useEffect(() => () => timer.current.forEach(clearTimeout), []);
  const spaeter = (ms: number, f: () => void) => timer.current.push(setTimeout(f, ms));

  const analyseBasis: Analyse | null = foto?.art === "beispiel" ? (foto.b.analyse ?? null) : (foto?.analyse ?? null);
  const analyse: Analyse | null = analyseBasis && { ...analyseBasis, typ: farbtyp !== "weissnicht" ? farbtyp : analyseBasis.typ };
  const problem = foto?.art === "beispiel" ? (foto.b.kunstlicht ? FOTOPRUEFUNG_KUNSTLICHT.text : null) : (foto?.problem ?? null);
  const empfehlungen = analyse ? empfehlen(analyse, versch, mehr ? 6 : 3) : [];

  function waehle(f: Foto) {
    timer.current.forEach(clearTimeout);
    setFoto(f);
    setFarbtyp("weissnicht");
    setSchritt("start");
    setVersch({ l: 0, w: 0 });
    setMehr(false);
    setKorrektur("zu");
  }

  function hochladen(datei: File | undefined) {
    if (!datei) return;
    const url = URL.createObjectURL(datei);
    const img = new Image();
    img.onload = () => waehle({ art: "upload", url, ...messeFoto(img) });
    img.src = url;
  }

  function starte() {
    if (!foto) return;
    setSchritt("pruefen");
    oben.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    spaeter(900, () => {
      if (problem) return setSchritt("fehler");
      setSchritt("analyse");
      setStufeAnalyse(0);
      spaeter(1300, () => setStufeAnalyse(1));
      spaeter(2600, () => setStufeAnalyse(2));
      spaeter(3900, () => setSchritt("ergebnis"));
    });
  }

  function neu() {
    timer.current.forEach(clearTimeout);
    setFoto(null);
    setSchritt("start");
    setKorrektur("zu");
    setVersch({ l: 0, w: 0 });
    setMehr(false);
  }

  function inDenKorb(name: string) {
    setKorb((k) => [...k, name]);
    setHinweis(`${name} liegt im Warenkorb`);
    spaeter(2600, () => setHinweis(null));
  }

  const anpassen = (art: "dunkler" | "heller" | "kuehler" | "waermer" | "zurueck") =>
    setVersch((v) =>
      art === "zurueck" ? { l: 0, w: 0 } : art === "dunkler" ? { ...v, l: v.l - 0.8 } : art === "heller" ? { ...v, l: v.l + 0.8 } : art === "kuehler" ? { ...v, w: v.w - 0.45 } : { ...v, w: v.w + 0.45 },
    );

  return (
    <div className="overflow-hidden rounded-3xl border border-neutral-200/70 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)]">
      <style>{`@keyframes scan{0%{top:-15%}100%{top:100%}}`}</style>
      {/* Shop-Kopf */}
      <div className="flex items-center justify-between gap-3 border-b border-neutral-200 bg-[#faf7f2] px-4 py-3 md:px-6">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2f3d35] text-[13px] font-bold text-[#f3e9d8]">N</span>
          <span className="font-semibold tracking-wide text-[#2f3d35]">{MARKE}</span>
        </div>
        <nav className="hidden gap-5 text-[13px] text-neutral-600 sm:flex" aria-label="Shop (Beispiel)">
          <span>Extensions</span><span>Farben</span><span className="font-semibold text-neutral-900 underline underline-offset-4">Farbberatung</span><span>Pflege</span>
        </nav>
        <span className="relative inline-flex items-center gap-1.5 text-[13px] text-neutral-700" data-korb>
          <ShoppingBag size={17} />
          {korb.length > 0 && <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-[#2f3d35] px-1 text-[10px] font-bold text-white">{korb.length}</span>}
        </span>
      </div>

      <div ref={oben} className="scroll-mt-4 p-4 md:p-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#2f3d35]/10 px-3 py-1 text-xs font-semibold text-[#2f3d35]"><Sparkles size={13} /> KI-Farbberatung</div>
          <h2 className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">Welche Farbe passt zu dir?</h2>
          <p className="mt-2 text-sm text-neutral-500">Lade ein Foto deiner Haare hoch. Die KI erkennt deine Haarfarbe und zeigt dir in Sekunden die passenden Extensions.</p>
        </div>

        {/* ---------- Start: Foto wählen ---------- */}
        {schritt === "start" && (
          <div className="mx-auto mt-8 grid max-w-4xl gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="space-y-4">
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70">
                <button type="button" onClick={() => setTippsOffen(!tippsOffen)} className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-amber-900">
                  <span className="inline-flex items-center gap-2"><Info size={15} /> Tipps für das beste Ergebnis</span>
                  <ChevronDown size={16} className={`transition ${tippsOffen ? "rotate-180" : ""}`} />
                </button>
                {tippsOffen && (
                  <ul className="grid gap-2 px-4 pb-4 sm:grid-cols-2">
                    {TIPPS.map((t, i) => (
                      <li key={t.titel} className="flex gap-2 text-[12.5px]">
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-amber-200 text-[11px] font-bold text-amber-900">{i + 1}</span>
                        <span><span className="block font-semibold text-neutral-900">{t.titel}</span><span className="text-neutral-600">{t.text}</span></span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-neutral-300 bg-neutral-50 px-4 py-7 text-center transition hover:border-[#2f3d35] hover:bg-white" data-upload>
                <Upload size={22} className="text-neutral-500" />
                <span className="text-sm font-semibold">Eigenes Foto hochladen</span>
                <span className="text-[11.5px] text-neutral-500">JPG oder PNG · bleibt in der Demo auf deinem Gerät</span>
                <input type="file" accept="image/*" className="sr-only" onChange={(e) => hochladen(e.target.files?.[0])} />
              </label>

              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">oder ein Beispielfoto wählen</div>
                <div className="grid grid-cols-5 gap-2">
                  {BEISPIELE.map((b) => {
                    const aktiv = foto?.art === "beispiel" && foto.b.id === b.id;
                    return (
                      <button key={b.id} type="button" data-beispiel={b.id} onClick={() => waehle({ art: "beispiel", b })} className={`overflow-hidden rounded-xl border-2 text-left transition ${aktiv ? "border-[#2f3d35] ring-2 ring-[#2f3d35]/20" : "border-transparent hover:border-neutral-300"}`}>
                        <HaarBild id={`mini-${b.id}`} haar={b.haar} straehnen={b.straehnen} kunstlicht={b.kunstlicht} className="block h-auto w-full" />
                        <span className="block truncate bg-neutral-50 px-1.5 py-1 text-[10.5px] leading-tight text-neutral-600"><span className="font-semibold text-neutral-900">{b.name}</span><br />{b.kurz}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 p-4">
              {foto ? (
                <div className="space-y-4">
                  <div className="mx-auto max-w-[15rem]"><FotoAnsicht foto={foto} /></div>
                  <div>
                    <div className="mb-2 text-[13px] font-semibold">Wie ist dein Haar gefärbt? <span className="font-normal text-neutral-400">(optional)</span></div>
                    <div className="flex flex-wrap gap-1.5">
                      {([...Object.keys(FARBTYP_INFO), "weissnicht"] as Array<Farbtyp | "weissnicht">).map((t) => (
                        <button key={t} type="button" data-farbtyp={t} onClick={() => setFarbtyp(t)} className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${farbtyp === t ? "border-[#2f3d35] bg-[#2f3d35] text-white" : "border-neutral-200 text-neutral-700 hover:border-neutral-400"}`}>
                          {t === "weissnicht" ? "Weiß nicht" : FARBTYP_INFO[t]}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button type="button" data-analysieren onClick={starte} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2f3d35] px-5 py-3 text-sm font-semibold text-white shadow hover:bg-[#25312a]">
                    <Wand2 size={16} /> Haarfarbe analysieren
                  </button>
                  <p className="flex gap-1.5 text-[11px] leading-snug text-neutral-500">
                    <ShieldCheck size={13} className="mt-px shrink-0" /> Im echten Shop wird das Foto nur für die Farbanalyse an die KI übermittelt und nicht gespeichert. Die Kundin willigt vorher ein.
                  </p>
                </div>
              ) : (
                <div className="grid h-full min-h-64 place-items-center text-center text-sm text-neutral-400">
                  <div><Camera size={30} className="mx-auto mb-2" />Wähle ein Foto, dann geht es los.</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ---------- Prüfung und Analyse ---------- */}
        {(schritt === "pruefen" || schritt === "analyse") && foto && (
          <div className="mx-auto mt-8 grid max-w-3xl items-center gap-8 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]" data-analyse>
            <div className="mx-auto w-full max-w-[14rem]"><FotoAnsicht foto={foto} scan /></div>
            <div>
              <div className="text-lg font-semibold">{schritt === "pruefen" ? "Foto wird geprüft …" : "Deine Haarfarbe wird analysiert"}</div>
              <p className="text-[13px] text-neutral-500">{schritt === "pruefen" ? "Licht, Schärfe und ob Haar gut zu sehen ist" : "Im echten Shop dauert das etwa 20 Sekunden."}</p>
              <ol className="mt-5 space-y-3">
                {ANALYSE_SCHRITTE.map((s, i) => {
                  const fertig = schritt === "analyse" && i < stufeAnalyse;
                  const laeuft = schritt === "analyse" && i === stufeAnalyse;
                  return (
                    <li key={s.titel} className={`flex gap-3 transition ${fertig || laeuft ? "opacity-100" : "opacity-40"}`}>
                      <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${fertig ? "bg-emerald-500 text-white" : laeuft ? "bg-[#2f3d35] text-white" : "bg-neutral-200 text-neutral-500"}`}>
                        {fertig ? <Check size={14} /> : laeuft ? <Loader2 size={14} className="animate-spin" /> : <span className="text-xs font-bold">{i + 1}</span>}
                      </span>
                      <span><span className="block text-sm font-semibold">{s.titel}</span><span className="text-[12.5px] text-neutral-500">{s.text}</span></span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        )}

        {/* ---------- Fotoprüfung schlägt an ---------- */}
        {schritt === "fehler" && foto && (
          <div className="mx-auto mt-8 grid max-w-3xl items-center gap-8 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]" data-fehler>
            <div className="mx-auto w-full max-w-[14rem]"><FotoAnsicht foto={foto} /></div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <div className="flex items-center gap-2 font-semibold text-amber-900"><TriangleAlert size={18} /> {foto.art === "beispiel" ? FOTOPRUEFUNG_KUNSTLICHT.titel : "Dieses Foto passt leider nicht"}</div>
              <p className="mt-2 text-sm text-amber-900/90">{problem}</p>
              <p className="mt-3 text-sm text-amber-900/90"><span className="font-semibold">Tipp:</span> {FOTOPRUEFUNG_KUNSTLICHT.tipp}</p>
              <p className="mt-3 text-[12px] text-amber-900/70">Die Prüfung kostet fast nichts. Die teure Analyse läuft erst, wenn das Foto taugt.</p>
              <button type="button" data-neu onClick={neu} className="mt-4 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white"><Camera size={15} /> Anderes Foto wählen</button>
            </div>
          </div>
        )}

        {/* ---------- Ergebnis ---------- */}
        {schritt === "ergebnis" && foto && analyse && (
          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]" data-ergebnis>
            <div className="space-y-3">
              <div className="mx-auto max-w-[17rem]"><FotoAnsicht foto={foto} messpunkte={foto.art === "beispiel"} /></div>
              <div className="grid grid-cols-3 gap-2">
                {(["Ansatz", "Längen", "Spitzen"] as const).map((n, i) => (
                  <div key={n} className="rounded-xl border border-neutral-200 p-2 text-center">
                    <span className="mx-auto block h-6 w-6 rounded-full border border-black/10" style={{ background: analyse.messung[i] }} />
                    <span className="mt-1 block text-[11px] font-medium text-neutral-700">{n}</span>
                    <span className="block font-mono text-[10px] text-neutral-400">{analyse.messung[i]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="min-w-0 space-y-5">
              <div id="haarfarbe" className="rounded-2xl bg-[#faf7f2] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#2f3d35]"><ScanSearch size={14} /> Deine Haarfarbe</div>
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-800">{analyse.beschreibung}</p>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {analyse.l2 - analyse.l1 > 1.5 ? (
                    <Chip titel="Helligkeit" wert={`${notation(analyse.l1, analyse.w)} → ${notation(analyse.l2, analyse.w)}`} sub={`${stufe(analyse.l1)} → ${stufe(analyse.l2)}`} />
                  ) : (
                    <Chip titel="Helligkeit" wert={notation((analyse.l1 + analyse.l2) / 2, analyse.w)} sub={stufe((analyse.l1 + analyse.l2) / 2)} />
                  )}
                  <Chip titel="Unterton" wert={unterton(analyse.w)} sub={unterton(analyse.w) === "warm" ? "golden" : unterton(analyse.w) === "kühl" ? "aschig" : "natürlich"} />
                  <Chip titel="Farbtyp" wert={FARBTYP_KURZ[analyse.typ]} sub={analyse.l2 - analyse.l1 > 1 ? "Längen heller" : "gleichmäßig"} />
                </div>
              </div>

              <div id="empfehlungen">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold">Passende Extensions für dich</h3>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs" aria-label="Empfehlung anpassen">
                    <span className="text-neutral-400">Anpassen:</span>
                    <button type="button" data-anpassen="dunkler" onClick={() => anpassen("dunkler")} className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-2.5 py-1 hover:border-neutral-400"><ArrowLeft size={12} /> Dunkler</button>
                    <button type="button" data-anpassen="heller" onClick={() => anpassen("heller")} className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-2.5 py-1 hover:border-neutral-400">Heller <ArrowRight size={12} /></button>
                    <button type="button" data-anpassen="kuehler" onClick={() => anpassen("kuehler")} className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-2.5 py-1 hover:border-neutral-400"><Snowflake size={12} /> Kühler</button>
                    <button type="button" data-anpassen="waermer" onClick={() => anpassen("waermer")} className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-2.5 py-1 hover:border-neutral-400"><Sun size={12} /> Wärmer</button>
                    {(versch.l !== 0 || versch.w !== 0) && (
                      <button type="button" data-anpassen="zurueck" onClick={() => anpassen("zurueck")} className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-neutral-500 hover:text-neutral-900"><RotateCcw size={12} /> Zurücksetzen</button>
                    )}
                  </div>
                </div>
                <div className="mt-3 grid gap-3 md:grid-cols-3">
                  {empfehlungen.map((e, i) => (
                    <article key={e.ton.id} data-empfehlung={e.ton.id} className={`relative flex flex-col rounded-2xl border p-4 transition ${i === 0 ? "border-[#2f3d35] bg-[#2f3d35]/[0.03] shadow-md" : "border-neutral-200"}`}>
                      {i === 0 && <span className="absolute -top-2.5 left-4 rounded-full bg-[#2f3d35] px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wide text-white">Top-Match</span>}
                      <div className="flex gap-3">
                        <Straehne farben={e.ton.farben} id={`${e.ton.id}-${i}`} className="h-20 w-10 shrink-0" />
                        <div className="min-w-0">
                          <div className="font-semibold leading-tight">{e.ton.name}</div>
                          <div className="text-[11.5px] text-neutral-500">{e.ton.l2 - e.ton.l1 > 1.5 ? `${notation(e.ton.l1, e.ton.w)} → ${notation(e.ton.l2, e.ton.w)}` : notation((e.ton.l1 + e.ton.l2) / 2, e.ton.w)} · {unterton(e.ton.w)}</div>
                          <div className="mt-1.5 flex items-center gap-1.5">
                            <span className="h-1.5 w-16 overflow-hidden rounded-full bg-neutral-100"><span className="block h-full rounded-full bg-emerald-500" style={{ width: `${e.passt}%` }} /></span>
                            <span className="text-xs font-semibold tabular-nums text-emerald-700">{e.passt} %</span>
                          </div>
                        </div>
                      </div>
                      <p className="mt-3 flex-1 text-[12.5px] leading-snug text-neutral-600">{e.begruendung}</p>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold">{e.ton.preis},00 €<span className="block text-[10.5px] font-normal text-neutral-400">{e.ton.lager} auf Lager</span></span>
                        <button type="button" data-warenkorb={e.ton.id} onClick={() => inDenKorb(e.ton.name)} className="rounded-full bg-neutral-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-neutral-700">In den Warenkorb</button>
                      </div>
                    </article>
                  ))}
                </div>
                {!mehr && (
                  <button type="button" data-mehr onClick={() => setMehr(true)} className="mt-3 text-sm font-medium text-[#2f3d35] underline underline-offset-4">Mehr passende Farben anzeigen</button>
                )}
              </div>

              <p className="rounded-xl bg-neutral-50 p-3 text-[11.5px] leading-snug text-neutral-500">
                <span className="font-semibold text-neutral-700">Hinweis:</span> Die Empfehlung ist ein computergestützter Vorschlag. Licht und Filter können die Farbe verfälschen. Bei Balayage oder Strähnen beraten wir dich gern persönlich per WhatsApp.
              </p>

              <div className="flex flex-wrap gap-2">
                <button type="button" data-neu onClick={neu} className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold hover:border-neutral-900"><Camera size={15} /> Neues Foto testen</button>
                <button type="button" data-korrigieren onClick={() => setKorrektur(korrektur === "zu" ? "offen" : "zu")} className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-neutral-500 hover:text-neutral-900">Ergebnis korrigieren</button>
              </div>

              {korrektur !== "zu" && (
                <div id="korrektur" className="rounded-2xl border border-violet-200 bg-violet-50/60 p-4">
                  {korrektur === "offen" ? (
                    <>
                      <div className="text-sm font-semibold text-violet-900">Ergebnis korrigieren</div>
                      <p className="text-[12.5px] text-violet-900/80">Für Friseurinnen und das Team: Welche Farbe wäre richtig? Die KI lernt daraus für ähnliche Fotos.</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <select data-korrektur-ton value={korrTon} onChange={(e) => setKorrTon(e.target.value)} className="min-w-0 flex-1 rounded-xl border border-violet-200 bg-white px-3 py-2 text-sm">
                          <option value="">Richtige Farbe wählen …</option>
                          {FARBTOENE.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
                        </select>
                        <button type="button" data-korrektur-speichern disabled={!korrTon} onClick={() => setKorrektur("gespeichert")} className="rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40">Korrektur speichern</button>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center gap-2 text-sm font-semibold text-violet-900"><Check size={16} /> Gespeichert. Die KI nutzt die Korrektur ab jetzt als Beispiel bei ähnlichen Fotos.</div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {hinweis && (
        <div role="status" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white shadow-xl">
          <Check size={15} className="mr-1.5 inline" /> {hinweis}
        </div>
      )}
    </div>
  );
}
