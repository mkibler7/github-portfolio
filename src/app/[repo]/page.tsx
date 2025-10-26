import { getRepo } from '@/lib/github';
import { notFound } from 'next/navigation';
import { formatDatePretty } from "@/lib/format";

// import { listPublicRepos } from '@/lib/github';

// type Params = { params: { repo: string } };

export const dynamic = "force-dynamic"; // ensures per-request rendering

export default async function RepoPage({ params, }: { params: Promise<{ repo: string }>; }) {
    const { repo } = await params;
    const username = process.env.GITHUB_USERNAME!;
    const slug = decodeURIComponent(repo);

    if (!slug || !username) {
        // Missing route param - show 404
        notFound();
    }

    const data = await getRepo(username, slug);
    if (!data) {
        return (
            <main className="p-6 text-sm text-red-600">
                Couldn’t load repo. You may have hit the GitHub API rate limit.
                Add a GITHUB_TOKEN in .env.local and restart.
            </main>
        );
    }

    return (
        <main className='p-6'>
            <h1 className='text-3x1 font-bold mb-2'>{data.name}</h1>
            <p className='text-gray-600 mb-4'>
                {data.description ?? 'No description provided'}
            </p>
            <div className='text-sm text-gray-500 mb-6'>
                <span>Updated {formatDatePretty(data.updated_at)}</span>
                <span className='mx-2'>•</span>
                <a className='underline' href={data.html_url} target='_blank' rel='noreferrer'>
                    View on GitHub
                </a>
            </div>

            <p className='text-gray-700'>
                (README coming next. For now this proves dynamic routing works.)
            </p>
        </main>
    );
}