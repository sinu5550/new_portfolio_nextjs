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

/**
 * Capture a 1440×900 screenshot of a live site (via Microlink) and store it on
 * Cloudinary. 16:10 matches the project cards, so the preview is never cropped.
 */
export async function captureScreenshot(rawUrl: string): Promise<UploadResult> {
  await requireAdmin();

  let target: URL;
  try {
    target = new URL(String(rawUrl).trim());
    if (target.protocol !== "https:" && target.protocol !== "http:") throw new Error();
  } catch {
    return { ok: false, error: "Enter a valid http(s) live URL first." };
  }

  if (await isRateLimited("capture:admin", 30, 60 * 60 * 1000)) {
    return { ok: false, error: "Capture limit reached — try again later." };
  }
  await recordHit("capture:admin");

  const api = new URL("https://api.microlink.io/");
  api.searchParams.set("url", target.toString());
  api.searchParams.set("screenshot", "true");
  api.searchParams.set("meta", "false");
  api.searchParams.set("viewport.width", "1440");
  api.searchParams.set("viewport.height", "900");
  api.searchParams.set("viewport.deviceScaleFactor", "1");
  api.searchParams.set("waitUntil", "networkidle2");
  api.searchParams.set("waitForTimeout", "2500");
  api.searchParams.set("type", "jpeg");

  try {
    const res = await fetch(api, { cache: "no-store", signal: AbortSignal.timeout(55_000) });
    const json = (await res.json()) as { status?: string; message?: string; data?: { screenshot?: { url?: string } } };
    const shot = json.data?.screenshot?.url;
    if (json.status !== "success" || !shot) {
      return { ok: false, error: json.message || "Couldn't capture this site. Upload an image instead." };
    }
    // Only download from Microlink's own CDN.
    const host = new URL(shot).hostname;
    if (!host.endsWith("microlink.io")) return { ok: false, error: "Unexpected screenshot host." };

    const img = await fetch(shot, { signal: AbortSignal.timeout(30_000) });
    if (!img.ok) return { ok: false, error: "Screenshot download failed." };
    const url = await uploadToCloudinary(await img.blob(), "portfolio/projects");
    return { ok: true, url };
  } catch (err) {
    console.error("[capture]", err);
    return { ok: false, error: "Capture timed out — the site may be slow. Try again or upload an image." };
  }
}
