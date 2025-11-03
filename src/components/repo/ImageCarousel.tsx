"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * A lightweight, accessible image carousel.
 * - Centers the current image
 * - Prev/Next buttons (keyboard-focusable)
 * - Arrow keys & swipe/drag support
 */
export type CarouselImage = {
  src: string;
  alt?: string;
};

type ImageCarouselProps = {
  images: CarouselImage[];
  className?: string;
  maxWidthPx?: number; // constrain display width; defaults to 800
  maxHeightPx?: number;
};

export default function ImageCarousel({
  images,
  className = "",
  maxWidthPx = 600,
  maxHeightPx = 600,
}: ImageCarouselProps) {
  const [index, setIndex] = useState(0);
  const clamp = (i: number) => (i + images.length) % images.length;

  const goPrev = useCallback(
    () => setIndex((i) => clamp(i - 1)),
    [images.length]
  );
  const goNext = useCallback(
    () => setIndex((i) => clamp(i + 1)),
    [images.length]
  );

  // Keyboard: ArrowLeft/ArrowRight
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goPrev, goNext]);

  // Basic swipe/drag
  const startX = useRef<number | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    startX.current = e.clientX;
    (e.target as Element).setPointerCapture(e.pointerId);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (startX.current == null) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 40) {
      dx < 0 ? goNext() : goPrev();
    }
    startX.current = null;
  };

  if (!images.length) return null;

  return (
    <section
      className={`mt-8 clear-both flex flex-col items-center ${className}`}
      aria-roledescription="carousel"
      aria-label="Project screenshots"
    >
      {/* Image row with arrows hugging the image */}
      <div
        className="relative flex justify-center items-center inline-flex gap-[10px]"
        style={{ maxWidth: `${maxWidthPx}px`, maxHeight: `${maxHeightPx}px` }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        {/* Left Arrow */}
        <button
          type="button"
          onClick={goPrev}
          className="z-10 mr-4 rounded-full bg-black/50 px-3 py-2 text-white text-sm hover:bg-black/60 focus:outline-none focus:ring"
          aria-label="Previous image"
        >
          ‹
        </button>

        {/* Image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[index].src}
          alt={images[index].alt ?? ""}
          className="block max-w-full max-h-full object-contain rounded-md shadow-sm"
          style={{ maxHeight: `${maxHeightPx}px` }}
          loading="lazy"
          decoding="async"
        />

        {/* Right Arrow */}
        <button
          type="button"
          onClick={goNext}
          className="z-10 ml-4 rounded-full bg-black/50 px-3 py-2 text-white text-sm hover:bg-black/60 focus:outline-none focus:ring"
          aria-label="Next image"
        >
          ›
        </button>
      </div>

      {/* Dots */}
      <div className="mt-3 flex justify-center gap-1">
        {images.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to image ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 w-2 rounded-full ${
              i === index ? "bg-zinc-900" : "bg-zinc-400"
            }`}
          />
        ))}
      </div>

      {/* Status for screen readers */}
      <p className="sr-only" aria-live="polite">
        Image {index + 1} of {images.length}
      </p>
    </section>
  );
}
