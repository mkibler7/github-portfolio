/**
 * Renders the “Features” markdown (often contains screenshots).
 */

import { Section, TiltedHeading } from "./Section";
import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";
import ImageCarousel from "./ImageCarousel";
import { MarkdownImage, splitMarkdownByImageGroups } from "@/lib/markdown";
import { stripLeadingH2 } from "@/lib/sections";
import { resolveRepoUrl } from "@/lib/github";

type FeaturesSectionProps = {
  markdown: string;
  username: string;
  repo: string;
  gitRef: string;
};

export default function FeaturesSection({
  markdown,
  username,
  repo,
  gitRef,
}: FeaturesSectionProps) {
  // 1) Remove "## Features"
  const stripped = stripLeadingH2(markdown);

  // 2) Pull image lines out of the section
  const { segments, groups } = splitMarkdownByImageGroups(stripped);

  // 3) Resolve relative URLs so they load correctly
  const resolveGroup = (group: MarkdownImage[]) =>
    group.map((img) => ({
      alt: img.alt,
      src: resolveRepoUrl(img.src, { username, repo, ref: gitRef }),
    }));

  // Take the first pair for the top row
  const firstSeg = segments[0];
  const firstGroup = groups[0];
  const restSegs = segments.slice(1);
  const restGroups = groups.slice(1);

  return (
    <Section>
      {/* TOP ROW: heading + first markdown side-by-side */}
      <div className="flex max-w-[900px] items-start justify-between gap-8">
        <TiltedHeading side="left">Features</TiltedHeading>

        <div className="max-w-[600px]">
          {firstSeg && (
            <MarkdownRenderer
              markdown={firstSeg}
              username={username}
              repo={repo}
              gitRef={gitRef}
            />
          )}
        </div>
      </div>

      {/* First carousel under the row */}
      {firstGroup && (
        <div className="mt-6">
          <ImageCarousel
            className="mt-6"
            images={resolveGroup(firstGroup)}
            maxWidthPx={600}
            maxHeightPx={600}
          />
        </div>
      )}

      {/* Any remaining markdown + carousels below in a column */}
      <div className="mt-10 flex flex-col justify-center items-center space-y-10 max-w-[900px]">
        {restSegs.map((seg, i) => (
          <div
            key={i}
            className="space-y-6 max-w-[600px] mx-auto flex flex-col item-center"
          >
            <div className="inline-block mx-auto">
              <MarkdownRenderer
                markdown={seg}
                username={username}
                repo={repo}
                gitRef={gitRef}
              />
            </div>
            {restGroups[i] && (
              <ImageCarousel
                className="mt-6"
                images={resolveGroup(restGroups[i])}
                maxWidthPx={600}
                maxHeightPx={600}
              />
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
