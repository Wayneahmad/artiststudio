"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { motionPresets, viewportOnce } from "@/lib/motion";
import {
  sectionLeadOnDarkClass,
  sectionTitleOnDarkClass,
} from "@/lib/sectionIntro";

export function LessonsWorkshopsCta() {
  const reduced = useReducedMotion();
  const m = motionPresets(reduced);

  return (
    <section
      id="lessons"
      aria-labelledby="lessons-heading"
      className="border-b border-line py-16 md:py-24"
    >
      <Container>
        <motion.div
          className="relative overflow-hidden rounded-sm border border-line bg-ink px-8 py-12 text-canvas shadow-sm sm:px-12 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-14 lg:px-14 lg:py-16"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={m.stagger}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            aria-hidden
            style={{
              backgroundImage:
                "radial-gradient(circle at 18% 22%, #f8f6f2, transparent 42%), radial-gradient(circle at 82% 70%, #e9e4dc, transparent 38%)",
            }}
          />
          <motion.div className="relative max-w-xl" variants={m.fadeUp}>
            <h2 id="lessons-heading" className={sectionTitleOnDarkClass}>
              Private lessons & workshops
            </h2>
            <p className={sectionLeadOnDarkClass}>
              Individuals and small groups—use the contact section to book or
              ask about dates.
            </p>
          </motion.div>
          <motion.div
            className="relative mt-8 flex flex-col gap-2.5 sm:flex-row lg:mt-0 lg:flex-col lg:items-stretch"
            variants={m.fadeUp}
          >
            <Link
              href="#contact"
              className="inline-flex h-11 items-center justify-center rounded-full bg-canvas px-6 text-sm font-medium text-ink transition-colors hover:bg-sand"
            >
              Book a lesson
            </Link>
            <Link
              href="#contact"
              className="inline-flex h-11 items-center justify-center rounded-full border border-canvas/28 bg-transparent px-6 text-sm font-medium text-canvas transition-colors hover:border-canvas/50 hover:bg-canvas/6"
            >
              Workshop enquiry
            </Link>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
