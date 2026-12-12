import Reveal from "../Reveal";
import SkillsGlobe from "../SkillsGlobe";
import SectionHeading from "./SectionHeading";
import type { Skill } from "@/types/portfolio";

export default function SkillsSection({ skills }: { skills: Skill[] }) {
  if (skills.length === 0) return null;
  const groups = skills.reduce<Record<string, Skill[]>>((acc, s) => {
    (acc[s.category] ||= []).push(s);
    return acc;
  }, {});

  return (
    <section id="skills" className="container overflow-x-clip py-20 md:py-28">
      <SectionHeading index="04" eyebrow="Toolkit" title="Skills &" accent="tools." />
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
        <Reveal className="relative">
          <SkillsGlobe skills={skills} />
          <p className="mt-2 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            drag to spin · {skills.length} tools
          </p>
        </Reveal>

        <div className="space-y-6">
          {Object.entries(groups).map(([category, list], i) => (
            <Reveal key={category} delay={i * 0.04}>
              <div className="flex items-baseline gap-3 border-b border-line pb-2">
                <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <p className="eyebrow">{category}</p>
                <span className="ml-auto font-mono text-[11px] text-muted">{list.length}</span>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-fg/80">
                {list.map((s, j) => (
                  <span key={s.id}>
                    {s.name}
                    {j < list.length - 1 && <span className="mx-2 text-muted/60">/</span>}
                  </span>
                ))}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
