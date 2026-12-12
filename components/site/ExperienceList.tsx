"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "./Reveal";
import type { Experience } from "@/types/portfolio";

/**
 * First role is always expanded. The rest stay collapsed and open on hover
 * (pointer devices) or on tap / keyboard (touch + a11y).
 */
export default function ExperienceList({ items }: { items: Experience[] }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <ol className="space-y-4">
      {items.map((exp, i) => {
        const bullets = exp.description.split("\n").map((b) => b.trim()).filter(Boolean);
        const current = /present/i.test(exp.period);
        const pinned = i === 0;
        const isOpen = pinned || open === exp.id;
        const panelId = `exp-${exp.id}`;

        return (
          <Reveal
            as="li"
            key={exp.id}
            delay={i * 0.04}
            data-open={isOpen}
            className="group card card-hover grid gap-4 p-5 md:grid-cols-[180px_1fr] md:gap-8 md:p-7"
          >
            <div className="flex flex-row flex-wrap items-center gap-2 md:flex-col md:items-start">
              <span className="font-mono text-xs uppercase tracking-wider text-muted">{exp.period}</span>
              {current && (
                <span className="chip border-live/25 bg-live/[0.07] text-live">
                  <span className="h-1.5 w-1.5 rounded-full bg-live" /> Current
                </span>
              )}
            </div>

            <div className="min-w-0">
              <button
                type="button"
                disabled={pinned || bullets.length === 0}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen((o) => (o === exp.id ? null : exp.id))}
                className="flex w-full items-start justify-between gap-4 text-left disabled:cursor-default"
              >
                <span>
                  <span className="block text-lg font-semibold tracking-tight md:text-xl">
                    {exp.role} <span className="text-accent">·</span>{" "}
                    <span className="font-serif text-[1.15em] font-normal italic text-fg/80">{exp.company}</span>
                  </span>
                  <span className="mt-1 block text-sm text-muted">{exp.focus}</span>
                </span>
                {!pinned && bullets.length > 0 && (
                  <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-md border border-line text-muted transition-colors duration-300 group-data-[open=true]:border-accent/40 group-data-[open=true]:text-accent [@media(hover:hover)]:group-hover:border-accent/40 [@media(hover:hover)]:group-hover:text-accent">
                    <ChevronDown className="h-4 w-4 transition-transform duration-300 group-data-[open=true]:rotate-180 [@media(hover:hover)]:group-hover:rotate-180" />
                  </span>
                )}
              </button>

              {bullets.length > 0 && (
                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0 group-has-[:focus-visible]:grid-rows-[1fr] group-has-[:focus-visible]:opacity-100 [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-hover:opacity-100"
                  }`}
                >
                  <div className="overflow-hidden">
                    <ul className="space-y-2 pt-4">
                      {bullets.map((b) => (
                        <li key={b} className="relative pl-4 text-[15px] leading-relaxed text-fg/75">
                          <span className="absolute left-0 top-[0.62em] h-1 w-1 rounded-full bg-accent" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
