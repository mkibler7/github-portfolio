/**
 * Provides reusable UI components for rendering project sections:
 * - <TiltedHeading> - A decorative, slightly rotated heading that alternates
 *                     left/right across the page.
 * - <Section> - A simple wrapper that applies consistent width and spacing
 *               to each section of the page.
 */

import React from "react";

type SectionProps = {
  /** Which side the rotated heading sits on. */
  side?: "left" | "right";
  /** Extra classes for the content wrapper. */
  className?: string;
  children: React.ReactNode;
};

/**
 * A reusable layout wrapper that centers content, limits width,
 * and adds consistent vertical padding between sections.
 */
export function Section({ side = "left", className, children }: SectionProps) {
  return (
    <section
      style={{ fontFamily: '"Montserrat", sans-serif' }}
      className={[
        "min-h-screen flex flex-col justify-center items-center",
        "py-32 px-10",
        "max-w-6xl mx-auto",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* mt-15 text-[30px] max-w-4xl px-6 py-12 */}
      {children}
    </section>
  );
}

/** Rotated, staggered section headings */
type TiltedHeadingProps = {
  children: React.ReactNode;
  side?: "left" | "right";
};

/**
 * Renders a stylized heading that can be tilted left or right depending on
 * the "side" prop. Used to visually separate sections (e.g., Features, Tech Stack).
 */
export function TiltedHeading({
  side = "left", // default side if not provided
  children,
}: TiltedHeadingProps) {
  // Apply rotation and alignment manually based on side
  const rotation =
    side === "left" ? "-rotate-15 text-left" : "rotate-15 text-right";

  return (
    <div
      className={`mb-10 select-none ${rotation}`}
      aria-hidden="true" // purely decorative, so screen readers ignore it
    >
      <span
        style={{ fontFamily: '"Corinthia", cursive' }}
        className="inline-block text-[150px] font-bold tracking-wide text-white dark:text-zinc-100"
      >
        {children}
      </span>
    </div>
  );
}
