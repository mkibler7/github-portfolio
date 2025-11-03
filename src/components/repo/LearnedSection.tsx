/**
 * Renders the “What I Learned” section markdown.
 */

import { Section, TiltedHeading } from "./Section";
import SectionRow from "./SectionRow";
import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";

type LearnedSectionProps = {
  markdown: string;
  username: string;
  repo: string;
  gitRef: string;
};

export default function LearnedSection({
  markdown,
  username,
  repo,
  gitRef,
}: LearnedSectionProps) {
  return (
    <Section className="flex px-6">
      <SectionRow
        left={
          <MarkdownRenderer
            markdown={markdown}
            username={username}
            repo={repo}
            gitRef={gitRef}
          />
        }
        right={<TiltedHeading side="right">What I Learned</TiltedHeading>}
      />
    </Section>
  );
}
