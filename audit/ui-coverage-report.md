# GamePulse UI Coverage Audit

## Summary
- Scope: audited the App Router surfaces in `app/layout.tsx`, `app/page.tsx`, `app/browse/page.tsx`, `app/feed/page.tsx`, `app/critics/page.tsx`, `app/critics/[slug]/page.tsx`, `app/games/[slug]/page.tsx`, `app/me/page.tsx`, `app/newsletter/manage/page.tsx`, and `app/api/health/route.ts`.
- UI entry points inspected: `components/gamepulse-ui.tsx`, `components/action-forms.tsx`, `components/search-autocomplete.tsx`, `components/client-widgets.tsx`, `components/toast.tsx`, and `components/submit-button.tsx`.
- Runtime/config switches found: `NEXT_PUBLIC_BASE_URL` (`app/layout.tsx`, `lib/config.ts`), `NODE_ENV` (`next.config.ts`, `lib/actions.ts`, `lib/db/seed.ts`), `GAMEPULSE_ENABLE_PRODUCTION_RESEED` (`lib/db/connection.ts`), and the hidden demo-user selector via `community_users.is_current` (`lib/queries/user.ts`).
- Verdict: the core discovery flows are broad and coherent, but six high-leverage UX gaps reduce orientation, search clarity, editorial source trust, community editability, and chart accessibility.

## Phase 1 — Feature Inventory

### Platform shell
1. Shared route shell — sticky header/footer, skip link, toast provider, and shared page container built in `app/layout.tsx` and `components/gamepulse-ui.tsx`.
2. Primary navigation state — desktop and mobile Browse/Feed/Critics/You route links rendered from `app/layout.tsx`.
3. Header search autocomplete — global combobox-driven game search in `components/search-autocomplete.tsx`.
4. Global toast feedback — success/error action feedback via `components/toast.tsx`.
5. Loading, 404, and error recovery — `app/loading.tsx`, `app/error.tsx`, `app/global-error.tsx`, and `app/not-found.tsx`.
6. SEO and crawl surfaces — metadata plus `app/robots.ts` and `app/sitemap.ts`.
7. Health check endpoint — `app/api/health/route.ts` for operational monitoring.

### Home discovery
8. Hero narrative + primary CTAs — homepage hero links to `/browse` and `/feed` in `app/page.tsx`.
9. Rising now spotlight — momentum rail on `/` from `getHomePageData()`.
10. Trending games grid — featured discovery cards on `/`.
11. Latest critic review cards — editorial excerpts and navigation shortcuts on `/`.
12. Awards tracker rail — signal-rich award callouts on `/`.
13. Newsletter signup — email capture and toast feedback on `/`.
14. Weekly email preview — teaser cards for the digest on `/`.

### Browse & discovery
15. Browse filters and active query context — query/category/player/complexity/sort controls on `/browse`.
16. Browse results grid — paged game discovery cards on `/browse`.
17. Browse pagination — previous/next state on `/browse`.
18. Quick title suggestions — inline jump links returned from `getBrowseData()` on `/browse`.

### Game detail & community
19. Game hero and score cards — title, description, consensus, stats, and dual scores on `/games/[slug]`.
20. Personalized score prediction — taste-matched “you’d rate this…” module on `/games/[slug]`.
21. Shelf actions — watchlist/wishlist server actions from `components/action-forms.tsx` on `/games/[slug]`.
22. Critic review surfaces and source attribution — named critics, excerpts, and source metadata across `/`, `/games/[slug]`, and `/critics/[slug]`.
23. Game facts and commerce context — mechanics, awards, and price comparison on `/games/[slug]`.
24. Community review compose/edit flow — score + short review form on `/games/[slug]`.
25. Community review list — latest audience reviews on `/games/[slug]`.
26. Similar games recommendations — related game cards on `/games/[slug]`.
27. Matched critics for this game — taste-matched critic shortcuts on `/games/[slug]`.

### Critics
28. Critics directory ranking — taste-sorted critic cards on `/critics`.
29. Critic follow state — follow/unfollow action and match explanation on `/critics/[slug]`.
30. Critic review history — per-critic review archive with compare-to-game CTAs on `/critics/[slug]`.
31. Taste profile visualizations — radar charts for critics and the user across `/critics`, `/critics/[slug]`, and `/me`.

### Personalized dashboard
32. Dashboard hero metrics — ratings, top critic match, and saved-shelf counts on `/me`.
33. Matched critics gate — rated-games threshold and critic recommendations on `/me`.
34. Saved shelves — watchlist and wishlist sections on `/me`.
35. Personalized picks — predicted games from matched critics on `/me`.
36. Recent ratings history — latest user ratings on `/me`.

### Feed & newsletter management
37. Feed filter chips — type filters on `/feed`.
38. Personalized feed stream — review/news/deal/video cards on `/feed`.
39. Release calendar — upcoming tabletop release callouts on `/feed`.
40. Newsletter preview module — weekly digest bullets on `/feed`.
41. Newsletter self-serve removal — `/newsletter/manage` unsubscribe flow and confirmation feedback.

### Hidden / operational
42. Newsletter manage-token verification — cookie + DB token check inside `lib/actions.ts` before deletion.
43. Production reseed guard — `GAMEPULSE_ENABLE_PRODUCTION_RESEED` in `lib/db/connection.ts`.
44. Mock current-user selection — hidden `community_users.is_current` demo-user model in `lib/queries/user.ts`.

## Phase 2 — UI Coverage Mapping

| # | Feature | Domain | UI Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | Shared route shell | Platform shell | [COVERED] | Implemented in `app/layout.tsx` with shared wrappers from `components/gamepulse-ui.tsx`. |
| 2 | Primary navigation state | Platform shell | [PARTIAL] | Desktop/mobile nav links in `app/layout.tsx` render, but they do not expose the current route. |
| 3 | Header search autocomplete | Platform shell | [PARTIAL] | `components/search-autocomplete.tsx` supports typeahead, but the no-results/search-all flow is unclear. |
| 4 | Global toast feedback | Platform shell | [COVERED] | `components/toast.tsx` and `components/action-forms.tsx` provide success/error feedback on mutations. |
| 5 | Loading, 404, and error recovery | Platform shell | [COVERED] | Recovery surfaces exist in `app/loading.tsx`, `app/error.tsx`, `app/global-error.tsx`, and `app/not-found.tsx`. |
| 6 | SEO and crawl surfaces | Platform shell | [HIDDEN] | Metadata, robots, and sitemap live in `app/layout.tsx`, `app/robots.ts`, and `app/sitemap.ts`; they are not visible UI. |
| 7 | Health check endpoint | Platform shell | [HIDDEN] | `app/api/health/route.ts` is operational-only and not represented in the UI. |
| 8 | Hero narrative + primary CTAs | Home discovery | [COVERED] | The homepage hero in `app/page.tsx` clearly links to `/browse` and `/feed`. |
| 9 | Rising now spotlight | Home discovery | [COVERED] | The rising rail in `app/page.tsx` is present and navigable. |
| 10 | Trending games grid | Home discovery | [COVERED] | Trending discovery cards are rendered with `GameGridCard` in `app/page.tsx`. |
| 11 | Latest critic review cards | Home discovery | [PARTIAL] | `app/page.tsx` shows excerpts and local links, but it omits direct source links for the original review. |
| 12 | Awards tracker rail | Home discovery | [COVERED] | Awards cards in `app/page.tsx` surface title, award name, result, and year. |
| 13 | Newsletter signup | Home discovery | [COVERED] | The signup form in `components/action-forms.tsx` is wired into the homepage module in `app/page.tsx`. |
| 14 | Weekly email preview | Home discovery | [COVERED] | Preview cards in `app/page.tsx` clearly summarize newsletter content. |
| 15 | Browse filters and active query context | Browse & discovery | [PARTIAL] | `/browse` has working controls in `app/browse/page.tsx`, but it does not summarize active filters or expose a reset affordance. |
| 16 | Browse results grid | Browse & discovery | [COVERED] | Results render as game cards in `app/browse/page.tsx`. |
| 17 | Browse pagination | Browse & discovery | [COVERED] | `app/browse/page.tsx` exposes previous/next navigation and page counts. |
| 18 | Quick title suggestions | Browse & discovery | [COVERED] | Inline title jumps from `getBrowseData()` are rendered in `app/browse/page.tsx`. |
| 19 | Game hero and score cards | Game detail & community | [COVERED] | `/games/[slug]` renders the main hero, stats, and score cards in `app/games/[slug]/page.tsx`. |
| 20 | Personalized score prediction | Game detail & community | [COVERED] | Personalized prediction copy is surfaced in `app/games/[slug]/page.tsx`. |
| 21 | Shelf actions | Game detail & community | [COVERED] | Watchlist/wishlist actions are implemented with `UserListForm` in `components/action-forms.tsx`. |
| 22 | Critic review surfaces and source attribution | Game detail & community | [PARTIAL] | Review cards across `app/page.tsx`, `app/games/[slug]/page.tsx`, and `app/critics/[slug]/page.tsx` show source metadata, but not actionable outbound links. |
| 23 | Game facts and commerce context | Game detail & community | [COVERED] | Mechanics, awards, and price comparison are all exposed in `app/games/[slug]/page.tsx`. |
| 24 | Community review compose/edit flow | Game detail & community | [PARTIAL] | `ReviewForm` in `components/action-forms.tsx` can upsert reviews, but `/games/[slug]` does not show existing-review edit state. |
| 25 | Community review list | Game detail & community | [COVERED] | Audience reviews are listed in `app/games/[slug]/page.tsx`. |
| 26 | Similar games recommendations | Game detail & community | [COVERED] | Similar game cards are rendered with `GameGridCard` in `app/games/[slug]/page.tsx`. |
| 27 | Matched critics for this game | Game detail & community | [COVERED] | Taste-matched critic shortcuts are surfaced in `app/games/[slug]/page.tsx`. |
| 28 | Critics directory ranking | Critics | [COVERED] | `/critics` renders taste-ranked critic cards in `app/critics/page.tsx`. |
| 29 | Critic follow state | Critics | [COVERED] | `/critics/[slug]` shows follow/unfollow state through `FollowCriticForm`. |
| 30 | Critic review history | Critics | [PARTIAL] | The archive in `app/critics/[slug]/page.tsx` links back to game pages, but it omits original source destinations. |
| 31 | Taste profile visualizations | Critics | [PARTIAL] | `components/client-widgets.tsx` renders radar charts, but they lack textual equivalents for non-visual users. |
| 32 | Dashboard hero metrics | Personalized dashboard | [COVERED] | `/me` exposes ratings, top critic match, and saved-shelf counts in `app/me/page.tsx`. |
| 33 | Matched critics gate | Personalized dashboard | [COVERED] | `app/me/page.tsx` explains the 10-rating unlock threshold with a dedicated empty state. |
| 34 | Saved shelves | Personalized dashboard | [COVERED] | Watchlist and wishlist sections render in `app/me/page.tsx`. |
| 35 | Personalized picks | Personalized dashboard | [COVERED] | Predicted picks are surfaced in `app/me/page.tsx`. |
| 36 | Recent ratings history | Personalized dashboard | [COVERED] | Recent user ratings render in `app/me/page.tsx`. |
| 37 | Feed filter chips | Feed & newsletter management | [COVERED] | `/feed` exposes filter chips with visible active styling in `app/feed/page.tsx`. |
| 38 | Personalized feed stream | Feed & newsletter management | [COVERED] | The main feed list is rendered in `app/feed/page.tsx`. |
| 39 | Release calendar | Feed & newsletter management | [COVERED] | Release calendar cards are present in `app/feed/page.tsx`. |
| 40 | Newsletter preview module | Feed & newsletter management | [COVERED] | Digest preview bullets are rendered in `app/feed/page.tsx`. |
| 41 | Newsletter self-serve removal | Feed & newsletter management | [COVERED] | `/newsletter/manage` provides a removal form and supporting copy in `app/newsletter/manage/page.tsx`. |
| 42 | Newsletter manage-token verification | Hidden / operational | [HIDDEN] | The verification step lives in `lib/actions.ts` and never appears as a visible surface. |
| 43 | Production reseed guard | Hidden / operational | [HIDDEN] | `GAMEPULSE_ENABLE_PRODUCTION_RESEED` in `lib/db/connection.ts` is purely operational. |
| 44 | Mock current-user selection | Hidden / operational | [HIDDEN] | The demo-user model in `lib/queries/user.ts` is a hidden implementation detail. |

## Phase 3 — UX Quality Assessment

**#2 — Primary navigation state** `[MAJOR]`
- **Criterion violated:** Discoverability, Consistency, Accessibility.
- **Specific problem:** The sticky header presents Browse/Feed/Critics/You as persistent navigation, but none of the links expose the current route. Desktop and mobile links share the same resting style, and no link uses `aria-current`, so orientation is weaker after the first click.
- **Location in codebase:** `app/layout.tsx`.

**#3 — Header search autocomplete** `[MAJOR]`
- **Criterion violated:** Discoverability, Feedback, Edge cases.
- **Specific problem:** The combobox relies on implicit Enter-key behavior, has no explicit submit affordance, and collapses when there are zero matches. Users receive no feedback that a broader browse search is still available, and submitting an unhighlighted query currently jumps to the first suggestion instead of a full result set.
- **Location in codebase:** `components/search-autocomplete.tsx`, mounted from `app/layout.tsx`.

**#15 — Browse filters and active query context** `[MAJOR]`
- **Criterion violated:** Feedback, Consistency, Edge cases.
- **Specific problem:** `/browse` shows the total result count but not which filters are active, how many constraints are stacked, or how to clear them in one action. When the result set is empty, the recovery path is limited to manually reopening each control and guessing which value caused the dead end.
- **Location in codebase:** `app/browse/page.tsx`.

**#31 — Taste profile visualizations** `[CRITICAL]`
- **Criterion violated:** Accessibility, Discoverability, Consistency.
- **Specific problem:** Radar charts are a primary explanation surface on `/critics`, `/critics/[slug]`, and `/me`, yet they render as visual-only graphics with no textual equivalent of the six dimension scores. Screen-reader users and low-vision users do not get the same taste-profile insight that sighted users do.
- **Location in codebase:** `components/client-widgets.tsx`, `app/me/page.tsx`, `app/critics/page.tsx`, `app/critics/[slug]/page.tsx`.

**#24 — Community review compose/edit flow** `[MAJOR]`
- **Criterion violated:** Feedback, Consistency, Edge cases.
- **Specific problem:** The server action upserts reviews, but the form always looks like a first-time submission. Existing ratings are not prefilled, the CTA does not acknowledge edit mode, and the review box gives no live length feedback despite a strict 280-character limit.
- **Location in codebase:** `components/action-forms.tsx`, `lib/queries/games.ts`, `app/games/[slug]/page.tsx`.

**#22 — Critic review surfaces and source attribution** `[MAJOR]`
- **Criterion violated:** Discoverability, Feedback, Consistency.
- **Specific problem:** The data layer stores an original `source` URL for each critic review, and the UI copy promises source attribution, but users cannot open the original article/video from the home-page review cards, the game-page critic breakdown, or the critic profile history. That weakens trust and forces readers to stay inside summaries only.
- **Location in codebase:** `app/page.tsx`, `app/games/[slug]/page.tsx`, `app/critics/[slug]/page.tsx`, `lib/queries/games.ts`, `lib/queries/critics.ts`.

## Phase 4 — Remediation Plan

**Remediation #1** `[XS]`
- **Feature:** #2 — Primary navigation state.
- **What to fix:** Add active-route styling and `aria-current="page"` to the shared desktop/mobile navigation so users always know where they are.
- **Where:** `app/layout.tsx` plus a pathname-aware nav helper in `components/`.
- **Recommended pattern:** Current-page pill / active navigation item.

**Remediation #2** `[S]`
- **Feature:** #3 — Header search autocomplete.
- **What to fix:** Add an explicit submit control, keep the menu open for zero-match queries, and expose a “browse all results” fallback instead of silently routing to the first suggestion.
- **Where:** `components/search-autocomplete.tsx` (used from `app/layout.tsx`).
- **Recommended pattern:** Combobox with persistent submit button and explicit empty-state CTA.

**Remediation #3** `[XS]`
- **Feature:** #15 — Browse filters and active query context.
- **What to fix:** Render applied-filter chips, a compact query summary, and a one-click reset link near the results header and empty state.
- **Where:** `app/browse/page.tsx`.
- **Recommended pattern:** Applied-filter summary bar with removable/reset affordances.

**Remediation #4** `[S]`
- **Feature:** #31 — Taste profile visualizations.
- **What to fix:** Add textual summaries/ARIA descriptions for every taste chart and surface visible dimension highlights where the chart is a key explanatory module.
- **Where:** `components/client-widgets.tsx`, `app/me/page.tsx`, `app/critics/page.tsx`, `app/critics/[slug]/page.tsx`.
- **Recommended pattern:** Chart paired with semantic text summary.

**Remediation #5** `[S]`
- **Feature:** #24 — Community review compose/edit flow.
- **What to fix:** Prefill the current user’s existing rating/review, relabel the form as an edit flow when applicable, and add live character-count feedback.
- **Where:** `lib/queries/games.ts`, `components/action-forms.tsx`, `app/games/[slug]/page.tsx`.
- **Recommended pattern:** Editable form with existing-state disclosure and inline progress feedback.

**Remediation #6** `[S]`
- **Feature:** #22 — Critic review surfaces and source attribution.
- **What to fix:** Surface the stored source URL as a consistent outbound CTA across the home-page review cards, game-page critic cards, and critic profile history.
- **Where:** `app/page.tsx`, `app/games/[slug]/page.tsx`, `app/critics/[slug]/page.tsx`, and supporting query types.
- **Recommended pattern:** Secondary external-link CTA with visible source metadata.

## Phase 5 — Priority Stack Rank

### Quick Wins

| Priority | Remediation # | Feature | Severity | Effort |
| --- | --- | --- | --- | --- |
| 1 | 4 | Taste profile visualizations | [CRITICAL] | [S] |
| 2 | 5 | Community review compose/edit flow | [MAJOR] | [S] |
| 3 | 6 | Critic review surfaces and source attribution | [MAJOR] | [S] |
| 4 | 2 | Header search autocomplete | [MAJOR] | [S] |
| 5 | 3 | Browse filters and active query context | [MAJOR] | [XS] |

### Full Stack Rank

| Priority | Remediation # | Feature | Severity | Effort |
| --- | --- | --- | --- | --- |
| 1 | 4 | Taste profile visualizations | [CRITICAL] | [S] |
| 2 | 5 | Community review compose/edit flow | [MAJOR] | [S] |
| 3 | 6 | Critic review surfaces and source attribution | [MAJOR] | [S] |
| 4 | 2 | Header search autocomplete | [MAJOR] | [S] |
| 5 | 3 | Browse filters and active query context | [MAJOR] | [XS] |
| 6 | 1 | Primary navigation state | [MAJOR] | [XS] |

## Phase B — Implemented vs. Deferred

### Implemented
- **Remediation #1** — Active-route navigation shipped in `components/primary-navigation.tsx` and `app/layout.tsx`.
- **Remediation #2** — Search submit/no-results/browse-all feedback shipped in `components/search-autocomplete.tsx`.
- **Remediation #3** — Active-filter chips and reset affordances shipped in `app/browse/page.tsx`.
- **Remediation #4** — Accessible taste summaries shipped in `components/client-widgets.tsx`, `app/me/page.tsx`, `app/critics/page.tsx`, and `app/critics/[slug]/page.tsx`.
- **Remediation #5** — Review edit-state disclosure and live length feedback shipped in `components/action-forms.tsx`, `lib/queries/games.ts`, and `app/games/[slug]/page.tsx`.
- **Remediation #6** — Original-source review links shipped in `app/page.tsx`, `app/games/[slug]/page.tsx`, `app/critics/[slug]/page.tsx`, and `lib/queries/critics.ts`.

### Deferred
- None. All UX remediations from this audit were implemented in this run.

### Validation
- `npm run check` ✅
- Runtime smoke checks via `curl` on `/browse?category=Strategy`, `/games/7-wonders-duel`, `/critics/benji-cruz`, and `/me` ✅
