import "server-only";
import { createHash } from "node:crypto";

/**
 * Server-side Cloudinary upload. Credentials never reach the browser.
 * - If CLOUDINARY_API_KEY + CLOUDINARY_API_SECRET are set, uploads are SIGNED.
 * - Otherwise falls back to the (unsigned) upload preset.
 */
function config() {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  const preset = process.env.CLOUDINARY_UPLOAD_PRESET;
  const key = process.env.CLOUDINARY_API_KEY;
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (!cloud || (!preset && !(key && secret))) {
    throw new Error("Cloudinary is not configured (CLOUDINARY_CLOUD_NAME / CLOUDINARY_UPLOAD_PRESET).");
  }
  return { cloud, preset, key, secret };
}

export function cloudinaryHost() {
  return `res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME}/`;
}

/** `file` may be a Blob or a remote https URL (Cloudinary fetches it). */
export async function uploadToCloudinary(file: Blob | string, folder: string) {
  const { cloud, preset, key, secret } = config();
  const form = new FormData();
  form.append("file", file);

  const params: Record<string, string> = { folder };
  if (preset) params.upload_preset = preset;

  if (key && secret) {
    params.timestamp = String(Math.floor(Date.now() / 1000));
    const toSign = Object.keys(params)
      .sort()
      .map((k) => `${k}=${params[k]}`)
      .join("&");
    form.append("api_key", key);
    form.append("signature", createHash("sha1").update(toSign + secret).digest("hex"));
  }
  for (const [k, v] of Object.entries(params)) form.append(k, v);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, {
    method: "POST",
    body: form,
  });
  const json = (await res.json()) as { secure_url?: string; error?: { message: string } };
  if (!res.ok || !json.secure_url) {
    throw new Error(json.error?.message || `Cloudinary upload failed (${res.status})`);
  }
  return json.secure_url;
}
