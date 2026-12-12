import { prisma } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/admin";
import MessagesList from "@/components/admin/MessagesList";
import { PageHeader } from "@/components/admin/ui";

export default async function MessagesPage() {
  await requireAdmin();
  const rows = await prisma.message.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return (
    <>
      <PageHeader title="Messages" desc="Sent from the contact form on your site." />
      <MessagesList messages={rows.map((m) => ({ ...m, createdAt: m.createdAt.toISOString() }))} />
    </>
  );
}
