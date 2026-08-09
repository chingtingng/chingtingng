"use client";

import { useMemo, useState, useTransition } from "react";
import { accommodations } from "@/data/accommodations";
import { filterAccommodations, sortAccommodations } from "@/lib/filters";
import type { Filters } from "@/types/accommodation";
import { Hero } from "@/components/Hero";
import { RecommendedPicks } from "@/components/RecommendedPicks";
import { FilterBar } from "@/components/FilterBar";
import { AccommodationCard } from "@/components/AccommodationCard";
import { MapPreview } from "@/components/MapPreview";
import { ComparisonPanel } from "@/components/ComparisonPanel";

const initialFilters: Filters = {
  location: "all",
  distance: "all",
  price: "all",
  type: "all",
  cityTab: "all",
  sort: "best-overall",
};

export function StayBoard() {
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [, startTransition] = useTransition();

  const recommendedJeju = useMemo(
    () =>
      accommodations
        .filter((a) => a.city === "jeju" && a.recommended)
        .sort((a, b) => b.scores.bestChoice - a.scores.bestChoice)
        .slice(0, 3),
    [],
  );

  const recommendedSeoul = useMemo(
    () =>
      accommodations
        .filter((a) => a.city === "seoul" && a.recommended)
        .sort((a, b) => b.scores.bestChoice - a.scores.bestChoice)
        .slice(0, 3),
    [],
  );

  const visible = useMemo(() => {
    const filtered = filterAccommodations(accommodations, filters);
    return sortAccommodations(filtered, filters.sort);
  }, [filters]);

  const selectedStays = useMemo(
    () =>
      selectedIds
        .map((id) => accommodations.find((a) => a.id === id))
        .filter(Boolean) as typeof accommodations,
    [selectedIds],
  );

  const toggleCompare = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const handleFilterChange = (next: Filters) => {
    startTransition(() => setFilters(next));
  };

  return (
    <div className={selectedStays.length ? "pb-72" : ""}>
      <Hero />

      <RecommendedPicks
        jeju={recommendedJeju}
        seoul={recommendedSeoul}
        onSelect={toggleCompare}
        selectedIds={selectedIds}
      />

      <section id="board" className="scroll-mt-28">
        <div className="mx-auto max-w-7xl px-6 pb-4 md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sea">
            Discovery board
          </p>
          <h2 className="font-display mt-3 text-4xl tracking-[-0.02em] text-ink md:text-5xl">
            Shortlist like a mood board
          </h2>
          <p className="mt-3 max-w-2xl text-base text-ink-soft">
            Filter by area, walking or driving convenience, price, and stay
            type. Scores weight cleanliness first (40%), then location, value,
            space, and reviews.
          </p>
        </div>

        <FilterBar
          filters={filters}
          onChange={handleFilterChange}
          resultCount={visible.length}
        />

        <div className="mx-auto max-w-7xl px-6 py-8 md:px-10">
          {visible.length === 0 ? (
            <div className="rounded-[1.5rem] border border-dashed border-[var(--line)] bg-white/60 px-6 py-16 text-center">
              <p className="font-display text-2xl text-ink">No stays match</p>
              <p className="mt-2 text-ink-soft">
                Try widening price, distance, or switching city tabs.
              </p>
            </div>
          ) : (
            <div className="masonry">
              {visible.map((stay, index) => (
                <AccommodationCard
                  key={stay.id}
                  stay={stay}
                  selected={selectedIds.includes(stay.id)}
                  onToggleCompare={toggleCompare}
                  tall={index % 5 === 1 || index % 5 === 3}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <MapPreview
        stays={filters.cityTab === "all" ? accommodations : visible}
        city={filters.cityTab}
      />

      <footer className="border-t border-[var(--line)] px-6 py-10 text-center text-sm text-ink-soft md:px-10">
        <p className="font-display text-lg text-ink">Seoul &amp; Jeju Stayboard</p>
        <p className="mt-2">
          Prices in SGD are estimates for planning · November 2026 trip · Select
          up to 3 stays to compare
        </p>
      </footer>

      <ComparisonPanel
        stays={selectedStays}
        onRemove={(id) =>
          setSelectedIds((prev) => prev.filter((x) => x !== id))
        }
        onClear={() => setSelectedIds([])}
      />
    </div>
  );
}
