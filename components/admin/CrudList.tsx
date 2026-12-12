"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import type { ActionResult } from "@/app/admin_panel/actions/content";
import { Field, Status } from "./ui";
import ImageUpload from "./ImageUpload";

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "number" | "image";
  folder?: "projects" | "skills" | "profile";
  placeholder?: string;
  hint?: string;
  wide?: boolean;
};

type Row = { id: string } & Record<string, string | number>;

export default function CrudList({
  items,
  fields,
  titleKey,
  subtitleKey,
  onSave,
  onDelete,
  addLabel = "Add new",
}: {
  items: Row[];
  fields: FieldDef[];
  titleKey: string;
  subtitleKey?: string;
  onSave: (id: string | null, input: unknown) => Promise<ActionResult>;
  onDelete: (id: string) => Promise<ActionResult>;
  addLabel?: string;
}) {
  const router = useRouter();
  const [editing, setEditing] = useState<string | "new" | null>(null);
  const [draft, setDraft] = useState<Record<string, string | number>>({});
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [pending, start] = useTransition();

  const blank = () =>
    Object.fromEntries(fields.map((f) => [f.name, f.type === "number" ? items.length : ""]));

  const open = (row?: Row) => {
    setMsg(null);
    setEditing(row ? row.id : "new");
    setDraft(row ? { ...row } : blank());
  };

  const save = () =>
    start(async () => {
      const input = Object.fromEntries(fields.map((f) => [f.name, draft[f.name] ?? ""]));
      const res = await onSave(editing === "new" ? null : editing, input);
      if (res.ok) {
        setEditing(null);
        setMsg({ type: "ok", text: "Saved." });
        router.refresh();
      } else setMsg({ type: "err", text: res.error });
    });

  const remove = (id: string) => {
    if (!confirm("Delete this item? This cannot be undone.")) return;
    start(async () => {
      const res = await onDelete(id);
      setMsg(res.ok ? { type: "ok", text: "Deleted." } : { type: "err", text: res.error });
      router.refresh();
    });
  };

  const form = (
    <div className="card space-y-4 border-accent/30 p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.wide || f.type === "textarea" ? "sm:col-span-2" : ""}>
            <Field label={f.label} hint={f.hint}>
              {f.type === "image" ? (
                <ImageUpload
                  compact
                  maxSide={256}
                  folder={f.folder ?? "skills"}
                  value={String(draft[f.name] ?? "")}
                  onChange={(url) => setDraft({ ...draft, [f.name]: url })}
                />
              ) : f.type === "textarea" ? (
                <textarea
                  rows={4}
                  className="input"
                  placeholder={f.placeholder}
                  value={String(draft[f.name] ?? "")}
                  onChange={(e) => setDraft({ ...draft, [f.name]: e.target.value })}
                />
              ) : (
                <input
                  type={f.type === "number" ? "number" : "text"}
                  className="input"
                  placeholder={f.placeholder}
                  value={String(draft[f.name] ?? "")}
                  onChange={(e) =>
                    setDraft({ ...draft, [f.name]: f.type === "number" ? Number(e.target.value) : e.target.value })
                  }
                />
              )}
            </Field>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button onClick={save} disabled={pending} className="btn-primary h-9 text-[13px]">
          {pending ? "Saving…" : "Save"}
        </button>
        <button onClick={() => setEditing(null)} className="btn-ghost h-9 text-[13px]">
          <X size={14} /> Cancel
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Status msg={msg} />
        {editing !== "new" && (
          <button onClick={() => open()} className="btn-primary ml-auto h-9 text-[13px]">
            <Plus size={14} /> {addLabel}
          </button>
        )}
      </div>
      {editing === "new" && form}
      {items.length === 0 && editing !== "new" && (
        <p className="card p-8 text-center text-sm text-muted">Nothing here yet.</p>
      )}
      {items.map((row) =>
        editing === row.id ? (
          <div key={row.id}>{form}</div>
        ) : (
          <div key={row.id} className="card flex items-center gap-4 p-4">
            <span className="w-8 shrink-0 font-mono text-xs text-muted">#{row.order}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{row[titleKey]}</p>
              {subtitleKey && <p className="truncate text-sm text-muted">{row[subtitleKey]}</p>}
            </div>
            <button onClick={() => open(row)} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-white/5 hover:text-white" aria-label="Edit">
              <Pencil size={14} />
            </button>
            <button onClick={() => remove(row.id)} disabled={pending} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-red-500/10 hover:text-red-300" aria-label="Delete">
              <Trash2 size={14} />
            </button>
          </div>
        )
      )}
    </div>
  );
}
