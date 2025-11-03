/**
 * Centralized markdown renderer with:
 * - GFM, soft line breaks
 * - slugged headings + autolink
 * - safe raw HTML (we control README content)
 * - GitHub-relative image URL resolution
 */
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import rehypeSlug from "rehype-slug";
import rehypeRaw from "rehype-raw";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { resolveRepoUrl } from "@/lib/github";

type MarkdownRendererProps = {
  markdown: string;
  username: string;
  repo: string;
  gitRef: string;
  /** Optional Tailwind classes to apply to the article container */
  className?: string;
  /**
   * Optional max width for images (in px). Each <img> will be capped with
   * Tailwind inline style like max-w-[{imgMaxWidth}px].
   */
  imgMaxWidth?: number;
};

export function MarkdownRenderer({
  markdown,
  username,
  repo,
  gitRef,
  className = "",
  imgMaxWidth = 700,
}: MarkdownRendererProps) {
  // Tailwind arbitrary value for max width
  const maxImgClass = `max-w-[${imgMaxWidth}px]`;

  return (
    <article className={`prose prose-zinc ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkBreaks]}
        rehypePlugins={[rehypeRaw, rehypeSlug, rehypeAutolinkHeadings]}
        components={{
          /**
           * Convert relative image links to raw.githubusercontent URLs,
           * and apply sensible size/loading defaults.
           */
          img: ({ node, ...props }) => {
            const rawSrc = String(props.src || "");
            const resolvedSrc = resolveRepoUrl(rawSrc, {
              username,
              repo,
              ref: gitRef,
            });
            // eslint-disable-next-line @next/next/no-img-element
            return (
              <img
                {...props}
                src={resolvedSrc}
                alt={props.alt ?? ""}
                loading="lazy"
                decoding="async"
                className={`mx-auto h-auto w-full ${maxImgClass} rounded-md`}
              />
            );
          },
        }}
      >
        {markdown}
      </ReactMarkdown>
    </article>
  );
}
