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
    <section className="relative isolate overflow-hidden bg-[var(--color-ink)] py-[clamp(5rem,12vw,10rem)] text-white">
      <div aria-hidden="true" className="hero-grid-motion absolute inset-0 opacity-25 [background-image:linear-gradient(rgb(255_255_255_/_0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.08)_1px,transparent_1px)] [background-size:4rem_4rem]" />
      <Container className="relative grid min-h-[34rem] items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.75fr)]">
        <div className="max-w-3xl">
          <motion.p className="mb-7 flex items-center gap-3 font-mono text-s font-semibold tracking-[0.24em] text-[var(--color-accent-on-dark)]" {...itemEntrance(0)}><span className="h-px w-10 bg-current" /> AEROSPACE &amp; DEFENCE ENGINEERING</motion.p>
          <motion.h1 className="max-w-4xl text-5xl font-semibold leading-[0.96] tracking-[-0.04em] sm:text-6xl lg:text-7xl" {...itemEntrance(0.08)}>End-to-end avionics solutions for aerospace and defense.</motion.h1>
          <motion.p className="mt-8 max-w-xl text-base leading-7 text-white/68 sm:text-lg" {...itemEntrance(0.16)}>{company.description}</motion.p>
          <motion.div className="mt-9 flex flex-col gap-3 sm:flex-row" {...itemEntrance(0.24)}>
            <ButtonLink href="/capabilities">Explore capabilities <ArrowRight aria-hidden="true" className="ml-2 size-4" /></ButtonLink>
            <ButtonLink href="/contact" variant="outline" className="border-white/40 text-white hover:border-[var(--color-accent)] hover:text-white">Contact SAT</ButtonLink>
          </motion.div>
        </div>
        <motion.div
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: [0, -7, 0], scale: [1, 1.015, 1] }}
          className="relative mx-auto flex aspect-square w-full max-w-[22rem] items-center justify-center rounded-full border border-white/25 bg-[#071a25]/45 p-8 shadow-[0_0_0_1.5rem_rgb(255_255_255_/_0.035),0_0_0_4rem_rgb(181_138_77_/_0.06)] lg:translate-x-6"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22, scale: 0.97 }}
          transition={shouldReduceMotion ? { duration: 0 } : { opacity: { ...qritRevealTransition, delay: 0.18 }, y: { duration: 7, ease: "easeInOut", repeat: Infinity }, scale: { duration: 7, ease: "easeInOut", repeat: Infinity } }}
        >
          <Image
            alt="Sudami Analyctro Technologies logo"
            className="relative z-10 mx-auto h-auto w-full max-w-[16rem] object-contain"
            height={1024}
            width={1024}
            src="/images/logo.png"
          />
        </motion.div>
      </Container>
    </section>
  );
}
