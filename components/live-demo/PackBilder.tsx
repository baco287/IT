/* Gezeichnete Produkte, Barcodes und das Beweisfoto für die Packplatz-Demo
   (statt echter Produktfotos). */

import { ARTIKEL, type Artikel, type Position } from "@/lib/live-demo/packplatz";

/** Produkt als kleine Zeichnung: Flasche, Tiegel, Tube, Box oder Stück (Seife). */
export function Produkt({ a, className = "", groesse }: { a: Artikel; className?: string; groesse?: number }) {
  const [f, d] = a.farbe;
  const gross = a.variante.startsWith("50") || a.variante.startsWith("150");
  return (
    <svg viewBox="0 0 60 60" width={groesse} height={groesse} className={className} aria-hidden>
      {a.form === "flasche" && (
        <g>
          <rect x="25" y={gross ? 6 : 10} width="10" height="8" rx="1.5" fill={d} />
          <rect x={gross ? 17 : 19} y={gross ? 14 : 18} width={gross ? 26 : 22} height={gross ? 42 : 38} rx="6" fill={f} />
          <rect x={gross ? 21 : 23} y="32" width={gross ? 18 : 14} height="14" rx="2" fill="#fff" opacity="0.85" />
          <rect x={gross ? 19 : 21} y={gross ? 17 : 21} width="4" height="30" rx="2" fill="#fff" opacity="0.35" />
        </g>
      )}
      {a.form === "tiegel" && (
        <g>
          <rect x="10" y="20" width="40" height="9" rx="3" fill={d} />
          <rect x="12" y="28" width="36" height="24" rx="5" fill={f} />
          <rect x="18" y="34" width="24" height="11" rx="2" fill="#fff" opacity="0.85" />
        </g>
      )}
      {a.form === "tube" && (
        <g>
          <rect x="24" y="6" width="12" height="10" rx="2" fill={d} />
          <path d="M22,16 h16 l2,38 h-20z" fill={f} />
          <rect x="25" y="26" width="10" height="18" rx="1.5" fill="#fff" opacity="0.8" />
        </g>
      )}
      {a.form === "box" && (
        <g>
          <rect x="7" y="14" width="46" height="38" rx="3" fill={f} />
          <rect x="27" y="14" width="6" height="38" fill={d} opacity="0.9" />
          <rect x="7" y="29" width="46" height="6" fill={d} opacity="0.9" />
          <path d="M30,14 c-6,-9 -14,-6 -8,0 M30,14 c6,-9 14,-6 8,0" stroke={d} strokeWidth="3" fill="none" />
        </g>
      )}
      {a.form === "stueck" && (
        <g>
          <rect x="9" y="22" width="42" height="26" rx="10" fill={f} />
          <rect x="9" y="22" width="42" height="26" rx="10" fill="none" stroke={d} strokeOpacity="0.4" strokeWidth="2" />
          <ellipse cx="30" cy="35" rx="11" ry="5" fill="#fff" opacity="0.45" />
        </g>
      )}
    </svg>
  );
}

/** EAN als Strichcode (nur zur Anzeige, nicht scanbar). */
export function Strichcode({ ean, className = "" }: { ean: string; className?: string }) {
  const striche: Array<{ x: number; w: number }> = [];
  let x = 0;
  for (const z of `${ean}${ean.split("").reverse().join("")}`) {
    const n = Number(z);
    const w = 1 + (n % 3) * 0.7;
    striche.push({ x, w });
    x += w + 1 + ((n * 7) % 4) * 0.4;
  }
  return (
    <svg viewBox={`0 0 ${x} 20`} preserveAspectRatio="none" className={className} aria-hidden>
      {striche.map((s, i) => <rect key={i} x={s.x} y="0" width={s.w} height="20" fill="#111" />)}
    </svg>
  );
}

/** Gezeichnetes Beweisfoto: Ware neben der Rechnung auf dem Packtisch. */
export function BeweisFoto({ nr, positionen, className = "" }: { nr: string; positionen: Position[]; className?: string }) {
  const teile = positionen.flatMap((p) => Array.from({ length: Math.min(p.menge, 3) }, () => ARTIKEL[p.artikel]));
  const spalten = teile.length <= 4 ? 2 : 3;
  const massstab = spalten === 2 ? 1.75 : 1.3;
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label={`Gezeichnetes Beweisfoto: Ware der Bestellung ${nr} neben der Rechnung`}>
      <defs>
        <linearGradient id={`tisch-${nr}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d6b88f" />
          <stop offset="1" stopColor="#b8925f" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#tisch-${nr})`} />
      {[30, 75, 130, 190, 240, 280].map((y) => <path key={y} d={`M0,${y} C120,${y - 6} 260,${y + 8} 400,${y - 2}`} stroke="#8a6a40" strokeOpacity="0.18" strokeWidth="1.5" fill="none" />)}
      {/* Rechnung */}
      <g transform="rotate(-4 120 150)">
        <rect x="40" y="40" width="150" height="210" fill="#fff" />
        <rect x="40" y="40" width="150" height="210" fill="none" stroke="#000" strokeOpacity="0.08" />
        <text x="54" y="66" fontSize="11" fontWeight="700" fill="#0f766e">Nordlicht</text>
        <text x="54" y="84" fontSize="9" fill="#333">Rechnung {nr}</text>
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x="54" y={100 + i * 16} width={i % 3 === 2 ? 80 : 118} height="5" rx="2" fill="#d4d4d4" />)}
        <rect x="140" y="214" width="36" height="7" rx="2" fill="#a3a3a3" />
      </g>
      {/* Ware */}
      {teile.slice(0, 9).map((a, i) => (
        <g key={i} transform={`translate(${200 + (i % spalten) * (180 / spalten)} ${(teile.length <= 2 ? 70 : 20) + Math.floor(i / spalten) * (spalten === 2 ? 120 : 88)}) scale(${massstab})`}>
          <ellipse cx="30" cy="56" rx="18" ry="4" fill="#000" opacity="0.15" />
          <Produkt a={a} groesse={60} />
        </g>
      ))}
      <rect width="400" height="300" fill="#fff" opacity="0.04" />
    </svg>
  );
}
