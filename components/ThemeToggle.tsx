"use client";
import { Moon, Sun } from "lucide-react";

/** Light ⇄ dark. The icon is chosen by CSS (dark: variant), so there's no hydration mismatch. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle theme"
      className={`grid h-9 w-9 place-items-center rounded-md border border-line text-fg/80 transition hover:border-ink/25 hover:text-fg ${className}`}
    >
      <Moon size={15} className="dark:hidden" />
      <Sun size={15} className="hidden dark:block" />
    </button>
  );
}
