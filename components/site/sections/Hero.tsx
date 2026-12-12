import Image from "next/image";
import { ArrowRight, ArrowUpRight, MapPin, Briefcase } from "lucide-react";
import profileImg from "@/public/images/profile.jpg";
import Reveal from "../Reveal";
import SocialIcons from "../SocialIcons";
import type { Experience, Profile, Stat } from "@/types/portfolio";

export default function Hero({
  profile,
  stats,
  current,
}: {
  profile: Profile;
  stats: Stat[];
  current?: Experience;
}) {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div aria-hidden className="bg-aurora pointer-events-none absolute inset-0" />
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />

      <div className="container relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <div>
            <Reveal>
              {profile.available ? (
                <span className="chip border-live/25 bg-live/[0.07] text-live">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-live" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live" />
                  </span>
                  Available for new opportunities
                </span>
              ) : (
                <span className="chip">Currently heads-down building</span>
              )}
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="mt-6 text-[clamp(2.1rem,8.6vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[clamp(2.6rem,5vw,4.1rem)] lg:whitespace-nowrap">
                {first} <span className="text-gradient animate-shimmer">{rest.join(" ")}</span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-4 text-xl font-medium tracking-tight text-fg/85 md:text-2xl">
                {profile.role}
                <span className="font-serif text-[1.15em] font-normal italic text-accent"> — building for the web.</span>
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">{profile.headline}</p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12.5px] text-muted">
                {current && (
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase size={13} className="text-accent" />
                    {current.role} @ <span className="text-fg">{current.company}</span>
                  </span>
                )}
                {profile.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} className="text-accent" /> {profile.location}
                  </span>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn-primary group">
                  View my work
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </a>
                {profile.resumeUrl && (
                  <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    Résumé <ArrowUpRight size={15} />
                  </a>
                )}
                <SocialIcons socials={profile.socials} className="w-full sm:ml-1 sm:w-auto" />
              </div>
            </Reveal>
          </div>

          {/* Portrait + terminal card */}
          <Reveal delay={0.1} className="relative mx-auto w-full max-w-[280px] sm:max-w-[320px] lg:max-w-sm">
            <div className="ring-glow relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-elevated">
              <Image
                src={profile.avatar || profileImg}
                alt={profile.name}
                fill
                priority
                placeholder={profile.avatar ? "empty" : "blur"}
                sizes="(max-width: 640px) 260px, (max-width: 1024px) 320px, 380px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-bg/70 to-transparent" />
            </div>

            <div className="absolute -bottom-6 -left-6 hidden w-[80%] rounded-md border border-line bg-surface/95 p-3.5 font-mono text-[11px] leading-relaxed shadow-xl backdrop-blur sm:block lg:-left-10">
              <div className="mb-2 flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                <span className="h-2 w-2 rounded-full bg-[#28c840]" />
              </div>
              <p className="text-muted">
                <span className="text-accent">~</span> $ whoami
              </p>
              <p className="text-fg/90">{profile.role.toLowerCase()}</p>
              <p className="mt-1 text-muted">
                <span className="text-accent">~</span> $ stack --top
              </p>
              <p className="text-fg/90">next · node · nestjs · postgres · docker</p>
            </div>
          </Reveal>
        </div>

        {stats.length > 0 && (
          <Reveal delay={0.1}>
            <dl className="mt-16 grid grid-cols-2 overflow-hidden rounded-lg border border-line bg-surface/70 md:mt-24 md:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={s.id}
                  className={`p-5 md:p-6 ${i % 2 === 1 ? "border-l border-line" : ""} ${
                    i >= 2 ? "border-t border-line md:border-t-0" : ""
                  } ${i >= 1 ? "md:border-l" : ""}`}
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight md:text-4xl">{s.value}</dd>
                  <dd className="mt-1 text-[13px] leading-snug text-muted md:text-sm">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </section>
  );
}
