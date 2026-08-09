import type { Accommodation, Filters, SortOption } from "@/types/accommodation";
import { groupSuitabilityScore, parkingRank } from "@/lib/scoring";

function matchesPrice(price: number, band: string): boolean {
  switch (band) {
    case "under-120":
      return price < 120;
    case "120-180":
      return price >= 120 && price <= 180;
    case "180-250":
      return price > 180 && price <= 250;
    case "250-plus":
      return price > 250;
    default:
      return true;
  }
}

function matchesDistance(a: Accommodation, distance: string): boolean {
  if (distance === "all") return true;

  if (a.city === "seoul") {
    return a.seoulWalkBand === distance;
  }

  return a.jejuDistanceTag === distance;
}

export function filterAccommodations(
  items: Accommodation[],
  filters: Filters,
): Accommodation[] {
  return items.filter((a) => {
    if (filters.cityTab !== "all" && a.city !== filters.cityTab) return false;
    if (filters.location !== "all" && a.area !== filters.location) return false;
    if (filters.type !== "all" && a.type !== filters.type) return false;
    if (!matchesPrice(a.nightlyPriceSgd, filters.price)) return false;
    if (!matchesDistance(a, filters.distance)) return false;
    return true;
  });
}

export function sortAccommodations(
  items: Accommodation[],
  sort: SortOption,
): Accommodation[] {
  const sorted = [...items];

  switch (sort) {
    case "best-overall":
      return sorted.sort(
        (a, b) => b.scores.bestChoice - a.scores.bestChoice,
      );
    case "cleanliness":
      return sorted.sort(
        (a, b) => b.scores.cleanliness - a.scores.cleanliness,
      );
    case "price-asc":
      return sorted.sort((a, b) => a.nightlyPriceSgd - b.nightlyPriceSgd);
    case "price-desc":
      return sorted.sort((a, b) => b.nightlyPriceSgd - a.nightlyPriceSgd);
    case "distance-hongdae":
      return sorted.sort((a, b) => {
        const aw = a.walkToHongdaeMin ?? Number.POSITIVE_INFINITY;
        const bw = b.walkToHongdaeMin ?? Number.POSITIVE_INFINITY;
        return aw - bw;
      });
    case "review-score":
      return sorted.sort((a, b) => b.reviewScore - a.reviewScore);
    case "parking":
      return sorted.sort((a, b) => parkingRank(b) - parkingRank(a));
    case "group-suitability":
      return sorted.sort(
        (a, b) => groupSuitabilityScore(b) - groupSuitabilityScore(a),
      );
    default:
      return sorted;
  }
}
