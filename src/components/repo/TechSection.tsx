/**
 * Renders the “Tech Stack” markdown.
 */

import { Section, TiltedHeading } from "./Section";
import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";
import SectionRow from "./SectionRow";

type TechSectionProps = {
  markdown: string;
  username: string;
  repo: string;
  gitRef: string;
};

export default function TechSection({
  markdown,
  username,
  repo,
  gitRef,
}: TechSectionProps) {
  return (
    <Section className="px-6">
      <SectionRow
        left={<TiltedHeading side="left">Tech Stack</TiltedHeading>}
        right={
          <div className="mt-4">
            <MarkdownRenderer
              markdown={markdown}
              username={username}
              repo={repo}
              gitRef={gitRef}
            />
          </div>
        }
      />
    </Section>
  );
}
