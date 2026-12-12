"use server";

import { revalidatePath } from "next/cache";
import type { z } from "zod";
import { prisma } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/admin";
import {
  experienceSchema,
  idSchema,
  profileSchema,
  projectSchema,
  skillSchema,
  statSchema,
} from "@/lib/validators";

export type ActionResult = { ok: true; id?: string } | { ok: false; error: string };

function refresh() {
  revalidatePath("/");
  revalidatePath("/admin_panel", "layout");
}

function fail(err: unknown): ActionResult {
  if (err && typeof err === "object" && "issues" in err) {
    const issue = (err as z.ZodError).issues[0];
    return { ok: false, error: `${issue.path.join(".") || "input"}: ${issue.message}` };
  }
  console.error("[admin action]", err);
  return { ok: false, error: "Something went wrong. Please try again." };
}

/** Wraps every mutation: auth check → validation → write → cache refresh. */
async function guarded(fn: () => Promise<string | void>): Promise<ActionResult> {
  await requireAdmin();
  try {
    const id = await fn();
    refresh();
    return { ok: true, id: id ?? undefined };
  } catch (err) {
    return fail(err);
  }
}

// ─── Profile ────────────────────────────────────────────────────────────
export async function saveProfile(input: unknown) {
  return guarded(async () => {
    const data = profileSchema.parse(input);
    await prisma.profile.upsert({
      where: { id: 1 },
      update: data,
      create: { id: 1, ...data },
    });
  });
}

// ─── Generic CRUD for list models ───────────────────────────────────────
export async function saveStat(id: string | null, input: unknown) {
  return guarded(async () => {
    const data = statSchema.parse(input);
    if (id) {
      await prisma.stat.update({ where: { id: idSchema.parse(id) }, data });
      return id;
    }
    return (await prisma.stat.create({ data })).id;
  });
}
export async function deleteStat(id: string) {
  return guarded(async () => {
    await prisma.stat.delete({ where: { id: idSchema.parse(id) } });
  });
}

export async function saveExperience(id: string | null, input: unknown) {
  return guarded(async () => {
    const data = experienceSchema.parse(input);
    if (id) {
      await prisma.experience.update({ where: { id: idSchema.parse(id) }, data });
      return id;
    }
    return (await prisma.experience.create({ data })).id;
  });
}
export async function deleteExperience(id: string) {
  return guarded(async () => {
    await prisma.experience.delete({ where: { id: idSchema.parse(id) } });
  });
}

export async function saveProject(id: string | null, input: unknown) {
  return guarded(async () => {
    const data = projectSchema.parse(input);
    if (id) {
      await prisma.project.update({ where: { id: idSchema.parse(id) }, data });
      return id;
    }
    return (await prisma.project.create({ data })).id;
  });
}
export async function toggleProject(id: string, field: "published" | "featured") {
  return guarded(async () => {
    const pid = idSchema.parse(id);
    const p = await prisma.project.findUniqueOrThrow({ where: { id: pid } });
    await prisma.project.update({
      where: { id: pid },
      data: { [field]: !p[field] },
    });
  });
}
export async function deleteProject(id: string) {
  return guarded(async () => {
    await prisma.project.delete({ where: { id: idSchema.parse(id) } });
  });
}

export async function saveSkill(id: string | null, input: unknown) {
  return guarded(async () => {
    const data = skillSchema.parse(input);
    if (id) {
      await prisma.skill.update({ where: { id: idSchema.parse(id) }, data });
      return id;
    }
    return (await prisma.skill.create({ data })).id;
  });
}
export async function deleteSkill(id: string) {
  return guarded(async () => {
    await prisma.skill.delete({ where: { id: idSchema.parse(id) } });
  });
}

// ─── Messages ───────────────────────────────────────────────────────────
export async function setMessageRead(id: string, read: boolean) {
  return guarded(async () => {
    await prisma.message.update({ where: { id: idSchema.parse(id) }, data: { read } });
  });
}
export async function deleteMessage(id: string) {
  return guarded(async () => {
    await prisma.message.delete({ where: { id: idSchema.parse(id) } });
  });
}
