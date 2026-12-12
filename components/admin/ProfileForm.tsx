"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveProfile } from "@/app/admin_panel/actions/content";
import type { Profile } from "@/types/portfolio";
import { Field, Status, Toggle, toList } from "./ui";
import ImageUpload from "./ImageUpload";

const SOCIALS = ["github", "linkedin", "twitter", "facebook", "website"] as const;

export default function ProfileForm({ initial }: { initial: Profile }) {
  const router = useRouter();
  const [p, setP] = useState(initial);
  const [focus, setFocus] = useState(initial.focusAreas.join(", "));
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [pending, start] = useTransition();

  const set = <K extends keyof Profile>(k: K, v: Profile[K]) => setP((s) => ({ ...s, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    start(async () => {
      const socials = Object.fromEntries(SOCIALS.map((k) => [k, p.socials[k] ?? ""]));
      const res = await saveProfile({ ...p, focusAreas: toList(focus), socials });
      setMsg(res.ok ? { type: "ok", text: "Profile saved — live on the site." } : { type: "err", text: res.error });
      if (res.ok) router.refresh();
    });
  };

  const text = (k: keyof Profile, label: string, hint?: string) => (
    <Field label={label} hint={hint}>
      <input className="input" value={String(p[k] ?? "")} onChange={(e) => set(k, e.target.value as never)} />
    </Field>
  );

  return (
    <form onSubmit={submit} className="space-y-6">
      <section className="card grid gap-4 p-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field label="Profile photo" hint="uploaded to Cloudinary · empty = bundled default photo">
            <ImageUpload folder="profile" maxSide={1200} value={p.avatar} onChange={(url) => set("avatar", url)} />
          </Field>
        </div>
        {text("name", "Full name")}
        {text("role", "Role / title")}
        <div className="sm:col-span-2">
          <Field label="Headline" hint="shown in hero">
            <textarea rows={2} className="input" value={p.headline} onChange={(e) => set("headline", e.target.value)} />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Bio" hint="About section">
            <textarea rows={5} className="input" value={p.bio} onChange={(e) => set("bio", e.target.value)} />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Quote / secondary line" hint="optional">
            <textarea rows={2} className="input" value={p.bioSecondary} onChange={(e) => set("bioSecondary", e.target.value)} />
          </Field>
        </div>
        {text("education", "Education")}
        {text("location", "Location")}
        {text("email", "Public email")}
        {text("resumeUrl", "Résumé URL")}
        <div className="sm:col-span-2">
          <Field label="Focus areas" hint="comma separated">
            <input className="input" value={focus} onChange={(e) => setFocus(e.target.value)} />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Toggle checked={p.available} onChange={(v) => set("available", v)} label="Show “Available for new opportunities” badge" />
        </div>
      </section>

      <section className="card grid gap-4 p-5 sm:grid-cols-2">
        <h2 className="text-sm font-medium sm:col-span-2">Social links</h2>
        {SOCIALS.map((k) => (
          <Field key={k} label={k[0].toUpperCase() + k.slice(1)} hint="optional">
            <input
              className="input"
              placeholder="https://…"
              value={p.socials[k] ?? ""}
              onChange={(e) => set("socials", { ...p.socials, [k]: e.target.value })}
            />
          </Field>
        ))}
      </section>

      <div className="sticky bottom-4 flex items-center gap-4 rounded-2xl border border-line bg-bg/90 p-3 backdrop-blur">
        <button disabled={pending} className="btn-primary h-10">{pending ? "Saving…" : "Save profile"}</button>
        <Status msg={msg} />
      </div>
    </form>
  );
}
