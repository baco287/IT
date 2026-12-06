import { BASE_PATH } from "@/lib/company";

/* Bildschirmvideo eines Projekts im Browserrahmen: startet stumm und in Schleife, sobald es
   sichtbar ist. Wer weniger Bewegung eingestellt hat, sieht Bedienelemente statt Autostart.
   Videos und Poster entstehen mit scripts/aufnahmen/ (Demodaten, keine echten Kundendaten). */
export default function ProjektVideo({
  name,
  ordner,
  address,
  label,
  onDark = false,
  className = "",
}: {
  /** Dateiname ohne Endung, z. B. "liquiditaet" */
  name: string;
  /** Ordner unter /videos, z. B. "finanz-cockpit" */
  ordner: string;
  address: string;
  /** Beschreibung des Videoinhalts für Screenreader */
  label: string;
  onDark?: boolean;
  className?: string;
}) {
  const basis = `${BASE_PATH}/videos/${ordner}/${name}`;
  return (
    <div
      className={`overflow-hidden rounded-[14px] border ${
        onDark ? "border-edge bg-night-2" : "border-rule bg-white shadow-[0_30px_60px_-32px_rgba(10,18,32,0.45)]"
      } ${className}`}
    >
      <div className={`flex items-center gap-3 border-b px-4 py-2.5 ${onDark ? "border-edge bg-night-3" : "border-rule bg-fog"}`}>
        <span className="flex gap-1.5" aria-hidden>
          <span className={`h-2.5 w-2.5 rounded-full ${onDark ? "bg-white/15" : "bg-ink/15"}`} />
          <span className={`h-2.5 w-2.5 rounded-full ${onDark ? "bg-white/15" : "bg-ink/15"}`} />
          <span className={`h-2.5 w-2.5 rounded-full ${onDark ? "bg-white/15" : "bg-ink/15"}`} />
        </span>
        <span className={`truncate rounded-md px-3 py-1 text-[13px] ${onDark ? "bg-night text-haze" : "bg-white text-muted"}`}>{address}</span>
      </div>
      <video
        className="block aspect-[16/10] h-auto w-full bg-white motion-reduce:hidden"
        poster={`${basis}-poster.webp`}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
      >
        <source src={`${basis}.mp4`} type="video/mp4" />
      </video>
      {/* Bei „weniger Bewegung“: kein Autostart, aber abspielbar */}
      <video
        className="hidden aspect-[16/10] h-auto w-full bg-white motion-reduce:block"
        poster={`${basis}-poster.webp`}
        controls
        muted
        playsInline
        preload="none"
        aria-label={label}
      >
        <source src={`${basis}.mp4`} type="video/mp4" />
      </video>
    </div>
  );
}
