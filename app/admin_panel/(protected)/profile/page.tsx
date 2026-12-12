import { requireAdmin } from "@/lib/server/admin";
import { getPortfolio } from "@/lib/server/content";
import ProfileForm from "@/components/admin/ProfileForm";
import { PageHeader } from "@/components/admin/ui";

export default async function ProfilePage() {
  await requireAdmin();
  const { profile } = await getPortfolio();
  return (
    <>
      <PageHeader title="Profile" desc="Hero, about section, contact info and social links." />
      <ProfileForm initial={profile} />
    </>
  );
}
