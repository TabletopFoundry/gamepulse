function getSingle(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export const BROWSE_PLAYER_OPTIONS = ["all", "1-2", "3-4", "5+"] as const;
export const BROWSE_COMPLEXITY_OPTIONS = ["all", "light", "medium", "heavy"] as const;
export const BROWSE_SORT_OPTIONS = ["score", "trending", "newest", "most-reviewed"] as const;
export const FEED_FILTER_OPTIONS = ["all", "review", "news", "deals", "video"] as const;

export type BrowsePlayerOption = (typeof BROWSE_PLAYER_OPTIONS)[number];
export type BrowseComplexityOption = (typeof BROWSE_COMPLEXITY_OPTIONS)[number];
export type BrowseSortOption = (typeof BROWSE_SORT_OPTIONS)[number];
export type FeedFilterOption = (typeof FEED_FILTER_OPTIONS)[number];

function normalizeOption<T extends readonly string[]>(value: string | undefined, options: T, fallback: T[number]): T[number] {
  const normalized = value?.trim().toLowerCase();
  return options.includes(normalized as T[number]) ? (normalized as T[number]) : fallback;
}

function normalizeBrowseCategory(value: string | undefined, availableCategories?: readonly string[]) {
  const normalized = value?.trim() ?? "";
  if (!normalized) return "all";
  if (normalized.toLowerCase() === "all") return "all";
  if (!availableCategories?.length) return normalized;

  const match = availableCategories.find((category) => category.toLowerCase() === normalized.toLowerCase());
  return match ?? "all";
}

function normalizePage(value: number | undefined) {
  return Number.isInteger(value) && (value ?? 0) > 0 ? (value as number) : 1;
}

export function normalizeBrowseFilters(filters: {
  query?: string;
  category?: string;
  players?: string;
  complexity?: string;
  sort?: string;
  page?: number;
}, availableCategories?: readonly string[]) {
  const query = (filters.query ?? "").trim();

  return {
    query,
    category: normalizeBrowseCategory(filters.category, availableCategories),
    players: normalizeOption(filters.players, BROWSE_PLAYER_OPTIONS, "all"),
    complexity: normalizeOption(filters.complexity, BROWSE_COMPLEXITY_OPTIONS, "all"),
    sort: normalizeOption(filters.sort, BROWSE_SORT_OPTIONS, "score"),
    page: normalizePage(filters.page),
  };
}

export function normalizeBrowseSearchParams(
  searchParams: Record<string, string | string[] | undefined>,
  availableCategories?: readonly string[],
) {
  const rawPage = Number.parseInt(getSingle(searchParams.page) ?? "1", 10);

  return normalizeBrowseFilters({
    query: getSingle(searchParams.query),
    category: getSingle(searchParams.category),
    players: getSingle(searchParams.players),
    complexity: getSingle(searchParams.complexity),
    sort: getSingle(searchParams.sort),
    page: rawPage,
  }, availableCategories);
}

export function normalizeFeedFilter(value: string | undefined): FeedFilterOption {
  return normalizeOption(value, FEED_FILTER_OPTIONS, "all");
}

export function normalizeFeedSearchParam(value: string | string[] | undefined) {
  return normalizeFeedFilter(getSingle(value));
}
