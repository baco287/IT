/* Gezeichnetes „Kundenfoto“ für die Farbberatung: Haar von hinten, ohne Gesicht.
   Ersetzt echte Fotos, damit die Demo keine Bilder realer Personen zeigt. */

type Props = {
  haar: [string, string, string];
  straehnen?: string;
  kunstlicht?: boolean;
  id: string;
  className?: string;
  /** Messpunkte Ansatz/Längen/Spitzen einblenden */
  messpunkte?: boolean;
};

// feste Pseudozufallszahlen, damit Server und Browser dasselbe Bild zeichnen
const zufall = (i: number) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

const STRAENGE = Array.from({ length: 46 }, (_, i) => {
  const t = i / 45;
  const oben = 104 + (t - 0.5) * 120;
  const unten = 52 + t * 196 + (zufall(i) - 0.5) * 10;
  const mitte = oben + (unten - oben) * 0.5 + (zufall(i + 99) - 0.5) * 14;
  return { d: `M${oben.toFixed(1)},${(34 + Math.abs(t - 0.5) * 50).toFixed(1)} C${mitte.toFixed(1)},150 ${(unten + (zufall(i + 7) - 0.5) * 8).toFixed(1)},250 ${unten.toFixed(1)},${(318 + zufall(i + 3) * 16).toFixed(1)}`, hell: zufall(i + 50) > 0.5, breite: Math.round((0.8 + zufall(i + 20) * 1.8) * 10) / 10 };
});

export const MESSPUNKTE = [
  { x: 150, y: 70, label: "Ansatz" },
  { x: 128, y: 190, label: "Längen" },
  { x: 176, y: 300, label: "Spitzen" },
];

export default function HaarBild({ haar, straehnen, kunstlicht, id, className = "", messpunkte }: Props) {
  const g = `haar-${id}`;
  return (
    <svg viewBox="0 0 300 360" className={className} role="img" aria-label="Gezeichnetes Beispielfoto: Haar von hinten">
      <defs>
        <linearGradient id={`${g}-wand`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={kunstlicht ? "#5b4a33" : "#eef0ee"} />
          <stop offset="1" stopColor={kunstlicht ? "#2b2118" : "#d9ddd9"} />
        </linearGradient>
        <linearGradient id={`${g}-haar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={haar[0]} />
          <stop offset="0.22" stopColor={haar[0]} />
          <stop offset="0.6" stopColor={haar[1]} />
          <stop offset="1" stopColor={haar[2]} />
        </linearGradient>
        <linearGradient id={`${g}-str`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={straehnen ?? "#fff"} stopOpacity="0" />
          <stop offset="0.35" stopColor={straehnen ?? "#fff"} stopOpacity="0.35" />
          <stop offset="1" stopColor={straehnen ?? "#fff"} stopOpacity="0.95" />
        </linearGradient>
        <radialGradient id={`${g}-glanz`} cx="0.5" cy="0.2" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity="0.32" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${g}-volumen`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.38" />
          <stop offset="0.28" stopColor="#000" stopOpacity="0.04" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="0.8" stopColor="#000" stopOpacity="0.08" />
          <stop offset="1" stopColor="#000" stopOpacity="0.4" />
        </linearGradient>
        <clipPath id={`${g}-clip`}>
          <path d="M84,100 C72,26 228,26 216,100 C228,170 246,262 254,330 L238,341 L222,335 L206,347 L188,338 L170,349 L150,340 L132,349 L114,338 L96,347 L79,337 L62,344 L46,330 C54,262 72,170 84,100Z" />
        </clipPath>
      </defs>
      <rect width="300" height="360" fill={`url(#${g}-wand)`} />
      {/* Schultern und Pullover */}
      <path d="M10,360 C14,300 60,272 150,268 C240,272 286,300 290,360Z" fill={kunstlicht ? "#3a3f4a" : "#9fb4c7"} />
      <path d="M10,360 C14,300 60,272 150,268 C240,272 286,300 290,360Z" fill="#000" opacity="0.06" />
      {/* Haar */}
      <g clipPath={`url(#${g}-clip)`}>
        <rect width="300" height="360" fill={`url(#${g}-haar)`} />
        {STRAENGE.map((s, i) => (
          <path key={i} d={s.d} fill="none" stroke={s.hell ? "#fff" : "#000"} strokeOpacity={s.hell ? 0.1 : 0.16} strokeWidth={s.breite} />
        ))}
        {straehnen &&
          STRAENGE.filter((_, i) => i % 3 === 1).map((s, i) => <path key={`s${i}`} d={s.d} fill="none" stroke={`url(#${g}-str)`} strokeWidth={4 + (i % 3) * 2} strokeLinecap="round" />)}
        <rect width="300" height="360" fill={`url(#${g}-volumen)`} />
        <ellipse cx="150" cy="80" rx="80" ry="60" fill={`url(#${g}-glanz)`} />
        {/* Scheitel */}
        <path d="M150,30 C149,48 150,62 151,78" stroke="#000" strokeOpacity="0.25" strokeWidth="1.4" fill="none" />
      </g>
      {kunstlicht && <rect width="300" height="360" fill="#1a0f00" opacity="0.5" style={{ mixBlendMode: "multiply" }} />}
      {kunstlicht && <rect width="300" height="360" fill="#ffb347" opacity="0.18" />}
      {messpunkte &&
        MESSPUNKTE.map((p) => (
          <g key={p.label}>
            <circle cx={p.x} cy={p.y} r="11" fill="none" stroke="#fff" strokeWidth="2.5" />
            <circle cx={p.x} cy={p.y} r="11" fill="none" stroke="#111" strokeOpacity="0.35" strokeWidth="1" />
            <rect x={p.x + 15} y={p.y - 10} width={p.label.length * 6.6 + 12} height="20" rx="10" fill="#fff" fillOpacity="0.92" />
            <text x={p.x + 21} y={p.y + 4} fontSize="11" fontWeight="600" fill="#111">{p.label}</text>
          </g>
        ))}
    </svg>
  );
}

/** Kleine Extension-Strähne als Farbmuster (Tape oben, Haar läuft nach unten aus). */
export function Straehne({ farben, id, className = "" }: { farben: [string, string, string]; id: string; className?: string }) {
  const g = `str-${id}`;
  return (
    <svg viewBox="0 0 60 120" className={className} aria-hidden>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={farben[0]} />
          <stop offset="0.5" stopColor={farben[1]} />
          <stop offset="1" stopColor={farben[2]} />
        </linearGradient>
      </defs>
      <path d="M12,14 C10,50 14,90 22,116 C28,120 34,120 40,116 C46,90 50,50 48,14Z" fill={`url(#${g})`} />
      {[18, 24, 30, 36, 42].map((x, i) => (
        <path key={x} d={`M${x},16 C${x - 1},60 ${x + (i % 2 ? 2 : -2)},96 ${30 + (x - 30) * 0.3},116`} stroke="#000" strokeOpacity="0.12" strokeWidth="0.8" fill="none" />
      ))}
      <rect x="9" y="6" width="42" height="12" rx="3" fill="#f4f1ec" stroke="#d6d0c6" />
    </svg>
  );
}
