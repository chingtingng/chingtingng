import type { Accommodation } from "@/types/accommodation";

/** Weighted Best Choice score used across the board. */
export function computeBestChoice(scores: {
  cleanliness: number;
  location: number;
  value: number;
  space: number;
  reviews: number;
}): number {
  const total =
    scores.cleanliness * 0.4 +
    scores.location * 0.25 +
    scores.value * 0.15 +
    scores.space * 0.1 +
    scores.reviews * 0.1;
  return Math.round(total * 10) / 10;
}

export function applyHighlightBadges(
  items: Accommodation[],
): Accommodation[] {
  const cloned = items.map((a) => ({ ...a, badges: [...(a.badges ?? [])] }));

  const apply = (pool: Accommodation[]) => {
    if (pool.length === 0) return;

    const bestOverall = [...pool].sort(
      (a, b) => b.scores.bestChoice - a.scores.bestChoice,
    )[0];
    const bestClean = [...pool].sort(
      (a, b) =>
        b.scores.cleanliness - a.scores.cleanliness ||
        b.scores.bestChoice - a.scores.bestChoice,
    )[0];
    const bestLocation = [...pool].sort(
      (a, b) =>
        b.scores.location - a.scores.location ||
        b.scores.bestChoice - a.scores.bestChoice,
    )[0];
    const valuePool = pool.filter((a) => a.scores.cleanliness >= 8.5);
    const bestValue = [...(valuePool.length ? valuePool : pool)].sort(
      (a, b) =>
        b.scores.value - a.scores.value ||
        a.nightlyPriceSgd - b.nightlyPriceSgd,
    )[0];

    const mark = (
      item: Accommodation,
      badge: NonNullable<Accommodation["badges"]>[number],
    ) => {
      const badges = item.badges ?? [];
      if (!badges.includes(badge)) badges.push(badge);
      item.badges = badges;
    };

    mark(bestOverall, "Best overall");
    mark(bestValue, "Best value");
    mark(bestClean, "Best for cleanliness");
    mark(bestLocation, "Best location");
  };

  apply(cloned.filter((a) => a.city === "jeju"));
  apply(cloned.filter((a) => a.city === "seoul"));
  return cloned;
}

export function groupSuitabilityScore(a: Accommodation): number {
  const target = a.city === "jeju" ? 5 : 4;
  const capacityFit = Math.min(a.guests / target, 1.2) * 4;
  return a.scores.space * 0.45 + capacityFit * 0.35 + a.bedrooms * 0.8;
}

export function parkingRank(a: Accommodation): number {
  switch (a.parking) {
    case "Free":
      return 4;
    case "Paid":
      return 3;
    case "Street":
      return 2;
    case "None":
      return 1;
    default:
      return 0;
  }
}
