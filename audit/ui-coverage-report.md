# GamePulse UI Coverage Audit

## Summary

Fresh second-pass UX audit of the current `gamepulse` codebase after reviewing the route tree, shared UI, server actions, query-state handling, and runtime/config switches in `package.json`, `app/**/*`, `components/**/*`, `lib/actions.ts`, `lib/queries/*`, `lib/query-params.ts`, `lib/newsletter.ts`, and `app/api/health/route.ts`.

- **Product shape remains broad and coherent** across discovery, game detail, critics, dashboard, feed, and newsletter management (`app/page.tsx`, `app/browse/page.tsx`, `app/games/[slug]/page.tsx`, `app/critics/[slug]/page.tsx`, `app/me/page.tsx`, `app/feed/page.tsx`, `app/newsletter/manage/page.tsx`).
- **Runtime/config switches found:** `NEXT_PUBLIC_BASE_URL` (`app/layout.tsx`, `lib/config.ts`), `NODE_ENV` (`lib/actions.ts`, `lib/db/seed.ts`, `next.config.ts`), `GAMEPULSE_ENABLE_PRODUCTION_RESEED` (`lib/db/connection.ts`), and browser-scoped newsletter manage cookies/tokens (`lib/newsletter.ts`, `lib/actions.ts`).
- **Audit result:** six actionable UX issues were present at audit time: misleading newsletter removal confirmation, browse/feed invalid-param desync, missing recent-ratings empty state, autocomplete combobox wiring, and overly game-specific 404 copy. All six were implemented in this pass.
- **Post-implementation verdict:** after revalidation with `npm test`, `npm run check`, and runtime smoke checks against the built app, no additional actionable UX items were found in the audited surfaces.

## Phase 1 — Feature Inventory

### Platform shell

| Feature | Paths |
| --- | --- |
| Shared app shell, metadata, footer, skip link | `app/layout.tsx`, `components/gamepulse-ui.tsx` |
| Desktop/mobile primary navigation | `components/primary-navigation.tsx`, `app/layout.tsx` |
| Header search autocomplete | `components/search-autocomplete.tsx`, `lib/queries/games.ts` |
| Toast feedback + pending states | `components/toast.tsx`, `components/submit-button.tsx`, `components/action-forms.tsx` |
| Loading / error / not-found recovery | `app/loading.tsx`, `app/error.tsx`, `app/global-error.tsx`, `app/not-found.tsx` |
| SEO + crawl surfaces + health endpoint | `app/robots.ts`, `app/sitemap.ts`, `app/api/health/route.ts` |

### Home and discovery

| Feature | Paths |
| --- | --- |
| Hero, primary CTAs, rising rail, trending grid | `app/page.tsx`, `components/gamepulse-ui.tsx` |
| Latest critic reviews + outbound sources | `app/page.tsx`, `lib/queries/feed.ts` |
| Awards tracker + weekly preview | `app/page.tsx`, `lib/queries/feed.ts`, `lib/queries/games.ts` |
| Browse filters, active filters, pagination | `app/browse/page.tsx`, `lib/queries/games.ts`, `lib/query-params.ts` |
| Search-based discovery fallback | `components/search-autocomplete.tsx`, `app/browse/page.tsx` |

### Game detail and community

| Feature | Paths |
| --- | --- |
| Game hero, scorecards, mechanics, awards, pricing | `app/games/[slug]/page.tsx`, `lib/queries/games.ts` |
| Shelf actions (watchlist / wishlist) | `components/action-forms.tsx`, `lib/actions.ts` |
| Critic breakdown with original-source links | `app/games/[slug]/page.tsx`, `lib/queries/games.ts` |
| Community review compose/edit flow | `components/action-forms.tsx`, `lib/actions.ts`, `lib/queries/games.ts` |
| Similar games + matched critics | `app/games/[slug]/page.tsx`, `lib/scoring.ts`, `lib/queries/user.ts` |

### Critics and personalization

| Feature | Paths |
| --- | --- |
| Critics directory + profile pages | `app/critics/page.tsx`, `app/critics/[slug]/page.tsx`, `lib/queries/critics.ts` |
| Follow / unfollow critic state | `components/action-forms.tsx`, `lib/actions.ts` |
| Taste profile charts + textual summaries | `components/client-widgets.tsx`, `app/critics/page.tsx`, `app/critics/[slug]/page.tsx`, `app/me/page.tsx` |
| Personalized dashboard hero, shelves, picks, ratings | `app/me/page.tsx`, `lib/queries/dashboard.ts`, `lib/queries/user.ts` |

### Feed, newsletter, and operational surfaces

| Feature | Paths |
| --- | --- |
| Personalized content feed + filter chips | `app/feed/page.tsx`, `lib/queries/feed.ts`, `lib/query-params.ts` |
| Release calendar + newsletter preview | `app/feed/page.tsx`, `lib/queries/feed.ts` |
| Newsletter signup + self-serve removal | `components/action-forms.tsx`, `lib/actions.ts`, `app/newsletter/manage/page.tsx` |
| Browser-scoped newsletter token verification | `lib/newsletter.ts`, `lib/actions.ts` |
| Production reseed guard and seeded guest fallback | `lib/db/connection.ts`, `lib/queries/user.ts` |

## Phase 2 — UI Coverage

| # | Feature | Domain | UI Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | Shared shell, footer, metadata, skip link | Platform shell | [COVERED] | `app/layout.tsx` and `components/gamepulse-ui.tsx` provide the shared frame. |
| 2 | Primary navigation | Platform shell | [COVERED] | Route-aware desktop/mobile nav lives in `components/primary-navigation.tsx`. |
| 3 | Header search autocomplete | Platform shell | [PARTIAL] | Discovery worked, but combobox semantics still needed cleanup in `components/search-autocomplete.tsx`. |
| 4 | Toasts and pending-state feedback | Platform shell | [COVERED] | `components/toast.tsx` and `components/submit-button.tsx` provide mutation feedback. |
| 5 | Loading, error, and not-found surfaces | Platform shell | [PARTIAL] | Recovery existed, but `app/not-found.tsx` used game-specific copy for all missing routes. |
| 6 | SEO, sitemap, robots, health endpoint | Platform shell | [HIDDEN] | Operational surfaces only: `app/robots.ts`, `app/sitemap.ts`, `app/api/health/route.ts`. |
| 7 | Homepage discovery hero and editorial rails | Home and discovery | [COVERED] | `app/page.tsx` surfaces hero CTAs, rising, trending, reviews, awards, and newsletter entry. |
| 8 | Browse filters, chips, and pagination | Home and discovery | [PARTIAL] | Invalid enum query params could desync UI labels from actual SQL behavior in `app/browse/page.tsx` and `lib/queries/games.ts`. |
| 9 | Game detail hero, facts, and pricing | Game detail and community | [COVERED] | `app/games/[slug]/page.tsx` covers core score breakdowns and context rails. |
| 10 | Community review compose/edit flow | Game detail and community | [COVERED] | `components/action-forms.tsx` and `lib/actions.ts` expose edit-aware review submission. |
| 11 | Shelf actions | Game detail and community | [COVERED] | Watchlist/wishlist actions are wired through `lib/actions.ts`. |
| 12 | Original-source critic review links | Game detail and community | [COVERED] | Home, game, and critic pages all expose outbound source CTAs. |
| 13 | Critics directory and profiles | Critics and personalization | [COVERED] | `app/critics/page.tsx` and `app/critics/[slug]/page.tsx` cover ranking, profiles, and review history. |
| 14 | Taste-profile charts and summaries | Critics and personalization | [COVERED] | `components/client-widgets.tsx` now pairs charts with textual summaries. |
| 15 | Dashboard hero, shelves, picks | Critics and personalization | [COVERED] | `app/me/page.tsx` already handled most personalized surfaces well. |
| 16 | Recent ratings timeline | Critics and personalization | [PARTIAL] | `app/me/page.tsx` rendered no fallback when the current user had zero ratings. |
| 17 | Feed chips and personalized stream | Feed, newsletter, and operational | [PARTIAL] | Invalid `filter` values fell back to “all” in data but lost clear UI state in `app/feed/page.tsx` / `lib/queries/feed.ts`. |
| 18 | Newsletter signup | Feed, newsletter, and operational | [COVERED] | Signup on `/` was functioning with toasts and cookie/token creation. |
| 19 | Newsletter manage flow | Feed, newsletter, and operational | [PARTIAL] | Browser-token verification failures still returned success messaging in `lib/actions.ts`. |
| 20 | Production reseed/token verification internals | Feed, newsletter, and operational | [HIDDEN] | Guardrails exist in `lib/db/connection.ts` and `lib/newsletter.ts` but are non-visual by design. |

## Phase 3 — UX Quality Assessment

| Feature # | Feature | Audit Status | Severity | UX finding | Evidence |
| --- | --- | --- | --- | --- | --- |
| 19 | Newsletter manage flow | [PARTIAL] | [CRITICAL] | A failed browser-token check still reported success, so users could believe they unsubscribed when nothing was deleted. | `app/newsletter/manage/page.tsx`, `lib/actions.ts`, `components/action-forms.tsx` |
| 8 | Browse filters, chips, and pagination | [PARTIAL] | [MAJOR] | Invalid `sort`, `players`, and `complexity` params could show UI states that did not match the real query behavior. | `app/browse/page.tsx`, `lib/queries/games.ts` |
| 17 | Feed chips and personalized stream | [PARTIAL] | [MAJOR] | Invalid `filter` params silently fell back to all feed items while losing a clear active-filter state in the hero chips. | `app/feed/page.tsx`, `lib/queries/feed.ts` |
| 16 | Recent ratings timeline | [PARTIAL] | [MAJOR] | New or guest users could land on a blank “Recent ratings” section with no recovery or call to action. | `app/me/page.tsx`, `lib/queries/user.ts` |
| 3 | Header search autocomplete | [PARTIAL] | [MINOR] | The combobox popup worked visually, but its `aria-controls` wiring targeted the wrapper instead of the actual suggestion list behavior. | `components/search-autocomplete.tsx` |
| 5 | Loading, error, and not-found surfaces | [PARTIAL] | [MINOR] | The global 404 page framed every miss as a game-specific failure even when critic routes triggered `notFound()`. | `app/not-found.tsx`, `app/critics/[slug]/page.tsx`, `app/games/[slug]/page.tsx` |

No additional user-facing UX defects were found in the audited pages after these six items.

## Phase 4 — Remediation Plan

| Remediation | Target feature | Effort | Plan | Files |
| --- | --- | --- | --- | --- |
| Accurate newsletter verification messaging | #19 | [S] | Require browser-token verification before success, expose the remembered email when available, and replace false-positive confirmations with actionable guidance. | `lib/newsletter.ts`, `lib/actions.ts`, `app/newsletter/manage/page.tsx`, `components/action-forms.tsx` |
| Shared browse-param normalization | #8 | [S] | Normalize browse query params once and reuse the same canonical values for UI chips and SQL branching. | `lib/query-params.ts`, `app/browse/page.tsx`, `lib/queries/games.ts` |
| Feed filter fallback recovery | #17 | [XS] | Canonicalize feed filters before rendering and keep the “All” chip active when invalid URLs fall back to full-feed mode. | `lib/query-params.ts`, `app/feed/page.tsx`, `lib/queries/feed.ts` |
| Recent-ratings empty state | #16 | [XS] | Replace the blank ratings section with an explicit empty state and recovery prompt. | `app/me/page.tsx` |
| Combobox accessibility cleanup | #3 | [XS] | Point the combobox to the actual listbox/empty-state description so assistive tech receives accurate relationships. | `components/search-autocomplete.tsx` |
| Generalized shared 404 copy | #5 | [XS] | Rewrite the shared not-found copy so it works for games, critics, and any other missing route. | `app/not-found.tsx` |

## Phase 5 — Priority Stack Rank

### Quick Wins — Top 5

| Rank | Remediation | Severity | Effort | Why it moved up |
| --- | --- | --- | --- | --- |
| 1 | Accurate newsletter verification messaging | [CRITICAL] | [S] | Prevents false destructive-success feedback in a privacy-sensitive flow. |
| 2 | Shared browse-param normalization | [MAJOR] | [S] | Fixes user-visible filter/query mismatches on a core discovery surface. |
| 3 | Feed filter fallback recovery | [MAJOR] | [XS] | Small code change with immediate clarity benefits for bad URLs and shared links. |
| 4 | Recent-ratings empty state | [MAJOR] | [XS] | Removes a blank dashboard section for low-data users. |
| 5 | Combobox accessibility cleanup | [MINOR] | [XS] | Small accessibility fix in a global navigation surface. |

### Full Stack Rank

| Rank | Remediation | Severity | Effort |
| --- | --- | --- | --- |
| 1 | Accurate newsletter verification messaging | [CRITICAL] | [S] |
| 2 | Shared browse-param normalization | [MAJOR] | [S] |
| 3 | Feed filter fallback recovery | [MAJOR] | [XS] |
| 4 | Recent-ratings empty state | [MAJOR] | [XS] |
| 5 | Combobox accessibility cleanup | [MINOR] | [XS] |
| 6 | Generalized shared 404 copy | [MINOR] | [XS] |

## Implementation Status

### Implemented in this pass

| Remediation | Status | Files |
| --- | --- | --- |
| Accurate newsletter verification messaging | ✅ Implemented | `lib/newsletter.ts`, `lib/actions.ts`, `app/newsletter/manage/page.tsx`, `components/action-forms.tsx` |
| Shared browse-param normalization | ✅ Implemented | `lib/query-params.ts`, `app/browse/page.tsx`, `lib/queries/games.ts` |
| Feed filter fallback recovery | ✅ Implemented | `lib/query-params.ts`, `app/feed/page.tsx`, `lib/queries/feed.ts` |
| Recent-ratings empty state | ✅ Implemented | `app/me/page.tsx` |
| Combobox accessibility cleanup | ✅ Implemented | `components/search-autocomplete.tsx` |
| Generalized shared 404 copy | ✅ Implemented | `app/not-found.tsx` |
| Regression coverage for new normalization/verification helpers | ✅ Implemented | `lib/query-params.test.ts`, `lib/newsletter.test.ts`, `package.json`, `tsconfig.json` |

### Validation

| Check | Result |
| --- | --- |
| `npm test` | ✅ Passed |
| `npm run check` | ✅ Passed |
| Runtime smoke: `/newsletter/manage` | ✅ 200 OK via built standalone app |
| Runtime smoke: `/browse?sort=banana&players=99` | ✅ Invalid params fall back to clean browse state |
| Runtime smoke: `/feed?filter=podcast` | ✅ Feed falls back to the “All” filter state |
| Runtime smoke: `/me` | ✅ Personalized dashboard and ratings section render correctly |

### Final note

No new actionable UX issues remained after implementing and re-verifying the six findings above.
