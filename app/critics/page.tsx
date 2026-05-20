import Link from "next/link";
import { Heart } from "lucide-react";
import type { Metadata } from "next";

import { FollowCriticForm } from "@/components/action-forms";
import { LazyTasteProfileChart } from "@/components/client-widgets";
import { CriticAvatar, PageShell, SectionHeading } from "@/components/gamepulse-ui";
import { getCriticDirectory } from "@/lib/gamepulse";
import { getCriticMatchSignal } from "@/lib/match-signal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Critics Directory",
  description: "Find board game critics ranked by taste fit with your profile, with clear overlap context behind every match score.",
  openGraph: { title: "Critics Directory — GamePulse", description: "Find the critics that match your taste." },
};

export default async function CriticsDirectoryPage() {
  const critics = await getCriticDirectory();

  return (
    <PageShell>
      <section className="rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-900/15 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-rose-300">Critic profiles</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Find the voices that best match your taste.</h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">Every critic card now pairs its taste-fit percentage with overlap context, so you can see how much shared rating history actually backs the score.</p>
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Your critics"
          title="Ranked by overall taste fit"
          description="Percentages blend shared ratings and taste-profile similarity. Each card now shows how much overlap supports the score."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {critics.map((critic) => {
            const matchSignal = getCriticMatchSignal(critic.overlapCount);

            return (
              <article key={critic.slug} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <CriticAvatar initials={critic.avatar} />
                    <div>
                      <p className="text-lg font-semibold text-slate-950">{critic.name}</p>
                      <p className="text-sm text-slate-500">{critic.outlet} · {critic.platform}</p>
                      <p className="mt-2 text-sm text-slate-600">{critic.bio}</p>
                    </div>
                  </div>
                  <div className="rounded-full bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-600">{critic.matchPercent}% taste fit</div>
                </div>
                <div className="mt-5"><LazyTasteProfileChart profile={critic.tasteProfile} accent="#fb7185" label={`${critic.name} taste profile`} /></div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">{matchSignal.label}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">{matchSignal.overlapSummary}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">{matchSignal.detail}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {critic.topGenres.map((genre) => <span key={genre} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">{genre}</span>)}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <FollowCriticForm
                    criticSlug={critic.slug}
                    criticId={critic.id}
                    formClassName="mt-0"
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${critic.followed ? "bg-rose-500 text-white" : "border border-slate-300 text-slate-700"}`}
                    pendingText={critic.followed ? "Unfollowing…" : "Following…"}
                  >
                    <Heart className="h-4 w-4" />
                    {critic.followed ? "Following" : "Follow critic"}
                  </FollowCriticForm>
                  <Link href={`/critics/${critic.slug}`} className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white">Open profile</Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
