import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { BARBERS, INSTAGRAM_SHOWCASE, type Barber } from '../data/barbers';

interface InstagramFeedSectionProps {
  onSelectBarber: (barber: Barber) => void;
}

const HANDLE_FILTERS = [
  'All',
  '@richh.blendz',
  '@kydrian2klean',
  '@ceeskuttz',
  '@kingchriscutz',
  '@joboybarbering',
] as const;

export function InstagramFeedSection({
  onSelectBarber,
}: InstagramFeedSectionProps) {
  const [selectedHandle, setSelectedHandle] =
    useState<(typeof HANDLE_FILTERS)[number]>('All');

  const items = useMemo(
    () =>
      selectedHandle === 'All'
        ? INSTAGRAM_SHOWCASE
        : INSTAGRAM_SHOWCASE.filter((item) => item.handle === selectedHandle),
    [selectedHandle],
  );

  return (
    <section
      id="instagram-cuts"
      aria-labelledby="instagram-cuts-heading"
      className="w-full bg-black border-t border-white/[0.08] py-16 sm:py-24 px-5 sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="text-[11px] tracking-[0.14em] text-white/50 uppercase">
              Barber Portfolio · Instagram Reels &amp; Cuts
            </p>
            <h2
              id="instagram-cuts-heading"
              className="mt-2 font-heading text-[28px] sm:text-[34px] font-normal tracking-[0.04em] text-white"
            >
              Featured Barber Work
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter Instagram posts by barber"
            className="flex flex-wrap items-center gap-2"
          >
            {HANDLE_FILTERS.map((handle) => {
              const active = handle === selectedHandle;
              return (
                <button
                  key={handle}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedHandle(handle)}
                  className={`px-3.5 py-2 text-[12px] tracking-[0.05em] border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-black border-white font-medium'
                      : 'bg-black text-white/70 border-white/20 hover:border-white/60 hover:text-white'
                  }`}
                >
                  {handle}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => {
            const matchedBarber = item.barberId
              ? BARBERS.find((b) => b.id === item.barberId)
              : undefined;

            return (
              <article
                key={item.id}
                className="border border-white/15 bg-black flex flex-col overflow-hidden"
              >
                <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-3 bg-neutral-950">
                  <div className="min-w-0">
                    <div className="font-heading text-[15px] tracking-[0.05em] text-white truncate">
                      {item.barberName}
                    </div>
                    <div className="text-[12px] text-white/55 truncate">
                      {item.handle} · {item.type}
                    </div>
                  </div>

                  {matchedBarber ? (
                    <button
                      type="button"
                      onClick={() => onSelectBarber(matchedBarber)}
                      className="inline-flex items-center gap-1.5 bg-white text-black px-3 py-1.5 text-[11px] tracking-[0.08em] uppercase hover:bg-white/90 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Book
                      <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
                    </button>
                  ) : (
                    <a
                      href={item.permalink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-white/25 text-white/80 hover:text-white hover:border-white px-3 py-1.5 text-[11px] tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0"
                    >
                      IG
                      <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                    </a>
                  )}
                </div>

                <div className="w-full h-[560px] bg-white overflow-hidden">
                  <iframe
                    src={item.embedUrl}
                    title={`${item.barberName} (${item.handle}) Instagram ${item.type}`}
                    loading="lazy"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
