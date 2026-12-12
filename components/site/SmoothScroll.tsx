"use client";
import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Lenis smooth scrolling — one rAF loop for the whole page, so scroll-linked
 * work stays cheap. Disabled when the user prefers reduced motion.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      smoothWheel: true,
      anchors: { offset: -72 },
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
