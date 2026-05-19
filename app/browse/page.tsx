import Link from "next/link";
import type { Metadata } from "next";

import { EmptyState, GameGridCard, PageShell, SectionHeading } from "@/components/gamepulse-ui";
import { getBrowseData } from "@/lib/gamepulse";
import { getSingle } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Browse Games",
  description: "Discover board games sorted by GamePulse score, trending buzz, newest releases, or review volume. Filter by category, player count, and complexity.",
  openGraph: { title: "Browse Games — GamePulse", description: "Find your next great board game." },
};

function buildBrowseHref({
  query,
  category,
  players,
  complexity,
  sort,
  page,
}: {
  query: string;
  category: string;
  players: string;
  complexity: string;
  sort: string;
  page: number;
}) {
  const params = new URLSearchParams();
  if (query) params.set("query", query);
  if (category !== "all") params.set("category", category);
  if (players !== "all") params.set("players", players);
  if (complexity !== "all") params.set("complexity", complexity);
  if (sort !== "score") params.set("sort", sort);
  if (page > 1) params.set("page", String(page));

  const queryString = params.toString();
  return queryString ? `/browse?${queryString}` : "/browse";
}

function activeBrowseFilters({
  query,
  category,
  players,
  complexity,
  sort,
}: {
  query: string;
  category: string;
  players: string;
  complexity: string;
  sort: string;
}) {
  const filters: Array<{ label: string; value: string }> = [];

  if (query) filters.push({ label: "Query", value: `“${query}”` });
  if (category !== "all") filters.push({ label: "Category", value: category });
  if (players !== "all") filters.push({ label: "Players", value: players });
  if (complexity !== "all") {
    filters.push({
      label: "Complexity",
      value: complexity[0]?.toUpperCase() ? complexity[0].toUpperCase() + complexity.slice(1) : complexity,
    });
  }
  if (sort !== "score") {
    filters.push({
      label: "Sort",
      value: sort === "trending"
        ? "Trending"
        : sort === "newest"
          ? "Newest"
          : "Most reviewed",
    });
  }

  return filters;
}

export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = getSingle(params.query) ?? "";
  const category = getSingle(params.category) ?? "all";
  const players = getSingle(params.players) ?? "all";
  const complexity = getSingle(params.complexity) ?? "all";
  const sort = getSingle(params.sort) ?? "score";
  const rawPage = Number.parseInt(getSingle(params.page) ?? "1", 10);
  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;
  const activeFilters = activeBrowseFilters({ query, category, players, complexity, sort });
  const { games, categories, awards, autocomplete, pagination } = await getBrowseData({ query, category, players, complexity, sort, page });

  return (
    <PageShell>
      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-900/15 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-rose-300">Browse & discover</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Find your next great board game in a single scan.</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">Sort by GamePulse score, rising buzz, newest releases, or review volume. Filter by category, player count, and weight — then jump straight into full score breakdowns.</p>
        </div>

        <div className="rounded-[2.5rem] border border-slate-200 bg-white p-6 shadow-sm">
          <SectionHeading eyebrow="Filters" title="Tune discovery to your table" />
          <form aria-label="Filter games" method="get" className="mt-6 grid gap-4 sm:grid-cols-2">
            <input name="query" defaultValue={query} placeholder="Search titles, mechanics, categories" className="rounded-2xl border border-slate-300 px-4 py-3 focus:border-rose-300 sm:col-span-2" aria-label="Search titles, mechanics, categories" />
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Category</span>
              <select name="category" defaultValue={category} className="rounded-2xl border border-slate-300 px-4 py-3 focus:border-rose-300">
                <option value="all">All categories</option>
                {categories.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Player count</span>
              <select name="players" defaultValue={players} className="rounded-2xl border border-slate-300 px-4 py-3 focus:border-rose-300">
                <option value="all">All player counts</option>
                <option value="1-2">1-2 players</option>
                <option value="3-4">3-4 players</option>
                <option value="5+">5+ players</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Complexity</span>
              <select name="complexity" defaultValue={complexity} className="rounded-2xl border border-slate-300 px-4 py-3 focus:border-rose-300">
                <option value="all">Any complexity</option>
                <option value="light">Light</option>
                <option value="medium">Medium</option>
                <option value="heavy">Heavy</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Sort by</span>
              <select name="sort" defaultValue={sort} className="rounded-2xl border border-slate-300 px-4 py-3 focus:border-rose-300">
                <option value="score">GamePulse Score</option>
                <option value="trending">Trending</option>
                <option value="newest">Newest</option>
                <option value="most-reviewed">Most reviewed</option>
              </select>
            </label>
            <button type="submit" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white sm:col-span-2">Apply filters</button>
          </form>
          {autocomplete.length ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {autocomplete.map((item) => (
                <Link key={item.slug} href={`/games/${item.slug}`} className="rounded-full bg-rose-50 px-4 py-2 text-sm text-rose-700">{item.title}</Link>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Results"
            title={`${pagination.totalResults} ${pagination.totalResults === 1 ? "game" : "games"} in the pulse`}
            description={`Showing ${games.length} result${games.length === 1 ? "" : "s"} on page ${pagination.page} of ${pagination.totalPages}.`}
            action={activeFilters.length ? <Link href="/browse" className="inline-flex items-center rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">Clear all filters</Link> : null}
          />
          {activeFilters.length ? (
            <div className="flex flex-wrap gap-2 rounded-[1.5rem] border border-slate-200 bg-white p-4 shadow-sm">
              {activeFilters.map((filter) => (
                <span key={`${filter.label}-${filter.value}`} className="rounded-full bg-rose-50 px-4 py-2 text-sm font-medium text-rose-700">
                  {filter.label}: {filter.value}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">No extra filters applied — you&apos;re seeing the full discovery catalog.</p>
          )}
          {games.length ? (
            <>
              <div className="grid gap-6 md:grid-cols-2">
                {games.map((game) => (
                  <GameGridCard key={game.slug} game={game} spotlight={`${game.consensus} · ${game.communityReviewCount} community reviews`} />
                ))}
              </div>
              {pagination.totalPages > 1 ? (
                <nav aria-label="Browse pagination" className="flex flex-col gap-3 rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-slate-600">Page {pagination.page} of {pagination.totalPages}</p>
                  <div className="flex gap-3">
                    {pagination.hasPreviousPage ? (
                      <Link href={buildBrowseHref({ query, category, players, complexity, sort, page: pagination.page - 1 })} className="inline-flex items-center justify-center rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">
                        Previous
                      </Link>
                    ) : (
                      <span aria-disabled="true" className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-400">
                        Previous
                      </span>
                    )}
                    {pagination.hasNextPage ? (
                      <Link href={buildBrowseHref({ query, category, players, complexity, sort, page: pagination.page + 1 })} className="inline-flex items-center justify-center rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
                        Next page
                      </Link>
                    ) : (
                      <span aria-disabled="true" className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-400">
                        Next page
                      </span>
                    )}
                  </div>
                </nav>
              ) : null}
            </>
          ) : (
            <div className="space-y-4">
              <EmptyState title="No games match those filters yet" copy={activeFilters.length ? "Try clearing one or more active filters, or jump directly to a suggested title to get back to the pulse." : "Try broadening the category or complexity filters, or jump directly to a title from the autocomplete list."} />
              {activeFilters.length ? (
                <Link href="/browse" className="inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white">
                  Reset all filters
                </Link>
              ) : null}
            </div>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-[2.5rem] border border-slate-200 bg-white p-6 shadow-sm">
            <SectionHeading eyebrow="Awards tracker" title="Signals worth watching" />
            <div className="mt-6 space-y-3">
              {awards.slice(0, 8).map((award) => (
                <Link key={`${award.award_name}-${award.slug}`} href={`/games/${award.slug}`} className="block rounded-[1.5rem] border border-slate-100 bg-slate-50 px-4 py-4">
                  <p className="font-semibold text-slate-950">{award.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{award.award_name} · {award.result} · {award.award_year}</p>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </PageShell>
  );
}
