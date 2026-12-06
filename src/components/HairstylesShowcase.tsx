import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CUT_DISCIPLINES,
  HAIRSTYLE_REELS,
  type HairstyleReel,
} from '../data/barbers';

interface HairstylesShowcaseProps {
  onSelectReel: (reel: HairstyleReel) => void;
  onBookStyle: (serviceId: string, styleTitle: string) => void;
}

const STYLE_FILTERS: Array<'All' | HairstyleReel['category']> = [
  'All',
  'Mid Taper',
  'Burst & Mullet',
  'Natural Crop',
];

export function HairstylesShowcase({
  onSelectReel,
  onBookStyle,
}: HairstylesShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | HairstyleReel['category']>('All');
  const [activeDisciplineNumber, setActiveDisciplineNumber] = useState(
    CUT_DISCIPLINES[0].number,
  );

  const visibleReels = useMemo(
    () =>
      activeFilter === 'All'
        ? HAIRSTYLE_REELS
        : HAIRSTYLE_REELS.filter((reel) => reel.category === activeFilter),
    [activeFilter],
  );

  const activeDiscipline =
    CUT_DISCIPLINES.find((d) => d.number === activeDisciplineNumber) ??
    CUT_DISCIPLINES[0];

  return (
    <>
      {/* Part 1: Filterable Haircut Reels Archive */}
      <section
        id="hairstyles"
        aria-labelledby="hairstyles-heading"
        className="w-full bg-black border-t border-white/[0.08] py-16 sm:py-24 px-5 sm:px-10 lg:px-14 scroll-mt-4"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <p className="text-[11px] tracking-[0.14em] text-white/50 uppercase">
                Fresh Off The Chair · Studio Cuts
              </p>
              <h2
                id="hairstyles-heading"
                className="mt-2 font-heading text-[28px] sm:text-[34px] font-normal tracking-[0.04em] text-white"
              >
                Hairstyles &amp; Cut Archive
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter hairstyles by category"
              className="flex flex-wrap items-center gap-2"
            >
              {STYLE_FILTERS.map((filter) => {
                const selected = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-4 py-2 text-[12px] tracking-[0.08em] uppercase border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-white text-black border-white font-medium'
                        : 'bg-black text-white/70 border-white/20 hover:border-white/60 hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Column Clean Video Grid (zero overlays or buttons inside video frame) */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleReels.map((reel) => (
              <article
                key={reel.id}
                className="group border border-white/10 bg-black flex flex-col justify-between overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => onSelectReel(reel)}
                  aria-label={`Open ${reel.title} page`}
                  className="w-full aspect-[9/14] bg-neutral-950 overflow-hidden cursor-pointer block"
                >
                  <video
                    src={reel.videoUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="p-5 border-t border-white/10 flex items-center justify-between gap-4 bg-black">
                  <button
                    type="button"
                    onClick={() => onSelectReel(reel)}
                    className="text-left min-w-0 cursor-pointer"
                  >
                    <p className="text-[11px] tracking-[0.12em] uppercase text-white/45 tabular-nums">
                      {reel.number} · {reel.category}
                    </p>
                    <h3 className="mt-1 font-heading text-[18px] font-normal tracking-[0.04em] text-white group-hover:underline underline-offset-4 truncate">
                      {reel.title}
                    </h3>
                  </button>

                  <button
                    type="button"
                    onClick={() => onBookStyle(reel.serviceId, reel.title)}
                    className="inline-flex items-center gap-1.5 text-[11.5px] tracking-[0.08em] uppercase text-white/75 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Book
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Part 2: Find Your Style (4-Discipline Interactive Selector) */}
      <section
        aria-labelledby="disciplines-heading"
        className="w-full bg-black border-t border-white/[0.08] py-16 sm:py-24 px-5 sm:px-10 lg:px-14"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10">
            <p className="text-[11px] tracking-[0.14em] text-white/50 uppercase">
              Signature Craft · Four Disciplines
            </p>
            <h2
              id="disciplines-heading"
              className="mt-2 font-heading text-[28px] sm:text-[34px] font-normal tracking-[0.04em] text-white"
            >
              Find Your Style
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Interactive Discipline Rows */}
            <div className="lg:col-span-7 border-t border-white/15">
              {CUT_DISCIPLINES.map((item) => {
                const active = item.number === activeDiscipline.number;
                return (
                  <button
                    key={item.number}
                    type="button"
                    onMouseEnter={() => setActiveDisciplineNumber(item.number)}
                    onFocus={() => setActiveDisciplineNumber(item.number)}
                    onClick={() => setActiveDisciplineNumber(item.number)}
                    aria-pressed={active}
                    className={`w-full text-left py-6 px-4 sm:px-5 border-b border-white/15 transition-colors cursor-pointer flex items-start justify-between gap-5 ${
                      active
                        ? 'bg-white text-black'
                        : 'bg-black text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:gap-6 min-w-0">
                      <span
                        className={`text-[12px] tracking-[0.1em] tabular-nums pt-1.5 shrink-0 ${
                          active ? 'text-black/60 font-medium' : 'text-white/45'
                        }`}
                      >
                        {item.number}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-heading text-[20px] sm:text-[24px] font-normal tracking-[0.03em]">
                          {item.title}
                        </h3>
                        <p
                          className={`mt-1.5 text-[12px] tracking-[0.06em] uppercase ${
                            active ? 'text-black/70' : 'text-white/55'
                          }`}
                        >
                          {item.capabilities.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`w-5 h-5 shrink-0 mt-1 transition-transform ${
                        active ? 'text-black translate-x-0.5 -translate-y-0.5' : 'text-white/40'
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Clean Preview Card (zero text overlaid inside frame) */}
            <div className="lg:col-span-5 border border-white/15 bg-neutral-950 overflow-hidden">
              <div className="aspect-[4/3] w-full bg-black overflow-hidden">
                {activeDiscipline.videoUrl ? (
                  <video
                    key={activeDiscipline.videoUrl}
                    src={activeDiscipline.videoUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <img
                    src={activeDiscipline.posterUrl}
                    alt={activeDiscipline.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                )}
              </div>

              <div className="p-6 sm:p-7 space-y-5 bg-black border-t border-white/10">
                <p className="text-[11.5px] tracking-[0.12em] uppercase text-white/50 tabular-nums">
                  {activeDiscipline.typicalRate}
                </p>
                <p className="text-[14px] leading-relaxed text-white/75">
                  {activeDiscipline.description}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onBookStyle(activeDiscipline.serviceId, activeDiscipline.title)
                    }
                    className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 text-[12.5px] tracking-[0.08em] uppercase hover:bg-white/90 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Book This Style
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
