import { GraduationCap, MapPin, Sparkles, Layers, Zap } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "./SectionHeading";
import type { Profile } from "@/types/portfolio";

const PRINCIPLES = [
  { icon: Zap, title: "Performance first", text: "Fast by default — lean bundles, server components, measured results." },
  { icon: Layers, title: "Clean architecture", text: "Typed, modular systems that stay easy to change as products grow." },
  { icon: Sparkles, title: "AI-native workflow", text: "I use modern AI tooling to ship faster, while owning every line." },
];

export default function About({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="container py-24 md:py-32">
      <SectionHeading index="01" eyebrow="About" title="Engineering with" accent="intent." />

      <div className="grid gap-4 md:grid-cols-6">
        <Reveal className="card p-7 md:col-span-4 md:p-9">
          <p className="text-xl leading-relaxed text-fg/85 md:text-2xl md:leading-relaxed">{profile.bio}</p>
          {profile.bioSecondary && (
            <p className="mt-6 font-serif text-xl italic text-muted md:text-2xl">“{profile.bioSecondary}”</p>
          )}
        </Reveal>

        <div className="grid gap-4 md:col-span-2">
          <Reveal delay={0.05} className="card p-6">
            <GraduationCap size={18} className="text-accent" />
            <p className="eyebrow mt-4">Education</p>
            <p className="mt-2 text-lg font-medium leading-snug">{profile.education}</p>
          </Reveal>
          {profile.location && (
            <Reveal delay={0.1} className="card p-6">
              <MapPin size={18} className="text-accent" />
              <p className="eyebrow mt-4">Based in</p>
              <p className="mt-2 text-lg font-medium">{profile.location}</p>
            </Reveal>
          )}
        </div>

        {profile.focusAreas.length > 0 && (
          <Reveal delay={0.05} className="card p-6 md:col-span-6 md:p-7">
            <p className="eyebrow">What I do</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.focusAreas.map((f) => (
                <span key={f} className="rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm text-fg/85">
                  {f}
                </span>
              ))}
            </div>
          </Reveal>
        )}

        {PRINCIPLES.map((p, i) => (
          <Reveal key={p.title} delay={0.05 * i} className="card card-hover p-6 md:col-span-2">
            <p.icon size={18} className="text-accent" />
            <h3 className="mt-4 font-medium">{p.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
