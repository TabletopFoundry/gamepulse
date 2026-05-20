export const NEWSLETTER_EMAIL_COOKIE = "newsletter_email";
export const NEWSLETTER_TOKEN_COOKIE = "newsletter_manage_token";

export type NewsletterManageVerification =
  | { ok: true; reason: "verified" }
  | {
    ok: false;
    reason:
      | "missing-cookie-email"
      | "missing-cookie-token"
      | "missing-stored-token"
      | "email-mismatch"
      | "token-mismatch";
  };

export function verifyNewsletterManageRequest({
  email,
  cookieEmail,
  cookieToken,
  storedToken,
}: {
  email: string;
  cookieEmail: string;
  cookieToken: string;
  storedToken?: string;
}): NewsletterManageVerification {
  if (!cookieEmail) {
    return { ok: false, reason: "missing-cookie-email" };
  }

  if (!cookieToken) {
    return { ok: false, reason: "missing-cookie-token" };
  }

  if (!storedToken) {
    return { ok: false, reason: "missing-stored-token" };
  }

  if (cookieEmail !== email) {
    return { ok: false, reason: "email-mismatch" };
  }

  if (cookieToken !== storedToken) {
    return { ok: false, reason: "token-mismatch" };
  }

  return { ok: true, reason: "verified" };
}
