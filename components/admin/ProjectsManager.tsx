"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Pencil, Plus, Star, Trash2, X } from "lucide-react";
import { deleteProject, saveProject, toggleProject } from "@/app/admin_panel/actions/content";
import type { Project, ProjectLink } from "@/types/portfolio";
import { Field, Status, Toggle, toList } from "./ui";
import ImageUpload from "./ImageUpload";
import CaptureButton from "./CaptureButton";

type Draft = Omit<Project, "id" | "tech"> & { tech: string };

const empty = (order: number): Draft => ({
  title: "",
  category: "",
  description: "",
  image: "",
  tech: "",
  links: [{ label: "Live", url: "", kind: "live" }],
  featured: false,
  published: true,
  year: String(new Date().getFullYear()),
  order,
});

export default function ProjectsManager({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<string | "new" | null>(null);
  const [d, setD] = useState<Draft>(empty(0));
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [pending, start] = useTransition();

  const open = (p?: Project) => {
    setMsg(null);
    setEditing(p ? p.id : "new");
    setD(p ? { ...p, tech: p.tech.join(", ") } : empty(projects.length));
  };

  const run = (fn: () => Promise<{ ok: boolean; error?: string }>, okText: string, close = false) =>
    start(async () => {
      const res = await fn();
      if (res.ok) {
        setMsg({ type: "ok", text: okText });
        if (close) setEditing(null);
        router.refresh();
      } else setMsg({ type: "err", text: res.error ?? "Failed" });
    });

  const save = () =>
    run(
      () =>
        saveProject(editing === "new" ? null : editing, {
          ...d,
          tech: toList(d.tech),
          links: d.links.filter((l) => l.url.trim()),
        }),
      "Project saved.",
      true
    );

  const setLink = (i: number, patch: Partial<ProjectLink>) =>
    setD({ ...d, links: d.links.map((l, idx) => (idx === i ? { ...l, ...patch } : l)) });

  const form = (
    <div className="card space-y-4 border-accent/30 p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Title"><input className="input" value={d.title} onChange={(e) => setD({ ...d, title: e.target.value })} /></Field>
        <Field label="Category"><input className="input" value={d.category} onChange={(e) => setD({ ...d, category: e.target.value })} placeholder="SaaS Platform" /></Field>
        <div className="sm:col-span-2">
          <Field label="Description"><textarea rows={3} className="input" value={d.description} onChange={(e) => setD({ ...d, description: e.target.value })} /></Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Cover image" hint="upload, or auto-capture from the Live link below">
            <div className="space-y-2">
              <ImageUpload folder="projects" value={d.image} onChange={(url) => setD({ ...d, image: url })} />
              <CaptureButton url={d.links.find((l) => l.kind === "live" && l.url.trim())?.url ?? ""} onDone={(url) => setD({ ...d, image: url })} />
            </div>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Tech stack" hint="comma separated">
            <input className="input" value={d.tech} onChange={(e) => setD({ ...d, tech: e.target.value })} placeholder="Next.js, TypeScript, Prisma" />
          </Field>
        </div>
        <Field label="Year"><input className="input" value={d.year} onChange={(e) => setD({ ...d, year: e.target.value })} /></Field>
        <Field label="Order" hint="lower = first"><input type="number" className="input" value={d.order} onChange={(e) => setD({ ...d, order: Number(e.target.value) })} /></Field>
      </div>

      <div>
        <p className="mb-2 text-xs text-muted">Links</p>
        <div className="space-y-2">
          {d.links.map((l, i) => (
            <div key={i} className="grid grid-cols-[1fr_2fr_auto_auto] gap-2">
              <input className="input" value={l.label} placeholder="Label" onChange={(e) => setLink(i, { label: e.target.value })} />
              <input className="input" value={l.url} placeholder="https://…" onChange={(e) => setLink(i, { url: e.target.value })} />
              <select className="input w-auto" value={l.kind} onChange={(e) => setLink(i, { kind: e.target.value as ProjectLink["kind"] })}>
                <option value="live">Live</option>
                <option value="repo">Repo</option>
                <option value="other">Other</option>
              </select>
              <button type="button" onClick={() => setD({ ...d, links: d.links.filter((_, idx) => idx !== i) })} className="grid w-9 place-items-center rounded-lg text-muted hover:text-red-500" aria-label="Remove link">
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => setD({ ...d, links: [...d.links, { label: "Code", url: "", kind: "repo" }] })} className="mt-2 text-xs text-accent hover:underline">
          + Add link
        </button>
      </div>

      <div className="flex flex-wrap gap-6">
        <Toggle checked={d.published} onChange={(v) => setD({ ...d, published: v })} label="Published" />
        <Toggle checked={d.featured} onChange={(v) => setD({ ...d, featured: v })} label="Featured (large card)" />
      </div>

      <div className="flex gap-2">
        <button onClick={save} disabled={pending} className="btn-primary h-9 text-[13px]">{pending ? "Saving…" : "Save project"}</button>
        <button onClick={() => setEditing(null)} className="btn-ghost h-9 text-[13px]">Cancel</button>
      </div>
    </div>
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Status msg={msg} />
        {editing !== "new" && (
          <button onClick={() => open()} className="btn-primary ml-auto h-9 text-[13px]">
            <Plus size={14} /> New project
          </button>
        )}
      </div>
      {editing === "new" && form}
      {projects.map((p) =>
        editing === p.id ? (
          <div key={p.id}>{form}</div>
        ) : (
          <div key={p.id} className={`card flex items-center gap-4 p-4 ${p.published ? "" : "opacity-55"}`}>
            <span className="w-8 shrink-0 font-mono text-xs text-muted">#{p.order}</span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 truncate font-medium">
                {p.title}
                {p.featured && <Star size={12} className="fill-amber-300 text-amber-300" />}
              </p>
              <p className="truncate text-sm text-muted">{p.category} · {p.tech.join(", ")}</p>
            </div>
            <button title={p.featured ? "Unfeature" : "Feature"} onClick={() => run(() => toggleProject(p.id, "featured"), "Updated.")} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-ink/5 hover:text-amber-300">
              <Star size={14} />
            </button>
            <button title={p.published ? "Hide" : "Publish"} onClick={() => run(() => toggleProject(p.id, "published"), "Updated.")} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-ink/5 hover:text-fg">
              {p.published ? <Eye size={14} /> : <EyeOff size={14} />}
            </button>
            <button title="Edit" onClick={() => open(p)} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-ink/5 hover:text-fg">
              <Pencil size={14} />
            </button>
            <button
              title="Delete"
              onClick={() => confirm(`Delete “${p.title}”?`) && run(() => deleteProject(p.id), "Deleted.")}
              className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-red-500/10 hover:text-red-500"
            >
              <Trash2 size={14} />
            </button>
          </div>
        )
      )}
    </div>
  );
}
