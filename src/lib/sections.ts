/**
 * splitReadme: fixed-format README slicer
 *
 * Expected README structure:
 *  (intro text)
 *  ## Features
 *  ...
 *  ## What I Learned
 *  ...
 *  ## Tech Stack
 *  ...
 */
export type ReadmeSections = {
  description: string;
  features: string | null;
  learned: string | null;
  tech: string | null;
  howToRun: string | null;
  contact: string | null;
};

/**
 * stripLeadingH2
 * --------------
 * If the markdown begins with a second-level heading (e.g. "## Features"),
 * remove that heading line (and a single trailing blank line), returning
 * the remaining markdown content unchanged.
 */
export function stripLeadingH2(markdown: string): string {
  const lines = markdown.split(/\r?\n/);
  if (!lines.length) return markdown;

  // Match "## Title" and allow leading spaces
  const h2 = /^\s*##\s+/;

  if (h2.test(lines[0])) {
    // Drop the first line (the H2). Also drop one following blank line if present.
    const rest = lines.slice(1);
    if (rest[0]?.trim() === "") rest.shift();
    return rest.join("\n");
  }

  return markdown;
}

/**
 * Splits the markdown content into consistent sections.
 * Assumes README.md format always uses "##" headings
 * with the specific section names: Features, What I Learned, Tech Stack.
 */
export function splitReadme(markdown: string): ReadmeSections {
  // Normalize all newline types (\r\n, \r) to \n for consistent parsing
  const normalizedMarkdown = markdown.replace(/\r/g, "");

  // Use regex to split the README by level-2 headings ("## ...")
  // sections[0] will be everything before the first heading (description section)
  const sections = normalizedMarkdown.split(/^##\s+/m);

  // The description is everything before the first "##"
  const description = sections[0]?.trim() ?? "";

  // Initialize default section values
  let features: string | null = null;
  let learned: string | null = null;
  let tech: string | null = null;
  let howToRun: string | null = null;
  let contact: string | null = null;

  // Loop through each "##" block and store the matching section content
  for (let i = 1; i < sections.length; i++) {
    const section = sections[i];

    // The first line (before newline) is the section title
    const newlineIndex = section.indexOf("\n");
    const sectionTitle = section.slice(0, newlineIndex).trim().toLowerCase();
    const sectionBody = section.slice(newlineIndex + 1).trim();

    // Match exact section titles you’re using in your personal format
    if (sectionTitle === "features") {
      features = sectionBody;
    } else if (sectionTitle === "what i learned") {
      learned = sectionBody;
    } else if (sectionTitle === "tech stack") {
      tech = sectionBody;
    } else if (sectionTitle === "how to run") {
      howToRun = sectionBody;
    } else if (sectionTitle === "contact info") {
      contact = sectionBody;
    }
  }

  return {
    description,
    features,
    learned,
    tech,
    howToRun,
    contact,
  };
}

/**
 * Extracts the title (# Heading) and description text from the start of a README.
 */
export function extractDescriptionSection(markdown: string) {
  const lines = markdown.split("\n");

  let title = "";
  let descriptionLines: string[] = [];

  // Find the first H1 line (# ...)
  let foundTitle = false;
  for (const line of lines) {
    if (line.startsWith("# ")) {
      title = line.replace(/^# /, "").trim();
      foundTitle = true;
      continue;
    }
    if (foundTitle) {
      if (line.startsWith("## ")) break; // stop at next section
      descriptionLines.push(line);
    }
  }

  return {
    title,
    description: descriptionLines.join("\n").trim(),
  };
}
