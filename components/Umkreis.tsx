/* Karte des Einsatzgebiets auf /bremen/: Bremen in der Mitte, Ringe alle 50 km, Orte an ihrer
   echten Lage (Luftlinie und Richtung aus den Koordinaten gerechnet, nicht von Hand gesetzt).
   Eigene Grafik, kein Kartendienst. Die Ortsnamen stehen auf der Seite auch im Text. */

const BREMEN = { breite: 53.0758, laenge: 8.8072 };
const RADIUS_KM = 150;

/* seite: auf welcher Seite des Punkts der Name steht, damit sich nichts überdeckt */
const ORTE: Array<{ name: string; breite: number; laenge: number; seite: "links" | "rechts" | "oben" }> = [
  { name: "Oldenburg", breite: 53.1435, laenge: 8.2146, seite: "links" },
  { name: "Bremerhaven", breite: 53.5396, laenge: 8.5809, seite: "rechts" },
  { name: "Wilhelmshaven", breite: 53.5299, laenge: 8.1126, seite: "links" },
  { name: "Cuxhaven", breite: 53.8659, laenge: 8.6977, seite: "rechts" },
  { name: "Hamburg", breite: 53.5503, laenge: 9.9937, seite: "rechts" },
  { name: "Lüneburg", breite: 53.2509, laenge: 10.4141, seite: "oben" },
  { name: "Hannover", breite: 52.3745, laenge: 9.7386, seite: "links" },
  { name: "Osnabrück", breite: 52.2799, laenge: 8.0472, seite: "links" },
  { name: "Bielefeld", breite: 52.0211, laenge: 8.5347, seite: "rechts" },
];

const GROESSE = 400;
const MITTE = GROESSE / 2;
const MASSSTAB = 186 / RADIUS_KM;

const KM_JE_GRAD = 111.2;
function lage(o: { breite: number; laenge: number }) {
  const x = (o.laenge - BREMEN.laenge) * Math.cos((BREMEN.breite * Math.PI) / 180) * KM_JE_GRAD;
  const y = (o.breite - BREMEN.breite) * KM_JE_GRAD;
  return { x: +(MITTE + x * MASSSTAB).toFixed(1), y: +(MITTE - y * MASSSTAB).toFixed(1) };
}

export default function Umkreis({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${GROESSE} ${GROESSE}`}
      role="img"
      aria-label="Karte: Bremen in der Mitte, darum Ringe für 50, 100 und 150 Kilometer Luftlinie mit Orten wie Oldenburg, Bremerhaven, Hamburg, Hannover und Osnabrück."
      className={`h-auto w-full ${className}`}
    >
      {[150, 100, 50].map((km) => (
        <g key={km}>
          <circle
            cx={MITTE}
            cy={MITTE}
            r={km * MASSSTAB}
            fill="var(--color-signal)"
            fillOpacity={0.05}
            stroke="var(--color-signal)"
            strokeOpacity={km === RADIUS_KM ? 0.9 : 0.3}
            strokeWidth={km === RADIUS_KM ? 1.5 : 1}
          />
          {/* Entfernung am rechten Rand des Rings, leicht unter der Mittelachse */}
          <text
            x={MITTE + km * MASSSTAB - 6}
            y={MITTE + 17}
            textAnchor="end"
            className="tnum"
            fontSize={12}
            fill="var(--color-haze)"
          >
            {km} km
          </text>
        </g>
      ))}
      {ORTE.map((o) => {
        const p = lage(o);
        return (
          <g key={o.name}>
            <circle cx={p.x} cy={p.y} r={3.2} fill="#fff" />
            <text
              x={p.x + { links: -8, rechts: 8, oben: 0 }[o.seite]}
              y={o.seite === "oben" ? p.y - 9 : p.y + 4.6}
              textAnchor={({ links: "end", rechts: "start", oben: "middle" } as const)[o.seite]}
              fontSize={14}
              fontWeight={500}
              fill="#fff"
            >
              {o.name}
            </text>
          </g>
        );
      })}
      <circle cx={MITTE} cy={MITTE} r={7} fill="var(--color-signal)" />
      <text x={MITTE + 13} y={MITTE - 9} fontSize={19} fontWeight={700} fill="#fff">
        Bremen
      </text>
    </svg>
  );
}
