import assert from "node:assert/strict";
import test from "node:test";

import { getCriticMatchSignal } from "./match-signal.ts";

test("getCriticMatchSignal describes strong overlap clearly", () => {
  assert.deepEqual(getCriticMatchSignal(8), {
    label: "Deep overlap",
    overlapSummary: "8 shared ratings",
    detail: "Built from 8 shared ratings, so this taste-fit score has meaningful head-to-head history behind it.",
  });
});

test("getCriticMatchSignal flags early overlap as provisional", () => {
  assert.deepEqual(getCriticMatchSignal(2), {
    label: "Early signal",
    overlapSummary: "2 shared ratings",
    detail: "Only 2 shared ratings back this score, so it still leans heavily on broader taste-profile similarity.",
  });
});

test("getCriticMatchSignal falls back to profile preview with no overlap", () => {
  assert.deepEqual(getCriticMatchSignal(0), {
    label: "Profile-only preview",
    overlapSummary: "No shared ratings yet",
    detail: "No shared ratings back this score yet, so it is entirely a profile-similarity preview.",
  });
});
