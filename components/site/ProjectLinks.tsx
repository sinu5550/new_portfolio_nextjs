import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { ProjectLink } from "@/types/portfolio";

export default function ProjectLinks({ links, compact }: { links: ProjectLink[]; compact?: boolean }) {
  if (!links?.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((l) => (
        <a
          key={l.url + l.label}
          href={l.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-full border text-xs font-medium transition ${
            compact ? "px-3 py-1.5" : "px-3.5 py-2"
          } ${
            l.kind === "live"
              ? "border-transparent bg-fg text-bg hover:bg-white"
              : "border-line bg-white/[0.03] text-fg/85 hover:border-white/20 hover:text-white"
          }`}
        >
          {l.kind === "repo" && <FaGithub size={12} />}
          {l.label}
          {l.kind !== "repo" && <ArrowUpRight size={12} />}
        </a>
      ))}
    </div>
  );
}
