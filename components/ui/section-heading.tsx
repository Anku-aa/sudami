import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "left", className }: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <Reveal className={cn(centered && "mx-auto text-center", className)}>
      {eyebrow && <p className="mb-4 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent)]">{eyebrow}</p>}
      <h2 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">{title}</h2>
      {description && <p className={cn("mt-5 max-w-2xl text-base leading-7 text-[var(--color-text-muted)]", centered && "mx-auto")}>{description}</p>}
    </Reveal>
  );
}
