"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { merkeSeite } from "@/lib/herkunft";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
import Wordmark from "./Wordmark";
import { btnSolid } from "./ui";
import { NAV, NAV_GROUPS, isActive, type NavGroup } from "@/lib/navigation";
import { CTA_LABEL, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/company";

type GroupKey = "leistungen" | "loesungen";

/* Aufklappmenü am Desktop: per Klick, Tastatur und Maus bedienbar, Esc schließt. */
function DesktopGroup({
  id,
  group,
  open,
  active,
  aufDunkel,
  onOpen,
  onClose,
}: {
  id: GroupKey;
  group: NavGroup;
  open: boolean;
  active: boolean;
  /** Menü liegt gerade auf einem dunklen Abschnitt (Startseite, Shopify-Seite) */
  aufDunkel: boolean;
  onOpen: () => void;
  onClose: (focusButton?: boolean) => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  /* Per Maus geöffnet? Dann schließt ein Klick auf denselben Punkt das Menü nicht gleich wieder. */
  const openedByHover = useRef(false);
  const panelId = `menu-${id}`;

  // Esc schließt und gibt den Fokus an den Button zurück
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <li
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return; // Touch öffnet nur per Tippen
        window.clearTimeout(timer.current);
        if (!open) openedByHover.current = true;
        onOpen();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        timer.current = window.setTimeout(() => {
          openedByHover.current = false;
          onClose();
        }, 140);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) onClose();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => {
          if (open && openedByHover.current) {
            openedByHover.current = false;
            return;
          }
          openedByHover.current = false;
          if (open) onClose();
          else onOpen();
        }}
        className={`nav-fx relative inline-flex h-11 items-center gap-1 rounded-[6px] px-2 text-[15px] font-medium transition-colors ${
          aufDunkel ? (open ? "text-white" : "text-mist hover:text-white") : active || open ? "text-ink" : "text-muted hover:text-ink"
        }`}
      >
        {group.label}
        <ChevronDown
          size={15}
          strokeWidth={2.2}
          className={`transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
        {active && <span className="absolute inset-x-2 bottom-1 h-0.5 bg-signal-ink" aria-hidden />}
      </button>

      {/* Nur geöffnet im Dokument: Links im zugeklappten Menü wären sonst unsichtbare Tab-Ziele */}
      {open && (
      <div
        id={panelId}
        className="absolute left-1/2 top-full z-50 w-[27rem] -translate-x-1/2 pt-4"
      >
        <div className="rounded-[18px] border border-rule bg-white p-2 [--focus-ring:var(--color-signal-ink)] shadow-[0_24px_60px_-24px_rgba(10,18,32,0.35)]">
          <ul>
            {group.items.map((it) => (
              <li key={it.href}>
                <Link
                  href={it.href}
                  onClick={() => onClose()}
                  className="lift-fx block rounded-[10px] px-4 py-3 hover:bg-fog"
                >
                  <span className="block text-[15px] font-semibold text-ink">{it.label}</span>
                  <span className="mt-0.5 block text-[13.5px] leading-snug text-muted">{it.text}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={group.href}
            onClick={() => onClose()}
            className="mt-1 block rounded-[10px] border-t border-rule px-4 py-3 text-[14px] font-semibold text-signal-ink transition-colors hover:bg-fog"
          >
            {group.overview}
          </Link>
        </div>
      </div>
      )}
    </li>
  );
}

export default function Navbar() {
  const pathname = usePathname() || "/";
  useEffect(() => merkeSeite(pathname), [pathname]);
  const [scrolled, setScrolled] = useState(false);
  /* Startseite: solange das Menü über dem dunklen Anfang liegt, steht es hell auf Dunkel */
  const [ueberDunkel, setUeberDunkel] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<GroupKey | null>(null);
  const [mobileGroup, setMobileGroup] = useState<GroupKey | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // Liegt das Menü gerade auf einem dunklen Abschnitt?
      setUeberDunkel(
        [...document.querySelectorAll("[data-dunkel]")].some((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= 36 && r.bottom > 36;
        }),
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Menüs schließen, sobald eine andere Seite geöffnet wird
  useEffect(() => {
    setMobileOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  // Mobiles Menü: Seite dahinter sperren, Esc schließt
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const behind = Array.from(document.querySelectorAll<HTMLElement>("main, footer"));
    behind.forEach((el) => el.setAttribute("inert", ""));
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      behind.forEach((el) => el.removeAttribute("inert"));
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);
  /* Seiten mit dunklem Grund: Startseite und Shopify-Seite */
  const dunkleSeite = pathname === "/" || pathname.startsWith("/shopify-agentur") || pathname.startsWith("/business-ai");
  const dunkel = dunkleSeite && ueberDunkel && !mobileOpen;
  /* „Über QonteX“: durchsichtig über dem Studiobild, bis gescrollt wird */
  const klar = pathname.startsWith("/ueber") && !scrolled && !mobileOpen;

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-200 ${
        dunkel
          ? `nav-dunkel on-dark ${scrolled ? "border-white/10 bg-night-deep/70 backdrop-blur-xl backdrop-saturate-150" : "border-transparent bg-transparent backdrop-blur-none"}`
          : klar
            ? "border-transparent bg-transparent backdrop-blur-none"
            : scrolled || mobileOpen
              ? dunkleSeite && !mobileOpen
                ? "border-ink/10 bg-white/60 backdrop-blur-xl"
                : "border-rule bg-white/95"
              : "border-transparent bg-white"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[78rem] items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="QonteX – zur Startseite" className="flex min-h-11 flex-none items-center">
          <Wordmark onDark={dunkel} />
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden lg:block">
          <ul className="flex items-center gap-5">
            {NAV.map((item) => {
              if (item.kind === "group") {
                const group = NAV_GROUPS[item.key];
                return (
                  <DesktopGroup
                    key={item.key}
                    id={item.key}
                    group={group}
                    open={openGroup === item.key}
                    active={isActive(pathname, group.href)}
                    aufDunkel={dunkel}
                    onOpen={() => setOpenGroup(item.key)}
                    onClose={() => setOpenGroup((g) => (g === item.key ? null : g))}
                  />
                );
              }
              const active = isActive(pathname, item.href);
              return (
                /* Auf schmalen Bildschirmen (1024 bis 1150 px) fehlt der Platz für sechs Einträge:
                   „Kontakt“ steht dort schon im Knopf rechts */
                <li key={item.href} className={item.href === "/kontakt" ? "hidden min-[1150px]:block" : undefined}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`nav-fx relative inline-flex h-11 items-center whitespace-nowrap rounded-[6px] px-2 text-[15px] font-medium transition-colors ${
                      dunkel ? "text-mist hover:text-white" : active ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.neu && <span aria-hidden className={`mr-2 h-[7px] w-[7px] flex-none rounded-full ${dunkel ? "bg-signal" : "bg-signal-ink"}`} />}
                    {item.label}
                    {active && <span className="absolute inset-x-2 bottom-1 h-0.5 bg-signal-ink" aria-hidden />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/kontakt"
            className={`btn-fx fx-solid hidden min-h-11 items-center justify-center whitespace-nowrap rounded-[10px] px-5 text-[15px] font-semibold transition-colors duration-300 hover:text-night sm:inline-flex ${
              dunkel ? "bg-white text-night" : "bg-night text-white"
            }`}
          >
            {CTA_LABEL}
          </Link>
          <a
            href={PHONE_HREF}
            aria-label={`QonteX anrufen: ${PHONE_DISPLAY}`}
            className={`grid h-11 w-11 place-items-center rounded-[10px] border sm:hidden ${
              dunkel ? "border-white/30 text-white" : klar ? "border-ink/30 text-ink" : "border-rule text-ink"
            }`}
          >
            <Phone size={18} strokeWidth={2} aria-hidden />
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className={`grid h-11 w-11 place-items-center rounded-[10px] border transition-colors lg:hidden ${
              dunkel ? "border-white/30 text-white hover:border-white" : klar ? "border-ink/30 text-ink hover:border-ink" : "border-rule text-ink hover:border-ink"
            }`}
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobiles Menü"
          className="h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-rule bg-white lg:hidden"
        >
          <div className="mx-auto w-full max-w-2xl px-5 pb-10 pt-2 sm:px-8">
            <ul className="divide-y divide-rule">
              {NAV.map((item) => {
                if (item.kind === "link") {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMobile}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-14 items-center text-[17px] font-semibold ${
                          active ? "text-signal-ink" : "text-ink"
                        }`}
                      >
                        {item.neu && <span aria-hidden className="mr-2.5 h-2 w-2 flex-none rounded-full bg-signal-ink" />}
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                const group = NAV_GROUPS[item.key];
                const expanded = mobileGroup === item.key;
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      className="flex min-h-14 w-full items-center justify-between text-left text-[17px] font-semibold text-ink"
                      aria-expanded={expanded}
                      aria-controls={`mobile-${item.key}`}
                      onClick={() => setMobileGroup(expanded ? null : item.key)}
                    >
                      {group.label}
                      <ChevronDown
                        size={20}
                        strokeWidth={2}
                        className={`text-muted transition-transform duration-200 motion-reduce:transition-none ${
                          expanded ? "rotate-180" : ""
                        }`}
                        aria-hidden
                      />
                    </button>
                    <ul id={`mobile-${item.key}`} hidden={!expanded} className="pb-3">
                      {group.items.map((it) => (
                        <li key={it.href}>
                          <Link
                            href={it.href}
                            onClick={closeMobile}
                            aria-current={isActive(pathname, it.href) ? "page" : undefined}
                            className="flex min-h-12 items-center pl-4 text-[16px] text-text"
                          >
                            {it.label}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link
                          href={group.href}
                          onClick={closeMobile}
                          className="flex min-h-12 items-center pl-4 text-[15px] font-semibold text-signal-ink"
                        >
                          {group.overview}
                        </Link>
                      </li>
                    </ul>
                  </li>
                );
              })}
            </ul>

            <Link href="/kontakt" onClick={closeMobile} className={`${btnSolid} mt-6 w-full`}>
              {CTA_LABEL}
            </Link>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <a
                href={PHONE_HREF}
                className="flex min-h-12 items-center justify-center gap-2 rounded-[10px] border border-rule text-[15px] font-semibold text-ink"
              >
                <Phone size={17} strokeWidth={2} className="text-signal-ink" aria-hidden />
                Anrufen
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobile}
                className="flex min-h-12 items-center justify-center gap-2 rounded-[10px] border border-rule text-[15px] font-semibold text-ink"
              >
                <MessageCircle size={17} strokeWidth={2} className="text-signal-ink" aria-hidden />
                WhatsApp
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
