import ExperienceList from "../ExperienceList";
import SectionHeading from "./SectionHeading";
import type { Experience } from "@/types/portfolio";

export default function ExperienceSection({ items }: { items: Experience[] }) {
  if (items.length === 0) return null;
  return (
    <section id="experience" className="container py-20 md:py-28">
      <SectionHeading index="02" eyebrow="Experience" title="Where I've" accent="worked." />
      <ExperienceList items={items} />
    </section>
  );
}
