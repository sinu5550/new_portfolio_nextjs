"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, User, FolderKanban, Briefcase, Wrench, Mail, BarChart3 } from "lucide-react";

const ITEMS = [
  { href: "/admin_panel", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin_panel/profile", label: "Profile", icon: User },
  { href: "/admin_panel/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin_panel/experience", label: "Experience", icon: Briefcase },
  { href: "/admin_panel/skills", label: "Skills", icon: Wrench },
  { href: "/admin_panel/stats", label: "Stats", icon: BarChart3 },
  { href: "/admin_panel/messages", label: "Messages", icon: Mail },
];

export default function AdminNav({ unread }: { unread: number }) {
  const path = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col">
      {ITEMS.map(({ href, label, icon: Icon }) => {
        const active = href === "/admin_panel" ? path === href : path.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`flex shrink-0 items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition ${
              active ? "bg-white/[0.07] text-white" : "text-muted hover:bg-white/5 hover:text-white"
            }`}
          >
            <Icon size={15} />
            {label}
            {label === "Messages" && unread > 0 && (
              <span className="ml-auto rounded-full bg-accent px-1.5 text-[10px] font-semibold text-bg">{unread}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
