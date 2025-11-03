/**
 * Displays "How to Run" instructions from README.
 */

import { Section, TiltedHeading } from "./Section";
import SectionRow from "./SectionRow";
import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";

type HowToRunSectionProps = {
  markdown: string;
  username: string;
  repo: string;
  gitRef: string;
};

export default function HowToRunSection({
  markdown,
  username,
  repo,
  gitRef,
}: HowToRunSectionProps) {
  return (
    <Section className="px-6">
      <SectionRow
        left={
          <div className="mt-4">
            <MarkdownRenderer
              markdown={markdown}
              username={username}
              repo={repo}
              gitRef={gitRef}
            />
          </div>
        }
        right={<TiltedHeading side="right">How to Run</TiltedHeading>}
      />
    </Section>
  );
}
