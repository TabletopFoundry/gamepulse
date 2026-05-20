export type CriticMatchSignal = {
  label: string;
  overlapSummary: string;
  detail: string;
};

export function getCriticMatchSignal(overlapCount: number): CriticMatchSignal {
  if (overlapCount >= 7) {
    return {
      label: "Deep overlap",
      overlapSummary: `${overlapCount} shared ratings`,
      detail: `Built from ${overlapCount} shared ratings, so this taste-fit score has meaningful head-to-head history behind it.`,
    };
  }

  if (overlapCount >= 4) {
    return {
      label: "Growing overlap",
      overlapSummary: `${overlapCount} shared ratings`,
      detail: `Built from ${overlapCount} shared ratings plus taste-profile similarity, with enough history to read as a solid directional signal.`,
    };
  }

  if (overlapCount >= 2) {
    return {
      label: "Early signal",
      overlapSummary: `${overlapCount} shared ratings`,
      detail: `Only ${overlapCount} shared ratings back this score, so it still leans heavily on broader taste-profile similarity.`,
    };
  }

  if (overlapCount === 1) {
    return {
      label: "Single-game preview",
      overlapSummary: "1 shared rating",
      detail: "Just 1 shared rating supports this score, so treat it as an early taste-fit preview rather than a settled match.",
    };
  }

  return {
    label: "Profile-only preview",
    overlapSummary: "No shared ratings yet",
    detail: "No shared ratings back this score yet, so it is entirely a profile-similarity preview.",
  };
}
