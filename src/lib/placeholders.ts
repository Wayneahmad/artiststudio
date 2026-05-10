/**
 * Art paths under `/public` — hero primary uses the root JPEG; other heroes and
 * strips use `/images/**`; gallery JPEGs use `/public` root (Instagram exports).
 */
export const images = {
  /** Hero — JPEG at `public/` root (same piece as gallery “Face to face”). */
  heroPrimary: "/568649311_17996723840832841_7539637414369093449_n.jpg",
  heroSecondary: "/images/hero/secondary.jpg",
  heroTertiary: "/images/hero/tertiary.jpg",
  featured: {
    drawings: "/images/featured/drawings.jpg",
    digital: "/images/featured/digital.jpg",
    prints: "/images/featured/prints.jpg",
    editions: "/images/featured/editions.jpg",
  },
  aboutPortrait:
    "/images/about/75b80884-854b-449f-b6f4-fdadb3d27bda.jpg",
  socialStrip: [
    "/images/strip/01.jpg",
    "/images/strip/02.jpg",
    "/images/strip/03.jpg",
    "/images/strip/04.jpg",
    "/images/strip/05.jpg",
    "/images/strip/06.jpg",
  ],
} as const;
