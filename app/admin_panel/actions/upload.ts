"use server";

import { requireAdmin } from "@/lib/server/admin";
import { uploadToCloudinary } from "@/lib/server/cloudinary";
import { isRateLimited, recordHit } from "@/lib/server/rate-limit";

export type UploadResult = { ok: true; url: string } | { ok: false; error: string };

const MAX_BYTES = 4 * 1024 * 1024; // stays under Vercel's 4.5 MB request cap
const FOLDERS = ["projects", "skills", "profile"] as const;

/** Detect real file type from magic bytes — never trust the client's MIME type. SVG is rejected on purpose. */
function sniff(b: Uint8Array): string | null {
  const hex = (n: number) => [...b.slice(0, n)].map((x) => x.toString(16).padStart(2, "0")).join("");
  if (hex(3) === "ffd8ff") return "jpeg";
  if (hex(8) === "89504e470d0a1a0a") return "png";
  if (hex(4) === "47494638") return "gif";
  const ascii = String.fromCharCode(...b.slice(0, 12));
  if (ascii.startsWith("RIFF") && ascii.slice(8, 12) === "WEBP") return "webp";
  if (ascii.slice(4, 12) === "ftypavif" || ascii.slice(4, 12) === "ftypavis") return "avif";
  return null;
}

export async function uploadImage(formData: FormData): Promise<UploadResult> {
  await requireAdmin();

  const file = formData.get("file");
  const folder = String(formData.get("folder") ?? "");
  if (!(file instanceof File)) return { ok: false, error: "No file received." };
  if (!FOLDERS.includes(folder as (typeof FOLDERS)[number])) return { ok: false, error: "Invalid folder." };
  if (file.size === 0 || file.size > MAX_BYTES) return { ok: false, error: "Image must be under 4 MB." };

  const head = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  if (!sniff(head)) return { ok: false, error: "Only JPG, PNG, WebP, AVIF or GIF images are allowed." };

  if (await isRateLimited("upload:admin", 60, 60 * 60 * 1000)) {
    return { ok: false, error: "Upload limit reached — try again in a while." };
  }
  await recordHit("upload:admin");

  try {
    const url = await uploadToCloudinary(file, `portfolio/${folder}`);
    return { ok: true, url };
  } catch (err) {
    console.error("[upload]", err);
    return { ok: false, error: err instanceof Error ? err.message : "Upload failed." };
  }
}
