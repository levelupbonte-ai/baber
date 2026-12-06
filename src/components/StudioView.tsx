import { ArrowLeft, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BARBERS, SHOP_INFO, type Barber } from '../data/barbers';

interface StudioViewProps {
  onBack: () => void;
  onSelectBarber: (barber: Barber) => void;
}

export function StudioView({ onBack, onSelectBarber }: StudioViewProps) {
  return (
    <section className="mx-auto max-w-[1140px] px-5 sm:px-10 py-12 sm:py-16 space-y-10">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[12px] tracking-[0.1em] uppercase text-white/60 hover:text-white transition-colors cursor-pointer mb-8"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          Back
        </button>

        <p className="text-[11px] tracking-[0.14em] uppercase text-white/50">
          {SHOP_INFO.brand} · San Diego, CA
        </p>
        <h1 className="mt-2 font-heading text-[32px] sm:text-[42px] font-normal tracking-[0.04em] text-white">
          {SHOP_INFO.instagramHandle}
        </h1>
      </div>

      {/* 3-Photo Studio Feed Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="aspect-square bg-neutral-950 overflow-hidden border border-white/10">
          <img
            src={SHOP_INFO.images.stations}
            alt="ESSNTL Barbers cutting stations"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="aspect-square bg-neutral-950 overflow-hidden border border-white/10">
          <img
            src={SHOP_INFO.images.collector}
            alt="ESSNTL Barbers collector display"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="aspect-square bg-neutral-950 overflow-hidden border border-white/10">
          <img
            src={SHOP_INFO.images.lounge}
            alt="ESSNTL Barbers waiting lounge"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Shop Details */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-white/10 py-6 text-[13.5px]">
        <div className="flex items-start gap-3">
          <Clock className="w-4 h-4 text-white/60 mt-0.5 shrink-0" strokeWidth={1.5} />
          <div>
            <div className="text-white font-medium">Hours</div>
            <p className="text-white/60 mt-1">Sun &amp; Mon: 10AM – 6PM</p>
            <p className="text-white/60">Tue – Sat: 10AM – 9PM</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <MapPin className="w-4 h-4 text-white/60 mt-0.5 shrink-0" strokeWidth={1.5} />
          <div>
            <div className="text-white font-medium">Location</div>
            <p className="text-white/60 mt-1">{SHOP_INFO.address}</p>
            <p className="text-white/50 text-[12px] mt-0.5">Walk-ins always welcome</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone className="w-4 h-4 text-white/60 mt-0.5 shrink-0" strokeWidth={1.5} />
          <div>
            <div className="text-white font-medium">Shop Desk</div>
            <p className="text-white/60 mt-1 tabular-nums">{SHOP_INFO.phone}</p>
            <p className="text-white/50 text-[12px] mt-0.5">13 Skilled Barbers</p>
          </div>
        </div>
      </div>

      {/* Barber Directory */}
      <div>
        <p className="text-[11.5px] tracking-[0.1em] uppercase text-white/50 mb-4">
          Book Directly With A Barber
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {BARBERS.map((barber) => (
            <button
              key={barber.id}
              type="button"
              onClick={() => onSelectBarber(barber)}
              className="border border-white/15 px-4 py-3 text-left text-[13px] text-white/80 hover:border-white hover:text-white transition-colors cursor-pointer truncate"
            >
              {barber.displayLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2">
        <a
          href={SHOP_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-black px-7 py-3.5 text-[13px] tracking-[0.08em] uppercase hover:bg-white/90 transition-colors whitespace-nowrap"
        >
          Visit {SHOP_INFO.instagramHandle}
          <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
}
