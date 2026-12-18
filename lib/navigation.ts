import { LEISTUNGEN, LOESUNGEN, offerHref } from "./offers";
import { SHOPIFY_PFAD } from "./shopify";

/* Eigene Landingpage außerhalb von /leistungen/<slug>/, im Menü unter „Leistungen“ */
export const SHOPIFY_NAV: NavLink = {
  href: SHOPIFY_PFAD,
  label: "Shopify & E-Commerce",
  text: "Shopify-Shops entwickeln, optimieren und automatisieren.",
};

export type NavLink = { href: string; label: string; text?: string };
export type NavGroup = { label: string; href: string; overview: string; items: NavLink[] };

/** Hauptnavigation: Leistungen | Lösungen | Referenzen | Über QonteX | Kontakt (Startseite über das Logo) */
export const NAV_GROUPS: Record<"leistungen" | "loesungen", NavGroup> = {
  leistungen: {
    label: "Leistungen",
    href: "/leistungen",
    overview: "Alle Leistungen im Überblick",
    items: [...LEISTUNGEN.map((o) => ({ href: offerHref(o), label: o.name, text: o.short })), SHOPIFY_NAV],
  },
  loesungen: {
    label: "Lösungen",
    href: "/loesungen",
    overview: "Alle Lösungen im Überblick",
    items: LOESUNGEN.map((o) => ({ href: offerHref(o), label: o.name, text: o.short })),
  },
};

export type NavItem = { kind: "link"; href: string; label: string } | { kind: "group"; key: "leistungen" | "loesungen" };

export const NAV: NavItem[] = [
  { kind: "group", key: "leistungen" },
  { kind: "group", key: "loesungen" },
  { kind: "link", href: "/referenzen", label: "Referenzen" },
  { kind: "link", href: "/ueber", label: "Über QonteX" },
  { kind: "link", href: "/kontakt", label: "Kontakt" },
];

export function isActive(pathname: string, href: string): boolean {
  const p = pathname.replace(/\/$/, "") || "/";
  if (href === "/") return p === "/";
  /* Die Shopify-Seite liegt nicht unter /leistungen/, gehört im Menü aber dorthin */
  if (href === "/leistungen" && p === SHOPIFY_PFAD) return true;
  return p === href || p.startsWith(`${href}/`);
}
