import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { products } from "@/data/products";

export function ProductsGrid() {
  return (
    <section className="py-[var(--section-space)]">
      <Container>
        <div className="mb-12 max-w-2xl">
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-5xl">Products</h1>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <Reveal className="h-full" delay={index * 0.07} key={product.partNumber}>
              <article className="group flex h-full flex-col overflow-hidden border bg-[var(--color-surface-raised)] transition-[border-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-[var(--color-accent)] hover:shadow-[var(--shadow-elevated)]">
                <div className="border-b bg-[var(--color-surface-subtle)] p-4">
                  <Image
                    alt={product.imageAlt}
                    className="aspect-[1.95/1] h-auto w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                    height={897}
                    sizes="(max-width: 767px) calc(100vw - 2.5rem), (max-width: 1279px) calc(50vw - 3rem), 24rem"
                    src={product.image}
                    width={1774}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="inline-flex w-fit border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-2.5 py-1 font-mono text-xs font-semibold tracking-[0.08em] text-[var(--color-text-muted)]">
                    {product.partNumber}
                  </p>
                  <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[var(--color-ink)]">{product.name}</h2>
                  <p className="mt-4 text-base leading-7 text-[var(--color-text-muted)]">{product.description}</p>
                  <dl className="mt-7 divide-y border border-[var(--color-border)] text-sm">
                    {product.specifications.map((specification) => (
                      <div className="grid grid-cols-[0.85fr_1.15fr] gap-4 px-4 py-3" key={specification.label}>
                        <dt className="text-[var(--color-text-muted)]">{specification.label}</dt>
                        <dd className="text-right font-mono text-xs font-semibold leading-5 text-[var(--color-ink)]">{specification.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
