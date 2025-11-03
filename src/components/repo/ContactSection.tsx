/**
 * Displays the "Contact Info" section from README.
 */

import { Section, TiltedHeading } from "./Section";
import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";
import SectionRow from "./SectionRow";

type ContactSectionProps = {
  markdown: string;
  username: string;
  repo: string;
  gitRef: string;
};

export default function ContactSection({
  markdown,
  username,
  repo,
  gitRef,
}: ContactSectionProps) {
  return (
    <Section className="px-6">
      <SectionRow
        left={<TiltedHeading side="left">Contact Info</TiltedHeading>}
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
