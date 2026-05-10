"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArtworkImage } from "@/components/ui/ArtworkImage";
import { Container } from "@/components/ui/Container";
import { images } from "@/lib/placeholders";
import { EASE, motionPresets, viewportOnce } from "@/lib/motion";
import { sectionTitleClass } from "@/lib/sectionIntro";

const services = [
  {
    title: "Custom Artwork",
    thumb: images.featured.drawings,
    alt: "Drawing and sketch materials",
    href: "#contact",
  },
  {
    title: "Art Prints",
    thumb: images.featured.prints,
    alt: "Framed prints on a wall",
    href: "#collection",
  },
  {
    title: "Private Lessons",
    thumb: images.heroTertiary,
    alt: "Paint and colour",
    href: "#lessons",
  },
  {
    title: "Workshops & Mentoring",
    thumb: images.socialStrip[2],
    alt: "Exhibition space",
    href: "#lessons",
  },
  {
    title: "Digital Illustration",
    thumb: images.featured.digital,
    alt: "Abstract digital artwork",
    href: "#contact",
  },
] as const;

export function ServicesSection() {
  const reduced = useReducedMotion();
  const m = motionPresets(reduced);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-line py-16 md:py-24"
    >
      <Container>
        <h2 id="services-heading" className={`max-w-xl ${sectionTitleClass}`}>
          Services
        </h2>

        <motion.ul
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-5 lg:gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={m.stagger}
        >
          {services.map((service) => (
            <motion.li key={service.title} variants={m.fadeUp} className="min-w-0">
              <motion.article
                className="flex h-full flex-col overflow-hidden rounded-sm border border-line bg-canvas shadow-sm"
                whileHover={
                  reduced
                    ? undefined
                    : {
                        y: -4,
                        scale: 1.012,
                        transition: { duration: 0.35, ease: EASE },
                      }
                }
              >
                <Link href={service.href} className="group flex flex-1 flex-col">
                  <div className="relative aspect-[5/3] w-full overflow-hidden bg-sand">
                    <ArtworkImage
                      src={service.thumb}
                      alt={service.alt}
                      sizes="(min-width: 1024px) 18vw, 45vw"
                      className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <h3 className="font-serif text-lg text-ink md:text-xl">
                      {service.title}
                    </h3>
                    <span className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-ink/40 transition-colors group-hover:text-ink/70">
                      Explore →
                    </span>
                  </div>
                </Link>
              </motion.article>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
