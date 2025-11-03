import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  weight: ["600", "700"],
  subsets: ["latin"],
  display: "swap",
});

interface DescriptionSectionProps {
  title: string;
  description: string;
}

/**
 * Renders the README introduction block (title + summary description)
 * before the "Features" section.
 */
export default function DescriptionSection({
  title,
  description,
}: DescriptionSectionProps) {
  return (
    <section className="mx-auto max-w-3xl mt-10 mb-14 text-center">
      {/* Title */}
      <h2
        className={`${playfair.className} text-5xl sm:text-6xl font-extrabold text-gray-900 mb-6 leading-tight`}
      >
        {title}
      </h2>

      {/* Description Paragraphs */}
      <div
        style={{ fontFamily: '"Montserrat", sans-serif' }}
        className="prose prose-lg text-gray-700 leading-relaxed mx-auto"
      >
        <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>
          {description}
        </ReactMarkdown>
      </div>
    </section>
  );
}
