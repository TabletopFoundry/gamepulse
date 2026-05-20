import assert from "node:assert/strict";
import test from "node:test";

import {
  normalizeBrowseFilters,
  normalizeBrowseSearchParams,
  normalizeFeedFilter,
  normalizeFeedSearchParam,
} from "./query-params.ts";

test("normalizeBrowseFilters keeps valid values", () => {
  assert.deepEqual(
    normalizeBrowseFilters({
      query: "  wingspan  ",
      category: "Strategy",
      players: "3-4",
      complexity: "medium",
      sort: "trending",
      page: 3,
    }),
    {
      query: "wingspan",
      category: "Strategy",
      players: "3-4",
      complexity: "medium",
      sort: "trending",
      page: 3,
    },
  );
});

test("normalizeBrowseFilters falls back for invalid enum values", () => {
  assert.deepEqual(
    normalizeBrowseFilters({
      query: "  brass  ",
      category: "",
      players: "12+",
      complexity: "legendary",
      sort: "latest",
      page: -2,
    }),
    {
      query: "brass",
      category: "all",
      players: "all",
      complexity: "all",
      sort: "score",
      page: 1,
    },
  );
});

test("normalizeBrowseFilters canonicalizes categories against known options", () => {
  assert.deepEqual(
    normalizeBrowseFilters(
      {
        category: "strategy",
        players: "ALL",
        complexity: "medium",
        sort: "score",
      },
      ["Strategy", "Party", "Cooperative"],
    ),
    {
      query: "",
      category: "Strategy",
      players: "all",
      complexity: "medium",
      sort: "score",
      page: 1,
    },
  );

  assert.equal(
    normalizeBrowseFilters({ category: "deckbuilder" }, ["Strategy", "Party"]).category,
    "all",
  );
});

test("normalizeBrowseSearchParams unwraps arrays and sanitizes page", () => {
  assert.deepEqual(
    normalizeBrowseSearchParams(
      {
        query: ["Heat", "ignored"],
        category: ["racing"],
        players: ["5+"],
        complexity: ["HEAVY"],
        sort: ["MOST-REVIEWED"],
        page: ["0"],
      },
      ["Racing", "Strategy"],
    ),
    {
      query: "Heat",
      category: "Racing",
      players: "5+",
      complexity: "heavy",
      sort: "most-reviewed",
      page: 1,
    },
  );
});

test("normalizeFeedFilter falls back to all for invalid values", () => {
  assert.equal(normalizeFeedFilter("REVIEW"), "review");
  assert.equal(normalizeFeedFilter("podcast"), "all");
});

test("normalizeFeedSearchParam unwraps arrays", () => {
  assert.equal(normalizeFeedSearchParam(["video", "review"]), "video");
});
