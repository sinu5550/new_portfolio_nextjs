import Image from "next/image";
import { canOptimize } from "@/lib/images";

/**
 * Project preview. The image is ALWAYS rendered at 100% of the card width and
 * anchored to the top — the site is never cropped horizontally. Screenshots are
 * captured at 1440×900 (16:10) to match the card, so they fit exactly; taller
 * images only lose their bottom part. With no image, a typographic cover is shown.
 */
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
        width={1440}
        height={900}
        sizes={sizes}
        priority={priority}
        unoptimized={!canOptimize(src)}
        className="absolute inset-x-0 top-0 h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02] [transform-origin:top]"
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
      <span className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">{category}</span>
      <span className="relative mt-1 text-3xl font-semibold tracking-tight text-white/90 md:text-4xl">{title}</span>
    </div>
  );
}
