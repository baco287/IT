import Image, { type StaticImageData } from "next/image";

/* Bildschirmfoto einer Kunden-Website im schlichten Browserrahmen.
   Mit `href` ist das Bild ein zusätzlicher Klickbereich (für Tastatur und Screenreader
   unsichtbar – dafür gibt es daneben immer einen beschrifteten Button). */
export default function BrowserFrame({
  src,
  address,
  href,
  onDark = false,
  priority = false,
  className = "",
}: {
  src: StaticImageData;
  address: string;
  href?: string;
  onDark?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const frame = `group block overflow-hidden rounded-[14px] border ${
    onDark ? "border-edge bg-night-2" : "border-rule bg-white shadow-[0_30px_60px_-32px_rgba(10,18,32,0.45)]"
  } ${className}`;

  const inner = (
    <>
      <div className={`flex items-center gap-3 border-b px-4 py-2.5 ${onDark ? "border-edge bg-night-3" : "border-rule bg-fog"}`}>
        <span className="flex gap-1.5" aria-hidden>
          <span className={`h-2.5 w-2.5 rounded-full ${onDark ? "bg-white/15" : "bg-ink/15"}`} />
          <span className={`h-2.5 w-2.5 rounded-full ${onDark ? "bg-white/15" : "bg-ink/15"}`} />
          <span className={`h-2.5 w-2.5 rounded-full ${onDark ? "bg-white/15" : "bg-ink/15"}`} />
        </span>
        <span className={`truncate rounded-md px-3 py-1 text-[13px] ${onDark ? "bg-night text-haze" : "bg-white text-muted"}`}>
          {address}
        </span>
      </div>
      <Image
        src={src}
        alt=""
        priority={priority}
        sizes="(min-width: 1024px) 640px, 100vw"
        className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:transition-none"
      />
    </>
  );

  return href ? (
    <a href={href} target="_blank" rel="noopener" tabIndex={-1} aria-hidden className={frame}>
      {inner}
    </a>
  ) : (
    <div className={frame}>{inner}</div>
  );
}
