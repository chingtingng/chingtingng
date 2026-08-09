import type { ReactNode } from "react";
import type {
  AccommodationType,
  Area,
  Filters,
  SortOption,
} from "@/types/accommodation";

interface Props {
  filters: Filters;
  onChange: (next: Filters) => void;
  resultCount: number;
}

const areas: Array<Area | "all"> = [
  "all",
  "Hongdae",
  "Hapjeong",
  "Yeonnam-dong",
  "Sinchon",
  "Jeju City",
  "Aewol",
  "Seogwipo",
  "Jungmun",
  "Hallim",
];

const types: Array<AccommodationType | "all"> = [
  "all",
  "Hotel",
  "Airbnb",
  "Apartment",
  "Guesthouse",
  "Villa",
];

const seoulDistances = [
  "all",
  "<5 min walk",
  "5–10 min",
  "10–15 min",
  "15+ min",
];

const jejuDistances = [
  "all",
  "Near airport",
  "Near west coast",
  "Near south coast",
  "Near major attractions",
];

const sorts: { value: SortOption; label: string }[] = [
  { value: "best-overall", label: "Best overall" },
  { value: "cleanliness", label: "Cleanliness" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "distance-hongdae", label: "Distance to Hongdae Station" },
  { value: "review-score", label: "Review score" },
  { value: "parking", label: "Parking convenience" },
  { value: "group-suitability", label: "Group suitability" },
];

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="flex min-w-[140px] flex-1 flex-col gap-1.5">
      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft/70">
        {label}
      </span>
      {children}
    </label>
  );
}

export function FilterBar({ filters, onChange, resultCount }: Props) {
  const distanceOptions =
    filters.cityTab === "jeju"
      ? jejuDistances
      : filters.cityTab === "seoul"
        ? seoulDistances
        : ["all", ...seoulDistances.slice(1), ...jejuDistances.slice(1)];

  return (
    <div className="sticky-bar sticky top-0 z-40">
      <div className="mx-auto max-w-7xl px-6 py-4 md:px-10">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {(
              [
                ["all", "All stays"],
                ["jeju", "Jeju"],
                ["seoul", "Seoul"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() =>
                  onChange({
                    ...filters,
                    cityTab: value,
                    distance: "all",
                    location: "all",
                  })
                }
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  filters.cityTab === value
                    ? "bg-ink text-white"
                    : "bg-white/70 text-ink-soft hover:bg-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="text-sm text-ink-soft">
            {resultCount} stay{resultCount === 1 ? "" : "s"}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <Field label="Location">
            <select
              className="select-field w-full rounded-xl border border-[var(--line)] bg-white/90 px-3 py-2.5 pr-8 text-sm outline-none focus:border-sea"
              value={filters.location}
              onChange={(e) =>
                onChange({
                  ...filters,
                  location: e.target.value as Area | "all",
                })
              }
            >
              {areas.map((area) => (
                <option key={area} value={area}>
                  {area === "all" ? "All areas" : area}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Distance">
            <select
              className="select-field w-full rounded-xl border border-[var(--line)] bg-white/90 px-3 py-2.5 pr-8 text-sm outline-none focus:border-sea"
              value={filters.distance}
              onChange={(e) =>
                onChange({ ...filters, distance: e.target.value })
              }
            >
              {distanceOptions.map((d) => (
                <option key={d} value={d}>
                  {d === "all" ? "Any distance" : d}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Price">
            <select
              className="select-field w-full rounded-xl border border-[var(--line)] bg-white/90 px-3 py-2.5 pr-8 text-sm outline-none focus:border-sea"
              value={filters.price}
              onChange={(e) => onChange({ ...filters, price: e.target.value })}
            >
              <option value="all">Any price</option>
              <option value="under-120">Under S$120</option>
              <option value="120-180">S$120–180</option>
              <option value="180-250">S$180–250</option>
              <option value="250-plus">S$250+</option>
            </select>
          </Field>

          <Field label="Type">
            <select
              className="select-field w-full rounded-xl border border-[var(--line)] bg-white/90 px-3 py-2.5 pr-8 text-sm outline-none focus:border-sea"
              value={filters.type}
              onChange={(e) =>
                onChange({
                  ...filters,
                  type: e.target.value as AccommodationType | "all",
                })
              }
            >
              {types.map((t) => (
                <option key={t} value={t}>
                  {t === "all" ? "All types" : t}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Sort">
            <select
              className="select-field w-full rounded-xl border border-[var(--line)] bg-white/90 px-3 py-2.5 pr-8 text-sm outline-none focus:border-sea"
              value={filters.sort}
              onChange={(e) =>
                onChange({
                  ...filters,
                  sort: e.target.value as SortOption,
                })
              }
            >
              {sorts.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </div>
    </div>
  );
}
