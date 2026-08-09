import type { Accommodation } from "@/types/accommodation";

interface Props {
  stays: Accommodation[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function ComparisonPanel({ stays, onRemove, onClear }: Props) {
  if (stays.length === 0) return null;

  const rows: { label: string; get: (s: Accommodation) => string }[] = [
    {
      label: "Price",
      get: (s) => `S$${s.nightlyPriceSgd}/night`,
    },
    { label: "Bedrooms", get: (s) => String(s.bedrooms) },
    { label: "Bathrooms", get: (s) => String(s.bathrooms) },
    { label: "Beds", get: (s) => String(s.beds) },
    {
      label: "Station distance",
      get: (s) =>
        s.city === "seoul" && s.walkToHongdaeMin != null
          ? `${s.walkToHongdaeMin} min walk`
          : "—",
    },
    {
      label: "Parking",
      get: (s) => s.parking ?? "N/A (Seoul)",
    },
    { label: "Check-in", get: (s) => s.checkIn },
    { label: "Cancellation", get: (s) => s.cancellation },
    {
      label: "Cleanliness score",
      get: (s) => s.cleanliness.toFixed(1),
    },
    { label: "Best for", get: (s) => s.bestFor },
  ];

  return (
    <div className="compare-enter fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--line)] bg-white/95 shadow-[0_-12px_40px_rgba(21,32,40,0.12)] backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-4 md:px-10">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sea">
              Compare up to 3
            </p>
            <h3 className="font-display text-xl text-ink">
              {stays.length} selected
            </h3>
          </div>
          <button
            type="button"
            onClick={onClear}
            className="rounded-full bg-mist px-4 py-2 text-sm font-semibold text-ink hover:bg-sea/15"
          >
            Clear
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-x-3 text-left text-sm">
            <thead>
              <tr>
                <th className="sticky left-0 bg-white/95 py-2 pr-3 text-xs uppercase tracking-[0.12em] text-ink-soft">
                  Detail
                </th>
                {stays.map((stay) => (
                  <th key={stay.id} className="min-w-[180px] py-2 align-bottom">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-base leading-tight text-ink">
                          {stay.name}
                        </p>
                        <p className="text-xs text-ink-soft">{stay.area}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(stay.id)}
                        className="text-xs text-ink-soft hover:text-accent"
                        aria-label={`Remove ${stay.name}`}
                      >
                        ✕
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-t border-[var(--line)]">
                  <th className="sticky left-0 bg-white/95 py-2 pr-3 text-xs font-semibold text-ink-soft">
                    {row.label}
                  </th>
                  {stays.map((stay) => (
                    <td key={`${stay.id}-${row.label}`} className="py-2 text-ink">
                      {row.get(stay)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
