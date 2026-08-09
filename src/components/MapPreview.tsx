import type { Accommodation } from "@/types/accommodation";

interface Props {
  stays: Accommodation[];
  city: "jeju" | "seoul" | "all";
}

export function MapPreview({ stays, city }: Props) {
  const jeju = stays.filter((s) => s.city === "jeju");
  const seoul = stays.filter((s) => s.city === "seoul");

  const showJeju = city === "all" || city === "jeju";
  const showSeoul = city === "all" || city === "seoul";

  return (
    <section id="map" className="mx-auto max-w-7xl px-6 py-16 md:px-10">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sea">
          Map preview
        </p>
        <h2 className="font-display mt-3 text-4xl tracking-[-0.02em] text-ink">
          Where the shortlist sits
        </h2>
        <p className="mt-3 text-base text-ink-soft">
          Stylized pins for Hongdae walks and Jeju driving bases — hover a pin
          for timing cues.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {showSeoul && (
          <div className="overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-white/75 p-4 shadow-[0_10px_30px_rgba(21,32,40,0.05)]">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-2xl">Seoul · Hongdae</h3>
              <span className="text-xs text-ink-soft">Walking times</span>
            </div>
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-[linear-gradient(160deg,#d9e4ea,#c5d5dc_40%,#b7c9c2)]">
              <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(21,32,40,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(21,32,40,0.08)_1px,transparent_1px)] [background-size:28px_28px]" />
              <div
                className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                style={{ left: "48%", top: "52%" }}
              >
                <span className="map-pulse absolute h-6 w-6 rounded-full bg-accent/40" />
                <span className="relative h-3 w-3 rounded-full bg-accent" />
                <span className="mt-1 rounded-full bg-ink px-2 py-0.5 text-[10px] font-semibold text-white">
                  Hongdae Stn
                </span>
              </div>
              {seoul.map((stay) => (
                <div
                  key={stay.id}
                  className="group absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${stay.mapX}%`, top: `${stay.mapY}%` }}
                >
                  <span className="block h-3 w-3 rounded-full border-2 border-white bg-sea shadow" />
                  <div className="pointer-events-none absolute left-1/2 top-4 hidden w-44 -translate-x-1/2 rounded-xl bg-white p-2 text-[11px] shadow-lg group-hover:block">
                    <p className="font-semibold text-ink">{stay.name}</p>
                    <p className="text-ink-soft">
                      {stay.walkToHongdaeMin} min walk to station
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {showJeju && (
          <div className="overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-white/75 p-4 shadow-[0_10px_30px_rgba(21,32,40,0.05)]">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-2xl">Jeju by region</h3>
              <span className="text-xs text-ink-soft">Drive from airport</span>
            </div>
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#bfd3c8,#8fad9d_35%,#6f8f9a_70%,#4f7380)]">
              <div className="absolute inset-[8%] rounded-[45%] border border-white/30 bg-white/10" />
              <div
                className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                style={{ left: "48%", top: "18%" }}
              >
                <span className="map-pulse absolute h-6 w-6 rounded-full bg-white/40" />
                <span className="relative h-3 w-3 rounded-full bg-white" />
                <span className="mt-1 rounded-full bg-ink px-2 py-0.5 text-[10px] font-semibold text-white">
                  Jeju Airport
                </span>
              </div>
              {jeju.map((stay) => (
                <div
                  key={stay.id}
                  className="group absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${stay.mapX}%`, top: `${stay.mapY}%` }}
                >
                  <span className="block h-3 w-3 rounded-full border-2 border-white bg-ink shadow" />
                  <div className="pointer-events-none absolute left-1/2 top-4 hidden w-48 -translate-x-1/2 rounded-xl bg-white p-2 text-[11px] shadow-lg group-hover:block">
                    <p className="font-semibold text-ink">{stay.name}</p>
                    <p className="text-ink-soft">
                      ~{stay.driveFromAirportMin} min drive from airport
                    </p>
                    <p className="text-ink-soft">{stay.jejuDistanceTag}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
