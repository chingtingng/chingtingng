export function Hero() {
  return (
    <header className="relative min-h-[88vh] overflow-hidden text-white">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?auto=format&fit=crop&w=2000&q=80"
          alt="Soft coastal light over Korean landscape"
          className="hero-pan h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(21,32,40,0.82)_0%,rgba(36,73,85,0.55)_48%,rgba(21,32,40,0.35)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(216,207,192,0.2),transparent_40%)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-end px-6 pb-16 pt-10 md:px-10 md:pb-20">
        <nav className="absolute left-6 right-6 top-8 flex items-center justify-between md:left-10 md:right-10">
          <p className="font-display text-lg tracking-[0.02em] text-white/90">
            Stayboard
          </p>
          <div className="flex gap-5 text-sm text-white/75">
            <a href="#recommended" className="transition hover:text-white">
              Picks
            </a>
            <a href="#board" className="transition hover:text-white">
              Board
            </a>
            <a href="#map" className="transition hover:text-white">
              Map
            </a>
          </div>
        </nav>

        <div className="max-w-3xl">
          <p className="animate-rise font-display text-5xl leading-[0.95] tracking-[-0.03em] text-white sm:text-6xl md:text-7xl lg:text-8xl">
            Seoul &amp; Jeju
          </p>
          <h1 className="animate-rise animate-rise-delay-1 mt-5 max-w-xl text-xl font-medium leading-snug text-white/92 sm:text-2xl">
            A Pinterest-style shortlist for your November Korea trip.
          </h1>
          <p className="animate-rise animate-rise-delay-2 mt-4 max-w-lg text-base leading-relaxed text-white/75">
            Clean stays, easy Hongdae walks, and Jeju homes with real parking —
            ranked for a group that wants comfort without the clutter.
          </p>
          <div className="animate-rise animate-rise-delay-3 mt-8 flex flex-wrap gap-3">
            <a
              href="#recommended"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-mist"
            >
              See recommended picks
            </a>
            <a
              href="#board"
              className="rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/18"
            >
              Browse the board
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
