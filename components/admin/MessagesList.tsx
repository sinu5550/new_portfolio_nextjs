"use client";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Mail, MailOpen, Trash2, Reply } from "lucide-react";
import { deleteMessage, setMessageRead } from "@/app/admin_panel/actions/content";

type Msg = { id: string; name: string; email: string; body: string; read: boolean; createdAt: string };

export default function MessagesList({ messages }: { messages: Msg[] }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const act = (fn: () => Promise<unknown>) => start(async () => { await fn(); router.refresh(); });

  if (messages.length === 0) return <p className="card p-10 text-center text-sm text-muted">No messages yet.</p>;

  return (
    <ul className="space-y-3">
      {messages.map((m) => (
        <li key={m.id} className={`card p-5 ${m.read ? "" : "border-accent/30"}`}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {!m.read && <span className="h-2 w-2 rounded-full bg-accent" />}
            <span className="font-medium">{m.name}</span>
            <span className="text-sm text-muted">{m.email}</span>
            <span className="ml-auto font-mono text-[11px] text-muted">{new Date(m.createdAt).toLocaleString()}</span>
          </div>
          {/* Rendered as plain text — React escapes it, so stored HTML can't execute */}
          <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-fg/85">{m.body}</p>
          <div className="mt-4 flex gap-2">
            <a href={`mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent("Re: your message")}`} className="btn-ghost h-8 px-3 text-xs">
              <Reply size={12} /> Reply
            </a>
            <button disabled={pending} onClick={() => act(() => setMessageRead(m.id, !m.read))} className="btn-ghost h-8 px-3 text-xs">
              {m.read ? <><Mail size={12} /> Mark unread</> : <><MailOpen size={12} /> Mark read</>}
            </button>
            <button disabled={pending} onClick={() => confirm("Delete this message?") && act(() => deleteMessage(m.id))} className="btn-ghost h-8 px-3 text-xs text-red-300">
              <Trash2 size={12} /> Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
