"use client";
import { useState } from "react";
import { Camera, Loader2 } from "lucide-react";
import { captureScreenshot } from "@/app/admin_panel/actions/upload";

/** Takes a live screenshot of the project's "Live" link and uses it as the cover. */
export default function CaptureButton({ url, onDone }: { url: string; onDone: (url: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = async () => {
    setError("");
    setBusy(true);
    try {
      const res = await captureScreenshot(url);
      if (res.ok) onDone(res.url);
      else setError(res.error);
    } catch {
      setError("Capture failed — check your connection.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={run} disabled={busy || !url} className="btn-ghost h-9 px-3 text-xs">
        {busy ? <Loader2 size={13} className="animate-spin" /> : <Camera size={13} />}
        {busy ? "Capturing live site… (up to 30s)" : "Capture from Live link"}
      </button>
      {!url && <span className="text-[11px] text-muted">Add a link with type “Live” first.</span>}
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}
