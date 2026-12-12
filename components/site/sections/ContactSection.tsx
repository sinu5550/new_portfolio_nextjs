import Reveal from "../Reveal";
import ContactForm from "../ContactForm";
import CopyEmail from "../CopyEmail";
import SocialIcons from "../SocialIcons";
import type { Profile } from "@/types/portfolio";

export default function ContactSection({ profile }: { profile: Profile }) {
  return (
    <section id="contact" className="relative overflow-hidden py-20 md:py-28">
      <div aria-hidden className="bg-aurora pointer-events-none absolute inset-0 rotate-180 opacity-70" />
      <div className="container relative grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="eyebrow">
            <span className="text-accent">05</span> — Contact
          </p>
          <h2 className="mt-4 text-[clamp(2.1rem,6vw,4rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
            Let's build something{" "}
            <span className="font-serif font-normal italic text-fg/70">great</span> together.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Open to full-time roles, freelance work and interesting collaborations. Drop a message — I usually reply within a day.
          </p>
          <div className="mt-8 space-y-5">
            <CopyEmail email={profile.email} />
            <SocialIcons socials={profile.socials} />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
