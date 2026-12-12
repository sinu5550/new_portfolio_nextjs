/** Hosts allowed in next.config `images.remotePatterns` — these go through the Next image optimizer. */
const OPTIMIZED_HOSTS = ["i.postimg.cc", "images.unsplash.com", "i.ibb.co", "raw.githubusercontent.com"];

export function canOptimize(src: string) {
  if (src.startsWith("/")) return true;
  try {
    const { hostname, pathname } = new URL(src);
    if (hostname === "res.cloudinary.com") return pathname.startsWith("/dddwxyeod/");
    return OPTIMIZED_HOSTS.includes(hostname) || hostname.endsWith(".supabase.co");
  } catch {
    return false;
  }
}
