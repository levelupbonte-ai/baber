import { useEffect } from 'react';
import { Clock, ExternalLink, Instagram, MapPin, Phone, X } from 'lucide-react';
import { BARBERS, SHOP_INFO, type Barber } from '../data/barbers';

interface InstagramModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBarber: (barber: Barber) => void;
}

export function InstagramModal({
  isOpen,
  onClose,
  onSelectBarber,
}: InstagramModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="instagram-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[760px] max-h-[90vh] overflow-y-auto bg-black border border-white/15 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Instagram className="w-5 h-5 text-white" strokeWidth={1.5} />
            <div>
              <h2
                id="instagram-modal-title"
                className="font-heading text-[18px] tracking-[0.06em] text-white"
              >
                {SHOP_INFO.instagramHandle}
              </h2>
              <p className="text-[12px] text-white/55">
                ESSNTL BARBERS · San Diego, CA
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Instagram studio showcase"
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 text-white/75 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* 3-Photo Studio Feed Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="aspect-square bg-neutral-950 overflow-hidden">
              <img
                src={SHOP_INFO.images.stations}
                alt="ESSNTL Barbers cutting stations"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square bg-neutral-950 overflow-hidden">
              <img
                src={SHOP_INFO.images.collector}
                alt="ESSNTL Barbers collector display"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square bg-neutral-950 overflow-hidden">
              <img
                src={SHOP_INFO.images.lounge}
                alt="ESSNTL Barbers waiting lounge"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Shop Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-white/10 py-5 text-[13px]">
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-white/60 mt-0.5 shrink-0" strokeWidth={1.5} />
              <div>
                <div className="text-white font-medium">Hours</div>
                <p className="text-white/60 mt-1">Sun & Mon: 10AM – 6PM</p>
                <p className="text-white/60">Tue – Sat: 10AM – 9PM</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-white/60 mt-0.5 shrink-0" strokeWidth={1.5} />
              <div>
                <div className="text-white font-medium">Location</div>
                <p className="text-white/60 mt-1">{SHOP_INFO.address}</p>
                <p className="text-white/50 text-[12px] mt-0.5">Walk-ins always welcome</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-white/60 mt-0.5 shrink-0" strokeWidth={1.5} />
              <div>
                <div className="text-white font-medium">Shop Desk</div>
                <p className="text-white/60 mt-1 tabular-nums">{SHOP_INFO.phone}</p>
                <p className="text-white/50 text-[12px] mt-0.5">13 Skilled Barbers</p>
              </div>
            </div>
          </div>

          {/* Quick Barber Directory */}
          <div>
            <p className="text-[11.5px] tracking-[0.1em] uppercase text-white/50 mb-3">
              Book Directly With A Barber
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {BARBERS.map((barber) => (
                <button
                  key={barber.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectBarber(barber);
                  }}
                  className="border border-white/15 px-3 py-2 text-left text-[12.5px] text-white/80 hover:border-white hover:text-white transition-colors cursor-pointer truncate"
                >
                  {barber.displayLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <a
              href={SHOP_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 text-[13.5px] tracking-[0.08em] uppercase hover:bg-white/90 transition-colors whitespace-nowrap"
            >
              Visit {SHOP_INFO.instagramHandle}
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="border border-white/25 px-5 py-3 text-[13px] tracking-[0.08em] uppercase text-white/80 hover:border-white hover:text-white transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
