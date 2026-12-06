"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * Seitenwechsel: Beim Klick auf einen internen Link zieht ein Navy-Blatt von unten über die
 * Seite, dann wird gewechselt, und das Blatt gibt die neue Seite nach oben frei (2 × 0,32 s).
 * Externe Links, neue Tabs, Sprungmarken auf derselben Seite, Zurück/Vor und „Bewegung
 * reduzieren“ wechseln ohne Blatt. Links mit `data-no-transition` werden ausgelassen.
 * Ohne JavaScript bleibt alles normale Navigation.
 */
const EASE = "cubic-bezier(0.25, 1, 0.5, 1)";
const DURATION = 320;

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLParagraphElement>(null);
  const pending = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (reduce.matches) return;
      const a = (e.target as Element | null)?.closest("a");
      if (!a || !a.href) return;
      if ((a.target && a.target !== "_self") || a.hasAttribute("download") || a.hasAttribute("data-no-transition")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // Sprungmarke auf derselben Seite
      const el = curtain.current;
      if (!el) return;
      e.preventDefault(); // next/link sieht defaultPrevented und navigiert nicht selbst
      // Zettel auf dem Blatt: wohin es geht (sichtbarer Linktext, ohne Hinweise für Screenreader)
      const text = (a.querySelector("[data-label]")?.textContent || a.innerText || a.getAttribute("aria-label") || "")
        .replace(/\s+/g, " ")
        .replace(/\(öffnet in neuem Tab\)/, "")
        .trim();
      if (label.current) {
        label.current.textContent = text.length > 2 && text.length <= 42 ? text : "";
        label.current.hidden = !label.current.textContent;
      }
      if (pending.current) return;
      pending.current = true;
      const href = url.pathname + url.search + url.hash;
      router.prefetch(href);
      el.style.visibility = "visible";
      el.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], {
        duration: DURATION,
        easing: EASE,
        fill: "forwards",
      }).finished.then(() => router.push(href));
    };
    const onPop = () => {
      pending.current = false;
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, [router]);

  // Neue Seite ist da: Blatt nach oben wegziehen
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = curtain.current;
    if (!el || !pending.current) return;
    pending.current = false;
    const anim = el.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }], {
      duration: DURATION,
      easing: EASE,
      fill: "forwards",
      delay: 40,
    });
    anim.finished.then(() => {
      el.style.visibility = "hidden";
      el.getAnimations().forEach((a) => a.cancel());
    });
  }, [pathname]);

  return (
    <div ref={curtain} className="page-curtain grid place-items-center" aria-hidden>
      <p ref={label} hidden className="note relative max-w-[80vw] px-7 py-5 text-[clamp(2rem,5vw,3.2rem)] [rotate:-3deg]" />
    </div>
  );
}
