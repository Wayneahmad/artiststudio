"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArtworkImage } from "@/components/ui/ArtworkImage";
import { Container } from "@/components/ui/Container";
import { images } from "@/lib/placeholders";
import { motionPresets } from "@/lib/motion";

const ctaMinimal =
  "inline-flex border-b border-canvas/45 pb-1 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-canvas transition-colors hover:border-canvas hover:text-canvas";

export function HeroSection() {
  const reduced = useReducedMotion();
  const m = motionPresets(reduced);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate -mt-[5.5rem] scroll-mt-[5.5rem] sm:-mt-[4.25rem] sm:scroll-mt-[4.25rem]"
    >
      <div className="relative flex min-h-[100svh] flex-col overflow-hidden border-b border-line">
        <motion.figure
          className="pointer-events-none absolute inset-0 z-0"
          initial="hidden"
          animate="visible"
          variants={m.heroImageReveal}
        >
          <div className="relative h-full min-h-[100svh] w-full">
            <ArtworkImage
              src={images.heroPrimary}
              alt="Illustration by Pierre Garrouteigt: two figures in profile facing each other on a dark gridded background"
              className="object-cover object-center"
              sizes="100vw"
              priority
            />
          </div>
        </motion.figure>

        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-ink via-ink/55 to-ink/10"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-ink/65 via-ink/15 to-transparent sm:from-ink/50"
          aria-hidden
        />

        <Container className="relative z-10 flex min-h-[100svh] flex-1 flex-col justify-end pb-[max(2rem,env(safe-area-inset-bottom,0px))] pt-[calc(5.5rem+env(safe-area-inset-top,0px))] sm:pb-12 sm:pt-[calc(4.25rem+env(safe-area-inset-top,0px))]">
          <motion.div
            className="max-w-xl"
            initial="hidden"
            animate="visible"
            variants={m.stagger}
          >
            <motion.h1
              variants={m.fadeUp}
              id="hero-heading"
              className="font-serif text-[clamp(2.75rem,8vw,4.25rem)] font-medium leading-[1.02] tracking-tight text-canvas drop-shadow-[0_2px_28px_rgba(0,0,0,0.45)]"
            >
              Pierre Garrouteigt
            </motion.h1>
            <motion.p
              variants={m.fadeUp}
              className="mt-3 max-w-sm font-sans text-[0.9375rem] font-normal leading-relaxed tracking-tight text-canvas/72 sm:mt-4 sm:text-base"
            >
              Art that feels personal.
            </motion.p>
            <motion.div variants={m.fadeUp} className="mt-8 sm:mt-10">
              <Link href="#collection" className={ctaMinimal}>
                View work
              </Link>
            </motion.div>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
