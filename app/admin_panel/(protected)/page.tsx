import Link from "next/link";
import { FolderKanban, Briefcase, Wrench, Mail, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/server/db";

export default async function Dashboard() {
  const [projects, published, experience, skills, messages, unread, recent] = await Promise.all([
    prisma.project.count(),
    prisma.project.count({ where: { published: true } }),
    prisma.experience.count(),
    prisma.skill.count(),
    prisma.message.count(),
    prisma.message.count({ where: { read: false } }),
    prisma.message.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  const cards = [
    { label: "Projects", value: projects, sub: `${published} published`, href: "/admin_panel/projects", icon: FolderKanban },
    { label: "Experience", value: experience, sub: "entries", href: "/admin_panel/experience", icon: Briefcase },
    { label: "Skills", value: skills, sub: "in toolkit", href: "/admin_panel/skills", icon: Wrench },
    { label: "Messages", value: messages, sub: `${unread} unread`, href: "/admin_panel/messages", icon: Mail },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
      <p className="mt-1 text-sm text-muted">Every change here goes live on the site instantly.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value, sub, href, icon: Icon }) => (
          <Link key={label} href={href} className="card card-hover p-5">
            <Icon size={16} className="text-accent" />
            <p className="mt-4 text-3xl font-semibold">{value}</p>
            <p className="mt-0.5 text-sm text-muted">
              {label} · {sub}
            </p>
          </Link>
        ))}
      </div>

      <div className="card mt-6 p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-medium">Recent messages</h2>
          <Link href="/admin_panel/messages" className="flex items-center gap-1 text-xs text-muted hover:text-white">
            View all <ArrowRight size={12} />
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="mt-4 text-sm text-muted">No messages yet.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line">
            {recent.map((m) => (
              <li key={m.id} className="flex items-center gap-3 py-3 text-sm">
                {!m.read && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />}
                <span className="font-medium">{m.name}</span>
                <span className="truncate text-muted">{m.body}</span>
                <span className="ml-auto shrink-0 font-mono text-[11px] text-muted">
                  {m.createdAt.toLocaleDateString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
