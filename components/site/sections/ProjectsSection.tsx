import Reveal from "../Reveal";
import SectionHeading from "./SectionHeading";
import ProjectCover from "../ProjectCover";
import ProjectLinks from "../ProjectLinks";
import ProjectsExplorer from "../ProjectsExplorer";
import type { Project } from "@/types/portfolio";

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="container py-20 md:py-28">
      <SectionHeading index="03" eyebrow="Selected work" title="Things I've" accent="built.">
        <p className="max-w-sm text-muted">
          {projects.length} projects — from production SaaS to experiments. Featured work first.
        </p>
      </SectionHeading>

      <div className="grid gap-5 md:grid-cols-2">
        {featured.map((p, i) => {
          const wide = i === 0 || (i === featured.length - 1 && (featured.length - 1) % 2 === 1);
          return (
            <Reveal
              as="article"
              key={p.id}
              delay={(i % 2) * 0.06}
              className={`card group overflow-hidden ${wide ? "md:col-span-2" : ""}`}
            >
              <div className={wide ? "grid md:grid-cols-[1.5fr_1fr] md:items-center" : ""}>
                <div className={`relative aspect-[16/10] overflow-hidden border-b border-line bg-elevated ${wide ? "md:border-b-0 md:border-r" : ""}`}>
                  <ProjectCover
                    src={p.image}
                    title={p.title}
                    category={p.category}
                    priority={wide}
                    sizes={wide ? "(max-width: 768px) 100vw, 700px" : "(max-width: 768px) 100vw, 560px"}
                  />
                </div>
                <div className="flex flex-col p-6 md:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <p className="eyebrow">{p.category}</p>
                    {p.year && <span className="font-mono text-xs text-muted">{p.year}</span>}
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                  <div className="mt-auto pt-7">
                    <ProjectLinks links={p.links} />
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      {rest.length > 0 && (
        <div className="mt-20">
          <Reveal>
            <h3 className="eyebrow mb-6">More projects</h3>
          </Reveal>
          <ProjectsExplorer projects={rest} />
        </div>
      )}
    </section>
  );
}
