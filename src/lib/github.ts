import type { Repo } from "./types";

const base = "https://api.github.com";
const token = process.env.GITHUB_TOKEN;
const headers: Record<string, string> = {
  Accept: "application/vnd.github+json",
  // 'User-Agent': "mkibler-portfolio (Next.js)", // Github likes a UA header
};
const next = { revalidate: 60 };
if (token) headers.Authorization = `Bearer ${token}`;

/*  Return a specific repo from a github profile
    Params: - GitHub username:          string, 
            - Specific title of repo:   string
*/
export async function getRepo(
  username: string,
  repo: string
): Promise<Repo | null> {
  const url = `${base}/repos/${encodeURIComponent(
    username
  )}/${encodeURIComponent(repo)}`;

  // console.log("[getRepo] token?", Boolean(token), " url:", url);

  const res = await fetch(url, { headers, next });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error("[getRepo] FAILED", {
      status: res.status,
      url,
      body: text.slice(0, 300),
    });
    return null;
  }

  return (await res.json()) as Promise<Repo>;
}

/*  Return all repos from a github profile
    Params: - GitHub username:          string 
*/
export async function listPublicRepos(username: string): Promise<Repo[]> {
  const url = new URL(`${base}/users/${username}/repos`);
  url.searchParams.set("sort", "updated");
  url.searchParams.set("per_page", "30");
  const res = await fetch(url, {
    // next enables Incremental Static Regeneration(the page is statically served and re-fetched at most once per minute in background)
    next,
    headers,
  });
  if (!res.ok) {
    throw new Error(`Github error ${res.status}`);
  }
  return res.json(); // array of repo objects
}

/*  Return the README.md of a given repo as raw markdown text
    Params: - GitHub username:          string
            - Specific title of repo:   string
            - Optional reference:       string
*/
export async function getReadme(username: string, repo: string, ref?: string) {
  const url = ref
    ? `${base}/repos/${encodeURIComponent(username)}/${encodeURIComponent(
        repo
      )}/readme?ref=${encodeURIComponent(ref)}`
    : `${base}/repos/${encodeURIComponent(username)}/${encodeURIComponent(
        repo
      )}/readme`;

  const res = await fetch(url, {
    headers: {
      ...headers,
      Accept: "application/vnd.github.raw", // Gives us plain markdown
    },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error("[getReadme] FAILED", res.status, url, text.slice(0, 200));
    return null;
  }

  return res.text();
}

/**
 * Resolve relative URLs in README (images/links) to absolute raw URLs
 * */
export function resolveRepoUrl(
  maybeRelative: string,
  ctx: { username: string; repo: string; ref: string }
) {
  try {
    const url = new URL(maybeRelative);
    return url.toString();
  } catch {
    // not absolute
    console.error("[resolveRepoUrl] FAILED: URL not absolute.");
  }

  if (maybeRelative.startsWith("#")) return maybeRelative;
  const path = maybeRelative.replace(/^\.\//, "");
  return `https://raw.githubusercontent.com/${ctx.username}/${ctx.repo}/${ctx.ref}/${path}`;
}
