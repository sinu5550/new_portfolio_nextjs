import { prisma } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/admin";
import CrudList from "@/components/admin/CrudList";
import { PageHeader } from "@/components/admin/ui";
import { deleteStat, saveStat } from "../../actions/content";

export default async function StatsPage() {
  await requireAdmin();
  const items = await prisma.stat.findMany({ orderBy: { order: "asc" } });
  return (
    <>
      <PageHeader title="Stats" desc="The highlight numbers under the hero. Four looks best." />
      <CrudList
        items={items}
        titleKey="value"
        subtitleKey="label"
        onSave={saveStat}
        onDelete={deleteStat}
        addLabel="Add stat"
        fields={[
          { name: "value", label: "Value", placeholder: "30K+" },
          { name: "label", label: "Label", placeholder: "Lines of production code" },
          { name: "order", label: "Order", type: "number" },
        ]}
      />
    </>
  );
}
