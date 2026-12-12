import Reveal from "../Reveal";
import SectionHeading from "./SectionHeading";
import type { Experience } from "@/types/portfolio";

export default function ExperienceSection({ items }: { items: Experience[] }) {
  if (items.length === 0) return null;
  return (
    <section id="experience" className="container py-24 md:py-32">
      <SectionHeading index="02" eyebrow="Experience" title="Where I've" accent="worked." />

      <ol className="relative border-l border-line pl-8 md:pl-10">
        {items.map((exp, i) => (
          <Reveal as="li" key={exp.id} delay={i * 0.05} className="relative pb-12 last:pb-0">
            <span className="absolute -left-[37px] top-1.5 grid h-3 w-3 place-items-center rounded-full border border-accent/50 bg-bg md:-left-[45px]">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <div className="grid gap-3 md:grid-cols-[1fr_auto] md:gap-8">
              <div>
                <h3 className="text-xl font-medium tracking-tight md:text-2xl">{exp.role}</h3>
                <p className="mt-1 text-fg/70">
                  {exp.company}
                  {exp.period && <span className="text-muted"> · {exp.period}</span>}
                </p>
                {exp.description && (
                  <p className="mt-3 max-w-2xl leading-relaxed text-muted">{exp.description}</p>
                )}
              </div>
              <span className="chip h-fit w-fit">{exp.focus}</span>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
