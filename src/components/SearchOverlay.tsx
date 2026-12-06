import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { BARBERS, type Barber } from '../data/barbers';
import { searchBarbers } from '../utils/bookingLogic';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBarber: (barber: Barber) => void;
}

export function SearchOverlay({
  isOpen,
  onClose,
  onSelectBarber,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matches = searchBarbers(query, BARBERS);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search barbers"
      className="fixed inset-0 z-50 flex flex-col bg-black/75 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full bg-black border-b border-white/15 px-5 sm:px-10 py-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto max-w-[740px]">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <label htmlFor="essntl-search-input" className="sr-only">
                Search barbers by name or Instagram handle
              </label>
              <input
                ref={inputRef}
                id="essntl-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search barbers (e.g. Karlos, @suave2krispy, Square)..."
                className="w-full h-12 bg-black border border-white/35 focus:border-white px-4 pr-11 text-[15px] text-white placeholder:text-white/45 transition-colors"
              />
              <Search
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/65"
                strokeWidth={1.5}
              />
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="inline-flex items-center justify-center w-12 h-12 text-white/75 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-5 border-t border-white/10 pt-4 max-h-[60vh] overflow-y-auto">
            <div className="flex items-center justify-between text-[12px] tracking-[0.06em] text-white/50 pb-3">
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
              <div className="py-8 text-center">
                <p className="text-[15px] text-white/80">
                  No barbers found for "{query.trim()}".
                </p>
                <p className="mt-1.5 text-[13px] text-white/50">
                  Try searching by first name (Alex, Karlos, Diego) or Instagram handle.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-white/[0.08] list-none m-0 p-0">
                {matches.map((barber) => (
                  <li key={barber.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectBarber(barber);
                      }}
                      className="w-full py-3.5 px-2 flex items-center justify-between gap-4 text-left hover:bg-white/[0.05] transition-colors cursor-pointer group"
                    >
                      <div className="min-w-0">
                        <div className="text-[14px] text-white tracking-[0.04em] font-medium">
                          {barber.displayLabel}
                        </div>
                        <div className="text-[12.5px] text-white/55 mt-0.5 truncate">
                          {barber.specialty} · {barber.platform}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[12px] tracking-[0.06em] text-white/65 group-hover:text-white whitespace-nowrap shrink-0">
                        Book
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
