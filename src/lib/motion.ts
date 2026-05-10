import type { Transition, Variants } from "framer-motion";

/** Premium editorial easing — smooth deceleration */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const soft: Transition = { duration: 0.58, ease: EASE };
const slower: Transition = { duration: 0.78, ease: EASE };
const instant: Transition = { duration: 0.01 };

export function motionPresets(reducedMotion: boolean | null) {
  if (reducedMotion) {
    return {
      fadeUp: {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0, transition: instant },
      } satisfies Variants,
      stagger: {
        hidden: {},
        visible: { transition: { staggerChildren: 0, delayChildren: 0 } },
      } satisfies Variants,
      imageReveal: {
        hidden: { opacity: 1, scale: 1 },
        visible: { opacity: 1, scale: 1, transition: instant },
      } satisfies Variants,
      /** Above-the-fold hero: no opacity hide (LCP + Next Image `priority`). */
      heroImageReveal: {
        hidden: { scale: 1 },
        visible: { scale: 1, transition: instant },
      } satisfies Variants,
    };
  }

  return {
    fadeUp: {
      hidden: { opacity: 0, y: 22 },
      visible: { opacity: 1, y: 0, transition: soft },
    } satisfies Variants,
    stagger: {
      hidden: {},
      visible: {
        transition: { staggerChildren: 0.1, delayChildren: 0.08 },
      },
    } satisfies Variants,
    imageReveal: {
      hidden: { opacity: 0, scale: 1.04 },
      visible: { opacity: 1, scale: 1, transition: slower },
    } satisfies Variants,
    heroImageReveal: {
      hidden: { scale: 1.045 },
      visible: { scale: 1, transition: slower },
    } satisfies Variants,
  };
}

export const viewportOnce = {
  once: true,
  margin: "-12% 0px -8% 0px",
  amount: 0.2,
} as const;
