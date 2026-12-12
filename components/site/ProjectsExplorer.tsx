"use client";
import { useMemo, useState } from "react";
import ProjectCover from "./ProjectCover";
import ProjectLinks from "./ProjectLinks";
import type { Project } from "@/types/portfolio";

const PAGE = 6;

export default function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");
  const [limit, setLimit] = useState(PAGE);

  const techs = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => p.tech.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
    return [...counts.entries()]
      .filter(([, c]) => c > 1)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([t]) => t);
  }, [projects]);

  const filtered = filter === "All" ? projects : projects.filter((p) => p.tech.includes(filter));
  const visible = filtered.slice(0, limit);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        {["All", ...techs].map((t) => (
          <button
            key={t}
            onClick={() => {
              setFilter(t);
              setLimit(PAGE);
            }}
            className={`rounded-full border px-3.5 py-1.5 text-xs transition ${
              filter === t
                ? "border-transparent bg-fg text-bg"
                : "border-line text-muted hover:border-white/20 hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <article key={p.id} className="card card-hover group flex flex-col overflow-hidden">
            <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-elevated">
              <ProjectCover
                src={p.image}
                title={p.title}
                category={p.category}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="font-medium tracking-tight">{p.title}</h4>
                {p.year && <span className="font-mono text-[11px] text-muted">{p.year}</span>}
              </div>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.slice(0, 4).map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
              <div className="mt-auto pt-5">
                <ProjectLinks links={p.links} compact />
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length > limit && (
        <div className="mt-10 flex justify-center">
          <button onClick={() => setLimit((l) => l + PAGE)} className="btn-ghost">
            Show more ({filtered.length - limit})
          </button>
        </div>
      )}
    </>
  );
}
