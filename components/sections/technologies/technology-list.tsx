type TechnologyListProps = {
  title: string;
  items: readonly string[];
  tone?: "light" | "dark";
};

export function TechnologyList({ title, items, tone = "light" }: TechnologyListProps) {
  const isDark = tone === "dark";

  return (
    <Reveal className={isDark ? "border-t border-white/20 pt-5" : "border-t border-[var(--color-border)] pt-5"}>
      <h3 className={isDark ? "font-mono text-xs font-semibold tracking-[0.12em] text-[var(--color-accent-on-dark)]" : "font-mono text-xs font-semibold tracking-[0.12em] text-[var(--color-accent)]"}>{title.toUpperCase()}</h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => <li className={isDark ? "border border-white/15 px-2.5 py-1.5 text-sm text-white/75" : "border border-[var(--color-border)] px-2.5 py-1.5 text-sm text-[var(--color-text-muted)]"} key={item}>{item}</li>)}
      </ul>
    </Reveal>
  );
}
import { Reveal } from "@/components/ui/reveal";
