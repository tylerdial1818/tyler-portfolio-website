"use client";

import { useEffect, useRef } from "react";

const TRANSPARENT = new Set(["rgba(0, 0, 0, 0)", "transparent"]);

/**
 * Walk up from the element under the nav bar until we hit an opaque
 * background, so the backdrop matches the section scrolling beneath it
 * (light or dark).
 */
function backgroundAt(x: number, y: number): string {
  let el: Element | null = document.elementFromPoint(x, y);
  while (el) {
    const bg = getComputedStyle(el).backgroundColor;
    if (!TRANSPARENT.has(bg)) return bg;
    el = el.parentElement;
  }
  return getComputedStyle(document.body).backgroundColor;
}

interface NavBackdropProps {
  /** Scroll offset (as a fraction of viewport height) before the bar appears. */
  revealAt: number;
}

/**
 * Solid bar behind the fixed nav so the logo and links never sit on top of
 * page content. It is invisible at the top of the page and fades in once the
 * user scrolls past `revealAt`.
 */
export default function NavBackdrop({ revealAt }: NavBackdropProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let ticking = false;

    const update = () => {
      const visible = window.scrollY > window.innerHeight * revealAt;
      el.style.opacity = visible ? "1" : "0";
      if (visible) {
        // Sample just below the bar; the bar itself ignores pointer events,
        // so elementFromPoint looks straight through it.
        el.style.backgroundColor = backgroundAt(
          window.innerWidth / 2,
          el.offsetHeight + 1
        );
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [revealAt]);

  return (
    <div
      aria-hidden
      ref={ref}
      style={{
        height: "var(--nav-h)",
        inset: "0 0 auto 0",
        opacity: 0,
        pointerEvents: "none",
        position: "fixed",
        transition:
          "opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        zIndex: 99,
      }}
    />
  );
}
