# GamePulse UX Coverage Audit — Pass 4

## Phase 1 — Current UX Surface Map

Fresh fourth-pass audit of the live `gamepulse` codebase after reviewing the App Router routes in `app/**/*`, shared UI in `components/**/*`, and personalization/runtime logic in `lib/**/*`.

- **Primary routes reviewed:** `/` (`app/page.tsx`), `/browse` (`app/browse/page.tsx`), `/games/[slug]` (`app/games/[slug]/page.tsx`), `/critics` (`app/critics/page.tsx`), `/critics/[slug]` (`app/critics/[slug]/page.tsx`), `/feed` (`app/feed/page.tsx`), `/me` (`app/me/page.tsx`), and `/newsletter/manage` (`app/newsletter/manage/page.tsx`).
- **Shared UX infrastructure reviewed:** navigation and header search in `app/layout.tsx`, `components/primary-navigation.tsx`, and `components/search-autocomplete.tsx`; shared cards and empty states in `components/gamepulse-ui.tsx`; mutation flows in `components/action-forms.tsx` and `lib/actions.ts`; chart widgets in `components/client-widgets.tsx`; and loading surfaces in `app/loading.tsx` plus each route-level `loading.tsx` file.
- **Fresh audit result:** prior passes cleaned up newsletter honesty, browse filter normalization, `/me` low-data states, and recovery CTAs. The remaining issues now cluster around critic trust signals, critic follow friction, loading-state clarity, and one lingering mock-data disclosure mismatch.

## Phase 2 — Coverage Snapshot

| Surface | Paths | Status | Audit note |
| --- | --- | --- | --- |
| App shell, navigation, and search | `app/layout.tsx`, `components/primary-navigation.tsx`, `components/search-autocomplete.tsx` | [COVERED] | Global discovery entry points are consistent and route-aware. |
| Homepage discovery rails + newsletter entry | `app/page.tsx`, `components/action-forms.tsx` | [COVERED] | Prior newsletter-copy fixes are now accurate and clearly marked as demo behavior. |
| Browse filters, chips, and pagination | `app/browse/page.tsx`, `lib/query-params.ts`, `lib/queries/games.ts` | [COVERED] | Canonical query normalization from the last pass is holding up. |
| Game detail scorecards, pricing, and community actions | `app/games/[slug]/page.tsx`, `components/action-forms.tsx`, `lib/queries/games.ts` | [PARTIAL] | Core scoring and review flows are strong, but one pricing disclosure still promises behavior the UI does not actually offer. |
| Critics directory and critic detail pages | `app/critics/page.tsx`, `app/critics/[slug]/page.tsx`, `components/client-widgets.tsx`, `lib/queries/critics.ts`, `lib/queries/user.ts` | [PARTIAL] | Match percentages and follow workflows remain functional, but the current presentation hides signal strength and adds unnecessary follow friction. |
| Personalized dashboard and taste modeling | `app/me/page.tsx`, `lib/queries/dashboard.ts`, `lib/queries/user.ts`, `lib/scoring.ts` | [COVERED] | `/me` now handles low-data taste matching honestly. |
| Feed stream and release calendar | `app/feed/page.tsx`, `lib/queries/feed.ts` | [COVERED] | Personalization and filter handling look consistent with seeded data. |
| Route-level loading states | `app/loading.tsx`, `app/browse/loading.tsx`, `app/critics/loading.tsx`, `app/critics/[slug]/loading.tsx`, `app/feed/loading.tsx`, `app/games/[slug]/loading.tsx`, `app/me/loading.tsx` | [PARTIAL] | Visual skeletons exist everywhere, but they do not announce what is loading. |

## Phase 3 — Findings and Severity

| ID | Severity | Finding | Evidence |
| --- | --- | --- | --- |
| UX-01 | [MAJOR] | Critic match percentages still read as equally trustworthy even when overlap is thin. The directory cards and the game-detail “Your critics for this game” rail surface a percentage with no signal-strength context, while the critic profile copy still reads as a hard “align X% of the time” statement. | `app/critics/page.tsx`, `app/critics/[slug]/page.tsx`, `app/games/[slug]/page.tsx`, `lib/match-signal.ts`, `lib/queries/user.ts` |
| UX-02 | [MAJOR] | The critics directory makes “Open profile” the only primary action even though following is the core ranking-dependent task there. Users must take an avoidable extra hop to follow or unfollow a critic they have already evaluated in the list. | `app/critics/page.tsx`, `components/action-forms.tsx`, `lib/actions.ts` |
| UX-03 | [MINOR] | `LazyTasteProfileChart` renders a silent blank rectangle before intersection, so the most chart-heavy surface in the critics directory looks empty instead of intentionally loading. | `components/client-widgets.tsx`, `app/critics/page.tsx` |
| UX-04 | [MINOR] | Route loading states are visual-only skeletons. There is no meaningful status text telling assistive-tech users whether the app is loading browse results, a critic profile, the dashboard, or a game page. | `app/loading.tsx`, `app/browse/loading.tsx`, `app/critics/loading.tsx`, `app/critics/[slug]/loading.tsx`, `app/feed/loading.tsx`, `app/games/[slug]/loading.tsx`, `app/me/loading.tsx`, `components/gamepulse-ui.tsx` |
| UX-05 | [MINOR] | The price-comparison footnote still warns about affiliate links and commission even though the current UI exposes only mock retailer rows and no outbound checkout links, which overstates the action users can take from the page. | `app/games/[slug]/page.tsx` |

## Phase 4 — Remediation Plan

| Remediation | Scope | Effort | Planned implementation | Files |
| --- | --- | --- | --- | --- |
| Add match-signal transparency | UX-01 | [S] | Introduce overlap-based signal labels/copy so critic percentages read as taste-fit scores with visible confidence context instead of absolute truth claims. | `lib/match-signal.ts`, `lib/match-signal.test.ts`, `app/critics/page.tsx`, `app/critics/[slug]/page.tsx`, `app/games/[slug]/page.tsx` |
| Add follow controls to the directory | UX-02 | [XS] | Surface follow/unfollow directly on critic cards so users can act from the ranked list without opening every profile first. | `app/critics/page.tsx`, `components/action-forms.tsx` |
| Replace blank chart placeholders | UX-03 | [XS] | Swap the empty lazy-chart shell for a visible lightweight placeholder that still reads as an intentional taste-chart loading state. | `components/client-widgets.tsx` |
| Announce route loading states | UX-04 | [S] | Add reusable loading-status copy to each route-level skeleton so loading states stay meaningful for screen-reader and low-context users. | `components/gamepulse-ui.tsx`, `app/loading.tsx`, `app/browse/loading.tsx`, `app/critics/loading.tsx`, `app/critics/[slug]/loading.tsx`, `app/feed/loading.tsx`, `app/games/[slug]/loading.tsx`, `app/me/loading.tsx` |
| Align retailer disclosure with the demo | UX-05 | [XS] | Rewrite the pricing footnote so it accurately describes a mock, non-clickthrough price snapshot instead of implying affiliate checkout links. | `app/games/[slug]/page.tsx` |

## Phase 5 — Priority Stack Rank

| Rank | Remediation | Severity | Effort | Why it ranks here |
| --- | --- | --- | --- | --- |
| 1 | Add match-signal transparency | [MAJOR] | [S] | Critic percentages are a trust-heavy personalization surface, and the current copy hides sample depth right where users make follow decisions. |
| 2 | Add follow controls to the directory | [MAJOR] | [XS] | The directory is already the ranking screen; forcing profile detours adds the most avoidable interaction cost in the app. |
| 3 | Announce route loading states | [MINOR] | [S] | Loading exists everywhere, but it still fails the “meaningful status” bar on every route transition. |
| 4 | Replace blank chart placeholders | [MINOR] | [XS] | This is a compact polish fix on one of the most visible card components. |
| 5 | Align retailer disclosure with the demo | [MINOR] | [XS] | Tiny copy change, but it removes a credibility gap from a prominent commerce-style module. |

## Implementation Status

| Remediation | Status | Files |
| --- | --- | --- |
| Add match-signal transparency | ✅ Implemented | `lib/match-signal.ts`, `lib/match-signal.test.ts`, `app/critics/page.tsx`, `app/critics/[slug]/page.tsx`, `app/games/[slug]/page.tsx` |
| Add follow controls to the directory | ✅ Implemented | `app/critics/page.tsx`, `components/action-forms.tsx` |
| Replace blank chart placeholders | ✅ Implemented | `components/client-widgets.tsx` |
| Announce route loading states | ✅ Implemented | `components/gamepulse-ui.tsx`, `app/loading.tsx`, `app/browse/loading.tsx`, `app/critics/loading.tsx`, `app/critics/[slug]/loading.tsx`, `app/feed/loading.tsx`, `app/games/[slug]/loading.tsx`, `app/me/loading.tsx` |
| Align retailer disclosure with the demo | ✅ Implemented | `app/games/[slug]/page.tsx` |

### Validation Target

Run `npm test`, `npm run check`, and `npm run build` after all remediations land, then update this appendix with final implementation status.
