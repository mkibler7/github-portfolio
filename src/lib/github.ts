import type { Repo } from './types';

const base = "https://api.github.com";
const token = process.env.GITHUB_TOKEN;
const headers: Record<string, string> = { 
    Accept: 'application/vnd.github+json',
    // 'User-Agent': "mkibler-portfolio (Next.js)", // Github likes a UA header
};
const next = { revalidate: 60 };
if (token) headers.Authorization = `Bearer ${token}`;

export async function getRepo(username: string, repo: string) {
    const url = `${base}/repos/${encodeURIComponent(username)}/${encodeURIComponent(repo)}`;

    console.log("[getRepo] token?", Boolean(token), " url:", url);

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

    // const json = await res.json();
    // console.log('[getRepo] OK', { name: json?.name, private: json?.private, updated_at:json?.updated_at});
    return await res.json();;
}

export async function listPublicRepos(username: string): Promise<Repo[]> {
    const url = new URL(`${base}/users/${username}/repos`);
    url.searchParams.set('sort', 'updated');
    url.searchParams.set('per_page', '30');

    const res = await fetch(url, {
        // next enables Incremental Static Regeneration(the page is statically served and re-fetched at most once per minute in background)
        next,                               
        headers
    });

    if (!res.ok) {
        throw new Error(`Github error ${res.status}`);
    } 
    return res.json();                       // array of repo objects
}