"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { ArtworkImage } from "@/components/ui/ArtworkImage";
import { Container } from "@/components/ui/Container";
import { images } from "@/lib/placeholders";
import { EASE, viewportOnce } from "@/lib/motion";

const enter = { duration: 0.72, ease: EASE };
const enterDelayed = { duration: 0.72, ease: EASE, delay: 0.1 };

export function AboutArtist() {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, viewportOnce);
  const show = reduced === true || inView;

  const off = reduced ? { opacity: 0, y: 0 } : { opacity: 0, y: 18 };
  const on = { opacity: 1, y: 0 };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-canvas/10 bg-about-band py-16 text-canvas md:py-20 lg:py-24"
    >
      <Container>
        <div
          ref={rootRef}
          className="mx-auto flex w-full max-w-lg flex-col items-center gap-10 sm:max-w-xl sm:gap-12 lg:max-w-4xl lg:flex-row lg:items-center lg:justify-center lg:gap-14 xl:max-w-5xl xl:gap-16"
        >
          <motion.div
            className="min-w-0 shrink text-center lg:max-w-[22rem] lg:flex-1 lg:text-left"
            initial={off}
            animate={show ? on : off}
            transition={reduced ? { duration: 0.01 } : enter}
          >
            <p className="font-sans text-[0.65rem] font-medium uppercase tracking-[0.38em] text-canvas/40">
              About
            </p>
            <h2
              id="about-heading"
              className="mt-4 font-serif text-[clamp(1.85rem,4.8vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.02em] text-canvas"
            >
              Paper, pigment, patience.
            </h2>
            <p className="mx-auto mt-5 max-w-[26ch] font-sans text-[0.7rem] font-medium uppercase leading-relaxed tracking-[0.26em] text-canvas/45 lg:mx-0">
              Drawing and colour for still spaces.
            </p>
          </motion.div>

          <motion.figure
            className="relative w-full max-w-[14.5rem] shrink-0 overflow-hidden rounded-[2px] border border-canvas/12 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.45)] sm:max-w-[16rem] lg:max-w-[15rem]"
            initial={off}
            animate={show ? on : off}
            transition={reduced ? { duration: 0.01 } : enterDelayed}
          >
            <div className="relative aspect-[3/4] w-full">
              <ArtworkImage
                src={images.aboutPortrait}
                alt="Portrait of the artist"
                className="object-cover object-center"
                sizes="(min-width: 1024px) 15rem, (min-width: 640px) 16rem, 14.5rem"
                loading="eager"
                fetchPriority="low"
              />
            </div>
          </motion.figure>
        </div>
      </Container>
    </section>
  );
}
