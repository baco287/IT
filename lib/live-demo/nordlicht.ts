/* Demofirma für die Live-Demos: Nordlicht Naturkosmetik e.K. (erfunden).
   Online-Shop plus Laden, Rohstoffe aus Deutschland, Fertigware aus Korea (mit Einfuhrabgaben).
   Alle Zahlen sind ausgedacht, aber stimmig: Die Umsatzsteuer folgt aus den Umsätzen, die
   Liquiditätskurve trifft die Zahltermine. Fester Stichtag, damit Bilder und Videos gleich bleiben. */

export const FIRMA = {
  name: "Nordlicht Naturkosmetik",
  rechtsform: "e.K.",
  kurz: "Online-Shop und Laden für Naturkosmetik",
};

/** Stichtag der Demo. */
export const HEUTE = "2026-11-20";
export const RESERVE = 25_000;

// ── Datumshilfen ──────────────────────────────────────────────────────────────
export function plusTage(iso: string, n: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
const wochentag = (iso: string) => new Date(`${iso}T12:00:00Z`).getUTCDay(); // 0 = So
const tageImMonat = (iso: string) => {
  const [y, m] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
};

/** Kleiner Zufallsgenerator mit festem Startwert (gleiche Kurve bei jedem Aufruf). */
function zufall(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ── Umsätze ───────────────────────────────────────────────────────────────────
/** Umsatz brutto je Monat (Shop, Laden) — 2026, November läuft noch (Monatswert hochgerechnet). */
const UMSATZ_2026: Record<string, { shop: number; laden: number }> = {
  "2026-01": { shop: 74_800, laden: 13_200 },
  "2026-02": { shop: 71_300, laden: 12_400 },
  "2026-03": { shop: 83_900, laden: 14_600 },
  "2026-04": { shop: 86_200, laden: 15_100 },
  "2026-05": { shop: 90_400, laden: 15_800 },
  "2026-06": { shop: 84_100, laden: 14_300 },
  "2026-07": { shop: 79_600, laden: 13_100 },
  "2026-08": { shop: 82_700, laden: 13_900 },
  "2026-09": { shop: 88_300, laden: 15_200 },
  "2026-10": { shop: 99_100, laden: 16_400 },
  "2026-11": { shop: 131_500, laden: 18_900 }, // mit Black Week
  "2026-12": { shop: 118_000, laden: 24_500 },
  "2027-01": { shop: 69_500, laden: 11_800 },
  "2027-02": { shop: 78_000, laden: 12_900 },
  "2027-03": { shop: 104_000, laden: 16_200 },
};
/** Shop im Vorjahr (2025). */
const SHOP_VORJAHR: Record<string, number> = {
  "01": 63_100, "02": 60_800, "03": 70_200, "04": 72_900, "05": 75_300, "06": 71_600,
  "07": 68_400, "08": 69_900, "09": 74_800, "10": 83_500, "11": 109_200, "12": 101_400,
};

export const BLACK_WEEK = { von: "2026-11-23", bis: "2026-11-30", label: "Black Week" };

// ── Zahlungsereignisse ───────────────────────────────────────────────────────
export type Gruppe = "lieferant" | "einfuhr" | "steuern" | "personal" | "fix";
export type SymbolTyp = "ust" | "lst" | "est" | "gewst" | "einfuhr" | "lieferant" | "personal" | "fix" | "aktion";

export interface Ereignis {
  datum: string;
  label: string;
  /** Abfluss negativ, Zufluss positiv */
  betrag: number;
  typ: SymbolTyp;
  gruppe: Gruppe;
  schaetzung?: boolean;
  /** Schlüssel für „Was wäre wenn“ */
  id?: string;
}

const MONATSNAME = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const mName = (ym: string) => MONATSNAME[Number(ym.slice(5, 7)) - 1];

/** USt-Zahllast je Monat (+ Zahlung, − Erstattung), Dauerfristverlängerung: fällig am 10. des übernächsten Monats. */
export const UST_MONATE: Array<{ monat: string; betrag: number; ust: number; vorsteuer: number; eust: number }> = [
  { monat: "2026-01", betrag: 7_020, ust: 14_050, vorsteuer: 5_310, eust: 1_720 },
  { monat: "2026-02", betrag: 6_380, ust: 13_360, vorsteuer: 5_140, eust: 1_840 },
  { monat: "2026-03", betrag: -3_940, ust: 15_730, vorsteuer: 9_860, eust: 9_810 }, // große Frühjahrsbestellung
  { monat: "2026-04", betrag: 7_710, ust: 16_170, vorsteuer: 6_250, eust: 2_210 },
  { monat: "2026-05", betrag: 8_460, ust: 16_960, vorsteuer: 6_480, eust: 2_020 },
  { monat: "2026-06", betrag: 7_180, ust: 15_710, vorsteuer: 6_330, eust: 2_200 },
  { monat: "2026-07", betrag: 6_090, ust: 14_800, vorsteuer: 6_520, eust: 2_190 },
  { monat: "2026-08", betrag: 7_240, ust: 15_420, vorsteuer: 6_160, eust: 2_020 },
  { monat: "2026-09", betrag: 8_310, ust: 16_520, vorsteuer: 6_090, eust: 2_120 },
  { monat: "2026-10", betrag: 9_910, ust: 18_440, vorsteuer: 6_480, eust: 2_050 },
  { monat: "2026-11", betrag: 12_840, ust: 24_000, vorsteuer: 6_890, eust: 4_270 },
  { monat: "2026-12", betrag: 14_120, ust: 22_750, vorsteuer: 6_610, eust: 2_020 },
  { monat: "2027-01", betrag: 5_260, ust: 12_980, vorsteuer: 5_700, eust: 2_020 },
];
const ustFaellig = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  const d = new Date(Date.UTC(y, m + 1, 10));
  return d.toISOString().slice(0, 10);
};

/** Alle festen Zahlungen von August 2026 bis März 2027. */
function grundEreignisse(): Ereignis[] {
  const ev: Ereignis[] = [];
  const monate = ["2026-08", "2026-09", "2026-10", "2026-11", "2026-12", "2027-01", "2027-02", "2027-03"];
  for (const m of monate) {
    ev.push({ datum: `${m}-01`, label: "Miete Laden und Lager", betrag: -4_900, typ: "fix", gruppe: "fix" });
    ev.push({ datum: `${m}-10`, label: `Lohnsteuer ${mName(prevMonat(m))}`, betrag: -2_140, typ: "lst", gruppe: "steuern" });
    ev.push({ datum: `${m}-27`, label: "Sozialversicherung", betrag: -4_860, typ: "personal", gruppe: "personal" });
    ev.push({ datum: `${m}-28`, label: "Gehälter", betrag: -12_350, typ: "personal", gruppe: "personal" });
    ev.push({ datum: `${m}-02`, label: "Privatentnahme", betrag: -6_000, typ: "fix", gruppe: "fix" });
    ev.push({ datum: `${m}-22`, label: "Weitere Lieferanten (Sammelzahlung)", betrag: m === "2026-11" || m === "2026-12" ? -5_000 : -3_000, typ: "lieferant", gruppe: "lieferant" });
    ev.push({ datum: `${m}-15`, label: "Bio-Öle Nord · Rohstoffe", betrag: m >= "2026-12" ? -11_200 : -9_400, typ: "lieferant", gruppe: "lieferant" });
  }
  // Verpackung alle zwei Monate
  for (const d of ["2026-08-05", "2026-10-05", "2026-12-04", "2027-02-05"]) {
    ev.push({ datum: d, label: "Glas & Verpackung Weber", betrag: -6_300, typ: "lieferant", gruppe: "lieferant" });
  }
  // USt-Zahlungen (fällig im Zeitraum)
  for (const u of UST_MONATE) {
    const f = ustFaellig(u.monat);
    if (f >= "2026-08-01" && f <= "2027-03-31") {
      ev.push({ datum: f, label: `Umsatzsteuer ${mName(u.monat)}`, betrag: -u.betrag, typ: "ust", gruppe: "steuern", schaetzung: f > HEUTE && u.monat >= "2026-11" });
    }
  }
  // Vorauszahlungen ESt / GewSt
  for (const d of ["2026-09-10", "2026-12-10", "2027-03-10"]) ev.push({ datum: d, label: `Einkommensteuer-Vorauszahlung Q${quartal(d)}`, betrag: -12_000, typ: "est", gruppe: "steuern" });
  for (const d of ["2026-08-17", "2026-11-16", "2027-02-15"]) ev.push({ datum: d, label: `Gewerbesteuer-Vorauszahlung Q${quartal(d)}`, betrag: -5_000, typ: "gewst", gruppe: "steuern" });
  // Import aus Korea: Herbstware (angekommen) und Frühjahrsware (bestellt)
  ev.push({ datum: "2026-09-09", label: "Seoul Beauty Labs · Anzahlung Herbstware", betrag: -10_800, typ: "lieferant", gruppe: "lieferant" });
  ev.push({ datum: "2026-10-20", label: "Seoul Beauty Labs · Restzahlung Herbstware", betrag: -25_200, typ: "lieferant", gruppe: "lieferant" });
  ev.push({ datum: "2026-11-12", label: "Einfuhrabgaben Herbstware (EUSt + Zoll)", betrag: -9_640, typ: "einfuhr", gruppe: "einfuhr" });
  ev.push({ datum: "2026-12-03", label: "Seoul Beauty Labs · Anzahlung Frühjahrsware", betrag: -12_600, typ: "lieferant", gruppe: "lieferant", id: "korea-anzahlung" });
  ev.push({ datum: "2027-01-22", label: "Seoul Beauty Labs · Restzahlung Frühjahrsware", betrag: -29_400, typ: "lieferant", gruppe: "lieferant", id: "korea-rest" });
  ev.push({ datum: "2027-02-16", label: "Einfuhrabgaben Frühjahrsware (EUSt + Zoll)", betrag: -11_250, typ: "einfuhr", gruppe: "einfuhr", schaetzung: true, id: "korea-einfuhr" });
  // Anzeigen für die Black Week, Messestand
  ev.push({ datum: "2026-11-21", label: "Anzeigen Black Week", betrag: -6_500, typ: "fix", gruppe: "fix" });
  ev.push({ datum: "2027-01-15", label: "Messestand Naturkosmetik-Messe", betrag: -4_800, typ: "fix", gruppe: "fix", id: "messe" });
  return ev.sort((a, b) => a.datum.localeCompare(b.datum));
}
function prevMonat(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 2, 1));
  return d.toISOString().slice(0, 7);
}
const quartal = (iso: string) => {
  const m = Number(iso.slice(5, 7));
  return m <= 3 ? 1 : m <= 6 ? 2 : m <= 9 ? 3 : 4;
};

// ── Szenarien („Was wäre wenn“) ───────────────────────────────────────────────
export interface Szenario {
  /** Restzahlung und Einfuhr der Frühjahrsware vier Wochen später */
  koreaSpaeter: boolean;
  /** Black Week läuft 30 % besser als geplant */
  blackWeekPlus: boolean;
  /** Messestand im Januar fällt weg */
  ohneMesse: boolean;
}
export const SZENARIO_AUS: Szenario = { koreaSpaeter: false, blackWeekPlus: false, ohneMesse: false };
export const istSzenarioAktiv = (s: Szenario) => s.koreaSpaeter || s.blackWeekPlus || s.ohneMesse;

// ── Tageskurve ────────────────────────────────────────────────────────────────
export interface Tag {
  datum: string;
  /** echter Kontostand (Vergangenheit) */
  ist?: number;
  /** Vorschau */
  saldo?: number;
  /** Vergleichskurve ohne Szenario */
  ohne?: number;
  ev: Ereignis[];
  /** Zahlungen je Gruppe (positiv = Abfluss), für die Balken */
  z_lieferant?: number;
  z_einfuhr?: number;
  z_steuern?: number;
  z_personal?: number;
}

export const VON = "2026-08-01";
export const BIS = "2027-03-31";
const START_SALDO = 63_400;

function tagesEinnahme(datum: string, r: () => number, s: Szenario): number {
  const ym = datum.slice(0, 7);
  const u = UMSATZ_2026[ym];
  if (!u) return 0;
  // Auszahlung netto nach Gebühren (≈ 97 %), Laden-Umsätze kommen über die Kasse
  let tag = ((u.shop + u.laden) * 0.97) / tageImMonat(datum);
  const wt = wochentag(datum);
  tag *= wt === 0 ? 0.55 : wt === 6 ? 0.85 : wt === 1 ? 1.25 : 1.08;
  if (datum >= BLACK_WEEK.von && datum <= BLACK_WEEK.bis) tag *= s.blackWeekPlus ? 2.9 : 2.25;
  if (ym === "2026-11" && datum < BLACK_WEEK.von) tag *= 0.82; // Kaufzurückhaltung vor der Aktion
  if (ym === "2026-12" && datum > "2026-12-22") tag *= 0.45;
  return tag * (0.86 + r() * 0.28);
}
/** Laufende kleine Abgänge pro Tag (Anzeigen, Software, Versand, Gebühren …). */
function tagesAbgang(datum: string): number {
  const ym = datum.slice(0, 7);
  const u = UMSATZ_2026[ym];
  const versand = u ? ((u.shop * 0.55) / 100) * 6.2 / tageImMonat(datum) : 0; // ~55 Pakete je 100 € Shopumsatz? grob
  return 1_180 + versand * 0.35;
}

function ereignisseMitSzenario(s: Szenario): Ereignis[] {
  return grundEreignisse()
    .filter((e) => !(s.ohneMesse && e.id === "messe"))
    .map((e) => (s.koreaSpaeter && (e.id === "korea-rest" || e.id === "korea-einfuhr") ? { ...e, datum: plusTage(e.datum, 28) } : e))
    .filter((e) => e.datum <= BIS)
    .sort((a, b) => a.datum.localeCompare(b.datum));
}

function rechne(s: Szenario): Tag[] {
  const r = zufall(4711);
  const ev = ereignisseMitSzenario(s);
  const proTag = new Map<string, Ereignis[]>();
  for (const e of ev) proTag.set(e.datum, [...(proTag.get(e.datum) ?? []), e]);
  const tage: Tag[] = [];
  let saldo = START_SALDO;
  for (let d = VON; d <= BIS; d = plusTage(d, 1)) {
    const evs = proTag.get(d) ?? [];
    saldo += tagesEinnahme(d, r, s) - tagesAbgang(d) + evs.reduce((x, e) => x + e.betrag, 0);
    const t: Tag = { datum: d, ev: evs };
    for (const e of evs) {
      if (e.gruppe === "fix") continue;
      const k = `z_${e.gruppe}` as const;
      t[k] = (t[k] ?? 0) - e.betrag;
    }
    if (d <= HEUTE) t.ist = Math.round(saldo);
    if (d >= HEUTE) t.saldo = Math.round(saldo);
    tage.push(t);
  }
  return tage;
}

/** Kontostand je Tag (Vergangenheit + Vorschau), auf Wunsch mit Szenario und Vergleichskurve. */
export function liquiditaet(s: Szenario = SZENARIO_AUS): Tag[] {
  const mit = rechne(s);
  if (!istSzenarioAktiv(s)) return mit;
  const ohne = rechne(SZENARIO_AUS);
  return mit.map((t, i) => (t.datum >= HEUTE ? { ...t, ohne: ohne[i].saldo } : t));
}

export function tiefpunkt(tage: Tag[]): { datum: string; saldo: number } {
  let best = { datum: HEUTE, saldo: Infinity };
  for (const t of tage) if (t.saldo !== undefined && t.saldo < best.saldo) best = { datum: t.datum, saldo: t.saldo };
  return best;
}

// ── Finanzübersicht ───────────────────────────────────────────────────────────
export type Ampel = "gruen" | "gelb" | "rot" | "info";
export type UstStatus = "bezahlt" | "erstattet" | "gemeldet" | "geschaetzt" | "laufend";
export interface UstDetail { ust: number; vorsteuer: number; eust: number }

export interface FinanzStart {
  stand: string;
  konten: { gesamt: number; liste: Array<{ name: string; saldo: number }> };
  liquiditaet: { tiefpunkt: { datum: string; saldo: number }; puffer: number };
  umsatz: { monat: string; shop: number; laden: number; jahrShop: number; jahrLaden: number; vorjahrMonatShop: number | null };
  ustPlan: {
    jahr: number;
    monate: Array<{ monat: string; betrag: number; status: UstStatus; faellig: string; datum: string | null; bisher: number | null }>;
    bezahlt: number;
    erstattet: number;
    offen: Array<{ label: string; betrag: number; faellig: string; status: UstStatus; detail: UstDetail | null }>;
    offenSumme: number;
  };
  kontoKurve: Array<{ datum: string; ist: number }>;
  umsatzMonate: Array<{ monat: string; shop: number; laden: number; vorjahr: number | null }>;
  steuerTermine: Array<{ datum: string; label: string; betrag: number; geschaetzt: boolean }>;
  fixkosten: { summe: number; posten: Array<{ label: string; monat: number }> };
  cashflow: Array<{ monat: string; einnahmen: number; ware: number; steuern: number; kosten: number; ueberschuss: number }>;
  checks: Array<{ titel: string; wert: string; text: string; ampel: Ampel }>;
  estGewst: {
    jahr: number;
    gewinnJahr: number;
    gewinnBisher: number;
    bisMonat: string;
    monate: number;
    est: number;
    gewst: number;
    vzEst: number;
    vzGewst: number;
    bezahltEst: number;
    bezahltGewst: number;
    offen: number;
  };
}

/** Bis zum Stichtag gebuchter Anteil des laufenden Monats. */
const ANTEIL_NOV = 0.52;

export function finanzStart(): FinanzStart {
  const tage = liquiditaet();
  const heute = tage.find((t) => t.datum === HEUTE)!;
  const gesamt = heute.ist ?? 0;
  const paypal = 8_930;
  const shopify = 4_120;

  const monate2026 = Object.keys(UMSATZ_2026).filter((m) => m.startsWith("2026-") && m <= "2026-11");
  const istNov = (m: string) => m === "2026-11";
  const umsatzMonate = monate2026.map((m) => ({
    monat: m,
    shop: Math.round(UMSATZ_2026[m].shop * (istNov(m) ? ANTEIL_NOV * 0.78 : 1)),
    laden: Math.round(UMSATZ_2026[m].laden * (istNov(m) ? ANTEIL_NOV * 1.2 : 1)),
    vorjahr: SHOP_VORJAHR[m.slice(5, 7)] ?? null,
  }));
  const nov = umsatzMonate.find((m) => m.monat === "2026-11")!;

  // USt-Plan 2026
  const ustMonate = UST_MONATE.filter((u) => u.monat.startsWith("2026-")).map((u) => {
    const faellig = ustFaellig(u.monat);
    let status: UstStatus;
    if (faellig <= HEUTE) status = u.betrag < 0 ? "erstattet" : "bezahlt";
    else if (u.monat === "2026-10") status = "gemeldet";
    else if (u.monat === "2026-11") status = "laufend";
    else status = "geschaetzt";
    return {
      monat: u.monat,
      betrag: u.betrag,
      status,
      faellig,
      datum: faellig <= HEUTE ? faellig : null,
      bisher: u.monat === "2026-11" ? 6_310 : null,
      detail: { ust: u.ust, vorsteuer: u.vorsteuer, eust: u.eust },
    };
  });
  const offen = ustMonate
    .filter((m) => m.status !== "bezahlt" && m.status !== "erstattet")
    .map((m) => ({ label: `USt ${mName(m.monat)}`, betrag: m.betrag, faellig: m.faellig, status: m.status, detail: m.detail }));

  const steuerTermine = tage
    .filter((t) => t.datum > HEUTE && t.datum <= plusTage(HEUTE, 60))
    .flatMap((t) => t.ev.filter((e) => e.gruppe === "steuern").map((e) => ({ datum: e.datum, label: e.label, betrag: e.betrag, geschaetzt: !!e.schaetzung })));

  const fix = [
    { label: "Gehälter inkl. SV", monat: 19_350 },
    { label: "Miete Laden und Lager", monat: 4_900 },
    { label: "Anzeigen und Marketing", monat: 4_650 },
    { label: "Software und Shop", monat: 1_380 },
    { label: "Steuerberatung", monat: 780 },
    { label: "Strom und Nebenkosten", monat: 610 },
    { label: "Versicherungen", monat: 540 },
    { label: "Sonstiges", monat: 890 },
  ];

  const cf = [
    { monat: "2026-05", einnahmen: 103_900, ware: 38_400, steuern: 15_600, kosten: 32_800 },
    { monat: "2026-06", einnahmen: 96_700, ware: 41_700, steuern: 14_300, kosten: 33_100 },
    { monat: "2026-07", einnahmen: 90_400, ware: 29_200, steuern: 15_900, kosten: 33_400 },
    { monat: "2026-08", einnahmen: 94_100, ware: 46_900, steuern: 14_400, kosten: 32_600 },
    { monat: "2026-09", einnahmen: 101_200, ware: 35_300, steuern: 23_400, kosten: 33_200 },
    { monat: "2026-10", einnahmen: 113_600, ware: 44_600, steuern: 13_400, kosten: 33_900 },
  ].map((c) => ({ ...c, ueberschuss: c.einnahmen - c.ware - c.steuern - c.kosten }));

  const tief = tiefpunkt(tage);
  const jahrShop = umsatzMonate.reduce((s, m) => s + m.shop, 0);
  const jahrLaden = umsatzMonate.reduce((s, m) => s + m.laden, 0);

  return {
    stand: `${HEUTE}T08:15:00+01:00`,
    konten: {
      gesamt: gesamt + paypal + shopify,
      liste: [
        { name: "Geschäftskonto", saldo: gesamt },
        { name: "PayPal", saldo: paypal },
        { name: "Shopify Payments", saldo: shopify },
      ],
    },
    liquiditaet: { tiefpunkt: tief, puffer: RESERVE },
    umsatz: { monat: "2026-11", shop: nov.shop, laden: nov.laden, jahrShop, jahrLaden, vorjahrMonatShop: 45_900 /* Shop November 2025 bis zum 20. */ },
    ustPlan: {
      jahr: 2026,
      monate: ustMonate.map((m) => ({ monat: m.monat, betrag: m.betrag, status: m.status, faellig: m.faellig, datum: m.datum, bisher: m.bisher })),
      bezahlt: ustMonate.filter((m) => m.status === "bezahlt").reduce((s, m) => s + m.betrag, 0),
      erstattet: -ustMonate.filter((m) => m.status === "erstattet").reduce((s, m) => s + m.betrag, 0),
      offen,
      offenSumme: offen.reduce((s, x) => s + x.betrag, 0),
    },
    kontoKurve: tage.filter((t) => t.ist !== undefined && t.datum >= plusTage(HEUTE, -60)).map((t) => ({ datum: t.datum, ist: t.ist! })),
    umsatzMonate,
    steuerTermine,
    fixkosten: { summe: fix.reduce((s, x) => s + x.monat, 0), posten: fix },
    cashflow: cf,
    checks: [
      { titel: "Rohertrag", wert: "64 %", text: "Vom Umsatz bleibt nach dem Wareneinsatz knapp zwei Drittel. Ziel: über 60 %.", ampel: "gruen" },
      { titel: "Überschuss pro Monat", wert: "+15,6k €", text: "Ø der letzten drei Monate nach Ware, Steuern und Kosten.", ampel: "gruen" },
      { titel: "Umsatz ggü. Vorjahr", wert: "+18 %", text: "Shop Januar bis Oktober im Vergleich zum Vorjahreszeitraum.", ampel: "gruen" },
      { titel: "Tiefster Kontostand", wert: `${Math.round(tief.saldo / 100) / 10}k €`.replace(".", ","), text: `Am ${tief.datum.slice(8, 10)}.${tief.datum.slice(5, 7)}. unter der Reserve von 25k €: Einfuhrabgaben, Gewerbesteuer und Gehälter fallen in wenige Tage.`, ampel: tief.saldo < 0 ? "rot" : tief.saldo < RESERVE ? "gelb" : "gruen" },
      { titel: "Steuerrücklage", wert: "78 %", text: "Rücklage deckt offene USt, Vorauszahlung Q4 und die erwartete Nachzahlung zu gut drei Vierteln.", ampel: "gelb" },
      { titel: "Fixkosten gedeckt", wert: "2,3 Monate", text: "So lange reichen die Konten heute ohne einen einzigen Verkauf.", ampel: "gruen" },
    ],
    estGewst: {
      jahr: 2026,
      gewinnJahr: 186_400,
      gewinnBisher: 151_900,
      bisMonat: "2026-10",
      monate: 10,
      est: 58_900,
      gewst: 23_700,
      vzEst: 48_000,
      vzGewst: 20_000,
      bezahltEst: 36_000,
      bezahltGewst: 20_000,
      offen: 12_000,
    },
  };
}
