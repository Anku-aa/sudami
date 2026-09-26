type PagePlaceholderProps = { title: string };

export function PagePlaceholder({ title }: PagePlaceholderProps) {
  return (
    <section className="mx-auto max-w-[var(--container-max)] px-[var(--page-gutter)] py-[var(--section-space)]">
      <p className="mb-4 font-mono text-xs tracking-[0.16em] text-[var(--color-accent)]">FOUNDATION ROUTE</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      <div className="mt-8 h-px w-20 bg-[var(--color-accent)]" />
    </section>
  );
}
