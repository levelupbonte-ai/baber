import { useState } from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import { SHOP_INFO } from '../data/barbers';

interface LoungeBannerProps {
  onBookNow: () => void;
  onOpenShop: () => void;
}

export function LoungeBanner({ onBookNow, onOpenShop }: LoungeBannerProps) {
  const [failed, setFailed] = useState(false);

  return (
    <>
      <section
        aria-label="ESSNTL Barbers waiting lounge"
        className="relative w-full h-[360px] sm:h-[520px] lg:h-[640px] bg-black overflow-hidden border-t border-white/[0.08]"
      >
        {!failed ? (
          <img
            src={SHOP_INFO.images.lounge}
            alt="ESSNTL Barbers waiting lounge with black velvet modular sofa, leather chairs, abstract rug, and concrete plaster walls"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-b from-neutral-950 to-black flex items-center justify-center text-white/40 text-sm tracking-widest uppercase">
            ESSNTL Barbers Lounge — San Diego
          </div>
        )}
      </section>

      {/* Centered Bottom-Middle Professional Studio & Walk-In Section */}
      <section
        aria-label="Studio information and walk-in hours"
        className="w-full bg-black border-t border-white/[0.08] py-16 sm:py-24 px-5 sm:px-10"
      >
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[11px] tracking-[0.16em] text-white/50 uppercase">
            San Diego · El Cajon Blvd
          </p>
          <h2 className="mt-3 font-heading text-[26px] sm:text-[34px] font-normal tracking-[0.05em] text-white uppercase">
            {SHOP_INFO.brand} Studio &amp; Lounge
          </h2>
          <p className="mt-4 text-[14.5px] leading-relaxed text-white/70 max-w-[500px] mx-auto">
            Walk-ins are always welcome. Precision fades, natural tapers, and hot towel shaves inside our San Diego studio.
          </p>

          <div className="mt-8 py-5 border-y border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-[12.5px] text-white/65">
            <div className="flex items-center justify-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-white/45 shrink-0" strokeWidth={1.5} />
              <span>5969 El Cajon Blvd</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Clock className="w-3.5 h-3.5 text-white/45 shrink-0" strokeWidth={1.5} />
              <span>Tue–Sat 10AM–9PM</span>
            </div>
            <div className="flex items-center justify-center gap-2 tabular-nums">
              <Phone className="w-3.5 h-3.5 text-white/45 shrink-0" strokeWidth={1.5} />
              <span>{SHOP_INFO.phone}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onBookNow}
              className="inline-flex items-center justify-center bg-white text-black text-[13px] font-normal tracking-[0.08em] uppercase px-8 py-3.5 hover:bg-white/90 transition-colors cursor-pointer whitespace-nowrap"
            >
              Book An Appointment
            </button>
            <button
              type="button"
              onClick={onOpenShop}
              className="inline-flex items-center justify-center border border-white/30 text-white text-[13px] font-normal tracking-[0.08em] uppercase px-8 py-3.5 hover:border-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Shop Products
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
