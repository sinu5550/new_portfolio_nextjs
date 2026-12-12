import { getPortfolio } from "@/lib/server/content";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/sections/Hero";
import TechMarquee from "@/components/site/sections/TechMarquee";
import About from "@/components/site/sections/About";
import ExperienceSection from "@/components/site/sections/ExperienceSection";
import ProjectsSection from "@/components/site/sections/ProjectsSection";
import SkillsSection from "@/components/site/sections/SkillsSection";
import ContactSection from "@/components/site/sections/ContactSection";

// Static + ISR: served from the edge cache, regenerated instantly when
// content changes in the admin panel (revalidatePath) or hourly as a fallback.
export const revalidate = 3600;

export default async function Home() {
  const { profile, stats, experience, projects, skills } = await getPortfolio();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    sameAs: Object.values(profile.socials).filter(Boolean),
  };

  return (
    <>
      <Navbar name={profile.name} resumeUrl={profile.resumeUrl} />
      <main>
        <Hero profile={profile} stats={stats} current={experience[0]} />
        <TechMarquee skills={skills} />
        <About profile={profile} />
        <ExperienceSection items={experience} />
        <ProjectsSection projects={projects} />
        <SkillsSection skills={skills} />
        <ContactSection profile={profile} />
      </main>
      <footer className="border-t border-line">
        <div className="container flex flex-col items-center justify-between gap-3 py-8 text-sm text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p className="font-mono text-xs">Built with Next.js · Deployed on Vercel</p>
        </div>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
