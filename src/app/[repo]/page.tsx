/**
 * Fetch data → split markdown → compose sections.
 */
import { notFound } from "next/navigation";
import { getRepo, getReadme } from "@/lib/github";
import { formatDatePretty } from "@/lib/format";
import { splitReadme } from "@/lib/sections";

import { Header } from "@/components/repo/Header";
import { RepoHero } from "@/components/repo/RepoHero";
// import { Section } from "@/components/repo/Section";
// import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";
import DescriptionSection from "@/components/repo/DescriptionSection";
import { extractDescriptionSection } from "@/lib/sections";
import FeaturesSection from "@/components/repo/FeaturesSection";
import LearnedSection from "@/components/repo/LearnedSection";
import TechSection from "@/components/repo/TechSection";
import HowToRunSection from "@/components/repo/HowToRunSection";
import ContactSection from "@/components/repo/ContactSection";

export const dynamic = "force-dynamic";

export default async function RepoPage({
  params,
}: {
  params: Promise<{ repo: string }>;
}) {
  // Route params and config
  const { repo: repoParam } = await params;
  const githubUsername = process.env.GITHUB_USERNAME!;
  const repoSlug = decodeURIComponent(repoParam);

  if (!repoSlug || !githubUsername) notFound();

  // Repo metadata
  const repo = await getRepo(githubUsername, repoSlug);
  if (!repo) {
    return (
      <main className="p-6 text-sm text-red-600">
        Couldn’t load repo. You may have hit the GitHub API rate limit.
      </main>
    );
  }

  const branch = repo.default_branch ?? "main";
  const readme = (await getReadme(githubUsername, repoSlug, branch)) ?? "";

  //   Split README.md into sections
  const sections = splitReadme(readme);

  // Extract the intro title + description body from the intro markdown
  const intro = sections.description
    ? extractDescriptionSection(sections.description)
    : null;

  return (
    <main className="min-h-dvh bg-gray-300 text-zinc-900">
      <Header repoHtmlUrl={repo.html_url} />

      {/* <RepoHero
        name={repo.name}
        description={repo.description}
        updatedAtISO={formatDatePretty(repo.updated_at)}
      /> */}

      <div className="flex flex-col items-center">
        {/**/}
        {intro && (
          <DescriptionSection
            title={intro.title}
            description={intro.description}
          />
        )}
        {/**/}

        {/**/}
        {sections.features && (
          <FeaturesSection
            markdown={sections.features}
            username={githubUsername}
            repo={repoSlug}
            gitRef={branch}
          />
        )}
        {/**/}

        {/**/}
        {sections.learned && (
          <LearnedSection
            markdown={sections.learned}
            username={githubUsername}
            repo={repoSlug}
            gitRef={branch}
          />
        )}
        {/**/}

        {/**/}
        {sections.tech && (
          <TechSection
            markdown={sections.tech}
            username={githubUsername}
            repo={repoSlug}
            gitRef={branch}
          />
        )}
        {/**/}

        {/**/}
        {sections.howToRun && (
          <HowToRunSection
            markdown={sections.howToRun}
            username={githubUsername}
            repo={repoSlug}
            gitRef={branch}
          />
        )}
        {/**/}

        {/**/}
        {sections.contact && (
          <ContactSection
            markdown={sections.contact}
            username={githubUsername}
            repo={repoSlug}
            gitRef={branch}
          />
        )}
        {/**/}
      </div>
    </main>
  );
}
