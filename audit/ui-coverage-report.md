# GamePulse UX Coverage Audit — Pass 3

## Summary

Fresh third-pass UX audit of the current `gamepulse` codebase after reviewing the file tree (`find . -type f`), `package.json`, the App Router surfaces in `app/**/*`, shared UI in `components/**/*`, and runtime/query-state logic in `lib/**/*`.

- **Current route inventory:** `/`, `/browse`, `/games/[slug]`, `/critics`, `/critics/[slug]`, `/feed`, `/me`, `/newsletter/manage`, plus shared recovery/SEO surfaces in `app/error.tsx`, `app/global-error.tsx`, `app/not-found.tsx`, `app/loading.tsx`, `app/robots.ts`, `app/sitemap.ts`, and `app/api/health/route.ts`.
- **Shared UI shell:** navigation, search, cards, forms, toasts, charts, and loading states are centralized in `components/primary-navigation.tsx`, `components/search-autocomplete.tsx`, `components/gamepulse-ui.tsx`, `components/action-forms.tsx`, `components/toast.tsx`, and `components/client-widgets.tsx`.
- **Runtime/config switches found:** `NEXT_PUBLIC_BASE_URL` (`app/layout.tsx`, `lib/config.ts`), `NODE_ENV` (`next.config.ts`, `lib/actions.ts`, `lib/db/seed.ts`), `GAMEPULSE_ENABLE_PRODUCTION_RESEED` (`lib/db/connection.ts`), and browser-scoped newsletter cookies/tokens (`lib/newsletter.ts`, `lib/actions.ts`).
- **Audit result:** most discovery, dashboard, critic, and recovery foundations from prior passes are in place, but five actionable UX issues remain in the current codebase: misleading newsletter signup expectations, uncanonical browse category state, inconsistent low-data critic-match messaging on `/me`, retry-only error boundaries, and 404 recovery actions that do not match the routes suggested in the copy.

## Phase 1 — Inventory by Domain

### Platform shell, recovery, and operational surfaces

| Feature | Paths |
| --- | --- |
| Shared layout, metadata, skip link, footer | `app/layout.tsx`, `components/gamepulse-ui.tsx`, `lib/config.ts` |
| Primary navigation + header search | `components/primary-navigation.tsx`, `components/search-autocomplete.tsx`, `app/layout.tsx` |
| Toasts, submit states, form feedback | `components/toast.tsx`, `components/submit-button.tsx`, `components/action-forms.tsx`, `lib/actions.ts` |
| Recovery states (loading, route error, global error, 404) | `app/loading.tsx`, `app/error.tsx`, `app/global-error.tsx`, `app/not-found.tsx` |
| SEO, crawl, health, standalone build/runtime headers | `app/robots.ts`, `app/sitemap.ts`, `app/api/health/route.ts`, `next.config.ts`, `package.json` |

### Discovery and homepage

| Feature | Paths |
| --- | --- |
| Hero, editorial rails, newsletter entry | `app/page.tsx`, `components/gamepulse-ui.tsx`, `components/action-forms.tsx` |
| Browse filters, chips, pagination, suggested title links | `app/browse/page.tsx`, `lib/queries/games.ts`, `lib/query-params.ts` |
| Global search-to-browse/game jump flow | `components/search-autocomplete.tsx`, `app/browse/page.tsx`, `lib/queries/games.ts` |

### Game detail and community actions

| Feature | Paths |
| --- | --- |
| Game hero, scorecards, facts, awards, pricing | `app/games/[slug]/page.tsx`, `lib/queries/games.ts`, `lib/queries/parsers.ts` |
| Watchlist/wishlist actions | `components/action-forms.tsx`, `lib/actions.ts`, `lib/config.ts` |
| Critic breakdown + source links | `app/games/[slug]/page.tsx`, `lib/queries/games.ts` |
| Community review compose/edit flow | `components/action-forms.tsx`, `lib/actions.ts`, `lib/config.ts` |

### Critics and personalization

| Feature | Paths |
| --- | --- |
| Critics directory + taste charts | `app/critics/page.tsx`, `components/client-widgets.tsx`, `lib/queries/critics.ts` |
| Critic profile, follow state, review history | `app/critics/[slug]/page.tsx`, `components/action-forms.tsx`, `lib/actions.ts`, `lib/queries/critics.ts` |
| Personalized dashboard, shelves, picks, recent ratings | `app/me/page.tsx`, `lib/queries/dashboard.ts`, `lib/queries/user.ts` |
| Taste matching + consensus/scoring logic | `lib/queries/user.ts`, `lib/scoring.ts`, `lib/taste.ts` |

### Feed, newsletter, and local persistence

| Feature | Paths |
| --- | --- |
| Personalized feed + filter chips | `app/feed/page.tsx`, `lib/queries/feed.ts`, `lib/query-params.ts` |
| Newsletter signup + self-serve manage flow | `app/page.tsx`, `app/newsletter/manage/page.tsx`, `components/action-forms.tsx`, `lib/actions.ts`, `lib/newsletter.ts` |
| SQLite-backed local persistence + reseed guardrails | `lib/db/connection.ts`, `lib/db/schema.ts`, `lib/db/seed.ts`, `README.md` |

## Phase 2 — Coverage Table

| # | Feature | Domain | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | Shared layout, metadata, skip link, footer | Platform shell | [COVERED] | `app/layout.tsx` provides a coherent frame with navigation, footer, and metadata wiring. |
| 2 | Primary navigation | Platform shell | [COVERED] | `components/primary-navigation.tsx` handles desktop and mobile route awareness. |
| 3 | Header search autocomplete | Platform shell | [COVERED] | `components/search-autocomplete.tsx` supports keyboard suggestions and browse fallbacks. |
| 4 | Toasts + pending states | Platform shell | [COVERED] | `components/toast.tsx` and `components/submit-button.tsx` provide visible mutation feedback. |
| 5 | Loading, error, and global recovery surfaces | Platform shell | [PARTIAL] | Recovery exists, but `app/error.tsx` and `app/global-error.tsx` only offer retry, not alternate escape routes. |
| 6 | 404 recovery surface | Platform shell | [PARTIAL] | `app/not-found.tsx` suggests browse/critics/feed recovery but only exposes browse/home buttons. |
| 7 | SEO + health + runtime headers | Platform shell | [HIDDEN] | Operational-only surfaces are present in `app/robots.ts`, `app/sitemap.ts`, `app/api/health/route.ts`, and `next.config.ts`. |
| 8 | Homepage hero + editorial rails | Discovery | [COVERED] | `app/page.tsx` still gives strong discovery, review, awards, and newsletter entry points. |
| 9 | Newsletter signup entry | Discovery | [PARTIAL] | The UI describes a weekly digest while the mutation only saves a local demo signup in SQLite/browser state. |
| 10 | Browse filters, chips, and pagination | Discovery | [PARTIAL] | `players`, `complexity`, and `sort` are normalized, but `category` still accepts case-mismatched/invalid values that can desync the form and chips from canonical options. |
| 11 | Game detail hero, scorecards, and shelf actions | Game detail | [COVERED] | `app/games/[slug]/page.tsx` covers the key score, shelf, and review actions well. |
| 12 | Critic breakdown + community reviews | Game detail | [COVERED] | Review source links, excerpts, and community reviews are clearly exposed. |
| 13 | Critics directory | Critics & personalization | [COVERED] | `app/critics/page.tsx` surfaces ranked critics, taste charts, and profile links. |
| 14 | Critic profile follow flow | Critics & personalization | [COVERED] | `app/critics/[slug]/page.tsx` cleanly combines follow state, match summary, and review history. |
| 15 | Personalized dashboard hero + shelves + picks | Critics & personalization | [PARTIAL] | `/me` still shows a numeric “Top critic match” card even when the same page says 10+ ratings are required to unlock full taste matching. |
| 16 | Feed filters + personalized stream | Feed/newsletter | [COVERED] | `app/feed/page.tsx` correctly normalizes filter state after the prior pass. |
| 17 | Newsletter manage flow | Feed/newsletter | [COVERED] | Browser verification, remembered email, and local-token guidance are now aligned in `app/newsletter/manage/page.tsx` and `lib/actions.ts`. |
| 18 | Local persistence + reseed guardrails | Feed/newsletter | [HIDDEN] | `lib/db/connection.ts` and `lib/newsletter.ts` contain the non-visual safety logic. |

## Phase 3 — Quality Severities

| Feature # | Feature | Severity | UX finding | Evidence |
| --- | --- | --- | --- | --- |
| 9 | Newsletter signup entry | [MAJOR] | The signup flow still behaves like a local demo (`newsletter_email` + `newsletter_manage_token` cookies, SQLite rows), but the primary success copy and homepage language imply a real inbox send, which overpromises the outcome. | `app/page.tsx`, `lib/actions.ts`, `app/newsletter/manage/page.tsx`, `lib/newsletter.ts` |
| 10 | Browse filters, chips, and pagination | [MAJOR] | Category query params are not canonicalized against the real category list, so `/browse?category=strategy` can filter the SQL while leaving the select/chip state out of sync with the actual option set. | `app/browse/page.tsx`, `lib/query-params.ts`, `lib/queries/games.ts` |
| 15 | Personalized dashboard hero + shelves + picks | [MAJOR] | `/me` shows a concrete “Top critic match” percentage even when the page copy says the user must rate 10+ games to unlock full taste matching, creating a low-data confidence mismatch. | `app/me/page.tsx`, `lib/queries/user.ts`, `lib/queries/dashboard.ts` |
| 5 | Loading, error, and global recovery surfaces | [MINOR] | Both error boundaries strand the user in a retry-only loop with no direct path back to browse or home if the underlying crash persists. | `app/error.tsx`, `app/global-error.tsx` |
| 6 | 404 recovery surface | [MINOR] | The shared 404 copy recommends the critics directory and personalized feed, but the actions only offer browse + home, so the recovery CTA set does not match the guidance. | `app/not-found.tsx` |

## Phase 4 — Remediations with Effort

| Remediation | Target feature | Effort | Plan | Files |
| --- | --- | --- | --- | --- |
| Honest local newsletter feedback | #9 | [XS] | Rewrite the signup success feedback and nearby helper copy so the homepage accurately describes a local demo signup rather than a guaranteed inbox delivery. | `app/page.tsx`, `lib/actions.ts` |
| Canonical browse category normalization | #10 | [S] | Normalize `category` against the real browse category list and reuse the canonical value for the query, selected option, chips, and pagination links. | `lib/query-params.ts`, `lib/query-params.test.ts`, `lib/queries/games.ts`, `app/browse/page.tsx` |
| Low-data match-state guidance on `/me` | #15 | [XS] | Replace the misleading hero stat/copy with an unlock-progress state until the user has enough ratings for full correlation-backed critic matching. | `app/me/page.tsx` |
| Error-boundary escape hatches | #5 | [XS] | Add direct navigation links next to retry so route/global crashes still offer a clear way back into the product. | `app/error.tsx`, `app/global-error.tsx` |
| 404 CTA alignment | #6 | [XS] | Make the shared 404 actions match the routes referenced in the body copy. | `app/not-found.tsx` |

## Phase 5 — Stack Rank + Quick Wins

### Quick Wins — Top 5

| Rank | Remediation | Severity | Effort | Why it moved up |
| --- | --- | --- | --- | --- |
| 1 | Canonical browse category normalization | [MAJOR] | [S] | Browse is a core discovery path, and this is the only remaining query-state desync in the current filter stack. |
| 2 | Honest local newsletter feedback | [MAJOR] | [XS] | Prevents a trust-breaking promise mismatch on the homepage’s highest-visibility form. |
| 3 | Low-data match-state guidance on `/me` | [MAJOR] | [XS] | Removes contradictory confidence signals from the personalized dashboard. |
| 4 | Error-boundary escape hatches | [MINOR] | [XS] | Gives users a recovery path when retry cannot self-heal a crash. |
| 5 | 404 CTA alignment | [MINOR] | [XS] | Tiny copy/action fix that makes the missing-route experience more coherent. |

### Full Stack Rank

| Rank | Remediation | Severity | Effort |
| --- | --- | --- | --- |
| 1 | Canonical browse category normalization | [MAJOR] | [S] |
| 2 | Honest local newsletter feedback | [MAJOR] | [XS] |
| 3 | Low-data match-state guidance on `/me` | [MAJOR] | [XS] |
| 4 | Error-boundary escape hatches | [MINOR] | [XS] |
| 5 | 404 CTA alignment | [MINOR] | [XS] |

## Implementation Status

| Remediation | Status | Files |
| --- | --- | --- |
| Honest local newsletter feedback | ✅ Implemented | `app/page.tsx`, `lib/actions.ts` |
| Canonical browse category normalization | ✅ Implemented | `lib/query-params.ts`, `lib/query-params.test.ts`, `lib/queries/games.ts`, `app/browse/page.tsx` |
| Low-data match-state guidance on `/me` | ✅ Implemented | `app/me/page.tsx` |
| Error-boundary escape hatches | ✅ Implemented | `app/error.tsx`, `app/global-error.tsx` |
| 404 CTA alignment | ✅ Implemented | `app/not-found.tsx` |
