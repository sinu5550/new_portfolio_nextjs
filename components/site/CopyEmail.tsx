"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <a href={`mailto:${email}`} className="text-lg font-medium underline decoration-white/20 underline-offset-4 transition hover:decoration-accent md:text-xl">
        {email}
      </a>
      <button
        onClick={async () => {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        }}
        className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition hover:text-white"
        aria-label="Copy email"
      >
        {copied ? <Check size={14} className="text-live" /> : <Copy size={14} />}
      </button>
    </div>
  );
}
