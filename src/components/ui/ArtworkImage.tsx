"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

const FALLBACK_SRC = "/placeholders/hero-primary.svg";

type ArtworkImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes: string;
  priority?: boolean;
  /** Hint when the image must not compete with the real LCP (e.g. portrait below hero). */
  fetchPriority?: "high" | "low" | "auto";
  /** Use `eager` when Next may treat this image as LCP (e.g. large above-the-fold figure). */
  loading?: "eager" | "lazy";
};

function ArtworkImageInner({
  src,
  alt,
  className,
  sizes,
  priority,
  fetchPriority,
  loading,
}: ArtworkImageProps) {
  const [useFallback, setUseFallback] = useState(false);
  const resolved = useFallback ? FALLBACK_SRC : src;

  const onError = useCallback(() => {
    setUseFallback(true);
  }, []);

  const unoptimized = resolved.endsWith(".svg");

  return (
    <Image
      src={resolved}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      fetchPriority={fetchPriority ?? (priority ? "high" : undefined)}
      loading={loading}
      unoptimized={unoptimized}
      className={className}
      onError={onError}
    />
  );
}

/** SVGs skip the optimizer; raster uses the image pipeline. Failed loads fall back to a bundled SVG. */
export function ArtworkImage(props: ArtworkImageProps) {
  return <ArtworkImageInner key={props.src} {...props} />;
}
