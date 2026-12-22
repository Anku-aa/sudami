"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";

const qritRevealTransition = { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] } as const;

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const itemEntrance = (delay: number) => shouldReduceMotion ? {} : {
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { ...qritRevealTransition, delay },
  };

  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-ink)] py-[var(--section-space)] text-white">
      <div aria-hidden="true" className="hero-grid-motion absolute inset-0 opacity-30 [background-image:linear-gradient(rgb(255_255_255_/_0.09)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.09)_1px,transparent_1px)] [background-size:3rem_3rem]" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)]">
        <div className="max-w-3xl">
          <motion.p className="mb-6 font-mono text-s font-semibold tracking-[0.20em] text-[var(--color-accent-on-dark)]" {...itemEntrance(0)}>AEROSPACE &amp; DEFENCE ENGINEERING</motion.p>
          <motion.h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl" {...itemEntrance(0.08)}>End-to-end avionics solutions for aerospace and defense.</motion.h1>
          <motion.p className="mt-7 max-w-2xl text-base leading-7 text-white/72 sm:text-lg" {...itemEntrance(0.16)}>{company.description}</motion.p>
          <motion.div className="mt-9 flex flex-col gap-3 sm:flex-row" {...itemEntrance(0.24)}>
            <ButtonLink href="/capabilities">Explore capabilities <ArrowRight aria-hidden="true" className="ml-2 size-4" /></ButtonLink>
            <ButtonLink href="/contact" variant="outline" className="border-white/40 text-white hover:border-[var(--color-accent)] hover:text-white">Contact SAT</ButtonLink>
          </motion.div>
        </div>
        <motion.div
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: [0, -7, 0], scale: [1, 1.015, 1] }}
          className="mx-auto w-full max-w-[26rem]"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22, scale: 0.97 }}
          transition={shouldReduceMotion ? { duration: 0 } : { opacity: { ...qritRevealTransition, delay: 0.18 }, y: { duration: 7, ease: "easeInOut", repeat: Infinity }, scale: { duration: 7, ease: "easeInOut", repeat: Infinity } }}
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
