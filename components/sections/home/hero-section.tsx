"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";

const qritRevealTransition = { duration: 1, ease: [0.2, 0.8, 0.2, 1] } as const;

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const entrance = shouldReduceMotion ? {} : { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: qritRevealTransition };

  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-ink)] py-[var(--section-space)] text-white">
      <div aria-hidden="true" className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgb(255_255_255_/_0.09)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.09)_1px,transparent_1px)] [background-size:3rem_3rem]" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)]">
        <motion.div className="max-w-3xl" {...entrance}>
          <p className="mb-6 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-on-dark)]">AEROSPACE &amp; DEFENCE ENGINEERING</p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">End-to-end avionics solutions for aerospace and defense.</h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-white/72 sm:text-lg">{company.description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/capabilities">Explore capabilities <ArrowRight aria-hidden="true" className="ml-2 size-4" /></ButtonLink>
            <ButtonLink href="/contact" variant="outline" className="border-white/40 text-white hover:border-[var(--color-accent)] hover:text-white">Contact SAT</ButtonLink>
          </div>
        </motion.div>
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto w-full max-w-[26rem]"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          transition={shouldReduceMotion ? { duration: 0 } : { ...qritRevealTransition, delay: 0.12 }}
        >
          <Image
            alt="Sudami Analyctro Technologies logo"
            className="mx-auto h-auto w-full max-w-[20rem] object-contain sm:max-w-none sm:w-[360px] lg:w-[400px] lg:translate-x-24"
            height={1024}
            width={1024}
            src="/images/logo.png"
          />
        </motion.div>
      </Container>
    </section>
  );
}
