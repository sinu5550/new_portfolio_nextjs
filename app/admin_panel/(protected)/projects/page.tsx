import { prisma } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/admin";
import ProjectsManager from "@/components/admin/ProjectsManager";
import { PageHeader } from "@/components/admin/ui";
import type { ProjectLink } from "@/types/portfolio";

// Live-site screenshot capture can take ~30s.
export const maxDuration = 60;

export default async function ProjectsPage() {
  await requireAdmin();
  const rows = await prisma.project.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] });
  const projects = rows.map((p) => ({ ...p, links: p.links as unknown as ProjectLink[] }));
  return (
    <>
      <PageHeader title="Projects" desc="Featured projects get large cards; the rest appear in the filterable grid." />
      <ProjectsManager projects={projects} />
    </>
  );
}
