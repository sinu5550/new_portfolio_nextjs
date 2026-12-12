import type { Skill } from "@/types/portfolio";

/** Pure-CSS marquee (compositor-only transform, zero JS). */
export default function TechMarquee({ skills }: { skills: Skill[] }) {
  if (skills.length === 0) return null;
  const items = [...skills, ...skills];
  return (
    <div className="mask-fade-x relative overflow-hidden border-y border-line py-5" aria-hidden>
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {items.map((s, i) => (
          <span key={`${s.id}-${i}`} className="flex items-center gap-10 font-mono text-sm text-muted">
            {s.name}
            <span className="text-white/15">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
