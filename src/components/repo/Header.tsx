/**
 * Sticky page header with personal branding and a placeholder menu.
 * The “View on GitHub” link points to the active repository.
 */

export function Header({ repoHtmlUrl }: { repoHtmlUrl: string }) {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-zinc-200">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <div className="font-black tracking-wide">Kibler</div>
        <div className="flex items-center gap-3">
          {/* TODO: replace placeholder with real routing dropdown */}
          <button
            className="rounded-md border px-3 py-1 text-sm hover:bg-zinc-50"
            aria-label="Open menu"
          >
            Menu ▾
          </button>
          <a
            href={repoHtmlUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm underline decoration-dotted underline-offset-4"
          >
            View on GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
