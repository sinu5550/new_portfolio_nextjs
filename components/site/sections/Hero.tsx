import Image from "next/image";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import profileImg from "@/public/images/profile.jpg";
import Reveal from "../Reveal";
import SocialIcons from "../SocialIcons";
import type { Profile, Stat } from "@/types/portfolio";

export default function Hero({ profile, stats }: { profile: Profile; stats: Stat[] }) {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      <div aria-hidden className="bg-aurora pointer-events-none absolute inset-0" />
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />

      <div className="container relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <Reveal>
              {profile.available ? (
                <span className="chip border-live/20 bg-live/[0.06] text-live">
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
              <h1 className="mt-7 text-[clamp(2.75rem,7.5vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
                {first}{" "}
                <span className="text-gradient animate-shimmer">{rest.join(" ")}</span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-muted">
                <span className="text-fg">{profile.role}</span>
                {profile.location && (
                  <>
                    <span className="text-white/20">/</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={13} /> {profile.location}
                    </span>
                  </>
                )}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg/75 md:text-xl">
                {profile.headline}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn-primary group">
                  View my work
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </a>
                {profile.resumeUrl && (
                  <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    Résumé <ArrowUpRight size={15} />
                  </a>
                )}
                <SocialIcons socials={profile.socials} className="sm:ml-2" />
              </div>
            </Reveal>
          </div>

          {/* Portrait + terminal card */}
          <Reveal delay={0.1} className="relative mx-auto w-full max-w-sm">
            <div className="ring-glow relative aspect-[4/5] overflow-hidden rounded-[28px] border border-line bg-elevated">
              <Image
                src={profile.avatar || profileImg}
                alt={profile.name}
                fill
                priority
                placeholder={profile.avatar ? "empty" : "blur"}
                sizes="(max-width: 1024px) 80vw, 380px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/90 to-transparent" />
            </div>

            <div className="absolute -bottom-8 -left-4 w-[78%] rounded-xl border border-line bg-surface/95 p-3.5 font-mono text-[11px] leading-relaxed shadow-2xl backdrop-blur sm:-left-10">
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
              <p className="text-fg/90">next · typescript · nestjs · django</p>
            </div>
          </Reveal>
        </div>

        {stats.length > 0 && (
          <Reveal delay={0.1}>
            <dl className="mt-24 grid grid-cols-2 overflow-hidden rounded-2xl border border-line md:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={s.id}
                  className={`bg-surface/60 p-6 ${i % 2 === 1 ? "border-l border-line" : ""} ${
                    i >= 2 ? "border-t border-line md:border-t-0" : ""
                  } ${i >= 1 ? "md:border-l" : ""}`}
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-3xl font-semibold tracking-tight md:text-4xl">{s.value}</dd>
                  <dd className="mt-1.5 text-sm text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </section>
  );
}
