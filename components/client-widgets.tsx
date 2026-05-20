"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";

import { TASTE_DIMENSIONS, type TasteDimension, type TasteProfile } from "@/lib/taste";

const TASTE_LABELS: Record<TasteDimension, string> = {
  strategy: "Strategy",
  thematic: "Thematic",
  party: "Party",
  family: "Family",
  solo: "Solo",
  conflict: "Conflict",
};

function buildTasteData(profile: TasteProfile) {
  return TASTE_DIMENSIONS.map((dimension) => ({
    key: dimension,
    dimension: TASTE_LABELS[dimension],
    value: profile[dimension],
    fullMark: 100,
  }));
}

function summaryText(profile: TasteProfile) {
  const topDimensions = [...TASTE_DIMENSIONS]
    .sort((left, right) => profile[right] - profile[left])
    .slice(0, 2)
    .map((dimension) => `${TASTE_LABELS[dimension]} ${profile[dimension]}/100`);

  const allDimensions = TASTE_DIMENSIONS.map((dimension) => `${TASTE_LABELS[dimension]} ${profile[dimension]}/100`).join(", ");

  return `Top signals: ${topDimensions.join(" and ")}. Full breakdown: ${allDimensions}.`;
}

function TasteProfileSummary({
  profile,
  summaryId,
  visible,
  accent,
}: {
  profile: TasteProfile;
  summaryId: string;
  visible: boolean;
  accent: string;
}) {
  if (!visible) {
    return <p id={summaryId} className="sr-only">{summaryText(profile)}</p>;
  }

  const data = buildTasteData(profile);

  return (
    <div id={summaryId} className="mt-4 grid gap-3 sm:grid-cols-2">
      {data.map((item) => (
        <div key={item.key} className="rounded-[1.5rem] border border-slate-100 bg-slate-50 px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-slate-700">{item.dimension}</span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{item.value}/100</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
            <div className="h-full rounded-full" style={{ backgroundColor: accent, width: `${item.value}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function TasteChartPlaceholder({ label, descriptionId }: { label: string; descriptionId: string }) {
  return (
    <div className="h-72 w-full rounded-[1.5rem] bg-slate-50/90 p-6" role="img" aria-label={label} aria-describedby={descriptionId}>
      <div className="flex h-full flex-col items-center justify-center gap-5 rounded-[1.25rem] border border-dashed border-slate-200 bg-white/90">
        <div className="relative h-40 w-40 animate-pulse rounded-full border border-slate-200 bg-[radial-gradient(circle_at_center,_rgba(251,113,133,0.14),_transparent_62%)]">
          <div className="absolute inset-5 rounded-full border border-slate-200" />
          <div className="absolute inset-10 rounded-full border border-slate-200" />
          <div className="absolute inset-x-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-slate-200" />
          <div className="absolute inset-y-1/2 left-4 right-4 h-px -translate-y-1/2 bg-slate-200" />
        </div>
        <div className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
          Loading taste chart
        </div>
      </div>
    </div>
  );
}

export function TasteProfileChart({
  profile,
  accent = "#f43f5e",
  label = "Taste profile chart",
  showSummary = false,
}: {
  profile: TasteProfile;
  accent?: string;
  label?: string;
  showSummary?: boolean;
}) {
  const data = buildTasteData(profile);
  const descriptionId = useId();

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white/85 p-4 shadow-sm">
      <div className="h-72 w-full" role="img" aria-label={label} aria-describedby={descriptionId}>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} outerRadius="72%">
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="dimension" tick={{ fill: "#475569", fontSize: 12 }} />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar dataKey="value" stroke={accent} fill={accent} fillOpacity={0.28} strokeWidth={2.5} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <TasteProfileSummary profile={profile} summaryId={descriptionId} visible={showSummary} accent={accent} />
    </div>
  );
}

/** Lazy-loaded wrapper that only renders the full RadarChart when visible in the viewport. */
export function LazyTasteProfileChart({
  profile,
  accent = "#f43f5e",
  label = "Taste profile chart",
  showSummary = false,
}: {
  profile: TasteProfile;
  accent?: string;
  label?: string;
  showSummary?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const descriptionId = useId();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!isVisible) {
    return (
      <div ref={containerRef} className="rounded-[2rem] border border-slate-200 bg-white/85 p-4 shadow-sm">
        <TasteChartPlaceholder label={label} descriptionId={descriptionId} />
        <TasteProfileSummary profile={profile} summaryId={descriptionId} visible={showSummary} accent={accent} />
      </div>
    );
  }

  return <TasteProfileChart profile={profile} accent={accent} label={label} showSummary={showSummary} />;
}
