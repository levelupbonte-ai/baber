import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { BARBERS, type Barber } from '../data/barbers';
import { searchBarbers } from '../utils/bookingLogic';

interface SearchViewProps {
  onBack: () => void;
  onSelectBarber: (barber: Barber) => void;
}

export function SearchView({ onBack, onSelectBarber }: SearchViewProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const matches = searchBarbers(query, BARBERS);

  return (
    <section className="mx-auto max-w-[920px] px-5 sm:px-10 py-12 sm:py-16">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-[12px] tracking-[0.1em] uppercase text-white/60 hover:text-white transition-colors cursor-pointer mb-8"
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
        Back
      </button>

      <h1 className="font-heading text-[30px] sm:text-[38px] font-normal tracking-[0.04em] text-white mb-6">
        Search Barbers
      </h1>

      <div className="relative">
        <label htmlFor="essntl-search-page-input" className="sr-only">
          Search barbers by name or Instagram handle
        </label>
        <input
          ref={inputRef}
          id="essntl-search-page-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search barbers (e.g. Alex, Karlos, @suave2krispy, Square)..."
          className="w-full h-12 bg-black border border-white/35 focus:border-white px-4 pr-11 text-[15px] text-white placeholder:text-white/45 transition-colors"
        />
        <Search
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/65"
          strokeWidth={1.5}
        />
      </div>

      <div className="mt-8 border-t border-white/10 pt-5">
        <div className="flex items-center justify-between text-[12px] tracking-[0.08em] text-white/50 pb-4">
          <span>
            {query.trim()
              ? `BARBERS MATCHING "${query.trim().toUpperCase()}"`
              : 'ALL 13 ESSNTL BARBERS'}
          </span>
          <span className="tabular-nums">
            {matches.length} {matches.length === 1 ? 'result' : 'results'}
          </span>
        </div>

        {matches.length === 0 ? (
          <div className="py-12 text-center border border-white/10">
            <p className="text-[15px] text-white/80">
              No barbers found for "{query.trim()}".
            </p>
            <p className="mt-1.5 text-[13px] text-white/50">
              Try searching by first name (Alex, Karlos, Diego) or Instagram handle.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08] list-none m-0 p-0">
            {matches.map((barber) => (
              <li key={barber.id}>
                <button
                  type="button"
                  onClick={() => onSelectBarber(barber)}
                  className="w-full py-4 px-2 flex items-center justify-between gap-4 text-left hover:bg-white/[0.04] transition-colors cursor-pointer group"
                >
                  <div className="min-w-0">
                    <div className="text-[15px] text-white tracking-[0.04em] font-medium">
                      {barber.displayLabel}
                    </div>
                    <div className="text-[13px] text-white/55 mt-0.5 truncate">
                      {barber.specialty} · {barber.platform}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[12px] tracking-[0.06em] uppercase text-white/65 group-hover:text-white whitespace-nowrap shrink-0">
                    Book
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
