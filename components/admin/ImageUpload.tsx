"use client";
import { useRef, useState } from "react";
import { ImageUp, Loader2, X } from "lucide-react";
import { uploadImage } from "@/app/admin_panel/actions/upload";

/**
 * Pick an image → downscale in the browser (max 2000px, WebP) → upload to
 * Cloudinary through a guarded server action. Large photos therefore never
 * slow down the upload or the site.
 */
async function shrink(file: File, maxSide: number): Promise<Blob> {
  if (file.type === "image/gif") return file; // keep animation
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file;
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size < 1.5 * 1024 * 1024) return file;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", 0.86));
  return blob && blob.size < file.size ? blob : file;
}

export default function ImageUpload({
  value,
  onChange,
  folder,
  maxSide = 2000,
  compact,
}: {
  value: string;
  onChange: (url: string) => void;
  folder: "projects" | "skills" | "profile";
  maxSide?: number;
  compact?: boolean;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const pick = async (file?: File) => {
    if (!file) return;
    setError("");
    setBusy(true);
    try {
      const blob = await shrink(file, maxSide);
      const fd = new FormData();
      fd.append("file", blob, file.name.replace(/\.\w+$/, "") + (blob.type === "image/webp" ? ".webp" : ""));
      fd.append("folder", folder);
      const res = await uploadImage(fd);
      if (res.ok) onChange(res.url);
      else setError(res.error);
    } catch {
      setError("Upload failed — check your connection.");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <div
          className={`relative shrink-0 overflow-hidden rounded-lg border border-line bg-ink/[0.03] ${
            compact ? "h-10 w-10" : "h-20 w-32"
          }`}
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className={`h-full w-full ${compact ? "object-contain p-1" : "object-cover"}`} />
          ) : (
            <span className="grid h-full place-items-center text-[10px] text-muted">No image</span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" disabled={busy} onClick={() => input.current?.click()} className="btn-ghost h-9 px-3 text-xs">
            {busy ? <Loader2 size={13} className="animate-spin" /> : <ImageUp size={13} />}
            {busy ? "Uploading…" : value ? "Replace" : "Upload image"}
          </button>
          {value && !busy && (
            <button type="button" onClick={() => onChange("")} className="btn-ghost h-9 px-3 text-xs text-red-500">
              <X size={13} /> Remove
            </button>
          )}
        </div>
        <input
          ref={input}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
          className="hidden"
          onChange={(e) => pick(e.target.files?.[0])}
        />
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
