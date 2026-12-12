import Image from "next/image";
import Reveal from "../Reveal";
import { canOptimize } from "@/lib/images";
import SectionHeading from "./SectionHeading";
import type { Skill } from "@/types/portfolio";

export default function SkillsSection({ skills }: { skills: Skill[] }) {
  if (skills.length === 0) return null;
  const groups = skills.reduce<Record<string, Skill[]>>((acc, s) => {
    (acc[s.category] ||= []).push(s);
    return acc;
  }, {});

  return (
    <section id="skills" className="container py-24 md:py-32">
      <SectionHeading index="04" eyebrow="Toolkit" title="Skills &" accent="tools." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(groups).map(([category, list], i) => (
          <Reveal key={category} delay={(i % 3) * 0.05} className="card p-6">
            <p className="eyebrow">{category}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {list.map((s) => (
                <li
                  key={s.id}
                  className="flex items-center gap-2 rounded-xl border border-line bg-white/[0.02] px-3 py-2 text-sm text-fg/85 transition hover:border-white/20"
                >
                  {s.icon ? (
                    <Image
                      src={s.icon}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized={!canOptimize(s.icon)}
                      className="h-[18px] w-[18px] object-contain"
                    />
                  ) : (
                    <span className="grid h-[18px] w-[18px] place-items-center rounded bg-accent/15 font-mono text-[10px] text-accent">
                      {s.name[0]}
                    </span>
                  )}
                  {s.name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
