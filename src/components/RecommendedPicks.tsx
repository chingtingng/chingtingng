import type { Accommodation } from "@/types/accommodation";
import { tripMeta } from "@/data/accommodations";

interface Props {
  jeju: Accommodation[];
  seoul: Accommodation[];
  onSelect: (id: string) => void;
  selectedIds: string[];
}

function PickCard({
  stay,
  onSelect,
  selected,
  index,
}: {
  stay: Accommodation;
  onSelect: (id: string) => void;
  selected: boolean;
  index: number;
}) {
  return (
    <article
      className="group relative overflow-hidden rounded-[1.4rem] border border-[var(--line)] bg-white/70 shadow-[0_10px_30px_rgba(21,32,40,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow)]"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className="relative aspect-[5/3] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={stay.image}
          alt={stay.imageAlt}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
          <div>
            <p className="font-display text-xl text-white">{stay.name}</p>
            <p className="text-xs text-white/80">
              {stay.area} · S${stay.nightlyPriceSgd}/night
            </p>
          </div>
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-ink">
            {stay.scores.bestChoice.toFixed(1)}
          </span>
        </div>
      </div>
      <div className="space-y-3 p-4">
        <p className="text-sm leading-relaxed text-ink-soft">
          {stay.recommendationReason}
        </p>
        <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.08em] text-sea-deep/80">
          <span>Clean {stay.cleanliness}</span>
          <span>·</span>
          <span>
            {stay.bedrooms} BR · {stay.guests} guests
          </span>
          {stay.city === "jeju" ? (
            <>
              <span>·</span>
              <span>{stay.parking} parking</span>
            </>
          ) : (
            <>
              <span>·</span>
              <span>{stay.walkToHongdaeMin} min walk</span>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={() => onSelect(stay.id)}
          className={`w-full rounded-full px-4 py-2.5 text-sm font-semibold transition ${
            selected
              ? "bg-sea text-white"
              : "bg-mist text-ink hover:bg-sea/15"
          }`}
        >
          {selected ? "Selected for compare" : "Add to compare"}
        </button>
      </div>
    </article>
  );
}

export function RecommendedPicks({
  jeju,
  seoul,
  onSelect,
  selectedIds,
}: Props) {
  return (
    <section id="recommended" className="mx-auto max-w-7xl px-6 py-16 md:px-10">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sea">
          Recommended itinerary picks
        </p>
        <h2 className="font-display mt-3 text-4xl tracking-[-0.02em] text-ink md:text-5xl">
          Best fits for your dates
        </h2>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">
          Top three for Jeju ({tripMeta.jeju.dates}, {tripMeta.jeju.guests}{" "}
          guests) and Seoul ({tripMeta.seoul.dates}, {tripMeta.seoul.guests}{" "}
          guests), ranked for cleanliness, convenience, and group comfort.
        </p>
      </div>

      <div className="space-y-12">
        <div>
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl text-ink">Jeju</h3>
            <p className="text-sm text-ink-soft">{tripMeta.jeju.notes}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {jeju.map((stay, i) => (
              <PickCard
                key={stay.id}
                stay={stay}
                index={i}
                onSelect={onSelect}
                selected={selectedIds.includes(stay.id)}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl text-ink">Seoul · Hongdae</h3>
            <p className="text-sm text-ink-soft">{tripMeta.seoul.notes}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {seoul.map((stay, i) => (
              <PickCard
                key={stay.id}
                stay={stay}
                index={i}
                onSelect={onSelect}
                selected={selectedIds.includes(stay.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
