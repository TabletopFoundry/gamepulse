import Link from "next/link";
import type { Metadata } from "next";
import { cookies } from "next/headers";

import { UnsubscribeNewsletterForm } from "@/components/action-forms";
import { PageShell, SectionHeading } from "@/components/gamepulse-ui";
import { NEWSLETTER_EMAIL_COOKIE } from "@/lib/newsletter";

export const metadata: Metadata = {
  title: "Manage Newsletter",
  description: "Remove your email from the GamePulse newsletter list.",
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = "force-dynamic";

export default async function NewsletterManagePage() {
  const rememberedEmail = (await cookies()).get(NEWSLETTER_EMAIL_COOKIE)?.value ?? "";

  return (
    <PageShell>
      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-900/15 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-rose-300">Newsletter preferences</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Remove your email with browser verification.</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
            GamePulse only stores your email address, signup timestamp, and a browser-specific management token for the weekly digest. We only delete addresses when the current browser can prove it created the signup.
          </p>
        </div>

        <div className="rounded-[2.5rem] border border-slate-200 bg-white p-6 shadow-sm">
          <SectionHeading
            eyebrow="Self-serve deletion"
            title="Delete a newsletter signup"
            description={rememberedEmail
              ? "We found a saved signup in this browser. Confirm the address below to remove it from the local digest list."
              : "Use the same browser you used to subscribe so we can verify the local management token before deleting the email."}
          />
          <div className="mt-6 space-y-4">
            {rememberedEmail ? (
              <div className="rounded-[1.5rem] border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-900">
                Saved in this browser: <span className="font-semibold">{rememberedEmail}</span>
              </div>
            ) : (
              <div className="rounded-[1.5rem] border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-900">
                This browser does not have a saved newsletter token yet. If you subscribed elsewhere, open this page there or subscribe again to refresh your access.
              </div>
            )}
            <UnsubscribeNewsletterForm defaultEmail={rememberedEmail} />
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Need the digest again later? <Link href="/" className="font-semibold text-slate-700 underline underline-offset-4">Head back to the home page</Link> and re-subscribe anytime.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
