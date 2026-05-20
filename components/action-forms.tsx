"use client";

import { useActionState, useEffect, useRef, useState, type RefObject } from "react";
import { formatDate } from "@/components/gamepulse-ui";
import { useToast } from "@/components/toast";
import { SubmitButton } from "@/components/submit-button";
import {
  deleteNewsletterSignup,
  submitCommunityReview,
  subscribeNewsletter,
  toggleFollowCritic,
  toggleUserList,
} from "@/lib/actions";
import type { ActionResult } from "@/lib/actions";
import { MAX_REVIEW_LENGTH, type ListType } from "@/lib/config";

type UseActionToastOptions = {
  formRef?: RefObject<HTMLFormElement | null>;
  resetOnSuccess?: boolean;
};

type ExistingReview = {
  rating: number;
  review: string;
  createdAt: string;
};

function useActionToast(
  state: ActionResult | null,
  { formRef, resetOnSuccess = true }: UseActionToastOptions = {},
) {
  const { addToast } = useToast();
  const lastStateRef = useRef<ActionResult | null>(null);

  useEffect(() => {
    if (!state || lastStateRef.current === state) {
      return;
    }
    lastStateRef.current = state;

    if (state.success) {
      addToast(state.message, "success");
      if (resetOnSuccess) {
        formRef?.current?.reset();
      }
      return;
    }

    addToast(state.message, "error");
  }, [state, addToast, formRef, resetOnSuccess]);
}

export function ReviewForm({
  gameSlug,
  gameId,
  existingReview,
}: {
  gameSlug: string;
  gameId: number;
  existingReview?: ExistingReview | null;
}) {
  const [state, formAction] = useActionState(submitCommunityReview, null);
  const formRef = useRef<HTMLFormElement>(null);
  const reviewStateKey = existingReview ? `${existingReview.createdAt}-${existingReview.rating}` : "new-review";
  const [reviewLength, setReviewLength] = useState(existingReview?.review.length ?? 0);

  useActionToast(state, { formRef, resetOnSuccess: false });

  return (
    <form key={reviewStateKey} ref={formRef} action={formAction} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
      <input type="hidden" name="path" value={`/games/${gameSlug}`} />
      <input type="hidden" name="slug" value={gameSlug} />
      <input type="hidden" name="gameId" value={gameId} />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-slate-950">{existingReview ? "Update your take" : "Add your take"}</h3>
          <p className="text-sm leading-6 text-slate-600">
            {existingReview
              ? `Editing your current review from ${formatDate(existingReview.createdAt)}. Save again any time to refresh the audience pulse.`
              : "Rate from 1–10 and leave a short review to shape the audience score."}
          </p>
        </div>
        {existingReview ? (
          <span className="inline-flex items-center rounded-full bg-rose-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-rose-700">
            Editing existing review
          </span>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Your rating</span>
          <input
            name="rating"
            type="number"
            min="1"
            max="10"
            step="0.1"
            required
            defaultValue={existingReview?.rating ?? undefined}
            className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-rose-300"
            placeholder="8.4"
            aria-label="Your rating from 1 to 10"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Your short review</span>
          <div>
            <textarea
              name="review"
              required
              minLength={10}
              maxLength={MAX_REVIEW_LENGTH}
              rows={4}
              defaultValue={existingReview?.review ?? ""}
              onChange={(event) => setReviewLength(event.target.value.length)}
              className="w-full rounded-[1.5rem] border border-slate-300 px-4 py-3 focus:border-rose-300"
              placeholder="A sharp, specific take in 280 characters or fewer."
              aria-label="Your review text"
            />
            <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
              <span>Minimum 10 characters.</span>
              <span aria-live="polite">{reviewLength}/{MAX_REVIEW_LENGTH}</span>
            </div>
          </div>
        </label>
      </div>
      {state && !state.success ? (
        <p className="mt-3 text-sm text-red-600" role="alert">{state.message}</p>
      ) : null}
      <SubmitButton className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white" pendingText={existingReview ? "Updating…" : "Saving…"}>{existingReview ? "Update rating" : "Save rating"}</SubmitButton>
    </form>
  );
}

export function NewsletterForm() {
  const [state, formAction] = useActionState(subscribeNewsletter, null);
  const formRef = useRef<HTMLFormElement>(null);
  useActionToast(state, { formRef });

  return (
    <form ref={formRef} action={formAction} className="mt-5 flex flex-col gap-3 sm:flex-row">
      <input type="hidden" name="path" value="/" />
      <input name="email" type="email" required placeholder="you@example.com" className="flex-1 rounded-full border border-slate-300 bg-white px-4 py-3 ring-0 placeholder:text-slate-400 focus:border-rose-300" aria-label="Email address for newsletter" />
      {state && !state.success ? (
        <p className="text-sm text-red-600" role="alert">{state.message}</p>
      ) : null}
      <SubmitButton className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white" pendingText="Subscribing…">Join the pulse</SubmitButton>
    </form>
  );
}

export function UnsubscribeNewsletterForm({ defaultEmail = "" }: { defaultEmail?: string }) {
  const [state, formAction] = useActionState(deleteNewsletterSignup, null);
  const formRef = useRef<HTMLFormElement>(null);
  useActionToast(state, { formRef });

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      <input type="hidden" name="path" value="/newsletter/manage" />
      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        <span>Email address</span>
        <input
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          defaultValue={defaultEmail}
          className="rounded-2xl border border-slate-300 px-4 py-3 focus:border-rose-300"
          aria-label="Email address to remove from the newsletter"
        />
      </label>
      {state && !state.success ? (
        <p className="text-sm text-red-600" role="alert">{state.message}</p>
      ) : null}
      <SubmitButton className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white" pendingText="Removing…">Remove email</SubmitButton>
    </form>
  );
}

export function UserListForm({
  gameSlug,
  gameId,
  listType,
  children,
  className,
  pendingText,
}: {
  gameSlug: string;
  gameId: number;
  listType: ListType;
  children: React.ReactNode;
  className: string;
  pendingText: string;
}) {
  const [state, formAction] = useActionState(toggleUserList, null);
  useActionToast(state);

  return (
    <form action={formAction}>
      <input type="hidden" name="path" value={`/games/${gameSlug}`} />
      <input type="hidden" name="gameId" value={gameId} />
      <input type="hidden" name="listType" value={listType} />
      <SubmitButton className={className} pendingText={pendingText}>{children}</SubmitButton>
    </form>
  );
}

export function FollowCriticForm({
  criticSlug,
  criticId,
  children,
  className,
  pendingText,
  formClassName = "mt-5",
}: {
  criticSlug: string;
  criticId: number;
  children: React.ReactNode;
  className: string;
  pendingText: string;
  formClassName?: string;
}) {
  const [state, formAction] = useActionState(toggleFollowCritic, null);
  useActionToast(state);

  return (
    <form action={formAction} className={formClassName}>
      <input type="hidden" name="path" value={`/critics/${criticSlug}`} />
      <input type="hidden" name="criticId" value={criticId} />
      <SubmitButton className={className} pendingText={pendingText}>{children}</SubmitButton>
    </form>
  );
}
