import Link from "next/link";
import Wordmark from "./Wordmark";
import { container } from "./ui";
import { BRANCHEN } from "@/lib/branchen";
import { BA_NAV, NAV_GROUPS } from "@/lib/navigation";
import { ADDRESS_LINE, COMPANY, EMAIL, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/company";

const COMPANY_LINKS = [
  { label: "Über QonteX", href: "/ueber" },
  { label: "Referenzen", href: "/referenzen" },
  { label: "Ratgeber", href: "/ratgeber" },
  { label: "Kontakt", href: "/kontakt" },
  { label: "IT-Betreuung", href: "/leistungen#it-betreuung" },
];

/* Branchen, Regionen und Werkzeuge zum Selbermachen: nicht im Hauptmenü, deshalb hier */
const MORE_LINKS = [
  { label: "Branchen", href: "/branchen" },
  ...BRANCHEN.map((b) => ({ label: b.name, href: `/branchen/${b.slug}` })),
  { label: "Anwendungsfälle", href: "/loesungen#anwendungsfaelle" },
  { label: "Österreich", href: "/oesterreich" },
  { label: "Bremen und Umgebung", href: "/bremen" },
  { label: "Automatisierungsrechner", href: "/tools/automatisierungsrechner" },
  { label: "Digitalisierungscheck", href: "/tools/digitalisierungscheck" },
  { label: "Buchungs-Demo", href: "/demo" },
];

const linkCls = "inline-flex min-h-10 items-center py-1 text-[15px] leading-snug text-haze transition-[color,transform] duration-300 hover:translate-x-1 hover:text-white motion-reduce:transition-none";

export default function Footer() {
  const groups = [
    { title: "Leistungen", links: NAV_GROUPS.leistungen.items },
    { title: "Lösungen", links: [{ href: BA_NAV.href, label: "QonteX Business AI" }, ...NAV_GROUPS.loesungen.items] },
    { title: "Unternehmen", links: COMPANY_LINKS },
    { title: "Für Sie", links: MORE_LINKS },
  ];

  return (
    <footer data-dunkel className="on-dark border-t border-edge bg-night text-haze">
      <div className={`${container} pb-10 pt-16 lg:pt-20`}>
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="max-w-sm">
            <Link href="/" aria-label="QonteX – zur Startseite" className="inline-flex min-h-11 items-center">
              <Wordmark />
            </Link>
            <p className="mt-4 text-[15px] leading-relaxed">
              KI, Automatisierung, Websites und Software für kleine und mittlere Unternehmen in
              Deutschland und Österreich.
            </p>
            <ul className="mt-6 text-[15px]">
              <li>
                <a href={PHONE_HREF} className="inline-flex min-h-10 items-center font-medium text-white hover:text-signal">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center font-medium text-white hover:text-signal"
                >
                  Per WhatsApp schreiben
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="inline-flex min-h-10 items-center font-medium text-white hover:text-signal">
                  {EMAIL}
                </a>
              </li>
              <li className="pt-2">{ADDRESS_LINE}</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-10 min-[420px]:grid-cols-2 xl:grid-cols-4">
            {groups.map((g) => (
              <nav key={g.title} aria-label={g.title}>
                <p className="text-[15px] font-semibold text-white">{g.title}</p>
                <ul className="mt-3">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={linkCls}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-edge pt-6 text-[14px]">
          <p>
            © {new Date().getFullYear()} {COMPANY.brand}, ein Angebot der {COMPANY.legalName}
          </p>
          <nav aria-label="Rechtliches" className="flex gap-6">
            <Link href="/impressum" className="inline-flex min-h-11 items-center hover:text-white">
              Impressum
            </Link>
            <Link href="/datenschutz" className="inline-flex min-h-11 items-center hover:text-white">
              Datenschutz
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
