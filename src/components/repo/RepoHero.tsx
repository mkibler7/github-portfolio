/**
 * Project title, description, and last-updated meta.
 */

type RepoHeroProps = {
  name: string;
  description: string | null;
  updatedAtISO: string;
};

export function RepoHero({ name, description, updatedAtISO }: RepoHeroProps) {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-10">
      <h1 className="text-4xl font-extrabold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-3xl text-zinc-600">
        {description ?? "No description provided."}
      </p>
      <div className="mt-3 text-sm text-zinc-500">Updated {updatedAtISO}</div>
    </section>
  );
}
