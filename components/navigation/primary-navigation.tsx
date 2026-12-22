"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { capabilitiesNavigationItem, primaryNavigationItems } from "@/data/navigation";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const menuTransition = { duration: 0.18, ease: "easeOut" } as const;

export function PrimaryNavigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [capabilitiesOpenPathname, setCapabilitiesOpenPathname] = useState<string | null>(null);
  const capabilitiesMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isCapabilitiesOpen = capabilitiesOpenPathname === pathname;
  const isCapabilitiesActive = pathname.startsWith(capabilitiesNavigationItem.href);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        setCapabilitiesOpenPathname(null);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    const closeOnPointerDown = (event: PointerEvent) => {
      if (isCapabilitiesOpen && event.target instanceof Node && !capabilitiesMenuRef.current?.contains(event.target)) {
        setCapabilitiesOpenPathname(null);
      }
    };

    document.addEventListener("pointerdown", closeOnPointerDown);
    return () => document.removeEventListener("pointerdown", closeOnPointerDown);
  }, [isCapabilitiesOpen]);

  const closeAllMenus = () => {
    setIsMobileMenuOpen(false);
    setCapabilitiesOpenPathname(null);
  };

  return (
    <>
      <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
        {primaryNavigationItems.slice(0, 2).map((item) => <DesktopLink isActive={pathname === item.href} key={item.href} {...item} />)}
        <div className="relative" ref={capabilitiesMenuRef}>
          <button
            aria-controls="capabilities-menu"
            aria-expanded={isCapabilitiesOpen}
            className={cn(
              "relative inline-flex min-h-10 items-center gap-1 rounded-[var(--radius-button)] px-3 text-m font-semibold tracking-[0.01em] text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] after:absolute after:bottom-1 after:left-3 after:right-3 after:h-px after:origin-left after:scale-x-0 after:bg-[var(--color-accent)] after:transition-transform after:duration-200 hover:after:scale-x-100",
              isCapabilitiesActive && "text-[var(--color-ink)] after:scale-x-100",
            )}
            onClick={() => setCapabilitiesOpenPathname((openPathname) => openPathname === pathname ? null : pathname)}
            type="button"
          >
            {capabilitiesNavigationItem.label}
            <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform", isCapabilitiesOpen && "rotate-180")} />
          </button>
          <AnimatePresence>
            {isCapabilitiesOpen && (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-80 rounded-[var(--radius-card)] border bg-[var(--color-surface-raised)] p-2 shadow-[var(--shadow-elevated)]"
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -4 }}
                id="capabilities-menu"
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -4 }}
                transition={shouldReduceMotion ? { duration: 0 } : menuTransition}
              >
                <Link className="block rounded-[var(--radius-button)] px-3 py-2 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)]" href={capabilitiesNavigationItem.href} onClick={closeAllMenus}>All capabilities</Link>
                <div className="my-1 border-t" />
                {services.map((service) => (
                  <Link className="block rounded-[var(--radius-button)] px-3 py-2 text-m text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)]" href={service.href} key={service.slug} onClick={closeAllMenus}>{service.name}</Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {primaryNavigationItems.slice(2).map((item) => <DesktopLink isActive={pathname === item.href} key={item.href} {...item} />)}
      </nav>

      <button
        aria-controls="mobile-navigation"
        aria-expanded={isMobileMenuOpen}
        aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex size-11 items-center justify-center rounded-[var(--radius-button)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] lg:hidden"
        onClick={() => setIsMobileMenuOpen((open) => !open)}
        type="button"
      >
        {isMobileMenuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
      </button>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            animate={{ opacity: 1, height: "auto" }}
            aria-label="Mobile navigation"
            className="absolute inset-x-0 top-full z-40 overflow-hidden border-b bg-[var(--color-surface-raised)] shadow-[var(--shadow-elevated)] lg:hidden"
            exit={{ opacity: 0, height: 0 }}
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : menuTransition}
          >
            <div className="mx-auto max-w-[var(--container-max)] space-y-1 px-[var(--page-gutter)] py-4">
              {primaryNavigationItems.slice(0, 2).map((item) => <MobileLink key={item.href} onClick={closeAllMenus} {...item} />)}
              <Link className="block rounded-[var(--radius-button)] px-3 py-3 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)]" href={capabilitiesNavigationItem.href} onClick={closeAllMenus}>{capabilitiesNavigationItem.label}</Link>
              <div className="ml-3 border-l pl-2">
                {services.map((service) => <MobileLink key={service.slug} label={service.name} href={service.href} onClick={closeAllMenus} />)}
              </div>
              {primaryNavigationItems.slice(2).map((item) => <MobileLink key={item.href} onClick={closeAllMenus} {...item} />)}
              <ButtonLink className="mt-2 w-full" href="/contact" onClick={closeAllMenus}>Contact us</ButtonLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

function DesktopLink({ href, label, isActive }: { href: string; label: string; isActive: boolean }) {
  return (
    <Link
      className={cn(
        "relative inline-flex min-h-10 items-center rounded-[var(--radius-button)] px-3 text-m font-semibold tracking-[0.01em] text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] after:absolute after:bottom-1 after:left-3 after:right-3 after:h-px after:origin-left after:scale-x-0 after:bg-[var(--color-accent)] after:transition-transform after:duration-200 hover:after:scale-x-100",
        isActive && "text-[var(--color-ink)] after:scale-x-100",
      )}
      href={href}
    >
      {label}
    </Link>
  );
}

function MobileLink({ href, label, onClick }: { href: string; label: string; onClick: () => void }) {
  return <Link className="block rounded-[var(--radius-button)] px-3 py-3 text-sm text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)]" href={href} onClick={onClick}>{label}</Link>;
}
