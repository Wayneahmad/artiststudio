"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { motionPresets, viewportOnce } from "@/lib/motion";
import { sectionTitleClass } from "@/lib/sectionIntro";

const quotes = [
  {
    quote:
      "The commission arrived with the same stillness I felt in the studio—every edge considered.",
    name: "Amelia Chen",
    role: "Collector, London",
  },
  {
    quote:
      "Precise feedback without losing warmth; my drawing practice finally opened up.",
    name: "Marcus Reid",
    role: "Student",
  },
  {
    quote:
      "Editorial illustration that elevated our launch—quiet confidence, not noise.",
    name: "Sofia Alvarez",
    role: "Creative director",
  },
] as const;

export function TestimonialsSection() {
  const reduced = useReducedMotion();
  const m = motionPresets(reduced);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-b border-line py-16 md:py-24"
    >
      <Container>
        <h2
          id="testimonials-heading"
          className={`max-w-xl ${sectionTitleClass}`}
        >
          Kind words
        </h2>
        <motion.ul
          className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3 md:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={m.stagger}
        >
          {quotes.map((item) => (
            <motion.li key={item.name} variants={m.fadeUp}>
              <figure className="h-full border border-line bg-canvas p-6 shadow-sm md:p-7">
                <blockquote>
                  <p className="font-serif text-lg leading-snug text-ink md:text-xl">
                    “{item.quote}”
                  </p>
                </blockquote>
                <figcaption className="mt-6 border-t border-line/90 pt-5 font-sans text-xs uppercase tracking-wider text-muted">
                  <span className="font-medium text-ink">{item.name}</span>
                  <span className="text-ink/35"> · </span>
                  {item.role}
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
