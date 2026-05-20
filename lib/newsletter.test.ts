import assert from "node:assert/strict";
import test from "node:test";

import { verifyNewsletterManageRequest } from "./newsletter.ts";

test("verifyNewsletterManageRequest succeeds when browser and token match", () => {
  assert.deepEqual(
    verifyNewsletterManageRequest({
      email: "player@example.com",
      cookieEmail: "player@example.com",
      cookieToken: "token-123",
      storedToken: "token-123",
    }),
    { ok: true, reason: "verified" },
  );
});

test("verifyNewsletterManageRequest flags missing browser email", () => {
  assert.deepEqual(
    verifyNewsletterManageRequest({
      email: "player@example.com",
      cookieEmail: "",
      cookieToken: "token-123",
      storedToken: "token-123",
    }),
    { ok: false, reason: "missing-cookie-email" },
  );
});

test("verifyNewsletterManageRequest flags email mismatches before deleting", () => {
  assert.deepEqual(
    verifyNewsletterManageRequest({
      email: "player@example.com",
      cookieEmail: "other@example.com",
      cookieToken: "token-123",
      storedToken: "token-123",
    }),
    { ok: false, reason: "email-mismatch" },
  );
});

test("verifyNewsletterManageRequest flags stale or missing server tokens", () => {
  assert.deepEqual(
    verifyNewsletterManageRequest({
      email: "player@example.com",
      cookieEmail: "player@example.com",
      cookieToken: "token-123",
      storedToken: undefined,
    }),
    { ok: false, reason: "missing-stored-token" },
  );

  assert.deepEqual(
    verifyNewsletterManageRequest({
      email: "player@example.com",
      cookieEmail: "player@example.com",
      cookieToken: "token-123",
      storedToken: "token-999",
    }),
    { ok: false, reason: "token-mismatch" },
  );
});
