import { FaGithub, FaLinkedinIn, FaFacebookF, FaXTwitter, FaGlobe } from "react-icons/fa6";
import type { Socials } from "@/types/portfolio";

const ICONS = {
  github: { Icon: FaGithub, label: "GitHub" },
  linkedin: { Icon: FaLinkedinIn, label: "LinkedIn" },
  twitter: { Icon: FaXTwitter, label: "X / Twitter" },
  facebook: { Icon: FaFacebookF, label: "Facebook" },
  website: { Icon: FaGlobe, label: "Website" },
} as const;

export default function SocialIcons({ socials, className = "" }: { socials: Socials; className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {(Object.keys(ICONS) as (keyof typeof ICONS)[]).map((key) => {
        const url = socials[key];
        if (!url) return null;
        const { Icon, label } = ICONS[key];
        return (
          <a
            key={key}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white/[0.03] text-fg/80 transition hover:border-white/20 hover:text-white"
          >
            <Icon size={15} />
          </a>
        );
      })}
    </div>
  );
}
