"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import type Lenis from "lenis";


/** Floating back-to-top button with a scroll-progress ring. */
export default function ScrollToTop() {
  const [show, setShow] = useState(false);
  const ring = useRef<SVGRectElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      setShow(scrollY > 600);
      if (ring.current) ring.current.style.strokeDashoffset = String(1 - p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const toTop = () => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.1 });
    else scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Scroll to top"
      tabIndex={show ? 0 : -1}
      className={`group fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-md border border-line bg-surface/90 text-fg shadow-lg backdrop-blur transition-[opacity,transform] duration-300 hover:-translate-y-0.5 sm:bottom-7 sm:right-7 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg aria-hidden viewBox="0 0 48 48" className="absolute -inset-px h-[calc(100%+2px)] w-[calc(100%+2px)]">
        <rect
          ref={ring}
          x="1"
          y="1"
          width="46"
          height="46"
          rx="6"
          fill="none"
          stroke="rgb(var(--accent))"
          strokeWidth="2"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset="1"
        />
      </svg>
      <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
