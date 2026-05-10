"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArtworkImage } from "@/components/ui/ArtworkImage";
import { Container } from "@/components/ui/Container";
import { EASE, motionPresets, viewportOnce } from "@/lib/motion";
import { sectionTitleClass } from "@/lib/sectionIntro";

const PAGE_SIZE = 9;

/** Root `public/` JPEGs (artwork exports). Excludes the about portrait. */
const GALLERY_SRC = [
  "/491414185_4038093396459966_5080222423546398017_n.jpg",
  "/491440493_17976984617832841_310001752805348849_n.jpg",
  "/491510878_17975658110832841_6675725003194865039_n.jpg",
  "/501422756_17980446152832841_4759276661276185415_n.jpg",
  "/504867332_17983285754832841_9037632153673111538_n.jpg",
  "/516753792_17985089000832841_5596740914802006741_n.jpg",
  "/522710843_17986733684832841_168405698225231481_n.jpg",
  "/531882712_17989254785832841_8253107293501931765_n.jpg",
  "/534316872_17989401008832841_5259761790803986559_n.jpg",
  "/539922007_17990740331832841_7028560707716142823_n.jpg",
  "/541217850_17991201500832841_6059437583144712660_n.jpg",
  "/543811360_17992110410832841_1513224837207378941_n.jpg",
  "/568649311_17996723840832841_7539637414369093449_n.jpg",
  "/619461773_17925086403208092_7355511452905561346_n.jpg",
  "/619655022_17943545555973658_6349355085515667359_n.jpg",
  "/621701282_17981190602793960_5528107179328182651_n.jpg",
  "/621799084_18056931107359646_6821299424003712671_n.jpg",
  "/622035521_18084470077901905_2677666792102997832_n.jpg",
  "/622463078_18048908573703836_2964456647522151381_n.jpg",
  "/622831669_18062614352645657_2311190777249846097_n.jpg",
  "/623119439_18016558826641869_358794142462925436_n.jpg",
  "/623713125_18090189074511852_2208317370431420241_n.jpg",
  "/624121828_18057626144368781_648235675227873280_n.jpg",
  "/624760699_18089670454860327_1516658196310409996_n.jpg",
  "/624902385_18081554276269334_2223946958554127646_n.jpg",
  "/626159211_18192433369351410_4979970376905941371_n.jpg",
  "/626191212_18406790911135180_8432523169996166774_n.jpg",
  "/626197142_18090252038094562_6590364879528111512_n.jpg",
  "/626518535_18200557030332895_3105090340842090453_n.jpg",
  "/637709814_18565472530002595_7901092410586288418_n.jpg",
  "/659158016_18015057605832841_8898467966205954345_n.jpg",
  "/670642537_18016186751832841_496223227842406353_n.jpg",
] as const;

type GalleryItem = {
  src: string;
  title: string;
  tag: string;
  alt: string;
};

const KNOWN_META: Partial<
  Record<(typeof GALLERY_SRC)[number], Omit<GalleryItem, "src">>
> = {
  "/504867332_17983285754832841_9037632153673111538_n.jpg": {
    title: "Above the clouds",
    tag: "Illustration",
    alt: "Stylised portrait of a man in a hoodie against a soft sky with painterly clouds, digital illustration by Pierre Garrouteigt.",
  },
  "/516753792_17985089000832841_5596740914802006741_n.jpg": {
    title: "Winter hush",
    tag: "Illustration",
    alt: "Portrait of a woman in a puffer jacket and beanie with a finger to her lips, blurred outdoor background, illustration by Pierre Garrouteigt.",
  },
  "/522710843_17986733684832841_168405698225231481_n.jpg": {
    title: "Wink",
    tag: "Illustration",
    alt: "Close-up portrait winking with hands framing the face, pastel blue background, illustration by Pierre Garrouteigt.",
  },
  "/531882712_17989254785832841_8253107293501931765_n.jpg": {
    title: "Spotlight",
    tag: "Illustration",
    alt: "Low-angle portrait of a bearded fighter looking upward with arena light behind, illustration by Pierre Garrouteigt.",
  },
  "/534316872_17989401008832841_5259761790803986559_n.jpg": {
    title: "Stronger",
    tag: "Illustration",
    alt: "Two-panel comic illustration of a password field and a distressed figure, illustration by Pierre Garrouteigt.",
  },
  "/539922007_17990740331832841_7028560707716142823_n.jpg": {
    title: "Septum light",
    tag: "Illustration",
    alt: "Portrait with locs and jewellery against a bright cyan backdrop, illustration by Pierre Garrouteigt.",
  },
  "/541217850_17991201500832841_6059437583144712660_n.jpg": {
    title: "Golden halo",
    tag: "Illustration",
    alt: "Side profile with closed eyes and long hair in front of a warm circular glow, illustration by Pierre Garrouteigt.",
  },
  "/543811360_17992110410832841_1513224837207378941_n.jpg": {
    title: "Reflections",
    tag: "Illustration",
    alt: "Portrait wearing sunglasses with reflective lenses, light blue gradient background, illustration by Pierre Garrouteigt.",
  },
  "/568649311_17996723840832841_7539637414369093449_n.jpg": {
    title: "Face to face",
    tag: "Illustration",
    alt: "Two figures in profile facing each other with a hush gesture on a dark grid background, illustration by Pierre Garrouteigt.",
  },
};

function buildGalleryItems(): GalleryItem[] {
  return GALLERY_SRC.map((src, index) => {
    const known = KNOWN_META[src];
    if (known) return { src, ...known };
    const n = index + 1;
    return {
      src,
      title: `Work ${n}`,
      tag: "Illustration",
      alt: `Artwork by Pierre Garrouteigt (${n} of ${GALLERY_SRC.length}).`,
    };
  });
}

/** Deterministic “random” bento: repeats every 12 items; works with `grid-flow-dense` on lg. */
type GalleryCellSpec = {
  /** Grid placement (sm = 2-col hint, lg = 4-col bento). */
  sm: string;
  lg: string;
  /** Image area: `fill` parent needs bounded height. */
  imageFrame: string;
  sizes: string;
};

const GALLERY_CELL: GalleryCellSpec[] = [
  {
    sm: "sm:col-span-2",
    lg: "lg:col-span-2 lg:row-span-2",
    imageFrame:
      "min-h-[14.5rem] aspect-[3/4] sm:min-h-[16rem] lg:min-h-0 lg:aspect-auto lg:h-[min(58vh,32rem)]",
    sizes: "(min-width: 1024px) 42vw, (min-width: 640px) 88vw, 92vw",
  },
  {
    sm: "sm:col-span-1",
    lg: "lg:col-span-1 lg:row-span-1",
    imageFrame:
      "min-h-[12rem] aspect-[4/5] sm:min-h-[13rem] lg:aspect-[5/6] lg:min-h-[11.5rem]",
    sizes: "(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 92vw",
  },
  {
    sm: "sm:col-span-1",
    lg: "lg:col-span-1 lg:row-span-1",
    imageFrame:
      "min-h-[11.5rem] aspect-square sm:aspect-[5/6] lg:aspect-[4/5] lg:min-h-[12rem]",
    sizes: "(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 92vw",
  },
  {
    sm: "sm:col-span-2",
    lg: "lg:col-span-2 lg:row-span-1",
    imageFrame:
      "min-h-[12rem] aspect-[16/10] sm:min-h-[13rem] lg:aspect-[21/9] lg:min-h-[11rem]",
    sizes: "(min-width: 1024px) 48vw, (min-width: 640px) 88vw, 92vw",
  },
  {
    sm: "sm:col-span-1",
    lg: "lg:col-span-1 lg:row-span-2",
    imageFrame:
      "min-h-[13rem] aspect-[3/4] sm:min-h-[15rem] lg:aspect-auto lg:min-h-0 lg:h-full lg:max-h-[min(52vh,28rem)]",
    sizes: "(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 92vw",
  },
  {
    sm: "sm:col-span-1",
    lg: "lg:col-span-1 lg:row-span-1",
    imageFrame:
      "min-h-[12rem] aspect-[4/5] lg:aspect-[3/4] lg:min-h-[10.5rem]",
    sizes: "(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 92vw",
  },
  {
    sm: "sm:col-span-2",
    lg: "lg:col-span-2 lg:row-span-1",
    imageFrame:
      "min-h-[11.5rem] aspect-[5/4] sm:aspect-[3/2] lg:aspect-[5/3] lg:min-h-[10.5rem]",
    sizes: "(min-width: 1024px) 48vw, (min-width: 640px) 88vw, 92vw",
  },
  {
    sm: "sm:col-span-1",
    lg: "lg:col-span-1 lg:row-span-1",
    imageFrame:
      "min-h-[12.5rem] aspect-[4/5] lg:aspect-square lg:min-h-[11rem]",
    sizes: "(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 92vw",
  },
  {
    sm: "sm:col-span-1",
    lg: "lg:col-span-1 lg:row-span-1",
    imageFrame:
      "min-h-[11rem] aspect-[5/6] sm:aspect-video lg:aspect-[4/5] lg:min-h-[12.5rem]",
    sizes: "(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 92vw",
  },
  {
    sm: "sm:col-span-2",
    lg: "lg:col-span-2 lg:row-span-2",
    imageFrame:
      "min-h-[15rem] aspect-[4/5] sm:min-h-[17rem] lg:min-h-0 lg:aspect-auto lg:h-[min(52vh,30rem)]",
    sizes: "(min-width: 1024px) 42vw, (min-width: 640px) 88vw, 92vw",
  },
  {
    sm: "sm:col-span-1",
    lg: "lg:col-span-1 lg:row-span-1",
    imageFrame:
      "min-h-[12rem] aspect-[3/4] lg:aspect-[5/7] lg:min-h-[13rem]",
    sizes: "(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 92vw",
  },
  {
    sm: "sm:col-span-1",
    lg: "lg:col-span-1 lg:row-span-1",
    imageFrame:
      "min-h-[10.5rem] aspect-square sm:aspect-[4/5] lg:aspect-[5/6] lg:min-h-[11.5rem]",
    sizes: "(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 92vw",
  },
];

function galleryCellForIndex(index: number): GalleryCellSpec {
  return GALLERY_CELL[index % GALLERY_CELL.length]!;
}

/** Scales vertical drift (px) of each tile wrapper vs scroll; larger = more motion. */
const TILE_MOTION_STRENGTH = [1.42, 0.48, 1.22, 0.55, 1.35, 0.5, 1.08, 0.45, 1.4, 0.58, 1.18, 0.52] as const;

/** Scrub lag per tile (ScrollTrigger); lower = snappier, higher = heavier follow. */
const TILE_MOTION_SCRUB = [0.5, 1.35, 0.72, 1.22, 0.55, 1.12, 0.82, 1.28, 0.48, 1.18, 0.88, 1.25] as const;

const TILE_DRIFT_BASE_PX = 32;

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function ChevronMoreIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" opacity="0.35" />
      <path d="M8 10l4 4 4-4" />
    </svg>
  );
}

export function FeaturedArtwork() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const m = motionPresets(reduced);
  /** Opacity must stay 1 so lazy `next/image` requests still run (opacity 0 can block fetch). */
  const galleryItemVariants = reduced
    ? m.fadeUp
    : {
        hidden: { opacity: 1, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.56, ease: EASE },
        },
      };
  const items = useMemo(() => buildGalleryItems(), []);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const visible = items.slice(0, visibleCount);
  const canShowMore = visibleCount < items.length;
  const visibleKey = visible.map((i) => i.src).join("|");

  const closeLightbox = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, closeLightbox]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (reduced || !section) return;

    const ctx = gsap.context(() => {
      const tiles = section.querySelectorAll<HTMLElement>("[data-gallery-tile-motion]");
      tiles.forEach((tile, i) => {
        const strength = TILE_MOTION_STRENGTH[i % TILE_MOTION_STRENGTH.length]!;
        const scrub = TILE_MOTION_SCRUB[i % TILE_MOTION_SCRUB.length]!;
        const drift = Math.round(TILE_DRIFT_BASE_PX * strength);
        gsap.fromTo(
          tile,
          { y: drift },
          {
            y: -drift,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: tile,
              start: "top bottom",
              end: "bottom top",
              scrub,
            },
          },
        );
      });
    }, section);

    const refresh = () => ScrollTrigger.refresh();
    requestAnimationFrame(refresh);
    const onResize = () => refresh();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, [reduced, visibleKey]);

  return (
    <section
      ref={sectionRef}
      id="collection"
      aria-labelledby="gallery-heading"
      className="border-b border-line py-16 md:py-24"
    >
      <Container className="mb-10 md:mb-12">
        <h2
          id="gallery-heading"
          className={`ml-auto max-w-xl text-right ${sectionTitleClass}`}
        >
          Selected work
        </h2>
      </Container>

      <Container>
        <motion.ul
          className="grid grid-cols-1 grid-flow-dense gap-4 overflow-visible sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6 lg:gap-y-6 lg:auto-rows-[minmax(10.5rem,auto)]"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={m.stagger}
        >
          {visible.map((item, index) => {
            const cell = galleryCellForIndex(index);

            const card = (
              <div
                data-gallery-tile-motion
                className="min-h-0 h-full will-change-transform"
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={`View larger: ${item.title}`}
                  className="block h-full cursor-zoom-in outline-none ring-ink/25 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                  onClick={() => setLightbox(item)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setLightbox(item);
                    }
                  }}
                >
                  <figure className="group relative m-0 block h-full min-h-0 overflow-hidden">
                    <div
                      className={`relative h-full w-full overflow-hidden bg-canvas ${cell.imageFrame}`}
                    >
                      <ArtworkImage
                        src={item.src}
                        alt={item.alt}
                        sizes={cell.sizes}
                        priority={index === 0}
                        loading="eager"
                        className="h-full w-full object-cover object-center transition-[filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:brightness-[1.04]"
                      />
                    </div>
                  </figure>
                </div>
              </div>
            );

            /* Only the first page uses stagger variants; rows added after “View more”
               mount while the parent is already `visible`, so they would stay `hidden`
               (opacity 0) forever. Plain `li` avoids that. */
            if (index < PAGE_SIZE) {
              return (
                <motion.li
                  key={item.src}
                  variants={galleryItemVariants}
                  className={`min-w-0 self-stretch overflow-visible ${cell.sm} ${cell.lg}`}
                >
                  {card}
                </motion.li>
              );
            }

            return (
              <li
                key={item.src}
                className={`min-w-0 self-stretch overflow-visible ${cell.sm} ${cell.lg}`}
              >
                {card}
              </li>
            );
          })}
        </motion.ul>

        {canShowMore ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-ink/14 bg-canvas px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:border-ink/25 hover:bg-ink/[0.03]"
              onClick={() =>
                setVisibleCount((c) => Math.min(c + PAGE_SIZE, items.length))
              }
              aria-label={`Load more artwork, showing ${visibleCount} of ${items.length}`}
            >
              <ChevronMoreIcon className="text-ink/70" />
              View more
            </button>
          </div>
        ) : null}
      </Container>

      {lightbox
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={lightbox.title}
              className="fixed inset-0 z-[200] flex cursor-zoom-out flex-col items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
              onClick={closeLightbox}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="pointer-events-none max-h-[min(92vh,100%)] max-w-[min(92vw,100%)] select-none object-contain shadow-2xl"
              />
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
