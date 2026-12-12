import { prisma } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/admin";
import CrudList from "@/components/admin/CrudList";
import { PageHeader } from "@/components/admin/ui";
import { deleteExperience, saveExperience } from "../../actions/content";

export default async function ExperiencePage() {
  await requireAdmin();
  const items = await prisma.experience.findMany({ orderBy: { order: "asc" } });
  return (
    <>
      <PageHeader title="Experience" desc="Your work history, shown as a timeline. Lower order shows first." />
      <CrudList
        items={items}
        titleKey="role"
        subtitleKey="company"
        onSave={saveExperience}
        onDelete={deleteExperience}
        addLabel="Add experience"
        fields={[
          { name: "role", label: "Role", placeholder: "Full-Stack Developer" },
          { name: "company", label: "Company", placeholder: "Acme Inc." },
          { name: "period", label: "Period / team", placeholder: "Jan 2025 — Present" },
          { name: "focus", label: "Focus tag", placeholder: "SaaS · Microservices" },
          { name: "description", label: "Description", type: "textarea" },
          { name: "order", label: "Order", type: "number" },
        ]}
      />
    </>
  );
}
