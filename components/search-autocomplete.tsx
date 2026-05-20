"use client";

import { useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function SearchAutocomplete({
  options,
  placeholder = "Search games, mechanics, or categories",
}: {
  options: Array<{ slug: string; title: string }>;
  placeholder?: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const panelId = useId();
  const listboxId = useId();
  const trimmedQuery = query.trim();

  const suggestions = useMemo(() => {
    if (!trimmedQuery) return options.slice(0, 5);
    return options
      .filter((option) => option.title.toLowerCase().includes(trimmedQuery.toLowerCase()))
      .slice(0, 6);
  }, [options, trimmedQuery]);

  const closePanel = () => {
    setIsFocused(false);
    setHighlightedIndex(-1);
  };

  const navigateTo = (href: string) => {
    router.push(href);
    setQuery("");
    closePanel();
  };

  const openBrowseResults = () => {
    navigateTo(trimmedQuery ? `/browse?query=${encodeURIComponent(trimmedQuery)}` : "/browse");
  };

  const goToResult = (slug?: string) => {
    if (slug) {
      navigateTo(`/games/${slug}`);
      return;
    }

    const highlightedSuggestion = highlightedIndex >= 0 ? suggestions[highlightedIndex] : undefined;
    if (highlightedSuggestion) {
      navigateTo(`/games/${highlightedSuggestion.slug}`);
      return;
    }

    if (!trimmedQuery) {
      openBrowseResults();
      return;
    }

    const exactMatch = suggestions.find((option) => option.title.toLowerCase() === trimmedQuery.toLowerCase());
    if (exactMatch) {
      navigateTo(`/games/${exactMatch.slug}`);
      return;
    }

    openBrowseResults();
  };

  const isOpen = isFocused && (suggestions.length > 0 || Boolean(trimmedQuery));
  const activeDescendant = highlightedIndex >= 0 ? `${listboxId}-option-${highlightedIndex}` : undefined;
  const emptyStateId = `${panelId}-empty`;

  return (
    <div className="relative w-full max-w-xl">
      <form
        className="flex items-center gap-3 rounded-full border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-white shadow-lg shadow-black/20 backdrop-blur"
        onSubmit={(event) => {
          event.preventDefault();
          goToResult();
        }}
      >
        <Search className="h-4 w-4 text-rose-300" aria-hidden="true" />
        <input
          value={query}
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls={isOpen && suggestions.length ? listboxId : undefined}
          aria-activedescendant={activeDescendant}
          aria-describedby={isOpen && !suggestions.length && trimmedQuery ? emptyStateId : undefined}
          aria-label="Search games"
          aria-autocomplete="list"
          onFocus={() => setIsFocused(true)}
          onBlur={() => window.setTimeout(closePanel, 120)}
          onChange={(event) => {
            setQuery(event.target.value);
            setHighlightedIndex(-1);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              goToResult();
            } else if (event.key === "ArrowDown") {
              event.preventDefault();
              if (suggestions.length > 0) {
                setHighlightedIndex((prev) => (prev + 1) % suggestions.length);
              }
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              if (suggestions.length > 0) {
                setHighlightedIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
              }
            } else if (event.key === "Escape") {
              closePanel();
            }
          }}
          className="w-full bg-transparent text-sm text-white placeholder:text-slate-400"
          placeholder={placeholder}
        />
        <button type="submit" className="inline-flex shrink-0 items-center rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-400">
          Search
        </button>
      </form>
      {isOpen ? (
        <div
          id={panelId}
          className="absolute inset-x-0 top-[calc(100%+0.75rem)] z-50 rounded-3xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/15"
        >
          {suggestions.length ? (
            <div id={listboxId} role="listbox" aria-label="Search suggestions" className="space-y-1">
              {suggestions.map((option, index) => (
                <button
                  key={option.slug}
                  id={`${listboxId}-option-${index}`}
                  role="option"
                  aria-selected={index === highlightedIndex}
                  type="button"
                  onMouseDown={(event) => {
                    event.preventDefault();
                    goToResult(option.slug);
                  }}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition ${index === highlightedIndex ? "bg-rose-50" : "hover:bg-rose-50"}`}
                >
                  <span className="font-medium text-slate-900">{option.title}</span>
                  <span className="text-xs uppercase tracking-[0.28em] text-slate-400">Game</span>
                </button>
              ))}
            </div>
          ) : (
            <p id={emptyStateId} className="px-4 py-3 text-sm text-slate-600">No direct title matches yet. Search the full browse view instead.</p>
          )}
          <button
            type="button"
            onMouseDown={(event) => {
              event.preventDefault();
              openBrowseResults();
            }}
            className="mt-2 flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm font-semibold text-slate-900 transition hover:border-rose-200 hover:bg-rose-50"
          >
            <span>{trimmedQuery ? `Browse all results for “${trimmedQuery}”` : "Open the full browse catalog"}</span>
            <span className="text-xs uppercase tracking-[0.28em] text-slate-400">Browse</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
