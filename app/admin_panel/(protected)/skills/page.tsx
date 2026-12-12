import { prisma } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/admin";
import CrudList from "@/components/admin/CrudList";
import { PageHeader } from "@/components/admin/ui";
import { deleteSkill, saveSkill } from "../../actions/content";

export default async function SkillsPage() {
  await requireAdmin();
  const items = await prisma.skill.findMany({ orderBy: { order: "asc" } });
  return (
    <>
      <PageHeader title="Skills" desc="Grouped by category on the site and used in the scrolling tech strip." />
      <CrudList
        items={items}
        titleKey="name"
        subtitleKey="category"
        onSave={saveSkill}
        onDelete={deleteSkill}
        addLabel="Add skill"
        fields={[
          { name: "name", label: "Name", placeholder: "Next.js" },
          { name: "category", label: "Category", placeholder: "Frontend / Backend / Data / Tools / Languages" },
          { name: "icon", label: "Icon URL or /path", hint: "optional", placeholder: "/images/skills/react.png or https://…", wide: true },
          { name: "order", label: "Order", type: "number" },
        ]}
      />
    </>
  );
}
