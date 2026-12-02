"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide motion, mounted once in the layout. Renders nothing.
 * - Fade-up on scroll: `[data-reveal-target]` elements that start below the fold are
 *   marked pending (hidden by CSS) and revealed as they enter; scrolling back
 *   up fades them out again as they drop below the fold, ready to replay.
 *   Elements already in view at load are left alone, so there's no flash, and
 *   without JS or with reduced motion nothing is ever hidden. Re-runs on
 *   client navigation.
 * - Card spotlight: sets --mx/--my on the hovered `.card-spotlight` so its
 *   glow follows the pointer.
 */
export function MotionEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // React owns `data-reveal-target`; JS owns `data-reveal`. Keeping them
    // separate avoids a hydration mismatch: React never renders the attribute
    // that this effect mutates.
    const targets = [...document.querySelectorAll<HTMLElement>("[data-reveal-target]")].filter(
      (el) => !el.dataset.reveal,
    );
    // Only what starts below the fold is hidden up front; the rest is tracked
    // too, so it can fade out and replay once scrolled down past and back.
    const pending = targets.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
    pending.forEach((el) => (el.dataset.reveal = "pending"));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) el.dataset.reveal = "shown";
          // Left through the bottom edge = the visitor scrolled back up.
          // (Leaving through the top while scrolling down keeps it shown.)
          else if (entry.boundingClientRect.top > 0) el.dataset.reveal = "pending";
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      // Don't leave anything hidden if we unmount mid-page.
      targets.forEach((el) => {
        if (el.dataset.reveal === "pending") el.dataset.reveal = "shown";
      });
    };
  }, [pathname]);

  useEffect(() => {
    // The spotlight is decorative: skip it on touch devices and when the
    // visitor asked for reduced motion.
    if (
      window.matchMedia("(hover: none)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const cards = [...document.querySelectorAll<HTMLElement>(".card-spotlight")];
    let frame = 0;
    let latestEvent: PointerEvent | null = null;
    let activeCard: HTMLElement | null = null;
    const updateSpotlight = () => {
      frame = 0;
      if (!latestEvent || !activeCard) return;
      const r = activeCard.getBoundingClientRect();
      activeCard.style.setProperty("--mx", `${latestEvent.clientX - r.left}px`);
      activeCard.style.setProperty("--my", `${latestEvent.clientY - r.top}px`);
    };
    const onMove = (e: PointerEvent) => {
      latestEvent = e;
      if (!frame) frame = requestAnimationFrame(updateSpotlight);
    };
    const onEnter = (e: PointerEvent) => {
      activeCard = e.currentTarget as HTMLElement;
    };
    const onLeave = (e: PointerEvent) => {
      const card = e.currentTarget as HTMLElement;
      card.style.removeProperty("--mx");
      card.style.removeProperty("--my");
      if (activeCard === card) activeCard = null;
    };
    cards.forEach((card) => {
      card.addEventListener("pointerenter", onEnter, { passive: true });
      card.addEventListener("pointermove", onMove, { passive: true });
      card.addEventListener("pointerleave", onLeave, { passive: true });
    });
    return () => {
      cards.forEach((card) => {
        card.removeEventListener("pointerenter", onEnter);
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
      });
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
