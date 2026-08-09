import type { Accommodation } from "@/types/accommodation";

interface Props {
  stay: Accommodation;
  selected: boolean;
  onToggleCompare: (id: string) => void;
  tall?: boolean;
}

const badgeStyles: Record<string, string> = {
  "Best overall": "bg-sea text-white",
  "Best value": "bg-celadon text-white",
  "Best for cleanliness": "bg-ink text-white",
  "Best location": "bg-accent text-white",
};

export function AccommodationCard({
  stay,
  selected,
  onToggleCompare,
  tall = false,
}: Props) {
  return (
    <article className="masonry-item card-hover overflow-hidden rounded-[1.35rem] border border-[var(--line)] bg-white/80">
      <div className={`relative overflow-hidden ${tall ? "aspect-[4/5]" : "aspect-[5/4]"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={stay.image}
          alt={stay.imageAlt}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {(stay.badges ?? []).slice(0, 2).map((badge) => (
            <span
              key={badge}
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] ${badgeStyles[badge]}`}
            >
              {badge}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onToggleCompare(stay.id)}
          className={`absolute right-3 top-3 rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm transition ${
            selected
              ? "bg-sea text-white"
              : "bg-white/95 text-ink hover:bg-white"
          }`}
        >
          {selected ? "Comparing" : "Compare"}
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-sea">
              {stay.area} · {stay.type}
            </p>
            <h3 className="font-display mt-1 text-xl leading-tight text-ink">
              {stay.name}
            </h3>
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold text-ink">
              S${stay.nightlyPriceSgd}
            </p>
            <p className="text-[11px] text-ink-soft">/ night</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-soft">
          <span>★ {stay.reviewScore.toFixed(2)}</span>
          <span>Clean {stay.cleanliness.toFixed(1)}</span>
          <span>
            {stay.guests} guests · {stay.bedrooms} BR
          </span>
          {stay.city === "seoul" && stay.walkToHongdaeMin != null && (
            <span>{stay.walkToHongdaeMin} min to Hongdae Stn</span>
          )}
          {stay.city === "jeju" && stay.parking && (
            <span>{stay.parking} parking</span>
          )}
        </div>

        <p className="text-sm leading-relaxed text-ink-soft">
          {stay.whyItStandsOut}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {stay.amenities.slice(0, 4).map((amenity) => (
            <span
              key={amenity}
              className="rounded-full bg-mist px-2.5 py-1 text-[11px] text-ink-soft"
            >
              {amenity}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--line)] pt-3 text-xs">
          <span className="font-semibold text-ink">
            Best Choice {stay.scores.bestChoice.toFixed(1)}
          </span>
          <span className="text-ink-soft">{stay.bestFor}</span>
        </div>
      </div>
    </article>
  );
}
