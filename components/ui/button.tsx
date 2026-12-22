import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  className?: string;
  variant?: "primary" | "outline";
};

const variants = {
  primary: "bg-[var(--color-accent)] text-[var(--color-accent-foreground)] hover:bg-[var(--color-accent-hover)]",
  outline: "border border-[var(--color-border-strong)] text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]",
};

export function ButtonLink({ className, variant = "primary", ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "group inline-flex min-h-11 items-center justify-center rounded-[var(--radius-button)] px-4 text-sm font-semibold transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgb(7_26_37_/_0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] [&_svg]:transition-transform [&_svg]:duration-200 group-hover:[&_svg]:translate-x-1",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
