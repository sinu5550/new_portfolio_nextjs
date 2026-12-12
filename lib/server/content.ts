import "server-only";
import { cache } from "react";
import { prisma } from "./db";
import fallback from "@/data/portfolio.json";
import type {
  PortfolioData,
  Profile,
  ProjectLink,
  Socials,
} from "@/types/portfolio";

const byOrder = { order: "asc" as const };

/** Public portfolio content. Falls back to the bundled JSON if the DB is unreachable. */
export const getPortfolio = cache(async (): Promise<PortfolioData> => {
  try {
    const [profile, stats, experience, projects, skills] = await Promise.all([
      prisma.profile.findUnique({ where: { id: 1 } }),
      prisma.stat.findMany({ orderBy: byOrder }),
      prisma.experience.findMany({ orderBy: byOrder }),
      prisma.project.findMany({
        where: { published: true },
        orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      }),
      prisma.skill.findMany({ orderBy: byOrder }),
    ]);

    return {
      profile: profile
        ? ({ ...profile, socials: (profile.socials ?? {}) as Socials } as Profile)
        : (fallback.profile as Profile),
      stats,
      experience,
      projects: projects.map((p) => ({
        ...p,
        links: (p.links ?? []) as unknown as ProjectLink[],
      })),
      skills,
    };
  } catch (err) {
    console.error("[content] DB unavailable, serving fallback JSON:", err);
    return fallback as PortfolioData;
  }
});
