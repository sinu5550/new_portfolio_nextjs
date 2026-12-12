import Image from "next/image";

const OPTIMIZED_HOSTS = [
  "i.postimg.cc",
  "images.unsplash.com",
  "res.cloudinary.com",
  "i.ibb.co",
  "raw.githubusercontent.com",
];

function canOptimize(src: string) {
  if (src.startsWith("/")) return true;
  try {
    const host = new URL(src).hostname;
    return OPTIMIZED_HOSTS.includes(host) || host.endsWith(".supabase.co");
  } catch {
    return false;
  }
}

/** Project cover image, or a generated typographic cover when no image exists. */
export default function ProjectCover({
  src,
  title,
  category,
  sizes,
  priority,
}: {
  src: string;
  title: string;
  category: string;
  sizes: string;
  priority?: boolean;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={`${title} preview`}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={!canOptimize(src)}
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  const hue = [...title].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
  return (
    <div
      aria-hidden
      className="absolute inset-0 flex flex-col justify-end p-6"
      style={{
        background: `radial-gradient(120% 90% at 100% 0%, hsla(${hue},80%,65%,0.28), transparent 60%), radial-gradient(90% 80% at 0% 100%, hsla(${(hue + 60) % 360},70%,55%,0.18), transparent 60%), #0e1014`,
      }}
    >
      <div className="bg-grid absolute inset-0 opacity-60 [mask-image:none]" />
      <span className="eyebrow relative">{category}</span>
      <span className="relative mt-1 text-3xl font-semibold tracking-tight text-white/90 md:text-4xl">
        {title}
      </span>
    </div>
  );
}
