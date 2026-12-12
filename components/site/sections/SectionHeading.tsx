import Reveal from "../Reveal";

export default function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  children,
}: {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  children?: React.ReactNode;
}) {
  return (
    <Reveal className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
      <div>
        <p className="eyebrow">
          <span className="text-accent">{index}</span> — {eyebrow}
        </p>
        <h2 className="mt-3 text-[2rem] font-semibold leading-tight tracking-[-0.03em] sm:text-4xl md:text-5xl">
          {title} {accent && <span className="font-serif font-normal italic text-fg/70">{accent}</span>}
        </h2>
      </div>
      {children}
    </Reveal>
  );
}
