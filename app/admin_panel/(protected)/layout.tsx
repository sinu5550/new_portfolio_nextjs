import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { requireAdmin } from "@/lib/server/admin";
import { prisma } from "@/lib/server/db";
import { logoutAction } from "../actions/auth";
import AdminNav from "@/components/admin/AdminNav";

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();
  const unread = await prisma.message.count({ where: { read: false } });

  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <aside className="border-b border-line bg-surface/60 md:sticky md:top-0 md:h-dvh md:w-60 md:shrink-0 md:border-b-0 md:border-r">
        <div className="flex h-full flex-col p-4">
          <Link href="/admin_panel" className="mb-6 flex items-center gap-2.5 px-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-fg font-mono text-xs font-semibold text-bg">IA</span>
            <span className="text-sm font-medium">Portfolio Admin</span>
          </Link>
          <AdminNav unread={unread} />
          <div className="mt-auto hidden space-y-1 border-t border-line pt-4 md:block">
            <p className="truncate px-2 text-xs text-muted">{session.user.email}</p>
            <a href="/" target="_blank" className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-muted hover:bg-white/5 hover:text-white">
              <ExternalLink size={14} /> View site
            </a>
            <form action={logoutAction}>
              <button className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-red-300/90 hover:bg-red-500/10">
                <LogOut size={14} /> Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-end gap-2 border-b border-line px-4 py-2 md:hidden">
          <form action={logoutAction}>
            <button className="flex items-center gap-1.5 text-xs text-red-300"><LogOut size={12} /> Sign out</button>
          </form>
        </div>
        <main className="mx-auto max-w-5xl p-5 md:p-10">{children}</main>
      </div>
    </div>
  );
}
