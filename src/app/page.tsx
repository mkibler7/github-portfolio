import { listPublicRepos } from "@/lib/github";
import type { Repo } from "@/lib/types";
import { formatDatePretty } from "@/lib/format";
import Link from 'next/link';

export default async function HomePage() {
  const username = process.env.GITHUB_USERNAME!;
  const repos = await listPublicRepos(username);

  // Hide forks/archived for now
  const visible = repos.filter(r => !r.fork && !r.archived);

  // // TEMP: log onto server so you can inspect the JSON shape in the terminal
  // console.log('Fetched repos:', repos.slice(0, 2)); // peek at 2 items/repos

  // console.log("ENV username:", process.env.GITHUB_USERNAME);

  return (
    <main className="px-6 py-8 bg-teal-200">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">My GitHub Projects</h1>
        <p className="text-sm text-gray-500">
          Showing {visible.length} repos for <span className="font-medium">{username}</span>.
        </p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((r) => (
          <li key={r.id} className="rounded-2xl border bg-teal-100 p-4 shadow-sm hover:shadow-md transition">
            {/* We’ll turn this into a real Link in Step 4 */}
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-semibold">
                <Link href={`/${encodeURIComponent(r.name)}`} className='hover:underline'>
                  {r.name}
                </Link>
              </h3>
              <p className="text-sm text-gray-600 line-clamp-3">
                {r.description ?? "No description provided."}
              </p>
              <div className="mt-2 flex items-center gap-3 text-xs text-gray-500">
                <span>Updated {formatDatePretty(r.updated_at)}</span>
              </div>
              <div className="mt-3">
                <a
                  href={r.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block rounded-lg border px-3 py-1 text-sm hover:bg-gray-50"
                >
                  View on GitHub
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}